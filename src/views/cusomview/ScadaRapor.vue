<template>
  <div>
    <vs-button @click="generatePDF" class="w-full" color="danger" type="gradient">PDF Oluştur</vs-button>

    <div ref="pdfContent" class="flex flex-col p-2 pl-4">
      <div class="fligran">
        <img :src="logo" class="fill-current text-primary w-4/12" />
      </div>
      <div class="w-full flex justify-between" style="font-size: 12px;color: black;font-weight: 700;">
        <span>
          Tarih : 26.11.2024
        </span>
        <span style="font-size:16px">
          {{ getCustomer.description }} Scada Raporu
        </span>
        <span>
          Yazdırma Tarihi : 26.11.2024
        </span>
      </div>
      <div class="flex flex-row mb-2">
        <vue-apex-charts type="radialBar" height="280" width="280" class="w-1/5 flex justify-center"
          :options="oee.chartOptions" :series="oee.series"></vue-apex-charts>
        <vue-apex-charts type="radialBar" height="280" width="280" class="w-1/5 flex justify-center"
          :options="kullanilabilirlik.chartOptions" :series="kullanilabilirlik.series"></vue-apex-charts>
        <vue-apex-charts type="radialBar" height="280" width="280" class="w-1/5 flex justify-center"
          :options="kalite.chartOptions" :series="kalite.series"></vue-apex-charts>
        <vue-apex-charts type="radialBar" height="280" width="280" class="w-1/5 flex justify-center"
          :options="performans.chartOptions" :series="performans.series"></vue-apex-charts>
        <vue-apex-charts type="radialBar" height="280" width="280" class="w-1/5 flex justify-center"
          :options="kayip.chartOptions" :series="kayip.series"></vue-apex-charts>
      </div>
      <div class="flex px-8">
        <table class="listTable pl-3">
          <tbody>
            <tr>
              <td rowspan="12" class="cellStyle"
                style="font-weight: 600;color:white;   background-color: rgb(227 226 226) !important;">
                <div class="w-full  flex justify-center items-center">
                  <div class="vertical-text">
                    Analizler
                  </div>
                </div>
                <div class="spanStyle">Analizler</div>
              </td>
              <td>
                Toplam Çalışma Zamanı
              </td>

              <td colspan="2">
                1,440
              </td>
            </tr>
            <tr>
              <td>
                Planlı Duruşlar
              </td>

              <td colspan="2">
                1,078
              </td>
            </tr>
            <tr>
              <td>
                Plansız Duruşlar
              </td>

              <td colspan="2">
                14
              </td>
            </tr>
            <tr>
              <td>
                Toplam Duruş
              </td>

              <td colspan="2">
                1,092
              </td>
            </tr>
            <tr>
              <td>
                Net Çalışma Süresi
              </td>

              <td colspan="2">
                348
              </td>
            </tr>
            <tr>
              <td>
                Toplam Üretim
              </td>

              <td colspan="2">
                49,908
              </td>
            </tr>
            <tr>
              <td>
                Net Üretim
              </td>

              <td colspan="2">
                49,908
              </td>
            </tr>
            <tr>
              <td>
                Planlanan Üretim
              </td>

              <td colspan="2">
                54,307
              </td>
            </tr>
            <tr>
              <td>
                Kullanılabilirlik
              </td>

              <td colspan="2">
                <div class="flex w-full justify-between gap-x-1">
                  <span>
                    96,18
                  </span>
                  <span>
                    %
                  </span>
                </div>
              </td>
            </tr>
            <tr>
              <td>
                Kalite
              </td>

              <td colspan="2">
                <div class="flex w-full justify-between gap-x-1">
                  <span>
                    100,00
                  </span>
                  <span>
                    %
                  </span>
                </div>
              </td>
            </tr>
            <tr>
              <td>
                Performans
              </td>

              <td colspan="2">
                <div class="flex w-full justify-between gap-x-1">
                  <span>
                    91,90
                  </span>
                  <span>
                    %
                  </span>
                </div>
              </td>
            </tr>
            <tr>
              <td>
                OEE
              </td>

              <td colspan="2">
                <div class="flex w-full justify-between gap-x-1">
                  <span>
                    88,39
                  </span>
                  <span>
                    %
                  </span>
                </div>
              </td>
            </tr>
            <tr>
              <td colspan="4" height="10" style="background-color: white;border-left: none;"></td>
            </tr>
            <tr>
              <td rowspan="7" class="cellStyle"
                style="color: white;    font-weight: 600;    background: rgb(85 116 36);">
                <div class="w-full  flex justify-center items-center">
                  <div class="vertical-text">
                    Planlı Duruş
                  </div>
                </div>
                <div class="spanStyle">Planlı Duruş</div>
              </td>
            </tr>
            <tr class="greenPlanned">
              <td>
                Vardiya Yok
              </td>
              <td>
                <div class="flex w-full justify-between gap-x-1">
                  <span>
                    3,17
                  </span>
                  <span>
                    %
                  </span>
                </div>
              </td>
              <td>
                <div class="flex w-full justify-between gap-x-1">
                  <span>
                    46
                  </span>
                  <span>
                    dk
                  </span>
                </div>
              </td>
            </tr>
            <tr class="planned2">
              <td>
                Hazırlık
              </td>
              <td>
                <div class="flex w-full justify-between gap-x-1">
                  <span>
                    2,21
                  </span>
                  <span>
                    %
                  </span>
                </div>
              </td>
              <td>
                <div class="flex w-full justify-between gap-x-1">
                  <span>
                    32
                  </span>
                  <span>
                    dk
                  </span>
                </div>
              </td>
            </tr>
            <tr class="greenPlanned">
              <td>
                Yemek Molası
              </td>
              <td>
                <div class="flex w-full justify-between gap-x-1">
                  <span>
                    1,40
                  </span>
                  <span>
                    %
                  </span>
                </div>
              </td>
              <td>
                <div class="flex w-full justify-between gap-x-1">
                  <span>
                    20
                  </span>
                  <span>
                    dk
                  </span>
                </div>
              </td>
            </tr>
            <tr class="planned2">
              <td>
                Bobin Değişimi
              </td>
              <td>
                <div class="flex w-full justify-between gap-x-1">
                  <span>
                    0,19
                  </span>
                  <span>
                    %
                  </span>
                </div>
              </td>
              <td>
                <div class="flex w-full justify-between gap-x-1">
                  <span>
                    16
                  </span>
                  <span>
                    dk
                  </span>
                </div>
              </td>
            </tr>
            <tr class="greenPlanned">
              <td>
                Ürün Değişimi
              </td>
              <td>
                <div class="flex w-full justify-between gap-x-1">
                  <span>
                    0,31
                  </span>
                  <span>
                    %
                  </span>
                </div>
              </td>
              <td>
                <div class="flex w-full justify-between gap-x-1">
                  <span>
                    5
                  </span>
                  <span>
                    dk
                  </span>
                </div>
              </td>
            </tr>
            <tr class="planned2">
              <td>
                Temizlik
              </td>
              <td>
                <div class="flex w-full justify-between gap-x-1">
                  <span>
                    0,31
                  </span>
                  <span>
                    %
                  </span>
                </div>
              </td>
              <td>
                <div class="flex w-full justify-between gap-x-1">
                  <span>
                    5
                  </span>
                  <span>
                    dk
                  </span>
                </div>
              </td>
            </tr>
            <tr>
              <td colspan="4" height="10" style="background-color: white;border-left: none;"></td>
            </tr>
            <tr>
              <td rowspan="7" class="cellStyle"
                style="font-weight: 600;color:white;background-color: #3f3f3f;height: 100px;">
                <div class="w-full  flex justify-center items-center">
                  <div class="vertical-text">
                    Plansız Duruş
                  </div>
                </div>
                <div class="spanStyle">Plansız Duruş</div>
              </td>
            </tr>
            <tr>
              <td style="background-color: #999999;color: white;">
                Bobin Kayması
              </td>
              <td style="background-color: #999999;color: white;">
                <div class="flex w-full justify-between gap-x-1">
                  <span>
                    0,67
                  </span>
                  <span>
                    %
                  </span>
                </div>
              </td>
              <td style="background-color: #999999;color: white;">
                <div class="flex w-full justify-between gap-x-1">
                  <span>
                    10
                  </span>
                  <span>
                    dk
                  </span>
                </div>
              </td>
            </tr>
            <tr>
              <td style="background-color: rgb(123 123 123);color: white;">
                Kaşık Makine Arızası
              </td>
              <td style="background-color: rgb(123 123 123);color: white;">
                <div class="flex w-full justify-between gap-x-1">
                  <span>
                    0,29
                  </span>
                  <span>
                    %
                  </span>
                </div>
              </td>
              <td style="background-color: rgb(123 123 123);color: white;">
                <div class="flex w-full justify-between gap-x-1">
                  <span>
                    4
                  </span>
                  <span>
                    dk
                  </span>
                </div>
              </td>
            </tr>
            <tr>
              <td style="background-color: rgb(123 123 123);color: white;">
                Kaşık Makine Arızası
              </td>
              <td style="background-color: rgb(123 123 123);color: white;">
                <div class="flex w-full justify-between gap-x-1">
                  <span>
                    0,29
                  </span>
                  <span>
                    %
                  </span>
                </div>
              </td>
              <td style="background-color: rgb(123 123 123);color: white;">
                <div class="flex w-full justify-between gap-x-1">
                  <span>
                    4
                  </span>
                  <span>
                    dk
                  </span>
                </div>
              </td>
            </tr>
            <tr>
              <td style="background-color: rgb(123 123 123);color: white;">
                Kaşık Makine Arızası
              </td>
              <td style="background-color: rgb(123 123 123);color: white;">
                <div class="flex w-full justify-between gap-x-1">
                  <span>
                    0,29
                  </span>
                  <span>
                    %
                  </span>
                </div>
              </td>
              <td style="background-color: rgb(123 123 123);color: white;">
                <div class="flex w-full justify-between gap-x-1">
                  <span>
                    4
                  </span>
                  <span>
                    dk
                  </span>
                </div>
              </td>
            </tr>
            <tr>
              <td style="background-color: rgb(123 123 123);color: white;">
                Kaşık Makine Arızası
              </td>
              <td style="background-color: rgb(123 123 123);color: white;">
                <div class="flex w-full justify-between gap-x-1">
                  <span>
                    0,29
                  </span>
                  <span>
                    %
                  </span>
                </div>
              </td>
              <td style="background-color: rgb(123 123 123);color: white;">
                <div class="flex w-full justify-between gap-x-1">
                  <span>
                    4
                  </span>
                  <span>
                    dk
                  </span>
                </div>
              </td>
            </tr>
            <tr>
              <td style="background-color: rgb(123 123 123);color: white;">
                Kaşık Makine Arızası
              </td>
              <td style="background-color: rgb(123 123 123);color: white;">
                <div class="flex w-full justify-between gap-x-1">
                  <span>
                    0,29
                  </span>
                  <span>
                    %
                  </span>
                </div>
              </td>
              <td style="background-color: rgb(123 123 123);color: white;">
                <div class="flex w-full justify-between gap-x-1">
                  <span>
                    4
                  </span>
                  <span>
                    dk
                  </span>
                </div>
              </td>
            </tr>
          </tbody>
        </table>
        <div class="flex flex-col justify-between w-full items-center text-center"
          style="font-size:25px;background-color: #daecfe;">
          <div class="flex flex-row w-9/12 justify-between px-4 pt-6 gap-x-2">
            <div class="flex flex-col w-4/12 py-4 rightScreen">
              <span>
                Net Üretim
              </span>
              <span>
                49,908
              </span>
            </div>
            <div class="flex flex-col w-4/12 py-4 rightScreen">
              <span>
                Toplam Üretim
              </span>
              <span>
                49,908
              </span>
            </div>
            <div class="flex flex-col w-4/12 py-4 rightScreen">
              <span>
                Planlanan Üretim
              </span>
              <span>
                54,307
              </span>
            </div>
          </div>
          <div class="w-full  px-2">
            <vue-apex-charts type="bar" height="450" :options="verticalGraph.chartOptions"
              :series="verticalGraph.series"></vue-apex-charts>
          </div>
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
import logo from "@/assets/images/logo.png"

