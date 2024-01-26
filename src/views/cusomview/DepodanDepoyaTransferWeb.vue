<template>
  <div>
    <div class="vx-row">
      <div class="vx-col w-full lg:w-2/12">
        <label>Veren Depolar</label>
        <vs-select autocomplete class="selectExample" v-model="verenDepo" width="100%">
          <vs-select-item
            :key="index"
            :value="item"
            :text="item.KOD + ' - ' + item.AD"
            v-for="(item, index) in verendepolar"
          />
        </vs-select>
      </div>
      <div class="vx-col w-full lg:w-2/12">
        <label>Alan Depolar</label>
        <vs-select autocomplete class="selectExample" v-model="alanDepo" width="100%">
          <vs-select-item
            :key="index"
            :value="item"
            :text="item.KOD + ' - ' + item.AD"
            v-for="(item, index) in alandepolar"
          />
        </vs-select>
      </div>
      <div class="vx-col w-full lg:w-2/12" style="float: right; margin-top: 19px">
        <vs-button
          class="w-full"
          color="success"
          @click="okutulanlarAc()"
        >OKUTULANLAR - {{rowCount}}</vs-button>
      </div>

      <div class="vx-col w-full lg:w-3/12" style="float: right; margin-top: 19px"></div>
      <div class="vx-col w-full lg:w-2/12">
        <label v-if="barkodOkumaAcik=='Evet'">Barkod Okutma ( Depo Seçimi Zorunlu )</label>
        <vs-input
          v-if="barkodOkumaAcik=='Evet'"
          placeholder="Barkod"
          v-model="barcodeCode"
          icon="menu"
          class="w-full"
          @input="listele('BARKOD')"
        />
      </div>

      <div class="vx-col w-full lg:w-1/12" style="float: right; margin-top: 19px">
        <vs-button
          class="w-full"
          @click="listele('TUMU')"
          :disabled="butonyetkiBilgisi=='yok'"
        >LİSTELE</vs-button>
      </div>
    </div>
    <div class="vx-row" style="margin-top: 10px">
      <div class="vx-col w-full">
        <DxDataGrid
          :data-source="dataSource"
          height="650px"
          :word-wrap-enabled="true"
          :show-borders="true"
          :show-row-lines="true"
          :row-alternation-enabled="false"
          :allow-column-reordering="true"
          :allow-column-resizing="true"
          :column-auto-width="true"
          :remote-operations="false"
          column-resizing-mode="widget"
          :column-min-width="50"
          @row-updated="fazlaGonderme"
          @selection-changed="onSelectionChanged"
        >
          <DxSelection mode="multiple" :allowSelectAll="true" :width="40" />
          <DxPaging :enabled="true" />

          <DxPager
            :show-page-size-selector="true"
            :allowed-page-sizes="pageSizes"
            :show-info="true"
          />
          <DxColumnFixing :enabled="true" />
          <DxColumnChooser :enabled="true" />
          <DxGroupPanel :visible="true" />
          <DxHeaderFilter :visible="true" />
          <DxFilterRow :visible="true" />
          <DxFilterPanel :visible="true" />
          <DxGrouping :auto-expand-all="true" />
          <DxExport :enabled="true" :allow-export-selected-data="true" />
          <DxEditing
            :allow-updating="true"
            :allow-adding="false"
            :allow-deleting="false"
            :allow-editing="true"
            mode="cell"
          />
          <DxColumn data-field="KOD" caption="Stok Kod" :allow-editing="false" />
          <DxColumn data-field="AD" caption="Stok Ad" :allow-editing="false" />
          <DxColumn data-field="SERINO" caption="Seri No" :allow-editing="false" />

          <DxColumn data-field="LOTNUMBER" caption="Lot No" :allow-editing="false" />

          <DxColumn
            data-field="SF_MIKTAR"
            caption="Stok Miktar"
            format="#,##0.###"
            data-type="number"
            :allow-editing="false"
            :visible="false"
          />

          <DxColumn
            data-field="NW_MIKTAR"
            caption="Stok Miktarı"
            format="#,##0.###"
            data-type="number"
            :allow-editing="true"
            cssClass="ColumnsAutomatic"
          />

          <DxColumn data-field="SF_UNIT" caption="Birim" :allow-editing="false" />
        </DxDataGrid>
      </div>
    </div>
    <vs-popup
      class="holamundo"
      title="Depodan Depoya Gönderilecekler"
      height="auto"
      :active.sync="popupDetail"
    >
      <div class="vx-row">
        <div class="vx-col w-full lg:w-6/12">
          <label>Veren Depo - {{verenDepo.KOD}}</label>
          <vs-input v-model="verenDepo.AD" disabled class="w-full" style="color:red" />
        </div>

        <div class="vx-col w-full lg:w-6/12">
          <label>Alan Depo - {{alanDepo.KOD}}</label>
          <vs-input v-model="alanDepo.AD" disabled class="w-full" style="color:red" />
        </div>
      </div>

      <div class="vx-row" style="margin-top:10px">
        <div class="vx-col w-full">
          <DxDataGrid
            :data-source="sendSource"
            height="600px"
            :word-wrap-enabled="true"
            :show-borders="true"
            :show-row-lines="true"
            :row-alternation-enabled="false"
            :allow-column-reordering="true"
            :allow-column-resizing="true"
            :column-auto-width="true"
            :remote-operations="false"
            :column-min-width="50"
          >
            <DxPaging :enabled="false" />

            <DxPager
              :show-page-size-selector="false"
              :allowed-page-sizes="pageSizes"
              :show-info="true"
            />
            <DxColumnFixing :enabled="false" />
            <DxColumnChooser :enabled="false" />
            <DxGroupPanel :visible="false" />
            <DxHeaderFilter :visible="false" />
            <DxFilterRow :visible="false" />
            <DxFilterPanel :visible="false" />
            <DxGrouping :auto-expand-all="false" />
            <DxExport :enabled="true" :allow-export-selected-data="true" />
            <DxEditing
              :allow-updating="false"
              :allow-adding="false"
              :allow-deleting="false"
              :allow-editing="false"
            />
            <DxColumn :width="90" data-field="KOD" caption="Stok Kod" :allow-editing="false" />
            <DxColumn data-field="AD" caption="Stok Ad" :allow-editing="false" />
            <DxColumn :width="135" data-field="SERINO" caption="Seri No" :allow-editing="false" />
            <DxColumn :width="130" data-field="LOTNUMBER" caption="Lot No" :allow-editing="false" />
            <DxColumn
              :width="125"
              data-field="NW_MIKTAR"
              caption="Stok Miktarı"
              format="#,##0.###"
              data-type="number"
              :allow-editing="false"
              cssClass="ColumnsAutomatic"
            />
            <DxColumn :width="70" data-field="SF_UNIT" caption="Birim" :allow-editing="false" />
          </DxDataGrid>
        </div>
      </div>
      <div class="vx-row" style="margin-top:10px">
        <div class="vx-col w-full lg:w-10/12"></div>
        <div class="vx-col w-full lg:w-2/12">
          <vs-button class="w-full" color="success" @click="sendData()">GÖNDER</vs-button>
        </div>
      </div>
    </vs-popup>
  </div>
