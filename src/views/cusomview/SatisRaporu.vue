<template>
  <div class="satis-raporu p-4">
    <!-- FİLTRE ALANI -->
    <div
      class="kriter-alani p-4 mb-4"
      style="background-color: #f5f5f5; border-radius: 8px"
    >
      <div class="vx-row w-full">
        <div class="vx-col w-full sm:w-1/12">
          <small>Başlangıç Tarihi</small>
          <DxDateBox
            type="date"
            v-model="baslangicTarihi"
            :format="kriterDateFormat"
            style="width: 100%"
          />
        </div>
        <div class="vx-col w-full sm:w-1/12">
          <small>Bitiş Tarihi</small>
          <DxDateBox
            type="date"
            v-model="bitisTarihi"
            :format="kriterDateFormat"
            style="width: 100%"
          />
        </div>
        <div class="vx-col w-full sm:w-4/12">
          <small>Cari</small>
          <v-select
            label="AD"
            :filterable="false"
            :options="cariler"
            v-model="secilenCari"
            :getOptionLabel="(cari) => (cari && cari.AD ? String(cari.AD) : '')"
            :clearable="true"
            @search="cariAra"
            placeholder="Cari seçiniz (en az 4 karakter yazın)..."
          >
            <template slot="no-options">Cari aramak için yazın…</template>
            <template slot="option" slot-scope="option">
              <div class="d-center">
                {{ option["KOD"] }} — {{ option["AD"] }}
              </div>
            </template>
            <template slot="selected-option" slot-scope="option">
              <div class="selected d-center">
                {{ option["KOD"] }} — {{ option["AD"] }}
              </div>
            </template>
          </v-select>
        </div>
        <div class="vx-col w-full sm:w-4/12">
          <small>Ürün</small>
          <v-select
            label="AD"
            :filterable="false"
            :options="urunler"
            v-model="secilenUrun"
            :getOptionLabel="(u) => (u && u.AD ? String(u.AD) : '')"
            :clearable="true"
            @search="urunAra"
            placeholder="Ürün seçiniz (en az 4 karakter yazın)..."
          >
            <template slot="no-options">Ürün aramak için yazın…</template>
            <template slot="option" slot-scope="option">
              <div class="d-center">
                {{ option["KOD"] }} — {{ option["AD"] }}
              </div>
            </template>
            <template slot="selected-option" slot-scope="option">
              <div class="selected d-center">
                {{ option["KOD"] }} — {{ option["AD"] }}
              </div>
            </template>
          </v-select>
        </div>
        <div class="vx-col w-full sm:w-2/12 mt-6">
          <vs-button class="w-full" @click="listele">Listele</vs-button>
        </div>
      </div>
    </div>

    <!-- ÖZET KARTLAR -->
    <div class="vx-row mb-4 satis-raporu-ozet-kartlar">
      <div class="vx-col w-full sm:w-3/12 mb-4 satis-raporu-ozet-kart-col">
        <statistics-card-line
          icon="TrendingUpIcon"
          color="success"
          :statistic="ceyrekOzetKartTutarText"
          :statistic-title="ceyrekOzetKartBaslikText"
          :hide-chart="true"
        />
      </div>
      <div class="vx-col w-full sm:w-3/12 mb-4 satis-raporu-ozet-kart-col">
        <statistics-card-line
          icon="FileTextIcon"
          color="primary"
          :statistic="formatSayi(faturaAdedi)"
          statistic-title="Fatura Adedi"
          :hide-chart="true"
        />
      </div>
      <div class="vx-col w-full sm:w-3/12 mb-4 satis-raporu-ozet-kart-col">
        <statistics-card-line
          icon="DollarSignIcon"
          color="warning"
          :statistic="formatPara(ortalamaTutar)"
          statistic-title="Ortalama Fatura Tutarı"
          :hide-chart="true"
        />
      </div>
      <div class="vx-col w-full sm:w-3/12 mb-4 satis-raporu-ozet-kart-col">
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
              :key="'aylik-' + aylikSatisChartRenderKey"
              type="bar"
              height="500"
              :options="aylikSatisChartOptions"
              :series="aylikSatisChartSeries"
            />
          </div>
        </vx-card>
      </div>
      <div class="vx-col w-full lg:w-6/12 mb-4">
        <vx-card title="Satış Kanalı Dağılımı">
          <div class="p-4">
            <vue-apex-charts
              type="donut"
              height="500"
              :options="kanalDagilimiChartOptions"
              :series="kanalDagilimiChartSeries"
            />
          </div>
        </vx-card>
      </div>
    </div>

    <div class="vx-row mb-4">
      <div class="vx-col w-full lg:w-6/12 mb-4">
        <vx-card title="Satış Tutarına Göre">
          <div class="p-4">
            <vue-apex-charts
              :key="'top-musteri-' + topMusterilerChartRenderKey"
              type="bar"
              height="500"
              :options="topMusterilerChartOptions"
              :series="topMusterilerChartSeries"
            />
          </div>
        </vx-card>
      </div>
      <div class="vx-col w-full lg:w-6/12 mb-4">
        <vx-card title="En Çok Satan Ürünler ">
          <div class="p-4">
            <vue-apex-charts
              :key="'top-urun-' + topUrunlerChartRenderKey"
              type="bar"
              height="500"
              :options="topUrunlerChartOptions"
              :series="topUrunlerChartSeries"
            />
          </div>
        </vx-card>
      </div>
    </div>

    <div class="vx-row mb-4">
      <div class="vx-col w-full mb-4">
        <vx-card title="Çeyrek Bazında Satış Tutarı">
          <div class="p-4">
            <vue-apex-charts
              :key="'ceyrek-liste-' + ceyrekSatisChartRenderKey"
              type="bar"
              height="500"
              :options="ceyrekSatisChartOptions"
              :series="ceyrekSatisChartSeries"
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
import vSelect from "vue-select";
import "vue-select/dist/vue-select.css";

