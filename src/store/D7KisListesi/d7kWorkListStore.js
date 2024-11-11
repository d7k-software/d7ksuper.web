import fetchAx from "@/axios.js";
export default {
  namespaced: true,
  state: {
    workList: [],
    project: [],
    customerList: [],
    systemList: [],
  },
  mutations: {
    setWorkList(state, payload) {
      state.workList = payload;
    },
    setProjectList(state, payload) {
      state.project = payload;
    },
    setCustomerList(state, payload) {
      state.customerList = payload;
    },
    setSystemList(state, payload) {
      state.systemList = payload;
    },
  },
  getters: {
    getWorkList(state) {
      return state.workList.map((work) => {
        const projectName = state.project.find((project) => {
          return project.ARTNO == work.PROJE;
        });
        return {
          ...work,
          PROJE_ADI: projectName.PROJE_ADI_ASAMA_TANIMI || "",
        };
      });
    },
    getProject: (state) => state.project,
    getCustomerList: (state) => state.customerList,
    getSystemList: (state) => state.systemList,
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
          commit("setCustomerList", JSON.parse(response.data.data.dataJson));
        })
        .catch((error) => {
          console.error("Error fetching data:", error);
        });
    },
    async fetchSystem({ commit }) {
      let kriterler = {
        queryKey: "D7KSistemleri",
      };
      await fetchAx
        .post("v1/Dynamic/GetQueryReplaceData", kriterler)
        .then((response) => {
          commit("setSystemList", JSON.parse(response.data.data.dataJson));
        })
        .catch((error) => {
          console.error("Error fetching data:", error);
        });
    },
    async saveWork({ rootState }, payload) {
      console.log("payload :>> ", payload);
      const jsonValue = {
        EVRAKNO: "",
        CH_KODU: payload.customer.KOD,
        SISTEM: payload.system.KOD,
        PROJE: payload.project.ARTNO,
        ACIKLAMA: payload.description,
        OLUSTURAN: rootState.signalRStore.myUser.erpUserName,
        CALISMA_TIPI: payload.workType,
        PERSONEL_SAAT: payload.workHour,
        BASTARIH: "2024/11/06",
        REVIZE_SAAT: "",
        MASRAF_SAAT: "",
      };
      console.log("jsonValue :>> ", jsonValue);
      var jsonconvert = JSON.stringify(jsonValue);
      var request = {
        FunctionName: "d7kRun",
        MacroName: "D7KSUP007",
        JsonParams: jsonconvert,
        MacroKey: "IsListesiKaydet",
      };
      await fetchAx
        .post("Com/RunMacroWithAuth", request)
        .then((response) => {
          console.log(response);
        })
        .catch((err) => {
          console.error(err);
        });
      // let request = {
      //   FunctionName: "d7kRun",
      //   MacroName: "D7KSUP007",
      //   JsonParams: JSON.stringify(jsonValue),
      //   MacroKey: "IsListesiKaydet",
      // };
      // return new Promise(async (resolve, reject) => {
      //   try {
      //     await fetchAx
      //       .post("Com/RunMacroWithAuth", request)
      //       .then((response) => {
      //         console.log("response :>> ", response);
      //         if (response.status == 200) {
      //           if (response.data.succeeded == false) {
      //             let error = {
      //               color: "danger",
      //               title: "Api Hatası",
      //               text: response.data.message,
      //               position: "top-center",
      //             };
      //             reject(error);
      //           } else {
      //             console.log("response :>> ", response);
      //             let success = {
      //               color: "success",
      //               text: "İşlem Başarılı...",
      //               position: "bottom-center",
      //             };
      //             resolve(success);
      //           }
      //         } else {
      //           let error = {
      //             color: "danger",
      //             title: "Api Hatası",
      //             text: response.data.message,
      //             position: "top-center",
      //           };
      //           reject(error);
      //         }
      //       });
      //   } catch (e) {
      //     console.log("error :>> ", e);
      //     let error = {
      //       color: "danger",
      //       title: "Web Hatası",
      //       text: "Web tarafın bir sorun oluştu sistem yöneticiniz ile görüşünüz.!",
      //       acceptText: "Kapat",
      //       accept: null,
      //     };
      //     reject(error);

      //     // commit("setErrorStatus", error);
      //   }
      // });
    },
  },
};
