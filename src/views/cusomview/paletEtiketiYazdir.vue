<template>
  <div class="hello">
    <div class="vx-row w-full">
      <div class="vx-col w-full lg:w-3/12">
        <vx-input-group class="mb-base" prependClasses="border border-solid border-grey border-r-0">
          <vs-input
            label="İş Emri"
            placeholder="İş Emri"
            v-model="barcodeCode"
            icon-no-border
            class="w-full"
          />
        </vx-input-group>
      </div>

      <div class="vx-col w-full lg:w-1/12" style="float: right;margin-top:20px">
        <vs-button class="w-full" @click="listele('BARKOD')">Listele</vs-button>
      </div>

      <div class="vx-col w-full lg:w-8/12" style="float: right"></div>
    </div>
    <div class="vx-row w-full" style="margin-top: 10px">
      <div class="vx-col w-full">
        <DxDataGrid
          :data-source="dataSourceEtiket"
          height="650px"
          :word-wrap-enabled="true"
          :show-borders="true"
          :show-row-lines="true"
          :row-alternation-enabled="true"
          :allow-column-reordering="true"
          :allow-column-resizing="true"
          :column-auto-width="true"
          :remote-operations="false"
          :column-min-width="50"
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
          <DxColumn data-field="TIP" caption="Tip" />
          <DxColumn :width="60" data-field="SIRANO" caption="Sıra No" :allow-editing="false" />
          <DxColumn
            data-field="EVRAKNO"
            caption="Evrak No"
            :allow-editing="false"
            sort-order="desc"
          />

          <DxColumn
            data-field="LOTNUMBER"
            alignment="right"
            data-type="number"
            caption="Lot No"
            :allow-editing="true"
          />

          <DxColumn data-field="KOD" caption="Stok Kodu" :allow-editing="false" />
          <DxColumn data-field="AD" caption="Stok Adı" :allow-editing="false" />
          <DxColumn
            data-field="SERINO"
            alignment="right"
            data-type="number"
            caption="Seri No"
            :allow-editing="false"
          />
          <DxColumn
            :width="90"
            data-field="SF_MIKTAR"
            caption="Üretim Miktarı"
            alignment="right"
            format="#,##0.###"
            data-type="number"
            :allow-editing="false"
          ></DxColumn>
          <DxColumn data-field="SF_UNIT" caption="Birim" :allow-editing="false"></DxColumn>
          <DxColumn
            :width="160"
            data-field="OLUSMATARIH"
            caption="Bildirim Tarih"
            :allow-editing="false"
          ></DxColumn>
          <DxColumn
            :width="120"
            data-field="URT_TARIH"
            caption="Üretim Tarih"
            :allow-editing="true"
          ></DxColumn>
          <DxColumn :width="120" data-field="SKT_TARIH" caption="SKT Tarih" :allow-editing="true"></DxColumn>
          <DxColumn
            :width="130"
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
                      width: 40px;
                    "
                @click="paletYazdir(data)"
              >
                <vx-tooltip text="Palet Yazdır" style="text-align: center; margin: auto">
                  <vs-avatar style="height: 100%" icon-pack="feather" icon="icon-printer" />
                </vx-tooltip>
              </vs-button>
            </div>
          </template>
        </DxDataGrid>
      </div>
    </div>

    <vs-popup class="holamundo" title="Uyarı" height="auto" :active.sync="yazdirPopup">
      <div class="vx-row" style="margin: 5% !important">
        <div class="vx-col w-full">
          <vs-table width="100%" height="100%" :data="[1]" style="color: red">
            <template style="border: 1px solid #f8f8f8">
              <vs-th style="border: none; text-align: center">Etiket Adı</vs-th>
              <vs-th style="border: none; text-align: center">İşlem</vs-th>
            </template>

            <template>
              <tbody style="border: 1px solid #f8f8f8">
                <vs-tr style="border: 1px solid #f8f8f8">
                  <vs-td style="border: 1px solid #f8f8f8">
                    <h5>UCANTAY STANDART PALET ETİKETİ</h5>
                  </vs-td>

                  <vs-td style="border: 1px solid #f8f8f8">
                    <vs-button
                      color="success"
                      width="120px"
                      @click="
                        () => {
                          selectedEtiket = 'UcantayStandartPaletEtiketi';
                          yazdirStandart(selectedEtiketRow);
                        }
                      "
                    >Yazdır</vs-button>
                  </vs-td>
                </vs-tr>
                <vs-tr style="border: 1px solid #f8f8f8">
                  <vs-td style="border: 1px solid #f8f8f8">
                    <h5>HEDEF PALET ETİKETİ</h5>
                  </vs-td>

                  <vs-td style="border: 1px solid #f8f8f8">
                    <vs-button
                      color="success"
                      width="120px"
                      @click="
                        () => {
                          selectedEtiket = 'HedefStandarPaletEtiketi';
                          yazdirStandartHedef(selectedEtiketRow);
                        }
                      "
                    >Yazdır</vs-button>
                  </vs-td>
                </vs-tr>
                <vs-tr style="border: 1px solid #f8f8f8">
                  <vs-td style="border: 1px solid #f8f8f8">
                    <h5>LOGOSUZ STANDART PALET ETİKETİ</h5>
                  </vs-td>

                  <vs-td style="border: 1px solid #f8f8f8">
                    <vs-button
                      color="success"
                      width="120px"
                      @click="
                        () => {
                          selectedEtiket = 'LogosuzUcantayStandartPaletEtiketi';
                          yazdirStandart(selectedEtiketRow);
                        }
                      "
                    >Yazdır</vs-button>
                  </vs-td>
                </vs-tr>
              </tbody>
            </template>
          </vs-table>
        </div>
      </div>
    </vs-popup>
    <div class="vx-row" style="display: none">
      <div class="vx-col w-full">
        <qr-code
          style="display: none"
          :text="barcode.anlikQr"
          color="#ffffff"
          bg-color="#000000"
          error-level="L"
          ref="qrGenerator"
        ></qr-code>
        <qr-code
          style="display: none"
          :text="barcode.hedefQr"
          color="#ffffff"
          bg-color="#000000"
          error-level="L"
          ref="qrHedef"
        ></qr-code>
        <qr-code
          style="display: none"
          :text="barcode.serinoQr"
          color="#ffffff"
          bg-color="#000000"
          error-level="L"
          ref="serinoqrGenerator"
        ></qr-code>

        <barcode
          style="display: none"
          ref="barcodeGeneratorparti"
          :value="barcode.partiNo"
          tag="img"
          :options="{ format: 'CODE128' }"
        />
        <barcode
          style="display: none"
          ref="barcodeGeneratoreankod"
          :value="barcode.eankod"
          tag="img"
          :options="{ format: 'CODE128' }"
        />
        <barcode
          style="display: none"
          ref="barcodeGeneratoruretim"
          :value="barcode.uretimTarih"
          tag="img"
          :options="{ format: 'CODE128' }"
        />
        <barcode
          style="display: none"
          ref="barcodeGeneratorskt"
          :value="barcode.sktTarih"
          tag="img"
          :options="{ format: 'CODE128' }"
        />
        <barcode
          style="display: none"
          ref="barcodeGeneratortoplam"
          :value="barcode.toplabarkod"
          tag="img"
          :options="{ format: 'CODE128' }"
        />

        <barcode
          style="display: none"
          ref="altserinoqrGenerator"
          :value="barcode.altserinoQr"
          tag="img"
          :options="{ format: 'CODE128' }"
        />
      </div>
    </div>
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
import Datepicker from "vuejs-datepicker";
import DxDateBox from "devextreme-vue/date-box";
import { DxPopup } from "devextreme-vue/popup";
import { DxScrollView } from "devextreme-vue/scroll-view";
import _etiket from "../../components/etiket";
import VueQRCodeComponent from "vue-qr-generator";
import VueBarcode from "@chenfengyuan/vue-barcode";
import * as lang from "vuejs-datepicker/src/locale";
export default {
  components: {
    Datepicker,
    lang,
    VueQRCodeComponent,
    barcode: VueBarcode,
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
      languages: lang,
      format: "dd/MM/yyyy",
      anlikQr: "",
      partiNo: "bos",
      uretimTarih: "bos",
      sktTarih: "bos",
      barcodeValue: "",
      barcodeCode: "",
      yazdirPopup: false,
      selectedRow: [],
      selectedEtiket: "",
      selectedEtiketRow: [],
      filterBuilderPopupPosition: {
        of: window,
        at: "top",
        my: "top",
        offset: { y: 10 }
      },
      lotFormats: null,
      uretimBildir: {
        uretilenMik: 0,
        uretimYeterliStokMik: 0,
        urtDate: new Date(),
        sktDate: new Date(),
        rafomur: 0,
        lotNo: "",
        lotNoFormatli: "",
        lotFormat: "",
        iskartaMik: 0,
        iskartaKod: "",
        fireMik: 0
      },
      barcode: {
        anlikQr: "",
        partiNo: "bos",
        uretimTarih: "bos",
        sktTarih: "bos",
        barcodeValue: "",
        serinoQr: "",
        eankod: "bos",
        toplabarkod: "bos",
        altserinoQr: "",
        hedefQr: ""
      },
      pageSizes: [50, 100, 200, 500],
      dataSourceEtiket: new DataSource({
        store: new ArrayStore({
          data: null,
          key: "ID"
        })
      }),
      showStatusPopup: false,
      role: "ETIKETDEGERI",
      requestTip: {
        reftexT01: "ETIKETDEGERI",
        reftexT02: "",
        reftexT03: ""
      },
      Statutes: [],
      statuName: "",
      selected: "",
      koliPaletBarcode: "",
      PaletMusteriKod: "",
      seciliSatir: ""
    };
  },

  created() {},

  methods: {
    async saveStatus() {
      this.$vs.loading();
      this.showStatusPopup = false;
      this.$http
        .post("GenelAmacli/Create", this.requestTip)
        .then(response => {
          this.$vs.notify({
            title: "Başarılı",
            text: "İşlem Tipi kaydı başarılı.",
            color: "success",
            position: "top-center"
          });
          this.islemTipi();
          this.$vs.loading.close();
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
      this.requestTip.reftexT02 = "";
      this.requestTip.reftexT03 = "";
    },
    async removeTip(e) {
      this.showStatusPopup = false;
      this.$http
        .delete("GenelAmacli/Delete?id=" + e)
        .then(response => {
          this.$vs.notify({
            title: "Başarılı",
            text: "İşlem Tipi silindi.",
            color: "success",
            position: "top-center"
          });
          this.islemTipi();
        })
        .catch(error => {
          this.$vs.notify({
            title: "Hata",
            text: error.response.data,
            color: "danger",
            position: "top-center"
          });
          this.islemTipi();
        });
    },
    async islemTipi() {
      try {
        var response = await this.$http.get(
          "GenelAmacli/GetByRef01?ref01=" + this.role
        );
        if (response.status == 200) {
          this.Statutes = response.data;
        } else {
          this.$vs.notify({
            title: "Hata",
            text: response.data,
            color: "danger",
            position: "top-center"
          });
        }
      } catch (e) {
        this.$vs.notify({
          title: "Hata",
          text: "Bir sorun oluştu lütfen daha sonra tekrar deneyiniz.",
          color: "danger",
          position: "top-center"
        });
      }
    },
    detayEkle() {
      this.showStatusPopup = true;
    },
    //Ucantay Hedef Palet Etiketi
    async yazdirStandartHedef(selectedEtiketRow) {
      this.barcode.serinoQr = selectedEtiketRow.SERINO;
      this.barcode.eankod = selectedEtiketRow.EANKODU;
      this.barcode.sktTarih = selectedEtiketRow.SKT_TARIH;
      this.barcode.partiNo = selectedEtiketRow.LOTNUMBER;
      this.barcode.altserinoQr = selectedEtiketRow.ALTERNATIF_SERINO;

      this.barcode.hedefQr =
        selectedEtiketRow.EANKODU +
        "+" +
        selectedEtiketRow.ALTERNATIF_SERINO +
        "+" +
        selectedEtiketRow.LOTNUMBER +
        "+" +
        selectedEtiketRow.SKT_TARIH +
        "+" +
        selectedEtiketRow.SF_MIKTAR;
      this.yazdirPopup = false;

      var etiket = await this.etiketGetir(this.selectedEtiket);
      var printContent = await this.hedefstandartetiketeGonder(
        etiket,
        selectedEtiketRow
      );
      this.yazdirPopup = false;
      var disp_setting =
        "toolbar=no,location=no,directories=no,menubar=no, scrollbars=no,width=1000, height=1000";
      var myWindow = window.open("", "", disp_setting);
      myWindow.document.open();
      myWindow.document.write(printContent);
      myWindow.document.close();
      myWindow.focus();
    },
    hedefstandartetiketeGonder(etiket, data) {
      etiket = etiket.replaceAll(
        "@SERINO",
        this.$refs.serinoqrGenerator.$el.children[1].src
      );
      etiket = etiket.replaceAll(
        "@HEDEFQR",
        this.$refs.qrHedef.$el.children[1].src
      );

      if (this.barcode.eankod != "") {
        etiket = etiket.replaceAll(
          "@EANKOD",
          this.$refs.barcodeGeneratoreankod.$el.src
        );
      }
      if (this.barcode.partiNo != "") {
        etiket = etiket.replaceAll(
          "@PartiNoBarcode",
          this.$refs.barcodeGeneratorparti.$el.src
        );
      }
      if (this.barcode.sktTarih != "") {
        etiket = etiket.replaceAll(
          "@SKTTarihBarcode",
          this.$refs.barcodeGeneratorskt.$el.src
        );
      }
      etiket = etiket.replaceAll(
        "@ALTSERINO",
        this.$refs.altserinoqrGenerator.$el.src
      );

      var brutToplam = this.seciliSatir.AGIRLIK * data.SF_MIKTAR;

      etiket = etiket.replaceAll("@BRUT", brutToplam.toFixed(3));
      var netToplam = data.NET * data.SF_MIKTAR;

      etiket = etiket.replaceAll("@NET", netToplam.toFixed(3));
      etiket = etiket.replaceAll(
        "@MUSTERIURUNKODU",
        data.MUSTERIURUNKODU == null ? "" : data.MUSTERIURUNKODU
      );
      etiket = etiket.replaceAll("@SERITEXTNO", data.SERINO);
      etiket = etiket.replaceAll("@EVRAKNO", data.EVRAKNO);
      etiket = etiket.replaceAll("@SKT_TARIH", data.SKT_TARIH);
      etiket = etiket.replaceAll("@LOTNUMBER", data.LOTNUMBERFORMATLI);
      etiket = etiket.replaceAll("@MUSTERIADI", data.CARI_UNVAN);
      etiket = etiket.replaceAll("@ULKEAD", data.ULKEAD);
      etiket = etiket.replaceAll("@AD", data.AD);
      etiket = etiket.replaceAll("@KOD", data.KOD);
      etiket = etiket.replaceAll("@MPSMIKTAR", this.seciliSatir.UE_PLN_MIKTAR);
      etiket = etiket.replaceAll(
        "@SIPARISNO",
        this.seciliSatir.SIPARIS_NO == null ? "" : this.seciliSatir.SIPARIS_NO
      );
      etiket = etiket.replaceAll(
        "@SAAT",
        moment(new Date()).format("HH:mm:ss")
      );
      etiket = etiket.replaceAll(
        "@TARIH",
        moment(new Date()).format("DD/MM/YYYY")
      );
      etiket = etiket.replaceAll("@SKTTarih", data.SKT_TARIH);
      etiket = etiket.replaceAll("@PartiNo", data.LOTNUMBER);
      etiket = etiket.replaceAll("@MIKTAR", data.SF_MIKTAR);
      etiket = etiket.replaceAll("@BIRIM", data.SF_UNIT);
      etiket = etiket.replaceAll("@MPSNO", data.UE_NO);
      etiket = etiket.replaceAll("@SIRANO", data.SIRANO);
      return etiket;
    },
    //
    async etiketGetir(selectedEtiket) {
      var etiketAdi = selectedEtiket;
      var response = await this.$http.get("v1/User/GetLabel?key=" + etiketAdi);
      if (response.status == 200) {
        var etiketMetni = response.data.data.labelData;

        return etiketMetni;
      } else {
        return "HATA";
      }
    },
    etiketeGonder(etiket, data) {
      etiket = _etiket.etiketbarkodDoldur(
        etiket,
        data,
        this.$refs.qrGenerator.$el.children[1].src,
        this.$refs.barcodeGeneratorparti.$el.src,
        this.$refs.barcodeGeneratoruretim.$el.src,
        this.$refs.barcodeGeneratorskt.$el.src
      );
      return etiket;
    },
    //Müşteri ürün kodunu almak için ekstra listeleme sorgusu

    async paletYazdir(data) {
      var satir = data.data;

      this.selectedEtiketRow = satir;
      this.selectedEtiketRow.UE_NO = this.seciliSatir.UE_NO;
      this.selectedEtiketRow.ULKEAD = this.seciliSatir.ULKEAD;
      this.selectedEtiketRow.CARI_UNVAN = this.seciliSatir.CARI_UNVAN;
      this.PaletMusteriKod = this.seciliSatir.MUSTERIURUNKODU;
      this.selectedEtiketRow.MUSTERIURUNKODU = this.PaletMusteriKod;
      this.selectedEtiketRow.BRUT = this.seciliSatir.BRUT;
      this.selectedEtiketRow.NET = this.seciliSatir.NET;
      this.koliPaletBarcode = this.seciliSatir.EANKODU;
      this.selectedEtiketRow.EANKODU = this.koliPaletBarcode;

      this.yazdirPopup = true;
    },
    async yazdirStandart(selectedEtiketRow) {
      this.barcode.serinoQr = selectedEtiketRow.SERINO;
      this.barcode.eankod = selectedEtiketRow.EANKODU;
      this.barcode.sktTarih = selectedEtiketRow.SKT_TARIH;
      this.barcode.partiNo = selectedEtiketRow.LOTNUMBER;
      this.barcode.altserinoQr = selectedEtiketRow.ALTERNATIF_SERINO;
      this.yazdirPopup = false;

      var etiket = await this.etiketGetir(this.selectedEtiket);
      var printContent = await this.standartetiketeGonder(
        etiket,
        selectedEtiketRow
      );

      this.yazdirPopup = false;
      var disp_setting =
        "toolbar=no,location=no,directories=no,menubar=no, scrollbars=no,width=1000, height=1000";
      var myWindow = window.open("", "", disp_setting);
      myWindow.document.open();
      myWindow.document.write(printContent);
      myWindow.document.close();
      myWindow.focus();
    },
    standartetiketeGonder(etiket, data) {
      etiket = etiket.replaceAll(
        "@SERINO",
        this.$refs.serinoqrGenerator.$el.children[1].src
      );
      etiket = etiket.replaceAll(
        "@ALTSERINO",
        this.$refs.altserinoqrGenerator.$el.src
      );

      if (this.barcode.eankod != "") {
        etiket = etiket.replaceAll(
          "@EANKOD",
          this.$refs.barcodeGeneratoreankod.$el.src
        );
      }
      if (this.barcode.partiNo != "") {
        etiket = etiket.replaceAll(
          "@PartiNoBarcode",
          this.$refs.barcodeGeneratorparti.$el.src
        );
      }
      if (this.barcode.sktTarih != "") {
        etiket = etiket.replaceAll(
          "@SKTTarihBarcode",
          this.$refs.barcodeGeneratorskt.$el.src
        );
      }
      var brutToplam = this.seciliSatir.AGIRLIK * data.SF_MIKTAR;

      etiket = etiket.replaceAll("@BRUT", brutToplam.toFixed(3));
      var netToplam = data.NET * data.SF_MIKTAR;

      etiket = etiket.replaceAll("@NET", netToplam.toFixed(3));
      etiket = etiket.replaceAll(
        "@MUSTERIURUNKODU",
        data.MUSTERIURUNKODU == null ? "" : data.MUSTERIURUNKODU
      );
      etiket = etiket.replaceAll("@SERITEXTNO", data.SERINO);
      etiket = etiket.replaceAll("@EVRAKNO", data.EVRAKNO);
      etiket = etiket.replaceAll("@SKT_TARIH", data.SKT_TARIH);
      etiket = etiket.replaceAll("@LOTNUMBER", data.LOTNUMBERFORMATLI);
      etiket = etiket.replaceAll("@MUSTERIADI", data.CARI_UNVAN);
      etiket = etiket.replaceAll("@ULKEAD", data.ULKEAD);
      etiket = etiket.replaceAll("@AD", data.AD);
      etiket = etiket.replaceAll("@KOD", data.KOD);
      etiket = etiket.replaceAll("@MPSMIKTAR", this.seciliSatir.UE_PLN_MIKTAR);
      etiket = etiket.replaceAll(
        "@SIPARISNO",
        this.seciliSatir.SIPARIS_NO == null ? "" : this.seciliSatir.SIPARIS_NO
      );
      etiket = etiket.replaceAll(
        "@SAAT",
        moment(new Date()).format("HH:mm:ss")
      );
      etiket = etiket.replaceAll(
        "@TARIH",
        moment(new Date()).format("DD/MM/YYYY")
      );
      etiket = etiket.replaceAll("@SKTTarih", data.SKT_TARIH);
      etiket = etiket.replaceAll("@PartiNo", data.LOTNUMBER);
      etiket = etiket.replaceAll("@MIKTAR", data.SF_MIKTAR);
      etiket = etiket.replaceAll("@BIRIM", data.SF_UNIT);
      etiket = etiket.replaceAll("@MPSNO", data.UE_NO);
      etiket = etiket.replaceAll("@SIRANO", data.SIRANO);
      return etiket;
    },

    async listele(tip) {
      this.tabActive = false;

      if (
        (this.barcodeCode == "" || this.barcodeCode == null) &&
        tip == "BARKOD"
      ) {
        notify("Lütfen Barkod Okutunuz", "error", 2000);
        return;
      }
      this.dataSource = new DataSource({
        store: new ArrayStore({
          data: null
        })
      });

      var request = {
        queryKey: "LogoOperasyonBildirimBarkodCikis",
        args: [
          {
            key: "@KRITER1",
            value: this.barcodeCode.toString()
          },
          {
            key: "@KRITER2",
            value: tip
          }
        ]
      };

      this.$http
        .post("v1/Dynamic/GetAllWithParams", request)
        .then(response => {
          this.$vs.loading.close();
          if (response.status == 200) {
            notify("Listeleme Başarılı", "success", 1500);
            var satirlar = JSON.parse(response.data.data.dataJson);

            this.seciliSatir = satirlar[0];

            this.etiketlistele();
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
    },
    async etiketlistele() {
      if (this.barcodeCode == null || this.barcodeCode == "") {
        notify("Lütfen Evrak Detayı Seçiniz !", "error", 1200);
        return;
      }
      this.dataSourceEtiket = new DataSource({
        store: new ArrayStore({
          data: null,
          key: "ID"
        })
      });

      this.$vs.loading();
      this.kriterler1 = {
        metin1: this.barcodeCode,
        queryKey: "UretimFisleriListele"
      };
      await this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then(response => {
          this.$vs.loading.close();
          if (response.status == 200) {
            this.$vs.notify({
              title: "Başarılı",
              text: "İşlem Başarılı.",
              color: "success",
              position: "top-center"
            });
            var satirlar = JSON.parse(response.data.data.dataJson);
            satirlar.forEach(or => {
              this.dataSourceEtiket
                .store()
                .insert(or)
                .then(() => this.dataSourceEtiket.reload());
            });
          }
        })
        .catch(error => {
          this.$vs.loading.close();
          this.$vs.notify({
            title: "Hata",
            text: error.message,
            color: "danger",
            position: "top-center"
          });
        });
    },

    async etiketGetir(selectedEtiket) {
      var etiketAdi = selectedEtiket;
      var response = await this.$http.get("v1/User/GetLabel?key=" + etiketAdi);
      if (response.status == 200) {
        var etiketMetni = response.data.data.labelData;

        return etiketMetni;
      } else {
        return "HATA";
      }
    },
    async lotFormatCikis() {
      this.uretimBildir.lotNo =
        this.dayOfTheYear(this.uretimBildir.urtDate) +
        "." +
        moment(this.uretimBildir.urtDate).format("YY");

      if (this.uretimBildir.lotFormat == "TLS01") {
        this.uretimBildir.lotNoFormatli =
          "Lot: " +
          this.dayOfTheYear(this.uretimBildir.urtDate) +
          "." +
          moment(this.uretimBildir.urtDate).format("YY") +
          " TETT: " +
          moment(this.uretimBildir.sktDate).format("DD/MM/YYYY");
      }
      if (this.uretimBildir.lotFormat == "TLS02") {
        this.uretimBildir.lotNoFormatli =
          "Lot: " +
          this.dayOfTheYear(this.uretimBildir.urtDate) +
          "." +
          moment(this.uretimBildir.urtDate).format("YY") +
          " URT: " +
          moment(this.uretimBildir.urtDate).format("DD/MM/YYYY") +
          " TETT: " +
          moment(this.uretimBildir.sktDate).format("DD/MM/YYYY");
      }
      if (this.uretimBildir.lotFormat == "TLS03") {
        this.uretimBildir.lotNoFormatli =
          "Lot: " +
          this.dayOfTheYear(this.uretimBildir.urtDate) +
          "." +
          moment(this.uretimBildir.urtDate).format("YY") +
          " BB: " +
          moment(this.uretimBildir.sktDate).format("DD/MM/YYYY");
      }
      if (this.uretimBildir.lotFormat == "TLS04") {
        this.uretimBildir.lotNoFormatli =
          "Lot: " +
          this.dayOfTheYear(this.uretimBildir.urtDate) +
          "." +
          moment(this.uretimBildir.urtDate).format("YY") +
          " PD: " +
          moment(this.uretimBildir.urtDate).format("DD/MM/YYYY") +
          " BB: " +
          moment(this.uretimBildir.sktDate).format("DD/MM/YYYY");
      }
      if (this.uretimBildir.lotFormat == "TLS05") {
        this.uretimBildir.lotNoFormatli =
          "Lot: " +
          this.dayOfTheYear(this.uretimBildir.urtDate) +
          "." +
          moment(this.uretimBildir.urtDate).format("YY") +
          " PD: " +
          moment(this.uretimBildir.urtDate).format("DD/MM/YYYY") +
          " ED: " +
          moment(this.uretimBildir.sktDate).format("DD/MM/YYYY");
      }
      if (this.uretimBildir.lotFormat == "TLS06") {
        this.uretimBildir.lotNoFormatli =
          "L: " +
          this.dayOfTheYear(this.uretimBildir.urtDate) +
          "." +
          moment(this.uretimBildir.urtDate).format("YY") +
          " BB: " +
          moment(this.uretimBildir.sktDate).format("MM/DD/YYYY");
      }
      if (this.uretimBildir.lotFormat == "TLS07") {
        this.uretimBildir.lotNoFormatli =
          "L: " +
          this.dayOfTheYear(this.uretimBildir.urtDate) +
          "." +
          moment(this.uretimBildir.urtDate).format("YY");
      }
      if (this.uretimBildir.lotFormat == "TLS09") {
        this.uretimBildir.lotNoFormatli =
          "L: " +
          this.dayOfTheYear(this.uretimBildir.urtDate) +
          "." +
          moment(this.uretimBildir.urtDate).format("YY") +
          " BBD: " +
          moment(this.uretimBildir.sktDate).format("DD/MM/YYYY");
      }
      if (this.uretimBildir.lotFormat == "TLS10") {
        this.uretimBildir.lotNoFormatli = "Tanımsız";
      }
      if (this.uretimBildir.lotFormat == "TLS11") {
        this.uretimBildir.lotNoFormatli =
          "L: 0" +
          moment(this.uretimBildir.urtDate).format("MM") +
          " BBE: " +
          moment(this.uretimBildir.sktDate).format("MM.YYYY");
      }

      if (this.uretimBildir.lotFormat == "TLS12") {
        this.uretimBildir.lotNoFormatli =
          "Lot: " +
          this.dayOfTheYear(this.uretimBildir.urtDate) +
          "." +
          moment(this.uretimBildir.urtDate).format("YY") +
          " Mindestens Haltbar Bis Ende: " +
          moment(this.uretimBildir.sktDate).format("MM.YYYY");
      }

      if (this.uretimBildir.lotFormat == "TLS13") {
        this.uretimBildir.lotNoFormatli =
          "Lot: " +
          this.dayOfTheYear(this.uretimBildir.urtDate) +
          "." +
          moment(this.uretimBildir.urtDate).format("YY") +
          " Mindestens Haltbar Bis: " +
          moment(this.uretimBildir.sktDate).format("DD.MM.YYYY");
      }
      if (this.uretimBildir.lotFormat == "TLS14") {
        this.uretimBildir.lotNoFormatli =
          "L: " + moment(this.uretimBildir.sktDate).format("MMM/DD/YYYY");
      }
      if (this.uretimBildir.lotFormat == "TLS15") {
        this.uretimBildir.lotNoFormatli =
          " E.D " +
          moment(this.uretimBildir.sktDate).format("DD/MM/YYYY") +
          " L.N: " +
          this.dayOfTheYear(this.uretimBildir.urtDate) +
          "/" +
          moment(this.uretimBildir.sktDate).format("YY");
      }
    },
    changeDate() {
      this.uretimBildir.sktDate = new Date(
        this.uretimBildir.urtDate.getTime() +
          this.uretimBildir.rafomur * 30 * 24 * 60 * 60 * 1000
      );

      this.lotFormatCikis();
    },
    changeDateSKT() {
      this.lotFormatCikis();
    },
    dayOfTheYear(date) {
      var datesay = Math.floor(
        (date - new Date(date.getFullYear(), 0, 0)) / 1000 / 60 / 60 / 24
      );
      return ("000" + datesay).substr(-3);
    },
    async lotformatgetir() {
      this.kriterler1 = {
        queryKey: "UcantayLotFormat"
      };
      await this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then(response => {
          var satirlar = JSON.parse(response.data.data.dataJson);
          this.lotFormats = satirlar;
        });
    }
  }
};
</script> 
