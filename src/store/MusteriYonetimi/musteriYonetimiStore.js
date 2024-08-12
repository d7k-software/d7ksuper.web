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
      console.log(payload);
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
    getUsers: (state) => state.users,
  },
  actions: {
    async getAllUsers({ commit }) {
      console.log("girdi");
      await comAxiosWithToken()
        .get(`/api/Agent`)
        .then((response) => {
          commit("setUsers", response.data);
        })
        .catch((error) => {
          console.error("Error fetching data:", error);
        });
    },
    async addCustomerSupport({ commit }, payload) {
      try {
        await comAxiosWithToken()
          .post("/api/Agent", payload)
          .then((response) => {
            console.log(response);
          });
        commit("addCustomerSupInList", payload);
      } catch (error) {
        console.error(error);
      }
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
        .catch((error) => {
          console.error("Error fetching data:", error);
        });
    },
    async updateDefaultAgent({}, id) {
      await comAxiosWithToken()
        .put("api/Agent/updateisdefaultagent?id=" + id)
        .then((response) => {
          console.log(response);
        });
    },
  },
};
