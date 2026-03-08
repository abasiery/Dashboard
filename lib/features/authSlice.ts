import { createSlice } from "@reduxjs/toolkit";

export interface AuthUser {
  id: string;
  email: string;
  name: string;
}

const MOCK_USERS: AuthUser[] = [
  { id: "1", email: "admin@dashboard.com", name: "Admin User" },
  { id: "2", email: "demo@dashboard.com", name: "Demo User" },
];

// Mock login: any password works for demo users
const MOCK_PASSWORD = "password123";

function loadUserFromStorage(): AuthUser | null {
  if (typeof window === "undefined") return null;
  try {
    const stored = localStorage.getItem("dashboard_user");
    return stored ? (JSON.parse(stored) as AuthUser) : null;
  } catch {
    return null;
  }
}

interface AuthState {
  user: AuthUser | null;
  isAuthenticated: boolean;
}

const initialState: AuthState = {
  user: null,
  isAuthenticated: false,
};

export const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    rehydrateAuth: (state) => {
      const user = loadUserFromStorage();
      if (user) {
        state.user = user;
        state.isAuthenticated = true;
      }
    },
    login: (state, action: { payload: { email: string; password: string } }) => {
      const { email, password } = action.payload;
      const user = MOCK_USERS.find(
        (u) => u.email.toLowerCase() === email.toLowerCase()
      );
      if (user && password === MOCK_PASSWORD) {
        state.user = user;
        state.isAuthenticated = true;
        if (typeof window !== "undefined") {
          localStorage.setItem("dashboard_user", JSON.stringify(user));
        }
      }
    },
    logout: (state) => {
      state.user = null;
      state.isAuthenticated = false;
      if (typeof window !== "undefined") {
        localStorage.removeItem("dashboard_user");
      }
    },
  },
});

export const { login, logout, rehydrateAuth } = authSlice.actions;
export const selectAuthUser = (state: { auth: AuthState }) => state.auth.user;
export const selectIsAuthenticated = (state: {
  auth: AuthState;
}) => state.auth.isAuthenticated;
