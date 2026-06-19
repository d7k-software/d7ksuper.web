<template>
  <div id="stok-hareketleri-raporu-page">
    <div class="vx-row">
      <div class="vx-col w-full">
        <div class="vx-row stok-hareket-kriter-row">
          <div class="vx-col sm:w-1/6 w-full stok-hareket-kriter-field">
            <label class="kriter-label">Stok Kodu</label>
            <div class="kriter-input-wrap">
              <vs-input
                v-model="stokkodu"
                label
                class="w-full kriter-input"
                autocomplete="nope"
              />
              <button
                v-if="hasTextKriter(stokkodu)"
                type="button"
                class="kriter-clear-btn"
                title="Temizle"
                @click="clearKriter('stokkodu')"
              >
                ×
              </button>
            </div>
          </div>
          <div class="vx-col sm:w-1/6 w-full stok-hareket-kriter-field">
            <label class="kriter-label">Stok Adı</label>
            <div class="kriter-input-wrap">
              <vs-input
                v-model="stokadi"
                label
                class="w-full kriter-input"
                autocomplete="nope"
              />
              <button
                v-if="hasTextKriter(stokadi)"
                type="button"
                class="kriter-clear-btn"
                title="Temizle"
                @click="clearKriter('stokadi')"
              >
                ×
              </button>
            </div>
          </div>
          <div class="vx-col sm:w-1/6 w-full stok-hareket-kriter-field">
            <label class="kriter-label">Başlangıç Tarihi</label>
            <DxDateBox
              class="kriter-date-box"
              :value="now"
              type="date"
              v-model="tarih1"
              :format="kriterDateFormat"
              :show-clear-button="true"
            />
          </div>
          <div class="vx-col sm:w-1/6 w-full stok-hareket-kriter-field">
            <label class="kriter-label">Bitiş Tarihi</label>
            <DxDateBox
              class="kriter-date-box"
              :value="now"
              type="date"
              v-model="tarih2"
              :format="kriterDateFormat"
              :show-clear-button="true"
            />
          </div>
        </div>

        <div class="vx-row mt-2">
          <div class="vx-col w-full">
            <div ref="gridWrapper" class="w-full">
            <DxDataGrid
              :key="gridRenderKey"
              :data-source="dataSource"
              width="100%"
              :height="gridHeight"
              :word-wrap-enabled="true"
              :columns="columns"
              :show-borders="true"
              :remote-operations="false"
              column-resizing-mode="widget"
              :column-min-width="50"
              :allow-column-reordering="true"
              :allow-column-resizing="true"
              :column-auto-width="true"
              @context-menu-preparing="onContextMenuPreparing"
              @toolbar-preparing="onToolbarPreparing"
            >
              <DxPaging :page-size="20" />
              <DxPager :show-page-size-selector="true" :allowed-page-sizes="pageSizes" :show-info="true" />
              <DxColumnFixing :enabled="true" />
              <DxStateStoring
                :enabled="true"
                type="custom"
                storage-key="stok-hareketleri-raporu-grid"
                :customSave="saveLayout"
              />
              <DxColumnChooser :enabled="true" />
              <DxGroupPanel :visible="true" />
              <DxHeaderFilter :visible="true" />
              <DxFilterRow :visible="true" />
              <DxFilterPanel :visible="true" />
              <DxGrouping :auto-expand-all="true" :context-menu-enabled="true" />
              <DxExport :enabled="true" :allow-export-selected-data="true" />
              <DxSortByGroupSummaryInfo summary-item="count" />
              <DxSummary>
                <DxTotalItem column="SF_MIKTAR" value-format="#,##0.###" summary-type="sum" display-format="{0}"
                  alignment="right" />
                <DxTotalItem column="TL_TUTAR" value-format="#,##0.##" summary-type="sum" display-format="{0}"
                  alignment="right" />
              </DxSummary>

              <template #KartTemplate="{ data }">
                <div class="flex flex-wrap">
                  <vx-tooltip text="Sil">
                    <vs-button :disabled="evrakSilmeYetkisi != 'Evet'" style="margin-left: 5px" radius color="danger"
                      type="filled" icon-pack="feather" icon="icon-delete" @click="deleteLabel(data.data)"></vs-button>
                  </vx-tooltip>
                </div>
              </template>
              <template #MaliyetTemplate="{ data }">
                <div class="flex flex-wrap">
                  <vx-tooltip text="Maliyet Çalıştırılmış">
                    <vs-button v-if="data.data.TLMALIYETOK == 'D'" color="success" size="small" type="filled"
                      icon-pack="feather" icon="icon-check"></vs-button>
                  </vx-tooltip>
                  <vx-tooltip text="Henüz Maliyet Çalıştırılmamış">
                    <vs-button v-if="data.data.TLMALIYETOK != 'D'" color="black" type="filled" size="small"
                      icon-pack="feather" icon="icon-check"></vs-button>
                  </vx-tooltip>
                </div>
              </template>
            </DxDataGrid>
            </div>
          </div>
        </div>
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
  DxSortByGroupSummaryInfo,
} from "devextreme-vue/data-grid";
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
import DataSource from "devextreme/data/data_source";
import ArrayStore from "devextreme/data/array_store";
import contextMenu from "../ui-elements/MixingMenu";
import {
  setupContentAreaHeight,
  teardownContentAreaHeight,
  updateContentHeight,
} from "../dinamicviewer/dinamicContentHeight";
export default {
  props: ["url", "comp"],
  mixins: [contextMenu],
  components: {
    DxSortByGroupSummaryInfo,
    DataSource,
    ArrayStore,
    DxCheckBox,
    DxPopup,
    DxScrollView,
    DxButton,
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
    notify,
  },
  data() {
    return {
      now: null,
      kriterDateFormat: { year: "4-digit", month: "narrow", day: "2-digit" },
      gridHeight: 400,
      gridRenderKey: 0,
      dataSource: new DataSource({
        store: new ArrayStore({
          data: [],
          key: "ID",
        }),
      }),
      selected: "",
      taskEndPopup: false,
      selectedEndTask: [],

      pageSizesDetay: 500,
      openPopup: false,
      isShowType: false,
      isNavOpen: false,
      newsData: [],
      details: [],
      wasSidebarOpen: null,
      pageSizes: [20, 50, 100, 200, 500],
      filterBuilderPopupPosition: {
        of: window,
        at: "top",
        my: "top",
        offset: { y: 500 },
      },
      stokkodu: "",
      stokadi: "",
      tarih1: null,
      tarih2: null,
      popupActivo: false,
      popupAdd: false,
      languages: lang,
      columns: [
        {
          visibleIndex: 0,
          dataField: "AMBCODE",
          name: "AMBCODE",
          dataType: "string",
          visible: true,
          caption: "Depo",
        },
        {
          visibleIndex: 1,
          dataField: "MODULNAME",
          name: "MODULNAME",
          dataType: "string",
          visible: false,
          caption: "Modül",
        },
        {
          visibleIndex: 1,
          dataField: "EVRAKTIPI",
          name: "EVRAKTIPI",
          dataType: "string",
          visible: true,
          caption: "Evrak Tipi",
        },
        {
          visibleIndex: 2,
          dataField: "TARIH",
          name: "TARIH",
          dataType: "date",
          visible: true,
          format: "dd/MM/yyyy",
          caption: "Tarih",
        },
                {
          visibleIndex: 2,
          dataField: "SAAT",
          name: "SAAT",
          dataType: "string",
          visible: true,
          caption: "Saat",
        },
        {
          visibleIndex: 3,
          dataField: "EVRAKNO",
          name: "EVRAKNO",
          dataType: "string",
          visible: true,
          caption: "EvrakNo",
        },
        {
          visibleIndex: 4,
          dataField: "KOD",
          name: "KOD",
          visible: true,
          caption: "Stok Kodu",
        },
        {
          visibleIndex: 5,
          dataField: "AD",
          name: "AD",
          dataType: "string",
          visible: true,
          caption: "Stok Adı",
        },
        {
          visibleIndex: 6,
          dataField: "LOTNO",
          name: "LOTNO",
          dataType: "string",
          visible: true,
          caption: "Lot No",
        },
        {
          visibleIndex: 7,
          dataField: "SERINO",
          name: "SERINO",
          dataType: "string",
          visible: true,
          caption: "Seri No",
        },
        {
          visibleIndex: 8,
          dataField: "SF_MIKTAR",
          name: "SF_MIKTAR",
          dataType: "number",
          visible: true,
          format: "#,##0.###",
          caption: "Miktar",
        },
        {
          visibleIndex: 9,
          dataField: "SF_UNIT",
          name: "SF_UNIT",
          dataType: "string",
          visible: true,
          caption: "Birim",
        },

        {
          visibleIndex: 10,
          dataField: "OR_TUTAR",
          dataType: "number",
          visible: true,
          width: 100,
          format: "#,##0.###",
          caption: "Tutar",
        },
        {
          visibleIndex: 11,
          dataField: "PUNIT",
          name: "PUNIT",
          dataType: "string",
          visible: true,
          caption: "Para Birimi",
        },
        {
          visibleIndex: 12,
          dataField: "TL_FIYAT",
          dataType: "number",
          visible: true,
          width: 100,
          format: "#,##0.### ₺",
          caption: "Birim Maliyet",
        },
        {
          visibleIndex: 13,
          dataField: "TL_TUTAR",
          dataType: "number",
          visible: true,
          width: 100,
          format: "#,##0.### ₺",
          caption: "Maliyet",
        },
        {
          visibleIndex: 14,
          dataField: "TL_NONMIKTARTUTAR",
          dataType: "number",
          visible: true,
          width: 100,
          format: "#,##0.### ₺",
          caption: "Gider",
        },
        {
          visibleIndex: 15,
          dataType: "number",
          caption: "Durum",
          dataField: "Durum",
          visible: true,
          width: 60,
          dataType: "string",
          cellTemplate: "MaliyetTemplate",
        },
        {
          visibleIndex: 16,
          caption: "İşlemler",
          dataField: "İşlemler",
          width: 140,
          visible: true,
          fixed: true,
          fixedPosition: "right",
          cellTemplate: "KartTemplate",
        },
      ],
      evrakSilmeYetkisi: "Hayir",
      maliyetAktif: false,
    };
  },

  methods: {
    updateGridHeight() {
      updateContentHeight(this, "gridWrapper", "gridHeight");
    },
    hasTextKriter(value) {
      return value != null && String(value).trim() !== "";
    },
    clearKriter(field) {
      const emptyValues = {
        stokkodu: "",
        stokadi: "",
        tarih1: null,
        tarih2: null,
      };
      if (Object.prototype.hasOwnProperty.call(emptyValues, field)) {
        this[field] = emptyValues[field];
      }
    },
    listele() {
      this.ListeleClick2();
    },
    onToolbarPreparing(e) {
      if (e.toolbarOptions.items.some((item) => item.name === "listeleButton")) {
        return;
      }

      const exportIndex = e.toolbarOptions.items.findIndex(
        (item) => item.name === "exportButton"
      );
      const insertIndex =
        exportIndex >= 0 ? exportIndex : e.toolbarOptions.items.length;

      const toolbarItems = [];

      if (this.maliyetAktif) {
        toolbarItems.push({
          location: "after",
          locateInMenu: "never",
          sortIndex: 25,
          widget: "dxButton",
          name: "maliyetButton",
          options: {
            text: "Maliyet Çalıştır",
            hint: "Maliyet Çalıştır",
            icon: "money",
            stylingMode: "contained",
            type: "danger",
            elementAttr: {
              class: "stok-hareket-maliyet-button",
            },
            onClick: () => this.maliyetCalistir(),
          },
        });
      }

      toolbarItems.push({
        location: "after",
        locateInMenu: "never",
        sortIndex: 26,
        widget: "dxButton",
        name: "listeleButton",
        options: {
          text: "Listele",
          hint: "Listele",
          icon: "bulletlist",
          stylingMode: "contained",
          type: "normal",
          elementAttr: {
            class: "dinamic-table-listele-button",
          },
          onClick: () => this.listele(),
        },
      });

      e.toolbarOptions.items.splice(insertIndex, 0, ...toolbarItems);
    },
    async maliyetCalistir() {
      const uData = JSON.parse(localStorage.getItem("UserData"));
      var json = {
        D7KUSER: uData.email,
        MAKRO: "RECL22-001",
        MAKROKEY: "d7kRunMaliyet",
      };
      var jsonconvert = JSON.stringify(json);
      var request = {
        FunctionName: "d7kRun",
        MacroName: "D7KSUP007",
        JsonParams: jsonconvert,
        MacroKey: "BatMakroCalistir",
      };
      this.$vs.dialog({
        color: "success",
        title: "Maliyet Bildirim",
        text: "Maliyet çalıştırılacak, işlem tamamlanınca bildirilecek..",
        position: "top-center",
        acceptText: "Kapat",
        accept: null,
      });

      var response = await this.$http.post("Com/RunMacroWithAuth", request);
    },
    async deleteLabel(data) {
      this.$vs.dialog({
        type: "confirm",
        color: "danger",
        title: `Evrak Sil`,
        text: "Hareketi Silmek istediğinizden eminmisiniz ?",
        acceptText: "Sil",
        cancelText: "Vazgeç",
        accept: async () => {
          this.seciliSatir = data;
          var kriterler2 = {
            ModulName: this.seciliSatir.MODULNAME,
            DocNo: this.seciliSatir.EVRAKNO,
          };

          var request = {
            FunctionName: "d7kRun",
            MacroName: "D7KSUP007",
            JsonParams: JSON.stringify(kriterler2),
            MacroKey: "EvrakSil",
          };
          this.$vs.loading();
          var response0 = await this.$http.post(
            "Com/RunMacroWithAuth",
            request
          );
          var response = JSON.parse(response0.data.data);
          if (response.result == false) {
            this.$vs.loading.close();
            this.$vs.dialog({
              color: "danger",
              title: "Hata",
              text: response.message,
              acceptText: "Kapat",
              accept: null,
            });
          } else {
            this.$vs.loading.close();
            this.$vs.notify({
              position: "top-right",
              color: "success",
              title: "Başarılı",
              text: "Evrak Silme Başarılı..",
            });
            this.ListeleClick2();
          }
        },
      });
    },
    formatDate(newDate) {
      return moment(newDate).format("YYYY-MM-DD");
    },
    async ListeleClick2() {
      this.dataSource = new DataSource({
        store: new ArrayStore({
          data: null,
          key: "ID",
        }),
      });
      var orgu = "1 = 1 ";
      if (this.stokkodu != "") {
        orgu =
          orgu +
          " and (CASE WHEN STOK00.TEXT_TECH_1 <> '' THEN STOK00.AD ELSE STOK00.KOD END) like '%" +
          this.stokkodu.trim() +
          "%' ";
      }
      if (this.stokadi != "") {
        orgu =
          orgu +
          " and (CASE WHEN STOK00.TEXT_TECH_1 <> '' THEN STOK00.TEXT_TECH_1 ELSE STOK00.AD END) like '%" +
          this.stokadi.trim() +
          "%' ";
      }
      if (this.tarih1 != "" && this.tarih1 != null) {
        orgu =
          orgu + " and STOK10A.TARIH >= '" + dateConvert(this.tarih1) + "' ";
      }
      if (this.tarih2 != "" && this.tarih2 != null) {
        orgu =
          orgu + " and STOK10A.TARIH <= '" + dateConvert(this.tarih2) + "' ";
      }

      this.$vs.loading();
      this.kriterler1 = {
        metin1: orgu,
        queryKey: "StokHareketleriRaporuListele",
      };
      var response = await this.$http.post(
        "v1/Dynamic/GetQueryReplaceData",
        this.kriterler1
      );
      //this.dataSource = JSON.parse(response.data.data.dataJson);
      var satirlar = JSON.parse(response.data.data.dataJson);

      satirlar.forEach((or) => {
        this.dataSource
          .store()
          .insert(or)
          .then(() => this.dataSource.reload());
      });
      this.$vs.loading.close();
      this.$nextTick(() => this.updateGridHeight());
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

        if (element.filterValue != undefined) {
          element.filterValue = "";
        }
        if (element.selectedFilterOperation != undefined) {
          element.selectedFilterOperation = "";
        }
        if (element.filterValues != undefined) {
          element.filterValues = null;
        }
      });

      var json = JSON.stringify(state.columns);

      var compId = this.comp.key;
      var request = {
        userId: "0",
        componentKey: compId,
        settingText: json,
      };
      var response = await this.$http.post(
        "v1/UserSetting/AddSettingByComponent",
        request
      );
    },
    async initTable() {
      var settings = await this.$http.get(
        "v1/UserSetting/GetSettingByComponentKey?componentKey=" + this.comp.key
      );

      var columsData = settings.data.data.settingText;

      if (columsData != "") {
        this.columns = eval(columsData);
      }
    },
    async evrakSilmeYetkiKontrol() {
      var userData = JSON.parse(localStorage.getItem("UserData"));
      var customerIdCode = userData.companies[0].customerId;
      this.$http
        .get("v1/User/GetComponentSettings?Id=" + customerIdCode)
        .then((cevapYetkisi) => {
          var yetkiKontrol = cevapYetkisi.data.data;
          yetkiKontrol.forEach((or) => {
            if (or.key == "StokHareketiSilmeYetkisi") {
              if (or.value.includes(userData.email)) {
                this.evrakSilmeYetkisi = "Evet";
              }
            }
          });
        });

      return;
    },
    async maliyetCalistirmaYetkisi() {
      var userData = JSON.parse(localStorage.getItem("UserData"));
      var customerIdCode = userData.companies[0].customerId;
      await this.$http
        .get("v1/User/GetComponentSettings?Id=" + customerIdCode)
        .then((cevapYetkisi) => {
          var yetkiKontrol = cevapYetkisi.data.data;
          yetkiKontrol.forEach((or) => {
            if (or.key == "MaliyetCalistiraBilenKullanicilar") {
              if (or.value.includes(userData.email)) {
                this.maliyetAktif = true;
                this.gridRenderKey += 1;
              }
            }
          });
        });
    },
  },
  async created() {
    this.initTable();
    await this.maliyetCalistirmaYetkisi();
    this.evrakSilmeYetkiKontrol();
  },
  mounted() {
    setupContentAreaHeight(this, "gridWrapper", "gridHeight");
    this.$nextTick(() => this.updateGridHeight());
  },
  watch: {
    gridRenderKey() {
      this.$nextTick(() => this.updateGridHeight());
    },
  },
  beforeDestroy() {
    teardownContentAreaHeight(this);
  },
};

