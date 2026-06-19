/**
 * Tarayıcı önbelleği ve service worker kayıtlarını temizleyip
 * oturumu koruyarak sayfayı yeniden yükler (yeni sürüm almak için).
 * localStorage (oturum, tema, platform/müşteri önbelleği) korunur.
 */
export async function hardRefreshApp() {
  try {
    if ("caches" in window) {
      const keys = await caches.keys();
      await Promise.all(keys.map((key) => caches.delete(key)));
    }

    if ("serviceWorker" in navigator) {
      const registrations = await navigator.serviceWorker.getRegistrations();
      await Promise.all(registrations.map((reg) => reg.unregister()));
    }
  } catch (e) {
    // Temizlik başarısız olsa bile yenilemeye devam et
  }

  const url = new URL(window.location.href);
  url.searchParams.delete("_hardRefresh");
  url.searchParams.set("_hardRefresh", String(Date.now()));
  window.location.replace(url.toString());
}
