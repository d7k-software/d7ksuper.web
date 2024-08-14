<template>
  <div
    class="chat__contact flex items-center px-2 pt-4 pb-2"
    :class="{
      'bg-primary-gradient text-white shadow-lg': isActiveChat(contact.id),
    }"
  >
    <div class="contact__avatar mr-1">
      <vs-avatar
        :style="getPriorityStyle(contact.priority)"
        :src="getUserPhoto(contact.userId)"
        size="42px"
      />
    </div>
    <div
      class="contact__container w-full flex items-center justify-between overflow-hidden"
      style="position: relative"
    >
      <span class="ticketDateClass">{{
        formatDate2(contact.createdDate)
      }}</span>
      <div class="contact__info flex flex-col truncate w-5/6">
        <div
          style="font-size: 12px; display: flex; justify-content: space-between"
        >
          <span class="ticketIdClass">{{ contact.readableID }} </span>
        </div>
        <h6 class="font-semibold" :class="{ 'text-white': isActiveChatUser }">
          {{ getUserName(contact.userId) }}
        </h6>
        <span class="truncate">{{ contact.subject }}</span>
      </div>

      <div class="chat__contact__meta flex self-start flex-col items-end w-1/6">
        <span class="whitespace-no-wrap">{{ formatDate(lastMessaged) }}</span>
        <vs-chip class="number" color="primary" v-if="unseenMsg">{{
          unseenMsg
        }}</vs-chip>
      </div>
    </div>
  </div>
