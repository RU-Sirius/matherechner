// Erscheinungsbild: „system“ (folgt iOS/macOS), „light“ (Design Klar) oder „dark“ (Design Nacht).
// index.html setzt data-theme schon vor dem ersten Zeichnen (kein Aufblitzen); hier: Umschalten und Systemwechsel.
import { isNative } from "./native.js";

const KEY = "mx:theme";
const store = typeof window !== "undefined" ? window.localStorage : null;
const mq = typeof window !== "undefined" && window.matchMedia ? window.matchMedia("(prefers-color-scheme: dark)") : null;

export const themeSetting = () => { const v = store?.getItem(KEY); return v === "light" || v === "dark" ? v : "system"; };
export const resolvedTheme = (t = themeSetting()) => (t === "system" ? (mq?.matches ? "dark" : "light") : t);

export function applyTheme() {
  const dark = resolvedTheme() === "dark";
  const root = document.documentElement;
  root.dataset.theme = dark ? "dark" : "light";
  // Browserleiste / Statusleiste an den Hintergrund anpassen
  const bg = getComputedStyle(root).getPropertyValue("--bg").trim() || (dark ? "#0d1015" : "#f4f5f7");
  document.querySelectorAll('meta[name="theme-color"]').forEach((m) => { m.removeAttribute("media"); m.setAttribute("content", bg); });
  // iOS-App: helle Schrift in der Statusleiste bei dunklem Design (Style „DARK“ = für dunklen Hintergrund)
  if (isNative) window.Capacitor?.Plugins?.StatusBar?.setStyle?.({ style: dark ? "DARK" : "LIGHT" }).catch?.(() => {});
}

export function setTheme(v, onChange) {
  if (v === "system") store?.removeItem(KEY); else store?.setItem(KEY, v);
  applyTheme(); onChange?.();
}

// Wechselt das System das Erscheinungsbild (z. B. abends automatisch), zieht die App mit, solange „System“ gewählt ist.
export function watchSystemTheme(onChange) {
  mq?.addEventListener?.("change", () => { if (themeSetting() === "system") { applyTheme(); onChange?.(); } });
}