function dateConvert(deger) {
  deger = String(deger);
  var ayc = "";

  if (deger.substr(4, 3) == "Jan") {
    ayc = "01";
  }
  if (deger.substr(4, 3) == "Feb") {
    ayc = "02";
  }
  if (deger.substr(4, 3) == "Mar") {
    ayc = "03";
  }
  if (deger.substr(4, 3) == "Apr") {
    ayc = "04";
  }
  if (deger.substr(4, 3) == "May") {
    ayc = "05";
  }
  if (deger.substr(4, 3) == "Jun") {
    ayc = "06";
  }
  if (deger.substr(4, 3) == "Jul") {
    ayc = "07";
  }
  if (deger.substr(4, 3) == "Aug") {
    ayc = "08";
  }
  if (deger.substr(4, 3) == "Sep") {
    ayc = "09";
  }
  if (deger.substr(4, 3) == "Oct") {
    ayc = "10";
  }
  if (deger.substr(4, 3) == "Nov") {
    ayc = "11";
  }
  if (deger.substr(4, 3) == "Dec") {
    ayc = "12";
  }
  var ay = ayc;
  var gun = deger.substr(8, 2);
  var yil = deger.substr(11, 4);
  return yil + "/" + ay + "/" + gun;
}
</script>
<style lang="scss">
@import "@/assets/scss/vuexy/pages/profile.scss";
</style>
<style>
#stok-hareketleri-raporu-page {
  --kriter-field-height: 36px;
}

