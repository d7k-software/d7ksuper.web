<template>
  <!-- NOTIFICATIONS -->
  <vs-dropdown vs-custom-content vs-trigger-click class="cursor-pointer">
    <feather-icon
      icon="BellIcon"
      class="cursor-pointer mt-1 sm:mr-6 mr-2"
      :badge="notifyCount"
    />

    <vs-dropdown-menu
      class="notification-dropdown dropdown-custom vx-navbar-dropdown"
      style="width: 450px !important"
    >
      <div
        class="notification-top text-center p-5 bg-primary text-white"
        style="background-color: #4ac76b !important"
        v-if="notifyCount == 0"
      >
        <h3 class="text-white">
          {{ notifyCount }}
          {{ $t('layout.notifications.new') }}
        </h3>
        <p class="opacity-75">
          {{ $t('layout.notifications.systemNotification') }}
        </p>
      </div>
      <div
        class="notification-top text-center p-5 bg-primary text-white"
        v-if="notifyCount > 0"
      >
        <h3 class="text-white">
          {{ notifyCount }}
          {{ $t('layout.notifications.new') }}
        </h3>
        <p class="opacity-75">
          {{ $t('layout.notifications.systemNotification') }}
        </p>
      </div>

      <component
        :is="scrollbarTag"
        ref="mainSidebarPs"
        class="scroll-area--nofications-dropdown p-0 mb-10"
        :settings="settings"
        :key="$vs.rtl"
        style="margin-top: 15px"
      >
        <ul class="bordered-items">
          <li
            v-for="ntf in unreadNotifications"
            :key="ntf.index"
            style="margin-top: -13px"
          >
            <vs-card>
              <div class="vx-row" @click="update(ntf.index, ntf.isVisited)">
                <div class="vx-col w-full">
                  <div class="vx-row">
                    <div class="vx-col w-full lg:w-1/12">
                      <feather-icon
                        :icon="ntf.icon"
                        style="color: #efefef !important"
                        v-if="ntf.isVisited == true"
                      ></feather-icon>
                      <feather-icon
                        :icon="ntf.icon"
                        v-if="ntf.isVisited == false"
                      ></feather-icon>
                    </div>
                    <div class="vx-col w-full lg:w-8/12">
                      <span v-if="ntf.isVisited == true">
                        {{ ntf.title }}
                      </span>
                      <span
                        style="font-weight: bold"
                        v-if="ntf.isVisited == false"
                      >
                        {{ ntf.title }}
                      </span>
                    </div>
                    <div class="vx-col w-full lg:w-3/12">
                      <span style="fontsize: 9px">
                        {{ elapsedTime(ntf.time) }}
                      </span>
                    </div>
                  </div>
                  <div class="vx-row">
                    <div class="vx-col w-full">
                      <span v-if="ntf.isVisited == true">{{ ntf.msg }}</span>

                      <span
                        style="font-weight: bold"
                        v-if="ntf.isVisited == false"
                        >{{ ntf.msg }}</span
                      >
                    </div>
                  </div>
                </div>
              </div>
            </vs-card>
          </li>
        </ul>
      </component>

      <div
        class="checkout-footer fixed bottom-0 rounded-b-lg text-primary w-full p-2 font-semibold text-center border border-b-0 border-l-0 border-r-0 border-solid d-theme-border-grey-light cursor-pointer"
      >
        <div class="vx-row">
          <div class="vx-col w-full lg:w-6/12">
            <vs-button
              color="success"
              icon="icon-print"
              icon-pack="feather"
              class="w-full"
              @click="readNotification()"
            >
              {{ $t('layout.notifications.markAllRead') }}
            </vs-button>
          </div>
          <div class="vx-col w-full lg:w-6/12">
            <vs-button
              color="success"
              icon="icon-print"
              icon-pack="feather"
              class="w-full"
              @click="push()"
            >
              {{ $t('layout.notifications.allNotifications') }}
            </vs-button>
          </div>
        </div>
      </div>
    </vs-dropdown-menu>
  </vs-dropdown>
</template>

