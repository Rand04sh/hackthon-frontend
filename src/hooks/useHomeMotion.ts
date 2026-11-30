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
        gsap.set('.shutter--left', { rotateY: -105 });
        gsap.set('.shutter--right', { rotateY: 105 });
        return;
      }
      gsap.fromTo('.shutter--left', { rotateY: 0 }, { rotateY: -60, duration: 1.2, delay: 0.3 });
      gsap.fromTo('.shutter--right', { rotateY: 0 }, { rotateY: 60, duration: 1.2, delay: 0.3 });
      const stage = scope.current?.querySelector<HTMLElement>('.hero-stage');
      const visual = stage?.querySelector<HTMLElement>('.hero-visual');
      const photo = visual?.querySelector<HTMLImageElement>('.hero-window-photo');

      const frame = visual?.querySelector<HTMLElement>('.window-frame');
      const sky = frame?.querySelector<HTMLElement>('.window-sky');
      if (!stage || !visual || !frame || !sky) return;

      const center = () => ({
        x: frame.offsetLeft + frame.clientLeft + sky.offsetLeft + sky.offsetWidth / 2,
        y: frame.offsetTop + frame.clientTop + sky.offsetTop + sky.offsetHeight / 2,
      });

      const pinnedTop = () => desktop ? 0 : Math.min(0, window.innerHeight * .46 - visual.offsetTop - center().y);
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: stage,
          start: () => 'top top-=' + Math.abs(pinnedTop()),
          end: '+=150%',
          pin: true,
          scrub: true,
          invalidateOnRefresh: true,
        },
      });
      tl.fromTo('.shutter--left', { rotateY: -60 }, { rotateY: -158, ease: 'none', immediateRender: false, duration: 0.45 }, 0)
        .fromTo('.shutter--right', { rotateY: 60 }, { rotateY: 158, ease: 'none', immediateRender: false, duration: 0.45 }, 0)
        .set(visual, { zIndex: 5, transformOrigin: () => `${center().x}px ${center().y}px` }, 0.45)
        .to('.hero-copy, .hero-bottom, .visual-note, .visual-index', { autoAlpha: 0, duration: 0.2 }, 0.45)
        .to(visual, {
          x: () => stage.clientWidth / 2 - visual.offsetLeft - center().x,
          y: () => window.innerHeight / 2 - pinnedTop() - visual.offsetTop - center().y,
          scale: () => Math.max(stage.clientWidth / sky.offsetWidth, window.innerHeight / sky.offsetHeight) * 1.06,
          ease: 'power1.inOut', duration: 1.05,
        }, 0.45);
      if (photo) {
        tl.to(photo, { scale: 1.25, transformOrigin: 'center 43%', ease: 'power1.inOut', duration: 1.05 }, 0.45);
      }
    }, scope.current ?? undefined);
    return () => mm.revert();
  }, { scope });
}
