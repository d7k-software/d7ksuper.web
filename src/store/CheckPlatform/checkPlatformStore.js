import { getSelectedPlatform } from "../../utils/checkPlatform";
export default {
  namespaced: true,
  state: {
    selectedPlatform: getSelectedPlatform(),
    local: null,
    platformId: 9,
    currentDomain: null,
    currentPath: null,
  },
  getters: {
    getPlatformId: (state) => state.platformId,
    getSelectedPlatform: (state) => state.selectedPlatform,
  },
  mutations: {
    setselectedPlatform(state, payload) {
      state.selectedPlatform = payload;
      localStorage.setItem("selectedPlatform", payload);
    },
    setCurrentDomain(state, payload) {
      state.currentDomain = payload;
    },
    setCurrentPath(state, payload) {
      state.currentPath = payload;
    },
    setPlatform(state) {
      switch (state.currentDomain) {
        case "panel.d7ksuper.com":
          state.platformId = 9;
          break;
        case "dev-panel.d7ksuper.com":
          state.platformId = 9;
          break;
        case "b2b.ucantay.com":
          state.platformId = 11;
          break;
        default:
          state.platformId = 9;
      }
    },
  },
  actions: {
    checkPlatform({ commit, state }, payload) {
      var { currentDomain, currentPath } = payload;
      if (state.selectedPlatform) {
        currentDomain = state.selectedPlatform;
      }

      commit("setCurrentDomain", currentDomain);
      commit("setCurrentPath", currentPath);
      commit("setPlatform");
    },
  },
};
