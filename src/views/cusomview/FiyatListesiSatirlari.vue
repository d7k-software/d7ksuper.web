<template>
  <div class>
    <div class="vx-row" style="margin: 0">
      <div
        class="vx-col w-full lg:w-10/12"
        style="float: right !important"
      ></div>
      <div class="vx-col w-full lg:w-2/12" style="float: right !important">
        <vs-button
          style="margin-left: 5px; margin-top: 20px"
          color="success"
          class="w-full"
          icon-pack="feather"
          icon="icon-refresh-ccw"
          @click="Listele()"
          >Listele</vs-button
        >
      </div>
    </div>

    <div
      class="vx-row w-full"
      style="width: 100%; margin: 0px; margin-top: 15px !important"
    >
      <div class="vx-col w-full">
        <DxDataGrid
          :data-source="dataSource"
          :show-row-lines="true"
          :show-borders="true"
          :column-auto-width="true"
        >
          <DxPager
            :show-page-size-selector="true"
            :allowed-page-sizes="pageSizes"
            :show-info="true"
          />
          <DxExport :enabled="true" :allow-export-selected-data="true" />
          <DxPaging :enabled="true" />
          <DxHeaderFilter :visible="true" />
          <DxFilterRow :visible="true" />
          <DxFilterPanel :visible="true" />
          <DxEditing
            :allow-updating="false"
            :allow-adding="false"
            mode="cell"
            :allow-deleting="false"
            :use-icons="true"
          />
          <DxGroupPanel :visible="true" />
          <DxGrouping :auto-expand-all="false" />

          <DxColumn data-field="ID" caption="ID" :visible="false" />

          <DxColumn
            data-field="MUSTERIADI"
            caption="Müşteri Adı"
            :allow-editing="false"
          />
          <DxColumn
            width="180px"
            data-field="KOD"
            caption="Stok Kodu"
            alignment="left"
          />

          <DxColumn
            width="340px"
            data-field="AD"
            caption=" Stok Adı"
            :allow-editing="false"
          />
          <DxColumn
            width="150px"
            data-field="PREPRICE"
            caption="Eski Fiyat"
            alignment="left"
            data-type="number"
          />
          <DxColumn
            width="150px"
            data-field="PRICE"
            caption="Yeni Fiyat"
            alignment="left"
            data-type="number"
          />
          <DxColumn
            width="180px"
            data-field="PRICEUNIT"
            caption="Para Birimi"
            alignment="left"
          />
          <DxColumn
            width="120px"
            data-field="KRI_TARIH_1"
            caption="Baş. Tarih"
            alignment="left"
            data-type="datetime"
            format="yyyy/MM/dd"
          />
          <DxColumn
            width="120px"
            data-field="KRI_TARIH_2"
            caption="Bit. Tarihi"
            alignment="left"
            data-type="datetime"
            format="yyyy/MM/dd"
          />
          <DxColumn
            width="150px"
            data-field="DURUM"
            caption="DURUM"
            alignment="left"
            cell-template="durumStatus"
          />

          <template #durumStatus="{ data }">
            <div>
              <span
                v-if="data.data.DURUM == 0"
                class="flex items-center px-2 py-1 rounded"
              >
                <div class="h-3 w-3 rounded-full mr-2 bg-warning"></div>
                Onay Bekliyor
              </span>
              <span
                v-if="data.data.DURUM == 1"
                class="flex items-center px-2 py-1 rounded"
              >
                <div class="h-3 w-3 rounded-full mr-2 bg-success"></div>
                Onaylı
              </span>

              <span
                v-if="data.data.DURUM == 5"
                class="flex items-center px-2 py-1 rounded"
              >
                <div class="h-3 w-3 rounded-full mr-2 bg-danger"></div>
                İptal
              </span>
            </div>
          </template>
        </DxDataGrid>
      </div>
    </div>
  </div>
</template>

<script>
import {
  DxDataGrid,
  DxColumn,
  DxSummary,
  DxTotalItem,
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
  DxPaging,
  DxScrolling,
  DxEditing,
  DxFormat,
  DxLookup,
  DxToolbar,
  DxItem,
} from "devextreme-vue/data-grid";
import { FormWizard, TabContent } from "vue-form-wizard";
import "vue-form-wizard/dist/vue-form-wizard.min.css";
import { DxPopup } from "devextreme-vue/popup";
import { DxScrollView } from "devextreme-vue/scroll-view";
import DxButton from "devextreme-vue/button";
import DxCheckBox from "devextreme-vue/check-box";
import * as lang from "vuejs-datepicker/src/locale";
import "flatpickr/dist/flatpickr.css";
import DxDateBox from "devextreme-vue/date-box";
import DatePicker from "vue2-datepicker";
import "vue2-datepicker/index.css";
import DateBox from "devextreme/ui/date_box";
import notify from "devextreme/ui/notify";
import moment from "moment";
import GrupPopup from "../grupPopup.vue";
import DxList from "devextreme-vue/list";
import DataSource from "devextreme/data/data_source";
import ArrayStore from "devextreme/data/array_store";
import Field from "./customSelect/Field";
import Item from "./customSelect/Item";

