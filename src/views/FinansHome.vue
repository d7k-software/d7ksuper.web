<template>
  <div>
    <div class="vx-row">
      <div class="vx-col w-full sm:w-1/2 md:w-1/2 lg:w-1/4 xl:w-1/4 mb-base">
        <statistics-card-line
          icon="ActivityIcon"
          :statistic="birinciSatirGunluk | toCurrency(aktifParaBirimi)"
          statisticTitle="Bugün Yapılan Satışlar"
        />
      </div>
      <div class="vx-col w-full sm:w-1/2 md:w-1/2 lg:w-1/4 xl:w-1/4 mb-base">
        <statistics-card-line
          icon="ActivityIcon"
          :statistic="birinciSatirHaftalik | toCurrency(aktifParaBirimi)"
          statisticTitle="Bu Hafta Yapılan Satışlar"
        />
      </div>
      <div class="vx-col w-full sm:w-1/2 md:w-1/2 lg:w-1/4 xl:w-1/4 mb-base">
        <statistics-card-line
          icon="ActivityIcon"
          :statistic="birinciSatirAylik | toCurrency(aktifParaBirimi)"
          statisticTitle="Bu Ay Yapılan Satışlar"
        />
      </div>
      <div class="vx-col w-full sm:w-1/2 md:w-1/2 lg:w-1/4 xl:w-1/4 mb-base">
        <statistics-card-line
          icon="FlagIcon"
          :statistic="birinciSatirYillik | toCurrency(aktifParaBirimi)"
          statisticTitle="Bu Yıl Yapılan Satışlar"
        />
      </div>
    </div>
    <div class="vx-row">
      <!-- LINE CHART -->
      <div class="vx-col w-full md:w-2/3 mb-base">
        <vx-card title="Bugün Yapılan Satışlar">
          <template slot="actions">
            <feather-icon
              icon="ShoppingCartIcon"
              svgClasses="w-6 h-6 text-grey"
            ></feather-icon>
          </template>
          <div slot="no-body" class="p-6 pb-0">
            <div class="flex">
              <div class="mr-6">
                <p class="mb-1 font-semibold">Bugün Şuana Kadar</p>
                <p class="text-3xl text-success">
                  <sup class="text-base mr-1">₺</sup>15.000
                </p>
              </div>
              <div>
                <p class="mb-1 font-semibold">Dün</p>
                <p class="text-3xl">
                  <sup class="text-base mr-1">₺</sup>19.000
                </p>
              </div>
            </div>
            <vue-apex-charts
              type="line"
              height="266"
              :options="todaySalesData.chartOptions"
              :series="todaySalesData.series"
            />
          </div>
        </vx-card>
      </div>

      <!-- RADIAL CHART -->
      <div class="vx-col w-full md:w-1/3 mb-base">
        <vx-card title="Aylık Hedef">
          <template slot="actions">
            <feather-icon
              icon="HelpCircleIcon"
              svgClasses="w-6 h-6 text-grey"
            ></feather-icon>
          </template>

          <!-- CHART -->
          <template slot="no-body">
            <div class="mt-10">
              <vue-apex-charts
                type="radialBar"
                height="281"
                :options="monthSalesTarget.chartOptions"
                :series="monthSalesTarget.series"
              />
            </div>
          </template>

          <!-- DATA -->
          <div class="flex justify-between text-center" slot="no-body-bottom">
            <div
              class="w-1/2 border border-solid d-theme-border-grey-light border-r-0 border-b-0 border-l-0"
            >
              <p class="mt-4">Hedeflenen</p>
              <p class="mb-4 text-3xl font-semibold">500.000</p>
            </div>
            <div
              class="w-1/2 border border-solid d-theme-border-grey-light border-r-0 border-b-0"
            >
              <p class="mt-4">Şuan</p>
              <p class="mb-4 text-3xl font-semibold">420.000</p>
            </div>
          </div>
        </vx-card>
      </div>
    </div>
    <div class="vx-row">
      <!-- LINE CHART -->
      <div class="vx-col w-full md:w-3/3 mb-base">
        <vx-card title="Bu Ay Yapılan Satışlar">
          <template slot="actions">
            <feather-icon
              icon="ShoppingCartIcon"
              svgClasses="w-6 h-6 text-grey"
            ></feather-icon>
          </template>
          <div slot="no-body" class="p-6 pb-0">
            <div class="flex">
              <div class="mr-6">
                <p class="mb-1 font-semibold">Bu Ay Şuana Kadar</p>
                <p class="text-3xl text-success">
                  <sup class="text-base mr-1">₺</sup>420.000
                </p>
              </div>
              <div>
                <p class="mb-1 font-semibold">Geçen Ay</p>
                <p class="text-3xl">
                  <sup class="text-base mr-1">₺</sup>500.000
                </p>
              </div>
            </div>
            <vue-apex-charts
              type="line"
              height="266"
              :options="lastMonthSalesData.chartOptions"
              :series="lastMonthSalesData.series"
            />
          </div>
        </vx-card>
      </div>
    </div>
    <div class="vx-row">
      <!-- LINE CHART -->
      <div class="vx-col w-full md:w-3/3 mb-base">
        <vx-card title="Bu Yıl Yapılan Satışlar">
          <template slot="actions">
            <feather-icon
              icon="ShoppingCartIcon"
              svgClasses="w-6 h-6 text-grey"
            ></feather-icon>
          </template>
          <div slot="no-body" class="p-6 pb-0">
            <div class="flex">
              <div class="mr-6">
                <p class="mb-1 font-semibold">Bu Yıl Şuana Kadar</p>
                <p class="text-3xl text-success">
                  <sup class="text-base mr-1">₺</sup>5.020.000
                </p>
              </div>
              <div>
                <p class="mb-1 font-semibold">Geçen Yıl</p>
                <p class="text-3xl">
                  <sup class="text-base mr-1">₺</sup>4.000.000
                </p>
              </div>
            </div>
            <vue-apex-charts
              type="line"
              height="266"
              :options="lastYearsSalesData.chartOptions"
              :series="lastYearsSalesData.series"
            />
          </div>
        </vx-card>
      </div>
    </div>
    <div class="vx-row">
      <!-- LINE CHART -->
      <div class="vx-col w-full md:w-3/3 mb-base">
        <vx-card title="Ülke Bazlı Bu Yılın Satışları">
          <template slot="actions">
            <feather-icon
              icon="FlagIcon"
              svgClasses="w-6 h-6 text-grey"
            ></feather-icon>
          </template>
          <div slot="no-body" class="p-6 pb-0">
            <vue-apex-charts
              type="bar"
              height="350"
              :options="customersBy.chartOptions"
              :series="customersBy.series"
            ></vue-apex-charts>
          </div>
        </vx-card>
      </div>
    </div>
    <div class="vx-row">
      <!-- LINE CHART -->
      <div class="vx-col w-full md:w-1/3 mb-base">
        <vx-card title="Depo Doluluk Oranları">
          <template slot="actions">
            <feather-icon
              icon="ServerIcon"
              svgClasses="w-6 h-6 text-grey"
            ></feather-icon>
          </template>
          <div slot="no-body" class="p-6 pb-0">
            <vue-apex-charts
              type="pie"
              height="350"
              :options="storageData.chartOptions"
              :series="storageData.series"
            ></vue-apex-charts>
          </div>
        </vx-card>
      </div>
      <div class="vx-col w-full md:w-1/3 mb-base">
        <vx-card title="Talep Artan Ürünler">
          <template slot="actions">
            <feather-icon
              icon="TrendingUpIcon"
              svgClasses="w-6 h-6 text-grey"
            ></feather-icon>
          </template>
          <div slot="no-body" class="p-6 pb-0">
            <vue-apex-charts
              type="pie"
              height="350"
              :options="productData.chartOptions"
              :series="productData.series"
            ></vue-apex-charts>
          </div>
        </vx-card>
      </div>
      <div class="vx-col w-full md:w-1/3 mb-base">
        <!-- RADIAL CHART -->
        <vx-card title="Satış Başarı Oranı">
          <template slot="actions">
            <feather-icon
              icon="HelpCircleIcon"
              svgClasses="w-6 h-6 text-grey"
            ></feather-icon>
          </template>

          <!-- CHART -->
          <template slot="no-body">
            <div class="mt-10">
              <vue-apex-charts
                type="radialBar"
                height="290"
                :options="customerMapData.chartOptions"
                :series="customerMapData.series"
              />
            </div>
          </template>

          <!-- DATA -->
          <div class="flex justify-between text-center" slot="no-body-bottom">
            <div
              class="w-1/2 border border-solid d-theme-border-grey-light border-r-0 border-b-0 border-l-0"
            >
              <p class="mt-4">Hedeflenen</p>
              <p class="mb-4 text-3xl font-semibold">100%</p>
            </div>
            <div
              class="w-1/2 border border-solid d-theme-border-grey-light border-r-0 border-b-0"
            >
              <p class="mt-4">Şuan</p>
              <p class="mb-4 text-3xl font-semibold">95%</p>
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
      monthSalesTarget: {
        series: [84],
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
      todaySalesData: {
        series: [
          {
            name: "Bugün Şuana Kadar",
            data: [15000, 13000, 12500, 10600, 9500, 7500, 5000, 3000],
          },
          {
            name: "Dün",
            data: [19000, 18000, 17500, 15600, 14500, 10500, 9000, 7000],
          },
        ],
        chartOptions: {
          chart: {
            toolbar: { show: false },
            dropShadow: {
              enabled: true,
              top: 5,
              left: 0,
              blur: 4,
              opacity: 0.1,
            },
          },
          stroke: {
            curve: "smooth",
            dashArray: [0, 8],
            width: [4, 2],
          },
          grid: {
            borderColor: "#e7e7e7",
          },
          legend: {
            show: true,
          },
          colors: ["#F97794", "#b8c2cc"],
          fill: {
            type: "gradient",
            gradient: {
              shade: "dark",
              inverseColors: false,
              gradientToColors: ["#7367F0", "#b8c2cc"],
              shadeIntensity: 1,
              type: "horizontal",
              opacityFrom: 1,
              opacityTo: 1,
              stops: [0, 100, 100, 100],
            },
          },
          markers: {
            size: 1,
            hover: {
              size: 5,
            },
          },
          xaxis: {
            labels: {
              style: {
                cssClass: "text-grey fill-current",
              },
            },
            axisTicks: {
              show: true,
            },
            categories: [
              "17:00",
              "14:00",
              "13:00",
              "12:00",
              "11:00",
              "10:00",
              "09:00",
              "08:00",
            ],
            axisBorder: {
              show: false,
            },
          },
          yaxis: {
            tickAmount: 5,
            labels: {
              style: {
                cssClass: "text-grey fill-current",
              },
              formatter: function (val) {
                return val > 999 ? (val / 1000).toFixed(1) + "k" : val;
              },
            },
          },
          tooltip: {
            x: { show: false },
          },
        },
      },
      lastMonthSalesData: {
        series: [
          {
            name: "Satışlar",
            data: [100000, 220000, 380000, 420000],
          },
        ],
        chartOptions: {
          chart: {
            height: 350,
            zoom: {
              enabled: false,
            },
          },
          colors: ["#7367F0", "#28C76F", "#EA5455", "#FF9F43", "#1E1E1E"],
          dataLabels: {
            enabled: false,
          },
          stroke: {
            curve: "straight",
          },
          grid: {
            row: {
              colors: ["#f3f3f3", "transparent"],
              opacity: 0.5,
            },
          },
          xaxis: {
            categories: ["1. Hafta", "2. Hafta", "3. Hafta", "4. Hafta"],
          },
        },
      },
      lastYearsSalesData: {
        series: [
          {
            name: "Satışlar",
            data: [
              100000, 220000, 380000, 420000, 750000, 1000000, 1500000, 3000000,
              4000000, 4500000, 5000000, 5020000,
            ],
          },
        ],
        chartOptions: {
          chart: {
            height: 350,
            zoom: {
              enabled: false,
            },
          },
          colors: ["#7367F0", "#28C76F", "#EA5455", "#FF9F43", "#1E1E1E"],
          dataLabels: {
            enabled: false,
          },
          stroke: {
            curve: "straight",
          },
          grid: {
            row: {
              colors: ["#f3f3f3", "transparent"],
              opacity: 0.5,
            },
          },
          xaxis: {
            categories: [
              "Ocak",
              "Şubat",
              "Mart",
              "Nisan",
              "Mayıs",
              "Haziran",
              "Temmuz",
              "Ağustos",
              "Eylül",
              "Ekim",
              "Kasım",
              "Aralık",
            ],
          },
        },
      },
      customersBy: {
        series: [
          {
            data: [400, 430, 448, 470, 540, 580, 690, 1100, 1200, 1380],
          },
        ],
        chartOptions: {
          colors: ["#7367F0", "#28C76F", "#EA5455", "#FF9F43", "#1E1E1E"],
          plotOptions: {
            bar: {
              horizontal: true,
            },
          },
          dataLabels: {
            enabled: false,
          },
          xaxis: {
            categories: [
              "South Korea",
              "Canada",
              "United Kingdom",
              "Netherlands",
              "Italy",
              "France",
              "Japan",
              "United States",
              "China",
              "Germany",
            ],
          },
        },
      },
      storageData: {
        series: [44, 55, 13, 43],
        chartOptions: {
          labels: ["MA", "MMD", "YD", "SA"],
          colors: ["#7367F0", "#28C76F", "#EA5455", "#FF9F43", "#1E1E1E"],
          responsive: [
            {
              breakpoint: 480,
              options: {
                chart: {
                  width: 200,
                },
                legend: {
                  position: "bottom",
                },
              },
            },
          ],
        },
      },
      productData: {
        series: [44, 55, 13, 43, 25],
        chartOptions: {
          labels: ["A Ürünü", "B Ürünü", "Y ÜRÜNÜ", "S Ürünü", "Q Ürünü"],
          colors: ["#7367F0", "#28C76F", "#EA5455", "#FF9F43", "#1E1E1E"],
          responsive: [
            {
              breakpoint: 480,
              options: {
                chart: {
                  width: 200,
                },
                legend: {
                  position: "bottom",
                },
              },
            },
          ],
        },
      },
      customerMapData: {
        series: [95],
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
      this.birinciSatirGunluk = this.TutarGetir(gunlukSatislar);
      this.birinciSatirHaftalik = this.TutarGetir(haftalikSatislar);
      this.birinciSatirAylik = this.TutarGetir(aylikSatislar);
      this.birinciSatirYillik = this.TutarGetir(yillikSatislar);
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
