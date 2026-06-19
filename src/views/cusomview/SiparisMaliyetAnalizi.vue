<template>
  <div id="siparis-maliyet-analizi-page">
    <div class="vx-row mb-0">
      <div class="vx-col w-full">
        <div class="siparis-maliyet-kriter-grid">
          <div class="siparis-maliyet-kriter-field">
            <label
              class="kriter-label"
              :class="{ 'kriter-label-error': isKriterLabelError('siparisNo') }"
              >Sipariş No</label
            >
            <div
              class="kriter-input-wrap"
              :class="{
                'kriter-input-wrap--readonly':
                  stokKodu.trim() !== '' || Number(miktar) > 0,
              }"
            >
              <vs-input
                v-model="siparisNo"
                :disabled="stokKodu.trim() !== '' || Number(miktar) > 0"
                placeholder="Sipariş numarası..."
                class="w-full kriter-input"
              />
              <button
                v-if="
                  hasTextKriter(siparisNo) &&
                  stokKodu.trim() === '' &&
                  !(Number(miktar) > 0)
                "
                type="button"
                class="kriter-clear-btn"
                title="Temizle"
                @click="clearKriter('siparisNo')"
              >
                ×
              </button>
            </div>
          </div>

          <div class="siparis-maliyet-kriter-field">
            <label
              class="kriter-label"
              :class="{ 'kriter-label-error': isKriterLabelError('stokKodu') }"
              >Stok Kodu</label
            >
            <div
              class="kriter-input-wrap"
              :class="{
                'kriter-input-wrap--readonly': siparisNo.trim() !== '',
              }"
            >
              <vs-input
                v-model="stokKodu"
                :disabled="siparisNo.trim() !== ''"
                placeholder="Stok kodu..."
                class="w-full kriter-input"
              />
              <button
                v-if="hasTextKriter(stokKodu) && siparisNo.trim() === ''"
                type="button"
                class="kriter-clear-btn"
                title="Temizle"
                @click="clearKriter('stokKodu')"
              >
                ×
              </button>
            </div>
          </div>

          <div class="siparis-maliyet-kriter-field">
            <label
              class="kriter-label"
              :class="{ 'kriter-label-error': isKriterLabelError('miktar') }"
              >Miktar</label
            >
            <div
              class="kriter-input-wrap kriter-input-wrap--number"
              :class="{
                'kriter-input-wrap--readonly': siparisNo.trim() !== '',
              }"
            >
              <vs-input-number
                v-model="miktar"
                :disabled="siparisNo.trim() !== ''"
                min="0"
                step="1"
                class="w-full"
              />
            </div>
          </div>

          <div class="siparis-maliyet-kriter-field siparis-maliyet-kriter-field--toplam">
            <label class="kriter-label">Toplam Maliyet</label>
            <div class="siparis-maliyet-toplam-value">
              {{
                dipToplam
                  ? dipToplam.toLocaleString("tr-TR", {
                      minimumFractionDigits: dipToplam % 1 === 0 ? 0 : 2,
                      maximumFractionDigits: 2,
                    })
                  : "-"
              }}
            </div>
          </div>
        </div>
      </div>
    </div>

    <div class="vx-row mb-0">
      <div class="vx-col w-full">
        <div ref="gridWrapper" class="w-full">
          <dx-data-grid
            ref="gridRef"
            :data-source="dataSource"
            :key-expr="'KOD'"
            width="100%"
            :height="gridHeight"
            :show-borders="true"
            :column-auto-width="true"
            :row-alternation-enabled="true"
            :hover-state-enabled="true"
            :allow-column-reordering="true"
            :allow-column-resizing="true"
            :column-resizing-mode="'widget'"
            :word-wrap-enabled="true"
            :remote-operations="false"
            :loading-timeout="0"
            :repaint-changes-only="true"
            @content-ready="onGridContentReady"
            @context-menu-preparing="onContextMenuPreparing"
            @toolbar-preparing="onToolbarPreparing"
          >
            <dx-load-panel :enabled="loading" />
            <dx-filter-row :visible="true" />
            <dx-search-panel
              :visible="true"
              :width="250"
              placeholder="Ara..."
            />
            <dx-paging :page-size="25" />
            <dx-pager
              :show-page-size-selector="true"
              :allowed-page-sizes="[10, 25, 50, 100]"
              :show-info="true"
            />

            <dx-column data-field="KOD" caption="Alt Kod" />
            <dx-column data-field="AD" caption="Alt Ad" />
            <dx-column
              data-field="BIRIM_MALIYET"
              caption="Birim Maliyet"
              alignment="right"
              data-type="number"
              :format="{ type: 'fixedPoint', precision: 6 }"
            />
            <dx-column
              data-field="TOPLAM_IHTIYAC"
              caption="Toplam İhtiyaç"
              alignment="right"
              data-type="number"
              :format="{ type: 'fixedPoint', precision: 6 }"
            />
            <dx-column
              data-field="TOPLAM_MALIYET"
              caption="Toplam Maliyet"
              alignment="right"
              data-type="number"
              :format="{ type: 'fixedPoint', precision: 6 }"
            />

            <dx-summary>
              <dx-total-item
                name="toplamMaliyet"
                column="TOPLAM_MALIYET"
                summary-type="sum"
                display-format="Toplam: {0}"
              />
            </dx-summary>

            <dx-export :enabled="true" file-name="UrunAgaci_Maliyet" />
          </dx-data-grid>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import notify from "devextreme/ui/notify";
