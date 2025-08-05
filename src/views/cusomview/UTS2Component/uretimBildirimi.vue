<template>
  <div class="vx-row mt-3">
    <div class="vx-col w-full">
      <b-tabs>
        <b-tab title="Üretim Girişi">
          <div class="vx-row">
            <!-- Sol Alan -->
            <div class="vx-col w-full lg:w-6/12">
              <div class="vx-row">
                <div class="vx-col w-full lg:w-3/12">
                  <small>Kutu Sayısı</small>
                  <vs-input
                    :disabled="tezgahStatu"
                    v-model="form.kutuSayisi"
                    type="number"
                    class="w-full"
                  />
                </div>
                <div class="vx-col w-full lg:w-1/12 d-center mt-5">
                  <h3 class="mt-3 ml-4">X</h3>
                </div>
                <div class="vx-col w-full lg:w-3/12">
                  <small>Kutu İçi Miktar</small>
                  <vs-input
                    v-model="form.kutuIciMiktar"
                    type="number"
                    class="w-full"
                  />
                </div>
                <div class="vx-col w-full lg:w-2/12 d-center mt-5"></div>
                <div class="vx-col w-full lg:w-3/12">
                  <small>Ret Miktar</small>
                  <vs-input
                    v-model="form.retMiktar"
                    type="number"
                    class="w-full"
                  />
                </div>
              </div>
              <hr />
              <div class="vx-row">
                <div class="vx-col w-full lg:w-3/12 mt-5">
                  <vs-button
                    color="primary"
                    class="w-full"
                    @click="adresleriTemizle()"
                  >
                    Temizle
                  </vs-button>
                </div>
                <div class="vx-col w-full lg:w-3/12">
                  <small>Adres 1</small>

                  <vs-select
                    class="w-full"
                    autocomplete
                    v-model="form.adres1"
                    :options="adresListesi"
                  >
                    <vs-select-item
                      :key="index"
                      :value="item.KOD"
                      :text="item.KOD"
                      v-for="(item, index) in adresListesi"
                    />
                  </vs-select>
                </div>
                <div class="vx-col w-full lg:w-3/12">
                  <small>Adres 2</small>
                  <vs-select
                    class="w-full"
                    autocomplete
                    v-model="form.adres2"
                    :options="adresListesi2"
                  >
                    <vs-select-item
                      :key="index"
                      :value="item.KOD"
                      :text="item.KOD"
                      v-for="(item, index) in adresListesi2"
                    />
                  </vs-select>
                </div>
                <div class="vx-col w-full lg:w-3/12">
                  <small>Adres 3</small>
                  <vs-select
                    class="w-full"
                    autocomplete
                    v-model="form.adres3"
                    :options="adresListesi3"
                  >
                    <vs-select-item
                      :key="index"
                      :value="item.KOD"
                      :text="item.KOD"
                      v-for="(item, index) in adresListesi3"
                    />
                  </vs-select>
                </div>
              </div>
            </div>

            <!-- Sağ Alan -->
            <div class="vx-col w-full lg:w-6/12">
              <div class="vx-row">
                <div class="vx-col w-full">
                  <div class="vx-row">
                    <h5 class="mt-1 ml-4" style="color: red">
                      <b> Hata:</b> {{ form.hataKod }} - {{ form.hataAd }}
                    </h5>
                  </div>
                  <div class="vx-row">
                    <div class="vx-col w-full lg:w-6/12 mt-6">
                      <vs-button
                        color="success"
                        class="w-full"
                        @click="hataTemizle()"
                      >
                        Hata Temizle
                      </vs-button>
                    </div>
                    <div class="vx-col w-full lg:w-6/12 mt-6">
                      <vs-button
                        color="danger"
                        class="w-full"
                        @click="hataKodlariGetir()"
                      >
                        Hata Seç
                      </vs-button>
                    </div>
                  </div>
                </div>
              </div>
              <div class="vx-row mt-3">
                <div class="vx-col w-full">
                  <small>Müşteri</small>

                  <vs-select
                    class="w-full"
                    autocomplete
                    v-model="form.musteri"
                    :options="musteriListesi"
                  >
                    <vs-select-item
                      :key="index"
                      :value="item.KOD"
                      :text="item.KOD"
                      v-for="(item, index) in musteriListesi"
                    />
                  </vs-select>
                </div>
              </div>
            </div>
          </div>

          <!-- Grid -->
          <div class="vx-row mt-4">
            <div class="vx-col w-full">
              <DxDataGrid
                :data-source="dataSource"
                :show-borders="true"
                :column-auto-width="true"
                :show-row-lines="true"
                height="50vh"
              >
                <DxColumn data-field="KOD" caption="Kod" />
                <DxColumn data-field="AD" caption="Ad" />
                <DxColumn data-field="ASAMA" caption="Aşama" />
                <DxColumn
                  data-field="ADRES"
                  caption="Adres"
                  cell-template="duzenleList"
                />

                <template #duzenleList="{ data }">
                  <div class="vx-row">
                    <div class="vx-col w-full">
                      {{ data.data.L1 }} {{ data.data.L2 }}
                      {{ data.data.L3 }}
                    </div>
                  </div>
                </template>

                <DxColumn data-field="MIK" caption="Miktar" />
                <DxColumn
                  width="120px"
                  caption="işlemler"
                  :allow-editing="false"
                  cell-template="islem"
                  fixedPosition="left"
                />

                <template #islem="{ data }">
                  <div class="vx-row" style="margin: auto">
                    <vx-tooltip text="Adres Seç">
                      <vs-button
                        style="padding: 5px"
                        color="danger"
                        @click="adresSec(data.data)"
                      >
                        Adres Seç
                      </vs-button>
                    </vx-tooltip>
                  </div>
                </template>
              </DxDataGrid>
            </div>
          </div>

          <!-- Butonlar -->
          <div class="vx-row mt-3">
            <div class="vx-col w-full lg:w-3/12">
              <vs-button color="success" class="w-full" @click="onayla()">
                Onayla
              </vs-button>
            </div>
            <div class="vx-col w-full lg:w-3/12">
              <vs-button color="danger" class="w-full" @click="cikis()">
                Çıkış
              </vs-button>
            </div>
          </div>
        </b-tab>
      </b-tabs>
    </div>
    <vs-popup title="Grup Türleri" :active.sync="turlerPopup">
      <div class="vx-row">
        <div
          class="vx-col w-full lg:w-4/12 mt-2 mb-2"
          v-for="tur in grupTurleri"
        >
          <vs-button class="w-full" color="danger" @click="hataKoduAc(tur)">
            {{ tur.KOD }}
          </vs-button>
        </div>
      </div>
    </vs-popup>
    <vs-popup title="Hata Türleri" :active.sync="prodPopup">
      <div class="vx-row">
        <div class="vx-col w-full lg:w-4/12 mt-3 mb-3" v-for="tur in hatalar">
          <vs-button class="w-full" color="warning" @click="hataSec(tur)">
            {{ tur.KOD }} - {{ tur.AD }}
          </vs-button>
        </div>
      </div>
    </vs-popup>
  </div>
