<template>
  <div class="calisma-saati-raporu">
    <div class="csr-header">
      <div class="csr-header-left">
        <h2 class="csr-title">Çalışma Saati Raporu</h2>
        <p class="csr-subtitle">
          Her gün için hedef + personel bazlı mesai içi / mesai dışı / çevrimdışı
          çalışma dağılımı
        </p>
      </div>
      <div class="csr-actions">
        <select
          v-model="selectedPersonel"
          class="csr-select csr-personel-select"
          :disabled="loading || personelOptions.length === 0"
        >
          <option
            v-for="item in personelOptions"
            :key="item.value"
            :value="item.value"
          >
            {{ item.text }}
          </option>
        </select>

        <select
          v-model="selectedDateRange"
          class="csr-select"
          :disabled="loading"
        >
          <option
            v-for="item in dateRangeOptions"
            :key="item.value"
            :value="item.value"
          >
            {{ item.text }}
          </option>
        </select>

        <button
          class="csr-btn"
          type="button"
          :disabled="loading"
          @click="listele"
        >
          <feather-icon icon="RefreshCwIcon" :svgClasses="['w-4', 'h-4']" />
          <span>{{ loading ? "Yükleniyor..." : "Listele" }}</span>
        </button>
      </div>
    </div>

    <div class="csr-stats" v-if="personSummaries.length">
      <div
        v-for="item in personSummaries"
        :key="item.name"
        class="csr-stat-card"
      >
        <div class="csr-stat-name">{{ item.name }}</div>
        <div class="csr-stat-value">{{ formatHour(item.total) }}s</div>
        <div class="csr-stat-meta">
          Ort. {{ formatHour(item.avg) }}s · Eksik {{ formatHour(item.missing) }}s · {{ item.dayCount }} gün
        </div>
      </div>
    </div>

    <div class="csr-chart-card">
      <div class="csr-chart-header">
        <div>
          <h3 class="csr-chart-title">Günlük Çalışma Saatleri</h3>
          <p class="csr-chart-desc">
            Her gün önce <strong>Günlük Hedef</strong>, ardından personel
            çubukları (stacked)
          </p>
        </div>
        <div class="csr-legend-note" v-if="lastLoadedText">
          {{ lastLoadedText }}
        </div>
      </div>

      <div v-if="!hasData && !loading" class="csr-empty">
        Verileri görmek için <strong>Listele</strong> butonuna tıklayın.
      </div>

      <div
        v-else
        ref="dailyWorkChartScroll"
        class="daily-work-chart-scroll"
      >
        <vue-apex-charts
          :key="chartRenderKey"
          type="bar"
          height="420"
          :width="dailyWorkChartWidth"
          :options="dailyWorkChartOptions"
          :series="dailyWorkSeries"
        />
      </div>
    </div>
  </div>
</template>

<script>
import VueApexCharts from "vue-apexcharts";
import moment from "moment";

moment.locale("tr");

const QUERY_KEY = "CalismaSaatiBarChar";

const DAILY_WORK_CHART_COLORS = [
  "#D97706", // Günlük Hedef
  "#15803D", // Mesai İçi Çalışma
  "#2563EB", // Mesai Dışı
  "#64748B", // Eksik Çalışma Girişi
  "#DC2626", // Çevrim Dışı
];

function toNumber(value) {
  const numberValue = Number(value);
  return Number.isFinite(numberValue) ? numberValue : 0;
}

function resolveDailyWorkChartColors(rows) {
  const first = (Array.isArray(rows) && rows[0]) || {};
  return [
    first.Renk_GunlukHedef || DAILY_WORK_CHART_COLORS[0],
    first.Renk_MesaiIci || DAILY_WORK_CHART_COLORS[1],
    first.Renk_MesaiDisi || DAILY_WORK_CHART_COLORS[2],
    first.Renk_EksikCalismaGirisi || DAILY_WORK_CHART_COLORS[3],
    first.Renk_CevrimDisi || DAILY_WORK_CHART_COLORS[4],
  ];
}

