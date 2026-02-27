"use client";

import { createContext, useContext } from "react";

type AuthUser = {
  id: string;
  email: string;
  name: string;
  timezone: string;
  reminderTime: string;
};

const FIXED_USER: AuthUser = {
  id: "my-user-id",
  email: "user@vitaly.app",
  name: "ユーザー",
  timezone: "Asia/Tokyo",
  reminderTime: "21:00",
};

const AuthContext = createContext<AuthUser>(FIXED_USER);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  return (
    <AuthContext.Provider value={FIXED_USER}>{children}</AuthContext.Provider>
  );
}

export const useAuth = () => {
  const user = useContext(AuthContext);
  return user;
};

export const useRequireAuth = () => {
  const user = useAuth();
  return user;
};
