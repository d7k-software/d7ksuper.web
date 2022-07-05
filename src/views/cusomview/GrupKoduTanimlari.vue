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
            @row-inserted="newRecord"
            @row-updated="editRecord"
            @row-removed="removeRecord"
            :allow-column-resizing="true"
            :column-auto-width="true"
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
                  <DxItem data-field="reftexT01">
                    <DxRequiredRule />
                  </DxItem>
                  <DxItem data-field="reftexT02">
                    <DxRequiredRule />
                  </DxItem>
                  <DxItem data-field="reftexT03">
                    <DxRequiredRule />
                  </DxItem>
                  <DxItem data-field="reftexT04">
                    <DxRequiredRule />
                    <DxEmailRule />
                  </DxItem>
                  <DxItem data-field="reftexT05">
                    <DxPatternRule
                      :pattern="phonePattern"
                      message="5551112233 şeklinde giriniz."
                    />
                  </DxItem>
                </DxItem>
              </DxForm>
            </DxEditing>
            <DxColumn data-field="reftexT01" caption="Rol" />
            <DxColumn data-field="reftexT02" caption="Ad" />
            <DxColumn data-field="reftexT03" caption="Soyad" />
            <DxColumn data-field="reftexT04" caption="E-Posta" />
            <DxColumn data-field="reftexT05" caption="Telefon" />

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

    <div class="vx-row">
      <div class="vx-col w-full">
        <vx-card class="mt-base">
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
            @row-inserted="newRecord"
            @row-updated="editRecord"
            @row-removed="removeRecord"
            :allow-column-resizing="true"
            :column-auto-width="true"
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
                  <DxItem data-field="reftexT01">
                    <DxRequiredRule />
                  </DxItem>
                  <DxItem data-field="reftexT02">
                    <DxRequiredRule />
                  </DxItem>
                  <DxItem data-field="reftexT03">
                    <DxRequiredRule />
                  </DxItem>
                  <DxItem data-field="reftexT04">
                    <DxRequiredRule />
                    <DxEmailRule />
                  </DxItem>
                  <DxItem data-field="reftexT05">
                    <DxPatternRule
                      :pattern="phonePattern"
                      message="5551112233 şeklinde giriniz."
                    />
                  </DxItem>
                </DxItem>
              </DxForm>
            </DxEditing>
            <DxColumn data-field="reftexT01" caption="Rol" />
            <DxColumn data-field="reftexT02" caption="Ad" />
            <DxColumn data-field="reftexT03" caption="Soyad" />
            <DxColumn data-field="reftexT04" caption="E-Posta" />
            <DxColumn data-field="reftexT05" caption="Telefon" />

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
      role: "Proforma Mail Listesi",
      phonePattern: "^5[0-9]{9}$",
      users: [],
      dataSource: [],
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

  async created() {
    await this.InitUsers();
    await this.SelectRole();
  },
  methods: {
    async InitUsers() {
      this.$vs.loading();
      try {
        var response = await this.$http.get("GenelAmacli/GetAll");
        if (response.status == 200) {
          this.users = response.data;
          // console.log(this.users);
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
    async newRecord(e) {
      this.$vs.loading();

      let newRecordRequest = {
        REFTEXT01: this.role,
        REFTEXT02: e.data.reftexT02,
        REFTEXT03: e.data.reftexT03,
        REFTEXT04: e.data.reftexT04,
        REFTEXT05: e.data.reftexT05,
        REFTEXT06: "",
        REFTEXT07: "",
        REFTEXT08: "",
        REFTEXT09: "",
        REFTEXT10: "",
      };

      this.$http
        .post("GenelAmacli/Create", newRecordRequest)
        .then((response) => {
          this.$vs.notify({
            title: "Başarılı",
            text: "Kullanıcı kaydı başarılı.",
            color: "success",
            position: "top-center",
          });
          this.$vs.loading.close();
        })
        .catch((error) => {
          this.$vs.notify({
            title: "Hata",
            text: error.response.data,
            color: "danger",
            position: "top-center",
          });
          this.$vs.loading.close();
        });
    },

    async editRecord(e) {
      this.$vs.loading();

      let newRecordRequest = {
        id: e.data.id,
        REFTEXT01: e.data.reftexT01,
        REFTEXT02: e.data.reftexT02,
        REFTEXT03: e.data.reftexT03,
        REFTEXT04: e.data.reftexT04,
        REFTEXT05: e.data.reftexT05,
        REFTEXT06: "",
        REFTEXT07: "",
        REFTEXT08: "",
        REFTEXT09: "",
        REFTEXT10: "",
      };

      this.$http
        .put("GenelAmacli/Update", newRecordRequest)
        .then((response) => {
          this.$vs.notify({
            title: "Başarılı",
            text: "Kullanıcı güncellendi.",
            color: "success",
            position: "top-center",
          });
          this.InitUsers();
        })
        .catch((error) => {
          window.setTimeout(function () {
            e.component.cancelEditData();
          }, 0);
          this.$vs.notify({
            title: "Hata",
            text: error.response.data,
            color: "danger",
            position: "top-center",
          });
          this.InitUsers();
        });
    },

    async removeRecord(e) {
      this.$vs.loading();
      this.$http
        .delete("GenelAmacli/Delete?id=" + e.data.id)
        .then((response) => {
          this.$vs.notify({
            title: "Başarılı",
            text: "Kullanıcı silindi.",
            color: "success",
            position: "top-center",
          });
          this.InitUsers();
        })
        .catch((error) => {
          this.$vs.notify({
            title: "Hata",
            text: error.response.data,
            color: "danger",
            position: "top-center",
          });
          this.InitUsers();
        });
    },

    async SelectRole() {
      this.$vs.loading();
      try {
        // bu kısımda 2 li denetim mevcut GetByRef02 içeri 2 parametre alıyr ref01 ve ref02 kontrolü var
        var response = await this.$http.get(
          "GenelAmacli/GetByRef02?ref01=" + this.role + "&ref02=Ahmet"
        );
        if (response.status == 200) {
          this.dataSource = response.data;
          // console.log(this.users);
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
  },
  mounted() {},
};
</script>

<style lang="scss">
@import "@/assets/scss/vuexy/pages/profile.scss";
</style>
