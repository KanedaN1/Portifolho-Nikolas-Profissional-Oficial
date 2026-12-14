import { useCallback, useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import {
  NAV_ITEMS,
  SITE_META,
  UI_STRINGS,
  type Language,
  type PageId,
  type ShaderMode,
} from './data/content';
import { WebGLBackground } from './components/WebGLBackground';
import { EnterView } from './components/EnterView';
import { HomeSection } from './components/sections/HomeSection';
import { ProjectsSection } from './components/sections/ProjectsSection';
import { AboutSection } from './components/sections/AboutSection';
import { ContactSection } from './components/sections/ContactSection';
import { InfoSection } from './components/sections/InfoSection';

const VALID_PAGES: PageId[] = ['home', 'projects', 'about', 'contact', 'info'];

function getInitialPage(): PageId {
  const hash = window.location.hash.replace('#', '').trim() as PageId;
  return VALID_PAGES.includes(hash) ? hash : 'home';
}

function getInitialTheme(): 'light' | 'dark' {
  const saved = window.localStorage.getItem('portfolio_theme');
  if (saved === 'light' || saved === 'dark') return saved;
  return window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark';
}

function getInitialLang(): Language {
  const saved = window.localStorage.getItem('portfolio_lang');
  if (saved === 'pt' || saved === 'en') return saved;
  return navigator.language.toLowerCase().startsWith('pt') ? 'pt' : 'en';
}

export default function App() {
  const [activePage, setActivePage] = useState<PageId>(getInitialPage);
  const [theme, setTheme] = useState<'light' | 'dark'>(getInitialTheme);
  const [isMonospaced, setIsMonospaced] = useState<boolean>(false);
  const [lang, setLang] = useState<Language>(getInitialLang);
  const [shaderMode, setShaderMode] = useState<ShaderMode>('field');
  const [showPreloader, setShowPreloader] = useState<boolean>(true);

  const contentViewportRef = useRef<HTMLDivElement | null>(null);
  const pageContainerRef = useRef<HTMLDivElement | null>(null);
  const scrollProgressRef = useRef<number>(0);

  // Sync theme attribute & localStorage
  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    window.localStorage.setItem('portfolio_theme', theme);
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) {
      metaTheme.setAttribute('content', theme === 'light' ? '#e6e6e6' : '#0d0d0d');
    }
  }, [theme]);

  // Sync monospaced mode on body
  useEffect(() => {
    document.body.classList.toggle('is-monospaced', isMonospaced);
  }, [isMonospaced]);

  // Sync language attribute & localStorage
  useEffect(() => {
    document.documentElement.lang = lang === 'pt' ? 'pt-BR' : 'en';
    window.localStorage.setItem('portfolio_lang', lang);
  }, [lang]);

  // Browser back/forward hash navigation
  useEffect(() => {
    const onHashChange = () => {
      const next = getInitialPage();
      setActivePage(next);
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  // GSAP entrance animation whenever activePage changes
  useEffect(() => {
    const viewport = contentViewportRef.current;
    if (viewport) {
      viewport.scrollTo({ top: 0, behavior: 'auto' });
      scrollProgressRef.current = 0;
    }

    const el = pageContainerRef.current;
    if (!el) return;

    const tween = gsap.fromTo(
      el,
      { opacity: 0, y: 14 },
      { opacity: 1, y: 0, duration: 0.65, ease: 'power3.out', clearProps: 'transform' },
    );

    return () => {
      tween.kill();
    };
  }, [activePage]);

  const handleNavigate = useCallback((page: PageId) => {
    setActivePage(page);
    const nextHash = page === 'home' ? '' : `#${page}`;
    window.history.replaceState(null, '', `${window.location.pathname}${nextHash}`);
  }, []);

  const handleScroll = useCallback(() => {
    const el = contentViewportRef.current;
    if (!el) return;
    const maxScroll = Math.max(el.scrollHeight - el.clientHeight, 1);
    scrollProgressRef.current = Math.min(Math.max(el.scrollTop / maxScroll, 0), 1);
  }, []);

  const handlePreloaderDone = useCallback(() => {
    setShowPreloader(false);
  }, []);

  const toggleShaderMode = useCallback(() => {
    setShaderMode((prev) => (prev === 'field' ? 'topography' : 'field'));
  }, []);

  return (
    <>
      {showPreloader && <EnterView lang={lang} onComplete={handlePreloaderDone} />}

      <div id="Page">
        <WebGLBackground
          theme={theme}
          activePage={activePage}
          shaderMode={shaderMode}
          scrollProgressRef={scrollProgressRef}
        />

        <div className="mask" aria-hidden="true">
          <div className="mask_top" />
          <div className="mask_bottom" />
        </div>

        <div className="frame" aria-hidden="true">
          <div className="frame_line frame_line-left" />
          <div className="frame_line frame_line-right" />
          <div className="frame_line frame_line-top" />
          <div className="frame_line frame_line-bottom" />
        </div>

        {/* Left vertical rotated control rail: Light/Dark + Monospaced + PT/EN */}
        <aside className="theme" aria-label="Display and language controls">
          <div className="theme_group">
            <button
              type="button"
              className={`theme_btn ${theme === 'light' ? 'is-selected' : ''}`}
              onClick={() => setTheme('light')}
            >
              <span className="_box" aria-hidden="true" />
              <span>{UI_STRINGS.themeLight[lang]}</span>
            </button>
            <button
              type="button"
              className={`theme_btn ${theme === 'dark' ? 'is-selected' : ''}`}
              onClick={() => setTheme('dark')}
            >
              <span className="_box" aria-hidden="true" />
              <span>{UI_STRINGS.themeDark[lang]}</span>
            </button>
          </div>

          <button
            type="button"
            className={`theme_btn ${isMonospaced ? 'is-selected' : ''}`}
            onClick={() => setIsMonospaced((prev) => !prev)}
          >
            <span className="_box" aria-hidden="true" />
            <span>{UI_STRINGS.fontMono[lang]}</span>
          </button>

          <span className="theme_sep" aria-hidden="true">
            /
          </span>

          <div className="theme_group" role="group" aria-label="Language">
            <button
              type="button"
              className={`theme_btn ${lang === 'pt' ? 'is-selected' : ''}`}
              onClick={() => setLang('pt')}
            >
              <span className="_box" aria-hidden="true" />
              <span>PT</span>
            </button>
            <button
              type="button"
              className={`theme_btn ${lang === 'en' ? 'is-selected' : ''}`}
              onClick={() => setLang('en')}
            >
              <span className="_box" aria-hidden="true" />
              <span>EN</span>
            </button>
          </div>
        </aside>

        {/* Fixed editorial identity & vertical navigation */}
        <header className="siteHeader">
          <h1 className="siteHeader_title">{SITE_META.name}</h1>
          <p className="siteHeader_label">{SITE_META.role[lang]}</p>
          <div className="siteHeader_status">
            <span className="siteHeader_statusDot" aria-hidden="true" />
            <span>{SITE_META.status[lang]}</span>
          </div>

          <nav className="siteHeader_nav" aria-label="Primary navigation">
            <ol>
              {NAV_ITEMS.map((item) => {
                const isSelected = activePage === item.id;
                return (
                  <li key={item.id} className={isSelected ? 'is-selected' : ''}>
                    <button
                      type="button"
                      className="siteHeader_navBtn"
                      aria-current={isSelected ? 'page' : undefined}
                      onClick={() => handleNavigate(item.id)}
                    >
                      <span className="_dot" aria-hidden="true">
                        ●
                      </span>
                      <span className="_text">{item.label[lang]}</span>
                    </button>
                  </li>
                );
              })}
            </ol>
          </nav>
        </header>

        {/* Outer bottom frame margin bar */}
        <footer className="marginBar">
          <p className="marginBar_copy">{SITE_META.copyright}</p>
          <div className="marginBar_hud">
            <span className="marginBar_meta">{SITE_META.location}</span>
            <button
              type="button"
              className="marginBar_shaderBtn"
              onClick={toggleShaderMode}
              title={lang === 'pt' ? 'Alternar modo WebGL' : 'Toggle WebGL geometry mode'}
            >
              GLSL: {shaderMode === 'field' ? 'FIELD' : 'TOPO'}
            </button>
          </div>
        </footer>

        {/* Main scrollable framed content */}
        <main className="content" ref={contentViewportRef} onScroll={handleScroll}>
          <div className="content_inner" ref={pageContainerRef}>
            {activePage === 'home' && <HomeSection lang={lang} />}
            {activePage === 'projects' && <ProjectsSection lang={lang} />}
            {activePage === 'about' && <AboutSection lang={lang} />}
            {activePage === 'contact' && <ContactSection lang={lang} />}
            {activePage === 'info' && (
              <InfoSection
                lang={lang}
                shaderMode={shaderMode}
                onChangeShaderMode={setShaderMode}
              />
            )}
          </div>
        </main>
      </div>
    </>
  );
}
