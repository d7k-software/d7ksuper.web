<template>
  <div class="satis-raporu p-4">
    <!-- FİLTRE ALANI -->
    <div
      class="kriter-alani p-4 mb-4"
      style="background-color: #f5f5f5; border-radius: 8px"
    >
      <div class="vx-row w-full">
        <div class="vx-col w-full sm:w-2/12">
          <label>Başlangıç Tarihi</label>
          <DxDateBox
            type="date"
            v-model="baslangicTarihi"
            :format="kriterDateFormat"
            style="width: 100%"
          />
        </div>
        <div class="vx-col w-full sm:w-2/12">
          <label>Bitiş Tarihi</label>
          <DxDateBox
            type="date"
            v-model="bitisTarihi"
            :format="kriterDateFormat"
            style="width: 100%"
          />
        </div>
        <div class="vx-col w-full sm:w-3/12">
          <label>Satış Türü</label>
          <vs-select
            autocomplete
            class="w-full"
            v-model="secilenSatisTuru"
            placeholder="Satış türü seçiniz..."
          >
            <vs-select-item
              v-for="(item, index) in satisTurleri"
              :key="index"
              :value="item.value"
              :text="item.text"
            />
          </vs-select>
        </div>
        <div class="vx-col w-full sm:w-3/12">
          <label>Para Birimi</label>
          <vs-select
            autocomplete
            class="w-full"
            v-model="secilenParaBirimi"
            placeholder="Para birimi seçiniz..."
          >
            <vs-select-item
              v-for="(item, index) in paraBirimleri"
              :key="index"
              :value="item.value"
              :text="item.text"
            />
          </vs-select>
        </div>
        <div class="vx-col w-full sm:w-2/12 mt-6">
          <vs-button class="w-full mt-2" @click="listele">Listele</vs-button>
        </div>
      </div>
    </div>

    <!-- ÖZET KARTLAR -->
    <div class="vx-row mb-4">
      <div class="vx-col w-full sm:w-3/12 mb-4">
        <statistics-card-line
          icon="TrendingUpIcon"
          color="success"
          :statistic="formatPara(toplamCiro)"
          statistic-title="Toplam Ciro"
          :hide-chart="true"
        />
      </div>
      <div class="vx-col w-full sm:w-3/12 mb-4">
        <statistics-card-line
          icon="FileTextIcon"
          color="primary"
          :statistic="formatSayi(faturaAdedi)"
          statistic-title="Fatura Adedi"
          :hide-chart="true"
        />
      </div>
      <div class="vx-col w-full sm:w-3/12 mb-4">
        <statistics-card-line
          icon="DollarSignIcon"
          color="warning"
          :statistic="formatPara(ortalamaTutar)"
          statistic-title="Ortalama Fatura Tutarı"
          :hide-chart="true"
        />
      </div>
      <div class="vx-col w-full sm:w-3/12 mb-4">
        <statistics-card-line
          icon="UsersIcon"
          color="danger"
          :statistic="formatSayi(musteriSayisi)"
          statistic-title="Müşteri Sayısı"
          :hide-chart="true"
        />
      </div>
    </div>

    <!-- GRAFİKLER -->
    <div class="vx-row mb-4">
      <div class="vx-col w-full lg:w-6/12 mb-4">
        <vx-card title="Aylık Satış Tutarı">
          <div class="p-4">
            <vue-apex-charts
              type="bar"
              height="350"
              :options="aylikSatisChartOptions"
              :series="aylikSatisChartSeries"
            />
          </div>
        </vx-card>
      </div>
      <div class="vx-col w-full lg:w-6/12 mb-4">
        <vx-card title="Çeyrek Bazında Satış Tutarı">
          <div class="p-4">
            <vue-apex-charts
              type="bar"
              height="350"
              :options="ceyrekSatisChartOptions"
              :series="ceyrekSatisChartSeries"
            />
          </div>
        </vx-card>
      </div>
    </div>

    <div class="vx-row mb-4">
      <div class="vx-col w-full lg:w-6/12 mb-4">
        <vx-card title="Satış Kanalı Dağılımı">
          <div class="p-4">
            <vue-apex-charts
              type="donut"
              height="350"
              :options="kanalDagilimiChartOptions"
              :series="kanalDagilimiChartSeries"
            />
          </div>
        </vx-card>
      </div>
      <div class="vx-col w-full lg:w-6/12 mb-4">
        <vx-card title="Satış Tutarına Göre İlk 10 Müşteri">
          <div class="p-4">
            <vue-apex-charts
              type="bar"
              height="350"
              :options="topMusterilerChartOptions"
              :series="topMusterilerChartSeries"
            />
          </div>
        </vx-card>
      </div>
    </div>

    <div class="vx-row mb-4">
      <div class="vx-col w-full lg:w-6/12 mb-4">
        <vx-card title="Günlük Satış Tutarı">
          <div class="p-4">
            <vue-apex-charts
              type="line"
              height="300"
              :options="gunlukSatisChartOptions"
              :series="gunlukSatisChartSeries"
            />
          </div>
        </vx-card>
      </div>
      <div class="vx-col w-full lg:w-6/12 mb-4">
        <vx-card title="En Çok Satan Ürünler (İlk 10)">
          <div class="p-4">
            <vue-apex-charts
              type="bar"
              height="300"
              :options="topUrunlerChartOptions"
              :series="topUrunlerChartSeries"
            />
          </div>
        </vx-card>
      </div>
    </div>

    <!-- DETAY TABLOSU -->
    <div class="vx-row">
      <div class="vx-col w-full">
        <vx-card title="Detaylı Satış Listesi">
          <div class="p-4">
            <DxDataGrid
              :data-source="dataSource"
              height="62vh"
              :word-wrap-enabled="true"
              :show-borders="true"
              :show-row-lines="true"
              :row-alternation-enabled="true"
              :allow-column-reordering="true"
              :allow-column-resizing="true"
              :column-auto-width="true"
              :remote-operations="false"
              column-resizing-mode="widget"
              :column-min-width="60"
            >
              <DxPaging :page-size="50" />
              <DxPager
                :show-page-size-selector="true"
                :allowed-page-sizes="[20, 50, 100, 200]"
                :show-info="true"
              />
              <DxColumnFixing :enabled="true" />
              <DxColumnChooser :enabled="true" />
              <DxGroupPanel :visible="true" />
              <DxHeaderFilter :visible="true" />
              <DxFilterRow :visible="true" />
              <DxFilterPanel :visible="true" />
              <DxGrouping :auto-expand-all="false" />
              <DxExport :enabled="true" :allow-export-selected-data="true" />

              <DxColumn
                data-field="FaturaNo"
                caption="Fatura No"
                :width="140"
                :allow-editing="false"
              />
              <DxColumn
                data-field="FaturaTarihi"
                caption="Fatura Tarihi"
                data-type="datetime"
                format="dd/MM/yyyy"
                :width="130"
                :allow-editing="false"
              />
              <DxColumn
                data-field="CariKodu"
                caption="Cari Kodu"
                :width="120"
                :allow-editing="false"
              />
              <DxColumn
                data-field="CariUnvan"
                caption="Cari Ünvan"
                :min-width="250"
                :allow-editing="false"
              />
              <DxColumn
                data-field="SatisKanal"
                caption="Satış Kanalı"
                :width="130"
                :allow-editing="false"
              />
              <DxColumn
                data-field="ParaBirimi"
                caption="PB"
                :width="80"
                :allow-editing="false"
              />
              <DxColumn
                data-field="ToplamNetTutar"
                caption="Net Tutar"
                data-type="number"
                format="#,##0.00"
                alignment="right"
                :width="150"
                :allow-editing="false"
              />
              <DxColumn
                data-field="ToplamKdvTutar"
                caption="KDV"
                data-type="number"
                format="#,##0.00"
                alignment="right"
                :width="130"
                :allow-editing="false"
              />
              <DxColumn
                data-field="ToplamBrutTutar"
                caption="Brüt Tutar"
                data-type="number"
                format="#,##0.00"
                alignment="right"
                :width="150"
                :allow-editing="false"
              />

              <DxSummary>
                <DxTotalItem
                  column="ToplamNetTutar"
                  summary-type="sum"
                  value-format="#,##0.00"
                  display-format="Toplam Net: {0}"
                  alignment="right"
                />
                <DxTotalItem
                  column="ToplamBrutTutar"
                  summary-type="sum"
                  value-format="#,##0.00"
                  display-format="Toplam Brüt: {0}"
                  alignment="right"
                />
              </DxSummary>
            </DxDataGrid>
          </div>
        </vx-card>
      </div>
    </div>
  </div>
