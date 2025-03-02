<template>
  <div style="min-height: 50vh">
    <div class="flex w-full mb-2 p-2 gap-x-2 scadaRapor">
      <div
        class="flex w-full mb-2 p-2 gap-x-2 w-10/12 justify-between items-start"
      >
        <vs-button
          @click="generatePDF"
          color="danger"
          type="gradient"
          class="w-0.5/12 self-end"
          >PDF Oluştur</vs-button
        >
        <Datepicker
          class="w-1/12"
          input-class=""
          text-format="short"
          placeholder="Başlangıç Tarihi Seç"
          show-clear-button
          :date-format="{
            day: '2-digit',
            month: '2-digit',
            year: 'numeric',
          }"
          v-model="startDate"
        />
        <vs-select
          autocomplete
          class="w-1/12"
          placeholder="Başlangıç Vardiyası Seç"
          v-model="startShift"
        >
          <vs-select-item
            :key="index"
            :value="item"
            :text="item.AD"
            v-for="(item, index) in vardiyaListBas"
          />
        </vs-select>
        <Datepicker
          class="w-1/12"
          input-class=""
          text-format="short"
          placeholder="Bitiş Tarihi Seç"
          show-clear-button
          :date-format="{
            day: '2-digit',
            month: '2-digit',
            year: 'numeric',
          }"
          v-model="endDate"
        />
        <vs-select
          autocomplete
          class="w-1/12"
          placeholder="Bitiş Vardiyası Seç"
          v-model="endShift"
        >
          <vs-select-item
            :key="index"
            :value="item"
            :text="item.AD"
            v-for="(item, index) in vardiyaListBit"
          />
        </vs-select>
        <vs-select
          autocomplete
          class="w-2/12"
          placeholder="Bölüm Seç"
          v-model="selectedSection"
        >
          <vs-select-item
            :key="index"
            :value="item"
            :text="item.BOLUM"
            v-for="(item, index) in sectionList"
          />
        </vs-select>
        <vs-select
          autocomplete
          class="w-4.5/12"
          placeholder="Tezgah Seç"
          v-model="selectedStand"
          v-if="standList.length > 0"
        >
          <vs-select-item
            :key="index"
            :value="item"
            :text="item.TEZGAH_AD"
            v-for="(item, index) in standList"
          />
        </vs-select>
      </div>
      <div class="flex mb-2 p-2 gap-x-2 w-1/12 justify-between items-end">
        <vs-button
          :disabled="
            !startDate ||
            !endDate ||
            !startShift ||
            !endShift ||
            !selectedSection ||
            !selectedStand
          "
          @click="listele"
          :color="'#8652FF'"
          :gradient-color-secondary="'#3EC9D6'"
          type="gradient"
          icon-pack="feather"
          icon="icon-list"
        >
          Listele
        </vs-button>
      </div>
    </div>
    <div
      ref="pdfContent"
      class="flex flex-col w-full p-2"
      id="table1"
      v-if="workList"
    >
      <div
        class="flex justify-between px-8 mb-2 py-4"
        style="
          font-size: 12px;
          color: black;
          font-weight: 700;
          background-color: #f8f8f8;
        "
        v-if="getCustomer"
      >
        <div>
          <img
            :src="getCustomer.logoUrl"
            alt="logo"
            width="200"
            height="50"
            crossOrigin="185.92.2.89:443"
          />
        </div>
        <div class="flex flex-col text-center">
          <span style="font-size: 16px">
            {{ getCustomer.description.split(" ").slice(0, 2).join(" ") }}
            <span v-if="selectedStand && selectedStand.TEZGAH_AD">
              - {{ selectedStand.TEZGAH_AD }}</span
            >
          </span>
          <span style="font-size: 11px; font-weight: normal"
            >{{ formattedDate }}
          </span>
        </div>
        <div class="text-right flex items-center">
          <img
            :src="'https://link.d7ksuper.com/logo/d7k.png'"
            alt="logo"
            class="small-logo"
          />
          <!-- <span style="font-size: 11px; font-weight: normal">
            Yazdırma Tarihi : {{ formattedDate }}
          </span> -->
        </div>
      </div>
      <div
        class="flex flex-row mb-2 justify-center gap-x-4"
        style="background-color: #f8f8f8"
      >
        <vue-apex-charts
          type="radialBar"
          height="320"
          width="320"
          class="w-1/4 flex justify-center"
          :options="oee.chartOptions"
          :series="oee.series"
        ></vue-apex-charts>
        <vue-apex-charts
          type="radialBar"
          height="280"
          width="280"
          class="w-1/4 flex justify-center"
          :options="kullanilabilirlik.chartOptions"
          :series="kullanilabilirlik.series"
        ></vue-apex-charts>
        <vue-apex-charts
          type="radialBar"
          height="280"
          width="280"
          class="w-1/4 flex justify-center"
          :options="kalite.chartOptions"
          :series="kalite.series"
        ></vue-apex-charts>
        <vue-apex-charts
          type="radialBar"
          height="280"
          width="280"
          class="w-1/4 flex justify-center"
          :options="performans.chartOptions"
          :series="performans.series"
        ></vue-apex-charts>
        <vue-apex-charts
          type="radialBar"
          height="280"
          width="280"
          class="w-1/5 flex justify-center"
          :options="kayip.chartOptions"
          :series="kayip.series"
        ></vue-apex-charts>
      </div>
      <div class="flex gap-x-4 items-start">
        <table class="listTable pl-8" style="width: 350px; table-layout: fixed">
          <colgroup>
            <col style="width: 220px" />
            <col style="width: 50px" />
            <col style="width: 25px" />
            <col style="width: 50px" />
            <col style="width: 25px" />
          </colgroup>
          <tbody>
            <tr>
              <td>Toplam Çalışma Zamanı</td>
              <td colspan="2" class="text-center bln">
                {{ workList.planliDuruslarBirim || "" }}
              </td>
              <td colspan="2" class="text-center brn">
                {{ workList.toplamCalismaZamani.toLocaleString("tr-TR") }}
              </td>
            </tr>
            <tr>
              <td>Planlı Duruşlar</td>
              <td colspan="2" class="text-center bln">
                {{ workList.planliDuruslarBirim || "" }}
              </td>
              <td colspan="2" class="text-center brn">
                {{ workList.planliDuruslar.toLocaleString("tr-TR") }}
              </td>
            </tr>
            <tr>
              <td>Plansız Duruşlar</td>
              <td colspan="2" class="text-center bln">
                {{ workList.plansizDuruslarBirim || "" }}
              </td>
              <td colspan="2" class="text-center brn">
                {{ workList.plansizDuruslar.toLocaleString("tr-TR") }}
              </td>
            </tr>
            <tr>
              <td>Toplam Duruş</td>
              <td colspan="2" class="text-center bln">
                {{ workList.toplamDurusBirim || "" }}
              </td>
              <td colspan="2" class="text-center brn">
                {{ workList.toplamDurus.toLocaleString("tr-TR") }}
              </td>
            </tr>
            <tr>
              <td>Net Çalışma Süresi</td>
              <td colspan="2" class="text-center bln">
                {{ workList.netCalismaSuresiBirim || "" }}
              </td>
              <td colspan="2" class="text-center brn">
                {{ workList.netCalismaSuresi }}
              </td>
            </tr>
            <tr>
              <td>Toplam Üretim</td>
              <td colspan="2" class="text-center bln">
                {{ workList.toplamUretimBirim || "" }}
              </td>
              <td colspan="2" class="text-center brn">
                {{ workList.toplamUretim.toLocaleString("tr-TR") }}
              </td>
            </tr>
            <tr>
              <td>Net Üretim</td>
              <td colspan="2" class="text-center bln">
                {{ workList.netUretimBirim || "" }}
              </td>
              <td colspan="2" class="text-center brn">
                {{ workList.netUretim.toLocaleString("tr-TR") }}
              </td>
            </tr>
            <tr>
              <td>Planlanan Üretim</td>
              <td colspan="2" class="text-center bln">
                {{ workList.planlananUretimBirim || "" }}
              </td>
              <td colspan="2" class="text-center brn">
                {{ workList.planlananUretim.toLocaleString("tr-TR") }}
              </td>
            </tr>
            <tr>
              <td>Fire Miktar</td>
              <td colspan="2" class="text-center bln">
                {{ workList.fireMiktarBirim || "" }}
              </td>
              <td colspan="2" class="text-center brn">
                {{ workList.fireMiktar.toLocaleString("tr-TR") || 0 }}
              </td>
            </tr>
            <tr>
              <td>Kullanılabilirlik</td>
              <td colspan="2" class="text-center bln">%</td>
              <td colspan="2" class="text-center brn">
                {{ workList.kullanilabilirlik }}
              </td>
            </tr>
            <tr>
              <td>Kalite</td>
              <td colspan="2" class="text-center bln">%</td>
              <td colspan="2" class="text-center brn">{{ workList.kalite }}</td>
            </tr>
            <tr>
              <td>Performans</td>
              <td colspan="2" class="text-center bln">%</td>
              <td colspan="2" class="text-center brn">
                {{ this.workList.performans }}
              </td>
            </tr>

            <tr>
              <td>OEE</td>
              <td colspan="2" class="text-center bln">%</td>
              <td colspan="2" class="text-center brn">
                {{ this.workList.oee }}
              </td>
            </tr>

            <tr>
              <td
                colspan="5"
                height="10"
                style="background-color: white; border-left: none"
              ></td>
            </tr>

            <tr style="color: white; font-weight: 600; background: #548235">
              <td>Planlı Duruş</td>
              <td></td>
              <td></td>
              <td></td>
              <td></td>
            </tr>
            <tr
              class="greenPlanned"
              v-for="(item, index) in workList.planli"
              :key="index"
            >
              <td>{{ item.AD }}</td>
              <td class="text-right brn">{{ item.YUZDE }}</td>
              <td class="text-center bln">%</td>
              <td class="text-right brn">{{ item.SURE }}</td>
              <td class="text-center bln">dk</td>
            </tr>
            <tr>
              <td
                colspan="6"
                height="10"
                style="background-color: white; border-left: none"
              ></td>
            </tr>

            <tr style="color: white; font-weight: 600; background: #787676">
              <td>Plansız Duruş</td>
              <td></td>
              <td></td>
              <td></td>
              <td></td>
            </tr>
            <tr
              v-for="(item, index) in workList.plansiz"
              :key="'plansiz' + index"
            >
              <td class="cell-gray">{{ item.AD }}</td>
              <td class="cell-gray text-right brn">{{ item.YUZDE }}</td>
              <td class="cell-gray text-center bln">%</td>
              <td class="cell-gray text-right brn">{{ formatNumber(item.SURE) }}</td>
              <td class="cell-gray text-center bln">dk</td>
            </tr>
          </tbody>
        </table>
        <div
          class="flex flex-col justify-between flex-1 items-center text-center"
          style="font-size: 25px"
        >
          <div
            class="flex flex-row w-full justify-center px-2 pt-6 gap-x-0 mb-2"
            style="background-color: #f8f8f8"
          >
            <div
              class="flex flex-col w-3/12 py-4 rightScreen"
              style="background-color: #3b3838; color: #fcfcfc"
            >
              <span> Net Üretim </span>
              <span> {{ workList.netUretim.toLocaleString("tr-TR") }} </span>
            </div>
            <div
              class="flex flex-col w-3/12 py-4 rightScreen"
              style="background-color: #b0acac; color: #000000"
            >
              <span> Toplam Üretim </span>
              <span> {{ workList.toplamUretim.toLocaleString("tr-TR") }} </span>
            </div>
            <div
              class="flex flex-col w-3/12 py-4 rightScreen"
              style="background-color: #d9d9d9; color: #000000"
            >
              <span> Planlanan Üretim </span>
              <span>
                {{ workList.planlananUretim.toLocaleString("tr-TR") }}
              </span>
            </div>
          </div>
          <div class="w-full px-2 w-6/12" style="background-color: #f8f8f8">
            <vue-apex-charts
              type="bar"
              ref="chart"
              height="450"
              :options="verticalGraph.chartOptions"
              :series="verticalGraph.series"
            ></vue-apex-charts>
          </div>
        </div>
      </div>
    </div>
    <div
      ref="pdfContent2"
      class="flex flex-col p-2 pl-4"
      style="background-color: #f8f8f8"
      id="table2"
      v-if="workList"
    >
      <div
        class="flex justify-between px-8 mb-2 py-4"
        style="
          font-size: 12px;
          color: black;
          font-weight: 700;
          background-color: #f8f8f8;
        "
        v-if="getCustomer"
      >
        <div>
          <img
            :src="getCustomer.logoUrl"
            alt="logo"
            width="200"
            height="50"
            crossOrigin="185.92.2.89:443"
          />
        </div>
        <div class="flex flex-col text-center">
          <span style="font-size: 16px">
            {{ getCustomer.description.split(" ").slice(0, 2).join(" ") }}
            <span v-if="selectedStand && selectedStand.TEZGAH_AD">
              - {{ selectedStand.TEZGAH_AD }}</span
            >
          </span>
          <span style="font-size: 11px; font-weight: normal"
            >{{ formattedDate }}
          </span>
        </div>
        <div class="text-right flex items-center">
          <img
            :src="'https://link.d7ksuper.com/logo/d7k.png'"
            alt="logo"
            class="small-logo"
          />
          <!-- <span style="font-size: 11px; font-weight: normal">
            Yazdırma Tarihi : {{ formattedDate }}
          </span> -->
        </div>
      </div>
      <div class="w-full px-8">
        <table class="w-full mb-2">
          <tbody>
            <tr>
              <td></td>
              <td style="font-size: 12px;">Toplam</td>
              <td style="font-size: 12px;"
                v-for="(month, index) in [
                  'Ocak',
                  'Şubat',
                  'Mart',
                  'Nisan',
                  'Mayıs',
                  'Haziran',
                  'Temmuz',
                  'Ağustos',
                  'Eylül',
                  'Ekim',
                  'Kasım',
                  'Aralık',
                ]"
                :key="index"
              >
                {{ month }}
              </td>
            </tr>
            <tr style="font-size: 12px;"
              v-for="(key, index) in [
                'toplam_uretim',
                'kullanilabilirlik',
                'kalite',
                'performans',
                'Hedef_OEE_min',
                'Hedef_OEE_max',
                'OEE',
              ]"
              :key="index"
            >
              <td>
                <span style="text-transform: capitalize">
                  {{
                    key
                      .replace(/_/g, " ")
                      .replace(/uretimi?/gi, "Üretim")
                      .replace(/calisma?/gi, "Çalışma")
                      .replace(/suresi?/gi, "Süresi")
                      .replace(/planli?/gi, "Planlı")
                      .replace(/durus?/gi, "Duruş")
                      .replace(/plansiz?/gi, "Plansız")
                      .replace(/Planlıanan?/gi, "Planlanan")
                  }}
                </span>
              </td>
              <td style="font-size: 12px;">
                {{
                  key == "toplam_uretim"
                    ? workList[key + "_toplam"].toLocaleString("tr-TR")
                    : workList[key + "_toplam"] + "%"
                }}
              </td>
              <td v-for="monthIndex in 12" :key="monthIndex" style="font-size: 12px;">
                {{
                  key == "toplam_uretim"
                    ? workList[key + "_ay" + monthIndex].toLocaleString("tr-TR")
                    : workList[key + "_ay" + monthIndex] + "%"
                }}
              </td>
            </tr>
          </tbody>
        </table>
        <div style="background-color: rgb(251, 251, 251)">
          <vue-apex-charts
            type="bar"
            height="350"
            :options="monthGraph.chartOptions"
            :series="monthGraph.series"
          ></vue-apex-charts>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { mapGetters } from "vuex";
