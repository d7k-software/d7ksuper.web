<template>
  <div>
    <div class="vx-row">
      <div class="vx-col w-full">
        <vs-tabs v-model="tabIndex" alignment="fixed">
          <vs-tab label="Bekleyenler Listesi" vs-label="List">
            <div class="vx-row">
              <div class="vx-col w-full">
                <DxDataGrid
                  :data-source="dataSource"
                  height="650px"
                  :word-wrap-enabled="true"
                  :show-borders="true"
                  :show-row-lines="true"
                  :row-alternation-enabled="true"
                  :allow-column-reordering="true"
                  :allow-column-resizing="true"
                  :column-auto-width="true"
                  :remote-operations="false"
                  column-resizing-mode="widget"
                  :column-min-width="50"
                >
                  <DxPager :allowed-page-sizes="pageSizes" :show-page-size-selector="true" />
                  <DxPaging :page-size="50" />
                  <DxColumnFixing :enabled="true" />
                  <DxColumnChooser :enabled="true" />
                  <DxGroupPanel :visible="true" />
                  <DxHeaderFilter :visible="true" />
                  <DxFilterRow :visible="true" />
                  <DxFilterPanel :visible="true" />
                  <DxGrouping :auto-expand-all="true" />
                  <DxExport :enabled="true" :allow-export-selected-data="true" />
                  <DxEditing
                    :allow-updating="true"
                    :allow-adding="false"
                    :allow-deleting="false"
                    mode="cell"
                  />
                  <DxSelection mode="single" :allowSelectAll="true" :width="40" />
                  <DxColumn data-field="JOBNO" caption="Sipariş No" :allow-editing="false" />
                  <DxColumn data-field="VARDIYA" caption="Vardiya Bilgisi" :allow-editing="false" />

                  <DxColumn
                    :width="120"
                    :fixed="true"
                    caption="İşlemler"
                    fixedPosition="right"
                    cellTemplate="cariKartTemplate"
                  ></DxColumn>

                  <template #cariKartTemplate="{ data }">
                    <div class="vx-row">
                      <div class="vx-col sm:w-1/2 w-full">
                        <vs-button
                          style="
                  padding: 0.15rem 2rem !important;
                  padding-left: 0px !important;
                  background-color: #6c7b8b !important;
                  width: 40px;
                "
                          @click="detayGetir(data)"
                        >
                          <vx-tooltip text="Düzenle" style="text-align: center; margin: auto">
                            <vs-avatar style="height: 100%" icon-pack="feather" icon="icon-send" />
                          </vx-tooltip>
                        </vs-button>
                      </div>
                    </div>
                  </template>
                </DxDataGrid>
              </div>
            </div>
            <div class="vx-row" style="margin-top: 10px">
              <div class="vx-col w-full"></div>
            </div>
          </vs-tab>
          <vs-tab label="Onayla" vs-label="Edit">
            <div class="vx-row" style="margin-top: 10px">
              <div class="vx-col w-full"></div>
            </div>
          </vs-tab>
        </vs-tabs>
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
  DxTotalItem,
  DxSummary,
  DxSorting,
  DxRowDragging
} from "devextreme-vue/data-grid";
import moment from "moment";
import DataSource from "devextreme/data/data_source";
import ArrayStore from "devextreme/data/array_store";
import DxDateBox from "devextreme-vue/date-box";
import vSelect from "vue-select";
import notify from "devextreme/ui/notify";

export default {
  components: {
    vSelect,
    DxDateBox,
    DxRowDragging,
    DataSource,
    ArrayStore,
    moment,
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
    DxTotalItem,
    DxSummary,
    DxSorting,
    notify
  },
  data() {
    return {
      tabIndex: 0,
      pageSizes: [50, 100, 200, 500],
      languages: lang,
      dataSource: new DataSource({
        store: new ArrayStore({
          data: null
        })
      })
    };
  },
  created() {},
  methods: {
    async getJobs() {
      this.dataSource = new DataSource({
        store: new ArrayStore({
          data: null
        })
      });
      this.detaySource = [];
      this.kriterler1 = {
        queryKey: "OperasyonKayıtJobNoGetir"
      };
      await this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then(response => {
          this.$vs.loading.close();
          if (response.status == 200) {
            this.$vs.notify({
              title: "Başarılı",
              text: "İşlem Başarılıdır.",
              color: "success",
              position: "top-center"
            });
            var satirlar = JSON.parse(response.data.data.dataJson);

            satirlar.forEach(or => {
              this.dataSource
                .store()
                .insert(or)
                .then(() => this.dataSource.reload());
            });
          }
        })
        .catch(error => {
          this.$vs.loading.close();
          this.$vs.notify({
            title: "Hata",
            text: error.response.data.Message,
            color: "red",
            position: "top-center"
          });
        });
    }
  }
};
</script>