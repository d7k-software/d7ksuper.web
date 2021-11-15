<template>
  <div style="x-index: 531000">
    <vs-sidebar
      click-not-close
      position-right
      parent="body"
      default-index="1"
      color="primary"
      class="add-new-data-sidebar items-no-padding"
      spacer
      v-model="isSidebarActiveLocal"
    >
      <div class="mt-6 flex items-center justify-between px-6">
        <h4>KOMPONENTLER</h4>
        <feather-icon
          icon="XIcon"
          @click.stop="isSidebarActiveLocal = false"
          class="cursor-pointer"
        ></feather-icon>
      </div>
      <vs-divider class="mb-0"></vs-divider>

      <component
        :is="scrollbarTag"
        class="scroll-area--data-list-add-new"
        :settings="settings"
        :key="$vs.rtl"
      >
        <div class="p-6">
          <div class="vx-row">
            <div class="vx-col w-full lg:w-1/2">
              <statistics-card-line
                hideChart
                class="mb-base"
                color="success"
                icon="PlusIcon"
                icon-right
                statistic="Yeni Komponent Ekle"
                statisticTitle="Yeni Komponent Oluşturma"
                @click="addComponentPopup = true"
              />
            </div>
            <div
              class="vx-col w-full lg:w-1/2"
              v-for="(page, index) in components"
              :key="index"
            >
              <statistics-card-line
                hideChart
                class="mb-base"
                :icon="getIcons(page.componentType)"
                icon-right
                :statistic="page.caption"
                :statisticTitle="page.getEndPoint"
                @click="selectComponent(page)"
              />
            </div>
          </div>
        </div>
      </component>
    </vs-sidebar>
    <vs-popup
      fullscreen
      name="pop"
      class="holamundo"
      title="Yeni Komponent Ekle"
      :active.sync="addComponentPopup"
      style="x-index: 531000 !important"
    >
      <div class="vx-row">
        <div class="vx-col w-full">
          <vs-input
            label="Başlık"
            placeholder="Başlık"
            v-model="componentRequest.caption"
            name="email"
            icon-no-border
            class="w-full"
            icon="icon icon-user"
            icon-pack="feather"
          />
          <!-- <vs-select
            autocomplete
            class="selectExample w-full"
            label="Key"
            v-model="selectedComponentKey"
          >
            <vs-select-item
              :value="key.queryKey"
              :text="key.queryKey"
              v-for="(key, index) in keyComponent"
              :key="index"
            />
          </vs-select> -->
          <vs-input
            label="Key"
            placeholder="Key"
            v-model="componentRequest.componentKey"
            name="email"
            icon-no-border
            class="w-full"
            icon="icon icon-user"
            icon-pack="feather"
          />
          <!-- <vs-input
            label="Url"
            placeholder="v1/Dynamic/GetAll?queryKey=GetUnsuitability"
            v-model="componentRequest.getEndPoint"
            name="email"
            icon-no-border
            class="w-full"
            icon="icon icon-user"
            icon-pack="feather"
          /> -->
          <br />
          <vx-input-group class="mb-base">
            <vs-input
              title="URL"
              v-model="componentRequest.getEndPoint"
              placeholder="URL"
            />

            <template slot="append">
              <div class="append-text bg-primary" @click="addURLExam">
                <span>Url</span>
              </div>
            </template>
          </vx-input-group>
          <!-- <vs-select
            class="w-full"
            label="Menü Tipi"
            v-model="componentRequest.componentType"
          >
            <vs-select-item :value="0" text="ADD" />
            <vs-select-item :value="1" text="DELETE" />
            <vs-select-item :value="2" text="UPDATE" />
            <vs-select-item :value="3" text="SELECT" />
            <vs-select-item :value="4" text="GRID" />
            <vs-select-item :value="5" text="PIVOT" />
            <vs-select-item :value="6" text="MASTER" />
            <vs-select-item :value="7" text="POST_GRID" />
            <vs-select-item :value="8" text="EDIT" />
            <vs-select-item :value="9" text="EDIT" />
          </vs-select> -->

          <span>Menu Tipi</span>
          <v-select
            label="menuValue"
            :value="id"
            :options="menutypes"
            v-model="componentRequest.componentType"
          />

          <br />
          <vs-textarea
            label="Yeni Kolon Ayarınızı Ekleyin"
            v-model="componentRequest.settingText"
          />
          <vs-textarea
            label="Yeni Filtre Ayarınızı Ekleyin"
            v-model="componentRequest.filterText"
          />

          <!-- <vs-select
            class="w-full"
            label="Erişim Tipi"
            v-model="componentRequest.componentAccessType"
          >
            <vs-select-item :value="0" text="GENEL" />
            <vs-select-item :value="1" text="MÜŞTERİ ÖZEL" />
            <vs-select-item :value="2" text="FİRMA ÖZEL" />
            <vs-select-item :value="3" text="KULLANICIYA ÖZEL" />
          </vs-select> -->

          <vs-button
            style="width: 100%; margin-top: 10px"
            color="success"
            type="border"
            @click="addComponent()"
            >Ekle</vs-button
          >
        </div>
        <div class="vx-col w-full">
          <vs-collapse type="margin">
            <vs-collapse-item>
              <div slot="header">
                Editör (Varsayılan ayarları buradan ayarlayabilirsiniz.)
              </div>

              <iframe
                src="https://codesandbox.io/embed/simple-array-devextreme-data-grid-forked-pifbo?fontsize=14&hidenavigation=1&module=%2FApp.vue&theme=dark"
                style="
                  width: 100%;
                  height: 500px;
                  border: 0;
                  border-radius: 4px;
                  overflow: hidden;
                "
                title="Simple Array - DevExtreme Data Grid (forked)"
                allow="accelerometer; ambient-light-sensor; camera; encrypted-media; geolocation; gyroscope; hid; microphone; midi; payment; usb; vr; xr-spatial-tracking"
                sandbox="allow-forms allow-modals allow-popups allow-presentation allow-same-origin allow-scripts"
              ></iframe>
            </vs-collapse-item>
          </vs-collapse>
        </div>
      </div>
    </vs-popup>
    <vs-popup
      fullscreen
      name="pop"
      class="holamundo"
      title="Komponent Güncelle"
      :active.sync="detailComponentPopup"
      style="x-index: 531000 !important"
    >
      <div class="vx-row">
        <div class="vx-col w-full">
          <vs-input
            label="Başlık"
            placeholder="Başlık"
            v-model="selectedComponent.caption"
            name="email"
            icon-no-border
            class="w-full"
            icon="icon icon-user"
            icon-pack="feather"
          />
          <vs-input
            label="Key"
            placeholder="Key"
            v-model="selectedComponent.componentKey"
            name="email"
            icon-no-border
            disabled
            class="w-full"
            icon="icon icon-user"
            icon-pack="feather"
          />
          <vs-input
            label="Url"
            placeholder="Url"
            v-model="selectedComponent.getEndPoint"
            name="email"
            icon-no-border
            class="w-full"
            icon="icon icon-user"
            icon-pack="feather"
          />

          <vs-select
            class="w-full"
            label="Menü Tipi"
            v-model="selectedComponent.componentType"
          >
            <vs-select-item :value="0" text="ADD" />
            <vs-select-item :value="1" text="DELETE" />
            <vs-select-item :value="2" text="UPDATE" />
            <vs-select-item :value="3" text="SELECT" />
            <vs-select-item :value="4" text="GRID" />
            <vs-select-item :value="5" text="PIVOT" />
            <vs-select-item :value="6" text="MASTER" />
            <vs-select-item :value="7" text="POST_GRID" />
            <vs-select-item :value="8" text="EDIT" />
            <vs-select-item :value="9" text="ACCEPT" />
            <vs-select-item :value="10" text="DİLİMLİ CHART" />
            <vs-select-item :value="11" text="KOLONLU CHART" />
            <vs-select-item :value="12" text="FİLTRELİ GRİD" />
            <vs-select-item :value="13" text="FİLTRELİ PİVOT" />
          </vs-select>
          <br />
          <vs-textarea
            label="Yeni Kolon Ayarınızı Ekleyin"
            v-model="selectedComponent.settingText"
          />
          <vs-textarea
            label="Yeni Filtre Ayarınızı Ekleyin"
            v-model="selectedComponent.filterText"
          />

          <!-- <vs-select
            class="w-full"
            label="Erişim Tipi"
            v-model="selectedComponent.componentAccessType"
          >
            <vs-select-item :value="0" text="GENEL" />
            <vs-select-item :value="1" text="MÜŞTERİ ÖZEL" />
            <vs-select-item :value="2" text="FİRMA ÖZEL" />
            <vs-select-item :value="3" text="KULLANICIYA ÖZEL" />
          </vs-select> -->

          <vs-button
            style="width: 100%; margin-top: 10px"
            color="success"
            type="border"
            @click="updateComponent()"
            >Güncelle</vs-button
          >
          <vs-button
            style="width: 100%; margin-top: 10px"
            color="success"
            type="border"
            @click="clearComponentSettings()"
            >Tüm Kullanıcı Ayarlarını Temizle</vs-button
          >
        </div>
        <div class="vx-col w-full">
          <vs-collapse type="margin">
            <vs-collapse-item>
              <div slot="header">
                Editör (Varsayılan ayarları buradan ayarlayabilirsiniz.)
              </div>

              <iframe
                src="https://codesandbox.io/embed/simple-array-devextreme-data-grid-forked-pifbo?fontsize=14&hidenavigation=1&module=%2FApp.vue&theme=dark"
                style="
                  width: 100%;
                  height: 500px;
                  border: 0;
                  border-radius: 4px;
                  overflow: hidden;
                "
                title="Simple Array - DevExtreme Data Grid (forked)"
                allow="accelerometer; ambient-light-sensor; camera; encrypted-media; geolocation; gyroscope; hid; microphone; midi; payment; usb; vr; xr-spatial-tracking"
                sandbox="allow-forms allow-modals allow-popups allow-presentation allow-same-origin allow-scripts"
              ></iframe>
            </vs-collapse-item>
          </vs-collapse>
        </div>
      </div>
    </vs-popup>
  </div>
