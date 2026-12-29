/* ==========================================================================
   LinuxLab Bab 3 — Application Logic & Interactive Engines
   ========================================================================== */

(function () {
  'use strict';

  const STORAGE_KEY = 'linuxlab_bab3_progress_v1';
  const THEME_KEY = 'linuxlab_bab3_theme_v1';

  const defaultProgress = () => ({
    practice: {},      // { [id]: { correct: bool, selected: any } }
    situational: {},   // { [id]: { correct: bool, selected: number } }
    terminal: {},      // { [id]: { solved: bool, lastCmd: string } }
    structured: {},    // { [id]: { text: string, checked: bool, score: number, total: number } }
    exam: null,        // { score, total, pct, grade, timestamp }
    profile: {
      name: '',
      matric: '',
      className: '',
      lecturer: 'MOHD AZRULNIZAM MOHD KAMARUDIN'
    },
    autoReportShown: false,
    streak: 0,
    bestStreak: 0
  });

  let progress = loadProgress();
  let currentView = 'dashboard';

  // View-local states
  let practiceFiltered = [...PRACTICE_QUESTIONS];
  let practiceIdx = 0;

  let sitFiltered = [...SITUATIONAL_CASES];
  let sitIdx = 0;

  let termIdx = 0;
  let termHistoryLogs = {}; // { [missionId]: Array<{type, text}> }

  let fcFiltered = [...FLASHCARDS];
  let fcIdx = 0;

  // Exam state
  let examState = {
    active: false,
    questions: [],
    answers: {},
    idx: 0,
    secondsLeft: 0,
    timerId: null
  };

  /* ------------------------------------------------------------------------
     Utility Helpers
     ------------------------------------------------------------------------ */
  function loadProgress() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return defaultProgress();
      const parsed = JSON.parse(raw);
      const base = defaultProgress();
      const merged = {
        ...base,
        ...parsed,
        profile: { ...base.profile, ...(parsed.profile || {}) }
      };
      if (!merged.profile.lecturer || merged.profile.lecturer === 'Siti Fartimah Binti Mohamed Yusop') {
        merged.profile.lecturer = 'MOHD AZRULNIZAM MOHD KAMARUDIN';
      }
      return merged;
    } catch {
      return defaultProgress();
    }
  }

  function saveProgress() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    } catch {
      // ignore storage errors
    }
    updateGlobalStats();
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  // Render inline `code` backticks safely
  function formatText(str) {
    return escapeHtml(str).replace(/`([^`]+)`/g, '<code class="inline-code">$1</code>');
  }

  function getTopicById(id) {
    return TOPICS.find((t) => t.id === id) || { title: id, clo: 'CLO', slides: '' };
  }

  function shuffleArray(arr) {
    const copy = [...arr];
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  function showToast(msg, type = 'info') {
    const container = document.getElementById('toastContainer');
    const el = document.createElement('div');
    el.className = `toast ${type}`;
    el.textContent = msg;
    container.appendChild(el);
    setTimeout(() => {
      el.style.opacity = '0';
      el.style.transform = 'translateY(6px)';
      el.style.transition = 'all 0.25s ease';
      setTimeout(() => el.remove(), 260);
    }, 2600);
  }

  /* ------------------------------------------------------------------------
     Theme & Navigation
     ------------------------------------------------------------------------ */
  function initTheme() {
    const saved = localStorage.getItem(THEME_KEY) || 'dark';
    applyTheme(saved);
  }

  function applyTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem(THEME_KEY, theme);
    const icon = document.getElementById('themeIcon');
    const label = document.getElementById('themeLabel');
    if (theme === 'dark') {
      icon.textContent = '☀️';
      label.textContent = 'Mod Cerah';
    } else {
      icon.textContent = '🌙';
      label.textContent = 'Mod Gelap';
    }
  }

  const VIEW_META = {
    dashboard: ['Dashboard Pembelajaran', '3.0 Linux Filesystem Management • CLO 2 & CLO 3'],
    practice: ['Soalan Latihan Bab 3', 'Latih tubi objektif, benar/salah & isi tempat kosong mengikut slaid'],
    situational: ['Soalan Situasi & Kajian Kes', 'Senario aplikasi dunia sebenar (KBAT • CLO 2 & CLO 3)'],
    terminal: ['Makmal Situasi Terminal CLI', 'Taip arahan Linux yang tepat berdasarkan situasi kerja'],
    structured: ['Soalan Struktur & Esei', 'Termasuk soalan rasmi Slaid 11, 23, 47 & situasi KBAT'],
    exam: ['Simulasi Kuiz / Peperiksaan', 'Ujian bermasa gabungan soalan latihan & situasi'],
    notes: ['Nota Pantas & Kad Imbas', 'Ulang kaji pantas sebelum peperiksaan atau ujian amali'],
    report: ['Laporan Kerja Makmal & Penilaian', 'Pelaporan rasmi untuk dicetak atau disimpan sebagai PDF']
  };

  function switchView(viewName) {
    currentView = viewName;
    document.querySelectorAll('.view').forEach((v) => v.classList.remove('active'));
    const target = document.getElementById(`view-${viewName}`);
    if (target) target.classList.add('active');

    document.querySelectorAll('.nav-item').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.view === viewName);
    });

    const [title, sub] = VIEW_META[viewName] || ['LinuxLab', ''];
    document.getElementById('pageTitle').textContent = title;
    document.getElementById('pageSubtitle').textContent = sub;

    closeMobileSidebar();

    if (viewName === 'dashboard') renderDashboard();
    if (viewName === 'practice') renderPracticeQuestion();
    if (viewName === 'situational') renderSituationalQuestion();
    if (viewName === 'terminal') renderTerminalLab();
    if (viewName === 'structured') renderStructuredList();
    if (viewName === 'notes') renderFlashcard();
    if (viewName === 'report') renderReport();
  }

  function openMobileSidebar() {
    document.getElementById('sidebar').classList.add('open');
    document.getElementById('sidebarBackdrop').classList.add('open');
  }

  function closeMobileSidebar() {
    document.getElementById('sidebar').classList.remove('open');
    document.getElementById('sidebarBackdrop').classList.remove('open');
  }

  /* ------------------------------------------------------------------------
     Global Stats & Dashboard
     ------------------------------------------------------------------------ */
  function updateGlobalStats() {
    const pEntries = Object.values(progress.practice);
    const sEntries = Object.values(progress.situational);
    const tSolved = Object.values(progress.terminal).filter((x) => x.solved).length;
    const stSaved = Object.values(progress.structured).filter((x) => x.checked).length;

    const totalItems =
      PRACTICE_QUESTIONS.length +
      SITUATIONAL_CASES.length +
      TERMINAL_CHALLENGES.length +
      STRUCTURED_QUESTIONS.length;
    const totalAnswered = pEntries.length + sEntries.length + tSolved + stSaved;
    const completionPct = totalItems ? Math.round((totalAnswered / totalItems) * 100) : 0;

    document.getElementById('sidebarMasteryPct').textContent = `${completionPct}%`;
    document.getElementById('sidebarMasteryBar').style.width = `${completionPct}%`;

    document.getElementById('topScoreText').textContent = `${totalAnswered} / ${totalItems} Dijawab`;

    document.getElementById('navPracticeCount').textContent = PRACTICE_QUESTIONS.length;
    document.getElementById('navSituationalCount').textContent = SITUATIONAL_CASES.length;
    document.getElementById('navTerminalCount').textContent = TERMINAL_CHALLENGES.length;
    document.getElementById('navStructuredCount').textContent = STRUCTURED_QUESTIONS.length;

    // Dashboard KPIs (papar status siapan tanpa dedah jawapan betul/salah)
    document.getElementById('kpiPractice').textContent = `${pEntries.length} / ${PRACTICE_QUESTIONS.length}`;
    document.getElementById('kpiPracticeAcc').textContent =
      pEntries.length === PRACTICE_QUESTIONS.length ? 'Semua dijawab' : `${PRACTICE_QUESTIONS.length - pEntries.length} lagi belum dijawab`;

    document.getElementById('kpiSituational').textContent = `${sEntries.length} / ${SITUATIONAL_CASES.length}`;
    document.getElementById('kpiSituationalAcc').textContent =
      sEntries.length === SITUATIONAL_CASES.length ? 'Semua dijawab' : `${SITUATIONAL_CASES.length - sEntries.length} lagi belum dijawab`;

    document.getElementById('kpiTerminal').textContent = `${tSolved} / ${TERMINAL_CHALLENGES.length}`;
    document.getElementById('kpiStructured').textContent = `${stSaved} / ${STRUCTURED_QUESTIONS.length}`;
  }

  function renderDashboard() {
    updateGlobalStats();
    const grid = document.getElementById('dashboardTopicGrid');
    grid.innerHTML = TOPICS.map((topic) => {
      const pList = PRACTICE_QUESTIONS.filter((q) => q.topic === topic.id);
      const pDone = pList.filter((q) => Boolean(progress.practice[q.id])).length;
      const sList = SITUATIONAL_CASES.filter((q) => q.topic === topic.id);
      const sDone = sList.filter((q) => Boolean(progress.situational[q.id])).length;
      const total = pList.length + sList.length;
      const pct = total ? Math.round(((pDone + sDone) / total) * 100) : 0;
      const cloClass = topic.clo === 'CLO 2' ? 'clo2' : '';

      return `
        <article class="topic-card">
          <div class="topic-card-top">
            <span class="clo-tag ${cloClass}">${topic.clo}</span>
            <span class="slide-tag">${topic.slides}</span>
          </div>
          <h4>${escapeHtml(topic.title)}</h4>
          <p>${escapeHtml(topic.desc)}</p>
          <div>
            <div class="mini-progress-header">
              <span>${pDone + sDone} / ${total} dijawab</span>
              <strong>${pct}%</strong>
            </div>
            <div class="progress-track">
              <div class="progress-fill" style="width:${pct}%"></div>
            </div>
          </div>
          <div class="topic-card-actions">
            <button class="btn btn-secondary btn-sm" data-open-practice="${topic.id}">Latihan (${pList.length})</button>
            <button class="btn btn-outline btn-sm" data-open-sit="${topic.id}">Situasi (${sList.length})</button>
          </div>
        </article>
      `;
    }).join('');

    grid.querySelectorAll('[data-open-practice]').forEach((btn) => {
      btn.addEventListener('click', () => {
        document.getElementById('practiceTopicFilter').value = btn.dataset.openPractice;
        document.getElementById('practiceTypeFilter').value = 'all';
        document.getElementById('practiceStatusFilter').value = 'all';
        applyPracticeFilters();
        switchView('practice');
      });
    });

    grid.querySelectorAll('[data-open-sit]').forEach((btn) => {
      btn.addEventListener('click', () => {
        document.getElementById('sitTopicFilter').value = btn.dataset.openSit;
        document.getElementById('sitDifficultyFilter').value = 'all';
        document.getElementById('sitStatusFilter').value = 'all';
        applySitFilters();
        switchView('situational');
      });
    });
  }

  /* ------------------------------------------------------------------------
     Populate Filter Dropdowns
     ------------------------------------------------------------------------ */
  function populateTopicSelects() {
    const selects = [
      document.getElementById('practiceTopicFilter'),
      document.getElementById('sitTopicFilter'),
      document.getElementById('flashcardTopicFilter')
    ];
    selects.forEach((sel) => {
      sel.innerHTML = `<option value="all">Semua Topik (6 Topik)</option>` +
        TOPICS.map((t) => `<option value="${t.id}">${escapeHtml(t.title)} (${t.slides})</option>`).join('');
    });
  }

  /* ------------------------------------------------------------------------
     VIEW 2: PRACTICE QUESTIONS
     ------------------------------------------------------------------------ */
  function applyPracticeFilters(shouldShuffle = false) {
    const topicVal = document.getElementById('practiceTopicFilter').value;
    const typeVal = document.getElementById('practiceTypeFilter').value;
    const statusVal = document.getElementById('practiceStatusFilter').value;

    let list = PRACTICE_QUESTIONS.filter((q) => {
      if (topicVal !== 'all' && q.topic !== topicVal) return false;
      if (typeVal !== 'all' && q.type !== typeVal) return false;
      const rec = progress.practice[q.id];
      if (statusVal === 'unanswered' && rec) return false;
      if (statusVal === 'answered' && !rec) return false;
      return true;
    });

    if (shouldShuffle) list = shuffleArray(list);
    practiceFiltered = list;
    practiceIdx = 0;
    renderPracticeQuestion();
  }

  function renderPracticeQuestion() {
    const container = document.getElementById('practiceContainer');
    const counter = document.getElementById('practiceCounterText');
    const bar = document.getElementById('practiceProgressBar');
    const dotsEl = document.getElementById('practiceDots');

    if (practiceFiltered.length === 0) {
      counter.textContent = 'Tiada soalan sepadan dengan penapis';
      bar.style.width = '0%';
      dotsEl.innerHTML = '';
      container.innerHTML = `
        <div class="empty-state">
          <h3>Tiada Soalan Ditemui</h3>
          <p>Cuba tukar penapis topik atau status untuk melihat soalan latihan lain.</p>
        </div>`;
      document.getElementById('prevPracticeBtn').disabled = true;
      document.getElementById('nextPracticeBtn').disabled = true;
      return;
    }

    if (practiceIdx >= practiceFiltered.length) practiceIdx = practiceFiltered.length - 1;
    if (practiceIdx < 0) practiceIdx = 0;

    const q = practiceFiltered[practiceIdx];
    const topic = getTopicById(q.topic);
    const rec = progress.practice[q.id];

    const typeLabels = { mcq: 'Aneka Pilihan', tf: 'Benar / Salah', fill: 'Isi Tempat Kosong' };
    counter.textContent = `Soalan ${practiceIdx + 1} daripada ${practiceFiltered.length}`;
    bar.style.width = `${Math.round(((practiceIdx + 1) / practiceFiltered.length) * 100)}%`;

    let bodyHtml = '';
    if (q.type === 'mcq' || q.type === 'tf') {
      const letters = ['A', 'B', 'C', 'D'];
      bodyHtml = `
        <div class="options-list">
          ${q.options.map((opt, idx) => {
            const cls = rec && idx === rec.selected ? 'option-btn selected' : 'option-btn';
            return `
              <button class="${cls}" data-opt-idx="${idx}" ${rec ? 'disabled' : ''}>
                <span class="option-letter">${q.type === 'tf' ? (idx === 0 ? 'B' : 'S') : letters[idx]}</span>
                <span>${formatText(opt)}</span>
              </button>
            `;
          }).join('')}
        </div>`;
    } else if (q.type === 'fill') {
      const val = rec ? escapeHtml(rec.selected) : '';
      bodyHtml = `
        <form class="fill-form" id="practiceFillForm">
          <input type="text" id="practiceFillInput" class="text-input" value="${val}" placeholder="Taip jawapan anda di sini..." ${rec ? 'disabled' : ''} />
          ${rec ? '' : '<button type="submit" class="btn btn-primary">Simpan Jawapan</button>'}
        </form>`;
    }

    let feedbackHtml = '';
    if (rec) {
      feedbackHtml = `
        <div class="feedback-box recorded">
          <div class="feedback-title">
            <span>✓ Jawapan Anda Telah Direkodkan</span>
            <span class="feedback-ref">Topik: ${q.slide}</span>
          </div>
          <p class="feedback-body">Skor akan dikira dan dipaparkan dalam Laporan Kerja Makmal &amp; Penilaian setelah anda melengkapkan soalan.</p>
        </div>`;
    }

    container.innerHTML = `
      <div class="question-card">
        <div class="q-meta-row">
          <span class="meta-badge type-${q.type}">${typeLabels[q.type]}</span>
          <span class="meta-badge">${escapeHtml(topic.title)}</span>
          <span class="meta-badge">${topic.clo} • ${q.slide}</span>
        </div>
        <h3 class="q-title">${formatText(q.question)}</h3>
        ${bodyHtml}
        ${feedbackHtml}
      </div>
      ${Object.keys(progress.practice).length === PRACTICE_QUESTIONS.length ? renderCompletionBanner('Semua 42 Soalan Latihan telah dijawab!') : ''}`;

    bindCompletionBannerBtn(container);

    // Attach listeners
    if (q.type === 'mcq' || q.type === 'tf') {
      container.querySelectorAll('[data-opt-idx]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const idx = Number(btn.dataset.optIdx);
          const isCorrect = idx === q.answer;
          progress.practice[q.id] = { correct: isCorrect, selected: idx };
          updateStreak(isCorrect);
          saveProgress();
          renderPracticeQuestion();
          checkOverallCompletion();
        });
      });
    } else if (q.type === 'fill') {
      const form = document.getElementById('practiceFillForm');
      if (form) {
        form.addEventListener('submit', (e) => {
          e.preventDefault();
          const input = document.getElementById('practiceFillInput').value.trim();
          if (!input) return;
          const norm = input.toLowerCase().replace(/\s+/g, ' ');
          const isCorrect = q.acceptableAnswers.some((a) => a.toLowerCase() === norm);
          progress.practice[q.id] = { correct: isCorrect, selected: input };
          updateStreak(isCorrect);
          saveProgress();
          renderPracticeQuestion();
          checkOverallCompletion();
        });
      }
    }

    const retryBtn = document.getElementById('retryPracticeQBtn');
    if (retryBtn) {
      retryBtn.addEventListener('click', () => {
        delete progress.practice[q.id];
        saveProgress();
        renderPracticeQuestion();
      });
    }

    // Dots (cap at 24 visible window if long)
    dotsEl.innerHTML = practiceFiltered.map((item, i) => {
      const r = progress.practice[item.id];
      let cls = 'q-dot';
      if (i === practiceIdx) cls += ' current';
      if (r) cls += ' answered';
      return `<button class="${cls}" data-dot="${i}" title="Soalan ${i + 1}">${i + 1}</button>`;
    }).join('');

    dotsEl.querySelectorAll('[data-dot]').forEach((b) => {
      b.addEventListener('click', () => {
        practiceIdx = Number(b.dataset.dot);
        renderPracticeQuestion();
      });
    });

    document.getElementById('prevPracticeBtn').disabled = practiceIdx === 0;
    document.getElementById('nextPracticeBtn').disabled = practiceIdx === practiceFiltered.length - 1;
  }

  function updateStreak(isCorrect) {
    if (isCorrect) {
      progress.streak += 1;
      if (progress.streak > progress.bestStreak) progress.bestStreak = progress.streak;
    } else {
      progress.streak = 0;
    }
  }

  /* ------------------------------------------------------------------------
     VIEW 3: SITUATIONAL QUESTIONS (KAJIAN KES)
     ------------------------------------------------------------------------ */
  function applySitFilters() {
    const topicVal = document.getElementById('sitTopicFilter').value;
    const diffVal = document.getElementById('sitDifficultyFilter').value;
    const statusVal = document.getElementById('sitStatusFilter').value;

    sitFiltered = SITUATIONAL_CASES.filter((s) => {
      if (topicVal !== 'all' && s.topic !== topicVal) return false;
      if (diffVal !== 'all' && s.difficulty !== diffVal) return false;
      const rec = progress.situational[s.id];
      if (statusVal === 'unanswered' && rec) return false;
      if (statusVal === 'answered' && !rec) return false;
      return true;
    });
    sitIdx = 0;
    renderSituationalQuestion();
  }

  function renderSituationalQuestion() {
    const container = document.getElementById('situationalContainer');
    const indicator = document.getElementById('sitCounterText');

    if (sitFiltered.length === 0) {
      indicator.textContent = '0 / 0';
      container.innerHTML = `
        <div class="empty-state">
          <h3>Tiada Soalan Situasi Ditemui</h3>
          <p>Ubah penapis di atas untuk melihat senario situasi lain.</p>
        </div>`;
      document.getElementById('prevSitBtn').disabled = true;
      document.getElementById('nextSitBtn').disabled = true;
      return;
    }

    if (sitIdx >= sitFiltered.length) sitIdx = sitFiltered.length - 1;
    if (sitIdx < 0) sitIdx = 0;

    const s = sitFiltered[sitIdx];
    const topic = getTopicById(s.topic);
    const rec = progress.situational[s.id];
    const letters = ['A', 'B', 'C', 'D'];

    indicator.textContent = `Situasi ${sitIdx + 1} / ${sitFiltered.length}`;

    let feedbackHtml = '';
    if (rec) {
      feedbackHtml = `
        <div class="feedback-box recorded">
          <div class="feedback-title">
            <span>✓ Jawapan Situasi Telah Direkodkan</span>
            <span class="feedback-ref">Topik: ${s.slide}</span>
          </div>
          <p class="feedback-body">Pilihan anda telah disimpan. Teruskan ke situasi seterusnya atau buka Laporan Penilaian setelah selesai.</p>
        </div>`;
    }

    container.innerHTML = `
      <div class="question-card">
        <div class="q-meta-row">
          <span class="meta-badge type-sit">Kajian Kes #${sitIdx + 1}</span>
          <span class="meta-badge ${s.difficulty === 'KBAT' ? 'diff-kbat' : ''}">Tahap: ${s.difficulty}</span>
          <span class="meta-badge">${escapeHtml(topic.title)}</span>
          <span class="meta-badge">${s.clo} • ${s.slide}</span>
        </div>

        <div class="scenario-box">
          <div class="scenario-header">📌 SENARIO: ${escapeHtml(s.title)}</div>
          <p class="scenario-text">${formatText(s.scenario)}</p>
        </div>

        <h3 class="q-title">${formatText(s.question)}</h3>

        <div class="options-list">
          ${s.options.map((opt, idx) => {
            const cls = rec && idx === rec.selected ? 'option-btn selected' : 'option-btn';
            return `
              <button class="${cls}" data-sit-opt="${idx}" ${rec ? 'disabled' : ''}>
                <span class="option-letter">${letters[idx]}</span>
                <span>${formatText(opt)}</span>
              </button>`;
          }).join('')}
        </div>

        ${feedbackHtml}
      </div>
      ${Object.keys(progress.situational).length === SITUATIONAL_CASES.length ? renderCompletionBanner('Semua 12 Soalan Situasi & Kajian Kes telah dijawab!') : ''}`;

    bindCompletionBannerBtn(container);

    container.querySelectorAll('[data-sit-opt]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const idx = Number(btn.dataset.sitOpt);
        const isCorrect = idx === s.answer;
        progress.situational[s.id] = { correct: isCorrect, selected: idx };
        updateStreak(isCorrect);
        saveProgress();
        renderSituationalQuestion();
        checkOverallCompletion();
      });
    });

    const retryBtn = document.getElementById('retrySitBtn');
    if (retryBtn) {
      retryBtn.addEventListener('click', () => {
        delete progress.situational[s.id];
        saveProgress();
        renderSituationalQuestion();
      });
    }

    document.getElementById('prevSitBtn').disabled = sitIdx === 0;
    document.getElementById('nextSitBtn').disabled = sitIdx === sitFiltered.length - 1;
  }

  /* ------------------------------------------------------------------------
     VIEW 4: INTERACTIVE TERMINAL LAB (MAKMAL SITUASI CLI)
     ------------------------------------------------------------------------ */
  function renderTerminalLab() {
    const solvedCount = Object.values(progress.terminal).filter((x) => x.solved).length;
    document.getElementById('terminalDoneBadge').textContent = `${solvedCount}/${TERMINAL_CHALLENGES.length}`;

    const listEl = document.getElementById('terminalMissionList');
    listEl.innerHTML = TERMINAL_CHALLENGES.map((m, idx) => {
      const done = progress.terminal[m.id]?.solved;
      return `
        <button class="mission-item ${idx === termIdx ? 'active' : ''}" data-mission="${idx}">
          <span class="mission-status-icon">${done ? '✅' : '⬜'}</span>
          <span class="mission-item-title">${idx + 1}. ${escapeHtml(m.title)}</span>
        </button>`;
    }).join('');

    listEl.querySelectorAll('[data-mission]').forEach((btn) => {
      btn.addEventListener('click', () => {
        termIdx = Number(btn.dataset.mission);
        document.getElementById('termHintBox').classList.add('hidden');
        renderTerminalLab();
      });
    });

    const mission = TERMINAL_CHALLENGES[termIdx];
    const done = progress.terminal[mission.id]?.solved;

    document.getElementById('terminalMissionBrief').innerHTML = `
      <div class="q-meta-row">
        <span class="meta-badge type-fill">Misi #${termIdx + 1} daripada ${TERMINAL_CHALLENGES.length}</span>
        <span class="meta-badge">CLO 2 • ${mission.slide}</span>
        ${done ? '<span class="meta-badge type-fill">✓ Selesai</span>' : ''}
      </div>
      <h3>${escapeHtml(mission.title)}</h3>
      <p>${formatText(mission.scenario)}</p>
      <div class="mission-context-bar">
        <span>📁 Direktori: <strong>${escapeHtml(mission.cwd)}</strong></span>
        <span>📄 Konteks: ${escapeHtml(mission.contextFiles)}</span>
      </div>`;

    document.getElementById('termWindowTitle').textContent = `bash — ${mission.cwd}`;
    document.getElementById('termPromptLabel').textContent = mission.prompt;

    if (!termHistoryLogs[mission.id]) {
      termHistoryLogs[mission.id] = [
        { type: 'sys', text: `# Misi ${termIdx + 1}: ${mission.title}` },
        { type: 'sys', text: `# Taip arahan Linux yang sesuai dan tekan Enter. Taip "help" untuk bantuan ringkas.` }
      ];
    }
    renderTermOutput(mission.id);

    document.getElementById('prevTermBtn').disabled = termIdx === 0;
    document.getElementById('nextTermBtn').disabled = termIdx === TERMINAL_CHALLENGES.length - 1;

    const existingBanner = document.getElementById('termCompletionBannerWrap');
    if (existingBanner) existingBanner.remove();
    if (solvedCount === TERMINAL_CHALLENGES.length) {
      const wrap = document.createElement('div');
      wrap.id = 'termCompletionBannerWrap';
      wrap.innerHTML = renderCompletionBanner('Semua 12 Misi Makmal CLI telah berjaya diselesaikan!');
      bindCompletionBannerBtn(wrap);
      document.querySelector('.terminal-workspace').appendChild(wrap);
    }
  }

  function renderTermOutput(missionId) {
    const out = document.getElementById('termOutput');
    const logs = termHistoryLogs[missionId] || [];
    out.innerHTML = logs.map((l) => `<div class="term-line ${l.type}">${escapeHtml(l.text)}</div>`).join('');
    out.scrollTop = out.scrollHeight;
  }

  function handleTerminalSubmit(e) {
    e.preventDefault();
    const inputEl = document.getElementById('termInput');
    const rawCmd = inputEl.value.trim();
    if (!rawCmd) return;

    const mission = TERMINAL_CHALLENGES[termIdx];
    const logs = termHistoryLogs[mission.id];
    inputEl.value = '';

    if (rawCmd.toLowerCase() === 'clear') {
      termHistoryLogs[mission.id] = [];
      renderTermOutput(mission.id);
      return;
    }

    logs.push({ type: 'cmd', text: `${mission.prompt} ${rawCmd}` });

    if (rawCmd.toLowerCase() === 'help') {
      logs.push({ type: 'info', text: `Petunjuk: ${mission.hint}` });
      renderTermOutput(mission.id);
      return;
    }

    const normalized = rawCmd.replace(/\s+/g, ' ').trim();
    const matched = mission.validators.some((rx) => rx.test(normalized));

    if (matched) {
      logs.push({ type: 'info', text: mission.simOutput });
      logs.push({ type: 'success', text: `✓ TEPAT! ${mission.explanation}` });
      if (!progress.terminal[mission.id]?.solved) {
        updateStreak(true);
      }
      progress.terminal[mission.id] = { solved: true, lastCmd: normalized };
      saveProgress();
      showToast(`Misi #${termIdx + 1} selesai!`, 'success');
      renderTerminalLab();
      checkOverallCompletion();
    } else {
      logs.push({
        type: 'error',
        text: `✗ Arahan belum tepat untuk situasi ini. Semak sintaks, nama fail, huruf besar/kecil (case-sensitive), atau klik "Tunjuk Petunjuk".`
      });
      renderTermOutput(mission.id);
    }
  }

  /* ------------------------------------------------------------------------
     VIEW 5: STRUCTURED QUESTIONS (TANPA SKEMA / JAWAPAN)
     ------------------------------------------------------------------------ */
  function renderStructuredList() {
    const container = document.getElementById('structuredContainer');
    container.innerHTML = STRUCTURED_QUESTIONS.map((sq, idx) => {
      const saved = progress.structured[sq.id] || { text: '', checked: false };
      const statusHtml = saved.checked
        ? `<div class="feedback-box recorded" style="margin-top:12px;">
             <div class="feedback-title">
               <span>✓ Jawapan Disimpan Untuk Semakan Pensyarah</span>
               <span class="feedback-ref">Direkodkan dalam Laporan</span>
             </div>
             <p class="feedback-body">Jawapan bertulis anda akan dipaparkan pada Bahagian D dalam cetakan Laporan Kerja Makmal &amp; Penilaian.</p>
           </div>`
        : '';

      return `
        <article class="structured-card" data-st-id="${sq.id}">
          <div class="q-meta-row">
            <span class="meta-badge type-sit">Struktur #${idx + 1}</span>
            <span class="meta-badge">${escapeHtml(sq.badge)}</span>
            <span class="meta-badge type-tf">${sq.marks}</span>
            ${saved.checked ? '<span class="meta-badge type-fill">✓ Disimpan</span>' : ''}
          </div>
          <h3>${formatText(sq.question)}</h3>
          <textarea class="structured-textarea" id="st-input-${sq.id}" placeholder="Taip jawapan struktur / poin penting anda di sini (Bahasa Melayu atau Inggeris)...">${escapeHtml(saved.text || '')}</textarea>
          <div class="structured-actions">
            <button class="btn btn-primary btn-sm" data-check-st="${sq.id}">💾 Simpan Jawapan</button>
            <button class="btn btn-ghost btn-sm" data-clear-st="${sq.id}">Padam</button>
          </div>
          ${statusHtml}
        </article>`;
    }).join('') + (Object.values(progress.structured).filter((x) => x.checked).length === STRUCTURED_QUESTIONS.length ? renderCompletionBanner('Semua 6 Soalan Struktur & Esei telah disimpan!') : '');

    bindCompletionBannerBtn(container);

    container.querySelectorAll('[data-check-st]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = btn.dataset.checkSt;
        const txt = document.getElementById(`st-input-${id}`).value.trim();
        if (!txt) {
          showToast('Sila taip jawapan anda terlebih dahulu sebelum menyimpan.', 'error');
          return;
        }
        progress.structured[id] = { text: txt, checked: true };
        saveProgress();
        renderStructuredList();
        showToast('Jawapan struktur berjaya disimpan untuk semakan pensyarah.', 'success');
        checkOverallCompletion();
      });
    });

    container.querySelectorAll('[data-clear-st]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = btn.dataset.clearSt;
        delete progress.structured[id];
        saveProgress();
        renderStructuredList();
      });
    });
  }

  /* ------------------------------------------------------------------------
     VIEW 6: EXAM SIMULATION MODE
     ------------------------------------------------------------------------ */
  function startExam() {
    const count = Number(document.getElementById('examCountSelect').value);
    const mix = document.getElementById('examMixSelect').value;

    const practicePool = PRACTICE_QUESTIONS.filter((q) => q.type !== 'fill').map((q) => ({
      ...q,
      source: 'Soalan Latihan'
    }));
    const sitPool = SITUATIONAL_CASES.map((s) => ({
      ...s,
      type: 'mcq',
      source: 'Soalan Situasi'
    }));

    let pool = [];
    if (mix === 'practice') pool = practicePool;
    else if (mix === 'situational') pool = sitPool;
    else pool = [...sitPool, ...practicePool];

    const selected = shuffleArray(pool).slice(0, Math.min(count, pool.length));
    const minutes = count === 10 ? 8 : count === 20 ? 15 : 25;

    examState = {
      active: true,
      questions: selected,
      answers: {},
      idx: 0,
      secondsLeft: minutes * 60,
      timerId: null
    };

    document.getElementById('examStartScreen').classList.add('hidden');
    document.getElementById('examResultScreen').classList.add('hidden');
    document.getElementById('examActiveScreen').classList.remove('hidden');

    updateExamTimerUI();
    examState.timerId = setInterval(() => {
      examState.secondsLeft -= 1;
      updateExamTimerUI();
      if (examState.secondsLeft <= 0) {
        finishExam();
      }
    }, 1000);

    renderExamQuestion();
  }

  function updateExamTimerUI() {
    const m = Math.floor(Math.max(0, examState.secondsLeft) / 60);
    const s = Math.max(0, examState.secondsLeft) % 60;
    document.getElementById('examTimerDisplay').textContent =
      `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  }

  function renderExamQuestion() {
    const q = examState.questions[examState.idx];
    const topic = getTopicById(q.topic);
    const picked = examState.answers[examState.idx];
    const letters = ['A', 'B', 'C', 'D'];

    document.getElementById('examProgressText').textContent =
      `Soalan ${examState.idx + 1} / ${examState.questions.length}`;
    document.getElementById('examQuestionSource').textContent = q.source;

    const scenarioHtml = q.scenario
      ? `<div class="scenario-box">
           <div class="scenario-header">📌 SENARIO: ${escapeHtml(q.title)}</div>
           <p class="scenario-text">${formatText(q.scenario)}</p>
         </div>`
      : '';

    document.getElementById('examQuestionArea').innerHTML = `
      <div class="question-card">
        <div class="q-meta-row">
          <span class="meta-badge">${escapeHtml(topic.title)}</span>
          <span class="meta-badge">${q.slide}</span>
        </div>
        ${scenarioHtml}
        <h3 class="q-title">${formatText(q.question)}</h3>
        <div class="options-list">
          ${q.options.map((opt, i) => `
            <button class="option-btn ${picked === i ? 'selected' : ''}" data-exam-opt="${i}">
              <span class="option-letter">${q.options.length === 2 ? (i === 0 ? 'B' : 'S') : letters[i]}</span>
              <span>${formatText(opt)}</span>
            </button>`).join('')}
        </div>
      </div>`;

    document.querySelectorAll('[data-exam-opt]').forEach((btn) => {
      btn.addEventListener('click', () => {
        examState.answers[examState.idx] = Number(btn.dataset.examOpt);
        renderExamQuestion();
      });
    });

    const dots = document.getElementById('examDots');
    dots.innerHTML = examState.questions.map((_, i) => {
      let cls = 'q-dot';
      if (i === examState.idx) cls += ' current';
      if (examState.answers[i] !== undefined) cls += ' answered';
      return `<button class="${cls}" data-exam-dot="${i}">${i + 1}</button>`;
    }).join('');

    dots.querySelectorAll('[data-exam-dot]').forEach((b) => {
      b.addEventListener('click', () => {
        examState.idx = Number(b.dataset.examDot);
        renderExamQuestion();
      });
    });

    document.getElementById('examPrevBtn').disabled = examState.idx === 0;
    const nextBtn = document.getElementById('examNextBtn');
    if (examState.idx === examState.questions.length - 1) {
      nextBtn.textContent = 'Hantar Ujian ✓';
    } else {
      nextBtn.textContent = 'Seterusnya →';
    }
  }

  function finishExam() {
    if (examState.timerId) clearInterval(examState.timerId);
    examState.active = false;

    let correctCount = 0;
    let answeredCount = 0;
    examState.questions.forEach((q, i) => {
      const userAns = examState.answers[i];
      if (userAns !== undefined) answeredCount++;
      if (userAns === q.answer) correctCount++;
    });

    const total = examState.questions.length;
    const pct = total ? Math.round((correctCount / total) * 100) : 0;
    const grade = pct >= 85 ? 'Cemerlang (A)' : pct >= 70 ? 'Baik (B)' : pct >= 50 ? 'Lulus (C)' : 'Perlu Ulang Kaji';

    progress.exam = {
      score: correctCount,
      total,
      pct,
      grade,
      timestamp: formatMalayDateTime(new Date())
    };
    saveProgress();

    document.getElementById('examActiveScreen').classList.add('hidden');
    const resEl = document.getElementById('examResultScreen');
    resEl.classList.remove('hidden');
    resEl.innerHTML = `
      <div class="exam-result-card">
        <div class="score-hero" style="border-bottom:none; margin-bottom:0; padding-bottom:0;">
          <div class="exam-badge">KEPUTUSAN SIMULASI UJIAN</div>
          <div class="score-big">${pct}%</div>
          <h3 style="margin:6px 0 4px;">${correctCount} daripada ${total} Betul — ${grade}</h3>
          <p style="color:var(--text-secondary); margin:0 0 18px;">
            Soalan dijawab: ${answeredCount} / ${total}. Keputusan anda telah direkodkan secara automatik ke dalam Laporan Kerja Makmal &amp; Penilaian. (Skema jawapan disembunyikan bagi tujuan penilaian.)
          </p>
          <div style="display:flex; gap:10px; justify-content:center; flex-wrap:wrap;">
            <button class="btn btn-print-blue" id="openReportFromExamBtn">🖨️ Lihat &amp; Cetak Laporan Penilaian</button>
            <button class="btn btn-primary" id="retakeExamBtn">🔄 Ambil Ujian Baharu</button>
            <button class="btn btn-secondary" id="backDashExamBtn">📊 Kembali ke Dashboard</button>
          </div>
        </div>
      </div>`;

    document.getElementById('openReportFromExamBtn').addEventListener('click', () => switchView('report'));
    document.getElementById('retakeExamBtn').addEventListener('click', () => {
      resEl.classList.add('hidden');
      document.getElementById('examStartScreen').classList.remove('hidden');
    });
    document.getElementById('backDashExamBtn').addEventListener('click', () => switchView('dashboard'));
  }

  /* ------------------------------------------------------------------------
     VIEW 7: FLASHCARDS & CHEATSHEETS
     ------------------------------------------------------------------------ */
  function applyFlashcardFilter(doShuffle = false) {
    const val = document.getElementById('flashcardTopicFilter').value;
    let list = FLASHCARDS.filter((f) => val === 'all' || f.topic === val);
    if (doShuffle) list = shuffleArray(list);
    fcFiltered = list;
    fcIdx = 0;
    renderFlashcard();
  }

  function renderFlashcard() {
    const cardEl = document.getElementById('flashcardElement');
    cardEl.classList.remove('flipped');
    if (fcFiltered.length === 0) return;
    if (fcIdx >= fcFiltered.length) fcIdx = 0;
    if (fcIdx < 0) fcIdx = fcFiltered.length - 1;

    const item = fcFiltered[fcIdx];
    const topic = getTopicById(item.topic);
    document.getElementById('flashcardCounter').textContent = `Kad ${fcIdx + 1} / ${fcFiltered.length}`;
    document.getElementById('fcTopicTag').textContent = topic.title;
    document.getElementById('fcQuestionText').innerHTML = formatText(item.q);
    document.getElementById('fcSlideTag').textContent = `Rujukan: ${item.slide}`;
    document.getElementById('fcAnswerText').innerHTML = formatText(item.a).replace(/\n/g, '<br/>');
  }

  function renderCheatsheets() {
    const el = document.getElementById('cheatsheetContainer');
    el.innerHTML = CHEATSHEETS.map((sheet) => `
      <div class="cheat-card">
        <h3>
          <span>${escapeHtml(sheet.title)}</span>
          <span class="slide-tag">${sheet.slides}</span>
        </h3>
        <div class="cheat-table-wrap">
          <table class="cheat-table">
            <thead>
              <tr>${sheet.headers.map((h) => `<th>${escapeHtml(h)}</th>`).join('')}</tr>
            </thead>
            <tbody>
              ${sheet.rows.map((row) => `
                <tr>${row.map((cell, ci) => `<td>${ci === 0 ? `<strong>${escapeHtml(cell)}</strong>` : escapeHtml(cell)}</td>`).join('')}</tr>
              `).join('')}
            </tbody>
          </table>
        </div>
      </div>`).join('');
  }

  /* ------------------------------------------------------------------------
     VIEW 8: FORMAL PRINTABLE REPORT & COMPLETION TRIGGERS
     ------------------------------------------------------------------------ */
  function formatMalayDateTime(date) {
    const d = String(date.getDate()).padStart(2, '0');
    const m = String(date.getMonth() + 1).padStart(2, '0');
    const y = date.getFullYear();
    const h = date.getHours();
    const min = String(date.getMinutes()).padStart(2, '0');
    const sec = String(date.getSeconds()).padStart(2, '0');
    const period = h >= 12 ? 'PTG' : 'PG';
    const h12 = h % 12 === 0 ? 12 : h % 12;
    return `${d}/${m}/${y}, ${h12}:${min}:${sec} ${period}`;
  }

  function renderCompletionBanner(message) {
    return `
      <div class="completion-banner">
        <div>
          <strong>🎉 ${escapeHtml(message)}</strong>
          <p>Rekod markah anda telah dikemas kini. Anda boleh melihat dan mencetak Laporan Kerja Makmal &amp; Penilaian sekarang.</p>
        </div>
        <button class="btn btn-print-blue" data-open-report-banner>🖨️ Lihat &amp; Cetak Laporan</button>
      </div>`;
  }

  function bindCompletionBannerBtn(rootEl) {
    const btn = rootEl.querySelector('[data-open-report-banner]');
    if (btn) {
      btn.addEventListener('click', () => switchView('report'));
    }
  }

  function checkOverallCompletion() {
    const allPracticeDone = Object.keys(progress.practice).length === PRACTICE_QUESTIONS.length;
    const allSitDone = Object.keys(progress.situational).length === SITUATIONAL_CASES.length;
    const allTermDone = Object.values(progress.terminal).filter((x) => x.solved).length === TERMINAL_CHALLENGES.length;
    const allStructDone = Object.values(progress.structured).filter((x) => x.checked).length === STRUCTURED_QUESTIONS.length;

    if (allPracticeDone && allSitDone && allTermDone && allStructDone && !progress.autoReportShown) {
      progress.autoReportShown = true;
      saveProgress();
      showToast('Tahniah! Semua soalan Bab 3 telah lengkap. Membuka pelaporan untuk cetakan...', 'success');
      setTimeout(() => switchView('report'), 900);
    }
  }

  function syncReportProfileFields() {
    const p = progress.profile || {};
    document.getElementById('repStudentName').value = p.name || '';
    document.getElementById('repStudentMatric').value = p.matric || '';
    document.getElementById('repStudentClass').value = p.className || '';
    document.getElementById('repLecturer').value = p.lecturer || 'MOHD AZRULNIZAM MOHD KAMARUDIN';
    applyProfileToPaper();
  }

  function applyProfileToPaper() {
    const p = progress.profile || {};
    const nameEl = document.getElementById('rpValName');
    const matricEl = document.getElementById('rpValMatric');
    const classEl = document.getElementById('rpValClass');
    const lectEl = document.getElementById('rpValLecturer');

    if (p.name && p.name.trim()) {
      nameEl.textContent = p.name.trim();
      nameEl.classList.remove('rp-muted');
      document.getElementById('rpSigStudent').textContent = p.name.trim();
    } else {
      nameEl.textContent = '- Belum diisi -';
      nameEl.classList.add('rp-muted');
      document.getElementById('rpSigStudent').textContent = '_________________________';
    }

    if (p.matric && p.matric.trim()) {
      matricEl.textContent = p.matric.trim();
      matricEl.classList.remove('rp-muted');
    } else {
      matricEl.textContent = '-';
      matricEl.classList.add('rp-muted');
    }

    if (p.className && p.className.trim()) {
      classEl.textContent = p.className.trim();
      classEl.classList.remove('rp-muted');
    } else {
      classEl.textContent = '-';
      classEl.classList.add('rp-muted');
    }

    const lectName = p.lecturer && p.lecturer.trim() ? p.lecturer.trim() : '-';
    lectEl.textContent = lectName;
    document.getElementById('rpSigLecturer').textContent =
      lectName !== '-' ? lectName : '_________________________';
  }

  function renderReport() {
    syncReportProfileFields();
    document.getElementById('rpTimestamp').textContent = `Tarikh Jana: ${formatMalayDateTime(new Date())}`;

    const pEntries = Object.values(progress.practice);
    const pCorrect = pEntries.filter((x) => x.correct).length;
    const pPct = pEntries.length ? Math.round((pCorrect / PRACTICE_QUESTIONS.length) * 100) : 0;

    const sEntries = Object.values(progress.situational);
    const sCorrect = sEntries.filter((x) => x.correct).length;
    const sPct = sEntries.length ? Math.round((sCorrect / SITUATIONAL_CASES.length) * 100) : 0;

    const tSolved = Object.values(progress.terminal).filter((x) => x.solved).length;

    const stCheckedEntries = Object.values(progress.structured).filter((x) => x.checked);

    const totalAutoItems =
      PRACTICE_QUESTIONS.length +
      SITUATIONAL_CASES.length +
      TERMINAL_CHALLENGES.length;
    const totalAutoCorrect = pCorrect + sCorrect + tSolved;
    const overallPct = totalAutoItems ? Math.round((totalAutoCorrect / totalAutoItems) * 100) : 0;

    const examSummary = progress.exam
      ? `<strong>${progress.exam.score} / ${progress.exam.total}</strong> (${progress.exam.pct}% — ${escapeHtml(progress.exam.grade)})`
      : '<strong>Belum diambil</strong>';

    document.getElementById('rpSummaryBody').innerHTML = `
      <tr>
        <td>Soalan Latihan Bab 3 (Objektif, Benar/Salah &amp; Isi Tempat Kosong)</td>
        <td><strong>${pEntries.length} / ${PRACTICE_QUESTIONS.length}</strong> dijawab &nbsp;(Skor: ${pCorrect}/${PRACTICE_QUESTIONS.length} • ${pPct}%)</td>
      </tr>
      <tr>
        <td>Soalan Situasi &amp; Kajian Kes (KBAT — CLO 2 &amp; CLO 3)</td>
        <td><strong>${sEntries.length} / ${SITUATIONAL_CASES.length}</strong> dijawab &nbsp;(Skor: ${sCorrect}/${SITUATIONAL_CASES.length} • ${sPct}%)</td>
      </tr>
      <tr>
        <td>Makmal Praktikal Interaktif CLI (Amali CLO 2)</td>
        <td><strong>${tSolved} / ${TERMINAL_CHALLENGES.length}</strong> tugasan lulus</td>
      </tr>
      <tr>
        <td>Soalan Struktur &amp; Esei (Slaid 11, 23, 47 + Situasi)</td>
        <td><strong>${stCheckedEntries.length} / ${STRUCTURED_QUESTIONS.length}</strong> dijawab &nbsp;(Semakan pensyarah)</td>
      </tr>
      <tr>
        <td>Simulasi Kuiz Penilaian Bab 3</td>
        <td>${examSummary}</td>
      </tr>
      <tr>
        <td><strong>Peratus Pencapaian Penilaian Automatik (Latihan + Situasi + CLI)</strong></td>
        <td><strong>${overallPct}%</strong> (${totalAutoCorrect} / ${totalAutoItems})</td>
      </tr>`;

    document.getElementById('rpTopicsBody').innerHTML = TOPICS.map((t, i) => {
      const pList = PRACTICE_QUESTIONS.filter((q) => q.topic === t.id);
      const pAns = pList.filter((q) => progress.practice[q.id]);
      const pOk = pAns.filter((q) => progress.practice[q.id].correct).length;

      const sList = SITUATIONAL_CASES.filter((s) => s.topic === t.id);
      const sAns = sList.filter((s) => progress.situational[s.id]);
      const sOk = sAns.filter((s) => progress.situational[s.id].correct).length;

      const totalT = pList.length + sList.length;
      const doneT = pAns.length + sAns.length;

      let statusHtml = '<span class="rp-status-pending">BELUM</span>';
      if (doneT === totalT && totalT > 0) statusHtml = '<span class="rp-status-pass">SELESAI</span>';
      else if (doneT > 0) statusHtml = '<span class="rp-status-partial">SEBAHAGIAN</span>';

      const proof = doneT === 0
        ? '-'
        : `Latihan: ${pOk}/${pList.length} betul (${pAns.length} dijawab) • Situasi: ${sOk}/${sList.length} betul (${sAns.length} dijawab)`;

      return `
        <tr>
          <td class="rp-code-cell">3.${i + 1}</td>
          <td>${escapeHtml(t.title)} <span style="color:#64748b;font-size:11.5px;">(${t.clo} • ${t.slides})</span></td>
          <td>${statusHtml}</td>
          <td>${proof}</td>
        </tr>`;
    }).join('');

    document.getElementById('rpTerminalBody').innerHTML = TERMINAL_CHALLENGES.map((m, i) => {
      const rec = progress.terminal[m.id];
      const solved = rec && rec.solved;
      return `
        <tr>
          <td class="rp-code-cell">CLI-${String(i + 1).padStart(2, '0')}</td>
          <td>${escapeHtml(m.title)} <span style="color:#64748b;font-size:11.5px;">(${m.slide})</span></td>
          <td>${solved ? '<span class="rp-status-pass">LULUS</span>' : '<span class="rp-status-pending">BELUM</span>'}</td>
          <td>${solved ? `<span class="rp-cmd-proof">$ ${escapeHtml(rec.lastCmd)}</span>` : '-'}</td>
        </tr>`;
    }).join('');

    document.getElementById('rpStructuredBody').innerHTML = STRUCTURED_QUESTIONS.map((sq, i) => {
      const rec = progress.structured[sq.id];
      const saved = rec && rec.checked && rec.text;
      const answerFormatted = saved
        ? escapeHtml(rec.text).replace(/\n/g, '<br/>')
        : '-';

      return `
        <tr>
          <td class="rp-code-cell">STR-0${i + 1}</td>
          <td><strong>${escapeHtml(sq.badge)}</strong><br/><span style="color:#475569;font-size:12px;">${escapeHtml(sq.question)}</span></td>
          <td>${saved ? '<span class="rp-status-pass">DIJAWAB</span>' : '<span class="rp-status-pending">BELUM</span>'}</td>
          <td style="white-space:pre-wrap;">${answerFormatted}</td>
        </tr>`;
    }).join('');
  }

  /* ------------------------------------------------------------------------
     Event Bindings & Initialization
     ------------------------------------------------------------------------ */
  function bindEvents() {
    // Sidebar nav
    document.querySelectorAll('.nav-item').forEach((btn) => {
      btn.addEventListener('click', () => switchView(btn.dataset.view));
    });

    // Quick goto buttons
    document.querySelectorAll('[data-goto]').forEach((btn) => {
      btn.addEventListener('click', () => switchView(btn.dataset.goto));
    });

    // Mobile sidebar
    document.getElementById('openSidebarBtn').addEventListener('click', openMobileSidebar);
    document.getElementById('closeSidebarBtn').addEventListener('click', closeMobileSidebar);
    document.getElementById('sidebarBackdrop').addEventListener('click', closeMobileSidebar);

    // Theme & reset
    document.getElementById('themeToggleBtn').addEventListener('click', () => {
      const current = document.documentElement.getAttribute('data-theme');
      applyTheme(current === 'dark' ? 'light' : 'dark');
    });

    document.getElementById('resetProgressBtn').addEventListener('click', () => {
      if (confirm('Adakah anda pasti mahu memadam semua rekod kemajuan latihan anda?')) {
        progress = defaultProgress();
        termHistoryLogs = {};
        saveProgress();
        renderDashboard();
        renderPracticeQuestion();
        renderSituationalQuestion();
        renderTerminalLab();
        renderStructuredList();
        renderReport();
        showToast('Semua kemajuan telah diset semula.', 'info');
      }
    });

    // Practice filters & nav
    ['practiceTopicFilter', 'practiceTypeFilter', 'practiceStatusFilter'].forEach((id) => {
      document.getElementById(id).addEventListener('change', () => applyPracticeFilters(false));
    });
    document.getElementById('shufflePracticeBtn').addEventListener('click', () => {
      applyPracticeFilters(true);
      showToast('Soalan latihan dikocok secara rawak!');
    });
    document.getElementById('prevPracticeBtn').addEventListener('click', () => {
      if (practiceIdx > 0) { practiceIdx--; renderPracticeQuestion(); }
    });
    document.getElementById('nextPracticeBtn').addEventListener('click', () => {
      if (practiceIdx < practiceFiltered.length - 1) { practiceIdx++; renderPracticeQuestion(); }
    });

    // Situational filters & nav
    ['sitTopicFilter', 'sitDifficultyFilter', 'sitStatusFilter'].forEach((id) => {
      document.getElementById(id).addEventListener('change', applySitFilters);
    });
    document.getElementById('prevSitBtn').addEventListener('click', () => {
      if (sitIdx > 0) { sitIdx--; renderSituationalQuestion(); }
    });
    document.getElementById('nextSitBtn').addEventListener('click', () => {
      if (sitIdx < sitFiltered.length - 1) { sitIdx++; renderSituationalQuestion(); }
    });

    // Terminal lab
    document.getElementById('termForm').addEventListener('submit', handleTerminalSubmit);
    document.getElementById('clearTermBtn').addEventListener('click', () => {
      const m = TERMINAL_CHALLENGES[termIdx];
      termHistoryLogs[m.id] = [];
      renderTermOutput(m.id);
    });
    document.getElementById('termHintBtn').addEventListener('click', () => {
      const m = TERMINAL_CHALLENGES[termIdx];
      const box = document.getElementById('termHintBox');
      box.innerHTML = `<strong>💡 Petunjuk:</strong> ${formatText(m.hint)}`;
      box.classList.remove('hidden');
    });
    document.getElementById('prevTermBtn').addEventListener('click', () => {
      if (termIdx > 0) {
        termIdx--;
        document.getElementById('termHintBox').classList.add('hidden');
        renderTerminalLab();
      }
    });
    document.getElementById('nextTermBtn').addEventListener('click', () => {
      if (termIdx < TERMINAL_CHALLENGES.length - 1) {
        termIdx++;
        document.getElementById('termHintBox').classList.add('hidden');
        renderTerminalLab();
      }
    });

    // Exam controls
    document.getElementById('startExamBtn').addEventListener('click', startExam);
    document.getElementById('finishExamEarlyBtn').addEventListener('click', () => {
      if (confirm('Hantar dan tamatkan simulasi ujian sekarang?')) finishExam();
    });
    document.getElementById('examPrevBtn').addEventListener('click', () => {
      if (examState.idx > 0) { examState.idx--; renderExamQuestion(); }
    });
    document.getElementById('examNextBtn').addEventListener('click', () => {
      if (examState.idx < examState.questions.length - 1) {
        examState.idx++;
        renderExamQuestion();
      } else {
        if (confirm('Anda di soalan terakhir. Hantar jawapan ujian sekarang?')) finishExam();
      }
    });

    // Notes tabs & flashcards
    document.querySelectorAll('[data-notetab]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const tab = btn.dataset.notetab;
        document.querySelectorAll('[data-notetab]').forEach((b) => b.classList.toggle('active', b === btn));
        document.querySelectorAll('.notetab-pane').forEach((p) => p.classList.toggle('active', p.id === `notetab-${tab}`));
      });
    });

    document.getElementById('flashcardTopicFilter').addEventListener('change', () => applyFlashcardFilter(false));
    document.getElementById('shuffleFlashcardsBtn').addEventListener('click', () => applyFlashcardFilter(true));

    const fcEl = document.getElementById('flashcardElement');
    fcEl.addEventListener('click', () => fcEl.classList.toggle('flipped'));
    fcEl.addEventListener('keydown', (e) => {
      if (e.code === 'Space' || e.code === 'Enter') {
        e.preventDefault();
        fcEl.classList.toggle('flipped');
      }
    });
    document.getElementById('flipFcBtn').addEventListener('click', () => fcEl.classList.toggle('flipped'));
    document.getElementById('prevFcBtn').addEventListener('click', () => { fcIdx--; renderFlashcard(); });
    document.getElementById('nextFcBtn').addEventListener('click', () => { fcIdx++; renderFlashcard(); });

    // Report profile live sync & Print
    const profileMap = [
      ['repStudentName', 'name'],
      ['repStudentMatric', 'matric'],
      ['repStudentClass', 'className'],
      ['repLecturer', 'lecturer']
    ];
    profileMap.forEach(([elId, key]) => {
      document.getElementById(elId).addEventListener('input', (e) => {
        progress.profile[key] = e.target.value;
        saveProgress();
        applyProfileToPaper();
      });
    });

    document.getElementById('refreshReportTimeBtn').addEventListener('click', () => {
      document.getElementById('rpTimestamp').textContent = `Tarikh Jana: ${formatMalayDateTime(new Date())}`;
      showToast('Tarikh & masa laporan dikemas kini.');
    });

    document.getElementById('printReportBtn').addEventListener('click', () => {
      document.getElementById('rpTimestamp').textContent = `Tarikh Jana: ${formatMalayDateTime(new Date())}`;
      window.print();
    });
  }

  function init() {
    initTheme();
    populateTopicSelects();
    renderCheatsheets();
    bindEvents();
    renderDashboard();
    renderPracticeQuestion();
    renderSituationalQuestion();
    renderTerminalLab();
    renderStructuredList();
    renderFlashcard();
    renderReport();
  }

  document.addEventListener('DOMContentLoaded', init);
})();
