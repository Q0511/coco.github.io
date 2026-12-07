(function () {
  'use strict';
  var P = window.COCO_PROFILE || {}, TAGS = window.COCO_TAGS, WORKS = window.COCO_WORKS.filter(function (work) { return !work.hidden; }), TL = window.COCO_TIMELINE, ART = window.COCO_ART;
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function has(v) { return v && String(v).trim(); }
  function pad(n) { return (n < 10 ? '0' : '') + n; }

  // 配置是个人资料的唯一来源，同步首页、搜索摘要和分享标题。
  (function renderIdentity() {
    if (!$('#hero-identity')) return;
    var name = has(P.realName) ? P.realName : (P.name || 'Coco');
    var education = (P.education || []).map(function (e) { return [e.school, e.major].filter(has).join(' · '); }).filter(has).join(' / ');
    $('#hero-identity').innerHTML = esc(name) + ' <span> / ' + esc(P.name || 'Coco') + '</span>';
    $('#hero-profile').textContent = [P.role, education].filter(has).join(' · ');
    document.title = name + ' Coco｜内容 × 运营 × AI · 个人简历与作品集';
    $('meta[property="og:title"]').content = name + ' Coco｜内容 × 运营 × AI';
    $('meta[name="description"]').content = name + ' Coco 的个人简历与作品集：' + [P.role, education].filter(has).join('，') + '。展示内容策划、项目运营、用户研究与 AI 协作案例。';
    $('meta[property="og:description"]').content = $('meta[name="description"]').content;
  })();

  var TAG_COPY = {
    content: '把复杂的资料变成读者看得懂的表达：物料、教程、通知、SOP 文档。',
    campaign: '协助推进项目、整理对外材料，也参与改进团队的协作指引。',
    insight: '做用户画像、赛事和岗位调研，从数据里找出值得改变决策的发现。',
    ai: '用 AI 生图、写教程、搭 Skill，把重复的活变成可复用的流程。',
    tools: '从日常需求出发，做可以在聊天里操作的任务工具。',
    video: '从分镜到声音，用短片呈现一段经历或一个观点。',
    delivery: '把规则、入口和资料整理成学员能使用、同事能接手的交付物。',
    product: '从真实使用任务出发，记录交互卡点并提出可验证的改进建议。'
  };
  function count(tag) { return WORKS.filter(function (w) { return w.tags.indexOf(tag) > -1; }).length; }

  /* ---------- 静态装饰 ---------- */
  $('#nav-logo').innerHTML = ART.logo(26);
  $('#foot-logo').innerHTML = ART.logo(20) + 'COCO · 2026';
  if ($('#boot-logo')) $('#boot-logo').innerHTML = ART.logo(54).replace('<svg', '<svg style="animation:spin 2.4s linear infinite;margin-bottom:22px"');

  /* ---------- 开机动画 ---------- */
  var boot = $('#boot'), bootDone = false;
  function finishBoot() {
    if (bootDone) return; bootDone = true;
    boot.classList.add('done'); document.documentElement.classList.add('is-ready'); document.body.classList.add('is-ready');
    sessionStorage.setItem('coco-booted', '1');
    if (!document.querySelector('dialog[open]')) document.documentElement.classList.remove('lock');
    setTimeout(function () { boot.remove(); }, 900);
  }
  (function () {
    if (!boot) { document.body.classList.add('is-ready'); return; }
    if (reduce || sessionStorage.getItem('coco-booted')) { boot.remove(); bootDone = true; document.documentElement.classList.add('is-ready'); document.body.classList.add('is-ready'); return; }
    document.documentElement.classList.add('lock');
    boot.addEventListener('click', finishBoot);
    var fill = $('#boot-fill'), pct = $('#boot-pct'), p = 0, t0 = performance.now(), L2 = $('#boot-l2'), L1 = $('#boot-l1');
    (function tick(now) {
      if (bootDone) return;
      p = Math.min(1, (now - t0) / 1500);
      fill.style.width = (p * 100) + '%'; pct.textContent = Math.round(p * 100) + '%';
      if (p > .45) { L1.innerHTML = '&gt; loading assets… <b>ok</b>'; L2.style.opacity = 1; }
      if (p >= 1) { L2.innerHTML = '&gt; cracking the coconut… <b>done</b>'; sessionStorage.setItem('coco-booted', '1'); return setTimeout(finishBoot, 260); }
      requestAnimationFrame(tick);
    })(t0);
  })();

  function toast(msg) { var t = $('#toast'); t.textContent = msg; t.classList.add('show'); clearTimeout(toast.t); toast.t = setTimeout(function () { t.classList.remove('show'); }, 2400); }
  function rain(n) {
    if (reduce) return;
    var layer = document.createElement('div');
    layer.style.cssText = 'position:fixed;inset:0;z-index:300;pointer-events:none;overflow:hidden';
    document.body.appendChild(layer);
    for (var i = 0; i < n; i++) {
      var s = document.createElement('span'), size = 18 + Math.random() * 26;
      s.textContent = ['🥥', '🥥', '🌴', '✦'][i % 4];
      s.style.cssText = 'position:absolute;top:-60px;left:' + (Math.random() * 100) + '%;font-size:' + size + 'px;opacity:.95;will-change:transform';
      layer.appendChild(s);
      s.animate([{ transform: 'translateY(0) rotate(0deg)' }, { transform: 'translateY(' + (innerHeight + 120) + 'px) rotate(' + (Math.random() * 720 - 360) + 'deg)' }], { duration: 1800 + Math.random() * 1600, delay: Math.random() * 700, easing: 'cubic-bezier(.3,.1,.6,1)', fill: 'forwards' });
    }
    setTimeout(function () { layer.remove(); }, 4600);
  }
  // 键盘彩蛋：输入 coco
  (function () {
    var buf = '';
    if (!$('#toast')) return;
    document.addEventListener('keydown', function (e) {
      if (/input|textarea/i.test((e.target.tagName || ''))) return;
      if (e.key.length !== 1) return;
      buf = (buf + e.key.toLowerCase()).slice(-4);
      if (buf === 'coco') { buf = ''; toast('🥥 你发现了彩蛋：椰子雨！'); rain(34); }
    });
    // 控制台彩蛋
    try { console.log('%c🥥 COCO', 'font:italic 700 28px serif;color:#C9FF3F;background:#0A0B0A;padding:6px 14px;border-radius:8px', '\n欢迎翻看代码。想聊聊的话，页面最下面有联系方式。'); } catch (_) { }
  })();

  /* ---------- 实时时钟（上海时间） ---------- */
  (function () {
    var el = $('#clock-time');
    if (!el) return;
    function tick() {
      try { el.textContent = new Intl.DateTimeFormat('en-GB', { timeZone: 'Asia/Shanghai', hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false }).format(new Date()); }
      catch (_) { var d = new Date(); el.textContent = pad(d.getHours()) + ':' + pad(d.getMinutes()) + ':' + pad(d.getSeconds()); }
    }
    tick(); setInterval(tick, 1000);
  })();

  var tagOrder = ['content', 'campaign', 'insight', 'ai'];
  var tagsGrid = $('#tags-grid');
  if (tagsGrid) tagsGrid.innerHTML = tagOrder.map(function (key) {
    return '<a class="pack-card" href="portfolio.html?tag=' + key + '#portfolio-projects" data-pack-tag="' + key + '">' +
      '<span class="pack-card-art"><img src="assets/img/tag-card-' + key + '.webp" alt="" width="480" height="480"></span>' +
      '<span class="pack-card-copy"><strong>' + esc(TAGS[key].zh) + '</strong>' +
      '<span class="tag-summary">' + esc(TAG_COPY[key]) + '</span>' +
      '<span class="tag-link-label">看 ' + count(key) + ' 项作品 <span aria-hidden="true">↗</span></span></span></a>';
  }).join('');

  var timeline = $('#journey-list');
  if (timeline) timeline.innerHTML = TL.map(function (step) {
    return '<li><span class="route-point" aria-hidden="true"></span><div class="journey-copy"><span class="n">' +
      esc(step.step) + '</span><h3>' + esc(step.title) + '</h3><p>' + esc(step.text) + '</p></div></li>';
  }).join('');

  var portfolioWorks = WORKS;
  var previewIndex = -1;
  var openingPack = null, draggedPack = null;
  var selectPackById;
  var packSoundEnabled = true, packAudio, tearBuffer;
  var rankLabels = { R: '单主题', RR: '多步骤', S: '综合交付' };
  function renderPortfolio() {
    var list = $('#portfolio-list');
    if (!list) return;
    var params = new URLSearchParams(location.search);
    var gallery = params.get('view') !== 'theater';
    var requestedTag = params.get('tag');
    var portfolioTags = Object.keys(TAGS);
    var active = portfolioTags.includes(requestedTag) ? requestedTag : '';
    document.body.dataset.portfolioView = gallery ? 'gallery' : 'theater';
    $('.gallery-lead').hidden = !gallery;
    $('.portfolio-hero').hidden = gallery;
    $('.portfolio-pack-guide').hidden = !gallery;
    if (!gallery) $('#portfolio-works-title').textContent = '作品集';
    if (active) $('.gallery-lead-actions .btn').href = 'portfolio.html#portfolio-projects';
    portfolioWorks = active ? WORKS.filter(function (work) { return work.tags.includes(active); }) : WORKS;
    $('#portfolio-filters').innerHTML = [''].concat(portfolioTags).map(function (key) {
      var filter = new URLSearchParams();
      if (!gallery) filter.set('view', 'theater');
      if (key) filter.set('tag', key);
      return '<a href="portfolio.html' + (filter.size ? '?' + esc(filter.toString()) : '') + '#portfolio-projects"' +
        (key === active ? ' aria-current="page"' : '') + '>' + (key ? esc(TAGS[key].zh) : '全部') +
        ' <span>' + (key ? count(key) : WORKS.length) + '</span></a>';
    }).join('');
    if (active) {
      $('#portfolio-description').textContent = TAG_COPY[active];
      $('#portfolio-description').hidden = false;
    }
    $('#portfolio-ripple').addEventListener('click', function () {
      var wave = document.createElement('span');
      wave.className = 'portfolio-wave';
      wave.setAttribute('aria-hidden', 'true');
      $('.portfolio-hero').appendChild(wave);
      wave.addEventListener('animationend', function () { wave.remove(); }, { once: true });
    });
    if (gallery) {
      $('#works').dataset.layout = 'gallery';
      $('#portfolio-preview').hidden = true;
      list.innerHTML = portfolioWorks.map(renderWorkPack).join('');
      setupPackSound();
      setupPackCarousel(list);
      return;
    }
    list.innerHTML = portfolioWorks.map(function (work, index) {
      return '<li class="work"><button class="work-row" type="button" data-preview-index="' + index +
        '" aria-controls="portfolio-preview" aria-pressed="false"><span class="work-no" aria-hidden="true">' + pad(index + 1) +
        '</span><span class="work-main"><strong>' + esc(work.title) + '</strong><span class="sub">' +
        work.tags.map(function (tag) { return esc(TAGS[tag].zh); }).join(' · ') +
        '</span></span><span class="work-index-arrow" aria-hidden="true">→</span></button></li>';
    }).join('');
    list.addEventListener('click', function (event) {
      var row = event.target.closest('[data-preview-index]');
      if (!row) return;
      selectPortfolioWork(Number(row.dataset.previewIndex));
      if (matchMedia('(max-width: 760px)').matches) $('#portfolio-preview').scrollIntoView({ block: 'start' });
    });
    list.addEventListener('focusin', function (event) {
      selectPortfolioWork(Number(event.target.dataset.previewIndex));
    });
    list.addEventListener('keydown', function (event) {
      if (event.key !== 'ArrowUp' && event.key !== 'ArrowDown') return;
      event.preventDefault();
      var next = (previewIndex + (event.key === 'ArrowDown' ? 1 : -1) + portfolioWorks.length) % portfolioWorks.length;
      $('[data-preview-index="' + next + '"]', list).focus();
    });
    $$('[data-preview-step]').forEach(function (button) {
      button.disabled = portfolioWorks.length < 2;
      button.addEventListener('click', function () {
        selectPortfolioWork((previewIndex + Number(button.dataset.previewStep) + portfolioWorks.length) % portfolioWorks.length);
      });
    });
    selectPortfolioWork(0);
  }

  function setupPackSound() {
    if (!window.AudioContext && !window.webkitAudioContext) return;
    var toggle = $('#work-pack-sound');
    try { packSoundEnabled = localStorage.getItem('coco-pack-sound') !== 'off'; }
    catch (_) { /* The current page can still control audio. */ }
    function updateToggle() {
      toggle.setAttribute('aria-pressed', String(packSoundEnabled));
      toggle.textContent = packSoundEnabled ? '音效开' : '音效关';
    }
    toggle.addEventListener('click', function () {
      packSoundEnabled = !packSoundEnabled;
      try { localStorage.setItem('coco-pack-sound', packSoundEnabled ? 'on' : 'off'); }
      catch (_) { /* Keep the setting for the current page. */ }
      updateToggle();
    });
    updateToggle();
    toggle.hidden = false;
  }

  function playPackTear() {
    var Audio = window.AudioContext || window.webkitAudioContext;
    if (!packSoundEnabled || !Audio) return;
    try {
      if (!packAudio) packAudio = new Audio();
      if (packAudio.state === 'suspended') packAudio.resume().catch(function () {});
      if (!tearBuffer) {
        var sampleRate = packAudio.sampleRate;
        tearBuffer = packAudio.createBuffer(1, Math.ceil(sampleRate * .34), sampleRate);
        var samples = tearBuffer.getChannelData(0);
        for (var i = 0; i < samples.length; i++) {
          var time = i / sampleRate;
          var rustle = Math.min(1, time * 70) * Math.exp(-time * 7) * (.48 + .52 * Math.sin(time * 175) ** 2);
          var snapTime = Math.max(0, time - .185);
          var snap = Math.min(1, snapTime * 480) * Math.exp(-snapTime * 49);
          samples[i] = (Math.random() * 2 - 1) * (rustle * .13 + snap * .19) * Math.min(1, (.34 - time) * 45);
        }
      }
      var source = packAudio.createBufferSource();
      var foil = packAudio.createBiquadFilter();
      foil.type = 'bandpass';
      foil.frequency.value = 2100;
      foil.Q.value = .72;
      source.buffer = tearBuffer;
      source.connect(foil);
      foil.connect(packAudio.destination);
      source.onended = function () { source.disconnect(); foil.disconnect(); };
      source.start();
    } catch (_) { /* Opening still works when audio is unavailable. */ }
  }

  function setupPackCarousel(list) {
    var slides = Array.from(list.children);
    var arrows = $$('[data-pack-step]');
    var position = $('#work-pack-position');
    var index = 0;

    function showPack(next, direction) {
      var focusPack = list.contains(document.activeElement);
      index = next;
      var previous = (index + slides.length - 1) % slides.length;
      var following = (index + 1) % slides.length;
      list.dataset.turn = direction > 0 ? 'next' : direction < 0 ? 'previous' : '';
      slides.forEach(function (slide, i) {
        var slot = i === index ? 'active' : i === following ? 'next' : i === previous ? 'previous' : '';
        slide.dataset.packSlot = slot;
        slide.hidden = !slot;
        var work = portfolioWorks[i];
        var pack = $('a', slide);
        if (slot === 'active') {
          pack.setAttribute('aria-current', 'true');
          pack.setAttribute('aria-haspopup', 'dialog');
          pack.setAttribute('aria-label', '撕开「' + work.title + '」卡包，难度 ' + work.rank);
        } else {
          pack.removeAttribute('aria-current');
          pack.removeAttribute('aria-haspopup');
          pack.setAttribute('aria-label', '切换到「' + work.title + '」卡包');
        }
      });
      position.textContent = pad(index + 1) + ' / ' + pad(slides.length);
      if (focusPack) $('a', slides[index]).focus({ preventScroll: true });
    }

    function turnPack(step) {
      if (slides.length < 2 || openingPack || dlg.open) return;
      showPack((index + step + slides.length) % slides.length, step);
    }

    selectPackById = function (id, direction) {
      var next = portfolioWorks.findIndex(function (work) { return work.id === id; });
      if (next !== -1 && next !== index) showPack(next, direction || 0);
    };
    arrows.forEach(function (arrow) {
      arrow.hidden = slides.length < 2;
      arrow.addEventListener('click', function () { turnPack(Number(arrow.dataset.packStep)); });
    });
    list.parentElement.addEventListener('keydown', function (event) {
      if (event.altKey || event.ctrlKey || event.metaKey || (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight')) return;
      event.preventDefault();
      turnPack(event.key === 'ArrowRight' ? 1 : -1);
    });
    showPack(0, 0);
    position.hidden = false;
    enablePackGestures(list, turnPack);
  }

  function renderWorkPack(work) {
    var labels = work.tags.map(function (tag) { return TAGS[tag].zh; }).join(' · ');
    var covers = {
      banners: 'tag-card-ai.webp',
      tutorials: 'tag-card-content.webp',
      'task-workbench': 'coast-card-back.webp',
      'fyagent-review': 'portfolio-cover-pixel.webp',
      'knowledge-handoff': 'coast-tag-art.webp'
    };
    var coverImage = work.poster || (work.video ? 'work-' + work.video + '.webp' :
      covers[work.id] || 'tag-card-' + (['content', 'campaign', 'insight', 'ai'].includes(work.tags[0]) ? work.tags[0] :
        work.tags[0] === 'delivery' ? 'campaign' : 'ai') + '.webp');
    return '<li class="work"><a class="gallery-work" data-pack="' + work.id + '" data-cover="' + work.cover +
      '" href="#case-' + work.id + '" draggable="false">' +
      '<span class="work-pack-seal" aria-hidden="true"><span>撕开封条</span><span>⟷</span></span>' +
      '<span class="pack-insert" aria-hidden="true"><span>' + esc(work.title) + '</span></span>' +
      '<div class="pack-wrapper"><img class="pack-cover-image" src="assets/img/' + esc(coverImage) + '" alt="" draggable="false">' +
      '<div class="pack-heading"><p>' + esc(labels) + '</p>' + rankBadge(work) + '</div>' +
      '<div class="pack-title-block"><h3 class="pack-name">' + esc(work.title) + '</h3>' +
      '<span class="pack-signature" aria-hidden="true">COCO / PORTFOLIO</span></div>' +
      '<span class="pack-foil-glint" aria-hidden="true"></span></div></a></li>';
  }

  function rankBadge(work) {
    return '<span class="pack-rank" data-rank="' + work.rank + '" title="' + esc(rankLabels[work.rank]) + '">' + work.rank + '</span>';
  }

  function revealPack(pack) {
    if (openingPack || dlg.open) return;
    playPackTear();
    function showCase() {
      openingPack = null;
      pack.classList.remove('is-opening', 'is-peeling');
      pack.style.removeProperty('--tear');
      if (dlg.open) return;
      pack.focus({ preventScroll: true });
      openCase(pack.dataset.pack);
    }
    if (reduce) return showCase();
    openingPack = pack;
    pack.classList.add('is-opening');
    setTimeout(showCase, 650);
  }

  function enablePackGestures(list, turnPack) {
    var drag = null;
    list.addEventListener('dragstart', function (event) { event.preventDefault(); });
    list.addEventListener('pointerdown', function (event) {
      if (openingPack || !event.isPrimary || event.button !== 0) return;
      draggedPack = null;
      var pack = event.target.closest('[data-pack-slot="active"] [data-pack]');
      if (!pack) return;
      var seal = event.target.closest('.work-pack-seal');
      drag = {
        pack: pack, seal: seal, id: event.pointerId, x: event.clientX, y: event.clientY,
        threshold: seal ? Math.min(86, seal.clientWidth * .38) : 48
      };
      event.target.setPointerCapture(event.pointerId);
    });
    list.addEventListener('pointermove', function (event) {
      if (!drag && !reduce && event.pointerType === 'mouse') {
        var pack = event.target.closest('[data-pack-slot="active"] [data-pack]');
        if (pack && !openingPack) {
          var bounds = pack.getBoundingClientRect();
          pack.style.setProperty('--foil-x', (event.clientX - bounds.left) + 'px');
          pack.style.setProperty('--foil-y', (event.clientY - bounds.top) + 'px');
        }
      }
      if (drag?.id !== event.pointerId) return;
      var distance = event.clientX - drag.x;
      if (Math.abs(distance) < 8 || Math.abs(distance) < Math.abs(event.clientY - drag.y)) return;
      if (drag.seal) {
        drag.pack.classList.toggle('tear-left', distance < 0);
        if (!reduce) {
          drag.pack.classList.add('is-peeling');
          drag.pack.style.setProperty('--tear', Math.min(100, Math.abs(distance) / drag.threshold * 100) + '%');
        }
      }
    });
    function finish(event) {
      if (drag?.id !== event.pointerId) return;
      var { pack, seal, x, y, threshold } = drag;
      var delta = event.clientX - x;
      var distance = Math.abs(delta);
      var vertical = Math.abs(event.clientY - y);
      drag = null;
      if (event.type === 'pointerup' && Math.max(distance, vertical) > 10) draggedPack = pack;
      var completed = event.type === 'pointerup' && distance >= threshold && distance > vertical;
      if (completed && seal) return revealPack(pack);
      pack.classList.remove('is-peeling');
      pack.style.removeProperty('--tear');
      if (completed) turnPack(delta < 0 ? 1 : -1);
    }
    list.addEventListener('pointerup', finish);
    list.addEventListener('pointercancel', finish);
    list.addEventListener('lostpointercapture', finish);
  }

  function selectPortfolioWork(index) {
    var work = portfolioWorks[index];
    var stage = $('#pv-stage');
    if (!stage || !work || previewIndex === index || $('#portfolio-preview').hidden) return;
    previewIndex = index;
    $$('#portfolio-list button').forEach(function (row, i) {
      row.setAttribute('aria-pressed', String(i === index));
      row.classList.toggle('is-active', i === index);
    });
    $('#pv-no').textContent = pad(index + 1) + ' / ' + pad(portfolioWorks.length);
    $('#pv-tide').innerHTML = portfolioWorks.map(function (_, i) {
      return '<span class="tide-mark' + (i === index ? ' is-current' : i < index ? ' is-past' : '') + '"></span>';
    }).join('');
    $('#pv-title').textContent = work.title;
    $('#pv-description').textContent = work.takeaway || work.subtitle;
    $('#pv-link').href = '#case-' + work.id;
    stage.dataset.cover = work.cover;
    stage.innerHTML = portfolioArt(work);
  }

  function portfolioArt(work, compact) {
    if (work.poster) return portfolioPoster(work, compact);
    if (work.video) {
      return compact ? '<img class="pv-poster" src="assets/img/work-' + work.video +
        '.webp" alt="' + esc(work.posterAlt) + '" width="768" height="432">' : portfolioVideo(work);
    }
    if (work.panels) return portfolioPanels(work.panels.filter(function (_, index) { return index % 2 === 0; }));
    var chart = work.blocks.find(function (block) { return block.chart; });
    if (chart) return '<div class="pv-chart">' + chart.chart.map(function (row) {
      return '<div><span>' + esc(row[0]) + '</span><b>' + row[1] + '%</b><i style="--value:' + row[1] +
        '%"></i></div>';
    }).join('') + (compact ? '' : '<p>' + esc(chart.caption) + '</p>') + '</div>';
    if (work.previewSteps && !compact) return renderSkillControls(work, 'portfolio-step-detail');
    var flow = work.blocks.find(function (block) { return block.flow; });
    var entries = flow ? flow.flow.map(function (step, i) { return [pad(i + 1), step]; }) : work.stats;
    if (compact) entries = entries.slice(0, 3);
    return '<div class="pv-steps">' + entries.map(function (row) {
      return '<div><span>' + esc(row[0]) + '</span><b>' + esc(row[1]) + '</b></div>';
    }).join('') + '</div>';
  }

  function portfolioPoster(work, compact) {
    return '<img class="' + (compact ? 'pv-poster' : 'case-project-poster') +
      '" src="assets/img/' + esc(work.poster) + '" alt="' + esc(work.posterAlt) + '" width="941" height="1672" loading="lazy">';
  }

  function portfolioPanels(labels) {
    return '<ul class="sanitized-panels">' + labels.map(function (label) {
      return '<li><b>' + esc(label) + '</b><span aria-hidden="true"></span></li>';
    }).join('') + '</ul>';
  }

  function portfolioVideo(work) {
    return '<figure class="pv-film"><video controls playsinline preload="none" poster="assets/img/work-' + work.video +
      '.webp" aria-label="' + esc(work.title) + '片段"><source src="assets/video/' + work.video +
      '.mp4" type="video/mp4"></video><figcaption>成片节选 · 12 秒</figcaption></figure>';
  }

  function renderSkillPreview(work) {
    return '<section class="case-sec"><h3>试用流程</h3>' + renderSkillControls(work, 'pv-step-detail') + '</section>';
  }

  function renderSkillControls(work, detailId) {
    var steps = work.blocks.find(function (block) { return block.flow; }).flow;
    return '<div class="pv-interactive" data-flow-work="' + work.id +
      '"><div class="pv-steps pv-' + work.cover + '">' + steps.map(function (step, i) {
        return '<button type="button" data-flow-step="' + i + '" aria-pressed="' + (i === 0) +
          '" aria-controls="' + detailId + '"><span>' + pad(i + 1) + '</span><b>' + esc(step) + '</b></button>';
      }).join('') + '</div><p id="' + detailId + '" class="pv-step-detail" role="status">' + esc(work.previewSteps[0]) +
      '</p></div>';
  }

  /* ---------- 简历 ---------- */
  function renderCV() {
    var name = has(P.realName) ? esc(P.realName) : esc(P.name || 'Coco');
    var roleTxt = has(P.role) ? esc(P.role) : '<span class="todo">岗位名称待补充</span>';
    var contact = [];
    if (has(P.email)) contact.push('<a href="mailto:' + esc(P.email) + '">' + esc(P.email) + '</a>');
    if (has(P.wechat)) contact.push('微信 ' + esc(P.wechat));
    if (has(P.phone)) contact.push('<a href="tel:' + esc(P.phone) + '">' + esc(P.phone) + '</a>');
    if (has(P.siteUrl)) contact.push(esc(P.siteUrl));
    var contactHtml = contact.length ? contact.join('<br>') : '<span class="todo">联系方式待补充</span>';
    var edu = (P.education || []).length ? P.education.map(function (e) {
      return '<div class="cv-item"><div class="t"><span>' + esc(e.school) + ' · ' + esc(e.major) + (e.degree ? ' · ' + esc(e.degree) : '') + '</span><em>' + esc(e.period) + '</em></div>' + (e.note ? '<ul><li>' + esc(e.note) + '</li></ul>' : '') + '</div>';
    }).join('') : '<span class="todo">教育背景待补充</span>';
    var bullets = [
      '协助教育项目运营与内容交付，参与学习材料整理、学员沟通和展示内容制作。',
      '参与用户研究与项目复盘，协助归纳需求、改进运营指引和整理交接资料。'
    ];
    var skills = ['市场调研与竞品分析', '商业计划书', '活动与社群运营', 'AI 内容制作与工作流', '飞书文档与多维表格'];
    function resumeEntry(title, period, points) {
      return '<div class="cv-item"><div class="t"><span>' + esc(title) + '</span><em>' + esc(period) +
        '</em></div><ul>' + points.map(function (point) { return '<li>' + esc(point) + '</li>'; }).join('') + '</ul></div>';
    }
    var experience = resumeEntry('Datawhale · 项目运营实习', '2026.07 — 2026.11', bullets) +
      resumeEntry('猎聘 · 校园招聘支持实习', '2025.08 起', ['协助校园宣讲的现场协调与流程执行，通过校群和社群分发岗位信息及宣讲安排。']);
    var projects = resumeEntry('智叶精工 · 市场与商业化负责人', '2026.03 起', [
      '围绕涡轮叶片工艺智能设计，开展行业与竞品研究，撰写商业计划书，设计软件授权、定制开发与技术服务的收入模式，并规划试点与行业推广路径。'
    ]) + resumeEntry('海南省委「审管法信」案例项目', '2026', ['参与项目前期调研，梳理案例背景与实践做法，归纳支撑案例分析的理论基础，并参与最终案例文档的撰写与修订。']) +
      '<div class="cv-item"><ul><li>其他作品包括 AI 实操教程框架、星露谷栏目策划与 AI 编程赛事调研。</li></ul></div>';
    $('#cv').innerHTML = '<div class="cv-stamp">' + ART.stamp() + '</div>' +
      '<div class="cv-head"><h3>' + name + '<small>' + roleTxt + '</small></h3><div class="cv-contact">' + contactHtml + '</div></div>' +
      '<div class="cv-sec"><h4>Summary<span>简介</span></h4><div class="cv-item"><ul><li>意向为市场运营与 AI 产品运营。具备高校项目落地、用户研究与 AI 协作经验。</li></ul></div></div>' +
      '<div class="cv-sec"><h4>Education<span>教育背景</span></h4><div>' + edu + '</div></div>' +
      '<div class="cv-sec"><h4>Experience<span>实习经历</span></h4><div>' + experience + '</div></div>' +
      '<div class="cv-sec"><h4>Projects<span>项目经历</span></h4><div>' + projects + '</div></div>' +
      '<div class="cv-sec"><h4>Campus<span>校园与荣誉</span></h4><div class="cv-item"><ul><li>就业创业联合会会长，组织 10 余场大型招聘会，协调现场分工与活动执行。担任工商管理专业班长，负责师生沟通与班级事务。</li><li>浙江省经济管理案例大赛公共管理赛道省一等奖、浙江省暑期实践评比一等奖、ERP 企业模拟竞赛校级二等奖。曾获优秀学生奖学金与校级优秀学生干部。</li></ul></div></div>' +
      '<div class="cv-sec"><h4>Skills<span>技能</span></h4><div class="cv-tags">' + skills.map(function (s) { return '<span>' + s + '</span>'; }).join('') + '</div></div>';
  }

  /* ---------- 联系 ---------- */
  function renderContact() {
    function card(label, val, href, copy) {
      if (!has(val)) return '';
      var inner = '<span class="mono" ' + (copy ? 'data-copy-label' : '') + '>' + label + '</span><strong>' + esc(val) + '</strong>';
      return href ? '<a class="contact-card" href="' + href + '" data-cursor="OPEN">' + inner + '</a>' : '<button type="button" class="contact-card" data-copy="' + esc(val) + '" data-copy-ready="' + label + '" data-cursor="COPY">' + inner + '</button>';
    }
    $('#contact-grid').innerHTML = card('电话', P.phone, has(P.phone) ? 'tel:' + esc(P.phone) : '', false) ||
      card('邮箱', P.email, has(P.email) ? 'mailto:' + esc(P.email) : '', false) ||
      card('微信', P.wechat, '', true);
  }

  /* ---------- 详情弹层 ---------- */
  var dlg = $('#case'), lastFocus = null, current = -1, caseIds = [], returnHash = '';
  function setHash(hash) {
    history.replaceState(null, '', hash || location.href.split('#')[0]);
  }
  function showDialog() {
    if (!dlg.open) {
      lastFocus = document.activeElement;
      returnHash = location.hash.startsWith('#case-') ? '' : location.hash;
      dlg.showModal();
      document.documentElement.classList.add('lock');
    }
    $('.case-scroll', dlg).scrollTop = 0;
    $('#case-title', dlg).focus({ preventScroll: true });
  }
  function block(b) {
    var inner = '';
    if (b.quote) inner += '<blockquote>' + esc(b.quote) + '</blockquote>';
    if (b.p) inner += '<p>' + esc(b.p) + '</p>';
    if (b.list) inner += '<ul>' + b.list.map(function (l) { return '<li>' + esc(l) + '</li>'; }).join('') + '</ul>';
    if (b.flow) inner += '<div class="flow">' + b.flow.map(function (f, i) { return '<span class="tg">' + esc(f) + '</span>' + (i < b.flow.length - 1 ? '<i>→</i>' : ''); }).join('') + '</div>';
    if (b.chips) inner += '<div class="chips">' + b.chips.map(function (c) { return '<span class="tg">' + esc(c) + '</span>'; }).join('') + '</div>';
    if (b.chart) {
      var max = b.chart[0][1];
      inner += '<div class="bars">' + b.chart.map(function (r) { return '<div class="bar"><span>' + esc(r[0]) + '</span><i><u data-w="' + (r[1] / max * 100) + '" style="width:0"></u></i><b>' + r[1] + '%</b></div>'; }).join('') + '</div><p class="bar-cap">' + esc(b.caption || '') + '</p>';
    }
    return '<section class="case-sec"><h3>' + esc(b.h) + '</h3><div>' + inner + '</div></section>';
  }
  function openCase(id, ids) {
    var w = WORKS.filter(function (x) { return x.id === id; })[0]; if (!w) return;
    $('#pv-stage video')?.pause();
    selectPortfolioWork(portfolioWorks.indexOf(w));
    ids = ids || portfolioWorks.map(function (work) { return work.id; });
    if (ids.indexOf(id) === -1) ids = WORKS.map(function (work) { return work.id; });
    caseIds = ids;
    current = ids.indexOf(id);
    var tagChips = w.tags.map(function (t) { return '<span class="tg on">' + TAGS[t].zh + '</span>'; }).join('');
    var gallery = w.panels ? '<section class="case-sec"><h3>展板版式示意</h3>' + portfolioPanels(w.panels) + '</section>' : '';
    dlg.innerHTML = '<div class="case-scroll"><button class="case-close" type="button" aria-label="关闭详情" data-close>×</button>' +
      '<div class="case-head"><p class="case-period">' + esc(w.period) + '</p><h2 id="case-title" tabindex="-1">' + esc(w.title) + '</h2><p class="sub">' + esc(w.takeaway || w.subtitle) + '</p>' +
      '<p class="case-rank">' + rankBadge(w) + '<span>制作难度 · ' + esc(rankLabels[w.rank]) + '</span></p>' +
      '<dl class="case-meta"><div><dt>我的工作</dt><dd>' + esc(w.role) + '</dd></div><div><dt>领域</dt><dd>' + tagChips + '</dd></div></dl>' +
      '</div>' +
      '<div class="case-stats">' + w.stats.map(function (s) { return '<div><b>' + esc(s[0]) + '</b><span>' + esc(s[1]) + '</span></div>'; }).join('') + '</div>' +
      '<div class="case-body"><section class="case-sec"><h3>背景</h3><p>' + esc(w.summary) + '</p></section>' +
      (w.video ? '<section class="case-sec"><h3>影片</h3>' + portfolioVideo(w) + '</section>' : '') +
      (w.poster ? '<section class="case-sec"><h3>栏目封面</h3>' + portfolioPoster(w, false) + '</section>' : '') +
      (w.previewSteps ? renderSkillPreview(w) : '') + w.blocks.map(block).join('') + gallery + '</div>' +
      '<p class="case-note"><b>说明：</b>' + esc(w.note) + '</p>' +
      (ids.length > 1 ? '<div class="case-nav"><button type="button" data-step="-1">← 上一个案例</button><span>' +
        (current + 1) + ' / ' + ids.length + '</span><button type="button" data-step="1">下一个案例 →</button></div>' : '') + '</div>';
    showDialog();
    requestAnimationFrame(function () { $$('.bar u', dlg).forEach(function (u) { u.style.width = u.dataset.w + '%'; }); });
    setHash('#case-' + id);
  }
  function closeCase() {
    if (!dlg.open) return;
    $('video', dlg)?.pause();
    dlg.close();
    document.documentElement.classList.remove('lock');
    if (location.hash.startsWith('#case-')) setHash(returnHash);
    if (lastFocus && lastFocus.focus) lastFocus.focus({ preventScroll: true });
  }
  dlg?.addEventListener('cancel', function (event) {
    event.preventDefault();
    closeCase();
  });
  dlg?.addEventListener('click', function (e) {
    if (e.target === dlg || e.target.closest('[data-close]')) return closeCase();
    var st = e.target.closest('[data-step]');
    if (st) {
      var n = (current + Number(st.dataset.step) + caseIds.length) % caseIds.length;
      openCase(caseIds[n], caseIds);
    }
  });
  function syncHash() {
    var hash = location.hash;
    var match = hash.match(/^#case-(.+)$/);
    if (dlg) {
      if (match && WORKS.some(function (work) { return work.id === match[1]; })) {
        if (!dlg.open && selectPackById) selectPackById(match[1]);
        openCase(match[1]);
      }
      else if (dlg.open) closeCase();
    } else if (match || hash === '#works') {
      location.replace('portfolio.html' + (match ? hash : ''));
    } else if (hash === '#shore') {
      setHash('#resume');
      $('#resume').scrollIntoView({ behavior: 'instant' });
    }
  }
  window.addEventListener('hashchange', syncHash);

  /* ---------- 点击与复制 ---------- */
  document.addEventListener('click', function (e) {
    var caseLink = e.target.closest('a[href^="#case-"]');
    if (dlg && caseLink && !e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey) {
      e.preventDefault();
      if (caseLink.hasAttribute('data-pack')) {
        if (e.detail && draggedPack === caseLink) return;
        var slot = caseLink.parentElement.dataset.packSlot;
        if (slot !== 'active') {
          if (!openingPack && !dlg.open) selectPackById(caseLink.dataset.pack, slot === 'previous' ? -1 : 1);
          return;
        }
        caseLink.classList.remove('tear-left');
        return revealPack(caseLink);
      }
      return openCase(caseLink.hash.slice(6));
    }
    var flowStep = e.target.closest('[data-flow-step]');
    if (flowStep) {
      var flow = flowStep.closest('[data-flow-work]');
      var work = WORKS.find(function (item) { return item.id === flow.dataset.flowWork; });
      $$('[data-flow-step]', flow).forEach(function (button) { button.setAttribute('aria-pressed', String(button === flowStep)); });
      $('.pv-step-detail', flow).textContent = work.previewSteps[Number(flowStep.dataset.flowStep)];
      return;
    }
    var cp = e.target.closest('[data-copy]'); if (cp) { e.preventDefault(); copy(cp); }
    if (e.target.closest('#print-btn')) window.print();
    if (e.target.closest('#nav-list a')) setMenu(false);
  });
  var copyFeedback = new WeakMap();
  function copy(button) {
    var value = button.dataset.copy;
    var label = $('[data-copy-label]', button);
    function done() {
      clearTimeout(copyFeedback.get(button));
      button.setAttribute('data-copied', '');
      label.textContent = '已复制';
      toast('已复制：' + value);
      copyFeedback.set(button, setTimeout(function () {
        label.textContent = button.dataset.copyReady;
        button.removeAttribute('data-copied');
      }, 2300));
    }
    function fallback() {
      var input = document.createElement('textarea');
      input.value = value;
      input.className = 'sr';
      document.body.appendChild(input);
      input.select();
      try {
        if (document.execCommand('copy')) done();
        else toast(value);
      } catch (_) { toast(value); }
      finally {
        input.remove();
        button.focus({ preventScroll: true });
      }
    }
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(value).then(done, fallback);
    } else fallback();
  }
  function setMenu(o) { $('#nav').classList.toggle('open', o); $('#menu-btn').setAttribute('aria-expanded', String(o)); $('#menu-btn').textContent = o ? '关闭' : '菜单'; }
  $('#menu-btn').addEventListener('click', function () { setMenu(!$('#nav').classList.contains('open')); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') setMenu(false); });

  /* ---------- 滚动：出现、导航、进度、回顶、时间线 ---------- */
  var io = 'IntersectionObserver' in window ? new IntersectionObserver(function (es) {
    es.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); } });
  }, { threshold: .12, rootMargin: '0px 0px -6% 0px' }) : null;
  function observe() { $$('.reveal').forEach(function (el) { if (io) io.observe(el); else el.classList.add('in'); }); }
  var links = $$('#nav-list a[href^="#"]'), secs = links.map(function (a) { return $(a.getAttribute('href')); });
  var rails = $$('#rail a'), railSecs = rails.map(function (a) { return $(a.getAttribute('href')); });
  var nav = $('#nav'), bt = $('#back-top'), bar = $('#progress'), ticking = false;
  var roll = $('#roll');
  if (roll) roll.innerHTML = ART.logo(16);
  function onScroll() {
    var y = window.scrollY, H = document.documentElement.scrollHeight - innerHeight;
    var prog = H > 0 ? y / H : 0;
    nav.classList.toggle('stuck', y > 24);
    bar.style.setProperty('--p', prog.toFixed(4));
    // 小椰子沿进度条滚动：位移 + 旋转
    if (roll) roll.style.transform = 'translateX(' + (prog * (innerWidth - 16)).toFixed(1) + 'px) rotate(' + (prog * 2880).toFixed(0) + 'deg)';
    var line = y + innerHeight * .35, cur = -1, rcur = 0;
    secs.forEach(function (s, i) { if (s && s.getBoundingClientRect().top + y <= line) cur = i; });
    railSecs.forEach(function (s, i) { if (s && s.getBoundingClientRect().top + y <= line) rcur = i; });
    links.forEach(function (a, i) { a.classList.toggle('active', i === cur); });
    rails.forEach(function (a, i) { a.classList.toggle('active', i === rcur); });
    bt.classList.toggle('show', y > 900);
    ticking = false;
  }
  window.addEventListener('scroll', function () { if (!ticking) { ticking = true; requestAnimationFrame(onScroll); } }, { passive: true });
  window.addEventListener('resize', onScroll);
  bt.addEventListener('click', function () { window.scrollTo({ top: 0 }); });
  window.addEventListener('beforeprint', function () { $$('.reveal').forEach(function (e) { e.classList.add('in'); }); });

  if ($('#cv')) renderCV();
  if ($('#contact-grid')) renderContact();
  renderPortfolio(); observe(); onScroll(); syncHash();
})();
