<template>
  <div>
    <div class="vx-row">
      <div class="vx-col w-full sm:w-1/2 md:w-1/2 lg:w-1/4 xl:w-1/4 mb-base">
        <statistics-card-line
          icon="ActivityIcon"
          icon-right
          :statistic="birinciSatirGunluk | toCurrency(aktifParaBirimi)"
          statisticTitle="Bugün Yapılan Satışlar"
        />
      </div>
      <div class="vx-col w-full sm:w-1/2 md:w-1/2 lg:w-1/4 xl:w-1/4 mb-base">
        <statistics-card-line
          icon="CalendarIcon"
          icon-right
          color="warning"
          :statistic="birinciSatirHaftalik | toCurrency(aktifParaBirimi)"
          statisticTitle="Bu Hafta Yapılan Satışlar"
        />
      </div>
      <div class="vx-col w-full sm:w-1/2 md:w-1/2 lg:w-1/4 xl:w-1/4 mb-base">
        <statistics-card-line
          icon="BarChartIcon"
          icon-right
          color="danger"
          :statistic="birinciSatirAylik | toCurrency(aktifParaBirimi)"
          statisticTitle="Bu Ay Yapılan Satışlar"
        />
      </div>
      <div class="vx-col w-full sm:w-1/2 md:w-1/2 lg:w-1/4 xl:w-1/4 mb-base">
        <statistics-card-line
          icon="MonitorIcon"
          icon-right
          color="success"
          :statistic="birinciSatirYillik | toCurrency(aktifParaBirimi)"
          statisticTitle="Bu Yıl Yapılan Satışlar"
        />
      </div>
    </div>
    <div class="vx-row">
      <!-- LINE CHART -->
      <div class="vx-col w-full md:w-2/3 mb-base"></div>
      <!-- RADIAL CHART -->
      <div class="vx-col w-full md:w-1/3 mb-base">
        <vx-card title="Yıllık Fark">
          <template slot="actions">
            <feather-icon
              icon="InfoIcon"
              svgClasses="w-6 h-6 text-grey"
            ></feather-icon>
          </template>

          <!-- CHART -->
          <template slot="no-body">
            <div class="mt-10">
              <vue-apex-charts
                type="radialBar"
                height="281"
                :options="yillikFark.chartOptions"
                :series="yillikFark.series"
              />
            </div>
          </template>

          <!-- DATA -->
          <div class="flex justify-between text-center" slot="no-body-bottom">
            <div
              class="w-1/2 border border-solid d-theme-border-grey-light border-r-0 border-b-0 border-l-0"
            >
              <p class="mt-4">Geçen Yıl</p>
              <p class="mb-4 text-3xl font-semibold">
                {{ yillikFark.gecenYil | toCurrency(aktifParaBirimi) }}
              </p>
            </div>
            <div
              class="w-1/2 border border-solid d-theme-border-grey-light border-r-0 border-b-0"
            >
              <p class="mt-4">Bu Yıl Şuana Kadar</p>
              <p class="mb-4 text-3xl font-semibold">
                {{ yillikFark.buYil | toCurrency(aktifParaBirimi) }}
              </p>
            </div>
          </div>
        </vx-card>
      </div>
    </div>
  </div>
</template>

<script>
import StatisticsCardLine from "@/components/statistics-cards/StatisticsCardLine.vue";
import VueApexCharts from "vue-apexcharts";
var emitter = require("tiny-emitter/instance");

export default {
  name: "FinansHome",
  components: {
    StatisticsCardLine,
    VueApexCharts,
  },
  data() {
    return {
      aktifParaBirimi: "$",
      birinciSatirGunluk: 0,
      birinciSatirHaftalik: 0,
      birinciSatirAylik: 0,
      birinciSatirYillik: 0,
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
    var self = this;
    emitter.on("ParaBirimiDegisti", function (paraBirimi) {
      self.aktifParaBirimi = paraBirimi;
      self.Load();
    });
    await this.Load();
  },
  methods: {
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
        ((this.yillikFark.buYil * 100) / this.yillikFark.gecenYil).toFixed(2)
      );
    },
    TutarGetir(liste) {
      if (this.aktifParaBirimi == "$") {
        return liste[0].USD_TUTAR;
      } else if (this.aktifParaBirimi == "€") {
        return liste[0].EUR_TUTAR;
      } else {
        return liste[0].TL_TUTAR;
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
  },
};
</script>

<style>
.line-area-chart {
  height: 10px !important;
}
</style>
