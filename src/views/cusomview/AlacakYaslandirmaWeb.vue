<template>
  <div class="p-4">
    <!-- Başlık ve Son Güncelleme -->
    <div class="vx-row mb-4" v-if="visibleData.length || dataLoaded">
      <div class="vx-col w-full">
        <div class="card">
          <div class="vx-row" style="align-items: center;">
            <div class="vx-col sm:w-3/4 w-full">
              <p class="subtitle">
                <span v-if="logoOzelKod && logoOzelKod.toUpperCase() !== 'FULL'">
                  Kullanıcı Yetkisi: <strong>{{ logoOzelKod }}</strong> (sadece kendi müşterilerini görür)
                </span>
                <span v-else>
                  Kullanıcı Yetkisi: <strong>FULL</strong> (tüm satış temsilcilerini görür)
                </span>
              </p>
              <p class="subtitle" v-if="lastUpdatedText">{{ lastUpdatedText }}</p>
            </div>
            <div class="vx-col sm:w-1/4 w-full" style="text-align: right; margin-top: 4px;">
              <button 
                class="refresh-btn" 
                @click="refreshData" 
                :disabled="isRefreshing"
                title="Yenile"
              >
                <feather-icon 
                  icon="RefreshCwIcon" 
                  :svgClasses="['w-4', 'h-4', { 'spinning': isRefreshing }]"
                ></feather-icon>
                <span style="margin-left: 6px;">Yenile</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- SPECODE Butonları -->
    <div class="vx-row mb-4" v-if="specodeOptions.length">
      <div class="vx-col w-full">
        <div class="specode-container">
          <button
            v-for="opt in specodeOptions"
            :key="opt"
            class="specode-btn"
            :class="{ 'specode-btn--active': selectedSpecode === opt }"
            @click="selectedSpecode = opt"
          >
            {{ opt }}
          </button>
        </div>
      </div>
    </div>

    <!-- Özet Kutucuklar -->
    <div class="vx-row mb-4" v-if="visibleData.length">
      <div class="vx-col md:w-1/3 w-full">
        <div class="card stat-card stat-card--alacak">
          <div class="stat-label">Toplam Alacak</div>
          <div class="stat-value">{{ formatNumber(summary.alacak) }}</div>
        </div>
      </div>
      <div class="vx-col md:w-1/3 w-full">
        <div class="card stat-card stat-card--borc">
          <div class="stat-label">Toplam Borç</div>
          <div class="stat-value">{{ formatNumber(summary.borc) }}</div>
        </div>
      </div>
      <div class="vx-col md:w-1/3 w-full">
        <div class="card stat-card stat-card--bakiye">
          <div class="stat-label">Toplam Bakiye</div>
          <div class="stat-value">{{ formatNumber(summary.bakiye) }}</div>
        </div>
      </div>
    </div>

    <!-- Yaşlandırma Grafikleri (Bar + Donut Yan Yana) -->
    <div class="vx-row mb-4" v-if="visibleData.length">
      <div class="vx-col w-full md:w-1/2">
        <div class="card chart-card" style="height: 410px;">
          <div class="chart-header">
            <h3 class="chart-title">Sütun Grafik</h3>
            <button class="download-btn" @click="downloadChartAsPNG('bar')" title="PNG olarak indir">
              <feather-icon icon="DownloadIcon" :svgClasses="['w-4', 'h-4']"></feather-icon>
              <span style="margin-left: 4px;">İndir</span>
            </button>
          </div>
          <vue-apex-charts
            ref="barChart"
            type="bar"
            height="350"
            :options="chartOptions"
            :series="chartSeries"
          />
        </div>
      </div>
      <div class="vx-col w-full md:w-1/2">
        <div class="card chart-card" style="height: 410px;">
          <div class="chart-header">
            <h3 class="chart-title">Yüzde Grafik</h3>
            <button class="download-btn" @click="downloadChartAsPNG('donut')" title="PNG olarak indir">
              <feather-icon icon="DownloadIcon" :svgClasses="['w-4', 'h-4']"></feather-icon>
              <span style="margin-left: 4px;">İndir</span>
            </button>
          </div>
          <vue-apex-charts
            ref="donutChart"
            type="donut"
            height="350"
            :options="donutOptions"
            :series="donutSeries"
          />
        </div>
      </div>
    </div>

    <!-- Detay Tablo -->
    <div class="vx-row" v-if="visibleData.length">
      <div class="vx-col w-full">
        <div class="card table-card">
          <DxDataGrid
            :data-source="gridRows"
            :show-borders="true"
            :show-row-lines="true"
            :row-alternation-enabled="true"
            :allow-column-reordering="true"
            :allow-column-resizing="true"
            :column-auto-width="true"
            :word-wrap-enabled="true"
            height="600px"
          >
            <DxSorting mode="multiple" />
            <DxSearchPanel :visible="true" :width="260" placeholder="Ara..." />
            <DxHeaderFilter :visible="true" />
            <DxFilterRow :visible="true" />
            <DxColumnChooser :enabled="true" />
            <DxExport :enabled="true" :allow-export-selected-data="true" />

            <DxPaging :page-size="25" />
            <DxPager
              :show-page-size-selector="true"
              :allowed-page-sizes="[10, 25, 50, 100]"
              :show-info="true"
            />

            <DxColumn data-field="SPECODE_SAFE" caption="S.Elemanı" /> 
            <DxColumn data-field="CARIKOD" caption="Cari Kod" />
            <DxColumn data-field="CARIAD" caption="Cari Ad" :width="250"/>
        
            <DxColumn
              data-field="ALACAKTOPLAM"
              caption="Alacak Toplam"
              data-type="number"
              :customize-text="currencyText"
              alignment="right"
            />
            <DxColumn
              data-field="BORCTOPLAM"
              caption="Borç Toplam"
              data-type="number"
              :customize-text="currencyText"
              alignment="right"
            />
            <DxColumn
              data-field="BAKIYE"
              caption="Bakiye"
              data-type="number"
              :customize-text="currencyText"
              alignment="right"
            />

            <DxColumn data-field="PLUS_0" caption="+ / 0" data-type="number" :customize-text="currencyText" alignment="right" />
            <DxColumn data-field="D0_14" caption="0/14" data-type="number" :customize-text="currencyText" alignment="right" />
            <DxColumn data-field="D15_29" caption="15/29" data-type="number" :customize-text="currencyText" alignment="right" />
            <DxColumn data-field="D30_44" caption="30/44" data-type="number" :customize-text="currencyText" alignment="right" />
            <DxColumn data-field="D45_59" caption="45/59" data-type="number" :customize-text="currencyText" alignment="right" />
            <DxColumn data-field="D60_74" caption="60/74" data-type="number" :customize-text="currencyText" alignment="right" />
            <DxColumn data-field="D75_89" caption="75/89" data-type="number" :customize-text="currencyText" alignment="right" />
            <DxColumn data-field="D90_104" caption="90/104" data-type="number" :customize-text="currencyText" alignment="right" />

            <DxColumn data-field="D105_119" caption="105/119" data-type="number" :customize-text="currencyText" alignment="right" />
            <DxColumn data-field="D120_134" caption="120/134" data-type="number" :customize-text="currencyText" alignment="right" />
            <DxColumn data-field="D135_149" caption="135/149" data-type="number" :customize-text="currencyText" alignment="right" />
            <DxColumn data-field="D150_164" caption="150/164" data-type="number" :customize-text="currencyText" alignment="right" />
            <DxColumn data-field="D165_179" caption="165/179" data-type="number" :customize-text="currencyText" alignment="right" />
            <DxColumn data-field="D180_194" caption="180/194" data-type="number" :customize-text="currencyText" alignment="right" />
            <DxColumn data-field="D195_209" caption="195/209" data-type="number" :customize-text="currencyText" alignment="right" />
            <DxColumn data-field="D210_224" caption="210/224" data-type="number" :customize-text="currencyText" alignment="right" />
            <DxColumn data-field="D225_239" caption="225/239" data-type="number" :customize-text="currencyText" alignment="right" />
            <DxColumn data-field="D240_254" caption="240/254" data-type="number" :customize-text="currencyText" alignment="right" />
            <DxColumn data-field="D255_269" caption="255/269" data-type="number" :customize-text="currencyText" alignment="right" />
            <DxColumn data-field="GRUP" caption="Grup":width="250" />
                
            <DxColumn data-field="SON_CALISMA_ZAMANI" caption="Son Çalışma Zamanı" />

          </DxDataGrid>
        </div>
      </div>
    </div>

    <!-- Data yok / yetki yok -->
    <div
      class="vx-row"
      v-if="!visibleData.length && dataLoaded"
    >
      <div class="vx-col w-full">
        <div class="card empty-card">
          <p class="empty-title">Gösterilecek kayıt bulunamadı</p>
          <p class="empty-subtitle">
            <span v-if="ozelKodYok">
              Kullanıcının Logo özel kodu bulunamadı. Lütfen yetkinizi kontrol ettirin.
            </span>
            <span v-else>
              Filtrelere göre uygun kayıt bulunamadı.
            </span>
          </p>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import VueApexCharts from "vue-apexcharts";
