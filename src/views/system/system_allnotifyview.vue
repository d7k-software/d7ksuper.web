<template>
  <div>
    <vs-card style="background-color: #e5e5e5">
      <div class="vx-row">
        <div class="vx-col w-full lg:w-2/12">
          <vs-button
            color="success"
            icon="icon-print"
            icon-pack="feather"
            class="w-full"
            @click="readNotification()"
            >Tümü Okundu Yap</vs-button
          >
        </div>
        <div class="vx-col w-full lg:w-10/12">
          <vs-card :key="indextr" v-for="(tr, indextr) in unreadNotifications">
            <div class="vx-row" @click="update(tr.id)">
              <div class="vx-col w-full lg:w-1/12">
                <span v-if="tr.isRead == true">{{ tr.id }}</span>
                <span style="font-weight: bold" v-if="tr.isRead == false">{{
                  tr.id
                }}</span>
              </div>
              <div class="vx-col w-full lg:w-3/12">
                <span v-if="tr.isRead == true">{{ tr.title }}</span>
                <span style="font-weight: bold" v-if="tr.isRead == false">{{
                  tr.title
                }}</span>
              </div>

              <div class="vx-col w-full lg:w-7/12">
                <span v-if="tr.isRead == true">{{ tr.description }}</span>
                <span style="font-weight: bold" v-if="tr.isRead == false">{{
                  tr.description
                }}</span>
              </div>

              <div class="vx-col w-full lg:w-1/12">
                <span v-if="tr.isRead == true">{{ elapsedTime(tr.time) }}</span>
                <span style="font-weight: bold" v-if="tr.isRead == false">{{
                  elapsedTime(tr.time)
                }}</span>
              </div>
            </div>
          </vs-card>
        </div>
      </div>
    </vs-card>
  </div>
</template>

<script>
import VuePerfectScrollbar from "vue-perfect-scrollbar";

export default {
  components: {
    VuePerfectScrollbar,
  },
  data() {
    return {
      unreadNotifications: [],
      settings: {
        maxScrollbarLength: 60,
        wheelSpeed: 0.6,
      },
      notifyCount: 0,
    };
  },
  computed: {},
  methods: {
    async readNotification() {
      this.$http.post("v1/Notify/ReadAllUserNotification").then((x) => {
        this.notifyCount = 0;
        this.$vs.notify({
          title: "Başarılı",
          text: x.data.message,
          color: "success",
          position: "top-center",
        });
        this.unreadNotifications.forEach((s) => {
          s.isRead = true;
        });
      });
    },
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
      this.$http.get("v1/Notify/GetNotifications").then((x) => {
        this.unreadNotifications = x.data.data;
        this.unreadNotifications.forEach((a) => {
          a.time = a.created;
        });
      });
    },
    async update(id) {
      var notificationId = id;

      this.$http
        .post("v1/Notify/UpdateReadNotification/" + notificationId)
        .then((x) => {
          this.$vs.notify({
            title: "Başarılı",
            text: x.data.message,
            color: "success",
            position: "bottom-right",
          });

          this.unreadNotifications.forEach((s) => {
            if (s.id == id) {
              if (s.isRead == false) {
                s.isRead = true;
              } else {
                s.isRead = false;
              }
            }
          });
        });
    },
  },
  created() {
    this.getNotification();
  },
};
</script>
