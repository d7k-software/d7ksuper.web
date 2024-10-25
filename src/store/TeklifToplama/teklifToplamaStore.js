import fetchAx from "@/axios.js";
export default {
  namespaced: true,
  state: {
    customers: [
      {
        title: "Müşteriler",
        group: [],
      },
      {
        title: "Potansiyel Müşteriler",
        group: [],
      },
    ],
    paraBirimleri: [],
    vade: [],
    contacts: [],
  },
  mutations: {
    setContacts(state, payload) {
      state.contacts = payload;
    },
    setCustomers(state, payload) {
      state.customers[0].group = payload;
    },
    setPotansiyelCustomer(state, payload) {
      state.customers[1].group = payload;
    },
    setParaBirimleri(state, payload) {
      state.paraBirimleri = payload;
    },
    setVade(state, payload) {
      state.vade = payload;
    },
  },
  getters: {
    getCustomers: (state) => state.customers,
    getParaBirimleri: (state) => state.paraBirimleri,
    getVade: (state) => state.vade,
    getContacts: (state) => state.contacts,
  },
  actions: {
    async paraBirimleriniGetir({ commit }) {
      let kriterler = {
        queryKey: "ParaBirimleriniGetir",
      };
      await fetchAx
        .post("v1/Dynamic/GetQueryReplaceData", kriterler)
        .then((response) => {
          console.log(
            "para birimi :>> ",
            JSON.parse(response.data.data.dataJson)
          );
          if (response.status == 200) {
            commit("setParaBirimleri", JSON.parse(response.data.data.dataJson));
          }
        })
        .catch((error) => {
          console.error("Error fetching data:", error);
        });
    },
    async vadeGetir({ commit }) {
      let kriterler = {
        queryKey: "TeklifToplamaMaliyetlendirmeVadeGetir",
      };
      await fetchAx
        .post("v1/Dynamic/GetQueryReplaceData", kriterler)
        .then((response) => {
          console.log("vade  :>> ", JSON.parse(response.data.data.dataJson));
          if (response.status == 200) {
            commit("setVade", JSON.parse(response.data.data.dataJson));
          }
        })
        .catch((error) => {
          console.error("Error fetching data:", error);
        });
    },
    async fetchGetCustomers({ commit }) {
      let kriterler = {
        queryKey: "GetCustomers",
      };
      await fetchAx
        .post("v1/Dynamic/GetQueryReplaceData", kriterler)
        .then((response) => {
          console.log("response :>> ", response);
          if (response.status == 200) {
            commit("setCustomers", JSON.parse(response.data.data.dataJson));
          }
        })
        .catch((error) => {
          console.error("Error fetching data:", error);
        });
      kriterler = {
        queryKey: "PotansiyelMusteriListeleme",
      };
      await fetchAx
        .post("v1/Dynamic/GetQueryReplaceData", kriterler)
        .then((response) => {
          console.log("response :>> ", JSON.parse(response.data.data.dataJson));
          if (response.status == 200) {
            commit(
              "setPotansiyelCustomer",
              JSON.parse(response.data.data.dataJson)
            );
          }
          // commit("setCustomers", JSON.parse(response.data.data.dataJson));
        })
        .catch((error) => {
          console.error("Error fetching data:", error);
        });
    },
    async addPotentialCustomer({ dispatch, commit }, payload) {
      let request = {
        FunctionName: "d7kRun",
        MacroName: "D7KSUP007",
        JsonParams: JSON.stringify(payload),
        MacroKey: "PotansiyelMusteriEkle",
      };
      return new Promise(async (resolve, reject) => {
        try {
          await fetchAx
            .post("Com/RunMacroWithAuth", request)
            .then(async (response) => {
              console.log("response :>> ", JSON.parse(response.data.data));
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
                  let success = {
                    color: "success",
                    text: "İşlem Başarılı...",
                    position: "bottom-center",
                  };
                  await dispatch("fetchGetCustomers");
                  resolve({
                    success: success,
                    data: JSON.parse(response.data.data).data,
                  });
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
        } catch {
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
    async getContacts({ commit }, payload) {
      var request = {
        queryKey: "GetContactsByCustomer",
        metin1: payload,
      };
      var response = await fetchAx.post(
        "v1/Dynamic/GetQueryReplaceData",
        request
      );
      if (response.status == 200) {
        commit("setContacts", JSON.parse(response.data.data.dataJson));
      }
    },
    // async addContact({}, payload) {
    //   return new Promise(async (resolve, reject) => {
    //     try {
    //       let request = {
    //         FunctionName: "d7kRun",
    //         MacroName: "D7KSUP007",
    //         JsonParams: JSON.stringify(payload),
    //         MacroKey: "KontaktOlustur",
    //       };
    //       await fetchAx
    //         .post("Com/RunMacroWithAuths", request)
    //         .then((response) => {
    //           console.log("eklendi :>> ", JSON.parse(response.data.data));
    //           resolve(JSON.parse(response.data.data).data); // Resolve ile veriyi döndürüyorsun
    //         });
    //     } catch (error) {
    //       let err = {
    //         color: "danger",
    //         title: "Web Hatası",
    //         text: "Web tarafında bir sorun oluştu sistem yöneticiniz ile görüşünüz.!",
    //         acceptText: "Kapat",
    //         accept: null,
    //       };
    //       reject(err); // Reject ile hata döndürüyorsun
    //     }
    //   });
    // },
    async addContact({}, payload) {
      let request = {
        FunctionName: "d7kRun",
        MacroName: "D7KSUP007",
        JsonParams: JSON.stringify(payload),
        MacroKey: "KontaktOlustur",
      };
      return new Promise(async (resolve, reject) => {
        try {
          await fetchAx
            .post("Com/RunMacroWithAuth", request)
            .then(async (response) => {
              console.log("response :>> ", JSON.parse(response.data.data));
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
                  let success = {
                    color: "success",
                    text: "İşlem Başarılı...",
                    position: "bottom-center",
                  };
                  resolve({
                    success: success,
                    data: JSON.parse(response.data.data).data,
                  });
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
        } catch {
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
  },
};
