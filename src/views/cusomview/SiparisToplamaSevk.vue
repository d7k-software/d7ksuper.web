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

            <DxColumn data-field="EVRAKNO" caption="Evrak No" />
            <DxColumn data-field="SEVKEMRINO" caption="Sevk Emri" />
            <DxColumn data-field="TARIH" caption="Tarih" />
            <DxColumn data-field="CARIKODU" caption="Cari Kodu" />
            <DxColumn data-field="CARIAD" caption="Cari" />
            <DxColumn data-field="SEVKADRESI" caption="Sevk Adresi" />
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
      title="Sevk Satırları"
      :active.sync="satirPopup"
    >
      <div class="vx-row mb-2">
        <div class="vx-col w-full lg:w-3/12">
          <small>&nbsp;</small>
          <vs-button class="w-full" color="success" @click="sevkOlusturPopup">
            Sevk Oluştur
          </vs-button>
        </div>
      </div>

      <DxDataGrid
        :data-source="popupSatirlar"
        height="60vh"
        :show-borders="true"
        :show-row-lines="true"
        :column-auto-width="true"
        :allow-column-reordering="true"
        :allow-column-resizing="true"
        :remote-operations="false"
      >
        <DxPaging :enabled="true" />
        <DxPager
          :show-page-size-selector="true"
          :allowed-page-sizes="pageSizes"
          :show-info="true"
        />
        <DxFilterRow :visible="true" />
        <DxHeaderFilter :visible="true" />
        <DxColumn data-field="EVRAKNO" caption="Sipariş No" />
        <DxColumn data-field="CARIAD" caption="Cari Ad" />
        <DxColumn data-field="KOD" caption="Stok Kod" />
        <DxColumn data-field="AD" caption="Stok Ad" />
        <DxColumn
          data-field="BU_SEVK_EMRI_MIKTAR"
          caption="Sevk Emri Miktarı"
          alignment="right"
          format="#,##0.###"
          data-type="number"
        />
        <DxColumn
          data-field="BU_SEVK_EMRI_SEVK_EDILEN_MIKTAR"
          caption="Sevk Edilen Miktar"
          alignment="right"
          format="#,##0.###"
          data-type="number"
        />
        <DxColumn
          data-field="GONDERILEBILIR_MIKTAR"
          caption="Gönderilebilir Miktar"
          alignment="right"
          format="#,##0.###"
          data-type="number"
        />
        <DxColumn
          data-field="YENI_SEVK_MIKTARI"
          caption="Yeni Sevk Miktarı"
          alignment="right"
          format="#,##0.###"
          data-type="number"
        />
        <DxColumn
          data-field="BAKIYE_MIKTAR"
          caption="Bakiye Miktar"
          alignment="right"
          format="#,##0.###"
          data-type="number"
        />
        <DxColumn
          data-field="ST_MIKTAR"
          caption="Stok Miktar"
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
      anaSatirlar: [],
      sevkEdilenStoklar: [],
      evraklar: [],
      selectedRowKeys: [],
      seciliSevkEmriNolar: [],
      satirPopup: false,
      popupSatirlar: [],
    };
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
        await this.satirVeEvrakYukle();
        this.selectedRowKeys = [];
        notify(`${this.evraklar.length} evrak listelendi.`, "success", 1500);
      } catch (error) {
        this.hataGoster(error);
      } finally {
        this.$vs.loading.close();
      }
    },

    async satirVeEvrakYukle() {
      const satirlar = await this.queryData("SiparisToplama2Evraklar");
      this.anaSatirlar = Array.isArray(satirlar) ? satirlar : [];

      const hamStoklar =
        (await this.queryData("SiparisToplama2SevkEdilenStoklar")) || [];

      this.sevkEdilenStoklar = hamStoklar.map((s) => {
        const sevkEmriId = this.trimVal(s.VriVrR3 || s.VRI_VR_R3);
        const kod = this.trimVal(s.Code || s.KOD);
        const satir =
          this.anaSatirlar.find(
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
          WarehouseCode: this.trimVal(
            s.WarehouseCode || s.AMBCODE || (satir && satir.DEPOKOD) || "1200"
          ),
          AllocSysStatus: this.trimVal(s.AllocSysStatus || s.ALLOC_SYSSTATUS),
          AllocStatus: this.trimVal(s.AllocStatus || s.ALLOC_USTATUS),
          AllocNon: this.trimVal(s.AllocNon || s.ALLOC_NONMOVABL),
          AllocOrderType: this.trimVal(s.AllocOrderType || s.ALLOC_SIPTYPE),
          AllocDocType: this.trimVal(s.AllocDocType || s.ALLOC_EVRAKTYPE),
          AllocDocNo: this.trimVal(s.AllocDocNo || s.ALLOC_EVRAKNO),
          AllocOrderNo: this.trimVal(s.AllocOrderNo || s.ALLOC_SIPNO),
          AllocOrderArtNo: this.trimVal(s.AllocOrderArtNo || s.ALLOC_SIPARTNO),
          AllocMpNo: this.trimVal(s.AllocMpNo || s.ALLOC_MPSEVNO),
          AllocMpMustNo: this.trimVal(s.AllocMpMustNo || s.ALLOC_MPSARTNO),
          ArtNo: this.trimVal(satir && satir.ARTNO),
          Price: this.numVal(satir && (satir.OR_FIYAT || satir.PRICEUNIT)),
          VatRate: this.numVal(satir && satir.KDV),
          SevkEmriId: this.trimVal(
            (satir && satir.SEVKEMRIID) || s.VriVrR3 || s.VRI_VR_R3
          ),
          SevkEmriNo: this.trimVal(
            (satir && (satir.SEVKEMRINO || satir.SATIR_SEVKEMRINO)) ||
              s.SevkEmriNo
          ),
        };
      });

      this.anaSatirlar.forEach((satir) => {
        const sevkEmriId = this.trimVal(satir.SEVKEMRIID);
        const kod = this.trimVal(satir.KOD);
        const eslesenStoklar = this.sevkEdilenStoklar.filter(
          (s) =>
            this.trimVal(s.Code) === kod &&
            this.trimVal(s.VriVrR3) === sevkEmriId
        );
        const hesaplananHazirlanan = eslesenStoklar.reduce(
          (sum, s) => sum + Number(s.NewUnit || 0),
          0
        );

        satir.D7K_STOK_MIKTAR = hesaplananHazirlanan;
        satir.BU_SEVK_EMRI_MIKTAR = this.numVal(
          satir.BU_SEVK_EMRI_MIKTAR,
          satir.SIPARIS_MIKTARI
        );
        satir.BU_SEVK_EMRI_SEVK_EDILEN_MIKTAR = this.numVal(
          satir.BU_SEVK_EMRI_SEVK_EDILEN_MIKTAR,
          satir.BU_SEVK_EMRI_SEVK_EDILER_MIKTAR,
          satir.SEVK_MIKTARI
        );
        satir.GONDERILEBILIR_MIKTAR = this.numVal(
          satir.GONDERILEBILIR_MIKTAR,
          satir.BU_SEVK_EMRI_BAKIYE_MIKTAR
        );
        satir.YENI_SEVK_MIKTARI = this.numVal(
          satir.YENI_SEVK_MIKTARI,
          satir.D7K_STOK_MIKTAR,
          hesaplananHazirlanan
        );
        satir.BAKIYE_MIKTAR = Math.max(
          0,
          satir.GONDERILEBILIR_MIKTAR - satir.YENI_SEVK_MIKTARI
        );
        satir.ST_MIKTAR = this.numVal(satir.ST_MIKTAR, satir.STOK_MIKTAR);

        // Makroya gönderilecek stok alanları satıra bir kez yazılır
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
        satir.VriVrR3 = ilkStok
          ? ilkStok.VriVrR3
          : this.trimVal(satir.SEVKEMRIID);
        satir.VriNum1 = ilkStok ? ilkStok.VriNum1 : "";
        satir.VriNum2 = ilkStok ? ilkStok.VriNum2 : "";
        satir.Loc1 = ilkStok ? ilkStok.Loc1 : "";
        satir.Loc2 = ilkStok ? ilkStok.Loc2 : "";
        satir.Loc3 = ilkStok ? ilkStok.Loc3 : "";
        satir.Loc4 = ilkStok ? ilkStok.Loc4 : "";
        satir.Unit = hesaplananHazirlanan;
        satir.NewUnit = hesaplananHazirlanan;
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
        satir.SevkEmriNo = this.trimVal(
          satir.SEVKEMRINO || satir.SATIR_SEVKEMRINO
        );
        satir.StokSatirlari = eslesenStoklar;
      });

      const evrakMap = new Map();
      this.anaSatirlar.forEach((satir) => {
        const sevkEmriNo = this.trimVal(satir.SEVKEMRINO);
        if (!sevkEmriNo) return;

        if (!evrakMap.has(sevkEmriNo)) {
          evrakMap.set(sevkEmriNo, {
            ...satir,
            HazirlananMiktarToplam: 0,
          });
        }

        const evrak = evrakMap.get(sevkEmriNo);
        evrak.HazirlananMiktarToplam += Number(satir.YENI_SEVK_MIKTARI || 0);
      });

      this.evraklar = Array.from(evrakMap.values()).filter(
        (e) => Number(e.HazirlananMiktarToplam || 0) > 0
      );
    },

    sevkOlusturAc() {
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
      const sevkAdresi = this.trimVal(seciliEvraklar[0].SEVKADRESI);
      const tumuUyumlu = seciliEvraklar.every(
        (e) =>
          this.trimVal(e.CARIKODU) === cariKod &&
          this.trimVal(e.SEVKADRESI) === sevkAdresi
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
      this.popupSatirlar = this.anaSatirlar.filter((s) =>
        seciliSet.has(this.trimVal(s.SEVKEMRINO))
      );
      this.satirPopup = true;
    },

    sevkOlusturPopup() {
      if (!this.popupSatirlar.length) {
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
      const kaynak = this.popupSatirlar[0];
      if (!kaynak) {
        notify("Evrak bilgisi bulunamadı.", "warning", 2000);
        return;
      }

      const SatirBilgileri = this.popupSatirlar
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
        await this.satirVeEvrakYukle();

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
