<template>
  <div>
    <!-- butonlar grup -->
    <div class="vx-row">
      <div class="vx-col w-full lg:w-2/12">
        <vs-button id="myExcelButton" class="w-full" color="warning" @click="excelAl()">Excel Al</vs-button>
      </div>
      <div class="vx-col w-full lg:w-2/12">
        <vs-button
          id="myChannelButton"
          class="w-full"
          color="success"
          @click="kanalSec()"
          hidden
        >Filtrele</vs-button>
        <!-- hidden -->
      </div>
      <div class="vx-col w-full lg:w-6/12"></div>
      <div class="vx-col w-full lg:w-2/12">
        <vs-button
          class="w-full"
          id="myButton"
          color="success"
          icon="icon-print"
          icon-pack="feather"
          @click="listele"
        >Listele</vs-button>
      </div>
    </div>

    <!-- <vs-divider /> -->
    <div class="vx-row" style="width: 100%; margin: 0px; padding-bottom: 10px; padding-top: 10px">
      <DxDataGrid
        id="gridContainer"
        ref="myGrid"
        :data-source="dataSource"
        :show-borders="true"
        :remote-operations="false"
        :column-min-width="50"
        :show-row-lines="true"
        width="100%"
        height="650px"
        :word-wrap-enabled="true"
        :row-alternation-enabled="true"
        :allow-column-reordering="true"
        :allow-column-resizing="true"
        :column-auto-width="true"
        column-resizing-mode="widget"
        @exporting="onExporting"
        @content-ready="contentReady"
      >
        <DxFilterRow :visible="true" />
        <DxHeaderFilter :visible="true" />
        <DxFilterPanel :visible="true" />
        <DxGrouping :auto-expand-all="true" />
        <DxExport :enabled="true" :allow-export-selected-data="true" />
        <DxPaging :enabled="false" />
        <DxColumn data-field="ID" caption="ID" :visible="false" />

        <DxColumn
          data-field="KOD"
          caption="Uçantay Kodu"
          alignment="center"
          :width="120"
          :allow-editing="false"
          :visible="true"
        />
        <DxColumn
          data-field="KANAL"
          alignment="center"
          caption="Kanal"
          :width="150"
          :allow-editing="false"
          :visible="true"
        />
        <DxColumn
          caption="İç Piyasa Kodu"
          :width="250"
          alignment="center"
          data-field="PIYASAOZEL"
          :allow-editing="false"
        />
        <!-- <template #writerowcell="{ data }">
          cell-template="writerowcell"
          <div>
            {{
            data.data.KOD2 +
            " " +
            data.data.KOD3 +
            " " +
            data.data.KOD4 +
            " " +
            data.data.KOD5
            }}
          </div>
        </template>-->
        <DxColumn data-field="AD" caption="Stok Adı" :allow-editing="false" :visible="true" />

        <DxColumn caption="Stoklar" alignment="center">
          <DxColumn
            :width="120"
            format="#,##0"
            alignment="center"
            data-type="number"
            data-field="MIKTAR"
            caption="Uçantay"
            :allow-editing="false"
            :allow-filtering="false"
          />
          <DxColumn
            :width="120"
            format="#,##0"
            alignment="center"
            data-type="number"
            data-field="SISTEMSTOK"
            caption="Sistem Paz"
            :allow-editing="false"
            :allow-filtering="false"
          />
          <DxColumn
            :width="120"
            format="#,##0"
            alignment="center"
            data-type="number"
            data-field="SISNETSTOK"
            caption="Sisnet"
            :allow-editing="false"
            :allow-filtering="false"
          />
        </DxColumn>

        <DxColumn
          format="#,##0"
          :width="120"
          alignment="center"
          data-type="number"
          data-field="TOPLAMSTOK"
          caption="Toplam Stok"
          :allow-editing="false"
          :visible="true"
          :calculate-cell-value="toplamMiktar"
          :allow-filtering="false"
        />

        <DxColumn caption="Aylık Ortalama Satış" alignment="center">
          <DxColumn
            :width="90"
            alignment="center"
            caption="Uçantay"
            :allow-editing="false"
            data-field="UCANTAYHIZ3AY"
            :allow-filtering="false"
          />

          <DxColumn
            :width="90"
            format="#,##0"
            alignment="center"
            caption="Sistem Paz."
            data-field="SISTEMHIZ3AY"
            :allow-editing="false"
            :allow-filtering="false"
          />
          <DxColumn
            :width="90"
            alignment="center"
            caption="Sisnet"
            :allow-editing="false"
            data-field="SISNETHIZ3AY"
            :allow-filtering="false"
          />
        </DxColumn>

        <DxColumn
          format="#,##0"
          :width="80"
          alignment="center"
          data-type="number"
          data-field="NOKTASAYISI"
          caption="S.S. Nokta Sayısı 90 Gün"
          :allow-editing="false"
          :visible="true"
          :allow-filtering="false"
        />

        <DxColumn
          format="#,##0"
          :width="80"
          alignment="center"
          data-type="number"
          data-field="YETERLISTOKSISTEMPAZ"
          caption="Yeterli Stok Sistem Paz. Ay"
          :allow-editing="false"
          :visible="true"
          :allow-filtering="false"
        />
        <DxColumn
          format="#,##0"
          :width="80"
          alignment="center"
          data-type="number"
          data-field="YETERLISTOKSISNETPAZ"
          caption="Yeterli Stok Sisnet Ay"
          :allow-editing="false"
          :visible="true"
          :allow-filtering="false"
        />
        <DxColumn
          :width="60"
          :fixed="true"
          fixedPosition="right"
          cellTemplate="popupTemp"
          :visible="true"
        ></DxColumn>

        <template #popupTemp="{ data }">
          <div class="row">
            <vs-button
              style="
                padding: 0.15rem 2rem !important;
                padding-left: 0px !important;
                width: 40px;
              "
              color="success"
              @click="detayliNoktaSayilari(data.data)"
            >
              <vx-tooltip text="Aylık Nokta Sayısı" style="text-align: center; margin: auto">
                <vs-avatar style="height: 100%" icon-pack="feather" icon="icon-eye" />
              </vx-tooltip>
            </vs-button>
          </div>
        </template>
        <template #uctdevirtemplate="{ data }">
          <div>
            <div
              style="color: #000; background-color: #fff"
              v-if="data.data.UCANTAYHIZ < 30 && data.data.UCANTAYHIZ / 3 > 1"
            >
              {{
              Number(
              Math.round(data.data.UCANTAYHIZ / 3).toFixed(0)
              ).toLocaleString()
              }}
            </div>
            <div
              style="color: #000; background-color: #fff"
              v-if="data.data.UCANTAYHIZ >= 30 && data.data.UCANTAYHIZ < 45"
            >
              {{
              Number(
              Math.round(data.data.UCANTAYHIZ / 3).toFixed(0)
              ).toLocaleString()
              }}
            </div>
            <div style="color: #000; background-color: #fff" v-if="data.data.UCANTAYHIZ >= 45">
              {{
              Number(
              Math.round(data.data.UCANTAYHIZ / 3).toFixed(0)
              ).toLocaleString()
              }}
            </div>
          </div>
        </template>
        <template #sistemdevirtemplate="{ data }">
          <div>
            <div
              style="color: #000; background-color: #fff"
              v-if="data.data.SISTEMHIZ < 30 && data.data.SISTEMHIZ / 3 > 1"
            >
              {{
              Number(
              Math.round(data.data.SISTEMHIZ / 3).toFixed(0)
              ).toLocaleString()
              }}
            </div>
            <div
              style="color: #000; background-color: #fff"
              v-if="data.data.SISTEMHIZ >= 30 && data.data.SISTEMHIZ < 45"
            >
              {{
              Number(
              Math.round(data.data.SISTEMHIZ / 3).toFixed(0)
              ).toLocaleString()
              }}
            </div>
            <div style="color: #000; background-color: #fff" v-if="data.data.SISTEMHIZ >= 45">
              {{
              Number(
              Math.round(data.data.SISTEMHIZ / 3).toFixed(0)
              ).toLocaleString()
              }}
            </div>
          </div>
        </template>
        <template #sisnetdevirtemplate="{ data }">
          <div>
            <div
              style="color: #000; background-color: #fff"
              v-if="data.data.SISNETHIZ < 30 && data.data.SISNETHIZ / 3 > 1"
            >
              {{
              Number(
              Math.round(data.data.SISNETHIZ / 3).toFixed(0)
              ).toLocaleString()
              }}
            </div>
            <div
              style="color: #000; background-color: #fff"
              v-if="data.data.SISNETHIZ >= 30 && data.data.SISNETHIZ < 45"
            >
              {{
              Number(
              Math.round(data.data.SISNETHIZ / 3).toFixed(0)
              ).toLocaleString()
              }}
            </div>
            <div style="color: #000; background-color: #fff" v-if="data.data.SISNETHIZ >= 45">
              {{
              Number(
              Math.round(data.data.SISNETHIZ / 3).toFixed(0)
              ).toLocaleString()
              }}
            </div>
          </div>
        </template>
      </DxDataGrid>
    </div>
    <!--  -->
    <vs-popup
      fullscreen
      title="Detay Görüntüle"
      :active.sync="detaySecPopup"
      style="z-index: 9 !important"
    >
      <div class="vx-row">
        <div class="vx-col w-full lg:w-2/12">
          <vs-input
            label="Toplam Fatura Sayısı"
            v-model="noktaSayisi"
            disabled
            type="number"
            class="w-full"
          ></vs-input>
        </div>
        <div class="vx-col w-full lg:w-2/12">
          <label>Başlangıç Tarihi</label>
          <DxDateBox type="datetime" v-model="firstTarih" :format="kriterDateFormat" />
        </div>
        <div class="vx-col w-full lg:w-2/12">
          <label>Bitiş Tarihi</label>
          <DxDateBox type="datetime" v-model="bugunTarih" :format="kriterDateFormat" />
        </div>

        <div class="vx-col w-full lg:w-4/12"></div>
        <div class="vx-col w-full lg:w-2/12">
          <vs-button color="success" @click="NoktaSayisiGuncelle()" class="w-full">Listele</vs-button>
        </div>
      </div>
      <div class="vx-row mt-4">
        <div class="vx-col w-full">
          <DxDataGrid
            id="gridContainer"
            :data-source="noktaSayisiSource"
            :show-borders="true"
            :remote-operations="false"
            :column-min-width="100"
            :show-row-lines="true"
            :word-wrap-enabled="true"
            height="65vh"
          >
            <DxEditing :allow-adding="false" mode="cell" :use-icons="true" />

            <DxFilterRow :visible="true" />
            <DxHeaderFilter :visible="true" />
            <DxFilterPanel :visible="true" />
            <DxGrouping :auto-expand-all="true" />
            <DxGroupPanel :visible="true" />

            <DxExport :enabled="true" style="z-index: 10 !important" />
            <DxPaging :enabled="false" />

            <DxColumnChooser :enabled="true" />

            <DxColumn data-field="ID" caption="ID" :visible="false" />
            <DxColumn
              data-field="AY"
              caption="Ay"
              :allow-editing="false"
              :visible="true"
              :group-index="0"
            />

            <!-- :group-index="0" -->
            <DxColumn
              data-field="DS_BAYI"
              caption="Bayi Adı"
              :allow-editing="false"
              :visible="true"
            />
            <DxColumn
              data-field="ID_FATURA"
              caption="Fatura No"
              :allow-editing="false"
              :visible="true"
            />
            <DxColumn
              data-field="DS_GEOCODE"
              caption="GeoCode"
              :allow-editing="false"
              :visible="true"
            />
            <DxColumn
              data-field="DS_MAMUL"
              caption="Ürün Adı"
              :allow-editing="false"
              :visible="true"
            />
            <DxColumn
              data-field="MAMUL_NO"
              caption="Ürün Kod"
              :allow-editing="false"
              :visible="true"
            />

            <DxColumn
              data-field="ID_BAYI"
              caption="Bayi No"
              :allow-editing="false"
              :visible="true"
            />
            <DxColumn
              data-field="ID_CARIKOD_SUBE"
              caption="Şube Kodu"
              :allow-editing="false"
              :visible="true"
            />

            <DxColumn
              data-field="ID_CARIKOD"
              caption="Cari No"
              :allow-editing="false"
              :visible="true"
            />

            <DxColumn data-field="KOLI" caption="Koli" :allow-editing="false" :visible="true" />

            <DxColumn
              data-field="FATURA_TARIHI"
              caption="Fatura Tarihi"
              data-type="datetime"
              format="dd.MM.yyyy HH:mm:ss"
              :allow-editing="false"
              :visible="true"
            />
          </DxDataGrid>
        </div>
      </div>
    </vs-popup>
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
import { FormWizard, TabContent } from "vue-form-wizard";
import "vue-form-wizard/dist/vue-form-wizard.min.css";
import { DxPopup } from "devextreme-vue/popup";
import { DxScrollView } from "devextreme-vue/scroll-view";
import { exportDataGrid } from "devextreme/excel_exporter";
import ExcelJS from "exceljs";
import saveAs from "file-saver";
import DxButton from "devextreme-vue/button";
import DxCheckBox from "devextreme-vue/check-box";
import { Workbook } from "exceljs";
import * as lang from "vuejs-datepicker/src/locale";
import "flatpickr/dist/flatpickr.css";
import DxDateBox from "devextreme-vue/date-box";
import DatePicker from "vue2-datepicker";
import "vue2-datepicker/index.css";
import DateBox from "devextreme/ui/date_box";
import notify from "devextreme/ui/notify";
import moment from "moment";
import GrupPopup from "../grupPopup.vue";
import DxList from "devextreme-vue/list";
import DataSource from "devextreme/data/data_source";
import ArrayStore from "devextreme/data/array_store";
import Field from "./customSelect/Field";
import Item from "./customSelect/Item";
import DxSelectBox from "devextreme-vue/select-box";
import DxTextArea from "devextreme-vue/text-area";
import DxTextBox from "devextreme-vue/text-box";
import { DxDropDownOptions } from "devextreme-vue/lookup";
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
import ozelLoading from "../../components/ozelLoading";

