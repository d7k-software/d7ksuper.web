<template>
  <div>
    <!-- Ana Container -->
    <div class="vx-row">
      <!-- Sol Panel - 1/3 -->
      <div class="vx-col w-full lg:w-1/3">
        <vx-card>
          <!-- Barkod Okutma -->
          <div class="vx-row">
            <div class="vx-col w-full">
              <small>Barkodu Okutunuz</small>
              <vx-input-group
                class="mb-base"
                prependClasses="border border-solid border-grey border-r-0"
              >
                <template slot="prepend">
                  <div class="prepend-text" @click="barkodOku()">
                    <a class="flex items-center text-sm">
                      <feather-icon icon="SearchIcon" svgClasses="w-3 h-3" />
                    </a>
                  </div>
                </template>
                <vs-input
                  v-model="barkod"
                  icon-no-border
                  :size="inputSize"
                  class="w-full"
                  @keyup.enter="barkodOku()"
                />
              </vx-input-group>
            </div>
          </div>

          <!-- Ürün Bilgileri -->
          <div class="vx-row">
            <div class="vx-col w-full lg:w-1/4">
              <small>Ürün Kodu</small>
            </div>
            <div class="vx-col w-full lg:w-3/4">
              <vs-input
                v-model="urunKodu"
                style="color: red"
                disabled
                :size="inputSize"
                class="w-full"
              />
            </div>
          </div>

          <div class="vx-row mt-1">
            <div class="vx-col w-full lg:w-1/4">
              <small>Ürün Adı</small>
            </div>
            <div class="vx-col w-full lg:w-3/4">
              <vs-input
                v-model="urunAdi"
                style="color: red"
                disabled
                :size="inputSize"
                class="w-full"
              />
            </div>
          </div>
          <div class="vx-row mt-1">
            <div class="vx-col w-full lg:w-1/4">
              <small>Seri No</small>
            </div>
            <div class="vx-col w-full lg:w-3/4">
              <vs-input
                v-model="seriNo"
                style="color: red"
                disabled
                class="w-full"
                :size="inputSize"
              />
            </div>
          </div>
          <div class="vx-row mt-1">
            <div class="vx-col w-full lg:w-1/4">
              <small>Miktar</small>
            </div>
            <div class="vx-col w-full lg:w-3/4">
              <vs-input
                v-model="miktar"
                style="color: red"
                disabled
                :size="inputSize"
                type="number"
                class="w-full"
              />
            </div>
          </div>
          <div class="vx-row mt-1">
            <div class="vx-col w-full lg:w-1/4">
              <small>Depo</small>
            </div>
            <div class="vx-col w-full lg:w-3/4">
              <vs-input
                v-model="depo"
                style="color: red"
                disabled
                :size="inputSize"
                class="w-full"
              />
            </div>
          </div>
          <div class="vx-row mt-1">
            <div class="vx-col w-full lg:w-1/4">
              <small>Aşama</small>
            </div>
            <div class="vx-col w-full lg:w-3/4">
              <vs-input
                v-model="asama"
                style="color: red"
                disabled
                :size="inputSize"
                class="w-full"
              />
            </div>
          </div>
          <div class="vx-row mt-1">
            <div class="vx-col w-full lg:w-1/4">
              <small>Yer</small>
            </div>
            <div class="vx-col w-full lg:w-1/4">
              <vs-input
                v-model="l1"
                style="color: red"
                :size="inputSize"
                disabled
                class="w-full"
              />
            </div>
            <div class="vx-col w-full lg:w-1/4">
              <vs-input
                v-model="l2"
                style="color: red"
                :size="inputSize"
                disabled
                class="w-full"
              />
            </div>
            <div class="vx-col w-full lg:w-1/4">
              <vs-input
                v-model="l3"
                style="color: red"
                :size="inputSize"
                disabled
                class="w-full"
              />
            </div>
          </div>

          <!-- Yeni Yer Butonları -->
          <div class="vx-row mt-3">
            <div class="vx-col w-full">
              <small>Yeni Yer</small>
            </div>
          </div>
          <div class="vx-row mt-1">
            <div class="vx-col w-full sm:w-1/4 pr-1">
              <vs-button
                class="w-full"
                color="dark"
                @click="adres1PopupAc()"
                style="height: 40px; font-size: 12px"
              >
                {{ yeniYerler[0] || "Seç" }}
              </vs-button>
            </div>
            <div class="vx-col w-full sm:w-1/4 px-1 mt-1 sm:mt-0">
              <vs-button
                class="w-full"
                color="dark"
                @click="adres2PopupAc()"
                style="height: 40px; font-size: 12px"
              >
                {{ yeniYerler[1] || "Seç" }}
              </vs-button>
            </div>
            <div class="vx-col w-full sm:w-1/4 px-1 mt-1 sm:mt-0">
              <vs-button
                class="w-full"
                color="dark"
                @click="adres3PopupAc()"
                style="height: 40px; font-size: 12px"
              >
                {{ yeniYerler[2] || "Seç" }}
              </vs-button>
            </div>
            <div class="vx-col w-full sm:w-1/4 pl-1 mt-1 sm:mt-0">
              <vs-button
                class="w-full"
                color="danger"
                @click="adresBosalt()"
                style="height: 40px; padding: 5px"
              >
                Temizle
              </vs-button>
            </div>
          </div>
          <div class="vx-row mt-4">
            <div class="vx-col w-full">
              <vs-button
                class="w-full"
                color="primary"
                @click="adresle()"
                style="height: 60px; font-size: 16px; font-weight: bold"
              >
                ADRESLE
              </vs-button>
            </div>
          </div>
          <div class="vx-row mt-4">
            <div class="vx-col w-full">
              <vs-button
                class="w-full"
                color="warning"
                @click="temizle()"
                style="height: 60px; font-size: 16px; font-weight: bold"
              >
                Sayfa Temizle
              </vs-button>
            </div>
          </div>
        </vx-card>
      </div>

      <!-- Sağ Panel - 2/3 -->
      <div class="vx-col w-full lg:w-2/3">
        <vx-card>
          <DxDataGrid
            id="adreslemegridContainer"
            :data-source="dataSource"
            :show-borders="true"
            :show-row-lines="true"
            :remote-operations="false"
            :column-min-width="50"
            :row-alternation-enabled="true"
            :allow-column-reordering="true"
            :allow-column-resizing="true"
            height="70vh"
          >
            <DxEditing
              :allow-updating="false"
              :allow-adding="false"
              mode="cell"
              :allow-deleting="false"
            />

            <DxColumn data-field="KOD" caption="Kod" :allow-editing="false" />
            <DxColumn
              :width="300"
              data-field="AD"
              caption="Ürün Adı"
              :allow-editing="false"
            />
            <DxColumn
              data-field="SERINO"
              caption="Seri No"
              :allow-editing="false"
            />

            <DxColumn
              data-field="AMBCODE"
              caption="Depo"
              :allow-editing="false"
            />
            <DxColumn
              :width="100"
              data-field="SF_MIKTAR"
              caption="Miktar"
              :allow-editing="false"
              data-type="number"
            />

            <!-- <DxColumn data-field="ASAMA" caption="ASAMA" :allow-editing="false" /> -->
            <DxColumn data-field="L1" caption="L1" :allow-editing="false" />
            <DxColumn data-field="L2" caption="L2" :allow-editing="false" />
            <DxColumn data-field="L3" caption="L3" :allow-editing="false" />
          </DxDataGrid>
        </vx-card>
      </div>
    </div>

    <!-- Adres 1 Popup -->
    <vs-popup title="Adres 1 Seçimi" :active.sync="adres1Popup">
      <div class="vx-row">
        <div class="vx-col w-full">
          <small>Adres 1 Listesi</small>
          <div class="mt-2">
            <div class="vx-row">
              <div
                class="vx-col w-full sm:w-1/12 mt-1"
                v-for="(adresItem, index) in adres1Liste"
                :key="index"
              >
                <vs-button
                  class="w-full mt-2"
                  color="dark"
                  @click="adres1Sec(adresItem)"
                  size="small"
                  style="padding: 4px; height: 30px"
                >
                  {{ adresItem.KOD }}
                </vs-button>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div class="vx-row mt-3">
        <div class="vx-col w-full">
          <vs-button class="w-full" color="danger" @click="adres1Popup = false">
            İptal
          </vs-button>
        </div>
      </div>
    </vs-popup>

    <!-- Adres 2 Popup -->
    <vs-popup title="Adres 2 Seçimi" :active.sync="adres2Popup">
      <div class="vx-row">
        <div class="vx-col w-full">
          <small>Adres 2 Listesi</small>
          <div class="mt-2">
            <div class="vx-row">
              <div
                class="vx-col w-full sm:w-1/12 mt-1"
                v-for="(adresItem, index) in adres2Liste"
                :key="index"
              >
                <vs-button
                  class="w-full mt-2"
                  color="dark"
                  @click="adres2Sec(adresItem)"
                  size="small"
                  style="padding: 4px; height: 30px"
                >
                  {{ adresItem.KOD }}
                </vs-button>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div class="vx-row mt-3">
        <div class="vx-col w-full">
          <vs-button class="w-full" color="danger" @click="adres2Popup = false">
            İptal
          </vs-button>
        </div>
      </div>
    </vs-popup>

    <!-- Adres 3 Popup -->
    <vs-popup title="Adres 3 Seçimi" :active.sync="adres3Popup">
      <div class="vx-row">
        <div class="vx-col w-full">
          <small>Adres 3 Listesi</small>
          <div class="mt-2">
            <div class="vx-row">
              <div
                class="vx-col w-full sm:w-1/12 mt-1"
                v-for="(adresItem, index) in adres3Liste"
                :key="index"
              >
                <vs-button
                  class="w-full mt-2"
                  color="dark"
                  @click="adres3Sec(adresItem)"
                  size="small"
                  style="padding: 4px; height: 30px"
                >
                  {{ adresItem.KOD }}
                </vs-button>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div class="vx-row mt-3">
        <div class="vx-col w-full">
          <vs-button class="w-full" color="danger" @click="adres3Popup = false">
            İptal
          </vs-button>
        </div>
      </div>
    </vs-popup>

    <vs-popup title="Seçim Listesi" :active.sync="secimPopup">
      <div class="vx-row">
        <div class="vx-col w-full">
          <small>Seçil Listesi</small>
          <div class="mt-2">
            <div class="vx-row">
              <div
                class="vx-col w-full sm:w-3/12 mt-1"
                v-for="(secim, index) in secimList"
                :key="index"
              >
                <vs-button
                  class="w-full mt-2"
                  color="dark"
                  @click="secimYap(secim)"
                  style="padding: 4px"
                >
                  {{ secim.KOD }}<br />
                  {{ secim.AMBCODE }}
                  <br />
                  {{ secim.SF_MIKTAR }}
                </vs-button>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div class="vx-row mt-3">
        <div class="vx-col w-full">
          <vs-button class="w-full" color="danger" @click="adres3Popup = false">
            İptal
          </vs-button>
        </div>
      </div>
    </vs-popup>
  </div>
