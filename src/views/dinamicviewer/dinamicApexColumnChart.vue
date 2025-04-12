<template>
  <div id="extra-component-chartist-demo">
    <div class="vx-row">
      <div class="vx-col md:w-2/2 w-full mb-base">
        <vx-card>
          <vue-apex-charts type="bar" height="450" :options="columnChart.chartOptions" :series="columnChart.series" />
        </vx-card>
      </div>
    </div>
  </div>
</template>

<script>
import VueApexCharts from "vue-apexcharts";

export default {
  props: ["url"],
  data() {
    return {
      columnChart: {
        series: [],
        chartOptions: {
          colors: [
  "#7367F0", "#28C76F", "#EA5455", "#FF9F43", "#00CFE8",
  "#FF66B3", "#A9DFBF", "#F7DC6F", "#D2B4DE", "#5DADE2"
],

          plotOptions: {
            bar: {
              horizontal: false,
              endingShape: "rounded",
              columnWidth: "55%"
            }
          },
          dataLabels: {
            enabled: true, // Bu satır!
            style: {
              fontSize: '12px',
              fontWeight: 'bold',
              colors: ['#000'] // Bar üstü yazı rengi
            },
            formatter: function (val) {
              return val ? val : ''; 
            }
          },
          stroke: {
            show: true,
            width: 2,
            colors: ["transparent"]
          },
          xaxis: {
            categories: []
          },
          yaxis: {
            title: {
              text: "(Analiz Değeri)"
            }
          },
          fill: {
            opacity: 1
          },
          tooltip: {
            y: {
              formatter(val) {
                return val;
              }
            }
          }
        }
      }
    };
  },
  async created() {
    this.$vs.loading();

    this.$http.get(this.url).then(response => {
      const data = JSON.parse(response.data.data.dataJson);

      data.forEach(item => {
        // 1) Önce x eksenindeki 'categories' dizisinde bu MonText var mı, yok mu kontrol et
        let catIndex = this.columnChart.chartOptions.xaxis.categories.indexOf(item.MonText);

        // Eğer yoksa yeni bir kategori ekle
        if (catIndex === -1) {
          this.columnChart.chartOptions.xaxis.categories.push(item.MonText);
          // Yeni kategori eklenince, VAR OLAN tüm serilere (kanallara) bir tane null push et ki indeksler kaymasın
          this.columnChart.series.forEach(s => s.data.push(null));
          // catIndex artık son eklenen kategorinin indeksi
          catIndex = this.columnChart.chartOptions.xaxis.categories.length - 1;
        }

        // 2) Kanalı (Channel) bulalım
        let checkSeriesName = this.columnChart.series.find(s => s.name === item.Channel);

        if (!checkSeriesName) {
          // Henüz bu kanala ait bir seri yoksa, yeni bir dizi oluşturup,
          // mevcut categories uzunluğu kadar null dolduralım
          let newChannelData = new Array(this.columnChart.chartOptions.xaxis.categories.length).fill(null);
          // Şimdi ilgili kategorinin indeksine ValData'yı yazalım
          newChannelData[catIndex] = item.ValData;

          this.columnChart.series.push({
            name: item.Channel,
            data: newChannelData
          });
        } else {
          // Kanal zaten varsa, sadece ilgili indeksindeki veriyi atayalım
          checkSeriesName.data[catIndex] = item.ValData;
        }
      });

      // Tüm veri push etme işi bittikten sonra loading’i kapatalım
      this.$vs.loading.close();
    });
  },
  components: {
    VueApexCharts
  }
};
</script>
