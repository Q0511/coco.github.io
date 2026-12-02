(function () {
  'use strict';

  const showcase = document.querySelector('#tag-showcase');
  const coconutButton = document.querySelector('#open-coconut');
  const journey = document.querySelector('#journey');
  const driftView = journey.querySelector('.drift-view');
  const route = document.querySelector('#journey-list');
  const markers = [...route.querySelectorAll('.route-point')];
  const shore = document.querySelector('.resume-shore');
  const shoreLanding = document.querySelector('#shore-landing');
  const sprite = document.querySelector('#voyage-coconut');
  const foam = document.querySelector('.voyage-foam');
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  const mobile = matchMedia('(max-width: 760px)');
  const sticky = matchMedia('(min-width: 761px) and (min-height: 631px)');
  const whole = sprite.getAttribute('src');
  const half = 'assets/img/journey-drift.webp';
  let frame = 0;
  let drop = null;

  const clamp = value => Math.max(0, Math.min(1, value));
  const mix = (start, end, progress) => start + (end - start) * progress;
  function center(element) {
    const rect = element.getBoundingClientRect();
    return { x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 };
  }
  function positionSprite(x, y, rotation, drifting) {
    const source = drifting ? half : whole;
    if (sprite.getAttribute('src') !== source) sprite.src = source;
    sprite.toggleAttribute('data-drifting', drifting);
    sprite.hidden = false;
    sprite.style.transform = 'translate3d(' + x + 'px,' + y + 'px,0) translate(-50%,-50%) rotate(' + rotation + 'deg)';
    foam.hidden = !drifting;
    if (drifting) {
      foam.style.transform = 'translate3d(' + (x - (mobile.matches ? 8 : 17)) + 'px,' + (y + 12) + 'px,0) translate(-50%,-50%)';
    }
  }

  function update(now) {
    frame = 0;
    const height = innerHeight;
    if (drop) {
      const target = center(coconutButton);
      const fall = clamp((now - drop.started) / 710);
      if (motion.matches || fall === 1 || target.y < 75 || target.y >= height) {
        finishDrop();
      } else {
        positionSprite(mix(drop.x, target.x, fall), mix(drop.y, target.y, fall ** 1.55), -16 + fall * 132, false);
        schedule();
        return;
      }
    }
    const journeyRect = journey.getBoundingClientRect();
    const routePoints = markers.map(center);
    const first = routePoints[0];
    const last = routePoints.at(-1);
    const shoreRect = shore.getBoundingClientRect();
    const shorePoint = center(shoreLanding);
    const reduced = motion.matches;
    const shoreStart = height * (mobile.matches ? .88 : .79);
    const arrival = clamp((shoreStart - shoreRect.top) / Math.max(1, shorePoint.y - shoreRect.top + height * .12));
    let progress;
    if (reduced) {
      progress = 1;
    } else if (mobile.matches) {
      progress = clamp((height * .56 - first.y) / Math.max(1, last.y - first.y));
    } else {
      const stickyDistance = sticky.matches ? journeyRect.height - driftView.offsetHeight - 72 : journeyRect.height * .48;
      progress = clamp((height * .52 - journeyRect.top) / Math.max(1, height * .52 + stickyDistance));
    }
    route.style.setProperty('--jp', progress);
    route.style.setProperty('--route-length', Math.max(0, last.y - first.y) + 'px');
    markers.forEach((marker, index) => {
      const reached = mobile.matches && !reduced ? routePoints[index].y <= height * .56 :
        progress + .00001 >= index / (markers.length - 1);
      marker.parentElement.toggleAttribute('data-reached', reached);
    });

    const driftVisible = !reduced && arrival < 1 && first.y <= height * .86 && shorePoint.y > height * .58;
    shore.toggleAttribute('data-arriving', driftVisible);
    if (driftVisible) {
      const point = progress * (routePoints.length - 1);
      const index = Math.min(routePoints.length - 2, Math.floor(point));
      const t = point - index;
      const from = routePoints[index], to = routePoints[index + 1];
      const x = mix(from.x, to.x, t);
      const y = mix(from.y, to.y, t) - 7 + Math.sin(progress * Math.PI * 8) * 5;
      const wash = arrival * arrival * (3 - 2 * arrival);
      const targetY = mix(y, shorePoint.y, wash);
      const travel = mobile.matches && wash > 0 ?
        wash * clamp((targetY - markers.at(-1).parentElement.getBoundingClientRect().bottom) / 64) : wash;
      positionSprite(mix(x, shorePoint.x, travel), targetY, Math.sin(progress * 11) * 8 * (1 - wash), true);
      return;
    }
    sprite.hidden = true;
    foam.hidden = true;
  }

  function resetDrop() {
    if (!drop) return;
    showcase.removeAttribute('data-falling');
    drop = null;
  }

  function finishDrop() {
    resetDrop();
    showcase.dispatchEvent(new Event('coconut:landed'));
  }

  coconutButton.addEventListener('click', () => {
    if (drop) return;
    if (motion.matches) {
      finishDrop();
      return;
    }
    const target = center(coconutButton);
    drop = {
      started: performance.now(),
      x: Math.min(target.x + innerWidth * .21, innerWidth * .86),
      y: Math.max(80, target.y - Math.min(300, innerHeight * .4))
    };
    showcase.setAttribute('data-falling', '');
    schedule();
  });

  function schedule() {
    if (!frame) frame = requestAnimationFrame(update);
  }
  addEventListener('scroll', schedule, { passive: true });
  addEventListener('resize', schedule);
  addEventListener('pageshow', schedule);
  addEventListener('load', schedule);
  showcase.addEventListener('coconut:revealed', () => {
    resetDrop();
    schedule();
  });
  motion.addEventListener('change', schedule);
  schedule();
})();
