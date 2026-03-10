<template>
  <div>
    <div class="header-section">
      <div class="title-section">
        <h3>{{ chartTitle }}</h3>
        <div class="data-card" v-if="stokDevirData && stokDevirData.length > 0">
          <div class="data-item">
            <span class="data-label">Toplam Stok Maliyeti</span>
            <span class="data-value"
              >{{
                Math.round(getTotalEnvanterTutari()).toLocaleString()
              }}
              ₺</span
            >
          </div>
          <div class="data-item">
            <span class="data-label">Toplam Kayıt</span>
            <span class="data-value">{{ stokDevirData.length }} adet</span>
          </div>
        </div>
      </div>
      <div class="button-section">
        <vs-button
          color="primary"
          type="filled"
          @click="getStokDevirHiziData"
          icon="icon-refresh-cw"
          icon-pack="feather"
        >
          Stok Devir Hızı Verilerini Getir
        </vs-button>
      </div>
    </div>

    <!-- Card-based Navigation -->
    <div class="navigation-container">
      <!-- Ana Grafik Kartı -->
      <div v-if="currentView === 'chart'" class="main-card">
        <div class="card-header">
          <h4>Stok Devir Hızı Analizi</h4>
          <p class="card-description">
            Tür bazında stok devir hızı dağılımını görüntüleyin
          </p>
        </div>

        <div
          v-if="stokDevirData && stokDevirData.length > 0"
          class="chart-container"
        >
          <div v-for="tur in turList" :key="tur" class="chart-row">
            <div class="chart-label">
              <span class="tur-name">{{ getTurName(tur) }}</span>
              <span class="tur-abbr">({{ tur }})</span>
              <span class="tur-total">{{ getTurTotal(tur) }} ₺</span>
            </div>
            <div class="chart-bar">
              <div
                class="bar-segment yesil"
                :style="{ width: getYesilYuzde(tur) + '%' }"
                @click="openDetailCard(tur, 'YESIL')"
                :class="{ processing: isProcessing }"
              >
                <span class="segment-label"
                  >{{ getYesilYuzde(tur).toFixed(2) }}%</span
                >
              </div>
              <div
                class="bar-segment sari"
                :style="{ width: getSariYuzde(tur) + '%' }"
                @click="openDetailCard(tur, 'SARI')"
                :class="{ processing: isProcessing }"
              >
                <span class="segment-label"
                  >{{ getSariYuzde(tur).toFixed(2) }}%</span
                >
              </div>
              <div
                class="bar-segment kirmizi"
                :style="{ width: getKirmiziYuzde(tur) + '%' }"
                @click="openDetailCard(tur, 'KIRMIZI')"
                :class="{ processing: isProcessing }"
              >
                <span class="segment-label"
                  >{{ getKirmiziYuzde(tur).toFixed(2) }}%</span
                >
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Detay Kartı -->
      <div v-if="currentView === 'detail'" class="detail-card">
        <div class="card-header">
          <div class="header-content">
            <vs-button
              color="primary"
              type="border"
              @click="goBackToChart"
              icon="icon-arrow-left"
              icon-pack="feather"
              size="small"
            >
              Geri Dön
            </vs-button>
            <div class="header-info">
              <h4>{{ detailTabLabel }}</h4>
              <p class="card-description">
                Seçilen kategorinin detaylı analizi
              </p>
            </div>
          </div>
        </div>

        <div class="detail-content">
          <div class="detail-summary">
            <div class="summary-item">
              <span class="label">Grup:</span>
              <span class="value">{{ getTurName(selectedDetail.tur) }}</span>
            </div>
            <div class="summary-item">
              <span class="label">Durum:</span>
              <span
                class="value status-badge"
                :class="selectedDetail.grafik.toLowerCase()"
              >
                {{ getGrafikName(selectedDetail.grafik) }}
              </span>
            </div>
            <div class="summary-item">
              <span class="label">Toplam Tutar:</span>
              <span class="value">{{ getDetailTotal() }} ₺</span>
            </div>
            <div class="summary-item">
              <span class="label">Kayıt Sayısı:</span>
              <span class="value">{{ getDetailCount() }} adet</span>
            </div>
          </div>

          <!-- Grup Listesi -->
          <div class="group-list" v-if="groupedData.length > 0">
            <h6 class="group-list-title">Gruplar</h6>
            <div class="group-items">
              <div
                v-for="group in groupedData"
                :key="group.GRUP"
                class="group-item"
              >
                <div class="group-info">
                  <div class="group-name">{{ group.GRUP }}</div>
                  <div class="group-details">
                    <span class="group-amount"
                      >{{ Math.round(group.TUTAR).toLocaleString() }} ₺</span
                    >
                    <span class="group-percentage">%{{ group.YUZDE }}</span>
                  </div>
                </div>
                <vs-button
                  color="primary"
                  type="border"
                  size="small"
                  @click="openGroupDetails(group)"
                  icon="icon-eye"
                  icon-pack="feather"
                  :disabled="isProcessing"
                >
                  {{ isProcessing ? "Yükleniyor..." : "Grup Görüntüle" }}
                </vs-button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Grup Detay Kartı -->
      <div v-if="currentView === 'groupDetail'" class="group-detail-card">
        <div class="card-header">
          <div class="header-content">
            <div class="header-actions">
              <vs-button
                color="warning"
                type="border"
                @click="goBackToDetail"
                icon="icon-arrow-left"
                icon-pack="feather"
                size="small"
              >
                Grup Listesi
              </vs-button>
              <vs-button
                color="primary"
                type="border"
                @click="goBackToChart"
                icon="icon-home"
                icon-pack="feather"
                size="small"
              >
                Grafik
              </vs-button>
            </div>
            <div class="header-info">
              <h4>{{ groupDetailTabLabel }}</h4>
              <p class="card-description">Seçilen grubun detaylı verileri</p>
            </div>
          </div>
        </div>

        <div class="group-detail-content">
          <div class="group-detail-table">
            <!-- Filtreleme Alanı -->
            <div class="table-filters">
              <div class="filter-row">
                <div class="filter-item">
                  <label>Kod:</label>
                  <input
                    v-model="filters.code"
                    type="text"
                    placeholder="Kod ara..."
                    class="filter-input"
                  />
                </div>
                <div class="filter-item">
                  <label>Ad:</label>
                  <input
                    v-model="filters.name"
                    type="text"
                    placeholder="Ad ara..."
                    class="filter-input"
                  />
                </div>
                <div class="filter-item">
                  <label>Birim Fiyat Min:</label>
                  <input
                    v-model="filters.minPrice"
                    type="number"
                    placeholder="Min fiyat"
                    class="filter-input"
                  />
                </div>
                <div class="filter-item">
                  <label>Birim Fiyat Max:</label>
                  <input
                    v-model="filters.maxPrice"
                    type="number"
                    placeholder="Max fiyat"
                    class="filter-input"
                  />
                </div>
                <div class="filter-item">
                  <label>Envanter Min:</label>
                  <input
                    v-model="filters.minInventory"
                    type="number"
                    placeholder="Min envanter"
                    class="filter-input"
                  />
                </div>
                <div class="filter-item">
                  <label>Envanter Max:</label>
                  <input
                    v-model="filters.maxInventory"
                    type="number"
                    placeholder="Max envanter"
                    class="filter-input"
                  />
                </div>
                <div class="filter-item">
                  <vs-button
                    color="primary"
                    type="border"
                    @click="clearFilters"
                    size="small"
                  >
                    Temizle
                  </vs-button>
                </div>
              </div>
            </div>

            <table class="table">
              <thead>
                <tr>
                  <th>Kod</th>
                  <th>Ad</th>
                  <th>Tür</th>
                  <th>Grup</th>
                  <th>Tip</th>
                  <th>Stok Miktarı</th>
                  <th>Birim Fiyat</th>
                  <th>Envanter Tutarı</th>
                  <th>İlk Sarf Tarihi</th>
                  <th>Son Sarf Tarihi</th>
                  <th>Son Alım Tarihi</th>
                  <th>Son Sevk Tarihi</th>
                  <th>Sarf Geçen Gün</th>
                  <th>Sevk Geçen Gün</th>
                  <th>Hesap Gün</th>
                  <th>Güvenlik Stoğu</th>
                </tr>
              </thead>
              <tbody>
                <tr v-if="filteredGroupData.length === 0">
                  <td colspan="16" class="empty-message">
                    <div class="empty-state">
                      <i
                        class="icon-inbox"
                        style="
                          font-size: 48px;
                          color: #ccc;
                          margin-bottom: 16px;
                        "
                      ></i>
                      <h6>Veri Bulunamadı</h6>
                      <p>Seçilen kriterlere uygun veri bulunamadı.</p>
                    </div>
                  </td>
                </tr>
                <tr v-for="item in filteredGroupData" :key="item.CODE">
                  <td>{{ item.CODE }}</td>
                  <td>{{ item.NAME }}</td>
                  <td>{{ item.TUR }}</td>
                  <td>{{ item.GRUP }}</td>
                  <td>{{ item.TIPNAME }}</td>
                  <td>{{ item.STOK_MIKTAR }}</td>
                  <td>{{ formatCurrency(item.BIRIM_FIYAT) }}</td>
                  <td>{{ formatCurrency(item.ENVANTER_TUTAR) }}</td>
                  <td>{{ formatDate(item.ILK_SARF_TARIHI) }}</td>
                  <td>{{ formatDate(item.SON_SARF_TARIHI) }}</td>
                  <td>{{ formatDate(item.SON_ALIM_TARIHI) }}</td>
                  <td>{{ formatDate(item.SON_SEVK_TARIHI) }}</td>
                  <td>{{ item.SARFGECENGUN }}</td>
                  <td>{{ item.SEVKGECENGUN }}</td>
                  <td>{{ item.HESAPGUN }}</td>
                  <td>{{ item.GUVENLIK_STOGU }}</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  data() {
    return {
      kriterler1: {},
      stokDevirData: [],
      chartTitle: "Hareketsiz Stoklar Raporu",
      turList: ["HM", "MM", "TK", "TM", "YM"],
      currentView: "chart", // 'chart', 'detail', 'groupDetail'
      selectedDetail: { tur: "", grafik: "" },
      filteredData: [],
      groupedData: [],
      groupFilteredData: [],
      selectedGroup: null,
      filters: {
        code: "",
        name: "",
        minPrice: "",
        maxPrice: "",
        minInventory: "",
        maxInventory: "",
      },
      isProcessing: false,
    };
  },
  computed: {
    detailTabLabel() {
      if (this.selectedDetail.tur && this.selectedDetail.grafik) {
        return `${this.getTurName(
          this.selectedDetail.tur
        )} - ${this.getGrafikName(this.selectedDetail.grafik)} Detay`;
      }
      return "Detay";
    },
    groupDetailTabLabel() {
      if (this.selectedGroup) {
        return `${this.selectedGroup.GRUP} - ${this.getTurName(
          this.selectedDetail.tur
        )} - ${this.getGrafikName(this.selectedDetail.grafik)}`;
      }
      return "Grup Detay";
    },
    dataTabLabel() {
      if (this.selectedDetail.tur && this.selectedDetail.grafik) {
        return `${this.getTurName(
          this.selectedDetail.tur
        )} - ${this.getGrafikName(this.selectedDetail.grafik)} Verileri`;
      }
      return "Veriler";
    },
    // Filtrelenmiş grup verileri
    filteredGroupData() {
      if (!this.groupFilteredData || this.groupFilteredData.length === 0)
        return [];

      return this.groupFilteredData.filter((item) => {
        // Kod filtresi
        if (
          this.filters.code &&
          !item.CODE.toLowerCase().includes(this.filters.code.toLowerCase())
        ) {
          return false;
        }

        // Ad filtresi
        if (
          this.filters.name &&
          !item.NAME.toLowerCase().includes(this.filters.name.toLowerCase())
        ) {
          return false;
        }

        // Birim fiyat filtresi
        if (
          this.filters.minPrice &&
          item.BIRIM_FIYAT < parseFloat(this.filters.minPrice)
        ) {
          return false;
        }
        if (
          this.filters.maxPrice &&
          item.BIRIM_FIYAT > parseFloat(this.filters.maxPrice)
        ) {
          return false;
        }

        // Envanter tutarı filtresi
        if (
          this.filters.minInventory &&
          item.ENVANTER_TUTAR < parseFloat(this.filters.minInventory)
        ) {
          return false;
        }
        if (
          this.filters.maxInventory &&
          item.ENVANTER_TUTAR > parseFloat(this.filters.maxInventory)
        ) {
          return false;
        }

        return true;
      });
    },
  },
  methods: {
    async getStokDevirHiziData() {
      this.$vs.loading();

      // Tüm verileri sıfırla
      this.resetAllData();

      this.kriterler1 = {
        queryKey: "StokDevirHiziDataGetir",
      };

      await this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then((response) => {
          if (response.status == 200) {
            var satirlar = JSON.parse(response.data.data.dataJson);

            this.stokDevirData = satirlar;
            this.chartTitle = "Hareketsiz Stoklar Raporu";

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

    // Mobil kodundaki CreateChartDatas mantığını implement ediyorum
    getTotalEnvanterTutari() {
      return this.stokDevirData.reduce(
        (total, item) => total + (item.ENVANTER_TUTAR || 0),
        0
      );
    },

    getTurTotal(tur) {
      const total = this.stokDevirData
        .filter((x) => x.TUR === tur)
        .reduce((sum, item) => sum + (item.ENVANTER_TUTAR || 0), 0);
      return Math.round(total).toLocaleString();
    },

    getTurName(tur) {
      const names = {
        HM: "Hammadde",
        MM: "Mamül",
        TK: "Teknik Malzeme",
        TM: "Ticari Mal",
        YM: "Yarı Mamul",
      };
      return names[tur] || tur;
    },

    // Mobil kodundaki CreateChartDatas mantığı
    getYesilYuzde(tur) {
      const totalEnvanterTutari = this.stokDevirData
        .filter((x) => x.TUR === tur)
        .reduce((sum, item) => sum + (item.ENVANTER_TUTAR || 0), 0);

      const grafikEnvanterTutari = this.stokDevirData
        .filter((x) => x.TUR === tur && x.GRAFIK === "YESIL")
        .reduce((sum, item) => sum + (item.ENVANTER_TUTAR || 0), 0);

      return totalEnvanterTutari > 0
        ? (grafikEnvanterTutari / totalEnvanterTutari) * 100
        : 0;
    },

    getSariYuzde(tur) {
      const totalEnvanterTutari = this.stokDevirData
        .filter((x) => x.TUR === tur)
        .reduce((sum, item) => sum + (item.ENVANTER_TUTAR || 0), 0);

      const grafikEnvanterTutari = this.stokDevirData
        .filter((x) => x.TUR === tur && x.GRAFIK === "SARI")
        .reduce((sum, item) => sum + (item.ENVANTER_TUTAR || 0), 0);

      return totalEnvanterTutari > 0
        ? (grafikEnvanterTutari / totalEnvanterTutari) * 100
        : 0;
    },

    getKirmiziYuzde(tur) {
      const totalEnvanterTutari = this.stokDevirData
        .filter((x) => x.TUR === tur)
        .reduce((sum, item) => sum + (item.ENVANTER_TUTAR || 0), 0);

      const grafikEnvanterTutari = this.stokDevirData
        .filter((x) => x.TUR === tur && x.GRAFIK === "KIRMIZI")
        .reduce((sum, item) => sum + (item.ENVANTER_TUTAR || 0), 0);

      return totalEnvanterTutari > 0
        ? (grafikEnvanterTutari / totalEnvanterTutari) * 100
        : 0;
    },

    // Detay kartını açma
    async openDetailCard(tur, grafik) {
      if (this.isProcessing) return;

      this.isProcessing = true;

      try {
        this.selectedDetail = { tur, grafik };

        // Grup verilerini hazırla (mobil kodundaki gibi)
        const filteredData = this.stokDevirData.filter(
          (x) => x.TUR === tur && x.GRAFIK === grafik
        );

        this.groupedData = filteredData
          .reduce((groups, item) => {
            const existingGroup = groups.find((g) => g.GRUP === item.GRUP);
            if (existingGroup) {
              existingGroup.TUTAR += item.ENVANTER_TUTAR || 0;
              existingGroup.COUNT += 1;
            } else {
              groups.push({
                GRUP: item.GRUP,
                TUTAR: item.ENVANTER_TUTAR || 0,
                COUNT: 1,
              });
            }
            return groups;
          }, [])
          .map((group) => ({
            ...group,
            TOPLAM_TUTAR: filteredData.reduce(
              (sum, item) => sum + (item.ENVANTER_TUTAR || 0),
              0
            ),
            YUZDE: Math.round(
              (group.TUTAR /
                filteredData.reduce(
                  (sum, item) => sum + (item.ENVANTER_TUTAR || 0),
                  0
                )) *
                100
            ),
          }))
          .sort((a, b) => b.TUTAR - a.TUTAR);

        // NextTick ile DOM güncellemesini bekle
        await this.$nextTick();
        this.currentView = "detail"; // Detay kartına geç
      } finally {
        this.isProcessing = false;
      }
    },

    // Grafik adını getirme
    getGrafikName(grafik) {
      const names = {
        YESIL: "Yeşil",
        SARI: "Sarı",
        KIRMIZI: "Kırmızı",
      };
      return names[grafik] || grafik;
    },

    // Detay toplam tutarı
    getDetailTotal() {
      const filteredData = this.stokDevirData.filter(
        (x) =>
          x.TUR === this.selectedDetail.tur &&
          x.GRAFIK === this.selectedDetail.grafik
      );
      const total = filteredData.reduce(
        (sum, item) => sum + (item.ENVANTER_TUTAR || 0),
        0
      );
      return Math.round(total).toLocaleString();
    },

    // Detay kayıt sayısı
    getDetailCount() {
      return this.stokDevirData.filter(
        (x) =>
          x.TUR === this.selectedDetail.tur &&
          x.GRAFIK === this.selectedDetail.grafik
      ).length;
    },

    // Grup detayını açma
    async openGroupDetails(group) {
      if (this.isProcessing) return;

      this.isProcessing = true;

      try {
        this.selectedGroup = group;

        // Seçilen grup için filtreleme (mobil kodundaki gibi)
        this.groupFilteredData = this.stokDevirData
          .filter(
            (x) =>
              x.GRUP === group.GRUP &&
              x.TUR === this.selectedDetail.tur &&
              x.GRAFIK === this.selectedDetail.grafik
          )
          .sort((a, b) => (b.ENVANTER_TUTAR || 0) - (a.ENVANTER_TUTAR || 0));

        // NextTick ile DOM güncellemesini bekle
        await this.$nextTick();
        this.currentView = "groupDetail"; // Grup detay kartına geç

        this.$vs.notify({
          title: "Grup Detayları Yüklendi",
          text: `${group.GRUP} grubunda ${this.groupFilteredData.length} adet kayıt bulundu.`,
          color: "success",
          position: "top-center",
        });
      } finally {
        this.isProcessing = false;
      }
    },

    // Navigasyon metodları
    goBackToChart() {
      this.currentView = "chart";
      this.resetAllData();
    },

    goBackToDetail() {
      this.currentView = "detail";
      this.selectedGroup = null;
      this.groupFilteredData = [];
    },

    // Tarih formatlama
    formatDate(dateString) {
      if (!dateString) return "-";
      const date = new Date(dateString);
      return date.toLocaleDateString("tr-TR");
    },

    // Para birimi formatlama (3 haneli küsürat)
    formatCurrency(value) {
      if (!value || value === 0) return "0,000";
      return parseFloat(value).toLocaleString("tr-TR", {
        minimumFractionDigits: 3,
        maximumFractionDigits: 3,
      });
    },

    // Filtreleri temizle
    clearFilters() {
      this.filters = {
        code: "",
        name: "",
        minPrice: "",
        maxPrice: "",
        minInventory: "",
        maxInventory: "",
      };
    },

    // Tüm verileri sıfırla
    resetAllData() {
      this.selectedDetail = { tur: null, grafik: null };
      this.filteredData = [];
      this.groupedData = [];
      this.groupFilteredData = [];
      this.selectedGroup = null;
      this.isProcessing = false;
      this.clearFilters();

      // Ana grafik görünümüne döndür
      this.currentView = "chart";
    },
  },
  mounted() {
    // Sayfa yüklendiğinde otomatik olarak veri çek
    this.getStokDevirHiziData();
  },
};
</script>

<style scoped>
/* Navigation Container */
.navigation-container {
  margin-top: 20px;
}

/* Card Styles */
.main-card,
.detail-card,
.group-detail-card {
  background: white;
  border-radius: 12px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
  overflow: hidden;
  transition: all 0.3s ease;
}

.main-card:hover,
.detail-card:hover,
.group-detail-card:hover {
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.15);
  transform: translateY(-2px);
}

.card-header {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  padding: 20px 24px;
  border-bottom: 1px solid #e9ecef;
}

.card-header .vs-button {
  color: white !important;
  border-color: white !important;
}

.card-header .vs-button:hover {
  background-color: white !important;
  color: #667eea !important;
}

.card-header h4 {
  margin: 0 0 8px 0;
  font-weight: 600;
  font-size: 20px;
  color: white;
}

.card-description {
  margin: 0;
  opacity: 0.9;
  font-size: 14px;
  color: white;
}

.header-content {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.header-info {
  flex: 1;
  text-align: center;
}

.header-actions {
  display: flex;
  gap: 10px;
  margin-right: 20px;
}

/* Header Section */
.header-section {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom: 20px;
  padding: 20px;
  background-color: #f8f9fa;
  border-radius: 8px;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
}

.title-section {
  flex: 1;
}

.title-section h3 {
  margin: 0 0 15px 0;
  color: #333;
  font-weight: 600;
}

.data-card {
  display: flex;
  gap: 30px;
  margin-top: 10px;
}

.data-item {
  display: flex;
  flex-direction: column;
  gap: 5px;
}

.data-label {
  font-size: 12px;
  color: #6c757d;
  font-weight: 500;
}

.data-value {
  font-size: 18px;
  font-weight: 700;
  color: #28a745;
}

.button-section {
  display: flex;
  align-items: center;
}

/* Responsive header */
@media (max-width: 768px) {
  .header-section {
    flex-direction: column;
    gap: 15px;
    align-items: stretch;
  }

  .data-card {
    flex-direction: column;
    gap: 15px;
  }

  .button-section {
    align-self: stretch;
  }
}

.chart-container {
  padding: 24px;
}

.chart-row {
  margin-bottom: 20px;
  display: flex;
  align-items: center;
  gap: 15px;
}

.chart-label {
  min-width: 200px;
  display: flex;
  flex-direction: column;
  gap: 5px;
}

.tur-name {
  font-weight: bold;
  font-size: 14px;
}

.tur-abbr {
  font-size: 12px;
  color: #666;
}

.tur-total {
  font-size: 12px;
  color: #333;
  font-weight: 500;
}

.chart-bar {
  flex: 1;
  height: 30px;
  display: flex;
  border-radius: 4px;
  overflow: hidden;
  cursor: pointer;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
}

.bar-segment {
  display: flex;
  align-items: center;
  justify-content: center;
  position: relative;
  transition: all 0.3s ease;
}

.bar-segment:hover {
  opacity: 0.8;
  transform: scaleY(1.1);
}

.bar-segment.processing {
  pointer-events: none;
  opacity: 0.7;
}

.bar-segment.yesil {
  background-color: #20c997;
}

.bar-segment.sari {
  background-color: #ffc107;
}

.bar-segment.kirmizi {
  background-color: #dc3545;
}

.segment-label {
  font-size: 10px;
  font-weight: bold;
  color: white;
  text-shadow: 1px 1px 1px rgba(0, 0, 0, 0.5);
  white-space: nowrap;
}

/* Detay Content */
.detail-content {
  padding: 24px;
}

.detail-summary {
  margin-bottom: 20px;
}

.summary-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 10px 0;
  border-bottom: 1px solid #eee;
}

.summary-item:last-child {
  border-bottom: none;
}

.summary-item .label {
  font-weight: 500;
  color: #666;
}

.summary-item .value {
  font-weight: 600;
  color: #333;
}

.status-badge {
  padding: 4px 8px;
  border-radius: 4px;
  font-size: 12px;
  font-weight: 500;
}

.status-badge.yesil {
  background-color: #d4edda;
  color: #155724;
}

.status-badge.sari {
  background-color: #fff3cd;
  color: #856404;
}

.status-badge.kirmizi {
  background-color: #f8d7da;
  color: #721c24;
}

.detail-actions {
  text-align: center;
  padding-top: 20px;
  border-top: 1px solid #eee;
}

/* Grup Listesi */
.group-list {
  margin-top: 20px;
  padding-top: 20px;
  border-top: 2px solid #f0f0f0;
}

.group-list-title {
  margin-bottom: 15px;
  color: #333;
  font-weight: 600;
  font-size: 16px;
}

.group-items {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.group-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 15px;
  background-color: #f8f9fa;
  border-radius: 8px;
  border: 1px solid #e9ecef;
  transition: all 0.3s ease;
}

.group-item:hover {
  background-color: #e9ecef;
  transform: translateY(-1px);
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
}

.group-info {
  flex: 1;
}

.group-name {
  font-weight: 600;
  color: #333;
  font-size: 14px;
  margin-bottom: 5px;
}

.group-details {
  display: flex;
  gap: 15px;
  font-size: 12px;
}

.group-amount {
  color: #28a745;
  font-weight: 600;
}

.group-percentage {
  color: #6c757d;
  font-weight: 500;
}

/* Grup Detay Content */
.group-detail-content {
  padding: 24px;
}

.group-detail-table {
  overflow-x: auto;
  border-radius: 8px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  max-height: 600px;
  overflow-y: auto;
}

/* Tablo stilleri */
.group-detail-table .table {
  width: 100%;
  table-layout: fixed;
  border-collapse: collapse;
  background-color: white;
  font-size: 11px;
}

.group-detail-table .table th,
.group-detail-table .table td {
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  padding: 8px 6px;
}

.group-detail-table .table thead th {
  position: sticky;
  top: 80px;
  background-color: #f8f9fa;
  z-index: 5;
  border-bottom: 2px solid #dee2e6;
  font-weight: 600;
  color: #495057;
}

.group-detail-table .table td {
  border-bottom: 1px solid #dee2e6;
}

.group-detail-table .table tbody tr:hover {
  background-color: #f8f9fa;
}

.group-detail-table .table tbody tr:nth-child(even) {
  background-color: #fafafa;
}

/* Sütun genişlikleri - Grafik sütunu kaldırıldı */
.group-detail-table .table th:nth-child(1),
.group-detail-table .table td:nth-child(1) {
  width: 80px;
}
.group-detail-table .table th:nth-child(2),
.group-detail-table .table td:nth-child(2) {
  width: 120px;
}
.group-detail-table .table th:nth-child(3),
.group-detail-table .table td:nth-child(3) {
  width: 60px;
}
.group-detail-table .table th:nth-child(4),
.group-detail-table .table td:nth-child(4) {
  width: 100px;
}
.group-detail-table .table th:nth-child(5),
.group-detail-table .table td:nth-child(5) {
  width: 100px;
}
.group-detail-table .table th:nth-child(6),
.group-detail-table .table td:nth-child(6) {
  width: 80px;
}
.group-detail-table .table th:nth-child(7),
.group-detail-table .table td:nth-child(7) {
  width: 90px;
}
.group-detail-table .table th:nth-child(8),
.group-detail-table .table td:nth-child(8) {
  width: 100px;
}
.group-detail-table .table th:nth-child(9),
.group-detail-table .table td:nth-child(9) {
  width: 90px;
}
.group-detail-table .table th:nth-child(10),
.group-detail-table .table td:nth-child(10) {
  width: 90px;
}
.group-detail-table .table th:nth-child(11),
.group-detail-table .table td:nth-child(11) {
  width: 90px;
}
.group-detail-table .table th:nth-child(12),
.group-detail-table .table td:nth-child(12) {
  width: 90px;
}
.group-detail-table .table th:nth-child(13),
.group-detail-table .table td:nth-child(13) {
  width: 80px;
}
.group-detail-table .table th:nth-child(14),
.group-detail-table .table td:nth-child(14) {
  width: 80px;
}
.group-detail-table .table th:nth-child(15),
.group-detail-table .table td:nth-child(15) {
  width: 70px;
}
.group-detail-table .table th:nth-child(16),
.group-detail-table .table td:nth-child(16) {
  width: 80px;
}

/* Filtreleme Alanı */
.table-filters {
  background-color: #f8f9fa;
  padding: 15px;
  border-radius: 8px 8px 0 0;
  border: 1px solid #dee2e6;
  border-bottom: none;
  position: sticky;
  top: 0;
  z-index: 15;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
}

.filter-row {
  display: flex;
  flex-wrap: wrap;
  gap: 15px;
  align-items: flex-end;
}

.filter-item {
  display: flex;
  flex-direction: column;
  min-width: 150px;
}

.filter-item label {
  font-size: 12px;
  font-weight: 600;
  color: #495057;
  margin-bottom: 5px;
}

.filter-input {
  padding: 8px 12px;
  border: 1px solid #ced4da;
  border-radius: 4px;
  font-size: 12px;
  transition: border-color 0.3s ease;
}

.filter-input:focus {
  outline: none;
  border-color: #007bff;
  box-shadow: 0 0 0 2px rgba(0, 123, 255, 0.25);
}

/* Boş durum mesajı */
.empty-message {
  text-align: center;
  padding: 40px 20px;
  background-color: #f8f9fa;
}

.empty-state {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  color: #6c757d;
}

.empty-state h6 {
  margin: 0 0 8px 0;
  color: #495057;
  font-weight: 600;
}

.empty-state p {
  margin: 0;
  font-size: 14px;
  color: #6c757d;
}

/* Responsive filtreleme */
@media (max-width: 768px) {
  .filter-row {
    flex-direction: column;
    gap: 10px;
  }

  .filter-item {
    min-width: 100%;
  }

  .group-detail-table {
    max-height: 400px;
  }

  .group-detail-table .table th,
  .group-detail-table .table td {
    font-size: 10px;
    padding: 6px 4px;
  }
}

/* Responsive */
@media (max-width: 768px) {
  .header-content {
    flex-direction: column;
    gap: 15px;
    align-items: flex-start;
  }

  .header-actions {
    width: 100%;
    justify-content: flex-start;
    margin-right: 0;
  }

  .header-info {
    text-align: left;
  }

  .chart-row {
    flex-direction: column;
    align-items: flex-start;
    gap: 10px;
  }

  .chart-label {
    min-width: auto;
    width: 100%;
  }

  .chart-bar {
    width: 100%;
  }

  .card-header {
    padding: 16px 20px;
  }

  .chart-container,
  .detail-content,
  .group-detail-content {
    padding: 16px;
  }
}
</style>
