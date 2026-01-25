import { useState, useEffect } from 'react';

/**
 * Hook para persistência de estado no localStorage
 * 
 * @param {string} key - Chave do localStorage
 * @param {any} initialValue - Valor inicial se não existir no storage
 * @returns {[any, Function]} - [valor, setValue]
 * 
 * @example
 * const [theme, setTheme] = useLocalStorage('theme', 'light');
 */
export function useLocalStorage(key, initialValue) {
  // Estado inicializado com valor do localStorage ou initialValue
  const [storedValue, setStoredValue] = useState(() => {
    try {
      const item = window.localStorage.getItem(key);
      return item ? JSON.parse(item) : initialValue;
    } catch (error) {
      console.warn(`Erro ao ler localStorage key "${key}":`, error);
      return initialValue;
    }
  });

  // Sincroniza com localStorage quando valor muda
  useEffect(() => {
    try {
      window.localStorage.setItem(key, JSON.stringify(storedValue));
    } catch (error) {
      console.warn(`Erro ao salvar localStorage key "${key}":`, error);
    }
  }, [key, storedValue]);

  return [storedValue, setStoredValue];
}
