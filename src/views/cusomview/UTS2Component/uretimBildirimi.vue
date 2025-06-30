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
                <div class="vx-col w-full lg:w-6/12">
                  <small>Ret Miktar</small>
                  <vs-input
                    v-model="form.retMiktar"
                    type="number"
                    class="w-full"
                  />
                </div>
                <div class="vx-col w-full lg:w-6/12 mt-6">
                  <vs-button color="primary" class="w-full"
                    >Hata Kodu Seçin</vs-button
                  >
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
              <vs-button color="success" class="w-full">Onayla</vs-button>
            </div>
            <div class="vx-col w-full lg:w-3/12">
              <vs-button color="danger" class="w-full">Çıkış</vs-button>
            </div>
          </div>
        </b-tab>
      </b-tabs>
    </div>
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
        kutuIciMiktar: null,
        retMiktar: null,
        adres1: null,
        adres2: null,
        adres3: null,
        musteri: null,
      },
      tezgahStatu: false,
      adresListesi: [],
      adresListesi2: [],
      //
      adresListesi3: [],
      musteriListesi: [],
      dataSource: [],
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
  },
};
</script>
