export default {
  namespaced: true,
  state: {
    navbarHeight: 0,
  },
  mutations: {
    setNavbarHeight(state, height) {
      state.navbarHeight = Math.max(0, Math.ceil(height));
    },
    resetNavbarHeight(state) {
      state.navbarHeight = 0;
    },
  },
  getters: {
    getNavbarHeight(state) {
      if (!state.navbarHeight) {
        return "0px";
      }
      return `${state.navbarHeight}px`;
    },
  },
  actions: {},
};
