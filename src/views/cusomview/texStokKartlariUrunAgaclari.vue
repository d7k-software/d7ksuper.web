<template>
  <div class="vx-row">
    <!-- GENEL KULLANIM İÇİN Ekle  Kaydet -->
    <div class="vx-col w-full">
      <div style="float: left">
        <vs-button color="primary" type="border" class="mb-2" @click="satirEkle"
          >Satır Ekle</vs-button
        >
      </div>

      <div style="float: right">
        <vs-button class="mr-3 mb-2" @click="agaciKaydet"
          >Ağacı Kaydet</vs-button
        >
      </div>
    </div>
    <div class="vx-col w-full" style="text-align: center">
      <div
        style="border-radius: 10px; border: 0px black solid; overflow: hidden"
      >
        <label
          style="background-color: #eeeeee; padding: 5px; font-size: medium"
          ><b>{{ aktifSatir.KOD + " / " + aktifSatir.AD }}</b></label
        >
      </div>
    </div>
    <!-- GENEL KULLANIM İÇİN Ekle Kaydet -->

    <!-- COZGU AGACI -->
    <div
      v-if="comp.key == 'TexStokKartiUrunAgaciTanimlariCozgu'"
      class="vx-col w-full"
      style="margin-top: 15px"
    >
      <div class="flex mb-8" style="margin: auto; text-align: center">
        <div class="w-2/5" style="padding-right: 15px; margin: auto">
          <label><b>Kullanım Yeri</b></label>
        </div>
        <div class="w-3/5" style="padding-right: 15px; margin: auto">
          <label><b>Kullanılan İplik</b></label>
        </div>
        <div class="w-1/5" style="padding-right: 15px; margin: auto">
          <label><b>Tel Sayısı</b></label>
        </div>
        <div class="w-1/5" style="padding-right: 15px; margin: auto">
          <label><b>gr/metre</b></label>
        </div>
        <div class="w-1/5" style="margin: auto"></div>
      </div>
      <div
        class="flex mb-8"
        v-for="(satir, index) in cozguUrunAgaciRequest.satirlar"
        :key="'Serdar' + index"
      >
        <div class="w-2/5" style="padding-right: 15px">
          <vx-input-group
            class="mb-base ozel"
            prependClasses="border border-solid border-grey border-r-0"
          >
            <v-select
              label="AD"
              placeholder="Kullanım Yeri Seçiniz"
              :options="kullanimYerleri"
              v-validate="'required'"
              :name="satir.id + 'kullanimYeri'"
              :filterable="true"
              class="w-full"
              v-model="satir.kullanimYeri"
            >
            </v-select>
          </vx-input-group>
          <span
            class="text-danger text-sm"
            v-show="errors.has(satir.id + 'kullanimYeri')"
            >Seçilmesi zorunlu alan.</span
          >
        </div>
        <div class="w-3/5" style="padding-right: 15px">
          <vx-input-group
            class="mb-base ozel"
            prependClasses="border border-solid border-grey border-r-0"
          >
            <v-select
              label="AD"
              placeholder="İplik Seçiniz"
              :options="iplikStokKartlari"
              v-validate="'required'"
              :name="satir.id + 'iplik'"
              :filterable="true"
              class="w-full"
              v-model="satir.kullanilanIplik"
            >
            </v-select>
          </vx-input-group>
          <span
            class="text-danger text-sm"
            v-show="errors.has(satir.id + 'iplik')"
            >Seçilmesi zorunlu alan.</span
          >
        </div>
        <div class="w-1/5" style="padding-right: 15px">
          <vs-input
            class="w-full"
            v-validate="'required'"
            :name="satir.id + 'telSayisi'"
            @keypress="isNumber($event)"
            placeholder="Tel Sayısı Giriniz"
            v-model="satir.telSayisi"
          />
          <span
            class="text-danger text-sm"
            v-show="errors.has(satir.id + 'telSayisi')"
            >Doldurulması zorunlu alan.</span
          >
        </div>
        <div class="w-1/5" style="padding-right: 15px">
          <vs-input
            class="w-full"
            v-validate="'required'"
            :name="satir.id + 'olcu'"
            @keypress="isNumber($event)"
            placeholder="Ölçü Giriniz"
            v-model="satir.olcu"
          />
          <span
            class="text-danger text-sm"
            v-show="errors.has(satir.id + 'olcu')"
            >Doldurulması zorunlu alan.</span
          >
        </div>
        <div class="w-1/5" style="margin: auto">
          <vx-tooltip text="Satır Sil" style="text-align: center; margin: auto">
            <feather-icon
              icon="TrashIcon"
              svgClasses="w-5 h-5 hover:text-danger stroke-current"
              class="ml-2"
              @click.stop="satirSil(index)"
            />
          </vx-tooltip>
        </div>
      </div>

      <br/>
      <br/>
      <br/>
      <br/>
      <br/>
      <br/>
      <br/>
      <br/>
      <br/>
      <br/>
      <br/>
    </div>
    <!-- COZGU AGACI -->

    <!-- APRETAN AGACI -->
    <div
      v-if="comp.key == 'TexStokKartiUrunAgaciTanimlariApretan'"
      class="vx-col w-full"
      style="margin-top: 15px"
    >
      <div class="flex mb-8" style="margin: auto; text-align: center">
        <div class="w-2/5" style="padding-right: 15px">
          <label><b>Bileşen Türleri</b></label>
        </div>
        <div class="w-3/5" style="padding-right: 15px" id="app">
          <label><b>Boya/Kimyasal</b></label>
        </div>
        <div class="w-1/5" style="padding-right: 15px">
          <label><b>gr / 1000gr</b></label>
        </div>
        <div class="w-1/5" style="margin: auto"></div>
      </div>
      <div
        class="flex mb-8"
        v-for="(satir, index) in apretanUrunAgaciRequest.satirlar"
        :key="'Serdar' + index"
      >
        <div class="w-2/5" style="padding-right: 15px">
          <vx-input-group
            class="mb-base ozel"
            prependClasses="border border-solid border-grey border-r-0"
          >
            <v-select
              label="AD"
              placeholder="Bileşen Türü Seçiniz"
              :options="bilesenTurleri"
              @input="turuDegistirdi"
              v-validate="'required'"
              :name="satir.id + 'bilesenTuru'"
              :filterable="true"
              class="w-full"
              v-model="satir.bilesenTuru"
            >
            </v-select>
          </vx-input-group>
          <span
            class="text-danger text-sm"
            v-show="errors.has(satir.id + 'bilesenTuru')"
            >Seçilmesi zorunlu alan.</span
          >
        </div>
        <div class="w-3/5" style="padding-right: 15px" id="app">
          <vx-input-group
            class="mb-base ozel"
            prependClasses="border border-solid border-grey border-r-0"
          >
            <v-select
              label="AD"
              placeholder="Boya/Kimyasal Seçiniz"
              :options="satir.boyaKimyasalListesi"
              v-validate="'required'"
              :disabled="satir.ac"
              :name="satir.id + 'boyaKimyasal'"
              :filterable="true"
              class="w-full"
              v-model="satir.boyaKimyasal"
            >
              <template v-slot:option="option">
                <b>{{ option.KOD }}</b> <b>|</b> {{ option.AD }}
              </template>
            </v-select>
          </vx-input-group>
          <span
            class="text-danger text-sm"
            v-show="errors.has(satir.id + 'boyaKimyasal')"
            >Seçilmesi zorunlu alan.</span
          >
        </div>
        <div class="w-1/5" style="padding-right: 15px">
          <vs-input
            class="w-full"
            v-validate="'required'"
            :name="satir.id + 'olcu'"
            @keypress="isNumber($event)"
            placeholder="Ölçü Giriniz"
            v-model="satir.olcu"
          />
          <span
            class="text-danger text-sm"
            v-show="errors.has(satir.id + 'olcu')"
            >Doldurulması zorunlu alan.</span
          >
        </div>
        <div class="w-1/5" style="margin: auto">
          <vx-tooltip text="Satır Sil" style="text-align: center; margin: auto">
            <feather-icon
              icon="TrashIcon"
              svgClasses="w-5 h-5 hover:text-danger stroke-current"
              class="ml-2"
              @click.stop="satirSil(index)"
            />
          </vx-tooltip>
        </div>
      </div>
    </div>
    <!-- APRETAN AGACI -->

    <!-- ÜRETİM AGACI -->
    <div
      v-if="comp.key == 'TexStokKartiUrunAgaciTanimlariEkstratorUretim'"
      class="vx-col w-full"
      style="margin-top: 15px"
    >
      <div class="vx-row">
        <div class="vx-col sm:w-3/5 w-full mb-5">
          <label for="" class="vs-select--label"
            ><span class="kırmızı-center-label">*</span> Çözgüler</label
          >
          <vx-input-group
            class="mb-base ozel"
            prependClasses="border border-solid border-grey border-r-0"
          >
            <v-select
              label="AD"
              placeholder="Çözgü Seçiniz"
              :options="cozguler"
              v-validate="'required'"
              :name="'cozgu'"
              :filterable="true"
              class="w-full"
              v-model="uretimAgaciRequest.cozgu"
            >
              <template v-slot:option="option">
                <b>{{ option.KOD }}</b> <b>|</b> {{ option.AD }}
              </template>
            </v-select>
          </vx-input-group>
          <span class="text-danger text-sm" v-show="errors.has('cozgu')"
            >Seçilmesi zorunlu alan.</span
          >
        </div>
        <div class="vx-col sm:w-1/5 w-full mb-5">
          <label for="" class="vs-select--label"
            ><span class="kırmızı-center-label">*</span>Apreler</label
          >
          <vx-input-group
            class="mb-base ozel"
            prependClasses="border border-solid border-grey border-r-0"
          >
            <v-select
              label="AD"
              placeholder="Apre Seçiniz"
              :options="apreler"
              v-validate="'required'"
              :name="'apre'"
              :filterable="true"
              class="w-full"
              v-model="uretimAgaciRequest.apre"
            >
              <template v-slot:option="option">
                <b>{{ option.KOD }}</b> <b>|</b> {{ option.AD }}
              </template>
            </v-select>
          </vx-input-group>
          <span class="text-danger text-sm" v-show="errors.has('apre')"
            >Seçilmesi zorunlu alan.</span
          >
        </div>
        <div class="vx-col sm:w-1/5 w-full mb-5">
          <label for="" class="vs-select--label"
            ><span class="kırmızı-center-label">*</span>Apre Sarf</label
          >
          <vs-input
            class="w-full"
            v-validate="'required'"
            :name="'apreOlcu'"
            @keypress="isNumber($event)"
            placeholder="Sarf Giriniz"
            v-model="uretimAgaciRequest.apreSarf"
          />
          <span class="text-danger text-sm" v-show="errors.has('apreSarf')"
            >Doldurulması zorunlu alan.</span
          >
        </div>
      </div>
    </div>

    <!--ÜRETİM AGACI -->

    <!-- BOSLUK -->
    <div class="vx-col w-full">
      <br />
      <br />
      <br />
      <br />
    </div>
    <!-- BOSLUK -->
  </div>
