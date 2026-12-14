import { useEffect, useRef, type MutableRefObject } from 'react';
import * as THREE from 'three';
import type { PageId, ShaderMode } from '../data/content';

interface WebGLBackgroundProps {
  theme: 'light' | 'dark';
  activePage: PageId;
  shaderMode: ShaderMode;
  scrollProgressRef: MutableRefObject<number>;
}

const PAGE_CAMERA_TARGETS: Record<
  PageId,
  { camX: number; camY: number; camZ: number; rotX: number; rotZ: number; amp: number }
> = {
  home: { camX: 0.0, camY: -0.35, camZ: 4.8, rotX: -0.48, rotZ: 0.14, amp: 1.0 },
  projects: { camX: -0.65, camY: 0.1, camZ: 4.35, rotX: -0.62, rotZ: -0.1, amp: 1.25 },
  about: { camX: 0.55, camY: -0.1, camZ: 4.55, rotX: -0.4, rotZ: 0.22, amp: 0.9 },
  contact: { camX: 0.0, camY: 0.25, camZ: 5.15, rotX: -0.32, rotZ: -0.05, amp: 0.72 },
  info: { camX: -0.25, camY: -0.2, camZ: 4.6, rotX: -0.55, rotZ: 0.08, amp: 1.1 },
};

const BACKDROP_VERTEX_SHADER = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position.xy, 0.0, 1.0);
  }
`;

const BACKDROP_FRAGMENT_SHADER = /* glsl */ `
  precision highp float;

  uniform float uTime;
  uniform float uTheme;
  uniform float uMode;
  uniform vec2 uResolution;
  uniform vec2 uMouse;

  varying vec2 vUv;

  float hash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
  }

  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    return mix(
      mix(hash(i + vec2(0.0, 0.0)), hash(i + vec2(1.0, 0.0)), u.x),
      mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x),
      u.y
    );
  }

  float fbm(vec2 p) {
    float value = 0.0;
    float amp = 0.5;
    mat2 rot = mat2(0.8, 0.6, -0.6, 0.8);
    for (int i = 0; i < 4; i++) {
      value += amp * noise(p);
      p = rot * p * 2.02;
      amp *= 0.5;
    }
    return value;
  }

  void main() {
    vec2 aspect = vec2(uResolution.x / max(uResolution.y, 1.0), 1.0);
    vec2 uv = (vUv - 0.5) * aspect;
    vec2 mouseOffset = (uMouse - 0.5) * aspect * 0.25;

    float t = uTime * 0.14;
    float n1 = fbm(uv * 1.85 + vec2(t, -t * 0.6) - mouseOffset);
    float n2 = fbm(uv * 3.1 + vec2(n1 * 1.25 - t * 0.4, n1 * 0.8 + t * 0.3));

    // Topographic subtle contour rings blended in when uMode -> 1.0
    float topoField = fbm(uv * 2.4 + vec2(t * 0.5, t * 0.35));
    float contour = abs(fract(topoField * 8.5) - 0.5);
    float contourLine = 1.0 - smoothstep(0.0, 0.055, contour);

    float mist = smoothstep(0.18, 0.86, n2);
    float vignette = smoothstep(1.35, 0.2, length(uv));

    // Dark base (#0d0d0d) and Light base (#e6e6e6)
    vec3 darkBase = vec3(0.051);
    vec3 darkGlow = vec3(0.145);
    vec3 darkCol = mix(darkBase, darkGlow, mist * 0.65 * vignette);
    darkCol += vec3(0.065) * contourLine * uMode * vignette;

    vec3 lightBase = vec3(0.902);
    vec3 lightShade = vec3(0.815);
    vec3 lightCol = mix(lightBase, lightShade, mist * 0.65 * vignette);
    lightCol -= vec3(0.075) * contourLine * uMode * vignette;

    vec3 color = mix(darkCol, lightCol, uTheme);

    // Subtle analog film grain to eliminate banding
    float grain = (hash(gl_FragCoord.xy + fract(uTime) * 100.0) - 0.5) * 0.022;
    color += grain;

    gl_FragColor = vec4(color, 1.0);
  }
