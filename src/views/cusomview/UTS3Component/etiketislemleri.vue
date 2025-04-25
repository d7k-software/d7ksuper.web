<template>
  <div class="w-full">
    <div class="vx-row mt-2">
      <div class="vx-col w-full">
        <div class="vx-row">
          <div
            v-for="(prod, index) in evrakList"
            :key="index"
            class="vx-col w-full lg:w-4/12"
          >
            <vs-button
              color="dark"
              class="w-full flex items-center justify-center text-center mb-4"
              style="height: 170px"
              size="large"
              @click="selectJob(prod)"
            >
              {{ limitText(prod.TARIH + " - " + prod.SAAT) }}
              <br />
              Evrak No: {{ limitText(prod.EVRAKNO) }}
              <br />
              Üretim: {{ limitText(prod.URTMIK) }}
              <br />
              {{ limitText(prod.MPSNO) }}
              <br />
              {{ limitText(prod.KOD) }}
              <br />
              {{ limitText(prod.SERINO) }}
            </vs-button>
          </div>
        </div>
      </div>
    </div>
    <div class="vx-row mt-4">
      <div class="vx-col w-full lg:w-2/12"></div>
      <div class="vx-col w-full lg:w-2/12">
        <vs-button
          :color="selectedButton === 'ETK' ? 'success' : 'dark'"
          class="w-full flex items-center justify-center text-center mb-4"
          style="height: 90px"
          size="large"
          @click="selectButton('ETK')"
          >ETİKET AL
        </vs-button>
      </div>
      <div class="vx-col w-full lg:w-1/12"></div>
      <div class="vx-col w-full lg:w-2/12">
        <vs-button
          :color="selectedButton === 'IPT' ? 'success' : 'dark'"
          class="w-full flex items-center justify-center text-center mb-4"
          style="height: 90px"
          size="large"
          @click="selectButton('IPT')"
          >ÜRETİM İPTAL
        </vs-button>
      </div>
      <div class="vx-col w-full lg:w-1/12"></div>
      <div class="vx-col w-full lg:w-2/12">
        <vs-button
          color="dark"
          class="w-full flex items-center justify-center text-center mb-4"
          style="height: 90px"
          size="large"
          @click="backpage()"
          >ÇIKIŞ
        </vs-button>
      </div>
      <div class="vx-col w-full lg:w-2/12"></div>
    </div>
  </div>
</template>

<script>
import moment from "moment";
import notify from "devextreme/ui/notify";

