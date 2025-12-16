<template>
  <div id="packet-page">
    <!-- HEADER -->
    <div class="vx-row mb-6">
      <div class="vx-col w-full">
        <div class="flex items-center justify-between flex-wrap">
          <div>
            <h2 class="text-2xl font-semibold">Lisans Paketleri</h2>
            <p class="text-grey mt-2">Sistem lisans paketlerini yönetin</p>
          </div>

          <div class="flex gap-2">
            <!-- Butonlar için ayrı div + gap -->
            <vs-button
              color="primary"
              type="filled"
              icon-pack="feather"
              icon="icon-list"
              @click="getData()"
            >
              Listele
            </vs-button>

            <vs-button
              color="primary"
              type="filled"
              icon-pack="feather"
              icon="icon-plus"
              @click="addNew()"
            >
              Yeni Paket Ekle
            </vs-button>
          </div>
        </div>
      </div>

  
    </div>
        <!-- FİLTRELER -->
    <div class="vx-row mb-4">
        <div class="vx-col w-full md:w-1/2 lg:w-1/3 xl:w-1/4">
          <vs-select
            v-model="ozelFilter"
            placeholder="Özel Paket Filtresi"
            class="w-full"
            autocomplete
            @change="applyFilters"
          >
            <vs-select-item value="" text="Tümü" />
            <vs-select-item value="ozel" text="Özel Paketler" />
            <vs-select-item value="normal" text="Özel Olmayan" />
          </vs-select>
        </div>
      </div>

    <!-- PAKET KARTLARI -->
    <div class="vx-row">
      <div
        class="vx-col w-full md:w-1/2 lg:w-1/3 xl:w-1/4 mb-6"
        v-for="packet in filteredPackets"
        :key="packet.id"
      >
        <vs-card class="h-full flex flex-col">
          <div slot="header" class="relative px-4 pt-4 pb-2">
            <div class="flex items-center justify-between">
              <div class="flex-1"></div>
              <h4 class="text-lg font-semibold text-center flex-1 px-4">
                {{ packet.paketAdi }}
              </h4>
              <div class="flex-1 flex justify-end">
                <div class="flex flex-col gap-1">
                  <div v-if="packet.ozelMi">
                    <vs-chip color="warning" size="small">
                      <feather-icon icon="StarIcon" size="12" class="mr-1"></feather-icon>
                      Özel
                    </vs-chip>
                  </div>
                  <div v-if="packet.satilabilir">
                    <vs-chip color="success" size="small">
                      <feather-icon icon="ShoppingCartIcon" size="12" class="mr-1"></feather-icon>
                      Satılabilir
                    </vs-chip>
                  </div>
                  <div v-else>
                    <vs-chip color="dark" size="small">
                      <feather-icon icon="ShoppingCartIcon" size="12" class="mr-1"></feather-icon>
                      Satılamaz
                    </vs-chip>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div class="p-4 flex-1 flex flex-col">
            <!-- FİYATLAR -->
            <div class="mb-4 pb-4" style="border-bottom: 1px solid #f0f0f0">
              <div class="flex items-center justify-between mb-3">
                <span class="text-sm text-grey">Aylık</span>
                <span class="text-xl font-bold text-primary">
                  {{ formatPrice(packet.aylikFiyat) }} {{ packet.paraBirimi }}
                </span>
              </div>
              <div class="flex items-center justify-between">
                <span class="text-sm text-grey">Yıllık</span>
                <span class="text-lg font-semibold text-success">
                  {{ formatPrice(packet.yillikFiyat) }} {{ packet.paraBirimi }}
                </span>
              </div>
            </div>

            <!-- ÖZELLİKLER -->
            <div class="mb-4 pb-4" style="border-bottom: 1px solid #f0f0f0">
              <div class="flex items-center mb-3">
                <feather-icon
                  icon="UsersIcon"
                  size="16"
                  class="mr-2 text-primary"
                ></feather-icon>
                <span class="text-sm"
                  >{{ packet.kullaniciSayisi }} Kullanıcı</span
                >
              </div>
              <div class="flex items-center mb-3" v-if="packet.destekVarMi">
                <feather-icon
                  icon="HeadphonesIcon"
                  size="16"
                  class="mr-2 text-success"
                ></feather-icon>
                <span class="text-sm">Teknik Destek Var</span>
              </div>
              <div class="flex items-center mb-3" v-else>
                <feather-icon
                  icon="HeadphonesIcon"
                  size="16"
                  class="mr-2 text-danger"
                ></feather-icon>
                <span class="text-sm">Teknik Destek Yok</span>
              </div>
              <div class="flex items-center mb-3" v-if="packet.oturumSiniri">
                <feather-icon
                  icon="ShieldIcon"
                  size="16"
                  class="mr-2 text-warning"
                ></feather-icon>
                <span class="text-sm">Oturum Sınırı Var</span>
              </div>
              <div class="flex items-center mb-3" v-else>
                <feather-icon
                  icon="ShieldIcon"
                  size="16"
                  class="mr-2 text-grey"
                ></feather-icon>
                <span class="text-sm">Oturum Sınırı Yok</span>
              </div>
              
              <div class="flex items-center" v-if="packet.user">
                <feather-icon
                  icon="UserIcon"
                  size="16"
                  class="mr-2 text-info"
                ></feather-icon>
                <span class="text-sm">
                  {{ packet.user.email }}
                </span>
              </div>
            </div>
            
            <!-- Açıklama - En alta taşındı -->
            <div class="mb-4">
              <div class="flex items-start" v-if="packet.aciklama">
                <feather-icon
                  icon="InfoIcon"
                  size="16"
                  class="mr-2 text-grey flex-shrink-0"
                  style="margin-top: 2px;"
                ></feather-icon>
                <div class="text-sm text-grey rich-content-fixed" v-html="packet.aciklama"></div>
              </div>
              <div class="flex items-start" v-else>
                <feather-icon
                  icon="InfoIcon"
                  size="16"
                  class="mr-2 text-grey flex-shrink-0"
                  style="margin-top: 2px;"
                ></feather-icon>
                <div class="text-sm text-grey text-opacity-50 italic">Açıklama yok</div>
              </div>
            </div>
          </div>

          <div class="flex">
            <vs-button
              color="success"
              type="filled"
              icon-pack="feather"
              icon="icon-edit"
              class="w-full mr-1"
              @click="duzenle(packet)"
            >
              Düzenle
            </vs-button>

            <vs-button
              color="danger"
              type="filled"
              icon-pack="feather"
              icon="icon-trash"
              class="w-full ml-1"
              @click="deletePacket(packet)"
            >
              Sil
            </vs-button>
          </div>
        </vs-card>
      </div>

      <!-- EMPTY STATE -->
      <div class="vx-col w-full" v-if="filteredPackets.length === 0">
        <vs-card class="text-center py-12">
          <div class="p-8">
            <feather-icon
              icon="PackageIcon"
              size="64"
              class="text-grey mb-4"
            ></feather-icon>
            <h3 class="text-xl font-semibold mb-3">Henüz paket yok</h3>
            <p class="text-grey mb-6">İlk lisans paketinizi oluşturun</p>
            <vs-button color="primary" type="filled" @click="addNew()">
              Paket Ekle
            </vs-button>
          </div>
        </vs-card>
      </div>
    </div>

    <!-- DÜZENLE POPUP -->
    <vs-popup
      fullscreen
      class="holamundo"
      title="Paket Düzenle"
      height="80vh"
      :active.sync="popupActivo"
    >
      <div class="vx-row mb-4">
        <div class="vx-col w-full lg:w-6/12 pr-3">
          <vs-input
            style="width: 100%"
            label="Paket Adı"
            v-if="selectedPacket"
            v-model="selectedPacket.paketAdi"
          />
        </div>
        <div class="vx-col w-full lg:w-6/12 pl-3">
          <vs-select
            autocomplete
            class="selectExample w-full"
            label="Para Birimi"
            v-model="selectedPacket.paraBirimi"
            v-if="selectedPacket"
          >
            <vs-select-item value="USD" text="USD" />
            <vs-select-item value="TL" text="TL" />
            <vs-select-item value="EURO" text="EURO" />
          </vs-select>
        </div>
      </div>
      <div class="vx-row mb-4">
        <div class="vx-col w-full">
          <label class="vs-label">Açıklama</label>
          <RichTextEditor
            v-if="selectedPacket"
            v-model="selectedPacket.aciklama"
            placeholder="Paket açıklaması girin..."
          />
        </div>
      </div>
      <div class="vx-row mb-4">
        <div class="vx-col w-full lg:w-6/12 pr-3">
          <vs-input
            style="width: 100%"
            label="Aylık Fiyat"
            type="number"
            step="0.01"
            v-if="selectedPacket"
            v-model="selectedPacket.aylikFiyat"
          />
        </div>
        <div class="vx-col w-full lg:w-6/12 pl-3">
          <vs-input
            style="width: 100%"
            label="Yıllık Fiyat"
            type="number"
            step="0.01"
            v-if="selectedPacket"
            v-model="selectedPacket.yillikFiyat"
          />
        </div>
      </div>
      <div class="vx-row mb-4">
        <div class="vx-col w-full lg:w-6/12 pr-3">
          <vs-input
            style="width: 100%"
            label="Max Kullanıcı Sayısı"
            type="number"
            v-if="selectedPacket"
            v-model="selectedPacket.kullaniciSayisi"
          />
        </div>
        <div class="vx-col w-full lg:w-6/12 pl-3">
          <vs-select
            autocomplete
            class="selectExample w-full"
            label="Taslak Kullanıcı"
            v-model="selectedPacket.taslakUserId"
            v-if="selectedPacket"
            :key="`edit-${selectedPacket.id || 'new'}`"
          >
            <vs-select-item 
              v-for="user in demoUsers" 
              :key="user.id" 
              :value="user.id" 
              :text="`${user.email} - ID: ${user.id}`" 
            />
          </vs-select>
        </div>
      </div>
      <div class="vx-row mb-4">
        <div class="vx-col w-full lg:w-3/12 pr-3">
          <label for="">Teknik Destek Dahil</label>
          <vs-switch
            v-if="selectedPacket"
            v-model="selectedPacket.destekVarMi"
          />
        </div>
        <div class="vx-col w-full lg:w-3/12 pr-3">
          <label for="">Oturum Sınırı</label>
          <vs-switch
            v-if="selectedPacket"
            v-model="selectedPacket.oturumSiniri"
          />
        </div>
        <div class="vx-col w-full lg:w-3/12 pr-3">
          <label for="">Özel Paket</label>
          <vs-switch
            v-if="selectedPacket"
            v-model="selectedPacket.ozelMi"
          />
        </div>
        <div class="vx-col w-full lg:w-3/12 pl-3">
          <label for="">Satılabilir</label>
          <vs-switch
            v-if="selectedPacket"
            v-model="selectedPacket.satilabilir"
          />
        </div>
      </div>
      <div class="vx-row">
        <div class="vx-col w-full">
          <vs-button class="w-full" color="success" @click="updatePacket()">
            Güncelle
          </vs-button>
        </div>
      </div>
    </vs-popup>

    <!-- EKLE POPUP -->
    <vs-popup
      fullscreen
      class="holamundo"
      title="Yeni Paket Ekle"
      height="80vh"
      :active.sync="popupAdd"
    >
      <div class="vx-row mb-4">
        <div class="vx-col w-full lg:w-6/12 pr-3">
          <vs-input
            class="w-full"
            label="Paket Adı"
            placeholder="Örn: Premium, Gold, Basic"
            v-model="requestPacket.paketAdi"
          />
        </div>
        <div class="vx-col w-full lg:w-6/12 pl-3">
          <vs-select
            autocomplete
            class="selectExample w-full"
            label="Para Birimi"
            v-model="requestPacket.paraBirimi"
          >
            <vs-select-item value="USD" text="USD" />
            <vs-select-item value="TL" text="TL" />
            <vs-select-item value="EURO" text="EURO" />
          </vs-select>
        </div>
      </div>
      <div class="vx-row mb-4">
        <div class="vx-col w-full">
          <label class="vs-label">Açıklama</label>
          <RichTextEditor
            v-model="requestPacket.aciklama"
            placeholder="Paket açıklaması girin..."
          />
        </div>
      </div>
      <div class="vx-row mb-4">
        <div class="vx-col w-full lg:w-6/12 pr-3">
          <vs-input
            label="Aylık Fiyat"
            class="w-full"
            type="number"
            step="0.01"
            v-model="requestPacket.aylikFiyat"
          />
        </div>
        <div class="vx-col w-full lg:w-6/12 pl-3">
          <vs-input
            label="Yıllık Fiyat"
            class="w-full"
            type="number"
            step="0.01"
            v-model="requestPacket.yillikFiyat"
          />
        </div>
      </div>
      <div class="vx-row mb-4">
        <div class="vx-col w-full lg:w-6/12 pr-3">
          <vs-input
            label="Max Kullanıcı Sayısı"
            class="w-full"
            type="number"
            v-model="requestPacket.kullaniciSayisi"
          />
        </div>
        <div class="vx-col w-full lg:w-6/12 pl-3">
          <vs-select
            autocomplete
            class="selectExample w-full"
            label="Taslak Kullanıcı"
            v-model="requestPacket.taslakUserId"
            key="add-packet"
          >
            <vs-select-item 
              v-for="user in demoUsers" 
              :key="user.id" 
              :value="user.id" 
              :text="`${user.email} - ID: ${user.id}`" 
            />
          </vs-select>
        </div>
      </div>
      <div class="vx-row mb-6">
        <div class="vx-col w-full lg:w-3/12 pr-3">
          <label for="">Teknik Destek Dahil</label>
          <vs-switch v-model="requestPacket.destekVarMi" />
        </div>
        <div class="vx-col w-full lg:w-3/12 pr-3">
          <label for="">Oturum Sınırı</label>
          <vs-switch v-model="requestPacket.oturumSiniri" />
        </div>
        <div class="vx-col w-full lg:w-3/12 pr-3">
          <label for="">Özel Paket</label>
          <vs-switch v-model="requestPacket.ozelMi" />
        </div>
        <div class="vx-col w-full lg:w-3/12 pl-3">
          <label for="">Satılabilir</label>
          <vs-switch v-model="requestPacket.satilabilir" />
        </div>
      </div>
      <div class="vx-row">
        <div class="vx-col w-full">
          <vs-button class="w-full" color="success" @click="addPacket()">
            Paketi Kaydet
          </vs-button>
        </div>
      </div>
    </vs-popup>
  </div>
