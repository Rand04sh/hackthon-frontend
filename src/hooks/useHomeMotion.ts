import type { RefObject } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';

gsap.registerPlugin(ScrollTrigger, useGSAP);

export function useHomeMotion(scope: RefObject<HTMLDivElement | null>) {
  useGSAP(() => {
    const root = scope.current;
    const stage = root?.querySelector<HTMLElement>('.hero-stage');
    const visual = root?.querySelector<HTMLElement>('.hero-visual');
    const frame = root?.querySelector<HTMLElement>('.window-frame');
    const sky = root?.querySelector<HTMLElement>('.window-sky');
    if (!stage || !visual || !frame || !sky) return;

    const media = gsap.matchMedia();
    media.add({
      motion: '(prefers-reduced-motion: no-preference)',
      reduce: '(prefers-reduced-motion: reduce)',
      desktop: '(min-width: 901px) and (min-height: 600px)',
    }, ({ conditions }) => {
      const { motion, desktop } = conditions ?? {};
      const left = '.shutter--left';
      const right = '.shutter--right';

      if (!motion) {
        gsap.set(left, { rotateY: -105 });
        gsap.set(right, { rotateY: 105 });
        return;
      }

      gsap.set(left, { rotateY: -18 });
      gsap.set(right, { rotateY: 18 });
      const timeline = gsap.timeline({
        scrollTrigger: {
          trigger: desktop ? stage : visual,
          start: desktop ? 'top top' : 'top 82%',
          end: desktop ? '+=120%' : 'bottom 32%',
          pin: Boolean(desktop),
          scrub: 0.45,
          invalidateOnRefresh: true,
        },
      });
      timeline.to(left, { rotateY: -158, ease: 'none', duration: 0.45 }, 0)
        .to(right, { rotateY: 158, ease: 'none', duration: 0.45 }, 0);

      if (desktop) {
        const center = () => ({
          x: frame.offsetLeft + frame.clientLeft + sky.offsetLeft + sky.offsetWidth / 2,
          y: frame.offsetTop + frame.clientTop + sky.offsetTop + sky.offsetHeight / 2,
        });
        timeline.set(visual, {
          zIndex: 5,
          transformOrigin: () => [center().x + 'px', center().y + 'px'].join(' '),
        }, 0.45);
        timeline.to('.hero-copy, .hero-bottom', { autoAlpha: 0, duration: 0.2 }, 0.45);
        timeline.to(visual, {
          x: () => stage.clientWidth / 2 - visual.offsetLeft - center().x,
          y: () => window.innerHeight / 2 - visual.offsetTop - center().y,
          scale: () => Math.max(stage.clientWidth / sky.offsetWidth, window.innerHeight / sky.offsetHeight) * 1.06,
          ease: 'power1.inOut',
          duration: 0.55,
        }, 0.45);
      } else {
        timeline.to('.hero-window-photo', { scale: 1.35, ease: 'power1.inOut', duration: 0.55 }, 0.45);
      }
    }, root ?? undefined);

    return () => media.revert();
  }, { scope });
}
