<template>
  <div>
    <div class="vx-row">
      <!-- <div class="vx-col w-full sm:w-1/2 md:w-1/2 lg:w-1/4 xl:w-1/4 mb-base">
        <statistics-card-line
          icon="ActivityIcon"
          icon-right
          :statistic="birinciSatirGunluk | toCurrency(aktifParaBirimi)"
          statisticTitle="Bugün Yapılan Satışlar"
        />
      </div> -->

      <div class="vx-col w-full sm:w-1/2 md:w-1/2 lg:w-2/4 xl:w-2/4 mb-base">
        <vx-card>
          <div class="vx-row w-full">
            <div
              class="
                vx-col
                w-full
                text-center
                mt-4
                sm:w-1/3
                md:w-1/3
                lg:w-2/6
                xl:w-2/6
              "
              slot="no-body-bottom"
            >
              <div
                class="
                  w-2/2
                  border border-solid
                  d-theme-border-grey-light
                  border-r-0 border-b-0 border-l-0
                "
              >
                <p class="mt-4">Bu Günün Satış Tutarı</p>
                <p class="mb-4 text-2xl font-semibold">
                  {{ birinciSatirGunluk | toCurrency(aktifParaBirimi) }}
                  <feather-icon
                    icon="ChevronDownIcon"
                    svgClasses="h-5 w-5"
                    class="align-middle"
                    style="color: black"
                    @click="detayclick('bugun')"
                  />
                </p>
              </div>
            </div>
            <div
              class="
                vx-col
                w-full
                text-center
                mt-4
                sm:w-1/3
                md:w-1/3
                lg:w-2/6
                xl:w-2/6
              "
              slot="no-body-bottom"
            >
              <div
                class="
                  w-2/2
                  border border-solid
                  d-theme-border-grey-light
                  border-r-0 border-b-0 border-l-0
                "
                style="border-color: greenyellow"
              >
                <p class="mt-4">Bu Haftanın Satış Tutarı</p>
                <p class="mb-4 text-2xl font-semibold">
                  {{ birinciSatirHaftalik | toCurrency(aktifParaBirimi) }}
                  <feather-icon
                    icon="ChevronDownIcon"
                    svgClasses="h-5 w-5"
                    class="align-middle"
                    style="color: black"
                    @click="detayclick('buhafta')"
                  />
                </p>
              </div>
            </div>
            <div
              class="
                vx-col
                w-full
                text-center
                mt-4
                sm:w-1/3
                md:w-1/3
                lg:w-2/6
                xl:w-2/6
              "
              slot="no-body-bottom"
            >
              <div
                class="
                  w-2/2
                  border border-solid
                  d-theme-border-grey-light
                  border-r-0 border-b-0 border-l-0
                "
                style="border-color: green"
              >
                <p class="mt-4">Bu Ayın Satış Tutarı</p>
                <p class="mb-0 text-2xl font-semibold">
                  {{ birinciSatirAylik | toCurrency(aktifParaBirimi) }}
                  <feather-icon
                    icon="ChevronDownIcon"
                    svgClasses="h-5 w-5"
                    class="align-middle"
                    style="color: black"
                    @click="detayclick('buay')"
                  />
                </p>
              </div>
            </div>
          </div>
          <!--  -->
        </vx-card>
      </div>

      <div
        class="vx-col w-full sm:w-1/2 md:w-1/2 lg:w-1/4 xl:w-1/4 mb-base"
        style="padding-left: 0; padding-right: 0"
      >
        <vx-card title="Geçen seneye kıyasla bu sene satışların durumu">
          <!-- CHART -->
          <template slot="no-body">
            <div class="mt-10">
              <vue-apex-charts
                type="radialBar"
                height="240"
                :options="yillikFark.chartOptions"
                :series="yillikFark.series"
              />
            </div>
          </template>

          <!-- DATA -->
          <div
            class="flex justify-between text-center mt-6"
            slot="no-body-bottom"
          >
            <div
              class="
                w-1/2
                border border-solid
                d-theme-border-grey-light
                border-r-0 border-b-0 border-l-0
              "
            >
              <p class="mt-4">Geçen Yıl Satış Tutarı</p>
              <p class="mb-4 text-2xl font-semibold">
                {{ yillikFark.gecenYil | toCurrency(aktifParaBirimi) }}
                <feather-icon
                  icon="ChevronDownIcon"
                  svgClasses="h-5 w-5"
                  class="align-middle"
                  style="color: darkgrey"
                />
              </p>
            </div>
            <div
              class="
                w-1/2
                border border-solid
                d-theme-border-grey-light
                border-r-0 border-b-0
              "
            >
              <p class="mt-4">Bu Yıl Satış Tutarı</p>
              <p class="mb-4 text-2xl font-semibold">
                {{ yillikFark.buYil | toCurrency(aktifParaBirimi) }}
                <feather-icon
                  icon="ChevronDownIcon"
                  svgClasses="h-5 w-5"
                  class="align-middle"
                  style="color: black"
                  @click="detayclick('buyil')"
                />
              </p>
            </div>
          </div>
        </vx-card>
      </div>
    </div>
    <div class="vx-row">
      <!-- LINE CHART -->
      <div class="vx-col w-full md:w-3/4 mb-base"></div>
      <!-- RADIAL CHART -->
      <div class="vx-col w-full md:w-1/4 mb-base"></div>
    </div>

    <vs-popup
      class="holamundo"
      :title="popupbaslik"
      :active.sync="detaypopupAdd"
      style="z-index: 9 !important"
    >
      <div
        class="vx-row options w-full"
        style="
          width: 100%;
          margin: auto;
          margin-top: 0px;
          padding-top: 5px;
          padding-bottom: 5px;
        "
      >
        <vs-button
          class="vx-col w-full md:w-1/3"
          color="success"
          type="border"
          icon-pack="feather"
          icon="icon-users"
          size="large"
          style="
            height: 60px !important ;
            width: 48% !important;
            margin-right: 5px !important;
          "
          @click="secimclick('musteri')"
          >Müşteri Bazlı Satışlar</vs-button
        >

        <vs-button
          class="vx-col w-full md:w-1/3"
          color="warning"
          type="border"
          icon-pack="feather"
          icon="icon-codepen"
          size="large"
          style="height: 60px !important ; width: 50% !important"
          @click="secimclick('urun')"
          >Ürün Bazlı Satışlar</vs-button
        >
      </div>
    </vs-popup>

    <vs-popup
      fullscreen
      class="holamundo"
      title="Bu Ayın Müşteri Bazlı Satış Detayları"
      :active.sync="buaymusteripopupAdd"
      style="z-index: 9 !important"
    >
      <div
        class="vx-row options w-full"
        style="
          width: 100%;
          margin: auto;
          margin-top: 0px;
          padding-top: 5px;
          padding-bottom: 5px;
        "
      >
        <DxDataGrid
          :data-source="dataSourcemusteridetay"
          width="100%"
          height="550px"
          :word-wrap-enabled="false"
          :columns="columnsmusteridetay"
          :selected-row-keys="selectedRowKeys"
          :show-borders="true"
          :show-row-lines="true"
          :row-alternation-enabled="true"
          :allow-column-reordering="true"
          :allow-column-resizing="true"
          :column-auto-width="true"
          :remote-operations="false"
          column-resizing-mode="widget"
          :column-min-width="50"
          @exporting="onExporting"
        >
          <!-- <DxPaging :page-size="10" /> -->
          <DxPaging :enabled="false" />
          <DxScrolling column-rendering-mode="virtual" />
          <DxPager
            :show-page-size-selector="true"
            :allowed-page-sizes="pageSizes"
            :show-info="true"
          />
          <DxColumnFixing :enabled="true" />
          <DxStateStoring
            :enabled="true"
            type="custom"
            storage-key="storage"
            :customSave="saveLayoutmusteridetay"
          />
          <DxColumnChooser :enabled="true" />
          <DxGroupPanel :visible="true" />
          <DxHeaderFilter :visible="true" />
          <DxFilterRow :visible="true" />
          <DxFilterPanel :visible="true" style="z-index: 10 !important" />
          <DxGrouping :auto-expand-all="true" />
          <DxExport :enabled="true" :allow-export-selected-data="true" />
          <DxSummary>
            <DxTotalItem
              column="CH_ISKONTOLUTOPLAM"
              value-format="#,##0.00"
              summary-type="sum"
              display-format="{0}"
              alignment="right"
            />
          </DxSummary>
        </DxDataGrid>
      </div>
    </vs-popup>

    <vs-popup
      fullscreen
      class="holamundo"
      title="Bu Ayın Ürün Bazlı Satış Detayları"
      :active.sync="buayurunpopupAdd"
      style="z-index: 9 !important"
    >
      <div
        class="vx-row options w-full"
        style="
          width: 100%;
          margin: auto;
          margin-top: 0px;
          padding-top: 5px;
          padding-bottom: 5px;
        "
      >
        <DxDataGrid
          :data-source="dataSourceurundetay"
          width="100%"
          height="550px"
          :word-wrap-enabled="false"
          :columns="columnsurundetay"
          :selected-row-keys="selectedRowKeys"
          :show-borders="true"
          :show-row-lines="true"
          :row-alternation-enabled="true"
          :allow-column-reordering="true"
          :allow-column-resizing="true"
          :column-auto-width="true"
          :remote-operations="false"
          column-resizing-mode="widget"
          :column-min-width="50"
          @exporting="onExporting"
        >
          <!-- <DxPaging :page-size="10" /> -->
          <DxPaging :enabled="false" />
          <DxScrolling column-rendering-mode="virtual" />
          <DxPager
            :show-page-size-selector="true"
            :allowed-page-sizes="pageSizes"
            :show-info="true"
          />
          <DxColumnFixing :enabled="true" />
          <DxStateStoring
            :enabled="true"
            type="custom"
            storage-key="storage"
            :customSave="saveLayouturundetay"
          />
          <DxColumnChooser :enabled="true" />
          <DxGroupPanel :visible="true" />
          <DxHeaderFilter :visible="true" />
          <DxFilterRow :visible="true" />
          <DxFilterPanel :visible="true" style="z-index: 10 !important" />
          <DxGrouping :auto-expand-all="true" />
          <DxExport :enabled="true" :allow-export-selected-data="true" />
          <DxSummary>
            <DxTotalItem
              column="CH_ISKONTOLUTOPLAM"
              value-format="#,##0.00"
              summary-type="sum"
              display-format="{0}"
              alignment="right"
            />
          </DxSummary>
        </DxDataGrid>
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
  DxPaging,
} from "devextreme-vue/data-grid";
import notify from "devextreme/ui/notify";
import { DxPopup } from "devextreme-vue/popup";
import { DxScrollView } from "devextreme-vue/scroll-view";
import { exportDataGrid } from "devextreme/excel_exporter";
import ExcelJS from "exceljs";
import saveAs from "file-saver";
import DxButton from "devextreme-vue/button";
import DxCheckBox from "devextreme-vue/check-box";
import { VueContext } from "vue-context";
import DataSource from "devextreme/data/data_source";
import ArrayStore from "devextreme/data/array_store";

