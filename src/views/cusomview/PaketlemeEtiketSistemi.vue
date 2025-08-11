<template>
  <div class="vx-row" style="min-height: 50vh">
    <div class="vx-col w-full">
      <!-- Üst: Barkod Arama (SENİN KODUN) -->
      <div class="vx-row mb-0">
        <div class="vx-col w-full lg:w-4/12">
          <h4>Parça Kodu Okut</h4>
          <vx-input-group
            class="mb-base"
            prependClasses="border border-solid border-grey border-r-0 bg-white"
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

      <!-- Alt: Form + Önizleme -->
      <div class="vx-row">
        <!-- Sol Kolon: Form -->

        <div class="vx-col w-full lg:w-5/12">
          <!-- Parça Kodu -->
          <div class="vx-row items-center mb-3">
            <div class="vx-col w-4/12 pr-2 text-left font-semibold">
              Müş Kodu
            </div>
            <div class="vx-col w-8/12">
              <vs-input
                class="w-full"
                v-model="form.MKOD"
                disabled
                style="color: red; background-color: white"
              />
            </div>
          </div>
          <!-- Parça Kodu -->
          <div class="vx-row items-center mb-3">
            <div class="vx-col w-4/12 pr-2 text-left font-semibold">
              Parça Kodu
            </div>
            <div class="vx-col w-8/12">
              <vs-input
                class="w-full"
                v-model="form.KOD"
                disabled
                style="color: red; background-color: white"
              />
            </div>
          </div>

          <!-- Parça Adı -->
          <div class="vx-row items-center mb-3">
            <div class="vx-col w-4/12 pr-2 text-left font-semibold">
              Parça Adı
            </div>
            <div class="vx-col w-8/12">
              <vs-input
                class="w-full"
                v-model="form.AD"
                disabled
                style="color: red; background-color: white"
              />
            </div>
          </div>

          <!-- Firma -->
          <div class="vx-row items-center mb-3">
            <div class="vx-col w-4/12 pr-2 text-left font-semibold">Firma</div>
            <div class="vx-col w-8/12">
              <vs-select
                class="w-full"
                autocomplete
                v-model="form.FIRMA"
                :options="firmalar"
              >
                <vs-select-item
                  :key="index"
                  :value="item.KOD"
                  :text="item.KOD"
                  v-for="(item, index) in firmalar"
                />
              </vs-select>
            </div>
          </div>

          <!-- Sevk Tarihi / Adet -->
          <div class="vx-row items-center mb-3">
            <div class="vx-col w-4/12 pr-2 text-left font-semibold">
              Sevk Tarihi
            </div>
            <div class="vx-col w-8/12">
              <datepicker
                v-model="form.SEVKTARIHI"
                :language="languages.tr"
                :format="format"
                monday-first
              ></datepicker>
            </div>
          </div>
          <div class="vx-row items-center mb-3">
            <div class="vx-col w-4/12 pr-2 text-left font-semibold">Adet</div>
            <div class="vx-col w-8/12">
              <vs-input
                class="w-full"
                type="number"
                v-model.number="form.SF_MIKTAR"
              />
            </div>
          </div>

          <!-- Etiket Sayısı / ZGS -->
          <div class="vx-row items-center mb-3">
            <div class="vx-col w-4/12 pr-2 text-left font-semibold">
              Etiket Sayısı
            </div>
            <div class="vx-col w-8/12">
              <vs-input
                class="w-full"
                type="number"
                v-model.number="form.ETIKETSAYISI"
              />
            </div>
          </div>
          <div class="vx-row items-center mb-3">
            <div class="vx-col w-4/12 pr-2 text-left font-semibold">
              ZGS/REV NO
            </div>
            <div class="vx-col w-8/12">
              <vs-input class="w-full" v-model="form.ZGS" />
            </div>
          </div>

          <!-- İZL NO / NOT -->
          <div class="vx-row items-center mb-3">
            <div class="vx-col w-4/12 pr-2 text-left font-semibold">İZL NO</div>
            <div class="vx-col w-8/12">
              <vs-input class="w-full" v-model="form.IZNO" />
            </div>
          </div>
          <div class="vx-row items-center mb-3">
            <div class="vx-col w-4/12 pr-2 text-left font-semibold">Not</div>
            <div class="vx-col w-8/12">
              <vs-select
                class="w-full"
                v-model="form.NOT"
                :options="notlar"
                autocomplete
              >
                <vs-select-item
                  v-for="(n, i) in notlar"
                  :key="i"
                  :value="n.KOD"
                  :text="n.KOD"
                />
              </vs-select>
            </div>
          </div>

          <!-- Ağırlıklar / Box -->
          <div class="vx-row items-center mb-3">
            <div class="vx-col w-4/12 pr-2 text-left font-semibold">
              BRÜT AGR
            </div>
            <div class="vx-col w-8/12">
              <vs-input
                class="w-full"
                type="number"
                v-model.number="form.BRUTAGR"
              />
            </div>
          </div>
          <div class="vx-row items-center mb-3">
            <div class="vx-col w-4/12 pr-2 text-left font-semibold">
              NET AGR
            </div>
            <div class="vx-col w-8/12">
              <vs-input
                class="w-full"
                type="number"
                v-model.number="form.NETAGR"
              />
            </div>
          </div>
          <div class="vx-row items-center mb-3">
            <div class="vx-col w-4/12 pr-2 text-left font-semibold">BOX NO</div>
            <div class="vx-col w-8/12">
              <vs-input
                class="w-full"
                type="number"
                v-model.number="form.BOXNO"
              />
            </div>
          </div>

          <!-- Etiket Tipi (checkbox görünümlü tek seçim) -->
          <div class="vx-row items-center mb-5 mt-5">
            <div class="vx-col w-4/12 pr-2 text-left font-semibold">
              Etiket Tipi
            </div>
            <div class="vx-col w-8/12">
              <div class="flex gap-4 flex-wrap">
                <vs-checkbox
                  :value="form.ETIKETTIPI === 'BUYUK'"
                  @change="selectEtiketTipi('BUYUK')"
                >
                  Büyük Etiket
                </vs-checkbox>
                <vs-checkbox
                  :value="form.ETIKETTIPI === 'KUCUK'"
                  @change="selectEtiketTipi('KUCUK')"
                >
                  Küçük Etiket
                </vs-checkbox>
                <vs-checkbox
                  :value="form.ETIKETTIPI === 'PALET'"
                  @change="selectEtiketTipi('PALET')"
                >
                  Palet Etiketi
                </vs-checkbox>
              </div>
            </div>
          </div>

          <div class="vx-row" style="margin-top: 50px">
            <div class="vx-col w-4/12"></div>
            <div class="vx-col w-4/12">
              <vs-button class="w-full" @click="etiketAl" color="success">
                ETİKET AL
              </vs-button>
            </div>
            <div class="vx-col w-4/12">
              <vs-button class="w-full" @click="clear" color="danger">
                Temizle
              </vs-button>
            </div>
          </div>
        </div>

        <!-- Sağ Kolon: Görsel/Önizleme -->
        <div class="vx-col w-full lg:w-7/12">
          <div class="rounded-lg bg-white p-4 shadow">
            <div class="text-2xl mb-2 font-semibold">Isometrie 1:2</div>
            <img
              :src="previewUrl"
              alt="parça"
              style="max-width: 100%; height: auto"
            />
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
<script>
function etiketReplace(etiket, satir) {
  // Burada etiket.labelData veya etiketin içindeki template stringi alınacak
  let template = etiket.labelData + ""; // veya istediğin property

  // Aynı şekilde AD bölme
  let urunAd1 = satir.AD ? satir.AD.substring(0, 30) : "";
  let urunAd2 = satir.AD && satir.AD.length > 30 ? satir.AD.substring(30) : "";

  const replaceMap = {
    "@EvrakNo": satir.EVRAKNO != null ? satir.EVRAKNO : "",
    "@TARIH": satir.SEVKTARIHI != null ? satir.SEVKTARIHI : "",
    "@UrunKod": satir.KOD != null ? satir.KOD : "",
    "@UrunAd1": urunAd1,
    "@UrunAd2": urunAd2,
    "@Birim": satir.BR != null ? satir.BR : "",
    "@SeriNo": satir.MKOD != null ? satir.MKOD : "",
    "@LotNo": satir.LOTNUMBER != null ? satir.LOTNUMBER : "",
    "@AsamaKod": satir.ASAMA != null ? satir.ASAMA : "",
    "@Miktar": satir.SF_MIKTAR != null ? satir.SF_MIKTAR : "",
    "@MpsNo": satir.MPSNO != null ? satir.MPSNO : "",
    "@Operator": satir.OPERATOR != null ? satir.OPERATOR : "",
    "@SonrakiOpr": satir.SONRAKI_ASAMA != null ? satir.SONRAKI_ASAMA : "",
    "@RefBarcodeValue": satir.SERINO != null ? satir.SERINO : "",
    "@KaliteOnay": "",
    "@Tarih": satir.SEVKTARIHI != null ? satir.SEVKTARIHI : "",
    "@SevkTarih": satir.SEVKTARIHI != null ? satir.SEVKTARIHI : "",
    "@ParcaAdi": satir.AD != null ? satir.AD : "",
    "@ParcaNo": satir.MKOD != null ? satir.MKOD : "",
    "@Musteri": satir.FIRMA != null ? satir.FIRMA : "",
    "@ParcaKod": satir.MKOD != null ? satir.MKOD : "",
    "@REV": satir.ZGS != null ? satir.ZGS : "",
    "@QMiktar": satir.SF_MIKTAR != null ? satir.SF_MIKTAR : "",
    "@FRMTARIH":
      satir.SEVKTARIHI != null
        ? moment(satir.SEVKTARIHI).format("DDMMYYYY")
        : "", //gunayyıl

    "@IzNo": satir.IZNO != null ? satir.IZNO : "",
    "@NotTarih": (satir.NOT || "") + " " + (satir.SEVKTARIHI || ""),
    "@NETWEIGHT": satir.NETAGR != null ? satir.NETAGR : "",
    "@GROSSWEIGHT": satir.BRUTAGR != null ? satir.BRUTAGR : "",
    "@BOX": satir.BOXNO != null ? satir.BOXNO : "",
    "@PARTNO": satir.MKOD != null ? satir.MKOD : "",
    "@ParcaAd": satir.AD != null ? satir.AD : "",
  };

  let result = template;
  for (const key in replaceMap) {
    result = result.replace(new RegExp(key, "g"), replaceMap[key]);
  }
  return result;
}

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
import DxDateBox from "devextreme-vue/date-box";
import vSelect from "vue-select";
import "vue-select/dist/vue-select.css";
import * as lang from "vuejs-datepicker/src/locale";
import Datepicker from "vuejs-datepicker";
import { Base64 } from "js-base64";
import axios from "axios";
export default {
  components: {
    axios,
    Datepicker,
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
      languages: lang,
      barcode: "",
      previewUrl: "",
      format: "dd/MM/yyyy",
      // TEK MODEL
      form: {
        MKOD: "",
        KOD: "",
        AD: "",
        FIRMA: null,
        SEVKTARIHI: moment(new Date()).format("DD/MM/YYYY"),
        SF_MIKTAR: 1,
        ETIKETSAYISI: 1,
        ZGS: "",
        IZNO: "",
        NOT: "",
        BRUTAGR: 0,
        NETAGR: 0,
        BOXNO: "",
        ETIKETTIPI: "BUYUK",
      },
      firmalar: [],
      notlar: [],
    };
  },
  created() {
    this.firmaListesiGetir();
    this.notListesiGetir();
  },

  methods: {
    selectEtiketTipi(kod) {
      this.form.ETIKETTIPI = kod; // tek seçim
    },

    async etiketAl() {
      if (this.form.ETIKETTIPI == "" || this.form.ETIKETTIPI == null) {
        this.$vs.notify({
          title: "Hata",
          text: "Etiket Seçimi Boş Olamaz..!",
          color: "danger",
          position: "top-center",
        });
        return;
      }
      var satirlar = [];
      satirlar.push(this.form);
      if (this.form.ETIKETTIPI == "BUYUK") {
        if (this.form.FIRMA == "SNOEKS") {
          var etiket = await this.etiketGetir("SnoeksEtiket");
          var etiketler = await this.etiketleriDuzenle(etiket, satirlar);
          await this.etiketYaz(etiketler);
        } else {
          var etiket = await this.etiketGetir("MamulEtiket");
          var etiketler = await this.etiketleriDuzenle(etiket, satirlar);
          await this.etiketYaz(etiketler);
        }
      }
      if (this.form.ETIKETTIPI == "KUCUK") {
        if (this.form.FIRMA == "SNOEKS") {
          var etiket = await this.etiketGetir("SnoeksKucukEtiket");
          var etiketler = await this.etiketleriDuzenle(etiket, satirlar);
          await this.etiketYaz(etiketler);
        } else {
          var etiket = await this.etiketGetir("KucukEtiket");
          var etiketler = await this.etiketleriDuzenle(etiket, satirlar);
          await this.etiketYaz(etiketler);
        }
      }
      if (this.form.ETIKETTIPI == "PALET") {
        if (this.form.FIRMA == "SNOEKS") {
          var etiket = await this.etiketGetir("SnoeksPaletEtiketi");
          var etiketler = await this.etiketleriDuzenle(etiket, satirlar);
          await this.etiketYaz(etiketler);
        } else {
          //
        }
      }
    },

    async listele() {
      if (this.barcode == "" || this.barcode == null) {
        this.$vs.notify({
          title: "Hata",
          text: "Barkod Boş Olamaz..!",
          color: "danger",
          position: "top-center",
        });
        return;
      }
      this.$vs.loading();
      this.kriterler1 = {
        metin1: this.barcode,
        queryKey: "PaketlemeEtkKodKontrol",
      };
      await this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then((response) => {
          this.$vs.loading.close();
          if (response.status == 200) {
            var satirlar = JSON.parse(response.data.data.dataJson);
            if (satirlar.length > 0) {
              this.form.MKOD = this.barcode;
              this.form.AD = satirlar[0].AD;
              this.form.KOD = satirlar[0].STOKCODE;
              this.form.ZGS = satirlar[0].ZGS;
              this.previewUrl = satirlar[0].RESIMYOL;
              this.barcode = "";
            } else {
              this.previewUrl = "";
              this.form = {
                MKOD: "",
                KOD: "",
                AD: "",
                FIRMA: null,
                SEVKTARIHI: moment(new Date()).format("DD/MM/YYYY"),
                SF_MIKTAR: 1,
                ETIKETSAYISI: 1,
                ZGS: "",
                IZNO: "",
                NOT: "",
                BRUTAGR: 0,
                NETAGR: 0,
                BOXNO: "",
                ETIKETTIPI: "",
              };
            }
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
    async clear() {
      this.previewUrl = "";
      this.form = {
        KOD: "",
        AD: "",
        FIRMA: null,
        SEVKTARIHI: moment(new Date()).format("DD/MM/YYYY"),
        SF_MIKTAR: 1,
        ETIKETSAYISI: 1,
        ZGS: "",
        IZNO: "",
        NOT: "",
        BRUTAGR: 0,
        NETAGR: 0,
        BOXNO: "",
        ETIKETTIPI: "",
      };
    },
    async etiketAlEX() {
      if (this.form.ETIKETSAYISI == 0 || this.form.ETIKETSAYISI == null) {
        this.form.ETIKETSAYISI = 1;
      }
      if (this.form.NOT == "" || this.form.NOT == null) {
        this.$vs.notify({
          title: "Hata",
          text: "Not Seçimi Boş Olamaz..!",
          color: "danger",
          position: "top-center",
        });
        return;
      }
      if (this.form.SEVKTARIHI == "" || this.form.SEVKTARIHI == null) {
        this.$vs.notify({
          title: "Hata",
          text: "Tarih Seçimi Boş Olamaz..!",
          color: "danger",
          position: "top-center",
        });
        return;
      }

      if (this.form.FIRMA == "SNOEKS") {
        console.log("SNOEKS");
      } else {
        var etiket = await this.etiketGetir("KucukEtiket");
        var etiketler = await this.etiketDuzenle(etiket);
        await this.etiketYaz(etiketler);
      }
    },
    async etiketleriDuzenle(etiket, satirlar) {
      var sendModel = {
        zplList: [],
        name: etiket.key,
      };

      for (var i = 0; i < satirlar.length; ++i) {
        const baskiSayisi = satirlar[i].ETIKETSAYISI || 1; // BASKI_SAYISI yoksa 1 al

        for (var j = 0; j < baskiSayisi; ++j) {
          const data = {
            zpl: "", // Buraya gönderilecek base64 ZPL verisi yazın
            width: 100,
            height: 70,
          };
          var ticket = etiket;
          if (ticket.etiketBoyut == "100X100") {
            data.width = 100;
            data.height = 100;
          } else if (ticket.etiketBoyut == "100X120") {
            data.width = 100;
            data.height = 120;
          } else if (ticket.etiketBoyut == "100X80") {
            data.width = 100;
            data.height = 80;
          } else if (ticket.etiketBoyut == "100X40") {
            data.width = 100;
            data.height = 40;
          } else if (ticket.etiketBoyut == "A5") {
            data.width = 200;
            data.height = 135;
          }
          const zpl = etiketReplace(ticket, satirlar[i]);
          data.zpl = Base64.encode(zpl);
          sendModel.zplList.push(data);
        }
      }
      return sendModel;
    },
    async etiketDuzenle(etiket) {
      var sendModel = {
        zplList: [],
        name: "KucukEtiket",
      };
      // Burada etiket verisi örüyorum....
      var etiketicerik = {
        MKOD: this.veri.MKOD || "",
        ZGS: this.veri.ZGS || "",
        IZNO: this.veri.IZNO || "",
        NOTTARIH: (this.form.NOT || "") + " " + (this.form.SEVKTARIHI || ""),
      };

      for (var i = 0; i < this.form.ETIKETSAYISI; ++i) {
        const data = {
          zpl: "",
          width: 100,
          height: 40,
        };
        var ticket = etiket;
        if (ticket.etiketBoyut == "100X100") {
          data.width = 100;
          data.height = 100;
        } else if (ticket.etiketBoyut == "100X120") {
          data.width = 100;
          data.height = 120;
        } else if (ticket.etiketBoyut == "100X80") {
          data.width = 100;
          data.height = 80;
        } else if (ticket.etiketBoyut == "100X40") {
          data.width = 100;
          data.height = 40;
        }
        const zpl = etiketReplace(ticket, etiketicerik);
        data.zpl = Base64.encode(zpl);
        sendModel.zplList.push(data);
      }

      return sendModel;
    },
    async etiketGetir(etiket) {
      this.$vs.loading({ type: "square" }); // Loading başlat
      try {
        var etiketResult = await this.$http.get(
          "v1/User/GetLabel?key=" + etiket
        );
        var ticket = etiketResult.data.data;
        if (ticket == null || ticket == undefined) {
          return null;
        }
        return ticket;
      } catch (error) {
        this.$vs.notify({
          title: "Hata",
          text: error.response.data.Message || "Bilinmeyen hata oluştu.",
          color: "red",
          position: "top-center",
        });
        return null;
      } finally {
        this.$vs.loading.close(); // Loading kapat
      }
    },
    async etiketYaz(sendModel) {
      this.$vs.loading({ type: "square" });

      axios
        .post("https://zplconvert.d7ksuper.com/zpl/generate/pdf", sendModel)
        .then((response) => {
          this.$vs.loading.close();

          var url = response && response.data ? response.data.fileUrl : null;
          if (!url) throw new Error("fileUrl dönmedi");

          // Yeni sekme aç, içine iframe koy ve onload'da print et
          var w = window.open("", "_blank", "noopener,noreferrer");
          if (!w) {
            // popup engellendiyse en azından PDF'i aç
            window.open(url, "_blank");
            return;
          }

          w.document.open();
          w.document.write(
            '<!doctype html>\
              <html><head>\
              <meta charset="utf-8" />\
              <title>Yazdır</title>\
              <meta http-equiv="X-UA-Compatible" content="IE=edge" />\
              <meta name="viewport" content="width=device-width, initial-scale=1" />\
              <style>html,body{margin:0;padding:0;height:100%}iframe{border:0;width:100vw;height:100vh}</style>\
              </head><body>\
              <iframe id="p" src="' +
              url +
              '"></iframe>\
              <script>(function(){\
                var f = document.getElementById("p");\
                function doPrint(){\
                  try {\
                    if (f && f.contentWindow) { f.contentWindow.focus(); f.contentWindow.print(); }\
                    else { window.print(); }\
                  } catch(e){ setTimeout(doPrint, 300); return; }\
                }\
                f.addEventListener("load", function(){ setTimeout(doPrint, 400); });\
              })();<\/script>\
              </body></html>'
          );
          w.document.close();
        })
        .catch((error) => {
          this.$vs.loading.close();
          console.error("Error:", error);
          if (this.$vs && this.$vs.notify) {
            var msg = "Hata";
            if (error) {
              if (error.response) {
                if (error.response.data && error.response.data.Message) {
                  msg = String(error.response.data.Message);
                } else if (error.response.data) {
                  msg = String(error.response.data);
                } else if (error.message) {
                  msg = String(error.message);
                }
              } else if (error.message) {
                msg = String(error.message);
              }
            }
            this.$vs.notify({
              color: "danger",
              title: "PDF oluşturulamadı",
              text: msg,
            });
          }
        });
    },
    // async etiketYaz(sendModel) {
    //   this.$vs.loading({ type: "square" }); // Loading başlat
    //   axios
    //     .post("https://zplconvert.d7ksuper.com/zpl/generate/pdf", sendModel)
    //     .then((response) => {
    //       this.$vs.loading.close();

    //       window.open(response.data.fileUrl, "_blank");
    //     })
    //     .catch((error) => {
    //       this.$vs.loading.close();
    //       console.error("Error:", error);
    //       // Hata durumunu işleyin
    //     });

    // },
    async firmaListesiGetir() {
      //Ust2UrtFirmaList
      this.kriterler1 = {
        queryKey: "Ust2UrtFirmaList",
      };
      await this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then((response) => {
          this.$vs.loading.close();
          if (response.status == 200) {
            var satirlar = JSON.parse(response.data.data.dataJson);
            this.firmalar = satirlar;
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
    async notListesiGetir() {
      this.kriterler1 = {
        queryKey: "Ust2KucukEtkNotList",
      };
      await this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then((response) => {
          this.$vs.loading.close();
          if (response.status == 200) {
            var satirlar = JSON.parse(response.data.data.dataJson);
            this.notlar = satirlar;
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
  },
};
</script>