import VueApexCharts from "vue-apexcharts";
import jsPDF from "jspdf";
import html2canvas from "html2canvas";
import logo from "@/assets/images/logo.png";
import scadaLogo from "@/assets/images/scadalogo.png";
import "vue-datepicker-ui/lib/vuedatepickerui.css";
import VueDatepickerUi from "vue-datepicker-ui";
import moment from "moment";

export default {
  components: {
    VueApexCharts,
    logo,
    scadaLogo,
    moment,
    Datepicker: VueDatepickerUi,
  },
  data() {
    return {
      workList: null,
      selectedStand: null,
      startDate: Date.now(),
      endDate: Date.now(),
      startShift: null,
      endShift: null,
      selectedSection: null,
      formattedDate: moment().format("DD.MM.YYYY"),
      scadaLogo: scadaLogo,
      base64Image: null,
      logo: logo,
      oee: {
        series: [0],
        chartOptions: {
          chart: {
            height: 280,
            type: "radialBar",
          },
          colors: ["#1b9113"],
          plotOptions: {
            radialBar: {
              hollow: {
                margin: 0,
                size: "50%",
                background: "#f8f8f8",
              },
              track: {
                background: "#bfbfbf", // Burada dolmayan alanın rengini değiştir
                strokeWidth: "100%", // Track'in kalınlığı (opsiyonel)
              },
              dataLabels: {
                name: {
                  offsetY: -10,
                  color: "#212121",
                  fontSize: "23px",
                  fontWeight: "bold",
                },
                value: {
                  color: "#212121",
                  fontSize: "20px",
                  show: true,
                },
              },
            },
          },
          fill: {
            type: "solid", // GRADIENT yerine düz renk kullan
            colors: ["#548235"], // Burada tek renk tanımla
          },
          labels: ["OEE"],
        },
      },
      kullanilabilirlik: {
        series: [0],
        chartOptions: {
          chart: {
            height: 280,
            type: "radialBar",
          },
          colors: ["#20E647"],
          plotOptions: {
            radialBar: {
              hollow: {
                margin: 0,
                size: "50%",
                background: "#f8f8f8",
              },
              track: {
                background: "#bfbfbf", // Burada dolmayan alanın rengini değiştir
                strokeWidth: "100%", // Track'in kalınlığı (opsiyonel)
              },
              dataLabels: {
                name: {
                  offsetY: -10,
                  color: "#212121",
                  fontSize: "18px",
                  fontWeight: "bold",
                },
                value: {
                  color: "#212121",
                  fontSize: "20px",
                  show: true,
                },
              },
            },
          },
          fill: {
            type: "solid", // GRADIENT yerine düz renk kullan
            colors: ["#92d14f"], // Burada tek renk tanımla
          },
          labels: ["Kullanılabilirlik"],
        },
      },
      kalite: {
        series: [0],
        chartOptions: {
          chart: {
            height: 280,
            type: "radialBar",
          },
          colors: ["#20E647"],
          plotOptions: {
            radialBar: {
              hollow: {
                margin: 0,
                size: "50%",
                background: "#f8f8f8",
              },
              track: {
                background: "#bfbfbf", // Burada dolmayan alanın rengini değiştir
                strokeWidth: "100%", // Track'in kalınlığı (opsiyonel)
              },
              dataLabels: {
                name: {
                  offsetY: -10,
                  color: "#212121",
                  fontSize: "23px",
                  fontWeight: "bold",
                },
                value: {
                  color: "#212121",
                  fontSize: "20px",
                  show: true,
                },
              },
            },
          },
          fill: {
            type: "solid", // GRADIENT yerine düz renk kullan
            colors: ["#92d14f"], // Burada tek renk tanımla
          },
          labels: ["Kalite"],
        },
      },
      performans: {
        series: [0],
        chartOptions: {
          chart: {
            height: 280,
            type: "radialBar",
          },
          colors: ["#20E647"],
          plotOptions: {
            radialBar: {
              hollow: {
                margin: 0,
                size: "50%",
                background: "#f8f8f8",
              },
              track: {
                background: "#bfbfbf", // Burada dolmayan alanın rengini değiştir
                strokeWidth: "100%", // Track'in kalınlığı (opsiyonel)
              },
              dataLabels: {
                name: {
                  offsetY: -10,
                  color: "#212121",
                  fontSize: "20px",
                  fontWeight: "bold",
                },
                value: {
                  color: "#212121",
                  fontSize: "20px",
                  show: true,
                },
              },
            },
          },
          fill: {
            type: "solid", // GRADIENT yerine düz renk kullan
            colors: ["#92d14f"], // Burada tek renk tanımla
          },

          labels: ["Performans"],
        },
      },
      kayip: {
        series: [0, 0, 0],
        chartOptions: {
          chart: {
            height: 280,
            type: "radialBar",
          },
          plotOptions: {
            radialBar: {
              offsetY: 0,
              startAngle: 0,
              endAngle: 270,
              hollow: {
                margin: 5,
                size: "30%",
                background: "transparent",
                image: undefined,
              },
              dataLabels: {
                name: {
                  show: false,
                },
                value: {
                  show: true,
                  formatter: function (val) {
                    return val.toFixed(2) + "%"; // Tam sayıya yuvarlamamak için 2 ondalık gösteriyoruz
                  },
                },
              },
              barLabels: {
                enabled: true,
                useSeriesColors: true,
                offsetX: -8,
                fontSize: "10px",
                formatter: function (seriesName, opts) {
                  return (
                    seriesName + ":  " + opts.w.globals.series[opts.seriesIndex]
                  );
                },
              },
            },
          },
          colors: ["#bfe640", "#e8623c", "#548235"],
          labels: ["Planlı Duruşlar", "Plansız Duruşlar", "Net Çalışma Süresi"],
          responsive: [
            {
              breakpoint: 480,
              options: {
                legend: {
                  show: false,
                },
              },
            },
          ],
          annotations: {
            position: "front",
            texts: [
              {
                text: "Kayıp", // Ortada görünecek metin
                x: "50%",
                y: "50%",
                textAnchor: "middle",
                fontSize: "18px",
                fontWeight: "bold",
                foreColor: "#000", // Siyah renk
              },
            ],
          },
        },
      },
      verticalGraph: {
        series: [
          {
            data: [],
          },
        ],
        chartOptions: {
          chart: {
            type: "bar",
            height: 350,
            toolbar: {
              show: false,
            },
          },
          plotOptions: {
            bar: {
              borderRadius: 4,
              borderRadiusApplication: "end",
              vertical: true, // Dikey grafik
            },
          },
          fill: {
            type: "gradient",
            gradient: {
                shade: "light",
                type: "vertical",
                shadeIntensity: 0.5,
                gradientToColors: ["#A2D47D"], // Açık yeşil tonu
                inverseColors: false,
                opacityFrom: 1,
                opacityTo: 1,
                stops: [0, 50, 100], // Kenar → Orta → Kenar geçişi
                colorStops: [
                    { offset: 0, color: "#548235", opacity: 1 }, // Kenarlar koyu yeşil
                    { offset: 50, color: "#A2D47D", opacity: 1 }, // Orta açık yeşil
                    { offset: 100, color: "#548235", opacity: 1 } // Kenarlar koyu yeşil
                ],
            },
        },
          dataLabels: {
            enabled: true,
            style: {
              colors: ["black"],
              fontSize: "12px",
              fontWeight: "bold",
            },
            offsetY: -5, // Değerleri çubukların üstüne almak için
            formatter: function (val) {
              return val; // Sayıyı olduğu gibi göster
            },
          },
          grid: {
            show: true,
            borderColor: "#ccc", // Izgara çizgi rengi
            strokeDashArray: 0, // Kesikli çizgiyi kapatma
            xaxis: {
              lines: {
                show: true, // Dikey çizgileri aç
              },
            },
            yaxis: {
              lines: {
                show: true, // **Yatay çizgileri aç**
              },
            },
          },
          xaxis: {
            categories: [], // X ekseni etiketleri buraya eklenecek
          },
          yaxis: {
            labels: {
              style: {
                fontSize: "14px",
                fontWeight: "bold",
                colors: ["#000000"],
              },
            },
          },
        },
      },

      monthGraph: {
        series: [
          {
            name: "OEE",
            data: [15, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
          },
          {
            name: "Kullanılabilirlik",
            data: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
          },
          {
            name: "Performans",
            data: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
          },
          {
            name: "Kalite",
            data: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
          },
        ],
        chartOptions: {
          chart: {
            type: "bar",
            height: 350,
            toolbar: {
              show: false,
            },
          },
          plotOptions: {
            bar: {
              horizontal: false,
              columnWidth: "90%",
              borderRadiusApplication: "end",
            },
          },
          dataLabels: {
            enabled: true,
            style: {
              colors: ["black"], // Etiketlerin rengini ayarla
            },
            formatter: function (val) {
      return val > 0 ? Math.round(val) : ""; // 0 ise etiketi gösterme
    },
          },
          stroke: {
            show: true,
            width: 2,
            colors: ["transparent"],
          },
          legend: {
            position: "bottom",
            horizontalAlign: "center",
            fontSize: "12px", // Yazı büyüklüğünü artır
            fontWeight: "bold",
            itemMargin: {
              horizontal: 15, // Kutular arası boşluğu artır
              vertical: 10,
            },
            markers: {
              width: 60, // Renk kutucuğunun genişliğini artır
              height: 20, // Renk kutucuğunun yüksekliğini artır
              radius: 3, // Kenarları yumuşat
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
          yaxis: {
            title: {
              text: "",
            },
          },
          fill: {
            opacity: 1,
          },
          colors: ["#a2cc89", "#fae078", "#ed4e26", "#bbbdb5"],
        },
      },
    };
  },
  computed: {
    ...mapGetters("signalRStore", ["getCustomer"]),
    ...mapGetters("scadaRaporStore", {
      getRaporData: "getRaporData",
      vardiyaListBas: "getVardiyaListBas",
      vardiyaListBit: "getVardiyaListBit",
    }),
    ...mapGetters("scadaBildirimStore", {
      sectionList: "getSection",
      standList: "getStand",
    }),
  },
  methods: {
    formatNumber(value) {
    if (!value) return "0"; // Eğer boşsa 0 göster
    return Number(value).toLocaleString("tr-TR", {
      minimumFractionDigits: 0, // Virgülden sonra hane sayısı
      maximumFractionDigits: 2, // Maksimum iki ondalık basamak
    });
  },
    async generatePDF() {
      const content1 = this.$refs.pdfContent; // İlk div
      const content2 = this.$refs.pdfContent2; // İkinci div

      try {
        const canvas1 = await html2canvas(content1, {
          scale: 1,
          useCORS: true,
          logging: true,
        });
        const imgData1 = canvas1.toDataURL("image/png");

        const pdf = new jsPDF("landscape", "mm", "a4");

        const pageWidth = pdf.internal.pageSize.getWidth();
        const imgWidth = pageWidth;
        const imgHeight = (canvas1.height * pageWidth) / canvas1.width;

        pdf.addImage(imgData1, "PNG", 0, 0, imgWidth, imgHeight);

        pdf.addPage();

        const canvas2 = await html2canvas(content2, {
          scale: 1,
          useCORS: true,
          logging: true,
        });
        const imgData2 = canvas2.toDataURL("image/png");

        pdf.addImage(imgData2, "PNG", 0, 0, imgWidth, imgHeight);

        pdf.save("chart.pdf");
      } catch (error) {
        console.error("PDF oluşturulurken hata:", error);
      }
    },
    async listele() {
      this.$vs.loading();
      this.workList = JSON.parse(JSON.stringify(this.getRaporData[0]));

      try {
        const startDate = this.startDate;
        const startShift = this.startShift.SAAT;
        const tarihEEkle = this.startShift.TARIH_E_EKLE;

        const bastarih = moment(startDate)
          .set({
            hour: parseInt(startShift.split(":")[0], 10),
            minute: parseInt(startShift.split(":")[1], 10),
          })
          .add(tarihEEkle, "days")
          .format("YYYY-MM-DD HH:mm");

        const endDate = this.endDate;
        const endShift = this.endShift.SAAT;
        const endTarihEkle = this.endShift.TARIH_E_EKLE;

        const endTarih = moment(endDate)
          .set({
            hour: parseInt(endShift.split(":")[0], 10),
            minute: parseInt(endShift.split(":")[1], 10),
          })
          .add(endTarihEkle, "days")
          .format("YYYY-MM-DD HH:mm");

        const fetchPromises = [
          this.$store.dispatch("scadaRaporStore/fetchKullanılabilirlik", {
            bastarih,
            endTarih,
            tezgah: this.selectedStand.TEZGAH_KOD,
          }),
          this.$store.dispatch("scadaRaporStore/fetchPerformans", {
            bastarih,
            endTarih,
            tezgah: this.selectedStand.TEZGAH_KOD,
          }),
          this.$store.dispatch("scadaRaporStore/fetchKalite", {
            bastarih,
            endTarih,
            tezgah: this.selectedStand.TEZGAH_KOD,
          }),
          this.$store.dispatch("scadaRaporStore/fetchPlanliDuruslar", {
            bastarih,
            endTarih,
            tezgah: this.selectedStand.TEZGAH_KOD,
          }),
          this.$store.dispatch("scadaRaporStore/fetchPlansizDuruslar", {
            bastarih,
            endTarih,
            tezgah: this.selectedStand.TEZGAH_KOD,
          }),
          this.$store.dispatch("scadaRaporStore/fetchOEEAlanlar", {
            bastarih,
            endTarih,
            tezgah: this.selectedStand.TEZGAH_KOD,
          }),
          this.$store.dispatch("scadaRaporStore/fetchOEEaylar", {
            bastarih,
            endTarih,
            tezgah: this.selectedStand.TEZGAH_KOD,
          }),
        ];

        const [
          kullanilabilirlikRes,
          performansRes,
          kaliteRes,
          planliDuruslarRes,
          plansizDuruslarRes,
          oeeAlanlarRes,
          oeeAylarRes,
        ] = await Promise.all(fetchPromises);

        this.workList.kullanilabilirlik = kullanilabilirlikRes;
        this.kullanilabilirlik.series = [this.workList.kullanilabilirlik];

        this.workList.performans = performansRes;
        this.performans.series = [this.workList.performans];

        this.workList.kalite = kaliteRes;
        this.kalite.series = [this.workList.kalite];

        this.workList.planli = planliDuruslarRes;
        this.verticalGraph.series[0].data =
          this.workList.planli.map((item) => item.YUZDE) || 0;
        // this.verticalGraph.chartOptions.xaxis.categories = this.workList.planli.map(item => item.AD) || "";
        this.verticalGraph.chartOptions = {
          ...this.verticalGraph.chartOptions,
          ...{
            xaxis: { categories: this.workList.planli.map((item) => item.AD) },
          },
        };
        this.$nextTick(() => {
          this.$refs.chart.update(); // veya chart.refresh() gibi bir yöntem
        });

        this.workList.plansiz = plansizDuruslarRes;

        this.workList.toplamCalismaZamani = oeeAlanlarRes.TOPLAM_CALISMA_ZAMANI;
        this.workList.planliDuruslar = oeeAlanlarRes.PLANLI_DURUSLAR;
        this.workList.planliDuruslarBirim = oeeAlanlarRes.PLANLI_DURUSLAR_BIRIM;
        this.workList.plansizDuruslar = oeeAlanlarRes.PLANSIZ_DURUSLAR;
        this.workList.plansizDuruslarBirim =
          oeeAlanlarRes.PLANSIZ_DURUSLAR_BIRIM;
        this.workList.toplamDurus = oeeAlanlarRes.TOPLAM_DURUS;
        this.workList.toplamDurusBirim = oeeAlanlarRes.TOPLAM_DURUS_BIRIM;
        this.workList.toplamUretim = oeeAlanlarRes.TOPLAM_URETIM;
        this.workList.toplamUretimBirim = oeeAlanlarRes.TOPLAM_URETIM_BIRIM;
        this.workList.netUretim = oeeAlanlarRes.NET_URETIM;
        this.workList.netUretimBirim = oeeAlanlarRes.NET_URETIM_BIRIM;
        this.workList.netCalismaSuresi = oeeAlanlarRes.NET_CALISMA_SURESI;
        this.workList.netCalismaSuresiBirim =
          oeeAlanlarRes.NET_CALISMA_SURESI_BIRIM;
        this.workList.fireMiktar = oeeAlanlarRes.FIRE_MIKTAR;
        this.workList.fireMiktarBirim = oeeAlanlarRes.FIRE_MIKTAR_BIRIM;
        this.workList.planlananUretim = oeeAlanlarRes.PLANLANAN_URETIM;
        this.workList.planlananUretimBirim =
          oeeAlanlarRes.PLANLANAN_URETIM_BIRIM;

        // Örnek değerleri API'den çektikten sonra
        let planliDurus = this.workList.planliDuruslar;
        let plansizDurus = this.workList.plansizDuruslar;
        let netCalisma = this.workList.netCalismaSuresi;

        // Toplamı hesapla
        let toplamSure = planliDurus + plansizDurus + netCalisma;

        // Yüzdelik hesapla (düşen yüzdeleri almak için)
        let planliDurusYuzde = (planliDurus / toplamSure) * 100;
        let plansizDurusYuzde = (plansizDurus / toplamSure) * 100;
        let netCalismaYuzde = (netCalisma / toplamSure) * 100;

        // Güncellenmiş serileri Vue'de set et
        this.kayip.series = [
          planliDurusYuzde.toFixed(2),
          plansizDurusYuzde.toFixed(2),
          netCalismaYuzde.toFixed(2),
        ];

        // OEE Aylar verilerini işleyin
        let sayac = 0;
        oeeAylarRes.forEach((item) => {
          if (item.NET_URETIM !== 0) {
            sayac += 1;
          }
          this.workList[`fire_miktar_ay${item.AY}`] = item.FIRE_MIKTAR;
          this.workList[`kalite_ay${item.AY}`] = item.KALITE;
          this.workList[`kullanilabilirlik_ay${item.AY}`] =
            item.KULLANABILIRLIK;
          this.workList[`net_calisma_suresi_ay${item.AY}`] =
            item.NET_CALISMA_SURESI;
          this.workList[`net_uretim_ay${item.AY}`] = item.NET_URETIM;
          this.workList[`OEE_ay${item.AY}`] = item.OEE;
          this.workList[`Hedef_OEE_max_ay${item.AY}`] = item.OEE_MAX;
          this.workList[`Hedef_OEE_min_ay${item.AY}`] = item.OEE_MIN;
          this.workList[`performans_ay${item.AY}`] = item.PERFORMANS;
          this.workList[`planlanan_uretim_ay${item.AY}`] =
            item.PLANLANAN_URETIM;
          this.workList[`planli_durus_suresi_ay${item.AY}`] =
            item.PLANLI_DURUS_SURESI;
          this.workList[`plansiz_durus_suresi_ay${item.AY}`] =
            item.PLANSIZ_DURUS_SURESI;
          this.workList[`toplam_durus_ay${item.AY}`] = item.TOPLAM_DURUS;
          this.workList[`toplam_sure_ay${item.AY}`] = item.TOPLAM_SURE;
          this.workList[`toplam_uretim_ay${item.AY}`] = item.TOPLAM_URETIM;
          this.workList.toplam_uretim_toplam +=
            this.workList[`toplam_uretim_ay${item.AY}`];
          this.workList.kullanilabilirlik_toplam +=
            this.workList[`kullanilabilirlik_ay${item.AY}`];
          this.workList.kalite_toplam += this.workList[`kalite_ay${item.AY}`];
          this.workList.performans_toplam +=
            this.workList[`performans_ay${item.AY}`];
          this.workList.Hedef_OEE_min_toplam +=
            this.workList[`Hedef_OEE_min_ay${item.AY}`];
          this.workList.Hedef_OEE_max_toplam +=
            this.workList[`Hedef_OEE_max_ay${item.AY}`];
          this.workList.OEE_toplam += this.workList[`OEE_ay${item.AY}`];
          this.workList.fire_miktar_toplam +=
            this.workList[`fire_miktar_ay${item.AY}`];
          this.workList.net_calisma_suresi_toplam +=
            this.workList[`net_calisma_suresi_ay${item.AY}`];
          this.workList.net_uretim_toplam +=
            this.workList[`net_uretim_ay${item.AY}`];
          this.workList.planlanan_uretim_toplam +=
            this.workList[`planlanan_uretim_ay${item.AY}`];
          this.workList.planli_durus_suresi_toplam +=
            this.workList[`planli_durus_suresi_ay${item.AY}`];
          this.workList.plansiz_durus_suresi_toplam +=
            this.workList[`plansiz_durus_suresi_ay${item.AY}`];
          this.workList.toplam_durus_toplam +=
            this.workList[`toplam_durus_ay${item.AY}`];
          this.workList.toplam_sure_toplam +=
            this.workList[`toplam_sure_ay${item.AY}`];
          this.monthGraph.chartOptions = {
            ...this.monthGraph.chartOptions,
            yaxis: {
              ...this.monthGraph.chartOptions.yaxis,
              title: {
                ...this.monthGraph.chartOptions.yaxis.title,
                text: String(item.YIL),
              },
            },
          };
        });
        this.workList.kullanilabilirlik_toplam = Math.round(
          this.workList.kullanilabilirlik_toplam / sayac
        );
        this.workList.kalite_toplam = Math.round(
          this.workList.kalite_toplam / sayac
        );
        this.workList.performans_toplam = Math.round(
          this.workList.performans_toplam / sayac
        );
        this.workList.Hedef_OEE_min_toplam = Math.round(
          this.workList.Hedef_OEE_min_toplam / sayac
        );
        this.workList.Hedef_OEE_max_toplam = Math.round(
          this.workList.Hedef_OEE_max_toplam / sayac
        );
        this.workList.OEE_toplam = Math.round(this.workList.OEE_toplam / sayac);
        this.workList.fire_miktar_toplam = Math.round(
          this.workList.fire_miktar_toplam / sayac
        );
        this.workList.net_calisma_suresi_toplam = Math.round(
          this.workList.net_calisma_suresi_toplam / sayac
        );
        this.workList.net_uretim_toplam = Math.round(
          this.workList.net_uretim_toplam / sayac
        );
        this.workList.planlanan_uretim_toplam = Math.round(
          this.workList.planlanan_uretim_toplam / sayac
        );
        this.workList.planli_durus_suresi_toplam = Math.round(
          this.workList.planli_durus_suresi_toplam / sayac
        );
        this.workList.plansiz_durus_suresi_toplam = Math.round(
          this.workList.plansiz_durus_suresi_toplam / sayac
        );
        this.workList.toplam_durus_toplam = Math.round(
          this.workList.toplam_durus_toplam / sayac
        );
        this.workList.toplam_sure_toplam = Math.round(
          this.workList.toplam_sure_toplam / sayac
        );
        // Aylar bazında grafikleri güncelle
        this.monthGraph.series = [
          {
            name: "OEE",
            data: [
              this.workList.OEE_ay1,
              this.workList.OEE_ay2,
              this.workList.OEE_ay3,
              this.workList.OEE_ay4,
              this.workList.OEE_ay5,
              this.workList.OEE_ay6,
              this.workList.OEE_ay7,
              this.workList.OEE_ay8,
              this.workList.OEE_ay9,
              this.workList.OEE_ay10,
              this.workList.OEE_ay11,
              this.workList.OEE_ay12,
            ],
          },
          {
            name: "Kullanılabilirlik",
            data: [
              this.workList.kullanilabilirlik_ay1,
              this.workList.kullanilabilirlik_ay2,
              this.workList.kullanilabilirlik_ay3,
              this.workList.kullanilabilirlik_ay4,
              this.workList.kullanilabilirlik_ay5,
              this.workList.kullanilabilirlik_ay6,
              this.workList.kullanilabilirlik_ay7,
              this.workList.kullanilabilirlik_ay8,
              this.workList.kullanilabilirlik_ay9,
              this.workList.kullanilabilirlik_ay10,
              this.workList.kullanilabilirlik_ay11,
              this.workList.kullanilabilirlik_ay12,
            ],
          },
          {
            name: "Performans",
            data: [
              this.workList.performans_ay1,
              this.workList.performans_ay2,
              this.workList.performans_ay3,
              this.workList.performans_ay4,
              this.workList.performans_ay5,
              this.workList.performans_ay6,
              this.workList.performans_ay7,
              this.workList.performans_ay8,
              this.workList.performans_ay9,
              this.workList.performans_ay10,
              this.workList.performans_ay11,
              this.workList.performans_ay12,
            ],
          },
          {
            name: "Kalite",
            data: [
              this.workList.kalite_ay1,
              this.workList.kalite_ay2,
              this.workList.kalite_ay3,
              this.workList.kalite_ay4,
              this.workList.kalite_ay5,
              this.workList.kalite_ay6,
              this.workList.kalite_ay7,
              this.workList.kalite_ay8,
              this.workList.kalite_ay9,
              this.workList.kalite_ay10,
              this.workList.kalite_ay11,
              this.workList.kalite_ay12,
            ],
          },
        ];
        this.workList.oee = (
          (Number(this.workList.kullanilabilirlik) / 100) *
          (Number(this.workList.performans) / 100) *
          (Number(this.workList.kalite) / 100) *
          100
        )
          .toString()
          .match(/^\d+\.\d{2}/)[0];
        this.oee.series = [this.workList.oee];
      } catch (error) {
        console.log("error :>> ", error);
      } finally {
        this.$vs.loading.close(); // loading'i burada kapat
      }
    },
  },
  async mounted() {
    // await this.$store.dispatch("scadaRaporStore/fetchRaporData")
    this.workList = JSON.parse(JSON.stringify(this.getRaporData[0]));
    await this.$store
      .dispatch("scadaRaporStore/fetchScadaVardiya")
      .then((res) => {
        this.startShift =
          res.find((item) => {
            return item.TIP === "BAS";
          }) || "";
        this.endShift =
          res.find((item) => {
            return item.TIP === "BIT";
          }) || "";
      });
    await this.$store.dispatch("scadaBildirimStore/fetchScada");
    this.kalite.series = [this.workList.kalite];
    this.kullanilabilirlik.series = [this.workList.kullanilabilirlik];
    this.kayip.series = [
      this.workList.planliDuruslar,
      this.workList.plansizDuruslar,
      this.workList.netCalismaSuresi,
    ];
    this.oee.series = [this.workList.oee];
    this.performans.series = [this.workList.performans];
    // this.verticalGraph.series = [{
    //   data: [
    //     this.workList.vardiyaYokYuzde,
    //     this.workList.hazirlikYuzde,
    //     this.workList.yemekMolasiYuzde,
    //     this.workList.bobinDegisimiYuzde,
    //     this.workList.urunDegisimiYuzde,
    //     this.workList.temizlikYuzde,
    //     this.workList.bobinKaymasiYuzde,
    //     this.workList.kasikMakineArizasi1Yuzde
    //   ]
    // }]

    this.monthGraph.series = [
      {
        name: "OEE",
        data: [
          this.workList.OEE_ay1,
          this.workList.OEE_ay2,
          this.workList.OEE_ay3,
          this.workList.OEE_ay4,
          this.workList.OEE_ay5,
          this.workList.OEE_ay6,
          this.workList.OEE_ay7,
          this.workList.OEE_ay8,
          this.workList.OEE_ay9,
          this.workList.OEE_ay10,
          this.workList.OEE_ay11,
          this.workList.OEE_ay12,
        ],
      },
      {
        name: "Kullanılabilirlik",
        data: [
          this.workList.Kullanilabilirlik_ay1,
          this.workList.Kullanilabilirlik_ay2,
          this.workList.Kullanilabilirlik_ay3,
          this.workList.Kullanilabilirlik_ay4,
          this.workList.Kullanilabilirlik_ay5,
          this.workList.Kullanilabilirlik_ay6,
          this.workList.Kullanilabilirlik_ay7,
          this.workList.Kullanilabilirlik_ay8,
          this.workList.Kullanilabilirlik_ay9,
          this.workList.Kullanilabilirlik_ay10,
          this.workList.Kullanilabilirlik_ay11,
          this.workList.Kullanilabilirlik_ay12,
        ],
      },
      {
        name: "Performans",
        data: [
          this.workList.Performans_ay1,
          this.workList.Performans_ay2,
          this.workList.Performans_ay3,
          this.workList.Performans_ay4,
          this.workList.Performans_ay5,
          this.workList.Performans_ay6,
          this.workList.Performans_ay7,
          this.workList.Performans_ay8,
          this.workList.Performans_ay9,
          this.workList.Performans_ay10,
          this.workList.Performans_ay11,
          this.workList.Performans_ay12,
        ],
      },
      {
        name: "Kalite",
        data: [
          this.workList.Kalite_ay1,
          this.workList.Kalite_ay2,
          this.workList.Kalite_ay3,
          this.workList.Kalite_ay4,
          this.workList.Kalite_ay5,
          this.workList.Kalite_ay6,
          this.workList.Kalite_ay7,
          this.workList.Kalite_ay8,
          this.workList.Kalite_ay9,
          this.workList.Kalite_ay10,
          this.workList.Kalite_ay11,
          this.workList.Kalite_ay12,
        ],
      },
    ];
  },
  watch: {
    selectedSection(value) {
      if (value) {
        this.selectedStand = null;
        this.$store.commit("scadaBildirimStore/resetStand");
        this.$store.commit("scadaBildirimStore/setStand", value);
        this.$store.commit("scadaBildirimStore/setSelectedSection", value);
      }
    },
  },
};
</script>
<style scoped>
#table2 {
  border-collapse: collapse;
}

#table2 table tr:first-child td {
  background-color: #808080;
  color: white;
  font-weight: 800;
  text-align: center;
}

#table2 table tr:not(:first-child) td {
  background-color: #f2f2f2;
  text-align: center;
}

