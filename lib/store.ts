"use client";

import { useSyncExternalStore } from "react";

// My Clarity lives in this browser only for now (no accounts yet). Keys stay stable so saved data keeps loading.
export type Reaction = "no" | "curious" | "love";
export type Reflection = "energised" | "curious" | "bored" | "drained";

export type Clarity = {
  stage?: string;
  pressures: string[];
  reactions: Record<string, Reaction>;
  shortlist: string[];
  compare: string[];
  trials: Record<string, { reflection: Reflection; choices: number[]; at: string }>;
  requests: { kind: string; career?: string; note: string; at: string }[];
  nextStep?: { text: string; date: string };
};

const KEY = "cb.clarity.v1";
const empty: Clarity = { pressures: [], reactions: {}, shortlist: [], compare: [], trials: {}, requests: [] };

let state: Clarity = empty;
let loaded = false;
const listeners = new Set<() => void>();

function load() {
  if (loaded || typeof window === "undefined") return;
  loaded = true;
  try {
    const raw = window.localStorage.getItem(KEY);
    if (raw) state = { ...empty, ...JSON.parse(raw) };
  } catch {
    // Storage can be unavailable (private mode, sandboxed frames). The app still works for this visit.
  }
}

export function update(fn: (s: Clarity) => Clarity) {
  load();
  state = fn(state);
  try {
    window.localStorage.setItem(KEY, JSON.stringify(state));
  } catch {}
  listeners.forEach((l) => l());
}

function subscribe(l: () => void) {
  listeners.add(l);
  return () => listeners.delete(l);
}

export function useClarity() {
  return useSyncExternalStore(
    subscribe,
    () => {
      load();
      return state;
    },
    () => empty,
  );
}

export const toggleIn = (list: string[], id: string) => (list.includes(id) ? list.filter((x) => x !== id) : [...list, id]);

export function today() {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}
