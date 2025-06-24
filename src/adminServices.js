import axios from "axios";

const base_url = "https://adminapi.d7ksuper.com/api/";
//const base_url = "https://admin.api.d7ksuper.com/api/"
//const base_url="https://localhost:5001/api/";
export default {
  async get(url, $this) {
    $this.$vs.loading();
    var token = localStorage.getItem("UserToken");
    var uData = localStorage.getItem("UserData");

    try {
      const response = await axios.get(base_url + url, {
        headers: {
          Authorization: `Bearer ${token}`,
          ApiKey: "2120C63E-E82C-42C6-B222-820601C50647",
        },
      });
      return response.data.data;
    } catch (e) {
      $this.errors.push(e);
    } finally {
      $this.$vs.loading.close();
    }
  },
  async post(url, request, $this) {
    $this.$vs.loading();
    var token = localStorage.getItem("UserToken");
    var uData = localStorage.getItem("UserData");
    // if(uData.email!="becoca_25@hotmail.com"){
    //   window.location.href="/";
    //   $this.$vs.loading.close();
    //   return;
    // }
    try {
      const response = await axios.post(base_url + url, request, {
        headers: {
          Authorization: `Bearer ${token}`,
          ApiKey: "2120C63E-E82C-42C6-B222-820601C50647",
        },
      });
      return response.data.data;
    } catch (e) {
      $this.errors.push(e);
    } finally {
      $this.$vs.loading.close();
    }
  },
  async postData(url, request, $this) {
    // var uData = localStorage.getItem("UserData");
    // if(uData.email!="becoca_25@hotmail.com"){
    //   window.location.href="/";
    //   $this.$vs.loading.close();
    //   return;
    // }
    let formData = new FormData();
    formData.append("file", request);

    $this.$vs.loading();
    var token = localStorage.getItem("UserToken");
    try {
      const response = await axios.post(base_url + url, formData, {
        headers: {
          Authorization: `Bearer ${token}`,
          ApiKey: "2120C63E-E82C-42C6-B222-820601C50647",
          "Content-Type": "multipart/form-data",
        },
      });
      return response.data.data;
    } catch (e) {
      $this.errors.push(e);
    } finally {
      $this.$vs.loading.close();
    }
  },
  async getList(url, $this) {
    $this.$vs.loading();
    var token = localStorage.getItem("UserToken");
    var uData = localStorage.getItem("UserData");

    try {
      const response = await axios.get(base_url + url, {
        headers: {
          Authorization: `Bearer ${token}`,
          ApiKey: "2120C63E-E82C-42C6-B222-820601C50647",
        },
      });
      return response.data;
    } catch (e) {
      $this.errors.push(e);
    } finally {
      $this.$vs.loading.close();
    }
  },
};
