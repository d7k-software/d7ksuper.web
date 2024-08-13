<template>
  <div id="component-chat-log" class="m-8" v-if="true">
    <div class="ticketAboutDiv">
      <div>{{ getSelectedTicket.readableID }}</div>
      <div><span>Konu</span>: &nbsp;{{ getSelectedTicket.subject }}</div>
      <div>
        <span>Açıklama</span>: &nbsp;{{ getSelectedTicket.description }}
      </div>
    </div>
    <div
      v-for="(msg, index) in getChats()"
      class="msg-grp-container"
      :key="index"
    >
      <!-- If previous msg is older than current time -->
      <template v-if="getChats()[index - 1]">
        <vs-divider
          v-if="!isSameDay(msg.sentDate, getChats()[index - 1].sentDate)"
          class="msg-time"
        >
          <span>{{ toDate(msg.sentDate) }}</span>
        </vs-divider>
        <div
          class="spacer mt-8"
          v-if="
            !hasSentPreviousMsg(
              isSent(getChats()[index - 1].senderId),
              isSent(msg.senderId)
            )
          "
        ></div>
      </template>

      <div
        class="flex items-start"
        :class="[{ 'flex-row-reverse': isSent(msg.senderId) }]"
      >
        <template v-if="getChats()[index - 1]">
          <!-- <template
            v-if="
              !hasSentPreviousMsg(
                isSent(getChats()[index - 1].senderId),
                isSent(msg.senderId)
              ) || !isSameDay(msg.sentDate, getChats()[index - 1].sentDate)
            "
          > -->
          <template>
            <vs-avatar
              size="40px"
              class="border-2 shadow border-solid border-white m-0 flex-shrink-0"
              :class="isSent(msg.senderId) ? 'sm:ml-5 ml-3' : 'sm:mr-5 mr-3'"
              :src="senderImg(msg.senderId)"
            ></vs-avatar>
          </template>
        </template>

        <template v-if="index == 0">
          <vs-avatar
            size="40px"
            class="border-2 shadow border-solid border-white m-0 flex-shrink-0"
            :class="isSent(msg.senderId) ? 'sm:ml-5 ml-3' : 'sm:mr-5 mr-3'"
            :src="senderImg(msg.senderId)"
          ></vs-avatar>
        </template>

        <!-- <template v-if="getChats()[index - 1]">
          <div
            class="mr-16"
            v-if="
              !(
                !hasSentPreviousMsg(
                  isSent(getChats()[index - 1].senderId),
                  isSent(msg.senderId)
                ) || !isSameDay(msg.sentDate, getChats()[index - 1].sentDate)
              )
            "
          ></div>
        </template> -->
        <div
          class="msg break-words relative shadow-md rounded py-3 px-4 mb-2 rounded-lg max-w-sm"
          :class="{
            'bg-primary-gradient text-white': isSent(msg.senderId),
            'border border-solid border-transparent bg-white': !isSent(
              msg.senderId
            ),
          }"
        >
          <div style="display: flex; position: relative; height: auto">
            <span style="width: 90%">
              <b>{{ getFullName(msg.senderId) }}</b
              ><br /><br />
              {{ msg.message }}
            </span>
            <div style="visibility: hidden">
              {{ getTime(msg.sentDate) }}
            </div>
          </div>
          <div
            style="
              width: 100%;
              display: flex;
              justify-content: end;
              font-size: 10px;
            "
          >
            {{ getTime(msg.sentDate) }}
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
<style>
.ticketAboutDiv > div > span {
  width: 80px;
  display: inline-flex;
  flex-direction: row;
}
.ticketAboutDiv > div {
  padding: 7px 0px;
}
.ticketAboutDiv > div:first-child {
  border-bottom: 1px solid #0000002b;
}
.ticketAboutDiv {
  backdrop-filter: blur(5px);
  display: flex;
  flex-direction: column;
  background: #ffffffb8;
  padding: 10px 15px;
  border-radius: 10px;
  box-shadow: 0px 0 4px #00000036;
  margin-bottom: 25px;
}
</style>
<script>
import { mapGetters } from "vuex";
export default {
  props: {
    userId: {
      type: Number,
      required: true,
    },
    ticketId: {
      type: String,
      required: true,
    },
  },
  computed: {
    ...mapGetters("signalRStore", [
      "getMessageList",
      "getMyUser",
      "getUserList",
      "getSelectedTicket",
      "getUserIdList",
    ]),
    chatData() {
      return this.getChats();
    },
    activeUserImg() {
      return "https://randomuser.me/api/portraits/men/21.jpg";
    },
  },
  methods: {
    getFullName(id) {
      const user = this.getUserIdList.find((user) => user == id.toString());
      if (user) {
        const user = this.getUserList.find(
          (user) => user.userIdentifier == id.toString()
        );
        if (user) {
          return `${user.firstName} ${user.lastName}`;
        }
      } else {
        this.$store.dispatch("signalRStore/addUserId", id);
      }
    },
    getTime(time) {
      if (time) {
        const utcDate = new Date(time);
        const hours = utcDate.getHours();
        const minutes = utcDate.getMinutes();
        const formattedMinute = minutes < 10 ? `0${minutes}` : `${minutes}`;
        return `${hours}:${formattedMinute}`;
      }
    },
    hasSentPreviousMsg(last_sender, current_sender) {
      return last_sender === current_sender;
    },
    isSent(senderId) {
      if (senderId) {
        return this.getMyUser.id == senderId.toString() ? true : false;
      }
    },
    senderImg(senderId) {
      if (this.isSent(senderId)) {
        return this.getMyUser.profileImgUrl;
      } else {
        const user = this.getUserList.find(
          (user) => user.userIdentifier == senderId.toString()
        );

        return user && user.profileImgUrl ? user.profileImgUrl : "";
      }
    },
    getChats() {
      if (this.getMessageList.find((message) => message.id == this.ticketId)) {
        return this.getMessageList.find(
          (message) => message.id == this.ticketId
        ).messages;
      } else {
        return [];
      }
    },
    isSameDay(time_to, time_from) {
      const date_time_to = new Date(Date.parse(time_to));
      const date_time_from = new Date(Date.parse(time_from));
      return (
        date_time_to.getFullYear() === date_time_from.getFullYear() &&
        date_time_to.getMonth() === date_time_from.getMonth() &&
        date_time_to.getDate() === date_time_from.getDate()
      );
    },
    toDate(time) {
      const locale = "tr-tr";
      const date_obj = new Date(Date.parse(time));
      const monthName = date_obj.toLocaleString(locale, {
        month: "short",
      });
      return `${date_obj.getDate()} ${monthName}`;
    },
    scrollToBottom() {
      this.$nextTick(() => {
        this.$parent.$el.scrollTop = this.$parent.$el.scrollHeight;
      });
    },
  },
  updated() {
    this.scrollToBottom();
  },
  mounted() {
    this.scrollToBottom();
  },
};
</script>
