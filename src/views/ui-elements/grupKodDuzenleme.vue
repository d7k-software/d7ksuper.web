<template>
  <vs-popup class="holamundo" title="İş Durumları" :active.sync="popAcilsinMi" >
    <div id="data-list-list-view" class="data-list-container">
      Serdar {{ tabloAdi }}-- {{ kosul }}
    </div>
  </vs-popup>
</template>


<script>
export default {
  name: "grup-kod-duzenleme",
  props: ["tabloAdi", "veriler", "kosul","popAcilsinMi"],
  components: {},
  methods: {},
  mounted() {},
  created() {},
};
</script>

<style>
</style>