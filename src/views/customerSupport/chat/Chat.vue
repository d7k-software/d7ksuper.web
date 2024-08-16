<template>
  <vs-card fixed-height>
    <div
      id="chat-app"
      class="border border-solid d-theme-border-grey-light rounded relative"
      style="height: 100%"
    >
      <vs-sidebar
        class="items-no-padding"
        parent="#chat-app"
        :click-not-close="clickNotClose"
        :hidden-background="clickNotClose"
        v-model="isChatSidebarActive"
        id="chat-list-sidebar"
      >
        <!-- USER PROFILE SIDEBAR -->
        <!-- <user-profile
        :active="activeProfileSidebar"
        :userId="userProfileId"
        class="user-profile-container"
        :isLoggedInUser="isLoggedInUserProfileView"
        @closeProfileSidebar="closeProfileSidebar"
      ></user-profile> -->

        <div class="chat__profile-search flex p-4">
          <div class="relative inline-flex">
            <vs-avatar
              v-if="getMyUser.profileImgUrl"
              class="m-0 border-2 border-solid border-white"
              :src="getMyUser.profileImgUrl"
              size="40px"
              @click="showProfileSidebar(Number(activeUser.uid), true)"
            />
            <div
              class="h-3 w-3 border-white border border-solid rounded-full absolute right-0 bottom-0"
              :class="'bg-success'"
            ></div>
          </div>
          <vs-input
            icon-no-border
            icon="icon-search"
            icon-pack="feather"
            class="w-full mx-5 input-rounded-full"
            placeholder="Ara"
            v-model="searchQuery"
          />

          <feather-icon
            class="md:inline-flex lg:hidden -ml-3 cursor-pointer"
            icon="XIcon"
            @click="toggleChatSidebar(false)"
          />
        </div>

        <vs-divider class="d-theme-border-grey-light m-0" />
        <component
          :is="scrollbarTag"
          class="chat-scroll-area pt-4"
          :settings="settings"
          :key="$vs.rtl"
        >
          <vs-collapse>
            <vs-collapse-item ref="myTicket">
              <div class="acordionHead" slot="header">
                <h3 class="text-primary">Benim Destek Taleplerim</h3>
                <feather-icon
                  style="padding-bottom: 7px"
                  icon=""
                  class="mt-1 sm:mr-6 mr-2"
                  :badge="getMyTicket.length"
                />
              </div>
              <div class="chat__contacts mb-8">
                <ul class="chat__contacts bordered-items estimation-category">
                  <li
                    class="cursor-pointer"
                    v-for="(contact, index) in getMyTicket"
                    :key="index"
                    @click="updateActiveChatUser(contact)"
                  >
                    <chat-contact
                      showLastMsg
                      :contact="contact"
                      :lastMessaged="chatLastMessaged(contact.id).time"
                      :unseenMsg="chatUnseenMessages(contact.id)"
                      :isActiveChatUser="isActiveChatUser(contact.id)"
                    ></chat-contact>
                  </li>
                </ul>
              </div>
            </vs-collapse-item>

            <vs-collapse-item ref="responderTicket">
              <div slot="header" class="acordionHead">
                <h3 class="text-primary">Takibimde ki Talepler</h3>
                <feather-icon
                  style="padding-bottom: 7px"
                  icon=""
                  class="mt-1 sm:mr-6 mr-2"
                  :badge="getResponderTicket.length"
                />
              </div>
              <div class="chat__chats-list mb-8">
                <ul class="chat__active-chats bordered-items">
                  <li
                    class="cursor-pointer"
                    v-for="(contact, index) in getResponderTicket"
                    :key="index"
                    @click="updateActiveChatUser(contact)"
                  >
                    <chat-contact
                      showLastMsg
                      :contact="contact"
                      :lastMessaged="chatLastMessaged(contact.id).time"
                      :unseenMsg="chatUnseenMessages(contact.id)"
                      :isActiveChatUser="isActiveChatUser(contact.id)"
                    ></chat-contact>
                  </li>
                </ul>
              </div>
            </vs-collapse-item>

            <!-- ACTIVE CHATS LIST -->
            <vs-collapse-item ref="waitedTicket">
              <div slot="header" class="acordionHead">
                <h3 class="text-primary">Atama Bekleyen Destek Talepleri</h3>
                <feather-icon
                  style="padding-bottom: 7px"
                  icon=""
                  class="mt-1 sm:mr-6 mr-2"
                  :badge="getTicketList.length"
                />
              </div>
              <div class="chat__chats-list mb-8">
                <ul class="chat__active-chats bordered-items">
                  <li
                    class="cursor-pointer"
                    v-for="(contact, index) in getTicketList"
                    :key="index"
                    @click="updateActiveChatUser(contact)"
                  >
                    <chat-contact
                      showLastMsg
                      :contact="contact"
                      :lastMessaged="chatLastMessaged(contact.id).time"
                      :unseenMsg="chatUnseenMessages(contact.id)"
                      :isActiveChatUser="isActiveChatUser(contact.id)"
                    ></chat-contact>
                  </li>
                </ul>
              </div>
            </vs-collapse-item>

            <!-- CONTACTS LIST -->
            <vs-collapse-item ref="closedTicket">
              <div slot="header" class="acordionHead">
                <h3 class="text-primary">Kapalı Destek Talepleri</h3>
                <feather-icon
                  style="padding-bottom: 7px"
                  icon=""
                  class="mt-1 sm:mr-6 mr-2"
                  :badge="getClosedTickets.length"
                />
              </div>
              <div class="chat__contacts">
                <ul class="chat__contacts bordered-items">
                  <li
                    class="cursor-pointer"
                    v-for="(contact, index) in getClosedTickets"
                    :key="index"
                    @click="updateActiveChatUser(contact)"
                  >
                    <chat-contact
                      showLastMsg
                      :contact="contact"
                      :lastMessaged="chatLastMessaged(contact.id).time"
                      :unseenMsg="chatUnseenMessages(contact.id)"
                      :isActiveChatUser="isActiveChatUser(contact.id)"
                    ></chat-contact>
                  </li>
                </ul>
              </div>
            </vs-collapse-item>
          </vs-collapse>
        </component>
      </vs-sidebar>

      <!-- RIGHT COLUMN -->
      <div
        class="chat__bg no-scroll-content chat-content-area border border-solid d-theme-border-grey-light border-t-0 border-r-0 border-b-0"
        :class="{
          'sidebar-spacer--wide': clickNotClose,
          'flex items-center justify-center': activeChatUser === null,
        }"
      >
        <template v-if="activeChatUser">
          <div class="chat__navbar">
            <chat-navbar
              :isSidebarCollapsed="!clickNotClose"
              :user-id="activeChatUser"
              :ticketId="activeTicketId"
              :isPinnedProp="isChatPinned"
              :activeTicketId="activeTicketId"
              @openContactsSidebar="toggleChatSidebar(true)"
              @showProfileSidebar="showProfileSidebar"
            ></chat-navbar>
          </div>
          <component
            :is="scrollbarTag"
            class="chat-content-scroll-area border border-solid d-theme-border-grey-light"
            :settings="settings"
            ref="chatLogPS"
            :key="$vs.rtl"
          >
            <div class="chat__log" ref="chatLog">
              <chat-log
                :userId="activeChatUser"
                :ticketId="activeTicketId"
                :messages="messages"
              ></chat-log>
            </div>
          </component>
          <div
            class="chat__input flex p-4 bg-white"
            v-if="canRespond && getStatus()"
            style="position: absolute; bottom: 0; width: 100%"
          >
            <vs-input
              class="flex-1"
              placeholder="Mesajınızı Yazınız"
              v-model="typedMessage"
              @keyup.enter="sendMsg"
            />
            <vs-button
              class="bg-primary-gradient ml-4"
              type="filled"
              @click="sendMsg"
              >Gönder</vs-button
            >
          </div>
        </template>
        <!-- <template v-else>
        <div class="flex flex-col items-center">
          <feather-icon
            icon="MessageSquareIcon"
            class="mb-4 bg-white p-8 shadow-md rounded-full"
            svgClasses="w-16 h-16"
          ></feather-icon>
          <h4
            class="py-2 px-4 bg-white shadow-md rounded-full cursor-pointer"
            @click.stop="toggleChatSidebar(true)"
          >
            Start Conversation
          </h4>
        </div>
      </template> -->
      </div>
    </div>
  </vs-card>
