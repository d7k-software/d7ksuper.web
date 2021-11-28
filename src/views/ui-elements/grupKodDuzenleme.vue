<template>
  <vs-popup
    class="holamundo"
    title="İş Durumları"
    :active.sync="popAcilsinMi"
  >
    <div id="data-list-list-view" class="data-list-container">

        Serdar {{tabloAdi}}-- {{kosul}}

    </div>
  </vs-popup>
</template>


<script>
export default {
  props: ["tabloAdi", "kosul","popAcilsinMi"],
  components: {},
  data() {
    return {
      popAcilsinMi,
      kosul,
      tabloAdi
    };
  },
  methods: {},
};
</script>

<style>
</style>