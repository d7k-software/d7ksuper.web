<template>
  <div id="siparis-toplama-sevk-page">
    <div class="vx-row">
      <div class="vx-col w-full">
        <div ref="gridWrapper">
          <DxDataGrid
            ref="evrakGrid"
            :data-source="evraklar"
            :height="gridHeight"
            :show-borders="true"
            :show-row-lines="true"
            :row-alternation-enabled="false"
            :allow-column-reordering="true"
            :allow-column-resizing="true"
            :column-auto-width="true"
            :remote-operations="false"
            :selected-row-keys="selectedRowKeys"
            key-expr="SEVKEMRINO"
            @selection-changed="onSelectionChanged"
            @toolbar-preparing="onToolbarPreparing"
          >
            <DxSelection mode="multiple" :allow-select-all="true" :width="40" />
            <DxPaging :enabled="true" />
            <DxPager
              :show-page-size-selector="true"
              :allowed-page-sizes="pageSizes"
              :show-info="true"
            />
            <DxColumnFixing :enabled="true" />
            <DxColumnChooser :enabled="true" />
            <DxFilterRow :visible="true" />
            <DxHeaderFilter :visible="true" />
            <DxFilterPanel :visible="true" />
            <DxExport :enabled="true" :allow-export-selected-data="true" />

            <DxColumn data-field="FICHENO" caption="Sipariş No" />
            <DxColumn data-field="SEVKEMRINO" caption="Sevk Emri" />
            <DxColumn data-field="CARIKODU" caption="Cari Kodu" />
            <DxColumn data-field="CARIKODU_AD" caption="Cari Ad" />
            <DxColumn data-field="AddressCode" caption="Adres Kod" />
            <DxColumn data-field="SEVKACIKLAMA" caption="Sevk Adresi" />
            <DxColumn
              data-field="HazirlananMiktarToplam"
              caption="Hazırlanan"
              alignment="right"
              format="#,##0.###"
              data-type="number"
            />
          </DxDataGrid>
        </div>
      </div>
    </div>

    <vs-popup
      fullscreen
      class="holamundo"
      title="Detay"
      :active.sync="satirPopup"
    >
      <DxDataGrid
        ref="satirGrid"
        :data-source="filtrelenmisPopupSatirlar"
        height="70vh"
        :show-borders="true"
        :show-row-lines="true"
        :word-wrap-enabled="true"
        :column-auto-width="true"
        :allow-column-reordering="true"
        :allow-column-resizing="true"
        :remote-operations="false"
        :column-min-width="60"
        @toolbar-preparing="onSatirToolbarPreparing"
      >
        <DxPaging :enabled="true" />
        <DxPager
          :show-page-size-selector="true"
          :allowed-page-sizes="pageSizes"
          :show-info="true"
        />
        <DxColumnFixing :enabled="true" />
        <DxHeaderFilter :visible="true" />
        <DxFilterRow :visible="true" />
        <DxFilterPanel :visible="true" />
        <DxColumnChooser :enabled="true" />
        <DxExport :enabled="true" />

        <DxColumn
          :width="120"
          data-field="SEVKEMRINO"
          caption="Sevk Emri No"
        />
        <DxColumn :width="100" data-field="EVRAKNO" caption="Sipariş No" />
        <DxColumn
          :width="100"
          data-field="ARTNO"
          caption="Art No"
          :visible="false"
        />
        <DxColumn :width="130" data-field="KOD" caption="Stok Kodu" />
        <DxColumn :min-width="280" data-field="AD" caption="Stok Adı" />
        <DxColumn :width="100" data-field="SEVKADRESI" caption="Lokasyon" />

        <DxColumn
          :width="115"
          data-field="SIPARIS_MIKTAR"
          caption="Sipariş Miktarı"
          cssClass="ColumnsAutomatic3"
          alignment="right"
          format="#,##0.###"
          data-type="number"
        />
        <DxColumn
          :width="115"
          data-field="SEVK_EDILEN_MIKTAR"
          caption="Sevk Edilen Miktar"
          cssClass="ColumnsAutomatic3"
          alignment="right"
          format="#,##0.###"
          data-type="number"
        />
        <DxColumn
          :width="115"
          data-field="SIPARIS_BAKIYE_MIKTAR"
          caption="Sipariş Bakiyesi"
          cssClass="ColumnsAutomatic3"
          alignment="right"
          format="#,##0.###"
          data-type="number"
        />
        <DxColumn
          :width="115"
          data-field="TOPLAM_SEVK_EMRI_MIKTAR"
          caption="Toplam SE Miktarı"
          cssClass="ColumnsAutomatic"
          alignment="right"
          format="#,##0.###"
          data-type="number"
          :visible="detaySeMiktarKolonlariGoster"
        />
        <DxColumn
          :width="115"
          data-field="BU_SEVK_EMRI_MIKTAR"
          caption="Bu SE Miktarı"
          cssClass="ColumnsAutomatic"
          alignment="right"
          format="#,##0.###"
          data-type="number"
          :visible="detaySeMiktarKolonlariGoster"
        />
        <DxColumn
          :width="115"
          data-field="BU_SEVK_EMRI_SEVK_EDILEN_MIKTAR"
          caption="Bu SE Sevk Edilen"
          cssClass="ColumnsAutomatic"
          alignment="right"
          format="#,##0.###"
          data-type="number"
          :visible="detaySeMiktarKolonlariGoster"
        />
        <DxColumn
          :width="115"
          data-field="BU_SEVK_EMRI_BAKIYE_MIKTAR"
          caption="Bu SE Bakiyesi"
          cssClass="ColumnsAutomatic"
          alignment="right"
          format="#,##0.###"
          data-type="number"
          :visible="detaySeMiktarKolonlariGoster"
        />
        <DxColumn
          :width="130"
          data-field="GONDERILEBILIR_MIKTAR"
          caption="Gönderile bilir Miktar"
          cssClass="ColumnsAutomatic2"
          alignment="right"
          format="#,##0.###"
          data-type="number"
        />
        <DxColumn :width="60" data-field="SF_SF_UNIT" caption="Birim" />
        <DxColumn
          :width="120"
          data-field="YENI_SEVK_MIKTAR"
          caption="Yeni Sevk Miktarı"
          cssClass="ColumnsAutomatic2"
          alignment="right"
          format="#,##0.###"
          data-type="number"
        />
        <DxColumn
          :width="115"
          data-field="ST_MIKTAR"
          caption="ERP Stok Miktarı"
          alignment="right"
          format="#,##0.###"
          data-type="number"
        />
        <DxColumn
          :width="115"
          data-field="D7K_STOK_MIKTAR"
          caption="D7k Stok Miktarı"
          alignment="right"
          format="#,##0.###"
          data-type="number"
        />
      </DxDataGrid>
    </vs-popup>
  </div>
