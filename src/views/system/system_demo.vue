<template>
  <div class="vx-row">
    <div class="vx-col w-full">
      <vs-card class="w-full">
        <div slot="header">
          <div class="flex justify-between items-center">
            <h4 class="card-title">Demo Talepleri</h4>
            <vs-button
              @click="loadDemoRequests"
              color="primary"
              icon="refresh"
            >
              Listele
            </vs-button>
          </div>
        </div>

        <!-- Loading State -->
        <div v-if="loading" class="text-center p-5">
          <vs-loading />
          <p>Demo talepleri yükleniyor...</p>
        </div>

        <!-- Demo Requests Table -->
        <div v-else>
          <vs-table
            :data="demoRequests"
            :max-items="15"
            pagination
            search
            stripe
            hover-flat
            class="vs-table-dark"
            style="height: 67vh; overflow-y: auto"
          >
            <template slot="thead">
              <vs-th sort-key="caption">Firma Adı</vs-th>
              <vs-th sort-key="firstName">Ad</vs-th>
              <vs-th sort-key="lastName">Soyad</vs-th>
              <vs-th sort-key="email">E-posta</vs-th>
              <vs-th sort-key="phone">Telefon</vs-th>
              <vs-th sort-key="wherePlatform">Platform</vs-th>
              <vs-th sort-key="corporate">Kurumsal</vs-th>

              <vs-th sort-key="createdAt">Oluşturulma Tarihi</vs-th>
              <vs-th>İşlemler</vs-th>
            </template>

            <template slot-scope="{ data }">
              <vs-tr :key="indextr" v-for="(tr, indextr) in data">
                <vs-td :data="tr.caption">{{ tr.caption }}</vs-td>
                <vs-td :data="tr.firstName">{{ tr.firstName }}</vs-td>
                <vs-td :data="tr.lastName">{{ tr.lastName }}</vs-td>
                <vs-td :data="tr.email">{{ tr.email }}</vs-td>
                <vs-td :data="tr.phone">{{ tr.phone }}</vs-td>
                <vs-td :data="tr.wherePlatform">{{ tr.wherePlatform }}</vs-td>
                <vs-td :data="tr.corporate">
                  <vs-chip
                    :color="tr.corporate ? 'success' : 'warning'"
                    size="small"
                  >
                    {{ tr.corporate ? "Kurumsal" : "Bireysel" }}
                  </vs-chip>
                </vs-td>

                <vs-td :data="tr.createdAt">{{
                  formatDate(tr.createdAt)
                }}</vs-td>
                <vs-td>
                  <div class="flex">
                    <vs-button
                      color="success"
                      type="border"
                      size="small"
                      icon="remove_red_eye"
                      @click="viewDemoRequest(tr)"
                      class="mr-2"
                    >
                      Detay
                    </vs-button>
                    <vs-button
                      v-if="!tr.isProcessed"
                      color="primary"
                      type="filled"
                      size="small"
                      @click="openDraftSelectionModal(tr)"
                    >
                      Hesap Oluştur
                    </vs-button>
                    <vs-chip v-else color="success" size="small"
                      >Tamamlandı</vs-chip
                    >
                  </div>
                </vs-td>
              </vs-tr>
            </template>
          </vs-table>
        </div>
      </vs-card>

      <!-- Draft Selection Modal -->
      <vs-popup
        :active.sync="showDraftModal"
        title="Taslak Firma Seçimi"
        class="holamundo"
      >
        <div class="p-5">
          <div v-if="loadingDrafts" class="text-center p-5">
            <vs-loading />
            <p>Taslaklar yükleniyor...</p>
          </div>

          <div v-else>
            <p class="mb-4">
              Demo hesabı oluşturmak için bir taslak firma seçin:
            </p>

            <vs-table :data="drafts" max-items="5" class="vs-table-dark">
              <template slot="thead">
                <vs-th>Caption</vs-th>
                <vs-th>Müşteri Sayısı</vs-th>
                <vs-th>İşlemler</vs-th>
              </template>

              <template slot-scope="{ data }">
                <vs-tr :key="indextr" v-for="(tr, indextr) in data">
                  <vs-td :data="tr.caption">{{ tr.caption }}</vs-td>
                  <vs-td :data="tr.customerCount">{{ tr.customerCount }}</vs-td>
                  <vs-td>
                    <vs-button
                      color="success"
                      type="filled"
                      size="small"
                      @click="confirmCreateCustomer(tr)"
                    >
                      Seç
                    </vs-button>
                  </vs-td>
                </vs-tr>
              </template>
            </vs-table>
          </div>
        </div>
      </vs-popup>

      <!-- Demo Request Detail Modal -->
      <vs-popup
        :active.sync="showDetailModal"
        title="Demo Talep Detayları"
        class="holamundo"
        :fullscreen="false"
        :width="'90%'"
        :max-width="'1400px'"
      >
        <div class="p-5">
          <div v-if="selectedDemoRequest">
            <vs-form class="demo-request-form">
              <div class="vx-row">
                <!-- Personal Information -->
                <div class="vx-col md:w-1/2 w-full">
                  <vs-card>
                    <div slot="header">
                      <h4>Kişisel Bilgiler</h4>
                    </div>
                    <vs-input
                      label="Ad"
                      v-model="selectedDemoRequest.firstName"
                      disabled
                      class="mb-3"
                    />
                    <vs-input
                      label="Soyad"
                      v-model="selectedDemoRequest.lastName"
                      disabled
                      class="mb-3"
                    />
                    <vs-input
                      label="E-posta"
                      v-model="selectedDemoRequest.email"
                      disabled
                      class="mb-3"
                    />
                    <vs-input
                      label="Telefon"
                      v-model="selectedDemoRequest.phone"
                      disabled
                      class="mb-3"
                    />
                  </vs-card>
                </div>

                <!-- Company Information -->
                <div class="vx-col md:w-1/2 w-full">
                  <vs-card>
                    <div slot="header">
                      <h4>Firma Bilgileri</h4>
                    </div>
                    <vs-input
                      label="Firma Adı (Caption)"
                      v-model="selectedDemoRequest.caption"
                      disabled
                      class="mb-3"
                    />
                    <vs-input
                      label="Firma Uzun Adı (Description)"
                      v-model="selectedDemoRequest.description"
                      disabled
                      class="mb-3"
                    />
                    <vs-input
                      label="Vergi Numarası"
                      v-model="selectedDemoRequest.taxNumber"
                      disabled
                      class="mb-3"
                    />
                    <vs-input
                      label="Vergi Dairesi"
                      v-model="selectedDemoRequest.taxOffice"
                      disabled
                      class="mb-3"
                    />
                  </vs-card>
                </div>

                <!-- Address Information -->
                <div class="vx-col md:w-1/2 w-full">
                  <vs-card>
                    <div slot="header">
                      <h4>Adres Bilgileri</h4>
                    </div>
                    <vs-textarea
                      label="Adres"
                      v-model="selectedDemoRequest.address"
                      disabled
                      class="mb-3"
                    />
                    <vs-input
                      label="Şehir"
                      v-model="selectedDemoRequest.city"
                      disabled
                      class="mb-3"
                    />
                    <vs-input
                      label="Ülke"
                      v-model="selectedDemoRequest.country"
                      disabled
                      class="mb-3"
                    />
                  </vs-card>
                </div>

                <!-- System Information -->
                <div class="vx-col md:w-1/2 w-full">
                  <vs-card>
                    <div slot="header">
                      <h4>Sistem Bilgileri</h4>
                    </div>
                    <vs-input
                      label="Platform"
                      v-model="selectedDemoRequest.wherePlatform"
                      disabled
                      class="mb-3"
                    />
                    <vs-input
                      label="Web Sitesi"
                      v-model="selectedDemoRequest.webSiteAddress"
                      disabled
                      class="mb-3"
                    />
                    <div class="mb-3">
                      <label class="vs-label">Kurumsal</label>
                      <vs-chip
                        :color="
                          selectedDemoRequest.corporate ? 'success' : 'warning'
                        "
                      >
                        {{ selectedDemoRequest.corporate ? "Evet" : "Hayır" }}
                      </vs-chip>
                    </div>
                    <div class="mb-3">
                      <label class="vs-label">İşlenmiş</label>
                      <vs-chip
                        :color="
                          selectedDemoRequest.isProcessed ? 'success' : 'danger'
                        "
                      >
                        {{ selectedDemoRequest.isProcessed ? "Evet" : "Hayır" }}
                      </vs-chip>
                    </div>
                    <div class="mb-3">
                      <label class="vs-label">Tamamlanmış</label>
                      <vs-chip
                        :color="
                          selectedDemoRequest.isFinish ? 'success' : 'danger'
                        "
                      >
                        {{ selectedDemoRequest.isFinish ? "Evet" : "Hayır" }}
                      </vs-chip>
                    </div>
                  </vs-card>
                </div>

                <!-- Dates -->
                <div class="vx-col w-full">
                  <vs-card>
                    <div slot="header">
                      <h4>Tarih Bilgileri</h4>
                    </div>
                    <div class="vx-row">
                      <div class="vx-col md:w-1/2 w-full">
                        <vs-input
                          label="Oluşturulma Tarihi"
                          :value="formatDate(selectedDemoRequest.createdAt)"
                          disabled
                          class="mb-3"
                        />
                      </div>
                    </div>
                  </vs-card>
                </div>
              </div>
            </vs-form>
          </div>
        </div>
      </vs-popup>
    </div>
  </div>
