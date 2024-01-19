<template>
  <div class="hello">
    <div class="vx-row w-full">
      <div class="vx-col w-full lg:w-3/12" style="float: right">
        <vs-select autocomplete class="selectExample" label="Envanter Evrakları" v-model="sayimlar3.KOD"
          :options="Envanter" width="100%">
          <vs-select-item :key="index" :value="item.KOD"
            :text="item.KOD + ' - ' + ' ' + item.TARIH + ' - ' + ' ' + item.AD" v-for="(item, index) in Envanter" />
        </vs-select>
      </div>
      <div class="vx-col w-full lg:w-3/12">
        <vs-select autocomplete class="selectExample" label="Sayım Evraları" v-model="sayimlar2.KOD" :options="Sayim"
          width="100%">
          <vs-select-item :key="index" :value="item.KOD"
            :text="item.KOD + ' - ' + ' ' + item.TARIH + ' - ' + ' ' + item.AD" v-for="(item, index) in Sayim" />
        </vs-select>
      </div>
      <div class="vx-col w-full lg:w-1/12" style="float: right"></div>
      <div class="vx-col w-full lg:w-3/12" style="float: right; margin-top: 19px">
        <!-- <vs-button
          class="w-full"
          color="success"
          icon-pack="feather"
          icon="icon-settings"
          @click="selectedEdit()"
          >Seçilenlerin Stok Düzeltmesini Yap</vs-button
        > -->
      </div>
      <div class="vx-col w-full lg:w-2/12" style="float: right; margin-top: 19px">
        <vs-button class="w-full" icon-pack="feather" icon="icon-refresh-ccw" @click="listele()">Mukayese Et</vs-button>
      </div>
    </div>
    <div class="vx-row w-full" style="margin-top: 10px">
      <div class="vx-col w-full">
        <DxDataGrid :data-source="dataSource" height="650px" :word-wrap-enabled="true" :show-borders="true"
          :show-row-lines="true" :row-alternation-enabled="true" :allow-column-reordering="true"
          :allow-column-resizing="true" :column-auto-width="true" :remote-operations="false" column-resizing-mode="widget"
          :column-min-width="50" @selection-changed="onSelectionChanged">
          <DxPaging :enabled="true" />

          <DxPager :show-page-size-selector="true" :allowed-page-sizes="pageSizes" :show-info="true" />
          <DxColumnFixing :enabled="true" />
          <DxColumnChooser :enabled="true" />
          <DxGroupPanel :visible="true" />
          <DxHeaderFilter :visible="true" />
          <DxFilterRow :visible="true" />
          <DxFilterPanel :visible="true" />
          <DxGrouping :auto-expand-all="true" />
          <DxExport :enabled="true" :allow-export-selected-data="true" />
          <DxEditing :allow-updating="false" :allow-adding="false" :allow-deleting="false" />
          <DxSelection mode="multiple" :allowSelectAll="true" :width="40" />

          <DxColumn data-field="KOD" caption="Stok Kodu" :allow-editing="false" />

          <DxColumn data-field="KOD_STOK00_AD" caption="Stok Adı" :allow-editing="false" />
          <DxColumn data-field="KOD_STOK00_IUNIT" caption="Birim" :allow-editing="false" />
          <DxColumn data-field="LOTNUMBER" caption="Lot No" format="#,##0.000"  />
          <DxColumn data-field="SERINO" caption="Seri No"  />


          <DxColumn data-field="SF_MIKTAR_01" caption="Sayım Listesi Envanter Miktarı" format="#,##0.000"
            data-type="number" />
          <DxColumn data-field="SF_MIKTAR_11" caption="Sayılan Miktar" format="#,##0.000" data-type="number" />

          <DxColumn data-field="SF_FARK" caption="Fark" format="#,##0.000" data-type="number" />
        </DxDataGrid>
      </div>
    </div>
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
  DxGroupItem,
} from "devextreme-vue/data-grid";
import moment from "moment";
import notify from "devextreme/ui/notify";
import { BTabs, BTab } from "bootstrap-vue";
import DxButton from "devextreme-vue/button";
import DxCheckBox from "devextreme-vue/check-box";
import { DxItem } from "devextreme-vue/form";
import DataSource from "devextreme/data/data_source";
import ArrayStore from "devextreme/data/array_store";

import DxDateBox from "devextreme-vue/date-box";
import { DxPopup } from "devextreme-vue/popup";
import { DxScrollView } from "devextreme-vue/scroll-view";

