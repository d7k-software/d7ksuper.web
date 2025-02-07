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
    getVardiyaListBas(state) {
      return state.vardiyaList.filter((item) => item.TIP === "BAS");
    },
    getVardiyaListBit(state) {
      return state.vardiyaList.filter((item) => item.TIP === "BIT");
    },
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
    fetchKullanılabilirlik({ commit }, payload) {
      console.log("payload :>> ", payload);
      let kriterler = {
        queryKey: "OEE_KullanaBilirlik",
        metin1: payload.tezgah,
        metin2: payload.bastarih,
        metin3: payload.endTarih,
      };
      return new Promise(async (resolve, reject) => {
        await fetchAx
          .post("v1/Dynamic/GetQueryReplaceData", kriterler)
          .then((response) => {
            const data = JSON.parse(response.data.data.dataJson);
            resolve(data[0].ORAN);
          })
          .catch((error) => {
            reject(error);
            console.error("Error fetching data:", error);
          });
      });
    },
    fetchPerformans({ commit }, payload) {
      console.log("payload :>> ", payload);
      let kriterler = {
        queryKey: "OEE_Performans",
        metin1: payload.tezgah,
        metin2: payload.bastarih,
        metin3: payload.endTarih,
      };
      return new Promise(async (resolve, reject) => {
        await fetchAx
          .post("v1/Dynamic/GetQueryReplaceData", kriterler)
          .then((response) => {
            const data = JSON.parse(response.data.data.dataJson);
            resolve(data[0].PERFORMANS);
          })
          .catch((error) => {
            reject(error);
            console.error("Error fetching data:", error);
          });
      });
    },
    fetchKalite({ commit }, payload) {
      console.log("payload :>> ", payload);
      let kriterler = {
        queryKey: "OEE_Kalite",
        metin1: payload.tezgah,
        metin2: payload.bastarih,
        metin3: payload.endTarih,
      };
      return new Promise(async (resolve, reject) => {
        await fetchAx
          .post("v1/Dynamic/GetQueryReplaceData", kriterler)
          .then((response) => {
            const data = JSON.parse(response.data.data.dataJson);
            resolve(data[0].KALITE);
          })
          .catch((error) => {
            reject(error);
            console.error("Error fetching data:", error);
          });
      });
    },
    fetchPlanliDuruslar({ commit }, payload) {
      console.log("payload :>> ", payload);
      let kriterler = {
        queryKey: "OEE_Planli_Duruslar",
        metin1: payload.tezgah,
        metin2: payload.bastarih,
        metin3: payload.endTarih,
      };
      return new Promise(async (resolve, reject) => {
        await fetchAx
          .post("v1/Dynamic/GetQueryReplaceData", kriterler)
          .then((response) => {
            const data = JSON.parse(response.data.data.dataJson);
            resolve(data);
          })
          .catch((error) => {
            reject(error);
            console.error("Error fetching data:", error);
          });
      });
    },
    fetchPlansizDuruslar({}, payload) {
      let kriterler = {
        queryKey: "OEE_Plansiz_Duruslar",
        metin1: payload.tezgah,
        metin2: payload.bastarih,
        metin3: payload.endTarih,
      };
      return new Promise(async (resolve, reject) => {
        await fetchAx
          .post("v1/Dynamic/GetQueryReplaceData", kriterler)
          .then((response) => {
            const data = JSON.parse(response.data.data.dataJson);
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
