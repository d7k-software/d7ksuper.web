<template>
  <div>
    <div class="vx-row">
      <div class="vx-col w-full lg:w-4/12"></div>
      <div class="vx-col w-full lg:w-2/12 mt-1"></div>
      <div class="vx-col w-full lg:w-2/12"></div>
    </div>
    <div class="vx-row">
      <div class="vx-col w-full">
        <b-tabs horizontal v-model="tabIndex">
          <b-tab title="İş Emirleri" @click="turnBack()">
            <div class="vx-row">
              <div class="vx-col w-full lg:w-10/12"></div>
              <div class="vx-col w-full lg:w-2/12">
                <vs-button
                  color="success"
                  icon="icon-print"
                  icon-pack="feather"
                  class="w-full mt-3"
                  @click="listele()"
                  >LİSTELE
                </vs-button>
              </div>
              <div class="vx-col w-full lg:w-2/12"></div>
            </div>
            <div class="vx-row mt-2">
              <div class="vx-col w-full">
                <DxDataGrid
                  :data-source="dataSource"
                  height="60vh"
                  :word-wrap-enabled="true"
                  :show-borders="true"
                  :show-row-lines="true"
                  :row-alternation-enabled="true"
                  :allow-column-reordering="true"
                  :allow-column-resizing="true"
                  :column-auto-width="true"
                  :remote-operations="false"
                  :column-min-width="50"
                >
                  <DxPager
                    :allowed-page-sizes="pageSizes"
                    :show-page-size-selector="true"
                  />
                  <DxPaging :page-size="50" />
                  <DxColumnFixing :enabled="true" />
                  <DxColumnChooser :enabled="true" />
                  <DxGroupPanel :visible="false" />
                  <DxHeaderFilter :visible="true" />
                  <DxFilterRow :visible="true" />
                  <DxFilterPanel :visible="true" />
                  <DxGrouping :auto-expand-all="false" />
                  <DxExport
                    :enabled="true"
                    :allow-export-selected-data="true"
                  />
                  <DxEditing
                    :allow-updating="false"
                    :allow-adding="false"
                    :allow-deleting="false"
                    mode="cell"
                  />

                  <DxColumn
                    data-field="JOBNO"
                    caption="İş Emri"
                    :allow-editing="false"
                  />
                  <DxColumn
                    data-field="TEZGAH"
                    caption="Tezgah"
                    :allow-editing="false"
                  />

                  <DxColumn
                    data-field="TARIH"
                    caption="Tarih"
                    :allow-editing="false"
                    alignment="left"
                    data-type="datetime"
                    format="dd/MM/yyyy HH:mm"
                  />

                  <DxColumn
                    :width="120"
                    :fixed="true"
                    caption="İşlemler"
                    fixedPosition="right"
                    cellTemplate="kartTemplate"
                  ></DxColumn>

                  <template #kartTemplate="{ data }">
                    <div class="vx-row">
                      <div class="vx-col w-full">
                        <vs-button
                          style="
                            padding: 0.15rem 2rem !important;
                            padding-left: 0px !important;
                            background-color: #db5858 !important;
                            width: 40px;
                          "
                          @click="detay(data.data)"
                        >
                          <vx-tooltip
                            text="Seç"
                            style="text-align: center; margin: auto"
                          >
                            <vs-avatar
                              style="height: 100%"
                              icon-pack="feather"
                              icon="icon-send"
                            />
                          </vx-tooltip>
                        </vs-button>
                      </div>
                    </div>
                  </template>
                </DxDataGrid>
              </div>
            </div>
          </b-tab>
          <b-tab title="Aktarım Ekranı" :disabled="tabActive">
            <div class="vx-row" style="margin-top: 10px">
              <div class="vx-col w-full">
                <DxDataGrid
                  :data-source="detaySource"
                  height="65vh"
                  :word-wrap-enabled="false"
                  :show-borders="true"
                  :show-row-lines="true"
                  :row-alternation-enabled="true"
                  :allow-column-reordering="false"
                  :allow-column-resizing="false"
                  :column-auto-width="true"
                  :remote-operations="false"
                  column-resizing-mode="widget"
                  :column-min-width="50"
                  key-expr="JOBNO"
                >
                  <DxRowDragging
                    :allow-reordering="true"
                    :on-reorder="onReorder"
                    :show-drag-icons="showDragIcons"
                  />
                  <DxPaging :enabled="false" />

                  <DxPager
                    :show-page-size-selector="true"
                    :allowed-page-sizes="pageSizes"
                    :show-info="true"
                  />
                  <DxColumnFixing :enabled="true" />
                  <DxColumnChooser :enabled="true" />
                  <DxGroupPanel :visible="false" />
                  <DxHeaderFilter :visible="true" />
                  <DxFilterRow :visible="true" />
                  <DxFilterPanel :visible="true" />
                  <DxGrouping :auto-expand-all="false" />
                  <DxExport
                    :enabled="true"
                    :allow-export-selected-data="true"
                  />
                  <DxEditing
                    :allow-updating="true"
                    :allow-adding="false"
                    :allow-deleting="false"
                    mode="cell"
                  />

                  <!-- <DxSelection mode="multiple" :allowSelectAll="true" :width="40" /> -->
                  <!-- <DxSorting mode="none" />
                  <DxScrolling mode="virtual" /> -->
                  <!-- :group-index="0" -->
                  <!-- <DxColumn
                    :width="60"
                    data-field="BASID"
                    caption="Vardiya Aralığı"
                    :allow-editing="false"
                    :group-index="0"
                    group-cell-template="groupCellTemplate"
                  />
                  <template #groupCellTemplate="{ data }">
                    <div class="vx-row">
                      <div class="vx-col w-full lg:w-2/12"></div>
                    </div>
                  </template> -->

                  <DxColumn
                    :width="160"
                    data-field="JOBNO"
                    caption="İş Emri"
                    :allow-editing="false"
                    :visible="true"
                  />
                  <DxColumn
                    :width="140"
                    data-field="OPERATORSAYISI"
                    caption="Opr. Say."
                    :allow-editing="false"
                    data-type="number"
                    :visible="true"
                  />
                  <DxColumn
                    :width="80"
                    data-field="DURUM"
                    caption="Durum"
                    :allow-editing="false"
                  />
                  <DxColumn
                    data-field="DURSEBEPAD"
                    caption="Duruş"
                    :allow-editing="false"
                  />
                  <DxColumn
                    :width="140"
                    data-field="TOPLAM"
                    caption="Üretim Mik."
                    :allow-editing="false"
                    data-type="number"
                    format="#,##0"
                    :visible="true"
                  />

                  <DxColumn
                    :width="80"
                    data-field="VARDIYA"
                    caption="Vardiya"
                    :allow-editing="false"
                  />
                  <!--   <DxColumn
                    :width="90"
                    data-field="VARDIYA_STATU"
                    caption="Vardiya Durumu"
                    :allow-editing="false"
                  /> -->

                  <DxColumn
                    :width="150"
                    data-field="BASLANGICZAMANI"
                    caption="Baş Tarihi"
                    :allow-editing="false"
                    data-type="datetime"
                  />

                  <DxColumn
                    :width="150"
                    data-field="BITISZAMANI"
                    caption="Bit Tarihi"
                    :allow-editing="true"
                    data-type="datetime"
                  />
                  <DxColumn
                    :width="170"
                    data-field="SURE"
                    caption="Süre (dk)"
                    :allow-editing="false"
                    data-type="number"
                    :visible="true"
                  />
                  <DxSummary>
                    <DxTotalItem
                      column="TOPLAM"
                      value-format="#,##0.00"
                      summary-type="sum"
                      display-format="Top: {0}"
                      alignment="right"
                    />
                    <DxTotalItem
                      column="SURE"
                      value-format="#,##0.00"
                      summary-type="sum"
                      display-format="Top: {0}"
                      alignment="right"
                    />
                  </DxSummary>
                  <DxColumn
                    :width="80"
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
                          @click="
                            () => {
                              deletePopup = true;
                              deletedRow = data.data;
                            }
                          "
                        >
                          <vx-tooltip
                            text="Detay"
                            style="text-align: center; margin: auto"
                          >
                            <vs-avatar
                              style="height: 100%"
                              icon-pack="feather"
                              icon="icon-trash"
                            />
                          </vx-tooltip>
                        </vs-button>
                      </div>
                    </div>
                  </template>
                </DxDataGrid>
              </div>
            </div>
          </b-tab>
        </b-tabs>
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
  DxRowDragging,
} from "devextreme-vue/data-grid";
import moment from "moment";
import notify from "devextreme/ui/notify";
import DataSource from "devextreme/data/data_source";
import ArrayStore from "devextreme/data/array_store";
export default {
  components: {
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
    moment,
    notify,
    DataSource,
    ArrayStore,
    DxSorting,
    DxRowDragging,
  },
  data() {
    return {
      pageSizes: [50, 100, 200, 500],
      dataSource: new DataSource({
        store: new ArrayStore({
          data: null,
          key: "JOBNO",
        }),
      }),
      detaySource: new DataSource({
        store: new ArrayStore({
          data: null,
          key: "JOBNO",
        }),
      }),
      tabIndex: 0,
      tabActive: true,
      showDragIcons: true,
    };
  },
  methods: {
    async onReorder(e) {
      console.log(e);
    },
    async detayGetir(row) {
      console.log(row);
      this.detaySource = new DataSource({
        store: new ArrayStore({
          data: null,
          key: "JOBNO",
        }),
      });
      this.$vs.loading();
      this.kriterler1 = {
        metin1: row.JOBNO,
        metin2: row.TEZGAH,
        queryKey: "ScadaJobNoDetayGetir",
      };
      await this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then((response) => {
          this.$vs.loading.close();
          if (response.status == 200) {
            var satirlar = JSON.parse(response.data.data.dataJson);
            console.log(satirlar);
            this.tabIndex = 1;
            this.detaySource = new DataSource({
              store: new ArrayStore({
                data: satirlar,
                key: "JOBNO",
              }),
            });
            this.detaySource.reload();
          }
        })
        .catch((error) => {
          this.$vs.loading.close();
          this.$vs.notify({
            title: "Hata",
            text: error.response.data.Message,
            color: "red",
            position: "top-center",
          });
        });
    },
    async detay(row) {
      this.tabActive = false;
      this.$nextTick(async () => {
        await this.detayGetir(row);
      });
    },
    async turnBack() {
      this.tabActive = true;
      this.tabIndex = 0;
    },
    async listele() {
      this.dataSource = new DataSource({
        store: new ArrayStore({
          data: null,
          key: "JOBNO",
        }),
      });
      this.$vs.loading();
      this.kriterler1 = {
        queryKey: "ScadaJobNoGetir",
      };
      await this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then((response) => {
          this.$vs.loading.close();
          if (response.status == 200) {
            var satirlar = JSON.parse(response.data.data.dataJson);

            this.dataSource = new DataSource({
              store: new ArrayStore({
                data: satirlar,
                key: "JOBNO",
              }),
            });
            this.dataSource.reload();
          }
        })
        .catch((error) => {
          this.$vs.loading.close();
          this.$vs.notify({
            title: "Hata",
            text: error.response.data.Message,
            color: "red",
            position: "top-center",
          });
        });
    },
  },
};
</script>

<style></style>
