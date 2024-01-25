<template>
  <div class>
    <!-- butonlar grup -->
    <div class="vx-row" style="margin: 0">
      <div class="vx-col lg:w-6/12"></div>
      <div class="vx-col lg:w-2/12">
        <vs-button
          :disabled="selectedRows.length==0"
          color="danger"
          icon="icon-shopping-bag"
          icon-pack="feather"
          class="w-full"
          style="height: %100px; float: right !important"
          @click="talepOlustur()"
        >Malzeme Talebi Oluştur ({{selectedRows.length}})</vs-button>
      </div>
      <div class="vx-col lg:w-2/12">
        <vs-button
          :disabled="selectedRows.length==0"
          color="warning"
          icon="icon-printer"
          icon-pack="feather"
          class="w-full"
          style="height: %100px; float: right !important"
          @click="topluYazdir()"
        >Toplu Etiket</vs-button>
      </div>
      <div class="vx-col lg:w-2/12">
        <vs-button
          color="success"
          icon="icon-print"
          icon-pack="feather"
          class="w-full"
          style="height: %100px; float: right !important"
          @click="evrakYukle"
        >Evrak Yükle</vs-button>
      </div>
    </div>

    <!-- <vs-divider /> -->
    <div
      class="vx-row w-full"
      style="width: 100%; margin: 0px; padding-bottom: 10px; padding-top: 10px"
    >
      <DxDataGrid
        :data-source="dataSource"
        width="100%"
        height="650px"
        :word-wrap-enabled="false"
        :show-borders="true"
        :show-row-lines="true"
        :show-column-lines="true"
        :allow-column-reordering="true"
        :allow-column-resizing="true"
        :column-auto-width="true"
        :remote-operations="false"
        column-resizing-mode="widget"
        :column-min-width="50"
        @selection-changed="onSelectionChanged"
      >
        <DxSelection mode="multiple" :allowSelectAll="true" :width="40" />
        <DxPager :show-page-size-selector="false" allowed-page-sizes="0" :show-info="true" />
        <DxPaging :page-size="0" />
        <DxEditing
          :allow-updating="false"
          :allow-adding="false"
          :allow-deleting="false"
          :use-icons="true"
          mode="cell"
        />

        <DxGroupPanel :visible="true" />
        <DxHeaderFilter :visible="true" />
        <DxFilterRow :visible="true" />
        <DxFilterPanel :visible="true" />
        <DxGrouping :auto-expand-all="true" />
        <DxExport :enabled="true" :allow-export-selected-data="true" />

        <DxColumn :width="230" :fixed="true" cellTemplate="template" caption="KOD"></DxColumn>

        <template #template="{ data }">
          <div class="row">
            <div class="vx-col w-full lg:w-1/12"></div>
            <div class="vx-col w-full lg:w-10/12">
              <barcode :value="data.data.KOD" tag="img" ref="barcode" />
            </div>
            <div class="vx-col w-full lg:w-1/12"></div>
          </div>
        </template>
        <DxColumn :width="65" cellTemplate="acikkapaliTemp" caption="Durum"></DxColumn>
        <template #acikkapaliTemp="{ data }">
          <div class="vx-row">
            <div class="vx-col w-full">
              <vx-tooltip text="Tamamlandı" v-if="data.data.ACIKKAPALI === 'A'">
                <vs-button
                  style="margin-left: 5px"
                  radius
                  color="success"
                  type="filled"
                  icon-pack="feather"
                  icon="icon-activity"
                  @click="acikKapaliClick(data)"
                ></vs-button>
              </vx-tooltip>
              <vx-tooltip text="Bekliyor" v-else>
                <vs-button
                  style="margin-left: 5px"
                  radius
                  color="dark"
                  type="filled"
                  icon-pack="feather"
                  icon="icon-activity"
                  @click="acikKapaliClick(data)"
                ></vs-button>
              </vx-tooltip>
            </div>
          </div>
        </template>

        <DxColumn :width="120" cellTemplate="renkTemp" caption="Boya Durumu"></DxColumn>
        <template #renkTemp="{ data }">
          <div class="vx-row">
            <div class="vx-col w-full">
              <vx-tooltip text="Boyandı" v-if="data.data.RENKTAKIP === 'A'">
                <vs-button
                  style="margin-left: 5px"
                  radius
                  color="success"
                  type="filled"
                  icon-pack="feather"
                  icon="icon-link"
                  @click="renkUpdateClick(data)"
                ></vs-button>
              </vx-tooltip>
              <vx-tooltip text="Bekliyor" v-else>
                <vs-button
                  style="margin-left: 5px"
                  radius
                  color="dark"
                  type="filled"
                  icon-pack="feather"
                  icon="icon-link"
                  @click="renkUpdateClick(data)"
                ></vs-button>
              </vx-tooltip>
            </div>
          </div>
        </template>

        <DxColumn
          data-field="EVRAKNO"
          :group-index="0"
          caption="Sipariş No"
          :allow-gruping="true"
          :allow-editing="false"
          :visible="true"
        />

        <!-- <DxColumn data-field="MAMULADI" caption="Mamul Adı"> </DxColumn> -->
        <DxColumn data-field="KOD" caption="MALZEME KODU"></DxColumn>
        <DxColumn data-field="AD" caption="MALZEME ADI"></DxColumn>
        <DxColumn data-field="SAC_TIPI" caption="SAC TİPİ"></DxColumn>
        <DxColumn data-field="RENK" caption="RENK"></DxColumn>
        <DxColumn
          data-field="MIKTAR"
          caption="MİKTAR"
          alignment="right"
          format="#,##0.###"
          data-type="number"
        ></DxColumn>
        <DxColumn
          data-field="STOK"
          caption="DEPO STOĞU"
          alignment="right"
          format="#,##0.###"
          data-type="number"
        ></DxColumn>
        <DxColumn data-field="SF_UNIT" caption="BİRİM" :allow-editing="false"></DxColumn>

        <DxColumn
          :width="70"
          :fixed="true"
          fixedPosition="right"
          cellTemplate="mailtemplate"
          caption="MAİL"
        ></DxColumn>

        <template #mailtemplate="{ data }">
          <div class="row">
            <div class="vx-col w-full lg:w-1/12"></div>
            <div class="vx-col w-full lg:w-10/12">
              <vs-button
                size="large"
                @click="sactasarimsec(data)"
                icon-pack="feather"
                icon="icon-mail"
                color="primary"
              ></vs-button>
            </div>
            <div class="vx-col w-full lg:w-1/12"></div>
          </div>
        </template>
      </DxDataGrid>
    </div>
    <vs-popup fullscreen title="Evrak Seç" :active.sync="siparisSecPopup">
      <div class="vx-row w-full" style="width: 100%; margin: 0px">
        <DxDataGrid
          id="gridContainer"
          :data-source="tumSiparislerGelen"
          :show-borders="true"
          :remote-operations="false"
          :column-min-width="100"
          :show-row-lines="true"
          :word-wrap-enabled="true"
        >
          <DxEditing :allow-adding="false" mode="cell" :use-icons="true" />

          <DxPager :show-page-size-selector="true" allowed-page-sizes="20" :show-info="true" />
          <DxHeaderFilter :visible="true" />
          <DxFilterRow :visible="true" />
          <DxFilterPanel :visible="true" />
          <DxColumn data-field="ID" caption="ID" :visible="false" />

          <DxColumn
            data-field="EVRAKNO"
            caption="Evrak Numarası"
            :allow-editing="false"
            :visible="true"
          />
          <DxColumn
            data-field="MUSTERIKODU"
            caption="Müşteri Kodu"
            :allow-editing="false"
            :visible="true"
          />
          <DxColumn
            data-field="MUSTERIKODU_AD"
            caption="Müşteri Adı"
            :allow-editing="false"
            :visible="true"
          />
          <DxColumn
            data-field="TARIH"
            caption="Tarih"
            data-type="date"
            format="dd/MM/yyyy"
            :allow-editing="false"
            :visible="true"
          />
          <DxColumn :width="60" :fixed="true" fixedPosition="right" cellTemplate="template"></DxColumn>

          <template #template="{ data }">
            <div class="row">
              <vs-button
                style="
                  padding: 0.15rem 2rem !important;
                  padding-left: 0px !important;
                  width: 40px;
                "
                color="success"
                @click="siparisGetir(data)"
              >
                <vx-tooltip text="Evrak Seç" style="text-align: center; margin: auto">
                  <vs-avatar style="height: 100%" icon-pack="feather" icon="icon-download" />
                </vx-tooltip>
              </vs-button>
            </div>
          </template>
        </DxDataGrid>
      </div>
    </vs-popup>
    <vs-popup title="Saç Tipi Seç" :active.sync="sacTipiPopup">
      <div class="vx-row w-full">
        <div class="vx-col w-full">
          <vs-select
            autocomplete
            class="selectExample w-full"
            label="Saç Tipi Seçim"
            v-model="seciliSacTipi"
          >
            <vs-select-item value="Tekli Yok" text="Tekli Tasarımı Yoktur" />
            <vs-select-item value="2'li Saç" text="2'li Saç Tasarımı Yoktur" />
            <vs-select-item value="3'lü Saç" text="3'lü Saç Tasarımı Yoktur" />
            <vs-select-item value="4'lü Saç" text="4'lü Saç Tasarımı Yoktur" />
            <vs-select-item value="5'li Saç" text="5'li Saç Tasarımı Yoktur" />
          </vs-select>
        </div>
      </div>
      <div class="vx-row w-full" style="margin-top:30px">
        <div class="vx-col w-full">
          <vs-button
            class="w-full"
            size="large"
            @click="mailSend()"
            icon-pack="feather"
            icon="icon-mail"
            color="success"
          >Mail Gönder</vs-button>
        </div>
      </div>
    </vs-popup>
    <div class="vx-row" style="display: none">
      <div class="vx-col w-full">
        <barcode style="display: none" ref="barcodeGenerator" :value="barcode" tag="img" />
      </div>
    </div>
  </div>
