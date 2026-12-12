(() => {
  'use strict';

  const views = {
    fixed: {
      image: 'dall-alto.jpg', alt: 'Quattro monoposto affrontano una curva di Valle Verde, viste dall’alto.',
      caption: 'La mappa mantiene lo stesso orientamento, anche quando cambi direzione.',
    },
    follow: {
      image: 'inseguimento.jpg', alt: 'La pista e le monoposto sono viste dall’alto nella direzione di marcia.',
      caption: 'La telecamera ruota con la monoposto e tiene la strada davanti a te.',
    },
    oblique: {
      image: 'inclinata.jpg', alt: 'La telecamera inclinata segue la monoposto verde da dietro.',
      caption: 'L’inquadratura obliqua segue la monoposto da dietro e allunga la visuale sulla pista.',
    },
  };
  const buttons = [...document.querySelectorAll('[data-view]')];
  const preview = document.getElementById('preview');
  const caption = document.getElementById('caption');
  for (const button of buttons) {
    button.addEventListener('click', () => {
      const view = views[button.dataset.view];
      preview.src = view.image;
      preview.alt = view.alt;
      caption.textContent = view.caption;
      for (const entry of buttons) entry.setAttribute('aria-pressed', String(entry === button));
    });
  }
})();
