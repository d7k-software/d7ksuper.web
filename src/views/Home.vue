<template>
  <div id="profile-page">
    <!-- COL AREA -->
    <div class="vx-row">
      <!-- COL 1 -->
      <div class="vx-col w-full lg:w-1/4">
        <!-- TWITER FEEDS -->
        <vx-card title="Twitter" class="mt-base">
          <ul class="twitter-feeds-list">
            <li class="twitter-feed">
              <Timeline
                id="d7ksuper"
                sourceType="profile"
                :options="{ tweetLimit: '3' }"
              />
            </li>
          </ul>
        </vx-card>
      </div>

      <!-- COL 2 -->
      <div class="vx-col w-full lg:w-1/2">
        <vx-card
          class="mt-base"
          v-for="(post, index) in newsData.filter((x) => x.isCover == true)"
          :key="index"
        >
          <div>
            <!-- POST HEADER -->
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

            <!-- POST CONTENT -->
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
      <div class="vx-col w-full lg:w-1/4">
        <!-- LATEST PHOTOS -->
        <vx-card title="Duyurular" class="mt-base">
          <div class="vx-row pt-2">
            <div class="vx-col w-full">
              <vx-timeline
                :data="
                  newsData != null
                    ? newsData.filter((x) => x.isCover == false)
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
export default {
  data() {
    return {
      isNavOpen: false,
      newsData: [],
      wasSidebarOpen: null,
    };
  },
  metaInfo() {
    return {
      title: "Home",
    };
  },
  methods: {
    async getData() {
      this.$vs.loading();
      var notices = await this.$http.get("v1/Notice/GetNotices");
      this.newsData = notices.data.data;
      this.$vs.loading.close();
    },
  },
  components: {
    Tweet,
    Moment,
    Timeline,
    VxTimeline,
  },
  mounted() {
    this.wasSidebarOpen = this.$store.state.reduceButton;
    this.$store.commit("TOGGLE_REDUCE_BUTTON", true);
    this.getData();
  },
  beforeDestroy() {
    if (!this.wasSidebarOpen) this.$store.commit("TOGGLE_REDUCE_BUTTON", false);
  },
};
</script>

<style lang="scss">
@import "@/assets/scss/vuexy/pages/profile.scss";
</style>