<script>
import VuePerfectScrollbar from "vue-perfect-scrollbar";
import layoutMessages from "@/views/Languages/Layout.js";
export default {
  components: {
    VuePerfectScrollbar,
  },
  data() {
    return {
      messaging: null,
      unreadNotifications: [],
      settings: {
        maxScrollbarLength: 60,
        wheelSpeed: 0.6,
      },
      notifyCount: 0,
      notificationInterval: null,
    };
  },
  computed: {
    scrollbarTag() {
      return this.$store.getters.scrollbarTag;
    },
  },
  mounted() {
    // Layout çevirilerini i18n'e merge et
    if (this.$i18n && layoutMessages) {
      Object.keys(layoutMessages).forEach((locale) => {
        this.$i18n.mergeLocaleMessage(locale, layoutMessages[locale]);
      });
    }

    // Periyodik olarak bildirim sayısını kontrol et (her 30 saniyede bir)
    this.notificationInterval = setInterval(() => {
      this.getNotificationCount();
    }, 30000); // 30 saniye

    // Firebase messaging'i güvenli bir şekilde başlat
    this.initFirebaseMessaging();
  },
  beforeDestroy() {
    // Interval'i temizle
    if (this.notificationInterval) {
      clearInterval(this.notificationInterval);
      this.notificationInterval = null;
    }
  },

  methods: {
    elapsedTime(startTime) {
      const x = new Date(startTime);
      const now = new Date();
      let timeDiff = now - x;
      timeDiff /= 1000;

      const seconds = Math.round(timeDiff);
      timeDiff = Math.floor(timeDiff / 60);

      const minutes = Math.round(timeDiff % 60);
      timeDiff = Math.floor(timeDiff / 60);

      const hours = Math.round(timeDiff % 24);
      timeDiff = Math.floor(timeDiff / 24);

      const days = Math.round(timeDiff % 365);
      timeDiff = Math.floor(timeDiff / 365);

      const years = timeDiff;

      if (years > 0) {
        return `${years + (years > 1 ? " Yıl " : " Yıl ")}önce`;
      } else if (days > 0) {
        return `${days + (days > 1 ? " Gün " : " Gün ")}önce`;
      } else if (hours > 0) {
        return `${hours + (hours > 1 ? " Saat " : " Saat ")}önce`;
      } else if (minutes > 0) {
        return `${minutes + (minutes > 1 ? " Dakika " : " Dakika ")}önce`;
      } else if (seconds > 0) {
        return seconds + (seconds > 1 ? " Saniye önce" : "şimdi");
      }

      return "şimdi";
    },
    // Method for creating dummy notification time
    randomDate({ hr, min, sec }) {
      const date = new Date();

      if (hr) date.setHours(date.getHours() - hr);
      if (min) date.setMinutes(date.getMinutes() - min);
      if (sec) date.setSeconds(date.getSeconds() - sec);

      return date;
    },
    getNotification() {
      this.unreadNotifications = [];
      this.$http.get("v1/Notify/GetNotifications20").then((x) => {
        var notifi = x.data.data;
        var index = 0;

        notifi.forEach((noti) => {
          index++;
          this.unreadNotifications.push({
            index: noti.id,
            title: noti.title,
            msg: noti.description,
            icon: "CalendarIcon",
            time: noti.created,
            category: "info",
            isVisited: noti.isRead,
          });
        });
      });
    },
    getNotificationCount() {
      var sonBildirimSayisi = this.notifyCount;
      this.$http
        .get("v1/Notify/GetUserNotReadedNotificationsCount")
        .then((x) => {
          this.notifyCount = x.data.data;
          if (sonBildirimSayisi != this.notifyCount) {
            this.getNotification();
          }
        });
    },
    async readNotification() {
      this.$http.post("v1/Notify/ReadAllUserNotification").then((x) => {
        this.notifyCount = 0;
        this.$vs.notify({
          title: this.$t("layout.common.successTitle"),
          text: x.data.message,
          color: "success",
          position: "top-center",
        });
        this.unreadNotifications.forEach((s) => {
          s.isVisited = true;
        });
      });
    },
    push() {
      this.$router.push("/system/system_allnotifyview");
    },
    async update(id, visible) {
      var notificationId = id;

      this.$http
        .post("v1/Notify/UpdateReadNotification/" + notificationId)
        .then((x) => {
          this.$vs.notify({
            title: this.$t("layout.common.successTitle"),
            text: x.data.message,
            color: "success",
            position: "bottom-right",
          });
          this.getNotificationCount();
          this.unreadNotifications.forEach((s) => {
            if (s.index == id) {
              if (s.isVisited == false) {
                s.isVisited = true;
              } else {
                s.isVisited = false;
              }
            }
          });
        });
    },
    async initFirebaseMessaging() {
      try {
        // Firebase'in yüklenmesini bekle - güvenli kontrol
        if (this.$initFirebase && typeof this.$initFirebase === 'function') {
          const firebase = await this.$initFirebase();
          await import("firebase/messaging");
          
          // Firebase messaging instance'ını al
          if (firebase && firebase.messaging) {
            this.messaging = firebase.messaging();
            
            // onMessage listener'ı ekle
            if (this.messaging && this.messaging.onMessage) {
              this.messaging.onMessage((payload) => {
                this.getNotificationCount();
                var notification = payload.notification;
                this.$vs.notify({
                  time: 4000,
                  title: notification.title,
                  text: notification.body,
                  color: "success",
                  position: "top-right",
                  icon: "mail",
                });
                this.unreadNotifications.push({
                  index: 0,
                  title: notification.title,
                  msg: notification.body,
                  icon: "CalendarIcon",
                  time: new Date(),
                  category: "info",
                  isVisited: false,
                });
              });
            }
          }
        }
      } catch (e) {
        // Firebase yüklenemedi, sessizce geç
        // console.log("Firebase messaging başlatılamadı:", e);
      }
    },
  },
  created() {
    this.getNotification();
    this.getNotificationCount();
  },
};
</script>
