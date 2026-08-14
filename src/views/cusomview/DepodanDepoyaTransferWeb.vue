<template>
  <div id="depodan-depoya-transfer-page">
    <div class="vx-row">
      <div class="vx-col w-full lg:w-2/12">
        <label
          class="kriter-label"
          :class="{ 'kriter-label-error': isKriterLabelError('verenDepo') }"
        >Veren Depolar</label>
        <div class="kriter-input-wrap kriter-select-wrap">
          <vs-select
            autocomplete
            class="selectExample kriter-select"
            v-model="verenDepo"
            width="100%"
          >
            <vs-select-item
              :key="index"
              :value="item"
              :text="item.KOD + ' - ' + item.AD"
              v-for="(item, index) in verendepolar"
            />
          </vs-select>
          <button
            v-if="hasDepoKriter(verenDepo)"
            type="button"
            class="kriter-clear-btn"
            title="Temizle"
            @click="clearKriter('verenDepo')"
          >
            ×
          </button>
        </div>
      </div>
      <div class="vx-col w-full lg:w-2/12">
        <label
          class="kriter-label"
          :class="{ 'kriter-label-error': isKriterLabelError('alanDepo') }"
        >Alan Depolar</label>
        <div class="kriter-input-wrap kriter-select-wrap">
          <vs-select
            autocomplete
            class="selectExample kriter-select"
            v-model="alanDepo"
            width="100%"
          >
            <vs-select-item
              :key="index"
              :value="item"
              :text="item.KOD + ' - ' + item.AD"
              v-for="(item, index) in alandepolar"
            />
          </vs-select>
          <button
            v-if="hasDepoKriter(alanDepo)"
            type="button"
            class="kriter-clear-btn"
            title="Temizle"
            @click="clearKriter('alanDepo')"
          >
            ×
          </button>
        </div>
      </div>
      <div class="vx-col w-full lg:w-4/12" v-if="barkodOkumaAcik == 'Evet'">
        <label v-if="barkodOkumaAcik == 'Evet'" class="kriter-label"
        >Barkod Okutma ( Depo Seçimi Zorunlu )</label>
        <div class="kriter-input-wrap kriter-input-wrap--icon">
          <vs-input
            placeholder="Barkod"
            v-model="barcodeCode"
            icon="menu"
            class="w-full kriter-input"
            @input="listele('BARKOD')"
          />
          <button
            v-if="hasTextKriter(barcodeCode)"
            type="button"
            class="kriter-clear-btn"
            title="Temizle"
            @click="clearKriter('barcodeCode')"
          >
            ×
          </button>
        </div>
      </div>
    </div>
    <div class="vx-row" style="margin-top: 10px">
      <div class="vx-col w-full">
        <div ref="gridWrapper">
        <DxDataGrid
          ref="mainGrid"
          :data-source="dataSource"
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
          @row-updated="fazlaGonderme"
          @selection-changed="onSelectionChanged"
          @toolbar-preparing="onToolbarPreparing"
        >
          <DxSelection mode="multiple" :allowSelectAll="true" :width="40" />
          <DxPaging :enabled="true" />

          <DxPager
            :show-page-size-selector="true"
            :allowed-page-sizes="pageSizes"
            :show-info="true"
          />
          <DxColumnFixing :enabled="true" />
          <DxColumnChooser :enabled="true" />
          <DxGroupPanel :visible="true" />
          <DxHeaderFilter :visible="true" />
          <DxFilterRow :visible="true" />
          <DxFilterPanel :visible="true" />
          <DxGrouping :auto-expand-all="true" />
          <DxExport :enabled="true" :allow-export-selected-data="true" />
          <DxEditing
            :allow-updating="true"
            :allow-adding="false"
            :allow-deleting="false"
            :allow-editing="true"
            mode="cell"
          />
          <DxColumn data-field="KOD" caption="Stok Kod" :allow-editing="false" />
          <DxColumn data-field="AD" caption="Stok Ad" :allow-editing="false" />
          <DxColumn data-field="SERINO" caption="Seri No" :allow-editing="false" />

          <DxColumn data-field="LOTNUMBER" caption="Lot No" :allow-editing="false" />

          <DxColumn
            data-field="SF_MIKTAR"
            caption="Stok Miktar"
            format="#,##0.###"
            data-type="number"
            :allow-editing="false"
            :visible="false"
          />

          <DxColumn
            data-field="NW_MIKTAR"
            caption="Stok Miktarı"
            format="#,##0.###"
            data-type="number"
            :allow-editing="true"
            cssClass="ColumnsAutomatic"
          />

          <DxColumn data-field="SF_UNIT" caption="Birim" :allow-editing="false" />

          <DxColumn
            caption="İşlemler"
            :width="100"
            :allow-editing="false"
            :allow-sorting="false"
            :allow-filtering="false"
            cell-template="islemlerTemplate"
          />

          <template #islemlerTemplate="{ data }">
            <vx-tooltip text="Birim Dönüşüm">
              <vs-button
                radius
                size="small"
                color="primary"
                type="filled"
                icon-pack="feather"
                icon="icon-refresh-cw"
                @click="openBirimDonusum(data.data)"
              />
            </vx-tooltip>
          </template>
        </DxDataGrid>
        </div>
      </div>
    </div>

    <!-- Birim Dönüşüm Popup -->
    <vs-popup
      title="Birim Dönüşüm"
      :active.sync="birimDonusumPopup"
    >
      <div style="min-width: 520px; max-width: 90vw">
        <div
          v-if="birimDonusumRow"
          style="margin-bottom: 12px; font-weight: 600; color: #1e293b"
        >
          {{ birimDonusumRow.KOD }} - {{ birimDonusumRow.AD }}
        </div>

        <div
          v-if="birimDonusumList.length === 0"
          style="color: #64748b; padding: 12px 0"
        >
          Tanımlı birim dönüşüm bulunamadı.
        </div>

        <div
          v-for="(birim, index) in birimDonusumList"
          :key="index"
          style="
            border: 1px solid #e2e8f0;
            border-radius: 8px;
            padding: 12px;
            margin-bottom: 10px;
            background: #fafafa;
            display: flex;
            align-items: center;
            gap: 12px;
          "
        >
          <div style="flex: 1; min-width: 0">
            <div style="font-size: 12px; color: #64748b">Birim Adı</div>
            <div style="font-weight: 600">{{ birim.BIRIMAD || "-" }}</div>
            <div style="font-size: 12px; color: #64748b; margin-top: 6px">
              Dönüşüm
            </div>
            <div style="font-weight: 600; color: #475569">
              {{ birim.DONUSUMACIKLAMA || "-" }}
            </div>
          </div>
          <div style="width: 140px">
            <vs-input
              v-model.number="birim.NEWMIKTAR"
              class="w-full"
              type="number"
              @input="hesaplaToplamAnaBirim"
            />
          </div>
        </div>

        <div
          style="
            border: 1px solid #e2e8f0;
            border-radius: 8px;
            padding: 12px;
            margin-top: 8px;
            display: flex;
            justify-content: space-between;
            align-items: center;
            background: #fff;
          "
        >
          <span style="font-weight: 600">Toplam Miktar</span>
          <span style="font-weight: 700; color: #ea5455">
            {{ formatMiktar(toplamAnaBirim) }} {{ anaBirimKod }}
          </span>
        </div>

        <div
          style="display: flex; justify-content: flex-end; gap: 8px; margin-top: 14px"
        >
          <vs-button color="danger" type="border" @click="birimDonusumPopup = false">
            Vazgeç
          </vs-button>
          <vs-button color="primary" @click="birimDonusumKaydet">
            Kaydet
          </vs-button>
        </div>
      </div>
    </vs-popup>

    <vs-popup
      class="holamundo"
      title="Depodan Depoya Gönderilecekler"
      height="auto"
      :active.sync="popupDetail"
    >
      <div class="vx-row">
        <div class="vx-col w-full lg:w-6/12">
          <label>Veren Depo - {{verenDepo.KOD}}</label>
          <vs-input v-model="verenDepo.AD" disabled class="w-full" style="color:red" />
        </div>

        <div class="vx-col w-full lg:w-6/12">
          <label>Alan Depo - {{alanDepo.KOD}}</label>
          <vs-input v-model="alanDepo.AD" disabled class="w-full" style="color:red" />
        </div>
      </div>

      <div class="vx-row" style="margin-top:10px">
        <div class="vx-col w-full">
          <DxDataGrid
            :data-source="sendSource"
            height="600px"
            :word-wrap-enabled="true"
            :show-borders="true"
            :show-row-lines="true"
            :row-alternation-enabled="false"
            :allow-column-reordering="true"
            :allow-column-resizing="true"
            :column-auto-width="true"
            :remote-operations="false"
            :column-min-width="50"
          >
            <DxPaging :enabled="false" />

            <DxPager
              :show-page-size-selector="false"
              :allowed-page-sizes="pageSizes"
              :show-info="true"
            />
            <DxColumnFixing :enabled="false" />
            <DxColumnChooser :enabled="false" />
            <DxGroupPanel :visible="false" />
            <DxHeaderFilter :visible="false" />
            <DxFilterRow :visible="false" />
            <DxFilterPanel :visible="false" />
            <DxGrouping :auto-expand-all="false" />
            <DxExport :enabled="true" :allow-export-selected-data="true" />
            <DxEditing
              :allow-updating="false"
              :allow-adding="false"
              :allow-deleting="false"
              :allow-editing="false"
            />
            <DxColumn :width="90" data-field="KOD" caption="Stok Kod" :allow-editing="false" />
            <DxColumn data-field="AD" caption="Stok Ad" :allow-editing="false" />
            <DxColumn :width="135" data-field="SERINO" caption="Seri No" :allow-editing="false" />
            <DxColumn :width="130" data-field="LOTNUMBER" caption="Lot No" :allow-editing="false" />
            <DxColumn
              :width="125"
              data-field="NW_MIKTAR"
              caption="Stok Miktarı"
              format="#,##0.###"
              data-type="number"
              :allow-editing="false"
              cssClass="ColumnsAutomatic"
            />
            <DxColumn :width="70" data-field="SF_UNIT" caption="Birim" :allow-editing="false" />
          </DxDataGrid>
        </div>
      </div>
      <div class="vx-row" style="margin-top:10px">
        <div class="vx-col w-full lg:w-10/12"></div>
        <div class="vx-col w-full lg:w-2/12">
          <vs-button class="w-full" color="success" @click="sendData()">GÖNDER</vs-button>
        </div>
      </div>
    </vs-popup>
  </div>
