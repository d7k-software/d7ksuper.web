<template>
  <div class="vx-row mt-3">
    <div class="vx-col w-full">
      <b-tabs>
        <b-tab :title="$t('uts4.tabTitle')">
          <div class="vx-row">
            <div class="vx-col w-full mb-base">
              <vx-card>
                <div class="vx-row">
                  <div class="vx-col w-full md:w-3/12 mb-4">
                    <div class="mps-label">{{ $t("uts4.mps.evrakNo") }}</div>
                    <div class="mps-value">{{ mps.EVRAKNO }}</div>
                  </div>
                  <div class="vx-col w-full md:w-3/12 mb-4">
                    <div class="mps-label">{{ $t("uts4.mps.code") }}</div>
                    <div class="mps-value break-words">{{ mps.KOD }}</div>
                  </div>
                  <div class="vx-col w-full md:w-6/12 mb-4">
                    <div class="mps-label">{{ $t("uts4.mps.name") }}</div>
                    <div class="mps-value break-words">{{ mps.AD }}</div>
                  </div>
                  <div class="vx-col w-full md:w-3/12">
                    <div class="mps-label">{{ $t("uts4.mps.total") }}</div>
                    <div class="mps-metric">{{ mps.TOPLAM }}</div>
                  </div>
                  <div class="vx-col w-full md:w-3/12">
                    <div class="mps-label">
                      {{ $t("uts4.mps.totalProduced") }}
                    </div>
                    <div class="mps-metric">{{ mps.TOPURT }}</div>
                  </div>
                  <div class="vx-col w-full md:w-3/12">
                    <div class="mps-label">{{ $t("uts4.mps.balance") }}</div>
                    <div class="mps-metric">{{ mps.BAKIYE }}</div>
                  </div>
                </div>
              </vx-card>
            </div>
          </div>

          <div class="vx-row">
            <!-- Sol Alan -->
            <div class="vx-col w-full lg:w-7/12 mb-base">
              <vx-card>
                <div class="easy-banner">
                  {{ $t("uts4.messages.singlePalletPerApproval") }}
                </div>

                <div class="vx-row mt-4 align-center">
                  <div class="vx-col w-full md:w-5/12">
                    <div class="easy-label">
                      {{ $t("uts4.labels.boxCount") }}
                    </div>
                    <vs-input
                      v-model="form.kutuSayisi"
                      type="number"
                      class="w-full easy-input"
                    />
                  </div>

                  <div
                    class="vx-col w-full md:w-2/12 d-center mt-5 md:mt-7"
                  ></div>

                  <div class="vx-col w-full md:w-5/12">
                    <div class="easy-label">
                      {{ $t("uts4.labels.boxInnerQuantity") }}
                    </div>
                    <vs-input
                      v-model="form.kutuIciMiktar"
                      type="number"
                      class="w-full easy-input"
                    />
                  </div>
                </div>

                <!-- <div class="vx-row">
                <div class="vx-col w-full lg:w-3/12 mt-5">
                  <vs-button
                    color="primary"
                    class="w-full"
                    @click="adresleriTemizle()"
                  >
                    {{ $t("uts4.buttons.clear") }}
                  </vs-button>
                </div>
                <div class="vx-col w-full lg:w-3/12">
                  <small>{{ $t("uts4.labels.address1") }}</small>

                  <vs-select
                    class="w-full"
                    autocomplete
                    v-model="form.adres1"
                    :options="adresListesi"
                  >
                    <vs-select-item
                      :key="index"
                      :value="item.KOD"
                      :text="item.KOD"
                      v-for="(item, index) in adresListesi"
                    />
                  </vs-select>
                </div>
                <div class="vx-col w-full lg:w-3/12">
                  <small>{{ $t("uts4.labels.address2") }}</small>
                  <vs-select
                    class="w-full"
                    autocomplete
                    v-model="form.adres2"
                    :options="adresListesi2"
                  >
                    <vs-select-item
                      :key="index"
                      :value="item.KOD"
                      :text="item.KOD"
                      v-for="(item, index) in adresListesi2"
                    />
                  </vs-select>
                </div>
                <div class="vx-col w-full lg:w-3/12">
                  <small>{{ $t("uts4.labels.address3") }}</small>
                  <vs-select
                    class="w-full"
                    autocomplete
                    v-model="form.adres3"
                    :options="adresListesi3"
                  >
                    <vs-select-item
                      :key="index"
                      :value="item.KOD"
                      :text="item.KOD"
                      v-for="(item, index) in adresListesi3"
                    />
                  </vs-select>
                </div>
              </div> -->
              </vx-card>
            </div>

            <!-- Sağ Alan -->
            <div class="vx-col w-full lg:w-5/12 mb-base">
              <vx-card :title="$t('uts4.cards.actions')">
                <div class="vx-row">
                  <div class="vx-col w-full mb-3">
                    <vs-button
                      color="success"
                      class="w-full easy-button"
                      @click="onayla()"
                    >
                      {{ $t("uts4.buttons.approve") }}
                    </vs-button>
                  </div>
                </div>
              </vx-card>
              <!-- <div class="vx-row">
                <div class="vx-col w-full">
                  <div class="vx-row">
                    <h5 class="mt-1 ml-4" style="color: red">
                      <b> {{ $t("uts4.labels.errorPrefix") }}</b>
                      {{ form.hataKod }} - {{ form.hataAd }}
                    </h5>
                  </div>
                  <div class="vx-row">
                    <div class="vx-col w-full lg:w-6/12 mt-6">
                      <vs-button
                        color="success"
                        class="w-full"
                        @click="hataTemizle()"
                      >
                        {{ $t("uts4.buttons.errorClear") }}
                      </vs-button>
                    </div>
                    <div class="vx-col w-full lg:w-6/12 mt-6">
                      <vs-button
                        color="danger"
                        class="w-full"
                        @click="hataKodlariGetir()"
                      >
                        {{ $t("uts4.buttons.errorSelect") }}
                      </vs-button>
                    </div>
                  </div>
                </div>
              </div> -->
              <!-- <div class="vx-row">
                <div class="vx-col w-full lg:w-6/12">
                  <small>{{ $t("uts4.labels.customer") }}</small>

                  <vs-select
                    class="w-full"
                    autocomplete
                    v-model="form.musteri"
                    :options="musteriListesi"
                  >
                    <vs-select-item
                      :key="index"
                      :value="item.KOD"
                      :text="item.KOD"
                      v-for="(item, index) in musteriListesi"
                    />
                  </vs-select>
                </div>
                <div
                  class="vx-col w-full lg:w-6/12"
                  v-if="gormeYetkisi == true"
                >
                  <small>{{ $t("uts4.labels.subCode") }}</small>

                  <vs-select
                    class="w-full"
                    autocomplete
                    v-model="seciliAltkod"
                    :options="altkodlar"
                  >
                    <vs-select-item
                      :key="index"
                      :value="item.KOD"
                      :text="item.KOD"
                      v-for="(item, index) in altkodlar"
                    />
                  </vs-select>
                </div>
              </div> -->
            </div>
          </div>

          <!-- Grid -->
          <!-- <div class="vx-row mt-4">
            <div class="vx-col w-full">
              <DxDataGrid
                :data-source="dataSource"
                :show-borders="true"
                :column-auto-width="true"
                :show-row-lines="true"
                height="50vh"
              >
                <DxColumn data-field="KOD" :caption="$t('uts4.grid.code')" />
                <DxColumn data-field="AD" :caption="$t('uts4.grid.name')" />
                <DxColumn data-field="ASAMA" :caption="$t('uts4.grid.stage')" />
                <DxColumn
                  data-field="ADRES"
                  :caption="$t('uts4.grid.address')"
                  cell-template="duzenleList"
                />

                <template #duzenleList="{ data }">
                  <div class="vx-row">
                    <div class="vx-col w-full">
                      {{ data.data.L1 }} {{ data.data.L2 }}
                      {{ data.data.L3 }}
                    </div>
                  </div>
                </template>

                <DxColumn
                  data-field="MIK"
                  :caption="$t('uts4.grid.quantity')"
                />
                <DxColumn
                  width="120px"
                  :caption="$t('uts4.grid.operations')"
                  :allow-editing="false"
                  cell-template="islem"
                  fixedPosition="left"
                />

                <template #islem="{ data }">
                  <div class="vx-row" style="margin: auto">
                    <vx-tooltip :text="$t('uts4.buttons.addressSelect')">
                      <vs-button
                        style="padding: 5px"
                        color="danger"
                        @click="adresSec(data.data)"
                      >
                        {{ $t("uts4.buttons.addressSelect") }}
                      </vs-button>
                    </vx-tooltip>
                  </div>
                </template>
              </DxDataGrid>
            </div>
          </div> -->

          <!-- Butonlar -->
        </b-tab>
      </b-tabs>
    </div>
    <vs-popup
      :title="$t('uts4.popups.groupTypesTitle')"
      :active.sync="turlerPopup"
    >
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
    <vs-popup
      :title="$t('uts4.popups.errorTypesTitle')"
      :active.sync="prodPopup"
    >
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
import { BTabs, BTab } from "bootstrap-vue";
import DxDataGrid, { DxColumn } from "devextreme-vue/data-grid";
import vSelect from "vue-select";
import { Base64 } from "js-base64";
import axios from "axios";
import moment from "moment";
import uts4Messages from "./uretimBildirimi.js";
function etiketReplace(etiket, satir) {
  // Burada etiket.labelData veya etiketin içindeki template stringi alınacak
  let template = etiket.labelData + ""; // veya istediğin property

  var wrapCount = parseInt(etiket.wrapCount) || 30;
  // Aynı şekilde AD bölme
  let urunAd1 = satir.AD ? satir.AD.substring(0, wrapCount) : "";
  let urunAd2 =
    satir.AD && satir.AD.length > wrapCount
      ? satir.AD.substring(wrapCount)
      : "";

  const replaceMap = {
    "@EvrakNo": satir.EVRAKNO != null ? satir.EVRAKNO : "",
    "@PackingType": satir.PACKNO != null ? satir.PACKNO : "",
    "@Location": satir.LOK != null ? satir.LOK : "",
    "@TARIH": satir.TARIH != null ? satir.TARIH : "",
    "@UrunKod": satir.KOD != null ? satir.KOD : "",
    "@UrunAd1": urunAd1,
    "@UrunAd2": urunAd2,
    "@Birim": satir.BR != null ? satir.BR : "",
    "@SeriNo": satir.SERINO != null ? satir.SERINO : "",
    "@LotNo": satir.LOTNUMBER != null ? satir.LOTNUMBER : "",
    "@AsamaKod": satir.ASAMA != null ? satir.ASAMA : "",
    "@Miktar": satir.SF_MIKTAR != null ? satir.SF_MIKTAR : "",
    "@MpsNo": satir.MPSNO != null ? satir.MPSNO : "",
    "@Operator": satir.OPERATOR != null ? satir.OPERATOR : "",
    "@SonrakiOpr": satir.SONRAKI_ASAMA != null ? satir.SONRAKI_ASAMA : "",
    "@RefBarcodeValue": satir.SERINO != null ? satir.SERINO : "",
    "@KaliteOnay": "",
    "@IzNo": satir.MPSNO != null ? satir.MPSNO : "",
    "@Tarih": satir.TARIH != null ? satir.TARIH : "",
    "@SevkTarih": satir.TARIH != null ? satir.TARIH : "",
    "@ParcaAdi": satir.AD != null ? satir.AD : "",
    "@ParcaNo": satir.MKOD != null ? satir.MKOD : "",
    "@Musteri": satir.FIRMA != null ? satir.FIRMA : "",
    "@ParcaKod": satir.MKOD != null ? satir.MKOD : "",
    "@REV": satir.ZGS != null ? satir.ZGS : "",
    "@QMiktar": satir.SF_MIKTAR != null ? satir.SF_MIKTAR : "",
    "@FRMTARIH":
      satir.TARIH != null ? moment(satir.TARIH).format("DDMMYYYY") : "", //gunayyıl
    "@ETKTUR": satir.ETK_TUR != null ? satir.ETK_TUR : "",
  };

  let result = template;
  for (const key in replaceMap) {
    result = result.replace(new RegExp(key, "g"), replaceMap[key]);
  }
  return result;
}
export default {
  props: {
    makine: {
      type: Object,
      required: true,
    },
    mps: {
      type: Object,
      required: true,
    },
  },
  components: {
    BTabs,
    BTab,
    DxDataGrid,
    DxColumn,
    vSelect,
    axios,
    moment,
  },
  data() {
    return {
      form: {
        kutuSayisi: 1,
        kutuIciMiktar: 0,
        retMiktar: 0,
        adres1: null,
        adres2: null,
        adres3: null,
        musteri: null,
        hataKod: "",
        hataAd: "",
      },
      tezgahStatu: false,
      adresListesi: [],
      adresListesi2: [],
      //
      adresListesi3: [],
      musteriListesi: [],
      dataSource: [],
      //
      grupTurleri: [],
      hatalar: [],
      turlerPopup: false,
      prodPopup: false,
      //
      altkodlar: [],
      seciliAltkod: null,
      gormeYetkisi: false,
    };
  },
  created() {
    this.tezgahStatu =
      (this.makine.TEZGAHKOD || "").substring(0, 3) !== "AMB" ? true : false;

    this.gormeYetkisiKontrol();
    this.adresGetir1();
    this.adresGetir2();
    this.adresGetir3();
    this.musteriGetir();
    this.stokList();
    this.altkodlarıGetir();
  },
  mounted() {
    if (this.$i18n && uts4Messages) {
      Object.keys(uts4Messages).forEach((locale) => {
        this.$i18n.mergeLocaleMessage(locale, uts4Messages[locale]);
      });
    }
  },
  methods: {
    async onayla() {
      if (
        (!this.form.kutuIciMiktar || this.form.kutuIciMiktar == 0) &&
        (!this.form.retMiktar || this.form.retMiktar == 0)
      ) {
        this.$vs.notify({
          title: this.$t("uts4.messages.errorTitle"),
          text: this.$t("uts4.messages.missingQuantityText"),
          color: "danger",
          position: "top-center",
          time: 4000,
        });
        return;
      }

      if (
        (this.form.retMiktar > 0 && this.form.hataKod == "") ||
        this.form.hataKod == null
      ) {
        this.$vs.notify({
          title: this.$t("uts4.messages.errorTitle"),
          text: this.$t("uts4.messages.missingErrorCodeText"),
          color: "danger",
          position: "top-center",
          time: 4000,
        });
        return;
      }

      if (
        this.makine &&
        this.makine.TEZGAHKOD &&
        this.makine.TEZGAHKOD.startsWith("AMB")
      ) {
        const musteriSecili = !!this.form.musteri;
        const lokasyonSecili =
          this.form.adres1 || this.form.adres2 || this.form.adres3;

        if (!musteriSecili || !lokasyonSecili) {
          this.$vs.notify({
            title: this.$t("uts4.messages.ambMissingInfoTitle"),
            text: this.$t("uts4.messages.ambMissingInfoText"),
            color: "danger",
            position: "top-center",
            time: 4000,
          });
          return;
        }
      }
      var language = localStorage.getItem("locale");

      this.$vs.dialog({
        type: "confirm",
        color: "success",
        title: this.$t("uts4.messages.confirmTitle"),
        text: this.$t("uts4.messages.confirmText"),
        acceptText: this.$t("uts4.messages.confirmAccept"),
        cancelText: this.$t("uts4.messages.confirmCancel"),
        accept: async () => {
          this.$vs.loading();
          var jsonmodel = {
            TEZGAH: this.makine.TEZGAHKOD,
            MPSNO: this.mps.EVRAKNO,
            KUTUMIK:
              this.form.kutuSayisi === null ||
              this.form.kutuSayisi === "" ||
              this.form.kutuSayisi === undefined
                ? 0
                : this.form.kutuSayisi,
            KUTUICIMIK:
              this.form.kutuIciMiktar === null ||
              this.form.kutuIciMiktar === "" ||
              this.form.kutuIciMiktar === undefined
                ? 0
                : this.form.kutuIciMiktar,
            FIREMIK:
              this.form.retMiktar === null ||
              this.form.retMiktar === undefined ||
              this.form.retMiktar === ""
                ? 0
                : this.form.retMiktar,
            HATAKOD: this.form.hataKod,
            FIRMA: this.form.musteri,
            L1: this.form.adres1,
            L2: this.form.adres2,
            L3: this.form.adres3,
            ALTKOD: this.seciliAltkod,
            LNG: language || "tr",
          };

          var jsonconvert = JSON.stringify(jsonmodel);
          var request = {
            FunctionName: "d7kRun",
            MacroName: "D7KSUP0071",
            JsonParams: jsonconvert,
            MacroKey: "Uts2UretimYap",
          };
          await this.$http
            .post("Com/RunMacroWithAuth", request)
            .then(async (response0) => {
              this.$vs.loading.close();
              var response = JSON.parse(response0.data.data);
              if (response.result == true) {
                this.form = {
                  kutuSayisi: 1,
                  kutuIciMiktar: 0,
                  retMiktar: 0,
                  adres1: null,
                  adres2: null,
                  adres3: null,
                  musteri: null,
                  hataKod: "",
                  hataAd: "",
                };
                this.seciliAltkod = null;
                this.$vs.notify({
                  title: this.$t("uts4.messages.successTitle"),
                  text: this.$t("uts4.messages.productionSuccessText"),
                  color: "success",
                  position: "top-center",
                });

                if (response.data != "" || response.data != null) {
                  var evraklar = await this.evrakEtiketBilgileri(response.data);
                  if (evraklar.length > 0) {
                    var etiket = await this.etiketGetir(evraklar[0].FORM_KODU);
                    var etiketler = await this.etiketleriDuzenle(
                      etiket,
                      evraklar
                    );
                    await this.etiketYaz(etiketler);
                    this.$emit("some-event");
                  } else {
                    this.$vs.notify({
                      title: this.$t("uts4.messages.successTitle"),
                      text: this.$t("uts4.messages.noDocumentToPrintText"),
                      color: "success",
                      position: "top-center",
                    });
                    this.$emit("some-event");
                  }
                } else {
                  this.$vs.notify({
                    title: this.$t("uts4.messages.successTitle"),
                    text: this.$t("uts4.messages.noDocumentToPrintText"),
                    color: "success",
                    position: "top-center",
                  });
                  this.$emit("some-event");
                }
              } else {
                this.$vs.loading.close();
                this.$vs.dialog({
                  title: this.$t("uts4.messages.errorTitle"),
                  text:
                    this.$t("uts4.messages.operationErrorDialogText") +
                    " " +
                    response.message,
                  color: "danger",
                  acceptText: "Tamam",
                  time: 6000,
                });
                return;
              }
            })
            .catch((response) => {
              this.$vs.loading.close();
              this.$vs.notify({
                title: this.$t("uts4.messages.errorTitle"),
                text:
                  this.$t("uts4.messages.operationErrorNotifyText") +
                  " " +
                  response.message,
                color: "danger",
                position: "top-center",
              });
            });
        },
      });
    },
    // Etiket Aralığı
    async evrakEtiketBilgileri(docno) {
      if (!docno) return [];
      var docs = docno.split("_");
      var evraklar = [];
      this.$vs.loading({ type: "square" }); // Loading başlat
      try {
        for (var i = 0; i < docs.length; i++) {
          this.kriterler1 = {
            metin1: "STOK20",
            metin2: docs[i],
            queryKey: "Uts4EtiketUret",
          };
          const response = await this.$http.post(
            "v1/Dynamic/GetQueryReplaceData",
            this.kriterler1
          );
          if (response.status === 200) {
            var satirlar = JSON.parse(response.data.data.dataJson);
            satirlar.forEach((element) => {
              evraklar.push(element);
            });
          }
        }
      } catch (error) {
        this.$vs.notify({
          title: this.$t("uts4.messages.errorTitle"),
          text:
            (error.response &&
              error.response.data &&
              error.response.data.Message) ||
            this.$t("uts4.messages.unknownErrorText"),
          color: "red",
          position: "top-center",
        });
      } finally {
        this.$vs.loading.close(); // Loading sonunda kapat
      }
      return evraklar;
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
          title: this.$t("uts4.messages.errorTitle"),
          text:
            (error.response &&
              error.response.data &&
              error.response.data.Message) ||
            this.$t("uts4.messages.unknownErrorOccurredText"),
          color: "red",
          position: "top-center",
        });
        return null;
      } finally {
        this.$vs.loading.close(); // Loading kapat
      }
    },
    async etiketleriDuzenle(etiket, satirlar) {
      var sendModel = {
        zplList: [],
        name: satirlar[0].FORM_KODU || "MalzemeTanitimStandart",
      };

      for (var i = 0; i < satirlar.length; ++i) {
        const baskiSayisi = satirlar[i].BASKI_SAYISI || 1; // BASKI_SAYISI yoksa 1 al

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
          } else if (ticket.etiketBoyut == "65X40") {
            data.width = 65;
            data.height = 40;
          } else if (ticket.etiketBoyut == "170X100") {
            data.width = 170;
            data.height = 100;
          }

          const zpl = etiketReplace(ticket, satirlar[i]);
          data.zpl = Base64.encode(zpl);
          sendModel.zplList.push(data);
        }
      }

      return sendModel;
    },
    async etiketYaz(sendModel) {
      var sendList = [];
      var width = 0;
      var height = 0;

      for (var i = 0; i < sendModel.zplList.length; i++) {
        sendList.push(sendModel.zplList[i]);
        width = sendModel.zplList[i].width;
        height = sendModel.zplList[i].height;
      }
      // bu kısım da etiket boyutları listedeki ilk etiketten alınıyor...

      var htmlticket = "";
      this.$vs.loading({ type: "square" }); // Loading başlat
      await axios
        .post("https://zplconvert.d7ksuper.com/zpl/generate/pnglist", sendList)
        .then((response) => {
          var satirlar = response.data.fileUrls; // string array
          var topluHtml = [];

          for (var i = 0; i < satirlar.length; i++) {
            htmlticket =
              "<html><head><title>Etiket</title></head><body class='document'><div class='page' style='z-index:5'><div class='subpage'><img style='width:" +
              width +
              "mm;height:" +
              height +
              "mm' src='@TICKET'></div></div></body><style>body{margin:0;padding:0;background-color:#fafafa;font:12pt Tahoma}.page{width:" +
              width +
              "mm;min-height:" +
              height +
              "mm;padding:0mm;margin:0mm auto;border-radius:5px;background:#fff;box-shadow:0 0 0 rgba(0,0,0,.1)}.subpage{height:" +
              height +
              "mm;outline:1mm #fff solid}@media print{body,html{width:" +
              width +
              "mm;height:" +
              height +
              "mm}}</style></html>";

            htmlticket = htmlticket.replaceAll("@TICKET", satirlar[i]);
            topluHtml.push(htmlticket);
          }
          this.$vs.loading.close();
          if (satirlar.length == topluHtml.length) {
            var disp_setting =
              "toolbar=no,location=no,directories=no,menubar=no,scrollbars=no,width=1300,height=1000";
            const myWindow = window.open("", "_blank", disp_setting);
            const htmlContent = `${topluHtml.join("")}`;

            myWindow.document.open();
            myWindow.document.write(htmlContent);
            myWindow.focus();
            setTimeout(function () {
              myWindow.print();
              myWindow.close();
            }, 2000);
          }
        })
        .catch((error) => {
          this.$vs.loading.close();
          this.$vs.notify({
            title: this.$t("uts4.messages.errorTitle"),
            text: error.response && error.response.data,
            color: "danger",
            position: "top-center",
          });
        });
    },

    // Etiket Aralığı Uts2AltKodSec
    async altkodlarıGetir() {
      this.kriterler1 = {
        queryKey: "Uts2AltKodSec",
      };
      this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then((res) => {
          this.altkodlar = JSON.parse(res.data.data.dataJson);
        });
    },
    async musteriGetir() {
      this.kriterler1 = {
        queryKey: "Ust2UrtFirmaList",
      };
      this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then((res) => {
          this.musteriListesi = JSON.parse(res.data.data.dataJson);
        });
    },
    async adresGetir3() {
      this.kriterler1 = {
        queryKey: "Ust2UrtLok3List",
      };
      this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then((res) => {
          this.adresListesi3 = JSON.parse(res.data.data.dataJson);
        });
    },
    async adresGetir2() {
      this.kriterler1 = {
        queryKey: "Ust2UrtLok2List",
      };
      this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then((res) => {
          this.adresListesi2 = JSON.parse(res.data.data.dataJson);
        });
    },
    async adresGetir1() {
      this.kriterler1 = {
        queryKey: "Ust2UrtLok1List",
      };
      this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then((res) => {
          this.adresListesi = JSON.parse(res.data.data.dataJson);
        });
    },
    async stokList() {
      this.kriterler1 = {
        metin1: this.makine.TEZGAHKOD,
        metin2: this.mps.EVRAKNO,
        queryKey: "Uts2UrtYapStokList",
      };
      this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then((res) => {
          this.dataSource = JSON.parse(res.data.data.dataJson);
        });
    },
    async hataSec(row) {
      this.form.hataKod = row.KOD;
      this.form.hataAd = row.AD;
      this.prodPopup = false;
    },
    async hataTemizle() {
      this.form.hataAd = "";
      this.form.hataKod = "";
    },
    async hataKoduAc(satir) {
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
    async adresleriTemizle() {
      this.form.adres1 = null;
      this.form.adres2 = null;
      this.form.adres3 = null;
      this.form.musteri = null;
    },
    async adresSec(satir) {
      this.form.adres1 = satir.L1;
      this.form.adres2 = satir.L2;
      this.form.adres3 = satir.L3;
    },
    async cikis() {
      this.$emit("some-event");
    },
    async gormeYetkisiKontrol() {
      var userData = JSON.parse(localStorage.getItem("UserData"));
      var customerIdCode = userData.companies[0].customerId;
      this.$http
        .get("v1/User/GetComponentSettings?Id=" + customerIdCode)
        .then((cevapYetkisi) => {
          var yetkiKontrol = cevapYetkisi.data.data;
          yetkiKontrol.forEach((or) => {
            if (or.key == "ALTKODALANIGOR") {
              if (or.value == "EVET") {
                this.gormeYetkisi = true;
              }
            }
          });
        });
      return;
    },
  },
};
</script>

