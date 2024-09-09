<template>
  <div>
    <div class="flex w-full justify-center mb-8">
      <h2 class="text-primary">
        {{
          getType == "section"
            ? "Bölümler"
            : getType == "stand"
            ? "Tezgahlar"
            : getType == "plc"
            ? "PLC Listesi"
            : ""
        }}
      </h2>
      <div
        style="
          border-radius: 20px;
          color: white;
          position: absolute;
          left: 0px;
          background-color: #000000;
          user-select: none;
        "
        class="flex justify-center cursor-pointer"
        v-if="getSection && getStand.length > 1"
        @click="getBack"
      >
        <feather-icon
          icon="SkipBackIcon"
          class="p-3 inline-flex rounded-full align-self-end text-success"
        ></feather-icon>
        <div class="flex items-center py-2 px-4">
          {{
            getType == "section"
              ? "Bölümler"
              : getType == "stand"
              ? "Bölümler"
              : getType == "plc"
              ? "Tezgahlar"
              : ""
          }}
        </div>
      </div>
    </div>
    <TransitionGroup name="list">
      <!-- Bölümler -->
      <div
        class="vx-row justify-center"
        v-if="getSection && getStand.length < 1 && getType !== 'plc'"
        :key="'section'"
      >
        <div
          class="vx-col w-full sm:w-1/2 md:w-1/2 lg:w-1/4 xl:w-1/4 mb-base"
          v-for="(section, index) in getSection"
          :key="index"
          @click="selectSection(section)"
        >
          <!-- <statistics-card-line
          class="cursor-pointer onCard"
          :icon="getIcon(section).icon"
          :statistic="generateRandomValue() | k_formatter"
          :statisticTitle="section"
          :chartData="generateIncreasingArray()"
          :color="getIcon(section).color"
          type="area"
        /> -->
          <div
            class="items-center justify-center text-center px-2 py-8 onCard cursor-pointer text-primary"
            :style="{
              boxShadow: '0px 0px 5px 1px #88888887',
              borderRadius: '10px',
              transition: 'all ease 0.3s',
              fontWeight: 'bolder',
              position: 'relative',
            }"
          >
            <div
              :style="{
                display: 'flex',
                position: 'absolute',
                top: '5px',
                right: '5px',
                backgroundColor: isOnline(section) ? '#0aff0a8f' : '#ffbaba9e',
                borderRadius: '20px',
                padding: '3px 15px',
                alignItems: 'center',
                columnGap: '9px',
              }"
            >
              <span
                :style="{
                  color: isOnline(section)
                    ? '#18a818 !important'
                    : 'red !important',
                }"
                v-if="!isOnline(section)"
              >
                Sinyal Yok
              </span>
              <feather-icon
                :icon="isOnline(section) ? 'WifiIcon' : 'WifiOffIcon'"
                :style="{
                  width: '15px',
                  height: '15px',
                  color: isOnline(section) ? 'rgb(18 84 18)' : 'red',
                }"
              />
            </div>
            {{ section.BOLUM }}
          </div>
        </div>
      </div>
      <!-- Bölümler -->

      <!-- Tezgahlar -->
      <div
        class="vx-row justify-center"
        v-if="getStand.length > 0 && getType !== 'plc'"
        :key="'stand'"
      >
        <div
          class="vx-col w-full sm:w-1/2 md:w-1/2 lg:w-1/4 xl:w-1/4 mb-base"
          v-for="(stand, index) in getStand"
          :key="index"
          @click="selectStand(stand)"
        >
          <statistics-card-line
            class="cursor-pointer onCard"
            :statistic="generateRandomValue() | k_formatter"
            :statisticTitle="stand.TEZGAH_AD"
            :chartData="generateIncreasingArray()"
            type="area"
            :color="'primary'"
          />
        </div>
      </div>
      <!-- Tezgahlar -->

      <!-- Tezgah Detayları -->

      <div class="flex w-full flex-col" v-if="getType == 'plc'" :key="'plc'">
        <vx-input-group class="mb-base">
          <template slot="prepend">
            <div class="prepend-text bg-primary">
              <span style="min-width: 150px">Tezgah</span>
            </div>
          </template>

          <vs-input v-model="siteUsername" />
        </vx-input-group>
        <vx-input-group class="mb-base">
          <template slot="prepend">
            <div class="prepend-text bg-primary">
              <span style="min-width: 150px">Operasyon</span>
            </div>
          </template>

          <vs-input v-model="siteUsername" />
        </vx-input-group>
        <vx-input-group class="mb-base">
          <template slot="prepend">
            <div class="prepend-text bg-primary">
              <span style="min-width: 150px">Operatör</span>
            </div>
          </template>

          <vs-input v-model="siteUsername" />
        </vx-input-group>
        <vx-input-group class="mb-base">
          <template slot="prepend">
            <div class="prepend-text bg-primary">
              <span style="min-width: 150px">Mps</span>
            </div>
          </template>

          <vs-input v-model="siteUsername" />
        </vx-input-group>
        <vx-input-group class="mb-base">
          <template slot="prepend">
            <div class="prepend-text bg-primary">
              <span style="min-width: 150px">Kod</span>
            </div>
          </template>

          <vs-input v-model="siteUsername" />
        </vx-input-group>

        <vue-apex-charts
          type="line"
          height="350"
          :options="mixedChart.chartOptions"
          :series="mixedChart.series"
        ></vue-apex-charts>
      </div>
      <!-- Tezgah Detayları -->
    </TransitionGroup>
  </div>
