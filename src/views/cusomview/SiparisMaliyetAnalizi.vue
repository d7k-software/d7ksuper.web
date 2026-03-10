<template>
  <div class="vx-row">
    <div class="vx-col w-full">
      <div class="vx-row">
        <!-- SİPARİŞ NUMARASI -->
        <div class="vx-col w-full sm:w-2/12 md:w-2/12 lg:w-2/12">
          <label class="font-semibold text-sm mb-1 block">Sipariş No</label>
          <vs-input
            v-model="siparisNo"
            :disabled="stokKodu.trim() !== '' || Number(miktar) > 0"
            icon-pack="feather"
            icon="icon-hash"
            placeholder="Sipariş numarası..."
            class="w-full"
          />
        </div>

        <!-- STOK KODU -->
        <div class="vx-col w-full sm:w-2/12 md:w-2/12 lg:w-2/12">
          <label class="font-semibold text-sm mb-1 block">Stok Kodu</label>
          <vs-input
            v-model="stokKodu"
            :disabled="siparisNo.trim() !== ''"
            icon-pack="feather"
            icon="icon-package"
            placeholder="Stok kodu..."
            class="w-full"
          />
        </div>

        <!-- MİKTAR -->
        <div
          class="vx-col w-full sm:w-2/12 md:w-2/12 lg:w-2/12"
          style="text-align: center"
        >
          <label class="font-semibold block"> Miktar</label>
          <vs-input-number
            v-model="miktar"
            :disabled="siparisNo.trim() !== ''"
            min="0"
            step="1"
            class="w-full"
          />
        </div>

        <div class="vx-col w-full lg:w-5/12 ml-auto">
          <div class="vx-row items-end justify-end">
            <!-- TOPLAM -->
            <div
              class="vx-col w-1/2 sm:w-6/12 md:w-6/12 lg:w-6/12"
              style="text-align: center"
            >
              <label class="font-semibold block text-primary"
                >Toplam Maliyet</label
              >
              <span class="text-lg font-bold text-success">
                {{
                  dipToplam
                    ? dipToplam.toLocaleString("tr-TR", {
                        minimumFractionDigits: dipToplam % 1 === 0 ? 0 : 2,
                        maximumFractionDigits: 2,
                      })
                    : "-"
                }}
              </span>
            </div>

            <!-- LİSTELE -->
            <div class="vx-col w-1/2 sm:w-6/12 md:w-6/12 lg:w-6/12 mt-6">
              <vs-button
                color="primary"
                icon-pack="feather"
                icon="icon-plus"
                type="filled"
                class="w-full"
                @click="listele"
              >
                Listele
              </vs-button>
            </div>
          </div>
        </div>
      </div>
      <div class="vx-row">
        <div class="vx-col w-full">
          <!-- GRID -->
          <dx-data-grid
            ref="gridRef"
            class="mt-6"
            :data-source="dataSource"
            :key-expr="'KOD'"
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

            <!-- Kolonlar -->
            <dx-column data-field="KOD" caption="Alt Kod" />
            <dx-column data-field="AD" caption="Alt Ad" />

            <!-- A) SQL’DEN STRING GELİYORSA (virgüllü): sadece sağa hizala -->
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
      rows: [], // Grid datası
      dipToplam: 0, // buraya eklendi
    };
  },
  methods: {
    onGridContentReady(e) {
      // Grid ilk kez boş data ile render edildiğinde summary henüz hazır olmayabilir
      try {
        const dataSource = e.component && e.component.getDataSource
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
        // DevExtreme iç hatası oluşursa fallback'e geç
        // console.error("onGridContentReady error:", err);
      }

      // Fallback: eldeki data’dan topla (string geliyorsa parse et)
      const toNum = (v) => {
        if (typeof v === "number") return v;
        if (!v) return 0;
        const n = parseFloat(String(v).replace(/\./g, "").replace(",", "."));
        return isNaN(n) ? 0 : n;
      };

      this.dipToplam = (this.dataSource || []).reduce(
        (acc, r) => acc + toNum(r.TOPLAM_MALIYET),
        0
      );
    },
    _validateInputs() {
      const no = String(this.siparisNo || "").trim();
      const kod = String(this.stokKodu || "").trim();
      const mikt = Number(this.miktar);

      // Aynı anda ikisi de kullanılmışsa
      if (no && (kod || mikt > 0)) {
        notify(
          "Ya Sipariş No girin ya da Stok Kodu + Miktar girin. Aynı anda kullanılamaz.",
          "error",
          2500
        );
        return { ok: false };
      }

      // Hiçbiri dolu değilse
      if (!no && !kod && !(mikt > 0)) {
        notify("Sipariş No veya Stok Kodu + Miktar giriniz.", "error", 2000);
        return { ok: false };
      }

      // Seçenek-1: Sipariş No
      if (no)
        return {
          ok: true,
          mode: "siparis",
          metin1: no,
          metin2: "",
          metin3: "",
        };

      // Seçenek-2: Stok + Miktar (miktar > 0 şart)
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

      // BURADA nextTick ile çağırmaya gerek yok; content-ready tetiklenecek ve dipToplam güncellenecek
    },
  },
};
</script>
