import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import type { AuthUser, LoginCredentials, LoginResult, UserRole } from '@/types';

// ── Mock user database ─────────────────────────────────────────────────────
interface MockCredential {
  password: string;
  user: AuthUser;
}

const MOCK_USERS: Record<string, MockCredential> = {
  admin: {
    password: 'admin123',
    user: { id: '1', name: 'Admin User', email: 'admin@vyomfix.com', role: 'super_admin' },
  },
  lead: {
    password: 'lead123',
    user: { id: '2', name: 'Project Lead', email: 'lead@vyomfix.com', role: 'project_lead' },
  },
  member: {
    password: 'member123',
    user: { id: '3', name: 'Team Member', email: 'member@vyomfix.com', role: 'team_member' },
  },
};

const STORAGE_KEY = 'vyomfix_auth_user';

function loadUser(): AuthUser | null {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    return stored ? (JSON.parse(stored) as AuthUser) : null;
  } catch {
    return null;
  }
}

// ── State ──────────────────────────────────────────────────────────────────
interface AuthState {
  user: AuthUser | null;
  isAuthenticated: boolean;
}

const persistedUser = loadUser();

const initialState: AuthState = {
  user: persistedUser,
  isAuthenticated: !!persistedUser,
};

// ── Slice ──────────────────────────────────────────────────────────────────
const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    /** Call with credentials – reducer validates synchronously (mock). */
    loginAttempt(state, action: PayloadAction<LoginCredentials>) {
      const { userId, password } = action.payload;
      const entry = MOCK_USERS[userId];
      if (entry && entry.password === password) {
        state.user = entry.user;
        state.isAuthenticated = true;
        localStorage.setItem(STORAGE_KEY, JSON.stringify(entry.user));
      }
      // on failure we don't touch state – caller inspects result via helper
    },
    logout(state) {
      state.user = null;
      state.isAuthenticated = false;
      localStorage.removeItem(STORAGE_KEY);
    },
    /** Hydrate from localStorage on app start (already done via initialState). */
    hydrate(state) {
      const user = loadUser();
      state.user = user;
      state.isAuthenticated = !!user;
    },
  },
});

/**
 * Pure helper (not a thunk) – validates credentials and returns a result
 * object the caller can inspect for errors before dispatching.
 */
export function validateLogin(credentials: LoginCredentials): LoginResult {
  const entry = MOCK_USERS[credentials.userId];
  if (!entry || entry.password !== credentials.password) {
    return { success: false, error: 'Invalid credentials' };
  }
  return { success: true, user: entry.user };
}

/** Map userId → role (convenience for post-login redirect). */
export function roleForUserId(userId: string): UserRole | undefined {
  return MOCK_USERS[userId]?.user.role;
}

export const { loginAttempt, logout, hydrate } = authSlice.actions;
export default authSlice.reducer;
