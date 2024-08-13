import fetchAx from "@/axios.js";
import { comAxiosWithToken } from "../../utils/communucationApi";
export default {
  namespaced: true,
  state: {
    users: [],
  },
  mutations: {
    setUsers(state, payload) {
      state.users = payload;
    },
    addCustomerSupInList(state, payload) {
      payload.forEach((element) => {
        state.users.forEach((user) => {
          if (Number(user.d7K_ID) === Number(element.d7K_Id)) {
            user.isAgent = true;
          }
        });
      });
    },
  },
  getters: {
    getUsers: (state) => state.users.sort((a, b) => b.isAgent - a.isAgent),
  },
  actions: {
    async getAllUsers({ commit }) {
      await comAxiosWithToken()
        .get(`/api/Agent`)
        .then((response) => {
          commit("setUsers", response.data);
        })
        .catch((error) => {});
    },
    async addCustomerSupport({ commit }, payload) {
      try {
        await comAxiosWithToken()
          .post("/api/Agent", payload)
          .then((response) => {});
        commit("addCustomerSupInList", payload);
      } catch (error) {}
    },
    async deleteCustomer({ commit, dispatch }, list) {
      const idList = [];
      list.forEach((item) => {
        idList.push(item.d7K_ID);
      });
      await comAxiosWithToken()
        .delete(`/api/Agent`, { data: idList })
        .then((response) => {
          dispatch("getAllUsers");
        })
        .catch((error) => {});
    },
    async updateDefaultAgent({}, id) {
      await comAxiosWithToken()
        .put("api/Agent/updateisdefaultagent?id=" + id)
        .then((response) => {});
    },
  },
};
