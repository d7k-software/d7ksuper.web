<template>
  <div style="padding: 1rem">
    <!-- Header -->
    <div class="d-flex justify-content-between align-items-center mb-3">
      <div class="d-flex align-items-center">
        <feather-icon icon="FileTextIcon" class="mr-2" size="24"></feather-icon>
        <h4 class="mb-0">B2B Satış Sipariş Onay Evrakları</h4>
      </div>
      <vs-button
        color="primary"
        icon-pack="feather"
        icon="icon-refresh-cw"
        @click="getB2BSiparisOnayEvraklari"
        :disabled="loading"
      >
        Yenile
      </vs-button>
    </div>

    <!-- Tablo Container -->
    <div style="height: 60vh; overflow-y: auto; border: 1px solid #dee2e6; border-radius: 0.25rem">
      <table class="table table-hover table-striped mb-0" style="margin-bottom: 0">
        <thead style="position: sticky; top: 0; background-color: #f8f9fa; z-index: 10">
          <tr>
            <th style="background-color: #f8f9fa; border-bottom: 2px solid #dee2e6; padding: 12px; font-weight: 600">Evrak No</th>
            <th style="background-color: #f8f9fa; border-bottom: 2px solid #dee2e6; padding: 12px; font-weight: 600">Müşteri Kodu</th>
            <th style="background-color: #f8f9fa; border-bottom: 2px solid #dee2e6; padding: 12px; font-weight: 600">Müşteri Adı</th>
            <th style="background-color: #f8f9fa; border-bottom: 2px solid #dee2e6; padding: 12px; font-weight: 600">Oluşturma Tarihi</th>
            <th style="background-color: #f8f9fa; border-bottom: 2px solid #dee2e6; padding: 12px; font-weight: 600">Teslim Tarihi</th>
            <th style="background-color: #f8f9fa; border-bottom: 2px solid #dee2e6; padding: 12px; font-weight: 600">Rev. Teslim Tarihi</th>
            <th style="background-color: #f8f9fa; border-bottom: 2px solid #dee2e6; padding: 12px; font-weight: 600; text-align: right">Tutar</th>
            <th style="background-color: #f8f9fa; border-bottom: 2px solid #dee2e6; padding: 12px; font-weight: 600">Para Birimi</th>
            <th style="background-color: #f8f9fa; border-bottom: 2px solid #dee2e6; padding: 12px; font-weight: 600">Statü</th>
            <th style="background-color: #f8f9fa; border-bottom: 2px solid #dee2e6; padding: 12px; font-weight: 600; text-align: center">Onay Sayısı</th>
            <th style="background-color: #f8f9fa; border-bottom: 2px solid #dee2e6; padding: 12px; font-weight: 600">Notlar</th>
            <th style="background-color: #f8f9fa; border-bottom: 2px solid #dee2e6; padding: 12px; font-weight: 600; text-align: center; position: sticky; right: 0; background-color: #f8f9fa">İşlem</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="(item, index) in evraklar" :key="item.EVRAKNO" @dblclick="evrakDetayGoster(item)" style="cursor: pointer">
            <td style="padding: 10px; border-bottom: 1px solid #dee2e6">{{ item.EVRAKNO }}</td>
            <td style="padding: 10px; border-bottom: 1px solid #dee2e6">{{ item.MUSTERIKODU }}</td>
            <td style="padding: 10px; border-bottom: 1px solid #dee2e6">{{ item.MUSTERIADI }}</td>
            <td style="padding: 10px; border-bottom: 1px solid #dee2e6">{{ item.OLUSTURMATARIH }}</td>
            <td style="padding: 10px; border-bottom: 1px solid #dee2e6">{{ item.TESLIMTARIHI }}</td>
            <td style="padding: 10px; border-bottom: 1px solid #dee2e6">{{ item.REVTESLIMTARIHI }}</td>
            <td style="padding: 10px; border-bottom: 1px solid #dee2e6; text-align: right">{{ formatNumber(item.TUTAR) }}</td>
            <td style="padding: 10px; border-bottom: 1px solid #dee2e6">{{ item.PRICEUNIT }}</td>
            <td style="padding: 10px; border-bottom: 1px solid #dee2e6">{{ item.STATU }}</td>
            <td style="padding: 10px; border-bottom: 1px solid #dee2e6; text-align: center">{{ item.ONAYSAYISI }}</td>
            <td style="padding: 10px; border-bottom: 1px solid #dee2e6">{{ item.SIPLEILGILINOTLAR_1 }}</td>
            <td style="padding: 10px; border-bottom: 1px solid #dee2e6; text-align: center; position: sticky; right: 0; background-color: white">
              <vs-button
                color="primary"
                size="small"
                icon-pack="feather"
                icon="icon-eye"
                @click.stop="evrakDetayGoster(item)"
              >
                Detay
              </vs-button>
            </td>
          </tr>
          <tr v-if="evraklar.length === 0">
            <td colspan="12" style="padding: 20px; text-align: center; color: #6c757d">
              Veri bulunamadı
            </td>
          </tr>
        </tbody>
        <tfoot v-if="evraklar.length > 0" style="position: sticky; bottom: 0; background-color: #f8f9fa; z-index: 10">
          <tr>
            <td colspan="6" style="padding: 12px; font-weight: 600; border-top: 2px solid #dee2e6; text-align: right">Toplam:</td>
            <td style="padding: 12px; font-weight: 600; border-top: 2px solid #dee2e6; text-align: right">{{ formatNumber(toplamTutar) }}</td>
            <td colspan="5" style="padding: 12px; border-top: 2px solid #dee2e6"></td>
          </tr>
        </tfoot>
      </table>
    </div>

    <!-- Detay Popup -->
    <vs-popup
      fullscreen
      class="holamundo"
      title="Sipariş Detayları"
      :active.sync="popupDetay"
      style="z-index: 10 !important"
    >
      <div class="vx-row" v-if="selectedEvrak">
        <div class="vx-col w-full">
          <vs-card>
            <div slot="header">
              <h4>Evrak Bilgileri</h4>
            </div>
            <div class="vx-row">
              <div class="vx-col w-full sm:w-1/3">
                <div class="mb-4">
                  <label class="text-sm font-semibold">Evrak No</label>
                  <vs-input
                    v-model="selectedEvrak.EVRAKNO"
                    class="w-full mt-1"
                    disabled
                  />
                </div>
              </div>
              <div class="vx-col w-full sm:w-1/3">
                <div class="mb-4">
                  <label class="text-sm font-semibold">Müşteri Kodu</label>
                  <vs-input
                    v-model="selectedEvrak.MUSTERIKODU"
                    class="w-full mt-1"
                    disabled
                  />
                </div>
              </div>
              <div class="vx-col w-full sm:w-1/3">
                <div class="mb-4">
                  <label class="text-sm font-semibold">Müşteri Adı</label>
                  <vs-input
                    v-model="selectedEvrak.MUSTERIADI"
                    class="w-full mt-1"
                    disabled
                  />
                </div>
              </div>
              <div class="vx-col w-full sm:w-1/3">
                <div class="mb-4">
                  <label class="text-sm font-semibold">Oluşturma Tarihi</label>
                  <vs-input
                    v-model="selectedEvrak.OLUSTURMATARIH"
                    class="w-full mt-1"
                    disabled
                  />
                </div>
              </div>
              <div class="vx-col w-full sm:w-1/3">
                <div class="mb-4">
                  <label class="text-sm font-semibold">Teslim Tarihi</label>
                  <vs-input
                    v-model="selectedEvrak.TESLIMTARIHI"
                    class="w-full mt-1"
                    disabled
                  />
                </div>
              </div>
              <div class="vx-col w-full sm:w-1/3">
                <div class="mb-4">
                  <label class="text-sm font-semibold">Tutar</label>
                  <vs-input
                    :value="formatNumber(selectedEvrak.TUTAR)"
                    class="w-full mt-1"
                    disabled
                  />
                </div>
              </div>
              <div class="vx-col w-full sm:w-1/3">
                <div class="mb-4">
                  <label class="text-sm font-semibold">Para Birimi</label>
                  <vs-input
                    v-model="selectedEvrak.PRICEUNIT"
                    class="w-full mt-1"
                    disabled
                  />
                </div>
              </div>
              <div class="vx-col w-full sm:w-1/3">
                <div class="mb-4">
                  <label class="text-sm font-semibold">Statü</label>
                  <vs-input
                    v-model="selectedEvrak.STATU"
                    class="w-full mt-1"
                    disabled
                  />
                </div>
              </div>
              <div class="vx-col w-full">
                <div class="mb-4">
                  <label class="text-sm font-semibold">Notlar</label>
                  <vs-textarea
                    v-model="selectedEvrak.SIPLEILGILINOTLAR_1"
                    class="w-full mt-1"
                    disabled
                    rows="3"
                  />
                </div>
              </div>
            </div>
          </vs-card>
        </div>
      </div>

      <!-- Detay Tablosu -->
      <div class="vx-row mt-4" v-if="detayData && detayData.length > 0">
        <div class="vx-col w-full">
          <vs-card>
            <div slot="header">
              <h4>Sipariş Kalemleri</h4>
            </div>
            <div style="height: 50vh; overflow-y: auto; border: 1px solid #dee2e6; border-radius: 0.25rem">
              <table class="table table-hover table-striped mb-0" style="margin-bottom: 0">
                <thead style="position: sticky; top: 0; background-color: #f8f9fa; z-index: 10">
                  <tr>
                    <th v-for="(value, key) in detayData[0]" :key="key" style="background-color: #f8f9fa; border-bottom: 2px solid #dee2e6; padding: 12px; font-weight: 600">
                      {{ key }}
                    </th>
                  </tr>
                </thead>
                <tbody>
                  <tr v-for="(item, index) in detayData" :key="index">
                    <td v-for="(value, key) in item" :key="key" style="padding: 10px; border-bottom: 1px solid #dee2e6">
                      {{ value }}
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </vs-card>
        </div>
      </div>
    </vs-popup>
  </div>
