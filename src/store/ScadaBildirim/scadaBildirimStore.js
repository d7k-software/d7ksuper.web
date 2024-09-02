import fetchAx from "@/axios.js";
export default {
  namespaced: true,
  state: {},
  mutations: {},
  getters: {},
  actions: {
    async fetchScada() {
      console.log("deneme");
      const kriterler = {
        queryKey: "PLC_BolumleriGetir",
      };
      await fetchAx
        .post("v1/Dynamic/GetQueryReplaceData", kriterler)
        .then((response) => {
          console.log(JSON.parse(response.data.data.dataJson));
        })
        .catch((error) => {
          console.error("Error fetching data:", error);
        });
    },
  },
};