function buildDailyWorkChartData(rows) {
  const safeRows = Array.isArray(rows) ? rows : [];

  const dates = [...new Set(safeRows.map((x) => x.MonVal))]
    .filter(Boolean)
    .sort();

  const personels = [...new Set(safeRows.map((x) => x.Personel))]
    .filter(Boolean)
    .sort((a, b) => String(a).localeCompare(String(b), "tr"));

  const categories = [];
  const meta = [];
  const xAxisGroups = [];
  const separatorIndexes = [];

  const gunlukHedefData = [];
  const mesaiIciData = [];
  const mesaiDisiData = [];
  const eksikCalismaGirisiData = [];
  const cevrimDisiData = [];

  dates.forEach((dateKey, dateIndex) => {
    const dayRows = safeRows.filter((x) => x.MonVal === dateKey);
    const firstRow = dayRows[0] || {};
    const dateText = firstRow.MonText || dateKey;

    const blockStartIndex = categories.length;

    const hedefValue =
      dayRows.length > 0 ? toNumber(dayRows[0].GunlukHedef) : 8;

    // 1) Günlük hedef barı
    categories.push("Hedef");
    meta.push({
      type: "target",
      dateKey,
      dateText,
      personel: "Günlük Hedef",
      blockStartIndex,
    });

    gunlukHedefData.push(hedefValue);
    mesaiIciData.push(0);
    mesaiDisiData.push(0);
    eksikCalismaGirisiData.push(0);
    cevrimDisiData.push(0);

    // 2) Personel barları
    personels.forEach((personel) => {
      const row = dayRows.find((x) => x.Personel === personel);

      categories.push(personel);
      meta.push({
        type: "personel",
        dateKey,
        dateText,
        personel,
        blockStartIndex,
        discordVerisiVar: row ? Number(row.DiscordVerisiVar) === 1 : false,
        discordDurumu: row ? row.DiscordDurumu : "Yok",
      });

      gunlukHedefData.push(0);
      mesaiIciData.push(row ? toNumber(row.MesaiIciCalisma) : 0);
      mesaiDisiData.push(row ? toNumber(row.MesaiDisiCalisma) : 0);
      eksikCalismaGirisiData.push(
        row ? toNumber(row.EksikCalismaGirisi) : 0
      );
      cevrimDisiData.push(row ? toNumber(row.CevrimDisi) : 0);
    });

    const blockColumnCount = categories.length - blockStartIndex;

    xAxisGroups.push({
      title: dateText,
      cols: blockColumnCount,
    });

    // İlk blok hariç her yeni günün başına ayırıcı çizgi
    if (dateIndex > 0) {
      separatorIndexes.push(blockStartIndex);
    }
  });

  return {
    categories,
    meta,
    xAxisGroups,
    separatorIndexes,
    series: [
      {
        name: "Günlük Hedef",
        data: gunlukHedefData,
      },
      {
        name: "Mesai İçi Çalışma",
        data: mesaiIciData,
      },
      {
        name: "Mesai Dışı",
        data: mesaiDisiData,
      },
      {
        name: "Eksik Çalışma Girişi",
        data: eksikCalismaGirisiData,
      },
      {
        name: "Çevrim Dışı",
        data: cevrimDisiData,
      },
    ],
  };
}

