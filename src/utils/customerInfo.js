const CUSTOMER_INFO_CACHE_KEY = "CustomerInfoCache";

export function readCustomerInfoCache() {
  try {
    const raw = localStorage.getItem(CUSTOMER_INFO_CACHE_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch (e) {
    return null;
  }
}

export function isValidCustomerInfo(data) {
  if (!data || typeof data !== "object") return false;
  return Boolean(
    (data.logoUrl && String(data.logoUrl).trim()) ||
      (data.description && String(data.description).trim()) ||
      (data.caption && String(data.caption).trim())
  );
}

export function writeCustomerInfoCache(data) {
  try {
    if (isValidCustomerInfo(data)) {
      localStorage.setItem(CUSTOMER_INFO_CACHE_KEY, JSON.stringify(data));
    }
  } catch (e) {
    // sessiz geç
  }
}

export { CUSTOMER_INFO_CACHE_KEY };