</template>
<script>
import {
  DxDataGrid,
  DxColumn,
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
  DxEditing,
  DxLookup,
  DxForm,
  DxPaging,
  DxSearchPanel,
  DxFilterBuilderPopup,
  DxScrolling,
  DxRequiredRule,
  DxEmailRule,
  DxPatternRule,
  DxAsyncRule,
  DxTotalItem,
  DxSummary,
  DxGroupItem
} from "devextreme-vue/data-grid";
import moment from "moment";
import { BTabs, BTab } from "bootstrap-vue";
import DxButton from "devextreme-vue/button";
import DxCheckBox from "devextreme-vue/check-box";
import { DxItem } from "devextreme-vue/form";
import DataSource from "devextreme/data/data_source";
import ArrayStore from "devextreme/data/array_store";
import DatePicker from "vue2-datepicker";
import DxDateBox from "devextreme-vue/date-box";
import { DxPopup } from "devextreme-vue/popup";
import { DxScrollView } from "devextreme-vue/scroll-view";
import * as lang from "vuejs-datepicker/src/locale";

import etiketServisi from "../../etiketServisi.js";
import {
  setupContentAreaHeight,
  teardownContentAreaHeight,
  updateContentHeight,
} from "../dinamicviewer/dinamicContentHeight";
var emitter = require("tiny-emitter/instance");
export default {
  components: {
    DxGroupItem,
    BTabs,
    BTab,
    DxDataGrid,
    DxColumn,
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
    DxEditing,
    DxPopup,
    DxLookup,
    DxForm,
    DxPaging,
    DxSearchPanel,
    DxFilterBuilderPopup,
    DxScrolling,
    DxRequiredRule,
    DxEmailRule,
    DxPatternRule,
    DxAsyncRule,
    ArrayStore,
    DataSource,
    DxItem,
    DxButton,
    moment,
    DxCheckBox,
    DxScrollView,
    DxDateBox,
    DxSummary,
    DxTotalItem,
    DatePicker
  },
  data() {
    return {
      filterBuilderPopupPosition: {
        of: window,
        at: "top",
        my: "top",
        offset: { y: 10 }
      },
      pageSizes: [50, 100, 200, 500],
      gridHeight: 400,
      dataSource: new DataSource({
        store: new ArrayStore({
          data: null,
          key: "ID"
        })
      }),
      sendSource: new DataSource({
        store: new ArrayStore({
          data: null,
          key: "ID"
        })
      }),
      popupDetail: false,
      languages: lang,
      barcodeCode: "",
      alandepolar: [],
      verendepolar: [],
      alanDepo: "",
      verenDepo: "",
      selectedRows: [],
      rowCount: 0,
      butonyetkiBilgisi: "yok",
      barkodOkumaAcik: "Evet",
      yazdirYetkisiAcik: "Evet",
      kriterShowErrors: false,
      kriterInvalidFields: [],
      birimDonusumPopup: false,
      birimDonusumRow: null,
      birimDonusumList: [],
      anaBirimKod: "",
      toplamAnaBirim: 0,
    };
  },
  created() {
    this.alandepolariGetir();
    this.verendepolariGetir();
    this.butonbasmaYetkisi();
    this.barkodOkumaYetkisi();
    this.YazdirYetkisi();
    etiketServisi.evrakSec(
      "",
      "GetStok26E",
      "GetStok26WebT",
      "",
      "GetStok26T",
      "pasif",
      ""
    );
  },

  mounted() {
    setupContentAreaHeight(this, "gridWrapper", "gridHeight");
    this.$nextTick(() => this.updateGridHeight());
  },

  beforeDestroy() {
    teardownContentAreaHeight(this);
  },

  watch: {
    butonyetkiBilgisi() {
      this.updateListeleToolbarState();
    },
    rowCount() {
      this.updateOkutulanlarToolbarText();
    },
  },

  methods: {
    hasTextKriter(value) {
      return value != null && String(value).trim() !== "";
    },
    hasDepoKriter(value) {
      return value != null && value !== "";
    },
    clearKriter(field) {
      const emptyValues = {
        verenDepo: "",
        alanDepo: "",
        barcodeCode: "",
      };
      if (Object.prototype.hasOwnProperty.call(emptyValues, field)) {
        this[field] = emptyValues[field];
      }
    },
    isKriterEmpty(field) {
      if (field === "verenDepo" || field === "alanDepo") {
        return !this.hasDepoKriter(this[field]);
      }
      if (field === "barcodeCode") {
        return !this.hasTextKriter(this.barcodeCode);
      }
      return false;
    },
    isKriterLabelError(field) {
      if (!this.kriterShowErrors || !this.kriterInvalidFields.includes(field)) {
        return false;
      }
      return this.isKriterEmpty(field);
    },
    getListeleRequiredKriterler(tip) {
      if (tip === "BARKOD") {
        return ["verenDepo", "alanDepo"];
      }
      return ["verenDepo"];
    },
    validateListeleKriterler(tip) {
      this.kriterShowErrors = true;
      const required = this.getListeleRequiredKriterler(tip);
      this.kriterInvalidFields = required.filter((field) => this.isKriterEmpty(field));
      return this.kriterInvalidFields.length === 0;
    },

    updateGridHeight() {
      updateContentHeight(this, "gridWrapper", "gridHeight");
    },

    updateListeleToolbarState() {
      this.$nextTick(() => {
        const grid = this.$refs.mainGrid && this.$refs.mainGrid.instance;
        if (!grid) return;

        const headerPanel = grid.getView("headerPanel");
        if (headerPanel && headerPanel.setToolbarItemDisabled) {
          headerPanel.setToolbarItemDisabled(
            "listeleButton",
            this.butonyetkiBilgisi == "yok"
          );
        }
      });
    },

    getOkutulanlarButtonText() {
      return `Okutulanlar - ${this.rowCount}`;
    },

    updateOkutulanlarToolbarText() {
      this.$nextTick(() => {
        const grid = this.$refs.mainGrid && this.$refs.mainGrid.instance;
        if (!grid) return;

        const items = grid.option("toolbar.items");
        if (!items) return;

        const item = items.find((i) => i.name === "okutulanlarButton");
        if (!item || !item.options) return;

        item.options.text = this.getOkutulanlarButtonText();
        item.options.hint = this.getOkutulanlarButtonText();
        grid.option("toolbar.items", items);
      });
    },

    onToolbarPreparing(e) {
      if (e.toolbarOptions.items.some((item) => item.name === "listeleButton")) {
        return;
      }

      const exportIndex = e.toolbarOptions.items.findIndex(
        (item) => item.name === "exportButton"
      );
      const insertIndex =
        exportIndex >= 0 ? exportIndex : e.toolbarOptions.items.length;

      const okutulanlarItem = {
        location: "after",
        locateInMenu: "never",
        sortIndex: 27,
        widget: "dxButton",
        name: "okutulanlarButton",
        options: {
          text: this.getOkutulanlarButtonText(),
          hint: this.getOkutulanlarButtonText(),
          icon: "cart",
          stylingMode: "contained",
          type: "normal",
          elementAttr: {
            class: "depodan-transfer-okutulanlar-button",
          },
          onClick: () => this.okutulanlarAc(),
        },
      };

      const listeleItem = {
        location: "after",
        locateInMenu: "never",
        sortIndex: 28,
        widget: "dxButton",
        name: "listeleButton",
        options: {
          text: "Listele",
          hint: "Listele",
          icon: "bulletlist",
          stylingMode: "contained",
          type: "normal",
          disabled: this.butonyetkiBilgisi == "yok",
          elementAttr: {
            class: "dinamic-table-listele-button",
          },
          onClick: () => this.listele("TUMU"),
        },
      };

      e.toolbarOptions.items.splice(insertIndex, 0, listeleItem);
      e.toolbarOptions.items.splice(insertIndex, 0, okutulanlarItem);
    },

    async okutulanlarAc() {
      if (this.alanDepo == "" || this.alanDepo == null) {
        this.$vs.notify({
          title: "Hata",
          text: "Alan Depo Seçimi Boş Olamaz..",
          color: "danger",
          position: "top-center",
        });
        return;
      } else {
        if (this.rowCount > 0) {
          var satirlar = this.sendSource.store()._array;
          var tumu = this.dataSource.store()._array;
          for (var i = 0; i < satirlar.length; i++) {
            for (var a = 0; a < tumu.length; a++) {
              if (
                tumu[a].SIRANO == satirlar[i].SIRANO &&
                tumu[a].ID == satirlar[i].ID
              ) {
                satirlar[i].NW_MIKTAR = tumu[a].NW_MIKTAR;
              }
            }
          }
          this.sendSource.reload();
          this.popupDetail = true;
        } else {
          this.$vs.notify({
            title: "Hata",
            text: "Okutulan Ürün Mevcut Değil..",
            color: "danger",
            position: "top-center",
          });
          return;
        }
      }
    },
    // burada sepet mantıgı kullanıcam
    async onSelectionChanged(e) {
      this.selectedRows = e.selectedRowsData;
      this.rowCount = this.selectedRows.length;
      this.sendSource = new DataSource({
        store: new ArrayStore({
          data: null,
          key: "ID"
        })
      });
      this.selectedRows.forEach(or => {
        this.sendSource
          .store()
          .insert(or)
          .then(() => this.sendSource.reload());
      });
    },
    async fazlaGonderme(e) {
      var satir = e.data;

      if (satir.SF_MIKTAR < satir.NW_MIKTAR) {
        this.$vs.notify({
          title: "Hata",
          text: "Stok Miktarından Büyük Olamaz, Yetersiz Stok Miktarı",
          color: "danger",
          position: "top-center",
        });
        satir.NW_MIKTAR = satir.SF_MIKTAR;
        return;
      }
    },

    formatMiktar(value) {
      const num = Number(value) || 0;
      return num.toLocaleString("tr-TR", {
        minimumFractionDigits: 0,
        maximumFractionDigits: 6,
      });
    },

    hesaplaToplamAnaBirim() {
      let toplam = 0;
      (this.birimDonusumList || []).forEach((birim) => {
        const miktar = Number(birim.NEWMIKTAR) || 0;
        if (miktar <= 0) return;
        const katsayi =
          !birim.DONUSUMKATSAYI || Number(birim.DONUSUMKATSAYI) <= 0
            ? 1
            : Number(birim.DONUSUMKATSAYI);
        toplam += miktar / katsayi;
      });
      this.toplamAnaBirim = toplam;
    },

    async openBirimDonusum(row) {
      if (!row || !row.KOD) {
        this.$vs.notify({
          title: "Hata",
          text: "Lütfen önce bir stok seçiniz.",
          color: "danger",
          position: "top-center",
        });
        return;
      }

      this.$vs.loading();
      try {
        const response = await this.$http.post(
          "v1/Dynamic/GetQueryReplaceData",
          {
            metin1: row.KOD,
            queryKey: "LogoBirimDonusumBirimler",
          }
        );

        const list = JSON.parse(response.data.data.dataJson || "[]");
        if (!list.length) {
          this.$vs.notify({
            title: "Hata",
            text: "Tanımlı birim donusum bulunamadı",
            color: "danger",
            position: "top-center",
          });
          return;
        }

        const anaBirim = list.find((x) => Number(x.ANABIRIM) === 1);
        this.anaBirimKod = (anaBirim && (anaBirim.BIRIMKOD || anaBirim.BIRIMAD)) || "";
        this.birimDonusumList = list
          .filter((x) => Number(x.ANABIRIM) !== 1)
          .map((x) => ({
            ...x,
            NEWMIKTAR: Number(x.NEWMIKTAR) || 0,
          }));

        if (!this.birimDonusumList.length) {
          this.$vs.notify({
            title: "Hata",
            text: "Tanımlı birim donusum bulunamadı",
            color: "danger",
            position: "top-center",
          });
          return;
        }

        this.birimDonusumRow = row;
        this.hesaplaToplamAnaBirim();
        this.birimDonusumPopup = true;
      } catch (error) {
        this.$vs.notify({
          title: "Hata",
          text: "Birim dönüşüm listesi alınamadı",
          color: "danger",
          position: "top-center",
        });
        console.log(error);
      } finally {
        this.$vs.loading.close();
      }
    },

    birimDonusumKaydet() {
      this.hesaplaToplamAnaBirim();

      const girilenVar = (this.birimDonusumList || []).some(
        (x) => Number(x.NEWMIKTAR) > 0
      );
      if (!girilenVar) {
        this.$vs.notify({
          title: "Hata",
          text: "Lütfen miktar giriniz.",
          color: "danger",
          position: "top-center",
        });
        return;
      }

      if (this.toplamAnaBirim <= 0) {
        this.$vs.notify({
          title: "Hata",
          text: "Toplam miktar hesaplanamadı.",
          color: "danger",
          position: "top-center",
        });
        return;
      }

      if (!this.birimDonusumRow) return;

      let miktar = this.toplamAnaBirim;
      if (this.birimDonusumRow.SF_MIKTAR != null && miktar > this.birimDonusumRow.SF_MIKTAR) {
        this.$vs.notify({
          title: "Hata",
          text: "Stok Miktarından Büyük Olamaz, Yetersiz Stok Miktarı",
          color: "danger",
          position: "top-center",
        });
        miktar = this.birimDonusumRow.SF_MIKTAR;
      }

      this.birimDonusumRow.NW_MIKTAR = miktar;

      const sendItem = (this.sendSource.store()._array || []).find(
        (x) =>
          x.ID === this.birimDonusumRow.ID &&
          x.SIRANO === this.birimDonusumRow.SIRANO
      );
      if (sendItem) {
        sendItem.NW_MIKTAR = miktar;
        this.sendSource.reload();
      }

      this.dataSource.reload();
      this.birimDonusumPopup = false;
    },
    async sendData() {
      if (this.alanDepo == "" || this.alanDepo == null) {
        this.$vs.notify({
          title: "Hata",
          text: "Alan Depo Seçimi Boş Olamaz..",
          color: "danger",
          position: "top-center",
        });
        return;
      }
      if (this.verenDepo == "" || this.verenDepo == null) {
        this.$vs.notify({
          title: "Hata",
          text: "Veren Depo Seçimi Boş Olamaz..",
          color: "danger",
          position: "top-center",
        });
        return;
      }

      var jsonmodel = {
        ITEMS: this.sendSource.store()._array,
        AMBCODE: this.verenDepo.KOD,
        TARGETAMBCODE: this.alanDepo.KOD
      };

      this.$vs.loading();
      try {
        var request = {
          FunctionName: "d7kRun",
          MacroName: "D7KSUP007",
          JsonParams: JSON.stringify(jsonmodel),
          MacroKey: "DepoTransferFisiWebOlustur"
        };

        await this.$http
          .post("Com/RunMacroWithAuth", request)
          .then(async response => {
            if (response.data.succeeded == false) {
              this.$vs.dialog({
                color: "danger",
                title: "Hata",
                text: response.data.message,
                acceptText: "Kapat",
                accept: null
              });
              this.$vs.loading.close();
              return;
            }
            var cevap = JSON.parse(response.data.data);
            this.popupDetail = false;
            await this.listele("TUMU");
            this.$vs.loading.close();
            if (this.yazdirYetkisiAcik == "Evet") {
              this.$vs.dialog({
                color: "success",
                title: "Başarılı..",
                text:
                  "Oluşturulan Evrak No:" +
                  cevap.data +
                  " Oluşturulan Evrakı Yazdırmak İstermisiniz ?",
                acceptText: "Yazdır",
                accept: async () => {
                  this.evrakManuel(cevap.data);
                }
              });
            } else if (this.yazdirYetkisiAcik == "Hayır") {
              this.$vs.notify({
                title: "Başarılı",
                text: "Oluşturulan Evrak No: " + cevap.data,
                color: "success",
                position: "top-center"
              });
            }
          });
      } catch {
        this.$vs.loading.close();
        this.$vs.dialog({
          color: "danger",
          title: "Hata",
          text: "bir sorun oluştu lütfen tekrar deneyin.!",
          acceptText: "Kapat",
          accept: null
        });
      }
    },
    async evrakManuel(evrakNo) {
      etiketServisi.evrakSec(
        evrakNo,
        "GetStok26E",
        "GetStok26WebT",
        "",
        "GetStok26T",
        "pasif",
        ""
      );
      emitter.emit("EvrakGoruntuleAc", evrakNo.trim());
    },
    closePopup() {
      this.popupDetail = false;
    },
    async listele(tip) {
      var seriNo = "";
      var seriNo = this.barcodeCode;
      this.barcodeCode = "";

      if (!this.validateListeleKriterler(tip)) {
        if (tip === "BARKOD") {
          if (!this.hasDepoKriter(this.verenDepo) || !this.hasDepoKriter(this.alanDepo)) {
            this.$vs.notify({
              title: "Hata",
              text: "Depo Seçimi Zorunludur",
              color: "danger",
              position: "top-center",
            });
          }
        } else if (!this.hasDepoKriter(this.verenDepo)) {
          this.$vs.notify({
            title: "Hata",
            text: "Veren Depo Seçimi Boş Olamaz",
            color: "danger",
            position: "top-center",
          });
        }
        return;
      }
      this.$vs.loading();
      this.dataSource = new DataSource({
        store: new ArrayStore({
          data: null,
          key: "ID"
        })
      });

      this.kriterler1 = {
        metin1: this.verenDepo.KOD,
        metin2: seriNo,
        metin3: tip,
        queryKey: "DepodanDepoyaTransferWebStokGetir"
      };
      await this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then(response => {
          this.$vs.loading.close();
          if (response.status == 200) {
            this.$vs.notify({
              title: "Başarılı",
              text: "İşlem Başarılı.",
              color: "success",
              position: "top-center"
            });
            var satirlar = JSON.parse(response.data.data.dataJson);
            satirlar.forEach(or => {
              this.dataSource
                .store()
                .insert(or)
                .then(() => this.dataSource.reload());
            });
            this.updateGridHeight();
          }
        })
        .catch(error => {
          this.$vs.loading.close();
          this.$vs.notify({
            title: "Hata",
            text: error.response.data.Message,
            color: "red",
            position: "top-center"
          });
          this.updateGridHeight();
        });
    },
    async alandepolariGetir() {
      this.kriterler1 = {
        queryKey: "DepodanDepoyaTransferWebAlanDepoGetir"
      };
      var response = await this.$http.post(
        "v1/Dynamic/GetQueryReplaceData",
        this.kriterler1
      );
      this.alandepolar = JSON.parse(response.data.data.dataJson);
    },
    async verendepolariGetir() {
      this.kriterler1 = {
        queryKey: "DepodanDepoyaTransferWebVerenDepoGetir"
      };
      var response = await this.$http.post(
        "v1/Dynamic/GetQueryReplaceData",
        this.kriterler1
      );

      this.verendepolar = JSON.parse(response.data.data.dataJson);
    },
    async butonbasmaYetkisi() {
      var userData = JSON.parse(localStorage.getItem("UserData"));
      var customerIdCode = userData.companies[0].customerId;
      this.$http
        .get("v1/User/GetComponentSettings?Id=" + customerIdCode)
        .then(cevapYetkisi => {
          var yetkiKontrol = cevapYetkisi.data.data;

          yetkiKontrol.forEach(or => {
            if (or.key == "DepodanDepoyaListelemeYapabilirmi") {
              if (or.value.includes(userData.email)) {
                this.butonyetkiBilgisi = "var";
              }
              if (or.value == userData.email) {
                this.butonyetkiBilgisi = "var";
              }
            } else {
              //Müşteri Ayarlarında Yoksa Buton hep Aktif Olsun Eğer varsa sadece Mailleri girilen Kişilere Gözüksün
              this.butonyetkiBilgisi = "var";
            }
          });
          this.updateListeleToolbarState();
        });

      return;
    },
    async barkodOkumaYetkisi() {
      var userData = JSON.parse(localStorage.getItem("UserData"));
      var customerIdCode = userData.companies[0].customerId;
      this.$http
        .get("v1/User/GetComponentSettings?Id=" + customerIdCode)
        .then(cevapYetkisi => {
          var yetkiKontrol = cevapYetkisi.data.data;

          for (var i = 0; i < yetkiKontrol.length; i++) {
            if (yetkiKontrol[i].key == "BarkodOkumaEkrandaGorunmesin") {
              if (yetkiKontrol[i].value == "Evet") {
                this.barkodOkumaAcik = "Hayir";
              }
            }
          }
        });

      return;
    },
    async YazdirYetkisi() {
      var userData = JSON.parse(localStorage.getItem("UserData"));
      var customerIdCode = userData.companies[0].customerId;
      this.$http
        .get("v1/User/GetComponentSettings?Id=" + customerIdCode)
        .then(cevapYetkisi => {
          var yetkiKontrol = cevapYetkisi.data.data;

          for (var i = 0; i < yetkiKontrol.length; i++) {
            if (yetkiKontrol[i].key == "YazdırmaSorusuAcilsinMi") {
              if (yetkiKontrol[i].value == "Hayır") {
                this.yazdirYetkisiAcik = "Hayır";
              }
            } else {
              this.yazdirYetkisiAcik = "Evet";
            }
          }
        });

      return;
    }
  }
};
</script> 
<style type="text/css">
.ColumnsAutomatic {
  background-color: #c8fbff;
}

