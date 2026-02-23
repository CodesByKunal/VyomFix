import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import type { Theme } from '@/types';

const STORAGE_KEY = 'vyomfix_theme';

function loadTheme(): Theme {
  try {
    const stored = localStorage.getItem(STORAGE_KEY) as Theme | null;
    return stored === 'light' ? 'light' : 'dark';
  } catch {
    return 'dark';
  }
}

function applyThemeToDOM(theme: Theme) {
  localStorage.setItem(STORAGE_KEY, theme);
  document.documentElement.classList.toggle('dark', theme === 'dark');
}

// ── State ──────────────────────────────────────────────────────────────────
interface ThemeState {
  theme: Theme;
  isDark: boolean;
}

const persisted = loadTheme();
applyThemeToDOM(persisted); // apply on module load

const initialState: ThemeState = {
  theme: persisted,
  isDark: persisted === 'dark',
};

// ── Slice ──────────────────────────────────────────────────────────────────
const themeSlice = createSlice({
  name: 'theme',
  initialState,
  reducers: {
    toggleTheme(state) {
      state.theme = state.theme === 'dark' ? 'light' : 'dark';
      state.isDark = state.theme === 'dark';
      applyThemeToDOM(state.theme);
    },
    setTheme(state, action: PayloadAction<Theme>) {
      state.theme = action.payload;
      state.isDark = action.payload === 'dark';
      applyThemeToDOM(action.payload);
    },
  },
});

export const { toggleTheme, setTheme } = themeSlice.actions;
export default themeSlice.reducer;
