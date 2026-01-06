/* ===== Constants ===== */
export const KEYS_CONST = {
  jobs: "jobs",
  recruiters: "recruiters",
  applications: "applications",
  session: "session",
};

/* ===== LocalStorage Helpers ===== */
export const getData = (key) => {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
};

export const saveData = (key, data) => {
  try {
    localStorage.setItem(key, JSON.stringify(data));
  } catch (err) {
    console.error("Error saving data:", err);
  }
};

export const generateId = (prefix = "id") =>
  `${prefix}_${Date.now()}_${Math.floor(Math.random() * 10000)}`;

/* ===== Session Helpers ===== */
export const getSession = () => {
  try {
    const raw = sessionStorage.getItem(KEYS_CONST.session);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
};

export const setSession = (sessionObj) => {
  sessionStorage.setItem(KEYS_CONST.session, JSON.stringify(sessionObj));
};

export const clearSession = () => {
  sessionStorage.removeItem(KEYS_CONST.session);
};
