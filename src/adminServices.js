import axios from "axios";

const base_url="https://admin.api.d7ksuper.com/api/"
//const base_url="https://localhost:5001/api/";
export default {
  async get(url, $this) {
    $this.$vs.loading();
    var token = localStorage.getItem("UserToken");
    try {
      const response = await axios.get(base_url+url, {
        headers: {
          Authorization: `Bearer ${token}`,
          ApiKey: "2120C63E-E82C-42C6-B222-820601C50647"
        }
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
    try {
      const response = await axios.post(base_url+url, request, {
        headers: {
          Authorization: `Bearer ${token}`,
          ApiKey: "2120C63E-E82C-42C6-B222-820601C50647"
        }
      });
      return response.data.data;
    } catch (e) {
      $this.errors.push(e);
    } finally {
      $this.$vs.loading.close();
    }
  }
};
