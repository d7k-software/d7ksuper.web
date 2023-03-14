<template style="z-index:9">
  <div class="vx-row">
    <div class="vx-col w-full">
      <vs-card style="background-color: grey">
        <div class="vx-row" style="margin-top: 10px">
          <div class="vx-col w-full">
            <iframe
              :src="link"
              width="960"
              height="600"
              style="border: none;margin-left:12px"
              allowfullscreen="true"
              allow
              webkitallowfullscreen="true"
              id="scaled-frame"
              name="myIframe"
            ></iframe>
          </div>
        </div>
      </vs-card>
    </div>
  </div>
</template>
<script>
export default {
  props: ["url", "comp"],

  data() {
    return {
      link: ""
    };
  },
  created() {
    this.getToken();
  },

  methods: {
    async getToken() {
      var token = await this.$http.get("UnityAuth/get_session_id");
      this.link = "https://lokasyon.d7ksuper.com?session=" + token.data;
    }
  }
};
</script>
<style >
#scaled-frame {
  zoom: 2;
}
</style>