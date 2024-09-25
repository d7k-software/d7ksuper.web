export default {
  namespaced: true,
  state: {
    b2bMenus: JSON.parse(localStorage.getItem("D7kB2bMenus")) || [],
  },
  mutations: {
    filterB2bMenus(state, payload) {
      console.log("payload :>> ", payload);
      state.b2bMenus.push(payload);
    },
  },
  getters: {
    getB2bMenus: (state) => state.b2bMenus,
  },
  actions: {
    setB2bMenus({ commit }, data) {
      // if (!localStorage.getItem("D7kB2bMenus")) {
      //   console.log("girdi");
      //   let setMenus = [];
      //   data.forEach((topMenu) => {
      //     topMenu.pages.forEach((pages) => {
      //       const menus = pages.components.filter((menu) => {
      //         return menu.isMenu == true;
      //       });
      //       menus.forEach((item) => setMenus.push(item));
      //     });
      //   });
      //   setMenus.forEach((menus, index) => {
      //     menus.pageId = index;
      //     commit("filterB2bMenus", menus);
      //   });
      // }
    },
  },
};
