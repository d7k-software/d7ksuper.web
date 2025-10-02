<template>
  <div>
    <div class="vx-row">
      <div class="vx-col w-full lg:w-3/12 mt-2">
        <small for="">Barkod Okut</small>
        <vx-input-group
          class="mb-base"
          prependClasses="border border-solid border-grey border-r-0"
        >
          <template slot="prepend">
            <div class="prepend-text" @click="malzemeListele()">
              <a class="flex items-center text-sm">
                <feather-icon icon="SearchIcon" svgClasses="w-5 h-5" />
              </a>
            </div>
          </template>
          <vs-input
            placeholder="Barkod"
            v-model="barcode"
            icon-no-border
            class="w-full"
            @keyup.enter="malzemeListele()"
          />
        </vx-input-group>
      </div>
      <div class="vx-col w-full lg:w-2/12">
        <vs-select
          class="w-full"
          :options="depolar"
          autocomplete
          label="Depolar"
          v-model="selectedDepo"
        >
          <vs-select-item
            :key="index"
            :value="item.KOD"
            :text="item.KOD"
            v-for="(item, index) in depolar"
          />
        </vs-select>
      </div>
      <div class="vx-col w-full lg:w-2/12">
        <vs-select
          class="w-full"
          :options="asamalar"
          autocomplete
          label="Aşamalar"
          v-model="selectedAsama"
        >
          <vs-select-item
            :key="index"
            :value="item.KOD"
            :text="item.KOD"
            v-for="(item, index) in asamalar"
          />
        </vs-select>
      </div>
      <div class="vx-col w-full lg:w-1/12 mt-6"></div>
      <div class="vx-col w-full lg:w-2/12 mt-6">
        <vs-button
          color="warning"
          class="w-full mt-2"
          @click="topluTransfer()"
          :disabled="transferSelected.length == 0"
        >
          Toplu Transfer ( {{ transferSelected.length || 0 }} )
        </vs-button>
      </div>
      <div class="vx-col w-full lg:w-2/12 mt-6">
        <vs-button color="success" class="w-full mt-2" @click="clearPage()">
          Temizle
        </vs-button>
      </div>
    </div>
    <div class="vx-row">
      <div class="vx-col w-full">
        <DxDataGrid
          :data-source="dataSource"
          :show-borders="true"
          :remote-operations="false"
          :column-min-width="50"
          :show-row-lines="true"
          :word-wrap-enabled="false"
          :row-alternation-enabled="false"
          :allow-column-reordering="false"
          :allow-column-resizing="false"
          :column-auto-width="true"
          column-resizing-mode="widget"
          height="20vh"
        >
          <DxEditing
            :allow-updating="false"
            :allow-adding="false"
            mode="cell"
            :allow-deleting="false"
            :use-icons="true"
          />

          <DxPaging :enabled="false" />

          <DxExport :enabled="false" :allow-export-selected-data="false" />
          <DxColumnFixing :enabled="true" />
          <DxColumnChooser :enabled="false" />
          <DxGroupPanel :visible="false" />
          <DxHeaderFilter :visible="false" />
          <DxFilterRow :visible="false" />
          <DxFilterPanel :visible="false" />
          <DxGrouping :auto-expand-all="false" />

          <DxColumn
            :width="140"
            data-field="KOD"
            caption="Kod"
            :allow-editing="false"
            :visible="true"
          />
          <DxColumn
            data-field="AD"
            caption="Ad"
            :allow-editing="false"
            :visible="true"
          />
          <DxColumn
            data-field="ASAMA"
            caption="Aşama"
            :allow-editing="false"
            :visible="true"
          />

          <DxColumn
            :width="120"
            :fixed="true"
            caption="İşlemler"
            fixedPosition="right"
            cellTemplate="KartTemplate"
          ></DxColumn>

          <template #KartTemplate="{ data }">
            <div class="flex flex-wrap">
              <vs-button
                class="w-full"
                style="padding: 2px"
                size="sm"
                color="success"
                @click="secimYap(data.data)"
                >Seç
              </vs-button>
            </div>
          </template>
        </DxDataGrid>
      </div>
    </div>
    <div class="vx-row mt-5">
      <div class="vx-col w-full">
        <DxDataGrid
          :data-source="productSource"
          :show-borders="true"
          :remote-operations="false"
          :column-min-width="50"
          :show-row-lines="true"
          :word-wrap-enabled="false"
          :row-alternation-enabled="false"
          :allow-column-reordering="false"
          :allow-column-resizing="false"
          :column-auto-width="true"
          column-resizing-mode="widget"
          height="20vh"
          @selection-changed="onSelectionChanged"
        >
          <DxSelection mode="multiple" :allowSelectAll="true" :width="40" />
          <DxEditing
            :allow-updating="false"
            :allow-adding="false"
            mode="cell"
            :allow-deleting="false"
            :use-icons="true"
          />

          <DxPaging :enabled="false" />

          <DxExport :enabled="false" :allow-export-selected-data="false" />
          <DxColumnFixing :enabled="true" />
          <DxColumnChooser :enabled="false" />
          <DxGroupPanel :visible="false" />
          <DxHeaderFilter :visible="false" />
          <DxFilterRow :visible="false" />
          <DxFilterPanel :visible="false" />
          <DxGrouping :auto-expand-all="false" />

          <DxColumn
            :width="140"
            data-field="KOD"
            caption="Kod"
            :allow-editing="false"
            :visible="true"
          />
          <DxColumn
            data-field="AD"
            caption="Ad"
            :allow-editing="false"
            :visible="true"
          />
          <DxColumn
            data-field="SERINO"
            caption="Serino"
            :allow-editing="false"
            :visible="true"
          />
          <DxColumn
            data-field="LOTNUMBER"
            caption="Lot No"
            :allow-editing="false"
            :visible="true"
          />
          <DxColumn
            data-field="ASAMA"
            caption="Aşama"
            :allow-editing="false"
            :visible="true"
          />
          <DxColumn
            data-field="DEPO"
            caption="Depo"
            :allow-editing="false"
            :visible="true"
          />
          <DxColumn
            data-field="L1"
            caption="L1"
            :allow-editing="false"
            :visible="true"
          />
          <DxColumn
            data-field="L2"
            caption="L2"
            :allow-editing="false"
            :visible="true"
          />
          <DxColumn
            data-field="L3"
            caption="L3"
            :allow-editing="false"
            :visible="true"
          />
          <DxColumn
            data-field="SF_MIKTAR"
            caption="Miktar"
            :allow-editing="false"
            :visible="true"
          />

          <DxColumn
            :width="160"
            :fixed="true"
            caption="İşlemler"
            fixedPosition="right"
            cellTemplate="KartTemplate"
          ></DxColumn>

          <template #KartTemplate="{ data }">
            <div class="flex flex-wrap">
              <vs-button
                class="w-full"
                style="padding: 2px"
                size="sm"
                color="success"
                @click="malzemeTransferSend(data.data)"
                >Transfer Et
              </vs-button>
            </div>
          </template>
        </DxDataGrid>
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
import vSelect from "vue-select";
import DxDateBox from "devextreme-vue/date-box";
export default {
  props: {
    makine: {
      type: Object,
    },
    veri: {
      type: Object,
    },
  },
  components: {
    DxDateBox,
    vSelect,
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
        }),
      }),
      productSource: new DataSource({
        store: new ArrayStore({
          data: null,
        }),
      }),
      barcode: "",
      depolar: [],
      selectedAsama: "",
      asamalar: [],
      selectedDepo: "",
      transferSelected: [],
      selectedRows: [],
    };
  },
  created() {
    this.depolariGetir();
    this.asamaGetir();
  },
  methods: {
    async topluTransfer() {
      if (!this.makine.TEZGAHKOD || this.makine.TEZGAHKOD.trim() === "") {
        this.$vs.notify({
          title: "Uyarı",
          text: "Lütfen tezgah Seçiniz..!",
          color: "warning", // küçük harfle daha doğru olur
          position: "top-center",
          time: 6000,
        });
        return;
      }

      var seriler = "";
      if (this.transferSelected == null || this.transferSelected.length == 0) {
        this.$vs.notify({
          title: "Uyarı",
          text: "Toplu Gönderim İçin Satır Seçmelisiniz..!",
          color: "Warning",
          position: "top-center",
          time: 6000,
        });
        return;
      }

      seriler = this.transferSelected.map((x) => x.SERINO).join("_");

      this.$vs.dialog({
        type: "confirm",
        color: "danger",
        title: `Toplu Transfer`,
        text: "Toplu Malzeme Transferi Yapmak İstediğinizden Eminmisiniz ?",
        acceptText: "Evet",
        cancelText: "Vazgeç",
        accept: async () => {
          this.$vs.loading();
          var jsonmodel = {
            TEZGAH: this.makine.TEZGAHKOD,
            MPSNO: this.veri.EVRAKNO,
            SERINO: seriler,
          };

          var jsonconvert = JSON.stringify(jsonmodel);
          var request = {
            FunctionName: "d7kRun",
            MacroName: "PLS-082",
            JsonParams: jsonconvert,
            MacroKey: "Uts2TopluMlzTransfer",
          };
          await this.$http
            .post("Com/RunMacroWithAuth", request)
            .then(async (response0) => {
              this.$vs.loading.close();
              var response = JSON.parse(response0.data.data);
              if (response.result == true) {
                this.$vs.notify({
                  title: "Başarılı",
                  text: "İşlem Başarılı",
                  color: "success",
                  position: "top-center",
                });
                this.$emit("some-event");
              } else {
                this.$vs.loading.close();
                this.$vs.notify({
                  title: "Hata",
                  text:
                    "İşlem Hatalı Lütfen Tekrar Deneyiniz !!" +
                    response.message,
                  color: "danger",
                  position: "top-center",
                  time: 6000,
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

          this.$vs.loading.close();
        },
      });
    },
    async onSelectionChanged(e) {
      this.transferSelected = e.selectedRowsData;
    },
    async malzemeTransferSend(satir) {
      if (!this.makine.TEZGAHKOD || this.makine.TEZGAHKOD.trim() === "") {
        this.$vs.notify({
          title: "Uyarı",
          text: "Lütfen tezgah Seçiniz..!",
          color: "warning", // küçük harfle daha doğru olur
          position: "top-center",
          time: 6000,
        });
        return;
      }
      this.$vs.dialog({
        type: "confirm",
        color: "danger",
        title: `Transfer`,
        text: "Malzeme Transferi Yapmak İstediğinize Eminmisiniz ?",
        acceptText: "Evet",
        cancelText: "Vazgeç",
        accept: async () => {
          this.$vs.loading();
          var jsonmodel = {
            TEZGAH: this.makine.TEZGAHKOD,
            MPSNO: this.veri.EVRAKNO,
            SERINO: satir.SERINO,
          };

          var jsonconvert = JSON.stringify(jsonmodel);
          var request = {
            FunctionName: "d7kRun",
            MacroName: "PLS-082",
            JsonParams: jsonconvert,
            MacroKey: "Uts2MlzTransfer",
          };
          await this.$http
            .post("Com/RunMacroWithAuth", request)
            .then(async (response0) => {
              this.$vs.loading.close();
              var response = JSON.parse(response0.data.data);
              if (response.result == true) {
                this.$vs.notify({
                  title: "Başarılı",
                  text: "İşlem Başarılı",
                  color: "success",
                  position: "top-center",
                });
                this.$emit("some-event");
              } else {
                this.$vs.loading.close();
                this.$vs.notify({
                  title: "Hata",
                  text:
                    "İşlem Hatalı Lütfen Tekrar Deneyiniz !!" +
                    response.message,
                  color: "danger",
                  position: "top-center",
                  time: 6000,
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

          this.$vs.loading.close();
        },
      });
    },
    async clearPage() {
      this.barcode = "";
      this.asamalar = "";
      this.selectedDepo = "";
      this.productSource = new DataSource({
        store: new ArrayStore({
          data: null,
        }),
      });
      this.dataSource = new DataSource({
        store: new ArrayStore({
          data: null,
        }),
      });
    },
    async secimYap(satir) {
      this.$vs.loading();
      this.kriterler1 = {
        metin1: satir.KOD,
        metin2: satir.ASAMA,
        metin3: this.selectedDepo,
        queryKey: "Uts2StokBulDetay",
      };
      this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then((response) => {
          this.$vs.loading.close();
          if (response.status == 200) {
            var satirlar = JSON.parse(response.data.data.dataJson);
            this.productSource = new DataSource({
              store: new ArrayStore({
                data: satirlar,
              }),
            });
            this.productSource.reload();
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

    async malzemeListele() {
      if (this.barcode == "" || this.barcode == null) {
        this.$vs.notify({
          title: "Hata",
          text: "Kod Boş Olamaz..!",
          color: "danger",
          position: "top-center",
        });
        return;
      }
      this.productSource = new DataSource({
        store: new ArrayStore({
          data: null,
        }),
      });
      this.dataSource = new DataSource({
        store: new ArrayStore({
          data: null,
        }),
      });
      this.$vs.loading();
      this.kriterler1 = {
        metin1: this.barcode ? this.barcode.toUpperCase().trim() : "",
        metin2: this.selectedAsama ? this.selectedAsama : "",
        metin3: this.selectedDepo ? this.selectedDepo : "",
        queryKey: "Uts2StokBul",
      };

      this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then((response) => {
          this.$vs.loading.close();
          if (response.status == 200) {
            var satirlar = JSON.parse(response.data.data.dataJson);
            this.dataSource = new DataSource({
              store: new ArrayStore({
                data: satirlar,
              }),
            });
            this.dataSource.reload();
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
    //Eklenecek ürün search
    urunOnSearch(search, loading) {
      if (search.length >= 4) {
        loading(true);
        search = search.toUpperCase();
        this.urunsearch(loading, search, this);
      }
    },
    urunsearch(loading, search, vm) {
      this.kriterler1 = {
        metin1: search,
        queryKey: "LogoStandartMaliyetUrunEkleSearch",
      };
      this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then((res) => {
          vm.urunler = JSON.parse(res.data.data.dataJson);
          loading(false);
        });
    },
    async depolariGetir() {
      this.$vs.loading();
      this.kriterler1 = {
        queryKey: "Uts2GetDepo",
      };
      this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then((response) => {
          this.$vs.loading.close();
          if (response.status == 200) {
            this.depolar = JSON.parse(response.data.data.dataJson);
            this.selectedDepo = "IML";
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
    async asamaGetir() {
      this.$vs.loading();
      this.kriterler1 = {
        queryKey: "Uts2GetAsama",
      };
      this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then((response) => {
          this.$vs.loading.close();
          if (response.status == 200) {
            this.asamalar = JSON.parse(response.data.data.dataJson);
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
  },
};
</script>
<style></style>
