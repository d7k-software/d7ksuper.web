<template>

  <div id="profile-page">
     
    <div class="vx-row" v-if="isTrue">
      <div class="vx-col w-full lg:w-1/3">
        <statistics-card-line
          hideChart
          class="mb-base"
          :icon="
            parseInt(currency['USD'].degisim) < 0
              ? 'TrendingDownIcon'
              : 'TrendingUpIcon'
          "
          icon-right
          :statistic="currency['USD'].satis + ' $'"
          statisticTitle="Dolar"
        />
      </div>
      <div class="vx-col w-full lg:w-1/3">
        <statistics-card-line
          hideChart
          class="mb-base"
          :icon="
            parseInt(currency['EUR'].degisim) < 0
              ? 'TrendingDownIcon'
              : 'TrendingUpIcon'
          "
          icon-right
          :statistic="currency['EUR'].satis + ' €'"
          statisticTitle="Euro"
        />
      </div>
      <div class="vx-col w-full lg:w-1/3">
        <statistics-card-line
          hideChart
          class="mb-base"
          :icon="
            parseInt(currency['GBP'].degisim) < 0
              ? 'TrendingDownIcon'
              : 'TrendingUpIcon'
          "
          icon-right
          :statistic="currency['GBP'].satis + ' £'"
          statisticTitle="İngiliz Sterlini"
        />
      </div>
    </div>
    <div class="vx-row">
      <div class="vx-col w-full lg:w-2/3">
        <vx-card
          class="mt-base"
          v-for="(post, index) in newsData.filter((x) => x.isCover == true)"
          :key="index"
        >
          <div>
            <div class="post-header flex justify-between mb-4">
              <div class="flex items-center">
                <div>
                  <vs-avatar
                    class="m-0"
                    src="https://i.ibb.co/JCLZDX7/d7ksuper1024.jpg"
                    size="45px"
                  ></vs-avatar>
                </div>
                <div class="ml-4">
                  <h6>D7kSuper</h6>
                  <small>{{ post.created | moment("DD.MM.YYYY hh:mm") }}</small>
                </div>
              </div>
              <div class="flex">
                <feather-icon
                  class="ml-4"
                  icon="HeartIcon"
                  svgClasses="text-danger fill-current stroke-current"
                ></feather-icon>
              </div>
            </div>
            <div class="post-content">
              <h4>{{ post.caption }}</h4>
              <br />
              <p v-html="post.description"></p>
            </div>
            <div class="post-media-container mb-6 mt-4">
              <ul class="flex post-media-list">
                <li class="post-media m-1 w-full">
                  <img
                    class="responsive rounded"
                    :src="post.coverPhotoUrl"
                    alt="user-upload"
                  />
                </li>
              </ul>
            </div>
          </div>
        </vx-card>
      </div>
      <div class="vx-col w-full lg:w-1/3">
        <vx-card title="Duyurular" class="mt-base">
          <div class="vx-row pt-2">
            <div class="vx-col w-full">
              <vx-timeline
                :data="
                  newsData != null
                    ? newsData
                        .filter((x) => x.isCover == false)
                        .filter((y) => y.isHtml == false)
                    : null
                "
              />
            </div>
          </div>
        </vx-card>
      </div>
    </div>
  </div>
</template>

<script>
import { Tweet, Moment, Timeline } from "vue-tweet-embed";
import VxTimeline from "@/components/VxTimeline";
import StatisticsCardLine from "@/components/statistics-cards/StatisticsCardLine.vue";
export default {
  data() {
    return {
      isNavOpen: false,
      newsData: [],
      wasSidebarOpen: null,
      currency: [],
      isTrue: false,
      profileInfo: {},
      logoutResponse: {},
    };
  },
  metaInfo() {
    return {
      title: "Ana Sayfa",
    };
  },
  methods: {
    async getData() {
      this.$vs.loading();
      var notices = await this.$http.get("v1/Notice/GetNotices");
      this.newsData = notices.data.data;
      this.$vs.loading.close();
    },
    async getCurrency() {
      this.$vs.loading();
      fetch("https://api.genelpara.com/embed/doviz.json")
        .then((res) => res.json())
        .then((out) => {
          this.currency = out;
          this.isTrue = true;
          console.table(out);
        })
        .catch((err) => {
          throw err;
        });
      this.$vs.loading.close();
    },
    async getProfile() {
      var response = await this.$http.get("v1/User/GetProfileInfo");
      this.profileInfo = response.data.data;
      if (this.profileInfo.isActive === false) {
        var responseLogout = await this.$http.get("v1/User/TokenRemoveWeb");
        this.logoutResponse = responseLogout.data.succeeded;
        if (this.logoutResponse === true) {
          localStorage.removeItem("UserToken");
          this.$router.push("/pages/login").catch(() => {});
        }
      }
    },
  },
  components: {
    Tweet,
    Moment,
    Timeline,
    VxTimeline,
    StatisticsCardLine,
  },
  mounted() {
    this.wasSidebarOpen = this.$store.state.reduceButton;
    this.$store.commit("TOGGLE_REDUCE_BUTTON", true);
    this.getData();
    this.getCurrency();
    this.getProfile();
  },
  beforeDestroy() {
    if (!this.wasSidebarOpen) this.$store.commit("TOGGLE_REDUCE_BUTTON", false);
  },
  created() {
    const response = localStorage.getItem("WebOzelAnasayfa");
console.log("response = " + response)
    if (response != "") {
      this.$router.push({
        name: response,
      });
    } else {
      this.$router.push({
        name: "home",
      });
    }
  },
};
</script>

<style lang="scss">
@import "@/assets/scss/vuexy/pages/profile.scss";
</style>
