/* ==========================================
   AI Quest - Main Application Logic
   ========================================== */

const App = (() => {
  // ---- State ----
  let state = {
    name: "",
    xp: 0,
    level: 1,
    completedLessons: [],
    quizScores: {},
    perfectQuizzes: 0,
    unlockedAchievements: [],
    currentStreak: 0,
    lastActiveDate: null,
  };

  // ---- XP / Level Config ----
  const XP_PER_LEVEL = 250;
  const QUIZ_BONUS_PER_CORRECT = 15;

  function xpForLevel(level) {
    return level * XP_PER_LEVEL;
  }

  function calculateLevel(xp) {
    let level = 1;
    let remaining = xp;
    while (remaining >= xpForLevel(level)) {
      remaining -= xpForLevel(level);
      level++;
    }
    return { level, xpInLevel: remaining, xpNeeded: xpForLevel(level) };
  }

  // ---- Persistence ----
  function save() {
    localStorage.setItem("aiquest_state", JSON.stringify(state));
  }

  function load() {
    const saved = localStorage.getItem("aiquest_state");
    if (saved) {
      state = { ...state, ...JSON.parse(saved) };
      return true;
    }
    return false;
  }

  // ---- Streak Logic ----
  function updateStreak() {
    const today = new Date().toDateString();
    if (state.lastActiveDate === today) return;

    const yesterday = new Date();
    yesterday.setDate(yesterday.getDate() - 1);

    if (state.lastActiveDate === yesterday.toDateString()) {
      state.currentStreak++;
    } else if (state.lastActiveDate !== today) {
      state.currentStreak = 1;
    }
    state.lastActiveDate = today;
    save();
  }

  // ---- Icon Helpers ----
  const ICONS = {
    brain: `<svg viewBox="0 0 24 24" width="24" height="24"><path d="M12 2a7 7 0 00-7 7c0 2.5 1.5 4.5 3 6v3h8v-3c1.5-1.5 3-3.5 3-6a7 7 0 00-7-7zm-2 18h4m-3 2h2" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>`,
    chart: `<svg viewBox="0 0 24 24" width="24" height="24"><path d="M3 3v18h18M7 16l4-4 4 4 5-5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
    layers: `<svg viewBox="0 0 24 24" width="24" height="24"><path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
    rocket: `<svg viewBox="0 0 24 24" width="24" height="24"><path d="M12 2c-4 4-4 8-4 8l4 6 4-6s0-4-4-8zm-4 16l-2 2m10-2l2 2m-8-4h4" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
    star: "&#11088;",
    trophy: "&#127942;",
    fire: "&#128293;",
    book: "&#128218;",
    building: "&#127959;",
    gem: "&#128142;",
    graduation: "&#127891;",
    lock: `<svg viewBox="0 0 24 24" width="14" height="14"><path d="M12 2a5 5 0 00-5 5v3H6a1 1 0 00-1 1v8a1 1 0 001 1h12a1 1 0 001-1v-8a1 1 0 00-1-1h-1V7a5 5 0 00-5-5zm-3 8V7a3 3 0 016 0v3H9z" fill="currentColor"/></svg>`,
    check: `<svg viewBox="0 0 24 24" width="18" height="18"><path d="M20 6L9 17l-5-5" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
  };

  function getAchievementIcon(icon) {
    return ICONS[icon] || icon;
  }

  // ---- Navigation ----
  let currentView = "dashboard";
  let currentPathId = null;
  let currentLessonId = null;
  let quizState = null;

  function showView(viewId) {
    document.querySelectorAll(".view").forEach((v) => v.classList.remove("active"));
    const view = document.getElementById(`view-${viewId}`);
    if (view) {
      view.classList.add("active");
      currentView = viewId;
    }

    // Update bottom nav
    document.querySelectorAll(".bottom-nav-btn").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.view === viewId);
    });
  }

  // ---- Render Dashboard ----
  function renderDashboard() {
    const { level } = calculateLevel(state.xp);
    document.getElementById("player-name").textContent = state.name || "Learner";

    const greetings = [
      "Continue your AI learning journey",
      "Ready to level up your AI knowledge?",
      "Let's learn something new today!",
      "Your AI adventure continues",
    ];
    document.getElementById("dashboard-subtitle").textContent =
      greetings[Math.floor(Math.random() * greetings.length)];

    document.getElementById("stat-lessons").textContent = state.completedLessons.length;
    document.getElementById("stat-quizzes").textContent = state.perfectQuizzes;
    document.getElementById("stat-streak").textContent = state.currentStreak;
    document.getElementById("stat-achievements").textContent = state.unlockedAchievements.length;

    // Render paths
    const container = document.getElementById("paths-container");
    container.innerHTML = "";

    LEARNING_PATHS.forEach((path) => {
      const completedInPath = path.lessons.filter((l) =>
        state.completedLessons.includes(l.id)
      ).length;
      const total = path.lessons.length;
      const progress = total > 0 ? (completedInPath / total) * 100 : 0;
      const locked = level < path.requiredLevel;

      const card = document.createElement("div");
      card.className = `path-card${locked ? " locked" : ""}`;
      card.innerHTML = `
        <div class="path-card-header">
          <div class="path-icon" style="background: ${path.color}22; color: ${path.color}">
            ${ICONS[path.icon] || ""}
          </div>
          <div class="path-card-info">
            <h3>${path.title}</h3>
            <p>${path.description}</p>
          </div>
        </div>
        <div class="path-card-footer">
          <div class="progress-bar">
            <div class="progress-fill" style="width: ${progress}%; background: ${path.color}"></div>
          </div>
          <span class="progress-text">${completedInPath}/${total}</span>
        </div>
        ${locked ? `<div class="lock-overlay">${ICONS.lock} Level ${path.requiredLevel}</div>` : ""}
      `;

      if (!locked) {
        card.addEventListener("click", () => openPath(path.id));
      }

      container.appendChild(card);
    });

    // Recent achievements
    renderRecentAchievements();
  }

  function renderRecentAchievements() {
    const container = document.getElementById("recent-achievements");
    container.innerHTML = "";

    const recent = state.unlockedAchievements.slice(-4);
    if (recent.length === 0) {
      container.innerHTML = `<p style="color: var(--text-dim); font-size: 0.9rem;">Complete lessons to earn achievements!</p>`;
      return;
    }

    recent.forEach((achId) => {
      const ach = ACHIEVEMENTS.find((a) => a.id === achId);
      if (!ach) return;
      const card = document.createElement("div");
      card.className = "achievement-card unlocked";
      card.innerHTML = `
        <div class="achievement-icon">${getAchievementIcon(ach.icon)}</div>
        <div class="achievement-info">
          <h3>${ach.title}</h3>
          <p>${ach.description}</p>
        </div>
      `;
      container.appendChild(card);
    });
  }

  // ---- Path View ----
  function openPath(pathId) {
    currentPathId = pathId;
    const path = LEARNING_PATHS.find((p) => p.id === pathId);
    if (!path) return;

    document.getElementById("path-title").textContent = path.title;
    document.getElementById("path-description").textContent = path.description;

    const completedInPath = path.lessons.filter((l) =>
      state.completedLessons.includes(l.id)
    ).length;
    const total = path.lessons.length;
    const progress = total > 0 ? (completedInPath / total) * 100 : 0;

    document.getElementById("path-progress-fill").style.width = `${progress}%`;
    document.getElementById("path-progress-fill").style.background = path.color;
    document.getElementById("path-progress-text").textContent = `${completedInPath}/${total} completed`;

    const list = document.getElementById("lessons-list");
    list.innerHTML = "";

    path.lessons.forEach((lesson, i) => {
      const completed = state.completedLessons.includes(lesson.id);
      const card = document.createElement("div");
      card.className = `lesson-card${completed ? " completed" : ""}`;
      card.innerHTML = `
        <div class="lesson-number">${completed ? ICONS.check : i + 1}</div>
        <div class="lesson-info">
          <h3>${lesson.title}</h3>
          <div class="lesson-meta">${completed ? "Completed" : `${lesson.quiz.length} questions`}</div>
        </div>
        <div class="lesson-xp-badge">${completed ? "Done" : `+${lesson.xp} XP`}</div>
      `;
      card.addEventListener("click", () => openLesson(pathId, lesson.id));
      list.appendChild(card);
    });

    showView("path");
  }

  // ---- Lesson View ----
  function openLesson(pathId, lessonId) {
    currentPathId = pathId;
    currentLessonId = lessonId;

    const path = LEARNING_PATHS.find((p) => p.id === pathId);
    const lesson = path?.lessons.find((l) => l.id === lessonId);
    if (!lesson) return;

    document.getElementById("lesson-content").innerHTML = lesson.content;
    showView("lesson");
    window.scrollTo(0, 0);
  }

  // ---- Quiz ----
  function startQuiz() {
    const path = LEARNING_PATHS.find((p) => p.id === currentPathId);
    const lesson = path?.lessons.find((l) => l.id === currentLessonId);
    if (!lesson) return;

    quizState = {
      questions: lesson.quiz,
      currentIndex: 0,
      correct: 0,
      answered: false,
      lessonId: lesson.id,
      lessonXp: lesson.xp,
    };

    document.getElementById("quiz-title").textContent = lesson.title;
    renderQuizQuestion();
    showView("quiz");
    window.scrollTo(0, 0);
  }

  function renderQuizQuestion() {
    const q = quizState.questions[quizState.currentIndex];
    const total = quizState.questions.length;
    const current = quizState.currentIndex + 1;

    document.getElementById("quiz-current").textContent = current;
    document.getElementById("quiz-total").textContent = total;
    document.getElementById("quiz-progress-fill").style.width = `${(current / total) * 100}%`;

    document.getElementById("quiz-question").textContent = q.question;

    const optionsContainer = document.getElementById("quiz-options");
    optionsContainer.innerHTML = "";

    q.options.forEach((option, i) => {
      const btn = document.createElement("button");
      btn.className = "quiz-option";
      btn.textContent = option;
      btn.addEventListener("click", () => selectAnswer(i));
      optionsContainer.appendChild(btn);
    });

    document.getElementById("quiz-feedback").classList.add("hidden");
    document.getElementById("btn-next-question").classList.add("hidden");
    quizState.answered = false;
  }

  function selectAnswer(index) {
    if (quizState.answered) return;
    quizState.answered = true;

    const q = quizState.questions[quizState.currentIndex];
    const isCorrect = index === q.correct;
    if (isCorrect) quizState.correct++;

    const options = document.querySelectorAll(".quiz-option");
    options.forEach((btn, i) => {
      btn.disabled = true;
      if (i === q.correct) btn.classList.add("correct");
      if (i === index && !isCorrect) btn.classList.add("incorrect");
    });

    const feedback = document.getElementById("quiz-feedback");
    feedback.classList.remove("hidden", "correct", "incorrect");
    feedback.classList.add(isCorrect ? "correct" : "incorrect");
    feedback.textContent = isCorrect
      ? `Correct! ${q.explanation}`
      : `Not quite. ${q.explanation}`;

    const nextBtn = document.getElementById("btn-next-question");
    nextBtn.classList.remove("hidden");
    nextBtn.textContent =
      quizState.currentIndex < quizState.questions.length - 1
        ? "Next Question"
        : "See Results";
  }

  function nextQuestion() {
    if (quizState.currentIndex < quizState.questions.length - 1) {
      quizState.currentIndex++;
      renderQuizQuestion();
      window.scrollTo(0, 0);
    } else {
      finishQuiz();
    }
  }

  function finishQuiz() {
    const total = quizState.questions.length;
    const correct = quizState.correct;
    const perfect = correct === total;
    const scorePercent = Math.round((correct / total) * 100);

    // Calculate XP
    const isFirstCompletion = !state.completedLessons.includes(quizState.lessonId);
    let xpEarned = 0;

    if (isFirstCompletion) {
      xpEarned += quizState.lessonXp;
      state.completedLessons.push(quizState.lessonId);
    }
    xpEarned += correct * QUIZ_BONUS_PER_CORRECT;

    if (perfect) {
      if (!state.quizScores[quizState.lessonId] || state.quizScores[quizState.lessonId] < 100) {
        state.perfectQuizzes++;
      }
    }
    state.quizScores[quizState.lessonId] = Math.max(
      state.quizScores[quizState.lessonId] || 0,
      scorePercent
    );

    const oldLevel = calculateLevel(state.xp).level;
    state.xp += xpEarned;
    const newLevelInfo = calculateLevel(state.xp);

    // Check achievements
    const newAchievements = checkAchievements();

    save();
    updateTopBar();

    // Render results
    const resultsIcon = document.getElementById("results-icon");
    const resultsTitle = document.getElementById("results-title");
    const resultsSub = document.getElementById("results-subtitle");

    if (perfect) {
      resultsIcon.innerHTML = "&#127942;";
      resultsTitle.textContent = "Perfect Score!";
      resultsSub.textContent = "You aced it! Outstanding work!";
    } else if (scorePercent >= 66) {
      resultsIcon.innerHTML = "&#11088;";
      resultsTitle.textContent = "Great Job!";
      resultsSub.textContent = "You're making excellent progress!";
    } else {
      resultsIcon.innerHTML = "&#128170;";
      resultsTitle.textContent = "Keep Learning!";
      resultsSub.textContent = "Review the lesson and try again to improve your score.";
    }

    document.getElementById("results-score").textContent = `${correct}/${total}`;
    document.getElementById("results-xp").textContent = `+${xpEarned}`;

    // Show new achievements
    const achContainer = document.getElementById("results-achievements");
    achContainer.innerHTML = "";
    newAchievements.forEach((ach) => {
      const item = document.createElement("div");
      item.className = "results-achievement-item";
      item.innerHTML = `${getAchievementIcon(ach.icon)} ${ach.title}`;
      achContainer.appendChild(item);
    });

    showView("results");

    // Level up?
    if (newLevelInfo.level > oldLevel) {
      setTimeout(() => showLevelUp(newLevelInfo.level), 500);
    }
  }

  // ---- Achievements ----
  function getStats() {
    const pathsCompleted = LEARNING_PATHS.filter((path) => {
      return path.lessons.every((l) => state.completedLessons.includes(l.id));
    }).map((p) => p.id);

    return {
      lessonsCompleted: state.completedLessons.length,
      perfectQuizzes: state.perfectQuizzes,
      currentStreak: state.currentStreak,
      level: calculateLevel(state.xp).level,
      pathsCompleted,
    };
  }

  function checkAchievements() {
    const stats = getStats();
    const newlyUnlocked = [];

    ACHIEVEMENTS.forEach((ach) => {
      if (!state.unlockedAchievements.includes(ach.id) && ach.condition(stats)) {
        state.unlockedAchievements.push(ach.id);
        newlyUnlocked.push(ach);
      }
    });

    if (newlyUnlocked.length > 0) {
      save();
      newlyUnlocked.forEach((ach) => {
        showToast(`${getAchievementIcon(ach.icon)} Achievement: ${ach.title}`);
      });
    }

    return newlyUnlocked;
  }

  function renderAllAchievements() {
    const container = document.getElementById("all-achievements");
    container.innerHTML = "";

    ACHIEVEMENTS.forEach((ach) => {
      const unlocked = state.unlockedAchievements.includes(ach.id);
      const card = document.createElement("div");
      card.className = `achievement-card ${unlocked ? "unlocked" : "locked"}`;
      card.innerHTML = `
        <div class="achievement-icon">${getAchievementIcon(ach.icon)}</div>
        <div class="achievement-info">
          <h3>${ach.title}</h3>
          <p>${ach.description}</p>
        </div>
      `;
      container.appendChild(card);
    });
  }

  // ---- Top Bar ----
  function updateTopBar() {
    const info = calculateLevel(state.xp);
    document.getElementById("total-xp").textContent = state.xp;
    document.getElementById("player-level").textContent = info.level;
    document.getElementById("streak-count").textContent = state.currentStreak;

    const pct = (info.xpInLevel / info.xpNeeded) * 100;
    document.getElementById("xp-bar-fill").style.width = `${pct}%`;
    document.getElementById("xp-bar-text").textContent = `${info.xpInLevel} / ${info.xpNeeded} XP to next level`;
  }

  // ---- Toast ----
  function showToast(message) {
    const toast = document.getElementById("toast");
    document.getElementById("toast-message").innerHTML = message;
    toast.classList.remove("hidden");
    // force reflow
    void toast.offsetWidth;
    toast.classList.add("show");

    setTimeout(() => {
      toast.classList.remove("show");
      setTimeout(() => toast.classList.add("hidden"), 300);
    }, 3000);
  }

  // ---- Level Up Modal ----
  function showLevelUp(level) {
    document.getElementById("level-up-number").textContent = level;

    const messages = {
      2: "Machine Learning paths are now unlocked!",
      3: "Deep Learning paths are now unlocked!",
      4: "Modern AI paths are now unlocked!",
    };
    document.getElementById("level-up-message").textContent =
      messages[level] || "Keep going to unlock more content!";

    document.getElementById("level-up-modal").classList.remove("hidden");
  }

  // ---- XP Pop Animation ----
  function showXpPop(amount) {
    const pop = document.createElement("div");
    pop.className = "xp-pop";
    pop.textContent = `+${amount} XP`;
    pop.style.left = "50%";
    pop.style.top = "50%";
    document.body.appendChild(pop);
    setTimeout(() => pop.remove(), 1500);
  }

  // ---- Init ----
  function init() {
    const hasData = load();

    // Event listeners
    document.querySelectorAll(".bottom-nav-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const view = btn.dataset.view;
        if (view === "achievements") renderAllAchievements();
        if (view === "dashboard") renderDashboard();
        showView(view);
      });
    });

    document.getElementById("btn-back-dashboard").addEventListener("click", () => {
      renderDashboard();
      showView("dashboard");
    });

    document.getElementById("btn-back-path").addEventListener("click", () => {
      if (currentPathId) openPath(currentPathId);
      else {
        renderDashboard();
        showView("dashboard");
      }
    });

    document.getElementById("btn-start-quiz").addEventListener("click", startQuiz);
    document.getElementById("btn-next-question").addEventListener("click", nextQuestion);

    document.getElementById("btn-results-continue").addEventListener("click", () => {
      if (currentPathId) openPath(currentPathId);
      else {
        renderDashboard();
        showView("dashboard");
      }
    });

    document.getElementById("btn-level-up-close").addEventListener("click", () => {
      document.getElementById("level-up-modal").classList.add("hidden");
    });

    document.getElementById("btn-start-journey").addEventListener("click", () => {
      const name = document.getElementById("input-name").value.trim();
      state.name = name || "Learner";
      state.lastActiveDate = new Date().toDateString();
      state.currentStreak = 1;
      save();
      document.getElementById("name-modal").classList.add("hidden");
      updateTopBar();
      renderDashboard();
    });

    document.getElementById("input-name").addEventListener("keydown", (e) => {
      if (e.key === "Enter") document.getElementById("btn-start-journey").click();
    });

    document.getElementById("nav-home").addEventListener("click", () => {
      renderDashboard();
      showView("dashboard");
    });

    // Show name modal or dashboard
    if (!hasData) {
      document.getElementById("name-modal").classList.remove("hidden");
    } else {
      updateStreak();
    }

    updateTopBar();
    renderDashboard();
  }

  return { init };
})();

document.addEventListener("DOMContentLoaded", App.init);
