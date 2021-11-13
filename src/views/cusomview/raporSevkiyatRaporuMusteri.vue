<template>
  <div id="profile-page">
    <!-- COL AREA -->
    <div class="vx-row">Müşteri</div>
  </div>
</template>
<script>
export default {
  props: ["url", "comp=1802"],
  methods: {
created() {
    console.log(this.comp.key);
  },}
};


</script>