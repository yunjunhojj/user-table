import type { Member } from "./types";

const STORAGE_KEY = "members";
const storageMode = (import.meta.env.STORAGE ?? "in-memory") as
  | "in-memory"
  | "local-storage";

export const isLocalStorage = storageMode === "local-storage";

export const loadMembers = (fallback: Member[]) => {
  if (!isLocalStorage || typeof window === "undefined") {
    return fallback;
  }

  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return fallback;
    }
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as Member[]) : fallback;
  } catch {
    return fallback;
  }
};

export const saveMembers = (members: Member[]) => {
  if (!isLocalStorage || typeof window === "undefined") {
    return;
  }

  localStorage.setItem(STORAGE_KEY, JSON.stringify(members));
};
