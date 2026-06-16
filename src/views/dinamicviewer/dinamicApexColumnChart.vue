<template>
  <div id="extra-component-chartist-demo">
    <div class="vx-row">
      <div class="vx-col md:w-2/2 w-full mb-0">
        <vx-card>
          <div ref="contentWrapper" class="dinamic-chart-wrapper">
            <div
              ref="listeleButtonHost"
              class="dinamic-chart-listele-host dinamic-chart-listele-host--hidden"
            >
              <DxButton
                text="Listele"
                hint="Listele"
                icon="bulletlist"
                styling-mode="contained"
                type="normal"
                width="auto"
                :element-attr="{ class: 'dinamic-chart-listele-button' }"
                @click="listele()"
              />
            </div>
            <vue-apex-charts
              type="bar"
              :height="chartHeight"
              :options="columnChart.chartOptions"
              :series="columnChart.series"
              @mounted="onChartRendered"
              @updated="onChartRendered"
            />
          </div>
        </vx-card>
      </div>
    </div>
  </div>
</template>

<script>
import VueApexCharts from "vue-apexcharts";
import DxButton from "devextreme-vue/button";
import {
  applyChartToolbar,
  placeListeleButton,
} from "./dinamicChartListeleToolbar";
import {
  setupContentAreaHeight,
  teardownContentAreaHeight,
  updateContentHeight,
} from "./dinamicContentHeight";

export default {
  props: ["url"],
  components: {
    VueApexCharts,
    DxButton,
  },
  data() {
    return {
      columnChart: {
        series: [],
        chartOptions: {
          colors: [
            "#7367F0",
            "#28C76F",
            "#EA5455",
            "#FF9F43",
            "#00CFE8",
            "#FF66B3",
            "#A9DFBF",
            "#F7DC6F",
            "#D2B4DE",
            "#5DADE2",
          ],
          plotOptions: {
            bar: {
              horizontal: false,
              endingShape: "rounded",
              columnWidth: "55%",
            },
          },
          dataLabels: {
            enabled: true,
            style: {
              fontSize: "12px",
              fontWeight: "bold",
              colors: ["#000"],
            },
            formatter(val) {
              return val ? val : "";
            },
          },
          stroke: {
            show: true,
            width: 2,
            colors: ["transparent"],
          },
          xaxis: {
            categories: [],
          },
          yaxis: {
            title: {
              text: "(Analiz Değeri)",
            },
          },
          fill: {
            opacity: 1,
          },
          tooltip: {
            y: {
              formatter(val) {
                return val;
              },
            },
          },
        },
      },
      chartHeight: 400,
    };
  },
  created() {
    applyChartToolbar(this.columnChart.chartOptions);
  },
  mounted() {
    setupContentAreaHeight(this, "contentWrapper", "chartHeight");
    this.$nextTick(() => placeListeleButton(this));
  },
  beforeDestroy() {
    teardownContentAreaHeight(this);
  },
  updated() {
    this.$nextTick(() => placeListeleButton(this));
  },
  methods: {
    updateChartHeight() {
      updateContentHeight(this, "contentWrapper", "chartHeight");
    },
    onChartRendered() {
      this.$nextTick(() => {
        placeListeleButton(this);
        this.updateChartHeight();
      });
    },
    resetChart() {
      this.columnChart.series = [];
      this.columnChart.chartOptions.xaxis.categories = [];
    },
    async listele() {
      this.$vs.loading();
      try {
        const response = await this.$http.get(this.url);
        const data = JSON.parse(response.data.data.dataJson);

        this.resetChart();
        data.forEach((item) => {
          let catIndex = this.columnChart.chartOptions.xaxis.categories.indexOf(
            item.MonText
          );

          if (catIndex === -1) {
            this.columnChart.chartOptions.xaxis.categories.push(item.MonText);
            this.columnChart.series.forEach((s) => s.data.push(null));
            catIndex =
              this.columnChart.chartOptions.xaxis.categories.length - 1;
          }

          let checkSeriesName = this.columnChart.series.find(
            (s) => s.name === item.Channel
          );

          if (!checkSeriesName) {
            const newChannelData = new Array(
              this.columnChart.chartOptions.xaxis.categories.length
            ).fill(null);
            newChannelData[catIndex] = item.ValData;

            this.columnChart.series.push({
              name: item.Channel,
              data: newChannelData,
            });
          } else {
            checkSeriesName.data[catIndex] = item.ValData;
          }
        });
      } finally {
        this.$vs.loading.close();
        this.$nextTick(() => {
          placeListeleButton(this);
          this.updateChartHeight();
        });
      }
    },
  },
};
</script>

<style>
.dinamic-chart-wrapper {
  position: relative;
}
.dinamic-chart-listele-host--hidden {
  display: none;
}
.dinamic-chart-listele-host--fallback {
  position: absolute;
  top: 12px;
  right: 12px;
  z-index: 10;
}
.dinamic-chart-listele-host--inline {
  display: inline-block;
  margin-right: 4px;
  vertical-align: top;
}
.dinamic-chart-listele-button.dx-button-mode-contained {
  background-color: rgba(var(--vs-primary), 1) !important;
  border-color: rgba(var(--vs-primary), 1) !important;
}
.dinamic-chart-listele-button.dx-button-mode-contained .dx-button-text,
.dinamic-chart-listele-button.dx-button-mode-contained .dx-icon {
  color: #fff !important;
}
.dinamic-chart-listele-button.dx-button-mode-contained.dx-state-hover {
  background-color: rgba(var(--vs-primary), 0.85) !important;
  border-color: rgba(var(--vs-primary), 0.85) !important;
}
.apexcharts-toolbar .dinamic-chart-listele-host--inline .dx-button {
  height: 30px;
  min-height: 30px;
}
.apexcharts-toolbar .dinamic-chart-listele-host--inline .dx-button-content {
  padding: 5px 8px !important;
}
</style>
