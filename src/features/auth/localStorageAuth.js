const LS_KEY = "demo_auth_user";

export const saveUserToLocalStorage = (user) => {
  window.localStorage.setItem(LS_KEY, JSON.stringify(user));
};

export const getUserFromLocalStorage = () => {
  const raw = window.localStorage.getItem(LS_KEY);
  if (!raw) return null;
  try {
    return JSON.parse(raw);
  } catch {
    return null;
  }
};

export const clearUserFromLocalStorage = () => {
  window.localStorage.removeItem(LS_KEY);
};
