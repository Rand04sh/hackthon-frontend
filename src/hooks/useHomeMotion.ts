import type { RefObject } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';

gsap.registerPlugin(ScrollTrigger, useGSAP);

export function useHomeMotion(scope: RefObject<HTMLDivElement | null>) {
  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add({
      motion: '(prefers-reduced-motion: no-preference)',
      reduce: '(prefers-reduced-motion: reduce)',
      desktop: '(min-width: 900px) and (min-height: 560px)',
    }, (ctx) => {
      const { motion, desktop } = ctx.conditions as { motion: boolean; desktop: boolean };
      if (!motion) {
        // no animation: show the window already open so the photo is visible
        gsap.set('.shutter--left', { rotateY: -105 });
        gsap.set('.shutter--right', { rotateY: 105 });
        return;
      }
      gsap.fromTo('.shutter--left', { rotateY: 0 }, { rotateY: -35, duration: 1.2, delay: 0.3 });
      gsap.fromTo('.shutter--right', { rotateY: 0 }, { rotateY: 35, duration: 1.2, delay: 0.3 });
      if (!desktop) {
        gsap.to('.shutter--left', { rotateY: -105, duration: 1, delay: 1.5 });
        gsap.to('.shutter--right', { rotateY: 105, duration: 1, delay: 1.5 });
        return;
      }
      const q = <T extends HTMLElement>(s: string) => scope.current!.querySelector<T>(s)!;
      const visual = q('.hero-visual');
      const sky = q('.window-sky');
      // offsetLeft/Top are not affected by transforms, so these stay correct on refresh
      const rect = () => {
        const frame = q('.window-frame');
        const stage = q('.hero-stage').getBoundingClientRect();
        const v = visual.getBoundingClientRect();
        const left = v.left - Number(gsap.getProperty(visual, 'x')) + frame.offsetLeft + frame.clientLeft + sky.offsetLeft;
        const top = v.top - stage.top - Number(gsap.getProperty(visual, 'y')) + frame.offsetTop + frame.clientTop + sky.offsetTop;
        return { left, top, w: sky.offsetWidth, h: sky.offsetHeight };
      };
      const scale = () => { const r = rect(); return Math.max(innerWidth / r.w, innerHeight / (r.h - r.w / 2)) * 1.04; };
      const origin = () => {
        const r = rect(); const v = visual.getBoundingClientRect(); const s = q('.hero-stage').getBoundingClientRect();
        return { x: r.left + r.w / 2 - v.left, y: r.top + (r.w / 2 + r.h) / 2 - (v.top - s.top) };
      };
      const tl = gsap.timeline({
        scrollTrigger: { trigger: '.hero-stage', start: 'top top', end: '+=120%', pin: true, scrub: 0.6, invalidateOnRefresh: true },
      });
      tl.fromTo('.shutter--left', { rotateY: -35 }, { rotateY: -158, ease: 'none', immediateRender: false, duration: 0.45 }, 0)
        .fromTo('.shutter--right', { rotateY: 35 }, { rotateY: 158, ease: 'none', immediateRender: false, duration: 0.45 }, 0)
        .set(visual, { zIndex: 5, transformOrigin: () => `${origin().x}px ${origin().y}px` }, 0.45)
        .to('.hero-copy, .hero-bottom, .visual-note, .visual-index', { autoAlpha: 0, duration: 0.2 }, 0.45)
        .to(visual, {
          x: () => innerWidth / 2 - (rect().left + rect().w / 2),
          y: () => innerHeight / 2 - (rect().top + (rect().w / 2 + rect().h) / 2),
          scale, ease: 'power1.inOut', duration: 0.55,
        }, 0.45);
    });
  }, { scope });
}
