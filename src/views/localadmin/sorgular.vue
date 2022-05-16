<template>
  <div id="profile-page">
    <div class="vx-row">
      <div class="vx-col w-full">
        <vx-card class="mt-base">
          <vs-row>
            <vs-col
              vs-type="flex"
              vs-justify="right"
              vs-align="right"
              vs-w="12"
            >
              <vs-button
                style="margin-right: 5px; margin-bottom: 10px"
                color="success"
                type="filled"
                icon-pack="feather"
                icon="icon-plus"
                >Sorgu Oluştur</vs-button
              >
              <br />
            </vs-col>

            <vs-col
              vs-type="flex"
              vs-justify="center"
              vs-align="center"
              vs-w="12"
            >
              <DxDataGrid
                :data-source="roles"
                width="100%"
                :word-wrap-enabled="false"
                key-expr="id"
                :remote-operations="false"
                column-resizing-mode="widget"
                :column-min-width="50"
                :show-borders="true"
                :show-row-lines="true"
                :row-alternation-enabled="true"
                :allow-column-reordering="true"
                :allow-column-resizing="true"
                :column-auto-width="true"
                @exporting="onExporting"
              >
                <DxFilterRow :visible="true" />
                <DxFilterPanel :visible="true" />
                <DxFilterBuilderPopup :position="filterBuilderPopupPosition" />
                <DxHeaderFilter :visible="true" />

                <DxPaging :page-size="20" />
                <DxPager
                  :show-page-size-selector="true"
                  :allowed-page-sizes="pageSizes"
                  :show-info="true"
                />
                <DxColumnFixing :enabled="true" />

                <DxColumnChooser :enabled="true" />
                <DxGroupPanel :visible="true" />
                <DxGrouping :auto-expand-all="true" />
                <DxExport :enabled="true" :allow-export-selected-data="true" />

                <DxGroupPanel :visible="true" />
                <DxSearchPanel
                  :visible="true"
                  :highlight-case-sensitive="true"
                />
                <DxGrouping :auto-expand-all="true" />
                <DxPager
                  :allowed-page-sizes="pageSizes"
                  :show-page-size-selector="true"
                />
                <DxPaging :page-size="100" />
              </DxDataGrid>
            </vs-col>
          </vs-row>
        </vx-card>
      </div>
    </div>

    <vs-popup
      fullscreen
      class="holamundo"
      title="Sorgu Sihirbazı"
      :active.sync="showQueryEditorPopupActive"
    >
      <div>
        <vs-row>
          <vs-col vs-type="flex" vs-justify="center" vs-align="center" vs-w="6">
            <vs-input
              class="w-full"
              label="Sorgu Adı"
              icon-pack="feather"
              icon="icon-align-center"
              style="margin-right: 10px"
              placeholder="Kısa Açıklama X modülü için detay getirme gibi."
              v-model="selectedQuery.caption"
            />
          </vs-col>
          <vs-col vs-type="flex" vs-justify="center" vs-align="center" vs-w="6">
            <vs-input
              class="w-full"
              label="Sorgu Keyi"
              icon-pack="feather"
              icon="icon-shield"
              style="margin-left: 10px"
              placeholder="Boşluksuz ve türkçe karakter olmadan tekrar edemez"
              v-model="selectedQuery.key"
            />
          </vs-col>
        </vs-row>
        <br />
        <vs-row>
          <vs-col
            vs-type="flex"
            vs-justify="center"
            vs-align="center"
            vs-w="12"
          >
            <div
              class="vs-component vs-con-textarea vs-textarea-primary"
              style="
                min-height: 300px;
                border: 1px solid rgba(0, 0, 0, 0.08);
                background-color: #e0e0e0;
              "
            >
              <h4 style="color: black"><b>Sorgu Metni</b></h4>
              <textarea
                class="vs-textarea"
                style="width: %100; color: black"
                v-model="selectedQuery.queryText"
              ></textarea
              ><!---->
            </div>
          </vs-col>
        </vs-row>

        <vs-row>
          <vs-col vs-type="flex" vs-justify="left" vs-align="left" vs-w="12">
            <label for="" style="" class="vs-input--label">Kısayollar</label>
          </vs-col>
        </vs-row>
        <br />
        <vs-row>
          <vs-col vs-type="flex" vs-justify="left" vs-align="left" vs-w="1">
            <vs-button color="primary" type="filled">Şirket Adı</vs-button>
          </vs-col>
          <vs-col vs-type="flex" vs-justify="left" vs-align="left" vs-w="1">
            <vs-button color="primary" type="filled">Şirket Yılı</vs-button>
          </vs-col>
          <vs-col vs-type="flex" vs-justify="left" vs-align="left" vs-w="1">
            <vs-button color="primary" type="filled">Evrak No</vs-button>
          </vs-col>
          <vs-col vs-type="flex" vs-justify="left" vs-align="left" vs-w="9">
             <label style="color:black" >Parametre belirtmek için @ işareti ile başlayıp türkçe karakter içermeden büyük harfler ile belirtmelisiniz. @TARIH @PARAMETRE @KRITER1 @KRITER2 gibi...</label>
          </vs-col>
        </vs-row>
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
} from "devextreme-vue/data-grid";
import { DxScrollView } from "devextreme-vue/scroll-view";
import { exportDataGrid } from "devextreme/excel_exporter";
import ExcelJS from "exceljs";
import saveAs from "file-saver";
import DxButton from "devextreme-vue/button";
import { DxItem } from "devextreme-vue/form";
import vSelect from "vue-select";
import DxCheckBox from "devextreme-vue/check-box";
import { VueContext } from "vue-context";
import GrupPopup from "../grupPopup.vue"; //gruplar için ekleniyor.

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}
export default {
  props: ["url", "comp"],
  components: {
    "v-select": vSelect,
    DxRequiredRule,
    DxEmailRule,
    DxPatternRule,
    DxAsyncRule,
    DxCheckBox,
    DxScrollView,
    DxButton,
    DxDataGrid,
    VueContext,
    GrupPopup,
    DxColumn,
    DxExport,
    DxSelection,
    DxSearchPanel,
    DxFilterBuilderPopup,
    DxItem,
    DxScrolling,
    DxGroupPanel,
    DxEditing,
    DxPopup,
    DxLookup,
    DxForm,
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
      selectedQuery: {
        queryText: "SELECT * FROM Users",
      },
      showQueryEditorPopupActive: false,
      pageSizes: [50, 100, 200, 500],
      filterBuilderPopupPosition: {
        of: window,
        at: "top",
        my: "top",
        offset: { y: 10 },
      },
    };
  },
  metaInfo() {
    return {
      title: "Sorgular",
    };
  },
  async created() {
    this.showQueryEditorPopupActive = true;
  },
  methods: {
    onExporting(e) {
      const workbook = new ExcelJS.Workbook();
      const worksheet = workbook.addWorksheet("Data");
      exportDataGrid({
        component: e.component,
        worksheet: worksheet,
        autoFilterEnabled: true,
      }).then(function () {
        workbook.xlsx.writeBuffer().then(function (buffer) {
          saveAs(
            new Blob([buffer], {
              type: "application/octet-stream",
            }),
            "DataGrid.xlsx"
          );
        });
      });
      e.cancel = true;
    },
    //#endregion
  },
  mounted() {
    const uData = JSON.parse(localStorage.getItem("UserData"));
    if (uData.isAdmin !== true) {
      window.location.href = "/";
      $this.$vs.loading.close();
      return;
    }
  },
};
</script>

<style lang="scss">
@import "@/assets/scss/vuexy/pages/profile.scss";
</style>

<style>
.vs-input--label {
  font-size: 0.85rem;
  color: rgba(0, 0, 0, 0.7);
  font-weight: bold;
}
</style>
