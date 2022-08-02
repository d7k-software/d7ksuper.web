<template>
  <div class="">
    <!-- butonlar grup -->
    <div class="vx-row" style="margin: 0">
      <div
        class="vx-col w-full"
        style="
          height: %100px;
          padding-left: 3px;
          padding-right: 3px;
          float: right !important;
        "
      >
        <vs-button
          color="success"
          icon="icon-print"
          icon-pack="feather"
          class="lg:w-2/12 sm:w-2/12 md:w-2/12"
          style="height: %100px; float: right !important"
          @click="listele"
        >
          Listele</vs-button
        >
      </div>
    </div>

    <!-- <vs-divider /> -->
    <div
      class="vx-row w-full"
      style="width: 100%; margin: 0px; padding-bottom: 10px; padding-top: 10px"
    >
      <DxDataGrid
        :data-source="dataSource"
        width="100%"
        :word-wrap-enabled="false"
        :columns="columns"
        :show-borders="true"
        :show-row-lines="true"
        :show-column-lines="true"
        :row-alternation-enabled="true"
        :allow-column-reordering="true"
        :allow-column-resizing="true"
        :column-auto-width="true"
        :remote-operations="false"
        column-resizing-mode="widget"
        :column-min-width="50"
        key-expr="id"
      >
        <DxPager
          :show-page-size-selector="true"
          allowed-page-sizes="0"
          :show-info="true"
        />
        <DxSummary>
          <DxTotalItem
            column="createDate"
            summary-type="sum"
            value-format="#00.00.00"
          />
        </DxSummary>
        <DxColumnFixing :enabled="true" />
        <DxColumnChooser :enabled="true" />
        <DxGroupPanel :visible="true" />
        <DxHeaderFilter :visible="true" />
        <DxFilterRow :visible="true" />
        <DxFilterPanel :visible="true" />
        <DxGrouping :auto-expand-all="true" />
        <DxExport :enabled="true" :allow-export-selected-data="true" />

        <template #erpAktarildiMiTemplate="{ data }">
          <div class="flex flex-wrap">
            <vs-chip
              transparent
              color="success"
              v-if="data.data.ErpAktarildimi"
            >
              Aktarıldı
            </vs-chip>
            <vs-chip
              transparent
              color="danger"
              v-if="!data.data.ErpAktarildimi"
            >
              Aktarılmadı
            </vs-chip>
          </div>
        </template>

        <template #magazaeditTemplate="{ data }">
          <div class="flex flex-wrap">
            <vs-button
              v-if="!data.data.ErpAktarildimi"
              color="warning"
              style="
                padding: 0.15rem 2rem !important;
                padding-left: 0px !important;
                width: 40px;
              "
              @click="magazaGecmisSiparisSec(data)"
            >
              <vs-avatar
                style="height: 100%"
                icon-pack="feather"
                icon="icon-edit"
              />
            </vs-button>
            <vs-button
              color="success"
              style="
                padding: 0.15rem 2rem !important;
                margin-left: 10px;
                padding-left: 0px !important;
                width: 40px;
              "
              @click="siparisdetay(data)"
            >
              <vs-avatar
                style="height: 100%"
                icon-pack="feather"
                icon="icon-eye"
              />
            </vs-button>
            <vs-button
              color="danger"
              style="
                padding: 0.15rem 2rem !important;
                margin-left: 10px;
                padding-left: 0px !important;
                width: 40px;
              "
              v-if="!data.data.ErpAktarildimi"
              @click="magazaGecmisSiparisSil(data)"
            >
              <vs-avatar
                style="height: 100%"
                icon-pack="feather"
                icon="icon-trash-2"
              />
            </vs-button>
          </div>
        </template>
      </DxDataGrid>
    </div>
    <vs-popup
      class="holamundo"
      :title="this.siparisTitle"
      :active.sync="siparisDetayPopup"
    >
      <div class="vx-row w-full" style="width: 100%; margin: 0px">
        <DxDataGrid
          id="gridContainer"
          :data-source="siparisData"
          :show-borders="true"
          :remote-operations="false"
          :column-min-width="100"
          :show-row-lines="true"
          :word-wrap-enabled="true"
        >
          <DxEditing :allow-adding="false" mode="cell" :use-icons="true" />

          <DxPager
            :show-page-size-selector="true"
            allowed-page-sizes="20"
            :show-info="true"
          />
          <DxHeaderFilter :visible="true" />
          <DxFilterRow :visible="true" />
          <DxFilterPanel :visible="true" />
          <DxColumn data-field="ID" caption="ID" :visible="false" />

          <DxColumn
            data-field="AD"
            caption="ÜRÜN ADI"
            :allow-editing="false"
            :visible="true"
            width="280px"
          />
          <DxColumn
            data-field="KOD"
            caption="ÜRÜN KODU"
            :allow-editing="false"
            :visible="true"
          />
          <DxColumn
            data-field="TL_TUTAR"
            caption="TL_TUTAR"
            dataType="number"
            alignment="right"
            format="#,##0.###"
            :allow-editing="false"
            :visible="true"
          />
          <DxColumn
            dataField="NET_TUTAR"
            caption="NET TUTAR"
            dataType="number"
            alignment="right"
            format="#,##0.###"
          />
          <DxColumn
            dataField="ISKONTO"
            caption="İSKONTO"
            dataType="number"
            alignment="right"
            format="#,##0.###"
          />
          <DxSummary>
            <DxTotalItem column="AD" summary-type="count" />

            <DxTotalItem
              column="TL_TUTAR"
              summary-type="sum"
              value-format="0,###"
            />
            <DxTotalItem
              column="NET_TUTAR"
              summary-type="sum"
              value-format="0,###"
            />
            <DxTotalItem
              column="ISKONTO"
              summary-type="sum"
              value-format="0,###"
            />
          </DxSummary>
        </DxDataGrid>
      </div>
    </vs-popup>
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
import { exportDataGrid } from "devextreme/excel_exporter";
import ExcelJS from "exceljs";
import saveAs from "file-saver";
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

