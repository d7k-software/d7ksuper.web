<template lang="html">
  <transition name="popup-t">
    <div v-show="active" ref="con" :class="[`vs-popup-${color}`]" class="vs-component con-vs-popup fullscreen"
      @click="close($event, true)">
      <div :style="styleCon" class="vs-popup--background fullscreen" />
      <div ref="popupx" :style="stylePopup" class="vs-popup fullscreen">
        <header :style="styleHeader" class="vs-popup--header">
          <div class="vs-popup--title">
            <h3>{{ title }}</h3>
          </div>
          <vs-icon v-if="!buttonCloseHidden" ref="btnclose" :icon-pack="iconPack" :icon="iconClose" :style="stylePopup"
            class="vs-popup--close vs-popup--close--icon" @click="close" />
        </header>
        <div :style="styleContent" :class="classContent" class="vs-popup--content">
          <vs-card>
            <div class="vx-row">
              <div class="vx-col w-full lg:w-9/12 mt-6">
                <div class="vs-row">
                  <div class="vs-col w-full mt-3">
                    <div class="vx-row">
                      <div class="vx-col w-full sm:w-1/6">
                        <vs-select class="w-full" :options="codetypelar" width="100%" autocomplete label="A/D"
                          v-model="stoklar.CODETYPE">
                          <vs-select-item :key="index" :value="item.KOD" :text="item.KOD"
                            v-for="(item, index) in codetypelar" />
                        </vs-select>
                      </div>
                      <div class="vx-col w-full sm:w-1/6">
                        <vs-select class="w-full" autocomplete label="Birim" v-model="stoklar.IUNIT" :options="Iunit">
                          <vs-select-item :key="index" :value="item.KOD" :text="item.KOD"
                            v-for="(item, index) in Iunit" />
                        </vs-select>
                      </div>
                      <div class="vx-col w-full sm:w-1/6">
                        <vs-select class="w-full" autocomplete label="Kart Tipi" v-model="stoklar.KARTTIPI"
                          :options="cardTypes">
                          <vs-select-item :key="index" :value="item.KOD" :text="item.KOD + ' - ' + item.AD"
                            v-for="(item, index) in cardTypes" />
                        </vs-select>
                      </div>
                      <div class="vx-col w-full sm:w-1/6">
                        <vs-select autocomplete class="w-full" label="SKT" v-model="stoklar.SON_KUL">
                          <vs-select-item :key="index" :value="item.KOD" :text="item.KOD + ' - ' + item.AD"
                            v-for="(item, index) in sktBilgileri" />
                        </vs-select>
                      </div>
                      <div class="vx-col w-full sm:w-1/6">
                        <vs-input label="Ortalama Gün" type="number" v-model="stoklar.ORT_GUN" class="w-full" />
                      </div>
                      <div class="vx-col w-full sm:w-1/6"></div>
                    </div>
                    <div class="vx-row mt-6">
                      <div class="vx-col w-full lg:w-2/12">
                        <vs-input class="w-full" placeholder="KOD" label="Stok Kodu" disabled v-model="stoklar.KOD" />
                      </div>
                      <div class="vx-col w-full lg:w-4/12">
                        <vs-input class="w-full" label="Stok Adı" v-model="stoklar.AD" />
                      </div>
                      <div class="vx-col w-full lg:w-3/12">
                        <vs-input class="w-full" label="Stok Adı 2" v-model="stoklar.AD2" />
                      </div>
                      <div class="vx-col w-full lg:w-3/12">
                        <vs-input class="w-full" label="İngilizce Ad" v-model="stoklar.REFTEXT01" />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div class="vx-col w-full lg:w-3/12 flex justify-center">
                <img :src="getImageUrl(image)" style="max-height:200px" @error="setDefaultIcon" />
              </div>
            </div>
          </vs-card>
          <!-- grup kodları -->
          <vs-card>
            <div class="vx-row mt-6">
              <!--grup kodu 1 -->
              <div class="vx-col sm:w-1/5 w-full" style="margin-left: 0px">
                <div class="w-full">
                  <span style="font-size: 12px; margin-left: 3px" class="text-danger">GK_1</span>
                </div>
                <div class="w-full">

                  <vs-select :options="grup1ler" autocomplete class="selectExample" label v-model="grupKOD.GK_1"
                    width="100%">
                    <vs-select-item :key="index" :value="item.KOD" :text="item.KOD + ' - ' + item.AD"
                      v-for="(item, index) in grup1ler" />
                  </vs-select>

                </div>
              </div>

              <!--grup kodu 2 -->
              <div class="vx-col sm:w-1/5 w-full" style="margin-left: 0px">
                <div class="w-full">
                  <span style="font-size: 12px; margin-left: 3px" class="text-danger">GK_2</span>
                </div>
                <div class="w-full">


                  <vs-select :options="grup2ler" autocomplete class="selectExample" label v-model="grupKOD.GK_2"
                    width="100%">
                    <vs-select-item :key="index" :value="item.KOD" :text="item.KOD + ' - ' + item.AD"
                      v-for="(item, index) in grup2ler" />
                  </vs-select>

                </div>
              </div>
              <!-- grup kodu 3 -->
              <div class="vx-col sm:w-1/5 w-full" style="margin-left: 0px">
                <div class="w-full">
                  <span style="font-size: 12px; margin-left: 3px" class="text-danger">GK_3</span>
                </div>
                <div class="w-full">

                  <vs-select :options="grup3ler" autocomplete class="selectExample" label v-model="grupKOD.GK_3"
                    width="100%">
                    <vs-select-item :key="index" :value="item.KOD" :text="item.KOD + ' - ' + item.AD"
                      v-for="(item, index) in grup3ler" />
                  </vs-select>

                </div>
              </div>
              <!-- grup kodu 4 -->
              <div class="vx-col sm:w-1/5 w-full" style="margin-left: 0px">
                <div class="w-full">
                  <span style="font-size: 12px; margin-left: 3px" class="text-danger">GK_4</span>
                </div>
                <div class="w-full">

                  <vs-select :options="grup4ler" autocomplete class="selectExample" label v-model="grupKOD.GK_4"
                    width="100%">
                    <vs-select-item :key="index" :value="item.KOD" :text="item.KOD + ' - ' + item.AD"
                      v-for="(item, index) in grup4ler" />
                  </vs-select>

                </div>
              </div>

              <!-- grup kodu 5 -->
              <div class="vx-col sm:w-1/5 w-full" style="margin-left: 0px">
                <div class="w-full">
                  <span style="font-size: 12px; margin-left: 3px" class="text-danger">GK_5</span>
                </div>
                <div class="w-full">
                  <vs-select :options="grup5ler" autocomplete class="selectExample" label v-model="grupKOD.GK_5"
                    width="100%">
                    <vs-select-item :key="index" :value="item.KOD" :text="item.KOD + ' - ' + item.AD"
                      v-for="(item, index) in grup5ler" />
                  </vs-select>

                </div>
              </div>
            </div>
          </vs-card>
          <vs-card>
            <div class="vx-row mt-6">
              <div class="vx-col w-full sm:w-1/6">
                <vs-input label="En" type="number" v-model="stokEkstra.en" class="w-full" />
              </div>
              <div class="vx-col w-full sm:w-1/6">
                <vs-input label="Boy" type="number" v-model="stokEkstra.boy" class="w-full" />
              </div>
              <div class="vx-col w-full sm:w-1/6">
                <vs-input label="Yükseklik" type="number" v-model="stokEkstra.yukseklik" class="w-full" />
              </div>
              <div class="vx-col w-full sm:w-1/6">
                <vs-input label="Hacim" type="number" v-model="stokEkstra.hacim" class="w-full" />
              </div>
              <div class="vx-col w-full sm:w-1/6">
                <vs-input label="Ağırlık" type="number" v-model="stokEkstra.agirlik" class="w-full" />
              </div>
              <div class="vx-col w-full sm:w-1/6">
                <vs-input label="Adet\Miktar" type="number" v-model="stokEkstra.adetMiktar" class="w-full" />
              </div>
            </div>
          </vs-card>
          <vs-card>
            <div class="vx-row mt-6">
              <div class="vx-col sm:w-1/5">
                <vs-input label="Masraf Dağıtım Katsayısı" type="number" v-model="stokEkstra.masrafDagitim"
                  class="w-full" />
              </div>
              <div class="vx-col sm:w-1/5">
                <vs-input label="Güvenlik Stoğu" type="number" v-model="stokEkstra.guvenlikStogu" class="w-full" />
              </div>
              <div class="vx-col sm:w-1/5">
                <vs-input label="Minimum Sipariş Miktarı" type="number" v-model="stokEkstra.minimumSipMiktari"
                  class="w-full" />
              </div>
              <div class="vx-col sm:w-1/5">
                <vs-input label="Ortalama Temin Süresi" type="number" v-model="stokEkstra.ortTeminSuresi"
                  class="w-full" />
              </div>

              <div class="vx-col sm:w-1/5">
                <vs-input label="KDV Oranı" type="number" v-model="stokEkstra.kdv" class="w-full" />
              </div>
            </div>
          </vs-card>

          <vs-card>
            <div class="vx-row mt-3">
              <div class="vx-col sm:w-2/12">
                <div class="w-full" style="margin-left: 0px">
                  <div class="w-full">
                    <span style="font-size: 12px; margin-left: 3px" class="text-danger">Lokasyon 1</span>
                  </div>
                  <div class="w-full">
                    <vx-input-group class="mb-base" prependClasses="border border-solid border-grey border-r-0">
                      <template slot="prepend">
                        <div class="prepend-text">
                          <a href="#" @click="
                            popupAc('Lokasyon 1', 'GECOUST', 'LOCAT1', l1ler)
                            " class="flex items-center text-sm">
                            <feather-icon icon="EditIcon" svgClasses="w-5 h-5" />
                          </a>
                        </div>
                      </template>
                      <vs-select :options="l1ler" autocomplete class="selectExample" label v-model="stokEkstra.L1"
                        width="100%">
                        <vs-select-item :key="index" :value="item.KOD" :text="item.KOD"
                          v-for="(item, index) in l1ler" />
                      </vs-select>
                    </vx-input-group>
                  </div>
                </div>
              </div>
              <div class="vx-col sm:w-2/12">
                <div class="w-full" style="margin-left: 0px">
                  <div class="w-full">
                    <span style="font-size: 12px; margin-left: 3px" class="text-danger">Lokasyon 2</span>
                  </div>
                  <div class="w-full">
                    <vx-input-group class="mb-base" prependClasses="border border-solid border-grey border-r-0">
                      <template slot="prepend">
                        <div class="prepend-text">
                          <a href="#" @click="
                            popupAc('Lokasyon 2', 'GECOUST', 'LOCAT2', l2ler)
                            " class="flex items-center text-sm">
                            <feather-icon icon="EditIcon" svgClasses="w-5 h-5" />
                          </a>
                        </div>
                      </template>
                      <vs-select :options="l2ler" autocomplete class="selectExample" label v-model="stokEkstra.L2"
                        width="100%">
                        <vs-select-item :key="index" :value="item.KOD" :text="item.KOD"
                          v-for="(item, index) in l2ler" />
                      </vs-select>
                    </vx-input-group>
                  </div>
                </div>
              </div>
              <div class="vx-col sm:w-2/12">
                <div class="w-full" style="margin-left: 0px">
                  <div class="w-full">
                    <span style="font-size: 12px; margin-left: 3px" class="text-danger">Lokasyon 3</span>
                  </div>
                  <div class="w-full">
                    <vx-input-group class="mb-base" prependClasses="border border-solid border-grey border-r-0">
                      <template slot="prepend">
                        <div class="prepend-text">
                          <a href="#" @click="
                            popupAc('Lokasyon 3', 'GECOUST', 'LOCAT3', l3ler)
                            " class="flex items-center text-sm">
                            <feather-icon icon="EditIcon" svgClasses="w-5 h-5" />
                          </a>
                        </div>
                      </template>
                      <vs-select :options="l3ler" autocomplete class="selectExample" label v-model="stokEkstra.L3"
                        width="100%">
                        <vs-select-item :key="index" :value="item.KOD" :text="item.KOD"
                          v-for="(item, index) in l3ler" />
                      </vs-select>
                    </vx-input-group>
                  </div>
                </div>
              </div>
              <div class="vx-col sm:w-2/12">
                <div class="w-full" style="margin-left: 0px">
                  <div class="w-full">
                    <span style="font-size: 12px; margin-left: 3px" class="text-danger">Lokasyon 4</span>
                  </div>
                  <div class="w-full">
                    <vx-input-group class="mb-base" prependClasses="border border-solid border-grey border-r-0">
                      <template slot="prepend">
                        <div class="prepend-text">
                          <a href="#" @click="
                            popupAc('Lokasyon 4', 'GECOUST', 'LOCAT4', l4ler)
                            " class="flex items-center text-sm">
                            <feather-icon icon="EditIcon" svgClasses="w-5 h-5" />
                          </a>
                        </div>
                      </template>
                      <vs-select :options="l4ler" autocomplete class="selectExample" label v-model="stokEkstra.L4"
                        width="100%">
                        <vs-select-item :key="index" :value="item.KOD" :text="item.KOD"
                          v-for="(item, index) in l4ler" />
                      </vs-select>
                    </vx-input-group>
                  </div>
                </div>
              </div>
            </div>
          </vs-card>
          <div class="vx-row mt-6">
            <div class="vx-col sm:w-3/4"></div>

            <div class="vx-col sm:w-1/4">
              <vs-button color="success" style="float right !important" icon-pack="feather" icon="icon-plus"
                class="lg:w-full mt-6" @click="yeniStokekleKaydet()">Kaydet</vs-button>
            </div>
          </div>

        </div>
      </div>
    </div>
    </div>
    </div>
  </transition>
