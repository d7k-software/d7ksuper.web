<template>
  <div class="vx-row mt-3">
    <div class="vx-col w-full">
      <b-tabs>
        <b-tab title="Üretim Girişi">
          <div class="vx-row">
            <!-- Sol Alan -->
            <div class="vx-col w-full lg:w-6/12">
              <div class="vx-row">
                <div class="vx-col w-full lg:w-4/12">
                  <small>Kutu Sayısı</small>
                  <vs-input
                    :disabled="tezgahStatu"
                    v-model="form.kutuSayisi"
                    type="number"
                    class="w-full"
                  />
                </div>
                <div class="vx-col w-full lg:w-1/12 d-center mt-5">
                  <h3 class="mt-3">X</h3>
                </div>
                <div class="vx-col w-full lg:w-7/12">
                  <small>Kutu İçi Miktar</small>
                  <vs-input
                    v-model="form.kutuIciMiktar"
                    type="number"
                    class="w-full"
                  />
                </div>
              </div>

              <div class="vx-row mt-3">
                <div class="vx-col w-full lg:w-4/12">
                  <small>Adres</small>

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
                <div class="vx-col w-full lg:w-4/12">
                  <small>Adres</small>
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
                <div class="vx-col w-full lg:w-4/12">
                  <small>Adres</small>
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
              <div class="vx-row mt-2">
                <div class="vx-col w-full">
                  <vs-button color="primary" class="w-full"
                    >Seçilen Adresi Getir</vs-button
                  >
                </div>
              </div>
            </div>

            <!-- Sağ Alan -->
            <div class="vx-col w-full lg:w-6/12">
              <div class="vx-row">
                <div class="vx-col w-full lg:w-3/12">
                  <small>Ret Miktar</small>
                  <vs-input
                    v-model="form.retMiktar"
                    type="number"
                    class="w-full"
                  />
                </div>
                <div class="vx-col w-full lg:w-5/12 mt-6">
                  <h4 class="mt-3" style="color: red">
                    Hata Kod: {{ form.hataKod }}
                  </h4>
                </div>
                <div class="vx-col w-full lg:w-4/12 mt-6">
                  <vs-button
                    color="danger"
                    class="w-full"
                    @click="hataKodlariGetir()"
                  >
                    Hata Seçimi
                  </vs-button>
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
                height="50vh"
              >
                <DxColumn data-field="KOD" caption="Kod" />
                <DxColumn data-field="AD" caption="Ad" />
                <DxColumn data-field="ASAMA" caption="Aşama" />
                <DxColumn data-field="ADRES" caption="Adres" />
                <DxColumn data-field="MIKTAR" caption="Miktar" />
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
              <vs-button color="danger" class="w-full">Çıkış</vs-button>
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
      if (this.form.kutuIciMiktar == 0 || this.form.kutuIciMiktar == null) {
        this.$vs.notify({
          title: "Hata",
          text: "Kutu İçi Miktar Zorunlu..!",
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
            };
          } else {
            this.$vs.loading.close();
            this.$vs.notify({
              title: "Hata",
              text:
                "İşlem Hatalı Lütfen Tekrar Deneyiniz !!" + response.message,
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
            text: "İşlem Hatalı Lütfen Tekrar Deneyiniz !" + response.message,
            color: "danger",
            position: "top-center",
          });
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
    async hataSec(row) {
      this.form.hataKod = row.KOD;
      this.prodPopup = false;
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
  },
};
</script>
