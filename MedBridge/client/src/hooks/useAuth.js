import { useCallback, useEffect, useState } from "react";
import {
  getCurrentUser,
  isLoggedIn,
  loginUser,
  logoutUser,
  registerUser,
  updateCurrentUser,
} from "../utils/mockAuth";

export function useAuth() {
  const [authState, setAuthState] = useState(() => ({
    isLoggedIn: isLoggedIn(),
    user: getCurrentUser(),
  }));

  const refreshAuth = useCallback(() => {
    setAuthState({
      isLoggedIn: isLoggedIn(),
      user: getCurrentUser(),
    });
  }, []);

  useEffect(() => {
    const handleStorage = () => refreshAuth();
    window.addEventListener("storage", handleStorage);
    return () => window.removeEventListener("storage", handleStorage);
  }, [refreshAuth]);

  const login = useCallback((credentials) => {
    const result = loginUser(credentials);
    refreshAuth();
    return result;
  }, [refreshAuth]);

  const signup = useCallback((payload) => {
    const result = registerUser(payload);
    refreshAuth();
    return result;
  }, [refreshAuth]);

  const saveProfile = useCallback((payload) => {
    const result = updateCurrentUser(payload);
    refreshAuth();
    return result;
  }, [refreshAuth]);

  const logout = useCallback(() => {
    logoutUser();
    refreshAuth();
  }, [refreshAuth]);

  return {
    ...authState,
    login,
    signup,
    saveProfile,
    logout,
    refreshAuth,
  };
}