`;

const FIELD_VERTEX_SHADER = /* glsl */ `
  uniform float uTime;
  uniform float uAmp;
  uniform float uMode;
  uniform float uScroll;
  uniform float uPixelRatio;
  uniform vec2 uMouse;

  attribute float aSeed;

  varying float vElevation;
  varying float vFade;
  varying float vContour;

  float hash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
  }

  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    return mix(
      mix(hash(i + vec2(0.0, 0.0)), hash(i + vec2(1.0, 0.0)), u.x),
      mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x),
      u.y
    );
  }

  float fbm(vec2 p) {
    float v = 0.0;
    float a = 0.5;
    mat2 m = mat2(0.8, 0.6, -0.6, 0.8);
    for (int i = 0; i < 4; i++) {
      v += a * noise(p);
      p = m * p * 2.03;
      a *= 0.5;
    }
    return v;
  }

  void main() {
    vec3 pos = position;
    float t = uTime * 0.28;

    // Gentle scroll parallax
    pos.y += (uScroll - 0.5) * 1.1;

    // Mode 0: Organic vector flow particles
    vec2 flowCoord = pos.xy * 0.42 + vec2(t * 0.55, -t * 0.35);
    float nFlow = fbm(flowCoord) * 2.0 - 1.0;
    float nCurl = fbm(flowCoord * 1.6 + vec2(3.7, -2.1) - t * 0.3) * 2.0 - 1.0;

    vec3 flowDisplacement = vec3(
      nCurl * 0.28 * (1.0 - uMode * 0.72),
      nFlow * 0.22 * (1.0 - uMode * 0.72),
      (nFlow * 0.82 + sin(pos.x * 0.85 + t * 1.1) * 0.16) * uAmp
    );

    // Mode 1: Crisp topographic elevation terrace + harmonic wave
    float nTopo = fbm(pos.xy * 0.36 + vec2(t * 0.22, t * 0.14));
    float stepped = mix(nTopo, floor(nTopo * 9.0) / 9.0, 0.42);
    float topoZ = (stepped * 2.0 - 1.0) * 1.05 * uAmp;

    vec3 displaced = pos;
    displaced.x += flowDisplacement.x;
    displaced.y += flowDisplacement.y;
    displaced.z += mix(flowDisplacement.z, topoZ, uMode);

    // Pointer magnetic ripple
    vec2 pointerWorld = (uMouse - 0.5) * vec2(7.5, 4.8);
    float dist = length(displaced.xy - pointerWorld);
    float ripple = exp(-dist * dist * 0.45);
    displaced.z += ripple * 0.48 * sin(dist * 3.0 - uTime * 2.2);

    vElevation = displaced.z;
    vContour = abs(fract(nTopo * 10.0) - 0.5);

    // Soft radial falloff near edges so points dissolve cleanly
    float radial = length(pos.xy * vec2(0.18, 0.26));
    vFade = smoothstep(1.38, 0.22, radial);

    vec4 mvPosition = modelViewMatrix * vec4(displaced, 1.0);
    gl_Position = projectionMatrix * mvPosition;

    float baseSize = mix(1.45, 2.35, aSeed);
    float contourBoost = (1.0 - smoothstep(0.0, 0.12, vContour)) * uMode * 1.15;
    float size = (baseSize + contourBoost + ripple * 1.1) * uPixelRatio;
    gl_PointSize = clamp(size * (4.4 / max(-mvPosition.z, 0.8)), 1.0, 6.5);
  }
`;

const FIELD_FRAGMENT_SHADER = /* glsl */ `
  precision highp float;

  uniform float uTheme;
  uniform float uMode;

  varying float vElevation;
  varying float vFade;
  varying float vContour;

  void main() {
    vec2 centered = gl_PointCoord - vec2(0.5);
    float d = length(centered);
    if (d > 0.5) discard;

    float softDot = 1.0 - smoothstep(0.18, 0.5, d);
    float elevFactor = smoothstep(-0.75, 0.85, vElevation);

    // Crisp monochrome particles: pale silver/white in Dark mode, deep ink/charcoal in Light mode
    vec3 darkInk = mix(vec3(0.32), vec3(0.88), elevFactor);
    vec3 lightInk = mix(vec3(0.58), vec3(0.12), elevFactor);
    vec3 color = mix(darkInk, lightInk, uTheme);

    float contourAccent = (1.0 - smoothstep(0.0, 0.14, vContour)) * uMode * 0.35;
    float alpha = softDot * vFade * (0.28 + elevFactor * 0.48 + contourAccent);

    gl_FragColor = vec4(color, alpha);
  }
