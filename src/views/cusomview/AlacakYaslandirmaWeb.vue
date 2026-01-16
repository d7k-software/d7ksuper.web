<template>
  <div class="p-4">
    <!-- Özel Kod Yoksa Boş Sayfa -->
    <div v-if="ozelKodYok" class="flex items-center justify-center" style="min-height: 60vh;">
      <vx-card>
        <div class="text-center p-8">
          <h2 class="text-2xl font-bold text-grey mb-4">Özel kod tanımlamanız yapılmamış</h2>
          <p class="text-grey">Lütfen sistem yöneticinizle iletişime geçin.</p>
        </div>
      </vx-card>
    </div>

    <!-- Normal İçerik -->
    <div v-else>
      <!-- Tab Butonları -->
      <div class="vx-row mb-4">
      <div class="vx-col w-full">
        <div class="flex flex-wrap gap-2" v-if="secimData && secimData.length > 0">
          <vs-button
            v-for="(item, index) in secimData"
            :key="index"
            type="border"
            color="primary"
            @click="changeChart(item)"
            class="mb-2"
            :class="{ 'is-active-tab': selectedGroupData === item.DATA }"
          >
            {{ item.DATA }}
          </vs-button>
        </div>
        <div v-else class="text-center p-4">
          <p>Seçenekler yükleniyor...</p>
        </div>
      </div>
    </div>

    <!-- Chart Title ve Last Updated -->
    <div class="vx-row mb-4">
      <div class="vx-col w-full">
        <vx-card>
          <div class="flex justify-between items-center">
            <div>
              <h3 class="mb-1">{{ chartTitle }}</h3>
              <p class="text-sm text-grey" v-if="lastUpdatedText">{{ lastUpdatedText }}</p>
            </div>
          </div>
        </vx-card>
      </div>
    </div>

    <!-- Chart -->
    <div class="vx-row mb-4" v-if="chartData.series[0] && chartData.series[0].data && chartData.series[0].data.length > 0">
      <div class="vx-col w-full">
        <vx-card title="Alacak Yaşlandırma Grafiği">
          <div style="text-align: right; margin-bottom: 10px;">
            <vs-button
              size="small"
              color="success"
              icon-pack="feather"
              icon="icon-download"
              @click="downloadChartImage"
            >
              PNG İndir
            </vs-button>
          </div>
          <div ref="chartContainer">
            <vue-apex-charts
              type="bar"
              height="350"
              :options="chartData.chartOptions"
              :series="chartData.series"
            />
          </div>
        </vx-card>
      </div>
    </div>
    <div class="vx-row mb-4" v-else-if="selectedGroup">
      <div class="vx-col w-full">
        <vx-card title="Alacak Yaşlandırma Grafiği">
          <p class="text-center p-4">Grafik verisi bulunamadı.</p>
        </vx-card>
      </div>
    </div>

    <!-- Grid -->
    <div class="vx-row">
      <div class="vx-col w-full">
        <vx-card title="Detaylı Liste">
          <DxDataGrid
            :data-source="gridData"
            :show-borders="true"
            :show-row-lines="true"
            :row-alternation-enabled="true"
            :allow-column-reordering="true"
            :allow-column-resizing="true"
            :column-auto-width="true"
            :word-wrap-enabled="true"
            height="500px"
          >
            <DxPaging :page-size="20" />
            <DxPager
              :show-page-size-selector="true"
              :allowed-page-sizes="[10, 20, 50, 100]"
              :show-info="true"
            />
            <DxExport :enabled="true" :allow-export-selected-data="true" />
            <DxColumnChooser :enabled="true" />
            <DxHeaderFilter :visible="true" />
            <DxFilterRow :visible="true" />
            <DxColumn data-field="AD" caption="Ad" />
            <DxColumn data-field="PRICEUNIT" caption="Birim" />
            <DxColumn
              data-field="DD1"
              caption="Geçmiş"
              data-type="number"
              format="#,##0.00"
            />
            <DxColumn
              data-field="DD2"
              caption="0-15 Gün"
              data-type="number"
              format="#,##0.00"
            />
            <DxColumn
              data-field="DD3"
              caption="15-30 Gün"
              data-type="number"
              format="#,##0.00"
            />
            <DxColumn
              data-field="DD4"
              caption="30+ Gün"
              data-type="number"
              format="#,##0.00"
            />
            <DxColumn
              data-field="Pbr_Formatted"
              caption="Para Birimi"
            />
          </DxDataGrid>
        </vx-card>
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
  },
  data() {
    return {
      secimData: [],
      detayData: [],
      selectedGroup: null,
      selectedGroupData: null,
      chartTitle: "",
      lastUpdatedText: "",
      gridData: [],
      logoOzelKod: null,
      ozelKodYok: false,
      chartData: {
        series: [
          {
            name: "Tutar",
            data: [],
          },
        ],
        chartOptions: {
          chart: {
            type: "bar",
            toolbar: {
              show: false,
            },
          },
          plotOptions: {
            bar: {
              horizontal: false,
              columnWidth: "55%",
              endingShape: "rounded",
            },
          },
          dataLabels: {
            enabled: true,
            style: {
              fontSize: "12px",
              fontWeight: "bold",
              colors: ["#000"],
            },
            formatter: function (val) {
              return val ? val.toLocaleString("tr-TR", { minimumFractionDigits: 2, maximumFractionDigits: 2 }) : "";
            },
          },
          stroke: {
            show: true,
            width: 2,
            colors: ["transparent"],
          },
          xaxis: {
            categories: ["Geçmiş", "0-15 Gün", "15-30 Gün", "30 Gün Üzeri"],
          },
          yaxis: {
            title: {
              text: "Tutar",
            },
            labels: {
              formatter: function (val) {
                return val.toLocaleString("tr-TR", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
              },
            },
          },
          fill: {
            opacity: 1,
          },
          colors: ["#03BDAD", "#FEBE2A", "#C15146", "#0277BD"],
          tooltip: {
            y: {
              formatter: function (val) {
                return val.toLocaleString("tr-TR", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
              },
            },
          },
        },
      },
    };
  },
  async mounted() {
    await this.initializeData();
  },
  methods: {
    async initializeData() {
      try {
        this.$vs.loading();
        
        // Önce kullanıcının özel kodunu kontrol et
        await this.checkLogoOzelKod();
        
        // Eğer özel kod yoksa sayfayı boş göster ve data çekme
        if (!this.logoOzelKod || this.logoOzelKod.trim() === '') {
          this.$vs.loading.close();
          this.ozelKodYok = true;
          return;
        }
        
        // Özel kod varsa normal içeriği göster
        this.ozelKodYok = false;
        
        // Seçenekleri getir
        await this.getAlacakYaslandirmaSecenekleri();
        
        // Özel koda göre seçenekleri filtrele
        this.filterSecimDataByOzelKod();
        
        // Detay verileri getir
        await this.getAlacakYaslandirmaData();
        
        // İlk seçeneği seç
        if (this.secimData && this.secimData.length > 0) {
          console.log("İlk seçenek seçiliyor:", this.secimData[0]);
          this.changeChart(this.secimData[0]);
        } else {
          console.log("secimData boş, chart seçilemedi");
        }
      } catch (error) {
        console.error("Initialize error:", error);
        this.$vs.notify({
          title: "Hata",
          text: "Sayfa yüklenirken bir hata oluştu. Lütfen sayfayı yenileyin.",
          color: "danger",
          position: "top-center"
        });
      } finally {
        this.$vs.loading.close();
      }
    },
    async getAlacakYaslandirmaData() {
      try {
        const request = {
          queryKey: "AlacakYaslandirmaKlasikDataGetir",
        };

        const response = await this.$http.post(
          "v1/Dynamic/GetQueryReplaceData",
          request
        );

        if (response.status == 200) {
          const dataJson = JSON.parse(response.data.data.dataJson);
          console.log("AlacakYaslandirmaKlasikDataGetir Response:", dataJson);
          console.log("AlacakYaslandirmaKlasikDataGetir Data Count:", dataJson ? dataJson.length : 0);
          
          if (!dataJson || !Array.isArray(dataJson)) {
            console.error("AlacakYaslandirmaKlasikDataGetir: dataJson array değil veya null");
            this.detayData = [];
            return;
          }
          
          // DD alanlarını kopyala
          this.detayData = dataJson.map((item) => ({
            ...item,
            DD1: item.D1 || 0,
            DD2: item.D2 || 0,
            DD3: item.D3 || 0,
            DD4: item.D4 || 0,
            DD5: item.D5 || 0,
            DD6: item.D6 || 0,
            DD7: item.D7 || 0,
            DD8: item.D8 || 0,
            DD9: item.D9 || 0,
            DD10: item.D10 || 0,
            DD11: item.D11 || 0,
            DD12: item.D12 || 0,
          }));
          
          console.log("detayData yüklendi, count:", this.detayData.length);

          // Son güncelleme zamanını hesapla
          if (this.detayData.length > 0) {
            const firstItem = this.detayData[0];
            if (firstItem.SON_CALISMA_ZAMANI) {
              const dt = firstItem.SON_CALISMA_ZAMANI;
              const gun = parseInt(dt.substring(0, 2));
              const ay = parseInt(dt.substring(3, 5));
              const yil = parseInt(dt.substring(6, 10));
              const saat = parseInt(dt.substring(11, 13));
              const dakika = parseInt(dt.substring(14, 16));

              const dtt = new Date(yil, ay - 1, gun, saat, dakika, 0, 0);
              const ts = new Date() - dtt;
              const hours = Math.floor(ts / (1000 * 60 * 60));

              this.lastUpdatedText = `En son ${hours} saat önce güncellendi`;
            }
          }
        }
      } catch (error) {
        console.error("AlacakYaslandirmaKlasikDataGetir Error:", error);
        if (error.response) {
          console.error("Error Response:", error.response.data);
        }
        this.$vs.notify({
          title: "Hata",
          text: "Alacak yaşlandırma verileri yüklenemedi. Lütfen tekrar deneyin.",
          color: "danger",
          position: "top-center"
        });
      }
    },
    async getAlacakYaslandirmaSecenekleri() {
      try {
        const request = {
          queryKey: "AlacakYaslandirmaKlasikSecenekleriGetir",
        };

        const response = await this.$http.post(
          "v1/Dynamic/GetQueryReplaceData",
          request
        );

        if (response.status == 200) {
          const dataJson = JSON.parse(response.data.data.dataJson);
          console.log("AlacakYaslandirmaKlasikSecenekleriGetir Response:", dataJson);
          console.log("AlacakYaslandirmaKlasikSecenekleriGetir Data Count:", dataJson ? dataJson.length : 0);
          this.secimData = dataJson || [];
          console.log("secimData yüklendi, count:", this.secimData.length);
        }
      } catch (error) {
        console.error("AlacakYaslandirmaKlasikSecenekleriGetir Error:", error);
        if (error.response) {
          console.error("Error Response:", error.response.data);
        }
        this.$vs.notify({
          title: "Hata",
          text: "Seçenekler yüklenemedi. Lütfen tekrar deneyin.",
          color: "danger",
          position: "top-center"
        });
      }
    },
    async checkLogoOzelKod() {
      try {
        // localStorage'dan kullanıcı email'ini al
        const userData = localStorage.getItem("UserData");
        if (!userData) {
          console.log("checkLogoOzelKod: UserData bulunamadı");
          this.logoOzelKod = null;
          return;
        }

        const user = JSON.parse(userData);
        const userEmail = user.email;

        if (!userEmail) {
          console.log("checkLogoOzelKod: userEmail bulunamadı");
          this.logoOzelKod = null;
          return;
        }

        // LogoEmailOzelKodGetir sorgusuna email'i metin1 olarak gönder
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
          
          // Eğer cevap gelmediyse, boşsa veya OZELKOD yoksa/boşsa null olarak ayarla
          if (!sonuc || sonuc.length === 0 || !sonuc[0] || !sonuc[0].OZELKOD || sonuc[0].OZELKOD.trim() === '') {
            console.log("checkLogoOzelKod: OZELKOD bulunamadı veya boş");
            this.logoOzelKod = null;
          } else {
            // OZELKOD değerini kaydet
            this.logoOzelKod = sonuc[0].OZELKOD.trim();
            console.log("checkLogoOzelKod: OZELKOD bulundu:", this.logoOzelKod);
          }
        } else {
          this.logoOzelKod = null;
        }
      } catch (error) {
        console.error("Logo özel kod kontrolü hatası:", error);
        this.logoOzelKod = null;
      }
    },
    filterSecimDataByOzelKod() {
      // Eğer özel kod yoksa veya "FULL" ise tüm seçenekleri göster
      if (!this.logoOzelKod || this.logoOzelKod.toUpperCase() === "FULL") {
        console.log("filterSecimDataByOzelKod: FULL yetkisi veya özel kod yok, tüm seçenekler gösteriliyor");
        return;
      }

      // Özel koda göre filtrele - DATA alanında özel kod ile başlayanları göster
      // Örnek: "FATİH G. - TL" gibi DATA değerlerinde "FATİH G." ile başlayanları filtrele
      const originalData = [...this.secimData];
      this.secimData = this.secimData.filter((item) => {
        if (!item.DATA) return false;
        // DATA alanı özel kod ile başlıyor mu kontrol et
        const startsWithOzelKod = item.DATA.trim().startsWith(this.logoOzelKod);
        return startsWithOzelKod;
      });

      console.log("filterSecimDataByOzelKod: Filtreleme yapıldı");
      console.log("filterSecimDataByOzelKod: Özel Kod:", this.logoOzelKod);
      console.log("filterSecimDataByOzelKod: Orijinal count:", originalData.length);
      console.log("filterSecimDataByOzelKod: Filtrelenmiş count:", this.secimData.length);
      console.log("filterSecimDataByOzelKod: Filtrelenmiş DATA'lar:", this.secimData.map(s => s.DATA));
    },
    changeChart(groupData) {
      if (!groupData) {
        console.log("changeChart: groupData yok");
        return;
      }
      
      // Önce selectedGroupData'yı güncelle - bu buton görünümünü değiştirecek
      this.selectedGroupData = groupData.DATA;
      
      if (!this.detayData || this.detayData.length === 0) {
        console.log("changeChart: detayData yok veya boş");
        this.selectedGroup = groupData;
        this.chartTitle = groupData.DATA + " - Veri yükleniyor...";
        return;
      }

      this.selectedGroup = groupData;
      console.log("changeChart: selectedGroupData güncellendi:", this.selectedGroupData, "groupData.DATA:", groupData.DATA);
      console.log("changeChart: Tüm secimData:", this.secimData.map(s => s.DATA));

      // Seçilen gruba göre filtrele
      const filteredData = this.detayData.filter((x) => x.GRUP === groupData.DATA);
      console.log("changeChart: filteredData length:", filteredData.length, "GRUP:", groupData.DATA);

      if (filteredData.length === 0) {
        this.gridData = [];
        this.chartData.series[0].data = [0, 0, 0, 0];
        this.chartTitle = groupData.DATA + " - Veri bulunamadı";
        return;
      }

      // Grid data
      this.gridData = filteredData
        .sort((a, b) => (a.AD + a.PRICEUNIT).localeCompare(b.AD + b.PRICEUNIT))
        .map((item) => ({ ...item }));

      // Toplam tutarları hesapla
      const toplam = filteredData.reduce(
        (sum, item) =>
          sum +
          (item.DD1 || 0) +
          (item.DD2 || 0) +
          (item.DD3 || 0) +
          (item.DD4 || 0) +
          (item.DD5 || 0) +
          (item.DD6 || 0) +
          (item.DD7 || 0) +
          (item.DD8 || 0) +
          (item.DD9 || 0) +
          (item.DD10 || 0) +
          (item.DD11 || 0) +
          (item.DD12 || 0),
        0
      );

      const paraBirimi = (filteredData[0] && filteredData[0].Pbr_Formatted && filteredData[0].Pbr_Formatted.trim()) || "₺";

      // Chart title
      this.chartTitle = `${groupData.DATA} - ${toplam.toLocaleString("tr-TR", {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
      })} ${paraBirimi}`;

      // Chart data - 4 kategori
      const gecmis = filteredData.reduce((sum, item) => sum + (item.DD1 || 0), 0);
      const gün0_15 = filteredData.reduce(
        (sum, item) => sum + (item.DD2 || 0) + (item.DD3 || 0),
        0
      );
      const gün15_30 = filteredData.reduce(
        (sum, item) => sum + (item.DD4 || 0) + (item.DD5 || 0),
        0
      );
      const gün30Plus = filteredData.reduce(
        (sum, item) =>
          sum +
          (item.DD6 || 0) +
          (item.DD7 || 0) +
          (item.DD8 || 0) +
          (item.DD9 || 0) +
          (item.DD10 || 0) +
          (item.DD11 || 0) +
          (item.DD12 || 0),
        0
      );

      // Chart serisini güncelle - Vue reaktivitesi için
      this.$set(this.chartData.series[0], 'data', [gecmis, gün0_15, gün15_30, gün30Plus]);
      console.log("Chart data güncellendi:", [gecmis, gün0_15, gün15_30, gün30Plus]);
    },
    async downloadChartImage() {
      const el = this.$refs.chartContainer;
      if (!el) {
        this.$vs.notify({
          title: "Uyarı",
          text: "Grafik bulunamadı.",
          color: "warning",
          position: "top-center",
        });
        return;
      }

      try {
        this.$vs.loading();
        const canvas = await html2canvas(el, {
          scale: 2,
          useCORS: true,
          backgroundColor: "#ffffff",
        });
        const link = document.createElement("a");
        const fileName = `alacak_yaslandirma_${this.selectedGroupData || 'grafik'}_${new Date().getTime()}.png`;
        link.href = canvas.toDataURL("image/png");
        link.download = fileName;
        link.click();
        this.$vs.notify({
          title: "Başarılı",
          text: "Grafik PNG olarak indirildi.",
          color: "success",
          position: "top-center",
        });
      } catch (e) {
        console.error("Grafik PNG indirilirken hata:", e);
        this.$vs.notify({
          title: "Hata",
          text: "Grafik PNG oluşturulurken bir hata oluştu.",
          color: "danger",
          position: "top-center",
        });
      } finally {
        this.$vs.loading.close();
      }
    },
  },
};
</script>

<style scoped>
.gap-2 {
  gap: 0.5rem;
}

.is-active-tab {
  background: rgba(var(--vs-primary), 1) !important;
  color: #fff !important;
  border-color: rgba(var(--vs-primary), 1) !important;
}

.is-active-tab:hover {
  background: rgba(var(--vs-primary), 0.9) !important;
}
</style>
