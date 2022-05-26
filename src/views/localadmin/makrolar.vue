<template>
  <div id="profile-page">
    <div class="vx-row">
      <div class="vx-col w-full">
        <vx-card class="mt-base">
          <vs-row>
            <vs-col
              vs-type="flex"
              vs-justify="left"
              vs-align="left"
              vs-w="6"
            ></vs-col>
            <vs-col vs-type="flex" vs-justify="right" vs-align="right" vs-w="6">
              <vs-row>
                <vs-col
                  vs-type="flex"
                  vs-justify="right"
                  vs-align="right"
                  vs-w="6"
                >
                  <vs-button
                    style="margin-right: 5px; margin-bottom: 10px"
                    color="success"
                    type="filled"
                    icon-pack="feather"
                    @click="syncMacros"
                    icon="icon-refresh-cw"
                    >Senkronize Et</vs-button
                  >
                </vs-col>
                <vs-col
                  vs-type="flex"
                  vs-justify="right"
                  vs-align="right"
                  vs-w="6"
                >
                  <vs-button
                    style="margin-right: 5px; margin-bottom: 10px"
                    color="success"
                    type="filled"
                    icon-pack="feather"
                    @click="addMacro"
                    icon="icon-plus"
                    >Makro Ekle</vs-button
                  >
                </vs-col>
              </vs-row>
              <br />
            </vs-col>

            <vs-col
              vs-type="flex"
              vs-justify="center"
              vs-align="center"
              vs-w="12"
            >
              <DxDataGrid
                :data-source="macros"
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
                <DxColumn data-field="caption" caption="Makro Adı" />
                <DxColumn data-field="macroKey" caption="Makro Anahtarı" />
                <DxColumn
                  data-field="component.caption"
                  caption="Bağlı Modül"
                />
                <DxColumn
                  data-field="macroText"
                  caption="Makro Metni"
                  width="%100"
                />
                <DxColumn
                  data-field="id"
                  caption="İşlemler"
                  width="120"
                  cell-template="detail-cell"
                />

                <template #detail-cell="{ data }">
                  <vs-row>
                    <vs-col
                      vs-type="flex"
                      vs-justify="center"
                      vs-align="center"
                      vs-w="6"
                    >
                      <vx-tooltip text="Düzenle">
                        <vs-button
                          radius
                          color="warning"
                          style="margin-left: 5px"
                          type="filled"
                          icon-pack="feather"
                          icon="icon-edit"
                          @click="showMacroEditor(data.data)"
                        ></vs-button>
                      </vx-tooltip>
                    </vs-col>
                    <vs-col
                      vs-type="flex"
                      vs-justify="center"
                      vs-align="center"
                      vs-w="6"
                    >
                      <vx-tooltip text="Sil">
                        <vs-button
                          radius
                          color="danger"
                          style="margin-left: 5px"
                          type="filled"
                          icon-pack="feather"
                          icon="icon-trash"
                          @click="deleteMacro(data.data)"
                        ></vs-button>
                      </vx-tooltip>
                    </vs-col>
                  </vs-row>
                </template>
                <DxSummary>
                  <DxTotalItem column="caption" summary-type="count" />
                </DxSummary>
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
                <DxPaging :page-size="15" />
              </DxDataGrid>
            </vs-col>
          </vs-row>
        </vx-card>
      </div>
    </div>
    <vs-popup
      fullscreen
      class="holamundo"
      title="Makro Editörü"
      :active.sync="showMacroEditorPopup"
    >
      <div>
        <vs-row>
          <vs-col vs-type="flex" vs-justify="center" vs-align="center" vs-w="6">
            <vs-input
              class="w-full"
              label="Makro Adı"
              icon-pack="feather"
              icon="icon-align-center"
              style="margin-right: 10px"
              placeholder="Kısa Açıklama X modülü için detay getirme gibi."
              v-model="selectedMacro.caption"
            />
          </vs-col>
          <vs-col vs-type="flex" vs-justify="center" vs-align="center" vs-w="6">
            <vs-input
              class="w-full"
              label="Makro Keyi"
              icon-pack="feather"
              icon="icon-shield"
              style="margin-left: 10px"
              placeholder="Boşluksuz ve türkçe karakter olmadan tekrar edemez"
              v-model="selectedMacro.macroKey"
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
            <codemirror
              v-model="selectedMacro.macroText"
              :options="editorSettings"
              class="w-full"
              style="margin-top: 10px"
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
            <vs-button
              style="margin-right: 5px; margin-bottom: 10px"
              color="success"
              type="filled"
              icon-pack="feather"
              @click="editMacro"
              icon="icon-save"
              >Makroyu Kaydet</vs-button
            >
            <br />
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
import DataSource from "devextreme/data/data_source";
import ArrayStore from "devextreme/data/array_store";
import { DxItem } from "devextreme-vue/form";
import vSelect from "vue-select";
import DxCheckBox from "devextreme-vue/check-box";
import { VueContext } from "vue-context";
import GrupPopup from "../grupPopup.vue"; //gruplar için ekleniyor.

