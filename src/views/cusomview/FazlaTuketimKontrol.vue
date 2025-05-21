<template>
  <div>
    <b-tabs pills horizontal class="flex-tab-row">
      <b-tab title="Fazla Tüketim Listesi" active title-item-class="mytab">
        <div class="vx-row mt-2">
          <div class="vx-col w-full lg:w-2/12">
            <small for="">Başlangıç Tarihi</small>
            <DxDateBox
              type="date"
              v-model="tarih.bas"
              :format="kriterDateFormat"
            />
          </div>
          <div class="vx-col w-full lg:w-2/12">
            <small for="">Bitiş Tarihi</small>
            <DxDateBox
              type="date"
              v-model="tarih.bit"
              :format="kriterDateFormat"
            />
          </div>
          <div class="vx-col w-full lg:w-2/12">
            <vs-button
              color="success"
              class="w-full mt-4"
              icon-pack="feather"
              icon="icon-list"
              @click="listGetir()"
              >Listele
            </vs-button>
          </div>
          <div class="vx-col w-full lg:w-2/12">
            <vs-button
              color="danger"
              class="w-full mt-4"
              icon-pack="feather"
              icon="icon-trash"
              @click="listTemizle()"
              >Temizle
            </vs-button>
          </div>
          <div class="vx-col w-full lg:w-4/12"></div>
        </div>
        <div class="vx-row mt-2">
          <div class="vx-col w-full">
            <DxDataGrid
              :data-source="listSource"
              height="55vh"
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
              <DxPager
                :show-page-size-selector="true"
                :allowed-page-sizes="pageSizes"
                :show-info="true"
              />
              <DxPaging :enabled="true" />
              <DxColumnFixing :enabled="true" />
              <DxColumnChooser :enabled="true" />
              <DxGroupPanel :visible="true" />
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
                data-field="JOBNO"
                caption="İş Emri"
                :allow-editing="false"
              />
              <DxColumn
                data-field="ANAKOD"
                caption="Anakod"
                :allow-editing="false"
              />

              <DxColumn
                data-field="KOD"
                caption="Stok Kodu"
                :allow-editing="false"
              />
              <DxColumn
                data-field="AD"
                caption="Stok Adı"
                :allow-editing="false"
              />

              <DxColumn
                data-field="IHTIYAC_MIKTAR"
                caption="İht. Mik."
                data-type="number"
                format="#,##0.###"
                :allow-editing="false"
              />
              <DxColumn
                data-field="GERCEKLESEN_URETIME_IHTIYAC_MIKTAR"
                caption="Ger. iht. Mik."
                data-type="number"
                format="#,##0.###"
                :allow-editing="false"
              />
              <DxColumn
                data-field="TUKETILEN_MIKTAR"
                caption="Tük. Mik."
                data-type="number"
                format="#,##0.###"
                :allow-editing="false"
              />
              <DxColumn
                data-field="BIRIM"
                caption="Birim"
                :allow-editing="false"
              />
              <DxColumn
                data-field="DURUM"
                caption="Durum"
                :allow-editing="false"
              />
              <DxColumn
                data-field="ACIKLAMA"
                caption="Açıklama"
                :allow-editing="false"
              />
              <DxColumn
                data-field="PLANLANAN_MIKTAR"
                caption="Pln. Mik."
                data-type="number"
                format="#,##0.###"
                :allow-editing="false"
              />
              <DxColumn
                data-field="URETILEN_MIKTAR"
                caption="Ürt. Mik."
                data-type="number"
                format="#,##0.###"
                :allow-editing="false"
              />
            </DxDataGrid>
          </div>
        </div>
      </b-tab>
      <b-tab title="Detay" title-item-class="mytab">
        <div class="vx-row">
          <div class="vx-col w-full lg:w-2/12">
            <vs-input
              class="w-full"
              label="Kod"
              v-model="jobModel.KOD"
              disabled
            />
          </div>
          <div class="vx-col w-full lg:w-4/12">
            <vs-input
              class="w-full"
              label="Ad"
              v-model="jobModel.AD"
              disabled
            />
          </div>
          <div class="vx-col w-full lg:w-2/12">
            <vs-input
              class="w-full"
              label="Pln. Mik."
              v-model="jobModel.PLANLANAN_MIKTAR"
              disabled
            />
          </div>
          <div class="vx-col w-full lg:w-2/12">
            <vs-input
              class="w-full"
              label="Urt. Mik."
              v-model="jobModel.URETILEN_MIKTAR"
              disabled
            />
          </div>
          <div class="vx-col w-full lg:w-2/12">
            <vs-input
              class="w-full"
              label="Birim"
              v-model="jobModel.BIRIM"
              disabled
            />
          </div>
        </div>
        <div class="vx-row mt-1">
          <div class="vx-col w-full lg:w-2/12 mt-3">
            <vs-button
              color="danger"
              class="w-full mt-4"
              icon-pack="feather"
              icon="icon-trash"
              @click="temizle()"
              >Temizle
            </vs-button>
          </div>
          <div class="vx-col w-full lg:w-2/12"></div>
          <div class="vx-col w-full lg:w-2/12"></div>
          <div class="vx-col w-full lg:w-4/12">
            <vs-input
              class="w-full"
              label="İş Emri Seçimi"
              v-model="selectedJob"
            />
          </div>
          <div
            class="vx-col w-full lg:w-2/12 mt-3"
            style="float: right !important"
          >
            <vs-button
              color="success"
              class="w-full mt-4"
              icon-pack="feather"
              icon="icon-refresh-ccw"
              @click="jobDetay()"
              >Getir
            </vs-button>
          </div>
        </div>

        <div class="vx-row mt-2">
          <div class="vx-col w-full">
            <DxDataGrid
              :data-source="dataSource"
              height="65vh"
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
              <DxPaging :enabled="false" />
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
                data-field="KOD"
                caption="Stok Kodu"
                :allow-editing="false"
              />
              <DxColumn
                data-field="AD"
                caption="Stok Adı"
                :allow-editing="false"
              />

              <DxColumn
                data-field="IHTIYAC_MIKTAR"
                caption="İht. Mik."
                data-type="number"
                format="#,##0.###"
                :allow-editing="false"
              />
              <DxColumn
                data-field="GERCEKLESEN_URETIME_IHTIYAC_MIKTAR"
                caption="Ger. iht. Mik."
                data-type="number"
                format="#,##0.###"
                :allow-editing="false"
              />
              <DxColumn
                data-field="TUKETILEN_MIKTAR"
                caption="Tük. Mik."
                data-type="number"
                format="#,##0.###"
                :allow-editing="false"
              />
              <DxColumn
                data-field="BIRIM"
                caption="Birim"
                :allow-editing="false"
              />
              <DxColumn
                data-field="DURUM"
                caption="Durum"
                :allow-editing="false"
              />
              <DxColumn
                data-field="ACIKLAMA"
                caption="Açıklama"
                :allow-editing="false"
              />
              <DxColumn
                :width="120"
                :fixed="true"
                fixedPosition="right"
                caption="İşlemler"
                alignment="right"
                cell-template="duzenleSatir"
              />
              <template #duzenleSatir="{ data }">
                <div
                  class="vx-row"
                  style="margin: auto; width: 120px; float: left"
                >
                  <vx-tooltip
                    text="Detay"
                    style="margin-left: 5px; margin-right: 5px"
                  >
                    <vs-button
                      size="small"
                      color="danger"
                      @click="detay(data.data)"
                      icon-pack="feather"
                      icon="icon-search"
                    ></vs-button>
                  </vx-tooltip>
                </div>
              </template>
            </DxDataGrid>
          </div>
        </div>
      </b-tab>
    </b-tabs>

    <vs-popup fullscreen title="Detay" :active.sync="detayPopup">
      <div class="vx-row">
        <div class="vx-col w-full">
          <DxDataGrid
            :data-source="detaySource"
            height="50vh"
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
            <DxPaging :enabled="false" />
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
              data-field="SARFFISI"
              caption="DocNo"
              :allow-editing="false"
            />
            <DxColumn
              data-field="LOTNUMBER"
              caption="Lot No"
              :allow-editing="false"
            />
            <DxColumn
              data-field="SERINO"
              caption="Seri No"
              :allow-editing="false"
            />
            <DxColumn
              data-field="KOD"
              caption="Stok Kodu"
              :allow-editing="false"
            />
            <DxColumn
              data-field="AD"
              caption="Stok Adı"
              :allow-editing="false"
            />

            <DxColumn
              data-field="SF_MIKTAR"
              caption="Miktar"
              data-type="number"
              format="#,##0.###"
              :allow-editing="false"
            />

            <DxColumn
              data-field="BIRIM"
              caption="Birim"
              :allow-editing="false"
            />

            <DxColumn
              data-field="ACIKLAMA"
              caption="Açıklama"
              :allow-editing="false"
            />
            <DxSummary>
              <DxTotalItem
                column="SF_MIKTAR"
                value-format="#,##0.###"
                summary-type="sum"
                display-format="Toplam: {0}"
                alignment="right"
              />
            </DxSummary>
          </DxDataGrid>
        </div>
      </div>
    </vs-popup>
  </div>
