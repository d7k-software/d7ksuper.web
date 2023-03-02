<template style="z-index:9">
  <div class="vx-row">
    <div class="vx-col w-full">
      <vs-card style="background-color: grey">
        <iframe
          src="https://lokasyon.shaesk.com/"
          width="960"
          height="600"
          style="border: none;margin-left:12px"
          allowfullscreen="true"
          webkitallowfullscreen="true"
          id="scaled-frame"
        ></iframe>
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
  created() {
    this.baslangic();
  },
  methods: {
    async baslangic() {
      var token = localStorage.getItem("UserToken");
      unityGame.SendMessage("MyObjectCreatedInUnityEngine", "getToken", token);
    }
  }
};
</script>
<style >
#scaled-frame {
  zoom: 2;
}
</style>