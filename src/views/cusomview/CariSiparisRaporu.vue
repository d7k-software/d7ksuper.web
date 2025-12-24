<template>
  <div class="p-4">
    <div class="kriter-alani p-4 mb-4" style="background-color: #f5f5f5; border-radius: 8px;">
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
        <div class="vx-col w-full sm:w-5/12">
          <label>Cari (Opsiyonel)</label>
          <v-select
            label="AD"
            :filterable="false"
            :options="cariler"
            v-model="secilenCari"
            :getOptionLabel="(cari) => cari.AD"
            @search="cariAra"
            placeholder="Cari seçiniz..."
          >
            <template slot="no-options">Cari ara..</template>
            <template slot="option" slot-scope="option">
              <div class="d-center">{{ option["KOD"] }} - {{ option["AD"] }}</div>
            </template>
            <template slot="selected-option" slot-scope="option">
              <div class="selected d-center">{{ option["KOD"] }} - {{ option["AD"] }}</div>
            </template>
          </v-select>
        </div>
        <div class="vx-col w-full sm:w-2/12">
          <label>Durum</label>
          <vs-select
            autocomplete
            class="w-full"
            v-model="secilenDurum"
            placeholder="Durum seçiniz..."
          >
            <vs-select-item
              :key="index"
              :value="item.value"
              :text="item.text"
              v-for="(item, index) in durumListesi"
            />
          </vs-select>
        </div>
        <div class="vx-col w-full sm:w-1/12 mt-6">
          <vs-button class="w-full" @click="listele">Listele</vs-button>
        </div>
      </div>
    </div>

    <b-tabs>
      <b-tab title="Rapor">
        <div class="vx-row mt-4">
          <!-- Özet İstatistikler -->
          <div class="vx-col w-full sm:w-1/4 mb-4">
            <vx-card>
              <div class="text-center">
                <h3 class="mb-2">Toplam Sipariş</h3>
                <h2 class="text-primary">{{ toplamSiparis }}</h2>
              </div>
            </vx-card>
          </div>
          <div class="vx-col w-full sm:w-1/4 mb-4">
            <vx-card>
              <div class="text-center">
                <h3 class="mb-2">Toplam Tutar</h3>
                <h2 class="text-success">{{ formatParaBirimi(toplamTutar) }}</h2>
              </div>
            </vx-card>
          </div>
          <div class="vx-col w-full sm:w-1/4 mb-4">
            <vx-card>
              <div class="text-center">
                <h3 class="mb-2">Toplam Miktar</h3>
                <h2 class="text-warning">{{ formatMiktar(toplamMiktar) }}</h2>
              </div>
            </vx-card>
          </div>
          <div class="vx-col w-full sm:w-1/4 mb-4">
            <vx-card>
              <div class="text-center">
                <h3 class="mb-2">Kalan Miktar</h3>
                <h2 class="text-danger">{{ formatMiktar(kalanMiktar) }}</h2>
              </div>
            </vx-card>
          </div>

          <!-- Durum Bazında Dağılım -->
          <div class="vx-col w-full sm:w-1/2 mb-4">
            <vx-card title="Durum Bazında Dağılım">
              <vue-apex-charts
                :key="chartKey"
                type="pie"
                height="395"
                :options="durumChartOptions"
                :series="durumChartSeries"
              />
            </vx-card>
          </div>

          <!-- Cari Bazında Toplam Tutar (Top 5) -->
          <div class="vx-col w-full sm:w-1/2 mb-4">
            <vx-card title="Cari Bazında Toplam Tutar (Top 5)">
              <vue-apex-charts
                :key="chartKey"
                type="bar"
                height="350"
                :options="cariChartOptions"
                :series="cariChartSeries"
              />
            </vx-card>
          </div>

          <!-- Tarih Bazında Sipariş Sayısı -->
          <div class="vx-col w-full mb-4">
            <vx-card title="Tarih Bazında Sipariş Sayısı">
              <vue-apex-charts
                :key="chartKey"
                type="line"
                height="350"
                :options="tarihChartOptions"
                :series="tarihChartSeries"
              />
            </vx-card>
          </div>
        </div>
      </b-tab>
      <b-tab title="Tablo" @click="onTabloTabClick">
        <div class="vx-row mt-4">
          <div class="vx-col w-full">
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
          :column-min-width="50"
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
          <DxGrouping :auto-expand-all="true" />
          <DxExport :enabled="true" :allow-export-selected-data="true" />
          <DxColumn
            :width="130"
            data-field="SiparisTarihi"
            caption="Sipariş Tarihi"
            :allow-editing="false"
            data-type="datetime"
            format="dd/MM/yyyy"
          />
          <DxColumn
            :width="150"
            data-field="EvrakDurumu"
            caption="Evrak Durumu"
            :allow-editing="false"
            cellTemplate="evrakDurumuTemplate"
          />
          
          <template #evrakDurumuTemplate="{ data }">
            <b-badge
              v-if="data.data.EvrakDurumu === 'Bekleyen'"
              variant="warning"
            >
              Bekleyen
            </b-badge>
            <b-badge
              v-else-if="data.data.EvrakDurumu === 'Sevk Emri verilmiş'"
              variant="primary"
            >
              Sevk Emri verilmiş
            </b-badge>
            <b-badge
              v-else-if="data.data.EvrakDurumu === 'Sevk Edilmiş'"
              variant="success"
            >
              Sevk Edilmiş
            </b-badge>
            <span v-else>{{ data.data.EvrakDurumu || '-' }}</span>
          </template>
          <DxColumn :width="120" data-field="CariKodu" caption="Cari Kodu" :allow-editing="false" />
          <DxColumn  :min-width="300" data-field="CariUnvan" caption="Cari Ünvan" :allow-editing="false" />
          <DxColumn :width="120" data-field="SiparisNo" caption="Sipariş No" :allow-editing="false" />
          
        
          <DxColumn
            :width="130"
            data-field="ToplamNetTutar"
            caption="Toplam Net Tutar"
            :allow-editing="false"
            data-type="number"
            format="#,##0.00"
            alignment="right"
          />
        
          
          <DxColumn :width="150" data-field="SonSevkNo" caption="İrsaliye No" :allow-editing="false" />
          <DxColumn
            :width="130"
            data-field="SonSevkTarihi"
            caption="Sevk Tarihi"
            :allow-editing="false"
            data-type="datetime"
            format="dd/MM/yyyy"
          />
          <DxColumn
            :width="120"
            data-field="FaturaEvrakAdedi"
            caption="Fatura Evrak Adedi"
            :allow-editing="false"
            data-type="number"
            alignment="right"
          />
          <DxColumn :width="150" data-field="SonFaturaNo" caption="Fatura No" :allow-editing="false" />
          <DxColumn
            :width="120"
            data-field="SonFaturaTarihi"
            caption="Fatura Tarihi"
            :allow-editing="false"
            data-type="datetime"
            format="dd/MM/yyyy"
          />
          <DxColumn
            :width="120"
            :fixed="true"
            caption="İşlemler"
            fixedPosition="right"
            cellTemplate="islemlerTemplate"
            :allow-editing="false"
          />
          
          <template #islemlerTemplate="{ data }">
            <div class="vx-row"  >
              <div class="vx-col w-1/2">
                <vx-tooltip text="Sipariş Detay" style="text-align: center; margin: auto">
                  <vs-button
                    color="success"
                    @click="siparisDetay(data.data)"
                    style="
                      padding: 0.15rem 2rem !important;
                      padding-left: 0px !important;
                      width: 40px;
                    "
                  >
                    <vs-avatar
                      style="height: 100%"
                      icon-pack="feather"
                      icon="icon-search"
                    />
                  </vs-button>
                </vx-tooltip>
              </div>
              <div class="vx-col w-1/2" v-if="data.data.SonFaturaNo">
                <vx-tooltip text="Fatura Detay" style="text-align: center; margin: auto">
                  <vs-button
                    color="warning"
                    @click="faturaDetay(data.data)"
                    style="
                      padding: 0.15rem 2rem !important;
                      padding-left: 0px !important;
                      width: 40px;
                    "
                  >
                    <vs-avatar
                      style="height: 100%"
                      icon-pack="feather"
                      icon="icon-search"
                    />
                  </vs-button>
                </vx-tooltip>
              </div>
            </div>
          </template>
       
            </DxDataGrid>
          </div>
        </div>
      </b-tab>
    </b-tabs>

    <!-- Sipariş Detay Popup -->
    <vs-popup
      fullscreen
      class="holamundo"
      :title="`Sipariş Detay - ${seciliSiparisNo || ''}`"
      :active.sync="siparisDetayPopup"
      style="z-index: 9 !important"
    >
      <div class="vx-row" style="z-index: 9 !important">
        <div class="vx-col w-full" style="z-index: 9 !important">
          <DxDataGrid
            :data-source="siparisDetayDataSource"
            height="calc(100vh - 150px)"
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
          >
            <DxPaging :page-size="50" />
            <DxPager
              :show-page-size-selector="true"
              :allowed-page-sizes="[20, 50, 100, 200]"
              :show-info="true"
            />
            <DxColumnFixing :enabled="true" />
            <DxColumnChooser :enabled="true" />
            <DxHeaderFilter :visible="true" />
            <DxFilterRow :visible="true" />
            <DxFilterPanel :visible="true" />
            <DxExport :enabled="true" :allow-export-selected-data="true" />
            
            <DxColumn :width="120" data-field="StokKodu" caption="Stok Kodu" :allow-editing="false" />
            <DxColumn :width="300" data-field="StokAdi" caption="Stok Adı" :allow-editing="false" />
            <DxColumn
              :width="120"
              data-field="SiparisMiktar"
              caption="Sipariş Miktar"
              :allow-editing="false"
              data-type="number"
              format="#,##0"
              alignment="right"
            />
            <DxColumn
              :width="120"
              data-field="BirimFiyat"
              caption="Birim Fiyat"
              :allow-editing="false"
              data-type="number"
              format="#,##0.00"
              alignment="right"
            />
            <DxColumn
              :width="130"
              data-field="SatirNetTutar"
              caption="Satır Net Tutar"
              :allow-editing="false"
              data-type="number"
              format="#,##0.00"
              alignment="right"
            />
            <DxColumn
              :width="130"
              data-field="SevkEdilenMiktar"
              caption="Sevk Edilen Miktar"
              :allow-editing="false"
              data-type="number"
              format="#,##0"
              alignment="right"
            />
            <DxColumn
              :width="120"
              data-field="KalanMiktar"
              caption="Kalan Miktar"
              :allow-editing="false"
              data-type="number"
              format="#,##0"
              alignment="right"
            />
            <DxColumn :width="150" data-field="LastDispatchNo" caption="İrsaliye No" :allow-editing="false" />
            <DxColumn
              :width="130"
              data-field="LastDispatchDate"
              caption="Sevk Tarihi"
              :allow-editing="false"
              data-type="datetime"
              format="dd/MM/yyyy"
            />
            <DxColumn :width="150" data-field="LastInvoiceNo" caption="Fatura No" :allow-editing="false" />
            <DxColumn
              :width="130"
              data-field="LastInvoiceDate"
              caption="Fatura Tarihi"
              :allow-editing="false"
              data-type="datetime"
              format="dd/MM/yyyy"
            />
            <DxColumn
              :width="120"
              data-field="EvrakDurumu"
              caption="Evrak Durumu"
              :allow-editing="false"
              cellTemplate="evrakDurumuDetayTemplate"
            />
            
            <template #evrakDurumuDetayTemplate="{ data }">
              <b-badge
                v-if="data.data.EvrakDurumu === 'Bekleyen'"
                variant="warning"
              >
                Bekleyen
              </b-badge>
              <b-badge
                v-else-if="data.data.EvrakDurumu === 'Sevk Emri verilmiş'"
                variant="primary"
              >
                Sevk Emri verilmiş
              </b-badge>
              <b-badge
                v-else-if="data.data.EvrakDurumu === 'Sevk Edilmiş'"
                variant="success"
              >
                Sevk Edilmiş
              </b-badge>
              <span v-else>{{ data.data.EvrakDurumu || '-' }}</span>
            </template>
            
            <DxSummary>
              <DxTotalItem
                column="SiparisMiktar"
                summary-type="sum"
                value-format="#,##0"
                display-format="Toplam: {0}"
                alignment="right"
              />
              <DxTotalItem
                column="SatirNetTutar"
                summary-type="sum"
                value-format="#,##0.00"
                display-format="Toplam: {0} ₺"
                alignment="right"
              />
              <DxTotalItem
                column="SevkEdilenMiktar"
                summary-type="sum"
                value-format="#,##0"
                display-format="Toplam: {0}"
                alignment="right"
              />
              <DxTotalItem
                column="KalanMiktar"
                summary-type="sum"
                value-format="#,##0"
                display-format="Toplam: {0}"
                alignment="right"
              />
            </DxSummary>
          </DxDataGrid>
        </div>
      </div>
    </vs-popup>

    <!-- Fatura Detay Popup -->
    <vs-popup
      fullscreen
      class="holamundo"
      :title="`Fatura Detay - ${seciliFaturaNo || ''}`"
      :active.sync="faturaDetayPopup"
      style="z-index: 9 !important"
    >
      <div class="vx-row" style="z-index: 9 !important">
        <div class="vx-col w-full" style="z-index: 9 !important">
          <DxDataGrid
            :data-source="faturaDetayDataSource"
            height="calc(100vh - 150px)"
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
          >
            <DxPaging :page-size="50" />
            <DxPager
              :show-page-size-selector="true"
              :allowed-page-sizes="[20, 50, 100, 200]"
              :show-info="true"
            />
            <DxColumnFixing :enabled="true" />
            <DxColumnChooser :enabled="true" />
            <DxHeaderFilter :visible="true" />
            <DxFilterRow :visible="true" />
            <DxFilterPanel :visible="true" />
            <DxExport :enabled="true" :allow-export-selected-data="true" />
            
           
            <DxColumn
              :width="130"
              data-field="FaturaTarihi"
              caption="Fatura Tarihi"
              :allow-editing="false"
              data-type="datetime"
              format="dd/MM/yyyy"
            />
            <DxColumn :width="120" data-field="CariKodu" caption="Cari Kodu" :allow-editing="false" />
            <DxColumn :width="300" data-field="CariUnvan" caption="Cari Ünvan" :allow-editing="false" />
            
            <DxColumn :width="120" data-field="StokKodu" caption="Stok Kodu" :allow-editing="false" />
            <DxColumn :width="300" data-field="StokAdi" caption="Stok Adı" :allow-editing="false" />
            <DxColumn
              :width="120"
              data-field="FaturaMiktar"
              caption="Fatura Miktar"
              :allow-editing="false"
              data-type="number"
              format="#,##0"
              alignment="right"
            />
            <DxColumn
              :width="120"
              data-field="BirimFiyat"
              caption="Birim Fiyat"
              :allow-editing="false"
              data-type="number"
              format="#,##0.00"
              alignment="right"
            />
            <DxColumn
              :width="130"
              data-field="SatirNetTutar"
              caption="Satır Net Tutar"
              :allow-editing="false"
              data-type="number"
              format="#,##0.00"
              alignment="right"
            />
            
            <DxSummary>
              <DxTotalItem
                column="FaturaMiktar"
                summary-type="sum"
                value-format="#,##0"
                display-format="Toplam: {0}"
                alignment="right"
              />
              <DxTotalItem
                column="SatirNetTutar"
                summary-type="sum"
                value-format="#,##0.00"
                display-format="Toplam: {0} ₺"
                alignment="right"
              />
            </DxSummary>
          </DxDataGrid>
        </div>
      </div>
    </vs-popup>
  </div>
