<template>
  <div class="hello">
    <div class="vx-row w-full">
      <div class="vx-col w-full lg:w-10/12" style="float: right"></div>
      <div class="vx-col w-full lg:w-1/12" style="float: right">
        <vs-switch v-model="sevkStatu" style="width: 80%; margin-top: 3%">
          <span slot="on">Açık</span>
          <span slot="off">Kapalı</span>
        </vs-switch>
      </div>
      <div class="vx-col w-full lg:w-1/12" style="float: right">
        <vs-button class="w-full" @click="listele()">LİSTELE</vs-button>
      </div>
    </div>
    <div class="vx-row w-full" style="margin-top: 10px">
      <div class="vx-col w-full">
        <DxDataGrid
          :data-source="dataSource"
          height="650px"
          :word-wrap-enabled="true"
          :show-borders="true"
          :show-row-lines="true"
          :row-alternation-enabled="true"
          :allow-column-reordering="true"
          :allow-column-resizing="true"
          :column-auto-width="true"
          :remote-operations="false"
          column-resizing-mode="widget"
          :column-min-width="50"
        >
          <DxPaging :enabled="true" />

          <DxPager
            :show-page-size-selector="true"
            :allowed-page-sizes="pageSizes"
            :show-info="true"
          />
          <DxColumnFixing :enabled="true" />
          <DxColumnChooser :enabled="true" />
          <DxGroupPanel :visible="true" />
          <DxHeaderFilter :visible="true" />
          <DxFilterRow :visible="true" />
          <DxFilterPanel :visible="true" />
          <DxGrouping :auto-expand-all="true" />
          <DxExport :enabled="true" :allow-export-selected-data="true" />
          <DxEditing
            :allow-updating="true"
            :allow-adding="false"
            :allow-deleting="false"
            mode="cell"
          />
          <DxColumn :width="65" cellTemplate="statutemp" caption="Durum"></DxColumn>
          <template #statutemp="{ data }">
            <div class="flex flex-wrap">
              <vx-tooltip text="Açık" v-if="data.data.STATU == null || data.data.STATU == 'A'">
                <vs-button
                  style="margin-left: 5px"
                  radius
                  color="success"
                  type="filled"
                  icon-pack="feather"
                  icon="icon-activity"
                  @click="editStatu(data)"
                ></vs-button>
              </vx-tooltip>
              <vx-tooltip text="Kapalı" v-else>
                <vs-button
                  style="margin-left: 5px"
                  radius
                  color="dark"
                  type="filled"
                  icon-pack="feather"
                  icon="icon-activity"
                  @click="editStatu(data)"
                ></vs-button>
              </vx-tooltip>
            </div>
          </template>
          <DxColumn :width="120" data-field="EVRAKNO" caption="Sipariş No" :allow-editing="false" />

          <DxColumn
            :width="100"
            data-field="ARTNO"
            caption="Art No"
            :allow-editing="false"
            :visible="false"
          ></DxColumn>
          <DxColumn
            :width="90"
            data-field="TARIH"
            caption="Tarih"
            :allow-editing="false"
            data-type="date"
          ></DxColumn>
          <DxColumn
            :width="130"
            data-field="MUSTERIKODU"
            caption="Müşteri Kodu"
            :allow-editing="false"
          />
          <DxColumn data-field="MUSTERIKODU_AD" caption="Müşteri Adı" :allow-editing="false" />
          <DxColumn data-field="LOKASYON" caption="Lokasyon" :allow-editing="false" />

          <DxColumn
            :width="100"
            :fixed="true"
            caption="İşlemler"
            fixedPosition="right"
            cellTemplate="cariKartTemplate"
          ></DxColumn>

          <template #cariKartTemplate="{ data }">
            <div class="row">
              <vs-button
                style="
                  padding: 0.15rem 2rem !important;
                  padding-left: 0px !important;
                  background-color: #6c7b8b !important;
                  width: 40px;
                "
                @click="detayGetir(data)"
              >
                <vx-tooltip text="Detay" style="text-align: center; margin: auto">
                  <vs-avatar style="height: 100%" icon-pack="feather" icon="icon-search" />
                </vx-tooltip>
              </vs-button>
            </div>
          </template>
        </DxDataGrid>
      </div>
    </div>
    <vs-popup class="holamundo" title="Uyarı" height="auto" :active.sync="seciliPopup">
      <div class="text" style="margin: 5% !important">
        <p style="text-align: center !important">
          <b>Siparişin Tüm Bakiyesini Göndermek İstediğinize Eminmisiniz ?</b>
        </p>
      </div>

      <div class="vx-row" style="margin: 5% !important">
        <div class="vx-col sm:w-1/2 w-full">
          <vs-button color="success" type="border" class="w-full" @click="tumunukaydet()">Evet</vs-button>
        </div>
        <div class="vx-col sm:w-1/2 w-full">
          <vs-button class="w-full" color="danger" type="border" @click="closePopup()">Hayır</vs-button>
        </div>
      </div>
    </vs-popup>
    <vs-popup
      fullscreen
      class="holamundo"
      title="Detay"
      height="auto"
      style="z-index: 9 !important"
      :active.sync="detayPopup"
    >
      <div class="vx-row" style="margin: 1% !important">
        <div class="vx-col w-full lg:w-1/12" style="float: right">
          <label>M3 Hesabı</label>
          <vs-input
            id="inputM3"
            class="w-full"
            size="big"
            type="number"
            disabled
            v-model="toplamM3"
          />
        </div>
        <div class="vx-col w-full lg:w-10/12" style="float: right">
          <label>Açıklama Alanı</label>
          <vs-input id="inputM3" class="w-full" size="big" v-model="sevkaciklama" />
        </div>
        <div class="vx-col w-full lg:w-1/12" style="float: right">
          <vs-button class="w-full" @click="kaydet()" style="margin-top:18px">KAYDET</vs-button>
        </div>
      </div>
      <div class="vx-row" style="margin: 1% !important">
        <div class="vx-col w-full">
          <DxDataGrid
            :data-source="detaySource"
            height="650px"
            :word-wrap-enabled="true"
            :show-borders="true"
            :show-row-lines="true"
            :row-alternation-enabled="false"
            :allow-column-reordering="true"
            :allow-column-resizing="true"
            :column-auto-width="true"
            :remote-operations="false"
            column-resizing-mode="widget"
            :column-min-width="50"
            @row-updated="sevkEmriOlustur"
          >
            <DxPaging :enabled="false" />

            <DxPager
              :show-page-size-selector="true"
              :allowed-page-sizes="pageSizes"
              :show-info="true"
            />
            <DxColumnFixing :enabled="true" />
            <DxColumnChooser :enabled="true" />
            <DxGroupPanel :visible="true" />
            <DxFilterPanel :visible="true" style="z-index: 10 !important" />
            <DxGrouping :auto-expand-all="true" />
            <DxExport :enabled="true" :allow-export-selected-data="true" />
            <DxEditing
              :allow-updating="true"
              :allow-adding="false"
              :allow-deleting="false"
              mode="cell"
            />
            <DxColumn
              :width="120"
              data-field="EVRAKNO"
              caption="Sipariş No"
              :allow-editing="false"
            />

            <DxColumn
              :width="100"
              data-field="ARTNO"
              caption="Art No"
              :allow-editing="false"
              :visible="false"
            ></DxColumn>
            <DxColumn
              :width="90"
              data-field="TARIH"
              caption="Tarih"
              :allow-editing="false"
              data-type="date"
            ></DxColumn>
            <DxColumn
              data-field="MUSTERIKODU"
              caption="Müşteri Kodu"
              :allow-editing="false"
              :visible="false"
            />
            <DxColumn data-field="MUSTERIKODU_AD" caption="Müşteri Adı" :allow-editing="false" />
            <DxColumn data-field="LOKASYON" caption="Lokasyon" :allow-editing="false" />

            <DxColumn data-field="KOD" caption="Stok Kodu" :allow-editing="false" />
            <DxColumn :width="250" data-field="AD" caption="Stok Adı" :allow-editing="false" />
            <DxColumn
              :width="100"
              data-field="SF_MIKTAR"
              caption="Sipariş Miktarı"
              cssClass="ColumnsColor"
              alignment="right"
              format="#,##0.###"
              data-type="number"
              :allow-editing="false"
            ></DxColumn>
            <DxColumn
              :width="100"
              data-field="SF_NETKAPANANMIK"
              caption="Sevk Miktarı"
              cssClass="ColumnsColor"
              alignment="right"
              format="#,##0.###"
              data-type="number"
              :allow-editing="false"
            ></DxColumn>
            <DxColumn
              :width="100"
              data-field="BAKIYE_MIKTAR"
              caption="Sipariş Bakiye Miktar"
              cssClass="ColumnsColor"
              alignment="right"
              format="#,##0.###"
              data-type="number"
              :allow-editing="false"
            ></DxColumn>
            <DxColumn
              :width="100"
              data-field="SF_SEVKEMRIMIK"
              caption="Sipariş Sevk Emri Miktarı"
              alignment="right"
              format="#,##0.###"
              data-type="number"
              :allow-editing="false"
            ></DxColumn>

            <DxColumn
              :width="100"
              data-field="SEVK_EMRI_BAKIYE_MIKTAR"
              caption="Sevk Emri Bakiye Miktarı"
              alignment="right"
              format="#,##0.###"
              data-type="number"
              :allow-editing="false"
            ></DxColumn>

            <DxColumn
              :width="100"
              data-field="EDIT_SEVK_MIKTAR"
              caption="Sevk Düzenle"
              cssClass="ColumnsAutomatic"
              alignment="right"
              format="#,##0.###"
              data-type="number"
              :allow-editing="true"
            ></DxColumn>
            <DxColumn data-field="SF_UNIT" caption="Birim" :allow-editing="false"></DxColumn>
            <DxColumn
              :width="120"
              data-field="RTESTARIH"
              caption="Teslim Tarihi"
              :allow-editing="false"
              data-type="date"
            ></DxColumn>
            <DxColumn
              :width="120"
              data-field="STOK_MIKTAR"
              caption="Stok Miktarı"
              alignment="right"
              format="#,##0.###"
              data-type="number"
              :allow-editing="false"
            ></DxColumn>
            <DxColumn
              :width="120"
              data-field="OLUSTURULMUS_SEVKEMRI_MIKTAR"
              caption="Oluşturulmuş Sevk.Mik"
              alignment="right"
              format="#,##0.###"
              data-type="number"
              :allow-editing="false"
            ></DxColumn>

            <DxColumn
              :width="120"
              data-field="SIPARIS_STOK_MIKTAR"
              caption="Sipariş Stok Mik"
              alignment="right"
              format="#,##0.###"
              data-type="number"
              :allow-editing="false"
            ></DxColumn>
            <DxColumn data-field="ACIKKAPALI" caption="Açık Kapalı" :allow-editing="false"></DxColumn>
          </DxDataGrid>
        </div>
      </div>
      <div class="vx-row" style="margin: 1% !important">
        <div class="vx-col w-full lg:w-9/12" style="float: right"></div>
        <div class="vx-col w-full lg:w-3/12" style="float: right">
          <vs-button
            class="w-full"
            @click="
              () => {
                seciliPopup = true;
              }
            "
          >TÜMÜNE SEVK EMRİ VER VE KAYDET</vs-button>
        </div>
      </div>
    </vs-popup>
    <vs-popup class="holamundo" title="Uyarı" height="auto" :active.sync="uyariPopup">
      <div class="text" style="margin: 5% !important">
        <p style="text-align: center !important">
          <b>
            Sipariş Sevk Edilebilir Değil Lütfen Sipariş Sorumlusu ile Görüşün
            !
          </b>
        </p>
        <p style="text-align: center !important">
          <b>Sipariş Sorumlusu: {{ sevkelemani }}</b>
        </p>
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
  DxTotalItem,
  DxSummary
} from "devextreme-vue/data-grid";
import moment from "moment";
import notify from "devextreme/ui/notify";
import { BTabs, BTab } from "bootstrap-vue";
import DxButton from "devextreme-vue/button";
import DxCheckBox from "devextreme-vue/check-box";
import { DxItem } from "devextreme-vue/form";
import DataSource from "devextreme/data/data_source";
import ArrayStore from "devextreme/data/array_store";
import DatePicker from "vue2-datepicker";
import DxDateBox from "devextreme-vue/date-box";
import { DxPopup } from "devextreme-vue/popup";
import { DxScrollView } from "devextreme-vue/scroll-view";
import * as lang from "vuejs-datepicker/src/locale";
import satisAkibetRaporu01Vue from "./satisAkibetRaporu01.vue";

