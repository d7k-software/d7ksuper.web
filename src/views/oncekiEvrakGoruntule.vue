<template lang="html">
  <transition name="popup-t">
    <div
      v-show="active"
      ref="con"
      :class="[`vs-popup-${color}`, { fullscreen: fullscreen }]"
      class="vs-component con-vs-popup"
      @click="close($event, true)"
    >
      <div :style="styleCon" class="vs-popup--background" />
      <div ref="popupx" :style="stylePopup" class="vs-popup">
        <header :style="styleHeader" class="vs-popup--header">
          <div class="vs-popup--title">
            <h3>{{ title }}</h3>
          </div>
          <vs-icon
            v-if="!buttonCloseHidden"
            ref="btnclose"
            :icon-pack="iconPack"
            :icon="iconClose"
            :style="stylePopup"
            class="vs-popup--close vs-popup--close--icon"
            @click="close"
          />
        </header>
        <div
          :style="styleContent"
          :class="classContent"
          class="vs-popup--content"
        >
          <div class="vs-row">
            <div class="vs-col w-full">
              <DxDataGrid
                id="gridContainer"
                :data-source="veriler"
                :allow-column-reordering="true"
                :show-borders="true"
                :show-row-lines="true"
                :remote-operations="false"
                column-resizing-mode="widget"
                :column-min-width="50"
              >
                <DxSelection mode="none" />
                <DxSearchPanel :visible="false" />
                <DxGroupPanel :visible="true" />
                <DxHeaderFilter :visible="true" />
                <DxFilterRow :visible="true" />
                <DxFilterPanel :visible="true" />
                <DxColumn data-field="DocNo" caption="Döküman No" />
                <DxColumn data-field="ModuleName" caption="Modül" />
                <DxColumn data-field="DocText" caption="Not" />
                <DxColumn
                  data-field="DocDate"
                  caption="Tarih"
                  data-type="date"
                  sort-order="desc"
                />
                <DxColumn
                  width="230"
                  data-field="labelData"
                  caption="İşlem"
                  alignment="center"
                  cell-template="html-yazdirma-temasi"
                />
                <template #html-yazdirma-temasi="{ data }">
                  <div class="vs-row">
                    <div class="vs-col w-full lg:w-6/12">
                      <vs-button
                        color="success"
                        @click="print(data.data)"
                        size="small"
                        :disabled="data.data.evrakEtiket == ''"
                        >Yazdır</vs-button
                      >
                    </div>
                    <div class="vs-col w-full lg:w-6/12">
                      <vs-button
                        color="primary"
                        @click="goruntule(data.data)"
                        size="small"
                      >
                        Satırları Gör
                      </vs-button>
                    </div>
                  </div>
                </template>
              </DxDataGrid>
            </div>
          </div>
          <vs-popup
            class="holamundo"
            title="Evrak Satırları"
            :active.sync="detayPopup"
            style="z-index: 999999 !important; background-color: grey"
          >
            <div class="vx-row" style="background-color: #dfdfdf">
              <div class="vx-col w-full lg:w-4/12" style="margin-top: 30px">
                <vs-card class="w-full">
                  <div class="vx-row">
                    <div class="vx-col w-full">
                      <h5>Evrak No: {{ seciliSatir.DocNo }}</h5>
                    </div>
                  </div>
                  <div class="vx-row" style="margin-top: 100px">
                    <div class="vx-col w-full">
                      <vs-button
                        class="w-full"
                        color="primary"
                        @click="topluYazdir()"
                        >Tümünü Yazdır
                      </vs-button>
                    </div>
                  </div>
                </vs-card>
              </div>
              <div class="vx-col w-full lg:w-8/12">
                <div
                  class="vx-row"
                  style="margin-top: 30px; height: 600px; overflow: scroll"
                >
                  <div
                    class="vx-col w-full"
                    v-for="satir in detaysatirlar"
                    style="margin-top: 3px"
                  >
                    <vs-card class="w-full">
                      <div class="vx-row">
                        <div class="vx-col w-full lg:w-9/12">
                          <div class="vx-row">
                            <div class="vx-col w-full">
                              <h5>{{ satir.ProductName }}</h5>
                            </div>
                          </div>
                          <div class="vx-row">
                            <div
                              class="vx-col w-full lg-w-6/12"
                              style="margin-top: 8px"
                            >
                              <h5 style="color: red">
                                {{ satir.ProductCode }}
                              </h5>
                            </div>
                            <div
                              class="vx-col w-full lg-w-6/12"
                              style="margin-top: 8px"
                            >
                              <h5 style="color: black">
                                Lot No: {{ satir.LotNumber }}
                              </h5>
                            </div>
                          </div>
                          <div class="vx-row" style="margin-top: 8px">
                            <div class="vx-col w-full">
                              <h5 style="color: black">
                                Seri: {{ satir.SeriNo }}
                              </h5>
                            </div>
                          </div>
                          <div class="vx-row" style="margin-top: 8px">
                            <div class="vx-col w-full lg-w-6/12">
                              <h5 style="color: black">
                                Miktar: {{ satir.Unit }} {{ satir.UnitType }}
                              </h5>
                            </div>
                          </div>
                        </div>
                        <div class="vx-col w-full lg:w-3/12">
                          <vs-button
                            class="w-full"
                            color="success"
                            style="height: 100%"
                            @click="satirYazdir(satir)"
                          >
                            Yazdır</vs-button
                          >
                        </div>
                      </div>
                    </vs-card>
                  </div>
                </div>
              </div>
            </div>
          </vs-popup>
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
} from "devextreme-vue/data-grid";
import DxToolbar, { DxItem } from "devextreme-vue/toolbar";
import { DxButton } from "devextreme-vue/button";
import "devextreme/dist/css/dx.light.css";
var emitter = require("tiny-emitter/instance");
import _color from "../components/color.js";
import DataSource from "devextreme/data/data_source";
import ArrayStore from "devextreme/data/array_store";
import { DxToast } from "devextreme-vue/toast";
import notify from "devextreme/ui/notify";
import axios from "axios";
import etiketServisi from "../etiketServisi.js";
import moment from "moment";
import { Base64 } from "js-base64";

