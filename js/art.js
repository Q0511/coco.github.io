/*
 * 椰子与小图标：全部是内联 SVG / Canvas-free 点阵，不依赖外部图片。
 * 暴露 window.COCO_ART = { logo, nutHalf, palm, stamp, icons, sphere }
 */
(function () {
  'use strict';
  var NS = 'http://www.w3.org/2000/svg';

  // 品牌小椰子：圆 + 三个“眼”，用作 logo / 页脚 / 开机动画
  function logo(size) {
    return '<svg viewBox="0 0 32 32" width="' + (size || 26) + '" height="' + (size || 26) + '" aria-hidden="true" fill="none">' +
      '<circle cx="16" cy="16" r="13" stroke="#C9FF3F" stroke-width="1.6"/>' +
      '<circle cx="16" cy="16" r="13" stroke="#E7B77A" stroke-width="1.6" stroke-dasharray="2 4.4" opacity=".7"/>' +
      '<circle cx="12" cy="12.4" r="2" fill="#C9FF3F"/><circle cx="19.4" cy="12.4" r="2" fill="#C9FF3F"/><circle cx="15.7" cy="18.4" r="2" fill="#C9FF3F"/></svg>';
  }

  // 椰子剖面印章（简历右上角）：外壳、果肉、中间空腔
  function stamp() {
    return '<svg viewBox="0 0 100 100" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2">' +
      '<circle cx="50" cy="50" r="44"/><circle cx="50" cy="50" r="38" stroke-dasharray="3 4"/>' +
      '<circle cx="50" cy="50" r="22" stroke-width="1.4"/>' +
      '<path d="M50 6 L50 28 M50 72 L50 94 M6 50 L28 50 M72 50 L94 50 M19 19 L34 34 M66 66 L81 81 M81 19 L66 34 M34 66 L19 81" stroke-width="1.2"/>' +
      '<text x="50" y="54" text-anchor="middle" font-size="10" font-family="monospace" fill="currentColor" stroke="none" letter-spacing="1.5">COCO·26</text></svg>';
  }

  // 棕榈叶线稿（装饰：联系区、数字区边角）
  function palm(opacity) {
    var leaves = '', i, a;
    for (i = -4; i <= 4; i++) {
      a = i * 17;
      leaves += '<path d="M100 200 C100 130 ' + (100 + a * 1.6) + ' 70 ' + (100 + a * 2.6) + ' ' + (60 + Math.abs(a) * .5) + '" />';
    }
    return '<svg viewBox="0 0 200 210" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1" opacity="' + (opacity || .5) + '">' + leaves + '</svg>';
  }

  // 四个标签图标
  var icons = {
    content: '<svg viewBox="0 0 160 118" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"><rect x="26" y="14" width="78" height="92" rx="8"/><path d="M42 36h46M42 52h46M42 68h28"/><path d="M96 86l30-30 12 12-30 30-16 4z" stroke="#E7B77A"/><circle cx="46" cy="90" r="5" fill="currentColor" stroke="none"/></svg>',
    campaign: '<svg viewBox="0 0 160 118" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"><circle cx="30" cy="92" r="8"/><circle cx="80" cy="50" r="8" stroke="#E7B77A"/><circle cx="130" cy="26" r="8"/><path d="M37 86l36-30M88 46l34-16" stroke-dasharray="3 5"/><path d="M20 108h120" opacity=".4"/></svg>',
    insight: '<svg viewBox="0 0 160 118" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"><path d="M22 100h116M22 100V14" opacity=".5"/><rect x="38" y="62" width="16" height="38" rx="3"/><rect x="68" y="40" width="16" height="60" rx="3" stroke="#E7B77A"/><rect x="98" y="24" width="16" height="76" rx="3"/><circle cx="128" cy="30" r="14" opacity=".8"/><path d="M138 40l12 12"/></svg>',
    ai: '<svg viewBox="0 0 160 118" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"><rect x="40" y="30" width="80" height="58" rx="10"/><path d="M80 30V16M66 16h28"/><circle cx="62" cy="58" r="6" stroke="#E7B77A"/><circle cx="98" cy="58" r="6" stroke="#E7B77A"/><path d="M62 76h36"/><path d="M28 50H14M146 50h-14M28 70H14M146 70h-14" opacity=".6"/></svg>'
  };

  /*
   * 点阵球体：斐波那契球面分布 → 绕 Y 轴旋转 → 正交投影，用 SVG circle 绘制。
   * 球面上布置三个“椰子眼”（更大、琥珀色），像一颗数码椰子。
   */
  function sphere(host, opt) {
    opt = opt || {};
    var N = opt.n || 520, R = 100, tiltX = .38;
    var pts = [], i, y, r, th, g = Math.PI * (3 - Math.sqrt(5));
    for (i = 0; i < N; i++) {
      y = 1 - (i / (N - 1)) * 2; r = Math.sqrt(1 - y * y); th = g * i;
      pts.push({ x: Math.cos(th) * r, y: y, z: Math.sin(th) * r, eye: false });
    }
    // 三个椰子眼：在球面上选三个相邻的点
    var eyes = [[.18, .55, .82], [-.28, .62, .73], [-.02, .22, .97]];
    eyes.forEach(function (e) {
      var l = Math.sqrt(e[0] * e[0] + e[1] * e[1] + e[2] * e[2]);
      pts.push({ x: e[0] / l, y: e[1] / l, z: e[2] / l, eye: true });
    });
    var svg = document.createElementNS(NS, 'svg');
    svg.setAttribute('viewBox', '-130 -130 260 260');
    svg.setAttribute('aria-hidden', 'true');
    var gDots = document.createElementNS(NS, 'g');
    svg.appendChild(gDots);
    var els = pts.map(function (p) {
      var c = document.createElementNS(NS, 'circle');
      gDots.appendChild(c); return c;
    });
    host.appendChild(svg);
    var ang = 0, last = 0, running = true, reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
    var mx = 0, my = 0, tx = 0, ty = 0;
    if (opt.follow) window.addEventListener('pointermove', function (e) {
      var b = host.getBoundingClientRect();
      tx = ((e.clientX - (b.left + b.width / 2)) / innerWidth) * .6;
      ty = ((e.clientY - (b.top + b.height / 2)) / innerHeight) * .5;
    }, { passive: true });
    function draw() {
      mx += (tx - mx) * .06; my += (ty - my) * .06;
      var ca = Math.cos(ang + mx), sa = Math.sin(ang + mx), tx2 = tiltX + my, ct = Math.cos(tx2), st = Math.sin(tx2);
      for (var k = 0; k < pts.length; k++) {
        var p = pts[k];
        var x1 = p.x * ca + p.z * sa, z1 = -p.x * sa + p.z * ca;
        var y2 = p.y * ct - z1 * st, z2 = p.y * st + z1 * ct;
        var e = els[k], depth = (z2 + 1) / 2;       // 0 背面 .. 1 正面
        e.setAttribute('cx', (x1 * R).toFixed(1));
        e.setAttribute('cy', (y2 * R).toFixed(1));
        if (p.eye) {
          e.setAttribute('r', (4 + depth * 5).toFixed(1));
          e.setAttribute('fill', '#E7B77A');
          e.setAttribute('opacity', (z2 < -.05 ? 0 : .35 + depth * .65).toFixed(2));
        } else {
          e.setAttribute('r', (.55 + depth * 1.7).toFixed(2));
          e.setAttribute('fill', depth > .62 ? '#C9FF3F' : (depth > .35 ? '#EDEBE4' : '#B88650'));
          e.setAttribute('opacity', (.12 + depth * .88).toFixed(2));
        }
      }
    }
    function frame(t) {
      if (!running) return;
      if (!last) last = t;
      ang += (t - last) * .00028; last = t;
      draw(); requestAnimationFrame(frame);
    }
    draw();
    if (!reduce) requestAnimationFrame(frame);
    // 不在视口里时暂停，省电
    if ('IntersectionObserver' in window) new IntersectionObserver(function (es) {
      var vis = es[0].isIntersecting;
      if (vis && !running && !reduce) { running = true; last = 0; requestAnimationFrame(frame); }
      else if (!vis) running = false;
    }).observe(host);
    return { svg: svg };
  }

  window.COCO_ART = { logo: logo, stamp: stamp, palm: palm, icons: icons, sphere: sphere };
})();
