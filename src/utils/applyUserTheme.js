function pickThemeField(themeData, ...keys) {
  for (const key of keys) {
    if (themeData[key] != null) return themeData[key];
  }
  return null;
}

export function applyUserTheme(vm, themeData) {
  if (!themeData) return;

  if (themeData.footerType != null) {
    if (typeof vm.updateFooter === "function") {
      vm.updateFooter(themeData.footerType);
    } else {
      vm.$emit("updateFooter", themeData.footerType);
    }
  }

  if (themeData.layoutType != null) {
    vm.$store.commit("UPDATE_MAIN_LAYOUT_TYPE", themeData.layoutType);
  }

  if (themeData.navbarType != null) {
    if (typeof vm.updateNavbar === "function") {
      vm.updateNavbar(themeData.navbarType);
    } else {
      vm.$emit("updateNavbar", themeData.navbarType);
    }
  }

  if (themeData.navBarColor != null) {
    if (typeof vm.updateNavbarColor === "function") {
      vm.updateNavbarColor(themeData.navBarColor);
    } else {
      vm.$emit("updateNavbarColor", themeData.navBarColor);
    }
  }

  if (themeData.themeAnimationType != null) {
    if (typeof vm.updateRouterTransition === "function") {
      vm.updateRouterTransition(themeData.themeAnimationType);
    } else {
      vm.$emit("updateRouterTransition", themeData.themeAnimationType);
    }
  }

  if (themeData.themeMode != null) {
    vm.$store.dispatch("updateTheme", themeData.themeMode);
  }

  if (themeData.themeColor != null) {
    vm.$store.commit("UPDATE_PRIMARY_COLOR", themeData.themeColor);
    vm.$vs.theme({
      primary: themeData.themeColor,
    });
  }

  const hideScrollToTop = pickThemeField(
    themeData,
    "hideScrollToTop",
    "HideScrollToTop"
  );
  if (hideScrollToTop != null) {
    if (typeof vm.toggleHideScrollToTop === "function") {
      vm.toggleHideScrollToTop(hideScrollToTop);
    } else {
      vm.$emit("toggleHideScrollToTop", hideScrollToTop);
    }
  }

  const reduceSidebar = pickThemeField(
    themeData,
    "reduceSidebar",
    "ReduceSidebar"
  );
  if (reduceSidebar != null) {
    vm.$store.commit("TOGGLE_REDUCE_BUTTON", !!reduceSidebar);
  }

  const rtl = pickThemeField(themeData, "rtl", "Rtl");
  if (rtl != null) {
    vm.$vs.rtl = !!rtl;
  }
}