</template>

<script>
import DxDateBox from "devextreme-vue/date-box";
import vSelect from "vue-select";
import moment from "moment";
import VueApexCharts from "vue-apexcharts";
import { BTabs, BTab } from "bootstrap-vue";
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

export default {
  name: "SiparisBakiyeRaporu",
  components: {
    BTabs,
    BTab,
    DxDateBox,
    vSelect,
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
  },
  data() {
    return {
      baslangicTarihi: moment().subtract(1, 'month').toDate(),
      bitisTarihi: new Date(),
      kriterDateFormat: { year: "4-digit", month: "narrow", day: "2-digit" },
      cariler: [],
      secilenCari: null,
      secilenDurum: null,
      durumListesi: [
        { value: null, text: "Tümü" },
        { value: "Bekleyen", text: "Bekleyen" },
        { value: "Sevk Emri verilmiş", text: "Sevk Emri verilmiş" },
        { value: "Sevk Edilmiş", text: "Sevk Edilmiş" },
      ],
      dataSource: new DataSource({
        store: new ArrayStore({
          data: [],
          key: "SiparisNo",
        }),
      }),
      siparisDetayPopup: false,
      seciliSiparisNo: "",
      siparisDetayDataSource: new DataSource({
        store: new ArrayStore({
          data: [],
          key: "SiparisSatirRef",
        }),
      }),
      faturaDetayPopup: false,
      seciliFaturaSiparisNo: "",
      seciliFaturaNo: "",
      faturaDetayDataSource: new DataSource({
        store: new ArrayStore({
          data: [],
          key: "FaturaSatirNo",
        }),
      }),
      rawData: [],
      toplamSiparis: 0,
      toplamTutar: 0,
      toplamMiktar: 0,
      kalanMiktar: 0,
      cariUnvanMapForTooltip: {},
      cariKodlariForTooltip: [],
      cariTutarlariForTooltip: [],
      chartKey: 0,
      durumChartSeries: [],
      durumChartOptions: {
        labels: [],
        colors: ["#7367F0", "#28C76F", "#EA5455", "#FF9F43"],
        responsive: [
          {
            breakpoint: 480,
            options: {
              chart: {
                width: 200,
              },
              legend: {
                position: "bottom",
              },
            },
          },
        ],
        legend: {
          position: "bottom",
        },
      },
      cariChartSeries: [
        {
          name: "Toplam Tutar",
          data: [],
        },
      ],
      cariChartOptions: {
        chart: {
          toolbar: {
            show: false,
          },
        },
        plotOptions: {
          bar: {
            horizontal: true,
            barHeight: "60%",
          },
        },
        dataLabels: {
          enabled: true,
          formatter: function (val) {
            return new Intl.NumberFormat("tr-TR", {
              style: "currency",
              currency: "TRY",
              minimumFractionDigits: 0,
            }).format(val);
          },
        },
        xaxis: {
          categories: [],
          title: {
            text: "Tutar (TL)",
          },
        },
        yaxis: {
          title: {
            text: "",
          },
        },
        colors: ["#7367F0"],
        tooltip: {
          y: {
            formatter: function (val) {
              return new Intl.NumberFormat("tr-TR", {
                style: "currency",
                currency: "TRY",
                minimumFractionDigits: 0,
              }).format(val);
            },
          },
        },
      },
      tarihChartSeries: [
        {
          name: "Sipariş Sayısı",
          data: [],
        },
      ],
      tarihChartOptions: {
        chart: {
          toolbar: {
            show: false,
          },
        },
        stroke: {
          curve: "smooth",
          width: 3,
        },
        xaxis: {
          categories: [],
          title: {
            text: "Tarih",
          },
        },
        yaxis: {
          title: {
            text: "Sipariş Sayısı",
          },
        },
        colors: ["#28C76F"],
        tooltip: {
          y: {
            formatter: function (val) {
              return val + " sipariş";
            },
          },
        },
      },
    };
  },
  methods: {
    cariAra(search, loading) {
      if (search.length >= 4) {
        loading(true);
        this.cariGetir(loading, search, this);
      }
    },
    cariGetir(loading, cariAdi, vm) {
      const kosullar = {
        metin1: cariAdi,
        queryKey: "CariHesaplariAdKriterli",
      };
      this.$http
        .post("v1/Dynamic/GetQueryReplaceData", kosullar)
        .then((res) => {
          const gelenler = JSON.parse(res.data.data.dataJson);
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

      // Tarih formatını 2025-12-31 şeklinde hazırla
      const startDate = moment(this.baslangicTarihi).format("YYYY-MM-DD");
      const endDate = moment(this.bitisTarihi).format("YYYY-MM-DD");

      // Cari kodu - eğer seçilmişse KOD'unu al, yoksa NULL
      const cariKodu = this.secilenCari ? this.secilenCari.KOD : null;

      // Durum - eğer seçilmişse değerini al, yoksa NULL
      const durum = this.secilenDurum || null;

      const kriterler = {
        metin1: startDate,
        metin2: endDate,
        metin3: cariKodu,
        metin4: durum,
        queryKey: "CariSiparisleriGetir",
      };

      try {
        this.$vs.loading();
        
        // Önce tüm verileri temizle
        this.temizleVeriler();
        
        const response = await this.$http.post(
          "v1/Dynamic/GetQueryReplaceData",
          kriterler
        );

        if (response.status === 200) {
          const sonuc = JSON.parse(response.data.data.dataJson);
          
          // Raw data'yı sakla
          this.rawData = sonuc || [];
          
          // DataGrid'e veriyi yükle
          this.dataSource = new DataSource({
            store: new ArrayStore({
              data: this.rawData,
              key: "SiparisNo",
            }),
          });
          
          // Rapor verilerini hazırla
          this.hazirlaRaporVerileri(this.rawData);
          
          this.$vs.loading.close();
          
          if (sonuc && sonuc.length > 0) {
            this.$vs.notify({
              title: "Başarılı",
              text: `${sonuc.length} kayıt bulundu.`,
              color: "success",
              position: "top-center",
            });
          } else {
            this.$vs.notify({
              title: "Bilgi",
              text: "Kayıt bulunamadı.",
              color: "warning",
              position: "top-center",
            });
          }
        }
      } catch (error) {
        this.$vs.loading.close();
        console.error("Sorgu hatası:", error);
        const errorMessage = error.response && error.response.data && error.response.data.Message 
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
    temizleVeriler() {
      // Raw data'yı temizle
      this.rawData = [];
      
      // DataGrid'i temizle
      this.dataSource = new DataSource({
        store: new ArrayStore({
          data: [],
          key: "SiparisNo",
        }),
      });
      
      // Özet istatistikleri sıfırla
      this.toplamSiparis = 0;
      this.toplamTutar = 0;
      this.toplamMiktar = 0;
      this.kalanMiktar = 0;
      
      // Chart verilerini temizle
      this.durumChartSeries = [];
      this.$set(this.durumChartOptions, 'labels', []);
      
      this.cariChartSeries = [{
        name: "Toplam Tutar",
        data: [],
      }];
      this.$set(this.cariChartOptions.xaxis, 'categories', []);
      this.cariUnvanMapForTooltip = {};
      this.cariKodlariForTooltip = [];
      this.cariTutarlariForTooltip = [];
      
      this.tarihChartSeries = [{
        name: "Sipariş Sayısı",
        data: [],
      }];
      this.$set(this.tarihChartOptions.xaxis, 'categories', []);
      
      // Chart key'ini güncelle (yeniden render için)
      this.chartKey += 1;
    },
    hazirlaRaporVerileri(data) {
      if (!data || data.length === 0) {
        this.toplamSiparis = 0;
        this.toplamTutar = 0;
        this.toplamMiktar = 0;
        this.kalanMiktar = 0;
        this.durumChartSeries = [];
        this.durumChartOptions.labels = [];
        this.cariChartSeries[0].data = [];
        this.cariChartOptions.xaxis.categories = [];
        this.tarihChartSeries[0].data = [];
        this.tarihChartOptions.xaxis.categories = [];
        return;
      }

      // Özet istatistikler
      this.toplamSiparis = data.length;
      this.toplamTutar = data.reduce((sum, item) => sum + (item.ToplamNetTutar || 0), 0);
      this.toplamMiktar = data.reduce((sum, item) => sum + (item.ToplamMiktar || 0), 0);
      this.kalanMiktar = data.reduce((sum, item) => sum + (item.KalanMiktar || 0), 0);

      // Durum bazında dağılım
      const durumMap = {};
      data.forEach((item) => {
        const durum = item.EvrakDurumu || "Belirtilmemiş";
        durumMap[durum] = (durumMap[durum] || 0) + 1;
      });
      this.$set(this.durumChartOptions, 'labels', Object.keys(durumMap));
      this.durumChartSeries = Object.values(durumMap);

      // Cari bazında toplam tutar (Top 5) - CariKodu ile grupla
      const cariMap = {};
      const cariUnvanMap = {}; // Tooltip için ünvan sakla
      data.forEach((item) => {
        const cariKodu = item.CariKodu || "Bilinmeyen";
        if (!cariMap[cariKodu]) {
          cariMap[cariKodu] = 0;
          cariUnvanMap[cariKodu] = item.CariUnvan || cariKodu;
        }
        cariMap[cariKodu] += item.ToplamNetTutar || 0;
      });
      const cariArray = Object.entries(cariMap)
        .sort((a, b) => b[1] - a[1])
        .slice(0, 5);
      
      // Horizontal bar chart'ta categories xaxis'e verilir ama görsel olarak y-axis'te (sol taraf) gösterilir
      const cariKodlari = cariArray.map((item) => item[0]);
      const cariTutarlari = cariArray.map((item) => item[1]);
      // Cari ünvanlarını al (görüntüleme için)
      const cariUnvanlari = cariArray.map((item) => {
        const cariKodu = item[0];
        const unvan = cariUnvanMap[cariKodu] || cariKodu;
        // Ünvan çok uzunsa kısalt
        return unvan.length > 40 ? unvan.substring(0, 40) + "..." : unvan;
      });
      
      // Chart options'ı güncelle - cari ünvanlarını göster
      this.$set(this.cariChartOptions.xaxis, 'categories', cariUnvanlari);
      this.$set(this.cariChartSeries[0], 'data', cariTutarlari);
      
      // Tooltip için verileri component data'sına kaydet
      this.cariUnvanMapForTooltip = cariUnvanMap;
      this.cariKodlariForTooltip = cariKodlari;
      this.cariTutarlariForTooltip = cariTutarlari;
      
      // Tooltip'i güncelle - cari ünvanını da göster
      this.$set(this.cariChartOptions.tooltip, 'custom', (options) => {
        const dataPointIndex = options.dataPointIndex;
        const cariKodu = this.cariKodlariForTooltip[dataPointIndex];
        const cariUnvan = this.cariUnvanMapForTooltip[cariKodu] || cariKodu;
        const tutar = this.cariTutarlariForTooltip[dataPointIndex];
        
        return `
          <div style="padding: 10px;">
            <div><strong>Cari Kodu:</strong> ${cariKodu}</div>
            <div><strong>Cari Ünvan:</strong> ${cariUnvan}</div>
            <div><strong>Tutar:</strong> ${new Intl.NumberFormat("tr-TR", {
              style: "currency",
              currency: "TRY",
              minimumFractionDigits: 0,
            }).format(tutar)}</div>
          </div>
        `;
      });
      
      this.cariChartSeries = [...this.cariChartSeries];

      // Tarih bazında sipariş sayısı
      const tarihMap = {};
      data.forEach((item) => {
        if (item.SiparisTarihi) {
          const tarih = moment(item.SiparisTarihi).format("DD/MM/YYYY");
          tarihMap[tarih] = (tarihMap[tarih] || 0) + 1;
        }
      });
      const tarihArray = Object.entries(tarihMap).sort((a, b) => {
        return moment(a[0], "DD/MM/YYYY").valueOf() - moment(b[0], "DD/MM/YYYY").valueOf();
      });
      
      const tarihCategories = tarihArray.map((item) => item[0]);
      const tarihData = tarihArray.map((item) => item[1]);
      
      // Yeni obje referansları oluştur - Vue reaktivitesi için
      this.$set(this.tarihChartOptions.xaxis, 'categories', tarihCategories);
      this.$set(this.tarihChartSeries[0], 'data', tarihData);
      this.tarihChartSeries = [...this.tarihChartSeries];
      
      // Chart'ları yeniden render etmek için key'i güncelle
      this.$nextTick(() => {
        this.chartKey += 1;
      });
    },
    formatTutar(value) {
      if (value >= 1000000) {
        return (value / 1000000).toFixed(2) + "M";
      } else if (value >= 1000) {
        return (value / 1000).toFixed(2) + "K";
      }
      return new Intl.NumberFormat("tr-TR", {
        minimumFractionDigits: 0,
        maximumFractionDigits: 0,
      }).format(value);
    },
    formatParaBirimi(value) {
      return new Intl.NumberFormat("tr-TR", {
        style: "decimal",
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
      }).format(value) + " ₺";
    },
    formatMiktar(value) {
      return new Intl.NumberFormat("tr-TR", {
        minimumFractionDigits: 0,
        maximumFractionDigits: 0,
      }).format(value);
    },
    async siparisDetay(rowData) {
      
      if (!rowData || !rowData.SiparisNo) {
        this.$vs.notify({
          title: "Uyarı",
          text: "Sipariş numarası bulunamadı.",
          color: "warning",
          position: "top-center",
        });
        return;
      }

      // Tarih formatını 2025-12-31 şeklinde hazırla
      const startDate = moment(this.baslangicTarihi).format("YYYY-MM-DD");
      const endDate = moment(this.bitisTarihi).format("YYYY-MM-DD");
      const cariKodu = rowData.CariKodu || null;
      const siparisNo = rowData.SiparisNo;

      const kriterler = {
        metin1: startDate,
        metin2: endDate,
        metin3: cariKodu,
        metin4: siparisNo,
        queryKey: "CariSiparisDetayGetir",
      };

      try {
        this.$vs.loading();
        const response = await this.$http.post(
          "v1/Dynamic/GetQueryReplaceData",
          kriterler
        );

        if (response.status === 200) {
          const sonuc = JSON.parse(response.data.data.dataJson);
          
          this.$vs.loading.close();
          
          if (sonuc && sonuc.length > 0) {
            // Sipariş numarasını sakla
            this.seciliSiparisNo = siparisNo;
            
            // DataGrid'e veriyi yükle
            this.siparisDetayDataSource = new DataSource({
              store: new ArrayStore({
                data: sonuc,
                key: "SiparisSatirRef",
              }),
            });
            
            // Popup'ı aç
            this.siparisDetayPopup = true;
          } else {
            this.$vs.notify({
              title: "Bilgi",
              text: "Kayıt bulunamadı.",
              color: "warning",
              position: "top-center",
            });
          }
        }
      } catch (error) {
        this.$vs.loading.close();
        console.error("Sipariş detay sorgu hatası:", error);
        const errorMessage = error.response && error.response.data && error.response.data.Message 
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
    async faturaDetay(rowData) {
      
      if (!rowData || !rowData.SiparisNo) {
        this.$vs.notify({
          title: "Uyarı",
          text: "Sipariş numarası bulunamadı.",
          color: "warning",
          position: "top-center",
        });
        return;
      }

      // Tarih formatını 2025-12-31 şeklinde hazırla
      const startDate = moment(this.baslangicTarihi).format("YYYY-MM-DD");
      const endDate = moment(this.bitisTarihi).format("YYYY-MM-DD");
      const siparisNo = rowData.SiparisNo;

      const kriterler = {
        metin1: startDate,
        metin2: endDate,
        metin3: siparisNo,
        queryKey: "CariSiparisFaturaGetir",
      };

      try {
        this.$vs.loading();
        const response = await this.$http.post(
          "v1/Dynamic/GetQueryReplaceData",
          kriterler
        );

        if (response.status === 200) {
          const sonuc = JSON.parse(response.data.data.dataJson);
          
          this.$vs.loading.close();
          
          if (sonuc && sonuc.length > 0) {
            // Sipariş numarasını sakla
            this.seciliFaturaSiparisNo = siparisNo;
            // İlk satırdaki fatura numarasını sakla
            this.seciliFaturaNo = sonuc[0].FaturaNo || "";
            
            // DataGrid'e veriyi yükle
            this.faturaDetayDataSource = new DataSource({
              store: new ArrayStore({
                data: sonuc,
                key: "FaturaSatirNo",
              }),
            });
            
            // Popup'ı aç
            this.faturaDetayPopup = true;
          } else {
            this.$vs.notify({
              title: "Bilgi",
              text: "Kayıt bulunamadı.",
              color: "warning",
              position: "top-center",
            });
          }
        }
      } catch (error) {
        this.$vs.loading.close();
        console.error("Fatura detay sorgu hatası:", error);
        const errorMessage = error.response && error.response.data && error.response.data.Message 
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
    onTabloTabClick() {
      if (this.dataSource) {
        this.dataSource.reload();
      }
    },
  },
};
</script>

<style scoped>
.d-center {
  display: flex;
  align-items: center;
}
</style> 