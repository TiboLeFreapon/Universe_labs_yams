import { createContext, useContext, useState, type ReactNode } from 'react';

export type ThemeMode = 'light' | 'dark';

interface ThemeColors {
  background: string;
  surface: string;
  text: string;
  textSecondary: string;
  textTertiary: string;
  border: string;
  borderLight: string;
  shadow: string;
  inputBackground: string;
  inputBorder: string;
  cardBackground: string;
  cardFilled: string;
}

interface Theme {
  mode: ThemeMode;
  colors: ThemeColors;
  toggleTheme: () => void;
}

const lightTheme: ThemeColors = {
  background: '#f5f5f5',
  surface: '#fff',
  text: '#333',
  textSecondary: '#666',
  textTertiary: '#999',
  border: '#e0e0e0',
  borderLight: '#f0f0f0',
  shadow: '#000',
  inputBackground: '#fff',
  inputBorder: '#e0e0e0',
  cardBackground: '#fff',
  cardFilled: '#f9f9f9',
};

const darkTheme: ThemeColors = {
  background: '#121212',
  surface: '#1e1e1e',
  text: '#ffffff',
  textSecondary: '#b0b0b0',
  textTertiary: '#808080',
  border: '#333333',
  borderLight: '#2a2a2a',
  shadow: '#000',
  inputBackground: '#2a2a2a',
  inputBorder: '#404040',
  cardBackground: '#1e1e1e',
  cardFilled: '#252525',
};

const ThemeContext = createContext<Theme | undefined>(undefined);

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [mode, setMode] = useState<ThemeMode>('light');

  const toggleTheme = () => {
    setMode((prev) => (prev === 'light' ? 'dark' : 'light'));
  };

  const colors = mode === 'light' ? lightTheme : darkTheme;

  return (
    <ThemeContext.Provider value={{ mode, colors, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (context === undefined) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
}
