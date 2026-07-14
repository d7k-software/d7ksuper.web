<template>
  <div id="siparis-toplama2-page">
    <div class="vx-row mb-2">
      <div class="vx-col w-full lg:w-2/12">
        <small>Depo</small>
        <vs-select
          autocomplete
          class="w-full"
          v-model="selectedDepo"
          width="100%"
        >
          <vs-select-item
            v-for="(item, index) in depolar"
            :key="index"
            :value="item"
            :text="depoText(item)"
          />
        </vs-select>
      </div>
      <div class="vx-col w-full lg:w-4/12">
        <small>Barkod Okutma</small>
        <vs-input
          ref="barcodeInput"
          placeholder="Barkod okutunuz..."
          v-model="barcode"
          class="w-full"
          :disabled="satirlar.length === 0"
          @keyup.enter="barkodIsle"
        />
      </div>
      <div class="vx-col w-full lg:w-2/12">
        <small>&nbsp;</small>
        <vs-button class="w-full" color="primary" @click="evrakSecAc">
          Evrak Seç
          <span v-if="seciliSevkEmriNolar.length > 0">
            ({{ seciliSevkEmriNolar.length }})
          </span>
        </vs-button>
      </div>
      <div class="vx-col w-full lg:w-2/12">
        <small>&nbsp;</small>
        <vs-button class="w-full" color="danger" @click="okutulanlarAc">
          Okutulanlar - {{ okutulanlar.length }}
        </vs-button>
      </div>
      <div class="vx-col w-full lg:w-2/12">
        <small>&nbsp;</small>
        <vs-button
          class="w-full"
          color="success"
          :disabled="okutulanlar.length === 0"
          @click="kaydet"
        >
          Kaydet
        </vs-button>
      </div>
    </div>

    <div class="vx-row">
      <div class="vx-col w-full">
        <div ref="gridWrapper">
          <DxDataGrid
            ref="satirGrid"
            :data-source="satirSource"
            :height="gridHeight"
            :word-wrap-enabled="true"
            :show-borders="true"
            :show-row-lines="true"
            :row-alternation-enabled="false"
            :allow-column-reordering="true"
            :allow-column-resizing="true"
            :column-auto-width="true"
            :remote-operations="false"
            column-resizing-mode="widget"
            :column-min-width="50"
            @row-prepared="onSatirRowPrepared"
            @row-updated="onSatirRowUpdated"
            @editing-start="onSatirEditingStart"
          >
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
            <DxEditing
              :allow-updating="true"
              :allow-adding="false"
              :allow-deleting="false"
              mode="cell"
            />

            <DxColumn
              :width="50"
              data-field="SIRANO"
              caption="Sıra"
              :allow-editing="false"
            />
            <DxColumn
              :width="45"
              data-field="ACIKKAPALI"
              caption="A/K"
              :allow-editing="false"
            />
            <DxColumn
              :width="120"
              data-field="EVRAKNO"
              caption="Evrak No"
              :allow-editing="false"
            />
            <DxColumn
              :width="120"
              data-field="SEVKEMRINO"
              caption="Sevk Emri"
              :allow-editing="false"
            />
            <DxColumn
              :width="80"
              data-field="ARTNO"
              caption="Art No"
              :allow-editing="false"
            />
            <DxColumn
              :width="120"
              data-field="KOD"
              caption="Stok Kodu"
              :allow-editing="false"
            />
            <DxColumn
              :min-width="180"
              data-field="AD"
              caption="Stok Adı"
              :allow-editing="false"
            />
            <DxColumn
              :width="110"
              data-field="BU_SEVK_EMRI_BAKIYE_MIKTAR"
              caption="Sipariş"
              alignment="right"
              format="#,##0.###"
              data-type="number"
              :allow-editing="false"
            />
            <DxColumn
              :width="110"
              data-field="D7K_STOK_MIKTAR"
              caption="Hazırlanan"
              alignment="right"
              format="#,##0.###"
              data-type="number"
              :allow-editing="false"
            />
            <DxColumn
              :width="110"
              data-field="BakiyeMiktari"
              caption="Bakiye"
              alignment="right"
              format="#,##0.###"
              data-type="number"
              :allow-editing="false"
            />
            <DxColumn
              :width="100"
              data-field="ST_MIKTAR"
              caption="Stok"
              alignment="right"
              format="#,##0.###"
              data-type="number"
              :allow-editing="false"
            />
            <DxColumn
              :width="110"
              data-field="OkutulanMiktari"
              caption="Okutulan"
              alignment="right"
              format="#,##0.###"
              data-type="number"
              cssClass="ColumnsAutomatic"
              :allow-editing="true"
            />
            <DxColumn
              :width="60"
              data-field="SF_SF_UNIT"
              caption="Birim"
              :allow-editing="false"
            />
          </DxDataGrid>
        </div>
      </div>
    </div>

    <!-- Evrak Seçim Popup -->
    <vs-popup
      fullscreen
      class="holamundo"
      title="Evrak Seçimi"
      :active.sync="evrakSecPopup"
    >
      <div class="vx-row mb-2">
        <div class="vx-col w-full lg:w-8/12">
          <vs-input placeholder="Ara..." v-model="evrakArama" class="w-full" />
        </div>
        <div class="vx-col w-full lg:w-4/12">
          <vs-button class="w-full" color="primary" @click="evrakSecOnayla">
            Seçilenleri Yükle
          </vs-button>
        </div>
      </div>
      <DxDataGrid
        ref="evrakGrid"
        :data-source="filtrelenmisEvraklar"
        height="55vh"
        :show-borders="true"
        :show-row-lines="true"
        :row-alternation-enabled="true"
        :allow-column-reordering="true"
        :allow-column-resizing="true"
        :column-auto-width="true"
        :remote-operations="false"
        :selected-row-keys="evrakSelectedKeys"
        key-expr="SEVKEMRINO"
        @selection-changed="onEvrakSelectionChanged"
      >
        <DxSelection mode="multiple" :allow-select-all="true" :width="40" />
        <DxPaging :enabled="true" />
        <DxPager
          :show-page-size-selector="true"
          :allowed-page-sizes="pageSizes"
        />
        <DxFilterRow :visible="true" />
        <DxColumn
          data-field="EVRAKNO"
          caption="Evrak No"
          :allow-editing="false"
        />
        <DxColumn
          :width="100"
          data-field="TARIH"
          caption="Tarih"
          :allow-editing="false"
        />
        <DxColumn data-field="CARIAD" caption="Cari" :allow-editing="false" />
        <DxColumn
          data-field="SEVKEMRINO"
          caption="Sevk Emri"
          :allow-editing="false"
        />
        <DxColumn
          data-field="SEVKADRESI"
          caption="Sevk Adresi"
          :allow-editing="false"
        />
      </DxDataGrid>
    </vs-popup>

    <!-- Stok Seçim Popup (birden fazla barkod sonucu) -->
    <vs-popup
      fullscreen
      class="holamundo"
      title="Stok Seçiniz"
      :active.sync="stokSecimPopup"
    >
      <DxDataGrid
        :data-source="stokSecimListesi"
        height="50vh"
        :show-borders="true"
        :show-row-lines="true"
        :column-auto-width="true"
        @row-click="onStokSecimRowClick"
      >
        <DxPaging :enabled="true" />
        <DxColumn data-field="KOD" caption="Kod" />
        <DxColumn data-field="AD" caption="Ad" />
        <DxColumn data-field="SERINO" caption="Seri No" />
        <DxColumn data-field="LOTNUMBER" caption="Lot No" />
        <DxColumn
          data-field="SF_MIKTAR"
          caption="Miktar"
          format="#,##0.###"
          alignment="right"
        />
        <DxColumn data-field="BR" caption="Birim" :width="70" />
      </DxDataGrid>
    </vs-popup>

    <!-- Satır Seçim Popup (aynı stok birden fazla satırda) -->
    <vs-popup
      fullscreen
      class="holamundo"
      title="Satır Seçiniz"
      :active.sync="satirSecimPopup"
    >
      <DxDataGrid
        :data-source="satirSecimListesi"
        height="50vh"
        :show-borders="true"
        :show-row-lines="true"
        :column-auto-width="true"
        @row-click="onSatirSecimRowClick"
      >
        <DxPaging :enabled="true" />
        <DxColumn :width="50" data-field="SIRANO" caption="Sıra" />
        <DxColumn data-field="EVRAKNO" caption="Evrak No" />
        <DxColumn data-field="SEVKEMRINO" caption="Sevk Emri" />
        <DxColumn data-field="AD" caption="Stok Adı" />
        <DxColumn
          data-field="BU_SEVK_EMRI_BAKIYE_MIKTAR"
          caption="Sipariş"
          format="#,##0.###"
          alignment="right"
        />
        <DxColumn
          data-field="BakiyeMiktari"
          caption="Bakiye"
          format="#,##0.###"
          alignment="right"
        />
        <DxColumn
          data-field="OkutulanMiktari"
          caption="Okutulan"
          format="#,##0.###"
          alignment="right"
        />
      </DxDataGrid>
    </vs-popup>

    <!-- Okutulanlar Popup -->
    <vs-popup
      fullscreen
      class="holamundo"
      title="Okutulan Stoklar"
      :active.sync="okutulanlarPopup"
    >
      <DxDataGrid
        :data-source="okutulanlar"
        height="55vh"
        :show-borders="true"
        :show-row-lines="true"
        :column-auto-width="true"
        key-expr="_id"
      >
        <DxPaging :enabled="true" />
        <DxColumn data-field="KOD" caption="Kod" />
        <DxColumn data-field="AD" caption="Ad" />
        <DxColumn caption="Seri No" :calculate-cell-value="okutulanSeriNo" />
        <DxColumn
          caption="Miktar"
          :calculate-cell-value="okutulanMiktar"
          format="#,##0.###"
          alignment="right"
        />
        <DxColumn
          caption="Birim"
          :calculate-cell-value="okutulanBirim"
          :width="70"
        />
        <DxColumn :width="80" caption="İşlem" cell-template="silTemplate" />
        <template #silTemplate="{ data }">
          <vs-button
            size="small"
            color="danger"
            type="filled"
            @click="okutulanSil(data.data)"
          >
            Sil
          </vs-button>
        </template>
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
  DxEditing,
  DxPaging,
} from "devextreme-vue/data-grid";
import notify from "devextreme/ui/notify";
import DataSource from "devextreme/data/data_source";
import ArrayStore from "devextreme/data/array_store";
import etiketServisi from "../../etiketServisi.js";
import {
  setupContentAreaHeight,
  teardownContentAreaHeight,
  updateContentHeight,
} from "../dinamicviewer/dinamicContentHeight.js";