export default {
  name: "SatisRaporu",
  components: {
    "v-select": vSelect,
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
      baslangicTarihi: moment().startOf("year").toDate(),
      bitisTarihi: new Date(),
      kriterDateFormat: "dd/MM/yyyy",
      dataSource: new DataSource({
        store: new ArrayStore({
          data: [],
          key: "FaturaNo",
        }),
      }),
      rawData: [],
      /** SatisTutarinaGoreMusteri sorgu sonucu (debug / sonraki adım) */
      satisTutarinaGoreMusteriData: [],
      ceyrekBazliSatisRaw: [],
      ayBazliSatisRaw: [],
      cariler: [],
      secilenCari: null,
      urunler: [],
      secilenUrun: null,
      aylikSatisChartRenderKey: 0,
      ceyrekSatisChartRenderKey: 0,
      /** Çeyrek sorgusundan ilk karta: en güncel çeyrek satırı (yıl, çeyrek, tutar) */
      ceyrekKartOzet: null,
      faturaAdedi: 0,
      ortalamaTutar: 0,
      musteriSayisi: 0,
      aylikSatisChartSeries: [
        {
          name: "Satış Tutarı",
          data: [],
        },
      ],
      aylikSatisChartOptions: {
        chart: {
          toolbar: { show: false },
          parentHeightOffset: 0,
          foreColor: "#000000",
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
        grid: {
          padding: { left: 8, right: 12 },
        },
        xaxis: {
          categories: [],
          labels: {
            style: {
              colors: "#000000",
            },
          },
          title: {
            text: "Satış Tutarı",
            style: { color: "#000000" },
          },
        },
        yaxis: {
          labels: {
            maxWidth: 220,
            style: {
              fontSize: "11px",
              colors: "#000000",
            },
          },
        },
        colors: ["#7367F0"],
        legend: {
          labels: {
            colors: "#000000",
          },
        },
        tooltip: {
          enabled: true,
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
          name: "Satış Tutarı",
          data: [],
        },
      ],
      ceyrekSatisChartOptions: {
        chart: {
          toolbar: { show: false },
          parentHeightOffset: 0,
          foreColor: "#000000",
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
        grid: {
          padding: { left: 8, right: 12 },
        },
        xaxis: {
          categories: [],
          labels: {
            style: {
              colors: "#000000",
            },
          },
          title: {
            text: "Satış Tutarı",
            style: {
              color: "#000000",
            },
          },
        },
        yaxis: {
          labels: {
            maxWidth: 220,
            style: {
              fontSize: "11px",
              colors: "#000000",
            },
          },
        },
        colors: ["#28C76F"],
        legend: {
          labels: {
            colors: "#000000",
          },
        },
        tooltip: {
          enabled: true,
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
          // Flex/kolon layout’ta ilk ölçümde kayma olmasın diye
          parentHeightOffset: 0,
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
        grid: {
          padding: { left: 8, right: 12 },
        },
        xaxis: {
          categories: [],
          title: { text: "Net Tutar" },
        },
        yaxis: {
          labels: {
            maxWidth: 220,
            style: {
              fontSize: "11px",
            },
          },
        },
        colors: ["#FF9F43"],
        tooltip: {
          enabled: true,
        },
      },
      topUrunlerChartRenderKey: 0,
      /** En çok satan ürünler grafiği tooltip (kod, ad, miktar) — sıra seri ile aynı */
      topUrunlerChartTooltipRows: [],
      topMusterilerChartSeries: [
        {
          name: "Satış Tutarı",
          data: [],
        },
      ],
      topMusterilerChartRenderKey: 0,
      topMusterilerChartTooltipRows: [],
      topMusterilerChartOptions: {
        chart: {
          toolbar: { show: false },
          parentHeightOffset: 0,
          foreColor: "#000000",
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
        grid: {
          padding: { left: 8, right: 12 },
        },
        xaxis: {
          categories: [],
          labels: {
            style: {
              colors: "#000000",
            },
          },
          title: {
            text: "Satış Tutarı",
            style: {
              color: "#000000",
            },
          },
        },
        yaxis: {
          labels: {
            maxWidth: 260,
            style: {
              fontSize: "11px",
              colors: "#000000",
            },
          },
        },
        colors: ["#7367F0"],
        legend: {
          labels: {
            colors: "#000000",
          },
        },
        tooltip: {
          enabled: true,
        },
      },
    };
  },
  computed: {
    ceyrekOzetKartTutarText() {
      const o = this.ceyrekKartOzet;
      if (!o || !Number.isFinite(o.tutar)) return "—";
      return this.formatPara(o.tutar);
    },
    ceyrekOzetKartBaslikText() {
      const o = this.ceyrekKartOzet;
      if (!o || o.yil == null) {
        return "Yıl / çeyrek · Listele ile güncellenir";
      }
      const cq =
        o.ceyrek != null && Number.isFinite(Number(o.ceyrek))
          ? Number(o.ceyrek)
          : "—";
      return `${o.yil} yılı · ${cq}. çeyrek`;
    },
  },
  methods: {
    /** Dinamik sorgularda cari kodu (metin3) — seçim yoksa boş string */
    getSorguCariKodu() {
      return this.secilenCari && this.secilenCari.KOD
        ? String(this.secilenCari.KOD).trim()
        : "";
    },
    /** Dinamik sorgularda stok/ürün kodu (metin4) — seçim yoksa boş */
    getSorguUrunKodu() {
      return this.secilenUrun && this.secilenUrun.KOD
        ? String(this.secilenUrun.KOD).trim()
        : "";
    },
    cariAra(search, loading) {
      if (search.length >= 4) {
        loading(true);
        this.cariGetir(loading, search, this);
      }
    },
    cariGetir(loading, cariAdi, vm) {
      const kosullar = {
        metin1: cariAdi,
        metin2: "",
        queryKey: "CariHesaplariSpecodeKriterli",
      };
      this.$http
        .post("v1/Dynamic/GetQueryReplaceData", kosullar)
        .then((res) => {
          const gelenler = JSON.parse(res.data.data.dataJson || "[]");
          if (Array.isArray(gelenler)) {
            gelenler.forEach((yeni) => {
              const zatenVar = vm.cariler.some(
                (mevcut) =>
                  (mevcut.KOD || "").trim() === (yeni.KOD || "").trim()
              );
              if (!zatenVar) {
                vm.cariler.push(yeni);
              }
            });
          }
          loading(false);
        })
        .catch((error) => {
          loading(false);
          console.error("Cari getirme hatası:", error);
        });
    },
    urunAra(search, loading) {
      if (search.length >= 4) {
        loading(true);
        this.urunGetir(loading, search, this);
      }
    },
    urunGetir(loading, arama, vm) {
      const kosullar = {
        metin1: arama,
        queryKey: "UrunkodAdSource",
      };
      this.$http
        .post("v1/Dynamic/GetQueryReplaceData", kosullar)
        .then((res) => {
          const gelenler = JSON.parse(res.data.data.dataJson || "[]");
          vm.urunler = Array.isArray(gelenler) ? gelenler : [];
          loading(false);
        })
        .catch((error) => {
          loading(false);
          console.error("Ürün getirme hatası:", error);
        });
    },
    /**
     * «Satış Tutarına Göre» grafiğinde çubuğa tıklanınca cari filtresini doldur / değiştir
     */
    onTopMusteriChartDataPointSelect(_event, _chartContext, config) {
      const idx =
        config && typeof config.dataPointIndex === "number"
          ? config.dataPointIndex
          : -1;
      const row =
        idx >= 0 && this.topMusterilerChartTooltipRows[idx]
          ? this.topMusterilerChartTooltipRows[idx]
          : null;
      if (!row || !row.cariKod) return;

      const kod = String(row.cariKod).trim();
      const ad = row.cariAd ? String(row.cariAd).trim() : "";
      const mevcut = this.secilenCari;
      const yeniEtiket = `${kod} — ${ad}`;
      const text = mevcut
        ? `Şu an seçili cari: ${(mevcut.KOD || "").trim()} — ${
            mevcut.AD || ""
          }. ${yeniEtiket} seçmek istediğinize emin misiniz? Mevcut seçim bu cari ile değişecek.`
        : `${yeniEtiket} firmasını üstteki cari filtresine almak istediğinize emin misiniz?`;

      this.$vs.dialog({
        type: "confirm",
        color: "primary",
        title: "Cari seçimi",
        text,
        acceptText: "Evet",
        cancelText: "Vazgeç",
        accept: () => {
          const cariObj = { KOD: kod, AD: ad };
          this.secilenCari = cariObj;
          const exists = this.cariler.some((c) => (c.KOD || "").trim() === kod);
          if (!exists) {
            this.cariler = [...this.cariler, cariObj];
          }
          this.$vs.notify({
            title: "Cari",
            text: `Filtre: ${kod}`,
            color: "success",
            position: "top-center",
          });
          this.listele();
        },
      });
    },
    /**
     * «En Çok Satan Ürünler» grafiğinde çubuğa tıklanınca ürün filtresini doldur / değiştir, sonra listele
     */
    onTopUrunChartDataPointSelect(_event, _chartContext, config) {
      const idx =
        config && typeof config.dataPointIndex === "number"
          ? config.dataPointIndex
          : -1;
      const row =
        idx >= 0 && this.topUrunlerChartTooltipRows[idx]
          ? this.topUrunlerChartTooltipRows[idx]
          : null;
      if (!row || !row.kod) return;

      const kod = String(row.kod).trim();
      const ad = row.urunAdi ? String(row.urunAdi).trim() : "";
      const mevcut = this.secilenUrun;
      const yeniEtiket = `${kod} — ${ad}`;
      const text = mevcut
        ? `Şu an seçili ürün: ${(mevcut.KOD || "").trim()} — ${
            mevcut.AD || ""
          }. ${yeniEtiket} seçmek istediğinize emin misiniz? Mevcut seçim bu ürün ile değişecek.`
        : `${yeniEtiket} ürününü üstteki ürün filtresine almak istediğinize emin misiniz?`;

      this.$vs.dialog({
        type: "confirm",
        color: "primary",
        title: "Ürün seçimi",
        text,
        acceptText: "Evet",
        cancelText: "Vazgeç",
        accept: () => {
          const urunObj = { KOD: kod, AD: ad };
          this.secilenUrun = urunObj;
          const exists = this.urunler.some((u) => (u.KOD || "").trim() === kod);
          if (!exists) {
            this.urunler = [...this.urunler, urunObj];
          }
          this.$vs.notify({
            title: "Ürün",
            text: `Filtre: ${kod}`,
            color: "success",
            position: "top-center",
          });
          this.listele();
        },
      });
    },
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
    escapeTooltipHtml(text) {
      return String(text)
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;");
    },
    /** Sorgu kolon adı farklı olabileceği için yaygın Logo alanları */
    pickUrunAdiFromRow(x) {
      const keys = [
        "STOKADI",
        "MALZEMEADI",
        "URUNADI",
        "STOK_ADI",
        "AD",
        "ACIKLAMA",
      ];
      for (let i = 0; i < keys.length; i++) {
        const v = x[keys[i]];
        if (v != null && String(v).trim() !== "") return String(v).trim();
      }
      return "";
    },
    pickMiktarFromRow(x) {
      const keys = ["MIKTAR", "TOPLAMIKTAR", "TOPLAMMIKTAR", "TOPLAM_MIKTAR"];
      for (let i = 0; i < keys.length; i++) {
        const v = x[keys[i]];
        if (v != null && v !== "") {
          const n = Number(v);
          if (Number.isFinite(n)) return n;
        }
      }
      return null;
    },
    /** CeyrekBazliSatisTutarlari — eksen etiketi (kolon adları değişebilir) */
    pickCeyrekEtiketFromRow(x) {
      const keys = [
        "YILCEYREK",
        "YIL_CEYREK",
        "DONEM",
        "DONEMADI",
        "CEYREKADI",
        "ETIKET",
        "ACIKLAMA",
      ];
      for (let i = 0; i < keys.length; i++) {
        const v = x[keys[i]];
        if (v != null && String(v).trim() !== "") return String(v).trim();
      }
      const y =
        x.YIL != null && String(x.YIL).trim() !== ""
          ? String(x.YIL).trim()
          : "";
      const c =
        x.CEYREK != null && String(x.CEYREK).trim() !== ""
          ? String(x.CEYREK).trim()
          : x.CEYREKNO != null && String(x.CEYREKNO).trim() !== ""
          ? String(x.CEYREKNO).trim()
          : "";
      if (y && c) return `${y} Q${c}`;
      if (y) return y;
      if (c) return `Q${c}`;
      return "";
    },
    pickCeyrekTutarFromRow(x) {
      const keys = [
        "SATISTUTAR",
        "TOPLAMSATIS",
        "TOPLAMTUTAR",
        "NETTUTAR",
        "TUTAR",
        "SATIS",
      ];
      for (let i = 0; i < keys.length; i++) {
        const v = x[keys[i]];
        if (v != null && v !== "") {
          const n = Number(v);
          if (Number.isFinite(n)) return n;
        }
      }
      return NaN;
    },
    topUrunlerTooltipHtml({ series, seriesIndex, dataPointIndex }) {
      const row = this.topUrunlerChartTooltipRows[dataPointIndex];
      const val =
        series &&
        series[seriesIndex] &&
        series[seriesIndex][dataPointIndex] != null
          ? series[seriesIndex][dataPointIndex]
          : null;
      const fmtTutar =
        val != null && Number.isFinite(Number(val))
          ? new Intl.NumberFormat("tr-TR", {
              style: "currency",
              currency: "TRY",
              minimumFractionDigits: 0,
            }).format(Number(val))
          : "—";
      const kod = row && row.kod ? this.escapeTooltipHtml(row.kod) : "—";
      const ad = row && row.urunAdi ? this.escapeTooltipHtml(row.urunAdi) : "";
      const m =
        row && row.miktar != null && Number.isFinite(row.miktar)
          ? this.formatSayi(row.miktar)
          : "—";
      const adBlock = ad
        ? `<div style="font-weight:600;margin-bottom:6px;max-width:280px;white-space:normal;line-height:1.35;">${ad}</div>`
        : "";
      return `<div class="apexcharts-tooltip-custom" style="padding:10px 12px;font-size:12px;">
        ${adBlock}
        <div style="margin-bottom:4px;"><span style="opacity:0.75;">Kod:</span> ${kod}</div>
        <div style="margin-bottom:4px;"><span style="opacity:0.75;">Miktar:</span> ${m}</div>
        <div><span style="opacity:0.75;">Net tutar:</span> ${fmtTutar}</div>
      </div>`;
    },
    topMusterilerTooltipHtml({ series, seriesIndex, dataPointIndex }) {
      const row = this.topMusterilerChartTooltipRows[dataPointIndex];
      const val =
        series &&
        series[seriesIndex] &&
        series[seriesIndex][dataPointIndex] != null
          ? series[seriesIndex][dataPointIndex]
          : null;
      const fmtTutar =
        val != null && Number.isFinite(Number(val))
          ? new Intl.NumberFormat("tr-TR", {
              style: "currency",
              currency: "TRY",
              minimumFractionDigits: 0,
            }).format(Number(val))
          : "—";
      const kod =
        row && row.cariKod ? this.escapeTooltipHtml(row.cariKod) : "—";
      const ad = row && row.cariAd ? this.escapeTooltipHtml(row.cariAd) : "";
      const adBlock = ad
        ? `<div style="font-weight:600;margin-bottom:6px;max-width:300px;white-space:normal;line-height:1.35;">${ad}</div>`
        : "";
      return `<div class="apexcharts-tooltip-custom" style="padding:10px 12px;font-size:12px;">
        ${adBlock}
        <div style="margin-bottom:4px;"><span style="opacity:0.75;">Cari kod:</span> ${kod}</div>
        <div><span style="opacity:0.75;">Satış tutarı:</span> ${fmtTutar}</div>
      </div>`;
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
      await this.listeleEnCokSatanUrunler();
      await this.listeleSatisTutarinaGoreMusteri();
      await this.listeleCeyrekBazliSatisTutarlari();
      await this.listeleAyBazliSatisTutarlari();
    },
    async listeleEnCokSatanUrunler() {
      const startDate = moment(this.baslangicTarihi).format("DD/MM/YYYY");
      const endDate = moment(this.bitisTarihi).format("DD/MM/YYYY");

      const kriterler = {
        metin1: startDate,
        metin2: endDate,
        metin3: this.getSorguCariKodu(),
        metin4: this.getSorguUrunKodu(),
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

          // EN ÇOK SATAN ÜRÜNLER (İlk 10) — sıra + sayı garantisi (eksen/çubuk kayması olmasın)
          const rows = this.rawData
            .map((x) => {
              const kod = x.KOD != null ? String(x.KOD).trim() : "";
              const tutar = Number(x.TOPLAMTUTAR);
              const miktarRaw = this.pickMiktarFromRow(x);
              const miktar = miktarRaw != null ? miktarRaw : NaN;
              return {
                kod,
                tutar,
                miktar: Number.isFinite(miktar) ? miktar : null,
                urunAdi: this.pickUrunAdiFromRow(x),
              };
            })
            .filter((x) => x.kod)
            .sort((a, b) => b.tutar - a.tutar)
            .slice(0, 10);

          this.topUrunlerChartTooltipRows = rows;

          const kodlar = rows.map((x) => x.kod);
          const tutarlar = rows.map((x) =>
            Number.isFinite(x.tutar) ? x.tutar : 0
          );

          this.topUrunlerChartOptions = {
            ...this.topUrunlerChartOptions,
            chart: {
              ...this.topUrunlerChartOptions.chart,
              events: {
                dataPointSelection: (e, chartCtx, cfg) => {
                  this.onTopUrunChartDataPointSelect(e, chartCtx, cfg);
                },
              },
            },
            xaxis: {
              ...this.topUrunlerChartOptions.xaxis,
              categories: kodlar,
            },
            tooltip: {
              ...this.topUrunlerChartOptions.tooltip,
              enabled: true,
              custom: (opts) => this.topUrunlerTooltipHtml(opts),
            },
          };
          this.topUrunlerChartSeries = [
            {
              ...this.topUrunlerChartSeries[0],
              data: tutarlar,
            },
          ];
          this.topUrunlerChartRenderKey += 1;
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
    /**
     * Aynı tarih kriterleri (metin1–metin5) — queryKey: SatisTutarinaGoreMusteri
     * «Satış Tutarına Göre» yatay bar grafiğini doldurur (CARIKOD, CARIAD, TOPLAMSATIS).
     */
    async listeleSatisTutarinaGoreMusteri() {
      const startDate = moment(this.baslangicTarihi).format("DD/MM/YYYY");
      const endDate = moment(this.bitisTarihi).format("DD/MM/YYYY");

      const kriterler = {
        metin1: startDate,
        metin2: endDate,
        metin3: this.getSorguCariKodu(),
        metin4: this.getSorguUrunKodu(),
        metin5: "",
        queryKey: "SatisTutarinaGoreMusteri",
      };

      try {
        const response = await this.$http.post(
          "v1/Dynamic/GetQueryReplaceData",
          kriterler
        );

        if (response.status === 200) {
          const data = JSON.parse(response.data.data.dataJson || "[]");
          const rows = Array.isArray(data) ? data : [];
          this.satisTutarinaGoreMusteriData = rows;

          const chartRows = rows
            .map((x) => {
              const cariKod = x.CARIKOD != null ? String(x.CARIKOD).trim() : "";
              const cariAd = x.CARIAD != null ? String(x.CARIAD).trim() : "";
              const tutar = Number(x.TOPLAMSATIS);
              return {
                cariKod,
                cariAd,
                tutar,
              };
            })
            .filter((x) => x.cariKod || x.cariAd)
            .sort((a, b) => b.tutar - a.tutar)
            .slice(0, 10);

          this.topMusterilerChartTooltipRows = chartRows;

          const categories = chartRows.map((x) => x.cariKod || x.cariAd);
          const tutarlar = chartRows.map((x) =>
            Number.isFinite(x.tutar) ? x.tutar : 0
          );

          this.topMusterilerChartOptions = {
            ...this.topMusterilerChartOptions,
            chart: {
              ...this.topMusterilerChartOptions.chart,
              events: {
                dataPointSelection: (e, chartCtx, cfg) => {
                  this.onTopMusteriChartDataPointSelect(e, chartCtx, cfg);
                },
              },
            },
            xaxis: {
              ...this.topMusterilerChartOptions.xaxis,
              categories,
              title: {
                ...this.topMusterilerChartOptions.xaxis.title,
                text: "Satış Tutarı",
              },
            },
            tooltip: {
              ...this.topMusterilerChartOptions.tooltip,
              enabled: true,
              custom: (opts) => this.topMusterilerTooltipHtml(opts),
            },
          };
          this.topMusterilerChartSeries = [
            {
              name: "Satış Tutarı",
              data: tutarlar,
            },
          ];
          this.topMusterilerChartRenderKey += 1;
        }
      } catch (error) {
        console.error("SatisTutarinaGoreMusteri sorgu hatası:", error);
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
    /**
     * metin1–metin5 aynı — queryKey: CeyrekBazliSatisTutarlari → «Çeyrek Bazında Satış Tutarı» grafiği
     */
    async listeleCeyrekBazliSatisTutarlari() {
      const startDate = moment(this.baslangicTarihi).format("DD/MM/YYYY");
      const endDate = moment(this.bitisTarihi).format("DD/MM/YYYY");

      const kriterler = {
        metin1: startDate,
        metin2: endDate,
        metin3: this.getSorguCariKodu(),
        metin4: this.getSorguUrunKodu(),
        metin5: "",
        queryKey: "CeyrekBazliSatisTutarlari",
      };

      try {
        const response = await this.$http.post(
          "v1/Dynamic/GetQueryReplaceData",
          kriterler
        );

        if (response.status === 200) {
          const data = JSON.parse(response.data.data.dataJson || "[]");
          const src = Array.isArray(data) ? data : [];
          this.ceyrekBazliSatisRaw = src;

          const rows = src
            .map((x) => {
              const etiket = this.pickCeyrekEtiketFromRow(x);
              const tutar = this.pickCeyrekTutarFromRow(x);
              const yil = Number(x.YIL);
              const ceyrek = Number(x.CEYREK != null ? x.CEYREK : x.CEYREKNO);
              return {
                etiket,
                tutar,
                yil: Number.isFinite(yil) ? yil : null,
                ceyrek: Number.isFinite(ceyrek) ? ceyrek : null,
              };
            })
            .filter(
              (r) => r.etiket && r.tutar != null && Number.isFinite(r.tutar)
            )
            .sort((a, b) => {
              if (a.yil != null && b.yil != null && a.yil !== b.yil) {
                return a.yil - b.yil;
              }
              if (
                a.ceyrek != null &&
                b.ceyrek != null &&
                a.ceyrek !== b.ceyrek
              ) {
                return a.ceyrek - b.ceyrek;
              }
              return 0;
            });

          const categories = rows.map((r) =>
            r.yil != null && r.ceyrek != null
              ? `${r.yil} · ${r.ceyrek}. çeyrek`
              : r.etiket
          );
          const tutarlar = rows.map((r) => r.tutar);

          if (rows.length) {
            const son = rows[rows.length - 1];
            this.ceyrekKartOzet = {
              yil: son.yil,
              ceyrek: son.ceyrek,
              tutar: son.tutar,
            };
          } else {
            this.ceyrekKartOzet = null;
          }

          this.ceyrekSatisChartOptions = {
            ...this.ceyrekSatisChartOptions,
            xaxis: {
              ...this.ceyrekSatisChartOptions.xaxis,
              categories,
              title: {
                ...this.ceyrekSatisChartOptions.xaxis.title,
                text: "Satış Tutarı",
              },
            },
          };
          this.ceyrekSatisChartSeries = [
            {
              name: "Satış Tutarı",
              data: tutarlar,
            },
          ];
          this.ceyrekSatisChartRenderKey += 1;
        }
      } catch (error) {
        console.error("CeyrekBazliSatisTutarlari sorgu hatası:", error);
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
    /**
     * metin1–metin5 aynı — queryKey: AyBazliSatisTutarlari → «Aylık Satış Tutarı» sütun grafiği
     */
    async listeleAyBazliSatisTutarlari() {
      const startDate = moment(this.baslangicTarihi).format("DD/MM/YYYY");
      const endDate = moment(this.bitisTarihi).format("DD/MM/YYYY");

      const kriterler = {
        metin1: startDate,
        metin2: endDate,
        metin3: this.getSorguCariKodu(),
        metin4: this.getSorguUrunKodu(),
        metin5: "",
        queryKey: "AyBazliSatisTutarlari",
      };

      try {
        const response = await this.$http.post(
          "v1/Dynamic/GetQueryReplaceData",
          kriterler
        );

        if (response.status === 200) {
          const data = JSON.parse(response.data.data.dataJson || "[]");
          const src = Array.isArray(data) ? data : [];
          this.ayBazliSatisRaw = src;

          const chartRows = src
            .map((x) => {
              const yil = Number(x.YIL);
              const ay = Number(x.AY);
              const tutar = Number(x.SATISTUTAR);
              return {
                yil: Number.isFinite(yil) ? yil : null,
                ay: Number.isFinite(ay) ? ay : null,
                tutar,
              };
            })
            .filter(
              (r) => r.yil != null && r.ay != null && Number.isFinite(r.tutar)
            )
            .sort((a, b) => {
              if (a.yil !== b.yil) return a.yil - b.yil;
              return a.ay - b.ay;
            });

          const categories = chartRows.map((r) => `${r.yil} · ${r.ay}. ay`);
          const tutarlar = chartRows.map((r) => r.tutar);

          this.aylikSatisChartOptions = {
            ...this.aylikSatisChartOptions,
            xaxis: {
              ...this.aylikSatisChartOptions.xaxis,
              categories,
              title: {
                ...this.aylikSatisChartOptions.xaxis.title,
                text: "Satış Tutarı",
              },
            },
          };
          this.aylikSatisChartSeries = [
            {
              name: "Satış Tutarı",
              data: tutarlar,
            },
          ];
          this.aylikSatisChartRenderKey += 1;
        }
      } catch (error) {
        console.error("AyBazliSatisTutarlari sorgu hatası:", error);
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

<style scoped>
.satis-raporu-ozet-kartlar .satis-raporu-ozet-kart-col {
  min-height: 132px;
}
</style>
