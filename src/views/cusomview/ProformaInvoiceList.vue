<template>
  <div class>
    <!-- butonlar grup -->
    <div class="vx-row">
      <div class="vx-col w-full lg:w-10/12"></div>
      <div class="vx-col w-full lg:w-2/12">
        <vs-button
          color="success"
          icon="icon-print"
          icon-pack="feather"
          class="w-full"
          @click="listele"
          >Listele
        </vs-button>
      </div>
    </div>

    <!-- <vs-divider /> -->
    <div class="vx-row mt-2">
      <div class="vx-col w-full">
        <DxDataGrid
          :data-source="dataSource"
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

          <template #writerowcell="{ data }">
            <div class="row">
              <div class="vx-col w-full lg:w-1/12"></div>
              <div class="vx-col w-full lg:w-5/12">
                <vs-button
                  style="
                    padding: 0.15rem 2rem !important;
                    padding-left: 0px !important;
                    background-color: #6c7b8b !important;
                    width: 40px;
                  "
                  @click="yazdirClick(data)"
                >
                  <vx-tooltip
                    text="Yazdır"
                    style="text-align: center; margin: auto"
                  >
                    <vs-avatar
                      style="height: 100%"
                      icon-pack="feather"
                      icon="icon-printer"
                    />
                  </vx-tooltip>
                </vs-button>
              </div>
              <div class="vx-col w-full lg:w-5/12">
                <vs-button
                  color="warning"
                  style="
                    padding: 0.15rem 2rem !important;
                    padding-left: 0px !important;
                    width: 40px;
                    margin-left: 3px;
                  "
                  @click="inceleClick(data)"
                >
                  <vx-tooltip
                    text="Oyuncak Stokları"
                    style="text-align: center; margin: auto"
                  >
                    <vs-avatar
                      style="height: 100%"
                      icon-pack="feather"
                      icon="icon-settings"
                    />
                  </vx-tooltip>
                </vs-button>
              </div>
            </div>
          </template>
        </DxDataGrid>
      </div>
    </div>
    <!-- incel popup area -->
    <vs-popup
      fullscreen
      class="holamundo"
      title="Oyuncak Stokları Ekranı"
      :active.sync="incelePopupAdd"
      height="auto"
      style="w-full; z-index: 9 !important"
    >
      <!-- grid yapısı gelecek  -->

      <div class="vx-row" style="margin-top: 15px !important">
        <div class="vx-col w-full">
          <DxDataGrid
            :data-source="inceleSource"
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
              data-field="SIPKOD"
              caption="Sipariş Stok Kodu"
              alignment="left"
            />
            <DxColumn
              data-field="SIPAD"
              caption="Sipariş Stok Adı"
              alignment="left"
            />
            <DxColumn
              data-field="KOD"
              caption="Oyuncak Kodu"
              alignment="left"
            />
            <DxColumn
              data-field="NAME"
              caption="Oyuncak Adı"
              alignment="left"
            />

            <DxColumn
              data-field="MIKTAR"
              caption="Oyuncak Miktarı"
              :allow-editing="false"
              format="#,##0."
              data-type="number"
            />
            <DxColumn
              data-field="ST_MIKTAR"
              caption="Stok Miktarı"
              format="#,##0."
              data-type="number"
            />
            <DxColumn
              data-field="REZERVE_MIKTAR"
              caption="Rezerve Miktar"
              format="#,##0."
              data-type="number"
            />
            <DxColumn
              data-field="SERBEST_MIKTAR"
              caption="Serbest Miktar"
              format="#,##0."
              data-type="number"
            />
          </DxDataGrid>
        </div>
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
import DxButton from "devextreme-vue/button";
import DxCheckBox from "devextreme-vue/check-box";
import "flatpickr/dist/flatpickr.css";
import DxDateBox from "devextreme-vue/date-box";
import DatePicker from "vue2-datepicker";
import "vue2-datepicker/index.css";
import DateBox from "devextreme/ui/date_box";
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
      inceleSource: new DataSource({
        store: new ArrayStore({
          data: null,
          key: "ID",
        }),
      }),
      pageSizes: [50, 100, 200, 500],
      secilenAlan: {
        EVRAKNO: "",
        KOD: "",
        NAME: "",
        MIKTAR: "",
        ST_ÖIKTAR: "",
      },
      incelePopupAdd: false,
      columns: [
        { dataField: "EVRAKNO", caption: "Evrak No" },
        { dataField: "KANAL", caption: "Kanal" },
        { dataField: "MUSTERIKODU_AD", caption: "Müşteri Adı" },
        { dataField: "OR_TUTAR", caption: "Tutar", format: "#,##0.###" },
        { dataField: "PRICEUNIT2", caption: "Para Birimi" },
        { dataField: "SIPIALAN_AD", caption: "Sipariş Alan" },
        {
          dataField: "TARIH",
          caption: "Tarih",
          dataType: "date",
          format: "dd/MM/yyyy",
        },
        { dataField: "ULKE", caption: "Ülke" },
        { dataField: "VADE", caption: "Vade" },
        {
          visibleIndex: 15,
          dataField: "button",
          caption: "",
          dataType: "string",
          width: 100,
          visible: true,
          fixed: true,
          fixedPosition: "right",
          cellTemplate: "writerowcell",
        },
      ],
    };
  },

  methods: {
    created() {
      var self = this;

      emitter.on("EvragiYukleSTOK40", function (evrakno) {
        self.EvrakYukle(evrakno, "");
      });
    },
    async listele() {
      this.$vs.loading();
      this.kriterler1 = {
        queryKey: "ProformaInvoiceEvrakBilgileri",
      };
      var response = await this.$http.post(
        "v1/Dynamic/GetQueryReplaceData",
        this.kriterler1
      );

      var degerT = JSON.parse(response.data.data.dataJson);
      this.dataSource = new DataSource({
        store: new ArrayStore({
          data: degerT,
          key: "EVRAKNO",
        }),
      });
      // degerT.forEach((or) => {
      //   this.dataSource
      //     .store()
      //     .insert(or)
      //     .then(() => this.dataSource.reload());
      // });
      this.$vs.loading.close();
    },

    async yazdirClick(row) {
      //console.log(row.data);
      this.$vs.loading();
      var response = await this.$http.get(
        "Import/ExcelExport?evrakNo=" +
          String(row.data.EVRAKNO2) +
          "&compKey=ProformaInvoice" +
          "&gkey=GenelBilgiler" +
          "&ekey=EvrakBilgileri" +
          "&skey=SatirBilgileri"
      );
      window.open(response.data, "_blank");
      this.$vs.loading.close();
    },
    async inceleClick(row) {
      this.$vs.loading();
      this.inceleSource = new DataSource({
        store: new ArrayStore({
          data: null,
          key: "ID",
        }),
      });
      this.secilenAlan.EVRAKNO = row.data.EVRAKNO;
      this.kriterler1 = {
        queryKey: "ProformaSiparisinOyuncaklariniGetir",
        metin1: this.secilenAlan.EVRAKNO,
      };
      await this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then(async (response) => {
          this.$vs.loading.close();
          if (response.status == 200) {
            this.$vs.notify({
              color: "success",
              title: "Başarılı",
              text: "İşlem Başarılı",
            });
            this.incelePopupAdd = true;
            var satirlar = JSON.parse(response.data.data.dataJson);

            for (var i = 0; i < satirlar.length; i++) {
              satirlar[i].SERBEST_MIKTAR =
                Number(satirlar[i].ST_MIKTAR) -
                Number(satirlar[i].REZERVE_MIKTAR);
            }
            satirlar.forEach((or) => {
              this.inceleSource
                .store()
                .insert(or)
                .then(() => this.inceleSource.reload());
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

    formatDate(newDate) {
      return moment(newDate).format("YYYY/MM/DD");
    },
  },
};
</script>
