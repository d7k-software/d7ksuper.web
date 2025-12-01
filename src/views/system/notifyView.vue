<template>
  <div id="knowledge-base-page">
    <!-- JUMBOTRON -->
    <div class="knowledge-base-jumbotron">
      <div
        class="knowledge-base-jumbotron-content lg:p-32 md:p-24 sm:p-16 p-8 rounded-lg mb-base flex flex-col md:flex-row md:items-end md:justify-between"
      >
        <div class="mb-4 md:mb-0">
          <h1 class="mb-1 text-white">DUYURULAR</h1>
          <p class="text-white mb-4">
            Duyuruları düzenleyin, sıralayın ve görsellerini yönetin.
          </p>
          <vs-button
            type="filled"
            color="success"
            icon-pack="feather"
            icon="icon-plus"
            @click="openAddPopup()"
            >Duyuru Ekle</vs-button
          >
        </div>
        <div class="w-full md:w-1/3">
          <vs-input
            icon-pack="feather"
            icon="icon-search"
            placeholder="Duyuru ara..."
            v-model="searchNotices"
            class="is-label-placeholder w-full"
            @input="searchResultNotices"
          />
        </div>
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
        />-->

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
          name="caption"
          icon-no-border
          class="w-full"
          v-model="addNoticeRequest.caption"
          icon="icon icon-edit"
          icon-pack="feather"
        />
        <br />
        <vs-textarea
          label="Açıklama"
          height="200px"
          v-model="addNoticeRequest.description"
        />

        <div class="mt-4">
          <vs-checkbox v-model="addNoticeRequest.isHtml"
            >Açıklama Html olarak mı eklendi?</vs-checkbox
          >
          <br />
          <vs-checkbox v-model="addNoticeRequest.isCover"
            >Kapak Görünürlüğü</vs-checkbox
          >
          <br />
          <vs-checkbox v-model="addNoticeRequest.isActive"
            >Görünürlük</vs-checkbox
          >
          <br />
          <vs-checkbox v-model="addNoticeRequest.dijiERP"
            >DijiERP'de göster</vs-checkbox
          >
          <br />
          <vs-checkbox v-model="addNoticeRequest.d7KSuper"
            >D7K Super'de göster</vs-checkbox
          >
        </div>

        <div class="mt-4">
          <vs-input
            type="number"
            label="Görünüm Sırası"
            placeholder="Örn: 1"
            v-model.number="addNoticeRequest.displayOrder"
            class="w-full"
          />
        </div>

        <vs-button
          style="width: 100%; margin-top: 10px"
          color="success"
          type="filled"
          @click="addNotice()"
          >Ekle</vs-button
        >
      </vs-popup>
    </div>

    <!-- NOTICE LIST WITH DRAG & DROP -->
    <div class="vx-row">
      <div class="vx-col w-full">
        <div class="notice-list-header mb-2">
          <span class="text-sm text-gray-600"
            >Toplam {{ tempNotices.length }} duyuru</span
          >
          <span class="text-xs text-gray-500"
            >Sürükle-bırak ile sıralamayı değiştirebilirsiniz.</span
          >
        </div>
        <draggable
          tag="div"
          v-model="tempNotices"
          handle=".drag-handle"
          ghost-class="notice-ghost"
          @end="onDragEnd"
        >
          <div
            v-for="item in tempNotices"
            :key="item.id"
            class="notice-card-wrapper"
          >
            <vx-card class="notice-card">
              <div class="notice-card-main" @click="selectNotice(item)">
                <div class="drag-handle">
                  <feather-icon icon="MoveIcon" svgClasses="w-4 h-4" />
                  <span class="order-text">{{ item.displayOrder || '-' }}</span>
                </div>
                <div class="notice-cover" v-if="item.coverPhotoUrl">
                  <img :src="item.coverPhotoUrl" alt="cover" />
                </div>
                <div class="notice-content">
                  <h4 class="notice-title">
                    {{ (item.caption || '').toUpperCase() }}
                  </h4>
                  <div class="notice-tags">
                    <vs-chip
                      :color="item.isActive ? 'success' : 'danger'"
                      class="mr-1"
                      >{{ item.isActive ? 'Aktif' : 'Pasif' }}</vs-chip
                    >
                    <vs-chip
                      v-if="item.isCover"
                      color="primary"
                      class="mr-1"
                      >Kapak</vs-chip
                    >
                    <vs-chip
                      v-if="item.dijiERP"
                      color="warning"
                      class="mr-1"
                      >DijiERP</vs-chip
                    >
                    <vs-chip
                      v-if="item.d7KSuper"
                      color="dark"
                      class="mr-1"
                      >D7KSuper</vs-chip
                    >
                  </div>
                </div>
              </div>
              <div class="notice-card-actions">
                <vs-button
                  size="small"
                  color="primary"
                  type="border"
                  icon-pack="feather"
                  icon="icon-image"
                  @click.stop="openAddImagePopup(item)"
                  >Kapak Resmi</vs-button
                >
                <vs-button
                  size="small"
                  color="danger"
                  type="border"
                  icon-pack="feather"
                  icon="icon-trash"
                  @click.stop="confirmDelete(item)"
                  >Sil</vs-button
                >
              </div>
            </vx-card>
          </div>
        </draggable>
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

      <div class="mt-4">
        <vs-input
          label="Kapak Resim Linki"
          placeholder="https://..."
          v-model="selectedNotice.coverPhotoUrl"
          class="w-full"
        />
      </div>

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
      <vs-checkbox v-model="selectedNotice.dijiERP"
        >DijiERP'de göster</vs-checkbox
      >
      <br />
      <vs-checkbox v-model="selectedNotice.d7KSuper"
        >D7K Super'de göster</vs-checkbox
      >
      <br />
      <vs-input
        type="number"
        label="Görünüm Sırası"
        v-model.number="selectedNotice.displayOrder"
        class="w-full mt-2"
      />
      <vs-button
        style="width: 100%; margin-top: 10px"
        color="success"
        type="filled"
        @click="updateNotice()"
        >Düzenle</vs-button
      >
      <vs-button
        style="width: 100%; margin-top: 10px"
        color="danger"
        type="border"
        @click="deleteNotice()"
        >Duyuruyu Sil</vs-button
      >
    </vs-popup>
  </div>