</template>

<script>
import axios from "axios";
import { locale, loadMessages } from "devextreme/localization";
import RichTextEditor from "@/components/RichTextEditor.vue";

export default {
  components: {
    RichTextEditor
  },
  data() {
    return {
      selectedPacket: null,
      packets: [],
      filteredPackets: [],
      demoUsers: [],
      wasSidebarOpen: null,
      ozelFilter: "",
      requestPacket: {
        paketAdi: "",
        aciklama: "",
        aylikFiyat: 0,
        yillikFiyat: 0,
        paraBirimi: "TL",
        kullaniciSayisi: 1,
        destekVarMi: false,
        oturumSiniri: false,
        taslakUserId: null,
        ozelMi: false,
        satilabilir: false,
      },
      popupActivo: false,
      popupAdd: false,
    };
  },
  metaInfo() {
    return {
      title: "Lisans Paketleri",
    };
  },
  methods: {
    formatPrice(price) {
      return new Intl.NumberFormat("tr-TR", {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
      }).format(price);
    },
    applyFilters() {
      let filtered = [...this.packets];
      if (this.ozelFilter === 'ozel') {
        filtered = filtered.filter(p => !!p.ozelMi);
      } else if (this.ozelFilter === 'normal') {
        filtered = filtered.filter(p => !p.ozelMi);
      }
      this.filteredPackets = filtered;
    },
    async getDemoUsers() {
      this.$vs.loading();
      var token = localStorage.getItem("UserToken");

      try {
        await axios
          .get("https://adminapi.d7ksuper.com/api/Packet/DemoUsers", {
            headers: {
              Authorization: `Bearer ${token}`,
              ApiKey: "2120C63E-E82C-42C6-B222-820601C50647",
            },
          })
          .then((response) => {
            this.$vs.loading.close();
            if (response.data.succeeded == true) {
              this.demoUsers = response.data.data;
            } else {
              this.$vs.notify({
                title: "Hata",
                text: response.data.message,
                color: "danger",
                position: "top-center",
              });
            }
          })
          .catch((error) => {
            this.$vs.loading.close();
            this.$vs.notify({
              title: "Hata",
              text: error.response.data.Message || "Demo kullanıcılar alınırken hata oluştu",
              color: "danger",
              position: "top-center",
            });
          });
      } catch (err) {
        this.$vs.loading.close();
        console.error("getDemoUsers error:", err);
      }
    },
    addNew() {
      this.requestPacket = {
        paketAdi: "",
        aciklama: "",
        aylikFiyat: 0,
        yillikFiyat: 0,
        paraBirimi: "TL",
        kullaniciSayisi: 1,
        destekVarMi: false,
        oturumSiniri: false,
        taslakUserId: null,
        ozelMi: false,
        satilabilir: false,
      };
      this.popupAdd = true;
    },
    duzenle(packet) {
      this.selectedPacket = null;
      this.popupActivo = true;
      this.selectedPacket = { ...packet };
      // Taslak User ID'yi number'a çevir
      if (this.selectedPacket.taslakUserId) {
        this.selectedPacket.taslakUserId = parseInt(this.selectedPacket.taslakUserId);
      }
      
      // Eğer demoUsers listesinde bu kullanıcı yoksa, paket verisindeki user'ı ekle
      if (this.selectedPacket.taslakUserId && this.selectedPacket.user) {
        const existingUser = this.demoUsers.find(u => u.id === this.selectedPacket.taslakUserId);
        if (!existingUser) {
          this.demoUsers.push({
            id: this.selectedPacket.user.id,
            email: this.selectedPacket.user.email,
            firstName: this.selectedPacket.user.firstName,
            lastName: this.selectedPacket.user.lastName
          });
        }
      }
      
      console.log("Düzenleme - Seçili paket:", this.selectedPacket);
      console.log("Düzenleme - Demo kullanıcılar:", this.demoUsers);
      console.log("Düzenleme - Taslak User ID:", this.selectedPacket.taslakUserId);
      console.log("Düzenleme - Demo users'da bu ID var mı:", this.demoUsers.find(u => u.id === this.selectedPacket.taslakUserId));
    },
    async getData() {
      this.$vs.loading();
      var token = localStorage.getItem("UserToken");

      try {
        await axios
          .get("https://adminapi.d7ksuper.com/api/Packet", {
            headers: {
              Authorization: `Bearer ${token}`,
              ApiKey: "2120C63E-E82C-42C6-B222-820601C50647",
            },
          })
          .then((response) => {
            this.$vs.loading.close();
            if (response.data.succeeded == true) {
              this.packets = response.data.data;
              this.applyFilters();
              this.$vs.notify({
                title: "Başarılı",
                text: `${this.packets.length} paket yüklendi`,
                color: "success",
                position: "top-right",
              });
            } else {
              this.$vs.notify({
                title: "Hata",
                text: response.data.message,
                color: "danger",
                position: "top-center",
              });
            }
          })
          .catch((error) => {
            this.$vs.loading.close();
            this.$vs.notify({
              title: "Hata",
              text: error.response.data.Message || "Veri alınırken hata oluştu",
              color: "danger",
              position: "top-center",
            });
          });
      } catch (err) {
        this.$vs.loading.close();
        console.error("getData error:", err);
      }
    },
    async updatePacket() {
      if (
        !this.selectedPacket.paketAdi ||
        this.selectedPacket.paketAdi.trim() === ""
      ) {
        this.$vs.notify({
          title: "Uyarı",
          text: "Paket Adı boş olamaz.",
          color: "warning",
          position: "top-center",
        });
        return;
      }

      if (this.selectedPacket.aylikFiyat <= 0) {
        this.$vs.notify({
          title: "Uyarı",
          text: "Aylık Fiyat 0'dan büyük olmalıdır.",
          color: "warning",
          position: "top-center",
        });
        return;
      }

      if (this.selectedPacket.yillikFiyat <= 0) {
        this.$vs.notify({
          title: "Uyarı",
          text: "Yıllık Fiyat 0'dan büyük olmalıdır.",
          color: "warning",
          position: "top-center",
        });
        return;
      }

      if (
        !this.selectedPacket.paraBirimi ||
        this.selectedPacket.paraBirimi.trim() === ""
      ) {
        this.$vs.notify({
          title: "Uyarı",
          text: "Para birimi seçilmelidir.",
          color: "warning",
          position: "top-center",
        });
        return;
      }

      if (this.selectedPacket.kullaniciSayisi <= 0) {
        this.$vs.notify({
          title: "Uyarı",
          text: "Maksimum kullanıcı sayısı 1 veya daha fazla olmalıdır.",
          color: "warning",
          position: "top-center",
        });
        return;
      }

      if (!this.selectedPacket.taslakUserId) {
        this.$vs.notify({
          title: "Uyarı",
          text: "Taslak kullanıcı seçilmelidir.",
          color: "warning",
          position: "top-center",
        });
        return;
      }

      this.$vs.loading();
      var token = localStorage.getItem("UserToken");

      await axios
        .post(
          "https://adminapi.d7ksuper.com/api/Packet/update",
          this.selectedPacket,
          {
            headers: {
              Authorization: `Bearer ${token}`,
              ApiKey: "2120C63E-E82C-42C6-B222-820601C50647",
            },
          }
        )
        .then((response) => {
          this.$vs.loading.close();
          if (response.data.succeeded == true) {
            this.$vs.notify({
              color: "success",
              title: "Başarılı",
              text: `${this.selectedPacket.paketAdi} paketi güncellendi`,
              position: "top-right",
            });
            this.popupActivo = false;
            this.getData();
          } else {
            this.$vs.notify({
              title: "Hata",
              text: response.data.message,
              color: "red",
              position: "top-center",
            });
          }
        })
        .catch((error) => {
          this.$vs.loading.close();
          this.$vs.notify({
            title: "Hata",
            text:
              error.response.data.Message || "Güncelleme sırasında hata oluştu",
            color: "red",
            position: "top-center",
          });
        });
    },
    async addPacket() {
      if (
        !this.requestPacket.paketAdi ||
        this.requestPacket.paketAdi.trim() === ""
      ) {
        this.$vs.notify({
          title: "Uyarı",
          text: "Paket Adı boş olamaz.",
          color: "warning",
          position: "top-center",
        });
        return;
      }

      if (this.requestPacket.aylikFiyat <= 0) {
        this.$vs.notify({
          title: "Uyarı",
          text: "Aylık Fiyat 0'dan büyük olmalıdır.",
          color: "warning",
          position: "top-center",
        });
        return;
      }

      if (this.requestPacket.yillikFiyat <= 0) {
        this.$vs.notify({
          title: "Uyarı",
          text: "Yıllık Fiyat 0'dan büyük olmalıdır.",
          color: "warning",
          position: "top-center",
        });
        return;
      }

      if (
        !this.requestPacket.paraBirimi ||
        this.requestPacket.paraBirimi.trim() === ""
      ) {
        this.$vs.notify({
          title: "Uyarı",
          text: "Para birimi seçilmelidir.",
          color: "warning",
          position: "top-center",
        });
        return;
      }

      if (this.requestPacket.kullaniciSayisi <= 0) {
        this.$vs.notify({
          title: "Uyarı",
          text: "Maksimum kullanıcı sayısı 1 veya daha fazla olmalıdır.",
          color: "warning",
          position: "top-center",
        });
        return;
      }

      if (!this.requestPacket.taslakUserId) {
        this.$vs.notify({
          title: "Uyarı",
          text: "Taslak kullanıcı seçilmelidir.",
          color: "warning",
          position: "top-center",
        });
        return;
      }

      this.$vs.loading();
      var token = localStorage.getItem("UserToken");

      await axios
        .post("https://adminapi.d7ksuper.com/api/Packet", this.requestPacket, {
          headers: {
            Authorization: `Bearer ${token}`,
            ApiKey: "2120C63E-E82C-42C6-B222-820601C50647",
          },
        })
        .then((response) => {
          this.$vs.loading.close();
          if (response.data.succeeded == true) {
            this.$vs.notify({
              color: "success",
              title: "Başarılı",
              text: `${this.requestPacket.paketAdi} paketi eklendi`,
              position: "top-right",
            });
            this.popupAdd = false;
            this.requestPacket = {
              paketAdi: "",
              aciklama: "",
              aylikFiyat: 0,
              yillikFiyat: 0,
              paraBirimi: "TL",
              kullaniciSayisi: 1,
              destekVarMi: false,
              oturumSiniri: false,
              taslakUserId: 1,
              ozelMi: false,
              satilabilir: false,
            };
            this.getData();
          } else {
            this.$vs.notify({
              title: "Hata",
              text: response.data.message,
              color: "red",
              position: "top-center",
            });
          }
        })
        .catch((error) => {
          this.$vs.loading.close();
          this.$vs.notify({
            title: "Hata",
            text: error.response.data.Message || "Paket eklenirken hata oluştu",
            color: "red",
            position: "top-center",
          });
        });
    },
    async deletePacket(packet) {
      this.$vs.dialog({
        type: "confirm",
        color: "danger",
        title: "Paketi Sil",
        text: `${packet.paketAdi} paketini silmek istediğinizden emin misiniz?`,
        acceptText: "Evet",
        cancelText: "Hayır",
        accept: async () => {
          this.$vs.loading();
          var token = localStorage.getItem("UserToken");

          await axios
            .delete(`https://adminapi.d7ksuper.com/api/Packet/${packet.id}`, {
              headers: {
                Authorization: `Bearer ${token}`,
                ApiKey: "2120C63E-E82C-42C6-B222-820601C50647",
              },
            })
            .then((response) => {
              this.$vs.loading.close();
              if (response.data.succeeded == true) {
                this.$vs.notify({
                  color: "success",
                  title: "Başarılı",
                  text: `${packet.paketAdi} paketi silindi`,
                  position: "top-right",
                });
                this.getData();
              } else {
                this.$vs.notify({
                  title: "Hata",
                  text: response.data.message,
                  color: "red",
                  position: "top-center",
                });
              }
            })
            .catch((error) => {
              this.$vs.loading.close();
              this.$vs.notify({
                title: "Hata",
                text:
                  error.response.data.Message ||
                  "Silme işlemi sırasında hata oluştu",
                color: "red",
                position: "top-center",
              });
            });
        },
      });
    },
  },
  async mounted() {
    const uData = JSON.parse(localStorage.getItem("UserData"));
    switch (uData.email) {
      case "becoca_25@hotmail.com":
        break;
      case "d7ksuper@shaesk.com":
        break;
      default:
        window.location.href = "/";
        this.$vs.loading.close();
        return;
    }
    await this.getDemoUsers();
    this.getData();
  },
};
</script>

