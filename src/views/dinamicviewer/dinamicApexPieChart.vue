<template>
  <div id="extra-component-chartist-demo">
    <div class="vx-row">
      <div class="vx-col md:w-2/2 w-full mb-base">
        <vx-card>
          <vue-apex-charts
            type="pie"
            height="450"
            :options="pieChart.chartOptions"
            :series="pieChart.series"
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
      columns: [],
      themeColors: ["#7367F0", "#28C76F", "#EA5455", "#FF9F43", "#1E1E1E"],
      pieChart: {
        series: [],
        chartOptions: {
          labels: [],
          colors: this.themeColors,
          responsive: [
            {
              breakpoint: 480,
              options: {
                chart: {
                  width: 200,
                  defaultLocale: "tr"
                },
                legend: {
                  position: "bottom"
                }
              }
            }
          ]
        }
      }
    };
  },
  async created() {
    this.$vs.loading();
    var response = await this.$http.get(this.url);

    var data = JSON.parse(response.data.data.dataJson);

    data.forEach(item => {
      this.pieChart.chartOptions.labels.push(item.ValLabel);
      this.pieChart.series.push(item.ValData);
    });

    this.$vs.loading.close();
  },
  components: {
    VueApexCharts
  }
};
</script>
