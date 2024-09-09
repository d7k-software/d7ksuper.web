import { comAxiosWithToken } from "../../utils/communucationApi";
import fetchAx from "@/axios.js";
export default {
  namespaced: true,
  state: {
    logs: [],
    myCompanyUsers: [],
  },
  mutations: {
    setLogs(state, payload) {
      state.logs = payload;
    },
    setMyCompanyUsers(state, payload) {
      state.myCompanyUsers = payload;
    },
  },
  getters: {
    getLogs(state) {
      return state.logs.slice().sort((a, b) => {
        return new Date(b.date) - new Date(a.date); // Tarihe göre sıralama
      });
    },
    getMyCompanyUsers: (state) => state.myCompanyUsers,
  },
  actions: {
    async getAllLog({ commit }) {
      await comAxiosWithToken()
        .get(`/api/Logger/GetLogsByFilter`)
        .then((response) => {
          console.log(response);
          commit("setLogs", response.data);
        })
        .catch((error) => {});
    },
    async getFilteredLog({ commit }, payload) {
      console.log(payload);
      const { firstDate, secondDate, traceID, userID } = payload;
      const url = "";
      firstDate ? (url = url + "StartDate=" + firstDate) : "";
      // await comAxiosWithToken()
      //   .get(`/api/Logger/GetLogsByFilter`)
      //   .then((response) => {
      //     console.log(response);
      //     commit("setLogs", response.data);
      //   })
      //   .catch((error) => {});
    },
    async getCompanyUsers({ commit }) {
      await fetchAx
        .get("/Management/MyCompanyUsers")
        .then((response) => {
          commit("setMyCompanyUsers", response.data);
        })
        .catch((error) => {
          console.error("Error fetching data:", error);
        });
    },
  },
};
