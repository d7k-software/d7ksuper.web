export function isPlatformSettingEnabled(setting) {
  if (!setting) return false;
  return (
    setting.statu === true ||
    setting.statu === "true" ||
    setting.statu === 1
  );
}
