<template>
  <li :class="{ activeChild: tab.active }" class="vs-tabs--li" ref="satirim">
    <a href="javascript:void(0)" :class="{ disabled: !tab.checked }">
      <div
        class="wizard-icon-circle md"
        role="tab"
        :tabindex="tab.checked ? 0 : ''"
        :id="`step-${tab.tabId}`"
        :aria-controls="tab.tabId"
        :aria-disabled="tab.active"
        :aria-selected="tab.active"
        :class="{
          checked: tab.checked,
          square_shape: isStepSquare,
          tab_shape: isTabShape,
        }"
        :style="[
          tab.checked ? stepCheckedStyle : {},
          tab.validationError ? errorStyle : {},
        ]"
      >
        <transition :name="transition" mode="out-in">
          <div
            v-if="tab.active"
            id="ttt"
            class="wizard-icon-container"
            :class="{ square_shape: isStepSquare, tab_shape: isTabShape }"
            :style="[
              tab.active ? iconActiveStyle : {},
              tab.validationError ? errorStyle : {},
            ]"
          >
            <slot
              name="active-step"
              style="background-color: transparent !important"
            >
              <slot name="title">
                <span :style="aktifSitil">{{ tab.title }}</span>
                <vs-dropdown
                  vs-trigger-click
                  v-if="$platformSettings('COMPONENTTAB')"
                >
                  <vs-icon
                    icon-pack="feather"
                    icon="icon-align-justify"
                    color="primary"
                    size="25px"
                    style="margin-right: 10px"
                  ></vs-icon>

                  <vs-dropdown-menu style="width: 220px">
                    <vs-dropdown-item @click="dokumanYukle(tab.icon)">
                      {{ $t("ozelTab.menu.documents") }}
                    </vs-dropdown-item>
                    <vs-dropdown-item @click="EvrakGoruntule('')">
                      {{ $t("ozelTab.menu.viewPreviousDocuments") }}
                    </vs-dropdown-item>
                    <vs-divider style="margin: 0; padding: 0" />
                    <vs-dropdown-item @click="EvrakYazdir(tab.icon)">
                      {{ $t("ozelTab.menu.formsAndCommands") }}
                    </vs-dropdown-item>
                    <vs-divider style="margin: 0; padding: 0" />

                    <vs-dropdown-item @click="pdfYazdir(tab)">
                      {{ $t("ozelTab.menu.printPdf") }}
                    </vs-dropdown-item>

                    <vs-divider style="margin: 0; padding: 0" />

                    <vs-dropdown-item @click="GridAyarlariniTemizle(tab.icon)">
                      {{ $t("ozelTab.menu.clearGridSettings") }}
                    </vs-dropdown-item>

                    <vs-dropdown-item
                      @click="DinamikTabloDuzenle(tab.icon)"
                      v-if="oturumSahibi.isDemo == true"
                    >
                      {{ $t("ozelTab.menu.editTableSettings") }}
                    </vs-dropdown-item>
                  </vs-dropdown-menu>
                </vs-dropdown>

                <etiket-secme-popup
                  class="holamundo"
                  :title="$t('ozelTab.popups.printerForms')"
                  :compKey="tab.icon"
                  :veriler="etiketler"
                  :active.sync="aktifPopupAc"
                />

                <onceki-evrak-popup
                  class="holamundo"
                  :title="$t('ozelTab.popups.viewPreviousDocuments')"
                  :compKey="tab.icon"
                  :veriler="evraklar"
                  :active.sync="oncekiEvrakPopup"
                />

                <stok-kodu-detay
                  class="holamundo"
                  title="Stok Detay"
                  :compKey="tab.icon"
                  :active.sync="stokKoduDetayPopup"
                />

                <depo-mevcutlari-detayli
                  class="holamundo"
                  title="Detaylı Depo Mevcutları"
                  :compKey="tab.icon"
                  :active.sync="depoMevcutlariPopup"
                />
                <stok-hareketleri-detayli
                  class="holamundo"
                  title="Stok Hareketleri Raporu"
                  :compKey="tab.icon"
                  :active.sync="stokHareketleriPopup"
                />
                <alis-hareketleri-detay
                  class="holamundo"
                  title="Alış Hareketleri Raporu"
                  :compKey="tab.icon"
                  :active.sync="alisHareketleriPopup"
                />
                <satis-hareketleri-detay
                  class="holamundo"
                  title="Satış Hareketleri Raporu"
                  :compKey="tab.icon"
                  :active.sync="satisHareketleriPopup"
                />

                <stok-karti-duzenle-popup
                  class="holamundo"
                  title="Stok Detay"
                  :compKey="tab.icon"
                  :active.sync="stokKartiDuzenlePopup"
                />
                <ihtiyac-planlama
                  class="holamundo"
                  title="İhtiyaç Analizi"
                  :compKey="tab.icon"
                  :active.sync="ihtiyacAnaliziPopup"
                />
                <!-- TODO -->
              </slot>
            </slot>
            <span :style="stylex" class="line-vs-tabs" />
          </div>

          <slot v-if="!tab.active">
            <span
              v-if="!tab.active"
              style="
                color: #626262;
                font-size: 1rem;
                font-weight: 500;
                margin: auto;
              "
              >{{ tab.title }}</span
            >
          </slot>
        </transition>
        <vs-popup
          class="fullscreen"
          :title="$t('ozelTab.popups.documentLines')"
          :active.sync="detayPopup"
        >
          <div class="vx-row" style="margin-top: 20px">
            <div class="vx-col w-full lg:w-3/12">
              <vs-button @click="TumTabloAyarlariniSil()" color="danger">{{
                $t("ozelTab.buttons.resetAllCustomerSettings")
              }}</vs-button>
            </div>
            <div class="vx-col w-full lg:w-7/12"></div>
            <div class="vx-col w-full lg:w-2/12">
              <vs-button @click="DinamikTabloKaydet()">{{
                $t("ozelTab.buttons.save")
              }}</vs-button>
            </div>
          </div>
          <div class="vx-row">
            <div class="vx-col w-full lg:w-6/12">
              <AceEditor
                style="margin-left: 10px; margin-top: 1%; font-size: 15px"
                v-model="userSettingText"
                height="600px"
                width="98%"
                lang="html"
                :theme="themeSelect"
                :options="{
                  tabSize: 4,
                  showPrintMargin: false,
                  wrap: true,
                }"
              />
            </div>
            <div class="vx-col w-full lg:w-6/12">
              <vue-json-pretty
                v-model="userSettingJson"
                :deep="4"
                :show-double-quotes="true"
                :show-line="true"
                :show-line-number="true"
                :editable="true"
                editable-trigger="click"
              />
            </div>
          </div>
        </vs-popup>
        <vs-popup
          fullscreen
          :title="$t('ozelTab.popups.documentFiles')"
          style="background-color: #626262"
          :active.sync="documentPopup"
        >
          <div class="vx-row">
            <div class="vx-col w-full">
              <evrak-document
                :evrakNo="documentEvrak"
                :componentName="documentComponent"
                v-if="
                  documentEvrak != '' &&
                  documentComponent != '' &&
                  documentPopup == true
                "
              />
            </div>
          </div>
        </vs-popup>
      </div>
    </a>
    <grup-kodlari-duzenle
      class="holamundo"
      title="Grup Kodları Düzenle"
      :active.sync="grupKodlariDuzenle"
    />
  </li>
