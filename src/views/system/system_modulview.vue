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
          @click="popupAdd = true"
          >Yeni Modül Ekle
        </vs-button>
        <vx-card class="mt-base">
          <DxDataGrid
            :data-source="tempModules"
            :remote-operations="false"
            column-resizing-mode="widget"
            :column-min-width="50"
            :allow-column-reordering="true"
            :row-alternation-enabled="true"
            :show-borders="true"
          >
            <DxFilterRow :visible="true" />
            <DxFilterPanel :visible="true" />
            <DxFilterBuilderPopup :position="filterBuilderPopupPosition" />
            <DxHeaderFilter :visible="true" />
            <DxGroupPanel :visible="true" />
            <DxSearchPanel :visible="true" :highlight-case-sensitive="true" />
            <DxGrouping :auto-expand-all="true" />
            <DxPager
              :allowed-page-sizes="pageSizes"
              :show-page-size-selector="true"
            />
            <DxPaging :page-size="100" />
            <DxColumn data-field="caption" caption="Modül Adı" :width="350" />
            <DxColumn data-field="moduleKey" caption="Modül Anahtarı" />
            <DxColumn
              data-field="ColorOne"
              caption="Renk 1"
              :width="120"
              cell-template="colorOneCell"
            />
            <DxColumn
              data-field="ColorTwo"
              caption="Renk 2"
              :width="120"
              cell-template="colorTwoCell"
            />
            <DxColumn
              data-field="captionEn"
              caption="Modül Adı (EN)"
              :width="250"
            />
            <DxColumn
              data-field="captionRo"
              caption="Modül Adı (RO)"
              :width="250"
            />
            <DxColumn
              caption="İşlem"
              cell-template="settingTemplate"
              :width="160"
              fixed="right"
              fixed-position="right"
            />
            <template #colorOneCell="{ data }">
              <div
                v-if="data.data.colorOne"
                :style="{
                  backgroundColor: data.data.colorOne,
                  width: '24px',
                  height: '24px',
                  borderRadius: '4px',
                  border: '1px solid #ccc',
                  margin: '0 auto',
                }"
              ></div>
              <span v-else>-</span>
            </template>
            <template #colorTwoCell="{ data }">
              <div
                v-if="data.data.colorTwo"
                :style="{
                  backgroundColor: data.data.colorTwo,
                  width: '24px',
                  height: '24px',
                  borderRadius: '4px',
                  border: '1px solid #ccc',
                  margin: '0 auto',
                }"
              ></div>
              <span v-else>-</span>
            </template>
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
                    @click="
                      () => {
                        popupActivo = true;
                        selectedModul = data.data;
                      }
                    "
                  ></vs-button>
                </vx-tooltip>
                <vx-tooltip text="Sayfa Ekle">
                  <vs-button
                    style="margin-left: 5px"
                    radius
                    color="danger"
                    type="filled"
                    icon-pack="feather"
                    icon="icon-file"
                    @click="
                      () => {
                        //popupActivo = true;
                        selectedModul = data.data;
                        gotoPermissionPage(selectedModul);
                      }
                    "
                  ></vs-button>
                </vx-tooltip>
              </div>
            </template>
          </DxDataGrid>
        </vx-card>
      </div>
    </div>
    <vs-popup
      class="holamundo"
      title="Modül Düzenle"
      height="auto"
      :active.sync="popupActivo"
    >
      <vs-input
        style="width: 100%"
        label="Başlık"
        v-model="selectedModul.caption"
      />
      <vs-input
        style="width: 100%"
        label="Başlık (EN)"
        v-model="selectedModul.captionEn"
      />
      <vs-input
        style="width: 100%"
        label="Başlık (RO)"
        v-model="selectedModul.captionRo"
      />
      <vx-input-group class="mb-base">
        <vs-input
          style="width: 100%"
          label="Renk 1"
          placeholder="#Renk veya isim"
          v-model="selectedModul.ColorOne"
        />
        <template slot="append">
          <input
            type="color"
            class="mt-5"
            v-model="selectedModul.ColorOne"
            style="
              width: 40px;
              height: 32px;
              border: none;
              padding: 0;
              cursor: pointer;
            "
          />
        </template>
      </vx-input-group>
      <vx-input-group class="mb-base">
        <vs-input
          style="width: 100%"
          label="Renk 2"
          placeholder="#Renk veya isim"
          v-model="selectedModul.ColorTwo"
        />
        <template slot="append">
          <input
            type="color"
            v-model="selectedModul.ColorTwo"
            class="mt-5"
            style="
              width: 40px;
              height: 32px;
              border: none;
              padding: 0;
              cursor: pointer;
            "
          />
        </template>
      </vx-input-group>

      <vs-select
        class="selectExample w-full"
        label="Modül Key"
        disabled
        v-model="selectedModul.id"
      >
        <vs-select-item
          :value="tempModule.id"
          :text="tempModule.moduleKey"
          v-for="tempModule in tempModules"
          :key="tempModule.id"
        />
      </vs-select>
      <vs-button
        style="width: 100%; margin-top: 10px"
        color="success"
        type="border"
        @click="updateModule()"
      >
        Güncelle
      </vs-button>
    </vs-popup>
    <vs-popup class="holamundo" title="Yeni Modül Ekle" :active.sync="popupAdd">
      <vs-input
        label="Başlık"
        placeholder="Başlık"
        v-model="requestModule.caption"
        name="email"
        icon-no-border
        class="w-full"
        icon="icon icon-user"
        icon-pack="feather"
      />
      <vs-input
        label="Başlık (EN)"
        placeholder="Başlık (EN)"
        v-model="requestModule.captionEn"
        name="captionEn"
        icon-no-border
        class="w-full"
        icon="icon icon-user"
        icon-pack="feather"
      />
      <vs-input
        label="Başlık (RO)"
        placeholder="Başlık (RO)"
        v-model="requestModule.captionRo"
        name="captionRo"
        icon-no-border
        class="w-full"
        icon="icon icon-user"
        icon-pack="feather"
      />
      <vs-input
        label="Key"
        placeholder="Key"
        v-model="requestModule.moduleKey"
        name="email"
        icon-no-border
        class="w-full"
        icon="icon icon-user"
        icon-pack="feather"
      />
      <!-- <vs-input
        label="Simge"
        placeholder="Simge"
        v-model="requestModule.icon"
        name="email"
        icon-no-border
        class="w-full"
        icon="icon icon-user"
        icon-pack="feather"
      /> -->
      <br />
      <vx-input-group class="mb-base">
        <vs-input
          title="Simge"
          v-model="requestModule.icon"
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

      <vx-input-group class="mb-base">
        <vs-input
          title="Mobil Simge"
          v-model="requestModule.iconMobile"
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

      <vx-input-group class="mb-base">
        <vs-input
          label="Renk 1"
          placeholder="#Renk veya isim"
          v-model="requestModule.ColorOne"
          name="colorOne"
          icon-no-border
          class="w-full"
        />
        <template slot="append">
          <input
            type="color"
            class="mt-5"
            v-model="requestModule.ColorOne"
            style="
              width: 40px;
              height: 32px;
              border: none;
              padding: 0;
              cursor: pointer;
            "
          />
        </template>
      </vx-input-group>
      <vx-input-group class="mb-base">
        <vs-input
          label="Renk 2"
          placeholder="#Renk veya isim"
          v-model="requestModule.ColorTwo"
          name="colorTwo"
          icon-no-border
          class="w-full"
        />
        <template slot="append">
          <input
            type="color"
            v-model="requestModule.ColorTwo"
            class="mt-5"
            style="
              width: 40px;
              height: 32px;
              border: none;
              padding: 0;
              cursor: pointer;
            "
          />
        </template>
      </vx-input-group>

      <vs-button
        style="width: 100%; margin-top: 10px"
        color="success"
        type="border"
        @click="addModule()"
        >Ekle</vs-button
      >
    </vs-popup>
  </div>
