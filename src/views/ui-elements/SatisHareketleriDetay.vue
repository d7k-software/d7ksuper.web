<template lang="html">
  <transition name="popup-t">
    <div
      v-show="active"
      ref="con"
      :class="[`vs-popup-${color}`, {fullscreen:fullscreen}]"
       style="z-index:10 !important"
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
            <div class="vs-col lg:w-5/12 ml-1 mr-1"><vs-input class="w-full" label="Stok Adı" style="color:red" v-model="seciliSatirDatasi==null ?'':seciliSatirDatasi.AD" disabled ></vs-input> </div>
            <div class="vs-col lg:w-1/12 ml-1 mr-1"><vs-input class="w-full" label="Birim" style="color:red" v-model="seciliSatirDatasi==null ?'':seciliSatirDatasi.SF_SF_UNIT" disabled ></vs-input>  </div>

            <div class="vs-col lg:w-1/12 ml-1 mr-1 mt-6"><DxDateBox label="Başlangıç"  type="date" v-model="tarih1" :format="kriterDateFormat" style="z-index:9999 !important"/> </div>
            <div class="vs-col lg:w-1/12 ml-1 mr-1 mt-6"><DxDateBox label="Bitiş"  type="date" v-model="tarih2" :format="kriterDateFormat"  style="z-index:9999 !important"/> </div>

            <div class="vs-col lg:w-1/12 ml-1 mr-1 mt-5"> <vs-button class="w-full" color="success" @click="dataGetir()">Listele</vs-button></div>
            
          </div>
          <div class="vs-row mt-5">
            <div class="vs-col w-full mt-5">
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
            <DxHeaderFilter :visible="true" />
            <DxFilterRow :visible="true" />
            <DxFilterPanel :visible="true" />
            <DxGrouping :auto-expand-all="false" /> 
            <DxEditing
              :allow-updating="false"
              :allow-adding="false"
              :allow-deleting="false"
              mode="cell"
            />         
             <DxColumn
              data-field="EVRAKNO"
              caption="Evrak No" 
              :allow-editing="false"   
              :width="120"              
            />
              <DxColumn
              data-field="CARIKOD"
              caption="Cari Kod" 
              :allow-editing="false"  
              :width="120"              
            />
             <DxColumn
              data-field="CARIAD"
              caption="Cari Ad" 
              :allow-editing="false"                
            /> 
               <DxColumn
                data-field="TARIH"
                caption="Tarih"
                data-type="date"
                format="dd/MM/yyyy"
                :allow-editing="false"
                :width="120" 
              />
             
            <DxColumn  
              data-field="SF_MIKTAR"             
              :allow-editing="false"
              caption="Miktar"
               format="#,##0.###"
              alignment="right"
              data-type="number"
              :width="120" 
            /> 
              <DxColumn
              data-field="SF_SF_UNIT"
              caption="Birim" 
              :allow-editing="false"  
               :width="120"              
            />
               <DxColumn
                  :width="130"
                  data-field="OR_FIYAT"
                  format="#,##0.####"
                  alignment="right"
                  data-type="number"
                  caption="Birim Fiyat"
                />
            <DxColumn
                  :width="130"
                  data-field="OR_TUTAR"
                  format="#,##0.####"
                  alignment="right"
                  data-type="number"
                  caption="Toplam Tutar"
                />
                <DxColumn
                :width="90"
                data-field="PRICEUNIT"
                caption="Para Birimi"
                :allow-editing="false"  
            />
          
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
import notify from "devextreme/ui/notify";
import DxDateBox from "devextreme-vue/date-box";
export default {
  components: {
    DxDateBox,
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
    DxTotalItem,
    notify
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
      }),
      kriterDateFormat: { year: "4-digit", month: "narrow", day: "2-digit" },
      tarih1: moment()
        .subtract(30, "days")
        .format("YYYY/MM/DD"),
      tarih2: moment(new Date()).format("YYYY/MM/DD")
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
        this.tarih1 = moment()
          .subtract(30, "days")
          .format("YYYY/MM/DD");
        this.tarih2 = moment(new Date()).format("YYYY/MM/DD");
        this.dataGetir();
      }
    }
  },
  mounted() {
    this.insertBody();
    emitter.on("KodSatisHareketleriGetir", function(componentKey, satirDatasi) {
      self.component = componentKey;
      self.seciliSatirDatasi = satirDatasi;
    });
  },
  created() {},
  methods: {
    async dataGetir() {
      if (this.tarih2 == "" || this.tarih2 == null) {
        notify("Tarih boş olamaz..!", "Error", 2000);
        return;
      }
      if (this.tarih1 == "" || this.tarih1 == null) {
        notify("Tarih boş olamaz..!", "Error", 2000);
        return;
      }
      this.seciliSatirDatasi = self.seciliSatirDatasi;

      // her zaman sf_sf_unit olarak gelmeyebilir __ oy üzden kontrol var
      if (this.seciliSatirDatasi.SF_SF_UNIT == undefined) {
        if (this.seciliSatirDatasi.IUNIT != undefined) {
          this.seciliSatirDatasi.SF_SF_UNIT = this.seciliSatirDatasi.IUNIT;
        }
      }

      this.dataSource = new DataSource({
        store: new ArrayStore({
          data: null,
          key: "ID"
        })
      });

      var kriterler1 = {
        metin1: this.seciliSatirDatasi.KOD,
        metin2: moment(this.tarih1).format("YYYY/MM/DD"),
        metin3: moment(this.tarih2).format("YYYY/MM/DD"),
        queryKey: "SatisHareketleriGetir"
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
 