</template>
<script>
import etiket from "../components/etiket";
import EtiketSecmePopup from "../views/etiketSecmePopup.vue";
import StokKoduDetay from "../views/ui-elements/StokKoduDetay.vue";
import AlisHareketleriDetay from "../views/ui-elements/AlisHareketleriDetay.vue";
import SatisHareketleriDetay from "../views/ui-elements/SatisHareketleriDetay.vue";
import DepoMevcutlariDetayli from "../views/ui-elements/DepoMevcutlariDetayli.vue";
import StokHareketleriDetayli from "../views/ui-elements/StokHareketleriDetayli.vue";
import StokKartiDuzenlePopup from "../views/ui-elements/StokKartiDuzenlePopup.vue";
import IhtiyacPlanlama from "../views/ui-elements/IhtiyacPlanlama.vue";
import OncekiEvrakPopup from "../views/oncekiEvrakGoruntule.vue";
import services from "../adminServices";
import notify from "devextreme/ui/notify";
import etiketServisi from "../etiketServisi";
import GrupKodlariDuzenle from "./cusomview/customSelect/DinamikGrupKodlariDuzenle.vue";
import VueJsonPretty from "vue-json-pretty";
import "vue-json-pretty/lib/styles.css";
import AceEditor from "vue2-ace-editor";
import "brace/theme/xcode";
import "brace/theme/monokai";
import "brace/mode/html";
import EvrakDocument from "./cusomview/pageComponent/EvrakDocument.vue";
import { exportActiveTabToPdf } from "../utils/dynamicPagePdfExport";
import ozelTabMessages from "@/views/Languages/OzelTab.js";
// Bu satırı ekleyin
var emitter = require("tiny-emitter/instance");
export default {
  name: "wizard-step",
  components: {
    EvrakDocument,
    EtiketSecmePopup,
    StokKoduDetay,
    AlisHareketleriDetay,
    SatisHareketleriDetay,
    OncekiEvrakPopup,
    VueJsonPretty,
    AceEditor,
    DepoMevcutlariDetayli,
    StokHareketleriDetayli,
    GrupKodlariDuzenle,
    StokKartiDuzenlePopup,
    IhtiyacPlanlama,
  },
  props: {
    tab: {
      type: Object,
      default: () => {},
    },
    transition: {
      type: String,
      default: "",
    },
    index: {
      type: Number,
      default: 0,
    },
  },
  data: () => ({
    widthx: "",
    stylexText: "",
    etiketler: [],
    evraklar: [],
    aktifPopupAc: false,
    oncekiEvrakPopup: false,
    stokKoduDetayPopup: false,
    depoMevcutlariPopup: false,
    stokHareketleriPopup: false,
    grupKodlariDuzenle: false,
    stokKartiDuzenlePopup: false,
    alisHareketleriPopup: false,
    satisHareketleriPopup: false,
    ihtiyacAnaliziPopup: false,
    userSettingJson: "",
    userSettingText: "",
    detayPopup: false,
    sendComponentKey: "",
    themeSelect: "monokai",
    oturumSahibi: "",
    dinamicModel: "",
    documentPopup: false,
    documentEvrak: "",
    documentComponent: "",
  }),

  created() {
    if (this.$i18n && ozelTabMessages) {
      Object.keys(ozelTabMessages).forEach((locale) => {
        this.$i18n.mergeLocaleMessage(locale, ozelTabMessages[locale]);
      });
    }

    var self = this;
    emitter.on("EvrakGoruntuleAc", function (data) {
      self.EvrakGoruntuleKontrollu(data);
    });

    emitter.on("EvrakYazdirAc", function (componentKey) {
      self.EvrakYazdir(componentKey);
    });

    emitter.on("StokDetayAc", function (data) {
      self.stokKoduDetayPopup = data;
    });
    emitter.on("DepoMevcutlariDetayli", function (data) {
      self.depoMevcutlariPopup = data;
    });
    emitter.on("StokHareketDetayı", function (data) {
      self.stokHareketleriPopup = data;
    });
    emitter.on("GrupKodlariDuzenle", function (data) {
      self.grupKodlariDuzenle = data;
    });

    emitter.on("StokKartiAc", function (data) {
      self.stokKartiDuzenlePopup = data;
    });
    emitter.on("AlisHareketleriDetayAc", function (data) {
      self.alisHareketleriPopup = data;
    });
    emitter.on("SatisHareketleriDetayAc", function (data) {
      self.satisHareketleriPopup = data;
    });
    emitter.on("EvrakDocumentNo", function (evrakNo) {
      self.documentEvrak = evrakNo;
    });
    emitter.on("IhtiyacAnaliziAc", function (data) {
      self.ihtiyacAnaliziPopup = data;
    });

    var uData = JSON.parse(localStorage.getItem("UserData"));
    this.oturumSahibi = uData;
  },
  watch: {
    userSettingText(newVal) {
      // model1Value değiştiğinde model2Value'yi güncelle
      this.userSettingJson = JSON.parse(newVal);
    },
    userSettingJson(newVal) {
      // model2Value değiştiğinde model1Value'yi güncelle
      this.userSettingText = JSON.stringify(newVal);
    },
  },

  methods: {
    async dokumanYukle(component) {
      // Bu yöntemi eklemek istediğin zaman önce alttaki console.log kısmını aç sonra component adını alttaki listeye ekle ardından
      // o componentin sayfasına git ve EvrakYukle metodunun sonuna alttaki emitter ile başlayan kısmı yapıştır ve oradaki evrakno yu yaz.
      // Birde o sayfadaki Evrak temizle methoduna git ve temizleme kısmına da ekle... IcSatinAlmaTalebi sayfasında aratıp örnek görebilirsin... Sayfada emitter yoksa örnek sayfadan bakabilirsin. import kısmına

      // console.log("component", component);
      //  emitter.emit("EvrakDocumentNo", this.STOK46E.EVRAKNO);
      if (!this.documentEvrak) {
        this.$vs.notify({
          title: this.$t("ozelTab.titles.warning"),
          text: this.$t("ozelTab.messages.documentRequired"),
          color: "warning",
          position: "top-center",
        });
        return;
      }

      const componentList = [
        "IcSatinAlmaTalebi",
        "SatinalmaSiparisi",
        "SatinalmaTeklif",
        "SatinalmaIrsaliyesi",
        "ProjeTanimlari",
      ]; // hangi component'ler açılsın?
      if (!componentList.includes(component)) {
        this.$vs.notify({
          title: this.$t("ozelTab.titles.warning"),
          text: this.$t("ozelTab.messages.documentPermissionMissing"),
          color: "warning",
          position: "top-center",
        });
        return;
      }
      this.documentComponent = component;
      this.documentPopup = true;
    },
    async DinamikTabloDuzenle(componentKey) {
      this.userSettingJson = "";
      this.sendComponentKey = "";

      this.$http
        .get(
          "v1/UserSetting/GetSettingByComponentKey?componentKey=" + componentKey
        )
        .then((response) => {
          if (response.status == 200) {
            this.detayPopup = true;
            this.userSettingText = response.data.data.settingText;
            this.userSettingJson = JSON.parse(response.data.data.settingText);
            this.sendComponentKey = componentKey;
          }
        })
        .catch((error) => {
          this.$vs.loading.close();
          this.$vs.notify({
            title: this.$t("ozelTab.titles.error"),
            text: error.response.data,
            color: "danger",
            position: "top-center",
          });
        });

      // await this.procData(response);
    },
    async TumTabloAyarlariniSil() {
      this.$vs.dialog({
        type: "confirm",
        color: "danger",
        title: this.$t("ozelTab.titles.deleteSettings"),
        text: this.$t("ozelTab.messages.confirmDeleteAllGridSettings"),
        acceptText: this.$t("ozelTab.buttons.delete"),
        cancelText: this.$t("ozelTab.buttons.cancel"),
        accept: async () => {
          const uData = JSON.parse(localStorage.getItem("UserData"));

          await services.get(
            `Component/AllUserSettingsRemove?componentKey=${this.sendComponentKey}&customerId=` +
              uData.companies[0].customerId,
            this
          );

          this.$vs.notify({
            title: this.$t("ozelTab.titles.success"),
            text: this.$t("ozelTab.messages.allUserGridSettingsCleared"),
            color: "success",
            position: "top-center",
          });
        },
      });
    },

    async DinamikTabloKaydet() {
      const uData = JSON.parse(localStorage.getItem("UserData"));
      //JSON.stringify(this.userSettingJson)
      var request = {
        userId: uData.id,
        componentKey: this.sendComponentKey,
        settingText: JSON.stringify(this.userSettingJson),
      };
      var response = await this.$http.post(
        "v1/UserSetting/AddSettingByComponent",
        request
      );
      this.detayPopup = false;
    },
    //

    async EvrakYazdir(componentKey) {
      await this.$http
        .get("v1/User/GetLabelByKomps?kompKey=" + componentKey)
        .then(async (response) => {
          this.$vs.loading.close();
          if (response.status == 200) {
            this.$vs.notify({
              title: this.$t("ozelTab.titles.success"),
              text: this.$t("ozelTab.messages.operationSuccess"),
              color: "success",
              position: "top-center",
            });

            var satirlar = response.data.data;
            this.etiketler = satirlar;
            this.kriterler1 = {
              metin1: componentKey,
              queryKey: "ComponentKeydenFormlariGetir",
            };

            await this.$http
              .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
              .then(async (response) => {
                if (response.status == 200) {
                  this.$vs.notify({
                    color: "success",
                    title: this.$t("ozelTab.titles.success"),
                    text: this.$t("ozelTab.messages.operationSuccessShort"),
                  });

                  var rows = JSON.parse(response.data.data.dataJson);
                  for (var i = 0; i < rows.length; i++) {
                    this.etiketler.push(rows[i]);
                  }
                  this.aktifPopupAc = true;
                }
              })
              .catch((error) => {
                this.$vs.loading.close();
                this.$vs.notify({
                  title: this.$t("ozelTab.titles.error"),
                  text: error.response.data.Message,
                  color: "red",
                  position: "top-center",
                });
              });
          }
        })
        .catch((error) => {
          this.$vs.loading.close();
          this.$vs.notify({
            title: this.$t("ozelTab.titles.error"),
            text: error.response.data.Message,
            color: "red",
            position: "top-center",
          });
        });
    },

    // bu droppdown kısmı kullanımı icin
    async EvrakGoruntule(data) {
      var dataModel = etiketServisi.bilgiGetir();
      if (dataModel.evrakSorgu == undefined) {
        notify(this.$t("ozelTab.messages.selectDocumentFirst"), "Error", 2000);
        return;
      }
      if (dataModel.kriter1 == "") {
        var evrakBilgileri = await this.sorguGetir(dataModel.evrakSorgu);
      } else {
        var evrakBilgileri = await this.kriterlisorguGetir(
          dataModel.evrakSorgu,
          dataModel.kriter1
        );
      }

      for (var i = 0; i < evrakBilgileri.length; i++) {
        evrakBilgileri[i].satirSorgu = dataModel.satirSorgu;
        evrakBilgileri[i].evrakEtiket = dataModel.evrakEtiket;
        evrakBilgileri[i].satirEtiket = dataModel.satirEtiket;
      }
      this.evraklar = evrakBilgileri;

      if (this.evraklar.length > 0) {
        this.oncekiEvrakPopup = true;
      } else {
        notify(this.$t("ozelTab.messages.selectDocumentFirst"), "Error", 2000);
        return;
      }
    },
    // Parametre ile emitter tetiklemesi icin
    async EvrakGoruntuleKontrollu(data) {
      var dataModel = etiketServisi.bilgiGetir();
      if (dataModel.evrakSorgu == undefined) {
        notify(this.$t("ozelTab.messages.selectDocumentFirst"), "Error", 2000);
        return;
      }
      if (dataModel.kriter1 == "") {
        var evrakBilgileri = await this.sorguGetir(dataModel.evrakSorgu);
      } else {
        var evrakBilgileri = await this.kriterlisorguGetir(
          dataModel.evrakSorgu,
          dataModel.kriter1
        );
        for (var i = 0; i < evrakBilgileri.length; i++) {
          evrakBilgileri[i].satirSorgu = dataModel.satirSorgu;
          evrakBilgileri[i].evrakEtiket = dataModel.evrakEtiket;
          evrakBilgileri[i].satirEtiket = dataModel.satirEtiket;
          if (
            evrakBilgileri[i].Etiket != undefined &&
            evrakBilgileri[i].Etiket != ""
          ) {
            evrakBilgileri[i].satirEtiket = evrakBilgileri[i].Etiket;
          }
        }
        this.evraklar = evrakBilgileri;
        this.oncekiEvrakPopup = true;
        //console.log("EVRAKLAR");
        //console.log(this.evraklar);
        return;
      }

      for (var i = 0; i < evrakBilgileri.length; i++) {
        evrakBilgileri[i].satirSorgu = dataModel.satirSorgu;
        evrakBilgileri[i].evrakEtiket = dataModel.evrakEtiket;
        evrakBilgileri[i].satirEtiket = dataModel.satirEtiket;
      }
      this.evraklar = evrakBilgileri.filter((s) => s.DocNo == data);

      // Bu kısımda Otomatik yazdırma mı manuel mi kontrol ediyorum
      // Pasif ise popup açıp bırakıyorum
      // aktif ise devam edicem emitter ile model tetiklemeye

      if (dataModel.kontrol == "aktif") {
        if (this.evraklar.length > 0) {
          this.oncekiEvrakPopup = true;

          emitter.emit("AutoEvrakYazdir", this.evraklar[0]);
        } else {
          //Not: Son 50 evraka bakılıyor
          notify(
            this.$t("ozelTab.messages.documentNotFoundInQuery"),
            "Error",
            2000
          );
          return;
        }
      } else if (dataModel.kontrol == "pasif") {
        if (this.evraklar.length > 0) {
          this.oncekiEvrakPopup = true;
        } else {
          notify(this.$t("ozelTab.messages.selectDocumentFirst"), "Error", 2000);
          return;
        }
      }
    },
    async GridAyarlariniTemizle(componentKey) {
      this.$vs.loading();
      const uData = JSON.parse(localStorage.getItem("UserData"));
      await services.get(
        `Component/UserSettingsRemove?componentKey=${componentKey}&id=${uData.id}`,
        this
      );
      this.$vs.loading.close();
      notify(this.$t("ozelTab.messages.gridSettingsCleared"), "success", 1500);
    },
    async pdfYazdir(tab) {
      if (!tab || !tab.active) return;

      this.$vs.loading({ text: this.$t("ozelTab.messages.pdfCreating") });
      try {
        const safeTitle = (tab.title || tab.icon || "sayfa").trim();
        await exportActiveTabToPdf(this.$refs.satirim, {
          title: safeTitle,
          fileName: `${safeTitle}.pdf`,
        });
        this.$vs.notify({
          title: this.$t("ozelTab.titles.success"),
          text: this.$t("ozelTab.messages.pdfCreated"),
          color: "success",
          position: "top-center",
        });
      } catch (error) {
        this.$vs.notify({
          title: this.$t("ozelTab.titles.warning"),
          text: error.message || this.$t("ozelTab.messages.pdfCreateFailed"),
          color: "warning",
          position: "top-center",
        });
      } finally {
        this.$vs.loading.close();
      }
    },
    async kriterlisorguGetir(sorguAnahtari, kriter1) {
      this.kriterler1 = {
        metin1: kriter1,
        queryKey: sorguAnahtari,
      };
      var response = await this.$http.post(
        "v1/Dynamic/GetQueryReplaceData",
        this.kriterler1
      );
      var sorguSonucu = JSON.parse(response.data.data.dataJson);
      return sorguSonucu;
    },
    async sorguGetir(sorguAnahtari) {
      this.kriterler1 = {
        queryKey: sorguAnahtari,
      };
      var response = await this.$http.post(
        "v1/Dynamic/GetQueryReplaceData",
        this.kriterler1
      );
      var sorguSonucu = JSON.parse(response.data.data.dataJson);
      return sorguSonucu;
    },
  },
  mounted() {},
  computed: {
    stylex() {
      return {
        height: `2px`,
        transform: `scaleX(1)`,
        top: `31px`,
        width: "-webkit-fill-available",
      };
    },
    iconActiveStyle() {
      return {
        color: this.tab.color,
      };
    },
    stepCheckedStyle() {
      return {
        borderColor: this.tab.color,
      };
    },
    errorStyle() {
      return {
        borderColor: this.tab.errorColor,
        color: this.tab.errorColor,
      };
    },
    aktifSitil() {
      return {
        color: this.tab.color,
        fontSize: "1rem",
        fontWeight: "500",
        margin: "auto",
      };
    },
    stepTitleStyle() {
      let isError = this.tab.validationError;
      return {
        color: isError ? this.tab.errorColor : this.tab.color,
      };
    },
    isStepSquare() {
      return this.tab.shape === "square";
    },
    isTabShape() {
      return this.tab.shape === "tab";
    },
  },
};
</script>
<style>
[dir] .vue-form-wizard .wizard-icon-circle.tab_shape {
  border: none;
  background-color: transparent !important;
  border-radius: 0 !important;
}
</style>

<style lang="scss">
@import "@/assets/scss/vuexy/pages/profile.scss";
</style>
