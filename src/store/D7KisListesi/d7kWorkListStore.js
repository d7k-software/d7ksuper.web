import fetchAx from "@/axios.js";
export default {
  namespaced: true,
  state: {
    workList: [],
    project: [],
  },
  mutations: {
    setWorkList(state, payload) {
      state.workList = payload;
    },
    setProjectList(state, payload) {
      state.project = payload;
    },
  },
  getters: {
    getWorkList(state) {
      return state.workList.map((work) => {
        console.log("work :>> ", work.PROJE);
        console.log("state.project :>> ", state.project);
        const projectName = state.project.find((project) => {
          console.log("project :>> ", project.EVRAKNO);
          return project.ARTNO == work.PROJE;
        });

        return {
          ...work,
          PROJE_ADI: projectName.PROJE_ADI_ASAMA_TANIMI || "",
        };
      });
    },
    getProject: (state) => state.project,
  },
  actions: {
    async fetchWorkList({ commit }) {
      let kriterler = {
        queryKey: "D7kIsListesiGetir",
      };
      await fetchAx
        .post("v1/Dynamic/GetQueryReplaceData", kriterler)
        .then((response) => {
          console.log("response :>> ", response);
          commit("setWorkList", JSON.parse(response.data.data.dataJson));
        })
        .catch((error) => {
          console.error("Error fetching data:", error);
        });
    },
    async fetchAllProject({ commit }) {
      let kriterler = {
        queryKey: "D7kProjeleriGetir",
      };
      await fetchAx
        .post("v1/Dynamic/GetQueryReplaceData", kriterler)
        .then((response) => {
          console.log("response :>> ", JSON.parse(response.data.data.dataJson));
          commit("setProjectList", JSON.parse(response.data.data.dataJson));
        })
        .catch((error) => {
          console.error("Error fetching data:", error);
        });
    },
    async fetchWorkListCustomerList({ commit }) {
      let kriterler = {
        queryKey: "OzelIsListesiMusteriGetir",
      };
      await fetchAx
        .post("v1/Dynamic/GetQueryReplaceData", kriterler)
        .then((response) => {
          console.log("response :>> ", JSON.parse(response.data.data.dataJson));
        })
        .catch((error) => {
          console.error("Error fetching data:", error);
        });
    },
  },
};
