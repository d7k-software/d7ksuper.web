
<template>
  <div v-if="userId != null" class="chat__header">
    <vs-navbar
      class="p-4 flex navbar-custom flex-wrap"
      color="white"
      type="flat"
      style="z-index: 1"
    >
      <div
        style="display: flex; width: 100%"
        class="d-flex flex-wrap flex-row w-100"
      >
        <div class="relative flex mr-4">
          <feather-icon
            icon="MenuIcon"
            class="mr-4 cursor-pointer"
            v-if="isSidebarCollapsed"
            @click.stop="$emit('openContactsSidebar')"
          />
          <vs-avatar
            class="m-0 border-2 border-solid border-white"
            size="40px"
            :src="userDetails.profileImgUrl"
          />
          <!-- <div
          class="h-3 w-3 border-white border border-solid rounded-full absolute right-0 bottom-0"
          :class="'bg-' + getStatusColor(false)"
        ></div> -->
        </div>
        <div class="d-flex h-100">
          <h6>{{ userDetails.firstName + " " + userDetails.lastName }}</h6>
          <div :style="!getIsTyping ? 'visibility:hidden' : ''">yazıyor...</div>
        </div>
        <vs-spacer></vs-spacer>
        <div style="display: flex" class="flex-wrap">
          <div style="display: flex; align-items: flex-end">
            <vs-button
              color="dark"
              type="relief"
              @click="closeTicket"
              v-if="canRespond && getStatus()"
              >Görüşmeyi Sonlandır</vs-button
            >
          </div>
          <!-- <div>
          <vs-select
            autocomplete
            class="selectExample"
            label="Temsilci Ata"
            v-model="selectedAgent"
            icon="arrow_downward"
          >
            <vs-select-item
              :key="agent.d7K_ID"
              :value="agent"
              :text="agent.fullName"
              v-for="agent in getCompanyAgents"
            />
          </vs-select>
        </div>
        <div style="display: flex; align-items: end">
          <vs-button
            color="danger"
            type="gradient"
            icon="person_add"
            @click="addAgent"
          ></vs-button>
        </div> -->
          <div
            class="expandAgent cursor-pointer"
            @click="showExpand = !showExpand"
          >
            <span
              style="padding-left: 5px; align-self: center; font-size: 10px"
              class="cursor-pointer"
              >Temsilci veya Takipçi Seç</span
            >
            <feather-icon
              :icon="!showExpand ? 'ChevronDownIcon' : 'ChevronUpIcon'"
              class="cursor-pointer"
            />
            <transition name="scale-down">
              <div class="expandedAgentDiv" v-if="showExpand" @click.stop="">
                <div style="display: flex">
                  <div>
                    <vs-select
                      autocomplete
                      class="selectExample"
                      label="Müşteri Temsilcisi"
                      v-model="selectedAgent"
                      icon="arrow_downward"
                    >
                      <vs-select-item
                        :key="agent.d7K_ID"
                        :value="agent.d7K_ID"
                        :text="agent.fullName"
                        v-for="agent in getCompanyAgents"
                      />
                    </vs-select>
                  </div>
                  <div style="display: flex; align-items: end">
                    <vs-button
                      color="danger"
                      type="gradient"
                      icon="person_add"
                      @click="addAgent"
                    ></vs-button>
                  </div>
                </div>
                <div style="display: flex">
                  <div>
                    <vs-select
                      autocomplete
                      placeholder=""
                      class="selectExample"
                      label="Çağrıyı Takip Eden"
                      label-placeholder="Multiple"
                      multiple
                      v-model="observerList"
                    >
                      <vs-select-item
                        :key="index"
                        :value="item.d7K_ID"
                        :text="item.fullName"
                        v-for="(item, index) in getCompanyAgents"
                      />
                    </vs-select>
                  </div>
                  <div style="display: flex; align-items: end">
                    <vs-button
                      color="danger"
                      type="gradient"
                      icon="person_add"
                      @click="addObserver"
                    ></vs-button>
                  </div>
                </div>
              </div>
            </transition>
          </div>
        </div>
      </div>
    </vs-navbar>
  </div>
