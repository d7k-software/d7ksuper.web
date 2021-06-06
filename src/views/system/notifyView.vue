
<template>
  <div id="knowledge-base-page">
    <!-- JUMBOTRON -->
    <div class="knowledge-base-jumbotron">
      <div
        class="knowledge-base-jumbotron-content lg:p-32 md:p-24 sm:p-16 p-8 rounded-lg mb-base"
      >
        <h1 class="mb-1 text-white">DUYURULAR</h1>
        <p class="text-white">Tüm duyurularınızı takip edebilirsiniz</p>
        <vs-input
          icon-pack="feather"
          icon="icon-search"
          placeholder="Search"
          v-model="searchNotices"
          class="is-label-placeholder"
          @input="searchResultNotices"
        />
        <vs-button
          class="mt-4"
          type="border"
          color="#b9b9b9"
          @click="addNoticePopup = true"
          >Duyuru Ekle</vs-button
        >
      </div>
      <vs-popup
        class="holamundo"
        title="Resim Ekle"
        :active.sync="addNoticeImagePopup"
      >
        <input type="file" @change="handleFileChange" />
        <!-- <vs-upload
          :headers="headers"
          fileName="file"
          :action="uploadUrl"
          @on-success="successUpload"
        /> -->

        <vs-button
          class="mt-4"
          type="filled"
          color="success"
          @click="addImageUpload()"
          >Resim Ekle</vs-button
        >
      </vs-popup>
      <vs-popup
        class="holamundo"
        title="Yeni Duyuru Ekle"
        :active.sync="addNoticePopup"
      >
        <vs-input
          label="Başlık"
          placeholder="Başlık"
          name="email"
          icon-no-border
          class="w-full"
          v-model="addNoticeRequest.caption"
          icon="icon icon-user"
          icon-pack="feather"
        />
        <br />
        <vs-textarea
          label="Açıklama"
          height="200px"
          v-html="addNoticeRequest.description"
        />

        <br />
        <vs-checkbox v-model="addNoticeRequest.IsHtml"
          >Açıklama Html olarak mı eklendi?</vs-checkbox
        >
        <br />
        <vs-checkbox v-model="addNoticeRequest.IsCover"
          >Kapak Görünürlüğü</vs-checkbox
        >
        <br />
        <vs-checkbox v-model="addNoticeRequest.isActive"
          >Görünürlük</vs-checkbox
        >
        <vs-button
          style="width: 100%; margin-top: 10px"
          color="success"
          type="filled"
          @click="addNotice()"
          >Ekle</vs-button
        >
      </vs-popup>
    </div>

    <!-- KNOWLEDGE BASE CARDS  -->
    <div class="vx-row">
      <div
        class="vx-col w-full md:w-1/3 sm:w-1/2 mb-base"
        v-for="item in tempNotices"
        :key="item.caption"
        @click="$router.push(item.url).catch(() => {})"
      >
        <vx-card class="text-center cursor-pointer" @click="selectNotice(item)">
          <img
            :src="item.coverPhotoUrl"
            alt="graphic"
            width="180"
            class="mx-auto mb-4"
          />
          <h4 class="mb-2">{{ item.caption.toUpperCase() }}</h4>
        </vx-card>
      </div>
    </div>

    <vs-popup
      class="holamundo"
      title="Duyuruyu Düzenle"
      :active.sync="updateNoticePopup"
    >
      <vs-input
        label="Başlık"
        placeholder="Başlık"
        name="email"
        icon-no-border
        class="w-full"
        icon="icon icon-user"
        icon-pack="feather"
        v-model="selectedNotice.caption"
      />
      <br />
      <vs-textarea label="Açıklama" v-model="selectedNotice.description" />

      <br />
      <vs-checkbox v-model="selectedNotice.isHtml"
        >Açıklama Html olarak mı eklendi?</vs-checkbox
      >
      <br />
      <vs-checkbox v-model="selectedNotice.isCover"
        >Kapak Görünürlüğü</vs-checkbox
      >
      <br />
      <vs-checkbox v-model="selectedNotice.isActive">Görünürlük</vs-checkbox>
      <br />
      <vs-button
        style="width: 100%; margin-top: 10px"
        color="success"
        type="filled"
        @click="updateNotice()"
        >Düzenle</vs-button
      >
      <vs-button
        style="width: 100%; margin-top: 10px"
        color="success"
        type="filled"
        @click="deleteNotice()"
        >Duyuruyu Sil</vs-button
      >
    </vs-popup>
  </div>
