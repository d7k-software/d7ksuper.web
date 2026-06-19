import themeConfig from "@/../themeConfig.js";

function getUserTheme() {
  try {
    return JSON.parse(localStorage.getItem("UserTheme") || "{}") || {};
  } catch (e) {
    return {};
  }
}

function pickValue() {
  for (let i = 0; i < arguments.length; i++) {
    if (arguments[i] != null) return arguments[i];
  }
  return null;
}

export function buildThemeSettingRequest(vm, overrides) {
  overrides = overrides || {};
  const stored = getUserTheme();
  return {
    layoutType: pickValue(
      overrides.layoutType,
      stored.layoutType,
      vm.$store.state.mainLayoutType
    ),
    themeColor: pickValue(
      overrides.themeColor,
      stored.themeColor,
      vm.$store.state.themePrimaryColor
    ),
    themeMode: pickValue(
      overrides.themeMode,
      stored.themeMode,
      vm.$store.state.theme
    ),
    navBarColor: pickValue(
      overrides.navBarColor,
      stored.navBarColor,
      themeConfig.navbarColor
    ),
    navbarType: pickValue(
      overrides.navbarType,
      stored.navbarType,
      themeConfig.navbarType
    ),
    footerType: pickValue(
      overrides.footerType,
      stored.footerType,
      themeConfig.footerType
    ),
    hideScrollToTop: pickValue(
      overrides.hideScrollToTop,
      stored.hideScrollToTop,
      themeConfig.hideScrollToTop
    ),
    themeAnimationType: pickValue(
      overrides.themeAnimationType,
      stored.themeAnimationType,
      themeConfig.routerTransition
    ),
    reduceSidebar: pickValue(
      overrides.reduceSidebar,
      stored.reduceSidebar,
      stored.ReduceSidebar,
      vm.$store.state.reduceButton
    ),
    rtl: pickValue(overrides.rtl, stored.rtl, stored.Rtl, themeConfig.rtl),
  };
}

let reduceSidebarSaveTimer = null;

export function persistReduceSidebar(vm, value) {
  const reduceSidebar = !!value;
  const request = buildThemeSettingRequest(vm, { reduceSidebar: reduceSidebar });
  const savedTheme = Object.assign({}, getUserTheme(), request);
  localStorage.setItem("UserTheme", JSON.stringify(savedTheme));

  clearTimeout(reduceSidebarSaveTimer);
  reduceSidebarSaveTimer = setTimeout(function () {
    vm.$http
      .post("v1/UserSetting/AddThemeSetting", request)
      .then(function (data) {
        const apiTheme =
          data.data && data.data.data != null ? data.data.data : data.data || {};
        localStorage.setItem(
          "UserTheme",
          JSON.stringify(Object.assign({}, apiTheme, request))
        );
      })
      .catch(function () {});
  }, 400);
}