</template>
<style >
.scale-down-enter-active {
  transition: all 0.3s ease-out;
}

.scale-down-leave-active {
  transition: all 0.8s cubic-bezier(1, 0.5, 0.8, 1);
}

.scale-down-enter-from,
.scale-down-leave-to {
  transform: translateY(-20px);
  opacity: 0;
}

.expandedAgentDiv {
  transition: all ease 1s;
  row-gap: 13px;
  flex-direction: column;
  box-shadow: 0px 2px 4px 0px #0000003d;
  border-radius: 5px;
  backdrop-filter: blur(5px);
  margin-top: 7px;
  right: 0px;
  padding: 10px;
  background: #ffffff87;
  top: 100%;
  display: -webkit-box;
  display: -ms-flexbox;
  display: flex;
  position: absolute;
}
.expandAgent {
  position: relative;
  border-radius: 5px;
  margin-left: 10px;
  border: 1px solid #80808052;
  display: -webkit-box;
  display: -ms-flexbox;
  display: flex;
  width: 200px;
  justify-content: space-between;
}
</style>

<script>
import { mapGetters } from "vuex";
export default {
  data() {
    return {
      selectedAgent: null,
      showExpand: false,
      observerList: [],
    };
  },
  props: {
    ticketId: {
      type: String,
      required: true,
    },
    userId: {
      type: Number,
      required: true,
    },
    isPinnedProp: {
      type: Boolean,
      required: true,
    },
    isSidebarCollapsed: {
      type: Boolean,
      required: true,
    },
  },
  computed: {
    ...mapGetters("signalRStore", [
      "getUserList",
      "getIsTyping",
      "getCompanyAgents",
      "getActiveTicket",
      "getHandlerIds",
      "getResponderIDs",
      "getSelectedTicket",
      "getMyUser",
      "getSelectedTicket",
    ]),
    isPinnedLocal: {
      get() {
        return this.isPinnedProp;
      },
      set(val) {
        const chatData = this.$store.getters["chat/chatDataOfUser"](
          this.userId
        );
        if (chatData) {
          const payload = { id: this.userId, value: val };
          this.$store
            .dispatch("chat/toggleIsPinned", payload)
            .then(() => {
              this.$emit("toggleIsChatPinned", val);
            })
            .catch((err) => {
              console.error(err);
            });
        } else {
          this.$emit("toggleIsChatPinned", val);
        }
      },
    },
    userDetails() {
      return this.getUserList.find(
        (user) => user.userIdentifier == this.userId
      );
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
    canRespond() {
      return this.getSelectedTicket.responderIDs.length > 0
        ? this.getSelectedTicket.responderIDs.find(
            (responder) => responder == this.getMyUser.id
          )
          ? true
          : false
        : false;
    },
  },
  methods: {
    getStatus() {
      console.log(this.getSelectedTicket.status);
      return this.getSelectedTicket.status == 4 ? false : true;
    },
    addObserver() {
      this.$store.dispatch("signalRStore/addObserver", {
        ticketId: this.ticketId,
        observerList: this.observerList,
      });
    },
    addAgent() {
      console.log(this.selectedAgent);
      this.$store.dispatch("signalRStore/addCusAgent", {
        ticketId: this.ticketId,
        selectedAgent: this.selectedAgent,
      });
    },
    closeTicket() {
      this.$store.dispatch("signalRStore/closeTicket", this.ticketId);
    },
    getUserStatus(isActiveUser) {
      return isActiveUser
        ? this.$store.state.AppActiveUser.status
        : this.userDetails.status;
    },
  },
  created() {
    this.observerList = this.getHandlerIds;
    this.selectedAgent = this.getResponderIDs;
  },
  watch: {
    getHandlerIds(val) {
      if (val.length > 0) {
        this.observerList = val;
      } else {
        this.observerList = [];
      }
    },
    getResponderIDs(val) {
      if (val.length > 0) {
        this.selectedAgent = val[0];
      } else {
        this.selectedAgent = [];
      }
    },
  },
};
</script>

