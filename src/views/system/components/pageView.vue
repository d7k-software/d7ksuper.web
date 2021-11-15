<template>
  <div>
    <component-view
      :isSidebarActive="pageDraw"
      @closeSidebar="tooglePage"
      :pageId="selectedPage"
    />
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
        <h4>SAYFALAR</h4>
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
            <div class="vx-col w-full lg:w-1/3">
              <statistics-card-line
                hideChart
                class="mb-base"
                color="success"
                icon="PlusIcon"
                icon-right
                statistic="Yeni Sayfa Ekle"
                statisticTitle="Yeni Sayfa Oluşturma"
                @click="addPagePopup = true"
              />
            </div>
            <div
              class="vx-col w-full lg:w-1/3"
              v-for="(page, index) in pages"
              :key="index"
            >
              <statistics-card-line
                hideChart
                class="mb-base"
                :icon="
                  page.menuType == 0
                    ? 'ApertureIcon'
                    : page.menuType == 1
                    ? 'SmartPhoneIcon'
                    : 'GlobeIcon'
                "
                icon-right
                :statistic="page.caption"
                :statisticTitle="page.pageKey"
                @click="selectPage(page.id)"
              />
            </div>
          </div>
        </div>
      </component>
    </vs-sidebar>
    <vs-popup
      class="holamundo"
      title="Yeni Sayfa Ekle"
      :active.sync="addPagePopup"
    >
      <vs-input
        label="Başlık"
        placeholder="Başlık"
        v-model="pageRequestAdd.caption"
        name="email"
        icon-no-border
        class="w-full"
        icon="icon icon-user"
        icon-pack="feather"
      />
      <!-- <vs-input
        name="email"
        icon-no-border
        icon="icon icon-user"
        icon-pack="feather"
        label-placeholder="Başlık"
        v-model="pageRequestAdd.caption"
        class="w-full"
      /> -->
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
      <!-- <vs-input
        name="email"
        icon-no-border
        icon="icon icon-user"
        icon-pack="feather"
        label-placeholder="Key"
        v-model="pageRequestAdd.pageKey"
        class="w-full"
      /> -->

      <!-- <vs-input
            label="Simge"
            placeholder="Simge"
            v-model="pageRequestAdd.icon"
            name="email"
            icon-no-border
            class="w-full"
            icon="icon icon-user"
            icon-pack="feather"
          /> -->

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
      <!-- <vs-input
        name="email"
        icon-no-border
        icon="icon icon-user"
        icon-pack="feather"
        label-placeholder="Simge"
        v-model="pageRequestAdd.icon"
        class="w-full"
      /> -->
      <vs-select
        class="selectExample"
        label="Menü Tipi"
        v-model="pageRequestAdd.menuType"
      >
        <vs-select-item :value="0" text="TÜMÜ" />
        <vs-select-item :value="1" text="MOBİL" />
        <vs-select-item :value="2" text="WEB" />
      </vs-select>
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
import VuePerfectScrollbar from "vue-perfect-scrollbar";
import services from "../../../adminServices";
import StatisticsCardLine from "@/components/statistics-cards/StatisticsCardLine.vue";
import ComponentView from "./componentView.vue";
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
    moduleId: {
      type: Number,
      default: 0,
      required: true,
    },
  },
  components: {
    VuePerfectScrollbar,
    StatisticsCardLine,
    ComponentView,
  },
  data() {
    return {
      pages: [],
      settings: {
        // perfectscrollbar settings
        maxScrollbarLength: 60,
        wheelSpeed: 0.6,
      },
      selectedPage: 0,
      pageDraw: false,
      addPagePopup: false,
      pageRequestAdd: {
        caption: "",
        pageKey: "",
        moduleId: 0,
        icon: "",
        menuType: 0,
      },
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
      if (this.moduleId == 0) {
        console.log("ModuleId Not Found");
        return;
      }
      this.pages = await services.get(
        "Page/GetPagesWithModule/" + this.moduleId,
        this
      );
    },
    tooglePage(val = false) {
      this.pageDraw = val;
    },
    selectPage(val) {
      this.selectedPage = val;
      this.pageDraw = true;
    },
    addIcon(url) {
      window.open(url, "_blank");
    },
    async addPage() {
      this.pageRequestAdd.moduleId = this.moduleId;
      await services.post("Page/AddPage", this.pageRequestAdd, this);
      this.pageRequestAdd.caption = "";
      this.pageRequestAdd.pageKey = "";
      this.pageRequestAdd.icon = "";
      this.addPagePopup = false;
      this.initValues();
    },
  },
};
</script>

<style lang="scss" scoped>
.add-new-data-sidebar {
  ::v-deep .vs-sidebar--background {
    z-index: 52010;
  }
  //52010

  ::v-deep .vs-sidebar {
    z-index: 52010;
    width: 75%;
    max-width: 90vw;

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
