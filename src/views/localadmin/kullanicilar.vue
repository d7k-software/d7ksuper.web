<template>
  <div id="profile-page">
    <div class="vx-row">
      <div class="vx-col w-full">
        <vx-card class="mt-base">
          <DxDataGrid
            :data-source="users"
            width="100%"
            :word-wrap-enabled="false"
            :columns="columns"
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
            <DxStateStoring
              :enabled="true"
              type="custom"
              storage-key="storage"
              :customSave="gridAyarlariKaydet"
            />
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
        </vx-card>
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
  DxSearchPanel,
  DxFilterBuilderPopup,
  DxScrolling,
} from "devextreme-vue/data-grid";
import notify from "devextreme/ui/notify";
import { DxPopup } from "devextreme-vue/popup";
import { DxScrollView } from "devextreme-vue/scroll-view";
import { exportDataGrid } from "devextreme/excel_exporter";
import ExcelJS from "exceljs";
import saveAs from "file-saver";
import DxButton from "devextreme-vue/button";
import DxCheckBox from "devextreme-vue/check-box";
import { VueContext } from "vue-context";
import DataSource from "devextreme/data/data_source";
import ArrayStore from "devextreme/data/array_store";
import services from "../../adminServices";
import GrupPopup from "../grupPopup.vue"; //gruplar için ekleniyor.

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}
export default {
  props: ["url", "comp"],
  components: {
    DxCheckBox,
    DxPopup,
    DxScrollView,
    DxButton,
    DxDataGrid,
    VueContext,
    GrupPopup,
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
      columns: [
        {
          caption: "id",
          dataField: "id",
          dataType: "string",
        },
        {
          caption: "Ad",
          dataField: "firstName",
        },
        {
          caption: "Soyad",
          dataField: "lastName",
        },

        {
          caption: "Eposta",
          dataField: "email",
        },
        {
          caption: "Şifre",
          dataField: "password",
        },
        {
          caption: "Müşteri Adı",
          dataField: "customer.caption",
        },
        {
          caption: "Rol",
          dataField: "role.caption",
        },
        {
          caption: "Unvan",
          dataField: "title",
        },

        {
          caption: "Telefon",
          dataField: "phoneNumber",
        },

        {
          dataField: "smsVerification",
          caption: "Sms Doğrulama",
        },
        {
          dataField: "isActive",
          caption: "Aktiflik",
        },
      ],
      selectedCustomer: [],
      customers: [],
      users: [],
      isNavOpen: false,
      newsData: [],
      wasSidebarOpen: null,
      pageSizes: [50, 100, 200, 500],
      filterBuilderPopupPosition: {
        of: window,
        at: "top",
        my: "top",
        offset: { y: 10 },
      },
      requestCustomer: {
        caption: "",
        customerCode: "",
      },
      popupActivo: false,
      popupAdd: false,
      selectedUser: [],
    };
  },
  metaInfo() {
    return {
      title: "Kullanıcılar",
    };
  },
  created() {},
  methods: {
    async getData() {
      this.$vs.loading();
      var response = await this.$http.get("Management/MyUsers");
      this.users = response.data.data;
      this.$vs.loading.close();
    },
  },
  components: {
    DxDataGrid,
    DxColumn,
    DxGrouping,
    DxGroupPanel,
    DxPager,
    DxPaging,
    DxSearchPanel,
    DxHeaderFilter,
    DxFilterRow,
    DxFilterPanel,
    DxFilterBuilderPopup,
    DxScrolling,
  },
  mounted() {
    const uData = JSON.parse(localStorage.getItem("UserData"));
    if (uData.isAdmin !== true) {
      window.location.href = "/";
      $this.$vs.loading.close();
      return;
    }
    this.getData();
  },
};
</script>

<style lang="scss">
@import "@/assets/scss/vuexy/pages/profile.scss";
</style>
