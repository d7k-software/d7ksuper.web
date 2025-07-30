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

    <!-- PAKET KARTLARI -->
    <div class="vx-row">
      <div
        class="vx-col w-full md:w-1/2 lg:w-1/3 xl:w-1/4 mb-6"
        v-for="packet in packets"
        :key="packet.id"
      >
        <vs-card class="h-full">
          <div slot="header">
            <h4 class="text-lg font-semibold text-center">
              {{ packet.paketAdi }}
            </h4>
          </div>

          <div class="p-4">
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
                  >{{ packet.maxKullaniciSayisi }} Kullanıcı</span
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
              <div class="flex items-center mb-3" v-if="packet.aciklama">
                <feather-icon
                  icon="InfoIcon"
                  size="16"
                  class="mr-2 text-grey"
                ></feather-icon>
                <span class="text-sm text-grey">{{ packet.aciklama }}</span>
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
          </div>

          <div class="flex">
            <vs-button
              color="success"
              type="filled"
              icon-pack="feather"
              icon="icon-edit"
              size="small"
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
              size="small"
              class="w-full ml-1"
              @click="deletePacket(packet)"
            >
              Sil
            </vs-button>
          </div>
        </vs-card>
      </div>

      <!-- EMPTY STATE -->
      <div class="vx-col w-full" v-if="packets.length === 0">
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
          <vs-input
            style="width: 100%"
            label="Para Birimi"
            v-if="selectedPacket"
            v-model="selectedPacket.paraBirimi"
          />
        </div>
      </div>
      <div class="vx-row mb-4">
        <div class="vx-col w-full">
          <vs-textarea
            style="width: 100%"
            label="Açıklama"
            v-if="selectedPacket"
            v-model="selectedPacket.aciklama"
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
            v-model="selectedPacket.maxKullaniciSayisi"
          />
        </div>
        <div class="vx-col w-full lg:w-6/12 pl-3">
          <vs-input
            style="width: 100%"
            label="Taslak User ID"
            type="number"
            v-if="selectedPacket"
            v-model="selectedPacket.taslakUserId"
          />
        </div>
      </div>
      <div class="vx-row mb-6">
        <div class="vx-col w-full">
          <label for="">Teknik Destek Dahil</label>
          <vs-switch
            v-if="selectedPacket"
            v-model="selectedPacket.destekVarMi"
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
          <vs-input
            class="w-full"
            label="Para Birimi"
            placeholder="TL, USD, EUR"
            v-model="requestPacket.paraBirimi"
          />
        </div>
      </div>
      <div class="vx-row mb-4">
        <div class="vx-col w-full">
          <vs-textarea
            class="w-full"
            label="Açıklama"
            placeholder="Paket açıklaması..."
            v-model="requestPacket.aciklama"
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
            v-model="requestPacket.maxKullaniciSayisi"
          />
        </div>
        <div class="vx-col w-full lg:w-6/12 pl-3">
          <vs-input
            label="Taslak User ID"
            class="w-full"
            type="number"
            v-model="requestPacket.taslakUserId"
          />
        </div>
      </div>
      <div class="vx-row mb-6">
        <div class="vx-col w-full">
          <label for="">Teknik Destek Dahil</label>
          <vs-switch v-model="requestPacket.destekVarMi" />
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
import notify from "devextreme/ui/notify";
import axios from "axios";
import { locale, loadMessages } from "devextreme/localization";

export default {
  data() {
    return {
      selectedPacket: null,
      packets: [],
      wasSidebarOpen: null,
      requestPacket: {
        paketAdi: "",
        aciklama: "",
        aylikFiyat: 0,
        yillikFiyat: 0,
        paraBirimi: "TL",
        maxKullaniciSayisi: 1,
        destekVarMi: false,
        taslakUserId: 1,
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
    async addNew() {
      this.requestPacket = {
        paketAdi: "",
        aciklama: "",
        aylikFiyat: 0,
        yillikFiyat: 0,
        paraBirimi: "TL",
        maxKullaniciSayisi: 1,
        destekVarMi: false,
        taslakUserId: 1,
      };
      this.popupAdd = true;
    },
    duzenle(packet) {
      this.selectedPacket = null;
      this.popupActivo = true;
      this.selectedPacket = { ...packet };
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

      if (this.selectedPacket.maxKullaniciSayisi <= 0) {
        this.$vs.notify({
          title: "Uyarı",
          text: "Maksimum kullanıcı sayısı 1 veya daha fazla olmalıdır.",
          color: "warning",
          position: "top-center",
        });
        return;
      }

      if (
        !this.selectedPacket.taslakUserId ||
        this.selectedPacket.taslakUserId <= 0
      ) {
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

      if (this.requestPacket.maxKullaniciSayisi <= 0) {
        this.$vs.notify({
          title: "Uyarı",
          text: "Maksimum kullanıcı sayısı 1 veya daha fazla olmalıdır.",
          color: "warning",
          position: "top-center",
        });
        return;
      }

      if (
        !this.requestPacket.taslakUserId ||
        this.requestPacket.taslakUserId <= 0
      ) {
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
              maxKullaniciSayisi: 1,
              destekVarMi: false,
              taslakUserId: 1,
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
  mounted() {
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
    this.wasSidebarOpen = this.$store.state.reduceButton;
    this.$store.commit("TOGGLE_REDUCE_BUTTON", true);
    this.getData();
  },
  beforeDestroy() {
    if (!this.wasSidebarOpen) this.$store.commit("TOGGLE_REDUCE_BUTTON", false);
  },
  created() {
    locale("tr");
  },
};
</script>
