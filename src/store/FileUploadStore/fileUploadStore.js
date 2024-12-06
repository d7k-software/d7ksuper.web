import { fileAx } from "@/axiosInstance.js";
export default {
  namespaced: true,
  state: {
    uploadStatus: null,
  },
  mutations: {
    setUploadStatus(state, status) {
      state.uploadStatus = status;
    },
  },
  getters: {},
  actions: {
    async uploadFile({ commit }, file) {
      const formData = new FormData();
      formData.append("file", file);

      try {
        commit("setUploadStatus", "loading");
        console.log("fileAx :>> ", fileAx);
        const response = await fileAx.post("files/normal-upload", formData, {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        });
        console.log("response :>> ", response);
        commit("setUploadStatus", "success");
        return response.data;
      } catch (error) {
        commit("setUploadStatus", "error");
        throw error;
      }
    },
  },
};