import html2canvas from "html2canvas";
import {
  DxDataGrid,
  DxColumn,
  DxPaging,
  DxPager,
  DxExport,
  DxColumnChooser,
  DxHeaderFilter,
  DxFilterRow,
  DxSearchPanel,
  DxSorting,
} from "devextreme-vue/data-grid";

export default {
  name: "AlacakYaslandirmaWeb",
  components: {
    VueApexCharts,
    DxDataGrid,
    DxColumn,
    DxPaging,
    DxPager,
    DxExport,
    DxColumnChooser,
    DxHeaderFilter,
    DxFilterRow,
    DxSearchPanel,
    DxSorting,
  },
  data() {
    return {
      // Yeni sorgu bağlanınca filtreleme/parametre için lazım
      logoOzelKod: null,
      ozelKodYok: false,
      borcAlacakData: [],
      dataLoaded: false,
      selectedSpecode: "Tümü",
      lastUpdatedText: "",
      isRefreshing: false,
    };
  },
  computed: {
    filteredData() {
      if (!this.borcAlacakData || !this.borcAlacakData.length) return [];

      // Kullanıcının özel koduna göre filtre
      if (!this.logoOzelKod || this.logoOzelKod.toUpperCase() === "FULL") {
        return this.borcAlacakData;
      }

      const kod = this.logoOzelKod.trim().toUpperCase();
      return this.borcAlacakData.filter((x) => {
        const sp = (x.SPECODE || "").trim().toUpperCase();
        return sp === kod;
      });
    },
    specodeOptions() {
      if (!this.filteredData.length) return [];
      const set = new Set();
      this.filteredData.forEach((x) => {
        set.add(x.SPECODE || "DIGER");
      });
      const list = Array.from(set).sort();
      // "Tümü" seçeneğini en başa koy
      return ["Tümü", ...list];
    },
    visibleData() {
      if (!this.filteredData.length) return [];
      if (!this.selectedSpecode || this.selectedSpecode === "Tümü") {
        return this.filteredData;
      }
      const sel = this.selectedSpecode;
      return this.filteredData.filter((x) => (x.SPECODE || "DIGER") === sel);
    },
    gridRows() {
      // DevExtreme'de "/" gibi özel karakter içeren key'ler bazen sorun çıkarabiliyor;
      // bu yüzden grid'de güvenli field isimleri kullanıyoruz.
      return this.visibleData.map((x) => ({
        ...x,
        SPECODE_SAFE: x.SPECODE || "DIGER",
        PLUS_0: x["+ / 0"] || 0,
        D0_14: x["0/14"] || 0,
        D15_29: x["15/29"] || 0,
        D30_44: x["30/44"] || 0,
        D45_59: x["45/59"] || 0,
        D60_74: x["60/74"] || 0,
        D75_89: x["75/89"] || 0,
        D90_104: x["90/104"] || 0,
        D105_119: x["105/119"] || 0,
        D120_134: x["120/134"] || 0,
        D135_149: x["135/149"] || 0,
        D150_164: x["150/164"] || 0,
        D165_179: x["165/179"] || 0,
        D180_194: x["180/194"] || 0,
        D195_209: x["195/209"] || 0,
        D210_224: x["210/224"] || 0,
        D225_239: x["225/239"] || 0,
        D240_254: x["240/254"] || 0,
        D255_269: x["255/269"] || 0,
      }));
    },
    summary() {
      return this.visibleData.reduce(
        (acc, x) => {
          acc.alacak += x.ALACAKTOPLAM || 0;
          acc.borc += x.BORCTOPLAM || 0;
          acc.bakiye += x.BAKIYE || 0;
          return acc;
        },
        { alacak: 0, borc: 0, bakiye: 0 }
      );
    },
    chartSeries() {
      if (!this.visibleData.length) {
        return [
          {
            name: "Tutar",
            data: [0, 0, 0, 0],
          },
        ];
      }

      // 4 kategoriye göre toplam hesapla
      // Geçmiş hesap için negatif değerleri de doğru toplamak için Math.abs kullanmıyoruz
      const gecmis = this.visibleData.reduce((sum, row) => sum + (row["+ / 0"] || 0), 0);
      const gun0_15 = this.visibleData.reduce((sum, row) => sum + Math.abs(row["0/14"] || 0), 0);
      const gun15_30 = this.visibleData.reduce((sum, row) => sum + Math.abs(row["15/29"] || 0), 0);
      
      // 30+ gün: 30/44'ten 255/269'a kadar tüm bucket'ları topla
      const gun30Plus = this.visibleData.reduce((sum, row) => {
        let total = 0;
        total += Math.abs(row["30/44"] || 0);
        total += Math.abs(row["45/59"] || 0);
        total += Math.abs(row["60/74"] || 0);
        total += Math.abs(row["75/89"] || 0);
        total += Math.abs(row["90/104"] || 0);
        total += Math.abs(row["105/119"] || 0);
        total += Math.abs(row["120/134"] || 0);
        total += Math.abs(row["135/149"] || 0);
        total += Math.abs(row["150/164"] || 0);
        total += Math.abs(row["165/179"] || 0);
        total += Math.abs(row["180/194"] || 0);
        total += Math.abs(row["195/209"] || 0);
        total += Math.abs(row["210/224"] || 0);
        total += Math.abs(row["225/239"] || 0);
        total += Math.abs(row["240/254"] || 0);
        total += Math.abs(row["255/269"] || 0);
        return sum + total;
      }, 0);

      return [
        {
          name: "Tutar",
          data: [gecmis, gun0_15, gun15_30, gun30Plus],
        },
      ];
    },
    donutSeries() {
      if (!this.visibleData.length) {
        return [0, 0, 0, 0];
      }

      // Geçmiş hesap için negatif değerleri de doğru toplamak için Math.abs kullanmıyoruz
      const gecmis = this.visibleData.reduce((sum, row) => sum + (row["+ / 0"] || 0), 0);
      const gun0_15 = this.visibleData.reduce((sum, row) => sum + Math.abs(row["0/14"] || 0), 0);
      const gun15_30 = this.visibleData.reduce((sum, row) => sum + Math.abs(row["15/29"] || 0), 0);
      const gun30Plus = this.visibleData.reduce((sum, row) => {
        let total = 0;
        total += Math.abs(row["30/44"] || 0);
        total += Math.abs(row["45/59"] || 0);
        total += Math.abs(row["60/74"] || 0);
        total += Math.abs(row["75/89"] || 0);
        total += Math.abs(row["90/104"] || 0);
        total += Math.abs(row["105/119"] || 0);
        total += Math.abs(row["120/134"] || 0);
        total += Math.abs(row["135/149"] || 0);
        total += Math.abs(row["150/164"] || 0);
        total += Math.abs(row["165/179"] || 0);
        total += Math.abs(row["180/194"] || 0);
        total += Math.abs(row["195/209"] || 0);
        total += Math.abs(row["210/224"] || 0);
        total += Math.abs(row["225/239"] || 0);
        total += Math.abs(row["240/254"] || 0);
        total += Math.abs(row["255/269"] || 0);
        return sum + total;
      }, 0);

      return [gecmis, gun0_15, gun15_30, gun30Plus];
    },
    chartOptions() {
      return {
        chart: {
          type: "bar",
          toolbar: { show: false },
          fontFamily: "inherit",
        },
        plotOptions: {
          bar: {
            horizontal: false,
            columnWidth: "60%",
            borderRadius: 6,
            distributed: true,
            dataLabels: {
              position: "top",
            },
          },
        },
        dataLabels: {
          enabled: true,
          formatter: (val) => {
            if (val === 0) return "";
            return (Math.abs(val) || 0).toLocaleString("tr-TR", {
              minimumFractionDigits: 0,
              maximumFractionDigits: 0,
            });
          },
          offsetY: -20,
          style: {
            fontSize: "12px",
            fontWeight: 600,
            colors: ["#1f2937"],
          },
        },
        xaxis: {
          categories: ["Geçmiş", "0-15 Gün", "15-30 Gün", "30+ Gün"],
          labels: {
            style: {
              fontSize: "13px",
              fontWeight: 500,
            },
          },
        },
        yaxis: {
          labels: {
            formatter: (val) =>
              (Math.abs(val) || 0).toLocaleString("tr-TR", {
                minimumFractionDigits: 0,
                maximumFractionDigits: 0,
              }),
            style: {
              fontSize: "12px",
            },
          },
          title: {
            text: "Tutar",
            style: {
              fontSize: "13px",
              fontWeight: 600,
            },
          },
        },
        tooltip: {
          y: {
            formatter: (val) =>
              (Math.abs(val) || 0).toLocaleString("tr-TR", {
                minimumFractionDigits: 2,
                maximumFractionDigits: 2,
              }) + " ₺",
          },
        },
        colors: ["#dc2626", "#f59e0b", "#3b82f6", "#10b981"],
        legend: {
          show: false,
        },
        grid: {
          borderColor: "#e5e7eb",
          strokeDashArray: 4,
        },
      };
    },
    donutOptions() {
      return {
        labels: ["Geçmiş", "0-15 Gün", "15-30 Gün", "30+ Gün"],
        colors: ["#dc2626", "#f59e0b", "#3b82f6", "#10b981"],
        legend: {
          position: "bottom",
          fontSize: "13px",
          markers: {
            width: 10,
            height: 10,
            radius: 12,
          },
        },
        dataLabels: {
          enabled: true,
          formatter: (val, opts) => {
            const seriesIndex = opts.seriesIndex;
            const seriesValue = opts.w.globals.series[seriesIndex];
            const amount = Math.abs(seriesValue || 0);
            const formattedAmount = amount.toLocaleString("tr-TR", {
              minimumFractionDigits: 0,
              maximumFractionDigits: 0,
            });
            return `${val.toFixed(1)}% (${formattedAmount} ₺)`;
          },
          style: {
            fontSize: "11px",
            fontWeight: 600,
          },
          dropShadow: {
            enabled: false,
          },
        },
        theme: {
          mode: "light",
        },
        plotOptions: {
          pie: {
            dataLabels: {
              style: {
                colors: ["#000000"],
              },
            },
          },
        },
        tooltip: {
          y: {
            formatter: (val) =>
              (Math.abs(val) || 0).toLocaleString("tr-TR", {
                minimumFractionDigits: 2,
                maximumFractionDigits: 2,
              }) + " ₺",
          },
        },
        stroke: {
          colors: ["#ffffff"],
        },
      };
    },
  },
  async mounted() {
    await this.checkLogoOzelKod();
    await this.loadBorcAlacakYaslandirma();
  },
  methods: {
    async checkLogoOzelKod() {
      try {
        const userData = localStorage.getItem("UserData");
        if (!userData) {
          this.logoOzelKod = null;
          this.ozelKodYok = true;
          return;
        }

        const user = JSON.parse(userData);
        const userEmail = user.email;
        if (!userEmail) {
          this.logoOzelKod = null;
          this.ozelKodYok = true;
          return;
        }

        const kriterler = {
          metin1: userEmail,
          queryKey: "LogoEmailOzelKodGetir",
        };

        const response = await this.$http.post(
          "v1/Dynamic/GetQueryReplaceData",
          kriterler
        );

        if (response.status === 200) {
          const sonuc = JSON.parse(response.data.data.dataJson);
          const ozelKod =
            sonuc && sonuc[0] && sonuc[0].OZELKOD ? String(sonuc[0].OZELKOD) : "";

          if (!ozelKod || ozelKod.trim() === "") {
            this.logoOzelKod = null;
            this.ozelKodYok = true;
          } else {
            this.logoOzelKod = ozelKod.trim();
            this.ozelKodYok = false;
          }
        } else {
          this.logoOzelKod = null;
          this.ozelKodYok = true;
        }
      } catch (error) {
        // UI boş olduğu için notify basmıyoruz; sadece state'i set ediyoruz
        // eslint-disable-next-line no-console
        console.error("Logo özel kod kontrolü hatası:", error);
        this.logoOzelKod = null;
        this.ozelKodYok = true;
      }
    },
    formatNumber(val) {
      const num = Number(val) || 0;
      return num.toLocaleString("tr-TR", {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
      });
    },
    currencyText(cellInfo) {
      return this.formatNumber(cellInfo.value);
    },
    async loadBorcAlacakYaslandirma() {
      try {
        const request = {
          queryKey: "BorcAlacakYaslandirmaLogo",
          // logoOzelKod ileride parametre olarak kullanılacaksa buradan ekleyebiliriz
          // örn: metin1: this.logoOzelKod,
        };

        const response = await this.$http.post(
          "v1/Dynamic/GetQueryReplaceData",
          request
        );

        if (response.status === 200) {
          const dataJson = JSON.parse(response.data.data.dataJson || "[]");
          this.borcAlacakData = Array.isArray(dataJson) ? dataJson : []; 

          // Son çalışma zamanını göster (ilk kayıt üzerinden)
          if (this.borcAlacakData.length && this.borcAlacakData[0].SON_CALISMA_ZAMANI) {
            const dt = this.borcAlacakData[0].SON_CALISMA_ZAMANI;
            this.lastUpdatedText = `Çalışma zamanı: ${dt}`;
          }
        } else {
          // eslint-disable-next-line no-console
          console.error("BorcAlacakYaslandirmaYeni beklenmeyen status:", response.status);
        }
      } catch (error) {
        // eslint-disable-next-line no-console
        console.error("BorcAlacakYaslandirmaYeni Error:", error);
      } finally {
        this.dataLoaded = true;
        this.isRefreshing = false;
      }
    },
    async refreshData() {
      this.isRefreshing = true;
      this.dataLoaded = false;
      await this.loadBorcAlacakYaslandirma();
    },
    async downloadChartAsPNG(chartType) {
      try {
        await this.$nextTick();
        const chartRef = chartType === "bar" ? this.$refs.barChart : this.$refs.donutChart;
        
        if (!chartRef) {
          this.$vs.notify({
            title: "Uyarı",
            text: "Grafik bulunamadı.",
            color: "warning",
            position: "top-center",
          });
          return;
        }

        this.$vs.loading();
        
        // Önce ApexCharts'ın kendi export metodunu dene
        let chart = null;
        if (chartRef.chart) {
          chart = chartRef.chart;
        } else if (chartRef.$apexcharts) {
          chart = chartRef.$apexcharts;
        } else if (chartRef.$chart) {
          chart = chartRef.$chart;
        } else if (chartRef.$el && chartRef.$el.querySelector) {
          // vue-apex-charts component'inin DOM elementini al
          const chartElement = chartRef.$el;
          if (chartElement) {
            // Donut grafik için yazı renklerini siyah yap
            let textElements = [];
            if (chartType === "donut") {
              textElements = chartElement.querySelectorAll("text");
              textElements.forEach((text) => {
                const originalFill = text.getAttribute("fill");
                text.setAttribute("data-original-fill", originalFill || "");
                text.setAttribute("fill", "#000000");
                text.style.fill = "#000000";
              });
            }
            
            // html2canvas ile export et
            const canvas = await html2canvas(chartElement, {
              scale: 2,
              useCORS: true,
              backgroundColor: "#ffffff",
            });
            
            // Renkleri geri yükle
            if (chartType === "donut") {
              textElements.forEach((text) => {
                const originalFill = text.getAttribute("data-original-fill");
                if (originalFill) {
                  text.setAttribute("fill", originalFill);
                  text.style.fill = originalFill;
                }
              });
            }
            
            const link = document.createElement("a");
            link.href = canvas.toDataURL("image/png");
            link.download = `yaslandirma_${chartType}_grafik_${new Date().getTime()}.png`;
            link.click();
            this.$vs.loading.close();
            this.$vs.notify({
              title: "Başarılı",
              text: "Grafik PNG olarak indirildi.",
              color: "success",
              position: "top-center",
            });
            return;
          }
        }
        
        // Eğer chart instance bulunduysa ApexCharts'ın dataURI metodunu kullan
        if (chart && typeof chart.dataURI === "function") {
          // Donut grafik için yazı renklerini siyah yap
          if (chartType === "donut" && chart.w && chart.w.globals) {
            // Chart'taki tüm text elementlerini siyah yap
            const svgElement = chart.w.globals.dom.baseEl;
            if (svgElement) {
              const textElements = svgElement.querySelectorAll("text");
              textElements.forEach((text) => {
                const originalFill = text.getAttribute("fill");
                text.setAttribute("data-original-fill", originalFill || "");
                text.setAttribute("fill", "#000000");
              });
            }
          }
          
          const dataURI = await chart.dataURI();
          
          // Renkleri geri yükle
          if (chartType === "donut" && chart.w && chart.w.globals) {
            const svgElement = chart.w.globals.dom.baseEl;
            if (svgElement) {
              const textElements = svgElement.querySelectorAll("text");
              textElements.forEach((text) => {
                const originalFill = text.getAttribute("data-original-fill");
                if (originalFill) {
                  text.setAttribute("fill", originalFill);
                }
              });
            }
          }
          
          const link = document.createElement("a");
          link.href = dataURI.imgURI;
          link.download = `yaslandirma_${chartType}_grafik_${new Date().getTime()}.png`;
          link.click();
          this.$vs.loading.close();
          this.$vs.notify({
            title: "Başarılı",
            text: "Grafik PNG olarak indirildi.",
            color: "success",
            position: "top-center",
          });
          return;
        }
        
        // Son çare: html2canvas ile chart container'ı export et
        const chartContainer = chartRef.$el || chartRef;
        if (chartContainer) {
          // Donut grafik için yazı renklerini siyah yap
          let textElements = [];
          if (chartType === "donut") {
            textElements = chartContainer.querySelectorAll("text");
            textElements.forEach((text) => {
              const originalFill = text.getAttribute("fill");
              text.setAttribute("data-original-fill", originalFill || "");
              text.setAttribute("fill", "#000000");
              text.style.fill = "#000000";
            });
          }
          
          const canvas = await html2canvas(chartContainer, {
            scale: 2,
            useCORS: true,
            backgroundColor: "#ffffff",
          });
          
          // Renkleri geri yükle
          if (chartType === "donut") {
            textElements.forEach((text) => {
              const originalFill = text.getAttribute("data-original-fill");
              if (originalFill) {
                text.setAttribute("fill", originalFill);
                text.style.fill = originalFill;
              }
            });
          }
          
          const link = document.createElement("a");
          link.href = canvas.toDataURL("image/png");
          link.download = `yaslandirma_${chartType}_grafik_${new Date().getTime()}.png`;
          link.click();
          this.$vs.loading.close();
          this.$vs.notify({
            title: "Başarılı",
            text: "Grafik PNG olarak indirildi.",
            color: "success",
            position: "top-center",
          });
          return;
        }
        
        throw new Error("Grafik instance veya element bulunamadı");
      } catch (error) {
        // eslint-disable-next-line no-console
        console.error("Grafik PNG indirilirken hata:", error);
        this.$vs.loading.close();
        this.$vs.notify({
          title: "Hata",
          text: "Grafik PNG oluşturulurken bir hata oluştu: " + (error.message || error),
          color: "danger",
          position: "top-center",
        });
      }
    },
  },
};
</script>

