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
      const root = scope.current;
      if (!root) return;

      const reveals = [
        { selector: '.types-section .section-heading, .type-row', y: 24 },
        { selector: '.types-section .art-arch', y: 32, scale: 0.96 },
        { selector: '.featured-head, .featured-foot', y: 20 },
        { selector: '.how-intro, .step-item, .how-caption', y: 22 },
        { selector: '.how-illustration', y: 30, scale: 0.96 },
        { selector: '.owners-copy > *, .owners-note', y: 26 },
        { selector: '.footer-top > *, .footer-word, .footer-bottom', y: 22 },
      ];
      for (const { selector, y, scale = 1 } of reveals) {
        for (const element of root.querySelectorAll<HTMLElement>(selector)) {
          gsap.fromTo(element,
            { opacity: 0.25, y, scale },
            {
              opacity: 1, y: 0, scale: 1, ease: 'none',
              scrollTrigger: { trigger: element, start: 'clamp(top 98%)', end: 'clamp(top 72%)', scrub: 0.25 },
            },
          );
        }
      }

      const owners = root.querySelector('.owners-section');
      const backdrop = root.querySelector('.owners-sky');
      if (owners && backdrop) {
        gsap.fromTo(backdrop, { scale: 1.08 }, {
          scale: 1,
          ease: 'none',
          scrollTrigger: { trigger: owners, start: 'top bottom', end: 'bottom bottom', scrub: 0.35 },
        });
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
          refreshPriority: 1,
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
