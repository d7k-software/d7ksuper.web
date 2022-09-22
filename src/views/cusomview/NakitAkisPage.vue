<template>
  <div>
    <div class="vx-row">
      <div class="vx-col w-full lg:w-5/12">
        <div class="vx-row">
          <div class="vx-col w-full lg:w-3/12" style="text-align: center"></div>
          <div class="vx-col w-full lg:w-3/12" style="text-align: center">
            <h4>TL</h4>
          </div>
          <div class="vx-col w-full lg:w-3/12" style="text-align: center">
            <h4>EURO</h4>
          </div>
          <div class="vx-col w-full lg:w-3/12" style="text-align: center">
            <h4>DOLAR</h4>
          </div>
        </div>
        <vs-divider />
        <div class="vx-row">
          <div class="vx-col w-full lg:w-3/12">
            <h4>KASA</h4>
          </div>
          <div class="vx-col w-full lg:w-3/12" style="text-align: center">
            <h4>3.540.952,00 ₺</h4>
          </div>
          <div class="vx-col w-full lg:w-3/12" style="text-align: center">
            <h4>2.540.952,00 €</h4>
          </div>
          <div class="vx-col w-full lg:w-3/12" style="text-align: center">
            <h4>1.540.952,00 $</h4>
          </div>
        </div>
      </div>
      <div class="vx-col w-full lg:w-2/12">
        <div class="vr"></div>
      </div>
      <div class="vx-col w-full lg:w-5/12">
        <div class="vx-row">
          <div class="vx-col w-full lg:w-3/12" style="text-align: center"></div>
          <div class="vx-col w-full lg:w-3/12" style="text-align: center">
            <h4>TL</h4>
          </div>
          <div class="vx-col w-full lg:w-3/12" style="text-align: center">
            <h4>EURO</h4>
          </div>
          <div class="vx-col w-full lg:w-3/12" style="text-align: center">
            <h4>DOLAR</h4>
          </div>
        </div>
        <vs-divider />
        <div class="vx-row">
          <div class="vx-col w-full lg:w-3/12">
            <h4>BANKA</h4>
          </div>
          <div class="vx-col w-full lg:w-3/12" style="text-align: center">
            <h4>3.540.952,00 ₺</h4>
          </div>
          <div class="vx-col w-full lg:w-3/12" style="text-align: center">
            <h4>2.540.952,00 €</h4>
          </div>
          <div class="vx-col w-full lg:w-3/12" style="text-align: center">
            <h4>1.540.952,00 $</h4>
          </div>
        </div>
      </div>
    </div>
    <br />
    <vs-divider />
    <div class="vx-row">
      <div class="vx-col w-full">
        <div class="btn-group">
          <vs-button type="border">ÖNÜMÜZDEKİ 3 AY</vs-button>
          <vs-button type="border">ÖNÜMÜZDEKİ 12 AY</vs-button>
        </div>
      </div>
    </div>
    <div class="vx-row">
      <div class="vx-col w-full">
        <highcharts :options="chartOptions" ref="lineCharts"></highcharts>
      </div>
    </div>
  </div>
</template>
<script>
import { Chart } from "highcharts-vue";

export default {
  components: {
    highcharts: Chart,
  },
  data() {
    return {
      chartOptions: {
        legend: {
          layout: "vertical",
          align: "right",
          verticalAlign: "middle",
          borderWidth: 1,
        },
        yAxis: {
          title: {
            text: "Temperature (°C)",
          },
          plotLines: [
            {
              value: 0,
              width: 1,
              color: "#808080",
            },
          ],
        },
        xAxis: {
          categories: [
            "Jan",
            "Feb",
            "Mar",
            "Apr",
            "May",
            "Jun",
            "Jul",
            "Aug",
            "Sep",
            "Oct",
            "Nov",
            "Dec",
          ],
        },
        title: {
          text: "Test",
          x: -20, //center
        },

        series: [
          {
            name: "Tokyo",
            data: [
              7.0, 6.9, 9.5, 14.5, 18.2, 21.5, 25.2, 26.5, 23.3, 18.3, 13.9,
              9.6,
            ],
          },
          {
            name: "New York",
            data: [
              -0.2, 0.8, 5.7, 11.3, 17.0, 22.0, 24.8, 24.1, 20.1, 14.1, 8.6,
              2.5,
            ],
          },
          {
            name: "Berlin",
            data: [
              -0.9, 0.6, 3.5, 8.4, 13.5, 17.0, 18.6, 17.9, 14.3, 9.0, 3.9, 1.0,
            ],
          },
          {
            name: "London",
            data: [
              3.9, 4.2, 5.7, 8.5, 11.9, 15.2, 17.0, 16.6, 14.2, 10.3, 6.6, 4.8,
            ],
          },
        ],
      },
    };
  },

  methods: {},
};
</script>


<style >
.vr {
  border-left: 3px solid #575757;
  height: 90px;
  position: absolute;
  left: 50%;
}
</style>