</template>

<script>
import DxDateBox from "devextreme-vue/date-box";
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
  DxPaging,
  DxScrolling,
  DxEditing,
  DxFormat,
  DxLookup,
  DxToolbar,
  DxItem,
} from "devextreme-vue/data-grid";
import moment from "moment";
import DataSource from "devextreme/data/data_source";
import ArrayStore from "devextreme/data/array_store";
import vSelect from "vue-select";
export default {
  props: ["url", "comp"],
  components: {
    DxDateBox,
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
    DxPaging,
    DxScrolling,
    DxEditing,
    DxFormat,
    DxLookup,
    DxToolbar,
    DxItem,
    vSelect,
    moment,
  },
  data() {
    return {
      pageSizes: [50, 100, 200, 500],
      listSource: new DataSource({
        store: new ArrayStore({
          data: null,
          key: "ID",
        }),
      }),
      detaySource: new DataSource({
        store: new ArrayStore({
          data: null,
          key: "ID",
        }),
      }),
      dataSource: new DataSource({
        store: new ArrayStore({
          data: null,
          key: "ID",
        }),
      }),
      tarih: {
        bas: "",
        bit: "",
      },
      now: null,
      kriterDateFormat: { year: "4-digit", month: "narrow", day: "2-digit" },
      selectedJob: "",
      detayPopup: false,
      jobModel: {
        PLANLANAN_MIKTAR: 0,
        URETILEN_MIKTAR: 0,
        KOD: "",
        JOBNO: "",
        BIRIM: "",
        AD: "",
      },
    };
  },
  mounted() {
    const today = new Date();
    const twentyDaysAgo = new Date();
    twentyDaysAgo.setDate(today.getDate() - 20);

    this.tarih.bas = twentyDaysAgo.toISOString().slice(0, 10); // "YYYY-MM-DD"
    this.tarih.bit = today.toISOString().slice(0, 10);
  },

  methods: {
    async listTemizle() {
      this.listSource = new DataSource({
        store: new ArrayStore({
          data: null,
          key: "ID",
        }),
      });
      const today = new Date();
      const twentyDaysAgo = new Date();
      twentyDaysAgo.setDate(today.getDate() - 20);

      this.tarih.bas = twentyDaysAgo.toISOString().slice(0, 10); // "YYYY-MM-DD"
      this.tarih.bit = today.toISOString().slice(0, 10);
    },
    async listGetir() {
      this.listSource = new DataSource({
        store: new ArrayStore({
          data: null,
          key: "ID",
        }),
      });

      this.$vs.loading();

      this.kriterler1 = {
        metin1: this.tarih.bas,
        metin2: this.tarih.bit,
        queryKey: "IsEmriFazlaTuketimRaporTarihFiltre",
      };

      await this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then(async (response) => {
          if (response.status == 200) {
            this.$vs.notify({
              color: "success",
              title: "Başarılı",
              text: "İşlem Başarılı",
            });

            var satirlar = JSON.parse(response.data.data.dataJson);

            satirlar.forEach((or) => {
              this.listSource
                .store()
                .insert(or)
                .then(() => this.listSource.reload());
            });

            this.$vs.loading.close();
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
    //
    async detay(row) {
      //IsEmriFazlaTuketimDetayGetir
      this.detaySource = new DataSource({
        store: new ArrayStore({
          data: null,
          key: "ID",
        }),
      });

      this.$vs.loading();

      this.kriterler1 = {
        metin1: this.selectedJob.trim(),
        metin2: row.KOD,
        queryKey: "IsEmriFazlaTuketimDetayGetir",
      };

      await this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then(async (response) => {
          if (response.status == 200) {
            var satirlar = JSON.parse(response.data.data.dataJson);
            satirlar.forEach((or) => {
              or.AD = row.AD;
              this.detaySource
                .store()
                .insert(or)
                .then(() => this.detaySource.reload());
            });
            this.detayPopup = true;
            this.$vs.loading.close();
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
    async jobDetay() {
      if (this.selectedJob == "" || this.selectedJob == null) {
        this.$vs.notify({
          title: "Hata",
          text: "İş Emri Seçili Değil..!",
          color: "red",
          position: "top-center",
        });
        return;
      }

      this.$vs.loading();

      this.kriterler1 = {
        metin1: this.selectedJob.trim(),
        queryKey: "IsEmriFazlaTuketimEvraklariGetir",
      };

      await this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then(async (response) => {
          if (response.status == 200) {
            var satirlar = JSON.parse(response.data.data.dataJson);
            if (satirlar.length > 0) {
              this.jobModel = {
                PLANLANAN_MIKTAR: satirlar[0].PLANLANAN_MIKTAR,
                URETILEN_MIKTAR: satirlar[0].URETILEN_MIKTAR,
                KOD: satirlar[0].KOD,
                JOBNO: satirlar[0].JOBNO,
                BIRIM: satirlar[0].BIRIM,
                AD: satirlar[0].AD,
              };
              await this.listele();
            } else {
              this.$vs.notify({
                title: "Hata",
                text: "İş Emri Bulunamadı..!",
                color: "red",
                position: "top-center",
              });
            }

            this.$vs.loading.close();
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
    async listele() {
      this.dataSource = new DataSource({
        store: new ArrayStore({
          data: null,
          key: "ID",
        }),
      });

      this.$vs.loading();

      this.kriterler1 = {
        metin1: this.selectedJob.trim(),
        queryKey: "IsEmriFazlaTuketimSatirlarGetir",
      };

      await this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then(async (response) => {
          if (response.status == 200) {
            this.$vs.notify({
              color: "success",
              title: "Başarılı",
              text: "İşlem Başarılı",
            });

            var satirlar = JSON.parse(response.data.data.dataJson);

            satirlar.forEach((or) => {
              this.dataSource
                .store()
                .insert(or)
                .then(() => this.dataSource.reload());
            });

            this.$vs.loading.close();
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
    async temizle() {
      this.jobModel = {
        PLANLANAN_MIKTAR: 0,
        URETILEN_MIKTAR: 0,
        KOD: "",
        JOBNO: "",
        BIRIM: "",
        AD: "",
      };
      this.detayPopup = false;
      this.selectedJob = "";
      this.dataSource = new DataSource({
        store: new ArrayStore({
          data: null,
          key: "ID",
        }),
      });
      this.detaySource = new DataSource({
        store: new ArrayStore({
          data: null,
          key: "ID",
        }),
      });
    },
  },
};
</script>

<style>
.nav-pills .mytab .nav-link:not(.active) {
  background-color: #4caf50 !important;
  opacity: 0.5;
}

.nav-pills .mytab .nav-link {
  background-color: #28c76f;
  border-radius: 5px;
  border: none;
  color: white;
  padding: 8px;
  text-align: center;
  text-decoration: none;
  display: inline-block;
  font-size: 15px;
  margin: 4px 2px;
  cursor: pointer;
  width: 200px;
}
.nav .nav-pills {
  position: relative !important;
}
.nav-item .mytab {
  float: left !important;
}
.tab-content > .tab-pane {
  border: 1px solid #4caf50;
  border-left: 0px none;
  border-right: 0px none;
  border-bottom: 0px none;
}
</style>
