(function () {
  const DATA = window.BSEB_DATA;

  const STORAGE_KEYS = {
    theme: "bseb10_theme",
    stats: "bseb10_stats",
    bookmarks: "bseb10_bookmarks",
    checklist: "bseb10_checklist",
    examDate: "bseb10_exam_date"
  };

  const DEFAULT_CHECKLIST = [
    { id: "chk-1", text: "आज के 1 विषय के शॉर्ट नोट्स व सभी सूत्र दोहराएं", done: false },
    { id: "chk-2", text: "कम से कम 20 VVI वस्तुनिष्ठ प्रश्न (MCQ) हल करें", done: false },
    { id: "chk-3", text: "पिछले वर्ष के 2 लघु उत्तरीय प्रश्न लिखकर अभ्यास करें", done: false },
    { id: "chk-4", text: "1 दीर्घ उत्तरीय (5 अंक) प्रश्न का मॉडल उत्तर याद करें", done: false },
    { id: "chk-5", text: "सहेजे गए (Bookmark) कठिन प्रश्नों का त्वरित रिवीजन करें", done: false }
  ];

  // App State
  const state = {
    activeTab: "home",
    selectedSubject: "all",
    stats: loadJSON(STORAGE_KEYS.stats, { attemptedIds: {}, correctCount: 0, totalAnswered: 0 }),
    bookmarks: loadJSON(STORAGE_KEYS.bookmarks, []),
    checklist: loadJSON(STORAGE_KEYS.checklist, DEFAULT_CHECKLIST),
    quiz: {
      mode: "practice",
      questions: [],
      currentIndex: 0,
      userAnswers: {},
      submitted: false,
      timerSeconds: 0,
      timerHandle: null
    },
    pyqExpandedAll: false
  };

  // Helpers
  function loadJSON(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch {
      return fallback;
    }
  }

  function saveJSON(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {
      // Ignore storage quota errors
    }
  }

  function escapeHTML(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function getSubjectObj(id) {
    return DATA.subjects.find((s) => s.id === id) || { name: id, icon: "📘", color: "#1d4ed8" };
  }

  function shuffleArray(arr) {
    const copy = arr.slice();
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  function formatTime(sec) {
    const m = String(Math.floor(sec / 60)).padStart(2, "0");
    const s = String(sec % 60).padStart(2, "0");
    return `${m}:${s}`;
  }

  // Initialization
  function init() {
    initTheme();
    initExamDate();
    renderSubjectPills();
    renderHomeSubjects();
    renderChecklist();
    initPyqYearDropdown();
    bindEvents();
    updateDashboardStats();
    updateBookmarkBadge();
    refreshMcqChapterDropdown();
    startNewQuiz();
    renderPyqs();
    refreshNoteFilters();
    renderNotes();
    renderBookmarks();
  }

  // Theme
  function initTheme() {
    const saved = localStorage.getItem(STORAGE_KEYS.theme) || "light";
    document.documentElement.setAttribute("data-theme", saved);
    updateThemeIcon(saved);
  }

  function updateThemeIcon(theme) {
    const btn = document.getElementById("themeToggle");
    btn.textContent = theme === "dark" ? "☀️" : "🌙";
  }

  // Exam Countdown
  function initExamDate() {
    const input = document.getElementById("examDateInput");
    const savedDate = localStorage.getItem(STORAGE_KEYS.examDate) || "2027-02-15";
    input.value = savedDate;
    updateDaysLeft(savedDate);

    input.addEventListener("change", () => {
      localStorage.setItem(STORAGE_KEYS.examDate, input.value);
      updateDaysLeft(input.value);
    });
  }

  function updateDaysLeft(dateStr) {
    const el = document.getElementById("statDaysLeft");
    if (!dateStr) {
      el.textContent = "--";
      return;
    }
    const now = new Date();
    const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    const target = new Date(dateStr + "T00:00:00");
    const diffDays = Math.ceil((target - today) / (1000 * 60 * 60 * 24));
    el.textContent = diffDays > 0 ? `${diffDays} दिन` : diffDays === 0 ? "आज!" : "संपन्न";
  }

  // Navigation & Subject Selection
  function switchTab(tabId) {
    state.activeTab = tabId;
    document.querySelectorAll(".nav-btn").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.tab === tabId);
    });
    document.querySelectorAll(".tab-panel").forEach((panel) => {
      panel.classList.toggle("active", panel.id === `tab-${tabId}`);
    });
    document.getElementById("navLinks").classList.remove("open");

    const floatHome = document.getElementById("floatingHomeBtn");
    if (floatHome) {
      floatHome.classList.toggle("hidden", tabId === "home");
    }

    if (tabId === "bookmarks") renderBookmarks();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function setSubject(subjectId) {
    state.selectedSubject = subjectId;
    document.querySelectorAll(".subject-pill").forEach((pill) => {
      pill.classList.toggle("active", pill.dataset.subject === subjectId);
    });
    refreshMcqChapterDropdown();
    startNewQuiz();
    renderPyqs();
    refreshNoteFilters();
    renderNotes();
  }

  function renderSubjectPills() {
    const container = document.getElementById("subjectPills");
    const pills = [
      `<button class="subject-pill ${state.selectedSubject === "all" ? "active" : ""}" data-subject="all">✨ सभी विषय</button>`
    ];
    DATA.subjects.forEach((sub) => {
      pills.push(
        `<button class="subject-pill ${state.selectedSubject === sub.id ? "active" : ""}" data-subject="${sub.id}">${sub.icon} ${escapeHTML(sub.name)}</button>`
      );
    });
    container.innerHTML = pills.join("");
  }

  function renderHomeSubjects() {
    const grid = document.getElementById("homeSubjectsGrid");
    grid.innerHTML = DATA.subjects
      .map((sub) => {
        const mcqCount = DATA.mcqs.filter((q) => q.subject === sub.id).length;
        const pyqCount = DATA.pyqs.filter((q) => q.subject === sub.id).length;
        const noteCount = DATA.notes.filter((n) => n.subject === sub.id).length;
        return `
        <article class="subject-card" style="--accent:${sub.color}">
          <div>
            <div class="subject-card-head">
              <div class="subject-icon">${sub.icon}</div>
              <div>
                <h3>${escapeHTML(sub.name)} (${escapeHTML(sub.english)})</h3>
                <small>${escapeHTML(sub.desc)}</small>
              </div>
            </div>
            <div class="subject-counts" style="margin-top:12px;">
              <span>📝 ${mcqCount} MCQ</span>
              <span>📚 ${pyqCount} PYQ</span>
              <span>📖 ${noteCount} नोट्स</span>
            </div>
          </div>
          <div class="subject-actions">
            <button class="btn btn-outline btn-sm" data-open-subject="${sub.id}" data-open-tab="mcq">MCQ</button>
            <button class="btn btn-outline btn-sm" data-open-subject="${sub.id}" data-open-tab="pyq">PYQ</button>
            <button class="btn btn-primary btn-sm" data-open-subject="${sub.id}" data-open-tab="notes">नोट्स</button>
          </div>
        </article>`;
      })
      .join("");
  }

  // Dashboard Stats & Checklist
  function updateDashboardStats() {
    const uniqueAttempted = Object.keys(state.stats.attemptedIds).length;
    const acc =
      state.stats.totalAnswered > 0
        ? Math.round((state.stats.correctCount / state.stats.totalAnswered) * 100)
        : 0;
    const totalContent = DATA.mcqs.length + DATA.pyqs.length + DATA.notes.length;

    document.getElementById("statAttempted").textContent = uniqueAttempted;
    document.getElementById("statAccuracy").textContent = `${acc}%`;
    document.getElementById("statTotalContent").textContent = `${totalContent}+`;
  }

  function renderChecklist() {
    const container = document.getElementById("dailyChecklist");
    container.innerHTML = state.checklist
      .map(
        (item) => `
      <label class="check-item ${item.done ? "done" : ""}">
        <input type="checkbox" data-chk-id="${item.id}" ${item.done ? "checked" : ""} />
        <span>${escapeHTML(item.text)}</span>
      </label>`
      )
      .join("");
  }

  // Bookmarks
  function isBookmarked(id) {
    return state.bookmarks.includes(id);
  }

  function toggleBookmark(id) {
    if (isBookmarked(id)) {
      state.bookmarks = state.bookmarks.filter((b) => b !== id);
    } else {
      state.bookmarks.push(id);
    }
    saveJSON(STORAGE_KEYS.bookmarks, state.bookmarks);
    updateBookmarkBadge();
    renderCurrentQuestion();
    renderPyqs();
    renderNotes();
    if (state.activeTab === "bookmarks") renderBookmarks();
  }

  function updateBookmarkBadge() {
    document.getElementById("bookmarkCount").textContent = state.bookmarks.length;
  }

  // ==================== MCQ QUIZ ENGINE ====================
  function refreshMcqChapterDropdown() {
    const select = document.getElementById("mcqChapterFilter");
    const subMcqs = DATA.mcqs.filter(
      (q) => state.selectedSubject === "all" || q.subject === state.selectedSubject
    );

    const counts = {};
    subMcqs.forEach((q) => {
      counts[q.chapter] = (counts[q.chapter] || 0) + 1;
    });
    const chapters = Object.keys(counts);
    const prev = select.value;

    select.innerHTML =
      `<option value="all">सभी अध्याय (${subMcqs.length})</option>` +
      chapters
        .map((ch) => `<option value="${escapeHTML(ch)}">${escapeHTML(ch)} (${counts[ch]})</option>`)
        .join("");

    select.value = chapters.includes(prev) ? prev : "all";
  }

  function stopTimer() {
    if (state.quiz.timerHandle) {
      clearInterval(state.quiz.timerHandle);
      state.quiz.timerHandle = null;
    }
  }

  function startNewQuiz() {
    stopTimer();
    const chapterVal = document.getElementById("mcqChapterFilter").value;
    const mode = document.getElementById("mcqModeSelect").value;
    const countVal = document.getElementById("mcqCountSelect").value;
    const vviOnly = document.getElementById("mcqVviOnly").checked;

    let pool = DATA.mcqs.filter((q) => {
      const subOk = state.selectedSubject === "all" || q.subject === state.selectedSubject;
      const chapOk = chapterVal === "all" || q.chapter === chapterVal;
      const vviOk = !vviOnly || q.vvi;
      return subOk && chapOk && vviOk;
    });

    pool = shuffleArray(pool);
    if (countVal !== "all") {
      pool = pool.slice(0, Number(countVal));
    }

    state.quiz = {
      mode,
      questions: pool,
      currentIndex: 0,
      userAnswers: {},
      submitted: false,
      timerSeconds: pool.length * 45,
      timerHandle: null
    };

    document.getElementById("quizSummaryArea").classList.add("hidden");
    document.getElementById("quizArea").classList.remove("hidden");

    const timerBadge = document.getElementById("quizTimerBadge");
    if (mode === "exam" && pool.length > 0) {
      timerBadge.classList.remove("hidden");
      timerBadge.textContent = `⏱️ ${formatTime(state.quiz.timerSeconds)}`;
      state.quiz.timerHandle = setInterval(() => {
        state.quiz.timerSeconds -= 1;
        timerBadge.textContent = `⏱️ ${formatTime(Math.max(0, state.quiz.timerSeconds))}`;
        if (state.quiz.timerSeconds <= 0) {
          submitExamQuiz();
        }
      }, 1000);
    } else {
      timerBadge.classList.add("hidden");
    }

    renderCurrentQuestion();
  }

  function updateQuizBadges() {
    const total = state.quiz.questions.length;
    const idx = total > 0 ? state.quiz.currentIndex + 1 : 0;
    document.getElementById("quizProgressBadge").textContent = `प्रश्न ${idx} / ${total}`;

    let correct = 0;
    state.quiz.questions.forEach((q, i) => {
      const picked = state.quiz.userAnswers[i];
      if (picked !== undefined && picked === q.answer) {
        if (state.quiz.mode === "practice" || state.quiz.submitted) {
          correct++;
        }
      }
    });
    const scoreBadge = document.getElementById("quizScoreBadge");
    if (state.quiz.mode === "exam" && !state.quiz.submitted) {
      const attempted = Object.keys(state.quiz.userAnswers).length;
      scoreBadge.textContent = `चयनित: ${attempted}`;
    } else {
      scoreBadge.textContent = `सही: ${correct}`;
    }
  }

  function renderCurrentQuestion() {
    const area = document.getElementById("quizArea");
    updateQuizBadges();

    if (state.quiz.questions.length === 0) {
      area.innerHTML = `<div class="card"><p>चयनित फ़िल्टर के लिए कोई MCQ उपलब्ध नहीं है। कृपया विषय या VVI फ़िल्टर बदलें।</p></div>`;
      return;
    }

    const idx = state.quiz.currentIndex;
    const q = state.quiz.questions[idx];
    const sub = getSubjectObj(q.subject);
    const chosen = state.quiz.userAnswers[idx];
    const showFeedback = (state.quiz.mode === "practice" && chosen !== undefined) || state.quiz.submitted;
    const keys = ["A", "B", "C", "D"];

    const optionsHtml = q.options
      .map((opt, optIdx) => {
        let cls = "option-btn";
        if (showFeedback) {
          if (optIdx === q.answer) cls += " correct";
          else if (chosen === optIdx) cls += " wrong";
        } else if (chosen === optIdx) {
          cls += " selected";
        }
        const disabled = state.quiz.mode === "practice" && chosen !== undefined ? "disabled" : "";
        return `
        <button class="${cls}" data-opt-index="${optIdx}" ${disabled}>
          <span class="option-key">${keys[optIdx]}</span>
          <span>${escapeHTML(opt)}</span>
        </button>`;
      })
      .join("");

    const saved = isBookmarked(q.id);
    const isLast = idx === state.quiz.questions.length - 1;

    area.innerHTML = `
      <div class="question-card">
        <div class="question-meta">
          <div class="meta-tags">
            <span class="badge badge-info">${sub.icon} ${escapeHTML(sub.name)}</span>
            <span class="badge badge-warn">${escapeHTML(q.chapter)}</span>
            ${q.vvi ? `<span class="badge badge-danger">VVI</span>` : ""}
          </div>
          <button class="bookmark-btn ${saved ? "saved" : ""}" data-bookmark-id="${q.id}">
            ${saved ? "★ सहेजा गया" : "☆ सहेजें"}
          </button>
        </div>

        <p class="question-text">प्र. ${idx + 1}: ${escapeHTML(q.question)}</p>

        <div class="options-list">${optionsHtml}</div>

        ${
          showFeedback
            ? `<div class="explanation-box">
                <strong>${chosen === q.answer ? "✅ बिल्कुल सही!" : "❌ सही उत्तर: " + keys[q.answer]}</strong>
                <p style="margin:6px 0 0;">${escapeHTML(q.explanation)}</p>
              </div>`
            : ""
        }

        <div class="quiz-nav-footer">
          <button class="btn btn-outline btn-sm" id="prevQuestionBtn" ${idx === 0 ? "disabled" : ""}>⬅ पिछला प्रश्न</button>
          <div style="display:flex; gap:8px; flex-wrap:wrap;">
            ${
              state.quiz.mode === "exam" && !state.quiz.submitted
                ? `<button class="btn btn-secondary btn-sm" id="submitExamBtn">📤 टेस्ट सबमिट करें</button>`
                : ""
            }
            ${
              !isLast
                ? `<button class="btn btn-primary btn-sm" id="nextQuestionBtn">अगला प्रश्न ➡</button>`
                : state.quiz.mode === "practice"
                ? `<button class="btn btn-secondary btn-sm" id="finishPracticeBtn">📊 परिणाम देखें</button>`
                : ""
            }
          </div>
        </div>
      </div>`;
  }

  function handleOptionClick(optIdx) {
    const idx = state.quiz.currentIndex;
    const q = state.quiz.questions[idx];
    if (state.quiz.mode === "practice" && state.quiz.userAnswers[idx] !== undefined) return;
    if (state.quiz.submitted) return;

    const alreadyRecorded = state.quiz.userAnswers[idx] !== undefined;
    state.quiz.userAnswers[idx] = optIdx;

    if (state.quiz.mode === "practice" && !alreadyRecorded) {
      state.stats.attemptedIds[q.id] = true;
      state.stats.totalAnswered += 1;
      if (optIdx === q.answer) state.stats.correctCount += 1;
      saveJSON(STORAGE_KEYS.stats, state.stats);
      updateDashboardStats();
    }

    renderCurrentQuestion();
  }

  function submitExamQuiz() {
    stopTimer();
    state.quiz.submitted = true;

    let correct = 0;
    let attempted = 0;
    state.quiz.questions.forEach((q, i) => {
      const picked = state.quiz.userAnswers[i];
      if (picked !== undefined) {
        attempted++;
        state.stats.attemptedIds[q.id] = true;
        state.stats.totalAnswered += 1;
        if (picked === q.answer) {
          correct++;
          state.stats.correctCount += 1;
        }
      }
    });
    saveJSON(STORAGE_KEYS.stats, state.stats);
    updateDashboardStats();
    updateQuizBadges();

    const total = state.quiz.questions.length;
    const pct = total > 0 ? Math.round((correct / total) * 100) : 0;
    const keys = ["A", "B", "C", "D"];

    const summaryEl = document.getElementById("quizSummaryArea");
    document.getElementById("quizArea").classList.add("hidden");
    summaryEl.classList.remove("hidden");

    const reviewHtml = state.quiz.questions
      .map((q, i) => {
        const picked = state.quiz.userAnswers[i];
        const isCorrect = picked === q.answer;
        return `
        <div class="review-item">
          <div style="display:flex; justify-content:space-between; gap:8px;">
            <strong>प्र. ${i + 1}: ${escapeHTML(q.question)}</strong>
            <span class="badge ${picked === undefined ? "badge-warn" : isCorrect ? "badge-success" : "badge-danger"}">
              ${picked === undefined ? "छोड़ा गया" : isCorrect ? "सही" : "गलत"}
            </span>
          </div>
          <p style="margin:6px 0 4px;">
            आपका उत्तर: <strong>${picked !== undefined ? keys[picked] + " (" + escapeHTML(q.options[picked]) + ")" : "कोई नहीं"}</strong> |
            सही उत्तर: <strong>${keys[q.answer]} (${escapeHTML(q.options[q.answer])})</strong>
          </p>
          <small class="muted">${escapeHTML(q.explanation)}</small>
        </div>`;
      })
      .join("");

    summaryEl.innerHTML = `
      <div class="summary-header">
        <h2>🏆 परीक्षा परिणाम सारांश</h2>
        <p style="font-size:1.25rem; margin:8px 0;">
          स्कोर: <strong>${correct} / ${total}</strong> (${pct}%) • हल किए गए: ${attempted}
        </p>
        <p class="muted">${pct >= 80 ? "शाबाश! आपकी तैयारी शानदार है।" : pct >= 50 ? "अच्छा प्रयास! गलत प्रश्नों के नोट्स एक बार फिर पढ़ें।" : "चिंता न करें, शॉर्ट नोट्स पढ़कर दोबारा प्रयास करें!"}</p>
        <button class="btn btn-primary" id="retakeFromSummaryBtn">🔄 फिर से टेस्ट शुरू करें</button>
      </div>
      <div>${reviewHtml}</div>
    `;
  }

  // ==================== PYQ BANK ====================
  function initPyqYearDropdown() {
    const years = Array.from(new Set(DATA.pyqs.map((p) => p.year))).sort((a, b) => b - a);
    const select = document.getElementById("pyqYearFilter");
    years.forEach((yr) => {
      const opt = document.createElement("option");
      opt.value = String(yr);
      opt.textContent = `बिहार बोर्ड ${yr}`;
      select.appendChild(opt);
    });
  }

  function renderPyqs() {
    const yearVal = document.getElementById("pyqYearFilter").value;
    const typeVal = document.getElementById("pyqTypeFilter").value;

    const filtered = DATA.pyqs.filter((p) => {
      const subOk = state.selectedSubject === "all" || p.subject === state.selectedSubject;
      const yrOk = yearVal === "all" || String(p.year) === yearVal;
      const typeOk = typeVal === "all" || p.type === typeVal;
      return subOk && yrOk && typeOk;
    });

    document.getElementById("pyqCountBadge").textContent = `${filtered.length} प्रश्न`;
    const list = document.getElementById("pyqList");

    if (filtered.length === 0) {
      list.innerHTML = `<div class="card"><p>चयनित फ़िल्टर के लिए कोई PYQ नहीं मिला।</p></div>`;
      return;
    }

    const typeLabel = { objective: "वस्तुनिष्ठ", short: "लघु उत्तरीय", long: "दीर्घ उत्तरीय" };

    list.innerHTML = filtered
      .map((p) => {
        const sub = getSubjectObj(p.subject);
        const saved = isBookmarked(p.id);
        return `
        <article class="pyq-card">
          <div class="question-meta">
            <div class="meta-tags">
              <span class="badge badge-info">${sub.icon} ${escapeHTML(sub.name)}</span>
              <span class="badge badge-warn">BSEB ${p.year}</span>
              <span class="badge badge-success">${typeLabel[p.type] || p.type} (${p.marks} अंक)</span>
            </div>
            <button class="bookmark-btn ${saved ? "saved" : ""}" data-bookmark-id="${p.id}">
              ${saved ? "★ सहेजा गया" : "☆ सहेजें"}
            </button>
          </div>
          <p class="pyq-question">${escapeHTML(p.question)}</p>
          <button class="btn btn-outline btn-sm" data-toggle-pyq="${p.id}">
            ${state.pyqExpandedAll ? "उत्तर छिपाएं ▲" : "आदर्श उत्तर देखें ▼"}
          </button>
          <div class="pyq-answer ${state.pyqExpandedAll ? "" : "hidden"}" id="ans-${p.id}">${escapeHTML(p.answer)}</div>
        </article>`;
      })
      .join("");
  }

  // ==================== SHORT NOTES ====================
  function refreshNoteFilters() {
    const unitSelect = document.getElementById("notesUnitFilter");
    const chapterSelect = document.getElementById("notesChapterFilter");

    const subNotes = DATA.notes.filter(
      (n) => state.selectedSubject === "all" || n.subject === state.selectedSubject
    );

    const units = Array.from(new Set(subNotes.map((n) => n.unit).filter(Boolean)));
    const prevUnit = unitSelect.value;
    unitSelect.innerHTML = `<option value="all">सभी भाग (${units.length})</option>` +
      units.map((u) => `<option value="${escapeHTML(u)}">${escapeHTML(u)}</option>`).join("");
    unitSelect.value = units.includes(prevUnit) ? prevUnit : "all";

    refreshNoteChapterDropdown();
  }

  function refreshNoteChapterDropdown() {
    const unitVal = document.getElementById("notesUnitFilter").value;
    const chapterSelect = document.getElementById("notesChapterFilter");

    const matching = DATA.notes.filter((n) => {
      const subOk = state.selectedSubject === "all" || n.subject === state.selectedSubject;
      const unitOk = unitVal === "all" || n.unit === unitVal;
      return subOk && unitOk;
    });

    const prevChapter = chapterSelect.value;
    chapterSelect.innerHTML = `<option value="all">सभी अध्याय (${matching.length})</option>` +
      matching.map((n) => `<option value="${escapeHTML(n.id)}">${escapeHTML(n.chapter)}</option>`).join("");
    chapterSelect.value = matching.some((n) => n.id === prevChapter) ? prevChapter : "all";
  }

  function renderNotes() {
    const unitVal = document.getElementById("notesUnitFilter").value;
    const chapterVal = document.getElementById("notesChapterFilter").value;

    const filtered = DATA.notes.filter((n) => {
      const subOk = state.selectedSubject === "all" || n.subject === state.selectedSubject;
      const unitOk = unitVal === "all" || n.unit === unitVal;
      const chapOk = chapterVal === "all" || n.id === chapterVal;
      return subOk && unitOk && chapOk;
    });

    document.getElementById("notesCountBadge").textContent = `${filtered.length} अध्याय`;
    const grid = document.getElementById("notesGrid");

    if (filtered.length === 0) {
      grid.innerHTML = `<div class="card"><p>इस विषय के लिए नोट्स उपलब्ध नहीं हैं।</p></div>`;
      return;
    }

    grid.innerHTML = filtered
      .map((n) => {
        const sub = getSubjectObj(n.subject);
        const saved = isBookmarked(n.id);
        return `
        <article class="note-card">
          <div class="question-meta">
            <div class="meta-tags">
              <span class="badge badge-info">${sub.icon} ${escapeHTML(sub.name)}</span>
              ${n.unit ? `<span class="badge badge-warn">${escapeHTML(n.unit)}</span>` : ""}
            </div>
            <button class="bookmark-btn no-print ${saved ? "saved" : ""}" data-bookmark-id="${n.id}">
              ${saved ? "★ सहेजा गया" : "☆ सहेजें"}
            </button>
          </div>
          <h3>${escapeHTML(n.chapter)}</h3>
          <ul class="note-points">
            ${n.points.map((pt) => `<li>${escapeHTML(pt)}</li>`).join("")}
          </ul>
          ${
            n.formulas
              ? `<div class="note-formula-box"><strong>🔑 महत्वपूर्ण सूत्र / ट्रिक:</strong> ${escapeHTML(n.formulas)}</div>`
              : ""
          }
        </article>`;
      })
      .join("");
  }

  // ==================== BOOKMARKS VIEW ====================
  function renderBookmarks() {
    const list = document.getElementById("bookmarksList");
    if (state.bookmarks.length === 0) {
      list.innerHTML = `<div class="card"><p>अभी तक कोई प्रश्न या नोट सहेजा नहीं गया है। किसी भी MCQ, PYQ या शॉर्ट नोट पर "☆ सहेजें" दबाकर यहाँ जोड़ें।</p></div>`;
      return;
    }

    const cards = [];
    state.bookmarks.forEach((id) => {
      const mcq = DATA.mcqs.find((m) => m.id === id);
      if (mcq) {
        const sub = getSubjectObj(mcq.subject);
        cards.push(`
          <div class="card">
            <div class="question-meta">
              <div class="meta-tags">
                <span class="badge badge-info">${sub.icon} ${escapeHTML(sub.name)} • MCQ</span>
                <span class="badge badge-warn">${escapeHTML(mcq.chapter)}</span>
              </div>
              <button class="bookmark-btn saved" data-bookmark-id="${mcq.id}">✕ हटाएं</button>
            </div>
            <p class="pyq-question">${escapeHTML(mcq.question)}</p>
            <div class="explanation-box" style="margin-top:8px;">
              <strong>सही उत्तर:</strong> ${escapeHTML(mcq.options[mcq.answer])}
              <p style="margin:4px 0 0;">${escapeHTML(mcq.explanation)}</p>
            </div>
          </div>`);
        return;
      }

      const pyq = DATA.pyqs.find((p) => p.id === id);
      if (pyq) {
        const sub = getSubjectObj(pyq.subject);
        cards.push(`
          <div class="card">
            <div class="question-meta">
              <div class="meta-tags">
                <span class="badge badge-info">${sub.icon} ${escapeHTML(sub.name)} • PYQ ${pyq.year}</span>
              </div>
              <button class="bookmark-btn saved" data-bookmark-id="${pyq.id}">✕ हटाएं</button>
            </div>
            <p class="pyq-question">${escapeHTML(pyq.question)}</p>
            <div class="pyq-answer">${escapeHTML(pyq.answer)}</div>
          </div>`);
        return;
      }

      const note = DATA.notes.find((n) => n.id === id);
      if (note) {
        const sub = getSubjectObj(note.subject);
        cards.push(`
          <div class="card">
            <div class="question-meta">
              <div class="meta-tags">
                <span class="badge badge-info">${sub.icon} ${escapeHTML(sub.name)} • शॉर्ट नोट</span>
              </div>
              <button class="bookmark-btn saved" data-bookmark-id="${note.id}">✕ हटाएं</button>
            </div>
            <h3 style="margin:6px 0;">${escapeHTML(note.chapter)}</h3>
            <ul class="note-points">${note.points.map((pt) => `<li>${escapeHTML(pt)}</li>`).join("")}</ul>
          </div>`);
      }
    });

    list.innerHTML = cards.join("");
  }

  // ==================== GLOBAL SEARCH ====================
  function handleSearch(query) {
    const q = query.trim().toLowerCase();
    const panel = document.getElementById("searchResultsPanel");
    const clearBtn = document.getElementById("clearSearchBtn");

    if (!q) {
      panel.classList.add("hidden");
      clearBtn.classList.add("hidden");
      return;
    }

    clearBtn.classList.remove("hidden");
    const results = [];

    DATA.mcqs.forEach((m) => {
      if (
        m.question.toLowerCase().includes(q) ||
        m.chapter.toLowerCase().includes(q) ||
        m.explanation.toLowerCase().includes(q)
      ) {
        results.push({ type: "mcq", subject: m.subject, title: m.question, sub: m.chapter });
      }
    });

    DATA.pyqs.forEach((p) => {
      if (p.question.toLowerCase().includes(q) || p.answer.toLowerCase().includes(q)) {
        results.push({ type: "pyq", subject: p.subject, title: p.question, sub: `PYQ ${p.year}` });
      }
    });

    DATA.notes.forEach((n) => {
      const joined = (n.chapter + " " + n.points.join(" ") + " " + (n.formulas || "")).toLowerCase();
      if (joined.includes(q)) {
        results.push({ type: "notes", subject: n.subject, title: n.chapter, sub: "शॉर्ट नोट्स" });
      }
    });

    document.getElementById("searchResultCount").textContent = results.length;
    const list = document.getElementById("searchResultsList");

    if (results.length === 0) {
      list.innerHTML = `<p class="muted">कोई मिलान नहीं मिला। कोई अन्य हिंदी/अंग्रेजी शब्द खोजें।</p>`;
    } else {
      list.innerHTML = results
        .slice(0, 20)
        .map((r) => {
          const sub = getSubjectObj(r.subject);
          return `
          <div class="search-result-item" data-search-tab="${r.type}" data-search-subject="${r.subject}">
            <div style="display:flex; justify-content:space-between; gap:8px; margin-bottom:4px;">
              <span class="badge badge-info">${sub.icon} ${escapeHTML(sub.name)}</span>
              <span class="badge badge-warn">${escapeHTML(r.sub)}</span>
            </div>
            <strong>${escapeHTML(r.title)}</strong>
          </div>`;
        })
        .join("");
    }

    panel.classList.remove("hidden");
  }

  // ==================== EVENTS ====================
  function bindEvents() {
    // Nav tabs
    document.querySelectorAll("[data-tab]").forEach((btn) => {
      btn.addEventListener("click", () => switchTab(btn.dataset.tab));
    });

    document.querySelector(".brand").addEventListener("click", (e) => {
      e.preventDefault();
      switchTab("home");
    });

    // Mobile menu
    document.getElementById("mobileMenuBtn").addEventListener("click", () => {
      document.getElementById("navLinks").classList.toggle("open");
    });

    // Theme toggle
    document.getElementById("themeToggle").addEventListener("click", () => {
      const current = document.documentElement.getAttribute("data-theme");
      const next = current === "dark" ? "light" : "dark";
      document.documentElement.setAttribute("data-theme", next);
      localStorage.setItem(STORAGE_KEYS.theme, next);
      updateThemeIcon(next);
    });

    // Hero jump buttons
    document.querySelectorAll("[data-jump]").forEach((btn) => {
      btn.addEventListener("click", () => switchTab(btn.dataset.jump));
    });

    // Subject pills
    document.getElementById("subjectPills").addEventListener("click", (e) => {
      const pill = e.target.closest(".subject-pill");
      if (pill) setSubject(pill.dataset.subject);
    });

    // Home subject card actions
    document.getElementById("homeSubjectsGrid").addEventListener("click", (e) => {
      const btn = e.target.closest("[data-open-subject]");
      if (!btn) return;
      setSubject(btn.dataset.openSubject);
      switchTab(btn.dataset.openTab);
    });

    // Checklist
    document.getElementById("dailyChecklist").addEventListener("change", (e) => {
      const id = e.target.dataset.chkId;
      if (!id) return;
      state.checklist = state.checklist.map((c) => (c.id === id ? { ...c, done: e.target.checked } : c));
      saveJSON(STORAGE_KEYS.checklist, state.checklist);
      renderChecklist();
    });

    document.getElementById("resetChecklistBtn").addEventListener("click", () => {
      state.checklist = DEFAULT_CHECKLIST.map((c) => ({ ...c, done: false }));
      saveJSON(STORAGE_KEYS.checklist, state.checklist);
      renderChecklist();
    });

    // Quiz controls
    document.getElementById("mcqChapterFilter").addEventListener("change", startNewQuiz);
    document.getElementById("mcqModeSelect").addEventListener("change", startNewQuiz);
    document.getElementById("mcqCountSelect").addEventListener("change", startNewQuiz);
    document.getElementById("mcqVviOnly").addEventListener("change", startNewQuiz);
    document.getElementById("restartQuizBtn").addEventListener("click", startNewQuiz);

    document.getElementById("quizArea").addEventListener("click", (e) => {
      const optBtn = e.target.closest("[data-opt-index]");
      if (optBtn) {
        handleOptionClick(Number(optBtn.dataset.optIndex));
        return;
      }
      if (e.target.id === "prevQuestionBtn" && state.quiz.currentIndex > 0) {
        state.quiz.currentIndex -= 1;
        renderCurrentQuestion();
      } else if (e.target.id === "nextQuestionBtn" && state.quiz.currentIndex < state.quiz.questions.length - 1) {
        state.quiz.currentIndex += 1;
        renderCurrentQuestion();
      } else if (e.target.id === "submitExamBtn" || e.target.id === "finishPracticeBtn") {
        submitExamQuiz();
      }
    });

    document.getElementById("quizSummaryArea").addEventListener("click", (e) => {
      if (e.target.id === "retakeFromSummaryBtn") startNewQuiz();
    });

    // PYQ filters & toggles
    document.getElementById("pyqYearFilter").addEventListener("change", renderPyqs);
    document.getElementById("pyqTypeFilter").addEventListener("change", renderPyqs);

    document.getElementById("expandAllPyqBtn").addEventListener("click", () => {
      state.pyqExpandedAll = !state.pyqExpandedAll;
      renderPyqs();
    });

    document.getElementById("pyqList").addEventListener("click", (e) => {
      const toggleBtn = e.target.closest("[data-toggle-pyq]");
      if (toggleBtn) {
        const id = toggleBtn.dataset.togglePyq;
        const ansEl = document.getElementById(`ans-${id}`);
        const isHidden = ansEl.classList.toggle("hidden");
        toggleBtn.textContent = isHidden ? "आदर्श उत्तर देखें ▼" : "उत्तर छिपाएं ▲";
      }
    });

    // Notes Filters & Print
    document.getElementById("notesUnitFilter").addEventListener("change", () => {
      refreshNoteChapterDropdown();
      renderNotes();
    });
    document.getElementById("notesChapterFilter").addEventListener("change", renderNotes);
    document.getElementById("printNotesBtn").addEventListener("click", () => window.print());

    // Global Bookmark delegation
    document.body.addEventListener("click", (e) => {
      const bmBtn = e.target.closest("[data-bookmark-id]");
      if (bmBtn) {
        toggleBookmark(bmBtn.dataset.bookmarkId);
      }
    });

    document.getElementById("clearBookmarksBtn").addEventListener("click", () => {
      state.bookmarks = [];
      saveJSON(STORAGE_KEYS.bookmarks, state.bookmarks);
      updateBookmarkBadge();
      renderBookmarks();
      renderCurrentQuestion();
      renderPyqs();
      renderNotes();
    });

    // Search
    const searchInput = document.getElementById("globalSearch");
    searchInput.addEventListener("input", (e) => handleSearch(e.target.value));
    document.getElementById("clearSearchBtn").addEventListener("click", () => {
      searchInput.value = "";
      handleSearch("");
    });
    document.getElementById("closeSearchResults").addEventListener("click", () => {
      document.getElementById("searchResultsPanel").classList.add("hidden");
    });

    document.getElementById("searchResultsList").addEventListener("click", (e) => {
      const item = e.target.closest("[data-search-tab]");
      if (!item) return;
      setSubject(item.dataset.searchSubject);
      switchTab(item.dataset.searchTab);
      document.getElementById("searchResultsPanel").classList.add("hidden");
    });
  }

  document.addEventListener("DOMContentLoaded", init);
})();
