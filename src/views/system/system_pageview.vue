<template>
  <div id="profile-page">
    <!-- COL AREA -->
    <div class="vx-row">
      <!-- COL 2 -->
      <div class="vx-col w-full">
        <vs-button
          style="margin-left: 5px; float: right"
          color="primary"
          type="filled"
          icon-pack="feather"
          icon="icon-plus"
          @click="addPagePopup = true"
          >Yeni Sayfa Ekle
        </vs-button>
        <vs-button
          style="margin-left: 5px; float: right"
          color="danger"
          type="filled"
          icon-pack="feather"
          icon="icon-save"
          @click="sendSira()"
          >Kaydet
        </vs-button>
        <vx-card class="mt-base">
          <DxDataGrid
            :data-source="pages"
            :remote-operations="false"
            column-resizing-mode="widget"
            :column-min-width="50"
            :allow-column-reordering="true"
            :row-alternation-enabled="true"
            :show-borders="true"
          >
            <!-- DRAG & DROP -->
            <DxRowDragging
              :allow-reordering="true"
              :show-drag-icons="true"
              :on-reorder="onReorder"
            />

            <DxFilterRow :visible="true" />
            <DxFilterPanel :visible="true" />
            <DxFilterBuilderPopup :position="filterBuilderPopupPosition" />
            <DxHeaderFilter :visible="true" />

            <DxColumn data-field="siraId" caption="Menü Sırası" :width="140" />
            <DxColumn data-field="caption" caption="Başlık" />
            <DxColumn data-field="captionEn" caption="Başlık (EN)" />
            <DxColumn data-field="captionRo" caption="Başlık (RO)" />
            <DxColumn data-field="pageKey" caption="Sayfa Anahtarı" />
            <DxColumn
              data-field="menuType"
              cell-template="menu"
              caption="Menü Tipi"
            />
            <template #menu="{ data }">
              <div>
                <span v-if="data.data.menuType == 0">Tümü</span>
                <span v-if="data.data.menuType == 1">Mobil</span>
                <span v-if="data.data.menuType == 2">Web</span>
                <span v-if="data.data.menuType == 3">Masaüstü</span>
              </div>
            </template>

            <DxColumn
              caption="İşlem"
              cell-template="settingTemplate"
              :width="160"
            />
            <template #settingTemplate="{ data }">
              <div class="flex flex-wrap">
                <vx-tooltip text="Düzenle">
                  <vs-button
                    style="margin-left: 5px"
                    radius
                    color="primary"
                    type="filled"
                    icon-pack="feather"
                    icon="icon-edit"
                    @click="duzenle(data)"
                  ></vs-button>
                </vx-tooltip>
                <vx-tooltip text="Ekle">
                  <vs-button
                    style="margin-left: 5px"
                    radius
                    color="danger"
                    type="filled"
                    icon-pack="feather"
                    icon="icon-flag"
                    @click="
                      () => {
                        selectedPage = data.data;
                        openPermission(selectedPage);
                      }
                    "
                  ></vs-button>
                </vx-tooltip>
              </div>
            </template>

            <DxGroupPanel :visible="true" />
            <DxSearchPanel :visible="true" :highlight-case-sensitive="true" />
            <DxGrouping :auto-expand-all="true" />
            <DxPager
              :allowed-page-sizes="pageSizes"
              :show-page-size-selector="true"
            />
            <DxPaging :page-size="100" />
          </DxDataGrid>
        </vx-card>
      </div>
    </div>

    <vs-popup
      class="holamundo"
      title="Sayfa Düzenle"
      height="auto"
      :active.sync="popupActivo"
    >
      <vs-select
        class="selectExample"
        label="Menü Tipi"
        v-model="selectedPage.menuType"
      >
        <vs-select-item :value="0" text="TÜMÜ" />
        <vs-select-item :value="1" text="MOBİL" />
        <vs-select-item :value="2" text="WEB" />
      </vs-select>
      <vs-input
        class="w-full mt-3"
        label="Başlık"
        v-model="selectedPage.caption"
      />
      <vs-input
        class="w-full mt-2"
        label="Başlık (EN)"
        v-model="selectedPage.captionEn"
      />
      <vs-input
        class="w-full mt-2"
        label="Başlık (RO)"
        v-model="selectedPage.captionRo"
      />
      <vs-input
        class="w-full mt-2"
        label="Sayfa Anahtarı"
        disabled
        v-model="selectedPage.pageKey"
      />
      <vs-input
        class="w-full mt-2"
        label="Video Başlığı"
        v-model="selectedPage.videoTitle"
      />
      <vs-input
        class="w-full mt-2"
        label="Video Linki"
        v-model="selectedPage.videoLink"
      />

      <label class="mt-2">Örnek: ActivityIcon</label>
      <vx-input-group class="mb-base">
        <vs-input
          title="Simge"
          v-model="selectedPage.icon"
          placeholder="Simge"
        />

        <template slot="append">
          <div
            class="append-text bg-primary"
            @click="
              addIcon(
                'https://pixinvent.com/demo/vuexy-vuejs-admin-dashboard-template/demo-1/ui/feather'
              )
            "
          >
            <span>Simge</span>
          </div>
        </template>
      </vx-input-group>
      <label>
        Örnek: & #xf2ab; Baştaki & den sonra boşluğu kaldırıp kullan
      </label>
      <vx-input-group class="mb-base">
        <vs-input
          title="Mobil Simge"
          v-model="selectedPage.iconMobile"
          placeholder="Mobil Simge"
        />
        <template slot="append">
          <div
            class="append-text bg-primary"
            @click="
              addIcon('https://pictogrammers.github.io/@mdi/font/2.0.46/')
            "
          >
            <span>Mobil Simge</span>
          </div>
        </template>
      </vx-input-group>

      <vs-button
        style="width: 100%; margin-top: 10px"
        color="success"
        type="border"
        @click="updatePage()"
      >
        Düzenle
      </vs-button>
    </vs-popup>

    <vs-popup
      class="holamundo"
      title="Yeni Sayfa Ekle"
      :active.sync="addPagePopup"
    >
      <vs-select
        class="selectExample"
        label="Menü Tipi"
        autocomplate
        v-model="pageRequestAdd.menuType"
      >
        <vs-select-item :value="0" text="TÜMÜ" />
        <vs-select-item :value="1" text="MOBİL" />
        <vs-select-item :value="2" text="WEB" />
        <vs-select-item :value="3" text="MASAÜSTÜ" />
      </vs-select>
      <vs-input
        label="Başlık"
        placeholder="Başlık"
        v-model="pageRequestAdd.caption"
        name="email"
        icon-no-border
        class="w-full mt-3"
        icon="icon icon-user"
        icon-pack="feather"
      />
      <vs-input
        label="Başlık (EN)"
        placeholder="Başlık (EN)"
        v-model="pageRequestAdd.captionEn"
        name="captionEn"
        icon-no-border
        class="w-full mt-2"
        icon="icon icon-user"
        icon-pack="feather"
      />
      <vs-input
        label="Başlık (RO)"
        placeholder="Başlık (RO)"
        v-model="pageRequestAdd.captionRo"
        name="captionRo"
        icon-no-border
        class="w-full mt-2"
        icon="icon icon-user"
        icon-pack="feather"
      />

      <vs-input
        label="Key"
        placeholder="Key"
        v-model="pageRequestAdd.pageKey"
        name="email"
        icon-no-border
        class="w-full"
        icon="icon icon-user"
        icon-pack="feather"
      />
      <vs-input
        label="Video Title"
        placeholder="Video Title"
        v-model="pageRequestAdd.videoTitle"
        icon-no-border
        class="w-full mt-2"
        icon="icon icon-type"
        icon-pack="feather"
      />
      <vs-input
        label="Video Link"
        placeholder="Video Link"
        v-model="pageRequestAdd.videoLink"
        icon-no-border
        class="w-full mt-2"
        icon="icon icon-youtube"
        icon-pack="feather"
      />

      <br />
      <label>Örnek: ActivityIcon</label>
      <vx-input-group class="mb-base">
        <vs-input
          title="Simge"
          v-model="pageRequestAdd.icon"
          placeholder="Simge"
        />

        <template slot="append">
          <div
            class="append-text bg-primary"
            @click="
              addIcon(
                'https://pixinvent.com/demo/vuexy-vuejs-admin-dashboard-template/demo-1/ui/feather'
              )
            "
          >
            <span>Simge</span>
          </div>
        </template>
      </vx-input-group>
      <label>Örnek: f7c8 / Masaüstü ve Mobil</label>
      <vx-input-group class="mb-base">
        <vs-input
          title="Mobil Simge"
          v-model="pageRequestAdd.iconMobile"
          placeholder="Mobil Simge"
        />
        <template slot="append">
          <div
            class="append-text bg-primary"
            @click="
              addIcon('https://pictogrammers.github.io/@mdi/font/2.0.46/')
            "
          >
            <span>Mobil Simge</span>
          </div>
        </template>
      </vx-input-group>

      <vs-button
        style="width: 100%; margin-top: 10px"
        color="success"
        type="border"
        @click="addPage()"
        >Ekle</vs-button
      >
    </vs-popup>
  </div>
