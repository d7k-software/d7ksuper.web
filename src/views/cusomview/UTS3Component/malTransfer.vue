<template>
  <div class="w-full">
    <div class="vx-row">
      <div class="vx-col w-full lg:w-3/12">
        <div class="vx-row mt-6">
          <div class="vx-col w-full">
            <small for="">Barkod Okut</small>
            <vx-input-group
              class="mb-base"
              prependClasses="border border-solid border-grey border-r-0"
            >
              <template slot="prepend">
                <div class="prepend-text" @click="formSearch()">
                  <a class="flex items-center text-sm">
                    <feather-icon icon="SearchIcon" svgClasses="w-5 h-5" />
                  </a>
                </div>
              </template>
              <vs-input
                placeholder="Barkod"
                v-model="transfer.barkod"
                icon-no-border
                class="w-full"
                @keyup.enter="formSearch()"
              />
            </vx-input-group>
          </div>
        </div>
        <div class="vx-row">
          <div class="vx-col w-full">
            <small for="">Malzeme Kodu</small>
            <vs-input
              disabled
              style="color: red"
              v-model="transfer.kod"
              icon-no-border
              class="w-full"
            />
          </div>
        </div>
        <div class="vx-row mt-2">
          <div class="vx-col w-full">
            <small for="">Ad</small>
            <vs-input
              disabled
              style="color: red"
              v-model="transfer.ad"
              icon-no-border
              class="w-full"
            />
          </div>
        </div>
        <div class="vx-row mt-2">
          <div class="vx-col w-full">
            <small for="">Seri No</small>
            <vs-input
              disabled
              style="color: red"
              v-model="transfer.seriNo"
              icon-no-border
              class="w-full"
            />
          </div>
        </div>
        <div class="vx-row mt-2">
          <div class="vx-col w-full">
            <small for="">Lot No</small>
            <vs-input
              disabled
              style="color: red"
              v-model="transfer.lotNo"
              icon-no-border
              class="w-full"
            />
          </div>
        </div>
        <div class="vx-row mt-2">
          <div class="vx-col w-full">
            <small for="">Miktar (Max Miktar: {{ transfer.orjMiktar }})</small>
            <vs-input
              :disabled="miktarDisabled"
              type="number"
              style="color: red"
              v-model="transfer.miktar"
              icon-no-border
              class="w-full"
            />
          </div>
        </div>
        <div class="vx-row mt-4">
          <div class="vx-col w-full lg:w-5/12">
            <vs-button
              class="w-full flex items-center justify-center text-center"
              style="height: 75px"
              color="success"
              @click="tekTransfer()"
              >Transfer Et
            </vs-button>
          </div>
          <div class="vx-col w-full lg:w-2/12"></div>
          <div class="vx-col w-full lg:w-5/12">
            <vs-button
              class="w-full flex items-center justify-center text-center"
              style="height: 75px"
              color="danger"
              @click="tumMalzemeyiTransfer()"
              >Tüm Malzemeyi Transfer Et
            </vs-button>
          </div>
        </div>
      </div>
      <div class="vx-col w-full md:w-9/12">
        <div class="vx-row">
          <div class="vx-col w-full text-center">
            <h4>Malzeme Seç Geri Al</h4>
          </div>
        </div>
        <hr />
        <div class="vx-row">
          <div class="vx-col w-full">
            <DxDataGrid
              :data-source="dataSource"
              :word-wrap-enabled="true"
              :show-borders="true"
              :show-row-lines="true"
              :row-alternation-enabled="false"
              :allow-column-reordering="true"
              :allow-column-resizing="true"
              :column-auto-width="true"
              :remote-operations="false"
              column-resizing-mode="widget"
              :column-min-width="80"
              height="30vh"
            >
              <DxPager
                :allowed-page-sizes="pageSizes"
                :show-page-size-selector="true"
              />
              <DxPaging :page-size="50" />
              <DxColumnFixing :enabled="false" />
              <DxColumnChooser :enabled="false" />
              <DxGroupPanel :visible="false" />
              <DxHeaderFilter :visible="true" />
              <DxFilterRow :visible="true" />
              <DxFilterPanel :visible="false" />
              <DxGrouping :auto-expand-all="false" />
              <DxExport :enabled="false" />
              <DxEditing
                :allow-updating="false"
                :allow-adding="false"
                :allow-deleting="false"
                mode="cell"
              />
              <!-- <DxSelection mode="single" :allowSelectAll="true" :width="40" /> -->
              <DxColumn
                data-field="KOD"
                caption="Kod"
                :allow-editing="false"
                :width="90"
              />
              <DxColumn data-field="AD" caption="Ad" :allow-editing="false" />
              <DxColumn
                data-field="SERINO"
                caption="SeriNo"
                :allow-editing="false"
              />
              <DxColumn
                :width="100"
                data-field="SF_MIKTAR"
                caption="Miktar"
                data-type="number"
                format="#,###"
                :allow-editing="false"
              />
              <DxColumn
                :width="120"
                data-field="UNITEKOD"
                caption="Unite Kod"
                :allow-editing="false"
              />
              <DxColumn
                :width="140"
                :fixed="true"
                caption="İşlemler"
                fixedPosition="right"
                cellTemplate="KartTemplate"
              ></DxColumn>

              <template #KartTemplate="{ data }">
                <div class="vx-row">
                  <div class="vx-col w-full">
                    <vs-button
                      class="w-full"
                      style="padding: 7px"
                      size="small"
                      color="danger"
                      @click="malzemeGeriAl(data.data)"
                      >Geri Al
                    </vs-button>
                  </div>
                </div>
              </template>
            </DxDataGrid>
          </div>
        </div>
        <div class="vx-row mt-2">
          <div class="vx-col w-full">
            <DxDataGrid
              :data-source="detaySource"
              :word-wrap-enabled="true"
              :show-borders="true"
              :show-row-lines="true"
              :row-alternation-enabled="false"
              :allow-column-reordering="true"
              :allow-column-resizing="true"
              :column-auto-width="true"
              :remote-operations="false"
              column-resizing-mode="widget"
              :column-min-width="80"
              height="15vh"
            >
              <DxColumnFixing :enabled="false" />
              <DxColumnChooser :enabled="false" />
              <DxGroupPanel :visible="false" />
              <DxHeaderFilter :visible="false" />
              <DxFilterRow :visible="false" />
              <DxFilterPanel :visible="false" />
              <DxGrouping :auto-expand-all="false" />
              <DxExport :enabled="false" />
              <DxEditing
                :allow-updating="false"
                :allow-adding="false"
                :allow-deleting="false"
                mode="cell"
              />
              <!-- <DxSelection mode="single" :allowSelectAll="true" :width="40" /> -->
              <DxColumn
                data-field="KOD"
                caption="Kod"
                :allow-editing="false"
                :width="90"
              />
              <DxColumn data-field="AD" caption="Ad" :allow-editing="false" />

              <DxColumn
                :width="100"
                data-field="SF_MIKTAR"
                caption="Miktar"
                data-type="number"
                format="#,###"
                :allow-editing="false"
              />
            </DxDataGrid>
          </div>
        </div>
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
import moment from "moment";
import notify from "devextreme/ui/notify";
import { BTabs, BTab } from "bootstrap-vue";
import DxButton from "devextreme-vue/button";
import { DxItem } from "devextreme-vue/form";
import DataSource from "devextreme/data/data_source";
import ArrayStore from "devextreme/data/array_store";

