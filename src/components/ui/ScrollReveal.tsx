'use client';
import { useEffect } from 'react';

export function ScrollReveal() {
  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (reduced.matches || !Element.prototype.animate) return;
    const animations = new Map<Element, Animation>();
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        animations.get(entry.target)?.play();
        observer.unobserve(entry.target);
      });
    }, {threshold: 0.08});
    // Web Animations do not mutate SSR attributes while lazy sections hydrate.
    document.querySelectorAll('main h2, main article, #faq details').forEach((element, index) => {
      if (element.getBoundingClientRect().top < window.innerHeight) return;
      const animation = element.animate([{opacity: 0, transform: 'translateY(22px)'}, {opacity: 1, transform: 'translateY(0)'}], {duration: 650, delay: index % 3 * 70, easing: 'cubic-bezier(.2,.7,.2,1)', fill: 'both'});
      animation.pause();
      animation.currentTime = 0;
      animation.onfinish = () => { animation.cancel(); animations.delete(element); };
      animations.set(element, animation);
      observer.observe(element);
    });
    const show = () => { if (reduced.matches) { observer.disconnect(); animations.forEach(a => a.cancel()); animations.clear(); } };
    reduced.addEventListener('change', show);
    return () => { observer.disconnect(); reduced.removeEventListener('change', show); animations.forEach(a => a.cancel()); };
  }, []);
  return null;
}
