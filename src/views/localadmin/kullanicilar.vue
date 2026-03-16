<template>
  <div class="vx-row">
    <div class="vx-col w-full">
      <div class="flex mb-4 justify-between items-center">
        <h3 class="font-semibold text-lg">Kullanıcılar</h3>
        <div class="flex gap-2">
          <vs-button color="success" type="border" @click="InitUsers">
            Listele
          </vs-button>
          <vs-button color="primary" type="filled" @click="openAddPopup">
            Kullanıcı Ekle
          </vs-button>
        </div>
      </div>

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
        :allow-column-resizing="true"
        :column-auto-width="true"
        @exporting="onExporting"
        height="67vh"
      >
        <DxColumn data-field="customer.caption" caption="Firma" />
        <DxColumn data-field="firstName" caption="Ad" />
        <DxColumn data-field="lastName" caption="Soyad" />
        <DxColumn data-field="email" caption="E-Posta" />
        <DxColumn
          data-field="password"
          caption="Parola"
          cell-template="passwordCell"
        />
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
        <template #passwordCell="{ data }">
          <div class="flex items-center">
            <p class="mb-0 mr-2">
              {{
                visiblePasswordRowId === data.data.id
                  ? data.data.password
                  : data.data.password
                  ? "********"
                  : ""
              }}
            </p>
            <vs-button
              type="flat"
              size="small"
              icon-pack="feather"
              :icon="
                visiblePasswordRowId === data.data.id
                  ? 'icon-eye-off'
                  : 'icon-eye'
              "
              @click="togglePasswordRow(data.data)"
            />
          </div>
        </template>

        <DxColumn
          data-field="isVerification"
          caption="Doğrulama"
          :width="120"
        />

        <DxColumn
          width="160px"
          caption="İşlemler"
          :allow-editing="false"
          cell-template="islem"
          fixedPosition="right"
        />

        <template #islem="{ data }">
          <div class="vx-row" style="margin: auto; width: 160px; float: left">
            <vx-tooltip
              text="Güncelle"
              style="margin-left: 5px; margin-right: 5px"
            >
              <vs-button
                radius
                size="small"
                color="primary"
                @click="openEditPopup(data.data)"
                type="filled"
                icon-pack="feather"
                icon="icon-edit"
              ></vs-button>
            </vx-tooltip>

            <vx-tooltip
              text="Sil"
              v-if="data.data.isActive"
              style="margin-left: 5px; margin-right: 5px"
            >
              <vs-button
                radius
                size="small"
                color="danger"
                @click="removeRecord({ data: data.data })"
                type="filled"
                icon-pack="feather"
                icon="icon-trash"
              ></vs-button>
            </vx-tooltip>
          </div>
        </template>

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

      <vs-popup
        :active.sync="isPopupVisible"
        :title="isEditMode ? 'Kullanıcı Güncelle' : 'Kullanıcı Ekle'"
      >
        <div class="p-4">
          <div class="vx-row">
            <div class="vx-col w-1/2 mb-3">
              <label>Ad</label>
              <vs-input v-model="form.firstName" class="w-full" />
            </div>
            <div class="vx-col w-1/2 mb-3">
              <label>Soyad</label>
              <vs-input v-model="form.lastName" class="w-full" />
            </div>
            <div class="vx-col w-1/2 mb-3">
              <label>E-Posta</label>
              <vs-input v-model="form.email" class="w-full" />
            </div>
            <div class="vx-col w-1/2 mb-3">
              <label>Parola</label>
              <vs-input
                v-model="form.password"
                type="password"
                class="w-full"
              />
            </div>
            <div class="vx-col w-1/2 mb-3">
              <label>Telefon</label>
              <vs-input v-model="form.phoneNumber" class="w-full" />
            </div>
            <div class="vx-col w-1/2 mb-3">
              <label>Ünvan</label>
              <vs-input v-model="form.title" class="w-full" />
            </div>
            <div class="vx-col w-1/2 mb-3">
              <label>Rol</label>
              <vs-select
                v-model="form.roleId"
                class="w-full"
                placeholder="Rol Seçiniz"
                autocomplete
              >
                <vs-select-item
                  v-for="r in roles"
                  :key="r.id"
                  :value="r.id"
                  :text="r.caption"
                />
              </vs-select>
            </div>
            <div class="vx-col w-1/2 mb-3" v-if="!d7kVeriTutma">
              <label>ERP Kullanıcı Adı</label>
              <vs-input v-model="form.erpUserName" class="w-full" />
            </div>
            <div class="vx-col w-1/2 mb-3" v-if="!d7kVeriTutma">
              <label>ERP Şifre</label>
              <vs-input
                v-model="form.erpPassword"
                type="password"
                class="w-full"
              />
            </div>
            <div class="vx-col w-1/2 mb-3">
              <label>B2B Cari Kodu</label>
              <vs-input v-model="form.b2bCariCode" class="w-full" />
            </div>
            <div class="vx-col w-1/2 mb-3">
              <label>B2B Cari Adı</label>
              <vs-input v-model="form.b2bCariName" class="w-full" />
            </div>
            <div class="vx-col w-1/2 mb-3 flex items-center">
              <vs-checkbox v-model="form.isActive">Aktif</vs-checkbox>
            </div>
            <div class="vx-col w-1/2 mb-3 flex items-center">
              <vs-checkbox v-model="form.isVerification">Doğrulama</vs-checkbox>
            </div>
          </div>

          <div class="mt-4 flex justify-end">
            <vs-button class="mr-2" type="border" @click="closePopup">
              Vazgeç
            </vs-button>
            <vs-button color="primary" type="filled" @click="savePopup">
              {{ isEditMode ? "Güncelle" : "Kaydet" }}
            </vs-button>
          </div>
        </div>
      </vs-popup>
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
      isPopupVisible: false,
      isEditMode: false,
      visiblePasswordRowId: null,
      form: {
        id: null,
        email: "",
        firstName: "",
        lastName: "",
        password: "",
        phoneNumber: "",
        title: "",
        roleId: null,
        isActive: true,
        isVerification: true,
        profileImgUrl: "https://link.d7ksuper.com/linkal/user.png",
        erpUserName: "",
        erpPassword: "",
        erpStaffNo: "",
        b2bCariCode: "",
        b2bCariName: "",
      },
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
    openAddPopup() {
      this.isEditMode = false;
      this.form = {
        id: null,
        email: "",
        firstName: "",
        lastName: "",
        password: "",
        phoneNumber: "",
        title: "",
        roleId: null,
        isActive: true,
        isVerification: true,
        profileImgUrl: "https://link.d7ksuper.com/linkal/user.png",
        erpUserName: "",
        erpPassword: "",
        erpStaffNo: "",
        b2bCariCode: "",
        b2bCariName: "",
      };
      this.isPopupVisible = true;
    },
    openEditPopup(user) {
      this.isEditMode = true;
      this.form = {
        id: user.id,
        email: user.email,
        firstName: user.firstName,
        lastName: user.lastName,
        password: user.password,
        phoneNumber: user.phoneNumber,
        title: user.title,
        roleId: user.role ? user.role.id : null,
        isActive: user.isActive,
        isVerification: user.isVerification,
        profileImgUrl:
          user.profileImgUrl || "https://link.d7ksuper.com/linkal/user.png",
        erpUserName: user.erpUserName,
        erpPassword: user.erpPassword,
        erpStaffNo: user.erpStaffNo || "",
        b2bCariCode: user.b2bCariCode || "",
        b2bCariName: user.b2bCariName || "",
      };
      this.isPopupVisible = true;
    },
    togglePasswordRow(row) {
      if (!row || !row.id) return;
      this.visiblePasswordRowId =
        this.visiblePasswordRowId === row.id ? null : row.id;
    },
    closePopup() {
      this.isPopupVisible = false;
    },
    async savePopup() {
      // Zorunlu alan kontrolleri
      if (!this.form.firstName) {
        this.$vs.notify({
          title: "Uyarı",
          text: "Ad zorunludur.",
          color: "warning",
          position: "top-center",
        });
        return;
      }

      if (!this.form.lastName) {
        this.$vs.notify({
          title: "Uyarı",
          text: "Soyad zorunludur.",
          color: "warning",
          position: "top-center",
        });
        return;
      }

      if (!this.form.email) {
        this.$vs.notify({
          title: "Uyarı",
          text: "E-posta zorunludur.",
          color: "warning",
          position: "top-center",
        });
        return;
      }

      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(this.form.email)) {
        this.$vs.notify({
          title: "Uyarı",
          text: "Geçerli bir e-posta adresi giriniz.",
          color: "warning",
          position: "top-center",
        });
        return;
      }

      if (!this.isEditMode && !this.form.password) {
        this.$vs.notify({
          title: "Uyarı",
          text: "Parola zorunludur.",
          color: "warning",
          position: "top-center",
        });
        return;
      }

      if (this.form.phoneNumber) {
        const phoneRegex = new RegExp(this.phonePattern);
        if (!phoneRegex.test(this.form.phoneNumber)) {
          this.$vs.notify({
            title: "Uyarı",
            text: "Telefon numarasını 5551112233 şeklinde giriniz.",
            color: "warning",
            position: "top-center",
          });
          return;
        }
      }

      if (!this.form.roleId) {
        this.$vs.notify({
          title: "Uyarı",
          text: "Rol seçimi zorunludur.",
          color: "warning",
          position: "top-center",
        });
        return;
      }

      if (!this.d7kVeriTutma) {
        if (!this.form.erpUserName) {
          this.$vs.notify({
            title: "Uyarı",
            text: "ERP kullanıcı adı zorunludur.",
            color: "warning",
            position: "top-center",
          });
          return;
        }
        if (!this.form.erpPassword) {
          this.$vs.notify({
            title: "Uyarı",
            text: "ERP şifre zorunludur.",
            color: "warning",
            position: "top-center",
          });
          return;
        }
      }

      this.$vs.loading();

      const payload = {
        Email: this.form.email,
        FirstName: this.form.firstName,
        LastName: this.form.lastName,
        Password: this.form.password,
        PhoneNumber: this.form.phoneNumber,
        Title: this.form.title,
        RoleId: this.form.roleId,
        IsActive: this.form.isActive,
        ProfileImgUrl:
          this.form.profileImgUrl ||
          "https://link.d7ksuper.com/linkal/user.png",
        ErpUserName: this.form.erpUserName,
        ErpPassword: this.form.erpPassword,
        ErpStaffNo: this.form.erpStaffNo,
        B2BCariCode: this.form.b2bCariCode,
        B2BCariName: this.form.b2bCariName,
      };

      if (this.isEditMode) {
        payload.Id = this.form.id;
      }

      const url = this.isEditMode
        ? "Management/UpdateUser"
        : "Management/AddUser";

      this.$http
        .post(url, payload)
        .then((response) => {
          this.$vs.loading.close();

          const res = response && response.data ? response.data : null;

          if (res && res.succeeded === false) {
            this.$vs.notify({
              title: "Hata",
              text: res.message || "Bir hata oluştu",
              color: "danger",
              position: "top-center",
            });
            return;
          }

          this.$vs.notify({
            title: "Başarılı",
            text:
              (res && res.message) ||
              (this.isEditMode
                ? "Kullanıcı güncellendi."
                : "Kullanıcı kaydı başarılı."),
            color: "success",
            position: "top-center",
          });
          this.isPopupVisible = false;
          this.InitUsers();
        })
        .catch((error) => {
          this.$vs.loading.close();

          const errData = error && error.response ? error.response.data : null;
          const msg =
            (errData && (errData.message || errData.error || errData)) ||
            "Bir hata oluştu";

          this.$vs.notify({
            title: "Hata",
            text: msg,
            color: "danger",
            position: "top-center",
          });
        });
    },
    async removeRecord(e) {
      this.$vs.dialog({
        type: "confirm",
        color: "danger",
        title: "Emin misiniz?",
        text: "Bu kullanıcıyı silmek istediğinize emin misiniz?",
        acceptText: "Evet",
        cancelText: "Vazgeç",
        accept: () => {
          this.$vs.loading();
          this.$http
            .get("Management/DeleteUser?userId=" + e.data.id)
            .then((response) => {
              this.$vs.loading.close();
              this.$vs.notify({
                title: "Başarılı",
                text: response.data.message,
                color: "success",
                position: "top-center",
              });
              this.InitUsers();
            })
            .catch((error) => {
              this.$vs.loading.close();
              this.$vs.notify({
                title: "Hata",
                text:
                  (error.response && error.response.data) || "Bir hata oluştu",
                color: "danger",
                position: "top-center",
              });
              this.InitUsers();
            });
        },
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
};
</script>

<style lang="scss">
@import "@/assets/scss/vuexy/pages/profile.scss";
</style>
