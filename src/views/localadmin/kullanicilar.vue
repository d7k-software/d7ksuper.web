<template>
  <div id="profile-page">
    <div class="vx-row">
      <div class="vx-col w-full">
        <vx-card class="mt-base">
          <DxDataGrid
            :data-source="users"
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
            @row-inserting="newRecordBefore"
            @row-inserted="newRecord"
            @row-updated="editRecord"
            @row-removed="removeRecord"
            :allow-column-resizing="true"
            :column-auto-width="true"
            @exporting="onExporting"
          >
            <DxEditing
              :allow-updating="true"
              :allow-adding="true"
              :allow-deleting="true"
              mode="popup"
            >
              <DxPopup
                :show-title="true"
                :width="800"
                :height="600"
                title="Kullanıcı Bilgileri"
              />
              <DxForm>
                <DxItem :col-count="2" :col-span="2" item-type="group">
                  <DxItem data-field="firstName">
                    <DxRequiredRule />
                  </DxItem>
                  <DxItem data-field="lastName">
                    <DxRequiredRule />
                  </DxItem>
                  <DxItem data-field="email">
                    <DxRequiredRule />
                    <DxEmailRule />
                  </DxItem>

                  <DxItem data-field="password">
                    <DxRequiredRule />
                  </DxItem>
                  <DxItem data-field="phoneNumber">
                    <DxPatternRule
                      :pattern="phonePattern"
                      message="5551112233 şeklinde giriniz."
                    />
                  </DxItem>
                  <DxItem data-field="role.id">
                    <DxRequiredRule />
                  </DxItem>
                  <DxItem data-field="title">
                    <DxRequiredRule />
                  </DxItem>
                  <DxItem data-field="erpUserName" :visible="!d7kVeriTutma">
                    <DxRequiredRule />
                  </DxItem>
                  <DxItem data-field="erpPassword" :visible="!d7kVeriTutma">
                    <DxRequiredRule />
                  </DxItem>
                  <DxItem data-field="b2bCariCode" caption="B2B Cari Kodu" />
                  <DxItem data-field="b2bCariName" caption="B2B Cari Adı" />
                </DxItem>

                <DxItem
                  :col-count="2"
                  :col-span="2"
                  item-type="group"
                  caption="Aktivasyonlar"
                >
                  <DxItem data-field="isActive" />
                  <DxItem data-field="isVerification" />
                </DxItem>
              </DxForm>
            </DxEditing>
            <DxColumn data-field="customer.caption" caption="Firma" />
            <DxColumn data-field="firstName" caption="Ad" />
            <DxColumn data-field="lastName" caption="Soyad" />
            <DxColumn data-field="email" caption="E-Posta" />
            <DxColumn data-field="password" caption="Parola" />
            <DxColumn data-field="role.id" caption="Rol">
              <DxLookup
                :data-source="roles"
                value-expr="id"
                display-expr="caption"
              />
            </DxColumn>

            <DxColumn data-field="title" caption="Ünvan" />
            <DxColumn data-field="phoneNumber" caption="Telefon" />
            <DxColumn
              data-field="erpUserName"
              caption="ERP Username"
              :visible="!d7kVeriTutma"
            />
            <DxColumn
              data-field="erpPassword"
              caption="ERP Pass"
              :visible="!d7kVeriTutma"
            />
            <DxColumn data-field="b2bCariCode" caption="B2B Cari Kodu" />
            <DxColumn data-field="b2bCariName" caption="B2B Cari Adı" />

            <DxColumn data-field="isActive" caption="Aktif" :width="100" />
            <DxColumn
              data-field="isVerification"
              caption="Doğrulama"
              :width="120"
            />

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

