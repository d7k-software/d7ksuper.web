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
                @click="
                  {
                    {
                      addTpye = 'insert';
                      addPermissionPopupActive = true;
                    }
                  }
                "
                >Rol Oluştur</vs-button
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
                <DxColumn data-field="caption" caption="Rol" />

                <DxColumn
                  :width="130"
                  data-field="id"
                  caption="İşlemler"
                  cell-template="process-cell"
                />

                <template #process-cell="{ data }">
                  <vs-row>
                    <vs-col
                      vs-type="flex"
                      vs-justify="center"
                      vs-align="center"
                      vs-w="6"
                    >
                      <vx-tooltip text="İzinleri Görüntüle">
                        <vs-button
                          style="margin-left: 5px"
                          radius
                          color="warning"
                          type="filled"
                          icon-pack="feather"
                          icon="icon-eye"
                          @click="showPermissionPopup(data.data)"
                        ></vs-button>
                      </vx-tooltip>
                    </vs-col>

                    <vs-col
                      vs-type="flex"
                      vs-justify="center"
                      vs-align="center"
                      vs-w="6"
                    >
                      <vx-tooltip text="Rolü Sil">
                        <vs-button
                          style="margin-left: 5px"
                          radius
                          color="danger"
                          type="filled"
                          icon-pack="feather"
                          icon="icon-trash"
                          @click="removeRole(data.data)"
                        ></vs-button>
                      </vx-tooltip>
                    </vs-col>
                  </vs-row>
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
      class="holamundo"
      :title="showPermissionTitle"
      :active.sync="showPermissionPopupActive"
    >
      <div>
        <vs-row>
          <vs-col vs-type="flex" vs-justify="center" vs-align="center" vs-w="8">
            <v-select
              :options="customPermissions"
              label="caption"
              class="w-full"
              :filterable="true"
              v-model="selectedRolePermission"
              placeholder="Eklemek İzin Seçiniz"
            >
              <template slot="no-options"> İzin bulunamadı.. </template>
            </v-select>
          </vs-col>
          <vs-col vs-type="flex" vs-justify="right" vs-align="right" vs-w="4">
            <vs-button
              color="primary"
              type="border"
              icon-pack="feather"
              icon="icon-plus"
              @click="addRolePermission"
              >Seçili İzni Ekle</vs-button
            >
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
            <vs-list>
              <vs-list-item
                v-for="(item, index, id) in rolePermissions"
                :key="id"
                :title="item.caption"
              >
                <vs-button
                  color="danger"
                  type="filled"
                  icon-pack="feather"
                  icon="icon-trash"
                  @click="removeRolePermission(item)"
                  >Sil</vs-button
                >
              </vs-list-item>
            </vs-list>
          </vs-col>
        </vs-row>
        <br />
      </div>
    </vs-popup>

    <vs-popup
      class="holamundo"
      :title="addPermissionTitle"
      :active.sync="addPermissionPopupActive"
    >
      <div>
        <vs-row>
          <vs-col vs-type="flex" vs-justify="center" vs-align="center" vs-w="8">
            <v-select
              :options="permissions"
              label="caption"
              class="w-full"
              :filterable="true"
              v-model="selectedTempPermission"
              placeholder="Eklemek İzin Seçiniz"
            >
              <template slot="no-options"> İzin bulunamadı.. </template>
            </v-select>
          </vs-col>
          <vs-col vs-type="flex" vs-justify="right" vs-align="right" vs-w="4">
            <vs-button
              color="primary"
              type="border"
              icon-pack="feather"
              icon="icon-plus"
              @click="addTempPermission"
              >Seçili İzni Ekle</vs-button
            >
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
            <vs-list>
              <vs-list-item
                v-for="(item, index, id) in tempPermissions"
                :key="id"
                :title="item.caption"
              >
                <vs-button
                  color="danger"
                  type="filled"
                  icon-pack="feather"
                  icon="icon-trash"
                  @click="removeTempPermission(item)"
                  >Sil</vs-button
                >
              </vs-list-item>
            </vs-list>
          </vs-col>
        </vs-row>
        <br />
        <vs-row>
          <vs-col vs-type="flex" vs-justify="center" vs-align="center" vs-w="8">
            <vs-input
              v-model="tempRoleName"
              class="w-full"
              placeholder="Rol Adı Giriniz"
            />
          </vs-col>
          <vs-col vs-type="flex" vs-justify="right" vs-align="right" vs-w="4">
            <vs-button
              color="primary"
              type="border"
              icon-pack="feather"
              icon="icon-save"
              @click="saveTempPermission"
              >Rolü Kaydet</vs-button
            >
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
      selectedRolePermission: null,

      addTpye: "insert",
      selectedPermission: null,
      selectedTempPermission: null,
      showPermissionTitle: "",
      rolePermissions: [],
      customPermissions: [],
      addPermissionTitle: "Rol Ekle",
      selectedRole: null,
      showPermissionPopupActive: false,
      addPermissionPopupActive: false,
      permissions: [],
      tempPermissions: [],
      tempRoleName: "",
      roles: [],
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
      title: "Roller",
    };
  },
  async created() {
    await this.InitRoles();
    await this.InitPermissions();
  },
  methods: {
    //#region Roller
    removeRole(data) {
      this.$vs.dialog({
        type: "confirm",
        color: "danger",
        title: `Rol Silme`,
        text: "Rolü silmek istediğinize emin misiniz?",
        acceptText: "Sil",
        cancelText: "Vazgeç",
        accept: async () => {
          this.$vs.loading();

          this.$http
            .get("Management/DeleteRole?roleId=" + data.id)
            .then((response) => {
              this.$vs.notify({
                title: "Başarılı",
                text: "Rol silme başarılı.",
                color: "success",
                position: "top-center",
              });
              this.InitRoles();
            })
            .catch((error) => {
              this.$vs.notify({
                title: "Hata",
                text: error.response.data,
                color: "danger",
                position: "top-center",
              });
              this.InitRoles();
            });
        },
      });
    },
    //#endregion

    //#region izinler

    async showPermissionPopup(data) {
      this.rolePermissions = [];
      this.selectedRole = data;
      this.showPermissionPopupActive = true;
      this.showPermissionTitle = data.caption + " İzinleri";
      await this.InitPermissionsByRoleId(data.id);
    },
    addRolePermission() {
      if (this.selectedRolePermission != null) {
        if (this.rolePermissions == null) {
          this.rolePermissions = [];
        }
        var items = this.rolePermissions.filter(
          (s) => s.permissionKey == this.selectedRolePermission.permissionKey
        );

        if (items.length == 0) {
          this.rolePermissions.push(this.selectedRolePermission);

          this.$vs.loading();

          let createRoleRequest = {
            name: this.selectedRole.caption,
            permissions: [],
          };

          this.rolePermissions.forEach((item) => {
            createRoleRequest.permissions.push(item);
          });

          this.$http
            .post("Management/EditRole", createRoleRequest)
            .then((response) => {
              this.$vs.notify({
                title: "Başarılı",
                text: "Rol kaydı başarılı.",
                color: "success",
                position: "top-center",
              });
              this.InitRoles();
              this.InitPermissionsByRoleId(this.selectedRole.id);
            })
            .catch((error) => {
              this.$vs.notify({
                title: "Hata",
                text: error.response.data,
                color: "danger",
                position: "top-center",
              });
              this.InitRoles();
            });
        } else {
          this.$vs.notify({
            title: "Uyarı",
            text: "Daha önce eklenmiş izin tekrar eklenemez.",
            color: "warning",
            position: "top-center",
          });
        }
        this.selectedRolePermission = null;
      }
    },
    async removeRolePermission(item) {
      this.$vs.dialog({
        type: "confirm",
        color: "danger",
        title: `Rol Silme`,
        text: "İzni silmek istediğinize emin misiniz?",
        acceptText: "Sil",
        cancelText: "Vazgeç",
        accept: async () => {
          this.$vs.loading();

          this.$http
            .get(
              "Management/DeletePermissionsByRoleId?roleId=" +
                this.selectedRole.id +
                "&permissionId=" +
                item.id
            )
            .then((response) => {
              this.$vs.notify({
                title: "Başarılı",
                text: "İzin silme başarılı.",
                color: "success",
                position: "top-center",
              });
              this.InitPermissionsByRoleId(this.selectedRole.id);
            })
            .catch((error) => {
              this.$vs.notify({
                title: "Hata",
                text: error.response.data,
                color: "danger",
                position: "top-center",
              });
              this.InitPermissionsByRoleId(this.selectedRole.id);
            });
        },
      });
    },
    //#endregion

    //#region YENİ ROL EKLEME
    addTempPermission() {
      if (this.selectedTempPermission != null) {
        if (this.tempPermissions == null) {
          this.tempPermissions = [];
        }
        var items = this.tempPermissions.filter(
          (s) => s.permissionKey == this.selectedTempPermission.permissionKey
        );
        if (items.length == 0) {
          this.tempPermissions.push(this.selectedTempPermission);
        } else {
          this.$vs.notify({
            title: "Uyarı",
            text: "Daha önce eklenmiş izin tekrar eklenemez.",
            color: "warning",
            position: "top-center",
          });
        }
        this.selectedTempPermission = null;
      } else {
        this.$vs.notify({
          title: "Uyarı",
          text: "Lütfen önce izin seçiniz.",
          color: "warning",
          position: "top-center",
        });
      }
    },
    removeTempPermission(item) {
      var index = this.tempPermissions.indexOf(item);
      if (index !== -1) {
        this.tempPermissions.splice(index, 1);
      }
    },
    saveTempPermission() {
      if (this.tempRoleName == "" || this.tempRoleName.length == 0) {
        this.$vs.notify({
          title: "Uyarı",
          text: "Lütfen rol adı giriniz.",
          color: "warning",
          position: "top-center",
        });
        return;
      }

      if (this.tempPermissions != null && this.tempPermissions.length > 0) {
        this.$vs.loading();

        let createRoleRequest = {
          name: this.tempRoleName,
          permissions: [],
        };

        this.tempPermissions.forEach((item) => {
          createRoleRequest.permissions.push(item);
        });

        this.$http
          .post("Management/CreateRole", createRoleRequest)
          .then((response) => {
            this.$vs.notify({
              title: "Başarılı",
              text: "Rol kaydı başarılı.",
              color: "success",
              position: "top-center",
            });
            this.InitRoles();
            this.addPermissionPopupActive = false;
            this.tempPermissions = null;
            this.tempRoleName = "";
          })
          .catch((error) => {
            this.$vs.notify({
              title: "Hata",
              text: error.response.data,
              color: "danger",
              position: "top-center",
            });
            this.InitRoles();
          });
      } else {
        this.$vs.notify({
          title: "Uyarı",
          text: "Lütfen önce izin ekleyiniz.",
          color: "warning",
          position: "top-center",
        });
      }
    },
    //#endregion YENİ ROL EKLEME

    //#region GENEL
    async InitRoles() {
      this.$vs.loading();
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
    async InitPermissions() {
      this.$vs.loading();
      try {
        var response = await this.$http.get("Management/MyRolePermissions");
        if (response.status == 200) {
          this.permissions = response.data;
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
    async InitPermissionsByRoleId(roleId) {
      this.$vs.loading();
      try {
        var response = await this.$http.get(
          "Management/GetPermissionsByRoleId?roleId=" + roleId
        );
        if (response.status == 200) {
          this.rolePermissions = response.data;

          var customPermissions = [];
          this.permissions.forEach((item) => {
            var foundedPermission = this.rolePermissions.filter(
              (s) => s.permissionKey == item.permissionKey
            )[0];

            if (foundedPermission == null) {
              customPermissions.push(item);
            }
          });

          this.customPermissions = customPermissions;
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
