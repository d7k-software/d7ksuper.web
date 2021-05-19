<template>
  <!-- NOTIFICATIONS -->
  <vx-tooltip text="Sıkça Sorulan Sorular" position="bottom">
    <feather-icon
        icon="HelpCircleIcon"
        class="cursor-pointer mt-1 sm:mr-6 mr-2"
        badge=""
        @click="askPage"
      />
  </vx-tooltip>  
</template>

<script>
import VuePerfectScrollbar from "vue-perfect-scrollbar";
import axios from "axios";
export default {
  components: {
    VuePerfectScrollbar,
  },
  data() {
    return {
      settings: {
        maxScrollbarLength: 60,
        wheelSpeed: 0.6,
      },
      selectedFirm: [],
      firmList: [],
    };
  },
  mounted() {
    this.getUserData();
  },
  computed: {
    scrollbarTag() {
      return this.$store.getters.scrollbarTag;
    },
  },
  methods: {
    getUserData() {
      this.selectedFirm = JSON.parse(localStorage.getItem("UserData"));
      this.firmList = this.selectedFirm.companies;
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
    askPage() {
      window.open("https://d7ksuper.com/sss/website.html", "_blank");
    },
    // Method for creating dummy notification time
  },
};
</script>