`;

export function WebGLBackground({
  theme,
  activePage,
  shaderMode,
  scrollProgressRef,
}: WebGLBackgroundProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const themeTargetRef = useRef(theme === 'light' ? 1 : 0);
  const modeTargetRef = useRef(shaderMode === 'topography' ? 1 : 0);
  const pageRef = useRef<PageId>(activePage);

  useEffect(() => {
    themeTargetRef.current = theme === 'light' ? 1 : 0;
  }, [theme]);

  useEffect(() => {
    modeTargetRef.current = shaderMode === 'topography' ? 1 : 0;
  }, [shaderMode]);

  useEffect(() => {
    pageRef.current = activePage;
  }, [activePage]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: false,
        powerPreference: 'high-performance',
      });
    } catch {
      return;
    }

    const pixelRatio = Math.min(window.devicePixelRatio || 1, 2);
    renderer.setPixelRatio(pixelRatio);
    renderer.autoClear = false;
    container.appendChild(renderer.domElement);

    // Backdrop scene (orthographic fullscreen quad)
    const backdropScene = new THREE.Scene();
    const backdropCamera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);

    const backdropUniforms = {
      uTime: { value: 0 },
      uTheme: { value: themeTargetRef.current },
      uMode: { value: modeTargetRef.current },
      uResolution: { value: new THREE.Vector2(container.clientWidth || 1, container.clientHeight || 1) },
      uMouse: { value: new THREE.Vector2(0.5, 0.5) },
    };

    const backdropGeo = new THREE.PlaneGeometry(2, 2);
    const backdropMat = new THREE.ShaderMaterial({
      vertexShader: BACKDROP_VERTEX_SHADER,
      fragmentShader: BACKDROP_FRAGMENT_SHADER,
      uniforms: backdropUniforms,
      depthTest: false,
      depthWrite: false,
    });
    const backdropMesh = new THREE.Mesh(backdropGeo, backdropMat);
    backdropScene.add(backdropMesh);

    // Main 3D particle/topography scene
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      46,
      (container.clientWidth || 1) / Math.max(container.clientHeight || 1, 1),
      0.1,
      50,
    );
    camera.position.set(0, -0.35, 4.8);

    const cols = 128;
    const rows = 80;
    const count = cols * rows;
    const positions = new Float32Array(count * 3);
    const seeds = new Float32Array(count);

    const width = 11.4;
    const height = 7.4;

    let idx = 0;
    for (let y = 0; y < rows; y++) {
      for (let x = 0; x < cols; x++) {
        const u = x / (cols - 1) - 0.5;
        const v = y / (rows - 1) - 0.5;

        const jitterX = (Math.sin(x * 12.9898 + y * 78.233) * 0.5) * (width / cols) * 0.35;
        const jitterY = (Math.cos(x * 39.346 + y * 11.135) * 0.5) * (height / rows) * 0.35;

        positions[idx * 3] = u * width + jitterX;
        positions[idx * 3 + 1] = v * height + jitterY;
        positions[idx * 3 + 2] = 0;

        seeds[idx] = Math.abs(Math.sin(idx * 1.6180339));
        idx++;
      }
    }

    const fieldGeo = new THREE.BufferGeometry();
    fieldGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    fieldGeo.setAttribute('aSeed', new THREE.BufferAttribute(seeds, 1));

    const fieldUniforms = {
      uTime: { value: 0 },
      uAmp: { value: 1.0 },
      uTheme: { value: themeTargetRef.current },
      uMode: { value: modeTargetRef.current },
      uScroll: { value: 0 },
      uPixelRatio: { value: pixelRatio },
      uMouse: { value: new THREE.Vector2(0.5, 0.5) },
    };

    const fieldMat = new THREE.ShaderMaterial({
      vertexShader: FIELD_VERTEX_SHADER,
      fragmentShader: FIELD_FRAGMENT_SHADER,
      uniforms: fieldUniforms,
      transparent: true,
      depthWrite: false,
    });

    const points = new THREE.Points(fieldGeo, fieldMat);
    points.rotation.x = -0.48;
    points.rotation.z = 0.14;
    scene.add(points);

    const mouseTarget = new THREE.Vector2(0.5, 0.5);
    const mouseCurrent = new THREE.Vector2(0.5, 0.5);

    const handlePointerMove = (e: PointerEvent) => {
      mouseTarget.x = e.clientX / Math.max(window.innerWidth, 1);
      mouseTarget.y = 1.0 - e.clientY / Math.max(window.innerHeight, 1);
    };

    const handleResize = () => {
      const w = Math.max(container.clientWidth, 1);
      const h = Math.max(container.clientHeight, 1);
      const pr = Math.min(window.devicePixelRatio || 1, 2);

      renderer.setPixelRatio(pr);
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();

      backdropUniforms.uResolution.value.set(w * pr, h * pr);
      fieldUniforms.uPixelRatio.value = pr;
    };

    handleResize();
    const resizeObserver = new ResizeObserver(handleResize);
    resizeObserver.observe(container);
    window.addEventListener('pointermove', handlePointerMove, { passive: true });

    let rafId = 0;
    const clock = new THREE.Clock();

    const animate = () => {
      rafId = window.requestAnimationFrame(animate);
      const dt = Math.min(clock.getDelta(), 0.05);
      const speed = prefersReducedMotion ? 0.15 : 1.0;

      backdropUniforms.uTime.value += dt * speed;
      fieldUniforms.uTime.value += dt * speed;

      // Smooth pointer interpolation
      mouseCurrent.lerp(mouseTarget, 0.045);
      backdropUniforms.uMouse.value.copy(mouseCurrent);
      fieldUniforms.uMouse.value.copy(mouseCurrent);

      // Smooth theme & mode transitions
      const nextTheme = THREE.MathUtils.lerp(
        backdropUniforms.uTheme.value,
        themeTargetRef.current,
        0.065,
      );
      backdropUniforms.uTheme.value = nextTheme;
      fieldUniforms.uTheme.value = nextTheme;

      const nextMode = THREE.MathUtils.lerp(
        backdropUniforms.uMode.value,
        modeTargetRef.current,
        0.06,
      );
      backdropUniforms.uMode.value = nextMode;
      fieldUniforms.uMode.value = nextMode;

      // Scroll sync
      fieldUniforms.uScroll.value = THREE.MathUtils.lerp(
        fieldUniforms.uScroll.value,
        scrollProgressRef.current,
        0.08,
      );

      // Section-driven spatial choreography
      const target = PAGE_CAMERA_TARGETS[pageRef.current];
      const pointerTiltX = (mouseCurrent.y - 0.5) * 0.14;
      const pointerTiltY = (mouseCurrent.x - 0.5) * 0.18;

      camera.position.x = THREE.MathUtils.lerp(camera.position.x, target.camX + pointerTiltY * 0.6, 0.035);
      camera.position.y = THREE.MathUtils.lerp(camera.position.y, target.camY + pointerTiltX * 0.5, 0.035);
      camera.position.z = THREE.MathUtils.lerp(camera.position.z, target.camZ, 0.035);
      camera.lookAt(0, 0, 0);

      points.rotation.x = THREE.MathUtils.lerp(points.rotation.x, target.rotX + pointerTiltX * 0.4, 0.035);
      points.rotation.z = THREE.MathUtils.lerp(points.rotation.z, target.rotZ - pointerTiltY * 0.3, 0.035);
      fieldUniforms.uAmp.value = THREE.MathUtils.lerp(fieldUniforms.uAmp.value, target.amp, 0.04);

      renderer.clear();
      renderer.render(backdropScene, backdropCamera);
      renderer.clearDepth();
      renderer.render(scene, camera);
    };

    animate();

    return () => {
      window.cancelAnimationFrame(rafId);
      resizeObserver.disconnect();
      window.removeEventListener('pointermove', handlePointerMove);

      backdropGeo.dispose();
      backdropMat.dispose();
      fieldGeo.dispose();
      fieldMat.dispose();
      renderer.dispose();

      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [scrollProgressRef]);

  return <div id="Background" ref={containerRef} aria-hidden="true" />;
}