</template>

<script>
export default {
  name: "WebSatisSiparisOnay",
  data() {
    return {
      loading: false,
      evraklar: [],
      popupDetay: false,
      selectedEvrak: null,
      detayData: null,
    };
  },
  computed: {
    toplamTutar() {
      return this.evraklar.reduce((sum, item) => sum + (item.TUTAR || 0), 0);
    },
  },
  mounted() {
    this.getB2BSiparisOnayEvraklari();
  },
  methods: {
    async getB2BSiparisOnayEvraklari() {
      try {
        this.loading = true;
        this.$vs.loading();

        const kriterler = {
          queryKey: "B2BSiparisOnayEvraklari",
        };

        const response = await this.$http.post(
          "v1/Dynamic/GetQueryReplaceData",
          kriterler
        );

        if (response.status === 200) {
          const data = JSON.parse(response.data.data.dataJson);
          console.log("B2BSiparisOnayEvraklari Data:", data);
          console.log("B2BSiparisOnayEvraklari Response:", response.data);

          this.evraklar = data;
        }

        this.$vs.loading.close();
        this.loading = false;
      } catch (error) {
        console.error("B2BSiparisOnayEvraklari Hata:", error);
        this.$vs.loading.close();
        this.loading = false;
        const errorMessage =
          (error.response &&
            error.response.data &&
            error.response.data.Message) ||
          "Veri getirilirken bir hata oluştu.";
        this.$vs.notify({
          title: "Hata",
          text: errorMessage,
          color: "danger",
          position: "top-center",
        });
      }
    },
    async evrakDetayGoster(evrak) {
      this.selectedEvrak = evrak;
      this.popupDetay = true;

      // Detay sorgusu buraya eklenecek
      // Kullanıcı sorgu adını verdiğinde buraya eklenecek
      try {
        this.$vs.loading();
        // TODO: Detay sorgusu eklenecek
        // const kriterler = {
        //   queryKey: "B2BSiparisOnayEvrakDetay", // Kullanıcı bu sorgu adını verecek
        //   metin1: evrak.EVRAKNO,
        // };
        // const response = await this.$http.post(
        //   "v1/Dynamic/GetQueryReplaceData",
        //   kriterler
        // );
        // if (response.status === 200) {
        //   this.detayData = JSON.parse(response.data.data.dataJson);
        // }
        this.$vs.loading.close();
      } catch (error) {
        console.error("Detay getirme hatası:", error);
        this.$vs.loading.close();
        this.$vs.notify({
          title: "Hata",
          text: "Detay bilgileri getirilirken bir hata oluştu.",
          color: "danger",
          position: "top-center",
        });
      }
    },
    formatNumber(value) {
      if (!value && value !== 0) return "0.00";
      return new Intl.NumberFormat("tr-TR", {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
      }).format(value);
    },
  },
};
</script>
