<template>
  <div
    class="vs-con-loading__container h-screen"
    id="home_loading"
    v-if="getIsLoad"
    style="background-color: white"
  ></div>
  <div v-else>
    <div v-if="getMainPage == null">
      <component :is="mainComponent"></component>
    </div>
    <div v-else>
      <div id="profile-page" v-if="getMainPage === 'ANASAYFA'">
        <div class="vx-row">
          <div class="vx-col w-full lg:w-2/3">
            <vx-card
              class="mt-base"
              style="margin-top: 0 !important"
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
                      <small>{{
                        post.created | moment("DD.MM.YYYY hh:mm")
                      }}</small>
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
            <vx-card
              title="Duyurular"
              class="mt-base"
              style="margin-top: 0 !important"
            >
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
      <div v-else>
        <component :is="mainComponent"></component>
      </div>
    </div>
  </div>
</template>

<script>
// Hiç data dönmüyorsa boş anasayfa gözüksün eğer ben default yazdıysam element tablosuna içerdeki sayfa yoksa hiç bir şey yok

import { Tweet, Moment, Timeline } from "vue-tweet-embed";
import VxTimeline from "@/components/VxTimeline";
var emitter = require("tiny-emitter/instance");
var convert = require("xml-js");
import b2bUcantay from "@/views/cusomview/tekliftopla";
import etisan from "@/views/cusomview/teklifToplamaMaliyetlendirme";
import { mapGetters } from "vuex";
import defaultMain from "@/views/pages/anasayfa.vue";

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

      loading: true,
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
    async getProfile() {
      var response = await this.$http.get("v1/User/GetProfileInfo");
      this.profileInfo = response.data.data;
      if (this.profileInfo.isActive === false) {
        var responseLogout = await this.$http.get(
          "v1/User/TokenRemoveWeb?regToken=" +
            localStorage.getItem("NotifiToken")
        );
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
    b2bUcantay,
    etisan,
    defaultMain,
  },
  mounted() {
    this.wasSidebarOpen = this.$store.state.reduceButton;
    this.$store.commit("TOGGLE_REDUCE_BUTTON", true);
    this.getData();
    this.getProfile();

    if (this.getIsLoad) {
      this.$vs.loading({
        container: "#home_loading",
        scale: 0.6,
      });
    }
  },

  beforeDestroy() {
    if (!this.wasSidebarOpen) this.$store.commit("TOGGLE_REDUCE_BUTTON", false);
  },
  async created() {
    const response = localStorage.getItem("WebOzelAnasayfa");
    if (response != "") {
      if (response == "finansHome") {
        emitter.emit("ParaBirimiGoster", true);
      } else {
        emitter.emit("ParaBirimiGoster", false);
      }
      this.$router.push({
        name: response,
      });
    } else {
      // this.$router.push({
      //   name: "home",
      // });
    }
    this.$vs.loading();
  },
  computed: {
    mainComponent() {
      // getMainPage'e göre bileşeni döndür
      if (this.getMainPage === "tekliftopla") {
        return "b2bUcantay"; // string olarak döndür
      } else if (this.getMainPage == "teklifToplamaMaliyetlendirme") {
        return "etisan";
      } else if (this.getMainPage == "Giris") {
        return "defaultMain";
      }
      return null; // varsayılan bir değer döndürebilirsiniz
    },
    ...mapGetters("platformSettingsStore", ["getMainPage", "getIsLoad"]),
  },
  watch: {
    getIsLoad(value) {
      if (value) {
        this.$vs.loading({
          container: "#home_loading",
          scale: 0.6,
        });
      } else {
        this.$vs.loading.close("#home_loading > .con-vs-loading");
      }
    },
  },
};
</script>

<style lang="scss">
@import "@/assets/scss/vuexy/pages/profile.scss";
</style>
