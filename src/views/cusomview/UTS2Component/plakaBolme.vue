<template>
  <div class="vx-row mt-1">
    <div class="vx-col w-full lg:w-8/12">
      <div class="vx-row mt-1">
        <div class="vx-col w-full lg:w-8/12">
          <small for="">Bölünecek Plaka Barkodu</small>
          <vx-input-group
            class="mb-base"
            prependClasses="border border-solid border-grey border-r-0"
          >
            <template slot="prepend">
              <div class="prepend-text" @click="listele()">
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
              @keyup.enter="listele()"
            />
          </vx-input-group>
        </div>
      </div>
      <div class="vx-row mt-4">
        <div class="vx-col w-full lg:w-8/12">
          <label for="">Yeni Plaka</label>

          <v-select
            :filterable="false"
            :options="plakaList"
            v-model="newPlaka"
            style="width: 100% !important"
            :getOptionLabel="(plakaList) => plakaList.AD"
            @search="plakaOnSearch"
          >
            <template slot="no-options">Plaka ara..</template>
            <template slot="option" slot-scope="option">
              <div class="d-center">
                {{ option["KOD"] }} - {{ option["AD"] }}
              </div>
            </template>
            <template slot="selected-option" slot-scope="option">
              <div class="selected d-center">
                {{ option["KOD"] }} - {{ option["AD"] }}
              </div>
            </template>
          </v-select>
        </div>
      </div>
      <hr />
      <div class="vx-row mt-1">
        <div class="vx-col w-full lg:w-8/12">
          <small for="">Ürün Kodu</small>
          <vs-input
            v-model="selectedKod"
            style="color: red"
            disabled
            class="w-full"
          ></vs-input>
        </div>
      </div>
      <div class="vx-row mt-1">
        <div class="vx-col w-full lg:w-8/12">
          <small for="">Ürün Adı</small>
          <vs-input
            v-model="selectedAd"
            style="color: red"
            disabled
            class="w-full"
          ></vs-input>
        </div>
      </div>
      <div class="vx-row mt-1">
        <div class="vx-col w-full lg:w-8/12">
          <small for="">Depo</small>
          <vs-input
            v-model="selectedDepo"
            style="color: red"
            disabled
            class="w-full"
          ></vs-input>
        </div>
      </div>
      <div class="vx-row mt-1">
        <div class="vx-col w-full lg:w-8/12">
          <small for="">Toplam Plaka Miktarı</small>
          <vs-input
            v-model="selectedPlakaMik"
            style="color: red"
            disabled
            class="w-full"
          ></vs-input>
        </div>
      </div>

      <div class="vx-row mt-4">
        <div class="vx-col w-full lg:w-8/12">
          <small for="">1 Plakadan Çıkan Miktar</small>
          <vs-input
            v-model="plakaCikanMiktar"
            style="color: red"
            type="number"
            class="w-full"
          ></vs-input>
        </div>
      </div>
      <div class="vx-row mt-1">
        <div class="vx-col w-full lg:w-8/12">
          <small for="">Bölünecek Plaka Miktar</small>
          <vs-input
            v-model="bolmeMiktar"
            style="color: red"
            type="number"
            class="w-full"
          ></vs-input>
        </div>
      </div>

      <div class="vx-row mt-1"></div>
    </div>
    <div class="vx-col w-full lg:w-4/12">
      <vs-button class="w-full" color="danger" @click="plakaSend()"
        >İşlem Yap
      </vs-button>
    </div>

    <vs-popup title="Ürünler" :active.sync="prodPopup">
      <div class="vx-row mt-2 mb-6">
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
            height="60vh"
          >
            <DxEditing
              :allow-updating="false"
              :allow-adding="false"
              mode="cell"
              :allow-deleting="false"
              :use-icons="true"
            />

            <DxPaging :enabled="true" />
            <DxPager
              :show-page-size-selector="true"
              :allowed-page-sizes="pageSizes"
              :show-info="true"
            />
            <DxExport :enabled="false" :allow-export-selected-data="false" />
            <DxColumnFixing :enabled="true" />
            <DxColumnChooser :enabled="false" />
            <DxGroupPanel :visible="false" />
            <DxHeaderFilter :visible="true" />
            <DxFilterRow :visible="true" />
            <DxFilterPanel :visible="true" />
            <DxGrouping :auto-expand-all="false" />

            <DxColumn
              :width="120"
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
                  color="danger"
                  @click="selectRow(data.data)"
                  >Seç
                </vs-button>
              </div>
            </template>
          </DxDataGrid>
        </div>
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

      pageSizes: [10, 20, 40, 50],
      plakaList: [],
      selectedKod: "",
      selectedAd: "",
      selectedDepo: "",
      selectedLotno: "",
      selectedAsama: "",
      selectedSeriNo: "",
      barcode: "",
      newPlaka: null,
      selectedPlakaMik: 0,
      plakaCikanMiktar: 0,
      bolmeMiktar: 0,
      prodPopup: false,
    };
  },
  created() {
    this.clearPage();
  },
  computed: {},
  watch: {},
  methods: {
    //Uts2PlakaBolPlakaList
    //Uts2PlakaBolStok01Getir
    async listele() {
      this.selectedAd = "";
      this.selectedKod = "";
      this.selectedDepo = "";
      this.selectedAsama = "";
      this.selectedLotno = "";
      this.selectedPlakaMik = 0;
      this.selectedSeriNo = "";

      this.$vs.loading();
      this.kriterler1 = {
        metin1: this.barcode.toUpperCase(),
        queryKey: "Uts2PlakaBolStok01Getir",
      };
      this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then((response) => {
          this.$vs.loading.close();
          if (response.status == 200) {
            var satirlar = JSON.parse(response.data.data.dataJson);
            if (satirlar.length > 0) {
              var satir = satirlar[0];
              this.selectedAd = satir.AD;
              this.selectedKod = satir.KOD;
              this.selectedDepo = satir.DEPO;
              this.selectedAsama = satir.ASAMA;
              this.selectedLotno = satir.LOTNO;
              this.selectedPlakaMik = satir.MIKTAR;
              this.selectedSeriNo = satir.SERINO;
            }
            this.barcode = "";
            this.clearPage();
            this.$emit("some-event");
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
    async plakaSend() {
      this.$vs.dialog({
        type: "confirm",
        color: "success",
        title: `Plaka Bölme`,
        text: "Plaka Bölme Yapmak İstediğinizden Eminmisiniz ?",
        acceptText: "Evet",
        cancelText: "Vazgeç",
        accept: async () => {
          this.$vs.loading();
          var jsonmodel = {
            SERINO: this.selectedSeriNo,
            PLKOD: this.selectedKod,
            YENIPLKOD: this.newPlaka.KOD,
            CIKANMIK: parseInt(this.plakaCikanMiktar),
            BOLMIK: parseInt(this.bolmeMiktar),
          };

          var jsonconvert = JSON.stringify(jsonmodel);
          var request = {
            FunctionName: "d7kRun",
            MacroName: "PLS-082",
            JsonParams: jsonconvert,
            MacroKey: "Uts2PlakaBol",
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
                this.clearPage();
              } else {
                this.$vs.loading.close();
                this.$vs.dialog({
                  title: "Hata",
                  text:
                    "İşlem Hatalı Lütfen Tekrar Deneyiniz !!" +
                    response.message,
                  color: "danger",
                  position: "top-center",
                  acceptText: "Tamam",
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
        },
      });
    },

    plakaOnSearch(search, loading) {
      if (search.length >= 4) {
        loading(true);
        this.plakaSearch(loading, search, this);
      }
    },
    plakaSearch(loading, search, vm) {
      this.kriterler1 = {
        metin1: search,
        queryKey: "Uts2PlakaBolPlakaList",
      };
      this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then((res) => {
          vm.plakaList = JSON.parse(res.data.data.dataJson);

          loading(false);
        });
    },
    clearPage() {
      this.selectedKod = "";
      this.selectedAd = "";
      this.selectedDepo = "";
      this.newPlaka = null;
      this.barcode = "";
      this.selectedPlakaMik = 0;
      this.plakaCikanMiktar = 0;
      this.bolmeMiktar = 0;
      this.selectedSeriNo = "";
    },
  },
};
</script>
<style></style>
