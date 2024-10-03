import fetchAx from "@/axios.js";
export default {
  namespaced: true,
  state: {
    platformSettings: [],
  },
  mutations: {
    setPlatformSettings(state, payload) {
      state.platformSettings = payload;
    },
  },
  getters: {
    getPlatformSettingByKey: (state) => (key) => {
      const platformSettings = state.platformSettings.find((settings) => {
        return settings.elementKey == key;
      });
      return platformSettings;
    },
    getMainPage: (state) => {
      console.log("state. :>> ", state.platformSettings);
      const mainPage = state.platformSettings.find((settings) => {
        return settings.elementKey == "ANASAYFA";
      });
      return mainPage ? mainPage.caption : null;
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
          console.log("response :>> ", response);
          commit("setPlatformSettings", response.data);
        })
        .catch((error) => {
          console.error("Error fetching data:", error);
        });
    },
  },
};
