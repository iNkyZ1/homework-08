import { useState, useCallback } from "react";

export type LocalStorageSetValue = string;
export type LocalStorageReturnValue = LocalStorageSetValue | null;

export type UseLocalStorage = (
  key: string
) => [
  value: LocalStorageReturnValue,
  setItem: (value: LocalStorageSetValue) => void,
  removeItem: () => void
];

function readFromLocalStorage(key: string): LocalStorageReturnValue {
  if (typeof window === "undefined" || !window.localStorage) {
    return null;
  }

  try {
    const value = window.localStorage.getItem(key);
    return value === null ? null : value;
  } catch (error) {
    console.error("Error reading from localStorage:", error);
    return null;
  }
}

export const useLocalStorage: UseLocalStorage = (key) => {
  const [value, setValue] = useState<LocalStorageReturnValue>(() =>
    readFromLocalStorage(key)
  );

  const setItem = useCallback(
    (newValue: LocalStorageSetValue) => {
      setValue(newValue);

      try {
        window.localStorage.setItem(key, newValue);
      } catch (error) {
        console.error("Error writing to localStorage:", error);
      }
    },
    [key]
  );

  const removeItem = useCallback(() => {
    setValue(null);

    try {
      window.localStorage.removeItem(key);
    } catch (error) {
      console.error("Error removing from localStorage:", error);
    }
  }, [key]);

  return [value, setItem, removeItem];
};
