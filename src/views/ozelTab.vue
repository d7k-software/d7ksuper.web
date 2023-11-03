<template>
  <li :class="{ activeChild: tab.active }" class="vs-tabs--li" ref="satirim">
    <a href="javascript:void(0)" :class="{ disabled: !tab.checked }">
      <div
        class="wizard-icon-circle md"
        role="tab"
        :tabindex="tab.checked ? 0 : ''"
        :id="`step-${tab.tabId}`"
        :aria-controls="tab.tabId"
        :aria-disabled="tab.active"
        :aria-selected="tab.active"
        :class="{
          checked: tab.checked,
          square_shape: isStepSquare,
          tab_shape: isTabShape,
        }"
        :style="[
          tab.checked ? stepCheckedStyle : {},
          tab.validationError ? errorStyle : {},
        ]"
      >
        <transition :name="transition" mode="out-in">
          <div
            v-if="tab.active"
            id="ttt"
            class="wizard-icon-container"
            :class="{ square_shape: isStepSquare, tab_shape: isTabShape }"
            :style="[
              tab.active ? iconActiveStyle : {},
              tab.validationError ? errorStyle : {},
            ]"
          >
            <slot name="active-step" style="background-color: transparent !important">
              <slot name="title">
                <span :style="aktifSitil">{{ tab.title }}</span>
                <vs-dropdown vs-trigger-click>
                  <vs-icon
                    icon-pack="feather"
                    icon="icon-align-justify"
                    color="primary"
                    size="25px"
                    style="margin-right:10px"
                  ></vs-icon>

                  <vs-dropdown-menu style="width: 220px">
                    <vs-dropdown-item @click="EvrakGoruntule(tab.icon)">Önceki Evrakları Görüntüle</vs-dropdown-item>
                    <vs-divider style="margin: 0; padding: 0" />
                    <vs-dropdown-item @click="EvrakYazdir(tab.icon)">Evrak Yazdır</vs-dropdown-item>
                    <vs-divider style="margin: 0; padding: 0" />

                    <vs-dropdown-item
                      @click="GridAyarlariniTemizle(tab.icon)"
                    >Grid Ayarlarını Temizle</vs-dropdown-item>
                  </vs-dropdown-menu>
                </vs-dropdown>

                <etiket-secme-popup
                  class="holamundo"
                  title="Yazıcı Formları"
                  :compKey="tab.icon"
                  :veriler="etiketler"
                  :active.sync="aktifPopupAc"
                />
                <!-- TODO -->
              </slot>
            </slot>
            <span :style="stylex" class="line-vs-tabs" />
          </div>
          <slot v-if="!tab.active">
            <span
              v-if="!tab.active"
              style="
                color: #626262;
                font-size: 1rem;
                font-weight: 500;
                margin: auto;
              "
            >{{ tab.title }}</span>
          </slot>
        </transition>
      </div>
    </a>
  </li>
</template>
<script>
import { defaults } from "chart.js";
import etiket from "../components/etiket";
import EtiketSecmePopup from "../views/etiketSecmePopup.vue";
import services from "../adminServices";
import notify from "devextreme/ui/notify";
export default {
  name: "wizard-step",
  components: {
    EtiketSecmePopup
  },
  props: {
    tab: {
      type: Object,
      default: () => {}
    },
    transition: {
      type: String,
      default: ""
    },
    index: {
      type: Number,
      default: 0
    }
  },
  data: () => ({
    widthx: "",
    stylexText: "",
    etiketler: [],
    aktifPopupAc: false,
    oncekiEvrakPopup: false
  }),
  methods: {
    async EvrakYazdir(componentKey) {
      var etiketResult = await this.$http.get(
        "v1/User/GetLabelByKomps?kompKey=" + componentKey
      );
      this.etiketler = etiketResult.data.data;
      this.aktifPopupAc = true;
    },
    async EvrakGoruntule(data) {
      console.log(data);
      oncekiEvrakPopup = true;
    },

    async GridAyarlariniTemizle(componentKey) {
      this.$vs.loading();
      const uData = JSON.parse(localStorage.getItem("UserData"));
      await services.get(
        `Component/UserSettingsRemove?componentKey=${componentKey}&id=${uData.id}`,
        this
      );
      this.$vs.loading.close();
      notify("Kullanıcı Grid Ayarları Temizlendi.", "success", 1500);
    }
  },
  mounted() {},
  computed: {
    stylex() {
      return {
        height: `2px`,
        transform: `scaleX(1)`,
        top: `31px`,
        width: "-webkit-fill-available"
      };
    },
    iconActiveStyle() {
      return {
        color: this.tab.color
      };
    },
    stepCheckedStyle() {
      return {
        borderColor: this.tab.color
      };
    },
    errorStyle() {
      return {
        borderColor: this.tab.errorColor,
        color: this.tab.errorColor
      };
    },
    aktifSitil() {
      return {
        color: this.tab.color,
        fontSize: "1rem",
        fontWeight: "500",
        margin: "auto"
      };
    },
    stepTitleStyle() {
      let isError = this.tab.validationError;
      return {
        color: isError ? this.tab.errorColor : this.tab.color
      };
    },
    isStepSquare() {
      return this.tab.shape === "square";
    },
    isTabShape() {
      return this.tab.shape === "tab";
    }
  }
};
</script>
<style>
[dir] .vue-form-wizard .wizard-icon-circle.tab_shape {
  border: none;
  background-color: transparent !important;
  border-radius: 0 !important;
}
</style>
