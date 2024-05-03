<template lang="html">
  <transition name="popup-t">
    <div
      v-show="active"
      ref="con"
      :class="[`vs-popup-${color}`, { fullscreen: fullscreen }]"
      class="vs-component con-vs-popup"
      @click="close($event, true)"
    >
      <div :style="styleCon" class="vs-popup--background" />
      <div ref="popupx" :style="stylePopup" class="vs-popup">
        <header :style="styleHeader" class="vs-popup--header">
          <div class="vs-popup--title">
            <h3>{{ title }}</h3>
          </div>
          <vs-icon
            v-if="!buttonCloseHidden"
            ref="btnclose"
            :icon-pack="iconPack"
            :icon="iconClose"
            :style="stylePopup"
            class="vs-popup--close vs-popup--close--icon"
            @click="close"
          />
        </header>
        <div
          :style="styleContent"
          :class="classContent"
          class="vs-popup--content"
        >
          <div class="vs-row">
            <div class="vs-col w-full">
             selam 
            </div>
          </div>
        </div>
      </div>
    </div>
  </transition>
</template>

<script>
import {
  DxDataGrid,
  DxColumn,
  DxPaging,
  DxEditing,
  DxSelection,
  DxSearchPanel,
  DxLookup,
  DxGroupPanel,
  DxGrouping,
  DxFilterRow,
  DxHeaderFilter,
  DxFilterPanel,
} from "devextreme-vue/data-grid";
import DxToolbar, { DxItem } from "devextreme-vue/toolbar";
import { DxButton } from "devextreme-vue/button";
import "devextreme/dist/css/dx.light.css";
var emitter = require("tiny-emitter/instance");
import _color from "../../components/color.js";
import DataSource from "devextreme/data/data_source";
import ArrayStore from "devextreme/data/array_store";
import { DxToast } from "devextreme-vue/toast";
import notify from "devextreme/ui/notify";
import axios from "axios";
import etiketServisi from "../../etiketServisi.js";
import moment from "moment";
export default {
  components: {
    DxDataGrid,
    DxColumn,
    DxPaging,
    DxEditing,
    DxSelection,
    DxLookup,
    DxButton,
    DxSearchPanel,
    DxToast,
    DxToolbar,
    DxItem,
    DxGroupPanel,
    DxGrouping,
    DxFilterRow,
    DxHeaderFilter,
    DxFilterPanel,
    moment,
  },
  data() {
    return {
      componentKey:"",
      seciliSatirDatasi:null
    };
  },
  name: "StokKoduDetay",
  props: {
    color: {
      default: "primary",
      type: String,
    },
    active: {
      default: false,
      type: Boolean,
    },
    title: {
      default: "popup",
      type: String,
    },
    buttonCloseHidden: {
      default: false,
      type: Boolean,
    },
    fullscreen: {
      default: false,
      type: Boolean,
    },
    backgroundColor: {
      default: null,
      type: String,
    },
    backgroundColorPopup: {
      default: "rgb(255,255,255)",
      type: String,
    },
    styleContent: {
      default: null,
      type: String,
    },
    classContent: {
      default: null,
      type: String,
    },
    iconPack: {
      default: "material-icons",
      type: String,
    },
    iconClose: {
      default: "close",
      type: String,
    },
    compKey: {
      type: String,
      default: "",
    },
  },
  computed: {
    styleHeader() {
      return {
        color: _color.getColor(this.color, 1),
      };
    },
    styleAfter() {
      return {
        background: _color.getColor(this.color, 1),
      };
    },
    styleCon() {
      return {
        background: _color.getColor(this.backgroundColor, 1),
      };
    },
    stylePopup() {
      return {
        background: _color.getColor(this.backgroundColorPopup, 1),
      };
    },
  },
  mounted() {
    this.insertBody();
  },
  created() {
    emitter.on("StokDetaySatirDoldur", function (componentKey,satirDatasi) {
      self.componentKey= componentKey;
      self.seciliSatirDatasi= satirDatasi;

      console.log(self.seciliSatirDatasi);
      console.log(componentKey);
    });
  },
  methods: {
    giveColor(color) {
      return _color.rColor(color);
    },
    close(event, con) {
      if (con) {
        if (
          event.target.className &&
          event.target.className.indexOf &&
          event.target.className.indexOf("vs-popup--background") != -1
        ) {
          this.$emit("update:active", false);
          this.$emit("close", false);
        } else if (
          !this.buttonCloseHidden &&
          event.srcElement == this.$refs.btnclose.$el
        ) {
          this.$emit("update:active", false);
          this.$emit("close", false);
        }
      }
    },
    insertBody() {
      let elx = this.$refs.con;
      document.body.insertBefore(elx, document.body.firstChild);
    },
  },
};
</script>

<style>
#data-grid-demo {
}
#gridDeleteSelected {
  position: absolute;
  z-index: 1;
  right: 0;
  margin: 1px;
  top: 0;
}

#gridDeleteSelected .dx-button-text {
  line-height: 0;
}

#dx-overlay-wrapper dx-toast-wrapper {
  z-index: 99999 !important;
}
</style>
