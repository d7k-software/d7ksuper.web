<template>
  <div id="profile-page">
    <div class="vx-row">
      <div class="vx-col w-full">
        <DxDataGrid
          key-expr="EVRAKNO"
          :columns="malzemeFisleriDetaylariKolonlari"
          width="100%"
          :word-wrap-enabled="true"
          :show-borders="true"
          :show-row-lines="true"
          :remote-operations="false"
          column-resizing-mode="widget"
          :row-alternation-enabled="true"
          :allow-column-reordering="true"
          @exporting="onExporting"
          :allow-column-resizing="false"
          :data-source="malzemeFisleriDetaylari"
        >
          <template #lotTemplate="{ data }">
            <ul>
              <li
                v-for="(item, index) in data.data.lotNumaralariListesi"
                :key="index"
              >
                <!-- <div class="row" v-html="data.data.LotNumarasiStr"></div> -->
                {{ item.metin }}
              </li>
            </ul>
          </template>
          <DxExport :enabled="true" :allow-export-selected-data="true" />
          <DxPager
            :show-page-size-selector="true"
            :allowed-page-sizes="pageSizes"
            :show-info="true"
          />
        </DxDataGrid>
      </div>
    </div>
  </div>
</template>
<script>
import { DxDataGrid, DxPager, DxExport } from "devextreme-vue/data-grid";
import { Workbook } from "exceljs";
import { exportDataGrid } from "devextreme/excel_exporter";
import saveAs from "file-saver";
var emitter = require("tiny-emitter/instance");
export default {
  components: {
    DxDataGrid,
    DxPager,
    DxExport,
  },
  data() {
    return {
      pageSizes: [50, 100, 200, 500],
      malzemeFisleriDetaylari: [],
      stokKodlariLotNumaralari: [0],
      malzemeFisleriDetaylariKolonlari: [
        {
          dataField: "EVRAKNO",
          caption: "Evrak No",
          width: "120",
        },
        {
          dataField: "ACIKLAMA",
          caption: "Açıklama",
          width: "300",
        },
        {
          dataField: "KOD",
          caption: "Kod",
          width: "200",
        },
        {
          dataField: "AD",
          caption: "Ad",
          width: "300",
        },
        {
          dataField: "ORJMIKTAR",
          caption: "Talep Edilen Miktar",
          format: "#,##0.###",
          width: "200",
        },
        {
          dataField: "LotNumarasiStr",
          caption: "Lot Bilgisi",
          cellTemplate: "lotTemplate",
        },
      ],
    };
  },

  methods: {
    async stokKodlariLotlariniGetir(malzemeFisleriDetaylariLocal) {
      try {
        this.$vs.loading();

        var stokKodlariStr = "";
        malzemeFisleriDetaylariLocal.forEach((s) => {
          stokKodlariStr += "'" + s.KOD + "',";
        });
        stokKodlariStr = stokKodlariStr.slice(0, -1);

        this.stokKodlariLotNumaralari = await this.dataGetir(
          "MalzemeTalepFisleriLotNumberStokGetir",
          stokKodlariStr
        );

        var depodakiLokasyonlar = await this.lokasyonGetir();

        malzemeFisleriDetaylariLocal.forEach((ihtiyacBilgisi) => {
          ihtiyacBilgisi.LotNumaralari = [];

          var lotBilgileri = this.stokKodlariLotNumaralari.filter(
            (s) => s.StokKodu == ihtiyacBilgisi.KOD && s.LotMiktar > 0
          );

          var talepEdilenMiktar = ihtiyacBilgisi.MIKTAR;

          lotBilgileri.forEach((lotBilgisi) => {
            var lotVarMi = depodakiLokasyonlar.filter(
              (s) => s.lotNo == lotBilgisi.LotNumber
            );

            if (lotVarMi.length > 0) {
              if (talepEdilenMiktar > 0) {
                if (lotBilgisi.LotMiktar == talepEdilenMiktar) {
                  ihtiyacBilgisi.LotNumaralari.push(
                    JSON.parse(JSON.stringify(lotBilgisi))
                  );
                  lotBilgisi.LotMiktar = 0;
                  talepEdilenMiktar = 0;
                } else if (lotBilgisi.LotMiktar > talepEdilenMiktar) {
                  lotBilgisi.LotMiktar -= talepEdilenMiktar;
                  var yeniLotBilgisi = JSON.parse(JSON.stringify(lotBilgisi));
                  yeniLotBilgisi.LotMiktar = talepEdilenMiktar;
                  ihtiyacBilgisi.LotNumaralari.push(yeniLotBilgisi);
                  talepEdilenMiktar = 0;
                } else {
                  ihtiyacBilgisi.LotNumaralari.push(
                    JSON.parse(JSON.stringify(lotBilgisi))
                  );
                  talepEdilenMiktar -= lotBilgisi.LotMiktar;
                  lotBilgisi.LotMiktar = 0;
                }
              }
            }
          });

          ihtiyacBilgisi.lotNumaralariListesi = [];
          ihtiyacBilgisi.LotNumaralari.forEach((lotNumarasi) => {
            if (ihtiyacBilgisi.LotNumarasiStr == undefined) {
              ihtiyacBilgisi.LotNumarasiStr = "";
            }

            var lokasyonBilgisi = depodakiLokasyonlar.filter(
              (s) =>
                s.code == lotNumarasi.StokKodu &&
                s.warhouseCode == String(lotNumarasi.DepoKodu) &&
                s.lotNo == lotNumarasi.LotNumber
            );

            if (lokasyonBilgisi.length > 0) {
              ihtiyacBilgisi.LotNumarasiStr +=
                lokasyonBilgisi[0].l1 +
                " - " +
                lokasyonBilgisi[0].l2 +
                " - " +
                lokasyonBilgisi[0].l3 +
                " Lot: " +
                lotNumarasi.LotNumber +
                " Miktar " +
                lotNumarasi.LotMiktar +
                " \n";

              ihtiyacBilgisi.lotNumaralariListesi.push({
                metin:
                  lokasyonBilgisi[0].l1 +
                  " - " +
                  lokasyonBilgisi[0].l2 +
                  " - " +
                  lokasyonBilgisi[0].l3 +
                  " Lot: " +
                  lotNumarasi.LotNumber +
                  " Miktar " +
                  lotNumarasi.LotMiktar,
              });
            } else {
              ihtiyacBilgisi.LotNumarasiStr +=
                "00" +
                " - " +
                "00" +
                " - " +
                "00  Lot: " +
                lotNumarasi.LotNumber +
                " Miktar " +
                lotNumarasi.LotMiktar +
                " \n";
            }
          });
        });

        // for (const ihtiyacBilgisi of this.malzemeFisleriDetaylari) {
        //   for (const lotNumarasi of ihtiyacBilgisi.LotNumaralari) {
        //     try {
        //       lotNumarasi.Lokasyonlari = await this.lokasyonGetir(lotNumarasi);
        //     } catch (eData) {
        //       lotNumarasi.Lokasyonlari = "";
        //     }
        //   }
        // }
        this.malzemeFisleriDetaylari = malzemeFisleriDetaylariLocal;

        this.$vs.loading.close();
      } catch (e) {
        console.log(e);
        this.showToast(false, "Bir hata oluştu lütfen tekrar deneyiniz.");
        this.$vs.loading.close();
      }
    },
    async lokasyonGetir(lotNumarasi) {
      // var lokasyonIstegi = await this.$http.get(
      //   "ProductLocation/GetAllByWarehouse?warehouseCode=" +
      //     lotNumarasi.DepoKodu
      // );

      var lokasyonIstegi = await this.$http.get("ProductLocation/GetAll");

      return lokasyonIstegi.data;
    },
    async fisDetaylariniGetir(fisNumaralari) {
      try {
        this.$vs.loading();

        var fisNumaralariStr = "";
        fisNumaralari.forEach((s) => {
          fisNumaralariStr += "'" + s + "',";
        });
        fisNumaralariStr = fisNumaralariStr.slice(0, -1);

        var malzemeFisleriDetaylariLocal = await this.dataGetir(
          "MalzemeTalepFisleriDetayGetir",
          fisNumaralariStr
        );
        await this.stokKodlariLotlariniGetir(malzemeFisleriDetaylariLocal);
        this.$vs.loading.close();
      } catch (e) {
        this.showToast(false, "Bir hata oluştu lütfen tekrar deneyiniz.");
        this.$vs.loading.close();
      }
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
    async dataGetir(key, arg) {
      const kosullar = {
        metin1: arg,
        queryKey: key,
      };
      var sonuc = await this.$http.post(
        "v1/Dynamic/GetQueryReplaceData",
        kosullar
      );
      return JSON.parse(sonuc.data.data.dataJson);
    },
    onExporting(e) {
      const workbook = new Workbook();
      const worksheet = workbook.addWorksheet(
        "Talep Listesi Lokasyon Önerileri"
      );

      exportDataGrid({
        component: e.component,
        worksheet,
        autoFilterEnabled: true,
      }).then(() => {
        workbook.xlsx.writeBuffer().then((buffer) => {
          saveAs(
            new Blob([buffer], { type: "application/octet-stream" }),
            "Malzeme Talep Fiş Detayları.xlsx"
          );
        });
      });
      e.cancel = true;
    },
  },
  async created() {
    var self = this;
    emitter.on("MalzemeTalepFisleriDetayGetir", function (fisNumaralari) {
      self.fisDetaylariniGetir(fisNumaralari);
    });
  },
};
</script>
