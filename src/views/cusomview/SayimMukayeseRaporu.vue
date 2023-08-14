<template>
  <div class="hello">
    <div class="vx-row w-full">
      <div class="vx-col w-full lg:w-4/12" style="float: right"></div>
      <div class="vx-col w-full lg:w-4/12" style="float: right">
        <span>Hangi Tarihteki Stokla Karşılaştırma yapmak istiyorsanız Seçiniz</span>
        <datepicker
          style="margin-bottom: 20px"
          v-model="workDate"
          :language="languages.tr"
          :format="format"
          monday-first
        ></datepicker>
      </div>
      <div class="vx-col w-full lg:w-3/12">
        <vs-select
          autocomplete
          class="selectExample"
          label="Sayım"
          v-model="selectedSayim"
          width="100%"
        >
          <vs-select-item
            :key="index"
            :value="item.Id"
            :text="item.Id.trim() + ' - ' + item.Ad.trim()"
            v-for="(item, index) in sayimlar"
          />
        </vs-select>
      </div>
      <div class="vx-col w-full lg:w-1/12" style="float: right; margin-top: 19px">
        <vs-button class="w-full" @click="listele()">LİSTELE</vs-button>
      </div>
    </div>
    <div class="vx-row w-full" style="margin-top: 10px">
      <div class="vx-col w-full">
        <DxDataGrid
          :data-source="dataSource"
          height="650px"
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
          <DxEditing :allow-updating="false" :allow-adding="false" :allow-deleting="false" />

          <DxColumn data-field="AMBCODE" caption="Depo Kod" :allow-editing="false" />

          <DxColumn data-field="AD" caption="Stok Ad" :allow-editing="false" />
          <DxColumn data-field="KOD" caption="Stok Kod" :allow-editing="false" />
          <DxColumn
            data-field="STOK_MIKTAR"
            caption="Stok Miktar"
            format="#,##0.000"
            data-type="number"
          />
          <DxColumn
            data-field="SAYIM_MIKTAR"
            caption="Sayım Miktar"
            format="#,##0.000"
            data-type="number"
          />
          <DxColumn data-field="FARK" caption="Fark" format="#,##0.000" data-type="number" />

          <DxColumn data-field="GIRIS" caption="Giriş" format="#,##0.000" data-type="number" />
          <DxColumn data-field="CIKIS" caption="Çıkış" format="#,##0.000" data-type="number" />

          <DxColumn data-field="BIRIM" caption="Birim" :allow-editing="false" />
          <DxColumn
            data-field="BIRIM_FIYAT"
            caption="Birim Fİyat"
            format="#,##0.000"
            data-type="number"
          />
          <DxColumn
            data-field="TOPLAM_TUTAR"
            caption="Toplam Tutar"
            format="#,##0.000"
            data-type="number"
          />

          <DxColumn data-field="AKSIYON" caption="Aksiyon" :allow-editing="false" />
        </DxDataGrid>
      </div>
    </div>
    <vs-popup class="holamundo" title="Uyarı" height="auto" :active.sync="popupUpdate">
      <div class="text" style="margin: 5% !important">
        <p style="text-align: center !important">
          <b>Tarih Güncelleme Yapmak İstediğinize Emin Misiniz?</b>
        </p>
      </div>

      <div class="vx-row" style="margin: 5% !important">
        <div class="vx-col sm:w-1/2 w-full">
          <vs-button color="success" type="border" class="w-full">Evet</vs-button>
        </div>
        <div class="vx-col sm:w-1/2 w-full">
          <vs-button class="w-full" color="danger" type="border" @click="closePopup()">Hayır</vs-button>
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
    Datepicker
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
      workDate: "",
      format: "dd/MM/yyyy",
      languages: lang,
      barcodeCode: "",
      sayimlar: [],
      selectedSayim: "",
      yetkiBilgisi: "yok",
      popupUpdate: false,
      selectedRow: []
    };
  },
  mounted() {
    this.sayimlariGetir();
  },

  methods: {
    async listele() {
      if (this.workDate == null || this.workDate == "") {
        notify(
          "Hangi Tarihteki Stokla Karşılaştırma yapmak istiyorsanız Seçiniz !",
          "error",
          2000
        );
        return;
      }
      if (this.selectedSayim == null || this.selectedSayim == "") {
        notify("Sayım Boş Olamaz", "error", 2000);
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
        metin1: this.selectedSayim,
        metin2: moment(this.workDate).format("YYYY/MM/DD"),
        queryKey: "SayimListesiMukayeseRaporu"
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
    async sayimlariGetir() {
      this.kriterler1 = {
        queryKey: "Saym11SayimListesi"
      };
      var response = await this.$http.post(
        "v1/Dynamic/GetQueryReplaceData",
        this.kriterler1
      );
      this.sayimlar = JSON.parse(response.data.data.dataJson);
    },
    closePupop() {
      this.popupUpdate = true;
    }
  }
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
