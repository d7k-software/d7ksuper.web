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
          <div id="data-grid-demo">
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
              <DxColumn width="%100" data-field="key" caption="Anahtar" />
              <DxColumn
                width="150"
                data-field="labelData"
                :visible="false"
                caption="Önizle"
                alignment="center"
                cell-template="html-onizleme-temasi"
              />
              <template #html-onizleme-temasi="{ data }">
                <vs-button
                  color="primary"
                  type="filled"
                  @click="showHtml(data.data.labelData)"
                  >Görüntüle</vs-button
                >
              </template>
              <DxColumn
                width="140"
                caption="İşlem"
                alignment="center"
                cell-template="html-yazdirma-temasi"
              />
              <template #html-yazdirma-temasi="{ data }">
                <div class="vx-row" style="margin-top: 5px !important">
                  <div class="vx-col w-full" v-if="data.data.TIP == undefined">
                    <vs-button
                      color="primary"
                      type="filled"
                      class="w-full"
                      @click="
                        printHtml(
                          data.data.labelData,
                          data.data.rowLabelData,
                          data.data.key
                        )
                      "
                      >Yazdır</vs-button
                    >
                  </div>
                  <div class="vx-col w-full" v-if="data.data.TIP == 'F'">
                    <vs-button
                      class="w-full"
                      color="warning"
                      type="filled"
                      @click="viewForm(data.data)"
                      >Form Getir</vs-button
                    >
                  </div>
                  <div class="vx-col w-full" v-if="data.data.TIP == 'M'">
                    <vs-button
                      class="w-full"
                      color="success"
                      type="filled"
                      @click="runMail(data.data)"
                      >Çalıştır</vs-button
                    >
                  </div>
                </div>
              </template>
            </DxDataGrid>
            <DxToast
              :visible="isVisible"
              :message="message"
              :type="type"
              style="z-index: 999999 !important"
            />
            <div v-html="sampleHtml" style="zoom: 0.5"></div>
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

