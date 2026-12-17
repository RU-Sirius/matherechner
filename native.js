// Weiche für die iOS-App (Capacitor-Hülle, Repo RootX-iOS). Im Browser ist isNative false und nichts hiervon greift.
const Cap = typeof window !== "undefined" ? window.Capacitor : undefined;
export const isNative = !!Cap?.isNativePlatform?.();

// Datei über das native Teilen-Menü ausgeben („In Dateien sichern“, AirDrop, Mail …).
// In der App-Webansicht funktionieren weder navigator.share mit Dateien noch Blob-Downloads.
export async function nativeShareFile(file) {
  const { Filesystem, Share } = Cap.Plugins;
  const bytes = new Uint8Array(await file.arrayBuffer());
  let bin = "";
  for (let i = 0; i < bytes.length; i += 0x8000) bin += String.fromCharCode(...bytes.subarray(i, i + 0x8000));
  const { uri } = await Filesystem.writeFile({ path: file.name, data: btoa(bin), directory: "CACHE" });
  try { await Share.share({ title: file.name, files: [uri] }); return "shared"; }
  catch (e) { if (/cancel/i.test(e?.message ?? "")) return "aborted"; throw e; }
}
