<template>
  <div>
    <!-- Kriterler Paneli -->
    <div
      style="
        border: 1px solid #e0e0e0;
        border-radius: 4px;
        background-color: #f5f5f5;
        padding: 15px;
        margin-bottom: 20px;
      "
    >
      <div
        style="
          background-color: #e0e0e0;
          padding: 8px 15px;
          margin: -15px -15px 15px -15px;
          border-radius: 4px 4px 0 0;
        "
      >
        <h4 style="margin: 0; font-size: 14px; font-weight: 500">
          Kapasite İhtiyaç Raporu
        </h4>
      </div>

      <!-- İlk Satır: Sip. Tarih, Dönem, Listele Butonu -->
      <div class="vx-row">
        <div class="vx-col sm:w-3/12 w-full">
          <label style="display: block; margin-bottom: 5px; font-size: 13px"
            >Sip. Tarih</label
          >
          <div style="display: flex; align-items: center; gap: 10px">
            <datepicker
              style="flex: 1; margin-bottom: 0"
              v-model="siparisTarihiBaslangic"
              :format="format"
              monday-first
            ></datepicker>
            <span style="font-weight: bold">-</span>
            <datepicker
              style="flex: 1; margin-bottom: 0"
              v-model="siparisTarihiBitis"
              :format="format"
              monday-first
            ></datepicker>
          </div>
        </div>
        <div class="vx-col sm:w-2/12 w-full">
          <label
            style="
              display: block;
              margin-bottom: 5px;
              font-size: 13px;
              color: red;
            "
            >Dönem *</label
          >
          <div style="display: flex; gap: 15px; margin-top: 5px">
            <vs-radio v-model="donem" vs-value="H" vs-name="donem-radio">
              Haftalık
            </vs-radio>
            <vs-radio v-model="donem" vs-value="A" vs-name="donem-radio">
              Aylık
            </vs-radio>
          </div>
        </div>
        <div
          class="vx-col sm:w-3/12 w-full"
          style="display: flex; align-items: left; justify-content: left"
        >
          <vs-checkbox v-model="mamulStoklariniDikkateAl">
            Mamül Stoklarını dikkate al
          </vs-checkbox>
        </div>
        <div
          class="vx-col sm:w-4/12 w-full"
          style="
            display: flex;
            align-items: flex-end;
            justify-content: flex-end;
          "
        >
          <vs-button color="primary" @click="listele" style="margin-bottom: 0">
            Listele
          </vs-button>
        </div>
      </div>

      <!-- İkinci Satır: Tezgah Grubu / Tezgah -->
      <div class="vx-row mt-3">
        <div class="vx-col sm:w-2/12 w-full">
          <label
            style="
              display: block;
              margin-bottom: 5px;
              font-size: 13px;
              color: red;
            "
            >Tezgah Grubu *</label
          >
          <vs-select
            autocomplete
            class="selectExample w-full"
            v-model="selectedTezgahGrup"
            placeholder="Tezgah Grubu Seçiniz"
            :filter="filterTezgahGrup"
          >
            <vs-select-item
              :key="index"
              :value="item.KOD"
              :text="item.KOD"
              v-for="(item, index) in tezgahGruplari"
            />
          </vs-select>
        </div>
        <div class="vx-col sm:w-2/12 w-full">
          <label style="display: block; margin-bottom: 5px; font-size: 13px"
            >Tezgah</label
          >
          <vs-select
            autocomplete
            class="selectExample w-full"
            v-model="selectedTezgah"
            placeholder="Tezgah Seçiniz"
            :clearable="true"
            :filter="filterTezgah"
          >
            <vs-select-item
              :key="index"
              :value="item.KOD"
              :text="item.AD ? item.KOD + ' - ' + item.AD : item.KOD"
              v-for="(item, index) in tezgahlar"
            />
          </vs-select>
        </div>
        <div class="vx-col sm:w-2/12 w-full">
          <label style="display: block; margin-bottom: 5px; font-size: 13px"
            >Müşteri</label
          >
          <vs-select
            autocomplete
            class="selectExample w-full"
            v-model="selectedMusteri"
            placeholder="Müşteri Seçiniz"
          >
            <vs-select-item
              :key="index"
              :value="item.KOD"
              :text="item.KOD + ' - ' + item.AD"
              v-for="(item, index) in musteriler"
            />
          </vs-select>
        </div>
        <div class="vx-col sm:w-2/12 w-full">
          <label style="display: block; margin-bottom: 5px; font-size: 13px"
            >Tezgah Sayısı</label
          >
          <vs-input
            type="number"
            class="w-full"
            v-model.number="tezgahSayisi"
            :disabled="tezgahSecili"
          />
        </div>
        <div class="vx-col sm:w-2/12 w-full">
          <label style="display: block; margin-bottom: 5px; font-size: 13px"
            >Günlük Kapasite (Saat)</label
          >
          <vs-input
            type="number"
            class="w-full"
            v-model.number="gunlukKapasite"
          />
        </div>
        <div class="vx-col sm:w-2/12 w-full">
          <label style="display: block; margin-bottom: 5px; font-size: 13px"
            >OEE (%)</label
          >
          <vs-input type="number" class="w-full" v-model.number="oee" />
        </div>
      </div>
    </div>

    <!-- Özet ve Detay Tablar -->
    <div class="vx-row mt-4">
      <div class="vx-col w-full">
        <vs-tabs>
          <!-- Özet Tab -->
          <vs-tab label="Özet">
            <div class="mt-4">
              <DxDataGrid
                :data-source="dataSource"
                :columns="columns"
                height="260px"
                :word-wrap-enabled="true"
                :show-borders="true"
                :show-row-lines="true"
                :row-alternation-enabled="true"
                :allow-column-reordering="true"
                :allow-column-resizing="true"
                :column-auto-width="true"
                :remote-operations="false"
                column-resizing-mode="widget"
                :column-min-width="50"
                @cell-prepared="onCellPrepared"
              >
                <DxPaging :page-size="20" />
                <DxPager
                  :show-page-size-selector="true"
                  :allowed-page-sizes="pageSizes"
                  :show-info="true"
                />
                <DxColumnFixing :enabled="true" />
                <DxColumnChooser :enabled="false" />
                <DxGroupPanel :visible="false" />
                <DxHeaderFilter :visible="false" />
                <DxFilterRow :visible="false" />
                <DxFilterPanel :visible="false" />
                <DxGrouping :auto-expand-all="false" />
                <DxExport :enabled="true" :allow-export-selected-data="true" />
              </DxDataGrid>
            </div>
            <div class="vx-row mt-4">
              <div class="vx-col w-full"></div>
            </div>
            <!-- Kapasite Grafikleri (PNG/PDF çıktısına birlikte dahil edilecek) -->
            <div class="vx-row mt-4">
              <div class="vx-col w-full">
                <div class="mb-4" style="text-align: right">
                  <vs-button size="small" @click="downloadChartImage">
                    Grafiği PNG Olarak İndir
                  </vs-button>
                  <vs-button
                    size="small"
                    color="success"
                    class="ml-2"
                    @click="downloadChartPdf"
                  >
                    Grafiği PDF Olarak İndir
                  </vs-button>
                </div>

                <!-- Export container: kriter özeti + grafikler -->
                <div ref="kapasiteExportContainer">
                  <div
                    style="
                      background: #ffffff;
                      padding: 12px 15px;
                      border: 1px solid #e0e0e0;
                      border-radius: 4px;
                      margin-bottom: 12px;
                    "
                  >
                    <div
                      style="
                        display: flex;
                        justify-content: space-between;
                        align-items: baseline;
                        gap: 12px;
                        flex-wrap: wrap;
                      "
                    >
                      <h3 style="margin: 0; font-size: 15px; font-weight: 600">
                        Çalıştırılan Kriterler
                      </h3>
                      <div style="font-size: 12px; color: #666">
                        Oluşturma: {{ exportCreatedAtText }}
                      </div>
                    </div>

                    <div
                      style="
                        margin-top: 10px;
                        display: grid;
                        grid-template-columns: repeat(3, minmax(0, 1fr));
                        gap: 6px 14px;
                        font-size: 12px;
                        color: #333;
                      "
                    >
                      <div><b>Sip. Tarih:</b> {{ siparisTarihAralikText }}</div>
                      <div><b>Dönem:</b> {{ donemText }}</div>
                      <div><b>Tezgah Grubu:</b> {{ seciliTezgahGrupText || "-" }}</div>
                      <div><b>Tezgah:</b> {{ seciliTezgahText || "-" }}</div>
                      <div><b>Müşteri:</b> {{ selectedMusteri || "-" }}</div>
                      <div><b>Tezgah Sayısı:</b> {{ tezgahSayisi }}</div>
                      <div><b>Günlük Kapasite:</b> {{ gunlukKapasite }} saat</div>
                      <div><b>OEE:</b> {{ oee }} %</div>
                      <div style="grid-column: span 2">
                        <b>Mamül Stokları:</b>
                        {{ mamulStoklariniDikkateAl ? "Dikkate alındı" : "Dikkate alınmadı" }}
                      </div>
                    </div>
                  </div>

                  <!-- Kapasite İhtiyaç Planı -->
                  <div
                    style="
                      background: #ffffff;
                      padding: 15px;
                      border: 1px solid #e0e0e0;
                      border-radius: 4px;
                    "
                  >
                    <h3
                      style="
                        text-align: center;
                        margin: 0;
                        font-size: 18px;
                        font-weight: 600;
                      "
                    >
                      Kapasite İhtiyaç Planı
                    </h3>
                    <div
                      style="
                        text-align: center;
                        margin-top: 5px;
                        margin-bottom: 10px;
                        font-size: 13px;
                        color: #555;
                      "
                    >
                      {{
                        seciliTezgahText
                          ? seciliTezgahGrupText + " / " + seciliTezgahText
                          : seciliTezgahGrupText
                      }}
                    </div>
                    <vue-apex-charts
                      type="bar"
                      height="600"
                      :options="chart.chartOptions"
                      :series="chart.series"
                    />
                  </div>

                  <!-- Yüzdesel Karşılaştırma Grafiği -->
                  <div
                    style="
                      background: #ffffff;
                      padding: 15px;
                      border: 1px solid #e0e0e0;
                      border-radius: 4px;
                      margin-top: 20px;
                    "
                  >
                    <h3
                      style="
                        text-align: center;
                        margin: 0;
                        font-size: 16px;
                        font-weight: 600;
                      "
                    >
                      Kapasite Kullanım Oranı (Net Kapasite = %100)
                    </h3>
                    <div
                      style="
                        text-align: center;
                        margin-top: 5px;
                        margin-bottom: 10px;
                        font-size: 13px;
                        color: #555;
                      "
                    >
                      Her dönem için Kapasite İhtiyacı / Net Kapasite oranı
                      gösterilmektedir. %100 üzeri alanlar kapasitenin yetersiz
                      olduğu dönemlerdir.
                    </div>
                    <vue-apex-charts
                      type="bar"
                      height="350"
                      :options="chartPercent.chartOptions"
                      :series="chartPercent.series"
                    />
                  </div>
                </div>
              </div>
            </div>
          </vs-tab>
          <!-- Detay Tab -->
          <vs-tab label="Detay">
            <div class="mt-4">
              <DxDataGrid
                :data-source="detailDataSource"
                :columns="detailColumns"
                height="60vh"
                :word-wrap-enabled="true"
                :show-borders="true"
                :show-row-lines="true"
                :row-alternation-enabled="true"
                :allow-column-reordering="true"
                :allow-column-resizing="true"
                :column-auto-width="true"
                :remote-operations="false"
                column-resizing-mode="widget"
                :column-min-width="50"
                width="100%"
              >
                <DxPaging :page-size="20" />
                <DxPager
                  :show-page-size-selector="true"
                  :allowed-page-sizes="pageSizes"
                  :show-info="true"
                />
                <DxColumnFixing :enabled="true" />
                <DxColumnChooser :enabled="false" />
                <DxGroupPanel :visible="true" />
                <DxHeaderFilter :visible="true" />
                <DxFilterRow :visible="true" />
                <DxFilterPanel :visible="true" />
                <DxGrouping :auto-expand-all="true" />
                <DxExport :enabled="true" :allow-export-selected-data="true" />
              </DxDataGrid>
            </div>
          </vs-tab>
        </vs-tabs>
      </div>
    </div>

    <!-- Sipariş Detay Popup -->
    <DxPopup
      :visible="siparisDetayVisible"
      :show-title="true"
      :title="siparisDetayTitle || 'Sipariş Detayı'"
      width="80%"
      height="auto"
      :drag-enabled="true"
      :hide-on-outside-click="false"
      @hiding="siparisDetayVisible = false"
    >
      <div style="padding: 10px">
        <DxDataGrid
          :data-source="siparisDetayRows"
          :columns="siparisDetayColumns"
          :show-borders="true"
          :row-alternation-enabled="true"
          :allow-column-resizing="true"
          :word-wrap-enabled="true"
          height="55vh"
          column-resizing-mode="widget"
        >
          <DxFilterRow :visible="true" />
          <DxHeaderFilter :visible="true" />
          <DxFilterPanel :visible="true" />
          <DxPager :show-page-size-selector="true" :show-info="true" />
          <DxExport :enabled="true" :allow-export-selected-data="false" />
        </DxDataGrid>
      </div>
    </DxPopup>
  </div>
