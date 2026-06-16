<template>
  <div>
    <div class="vx-row">
      <div class="vx-col w-full lg:w-3/12">
        <small for="">{{ barkodLabel }}</small>
        <vx-input-group
          class="mb-base"
          prependClasses="border border-solid border-grey border-r-0"
        >
          <template slot="prepend">
            <div class="prepend-text" @click="listele()">
              <a class="flex items-center text-sm">
                <feather-icon icon="SearchIcon" svgClasses="w-5 h-5" />
              </a>
            </div>
          </template>
          <vs-input
            placeholder="Barkod"
            v-model="barcodeCode"
            icon-no-border
            class="w-full"
            :disabled="adim > 2"
            @keyup.enter="listele()"
          />
        </vx-input-group>
      </div>
      <div class="vx-col w-full lg:w-3/12">
        <small for="">Palet Kod</small>
        <vs-input
          placeholder="Palet Kod"
          v-model="paletKod"
          icon-no-border
          class="w-full mb-base"
          disabled
        />
      </div>
      <div class="vx-col w-full lg:w-3/12" v-if="adim >= 2">
        <small for="">Kasa Etiketi</small>
        <vs-input
          placeholder="Kasa Etiketi"
          v-model="kasaEtiketKod"
          icon-no-border
          class="w-full mb-base"
          disabled
        />
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: "PlakaPaletYukleme",
  data() {
    return {
      barcodeCode: "",
      paletKod: "",
      kasaEtiketKod: "",
      paletSatir: null,
      kasaSatir: null,
      adim: 1,
    };
  },
  computed: {
    barkodLabel() {
      return this.adim === 1
        ? "Palet Sabit Barkodunu Okutunuz"
        : "Kasa Etiketi Okutunuz";
    },
  },
  methods: {
    listele() {
      if (!this.barcodeCode || !this.barcodeCode.trim()) {
        return;
      }
      if (this.adim === 1) {
        this.paletBarkodKontrol();
      } else if (this.adim === 2) {
        this.kasaEtiketKontrol();
      }
    },
    paletBarkodKontrol() {
      const okutulanBarkod = this.barcodeCode.trim();
      this.kriterler1 = {
        metin1: okutulanBarkod,
        queryKey: "PlakaPaletBarkodKontrol",
      };
      this.$vs.loading();
      this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then((response) => {
          this.$vs.loading.close();
          const satirlar = JSON.parse(response.data.data.dataJson);
          this.paletBarkodSonucIsle(satirlar, okutulanBarkod);
        })
        .catch((error) => {
          this.$vs.loading.close();
          this.hataGoster(error.response ? error.response.data : error.message);
        });
    },
    kasaEtiketKontrol() {
      const okutulanSeriNo = this.barcodeCode.trim();
      this.kriterler2 = {
        metin1: okutulanSeriNo,
        queryKey: "PlakaKasaEtiketKontrol",
      };
      this.$vs.loading();
      this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler2)
        .then((response) => {
          this.$vs.loading.close();
          const satirlar = JSON.parse(response.data.data.dataJson);
          this.kasaEtiketSonucIsle(satirlar, okutulanSeriNo);
        })
        .catch((error) => {
          this.$vs.loading.close();
          this.hataGoster(error.response ? error.response.data : error.message);
          this.baslangicaGec();
        });
    },
    paletBarkodSonucIsle(satirlar, okutulanBarkod) {
      this.barcodeCode = "";
      if (satirlar.length === 0) {
        this.hataGoster("Barkod Bulunamadı");
        return;
      }
      const satir = satirlar[0];
      if (satir.SONUC == 0) {
        this.hataGoster(satir.ACIKLAMA);
        return;
      }
      if (satir.SONUC == 1) {
        this.paletKod = okutulanBarkod;
        this.paletSatir = satir;
        this.stokKontrolVeDevam(satir);
      }
    },
    kasaEtiketSonucIsle(satirlar, okutulanSeriNo) {
      this.barcodeCode = "";
      if (satirlar.length === 0) {
        this.hataGoster("Kasa Etiketi Bulunamadı");
        this.baslangicaGec();
        return;
      }
      const satir = satirlar[0];
      if (satir.SONUC == 0) {
        this.hataGoster(satir.ACIKLAMA);
        this.baslangicaGec();
        return;
      }
      if (satir.SONUC == 1) {
        this.kasaEtiketKod = okutulanSeriNo;
        this.kasaSatir = satir;
        this.plakaPaletKaydet(satir);
      }
    },
    stokKontrolVeDevam(satir) {
      if (satir.STOK > 0) {
        this.hurdaOnayDialog(satir);
      } else {
        this.sonrakiAdimaGec();
      }
    },
    hurdaOnayDialog(satir) {
      this.$vs.dialog({
        type: "confirm",
        color: "warning",
        title: "Hurda Onayı",
        text:
          "Palete bağlı " +
          satir.KOD +
          " Kod ve " +
          satir.SERINO +
          " serinolu " +
          satir.STOK +
          " adet stok mevcut. Mevcut stok hurdaya atılsın mı?",
        acceptText: "Evet",
        cancelText: "Hayır",
        accept: async () => {
          await this.plakaYuklemeHurdayaAt(satir);
        },
        cancel: () => {
          this.baslangicaGec();
        },
      });
    },
    async plakaYuklemeHurdayaAt(satir) {
      this.$vs.loading();
      const jsonmodel = {
        KOD: satir.KOD,
        PALETKOD: this.paletKod,
        SERINO: satir.SERINO,
      };
      const request = {
        FunctionName: "d7kRun",
        MacroName: "D7KSUP007",
        JsonParams: JSON.stringify(jsonmodel),
        MacroKey: "PlakaYuklemeHurdayaAt",
      };
      try {
        const response0 = await this.$http.post(
          "Com/RunMacroWithAuth",
          request
        );
        this.$vs.loading.close();
        const response = JSON.parse(response0.data.data);
        if (response.result == true) {
          this.sonrakiAdimaGec();
        } else {
          this.hataGoster(
            "İşlem Hatalı Lütfen Tekrar Deneyiniz !!" + response.message
          );
        }
      } catch (error) {
        this.$vs.loading.close();
        this.hataGoster(
          "İşlem Hatalı Lütfen Tekrar Deneyiniz !" +
            (error.response ? error.response.data : error.message)
        );
      }
    },
    plakaPaletKaydet(kasaSatir) {
      this.kriterler3 = {
        metin1: this.paletKod,
        metin2: (kasaSatir.KOD || "").trim(),
        metin3: kasaSatir.SERINO,
        metin4: kasaSatir.SF_MIKTAR.toString(),
        queryKey: "PlakaPaletYukleme",
      };
      this.$vs.loading();
      this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler3)
        .then((response) => {
          this.$vs.loading.close();
          const satirlar = JSON.parse(response.data.data.dataJson);
          this.$vs.notify({
            title: "Başarılı",
            text: "Kayıt işlemi başarılı..",
            color: "success",
            position: "top-center",
          });
          this.baslangicaGec();
        })
        .catch((error) => {
          this.$vs.loading.close();
          this.hataGoster(error.response ? error.response.data : error.message);
          this.baslangicaGec();
        });
    },

    sonrakiAdimaGec() {
      this.adim = 2;
      this.$vs.notify({
        title: "Başarılı",
        text: "İşlem başarılı, kasa etiketi okutunuz",
        color: "success",
        position: "top-center",
      });
    },
    baslangicaGec() {
      this.barcodeCode = "";
      this.paletKod = "";
      this.kasaEtiketKod = "";
      this.paletSatir = null;
      this.kasaSatir = null;
      this.adim = 1;
    },
    hataGoster(mesaj) {
      this.$vs.notify({
        title: "Hata",
        text: mesaj,
        color: "danger",
        position: "top-center",
        time: 6000,
      });
    },
  },
};
</script>