<style scoped>
.card {
  background: #fff;
  border-radius: 8px;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.08);
  padding: 16px 20px;
}

.refresh-btn {
  background: #3b82f6;
  color: #fff;
  border: none;
  border-radius: 6px;
  padding: 8px 16px;
  cursor: pointer;
  display: flex;
  align-items: center;
  font-size: 13px;
  font-weight: 500;
  transition: all 0.2s ease;
}

.refresh-btn:hover:not(:disabled) {
  background: #2563eb;
  transform: translateY(-1px);
  box-shadow: 0 2px 4px rgba(59, 130, 246, 0.3);
}

.refresh-btn:active:not(:disabled) {
  transform: translateY(0);
}

.refresh-btn:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

.refresh-btn .spinning {
  animation: spin 1s linear infinite;
}

@keyframes spin {
  from {
    transform: rotate(0deg);
  }
  to {
    transform: rotate(360deg);
  }
}

.subtitle {
  font-size: 13px;
  color: #6b7280;
  margin: 0;
  text-align: left;
}

.specode-container {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.specode-btn {
  border-radius: 999px;
  border: 1px solid #d1d5db;
  padding: 6px 14px;
  font-size: 13px;
  background: #fff;
  cursor: pointer;
  transition: all 0.15s ease;
}

.specode-btn:hover {
  border-color: #3b82f6;
  color: #1d4ed8;
}

.specode-btn--active {
  background: #3b82f6;
  color: #fff;
  border-color: #3b82f6;
}

.stat-card {
  text-align: center;
}

.stat-label {
  font-size: 13px;
  color: #6b7280;
  margin-bottom: 4px;
}

.stat-value {
  font-size: 20px;
  font-weight: 600;
}

.stat-card--alacak .stat-value {
  color: #16a34a;
}

.stat-card--borc .stat-value {
  color: #dc2626;
}

.stat-card--bakiye .stat-value {
  color: #2563eb;
}

.table-card {
  padding: 12px;
}

.chart-card {
  padding: 12px 16px;
}

.chart-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 12px;
  padding-bottom: 8px;
  border-bottom: 1px solid #e5e7eb;
}

