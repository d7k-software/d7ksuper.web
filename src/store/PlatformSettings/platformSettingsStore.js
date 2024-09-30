import fetchAx from "@/axios.js";
export default {
  namespaced: true,
  state: {
    platformSettings: [],
    platformSettingsfake: [
      {
        caption: "https://b2b.ucantay.com/img/logo.9f730e26.png",
        elementKey: "LOGO",
        id: 2,
      },
      {
        caption: "",
        elementKey: "COMPANYLOGO",
        id: 3,
      },
      {
        caption: "",
        elementKey: "COMPANYSELECT",
        id: 3,
      },
      {
        caption: "",
        elementKey: "SSS",
        id: 3,
      },
      {
        caption: "",
        elementKey: "PROFILE",
        id: 3,
      },
      {
        caption: "",
        elementKey: "COMPONENTTAB",
        id: 3,
      },
      {
        caption: "tekliftopla",
        elementKey: "ANASAYFA",
        id: 3,
      },
      {
        caption: "",
        elementKey: "LANGUAGE",
        id: 3,
      },
    ],
  },
  mutations: {
    setPlatformSettings(state, payload) {
      state.platformSettings = payload;
    },
  },
  getters: {
    getPlatformSettingByKey: (state) => (key) => {
      const platformSettings = state.platformSettingsfake.find((settings) => {
        return settings.elementKey == key;
      });
      return platformSettings;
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
