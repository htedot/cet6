/* 六级写译 · 移动端（原生 JS，零依赖） */
(function () {
  'use strict';
  var D = window.CET;
  var W = D.writing, T = D.translation;
  var BY = {};
  W.concat(T).forEach(function (x) { BY[x.id] = x; });

  var KIND = { org: ['机构押题', 'org'], ext: ['扩展补充', 'ext'], prec: ['真题参照', 'prec'] };
  var STAR = { 3: '★★★', 2: '★★', 1: '★', 5: '△', 6: '○', 7: '○ 降权', 8: '✗' };
  var mute = function (s) { return s >= 5; };
  function esc(s) { return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); }
  function words(t) { return t.trim().split(/\s+/).length; }

  var main = document.getElementById('main');
  var bar = document.getElementById('bar');
  var ttl = document.getElementById('ttl');
  var rt = document.getElementById('rt');

  /* ================= 列表 ================= */
  function renderList(part) {
    var list = part === 'w' ? W : T;
    var groups = [['org', '机构押题'], ['ext', '扩展补充'], ['prec', '真题参照']];
    var h = '';
    groups.forEach(function (g) {
      var arr = list.filter(function (x) { return x.kind === g[0]; });
      if (!arr.length) return;
      h += '<div class="sec">' + g[1] + ' <em>' + arr.length + ' 条</em></div>';
      arr.forEach(function (x) {
        var src = (x.sources || []).map(function (s) { return s.org; }).filter(function (s, i, a) { return a.indexOf(s) === i; }).join('·');
        h += '<a class="row k-' + x.kind + '" href="#/' + part + '/' + x.id + '">' +
          '<span class="bar2"></span>' +
          '<span class="txt"><span class="t1">' + esc(x.title) + '</span>' +
          '<span class="t2">' + x.id + ' · ' + esc(x.cat) + (src ? ' · ' + esc(src) : '') + '</span></span>' +
          '<span class="st' + (mute(x.star) ? ' mute' : '') + '">' + (STAR[x.star] || '') + '</span>' +
          '<span class="arw">›</span></a>';
      });
    });
    h += '<div class="foot">' + esc(D.meta.disclaimer) + '</div>';
    main.innerHTML = h;
    setBar(part === 'w' ? '写作 · 15%' : '翻译 · 15%', false);
  }

  /* ================= 写作详情 ================= */
  function renderWriting(x) {
    var k = KIND[x.kind];
    var h = '<div class="dhead"><h1>' + esc(x.title) + '</h1><div class="dmeta">' +
      '<span class="st" style="color:' + (mute(x.star) ? 'var(--mute)' : 'var(--gold)') + '">' + (STAR[x.star] || '') + '</span>' +
      '<span class="badge ' + k[1] + '">' + k[0] + '</span><span>' + esc(x.cat) + '</span></div></div>';
    h += '<div class="judge">' + esc(x.judged) + '</div><div class="blk">';

    h += '<h2>题目</h2>';
    h += (x.prompts && x.prompts.length) ? x.prompts.map(function (p) {
      return '<div class="prompt"><div class="en">' + esc(p.en) + '</div><div class="tg"><i>' + esc(p.type) + '</i><i>' + esc(p.angle) + '</i></div></div>';
    }).join('') : '<div class="empty">(待补充：题目)</div>';

    h += '<h2>可用论点</h2>';
    h += (x.points && x.points.length) ? '<ol class="pts">' + x.points.map(function (p) {
      return '<li>' + esc(p.en) + '<em>' + esc(p.zh) + '</em></li>';
    }).join('') + '</ol>' : '<div class="empty">(待补充：论点)</div>';

    h += '<h2>关键词</h2>';
    h += (x.words && x.words.length) ? x.words.map(function (w) {
      return '<div class="wrow"><b>' + esc(w.en) + '</b><span>' + esc(w.zh) + '</span></div>';
    }).join('') : '<div class="empty">(待补充：关键词)</div>';

    h += '<h2>素材</h2>';
    h += (x.materials && x.materials.length) ? x.materials.map(function (m) {
      return '<div class="mat">' + esc(m.text) + '<i>' + esc(m.note) + '</i></div>';
    }).join('') : '<div class="empty">(待补充：素材)</div>';

    h += '<h2>满分范文</h2>';
    if (x.essay) {
      var all = x.essay.paras.join(' ');
      h += '<div class="essay">' + x.essay.paras.map(function (p) { return '<p>' + p + '</p>'; }).join('') +
        '<div class="wc"><span>' + words(all) + ' 词</span><span>3 段</span><span>骨架句 ' + x.essay.skeleton.length + '</span></div></div>';
      h += '<h2>可复用句式</h2><div class="mat">' + x.essay.reusable.map(function (r) { return '· ' + esc(r); }).join('<br>') + '</div>';
    } else {
      h += '<div class="empty">(待补充：范文 180–200 词)</div>';
    }
    if ((x.words || []).length) h += '<a class="jump" href="#/cards/' + x.id + '">背这 ' + x.words.length + ' 个关键词 →</a>';
    h += '</div>';
    main.innerHTML = h;
    setBar(x.title, true);
  }

  /* ================= 翻译详情 ================= */
  function renderTranslation(x) {
    var k = KIND[x.kind];
    var h = '<div class="dhead"><h1>' + esc(x.title) + '</h1><div class="dmeta">' +
      '<span class="st" style="color:' + (mute(x.star) ? 'var(--mute)' : 'var(--gold)') + '">' + (STAR[x.star] || '') + '</span>' +
      '<span class="badge ' + k[1] + '">' + k[0] + '</span><span>' + esc(x.cat) + '</span></div></div>';
    h += '<div class="judge">' + esc(x.judged) + '</div><div class="blk">';

    h += '<h2>关键词表</h2>';
    if (x.words && x.words.length) {
      var cats = [];
      x.words.forEach(function (w) { if (cats.indexOf(w.cat) < 0) cats.push(w.cat); });
      cats.forEach(function (c) {
        h += '<div class="wcat">' + esc(c) + '</div>';
        h += x.words.filter(function (w) { return w.cat === c; }).map(function (w) {
          return '<div class="wrow"><b>' + esc(w.en) + '</b><span>' + esc(w.zh) + '</span></div>';
        }).join('');
      });
    } else { h += '<div class="empty">(待补充：关键词表 24–34 条)</div>'; }

    h += '<h2>例句</h2>';
    h += (x.sentences && x.sentences.length) ? x.sentences.map(function (s) {
      return '<div class="sent"><div class="t">' + esc(s.type) + '</div><div class="en">' + esc(s.en) + '</div><div class="zh">' + esc(s.zh) + '</div></div>';
    }).join('') : '<div class="empty">(待补充：6 句)</div>';

    h += '<h2>万能模板</h2>';
    h += x.template ? '<div class="tmpl"><div><b>开头</b><span>' + esc(x.template.open) + '</span></div>' +
      '<div><b>结尾</b><span>' + esc(x.template.close) + '</span></div></div>'
      : '<div class="empty">(待补充)</div>';

    if ((x.words || []).length) h += '<a class="jump" href="#/cards/' + x.id + '">背这 ' + x.words.length + ' 个关键词 →</a>';
    h += '</div>';
    main.innerHTML = h;
    setBar(x.title, true);
  }

  /* ================= 关键词卡片 ================= */
  var pool = [];
  (function buildPool() {
    var seen = {};
    function push(part, x, w) {
      var key = (w.en || '').toLowerCase().trim();
      if (!key) return;
      if (seen[key]) { return; }
      seen[key] = 1;
      pool.push({ en: w.en, zh: w.zh, topic: x.title, id: x.id, part: part, cat: w.cat || '' });
    }
    W.forEach(function (x) { (x.words || []).forEach(function (w) { push('w', x, w); }); });
    T.forEach(function (x) { (x.words || []).forEach(function (w) { push('t', x, w); }); });
  })();

  var CF = 'all', TF = null, idx = 0, flipped = false, order = null, startedCards = false;
  var SEEN = 'cet6.seen.v1', seenSet = {};
  try { seenSet = JSON.parse(localStorage.getItem(SEEN) || '{}'); } catch (e) { seenSet = {}; }
  function saveSeen() { try { localStorage.setItem(SEEN, JSON.stringify(seenSet)); } catch (e) {} }

  function hasWords(x) { return (x.words || []).length > 0; }
  function partTopics() {
    var src = CF === 'w' ? W : CF === 't' ? T : W.concat(T);
    return src.filter(hasWords);
  }
  function filtered() {
    if (!order) order = pool.map(function (_, i) { return i; });
    var arr = order.map(function (i) { return pool[i]; });
    if (TF) return arr.filter(function (c) { return c.id === TF; });
    if (CF === 'w') arr = arr.filter(function (c) { return c.part === 'w'; });
    if (CF === 't') arr = arr.filter(function (c) { return c.part === 't'; });
    return arr;
  }

  function renderCards() {
    var arr = filtered();
    if (!arr.length) { main.innerHTML = '<div class="blk"><div class="empty">这个词池还是空的。</div></div>'; setBar('背关键词', true); return; }
    if (idx >= arr.length) idx = 0;
    var c = arr[idx];
    seenSet[c.en] = 1; saveSeen();
    var doneN = arr.filter(function (x) { return seenSet[x.en]; }).length;
    var pct = Math.round(doneN / arr.length * 100);

    var h = '<div class="cwrap">';
    h += '<div class="cfilters">' +
      '<button data-f="all" class="' + (!TF && CF === 'all' ? 'on' : '') + '">全部 ' + pool.length + '</button>' +
      '<button data-f="w" class="' + (!TF && CF === 'w' ? 'on' : '') + '">写作</button>' +
      '<button data-f="t" class="' + (!TF && CF === 't' ? 'on' : '') + '">翻译</button>' +
      '<button data-shuffle="1">打乱</button></div>';
    var tp = partTopics();
    if (tp.length) {
      h += '<div class="cfilters topics">';
      h += '<button data-t="all" class="' + (TF ? '' : 'on') + '">本类全部</button>';
      tp.forEach(function (x) {
        h += '<button data-t="' + x.id + '" class="' + (TF === x.id ? 'on' : '') + '">' + esc(x.title) + '</button>';
      });
      h += '</div>';
    }
    h += '<div class="counter"><span>' + (idx + 1) + ' / ' + arr.length + '</span><span>' + esc(c.topic) + '</span></div>';
    h += '<div class="prog"><i style="width:' + pct + '%"></i></div>';
    h += '<div class="flip' + (flipped ? ' on' : '') + '" id="flip"><div class="inner">' +
      '<div class="face front"><span class="src">' + esc(c.topic) + '</span><span class="lab">English</span>' +
      '<span class="w">' + esc(c.en) + '</span><span class="hint">轻点翻面</span></div>' +
      '<div class="face back"><span class="lab">中文</span><span class="w">' + esc(c.zh) + '</span>' +
      '<span class="hint">' + esc(c.cat || c.topic) + '</span></div>' +
      '</div></div>';
    h += '<div class="cbtns"><button id="prev">上一个</button>' +
      '<button class="main" id="flipbtn">' + (flipped ? '收起' : '翻面') + '</button>' +
      '<button id="next">下一个</button></div>';
    h += '<div class="cstat">本组 <b>' + arr.length + '</b> 张 · 已看 <b>' + doneN + '</b> 张 · 完成 <b>' + pct + '%</b></div>';
    h += '</div>';
    main.innerHTML = h;
    setBar('背关键词', true);
    rt.textContent = arr.length + ' 张';
  }

  /* ================= 路由 ================= */
  function setBar(text, back) {
    ttl.textContent = text;
    bar.classList.toggle('has-back', !!back);
    if (!back) rt.textContent = '';
  }

  function route() {
    var hash = location.hash.replace(/^#\/?/, '');
    var seg = hash.split('/');
    document.querySelectorAll('.tabs a').forEach(function (a) { a.classList.remove('on'); });

    if (!hash) { location.replace('#/w'); return; }

    if (seg[0] === 'w' || seg[0] === 't') {
      if (seg[1] && BY[seg[1]]) {
        var x = BY[seg[1]];
        if (seg[0] === 'w') renderWriting(x); else renderTranslation(x);
        document.querySelector('.tabs a[data-tab="' + seg[0] + '"]').classList.add('on');
      } else {
        renderList(seg[0]);
        document.querySelector('.tabs a[data-tab="' + seg[0] + '"]').classList.add('on');
      }
    } else if (seg[0] === 'cards') {
      if (seg[1] && BY[seg[1]]) { TF = seg[1]; CF = BY[seg[1]].id.charAt(0) === 'W' ? 'w' : 't'; }
      else if (!seg[1] && startedCards) { /* 保留上次筛选 */ }
      else { TF = null; CF = 'all'; }
      startedCards = true;
      idx = 0; flipped = false;
      renderCards();
      document.querySelector('.tabs a[data-tab="c"]').classList.add('on');
    } else {
      location.replace('#/w'); return;
    }
    window.scrollTo(0, 0);
  }

  /* ================= 交互 ================= */
  document.getElementById('back').addEventListener('click', function () {
    var seg = location.hash.replace(/^#\/?/, '').split('/');
    location.hash = seg[0] === 'cards' ? '#/w' : ('#/' + seg[0]);
  });

  main.addEventListener('click', function (e) {
    var f = e.target.closest('[data-f]');
    if (f) { CF = f.getAttribute('data-f'); TF = null; idx = 0; flipped = false; renderCards(); return; }

    var t = e.target.closest('[data-t]');
    if (t) {
      var v = t.getAttribute('data-t');
      if (v === 'all') { TF = null; }
      else { TF = v; var node = BY[v]; if (node) CF = node.id.charAt(0) === 'W' ? 'w' : 't'; }
      idx = 0; flipped = false; renderCards(); return;
    }

    if (e.target.closest('[data-shuffle]')) {
      var arr = filtered().map(function (c) { return c.en; });
      for (var i = arr.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = arr[i]; arr[i] = arr[j]; arr[j] = t; }
      var pos = {}; arr.forEach(function (k, i) { pos[k] = i; });
      order = pool.map(function (_, i) { return i; }).sort(function (a, b) { return (pos[pool[a].en] || 0) - (pos[pool[b].en] || 0); });
      idx = 0; flipped = false; renderCards(); return;
    }

    if (e.target.closest('.flip')) { flipped = !flipped; document.getElementById('flip').classList.toggle('on', flipped); var b = document.getElementById('flipbtn'); if (b) b.textContent = flipped ? '收起' : '翻面'; return; }

    if (e.target.closest('#flipbtn')) { flipped = !flipped; document.getElementById('flip').classList.toggle('on', flipped); e.target.textContent = flipped ? '收起' : '翻面'; return; }

    if (e.target.closest('#next')) { idx++; flipped = false; renderCards(); return; }
    if (e.target.closest('#prev')) { idx = Math.max(0, idx - 1); flipped = false; renderCards(); return; }
  });

  window.addEventListener('hashchange', route);
  route();
})();