function buildDailyWorkChartOptions(chartData, colors, onScrollRight) {
  const chartColors = colors || DAILY_WORK_CHART_COLORS;
  const separators = (chartData.separatorIndexes || []).map((index) => {
    const categoryName = chartData.categories[index];

    return {
      x: categoryName,
      borderColor: "#ef4444",
      strokeDashArray: 0,
      opacity: 0.45,
      offsetX: -18,
      label: {
        text: "",
      },
    };
  });

  return {
    chart: {
      type: "bar",
      stacked: true,
      toolbar: {
        show: true,
      },
      zoom: {
        enabled: true,
      },
      fontFamily: "inherit",
      events: {
        legendClick() {
          if (typeof onScrollRight === "function") {
            setTimeout(() => {
              onScrollRight();
            }, 300);
          }
        },
      },
    },

    colors: chartColors,

    plotOptions: {
      bar: {
        horizontal: false,
        columnWidth: "58%",
        borderRadius: 2,
      },
    },

    dataLabels: {
      enabled: false,
    },

    stroke: {
      show: true,
      width: 1,
      colors: ["#fff"],
    },

    annotations: {
      xaxis: separators,
    },

    xaxis: {
      categories: chartData.categories,

      labels: {
        rotate: -45,
        hideOverlappingLabels: false,
        trim: false,
        style: {
          fontSize: "11px",
          colors: "#6b7280",
        },
      },

      group: {
        style: {
          fontSize: "12px",
          fontWeight: 700,
          colors: ["#374151"],
        },
        groups: chartData.xAxisGroups || [],
      },
    },

    yaxis: {
      title: {
        text: "Saat",
        style: {
          color: "#6b7280",
          fontSize: "12px",
        },
      },
      min: 0,
      max: 10,
      decimalsInFloat: 2,
      labels: {
        style: {
          colors: "#6b7280",
        },
      },
    },

    legend: {
      show: true,
      position: "bottom",
      horizontalAlign: "center",
      fontSize: "12px",
    },

    tooltip: {
      shared: false,
      intersect: true,
      custom({ series, seriesIndex, dataPointIndex, w }) {
        const meta = chartData.meta[dataPointIndex];
        if (!meta) return "";

        const value = Number(series[seriesIndex][dataPointIndex] || 0);

        const mesaiIci = Number(
          (w.config.series[1] && w.config.series[1].data[dataPointIndex]) || 0
        );

        const mesaiDisi = Number(
          (w.config.series[2] && w.config.series[2].data[dataPointIndex]) || 0
        );

        const eksikCalismaGirisi = Number(
          (w.config.series[3] && w.config.series[3].data[dataPointIndex]) || 0
        );

        const cevrimDisi = Number(
          (w.config.series[4] && w.config.series[4].data[dataPointIndex]) || 0
        );

        const toplamGirilen = mesaiIci + mesaiDisi;

        if (meta.type === "target") {
          return `
            <div style="padding:10px;">
              <b>${meta.dateText}</b><br/>
              <b>Günlük Hedef</b><br/>
              <span>${value.toFixed(2)} saat</span>
            </div>
          `;
        }

        return `
          <div style="padding:10px;">
            <b>${meta.dateText}</b><br/>
            <b>${meta.personel}</b><br/>
            <span style="color:${chartColors[1]};">Mesai İçi Çalışma: ${mesaiIci.toFixed(
              2
            )} saat</span><br/>
            <span style="color:${chartColors[2]};">Mesai Dışı: ${mesaiDisi.toFixed(
              2
            )} saat</span><br/>
            <span style="color:${chartColors[3]};">Eksik Çalışma Girişi: ${eksikCalismaGirisi.toFixed(
              2
            )} saat</span><br/>
            <span style="color:${chartColors[4]};">Çevrim Dışı: ${cevrimDisi.toFixed(
              2
            )} saat</span><br/>
            ${
              meta.discordVerisiVar
                ? ""
                : '<br/><span style="color:#92400e;">Not: Bu tarih için sağlıklı Discord verisi yok.</span>'
            }
            <hr style="margin:6px 0;" />
            <span>Toplam Girilen Çalışma: ${toplamGirilen.toFixed(2)} saat</span>
          </div>
        `;
      },
    },

    fill: {
      opacity: 1,
    },

    grid: {
      borderColor: "#e5e7eb",
      strokeDashArray: 4,
      xaxis: {
        lines: {
          show: false,
        },
      },
    },
  };
}