</template>

<script>
import services from "../../adminServices";
import notify from "devextreme/ui/notify";

export default {
  data() {
    return {
      notices: [],
      tempNotices: [],
      searchNotices: "",
      addNoticePopup: false,
      addNoticePopup: false,
      updateNoticeImagePopup: false,
      updateNoticePopup: false,
      selectedNotice: {},
      uploadUrl: "",
      addNoticeRequest: {
        caption: "",
        description: "",
        IsHtml: false,
        IsCover: false,
        coverPhotoUrl: "",
        isActive: false,
      },
      updateNoticeRequest: {
        id: 0,
        caption: "",
        description: "",
        IsHtml: false,
        IsCover: false,
        coverPhotoUrl: "",
      },
      file: null,
      selectedId: 0,
      eklemeCevap: "",
      duzenlemeCevap: "",
      headers: {
        ApiKey: "2120C63E-E82C-42C6-B222-820601C50647",
      },
    };
  },
  computed: {
    searchResultNotices(data) {
      console.log(data.searchNotices);
      if (data.searchNotices.length > 2) {
        console.log(data.searchNotices.length);
        this.tempNotices = this.tempNotices.filter((item) => {
          return item.caption
            .toLowerCase()
            .includes(data.searchNotices.toLowerCase());
        });
      } else {
        this.tempNotices = this.notices;
      }
    },
  },
  methods: {
    async getNotices() {
      this.notices = await services.get("Notify/GetNotices", this);
      this.tempNotices = this.notices;
    },
    async addNotice() {
      this.eklemeCevap = await services.post(
        "Notify/AddNotice",
        this.addNoticeRequest,
        this
      );
      notify("Bildirim Eklendi", "success", 1500);
      console.log(this.eklemeCevap);
      this.uploadUrl = `https://admin.api.d7ksuper.com/api/Notify/AddNoticeImage?noticeId=${this.eklemeCevap.id}`;
      this.addNoticePopup = false;
      this.addNoticeImagePopup = true;
    },
    async updateNotice() {
      console.log(this.selectedNotice);
      this.duzenlemeCevap = await services.post(
        "Notify/UpdateNotice",
        this.selectedNotice,
        this
      );
      notify("Bildirim Düzenlendi", "success", 1500);
      console.log(this.duzenlemeCevap);
      this.updateNoticePopup = false;
    },
    handleFileChange(evt) {
      console.log(evt);
      console.log(evt.target);
      this.file = evt.target.files[0];
    },
    async addImageUpload() {
      await services.postData(
        `Notify/AddNoticeImage?noticeId=${this.eklemeCevap.id}`,
        this.file,
        this
      );
      notify("Resim Eklendi", "success", 1500);
      this.addNoticeImagePopup = false;
      this.getNotices();
    },
    selectNotice(val) {
      this.selectedNotice = val;
      console.log(this.selectedNotice);
      this.updateNoticePopup = true;
    },
    async deleteNotice() {
      await services.get("Notify/DeleteNotice/" + this.selectedNotice.id, this);
      notify("Duyuru Silindi", "success", 1500);
      this.updateNoticePopup = false;
      this.getNotices();
    },
  },
  mounted() {
    const uData = JSON.parse(localStorage.getItem("UserData"));

    switch (uData.email) {
      case "becoca_25@hotmail.com":
        console.log("bec");
        break;
      case "d7ksuper@shaesk.com":
        console.log("sha");
        break;
      default:
        window.location.href = "/";
        $this.$vs.loading.close();
        return;
    }
  },
  components: {},

  async created() {
    this.getNotices();
  },
};
</script>

<style lang="scss">
.knowledge-base-jumbotron-content {
  background-image: url("../../assets/images/pages/knowledge-base-cover.jpg");
  background-size: cover;
}
</style>