import StatisticsCardLine from "@/components/statistics-cards/StatisticsCardLine.vue";
import VueApexCharts from "vue-apexcharts";
var emitter = require("tiny-emitter/instance");

export default {
  name: "FinansHome",
  components: {
    StatisticsCardLine,
    VueApexCharts,
    VueContext,
    DxCheckBox,
    DxPopup,
    DxScrollView,
    DxButton,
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
    DxPaging,
  },

  data() {
    return {
      columnsmusteridetay: [],
      columnsurundetay: [],
      dataSourcemusteridetay: new DataSource({
        store: new ArrayStore({
          data: null,
          key: "ID",
        }),
      }),
      dataSourceurundetay: new DataSource({
        store: new ArrayStore({
          data: null,
          key: "ID",
        }),
      }),
      bakilmakistenendetay: "",
      detaypopupAdd: false,
      buaymusteripopupAdd: false,
      buayurunpopupAdd: false,
      popupbaslik: "",
      aktifParaBirimi: "$",
      birinciSatirGunluk: 0,
      birinciSatirHaftalik: 0,
      birinciSatirAylik: 0,
      birinciSatirYillik: 0,

      pageSizes: 10,
      pageSizes: [50, 100, 200, 500],

      yillikFark: {
        series: [],
        gecenYil: 0,
        buYil: 0,
        chartOptions: {
          plotOptions: {
            radialBar: {
              size: 110,
              startAngle: -150,
              endAngle: 150,
              hollow: {
                size: "77%",
              },
              track: {
                background: "#bfc5cc",
                strokeWidth: "50%",
              },
              dataLabels: {
                name: {
                  show: false,
                },
                value: {
                  offsetY: 18,
                  color: "#99a2ac",
                  fontSize: "4rem",
                },
              },
            },
          },
          colors: ["#00db89"],
          fill: {
            type: "gradient",
            gradient: {
              shade: "dark",
              type: "horizontal",
              shadeIntensity: 0.5,
              gradientToColors: ["#00b5b5"],
              inverseColors: true,
              opacityFrom: 1,
              opacityTo: 1,
              stops: [0, 100],
            },
          },
          stroke: {
            lineCap: "round",
          },
          chart: {
            sparkline: {
              enabled: true,
            },
            dropShadow: {
              enabled: true,
              blur: 3,
              left: 1,
              top: 1,
              opacity: 0.1,
            },
          },
        },
      },
    };
  },
  async created() {
    // Burası sayfa yetkisi kontrolü için
    var response = localStorage.getItem("WebOzelAnasayfa");
    if (response != "finansHome") {
      this.$router.push({
        name: "home",
      });
    }
    // Burası sayfa yetkisi kontrolü için
    var self = this;
    emitter.on("ParaBirimiDegisti", function (paraBirimi) {
      self.aktifParaBirimi = paraBirimi;
      self.Load();
    });
    await this.Load();
    this.initTablemusteridetay();
    this.initTableurundetay();
  },
  methods: {
    async detayclick(deger) {
      if (deger == "bugun") {
        this.bakilmakistenendetay = "bugun";
        this.popupbaslik =
          "Bu günün satış detaylarına ulaşmak için rapor tipini seçiniz.";
      }
      if (deger == "buhafta") {
        this.bakilmakistenendetay = "buhafta";
        this.popupbaslik =
          "Bu haftanın satış detaylarına ulaşmak için rapor tipini seçiniz.";
      }
      if (deger == "buay") {
        this.bakilmakistenendetay = "buay";
        this.popupbaslik =
          "Bu ayın satış detaylarına ulaşmak için rapor tipini seçiniz.";
      }
      if (deger == "buyil") {
        this.bakilmakistenendetay = "buyil";
        this.popupbaslik =
          "Bu yılın satış detaylarına ulaşmak için rapor tipini seçiniz.";
      }
      this.detaypopupAdd = true;
    },

    async secimclick(deger) {
      this.detaypopupAdd = false;
      if (deger == "musteri") {
        this.buaymusteripopupAdd = true;
        if (this.bakilmakistenendetay == "bugun") {
          this.kriterler1 = {
            queryKey: "FinansHomeMusteriBazliDetayGunluk",
          };
        }
        if (this.bakilmakistenendetay == "buhafta") {
          this.kriterler1 = {
            queryKey: "FinansHomeMusteriBazliDetayHaftalik",
          };
        }
        if (this.bakilmakistenendetay == "buay") {
          this.kriterler1 = {
            queryKey: "FinansHomeMusteriBazliDetayAylik",
          };
        }
        if (this.bakilmakistenendetay == "buyil") {
          this.kriterler1 = {
            queryKey: "FinansHomeMusteriBazliDetayYil",
          };
        }
      }
      if (deger == "urun") {
        this.buayurunpopupAdd = true;
        if (this.bakilmakistenendetay == "bugun") {
          this.kriterler1 = {
            queryKey: "FinansHomeUrunBazliDetayGunluk",
          };
        }
        if (this.bakilmakistenendetay == "buhafta") {
          this.kriterler1 = {
            queryKey: "FinansHomeUrunBazliDetayHaftalik",
          };
        }
        if (this.bakilmakistenendetay == "buay") {
          this.kriterler1 = {
            queryKey: "FinansHomeUrunBazliDetayAylik",
          };
        }
        if (this.bakilmakistenendetay == "buyil") {
          this.kriterler1 = {
            queryKey: "FinansHomeUrunBazliDetayYil",
          };
        }
      }

      var response = await this.$http.post(
        "v1/Dynamic/GetQueryReplaceData",
        this.kriterler1
      );

      if (deger == "musteri") {
        this.dataSourcemusteridetay = new DataSource({
          store: new ArrayStore({
            data: JSON.parse(response.data.data.dataJson),
            key: "ID",
          }),
        });
      }

      if (deger == "urun") {
        this.dataSourceurundetay = new DataSource({
          store: new ArrayStore({
            data: JSON.parse(response.data.data.dataJson),
            key: "ID",
          }),
        });
      }
    },
    async BirinciSatirVerileri() {
      var gunlukSatislar = await this.Select("PanelGunBazliSatisTutarlari");
      var haftalikSatislar = await this.Select("PanelHaftaBazliSatisTutarlari");
      var aylikSatislar = await this.Select("PanelAyBazliSatisTutarlari");
      var yillikSatislar = await this.Select("PanelYilBazliSatisTutarlari");
      var gecenYillikSatislar = await this.Select(
        "PanelGecenYilBazliSatisTutarlari"
      );
      this.birinciSatirGunluk = this.TutarGetir(gunlukSatislar);
      this.birinciSatirHaftalik = this.TutarGetir(haftalikSatislar);
      this.birinciSatirAylik = this.TutarGetir(aylikSatislar);
      this.birinciSatirYillik = this.TutarGetir(yillikSatislar);
      this.yillikFark.buYil = this.TutarGetir(yillikSatislar);
      this.yillikFark.gecenYil = this.TutarGetir(gecenYillikSatislar);
      this.yillikFark.series = [];
      this.yillikFark.series.push(
        Math.round(
          ((this.yillikFark.buYil * 100) / this.yillikFark.gecenYil).toFixed(2)
        )
      );
    },
    TutarGetir(liste) {
      if (this.aktifParaBirimi == "$") {
        return liste.length > 0 ? liste[0].USD_TUTAR : 0;
      } else if (this.aktifParaBirimi == "€") {
        return liste.length > 0 ? liste[0].EUR_TUTAR : 0;
      } else {
        return liste.length > 0 ? liste[0].TL_TUTAR : 0;
      }
    },
    async Select(sorguKeyi) {
      const kosullar = {
        metin1: "",
        queryKey: sorguKeyi,
      };
      var sonuc = await this.$http.post(
        "v1/Dynamic/GetQueryReplaceData",
        kosullar
      );
      return JSON.parse(sonuc.data.data.dataJson);
    },
    async Load() {
      this.$vs.loading();
      this.aktifParaBirimi = localStorage.getItem("seciliPara");
      if (this.aktifParaBirimi == null) {
        this.aktifParaBirimi = "₺";
      } else if (this.aktifParaBirimi == undefined) {
        this.aktifParaBirimi = "₺";
      }
      await this.BirinciSatirVerileri();
      this.$vs.loading.close();
    },
    async saveLayoutmusteridetay(state) {
      state.columns.forEach((element) => {
        var column_custom_ref = this.columnsmusteridetay.filter(
          (x) => x.dataField == element.dataField
        )[0];
        if (column_custom_ref.cellTemplate != null)
          element.cellTemplate = column_custom_ref.cellTemplate;
        if (column_custom_ref.format != null)
          element.format = column_custom_ref.format;
        if (column_custom_ref.minWidth != null)
          element.minWidth = column_custom_ref.minWidth;
        if (column_custom_ref.maxWidth != null)
          element.maxWidth = column_custom_ref.maxWidth;
        if (column_custom_ref.caption != null)
          element.caption = column_custom_ref.caption;
      });
      var compId = "FinansHomeMusteriDetaySatislar";
      var request = {
        userId: "0",
        componentKey: compId,
        settingText: JSON.stringify(state.columns),
      };
      var response = await this.$http.post(
        "v1/UserSetting/AddSettingByComponent",
        request
      );
    },
    async initTablemusteridetay() {
      try {
        var settingsDetay = await this.$http.get(
          "v1/UserSetting/GetSettingByComponentKey?componentKey=FinansHomeMusteriDetaySatislar"
        );
        var columsDataDetay = settingsDetay.data.data.settingText;
        if (columsDataDetay != "") {
          this.columnsmusteridetay = eval(columsDataDetay);
        }
      } catch (error) {
        //hata
      }
    },
    async saveLayouturundetay(state) {
      state.columns.forEach((element) => {
        var column_custom_ref = this.columnsurundetay.filter(
          (x) => x.dataField == element.dataField
        )[0];
        if (column_custom_ref.cellTemplate != null)
          element.cellTemplate = column_custom_ref.cellTemplate;
        if (column_custom_ref.format != null)
          element.format = column_custom_ref.format;
        if (column_custom_ref.minWidth != null)
          element.minWidth = column_custom_ref.minWidth;
        if (column_custom_ref.maxWidth != null)
          element.maxWidth = column_custom_ref.maxWidth;
        if (column_custom_ref.caption != null)
          element.caption = column_custom_ref.caption;
      });
      var compId = "FinansHomeUrunDetaySatislar";
      var request = {
        userId: "0",
        componentKey: compId,
        settingText: JSON.stringify(state.columns),
      };
      var response = await this.$http.post(
        "v1/UserSetting/AddSettingByComponent",
        request
      );
    },
    async initTableurundetay() {
      try {
        var settingsDetay = await this.$http.get(
          "v1/UserSetting/GetSettingByComponentKey?componentKey=FinansHomeUrunDetaySatislar"
        );
        var columsDataDetay = settingsDetay.data.data.settingText;
        if (columsDataDetay != "") {
          this.columnsurundetay = eval(columsDataDetay);
        }
      } catch (error) {}
    },
  },
};
</script>

<style>
.line-area-chart {
  height: 10px !important;
}
</style>
