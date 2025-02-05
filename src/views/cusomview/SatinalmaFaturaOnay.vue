<template>
  <div>
    <div class="vx-row">
      <div class="vx-col sm:w-10/12 w-full"></div>
      <div class="vx-col sm:w-2/12 w-full">
        <vs-button
          color="success"
          icon="icon-print"
          icon-pack="feather"
          class="w-full mt-6"
          @click="getList()"
          >LİSTELE
        </vs-button>
      </div>
    </div>
    <div class="vx-row mt-2">
      <div class="vx-col w-full">
        <DxDataGrid
          :data-source="dataSource"
          height="67vh"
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
          <DxExport :enabled="true" :allow-export-selected-data="true" />
          <DxEditing
            :allow-updating="false"
            :allow-adding="false"
            :allow-deleting="false"
            mode="cell"
          />

          <DxColumn
            data-field="ID"
            caption="ID"
            :allow-editing="false"
            :visible="false"
          />
          <DxColumn
            :width="180"
            data-field="EFATURA_NO"
            caption="E-FATURA NO"
            :allow-editing="false"
          />

          <DxColumn
            data-field="TARIH"
            caption="Tarihi"
            :allow-editing="false"
            data-type="date"
            format="dd/MM/yyyy"
          />

          <DxColumn
            data-field="CARI_AD"
            caption="Cari Hesap"
            :allow-editing="false"
          />
          <DxColumn
            :width="140"
            data-field="NET_TUTAR"
            format="#,##0.00"
            alignment="right"
            data-type="number"
            caption="Net Tutar"
          />
          <DxColumn
            :width="140"
            data-field="KDV_TUTAR"
            format="#,##0.00"
            alignment="right"
            data-type="number"
            caption="KDV Tutar"
          />

          <DxColumn
            :width="140"
            data-field="TOPLAM_TUTAR"
            format="#,##0.00"
            alignment="right"
            data-type="number"
            caption="Toplam Tutar"
          />
          <DxColumn
            data-field="PARABIRIMI"
            caption="Para Birimi"
            :allow-editing="false"
          />

          <DxColumn
            data-field="ONAY"
            caption="Onay"
            cellTemplate="statuTemplate"
            :allow-editing="false"
          />
          <template #statuTemplate="{ data }">
            <div class="vx-row">
              <div class="vx-col w-full">
                <vs-chip
                  transparent
                  color="warning"
                  v-if="data.data.ONAY == '1'"
                >
                  1. Onay Bekleniyor
                </vs-chip>
                <vs-chip
                  transparent
                  color="warning"
                  v-if="data.data.ONAY == '2'"
                >
                  2. Onay Bekleniyor
                </vs-chip>
              </div>
            </div>
          </template>

          <DxColumn
            :width="140"
            :fixed="true"
            caption="İşlemler"
            fixedPosition="right"
            cellTemplate="kartTemplate"
          ></DxColumn>

          <template #kartTemplate="{ data }">
            <div class="vx-row">
              <div class="vx-col sm:w-1/2 w-full">
                <vs-button
                  color="warning"
                  style="
                    padding: 0.15rem 2rem !important;
                    padding-left: 0px !important;
                    width: 40px;
                  "
                  @click="evrakDetay(data.data)"
                >
                  <vx-tooltip
                    text="Görüntüle"
                    style="text-align: center; margin: auto"
                  >
                    <vs-avatar
                      style="height: 100%"
                      icon-pack="feather"
                      icon="icon-eye"
                    />
                  </vx-tooltip>
                </vs-button>
              </div>
              <div class="vx-col sm:w-1/2 w-full">
                <vs-button
                  color="success"
                  style="
                    padding: 0.15rem 2rem !important;
                    padding-left: 0px !important;
                    width: 40px;
                  "
                  @click="evrakOnay(data.data)"
                >
                  <vx-tooltip
                    text="Onayla"
                    style="text-align: center; margin: auto"
                  >
                    <vs-avatar
                      style="height: 100%"
                      icon-pack="feather"
                      icon="icon-check"
                    />
                  </vx-tooltip>
                </vs-button>
              </div>
            </div>
          </template>
        </DxDataGrid>
      </div>
    </div>
    <vs-popup
      fullscreen
      class="holamundo"
      title="Evrak Onay"
      :active.sync="pdfViewPopup"
    >
      <div class="vx-row" style="height: 100vh; margin: 0; padding: 0">
        <div class="vx-col w-full">
          <iframe
            :src="pdfViewerUrl"
            class="w-full h-full"
            style="border: none; height: 100%"
          ></iframe>
        </div>
      </div>
    </vs-popup>
  </div>