export default {
  props: {
    evrak: {
      type: Object,
      required: true,
    },
  },
  components: {
    notify,
    moment,
  },
  data() {
    return {
      user: null,
      evrakList: [],
      selectedButton: "ETK", // Başlangıçta "ETİKET AL" seçili
    };
  },

  created() {
    this.user = JSON.parse(localStorage.getItem("UserData"));
    this.getTable();
  },
  methods: {
    async manuelMacro() {
      this.$vs.dialog({
        type: "confirm",
        color: "success",
        title: `Manuel Etiket`,
        text: "Manuel Üretim Yapmak İstediğinize Eminmisiniz ?",
        acceptText: "Evet",
        cancelText: "Vazgeç",
        accept: async () => {
          this.$vs.loading();
          var jsonmodel = {
            TEZGAH: this.evrak && this.evrak.TEZGAH ? this.evrak.TEZGAH : "",
            VARDIYA: this.evrak && this.evrak.VARDIYA ? this.evrak.VARDIYA : "",
            SECILEN_MPS:
              this.selectedRow && this.selectedRow.MPS
                ? this.selectedRow.MPS
                : "",
            ERPUSER: this.user.erpUserName,
            MN_SEBEP: this.durSebep,
          };

          var jsonconvert = JSON.stringify(jsonmodel);
          var request = {
            FunctionName: "d7kRun",
            MacroName: "D7KSUP007",
            JsonParams: jsonconvert,
            MacroKey: "Uts3ManuelUretimYap",
          };
          await this.$http
            .post("Com/RunMacroWithAuth", request)
            .then(async (response0) => {
              var response = JSON.parse(response0.data.data);
              if (response.result == true) {
                this.$vs.loading.close();
                this.$vs.notify({
                  title: "Başarılı",
                  text: "Etiket Başarılı",
                  color: "success",
                  position: "top-center",
                });
                this.$emit("some-event"); // parent'ta tanımlı methodu tetikler
              } else {
                this.$vs.loading.close();
                this.$vs.dialog({
                  color: "danger",
                  title: "Hata..",
                  text: response.message,
                  acceptText: "Tamam",
                });
              }
            })
            .catch((response) => {
              this.$vs.loading.close();
              this.$vs.dialog({
                title: "Hata",
                text: response.message,
                color: "danger",
                acceptText: "Tamam",
              });
            });
        },
      });
    },
    async manuelEtiket() {
      this.$vs.loading();
      this.kriterler1 = {
        metin1: this.evrak && this.evrak.TEZGAH ? this.evrak.TEZGAH : "",
        queryKey: "Uts3ManEtkMpsSecilecekmi",
      };
      this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then(async (response) => {
          var satirlar = JSON.parse(response.data.data.dataJson);
          if (satirlar.length > 0) {
            var satir = satirlar[0];

            var sebepZorunlu = await this.sebepDurum(this.evrak.TEZGAH);
            var durum = sebepZorunlu[0].SEBEP_ZORUNLUMU;

            if (satir.MPS_SECILECEKMI == 0) {
              if (durum == 1) {
                if (this.durSebep == "") {
                  this.$vs.notify({
                    title: "Uyarı",
                    text: "Lütfen Etiket Alma Sebebinizi Giriniz..",
                    color: "warning",
                    position: "top-center",
                  });
                  this.$vs.loading.close();
                  return;
                } else {
                  //Macroya gönder
                  this.$vs.loading.close();
                  this.manuelMacro();
                }
              }
            } else if (satir.MPS_SECILECEKMI == 1) {
              if (this.selectedRow == null) {
                this.$vs.notify({
                  title: "Uyarı",
                  text: "Lütfen İş Emri Seçiniz..",
                  color: "warning",
                  position: "top-center",
                });
                this.$vs.loading.close();
                return;
              } else {
                if (durum == 1) {
                  if (this.durSebep == "") {
                    this.$vs.notify({
                      title: "Uyarı",
                      text: "Lütfen Etiket Alma Sebebinizi Giriniz..",
                      color: "warning",
                      position: "top-center",
                    });
                    this.$vs.loading.close();
                    return;
                  } else {
                    this.$vs.loading.close();
                    this.manuelMacro();
                  }
                }
              }
            }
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
    async sebepDurum(tezgah) {
      this.kriterler1 = {
        metin1: tezgah,
        queryKey: "Uts3EtiketIslemleriList",
      };
      var response = await this.$http.post(
        "v1/Dynamic/GetQueryReplaceData",
        this.kriterler1
      );
      var sorguSonucu = JSON.parse(response.data.data.dataJson);

      return sorguSonucu;
    },
    selectButton(button) {
      this.selectedButton = button;
    },
    limitText(text, limit = 40) {
      if (!text) return ""; // gelen boşsa direkt boş döndür
      text = text.toString(); // güvenli olsun diye string'e çevir
      return text.length > limit ? text.slice(0, limit) + "..." : text;
    },
    async backpage() {
      this.$emit("some-event");
    },
    async selectJob(job) {
      if (this.selectedButton == "ETK") {
        this.$vs.dialog({
          type: "confirm",
          color: "success",
          title: `Etiket Al`,
          text: "Seçilen Üretimin Etiketini Almak İstediğinize Eminmisiniz ?",
          acceptText: "Evet",
          cancelText: "Vazgeç",
          accept: async () => {
            this.$vs.loading();
            var jsonmodel = {
              TEZGAH: this.evrak && this.evrak.TEZGAH ? this.evrak.TEZGAH : "",
              EVRAKNO: job.EVRAKNO,
              ISLEM: "ETK",
            };

            var jsonconvert = JSON.stringify(jsonmodel);
            var request = {
              FunctionName: "d7kRun",
              MacroName: "D7KSUP007",
              JsonParams: jsonconvert,
              MacroKey: "Uts3EtiketIslemleri",
            };
            await this.$http
              .post("Com/RunMacroWithAuth", request)
              .then(async (response0) => {
                var response = JSON.parse(response0.data.data);
                if (response.result == true) {
                  this.$vs.loading.close();
                  this.$emit("some-event"); // parent'ta tanımlı methodu tetikler
                  this.$vs.notify({
                    title: "Başarılı",
                    text: "Etiket Alma Başarılı",
                    color: "success",
                    position: "top-center",
                  });
                } else {
                  this.$vs.loading.close();
                  this.$vs.dialog({
                    color: "danger",
                    title: "Hata..",
                    text: response.message,
                    acceptText: "Tamam",
                  });
                }
              })
              .catch((response) => {
                this.$vs.loading.close();
                this.$vs.dialog({
                  title: "Hata",
                  text: response.message,
                  color: "danger",
                  acceptText: "Tamam",
                });
              });
          },
        });
      } else if (this.selectedButton == "IPT") {
        this.$vs.dialog({
          type: "confirm",
          color: "danger",
          title: `Üretim İptal`,
          text: "Seçilen Üretimi İptal Etmek İstediğinize Eminmisiniz ?",
          acceptText: "Evet",
          cancelText: "Vazgeç",
          accept: async () => {
            this.$vs.loading();
            var jsonmodel = {
              TEZGAH: this.evrak && this.evrak.TEZGAH ? this.evrak.TEZGAH : "",
              EVRAKNO: job.EVRAKNO,
              ISLEM: "IPT",
            };

            var jsonconvert = JSON.stringify(jsonmodel);
            var request = {
              FunctionName: "d7kRun",
              MacroName: "D7KSUP007",
              JsonParams: jsonconvert,
              MacroKey: "Uts3EtiketIslemleri",
            };
            await this.$http
              .post("Com/RunMacroWithAuth", request)
              .then(async (response0) => {
                var response = JSON.parse(response0.data.data);
                if (response.result == true) {
                  this.$vs.loading.close();
                  this.$emit("some-event"); // parent'ta tanımlı methodu tetikler
                  this.$vs.notify({
                    title: "Başarılı",
                    text: "İptal Başarılı",
                    color: "success",
                    position: "top-center",
                  });
                } else {
                  this.$vs.loading.close();
                  this.$vs.dialog({
                    color: "danger",
                    title: "Hata..",
                    text: response.message,
                    acceptText: "Tamam",
                  });
                }
              })
              .catch((response) => {
                this.$vs.loading.close();
                this.$vs.dialog({
                  title: "Hata",
                  text: response.message,
                  color: "danger",
                  acceptText: "Tamam",
                });
              });
          },
        });
      }
    },
    async getTable() {
      this.$vs.loading();
      this.kriterler1 = {
        metin1: this.evrak && this.evrak.TEZGAH ? this.evrak.TEZGAH : "",
        queryKey: "Uts3EtiketIslemleriList",
      };
      this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then((response) => {
          this.$vs.loading.close();
          var satirlar = JSON.parse(response.data.data.dataJson);
          this.evrakList = satirlar;
          console.log(satirlar);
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

<style>
#gridContainer .dx-selection.dx-row > td {
  background-color: #11ec73 !important;
}
</style>