export default {
  props: {
    evrak: {
      type: Object,
      required: true,
    },
    mps1: {
      type: Object,
      required: true,
    },
    mps2: {
      type: Object,
      required: true,
    },
  },

  components: {
    BTabs,
    BTab,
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
    ArrayStore,
    DataSource,
    DxItem,
    DxButton,
    notify,
    moment,
  },
  data() {
    return {
      dataSource: new DataSource({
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
      pageSizes: [50, 100, 200, 500],
      transfer: {
        barkod: "",
        kod: "",
        ad: "",
        seriNo: "",
        lotNo: "",
        miktar: 0,
        orjMiktar: 0,
      },
      miktarDisabled: true,
    };
  },

  created() {
    this.getTable();
    this.getUts3MakDepoBilgi();
    //console.log("this.malEvrak", this.evrak);
    //console.log("this.malMps1", this.mps1);
    //console.log("this.malMps2", this.mps2);
  },
  methods: {
    async formSearch() {
      this.kriterler1 = {
        metin1: this.transfer.barkod,
        queryKey: "Uts3MlzTrsGetStok01",
      };
      this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then((response) => {
          var satirlar = JSON.parse(response.data.data.dataJson);
          if (satirlar.length > 0) {
            var satir = satirlar[0];
            if (satir.SONUC == 0) {
              this.$vs.dialog({
                title: "Hata",
                text: satir.ACIKLAMA,
                color: "danger",
                acceptText: "Tamam",
              });
              return;
            }

            this.transfer.kod = satir.KOD;
            this.transfer.ad = satir.AD;
            this.transfer.seriNo = satir.SERINO;
            this.transfer.lotNo = satir.LOTNO;
            this.transfer.miktar = satir.MIKTAR;
            this.transfer.orjMiktar = satir.MIKTAR;
            this.transfer.barkod = "";
            if (satir.MIKTAR_UPDATE == 0) {
              this.miktarDisabled = true;
            } else if (satir.MIKTAR_UPDATE == 1) {
              this.miktarDisabled = false;
            }
          }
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
    async tekTransfer() {
      if (this.transfer.seriNo == "" || this.transfer.seriNo == null) {
        this.$vs.notify({
          color: "warning",
          title: "Uyarı..",
          text: "Seri No boş olamaz..!",
          position: "top-center",
        });
        return;
      }
      if (this.transfer.miktar == 0 || this.transfer.miktar == null) {
        this.$vs.notify({
          color: "warning",
          title: "Uyarı..",
          text: "Miktar boş olamaz..!",
          position: "top-center",
        });
        return;
      }
      if (this.transfer.miktar > this.transfer.orjMiktar) {
        this.$vs.notify({
          color: "warning",
          title: "Uyarı..",
          text: "Miktar okutulandan fazla olamaz..",
          position: "top-center",
        });
        this.transfer.miktar = this.transfer.orjMiktar;
        return;
      }

      this.$vs.dialog({
        type: "confirm",
        color: "success",
        title: `Transfer Et`,
        text: "Transfer İşlemini Başlatmak İstediğinizden Eminmisiniz ?",
        acceptText: "Evet",
        cancelText: "Vazgeç",
        accept: async () => {
          this.$vs.loading();
          var jsonmodel = {
            TEZGAH: this.evrak && this.evrak.TEZGAH ? this.evrak.TEZGAH : "",
            SERINO:
              this.transfer && this.transfer.seriNo ? this.transfer.seriNo : "",
            MIKTAR:
              this.transfer && this.transfer.miktar ? this.transfer.miktar : 0,
            MPS1: this.mps1 && this.mps1.MPSNO ? this.mps1.MPSNO : "",
            MPS2: this.mps2 && this.mps2.MPSNO ? this.mps2.MPSNO : "",
            KOD: this.transfer && this.transfer.kod ? this.transfer.kod : "",
          };

          var jsonconvert = JSON.stringify(jsonmodel);
          var request = {
            FunctionName: "d7kRun",
            MacroName: "D7KSUP007",
            JsonParams: jsonconvert,
            MacroKey: "Uts3MlzTransferKaydet",
          };
          await this.$http
            .post("Com/RunMacroWithAuth", request)
            .then(async (response0) => {
              var response = JSON.parse(response0.data.data);
              if (response.result == true) {
                this.$vs.loading.close();
                this.$vs.notify({
                  title: "Başarılı",
                  text: "Transfer Tamamlandı..",
                  color: "success",
                  position: "top-center",
                });
                this.$emit("some-event"); // parent'ta tanımlı methodu tetikler
              } else {
                this.$vs.loading.close();
                this.$vs.dialog({
                  color: "danger",
                  title: "Hata..",
                  text: response.message,
                  acceptText: "Tamam",
                });
              }
            })
            .catch((response) => {
              this.$vs.loading.close();
              this.$vs.dialog({
                title: "Hata",
                text: response.message,
                color: "danger",
                acceptText: "Tamam",
              });
            });
        },
      });
    },
    async tumMalzemeyiTransfer() {
      this.$vs.dialog({
        type: "confirm",
        color: "success",
        title: `Transfer Et`,
        text: "Tüm Malzemeyi Transfer Etmek İstediğinizden Eminmisiniz ?",
        acceptText: "Evet",
        cancelText: "Vazgeç",
        accept: async () => {
          this.$vs.loading();
          var jsonmodel = {
            TEZGAH: this.evrak && this.evrak.TEZGAH ? this.evrak.TEZGAH : "",
            MPS1: this.mps1 && this.mps1.MPSNO ? this.mps1.MPSNO : "",
            MPS2: this.mps2 && this.mps2.MPSNO ? this.mps2.MPSNO : "",
            KOD1: this.mps1 && this.mps1.KOD ? this.mps1.KOD : "",
            KOD2: this.mps2 && this.mps2.KOD ? this.mps2.KOD : "",
          };

          var jsonconvert = JSON.stringify(jsonmodel);
          var request = {
            FunctionName: "d7kRun",
            MacroName: "D7KSUP007",
            JsonParams: jsonconvert,
            MacroKey: "Uts3MlzTransferTumMlzTrs",
          };
          await this.$http
            .post("Com/RunMacroWithAuth", request)
            .then(async (response0) => {
              var response = JSON.parse(response0.data.data);
              if (response.result == true) {
                this.$vs.loading.close();
                this.$vs.notify({
                  title: "Başarılı",
                  text: "Tüm Malzemelerin Transferi Tamamlandı..",
                  color: "success",
                  position: "top-center",
                });
                this.$emit("some-event"); // parent'ta tanımlı methodu tetikler
              } else {
                this.$vs.loading.close();
                this.$vs.dialog({
                  color: "danger",
                  title: "Hata..",
                  text: response.message,
                  acceptText: "Tamam",
                });
              }
            })
            .catch((response) => {
              this.$vs.loading.close();
              this.$vs.dialog({
                title: "Hata",
                text: response.message,
                color: "danger",
                acceptText: "Tamam",
              });
            });
        },
      });
    },
    async malzemeGeriAl(row) {
      if (row.SERINO == "" || row.SERINO == null) {
        this.$vs.notify({
          color: "warning",
          title: "Uyarı..",
          text: "Seri No boş olamaz..!",
          position: "top-center",
        });
        return;
      }
      this.$vs.dialog({
        type: "confirm",
        color: "success",
        title: `Transfer Et`,
        text: "Seçili Satırı Geri Almak İstediğinizden Eminmisiniz ?",
        acceptText: "Evet",
        cancelText: "Vazgeç",
        accept: async () => {
          this.$vs.loading();
          var jsonmodel = {
            TEZGAH: this.evrak.TEZGAH,
            SERINO: row.SERINO,
          };
          var jsonconvert = JSON.stringify(jsonmodel);
          var request = {
            FunctionName: "d7kRun",
            MacroName: "D7KSUP007",
            JsonParams: jsonconvert,
            MacroKey: "Uts3MlzGeriAl",
          };
          await this.$http
            .post("Com/RunMacroWithAuth", request)
            .then(async (response0) => {
              var response = JSON.parse(response0.data.data);
              if (response.result == true) {
                this.$vs.loading.close();
                this.$vs.notify({
                  title: "Başarılı",
                  text: "Geri alma işlemi başarılı...",
                  color: "success",
                  position: "top-center",
                });
                this.$emit("some-event"); // parent'ta tanımlı methodu tetikler
              } else {
                this.$vs.loading.close();
                this.$vs.dialog({
                  color: "danger",
                  title: "Hata..",
                  text: response.message,
                  acceptText: "Tamam",
                });
              }
            })
            .catch((response) => {
              this.$vs.loading.close();
              this.$vs.dialog({
                title: "Hata",
                text: response.message,
                color: "danger",
                acceptText: "Tamam",
              });
            });
        },
      });
    },
    async getTable() {
      this.kriterler1 = {
        metin1: this.evrak.TEZGAH,
        queryKey: "Uts3GetMakineDepo",
      };
      this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then((response) => {
          var satirlar = JSON.parse(response.data.data.dataJson);
          satirlar.forEach((or) => {
            this.dataSource
              .store()
              .insert(or)
              .then(() => this.dataSource.reload());
          });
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

    async getUts3MakDepoBilgi() {
      this.kriterler1 = {
        metin1: this.evrak.TEZGAH,
        queryKey: "Uts3MakDepoBilgi",
      };
      this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then((response) => {
          var satirlar = JSON.parse(response.data.data.dataJson);
          satirlar.forEach((or) => {
            this.detaySource
              .store()
              .insert(or)
              .then(() => this.detaySource.reload());
          });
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
  },
};
</script>

<style></style>
