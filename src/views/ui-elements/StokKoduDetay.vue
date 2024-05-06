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
            <div class="vs-col w-full lg:w-10/12"><vs-input ></vs-input> </div>
            <div class="vs-col w-full lg:w-2/12">    
             <vs-button color="success" class="w-full" style="float:right" @click="dataGetir()" >Bilgileri Getir</vs-button>
            </div>
          </div>
          <div class="vs-row">
            <div class="vs-col w-full">
            <DxDataGrid
            :data-source="dataSource"            
            :word-wrap-enabled="true"
            :show-borders="true"
            :show-row-lines="true"
            :row-alternation-enabled="true"
            :allow-column-reordering="true"
            :allow-column-resizing="true"
            :column-auto-width="true"
            :remote-operations="false"
            column-resizing-mode="widget"
            :column-min-width="50"        
          > 
            <DxPaging :page-size="50" />
            <DxColumnFixing :enabled="true" />
            <DxColumnChooser :enabled="true" />
            <DxGroupPanel :visible="false" />
            <DxHeaderFilter :visible="true" />
            <DxFilterRow :visible="true" />
            <DxFilterPanel :visible="true" />
            <DxGrouping :auto-expand-all="true" /> 
            <DxEditing
              :allow-updating="false"
              :allow-adding="false"
              :allow-deleting="false"
              mode="cell"
            />         
           
            <DxColumn data-field="BOLUM" caption="Bölüm" :allow-editing="false" />
            <DxColumn
              data-field="TALEP_EDEN"
              caption="Talep Eden"
              :width="120"
              :allow-editing="false"
            />

            <DxColumn data-field="KOD" caption="Kod" :allow-editing="false" />
            <DxColumn data-field="AD" caption="Ad" :allow-editing="false" />
            <DxColumn
              :width="90"
              data-field="MIKTAR"
              format="#,##0.###"
              alignment="right"
              data-type="number"
              :allow-editing="false"
              caption="Miktar"
            />
            <DxColumn
              :width="90"
              data-field="KAPANAN"
              format="#,##0.###"
              alignment="right"
              data-type="number"
              :allow-editing="false"
              caption="Kapanan"
            />
            <DxColumn
              :width="90"
              data-field="BAKIYE"
              format="#,##0.###"
              alignment="right"
              data-type="number"
              :allow-editing="false"
              caption="Bakiye"
            />

            <DxColumn data-field="BIRIM" caption="Birim" :width="120" :allow-editing="false" />
            <DxColumn data-field="ACIKLAMA" caption="Açıklama" :allow-editing="false" />
            <DxColumn data-field="ARTNO" caption="ArtNo" :allow-editing="false" :visible="false" />
            </DxDataGrid>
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
  DxColumnChooser,
  DxColumnFixing
} from "devextreme-vue/data-grid";
import DxToolbar, { DxItem } from "devextreme-vue/toolbar";
import { DxButton } from "devextreme-vue/button";
import "devextreme/dist/css/dx.light.css";
var emitter = require("tiny-emitter/instance");
import _color from "../../components/color.js";
import DataSource from "devextreme/data/data_source";
import ArrayStore from "devextreme/data/array_store";
import { DxToast } from "devextreme-vue/toast";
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
    DxColumnChooser,
    DxColumnFixing,
    moment
  },
  data() {
    return {
      compKey: "",
      seciliSatirDatasi: null,
      dataSource: new DataSource({
        store: new ArrayStore({
          data: null,
          key: "ID"
        })
      })
    };
  },
  name: "StokKoduDetay",
  props: {
    color: {
      default: "primary",
      type: String
    },
    active: {
      default: false,
      type: Boolean
    },
    title: {
      default: "popup",
      type: String
    },
    buttonCloseHidden: {
      default: false,
      type: Boolean
    },
    fullscreen: {
      default: true,
      type: Boolean
    },
    backgroundColor: {
      default: null,
      type: String
    },
    backgroundColorPopup: {
      default: "rgb(255,255,255)",
      type: String
    },
    styleContent: {
      default: null,
      type: String
    },
    classContent: {
      default: null,
      type: String
    },
    iconPack: {
      default: "material-icons",
      type: String
    },
    iconClose: {
      default: "close",
      type: String
    },
    compKey: {
      type: String,
      default: ""
    }
  },
  computed: {
    styleHeader() {
      return {
        color: _color.getColor(this.color, 1)
      };
    },
    styleAfter() {
      return {
        background: _color.getColor(this.color, 1)
      };
    },
    styleCon() {
      return {
        background: _color.getColor(this.backgroundColor, 1)
      };
    },
    stylePopup() {
      return {
        background: _color.getColor(this.backgroundColorPopup, 1)
      };
    }
  },
  mounted() {
    this.insertBody();
  },
  created() {
    emitter.on("StokDetaySatirDoldur", function(componentKey, satirDatasi) {
      self.compKey = componentKey;
      self.seciliSatirDatasi = satirDatasi;
    });
  },
  methods: {
    async dataGetir() {
      this.seciliSatirDatasi = self.seciliSatirDatasi;
    },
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
    }
  }
};
</script>
 