import contextMenu from "../ui-elements/MixingMenu";
import {
  DxDataGrid,
  DxColumn,
  DxFilterRow,
  DxSearchPanel,
  DxPaging,
  DxPager,
  DxSummary,
  DxTotalItem,
  DxExport,
  DxLoadPanel,
} from "devextreme-vue/data-grid";
import {
  setupContentAreaHeight,
  teardownContentAreaHeight,
  updateContentHeight,
} from "../dinamicviewer/dinamicContentHeight";

export default {
  mixins: [contextMenu],
  components: {
    DxDataGrid,
    DxColumn,
    DxFilterRow,
    DxSearchPanel,
    DxPaging,
    DxPager,
    DxSummary,
    DxTotalItem,
    DxExport,
    DxLoadPanel,
  },
  data() {
    return {
      dataSource: null,
      siparisNo: "",
      stokKodu: "",
      miktar: 0,
      loading: false,
      dipToplam: 0,
      gridHeight: 400,
      kriterShowErrors: false,
      kriterInvalidFields: [],
    };
  },
  mounted() {
    setupContentAreaHeight(this, "gridWrapper", "gridHeight");
    this.$nextTick(() => this.updateGridHeight());
  },
  beforeDestroy() {
    teardownContentAreaHeight(this);
  },
  methods: {
    updateGridHeight() {
      updateContentHeight(this, "gridWrapper", "gridHeight");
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
      e.toolbarOptions.items.splice(insertIndex, 0, {
        location: "after",
        locateInMenu: "never",
        widget: "dxButton",
        name: "listeleButton",
        options: {
          text: "Listele",
          hint: "Listele",
          icon: "bulletlist",
          stylingMode: "contained",
          elementAttr: { class: "dinamic-table-listele-button" },
          onClick: () => this.listele(),
        },
      });
    },
    hasTextKriter(value) {
      return value != null && String(value).trim() !== "";
    },
    clearKriter(field) {
      if (field === "siparisNo") this.siparisNo = "";
      if (field === "stokKodu") this.stokKodu = "";
      if (field === "miktar") this.miktar = 0;
    },
    isKriterLabelError(field) {
      if (!this.kriterShowErrors || !this.kriterInvalidFields.includes(field)) {
        return false;
      }
      return true;
    },
    setKriterErrorsFromValidation(v) {
      this.kriterShowErrors = true;
      if (!v.ok) {
        const no = String(this.siparisNo || "").trim();
        const kod = String(this.stokKodu || "").trim();
        const mikt = Number(this.miktar);
        if (!no && !kod && !(mikt > 0)) {
          this.kriterInvalidFields = ["siparisNo", "stokKodu", "miktar"];
        } else if (no && (kod || mikt > 0)) {
          this.kriterInvalidFields = ["siparisNo", "stokKodu", "miktar"];
        } else if (!no) {
          this.kriterInvalidFields = [];
          if (!kod) this.kriterInvalidFields.push("stokKodu");
          if (!(mikt > 0)) this.kriterInvalidFields.push("miktar");
        }
        return;
      }
      this.kriterInvalidFields = [];
    },
    onGridContentReady(e) {
      try {
        const dataSource =
          e.component && e.component.getDataSource
            ? e.component.getDataSource()
            : null;

        if (!dataSource || !dataSource.isLoaded || !dataSource.isLoaded()) {
          return;
        }

        const toplam = e.component.getTotalSummaryValue("toplamMaliyet");

        if (typeof toplam === "number" && !isNaN(toplam)) {
          this.dipToplam = toplam;
          return;
        }
      } catch (err) {
        // fallback
      }

      const toNum = (val) => {
        if (typeof val === "number") return val;
        if (!val) return 0;
        const n = parseFloat(String(val).replace(/\./g, "").replace(",", "."));
        return isNaN(n) ? 0 : n;
      };

      this.dipToplam = (this.dataSource || []).reduce(
        (acc, r) => acc + toNum(r.TOPLAM_MALIYET),
        0
      );
      this.$nextTick(() => this.updateGridHeight());
    },
    _validateInputs() {
      const no = String(this.siparisNo || "").trim();
      const kod = String(this.stokKodu || "").trim();
      const mikt = Number(this.miktar);

      if (no && (kod || mikt > 0)) {
        notify(
          "Ya Sipariş No girin ya da Stok Kodu + Miktar girin. Aynı anda kullanılamaz.",
          "error",
          2500
        );
        return { ok: false };
      }

      if (!no && !kod && !(mikt > 0)) {
        notify("Sipariş No veya Stok Kodu + Miktar giriniz.", "error", 2000);
        return { ok: false };
      }

      if (no) {
        return {
          ok: true,
          mode: "siparis",
          metin1: no,
          metin2: "",
          metin3: "",
        };
      }

      if (!kod) {
        notify("Stok Kodu giriniz.", "error", 2000);
        return { ok: false };
      }
      if (!Number.isFinite(mikt) || mikt <= 0) {
        notify("Miktar giriniz!", "error", 2000);
        return { ok: false };
      }
      return {
        ok: true,
        mode: "stok",
        metin1: "",
        metin2: kod,
        metin3: String(mikt),
      };
    },
    async listele() {
      const v = this._validateInputs();
      this.setKriterErrorsFromValidation(v);
      if (!v.ok) return;

      this.dataSource = null;
      const siparisNo = String(this.siparisNo || "").trim();
      const stokKodu = String(this.stokKodu || "").trim();
      const miktarStr = String(this.miktar != null ? this.miktar : "").trim();

      this.kriterler1 = {
        metin1: siparisNo,
        metin2: stokKodu,
        metin3: miktarStr,
        queryKey: "UrunAgaciPatlatMaliyetli",
      };
      const response = await this.$http.post(
        "v1/Dynamic/GetQueryReplaceData",
        this.kriterler1
      );
      this.dataSource = JSON.parse(response.data.data.dataJson);
      this.$nextTick(() => this.updateGridHeight());
    },
  },
};
</script>