import DxCheckBox from "devextreme-vue/check-box";
import { VueContext } from "vue-context";
import GrupPopup from "../grupPopup.vue"; //gruplar için ekleniyor.

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}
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
  },
  data() {
    return {
      phonePattern: "^5[0-9]{9}$",
      users: [],
      roles: [],
      pageSizes: [50, 100, 200, 500],
      filterBuilderPopupPosition: {
        of: window,
        at: "top",
        my: "top",
        offset: { y: 10 },
      },
      control: false,
      d7kVeriTutma: false,
    };
  },
  metaInfo() {
    return {
      title: "Kullanıcılar",
    };
  },
  async created() {
    await this.InitUsers();
    await this.InitRoles();
    await this.dataTutma();
  },
  methods: {
    async dataTutma() {
      var comp = localStorage.getItem("secilenFirmaKeyi");
      this.$http
        .get("v1/User/SelectedCompanyData?compKey=" + comp)
        .then((response) => {
          if (response.status == 200) {
            this.d7kVeriTutma = response.data.data;
          }
        })
        .catch((error) => {
          this.$vs.loading.close();
          this.$vs.notify({
            title: "Hata",
            text: error.response.data,
            color: "danger",
            position: "top-center",
          });
        });
    },
    async newRecordBefore(e) {
      this.$vs.loading();
      if (!this.control) {
        e.cancel = true;
        var response = await this.$http.get(
          "Management/CheckEmail?email=" + e.data.email
        );
        e.cancel = response.data;
        if (!response.data.succeeded) {
          this.$vs.loading.close();
          this.$vs.notify({
            title: "Kontrol",
            text: "Kontrol başarılı tekrar kaydet tuşuna dokunun.",
            color: "success",
            position: "top-center",
          });
          this.control = true;
        } else {
          this.$vs.loading.close();
          this.$vs.notify({
            title: "Hata",
            text: "E-Posta adresi kayıtlı lütfen değiştirin.",
            color: "danger",
            position: "top-center",
          });
        }
      }
    },
    async newRecord(e) {
      this.control = false;
      this.$vs.loading();

      if (!e.data.id.includes("-")) {
        this.editRecord(e);
        return;
      }

      let newRecordRequest = {
        Email: e.data.email,
        FirstName: e.data.firstName,
        LastName: e.data.lastName,
        ErpPassword: e.data.erpPassword,
        ErpStaffNo: "",
        ErpUserName: e.data.erpUserName,
        Gender: 0,
        IsActive: e.data.isActive || true,
        IsVerification: e.data.isVerification || true,
        Title: e.data.title,
        RoleId: e.data.role.id,
        ProfileImgUrl: "https://link.d7ksuper.com/linkal/user.png",
        PhoneNumber: e.data.phoneNumber,
        Password: e.data.password,
        B2BCariCode: e.data.b2bCariCode || "",
        B2BCariName: e.data.b2bCariName || "",
      };

      this.$http
        .post("Management/AddUser", newRecordRequest)
        .then((response) => {
          this.$vs.loading.close();
          this.$vs.notify({
            title: "Başarılı",
            text: "Kullanıcı kaydı başarılı.",
            color: "success",
            position: "top-center",
          });
          this.InitUsers();
        })
        .catch((error) => {
          this.$vs.loading.close();
          this.$vs.notify({
            title: "Hata",
            text: (error.response && error.response.data) || "Bir hata oluştu",
            color: "danger",
            position: "top-center",
          });
          this.InitUsers();
        });
    },
    async editRecord(e) {
      let newRecordRequest = {
        Id: e.data.id,
        Email: e.data.email,
        FirstName: e.data.firstName,
        LastName: e.data.lastName,
        ErpPassword: e.data.erpPassword,
        ErpStaffNo: "",
        ErpUserName: e.data.erpUserName,
        Gender: 0,
        IsActive: e.data.isActive || true,
        IsVerification: e.data.isVerification || true,
        Title: e.data.title,
        RoleId: e.data.role.id,
        ProfileImgUrl: "https://link.d7ksuper.com/linkal/user.png",
        PhoneNumber: e.data.phoneNumber,
        Password: e.data.password,
        B2BCariCode: e.data.b2bCariCode || "",
        B2BCariName: e.data.b2bCariName || "",
      };

      this.$vs.loading();
      this.$http
        .post("Management/UpdateUser", newRecordRequest)
        .then((response) => {
          this.$vs.loading.close();
          this.$vs.notify({
            title: "Başarılı",
            text: "Kullanıcı güncellendi.",
            color: "success",
            position: "top-center",
          });
          this.InitUsers();
        })
        .catch((error) => {
          this.$vs.loading.close();
          window.setTimeout(function () {
            e.component.cancelEditData();
          }, 0);
          this.$vs.notify({
            title: "Hata",
            text: (error.response && error.response.data) || "Bir hata oluştu",
            color: "danger",
            position: "top-center",
          });
          this.InitUsers();
        });
    },
    async removeRecord(e) {
      this.$vs.loading();
      this.$http
        .get("Management/DeleteUser?userId=" + e.data.id)
        .then((response) => {
          this.$vs.loading.close();
          this.$vs.notify({
            title: "Başarılı",
            text: "Kullanıcı silindi.",
            color: "success",
            position: "top-center",
          });
          this.InitUsers();
        })
        .catch((error) => {
          this.$vs.loading.close();
          this.$vs.notify({
            title: "Hata",
            text: (error.response && error.response.data) || "Bir hata oluştu",
            color: "danger",
            position: "top-center",
          });
          this.InitUsers();
        });
    },
    async InitUsers() {
      this.$vs.loading();
      try {
        var response = await this.$http.get("Management/MyUsers");
        if (response.status == 200) {
          this.users = response.data.data;
        } else {
          this.$vs.notify({
            title: "Hata",
            text: response.data,
            color: "danger",
            position: "top-center",
          });
        }
        this.$vs.loading.close();
      } catch (e) {
        this.$vs.loading.close();
        this.$vs.notify({
          title: "Hata",
          text: "Bir sorun oluştu lütfen daha sonra tekrar deneyiniz.",
          color: "danger",
          position: "top-center",
        });
      }
    },
    async InitRoles() {
      this.$vs.loading();
      this.control = false;
      try {
        var response = await this.$http.get("Management/MyRoles");
        if (response.status == 200) {
          this.roles = response.data;
        } else {
          this.$vs.notify({
            title: "Hata",
            text: response.data,
            color: "danger",
            position: "top-center",
          });
        }
        this.$vs.loading.close();
      } catch (e) {
        this.$vs.loading.close();
        this.$vs.notify({
          title: "Hata",
          text: "Bir sorun oluştu lütfen daha sonra tekrar deneyiniz.",
          color: "danger",
          position: "top-center",
        });
      }
    },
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
