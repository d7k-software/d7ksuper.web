<template>
  <div class="hello">
    <vs-tabs vs-alignment="fixed" alignment="fixed">
      <vs-tab vs-label="Profile" label="Koli Etiketleri" vs-icon="account_circle">
        <div class="vx-row w-full">
          <div class="vx-col w-full lg:w-3/12">
            <vx-input-group
              class="mb-base"
              prependClasses="border border-solid border-grey border-r-0"
            >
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
            <vs-button class="w-full" @click="barcodeSearch('BARKOD')" color="success">Ara</vs-button>
          </div>
          <div class="vx-col w-full lg:w-1/12" style="float: right;margin-top:20px">
            <vs-button class="w-full" @click="listele('ACIKISLER')">Açık İşler</vs-button>
          </div>
          <div class="vx-col w-full lg:w-2/12" style="float: right;margin-top:20px">
            <vs-button color="warning" class="w-full" @click="detayEkle">Etiket Değeri Tanımla</vs-button>
          </div>
          <div class="vx-col w-full lg:w-5/12" style="float: right"></div>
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
              <DxEditing :allow-updating="false" :allow-adding="false" :allow-deleting="false" />
              <DxColumn data-field="ID" caption="ID" :visible="false" sort-order="desc" />

              <DxColumn data-field="ISEMRI_NO" caption="Üretim Emri" />
              <DxColumn data-field="SIPARIS_NO" caption="Sİpariş No" />
              <DxColumn data-field="ANA_URUN_KODU" caption="Kod" />
              <DxColumn data-field="ANA_URUN_ACIK" caption="Ad" />
              <DxColumn data-field="IS_ISTASYONU" caption="İş İstasyonu" />
              <DxColumn
                data-field="UE_PLN_MIKTAR"
                caption="İş Emri Miktarı"
                :width="120"
                format="#,##0"
                data-type="number"
              />
              <DxColumn
                data-field="URETIM_MIKTARI"
                caption="Üretilen Miktar"
                :width="120"
                format="#,##0"
                data-type="number"
              />
              <DxColumn
                data-field="BAKIYE_MIKTAR"
                caption="Bakiye Miktar"
                :width="120"
                format="#,##0"
                data-type="number"
              />
              <DxColumn
                :width="90"
                data-field="UE_TARIH"
                :visible="true"
                caption="UE Tarih"
                :allow-editing="false"
                data-type="date"
              ></DxColumn>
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
                    @click="koliYazdir(data)"
                  >
                    <vx-tooltip text="Yazdır" style="text-align: center; margin: auto">
                      <vs-avatar style="height: 100%" icon-pack="feather" icon="icon-printer" />
                    </vx-tooltip>
                  </vs-button>
                </div>
              </template>
            </DxDataGrid>
          </div>
        </div>
      </vs-tab>
      <vs-tab vs-label="Profile" label="Palet Etiketleri" vs-icon="account_circle">
        <PaletEtiketi></PaletEtiketi>
      </vs-tab>
    </vs-tabs>
    <vs-popup
      class="holamundo"
      title="Uyarı"
      height="auto"
      :active.sync="koliyazdirPopup"
      fullscreen
    >
      <div class="vx-row">
        <div class="vx-col sm:w-2/12 w-full">
          <span>Üretim Tarih</span>
          <datepicker
            style="margin-bottom: 20px"
            v-model="uretimBildir.urtDate"
            :language="languages.tr"
            :format="format"
            @input="changeDate()"
            monday-first
          ></datepicker>
        </div>
        <div class="vx-col sm:w-2/12 w-full">
          <span>Raf Ömrü (Ay)</span>
          <vs-input class="w-full" type="number" v-model="uretimBildir.rafomur" />
        </div>
        <div class="vx-col sm:w-2/12 w-full">
          <span>SKT Tarih</span>
          <datepicker
            style="margin-bottom: 20px"
            v-model="uretimBildir.sktDate"
            :language="languages.tr"
            @input="changeDateSKT()"
            :format="format"
            monday-first
          ></datepicker>
        </div>
        <div class="vx-col sm:w-4/12 w-full">
          <vs-select
            autocomplete
            class="selectExample"
            label="Lot Formatı"
            @change="lotFormatCikis()"
            v-model="uretimBildir.lotFormat"
            width="100%"
          >
            <vs-select-item
              :key="index"
              :value="item.KOD"
              :text="item.KOD + ' - ' + item.AD"
              v-for="(item, index) in lotFormats"
            />
          </vs-select>
        </div>
        <div class="vx-col sm:w-2/12 w-full">
          <span>Lot No</span>
          <vs-input class="w-full" v-model="uretimBildir.lotNo" />
        </div>
        <div class="vx-col sm:w-4/12 w-full">
          <span>Lot Number formatlı</span>
          <vs-input class="w-full" v-model="uretimBildir.lotNoFormatli" />
        </div>
      </div>
      <div class="vx-row" style="margin: 5% !important">
        <div class="vx-col w-full">
          <vs-table width="100%" height="100%" :data="[1, 2, 3, 4]" style="color: red">
            <template style="border: 1px solid #f8f8f8">
              <vs-th style="border: none; text-align: center">Etiket Adı</vs-th>
              <vs-th style="border: none; text-align: center">İşlem</vs-th>
            </template>

            <template>
              <tbody style="border: 1px solid #f8f8f8">
                <vs-tr style="border: 1px solid #f8f8f8">
                  <vs-td style="border: 1px solid #f8f8f8">
                    <h5>UCANTAY STANDART KOLİ ETİKETİ KÜÇÜK 10X6</h5>
                  </vs-td>

                  <vs-td style="border: 1px solid #f8f8f8">
                    <vs-button
                      color="success"
                      width="120px"
                      @click="
                        () => {
                          selectedEtiket = 'UcantayYazdirKoliKucuk';
                          yazdirKoliStandart(selectedEtiketRow);
                        }
                      "
                    >Yazdır</vs-button>
                  </vs-td>
                </vs-tr>
                <vs-tr style="border: 1px solid #f8f8f8">
                  <vs-td style="border: 1px solid #f8f8f8">
                    <h5>UCANTAY STANDART KOLİ ETİKETİ</h5>
                  </vs-td>

                  <vs-td style="border: 1px solid #f8f8f8">
                    <vs-button
                      color="success"
                      width="120px"
                      @click="
                        () => {
                          selectedEtiket = 'UcantayYazdirKoliStandart';
                          yazdirKoliStandart(selectedEtiketRow);
                        }
                      "
                    >Yazdır</vs-button>
                  </vs-td>
                </vs-tr>
                <vs-tr style="border: 1px solid #f8f8f8">
                  <vs-td style="border: 1px solid #f8f8f8">
                    <h5>UCANTAY AHUDUDU KOLİ ETİKETİ</h5>
                  </vs-td>

                  <vs-td style="border: 1px solid #f8f8f8">
                    <vs-button
                      color="success"
                      width="120px"
                      @click="
                        () => {
                          selectedEtiket = 'UcantayAhududuKoliEtiketi';
                          yazdirKoliAhududu(selectedEtiketRow);
                        }
                      "
                    >Yazdır</vs-button>
                  </vs-td>
                </vs-tr>
                <vs-tr style="border: 1px solid #f8f8f8">
                  <vs-td style="border: 1px solid #f8f8f8">
                    <h5>UCANTAY BÖĞÜRTLEN KOLİ ETİKETİ</h5>
                  </vs-td>

                  <vs-td style="border: 1px solid #f8f8f8">
                    <vs-button
                      color="success"
                      width="120px"
                      @click="
                        () => {
                          selectedEtiket = 'UcantayBogurtlenKoliEtiketi';
                          yazdirKoliBogurtlen(selectedEtiketRow);
                        }
                      "
                    >Yazdır</vs-button>
                  </vs-td>
                </vs-tr>
                <vs-tr style="border: 1px solid #f8f8f8">
                  <vs-td style="border: 1px solid #f8f8f8">
                    <h5>UCANTAY HANGTAG KOLİ ETİKETİ</h5>
                  </vs-td>

                  <vs-td style="border: 1px solid #f8f8f8">
                    <vs-button
                      color="success"
                      width="120px"
                      @click="
                        () => {
                          selectedEtiket = 'UcantayKoliHangtag';
                          yazdirHangtag(selectedEtiketRow);
                        }
                      "
                    >Yazdır</vs-button>
                  </vs-td>
                </vs-tr>
                <vs-tr style="border: 1px solid #f8f8f8">
                  <vs-td style="border: 1px solid #f8f8f8">
                    <h5>UCANTAY MSI/JGI KOLİ ETİKETİ</h5>
                  </vs-td>

                  <vs-td style="border: 1px solid #f8f8f8">
                    <vs-button
                      color="success"
                      width="120px"
                      @click="
                        () => {
                          selectedEtiket = 'UcantayKoliMSI';
                          yazdirMsiJgi(selectedEtiketRow);
                        }
                      "
                    >Yazdır</vs-button>
                  </vs-td>
                </vs-tr>
                <vs-tr style="border: 1px solid #f8f8f8">
                  <vs-td style="border: 1px solid #f8f8f8">
                    <h5>LOGOSUZ STANDART KOLİ ETİKETİ</h5>
                  </vs-td>

                  <vs-td style="border: 1px solid #f8f8f8">
                    <vs-button
                      color="success"
                      width="120px"
                      @click="
                        () => {
                          selectedEtiket = 'UcantayYazdirKoliStandartLogosuz';
                          yazdirKoliStandart(selectedEtiketRow);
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
    <vs-popup class="holamundo" title="İşlem Tipi Ekle" :active.sync="showStatusPopup">
      <div id="data-list-list-view" class="data-list-container">
        <div class="vx-row mb-6">
          <div class="vx-col sm:w-1/3 w-full">
            <label>Logodan Gelecek</label>
            <vs-input class="w-full" placeholder="Logodaki Değeri" v-model="requestTip.reftexT02" />
          </div>
          <div class="vx-col sm:w-1/3 w-full">
            <label>Etikete Yazılacak</label>
            <vs-input class="w-full" placeholder="Etiket Değeri" v-model="requestTip.reftexT03" />
          </div>
          <div class="vx-col sm:w-1/3 w-full">
            <vs-button
              class="mr-3 mb-2"
              width="100%"
              style="float: right;margin-top:20px"
              @click="saveStatus()"
            >Kaydet</vs-button>
          </div>
        </div>
        <vs-table
          ref="table"
          width="100%"
          height="80%"
          single
          v-model="selected"
          max-items="6"
          pagination
          :data="Statutes"
        >
          <template slot="thead">
            <vs-th sort-key="id">Logodan Gelen</vs-th>
            <vs-th sort-key="name">Etikete Yazılacak</vs-th>
            <vs-th sort-key="id">İşlem</vs-th>
          </template>

          <template slot-scope="{ data }">
            <tbody>
              <vs-tr :data="tr" :key="indextr" v-for="(tr, indextr) in data">
                <vs-td>
                  <p class="product-category">{{ tr.reftexT02 }}</p>
                </vs-td>

                <vs-td>
                  <p class="product-category">{{ tr.reftexT03 }}</p>
                </vs-td>
                <vs-td>
                  <vx-tooltip text="Durum Sil">
                    <vs-button
                      style="margin-left: 5px"
                      radius
                      color="danger"
                      type="filled"
                      icon-pack="feather"
                      icon="icon-trash"
                      @click="removeTip(tr.id)"
                    ></vs-button>
                  </vx-tooltip>
                </vs-td>
              </vs-tr>
            </tbody>
          </template>
        </vs-table>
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
import PaletEtiketi from "./paletEtiketiYazdir.vue";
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
    DatePicker,
    PaletEtiketi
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
      koliyazdirPopup: false,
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
        toplabarkod: "bos"
      },
      pageSizes: [50, 100, 200, 500],
      dataSource: new DataSource({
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
      selected: ""
    };
  },

  created() {
    this.lotformatgetir();
    this.islemTipi();
  },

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
    async yazdir(selectedRow) {
      this.anlikQr = selectedRow.AD;
      this.partiNo = selectedRow.PARTINO;
      this.uretimTarih = selectedRow.URETIMTARIH;
      this.sktTarih = selectedRow.SKTTARIH;
      this.barcodeValue = selectedRow.SKTTARIH;
      var etiket = await this.etiketGetir(this.selectedEtiket);
      var printContent = await this.etiketeGonder(etiket, selectedRow);
      this.yazdirPopup = false;
      var disp_setting =
        "toolbar=no,location=no,directories=no,menubar=no, scrollbars=no,width=1000, height=1000";
      var myWindow = window.open("", "", disp_setting);
      myWindow.document.open();
      myWindow.document.write(printContent);
      myWindow.document.close();
      myWindow.focus();
    },
    async listele(tip) {
      this.$vs.loading();
      this.dataSource = new DataSource({
        store: new ArrayStore({
          data: null,
          key: "ID"
        })
      });

      var request = {
        queryKey: "LogoOperasyonBildirimBarkodCikis",
        args: [
          {
            key: "@KRITER1",
            value: ""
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
          if (response.status == 200) {
            notify("Listeleme Başarılı", "success", 1500);
            this.$vs.loading.close();
            var satirlar = JSON.parse(response.data.data.dataJson);

            satirlar.forEach(or => {
              this.dataSource
                .store()
                .insert(or)
                .then(() => this.dataSource.reload());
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
    },
    async barcodeSearch(tip) {
      this.$vs.loading();
      this.dataSource = new DataSource({
        store: new ArrayStore({
          data: null,
          key: "ID"
        })
      });

      var request = {
        queryKey: "LogoOperasyonBildirimBarkodCikis",
        args: [
          {
            key: "@KRITER1",
            value: this.barcodeCode.trim()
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
          if (response.status == 200) {
            this.$vs.loading.close();
            notify("Listeleme Başarılı", "success", 1500);
            this.barcodeCode = "";
            var satirlar = JSON.parse(response.data.data.dataJson);

            satirlar.forEach(or => {
              this.dataSource
                .store()
                .insert(or)
                .then(() => this.dataSource.reload());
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
    },
    async koliYazdir(data) {
      var satir = data.data;

      this.uretimBildir.rafomur = satir.RAF_OMRU;
      this.uretimBildir.lotFormat = null;
      this.uretimBildir.lotNo = "";
      this.uretimBildir.lotNoFormatli = "";

      this.kriterler1 = {
        metin1: satir.JOBNO,
        queryKey: "OperasyonBildirimTLSGetir"
      };
      await this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then(response => {
          var satirlar = JSON.parse(response.data.data.dataJson);
          if (satirlar.length > 0) {
            this.uretimBildir.lotFormat = satirlar[0].TLSKOD.trim();
          }
          if (
            this.uretimBildir.lotFormat == null ||
            this.uretimBildir.lotFormat == ""
          ) {
            this.uretimBildir.lotFormat = satir.TLSKOD;
          }
        });
      this.changeDate();
      this.selectedEtiketRow = satir;
      this.selectedEtiketRow.UE_NO = satir.UE_NO;
      this.selectedEtiketRow.ULKEAD = satir.ULKEAD;
      this.selectedEtiketRow.CARI_UNVAN = satir.CARI_UNVAN;
      this.selectedEtiketRow.MUSTERIURUNKODU = satir.MUSTERIURUNKODU;
      this.selectedEtiketRow.BRUT = satir.BRUT;
      this.selectedEtiketRow.NET = satir.NET;
      this.selectedEtiketRow.EANKODU = satir.KOLI_BARKODU;
      this.koliyazdirPopup = true;
    },
    async yazdirKoliStandart(selectedEtiketRow) {
      if (
        this.uretimBildir.lotFormat == null ||
        this.uretimBildir.lotFormat == ""
      ) {
        notify("Lütfen lot Formatı Seçiniz !", "error", 1200);
        return;
      }

      this.barcode.serinoQr = selectedEtiketRow.EANKODU;
      this.barcode.eankod = selectedEtiketRow.EANKODU;

      this.barcode.toplabarkod =
        selectedEtiketRow.KOLI_BARKODU +
        this.uretimBildir.lotNo.replaceAll(".", "") +
        moment(this.uretimBildir.sktDate)
          .format("DD/MM/YYYY")
          .replaceAll("/", "")
          .substr(-6);

      var etiket = await this.etiketGetir(this.selectedEtiket);
      var printContent = await this.standartkolietiketeGonder(
        etiket,
        selectedEtiketRow
      );
      this.koliyazdirPopup = false;
      var disp_setting =
        "toolbar=no,location=no,directories=no,menubar=no, scrollbars=no,width=1000, height=1000";
      var myWindow = window.open("", "", disp_setting);
      myWindow.document.open();
      myWindow.document.write(printContent);
      myWindow.document.close();
      myWindow.focus();
    },
    standartkolietiketeGonder(etiket, data) {
      etiket = etiket.replaceAll(
        "@SERINO",
        this.$refs.serinoqrGenerator.$el.children[1].src
      );
      if (this.barcode.eankod != "") {
        etiket = etiket.replaceAll(
          "@EANKOD",
          this.$refs.barcodeGeneratoreankod.$el.src
        );
      }
      etiket = etiket.replaceAll(
        "@TOPLABARKOD",
        this.$refs.barcodeGeneratortoplam.$el.src
      );
      etiket = etiket.replaceAll(
        "@BRUT",
        data.AGIRLIK == null ? "" : data.AGIRLIK
      );
      etiket = etiket.replaceAll(
        "@BIRIM",
        data.BIRIM == null ? "" : data.BIRIM
      );
      etiket = etiket.replaceAll("@NET", data.NET == null ? "" : data.NET);
      etiket = etiket.replaceAll(
        "@MUSTERIURUNKODU",
        data.MUSTERIURUNKODU == null ? "" : data.MUSTERIURUNKODU
      );
      etiket = etiket.replaceAll(
        "@SKT_TARIH",
        moment(this.uretimBildir.sktDate).format("YYYY/MM/DD")
      );
      etiket = etiket.replaceAll("@LOTNUMBER", this.uretimBildir.lotNoFormatli);
      etiket = etiket.replaceAll("@MUSTERIADI", data.CARI_UNVAN);
      etiket = etiket.replaceAll("@ULKEAD", data.ULKEAD);
      etiket = etiket.replaceAll("@AD", data.ANA_URUN_ACIK);
      etiket = etiket.replaceAll("@KOD", data.ANA_URUN_KODU);

      this.Statutes.forEach(s => {
        if (data.EXPCTGNO == s.reftexT02) {
          etiket = etiket.replaceAll("@KGR", s.reftexT03);
        }
      });

      etiket = etiket.replaceAll(
        "@KGR",
        data.EXPCTGNO == null ? "" : data.EXPCTGNO
      );
      etiket = etiket.replaceAll(
        "@SAAT",
        moment(new Date()).format("HH:mm:ss")
      );
      etiket = etiket.replaceAll("@MPSNO", data.UE_NO);
      return etiket;
    },

    async yazdirKoliAhududu(selectedEtiketRow) {
      if (
        this.uretimBildir.lotFormat == null ||
        this.uretimBildir.lotFormat == ""
      ) {
        notify("Lütfen lot Formatı Seçiniz !", "error", 1200);
        return;
      }
      this.barcode.serinoQr = selectedEtiketRow.EANKODU;
      this.barcode.eankod = selectedEtiketRow.EANKODU;

      var etiket = await this.etiketGetir(this.selectedEtiket);
      var printContent = await this.ahududukolietiketeGonder(
        etiket,
        selectedEtiketRow
      );
      this.koliyazdirPopup = false;
      var disp_setting =
        "toolbar=no,location=no,directories=no,menubar=no, scrollbars=no,width=1000, height=1000";
      var myWindow = window.open("", "", disp_setting);
      myWindow.document.open();
      myWindow.document.write(printContent);
      myWindow.document.close();
      myWindow.focus();
    },
    ahududukolietiketeGonder(etiket, data) {
      etiket = etiket.replaceAll(
        "@SERINO",
        this.$refs.serinoqrGenerator.$el.children[1].src
      );
      etiket = etiket.replaceAll(
        "@EANKOD",
        this.$refs.barcodeGeneratoreankod.$el.src
      );
      etiket = etiket.replaceAll(
        "@BRUT",
        data.AGIRLIK == null ? "" : data.AGIRLIK
      );
      etiket = etiket.replaceAll("@NET", data.NET);
      etiket = etiket.replaceAll("@MUSTERIURUNKODU", data.MUSTERIURUNKODU);
      etiket = etiket.replaceAll(
        "@SKT_TARIH",
        moment(this.uretimBildir.sktDate).format("DD/MM/YYYY")
      );
      etiket = etiket.replaceAll("@LOTNUMBER", this.uretimBildir.lotNo);
      etiket = etiket.replaceAll("@MUSTERIADI", data.CARI_UNVAN);
      etiket = etiket.replaceAll("@ULKEAD", data.ULKEAD);
      etiket = etiket.replaceAll("@AD", data.ANA_URUN_ACIK);
      etiket = etiket.replaceAll("@KOD", data.ANA_URUN_KODU);
      etiket = etiket.replaceAll(
        "@SAAT",
        moment(new Date()).format("HH:mm:ss")
      );
      etiket = etiket.replaceAll("@MPSNO", data.UE_NO);
      return etiket;
    },

    async yazdirKoliBogurtlen(selectedEtiketRow) {
      this.barcode.serinoQr = selectedEtiketRow.EANKODU;
      this.barcode.eankod = selectedEtiketRow.EANKODU;

      var etiket = await this.etiketGetir(this.selectedEtiket);
      var printContent = await this.bogurtlenkolietiketeGonder(
        etiket,
        selectedEtiketRow
      );
      this.koliyazdirPopup = false;
      var disp_setting =
        "toolbar=no,location=no,directories=no,menubar=no, scrollbars=no,width=1000, height=1000";
      var myWindow = window.open("", "", disp_setting);
      myWindow.document.open();
      myWindow.document.write(printContent);
      myWindow.document.close();
      myWindow.focus();
    },
    bogurtlenkolietiketeGonder(etiket, data) {
      etiket = etiket.replaceAll(
        "@SERINO",
        this.$refs.serinoqrGenerator.$el.children[1].src
      );
      etiket = etiket.replaceAll(
        "@EANKOD",
        this.$refs.barcodeGeneratoreankod.$el.src
      );
      etiket = etiket.replaceAll(
        "@BRUT",
        data.AGIRLIK == null ? "" : data.AGIRLIK
      );
      etiket = etiket.replaceAll(
        "@BIRIM",
        data.BIRIM == null ? "" : data.BIRIM
      );
      etiket = etiket.replaceAll("@NET", data.NET);
      etiket = etiket.replaceAll("@MUSTERIURUNKODU", data.MUSTERIURUNKODU);
      etiket = etiket.replaceAll(
        "@SKT_TARIH",
        moment(this.uretimBildir.sktDate).format("DD/MM/YYYY")
      );
      etiket = etiket.replaceAll("@LOTNUMBER", this.uretimBildir.lotNo);
      etiket = etiket.replaceAll("@MUSTERIADI", data.CARI_UNVAN);
      etiket = etiket.replaceAll("@ULKEAD", data.ULKEAD);
      etiket = etiket.replaceAll("@AD", data.ANA_URUN_ACIK);
      etiket = etiket.replaceAll("@KOD", data.ANA_URUN_KODU);
      etiket = etiket.replaceAll(
        "@SAAT",
        moment(new Date()).format("HH:mm:ss")
      );
      etiket = etiket.replaceAll("@MPSNO", data.UE_NO);
      return etiket;
    },

    async yazdirHangtag(selectedEtiketRow) {
      this.barcode.eankod = selectedEtiketRow.EANKODU;

      var etiket = await this.etiketGetir(this.selectedEtiket);
      var printContent = await this.hangtagkolietiketeGonder(
        etiket,
        selectedEtiketRow
      );
      this.koliyazdirPopup = false;
      var disp_setting =
        "toolbar=no,location=no,directories=no,menubar=no, scrollbars=no,width=1000, height=1000";
      var myWindow = window.open("", "", disp_setting);
      myWindow.document.open();
      myWindow.document.write(printContent);
      myWindow.document.close();
      myWindow.focus();
    },
    hangtagkolietiketeGonder(etiket, data) {
      if (this.barcode.eankod != "") {
        etiket = etiket.replaceAll(
          "@EANKOD",
          this.$refs.barcodeGeneratoreankod.$el.src
        );
      }

      etiket = etiket.replaceAll("@MUSTERIURUNKODU", data.MUSTERIURUNKODU);
      etiket = etiket.replaceAll(
        "@SKT_TARIH",
        moment(this.uretimBildir.sktDate).format("DD.MM.YYYY")
      );
      etiket = etiket.replaceAll("@LOTNUMBER", this.uretimBildir.lotNo);

      etiket = etiket.replaceAll("@AD", data.ANA_URUN_ACIK);
      etiket = etiket.replaceAll("@KOD", data.ANA_URUN_KODU);

      return etiket;
    },

    async yazdirMsiJgi(selectedEtiketRow) {
      if (
        this.uretimBildir.lotFormat == null ||
        this.uretimBildir.lotFormat == ""
      ) {
        notify("Lütfen lot Formatı Seçiniz !", "error", 1200);
        return;
      }

      this.barcode.eankod = selectedEtiketRow.EANKODU;

      var etiket = await this.etiketGetir(this.selectedEtiket);
      var printContent = await this.msijgikolietiketeGonder(
        etiket,
        selectedEtiketRow
      );
      this.koliyazdirPopup = false;
      var disp_setting =
        "toolbar=no,location=no,directories=no,menubar=no, scrollbars=no,width=1000, height=1000";
      var myWindow = window.open("", "", disp_setting);
      myWindow.document.open();
      myWindow.document.write(printContent);
      myWindow.document.close();
      myWindow.focus();
    },
    msijgikolietiketeGonder(etiket, data) {
      if (this.barcode.eankod != "") {
        etiket = etiket.replaceAll(
          "@EANKOD",
          this.$refs.barcodeGeneratoreankod.$el.src
        );
      }

      etiket = etiket.replaceAll("@MUSTERIURUNKODU", data.MUSTERIURUNKODU);
      etiket = etiket.replaceAll(
        "@SKT_TARIH",
        moment(this.uretimBildir.sktDate).format("DD.MM.YYYY")
      );
      etiket = etiket.replaceAll("@LOTNUMBER", this.uretimBildir.lotNo);

      etiket = etiket.replaceAll("@AD", data.ANA_URUN_ACIK);
      etiket = etiket.replaceAll("@KOD", data.ANA_URUN_KODU);

      return etiket;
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
      this.uretimBildir.sktDate = new Date(this.uretimBildir.urtDate);
      this.uretimBildir.sktDate.setMonth(
        this.uretimBildir.sktDate.getMonth() + this.uretimBildir.rafomur
      );
      // this.uretimBildir.sktDate = new Date(
      //   this.uretimBildir.urtDate.getTime() +
      //     this.uretimBildir.rafomur * 30 * 24 * 60 * 60 * 1000
      // );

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
