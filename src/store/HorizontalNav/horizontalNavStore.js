export default {
  namespaced: true,
  state: {
    navbarHeight: 0,
  },
  mutations: {
    setNavbarHeight(state, height) {
      state.navbarHeight = height - 70;
    },
  },
  getters: {
    getNavbarHeight(state) {
      if (state.navbarHeight > 40 || state.navbarHeight == -7) {
        return `calc(10.1rem + ${state.navbarHeight}px)`;
      } else {
        return `5.1rem`;
      }
    },
  },
  actions: {},
};