export default {
  components: {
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
    moment,
  },
  data() {
    return {
      orjinal: [],
      sampleHtml: "",
      rowHtml: "",
      isVisible: false,
      message: "",
      type: "info",
      detayPopup: false,
      detaysatirlar: [],
      seciliSatir: "",
      otomatikYazdirma: "Hayır",
    };
  },
  name: "OncekiEvrakPopup",
  props: {
    color: {
      default: "primary",
      type: String,
    },
    active: {
      default: false,
      type: Boolean,
    },
    title: {
      default: "popup",
      type: String,
    },
    buttonCloseHidden: {
      default: false,
      type: Boolean,
    },
    fullscreen: {
      default: false,
      type: Boolean,
    },
    backgroundColor: {
      default: null,
      type: String,
    },
    backgroundColorPopup: {
      default: "rgb(255,255,255)",
      type: String,
    },
    styleContent: {
      default: null,
      type: String,
    },
    classContent: {
      default: null,
      type: String,
    },
    iconPack: {
      default: "material-icons",
      type: String,
    },
    iconClose: {
      default: "close",
      type: String,
    },
    veriler: {
      type: Array,
      default: [],
    },
    compKey: {
      type: String,
      default: "",
    },
  },
  computed: {
    styleHeader() {
      return {
        color: _color.getColor(this.color, 1),
      };
    },
    styleAfter() {
      return {
        background: _color.getColor(this.color, 1),
      };
    },
    styleCon() {
      return {
        background: _color.getColor(this.backgroundColor, 1),
      };
    },
    stylePopup() {
      return {
        background: _color.getColor(this.backgroundColorPopup, 1),
      };
    },
  },
  mounted() {
    this.insertBody();
  },
  created() {
    var self = this;
    this.autoYazdirVarmi();
    emitter.on("AutoEvrakYazdir", function (data) {
      self.autoYazdir(data);
    });
  },
  methods: {
    async autoYazdirVarmi() {
      var userData = JSON.parse(localStorage.getItem("UserData"));
      var customerIdCode = userData.companies[0].customerId;
      this.$http
        .get("v1/User/GetComponentSettings?Id=" + customerIdCode)
        .then((cevapYetkisi) => {
          var yetkiKontrol = cevapYetkisi.data.data;

          yetkiKontrol.forEach((or) => {
            if (or.key == "OtomatikYazdırmaAktif") {
              if (or.value == "Evet") {
                this.otomatikYazdirma = "Evet";
              } else {
                this.otomatikYazdirma = "Hayır";
              }
            }
          });
        });

      return;
    },
    async autoYazdir(data) {
      this.seciliSatir = data;
      var request = {
        queryKey: data.satirSorgu,
        args: [
          {
            key: "@DocNo",
            value: data.DocNo,
          },
        ],
      };
      this.$http
        .post("v1/Dynamic/GetAllWithParams", request)
        .then(async (response) => {
          this.$vs.loading.close();
          if (response.status == 200) {
            var satirlar = JSON.parse(response.data.data.dataJson);
            this.detaysatirlar = satirlar;
            this.detayPopup = true;
            this.topluYazdir();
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
    async satirYazdir(data) {
      this.$vs.loading();
      
      // Loading'in render edilmesi için kısa bir gecikme
      await this.$nextTick();
      await new Promise(resolve => setTimeout(resolve, 50));
      
      try {
        var etiket = await this.etiketGetir(this.seciliSatir.satirEtiket);
        var etiketLabel = await this.etiketDuzenle(etiket.labelData, data);
  
      if (etiket.etiketBoyut == null || etiket.etiketBoyut == "100X70") {
        this.zplGetir(etiketLabel);
      } else if (
        etiket.etiketBoyut != null &&
        etiket.etiketBoyut == "100X100"
      ) {
        this.zplGetir100X100(etiketLabel);
      } else if (
        etiket.etiketBoyut != null &&
        etiket.etiketBoyut == "100X120"
      ) {
        this.zplGetir100X120(etiketLabel);
      } else if (etiket.etiketBoyut != null && etiket.etiketBoyut == "100X80") {
        this.zplGetir100X80(etiketLabel);
        }
        this.$vs.loading.close();
      } catch (error) {
        this.$vs.loading.close();
        this.$vs.notify({
          title: "Hata",
          text: "Etiket yazdırılırken hata oluştu",
          color: "danger",
          position: "top-center",
        });
        return;
      }
    },
    async topluYazdir() {
      var topluHtml = [];
      var satirlar = this.detaysatirlar;
      var axiosPromises = [];

      for (var i = 0; i < satirlar.length; i++) {
        var etiket = await this.etiketGetir(this.seciliSatir.satirEtiket);
        var etiketLabel = await this.etiketDuzenle(
          etiket.labelData,
          satirlar[i]
        );
        var htmlticket = "";
        var data = {
          zpl: Base64.encode(etiketLabel),
          width: 100,
          height: 70,
        };

        // Boyutları kontrol et
        if (etiket.etiketBoyut == "100X100") {
          data.width = 100;
          data.height = 100;
        } else if (etiket.etiketBoyut == "100X120") {
          data.width = 100;
          data.height = 120;
        } else if (etiket.etiketBoyut == "100X80") {
          data.width = 100;
          data.height = 80;
        }

        // Axios çağrılarını bir diziye ekleyin
        var axiosPromise = axios
          .post("https://zplconvert.d7ksuper.com/zpl/generate", data)
          .then((response) => {
            htmlticket =
              "<html><head><title>Etiket</title></head><body class='document'><div class='page' style='z-index:5'><div class='subpage' style='z-index:5;margin-top:0'><img style='width:" +
              data.width +
              "mm;height:" +
              data.height +
              "mm' src='@TICKET'></div></div></body><style>body{margin:0;padding:0;background-color:#fafafa;font:12pt Tahoma}.page{width:" +
              (data.width - 2) +
              "mm;min-height:" +
              (data.height - 2) +
              "mm;padding:0mm;margin:0mm auto;border-radius:5px;background:#fff;box-shadow:0 0 0 rgba(0,0,0,.1)}.subpage{height:" +
              data.height +
              "mm;outline:1mm #fff solid}@media print{body,html{width:" +
              data.width +
              "mm;height:" +
              data.height +
              "mm}}</style></html>";
            htmlticket = htmlticket.replaceAll(
              "@TICKET",
              response.data.fileUrl
            );
            topluHtml.push(htmlticket);
          })
          .catch((error) => {
            console.error("Error:", error);
          });

        axiosPromises.push(axiosPromise);
      }

      // Tüm axios çağrılarının tamamlanmasını bekleyin
      await Promise.all(axiosPromises);

      if (satirlar.length == topluHtml.length) {
        var disp_setting =
          "toolbar=no,location=no,directories=no,menubar=no,scrollbars=no,width=1000,height=1000";
        const myWindow = window.open("", "_blank", disp_setting);
        const htmlContent = `${topluHtml.join("")}`;

        myWindow.document.open();
        myWindow.document.write(htmlContent);
      }
    },
    async zplGetir(etiketLabel) {
      this.$vs.loading();
      const data = {
        zpl: Base64.encode(etiketLabel), // Buraya gönderilecek base64 ZPL verisini yazın
        width: 100,
        height: 70,
      };

      axios
        .post("https://zplconvert.d7ksuper.com/zpl/generate", data)
        .then((response) => {
          this.$vs.loading.close();
          var htmlticket =
            "<html><head><title>Etiket</title></head><body class='document'><div class='page' style='z-index:5'><div class='subpage' style='z-index:5;margin-top:0'><img style='width:98mm;height:68mm' src='@TICKET'></div></div></body><style>body{margin:0;padding:0;background-color:#fafafa;font:12pt Tahoma}.page{width:98mm;min-height:68mm;padding:0mm;margin:0mm auto;border-radius:5px;background:#fff;box-shadow:0 0 0 rgba(0,0,0,.1)}.subpage{height:70mm;outline:1mm #fff solid}@media print{body,html{width:100mm;height:70mm}}.button {background-color: #4AC76B;color: white;position: fixed;bottom: 30px;right: 40px;width: 150px;padding: 10px 20px;border: none;border-radius: 5px;cursor: pointer;box-shadow: 0px 0px 10px rgba(0, 0, 0, 0.4);}</style></html>";
          htmlticket = htmlticket.replaceAll("@TICKET", response.data.fileUrl);
          //
          var disp_setting =
            "toolbar=no,location=no,directories=no,menubar=no, scrollbars=no,width=1000, height=1000";
          var myWindow = window.open("", "", disp_setting);
          myWindow.document.open();

          myWindow.document.write(htmlticket);
          myWindow.document.close();

          if (this.otomatikYazdirma == "Evet") {
            myWindow.focus();
            setTimeout(function () {
              myWindow.print();
              myWindow.close();
            }, 2000);
          }
          // Gelen yanıtı işleyin
        })
        .catch((error) => {
          console.error("Error:", error);
          // Hata durumunu işleyin
        });
    },
    async zplGetir100X100(etiketLabel) {
      this.$vs.loading();
      const data = {
        zpl: Base64.encode(etiketLabel), // Buraya gönderilecek base64 ZPL verisini yazın
        width: 100,
        height: 100,
      };

      axios
        .post("https://zplconvert.d7ksuper.com/zpl/generate", data)
        .then((response) => {
          this.$vs.loading.close();
          var htmlticket =
            "<html><head><title>Etiket</title></head><body class='document'><div class='page' style='z-index:5'><div class='subpage' style='z-index:5;margin-top:0'><img style='width:98mm;height:98mm' src='@TICKET'></div></div></body><style>body{margin:0;padding:0;background-color:#fafafa;font:12pt Tahoma}.page{width:98mm;min-height:68mm;padding:0mm;margin:0mm auto;border-radius:5px;background:#fff;box-shadow:0 0 0 rgba(0,0,0,.1)}.subpage{height:100mm;outline:1mm #fff solid}@media print{body,html{width:100mm;height:100mm}}.button {background-color: #4AC76B;color: white;position: fixed;bottom: 30px;right: 40px;width: 150px;padding: 10px 20px;border: none;border-radius: 5px;cursor: pointer;box-shadow: 0px 0px 10px rgba(0, 0, 0, 0.4);}</style></html>";
          htmlticket = htmlticket.replaceAll("@TICKET", response.data.fileUrl);
          //
          var disp_setting =
            "toolbar=no,location=no,directories=no,menubar=no, scrollbars=no,width=1000, height=1000";
          var myWindow = window.open("", "", disp_setting);
          myWindow.document.open();

          myWindow.document.write(htmlticket);
          myWindow.document.close();

          if (this.otomatikYazdirma == "Evet") {
            myWindow.focus();
            setTimeout(function () {
              myWindow.print();
              myWindow.close();
            }, 2000);
          }
          // Gelen yanıtı işleyin
        })
        .catch((error) => {
          console.error("Error:", error);
          // Hata durumunu işleyin
        });
    },
    async zplGetir100X120(etiketLabel) {
      this.$vs.loading();
      const data = {
        zpl: Base64.encode(etiketLabel), // Buraya gönderilecek base64 ZPL verisini yazın
        width: 100,
        height: 120,
      };

      axios
        .post("https://zplconvert.d7ksuper.com/zpl/generate", data)
        .then((response) => {
          this.$vs.loading.close();
          var htmlticket =
            "<html><head><title>Etiket</title></head><body class='document'><div class='page' style='z-index:5'><div class='subpage' style='z-index:5;margin-top:0'><img style='width:98mm;height:120mm' src='@TICKET'></div></div></body><style>body{margin:0;padding:0;background-color:#fafafa;font:12pt Tahoma}.page{width:98mm;min-height:68mm;padding:0mm;margin:0mm auto;border-radius:5px;background:#fff;box-shadow:0 0 0 rgba(0,0,0,.1)}.subpage{height:120mm;outline:1mm #fff solid}@media print{body,html{width:100mm;height:120mm}}</style></html>";
          htmlticket = htmlticket.replaceAll("@TICKET", response.data.fileUrl);
          //
          var disp_setting =
            "toolbar=no,location=no,directories=no,menubar=no, scrollbars=no,width=1000, height=1000";
          var myWindow = window.open("", "", disp_setting);
          myWindow.document.open();

          myWindow.document.write(htmlticket);
          myWindow.document.close();

          if (this.otomatikYazdirma == "Evet") {
            myWindow.focus();
            setTimeout(function () {
              myWindow.print();
              myWindow.close();
            }, 2000);
          }
          // Gelen yanıtı işleyin
        })
        .catch((error) => {
          console.error("Error:", error);
          // Hata durumunu işleyin
        });
    },
    async zplGetir100X80(etiketLabel) {
      this.$vs.loading();
      const data = {
        zpl: Base64.encode(etiketLabel), // Buraya gönderilecek base64 ZPL verisini yazın
        width: 100,
        height: 80,
      };

      axios
        .post("https://zplconvert.d7ksuper.com/zpl/generate", data)
        .then((response) => {
          this.$vs.loading.close();
          var htmlticket =
            "<html><head><title>Etiket</title></head><body class='document'><div class='page' style='z-index:5'><div class='subpage' style='z-index:5;margin-top:0'><img style='width:98mm;height:78mm' src='@TICKET'></div></div></body><style>body{margin:0;padding:0;background-color:#fafafa;font:12pt Tahoma}.page{width:98mm;min-height:68mm;padding:0mm;margin:0mm auto;border-radius:5px;background:#fff;box-shadow:0 0 0 rgba(0,0,0,.1)}.subpage{height:80mm;outline:1mm #fff solid}@media print{body,html{width:100mm;height:80mm}}.button {background-color: #4AC76B;color: white;position: fixed;bottom: 30px;right: 40px;width: 150px;padding: 10px 20px;border: none;border-radius: 5px;cursor: pointer;box-shadow: 0px 0px 10px rgba(0, 0, 0, 0.4);}</style></html>";
          htmlticket = htmlticket.replaceAll("@TICKET", response.data.fileUrl);
          //
          var disp_setting =
            "toolbar=no,location=no,directories=no,menubar=no, scrollbars=no,width=1000, height=1000";
          var myWindow = window.open("", "", disp_setting);
          myWindow.document.open();

          myWindow.document.write(htmlticket);
          myWindow.document.close();

          if (this.otomatikYazdirma == "Evet") {
            myWindow.focus();
            setTimeout(function () {
              myWindow.print();
              myWindow.close();
            }, 2000);
          }
        })
        .catch((error) => {
          console.error("Error:", error);
          // Hata durumunu işleyin
        });
    },
    async goruntule(data) {
      this.seciliSatir = data;
      this.$vs.loading();
      var request = {
        queryKey: data.satirSorgu,
        args: [
          {
            key: "@DocNo",
            value: data.DocNo,
          },
        ],
      };
      this.$http
        .post("v1/Dynamic/GetAllWithParams", request)
        .then((response) => {
          this.$vs.loading.close();
          if (response.status == 200) {
            var satirlar = JSON.parse(response.data.data.dataJson);
            this.detaysatirlar = satirlar;
            this.detayPopup = true;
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
    async etiketDuzenle(etiket, satir) {
      etiket = etiket.replaceAll(
        "@Ref01",
        satir.Ref01 == undefined ? "" : satir.Ref01
      );
      etiket = etiket.replaceAll(
        "@Ref02",
        satir.Ref02 == undefined ? "" : satir.Ref02
      );
      etiket = etiket.replaceAll(
        "@Ref03",
        satir.Ref03 == undefined ? "" : moment(satir.Ref03).format("YYYY-MM-DD")
      );
      etiket = etiket.replaceAll(
        "@Ref04",
        satir.Ref04 == undefined ? "" : satir.Ref04
      );
      etiket = etiket.replaceAll(
        "@Ref05",
        satir.Ref05 == undefined ? "" : satir.Ref05
      );
      etiket = etiket.replaceAll(
        "@Ref06",
        satir.Ref06 == undefined ? "" : satir.Ref06
      );
      etiket = etiket.replaceAll(
        "@Ref07",
        satir.Ref07 == undefined ? "" : satir.Ref07
      );
      etiket = etiket.replaceAll(
        "@Ref08",
        satir.Ref08 == undefined ? "" : satir.Ref08
      );
      etiket = etiket.replaceAll(
        "@Ref09",
        satir.Ref09 == undefined ? "" : satir.Ref09
      );

      etiket = etiket.replaceAll(
        "@Ref10",
        satir.Ref10 == undefined ? "" : satir.Ref10
      );

      etiket = etiket.replaceAll(
        "@Ref11",
        satir.Ref11 == undefined ? "" : satir.Ref11
      );
      etiket = etiket.replaceAll(
        "@Ref12",
        satir.Ref12 == undefined ? "" : satir.Ref12
      );
      etiket = etiket.replaceAll(
        "@Ref13",
        satir.Ref13 == undefined ? "" : satir.Ref13
      );
      etiket = etiket.replaceAll(
        "@Ref14",
        satir.Ref14 == undefined ? "" : satir.Ref14
      );
      etiket = etiket.replaceAll(
        "@Ref15",
        satir.Ref15 == undefined ? "" : satir.Ref15
      );
      etiket = etiket.replaceAll(
        "@Ref16",
        satir.Ref16 == undefined ? "" : satir.Ref16
      );
      etiket = etiket.replaceAll(
        "@Ref17",
        satir.Ref17 == undefined ? "" : satir.Ref17
      );
      etiket = etiket.replaceAll(
        "@Ref18",
        satir.Ref18 == undefined ? "" : satir.Ref18
      );
      etiket = etiket.replaceAll(
        "@Ref19",
        satir.Ref19 == undefined ? "" : satir.Ref19
      );
      etiket = etiket.replaceAll(
        "@Ref20",
        satir.Ref20 == undefined ? "" : satir.Ref20
      );

      etiket = etiket.replaceAll(
        "@LotNumber",
        satir.LotNumber == undefined ? "" : satir.LotNumber
      );
      etiket = etiket.replaceAll(
        "@ProductCode",
        satir.ProductCode == undefined ? "" : satir.ProductCode
      );

      etiket = etiket.replaceAll(
        "@SeriNo",
        satir.SeriNo == undefined ? "" : satir.SeriNo
      );
      etiket = etiket.replaceAll(
        "RefQrValue",
        satir.RefQrValue == undefined ? "" : satir.RefQrValue
      );

      etiket = etiket.replaceAll(
        "RefBarcodeValue",
        satir.RefBarcodeValue == undefined ? "" : satir.RefBarcodeValue
      );
      if (satir.RefLong01 != undefined) {
        if (satir.RefLong01.length > 35) {
          var ilkParca = satir.RefLong01.substring(0, 35);
          var ikinciParca = satir.RefLong01.substring(35);
          etiket = etiket.replaceAll(
            "@RefLong01",
            ilkParca == undefined ? "" : ilkParca
          );
          etiket = etiket.replaceAll(
            "@RefLong02",
            ikinciParca == undefined ? "" : ikinciParca
          );
        } else {
          etiket = etiket.replaceAll(
            "@RefLong01",
            satir.RefLong01 == undefined ? "" : satir.RefLong01
          );
          etiket = etiket.replaceAll(
            "@RefLong02",
            satir.RefLong02 == undefined ? "" : satir.RefLong02
          );
        }
      }

      etiket = etiket.replaceAll(
        "@RefLong03",
        satir.RefLong03 == undefined ? "" : satir.RefLong03
      );
      etiket = etiket.replaceAll(
        "@RefLong04",
        satir.RefLong04 == undefined ? "" : satir.RefLong04
      );
      etiket = etiket.replaceAll(
        "@RefLong05",
        satir.RefLong05 == undefined ? "" : satir.RefLong05
      );
      etiket = etiket.replaceAll(
        "@RefLong06",
        satir.RefLong06 == undefined ? "" : satir.RefLong06
      );
      etiket = etiket.replaceAll(
        "@RefLong07",
        satir.RefLong07 == undefined ? "" : satir.RefLong07
      );
      etiket = etiket.replaceAll(
        "@RefLong08",
        satir.RefLong08 == undefined ? "" : satir.RefLong08
      );
      etiket = etiket.replaceAll(
        "@RefLong09",
        satir.RefLong09 == undefined ? "" : satir.RefLong09
      );
      etiket = etiket.replaceAll(
        "@RefLong10",
        satir.RefLong10 == undefined ? "" : satir.RefLong10
      );
      etiket = etiket.replaceAll(
        "@RefLong11",
        satir.RefLong11 == undefined ? "" : satir.RefLong11
      );
      etiket = etiket.replaceAll(
        "@RefLong11",
        satir.RefLong11 == undefined ? "" : satir.RefLong11
      );
      etiket = etiket.replaceAll(
        "@UnitFormatsiz",
        satir.UnitFormatsiz == undefined ? "" : satir.UnitFormatsiz
      );
      etiket = etiket.replaceAll(
        "@UnitType",
        satir.UnitType == undefined ? "" : satir.UnitType
      );
      var UnitFormatted = satir.Unit + " " + satir.UnitType;

      etiket = etiket.replaceAll(
        "@UnitFormatted",
        UnitFormatted == undefined ? "" : UnitFormatted
      );
      if (satir.MusteriAd != undefined) {
        if (satir.MusteriAd.length > 35) {
          var ilk = satir.MusteriAd.substring(0, 35);
          var ikinci = satir.MusteriAd.substring(35);
          etiket = etiket.replaceAll(
            "@MusteriAd01",
            ilk == undefined ? "" : ilk
          );
          etiket = etiket.replaceAll(
            "@MusteriAd02",
            ikinci == undefined ? "" : ikinci
          );
        } else {
          etiket = etiket.replaceAll(
            "@MusteriAd01",
            satir.MusteriAd == undefined ? "" : satir.MusteriAd
          );
          etiket = etiket.replaceAll("@MusteriAd02", "");
        }
      } else {
        etiket = etiket.replaceAll("@MusteriAd01", "");
        etiket = etiket.replaceAll("@MusteriAd02", "");
      }

      if (satir.FasonTedarikci != undefined) {
        if (satir.FasonTedarikci.length > 50) {
          var ilk = satir.FasonTedarikci.substring(0, 50);
          var ikinci = satir.FasonTedarikci.substring(50);
          etiket = etiket.replaceAll(
            "@FasonTedarikci1",
            ilk == undefined ? "" : ilk
          );
          etiket = etiket.replaceAll(
            "@FasonTedarikci2",
            ikinci == undefined ? "" : ikinci
          );
        } else {
          etiket = etiket.replaceAll(
            "@FasonTedarikci1",
            satir.FasonTedarikci == undefined ? "" : satir.FasonTedarikci
          );
          etiket = etiket.replaceAll("@FasonTedarikci2", "");
        }
      } else {
        etiket = etiket.replaceAll("@FasonTedarikci1", "");
        etiket = etiket.replaceAll("@FasonTedarikci2", "");
      }

      etiket = etiket.replaceAll(
        "@FasonEvrakNo",
        satir.FasonEvrakNo == undefined ? "" : satir.FasonEvrakNo
      );
      etiket = etiket.replaceAll(
        "@FasonSipiAlan",
        satir.FasonSipiAlan == undefined ? "" : satir.FasonSipiAlan
      );

      etiket = etiket.replaceAll(
        "@MusteriSipNo",
        satir.MusteriSipNo == undefined ? "" : satir.MusteriSipNo
      );
      etiket = etiket.replaceAll(
        "@Sipno",
        satir.Sipno == undefined ? "" : satir.Sipno
      );
      etiket = etiket.replaceAll(
        "@Vardiya",
        satir.Vardiya == undefined ? "" : satir.Vardiya
      );

      etiket = etiket.replaceAll(
        "@Tarih",
        satir.Tarih == undefined ? "" : satir.Tarih.replaceAll("/", ".")
      );
      etiket = etiket.replaceAll(
        "@Saat",
        satir.Saat == undefined ? "" : satir.Saat
      );

      etiket = etiket.replaceAll(
        "@Agirlik",
        satir.Agirlik == undefined ? "" : satir.Agirlik
      );

      etiket = etiket.replaceAll(
        "@Loc1",
        satir.Loc1 == undefined ? "" : satir.Loc1
      );
      etiket = etiket.replaceAll(
        "@Loc2",
        satir.Loc2 == undefined ? "" : satir.Loc2
      );
      etiket = etiket.replaceAll(
        "@Loc3",
        satir.Loc3 == undefined ? "" : satir.Loc3
      );
      etiket = etiket.replaceAll(
        "@Loc4",
        satir.Loc4 == undefined ? "" : satir.Loc4
      );

      etiket = etiket.replace("İ", "I"); // İ harfi -> I harfi
      etiket = etiket.replace("Ğ", "G"); // ğ harfi -> g harfi
      etiket = etiket.replace("Ü", "U"); // ü harfi -> u harfi
      etiket = etiket.replace("Ş", "S"); // ş harfi -> s harfi
      etiket = etiket.replace("Ç", "C"); // ç harfi -> c harfi
      etiket = etiket.replace("Ö", "O"); // ö harfi -> o harfi

      return etiket;
    },
    async etiketGetir(etiket) {
      var etiketResult = await this.$http.get("v1/User/GetLabel?key=" + etiket);
      var ticket = etiketResult.data.data;
      if (ticket == null || ticket == undefined) {
        etiketResult = await this.$http.get(
          "v1/User/GetLabel?key=" + "StandartDocumentDetailLabel"
        );
        ticket = etiketResult.data.data;
      }

      return ticket;
    },

    // Ge
    giveColor(color) {
      return _color.rColor(color);
    },
    showHtml(html) {
      this.sampleHtml = html;
    },
    print(data) {
      var kontrol = etiketServisi.evrakKontrol(this.compKey);
      if (kontrol == false) {
        this.type = "warning";
        this.message = "Lütfen önce evrak seçiniz.";
        this.isVisible = true;
        const self = this;
        setTimeout(function () {
          self.isVisible = false;
        }, 1500);
      } else {
        return;
      }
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
    },
    duzenleButonlari(e) {
      var self = this;
      this.orjinal = JSON.parse(JSON.stringify(self.veriler));

      e.toolbarOptions.items[1].options.onClick = async function (x) {
        try {
          self.$vs.loading();
          e.component.saveEditData();

          let guncellemeModeli = {
            tabloAdi: self.tabloAdi,
            evrakNo: self.kosul,
            data: self.veriler,
          };

          var jsonconvert = JSON.stringify(guncellemeModeli);
          var request = {
            FunctionName: "GrupKodlariOlusturGuncelle",
            MacroName: "D7KSUP010",
            JsonParams: jsonconvert,
          };

          var yanit = await self.$http.post("Com/MacroRunnerWithAuth", request);

          var cevap = JSON.parse(yanit.data.data);
          if (cevap.result == true) {
            self.$emit(
              "veridegisimiemit",
              self.tabloAdi,
              self.kosul,
              self.veriler,
              true
            );

            self.$vs.notify({
              title: "Başarılı",
              text: "Kayıt başarı ile gerçekleşti.",
              color: "success",
              position: "top-right",
            });
          } else {
            self.$vs.notify({
              title: "Hata",
              text: cevap.message,
              color: "danger",
              position: "top-right",
            });
          }
          self.$vs.loading.close();
        } catch (x) {
          self.$vs.loading.close();
          self.$vs.notify({
            title: "Hata",
            text: "Bir hata oluştu. Lütfen daha sonra tekrar deneyiniz.",
            color: "danger",
            position: "top-right",
          });
        }
        self.$vs.loading.close();
      };
      e.toolbarOptions.items[0].showText = "always";
      e.toolbarOptions.items[0].options.text = "Yeni Satır Ekle";
      e.toolbarOptions.items[0].options.hint = "Satır Ekle";
      e.toolbarOptions.items[1].showText = "always";
      e.toolbarOptions.items[1].options.text = "Kaydet";
      e.toolbarOptions.items[1].options.hint = "Kaydet";
    },
  },
};
</script>

<style>
#data-grid-demo {
}
#gridDeleteSelected {
  position: absolute;
  z-index: 1;
  right: 0;
  margin: 1px;
  top: 0;
}

#gridDeleteSelected .dx-button-text {
  line-height: 0;
}

#dx-overlay-wrapper dx-toast-wrapper {
  z-index: 99999 !important;
}
</style>