</template>

<script>
import {
  DxDataGrid,
  DxColumn,
  DxExport,
  DxSelection,
  DxFilterRow,
  DxColumnFixing,
  DxHeaderFilter,
  DxFilterPanel,
  DxColumnChooser,
  DxPager,
  DxPaging,
} from "devextreme-vue/data-grid";
import notify from "devextreme/ui/notify";
import {
  setupContentAreaHeight,
  teardownContentAreaHeight,
  updateContentHeight,
} from "../dinamicviewer/dinamicContentHeight";

export default {
  name: "siparis-toplama-sevk",
  components: {
    DxDataGrid,
    DxColumn,
    DxExport,
    DxSelection,
    DxFilterRow,
    DxColumnFixing,
    DxHeaderFilter,
    DxFilterPanel,
    DxColumnChooser,
    DxPager,
    DxPaging,
  },
  props: {
    comp: {
      type: [String, Number, Boolean, Object, Array],
      default: null,
    },
  },
  data() {
    return {
      pageSizes: [50, 100, 200, 500],
      gridHeight: 400,
      hazirlananListesi: [],
      sevkEdilenStoklar: [],
      evraklar: [],
      selectedRowKeys: [],
      seciliSevkEmriNolar: [],
      seciliEvraklar: [],
      satirPopup: false,
      popupSatirlar: [],
      satirFiltre: "T",
      detaySeMiktarKolonlariGoster: false,
      _detaySeMiktarToggleBtn: null,
      _satirFiltreContainer: null,
    };
  },
  computed: {
    filtrelenmisPopupSatirlar() {
      const liste = Array.isArray(this.popupSatirlar) ? this.popupSatirlar : [];
      if (this.satirFiltre === "B") {
        return liste.filter(
          (s) => this.numVal(s.BU_SEVK_EMRI_BAKIYE_MIKTAR, s.GONDERILEBILIR_MIKTAR) > 0
        );
      }
      if (this.satirFiltre === "H") {
        return liste.filter((s) => this.numVal(s.YENI_SEVK_MIKTAR) > 0);
      }
      return liste;
    },
  },
  mounted() {
    setupContentAreaHeight(this, "gridWrapper", "gridHeight");
    this.$nextTick(() =>
      updateContentHeight(this, "gridWrapper", "gridHeight")
    );
  },
  beforeDestroy() {
    teardownContentAreaHeight(this);
  },
  methods: {
    numVal(...values) {
      for (let i = 0; i < values.length; i += 1) {
        const val = Number(values[i]);
        if (!Number.isNaN(val)) return val;
      }
      return 0;
    },

    trimVal(v) {
      return (v == null ? "" : String(v)).trim();
    },

    toInParam(values) {
      return (values || [])
        .map((v) => this.trimVal(v).replace(/'/g, "''"))
        .filter((v) => v)
        .join("','");
    },

    async queryData(queryKey, metin1, metin2) {
      const kriterler = { queryKey };
      if (metin1 != null) kriterler.metin1 = metin1;
      if (metin2 != null) kriterler.metin2 = metin2;
      const response = await this.$http.post(
        "v1/Dynamic/GetQueryReplaceData",
        kriterler
      );
      return JSON.parse(response.data.data.dataJson || "[]");
    },

    onToolbarPreparing(e) {
      const exportIndex = e.toolbarOptions.items.findIndex(
        (item) => item.name === "exportButton"
      );
      const insertIndex =
        exportIndex >= 0 ? exportIndex : e.toolbarOptions.items.length;

      e.toolbarOptions.items.splice(insertIndex, 0, {
        location: "after",
        widget: "dxButton",
        options: {
          text: "Listele",
          type: "default",
          hint: "Listele",
          icon: "search",
          onClick: () => this.listele(),
        },
      });

      e.toolbarOptions.items.splice(insertIndex, 0, {
        location: "after",
        widget: "dxButton",
        options: {
          text: "Sevk Oluştur",
          type: "success",
          hint: "Seçilen evraklardan sevk satırlarını aç",
          icon: "check",
          onClick: () => this.sevkOlusturAc(),
        },
      });
    },

    onSelectionChanged(e) {
      this.selectedRowKeys = e.selectedRowKeys || [];
    },

    async listele() {
      this.$vs.loading();
      try {
        await this.evraklariYukle();
        this.selectedRowKeys = [];
        notify(`${this.evraklar.length} evrak listelendi.`, "success", 1500);
      } catch (error) {
        this.hataGoster(error);
      } finally {
        this.$vs.loading.close();
      }
    },

    async evraklariYukle() {
      const emriNolariRaw = await this.queryData(
        "SiparisToplamaSevkEmriNolariGetir"
      );
      const emriNolari = (Array.isArray(emriNolariRaw) ? emriNolariRaw : [])
        .map((r) =>
          this.trimVal(
            r.SEVKEMRINO || r.SevkEmriNo || r.SAYAC || r.D7KTEXT01 || r.VRI_VR_R3
          )
        )
        .filter((n) => n);

      if (!emriNolari.length) {
        this.evraklar = [];
        this.hazirlananListesi = [];
        notify("Sevk emri numarası bulunamadı.", "warning", 2000);
        return;
      }

      // KRITER1 = T, KRITER2 = sevk emri noları (IN)
      const inParam = this.toInParam(emriNolari);
      const evrakListe = await this.queryData(
        "SiparisToplamaSevkEvraklar",
        "T",
        inParam
      );

      const hazirlananListe = await this.queryData(
        "SiparisToplamaSevkHazirlananMiktarGetir"
      );

      this.hazirlananListesi = Array.isArray(hazirlananListe)
        ? hazirlananListe
        : [];

      const hazirlananBySevkEmriNo = new Map();
      this.hazirlananListesi.forEach((h) => {
        const sevkEmriNo = this.trimVal(
          h.SEVKEMRINO || h.VRI_VR_R3 || h.SevkEmriNo
        );
        if (!sevkEmriNo) return;
        const onceki = hazirlananBySevkEmriNo.get(sevkEmriNo) || 0;
        hazirlananBySevkEmriNo.set(
          sevkEmriNo,
          onceki + this.numVal(h.TOPLAMMIKTAR)
        );
      });

      this.evraklar = (Array.isArray(evrakListe) ? evrakListe : []).map((e) => {
        const sevkEmriNo = this.trimVal(e.SEVKEMRINO || e.D7KTEXT01);
        return {
          ...e,
          SEVKEMRINO: sevkEmriNo,
          CARIAD: this.trimVal(e.CARIKODU_AD || e.CARIAD),
          HazirlananMiktarToplam: hazirlananBySevkEmriNo.get(sevkEmriNo) || 0,
        };
      });
    },

    async satirlariYukle(sevkEmriNolar, seciliEvraklar) {
      const inParam = this.toInParam(sevkEmriNolar);
      const [satirlar, hazirlananListe, hamStoklar] = await Promise.all([
        this.queryData("SiparisToplamaSevkSatirlar", inParam, "1200"),
        this.queryData("SiparisToplamaSevkHazirlananMiktarGetir"),
        this.queryData("SiparisToplama2SevkEdilenStoklar"),
      ]);

      this.hazirlananListesi = Array.isArray(hazirlananListe)
        ? hazirlananListe
        : [];

      const cariAd =
        this.trimVal(seciliEvraklar[0] && seciliEvraklar[0].CARIKODU_AD) ||
        this.trimVal(seciliEvraklar[0] && seciliEvraklar[0].CARIAD);
      const cariKod = this.trimVal(
        seciliEvraklar[0] && seciliEvraklar[0].CARIKODU
      );
      const adresKod = this.trimVal(
        seciliEvraklar[0] &&
          (seciliEvraklar[0].AddressCode || seciliEvraklar[0].ADRESKOD)
      );
      // Hazırlanan miktar: sadece SEVKEMRINO bazlı (stok eşleşmesine bağlı değil)
      const hazirlananBySevkEmriNo = new Map();
      this.hazirlananListesi.forEach((h) => {
        const sevkEmriNo = this.trimVal(h.SEVKEMRINO || h.SAYAC);
        if (!sevkEmriNo) return;
        const onceki = hazirlananBySevkEmriNo.get(sevkEmriNo) || 0;
        hazirlananBySevkEmriNo.set(
          sevkEmriNo,
          onceki + this.numVal(h.TOPLAMMIKTAR, h.Unit, h.SF_MIKTAR)
        );
      });

      this.sevkEdilenStoklar = (Array.isArray(hamStoklar) ? hamStoklar : []).map(
        (s) => {
          const sevkEmriId = this.trimVal(s.VriVrR3 || s.VRI_VR_R3);
          const kod = this.trimVal(s.Code || s.KOD);
          const satir =
            (Array.isArray(satirlar) ? satirlar : []).find(
              (x) =>
                this.trimVal(x.SEVKEMRIID) === sevkEmriId &&
                this.trimVal(x.KOD) === kod
            ) || null;
          const unit = this.numVal(s.Unit, s.SF_MIKTAR, s.NewUnit);
          return {
            QrId: this.trimVal(s.QrId || s.QRID || s.STOK03_ID),
            Code: this.trimVal(s.Code || s.KOD),
            Name: this.trimVal(s.Name || s.AD),
            FoCode: this.trimVal(s.FoCode || s.FOKOD),
            LotNo: this.trimVal(s.LotNo || s.LOTNUMBER),
            SeriNo: this.trimVal(s.SeriNo || s.SERINO),
            VriRecipe: this.trimVal(s.VriRecipe || s.VRI_RECETE),
            VriVrC: this.trimVal(s.VriVrC || s.VRI_VR_C),
            VriVrR1: this.trimVal(s.VriVrR1 || s.VRI_VR_R1),
            VriVrR2: this.trimVal(s.VriVrR2 || s.VRI_VR_R2),
            VriVrR3: this.trimVal(s.VriVrR3 || s.VRI_VR_R3),
            VriNum1: this.trimVal(s.VriNum1 || s.VRI_NUM1),
            VriNum2: this.trimVal(s.VriNum2 || s.VRI_NUM2),
            Loc1: this.trimVal(s.Loc1 || s.LOCATION1),
            Loc2: this.trimVal(s.Loc2 || s.LOCATION2),
            Loc3: this.trimVal(s.Loc3 || s.LOCATION3),
            Loc4: this.trimVal(s.Loc4 || s.LOCATION4),
            Unit: unit,
            NewUnit: unit,
            UnitType: this.trimVal(s.UnitType || s.SF_UNIT || s.BR),
            WarehouseCode: this.trimVal(s.WarehouseCode || s.AMBCODE || "1200"),
            AllocSysStatus: this.trimVal(s.AllocSysStatus || s.ALLOC_SYSSTATUS),
            AllocStatus: this.trimVal(s.AllocStatus || s.ALLOC_USTATUS),
            AllocNon: this.trimVal(s.AllocNon || s.ALLOC_NONMOVABL),
            AllocOrderType: this.trimVal(s.AllocOrderType || s.ALLOC_SIPTYPE),
            AllocDocType: this.trimVal(s.AllocDocType || s.ALLOC_EVRAKTYPE),
            AllocDocNo: this.trimVal(s.AllocDocNo || s.ALLOC_EVRAKNO),
            AllocOrderNo: this.trimVal(s.AllocOrderNo || s.ALLOC_SIPNO),
            AllocOrderArtNo: this.trimVal(
              s.AllocOrderArtNo || s.ALLOC_SIPARTNO
            ),
            AllocMpNo: this.trimVal(s.AllocMpNo || s.ALLOC_MPSEVNO),
            AllocMpMustNo: this.trimVal(s.AllocMpMustNo || s.ALLOC_MPSARTNO),
            ArtNo: this.trimVal(satir && satir.ARTNO),
            Price: this.numVal(satir && (satir.OR_FIYAT || satir.PRICEUNIT)),
            VatRate: this.numVal(satir && satir.KDV),
            SevkEmriId: this.trimVal(satir && satir.SEVKEMRIID),
            SevkEmriNo: this.trimVal(
              (satir && satir.SEVKEMRINO) || s.SevkEmriNo
            ),
          };
        }
      );

      this.popupSatirlar = (Array.isArray(satirlar) ? satirlar : []).map(
        (satir) => {
          const sevkEmriNo = this.trimVal(satir.SEVKEMRINO || satir.D7KTEXT01);
          const kod = this.trimVal(satir.KOD);
          const eslesenStoklar = this.sevkEdilenStoklar.filter(
            (s) =>
              this.trimVal(s.Code) === kod &&
              this.trimVal(s.VriVrR3) === this.trimVal(satir.SEVKEMRIID)
          );

          const stokToplam = eslesenStoklar.reduce(
            (sum, s) => sum + Number(s.NewUnit || 0),
            0
          );
          // Yeni Sevk Miktarı: hazırlanan sorgusundan (SEVKEMRINO bazlı)
          // StokToplam sadece fallback
          const hazirlanan = this.numVal(
            hazirlananBySevkEmriNo.get(sevkEmriNo),
            stokToplam
          );

          satir.CARIKODU = cariKod;
          satir.CARIAD = cariAd;
          satir.CARIKODU_AD = cariAd;
          satir.AddressCode = adresKod;
          satir.ADRESKOD = adresKod;

          satir.SIPARIS_MIKTAR = this.numVal(satir.SIPARIS_MIKTAR);
          satir.SEVK_EDILEN_MIKTAR = this.numVal(satir.SEVK_EDILEN_MIKTAR);
          satir.SIPARIS_BAKIYE_MIKTAR = Math.max(
            0,
            this.numVal(
              satir.SIPARIS_BAKIYE_MIKTAR,
              satir.SIPARIS_MIKTAR - satir.SEVK_EDILEN_MIKTAR
            )
          );
          satir.TOPLAM_SEVK_EMRI_MIKTAR = this.numVal(
            satir.TOPLAM_SEVK_EMRI_MIKTAR
          );
          satir.BU_SEVK_EMRI_MIKTAR = this.numVal(satir.BU_SEVK_EMRI_MIKTAR);
          satir.BU_SEVK_EMRI_SEVK_EDILEN_MIKTAR = this.numVal(
            satir.BU_SEVK_EMRI_SEVK_EDILEN_MIKTAR
          );
          satir.BU_SEVK_EMRI_BAKIYE_MIKTAR = Math.max(
            0,
            satir.BU_SEVK_EMRI_MIKTAR - satir.BU_SEVK_EMRI_SEVK_EDILEN_MIKTAR
          );
          satir.GONDERILEBILIR_MIKTAR = Math.max(
            0,
            Math.min(
              satir.SIPARIS_BAKIYE_MIKTAR,
              satir.BU_SEVK_EMRI_BAKIYE_MIKTAR
            )
          );

          // Hazırlanan / stok toplamı = Yeni Sevk Miktarı
          satir.YENI_SEVK_MIKTAR = hazirlanan;
          satir.D7K_STOK_MIKTAR = hazirlanan;
          satir.ST_MIKTAR = this.numVal(satir.ST_MIKTAR);

          const ilkStok = eslesenStoklar[0] || null;
          satir.QrId = ilkStok ? ilkStok.QrId : "";
          satir.Code = this.trimVal(satir.KOD);
          satir.Name = this.trimVal(satir.AD);
          satir.FoCode = ilkStok ? ilkStok.FoCode : this.trimVal(satir.FOKOD);
          satir.LotNo = ilkStok ? ilkStok.LotNo : "";
          satir.SeriNo = ilkStok ? ilkStok.SeriNo : "";
          satir.VriRecipe = ilkStok ? ilkStok.VriRecipe : "";
          satir.VriVrC = ilkStok ? ilkStok.VriVrC : "";
          satir.VriVrR1 = ilkStok ? ilkStok.VriVrR1 : "";
          satir.VriVrR2 = ilkStok ? ilkStok.VriVrR2 : "";
          satir.VriVrR3 = this.trimVal(satir.SEVKEMRIID);
          satir.VriNum1 = ilkStok ? ilkStok.VriNum1 : "";
          satir.VriNum2 = ilkStok ? ilkStok.VriNum2 : "";
          satir.Loc1 = ilkStok ? ilkStok.Loc1 : "";
          satir.Loc2 = ilkStok ? ilkStok.Loc2 : "";
          satir.Loc3 = ilkStok ? ilkStok.Loc3 : "";
          satir.Loc4 = ilkStok ? ilkStok.Loc4 : "";
          satir.Unit = hazirlanan;
          satir.NewUnit = hazirlanan;
          satir.UnitType = ilkStok
            ? ilkStok.UnitType
            : this.trimVal(satir.SF_SF_UNIT);
          satir.WarehouseCode = "1200";
          satir.AllocSysStatus = ilkStok ? ilkStok.AllocSysStatus : "";
          satir.AllocStatus = ilkStok ? ilkStok.AllocStatus : "";
          satir.AllocNon = ilkStok ? ilkStok.AllocNon : "";
          satir.AllocOrderType = ilkStok ? ilkStok.AllocOrderType : "";
          satir.AllocDocType = ilkStok ? ilkStok.AllocDocType : "";
          satir.AllocDocNo = ilkStok ? ilkStok.AllocDocNo : "";
          satir.AllocOrderNo = ilkStok ? ilkStok.AllocOrderNo : "";
          satir.AllocOrderArtNo = ilkStok ? ilkStok.AllocOrderArtNo : "";
          satir.AllocMpNo = ilkStok ? ilkStok.AllocMpNo : "";
          satir.AllocMpMustNo = ilkStok ? ilkStok.AllocMpMustNo : "";
          satir.ArtNo = this.trimVal(satir.ARTNO);
          satir.Price = this.numVal(satir.OR_FIYAT, satir.PRICEUNIT);
          satir.VatRate = this.numVal(satir.KDV);
          satir.SevkEmriId = this.trimVal(satir.SEVKEMRIID);
          satir.SevkEmriNo = sevkEmriNo;
          satir.StokSatirlari = eslesenStoklar;
          return satir;
        }
      );
    },

    onSatirToolbarPreparing(e) {
      if (
        e.toolbarOptions.items.some(
          (item) => item.name === "detayListeleButton"
        )
      ) {
        return;
      }

      const exportIndex = e.toolbarOptions.items.findIndex(
        (item) => item.name === "exportButton"
      );
      const insertIndex =
        exportIndex >= 0 ? exportIndex : e.toolbarOptions.items.length;

      e.toolbarOptions.items.splice(
        insertIndex,
        0,
        {
          location: "before",
          locateInMenu: "never",
          name: "satirFiltreRadio",
          template: (data, index, element) => {
            const container =
              element && element.get
                ? element.get(0)
                : element && element[0]
                ? element[0]
                : element;
            if (container) {
              container.innerHTML = "";
              this._satirFiltreContainer = container;

              const wrap = document.createElement("div");
              wrap.className = "siparis-toplama-sevk-filtre";

              [
                { label: "Tümü", value: "T" },
                { label: "Bakiye Verenler", value: "B" },
                { label: "Hazırlananlar", value: "H" },
              ].forEach(({ label, value }) => {
                const labelEl = document.createElement("label");
                labelEl.className = "siparis-toplama-sevk-filtre-radio";

                const input = document.createElement("input");
                input.type = "radio";
                input.name = "siparisToplamaSevkSatirFiltre";
                input.value = value;
                input.checked = this.satirFiltre === value;
                input.addEventListener("change", () => {
                  this.satirFiltre = value;
                  this.syncSatirFiltreRadios();
                });

                labelEl.appendChild(input);
                labelEl.append(" " + label);
                wrap.appendChild(labelEl);
              });

              container.appendChild(wrap);
            }
          },
        },
        {
          location: "after",
          locateInMenu: "never",
          widget: "dxButton",
          name: "sevkOlusturButton",
          options: {
            text: "Sevk Oluştur",
            hint: "Sevk Oluştur",
            icon: "check",
            type: "success",
            onClick: () => this.sevkOlusturPopup(),
          },
        },
        {
          location: "after",
          locateInMenu: "never",
          widget: "dxButton",
          name: "detaySeMiktarKolonToggleButton",
          options: {
            text: this.detaySeMiktarKolonlariGoster ? "Özet" : "Detay",
            hint: "SE miktar kolonlarını göster/gizle",
            icon: "columnchooser",
            onInitialized: (ev) => {
              this._detaySeMiktarToggleBtn = ev.component;
            },
            onClick: () => this.toggleDetaySeMiktarKolonlari(),
          },
        },
        {
          location: "after",
          locateInMenu: "never",
          widget: "dxButton",
          name: "detayListeleButton",
          options: {
            text: "Listele",
            hint: "Listele",
            icon: "bulletlist",
            onClick: () => this.listeleDetaySatirlar(),
          },
        }
      );
    },

    syncSatirFiltreRadios() {
      const container = this._satirFiltreContainer;
      if (!container) return;
      container.querySelectorAll('input[type="radio"]').forEach((input) => {
        input.checked = input.value === this.satirFiltre;
      });
    },

    async listeleDetaySatirlar() {
      if (!this.seciliSevkEmriNolar.length) {
        notify("Seçili sevk emri bulunamadı.", "warning", 2000);
        return;
      }
      this.$vs.loading();
      try {
        await this.satirlariYukle(this.seciliSevkEmriNolar, this.seciliEvraklar);
        notify(`${this.popupSatirlar.length} satır listelendi.`, "success", 1500);
      } catch (error) {
        this.hataGoster(error);
      } finally {
        this.$vs.loading.close();
      }
    },

    toggleDetaySeMiktarKolonlari() {
      this.detaySeMiktarKolonlariGoster = !this.detaySeMiktarKolonlariGoster;
      if (this._detaySeMiktarToggleBtn) {
        this._detaySeMiktarToggleBtn.option(
          "text",
          this.detaySeMiktarKolonlariGoster ? "Özet" : "Detay"
        );
      }
    },

    async sevkOlusturAc() {
      if (!this.evraklar.length) {
        notify("Önce Listele ile evrakları getiriniz.", "warning", 2000);
        return;
      }

      const seciliKeys =
        this.selectedRowKeys.length > 0
          ? this.selectedRowKeys
          : this.evraklar.map((e) => e.SEVKEMRINO);
      const seciliSet = new Set(seciliKeys.map((k) => this.trimVal(k)));
      const seciliEvraklar = this.evraklar.filter((e) =>
        seciliSet.has(this.trimVal(e.SEVKEMRINO))
      );

      if (!seciliEvraklar.length) {
        notify("Seçili evrak bulunamadı.", "warning", 2000);
        return;
      }

      const cariKod = this.trimVal(seciliEvraklar[0].CARIKODU);
      const adresKod = this.trimVal(
        seciliEvraklar[0].AddressCode || seciliEvraklar[0].ADRESKOD
      );
      const tumuUyumlu = seciliEvraklar.every(
        (e) =>
          this.trimVal(e.CARIKODU) === cariKod &&
          this.trimVal(e.AddressCode || e.ADRESKOD) === adresKod
      );

      if (!tumuUyumlu) {
        notify(
          "Seçilen evrakların Cari Kodu ve Sevk Adresi aynı olmalıdır.",
          "warning",
          3000
        );
        return;
      }

      this.seciliSevkEmriNolar = seciliEvraklar.map((e) =>
        this.trimVal(e.SEVKEMRINO)
      );
      this.seciliEvraklar = seciliEvraklar;
      this.satirFiltre = "T";

      this.$vs.loading();
      try {
        await this.satirlariYukle(this.seciliSevkEmriNolar, this.seciliEvraklar);
        if (!this.popupSatirlar.length) {
          notify("Seçilen evraklar için satır bulunamadı.", "warning", 2000);
          return;
        }
        this.satirPopup = true;
        this.$nextTick(() => this.syncSatirFiltreRadios());
      } catch (error) {
        this.hataGoster(error);
      } finally {
        this.$vs.loading.close();
      }
    },

    sevkOlusturPopup() {
      if (!this.filtrelenmisPopupSatirlar.length) {
        notify("Gönderilecek satır bulunamadı.", "warning", 2000);
        return;
      }

      this.$vs.dialog({
        type: "confirm",
        color: "primary",
        title: "Sevk Oluştur",
        text: "Sevk oluşturmak istediğinize emin misiniz?",
        acceptText: "Evet",
        cancelText: "Vazgeç",
        accept: () => this.sevkOlusturGonder(),
      });
    },

    async sevkOlusturGonder() {
      const kaynak = this.filtrelenmisPopupSatirlar[0] || this.popupSatirlar[0];
      if (!kaynak) {
        notify("Evrak bilgisi bulunamadı.", "warning", 2000);
        return;
      }

      const SatirBilgileri = this.filtrelenmisPopupSatirlar
        .filter((satir) => this.numVal(satir.YENI_SEVK_MIKTAR) > 0)
        .reduce((acc, satir) => {
          const stoklar = Array.isArray(satir.StokSatirlari)
            ? satir.StokSatirlari
            : [];
          return acc.concat(stoklar);
        }, [])
        .filter((s) => Number(s.NewUnit || 0) > 0);

      if (!SatirBilgileri.length) {
        notify(
          "Gönderilecek hazırlanmış stok satırı bulunamadı.",
          "warning",
          2500
        );
        return;
      }

      const jsonmodel = {
        DEPOKODU: "1200",
        ADRESKODU: this.trimVal(kaynak.AddressCode || kaynak.ADRESKOD),
        CARIKODU: this.trimVal(kaynak.CARIKODU),
        CARIADI: this.trimVal(kaynak.CARIKODU_AD || kaynak.CARIAD),
        SatirBilgileri,
      };

      this.$vs.loading();
      try {
        const request = {
          FunctionName: "d7kRun",
          MacroName: "D7KSUP007",
          JsonParams: JSON.stringify(jsonmodel),
          MacroKey: "SiparisToplamaSevkOlustur",
        };

        const response = await this.$http.post("Com/RunMacroWithAuth", request);

        if (!response.data.succeeded) {
          this.$vs.dialog({
            color: "danger",
            title: "Hata",
            text: response.data.message || "Sevk oluşturma başarısız.",
            acceptText: "Kapat",
          });
          return;
        }

        const cevap = JSON.parse(response.data.data);
        if (!cevap || !cevap.result) {
          this.$vs.dialog({
            color: "danger",
            title: "Hata",
            text: (cevap && cevap.message) || "Sevk oluşturma başarısız.",
            acceptText: "Kapat",
          });
          return;
        }

        this.satirPopup = false;
        this.popupSatirlar = [];
        this.seciliSevkEmriNolar = [];
        this.selectedRowKeys = [];
        await this.evraklariYukle();

        this.$vs.notify({
          title: "Başarılı",
          text:
            cevap.message ||
            (cevap.data
              ? `Sevk oluşturuldu. Evrak: ${cevap.data}`
              : "Sevk oluşturuldu."),
          color: "success",
          position: "top-center",
        });
      } catch (error) {
        this.hataGoster(error);
      } finally {
        this.$vs.loading.close();
      }
    },

    hataGoster(error) {
      const mesaj =
        (error &&
          error.response &&
          error.response.data &&
          (error.response.data.message || error.response.data)) ||
        error.message ||
        "Bir hata oluştu.";
      this.$vs.notify({
        title: "Hata",
        text: mesaj,
        color: "danger",
        position: "top-center",
      });
    },
  },
};
</script>

<style type="text/css">
.ColumnsAutomatic {
  background-color: #b9ceff;
}

.ColumnsAutomatic2 {
  background-color: #d7e4ff;
}

.ColumnsAutomatic3 {
  background-color: #e6ffb9;
}

.siparis-toplama-sevk-filtre {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 0 8px;
  white-space: nowrap;
}

.siparis-toplama-sevk-filtre-radio {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  margin: 0;
  font-size: 13px;
  cursor: pointer;
}

.dx-datagrid-headers .dx-header-row > td {
  white-space: normal !important;
  word-wrap: break-word;
  line-height: 1.25;
  vertical-align: middle;
}
</style>