</template>

<script>
import {
  DxDataGrid,
  DxColumn,
  DxSummary,
  DxTotalItem,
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
  DxPaging,
  DxScrolling,
  DxEditing,
  DxFormat,
  DxLookup,
  DxToolbar,
  DxItem
} from "devextreme-vue/data-grid";
import VueBarcode from "@chenfengyuan/vue-barcode";
import { FormWizard, TabContent } from "vue-form-wizard";
import "devextreme/dist/css/dx.light.css";
import "vue-form-wizard/dist/vue-form-wizard.min.css";
import { DxPopup } from "devextreme-vue/popup";
import { DxScrollView } from "devextreme-vue/scroll-view";
import { exportDataGrid } from "devextreme/excel_exporter";
import DxButton from "devextreme-vue/button";
import DxCheckBox from "devextreme-vue/check-box";
import * as lang from "vuejs-datepicker/src/locale";
import "flatpickr/dist/flatpickr.css";
import DxDateBox from "devextreme-vue/date-box";
import DatePicker from "vue2-datepicker";
import "vue2-datepicker/index.css";
import DateBox from "devextreme/ui/date_box";
import moment from "moment";
import GrupPopup from "../grupPopup.vue";
import DxList from "devextreme-vue/list";
import Field from "./customSelect/Field";
import Item from "./customSelect/Item";
import DxSelectBox from "devextreme-vue/select-box";
import DxTextArea from "devextreme-vue/text-area";
import DxTextBox from "devextreme-vue/text-box";
import { DxDropDownOptions } from "devextreme-vue/lookup";
import DataSource from "devextreme/data/data_source";
import ArrayStore from "devextreme/data/array_store";