#table2 table tr td:first-child {
  padding-left: 5px;
  text-align: left;
  font-weight: 500;
}

#table2 table tr td {
  padding: 4px 2px;
  color: black;
  border: 1px solid white;
}

.cell-gray {
  background-color: rgb(227, 226, 226);
  color: #252525;
}

.brn {
  border-right: none !important;
  padding-left: 5px;
}

.bln {
  border-left: none !important;
  padding-right: 5px;
}

.listTable tr td:not([rowspan]):first-child {
  padding: 3px 5px 3px 10px;
}

.listTable tr td:not([rowspan]):not(:first-child) {
  padding-top: 3px;
  padding-bottom: 3px;
}

.listTable {
  border-collapse: collapse;
  font-family: Arial, sans-serif;
  font-size: 12px;
  table-layout: fixed; /* Ekle */
  width: 100%; /* Ekle */
}

/* .listTable tr:nth-child(even) td {
  background-color: #fbebbf;
} */

/* 1-5 arasındaki satırlar */
.listTable tr:nth-child(-n + 5) td {
  background-color: rgb(245, 245, 245) !important;
}

/* 6-9 arasındaki satırlar */
.listTable tr:nth-child(n + 6):nth-child(-n + 10) td {
  background-color: rgb(245, 245, 245) !important;
}