</template>

<script>
import DataSource from "devextreme/data/data_source";
import ArrayStore from "devextreme/data/array_store";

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
import notify from "devextreme/ui/notify";
export default {
  props: ["url", "comp"],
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
    notify,
  },
  data() {
    return {
      pageSizes: [50, 100, 200, 500],
      dataSource: new DataSource({
        store: new ArrayStore({
          data: null,
          key: "ID",
        }),
      }),
      pdfViewerUrl: "",
      pdfViewPopup: false,
    };
  },
  created() {
    this.getList();
  },
  methods: {
    async evrakOnay(data) {
      this.$vs.dialog({
        type: "confirm",
        color: "danger",
        title: `Fatura`,
        text: "Faturayı onaylamak istediğinizden eminmisiniz ?",
        acceptText: "Onayla",
        cancelText: "Vazgeç",
        accept: async () => {
          this.$vs.loading();
          var jsonmodel = {
            ID: data.ID,
            ONAY: data.ONAY,
          };
          var jsonconvert = JSON.stringify(jsonmodel);
          var request = {
            FunctionName: "d7kRun",
            MacroName: "D7KSUP007",
            JsonParams: jsonconvert,
            MacroKey: "SatinalmaFaturaOnayla",
          };
          await this.$http
            .post("Com/RunMacroWithAuth", request)
            .then((response0) => {
              var response = JSON.parse(response0.data.data);
              if (response.result == true) {
                this.dataSource.store().remove(data.ID);
                this.dataSource.reload();
                this.$vs.notify({
                  title: "Başarılı",
                  text: "Başarıyla Onaylandı..",
                  color: "success",
                  position: "top-center",
                });
                this.$vs.loading.close();
              } else {
                this.$vs.loading.close();
                this.$vs.notify({
                  title: "Hata",
                  text:
                    "İşlem Hatalı Lütfen Tekrar Deneyiniz !!" +
                    response.message,
                  color: "danger",
                  position: "top-center",
                });

                return;
              }
            })
            .catch((response) => {
              this.$vs.loading.close();
              this.$vs.notify({
                title: "Hata",
                text:
                  "İşlem Hatalı Lütfen Tekrar Deneyiniz !" + response.message,
                color: "danger",
                position: "top-center",
              });
            });
        },
      });
    },
    async evrakDetay(data) {
      var pdf = this.pdfView(data.NAME);
      this.pdfViewerUrl = "";
    },
    async getList() {
      this.$vs.loading();
      this.dataSource = new DataSource({
        store: new ArrayStore({
          data: null,
          key: "ID",
        }),
      });
      this.kriterler1 = {
        queryKey: "SatinalmaFaturaEvraklari",
      };
      await this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then((response) => {
          if (response.status == 200) {
            var satirlar = JSON.parse(response.data.data.dataJson);
            console.log(satirlar);
            this.dataSource = new DataSource({
              store: new ArrayStore({
                data: satirlar, // Tüm veriyi doğrudan burada ver
                key: "ID", // Anahtar alanı
              }),
            });
            this.dataSource.reload(); // DataSource'u yenile
          }
          this.$vs.loading.close();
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
    async pdfView(fileName) {
      try {
        this.$vs.loading();
        this.$http
          .get(`Document/GetName?fileName=${fileName}`, {
            responseType: "blob",
          })
          .then((response) => {
            const fileURL = window.URL.createObjectURL(
              new Blob([response.data], { type: "application/pdf" })
            );

            this.pdfViewerUrl = fileURL;
            this.pdfViewPopup = true;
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
      } finally {
        // Yükleniyor göstergesini kapat
        this.$vs.loading.close();
      }
    },
  },
};
</script>

<style></style>
