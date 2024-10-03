import {
  userTrackerHub,
  customerSupportHub,
  startHub,
  userTracker,
  customerSupport,
  stopHub,
} from "@/utils/signalR";
import { comAxiosWithToken } from "@/utils/communucationApi";

export default {
  namespaced: true,
  state: {
    key: {
      userConnected: "UserConnected",
      userDisconnect: "UserDisconnected",
      upodateUserCount: "UserCountChanged",
      joinGroup: "JoinGroup",
      leaveGroup: "LeaveGroup",
      totalUser: "CustomerSupportTotalUserCountChanged",
      CreateTicket: "CreateTicket",
      UpdateTicket: "UpdateTicket",
      DeleteTicket: "DeleteTicket",
      SendMessage: "SendMessage",
      SendTypingNotification: "SendTypingNotification",
      TicketCreated: "TicketCreated",
      TicketUpdated: "TicketUpdated",
      TicketDeleted: "TicketDeleted",
      NewMessage: "NewMessage",
      Typing: "Typing",
      CustomerAgentsGroup: "CustomerAgents",
      joinCompany: "JoinMyCompanyGroup",
    },
    userId: JSON.parse(localStorage.getItem("UserData"))
      ? JSON.parse(localStorage.getItem("UserData")).id
      : null,
    user: JSON.parse(localStorage.getItem("UserData")) || null,
    userToken: localStorage.getItem("UserToken") || null,
    ticket: [],
    messageList: [],
    isTyping: false,
    onGroupList: [],
    signalRToken: localStorage.getItem("SignalRToken") || null,
    updateTicket: null,
  },
  mutations: {
    resetState(state) {
      state.userId = null;
      state.user = null;
      state.userToken = null;
      state.ticket = [];
      state.messageList = [];
      state.userTrackerConnection = null;
      state.customerSupportHubConnection = null;
      state.isTyping = false;
      state.userTracker = null;
      state.customerSupportHub = null;
      state.onGroupList = [];
      state.signalRToken = null;
    },

    setUserId(state, payload) {
      state.userId = payload;
    },
    setUser(state, payload) {
      state.user = payload;
    },
    setToken(state, payload) {
      state.userToken = payload;
    },
    setIsTyping(state, payload) {
      state.isTyping = payload;
    },
    setBackChat(state) {
      state.ticket = [];
    },
    setMessageList(state, message) {
      const isTicketIn = state.messageList.find(
        (element) =>
          message.ChatId === element.id || message.chatId === element.id
      );
      if (!isTicketIn) {
        this.commit("b2bSignalRStore/addTicketIdInMessageList", message);
      }
      state.messageList.forEach((element) => {
        if (element.id == message.ChatId || message.chatId === element.id) {
          element.messages.push(message);
        }
      });
    },
    addTicketIdInMessageList(state, payload) {
      const chatId = {
        id: payload.chatId || payload.ChatId,
        messages: payload.messages ? payload.messages[0] : [],
      };
      state.messageList.push(chatId);
    },

    setUserId(state, id) {
      state.userId = id;
    },
    setUserToken(state, token) {
      state.userToken = token;
    },
    userTrackerStart(state) {},
    setTicket(state, ticket) {
      state.ticket = { data: ticket };
    },

    leaveGroup(state) {
      const ticketChat =
        "TicketChat_" + state.ticket.data ? state.ticket.data.id : null;
      if (state.ticket.data && state.ticket.data.id) {
        state.customerSupportHub.invoke(state.key.leaveGroup, ticketChat);
        this.commit("signalRStore/setBackChat");
      }
    },

    updateMessageSentDate(state, payload) {
      const selectedMessage = state.messageList.find((msg) => {
        return msg.id == payload.chatId;
      });
      const index = selectedMessage.messages.findIndex(
        (msg) => msg.Id === payload.id
      );
      if (index !== -1) {
        const utcDate = new Date(payload.sentDate);
        const hours = utcDate.getHours();
        const minutes = utcDate.getMinutes();
        const formattedMinute = minutes < 10 ? `0${minutes}` : `${minutes}`;

        const sentDate = `${hours}:${formattedMinute}`;
        const updatedMessage = {
          ...selectedMessage.messages[index],
          sentDate: sentDate,
        };
        selectedMessage.messages = [
          ...selectedMessage.messages.slice(0, index),
          updatedMessage,
          ...selectedMessage.messages.slice(index + 1),
        ];
      }
    },

    checkTicket(state, payload) {
      if (
        state.ticket.data &&
        state.ticket.data.id &&
        state.ticket.data.id == payload.id
      ) {
        state.ticket.data = payload;
      }
    },

    setOldMessages(state, payload) {
      if (state.messageList.find((item) => item.id == state.ticket.data.id)) {
        state.messageList.forEach((item) => {
          if (item.id == state.ticket.data.id) {
            item.messages = payload;
          }
        });
      } else {
        const message = { chatId: state.ticket.data.id, messages: [payload] };
        this.commit("b2bSignalRStore/addTicketIdInMessageList", message);
      }
    },
    resetTicket(state) {
      state.ticket = [];
    },
    updateTicket(state, payload) {
      state.updateTicket = payload;
    },
  },
  getters: {
    getIsTyping(state) {
      return state.isTyping;
    },
    getUserId(state) {
      return state.userId;
    },
    getToken(state) {
      return state.userToken;
    },
    getUser(state) {
      return state.user;
    },
    getTicket(state) {
      return state.ticket;
    },
    getMessageList(state) {
      const foundMessage = state.messageList.find((message) => {
        if (state.ticket.data) {
          return message.id === state.ticket.data.id;
        } else {
          return [];
        }
      });
      if (foundMessage && foundMessage.messages) {
        // messages dizisini değiştirmeden sıralanmış yeni bir dizi oluştur
        const sortedMessages = [...foundMessage.messages].sort(
          (a, b) => new Date(a.sentDate) - new Date(b.sentDate)
        );
        return sortedMessages;
      }

      return [];
    },
    getUpdateTicket(state) {
      return state.updateTicket;
    },
  },
  actions: {
    async listenTyping({ state, commit, dispatch }) {
      customerSupport.on(state.key.Typing, (data) => {
        if (data.userId !== state.userId) {
          commit("setIsTyping", data.isTyping);
        }
      });
    },
    async joinGroup({ state, commit, dispatch }) {
      const ticketChat = "TicketChat_" + state.ticket.data.id;
      customerSupport.invoke(state.key.joinGroup, ticketChat);
      dispatch("listenTyping");
    },
    async hubStarts({ commit, state, dispatch }) {
      await userTrackerHub(state.signalRToken);
      await customerSupportHub(state.signalRToken);
      await loggerHub(state.signalRToken);
      try {
        await startHub(userTracker);
        await startHub(customerSupport);
        commit("listenMessage");
        dispatch("listenTicket");
      } catch (error) {
        console.error(error);
        if (state.count <= 5) {
          setTimeout(async () => {
            await dispatch("addUserToken", localStorage.getItem("UserToken"));
          }, 5000);
        }
        commit("addCount");
      }
    },
    async createTicket({ commit, dispatch, state }, ticketValue) {
      console.log("ticketValue :>> ", ticketValue);
      return new Promise((resolve, reject) => {
        try {
          const ticket = {
            description: ticketValue.textTicket,
            priority: ticketValue.priority,
            subject: ticketValue.textAbout,
            userId: state.userId,
          };
          customerSupport
            .invoke(state.key.CreateTicket, ticket)
            .then((data) => {
              state.ticket = data;
              dispatch("joinGroup");
            });
          resolve({ status: 200 });
        } catch (err) {
          reject(err);
        }
      });
    },
    async sendMessage({ commit, state }, messageValue) {
      const message = {
        Id: messageValue.id,
        ChatId: state.ticket.data.id,
        Message: messageValue.messageText,
        SenderId: state.userId,
      };

      customerSupport
        .invoke(state.key.SendMessage, message)
        .then((data) => {})
        .catch((err) => {});
    },
    async connectSelectedTicket({ commit }, ticket) {
      const setTicket = {
        ...ticket,
      };
      commit("setTicket", setTicket);
    },
    async backChat({ commit }) {
      // commit("leaveGroup");
    },
    sendTyping({ state }, payload) {
      customerSupport.invoke(
        state.key.SendTypingNotification,
        payload,
        payload.ChatId
      );
    },
    async addUserAndUserId({ commit }, payload) {
      commit("setUser", payload);
      commit("setUserId", payload.id);
    },

    async closeConnection({ state, dispatch }) {
      await stopHub(customerSupport);
      await stopHub(userTracker);
      state.userId = null;
      state.user = null;
      state.userToken = null;
      state.ticket = [];
      state.messageList = [];
      state.userTrackerConnection = null;
      state.customerSupportHubConnection = null;
      state.isTyping = false;
      state.userTracker = null;
      state.customerSupportHub = null;
      dispatch("resetState");
    },
    async fetchAllMessage({ state, commit }) {
      await comAxiosWithToken(state.userToken)
        .get(`/api/Messages/${state.ticket.data.id}`)
        .then((response) => {
          commit("setOldMessages", response.data);
        })
        .catch((error) => {
          console.error(error);
        });
    },
    async resetState({ commit, dispatch }) {
      commit("resetState");
      dispatch("b2bCustomerSupportStore/resetCustomerSupport", null, {
        root: true,
      });
    },
    async listenTicket({ commit, state, dispatch }) {
      customerSupport.on(state.key.TicketUpdated, (data) => {
        commit("updateTicket", data);
      });
    },

    async checkSelectedTicket({ commit }, payload) {
      commit("checkTicket", payload);
    },
    async updateIsRating({ commit, state }, payload) {
      const ticket = { ...payload.data, isRated: true };
      customerSupport.invoke(state.key.UpdateTicket, ticket, payload.data);
    },
    async listenMessage({ state, commit }) {
      customerSupport.on(state.key.NewMessage, (data) => {
        commit("setMessageList", data);
      });
    },
  },
};
