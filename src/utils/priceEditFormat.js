/**
 * Türkçe fiyat/tutar girişi: bindelik nokta, ondalık virgül, en fazla 2 ondalık hane.
 * Odak dışı: ondalık yalnızca varsa gösterilir (2.500,5 — zorunlu ,00 yok).
 */

export function parsePriceEditValue(text) {
  if (text == null || String(text).trim() === "") return 0;

  if (typeof text === "number" && Number.isFinite(text)) {
    return text;
  }

  let s = String(text).trim().replace(/\s/g, "");

  if (s.includes(",")) {
    s = s.replace(/\./g, "").replace(",", ".");
  } else if (s.includes(".")) {
    const dotCount = (s.match(/\./g) || []).length;
    if (!(dotCount === 1 && /^\d+\.\d{1,2}$/.test(s))) {
      s = s.replace(/\./g, "");
    }
  }

  const num = Number(s);
  return Number.isFinite(num) ? num : 0;
}

export function formatPriceEditDisplay(value, { maxDecimals = 2 } = {}) {
  const num = Number(value);
  if (!Number.isFinite(num) || num === 0) return "";

  return num.toLocaleString("tr-TR", {
    minimumFractionDigits: 0,
    maximumFractionDigits: maxDecimals,
  });
}

export function priceEditDraftFromNumber(value, maxDecimals = 2) {
  const num = Number(value);
  if (!Number.isFinite(num) || num === 0) return "";

  const fixed = num.toFixed(maxDecimals);
  const [intPart, decPart = ""] = fixed.split(".");
  const trimmedDec = decPart.replace(/0+$/, "");

  return trimmedDec ? `${intPart},${trimmedDec}` : intPart;
}

export function sanitizePriceEditDraft(text, maxDecimals = 2) {
  if (text == null) return "";

  let s = String(text).replace(/\s/g, "");

  if (s.includes(",")) {
    s = s.replace(/\./g, "");
  } else if (s.includes(".")) {
    const dotCount = (s.match(/\./g) || []).length;
    const digitsOnly = s.replace(/[^\d.]/g, "");
    if (dotCount === 1 && /^\d+\.\d{1,2}$/.test(digitsOnly)) {
      s = digitsOnly.replace(".", ",");
    } else {
      s = digitsOnly.replace(/\./g, "");
    }
  }

  s = s.replace(/[^\d,]/g, "");

  const commaIndex = s.indexOf(",");
  if (commaIndex === -1) return s;

  const intPart = s.slice(0, commaIndex);
  const decPart = s.slice(commaIndex + 1).replace(/,/g, "").slice(0, maxDecimals);

  if (commaIndex === 0) return decPart ? `0,${decPart}` : "0,";

  return decPart !== "" || s.endsWith(",")
    ? `${intPart},${decPart}`
    : intPart;
}
