/* U Drishti — app logic. Vanilla JS, no build step. */
(function () {
  'use strict';

  var UD = window.UD;
  var app = document.getElementById('app');
  var LS_USER = 'ud.user';
  var LS_PROG = 'ud.progress.v1';
  var filter = 'all';

  /* ---------- small helpers ---------- */
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function getUser() { try { return JSON.parse(localStorage.getItem(LS_USER) || 'null'); } catch (e) { return null; } }
  function setUser(u) { localStorage.setItem(LS_USER, JSON.stringify(u)); }
  function getProg() {
    var p = null;
    try { p = JSON.parse(localStorage.getItem(LS_PROG) || 'null'); } catch (e) { p = null; }
    if (!p || typeof p !== 'object') p = {};
    if (!p.lessons || typeof p.lessons !== 'object') p.lessons = {};
    if (!p.quizzes || typeof p.quizzes !== 'object') p.quizzes = {};
    return p;
  }
  function saveProg(p) { localStorage.setItem(LS_PROG, JSON.stringify(p)); }
  function courseById(id) {
    for (var i = 0; i < UD.courses.length; i++) if (UD.courses[i].id === id) return UD.courses[i];
    return null;
  }
  function chapterById(c, id) {
    for (var i = 0; i < c.chapters.length; i++) if (c.chapters[i].id === id) return c.chapters[i];
    return null;
  }
  function lessonKey(cid, chid, lid) { return cid + ':' + chid + ':' + lid; }
  function quizKey(cid, chid) { return cid + ':' + chid; }
  function flatLessons(c) {
    var out = [];
    c.chapters.forEach(function (ch) {
      ch.lessons.forEach(function (l) {
        out.push({ cid: c.id, chid: ch.id, chTitle: ch.title, lesson: l, key: lessonKey(c.id, ch.id, l.id) });
      });
    });
    return out;
  }
  function courseStats(c, prog) {
    var flat = flatLessons(c), done = 0;
    flat.forEach(function (x) { if (prog.lessons[x.key]) done++; });
    return { total: flat.length, done: done, pct: flat.length ? Math.round(done * 100 / flat.length) : 0 };
  }
  function overallStats(prog) {
    var total = 0, done = 0;
    UD.courses.forEach(function (c) {
      var s = courseStats(c, prog); total += s.total; done += s.done;
    });
    return { total: total, done: done, pct: total ? Math.round(done * 100 / total) : 0 };
  }
  var ICON_ATOM = '<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><circle cx="12" cy="12" r="2.2" fill="currentColor" stroke="none"/><ellipse cx="12" cy="12" rx="9.2" ry="4.2"/><ellipse cx="12" cy="12" rx="9.2" ry="4.2" transform="rotate(60 12 12)"/><ellipse cx="12" cy="12" rx="9.2" ry="4.2" transform="rotate(120 12 12)"/></svg>';
  function courseIcon(c) {
    return c.subject === 'Science' ? ICON_ATOM : esc(c.icon);
  }
  function pctBar(pct, ok) {
    return '<div class="bar' + (ok ? ' ok' : '') + '"><i style="width:' + pct + '%"></i></div>';
  }

  /* ---------- routing ---------- */
  function route() {
    var h = (location.hash || '').replace(/^#/, '');
    var parts = h.split('/').filter(Boolean);
    return { name: parts[0] || 'home', parts: parts.slice(1) };
  }

  /* ---------- shell ---------- */
  function appbar() {
    var u = getUser();
    var right = u
      ? '<a class="appbar-btn" href="#/progress">' + esc((u.name || 'You').slice(0, 1).toUpperCase()) + '</a>'
      : '<a class="appbar-btn" href="#/login">Demo login</a>';
    return '<header class="appbar"><div class="wrap">' +
      '<a class="brand" href="#/">' +
      '<span class="brand-mark">U</span>' +
      '<span><span class="brand-name">U Drishti</span><span class="brand-sub">Learn clearly</span></span>' +
      '</a><span class="appbar-spacer"></span>' + right +
      '</div></header>';
  }

  function bottomnav() {
    var r = route();
    var items = [
      { id: 'home', label: 'Home', icon: '⌂', href: '#/' },
      { id: 'courses', label: 'Courses', icon: '▤', href: '#/courses' },
      { id: 'progress', label: 'Progress', icon: '◷', href: '#/progress' },
      { id: 'login', label: 'Profile', icon: '☺', href: '#/login' }
    ];
    return '<nav class="bottomnav"><div class="inner">' + items.map(function (it) {
      var on = (r.name === it.id) || (it.id === 'courses' && (r.name === 'course' || r.name === 'lesson' || r.name === 'quiz'));
      return '<a class="nav-item' + (on ? ' on' : '') + '" href="' + it.href + '"><span class="ni">' + it.icon + '</span>' + it.label + '</a>';
    }).join('') + '</div></nav>';
  }

  function footer() {
    return '<div class="footer"><b>U Drishti</b> · Preview build<br>Sab kuch free hai. Progress aapke phone me hi save hoti hai.</div>';
  }

  /* ---------- views ---------- */
  function viewHome() {
    var prog = getProg();
    var u = getUser();
    var st = overallStats(prog);
    var html = '';

    html += '<section class="hero">' +
      '<p class="hero-kicker">' + esc(UD.brand.tagline) + '</p>' +
      '<h1>' + esc(UD.brand.taglineHi) + '</h1>' +
      '<p>' + esc(UD.brand.promise) + '</p>' +
      '<div class="hero-actions">' +
      '<a class="btn btn-light" href="#/courses">Courses dekho</a>' +
      '<a class="btn btn-line" href="' + (prog.last ? '#/lesson/' + prog.last : '#/courses') + '">' + (prog.last ? 'Wahin se shuru karo' : 'Shuru karo') + '</a>' +
      '</div></section>';

    if (!u) {
      html += '<div class="banner"><span>ⓘ</span><span><b>Demo mode</b>Abhi login demo hai, sirf naam. Aapki progress isi phone me save hoti hai, kahin aur nahi jati.</span></div>';
    }

    if (st.done > 0) {
      html += '<section class="section"><div class="card card-pad">' +
        '<div class="section-head" style="margin-bottom:6px"><h2>Aapki progress</h2><a href="#/progress">Detail</a></div>' +
        pctBar(st.pct) +
        '<div class="meta-row"><span>' + st.done + ' / ' + st.total + ' lessons complete</span><span>' + st.pct + '%</span></div>' +
        '</div></section>';
    }

    html += '<section class="section"><div class="section-head"><h2>Class chuno</h2><a href="#/courses">Sab courses</a></div>' +
      '<div class="stack">' + UD.tracks.map(function (t) {
        var n = UD.courses.filter(function (c) { return c.klass === t.id; }).length;
        var ic = t.id === 'class9' ? '9' : '10';
        return '<a class="tile" href="#/courses/' + t.id + '">' +
          '<div class="tile-top"><span class="tile-ic">' + ic + '</span>' +
          '<div><h3>' + esc(t.label) + '</h3><p>' + n + ' courses · Maths aur Science</p></div></div></a>';
      }).join('') + '</div></section>';

    html += '<section class="section"><div class="section-head"><h2>Kaise chalta hai</h2></div>' +
      '<div class="card card-pad small">' +
      '<p style="margin:0 0 10px"><b>1.</b> Course kholo aur chapter chuno.</p>' +
      '<p style="margin:0 0 10px"><b>2.</b> Lesson padho, notes dekho, complete ka button dabao.</p>' +
      '<p style="margin:0"><b>3.</b> Chapter test do. Score aur jawab ki wajah turant dikh jati hai.</p>' +
      '</div></section>';

    html += footer();
    return html;
  }

  function courseCard(c, prog) {
    var s = courseStats(c, prog);
    var ic = c.subject === 'Science' ? 'tile-ic science' : 'tile-ic';
    return '<a class="tile" href="#/course/' + c.id + '">' +
      '<div class="tile-top"><span class="' + ic + '">' + courseIcon(c) + '</span>' +
      '<div style="flex:1;min-width:0"><h3>' + esc(c.title) + '</h3><p>' + esc(c.subtitle) + '</p></div></div>' +
      '<div style="margin-top:12px">' + pctBar(s.pct, s.pct === 100) + '</div>' +
      '<div class="meta-row"><span>' + c.chapters.length + ' chapters · ' + s.total + ' lessons</span><span>' + s.pct + '%</span></div>' +
      '</a>';
  }

  function viewCourses(klassFilter) {
    var prog = getProg();
    var list = UD.courses.slice();
    if (klassFilter) list = list.filter(function (c) { return c.klass === klassFilter; });
    else if (filter !== 'all') {
      list = list.filter(function (c) {
        return filter === 'class9' || filter === 'class10' ? c.klass === filter : c.subject === filter;
      });
    }
    var chips = [['all', 'Sab'], ['class9', '9th'], ['class10', '10th'], ['Maths', 'Maths'], ['Science', 'Science']];
    var html = '<section class="section" style="margin-top:18px"><div class="section-head"><h2>Courses</h2><span class="small muted">' + list.length + '</span></div>' +
      '<div class="chips">' + chips.map(function (c) {
        var on = klassFilter ? c[0] === klassFilter : c[0] === filter;
        return '<button class="chip' + (on ? ' on' : '') + '" data-act="filter" data-f="' + c[0] + '">' + c[1] + '</button>';
      }).join('') + '</div>';
    html += '<div class="stack" style="margin-top:12px">' + list.map(function (c) { return courseCard(c, prog); }).join('') + '</div>';
    if (!list.length) html += '<div class="empty">Is filter me abhi koi course nahi hai.</div>';
    html += '</section>' + footer();
    return html;
  }

  function viewCourse(cid) {
    var c = courseById(cid);
    if (!c) return '<div class="empty">Course nahi mila. <a href="#/courses">Courses par jao</a>.</div>';
    var prog = getProg();
    var s = courseStats(c, prog);
    var html = '<section class="course-hero">' +
      '<div class="klass">' + esc(c.klassLabel) + ' · ' + esc(c.subject) + '</div>' +
      '<h1>' + esc(c.title) + '</h1>' +
      '<p>' + esc(c.blurb) + '</p>' +
      '<div class="pillrow"><span class="pill">' + esc(c.language) + '</span><span class="pill">' + esc(c.syllabus) + '</span><span class="pill">Free</span></div>' +
      '</section>';

    html += '<div class="card card-pad" style="margin-top:14px">' +
      pctBar(s.pct, s.pct === 100) +
      '<div class="meta-row"><span>' + s.done + ' / ' + s.total + ' lessons complete</span><span>' + s.pct + '%</span></div></div>';

    html += '<section class="section"><div class="section-head"><h2>Chapters</h2></div>';
    c.chapters.forEach(function (ch, i) {
      var done = ch.lessons.filter(function (l) { return prog.lessons[lessonKey(c.id, ch.id, l.id)]; }).length;
      html += '<div class="chapter"><div class="chapter-head">' +
        '<span class="chapter-num">' + (i + 1) + '</span>' +
        '<div style="flex:1"><h3>' + esc(ch.title) + '</h3><p>' + esc(ch.summary) + '</p></div>' +
        '<span class="small muted" style="flex:none">' + done + '/' + ch.lessons.length + '</span>' +
        '</div>';
      ch.lessons.forEach(function (l) {
        var k = lessonKey(c.id, ch.id, l.id);
        var isDone = !!prog.lessons[k];
        html += '<a class="lesson-row' + (isDone ? ' done' : '') + '" href="#/lesson/' + c.id + '/' + ch.id + '/' + l.id + '">' +
          '<span class="tick">✓</span>' +
          '<span class="l-body"><span class="l-title">' + esc(l.title) + '</span><span class="l-sub">' + l.minutes + ' min · notes' + (l.video ? ' · video' : '') + '</span></span>' +
          '<span class="chev">›</span></a>';
      });
      var qk = quizKey(c.id, ch.id);
      var qs = prog.quizzes[qk];
      html += '<a class="quiz-row" href="#/quiz/' + c.id + '/' + ch.id + '">' +
        '<span class="q-ic">✎</span><span style="flex:1"><b style="font-size:14px">' + esc(ch.quiz.title) + '</b>' +
        '<span class="l-sub" style="display:block">' + ch.quiz.questions.length + ' sawaal' + (qs ? ' · last score ' + qs.score + '/' + qs.total : '') + '</span></span>' +
        '<span class="chev">›</span></a>';
      html += '</div>';
    });
    html += '</section>' + footer();
    return html;
  }

  function renderNotes(notes) {
    return notes.map(function (b) {
      if (b.t === 'p') return '<p>' + esc(b.x) + '</p>';
      if (b.t === 'h') return '<h3 class="note-h">' + esc(b.x) + '</h3>';
      if (b.t === 'ul') return '<ul>' + b.items.map(function (i) { return '<li>' + esc(i) + '</li>'; }).join('') + '</ul>';
      if (b.t === 'formula') return '<div class="formula"><span class="lbl">Formula / Rule</span>' + esc(b.x).replace(/\n/g, '<br>') + '</div>';
      if (b.t === 'example') return '<div class="example"><span class="lbl">' + esc(b.title || 'Example') + '</span>' + b.steps.map(function (s) { return '<p>' + esc(s) + '</p>'; }).join('') + '</div>';
      if (b.t === 'tip') return '<div class="tip"><span class="lbl">Yaad rakhein</span>' + esc(b.x) + '</div>';
      return '';
    }).join('');
  }

  function videoBlock(l) {
    var inner;
    if (l.video && l.video.type === 'youtube') {
      inner = '<iframe src="https://www.youtube-nocookie.com/embed/' + esc(l.video.id) + '" title="' + esc(l.title) + '" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen loading="lazy"></iframe>';
    } else if (l.video && l.video.type === 'mp4') {
      inner = '<video controls playsinline preload="metadata" src="' + esc(l.video.src) + '"></video>';
    } else {
      inner = '<div class="video-slot"><span class="play">▶</span><b>Video lesson</b><span>Yahan video chalega. Is lesson ka video abhi upload nahi hua, isliye neeche ke notes padho.</span></div>';
    }
    return '<div class="video-wrap"><div class="video-frame">' + inner + '</div></div>';
  }

  function viewLesson(cid, chid, lid) {
    var c = courseById(cid);
    if (!c) return '<div class="empty">Lesson nahi mila.</div>';
    var ch = chapterById(c, chid);
    if (!ch) return '<div class="empty">Chapter nahi mila.</div>';
    var idx = -1;
    for (var i = 0; i < ch.lessons.length; i++) if (ch.lessons[i].id === lid) idx = i;
    if (idx < 0) return '<div class="empty">Lesson nahi mila.</div>';
    var l = ch.lessons[idx];
    var key = lessonKey(cid, chid, lid);
    var prog = getProg();
    var isDone = !!prog.lessons[key];

    var flat = flatLessons(c);
    var pos = -1;
    for (var j = 0; j < flat.length; j++) if (flat[j].key === key) pos = j;
    var prev = pos > 0 ? flat[pos - 1] : null;
    var next = pos >= 0 && pos < flat.length - 1 ? flat[pos + 1] : null;

    var html = '<div class="lesson-head"><div class="crumb"><a href="#/course/' + c.id + '">' + esc(c.title) + '</a> › ' + esc(ch.title) + '</div>' +
      '<h1>' + esc(l.title) + '</h1>' +
      '<p class="small muted" style="margin:0">' + l.minutes + ' min padhne ka · ' + (pos + 1) + ' / ' + flat.length + ' lessons</p></div>';

    html += videoBlock(l);
    html += '<div class="notes">' + renderNotes(l.notes) + '</div>';

    html += '<div class="complete-bar"><div class="txt"><b>' + (isDone ? 'Lesson complete hai' : 'Lesson ho gaya?') + '</b>' +
      (isDone ? 'Aage badh sakte ho.' : 'Complete mark karo, progress save ho jayegi.') + '</div>' +
      '<button class="btn ' + (isDone ? 'btn-line' : 'btn-primary') + ' btn-sm" data-act="complete" data-key="' + key + '">' + (isDone ? 'Undo' : 'Complete') + '</button></div>';

    html += '<div class="lesson-nav">' +
      (prev ? '<a class="btn btn-line" href="#/lesson/' + prev.cid + '/' + prev.chid + '/' + prev.lesson.id + '">‹ Pichla</a>' : '<span class="btn btn-line" style="opacity:.45">‹ Pichla</span>') +
      (next ? '<a class="btn btn-primary" href="#/lesson/' + next.cid + '/' + next.chid + '/' + next.lesson.id + '">Agla ›</a>' : '<a class="btn btn-primary" href="#/quiz/' + c.id + '/' + ch.id + '">Chapter test ›</a>') +
      '</div>' + footer();
    return html;
  }

  function viewQuiz(cid, chid) {
    var c = courseById(cid);
    if (!c) return '<div class="empty">Quiz nahi mila.</div>';
    var ch = chapterById(c, chid);
    if (!ch) return '<div class="empty">Chapter nahi mila.</div>';
    var prog = getProg();
    var saved = prog.quizzes[quizKey(cid, chid)];
    var qs = ch.quiz.questions;

    var html = '<div class="lesson-head"><div class="crumb"><a href="#/course/' + c.id + '">' + esc(c.title) + '</a> › ' + esc(ch.title) + '</div>' +
      '<h1>' + esc(ch.quiz.title) + '</h1>' +
      '<p class="small muted" style="margin:0">' + qs.length + ' sawaal · koi time limit nahi' + (saved ? ' · last score ' + saved.score + '/' + saved.total : '') + '</p></div>';

    html += '<div id="quiz-body">';
    qs.forEach(function (q, qi) {
      html += '<div class="q-card" data-q="' + qi + '"><div class="q-num">Sawaal ' + (qi + 1) + ' / ' + qs.length + '</div>' +
        '<p class="q-text">' + esc(q.q) + '</p>' +
        q.options.map(function (o, oi) {
          return '<label class="opt" data-opt="' + oi + '"><input type="radio" name="q' + qi + '" value="' + oi + '"><span>' + esc(o) + '</span></label>';
        }).join('') + '</div>';
    });
    html += '<div style="margin-top:16px"><button class="btn btn-primary btn-block" data-act="submit-quiz" data-cid="' + c.id + '" data-chid="' + ch.id + '">Jawab check karo</button></div>';
    html += '</div><div id="quiz-result"></div>';
    html += '<div style="margin-top:18px" id="quiz-back"><a class="btn btn-line btn-block" href="#/course/' + c.id + '">‹ Course par wapas</a></div>' + footer();
    return html;
  }

  function gradeQuiz(cid, chid) {
    var c = courseById(cid), ch = chapterById(c, chid);
    var qs = ch.quiz.questions;
    var body = document.getElementById('quiz-body');
    var cards = body.querySelectorAll('.q-card');
    var score = 0, unanswered = 0;

    qs.forEach(function (q, qi) {
      var card = cards[qi];
      var chosen = card.querySelector('input:checked');
      if (!chosen) { unanswered++; return; }
      var picked = parseInt(chosen.value, 10);
      if (picked === q.answer) score++;
      card.querySelectorAll('.opt').forEach(function (opt) {
        var oi = parseInt(opt.getAttribute('data-opt'), 10);
        opt.classList.remove('sel');
        if (oi === q.answer) opt.classList.add('right');
        else if (oi === picked) opt.classList.add('wrong');
        var inp = opt.querySelector('input');
        inp.disabled = true;
      });
      var ex = document.createElement('div');
      ex.className = 'explain';
      ex.innerHTML = '<b>Sahi jawab:</b> ' + esc(q.options[q.answer]) + '<br>' + esc(q.explain);
      card.appendChild(ex);
    });

    if (unanswered > 0) {
      var note = document.getElementById('quiz-result');
      note.innerHTML = '<div class="banner"><span>!</span><span><b>' + unanswered + ' sawaal chhoot gaye</b>Saare sawaalon ka jawab do, phir check karo. Abhi ke liye kuch sawaal khali hain.</span></div>';
      // reset visuals for grading again
      qs.forEach(function (q, qi) {
        var card = cards[qi];
        card.querySelectorAll('.opt').forEach(function (opt) {
          opt.classList.remove('right', 'wrong');
          var inp = opt.querySelector('input');
          inp.disabled = false;
          if (inp.checked) opt.classList.add('sel');
        });
        var ex = card.querySelector('.explain');
        if (ex) ex.remove();
      });
      return;
    }

    var prog = getProg();
    prog.quizzes[quizKey(cid, chid)] = { score: score, total: qs.length, at: Date.now() };
    saveProg(prog);

    var pct = Math.round(score * 100 / qs.length);
    var msg = pct >= 80 ? 'Bahut badhiya. Ye chapter aapke haath me hai.'
      : pct >= 50 ? 'Theek hai. Jo galat hua, wo explanation padh kar dobara try karo.'
        : 'Chapter ek baar phir padho, phir test do. Ghabraane ki baat nahi.';

    var submit = body.querySelector('[data-act="submit-quiz"]');
    if (submit) submit.remove();
    var back = document.getElementById('quiz-back');
    if (back) back.remove();

    var res = document.getElementById('quiz-result');
    res.innerHTML = '<div class="result-hero"><div class="score">' + score + '<span>/' + qs.length + '</span></div><p>' + esc(msg) + '</p></div>' +
      '<div class="lesson-nav"><button class="btn btn-line" data-act="retry-quiz">Dobara try karo</button>' +
      '<a class="btn btn-primary" href="#/course/' + cid + '">Course par wapas</a></div>';
  }

  function viewProgress() {
    var prog = getProg();
    var u = getUser();
    var st = overallStats(prog);
    var html = '<section class="section" style="margin-top:18px"><div class="section-head"><h2>Progress</h2><span class="small muted">' + (u ? esc(u.name) : 'Demo user') + '</span></div>' +
      '<div class="card card-pad">' + pctBar(st.pct, st.pct === 100) +
      '<div class="meta-row"><span>' + st.done + ' / ' + st.total + ' lessons complete</span><span>' + st.pct + '%</span></div></div>';

    html += '<div class="stack" style="margin-top:12px">';
    UD.courses.forEach(function (c) {
      var s = courseStats(c, prog);
      html += '<a class="tile" href="#/course/' + c.id + '"><div class="tile-top"><span class="tile-ic">' + courseIcon(c) + '</span>' +
        '<div style="flex:1;min-width:0"><h3>' + esc(c.title) + '</h3><p>' + s.done + ' / ' + s.total + ' lessons</p></div>' +
        '<span class="small muted">' + s.pct + '%</span></div>' +
        '<div style="margin-top:10px">' + pctBar(s.pct, s.pct === 100) + '</div></a>';
    });
    html += '</div>';

    var qkeys = Object.keys(prog.quizzes);
    html += '<section class="section"><div class="section-head"><h2>Test scores</h2></div>';
    if (!qkeys.length) {
      html += '<div class="card card-pad small muted">Abhi koi test nahi diya. Kisi chapter me jaakar test do.</div>';
    } else {
      html += '<div class="card card-pad">' + qkeys.map(function (k) {
        var parts = k.split(':');
        var c = courseById(parts[0]);
        var ch = c ? chapterById(c, parts[1]) : null;
        var q = prog.quizzes[k];
        return '<div class="meta-row" style="margin:0;padding:7px 0;border-bottom:1px solid #eef0f7">' +
          '<span>' + esc(c ? c.title.split(':')[0] + ' · ' + (ch ? ch.title : '') : k) + '</span>' +
          '<b style="color:#14162b">' + q.score + '/' + q.total + '</b></div>';
      }).join('') + '</div>';
    }
    html += '</section>';

    html += '<section class="section"><div class="card card-pad small">' +
      '<p style="margin:0 0 10px" class="muted">Progress isi phone me save hai. Browser data saaf karne par chali jayegi. Real account aur cloud sync agle version me aayega.</p>' +
      '<button class="btn btn-line btn-sm" data-act="reset">Progress reset karo</button></div></section>';
    html += footer();
    return html;
  }

  function viewLogin() {
    var u = getUser();
    var html = '<section class="section" style="margin-top:18px">';
    if (u) {
      html += '<div class="card card-pad"><div class="tile-top"><span class="tile-ic">☺</span>' +
        '<div><h3>' + esc(u.name) + '</h3><p>Demo account · is phone par</p></div></div>' +
        '<div style="margin-top:14px"><a class="btn btn-ghost btn-block btn-sm" href="#/progress">Meri progress</a></div>' +
        '<div style="margin-top:10px"><button class="btn btn-line btn-block btn-sm" data-act="logout">Logout</button></div></div>' +
        '<div class="banner"><span>ⓘ</span><span><b>Ye demo login hai</b>Naam ke alawa kuch nahi maanga jata. Asli account, password aur cloud sync agle version me.</span></div>';
    } else {
      html += '<div class="card card-pad"><h2 style="margin:0 0 4px;font-size:19px">Naam likho</h2>' +
        '<p class="small muted" style="margin:0 0 14px">Bas itna hi. Email ya phone ki zarurat nahi.</p>' +
        '<div class="field"><label for="nm">Aapka naam</label><input id="nm" type="text" placeholder="Jaise: Dheeraj" autocomplete="name" maxlength="30"></div>' +
        '<button class="btn btn-primary btn-block" data-act="login">Demo login</button></div>' +
        '<div class="banner"><span>ⓘ</span><span><b>Demo mode</b>Ye login sirf naam yaad rakhta hai. Progress aapke phone me hi rehti hai. Asli login agle version me aayega.</span></div>';
    }
    html += '</section>' + footer();
    return html;
  }

  /* ---------- render ---------- */
  function render() {
    var r = route();
    var html;
    switch (r.name) {
      case 'courses': html = viewCourses(r.parts[0] || null); break;
      case 'course': html = viewCourse(r.parts[0]); break;
      case 'lesson': html = viewLesson(r.parts[0], r.parts[1], r.parts[2]); break;
      case 'quiz': html = viewQuiz(r.parts[0], r.parts[1]); break;
      case 'progress': html = viewProgress(); break;
      case 'login': html = viewLogin(); break;
      default: html = viewHome();
    }
    app.innerHTML = appbar() + '<main class="wrap">' + html + '</main>' + bottomnav();
    window.scrollTo(0, 0);
  }

  /* ---------- events ---------- */
  app.addEventListener('click', function (e) {
    var el = e.target.closest('[data-act]');
    if (!el) return;
    var act = el.getAttribute('data-act');

    if (act === 'filter') {
      filter = el.getAttribute('data-f');
      if (route().parts[0]) { location.hash = '#/courses'; }
      else { render(); }
      return;
    }
    if (act === 'complete') {
      var key = el.getAttribute('data-key');
      var prog = getProg();
      if (prog.lessons[key]) delete prog.lessons[key];
      else prog.lessons[key] = Date.now();
      var r = route();
      if (r.parts.length >= 3) prog.last = r.parts[0] + '/' + r.parts[1] + '/' + r.parts[2];
      saveProg(prog);
      render();
      return;
    }
    if (act === 'submit-quiz') {
      gradeQuiz(el.getAttribute('data-cid'), el.getAttribute('data-chid'));
      return;
    }
    if (act === 'retry-quiz') {
      var rr = route();
      render();
      return;
    }
    if (act === 'login') {
      var inp = document.getElementById('nm');
      var name = inp ? inp.value.trim() : '';
      if (!name) { if (inp) { inp.focus(); inp.style.borderColor = '#fca5a5'; } return; }
      setUser({ name: name.slice(0, 30), demo: true, since: Date.now() });
      location.hash = '#/';
      return;
    }
    if (act === 'logout') {
      localStorage.removeItem(LS_USER);
      render();
      return;
    }
    if (act === 'reset') {
      if (window.confirm('Poori progress delete ho jayegi. Pakka?')) {
        localStorage.removeItem(LS_PROG);
        render();
      }
      return;
    }
  });

  // remember last opened lesson for the home CTA
  app.addEventListener('click', function (e) {
    var a = e.target.closest('a[href^="#/lesson/"]');
    if (!a) return;
    var parts = a.getAttribute('href').replace('#/lesson/', '').split('/');
    if (parts.length === 3) {
      var p = getProg();
      p.last = parts.join('/');
      saveProg(p);
    }
  });

  // selection highlight on quiz options
  app.addEventListener('change', function (e) {
    if (e.target && e.target.type === 'radio') {
      var card = e.target.closest('.q-card');
      if (!card) return;
      card.querySelectorAll('.opt').forEach(function (o) { o.classList.remove('sel'); });
      var lab = e.target.closest('.opt');
      if (lab) lab.classList.add('sel');
    }
  });

  window.addEventListener('hashchange', render);
  render();
})();
