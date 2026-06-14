<template>
  <div class="custom-component-page">
    <div :class="classFull">
      <vx-card
        class="custom-component-page-card"
        title-color="primary"
        style="z-index: 6 !important; background-color: white !important"
      >
        <fullscreen
          :fullscreen.sync="fullscreen"
          style="background-color: white !important"
        >
          <vs-button
            type="flat"
            style="margin-bottom: -30px !important; padding: 0px !important"
            color="primary"
            icon="fullscreen"
            @click="toggleFullscreen"
          ></vs-button>

          <ozel-sihirbaz
            ref="sihirbaz"
            color="rgba(var(--vs-primary), 1)"
            :title="null"
            :subtitle="null"
            stepSize="sm"
            shape="tab"
            :hideButtons="true"
            v-if="reRender"
          >
            <ozel-tab
              slot-scope="props"
              slot="step"
              :tab="props.tab"
              @click.native="navigateToTab(props.index)"
              @keyup.enter.native="navigateToTab(props.index)"
              :step-size="props.stepSize"
              :transition="props.transition"
              :index="props.index"
            ></ozel-tab>

            <tab-content
              :title="component.name"
              v-for="component in getActivePages()"
              :key="component.key"
              :icon="component.key"
              class="mb-0"
            >
              <dinamic-viwer
                :type="component.componentType"
                :url="component.endPoint"
                :comp="component"
                @wizard-soyle="soyle"
              />
            </tab-content>
            <!-- <template slot="footer">
          <div class="wizard-footer-left"></div>
          <div class="wizard-footer-right"></div>
            </template>-->
          </ozel-sihirbaz>
        </fullscreen>
      </vx-card>
    </div>
  </div>
</template>

<script>
var emitter = require("tiny-emitter/instance");
import DinamicViewer from "./dinamicviewer/dinamicViewer";
import { FormWizard, TabContent } from "vue-form-wizard";
import "vue-form-wizard/dist/vue-form-wizard.min.css";
import OzelTab from "./ozelTab.vue";
import OzelSihirbaz from "./ozelSihirbaz.vue";
import Vue from "vue";

import fullscreen from "vue-fullscreen";
Vue.use(fullscreen);
export default {
  components: {
    "dinamic-viwer": DinamicViewer,
    FormWizard,
    TabContent,
    OzelTab,
    OzelSihirbaz,
  },
  data() {
    return {
      reRender: true,
      active_pages: {
        caption: "",
        components: [],
      },
      components: [],
      fullscreen: false,
      isFullscreen: true,
      classFull: "",
    };
  },
  metaInfo() {
    return {
      title: this.active_pages.caption,
      subTitle: this.active_pages.caption,
    };
  },
  methods: {
    toggleFullscreen() {
      if (this.classFull == "") {
        this.classFull = "fullscreen-div";
        document.documentElement.requestFullscreen();
      } else {
        this.classFull = "";
        document.exitFullscreen();
      }
    },

    toggle() {
      this.fullscreen = !this.fullscreen;
    },
    soyle(veri, hedefsayfa) {
      this.navigateToTab(hedefsayfa);
    },
    getData() {
      var menus = JSON.parse(localStorage.getItem("UserMenu"));
      var extractMenus = JSON.parse(localStorage.getItem("D7kExtractMenus"));

      extractMenus.forEach((extractMenu) => {
        menus.push(extractMenu);
      });

      var mapped = [];
      menus.forEach((menu) => {
        if (menu.pages) {
          mapped.push(...menu.pages);
        } else {
          mapped.push(menu);
        }
      });

      var params_id = this.$route.params.paramsId;

      this.active_pages = mapped.filter((x) => {
        return x.key == params_id;
      })[0];

      if (this.active_pages == null) {
        this.$router.push({
          name: "page-error-403",
        });
      }
      //this.metaInfo(this.active_pages.caption);
    },
    navigateToTab(index) {
      // props.index sihirbazdaki sıra = getActivePages() (8 ve 9 filtreli); components[index] değil — arada tip 8/9 veya 41 varken indeks kayar ve geçiş yanlışlıkla bloklanırdı.
      const pages = this.getActivePages();
      const target = pages[index];
      if (!target || target.componentType == 41) {
        return;
      }
      const wizard = this.$refs.sihirbaz;
      if (wizard) {
        wizard.changeTab(wizard.activeTabIndex, index);
      }
    },

    navigateToTabHard(index) {
      const tryChange = () => {
        const wizard = this.$refs.sihirbaz;
        if (!wizard || typeof wizard.changeTab !== "function") {
          return false;
        }
        if (document.activeElement && typeof document.activeElement.blur === "function") {
          document.activeElement.blur();
        }
        wizard.changeTab(wizard.activeTabIndex, index);
        return true;
      };
      if (!tryChange()) {
        this.$nextTick(() => {
          if (!tryChange()) {
            this.$nextTick(tryChange);
          }
        });
      }
    },
    activateWizardTabsIfPresent() {
      const wizard = this.$refs.sihirbaz;
      if (wizard && typeof wizard.activateAll === "function") {
        wizard.activateAll();
      }
    },
  },
  mounted() {
    this.activateWizardTabsIfPresent();
  },
  created() {
    this.getData();
    var self = this;
    emitter.on("SayfaDegis", function (index) {
      self.navigateToTabHard(index);
    });
  },
  watch: {
    "$route.params.paramsId"() {
      this.getData();
      this.reRender = false;
      this.$nextTick(() => {
        this.reRender = true;
        this.$nextTick(() => {
          this.activateWizardTabsIfPresent();
        });
      });
    },
  },
  computed: {
    getActivePages() {
      return () => {
        if (this.active_pages.components) {
          return this.active_pages.components.filter(
            (x) => x.componentType != 8 && x.componentType != 9
          );
        } else {
          return [this.active_pages];
        }
      };
    },
  },
};
</script>
<style>
[dir] .vue-form-wizard .wizard-header {
  padding: 5px !important;
  border-radius: 3px 3px 0 0;
  text-align: center;
}
[dir] .custom-component-page .vue-form-wizard .wizard-tab-content {
  padding: 10px 0 0 !important;
}

.custom-component-page-card .vx-card__collapsible-content .vx-card__body {
  padding: 0 0.75rem !important;
}
</style>
<style scoped>
.fullscreen-div {
  display: block;
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  z-index: 9999; /* Diğer elementlerin üzerine çıkarma indeksi */
  text-align: center; /* İçeriği merkezlemek için */
}

.fullscreen-div.show {
  display: block;
}
</style>
