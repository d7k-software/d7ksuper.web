<template>
  <div id="profile-page">
    <div class="vx-row">
      <!-- <div class="vx-col w-full lg:w-10/12">
        <div class="vx-col w-full">
          <span>Depo Seçim</span>
        </div>
        <vs-select
          placeholder="Depo Seçiniz"
          :options="depolar"
          autocomplete
          class="selectExample"
          v-model="depoSecim"
          width="25%"
        >
          <vs-select-item
            :key="index"
            :value="item.Id"
            :text="item.Id + ' - ' + item.Name"
            v-for="(item, index) in depolar"
          />
        </vs-select>
      </div> -->

      <div class="vx-col w-full" style="height: 100%; float: right !important">
        <vs-button
          color="success"
          icon="icon-print"
          icon-pack="feather"
          class="w-full lg:w-2/12"
          style="height: 100%; float: right !important"
          @click="listele"
        >
          Listele
        </vs-button>
      </div>

      <div class="vx-row" style="width: 100%; margin: 0px; margin-top: 1%">
        <div class="vx-col w-full lg:w-full">
          <DxDataGrid
            id="gridContainer"
            :data-source="dataSource"
            :show-borders="true"
            :remote-operations="false"
            :column-min-width="50"
            :show-row-lines="true"
            :word-wrap-enabled="true"
            @row-removed="removeTip"
          >
            <DxHeaderFilter :visible="true" />
            <DxFilterRow :visible="true" />
            <DxFilterPanel :visible="true" />
            <DxSorting mode="single" />

            <DxGroupPanel :visible="true" />
            <DxPaging :page-size="20" />
            <DxPager
              :show-page-size-selector="true"
              allowed-page-sizes="30"
              :show-info="true"
            />
            <DxGrouping :auto-expand-all="true" />
            <DxExport :enabled="true" :allow-export-selected-data="true" />
            <DxEditing
              :allow-updating="false"
              :allow-adding="false"
              mode="cell"
              :allow-deleting="true"
              :use-icons="true"
            />

            <DxColumn data-field="ID" caption="ID" :visible="false" />
            <DxColumn
              data-field="DepoKodu"
              caption="Depo Kodu"
              :allow-editing="false"
              :visible="true"
            />
            <DxColumn
              data-field="Kod"
              caption="KOD"
              :allow-grouping="true"
              :group-index="0"
              :allow-editing="false"
              :allow-sorting="false"
              :visible="true"
            />
            <DxColumn
              data-field="Id"
              caption="id"
              :allow-editing="false"
              :visible="true"
            />
            <DxColumn
              data-field="Ad"
              caption="AD"
              :allow-editing="false"
              :visible="true"
            />
            <DxColumn
              data-field="LotNumarası"
              caption="Lot No"
              :allow-editing="false"
              :visible="true"
            />
            <DxColumn
              data-field="SeriNo"
              caption="Seri No"
              :allow-editing="false"
              :visible="true"
            />
            <DxColumn
              data-field="Birim"
              format="#,##0.00"
              sort-order="desc"
              caption="Miktar"
              :allow-editing="false"
              :visible="true"
            />
            <DxColumn
              data-field="BirimTipi"
              caption="Tipi"
              :allow-editing="false"
              :visible="true"
            />
            <DxColumn
              data-field="Lokasyon1"
              caption="Lokasyon 1"
              :allow-editing="false"
              :visible="true"
            />
            <DxColumn
              data-field="Lokasyon2"
              caption="Lokasyon 2"
              :allow-editing="false"
              :visible="true"
            />
            <DxColumn
              data-field="Lokasyon3"
              caption="Lokasyon 3"
              :allow-editing="false"
              :visible="true"
            />
            <DxColumn
              data-field="PaletTipi"
              caption="Palet Tipi"
              :allow-editing="false"
              :visible="true"
            />
          </DxDataGrid>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import {
  DxDataGrid,
  DxColumn,
  DxSummary,
  DxTotalItem,
  DxExport,
  DxSelection,
  DxGroupPanel,
  DxGrouping,
  DxFilterRow,
  DxLoadPanel,
  DxMasterDetail,
  DxColumnFixing,
  DxStateStoring,
  DxHeaderFilter,
  DxFilterPanel,
  DxColumnChooser,
  DxPager,
  DxForm,
  DxPaging,
  DxScrolling,
  DxEditing,
  DxFormat,
  DxLookup,
  DxToolbar,
  DxItem,
} from "devextreme-vue/data-grid";
import notify from "devextreme/ui/notify";
export default {
  props: ["url", "comp"],
  components: {
    DxDataGrid,
    DxColumn,
    DxSummary,
    DxTotalItem,
    DxExport,
    DxSelection,
    DxGroupPanel,
    DxGrouping,
    DxFilterRow,
    DxLoadPanel,
    DxMasterDetail,
    DxColumnFixing,
    DxStateStoring,
    DxHeaderFilter,
    DxFilterPanel,
    DxColumnChooser,
    DxPager,
    DxForm,
    DxPaging,
    DxScrolling,
    DxEditing,
    DxFormat,
    DxLookup,
    DxToolbar,
    DxItem,
  },

  data() {
    return {
      depolar: null,
      depoSecim: "",
      dataSource: [],
      gorselLokasyonlar: [],
    };
  },
  methods: {
    async listele() {
      this.$vs.loading();

      this.kriterler1 = {
        queryKey: "LokasyonRaporuPostgre",
      };
      var response = await this.$http.post(
        "v1/Dynamic/GetQueryReplaceData",
        this.kriterler1
      );

      this.dataSource = JSON.parse(response.data.data.dataJson);

      this.$vs.loading.close();
    },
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
            s.l3 == lokasyonGorsel.katKodu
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

        if (paletSayisi.length == 1) {
          palet1.kutuRengi = "#D32F2F";
          palet1.durum = "DOLU";

          palet1.lotNo = paletSayisi[0].lotNo;
          palet1.code = paletSayisi[0].code;
          palet1.name = paletSayisi[0].name;
          palet1.unitType = paletSayisi[0].unitType;
          palet1.unit = paletSayisi[0].unit;
        } else if (paletSayisi.length == 2) {
          //iki ise 2 B mi ona bakıyoruz
          palet1.kutuRengi = "#D32F2F";
          palet1.durum = "DOLU";
          palet2.kutuRengi = "#D32F2F";
          palet2.durum = "DOLU";

          palet1.lotNo = paletSayisi[0].lotNo;
          palet1.code = paletSayisi[0].code;
          palet1.name = paletSayisi[0].name;
          palet1.unitType = paletSayisi[0].unitType;
          palet1.unit = paletSayisi[0].unit;

          palet2.lotNo = paletSayisi[1].lotNo;
          palet2.code = paletSayisi[1].code;
          palet2.name = paletSayisi[1].name;
          palet2.unitType = paletSayisi[1].unitType;
          palet2.unit = paletSayisi[1].unit;

          if (paletSayisi.filter((s) => s.paletTipi == "B").length == 2) {
            palet3.kutuRengi = "#D32F2F";
            palet3.durum = "DOLU";

            palet3.lotNo = paletSayisi[1].lotNo;
            palet3.code = paletSayisi[1].code;
            palet3.name = paletSayisi[1].name;
            palet3.unitType = paletSayisi[1].unitType;
            palet3.unit = paletSayisi[1].unit;
          }
        } else if (paletSayisi.length >= 3) {
          palet1.kutuRengi = "#D32F2F";
          palet1.durum = "DOLU";
          palet2.kutuRengi = "#D32F2F";
          palet2.durum = "DOLU";
          palet3.kutuRengi = "#D32F2F";
          palet3.durum = "DOLU";

          palet1.lotNo = paletSayisi[0].lotNo;
          palet1.code = paletSayisi[0].code;
          palet1.name = paletSayisi[0].name;
          palet1.unitType = paletSayisi[0].unitType;
          palet1.unit = paletSayisi[0].unit;

          palet2.lotNo = paletSayisi[1].lotNo;
          palet2.code = paletSayisi[1].code;
          palet2.name = paletSayisi[1].name;
          palet2.unitType = paletSayisi[1].unitType;
          palet2.unit = paletSayisi[1].unit;

          palet3.lotNo = paletSayisi[2].lotNo;
          palet3.code = paletSayisi[2].code;
          palet3.name = paletSayisi[2].name;
          palet3.unitType = paletSayisi[2].unitType;
          palet3.unit = paletSayisi[2].unit;
        } else {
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

        this.kriterler1 = {
          queryKey: "LokasyonRaporuPostgre",
        };
        var response = await this.$http.post(
          "v1/Dynamic/GetQueryReplaceData",
          this.kriterler1
        );

        var lokasyonlar = JSON.parse(response.data.data.dataJson);

        this.$vs.loading.close();

        return;
        var lokasyonlarResponse = await this.$http.get(
          "ProductLocation/GetAllByWarehouse?warehouseCode=" + this.depoSecim
        );

        this.lokasyonlar = lokasyonlarResponse.data;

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
    async getDepolar() {
      if (this.depolar == null) {
        this.kriterler1 = {
          queryKey: "GetWarehouses",
        };
        var response = await this.$http.post(
          "v1/Dynamic/GetQueryReplaceData",
          this.kriterler1
        );

        if (response !== null) {
          this.depolar = JSON.parse(response.data.data.dataJson);
        }
      }
    },
    async removeTip(e) {
      this.showStatusPopup = false;
      //console.log(e);
      console.log(e.data.Id);

      this.$http
        .delete("ProductLocation/DeleteById?id=" + e.data.Id)
        .then((response) => {
          this.$vs.notify({
            title: "Başarılı",
            text: "İşlem Tipi silindi.",
            color: "success",
            position: "top-center",
          });
        })
        .catch((error) => {
          this.$vs.notify({
            title: "Hata",
            text: error.response.data,
            color: "danger",
            position: "top-center",
          });
        });
    },
  },
  async created() {
    this.getDepolar();
  },
};
</script>
<style lang="scss" scoped>
.landscape {
  width: 100%;
  height: 500px;
}
</style>
