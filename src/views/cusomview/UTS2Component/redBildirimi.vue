<template>
  <div class="vx-row mt-1">
    <div class="vx-col w-full lg:w-8/12">
      <div class="vx-row mt-1">
        <div class="vx-col w-full lg:w-8/12">
          <small for=""> Barkodu Okutunuz</small>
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
      <div class="vx-row">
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
          <small for="">Depo Miktar</small>
          <vs-input
            v-model="selectedDepoMik"
            style="color: red"
            type="number"
            disabled
            class="w-full"
          ></vs-input>
        </div>
      </div>

      <div class="vx-row mt-3">
        <div class="vx-col w-full lg:w-8/12">
          <vs-button class="w-full" color="dark" @click="hataKodlariGetir()">
            Hata Kodu Seçin
          </vs-button>
        </div>
        <div class="vx-col w-full lg:w-4/12" v-if="selectedHatakod">
          <label for=""> <b> Hata KOD: </b>{{ selectedHatakod.KOD }} </label>
          <br />
          <label for=""> <b> Hata AD: </b>{{ selectedHatakod.AD }} </label>
        </div>
      </div>
      <div class="vx-row mt-4">
        <div class="vx-col w-full lg:w-8/12">
          <small for="">Tezgah Seçim</small>
          <vs-select autocomplete class="w-full" v-model="selectedTezgah">
            <vs-select-item
              :key="index"
              :value="item.KOD"
              :text="item.KOD + ' - ' + item.AD"
              v-for="(item, index) in tezgahlar"
            />
          </vs-select>
        </div>
      </div>
      <div class="vx-row mt-1">
        <div class="vx-col w-full lg:w-8/12">
          <small for="">Operatör Seçim</small>
          <vs-select autocomplete class="w-full" v-model="selectedOperator">
            <vs-select-item
              :key="index"
              :value="item.KOD"
              :text="item.KOD + ' - ' + item.AD"
              v-for="(item, index) in operatorler"
            />
          </vs-select>
        </div>
      </div>
      <div class="vx-row mt-1">
        <div class="vx-col w-full lg:w-8/12">
          <small for="">Ret Miktar</small>
          <vs-input
            v-model="retMiktar"
            style="color: red"
            type="number"
            class="w-full"
          ></vs-input>
        </div>
      </div>

      <div class="vx-row mt-1"></div>
    </div>
    <div class="vx-col w-full lg:w-4/12">
      <div class="vx-row mt-1">
        <div class="vx-col w-full">
          <vs-button class="w-full" color="success" @click="kaydet()">
            Kaydet
          </vs-button>
        </div>
      </div>
      <div class="vx-row mt-1">
        <div class="vx-col w-full">
          <vs-button class="w-full" color="danger" @click="clearPage()">
            Temizle
          </vs-button>
        </div>
      </div>
    </div>

    <vs-popup title="Grup Türleri" :active.sync="turlerPopup">
      <div class="vx-row">
        <div
          class="vx-col w-full lg:w-4/12 mt-2 mb-2"
          v-for="tur in grupTurleri"
        >
          <vs-button class="w-full" color="danger" @click="hataKoduAc(tur)">
            {{ tur.KOD }}
          </vs-button>
        </div>
      </div>
    </vs-popup>
    <vs-popup title="Hata Türleri" :active.sync="prodPopup">
      <div class="vx-row">
        <div class="vx-col w-full lg:w-4/12 mt-3 mb-3" v-for="tur in hatalar">
          <vs-button class="w-full" color="warning" @click="hataSec(tur)">
            {{ tur.KOD }} - {{ tur.AD }}
          </vs-button>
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
      selectedKod: "",
      selectedAd: "",
      selectedDepoMik: 0,
      selectedSeri: "",
      barcode: "",
      selectedTezgah: null,
      selectedOperator: null,
      retMiktar: 0,
      tezgahlar: [],
      operatorler: [],
      grupTurleri: [],
      hatalar: [],
      turlerPopup: false,
      prodPopup: false,
      selectedHatakod: null,
    };
  },
  created() {
    this.tezgahSearch();
    this.operatorSearch();
  },
  computed: {},
  watch: {},
  methods: {
    //Uts2PlakaBolPlakaList
    //Uts2PlakaBolStok01Getir
    async listele() {
      this.selectedAd = "";
      this.selectedKod = "";
      this.selectedDepoMik = 0;
      this.selectedSeri = "";

      this.$vs.loading();
      this.kriterler1 = {
        metin1: this.barcode.toUpperCase(),
        queryKey: "Uts2RetBldStok01Getir",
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
              this.selectedDepoMik = satir.MIKTAR;
            } else {
              this.$vs.notify({
                title: "Uyarı",
                text: "Kod Bulunamadı..!",
                color: "warning",
                position: "top-center",
              });
            }
            this.barcode = "";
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
    async hataSec(row) {
      this.selectedHatakod = row;
      this.prodPopup = false;
    },
    async hataKoduAc(satir) {
      console.log(satir);
      this.turlerPopup = false;

      this.kriterler1 = {
        metin1: satir.KOD,
        queryKey: "Uts2RetBldHataList",
      };
      this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then((res) => {
          this.hatalar = JSON.parse(res.data.data.dataJson);
          this.prodPopup = true;
        });
    },
    async hataKodlariGetir() {
      this.kriterler1 = {
        queryKey: "Uts2RetBldHataGrupList",
      };
      this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then((res) => {
          this.grupTurleri = JSON.parse(res.data.data.dataJson);
          this.turlerPopup = true;
        });
    },
    async kaydet() {},
    async tezgahSearch() {
      this.kriterler1 = {
        queryKey: "Uts2TumTezgahList",
      };
      this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then((res) => {
          this.tezgahlar = JSON.parse(res.data.data.dataJson);
        });
    },
    async operatorSearch() {
      this.kriterler1 = {
        queryKey: "Uts2OprtList",
      };
      this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then((res) => {
          this.operatorler = JSON.parse(res.data.data.dataJson);
        });
    },
    async clearPage() {
      this.selectedKod = "";
      this.selectedAd = "";
      this.selectedSeri = "";
      this.barcode = "";
      this.selectedTezgah = null;
      this.selectedOperator = null;
      this.retMiktar = 0;
      this.selectedDepoMik = 0;
      this.grupTurleri = [];
      this.hatalar = [];
      this.selectedHatakod = null;
    },
  },
};
</script>
<style></style>
