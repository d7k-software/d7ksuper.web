<template>
  <div>
    <div class="vx-row">
      <div class="vx-col w-full lg:w-5/12">
        <div class="vx-row">
          <div class="vx-col w-full lg:w-4/12" style="text-align: center"></div>
          <div class="vx-col w-full lg:w-2/12" style="text-align: center">
            <h4>TL</h4>
          </div>
          <div class="vx-col w-full lg:w-2/12" style="text-align: center">
            <h4>EURO</h4>
          </div>
          <div class="vx-col w-full lg:w-2/12" style="text-align: center">
            <h4>DOLAR</h4>
          </div>
          <div class="vx-col w-full lg:w-2/12" style="text-align: center">
            <h4>GBP</h4>
          </div>
        </div>
        <vs-divider />
        <div class="vx-row">
          <div class="vx-col w-full lg:w-4/12">
            <h4 style="text-align: center">KASA</h4>
          </div>
          <div class="vx-col w-full lg:w-2/12" style="text-align: center">
            <h4>{{ kasa.TL_TUTAR | toCurrency("TRY") }}</h4>
          </div>
          <div class="vx-col w-full lg:w-2/12" style="text-align: center">
            <h4>{{ kasa.EURO_TUTAR | toCurrency("€") }}</h4>
          </div>
          <div class="vx-col w-full lg:w-2/12" style="text-align: center">
            <h4>{{ kasa.DOLAR_TUTAR | toCurrency("$") }}</h4>
          </div>
          <div class="vx-col w-full lg:w-2/12" style="text-align: center">
            <h4>{{ kasa.GBP_TUTAR | toCurrency("£") }}</h4>
          </div>
        </div>
      </div>
      <div class="vx-col w-full lg:w-2/12">
        <div class="vr"></div>
      </div>
      <div class="vx-col w-full lg:w-5/12">
        <div class="vx-row">
          <div class="vx-col w-full lg:w-2/12" style="text-align: center"></div>
          <div class="vx-col w-full lg:w-2/12" style="text-align: center">
            <h4>TL</h4>
          </div>
          <div class="vx-col w-full lg:w-2/12" style="text-align: center">
            <h4>EURO</h4>
          </div>
          <div class="vx-col w-full lg:w-2/12" style="text-align: center">
            <h4>DOLAR</h4>
          </div>
          <div class="vx-col w-full lg:w-2/12" style="text-align: center">
            <h4>GBP</h4>
          </div>
        </div>
        <vs-divider />
        <div class="vx-row">
          <div class="vx-col w-full lg:w-2/12" style="text-align: left">
            <h4>BANKA</h4>
          </div>
          <div class="vx-col w-full lg:w-2/12" style="text-align: center">
            <h4>{{ banka.TL_TUTAR | toCurrency("TRY") }}</h4>
          </div>
          <div class="vx-col w-full lg:w-2/12" style="text-align: center">
            <h4>{{ banka.EURO_TUTAR | toCurrency("€") }}</h4>
          </div>
          <div class="vx-col w-full lg:w-2/12" style="text-align: center">
            <h4>{{ banka.DOLAR_TUTAR | toCurrency("$") }}</h4>
          </div>
          <div class="vx-col w-full lg:w-2/12" style="text-align: center">
            <h4>{{ banka.GBP_TUTAR | toCurrency("£") }}</h4>
          </div>
        </div>
      </div>
    </div>
    <br />
    <vs-divider />
    <div class="vx-row">
      <div class="vx-col w-full">
        <div class="btn-group">
          <vs-button type="border" active @click="weeks"
            >ÖNÜMÜZDEKİ 12 HAFTA</vs-button
          >
          <vs-button type="border" @click="mounts">ÖNÜMÜZDEKİ 12 AY</vs-button>
        </div>
      </div>
    </div>
    <br />
    <div class="vx-row">
      <div class="vx-col w-full lg:w-3/12"></div>
      <div class="vx-col w-full">
        <div class="vx-row">
          <div class="vx-col w-full">
            <DxTreeList
              id="employees"
              :data-source="dataSource"
              :root-value="-1"
              :show-row-lines="true"
              :show-borders="true"
              :column-auto-width="true"
              key-expr="ID"
              height="650px"
            >
              <DxColumn
                data-field="TITLE"
                caption=""
                width="200px"
                :fixed="true"
              />
              <DxColumn :caption="caption[0]" alignment="center">
                <DxColumn
                  data-field="TL1"
                  caption="TL"
                  alignment="center"
                  format="#,##0"
                >
                </DxColumn>
                <DxColumn
                  data-field="EUR1"
                  caption="EUR"
                  alignment="center"
                  format="#,##0"
                />
                <DxColumn
                  data-field="USD1"
                  caption="USD"
                  alignment="center"
                  format="#,##0"
                />
                <DxColumn
                  data-field="GBP1"
                  caption="GBP"
                  alignment="center"
                  format="#,##0"
                />
                <DxColumn
                  data-field="TUTAR1"
                  caption="TL CİNSİNDEN TUTAR"
                  alignment="center"
                />
              </DxColumn>
              <DxColumn :caption="caption[1]" alignment="center">
                <DxColumn
                  data-field="TL2"
                  caption="TL"
                  alignment="center"
                  format="#,##0"
                />
                <DxColumn
                  data-field="EUR2"
                  caption="EUR"
                  alignment="center"
                  format="#,##0"
                />
                <DxColumn
                  data-field="USD2"
                  caption="USD"
                  alignment="center"
                  format="#,##0"
                />
                <DxColumn
                  data-field="GBP2"
                  caption="GBP"
                  alignment="center"
                  format="#,##0"
                />
                <DxColumn
                  data-field="TUTAR2"
                  caption="TL CİNSİNDEN TUTAR"
                  alignment="center"
                />
              </DxColumn>
              <DxColumn :caption="caption[2]" alignment="center">
                <DxColumn
                  data-field="TL3"
                  caption="TL"
                  alignment="center"
                  format="#,##0"
                />
                <DxColumn
                  data-field="EUR3"
                  caption="EUR"
                  alignment="center"
                  format="#,##0"
                />
                <DxColumn
                  data-field="USD3"
                  caption="USD"
                  alignment="center"
                  format="#,##0"
                />
                <DxColumn
                  data-field="GBP3"
                  caption="GBP"
                  alignment="center"
                  format="#,##0"
                />
                <DxColumn
                  data-field="TUTAR3"
                  caption="TL CİNSİNDEN TUTAR"
                  alignment="center"
                />
              </DxColumn>
              <DxColumn :caption="caption[3]" alignment="center">
                <DxColumn
                  data-field="TL4"
                  caption="TL"
                  alignment="center"
                  format="#,##0"
                />
                <DxColumn
                  data-field="EUR4"
                  caption="EUR"
                  alignment="center"
                  format="#,##0"
                />
                <DxColumn
                  data-field="USD4"
                  caption="USD"
                  alignment="center"
                  format="#,##0"
                />
                <DxColumn
                  data-field="GBP4"
                  caption="GBP"
                  alignment="center"
                  format="#,##0"
                />
                <DxColumn
                  data-field="TUTAR4"
                  caption="TL CİNSİNDEN TUTAR"
                  alignment="center"
                />
              </DxColumn>
              <DxColumn :caption="caption[4]" alignment="center">
                <DxColumn
                  data-field="TL5"
                  caption="TL"
                  alignment="center"
                  format="#,##0"
                />
                <DxColumn
                  data-field="EUR5"
                  caption="EUR"
                  alignment="center"
                  format="#,##0"
                />
                <DxColumn
                  data-field="USD5"
                  caption="USD"
                  alignment="center"
                  format="#,##0"
                />
                <DxColumn
                  data-field="GBP5"
                  caption="GBP"
                  alignment="center"
                  format="#,##0"
                />
                <DxColumn
                  data-field="TUTAR5"
                  caption="TL CİNSİNDEN TUTAR"
                  alignment="center"
                />
              </DxColumn>
              <DxColumn :caption="caption[5]" alignment="center">
                <DxColumn
                  data-field="TL6"
                  caption="TL"
                  alignment="center"
                  format="#,##0"
                />
                <DxColumn
                  data-field="EUR6"
                  caption="EUR"
                  alignment="center"
                  format="#,##0"
                />
                <DxColumn
                  data-field="USD6"
                  caption="USD"
                  alignment="center"
                  format="#,##0"
                />
                <DxColumn
                  data-field="GBP6"
                  caption="GBP"
                  alignment="center"
                  format="#,##0"
                />
                <DxColumn
                  data-field="TUTAR6"
                  caption="TL CİNSİNDEN TUTAR"
                  alignment="center"
                />
              </DxColumn>
              <DxColumn :caption="caption[6]" alignment="center">
                <DxColumn
                  data-field="TL7"
                  caption="TL"
                  alignment="center"
                  format="#,##0"
                />
                <DxColumn
                  data-field="EUR7"
                  caption="EUR"
                  alignment="center"
                  format="#,##0"
                />
                <DxColumn
                  data-field="USD7"
                  caption="USD"
                  alignment="center"
                  format="#,##0"
                />
                <DxColumn
                  data-field="GBP7"
                  caption="GBP"
                  alignment="center"
                  format="#,##0"
                />
                <DxColumn
                  data-field="TUTAR7"
                  caption="TL CİNSİNDEN TUTAR"
                  alignment="center"
                />
              </DxColumn>
              <DxColumn :caption="caption[7]" alignment="center">
                <DxColumn
                  data-field="TL8"
                  caption="TL"
                  alignment="center"
                  format="#,##0"
                />
                <DxColumn
                  data-field="EUR8"
                  caption="EUR"
                  alignment="center"
                  format="#,##0"
                />
                <DxColumn
                  data-field="USD8"
                  caption="USD"
                  alignment="center"
                  format="#,##0"
                />
                <DxColumn
                  data-field="GBP8"
                  caption="GBP"
                  alignment="center"
                  format="#,##0"
                />
                <DxColumn
                  data-field="TUTAR8"
                  caption="TL CİNSİNDEN TUTAR"
                  alignment="center"
                />
              </DxColumn>
              <DxColumn :caption="caption[8]" alignment="center">
                <DxColumn
                  data-field="TL9"
                  caption="TL"
                  alignment="center"
                  format="#,##0"
                />
                <DxColumn
                  data-field="EUR9"
                  caption="EUR"
                  alignment="center"
                  format="#,##0"
                />
                <DxColumn
                  data-field="USD9"
                  caption="USD"
                  alignment="center"
                  format="#,##0"
                />
                <DxColumn
                  data-field="GBP9"
                  caption="GBP"
                  alignment="center"
                  format="#,##0"
                />
                <DxColumn
                  data-field="TUTAR9"
                  caption="TL CİNSİNDEN TUTAR"
                  alignment="center"
                />
              </DxColumn>
              <DxColumn :caption="caption[9]" alignment="center">
                <DxColumn
                  data-field="TL10"
                  caption="TL"
                  alignment="center"
                  format="#,##0"
                />
                <DxColumn
                  data-field="EUR10"
                  caption="EUR"
                  alignment="center"
                  format="#,##0"
                />
                <DxColumn
                  data-field="USD10"
                  caption="USD"
                  alignment="center"
                  format="#,##0"
                />
                <DxColumn
                  data-field="GBP10"
                  caption="GBP"
                  alignment="center"
                  format="#,##0"
                />
                <DxColumn
                  data-field="TUTAR10"
                  caption="TL CİNSİNDEN TUTAR"
                  alignment="center"
                />
              </DxColumn>
              <DxColumn :caption="caption[10]" alignment="center">
                <DxColumn
                  data-field="TL11"
                  caption="TL"
                  alignment="center"
                  format="#,##0"
                />
                <DxColumn
                  data-field="EUR11"
                  caption="EUR"
                  alignment="center"
                  format="#,##0"
                />
                <DxColumn
                  data-field="USD11"
                  caption="USD"
                  alignment="center"
                  format="#,##0"
                />
                <DxColumn
                  data-field="GBP11"
                  caption="GBP"
                  alignment="center"
                  format="#,##0"
                />
                <DxColumn
                  data-field="TUTAR11"
                  caption="TL CİNSİNDEN TUTAR"
                  alignment="center"
                />
              </DxColumn>
              <DxColumn :caption="caption[11]" alignment="center">
                <DxColumn
                  data-field="TL12"
                  caption="TL"
                  alignment="center"
                  format="#,##0"
                />
                <DxColumn
                  data-field="EUR12"
                  caption="EUR"
                  alignment="center"
                  format="#,##0"
                />
                <DxColumn
                  data-field="USD12"
                  caption="USD"
                  alignment="center"
                  format="#,##0"
                />
                <DxColumn
                  data-field="GBP12"
                  caption="GBP"
                  alignment="center"
                  format="#,##0"
                />
                <DxColumn
                  data-field="TUTAR12"
                  caption="TL CİNSİNDEN TUTAR"
                  alignment="center"
                />
              </DxColumn>
            </DxTreeList>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
