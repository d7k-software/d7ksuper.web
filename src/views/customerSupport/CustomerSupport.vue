<template>
  <vx-card title="Canlı Destek" style="overflow: hidden; position: relative">
    <Chat />
  </vx-card>
</template>
<script>
import Chat from "./chat/Chat.vue";
export default {
  components: {
    Chat,
  },
};
</script>
