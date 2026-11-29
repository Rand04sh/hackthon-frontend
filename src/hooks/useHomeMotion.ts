import { useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';

gsap.registerPlugin(ScrollTrigger,useGSAP);
export function useHomeMotion(){useGSAP(()=>{const reduce=window.matchMedia('(prefers-reduced-motion: reduce)').matches;if(reduce)return;const mm=gsap.matchMedia();mm.add('(min-width: 900px)',()=>{const hero=gsap.timeline({scrollTrigger:{trigger:'.hero-stage',start:'top top',end:'+=105%',pin:true,scrub:1,anticipatePin:1}});hero.to('.shutter--right',{rotateY:-78,transformOrigin:'right center',ease:'none'},0).to('.shutter--left',{rotateY:78,transformOrigin:'left center',ease:'none'},0).to('.hero-window-photo',{scale:1.22,ease:'none'},0);gsap.to('.featured-track',{xPercent:22,ease:'none',scrollTrigger:{trigger:'.featured-section',start:'top top',end:'+=100%',pin:true,scrub:1}});});gsap.utils.toArray<HTMLElement>('.reveal-line').forEach(el=>gsap.fromTo(el,{y:34,opacity:0},{y:0,opacity:1,duration:.8,ease:'power2.out',scrollTrigger:{trigger:el,start:'top 88%'}}));return()=>mm.revert();},{scope:'.home-page'});}