.dinamic-table-listele-button.dx-button-mode-contained {
  background-color: rgba(var(--vs-primary), 1) !important;
  border-color: rgba(var(--vs-primary), 1) !important;
}
.dinamic-table-listele-button.dx-button-mode-contained .dx-button-text,
.dinamic-table-listele-button.dx-button-mode-contained .dx-icon {
  color: #fff !important;
}
.dinamic-table-listele-button.dx-button-mode-contained.dx-state-hover {
  background-color: rgba(var(--vs-primary), 0.85) !important;
  border-color: rgba(var(--vs-primary), 0.85) !important;
}

.depodan-transfer-okutulanlar-button.dx-button-mode-contained {
  background-color: rgba(var(--vs-warning), 1) !important;
  border-color: rgba(var(--vs-warning), 1) !important;
}
.depodan-transfer-okutulanlar-button.dx-button-mode-contained .dx-button-text,
.depodan-transfer-okutulanlar-button.dx-button-mode-contained .dx-icon {
  color: #fff !important;
}
.depodan-transfer-okutulanlar-button.dx-button-mode-contained.dx-state-hover {
  background-color: rgba(var(--vs-warning), 0.85) !important;
  border-color: rgba(var(--vs-warning), 0.85) !important;
}

.kriter-input-wrap {
  position: relative;
}