import DxSelectBox from "devextreme-vue/select-box";
import DxTextArea from "devextreme-vue/text-area";
import DxTextBox from "devextreme-vue/text-box";
import { DxDropDownOptions } from "devextreme-vue/lookup";
import yaziciServisi from "../../yaziciServisi";
var emitter = require("tiny-emitter/instance");
import {
  DxValidator,
  DxRequiredRule,
  DxCompareRule,
  DxEmailRule,
  DxPatternRule,
  DxStringLengthRule,
  DxRangeRule,
  DxAsyncRule,
} from "devextreme-vue/validator";
import vSelect from "vue-select";

export default {
  props: ["url", "comp"],
  components: {
    DxList,
    DxCheckBox,
    DxPopup,
    GrupPopup,
    DxScrollView,
    DxDropDownOptions,
    vSelect,
    Field,
    Item,
    DxSelectBox,
    DxTextArea,
    DxTextBox,
    DxButton,
    FormWizard,
    TabContent,
    DxDataGrid,
    DxDateBox,
    DateBox,
    DxScrolling,
    DxColumn,
    DxSummary,
    DxTotalItem,
    DxExport,
    DxSelection,
    DxGroupPanel,
    DxGrouping,
    DxFilterRow,
    DxFormat,
    DxLoadPanel,
    DxMasterDetail,
    DxColumnFixing,
    DxStateStoring,
    DxHeaderFilter,
    DxFilterPanel,
    DxColumnChooser,
    DxPager,
    DxPaging,
    DatePicker,
    DxScrolling,
    DxEditing,
    DxLookup,
    DxToolbar,
    DxItem,
    DxValidator,
    DxRequiredRule,
    DxCompareRule,
    DxEmailRule,
    DxPatternRule,
    DxStringLengthRule,
    DxRangeRule,
    DxAsyncRule,
    moment,
  },
  data() {
    return {
      pageSizes: [50, 100, 200, 500],
      dataSource: new DataSource({
        store: new ArrayStore({
          data: null,
          key: "ID",
        }),
      }),
      kriterler1: {},
      musteriler: [],
      kriterler: {
        barkod: "",
        kodAdSource: {},
      },
      options: [],
      secilenMusteri: null,
    };
  },

  methods: {
    async Listele() {
      // SECİLEN MUSTERİ MODELİ SECİLMESSE HATA MESAJI VE GRİD YAPISINI TEMİZLEME İÇİN

      this.dataSource = new DataSource({
        store: new ArrayStore({
          data: null,
          key: "ID",
        }),
      });

      this.$vs.loading();

      this.kriterler1 = {
        queryKey: "MusterininFiyatListesiSatirlari",
      };

      await this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then(async (response) => {
          if (response.status == 200) {
            this.$vs.notify({
              color: "success",
              title: "Başarılı",
              text: "İşlem Başarılı",
            });
            // SATİRLARA BASMA İÇİN dataSource
            var satirlar = JSON.parse(response.data.data.dataJson);
            satirlar.forEach((or) => {
              this.dataSource
                .store()
                .insert(or)
                .then(() => this.dataSource.reload());
            });

            this.$vs.loading.close();
          }
        })
        .catch((error) => {
          this.$vs.loading.close();
          this.$vs.notify({
            title: "Hata",
            text: error.response.data.Message,
            color: "red",
            position: "top-center",
          });
        });
    },
    /* klavyeden select işlemi için metod */
    async getStatus() {
      this.statusler = [
        { KOD: "0", AD: "Onay Bekliyor" },
        { KOD: "1", AD: "Onaylı" },
        { KOD: "5", AD: "İptal" },
        { KOD: "9", AD: "Tümü" },
      ];
      this.krtstatus = this.krtstatus = this.statusler.filter(
        (s) => s.KOD == "9"
      )[0].KOD;
    },
    async getParaBirimleri() {
      if (this.parabirimleri == null) {
        this.kriterler1 = {
          metin1: "GECOUST",
          metin2: "*PUNIT",
          queryKey: "DinamikGrupDataGetir",
        };
        var response = await this.$http.post(
          "v1/Dynamic/GetQueryReplaceData",
          this.kriterler1
        );

        if (response !== null) {
          this.parabirimleri = JSON.parse(response.data.data.dataJson);
        }
      }
    },
  },
  created() {
    this.getParaBirimleri();
    this.getStatus();
  },
};
</script>


<style lang="scss">
@import "@/assets/scss/vuexy/pages/profile.scss";
</style>
