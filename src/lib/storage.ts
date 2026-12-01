const PREFIX = "acl-lawncare:";

export function readStorage(key: string): string | null {
  if (typeof window === "undefined") return null;
  try {
    return window.localStorage.getItem(PREFIX + key);
  } catch {
    return null;
  }
}

export function writeStorage(key: string, value: string) {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(PREFIX + key, value);
  } catch {
    /* ignore quota */
  }
}

export function clearStorage(key?: string) {
  if (typeof window === "undefined") return;
  try {
    if (key) window.localStorage.removeItem(PREFIX + key);
    else {
      Object.keys(window.localStorage)
        .filter((k) => k.startsWith(PREFIX))
        .forEach((k) => window.localStorage.removeItem(k));
    }
  } catch {
    /* ignore */
  }
}
