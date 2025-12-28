import React, { useState, useMemo, useEffect, useCallback } from 'react';
import { ThemeContext, type Theme } from './ThemeContext';

export const ThemeProvider = ({ children }: { children: React.ReactNode }) => {
  const [theme, setTheme] = useState<Theme>('dark');

  useEffect(() => {
    document.body.setAttribute('data-theme', theme);
  }, [theme]);

  const toggleTheme = useCallback(() => {
    const nextTheme = theme === 'dark' ? 'light' : 'dark';

    // View Transitions API 지원 여부 확인
    if (!document.startViewTransition) {
      setTheme(nextTheme);
      return;
    }

    // 테마 전환 애니메이션 시작
    document.startViewTransition(() => {
      setTheme(nextTheme);
    });
  }, [theme]);

  const value = useMemo(() => ({ theme, toggleTheme }), [theme, toggleTheme]);

  return (
    <ThemeContext.Provider value={value}>
      {children}
    </ThemeContext.Provider>
  );
};
