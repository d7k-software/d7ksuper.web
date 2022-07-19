<template>
  <div id="profile-page">
    <div class="vx-row"></div>
  </div>
</template>

<script>
export default {
  props: ["url", "comp"],
  components: {},
  data() {
    return {
      lokasyonlar: [],
      gorselLokasyonlar: [], //grid e bas
    };
  },
  methods: {
    async lokasyonHesapla() {
      var lokasyonlarGorselListe = [];
      var holler = await this.lokasyonListesiGetir("1");
      var siralar = await this.lokasyonListesiGetir("2");
      var katlar = await this.lokasyonListesiGetir("3");

      var aktifPosX = 1;
      var aktifPosY = 1;
      var aktifPosZ = 1;
      var holIndex = 1;
      holler.forEach((hol) => {
        var lokasyonGorsel = {
          id: "",
          posX: 1,
          posY: 1,
          posZ: 1,
          holKodu: hol.Code, //L1
          holAdi: hol.Name,
          holIndex: holIndex,
          siraKodu: "", //L2
          siraAdi: "",
          siraIndex: "",
          katKodu: "", //L3
          katAdi: "",
          katIndex: "",
          kutuRengi: "#66BB6A",
          durum: "", //DURUM
        };
        lokasyonGorsel.posZ = aktifPosZ;
        aktifPosZ = aktifPosZ + 5;
        var siraIndex = 1;
        aktifPosX = 1;
        siralar.forEach((sira) => {
          lokasyonGorsel.siraKodu = sira.Code;
          lokasyonGorsel.siraAdi = sira.Name;
          lokasyonGorsel.siraIndex = siraIndex;
          lokasyonGorsel.posX = aktifPosX;
          //15 arti veriyoruz çünkü her sıra 3 palet alacak.
          aktifPosX = aktifPosX + 15;

          var katIndex = 1;
          aktifPosY = 1;
          katlar.forEach((kat) => {
            lokasyonGorsel.katKodu = kat.Code;
            lokasyonGorsel.katAdi = kat.Name;
            lokasyonGorsel.katIndex = katIndex;
            lokasyonGorsel.id = hol.Code + "-" + sira.Code + "-" + kat.Code;
            lokasyonGorsel.posY = aktifPosY;
            aktifPosY = aktifPosY + 5;

            lokasyonlarGorselListe.push(
              JSON.parse(JSON.stringify(lokasyonGorsel))
            );
            katIndex++;
          });
          siraIndex++;
        });
        holIndex++;
      });
      this.gorselLokasyonlar = [];
      //Tüm bu hesapların sonunda tüm lokasyonları boş olarak elde etmiş oluyoruz gibi kısmen bu
      lokasyonlarGorselListe.forEach((lokasyonGorsel) => {
        var paletSayisi = this.lokasyonlar.filter(
          (s) =>
            s.l1 == lokasyonGorsel.holKodu &&
            s.l2 == lokasyonGorsel.siraKodu &&
            s.l3 == lokasyonGorsel.katKodu &&
            s.warhouseCode == "1"
        );

        var palet1 = JSON.parse(JSON.stringify(lokasyonGorsel));
        palet1.id =
          lokasyonGorsel.holKodu +
          "-" +
          lokasyonGorsel.siraKodu +
          "-" +
          lokasyonGorsel.katKodu +
          "-1";

        var palet2 = JSON.parse(JSON.stringify(lokasyonGorsel));
        palet2.posZ = palet2.posZ + 5;
        palet2.id =
          lokasyonGorsel.holKodu +
          "-" +
          lokasyonGorsel.siraKodu +
          "-" +
          lokasyonGorsel.katKodu +
          "-2";

        var palet3 = JSON.parse(JSON.stringify(lokasyonGorsel));
        palet3.posZ = palet3.posZ + 5;
        palet3.id =
          lokasyonGorsel.holKodu +
          "-" +
          lokasyonGorsel.siraKodu +
          "-" +
          lokasyonGorsel.katKodu +
          "-3";

        palet1.durum = "BOŞ";
        palet2.durum = "BOŞ";
        palet3.durum = "BOŞ";

        if (paletSayisi.length == 0) {
        } else if (paletSayisi.length == 1) {
          palet1.kutuRengi = "#D32F2F";
          palet1.durum = "DOLU";
        } else if (paletSayisi.length == 2) {
          palet1.kutuRengi = "#D32F2F";
          palet2.kutuRengi = "#D32F2F";
          palet2.durum = "DOLU";
        } else {
          palet1.kutuRengi = "#D32F2F";
          palet2.kutuRengi = "#D32F2F";
          palet3.kutuRengi = "#D32F2F";
          palet3.durum = "DOLU";
        }

        this.gorselLokasyonlar.push(palet1);
        this.gorselLokasyonlar.push(palet2);
        this.gorselLokasyonlar.push(palet3);
      });
    },
    async lokasyonListesiGetir(e) {
      try {
        this.$vs.loading();
        var response = await this.$http.post("v1/Dynamic/GetQueryReplaceData", {
          queryKey: "GetLocs" + e,
        });
        this.$vs.loading.close();
        return JSON.parse(response.data.data.dataJson);
      } catch (error) {
        this.$vs.loading.close();
        $vs.notify({
          title: "Hata",
          text: "Lütfen daha sonra tekrar deneyiniz.",
          color: "danger",
          position: "top-right",
        });
        return [];
      }
    },
    async lokasyonlariGetir() {
      try {
        this.$vs.loading();
        var lokasyonlarResponse = await this.$http.get(
          "ProductLocation/GetAllByWarehouse?warehouseCode=4"
        );
        this.lokasyonlar = lokasyonlarResponse.data;
        console.log(this.lokasyonlar);
        this.$vs.loading.close();
      } catch (error) {
        this.$vs.loading.close();
        $vs.notify({
          title: "Hata",
          text: "Lütfen daha sonra tekrar deneyiniz.",
          color: "danger",
          position: "top-right",
        });
      }
    },
  },
  async created() {
    await this.lokasyonlariGetir();
    await this.lokasyonHesapla();
  },
};
</script>
<style lang="scss" scoped>
.landscape {
  width: 100%;
  height: 500px;
}
</style>
