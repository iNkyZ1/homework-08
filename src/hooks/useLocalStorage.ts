export type LocalStorageSetValue = string;
export type LocalStorageReturnValue = LocalStorageSetValue | null;

export type UseLocalStorage = (
  key: string
) => [
  value: LocalStorageReturnValue,
  setItem: (value: LocalStorageSetValue) => void,
  removeItem: () => void
];

export const useLocalStorage: UseLocalStorage = (key) => {
  console.log("useLocalStorage called with key:", key);
  return [null, () => {}, () => {}];
};
