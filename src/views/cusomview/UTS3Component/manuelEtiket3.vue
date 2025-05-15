<template>
  <div class="w-full">
    <div class="vx-row mt-2">
      <div class="vx-col w-full lg:w-4/12">
        <div class="vx-row mt-2">
          <div class="vx-col w-full">
            <label for="">Üretim Fişi Kesilecek Kod</label>
            <vs-input
              placeholder=""
              v-model="urtKod"
              class="w-full"
              size="large"
              @keyup.enter="kodCikis()"
            />
          </div>
        </div>
        <div class="vx-row mt-5" style="height: 50px">
          <div class="vx-col w-full">
            <h4>{{ urtAd }}</h4>
          </div>
        </div>
        <div class="vx-row mt-5">
          <div class="vx-col w-full">
            <label for="">Miktar</label>
          </div>
        </div>
        <div class="vx-row mt-4">
          <div class="vx-col w-full lg:w-4/12">
            <vs-button
              color="danger"
              class="w-full"
              style="height: 55px !important"
              icon-pack="feather"
              icon="icon-chevron-down"
              @click="countEks()"
            >
            </vs-button>
          </div>
          <div class="vx-col w-full lg:w-4/12">
            <vs-input
              type="number"
              v-model="urtMiktar"
              class="w-full"
              size="large"
              min="1"
            />
          </div>
          <div class="vx-col w-full lg:w-4/12">
            <vs-button
              color="success"
              class="w-full"
              style="height: 55px !important"
              icon-pack="feather"
              icon="icon-chevron-up"
              @click="countArt()"
            >
            </vs-button>
          </div>
        </div>
      </div>
      <div class="vx-col w-full lg:w-1/12"></div>
      <div class="vx-col w-full lg:w-3/12 mt-5">
        <vs-button
          color="success"
          @click="uretimFisiKes()"
          size="large"
          class="w-full mt-4"
        >
          Üretim Fişi Kes
        </vs-button>
      </div>
    </div>
    <div class="vx-row mt-2">
      <div class="vx-col w-full"></div>
    </div>
  </div>
</template>

<script>
import moment from "moment";

export default {
  props: {
    evrak: {
      type: Object,
      required: true,
    },
    mps1: {
      type: Object,
      required: true,
    },
    mps2: {
      type: Object,
      required: true,
    },
  },
  components: {
    moment,
  },
  data() {
    return {
      urtKod: "",
      urtAd: "",
      urtMiktar: 1,
      user: null,
    };
  },

  created() {
    this.user = JSON.parse(localStorage.getItem("UserData"));
  },
  methods: {
    async kodCikis() {
      if (this.urtKod == "" || this.urtKod == null) {
        this.$vs.notify({
          title: "Uyarı",
          text: "Kod Boş Olamaz...!",
          color: "danger",
          position: "top-center",
        });
        return;
      }
      this.$vs.loading();
      this.kriterler1 = {
        metin1: this.urtKod,
        queryKey: "Uts3FemKodKontrol",
      };
      this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then((response) => {
          this.$vs.loading.close();
          var satirlar = JSON.parse(response.data.data.dataJson);
          if (satirlar.length > 0) {
            this.urtAd = satirlar[0].AD;
            this.$vs.notify({
              title: "Başarılı",
              text: "Kod Bulundu.",
              color: "success",
              position: "top-center",
            });
          } else {
            this.urtKod = "";
            this.urtAd = "";
            this.$vs.notify({
              title: "Uyarı",
              text: "Kod Bulunamadı...",
              color: "warning",
              position: "top-center",
            });
            return;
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
    async uretimFisiKes() {
      if (this.urtKod == "" || this.urtKod == null) {
        this.$vs.notify({
          title: "Uyarı",
          text: "Kod Boş Olamaz...!",
          color: "danger",
          position: "top-center",
        });
        return;
      }
      if (this.urtMiktar == 0 || this.urtKod == null) {
        this.$vs.notify({
          title: "Uyarı",
          text: "Miktar Boş Olamaz...!",
          color: "danger",
          position: "top-center",
        });
        return;
      }
      this.$vs.dialog({
        type: "confirm",
        color: "success",
        title: `Etiket`,
        text: "Üretim Yapmak İstediğinize Eminmisiniz ?",
        acceptText: "Evet",
        cancelText: "Vazgeç",
        accept: async () => {
          this.$vs.loading();
          var jsonmodel = {
            TEZGAH: this.evrak && this.evrak.TEZGAH ? this.evrak.TEZGAH : "",
            KOD: this.urtKod,
            MIKTAR: this.urtMiktar,
          };

          var jsonconvert = JSON.stringify(jsonmodel);
          var request = {
            FunctionName: "d7kRun",
            MacroName: "D7KSUP007",
            JsonParams: jsonconvert,
            MacroKey: "Uts3FemManuelUrt",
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
    countArt() {
      this.urtMiktar = this.urtMiktar + 1;
    },
    countEks() {
      if (this.urtMiktar != 1) {
        this.urtMiktar = this.urtMiktar - 1;
      }
    },
  },
};
</script>
