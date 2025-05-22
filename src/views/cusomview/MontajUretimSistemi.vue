<template>
  <div>
    <div class="vx-row">
      <div class="vx-col w-full">
        <b-tabs v-model="activeTabIndex">
          <b-tab title="Evrak" active title-link-class="disabled-tab">
            <div class="vx-row">
              <div class="vx-col w-full lg:w-4/12">
                <div class="vx-row">
                  <div class="vx-col w-full">
                    <small for="">Barkod Okut</small>
                    <vx-input-group
                      prependClasses="border border-solid border-grey border-r-0"
                    >
                      <template slot="prepend">
                        <div class="prepend-text" @click="listele()">
                          <a class="flex items-center text-sm">
                            <feather-icon
                              icon="SearchIcon"
                              svgClasses="w-5 h-5"
                            />
                          </a>
                        </div>
                      </template>
                      <vs-input
                        placeholder="Barkod"
                        v-model="barcodeCode"
                        icon-no-border
                        class="w-full"
                        @keyup.enter="listele()"
                      />
                    </vx-input-group>
                  </div>
                </div>
                <div class="vx-row">
                  <div class="vx-col w-full">
                    <small for="">Operator</small>
                    <vx-input-group
                      prependClasses="border border-solid border-grey border-r-0"
                    >
                      <template slot="prepend">
                        <div class="prepend-text" @click="operatorOpenPop()">
                          <a class="flex items-center text-sm">
                            <feather-icon
                              icon="ListIcon"
                              svgClasses="w-5 h-5"
                            />
                          </a>
                        </div>
                      </template>
                      <vs-input
                        placeholder="OPERATOR"
                        v-model="product.OPR"
                        icon-no-border
                        class="w-full"
                      />
                    </vx-input-group>
                  </div>
                </div>
                <div class="vx-row mt-1">
                  <div class="vx-col w-full">
                    <small for="">Vardiya</small>
                    <vx-input-group
                      prependClasses="border border-solid border-grey border-r-0"
                    >
                      <template slot="prepend">
                        <div class="prepend-text" @click="vardiyaOpenPop()">
                          <a class="flex items-center text-sm">
                            <feather-icon
                              icon="ListIcon"
                              svgClasses="w-5 h-5"
                            />
                          </a>
                        </div>
                      </template>
                      <vs-input
                        placeholder="VARDİYA"
                        v-model="product.VRD"
                        icon-no-border
                        class="w-full"
                      />
                    </vx-input-group>
                  </div>
                </div>
                <div class="vx-row mt-1">
                  <div class="vx-col w-full">
                    <small for="">Tezgah</small>
                    <vx-input-group
                      prependClasses="border border-solid border-grey border-r-0"
                    >
                      <template slot="prepend">
                        <div class="prepend-text" @click="tezgahOpenPop()">
                          <a class="flex items-center text-sm">
                            <feather-icon
                              icon="ListIcon"
                              svgClasses="w-5 h-5"
                            />
                          </a>
                        </div>
                      </template>
                      <vs-input
                        placeholder="TEZGAH"
                        v-model="product.TZG"
                        icon-no-border
                        class="w-full"
                      />
                    </vx-input-group>
                  </div>
                </div>
                <div class="vx-row mt-1">
                  <div class="vx-col w-full lg:w-6/12">
                    <vs-input
                      class="w-full bold-input"
                      label="KASA MİKTARI"
                      style="color: red; background-color: white"
                      v-model="product.MIK"
                      disabled
                    />
                  </div>
                  <div class="vx-col w-full lg:w-6/12 mt-2">
                    <vs-button
                      color="dark"
                      class="w-full mt-6"
                      @click="() => ((kasaMikPopup = true), (kasaMik = 0))"
                    >
                      DEĞİŞTİR
                    </vs-button>
                  </div>
                </div>
                <div class="vx-row mt-1">
                  <div class="vx-col w-full">
                    <vs-input
                      class="w-full bold-input"
                      label="KOD"
                      v-model="product.KOD"
                      style="color: red; background-color: white"
                      disabled
                    />
                  </div>
                </div>
                <div class="vx-row mt-1">
                  <div class="vx-col w-full">
                    <vs-input
                      class="w-full bold-input"
                      label="AD"
                      v-model="product.AD"
                      style="color: red; background-color: white"
                      disabled
                    />
                  </div>
                </div>
                <div class="vx-row mt-1">
                  <div class="vx-col w-full">
                    <vs-input
                      class="w-full bold-input"
                      label="YMKOD"
                      v-model="product.YMKOD"
                      style="color: red; background-color: white"
                      disabled
                    />
                  </div>
                </div>
                <div class="vx-row mt-1">
                  <div class="vx-col w-full">
                    <vs-input
                      class="w-full bold-input"
                      label="DEPO MİKTARI"
                      v-model="product.DEPOMIK"
                      style="color: red; background-color: white"
                      disabled
                    />
                  </div>
                </div>
                <div class="vx-row mt-1">
                  <div class="vx-col w-full">
                    <vs-input
                      class="w-full bold-input"
                      label="OKUTULAN"
                      v-model="product.OKUTULAN"
                      style="color: red; background-color: white"
                      disabled
                    />
                  </div>
                </div>
              </div>
              <div class="vx-col w-full lg:w-8/12">
                <div class="vx-row">
                  <div class="vx-col w-full lg:w-4/12 mt-2">
                    <vs-button
                      color="danger"
                      class="w-full mt-4"
                      style="height: 60px"
                      @click="kasaEtiketiAl()"
                    >
                      KASA ETİKETİ AL
                    </vs-button>
                  </div>
                  <div class="vx-col w-full lg:w-4/12 mt-2">
                    <vs-button
                      color="dark"
                      class="w-full mt-4"
                      style="height: 60px"
                      @click="ekranTemizle()"
                    >
                      EKRANI TEMİZLE
                    </vs-button>
                  </div>
                  <div class="vx-col w-full lg:w-4/12 mt-2">
                    <vs-button
                      color="dark"
                      class="w-full mt-4"
                      style="height: 60px"
                    >
                      KESİM SİSTEMİ
                    </vs-button>
                  </div>
                </div>
                <div class="vx-row">
                  <div class="vx-col w-full lg:w-4/12 mt-2">
                    <vs-button
                      color="danger"
                      class="w-full mt-4"
                      style="height: 60px"
                    >
                      ÇIKIŞ
                    </vs-button>
                  </div>
                  <div class="vx-col w-full lg:w-4/12 mt-2">
                    <vs-button
                      color="dark"
                      class="w-full mt-4"
                      style="height: 60px"
                      @click="son9Urt()"
                    >
                      SON 9 ÜRETİM
                    </vs-button>
                  </div>
                  <div class="vx-col w-full lg:w-4/12 mt-2">
                    <vs-button
                      color="dark"
                      class="w-full mt-4"
                      style="height: 60px"
                    >
                      KESİLENLER LİSTESİ
                    </vs-button>
                  </div>
                </div>
                <div class="vx-row">
                  <div class="vx-col w-full lg:w-4/12 mt-2"></div>
                  <div class="vx-col w-full lg:w-4/12 mt-2">
                    <vs-button
                      color="dark"
                      class="w-full mt-4"
                      style="height: 60px"
                    >
                      YARI MAMUL URT BAŞLAT
                    </vs-button>
                  </div>
                  <div class="vx-col w-full lg:w-4/12 mt-2">
                    <vs-button
                      color="dark"
                      class="w-full mt-4"
                      style="height: 60px"
                    >
                      YARI MAMUL TRANSFER
                    </vs-button>
                  </div>
                </div>
                <div class="vx-row">
                  <div class="vx-col w-full">
                    <b-table
                      :items="urtList"
                      bordered
                      striped
                      hover
                      head-variant="dark"
                      sticky-header="40vh"
                    >
                    </b-table>
                  </div>
                </div>
              </div>
            </div>
          </b-tab>
          <b-tab title="Etk İşlm" title-link-class="disabled-tab">
            <div class="vx-row mt-3">
              <div class="vx-col w-full md:w-2/12">
                <vs-button
                  block
                  @click="backButton()"
                  color="dark"
                  class="w-full"
                  size="small"
                  icon-pack="feather"
                  icon="icon-arrow-left"
                >
                  Geri
                </vs-button>
              </div>
            </div>
            <div class="vx-row mt-3" v-if="etiketIslemleriEvrak">
              <div class="vx-col w-full">
                <etiketislem
                  :evrak="etiketIslemleriEvrak"
                  @some-event="backButton"
                />
              </div>
            </div>
          </b-tab>
        </b-tabs>
      </div>
    </div>

    <vs-popup
      style="z-index: 60 !important; background-color: #2c2c2c"
      class="holamundo"
      title="Operatorler"
      :active.sync="operatorlerPopup"
    >
      <div class="vx-row mb-2">
        <div
          class="vx-col w-full"
          style="
            text-align: center;
            height: 50vh;
            display: flex;
            flex-direction: column;
          "
        >
          <b-form-input
            v-model="searchOperator"
            placeholder="Ara: Kod veya Ad"
            class="mb-4"
          ></b-form-input>
          <b-table
            ref="operatorTable"
            :items="operatorler"
            :filter="searchOperator"
            :filter-included-fields="['KOD', 'AD']"
            bordered
            striped
            hover
            head-variant="dark"
            selectable
            select-mode="single"
            @row-selected="onRowCoklu"
            :selected-variant="'primary'"
            sticky-header="40vh"
          >
            <template #cell(KOD)="data">
              <span class="text-left d-block">{{ data.item.KOD }}</span>
            </template>
            <template #cell(AD)="data">
              <span class="text-left d-block">{{ data.item.AD }}</span>
            </template>
          </b-table>
        </div>
      </div>

      <div class="vx-row mt-5">
        <div class="vx-col w-full lg:w-3/12"></div>

        <div class="vx-col w-full lg:w-6/12">
          <vs-button color="success" class="w-full" @click="operatorSec()">
            Operator Seç
          </vs-button>
        </div>
        <div class="vx-col w-full lg:w-3/12"></div>
      </div>
    </vs-popup>
    <vs-popup
      style="z-index: 60 !important; background-color: #2c2c2c"
      class="holamundo"
      title="Vardiyalar"
      :active.sync="vardiyalarPopup"
    >
      <div class="vx-row mb-2">
        <div
          class="vx-col w-full"
          style="
            text-align: center;
            height: 50vh;
            display: flex;
            flex-direction: column;
          "
        >
          <b-form-input
            v-model="searchVardiya"
            placeholder="Ara: Kod veya Ad"
            class="mb-4"
          ></b-form-input>
          <b-table
            ref="vardiyalarTable"
            :items="vardiyalar"
            :filter="searchVardiya"
            :filter-included-fields="['KOD', 'AD']"
            bordered
            striped
            hover
            head-variant="dark"
            selectable
            select-mode="single"
            @row-selected="onRowVardiya"
            :selected-variant="'primary'"
            sticky-header="40vh"
          >
            <template #cell(KOD)="data">
              <span class="text-left d-block">{{ data.item.KOD }}</span>
            </template>
            <template #cell(AD)="data">
              <span class="text-left d-block">{{ data.item.AD }}</span>
            </template>
          </b-table>
        </div>
      </div>

      <div class="vx-row mt-5">
        <div class="vx-col w-full lg:w-3/12"></div>

        <div class="vx-col w-full lg:w-6/12">
          <vs-button color="success" class="w-full" @click="vardiyaSec()">
            Vardiya Seç
          </vs-button>
        </div>
        <div class="vx-col w-full lg:w-3/12"></div>
      </div>
    </vs-popup>
    <vs-popup
      style="z-index: 60 !important; background-color: #2c2c2c"
      class="holamundo"
      title="Tezgahlar"
      :active.sync="tezgahlarPopup"
    >
      <div class="vx-row mb-2">
        <div
          class="vx-col w-full"
          style="
            text-align: center;
            height: 50vh;
            display: flex;
            flex-direction: column;
          "
        >
          <b-form-input
            v-model="searchTezgah"
            placeholder="Ara: Kod veya Ad"
            class="mb-4"
          ></b-form-input>
          <b-table
            ref="tezgahlarTable"
            :items="tezgahlar"
            :filter="searchTezgah"
            :filter-included-fields="['KOD', 'AD']"
            bordered
            striped
            hover
            head-variant="dark"
            selectable
            select-mode="single"
            @row-selected="onRowTezgah"
            :selected-variant="'primary'"
            sticky-header="40vh"
          >
            <template #cell(KOD)="data">
              <span class="text-left d-block">{{ data.item.KOD }}</span>
            </template>
            <template #cell(AD)="data">
              <span class="text-left d-block">{{ data.item.AD }}</span>
            </template>
          </b-table>
        </div>
      </div>

      <div class="vx-row mt-5">
        <div class="vx-col w-full lg:w-3/12"></div>

        <div class="vx-col w-full lg:w-6/12">
          <vs-button color="success" class="w-full" @click="tezgahSec()">
            Tezgah Seç
          </vs-button>
        </div>
        <div class="vx-col w-full lg:w-3/12"></div>
      </div>
    </vs-popup>
    <vs-popup
      style="z-index: 60 !important"
      class="holamundo"
      title="Kasa Miktar"
      :active.sync="kasaMikPopup"
    >
      <div class="vx-row m-3">
        <div class="vx-col w-full lg:w-4/12">
          <label for="">Miktar</label>
          <vs-input v-model="kasaMik" class="w-full" type="number"></vs-input>
        </div>

        <div class="vx-col w-full lg:w-4/12"></div>
        <div class="vx-col w-full lg:w-4/12 mt-6">
          <vs-button color="success" class="w-full" @click="mikDegistir()">
            Değiştir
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
import etiketislem from "./MontajUretimSistemi/etiketIslemleriMontaj.vue";
export default {
  components: {
    etiketislem,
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
      user: null,
      activeTabIndex: 0,
      barcodeCode: "",
      operatorler: [],
      vardiyalar: [],
      tezgahlar: [],
      product: {
        AD: "",
        KOD: "",
        MIK: 0,
        DEPOMIK: 0,
        OKUTULAN: 0,
        TZG: "",
        VRD: "",
        YMKOD: "",
        OPR: "",
      },
      urtList: [],
      kasaMikPopup: false,
      kasaMik: 0,

      operatorlerPopup: false,
      searchOperator: "",
      selectedCokluOperator: null,

      tezgahlarPopup: false,
      searchTezgah: "",
      selectedCokluTezgah: null,

      vardiyalarPopup: false,
      searchVardiya: "",
      selectedCokluVardiya: null,

      //tab1
      etiketIslemleriEvrak: null,
    };
  },
  created() {
    this.user = JSON.parse(localStorage.getItem("UserData"));
    this.tezgahlariGetir();
    this.vardiyalariGetir();
    this.operatorleriGetir();
  },
  methods: {
    // buton Methodlar
    async kasaEtiketiAl() {
      // MontajUrtKaydet
      this.$vs.dialog({
        type: "confirm",
        color: "success",
        title: `Kasa Etiket`,
        text: "Kasa Etiketi Almak İstediğinize Eminmisiniz ?",
        acceptText: "Evet",
        cancelText: "Vazgeç",
        accept: async () => {
          this.$vs.loading();
          var jsonmodel = {
            KOD: this.product.KOD,
            YMKOD: this.product.YMKOD,
            MIKTAR: this.product.MIK,
            TEZGAH: this.product.TZG,
            OPERATOR: this.product.OPR,
            VARDIYA: this.product.VRD,
          };

          var jsonconvert = JSON.stringify(jsonmodel);
          var request = {
            FunctionName: "d7kRun",
            MacroName: "D7KSUP007",
            JsonParams: jsonconvert,
            MacroKey: "MontajUrtKaydet",
          };
          await this.$http
            .post("Com/RunMacroWithAuth", request)
            .then(async (response0) => {
              var response = JSON.parse(response0.data.data);
              if (response.result == true) {
                this.$vs.loading.close();
                this.$vs.notify({
                  title: "Başarılı",
                  text: "Etiket Başarılı",
                  color: "success",
                  position: "top-center",
                });
                this.product.AD = "";
                this.product.KOD = "";
                this.product.MIK = 0;
                this.product.DEPOMIK = 0;
                this.product.OKUTULAN = 0;
                this.product.TZG = "";
                this.product.VRD = "";
                this.product.YMKOD = "";
                this.product.OPR = "";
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
    async son9Urt() {
      if (this.product.KOD == "" || this.product.TZG == "") {
        this.$vs.notify({
          title: "Hata",
          text: "Kod ve Tezgah Boş Olamaz..!",
          color: "danger",
          position: "top-center",
        });
        return;
      }
      this.activeTabIndex = 1;
      this.etiketIslemleriEvrak = this.product;
    },
    //
    async listele() {
      this.kriterler1 = {
        metin1: this.barcodeCode,
        queryKey: "MontajUrtBarkodEvent",
      };
      this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then(async (response) => {
          this.barcodeCode = "";
          var satirlar = JSON.parse(response.data.data.dataJson);
          if (satirlar.length > 0) {
            this.$vs.notify({
              title: "Başarılı",
              text: "Okutma Başarılı..!",
              color: "success",
              position: "top-center",
            });
            var satir = satirlar[0];
            this.product.AD = satir.AD;
            this.product.KOD = satir.KOD;
            this.product.MIK = satir.MIK;
            this.product.DEPOMIK = satir.DEPOMIK;
            this.product.OKUTULAN = satir.OKUTULAN;
            this.product.TZG = satir.TZG;
            this.product.VRD = satir.VRD;
            this.product.YMKOD = satir.YMKOD;
            this.product.OPR = "";

            if (this.product.TZG != "") {
              await this.yapilamayanListGetir(this.product.TZG);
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
    async yapilamayanListGetir(tezgah) {
      this.kriterler1 = {
        metin1: tezgah,
        queryKey: "MontajUrtEksikUrtList",
      };
      this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then(async (response) => {
          this.barcodeCode = "";
          var satirlar = JSON.parse(response.data.data.dataJson);
          this.urtList = satirlar;
          console.log(satirlar);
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

    async mikDegistir() {
      this.product.MIK = this.kasaMik;
      this.kasaMikPopup = false;
    },
    async operatorSec() {
      this.product.OPR = this.selectedCokluOperator;
      this.operatorlerPopup = false;
    },
    async operatorOpenPop() {
      this.selectedCokluOperator = "";
      this.searchOperator = "";
      this.$refs.vardiyalarTable.clearSelected();
      this.operatorlerPopup = true;
    },
    onRowCoklu(items) {
      if (items.length > 0) {
        this.selectedCokluOperator = items[0].KOD;
      } else {
        this.selectedCokluOperator = null;
      }
    },
    async tezgahSec() {
      this.product.TZG = this.selectedCokluTezgah;
      this.tezgahlarPopup = false;
    },
    async tezgahOpenPop() {
      this.selectedCokluTezgah = "";
      this.searchTezgah = "";
      this.$refs.tezgahlarTable.clearSelected();
      this.tezgahlarPopup = true;
    },
    onRowTezgah(items) {
      if (items.length > 0) {
        this.selectedCokluTezgah = items[0].KOD;
      } else {
        this.selectedCokluTezgah = null;
      }
    },
    async vardiyaSec() {
      this.product.VRD = this.selectedCokluVardiya;
      this.vardiyalarPopup = false;
    },
    async vardiyaOpenPop() {
      this.selectedCokluVardiya = "";
      this.searchVardiya = "";
      this.$refs.operatorTable.clearSelected();
      this.vardiyalarPopup = true;
    },
    onRowVardiya(items) {
      if (items.length > 0) {
        this.selectedCokluVardiya = items[0].KOD;
      } else {
        this.selectedCokluVardiya = null;
      }
    },
    // açılış sorguları
    async tezgahlariGetir() {
      this.kriterler1 = {
        queryKey: "MontajUrtTezgahList",
      };
      this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then((response) => {
          var satirlar = JSON.parse(response.data.data.dataJson);
          this.tezgahlar = satirlar;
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
    async vardiyalariGetir() {
      this.kriterler1 = {
        queryKey: "MontajUrtVardiyaList",
      };
      this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then((response) => {
          var satirlar = JSON.parse(response.data.data.dataJson);
          this.vardiyalar = satirlar;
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
    async operatorleriGetir() {
      this.kriterler1 = {
        queryKey: "MontajUrtOprtList",
      };
      this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then((response) => {
          var satirlar = JSON.parse(response.data.data.dataJson);
          this.operatorler = satirlar;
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

    async backButton() {
      this.activeTabIndex = 0;

      this.etiketIslemleriEvrak = null; // Etiket İşlemleri
    },
    async ekranTemizle() {
      this.activeTabIndex = 0;
      this.etiketIslemleriEvrak = null;
      this.product = {
        AD: "",
        KOD: "",
        MIK: 0,
        DEPOMIK: 0,
        OKUTULAN: 0,
        TZG: "",
        VRD: "",
        YMKOD: "",
        OPR: "",
      };
      this.urtList = [];
    },
  },
};
</script>

<style>
/* Tüm sekme başlıklarını devre dışı bırakır Tablar arası gezinme iptal*/
.disabled-tab {
  pointer-events: none !important;

  cursor: not-allowed;
}
.bold-input input {
  font-weight: bold;
}
</style>
