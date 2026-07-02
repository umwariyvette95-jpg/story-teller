import { createContext, useContext, useMemo, useState } from "react";

const USERS_KEY = "story_app_users";
const SESSION_KEY = "story_app_current_user";

const AuthContext = createContext(null);

const readJson = (key, fallback) => {
  try {
    return JSON.parse(localStorage.getItem(key)) ?? fallback;
  } catch {
    return fallback;
  }
};

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => readJson(SESSION_KEY, null));

  const register = ({ name, email, password }) => {
    const users = readJson(USERS_KEY, []);
    const normalizedEmail = email.trim().toLowerCase();

    if (users.some((account) => account.email === normalizedEmail)) {
      throw new Error("An account with this email already exists.");
    }

    const newUser = {
      id: crypto.randomUUID(),
      name: name.trim(),
      email: normalizedEmail,
      password,
    };

    localStorage.setItem(USERS_KEY, JSON.stringify([...users, newUser]));
  };

  const login = ({ email, password }) => {
    const users = readJson(USERS_KEY, []);
    const normalizedEmail = email.trim().toLowerCase();
    const existingUser = users.find(
      (account) =>
        account.email === normalizedEmail && account.password === password
    );

    if (!existingUser) {
      throw new Error("Email or password is incorrect.");
    }

    const sessionUser = {
      id: existingUser.id,
      name: existingUser.name,
      email: existingUser.email,
    };

    localStorage.setItem(SESSION_KEY, JSON.stringify(sessionUser));
    setUser(sessionUser);
  };

  const logout = () => {
    localStorage.removeItem(SESSION_KEY);
    setUser(null);
  };

  const value = useMemo(
    () => ({
      user,
      isAuthenticated: Boolean(user),
      login,
      logout,
      register,
    }),
    [user]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

// eslint-disable-next-line react-refresh/only-export-components
export function useAuth() {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error("useAuth must be used inside an AuthProvider.");
  }

  return context;
}
