<template>
  <div class="p-4">
    <div class="vx-row mb-4">
      <div class="vx-col w-full sm:w-2/12 mb-4"></div>
      <div class="vx-col w-full sm:w-8/12 mb-4">
        <vx-card>
          <div slot="no-body" class="p-4">
            <!-- Radio Button Groups -->
            <div class="vx-row mb-4">
              <div class="vx-col w-full mb-4">
                <label class="mb-2 block font-semibold text-center"
                  >Etiket Türü</label
                >
                <div class="flex gap-4 justify-center">
                  <vs-button
                    :color="selectedEtiketRadio === '0' ? 'success' : 'dark'"
                    type="filled"
                    @click="selectEtiketRadio('0')"
                  >
                    ETİKETLİ
                  </vs-button>
                  <vs-button
                    :color="selectedEtiketRadio === '1' ? 'success' : 'dark'"
                    type="filled"
                    @click="selectEtiketRadio('1')"
                  >
                    ETİKETSİZ
                  </vs-button>
                </div>
              </div>
            </div>
            <div class="vx-row mb-4">
              <div class="vx-col w-full mb-4">
                <label class="mb-2 block font-semibold text-center"
                  >İşlem Türü</label
                >
                <div class="flex gap-4 justify-center">
                  <vs-button
                    :color="selectedEkleCikarRadio === '0' ? 'success' : 'dark'"
                    type="filled"
                    @click="selectEkleCikarRadio('0')"
                  >
                    EKLE
                  </vs-button>
                  <vs-button
                    :color="selectedEkleCikarRadio === '1' ? 'success' : 'dark'"
                    type="filled"
                    @click="selectEkleCikarRadio('1')"
                  >
                    ÇIKAR
                  </vs-button>
                </div>
              </div>
            </div>

            <!-- Barkod Input -->
            <div class="vx-row mb-4">
              <div class="vx-col w-full sm:w-1/4">
                <label class="mb-2 block">Barkod</label>
              </div>
              <div class="vx-col w-full sm:w-3/4">
                <div class="flex gap-2">
                  <vs-input
                    v-model="barcode"
                    class="flex-1"
                    placeholder="Barkod giriniz..."
                    :disabled="selectedEtiketRadio === '1'"
                    @keyup.enter="onBarcodeEnter"
                    @blur="onBarcodeBlur"
                  />
                  <vs-button
                    color="primary"
                    icon="camera"
                    :disabled="selectedEtiketRadio === '1'"
                    @click="openQrCamera"
                  >
                    QR
                  </vs-button>
                </div>
              </div>
            </div>

            <!-- Kod Input -->
            <div class="vx-row mb-4">
              <div class="vx-col w-full sm:w-1/4">
                <label class="mb-2 block">Kod</label>
              </div>
              <div class="vx-col w-full sm:w-3/4">
                <div class="flex gap-2 mb-2">
                  <vs-input
                    v-model="kodSearchText"
                    class="flex-1"
                    placeholder="Kod giriniz..."
                    :disabled="selectedEtiketRadio === '0'"
                    @keyup.enter="kodAra"
                  />
                  <vs-button
                    color="danger"
                    @click="kodAra"
                    :disabled="selectedEtiketRadio === '0'"
                  >
                    Ara
                  </vs-button>
                </div>
                <v-select
                  v-if="readedKodList.length > 0"
                  v-model="selectedKod"
                  :options="readedKodList"
                  :filterable="true"
                  :disabled="selectedEtiketRadio === '0'"
                  label="KOD"
                  :getOptionLabel="(option) => option.KOD"
                  placeholder="Kod seçiniz..."
                  class="w-full"
                >
                  <template slot="option" slot-scope="option">
                    <div>{{ option.KOD }}</div>
                  </template>
                  <template slot="selected-option" slot-scope="option">
                    <div>{{ option.KOD }}</div>
                  </template>
                </v-select>
              </div>
            </div>

            <!-- Ad -->
            <div class="vx-row mb-4">
              <div class="vx-col w-full sm:w-1/4">
                <label class="mb-2 block">Ad</label>
              </div>
              <div class="vx-col w-full sm:w-3/4">
                <vs-input :value="adValue" disabled class="w-full" />
              </div>
            </div>

            <!-- Seri No -->
            <div class="vx-row mb-4">
              <div class="vx-col w-full sm:w-1/4">
                <label class="mb-2 block">Seri No</label>
              </div>
              <div class="vx-col w-full sm:w-3/4">
                <vs-input v-model="barcodeSeriNo" disabled class="w-full" />
              </div>
            </div>

            <!-- Aşama -->
            <div class="vx-row mb-4">
              <div class="vx-col w-full sm:w-1/4">
                <label class="mb-2 block">Aşama</label>
              </div>
              <div class="vx-col w-full sm:w-3/4">
                <v-select
                  v-model="selectedAsama"
                  :options="asamaList"
                  label="KOD"
                  :getOptionLabel="(option) => option.KOD"
                  placeholder="Aşama seçiniz..."
                  :disabled="selectedEtiketRadio === '0'"
                  :clearable="true"
                  class="w-full"
                >
                  <template slot="option" slot-scope="option">
                    <div>{{ option.KOD }} - {{ option.AD }}</div>
                  </template>
                  <template slot="selected-option" slot-scope="option">
                    <div>{{ option.KOD }} - {{ option.AD }}</div>
                  </template>
                </v-select>
              </div>
            </div>

            <!-- Miktar -->
            <div class="vx-row mb-4">
              <div class="vx-col w-full sm:w-1/4">
                <label class="mb-2 block">Miktar</label>
              </div>
              <div class="vx-col w-full sm:w-3/4">
                <vs-input v-model="miktar" type="number" class="w-full" />
              </div>
            </div>

            <!-- Depo -->
            <div class="vx-row mb-4">
              <div class="vx-col w-full sm:w-1/4">
                <label class="mb-2 block">Depo</label>
              </div>
              <div class="vx-col w-full sm:w-3/4">
                <v-select
                  v-model="selectedDepo"
                  :options="depoList"
                  label="KOD"
                  :getOptionLabel="(option) => option.KOD"
                  placeholder="Depo seçiniz..."
                  class="w-full"
                >
                  <template slot="option" slot-scope="option">
                    <div>{{ option.KOD }} - {{ option.AD }}</div>
                  </template>
                  <template slot="selected-option" slot-scope="option">
                    <div>{{ option.KOD }} - {{ option.AD }}</div>
                  </template>
                </v-select>
              </div>
            </div>

            <!-- Lokasyonlar -->
            <div class="vx-row mb-4">
              <div class="vx-col w-full sm:w-1/4">
                <label class="mb-2 block">Adresler</label>
              </div>
              <div class="vx-col w-full sm:w-3/4">
                <div class="vx-row">
                  <div class="vx-col w-full sm:w-1/3 mb-2 sm:mb-0">
                    <v-select
                      v-model="selectedLokasyon1"
                      :options="lokasyonList1"
                      label="KOD"
                      :getOptionLabel="(option) => option.KOD"
                      placeholder="L1"
                      class="w-full"
                      :clearable="true"
                    />
                  </div>
                  <div class="vx-col w-full sm:w-1/3 mb-2 sm:mb-0">
                    <v-select
                      v-model="selectedLokasyon2"
                      :options="lokasyonList2"
                      label="KOD"
                      :getOptionLabel="(option) => option.KOD"
                      placeholder="L2"
                      class="w-full"
                      :clearable="true"
                    />
                  </div>
                  <div class="vx-col w-full sm:w-1/3">
                    <v-select
                      v-model="selectedLokasyon3"
                      :options="lokasyonList3"
                      label="KOD"
                      :getOptionLabel="(option) => option.KOD"
                      placeholder="L3"
                      class="w-full"
                      :clearable="true"
                    />
                  </div>
                </div>
              </div>
            </div>

            <!-- Butonlar -->
            <div class="vx-row mb-4">
              <div class="vx-col w-full">
                <vs-button
                  color="danger"
                  class="w-full mb-2"
                  @click="listeyeEkle"
                >
                  Listeye Ekle
                </vs-button>
              </div>
            </div>

            <div class="vx-row">
              <div class="vx-col w-full sm:w-1/2 mb-2 sm:mb-0">
                <vs-button color="warning" class="w-full" @click="okutmaIptal">
                  Okutma İptal
                </vs-button>
              </div>
              <div class="vx-col w-full sm:w-1/2">
                <vs-button color="dark" class="w-full" @click="sonSayimYazdir">
                  Son Sayım Yazdır
                </vs-button>
              </div>
            </div>
          </div>
        </vx-card>
      </div>
      <div class="vx-col w-full sm:w-2/12 mb-4"></div>
    </div>

    <!-- QR Camera Popup -->
    <vs-popup
      title="QR Kod Okut"
      :active.sync="qrCameraPopup"
      class="qr-camera-popup"
    >
      <BarcodeCamera v-if="qrCameraPopup" :listener="onQrCodeScanned" />
    </vs-popup>
    </div>