<style scoped>
.rich-content {
  line-height: 1.4;
  flex: 1;
  min-width: 0; /* Prevents flex item from overflowing */
}

.rich-content-fixed {
  line-height: 1.4;
  flex: 1;
  min-width: 0;
  height: 100px; /* Sabit yükseklik - artırıldı */
  overflow: hidden;
  display: -webkit-box;
  -webkit-line-clamp: 5; /* Maksimum 5 satır - artırıldı */
  line-clamp: 5; /* Standard property for compatibility */
  -webkit-box-orient: vertical;
  text-overflow: ellipsis;
}

.rich-content p {
  margin: 0 0 4px 0;
}

.rich-content p:last-child {
  margin-bottom: 0;
}

.rich-content ul, .rich-content ol {
  margin: 4px 0;
  padding-left: 16px;
}

.rich-content li {
  margin: 2px 0;
}

.rich-content strong {
  font-weight: 600;
}

.rich-content em {
  font-style: italic;
}

.rich-content u {
  text-decoration: underline;
}

/* Rich content fixed styles */
.rich-content-fixed p {
  margin: 0 0 4px 0;
}

.rich-content-fixed p:last-child {
  margin-bottom: 0;
}

.rich-content-fixed ul, .rich-content-fixed ol {
  margin: 4px 0;
  padding-left: 16px;
}

.rich-content-fixed li {
  margin: 2px 0;
}

.rich-content-fixed strong {
  font-weight: 600;
}

.rich-content-fixed em {
  font-style: italic;
}

.rich-content-fixed u {
  text-decoration: underline;
}

/* Ensure proper alignment for all icon-text pairs */
.flex.items-start .feather-icon {
  flex-shrink: 0;
}

/* Paket kartları sabit yükseklik */
.vs-card {
  min-height: 400px;
  display: flex;
  flex-direction: column;
}
</style>
