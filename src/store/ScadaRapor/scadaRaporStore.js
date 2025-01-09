import fetchAx from "@/axios.js";

export default {
  namespaced: true,
  state: {
    raporData: null,
  },
  mutations: {
    setRaporData(state, payload) {
      state.raporData = payload;
    },
  },
  getters: {
    getRaporData: (state) => state.raporData,
  },
  actions: {
    fetchRaporData({ commit }, payload) {
      console.log("deneme :>> ");
      let kriterler = {
        queryKey: "ScadaOEEListele",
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
  },
};
