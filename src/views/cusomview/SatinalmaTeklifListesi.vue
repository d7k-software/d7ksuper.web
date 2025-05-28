<template>
  <div id="profile-page">
    <!-- COL AREA -->
    <div class="vx-row mt-1">
      <!-- COL 2 -->
      <div class="vx-col w-full sm:w-4/12">
        <vs-radio
          color="success"
          v-model="acikkapali"
          vs-value="A"
          style="width: 70px"
          >Açık
        </vs-radio>
        <vs-radio
          color="danger"
          v-model="acikkapali"
          vs-value="K"
          style="width: 80px"
          >Kapalı
        </vs-radio>
        <vs-radio
          color="dark"
          v-model="acikkapali"
          vs-value="T"
          style="width: 70px"
          >Tümü
        </vs-radio>
      </div>
      <div class="vx-col w-full sm:w-6/12"></div>
      <div class="vx-col w-full sm:w-2/12">
        <vs-button class="w-full" @click="ListeleClick()">LİSTELE </vs-button>
      </div>
    </div>
    <!-- COL 2 -->
    <div class="vx-row mt-3">
      <!-- COL 2 -->
      <div class="vx-col w-full">
        <DxDataGrid
          :data-source="dataSource"
          :columns="columns"
          :word-wrap-enabled="true"
          :remote-operations="false"
          :column-min-width="80"
          :show-borders="true"
          :show-row-lines="true"
          :allow-column-reordering="true"
          :allow-column-resizing="true"
          :column-auto-width="true"
          height="65vh"
        >
          <DxStateStoring
            :enabled="true"
            type="custom"
            storage-key="storage"
            :customSave="saveLayout"
          />
          <DxPaging :page-size="50" />

          <DxPager
            :visible="true"
            :allowed-page-sizes="pageSizes"
            :show-page-size-selector="true"
          />

          <DxGroupPanel :visible="true" />
          <DxHeaderFilter :visible="true" />
          <DxFilterRow :visible="true" />
          <DxFilterPanel :visible="true" />
          <DxGrouping :auto-expand-all="true" />
          <DxExport :enabled="true" :allow-export-selected-data="true" />

          <template #islem="{ data }">
            <div class="vx-row">
              <div class="vx-col w-full">
                <vx-tooltip text="Evrak Aç">
                  <vs-button
                    radius
                    size="small"
                    color="warning"
                    type="filled"
                    icon-pack="feather"
                    icon="icon-send"
                    @click="siparisiAc(data)"
                  ></vs-button>
                </vx-tooltip>
              </div>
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
} from "devextreme-vue/data-grid";
import { DxPopup } from "devextreme-vue/popup";
import { DxScrollView } from "devextreme-vue/scroll-view";
import { exportDataGrid } from "devextreme/excel_exporter";
import DxButton from "devextreme-vue/button";
import DxCheckBox from "devextreme-vue/check-box";
import { VueContext } from "vue-context";
import DataSource from "devextreme/data/data_source";
import ArrayStore from "devextreme/data/array_store";
var emitter = require("tiny-emitter/instance");

