import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

const MORSE: Record<string, string> = {
  A: ".-",   B: "-...", C: "-.-.", D: "-..",  E: ".",
  F: "..-.", G: "--.",  H: "....", I: "..",   J: ".---",
  K: "-.-",  L: ".-..", M: "--",  N: "-.",   O: "---",
  P: ".--.", Q: "--.-", R: ".-.", S: "...",  T: "-",
  U: "..-",  V: "...-", W: ".--", X: "-..-", Y: "-.--",
  Z: "--..", " ": "/",
  "0": "-----", "1": ".----", "2": "..---", "3": "...--",
  "4": "....-", "5": ".....", "6": "-....", "7": "--...",
  "8": "---..", "9": "----.",
}

export function toMorse(text: string): string {
  return text
    .toUpperCase()
    .split("")
    .map((c) => MORSE[c] ?? "")
    .filter(Boolean)
    .join(" ")
}

export function randomFrom<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)]
}

export function clamp(val: number, min: number, max: number) {
  return Math.min(Math.max(val, min), max)
}

export function lerp(a: number, b: number, t: number) {
  return a + (b - a) * t
}

export function formatTime(seconds: number): string {
  const m = Math.floor(seconds / 60)
  const s = seconds % 60
  return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`
}

export const GLITCH_CHARS = "!<>-_\\/[]{}—=+*^?#________░▒▓0123456789ABCDEFabcdef"