/* 10-12 arasındaki satırlar */
.listTable tr:nth-child(n + 11):nth-child(-n + 13) td {
  background-color: rgb(245, 245, 245) !important;
}

.listTable tr:nth-child(-n + 1) td {
  color: rgb(38, 38, 104) !important;
  font-weight: 600;
}

/* 6-9 arasındaki satırlar */
.listTable tr:nth-child(n + 2):nth-child(-n + 5) td {
  color: rgb(37, 37, 37) !important;
}

.listTable tr:nth-child(n + 6):nth-child(-n + 7) td {
  color: rgb(38, 38, 104) !important;
  font-weight: 600;
}

.listTable tr:nth-child(n + 8):nth-child(-n + 10) td {
  color: rgb(37, 37, 37) !important;
}

/* 10-12 arasındaki satırlar */
.listTable tr:nth-child(n + 11):nth-child(-n + 13) td {
  color: rgb(38, 38, 104) !important;
  font-weight: 600;
}

.listTable tr:nth-child(n + 14):nth-child(-n + 14) td {
  color: rgb(37, 37, 37) !important;
  padding-left: 10px !important;
}

.listTable th,
.listTable td {
  text-align: left;
  border: 1px solid #dee2e6;
}

.listTable th {
  background-color: #343a40;
  color: #ffffff;
  text-transform: uppercase;
  font-weight: bold;
}