let okutulanIdCounter = 0;

export default {
  name: "siparis-toplama2",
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
    DxEditing,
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
      depolar: [],
      selectedDepo: null,
      anaListe: [],
      evraklar: [],
      satirlar: [],
      satirSource: new DataSource({
        store: new ArrayStore({
          data: [],
          key: "_rowKey",
        }),
      }),
      okutulanlar: [],
      sevkEdilenStoklar: [],
      seciliSevkEmriNolar: [],
      barcode: "",
      evrakSecPopup: false,
      stokSecimPopup: false,
      satirSecimPopup: false,
      okutulanlarPopup: false,
      evrakArama: "",
      evrakSelectedKeys: [],
      stokSecimListesi: [],
      satirSecimListesi: [],
      bekleyenStok: null,
    };
  },
  computed: {
    filtrelenmisEvraklar() {
      const arama = (this.evrakArama || "").trim().toLowerCase();
      if (!arama) return this.evraklar;
      return this.evraklar.filter((e) => {
        const alanlar = [
          e.EVRAKNO,
          e.TARIH,
          e.CARIAD,
          e.SEVKEMRINO,
          e.SEVKADRESI,
          e.CARIKODU,
          e.D7KTEXT01,
        ];
        return alanlar.some(
          (a) => a != null && String(a).toLowerCase().includes(arama)
        );
      });
    },
  },
  created() {
    this.sayfayiYukle();
    etiketServisi.evrakSec(
      "",
      "GetStok25E",
      "GetStok25T",
      "",
      "GetStok25T",
      "pasif",
      "72"
    );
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
    depoText(item) {
      if (!item) return "";
      const kod = item.KOD || "";
      const ad = item.AD || item.KodAd || "";
      return ad ? `${kod} - ${ad}` : kod;
    },

    trimVal(v) {
      return (v == null ? "" : String(v)).trim();
    },

    calcBakiyeMiktari(satir, okutulanOverride) {
      const okutulan =
        okutulanOverride != null
          ? okutulanOverride
          : Number(satir.OkutulanMiktari || 0);
      const bakiye =
        Number(satir.GONDERILEBILIR_MIKTAR || 0) -
        Number(satir.D7K_STOK_MIKTAR || 0) -
        okutulan;
      return Math.max(0, bakiye);
    },

    getMaxOkutulanMiktari(satir) {
      return Math.max(
        0,
        Number(satir.GONDERILEBILIR_MIKTAR || 0) -
          Number(satir.D7K_STOK_MIKTAR || 0)
      );
    },

    enrichSatir(satir) {
      const okutulan = this.getSatirOkutulanToplami(satir);
      satir.OkutulanMiktari = okutulan;
      satir.BakiyeMiktari = this.calcBakiyeMiktari(satir, okutulan);
      satir.ACIKKAPALI = satir.BakiyeMiktari <= 0 ? "K" : "A";
      satir._rowKey = `${this.trimVal(satir.SEVKEMRIID)}|${this.trimVal(
        satir.KOD
      )}|${this.trimVal(satir.ARTNO)}`;
      return satir;
    },

    getSatirOkutulanToplami(satir) {
      const sevkEmriId = this.trimVal(satir.SEVKEMRIID);
      const kod = this.trimVal(satir.KOD);
      return this.okutulanlar
        .filter(
          (o) =>
            this.trimVal(o.SEVKEMRIID) === sevkEmriId &&
            this.trimVal(o.KOD) === kod
        )
        .reduce((sum, o) => sum + Number((o.Stok && o.Stok.NewUnit) || 0), 0);
    },

    satirlariGuncelle() {
      this.satirlar = this.satirlar.map((s) => this.enrichSatir({ ...s }));
      this.satirSource = new DataSource({
        store: new ArrayStore({
          data: this.satirlar,
          key: "_rowKey",
        }),
      });
    },

    satirlariYukle(yeniSatirlar) {
      this.satirlar = yeniSatirlar.map((s) => this.enrichSatir({ ...s }));
      this.satirSource = new DataSource({
        store: new ArrayStore({
          data: this.satirlar,
          key: "_rowKey",
        }),
      });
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

    async sayfayiYukle() {
      this.$vs.loading();
      try {
        const depolar = await this.queryData("SiparisToplama2Depolar");
        this.depolar = Array.isArray(depolar) ? depolar : [];
        const varsayilan = this.depolar.find((d) => Number(d.VARSAYILAN) === 1);
        if (varsayilan) this.selectedDepo = varsayilan;
      } catch (error) {
        this.hataGoster(error);
      } finally {
        this.$vs.loading.close();
      }
    },

    async evraklariYukle() {
      const liste = await this.queryData("SiparisToplama2Evraklar");
      this.anaListe = (Array.isArray(liste) ? liste : []).map((s) => ({
        ...s,
        OkutulanMiktari: 0,
      }));

      this.sevkEdilenStoklar =
        (await this.queryData("SiparisToplama2SevkEdilenStoklar")) || [];

      this.anaListe.forEach((satir) => {
        const sevkEmriId = this.trimVal(satir.SEVKEMRIID);
        const kod = this.trimVal(satir.KOD);
        satir.D7K_STOK_MIKTAR = this.sevkEdilenStoklar
          .filter(
            (s) =>
              this.trimVal(s.Code || s.KOD) === kod &&
              this.trimVal(s.VriVrR3 || s.VRI_VR_R3) === sevkEmriId
          )
          .reduce((sum, s) => sum + Number(s.Unit || s.SF_MIKTAR || 0), 0);
        this.enrichSatir(satir);
      });

      const bakiyeliNolar = new Set(
        this.anaListe
          .filter((s) => s.BakiyeMiktari > 0 && this.trimVal(s.SEVKEMRINO))
          .map((s) => this.trimVal(s.SEVKEMRINO))
      );

      const evrakMap = new Map();
      this.anaListe.forEach((s) => {
        const no = this.trimVal(s.SEVKEMRINO);
        if (no && bakiyeliNolar.has(no) && !evrakMap.has(no)) {
          evrakMap.set(no, { ...s });
        }
      });
      this.evraklar = Array.from(evrakMap.values());
    },

    async evrakSecAc() {
      if (!this.selectedDepo) {
        notify("Lütfen önce depo seçiniz.", "warning", 2000);
        return;
      }
      this.$vs.loading();
      try {
        await this.evraklariYukle();
        this.evrakArama = "";
        this.evrakSelectedKeys = [...this.seciliSevkEmriNolar];
        this.evrakSecPopup = true;
      } catch (error) {
        this.hataGoster(error);
      } finally {
        this.$vs.loading.close();
      }
    },

    onEvrakSelectionChanged(e) {
      this.evrakSelectedKeys = e.selectedRowKeys || [];
    },

    async evrakSecOnayla() {
      if (!this.selectedDepo) {
        notify("Lütfen önce depo seçiniz.", "warning", 2000);
        return;
      }
      if (!this.evrakSelectedKeys.length) {
        notify("Lütfen en az bir evrak seçiniz.", "warning", 2000);
        return;
      }

      this.seciliSevkEmriNolar = [...this.evrakSelectedKeys];
      const seciliSet = new Set(
        this.seciliSevkEmriNolar.map((n) => this.trimVal(n))
      );

      this.satirlariYukle(
        this.anaListe.filter((s) => seciliSet.has(this.trimVal(s.SEVKEMRINO)))
      );

      this.evrakSecPopup = false;
      notify(`${this.satirlar.length} satır yüklendi.`, "success", 1500);
    },

    normalizeStockItem(item) {
      return {
        QrId: item.QrId || item.QRID || item.qrId || "",
        Code: item.Code || item.KOD || item.code || "",
        Name: item.Name || item.AD || item.name || "",
        FoCode: item.FoCode || item.FOKOD || "",
        LotNo: item.LotNo || item.LOTNUMBER || item.LOTNO || "",
        SeriNo: item.SeriNo || item.SERINO || "",
        VriRecipe: item.VriRecipe || item.VRI_RECIPE || "",
        VriVrC: item.VriVrC || item.VRI_VR_C || "",
        VriVrR1: item.VriVrR1 || item.VRI_VR_R1 || "",
        VriVrR2: item.VriVrR2 || item.VRI_VR_R2 || "",
        VriVrR3: item.VriVrR3 || item.VRI_VR_R3 || "",
        VriNum1: item.VriNum1 || item.VRI_NUM1 || "",
        VriNum2: item.VriNum2 || item.VRI_NUM2 || "",
        Loc1: item.Loc1 || item.LOC1 || item.L1 || "",
        Loc2: item.Loc2 || item.LOC2 || item.L2 || "",
        Loc3: item.Loc3 || item.LOC3 || item.L3 || "",
        Loc4: item.Loc4 || item.LOC4 || item.L4 || "",
        AllocSysStatus: item.AllocSysStatus || "",
        AllocStatus: item.AllocStatus || "",
        AllocNon: item.AllocNon || "",
        AllocOrderType: item.AllocOrderType || "",
        AllocDocType: item.AllocDocType || "",
        AllocDocNo: item.AllocDocNo || "",
        AllocOrderNo: item.AllocOrderNo || "",
        AllocOrderArtNo: item.AllocOrderArtNo || "",
        AllocMpNo: item.AllocMpNo || "",
        AllocMpMustNo: item.AllocMpMustNo || "",
        WarehouseCode: item.WarehouseCode || item.AMBCODE || "",
        UnitType: item.UnitType || item.BR || item.SF_UNIT || "",
        Unit: Number(item.Unit != null ? item.Unit : item.SF_MIKTAR || 0),
        NewUnit: Number(
          item.NewUnit != null
            ? item.NewUnit
            : item.Unit != null
            ? item.Unit
            : item.SF_MIKTAR || 0
        ),
        _raw: item,
      };
    },

    async barkodIsle() {
      if (!this.trimVal(this.barcode)) return;

      if (!this.selectedDepo) {
        notify("Lütfen önce depo seçiniz.", "warning", 2000);
        this.barcode = "";
        return;
      }
      if (!this.satirlar.length) {
        notify("Lütfen önce evrak seçiniz.", "warning", 2000);
        this.barcode = "";
        return;
      }

      let barkodDeger = this.trimVal(this.barcode).replace(/\r\n/g, "");
      barkodDeger = barkodDeger.replace(/\*/g, "-");
      this.barcode = "";

      this.$vs.loading();
      try {
        const depoKod = this.trimVal(this.selectedDepo.KOD);
        const sonuclar = await this.queryData(
          "SiparisToplama2BarkodCikis",
          depoKod,
          barkodDeger
        );

        let stoklar = (Array.isArray(sonuclar) ? sonuclar : []).map((s) =>
          this.normalizeStockItem(s)
        );

        stoklar.forEach((stock) => {
          const okutulanToplam = this.okutulanlar
            .filter(
              (o) =>
                this.trimVal(o.Stok && o.Stok.QrId) === this.trimVal(stock.QrId)
            )
            .reduce(
              (sum, o) => sum + Number((o.Stok && o.Stok.NewUnit) || 0),
              0
            );
          stock.Unit -= okutulanToplam;
        });

        const uygunStoklar = stoklar.filter((s) => s.Unit > 0);

        if (!uygunStoklar.length) {
          notify("Stok bulunamadı.", "warning", 2000);
          return;
        }

        if (uygunStoklar.length === 1) {
          await this.stokSec(uygunStoklar[0]);
          return;
        }

        this.bekleyenStok = null;
        this.stokSecimListesi = uygunStoklar.map((s) => ({
          KOD: s.Code,
          AD: s.Name,
          SERINO: s.SeriNo,
          AMBCODE: s.WarehouseCode,
          LOTNUMBER: s.LotNo,
          SF_MIKTAR: s.Unit,
          BR: s.UnitType,
          _stok: s,
        }));
        this.stokSecimPopup = true;
      } catch (error) {
        this.hataGoster(error);
      } finally {
        this.$vs.loading.close();
        this.$nextTick(() => {
          const input = this.$refs.barcodeInput;
          if (input && input.$el) {
            const el = input.$el.querySelector("input");
            if (el) el.focus();
          }
        });
      }
    },

    onStokSecimRowClick(e) {
      if (!e.data || !e.data._stok) return;
      this.stokSecimPopup = false;
      this.stokSec(e.data._stok);
    },

    async stokSec(stokItem) {
      const kod = this.trimVal(stokItem.Code);

      const eslesenSatirlar = this.satirlar.filter(
        (s) => this.trimVal(s.KOD) === kod
      );

      if (!eslesenSatirlar.length) {
        notify(
          "Aradığınız stok kodu sipariş satırlarında bulunamadığı için eklenmedi.",
          "warning",
          3000
        );
        return;
      }

      const adaySatirlar = eslesenSatirlar.filter((s) => s.BakiyeMiktari > 0);
      if (!adaySatirlar.length) {
        notify("Bu stok kodu için okutulacak bakiye kalmadı.", "warning", 2000);
        return;
      }

      this.bekleyenStok = stokItem;
      this.satirSecimListesi = adaySatirlar.map((s) => ({ ...s }));
      this.satirSecimPopup = true;
    },

    onSatirSecimRowClick(e) {
      if (!e.data || !this.bekleyenStok) return;
      this.satirSecimPopup = false;
      this.okutmaEkle(this.bekleyenStok, e.data);
      this.bekleyenStok = null;
    },

    async okutmaEkle(stokItem, satir) {
      const bakiye = satir.BakiyeMiktari;
      if (bakiye <= 0) {
        notify("Bu satır için okutulacak bakiye kalmadı.", "warning", 2000);
        return;
      }

      const maxOkutulacak = Math.min(stokItem.Unit, bakiye);
      if (maxOkutulacak <= 0) {
        notify("Bu barkod için okutulacak miktar kalmadı.", "warning", 2000);
        return;
      }

      const stok = {
        ...stokItem,
        Unit: maxOkutulacak,
        NewUnit: maxOkutulacak,
      };

      okutulanIdCounter += 1;
      this.okutulanlar.push({
        _id: okutulanIdCounter,
        Stok: stok,
        ARTNO: satir.ARTNO || "",
        EVRAKNO: satir.EVRAKNO || "",
        KOD: satir.KOD || "",
        AD: satir.AD || "",
        SEVKEMRIID: satir.SEVKEMRIID || "",
        SEVKEMRINO: satir.SEVKEMRINO || satir.SATIR_SEVKEMRINO || "",
        OR_FIYAT: satir.OR_FIYAT || 0,
        KDV: satir.KDV || 0,
        CARIKODU: satir.CARIKODU || "",
        CARIAD: satir.CARIAD || "",
      });

      this.satirlariGuncelle();
      notify("Stok okutuldu.", "success", 1500);
    },

    onSatirRowPrepared(e) {
      if (e.rowType === "data" && Number(e.data.OkutulanMiktari) > 0) {
        e.rowElement.style.backgroundColor = "#d6ebff";
      }
    },

    onSatirEditingStart(e) {
      if (e.column && e.column.dataField === "OkutulanMiktari") {
        if (Number(e.data.OkutulanMiktari) <= 0) {
          e.cancel = true;
        }
      }
    },

    onSatirRowUpdated(e) {
      const satir = e.data;
      const yeniMiktar = Number(satir.OkutulanMiktari || 0);
      const maxMiktar = this.getMaxOkutulanMiktari(satir);

      if (yeniMiktar < 0) {
        notify("Miktar sıfırdan küçük olamaz.", "warning", 2000);
        this.satirlariGuncelle();
        return;
      }
      if (yeniMiktar === 0) {
        this.okutulanlar = this.okutulanlar.filter(
          (o) =>
            !(
              this.trimVal(o.SEVKEMRIID) === this.trimVal(satir.SEVKEMRIID) &&
              this.trimVal(o.KOD) === this.trimVal(satir.KOD)
            )
        );
        this.satirlariGuncelle();
        return;
      }

      if (yeniMiktar > maxMiktar) {
        notify(
          `Miktar en fazla ${maxMiktar.toLocaleString("tr-TR")} olabilir.`,
          "warning",
          2000
        );
        this.satirlariGuncelle();
        return;
      }

      const eslesenler = this.okutulanlar.filter(
        (o) =>
          this.trimVal(o.SEVKEMRIID) === this.trimVal(satir.SEVKEMRIID) &&
          this.trimVal(o.KOD) === this.trimVal(satir.KOD)
      );

      if (!eslesenler.length) {
        this.satirlariGuncelle();
        return;
      }

      if (eslesenler.length === 1) {
        eslesenler[0].Stok.NewUnit = yeniMiktar;
        eslesenler[0].Stok.Unit = yeniMiktar;
      } else {
        const ilk = eslesenler[0];
        ilk.Stok.NewUnit = yeniMiktar;
        ilk.Stok.Unit = yeniMiktar;
        for (let i = 1; i < eslesenler.length; i++) {
          const idx = this.okutulanlar.indexOf(eslesenler[i]);
          if (idx >= 0) this.okutulanlar.splice(idx, 1);
        }
      }

      this.satirlariGuncelle();
    },

    okutulanlarAc() {
      if (!this.okutulanlar.length) {
        notify("Okutulan kayıt bulunamadı.", "warning", 2000);
        return;
      }
      this.okutulanlarPopup = true;
    },

    okutulanSeriNo(row) {
      return (row.Stok && row.Stok.SeriNo) || "";
    },

    okutulanMiktar(row) {
      return Number((row.Stok && row.Stok.NewUnit) || 0);
    },

    okutulanBirim(row) {
      return (row.Stok && row.Stok.UnitType) || "";
    },

    okutulanSil(item) {
      const idx = this.okutulanlar.findIndex((o) => o._id === item._id);
      if (idx >= 0) {
        this.okutulanlar.splice(idx, 1);
        this.okutulanlar = [...this.okutulanlar];
        this.satirlariGuncelle();
        notify("Kayıt silindi.", "success", 1500);
      }
      if (!this.okutulanlar.length) {
        this.okutulanlarPopup = false;
      }
    },

    async kaydet() {
      if (!this.okutulanlar.length) {
        notify(
          "Kaydetmek için en az bir okutma bulunmalıdır.",
          "warning",
          2000
        );
        return;
      }
      if (!this.selectedDepo || !this.trimVal(this.selectedDepo.KOD)) {
        notify("Depo bilgisi bulunamadı.", "warning", 2000);
        return;
      }

      const jsonmodel = {
        DEPOKOD: this.trimVal(this.selectedDepo.KOD),
        ITEMS: this.okutulanlar.map((o) => {
          const { _id, ...rest } = o;
          return rest;
        }),
      };

      this.$vs.loading();
      try {
        const request = {
          FunctionName: "d7kRun",
          MacroName: "D7KSUP007",
          JsonParams: JSON.stringify(jsonmodel),
          MacroKey: "SiparisToplama2Kaydet",
        };

        const response = await this.$http.post("Com/RunMacroWithAuth", request);

        if (!response.data.succeeded) {
          this.$vs.dialog({
            color: "danger",
            title: "Hata",
            text: response.data.message || "Kayıt işlemi başarısız.",
            acceptText: "Kapat",
          });
          return;
        }

        const cevap = JSON.parse(response.data.data);
        if (!cevap || !cevap.result) {
          this.$vs.dialog({
            color: "danger",
            title: "Hata",
            text: (cevap && cevap.message) || "Kayıt işlemi başarısız.",
            acceptText: "Kapat",
          });
          return;
        }

        this.okutulanlar = [];
        this.okutulanlarPopup = false;
        this.seciliSevkEmriNolar = [];
        this.satirlar = [];
        this.satirSource = new DataSource({
          store: new ArrayStore({ data: [], key: "_rowKey" }),
        });
        await this.evraklariYukle();

        this.$vs.notify({
          title: "Başarılı",
          text: cevap.message || "İşlem başarılı.",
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
