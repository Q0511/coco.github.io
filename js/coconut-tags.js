(function () {
  'use strict';

  const showcase = document.querySelector('#tag-showcase');
  const coconut = document.querySelector('#open-coconut');
  const showTags = document.querySelector('#all-tags');
  const controls = [coconut, showTags];
  const shell = showcase.querySelector('.landing-shell');
  const grid = document.querySelector('#tags-grid');
  const effects = showcase.querySelector('.coconut-effects');
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  const colors = ['#ed768a', '#faa56f', '#ffdf79', '#9bd59a', '#7edbd9', '#99b8ff', '#c89be4'];

  function burstRays() {
    const rays = document.createElement('canvas');
    rays.className = 'coconut-rays';
    rays.width = 188;
    rays.height = 96;
    const ctx = rays.getContext('2d');
    if (!ctx) return;
    [-1, -.48, 0, .48, 1].forEach((direction, index) => {
      for (let row = 0; row < 43; row++) {
        const t = row / 42;
        const x = 94 + direction * 73 * t + Math.sin(row * .43 + index) * 2.5 * t;
        const y = 94 - row * 2;
        colors.forEach((color, band) => {
          ctx.fillStyle = color;
          ctx.fillRect(Math.round(x + (band - 3) * (1 + t * .8)), y, 2, 2);
        });
      }
    });
    effects.appendChild(rays);
    rays.animate([
      { transform: 'translateX(-50%) scale(.14,.05)', opacity: 0 },
      { transform: 'translateX(-50%) scale(.93,1)', opacity: .92, offset: .42 },
      { transform: 'translateX(-50%) scale(1.02,1.07)', opacity: 0 }
    ], { duration: 645, easing: 'ease-out' }).finished.catch(() => {}).then(() => rays.remove());
  }

  function burst() {
    burstRays();
    const rainbow = document.createElement('canvas');
    rainbow.width = 180;
    rainbow.height = 85;
    rainbow.className = 'coconut-rainbow';
    const ctx = rainbow.getContext('2d');
    if (ctx) {
      for (let y = 0; y < rainbow.height; y += 2) {
        for (let x = 0; x < rainbow.width; x += 2) {
          const radius = Math.hypot(x - 90, (y - 84) * 1.18);
          const band = Math.floor((85 - radius) / 5);
          if (band >= 0 && band < colors.length) {
            ctx.fillStyle = colors[band];
            ctx.fillRect(x, y, 2, 2);
          }
        }
      }
      effects.appendChild(rainbow);
      rainbow.animate([
        { opacity: 0, transform: 'scale(.15,.06)' },
        { opacity: 1, transform: 'scale(1.04,1)', offset: .34 },
        { opacity: .86, transform: 'scale(1.08,1.04)', offset: .64 },
        { opacity: 0, transform: 'scale(1.17,1.12)' }
      ], { duration: 1030, easing: 'ease-out' }).finished.catch(() => {}).then(() => rainbow.remove());
    }

    for (let i = 0; i < 28; i++) {
      const particle = document.createElement('i');
      particle.className = i % 5 === 0 ? 'spark is-star' : 'spark';
      particle.style.setProperty('--spark-color', colors[i % colors.length]);
      effects.appendChild(particle);
      const angle = Math.PI * (i / 27);
      const dx = Math.cos(angle) * (75 + (i * 47) % 130);
      const dy = 40 + Math.sin(angle) * (60 + (i * 67) % 100);
      particle.animate([
        { opacity: 1, transform: 'translate(0,0) scale(.45)' },
        { opacity: 1, transform: 'translate(' + dx + 'px,' + -dy + 'px) rotate(70deg)', offset: .66 },
        { opacity: 0, transform: 'translate(' + dx * 1.15 + 'px,' + (-dy + 29) + 'px) rotate(110deg) scale(.5)' }
      ], { duration: 670 + (i % 8) * 26, delay: i % 4 * 26, fill: 'backwards', easing: 'cubic-bezier(.15,.75,.3,1)' })
        .finished.catch(() => {}).then(() => particle.remove());
    }
  }

  function fanCards() {
    const origin = shell.getBoundingClientRect();
    const originX = origin.left + origin.width / 2;
    const originY = origin.top + origin.height * .38;
    [...grid.children].forEach((card, i) => {
      const target = card.getBoundingClientRect();
      const dx = originX - target.left - target.width / 2;
      const dy = originY - target.top - target.height / 2;
      const angle = (i - 1.5) * 18;
      card.animate([
        { opacity: 0, transform: `translate(${dx}px, ${dy}px) rotate(${angle}deg) scale(.22)` },
        { opacity: 1, transform: `translate(${dx * .16}px, ${dy * .2 - 14}px) rotate(${angle * .46}deg) scale(.94)`, offset: .72 },
        { opacity: 1, transform: 'none' }
      ], { duration: 570, delay: 155 + i * 65, fill: 'backwards', easing: 'cubic-bezier(.18,.78,.26,1)' });
    });
  }

  function reveal(animate) {
    if (showcase.dataset.packState === 'open') return;
    const moveFocus = controls.includes(document.activeElement);
    showcase.dataset.packState = 'open';
    controls.forEach(button => button.setAttribute('aria-expanded', 'true'));
    coconut.hidden = true;
    showTags.parentElement.hidden = true;
    shell.hidden = false;
    grid.hidden = false;
    if (animate) {
      burst();
      fanCards();
      shell.animate([{ transform: 'scale(.72)' }, { transform: 'scale(1.075)', offset: .48 }, { transform: 'none' }],
        { duration: 360, easing: 'ease-out' });
    }
    document.querySelector('#draw-announcement').textContent = '四张标签已展开。点选标签可进入对应的作品分类。';
    if (moveFocus) grid.firstElementChild.focus({ preventScroll: animate });
    showcase.dispatchEvent(new Event('coconut:revealed'));
  }

  showTags.addEventListener('click', () => reveal(false));
  showcase.addEventListener('coconut:landed', () => reveal(!motion.matches));
  motion.addEventListener('change', () => {
    if (!motion.matches) return;
    effects.getAnimations({ subtree: true }).concat(shell.getAnimations(), grid.getAnimations({ subtree: true }))
      .forEach(animation => animation.cancel());
  });
})();
