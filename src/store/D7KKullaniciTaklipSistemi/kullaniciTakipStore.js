import { comAxiosWithToken } from "../../utils/communucationApi";
import fetchAx from "@/axios.js";
export default {
  namespaced: true,
  state: {},
  mutations: {},
  getters: {},
  actions: {
    async getAllLog() {
      await comAxiosWithToken()
        .get(`/api/Logger/GetLogsByFilter`)
        .then((response) => {
          console.log(response);
        })
        .catch((error) => {});
    },
  },
};