</template>

<script>
import VuePerfectScrollbar from "vue-perfect-scrollbar";
import services from "../../../adminServices";
import StatisticsCardLine from "@/components/statistics-cards/StatisticsCardLine.vue";
import vSelect from "vue-select";

export default {
  props: {
    isSidebarActive: {
      type: Boolean,
      required: true,
    },
    data: {
      type: Object,
      default: () => {},
    },
    pageId: {
      type: Number,
      default: 0,
      required: true,
    },
  },
  components: {
    VuePerfectScrollbar,
    StatisticsCardLine,
    "v-select": vSelect,
  },
  data() {
    return {
      components: [],
      defList: [],
      settings: {
        // perfectscrollbar settings
        maxScrollbarLength: 60,
        wheelSpeed: 0.6,
      },
      menutypes: [
        {
          menuValue: "ADD",
          id: 0,
        },
        {
          menuValue: "DELETE",
          id: 1,
        },
        {
          menuValue: "UPDATE",
          id: 2,
        },
        {
          menuValue: "SELECT",
          id: 3,
        },
        {
          menuValue: "GRID",
          id: 4,
        },
        {
          menuValue: "PIVOT",
          id: 5,
        },
        {
          menuValue: "MASTER",
          id: 6,
        },
        {
          menuValue: "POST_GRID",
          id: 7,
        },
        {
          menuValue: "EDIT",
          id: 8,
        },
        {
          menuValue: "ACCEPT",
          id: 9,
        },
        {
          menuValue: "DİLİMLİ CHART",
          id: 10,
        },
        {
          menuValue: "KOLONLU CHART",
          id: 11,
        },
        {
          menuValue: "FİLTRELİ GRİD",
          id: 12,
        },
        {
          menuValue: "FİLTRELİ PİVOT",
          id: 13,
        },
      ],
      addComponentPopup: false,
      componentRequest: {
        caption: "",
        componentKey: "",
        componentType: 0,
        componentAccessType: 0,
        permissionId: 0,
        pageId: 0,
        settingText: "",
        icon: "",
        getEndPoint: "",
        filterText: "",
      },
      detailComponentPopup: false,
      selectedComponent: {},
      keyComponent: [],
      selectedComponentKey: {},
    };
  },
  watch: {
    isSidebarActive(val) {
      if (!val) return;
      this.initValues();
      // Object.entries(this.data).length === 0 ? this.initValues() : { this.dataId, this.dataName, this.dataCategory, this.dataOrder_status, this.dataPrice } = JSON.parse(JSON.stringify(this.data))
    },
  },
  computed: {
    isSidebarActiveLocal: {
      get() {
        return this.isSidebarActive;
      },
      set(val) {
        if (!val) {
          this.$emit("closeSidebar");
        }
      },
    },
    scrollbarTag() {
      return this.$store.getters.scrollbarTag;
    },
  },
  methods: {
    async initValues() {
      if (this.pageId == 0) {
        console.log("PageId not found");
        return;
      }
      this.components = await services.get(
        "Component/GetComponentsWithPage/" + this.pageId,
        this
      );
    },
    getIcons(val) {
      switch (val) {
        case 0:
          return "PlusIcon";
        case 1:
          return "TrashIcon";
        case 2:
          return "RepeatIcon";
        case 3:
          return "AlignJustifyIcon";
        case 4:
          return "GridIcon";
        case 5:
          return "LayersIcon";
        case 6:
          return "ServerIcon";
        case 7:
          return "DatabaseIcon";
        case 8:
          return "EditIcon";
        case 9:
          return "CheckIcon";
        default:
          return "PlusIcon";
      }
    },
    async addComponent() {
      this.componentRequest.pageId = this.pageId;
      this.componentRequest.permissionId = this.permissionId;
      this.componentRequest.componentAccessType = 0;
      this.componentRequest.componentType = this.componentRequest.componentType.id;

      //this.componentRequest.componentKey = this.selectedComponentKey;

      await services.post(
        "Component/AddComponent",
        this.componentRequest,
        this
      );
      this.addComponentPopup = false;
      this.componentRequest.caption = "";
      this.componentRequest.componentKey = "";
      this.componentRequest.getEndPoint = "";
      this.componentRequest.settingText = "";
      this.componentRequest.filterText = "";
      this.initValues();
      notify("Komponent Eklendi", "success", 1500);
    },
    async updateComponent() {
      // console.log(this.selectedComponent);
      this.selectedComponent.componentAccessType = 0;
      await services.post(
        "Component/UpdateComponent",
        this.selectedComponent,
        this
      );
      this.detailComponentPopup = false;
      notify("Komponent Güncellendi", "success", 1500);
      this.initValues();
    },
    async clearComponentSettings() {
      await services.get(
        `Component/AllUserSettingsRemove?componentKey=${this.selectedComponent.componentKey}`,
        this
      );
       this.detailComponentPopup = false;
        notify("Tüm Kullanıcı Ayarları Temizlendi.", "success", 1500);
      this.initValues();     
    },
    selectComponent(val) {
      this.selectedComponent = val;
      this.detailComponentPopup = true;
    },
    addURLExam() {
      this.componentRequest.getEndPoint +=
        "v1/Dynamic/GetAll?queryKey=BURAYA SORGU KEY GELECEK";
    },
    async getKeyComponent() {
      this.keyComponent = await services.get("Query/GetQueries", this);
    },
  },
  created() {
    this.getKeyComponent();
  },
};
</script>

<style lang="scss" scoped>
.holamundo {
  z-index: 530012;
}

.add-new-data-sidebar {
  ::v-deep .vs-sidebar--background {
    z-index: 520300;
  }
  //520300

  ::v-deep .vs-sidebar {
    z-index: 520300;
    width: 50% !important;
    max-width: 90vw;
    //520300

    .img-upload {
      margin-top: 2rem;

      .con-img-upload {
        padding: 0;
      }

      .con-input-upload {
        width: 100%;
        margin: 0;
      }
    }
  }
}

.scroll-area--data-list-add-new {
  // height: calc(var(--vh, 1vh) * 100 - 4.3rem);
  height: calc(var(--vh, 1vh) * 100 - 16px - 45px - 82px);

  &:not(.ps) {
    overflow-y: auto;
  }
}
</style>