#depodan-depoya-transfer-page {
  --kriter-field-height: 36px;
}

#depodan-depoya-transfer-page .kriter-label {
  display: block;
  margin: 0 0 2px 0;
  padding: 0;
  line-height: 1.2;
  font-size: 0.85rem;
}

#depodan-depoya-transfer-page .kriter-input-wrap .vs-con-input,
#depodan-depoya-transfer-page .kriter-input-wrap .vs-con-input-label {
  width: 100%;
}

#depodan-depoya-transfer-page .kriter-input-wrap .kriter-input .vs-input--input {
  height: var(--kriter-field-height);
  min-height: var(--kriter-field-height);
  padding-top: 0 !important;
  padding-bottom: 0 !important;
  padding-left: 9px !important;
  padding-right: 28px !important;
  line-height: var(--kriter-field-height);
  font-size: 14px;
  border-radius: 4px;
  box-sizing: border-box;
}

#depodan-depoya-transfer-page .kriter-input-wrap--icon .kriter-input .vs-input--input {
  padding-left: 36px !important;
}

#depodan-depoya-transfer-page .kriter-select-wrap .con-select {
  width: 100%;
  height: var(--kriter-field-height);
  min-height: var(--kriter-field-height);
}

#depodan-depoya-transfer-page .kriter-select-wrap .vs-select {
  width: 100%;
}

#depodan-depoya-transfer-page .kriter-select-wrap .vs-select--input,
#depodan-depoya-transfer-page .kriter-select-wrap input.vs-select--input {
  height: var(--kriter-field-height) !important;
  min-height: var(--kriter-field-height) !important;
  padding-top: 0 !important;
  padding-bottom: 0 !important;
  padding-left: 9px !important;
  padding-right: 52px !important;
  line-height: var(--kriter-field-height) !important;
  font-size: 14px !important;
  border-radius: 4px;
  box-sizing: border-box;
}

.kriter-input-wrap .kriter-clear-btn {
  position: absolute;
  right: 8px;
  top: 50%;
  transform: translateY(-50%);
  border: none;
  background: transparent;
  color: #b0b0b0;
  font-size: 18px;
  line-height: 1;
  padding: 0 4px;
  cursor: pointer;
  z-index: 2;
}

.kriter-input-wrap.kriter-select-wrap .kriter-clear-btn {
  right: 28px;
}

.kriter-input-wrap .kriter-clear-btn:hover {
  color: #ea5455;
}

.kriter-label-error {
  color: #ea5455 !important;
}
</style>
