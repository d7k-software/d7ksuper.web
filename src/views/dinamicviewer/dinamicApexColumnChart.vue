<template>
  <div id="extra-component-chartist-demo">
    <div class="vx-row">
      <div class="vx-col md:w-2/2 w-full mb-base">
        <vx-card>
          <vue-apex-charts
            type="bar"
            height="450"
            :options="columnChart.chartOptions"
            :series="columnChart.series"
          ></vue-apex-charts>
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
          colors: ["#7367F0", "#28C76F", "#EA5455", "#FF9F43", "#1E1E1E"],
          plotOptions: {
            bar: {
              horizontal: false,
              endingShape: "rounded",
              columnWidth: "55%"
            }
          },
          dataLabels: {
            enabled: false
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
              text: "₺ (Satış Bedeli)"
            }
          },
          fill: {
            opacity: 1
          },
          tooltip: {
            y: {
              formatter(val) {
                return `${val} ₺ Satış`;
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
      var data = JSON.parse(response.data.data.dataJson);

      data.forEach(item => {
        var checkSeriesName = this.columnChart.series.filter(
          s => s.name === item.Channel
        )[0];
        if (checkSeriesName === null || checkSeriesName === undefined) {
          var seriesData = {
            name: item.Channel,
            data: []
          };
          seriesData.data.push(item.ValData);
          this.columnChart.series.push(seriesData);
        } else {
          checkSeriesName.data.push(item.ValData);
        }
        var res = this.columnChart.chartOptions.xaxis.categories.filter(
          s => s == item.MonText
        )[0];
        if (res === null || res === undefined) {
          this.columnChart.chartOptions.xaxis.categories.push(item.MonText);
        }
      });
      console.log(this.columnChart.chartOptions.xaxis.categories);
      this.$vs.loading.close();
    });
  },
  components: {
    VueApexCharts
  }
};
</script>
