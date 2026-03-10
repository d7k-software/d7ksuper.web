import { getSelectedPlatform } from "../../utils/checkPlatform";
import axios from "axios";
export default {
  namespaced: true,
  state: {
    selectedPlatform: getSelectedPlatform(),
    local: null,
    platformId: 30,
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
    setPlatform(state, payload) {
      state.platformId = payload;
    },
  },
  actions: {
    async checkPlatform({ commit, state }, payload) {
      var { currentDomain, currentPath } = payload;
      if (state.selectedPlatform) {
        currentDomain = state.selectedPlatform;
      }

      // Lokal geliştirme ortamında ve seçili platform yoksa
      // backend'e gereksiz/hataya düşen istek atmayalım.
      if (!state.selectedPlatform && currentDomain === "localhost") {
        console.warn(
          "[checkPlatform] localhost ortamında çalışıyorsunuz ve herhangi bir platform seçilmemiş. Varsayılan platformId kullanılacak."
        );
        commit("setCurrentDomain", currentDomain);
        commit("setCurrentPath", currentPath);
        // state.platformId zaten default 30; ekstra istek yapmadan çıkıyoruz.
        return;
      }

      commit("setCurrentDomain", currentDomain);
      commit("setCurrentPath", currentPath);

      try {
        const response = await axios.post(
          "https://dev-api.d7ksuper.com/api/v1/Account/GetPlatformKey?platform=" +
            currentDomain
        );
        commit("setPlatform", response.data.data);
      } catch (error) {
        console.log("Platform hatalı");
        // console.error("There was an error!", error);
      }
    },
  },
};
