import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { SITE_META, type Language } from '../data/content';

interface EnterViewProps {
  lang: Language;
  onComplete: () => void;
}

export function EnterView({ lang, onComplete }: EnterViewProps) {
  const overlayRef = useRef<HTMLDivElement | null>(null);
  const t1Ref = useRef<HTMLDivElement | null>(null);
  const t2Ref = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const overlay = overlayRef.current;
    const t1 = t1Ref.current;
    const t2 = t2Ref.current;
    if (!overlay || !t1 || !t2) return;

    const tl = gsap.timeline({
      onComplete,
    });

    tl.fromTo(
      [t1, t2],
      { opacity: 0, y: 10 },
      { opacity: 1, y: 0, duration: 0.7, stagger: 0.12, ease: 'power3.out' },
    )
      .to([t1, t2], {
        opacity: 0,
        y: -8,
        duration: 0.5,
        delay: 0.45,
        stagger: 0.06,
        ease: 'power2.in',
      })
      .to(
        overlay,
        {
          opacity: 0,
          duration: 0.55,
          ease: 'power2.out',
        },
        '-=0.15',
      );

    return () => {
      tl.kill();
    };
  }, [onComplete]);

  return (
    <div id="EnterView" ref={overlayRef} aria-hidden="true">
      <div className="_t1" ref={t1Ref}>
        {SITE_META.name}
      </div>
      <div className="_t2" ref={t2Ref}>
        {SITE_META.preloaderTag[lang]}
      </div>
    </div>
  );
}
