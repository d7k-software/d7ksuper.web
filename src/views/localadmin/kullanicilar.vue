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
    DxSearchPanel,
    DxFilterBuilderPopup,
    DxScrolling,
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
  async created() {
    await this.InitUsers();
  },
  methods: {
    async InitUsers() {
      this.$vs.loading();
      try {
        var response = await this.$http.get("Management/MyUsers");
        if (response.status == 200) {
          this.users = response.data;
        } else {
          this.$vs.notify({
            title: "Bir Sorun Oluştu",
            text: response.data,
            color: "danger",
            position: "top-center",
          });
        }
        this.$vs.loading.close();
      } catch (e) {
        this.$vs.loading.close();
        this.$vs.notify({
          title: "Bir Sorun Oluştu",
          text: "Bir sorun oluştu lütfen daha sonra tekrar deneyiniz.",
          color: "danger",
          position: "top-center",
        });
      }
    },
    //#region GENEL İŞLEMLER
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
    async gridAyarlariKaydet(state) {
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
      var compId = "system_alluser"; //this.comp.key;
      var request = {
        userId: "0",
        componentKey: compId,
        settingText: JSON.stringify(state.columns),
      };
      await this.$http.post("v1/UserSetting/AddSettingByComponent", request);
    },
    //#endregion GENEL İŞLEMLER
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