#stok-hareketleri-raporu-page .stok-hareket-kriter-field {
  min-width: 0;
}

#stok-hareketleri-raporu-page .stok-hareket-kriter-row {
  margin-left: -4px;
  margin-right: -4px;
  margin-bottom: 0;
}

#stok-hareketleri-raporu-page .stok-hareket-kriter-row > .vx-col {
  padding-left: 4px;
  padding-right: 4px;
}

#stok-hareketleri-raporu-page .kriter-label {
  display: block;
  margin: 0 0 2px 0;
  padding: 0;
  line-height: 1.2;
  font-size: 0.85rem;
}

#stok-hareketleri-raporu-page .kriter-label-error {
  color: #ea5455 !important;
}

#stok-hareketleri-raporu-page .kriter-input-wrap {
  position: relative;
  min-height: var(--kriter-field-height);
}

#stok-hareketleri-raporu-page .kriter-input-wrap .vs-con-input,
#stok-hareketleri-raporu-page .kriter-input-wrap .vs-con-input-label {
  width: 100%;
  margin-bottom: 0 !important;
}

#stok-hareketleri-raporu-page .kriter-input-wrap .kriter-input .vs-input--input {
  height: var(--kriter-field-height) !important;
  min-height: var(--kriter-field-height) !important;
  padding-top: 0 !important;
  padding-bottom: 0 !important;
  padding-left: 9px !important;
  padding-right: 28px !important;
  line-height: var(--kriter-field-height) !important;
  font-size: 14px !important;
  border-radius: 4px;
  box-sizing: border-box;
}

