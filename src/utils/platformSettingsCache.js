import { isPlatformSettingEnabled } from "@/utils/platformSettingEnabled";

const PLATFORM_SETTINGS_CACHE_KEY = "PlatformSettingsCache";

export function readPlatformSettingsCache() {
  try {
    const raw = localStorage.getItem(PLATFORM_SETTINGS_CACHE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch (e) {
    return [];
  }
}

export function writePlatformSettingsCache(data) {
  try {
    if (Array.isArray(data) && data.length) {
      localStorage.setItem(PLATFORM_SETTINGS_CACHE_KEY, JSON.stringify(data));
    }
  } catch (e) {
    // sessiz geç
  }
}

export function getCachedPlatformSettingByKey(key) {
  return (
    readPlatformSettingsCache().find(
      (settings) => settings.elementKey === key
    ) || null
  );
}

export function isCachedPlatformSettingEnabled(key) {
  return isPlatformSettingEnabled(getCachedPlatformSettingByKey(key));
}

export { PLATFORM_SETTINGS_CACHE_KEY };