</template>

<script>
import {
  DxDataGrid,
  DxColumn,
  DxExport,
  DxSelection,
  DxFilterRow,
  DxHeaderFilter,
  DxPager,
  DxPaging,
  DxEditing,
  DxColumnFixing,
} from "devextreme-vue/data-grid";
import DataSource from "devextreme/data/data_source";
import ArrayStore from "devextreme/data/array_store";

export default {
  components: {
    DxDataGrid,
    DxColumn,
    DxExport,
    DxSelection,
    DxFilterRow,
    DxHeaderFilter,
    DxPager,
    DxPaging,
    DxEditing,
    DxColumnFixing,
  },
  data() {
    return {
      dataSource: new DataSource({
        store: new ArrayStore({
          data: [],
        }),
      }),
      pageSizes: [10, 20, 40, 50],

      // Form verileri
      barkod: "",
      urunKodu: "",
      urunAdi: "",
      seriNo: "",
      miktar: "",
      depo: "",
      asama: "",
      l1: "",
      l2: "",
      l3: "",

      // Yeni Yer verileri
      yeniYerler: ["", "", ""],
      //
      secimList: [],
      secimPopup: false,

      // Popup durumları
      adres1Popup: false,
      adres2Popup: false,
      adres3Popup: false,

      // Dropdown verileri
      adres1Liste: [], //AdreslemeWebL1
      adres2Liste: [], //AdreslemeWebL2
      adres3Liste: [], //AdreslemeWebL3

      // Responsive için
      windowWidth: 0,
    };
  },
  computed: {
    inputSize() {
      // Ekran boyutuna göre responsive input size
      const width = this.windowWidth;
      if (width >= 1200) return "default"; // xl screens (>= 1200px)
      if (width >= 992) return "small"; // lg screens (992-1199px)
      if (width >= 768) return "small"; // md screens (768-991px)
      return "small"; // sm screens (< 768px)
    },
  },
  created() {},
  mounted() {
    // İlk window width'i al
    this.windowWidth = window.innerWidth;
    // Resize event listener ekle
    window.addEventListener("resize", this.handleResize);
  },
  beforeDestroy() {
    // Event listener'ı temizle
    window.removeEventListener("resize", this.handleResize);
  },
  methods: {
    handleResize() {
      // Window resize olduğunda width'i güncelle
      this.windowWidth = window.innerWidth;
    },

    async barkodOku() {
      //AdreslemeWebBarkodCikis
      this.$vs.loading();
      this.kriterler1 = {
        metin1: this.barkod,
        queryKey: "AdreslemeWebBarkodCikis",
      };
      this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then((response) => {
          this.$vs.loading.close();
          if (response.status == 200) {
            var cevap = JSON.parse(response.data.data.dataJson);
            this.barkod = "";
            console.log(cevap);
            if (cevap[0].SONUC == 0) {
              this.$vs.dialog({
                title: "Hata",
                text: cevap[0].ACIKLAMA,
                color: "danger",
                acceptText: "Tamam",
              });
              return;
            } else if (cevap[0].SONUC == 1) {
              if (cevap[0].ETK == "Adres") {
                this.yeniYerler[0] = cevap[0].YL1;
                this.yeniYerler[1] = cevap[0].YL2;
                this.yeniYerler[2] = cevap[0].YL3;
              } else if (cevap[0].ETK == "Serino") {
                if (cevap.length == 1) {
                  var satir = {
                    ACIKLAMA: cevap[0].ACIKLAMA,
                    AD: cevap[0].AD,
                    AMBCODE: cevap[0].AMBCODE,
                    ETK: cevap[0].ETK,
                    KOD: cevap[0].KOD,
                    L1: cevap[0].L1,
                    L2: cevap[0].L2,
                    L3: cevap[0].L3,
                    SERINO: cevap[0].SERINO,
                    SF_MIKTAR: cevap[0].SF_MIKTAR,
                    SONUC: cevap[0].SONUC,
                    VARYANT: cevap[0].VARYANT,
                  };
                  this.dataSource
                    .store()
                    .insert(satir)
                    .then(() => this.dataSource.reload());
                  this.urunKodu = satir.KOD;
                  this.urunAdi = satir.AD;
                  this.seriNo = satir.SERINO;
                  this.miktar = satir.SF_MIKTAR;
                  this.depo = satir.AMBCODE;
                  this.l1 = satir.L1;
                  this.l2 = satir.L2;
                  this.l3 = satir.L3;
                } else {
                  this.secimList = [];
                  //burası liste
                  for (var i = 0; i < cevap.length; i++) {
                    this.secimList.push(cevap[i]);
                  }
                  this.secimPopup = true;
                  //
                }
              } else {
                this.$vs.notify({
                  title: "Hata",
                  text: "Ürün Bulunamadı..",
                  color: "danger",
                  position: "top-center",
                });
              }
            }
            //   this.urunKodu = "UR001";
            //   this.urunAdi = "Örnek Ürün";
            //   this.seriNo = "SN123456";
            //   this.miktar = "10";
            //   this.depo = "DEP01 - Ana Depo";
            //   this.asama = "Üretim";
            //   this.yer = "A-01-01";
          }
        })
        .catch((error) => {
          this.$vs.loading.close();
          this.$vs.notify({
            title: "Hata",
            text: error.response.data,
            color: "danger",
            position: "top-center",
          });
        });
    },
    async secimYap(item) {
      const existing = this.dataSource
        .items()
        .find(
          (x) =>
            x.KOD === item.KOD &&
            x.SERINO === item.SERINO &&
            x.AMBCODE === item.AMBCODE &&
            x.SF_MIKTAR === item.SF_MIKTAR
        );

      if (existing) {
        this.$vs.notify({
          title: "Uyarı",
          text: "Aynı ürün kodu, seri no ve depo (AMBCODE) zaten eklenmiş!",
          color: "danger",
          position: "top-center",
        });
        return;
      }
      this.dataSource
        .store()
        .insert(item)
        .then(() => this.dataSource.reload());
      this.secimPopup = false;
      this.urunKodu = item.KOD;
      this.urunAdi = item.AD;
      this.seriNo = item.SERINO;
      this.miktar = item.SF_MIKTAR;
      this.depo = item.AMBCODE;
      this.l1 = item.L1;
      this.l2 = item.L2;
      this.l3 = item.L3;
    },

    async adresle() {
      if (
        !this.yeniYerler ||
        this.yeniYerler.length === 0 ||
        this.yeniYerler.every((x) => !x)
      ) {
        this.$vs.notify({
          title: "Hata",
          text: "Yeni yerler boş olamaz!",
          color: "danger",
          position: "top-center",
        });
        return;
      }

      if (!this.dataSource.items() || this.dataSource.items().length === 0) {
        this.$vs.notify({
          title: "Hata",
          text: "Liste boş olamaz!",
          color: "danger",
          position: "top-center",
        });
        return;
      }

      this.$vs.dialog({
        type: "confirm",
        color: "danger",
        title: `Adresleme`,
        text: "Listedeki Kayıtların Adreslemesini Yapmak İstediğinize Eminmisiniz ?",
        acceptText: "Evet",
        cancelText: "Vazgeç",
        accept: async () => {
          this.$vs.loading();
          const req = [];
          this.dataSource.items().forEach((or) => {
            const reqItem = {
              DEPO: or.AMBCODE,
              KOD: or.KOD,
              SERINO: or.SERINO,
              MIKTAR: or.SF_MIKTAR,
            };
            req.push(reqItem);
          });
          var jsonmodel = {
            L1: this.yeniYerler[0],
            L2: this.yeniYerler[1],
            L3: this.yeniYerler[2],
            JSONMODEL: JSON.stringify({ Oktlist: req }),
          };

          var jsonconvert = JSON.stringify(jsonmodel);
          var request = {
            FunctionName: "d7kRun",
            MacroName: "PLS-082",
            JsonParams: jsonconvert,
            MacroKey: "AdreslemeWebKaydet",
          };
          await this.$http
            .post("Com/RunMacroWithAuth", request)
            .then(async (response0) => {
              this.$vs.loading.close();
              var response = JSON.parse(response0.data.data);
              if (response.result == true) {
                this.$vs.notify({
                  title: "Başarılı",
                  text: "Adresleme Başarı ile Tamamlandı...",
                  color: "success",
                  position: "top-center",
                });
                this.temizle();
              } else {
                this.$vs.loading.close();
                this.$vs.notify({
                  title: "Hata",
                  text:
                    "İşlem Hatalı Lütfen Tekrar Deneyiniz !!" +
                    response.message,
                  color: "danger",
                  position: "top-center",
                  time: 6000,
                });
                return;
              }
            })
            .catch((response) => {
              this.$vs.loading.close();
              this.$vs.notify({
                title: "Hata",
                text:
                  "İşlem Hatalı Lütfen Tekrar Deneyiniz !" + response.message,
                color: "danger",
                position: "top-center",
              });
            });

          this.$vs.loading.close();
        },
      });
    },

    temizle() {
      this.barkod = "";
      this.urunKodu = "";
      this.urunAdi = "";
      this.seriNo = "";
      this.miktar = "";
      this.depo = "";
      this.asama = "";
      this.l1 = "";
      this.l2 = "";
      this.l3 = "";
      this.dataSource = new DataSource({
        store: new ArrayStore({
          data: [],
        }),
      });
    },

    adresBosalt() {
      this.yeniYerler = ["", "", ""];
      this.$vs.notify({
        title: "Başarılı",
        text: "Yeni yer seçimleri temizlendi!",
        color: "success",
        position: "top-center",
      });
    },

    // Popup açma methodları
    async adres1PopupAc() {
      await this.adres1Getir();
      this.adres1Popup = true;
    },

    async adres2PopupAc() {
      await this.adres2Getir();
      this.adres2Popup = true;
    },

    async adres3PopupAc() {
      await this.adres3Getir();
      this.adres3Popup = true;
    },

    // Seçim methodları
    adres1Sec(adresItem) {
      this.yeniYerler[0] = adresItem.KOD;
      this.adres1Popup = false;
      this.$vs.notify({
        title: "Başarılı",
        text: "Adres 1 seçimi yapıldı!",
        color: "success",
        position: "top-center",
      });
    },

    adres2Sec(adresItem) {
      this.yeniYerler[1] = adresItem.KOD;
      this.adres2Popup = false;
      this.$vs.notify({
        title: "Başarılı",
        text: "Adres 2 seçimi yapıldı!",
        color: "success",
        position: "top-center",
      });
    },

    adres3Sec(adresItem) {
      this.yeniYerler[2] = adresItem.KOD;
      this.adres3Popup = false;
      this.$vs.notify({
        title: "Başarılı",
        text: "Adres 3 seçimi yapıldı!",
        color: "success",
        position: "top-center",
      });
    },

    async adres1Getir() {
      this.$vs.loading();
      this.kriterler1 = {
        queryKey: "AdreslemeWebL1",
      };
      this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then((response) => {
          this.$vs.loading.close();
          if (response.status == 200) {
            this.adres1Liste = JSON.parse(response.data.data.dataJson);
          }
        })
        .catch((error) => {
          this.$vs.loading.close();
          this.$vs.notify({
            title: "Hata",
            text: error.response.data,
            color: "danger",
            position: "top-center",
          });
        });
    },

    async adres2Getir() {
      this.$vs.loading();
      this.kriterler1 = {
        queryKey: "AdreslemeWebL2",
      };
      this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then((response) => {
          this.$vs.loading.close();
          if (response.status == 200) {
            this.adres2Liste = JSON.parse(response.data.data.dataJson);
          }
        })
        .catch((error) => {
          this.$vs.loading.close();
          this.$vs.notify({
            title: "Hata",
            text: error.response.data,
            color: "danger",
            position: "top-center",
          });
        });
    },

    async adres3Getir() {
      this.$vs.loading();
      this.kriterler1 = {
        queryKey: "AdreslemeWebL3",
      };
      this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then((response) => {
          this.$vs.loading.close();
          if (response.status == 200) {
            this.adres3Liste = JSON.parse(response.data.data.dataJson);
          }
        })
        .catch((error) => {
          this.$vs.loading.close();
          this.$vs.notify({
            title: "Hata",
            text: error.response.data,
            color: "danger",
            position: "top-center",
          });
        });
    },
  },
};
</script>
