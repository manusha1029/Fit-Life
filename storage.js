/**
 * FitLife – Persistent LocalStorage & Local Account Manager
 */
window.FitLife = window.FitLife || {};

window.FitLife.Storage = (function () {
  const BASE_STATE_KEY = "fitlife_wellness_state_v1";
  const AUTH_KEY = "fitlife_auth_v1";

  function todayKey(offsetDays = 0) {
    const d = new Date();
    d.setDate(d.getDate() + offsetDays);
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, "0");
    const day = String(d.getDate()).padStart(2, "0");
    return `${y}-${m}-${day}`;
  }

  function clone(obj) {
    return JSON.parse(JSON.stringify(obj));
  }

  function simpleHash(str) {
    let h = 2166136261;
    for (let i = 0; i < str.length; i++) {
      h ^= str.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return "fl_" + (h >>> 0).toString(16);
  }

  function loadAuth() {
    try {
      const raw = window.localStorage.getItem(AUTH_KEY);
      if (!raw) {
        const seed = {
          users: [
            {
              id: "demo-ananya",
              name: "Ananya Sharma",
              email: "ananya@fitlife.local",
              passwordHash: simpleHash("fitlife123"),
              createdAt: todayKey()
            }
          ],
          currentUserId: null,
          isGuest: false
        };
        saveAuth(seed);
        return seed;
      }
      const parsed = JSON.parse(raw);
      return {
        users: Array.isArray(parsed.users) ? parsed.users : [],
        currentUserId: parsed.currentUserId || null,
        isGuest: Boolean(parsed.isGuest)
      };
    } catch (err) {
      console.warn("FitLife auth read fallback:", err);
      return { users: [], currentUserId: null, isGuest: false };
    }
  }

  function saveAuth(auth) {
    try {
      window.localStorage.setItem(AUTH_KEY, JSON.stringify(auth));
      return true;
    } catch (err) {
      console.error("FitLife auth save failed:", err);
      return false;
    }
  }

  function getSession() {
    const auth = loadAuth();
    const user = auth.users.find((u) => u.id === auth.currentUserId) || null;
    return {
      user: user ? { id: user.id, name: user.name, email: user.email, createdAt: user.createdAt } : null,
      isGuest: !user && auth.isGuest
    };
  }

  function getActiveStorageKey() {
    const auth = loadAuth();
    if (auth.currentUserId) {
      return `${BASE_STATE_KEY}_${auth.currentUserId}`;
    }
    return `${BASE_STATE_KEY}_guest`;
  }

  function registerUser({ name, email, password }) {
    const cleanName = String(name || "").trim();
    const cleanEmail = String(email || "").trim().toLowerCase();
    const cleanPass = String(password || "");

    if (cleanName.length < 2) {
      return { ok: false, error: "Please enter your name (at least 2 characters)." };
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
      return { ok: false, error: "Please enter a valid email address." };
    }
    if (cleanPass.length < 6) {
      return { ok: false, error: "Password must be at least 6 characters long." };
    }

    const auth = loadAuth();
    if (auth.users.some((u) => u.email === cleanEmail)) {
      return { ok: false, error: "An account with this email already exists. Please sign in instead." };
    }

    const newUser = {
      id: `user-${Date.now()}`,
      name: cleanName,
      email: cleanEmail,
      passwordHash: simpleHash(cleanPass),
      createdAt: todayKey()
    };
    auth.users.push(newUser);
    auth.currentUserId = newUser.id;
    auth.isGuest = false;
    saveAuth(auth);

    return { ok: true, user: { id: newUser.id, name: newUser.name, email: newUser.email } };
  }

  function loginUser({ email, password }) {
    const cleanEmail = String(email || "").trim().toLowerCase();
    const cleanPass = String(password || "");

    if (!cleanEmail || !cleanPass) {
      return { ok: false, error: "Please enter both your email and password." };
    }

    const auth = loadAuth();
    const found = auth.users.find((u) => u.email === cleanEmail);
    if (!found || found.passwordHash !== simpleHash(cleanPass)) {
      return { ok: false, error: "Invalid email or password. Try again or use the Demo Account." };
    }

    auth.currentUserId = found.id;
    auth.isGuest = false;
    saveAuth(auth);
    return { ok: true, user: { id: found.id, name: found.name, email: found.email } };
  }

  function loginDemoUser() {
    const auth = loadAuth();
    let demo = auth.users.find((u) => u.id === "demo-ananya");
    if (!demo) {
      demo = {
        id: "demo-ananya",
        name: "Ananya Sharma",
        email: "ananya@fitlife.local",
        passwordHash: simpleHash("fitlife123"),
        createdAt: todayKey()
      };
      auth.users.push(demo);
    }
    auth.currentUserId = demo.id;
    auth.isGuest = false;
    saveAuth(auth);
    return { ok: true, user: { id: demo.id, name: demo.name, email: demo.email } };
  }

  function resetPasswordLocal({ email, newPassword }) {
    const cleanEmail = String(email || "").trim().toLowerCase();
    const cleanPass = String(newPassword || "");
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
      return { ok: false, error: "Please enter a valid email address." };
    }
    if (cleanPass.length < 6) {
      return { ok: false, error: "New password must be at least 6 characters." };
    }
    const auth = loadAuth();
    const found = auth.users.find((u) => u.email === cleanEmail);
    if (!found) {
      return { ok: false, error: "No local account was found with that email." };
    }
    found.passwordHash = simpleHash(cleanPass);
    saveAuth(auth);
    return { ok: true };
  }

  function continueAsGuest() {
    const auth = loadAuth();
    auth.currentUserId = null;
    auth.isGuest = true;
    saveAuth(auth);
  }

  function logoutUser() {
    const auth = loadAuth();
    auth.currentUserId = null;
    auth.isGuest = false;
    saveAuth(auth);
  }

  function createDefaultState() {
    const Data = window.FitLife.Data;
    return {
      theme: "light",
      favorites: ["glute-bridges", "dead-bugs"],
      weeklyPlan: clone(Data.DEFAULT_WEEKLY_PLAN),
      mealPlan: [
        { id: "mp-seed-1", slot: "Breakfast", name: "Idli and Sambar", note: "Warm idlis with vegetable sambar & coconut chutney", eaten: false },
        { id: "mp-seed-2", slot: "Lunch", name: "Rice, Dal, Sabzi & Curd", note: "Balanced homestyle thali for steady energy", eaten: false },
        { id: "mp-seed-3", slot: "Snacks", name: "Seasonal Fruits & Roasted Chana", note: "Wholesome afternoon pick-me-up", eaten: false },
        { id: "mp-seed-4", slot: "Dinner", name: "Chapati, Paneer & Vegetable Curry", note: "Comforting, nourishing evening meal", eaten: false }
      ],
      habitsByDate: {
        [todayKey()]: {
          physical_activity: false,
          balanced_meals: false,
          drinking_water: false,
          good_sleep: false,
          relaxation_recovery: false,
          waterGlasses: 2
        }
      },
      checklistItems: clone(Data.DEFAULT_CHECKLIST_ITEMS),
      checklistCheckedByDate: {
        [todayKey()]: {}
      },
      workoutHistory: [],
      progressNotes: [],
      quoteIndex: 0
    };
  }

  function load() {
    const key = getActiveStorageKey();
    try {
      const raw = window.localStorage.getItem(key);
      if (!raw) {
        const fresh = createDefaultState();
        save(fresh);
        return fresh;
      }
      const parsed = JSON.parse(raw);
      const defaults = createDefaultState();
      return {
        ...defaults,
        ...parsed,
        habitsByDate: { ...defaults.habitsByDate, ...(parsed.habitsByDate || {}) },
        checklistCheckedByDate: { ...defaults.checklistCheckedByDate, ...(parsed.checklistCheckedByDate || {}) }
      };
    } catch (err) {
      console.warn("FitLife storage read fallback:", err);
      return createDefaultState();
    }
  }

  function save(state) {
    const key = getActiveStorageKey();
    try {
      window.localStorage.setItem(key, JSON.stringify(state));
      return true;
    } catch (err) {
      console.error("FitLife storage save failed:", err);
      return false;
    }
  }

  function resetAll() {
    const key = getActiveStorageKey();
    try {
      window.localStorage.removeItem(key);
    } catch (err) {
      console.error("FitLife storage remove failed:", err);
    }
    const fresh = createDefaultState();
    save(fresh);
    return fresh;
  }

  return {
    todayKey,
    load,
    save,
    resetAll,
    getSession,
    registerUser,
    loginUser,
    loginDemoUser,
    resetPasswordLocal,
    continueAsGuest,
    logoutUser
  };
})();
