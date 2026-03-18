<template>
  <div>
    <div class="vx-row">
      <div class="vx-col w-full lg:w-4/12"></div>
      <div class="vx-col w-full lg:w-2/12 mt-1">
        <vs-button
          color="warning"
          icon="icon-print"
          icon-pack="feather"
          class="w-full mt-6"
          @click="aktarımaAc()"
          >Aktarıma Aç
        </vs-button>
      </div>
      <div class="vx-col w-full lg:w-2/12">
        <vs-input
          v-model="uretimEmri"
          label="Üretim Emri"
          class="w-full"
        ></vs-input>
      </div>

      <div class="vx-col w-full lg:w-2/12 mt-1">
        <vs-button
          color="success"
          icon="icon-print"
          icon-pack="feather"
          class="w-full mt-6"
          @click="listele()"
          >LİSTELE
        </vs-button>
      </div>
      <div class="vx-col w-full lg:w-2/12 mt-1">
        <vs-button
          color="danger"
          icon="icon-print"
          icon-pack="feather"
          class="w-full mt-6"
          @click="temizle()"
          >Temizle
        </vs-button>
      </div>
    </div>
    <div class="vx-row">
      <div class="vx-col w-full">
        <b-tabs horizontal>
          <b-tab title="Duruş Süreleri" @click="tableReload()">
            <div class="vx-row mt-3">
              <div class="vx-col w-full">
                <DxDataGrid
                  :data-source="stopSource"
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
                  <DxSelection
                    mode="single"
                    :allowSelectAll="true"
                    :width="40"
                  />
                  <DxColumn
                    data-field="ID"
                    caption="ID"
                    :allow-editing="false"
                  />
                  <DxColumn
                    :width="160"
                    data-field="PRODORDID"
                    caption="Üretim Emri LOGICALREF"
                    :allow-editing="false"
                  />
                  <DxColumn
                    data-field="FICHENO"
                    caption="Fiş No"
                    :allow-editing="false"
                  />
                  <DxColumn
                    data-field="LOGICALREF"
                    caption="LOGICALREF"
                    :allow-editing="false"
                  />
                  <DxColumn
                    data-field="STOPID"
                    caption="STOPLOGICALREF"
                    :allow-editing="false"
                  />
                  <DxColumn
                    data-field="CODE"
                    caption="Kod"
                    :allow-editing="false"
                  />
                  <DxColumn
                    data-field="NAME"
                    caption="Açıklama"
                    :allow-editing="false"
                  />

                  <DxColumn
                    data-field="STOPDATETIME"
                    caption="Durma Tarihi"
                    :allow-editing="false"
                    alignment="left"
                    data-type="datetime"
                    format="dd/MM/yyyy HH:mm"
                  />
                  <DxColumn
                    data-field="STARTDATETIME"
                    caption="Başlama Tarihi"
                    :allow-editing="false"
                    alignment="left"
                    data-type="datetime"
                    format="dd/MM/yyyy HH:mm"
                  />
                  <DxColumn
                    data-field="STOPDURATION"
                    caption="Durma Süresi"
                    :allow-editing="false"
                  />

                  <DxColumn
                    data-field="OCCUPATIONID"
                    caption="Personel ID"
                    :visible="false"
                    :allow-editing="false"
                  />
                  <DxColumn
                    data-field="TEZGAHID"
                    caption="Tezgah ID"
                    :visible="false"
                    :allow-editing="false"
                  />

                  <DxColumn
                    data-field="ISDELETE"
                    caption="Silindi Mi?"
                    :allow-editing="false"
                    cellTemplate="deleteStopTemplate"
                    :width="120"
                  />
                  <template #deleteStopTemplate="{ data }">
                    <div class="vx-row">
                      <div class="vx-col w-full">
                        <p v-if="data.data.ISDELETE == 1">SİLİNDİ</p>
                        <p v-if="data.data.ISDELETE == 0">SİLİNMEDİ</p>
                      </div>
                    </div>
                  </template>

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
                            background-color: #db5858 !important;
                            width: 40px;
                          "
                          @click="durusSil(data.data)"
                        >
                          <vx-tooltip
                            text="Sil"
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
          <b-tab title="Personel Süreleri" @click="tableReload()">
            <div class="vx-row mt-3">
              <div class="vx-col w-full lg:w-10/12"></div>
              <div class="vx-col w-full lg:w-2/12">
                <vs-button
                  color="danger"
                  icon="icon-print"
                  icon-pack="feather"
                  class="w-full mt-6"
                  @click="cokluPersonelSil()"
                  >Seçilen Personelleri Sil ({{ selectedRows.length }})
                </vs-button>
              </div>
            </div>
            <div class="vx-row mt-3">
              <div class="vx-col w-full">
                <DxDataGrid
                  :data-source="personelSource"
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
                  @selection-changed="onSelectionChanged"
                >
                  <DxSelection
                    mode="multiple"
                    :allowSelectAll="true"
                    :width="40"
                  />
                  <DxPager
                    :allowed-page-sizes="pageSizes"
                    :show-page-size-selector="true"
                  />
                  <DxPaging :page-size="50" />
                  <DxColumnFixing :enabled="true" />
                  <DxColumnChooser :enabled="true" />
                  <DxGroupPanel :visible="true" />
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
                    :width="100"
                    data-field="ID"
                    caption="ID"
                    :allow-editing="false"
                  />
                  <DxColumn
                    :width="160"
                    data-field="PRODORDID"
                    caption="Üretim Emri LOGICALREF"
                    :allow-editing="false"
                  />
                  <DxColumn
                    data-field="FICHENO"
                    caption="Fiş No"
                    :allow-editing="false"
                  />
                  <DxColumn
                    :width="120"
                    data-field="LOGICALREF"
                    caption="LOGICALREF"
                    :allow-editing="false"
                  />
                  <DxColumn
                    data-field="NAME"
                    caption="Per. Ad"
                    :allow-editing="false"
                  />
                  <DxColumn
                    :width="120"
                    data-field="OCCUPATIONID"
                    caption="Personel ID"
                    :allow-editing="false"
                  />
                  <DxColumn
                    data-field="ENDDATE"
                    caption="Durma Tarihi"
                    :allow-editing="false"
                    alignment="left"
                    data-type="datetime"
                    format="dd/MM/yyyy HH:mm"
                  />
                  <DxColumn
                    data-field="BEGDATE"
                    caption="Başlama Tarihi"
                    :allow-editing="false"
                    alignment="left"
                    data-type="datetime"
                    format="dd/MM/yyyy HH:mm"
                  />
                  <DxColumn
                    data-field="DURATION"
                    caption="Çalışma Süresi"
                    :allow-editing="false"
                  />
                  <DxColumn
                    data-field="ISDELETE"
                    caption="Silindi Mi?"
                    :allow-editing="false"
                    cellTemplate="deletePersonelTemplate"
                    :width="120"
                  />
                  <template #deletePersonelTemplate="{ data }">
                    <div class="vx-row">
                      <div class="vx-col w-full">
                        <p v-if="data.data.ISDELETE == 1">SİLİNDİ</p>
                        <p v-if="data.data.ISDELETE == 0">SİLİNMEDİ</p>
                      </div>
                    </div>
                  </template>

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
                            background-color: #db5858 !important;
                            width: 40px;
                          "
                          @click="personelSil(data.data)"
                        >
                          <vx-tooltip
                            text="Sil"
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
          <b-tab title="Tezgah Süreleri" @click="tableReload()">
            <div class="vx-row mt-3">
              <div class="vx-col w-full">
                <DxDataGrid
                  :data-source="tezgahSource"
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
                  <DxGroupPanel :visible="true" />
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
                    :width="100"
                    data-field="ID"
                    caption="ID"
                    :allow-editing="false"
                  />
                  <DxColumn
                    :width="160"
                    data-field="PRODORDID"
                    caption="Üretim Emri LOGICALREF"
                    :allow-editing="false"
                  />
                  <DxColumn
                    data-field="FICHENO"
                    caption="Fiş No"
                    :allow-editing="false"
                  />
                  <DxColumn
                    :width="120"
                    data-field="LOGICALREF"
                    caption="LOGICALREF"
                    :allow-editing="false"
                  />
                  <DxColumn
                    data-field="NAME"
                    caption="Per. Ad"
                    :allow-editing="false"
                  />
                  <DxColumn
                    :width="120"
                    data-field="TEZGAHID"
                    caption="Tezgah ID"
                    :allow-editing="false"
                  />
                  <DxColumn
                    data-field="ENDDATE"
                    caption="Durma Tarihi"
                    :allow-editing="false"
                    alignment="left"
                    data-type="datetime"
                    format="dd/MM/yyyy HH:mm"
                  />
                  <DxColumn
                    data-field="BEGDATE"
                    caption="Başlama Tarihi"
                    :allow-editing="false"
                    alignment="left"
                    data-type="datetime"
                    format="dd/MM/yyyy HH:mm"
                  />
                  <DxColumn
                    data-field="DURATION"
                    caption="Çalışma Süresi"
                    :allow-editing="false"
                  />
                  <DxColumn
                    data-field="ISDELETE"
                    caption="Silindi Mi?"
                    :allow-editing="false"
                    cellTemplate="deletePersonelTemplate"
                    :width="120"
                  />
                  <template #deletePersonelTemplate="{ data }">
                    <div class="vx-row">
                      <div class="vx-col w-full">
                        <p v-if="data.data.ISDELETE == 1">SİLİNDİ</p>
                        <p v-if="data.data.ISDELETE == 0">SİLİNMEDİ</p>
                      </div>
                    </div>
                  </template>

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
                            background-color: #db5858 !important;
                            width: 40px;
                          "
                          @click="tezgahSil(data.data)"
                        >
                          <vx-tooltip
                            text="Sil"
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
} from "devextreme-vue/data-grid";
import moment from "moment";
import notify from "devextreme/ui/notify";
import DataSource from "devextreme/data/data_source";
import ArrayStore from "devextreme/data/array_store";
import vSelect from "vue-select";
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
    vSelect,
  },
  data() {
    return {
      pageSizes: [50, 100, 200, 500],
      stopSource: new DataSource({
        store: new ArrayStore({
          data: null,
          key: "ID",
        }),
      }),
      personelSource: new DataSource({
        store: new ArrayStore({
          data: null,
          key: "ID",
        }),
      }),
      tezgahSource: new DataSource({
        store: new ArrayStore({
          data: null,
          key: "ID",
        }),
      }),
      uretimEmri: "",
      selectedRows: [],
    };
  },
  methods: {
    async tableReload() {
      this.tezgahSource.reload();
      this.personelSource.reload();
      this.stopSource.reload();
    },
    async temizle() {
      this.selectedRows = [];
      this.uretimEmri = "";
      this.tezgahSource = new DataSource({
        store: new ArrayStore({
          data: null,
          key: "ID",
        }),
      });
      this.personelSource = new DataSource({
        store: new ArrayStore({
          data: null,
          key: "ID",
        }),
      });
      this.stopSource = new DataSource({
        store: new ArrayStore({
          data: null,
          key: "ID",
        }),
      });
    },
    async listele() {
      if (this.uretimEmri == "" || this.uretimEmri == null) {
        notify("Üretim Emri alanı boş olamaz..!", "error", 2000);
        return;
      }
      this.$vs.loading();
      await this.duruslariGetir(this.uretimEmri);
      await this.personelleriGetir(this.uretimEmri);
      await this.tezgahlariGetir(this.uretimEmri);
      this.$vs.loading.close();
    },
    // Tezgah Süreleri
    async tezgahlariGetir(urtKod) {
      this.kriterler1 = {
        metin1: urtKod.trim(),
        queryKey: "AktarilmisTezgahlariGetir",
      };
      await this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then((response) => {
          if (response.status == 200) {
            var satirlar = JSON.parse(response.data.data.dataJson);
            this.tezgahSource = new DataSource({
              store: new ArrayStore({
                data: satirlar,
                key: "ID",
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
    async tezgahSil(satir) {
      if (satir.ISDELETE == 1 || satir.ISDELETE == null) {
        notify("Tezgah Süresi Zaten Silinmiş..!", "error", 2000);
        return;
      }
      this.$vs.dialog({
        type: "confirm",
        color: "danger",
        title: `Satır Sil`,
        text: "Silmek istediğinizden eminmisiniz.",
        acceptText: "Sil",
        cancelText: "Vazgeç",
        accept: async () => {
          this.$vs.loading();
          this.kriterler1 = {
            metin1: satir.LOGICALREF.toString(),
            metin2: satir.ID.toString(),
            queryKey: "AktarilmisTezgahSil",
          };
          await this.$http
            .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
            .then((response) => {
              this.tezgahSource
                .store()
                .remove(satir.ID)
                .then(() => this.tezgahSource.reload());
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
      });
    },

    // Personel kısmı
    async personelleriGetir(urtKod) {
      this.kriterler1 = {
        metin1: urtKod.trim(),
        queryKey: "AktarilmisPersonelleriGetir",
      };
      await this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then((response) => {
          if (response.status == 200) {
            var satirlar = JSON.parse(response.data.data.dataJson);
            this.personelSource = new DataSource({
              store: new ArrayStore({
                data: satirlar,
                key: "ID",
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
    async personelSil(satir) {
      if (satir.ISDELETE == 1 || satir.ISDELETE == null) {
        notify("Tezgah Süresi Zaten Silinmiş..!", "error", 2000);
        return;
      }
      this.$vs.dialog({
        type: "confirm",
        color: "danger",
        title: `Satır Sil`,
        text: "Silmek istediğinizden eminmisiniz.",
        acceptText: "Sil",
        cancelText: "Vazgeç",
        accept: async () => {
          this.$vs.loading();
          this.kriterler1 = {
            metin1: satir.LOGICALREF.toString(),
            metin2: satir.ID.toString(),
            queryKey: "AktarilmisPersonelSil",
          };
          await this.$http
            .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
            .then((response) => {
              this.personelSource
                .store()
                .remove(satir.ID)
                .then(() => this.personelSource.reload());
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
      });
    },
    async cokluPersonelSil() {
      const OCCLIST = this.selectedRows
        .map((item) => item.OCCUPATIONID)
        .join(", ");
      const AKTARIMLIST = this.selectedRows.map((item) => item.ID).join(", ");

      this.$vs.dialog({
        type: "confirm",
        color: "danger",
        title: `Satır Sil`,
        text: "Seçilenlerin Hepsini Silmek istediğinizden eminmisiniz.",
        acceptText: "Sil",
        cancelText: "Vazgeç",
        accept: async () => {
          this.$vs.loading();
          this.kriterler1 = {
            metin1: OCCLIST, // IN şeklinde liste gidecek burada OCCUPATION
            metin2: AKTARIMLIST, // IN şeklinde liste gidecek burada AKTARIM TABLOSU
            queryKey: "AktarilmisCokluPersonelSil",
          };
          await this.$http
            .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
            .then((response) => {
              for (var i = 0; i < this.selectedRows.length; i++) {
                this.personelSource
                  .store()
                  .remove(this.selectedRows[i].ID)
                  .then(() => this.personelSource.reload());
              }
              this.selectedRows = [];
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
      });
    },

    // Duruslar Kısmı Okey
    async duruslariGetir(urtKod) {
      //AktarilmisDuruslariGetir
      this.kriterler1 = {
        metin1: urtKod.trim(),
        queryKey: "AktarilmisDuruslariGetir",
      };
      await this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then((response) => {
          if (response.status == 200) {
            var satirlar = JSON.parse(response.data.data.dataJson);
            this.stopSource = new DataSource({
              store: new ArrayStore({
                data: satirlar,
                key: "ID",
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
    async durusSil(satir) {
      if (satir.ISDELETE == 1 || satir.ISDELETE == null) {
        notify("Duruş Süresi Zaten Silinmiş..!", "error", 2000);
        return;
      }
      this.$vs.dialog({
        type: "confirm",
        color: "danger",
        title: `Evrak Sil`,
        text: "Silmek istediğinizden eminmisiniz.",
        acceptText: "Sil",
        cancelText: "Vazgeç",
        accept: async () => {
          this.$vs.loading();
          this.kriterler1 = {
            metin1: satir.LOGICALREF.toString(),
            metin2: satir.ID.toString(),
            queryKey: "AktarilmisDurusSil",
          };
          await this.$http
            .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
            .then((response) => {
              this.stopSource
                .store()
                .remove(satir.ID)
                .then(() => this.stopSource.reload());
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
      });
    },
    async onSelectionChanged(e) {
      this.selectedRows = e.selectedRowsData;
    },

    // AktarilmisUretimEmriTemizle
    async aktarımaAc() {
      if (this.uretimEmri == "" || this.uretimEmri == null) {
        notify("Üretim Emri alanı boş olamaz..!", "error", 2000);
        return;
      }
      this.$vs.dialog({
        type: "confirm",
        color: "danger",
        title: `Evrak Sil`,
        text: "Aktarıma açmak istediğinize eminmisiniz..?",
        acceptText: "Sil",
        cancelText: "Vazgeç",
        accept: async () => {
          this.$vs.loading();
          this.kriterler1 = {
            metin1: this.uretimEmri.trim(),
            queryKey: "AktarilmisUretimEmriTemizle",
          };
          await this.$http
            .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
            .then((response) => {
              this.$vs.notify({
                title: "Başarılı",
                text: "Üretim Emri Temizliği Tamamlandı..!",
                color: "success",
                position: "top-center",
              });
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
      });
    },
  },
};
</script>

<style></style>
