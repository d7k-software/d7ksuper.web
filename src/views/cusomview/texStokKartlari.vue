<template>
  <div class="vx-row">
    <!-- GENEL KULLANIM İÇİN Listele Kaydet -->
    <div class="vx-col w-full">
      <div style="float: right">
        <vs-button class="mr-3 mb-2" @click="listele">Listele</vs-button>
        <vs-button color="primary" type="border" class="mb-2" @click="ekle"
          >Yeni Ekle</vs-button
        >
      </div>
    </div>
    <!-- GENEL KULLANIM İÇİN Listele Kaydet -->
    <grup-popup
      class="holamundo"
      :title="aktifPopupBaslik"
      :tabloAdi="aktifPopupTablo"
      :kosul="aktifPopupEvrakNo"
      :veriler="aktifPopupVeriler"
      :active.sync="aktifPopupAc"
      @veridegisimiemit="veridegisimi"
    />
    <!-- İPLİK ÖZEL POPUP -->
    <div v-if="activeModule == 'iplik'" class="vx-row">
      <vs-popup
        fullscreen
        class="holamundo"
        title="İplik Tanımlama"
        :active.sync="iplikEditPopup"
      >
        <div class="vx-row">
          <div class="vx-col sm:w-1/3 w-full mb-3">
            <vs-input
              v-validate="'required'"
              disabled
              class="w-full"
              name="urunKodu"
              label="Ürün Kodu"
              placeholder="Ürün Kodu"
              v-model="iplikIcinUrunKodu"
            />
            <span class="text-danger text-sm" v-show="errors.has('urunKodu')"
              >Doldurması zorunlu alan.</span
            >
          </div>
          <div class="vx-col sm:w-1/3 w-full mb-3">
            <vs-input
              disabled
              label="Ürün Adı"
              class="w-full"
              placeholder="Ürün Tanımı"
              v-model="iplikIcinUrunKodu"
            />
          </div>
          <div class="vx-col sm:w-1/3 w-full mb-3">
            <label for="" class="vs-select--label">Birimler</label>
            <vx-input-group
              class="mb-base"
              prependClasses="border border-solid border-grey border-r-0"
            >
              <v-select
                label="AD"
                placeholder="Birim Seçiniz"
                :options="birimler"
                :filterable="false"
                class="w-full"
                v-model="iplikRequestData.birim"
              >
              </v-select>
              <template slot="prepend">
                <div class="prepend-text">
                  <a
                    href="#"
                    @click="popupAc('Birimler', 'GECOUST', '!GRUP04', birimler)"
                    class="flex items-center text-sm"
                  >
                    <feather-icon icon="EditIcon" svgClasses="w-5 h-5" />
                  </a>
                </div>
              </template>
            </vx-input-group>
          </div>
        </div>
        <div class="vx-row">
          <div class="vx-col sm:w-1/6 w-full mb-6">
            <label for="" class="vs-select--label">İplik Numaraları</label>
            <vx-input-group
              class="mb-base"
              prependClasses="border border-solid border-grey border-r-0"
            >
              <v-select
                label="AD"
                placeholder="İplik Numarası Seçiniz"
                :options="iplikNumaralari"
                :filterable="false"
                class="w-full"
                v-model="iplikRequestData.iplikNo"
              >
              </v-select>
              <template slot="prepend">
                <div class="prepend-text">
                  <a
                    href="#"
                    @click="popupAc('İplik Numaraları', 'GECOUST', '!GRUP05', iplikNumaralari)"
                    class="flex items-center text-sm"
                  >
                    <feather-icon icon="EditIcon" svgClasses="w-5 h-5" />
                  </a>
                </div>
              </template>
            </vx-input-group>
          </div>
          <div class="vx-col sm:w-1/6 w-full mb-6">
            <!-- Buradaki validasyonlar örnek amaçlı bırakılmıştır. -->
            <vs-input
              description-text="Zorunlu alan"
              v-validate="'numeric'"
              label="Flaman Sayısı"
              name="numeric"
              class="w-full"
              placeholder="Sayı Giriniz"
              v-model="iplikRequestData.flamanSayisi"
            />
            <span class="text-danger text-sm" v-show="errors.has('numeric')"
              >Bu alan sadece rakam kabul eder.</span
            >
          </div>
          <div class="vx-col sm:w-1/6 w-full mb-6">
            <label for="" class="vs-select--label">Tur Sayıları</label>
            <v-select
              label="AD"
              placeholder="Tur Sayısı Seçiniz"
              :options="turSayilari"
              :filterable="false"
              class="w-full"
              v-model="iplikRequestData.turSayisi"
            >
            </v-select>
          </div>
          <div class="vx-col sm:w-1/6 w-full mb-6">
            <label for="" class="vs-select--label">Puntalar</label>
            <v-select
              label="AD"
              placeholder="Punta Seçiniz"
              :options="puntalar"
              :filterable="false"
              class="w-full"
              v-model="iplikRequestData.punta"
            >
            </v-select>
          </div>
          <div class="vx-col sm:w-1/6 w-full mb-6">
            <label for="" class="vs-select--label">Çekim Şekilleri</label>
            <v-select
              label="AD"
              placeholder="Çekim Şekli Seçiniz"
              :options="cekimSekilleri"
              :filterable="false"
              class="w-full"
              v-model="iplikRequestData.cekimSekli"
            >
            </v-select>
          </div>
          <div class="vx-col sm:w-1/6 w-full mb-6">
            <label for="" class="vs-select--label">Kompozisyonlar</label>
            <v-select
              label="AD"
              placeholder="Kompozisyon Seçiniz"
              :options="kompozisyonlar"
              :filterable="false"
              class="w-full"
              v-model="iplikRequestData.kompozisyon"
            >
            </v-select>
          </div>
        </div>
        <div class="vx-row">
          <div class="vx-col sm:w-1/3 w-full mb-3">
            <label for="" class="vs-select--label">Parlaklıklar</label>
            <v-select
              label="AD"
              placeholder="Parlaklık Seçiniz"
              :options="parlakliklar"
              :filterable="false"
              class="w-full"
              v-model="iplikRequestData.parlaklik"
            >
            </v-select>
          </div>
          <div class="vx-col sm:w-1/3 w-full mb-3">
            <label for="" class="vs-select--label">Renkler</label>
            <v-select
              label="AD"
              placeholder="Renk Seçiniz"
              :options="renkler"
              :filterable="false"
              class="w-full"
              v-model="iplikRequestData.renk"
            >
            </v-select>
          </div>
          <div class="vx-col sm:w-1/3 w-full mb-3" style="margin-top: 20px">
            <div class="vx-col w-full">
              <div style="float: right">
                <vs-button class="mr-3 mb-2" @click="iplikKaydet"
                  >Kaydet</vs-button
                >
                <vs-button
                  color="warning"
                  type="border"
                  class="mb-2"
                  @click="iplikRequestTemizle"
                  >Temizle</vs-button
                >
              </div>
            </div>
          </div>
        </div>
        <div class="vx-row"></div>
      </vs-popup>
    </div>
    <!-- İPLİK ÖZEL POPUP -->

    <!-- GENEL KULLANIM İÇİN GRİD -->
    <DxDataGrid
      :data-source="dataSource"
      style="width: 100%; padding: 5px"
      :word-wrap-enabled="true"
      :columns="columns"
      :show-borders="true"
      :show-row-lines="true"
      :row-alternation-enabled="true"
      :allow-column-reordering="true"
      :allow-column-resizing="true"
      :column-auto-width="true"
      @exporting="onExporting"
    >
      <DxPaging :page-size="20" />
      <DxPager
        :show-page-size-selector="true"
        :allowed-page-sizes="pageSizes"
        :show-info="true"
      />
      <DxColumnFixing :enabled="true" />
      <DxStateStoring
        :enabled="true"
        type="custom"
        storage-key="storage"
        :customSave="gridAyarlariKaydet"
      />
      <DxColumnChooser :enabled="true" />
      <DxGroupPanel :visible="true" />
      <DxHeaderFilter :visible="true" />
      <DxFilterRow :visible="true" />
      <DxFilterPanel :visible="true" />
      <DxGrouping :auto-expand-all="true" />
      <DxExport :enabled="true" :allow-export-selected-data="true" />

      <template #grfkPrintTemplate="{ data }">
        <div class="flex flex-wrap">
          <vs-avatar
            icon-pack="feather"
            icon="icon-printer"
            @click="printPage(data)"
          />
        </div>
      </template>
    </DxDataGrid>
    <!-- GENEL KULLANIM İÇİN GRİD -->
  </div>