</template>

<script>
export default {
  name: "SystemDemo",
  data() {
    return {
      demoRequests: [],
      drafts: [],
      loading: false,
      loadingDrafts: false,
      showDraftModal: false,
      showDetailModal: false,
      selectedDemoRequest: null,
      selectedDraft: null,
    };
  },
  mounted() {
    this.loadDemoRequests();
  },
  methods: {
    async loadDemoRequests() {
      this.$vs.loading();
      try {
        const response = await this.$http.get("diji/GetDemoRequests");
        this.demoRequests = response.data;
      } catch (error) {
        this.$vs.notify({
          title: "Hata",
          text: "Demo talepleri yüklenirken bir hata oluştu",
          color: "danger",
        });
        console.error("Demo requests loading error:", error);
      } finally {
        this.$vs.loading.close();
      }
    }, 
    viewDemoRequest(demoRequest) {
      this.selectedDemoRequest = { ...demoRequest };
      this.showDetailModal = true;
    }, 
    async openDraftSelectionModal(demoRequest) {
      this.selectedDemoRequest = demoRequest;
      this.showDraftModal = true;
      await this.loadDrafts();
    }, 
    async loadDrafts() {
      this.loadingDrafts = true;
      try {
        const response = await this.$http.get("diji/GetDrafts");
        this.drafts = response.data;
      } catch (error) {
        this.$vs.notify({
          title: "Hata",
          text: "Taslaklar yüklenirken bir hata oluştu",
          color: "danger",
        });
        console.error("Drafts loading error:", error);
      } finally {
        this.loadingDrafts = false;
      }
    }, 
    confirmCreateCustomer(selectedDraft) {
      this.selectedDraft = selectedDraft;
      this.$vs.dialog({
        type: "confirm",
        color: "primary",
        title: "Onay",
        text: `"${selectedDraft.caption}" taslağını seçerek demo hesabı oluşturmak istediğinizden emin misiniz?`,
        acceptText: "Evet, Oluştur",
        cancelText: "İptal",
        accept: this.createCustomer,
      });
    }, 
    async createCustomer() {
      this.$vs.loading();
      try {
        const request = {
          id: this.selectedDemoRequest.id,
          packetId: this.selectedDemoRequest.packetId,
          familyCustomerId: this.selectedDraft.familyCustomerId,
          firstName: this.selectedDemoRequest.firstName,
          lastName: this.selectedDemoRequest.lastName,
          caption:
            this.selectedDemoRequest.caption || this.selectedDraft.caption,
          description:
            this.selectedDemoRequest.caption || this.selectedDraft.caption,
          email: this.selectedDemoRequest.email,
          phone: this.selectedDemoRequest.phone,
          corporate: this.selectedDemoRequest.corporate,
          taxNumber: this.selectedDemoRequest.taxNumber,
          taxOffice: this.selectedDemoRequest.taxOffice,
          webSiteAddress: this.selectedDemoRequest.webSiteAddress,
          address: this.selectedDemoRequest.address,
          city: this.selectedDemoRequest.city,
          country: this.selectedDemoRequest.country,
        };

        await this.$http.post("diji/CreateNewCustomer", request);

        this.$vs.notify({
          title: "Başarılı",
          text: "Demo hesabı başarıyla oluşturuldu",
          color: "success",
        });

        // Update the demo request as processed
        this.selectedDemoRequest.isProcessed = true;
        this.selectedDemoRequest.processedAt = new Date().toISOString();

        this.showDraftModal = false;
        this.selectedDemoRequest = null;
        this.selectedDraft = null;
      } catch (error) {
        this.$vs.notify({
          title: "Hata",
          text: "Hesap oluşturulurken bir hata oluştu",
          color: "danger",
        });
        console.error("Customer creation error:", error);
      } finally {
        this.$vs.loading.close();
      }
    }, 
    formatDate(dateString) {
      if (!dateString) return "-";
      const date = new Date(dateString);
      return date.toLocaleDateString("tr-TR", {
        year: "numeric",
        month: "2-digit",
        day: "2-digit",
        hour: "2-digit",
        minute: "2-digit",
      });
    },
  },
};
</script>

<style scoped>
.card-title {
  margin-bottom: 0;
}
</style>
