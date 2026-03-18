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
              height="520"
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
      kriterDateFormat: "dd/MM/yyyy",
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
          style: {
            colors: ["#000000"],
          },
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
        yaxis: {
          labels: {
            style: {
              fontSize: "11px",
            },
          },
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
      // Genel listeleme butonu: şimdilik sadece
      // "En Çok Satan Ürünler (İlk 10)" grafiği için sorguyu çağırıyor.
      await this.listeleEnCokSatanUrunler();
    },
    async listeleEnCokSatanUrunler() {
      if (!this.baslangicTarihi || !this.bitisTarihi) {
        this.$vs.notify({
          title: "Uyarı",
          text: "Lütfen başlangıç ve bitiş tarihlerini seçiniz.",
          color: "warning",
          position: "top-center",
        });
        return;
      }

      const startDate = moment(this.baslangicTarihi).format("DD/MM/YYYY");
      const endDate = moment(this.bitisTarihi).format("DD/MM/YYYY");

      const kriterler = {
        metin1: startDate,
        metin2: endDate,
        metin3: "",
        metin4: "",
        metin5: "",
        queryKey: "EnCokSatilanStoklarLogo",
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

          // EN ÇOK SATAN ÜRÜNLER (İlk 10) grafiği
          const kodlar = this.rawData.map((x) => x.KOD);
          const tutarlar = this.rawData.map((x) => x.TOPLAMTUTAR || 0);

          this.topUrunlerChartOptions.xaxis.categories = kodlar;
          this.topUrunlerChartSeries[0].data = tutarlar;
          this.topUrunlerChartSeries = [...this.topUrunlerChartSeries];
        }
        this.$vs.loading.close();
      } catch (error) {
        this.$vs.loading.close();
        console.error("En çok satan ürünler sorgu hatası:", error);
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
  },
};
</script>