</template>
<style>
.ticketIdClass {
  text-decoration: underline;
  font-weight: 600;
  margin: 0px 0px 5px 0px;
  color: black;
  display: inline-flex;
  padding: 3px 0px;
  border-radius: 6px;
}
.ticketDateClass {
  color: #121212;
  font-size: 12px;
  padding: 3px 0px;
  border-radius: 6px;
  position: absolute;
  top: 0;
  right: 0px;
}
</style>
<script>
import { mapGetters } from "vuex";
export default {
  props: {
    contact: { type: Object, required: true },
    isActiveChatUser: { type: Boolean },
    lastMessaged: { type: String, default: "" },
    showLastMsg: { type: Boolean, default: false },
    unseenMsg: { type: Number, default: 0 },
    messages: { type: Array },
  },
  data() {
    return {
      chats: {
        1: {
          isPinned: true,
          msg: [
            {
              textContent: "How can we help? We're here for you!",
              time: "Mon Dec 10 2018 07:45:00 GMT+0000 (GMT)",
              isSent: true,
              isSeen: true,
            },
            {
              textContent:
                "Hey John, I am looking for the best admin template. Could you please help me to find it out?",
              time: "Mon Dec 10 2018 07:45:23 GMT+0000 (GMT)",
              isSent: false,
              isSeen: true,
            },
            {
              textContent: "It should be Bootstrap 4 compatible.",
              time: "Mon Dec 10 2018 07:45:55 GMT+0000 (GMT)",
              isSent: false,
              isSeen: true,
            },
            {
              textContent: "Absolutely!",
              time: "Mon Dec 10 2018 07:46:00 GMT+0000 (GMT)",
              isSent: true,
              isSeen: true,
            },
            {
              textContent:
                "Modern admin is the responsive bootstrap 4 admin template.!",
              time: "Mon Dec 10 2018 07:46:05 GMT+0000 (GMT)",
              isSent: true,
              isSeen: true,
            },
            {
              textContent: "Looks clean and fresh UI.",
              time: "Mon Dec 10 2018 07:46:23 GMT+0000 (GMT)",
              isSent: false,
              isSeen: true,
            },
            {
              textContent: "It's perfect for my next project.",
              time: "Mon Dec 10 2018 07:46:33 GMT+0000 (GMT)",
              isSent: false,
              isSeen: true,
            },
            {
              textContent: "How can I purchase it?",
              time: "Mon Dec 10 2018 07:46:43 GMT+0000 (GMT)",
              isSent: false,
              isSeen: true,
            },
            {
              textContent: "Thanks, from ThemeForest.",
              time: "Mon Dec 10 2018 07:46:53 GMT+0000 (GMT)",
              isSent: true,
              isSeen: true,
            },
            {
              textContent: "I will purchase it for sure. 👍",
              time: "Mon Dec 10 2018 07:47:00 GMT+0000 (GMT)",
              isSent: false,
              isSeen: false,
            },
          ],
        },
        2: {
          isPinned: false,
          msg: [
            {
              textContent: "Hi",
              time: "Mon Dec 10 2018 07:45:00 GMT+0000 (GMT)",
              isSent: true,
              isSeen: true,
            },
            {
              textContent: "Hello. How can I help You?",
              time: "Mon Dec 11 2018 07:45:15 GMT+0000 (GMT)",
              isSent: false,
              isSeen: true,
            },
            {
              textContent:
                "Can I get details of my last transaction I made last month?",
              time: "Mon Dec 11 2018 07:46:10 GMT+0000 (GMT)",
              isSent: true,
              isSeen: true,
            },
            {
              textContent:
                "We need to check if we can provide you such information.",
              time: "Mon Dec 11 2018 07:45:15 GMT+0000 (GMT)",
              isSent: false,
              isSeen: true,
            },
            {
              textContent: "I will inform you as I get update on this.",
              time: "Mon Dec 11 2018 07:46:15 GMT+0000 (GMT)",
              isSent: false,
              isSeen: true,
            },
            {
              textContent:
                "If it takes long you can mail me at my mail address.",
              time: "Mon Dec 11 2018 07:46:20 GMT+0000 (GMT)",
              isSent: true,
              isSeen: false,
            },
          ],
        },
      },
    };
  },
  methods: {
    chatLastMessaged(userId) {
      if (this.getChats(userId)) return this.getChats(userId).msg.slice(-1)[0];
      else return false;
    },
    formatDate(date) {
      if (date) {
        date = new Date(date);
        const months = [
          "Jan",
          "Feb",
          "Mar",
          "Apr",
          "May",
          "Jun",
          "Jul",
          "Aug",
          "Sep",
          "Oct",
          "Nov",
          "Dec",
        ];
        const day = date.getDate();
        const month = months[date.getMonth()];

        return `${day} ${month}`;
      } else {
        return "";
      }
    },
    getUserPhoto(userId) {
      const img = this.getUserList.find(
        (user) => user.userIdentifier == userId
      );
      if (img && img.profileImgUrl) {
        return img.profileImgUrl;
      }
    },
    getUserName(userId) {
      const user = this.getUserList.find(
        (user) => user.userIdentifier == userId
      );
      if (user) {
        return `${user.firstName} ${user.lastName}`;
      }
    },
  },
  computed: {
    getPriorityStyle() {
      return (priority) => {
        switch (priority) {
          case 1:
            return "border:4px solid #A9A9A9";
          case 2:
            return "border:4px solid #F0E68C";
          case 3:
            return "border:4px solid #FFA500";
          case 4:
            return "border:4px solid #FF4D4D";
          default:
            return "";
        }
      };
    },
    isActiveChat() {
      return (id) => (id == this.getActiveTicket ? true : false);
    },
    ...mapGetters("signalRStore", [
      "getMyUser",
      "getUserList",
      "getActiveTicket",
    ]),
    getChats() {
      return this.messages;
    },
    formatDate2() {
      return (dateString) => {
        const date = new Date(dateString);
        const day = String(date.getUTCDate()).padStart(2, "0");
        const month = String(date.getUTCMonth() + 1).padStart(2, "0");
        const year = date.getUTCFullYear();
        const hours = String(date.getUTCHours()).padStart(2, "0");
        const minutes = String(date.getUTCMinutes()).padStart(2, "0");

        return `${day}/${month}/${year} - ${hours}-${minutes}`;
      };
    },
  },
};
</script>

