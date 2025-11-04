<template>
  <div class="vx-row">
    <div class="vx-col w-full">
      <div class="vx-row">
        <!-- SİPARİŞ NUMARASI -->
        <div class="vx-col w-full sm:w-3/12 md:w-3/12 lg:w-3/12">
          <label class="font-semibold text-sm mb-1 block">Sipariş No</label>
          <vs-input
            v-model="siparisNo"
            icon-pack="feather"
            icon="icon-hash"
            placeholder="Sipariş numarası..."
            class="w-full"
          />
        </div>

        <!-- STOK KODU -->
        <div class="vx-col w-full sm:w-3/12 md:w-3/12 lg:w-3/12">
          <label class="font-semibold text-sm mb-1 block">Stok Kodu</label>
          <vs-input
            v-model="stokKodu"
            icon-pack="feather"
            icon="icon-package"
            placeholder="Stok kodu..."
            class="w-full"
          />
        </div>

        <div class="vx-col w-full sm:w-2/12 md:w-2/12 lg:w-2/12"></div>
        <!-- MİKTAR -->
        <div
          class="vx-col w-full sm:w-2/12 md:w-2/12 lg:w-2/12"
          style="text-align: center"
        >
          <label class="font-semibold block"> Miktar</label>
          <vs-input-number v-model="miktar" min="0" step="1" class="w-full" />
        </div>

        <!-- LİSTELE BUTONU -->
        <div class="vx-col w-full sm:w-2/12 md:w-2/12 lg:w-2/12 mt-6">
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
      <div class="vx-row">
        <div class="vx-col w-full">
          <!-- GRID -->
          <dx-data-grid
            class="mt-6"
            :data-source="dataSource"
            :key-expr="'ALT_KOD'"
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
            <dx-column data-field="ALT_KOD" caption="Alt Kod" />
            <dx-column data-field="ALT_AD" caption="Alt Ad" />

            <!-- A) SQL’DEN STRING GELİYORSA (virgüllü): sadece sağa hizala -->
            <dx-column
              data-field="BIRIM_MALIYET"
              caption="Birim Maliyet"
              alignment="right"
            />
            <dx-column
              data-field="TOPLAM_IHTIYAC"
              caption="Toplam İhtiyaç"
              alignment="right"
            />
            <dx-column
              data-field="TOPLAM_MALIYET"
              caption="Toplam Maliyet"
              alignment="right"
            />

            <!-- B) SQL SAYI DÖNERSE (önerilir): bunları kullan; A’daki 3 kolonu kaldır -->
            <!--
      <dx-column data-field="BIRIM_MALIYET" caption="Birim Maliyet" data-type="number" alignment="right" :format="{ type: 'fixedPoint', precision: 2 }"/>
      <dx-column data-field="TOPLAM_IHTIYAC" caption="Toplam İhtiyaç" data-type="number" alignment="right" :format="{ type: 'fixedPoint', precision: 3 }"/>
      <dx-column data-field="TOPLAM_MALIYET" caption="Toplam Maliyet" data-type="number" alignment="right" :format="{ type: 'fixedPoint', precision: 2 }"/>
      -->

            <dx-summary>
              <dx-total-item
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
      siparisNo: "SS24000439",
      stokKodu: "501990030",
      miktar: 5,
      loading: false,
      rows: [], // Grid datası
    };
  },
  methods: {
    async listele() {
      this.dataSource = null;

      console.log("Listelendi:", {
        siparisNo: this.siparisNo,
        stokKodu: this.stokKodu,
        miktar: this.miktar,
      });

      const siparisNo = String(this.siparisNo || "").trim();
      const stokKodu = String(this.stokKodu || "").trim();
      const miktarStr = String(this.miktar != null ? this.miktar : "").trim();

      this.kriterler1 = {
        metin1: siparisNo,
        metin2: stokKodu,
        metin3: miktarStr,
        queryKey: "UrunAgaciPatlatMaliyetli",
      };
      var response = await this.$http.post(
        "v1/Dynamic/GetQueryReplaceData",
        this.kriterler1
      );

      console.log(response);
      this.dataSource = JSON.parse(response.data.data.dataJson);

      console.log(this.dataSource);
    },
  },
};
</script>
