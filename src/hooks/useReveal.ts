import { useEffect } from 'react';

export const useReveal = () => {
  useEffect(() => {
    const revealElements = document.querySelectorAll('.reveal');
    
    const revealObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if(entry.isIntersecting) {
          entry.target.classList.add('active');
        }
      });
    }, {
      threshold: 0.1,
      rootMargin: "0px 0px -50px 0px"
    });

    revealElements.forEach(el => revealObserver.observe(el));

    // Initial Load Animation
    const initialReveal = () => {
      document.querySelectorAll('.reveal').forEach((el, index) => {
        if(el.getBoundingClientRect().top < window.innerHeight) {
          setTimeout(() => {
            el.classList.add('active');
          }, index * 100);
        }
      });
    };

    initialReveal();
    window.addEventListener('load', initialReveal);

    return () => {
      revealElements.forEach(el => revealObserver.unobserve(el));
      window.removeEventListener('load', initialReveal);
    };
  }, []);
};
