import fetchAx from "@/axios.js";
export default {
  namespaced: true,
  state: {
    scadaData: [],
    section: [],
    stand: [],
    plc: [],
    type: "",
    sectionConnectStatus: [],
  },
  mutations: {
    setPlc(state, payload) {
      console.log(payload);
      state.type = "plc";
    },
    getBack(state) {
      if (state.type == "stand") {
        state.stand = [];
        state.plc = [];
        state.type = "section";
      } else if (state.type == "plc") {
        state.plc = [];
        state.type = "stand";
      }
    },
    setStand(state, payload) {
      console.log(payload);
      state.type = "stand";
      state.stand = state.scadaData.filter((sec) => {
        return sec.PLC_KOD == payload.PLC_KOD;
      });
    },
    setScadaData(state, payload) {
      state.scadaData = payload;
    },
    setSection(state) {
      // state.section = [...new Set(state.scadaData.map((item) => item.BOLUM))];
      const section = [];
      state.scadaData.forEach((scada) => {
        if (!section.find((section) => section.PLC_KOD == scada.PLC_KOD)) {
          section.push({ BOLUM: scada.BOLUM, PLC_KOD: scada.PLC_KOD });
        }
      });
      state.section = section;
    },
    setSectionConnectStatus(state, payload) {
      console.log("payload :>> ", payload);
      const scada = [];
      payload.forEach((element) => {
        const matchedScada = state.scadaData.find((scada) => {
          return scada.PLC_KOD == element.erpStaffNo;
        });
        console.log("matchedScada :>> ", matchedScada);
        if (
          matchedScada &&
          !scada.find((scada) => {
            return scada.PLC_KOD == element.erpStaffNo;
          })
        ) {
          scada.push({
            BOLUM: matchedScada.BOLUM,
            PLC_KOD: matchedScada.PLC_KOD,
          });
        }
        console.log(scada);
      });
      state.sectionConnectStatus = scada;
    },
    setStandCode(state, payload) {
      state.standCode = paylaod;
    },
  },
  getters: {
    getSectionConnectStatus: (state) => state.sectionConnectStatus,
    getStand: (state) => state.stand,
    getSection: (state) => state.section,
    getType: (state) => state.type,
    getStandCode: (state) => state.standCode,
  },
  actions: {
    async fetchScada({ commit }) {
      const kriterler = {
        queryKey: "PLC_BolumleriGetir",
      };
      await fetchAx
        .post("v1/Dynamic/GetQueryReplaceData", kriterler)
        .then((response) => {
          console.log(JSON.parse(response.data.data.dataJson));
          commit("setScadaData", JSON.parse(response.data.data.dataJson));
          commit("setSection");
        })
        .catch((error) => {
          console.error("Error fetching data:", error);
        });
    },
    async fetchJobOrders({ state }, standCode) {
      const kriterler = {
        queryKey: "LogoUretimEmirleriniGetir",
        metin1: standCode,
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