</template>

<script>
import DatePicker from "vue2-datepicker";
import "vue2-datepicker/index.css";
import "vue2-datepicker/locale/tr";
import VueApexCharts from "vue-apexcharts";
import jsPDF from "jspdf";
import html2canvas from "html2canvas";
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
} from "devextreme-vue/data-grid";
import DxPopup from "devextreme-vue/popup";
import DataSource from "devextreme/data/data_source";
import ArrayStore from "devextreme/data/array_store";
import moment from "moment";

export default {
  name: "KapasiteRaporu",
  components: {
    datepicker: DatePicker,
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
    DxPopup,
    VueApexCharts,
  },
  data() {
    return {
      siparisTarihiBaslangic: null,
      siparisTarihiBitis: null,
      donem: "H",
      selectedTezgahGrup: null,
      selectedTezgah: null,
      selectedMusteri: null,
      tezgahGruplari: [],
      tezgahlar: [],
      musteriler: [],
      tezgahSayisi: 6,
      gunlukKapasite: 21,
      oee: 85,
      mamulStoklariniDikkateAl: false,
      // vue2-datepicker format: DD = gün, MM = ay, YYYY = yıl
      format: "DD.MM.YYYY",
      dataSource: new DataSource({
        store: new ArrayStore({
          data: [],
        }),
      }),
      columns: [],
      detailDataSource: new DataSource({
        store: new ArrayStore({
          data: [],
        }),
      }),
      detailColumns: [],
      pageSizes: [20, 50, 100, 200, 500],
      siparisDetayVisible: false,
      siparisDetayTitle: "",
      siparisDetayRows: [],
      siparisDetayColumns: [
        { dataField: "SIPNO", caption: "Sipariş No" },
        { dataField: "KOD", caption: "Kod" },
        { dataField: "AD", caption: "Açıklama" },
        { dataField: "TESTAR", caption: "Tarih" },
        { dataField: "BAKIYE", caption: "Bakiye" },
      ],
      chart: {
        series: [],
        chartOptions: {
          chart: {
            toolbar: { show: false },
          },
          colors: ["#28C76F", "#EA5455", "#00CFE8"],
          plotOptions: {
            bar: {
              horizontal: false,
              columnWidth: "60%",
              dataLabels: {
                position: "center",
              },
            },
          },
          dataLabels: {
            enabled: true,
            style: {
              colors: ["#ffffff"],
              fontSize: "10px",
              fontWeight: "bold",
            },
            formatter(val) {
              if (val === null || val === undefined) return "";
              const num = Number(val);
              if (!num) return "";
              return num;
            },
          },
          stroke: {
            show: true,
            width: 1,
            colors: ["transparent"],
          },
          xaxis: {
            categories: [],
            title: { text: "Dönemler" },
          },
          yaxis: {
            title: { text: "(Saat)" },
          },
          legend: {
            position: "bottom",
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
      chartPercent: {
        series: [],
        chartOptions: {
          chart: {
            toolbar: { show: false },
            stacked: true,
          },
          colors: ["#28C76F", "#EA5455"], // yeşil: %100'e kadar, kırmızı: %100 üzeri
          plotOptions: {
            bar: {
              horizontal: false,
              columnWidth: "60%",
            },
          },
          dataLabels: {
            enabled: true,
            style: {
              colors: ["#000000"],
              fontSize: "10px",
              fontWeight: "bold",
            },
            // Her barın ortasında toplam yüzde değeri gözüksün (yeşil + kırmızı)
            formatter(val, { dataPointIndex, w }) {
              const green =
                (w &&
                  w.globals &&
                  w.globals.series[0] &&
                  w.globals.series[0][dataPointIndex]) ||
                0;
              const red =
                (w &&
                  w.globals &&
                  w.globals.series[1] &&
                  w.globals.series[1][dataPointIndex]) ||
                0;
              const total = Math.round(green + red);
              if (!total) return "";
              return total + " %";
            },
          },
          stroke: {
            show: true,
            width: 1,
            colors: ["transparent"],
          },
          xaxis: {
            categories: [],
            title: { text: "Dönemler" },
          },
          yaxis: {
            title: { text: "Kapasite Kullanım Oranı (%)" },
            min: 0,
          },
          legend: {
            position: "bottom",
          },
          tooltip: {
            y: {
              formatter(val, { seriesIndex, dataPointIndex, w }) {
                // Toplam oran = yeşil (0. seri) + kırmızı (1. seri)
                const green =
                  (w &&
                    w.globals &&
                    w.globals.series[0] &&
                    w.globals.series[0][dataPointIndex]) ||
                  0;
                const red =
                  (w &&
                    w.globals &&
                    w.globals.series[1] &&
                    w.globals.series[1][dataPointIndex]) ||
                  0;
                const total = Math.round(green + red);
                if (!total) return "";
                const durum = total > 100 ? "Yetersiz" : "Yeterli";
                return `${total} % (${durum})`;
              },
            },
          },
        },
      },
    };
  },
  mounted() {
    this.getTezgahGruplari();
    this.getTezgahList();
    this.getMusteriler();
  },
  computed: {
    exportCreatedAtText() {
      return moment().format("DD.MM.YYYY HH:mm");
    },
    tezgahSecili() {
      return !!(this.selectedTezgah && String(this.selectedTezgah).trim());
    },
    seciliTezgahGrupText() {
      const item = this.tezgahGruplari.find(
        (x) => x.KOD === this.selectedTezgahGrup
      );
      if (item) {
        if (item.AD) {
          return item.KOD + " - " + item.AD;
        }
        return item.KOD;
      }
      return this.selectedTezgahGrup || "";
    },
    seciliTezgahText() {
      const item = this.tezgahlar.find((x) => x.KOD === this.selectedTezgah);
      if (item) {
        if (item.AD) {
          return item.KOD + " - " + item.AD;
        }
        return item.KOD;
      }
      return this.selectedTezgah || "";
    },
    siparisTarihAralikText() {
      const b = this.siparisTarihiBaslangic
        ? moment(this.siparisTarihiBaslangic).format("DD.MM.YYYY")
        : "";
      const e = this.siparisTarihiBitis
        ? moment(this.siparisTarihiBitis).format("DD.MM.YYYY")
        : "";
      if (!b && !e) return "-";
      return `${b || "-"} - ${e || "-"}`;
    },
    donemText() {
      return this.donem === "A" ? "Aylık" : "Haftalık";
    },
  },
  watch: {
    selectedTezgah(val) {
      if (val && String(val).trim()) {
        this.tezgahSayisi = 1;
      }
    },
  },
  methods: {
    onCellPrepared(e) {
      if (
        e.rowType === "header" &&
        e.column &&
        !e.column.command &&
        e.column.dataField !== "Aciklama"
      ) {
        const cell = e.cellElement;

        const button = document.createElement("button");
        button.type = "button";
        button.textContent = "Detay";
        button.style.marginLeft = "4px";
        button.style.padding = "2px 6px";
        button.style.fontSize = "11px";

        button.addEventListener("click", () => {
          const caption = (e.column.caption || "").toString();
          const isBakiye = caption.toLowerCase().includes("bakiye");

          const metin1 = this.donem; // H veya A
          const metin2 = isBakiye ? "B" : "";

          let metin3 = "";
          if (isBakiye) {
            // Bakiye sütunu: kriterdeki sipariş başlangıç tarihi
            metin3 = this.siparisTarihiBaslangic
              ? moment(this.siparisTarihiBaslangic).format("DD/MM/YYYY")
              : "";
          } else {
            // Diğer sütunlarda: sütunun tarih başlığı
            metin3 = caption;
          }

          this.KapasiteRaporuSipListele(metin1, metin2, metin3);
        });

        cell.appendChild(button);
      }
    },
    async KapasiteRaporuSipListele(metin1, metin2, metin3) {
      const kriterler = {
        metin1: metin1 || "",
        metin2: metin2 || "",
        metin3: metin3,
        queryKey: "KapasiteRaporuSipListele",
      };

      this.$vs.loading();

      await this.$http
        .post("v1/Dynamic/GetQueryReplaceData", kriterler)
        .then((response) => {
          if (response.status == 200) {
            const satirlar = JSON.parse(response.data.data.dataJson);
            console.log("KapasiteRaporuSipListele sonucu:", satirlar);

            this.siparisDetayRows = satirlar || [];
            this.siparisDetayTitle = metin3
              ? `Sipariş Detayı - ${metin3}`
              : "Sipariş Detayı";
            this.siparisDetayVisible = true;

            this.$vs.loading.close();
          }
        })
        .catch((error) => {
          this.$vs.loading.close();
          this.$vs.notify({
            title: "Hata",
            text: error.response.data.Message,
            color: "red",
            position: "top-center",
          });
        });
    },
    async getTezgahGruplari() {
      this.$vs.loading();
      const kriterler = {
        queryKey: "KapasiteRaporuTzgGrupList",
      };
      await this.$http
        .post("v1/Dynamic/GetQueryReplaceData", kriterler)
        .then((response) => {
          if (response.status == 200) {
            this.tezgahGruplari = JSON.parse(response.data.data.dataJson);

            // Varsayılan olarak CNC seç
            const cnc = this.tezgahGruplari.find(
              (x) => x.KOD && x.KOD.trim() === "CNC"
            );
            if (cnc) {
              this.selectedTezgahGrup = cnc.KOD;
            }

            this.$vs.loading.close();
          }
        })
        .catch((error) => {
          this.$vs.loading.close();
          this.$vs.notify({
            title: "Hata",
            text: error.response.data.Message,
            color: "red",
            position: "top-center",
          });
        });
    },
    filterTezgahGrup(item, searchText) {
      if (!searchText) return true;
      const search = searchText.toLowerCase();
      const kod = (item.KOD || item.ID || "").toString().toLowerCase();
      const ad = (item.AD || item.NAME || "").toString().toLowerCase();
      return kod.includes(search) || ad.includes(search);
    },
    filterTezgah(item, searchText) {
      if (!searchText) return true;
      const search = searchText.toLowerCase();
      const kod = (item.KOD || item.ID || "").toString().toLowerCase();
      const ad = (item.AD || item.NAME || "").toString().toLowerCase();
      return kod.includes(search) || ad.includes(search);
    },
    async getTezgahList() {
      const kriterler = {
        queryKey: "Uts2TumTezgahList",
      };
      await this.$http
        .post("v1/Dynamic/GetQueryReplaceData", kriterler)
        .then((response) => {
          if (response.status == 200) {
            this.tezgahlar = JSON.parse(response.data.data.dataJson || "[]");
          }
        })
        .catch((error) => {
          this.$vs.notify({
            title: "Hata",
            text: error.response
              ? error.response.data.Message || error.response.data
              : "Tezgah listesi alınamadı",
            color: "red",
            position: "top-center",
          });
        });
    },
    async getMusteriler() {
      const kriterler = {
        queryKey: "KapasiteRaporuCariList",
      };
      await this.$http
        .post("v1/Dynamic/GetQueryReplaceData", kriterler)
        .then((response) => {
          if (response.status == 200) {
            this.musteriler = JSON.parse(response.data.data.dataJson);
          }
        })
        .catch((error) => {
          this.$vs.notify({
            title: "Hata",
            text: error.response.data.Message,
            color: "red",
            position: "top-center",
          });
        });
    },
    async listele() {
      if (!this.selectedTezgahGrup) {
        this.$vs.notify({
          title: "Uyarı",
          text: "Tezgah Grubu seçimi zorunludur",
          color: "warning",
          position: "top-center",
        });
        return;
      }
      if (!this.donem) {
        this.$vs.notify({
          title: "Uyarı",
          text: "Dönem seçimi zorunludur",
          color: "warning",
          position: "top-center",
        });
        return;
      }

      this.$vs.loading();

      const tzgKod = (this.selectedTezgah || "").toString().trim();
      if (tzgKod) this.tezgahSayisi = 1;

      var json = {
        TEZGAHGRUP: this.selectedTezgahGrup,
        TZGKOD: tzgKod,
        TARIH1: this.siparisTarihiBaslangic
          ? moment(this.siparisTarihiBaslangic).format("YYYY/MM/DD")
          : "",
        TARIH2: this.siparisTarihiBitis
          ? moment(this.siparisTarihiBitis).format("YYYY/MM/DD")
          : "",
        DONEM: this.donem,
        MUSTERI: this.selectedMusteri || "",
        GUNLUK_KAPASITE: this.gunlukKapasite
          ? parseInt(this.gunlukKapasite)
          : 0,
        TEZGAHSAYISI: tzgKod
          ? 1
          : this.tezgahSayisi
            ? parseInt(this.tezgahSayisi)
            : 0,
        OEE: this.oee ? parseInt(this.oee) : 0,
        STOK: this.mamulStoklariniDikkateAl ? 1 : 0,
      };

      var jsonconvert = JSON.stringify(json);
      var request = {
        FunctionName: "d7kRun",
        MacroName: "D7KSUP007",
        JsonParams: jsonconvert,
        MacroKey: "KapasiteRaporuListele",
      };

      await this.$http
        .post("Com/RunMacroWithAuth", request)
        .then((response0) => {
          if (response0.status === 200 && response0.data) {
            let parsedData = null;
            try {
              // Backend'den gelen veriyi parse et
              const raw = response0.data.data;

              // Eğer string ise parse et, değilse direkt kullan
              if (typeof raw === "string") {
                parsedData = JSON.parse(raw);
              } else {
                parsedData = raw;
              }
            } catch (e) {
              console.error("KapasiteRaporu parse hatası:", e);
              this.$vs.loading.close();
              this.$vs.notify({
                title: "Hata",
                text: "Veri parse edilemedi: " + e.message,
                color: "danger",
                position: "top-center",
              });
              return;
            }

            // Ozet ve Detay verilerini ayır
            const ozetData =
              parsedData && parsedData.data && parsedData.data.Ozet
                ? parsedData.data.Ozet
                : [];
            const detayData =
              parsedData && parsedData.data && parsedData.data.Detay
                ? parsedData.data.Detay
                : [];

            // ÖZET TABLOSU İŞLEMLERİ
            if (!ozetData || ozetData.length === 0) {
              this.columns = [];
              this.dataSource = new DataSource({
                store: new ArrayStore({ data: [] }),
              });
              this.chart.series = [];
              this.chartPercent.series = [];
            } else {
              // 0. index: başlık satırı, diğerleri veri satırları
              const headerRow = ozetData[0];
              const dataRows = ozetData.slice(1);

              // Kolon anahtarlarını sıraya sok (Aciklama, D1..D52)
              const allKeys = Object.keys(headerRow);
              const valueKeysSorted = allKeys
                .filter((k) => k !== "Aciklama")
                .sort((a, b) => {
                  const na = parseInt(a.replace(/\D/g, "")) || 0;
                  const nb = parseInt(b.replace(/\D/g, "")) || 0;
                  return na - nb;
                });
              const orderedKeys = ["Aciklama", ...valueKeysSorted];

              // Grid kolonlarını oluştur
              this.columns = orderedKeys.map((key) => ({
                dataField: key,
                caption: headerRow[key] || key,
                allowSorting: false,
                allowFiltering: false,
                width: key === "Aciklama" ? 180 : undefined,
              }));

              // Grid satırları: 1., 2., 3., 4. satırlar (Brüt Kapasite, Net Kapasite, Kapasite İhtiyacı, Kapasite - İhtiyaç Farkı)
              this.dataSource = new DataSource({
                store: new ArrayStore({
                  key: "Aciklama",
                  data: dataRows,
                }),
              });
              this.dataSource.reload();

              // Grafik verilerini hazırla
              const valueKeys = valueKeysSorted;
              // X ekseni: 0. satırdaki dönem başlıkları
              const categories = valueKeys.map((k) => headerRow[k]);

              // X ekseni başlığı: Dönemler + sipariş tarih aralığı
              const baslangicText = this.siparisTarihiBaslangic
                ? moment(this.siparisTarihiBaslangic).format("DD.MM.YYYY")
                : "";
              const bitisText = this.siparisTarihiBitis
                ? moment(this.siparisTarihiBitis).format("DD.MM.YYYY")
                : "";
              let xAxisTitle = "Dönemler";
              if (baslangicText || bitisText) {
                xAxisTitle += " (" + baslangicText + " - " + bitisText + ")";
              }

              this.chart.chartOptions = {
                ...this.chart.chartOptions,
                xaxis: {
                  ...(this.chart.chartOptions.xaxis || {}),
                  categories,
                  title: { text: xAxisTitle },
                  labels: {
                    ...(this.chart.chartOptions.xaxis
                      ? this.chart.chartOptions.xaxis.labels || {}
                      : {}),
                    show: true,
                    rotate: -90,
                    trim: false,
                    hideOverlappingLabels: false,
                    minHeight: 80,
                  },
                },
              };

              // 1: Brüt Kapasite, 2: Net Kapasite, 3: Kapasite İhtiyacı
              const series = [];
              if (dataRows[0]) {
                series.push({
                  name: dataRows[0].Aciklama || "Brüt Kapasite",
                  data: valueKeys.map((k) => Number(dataRows[0][k]) || 0),
                });
              }
              if (dataRows[1]) {
                series.push({
                  name: dataRows[1].Aciklama || "Net Kapasite",
                  data: valueKeys.map((k) => Number(dataRows[1][k]) || 0),
                });
              }
              if (dataRows[2]) {
                series.push({
                  name: dataRows[2].Aciklama || "Kapasite İhtiyacı",
                  data: valueKeys.map((k) => Number(dataRows[2][k]) || 0),
                });
              }
              this.chart.series = series;

              // Net Kapasite ve Kapasite İhtiyacı arasındaki farkı yüzde olarak hesapla
              // Net Kapasiteyi %100 kabul ederek, Kapasite İhtiyacı / Net Kapasite * 100
              // Barın 0-100 arası kısmı yeşil, 100 üzeri kısmı kırmızı olacak şekilde
              const greenData = []; // 0 - 100 arası (veya toplamın 100'e kadar olan kısmı)
              const redData = []; // 100 üzeri kısım
              if (dataRows[1] && dataRows[2]) {
                valueKeys.forEach((k) => {
                  const net = Number(dataRows[1][k]) || 0;
                  const ihtiyac = Number(dataRows[2][k]) || 0;
                  if (net > 0) {
                    const oran = (ihtiyac / net) * 100;
                    const greenPart = Math.min(oran, 100);
                    const redPart = oran > 100 ? oran - 100 : 0;
                    greenData.push(Math.round(greenPart));
                    redData.push(Math.round(redPart));
                  } else {
                    greenData.push(0);
                    redData.push(0);
                  }
                });
              }

              this.chartPercent.chartOptions = {
                ...this.chartPercent.chartOptions,
                xaxis: {
                  ...(this.chartPercent.chartOptions.xaxis || {}),
                  categories,
                  title: { text: "Dönemler" },
                },
              };
              this.chartPercent.series = [
                {
                  name: "%100 Altı Kapasite Kullanımı",
                  data: greenData,
                },
                {
                  name: "%100 Üzeri Kapasite Kullanımı",
                  data: redData,
                },
              ];
            }

            // DETAY TABLOSU İŞLEMLERİ
            if (!detayData || detayData.length === 0) {
              this.detailColumns = [];
              this.detailDataSource = new DataSource({
                store: new ArrayStore({ data: [] }),
              });
            } else {
              // Detay kolonlarını oluştur
              this.detailColumns = [
                {
                  dataField: "Kod",
                  caption: "Kod",
                  allowSorting: true,
                  allowFiltering: true,
                  allowHeaderFiltering: true,
                  width: 200,
                },
                {
                  dataField: "Ad",
                  caption: "Ad",
                  allowSorting: true,
                  allowFiltering: true,
                  allowHeaderFiltering: true,
                },
                {
                  dataField: "Miktar",
                  caption: "Miktar",
                  allowSorting: true,
                  allowFiltering: true,
                  allowHeaderFiltering: true,
                  dataType: "number",
                  width: 150,
                },
                {
                  dataField: "BrSure",
                  caption: "Birim Süre(sn)",
                  allowSorting: true,
                  allowFiltering: true,
                  allowHeaderFiltering: true,
                  width: 150,
                },
                {
                  dataField: "TopSure",
                  caption: "Toplam Süre(saat)",
                  allowSorting: true,
                  allowFiltering: true,
                  allowHeaderFiltering: true,
                  dataType: "number",
                  width: 150,
                  format: {
                    type: "fixedPoint",
                    precision: 2,
                  },
                },
              ];

              // Detay grid satırlarını oluştur
              this.detailDataSource = new DataSource({
                store: new ArrayStore({
                  data: detayData,
                }),
              });
              this.detailDataSource.reload();
            }

            this.$vs.loading.close();
          } else {
            this.$vs.loading.close();
            this.$vs.notify({
              title: "Hata",
              text:
                response0.data && response0.data.message
                  ? response0.data.message
                  : "İşlem sırasında bir hata oluştu.",
              color: "red",
              position: "top-center",
            });
          }
        })
        .catch((error) => {
          this.$vs.loading.close();
          this.$vs.notify({
            title: "Hata",
            text: error.response
              ? error.response.data.message
              : "Bir hata oluştu",
            color: "red",
            position: "top-center",
          });
        });
    },
    async downloadChartImage() {
      this.$vs.loading();
      const el = this.$refs.kapasiteExportContainer;
      if (!el) return;
      try {
        const canvas = await html2canvas(el, {
          scale: 2,
          useCORS: true,
          backgroundColor: "#ffffff",
        });
        const link = document.createElement("a");
        link.href = canvas.toDataURL("image/png");
        link.download = `kapasite_raporu_${moment().format("YYYYMMDD_HHmm")}.png`;
        link.click();
        this.$vs.loading.close();
      } catch (e) {
        console.error("Grafik PNG indirilirken hata:", e);
        this.$vs.loading.close();
        this.$vs.notify({
          title: "Hata",
          text: "Bir hata oluştu",
          color: "red",
          position: "top-center",
        });
      }
    },
    async downloadChartPdf() {
      this.$vs.loading();
      const el = this.$refs.kapasiteExportContainer;
      if (!el) return;
      try {
        const canvas = await html2canvas(el, {
          scale: 2,
          useCORS: true,
          backgroundColor: "#ffffff",
        });
        const imgData = canvas.toDataURL("image/png");
        const pdf = new jsPDF("landscape", "mm", "a4");
        const pageWidth = pdf.internal.pageSize.getWidth();
        const pageHeight = pdf.internal.pageSize.getHeight();

        // Görseli sayfaya sığdırırken çok uzunsa çok sayfaya böl
        const imgWidth = pageWidth;
        const imgHeight = (canvas.height * imgWidth) / canvas.width;
        let heightLeft = imgHeight;
        let position = 0;

        pdf.addImage(imgData, "PNG", 0, position, imgWidth, imgHeight);
        heightLeft -= pageHeight;

        while (heightLeft > 0) {
          position = heightLeft - imgHeight; // negatif offset ile alttan devam
          pdf.addPage();
          pdf.addImage(imgData, "PNG", 0, position, imgWidth, imgHeight);
          heightLeft -= pageHeight;
        }

        pdf.save(`kapasite_raporu_${moment().format("YYYYMMDD_HHmm")}.pdf`);
        this.$vs.loading.close();
      } catch (e) {
        console.error("Grafik PDF indirilirken hata:", e);
        this.$vs.loading.close();
        this.$vs.notify({
          title: "Hata",
          text: "Bir hata oluştu",
          color: "red",
          position: "top-center",
        });
      }
    },
  },
};
</script>
