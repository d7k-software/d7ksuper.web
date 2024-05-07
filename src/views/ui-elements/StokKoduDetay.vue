<template lang="html">
  <transition name="popup-t">
    <div
      v-show="active"
      ref="con"
      :class="[`vs-popup-${color}` ]"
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
            <div class="vs-col lg:w-2/12 ml-1 mr-1"><vs-input class="w-full" label="Stok Kodu"style="color:red" v-model="seciliSatirDatasi==null ?'':seciliSatirDatasi.KOD" disabled ></vs-input> </div>
            <div class="vs-col lg:w-7/12 ml-1 mr-1"><vs-input class="w-full" label="Stok Adı" style="color:red" v-model="seciliSatirDatasi==null ?'':seciliSatirDatasi.AD" disabled ></vs-input> </div>
            <div class="vs-col lg:w-2/12 ml-1"><vs-input class="w-full" label="Birim" style="color:red" v-model="seciliSatirDatasi==null ?'':seciliSatirDatasi.SF_SF_UNIT" disabled ></vs-input>  </div>
            
          </div>
          <div class="vs-row">
            <div class="vs-col w-full mt-3">
            <DxDataGrid
            :data-source="dataSource"            
            :word-wrap-enabled="true"
            :show-borders="true"
            :show-row-lines="true"
            :row-alternation-enabled="true"
            :allow-column-reordering="true"
            :allow-column-resizing="true"                          
            height="65vh"    
          > 
            <DxPaging :page-size="50" />
            <DxColumnFixing :enabled="false" />
            <DxColumnChooser :enabled="false" />
            <DxGroupPanel :visible="false" />
            <DxHeaderFilter :visible="false" />
            <DxFilterRow :visible="false" />
            <DxFilterPanel :visible="false" />
            <DxGrouping :auto-expand-all="false" /> 
            <DxEditing
              :allow-updating="false"
              :allow-adding="false"
              :allow-deleting="false"
              mode="cell"
            />         
           
            <DxColumn :width="120"  data-field="DEPO_KOD" caption="Depo Kodu" :allow-editing="false" />
            <DxColumn
              data-field="DEPO_AD"
              caption="Depo Adı" 
              :allow-editing="false"                
            />

            <DxColumn data-field="SERBEST"
             format="#,##0.###"
              alignment="right"
              data-type="number"
              caption="Serbest"
              
              :allow-editing="false" />

            <DxColumn data-field="REZERVE"
              format="#,##0.###"
              alignment="right"
              data-type="number" 
              caption="Rezerve" 
            
              :allow-editing="false" />
            <DxColumn  
              data-field="TOPLAM"             
              :allow-editing="false"
              caption="Toplam"
               format="#,##0.###"
              alignment="right"
              data-type="number"
            /> 
          <DxSummary>
            <DxTotalItem
              column="REZERVE"
              value-format="#,##0.###"
              summary-type="sum"
              display-format="Rezerve Toplam: {0}"
              alignment="right"
            />
             <DxTotalItem
              column="SERBEST"
              value-format="#,##0.###"
              summary-type="sum"
              display-format="Serbest Toplam: {0}"
              alignment="right"
            />
             <DxTotalItem
              column="TOPLAM"
              value-format="#,##0.###"
              summary-type="sum"
              display-format="Toplam: {0}"
              alignment="right"
            />
          </DxSummary>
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
  DxColumnFixing,
  DxSummary,
  DxTotalItem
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
    moment,
    DxSummary,
    DxTotalItem
  },
  data() {
    return {
      component: "",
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
  watch: {
    dataKontrol(newVal) {
      // model1Value değiştiğinde model2Value'yi güncelle
      this.userSettingJson = JSON.parse(newVal);
    },
    active(data) {
      if (data == true) {
        this.dataGetir();
      }
    }
  },
  mounted() {
    this.insertBody();
    emitter.on("StokDetaySatirDoldur", function(componentKey, satirDatasi) {
      self.component = componentKey;
      self.seciliSatirDatasi = satirDatasi;
    });
  },
  created() {},
  methods: {
    async dataGetir() {
      this.seciliSatirDatasi = self.seciliSatirDatasi;

      this.dataSource = new DataSource({
        store: new ArrayStore({
          data: null,
          key: "ID"
        })
      });

      var kriterler1 = {
        metin1: this.seciliSatirDatasi.KOD,
        queryKey: "DepoMevcutlariniGoruntule"
      };
      await this.$http
        .post("v1/Dynamic/GetQueryReplaceData", kriterler1)
        .then(resX => {
          var degerT = JSON.parse(resX.data.data.dataJson);
          degerT.forEach(or => {
            this.dataSource
              .store()
              .insert(or)
              .then(() => this.dataSource.reload());
          });
        })
        .catch(er => {
          this.$vs.loading.close();
          this.$vs.notify({
            title: "Hata",
            text: er.response.data.Message,
            color: "red",
            position: "top-center"
          });
        });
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
 