<style scoped>
.mps-label {
  font-size: 16px;
  font-weight: 800;
  letter-spacing: 0.2px;
  opacity: 0.9;
  margin-bottom: 4px;
}

.mps-value {
  font-size: 20px;
  font-weight: 800;
  line-height: 1.25;
}

.mps-metric {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-height: 42px;
  padding: 6px 12px;
  border-radius: 12px;
  font-size: 20px;
  font-weight: 800;
  background: rgba(115, 103, 240, 0.12);
  color: #7367f0;
}

.easy-label {
  font-size: 16px;
  font-weight: 600;
  margin-bottom: 6px;
}

.easy-banner {
  width: 100%;
  padding: 12px 14px;
  border-radius: 12px;
  font-size: 16px;
  font-weight: 700;
  line-height: 1.25;
  background: rgba(234, 84, 85, 0.12);
  color: #ea5455;
  border: 1px solid rgba(234, 84, 85, 0.25);
}

.easy-multiply {
  width: 54px;
  height: 54px;
  border-radius: 14px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 28px;
  font-weight: 900;
  background: rgba(0, 0, 0, 0.06);
}

/* Vuesax input wrapper varies by version; target inner input broadly */
.easy-input input {
  font-size: 18px !important;
  min-height: 46px !important;
  padding: 10px 12px !important;
}

.easy-button {
  font-size: 18px !important;
  font-weight: 800 !important;
  padding: 12px 14px !important;
}
</style>
