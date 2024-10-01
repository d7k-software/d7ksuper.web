<template>
  <div>
    <div class="customerSupportWidget" :class="{ open: customerSupportChat }">
      <ChatTitle />
      <ChatRating />
      <ChatWelcome />
      <ChatNewTicket />
      <ChatScreen />
    </div>
  </div>
</template>

<script>
import ChatTitle from "./ChildComponent/ChatTitleComponent.vue";
import { mapGetters } from "vuex";
import ChatWelcome from "./ChildComponent/ChatWelcome.vue";
import ChatNewTicket from "./ChildComponent/ChatNewTicket.vue";
import ChatScreen from "./ChildComponent/ChatScreen.vue";
import ChatRating from "./ChildComponent/ChatRating.vue";

export default {
  data() {
    return {};
  },
  methods: {
    async getAllTickets() {
      this.$store.dispatch("b2bCustomerSupportStore/getAllTickets");
    },
  },
  components: {
    ChatTitle,
    ChatWelcome,
    ChatNewTicket,
    ChatScreen,
    ChatRating,
  },
  computed: {
    ...mapGetters("b2bSignalRStore", {
      updateTicket: "getUpdateTicket",
    }),
    customerSupportChat: {
      get() {
        return this.$store.getters[
          "b2bCustomerSupportStore/getCustomerSupportChat"
        ];
      },
      set(newValue) {
        this.$store.commit(
          "b2bCustomerSupportStore/setCustomerSupportChat",
          newValue
        );
      },
    },
  },
  async created() {
    await this.getAllTickets();
  },
  watch: {
    async updateTicket(newValue) {
      if (newValue) {
        this.$store.dispatch("signalRStore/checkSelectedTicket", newValue);
        await this.$store.dispatch(
          "customerSupportStore/updateTicketList",
          newValue
        );
        await this.$store.dispatch("customerSupportStore/getUserDatas");
        this.$store.dispatch("customerSupportStore/getData");
      }
    },
  },
};
</script>

<style>
.customerSupportWidget {
  border-radius: 10px 30px 0px 0px;
  overflow: hidden;
  display: flex;
  width: 333px;
  background-color: white;
  flex-direction: column;
  border-radius: 10px 10px 0px 0px;
  box-shadow: 0px 0px 6px 0px rgb(0 0 0 / 24%) !important;
  position: fixed;
  z-index: 999;
  bottom: 0px;
  left: 1.6vw;
  transition: max-height 0.3s ease;
  max-height: 40px;
  height: 40px;
}

.customerSupportWidget.open {
  max-height: 500px;
  height: 500px;
}
</style>
