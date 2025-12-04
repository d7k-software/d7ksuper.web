<template>
  <div class="enjeksiyon-hammadde-container">
    <div class="vx-row mb-4">
      <div class="vx-col w-full md:w-2/12">
        <span>Hammadde 1</span>
      </div>
      <div class="vx-col w-full md:w-6/12">
        <vs-select
          v-model="hammadde1"
          class="w-full"
          placeholder="Seçiniz"
          autocomplete
        >
          <vs-select-item
            v-for="(hm, idx) in hmList"
            :key="idx"
            :value="hm"
            :text="`${hm.KOD} - ${hm.AD}`"
          />
        </vs-select>
      </div>
      <div class="vx-col w-full md:w-2/12">
        <vs-input
          v-model.number="hammadde1Oran"
          type="number"
          placeholder="Oran"
        />
      </div>
      <div class="vx-col w-full md:w-2/12">
        <vs-button
          class="w-full"
          color="warning"
          type="border"
          @click="clearHammadde1"
        >
          Temizle
        </vs-button>
      </div>
    </div>

    <div class="vx-row">
      <div class="vx-col w-full md:w-2/12">
        <span>Hammadde 2</span>
      </div>
      <div class="vx-col w-full md:w-6/12">
        <vs-select
        autocomplete
          v-model="hammadde2"
          class="w-full"
          placeholder="Seçiniz"
        >
          <vs-select-item
            v-for="(hm, idx) in hmList"
            :key="`hm2-${idx}`"
            :value="hm"
            :text="`${hm.KOD} - ${hm.AD}`"
          />
        </vs-select>
      </div>
      <div class="vx-col w-full md:w-2/12">
        <vs-input
          v-model.number="hammadde2Oran"
          type="number"
          placeholder="Oran"
        />
      </div>
      <div class="vx-col w-full md:w-2/12">
        <vs-button
          class="w-full"
          color="warning"
          type="border"
          @click="clearHammadde2"
        >
          Temizle
        </vs-button>
      </div>
    </div>

    <div class="vx-row mt-4">
      <div class="vx-col w-full md:w-6/12"></div>
      <div class="vx-col w-full md:w-4/12">
        <vs-button
          class="w-full"
          color="warning"
          type="filled" 
          @click="urunAgaciHammaddeGetir"
        >
          Ürün Ağacından Hammadde Getir
        </vs-button>
      </div>
      <div class="vx-col w-full md:w-2/12">
        <vs-button
          class="w-full"
          color="success"
          type="filled"
          :disabled="!canSave"
          @click="kaydetConfirm"
        >
          Kaydet
        </vs-button>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: "EnjeksiyonHammaddeDuzelt",
  props: {
    evrak: {
      type: Object,
      required: true,
    },
    mps: {
      type: Object,
      required: false,
    },
  },
  data() {
    return {
      mpsHammaddeList: [],
      hmList: [],
      hammadde1: null,
      hammadde2: null,
      hammadde1Oran: null,
      hammadde2Oran: null,
    };
  },
  async created() {
     
    // Uts3EnjMpsHammaddeGetir -> metin1: mps.MPSNO
    if (this.mps && this.mps.MPSNO) {
      try {
        const kriterler1 = {
          metin1: this.mps.MPSNO,
          queryKey: "Uts3EnjMpsHammaddeGetir",
        };
        const response = await this.$http.post(
          "v1/Dynamic/GetQueryReplaceData",
          kriterler1
        );
        if (response && response.status === 200) {
          const satirlar = JSON.parse(response.data.data.dataJson);
          this.mpsHammaddeList = satirlar;
        
          this.applyMpsHammaddeDefaults();
        }
      } catch (error) {
        console.error("Uts3EnjMpsHammaddeGetir hata:", error);
      }
    }

    // Uts3GetHmList -> metin1: evrak.TEZGAH
    if (this.evrak && this.evrak.TEZGAH) {
      try {
        const kriterler2 = {
          metin1: this.evrak.TEZGAH,
          queryKey: "Uts3GetHmList",
        };
        const response2 = await this.$http.post(
          "v1/Dynamic/GetQueryReplaceData",
          kriterler2
        );
        if (response2 && response2.status === 200) {
          const satirlar2 = JSON.parse(response2.data.data.dataJson);
          this.hmList = satirlar2; 
          this.applyMpsHammaddeDefaults();
        }
      } catch (error) {
        console.error("Uts3GetHmList hata:", error);
      }
    }
  },
  methods: {
    applyMpsHammaddeDefaults() {
      // Her iki liste de dolu olmadan çalıştırma 
      if (
        !this.mpsHammaddeList ||
        this.mpsHammaddeList.length === 0 ||
        !this.hmList ||
        this.hmList.length === 0
      ) {
        return;
      }

      const findHammaddeInList = (kod) => {
        const targetKod = (kod || "").trim();
        if (!targetKod) return null;
        return this.hmList.find(
          (hm) => (hm.KOD || "").trim() === targetKod
        );
      };

      // 1 satır dönerse: Hammadde 1 + oran
      const first = this.mpsHammaddeList[0];
      if (first) {
        const hm1 = findHammaddeInList(first.KOD);
        this.hammadde1 = hm1 || null;
        this.hammadde1Oran =
          first.ORAN !== undefined && first.ORAN !== null ? first.ORAN : null;
      }

      // 2 satır dönerse: Hammadde 1 ve 2 + oranları
      const second = this.mpsHammaddeList[1];
      if (second) {
        const hm2 = findHammaddeInList(second.KOD);
        this.hammadde2 = hm2 || null;
        this.hammadde2Oran =
          second.ORAN !== undefined && second.ORAN !== null ? second.ORAN : null;
      } else {
        // İkinci satır yoksa 2. hammaddeyi temizle
        this.hammadde2 = null;
        this.hammadde2Oran = null;
      }
    },
    clearHammadde1() {
      this.hammadde1 = null;
      this.hammadde1Oran = null;
    },
    clearHammadde2() {
      this.hammadde2 = null;
      this.hammadde2Oran = null;
    },
    kaydetConfirm() {
      if (!this.canSave) return;

      this.$vs.dialog({
        type: "confirm",
        color: "success",
        title: "Onay",
        text: "Enjeksiyon hammadde düzeltme işlemini yapmak istediğinize emin misiniz?",
        acceptText: "Evet",
        cancelText: "Vazgeç",
        accept: () => {
          this.kaydet();
        },
      });
    },
    async kaydet() {
      // Validasyon
      const errors = [];

      const oran1 = this.hammadde1Oran || 0;
      const oran2 = this.hammadde2Oran || 0;
      const toplam = oran1 + oran2;

      if (!this.hammadde1 && !this.hammadde2) {
        errors.push("En az bir hammadde seçmelisiniz.");
      }

      if (this.hammadde1 && (this.hammadde1Oran == null || this.hammadde1Oran === "")) {
        errors.push("Hammadde 1 için oran girilmelidir.");
      }

      if (!this.hammadde1 && (this.hammadde1Oran != null && this.hammadde1Oran !== "")) {
        errors.push("Hammadde 1 oranı girilmiş, lütfen kod seçiniz veya oranı temizleyin.");
      }

      if (this.hammadde2 && (this.hammadde2Oran == null || this.hammadde2Oran === "")) {
        errors.push("Hammadde 2 için oran girilmelidir.");
      }

      if (!this.hammadde2 && (this.hammadde2Oran != null && this.hammadde2Oran !== "")) {
        errors.push("Hammadde 2 oranı girilmiş, lütfen kod seçiniz veya oranı temizleyin.");
      }

      if (toplam !== 100) {
        errors.push("Oranların toplamı 100 olmalıdır.");
      }

      if (errors.length > 0) {
        this.$vs.dialog({
          title: "Uyarı",
          text: errors.join("\\n"),
          color: "warning",
          acceptText: "Tamam",
        });
        return;
      }

      const kod1 = this.hammadde1 ? (this.hammadde1.KOD || "").trim() : "";
      const kod2 = this.hammadde2 ? (this.hammadde2.KOD || "").trim() : "";

      const jsonmodel = {
        MPSNO: this.mps && this.mps.MPSNO ? this.mps.MPSNO : "",
        KOD1: kod1,
        ORAN1: oran1,
        KOD2: kod2,
        ORAN2: oran2,
      };

      const jsonconvert = JSON.stringify(jsonmodel);
      const request = {
        FunctionName: "d7kRun",
        MacroName: "D7KSUP007",
        JsonParams: jsonconvert,
        MacroKey: "Uts3EnjHammaddeDuzelt",
      };

      try {
        this.$vs.loading();
        await this.$http
          .post("Com/RunMacroWithAuth", request)
          .then((response0) => {
            const response = JSON.parse(response0.data.data);

            if (response.result == true) {
              this.$vs.loading.close();

              // sonuc alanı varsa 0/1 kontrol et
              if (response.data && typeof response.data.sonuc !== "undefined") {
                if (response.data.sonuc == 0) {
                  this.$vs.dialog({
                    color: "danger",
                    title: "Hata..",
                    text: response.message || "İşlem sırasında hata oluştu.",
                    acceptText: "Tamam",
                  });
                  return;
                }
              }

              this.$vs.notify({
                color: "success",
                title: "Başarılı..",
                text: "İşlem başarılı oldu.",
                position: "top-center",
              });
            } else {
              this.$vs.loading.close();
              this.$vs.dialog({
                color: "danger",
                title: "Hata..",
                text: response.message || "İşlem sırasında hata oluştu.",
                acceptText: "Tamam",
              });
            }
          })
          .catch((error) => {
            this.$vs.loading.close();
            this.$vs.dialog({
              title: "Hata",
              text:
                (error.response &&
                  error.response.data &&
                  error.response.data.message) ||
                error.message ||
                "Makro çağrısı sırasında hata oluştu.",
              color: "danger",
              acceptText: "Tamam",
            });
          });
      } catch (e) {
        this.$vs.loading.close();
        this.$vs.dialog({
          title: "Hata",
          text: e.message || "Makro çağrısı sırasında hata oluştu.",
          color: "danger",
          acceptText: "Tamam",
        });
      }
    },
    async urunAgaciHammaddeGetir() {
      // Uts3EnjBomHammaddeGetir -> metin1: mps.KOD
      if (!this.mps || !this.mps.KOD) {
        this.$vs.dialog({
          title: "Uyarı",
          text: "Ürün ağacından hammadde getirmek için MPS kaydı bulunamadı.",
          color: "warning",
          acceptText: "Tamam",
        });
        return;
      }

      // Hammadde listesi (hmList) henüz yüklenmediyse uyar
      if (!this.hmList || this.hmList.length === 0) {
        this.$vs.dialog({
          title: "Uyarı",
          text: "Hammadde listesi yüklenemedi. Lütfen sayfayı yenileyin veya tekrar deneyin.",
          color: "warning",
          acceptText: "Tamam",
        });
        return;
      }

      const kriterler = {
        metin1: this.mps.KOD,
        queryKey: "Uts3EnjBomHammaddeGetir",
      };

      try {
        this.$vs.loading();

        const response = await this.$http.post(
          "v1/Dynamic/GetQueryReplaceData",
          kriterler
        );

        if (!response || response.status !== 200) {
          throw new Error("Sunucudan geçerli bir cevap alınamadı.");
        }

        const satirlar = JSON.parse(
          (response.data &&
            response.data.data &&
            response.data.data.dataJson) ||
            "[]"
        );

        // Boş dönerse: Hammadde 1 ve 2 + oranlarını temizle
        if (!satirlar || satirlar.length === 0) {
          this.clearHammadde1();
          this.clearHammadde2();

          this.$vs.loading.close();
          this.$vs.notify({
            color: "warning",
            title: "Bilgi..",
            text: "Ürün ağacında hammadde bulunamadı.",
            position: "top-center",
          });
          return;
        }

        const findHammaddeInList = (kod) => {
          const targetKod = (kod || "").trim();
          if (!targetKod) return null;
          return this.hmList.find(
            (hm) => (hm.KOD || "").trim() === targetKod
          );
        };

        // 1. satır: sadece Hammadde 1
        const first = satirlar[0];
        if (first) {
          const hm1 = findHammaddeInList(first.KOD);
          this.hammadde1 = hm1 || null;
          this.hammadde1Oran =
            first.ORAN !== undefined && first.ORAN !== null
              ? first.ORAN
              : null;
        } else {
          this.clearHammadde1();
        }

        // 2. satır varsa: Hammadde 2, yoksa temizle
        const second = satirlar[1];
        if (second) {
          const hm2 = findHammaddeInList(second.KOD);
          this.hammadde2 = hm2 || null;
          this.hammadde2Oran =
            second.ORAN !== undefined && second.ORAN !== null
              ? second.ORAN
              : null;
        } else {
          this.clearHammadde2();
        }

        this.$vs.loading.close();
        this.$vs.notify({
          color: "success",
          title: "Başarılı..",
          text: "Ürün ağacından hammadde bilgileri getirildi.",
          position: "top-center",
        });

        // 2 satırdan fazlası gelirse sadece ilk iki satır kullanılıyor,
        // diğer satırlar şu an için önemsenmiyor (istem gereği).
      } catch (error) {
        console.error("Uts3EnjBomHammaddeGetir hata:", error);
        this.$vs.loading.close();
        this.$vs.dialog({
          title: "Hata",
          text:
            (error.response &&
              error.response.data &&
              error.response.data.message) ||
            error.message ||
            "Ürün ağacından hammadde getirilirken hata oluştu.",
          color: "danger",
          acceptText: "Tamam",
        });
      }
    },
  },
  computed: {
    canSave() {
      const hasHm1 = !!this.hammadde1;
      const hasHm2 = !!this.hammadde2;
      const oran1 = this.hammadde1Oran || 0;
      const oran2 = this.hammadde2Oran || 0;

      // En az bir hammadde seçilmiş olmalı
      if (!hasHm1 && !hasHm2) return false;

      // Kod seçilmişse oran zorunlu
      if (hasHm1 && (this.hammadde1Oran == null || this.hammadde1Oran === "")) return false;
      if (hasHm2 && (this.hammadde2Oran == null || this.hammadde2Oran === "")) return false;

      // Oran girilmişse kod seçili olmalı
      if (!hasHm1 && (this.hammadde1Oran != null && this.hammadde1Oran !== "")) return false;
      if (!hasHm2 && (this.hammadde2Oran != null && this.hammadde2Oran !== "")) return false;

      // Toplam 100 olmalı
      if (oran1 + oran2 !== 100) return false;

      return true;
    },
  },
};
</script>

<style scoped>
.enjeksiyon-hammadde-container {
  padding: 20px;
}
</style>

