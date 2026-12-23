
import {
  createContext,
  useContext,
  useEffect,
  useState,
} from "react";

import {
  getCurrentUser,
  loginUser,
  registerUser,
  logoutUser,
} from "../services/authService";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [authLoading, setAuthLoading] = useState(true);
  const [authError, setAuthError] = useState("");

  // Check whether a user already has an active session.
  useEffect(() => {
    let cancelled = false;

    async function checkAuthentication() {
      try {
        const response = await getCurrentUser();

        if (!cancelled) {
          setUser(response.user);
        }
      } catch (error) {
        if (!cancelled) {
          setUser(null);
        }
      } finally {
        if (!cancelled) {
          setAuthLoading(false);
        }
      }
    }

    checkAuthentication();

    return () => {
      cancelled = true;
    };
  }, []);

  // Register a new account.
  async function register(name, email, password) {
    setAuthError("");

    try {
      const response = await registerUser({
        name,
        email,
        password,
      });

      setUser(response.user);
      return true;
    } catch (error) {
      setAuthError(error.message);
      return false;
    }
  }

  // Log in.
  async function login(email, password) {
    setAuthError("");

    try {
      const response = await loginUser({
        email,
        password,
      });

      setUser(response.user);
      return true;
    } catch (error) {
      setAuthError(error.message);
      return false;
    }
  }

  // Log out.
  async function logout() {
    setAuthError("");

    try {
      await logoutUser();
      setUser(null);
      return true;
    } catch (error) {
      setAuthError(error.message);
      return false;
    }
  }

  const value = {
    user,
    authLoading,
    authError,
    setAuthError,
    register,
    login,
    logout,
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error(
      "useAuth must be used inside AuthProvider."
    );
  }

  return context;
}
