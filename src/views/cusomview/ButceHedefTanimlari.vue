<template>
  <div id="profile-page">
    <div class="vx-row">
      <div class="vx-col w-full lg:w-1/12">
        <vs-button
          color="orange"
          class="w-full"
          icon="icon-chevrons-left"
          icon-pack="feather"
          style="float: right !important"
          @click="geriGetir()"
        >
          Geri
        </vs-button>
      </div>
      <div class="vx-col w-full lg:w-1/12" style="text-align: center">
        <h3 style="margin-top: 10px; color: orange">{{ year }}</h3>
      </div>
      <div class="vx-col w-full lg:w-1/12">
        <vs-button
          color="orange"
          icon="icon-chevrons-right"
          icon-pack="feather"
          class="lg:w-full"
          @click="ileriGit()"
          >İleri</vs-button
        >
      </div>
      <div class="vx-col w-full lg:w-7/12"></div>

      <div class="vx-col w-full lg:w-2/12">
        <vs-button
          color="success"
          class="w-full"
          style="float: right !important"
          @click="Listele()"
        >
          Listele
        </vs-button>
      </div>
    </div>
    <div class="vx-row" style="margin-top: 20px">
      <div class="vx-col w-full">
        <DxDataGrid
          :data-source="dataSource"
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
          @row-updated="editRecord"
        >
          <DxEditing
            :allow-updating="false"
            :allow-adding="false"
            :allow-deleting="false"
            mode="popup"
          >
          </DxEditing>
          <DxColumn data-field="yil" caption="Yıl" />
          <DxColumn data-field="kanal" caption="Kanal" />
          <DxColumn data-field="ocak" caption="Ocak" />
          <DxColumn data-field="subat" caption="Şubat" />
          <DxColumn data-field="mart" caption="Mart" />
          <DxColumn data-field="nisan" caption="Nisan" />
          <DxColumn data-field="mayis" caption="Mayıs" />
          <DxColumn data-field="haziran" caption="Haziran" />
          <DxColumn data-field="temmuz" caption="Temmuz" />
          <DxColumn data-field="agustos" caption="Ağustos" />
          <DxColumn data-field="eylul" caption="Eylül" />
          <DxColumn data-field="ekim" caption="Ekim" />
          <DxColumn data-field="kasim" caption="Kasım" />
          <DxColumn data-field="aralik" caption="Aralık" />

          <DxFilterRow :visible="true" />
          <DxFilterPanel :visible="true" />
          <DxFilterBuilderPopup :position="filterBuilderPopupPosition" />
          <DxHeaderFilter :visible="true" />

          <DxPaging :page-size="20" />

          <DxColumnFixing :enabled="true" />

          <DxColumnChooser :enabled="true" />
          <DxGroupPanel :visible="true" />
          <DxGrouping :auto-expand-all="true" />
          <DxExport :enabled="true" :allow-export-selected-data="true" />

          <DxGroupPanel :visible="true" />
          <DxSearchPanel :visible="true" :highlight-case-sensitive="true" />
          <DxGrouping :auto-expand-all="true" />
          <DxPager
            :allowed-page-sizes="pageSizes"
            :show-page-size-selector="true"
          />
          <DxPaging :page-size="100" />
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

import DataSource from "devextreme/data/data_source";
import ArrayStore from "devextreme/data/array_store";

import DxCheckBox from "devextreme-vue/check-box";
import { VueContext } from "vue-context";
import GrupPopup from "../grupPopup.vue"; //gruplar için ekleniyor.
import moment from "moment";
export default {
  props: ["url", "comp"],
  components: {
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
    DataSource,
    ArrayStore,
    moment,
  },
  data() {
    return {
      role: "MAILGRUBU",
      phonePattern: "^5[0-9]{9}$",
      users: [],
      dataSource: [],
      roles: [],
      year: moment(new Date()).format("YYYY"),
      pageSizes: [50, 100, 200, 500],
      filterBuilderPopupPosition: {
        of: window,
        at: "top",
        my: "top",
        offset: { y: 10 },
      },
      dataSource: new DataSource({
        store: new ArrayStore({
          data: null,
          key: "ID",
        }),
      }),
    };
  },

  async created() {},
  methods: {
    async Listele() {
      //   this.$vs.loading();

      try {
        this.dataSource = new DataSource({
          store: new ArrayStore({
            data: null,
            key: "ID",
          }),
        });
        var response = await this.$http.get(
          "ButceHedefler/GetByYil?yil=" + this.year
        );
        if (response.status == 200) {
          this.dataSource = new DataSource({
            store: new ArrayStore({
              data: response.data,
              key: "",
            }),
          });
        }
        console.log(response);
        this.$vs.loading.close();
      } catch (e) {}
    },
    async editRecord(e) {
      console.log(e);
    },
    async geriGetir() {
      this.year = Number(this.year) - 1;
      try {
        this.dataSource = new DataSource({
          store: new ArrayStore({
            data: null,
            key: "ID",
          }),
        });
        var response = await this.$http.get(
          "ButceHedefler/GetByYil?yil=" + this.year
        );
        if (response.status == 200) {
          this.dataSource = new DataSource({
            store: new ArrayStore({
              data: response.data,
              key: "",
            }),
          });
        }
        console.log(response);
        this.$vs.loading.close();
      } catch (e) {}
    },
    async ileriGit() {
      this.year = Number(this.year) + 1;
      try {
        this.dataSource = new DataSource({
          store: new ArrayStore({
            data: null,
            key: "ID",
          }),
        });
        var response = await this.$http.get(
          "ButceHedefler/GetByYil?yil=" + this.year
        );
        if (response.status == 200) {
          this.dataSource = new DataSource({
            store: new ArrayStore({
              data: response.data,
              key: "",
            }),
          });
        }
        console.log(response);
        this.$vs.loading.close();
      } catch (e) {}
    },
  },
  mounted() {},
};
</script>

<style lang="scss">
@import "@/assets/scss/vuexy/pages/profile.scss";
</style>