</template>

<script>
var emitter = require("tiny-emitter/instance");
import vSelect from "vue-select";
export default {
  props: ["url", "comp"],
  components: {
    "v-select": vSelect,
  },
  data() {
    return {
      aktifSatir: null,
      kullanimYerleri: ["ZEMİN İPLİĞİ", "CEP İPLİĞİ", "HORTUM İPLİĞİ"],
      bilesenTurleri: ["BOYA", "KİMYASAL"],
      iplikStokKartlari: [],
      boyaKimyasalListesiOrj: [],
      aktifDurum: "create",
      cozguUrunAgaciRequest: {
        KOD: "",
        ANA_URUN_KOD: "",
        ANA_URUN_MIKTAR: 1,
        satirlar: [
          {
            id: new Date().getTime(),
            erpId: "",
            kullanimYeri: null,
            kullanilanIplik: null,
            telSayisi: "",
            olcu: "",
            SAYI_Alanlari: null,
            TEXT_Alanlari: null,
            KOD: "",
            MIKTAR: 0,
          },
        ],
      },
      apretanUrunAgaciRequest: {
        KOD: "",
        ANA_URUN_KOD: "",
        ANA_URUN_MIKTAR: 1,
        satirlar: [
          {
            id: new Date().getTime(),
            erpId: "",
            bilesenTuru: null,
            boyaKimyasal: null,
            olcu: "",
            TURU: "",
            SAYI_Alanlari: null,
            TEXT_Alanlari: null,
            KOD: "",
            MIKTAR: 0,
            ac: true,
            boyaKimyasalListesi: [],
          },
        ],
      },
      uretimAgaciRequest: {
        apre: null,
        cozgu: null,
      },
      cozguler: [],
      apreler: [],
    };
  },
  methods: {
    //#region URETIMAGACI
    async uretimAgaciIcinVeriGetir() {
      this.cozguler = await this.veriGetir(
        "TexStokKartTanimlariCozguListele",
        ""
      );
      this.apreler = await this.veriGetir(
        "TexStokKartTanimlariApretanListele",
        ""
      );
    },

    //#endregion URETIMAGACI

    //#region APRETAN
    async apretanIcinVeriGetir() {
      this.boyaKimyasalListesiOrj = await this.veriGetir(
        "TexStokKartTanimlariBoyaKimyasalListele",
        ""
      );

      var agactakiler = await this.veriGetir(
        "TexStokKartlariUrunAgaciListeleApretan",
        this.apretanUrunAgaciRequest.ANA_URUN_KOD
      );
      this.apretanUrunAgaciRequest.satirlar = [];
      agactakiler.forEach((agactaki) => {
        this.aktifDurum = "update";
        this.apretanUrunAgaciRequest.satirlar.push({
          id: agactaki.ERP_KOD,
          bilesenTuru: agactaki.TURU,
          boyaKimyasal: {
            KOD: agactaki.BOYAKIMYASAL_KOD,
            AD: agactaki.BOYAKIMYASAL_AD,
            ID: agactaki.ERP_KOD,
          },
          olcu: agactaki.OLCU,
        });
        this.turuDegistirdi(agactaki.TURU);
        this.apretanUrunAgaciRequest.KOD = agactaki.ID;
      });
      if (this.apretanUrunAgaciRequest.satirlar.length == 0) {
        this.apretanUrunAgaciSatirEkle();
      }
    },
    apretanUrunAgaciKaydet() {
      this.$validator.validateAll().then(async (success) => {
        if (!success) {
          return;
        }

        const urunAgaciRequest = {
          veritipi: this.aktifDurum,
          KOD:
            this.aktifDurum == "create" ? "" : this.apretanUrunAgaciRequest.KOD,
          ANA_URUN_KOD: this.apretanUrunAgaciRequest.ANA_URUN_KOD,
          ANA_URUN_MIKTAR: this.apretanUrunAgaciRequest.ANA_URUN_MIKTAR,
          satirlar: [],
        };

        this.apretanUrunAgaciRequest.satirlar.forEach((satir) => {
          var yeniSatir = {
            KOD: satir.boyaKimyasal.ID,
            MIKTAR: satir.olcu,
            TEXT_Alanlari: [],
            SAYI_Alanlari: [],
          };
          yeniSatir.TEXT_Alanlari.push(satir.TURU);
          urunAgaciRequest.satirlar.push(yeniSatir);
        });
        this.urunAgaciMakroCalistir("Apretan", urunAgaciRequest);
      });
    },
    apretanUrunAgaciSatirEkle() {
      this.apretanUrunAgaciRequest.satirlar.push({
        id: new Date().getTime(),
        erpId: "",
        bilesenTuru: null,
        boyaKimyasal: null,
        olcu: "",
        SAYI_Alanlari: null,
        TEXT_Alanlari: null,
        KOD: "",
        MIKTAR: 0,
        ac: true,
        boyaKimyasalListesi: [],
      });
    },
    apretanUrunAgaciSatirSil(index) {
      this.apretanUrunAgaciRequest.satirlar.splice(index, 1);
    },
    turuDegistirdi(secilen) {
      this.apretanUrunAgaciRequest.satirlar.forEach((satir) => {
        if (satir.bilesenTuru == null || satir.bilesenTuru == "") {
          satir.ac = true;
        } else {
          if (satir.bilesenTuru == "KİMYASAL") {
            satir.boyaKimyasalListesi = this.boyaKimyasalListesiOrj.filter(
              (s) => s.KTA_TURU == "KİMYASAL"
            );
            satir.TURU = "KİMYASAL";
          } else if (satir.bilesenTuru == "BOYA") {
            satir.boyaKimyasalListesi = this.boyaKimyasalListesiOrj.filter(
              (s) => s.KTA_TURU == "BOYA"
            );
            satir.TURU = "BOYA";
          }
          satir.ac = false;
        }
      });
    },

    //#endregion COZGU

    //#region COZGU
    async cozguIcinVeriGetir() {
      this.iplikStokKartlari = await this.veriGetir(
        "TexStokKartTanimlariIplikListele",
        ""
      );

      var agactakiler = await this.veriGetir(
        "TexStokKartlariUrunAgaciListeleCozgu",
        this.cozguUrunAgaciRequest.ANA_URUN_KOD
      );

      this.cozguUrunAgaciRequest.satirlar = [];

      agactakiler.forEach((agactaki) => {
        this.aktifDurum = "update";
        this.cozguUrunAgaciRequest.satirlar.push({
          id: agactaki.ERP_KOD,
          kullanimYeri: agactaki.KULLANIM_YERI,
          kullanilanIplik: {
            KOD: agactaki.IPLIK_KOD,
            AD: agactaki.IPLIK_AD,
            ID: agactaki.ERP_KOD,
          },
          telSayisi: agactaki.TEL_SAYISI,
          olcu: agactaki.OLCU,
        });
        this.cozguUrunAgaciRequest.KOD = agactaki.ID;
      });

      if (this.cozguUrunAgaciRequest.satirlar.length == 0) {
        this.cozguUrunAgaciRequest.satirlar.push({
          id: new Date().getTime(),
          erpId: "",
          kullanimYeri: null,
          kullanilanIplik: null,
          telSayisi: "",
          olcu: "",
          SAYI_Alanlari: null,
          TEXT_Alanlari: null,
          KOD: "",
          MIKTAR: 0,
        });
      }
    },
    cozguUrunAgaciKaydet() {
      this.$validator.validateAll().then(async (success) => {
        if (!success) {
          return;
        }

        const urunAgaciRequest = {
          veritipi: this.aktifDurum,
          KOD:
            this.aktifDurum == "create" ? "" : this.cozguUrunAgaciRequest.KOD,
          ANA_URUN_KOD: this.cozguUrunAgaciRequest.ANA_URUN_KOD,
          ANA_URUN_MIKTAR: this.cozguUrunAgaciRequest.ANA_URUN_MIKTAR,
          satirlar: [],
        };

        this.cozguUrunAgaciRequest.satirlar.forEach((satir) => {
          var yeniSatir = {
            KOD: satir.kullanilanIplik.ID,
            MIKTAR: satir.olcu,
            TEXT_Alanlari: [],
            SAYI_Alanlari: [],
          };
          yeniSatir.TEXT_Alanlari.push(satir.kullanimYeri);
          yeniSatir.SAYI_Alanlari.push(satir.telSayisi);
          urunAgaciRequest.satirlar.push(yeniSatir);
        });

        this.urunAgaciMakroCalistir("Çözgü", urunAgaciRequest);
      });
    },
    cozguUrunAgaciSatirEkle() {
      this.cozguUrunAgaciRequest.satirlar.push({
        id: new Date().getTime(),
        kullanimYeri: null,
        kullanilanIplik: null,
        telSayisi: "",
        olcu: "",
      });
    },
    cozguUrunAgaciSatirSil(index) {
      this.cozguUrunAgaciRequest.satirlar.splice(index, 1);
    },
    //#endregion COZGU

    //#region GENEL
    async veriGetir(key, parametre) {
      const kosullar = {
        metin1: parametre,
        queryKey: key,
      };
      var sonuc = await this.$http.post(
        "v1/Dynamic/GetQueryReplaceData",
        kosullar
      );
      return JSON.parse(sonuc.data.data.dataJson);
    },
    satirEkle() {
      if (this.comp.key == "TexStokKartiUrunAgaciTanimlariCozgu") {
        this.cozguUrunAgaciSatirEkle();
      } else if (this.comp.key == "TexStokKartiUrunAgaciTanimlariApretan") {
        this.apretanUrunAgaciSatirEkle();
      } else if (
        this.comp.key == "TexStokKartiUrunAgaciTanimlariEkstratorUretim"
      ) {
      }
    },
    satirSil(index) {
      if (this.comp.key == "TexStokKartiUrunAgaciTanimlariCozgu") {
        this.cozguUrunAgaciSatirSil(index);
      } else if (this.comp.key == "TexStokKartiUrunAgaciTanimlariApretan") {
        this.apretanUrunAgaciSatirSil(index);
      } else if (
        this.comp.key == "TexStokKartiUrunAgaciTanimlariEkstratorUretim"
      ) {
      }
    },
    agaciKaydet() {
      if (this.comp.key == "TexStokKartiUrunAgaciTanimlariCozgu") {
        this.cozguUrunAgaciKaydet();
      }
      if (this.comp.key == "TexStokKartiUrunAgaciTanimlariApretan") {
        this.apretanUrunAgaciKaydet();
      } else if (
        this.comp.key == "TexStokKartiUrunAgaciTanimlariEkstratorUretim"
      ) {
      }
    },
    isNumber(evt) {
      evt = evt ? evt : window.event;
      var charCode = evt.which ? evt.which : evt.keyCode;
      if (
        charCode > 31 &&
        (charCode < 48 || charCode > 57) &&
        charCode !== 46
      ) {
        evt.preventDefault();
      } else {
        return true;
      }
    },
    async initPage() {
      const self = this;
      emitter.on("HangiSatir", async function (satir) {
        self.aktifSatir = satir;
        self.aktifDurum = "create";
        self.$vs.loading();
        if (self.comp.key == "TexStokKartiUrunAgaciTanimlariCozgu") {
          self.cozguUrunAgaciRequest.ANA_URUN_KOD = satir.ID;
          await self.cozguIcinVeriGetir();
        } else if (self.comp.key == "TexStokKartiUrunAgaciTanimlariApretan") {
          self.apretanUrunAgaciRequest.ANA_URUN_KOD = satir.ID;
          await self.apretanIcinVeriGetir();
        } else if (
          self.comp.key == "TexStokKartiUrunAgaciTanimlariEkstratorUretim"
        ) {
          await self.uretimAgaciIcinVeriGetir();
        }
        self.$vs.loading.close();
      });
    },
    async urunAgaciMakroCalistir(message, reqData) {
      var request = {
        FunctionName: "DinamikAgacOlustur",
        MacroName: "D7KSUP010",
        JsonParams: JSON.stringify(reqData),
      };
      this.$vs.loading();
      var sonuc = await this.$http.post("Com/MacroRunnerWithAuth", request);

      if (sonuc.data.succeeded == true) {
        this.showToast(true, message + " ürün ağacı başarıyla tanımlanmıştır.");
      } else {
        this.showToast(
          false,
          message + " ürün ağacı tanımlaması başarısız oldu."
        );
      }
      this.$vs.loading.close();
    },
    showToast(tip, message) {
      this.$vs.notify({
        title: tip ? "Başarılı" : "Başarısız",
        text: message,
        color: tip ? "success" : "danger",
        position: "top-center",
        iconPack: "feather",
        icon: tip ? "icon-check" : "icon-alert-circle",
      });
    },
    //#endregion GENEL
  },
  async created() {
    await this.initPage();
  },
};
</script>

<style>
.vs__selected-options {
  flex-wrap: nowrap !important;
  white-space: nowrap;
}
.vs__dropdown-menu {
  z-index: 10030 !important;
}
#vs4__listbox {
  z-index: 10030 !important;
}
.dropdown-menu {
  z-index: 10030 !important;
}
.ozel {
  margin-bottom: 0rem !important;
}
.kırmızı-center-label {
  color: red;
  margin: auto;
  text-align: center;
  vertical-align: sub;
}
</style>