</template>

<script>
import {
  DxDataGrid,
  DxColumn,
  DxPaging,
  DxEditing,
  DxSelection,
  DxSearchPanel,
  DxLookup,
  DxGroupPanel,
  DxGrouping,
  DxFilterRow,
  DxHeaderFilter,
  DxFilterPanel,
  DxColumnChooser,
  DxColumnFixing,
  DxSummary,
  DxTotalItem
} from "devextreme-vue/data-grid";
import DxToolbar, { DxItem } from "devextreme-vue/toolbar";
import { DxButton } from "devextreme-vue/button";
import notify from "devextreme/ui/notify";
import "devextreme/dist/css/dx.light.css";
var emitter = require("tiny-emitter/instance");
import _color from "../../components/color.js";
import DataSource from "devextreme/data/data_source";
import ArrayStore from "devextreme/data/array_store";
import { DxToast } from "devextreme-vue/toast";
import moment from "moment";
function checkImage(element) {
  return new Promise((resolve, reject) => {
    let img = new Image();
    img.src = element.PICTURE;

    img.onload = function () {
      // Resim varsa
      resolve(true);
    };

    img.onerror = function () {
      // Resim yoksa
      reject(false);
    };
  });
}
export default {
  components: {
    notify,
    DxDataGrid,
    DxColumn,
    DxPaging,
    DxEditing,
    DxSelection,
    DxLookup,
    DxButton,
    DxSearchPanel,
    DxToast,
    DxToolbar,
    DxItem,
    DxGroupPanel,
    DxGrouping,
    DxFilterRow,
    DxHeaderFilter,
    DxFilterPanel,
    DxColumnChooser,
    DxColumnFixing,
    moment,
    DxSummary,
    DxTotalItem
  },
  data() {
    return {
      component: "",
      seciliSatirDatasi: null,
      dataSource: new DataSource({
        store: new ArrayStore({
          data: null,
          key: "ID"
        })
      }),
      stokEkstra: {
        en: 0,
        boy: 0,
        yukseklik: 0,
        hacim: 0,
        agirlik: 0,
        adetMiktar: 0,
        masrafDagitim: 0,
        guvenlikStogu: 0,
        minimumSipMiktari: 0,
        ortTeminSuresi: 0,
        kdv: 0,
        L1: "",
        L2: "",
        L3: "",
        L4: "",
      },
      stoklar: {
        ID: "",
        CODETYPE: "",
        KOD: "",
        AD: "",
        AD2: "",
        IUNIT: "",
        KARTTIPI: "",
        SON_KUL: 0,
        ORT_GUN: 0,
        REFTEXT01: ""
      },
      grupKOD: {
        GK_1: "",
        GK_2: "",
        GK_3: "",
        GK_4: "",
        GK_5: ""
      },
      grup1ler: null,
      grup2ler: null,
      grup3ler: null,
      grup4ler: null,
      grup5ler: null,


      l1ler: null,
      l2ler: null,
      l3ler: null,
      l4ler: null,

      codetypelar: null,
      Iunit: null,
      cardTypes: null,
      image: "",
      sktBilgileri: []
    };
  },
  name: "StokKoduDetay",
  props: {
    color: {
      default: "primary",
      type: String
    },
    active: {
      default: false,
      type: Boolean
    },
    title: {
      default: "popup",
      type: String
    },
    buttonCloseHidden: {
      default: false,
      type: Boolean
    },
    fullscreen: {
      default: true,
      type: Boolean
    },
    backgroundColor: {
      default: null,
      type: String
    },
    backgroundColorPopup: {
      default: "rgb(255,255,255)",
      type: String
    },
    styleContent: {
      default: null,
      type: String
    },
    classContent: {
      default: null,
      type: String
    },
    iconPack: {
      default: "material-icons",
      type: String
    },
    iconClose: {
      default: "close",
      type: String
    },
    compKey: {
      type: String,
      default: ""
    }
  },
  computed: {
    styleHeader() {
      return {
        color: _color.getColor(this.color, 1)
      };
    },
    styleAfter() {
      return {
        background: _color.getColor(this.color, 1)
      };
    },
    styleCon() {
      return {
        background: _color.getColor(this.backgroundColor, 1)
      };
    },
    stylePopup() {
      return {
        background: _color.getColor(this.backgroundColorPopup, 1)
      };
    }
  },
  watch: {
    dataKontrol(newVal) {
      // model1Value değiştiğinde model2Value'yi güncelle
      this.userSettingJson = JSON.parse(newVal);
    },
    active(data) {
      if (data == true) {
        this.dataGetir();
      }
    }
  },
  mounted() {
    emitter.on("UrunAgaciniGosterDuzenle", function (componentKey, satirDatasi) {
      self.component = componentKey;
      self.seciliSatirDatasi = satirDatasi;
    });
    this.insertBody();
  },
  created() { },
  methods: {
    getImageUrl(imagePath) {
      const randomValue = Math.random()
        .toString(36)
        .substring(7); // Rastgele değer
      return `${imagePath}?r=${randomValue}`;
    },
    setDefaultIcon(event) {
      event.target.src = "https://link.d7ksuper.com/linkal/noimage.png"; // Varsayılan ikon yolu burada
    },
    async getSktBilgileri() {
      this.kriterler1 = {
        queryKey: "SKTBilgileriGetir"
      };
      var response = await this.$http.post(
        "v1/Dynamic/GetQueryReplaceData",
        this.kriterler1
      );

      this.sktBilgileri = JSON.parse(response.data.data.dataJson);
    },

    async dataGetir() {
      this.seciliSatirDatasi = self.seciliSatirDatasi;
      this.stoklar = {
        CODETYPE: "",
        KOD: "",
        AD: "",
        IUNIT: "",
        KARTTIPI: "",
        SON_KUL: 0,
        ORT_GUN: 0,
        REFTEXT01: ""
      };
      this.grupKOD = { GK_1: "", GK_2: "", GK_3: "", GK_4: "", GK_5: "" };
      this.stokEkstra = {
        en: 0,
        boy: 0,
        yukseklik: 0,
        hacim: 0,
        agirlik: 0,
        adetMiktar: 0,
        masrafDagitim: 0,
        guvenlikStogu: 0,
        minimumSipMiktari: 0,
        ortTeminSuresi: 0,
        kdv: 0,
        L1: "",
        L2: "",
        L3: "",
        L4: "",
      };
      this.image = "";
      this.Listele(this.seciliSatirDatasi.KOD);
      this.kartTipleriniGetir();
      this.getCodetype();
      this.getIunit();
      this.getGrupkod1(this.seciliSatirDatasi.GK_1 !== "" ? this.seciliSatirDatasi.GK_1 : null);
      this.getGrupkod2(this.seciliSatirDatasi.GK_2 !== "" ? this.seciliSatirDatasi.GK_2 : null);
      this.getGrupkod3(this.seciliSatirDatasi.GK_3 !== "" ? this.seciliSatirDatasi.GK_3 : null);
      this.getGrupkod4(this.seciliSatirDatasi.GK_4 !== "" ? this.seciliSatirDatasi.GK_4 : null);
      this.getGrupkod5(this.seciliSatirDatasi.GK_5 !== "" ? this.seciliSatirDatasi.GK_5 : null);
      this.getSktBilgileri();

      this.getl1(this.seciliSatirDatasi.L1 !== "" ? this.seciliSatirDatasi.L1 : null);
      this.getl2(this.seciliSatirDatasi.L2 !== "" ? this.seciliSatirDatasi.L2 : null);
      this.getl3(this.seciliSatirDatasi.L3 !== "" ? this.seciliSatirDatasi.L3 : null);
      this.getl4(this.seciliSatirDatasi.L4 !== "" ? this.seciliSatirDatasi.L4 : null);
    },
    async Listele(kod) {
      this.kriterler1 = {
        metin1: kod.trim(),
        queryKey: "StokKartıKodKriter"
      };

      await this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then(async response => {
          if (response.status == 200) {
            this.$vs.notify({
              color: "success",
              title: "Başarılı",
              text: "İşlem Başarılı"
            });
            // SATİRLARA BASMA İÇİN dataSource
            var satir = JSON.parse(response.data.data.dataJson);
            if (satir != null) {
              if (satir.length > 0) {
                this.stoklar.KOD = satir[0].KOD;
                this.stoklar.AD = satir[0].AD;
                this.stoklar.AD2 = satir[0].AD2;
                this.stoklar.KARTTIPI = satir[0].KARTTIPI;
                this.stoklar.SON_KUL = satir[0].SON_KUL;
                this.stoklar.ORT_GUN = satir[0].ORT_GUN;
                this.stoklar.REFTEXT01 = satir[0].REFTEXT01;

                this.stoklar.CODETYPE = satir[0].CODETYPE;
                this.stoklar.IUNIT = satir[0].IUNIT;

                this.stokEkstra.adetMiktar = satir[0].ADETMIKTAR;
                this.stokEkstra.yukseklik = satir[0].YUKSEKLIK;
                this.stokEkstra.agirlik = satir[0].AGIRLIK;
                this.stokEkstra.boy = satir[0].BOY;
                this.stokEkstra.hacim = satir[0].HACIM;
                this.stokEkstra.en = satir[0].EN;
                this.stokEkstra.masrafDagitim = satir[0].MASRAFKATSAYI;
                this.stokEkstra.ortTeminSuresi = satir[0].ORTTEMINSURESI;
                this.stokEkstra.guvenlikStogu = satir[0].GUVENLIKSTOKU;
                this.stokEkstra.minimumSipMiktari = satir[0].MINIMUMSIPMIKTARI;
                this.stokEkstra.kdv = satir[0].KDV;
                this.stokEkstra.L1 = satir[0].L1;
                this.stokEkstra.L2 = satir[0].L2;
                this.stokEkstra.L3 = satir[0].L3;
                this.stokEkstra.L4 = satir[0].L4;

                this.grupKOD.GK_1 = satir[0].GK_1;
                this.grupKOD.GK_2 = satir[0].GK_2;
                this.grupKOD.GK_3 = satir[0].GK_3;
                this.grupKOD.GK_4 = satir[0].GK_4;
                this.grupKOD.GK_5 = satir[0].GK_5;



                if (satir[0].PICTURE != undefined) {
                  this.image = satir[0].PICTURE;
                } else {
                  this.image = satir[0].ALTERNATIVEPICTURE;
                }
              }
            }

            this.$vs.loading.close();
          }
        })
        .catch(error => {
          this.$vs.loading.close();
          this.$vs.notify({
            title: "Hata",
            text: error.response.data.Message,
            color: "red",
            position: "top-center"
          });
        });
    },
    async yeniStokekleKaydet() {
      if (this.stoklar.CODETYPE == "") {
        notify("A/D Seçimi Yapmalısınız.!", "error", 2000);
        return;
      }
      if (this.stoklar.KOD == "") {
        notify("Stok Kodu Seçimi Yapmalısınız.!", "error", 2000);
        return;
      }
      if (this.stoklar.AD == "") {
        notify("Stok Adı Seçimi Yapmalısınız.!", "error", 2000);
        return;
      }
      if (this.stoklar.IUNIT == "") {
        notify("Birim Seçimi Yapmalısınız.!", "error", 2000);
        return;
      }
      if (this.stoklar.KARTTIPI == "" || this.stoklar.KARTTIPI == null) {
        notify("Kart Tiği Seçimi Yapmalısınız.!", "error", 2000);
        return;
      }
      if (this.stoklar.SON_KUL == "" || this.stoklar.SON_KUL == null) {
        this.stoklar.SON_KUL = 0;
      }
      if (this.stoklar.ORT_GUN == "" || this.stoklar.ORT_GUN == null) {
        this.stoklar.ORT_GUN = 0;
      }
      if (this.stoklar.REFTEXT01 == "" || this.stoklar.REFTEXT01 == null) {
        this.stoklar.REFTEXT01 = "";
      }

      if (this.stokEkstra.boy == null) {
        notify("Boy Bilgisi Girmelisiniz.!", "error", 2000);
        return;
      }
      if (this.stokEkstra.en == null) {
        notify("En Bilgisi Girmelisiniz.!", "error", 2000);
        return;
      }
      if (this.stokEkstra.yukseklik == null) {
        notify("Yükseklik Bilgisi Girmelisiniz.!", "error", 2000);
        return;
      }
      if (this.stokEkstra.agirlik == null) {
        notify("Ağırlık Bilgisi Girmelisiniz.!", "error", 2000);
        return;
      }
      if (this.stokEkstra.hacim == null) {
        notify("Hacim Bilgisi Girmelisiniz.!", "error", 2000);
        return;
      }
      if (this.stokEkstra.adetMiktar == null) {
        notify("Adet Miktar Bilgisi Girmelisiniz.!", "error", 2000);
        return;
      }
      if (this.stokEkstra.masrafDagitim == null) {
        notify("Masraf Dağıtım katsayı Bilgisi Girmelisiniz.!", "error", 2000);
        return;
      }
      if (this.stokEkstra.guvenlikStogu == null) {
        notify("Güvenlik Stoğu Bilgisi Girmelisiniz.!", "error", 2000);
        return;
      }
      if (this.stokEkstra.minimumSipMiktari == null) {
        notify("Masraf Dağıtım katsayı Bilgisi Girmelisiniz.!", "error", 2000);
        return;
      }
      if (this.stokEkstra.ortTeminSuresi == null) {
        notify("Ortalama Temin Süresi Bilgisi Girmelisiniz.!", "error", 2000);
        return;
      }

      if (this.stokEkstra.kdv == null) {
        notify("Kdv Oranı Girmelisiniz.!", "error", 2000);
        return;
      }
      if (this.stokEkstra.ortTeminSuresi == "") {
        this.stokEkstra.ortTeminSuresi = 0;
      }
      if (this.stokEkstra.masrafDagitim == "") {
        this.stokEkstra.masrafDagitim = 0;
      }
      if (this.stokEkstra.minimumSipMiktari == "") {
        this.stokEkstra.minimumSipMiktari = 0;
      }
      if (this.stokEkstra.kdv == "") {
        this.stokEkstra.kdv = 0;
      }
      if (this.stokEkstra.guvenlikStogu == "") {
        this.stokEkstra.guvenlikStogu = 0;
      }
      //
      if (this.stokEkstra.adetMiktar == "") {
        this.stokEkstra.adetMiktar = 0;
      }
      if (this.stokEkstra.hacim == "") {
        this.stokEkstra.hacim = 0;
      }
      if (this.stokEkstra.agirlik == "") {
        this.stokEkstra.agirlik = 0;
      }
      if (this.stokEkstra.yukseklik == "") {
        this.stokEkstra.yukseklik = 0;
      }
      if (this.stokEkstra.en == "") {
        this.stokEkstra.en = 0;
      }
      if (this.stokEkstra.boy == "") {
        this.stokEkstra.boy = 0;
      }

      this.$vs.loading();

      var jsonmodel = {
        CODETYPE: this.stoklar.CODETYPE,
        KOD: this.stoklar.KOD,
        AD: this.stoklar.AD,
        IUNIT: this.stoklar.IUNIT,
        AD2: this.stoklar.AD2,
        KARTTIPI: this.stoklar.KARTTIPI,
        SON_KUL: this.stoklar.SON_KUL,
        ORT_GUN: this.stoklar.ORT_GUN,
        REFTEXT01: this.stoklar.REFTEXT01,
        GK_1: this.grupKOD.GK_1,
        GK_2: this.grupKOD.GK_2,
        GK_3: this.grupKOD.GK_3,
        GK_4: this.grupKOD.GK_4,
        GK_5: this.grupKOD.GK_5,
        YUKSEKLIK: this.stokEkstra.yukseklik,
        HACIM: this.stokEkstra.hacim,
        BOY: this.stokEkstra.boy,
        EN: this.stokEkstra.en,
        AGIRLIK: this.stokEkstra.agirlik,
        BUTTON: "DUZENLE",
        ADETMIKTAR: this.stokEkstra.adetMiktar,
        MASRAFKATSAYI: this.stokEkstra.masrafDagitim,
        GUVENLIKSTOKU: this.stokEkstra.guvenlikStogu,
        MINIMUMSIPMIKTARI: this.stokEkstra.minimumSipMiktari,
        ORTTEMINSURESI: this.stokEkstra.ortTeminSuresi,
        KDV: this.stokEkstra.kdv,
        L1: this.stokEkstra.L1,
        L2: this.stokEkstra.L2,
        L3: this.stokEkstra.L3,
        L4: this.stokEkstra.L4,
      };

      var jsonconvert = JSON.stringify(jsonmodel);
      var request = {
        FunctionName: "d7kRun",
        MacroName: "D7KSUP007",
        JsonParams: jsonconvert,
        MacroKey: "StokKartOlusturKlasik"
      };

      await this.$http
        .post("Com/RunMacroWithAuth", request)
        .then(response0 => {
          var response = JSON.parse(response0.data.data);
          if (response.result == true) {
            this.$vs.notify({
              title: "Başarılı",
              text: "İşlem Başarılı.",
              color: "success",
              position: "top-center"
            });
            this.$emit("update:active", false);
            this.$emit("close", false);

            this.$vs.loading.close();
          } else {
            this.$vs.loading.close();
            this.$vs.notify({
              title: "Hata",
              text:
                "İşlem Hatalı Lütfen Tekrar Deneyiniz !!" + response.message,
              color: "danger",
              position: "top-center"
            });
          }
        })
        .catch(response => {
          this.$vs.loading.close();
          this.$vs.notify({
            title: "Hata",
            text: "İşlem Hatalı Lütfen Tekrar Deneyiniz !" + response.message,
            color: "danger",
            position: "top-center"
          });
        });
    },

    async kartTipleriniGetir() {
      this.kriterler1 = {
        queryKey: "StokKartiKartTipiGetir"
      };
      var response = await this.$http.post(
        "v1/Dynamic/GetQueryReplaceData",
        this.kriterler1
      );
      this.cardTypes = JSON.parse(response.data.data.dataJson);
    },
    async getGrupkod1() {
      this.kriterler1 = {
        metin1: "GECOUST",
        metin2: "STKGK1",
        queryKey: "DinamikGrupDataGetir"
      };

      var response = await this.$http.post(
        "v1/Dynamic/GetQueryReplaceData",
        this.kriterler1
      );
      this.grup1ler = JSON.parse(response.data.data.dataJson);
    },
    async getGrupkod2() {
      this.kriterler1 = {
        metin1: "GECOUST",
        metin2: "STKGK2",
        queryKey: "DinamikGrupDataGetir"
      };
      var response = await this.$http.post(
        "v1/Dynamic/GetQueryReplaceData",
        this.kriterler1
      );
      this.grup2ler = JSON.parse(response.data.data.dataJson);
    },

    async getGrupkod3() {
      this.kriterler1 = {
        metin1: "GECOUST",
        metin2: "STKGK3",
        queryKey: "DinamikGrupDataGetir"
      };
      var response = await this.$http.post(
        "v1/Dynamic/GetQueryReplaceData",
        this.kriterler1
      );
      this.grup3ler = JSON.parse(response.data.data.dataJson);
    },

    async getGrupkod4() {
      this.kriterler1 = {
        metin1: "GECOUST",
        metin2: "STKGK4",
        queryKey: "DinamikGrupDataGetir"
      };
      var response = await this.$http.post(
        "v1/Dynamic/GetQueryReplaceData",
        this.kriterler1
      );
      this.grup4ler = JSON.parse(response.data.data.dataJson);
    },

    async getGrupkod5() {
      this.kriterler1 = {
        metin1: "GECOUST",
        metin2: "STKGK5",
        queryKey: "DinamikGrupDataGetir"
      };
      var response = await this.$http.post(
        "v1/Dynamic/GetQueryReplaceData",
        this.kriterler1
      );
      this.grup5ler = JSON.parse(response.data.data.dataJson);
    },

        async getl1(x) {
      if (this.l1ler == null) {
        this.kriterler1 = {
          metin1: "GECOUST",
          metin2: "LOCAT1",
          queryKey: "DinamikGrupDataGetir",
        };
        var response = await this.$http.post(
          "v1/Dynamic/GetQueryReplaceData",
          this.kriterler1
        );
        this.l1ler = JSON.parse(response.data.data.dataJson);
      }
      if (x !== null) {
        this.stokEkstra.L1 = this.l1ler.filter((s) => s.KOD == x)[0].KOD;
      }
    },

    async getl2(x) {
      if (this.l2ler == null) {
        this.kriterler1 = {
          metin1: "GECOUST",
          metin2: "LOCAT2",
          queryKey: "DinamikGrupDataGetir",
        };
        var response = await this.$http.post(
          "v1/Dynamic/GetQueryReplaceData",
          this.kriterler1
        );
        this.l2ler = JSON.parse(response.data.data.dataJson);
      }
      if (x !== null) {
        this.stokEkstra.L2 = this.l2ler.filter((s) => s.KOD == x)[0].KOD;
      }
    },

    async getl3(x) {
      if (this.l3ler == null) {
        this.kriterler1 = {
          metin1: "GECOUST",
          metin2: "LOCAT3",
          queryKey: "DinamikGrupDataGetir",
        };
        var response = await this.$http.post(
          "v1/Dynamic/GetQueryReplaceData",
          this.kriterler1
        );
        this.l3ler = JSON.parse(response.data.data.dataJson);
      }
      if (x !== null) {
        this.stokEkstra.L3 = this.l3ler.filter((s) => s.KOD == x)[0].KOD;
      }
    },

    async getl4(x) {
      if (this.l4ler == null) {
        this.kriterler1 = {
          metin1: "GECOUST",
          metin2: "LOCAT4",
          queryKey: "DinamikGrupDataGetir",
        };
        var response = await this.$http.post(
          "v1/Dynamic/GetQueryReplaceData",
          this.kriterler1
        );
        this.l4ler = JSON.parse(response.data.data.dataJson);
      }
      if (x !== null) {
        this.stokEkstra.L4 = this.l4ler.filter((s) => s.KOD == x)[0].KOD;
      }
    },

    async getCodetype() {
      this.kriterler1 = {
        metin1: "GECOSST",
        metin2: "|ANADETAY",
        queryKey: "DinamikGrupDataGetir"
      };

      var response = await this.$http.post(
        "v1/Dynamic/GetQueryReplaceData",
        this.kriterler1
      );

      if (response !== null) {
        this.codetypelar = JSON.parse(response.data.data.dataJson);
      }
    },

    async getIunit() {
      this.kriterler1 = {
        metin1: "GECOUST",
        metin2: "STUNIT",
        queryKey: "DinamikGrupDataGetir"
      };
      var response = await this.$http.post(
        "v1/Dynamic/GetQueryReplaceData",
        this.kriterler1
      );

      if (response !== null) {
        this.Iunit = JSON.parse(response.data.data.dataJson);
      }
    },
    giveColor(color) {
      return _color.rColor(color);
    },
    close(event, con) {
      if (con) {
        if (
          event.target.className &&
          event.target.className.indexOf &&
          event.target.className.indexOf("vs-popup--background") != -1
        ) {
          this.$emit("update:active", false);
          this.$emit("close", false);
        } else if (
          !this.buttonCloseHidden &&
          event.srcElement == this.$refs.btnclose.$el
        ) {
          this.$emit("update:active", false);
          this.$emit("close", false);
        }
      }
    },
    insertBody() {
      let elx = this.$refs.con;
      document.body.insertBefore(elx, document.body.firstChild);
    }
  }
};
</script>