import { codemirror } from "vue-codemirror";
import "codemirror/mode/vbscript/vbscript.js";
import "codemirror/lib/codemirror.css";
import "codemirror/theme/solarized.css";

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}
export default {
  props: ["url", "comp"],
  components: {
    "v-select": vSelect,
    DataSource,
    DxSummary,
    DxTotalItem,
    ArrayStore,
    DxRequiredRule,
    DxEmailRule,
    DxPatternRule,
    DxAsyncRule,
    codemirror,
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
      macros: [],
      macroSaveType: "insert",
      selectedMacro: {
        caption: "",
        macroAccessType: 1,
        macroKey: "",
        macroText: "",
      },
      showMacroEditorPopup: false,
      pageSizes: [15, 50, 100, 500],
      filterBuilderPopupPosition: {
        of: window,
        at: "top",
        my: "top",
        offset: { y: 10 },
      },
      editorSettings: {
        styleActiveLine: false,
        lineNumbers: true,
        tabSize: 6,
        mode: "text/vbscript",
        lineWrapping: true,
        theme: "solarized light",
        line: true,
      },
    };
  },
  metaInfo() {
    return {
      title: "Makrolar",
    };
  },
  async created() {
    await this.InitMacros();
  },
  methods: {
    showMacroEditor(data) {
      this.macroSaveType = "edit";
      this.showMacroEditorPopup = true;
      this.selectedMacro = data;
    },
    editMacro() {
      if (this.selectedMacro == null) {
        this.$vs.notify({
          title: "Hata",
          text: "Lütfen bir makro seçiniz.",
          color: "danger",
          position: "top-right",
        });
        return;
      }

      if (this.selectedMacro.macroKey == "") {
        this.$vs.notify({
          title: "Hata",
          text: "Lütfen makro anahtarını giriniz.",
          color: "danger",
          position: "top-right",
        });
        return;
      }

      if (this.selectedMacro.macroText == "") {
        this.$vs.notify({
          title: "Hata",
          text: "Lütfen makro içeriğini giriniz.",
          color: "danger",
          position: "top-right",
        });
        return;
      }

      if (this.selectedMacro.caption == "") {
        this.$vs.notify({
          title: "Hata",
          text: "Lütfen makro başlığını giriniz.",
          color: "danger",
          position: "top-right",
        });
        return;
      }
      this.$vs.loading();
      var endpoint = "Management/EditMacro";

      if (this.macroSaveType == "insert") {
        endpoint = "Management/AddMacro";
      } else {
        endpoint = "Management/EditMacro";
      }

      this.$http
        .post(endpoint, this.selectedMacro)
        .then((response) => {
          this.$vs.notify({
            title: "Bilgi",
            text: "Makro kaydedildi.",
            color: "success",
            position: "top-center",
          });
          this.InitMacros();
          this.showMacroEditorPopup = false;

          this.$vs.loading.close();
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
    addMacro() {
      this.macroSaveType = "insert";
      this.showMacroEditorPopup = true;
      this.selectedMacro = {
        caption: "",
        macroAccessType: 1,
        macroKey: "",
        macroText: "",
      };
    },
    deleteMacro(data) {
      let self = this;
      this.$vs.dialog({
        type: "confirm",
        color: "danger",
        title: `Macro Silme`,
        text: "Silmek istediğinizden eminmisiniz.",
        acceptText: "Sil",
        cancelText: "Vazgeç",
        accept: async () => {
          self.$vs.loading();
          var response = await self.$http.get(
            "Management/DeleteMacro?id=" + data.id
          );
          if (response.status == 200) {
            self.$vs.dialog({
              color: "success",
              title: "Başarılı",
              text: "Silme başarılı",
              acceptText: "Kapat",
              accept: null,
            });
            await self.InitMacros();
          } else {
            self.$vs.dialog({
              color: "danger",
              title: "Hata",
              text: "Silme başarısız",
              acceptText: "Kapat",
              accept: null,
            });
          }
          self.$vs.loading.close();
        },
      });
    },
    async InitMacros() {
      this.$vs.loading();
      try {
        var response = await this.$http.get("Management/MyMacros");
        if (response.status == 200) {
          this.macros = response.data;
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
    syncMacros() {
      this.$vs.notify({
        title: "Uyarı",
        text: "Aktif değil",
        color: "danger",
        position: "top-center",
      });

      // this.$vs.loading();
      // this.$http
      //   .post("Management/MacroSyncs")
      //   .then((response) => {
      //     this.$vs.notify({
      //       title: "Bilgi",
      //       text: "Makrolar başarıyla eşitlendi.",
      //       color: "success",
      //       position: "top-center",
      //     });
      //     this.$vs.loading.close();
      //   })
      //   .catch((error) => {
      //     this.$vs.loading.close();
      //     this.$vs.notify({
      //       title: "Hata",
      //       text: error.response.data,
      //       color: "danger",
      //       position: "top-center",
      //     });
      //   });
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