</template>
<script>
import VuePerfectScrollbar from "vue-perfect-scrollbar";
import ChatContact from "./ChatContact.vue";
import ChatNavbar from "./ChatNavbar.vue";
import ChatLog from "./ChatLog.vue";
import { BCollapse } from "bootstrap-vue";
import { mapGetters } from "vuex";
export default {
  components: { VuePerfectScrollbar, ChatContact, ChatLog, ChatNavbar },
  data() {
    return {
      typing: false,
      typingTimeout: null,
      clickNotClose: true,
      isChatSidebarActive: true,
      scrollbarTag: "VuePerfectScrollbar",
      settings: {
        maxScrollbarLength: 30,
        wheelSpeed: 0.7,
      },
      activeUser: {
        uid: 0,
        displayName: "John Doe",
        about:
          "Dessert chocolate cake lemon drops jujubes. Biscuit cupcake ice cream bear claw brownie brownie marshmallow.",
        photoURL: "https://randomuser.me/api/portraits/men/18.jpg",
        status: "online",
        userRole: "admin",
      },
      userProfileId: -1,
      isLoggedInUserProfileView: false,
      activeProfileSidebar: false,
      activeChatUser: null,
      chatContacts: [
        {
          uid: 1,
          displayName: "Felecia Rower",
          about:
            "Cake pie jelly jelly beans. Marzipan lemon drops halvah cake. Pudding cookie lemon drops icing",
          photoURL: "https://randomuser.me/api/portraits/men/19.jpg",
          status: "offline",
        },
        {
          uid: 2,
          displayName: "Adalberto Granzin",
          about:
            "Toffee caramels jelly-o tart gummi bears cake I love ice cream lollipop. Sweet liquorice croissant candy danish dessert icing. Cake macaroon gingerbread toffee sweet.",
          photoURL: "https://randomuser.me/api/portraits/men/20.jpg",
          status: "do not disturb",
        },
      ],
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
      contacts: [
        {
          uid: 1,
          displayName: "Felecia Rower",
          about:
            "Cake pie jelly jelly beans. Marzipan lemon drops halvah cake. Pudding cookie lemon drops icing",
          photoURL: "https://randomuser.me/api/portraits/men/19.jpg",
          status: "offline",
        },
        {
          uid: 2,
          displayName: "Adalberto Granzin",
          about:
            "Toffee caramels jelly-o tart gummi bears cake I love ice cream lollipop. Sweet liquorice croissant candy danish dessert icing. Cake macaroon gingerbread toffee sweet.",
          photoURL: "https://randomuser.me/api/portraits/men/20.jpg",
          status: "do not disturb",
        },
        {
          uid: 3,
          displayName: "Joaquina Weisenborn",
          about:
            "Soufflé soufflé caramels sweet roll. Jelly lollipop sesame snaps bear claw jelly beans sugar plum sugar plum.",
          photoURL: "https://randomuser.me/api/portraits/men/21.jpg",
          status: "do not disturb",
        },
        {
          uid: 4,
          displayName: "Verla Morgano",
          about:
            "Chupa chups candy canes chocolate bar marshmallow liquorice muffin. Lemon drops oat cake tart liquorice tart cookie. Jelly-o cookie tootsie roll halvah.",
          photoURL: "https://randomuser.me/api/portraits/men/22.jpg",
          status: "online",
        },
        {
          uid: 5,
          displayName: "Margot Henschke",
          about:
            "Cake pie jelly jelly beans. Marzipan lemon drops halvah cake. Pudding cookie lemon drops icing",
          photoURL: "https://randomuser.me/api/portraits/men/23.jpg",
          status: "do not disturb",
        },
        {
          uid: 6,
          displayName: "Sal Piggee",
          about:
            "Toffee caramels jelly-o tart gummi bears cake I love ice cream lollipop. Sweet liquorice croissant candy danish dessert icing. Cake macaroon gingerbread toffee sweet.",
          photoURL: "https://randomuser.me/api/portraits/men/24.jpg",
          status: "online",
        },
        {
          uid: 7,
          displayName: "Miguel Guelff",
          about:
            "Biscuit powder oat cake donut brownie ice cream I love soufflé. I love tootsie roll I love powder tootsie roll.",
          photoURL: "https://randomuser.me/api/portraits/men/25.jpg",
          status: "online",
        },
        {
          uid: 8,
          displayName: "Mauro Elenbaas",
          about:
            "Bear claw ice cream lollipop gingerbread carrot cake. Brownie gummi bears chocolate muffin croissant jelly I love marzipan wafer.",
          photoURL: "https://randomuser.me/api/portraits/men/26.jpg",
          status: "away",
        },
        {
          uid: 9,
          displayName: "Bridgett Omohundro",
          about:
            "Gummies gummi bears I love candy icing apple pie I love marzipan bear claw. I love tart biscuit I love candy canes pudding chupa chups liquorice croissant.",
          photoURL: "https://randomuser.me/api/portraits/men/27.jpg",
          status: "offline",
        },
        {
          uid: 10,
          displayName: "Zenia Jacobs",
          about:
            "Cake pie jelly jelly beans. Marzipan lemon drops halvah cake. Pudding cookie lemon drops icing",
          photoURL: "https://randomuser.me/api/portraits/men/28.jpg",
          status: "away",
        },
      ],
      isChatPinned: false,
      typedMessage: "",
      activeTicketId: null,
      messages: [],
      observerList: [],
      selectedAgent: null,
      showExpand1: false,
    };
  },
  methods: {
    getStatus() {
      return this.getSelectedTicket.status == 4 ? false : true;
    },
    openCreated() {
      this.$refs.myTicket.click();
    },
    async sendMsg() {
      if (this.typedMessage.length > 1) {
        const ObjectID = require("bson-objectid");
        const messageValue = {
          messageText: this.typedMessage,
          id: ObjectID().toHexString(),
        };
        await this.$store.dispatch("signalRStore/sendMessage", messageValue);
        this.typedMessage = "";
      }
    },
    isActiveChatUser() {
      return false;
    },
    chatUnseenMessages(id) {
      let unseenMsg = 0;
      const chatData = this.getChats(id);
      if (chatData) {
        chatData.msg.map((msg) => {
          if (!msg.isSeen && !msg.isSent) unseenMsg++;
        });
      }
      return unseenMsg;
    },
    chatLastMessaged(userId) {
      if (this.getChats(userId)) return this.getChats(userId).msg.slice(-1)[0];
      else return false;
    },
    showProfileSidebar(userId, openOnLeft = false) {
      this.userProfileId = userId;
      this.isLoggedInUserProfileView = openOnLeft;
      this.activeProfileSidebar = !this.activeProfileSidebar;
    },
    getStatusColor() {
      return (isActiveUser) => {
        const userStatus = this.getUserStatus(isActiveUser);

        if (userStatus === "online") {
          return "success";
        } else if (userStatus === "do not disturb") {
          return "danger";
        } else if (userStatus === "away") {
          return "warning";
        } else {
          return "grey";
        }
      };
    },
    getUserStatus() {
      return "online";
    },
    async updateActiveChatUser(contact) {
      await this.$store.dispatch("signalRStore/getMessageList", contact.id);
      this.activeTicketId = contact.id;

      await this.$store.dispatch(
        "signalRStore/addActiveTicket",
        this.activeTicketId
      );
      this.activeChatUser = contact.userId;
      this.messages = this.getMessageList.find(
        (message) => message.id == this.activeTicketId
      );
      this.$store.dispatch("signalRStore/joinGroup");
    },
    getChats(userId) {
      return this.chats[
        Object.keys(this.chats).find((key) => Number(key) === userId)
      ];
    },
    toggleChatSidebar(value = false) {
      if (!value && this.clickNotClose) return;
      this.isChatSidebarActive = value;
    },
  },
  created() {
    this.$store.dispatch("signalRStore/getAllTickets");
    this.$store.dispatch("signalRStore/getAllAgents");
  },
  computed: {
    canRespond() {
      return this.getSelectedTicket.responderIDs.length > 0
        ? this.getSelectedTicket.responderIDs.find(
            (responder) => responder == this.getMyUser.id
          )
          ? true
          : false
        : false;
    },
    ...mapGetters("signalRStore", [
      "getMyUser",
      "getTicketList",
      "getMessageList",
      "getSearchQuery",
      "getClosedTickets",
      "getMyTicket",
      "getResponderTicket",
      "getSelectedTicket",
    ]),

    searchQuery: {
      get() {
        return this.getSearchQuery;
      },
      set(newValue) {
        this.$store.commit("signalRStore/setSearchQuery", newValue);
      },
    },
  },
  watch: {
    getMyTicket() {
      this.$refs.myTicket.changeHeight();
    },
    getResponderTicket() {
      this.$refs.responderTicket.changeHeight();
    },
    getClosedTickets() {
      this.$refs.closedTicket.changeHeight();
    },
    getTicketList() {
      this.$refs.waitedTicket.changeHeight();
    },
    typedMessage(value) {
      if (!this.typing) {
        this.typing = true;
      }
      clearTimeout(this.typingTimeout);
      this.typingTimeout = setTimeout(() => {
        this.typing = false;
      }, 1000);
    },
    typing(newVal, oldVal) {
      const isTyping = {
        ChatId: this.activeTicketId,
        UserId: this.getMyUser.id,
        IsTyping: newVal,
      };
      this.$store.dispatch("signalRStore/sendTyping", isTyping);
    },
  },
};
</script>

<style lang="scss">
.acordionHead {
  padding: 0px 7px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  cursor: pointer;
  margin-bottom: 5px;
}
@import "@/assets/scss/vuexy/apps/chat.scss";
.slide-down-leave-to,
.slide-down-enter-from {
  transform: scaleY(0);
}
.estimation-category {
  transform-origin: top;
  transition: transform 0.4s ease-in-out;
}
</style>