.listTable td {
  white-space: nowrap;
}

.greenPlanned td {
  background: #e2f0da !important;
  color: #050505 !important;
}

.planned2 td {
  color: white;
  background-color: #97ae6c !important;
}

.rightScreen {
  font-size: 15px;
  padding: 0px 10px;
  margin-bottom: 22px;
}

.rightScreen span:first-child {
  font-weight: 600;
}

.rotatedText {
  transform: rotate(-90deg);
  /* Saat yönünün tersine 90 derece döndür */
  transform-origin: left top;
  /* Dönüşün başladığı noktayı belirler */
  display: inline-block;
  /* Transform uygulanabilir hale getirir */
}

.vertical-text {
  writing-mode: vertical-rl;
  text-orientation: mixed;
  text-align: center;
  transform: rotate(-180deg);
  visibility: hidden;
}

.cellStyle {
  /* writing-mode: vertical-rl;
transform: rotate(180deg); */
  white-space: normal;
  vertical-align: middle;
}

.spanStyle {
  margin: 0px -30px 20% -30px;
  transform-origin: left;
  transform: translate(50%, 50%) rotate(-90deg);
  display: block;
}

#table1 table tr td {
  border: 1px solid white !important;
}
</style>
<style>
.scadaRapor input {
  height: 43px !important;
  border: 1px solid rgba(0, 0, 0, 0.2) !important;
}

.small-logo {
  height: 35px;
  width: auto; /* Oranı korumak için */
}
.apexcharts-legend-marker {
  width: 60px !important; /* Kutucuk genişliği */
  height: 20px !important; /* Kutucuk yüksekliği */
  border-radius: 3px !important; /* Kenarları yumuşat */
}
</style>