#stok-hareketleri-raporu-page .kriter-date-box.dx-datebox.dx-texteditor {
  width: 100%;
  height: var(--kriter-field-height);
  min-height: var(--kriter-field-height);
}

#stok-hareketleri-raporu-page .kriter-input-wrap .kriter-clear-btn {
  position: absolute;
  right: 8px;
  top: 50%;
  transform: translateY(-50%);
  border: none;
  background: transparent;
  color: #b0b0b0;
  font-size: 18px;
  line-height: 1;
  padding: 0 4px;
  cursor: pointer;
  z-index: 2;
}

#stok-hareketleri-raporu-page .kriter-input-wrap .kriter-clear-btn:hover {
  color: #ea5455;
}

.dinamic-table-listele-button.dx-button-mode-contained {
  background-color: rgba(var(--vs-primary), 1) !important;
  border-color: rgba(var(--vs-primary), 1) !important;
}

.dinamic-table-listele-button.dx-button-mode-contained .dx-button-text,
.dinamic-table-listele-button.dx-button-mode-contained .dx-icon {
  color: #fff !important;
}

.dinamic-table-listele-button.dx-button-mode-contained.dx-state-hover {
  background-color: rgba(var(--vs-primary), 0.85) !important;
  border-color: rgba(var(--vs-primary), 0.85) !important;
}

.stok-hareket-maliyet-button.dx-button-mode-contained {
  background-color: #ea5455 !important;
  border-color: #ea5455 !important;
}

.stok-hareket-maliyet-button.dx-button-mode-contained .dx-button-text,
.stok-hareket-maliyet-button.dx-button-mode-contained .dx-icon {
  color: #fff !important;
}

.stok-hareket-maliyet-button.dx-button-mode-contained.dx-state-hover {
  background-color: #d63031 !important;
  border-color: #d63031 !important;
}
</style>