</template>

<script>
import vSelect from "vue-select";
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
} from "devextreme-vue/data-grid";
import notify from "devextreme/ui/notify";
import services from "../../adminServices";
export default {
  data() {
    return {
      selectedModul: [],
      customers: [],
      modules: [],
      tempModules: [],
      isShowType: false,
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
      requestModule: {
        caption: "",
        captionEn: "",
        captionRo: "",
        moduleKey: "",
        icon: "",
        iconMobile: "",
        ColorOne: "",
        ColorTwo: "",
      },
      popupActivo: false,
      popupAdd: false,
    };
  },
  metaInfo() {
    return {
      title: "Modül İşlemleri",
    };
  },
  methods: {
    async getRoles() {
      this.roles = await services.get("Role/GetRoles", this);
      this.tempRoles = this.roles;
    },
    async addModule() {
      this.requestModule.iconMobile =
        "&#x" + this.requestModule.iconMobile + ";";
      await services
        .post("Module/AddModule", this.requestModule, this)
        .then((response) => {
          notify("Ekleme işleminiz başarılı.", "success", 1500);
        });
      this.getData();
      this.requestModule.caption = "";
      this.requestModule.captionEn = "";
      this.requestModule.captionRo = "";
      this.requestModule.moduleKey = "";
      this.requestModule.icon = "";
      this.requestModule.iconMobile = "";
      this.requestModule.ColorOne = "";
      this.requestModule.ColorTwo = "";
      this.popupAdd = false;
    },
    async getData() {
      this.modules = await services.get("Module/GetModulesLang", this);
      this.tempModules = this.modules;
    },
    async updateModule() {
      await services
        .post("Module/UpdateModule", this.selectedModul, this)
        .then((response) => {
          notify("Güncelleme işleminiz başarılı.", "success", 1500);
        });
      this.popupActivo = false;
    },
    async gotoPermissionPage(selectedRole) {
      this.$router.push({
        name: "system_pageview",
        params: {
          moduleId: this.selectedModul.id,
        },
      });
    },
    addIcon(url) {
      window.open(url, "_blank");
    },
  },
  components: {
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
    this.getRoles();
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
