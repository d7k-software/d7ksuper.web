import fetchAx from "@/axios.js";
export default {
  namespaced: true,
  state: {
    platformSettings: [],
    isLoad: true,
    mainPage: null,
  },
  mutations: {
    setPlatformSettings(state, payload) {
      state.platformSettings = payload;
    },
    setIsLoad(state, payload) {
      state.isLoad = payload;
    },
    setMainPage(state, payload) {
      state.mainPage = payload.find((settings) => {
        return settings.elementKey == "ANASAYFA";
      });
      state.isLoad = false;
    },
  },
  getters: {
    getIsLoad: (state) => state.isLoad,
    getPlatformSettingByKey: (state) => (key) => {
      const platformSettings = state.platformSettings.find((settings) => {
        return settings.elementKey == key;
      });
      return platformSettings;
    },
    getMainPage: (state) => {
      return state.mainPage ? state.mainPage.param : null;
    },
  },
  actions: {
    async fetchPlatformSettings({ rootState, commit }) {
      await fetchAx
        .get(
          "v2/Element/GetPlatformElements?platformId=" +
            rootState.checkPlatformStore.platformId
        )
        .then((response) => {
          commit("setPlatformSettings", response.data);
          commit("setMainPage", response.data);
        })
        .catch((error) => {
          commit("setIsLoad", false);
          console.error("Error fetching data:", error);
        });
    },
  },
};