export default {
  props: ["url", "comp"],
  components: {
    VueApexCharts,
  },
  data() {
    return {
      loading: false,
      selectedDateRange: "LAST_30",
      selectedPersonel: "ALL",

      rawRows: [],
      lastLoadedText: "",
      chartRenderKey: 0,
      dailyWorkSeries: [],
      dailyWorkChartOptions: {
        chart: { type: "bar", stacked: true },
        xaxis: { categories: [] },
        colors: DAILY_WORK_CHART_COLORS,
      },
      chartMeta: [],
    };
  },
  computed: {
    dateRangeOptions() {
      const options = [
        {
          value: "LAST_30",
          text: "Son 30 Gün",
        },
      ];

      for (let i = 0; i <= 5; i += 1) {
        const monthDate = moment().subtract(i, "months");

        options.push({
          value: `MONTH_${i}`,
          text:
            i === 0
              ? `İçinde Olduğum Ay (${monthDate.format("MMMM YYYY")})`
              : `${i} Ay Önce (${monthDate.format("MMMM YYYY")})`,
        });
      }

      return options;
    },
    selectedDateRangeText() {
      const item = this.dateRangeOptions.find(
        (x) => x.value === this.selectedDateRange
      );

      return item ? item.text : "Son 30 Gün";
    },
    personelOptions() {
      const personels = [
        ...new Set(
          this.rawRows
            .map((x) => String(x.Personel || "").trim())
            .filter(Boolean)
        ),
      ].sort((a, b) => String(a).localeCompare(String(b), "tr"));

      const options = [];

      if (personels.length > 1) {
        options.push({
          value: "ALL",
          text: "Tüm Personeller",
        });
      }

      personels.forEach((personel) => {
        options.push({
          value: personel,
          text: personel,
        });
      });

      return options;
    },
    filteredRows() {
      if (!Array.isArray(this.rawRows)) return [];

      if (
        !this.selectedPersonel ||
        this.selectedPersonel === "ALL"
      ) {
        return this.rawRows;
      }

      return this.rawRows.filter(
        (row) =>
          String(row.Personel || "").trim() ===
          String(this.selectedPersonel || "").trim()
      );
    },
    hasData() {
      return (
        this.dailyWorkSeries.length > 0 &&
        this.dailyWorkChartOptions &&
        this.dailyWorkChartOptions.xaxis &&
        this.dailyWorkChartOptions.xaxis.categories &&
        this.dailyWorkChartOptions.xaxis.categories.length > 0
      );
    },
    dailyWorkChartWidth() {
      const categoryCount =
        this.dailyWorkChartOptions &&
        this.dailyWorkChartOptions.xaxis &&
        this.dailyWorkChartOptions.xaxis.categories
          ? this.dailyWorkChartOptions.xaxis.categories.length
          : 20;

      return Math.max(1400, categoryCount * 55);
    },
    personSummaries() {
      const map = {};

      this.filteredRows.forEach((row) => {
        const personel = String(row.Personel || "").trim();
        if (!personel) return;

        const totalGirilen =
          toNumber(row.MesaiIciCalisma) + toNumber(row.MesaiDisiCalisma);

        const totalEksik = toNumber(row.EksikCalismaGirisi);

        if (!map[personel]) {
          map[personel] = {
            name: personel,
            total: 0,
            missing: 0,
            dayCount: 0,
          };
        }

        map[personel].total += totalGirilen;
        map[personel].missing += totalEksik;
        map[personel].dayCount += 1;
      });

      return Object.values(map)
        .map((item) => ({
          ...item,
          avg: item.dayCount ? item.total / item.dayCount : 0,
        }))
        .sort((a, b) =>
          String(a.name).localeCompare(String(b.name), "tr")
        );
    },
  },
  watch: {
    selectedPersonel() {
      this.applyChartData(this.filteredRows);
    },
  },
  methods: {
    formatHour(value) {
      const num = Number(value) || 0;
      return Number.isInteger(num) ? String(num) : num.toFixed(1);
    },
    ensureSelectedPersonelIsValid() {
      const options = this.personelOptions.map((x) => x.value);

      if (options.length === 0) {
        this.selectedPersonel = "ALL";
        return;
      }

      if (!options.includes(this.selectedPersonel)) {
        this.selectedPersonel = options.includes("ALL") ? "ALL" : options[0];
      }
    },
    applyChartData(rows) {
      const chartData = buildDailyWorkChartData(rows);
      const chartColors = resolveDailyWorkChartColors(rows);

      this.chartMeta = chartData.meta;
      this.dailyWorkSeries = chartData.series;
      this.dailyWorkChartOptions = buildDailyWorkChartOptions(
        chartData,
        chartColors,
        this.resetChartScrollRight
      );

      this.chartRenderKey += 1;

      this.resetChartScrollRight();
    },
    resetChartScrollRight() {
      this.$nextTick(() => {
        setTimeout(() => {
          const el = this.$refs.dailyWorkChartScroll;

          if (el) {
            el.scrollLeft = el.scrollWidth - el.clientWidth;
          }
        }, 250);
      });
    },
    async listele() {
      this.loading = true;
      this.$vs.loading();

      try {
        const response = await this.$http.post(
          "v1/Dynamic/GetQueryReplaceData",
          {
            queryKey: QUERY_KEY,
            metin1: this.selectedDateRange,
          }
        );

        const dataJson =
          response &&
          response.data &&
          response.data.data &&
          response.data.data.dataJson
            ? response.data.data.dataJson
            : "[]";

        const rows = JSON.parse(dataJson);

        this.rawRows = Array.isArray(rows) ? rows : [];

        this.ensureSelectedPersonelIsValid();

        this.applyChartData(this.filteredRows);

        const personelText =
          this.selectedPersonel === "ALL"
            ? "Tüm Personeller"
            : this.selectedPersonel;

        this.lastLoadedText = `Son yükleme: ${moment().format(
          "DD.MM.YYYY HH:mm"
        )} · ${this.selectedDateRangeText} · ${personelText}`;
      } catch (error) {
        console.error("Calisma saati raporu yuklenemedi:", error);
        this.rawRows = [];
        this.dailyWorkSeries = [];
        this.dailyWorkChartOptions = {
          chart: { type: "bar", stacked: true },
          xaxis: { categories: [] },
          colors: DAILY_WORK_CHART_COLORS,
        };
        this.chartMeta = [];
        this.$vs.notify({
          color: "danger",
          title: "Hata",
          text: "Çalışma saati raporu alınamadı.",
          position: "top-center",
        });
      } finally {
        this.loading = false;
        this.$vs.loading.close();
      }
    },
  },
};
</script>