import yaziciServisi from "../yaziciServisi.js";
import axios from "axios";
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
  },
  data() {
    return {
      orjinal: [],
      sampleHtml: "",
      rowHtml: "",
      isVisible: false,
      message: "",
      type: "info",
    };
  },
  name: "EtiketSecmePopup",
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
  methods: {
    giveColor(color) {
      return _color.rColor(color);
    },
    showHtml(html) {
      this.sampleHtml = html;
    },
    async viewForm(data) {
      var evrakNo = yaziciServisi.evrakGetir();

      if (evrakNo == "" || evrakNo == null || evrakNo == undefined) {
        this.type = "warning";
        this.message = "Lütfen önce evrak seçiniz.";
        this.isVisible = true;
        const self = this;
        setTimeout(function () {
          self.isVisible = false;
        }, 1500);
      } else {
        try {
          this.$vs.loading();
          var jsonmodel = {
            FORMNO: data.FROMNO.trim(),
            EVRAKNO: evrakNo.trim(),
          };
          var request = {
            FunctionName: "d7kRun",
            MacroName: "D7KSUP007",
            JsonParams: JSON.stringify(jsonmodel),
            MacroKey: "PDF_Form_Calistir",
          };

          await this.$http
            .post("Com/RunMacroWithAuth", request)
            .then((response) => {
              if (response.data.succeeded == false) {
                this.$vs.loading.close();
                this.$vs.dialog({
                  color: "danger",
                  title: "Hata",
                  text: response.data.message,
                  acceptText: "Kapat",
                  accept: null,
                });

                return;
              } else {
                this.$vs.loading.close();
                var cevap = JSON.parse(response.data.data);
                self.isVisible = false;

                this.pdfView(cevap.data);
              }
            });
        } catch {
          this.$vs.loading.close();
          this.$vs.dialog({
            color: "danger",
            title: "Hata",
            text: "bir sorun oluştu lütfen tekrar deneyin.!",
            acceptText: "Kapat",
            accept: null,
          });
        }
      }
    },
    async runMail(data) {
      var evrakNo = yaziciServisi.evrakGetir();

      if (evrakNo == "" || evrakNo == null || evrakNo == undefined) {
        this.type = "warning";
        this.message = "Lütfen önce evrak seçiniz.";
        this.isVisible = true;
        const self = this;
        setTimeout(function () {
          self.isVisible = false;
        }, 1500);
      } else {
        try {
          this.$vs.loading();
          var jsonmodel = {
            FORMNO: data.FROMNO.trim(),
            EVRAKNO: evrakNo.trim(),
          };
          var request = {
            FunctionName: "d7kRun",
            MacroName: "D7KSUP007",
            JsonParams: JSON.stringify(jsonmodel),
            MacroKey: "PDF_Form_Calistir",
          };

          await this.$http
            .post("Com/RunMacroWithAuth", request)
            .then((response) => {
              if (response.data.succeeded == false) {
                this.$vs.loading.close();
                this.$vs.dialog({
                  color: "danger",
                  title: "Hata",
                  text: response.data.message,
                  acceptText: "Kapat",
                  accept: null,
                });

                return;
              } else {
                this.$vs.loading.close();
                self.isVisible = false;
                this.$vs.notify({
                  title: "Başarılı",
                  text: "Mail başarı ile gönderildi..",
                  color: "success",
                  position: "top-right",
                });
              }
            });
        } catch {
          this.$vs.loading.close();
          self.isVisible = false;
          this.$vs.notify({
            title: "Başarılı",
            text: "Mail başarı ile gönderildi..",
            color: "success",
            position: "top-right",
          });
        }
      }
    },
    // Bu kısımda isim alıp pdf i çağırıyorum...
    async pdfView(fileName) {
      var link = "";
      try {
        var token = localStorage.getItem("UserToken");
        var userData = JSON.parse(localStorage.getItem("UserData"));
        var companyKey = localStorage.getItem("secilenFirmaKeyi");
        var userCompany = userData.companies.find(
          (company) => company.companyKey === companyKey
        );

        if (
          userCompany == undefined ||
          userCompany == null ||
          userCompany == undefined
        ) {
          this.$vs.notify({
            title: "Hata",
            text: "Firma seçilmedi.",
            color: "danger",
            position: "top-right",
          });
          return;
        } else {
          link = userCompany.apiUrl.replace("api/", "Dokuman/Link/") + fileName;
        }

        const config = {
          method: "post",
          url: "https://docsee.d7ksuper.com/api/DocSee",
          responseType: "blob",
          headers: {
            "Content-Type": "application/json",
          },
          data: {
            Link: link,
            FileName: fileName,
          },
        };
        this.$vs.loading();
        axios(config)
          .then((response) => {
            //const fileURL = window.URL.createObjectURL(new Blob([response.data]));
            const fileURL = window.URL.createObjectURL(
              new Blob([response.data], { type: "application/pdf" })
            );
            const fileLink = document.createElement("a");
            fileLink.href = fileURL;
            fileLink.setAttribute("target", "_blank"); // Yeni sekmede açılır

            //fileLink.setAttribute("download", this.fileName);
            fileLink.click();
            this.$vs.loading.close();
            this.fileName = "";
          })
          .catch((error) => {
            this.$vs.loading.close();
            console.error("Error downloading the file:", error);
          });
      } catch (e) {
        this.$vs.loading.close();
        console.error("Error downloading the file:", e);
      }

      // cloudflare bozulduğu
      /* try {
        var token = localStorage.getItem("UserToken");
        const config = {
          method: "get",
          url:
            "https://api.d7ksuper.com/api/Document/GetName?fileName=" +
            fileName, // API endpoint URL
          responseType: "blob", // Dosyanın Blob olarak işlenmesini sağlar
          headers: {
            Authorization: "Bearer " + token // Token burada ekleniyor
          }
        };
        this.$vs.loading();
        axios(config)
          .then(response => {
            //const fileURL = window.URL.createObjectURL(new Blob([response.data]));
            const fileURL = window.URL.createObjectURL(
              new Blob([response.data], { type: "application/pdf" })
            );
            const fileLink = document.createElement("a");
            fileLink.href = fileURL;
            fileLink.setAttribute("target", "_blank"); // Yeni sekmede açılır

            //fileLink.setAttribute("download", this.fileName);
            fileLink.click();
            this.$vs.loading.close();
            this.fileName = "";
          })
          .catch(error => {
            this.$vs.loading.close();
            console.error("Error downloading the file:", error);
          });
      } catch (e) {
        this.$vs.loading.close();
        console.error("Error downloading the file:", e);
      }*/
    },
    // Bu üst aralık
    printHtml(html, rowHtml, key) {
      var kontrol = yaziciServisi.evrakKontrol(this.compKey);
      if (kontrol == false) {
        this.type = "warning";
        this.message = "Lütfen önce evrak seçiniz.";
        this.isVisible = true;
        const self = this;
        setTimeout(function () {
          self.isVisible = false;
        }, 1500);
      } else {
        yaziciServisi.yazdir(html, rowHtml, key);
      }
      //buradan devam
      //emitter.emit("YazdirmaDinleyicisi", html, this.compKey);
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
