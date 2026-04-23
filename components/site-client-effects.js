'use client';

import { useEffect } from 'react';

export default function SiteClientEffects() {
  useEffect(() => {
    const body = document.body;
    const input = document.getElementById('switch');
    const toggle = document.getElementById('toggle');
    const topButton = document.getElementById('top-button');
    const intro = document.querySelector('.intro');
    const hand = document.querySelector('.emoji.wave-hand');

    if (!input || !toggle || !topButton || !intro || !hand) {
      return;
    }

    const currentHour = new Date().getHours();
    const night = currentHour >= 19 || currentHour <= 7;

    if (night) {
      input.checked = true;
      body.classList.add('night');
    }

    const onToggleClick = () => {
      if (input.checked) {
        body.classList.remove('night');
      } else {
        body.classList.add('night');
      }
    };

    toggle.addEventListener('click', onToggleClick);

    const introHeight = intro.offsetHeight;

    const onScroll = () => {
      if (window.scrollY > introHeight) {
        topButton.style.display = 'block';
      } else {
        topButton.style.display = 'none';
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });

    const onTopClick = () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    topButton.addEventListener('click', onTopClick);

    const addWave = () => hand.classList.add('wave');
    const removeWave = () => hand.classList.remove('wave');

    const startWaveTimer = setTimeout(addWave, 1000);
    const stopWaveTimer = setTimeout(removeWave, 3000);

    hand.addEventListener('mouseover', addWave);
    hand.addEventListener('mouseout', removeWave);

    const revealTargets = document.querySelectorAll('.waypoint');
    const observer = new IntersectionObserver(
      (entries, intersectionObserver) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('in-view');
            intersectionObserver.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.2,
      }
    );

    revealTargets.forEach((target) => observer.observe(target));

    return () => {
      clearTimeout(startWaveTimer);
      clearTimeout(stopWaveTimer);
      toggle.removeEventListener('click', onToggleClick);
      window.removeEventListener('scroll', onScroll);
      topButton.removeEventListener('click', onTopClick);
      hand.removeEventListener('mouseover', addWave);
      hand.removeEventListener('mouseout', removeWave);
      observer.disconnect();
    };
  }, []);

  return null;
}
