import fetchAx from "@/axios.js";
import {
  readPlatformSettingsCache,
  writePlatformSettingsCache,
} from "@/utils/platformSettingsCache";

const cachedPlatformSettings = readPlatformSettingsCache();
const cachedMainPage =
  cachedPlatformSettings.find((settings) => settings.elementKey == "D7K") ||
  null;

function resolveMainPage(settings) {
  if (!Array.isArray(settings) || !settings.length) return cachedMainPage;
  return (
    settings.find((item) => item.elementKey == "D7K") || cachedMainPage
  );
}

export default {
  namespaced: true,
  state: {
    platformSettings: cachedPlatformSettings,
    isLoad: cachedPlatformSettings.length === 0,
    mainPage: cachedMainPage,
    tabs: [],
  },
  mutations: {
    setPlatformSettings(state, payload) {
      if (!Array.isArray(payload) || !payload.length) {
        state.isLoad = false;
        return;
      }
      state.platformSettings = payload;
      writePlatformSettingsCache(payload);
    },
    setIsLoad(state, payload) {
      state.isLoad = payload;
    },
    setTabs(state, tabs) {
      state.tabs = tabs;
    },
    setMainPage(state, payload) {
      state.mainPage = resolveMainPage(payload);
      state.isLoad = false;
    },
  },
  getters: {
    getTabs: (state) => state.tabs,
    getIsLoad: (state) => state.isLoad,
    getPlatformSettingByKey: (state) => (key) => {
      const fromState = state.platformSettings.find(
        (settings) => settings.elementKey == key
      );
      if (fromState) return fromState;
      return readPlatformSettingsCache().find(
        (settings) => settings.elementKey == key
      );
    },
    getMainPage: (state) => {
      if (state.mainPage && state.mainPage.param) return state.mainPage.param;
      const cached = readPlatformSettingsCache().find(
        (settings) => settings.elementKey == "D7K"
      );
      return cached ? cached.param : null;
    },
  },
  actions: {
    async tabFind({ state }, compKey) {
      return new Promise(async (resolve) => {
        let tabIndex = state.tabs.findIndex(
          (s) => s && s.icon && s.icon === compKey
        );
        if (tabIndex < 0) {
          tabIndex = state.tabs.findIndex(
            (s) => s && s.tabId && s.tabId.slice(0, -1) == compKey
          );
        }
        resolve(tabIndex);
      });
    },
    async fetchPlatformSettings({ rootState, commit, state }) {
      let url =
        "v2/Element/GetPlatformElements?platformId=" +
        rootState.checkPlatformStore.platformId;

      if (
        rootState.signalRStore.myUser &&
        rootState.signalRStore.myUser.email === "becoca_25@hotmail.com"
      ) {
        url += "&email=becoca_25@hotmail.com";
      }
      await fetchAx
        .get(url)
        .then((response) => {
          const data = response.data;
          if (Array.isArray(data) && data.length) {
            commit("setPlatformSettings", data);
            commit("setMainPage", data);
          } else {
            commit("setIsLoad", false);
          }
        })
        .catch((error) => {
          commit("setIsLoad", false);
          console.error("Error fetching data:", error);
        });
    },
  },
};