export default {
  components: {
    VueApexCharts,
    logo
  },
  data() {
    return {
      logo: logo,
      oee: {
        series: [88.39],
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
                size: "60%",
                background: "#293450",
              },
              track: {
                dropShadow: {
                  enabled: true,
                  top: 2,
                  left: 0,
                  blur: 4,
                  opacity: 0.15,
                },
              },
              dataLabels: {
                name: {
                  offsetY: -10,
                  color: "#fff",
                  fontSize: "23px",
                  fontWeight: "bold"
                },
                value: {
                  color: "#fff",
                  fontSize: "20px",
                  show: true,
                },
              },
            },
          },
          fill: {
            type: "gradient",
            gradient: {
              shade: "dark",
              type: "vertical",
              gradientToColors: ["#87D4F9"],
              stops: [0, 100],
            },
          },
          stroke: {
            lineCap: "round",
          },
          labels: ["OEE"],
        },
      },
      kullanilabilirlik: {
        series: [96.18],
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
                size: "60%",
                background: "#293450",
              },
              track: {
                dropShadow: {
                  enabled: true,
                  top: 2,
                  left: 0,
                  blur: 4,
                  opacity: 0.15,
                },
              },
              dataLabels: {
                name: {
                  offsetY: -10,
                  color: "#fff",
                  fontSize: "20px",
                  fontWeight: "bold"
                },
                value: {
                  color: "#fff",
                  fontSize: "20px",
                  show: true,
                },
              },
            },
          },
          fill: {
            type: "gradient",
            gradient: {
              shade: "dark",
              type: "vertical",
              gradientToColors: ["#87D4F9"],
              stops: [0, 100],
            },
          },
          stroke: {
            lineCap: "round",
          },
          labels: ["Kullanılabilirlik"],
        },
      },
      kalite: {
        series: [100],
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
                size: "60%",
                background: "#293450",
              },
              track: {
                dropShadow: {
                  enabled: true,
                  top: 2,
                  left: 0,
                  blur: 4,
                  opacity: 0.15,
                },
              },
              dataLabels: {
                name: {
                  offsetY: -10,
                  color: "#fff",
                  fontSize: "23px",
                  fontWeight: "bold"
                },
                value: {
                  color: "#fff",
                  fontSize: "20px",
                  show: true,
                },
              },
            },
          },
          fill: {
            type: "gradient",
            gradient: {
              shade: "dark",
              type: "vertical",
              gradientToColors: ["#87D4F9"],
              stops: [0, 100],
            },
          },
          stroke: {
            lineCap: "round",
          },
          labels: ["Kalite"],
        },
      },
      performans: {
        series: [91.9],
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
                size: "60%",
                background: "#293450",
              },
              track: {
                dropShadow: {
                  enabled: true,
                  top: 2,
                  left: 0,
                  blur: 4,
                  opacity: 0.15,
                },
              },
              dataLabels: {
                name: {
                  offsetY: -10,
                  color: "#fff",
                  fontSize: "23px",
                  fontWeight: "bold"
                },
                value: {
                  color: "#fff",
                  fontSize: "20px",
                  show: true,
                },
              },
            },
          },
          fill: {
            type: "gradient",
            gradient: {
              shade: "dark",
              type: "vertical",
              gradientToColors: ["#87D4F9"],
              stops: [0, 100],
            },
          },
          stroke: {
            lineCap: "round",
          },
          labels: ["Performans"],
        },
      },
      kayip: {
        series: [76, 67, 61],
        chartOptions: {
          chart: {
            height: 280,
            type: 'radialBar',
          },
          plotOptions: {
            radialBar: {
              offsetY: 0,
              startAngle: 0,
              endAngle: 270,
              hollow: {
                margin: 5,
                size: '30%',
                background: 'transparent',
                image: undefined,
              },
              dataLabels: {
                name: {
                  show: false,
                },
                value: {
                  show: false,
                }
              },
              barLabels: {
                enabled: true,
                useSeriesColors: true,
                offsetX: -8,
                fontSize: '10px',
                formatter: function (seriesName, opts) {
                  return seriesName + ":  " + opts.w.globals.series[opts.seriesIndex]
                },
              },
            }
          },
          colors: ['#1ab7ea', '#0084ff', '#39539E'],
          labels: ["Planlı Duruşlar", "Plansız Duruşlar", "Net Çalışma Süresi"],
          responsive: [{
            breakpoint: 480,
            options: {
              legend: {
                show: false
              }
            }
          }]
        },
      },
      verticalGraph: {
        series: [{
          data: [66.67, 3.17, 2.21, 1.4, 1.09, 0.31, 0.67, 0.29]
        }],
        chartOptions: {
          chart: {
            type: 'bar',
            height: 350,
            toolbar: {
              show: false
            }
          },
          plotOptions: {
            bar: {
              borderRadius: 4,
              borderRadiusApplication: 'end',
              horizontal: true,
            }
          },
          dataLabels: {
            enabled: true,
            style: {
              colors: ['black']
            },
            offsetX: 30, // Grafiğin üstüne yerleştirmek için pozisyonu ayarlayın
            formatter: function (val) {
              return val; // Veri etiketini olduğu gibi gösterir
            }
          },
          xaxis: {
            categories: ['Vardiya Yok', 'Hazırlık', 'Yemek Molası', 'Bobin Değişimi', 'Ürün Değişimi', 'Temizlik', 'Bobin Kayması',
              'Kaşık Makine Arıza'
            ],
          }, yaxis: {
            labels: {
              style: {
                fontSize: '14px',
                fontWeight: 'bold',
                colors: ['#000000'],
              },

            }
          }
        },


      },
    };
  },
  computed: {
    ...mapGetters("signalRStore", ["getCustomer"]),
  },
  methods: {
    async generatePDF() {
      const content = this.$refs.pdfContent;

      try {
        // Canvas'ı daha yüksek çözünürlükle almak için scale değerini artırabilirsiniz
        const canvas = await html2canvas(content, {
          scale: 3,
          useCORS: true,
        });

        const imgData = canvas.toDataURL("image/png");
        const pdf = new jsPDF("landscape", "mm", "a4");

        const pageWidth = pdf.internal.pageSize.getWidth();
        const pageHeight = pdf.internal.pageSize.getHeight();

        const imgWidth = pageWidth;
        const imgHeight = (canvas.height * pageWidth) / canvas.width;

        pdf.addImage(imgData, "PNG", 0, 0, imgWidth, imgHeight);
        pdf.save("chart.pdf");
      } catch (error) {
        console.error("PDF oluşturulurken hata:", error);
      }
    }

  },
};
</script>
<style>
.fligran {
  display: flex;
  width: 100%;
  height: 100%;
  position: absolute;
  background-color: transparent;
  z-index: 999;
  justify-content: center;
  align-items: center;
  opacity: 0.1;
  transform: rotate(-45deg);
  user-select: none;
  pointer-events: none;
}