</template>
<script>
import {
  DxDataGrid,
  DxColumn,
  DxExport,
  DxSelection,
  DxGroupPanel,
  DxGrouping,
  DxFilterRow,
  DxLoadPanel,
  DxMasterDetail,
  DxColumnFixing,
  DxStateStoring,
  DxHeaderFilter,
  DxFilterPanel,
  DxColumnChooser,
  DxPager,
  DxEditing,
  DxLookup,
  DxForm,
  DxPaging,
  DxSearchPanel,
  DxFilterBuilderPopup,
  DxScrolling,
  DxRequiredRule,
  DxEmailRule,
  DxPatternRule,
  DxAsyncRule,
  DxTotalItem,
  DxSummary,
  DxGroupItem
} from "devextreme-vue/data-grid";
import moment from "moment";
import notify from "devextreme/ui/notify";
import { BTabs, BTab } from "bootstrap-vue";
import DxButton from "devextreme-vue/button";
import DxCheckBox from "devextreme-vue/check-box";
import { DxItem } from "devextreme-vue/form";
import DataSource from "devextreme/data/data_source";
import ArrayStore from "devextreme/data/array_store";
import DatePicker from "vue2-datepicker";
import DxDateBox from "devextreme-vue/date-box";
import { DxPopup } from "devextreme-vue/popup";
import { DxScrollView } from "devextreme-vue/scroll-view";
import * as lang from "vuejs-datepicker/src/locale";

