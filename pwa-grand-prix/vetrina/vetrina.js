(() => {
  'use strict';

  const views = {
    fixed: {
      image: 'dall-alto.jpg', alt: 'La pista di Valle Verde e le monoposto viste dall’alto.',
      caption: 'La telecamera guarda la pista in verticale a 90° e mostra la monoposto solo dall’alto.',
    },
    follow: {
      image: 'inseguimento.jpg', alt: 'La pista e le monoposto sono viste dall’alto nella direzione di marcia.',
      caption: 'La telecamera ruota con la monoposto e tiene la strada davanti a te.',
    },
    oblique: {
      image: 'inclinata.jpg', alt: 'La telecamera inclinata segue la monoposto verde da dietro.',
      caption: 'L’inquadratura obliqua segue la monoposto da dietro e allunga la visuale sulla pista.',
    },
    highChase: {
      image: 'inseguimento-alto.jpg', alt: 'La monoposto verde nella parte bassa dello schermo si avvicina alla curva.',
      caption: 'La telecamera segue la monoposto da molto in alto, leggermente arretrata per mostrare parte del retro.',
    },
    cockpit: {
      image: 'abitacolo.png', alt: 'La pista e le monoposto rivali viste dall’abitacolo a Porto Azzurro.',
      caption: 'Guarda la pista dal posto del pilota, attraverso l’halo della monoposto.',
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
