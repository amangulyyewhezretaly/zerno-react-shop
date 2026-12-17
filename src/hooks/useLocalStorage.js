import { useEffect, useState } from 'react';

// Как useState, но значение сохраняется в localStorage и переживает перезагрузку страницы.
export function useLocalStorage(key, initialValue) {
  const [value, setValue] = useState(() => {
    try {
      const saved = localStorage.getItem(key);
      return saved ? JSON.parse(saved) : initialValue;
    } catch {
      return initialValue;
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {
      // localStorage может быть недоступен (приватный режим) — просто не сохраняем
    }
  }, [key, value]);

  return [value, setValue];
}