import etiketServisi from "../../etiketServisi.js";
var emitter = require("tiny-emitter/instance");
export default {
  components: {
    DxGroupItem,
    BTabs,
    BTab,
    DxDataGrid,
    DxColumn,
    DxExport,
    DxSelection,
    DxGroupPanel,
    DxGrouping,
    DxFilterRow,
    DxLoadPanel,
    DxMasterDetail,
    DxColumnFixing,
    DxStateStoring,
    DxHeaderFilter,
    DxFilterPanel,
    DxColumnChooser,
    DxPager,
    DxEditing,
    DxPopup,
    DxLookup,
    DxForm,
    DxPaging,
    DxSearchPanel,
    DxFilterBuilderPopup,
    DxScrolling,
    DxRequiredRule,
    DxEmailRule,
    DxPatternRule,
    DxAsyncRule,
    ArrayStore,
    DataSource,
    DxItem,
    DxButton,
    notify,
    moment,
    DxCheckBox,
    DxScrollView,
    DxDateBox,
    DxSummary,
    DxTotalItem,
    DatePicker
  },
  data() {
    return {
      filterBuilderPopupPosition: {
        of: window,
        at: "top",
        my: "top",
        offset: { y: 10 }
      },
      pageSizes: [50, 100, 200, 500],
      dataSource: new DataSource({
        store: new ArrayStore({
          data: null,
          key: "ID"
        })
      }),
      sendSource: new DataSource({
        store: new ArrayStore({
          data: null,
          key: "ID"
        })
      }),
      popupDetail: false,
      languages: lang,
      barcodeCode: "",
      alandepolar: [],
      verendepolar: [],
      alanDepo: "",
      verenDepo: "",
      selectedRows: [],
      rowCount: 0,
      butonyetkiBilgisi: "yok",
      barkodOkumaAcik: "Evet",
      yazdirYetkisiAcik: "Evet"
    };
  },
  created() {
    this.alandepolariGetir();
    this.verendepolariGetir();
    this.butonbasmaYetkisi();
    this.barkodOkumaYetkisi();
    this.YazdirYetkisi();
    etiketServisi.evrakSec(
      "",
      "GetStok26E",
      "GetStok26WebT",
      "",
      "GetStok26T",
      "pasif",
      ""
    );
  },

  methods: {
    async okutulanlarAc() {
      if (this.alanDepo == "" || this.alanDepo == null) {
        notify("Alan Depo Seçimi Boş Olamaz..", "error", 1000);
        return;
      } else {
        if (this.rowCount > 0) {
          var satirlar = this.sendSource.store()._array;
          var tumu = this.dataSource.store()._array;
          for (var i = 0; i < satirlar.length; i++) {
            for (var a = 0; a < tumu.length; a++) {
              if (
                tumu[a].SIRANO == satirlar[i].SIRANO &&
                tumu[a].ID == satirlar[i].ID
              ) {
                satirlar[i].NW_MIKTAR = tumu[a].NW_MIKTAR;
              }
            }
          }
          this.sendSource.reload();
          this.popupDetail = true;
        } else {
          notify("Okutulan Ürün Mevcut Değil..", "error", 2000);
          return;
        }
      }
    },
    // burada sepet mantıgı kullanıcam
    async onSelectionChanged(e) {
      this.selectedRows = e.selectedRowsData;
      this.rowCount = this.selectedRows.length;
      this.sendSource = new DataSource({
        store: new ArrayStore({
          data: null,
          key: "ID"
        })
      });
      this.selectedRows.forEach(or => {
        this.sendSource
          .store()
          .insert(or)
          .then(() => this.sendSource.reload());
      });
    },
    async fazlaGonderme(e) {
      var satir = e.data;

      if (satir.SF_MIKTAR < satir.NW_MIKTAR) {
        notify(
          "Stok Miktarından Büyük Olamaz, Yetersiz Stok Miktarı",
          "error",
          2000
        );
        satir.NW_MIKTAR = satir.SF_MIKTAR;
        return;
      }
    },
    async sendData() {
      if (this.alanDepo == "" || this.alanDepo == null) {
        notify("Alan Depo Seçimi Boş Olamaz..", "error", 1000);
        return;
      }
      if (this.verenDepo == "" || this.verenDepo == null) {
        notify("Veren Depo Seçimi Boş Olamaz..", "error", 1000);
        return;
      }

      var jsonmodel = {
        ITEMS: this.sendSource.store()._array,
        AMBCODE: this.verenDepo.KOD,
        TARGETAMBCODE: this.alanDepo.KOD
      };

      this.$vs.loading();
      try {
        var request = {
          FunctionName: "d7kRun",
          MacroName: "D7KSUP007",
          JsonParams: JSON.stringify(jsonmodel),
          MacroKey: "DepoTransferFisiWebOlustur"
        };

        await this.$http
          .post("Com/RunMacroWithAuth", request)
          .then(async response => {
            if (response.data.succeeded == false) {
              this.$vs.dialog({
                color: "danger",
                title: "Hata",
                text: response.data.message,
                acceptText: "Kapat",
                accept: null
              });
              this.$vs.loading.close();
              return;
            }
            var cevap = JSON.parse(response.data.data);
            this.popupDetail = false;
            await this.listele("TUMU");
            this.$vs.loading.close();
            if (this.yazdirYetkisiAcik == "Evet") {
              this.$vs.dialog({
                color: "success",
                title: "Başarılı..",
                text:
                  "Oluşturulan Evrak No:" +
                  cevap.data +
                  " Oluşturulan Evrakı Yazdırmak İstermisiniz ?",
                acceptText: "Yazdır",
                accept: async () => {
                  this.evrakManuel(cevap.data);
                }
              });
            } else if (this.yazdirYetkisiAcik == "Hayır") {
              this.$vs.notify({
                title: "Başarılı",
                text: "Oluşturulan Evrak No: " + cevap.data,
                color: "success",
                position: "top-center"
              });
            }
          });
      } catch {
        this.$vs.loading.close();
        this.$vs.dialog({
          color: "danger",
          title: "Hata",
          text: "bir sorun oluştu lütfen tekrar deneyin.!",
          acceptText: "Kapat",
          accept: null
        });
      }
    },
    async evrakManuel(evrakNo) {
      etiketServisi.evrakSec(
        evrakNo,
        "GetStok26E",
        "GetStok26WebT",
        "",
        "GetStok26T",
        "pasif",
        ""
      );
      emitter.emit("EvrakGoruntuleAc", evrakNo.trim());
    },
    closePopup() {
      this.popupDetail = false;
    },
    async listele(tip) {
      var seriNo = "";
      var seriNo = this.barcodeCode;
      this.barcodeCode = "";

      if (this.verenDepo == null || this.verenDepo == "") {
        notify("Veren Depo Seçimi Boş Olamaz", "error", 1000);
        return;
      }
      this.$vs.loading();
      this.dataSource = new DataSource({
        store: new ArrayStore({
          data: null,
          key: "ID"
        })
      });

      this.kriterler1 = {
        metin1: this.verenDepo.KOD,
        metin2: seriNo,
        metin3: tip,
        queryKey: "DepodanDepoyaTransferWebStokGetir"
      };
      await this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then(response => {
          this.$vs.loading.close();
          if (response.status == 200) {
            this.$vs.notify({
              title: "Başarılı",
              text: "İşlem Başarılı.",
              color: "success",
              position: "top-center"
            });
            var satirlar = JSON.parse(response.data.data.dataJson);
            satirlar.forEach(or => {
              this.dataSource
                .store()
                .insert(or)
                .then(() => this.dataSource.reload());
            });
          }
        })
        .catch(error => {
          this.$vs.loading.close();
          this.$vs.notify({
            title: "Hata",
            text: error.response.data.Message,
            color: "red",
            position: "top-center"
          });
        });
    },
    async alandepolariGetir() {
      this.kriterler1 = {
        queryKey: "DepodanDepoyaTransferWebAlanDepoGetir"
      };
      var response = await this.$http.post(
        "v1/Dynamic/GetQueryReplaceData",
        this.kriterler1
      );
      this.alandepolar = JSON.parse(response.data.data.dataJson);
    },
    async verendepolariGetir() {
      this.kriterler1 = {
        queryKey: "DepodanDepoyaTransferWebVerenDepoGetir"
      };
      var response = await this.$http.post(
        "v1/Dynamic/GetQueryReplaceData",
        this.kriterler1
      );

      this.verendepolar = JSON.parse(response.data.data.dataJson);
    },
    async butonbasmaYetkisi() {
      var userData = JSON.parse(localStorage.getItem("UserData"));
      var customerIdCode = userData.companies[0].customerId;
      this.$http
        .get("v1/User/GetComponentSettings?Id=" + customerIdCode)
        .then(cevapYetkisi => {
          var yetkiKontrol = cevapYetkisi.data.data;

          yetkiKontrol.forEach(or => {
            if (or.key == "DepodanDepoyaListelemeYapabilirmi") {
              if (or.value.includes(userData.email)) {
                this.butonyetkiBilgisi = "var";
              }
              if (or.value == userData.email) {
                this.butonyetkiBilgisi = "var";
              }
            } else {
              //Müşteri Ayarlarında Yoksa Buton hep Aktif Olsun Eğer varsa sadece Mailleri girilen Kişilere Gözüksün
              this.butonyetkiBilgisi = "var";
            }
          });
        });

      return;
    },
    async barkodOkumaYetkisi() {
      var userData = JSON.parse(localStorage.getItem("UserData"));
      var customerIdCode = userData.companies[0].customerId;
      this.$http
        .get("v1/User/GetComponentSettings?Id=" + customerIdCode)
        .then(cevapYetkisi => {
          var yetkiKontrol = cevapYetkisi.data.data;

          for (var i = 0; i < yetkiKontrol.length; i++) {
            if (yetkiKontrol[i].key == "BarkodOkumaEkrandaGorunmesin") {
              if (yetkiKontrol[i].value == "Evet") {
                this.barkodOkumaAcik = "Hayir";
              }
            }
          }
        });

      return;
    },
    async YazdirYetkisi() {
      var userData = JSON.parse(localStorage.getItem("UserData"));
      var customerIdCode = userData.companies[0].customerId;
      this.$http
        .get("v1/User/GetComponentSettings?Id=" + customerIdCode)
        .then(cevapYetkisi => {
          var yetkiKontrol = cevapYetkisi.data.data;

          for (var i = 0; i < yetkiKontrol.length; i++) {
            if (yetkiKontrol[i].key == "YazdırmaSorusuAcilsinMi") {
              if (yetkiKontrol[i].value == "Hayır") {
                this.yazdirYetkisiAcik = "Hayır";
              }
            } else {
              this.yazdirYetkisiAcik = "Evet";
            }
          }
        });

      return;
    }
  }
};
</script> 
<style type="text/css">
.ColumnsAutomatic {
  background-color: #c8fbff;
}
</style>