</template>
<script>
import VuePerfectScrollbar from "vue-perfect-scrollbar";
import VueApexCharts from "vue-apexcharts";
import StatisticsCardLine from "@/components/statistics-cards/StatisticsCardLine.vue";
import ChangeTimeDurationDropdown from "@/components/ChangeTimeDurationDropdown.vue";
import { mapGetters } from "vuex";
import apexChatData from "../dinamicviewer/apexChartData";
export default {
  components: {
    VueApexCharts,
    StatisticsCardLine,
    VuePerfectScrollbar,
    ChangeTimeDurationDropdown,
  },
  filters: {
    k_formatter(value) {
      console.log(value);
      if (!value) return "";
      return Math.abs(value) > 999
        ? Math.sign(value) * (Math.abs(value) / 1000).toFixed(1) + "k"
        : value;
    },
  },
  data() {
    return {
      apexChatData,
      themeColors: ["#7367F0", "#28C76F", "#EA5455", "#FF9F43", "#1E1E1E"],
      mixedChart: {
        series: [
          {
            name: "TEAM A",
            type: "column",
            data: [23, 11, 22, 27, 13, 22, 37, 21, 44, 22, 30],
          },
          {
            name: "TEAM B",
            type: "area",
            data: [44, 55, 41, 67, 22, 43, 21, 41, 56, 27, 43],
          },
          {
            name: "TEAM C",
            type: "line",
            data: [30, 25, 36, 30, 45, 35, 64, 52, 59, 36, 39],
          },
        ],
        chartOptions: {
          colors: this.themeColors,
          chart: {
            stacked: false,
          },
          stroke: {
            width: [0, 2, 5],
            curve: "smooth",
          },
          plotOptions: {
            bar: {
              columnWidth: "50%",
            },
          },

          fill: {
            opacity: [0.85, 0.25, 1],
            gradient: {
              inverseColors: false,
              shade: "light",
              type: "vertical",
              opacityFrom: 0.85,
              opacityTo: 0.55,
              stops: [0, 100, 100, 100],
            },
          },
          labels: [
            "01/01/2003",
            "02/01/2003",
            "03/01/2003",
            "04/01/2003",
            "05/01/2003",
            "06/01/2003",
            "07/01/2003",
            "08/01/2003",
            "09/01/2003",
            "10/01/2003",
            "11/01/2003",
          ],
          markers: {
            size: 0,
          },
          xaxis: {
            type: "datetime",
          },
          yaxis: {
            title: {
              text: "Points",
            },
            min: 0,
          },
          tooltip: {
            shared: true,
            intersect: false,
            y: {
              formatter(y) {
                if (typeof y !== "undefined") {
                  return `${y.toFixed(0)} points`;
                }
                return y;
              },
            },
          },
        },
      },
      subscribersGained: {
        series: [
          {
            name: "Tezgah",
            data: [28, 40, 36, 52, 38, 60, 55],
          },
        ],
        analyticsData: {
          subscribers: 92600,
        },
      },
    };
  },
  async mounted() {
    await this.$store.dispatch("signalRStore/startPlcHub");
    await this.$store.dispatch("scadaBildirimStore/fetchScada");
    this.$store.dispatch("signalRStore/fetchPlcData");
    this.$store.dispatch("scadaBildirimStore/fetchJobOrders");
  },
  computed: {
    isOnline() {
      return (section) => {
        if (
          this.connectedStatus.find((name) => name.PLC_KOD == section.PLC_KOD)
        ) {
          return true;
        } else {
          return false;
        }
      };
    },
    ...mapGetters("scadaBildirimStore", ["getSection", "getStand", "getType"]),
    ...mapGetters("scadaBildirimStore", {
      connectedStatus: "getSectionConnectStatus",
    }),
  },
  methods: {
    generateIncreasingArray(length = 6) {
      const minValue = 1;
      const maxValue = 100;
      const array = [];

      for (let i = 0; i < length; i++) {
        const randomValue =
          Math.floor(Math.random() * (maxValue - minValue + 1)) + minValue;
        array.push(randomValue);
      }

      console.log(array);
      const series = [
        {
          name: "Tezgah",
          data: array,
        },
      ];
      return series;
    },
    generateRandomValue() {
      return Math.floor(Math.random() * (100000 - 0 + 1)) + 0;
    },
    getBack() {
      this.$store.commit("scadaBildirimStore/getBack");
    },
    getIcon(section) {
      switch (section) {
        case "OYUNCAK":
          return {
            icon: "DribbbleIcon",
            color: "success",
          };
        case "COSBY FUN":
          return {
            icon: "DiscIcon",
            color: "danger",
          };
        case "PAKETLEME":
          return {
            icon: "ShoppingBagIcon",
            color: "warning",
          };
        default:
          return "";
      }
    },
    selectSection(selected) {
      console.log(selected);
      this.$store.commit("scadaBildirimStore/setStand", selected);
    },
    selectStand(selected) {
      console.log(selected.TEZGAH_KOD);

      this.$store.commit("scadaBildirimStore/setPlc", selected);
      this.$store.dispatch(
        "scadaBildirimStore/fetchJobOrders",
        selected.TEZGAH_KOD
      );
    },
  },
};
</script>
<style>
.list-enter-active,
.list-leave-active {
  transition: all 0.5s ease;
}
.list-enter-from,
.list-leave-to {
  opacity: 0;
  transform: translateX(30px);
}
.onCard:hover {
  box-shadow: 0px -1px 4px 5px lightblue !important;
}
</style>