</template>

<script>
import {
  DxDataGrid,
  DxColumn,
  DxGrouping,
  DxGroupPanel,
  DxPager,
  DxPaging,
  DxSearchPanel,
  DxHeaderFilter,
  DxFilterRow,
  DxFilterPanel,
  DxFilterBuilderPopup,
  DxScrolling,
  DxRowDragging,
} from "devextreme-vue/data-grid";
import notify from "devextreme/ui/notify";
import services from "../../adminServices";
import vSelect from "vue-select";
import axios from "axios";
export default {
  data() {
    return {
      selectedPage: [],
      selectedGender: {
        genderValue: "Erkek",
        id: 0,
      },
      genders: [
        {
          genderValue: "Erkek",
          id: 0,
        },
        {
          genderValue: "Kadın",
          id: 1,
        },
      ],
      pageRequestAdd: {
        caption: "",
        captionEn: "",
        captionRo: "",
        pageKey: "",
        moduleId: 0,
        icon: "",
        menuType: 0,
        iconMobile: "",
        videoTitle: "",
        videoLink: "",
      },
      pages: [],
      isNavOpen: false,
      newsData: [],
      wasSidebarOpen: null,
      pageSizes: [50, 100, 200, 500],
      filterBuilderPopupPosition: {
        of: window,
        at: "top",
        my: "top",
        offset: { y: 10 },
      },
      popupActivo: false,
      addPagePopup: false,
      roles: [],
      selectedRole: {},
    };
  },
  metaInfo() {
    return {
      title: "Home",
    };
  },

  methods: {
    onReorder(e) {
      const visibleRows = e.component
        .getVisibleRows()
        .filter((r) => r.rowType === "data");
      const fromRowData = visibleRows[e.fromIndex]
        ? visibleRows[e.fromIndex].data
        : null;
      const toRowData = visibleRows[e.toIndex]
        ? visibleRows[e.toIndex].data
        : null;

      if (!fromRowData) return;

      const fromIndex = this.pages.findIndex((p) => p.id === fromRowData.id);
      const toIndex = toRowData
        ? this.pages.findIndex((p) => p.id === toRowData.id)
        : this.pages.length - 1;

      if (fromIndex > -1) {
        const moved = this.pages.splice(fromIndex, 1)[0];
        this.pages.splice(toIndex, 0, moved);
      }

      this.pages.forEach((row, i) => (row.siraId = i + 1));
    },
    async sendSira() {
      const requestBody = {
        items: this.pages.map((p) => ({ pageId: p.id, siraId: p.siraId })),
      };
      this.$vs.dialog({
        type: "confirm",
        color: "danger",
        title: "Sıralama Güncelleme",
        text: `Sıralamaları güncellemek istediğinizden emin misiniz?`,
        acceptText: "Evet",
        cancelText: "Hayır",
        accept: async () => {
          this.$vs.loading();
          var token = localStorage.getItem("UserToken");
          this.$vs.loading();
          await axios
            .post(
              "https://adminapi.d7ksuper.com/api/Page/ReorderPages",
              requestBody,
              {
                headers: {
                  Authorization: `Bearer ${token}`,
                  ApiKey: "2120C63E-E82C-42C6-B222-820601C50647",
                },
              }
            )
            .then((response) => {
              this.$vs.loading.close();
              if (response.data == true) {
                this.$vs.notify({
                  color: "success",
                  title: "Başarılı",
                  text: `Sıralama Başarılı..`,
                  position: "top-right",
                });

                this.getData();
              } else {
                this.$vs.notify({
                  title: "Hata",
                  text: response.data.message,
                  color: "red",
                  position: "top-center",
                });
              }
            })
            .catch((error) => {
              this.$vs.loading.close();
              this.$vs.notify({
                title: "Hata",
                text:
                  error.response.data.Message ||
                  "Güncelleme sırasında hata oluştu",
                color: "red",
                position: "top-center",
              });
            });
        },
      });
    },

    async getData() {
      if (this.$route.params.moduleId == 0) {
        return;
      }
      this.pages = await services.get(
        "Page/GetPagesWithModule/" + this.$route.params.moduleId,
        this
      );
    },
    duzenle(data) {
      this.popupActivo = true;
      this.selectedPage = data.data;

      if (this.selectedCustomer.gender == 0) {
        this.selectedGender = {
          genderValue: "Erkek",
          id: this.selectedCustomer.gender,
        };
      } else {
        this.selectedGender = {
          genderValue: "Kadın",
          id: this.selectedCustomer.gender,
        };
      }

      this.selectedRole = this.roles.filter(
        (s) => s.id == this.selectedCustomer.roleId
      )[0];
    },
    async openPermission(selectedPage) {
      this.$router.push({
        name: "system_component",
        params: {
          pageId: this.selectedPage.id,
        },
      });
    },
    async getRoles() {
      this.roles = await services.get("Role/GetRoles", this);
    },
    async updatePage() {
      await services.post("Page/UpdatePage", this.selectedPage, this);
      notify("Sayfa güncelleme işlemi başarılı.", "success", 1500);
      this.popupActivo = false;
    },
    async addPage() {
      this.pageRequestAdd.iconMobile =
        "&#x" + this.pageRequestAdd.iconMobile + ";";
      this.pageRequestAdd.moduleId = this.$route.params.moduleId;
      await services
        .post("Page/AddPage", this.pageRequestAdd, this)
        .then((response) => {
          notify("Sayfa ekleme işlemi başarılı.", "success", 1500);
        });
      this.pageRequestAdd.caption = "";
      this.pageRequestAdd.captionEn = "";
      this.pageRequestAdd.captionRo = "";
      this.pageRequestAdd.pageKey = "";
      this.pageRequestAdd.icon = "";
      this.pageRequestAdd.iconMobile = "";
      this.pageRequestAdd.videoLink = "";
      this.pageRequestAdd.videoTitle = "";
      this.addPagePopup = false;
      this.getData();
    },
    addIcon(url) {
      window.open(url, "_blank");
    },
  },
  components: {
    DxRowDragging,
    DxDataGrid,
    DxColumn,
    DxGrouping,
    DxGroupPanel,
    DxPager,
    DxPaging,
    DxSearchPanel,
    DxHeaderFilter,
    DxFilterRow,
    DxFilterPanel,
    DxFilterBuilderPopup,
    DxScrolling,
    "v-select": vSelect,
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

    this.wasSidebarOpen = this.$store.state.reduceButton;
    this.$store.commit("TOGGLE_REDUCE_BUTTON", true);
    this.getData();
    this.getRoles();
  },
  beforeDestroy() {
    if (!this.wasSidebarOpen) this.$store.commit("TOGGLE_REDUCE_BUTTON", false);
  },
};
</script>

<style lang="scss">
@import "@/assets/scss/vuexy/pages/profile.scss";
</style>