var convert = require("xml-js");
var emitter = require("tiny-emitter/instance");

export default {
  props: ["url", "comp"],
  components: {
    DxList,
    ozelLoading,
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
    DxAsyncRule
  },
  data() {
    return {
      languages: lang,
      kriterDateFormat: { year: "4-digit", month: "narrow", day: "2-digit" },
      noktaSayisiSource: null,
      sistemStoklar: null,
      sistemSatislar: null,
      sisnetBayiStoklari: null,
      sisnetAracStoklari: null,
      sisnetSatislar: null,
      dataSource: null,
      Ucantaykodlar: "",
      detaySecPopup: false,
      detayData: null,
      sisnetSatislardetay: null,
      sendType: "Update",
      updateId: 0,
      events: "",
      filterValue: ["KANAL", "=", "SİSTEM PAZ."],
      noktaSayilari: [],
      noktaSayisi: 0,
      bugunTarih: new Date(),
      firstTarih: new Date(new Date().setDate(new Date().getDate() - 90))
    };
  },

  methods: {
    async NoktaSayisiGuncelle() {
      this.$vs.loading();
      var uzakKaynakCalistirmaIstegi2 = {
        ApiRequestType: 1, //0 POST //1 GET
        ResourceKey: "CozbiOracle", //Talep Gönderen Firmanın Hangi Kaynağı
        DataList: [] //Burada talep için gerekli parametreleri veriyoruz.
      };
      uzakKaynakCalistirmaIstegi2.DataList.push({
        Key: "QueryKey",
        Value: "UcantaySisnetSistem30_DetayTarihli"
      });

      uzakKaynakCalistirmaIstegi2.DataList.push({
        Key: "@KRITER1",
        Value:
          "'" +
          this.seciliSatir.KOD +
          "','" +
          this.seciliSatir.KOD2 +
          "','" +
          this.seciliSatir.KOD3 +
          "','" +
          this.seciliSatir.KOD4 +
          "','" +
          this.seciliSatir.KOD5 +
          "'"
      });
      //31.01.2024 23:59:59

      // Şu anki tarih ve saat
      const todayDate = moment(this.bugunTarih).format("DD.MM.YYYY HH:mm:ss");
      const firstDate = moment(this.firstTarih).format("DD.MM.YYYY HH:mm:ss");
      // Şuandan önceki 90 günün başlangıcı

      uzakKaynakCalistirmaIstegi2.DataList.push({
        Key: "@KRITER2",
        Value: firstDate
      });
      uzakKaynakCalistirmaIstegi2.DataList.push({
        Key: "@KRITER3",
        Value: todayDate
      });
      uzakKaynakCalistirmaIstegi2;

      await this.$http
        .post("Resource/Rc", uzakKaynakCalistirmaIstegi2)
        .then(response => {
          if (response.status == 200) {
            this.noktaSayisiSource = null;
            this.noktaSayisiSource = response.data;
            this.$vs.loading.close();
            this.noktaSayisi = response.data.length;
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
    async satirData(data) {
      console.log(data);
    },
    async detayliNoktaSayilari(satir) {
      this.seciliSatir = satir;
      this.$vs.loading();
      var uzakKaynakCalistirmaIstegi2 = {
        ApiRequestType: 1, //0 POST //1 GET
        ResourceKey: "CozbiOracle", //Talep Gönderen Firmanın Hangi Kaynağı
        DataList: [] //Burada talep için gerekli parametreleri veriyoruz.
      };
      uzakKaynakCalistirmaIstegi2.DataList.push({
        Key: "QueryKey",
        Value: "UcantaySisnetSistem30_DetayTarihli"
      });

      uzakKaynakCalistirmaIstegi2.DataList.push({
        Key: "@KRITER1",
        Value:
          "'" +
          satir.KOD +
          "','" +
          satir.KOD2 +
          "','" +
          satir.KOD3 +
          "','" +
          satir.KOD4 +
          "','" +
          satir.KOD5 +
          "'"
      });
      //31.01.2024 23:59:59

      const todayDate = moment(this.bugunTarih).format("DD.MM.YYYY HH:mm:ss");
      const firstDate = moment(this.firstTarih).format("DD.MM.YYYY HH:mm:ss");

      uzakKaynakCalistirmaIstegi2.DataList.push({
        Key: "@KRITER2",
        Value: firstDate
      });
      uzakKaynakCalistirmaIstegi2.DataList.push({
        Key: "@KRITER3",
        Value: todayDate
      });
      uzakKaynakCalistirmaIstegi2;

      await this.$http
        .post("Resource/Rc", uzakKaynakCalistirmaIstegi2)
        .then(response => {
          if (response.status == 200) {
            this.noktaSayisiSource = null;
            this.noktaSayisiSource = response.data;
            this.noktaSayisi = response.data.length;
            this.$vs.loading.close();

            this.detaySecPopup = true;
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
    async aylikNoktaSayilari(satirlar) {
      var uzakKaynakCalistirmaIstegi2 = {
        ApiRequestType: 1, //0 POST //1 GET
        ResourceKey: "CozbiOracle", //Talep Gönderen Firmanın Hangi Kaynağı
        DataList: [] //Burada talep için gerekli parametreleri veriyoruz.
      };
      uzakKaynakCalistirmaIstegi2.DataList.push({
        Key: "QueryKey",
        Value: "UcantaySisnetSistem30_NoktaSayisi"
      });

      uzakKaynakCalistirmaIstegi2.DataList.push({
        Key: "@KRITER1",
        Value: satirlar
      });
      //31.01.2024 23:59:59

      // Şu anki tarih ve saat
      const currentDateTime = moment().format("DD.MM.YYYY HH:mm:ss");

      // Şuandan önceki 90 günün başlangıcı
      const startOf90DaysAgo = moment()
        .subtract(90, "days")
        .startOf("day")
        .format("DD.MM.YYYY HH:mm:ss");

      uzakKaynakCalistirmaIstegi2.DataList.push({
        Key: "@KRITER2",
        Value: startOf90DaysAgo
      });
      uzakKaynakCalistirmaIstegi2.DataList.push({
        Key: "@KRITER3",
        Value: currentDateTime
      });
      uzakKaynakCalistirmaIstegi2;

      await this.$http
        .post("Resource/Rc", uzakKaynakCalistirmaIstegi2)
        .then(response => {
          if (response.status == 200) {
            this.noktaSayilari = [];
            this.noktaSayilari = response.data;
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
    async excelAl() {
      if (this.dataSource != null) {
        if (this.dataSource.length > 0) {
          this.onExporting(this.events);
        }
      } else {
        notify("Lütfen Listeleme Yapınız..", "error", 2000);
      }
    },
    async kanalSec() {
      const dataGridInstance = this.$refs.myGrid.instance;

      dataGridInstance.filter(["KANAL", "=", "SİSTEM PAZ."], "and", [
        "KOD",
        "<>",
        "16017706-00"
      ]);
    },
    contentReady(e) {
      this.events = e;
    },
    // OnExporting kullanımı özel template grid olduğu zaman çıktı düzeltmek için
    onExporting(e) {
      const workbook = new Workbook();
      const worksheet = workbook.addWorksheet("Data");
      worksheet.columns = [
        { width: 15 },
        { width: 15 },
        { width: 30 },
        { width: 55 },
        { width: 20 },
        { width: 15 },
        { width: 15 },
        { width: 15 },
        { width: 15 },
        { width: 15 },
        { width: 15 },
        { width: 15 }
      ];
      exportDataGrid({
        component: e.component,
        worksheet,
        keepColumnWidths: false,

        customizeCell: ({ gridCell, excelCell }) => {
          if (gridCell.rowType == "data") {
            excelCell.fill = {
              type: "pattern",
              pattern: "solid",
              fgColor: { argb: "FFFFFFFF" }
            };

            if (gridCell.column.dataField != undefined) {
              if (gridCell.column.dataField == "PIYASAOZEL") {
                excelCell.value =
                  gridCell.data.KOD2 +
                  " " +
                  gridCell.data.KOD3 +
                  " " +
                  gridCell.data.KOD4 +
                  " " +
                  gridCell.data.KOD5;
              }
              if (gridCell.column.dataField == "OZEL1") {
                excelCell.value = Math.round(gridCell.data.UCANTAYHIZ / 3)
                  .toFixed(0)
                  .toLocaleString();

                if (
                  Math.round(gridCell.data.UCANTAYHIZ / 3) < 30 &&
                  Math.round(gridCell.data.UCANTAYHIZ / 3) > 1
                ) {
                  excelCell.font = {
                    color: { argb: "FF008000" },
                    fgColor: { argb: "00FA9A" }
                  };
                }

                if (
                  Math.round(gridCell.data.UCANTAYHIZ / 3) >= 30 &&
                  Math.round(gridCell.data.UCANTAYHIZ / 3) < 45
                ) {
                  excelCell.font = {
                    color: { argb: "FFD2691E" },
                    fgColor: { argb: "FFF8DC" }
                  };
                }
                if (Math.round(gridCell.data.UCANTAYHIZ / 3) >= 45) {
                  excelCell.font = {
                    color: { argb: "FFFF0000" },
                    fgColor: { argb: "FFC0CB" }
                  };
                }
              }
              if (gridCell.column.dataField == "OZEL2") {
                excelCell.value = Math.round(gridCell.data.SISTEMHIZ / 3)
                  .toFixed(0)
                  .toLocaleString();

                if (
                  Math.round(gridCell.data.SISTEMHIZ / 3) < 30 &&
                  Math.round(gridCell.data.SISTEMHIZ / 3) > 1
                ) {
                  excelCell.font = {
                    color: { argb: "FF008000" },
                    fgColor: { argb: "FF00FA9A" }
                  };
                }

                if (
                  Math.round(gridCell.data.SISTEMHIZ / 3) >= 30 &&
                  Math.round(gridCell.data.SISTEMHIZ / 3) < 45
                ) {
                  excelCell.font = {
                    color: { argb: "FFD2691E" },
                    fgColor: { argb: "FFFFF8DC" }
                  };
                }
                if (Math.round(gridCell.data.SISTEMHIZ / 3) >= 45) {
                  excelCell.font = {
                    color: { argb: "FFFF0000" },
                    fgColor: { argb: "FFFFC0CB" }
                  };
                }
              }
              if (gridCell.column.dataField == "OZEL3") {
                excelCell.value = Math.round(gridCell.data.SISNETHIZ / 3)
                  .toFixed(0)
                  .toLocaleString();

                if (
                  Math.round(gridCell.data.SISNETHIZ / 3) < 30 &&
                  Math.round(gridCell.data.SISNETHIZ / 3) > 1
                ) {
                  excelCell.font = {
                    color: { argb: "FF008000" },
                    fgColor: { argb: "FF00FA9A" }
                  };
                }

                if (
                  Math.round(gridCell.data.SISNETHIZ / 3) >= 30 &&
                  Math.round(gridCell.data.SISNETHIZ / 3) < 45
                ) {
                  excelCell.font = {
                    color: { argb: "FFD2691E" },
                    fgColor: { argb: "FFFFF8DC" }
                  };
                }
                if (Math.round(gridCell.data.SISNETHIZ / 3) >= 45) {
                  excelCell.font = {
                    color: { argb: "FFFF0000" },
                    fgColor: { argb: "FFFFC0CB" }
                  };
                }
              }

              if (gridCell.column.dataField == "TOPLAMSTOK") {
                excelCell.value = excelCell.value.toFixed(0);
              }
              if (gridCell.column.dataField == "SISNETSTOK") {
                excelCell.value = excelCell.value.toFixed(0);
              }
              if (gridCell.column.dataField == "SISTEMSTOK") {
                excelCell.value = excelCell.value.toFixed(0);
              }
              if (gridCell.column.dataField == "MIKTAR") {
                excelCell.value = excelCell.value.toFixed(0);
              }
            }
          }
        }
      }).then(() => {
        var time = moment(new Date()).format("DD/MM/YYYY-HH:mm");
        var raporName = "USSRapor" + time + ".xlsx";
        workbook.xlsx.writeBuffer().then(buffer => {
          saveAs(
            new Blob([buffer], { type: "application/octet-stream" }),
            raporName
          );
        });
      });
      e.cancel = true;
    },
    toplamMiktar(row) {
      return row.MIKTAR + row.SISTEMSTOK + row.SISNETSTOK;
    },
    async detaySec(data) {
      var uzakKaynakCalistirmaIstegi2 = {
        ApiRequestType: 1, //0 POST //1 GET
        ResourceKey: "CozbiOracle", //Talep Gönderen Firmanın Hangi Kaynağı
        DataList: [] //Burada talep için gerekli parametreleri veriyoruz.
      };
      uzakKaynakCalistirmaIstegi2.DataList.push({
        Key: "QueryKey",
        Value: "UcantaySisnetSistem30_Detay"
      });

      uzakKaynakCalistirmaIstegi2.DataList.push({
        Key: "@KRITER1",
        Value:
          "'" +
          data.data.KOD +
          "','" +
          data.data.KOD2 +
          "','" +
          data.data.KOD3 +
          "','" +
          data.data.KOD4 +
          "','" +
          data.data.KOD5 +
          "'"
      });
      uzakKaynakCalistirmaIstegi2;

      var sqlResult2 = await this.$http.post(
        "Resource/Rc",
        uzakKaynakCalistirmaIstegi2
      );

      this.sisnetSatislardetay = sqlResult2.data;

      // Sorgudan gelen datayı popup içinden seçip aldım.
    },
    async listele() {
      var stepBar = ozelLoading.vsfunction({
        stepList: [
          "Uçantay Verileri Getiriliyor",
          "Sistem Stoklar ve Satışlar Getiriliyor",
          "Sisnet Bayi Stokları Getiriliyor",
          "Sisnet Araç Stokları Getiriliyor",
          "Sisnet Satış Verileri Getiriliyor",
          "Veriler Hazırlanıyor"
        ],
        type: "corners"
      });
      stepBar.$data.activeStep = 0;

      //Uçantay IN için kodlar çekilir kriter olarak verilir
      var responseParam1 = await this.$http.get(
        "GenelAmacli/GetByRef01In?ref01=UcantaySisnetSistemStokDevirRaporu"
      );

      //Tüm Kodlar IN için kodlar çekilir kriter olarak verilir
      var responseParam2 = await this.$http.get(
        "GenelAmacli/GetByRef01_0205060708In?ref01=UcantaySisnetSistemStokDevirRaporu"
      );

      //Parametrelerin hepsi çekilir
      var responseData = await this.$http.get(
        "GenelAmacli/GetByRef01?ref01=UcantaySisnetSistemStokDevirRaporu"
      );

      this.kriterler1 = {
        metin1: responseParam1.data,
        queryKey: "UcantaySisnetSistem10"
      };

      var response = await this.$http.post(
        "v1/Dynamic/GetQueryReplaceData",
        this.kriterler1
      );

      var satirlar = JSON.parse(response.data.data.dataJson);
      satirlar.forEach(or => {
        var dbdat = responseData.data.filter(s => s.reftexT02 == or.KOD)[0];
        or.KANAL = dbdat.reftexT04;
        or.KOD2 =
          dbdat.reftexT05 == null || dbdat.reftexT05 == ""
            ? ""
            : dbdat.reftexT05;
        or.KOD3 =
          dbdat.reftexT06 == null || dbdat.reftexT06 == ""
            ? ""
            : dbdat.reftexT06;
        or.KOD4 =
          dbdat.reftexT07 == null || dbdat.reftexT07 == ""
            ? ""
            : dbdat.reftexT07;
        or.KOD5 =
          dbdat.reftexT08 == null || dbdat.reftexT08 == ""
            ? ""
            : dbdat.reftexT08;
      });

      stepBar.$data.activeStep = 1;
      await this.SoapServisiCalistirma(responseData.data);

      stepBar.$data.activeStep = 2;
      await this.SisnetBayiStoklariOracleIstek(responseParam2.data);

      stepBar.$data.activeStep = 3;
      await this.SisnetAracStoklariOracleIstek(responseParam2.data);

      stepBar.$data.activeStep = 4;
      await this.SisnetSatislarOracleIstek(responseParam2.data);
      stepBar.$data.activeStep = 5;

      satirlar.forEach(or => {
        or.SISTEMSTOK = 0;
        or.SISNETSTOK = 0;
        or.SISTEMHIZ = 0;
        or.SISNETHIZ = 0;

        this.sistemStoklar
          .filter(
            s =>
              s.KOD == or.KOD ||
              s.KOD == or.KOD2 ||
              s.KOD == or.KOD3 ||
              s.KOD == or.KOD4 ||
              s.KOD == or.KOD5
          )
          .forEach(item => (or.SISTEMSTOK += item.MIKTAR));

        this.sisnetBayiStoklari
          .filter(
            s =>
              s.MAMUL_NO == or.KOD ||
              s.MAMUL_NO == or.KOD2 ||
              s.MAMUL_NO == or.KOD3 ||
              s.MAMUL_NO == or.KOD4 ||
              s.MAMUL_NO == or.KOD5
          )
          .forEach(item => (or.SISNETSTOK += item.KOLI));

        this.sisnetAracStoklari
          .filter(
            s =>
              s.MAMUL_NO == or.KOD ||
              s.MAMUL_NO == or.KOD2 ||
              s.MAMUL_NO == or.KOD3 ||
              s.MAMUL_NO == or.KOD4 ||
              s.MAMUL_NO == or.KOD5
          )
          .forEach(item => (or.SISNETSTOK += item.KOLI));

        this.sistemSatislar
          .filter(
            s =>
              s.KOD == or.KOD ||
              s.KOD == or.KOD2 ||
              s.KOD == or.KOD3 ||
              s.KOD == or.KOD4 ||
              s.KOD == or.KOD5
          )
          .forEach(item => (or.SISTEMHIZ += item.MIKTAR));

        this.sisnetSatislar
          .filter(
            s =>
              s.MAMUL_NO == or.KOD ||
              s.MAMUL_NO == or.KOD2 ||
              s.MAMUL_NO == or.KOD3 ||
              s.MAMUL_NO == or.KOD4 ||
              s.MAMUL_NO == or.KOD5
          )
          .forEach(item => (or.SISNETHIZ += item.KOLI));

        // const rekrarReq = [];
        // this.sisnetSatislar
        //   .filter(
        //     s =>
        //       s.MAMUL_NO == or.KOD ||
        //       s.MAMUL_NO == or.KOD2 ||
        //       s.MAMUL_NO == or.KOD3 ||
        //       s.MAMUL_NO == or.KOD4 ||
        //       s.MAMUL_NO == or.KOD5
        //   )
        //   .forEach(item => {
        //     var datacc = rekrarReq.filter(
        //       z =>
        //         z.MAMUL_NO == item.MAMUL_NO &&
        //         z.ID_CARIKOD_SUBE == item.ID_CARIKOD_SUBE
        //     );
        //     //
        //     // var datacc = rekrarReq.filter(z => z.ID_CARIKOD == item.ID_CARIKOD);ID_CARIKOD_SUBE

        //     if (datacc.length == 0) {
        //       const reqItem = {
        //         MAMUL_NO: item.MAMUL_NO,
        //         ID_CARIKOD: item.ID_CARIKOD
        //       };
        //       rekrarReq.push(reqItem);
        //     }
        //   });

        or.NOKTASAYISI = 0;
      });

      var tumKodlariAl = "";
      for (var i = 0; i < satirlar.length; i++) {
        satirlar[i].PIYASAOZEL =
          satirlar[i].KOD2 +
          " " +
          satirlar[i].KOD3 +
          " " +
          satirlar[i].KOD4 +
          " " +
          satirlar[i].KOD5;

        tumKodlariAl +=
          "'" +
          satirlar[i].KOD +
          "','" +
          satirlar[i].KOD2 +
          "','" +
          satirlar[i].KOD3 +
          "','" +
          satirlar[i].KOD4 +
          "','" +
          satirlar[i].KOD5 +
          "'";

        // Son satır hariç, araya virgül ekle
        if (i < satirlar.length - 1) {
          tumKodlariAl += ",";
        }
      }

      await this.aylikNoktaSayilari(tumKodlariAl);

      for (var x = 0; x < satirlar.length; x++) {
        satirlar[x].UCANTAYHIZ3AY = Number(
          Math.round(satirlar[x].UCANTAYHIZ / 3).toFixed(0)
        );
        satirlar[x].SISTEMHIZ3AY = Number(
          Math.round(satirlar[x].SISTEMHIZ / 3).toFixed(0)
        );
        satirlar[x].SISNETHIZ3AY = Number(
          Math.round(satirlar[x].SISNETHIZ / 3).toFixed(0)
        );
        if (satirlar[x].SISTEMSTOK > 0 && satirlar[x].SISTEMHIZ3AY) {
          satirlar[x].YETERLISTOKSISTEMPAZ = Number(
            Math.round(
              satirlar[x].SISTEMSTOK / satirlar[x].SISTEMHIZ3AY
            ).toFixed(0)
          );
        } else {
          satirlar[x].YETERLISTOKSISTEMPAZ = 0;
        }
        if (satirlar[x].SISNETSTOK > 0 && satirlar[x].SISNETHIZ3AY) {
          satirlar[x].YETERLISTOKSISNETPAZ = Number(
            Math.round(
              satirlar[x].SISNETSTOK / satirlar[x].SISNETHIZ3AY
            ).toFixed(0)
          );
        } else {
          satirlar[x].YETERLISTOKSISNETPAZ = 0;
        }
      }
      if (this.noktaSayilari.length > 0) {
        var degerler = this.noktaSayilari;

        for (var i = 0; i < degerler.length; i++) {
          for (var a = 0; a < satirlar.length; a++) {
            if (
              satirlar[a].KOD == degerler[i].KOD ||
              satirlar[a].KOD2 == degerler[i].KOD ||
              satirlar[a].KOD3 == degerler[i].KOD ||
              satirlar[a].KOD4 == degerler[i].KOD ||
              satirlar[a].KOD5 == degerler[i].KOD
            ) {
              satirlar[a].NOKTASAYISI = degerler[i].SAYI;
            }
          }
        }
      }

      this.dataSource = satirlar;
      ozelLoading.close();

      this.raporGuncelle();
    },

    async SoapServisiCalistirma(satirlar) {
      var uzakKaynakCalistirmaIstegi = {
        ApiRequestType: 0, //0 POST //1 GET
        ResourceKey: "SistemPazarlamaSOAP", //Talep Gönderen Firmanın Hangi Kaynağı
        DataList: [] //Burada talep için gerekli parametreleri veriyoruz.
      };

      //Bu isteğin iskeleti içindeki @RowValues kısmına ekleme yapılacak.
      var reqDataValue =
        '<soapenv:Envelope xmlns:soapenv="http://schemas.xmlsoap.org/soap/envelope/" xmlns:urn="urn:sap-com:document:sap:rfc:functions">' +
        "<soapenv:Header/>" +
        " <soapenv:Body>" +
        "<urn:ZKR_SAP_TO_UCT>" +
        "<MATNR_LIST>" +
        "@RowValues" +
        "</MATNR_LIST>" +
        " </urn:ZKR_SAP_TO_UCT>" +
        "</soapenv:Body>" +
        "</soapenv:Envelope>";
      //iskeletin RowValues kısmına gelecek değerin iskeleti.
      var reqDataRowValue = "<item>" + "<MATNR>@Parameter</MATNR>" + "</item>";

      satirlar.forEach(item => {
        if (item.reftexT02 != null && item.reftexT02 != "") {
          var row1 = reqDataRowValue.replace(
            "@Parameter",
            ("00000000000000000" + item.reftexT02.trim()).substr(-18)
          );

          reqDataValue = reqDataValue.replace(
            "@RowValues",
            row1 + " @RowValues"
          );
        }

        if (item.reftexT05 != null && item.reftexT05 != "") {
          var row1 = reqDataRowValue.replace(
            "@Parameter",
            ("00000000000000000" + item.reftexT05.trim()).substr(-18)
          );
          reqDataValue = reqDataValue.replace(
            "@RowValues",
            row1 + " @RowValues"
          );
        }

        if (item.reftexT06 != null && item.reftexT06 != "") {
          var row1 = reqDataRowValue.replace(
            "@Parameter",
            ("00000000000000000" + item.reftexT06.trim()).substr(-18)
          );
          reqDataValue = reqDataValue.replace(
            "@RowValues",
            row1 + " @RowValues"
          );
        }

        if (item.reftexT07 != null && item.reftexT07 != "") {
          var row1 = reqDataRowValue.replace(
            "@Parameter",
            ("00000000000000000" + item.reftexT07.trim()).substr(-18)
          );
          reqDataValue = reqDataValue.replace(
            "@RowValues",
            row1 + " @RowValues"
          );
        }

        if (item.reftexT08 != null && item.reftexT08 != "") {
          var row1 = reqDataRowValue.replace(
            "@Parameter",
            ("00000000000000000" + item.reftexT08.trim()).substr(-18)
          );
          reqDataValue = reqDataValue.replace(
            "@RowValues",
            row1 + " @RowValues"
          );
        }
      });

      //TEKLİ EKLEME
      reqDataValue = reqDataValue.replace("@RowValues", "");

      //ÇOKLU EKLEME Static dinamik bir ekleme gerekirse for gibi yada seçilenler için gibi olacaksa istek onuda yaparım.
      //reqDataValue = reqDataRowValue.replace("@RowValues",row1+ " "+row2);

      uzakKaynakCalistirmaIstegi.DataList.push({
        Key: "ReqData",
        Value: reqDataValue
      });

      uzakKaynakCalistirmaIstegi.DataList.push({
        Key: "UrlPath",
        Value:
          "sap/bc/srt/rfc/sap/zkr_sap_to_uct_ws/500/zkr_sap_to_uct_ws/zkr_sap_to_uct_ws_binding"
      });

      uzakKaynakCalistirmaIstegi.DataList.push({
        Key: "SOAPAction",
        Value: ""
      });
      try {
        //console.clear();
        //console.log("burada başldo");
        //console.log(uzakKaynakCalistirmaIstegi);

        var soapResult = await this.$http.post(
          "Resource/Rc",
          uzakKaynakCalistirmaIstegi
        );

        //console.log(soapResult);

        var cleanJson = convert.xml2js(soapResult.data, {
          compact: true,
          trim: true,
          nativeType: true
        });

        var ZKR_SAP_TO_UCT_TT01 =
          cleanJson["soap-env:Envelope"]["soap-env:Body"][
            "n0:ZKR_SAP_TO_UCTResponse"
          ]["ZKR_SAP_TO_UCT_TT01"];

        var ZKR_SAP_TO_UCT_TT02 =
          cleanJson["soap-env:Envelope"]["soap-env:Body"][
            "n0:ZKR_SAP_TO_UCTResponse"
          ]["ZKR_SAP_TO_UCT_TT02"];

        var ZKR_SAP_TO_UCT_TT01Satirlari = [];
        ZKR_SAP_TO_UCT_TT01.item.forEach(or => {
          const satir = {
            TARIH: or.FKDAT._text,
            MIKTAR: or.FKIMG._text,
            EVRAKNO: or.KUNNR._text,
            AD: or.MAKTX._text,
            KOD: or.MATNR._text,
            MUSTERI: or.NAME1._text,
            BIRIM: or.VRKME._text
          };
          ZKR_SAP_TO_UCT_TT01Satirlari.push(satir);
        });

        var ZKR_SAP_TO_UCT_TT02Satirlari = [];
        ZKR_SAP_TO_UCT_TT02.item.forEach(or => {
          const satir = {
            MIKTAR: or.LABST._text - or.OMENG._text,
            AD: or.MAKTX._text,
            KOD: or.MATNR._text,
            BIRIM: or.MEINS._text
          };
          ZKR_SAP_TO_UCT_TT02Satirlari.push(satir);
        });

        this.sistemStoklar = ZKR_SAP_TO_UCT_TT02Satirlari;
        // console.log(this.sistemStoklar);
        this.sistemSatislar = ZKR_SAP_TO_UCT_TT01Satirlari;
      } catch (e) {
        console.log(e);
      }
    },
    async SisnetBayiStoklariOracleIstek(tumkodlar) {
      var uzakKaynakCalistirmaIstegi = {
        ApiRequestType: 1, //0 POST //1 GET
        ResourceKey: "CozbiOracle", //Talep Gönderen Firmanın Hangi Kaynağı
        DataList: [] //Burada talep için gerekli parametreleri veriyoruz.
      };
      uzakKaynakCalistirmaIstegi.DataList.push({
        Key: "QueryKey",
        Value: "UcantaySisnetSistem35"
      });
      uzakKaynakCalistirmaIstegi.DataList.push({
        Key: "@KRITER1",
        Value: tumkodlar
      });

      var sqlResult = await this.$http.post(
        "Resource/Rc",
        uzakKaynakCalistirmaIstegi
      );
      this.sisnetBayiStoklari = sqlResult.data;
    },
    async SisnetAracStoklariOracleIstek(tumkodlar) {
      var uzakKaynakCalistirmaIstegi = {
        ApiRequestType: 1, //0 POST //1 GET
        ResourceKey: "CozbiOracle", //Talep Gönderen Firmanın Hangi Kaynağı
        DataList: [] //Burada talep için gerekli parametreleri veriyoruz.
      };
      uzakKaynakCalistirmaIstegi.DataList.push({
        Key: "QueryKey",
        Value: "UcantaySisnetSistem36"
      });

      uzakKaynakCalistirmaIstegi.DataList.push({
        Key: "@KRITER1",
        Value: tumkodlar
      });

      var sqlResult = await this.$http.post(
        "Resource/Rc",
        uzakKaynakCalistirmaIstegi
      );
      this.sisnetAracStoklari = sqlResult.data;
    },
    async SisnetSatislarOracleIstek(tumkodlar) {
      var uzakKaynakCalistirmaIstegi = {
        ApiRequestType: 1, //0 POST //1 GET
        ResourceKey: "CozbiOracle", //Talep Gönderen Firmanın Hangi Kaynağı
        DataList: [] //Burada talep için gerekli parametreleri veriyoruz.
      };
      uzakKaynakCalistirmaIstegi.DataList.push({
        Key: "QueryKey",
        Value: "UcantaySisnetSistem30"
      });

      uzakKaynakCalistirmaIstegi.DataList.push({
        Key: "@KRITER1",
        Value: tumkodlar
      });

      var sqlResult = await this.$http.post(
        "Resource/Rc",
        uzakKaynakCalistirmaIstegi
      );
      this.sisnetSatislar = sqlResult.data;
      //  console.log(this.sisnetSatislar);
    },
    // burada raporun sonucunu postgre sql e genel amaclı tabloya kaydediyorum.
    async raporKaydet() {
      this.$vs.loading();
      var jsonData = JSON.stringify(this.dataSource);
      let newRecordRequest = {
        REFTEXT01: "RAPORSONUCU",
        REFTEXT02: "UCANTAYSISNETRAPORKAYDI",
        REFTEXT03: jsonData,
        REFTEXT04: new Date(),
        REFTEXT05: "",
        REFTEXT06: "",
        REFTEXT07: "",
        REFTEXT08: "",
        REFTEXT09: "",
        REFTEXT10: ""
      };

      this.$http
        .post("GenelAmacli/Create", newRecordRequest)
        .then(response => {
          this.$vs.notify({
            title: "Başarılı",
            text: "Kayıt Başarılı!",
            color: "success",
            position: "top-center"
          });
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
    },
    async raporGuncelle() {
      var jsonData = JSON.stringify(this.dataSource);
      let newRecordRequest = {
        id: this.updateId,
        REFTEXT01: "RAPORSONUCU",
        REFTEXT02: "UCANTAYSISNETRAPORKAYDI",
        REFTEXT03: jsonData,
        REFTEXT04: new Date(),
        REFTEXT05: "",
        REFTEXT06: "",
        REFTEXT07: "",
        REFTEXT08: "",
        REFTEXT09: "",
        REFTEXT10: ""
      };

      this.$http
        .put("GenelAmacli/Update", newRecordRequest)
        .then(response => {
          this.$vs.notify({
            title: "Başarılı",
            text: "Güncellendi.",
            color: "success",
            position: "top-center"
          });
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
    // async requestType() {
    //   if (this.sendType == "Update") {
    //     this.raporGuncelle();
    //   } else if (this.sendType == "Create") {
    //     this.raporKaydet();
    //   } else {
    //     return;
    //   }
    // },

    // Rapor Kayıt Tipimi Belirliyorum.
    async selectList() {
      this.$vs.loading();
      try {
        var response = await this.$http.get(
          "GenelAmacli/GetByRef02?ref01=RAPORSONUCU&ref02=UCANTAYSISNETRAPORKAYDI"
        );
        if (response.status == 200) {
          if (response.data.length > 0) {
            this.sendType = "Update";
            this.updateId = response.data[0].id;
          } else {
            this.sendType = "Create";
          }
        } else {
          this.$vs.notify({
            title: "Hata",
            text: response.data,
            color: "danger",
            position: "top-center"
          });
        }
        this.$vs.loading.close();
      } catch (e) {
        this.$vs.loading.close();
        this.$vs.notify({
          title: "Hata",
          text: "Bir sorun oluştu lütfen daha sonra tekrar deneyiniz.",
          color: "danger",
          position: "top-center"
        });
      }
    }
  },
  async created() {
    this.selectList();
  }
};
</script>
<style lang="scss">
@import "@/assets/scss/vuexy/pages/profile.scss";
#divElement {
  position: absolute;
  top: 50%;
  left: 50%;
  margin-top: -50px;
  margin-left: -50px;
  width: 100px;
  height: 100px;
}
</style>