export default {
  components: {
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
    DxCheckBox,
    DxScrollView,
    DxDateBox,
    DxSummary,
    DxTotalItem,
    DatePicker
  },
  data() {
    return {
      filterBuilderPopupPosition: {
        of: window,
        at: "top",
        my: "top",
        offset: { y: 10 }
      },
      pageSizes: [50, 100, 200, 500],
      dataSource: new DataSource({
        store: new ArrayStore({
          data: null,
          key: "ID"
        })
      }),
      detaySource: new DataSource({
        store: new ArrayStore({
          data: null,
          key: "ID"
        })
      }),
      uyariPopup: false,
      selectedRow: [],
      seciliPopup: false,
      detayPopup: false,
      url: "",
      now: null,
      kriterDateFormat: { year: "4-digit", month: "narrow", day: "2-digit" },
      columns: null,
      selected: "",
      taskEndPopup: false,
      selectedEndTask: [],
      openPopup: false,
      isShowType: false,
      isNavOpen: false,
      newsData: [],
      details: [],
      wasSidebarOpen: null,
      musteriadi: "",
      stokadi: "",
      tarih1: null,
      tarih2: null,
      acikkapali2: "A",
      popupActivo: false,
      popupAdd: false,
      languages: lang,
      sevkStatu: true,
      sevkizni: null,
      sevkelemani: "",
      olusturanEmail: "",
      toplamM3: 0,
      sevkaciklama: ""
    };
  },

  mounted() {
    var userData = JSON.parse(localStorage.getItem("UserData"));
    this.olusturanEmail = userData.email;
  },

  methods: {
    closePopup() {
      this.seciliPopup = false;
    },
    async detayGetir(data) {
      this.toplamM3 = 0;
      this.sevkizni = data.data.STATUS;
      this.sevkelemani = data.data.SATISELEMANI_ADI;
      this.sevkaciklama = "";
      if (this.sevkizni != 4) {
        this.uyariPopup = true;
        this.$vs.loading.close();
        return;
      }
      this.$vs.loading();
      var satir = data.data;
      this.detaySource = new DataSource({
        store: new ArrayStore({
          data: null,
          key: "ID"
        })
      });

      this.kriterler1 = {
        metin1: satir.EVRAKNO,
        queryKey: "SevkEmriSiparisDetayListele"
      };
      await this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then(async response => {
          this.$vs.loading.close();
          if (response.status == 200) {
            this.$vs.notify({
              title: "Başarılı",
              text: "İşlem Başarılı.",
              color: "success",
              position: "top-center"
            });
            var fullSatirlar = [];
            var satirlar = JSON.parse(response.data.data.dataJson);
            // burada for içinde dönüp tekrar istek atıp ekleme yapıyorum
            for (let i = 0; i < satirlar.length; i++) {
              const secili = satirlar[i];
              this.kriterler1 = {
                metin1: secili.KOD,
                metin2: secili.EVRAKNO,
                queryKey: "SiparisinStokMiktari"
              };
              await this.$http
                .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
                .then(responsex => {
                  this.$vs.loading.close();
                  if (responsex.status == 200) {
                    secili.SIPARIS_STOK_MIKTAR = JSON.parse(
                      responsex.data.data.dataJson
                    )[0].STOK;
                  }
                  fullSatirlar.push(secili);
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
            }

            fullSatirlar.forEach(or => {
              this.detaySource
                .store()
                .insert(or)
                .then(() => this.detaySource.reload());
            });
            this.detayPopup = true;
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
    async tumunuGonder() {
      var createDate = moment(new Date()).format("DD/MM/YYYY - HH:mm");
      this.selectedRow.forEach(s => {
        if (s.BAKIYE_MIKTAR == 0 || s.BAKIYE_MIKTAR < 0) {
          this.$vs.loading.close();
          this.seciliPopup = false;
          this.$vs.notify({
            title: "Hata",
            text: "Bakiye Miktarı 0 dan küçük olamaz.",
            color: "danger",
            position: "top-center"
          });
          this.$vs.loading.close();
          return;
        }
        if (s.SF_SEVKEMRIMIK == s.BAKIYE_MIKTAR) {
          this.$vs.loading.close();
          this.seciliPopup = false;
          this.$vs.notify({
            title: "Hata",
            text: "Sevk Emri, Sipariş Miktarından Büyük Olamaz",
            color: "danger",
            position: "top-center"
          });
          this.$vs.loading.close();
          return;
        }
        var KalanMik = s.BAKIYE_MIKTAR - s.SF_SEVKEMRIMIK;
        var request = {
          queryKey: "SevkEmriSiparisGir",
          args: [
            {
              key: "@ARTNO",
              value: s.ARTNO.toString()
            },
            {
              key: "@MIKTAR",
              value: KalanMik.toString()
            },
            {
              key: "@CREATEDTARIH",
              value: createDate
            },
            {
              key: "@OLUSTURAN",
              value: this.olusturanEmail
            }
          ]
        };

        this.$http
          .post("v1/Dynamic/GetAllWithParams", request)
          .then(response => {
            this.$vs.loading.close();

            if (response.status == 200) {
              this.detaySource.store()._array.forEach(a => {
                if (a.ARTNO == s.ARTNO) {
                  a.SF_SEVKEMRIMIK = a.SF_SEVKEMRIMIK + KalanMik;
                  a.SEVK_EMRI_BAKIYE_MIKTAR =
                    a.SEVK_EMRI_BAKIYE_MIKTAR - KalanMik;
                }
              });
              this.$vs.notify({
                title: "Başarılı",
                text: "İşlem Başarılı.",
                color: "success",
                position: "top-center"
              });
            }
          })
          .catch(error => {
            this.$vs.notify({
              title: "Hata",
              text: error.response.data,
              color: "danger",
              position: "top-center"
            });
            this.$vs.loading.close();
          });
      });
    },
    async sevkEmriOlustur(e) {
      var satir = e.data;
      if (satir.EDIT_SEVK_MIKTAR < 0) {
        this.$vs.notify({
          title: "Hata",
          text: "Bakiye Miktarı 0 dan Küçük Olamaz",
          color: "danger",
          position: "top-center"
        });
        this.detaySource.store()._array.forEach(a => {
          if (a.ARTNO == satir.ARTNO) {
            a.EDIT_SEVK_MIKTAR = 0;
          }
        });
      }
      if (satir.EDIT_SEVK_MIKTAR > satir.BAKIYE_MIKTAR) {
        this.$vs.notify({
          title: "Hata",
          text: "Sevk Emri, Sipariş Miktarından Büyük Olamaz",
          color: "danger",
          position: "top-center"
        });
        this.detaySource.store()._array.forEach(a => {
          if (a.ARTNO == satir.ARTNO) {
            a.EDIT_SEVK_MIKTAR = 0;
          }
        });
      }

      if (satir.EDIT_SEVK_MIKTAR > satir.SEVK_EMRI_BAKIYE_MIKTAR) {
        this.$vs.notify({
          title: "Hata",
          text: "Sevk Emri, Sipariş Miktarından Büyük Olamaz",
          color: "danger",
          position: "top-center"
        });
        this.detaySource.store()._array.forEach(a => {
          if (a.ARTNO == satir.ARTNO) {
            a.EDIT_SEVK_MIKTAR = 0;
          }
        });
      }
      this.m3Hesapla();
      if (satir.EDIT_SEVK_MIKTAR == 0) {
        satir.EDIT_SEVK_MIKTAR = 0;
        return;
      }

      // Bu kısımda m3 hesabı yapıcam
    },
    async m3Hesapla() {
      var toplam = 0;
      var satirlar = this.detaySource.store()._array;

      for (var i = 0; i < satirlar.length; i++) {
        var edit_sevk_miktar = satirlar[i]["EDIT_SEVK_MIKTAR"];
        var m3_degeri = satirlar[i]["M3"];

        toplam += edit_sevk_miktar * m3_degeri;
      }
      this.toplamM3 = toplam.toFixed(3);
    },
    async tumunukaydet() {
      this.seciliPopup = false;

      var createDate = moment(new Date()).format("DD/MM/YYYY - HH:mm");
      var liste = this.detaySource.store()._array;
      var syc = await this.sayac();
      syc = "SE" + syc;
      this.detaySource.store()._array.forEach(async s => {
        if (s.BAKIYE_MIKTAR == 0 || s.BAKIYE_MIKTAR < 0) {
          this.$vs.loading.close();
          this.seciliPopup = false;
          this.$vs.notify({
            title: "Hata",
            text: "Bakiye Miktarı 0 dan küçük olamaz.",
            color: "danger",
            position: "top-center"
          });
          this.$vs.loading.close();
          return;
        }
        if (s.SF_SEVKEMRIMIK == s.BAKIYE_MIKTAR) {
          this.$vs.loading.close();
          this.seciliPopup = false;
          this.$vs.notify({
            title: "Hata",
            text: "Sevk Emri, Sipariş Miktarından Büyük Olamaz",
            color: "danger",
            position: "top-center"
          });
          this.$vs.loading.close();
          return;
        }
        var KalanMik = s.BAKIYE_MIKTAR - s.SF_SEVKEMRIMIK;

        // for (var i = 0; i < liste.length; i++) {
        //   var satir = liste[i];
        //   var izinliStok =
        //     satir.STOK_MIKTAR - satir.OLUSTURULMUS_SEVKEMRI_MIKTAR;
        //   if (KalanMik > izinliStok) {
        //     this.$vs.notify({
        //       title: "Hata",
        //       text: "Yeterli Stok Mevcut Değil",
        //       color: "danger",
        //       position: "top-center"
        //     });
        //     return;
        //   }
        // }

        var request = {
          queryKey: "SevkEmriSiparisGir",
          args: [
            {
              key: "@SAYAC",
              value: syc.toString()
            },
            {
              key: "@ARTNO",
              value: s.ARTNO.toString()
            },
            {
              key: "@MIKTAR",
              value: KalanMik.toString()
            },
            {
              key: "@CREATEDTARIH",
              value: createDate
            },
            {
              key: "@OLUSTURAN",
              value: this.olusturanEmail
            }
          ]
        };

        this.$http
          .post("v1/Dynamic/GetAllWithParams", request)
          .then(response => {
            this.$vs.loading.close();
            if (response.status == 200) {
              s.SF_SEVKEMRIMIK = s.SF_SEVKEMRIMIK + KalanMik;
              s.SEVK_EMRI_BAKIYE_MIKTAR = s.SEVK_EMRI_BAKIYE_MIKTAR - KalanMik;

              var evrak = this.detaySource.store()._array[0].EVRAKNO;
              var kontrol = this.dataSource
                .store()
                ._array.filter(s => evrak == s.EVRAKNO);
              if (kontrol.length > 0) {
                this.editTumunuKaydetStatuDegis(kontrol[0]);
              }

              this.$vs.notify({
                title: "Başarılı",
                text: "İşlem Başarılı.",
                color: "success",
                position: "top-center"
              });
            }
          })
          .catch(error => {
            this.$vs.notify({
              title: "Hata",
              text: error.response.data,
              color: "danger",
              position: "top-center"
            });
            this.$vs.loading.close();
          });
      });
      this.aciklamaEkle(syc);
    },
    async editTumunuKaydetStatuDegis(kontrol) {
      var satir = kontrol;
      if (satir.STATU != null && satir.STATUID != null) {
        if (satir.STATU == "A") {
          var request = {
            queryKey: "SevkEmriStatuUpdate",
            args: [
              {
                key: "@ID",
                value: satir.STATUID.toString()
              },
              {
                key: "@EVRAKNO",
                value: satir.EVRAKNO
              },
              {
                key: "@STATU",
                value: "K"
              }
            ]
          };
          this.$http
            .post("v1/Dynamic/GetAllWithParams", request)
            .then(response => {
              this.$vs.loading.close();
              if (response.status == 200) {
                this.$vs.notify({
                  title: "Başarılı",
                  text: "İşlem Başarılı.",
                  color: "success",
                  position: "top-center"
                });

                var satirdata = this.dataSource
                  .store()
                  ._array.filter(f => f.EVRAKNO.trim() == satir.EVRAKNO.trim());

                satirdata.forEach(or => {
                  or.STATU = "K";
                });
              }
            })
            .catch(error => {
              this.$vs.loading.close();
              this.$vs.notify({
                title: "Hata",
                text: error.response.data,
                color: "danger",
                position: "top-center"
              });
            });
        } else {
          var request = {
            queryKey: "SevkEmriStatuUpdate",
            args: [
              {
                key: "@ID",
                value: satir.STATUID.toString()
              },
              {
                key: "@EVRAKNO",
                value: satir.EVRAKNO
              },
              {
                key: "@STATU",
                value: "A"
              }
            ]
          };
          this.$http
            .post("v1/Dynamic/GetAllWithParams", request)
            .then(response => {
              this.$vs.loading.close();
              if (response.status == 200) {
                this.$vs.notify({
                  title: "Başarılı",
                  text: "İşlem Başarılı.",
                  color: "success",
                  position: "top-center"
                });

                var satirdata = this.dataSource
                  .store()
                  ._array.filter(f => f.EVRAKNO.trim() == satir.EVRAKNO.trim());

                satirdata.forEach(or => {
                  or.STATU = "A";
                });
              }
            })
            .catch(error => {
              this.$vs.loading.close();
              this.$vs.notify({
                title: "Hata",
                text: error.response.data,
                color: "danger",
                position: "top-center"
              });
            });
        }
      } else {
        var request = {
          queryKey: "SevkEmriStatuOlustur",
          args: [
            {
              key: "@EVRAKNO",
              value: satir.EVRAKNO
            },
            {
              key: "@STATU",
              value: "K"
            }
          ]
        };
        this.$http
          .post("v1/Dynamic/GetAllWithParams", request)
          .then(response => {
            this.$vs.loading.close();
            if (response.status == 200) {
              this.$vs.notify({
                title: "Başarılı",
                text: "İşlem Başarılı.",
                color: "success",
                position: "top-center"
              });
              var statuid = JSON.parse(response.data.data.dataJson);

              var satirdata = this.dataSource
                .store()
                ._array.filter(f => f.EVRAKNO.trim() == satir.EVRAKNO.trim());

              satirdata.forEach(or => {
                or.STATUID = statuid[0].ID;
                or.STATU = "K";
              });
            }
          })
          .catch(error => {
            this.$vs.loading.close();
            this.$vs.notify({
              title: "Hata",
              text: error.response.data,
              color: "danger",
              position: "top-center"
            });
          });
      }
    },

    async kaydet() {
      var say = this.detaySource
        .store()
        ._array.filter(x => x.EDIT_SEVK_MIKTAR > 0);

      if (say.length > 0) {
        var syc = await this.sayac();
        syc = "SE" + syc;
      } else {
        return;
      }
      var createDate = moment(new Date()).format("DD/MM/YYYY - HH:mm");
      this.$vs.loading();
      // bu kısımda satırda Sevk emri bakiye miktarı kalmadıysa altta kontrol yapıyorum
      var kontrolStatu = "var";
      var say = 0;
      this.detaySource.store()._array.forEach(async x => {
        if (x.EDIT_SEVK_MIKTAR > 0) {
          var request = {
            queryKey: "SevkEmriSiparisGir",
            args: [
              {
                key: "@SAYAC",
                value: syc.toString()
              },
              {
                key: "@ARTNO",
                value: x.ARTNO.toString()
              },
              {
                key: "@MIKTAR",
                value: x.EDIT_SEVK_MIKTAR.toString()
              },
              {
                key: "@CREATEDTARIH",
                value: createDate
              },
              {
                key: "@OLUSTURAN",
                value: this.olusturanEmail
              }
            ]
          };
          this.$http
            .post("v1/Dynamic/GetAllWithParams", request)
            .then(response => {
              this.$vs.loading.close();
              if (response.status == 200) {
                say = say + 1;
                x.SF_SEVKEMRIMIK = x.SF_SEVKEMRIMIK + x.EDIT_SEVK_MIKTAR;
                x.SEVK_EMRI_BAKIYE_MIKTAR =
                  x.SEVK_EMRI_BAKIYE_MIKTAR - x.EDIT_SEVK_MIKTAR;
                x.EDIT_SEVK_MIKTAR = 0;

                if (x.SEVK_EMRI_BAKIYE_MIKTAR > 0) {
                  kontrolStatu = "yok";
                }
                //sadece sonuncu satırda yola devam edicek
                if (this.detaySource.store()._array.length == say) {
                  if (kontrolStatu == "var") {
                    var evrak = this.detaySource.store()._array[0].EVRAKNO;
                    var kontrol = this.dataSource
                      .store()
                      ._array.filter(s => evrak == s.EVRAKNO);
                    if (kontrol.length > 0) {
                      this.editTumunuKaydetStatuDegis(kontrol[0]);
                    }
                  }
                }
              }
            })
            .catch(error => {
              this.$vs.loading.close();
              this.$vs.notify({
                title: "Hata",
                text: error.response.data,
                color: "danger",
                position: "top-center"
              });
            });
        } else {
          this.$vs.loading.close();
        }
      });
      this.aciklamaEkle(syc);
      this.$vs.loading.close();
    },
    async aciklamaEkle(syc) {
      var request = {
        queryKey: "SevkEmriSiparisAciklamaGir",
        args: [
          {
            key: "@SAYAC",
            value: syc.toString()
          },
          {
            key: "@ACIKLAMA",
            value: this.sevkaciklama
          }
        ]
      };
      this.$http
        .post("v1/Dynamic/GetAllWithParams", request)
        .then(response => {
          if (response.status == 200) {
            this.aciklama = "";
          }
        })
        .catch(error => {
          this.$vs.notify({
            title: "Hata",
            text: error.response.data,
            color: "danger",
            position: "top-center"
          });
        });
    },
    async sayac() {
      var response = await this.$http.get(
        "Sayac/Generate?count=1&name=SEVKSAYAC"
      );
      return response.data[0];
    },
    async listele() {
      this.dataSource = new DataSource({
        store: new ArrayStore({
          data: null,
          key: "ID"
        })
      });

      this.kriterler1 = {
        metin1: this.sevkStatu == true ? "A" : "K",
        queryKey: "SevkEmriSiparisEvrakListele"
      };
      await this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then(async response => {
          this.$vs.loading.close();
          if (response.status == 200) {
            this.$vs.notify({
              title: "Başarılı",
              text: "İşlem Başarılı.",
              color: "success",
              position: "top-center"
            });
            var satirlar = JSON.parse(response.data.data.dataJson);
            this.kriterler2 = {
              queryKey: "SevkEmriStatuGetir"
            };
            await this.$http
              .post("v1/Dynamic/GetQueryReplaceData", this.kriterler2)
              .then(response => {
                this.$vs.loading.close();
                if (response.status == 200) {
                  var statuler = JSON.parse(response.data.data.dataJson);
                  satirlar.forEach(s => {
                    var sonuc = statuler.filter(
                      q => q.EVRAKNO.trim() == s.EVRAKNO.trim()
                    );
                    if (sonuc.length > 0) {
                      s.STATU = sonuc[0].STATU;
                      s.STATUID = sonuc[0].ID;
                    } else {
                      s.STATU = null;
                      s.STATUID = null;
                    }
                  });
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

            satirlar.forEach(or => {
              this.dataSource
                .store()
                .insert(or)
                .then(() => this.dataSource.reload());
            });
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
    async editStatu(data) {
      var satir = data.data;

      if (satir.STATU != null && satir.STATUID != null) {
        if (satir.STATU == "A") {
          var request = {
            queryKey: "SevkEmriStatuUpdate",
            args: [
              {
                key: "@ID",
                value: satir.STATUID.toString()
              },
              {
                key: "@EVRAKNO",
                value: satir.EVRAKNO
              },
              {
                key: "@STATU",
                value: "K"
              }
            ]
          };
          this.$http
            .post("v1/Dynamic/GetAllWithParams", request)
            .then(response => {
              this.$vs.loading.close();
              if (response.status == 200) {
                this.$vs.notify({
                  title: "Başarılı",
                  text: "İşlem Başarılı.",
                  color: "success",
                  position: "top-center"
                });

                var satirdata = this.dataSource
                  .store()
                  ._array.filter(f => f.EVRAKNO.trim() == satir.EVRAKNO.trim());

                satirdata.forEach(or => {
                  or.STATU = "K";
                });
              }
            })
            .catch(error => {
              this.$vs.loading.close();
              this.$vs.notify({
                title: "Hata",
                text: error.response.data,
                color: "danger",
                position: "top-center"
              });
            });
        } else {
          var request = {
            queryKey: "SevkEmriStatuUpdate",
            args: [
              {
                key: "@ID",
                value: satir.STATUID.toString()
              },
              {
                key: "@EVRAKNO",
                value: satir.EVRAKNO
              },
              {
                key: "@STATU",
                value: "A"
              }
            ]
          };
          this.$http
            .post("v1/Dynamic/GetAllWithParams", request)
            .then(response => {
              this.$vs.loading.close();
              if (response.status == 200) {
                this.$vs.notify({
                  title: "Başarılı",
                  text: "İşlem Başarılı.",
                  color: "success",
                  position: "top-center"
                });

                var satirdata = this.dataSource
                  .store()
                  ._array.filter(f => f.EVRAKNO.trim() == satir.EVRAKNO.trim());

                satirdata.forEach(or => {
                  or.STATU = "A";
                });
              }
            })
            .catch(error => {
              this.$vs.loading.close();
              this.$vs.notify({
                title: "Hata",
                text: error.response.data,
                color: "danger",
                position: "top-center"
              });
            });
        }
      } else {
        var request = {
          queryKey: "SevkEmriStatuOlustur",
          args: [
            {
              key: "@EVRAKNO",
              value: satir.EVRAKNO
            },
            {
              key: "@STATU",
              value: "K"
            }
          ]
        };
        this.$http
          .post("v1/Dynamic/GetAllWithParams", request)
          .then(response => {
            this.$vs.loading.close();
            if (response.status == 200) {
              this.$vs.notify({
                title: "Başarılı",
                text: "İşlem Başarılı.",
                color: "success",
                position: "top-center"
              });
              var statuid = JSON.parse(response.data.data.dataJson);

              var satirdata = this.dataSource
                .store()
                ._array.filter(f => f.EVRAKNO.trim() == satir.EVRAKNO.trim());

              satirdata.forEach(or => {
                or.STATUID = statuid[0].ID;
                or.STATU = "K";
              });
            }
          })
          .catch(error => {
            this.$vs.loading.close();
            this.$vs.notify({
              title: "Hata",
              text: error.response.data,
              color: "danger",
              position: "top-center"
            });
          });
      }
    }
  }
};
</script> 
<style type="text/css">
.ColumnsAutomatic {
  background-color: #b9ceff;
}
.ColumnsColor {
  background-color: #f8f8ff;
}
#inputM3 {
  color: red;
  border-color: red;
}
</style>