<style>
#siparis-maliyet-analizi-page {
  --kriter-field-height: 36px;
  width: 100%;
}

#siparis-maliyet-analizi-page .siparis-maliyet-kriter-grid {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1fr) minmax(0, 1fr) minmax(
      0,
      1.2fr
    );
  gap: 12px;
  align-items: end;
  margin-bottom: 8px;
}

#siparis-maliyet-analizi-page .siparis-maliyet-kriter-field {
  min-width: 0;
}

#siparis-maliyet-analizi-page .kriter-label {
  display: block;
  margin: 0 0 2px 0;
  line-height: 1.2;
  font-size: 0.85rem;
}

#siparis-maliyet-analizi-page .kriter-label-error {
  color: #ea5455 !important;
}

#siparis-maliyet-analizi-page .kriter-input-wrap {
  position: relative;
  min-height: var(--kriter-field-height);
}

#siparis-maliyet-analizi-page .kriter-input-wrap .kriter-input .vs-input--input {
  height: var(--kriter-field-height) !important;
  min-height: var(--kriter-field-height) !important;
  padding-right: 28px !important;
  font-size: 14px !important;
}

#siparis-maliyet-analizi-page
  .kriter-input-wrap--readonly
  .kriter-input
  .vs-input--input {
  padding-right: 9px !important;
}

#siparis-maliyet-analizi-page .kriter-input-wrap .kriter-clear-btn {
  position: absolute;
  right: 8px;
  top: 50%;
  transform: translateY(-50%);
  border: none;
  background: transparent;
  color: #b0b0b0;
  font-size: 12px;
  cursor: pointer;
  z-index: 2;
}

#siparis-maliyet-analizi-page .kriter-input-wrap .kriter-clear-btn:hover {
  color: #ea5455;
}

#siparis-maliyet-analizi-page .siparis-maliyet-toplam-value {
  min-height: var(--kriter-field-height);
  display: flex;
  align-items: center;
  font-size: 1.1rem;
  font-weight: 700;
  color: #28c76f;
}

.dinamic-table-listele-button.dx-button-mode-contained {
  background-color: rgba(var(--vs-primary), 1) !important;
  border-color: rgba(var(--vs-primary), 1) !important;
}

.dinamic-table-listele-button.dx-button-mode-contained .dx-button-text,
.dinamic-table-listele-button.dx-button-mode-contained .dx-icon {
  color: #fff !important;
}
</style>