import {
  DxValidator,
  DxRequiredRule,
  DxCompareRule,
  DxEmailRule,
  DxPatternRule,
  DxStringLengthRule,
  DxRangeRule,
  DxAsyncRule
} from "devextreme-vue/validator";
import vSelect from "vue-select";
import notify from "devextreme/ui/notify";

export default {
  props: ["url", "comp"],
  components: {
    barcode: VueBarcode,
    DxList,
    DxCheckBox,
    DxPopup,
    GrupPopup,
    DxScrollView,
    DxDropDownOptions,
    vSelect,
    Field,
    Item,
    DxSelectBox,
    DxTextArea,
    DxTextBox,
    DxButton,
    FormWizard,
    TabContent,
    DxDataGrid,
    DxDateBox,
    DateBox,
    DxColumn,
    DxSummary,
    DxTotalItem,
    DxExport,
    DxSelection,
    DxGroupPanel,
    DxGrouping,
    DxFilterRow,
    DxFormat,
    DxLoadPanel,
    DxMasterDetail,
    DxColumnFixing,
    DxStateStoring,
    DxHeaderFilter,
    DxFilterPanel,
    DxColumnChooser,
    DxPager,
    DxPaging,
    DatePicker,
    DxScrolling,
    DxEditing,
    DxLookup,
    DxToolbar,
    DxItem,
    DxValidator,
    DxRequiredRule,
    DxCompareRule,
    DxEmailRule,
    DxPatternRule,
    DxStringLengthRule,
    DxRangeRule,
    DxAsyncRule,
    moment,
    exportDataGrid,
    DataSource,
    ArrayStore
  },
  data() {
    return {
      bugun: {
        year: new Date().getFullYear(),
        month: new Date().getMonth(),
        day: new Date().getDay()
      },
      dataSource: new DataSource({
        store: new ArrayStore({
          data: null,
          key: "ID"
        })
      }),
      tumSiparislerGelen: new DataSource({
        store: new ArrayStore({
          data: null,
          key: "ID"
        })
      }),
      barcode: "bos",
      languages: lang,
      siparisSecPopup: false,
      sacTipiPopup: false,
      seciliSatir: "",
      selectedRows: [],
      etiketler: [],
      seciliSacTipi: null
    };
  },

  methods: {
    async talepOlustur() {
      this.$vs.dialog({
        type: "confirm",
        color: "danger",
        title: `Malzeme Talebi Oluştur`,
        text:
          "Siparişteki seçili ürünler için malzeme talebi oluşturmak istediğinize emin misiniz ?",
        acceptText: "Evet",
        cancelText: "Hayır",
        accept: async () => {
          console.log(this.selectedRows);
          console.log(this.seciliSatir);
          const req = [];
          this.selectedRows.forEach(or => {
            const reqItem = {
              AD: or.AD.trim(),
              KOD: or.KOD.trim(),
              SF_MIKTAR: or.MIKTAR,
              SF_UNIT: or.SF_UNIT
            };
            req.push(reqItem);
          });

          var jsonmodel = {
            SIPARISNO: this.seciliSatir.EVRAKNO,
            ITEMS: req
          };

          this.$vs.loading();
          try {
            var request = {
              FunctionName: "d7kRun",
              MacroName: "D7KSUP007",
              JsonParams: JSON.stringify(jsonmodel),
              MacroKey: "MalzemeTalebiOlusturAlaska"
            };

            await this.$http
              .post("Com/RunMacroWithAuth", request)
              .then(response => {
                if (response.data.succeeded == false) {
                  this.$vs.dialog({
                    color: "danger",
                    title: "Hata",
                    text: response.data.message,
                    acceptText: "Kapat",
                    accept: null
                  });
                  this.$vs.loading.close();
                  return;
                }
                var cevap = JSON.parse(response.data.data);

                this.$vs.dialog({
                  color: "success",
                  title: "Başarılı",
                  text:
                    "Talep Başarılı Şekilde Oluşturuldu. Evrak No: " +
                    cevap.data,
                  acceptText: "Kapat",
                  accept: null
                });

                this.$vs.loading.close();
              });
          } catch {
            this.$vs.loading.close();
            this.$vs.dialog({
              color: "danger",
              title: "Hata",
              text: "bir sorun oluştu lütfen tekrar deneyin.!",
              acceptText: "Kapat",
              accept: null
            });
          }
        }
      });
    },
    async evrakYukle() {
      this.siparisSecPopup = true;
      this.$vs.loading();
      this.kriterler1 = {
        queryKey: "UretimSiparisGetirDoldur"
      };
      var response = await this.$http.post(
        "v1/Dynamic/GetQueryReplaceData",
        this.kriterler1
      );
      this.tumSiparislerGelen = JSON.parse(response.data.data.dataJson);
      this.$vs.loading.close();
    },
    async siparisGetir(data) {
      this.$vs.loading();
      this.seciliSatir = data.data;
      var seciliMetin = data.data.EVRAKNO;
      this.siparisSecPopup = false;

      this.dataSource = new DataSource({
        store: new ArrayStore({
          data: null,
          key: "ID"
        })
      });

      this.kriterler1 = {
        metin1: seciliMetin,
        queryKey: "UretimSiparisIsListesi"
      };
      await this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then(response => {
          if (response.status == 200) {
            var degerT = JSON.parse(response.data.data.dataJson);
            degerT.forEach(or => {
              this.dataSource
                .store()
                .insert(or)
                .then(() => this.dataSource.reload());
            });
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
    async acikKapaliClick(data) {
      var satir = data.data;

      if (satir.ACIKKAPALI == "A") {
        var request = {
          queryKey: "UretimSiparisFormuListeUpdate",
          args: [
            {
              key: "@KOD",
              value: satir.KOD.trim()
            },
            {
              key: "@EVRAKNO",
              value: satir.EVRAKNO.trim()
            },
            {
              key: "@ACIKKAPALI",
              value: "K"
            },
            {
              key: "@RENK",
              value: satir.RENK.trim()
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
              satir.ACIKKAPALI = "K";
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
      } else if (satir.ACIKKAPALI == null) {
        var request = {
          queryKey: "UretimSiparisFormuListeKaydet",
          args: [
            {
              key: "@KOD",
              value: satir.KOD.trim()
            },
            {
              key: "@EVRAKNO",
              value: satir.EVRAKNO.trim()
            },
            {
              key: "@ACIKKAPALI",
              value: "A"
            },
            {
              key: "@RENK",
              value: satir.RENK.trim()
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
              satir.ACIKKAPALI = "A";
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
          queryKey: "UretimSiparisFormuListeUpdate",
          args: [
            {
              key: "@KOD",
              value: satir.KOD.trim()
            },
            {
              key: "@EVRAKNO",
              value: satir.EVRAKNO.trim()
            },
            {
              key: "@ACIKKAPALI",
              value: "A"
            },
            {
              key: "@RENK",
              value: satir.RENK.trim()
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
              satir.ACIKKAPALI = "A";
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
    async renkUpdateClick(data) {
      var satir = data.data;

      if (satir.RENKTAKIP == "A") {
        var request = {
          queryKey: "UretimSiparisFormuListeRenkTakip",
          args: [
            {
              key: "@KOD",
              value: satir.KOD.trim()
            },
            {
              key: "@EVRAKNO",
              value: satir.EVRAKNO.trim()
            },
            {
              key: "@ACIKKAPALI",
              value: "K"
            },
            {
              key: "@RENK",
              value: satir.RENK.trim()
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
              satir.RENKTAKIP = "K";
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
      } else if (satir.RENKTAKIP == null) {
        var request = {
          queryKey: "UretimSiparisFormuListeRenkKaydet",
          args: [
            {
              key: "@KOD",
              value: satir.KOD.trim()
            },
            {
              key: "@EVRAKNO",
              value: satir.EVRAKNO.trim()
            },
            {
              key: "@ACIKKAPALI",
              value: "A"
            },
            {
              key: "@RENK",
              value: satir.RENK.trim()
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
              satir.RENKTAKIP = "A";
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
          queryKey: "UretimSiparisFormuListeRenkTakip",
          args: [
            {
              key: "@KOD",
              value: satir.KOD.trim()
            },
            {
              key: "@EVRAKNO",
              value: satir.EVRAKNO.trim()
            },
            {
              key: "@ACIKKAPALI",
              value: "A"
            },
            {
              key: "@RENK",
              value: satir.RENK.trim()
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
              satir.RENKTAKIP = "A";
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
    async sactasarimsec(data) {
      this.sacTipiPopup = true;
      this.seciliSacTipi = null;
      this.seciliSatir = data.data;
    },

    async mailSend() {
      var satir = this.seciliSatir;

      if (this.seciliSacTipi == null) {
        this.$vs.notify({
          title: "Hata",
          text: "Saç Tasarımı Seçimi Yapınız !!",
          color: "danger",
          position: "top-center"
        });
        return;
      }
      this.$vs.loading();
      //
      const reqItem = {
        To: "uretim@alaskasogutma.com",
        IsBcc: false,
        Bcc: "",
        Tos: [], //mail adresleri
        Subject: satir.KOD + " 'lu parçanın tasarımı yok",
        Body:
          " Sipariş No: " +
          satir.EVRAKNO +
          " Stok Kodu: " +
          satir.KOD +
          " Sac Tipi: " +
          satir.SAC_TIPI +
          " BU PARÇANIN " +
          this.seciliSacTipi +
          " TASARIMI YOKTUR.",
        From: "",
        Attrs: []
      };
      await this.$http
        .post("TopluEmail/MailSend", reqItem)
        .then(response => {
          this.$vs.loading.close();
          this.sacTipiPopup = false;
          this.$vs.dialog({
            color: "danger",
            title: "Bildirim",
            text: response.data,
            acceptText: "Kapat",
            accept: null
          });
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
    },
    async onSelectionChanged(e) {
      this.selectedRows = e.selectedRowsData;
    },

    async topluYazdir() {
      var rows = this.selectedRows;
      var etiket = await this.etiketGetir("AlaskaUretimSiparisEtiket");
      var printContent = await this.etiketReplace(etiket, rows);
      if (rows.length == this.etiketler.length) {
        this.openWindow();
      }
    },
    async openWindow() {
      var disp_setting =
        "toolbar=no,location=no,directories=no,menubar=no, scrollbars=no,width=1000, height=1000";
      var myWindow = window.open("", "", disp_setting);
      myWindow.document.open();
      myWindow.document.write(this.etiketler.join(""));
      // for (let i = 0; i < this.etiketler.length; i++) {
      //   myWindow.document.write(this.etiketler);
      // }
      myWindow.document.close();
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
    etiketReplace(etiket, datas) {
      this.etiketler = [];
      var temizEtiket = etiket;

      for (let i = 0; i < datas.length; i++) {
        etiket = temizEtiket;

        etiket = etiket.replaceAll(
          "@BARKOD",
          datas[i].KOD == null ? "" : datas[i].KOD
        );
        etiket = etiket.replaceAll("@INDEX", i);

        etiket = etiket.replaceAll(
          "@PARCAKOD",
          datas[i].KOD == null ? "" : datas[i].KOD
        );
        etiket = etiket.replaceAll(
          "@PARCAADI",
          datas[i].AD == null ? "" : datas[i].AD
        );
        etiket = etiket.replaceAll(
          "@RENK",
          datas[i].RENK == null ? "" : datas[i].RENK
        );
        etiket = etiket.replaceAll(
          "@SACTIPI",
          datas[i].SAC_TIPI == null ? "" : datas[i].SAC_TIPI
        );
        etiket = etiket.replaceAll(
          "@SIPNO",
          datas[i].EVRAKNO == null ? "" : datas[i].EVRAKNO
        );
        etiket = etiket.replaceAll(
          "@MIKTAR",
          datas[i].MIKTAR == null ? "" : datas[i].MIKTAR
        );

        this.etiketler.push(etiket);
      }

      return;
    }
  },
  async created() {}
};
</script>
<style lang="scss">
@import "@/assets/scss/vuexy/pages/profile.scss";
</style>
<style scoped>
.options {
  padding: 20px;
  margin-top: 20px;
  background-color: #fff !important;
}

.caption {
  font-size: 18px;
  font-weight: 500;
}

.option {
  margin-top: 10px;
}
.vx-card .vx-card__collapsible-content img {
  width: 200px !important;
  height: 65px !important;
}
</style>