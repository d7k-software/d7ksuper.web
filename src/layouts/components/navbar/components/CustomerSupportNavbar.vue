<template>
  <div v-if="getIsAgent">
    <vx-tooltip text="Canlı Destek" position="bottom">
      <!-- <message-square-icon
        class="cursor-pointer mt-1 sm:mr-6 mr-2"
        @click="CusSupport"
      ></message-square-icon> -->
      <feather-icon
        icon="MessageSquareIcon"
        class="cursor-pointer mt-1 sm:mr-6 mr-2"
        :badge="getNewTicket"
        @click="CusSupport"
      />
    </vx-tooltip>
  </div>
</template>
<script>
import { MessageSquareIcon } from "vue-feather-icons";
import { mapGetters } from "vuex";

export default {
  components: {
    MessageSquareIcon,
  },
  methods: {
    CusSupport() {
      this.$router.push({
        name: "customer_support",
      });
      this.$store.dispatch("signalRStore/resetNewTicket");
    },
  },
  computed: {
    ...mapGetters("signalRStore", ["getNewTicket", "getIsAgent"]),
  },
};
</script>
