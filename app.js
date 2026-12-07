/**
 * FitLife – Fitness & Wellness Main Application Controller
 */
(function () {
  "use strict";

  const { Data, Storage, Illustrations, Charts } = window.FitLife;

  let state = Storage.load();
  let activeSection = "home";
  let libraryCategory = "All";
  let libraryDifficulty = "All";
  let librarySearch = "";
  let currentModalExerciseId = null;
  let timerInterval = null;
  let timerRemaining = 30;
  let timerRunning = false;
  let editingDayIndex = null;

  // Helpers
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function showToast(message) {
    const container = $("#toastContainer");
    if (!container) return;
    const el = document.createElement("div");
    el.className = "toast";
    el.textContent = message;
    container.appendChild(el);
    setTimeout(() => {
      el.remove();
    }, 3000);
  }

  function getTodayWeekdayName() {
    return new Date().toLocaleDateString("en-US", { weekday: "long" });
  }

  function ensureTodayHabitRecord() {
    const key = Storage.todayKey();
    if (!state.habitsByDate[key]) {
      state.habitsByDate[key] = {
        physical_activity: false,
        balanced_meals: false,
        drinking_water: false,
        good_sleep: false,
        relaxation_recovery: false,
        waterGlasses: 0
      };
    }
    if (!state.checklistCheckedByDate[key]) {
      state.checklistCheckedByDate[key] = {};
    }
    return key;
  }

  function persist() {
    Storage.save(state);
  }

  // Theme
  function applyTheme() {
    document.documentElement.setAttribute("data-theme", state.theme === "dark" ? "dark" : "light");
    const themeBtn = $("#themeToggleBtn");
    if (themeBtn) {
      const isDark = state.theme === "dark";
      themeBtn.setAttribute("aria-label", isDark ? "Switch to light mode" : "Switch to dark mode");
      themeBtn.setAttribute("title", isDark ? "Switch to light mode" : "Switch to dark mode");
      themeBtn.textContent = isDark ? "☀️" : "🌙";
    }
  }

  function toggleTheme() {
    state.theme = state.theme === "dark" ? "light" : "dark";
    persist();
    applyTheme();
    showToast(state.theme === "dark" ? "Dark lavender mode enabled" : "Light pastel mode enabled");
  }

  // Navigation
  function navigateTo(sectionId, options = {}) {
    const targetSection = $(`#section-${sectionId}`);
    if (!targetSection) sectionId = "home";
    activeSection = sectionId;

    $$(".app-section").forEach((sec) => {
      sec.classList.toggle("active", sec.id === `section-${sectionId}`);
    });

    $$("[data-nav]").forEach((btn) => {
      const isCurrent = btn.getAttribute("data-nav") === sectionId;
      btn.classList.toggle("active", isCurrent);
      btn.setAttribute("aria-current", isCurrent ? "page" : "false");
    });

    if (options.category) {
      libraryCategory = options.category;
    }

    closeMobileMenu();
    renderSection(sectionId);
    window.scrollTo({ top: 0, behavior: "smooth" });

    if (window.location.hash !== `#${sectionId}`) {
      history.replaceState(null, "", `#${sectionId}`);
    }
  }

  function openMobileMenu() {
    const drawer = $("#mobileNavDrawer");
    const btn = $("#mobileMenuBtn");
    if (drawer) drawer.classList.add("open");
    if (btn) btn.setAttribute("aria-expanded", "true");
  }

  function closeMobileMenu() {
    const drawer = $("#mobileNavDrawer");
    const btn = $("#mobileMenuBtn");
    if (drawer) drawer.classList.remove("open");
    if (btn) btn.setAttribute("aria-expanded", "false");
  }

  // Badges Computation
  function getUnlockedBadges() {
    const today = Storage.todayKey();
    const todayHabits = state.habitsByDate[today] || {};
    const habitDoneCount = Data.HABIT_DEFINITIONS.filter((h) => Boolean(todayHabits[h.id])).length;
    const weekCompletedDays = state.weeklyPlan.filter((d) => d.completed).length;

    const unlocked = new Set();
    if (state.workoutHistory.length >= 1) unlocked.add("first-workout");
    if (habitDoneCount >= 4) unlocked.add("habit-starter");
    if ((todayHabits.waterGlasses || 0) >= 8) unlocked.add("hydration-hero");
    if (state.mealPlan.length >= 3) unlocked.add("meal-planner");
    if (state.favorites.length >= 3) unlocked.add("fav-collector");
    if (weekCompletedDays >= 3) unlocked.add("week-builder");
    if (state.progressNotes.length >= 1) unlocked.add("note-keeper");
    if (state.workoutHistory.length >= 5) unlocked.add("all-rounder");
    return unlocked;
  }

  // Auth UI Helpers
  function getInitials(name) {
    const parts = String(name || "FL").trim().split(/\s+/);
    if (parts.length >= 2) return (parts[0][0] + parts[1][0]).toUpperCase();
    return parts[0].slice(0, 2).toUpperCase();
  }

  function renderAuthHeader() {
    const { user } = Storage.getSession();
    const headerArea = $("#headerAuthArea");
    const mobileItem = $("#mobileAuthPanelItem");

    if (user) {
      const firstName = user.name.split(/\s+/)[0];
      const initials = getInitials(user.name);
      if (headerArea) {
        headerArea.innerHTML = `
          <span class="user-pill" title="Signed in as ${escapeHtml(user.email)}">
            <span class="user-avatar">${escapeHtml(initials)}</span>
            <span class="user-pill-name">${escapeHtml(firstName)}</span>
          </span>
          <button type="button" class="btn btn-secondary header-auth-btn" id="headerSignOutBtn">Sign Out</button>
        `;
      }
      if (mobileItem) {
        mobileItem.innerHTML = `
          <div class="flex-row" style="justify-content:space-between;padding:4px 8px;">
            <span class="user-pill">
              <span class="user-avatar">${escapeHtml(initials)}</span>
              <span>${escapeHtml(user.name)}</span>
            </span>
            <button type="button" class="btn btn-secondary btn-sm" id="mobileSignOutBtn">Sign Out</button>
          </div>
        `;
      }
    } else {
      if (headerArea) {
        headerArea.innerHTML = `
          <button type="button" class="btn btn-primary header-auth-btn" data-nav-trigger="login">Sign In</button>
        `;
      }
      if (mobileItem) {
        mobileItem.innerHTML = `
          <button type="button" class="btn btn-primary btn-sm" style="width:100%;" data-nav-trigger="login">🔐 Sign In / Create Account</button>
        `;
      }
    }
  }

  function showAuthAlert(message, type = "error") {
    const el = $("#authAlert");
    if (!el) return;
    if (!message) {
      el.textContent = "";
      el.className = "auth-alert";
      return;
    }
    el.textContent = message;
    el.className = `auth-alert show ${type}`;
  }

  function setAuthTab(mode) {
    showAuthAlert("");
    const signinTab = $('.auth-tab[data-auth-tab="signin"]');
    const signupTab = $('.auth-tab[data-auth-tab="signup"]');
    if (signinTab) {
      const isSignin = mode === "signin";
      signinTab.classList.toggle("active", isSignin);
      signinTab.setAttribute("aria-selected", String(isSignin));
    }
    if (signupTab) {
      const isSignup = mode === "signup";
      signupTab.classList.toggle("active", isSignup);
      signupTab.setAttribute("aria-selected", String(isSignup));
    }

    $("#authPanelSignin")?.classList.toggle("active", mode === "signin");
    $("#authPanelSignup")?.classList.toggle("active", mode === "signup");
    $("#authPanelForgot")?.classList.toggle("active", mode === "forgot");
  }

  function onSessionChanged(toastMsg) {
    state = Storage.load();
    applyTheme();
    renderAuthHeader();
    if (toastMsg) showToast(toastMsg);
    navigateTo("home");
  }

  // Section Renderers
  function renderSection(sectionId) {
    switch (sectionId) {
      case "login":
        setAuthTab("signin");
        break;
      case "home":
        renderHome();
        break;
      case "workouts":
        renderWorkouts();
        break;
      case "planner":
        renderPlanner();
        break;
      case "food":
        renderFoodPlanner();
        break;
      case "habits":
        renderHabits();
        break;
      case "progress":
        renderProgress();
        break;
      case "motivation":
        renderMotivation();
        break;
    }
  }

  function renderHome() {
    const { user } = Storage.getSession();
    const welcomeBadge = $("#homeWelcomeBadge");
    if (welcomeBadge) {
      const firstName = user ? user.name.split(/\s+/)[0] : "";
      welcomeBadge.textContent = user
        ? `🌸 Welcome back, ${firstName} — FitLife Wellness`
        : "🌸 Welcome to FitLife – Fitness & Wellness";
    }

    const quote = Data.QUOTES[state.quoteIndex % Data.QUOTES.length];
    const quoteEl = $("#heroQuoteText");
    if (quoteEl) {
      quoteEl.textContent = `“${quote.text}” — ${quote.author}`;
    }

    const todayKey = ensureTodayHabitRecord();
    const todayHabits = state.habitsByDate[todayKey];
    const doneHabits = Data.HABIT_DEFINITIONS.filter((h) => Boolean(todayHabits[h.id])).length;
    const habitPct = Math.round((doneHabits / Data.HABIT_DEFINITIONS.length) * 100);

    const heroStatText = $("#heroStatSummary");
    if (heroStatText) {
      heroStatText.textContent = `${habitPct}% today’s habits • ${state.workoutHistory.length} workouts logged`;
    }

    // Categories Grid
    const catGrid = $("#homeCategoriesGrid");
    if (catGrid) {
      catGrid.innerHTML = Data.CATEGORIES.map((cat) => {
        const count = Data.EXERCISES.filter((e) => e.category === cat.id).length;
        return `
          <button type="button" class="category-tile" data-goto-category="${escapeHtml(cat.id)}">
            <span style="font-size:1.6rem;" aria-hidden="true">${cat.icon}</span>
            <strong style="font-size:1.05rem;">${escapeHtml(cat.label)}</strong>
            <span style="font-size:0.84rem;color:var(--text-secondary);">${escapeHtml(cat.desc)}</span>
            <span class="category-pill-count">${count} exercises</span>
          </button>
        `;
      }).join("");
    }

    // Featured Workouts (4 curated picks across categories)
    const featuredIds = ["wall-pushups", "squats", "glute-bridges", "dead-bugs", "fullbody-beginner", "fullbody-routine"];
    const featuredGrid = $("#homeFeaturedGrid");
    if (featuredGrid) {
      const items = featuredIds
        .map((id) => Data.EXERCISES.find((e) => e.id === id))
        .filter(Boolean);
      featuredGrid.innerHTML = items.map(renderExerciseCardHtml).join("");
    }

    // Lifestyle Tips
    const tipsGrid = $("#homeTipsGrid");
    if (tipsGrid) {
      tipsGrid.innerHTML = Data.LIFESTYLE_TIPS.map((tip) => `
        <article class="tip-card">
          <div style="font-size:1.5rem;" aria-hidden="true">${tip.icon}</div>
          <h4>${escapeHtml(tip.title)}</h4>
          <p>${escapeHtml(tip.text)}</p>
        </article>
      `).join("");
    }

    // Today's Snapshot
    const todayName = getTodayWeekdayName();
    const todayPlan = state.weeklyPlan.find((d) => d.day === todayName) || state.weeklyPlan[0];
    const snapshotPlanEl = $("#homeTodayWorkoutCard");
    if (snapshotPlanEl && todayPlan) {
      snapshotPlanEl.innerHTML = `
        <div class="day-header">
          <strong>📅 Today (${escapeHtml(todayPlan.day)})</strong>
          <span class="tag ${todayPlan.completed ? "tag-beginner" : "tag-category"}">${todayPlan.completed ? "Completed ✓" : escapeHtml(todayPlan.duration)}</span>
        </div>
        <h3 style="margin:8px 0 4px;">${escapeHtml(todayPlan.focus)}</h3>
        <p style="margin:0 0 14px;color:var(--text-secondary);font-size:0.9rem;">${escapeHtml(todayPlan.notes)}</p>
        <div class="flex-row">
          <button type="button" class="btn btn-primary btn-sm" data-nav-trigger="planner">Open Planner</button>
          <button type="button" class="btn btn-secondary btn-sm" data-toggle-day="${escapeHtml(todayPlan.day)}">
            ${todayPlan.completed ? "Mark Pending" : "Mark Completed"}
          </button>
        </div>
      `;
    }

    const checklistItems = state.checklistItems || [];
    const checkedMap = state.checklistCheckedByDate[todayKey] || {};
    const checklistDone = checklistItems.filter((item) => Boolean(checkedMap[item.id])).length;
    const snapshotHabitEl = $("#homeTodayChecklistCard");
    if (snapshotHabitEl) {
      snapshotHabitEl.innerHTML = `
        <div class="day-header">
          <strong>✅ Daily Wellness Checklist</strong>
          <span class="tag tag-category">${doneHabits}/5 Habits • ${checklistDone}/${checklistItems.length} Tasks</span>
        </div>
        <p style="margin:10px 0 14px;color:var(--text-secondary);font-size:0.9rem;">
          Water intake today: <strong>${todayHabits.waterGlasses || 0} / 8 glasses</strong>. Keep moving gently and nourishing yourself!
        </p>
        <div class="flex-row">
          <button type="button" class="btn btn-primary btn-sm" data-nav-trigger="habits">Check Off Habits</button>
          <button type="button" class="btn btn-soft-pink btn-sm" data-nav-trigger="food">Plan Indian Meals</button>
        </div>
      `;
    }
  }

  function renderExerciseCardHtml(ex) {
    const isFav = state.favorites.includes(ex.id);
    const diffClass = ex.difficulty === "Beginner" ? "tag-beginner" : "tag-intermediate";
    return `
      <article class="exercise-card" data-exercise-id="${escapeHtml(ex.id)}">
        <div class="exercise-thumb">
          ${Illustrations.getSvg(ex.id, ex.name)}
          <button
            type="button"
            class="fav-btn ${isFav ? "active" : ""}"
            data-toggle-fav="${escapeHtml(ex.id)}"
            aria-label="${isFav ? "Remove from favorites" : "Save to favorites"}"
            aria-pressed="${isFav}"
            title="${isFav ? "Saved in favorites" : "Save to favorites"}"
          >${isFav ? "♥" : "♡"}</button>
        </div>
        <div class="exercise-body">
          <div class="badge-row">
            <span class="tag tag-category">${escapeHtml(ex.category)}</span>
            <span class="tag ${diffClass}">${escapeHtml(ex.difficulty)}</span>
          </div>
          <h3 class="exercise-title">${escapeHtml(ex.name)}</h3>
          <div class="exercise-meta">⏱️ ${escapeHtml(ex.repsDuration)}</div>
          <p class="exercise-summary">${escapeHtml(ex.summary)}</p>
          <div class="exercise-actions">
            <button type="button" class="btn btn-primary btn-sm" data-open-exercise="${escapeHtml(ex.id)}">▶ Watch & Guide</button>
            <button type="button" class="btn btn-secondary btn-sm" data-log-exercise="${escapeHtml(ex.id)}">✓ Log Done</button>
          </div>
        </div>
      </article>
    `;
  }

  function renderWorkouts() {
    const searchInput = $("#exerciseSearchInput");
    if (searchInput && searchInput.value !== librarySearch) {
      searchInput.value = librarySearch;
    }

    // Filter pills
    const catFilterWrap = $("#categoryFilterPills");
    if (catFilterWrap) {
      const pills = ["All", ...Data.CATEGORIES.map((c) => c.id), "Favorites"];
      catFilterWrap.innerHTML = pills
        .map((pill) => {
          const label = pill === "Favorites" ? `♥ Favorites (${state.favorites.length})` : pill;
          return `<button type="button" class="filter-pill ${libraryCategory === pill ? "active" : ""}" data-filter-cat="${escapeHtml(pill)}">${escapeHtml(label)}</button>`;
        })
        .join("");
    }

    const diffFilterWrap = $("#difficultyFilterPills");
    if (diffFilterWrap) {
      const diffs = ["All", "Beginner", "Intermediate"];
      diffFilterWrap.innerHTML = diffs
        .map((d) => `<button type="button" class="filter-pill ${libraryDifficulty === d ? "active" : ""}" data-filter-diff="${escapeHtml(d)}">${d === "All" ? "All Levels" : d}</button>`)
        .join("");
    }

    const q = librarySearch.trim().toLowerCase();
    const filtered = Data.EXERCISES.filter((ex) => {
      if (libraryCategory === "Favorites" && !state.favorites.includes(ex.id)) return false;
      if (libraryCategory !== "All" && libraryCategory !== "Favorites" && ex.category !== libraryCategory) return false;
      if (libraryDifficulty !== "All" && ex.difficulty !== libraryDifficulty) return false;
      if (!q) return true;
      return (
        ex.name.toLowerCase().includes(q) ||
        ex.category.toLowerCase().includes(q) ||
        ex.summary.toLowerCase().includes(q) ||
        ex.posture.toLowerCase().includes(q)
      );
    });

    const countEl = $("#libraryResultCount");
    if (countEl) {
      countEl.textContent = `Showing ${filtered.length} of ${Data.EXERCISES.length} exercises`;
    }

    const grid = $("#exerciseLibraryGrid");
    if (!grid) return;

    if (filtered.length === 0) {
      grid.innerHTML = `
        <div class="empty-state" style="grid-column:1/-1;">
          <p style="font-size:1.1rem;margin:0 0 10px;">No exercises match your current search or filter.</p>
          <button type="button" class="btn btn-secondary btn-sm" id="clearFiltersBtn">Reset Filters</button>
        </div>
      `;
      return;
    }

    grid.innerHTML = filtered.map(renderExerciseCardHtml).join("");
  }

  function renderPlanner() {
    const grid = $("#weeklyPlannerGrid");
    if (!grid) return;
    const todayName = getTodayWeekdayName();
    const completedCount = state.weeklyPlan.filter((d) => d.completed).length;

    const summaryEl = $("#plannerSummaryBadge");
    if (summaryEl) {
      summaryEl.textContent = `${completedCount} / 7 days completed this week`;
    }

    grid.innerHTML = state.weeklyPlan
      .map((dayObj, index) => {
        const isToday = dayObj.day === todayName;
        const exChips = (dayObj.exerciseIds || [])
          .map((id) => Data.EXERCISES.find((e) => e.id === id))
          .filter(Boolean)
          .map(
            (ex) =>
              `<button type="button" class="mini-chip" data-open-exercise="${escapeHtml(ex.id)}">${escapeHtml(ex.name)}</button>`
          )
          .join("");

        return `
          <article class="day-card ${dayObj.completed ? "completed" : ""} ${isToday ? "is-today" : ""}">
            <div class="day-header">
              <div class="day-name">
                <span>${escapeHtml(dayObj.day)}</span>
                ${isToday ? `<span class="today-chip">Today</span>` : ""}
              </div>
              <span class="tag ${dayObj.completed ? "tag-beginner" : "tag-category"}">
                ${dayObj.completed ? "Done ✓" : escapeHtml(dayObj.duration || "20 mins")}
              </span>
            </div>

            <div>
              <h3 style="margin:0 0 4px;font-size:1.12rem;">${escapeHtml(dayObj.focus)}</h3>
              <p style="margin:0;font-size:0.86rem;color:var(--text-secondary);">${escapeHtml(dayObj.notes || "Move at your own joyful pace.")}</p>
            </div>

            <div class="day-exercises-list">
              ${exChips || `<span style="font-size:0.82rem;color:var(--text-muted);">Flexible rest or activity of choice</span>`}
            </div>

            <div class="flex-row" style="margin-top:auto;padding-top:6px;">
              <button type="button" class="btn ${dayObj.completed ? "btn-secondary" : "btn-primary"} btn-sm" data-toggle-day="${escapeHtml(dayObj.day)}">
                ${dayObj.completed ? "✓ Completed" : "Mark Completed"}
              </button>
              <button type="button" class="btn btn-soft-pink btn-sm" data-edit-day="${index}">✏️ Customize</button>
            </div>
          </article>
        `;
      })
      .join("");
  }

  function renderFoodPlanner() {
    const presetsEl = $("#indianMealsPresets");
    if (presetsEl) {
      presetsEl.innerHTML = Object.entries(Data.INDIAN_MEALS)
        .map(([slot, items]) => {
          const rows = items
            .map(
              (item) => `
              <div class="meal-option-item">
                <div>
                  <strong style="font-size:0.93rem;">${escapeHtml(item.name)}</strong>
                  <div style="font-size:0.8rem;color:var(--text-muted);">${escapeHtml(item.note)}</div>
                </div>
                <button
                  type="button"
                  class="btn btn-secondary btn-sm"
                  data-add-preset-meal="${escapeHtml(slot)}||${escapeHtml(item.name)}||${escapeHtml(item.note)}"
                >+ Add</button>
              </div>
            `
            )
            .join("");

          return `
            <article class="meal-slot-card">
              <h3 class="sub-heading" style="margin-bottom:8px;">
                ${slot === "Breakfast" ? "🌅" : slot === "Lunch" ? "☀️" : slot === "Snacks" ? "🍎" : "🌙"} ${escapeHtml(slot)}
              </h3>
              ${rows}
            </article>
          `;
        })
        .join("");
    }

    const savedListEl = $("#savedMealPlanList");
    if (savedListEl) {
      if (state.mealPlan.length === 0) {
        savedListEl.innerHTML = `<div class="empty-state">Your meal plan is empty. Add any wholesome Indian dish from the left or create your own below!</div>`;
      } else {
        savedListEl.innerHTML = state.mealPlan
          .map(
            (m) => `
            <div class="saved-meal-item ${m.eaten ? "eaten" : ""}">
              <label class="habit-left" style="cursor:pointer;flex:1;">
                <input type="checkbox" class="habit-checkbox" data-toggle-meal="${escapeHtml(m.id)}" ${m.eaten ? "checked" : ""}/>
                <div>
                  <span class="tag tag-category" style="margin-bottom:4px;">${escapeHtml(m.slot)}</span>
                  <div style="font-weight:700;font-size:0.95rem;">${escapeHtml(m.name)}</div>
                  ${m.note ? `<div style="font-size:0.81rem;color:var(--text-muted);">${escapeHtml(m.note)}</div>` : ""}
                </div>
              </label>
              <button type="button" class="icon-btn" style="width:32px;height:32px;" data-remove-meal="${escapeHtml(m.id)}" aria-label="Remove meal" title="Remove meal">✕</button>
            </div>
          `
          )
          .join("");
      }
    }
  }

  function renderHabits() {
    const todayKey = ensureTodayHabitRecord();
    const record = state.habitsByDate[todayKey];

    const listEl = $("#habitChecklistContainer");
    if (listEl) {
      listEl.innerHTML = Data.HABIT_DEFINITIONS.map((h) => {
        const checked = Boolean(record[h.id]);
        return `
          <label class="habit-item ${checked ? "checked" : ""}">
            <span class="habit-left">
              <input type="checkbox" class="habit-checkbox" data-toggle-habit="${escapeHtml(h.id)}" ${checked ? "checked" : ""}/>
              <span>
                <strong style="display:block;">${escapeHtml(h.label)}</strong>
                <span style="font-size:0.82rem;color:var(--text-muted);">${escapeHtml(h.desc)}</span>
              </span>
            </span>
            <span class="tag ${checked ? "tag-beginner" : "tag-category"}">${checked ? "Done ✓" : "Pending"}</span>
          </label>
        `;
      }).join("");
    }

    // Water Cups
    const glasses = record.waterGlasses || 0;
    const waterCountEl = $("#waterCountLabel");
    if (waterCountEl) {
      waterCountEl.textContent = `${glasses} / 8 glasses`;
    }
    const cupsEl = $("#waterCupsGrid");
    if (cupsEl) {
      cupsEl.innerHTML = Array.from({ length: 8 }, (_, idx) => {
        const cupNum = idx + 1;
        const filled = cupNum <= glasses;
        return `<button type="button" class="water-cup-btn ${filled ? "filled" : ""}" data-set-water="${cupNum}" aria-label="Set water intake to ${cupNum} glasses" title="${cupNum} glass(es)">💧</button>`;
      }).join("");
    }

    // Daily Day Checklist
    const checkedMap = state.checklistCheckedByDate[todayKey] || {};
    const checklistEl = $("#dailyDayChecklist");
    if (checklistEl) {
      checklistEl.innerHTML = (state.checklistItems || [])
        .map((item) => {
          const isDone = Boolean(checkedMap[item.id]);
          const isCustom = item.id.startsWith("custom-");
          return `
            <div class="saved-meal-item ${isDone ? "eaten" : ""}" style="align-items:center;">
              <label class="habit-left" style="cursor:pointer;flex:1;">
                <input type="checkbox" class="habit-checkbox" data-toggle-checklist="${escapeHtml(item.id)}" ${isDone ? "checked" : ""}/>
                <span style="${isDone ? "text-decoration:line-through;opacity:0.75;" : ""}">${escapeHtml(item.text)}</span>
              </label>
              ${isCustom ? `<button type="button" class="icon-btn" style="width:30px;height:30px;" data-delete-checklist="${escapeHtml(item.id)}" aria-label="Delete checklist task">✕</button>` : ""}
            </div>
          `;
        })
        .join("");
    }

    // Completion Ring & Stats
    const totalHabits = Data.HABIT_DEFINITIONS.length;
    const doneHabits = Data.HABIT_DEFINITIONS.filter((h) => Boolean(record[h.id])).length;
    const totalTasks = (state.checklistItems || []).length;
    const doneTasks = (state.checklistItems || []).filter((i) => Boolean(checkedMap[i.id])).length;
    const totalCombined = totalHabits + totalTasks;
    const doneCombined = doneHabits + doneTasks;
    const pct = totalCombined ? Math.round((doneCombined / totalCombined) * 100) : 0;

    const circle = $("#habitRingCircle");
    const pctText = $("#habitRingPercent");
    const statsLabel = $("#habitStatsSummary");

    if (circle) {
      const r = 56;
      const circ = 2 * Math.PI * r;
      circle.style.strokeDasharray = `${circ}`;
      circle.style.strokeDashoffset = `${circ - (pct / 100) * circ}`;
    }
    if (pctText) pctText.textContent = `${pct}%`;
    if (statsLabel) {
      statsLabel.textContent = `${doneHabits}/${totalHabits} wellness habits & ${doneTasks}/${totalTasks} daily checklist items completed today.`;
    }
  }

  function renderProgress() {
    const unlocked = getUnlockedBadges();
    const weekCompleted = state.weeklyPlan.filter((d) => d.completed).length;
    const todayKey = ensureTodayHabitRecord();
    const todayRecord = state.habitsByDate[todayKey];
    const doneTodayHabits = Data.HABIT_DEFINITIONS.filter((h) => Boolean(todayRecord[h.id])).length;

    const kpiGrid = $("#progressKpiGrid");
    if (kpiGrid) {
      kpiGrid.innerHTML = `
        <div class="kpi-card">
          <div class="kpi-label">Total Workouts Logged</div>
          <div class="kpi-value">${state.workoutHistory.length}</div>
          <div style="font-size:0.82rem;color:var(--text-muted);">Every mindful session counts</div>
        </div>
        <div class="kpi-card">
          <div class="kpi-label">Weekly Plan Completion</div>
          <div class="kpi-value">${weekCompleted} / 7</div>
          <div style="font-size:0.82rem;color:var(--text-muted);">Flexible weekly rhythm</div>
        </div>
        <div class="kpi-card">
          <div class="kpi-label">Today’s Habit Score</div>
          <div class="kpi-value">${doneTodayHabits} / 5</div>
          <div style="font-size:0.82rem;color:var(--text-muted);">Water: ${todayRecord.waterGlasses || 0}/8 glasses</div>
        </div>
        <div class="kpi-card">
          <div class="kpi-label">Achievement Badges</div>
          <div class="kpi-value">${unlocked.size} / ${Data.BADGES.length}</div>
          <div style="font-size:0.82rem;color:var(--text-muted);">Earned through consistency</div>
        </div>
      `;
    }

    // Charts
    Charts.renderWorkoutChart($("#workoutChartContainer"), state.workoutHistory);
    Charts.renderHabitChart($("#habitChartContainer"), state.habitsByDate, Data.HABIT_DEFINITIONS.length);

    // Badges
    const badgesGrid = $("#badgesGrid");
    if (badgesGrid) {
      badgesGrid.innerHTML = Data.BADGES.map((b) => {
        const isUnlocked = unlocked.has(b.id);
        return `
          <div class="badge-card ${isUnlocked ? "unlocked" : "locked"}">
            <div class="badge-icon" aria-hidden="true">${b.icon}</div>
            <strong style="display:block;margin-bottom:4px;">${escapeHtml(b.name)}</strong>
            <div style="font-size:0.8rem;color:var(--text-secondary);margin-bottom:6px;">${escapeHtml(b.desc)}</div>
            <span class="tag ${isUnlocked ? "tag-beginner" : "tag-category"}">${isUnlocked ? "Unlocked ✓" : "Locked"}</span>
          </div>
        `;
      }).join("");
    }

    // Workout History
    const historyEl = $("#workoutHistoryList");
    if (historyEl) {
      if (state.workoutHistory.length === 0) {
        historyEl.innerHTML = `<div class="empty-state">No workouts logged yet. Click “✓ Log Done” on any exercise or log a custom session above!</div>`;
      } else {
        historyEl.innerHTML = state.workoutHistory
          .slice()
          .reverse()
          .map(
            (w) => `
            <div class="history-item">
              <div>
                <strong>${escapeHtml(w.title)}</strong>
                <div style="font-size:0.81rem;color:var(--text-muted);">
                  ${escapeHtml(w.date)} • ${escapeHtml(w.category)} • ${escapeHtml(w.duration)}
                  ${w.feeling ? ` • Feeling: ${escapeHtml(w.feeling)}` : ""}
                </div>
              </div>
              <button type="button" class="icon-btn" style="width:32px;height:32px;" data-delete-history="${escapeHtml(w.id)}" aria-label="Remove history entry">✕</button>
            </div>
          `
          )
          .join("");
      }
    }

    // Progress Notes
    const notesEl = $("#progressNotesList");
    if (notesEl) {
      if (state.progressNotes.length === 0) {
        notesEl.innerHTML = `<div class="empty-state">No reflection notes yet. Celebrate how your energy, sleep, or posture feels!</div>`;
      } else {
        notesEl.innerHTML = state.progressNotes
          .slice()
          .reverse()
          .map(
            (n) => `
            <div class="history-item">
              <div>
                <div style="font-size:0.78rem;color:var(--text-muted);">${escapeHtml(n.date)}</div>
                <div>${escapeHtml(n.text)}</div>
              </div>
              <button type="button" class="icon-btn" style="width:32px;height:32px;" data-delete-note="${escapeHtml(n.id)}" aria-label="Delete note">✕</button>
            </div>
          `
          )
          .join("");
      }
    }
  }

  function renderMotivation() {
    const q = Data.QUOTES[state.quoteIndex % Data.QUOTES.length];
    const quoteText = $("#motivationMainQuote");
    const quoteAuthor = $("#motivationMainAuthor");
    if (quoteText) quoteText.textContent = `“${q.text}”`;
    if (quoteAuthor) quoteAuthor.textContent = `— ${q.author}`;

    const unlocked = getUnlockedBadges();
    const celebEl = $("#motivationCelebrationText");
    if (celebEl) {
      celebEl.textContent =
        unlocked.size > 0
          ? `Amazing work! You have unlocked ${unlocked.size} wellness badge(s) and logged ${state.workoutHistory.length} workout(s). Every small step is worth celebrating!`
          : "Your journey begins whenever you take one gentle step today—drink a glass of water, stretch for 5 minutes, or try Wall Push-Ups!";
    }

    const tipsEl = $("#motivationTipsGrid");
    if (tipsEl) {
      tipsEl.innerHTML = Data.LIFESTYLE_TIPS.map(
        (t) => `
        <article class="card">
          <div style="font-size:1.5rem;" aria-hidden="true">${t.icon}</div>
          <h3 style="margin:8px 0 6px;font-size:1.05rem;">${escapeHtml(t.title)}</h3>
          <p style="margin:0;color:var(--text-secondary);font-size:0.9rem;">${escapeHtml(t.text)}</p>
        </article>
      `
      ).join("");
    }

    const bodyPosEl = $("#bodyPositivityGrid");
    if (bodyPosEl) {
      bodyPosEl.innerHTML = Data.BODY_POSITIVE_MESSAGES.map(
        (msg, idx) => `
        <article class="body-positivity-card">
          <div style="font-size:1.3rem;margin-bottom:6px;" aria-hidden="true">${["🌸", "💜", "☀️", "🌿"][idx % 4]}</div>
          <p style="margin:0;font-weight:600;color:var(--text-primary);">${escapeHtml(msg)}</p>
        </article>
      `
      ).join("");
    }
  }

  // Exercise Detail Modal + Timer
  function stopTimer() {
    if (timerInterval) {
      clearInterval(timerInterval);
      timerInterval = null;
    }
    timerRunning = false;
  }

  function updateTimerDisplay() {
    const el = $("#exerciseTimerReadout");
    if (el) {
      const m = String(Math.floor(timerRemaining / 60)).padStart(2, "0");
      const s = String(timerRemaining % 60).padStart(2, "0");
      el.textContent = `${m}:${s}`;
    }
    const startBtn = $("#timerToggleBtn");
    if (startBtn) {
      startBtn.textContent = timerRunning ? "⏸ Pause" : "▶ Start Timer";
    }
  }

  function openExerciseModal(exerciseId) {
    const ex = Data.EXERCISES.find((e) => e.id === exerciseId);
    if (!ex) return;

    stopTimer();
    currentModalExerciseId = ex.id;
    timerRemaining = ex.timerSeconds || 30;

    const modal = $("#exerciseModal");
    const body = $("#exerciseModalBody");
    if (!modal || !body) return;

    const isFav = state.favorites.includes(ex.id);
    const watchUrl = `https://www.youtube.com/watch?v=${encodeURIComponent(ex.videoId)}`;
    const embedUrl = `https://www.youtube-nocookie.com/embed/${encodeURIComponent(ex.videoId)}?rel=0`;
    const thumbUrl = `https://i.ytimg.com/vi/${encodeURIComponent(ex.videoId)}/hqdefault.jpg`;
    const searchUrl = `https://www.youtube.com/results?search_query=${encodeURIComponent(ex.searchQuery)}`;
    const isFileProtocol = window.location.protocol === "file:";

    const videoBlockHtml = isFileProtocol
      ? `
        <div class="video-wrapper" id="exerciseVideoWrapper" style="display:flex;align-items:center;justify-content:center;position:relative;">
          <img src="${thumbUrl}" alt="${escapeHtml(ex.videoTitle)}" style="width:100%;height:100%;object-fit:cover;opacity:0.86;" />
          <div style="position:absolute;inset:0;background:rgba(20,14,30,0.45);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:10px;padding:16px;text-align:center;color:#fff;">
            <strong style="font-size:1.02rem;">${escapeHtml(ex.videoTitle)}</strong>
            <div class="flex-row" style="justify-content:center;">
              <a href="${watchUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-primary btn-sm">▶ Watch Video on YouTube</a>
              <button type="button" class="btn btn-secondary btn-sm" id="tryInlineEmbedBtn" data-embed-url="${escapeHtml(embedUrl)}" data-embed-title="${escapeHtml(ex.videoTitle)}">Load Inline Player</button>
            </div>
            <span style="font-size:0.78rem;opacity:0.9;">Tip: Local file mode blocks some YouTube embeds; serve over HTTP or open directly on YouTube.</span>
          </div>
        </div>
      `
      : `
        <div class="video-wrapper" id="exerciseVideoWrapper">
          <iframe
            src="${embedUrl}"
            title="${escapeHtml(ex.videoTitle)}"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            referrerpolicy="strict-origin-when-cross-origin"
            allowfullscreen
          ></iframe>
        </div>
      `;

    body.innerHTML = `
      <div class="badge-row">
        <span class="tag tag-category">${escapeHtml(ex.category)}</span>
        <span class="tag ${ex.difficulty === "Beginner" ? "tag-beginner" : "tag-intermediate"}">${escapeHtml(ex.difficulty)}</span>
        <span class="tag tag-category">⏱️ ${escapeHtml(ex.repsDuration)}</span>
      </div>
      <h2 id="exerciseModalTitle" style="margin:4px 0 6px;font-family:var(--font-display);">${escapeHtml(ex.name)}</h2>
      <p style="margin:0 0 12px;color:var(--text-secondary);">${escapeHtml(ex.summary)}</p>

      ${videoBlockHtml}

      <div class="flex-row" style="justify-content:space-between;margin-bottom:14px;">
        <div class="flex-row">
          <a href="${watchUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-secondary btn-sm">📺 Open on YouTube</a>
          <a href="${searchUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-soft-pink btn-sm">🔍 Search Form Demos</a>
        </div>
        <div class="flex-row">
          <button type="button" class="btn btn-soft-pink btn-sm" data-toggle-fav="${escapeHtml(ex.id)}">
            ${isFav ? "♥ Saved Favorite" : "♡ Save Favorite"}
          </button>
          <button type="button" class="btn btn-primary btn-sm" data-log-exercise="${escapeHtml(ex.id)}">✓ Mark Done Today</button>
        </div>
      </div>

      <div class="timer-box">
        <div>
          <strong>Built-in Practice Timer</strong>
          <div style="font-size:0.82rem;color:var(--text-muted);">Recommended round: ${ex.timerSeconds} seconds</div>
        </div>
        <div class="flex-row">
          <span class="timer-readout" id="exerciseTimerReadout">00:${String(timerRemaining).padStart(2, "0")}</span>
          <button type="button" class="btn btn-primary btn-sm" id="timerToggleBtn">▶ Start Timer</button>
          <button type="button" class="btn btn-secondary btn-sm" id="timerResetBtn">↻ Reset</button>
        </div>
      </div>

      <div class="modal-two-col">
        <div class="info-box">
          <h3 style="margin:0 0 10px;font-size:1.02rem;">🖼️ Posture Diagram</h3>
          <div style="background:var(--bg-surface);border-radius:12px;padding:8px;margin-bottom:10px;">
            ${Illustrations.getSvg(ex.id, ex.name)}
          </div>
          <h4 style="margin:8px 0 4px;font-size:0.94rem;">Correct Posture</h4>
          <p style="margin:0;font-size:0.88rem;color:var(--text-secondary);">${escapeHtml(ex.posture)}</p>
        </div>

        <div class="info-box">
          <h3 style="margin:0 0 10px;font-size:1.02rem;">📋 Step-by-Step Instructions</h3>
          <ol style="margin:0;padding-left:18px;display:grid;gap:8px;font-size:0.9rem;color:var(--text-secondary);">
            ${ex.instructions.map((step) => `<li>${escapeHtml(step)}</li>`).join("")}
          </ol>
        </div>
      </div>

      <div class="safety-box">
        <strong>🛡️ Safety Tips:</strong>
        <p style="margin:4px 0 0;font-size:0.9rem;">${escapeHtml(ex.safetyTips)}</p>
      </div>
    `;

    updateTimerDisplay();
    modal.classList.add("open");
    modal.setAttribute("aria-hidden", "false");
  }

  function closeExerciseModal() {
    stopTimer();
    const modal = $("#exerciseModal");
    const body = $("#exerciseModalBody");
    if (modal) {
      modal.classList.remove("open");
      modal.setAttribute("aria-hidden", "true");
    }
    if (body) body.innerHTML = "";
    currentModalExerciseId = null;
  }

  // Edit Planner Day Modal
  function openEditDayModal(dayIndex) {
    const dayObj = state.weeklyPlan[dayIndex];
    if (!dayObj) return;
    editingDayIndex = dayIndex;

    $("#editDayModalTitle").textContent = `Customize ${dayObj.day}`;
    $("#editDayFocus").value = dayObj.focus || "";
    $("#editDayDuration").value = dayObj.duration || "";
    $("#editDayNotes").value = dayObj.notes || "";

    const picker = $("#editDayExercisesPicker");
    if (picker) {
      const selected = new Set(dayObj.exerciseIds || []);
      picker.innerHTML = Data.EXERCISES.map(
        (ex) => `
        <label class="mini-chip" style="display:inline-flex;align-items:center;gap:6px;">
          <input type="checkbox" value="${escapeHtml(ex.id)}" ${selected.has(ex.id) ? "checked" : ""}/>
          <span>${escapeHtml(ex.name)}</span>
        </label>
      `
      ).join("");
    }

    const modal = $("#editDayModal");
    modal.classList.add("open");
    modal.setAttribute("aria-hidden", "false");
  }

  function closeEditDayModal() {
    const modal = $("#editDayModal");
    if (modal) {
      modal.classList.remove("open");
      modal.setAttribute("aria-hidden", "true");
    }
    editingDayIndex = null;
  }

  // Reset Confirmation Modal
  function openResetModal() {
    const modal = $("#resetConfirmModal");
    if (modal) {
      modal.classList.add("open");
      modal.setAttribute("aria-hidden", "false");
    }
  }

  function closeResetModal() {
    const modal = $("#resetConfirmModal");
    if (modal) {
      modal.classList.remove("open");
      modal.setAttribute("aria-hidden", "true");
    }
  }

  // Actions
  function toggleFavorite(exerciseId) {
    const idx = state.favorites.indexOf(exerciseId);
    if (idx === -1) {
      state.favorites.push(exerciseId);
      showToast("Saved to your favorite exercises ♥");
    } else {
      state.favorites.splice(idx, 1);
      showToast("Removed from favorites");
    }
    persist();
    renderSection(activeSection);
    if (currentModalExerciseId === exerciseId) {
      openExerciseModal(exerciseId);
    }
  }

  function logExerciseDone(exerciseId) {
    const ex = Data.EXERCISES.find((e) => e.id === exerciseId);
    if (!ex) return;
    const beforeBadges = getUnlockedBadges().size;

    state.workoutHistory.push({
      id: `wh-${Date.now()}`,
      date: Storage.todayKey(),
      title: ex.name,
      category: ex.category,
      duration: ex.repsDuration,
      feeling: "Energized"
    });

    const todayKey = ensureTodayHabitRecord();
    state.habitsByDate[todayKey].physical_activity = true;

    persist();
    const afterBadges = getUnlockedBadges().size;
    showToast(
      afterBadges > beforeBadges
        ? `Logged ${ex.name} & unlocked a new achievement badge! 🏆`
        : `Logged ${ex.name} to your progress history ✓`
    );
    renderSection(activeSection);
  }

  function togglePlannerDay(dayName) {
    const item = state.weeklyPlan.find((d) => d.day === dayName);
    if (!item) return;
    item.completed = !item.completed;
    if (item.completed) {
      state.workoutHistory.push({
        id: `wh-plan-${Date.now()}`,
        date: Storage.todayKey(),
        title: `${item.day}: ${item.focus}`,
        category: "Weekly Plan",
        duration: item.duration || "20 mins",
        feeling: "Accomplished"
      });
      const todayKey = ensureTodayHabitRecord();
      state.habitsByDate[todayKey].physical_activity = true;
      showToast(`Marked ${item.day} (${item.focus}) completed! 🎉`);
    } else {
      showToast(`${item.day} set back to pending`);
    }
    persist();
    renderSection(activeSection);
  }

  function cycleQuote() {
    state.quoteIndex = (state.quoteIndex + 1) % Data.QUOTES.length;
    persist();
    if (activeSection === "home") renderHome();
    if (activeSection === "motivation") renderMotivation();
  }

  // Global Event Binding
  function bindEvents() {
    // Theme & Mobile Nav
    $("#themeToggleBtn")?.addEventListener("click", toggleTheme);
    $("#mobileMenuBtn")?.addEventListener("click", () => {
      const drawer = $("#mobileNavDrawer");
      if (drawer?.classList.contains("open")) closeMobileMenu();
      else openMobileMenu();
    });
    $("#mobileNavDrawer")?.addEventListener("click", (e) => {
      if (e.target.id === "mobileNavDrawer") closeMobileMenu();
    });

    // Global Reset Modal
    $("#openResetModalBtn")?.addEventListener("click", openResetModal);
    $("#cancelResetBtn")?.addEventListener("click", closeResetModal);
    $("#confirmResetBtn")?.addEventListener("click", () => {
      state = Storage.resetAll();
      applyTheme();
      closeResetModal();
      libraryCategory = "All";
      libraryDifficulty = "All";
      librarySearch = "";
      renderSection(activeSection);
      showToast("All FitLife progress and preferences reset to defaults.");
    });

    // Close modals on backdrop or Escape
    $("#exerciseModal")?.addEventListener("click", (e) => {
      if (e.target.id === "exerciseModal") closeExerciseModal();
    });
    $("#closeExerciseModalBtn")?.addEventListener("click", closeExerciseModal);
    $("#editDayModal")?.addEventListener("click", (e) => {
      if (e.target.id === "editDayModal") closeEditDayModal();
    });
    $("#closeEditDayModalBtn")?.addEventListener("click", closeEditDayModal);
    $("#resetConfirmModal")?.addEventListener("click", (e) => {
      if (e.target.id === "resetConfirmModal") closeResetModal();
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        closeExerciseModal();
        closeEditDayModal();
        closeResetModal();
        closeMobileMenu();
      }
    });

    // Search input
    $("#exerciseSearchInput")?.addEventListener("input", (e) => {
      librarySearch = e.target.value;
      renderWorkouts();
    });

    // Forms
    $("#customMealForm")?.addEventListener("submit", (e) => {
      e.preventDefault();
      const slot = $("#mealSlotSelect").value;
      const name = $("#mealNameInput").value.trim();
      const note = $("#mealNoteInput").value.trim();
      if (!name) return;
      state.mealPlan.push({
        id: `mp-${Date.now()}`,
        slot,
        name,
        note: note || "Balanced homemade meal",
        eaten: false
      });
      persist();
      e.target.reset();
      renderFoodPlanner();
      showToast(`Added "${name}" to ${slot} 🍛`);
    });

    $("#customChecklistForm")?.addEventListener("submit", (e) => {
      e.preventDefault();
      const input = $("#customChecklistInput");
      const text = input.value.trim();
      if (!text) return;
      state.checklistItems.push({ id: `custom-${Date.now()}`, text });
      persist();
      input.value = "";
      renderHabits();
      showToast("Added task to your daily checklist ✓");
    });

    $("#editDayForm")?.addEventListener("submit", (e) => {
      e.preventDefault();
      if (editingDayIndex === null) return;
      const dayObj = state.weeklyPlan[editingDayIndex];
      dayObj.focus = $("#editDayFocus").value.trim() || dayObj.focus;
      dayObj.duration = $("#editDayDuration").value.trim() || "20 mins";
      dayObj.notes = $("#editDayNotes").value.trim();
      dayObj.exerciseIds = $$("#editDayExercisesPicker input:checked").map((cb) => cb.value);
      persist();
      closeEditDayModal();
      renderPlanner();
      showToast(`Updated ${dayObj.day}'s workout plan 📅`);
    });

    $("#resetPlannerDefaultsBtn")?.addEventListener("click", () => {
      state.weeklyPlan = JSON.parse(JSON.stringify(Data.DEFAULT_WEEKLY_PLAN));
      persist();
      renderPlanner();
      showToast("Weekly planner restored to default schedule");
    });

    $("#logCustomWorkoutForm")?.addEventListener("submit", (e) => {
      e.preventDefault();
      const title = $("#customWorkoutTitle").value.trim();
      const category = $("#customWorkoutCategory").value;
      const duration = $("#customWorkoutDuration").value.trim() || "20 mins";
      const feeling = $("#customWorkoutFeeling").value.trim();
      if (!title) return;
      const before = getUnlockedBadges().size;
      state.workoutHistory.push({
        id: `wh-${Date.now()}`,
        date: Storage.todayKey(),
        title,
        category,
        duration,
        feeling
      });
      const todayKey = ensureTodayHabitRecord();
      state.habitsByDate[todayKey].physical_activity = true;
      persist();
      e.target.reset();
      const after = getUnlockedBadges().size;
      renderProgress();
      showToast(after > before ? "Workout logged & new badge unlocked! 🏆" : "Workout logged to your history ✓");
    });

    $("#progressNoteForm")?.addEventListener("submit", (e) => {
      e.preventDefault();
      const textarea = $("#progressNoteInput");
      const text = textarea.value.trim();
      if (!text) return;
      state.progressNotes.push({
        id: `note-${Date.now()}`,
        date: Storage.todayKey(),
        text
      });
      persist();
      textarea.value = "";
      renderProgress();
      showToast("Saved progress reflection 📝");
    });

    // Auth Forms
    $("#loginForm")?.addEventListener("submit", (e) => {
      e.preventDefault();
      const email = $("#loginEmail").value;
      const password = $("#loginPassword").value;
      const res = Storage.loginUser({ email, password });
      if (!res.ok) {
        showAuthAlert(res.error, "error");
        return;
      }
      showAuthAlert("");
      e.target.reset();
      onSessionChanged(`Welcome back, ${res.user.name.split(/\s+/)[0]}! 🌸`);
    });

    $("#signupForm")?.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = $("#signupName").value;
      const email = $("#signupEmail").value;
      const password = $("#signupPassword").value;
      const confirm = $("#signupConfirmPassword").value;
      if (password !== confirm) {
        showAuthAlert("Passwords do not match. Please check and try again.", "error");
        return;
      }
      const res = Storage.registerUser({ name, email, password });
      if (!res.ok) {
        showAuthAlert(res.error, "error");
        return;
      }
      showAuthAlert("");
      e.target.reset();
      onSessionChanged(`Account created! Welcome to FitLife, ${res.user.name.split(/\s+/)[0]} 🌸`);
    });

    $("#forgotForm")?.addEventListener("submit", (e) => {
      e.preventDefault();
      const email = $("#forgotEmail").value;
      const newPassword = $("#forgotNewPassword").value;
      const res = Storage.resetPasswordLocal({ email, newPassword });
      if (!res.ok) {
        showAuthAlert(res.error, "error");
        return;
      }
      e.target.reset();
      setAuthTab("signin");
      showAuthAlert("Password updated! You can now sign in with your new password.", "success");
    });

    $("#demoLoginBtn")?.addEventListener("click", () => {
      const res = Storage.loginDemoUser();
      onSessionChanged(`Signed in as Demo User (${res.user.name}) ✨`);
    });

    $("#continueGuestBtn")?.addEventListener("click", () => {
      Storage.continueAsGuest();
      onSessionChanged("Continuing as Guest — progress saved locally 🌷");
    });

    $("#showForgotPassBtn")?.addEventListener("click", () => setAuthTab("forgot"));
    $("#backToSigninBtn")?.addEventListener("click", () => setAuthTab("signin"));

    // Delegated Clicks
    document.addEventListener("click", (e) => {
      const authTabBtn = e.target.closest("[data-auth-tab]");
      if (authTabBtn) {
        setAuthTab(authTabBtn.getAttribute("data-auth-tab"));
        return;
      }

      const passToggleBtn = e.target.closest("[data-toggle-pass]");
      if (passToggleBtn) {
        const input = $(`#${passToggleBtn.getAttribute("data-toggle-pass")}`);
        if (input) {
          const isPwd = input.type === "password";
          input.type = isPwd ? "text" : "password";
          passToggleBtn.textContent = isPwd ? "Hide" : "Show";
        }
        return;
      }

      if (e.target.id === "headerSignOutBtn" || e.target.id === "mobileSignOutBtn") {
        Storage.logoutUser();
        state = Storage.load();
        applyTheme();
        renderAuthHeader();
        showToast("Signed out safely. See you soon! 💜");
        navigateTo("login");
        return;
      }

      const navBtn = e.target.closest("[data-nav], [data-nav-trigger]");
      if (navBtn) {
        const target = navBtn.getAttribute("data-nav") || navBtn.getAttribute("data-nav-trigger");
        navigateTo(target);
        return;
      }

      const catBtn = e.target.closest("[data-goto-category]");
      if (catBtn) {
        navigateTo("workouts", { category: catBtn.getAttribute("data-goto-category") });
        return;
      }

      const filterCatBtn = e.target.closest("[data-filter-cat]");
      if (filterCatBtn) {
        libraryCategory = filterCatBtn.getAttribute("data-filter-cat");
        renderWorkouts();
        return;
      }

      const filterDiffBtn = e.target.closest("[data-filter-diff]");
      if (filterDiffBtn) {
        libraryDifficulty = filterDiffBtn.getAttribute("data-filter-diff");
        renderWorkouts();
        return;
      }

      if (e.target.id === "clearFiltersBtn") {
        libraryCategory = "All";
        libraryDifficulty = "All";
        librarySearch = "";
        renderWorkouts();
        return;
      }

      const favBtn = e.target.closest("[data-toggle-fav]");
      if (favBtn) {
        toggleFavorite(favBtn.getAttribute("data-toggle-fav"));
        return;
      }

      const openExBtn = e.target.closest("[data-open-exercise]");
      if (openExBtn) {
        openExerciseModal(openExBtn.getAttribute("data-open-exercise"));
        return;
      }

      const logExBtn = e.target.closest("[data-log-exercise]");
      if (logExBtn) {
        logExerciseDone(logExBtn.getAttribute("data-log-exercise"));
        return;
      }

      const toggleDayBtn = e.target.closest("[data-toggle-day]");
      if (toggleDayBtn) {
        togglePlannerDay(toggleDayBtn.getAttribute("data-toggle-day"));
        return;
      }

      const editDayBtn = e.target.closest("[data-edit-day]");
      if (editDayBtn) {
        openEditDayModal(Number(editDayBtn.getAttribute("data-edit-day")));
        return;
      }

      const presetMealBtn = e.target.closest("[data-add-preset-meal]");
      if (presetMealBtn) {
        const [slot, name, note] = presetMealBtn.getAttribute("data-add-preset-meal").split("||");
        state.mealPlan.push({
          id: `mp-${Date.now()}`,
          slot,
          name,
          note,
          eaten: false
        });
        persist();
        renderFoodPlanner();
        showToast(`Added "${name}" to your ${slot} plan`);
        return;
      }

      const removeMealBtn = e.target.closest("[data-remove-meal]");
      if (removeMealBtn) {
        const id = removeMealBtn.getAttribute("data-remove-meal");
        state.mealPlan = state.mealPlan.filter((m) => m.id !== id);
        persist();
        renderFoodPlanner();
        return;
      }

      const waterBtn = e.target.closest("[data-set-water]");
      if (waterBtn) {
        const cups = Number(waterBtn.getAttribute("data-set-water"));
        const key = ensureTodayHabitRecord();
        state.habitsByDate[key].waterGlasses = cups;
        if (cups >= 6) state.habitsByDate[key].drinking_water = true;
        persist();
        renderHabits();
        if (cups === 8) showToast("8 glasses reached — Hydration Hero! 💧");
        return;
      }

      const delChkBtn = e.target.closest("[data-delete-checklist]");
      if (delChkBtn) {
        const id = delChkBtn.getAttribute("data-delete-checklist");
        state.checklistItems = state.checklistItems.filter((i) => i.id !== id);
        persist();
        renderHabits();
        return;
      }

      const delHistBtn = e.target.closest("[data-delete-history]");
      if (delHistBtn) {
        const id = delHistBtn.getAttribute("data-delete-history");
        state.workoutHistory = state.workoutHistory.filter((w) => w.id !== id);
        persist();
        renderProgress();
        return;
      }

      const delNoteBtn = e.target.closest("[data-delete-note]");
      if (delNoteBtn) {
        const id = delNoteBtn.getAttribute("data-delete-note");
        state.progressNotes = state.progressNotes.filter((n) => n.id !== id);
        persist();
        renderProgress();
        return;
      }

      if (e.target.id === "tryInlineEmbedBtn") {
        const wrapper = $("#exerciseVideoWrapper");
        const url = e.target.getAttribute("data-embed-url");
        const title = e.target.getAttribute("data-embed-title");
        if (wrapper && url) {
          wrapper.innerHTML = `<iframe src="${url}" title="${escapeHtml(title || "Exercise Video")}" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>`;
        }
        return;
      }

      if (e.target.id === "newQuoteBtn" || e.target.id === "motivationNewQuoteBtn") {
        cycleQuote();
        return;
      }

      if (e.target.id === "timerToggleBtn") {
        if (timerRunning) {
          stopTimer();
          updateTimerDisplay();
        } else {
          if (timerRemaining <= 0) {
            const ex = Data.EXERCISES.find((item) => item.id === currentModalExerciseId);
            timerRemaining = ex ? ex.timerSeconds : 30;
          }
          timerRunning = true;
          updateTimerDisplay();
          timerInterval = setInterval(() => {
            timerRemaining -= 1;
            if (timerRemaining <= 0) {
              timerRemaining = 0;
              stopTimer();
              showToast("Timer complete! Great mindful round 🌸");
            }
            updateTimerDisplay();
          }, 1000);
        }
        return;
      }

      if (e.target.id === "timerResetBtn") {
        stopTimer();
        const ex = Data.EXERCISES.find((item) => item.id === currentModalExerciseId);
        timerRemaining = ex ? ex.timerSeconds : 30;
        updateTimerDisplay();
        return;
      }
    });

    // Delegated Change events for checkboxes
    document.addEventListener("change", (e) => {
      const mealCb = e.target.closest("[data-toggle-meal]");
      if (mealCb) {
        const id = mealCb.getAttribute("data-toggle-meal");
        const meal = state.mealPlan.find((m) => m.id === id);
        if (meal) {
          meal.eaten = mealCb.checked;
          persist();
          renderFoodPlanner();
        }
        return;
      }

      const habitCb = e.target.closest("[data-toggle-habit]");
      if (habitCb) {
        const habitId = habitCb.getAttribute("data-toggle-habit");
        const key = ensureTodayHabitRecord();
        state.habitsByDate[key][habitId] = habitCb.checked;
        persist();
        renderHabits();
        return;
      }

      const chkCb = e.target.closest("[data-toggle-checklist]");
      if (chkCb) {
        const itemId = chkCb.getAttribute("data-toggle-checklist");
        const key = ensureTodayHabitRecord();
        state.checklistCheckedByDate[key][itemId] = chkCb.checked;
        persist();
        renderHabits();
      }
    });
  }

  // Init
  function init() {
    applyTheme();
    renderAuthHeader();
    bindEvents();
    const initialHash = window.location.hash.replace("#", "");
    const valid = ["login", "home", "workouts", "planner", "food", "habits", "progress", "motivation"];
    const session = Storage.getSession();
    if (valid.includes(initialHash)) {
      navigateTo(initialHash);
    } else if (!session.user && !session.isGuest) {
      navigateTo("login");
    } else {
      navigateTo("home");
    }
  }

  document.addEventListener("DOMContentLoaded", init);
})();