.chart-title {
  font-size: 14px;
  font-weight: 600;
  color: #374151;
  margin: 0;
}

.download-btn {
  background: #3b82f6;
  color: #fff;
  border: none;
  border-radius: 6px;
  padding: 6px 12px;
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 12px;
  transition: all 0.2s ease;
}

.download-btn:hover {
  background: #2563eb;
  transform: translateY(-1px);
  box-shadow: 0 2px 4px rgba(59, 130, 246, 0.3);
}

.download-btn:active {
  transform: translateY(0);
}


.empty-card {
  text-align: center;
}

.empty-title {
  font-size: 16px;
  font-weight: 600;
  margin-bottom: 4px;
}

.empty-subtitle {
  font-size: 13px;
  color: #6b7280;
}

/* Donut grafik yazılarını siyah yap */
.chart-card >>> .apexcharts-datalabel {
  fill: #000000 !important;
  color: #000000 !important;
}

.chart-card >>> .apexcharts-datalabel text {
  fill: #000000 !important;
  color: #000000 !important;
}

.chart-card >>> .apexcharts-datalabels text {
  fill: #000000 !important;
  color: #000000 !important;
}

.chart-card >>> .apexcharts-pie-label {
  fill: #000000 !important;
  color: #000000 !important;
}
</style>