</template>

<script>
import DxDateBox from "devextreme-vue/date-box";
import moment from "moment";
import VueApexCharts from "vue-apexcharts";
import {
  DxDataGrid,
  DxColumn,
  DxPaging,
  DxPager,
  DxColumnFixing,
  DxColumnChooser,
  DxGroupPanel,
  DxHeaderFilter,
  DxFilterRow,
  DxFilterPanel,
  DxGrouping,
  DxExport,
  DxSummary,
  DxTotalItem,
} from "devextreme-vue/data-grid";
import DataSource from "devextreme/data/data_source";
import ArrayStore from "devextreme/data/array_store";
import StatisticsCardLine from "@/components/statistics-cards/StatisticsCardLine.vue";

export default {
  name: "SatisRaporu",
  components: {
    DxDateBox,
    DxDataGrid,
    DxColumn,
    DxPaging,
    DxPager,
    DxColumnFixing,
    DxColumnChooser,
    DxGroupPanel,
    DxHeaderFilter,
    DxFilterRow,
    DxFilterPanel,
    DxGrouping,
    DxExport,
    DxSummary,
    DxTotalItem,
    VueApexCharts,
    StatisticsCardLine,
  },
  data() {
    return {
      baslangicTarihi: moment().subtract(1, "month").toDate(),
      bitisTarihi: new Date(),
      kriterDateFormat: { year: "4-digit", month: "narrow", day: "2-digit" },
      satisTurleri: [
        { value: null, text: "Tümü" },
        { value: "Yurtiçi", text: "Yurtiçi" },
        { value: "İhracat", text: "İhracat" },
        { value: "Online", text: "Online" },
      ],
      paraBirimleri: [
        { value: null, text: "Tümü" },
        { value: "TRY", text: "TL" },
        { value: "USD", text: "USD" },
        { value: "EUR", text: "EUR" },
      ],
      secilenSatisTuru: null,
      secilenParaBirimi: null,
      dataSource: new DataSource({
        store: new ArrayStore({
          data: [],
          key: "FaturaNo",
        }),
      }),
      rawData: [],
      toplamCiro: 0,
      faturaAdedi: 0,
      ortalamaTutar: 0,
      musteriSayisi: 0,
      aylikSatisChartSeries: [
        {
          name: "Net Tutar",
          data: [],
        },
      ],
      aylikSatisChartOptions: {
        chart: {
          toolbar: { show: false },
        },
        plotOptions: {
          bar: {
            columnWidth: "50%",
          },
        },
        dataLabels: {
          enabled: false,
        },
        xaxis: {
          categories: [],
          title: { text: "Ay" },
        },
        yaxis: {
          title: { text: "Net Tutar" },
          labels: {
            formatter(val) {
              return new Intl.NumberFormat("tr-TR", {
                minimumFractionDigits: 0,
                maximumFractionDigits: 0,
              }).format(val);
            },
          },
        },
        colors: ["#7367F0"],
        tooltip: {
          y: {
            formatter(val) {
              return new Intl.NumberFormat("tr-TR", {
                style: "currency",
                currency: "TRY",
                minimumFractionDigits: 0,
              }).format(val);
            },
          },
        },
      },
      ceyrekSatisChartSeries: [
        {
          name: "Net Tutar",
          data: [],
        },
      ],
      ceyrekSatisChartOptions: {
        chart: {
          toolbar: { show: false },
        },
        plotOptions: {
          bar: {
            columnWidth: "50%",
          },
        },
        dataLabels: {
          enabled: false,
        },
        xaxis: {
          categories: [],
          title: { text: "Yıl / Çeyrek" },
        },
        yaxis: {
          title: { text: "Net Tutar" },
          labels: {
            formatter(val) {
              return new Intl.NumberFormat("tr-TR", {
                minimumFractionDigits: 0,
                maximumFractionDigits: 0,
              }).format(val);
            },
          },
        },
        colors: ["#28C76F"],
        tooltip: {
          y: {
            formatter(val) {
              return new Intl.NumberFormat("tr-TR", {
                style: "currency",
                currency: "TRY",
                minimumFractionDigits: 0,
              }).format(val);
            },
          },
        },
      },
      kanalDagilimiChartSeries: [],
      kanalDagilimiChartOptions: {
        labels: [],
        legend: { position: "bottom" },
        colors: ["#7367F0", "#28C76F", "#EA5455", "#FF9F43", "#00CFE8"],
      },
      gunlukSatisChartSeries: [
        {
          name: "Net Tutar",
          data: [],
        },
      ],
      gunlukSatisChartOptions: {
        chart: { toolbar: { show: false } },
        stroke: { curve: "smooth", width: 3 },
        xaxis: {
          categories: [],
          title: { text: "Tarih" },
        },
        yaxis: {
          title: { text: "Net Tutar" },
          labels: {
            formatter(val) {
              return new Intl.NumberFormat("tr-TR", {
                minimumFractionDigits: 0,
                maximumFractionDigits: 0,
              }).format(val);
            },
          },
        },
        colors: ["#28C76F"],
        tooltip: {
          y: {
            formatter(val) {
              return new Intl.NumberFormat("tr-TR", {
                style: "currency",
                currency: "TRY",
                minimumFractionDigits: 0,
              }).format(val);
            },
          },
        },
      },
      topUrunlerChartSeries: [
        {
          name: "Net Tutar",
          data: [],
        },
      ],
      topUrunlerChartOptions: {
        chart: {
          toolbar: { show: false },
        },
        plotOptions: {
          bar: {
            horizontal: true,
            barHeight: "60%",
          },
        },
        dataLabels: {
          enabled: true,
          formatter(val) {
            return new Intl.NumberFormat("tr-TR", {
              style: "currency",
              currency: "TRY",
              minimumFractionDigits: 0,
            }).format(val);
          },
        },
        xaxis: {
          categories: [],
          title: { text: "Net Tutar" },
        },
        colors: ["#FF9F43"],
      },
      topMusterilerChartSeries: [
        {
          name: "Net Tutar",
          data: [],
        },
      ],
      topMusterilerChartOptions: {
        chart: {
          toolbar: { show: false },
        },
        plotOptions: {
          bar: {
            horizontal: true,
            barHeight: "60%",
          },
        },
        dataLabels: {
          enabled: true,
          formatter(val) {
            return new Intl.NumberFormat("tr-TR", {
              style: "currency",
              currency: "TRY",
              minimumFractionDigits: 0,
            }).format(val);
          },
        },
        xaxis: {
          categories: [],
          title: { text: "Net Tutar" },
        },
        colors: ["#7367F0"],
      },
    };
  },
  methods: {
    formatPara(value) {
      if (!value || isNaN(value)) return "0 ₺";
      return (
        new Intl.NumberFormat("tr-TR", {
          minimumFractionDigits: 2,
          maximumFractionDigits: 2,
        }).format(value) + " ₺"
      );
    },
    formatSayi(value) {
      if (!value || isNaN(value)) return "0";
      return new Intl.NumberFormat("tr-TR", {
        minimumFractionDigits: 0,
        maximumFractionDigits: 0,
      }).format(value);
    },
    async listele() {
      if (!this.baslangicTarihi || !this.bitisTarihi) {
        this.$vs.notify({
          title: "Uyarı",
          text: "Lütfen başlangıç ve bitiş tarihlerini seçiniz.",
          color: "warning",
          position: "top-center",
        });
        return;
      }

      const startDate = moment(this.baslangicTarihi).format("YYYY-MM-DD");
      const endDate = moment(this.bitisTarihi).format("YYYY-MM-DD");
      const satisTuru = this.secilenSatisTuru || null;
      const paraBirimi = this.secilenParaBirimi || null;

      const kriterler = {
        metin1: startDate,
        metin2: endDate,
        metin3: satisTuru,
        metin4: paraBirimi,
        queryKey: "SatisRaporuGetir",
      };

      try {
        this.$vs.loading();
        this.rawData = [];
        this.dataSource = new DataSource({
          store: new ArrayStore({
            data: [],
            key: "FaturaNo",
          }),
        });

        const response = await this.$http.post(
          "v1/Dynamic/GetQueryReplaceData",
          kriterler
        );

        if (response.status === 200) {
          const data = JSON.parse(response.data.data.dataJson || "[]");
          this.rawData = Array.isArray(data) ? data : [];

          this.dataSource = new DataSource({
            store: new ArrayStore({
              data: this.rawData,
              key: "FaturaNo",
            }),
          });

          this.hazirlaRaporVerileri(this.rawData);

          this.$vs.notify({
            title: "Bilgi",
            text: "Satış verileri yüklendi.",
            color: "success",
            position: "top-center",
          });
        }
        this.$vs.loading.close();
      } catch (error) {
        this.$vs.loading.close();
        console.error("Satış raporu sorgu hatası:", error);
        const errorMessage =
          error.response && error.response.data && error.response.data.Message
            ? error.response.data.Message
            : "Bir hata oluştu.";
        this.$vs.notify({
          title: "Hata",
          text: errorMessage,
          color: "danger",
          position: "top-center",
        });
      }
    },
    hazirlaRaporVerileri(data) {
      if (!data || data.length === 0) {
        this.toplamCiro = 0;
        this.faturaAdedi = 0;
        this.ortalamaTutar = 0;
        this.musteriSayisi = 0;
        this.aylikSatisChartSeries[0].data = [];
        this.aylikSatisChartOptions.xaxis.categories = [];
        this.ceyrekSatisChartSeries[0].data = [];
        this.ceyrekSatisChartOptions.xaxis.categories = [];
        this.kanalDagilimiChartSeries = [];
        this.kanalDagilimiChartOptions.labels = [];
        this.gunlukSatisChartSeries[0].data = [];
        this.gunlukSatisChartOptions.xaxis.categories = [];
        this.topUrunlerChartSeries[0].data = [];
        this.topUrunlerChartOptions.xaxis.categories = [];
        this.topMusterilerChartSeries[0].data = [];
        this.topMusterilerChartOptions.xaxis.categories = [];
        return;
      }

      this.toplamCiro = data.reduce(
        (sum, item) => sum + (item.ToplamNetTutar || 0),
        0
      );
      this.faturaAdedi = data.length;
      this.ortalamaTutar =
        this.faturaAdedi > 0 ? this.toplamCiro / this.faturaAdedi : 0;

      const musteriSet = new Set();
      data.forEach((item) => {
        if (item.CariKodu) musteriSet.add(item.CariKodu);
      });
      this.musteriSayisi = musteriSet.size;

      const aylikMap = {};
      const ceyrekMap = {};
      const gunlukMap = {};
      const kanalMap = {};
      const urunMap = {};
      const musteriMap = {};

      data.forEach((item) => {
        const tutar = item.ToplamNetTutar || 0;
        const faturaTarihi = item.FaturaTarihi || item.Tarih;

        if (faturaTarihi) {
          const aylikKey = moment(faturaTarihi).format("YYYY-MM");
          const gunlukKey = moment(faturaTarihi).format("DD/MM/YYYY");
          aylikMap[aylikKey] = (aylikMap[aylikKey] || 0) + tutar;
          gunlukMap[gunlukKey] = (gunlukMap[gunlukKey] || 0) + tutar;

          const year = moment(faturaTarihi).year();
          const month = moment(faturaTarihi).month(); // 0-11
          const quarter = Math.floor(month / 3) + 1;
          const ceyrekKey = `${year}-Q${quarter}`;
          ceyrekMap[ceyrekKey] = (ceyrekMap[ceyrekKey] || 0) + tutar;
        }

        const kanal = item.SatisKanal || "Belirtilmemiş";
        kanalMap[kanal] = (kanalMap[kanal] || 0) + tutar;

        const urunKey = item.UrunAdi || item.UrunKodu || "Bilinmeyen Ürün";
        urunMap[urunKey] = (urunMap[urunKey] || 0) + tutar;

        const cariKodu = item.CariKodu || "Bilinmeyen";
        const cariUnvan = item.CariUnvan || cariKodu;
        if (!musteriMap[cariKodu]) {
          musteriMap[cariKodu] = { unvan: cariUnvan, tutar: 0 };
        }
        musteriMap[cariKodu].tutar += tutar;
      });

      const aylikArray = Object.entries(aylikMap).sort(
        (a, b) =>
          moment(a[0], "YYYY-MM").valueOf() -
          moment(b[0], "YYYY-MM").valueOf()
      );
      this.aylikSatisChartOptions.xaxis.categories = aylikArray.map(
        (x) => x[0]
      );
      this.aylikSatisChartSeries[0].data = aylikArray.map((x) => x[1]);
      this.aylikSatisChartSeries = [...this.aylikSatisChartSeries];

      const gunlukArray = Object.entries(gunlukMap).sort(
        (a, b) =>
          moment(a[0], "DD/MM/YYYY").valueOf() -
          moment(b[0], "DD/MM/YYYY").valueOf()
      );
      this.gunlukSatisChartOptions.xaxis.categories = gunlukArray.map(
        (x) => x[0]
      );
      this.gunlukSatisChartSeries[0].data = gunlukArray.map((x) => x[1]);
      this.gunlukSatisChartSeries = [...this.gunlukSatisChartSeries];

      const ceyrekArray = Object.entries(ceyrekMap).sort((a, b) => {
        const [yA, qA] = a[0].split("-Q").map(Number);
        const [yB, qB] = b[0].split("-Q").map(Number);
        if (yA === yB) return qA - qB;
        return yA - yB;
      });
      this.ceyrekSatisChartOptions.xaxis.categories = ceyrekArray.map(
        (x) => x[0]
      );
      this.ceyrekSatisChartSeries[0].data = ceyrekArray.map((x) => x[1]);
      this.ceyrekSatisChartSeries = [...this.ceyrekSatisChartSeries];

      this.kanalDagilimiChartOptions.labels = Object.keys(kanalMap);
      this.kanalDagilimiChartSeries = Object.values(kanalMap);

      const topUrunArray = Object.entries(urunMap)
        .sort((a, b) => b[1] - a[1])
        .slice(0, 10);
      this.topUrunlerChartOptions.xaxis.categories = topUrunArray.map(
        (x) => x[0]
      );
      this.topUrunlerChartSeries[0].data = topUrunArray.map((x) => x[1]);
      this.topUrunlerChartSeries = [...this.topUrunlerChartSeries];

      const topMusteriArray = Object.entries(musteriMap)
        .sort((a, b) => b[1].tutar - a[1].tutar)
        .slice(0, 10);
      this.topMusterilerChartOptions.xaxis.categories = topMusteriArray.map(
        ([kod, info]) => {
          const unvan =
            (info.unvan || "").length > 35
              ? (info.unvan || "").substring(0, 35) + "..."
              : info.unvan || kod;
          return `${kod} - ${unvan}`;
        }
      );
      this.topMusterilerChartSeries[0].data = topMusteriArray.map(
        ([, info]) => info.tutar
      );
      this.topMusterilerChartSeries = [...this.topMusterilerChartSeries];
    },
  },
};
</script>
