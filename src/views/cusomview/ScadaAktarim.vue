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
            <div class="vx-row">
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
          <b-tab title="Aktarım Ekranı" :disabled="tabActive"></b-tab>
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
  },
  data() {
    return {
      pageSizes: [50, 100, 200, 500],
      dataSource: new DataSource({
        store: new ArrayStore({
          data: null,
        }),
      }),
      detaySource: new DataSource({
        store: new ArrayStore({
          data: null,
        }),
      }),
      tabIndex: 0,
      tabActive: true,
    };
  },
  methods: {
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
