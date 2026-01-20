<template>
  <div class="p-4">
    <!-- Header with Title and Refresh Button -->
    <div class="vx-row mb-4">
      <div class="vx-col w-full flex items-center justify-between">
        <vs-button
          icon="refresh"
          color="primary"
          @click="loadData"
          :disabled="isLoading"
        >
          Yenile
        </vs-button>
      </div>
    </div>

    <!-- Loading State -->
    <div v-if="isLoading && evraklar.length === 0" class="text-center py-8">
      <vs-progress indeterminate color="primary"></vs-progress>
      <p class="mt-4">Yükleniyor...</p>
    </div>

    <!-- Empty State -->
    <div
      v-else-if="!isLoading && evraklar.length === 0"
      class="text-center py-8"
    >
      <p class="text-gray-500">Henüz evrak bulunmamaktadır.</p>
    </div>

    <!-- Evraklar Table -->
    <div v-else class="vx-card">
      <div style="overflow-x: auto">
        <table
          class="table table-hover table-striped"
          style="width: 100%; margin-bottom: 0"
        >
          <thead
            style="
              background-color: #f8f9fa;
              position: sticky;
              top: 0;
              z-index: 10;
            "
          >
            <tr>
              <th
                style="
                  padding: 12px;
                  border-bottom: 2px solid #dee2e6;
                  font-weight: 600;
                  white-space: nowrap;
                "
              >
                Evrak No
              </th>
              <th
                style="
                  padding: 12px;
                  border-bottom: 2px solid #dee2e6;
                  font-weight: 600;
                  white-space: nowrap;
                "
              >
                Cari Hesap Kodu
              </th>
              <th
                style="
                  padding: 12px;
                  border-bottom: 2px solid #dee2e6;
                  font-weight: 600;
                  white-space: nowrap;
                "
              >
                Cari Adı
              </th>
              <th
                style="
                  padding: 12px;
                  border-bottom: 2px solid #dee2e6;
                  font-weight: 600;
                  white-space: nowrap;
                "
              >
                Tarih
              </th>
              <th
                style="
                  padding: 12px;
                  border-bottom: 2px solid #dee2e6;
                  font-weight: 600;
                  white-space: nowrap;
                  text-align: center;
                  position: sticky;
                  right: 0;
                  background-color: #f8f9fa;
                "
              >
                İşlemler
              </th>
            </tr>
          </thead>
          <tbody>
            <tr
              v-for="evrak in evraklar"
              :key="evrak.EVRAKNO"
              style="cursor: pointer"
              @dblclick="evrakDetayGoster(evrak)"
            >
              <td style="padding: 10px; border-bottom: 1px solid #dee2e6">
                <span style="color: #e74c3c; font-weight: 600">{{
                  evrak.EVRAKNO
                }}</span>
              </td>
              <td style="padding: 10px; border-bottom: 1px solid #dee2e6">
                {{ evrak.CARIHESAPCODE }}
              </td>
              <td style="padding: 10px; border-bottom: 1px solid #dee2e6">
                {{ evrak.CAD }}
              </td>
              <td style="padding: 10px; border-bottom: 1px solid #dee2e6">
                {{ formatDate(evrak.TARIH) }}
              </td>
              <td
                style="
                  padding: 10px;
                  border-bottom: 1px solid #dee2e6;
                  text-align: center;
                  position: sticky;
                  right: 0;
                  background-color: white;
                "
              >
                <vs-button
                  color="primary"
                  size="small"
                  icon-pack="feather"
                  icon="icon-eye"
                  @click.stop="evrakDetayGoster(evrak)"
                >
                  Detay
                </vs-button>
              </td>
            </tr>
            <tr v-if="evraklar.length === 0">
              <td
                colspan="5"
                style="padding: 20px; text-align: center; color: #6c757d"
              >
                Veri bulunamadı
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>

    <!-- Detay Popup -->
    <vs-popup
      fullscreen
      class="holamundo"
      :title="`Satıştan İade Onay Detay - ${
        selectedEvrak ? selectedEvrak.EVRAKNO : ''
      }`"
      :active.sync="popupDetay"
      style="z-index: 20000 !important"
    >
      <div v-if="selectedEvrak" class="p-4">
        <!-- Evrak Bilgileri Card -->
        <vx-card class="mb-4">
          <div class="vx-row">
            <div class="vx-col w-full sm:w-1/3 mb-2">
              <h6 class="mb-1 text-muted small">Evrak No</h6>
              <p class="mb-0 font-weight-bold text-primary">
                {{ selectedEvrak.EVRAKNO }}
              </p>
            </div>
            <div class="vx-col w-full sm:w-1/3 mb-2">
              <h6 class="mb-1 text-muted small">Tarih</h6>
              <p class="mb-0 font-weight-bold">
                {{ formatDate(selectedEvrak.TARIH) }}
              </p>
            </div>
            <div class="vx-col w-full sm:w-1/3 mb-2">
              <h6 class="mb-1 text-muted small">Cari Hesap Kodu</h6>
              <p class="mb-0 font-weight-bold">
                {{ selectedEvrak.CARIHESAPCODE }}
              </p>
            </div>
            <div class="vx-col w-full mb-2">
              <h6 class="mb-1 text-muted small">Cari Adı</h6>
              <p class="mb-0 font-weight-bold">{{ selectedEvrak.CAD }}</p>
            </div>
            <div class="vx-col w-full sm:w-1/3 mb-2">
              <h6 class="mb-1 text-muted small">Depo</h6>
              <p class="mb-0 font-weight-bold">{{ selectedEvrak.DEPO }}</p>
            </div>
          </div>
        </vx-card>

        <!-- Action Buttons -->
        <div class="vx-row mb-4">
          <div class="vx-col w-full sm:w-1/2 mb-2 sm:mb-0">
            <vs-button
              color="success"
              class="w-full"
              icon="check"
              @click="onayla"
              :disabled="isProcessing"
            >
              ONAYLA
            </vs-button>
          </div>
          <div class="vx-col w-full sm:w-1/2">
            <vs-button
              color="danger"
              class="w-full"
              icon="close"
              @click="reddet"
              :disabled="isProcessing"
            >
              RED
            </vs-button>
          </div>
        </div>

        <!-- Satırlar Listesi -->
        <div v-if="detaySatirlar.length > 0">
          <h4 class="mb-3">Satırlar</h4>
          <div class="vx-card">
            <div style="overflow-x: auto">
              <table
                class="table table-hover table-striped"
                style="width: 100%; margin-bottom: 0"
              >
                <thead style="background-color: #f8f9fa">
                  <tr>
                    <th
                      style="
                        padding: 12px;
                        border-bottom: 2px solid #dee2e6;
                        font-weight: 600;
                      "
                    >
                      Kod
                    </th>
                    <th
                      style="
                        padding: 12px;
                        border-bottom: 2px solid #dee2e6;
                        font-weight: 600;
                      "
                    >
                      Ad
                    </th>
                    <th
                      style="
                        padding: 12px;
                        border-bottom: 2px solid #dee2e6;
                        font-weight: 600;
                        text-align: right;
                      "
                    >
                      Miktar
                    </th>
                    <th
                      style="
                        padding: 12px;
                        border-bottom: 2px solid #dee2e6;
                        font-weight: 600;
                      "
                    >
                      Birim
                    </th>
                  </tr>
                </thead>
                <tbody>
                  <tr v-for="(satir, index) in detaySatirlar" :key="index">
                    <td style="padding: 10px; border-bottom: 1px solid #dee2e6">
                      {{ satir.KOD }}
                    </td>
                    <td style="padding: 10px; border-bottom: 1px solid #dee2e6">
                      {{ satir.AD }}
                    </td>
                    <td
                      style="
                        padding: 10px;
                        border-bottom: 1px solid #dee2e6;
                        text-align: right;
                      "
                    >
                      {{ formatNumber(satir.SF_MIKTAR) }}
                    </td>
                    <td style="padding: 10px; border-bottom: 1px solid #dee2e6">
                      {{ satir.SF_SF_UNIT }}
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>

        <!-- Empty State for Satirlar -->
        <div v-else-if="!detayLoading" class="text-center py-8">
          <p class="text-gray-500">Satır bulunmamaktadır.</p>
        </div>

        <!-- Loading State for Satirlar -->
        <div v-else class="text-center py-8">
          <vs-progress indeterminate color="primary"></vs-progress>
          <p class="mt-4">Satırlar yükleniyor...</p>
        </div>
      </div>
    </vs-popup>
  </div>
</template>

<script>
export default {
  name: "WebSatistanIadeOnay",
  props: {
    comp: {
      type: Object,
      default: null,
    },
  },
  data() {
    return {
      evraklar: [],
      isLoading: false,
      popupDetay: false,
      selectedEvrak: null,
      detaySatirlar: [],
      detayLoading: false,
      isProcessing: false,
    };
  },
  mounted() {
    this.loadData();
  },
  methods: {
    async loadData() {
      this.isLoading = true;
      try {
        const request = {
          queryKey: "SatistaniadeOnaylananEvraklariGetir",
        };

        const response = await this.$http.post(
          "v1/Dynamic/GetQueryReplaceData",
          request
        );

        if (response.status === 200) {
          const dataJson = JSON.parse(response.data.data.dataJson);
          this.evraklar = dataJson || [];
        } else {
          this.$vs.notify({
            title: "Hata",
            text: "Veriler yüklenirken bir hata oluştu.",
            color: "danger",
            position: "top-center",
          });
        }
      } catch (error) {
        console.error("Load data error:", error);
        const errorMessage =
          (error.response &&
            error.response.data &&
            error.response.data.Message) ||
          "Veriler yüklenirken bir hata oluştu.";
        this.$vs.notify({
          title: "Hata",
          text: errorMessage,
          color: "danger",
          position: "top-center",
        });
      } finally {
        this.isLoading = false;
      }
    },
    async evrakDetayGoster(evrak) {
      this.selectedEvrak = evrak;
      this.popupDetay = true;
      this.detaySatirlar = [];
      this.detayLoading = true;

      try {
        const request = {
          queryKey: "SatistaniadeOnaylananSatirlariGetir",
          metin1: evrak.EVRAKNO,
        };

        const response = await this.$http.post(
          "v1/Dynamic/GetQueryReplaceData",
          request
        );

        if (response.status === 200) {
          const dataJson = JSON.parse(response.data.data.dataJson);
          this.detaySatirlar = dataJson || [];
        } else {
          this.$vs.notify({
            title: "Hata",
            text: "Satırlar yüklenirken bir hata oluştu.",
            color: "danger",
            position: "top-center",
          });
        }
      } catch (error) {
        console.error("Load satirlar error:", error);
        this.$vs.notify({
          title: "Hata",
          text: "Satırlar yüklenirken bir hata oluştu.",
          color: "danger",
          position: "top-center",
        });
      } finally {
        this.detayLoading = false;
      }
    },
    onayla() {
      if (!this.selectedEvrak) return;

      this.$vs.dialog({
        type: "confirm",
        color: "success",
        title: "Evrak Onay",
        text: `${this.selectedEvrak.EVRAKNO} nolu evrağı onaylamak istediğinize emin misiniz?`,
        acceptText: "Evet, Onayla",
        cancelText: "İptal",
        accept: async () => {
          await this.onaylaGonder();
        },
      });
    },
    async onaylaGonder() {
      this.isProcessing = true;
      try {
        this.$vs.loading();

        const jsonmodel = this.selectedEvrak;
        const jsonconvert = JSON.stringify(jsonmodel);

        const request = {
          FunctionName: "d7kRun",
          MacroName: "D7KSUP007",
          JsonParams: jsonconvert,
          MacroKey: "SatistanİadeEvrakDuzenle",
        };

        const response = await this.$http.post("Com/RunMacroWithAuth", request);

        this.$vs.loading.close();

        if (response.status === 200) {
          const responseData =
            typeof response.data.data === "string"
              ? JSON.parse(response.data.data)
              : response.data.data;

          if (
            responseData.result === false ||
            response.data.succeeded === false
          ) {
            this.$vs.notify({
              title: "Hata",
              text:
                responseData.message ||
                response.data.message ||
                "Onay işlemi başarısız oldu.",
              color: "danger",
              position: "top-center",
            });
            return;
          }

          this.$vs.notify({
            title: "Başarılı",
            text: "Evrak başarıyla onaylandı.",
            color: "success",
            position: "top-center",
          });

          // Close popup and refresh list
          this.popupDetay = false;
          await this.loadData();
        }
      } catch (error) {
        console.error("Onay işlemi hatası:", error);
        this.$vs.loading.close();
        const errorMessage =
          (error.response &&
            error.response.data &&
            error.response.data.message) ||
          "Onay işlemi sırasında bir hata oluştu.";
        this.$vs.notify({
          title: "Hata",
          text: errorMessage,
          color: "danger",
          position: "top-center",
        });
      } finally {
        this.isProcessing = false;
      }
    },
    reddet() {
      if (!this.selectedEvrak) return;

      this.$vs.dialog({
        type: "confirm",
        color: "danger",
        title: "Evrak Red",
        text: `${this.selectedEvrak.EVRAKNO} nolu evrağı reddetmek istediğinize emin misiniz?`,
        acceptText: "Evet, Reddet",
        cancelText: "İptal",
        accept: async () => {
          await this.reddetGonder();
        },
      });
    },
    async reddetGonder() {
      this.isProcessing = true;
      try {
        this.$vs.loading();

        const jsonmodel = {
          DocNo: this.selectedEvrak.EVRAKNO,
          ModulName: "STOK29I",
          Firma: "",
        };
        const jsonconvert = JSON.stringify(jsonmodel);

        const request = {
          FunctionName: "d7kRun",
          MacroName: "D7KSUP007",
          JsonParams: jsonconvert,
          MacroKey: "EvrakSil",
        };

        const response = await this.$http.post("Com/RunMacroWithAuth", request);

        this.$vs.loading.close();

        if (response.status === 200) {
          const responseData =
            typeof response.data.data === "string"
              ? JSON.parse(response.data.data)
              : response.data.data;

          if (
            responseData.result === false ||
            response.data.succeeded === false
          ) {
            this.$vs.notify({
              title: "Hata",
              text:
                responseData.message ||
                response.data.message ||
                "Red işlemi başarısız oldu.",
              color: "danger",
              position: "top-center",
            });
            return;
          }

          this.$vs.notify({
            title: "Başarılı",
            text: "Evrak başarıyla reddedildi.",
            color: "success",
            position: "top-center",
          });

          // Close popup and refresh list
          this.popupDetay = false;
          await this.loadData();
        }
      } catch (error) {
        console.error("Red işlemi hatası:", error);
        this.$vs.loading.close();
        const errorMessage =
          (error.response &&
            error.response.data &&
            error.response.data.message) ||
          "Red işlemi sırasında bir hata oluştu.";
        this.$vs.notify({
          title: "Hata",
          text: errorMessage,
          color: "danger",
          position: "top-center",
        });
      } finally {
        this.isProcessing = false;
      }
    },
    formatDate(date) {
      try {
        if (!date) return "";
        // Handle date format like "2026/01/12"
        if (typeof date === "string" && date.includes("/")) {
          const parts = date.split("/");
          if (parts.length === 3) {
            return `${parts[2]}.${parts[1]}.${parts[0]}`;
          }
        }
        const d = new Date(date);
        if (isNaN(d.getTime())) {
          const s = ("" + date).split("T")[0];
          if (s) {
            const parts = s.split("-");
            if (parts.length === 3) {
              return `${parts[2]}.${parts[1]}.${parts[0]}`;
            }
          }
          return "";
        }
        const dd = ("" + d.getDate()).padStart(2, "0");
        const mm = ("" + (d.getMonth() + 1)).padStart(2, "0");
        const yy = d.getFullYear();
        return `${dd}.${mm}.${yy}`;
      } catch (e) {
        return "";
      }
    },
    formatNumber(value) {
      if (value === null || value === undefined || value === "") return "0";
      const num = parseFloat(value);
      if (isNaN(num)) return "0";
      return num.toLocaleString("tr-TR", {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
      });
    },
  },
};
</script>

<style lang="scss" scoped>
.table {
  thead th {
    border-top: none;
  }
  tbody tr:hover {
    background-color: #f8f9fa;
  }
}
</style>