.listTable tr td:not([rowspan]):first-child {
  padding: 3px 50px 3px 10px;
}

.listTable tr td:not([rowspan]):not(:first-child) {
  padding: 3px 20px 3px 10px;
}

.listTable {
  border-collapse: collapse;
  font-family: Arial, sans-serif;
  font-size: 14px;
}

/* .listTable tr:nth-child(even) td {
  background-color: #fbebbf;
} */

/* 1-5 arasındaki satırlar */
.listTable tr:nth-child(-n+5) td {
  background-color: rgb(245, 245, 245) !important;

}

/* 6-9 arasındaki satırlar */
.listTable tr:nth-child(n+6):nth-child(-n+9) td {
  background-color: rgb(245, 245, 245) !important;

}

/* 10-12 arasındaki satırlar */
.listTable tr:nth-child(n+10):nth-child(-n+12) td {

  background-color: rgb(245, 245, 245) !important;

}

.listTable tr:nth-child(-n+1) td {
  color: rgb(38, 38, 104) !important;
  font-weight: 600;
}

/* 6-9 arasındaki satırlar */
.listTable tr:nth-child(n+2):nth-child(-n+5) td {
  color: rgb(37, 37, 37) !important;
}

.listTable tr:nth-child(n+6):nth-child(-n+7) td {
  color: rgb(38, 38, 104) !important;
  font-weight: 600;
}

.listTable tr:nth-child(n+8):nth-child(-n+9) td {
  color: rgb(37, 37, 37) !important;
}

/* 10-12 arasındaki satırlar */
.listTable tr:nth-child(n+10):nth-child(-n+12) td {
  color: rgb(38, 38, 104) !important;
  font-weight: 600;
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
  background: #f2ffdc !important;
  color: #696866 !important;
}

.planned2 td {
  color: white;
  background-color: #97ae6c !important;
}

.rightScreen {
  font-size: 15px;
  padding: 0px 10px;
  box-shadow: 0px 3px 11px 2px #5d9fb4;
  color: white;
  margin-bottom: 22px;
  background-color: #216e84;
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

table tr td {
  border: 1px solid white !important;
}
</style>