</template>

<script>
import {
  DxDataGrid,
  DxColumn,
  DxExport,
  DxGroupPanel,
  DxGrouping,
  DxFilterRow,
  DxColumnFixing,
  DxStateStoring,
  DxHeaderFilter,
  DxFilterPanel,
  DxColumnChooser,
  DxPager,
  DxPaging,
} from "devextreme-vue/data-grid";
import { exportDataGrid } from "devextreme/excel_exporter";
import vSelect from "vue-select";
import GrupPopup from "../grupPopup.vue";

export default {
  props: ["url", "comp"],
  components: {
    "v-select": vSelect,
    DxDataGrid,
    DxColumn,
    DxExport,
    DxGroupPanel,
    DxGrouping,
    DxFilterRow,
    DxColumnFixing,
    DxStateStoring,
    DxHeaderFilter,
    DxFilterPanel,
    DxColumnChooser,
    DxPager,
    DxPaging,
    GrupPopup,
  },
  data() {
    return {
      modules: ["iplik"],
      activeModule: "iplik",
      iplikEditPopup: false,
      iplikRequestData: {
        birim: null,
        iplikNo: null,
        turSayisi: null,
        punta: null,
        cekimSekli: null,
        kompozisyon: null,
        parlaklik: null,
        renk: null,
        flamanSayisi: "",
        urunKodu: "",
        urunAdi: "",
      },
      birimler: [],
      iplikNumaralari: [],
      turSayilari: [],
      puntalar: [],
      cekimSekilleri: [],
      kompozisyonlar: [],
      parlakliklar: [],
      renkler: [],
      dataSource: null,
      columns: null,
      pageSizes: [10, 25, 50, 100, 500],
      aktifPopupBaslik: "",
      aktifPopupTablo: "",
      aktifPopupEvrakNo: "",
      aktifPopupVeriler: [],
      aktifPopupAc: false,
    };
  },
  computed: {
    iplikIcinUrunKodu() {
      var urunKodu = "";
      if (this.iplikRequestData.iplikNo != null)
        urunKodu += this.iplikRequestData.iplikNo.AD;
      if (this.iplikRequestData.flamanSayisi != "")
        urunKodu += "-" + this.iplikRequestData.flamanSayisi;
      if (this.iplikRequestData.turSayisi != null)
        urunKodu += "-" + this.iplikRequestData.turSayisi.AD;
      if (this.iplikRequestData.punta != null)
        urunKodu += "-" + this.iplikRequestData.punta.AD;
      if (this.iplikRequestData.cekimSekli != null)
        urunKodu += "-" + this.iplikRequestData.cekimSekli.AD;
      if (this.iplikRequestData.kompozisyon != null)
        urunKodu += "-" + this.iplikRequestData.kompozisyon.AD;
      if (this.iplikRequestData.parlaklik != null)
        urunKodu += "-" + this.iplikRequestData.parlaklik.AD;
      if (this.iplikRequestData.renk != null)
        urunKodu += "-" + this.iplikRequestData.renk.AD;

      return urunKodu;
    },
  },
  methods: {
    async initPage() {
      if (this.activeModule == "iplik") {
        this.birimler = await this.grupGetir("GECOUST", "STUNIT");
        this.iplikNumaralari = await this.grupGetir("GECOUST", "!GRUP04");
        this.turSayilari = await this.grupGetir("GECOUST", "!GRUP05");
        this.puntalar = await this.grupGetir("GECOUST", "!GRUP06");
        this.cekimSekilleri = await this.grupGetir("GECOUST", "!GRUP07");
        this.kompozisyonlar = await this.grupGetir("GECOUST", "!GRUP08");
        this.parlakliklar = await this.grupGetir("GECOUST", "!GRUP09");
        this.renkler = await this.grupGetir("GECOUST", "!GRUP10");
      }
    },
    async grupGetir(tablo, tip) {
      const args = {
        metin1: tablo,
        metin2: tip,
        queryKey: "DinamikGrupDataGetir",
      };
      var response = await this.$http.post(
        "v1/Dynamic/GetQueryReplaceData",
        args
      );
      return JSON.parse(response.data.data.dataJson);
    },
    async gridAyarlariKaydet(state) {
      // state.columns.forEach((element) => {
      //   var column_custom_ref = this.columns.filter(
      //     (x) => x.dataField == element.dataField
      //   )[0];
      //   if (column_custom_ref.cellTemplate != null)
      //     element.cellTemplate = column_custom_ref.cellTemplate;
      //   if (column_custom_ref.format != null)
      //     element.format = column_custom_ref.format;
      //   if (column_custom_ref.minWidth != null)
      //     element.minWidth = column_custom_ref.minWidth;
      //   if (column_custom_ref.maxWidth != null)
      //     element.maxWidth = column_custom_ref.maxWidth;
      //   if (column_custom_ref.caption != null)
      //     element.caption = column_custom_ref.caption;
      // });
      // var compId = this.comp.key; //this.$route.params.paramsId;
      // var request = {
      //   userId: "0",
      //   componentKey: compId,
      //   settingText: JSON.stringify(state.columns),
      // };
      // var response = await this.$http.post(
      //   "v1/UserSetting/AddSettingByComponent",
      //   request
      // );
    },
    onExporting(e) {
      const workbook = new ExcelJS.Workbook();
      const worksheet = workbook.addWorksheet("Data");
      exportDataGrid({
        component: e.component,
        worksheet: worksheet,
        autoFilterEnabled: true,
      }).then(function () {
        workbook.xlsx.writeBuffer().then(function (buffer) {
          saveAs(
            new Blob([buffer], {
              type: "application/octet-stream",
            }),
            "DataGrid.xlsx"
          );
        });
      });
      e.cancel = true;
    },
    async ekle() {
      if (this.activeModule == "iplik") {
        this.iplikEditPopup = true;
      }
    },
    async listele() {
      this.$vs.loading();
      if (this.activeModule == "iplik") {
        await this.iplikListele();
      }
      this.$vs.loading.close();
    },
    popupAc(popupBaslik, popupTablo, popupEvrakNo, popupVeriler) {
      this.aktifPopupBaslik = popupBaslik;
      this.aktifPopupTablo = popupTablo;
      this.aktifPopupEvrakNo = popupEvrakNo;
      this.aktifPopupVeriler = JSON.parse(JSON.stringify(popupVeriler));
      this.aktifPopupAc = true;
    },
    veridegisimi(tablonunAdi, kosulu, verileri, basariDurumu) {
      if (basariDurumu == true) {
        console.log(verileri);
        //  if (kosulu == "!GRUP03") {
        //   this.kTA_TARAKNOlar = verileri;
        //   this.requestKartAdd.kTA_TARAKNOKOD = "";
        // }
      }
    },
    iplikRequestTemizle() {
      this.iplikRequestData = {
        birim: null,
        iplikNo: null,
        turSayisi: null,
        punta: null,
        cekimSekli: null,
        kompozisyon: null,
        parlaklik: null,
        renk: null,
        flamanSayisi: "",
        urunKodu: "",
        urunAdi: "",
      };
    },
    async iplikListele() {
      this.columns = [
        { dataField: "KOD", caption: "İplik Kodu" },
        { dataField: "IPLIKNO", caption: "İplik Numarası" },
        { dataField: "FLAMANSAYI", caption: "Flaman", "data-type": "number" },
        { dataField: "TURSAYI", caption: "Tur Sayısı/Yönü" },
        { dataField: "PUNTA", caption: "Pubta" },
        { dataField: "CEKIMSEKLI", caption: "Çekim Şekli" },
        { dataField: "KOMP", caption: "Kompozisyon" },
        { dataField: "PARLAKLIK", caption: "Parlaklık" },
        { dataField: "RENK", caption: "Renk" },
        { dataField: "Action", caption: "İşlemler" },
      ];
      this.dataSource = [
        {
          KOD: "150 DNY-48-ASD-ASDASD-ASDA-DAS-DA-SD",
          IPLIKNO: "150 DNY",
          FLAMANSAYI: "59",
          TURSAYI: "",
          PUNTA: "HIM (PUNTALI)",
          CEKIMSEKLI: "TEXT.",
          KOMP: "% 100 PES",
          PARLAKLIK: "YM",
          RENK: "EKRU",
        },
        {
          KOD: "150 DNY-48-ASD-5-S-DAS-DA-SD",
          IPLIKNO: "150 DNY",
          FLAMANSAYI: "59",
          TURSAYI: "",
          PUNTA: "HIM (PUNTALI)",
          CEKIMSEKLI: "TEXT.",
          KOMP: "% 100 PES",
          PARLAKLIK: "YM",
          RENK: "EKRU",
        },
      ];
    },
    async iplikKaydet() {
      this.iplikRequestData.urunAdi = this.iplikIcinUrunKodu;
      this.iplikRequestData.urunKodu = this.iplikIcinUrunKodu;
      console.log(this.iplikRequestData);
    },
  },
  created() {
    this.initPage();
  },
};
</script>

<style>
</style>