export default {
  props: ["url", "comp"],
  components: {
    VueContext,
    DxCheckBox,
    DxPopup,
    DxScrollView,
    DxButton,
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
    DxPaging,
  },
  data() {
    return {
      dataSource: new DataSource({
        store: new ArrayStore({
          data: null,
          key: "ID",
        }),
      }),
      acikkapali: "A",

      pageSizes: [50, 100, 200, 500],
      filterBuilderPopupPosition: {
        of: window,
        at: "top",
        my: "top",
        offset: { y: 10 },
      },
      columns: [
        {
          caption: "Evrak No",
          dataField: "EVRAKNO",
          dataType: "string",
          visible: true,
          width: 120,
        },
        {
          width: 80,
          caption: "Durum",
          dataField: "GENEL_ACIKKAPALI",
          dataType: "string",
          visible: true,
        },
        {
          caption: "Stok Kodu",
          dataField: "KOD",
          dataType: "string",
          visible: true,
          width: 150,
        },
        {
          caption: "Stok Adı",
          dataField: "AD",
          dataType: "string",
          visible: true,
        },
        {
          caption: "Tedarikçi Kodu",
          dataField: "CH_KODU",
          dataType: "string",
          visible: true,
          width: 150,
        },
        {
          caption: "Tedarikçi Adı",
          dataField: "CH_AD",
          dataType: "string",
          visible: true,
        },
        {
          caption: "Açıklama",
          dataField: "NOTE0",
          dataType: "string",
          visible: true,
        },
        {
          caption: "Miktar",
          dataField: "SF_MIKTAR",
          format: "#,##0.###",
          dataType: "number",
          visible: true,
          width: 120,
        },
        {
          caption: "Fiyat",
          dataField: "OR_FIYAT",
          format: "#,##0.###",
          dataType: "number",
          visible: true,
          width: 120,
        },

        {
          caption: "Birim",
          dataField: "PRICEUNIT",
          dataType: "string",
          visible: true,
          width: 80,
        },
        {
          caption: "Teslim Tarihi",
          dataField: "RTESTARIH",
          dataType: "date",
          format: "yyyy/MM/dd",
          visible: true,
          width: 140,
        },
        {
          caption: "Açıklama",
          dataField: "ACIKLAMA",
          dataType: "string",
          visible: true,
          width: 140,
        },
        {
          caption: "Talep No",
          dataField: "STOK47T_ARTNO",
          dataType: "string",
          visible: true,
          width: 120,
        },
        {
          caption: "İşlemler",
          dataType: "string",
          width: 90,
          visible: true,
          fixed: true,
          fixedPosition: "right",
          cellTemplate: "islem",
        },
      ],
    };
  },
  created() {
    this.initTable();
  },
  methods: {
    async initTable() {
      try {
        var settings = await this.$http.get(
          "v1/UserSetting/GetSettingByComponentKey?componentKey=" +
            this.comp.key
        );
        var columsData = settings.data.data.settingText;
        if (columsData != "") {
          this.columns = eval(columsData);
        }
      } catch (error) {}
    },
    async saveLayout(state) {
      state.columns.forEach((element) => {
        var column_custom_ref = this.columns.filter(
          (x) => x.dataField == element.dataField
        )[0];
        if (column_custom_ref.cellTemplate != null)
          element.cellTemplate = column_custom_ref.cellTemplate;
        if (column_custom_ref.format != null)
          element.format = column_custom_ref.format;
        if (column_custom_ref.minWidth != null)
          element.minWidth = column_custom_ref.minWidth;
        if (column_custom_ref.maxWidth != null)
          element.maxWidth = column_custom_ref.maxWidth;
        if (column_custom_ref.caption != null)
          element.caption = column_custom_ref.caption;
      });

      for (var i = 0; i < this.columns.length; i++) {
        if (this.columns[i].allowEditing != undefined) {
          var satir = state.columns.filter(
            (s) => s.dataField == this.columns[i].dataField
          );

          if (satir != null) {
            satir[0].allowEditing = this.columns[i].allowEditing;
          }
        }
        if (this.columns[i].cssClass != undefined) {
          var satircss = state.columns.filter(
            (s) => s.dataField == this.columns[i].dataField
          );

          if (satircss != null) {
            satircss[0].cssClass = this.columns[i].cssClass;
          }
        }
        if (this.columns[i].groupCellTemplate != undefined) {
          var satircss = state.columns.filter(
            (s) => s.dataField == this.columns[i].dataField
          );

          if (satircss != null) {
            satircss[0].groupCellTemplate = this.columns[i].groupCellTemplate;
          }
        }
        if (this.columns[i].dataType == "number") {
          var ss = state.columns.filter(
            (s) => s.dataField == this.columns[i].dataField
          );

          if (ss != null) {
            ss[0].summaryType = "sum";
          }
        }
      }
      var compKey = this.comp.key;
      var user = JSON.parse(localStorage.getItem("UserData"));
      var userId = user.id;
      var request = {
        userId: userId,
        componentKey: compKey,
        settingText: JSON.stringify(state.columns),
      };
      var response = await this.$http.post(
        "v1/UserSetting/AddSettingByComponent",
        request
      );
    },
    async siparisiAc(data) {
      var evrakno = data.data.EVRAKNO;
      this.$store
        .dispatch("platformSettingsStore/tabFind", "SatinalmaTeklif")
        .then((tabIndex) => {
          emitter.emit("SatinalmaTeklif", evrakno);
          emitter.emit("SayfaDegis", 0);
        });
    },

    async ListeleClick() {
      this.$vs.loading();

      this.dataSource = new DataSource({
        store: new ArrayStore({
          data: null,
        }),
      });
      var kriterler1 = {
        metin1: this.acikkapali,
        queryKey: "TeklifListeleriGetir",
      };
      await this.$http
        .post("v1/Dynamic/GetQueryReplaceData", kriterler1)
        .then((response) => {
          var degerT = JSON.parse(response.data.data.dataJson);
          degerT.forEach((or) => {
            this.dataSource
              .store()
              .insert(or)
              .then(() => this.dataSource.reload());
          });
          this.$vs.loading.close();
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
  },
};
</script>