import * as lang from "vuejs-datepicker/src/locale";
import Datepicker from "vuejs-datepicker";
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
    Datepicker,
  },
  data() {
    return {
      filterBuilderPopupPosition: {
        of: window,
        at: "top",
        my: "top",
        offset: { y: 10 },
      },
      pageSizes: [50, 100, 200, 500],
      dataSource: new DataSource({
        store: new ArrayStore({
          data: null,
          key: "ID",
        }),
      }),

      format: "dd/MM/yyyy",
      languages: lang,
      barcodeCode: "",
      sayimlar: [],
      selectedSayim: "",
      yetkiBilgisi: "yok",

      selectedRows: [],

      /* */
      sayimlar2: {
        KOD: "",
        AD: "",
        TARIH: "",
      },
      Sayim: null,
      sayimlar3: {
        KOD: "",
        AD: "",
        TARIH: "",
      },
      Envanter: null,
    };
  },
  mounted() {
    this.sayimlariGetir(null);
    this.envanterEvraklariGetir(null);
  },

  methods: {
    async listele() {
      if (this.sayimlar2.KOD == null || this.sayimlar2.KOD == "") {
        notify("Sayım Evrakları Boş Olamaz", "error", 2000);
        return;
      }

      if (this.sayimlar3.KOD == null || this.sayimlar3.KOD == "") {
        notify("Envanter Evrakları Boş Olamaz", "error", 2000);
        return;
      }

      this.$vs.loading();
      this.dataSource = new DataSource({
        store: new ArrayStore({
          data: null,
          key: "ID",
        }),
      });

      // /* */
      // var jsonmodel = {
      //   KOD1: this.sayimlar2.KOD,
      //   KOD2: this.sayimlar3.KOD,
      // };
      // var jsonconvert = JSON.stringify(jsonmodel);

      // var request = {
      //   FunctionName: "d7kRun",
      //   MacroName: "D7KSUP007",
      //   JsonParams: jsonconvert,
      //   MacroKey: "PeriyodikSayimMukayeseYap",
      // };

      // this.$vs.loading();
      // var response0 = await this.$http.post("Com/RunMacroWithAuth", request);
      // this.$vs.loading.close();

      // var veri_metni = response0.data.data;
      // var veri = JSON.parse(veri_metni); // "data" alanını alalım ve özel karakterleri düzelte
      // var dataMetni = veri.data.replace(/\#\#\#/g, '"').replace(/###/g, '""');




      this.kriterler1 = {
        metin1: this.sayimlar2.KOD,
        metin2: this.sayimlar3.KOD,
        queryKey: "PeriyodikSayimMukayeseHesapla",
      };
      var response = await this.$http.post(
        "v1/Dynamic/GetQueryReplaceData",
        this.kriterler1
      );

      if (response !== null) {
        var response = JSON.parse(response.data.data.dataJson);

        this.$vs.loading.close();
        response.forEach((or) => {
          this.dataSource
            .store()
            .insert(or)
            .then(() => this.dataSource.reload());
        });
      }



      if (response == null) {
        this.$vs.loading.close();
        this.$vs.dialog({
          color: "danger",
          title: "Hata",
          text: "Evrak İşlenirken Hata Oluştu.!",
          acceptText: "Kapat",
          accept: null,
        });
        return;
      }
      if (response.result == false) {
        this.$vs.loading.close();
        this.$vs.dialog({
          color: "danger",
          title: "Hata",
          text: response.message,
          acceptText: "Kapat",
          accept: null,
        });
      }
    },
    async onSelectionChanged(e) {
      this.selectedRows = e.selectedRowsData;
    },
    async sayimlariGetir(deger) {
      if (this.Sayim == null) {
        this.kriterler1 = {
          queryKey: "PeriyodikSayimMukayeseSayimEvraklari",
        };
        var response = await this.$http.post(
          "v1/Dynamic/GetQueryReplaceData",
          this.kriterler1
        );

        if (response !== null) {
          this.Sayim = JSON.parse(response.data.data.dataJson);
        }

        if (deger !== null) {
          this.sayimlar2.KOD = this.Sayim.filter((s) => s.KOD == deger)[0].KOD;
        }
      }
    },
    async envanterEvraklariGetir(deger) {
      if (this.Envanter == null) {
        this.kriterler1 = {
          queryKey: "PeriyodikSayimMukayeseEnvanterEvraklari",
        };
        var response = await this.$http.post(
          "v1/Dynamic/GetQueryReplaceData",
          this.kriterler1
        );

        if (response !== null) {
          this.Envanter = JSON.parse(response.data.data.dataJson);
        }

        if (deger !== null) {
          this.sayimlar3.KOD = this.Envanter.filter(
            (s) => s.KOD == deger
          )[0].KOD;
        }
      }
    },

    created() {
      this.sayimlariGetir(null);
      this.envanterEvraklariGetir(null);
    },
  },
};
</script> 
<style type="text/css">
.ColumnsAutomatic {
  background-color: #b9ceff;
}

.ColumnsColor {
  background-color: #f8f8ff;
}
</style>
