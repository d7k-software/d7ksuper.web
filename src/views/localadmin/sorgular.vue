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
                @click="showQueryEditor()"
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
                :data-source="queries"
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
                <DxColumn data-field="caption" caption="Sorgu Adı" />
                <DxColumn data-field="queryKey" caption="Sorgu Anahtarı" />
                <DxColumn data-field="component.caption" caption="Modül Adı" />
                <DxColumn data-field="company.caption" caption="Şirket Adı" />
                <DxColumn data-field="user.fullName" caption="Kullanıcı Adı" />
                <DxColumn
                  data-field="queryText"
                  caption="Sorgu Metni"
                  width="%100"
                />
                <DxColumn
                  data-field="id"
                  caption="İşlemler"
                  width="160"
                  cell-template="detail-cell"
                />

                <template #detail-cell="{ data }">
                  <vs-row>
                    <vs-col
                      vs-type="flex"
                      vs-justify="center"
                      vs-align="center"
                      vs-w="4"
                    >
                      <vx-tooltip text="İncele">
                        <vs-button
                          radius
                          color="success"
                          style="margin-left: 5px"
                          type="filled"
                          icon-pack="feather"
                          icon="icon-eye"
                          @click="showQueryDetail(data.data)"
                        ></vs-button>
                      </vx-tooltip>
                    </vs-col>

                    <vs-col
                      vs-type="flex"
                      vs-justify="center"
                      vs-align="center"
                      vs-w="4"
                    >
                      <vx-tooltip text="Düzenle">
                        <vs-button
                          radius
                          color="warning"
                          style="margin-left: 5px"
                          type="filled"
                          icon-pack="feather"
                          icon="icon-edit"
                          @click="showQueryEditor(data.data)"
                        ></vs-button>
                      </vx-tooltip>
                    </vs-col>

                    <vs-col
                      vs-type="flex"
                      vs-justify="center"
                      vs-align="center"
                      vs-w="4"
                    >
                      <vx-tooltip text="Sil">
                        <vs-button
                          radius
                          color="danger"
                          style="margin-left: 5px"
                          type="filled"
                          icon-pack="feather"
                          icon="icon-trash"
                          @click="deleteQuery(data.data)"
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
      title="Sorgu Sonucu"
      :active.sync="queryResultPopupActive"
    >
      <DxDataGrid :data-source="dataSourceQueryResult" :show-borders="true" />
    </vs-popup>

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
              :readonly="saveType == 'edit'"
              icon="icon-shield"
              style="margin-left: 10px"
              placeholder="Boşluksuz ve türkçe karakter olmadan tekrar edemez"
              v-model="selectedQuery.queryKey"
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
                style="min-height: 290px; width: %100; color: black"
                v-model="selectedQuery.queryText"
              ></textarea>
            </div>
          </vs-col>
        </vs-row>

        <vs-row>
          <vs-col vs-type="flex" vs-justify="left" vs-align="left" vs-w="2">
            <vs-button
              color="primary"
              type="border"
              @click="runQuery"
              icon-pack="feather"
              icon="icon-play"
              >Sorguyu Çalıştır</vs-button
            >
          </vs-col>
          <vs-col
            vs-type="flex"
            vs-justify="center"
            vs-align="center"
            vs-w="8"
            style="align-items: center"
          >
            <label style="color: black"
              >Parametre belirtmek için <b>@</b> işareti ile başlayıp türkçe
              karakter içermeden büyük harfler ile belirtmelisiniz. &nbsp;
              <b>@TARIH &nbsp;</b> &nbsp; <b> @PARAMETRE &nbsp;</b>&nbsp;
              <b>@KRITER1 &nbsp;</b>&nbsp; <b>@KRITER2 &nbsp;</b>&nbsp;
              gibi...</label
            >
          </vs-col>
          <vs-col vs-type="flex" vs-justify="right" vs-align="right" vs-w="2">
            <vs-button
              color="primary"
              type="filled"
              @click="addCompanyNameParams"
              >Şirket Adı Parametresi</vs-button
            >
          </vs-col>
        </vs-row>
        <br />
      </div>
    </vs-popup>

    <vs-popup
      fullscreen
      class="holamundo"
      title="Sorgu Detayı"
      :active.sync="showQueryDetailPopupActive"
    >
      <div>
        <vs-row>
          <vs-col vs-type="flex" vs-justify="center" vs-align="center" vs-w="6">
            <vs-input
              class="w-full"
              label="Sorgu Adı"
              icon-pack="feather"
              readonly
              icon="icon-align-center"
              style="margin-right: 10px"
              placeholder="Kısa Açıklama X modülü için detay getirme gibi."
              v-model="selectedQuery.caption"
            />
          </vs-col>
          <vs-col vs-type="flex" vs-justify="center" vs-align="center" vs-w="6">
            <vs-input
              readonly
              class="w-full"
              label="Sorgu Keyi"
              icon-pack="feather"
              icon="icon-shield"
              style="margin-left: 10px"
              placeholder="Boşluksuz ve türkçe karakter olmadan tekrar edemez"
              v-model="selectedQuery.queryKey"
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
                readonly
                class="vs-textarea"
                style="min-height: 290px; width: %100; color: black"
                v-model="selectedQuery.queryText"
              ></textarea>
            </div>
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
import DataSource from "devextreme/data/data_source";
import ArrayStore from "devextreme/data/array_store";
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
    DataSource,
    ArrayStore,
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
        queryText: "",
        caption: "",
        queryKey: "",
      },
      dataSourceQueryResult: new DataSource({
        store: new ArrayStore({
          data: null,
          key: "ID",
        }),
      }),
      queries: [],
      saveType: "insert",
      showQueryDetailPopupActive: false,
      showQueryEditorPopupActive: false,
      queryResultPopupActive: false,
      pageSizes: [15, 50, 100, 500],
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
    await this.InitQueries();
  },
  methods: {
    runQuery() {
      this.queryResultPopupActive = true;
      this.$vs.loading();
      let queryRequestModel = {
        queryText: this.selectedQuery.queryText,
      };

      this.$http
        .post("Dynamic/TestQuery", queryRequestModel)
        .then((response) => {
          console.log(response.data);
          this.dataSourceQueryResult = new DataSource({
            store: new ArrayStore({
              data: JSON.parse(response.data.data),
              key: "ID",
            }),
          });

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
    showQueryEditor(data) {
      this.showQueryEditorPopupActive = true;
      if (data == null) {
        this.saveType = "insert";
        this.selectedQuery = {
          queryText: "",
          caption: "",
          queryKey: "",
        };
      } else {
        this.saveType = "edit";
        this.selectedQuery = data;
      }
    },
    showQueryDetail(data) {
      this.showQueryDetailPopupActive = true;
      this.selectedQuery = data;
    },
    saveQuery() {
      if (this.saveType == "insert") {
        //insert
      } else {
        //edit
      }
    },
    deleteQuery() {
      this.$vs.notify({
        title: "Uyarı",
        text: "Silme işlemleri için platform yöneticinizle iletişime geçiniz.",
        color: "warning",
        position: "top-center",
      });
    },
    addCompanyNameParams() {
      this.selectedQuery.queryText += " {Company_Name} ";
    },
    async InitQueries() {
      this.$vs.loading();
      try {
        var response = await this.$http.get("Management/MyQueries");
        if (response.status == 200) {
          this.queries = response.data;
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

<style>
.vs-input--label {
  font-size: 0.85rem;
  color: rgba(0, 0, 0, 0.7);
  font-weight: bold;
}
.con-vs-popup.fullscreen .vs-popup {
  width: 100%;
  height: auto;
}
</style>
