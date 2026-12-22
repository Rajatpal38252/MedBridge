const AUTH_STORAGE_KEY = "medbridge-auth";
const USERS_STORAGE_KEY = "medbridge-users";
const LEGACY_CURRENT_USER_KEY = "currentUser";
const LEGACY_IS_LOGGED_IN_KEY = "isLoggedIn";

function getStoredUsers() {
  if (typeof window === "undefined") {
    return [];
  }

  try {
    const users = window.localStorage.getItem(USERS_STORAGE_KEY);
    return users ? JSON.parse(users) : [];
  } catch (error) {
    console.warn("Unable to parse stored users:", error);
    return [];
  }
}

function saveStoredUsers(users) {
  if (typeof window === "undefined") {
    return;
  }

  window.localStorage.setItem(USERS_STORAGE_KEY, JSON.stringify(users));
}

function clearLegacyAuthKeys() {
  if (typeof window === "undefined") {
    return;
  }

  window.localStorage.removeItem(LEGACY_CURRENT_USER_KEY);
  window.localStorage.removeItem(LEGACY_IS_LOGGED_IN_KEY);
}

export function getAuthState() {
  if (typeof window === "undefined") {
    return { isLoggedIn: false, currentUser: null };
  }

  try {
    const storedValue = window.localStorage.getItem(AUTH_STORAGE_KEY);
    if (!storedValue) {
      return { isLoggedIn: false, currentUser: null };
    }

    return JSON.parse(storedValue);
  } catch (error) {
    console.warn("Unable to parse auth state:", error);
    return { isLoggedIn: false, currentUser: null };
  }
}

export function isLoggedIn() {
  return getAuthState().isLoggedIn === true;
}

export function getCurrentUser() {
  return getAuthState().currentUser ?? null;
}

export function registerUser(payload) {
  const users = getStoredUsers();
  const emailExists = users.some((user) => user.email.toLowerCase() === payload.email.toLowerCase());

  if (emailExists) {
    return { success: false, message: "An account with this email already exists." };
  }

  const newUser = {
    id: Date.now(),
    name: payload.name || payload.fullName || "",
    email: payload.email,
    phone: payload.phone || payload.mobileNumber || "",
    password: payload.password,
    bio: payload.bio || "Member of MedBridge",
    avatar: null,
  };

  const nextUsers = [...users, newUser];
  saveStoredUsers(nextUsers);
  setAuthState(true, newUser);

  return { success: true, user: newUser };
}

export function loginUser(credentials) {
  const users = getStoredUsers();
  const match = users.find(
    (user) => user.email.toLowerCase() === credentials.email.toLowerCase() && user.password === credentials.password
  );

  if (!match) {
    return { success: false, message: "Invalid email or password." };
  }

  setAuthState(true, match);
  return { success: true, user: match };
}

export function updateCurrentUser(updates) {
  const authState = getAuthState();
  if (!authState.currentUser) {
    return { success: false, message: "No active user found." };
  }

  const users = getStoredUsers();
  const updatedUsers = users.map((user) => {
    if (user.email.toLowerCase() === authState.currentUser.email.toLowerCase()) {
      return {
        ...user,
        ...updates,
        email: updates.email?.toLowerCase() || user.email,
      };
    }
    return user;
  });

  const updatedUser = updatedUsers.find(
    (user) => user.email.toLowerCase() === authState.currentUser.email.toLowerCase()
  );

  saveStoredUsers(updatedUsers);
  setAuthState(true, updatedUser);

  return { success: true, user: updatedUser };
}

export function logoutUser() {
  if (typeof window === "undefined") {
    return;
  }

  clearLegacyAuthKeys();
  window.localStorage.removeItem(AUTH_STORAGE_KEY);
}

export function setAuthState(isLoggedInValue, currentUser = null) {
  if (typeof window === "undefined") {
    return;
  }

  clearLegacyAuthKeys();
  window.localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify({ isLoggedIn: isLoggedInValue, currentUser }));
}

export function clearAuthState() {
  if (typeof window === "undefined") {
    return;
  }

  clearLegacyAuthKeys();
  window.localStorage.removeItem(AUTH_STORAGE_KEY);
}