<style scoped>
.calisma-saati-raporu {
  padding: 16px;
}

.csr-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 16px;
  margin-bottom: 16px;
  flex-wrap: nowrap;
}

.csr-header-left {
  min-width: 0;
  flex: 1;
}

.csr-title {
  margin: 0;
  font-size: 22px;
  font-weight: 700;
  color: #1f2937;
}

.csr-subtitle {
  margin: 4px 0 0;
  color: #6b7280;
  font-size: 13px;
}

.csr-btn {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  flex-shrink: 0;
  border: none;
  border-radius: 8px;
  padding: 10px 16px;
  background: #ea5455;
  color: #fff;
  font-weight: 600;
  cursor: pointer;
  transition: background 0.2s ease;
}

.csr-btn:hover:not(:disabled) {
  background: #d64344;
}

.csr-btn:disabled {
  opacity: 0.7;
  cursor: not-allowed;
}

.csr-actions {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  flex-shrink: 0;
  margin-left: auto;
}

.csr-select {
  height: 40px;
  min-width: 230px;
  border: 1px solid #d1d5db;
  border-radius: 8px;
  padding: 0 12px;
  background: #fff;
  color: #374151;
  font-size: 13px;
  font-weight: 600;
  outline: none;
}

.csr-select:focus {
  border-color: #ea5455;
  box-shadow: 0 0 0 2px rgba(234, 84, 85, 0.15);
}

.csr-select:disabled {
  opacity: 0.7;
  cursor: not-allowed;
}

.csr-stats {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(160px, 1fr));
  gap: 12px;
  margin-bottom: 16px;
}

.csr-stat-card {
  background: #fff;
  border: 1px solid #e5e7eb;
  border-radius: 10px;
  padding: 14px;
  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.04);
}

.csr-stat-name {
  font-size: 12px;
  color: #6b7280;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.03em;
}

.csr-stat-value {
  margin-top: 6px;
  font-size: 24px;
  font-weight: 700;
  color: #111827;
}

.csr-stat-meta {
  margin-top: 4px;
  font-size: 12px;
  color: #9ca3af;
}

.csr-chart-card {
  background: #fff;
  border: 1px solid #e5e7eb;
  border-radius: 12px;
  padding: 16px;
  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.04);
}

.csr-chart-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 12px;
  margin-bottom: 12px;
  flex-wrap: wrap;
}

.csr-chart-title {
  margin: 0;
  font-size: 16px;
  font-weight: 700;
  color: #111827;
}

.csr-chart-desc {
  margin: 4px 0 0;
  font-size: 12px;
  color: #6b7280;
}

.csr-legend-note {
  font-size: 12px;
  color: #9ca3af;
}

.csr-empty {
  padding: 48px 16px;
  text-align: center;
  color: #6b7280;
  background: #f9fafb;
  border-radius: 8px;
}

.daily-work-chart-scroll {
  width: 100%;
  overflow-x: auto;
  overflow-y: hidden;
  padding-bottom: 8px;
}
</style>

<style>
.apexcharts-xaxis-group-label {
  font-weight: 700;
  fill: #374151;
}

.apexcharts-xaxis-label {
  font-size: 11px;
}
</style>
