/* U Drishti app logic. Vanilla JS, no build step. */
(function () {
  'use strict';

  var UD = window.UD;
  var app = document.getElementById('app');
  var LS_USER = 'ud.user';
  var LS_PROG = 'ud.progress.v1';
  var filter = 'all';

  var ICON_ATOM = '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><circle cx="12" cy="12" r="1.9" fill="currentColor" stroke="none"/><ellipse cx="12" cy="12" rx="9" ry="4.1"/><ellipse cx="12" cy="12" rx="9" ry="4.1" transform="rotate(60 12 12)"/><ellipse cx="12" cy="12" rx="9" ry="4.1" transform="rotate(120 12 12)"/></svg>';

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
  function bar(pct) {
    return '<div class="bar"><i style="width:' + pct + '%"></i></div>';
  }
  function subjectTag(c) {
    var cls = c.subject === 'Science' ? 'tag tag-science' : 'tag tag-maths';
    return '<span class="' + cls + '">' + esc(c.subject) + '</span>';
  }
  function courseIcon(c) {
    return c.subject === 'Science' ? ICON_ATOM : esc(c.icon);
  }

  /* ---------- routing ---------- */
  function route() {
    var h = (location.hash || '').replace(/^#/, '');
    var parts = h.split('/').filter(Boolean);
    return { name: parts[0] || 'home', parts: parts.slice(1) };
  }

  /* ---------- shell ---------- */
  function header() {
    var u = getUser();
    var account = u
      ? '<a class="nav-link nav-account" href="#/login">' + esc(u.name) + '</a>'
      : '<a class="nav-link nav-account" href="#/login">Sign in</a>';
    return '<header class="site-header"><div class="container header-inner">' +
      '<a class="logo" href="#/"><span class="logo-mark">U</span><span class="logo-text">U Drishti</span></a>' +
      '<nav class="top-nav">' +
      '<a class="nav-link" href="#/courses">Courses</a>' +
      '<a class="nav-link" href="#/progress">Progress</a>' +
      account +
      '</nav></div></header>';
  }

  function tabbar() {
    var r = route();
    var items = [
      { id: 'home', label: 'Home', href: '#/', icon: '<svg viewBox="0 0 24 24" width="21" height="21" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M3 10.5 12 3l9 7.5"/><path d="M5.5 9.5V21h13V9.5"/></svg>' },
      { id: 'courses', label: 'Courses', href: '#/courses', icon: '<svg viewBox="0 0 24 24" width="21" height="21" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M4 5.5h7v13H4z"/><path d="M13 5.5h7v13h-7z"/></svg>' },
      { id: 'progress', label: 'Progress', href: '#/progress', icon: '<svg viewBox="0 0 24 24" width="21" height="21" fill="none" stroke="currentColor" stroke-width="1.7"><circle cx="12" cy="12" r="8.5"/><path d="M12 7v5.5l3.5 2"/></svg>' },
      { id: 'login', label: 'Account', href: '#/login', icon: '<svg viewBox="0 0 24 24" width="21" height="21" fill="none" stroke="currentColor" stroke-width="1.7"><circle cx="12" cy="8.5" r="3.5"/><path d="M5 20c1.4-3.4 4-5 7-5s5.6 1.6 7 5"/></svg>' }
    ];
    return '<nav class="tabbar"><div class="tabbar-inner">' + items.map(function (it) {
      var on = r.name === it.id || (it.id === 'courses' && (r.name === 'course' || r.name === 'lesson' || r.name === 'quiz'));
      return '<a class="tab' + (on ? ' on' : '') + '" href="' + it.href + '">' + it.icon + '<span>' + it.label + '</span></a>';
    }).join('') + '</div></nav>';
  }

  function footer() {
    return '<footer class="site-footer"><div class="container">' +
      '<p class="footer-brand">U Drishti</p>' +
      '<p>All courses are free. This is a preview build: sign-in is a local demo, and progress is saved on this device only.</p>' +
      '</div></footer>';
  }

  /* ---------- home ---------- */
  function viewHome() {
    var prog = getProg();
    var st = overallStats(prog);
    var startHref = prog.last ? '#/lesson/' + prog.last : '#/courses';

    var html = '<section class="hero"><div class="hero-inner">' +
      '<div class="hero-copy">' +
      '<p class="eyebrow">Class 9 and Class 10 · Maths and Science</p>' +
      '<h1>Clear lessons. Real understanding.</h1>' +
      '<p class="hero-sub">' + esc(UD.brand.promise) + '</p>' +
      '<div class="hero-actions">' +
      '<a class="btn btn-primary" href="#/courses">Browse courses</a>' +
      '<a class="btn btn-secondary" href="' + startHref + '">' + (prog.last ? 'Continue learning' : 'Start learning') + '</a>' +
      '</div></div>' +
      '<div class="hero-aside"><p class="aside-title">Every course includes</p><ul class="aside-list">' +
      '<li>Notes for every lesson</li><li>Worked examples and formulas</li>' +
      '<li>A test after each chapter</li><li>Progress saved on your device</li>' +
      '</ul></div>' +
      '</div></section>';

    if (st.done > 0) {
      html += '<section class="section"><div class="panel progress-panel">' +
        '<div class="panel-head"><h2>Your progress</h2><a class="link" href="#/progress">View details</a></div>' +
        bar(st.pct) +
        '<p class="panel-meta">' + st.done + ' of ' + st.total + ' lessons completed</p>' +
        '</div></section>';
    }

    html += '<section class="section"><h2 class="section-title">Choose a class</h2>' +
      '<div class="grid">' + UD.tracks.map(function (t) {
        var n = UD.courses.filter(function (c) { return c.klass === t.id; }).length;
        return '<a class="class-card" href="#/courses/' + t.id + '">' +
          '<span class="class-number">' + (t.id === 'class9' ? '9' : '10') + '</span>' +
          '<span class="class-body"><span class="class-name">' + esc(t.label) + '</span>' +
          '<span class="class-meta">' + n + ' courses · Maths and Science</span></span>' +
          '<span class="chev">›</span></a>';
      }).join('') + '</div></section>';

    html += '<section class="section"><h2 class="section-title">How it works</h2>' +
      '<ol class="steps">' +
      '<li><span class="step-num">1</span><div><b>Open a course and pick a chapter.</b><p>Every course is split into short chapters, and every chapter into lessons of six to nine minutes.</p></div></li>' +
      '<li><span class="step-num">2</span><div><b>Read the lesson and mark it complete.</b><p>Each lesson has key points, a formula box, a worked example and one idea worth remembering.</p></div></li>' +
      '<li><span class="step-num">3</span><div><b>Take the chapter test.</b><p>Four questions per chapter, marked instantly, with the correct answer and the reason explained.</p></div></li>' +
      '</ol></section>';

    html += '<section class="section"><div class="note-strip"><b>Free to use.</b> All four courses are open. No payment, no subscription.</div></section>';
    return html;
  }

  /* ---------- courses ---------- */
  function courseCard(c, prog) {
    var s = courseStats(c, prog);
    return '<a class="course-card" href="#/course/' + c.id + '">' +
      '<div class="cc-top">' + subjectTag(c) + '<span class="cc-class">' + esc(c.klassLabel) + '</span></div>' +
      '<h3>' + esc(c.title) + '</h3>' +
      '<p class="cc-desc">' + esc(c.subtitle) + '</p>' +
      '<div class="cc-meta"><span>' + c.chapters.length + ' chapters</span><span>' + s.total + ' lessons</span></div>' +
      '<div class="cc-progress">' + bar(s.pct) + '<span>' + s.pct + '%</span></div>' +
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
    var chips = [['all', 'All'], ['class9', 'Class 9'], ['class10', 'Class 10'], ['Maths', 'Maths'], ['Science', 'Science']];
    var html = '<section class="section section-first">' +
      '<h1 class="page-title">Courses</h1>' +
      '<p class="page-sub">Four courses, twelve chapters and twenty-four lessons. All free.</p>' +
      '<div class="chips">' + chips.map(function (c) {
        var on = klassFilter ? c[0] === klassFilter : c[0] === filter;
        return '<button class="chip' + (on ? ' on' : '') + '" data-act="filter" data-f="' + c[0] + '">' + c[1] + '</button>';
      }).join('') + '</div>' +
      '<div class="grid">' + list.map(function (c) { return courseCard(c, prog); }).join('') + '</div>';
    if (!list.length) html += '<p class="empty">No courses match this filter.</p>';
    html += '</section>';
    return html;
  }

  /* ---------- course detail ---------- */
  function viewCourse(cid) {
    var c = courseById(cid);
    if (!c) return '<section class="section section-first"><p class="empty">Course not found. <a class="link" href="#/courses">Back to courses</a>.</p></section>';
    var prog = getProg();
    var s = courseStats(c, prog);

    var html = '<section class="course-head">' +
      '<p class="eyebrow">' + esc(c.klassLabel) + ' · ' + esc(c.subject) + '</p>' +
      '<h1>' + esc(c.title) + '</h1>' +
      '<p class="course-desc">' + esc(c.blurb) + '</p>' +
      '<div class="meta-row">' +
      '<span class="meta-item">' + esc(c.language) + '</span>' +
      '<span class="meta-item">' + esc(c.syllabus) + '</span>' +
      '<span class="meta-item">Free</span>' +
      '</div>' +
      '<div class="course-progress">' + bar(s.pct) +
      '<p class="panel-meta">' + s.done + ' of ' + s.total + ' lessons completed</p></div>' +
      '</section>';

    html += '<section class="section"><h2 class="section-title">Chapters</h2>';
    c.chapters.forEach(function (ch, i) {
      var done = ch.lessons.filter(function (l) { return prog.lessons[lessonKey(c.id, ch.id, l.id)]; }).length;
      html += '<div class="chapter"><div class="chapter-head">' +
        '<span class="chapter-num">' + (i + 1) + '</span>' +
        '<div class="chapter-body"><h3>' + esc(ch.title) + '</h3><p>' + esc(ch.summary) + '</p></div>' +
        '<span class="chapter-count">' + done + '/' + ch.lessons.length + '</span>' +
        '</div>';
      ch.lessons.forEach(function (l) {
        var k = lessonKey(c.id, ch.id, l.id);
        var isDone = !!prog.lessons[k];
        html += '<a class="lesson-item' + (isDone ? ' done' : '') + '" href="#/lesson/' + c.id + '/' + ch.id + '/' + l.id + '">' +
          '<span class="tick" aria-hidden="true"></span>' +
          '<span class="item-body"><span class="item-title">' + esc(l.title) + '</span>' +
          '<span class="item-sub">' + l.minutes + ' min read' + (l.video ? ' · video' : '') + '</span></span>' +
          '<span class="chev">›</span></a>';
      });
      var qk = quizKey(c.id, ch.id);
      var qs = prog.quizzes[qk];
      html += '<a class="test-item" href="#/quiz/' + c.id + '/' + ch.id + '">' +
        '<span class="test-icon" aria-hidden="true">✓</span>' +
        '<span class="item-body"><span class="item-title">' + esc(ch.quiz.title) + '</span>' +
        '<span class="item-sub">' + ch.quiz.questions.length + ' questions' + (qs ? ' · last score ' + qs.score + '/' + qs.total : '') + '</span></span>' +
        '<span class="chev">›</span></a>';
      html += '</div>';
    });
    html += '</section>';
    return html;
  }

  /* ---------- lesson ---------- */
  function renderNotes(notes) {
    return notes.map(function (b) {
      if (b.t === 'p') return '<p>' + esc(b.x) + '</p>';
      if (b.t === 'h') return '<h3>' + esc(b.x) + '</h3>';
      if (b.t === 'ul') return '<ul>' + b.items.map(function (i) { return '<li>' + esc(i) + '</li>'; }).join('') + '</ul>';
      if (b.t === 'formula') return '<div class="formula"><span class="block-label">Formula</span>' + esc(b.x).replace(/\n/g, '<br>') + '</div>';
      if (b.t === 'example') return '<div class="example"><span class="block-label">' + esc(b.title || 'Worked example') + '</span>' + b.steps.map(function (s) { return '<p>' + esc(s) + '</p>'; }).join('') + '</div>';
      if (b.t === 'tip') return '<div class="tip"><span class="block-label">Key idea</span>' + esc(b.x) + '</div>';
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
      inner = '<div class="video-empty"><span class="play-mark" aria-hidden="true"></span>' +
        '<span class="video-label">Video lesson</span>' +
        '<span class="video-note">A recorded lesson will appear here. Until then, the full notes are below.</span></div>';
    }
    return '<div class="video"><div class="video-frame">' + inner + '</div></div>';
  }

  function viewLesson(cid, chid, lid) {
    var c = courseById(cid);
    var ch = c ? chapterById(c, chid) : null;
    if (!c || !ch) return '<section class="section section-first"><p class="empty">Lesson not found. <a class="link" href="#/courses">Back to courses</a>.</p></section>';
    var idx = -1;
    for (var i = 0; i < ch.lessons.length; i++) if (ch.lessons[i].id === lid) idx = i;
    if (idx < 0) return '<section class="section section-first"><p class="empty">Lesson not found.</p></section>';
    var l = ch.lessons[idx];
    var key = lessonKey(cid, chid, lid);
    var prog = getProg();
    var isDone = !!prog.lessons[key];

    var flat = flatLessons(c), pos = -1;
    for (var j = 0; j < flat.length; j++) if (flat[j].key === key) pos = j;
    var prev = pos > 0 ? flat[pos - 1] : null;
    var next = pos >= 0 && pos < flat.length - 1 ? flat[pos + 1] : null;

    var html = '<article class="lesson">' +
      '<nav class="crumbs"><a href="#/courses">Courses</a><span>/</span><a href="#/course/' + c.id + '">' + esc(c.title) + '</a><span>/</span><span>' + esc(ch.title) + '</span></nav>' +
      '<h1>' + esc(l.title) + '</h1>' +
      '<p class="lesson-meta">' + l.minutes + ' min read · Lesson ' + (pos + 1) + ' of ' + flat.length + '</p>' +
      videoBlock(l) +
      '<div class="notes">' + renderNotes(l.notes) + '</div>' +
      '<div class="complete-bar"><div><b>' + (isDone ? 'Lesson completed' : 'Finished this lesson?') + '</b>' +
      '<span>' + (isDone ? 'Your progress is saved on this device.' : 'Mark it complete to save your progress.') + '</span></div>' +
      '<button class="btn ' + (isDone ? 'btn-secondary' : 'btn-primary') + ' btn-sm" data-act="complete" data-key="' + key + '">' + (isDone ? 'Undo' : 'Mark complete') + '</button></div>' +
      '<div class="pager">' +
      (prev ? '<a class="btn btn-secondary" href="#/lesson/' + prev.cid + '/' + prev.chid + '/' + prev.lesson.id + '">Previous</a>' : '<span class="btn btn-secondary is-disabled">Previous</span>') +
      (next ? '<a class="btn btn-primary" href="#/lesson/' + next.cid + '/' + next.chid + '/' + next.lesson.id + '">Next lesson</a>' : '<a class="btn btn-primary" href="#/quiz/' + c.id + '/' + ch.id + '">Chapter test</a>') +
      '</div></article>';
    return html;
  }

  /* ---------- quiz ---------- */
  function viewQuiz(cid, chid) {
    var c = courseById(cid);
    var ch = c ? chapterById(c, chid) : null;
    if (!c || !ch) return '<section class="section section-first"><p class="empty">Test not found. <a class="link" href="#/courses">Back to courses</a>.</p></section>';
    var prog = getProg();
    var saved = prog.quizzes[quizKey(cid, chid)];
    var qs = ch.quiz.questions;
    var letters = ['A', 'B', 'C', 'D', 'E'];

    var html = '<section class="section section-first test-head">' +
      '<nav class="crumbs"><a href="#/course/' + c.id + '">' + esc(c.title) + '</a><span>/</span><span>' + esc(ch.title) + '</span></nav>' +
      '<h1>' + esc(ch.quiz.title) + '</h1>' +
      '<p class="lesson-meta">' + qs.length + ' questions · no time limit' + (saved ? ' · last score ' + saved.score + '/' + saved.total : '') + '</p>' +
      '</section><div id="quiz-body">';

    qs.forEach(function (q, qi) {
      html += '<div class="q-card" data-q="' + qi + '"><p class="q-num">Question ' + (qi + 1) + ' of ' + qs.length + '</p>' +
        '<p class="q-text">' + esc(q.q) + '</p>' +
        q.options.map(function (o, oi) {
          return '<label class="opt" data-opt="' + oi + '"><input type="radio" name="q' + qi + '" value="' + oi + '">' +
            '<span class="opt-letter">' + letters[oi] + '</span><span class="opt-text">' + esc(o) + '</span></label>';
        }).join('') + '</div>';
    });
    html += '<div class="submit-row"><button class="btn btn-primary btn-block" data-act="submit-quiz" data-cid="' + c.id + '" data-chid="' + ch.id + '">Check answers</button></div>';
    html += '</div><div id="quiz-result"></div>';
    html += '<div class="pager pager-single" id="quiz-back"><a class="btn btn-secondary" href="#/course/' + c.id + '">Back to course</a></div>';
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
        opt.querySelector('input').disabled = true;
      });
      var ex = document.createElement('div');
      ex.className = 'explain';
      ex.innerHTML = '<b>Correct answer: ' + esc(q.options[q.answer]) + '</b>' + esc(q.explain);
      card.appendChild(ex);
    });

    if (unanswered > 0) {
      document.getElementById('quiz-result').innerHTML =
        '<div class="alert"><b>' + unanswered + (unanswered === 1 ? ' question is' : ' questions are') + ' unanswered</b>' +
        '<span>Answer every question, then check again.</span></div>';
      qs.forEach(function (q, qi) {
        var card = cards[qi];
        card.querySelectorAll('.opt').forEach(function (opt) {
          opt.classList.remove('right', 'wrong');
          var inp = opt.querySelector('input');
          inp.disabled = false;
          if (inp.checked) opt.classList.add('sel');
        });
        var ex = card.querySelector('.explain');
        if (ex) ex.parentNode.removeChild(ex);
      });
      return;
    }

    var prog = getProg();
    prog.quizzes[quizKey(cid, chid)] = { score: score, total: qs.length, at: Date.now() };
    saveProg(prog);

    var pct = Math.round(score * 100 / qs.length);
    var msg = pct >= 80 ? 'Strong result. This chapter is in good shape.'
      : pct >= 50 ? 'A fair start. Read the explanations for the questions you missed, then try again.'
        : 'Review the chapter once more, then take the test again.';
    var submit = body.querySelector('[data-act="submit-quiz"]');
    if (submit) submit.parentNode.removeChild(submit);
    var back = document.getElementById('quiz-back');
    if (back) back.parentNode.removeChild(back);

    document.getElementById('quiz-result').innerHTML =
      '<div class="result-card"><p class="result-label">Your score</p>' +
      '<p class="result-score">' + score + '<span>/' + qs.length + '</span></p>' +
      '<p class="result-msg">' + esc(msg) + '</p>' +
      '<div class="result-actions"><button class="btn btn-secondary" data-act="retry-quiz">Try again</button>' +
      '<a class="btn btn-primary" href="#/course/' + cid + '">Back to course</a></div></div>';
  }

  /* ---------- progress ---------- */
  function viewProgress() {
    var prog = getProg();
    var u = getUser();
    var st = overallStats(prog);

    var html = '<section class="section section-first">' +
      '<h1 class="page-title">Progress</h1>' +
      '<p class="page-sub">' + (u ? 'Signed in as ' + esc(u.name) + ' (demo).' : 'Demo account, saved on this device.') + '</p>' +
      '<div class="panel"><div class="panel-head"><h2>Overall</h2><span class="panel-value">' + st.pct + '%</span></div>' +
      bar(st.pct) + '<p class="panel-meta">' + st.done + ' of ' + st.total + ' lessons completed</p></div>';

    html += '<div class="grid grid-one">' + UD.courses.map(function (c) {
      var s = courseStats(c, prog);
      return '<a class="course-row" href="#/course/' + c.id + '"><div class="course-row-top">' +
        '<span class="course-row-title">' + esc(c.title) + '</span>' +
        '<span class="course-row-pct">' + s.pct + '%</span></div>' +
        bar(s.pct) + '<p class="panel-meta">' + s.done + ' of ' + s.total + ' lessons</p></a>';
    }).join('') + '</div>';

    var qkeys = Object.keys(prog.quizzes);
    html += '<section class="section"><h2 class="section-title">Test scores</h2>';
    if (!qkeys.length) {
      html += '<p class="empty">No tests taken yet. Open any chapter to try one.</p>';
    } else {
      html += '<div class="panel score-list">' + qkeys.map(function (k) {
        var parts = k.split(':');
        var c = courseById(parts[0]);
        var ch = c ? chapterById(c, parts[1]) : null;
        var q = prog.quizzes[k];
        return '<div class="score-row"><span>' + esc(ch ? ch.title : k) + '</span><b>' + q.score + '/' + q.total + '</b></div>';
      }).join('') + '</div>';
    }
    html += '</section>';

    html += '<section class="section"><div class="panel"><p class="panel-meta">Progress is stored in this browser. Clearing your browser data will remove it.</p>' +
      '<button class="btn btn-secondary btn-sm" data-act="reset">Reset progress</button></div></section>';
    return html;
  }

  /* ---------- sign in ---------- */
  function viewLogin() {
    var u = getUser();
    var html = '<section class="section section-first auth">';
    if (u) {
      html += '<div class="panel"><h1 class="page-title">Account</h1>' +
        '<p class="page-sub">Signed in as ' + esc(u.name) + '</p>' +
        '<div class="auth-actions"><a class="btn btn-primary btn-block" href="#/progress">View my progress</a>' +
        '<button class="btn btn-secondary btn-block" data-act="logout">Sign out</button></div></div>' +
        '<p class="auth-note">This preview uses a local demo sign-in. Your name and progress are stored on this device only.</p>';
    } else {
      html += '<div class="panel"><h1 class="page-title">Sign in</h1>' +
        '<p class="page-sub">Enter your name to keep your progress on this device.</p>' +
        '<div class="field"><label for="nm">Name</label><input id="nm" type="text" placeholder="Your name" autocomplete="name" maxlength="30"></div>' +
        '<button class="btn btn-primary btn-block" data-act="login">Continue</button></div>' +
        '<p class="auth-note">This preview uses a local demo sign-in. No password, no email. Your name and progress are stored on this device only.</p>';
    }
    html += '</section>';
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
    app.innerHTML = header() + '<main class="container main">' + html + '</main>' + footer() + tabbar();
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
    if (act === 'submit-quiz') { gradeQuiz(el.getAttribute('data-cid'), el.getAttribute('data-chid')); return; }
    if (act === 'retry-quiz') { render(); return; }
    if (act === 'login') {
      var inp = document.getElementById('nm');
      var name = inp ? inp.value.trim() : '';
      if (!name) { if (inp) { inp.focus(); inp.classList.add('invalid'); } return; }
      setUser({ name: name.slice(0, 30), demo: true, since: Date.now() });
      location.hash = '#/';
      return;
    }
    if (act === 'logout') { localStorage.removeItem(LS_USER); render(); return; }
    if (act === 'reset') {
      if (window.confirm('This will clear all saved progress on this device. Continue?')) {
        localStorage.removeItem(LS_PROG);
        render();
      }
      return;
    }
  });

  app.addEventListener('click', function (e) {
    var a = e.target.closest('a[href^="#/lesson/"]');
    if (!a) return;
    var parts = a.getAttribute('href').replace('#/lesson/', '').split('/');
    if (parts.length === 3) { var p = getProg(); p.last = parts.join('/'); saveProg(p); }
  });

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