</template>

<script>
import { BTabs, BTab } from "bootstrap-vue";
import DxDataGrid, { DxColumn } from "devextreme-vue/data-grid";
import vSelect from "vue-select";

export default {
  props: {
    makine: {
      type: Object,
      required: true,
    },
    mps: {
      type: Object,
      required: true,
    },
  },
  components: {
    BTabs,
    BTab,
    DxDataGrid,
    DxColumn,
    vSelect,
  },
  data() {
    return {
      form: {
        kutuSayisi: 1,
        kutuIciMiktar: 0,
        retMiktar: 0,
        adres1: null,
        adres2: null,
        adres3: null,
        musteri: null,
        hataKod: "",
        hataAd: "",
      },
      tezgahStatu: false,
      adresListesi: [],
      adresListesi2: [],
      //
      adresListesi3: [],
      musteriListesi: [],
      dataSource: [],
      //
      grupTurleri: [],
      hatalar: [],
      turlerPopup: false,
      prodPopup: false,
    };
  },
  created() {
    this.tezgahStatu =
      (this.makine.TEZGAHKOD || "").substring(0, 3) !== "AMB" ? true : false;
    this.adresGetir1();
    this.adresGetir2();
    this.adresGetir3();
    this.musteriGetir();
    this.stokList();
  },
  methods: {
    async onayla() {
      if (this.form.musteri == "" || this.form.musteri == null) {
        this.$vs.notify({
          title: "Hata",
          text: "Müşteri Boş Olamaz Zorunlu..!",
          color: "danger",
          position: "top-center",
          time: 4000,
        });
        return;
      }
      if (
        (!this.form.kutuIciMiktar || this.form.kutuIciMiktar == 0) &&
        (!this.form.retMiktar || this.form.retMiktar == 0)
      ) {
        this.$vs.notify({
          title: "Hata",
          text: "Miktar Zorunlu..!",
          color: "danger",
          position: "top-center",
          time: 4000,
        });
        return;
      }

      if (
        (this.form.retMiktar > 0 && this.form.hataKod == "") ||
        this.form.hataKod == null
      ) {
        this.$vs.notify({
          title: "Hata",
          text: "Hata Kodu Seçimi Zorunlu..!",
          color: "danger",
          position: "top-center",
          time: 4000,
        });
        return;
      }
      this.$vs.dialog({
        type: "confirm",
        color: "success",
        title: `Üretim Bildirimi`,
        text: "Üretim Bildirimi Yapmak İstediğinizden Eminmisiniz ?",
        acceptText: "Evet",
        cancelText: "Vazgeç",
        accept: async () => {
          this.$vs.loading();
          var jsonmodel = {
            TEZGAH: this.makine.TEZGAHKOD,
            MPSNO: this.mps.EVRAKNO,
            KUTUMIK: this.form.kutuSayisi,
            KUTUICIMIK: this.form.kutuIciMiktar,
            FIREMIK: this.form.retMiktar,
            HATAKOD: this.form.hataKod,
            FIRMA: this.form.musteri,
            L1: this.form.adres1,
            L2: this.form.adres2,
            L3: this.form.adres3,
          };

          var jsonconvert = JSON.stringify(jsonmodel);
          var request = {
            FunctionName: "d7kRun",
            MacroName: "PLS-082",
            JsonParams: jsonconvert,
            MacroKey: "Uts2UretimYap",
          };
          await this.$http
            .post("Com/RunMacroWithAuth", request)
            .then(async (response0) => {
              this.$vs.loading.close();
              var response = JSON.parse(response0.data.data);
              if (response.result == true) {
                this.form = {
                  kutuSayisi: 1,
                  kutuIciMiktar: 0,
                  retMiktar: 0,
                  adres1: null,
                  adres2: null,
                  adres3: null,
                  musteri: null,
                  hataKod: "",
                  hataAd: "",
                };
                this.$vs.notify({
                  title: "Başarılı",
                  text: "İşlem Başarılı",
                  color: "success",
                  position: "top-center",
                });
                this.$emit("some-event");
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
        },
      });
    },
    async musteriGetir() {
      this.kriterler1 = {
        queryKey: "Ust2UrtFirmaList",
      };
      this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then((res) => {
          this.musteriListesi = JSON.parse(res.data.data.dataJson);
        });
    },
    async adresGetir3() {
      this.kriterler1 = {
        queryKey: "Ust2UrtLok3List",
      };
      this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then((res) => {
          this.adresListesi3 = JSON.parse(res.data.data.dataJson);
        });
    },
    async adresGetir2() {
      this.kriterler1 = {
        queryKey: "Ust2UrtLok2List",
      };
      this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then((res) => {
          this.adresListesi2 = JSON.parse(res.data.data.dataJson);
        });
    },
    async adresGetir1() {
      this.kriterler1 = {
        queryKey: "Ust2UrtLok1List",
      };
      this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then((res) => {
          this.adresListesi = JSON.parse(res.data.data.dataJson);
        });
    },
    async stokList() {
      this.kriterler1 = {
        metin1: this.makine.TEZGAHKOD,
        metin2: this.mps.EVRAKNO,
        queryKey: "Uts2UrtYapStokList",
      };
      this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then((res) => {
          this.dataSource = JSON.parse(res.data.data.dataJson);
        });
    },
    async hataSec(row) {
      this.form.hataKod = row.KOD;
      this.form.hataAd = row.AD;
      this.prodPopup = false;
    },
    async hataTemizle() {
      this.form.hataAd = "";
      this.form.hataKod = "";
    },
    async hataKoduAc(satir) {
      this.turlerPopup = false;

      this.kriterler1 = {
        metin1: satir.KOD,
        queryKey: "Uts2RetBldHataList",
      };
      this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then((res) => {
          this.hatalar = JSON.parse(res.data.data.dataJson);
          this.prodPopup = true;
        });
    },
    async hataKodlariGetir() {
      this.kriterler1 = {
        queryKey: "Uts2RetBldHataGrupList",
      };
      this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then((res) => {
          this.grupTurleri = JSON.parse(res.data.data.dataJson);
          this.turlerPopup = true;
        });
    },
    async adresleriTemizle() {
      this.form.adres1 = null;
      this.form.adres2 = null;
      this.form.adres3 = null;
    },
    async adresSec(satir) {
      this.form.adres1 = satir.L1;
      this.form.adres2 = satir.L2;
      this.form.adres3 = satir.L3;
    },
    async cikis() {
      this.$emit("some-event");
    },
  },
};
</script>
