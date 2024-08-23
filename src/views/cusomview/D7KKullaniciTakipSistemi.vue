<template>
  <div>deneme</div>
</template>
<script>
export default {
  mounted() {
    this.$store.dispatch("kullaniciTakipStore/getAllLog");
  },
};
</script>