import axios from "axios";

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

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
  },
  data() {
    return {
      dataSource: new DataSource({
        store: new ArrayStore({
          data: null,
          key: "ID",
        }),
      }),

      checkBoxesMode: "always",
      columns: [
        { dataField: "MusteriAD", caption: "Müşteri Adı" },
        {
          dataField: "TL_TUTAR",
          caption: "TL Tutar",
          dataType: "number",
          alignment: "right",
          format: "₺ #,##0.###",
        },
        {
          dataField: "ISKONTO",
          caption: "İskonto",
          dataType: "number",
          alignment: "right",
          format: "#,##0.###",
        },
        {
          dataField: "NET_TUTAR",
          caption: "Net Tutar",
          dataType: "number",
          alignment: "right",
          format: "#,##0.###",
        },
        {
          dataField: "ErpAktarildimi",
          dataType: "string",
          caption: "ERP Aktarımı",

          cellTemplate: "erpAktarildiMiTemplate",
        },
        {
          dataField: "OLUSTURAN",
          dataType: "string",
          caption: "Oluşturan",
        },
        {
          dataField: "SubItems[0].CreateDate",
          caption: "Oluşturma Tarihi",
          dataType: "date",
          format: "dd/MM/yyyy",
        },
        {
          dataField: "ACTION_MAGAZA",
          dataType: "string",
          width: 160,
          caption: "İşlem",
          visible: true,
          fixed: true,
          fixedPosition: "right",
          cellTemplate: "magazaeditTemplate",
        },
      ],
      siparisDetayPopup: false,
      siparisData: null,
      siparisTitle: null,
      bugun: {
        year: new Date().getFullYear(),
        month: new Date().getMonth(),
        day: new Date().getDay(),
      },
    };
  },

  methods: {
    created() {},
    async siparisdetay(data) {
      this.siparisDetayPopup = true;
      this.siparisTitle = "Müşteri Bilgisi" + " - " + data.data.MusteriAD;

      this.siparisData = data.data.SubItems;

      //console.log(data.data.MusteriAD);

      //console.log(this.tumSiparislerGelen);
      // Sorgudan Data Geldi
    },
    async magazaGecmisSiparisSec(data) {
      //foreach içinde eğer async bozulursa kullanım şeklini buradaki gibi kullan
      for (const or of data.data.SubItems) {
        or.STOKMIKTAR = 0;

        var fokod = "";
        if (or.FOKOD == null || or.FOKOD == undefined) {
          fokod = "";
        } else {
          fokod = or.FOKOD;
        }

        var k1 = {
          metin1: or.KOD,
          metin2: fokod,
          queryKey: "MagazaSatirStokGetir",
        };
        var response = await this.$http.post(
          "v1/Dynamic/GetQueryReplaceData",
          k1
        );
        var stokMiktarlari = JSON.parse(response.data.data.dataJson);
        or.STOKMIKTAR = stokMiktarlari[0].SF_MIKTAR;
        // console.log(stokMiktarlari[0].SF_MIKTAR);
        //console.log(or.STOKMIKTAR);
      }
      // console.log(data.data.SubItems);

      emitter.emit("SayfaDegis", 0);

      emitter.emit("MagazaGecmisSiparisYukle", data.data.SubItems);
    },
    async magazaGecmisSiparisSil(data) {
      this.$vs.loading();
      var sipKod = data.data.SiparisKod;
      try {
        var response = await this.$http.get(
          "v2/Magaza/SiparisleriSil?siparisKodu=" + sipKod
        );
      } catch {}
      await this.MagazaSiparisListele();
      this.$vs.loading.close();
    },
    async listele() {
      this.$vs.loading();
      //console.log(this.dataSource.store()._array.length);

      if (this.dataSource.store()._array.length != 0) {
        this.dataSource = new DataSource({
          store: new ArrayStore({
            data: null,
            key: "ID",
          }),
        });
      }

      var response = await this.$http.get("v2/Magaza/SiparisleriGetir");

      var degerT = JSON.parse(response.data.data.dataJson);

      //console.log(degerT);
      degerT.forEach((or) => {
        this.dataSource
          .store()
          .insert(or)
          .then(() => this.dataSource.reload());
      });
      this.$vs.loading.close();
    },

    formatDate(newDate) {
      return moment(newDate).format("YYYY/MM/DD");
    },
  },
};
</script>
<style lang="scss">
@import "@/assets/scss/vuexy/pages/profile.scss";
</style>
<style>
.holamundo {
  width: 100%;
}
.con-vs-popup .vs-popup {
  width: 1000px;
}
</style>
 