<script>
import { DxTreeList, DxColumn, DxLookup } from "devextreme-vue/tree-list";
import DataSource from "devextreme/data/data_source";
import ArrayStore from "devextreme/data/array_store";
export default {
  components: { DxTreeList, DxColumn, DataSource, ArrayStore, DxLookup },
  data() {
    return {
      caption: [],
      dataSource: new DataSource({
        store: new ArrayStore({
          data: null,
          key: "ID",
        }),
      }),

      banka: {
        TL_TUTAR: "",
        EURO_TUTAR: "",
        DOLAR_TUTAR: "",
        GBP_TUTAR: "",
      },
      kasa: {
        TL_TUTAR: "",
        EURO_TUTAR: "",
        DOLAR_TUTAR: "",
        GBP_TUTAR: "",
      },
      requestKabakus: {
        startDate: "",
        endDate: "",
        tip: "",
      },
      aylar: [],
      haftalar: [],
      gelenBirimler: [],
    };
  },

  methods: {
    async weeks() {
      this.$vs.loading();
      this.caption = [];
      var res = await this.$http.get("MountWeek/HaftalariGetir");
      this.haftalar = res.data;
      res.data.forEach((element) => {
        this.caption.push(element.hafta + ". Hafta - " + element.yil);
      });
      this.haftalikData();
      this.$vs.loading.close();
    },
    async haftalikData() {
      this.$vs.loading();
      (this.dataSource = new DataSource({
        store: new ArrayStore({
          data: null,
          key: "ID",
        }),
      })),
        (this.kriterler1 = {
          queryKey: "YurticiAlacaklarHaftalikTL",
        });
      var responsetl = await this.$http.post(
        "v1/Dynamic/GetQueryReplaceData",
        this.kriterler1
      );
      this.kriterler1 = {
        queryKey: "YurticiAlacaklarHaftalikUSD",
      };
      var responseusd = await this.$http.post(
        "v1/Dynamic/GetQueryReplaceData",
        this.kriterler1
      );
      this.kriterler1 = {
        queryKey: "YurticiAlacaklarHaftalikEURO",
      };
      var responseeur = await this.$http.post(
        "v1/Dynamic/GetQueryReplaceData",
        this.kriterler1
      );

      //Yurtdışı alttakiler
      this.kriterler1 = {
        queryKey: "YurtdisiAlacaklarHaftalikTL",
      };
      var yurtdisiTl = await this.$http.post(
        "v1/Dynamic/GetQueryReplaceData",
        this.kriterler1
      );
      this.kriterler1 = {
        queryKey: "YurtdisiAlacaklarHaftalikUSD",
      };
      var yurtdisiUsd = await this.$http.post(
        "v1/Dynamic/GetQueryReplaceData",
        this.kriterler1
      );
      this.kriterler1 = {
        queryKey: "YurtdisiAlacaklarHaftalikEURO",
      };
      var yurtdisiEur = await this.$http.post(
        "v1/Dynamic/GetQueryReplaceData",
        this.kriterler1
      );

      //Yurtiçi Detay alttakiler
      this.kriterler1 = {
        queryKey: "YurticiAlacaklarHaftalikTLDetay",
      };
      var yurticiTlDetay = await this.$http.post(
        "v1/Dynamic/GetQueryReplaceData",
        this.kriterler1
      );
      var responseYurticiTlDetay = JSON.parse(
        yurticiTlDetay.data.data.dataJson
      );
      console.log(responseYurticiTlDetay);
      // detay girmeden ki hali

      var responseYurtdisieur = JSON.parse(yurtdisiEur.data.data.dataJson);
      var responseYurtdisiusd = JSON.parse(yurtdisiUsd.data.data.dataJson);
      var responseYurtdisitl = JSON.parse(yurtdisiTl.data.data.dataJson);
      var responseeurdata = JSON.parse(responseeur.data.data.dataJson);
      var responseusddata = JSON.parse(responseusd.data.data.dataJson);
      var responsetldata = JSON.parse(responsetl.data.data.dataJson);

      var paraModelYd = {};
      paraModelYd.TITLE = "Yurtdışı Alacaklar";
      for (let index = 1; index < 13; index++) {
        paraModelYd["TL" + index] = responseYurtdisitl[0]["TL" + index];
        paraModelYd["USD" + index] = responseYurtdisiusd[0]["USD" + index];
        paraModelYd["EUR" + index] = responseYurtdisieur[0]["EUR" + index];
      }

      var paraModels = {};
      paraModels.TITLE = "Yurtiçi Alacaklar";
      for (let index = 1; index < 13; index++) {
        paraModels["TL" + index] = responsetldata[0]["TL" + index];
        paraModels["USD" + index] = responseusddata[0]["USD" + index];
        paraModels["EUR" + index] = responseeurdata[0]["EUR" + index];
      }

      this.dataSource.store().insert(paraModels);
      this.dataSource.store().insert(paraModelYd);
      this.dataSource.reload();
      this.$vs.loading.close();
    },
    async mounts() {
      this.$vs.loading();
      this.caption = [];
      var res = await this.$http.get("MountWeek/AylariGetir");
      this.aylar = res.data;

      res.data.forEach((element) => {
        this.caption.push(element.ay + ". Ay - " + element.yil);
      });
      this.aylikData();
      this.$vs.loading.close();
    },
    async aylikData() {
      this.$vs.loading();
      (this.dataSource = new DataSource({
        store: new ArrayStore({
          data: null,
          key: "ID",
        }),
      })),
        (this.kriterler1 = {
          queryKey: "YurticiAlacaklarAylikTL",
        });
      var responsetl = await this.$http.post(
        "v1/Dynamic/GetQueryReplaceData",
        this.kriterler1
      );
      this.kriterler1 = {
        queryKey: "YurticiAlacaklarAylikUSD",
      };
      var responseusd = await this.$http.post(
        "v1/Dynamic/GetQueryReplaceData",
        this.kriterler1
      );
      this.kriterler1 = {
        queryKey: "YurticiAlacaklarAylikEURO",
      };
      var responseeur = await this.$http.post(
        "v1/Dynamic/GetQueryReplaceData",
        this.kriterler1
      );
      // Yurtdışı alanı altta
      this.kriterler1 = {
        queryKey: "YurtdisiAlacaklarAylikTL",
      };
      var yurtdisiTl = await this.$http.post(
        "v1/Dynamic/GetQueryReplaceData",
        this.kriterler1
      );
      this.kriterler1 = {
        queryKey: "YurtdisiAlacaklarAylikUSD",
      };
      var yurtdisiUsd = await this.$http.post(
        "v1/Dynamic/GetQueryReplaceData",
        this.kriterler1
      );
      this.kriterler1 = {
        queryKey: "YurtdisiAlacaklarAylikEURO",
      };
      var yurtdisiEur = await this.$http.post(
        "v1/Dynamic/GetQueryReplaceData",
        this.kriterler1
      );
      var responseYurtdisieur = JSON.parse(yurtdisiEur.data.data.dataJson);
      var responseYurtdisiusd = JSON.parse(yurtdisiUsd.data.data.dataJson);
      var responseYurtdisitl = JSON.parse(yurtdisiTl.data.data.dataJson);
      var responseeurdata = JSON.parse(responseeur.data.data.dataJson);
      var responseusddata = JSON.parse(responseusd.data.data.dataJson);
      var responsetldata = JSON.parse(responsetl.data.data.dataJson);

      var paraModelYd = {};
      paraModelYd.TITLE = "Yurtdışı Alacaklar";
      for (let index = 1; index < 13; index++) {
        paraModelYd["TL" + index] = responseYurtdisitl[0]["TL" + index];
        paraModelYd["USD" + index] = responseYurtdisiusd[0]["USD" + index];
        paraModelYd["EUR" + index] = responseYurtdisieur[0]["EUR" + index];
      }

      var paraModels = {};
      paraModels.TITLE = "Yurtiçi Alacaklar";
      for (let index = 1; index < 13; index++) {
        paraModels["TL" + index] = responsetldata[0]["TL" + index];
        paraModels["USD" + index] = responseusddata[0]["USD" + index];
        paraModels["EUR" + index] = responseeurdata[0]["EUR" + index];
      }

      this.dataSource.store().insert(paraModels);
      this.dataSource.store().insert(paraModelYd);
      this.dataSource.reload();
      this.$vs.loading.close();
    },
    async initBank() {
      this.$vs.loading();
      this.kriterler1 = {
        queryKey: "BankaHesapToplamlari",
      };
      var response = await this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then((res) => {
          var bankaRes = JSON.parse(res.data.data.dataJson);

          bankaRes.forEach((or) => {
            if (or.PARABIRIMI == "DOLAR") {
              this.banka.DOLAR_TUTAR = parseInt(or.TUTAR);
            }
            if (or.PARABIRIMI == "EURO") {
              this.banka.EURO_TUTAR = parseInt(or.TUTAR);
            }
            if (or.PARABIRIMI == "GBP") {
              this.banka.GBP_TUTAR = parseInt(or.TUTAR);
            }
            if (or.PARABIRIMI == "TL") {
              this.banka.TL_TUTAR = parseInt(or.TUTAR);
            }
          });
        });
      this.$vs.loading.close();
    },
    async initKasa() {
      this.$vs.loading();
      this.kriterler1 = {
        queryKey: "KasaHesapToplamlari",
      };
      var response = await this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then((res) => {
          var kasaRes = JSON.parse(res.data.data.dataJson);

          kasaRes.forEach((or) => {
            if (or.PARABIRIMI == "DOLAR") {
              this.kasa.DOLAR_TUTAR = parseInt(or.TUTAR);
            }
            if (or.PARABIRIMI == "EURO") {
              this.kasa.EURO_TUTAR = parseInt(or.TUTAR);
            }
            if (or.PARABIRIMI == "GBP") {
              this.kasa.GBP_TUTAR = parseInt(or.TUTAR);
            }
            if (or.PARABIRIMI == "TL") {
              this.kasa.TL_TUTAR = parseInt(or.TUTAR);
            }
          });
        });
      this.$vs.loading.close();
    },
    async initKobakus() {
      console.log("kobaküs");
      // this.requestKabakus.startDate = new Date(
      //   new Date().getTime() - 15 * 24 * 60 * 60 * 1000
      // );
      // this.requestKabakus.endDate = new Date(new Date().getTime());
      // console.log(this.requestKabakus);
      // this.requestKabakus.tip = "Accounts";

      // await this.$http
      //   .post("Kobakus/HareketleriGetir", this.requestKabakus)
      //   .then((res) => {
      //     console.log(res);
      //   });
    },
    async initBankaKobakus() {
      this.$vs.loading();
      this.kriterler1 = {
        queryKey: "BankaHesapToplamlari",
      };
      var response = await this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then((res) => {
          var bankaRes = JSON.parse(res.data.data.dataJson);

          bankaRes.forEach((or) => {
            if (or.PARABIRIMI == "DOLAR") {
              this.banka.DOLAR_TUTAR = parseInt(or.TUTAR);
            }
            if (or.PARABIRIMI == "EURO") {
              this.banka.EURO_TUTAR = parseInt(or.TUTAR);
            }
            if (or.PARABIRIMI == "GBP") {
              this.banka.GBP_TUTAR = parseInt(or.TUTAR);
            }
            if (or.PARABIRIMI == "TL") {
              this.banka.TL_TUTAR = parseInt(or.TUTAR);
            }
          });
        });
      this.$vs.loading.close();
    },
  },
  mounted() {
    var userData = JSON.parse(localStorage.getItem("UserData"));
    var customerIdCode = userData.companies[0].customerId;
    this.$http
      .get("v1/User/GetComponentSettings?Id=" + customerIdCode)
      .then((BankaYetkisi) => {
        var yetkiKontrol = BankaYetkisi.data.data;
        yetkiKontrol.forEach((or) => {
          if (or.key == "BankaApidenmiGelecek") {
            if (or.value == "Evet") {
              this.initKobakus();
              //Yetki kobakus icin verildi - Sadece kobakus gelicekse burası yeterli
            } else {
              //Sİmdi banka ile kobakus gelecekmi kontrol edicem
              yetkiKontrol.forEach((s) => {
                if (s.key == "KobakusCekermi") {
                  if (s.value == "Evet") {
                    this.initBankaKobakus();
                    //Sİmdi Sorgu ile kobakus aynı anda çekilip toplanıyor
                    //console.log("Kobaküste Çeker");
                  } else {
                    this.initBank();
                    //Simdi sadece sorgu çekiliyor
                    // console.log("Banka geldi");
                  }
                }
              });
            }
          }
        });
      });
  },
  created() {
    //this.weeks();
    this.initKasa();
  },
};
</script>


<style >
#employees {
  max-height: 440px;
}
.vr {
  border-left: 3px solid #575757;
  height: 90px;
  position: absolute;
  left: 50%;
}
</style>