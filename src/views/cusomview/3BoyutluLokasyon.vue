<template style="z-index:9">
  <div class="vx-row">
    <div class="vx-col w-full">
      <vs-card style="background-color: grey">
        <vs-button size="large" color="success" class="w-full" @click="baslangic()">Yetki Ver</vs-button>
        <div class="vx-row" style="margin-top: 10px">
          <div class="vx-col w-full">
            <iframe
              src="https://lokasyon.shaesk.com/"
              width="960"
              height="600"
              style="border: none;margin-left:12px"
              allowfullscreen="true"
              webkitallowfullscreen="true"
              id="scaled-frame"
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
    return {};
  },

  methods: {
    async baslangic() {
      var token = localStorage.getItem("UserToken");
      unityInstance.SendMessage("mc_camera", "token_control", token);
    }
  }
};
</script>
<style >
#scaled-frame {
  zoom: 2;
}
</style>