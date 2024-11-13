import fetchAx from "@/axios.js";
export default {
  namespaced: true,
  state: {
    workList: [],
    project: [],
    customerList: [],
    systemList: [],
    workType: [],
    erpUserList: [],
    statuList: [],
    platformList: [],
    rowPlatformList: [],
    rowStageList: [],
    projectNameList: [],
    projectRows: [],
  },
  mutations: {
    resetProjectNameList(state, payload) {
      state.projectNameList = [];
    },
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
    setWorkType(state, payload) {
      state.workType = payload;
    },
    resetProjectList() {
      state.projectList = [];
    },
    setErpUserList(state, payload) {
      state.erpUserList = payload;
    },
    setStatuList(state, payload) {
      state.statuList = payload;
    },
    setPlatformList(state, payload) {
      state.platformList = payload;
    },
    setRowPlatformList(state, payload) {
      state.rowPlatformList = payload;
    },
    setRowStageList(state, payload) {
      state.rowStageList = payload;
    },
    setProjectNameList(state, payload) {
      state.projectNameList = payload;
    },
    setProjectRow(state, payload) {
      state.projectRows = payload;
    },
  },
  getters: {
    getWorkList(state) {
      return state.workList;
    },
    getProject: (state) => state.project,
    getCustomerList: (state) => state.customerList,
    getSystemList: (state) => state.systemList,
    getWorkType: (state) => state.workType,
    getErpUserList: (state) => state.erpUserList,
    getStatuList: (state) => state.statuList,
    getPlatformList: (state) => state.platformList,
    getRowPlatformList: (state) => state.rowPlatformList,
    getRowStageList: (state) => state.rowStageList,
    getProjectNameList: (state) => state.projectNameList,
    getProjectRow: (state) => state.projectRows,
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
    async searchProject({ commit }, payload) {
      let kriterler = {
        queryKey: "D7kProjeleriGetir",
        metin1: payload,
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
    // async fetchSystem({ commit }) {
    //   let kriterler = {
    //     queryKey: "D7KSistemleri",
    //   };
    //   await fetchAx
    //     .post("v1/Dynamic/GetQueryReplaceData", kriterler)
    //     .then((response) => {
    //       commit("setSystemList", JSON.parse(response.data.data.dataJson));
    //     })
    //     .catch((error) => {
    //       console.error("Error fetching data:", error);
    //     });
    // },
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
      var jsonconvert = JSON.stringify(jsonValue);
      let request = {
        FunctionName: "d7kRun",
        MacroName: "D7KSUP007",
        JsonParams: jsonconvert,
        MacroKey: "IsListesiKaydet",
      };
      return new Promise(async (resolve, reject) => {
        try {
          await fetchAx
            .post("Com/RunMacroWithAuth", request)
            .then((response) => {
              console.log("response :>> ", response);
              if (response.status == 200) {
                if (response.data.succeeded == false) {
                  let error = {
                    color: "danger",
                    title: "Api Hatası",
                    text: response.data.message,
                    position: "top-center",
                  };
                  reject(error);
                } else {
                  console.log("response :>> ", response);
                  let success = {
                    color: "success",
                    text: "İşlem Başarılı...",
                    position: "bottom-center",
                  };
                  resolve(success);
                }
              } else {
                let error = {
                  color: "danger",
                  title: "Api Hatası",
                  text: response.data.message,
                  position: "top-center",
                };
                reject(error);
              }
            });
        } catch (e) {
          console.log("error :>> ", e);
          let error = {
            color: "danger",
            title: "Web Hatası",
            text: "Web tarafın bir sorun oluştu sistem yöneticiniz ile görüşünüz.!",
            acceptText: "Kapat",
            accept: null,
          };
          reject(error);

          // commit("setErrorStatus", error);
        }
      });
    },
    async fetchSystemList({ commit }) {
      const kriterler = {
        metin1: "GECOUST",
        metin2: "!ISL000001",
        queryKey: "DinamikGrupDataGetir",
      };
      await fetchAx
        .post("v1/Dynamic/GetQueryReplaceData", kriterler)
        .then((response) => {
          commit("setSystemList", JSON.parse(response.data.data.dataJson));
          console.log("response :>> ", response);
        })
        .catch((error) => {
          console.error("Error fetching data:", error);
        });
    },
    async fetchWorkType({ commit }) {
      const kriterler = {
        metin1: "GECOUST",
        metin2: "!ISL000002",
        queryKey: "DinamikGrupDataGetir",
      };
      await fetchAx
        .post("v1/Dynamic/GetQueryReplaceData", kriterler)
        .then((response) => {
          commit("setWorkType", JSON.parse(response.data.data.dataJson));
          console.log("work work work:>> ", response);
        })
        .catch((error) => {
          console.error("Error fetching data:", error);
        });
    },
    async saveProject({ commit }, payload) {
      console.log("payload :>> ", payload);
      const data = {
        EVRAKNO: payload.EVRAKNO || "",
        PROJE_ADI: payload.name,
        PLATFORM: payload.platform,
        ONCELIK: Number(payload.priority),
        PROJE_DURUMU: payload.statu,
        PROJE_ACIKLAMASI: payload.description,
        MUSTERIKODU: payload.customer.KOD,
        MUSTERIKODU_AD: payload.customer.AD,
        TALEP_EDEN_KISI: payload.requester,
        BASTARIH: payload.startDate,
        BITTARIH: payload.endDate,
        PROJE_TERMIN: payload.deadLine,
        TAMAMLANMA_TARIHI: "",
        ONGORULEN_PROJE_SURESI_SAAT: payload.priority,
        PROJE_SORUMLUSU: payload.responsible,
        SATIRLAR: [],
      };
      var jsonconvert = JSON.stringify(data);
      let request = {
        FunctionName: "d7kRun",
        MacroName: "D7KSUP007",
        JsonParams: jsonconvert,
        MacroKey: "D7KProjeKaydet",
      };
      return new Promise(async (resolve, reject) => {
        try {
          await fetchAx
            .post("Com/RunMacroWithAuth", request)
            .then((response) => {
              console.log("response :>> ", response);
              if (response.status == 200) {
                if (response.data.succeeded == false) {
                  let error = {
                    color: "danger",
                    title: "Api Hatası",
                    text: response.data.message,
                    position: "top-center",
                  };
                  reject(error);
                } else {
                  console.log("response :>> ", response);
                  let success = {
                    color: "success",
                    text: "İşlem Başarılı...",
                    position: "bottom-center",
                  };
                  resolve(success);
                }
              } else {
                let error = {
                  color: "danger",
                  title: "Api Hatası",
                  text: response.data.message,
                  position: "top-center",
                };
                reject(error);
              }
            });
        } catch (e) {
          console.log("error :>> ", e);
          let error = {
            color: "danger",
            title: "Web Hatası",
            text: "Web tarafın bir sorun oluştu sistem yöneticiniz ile görüşünüz.!",
            acceptText: "Kapat",
            accept: null,
          };
          reject(error);

          // commit("setErrorStatus", error);
        }
      });
    },
    async fetchErpUser({ commit }) {
      let kriterler = {
        queryKey: "ErpUserGetir",
      };
      await fetchAx
        .post("v1/Dynamic/GetQueryReplaceData", kriterler)
        .then((response) => {
          console.log("response :>> ", response);
          commit("setErpUserList", JSON.parse(response.data.data.dataJson));
        })
        .catch((error) => {
          console.error("Error fetching data:", error);
        });
    },
    async fetchStatuList({ commit }) {
      const kriterler = {
        metin1: "GECOUST",
        metin2: "!ZU_PRJ002",
        queryKey: "DinamikGrupDataGetir",
      };
      await fetchAx
        .post("v1/Dynamic/GetQueryReplaceData", kriterler)
        .then((response) => {
          commit("setStatuList", JSON.parse(response.data.data.dataJson));
          console.log("work work work:>> ", response);
        })
        .catch((error) => {
          console.error("Error fetching data:", error);
        });
    },
    async fetchPlatformList({ commit }) {
      const kriterler = {
        metin1: "GECOUST",
        metin2: "!ZU_PRJ001",
        queryKey: "DinamikGrupDataGetir",
      };
      await fetchAx
        .post("v1/Dynamic/GetQueryReplaceData", kriterler)
        .then((response) => {
          commit("setPlatformList", JSON.parse(response.data.data.dataJson));
          console.log("work work work:>> ", response);
        })
        .catch((error) => {
          console.error("Error fetching data:", error);
        });
    },
    async fetchRowPlatformList({ commit }) {
      const kriterler = {
        metin1: "GECOUST",
        metin2: "!ZU_PRJ005",
        queryKey: "DinamikGrupDataGetir",
      };
      await fetchAx
        .post("v1/Dynamic/GetQueryReplaceData", kriterler)
        .then((response) => {
          commit("setRowPlatformList", JSON.parse(response.data.data.dataJson));
          console.log("work work work:>> ", response);
        })
        .catch((error) => {
          console.error("Error fetching data:", error);
        });
    },
    async fetchRowStageList({ commit }) {
      const kriterler = {
        metin1: "GECOUST",
        metin2: "!ZU_PRJ002",
        queryKey: "DinamikGrupDataGetir",
      };
      await fetchAx
        .post("v1/Dynamic/GetQueryReplaceData", kriterler)
        .then((response) => {
          commit("setRowStageList", JSON.parse(response.data.data.dataJson));
        })
        .catch((error) => {
          console.error("Error fetching data:", error);
        });
    },
    async searchProjectName({ commit }, payload) {
      let kriterler = {
        queryKey: "D7kProjeleriGetirProjeAdi",
        metin1: payload,
      };
      await fetchAx
        .post("v1/Dynamic/GetQueryReplaceData", kriterler)
        .then((response) => {
          console.log("response :>> ", response);
          commit("setProjectNameList", JSON.parse(response.data.data.dataJson));
        })
        .catch((error) => {
          console.error("Error fetching data:", error);
        });
    },
    async fetchRows({ commit }, payload) {
      let kriterler = {
        queryKey: "D7kProjeleriGetirProjeSatirlari",
        metin1: payload,
      };
      await fetchAx
        .post("v1/Dynamic/GetQueryReplaceData", kriterler)
        .then((response) => {
          console.log("response :>> ", response);
          commit("setProjectRow", JSON.parse(response.data.data.dataJson));
        })
        .catch((error) => {
          console.error("Error fetching data:", error);
        });
    },
  },
};
