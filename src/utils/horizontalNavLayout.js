const CONTENT_CLEARANCE_BUFFER = 2;

export function getHorizontalTopNavbarWrapper() {
  return (
    document.querySelector(".vx-navbar-wrapper.navbar-full") ||
    document.querySelector(".vx-navbar-wrapper:not(.nav-menu-wrapper)")
  );
}

export function getHorizontalMenuWrapper() {
  return document.querySelector(".nav-menu-wrapper");
}

export function isHorizontalMenuFixed() {
  const menuWrapper = getHorizontalMenuWrapper();
  if (!menuWrapper) return false;

  return window.getComputedStyle(menuWrapper).position === "fixed";
}

export function needsHorizontalNavSpacer(navbarType) {
  return navbarType === "sticky" || navbarType === "floating";
}

export function syncHorizontalTopNavbarOffset() {
  const wrapper = getHorizontalTopNavbarWrapper();
  if (!wrapper) return 0;

  const brandingRow = wrapper.querySelector(".navbar-branding-row");
  const rowBottom = brandingRow
    ? Math.ceil(brandingRow.getBoundingClientRect().bottom)
    : 0;
  const wrapperBottom = Math.ceil(wrapper.getBoundingClientRect().bottom);
  const bottom = Math.max(rowBottom, wrapperBottom, 62);

  document.documentElement.style.setProperty(
    "--horizontal-top-navbar-height",
    `${bottom}px`
  );

  return bottom;
}

export function measureHorizontalNavSpacerHeight(contentAreaEl) {
  syncHorizontalTopNavbarOffset();

  if (!isHorizontalMenuFixed()) {
    return 0;
  }

  if (!contentAreaEl) return 0;

  const menuWrapper = getHorizontalMenuWrapper();
  if (!menuWrapper) return 0;

  const areaTop = Math.ceil(contentAreaEl.getBoundingClientRect().top);
  const menuItems = menuWrapper.querySelector(".menu-items");
  const menuBottom = Math.ceil(
    (menuItems || menuWrapper).getBoundingClientRect().bottom
  );

  return Math.max(0, menuBottom - areaTop + CONTENT_CLEARANCE_BUFFER);
}

export function updateHorizontalNavLayout(vm) {
  const routerContent = vm.$refs.routerContent;
  if (routerContent) {
    routerContent.style.marginTop = "";
  }

  if (
    vm.mainLayoutType !== "horizontal" ||
    vm.windowWidth < 1200 ||
    !needsHorizontalNavSpacer(vm.navbarType)
  ) {
    vm.horizontalNavSpacerHeight = 0;
    document.documentElement.style.removeProperty("--horizontal-nav-spacer-height");
    return;
  }

  const contentArea = vm.$refs.contentArea;
  if (!contentArea) return;

  const height = measureHorizontalNavSpacerHeight(contentArea);
  vm.horizontalNavSpacerHeight = height;
  document.documentElement.style.setProperty(
    "--horizontal-nav-spacer-height",
    `${height}px`
  );
}

export function scheduleHorizontalNavLayoutUpdate(vm) {
  if (!vm || typeof vm.applyHorizontalNavLayout !== "function") return;

  vm.applyHorizontalNavLayout();

  vm.$nextTick(() => {
    vm.applyHorizontalNavLayout();
    requestAnimationFrame(() => {
      vm.applyHorizontalNavLayout();
    });
  });
}
