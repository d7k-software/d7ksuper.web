import fetchAx from "@/axios.js";

export default {
  namespaced: true,
  state: {
    raporData: null,
    vardiyaList: [],
  },
  mutations: {
    setRaporData(state, payload) {
      state.raporData = payload;
    },
    setVardiyaList(state, payload) {
      state.vardiyaList = payload;
    },
  },
  getters: {
    getRaporData: (state) => state.raporData,
    getVardiyaList: (state) => state.vardiyaList,
  },
  actions: {
    fetchRaporData({ commit }, payload) {
      console.log("payload :>> ", payload);
      let kriterler = {
        queryKey: "ScadaOEEListele",
        metin1: payload.BASTARIH,
        metin2: payload.BITTARIH,
        metin3: payload.BOLUMNO,
        metin4: payload.TEZGAHNO,
      };
      return new Promise(async (resolve, reject) => {
        await fetchAx
          .post("v1/Dynamic/GetQueryReplaceData", kriterler)
          .then((response) => {
            const data = JSON.parse(response.data.data.dataJson);
            commit("setRaporData", data[0]);
            resolve(data);
          })
          .catch((error) => {
            reject(error);
            console.error("Error fetching data:", error);
          });
      });
    },
    fetchScadaVardiya({ commit }, payload) {
      let kriterler = {
        queryKey: "ScadaRaporlamaVardiyaSecim",
      };
      return new Promise(async (resolve, reject) => {
        await fetchAx
          .post("v1/Dynamic/GetQueryReplaceData", kriterler)
          .then((response) => {
            const data = JSON.parse(response.data.data.dataJson);
            commit("setVardiyaList", data);
            resolve(data);
          })
          .catch((error) => {
            reject(error);
            console.error("Error fetching data:", error);
          });
      });
    },
  },
};
