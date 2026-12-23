import fs from "fs";
import path from "path";

const SETTINGS_FILE = path.join(process.cwd(), "data", "store-settings-custom.json");

/**
 * Safely reads custom store settings from server disk.
 */
export function readCustomSettingsFromFile() {
  try {
    if (fs.existsSync(SETTINGS_FILE)) {
      const content = fs.readFileSync(SETTINGS_FILE, "utf8");
      if (content && content.trim()) {
        const parsed = JSON.parse(content);
        if (parsed && typeof parsed === "object") {
          return parsed;
        }
      }
    }
  } catch (err) {
    console.warn("> [SettingsFile] Could not read custom settings file:", err.message);
  }
  return {};
}

/**
 * Safely writes custom store settings to server disk.
 * Acts as an unbreakable fallback so that missing MySQL columns or permissions
 * never cause uploaded logos, favicons, or custom taglines to be lost.
 */
export function saveCustomSettingsToFile(newSettings) {
  if (!newSettings || typeof newSettings !== "object") return false;
  try {
    const dir = path.dirname(SETTINGS_FILE);
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }
    const current = readCustomSettingsFromFile();
    const merged = { ...current, ...newSettings };
    fs.writeFileSync(SETTINGS_FILE, JSON.stringify(merged, null, 2), "utf8");
    console.log(`> [SettingsFile] Persisted ${Object.keys(newSettings).length} settings to disk at: ${SETTINGS_FILE}`);
    return true;
  } catch (err) {
    console.warn("> [SettingsFile] Failed to save custom settings file:", err.message);
    return false;
  }
}