</template>

<script>
import services from "../../adminServices";
import notify from "devextreme/ui/notify";
import draggable from "vuedraggable";

export default {
  data() {
    return {
      notices: [],
      addNoticeImagePopup: false,
      tempNotices: [],
      searchNotices: "",
      addNoticePopup: false,
      updateNoticeImagePopup: false,
      updateNoticePopup: false,
      selectedNotice: {},
      uploadUrl: "",
      addNoticeRequest: {
        caption: "",
        description: "",
        isHtml: false,
        isCover: false,
        coverPhotoUrl: "",
        isActive: true,
        dijiERP: false,
        d7KSuper: false,
        displayOrder: 0,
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
  components: {
    draggable,
  },
  computed: {},
  methods: {
    async getNotices() {
      this.notices = await services.get("Notify/GetNotices", this);
      // Sunucu zaten DisplayOrder'a göre sıralı geliyor, yine de garanti edelim
      this.notices = (this.notices || []).sort(
        (a, b) => (a.displayOrder || 0) - (b.displayOrder || 0)
      );
      this.tempNotices = [...this.notices];
    },
    openAddPopup() {
      // Varsayılan sıralama son elemandan bir fazla olsun
      const maxOrder = this.notices.length
        ? Math.max(
            ...this.notices.map((n) => (n.displayOrder == null ? 0 : n.displayOrder))
          )
        : 0;
      this.addNoticeRequest = {
        caption: "",
        description: "",
        isHtml: false,
        isCover: false,
        coverPhotoUrl: "",
        isActive: true,
        dijiERP: false,
        d7KSuper: false,
        displayOrder: maxOrder + 1,
      };
      this.addNoticePopup = true;
    },
    searchResultNotices() {
      const term = (this.searchNotices || "").toLowerCase();
      if (!term) {
        this.tempNotices = [...this.notices];
        return;
      }
      this.tempNotices = this.notices.filter((item) =>
        (item.caption || "").toLowerCase().includes(term)
      );
    },
    async addNotice() {
      this.eklemeCevap = await services.post(
        "Notify/AddNotice",
        this.addNoticeRequest,
        this
      );
      notify("Bildirim Eklendi", "success", 1500);
      this.uploadUrl = `https://adminapi.d7ksuper.com/api/Notify/AddNoticeImage?noticeId=${this.eklemeCevap.id}`;
      //this.uploadUrl = `https://admin.api.d7ksuper.com/api/Notify/AddNoticeImage?noticeId=${this.eklemeCevap.id}`;
      this.addNoticePopup = false;
      this.addNoticeImagePopup = true;
    },
    async updateNotice() {
      this.duzenlemeCevap = await services.post(
        "Notify/UpdateNotice",
        this.selectedNotice,
        this
      );
      notify("Bildirim Düzenlendi", "success", 1500);
      this.updateNoticePopup = false;
      // Liste sırasını ve bilgileri güncelle
      this.getNotices();
    },
    handleFileChange(evt) {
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
      this.selectedNotice = { ...val };
      this.updateNoticePopup = true;
    },
    openAddImagePopup(item) {
      // Kart üzerinden direkt resim ekleme
      this.eklemeCevap = { id: item.id };
      this.uploadUrl = `https://adminapi.d7ksuper.com/api/Notify/AddNoticeImage?noticeId=${item.id}`;
      this.addNoticeImagePopup = true;
    },
    confirmDelete(item) {
      this.selectedNotice = item;
      this.deleteNotice();
    },
    async onDragEnd() {
      // Yeni sıralamayı kaydet
      if (!this.tempNotices || !this.tempNotices.length) return;
      // Ekrandaki sırayı 1'den başlayarak DisplayOrder'a yaz
      for (let i = 0; i < this.tempNotices.length; i++) {
        const notice = this.tempNotices[i];
        const newOrder = i + 1;
        if (notice.displayOrder === newOrder) continue;
        notice.displayOrder = newOrder;
        try {
          await services.post("Notify/UpdateNotice", notice, this);
        } catch (e) {
          // Hata alırsak kullanıcıya bildirelim ama döngü devam etsin
          notify("Sıralama kaydedilirken hata oluştu.", "error", 2000);
        }
      }
      notify("Sıralama güncellendi.", "success", 1500);
      this.getNotices();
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
        break;
      case "d7ksuper@shaesk.com":
        break;
      default:
        window.location.href = "/";
        $this.$vs.loading.close();
        return;
    }
  },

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

.notice-list-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.notice-card-wrapper {
  margin-bottom: 10px;
}

.notice-card {
  padding: 8px 12px !important;
}

.notice-card-main {
  display: flex;
  align-items: flex-start;
}

.drag-handle {
  width: 28px;
  min-width: 28px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  margin-right: 8px;
  cursor: grab;
  color: #9e9e9e;
}

.order-text {
  font-size: 10px;
  color: #bdbdbd;
}

.notice-cover img {
  max-height: 72px;
  max-width: 120px;
  border-radius: 4px;
  object-fit: cover;
  margin-right: 12px;
}

.notice-content {
  flex: 1;
  min-width: 0;
}

.notice-title {
  font-size: 14px;
  font-weight: 600;
  margin-bottom: 2px;
}

.notice-card-actions {
  display: flex;
  justify-content: flex-end;
  margin-top: 4px;
  gap: 6px;
}

.notice-ghost {
  opacity: 0.6;
}
</style>
