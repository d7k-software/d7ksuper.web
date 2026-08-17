export default {
  namespaced: true,
  state: {
    workDate: null,
    selectedSayim: "",
    depoKapsam: "SAYIMDEPO",
  },
  getters: {
    workDate(state) {
      if (!state.workDate) {
        return null;
      }
      const date = new Date(state.workDate);
      return Number.isNaN(date.getTime()) ? null : date;
    },
    selectedSayim(state) {
      return state.selectedSayim || "";
    },
    depoKapsam(state) {
      return state.depoKapsam || "SAYIMDEPO";
    },
  },
  mutations: {
    setWorkDate(state, value) {
      if (value == null || value === "") {
        state.workDate = null;
        return;
      }
      const date = value instanceof Date ? value : new Date(value);
      state.workDate = Number.isNaN(date.getTime()) ? null : date.toISOString();
    },
    setSelectedSayim(state, value) {
      state.selectedSayim = value == null ? "" : value;
    },
    setDepoKapsam(state, value) {
      state.depoKapsam =
        value === "TUMU" || value === "SAYIMDEPO" ? value : "SAYIMDEPO";
    },
  },
};
