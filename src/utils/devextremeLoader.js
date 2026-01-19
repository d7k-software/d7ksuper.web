/*=========================================================================================
  File Name: devextremeLoader.js
  Description: Lazy loading utility for Devextreme CSS
  Bu utility Devextreme CSS'lerini sadece gerektiğinde yükler
==========================================================================================*/

let devextremeCSSLoaded = false;

/**
 * Devextreme CSS'lerini lazy load eder
 * @returns {Promise} CSS'lerin yüklendiğine dair promise
 */
export function loadDevextremeCSS() {
  if (devextremeCSSLoaded) {
    return Promise.resolve();
  }

  return Promise.all([
    import(/* webpackChunkName: "devextreme-css" */ "devextreme/dist/css/dx.common.css"),
    import(/* webpackChunkName: "devextreme-css" */ "devextreme/dist/css/dx.light.css")
  ]).then(() => {
    devextremeCSSLoaded = true;
  });
}

// Vue plugin olarak kullanım için
export default {
  install(Vue) {
    Vue.prototype.$loadDevextremeCSS = loadDevextremeCSS;
  }
};