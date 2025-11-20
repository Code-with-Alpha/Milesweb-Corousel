import { useEffect, useRef } from 'react';
import gsap from 'gsap';

export const useCarouselAnimation = () => {
  const timelineRef = useRef<GSAPTimeline | null>(null);

  useEffect(() => {
    const animate = () => {
      if (typeof window.ScrollTrigger === 'undefined') {
        setTimeout(animate, 100);
        return;
      }

      const carousels = document.querySelectorAll('.carousel');
      
      carousels.forEach((carousel) => {
        const wrapper = carousel.closest('.scene') as HTMLElement;
        if (!wrapper) return;

        const cards = carousel.querySelectorAll('.card');
        
        const timeline = gsap.timeline({
          defaults: { ease: 'sine.inOut' },
          scrollTrigger: {
            trigger: wrapper,
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
          },
        });

        timeline
          .fromTo(carousel, { rotationY: 0 }, { rotationY: -180 }, 0)
          .fromTo(
            carousel,
            { rotationZ: 3, rotationX: 3 },
            { rotationZ: -3, rotationX: -3 },
            0
          )
          .fromTo(
            cards,
            { filter: 'brightness(250%)' },
            { filter: 'brightness(80%)', ease: 'power3' },
            0
          )
          .fromTo(cards, { rotationZ: 10 }, { rotationZ: -10, ease: 'none' }, 0);

        timelineRef.current = timeline;
      });
    };

    animate();

    return () => {
      if (window.ScrollTrigger) {
        window.ScrollTrigger.getAll().forEach((trigger: any) => trigger.kill());
      }
    };
  }, []);

  return timelineRef;
};
