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
      phonePattern: "",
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
    };
  },

  async created() {},
  methods: {},
  mounted() {},
};
</script>

<style lang="scss">
@import "@/assets/scss/vuexy/pages/profile.scss";
</style>
