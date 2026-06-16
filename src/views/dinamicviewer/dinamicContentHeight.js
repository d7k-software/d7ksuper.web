export function calcBoundaryHeight(wrapperEl, boundaryEl, minHeight = 200) {  if (!wrapperEl || !boundaryEl) {
    return Math.max(window.innerHeight - 200, minHeight);
  }

  const boundaryRect = boundaryEl.getBoundingClientRect();
  const wrapperRect = wrapperEl.getBoundingClientRect();
  const usedAbove = wrapperRect.top - boundaryRect.top;

  let ancestorSpacing = 0;
  let parent = wrapperEl.parentElement;
  while (parent && parent !== boundaryEl) {
    const style = window.getComputedStyle(parent);
    ancestorSpacing += parseFloat(style.marginBottom) || 0;
    ancestorSpacing += parseFloat(style.paddingBottom) || 0;
    parent = parent.parentElement;
  }

  let trailing = 0;
  let node = wrapperEl;
  while (node && node !== boundaryEl) {
    const nodeParent = node.parentElement;
    if (!nodeParent || nodeParent === boundaryEl) break;

    let sibling = node.nextElementSibling;
    while (sibling) {
      const style = window.getComputedStyle(sibling);
      if (
        style.display !== "none" &&
        style.position !== "fixed" &&
        style.position !== "absolute"
      ) {
        trailing += sibling.offsetHeight;
        trailing += parseFloat(style.marginTop) || 0;
        trailing += parseFloat(style.marginBottom) || 0;
      }
      sibling = sibling.nextElementSibling;
    }
    node = nodeParent;
  }

  return Math.max(
    Math.floor(
      boundaryEl.clientHeight - usedAbove - ancestorSpacing - trailing - 8
    ),
    minHeight
  );
}

export function calcContentAreaHeight(wrapperEl, minHeight = 200) {
  if (!wrapperEl) return minHeight;

  const contentArea = wrapperEl.closest(".content-area__content");
  if (!contentArea) {
    return Math.max(window.innerHeight - 200, minHeight);
  }

  return calcBoundaryHeight(wrapperEl, contentArea, minHeight);
}

export function updateBoundaryHeight(
  vm,
  refName,
  heightProp = "contentHeight",
  boundarySelector = ".content-area__content"
) {
  vm.$nextTick(() => {
    requestAnimationFrame(() => {
      const wrapperEl = vm.$refs[refName];
      if (!wrapperEl) return;

      const boundaryEl = wrapperEl.closest(boundarySelector);
      vm[heightProp] = calcBoundaryHeight(wrapperEl, boundaryEl);
    });
  });
}

export function updateContentHeight(vm, refName, heightProp = "contentHeight") {
  updateBoundaryHeight(vm, refName, heightProp, ".content-area__content");
}

export function setupContentAreaHeight(
  vm,
  refName,
  heightProp = "contentHeight",
  afterUpdate
) {
  const handler = () => {
    updateContentHeight(vm, refName, heightProp);
    if (afterUpdate) {
      afterUpdate.call(vm);
    }
  };

  vm._contentHeightResizeHandler = handler;
  window.addEventListener("resize", handler);

  if (typeof ResizeObserver !== "undefined") {
    vm.$nextTick(() => {
      const wrapperEl = vm.$refs[refName];
      if (!wrapperEl) return;
      const contentArea = wrapperEl.closest(".content-area__content");
      if (!contentArea) return;

      vm._contentAreaObserver = new ResizeObserver(handler);
      vm._contentAreaObserver.observe(contentArea);
    });
  }

  handler();
}

export function teardownContentAreaHeight(vm) {
  if (vm._contentHeightResizeHandler) {
    window.removeEventListener("resize", vm._contentHeightResizeHandler);
  }
  if (vm._contentAreaObserver) {
    vm._contentAreaObserver.disconnect();
  }
}