</template>

<script>
import vSelect from "vue-select";
import "vue-select/dist/vue-select.css";
import BarcodeCamera from "./camera/cameraComponent.vue";
import { Base64 } from "js-base64";
import axios from "axios";

export default {
  name: "SayimGirisWeb",
  components: {
    vSelect,
    BarcodeCamera,
  },
    data() {
    return {
      selectedEtiketRadio: "0",
      selectedEkleCikarRadio: "0",
      barcode: "",
      barcodeSeriNo: "",
      selectedAsama: null,
      kodSearchText: "",
      selectedDepo: null,
      selectedKod: null,
      readedStok: null,
      miktar: 0,
      selectedLokasyon1: null,
      selectedLokasyon2: null,
      selectedLokasyon3: null,
      depoList: [],
      asamaList: [],
      readedKodList: [],
      lokasyonList1: [],
      lokasyonList2: [],
      lokasyonList3: [],
      qrCameraPopup: false,
      LastSeriNo: null,
    };
  },
  computed: {
    adValue() {
      if (this.selectedEtiketRadio === "0") {
        return (this.readedStok && this.readedStok.AD) || "";
      } else {
        return (this.selectedKod && this.selectedKod.AD) || "";
      }
    },
  },
  mounted() {
    this.initialize();
  },
  methods: {
    async initialize() {
      try {
        await Promise.all([
          this.loadDepoList(),
          this.loadAsamaList(),
          this.loadLokasyonList1(),
          this.loadLokasyonList2(),
          this.loadLokasyonList3(),
        ]);
      } catch (error) {
        console.error("Initialize error:", error);
        this.$vs.notify({
          title: "Hata",
          text: "Veriler yüklenirken hata oluştu",
          color: "danger",
          position: "top-center",
        });
      }
    },
    async loadDepoList() {
      try {
        const response = await this.callDynamicQuery("SayimGirisDepoList");
        if (response && response.length > 0) {
          this.depoList = response;
        }
      } catch (error) {
        console.error("Depo list load error:", error);
      }
    },
    async loadAsamaList() {
      try {
        const response = await this.callDynamicQuery("SayimGirisAsamaList");
        if (response && response.length > 0) {
          this.asamaList = response;
        }
      } catch (error) {
        console.error("Aşama list load error:", error);
      }
    },
    async loadLokasyonList1() {
      try {
        const response = await this.callDynamicQuery("SayimGirisLokList", "1");
        if (response && response.length > 0) {
          this.lokasyonList1 = response;
        }
      } catch (error) {
        console.error("Lokasyon1 list load error:", error);
      }
    },
    async loadLokasyonList2() {
      try {
        const response = await this.callDynamicQuery("SayimGirisLokList", "2");
        if (response && response.length > 0) {
          this.lokasyonList2 = response;
        }
      } catch (error) {
        console.error("Lokasyon2 list load error:", error);
      }
    },
    async loadLokasyonList3() {
      try {
        const response = await this.callDynamicQuery("SayimGirisLokList", "3");
        if (response && response.length > 0) {
          this.lokasyonList3 = response;
        }
      } catch (error) {
        console.error("Lokasyon3 list load error:", error);
      }
    },
    async callDynamicQuery(queryKey, ...params) {
      this.$vs.loading();
      try {
        const request = {
          queryKey: queryKey,
        };

        // Parametreleri ekle (boş string de dahil)
        if (params[0] !== undefined && params[0] !== null)
          request.metin1 = params[0] || "";
        if (params[1] !== undefined && params[1] !== null)
          request.metin2 = params[1] || "";
        if (params[2] !== undefined && params[2] !== null)
          request.metin3 = params[2] || "";
        if (params[3] !== undefined && params[3] !== null)
          request.metin4 = params[3] || "";
        if (params[4] !== undefined && params[4] !== null)
          request.metin5 = params[4] || "";
        if (params[5] !== undefined && params[5] !== null)
          request.metin6 = params[5] || "";
        if (params[6] !== undefined && params[6] !== null)
          request.metin7 = params[6] || "";
        if (params[7] !== undefined && params[7] !== null)
          request.metin8 = params[7] || "";
        if (params[8] !== undefined && params[8] !== null)
          request.metin9 = params[8] || "";
        if (params[9] !== undefined && params[9] !== null)
          request.metin10 = params[9] || "";

        const response = await this.$http.post(
          "v1/Dynamic/GetQueryReplaceData",
          request
        );

        this.$vs.loading.close();

        if (response.status == 200) {
          const dataJson = JSON.parse(response.data.data.dataJson);
          return dataJson || [];
        } else {
          throw new Error(
            (response.data && response.data.message) || "Query failed"
          );
        }
      } catch (error) {
        this.$vs.loading.close();
        console.error("Dynamic query error:", error);
        if (
          error.response &&
          error.response.data &&
          error.response.data.Message
        ) {
          this.$vs.notify({
            title: "Hata",
            text: error.response.data.Message,
            color: "danger",
            position: "top-center",
          });
        }
        throw error;
      }
    },
    async callDynamicInsert(queryKey, params) {
      this.$vs.loading();
      try {
        const request = {
          queryKey: queryKey,
          ...params,
        };

        const response = await this.$http.post(
          "v1/Dynamic/GetQueryReplaceData",
          request
        );

        this.$vs.loading.close();

        if (response.status == 200) {
          const dataJson = JSON.parse(response.data.data.dataJson);
          return dataJson || [];
        } else {
          throw new Error(
            (response.data && response.data.message) || "Insert failed"
          );
        }
      } catch (error) {
        this.$vs.loading.close();
        console.error("Dynamic insert error:", error);
        if (
          error.response &&
          error.response.data &&
          error.response.data.Message
        ) {
          this.$vs.notify({
            title: "Hata",
            text: error.response.data.Message,
            color: "danger",
            position: "top-center",
          });
        }
        throw error;
      }
    },
    async callD7kRun(macroKey, params) {
      this.$vs.loading();
      try {
        const jsonParams = JSON.stringify(params);
        const request = {
          FunctionName: "d7kRun",
          MacroName: "D7KSUP007",
          JsonParams: jsonParams,
          MacroKey: macroKey,
        };

        const response = await this.$http.post("Com/RunMacroWithAuth", request);

        this.$vs.loading.close();

        if (response.data && response.data.succeeded) {
          return {
            Succeeded: true,
            Data: response.data.data,
            Message: response.data.message || "",
          };
        } else {
          return {
            Succeeded: false,
            Data: null,
            Message:
              (response.data && response.data.message) || "İşlem başarısız",
          };
        }
      } catch (error) {
        this.$vs.loading.close();
        console.error("D7kRun error:", error);
        return {
          Succeeded: false,
          Data: null,
          Message:
            (error.response &&
              error.response.data &&
              error.response.data.message) ||
            "İşlem sırasında hata oluştu",
        };
      }
    },
    selectEtiketRadio(value) {
      if (this.selectedEtiketRadio !== value) {
        this.selectedEtiketRadio = value;
        // Etiketsiz seçildiyse ve Çıkar seçiliyse, Ekle'ye çevir
        if (value === "1" && this.selectedEkleCikarRadio === "1") {
          this.selectedEkleCikarRadio = "0";
        }
        this.onEtiketRadioChange();
      }
    },
    selectEkleCikarRadio(value) {
      // Etiketsiz seçiliyse Çıkar seçilemez
      if (this.selectedEtiketRadio === "1" && value === "1") {
        this.$vs.notify({
          title: "Uyarı",
          text: "Etiketsiz seçiliyken Çıkar işlemi yapılamaz",
          color: "warning",
          position: "top-center",
        });
        return;
      }

      if (this.selectedEkleCikarRadio !== value) {
        this.selectedEkleCikarRadio = value;
        this.onEkleCikarRadioChange();
      }
    },
    onEtiketRadioChange() {
      this.okutmaIptal();
    },
    onEkleCikarRadioChange() {
      this.okutmaIptal();
    },
    onBarcodeEnter() {
      this.onBarcodeBlur();
    },
    async onBarcodeBlur() {
      if (!this.barcode || this.barcode.trim() === "") {
        return;
      }

      if (!this.selectedEtiketRadio) {
        this.$vs.notify({
          title: "Uyarı",
          text: "Etiket türü seçiniz.",
          color: "warning",
          position: "top-center",
        });
        return;
      }

      if (!this.selectedEkleCikarRadio) {
        this.$vs.notify({
          title: "Uyarı",
          text: "İşlem türü seçiniz",
          color: "warning",
          position: "top-center",
        });
        return;
      }

      try {
        // Barkod direkt seri no olarak kullan
        this.barcodeSeriNo = this.barcode;

        if (this.barcodeSeriNo) {
          if (
            this.selectedEtiketRadio === "0" &&
            this.selectedEkleCikarRadio === "0"
          ) {
            // ETİKETLİ EKLE
            const stoklar = await this.callDynamicQuery(
              "SayimGirisBarkodEkle",
              this.barcodeSeriNo
            );

            if (stoklar && stoklar.length > 0) {
              const stok = stoklar[0];
              if (stok.SONUC === 1) {
                this.readedStok = stok;
                this.kodSearchText = stok.KOD || "";
                // Aşama değerini listeden bul ve seç
                if (stok.ASAMA) {
                  this.selectedAsama =
                    this.asamaList.find(
                      (a) => a && a.KOD && a.KOD.trim() === stok.ASAMA.trim()
                    ) || null;
                } else {
                  this.selectedAsama = null;
                }
                this.miktar = stok.SF_MIKTAR || 0;
                this.selectedDepo =
                  this.depoList.find(
                    (d) =>
                      d &&
                      d.KOD &&
                      stok &&
                      stok.AMBCODE &&
                      d.KOD.trim() === stok.AMBCODE.trim()
                  ) || null;
                // Lokasyonları doldur
                if (stok.LOCATION1) {
                  this.selectedLokasyon1 =
                    this.lokasyonList1.find(
                      (l) =>
                        l && l.KOD && l.KOD.trim() === stok.LOCATION1.trim()
                    ) || null;
                } else {
                  this.selectedLokasyon1 = null;
                }
                if (stok.LOCATION2) {
                  this.selectedLokasyon2 =
                    this.lokasyonList2.find(
                      (l) =>
                        l && l.KOD && l.KOD.trim() === stok.LOCATION2.trim()
                    ) || null;
                } else {
                  this.selectedLokasyon2 = null;
                }
                if (stok.LOCATION3) {
                  this.selectedLokasyon3 =
                    this.lokasyonList3.find(
                      (l) =>
                        l && l.KOD && l.KOD.trim() === stok.LOCATION3.trim()
                    ) || null;
                } else {
                  this.selectedLokasyon3 = null;
                }
              } else {
                this.barcodeSeriNo = "";
                this.$vs.notify({
                  title: "Hata",
                  text: stok.ACIKLAMA || "Stok bulunamadı",
                  color: "danger",
                  position: "top-center",
                });
              }
            }
          } else if (
            this.selectedEtiketRadio === "1" &&
            this.selectedEkleCikarRadio === "0"
          ) {
            // ETİKETSİZ EKLE - Barkod araması
            const stoklar = await this.callDynamicQuery(
              "SayimGirisBarkodEkle",
              this.barcodeSeriNo
            );

            if (stoklar && stoklar.length > 0) {
              const stok = stoklar[0];
              if (stok.SONUC === 1) {
                this.readedStok = stok;
                this.kodSearchText = stok.KOD || "";
                // Aşama değerini listeden bul ve seç
                if (stok.ASAMA) {
                  this.selectedAsama =
                    this.asamaList.find(
                      (a) => a && a.KOD && a.KOD.trim() === stok.ASAMA.trim()
                    ) || null;
                } else {
                  this.selectedAsama = null;
                }
                this.miktar = stok.SF_MIKTAR || 0;
                this.selectedDepo =
                  this.depoList.find(
                    (d) =>
                      d &&
                      d.KOD &&
                      stok &&
                      stok.AMBCODE &&
                      d.KOD.trim() === stok.AMBCODE.trim()
                  ) || null;
                // Lokasyonları doldur
                if (stok.LOCATION1) {
                  this.selectedLokasyon1 =
                    this.lokasyonList1.find(
                      (l) =>
                        l && l.KOD && l.KOD.trim() === stok.LOCATION1.trim()
                    ) || null;
                } else {
                  this.selectedLokasyon1 = null;
                }
                if (stok.LOCATION2) {
                  this.selectedLokasyon2 =
                    this.lokasyonList2.find(
                      (l) =>
                        l && l.KOD && l.KOD.trim() === stok.LOCATION2.trim()
                    ) || null;
                } else {
                  this.selectedLokasyon2 = null;
                }
                if (stok.LOCATION3) {
                  this.selectedLokasyon3 =
                    this.lokasyonList3.find(
                      (l) =>
                        l && l.KOD && l.KOD.trim() === stok.LOCATION3.trim()
                    ) || null;
                } else {
                  this.selectedLokasyon3 = null;
                }
                // Etiketsiz için kod listesine ekle
                this.readedKodList = [stok];
                this.selectedKod = stok;
              } else {
                this.barcodeSeriNo = "";
                this.$vs.notify({
                  title: "Hata",
                  text: stok.ACIKLAMA || "Stok bulunamadı",
                  color: "danger",
                  position: "top-center",
                });
              }
            }
          } else if (this.selectedEkleCikarRadio === "1") {
            // ÇIKAR
            this.$vs.dialog({
              type: "confirm",
              color: "warning",
              title: "Uyarı",
              text: `${this.barcodeSeriNo} nolu serino çıkarmak istediğinize emin misiniz?`,
              acceptText: "Evet",
              cancelText: "Hayır",
              accept: async () => {
                try {
                  const stoklar = await this.callDynamicQuery(
                    "SayimGirisBarkodCikar",
                    this.barcodeSeriNo
                  );

                  if (stoklar && stoklar.length > 0) {
                    const stok = stoklar[0];
                    if (stok.SONUC === 0) {
                      this.okutmaIptal();
                      this.$vs.notify({
                        title: "Hata",
                        text: stok.ACIKLAMA || "İşlem başarısız",
                        color: "danger",
                        position: "top-center",
                      });
                    } else {
                      this.okutmaIptal();
                      this.$vs.notify({
                        title: "Başarılı",
                        text: "İşlem başarıyla gerçekleşti",
                        color: "success",
                        position: "top-center",
                      });
                    }
                  } else {
                    // Eğer sonuç gelmediyse de temizle
                    this.okutmaIptal();
                  }
                } catch (error) {
                  console.error("Barkod çıkar error:", error);
                  this.$vs.notify({
                    title: "Hata",
                    text: "İşlem sırasında hata oluştu",
                    color: "danger",
                    position: "top-center",
                  });
                }
              },
            });
          }
        }

        this.barcode = "";
      } catch (error) {
        console.error("Barcode blur error:", error);
        this.$vs.notify({
          title: "Hata",
          text: "Barkod işlenirken hata oluştu",
          color: "danger",
          position: "top-center",
        });
      }
    },
    async kodAra() {
      if (
        this.selectedEtiketRadio === "1" &&
        this.selectedEkleCikarRadio === "0"
      ) {
        if (!this.kodSearchText || this.kodSearchText.trim() === "") {
          this.$vs.notify({
            title: "Uyarı",
            text: "Lütfen kod giriniz",
            color: "warning",
            position: "top-center",
          });
          return;
        }

        try {
          const kodlar = await this.callDynamicQuery(
            "SayimGirisKodBul",
            this.kodSearchText
          );
          if (kodlar && kodlar.length > 0) {
            this.readedKodList = kodlar;
            // Eğer tek sonuç varsa otomatik seç
            if (kodlar.length === 1) {
              this.selectedKod = kodlar[0];
            }
          } else {
            this.readedKodList = [];
            this.selectedKod = null;
            this.$vs.notify({
              title: "Bilgi",
              text: "Kod bulunamadı",
              color: "warning",
              position: "top-center",
            });
          }
        } catch (error) {
          console.error("Kod ara error:", error);
          this.$vs.notify({
            title: "Hata",
            text: "Kod aranırken hata oluştu",
            color: "danger",
            position: "top-center",
          });
        }
      }
    },
    async listeyeEkle() {
      if (!this.selectedDepo) {
        this.$vs.notify({
          title: "Uyarı",
          text: "Lütfen önce depo seçiniz",
          color: "warning",
          position: "top-center",
        });
        return;
      }

      if (this.readedStok) {
        this.readedStok.LOCATION1 =
          (this.selectedLokasyon1 && this.selectedLokasyon1.KOD) || "";
        this.readedStok.LOCATION2 =
          (this.selectedLokasyon2 && this.selectedLokasyon2.KOD) || "";
        this.readedStok.LOCATION3 =
          (this.selectedLokasyon3 && this.selectedLokasyon3.KOD) || "";
      }

      try {
        if (
          this.selectedEtiketRadio === "1" &&
          this.selectedEkleCikarRadio === "0"
        ) {
          // ETİKETSİZ EKLE
          if (!this.selectedKod) {
            this.$vs.notify({
              title: "Uyarı",
              text: "Lütfen önce kod seçiniz",
              color: "warning",
              position: "top-center",
            });
            return;
          }

          if (!this.miktar || this.miktar <= 0) {
            this.$vs.notify({
              title: "Uyarı",
              text: "Miktar 0 veya daha küçük olamaz",
              color: "warning",
              position: "top-center",
            });
            return;
          }

          const result = await this.callDynamicQuery(
            "SayimGirisEtiketsizEkle",
            (this.selectedKod && this.selectedKod.KOD) ||
              this.kodSearchText ||
              "",
            (this.selectedAsama && this.selectedAsama.KOD) || "",
            this.miktar.toString(),
            (this.selectedLokasyon1 && this.selectedLokasyon1.KOD) || "",
            (this.selectedLokasyon2 && this.selectedLokasyon2.KOD) || "",
            (this.selectedLokasyon3 && this.selectedLokasyon3.KOD) || "",
            this.selectedDepo.KOD || ""
          );

          if (result && result.length > 0) {
            const res = result[0];
            if (res.SONUC === 1) {
              this.$vs.notify({
                title: "Başarılı",
                text: "İşlem başarıyla gerçekleşti",
                color: "success",
                position: "top-center",
              });
              
              // LastSeriNo modeline SERINO'yu kaydet ve etiket yazdır
              if (res.SERINO) {
                this.LastSeriNo = res.SERINO;
                await this.etiketYazdir(res.SERINO);
              }
              
              this.okutmaIptal();
            } else {
              this.$vs.notify({
                title: "Hata",
                text: res.ACIKLAMA || "İşlem başarısız",
                color: "danger",
                position: "top-center",
              });
            }
          }
        } else if (
          this.selectedEtiketRadio === "0" &&
          this.selectedEkleCikarRadio === "0"
        ) {
          // ETİKETLİ EKLE
          if (!this.readedStok) {
            this.$vs.notify({
              title: "Uyarı",
              text: "Lütfen önce okutma yapınız",
              color: "warning",
              position: "top-center",
            });
            return;
          }

          if (!this.readedStok.KOD) {
            this.$vs.notify({
              title: "Uyarı",
              text: "Lütfen Kod giriniz",
              color: "warning",
              position: "top-center",
            });
            return;
          }

          if (!this.miktar || this.miktar <= 0) {
            this.$vs.notify({
              title: "Uyarı",
              text: "Miktar 0 veya daha küçük olamaz",
              color: "warning",
              position: "top-center",
            });
            return;
          }

          const result = await this.callDynamicQuery(
            "SayimGirisInsert",
            this.readedStok.KOD || "",
            this.selectedDepo.KOD || "",
            this.miktar.toString(),
            this.barcodeSeriNo || "",
            this.readedStok.LOTNUMBER || "",
            this.readedStok.LOCATION1 || "",
            this.readedStok.LOCATION2 || "",
            this.readedStok.LOCATION3 || "",
            this.readedStok.LOCATION4 || ""
          );

          if (result && result.length > 0) {
            const res = result[0];
            if (res.SONUC === 1) {
              this.$vs.notify({
                title: "Başarılı",
                text: "İşlem başarıyla gerçekleşti",
                color: "success",
                position: "top-center",
              });
              this.okutmaIptal();
            } else {
              this.$vs.notify({
                title: "Hata",
                text: res.ACIKLAMA || "İşlem başarısız",
                color: "danger",
                position: "top-center",
              });
            }
          }
        }
      } catch (error) {
        console.error("Listeye ekle error:", error);
        this.$vs.notify({
          title: "Hata",
          text: "İşlem sırasında hata oluştu",
          color: "danger",
          position: "top-center",
        });
      }
    },
    okutmaIptal() {
      this.barcode = "";
      this.barcodeSeriNo = "";
      this.selectedAsama = null;
      this.kodSearchText = "";
      this.readedStok = null;
      this.selectedKod = null;
      this.readedKodList = [];
      this.miktar = 0;
      this.selectedLokasyon1 = null;
      this.selectedLokasyon2 = null;
      this.selectedLokasyon3 = null;
      this.selectedDepo = null;
    },
      async sonSayimYazdir() {
        if(this.LastSeriNo){
          await this.etiketYazdir(this.LastSeriNo);
        }
    },
    openQrCamera() {
      this.qrCameraPopup = true;
    },
    onQrCodeScanned(barcode) {
      if (barcode) {
        this.barcode = barcode;
        this.qrCameraPopup = false;
        this.onBarcodeBlur();
      }
    },
    // Etiket yazdırma metodları
    async etiketYazdir(serino) {
      if (!serino) return;
      
      this.$vs.loading({ type: "square" });
      try {
        // Uts2EtiketUret sorgusuna istek at
        const request = {
          queryKey: "Uts2EtiketUret",
          metin1: "D7KIDSLB",
          metin2: serino,
        };
        
        const response = await this.$http.post(
          "v1/Dynamic/GetQueryReplaceData",
          request
        );
        
        if (response.status === 200) {
          const satirlar = JSON.parse(response.data.data.dataJson);
          
          if (satirlar && satirlar.length > 0) {
            // Etiket template'i al
            const formKodu = satirlar[0].FORM_KODU || "MalzemeTanitimStandart";
            const etiket = await this.etiketGetir(formKodu);
            
            if (etiket) {
              // Etiketleri düzenle
              const etiketler = await this.etiketleriDuzenle(etiket, satirlar);
              // Etiket yazdır
              await this.etiketYaz(etiketler);
            } else {
              this.$vs.notify({
                title: "Uyarı",
                text: "Etiket şablonu bulunamadı",
                color: "warning",
                position: "top-center",
              });
            }
          }
        }
      } catch (error) {
        console.error("Etiket yazdır error:", error);
        this.$vs.notify({
          title: "Hata",
          text: error.response && error.response.data && error.response.data.Message 
            ? error.response.data.Message 
            : "Etiket yazdırılırken hata oluştu",
          color: "danger",
          position: "top-center",
        });
      } finally {
        this.$vs.loading.close();
      }
    },
    async etiketGetir(etiketKey) {
      try {
        const etiketResult = await this.$http.get(
          "v1/User/GetLabel?key=" + etiketKey
        );
        const ticket = etiketResult.data.data;
        if (ticket == null || ticket == undefined) {
          return null;
        }
        return ticket;
      } catch (error) {
        console.error("Etiket getir error:", error);
        return null;
      }
    },
    etiketReplace(etiket, satir) {
      let template = etiket.labelData + "";
      
      // AD bölme
      let urunAd1 = satir.AD ? satir.AD.substring(0, 30) : "";
      let urunAd2 = satir.AD && satir.AD.length > 30 ? satir.AD.substring(30) : "";
      
      const replaceMap = {
        "@EvrakNo": satir.EVRAKNO != null ? satir.EVRAKNO : "",
        "@TARIH": satir.TARIH != null ? satir.TARIH : "",
        "@UrunKod": satir.KOD != null ? satir.KOD : "",
        "@UrunAd1": urunAd1,
        "@UrunAd2": urunAd2,
        "@Birim": satir.BR != null ? satir.BR : "",
        "@SeriNo": satir.SERINO != null ? satir.SERINO : "",
        "@LotNo": satir.LOTNUMBER != null ? satir.LOTNUMBER : "",
        "@AsamaKod": satir.ASAMA != null ? satir.ASAMA : "",
        "@Miktar": satir.SF_MIKTAR != null ? satir.SF_MIKTAR : "",
        "@MpsNo": satir.MPSNO != null ? satir.MPSNO : "",
        "@Operator": satir.OPERATOR != null ? satir.OPERATOR : "",
        "@SonrakiOpr": satir.SONRAKI_ASAMA != null ? satir.SONRAKI_ASAMA : "",
        "@RefBarcodeValue": satir.SERINO != null ? satir.SERINO : "",
        "@KaliteOnay": "",
        "@IzNo": satir.MPSNO != null ? satir.MPSNO : "",
        "@Tarih": satir.TARIH != null ? satir.TARIH : "",
        "@SevkTarih": satir.SEVKTARIHI != null ? satir.SEVKTARIHI : "",
        "@ParcaAdi": satir.AD != null ? satir.AD : "",
        "@ParcaNo": satir.MKOD != null ? satir.MKOD : "",
        "@Musteri": satir.FIRMA != null ? satir.FIRMA : "",
        "@ParcaKod": satir.MKOD != null ? satir.MKOD : "",
        "@REV": satir.ZGS != null ? satir.ZGS : "",
        "@QMiktar": satir.SF_MIKTAR != null ? satir.SF_MIKTAR : "",
        "@FRMTARIH": satir.TARIH != null ? this.formatDate(satir.TARIH, "DDMMYYYY") : "",
      };
      
      let result = template;
      for (const key in replaceMap) {
        result = result.replace(new RegExp(key, "g"), replaceMap[key]);
      }
      return result;
    },
    formatDate(date, format) {
      if (!date) return "";
      const d = new Date(date);
      const day = String(d.getDate()).padStart(2, "0");
      const month = String(d.getMonth() + 1).padStart(2, "0");
      const year = d.getFullYear();
      
      if (format === "DDMMYYYY") {
        return day + month + year;
      }
      return day + "/" + month + "/" + year;
    },
    async etiketleriDuzenle(etiket, satirlar) {
      var sendModel = {
        zplList: [],
        name: satirlar[0].FORM_KODU || "MalzemeTanitimStandart",
      };
      
      for (var i = 0; i < satirlar.length; ++i) {
        const baskiSayisi = satirlar[i].BASKI_SAYISI || 1;
        
        for (var j = 0; j < baskiSayisi; ++j) {
          const data = {
            zpl: "",
            width: 100,
            height: 70,
          };
          
          var ticket = etiket;
          
          if (ticket.etiketBoyut == "100X100") {
            data.width = 100;
            data.height = 100;
          } else if (ticket.etiketBoyut == "100X120") {
            data.width = 100;
            data.height = 120;
          } else if (ticket.etiketBoyut == "100X80") {
            data.width = 100;
            data.height = 80;
          } else if (ticket.etiketBoyut == "100X40") {
            data.width = 100;
            data.height = 40;
          }
          
          const zpl = this.etiketReplace(ticket, satirlar[i]);
          data.zpl = Base64.encode(zpl);
          sendModel.zplList.push(data);
        }
      }
      
      return sendModel;
    },
    async etiketYaz(sendModel) {
      var sendList = [];
      var width = 0;
      var height = 0;
      
      for (var i = 0; i < sendModel.zplList.length; i++) {
        sendList.push(sendModel.zplList[i]);
        width = sendModel.zplList[i].width;
        height = sendModel.zplList[i].height;
      }
      
      var htmlticket = "";
      this.$vs.loading({ type: "square" });
      await axios
        .post("https://zplconvert.d7ksuper.com/zpl/generate/pnglist", sendList)
        .then((response) => {
          var satirlar = response.data.fileUrls;
          var topluHtml = [];
          
          for (var i = 0; i < satirlar.length; i++) {
            htmlticket =
              "<html><head><title>Etiket</title></head><body class='document'><div class='page' style='z-index:5'><div class='subpage'><img style='width:" +
              width +
              "mm;height:" +
              height +
              "mm' src='@TICKET'></div></div></body><style>body{margin:0;padding:0;background-color:#fafafa;font:12pt Tahoma}.page{width:" +
              width +
              "mm;min-height:" +
              height +
              "mm;padding:0mm;margin:0mm auto;border-radius:5px;background:#fff;box-shadow:0 0 0 rgba(0,0,0,.1)}.subpage{height:" +
              height +
              "mm;outline:1mm #fff solid}@media print{body,html{width:" +
              width +
              "mm;height:" +
              height +
              "mm}}</style></html>";
            
            htmlticket = htmlticket.replace(new RegExp("@TICKET", "g"), satirlar[i]);
            topluHtml.push(htmlticket);
          }
          this.$vs.loading.close();
          if (satirlar.length == topluHtml.length) {
            var disp_setting =
              "toolbar=no,location=no,directories=no,menubar=no,scrollbars=no,width=1300,height=1000";
            const myWindow = window.open("", "_blank", disp_setting);
            const htmlContent = `${topluHtml.join("")}`;
            
            myWindow.document.open();
            myWindow.document.write(htmlContent);
            myWindow.focus();
            setTimeout(function () {
              myWindow.print();
              myWindow.close();
            }, 2000);
          }
        })
        .catch((error) => {
          this.$vs.loading.close();
          this.$vs.notify({
            title: "Hata",
            text: error.response && error.response.data ? error.response.data : "Etiket yazdırılırken hata oluştu",
            color: "danger",
            position: "top-center",
          });
        });
    },
  },
};
</script>

<style scoped>
.qr-camera-popup {
  max-width: 600px;
}
</style>
