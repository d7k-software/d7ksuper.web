<template>
  <div style="padding: 1rem">
    <div class="vx-row mb-3"> 
        <div class="vx-col w-full sm:w-10/12 mt-2"></div>
      <div class="vx-col w-full sm:w-2/12 mt-2">
        <vs-button
          color="primary"
          icon-pack="feather"
          icon="icon-list"
          class="w-full"
          :disabled="listeleYukleniyor"
          @click="listele"
        >
          Listele
        </vs-button>
      </div>
    </div>

    <div class="vx-row">
      <div class="vx-col w-full">
        <DxDataGrid
          :data-source="dataSource"
          :show-borders="true"
          :show-row-lines="true"
          :row-alternation-enabled="true"
          :allow-column-reordering="true"
          :allow-column-resizing="true"
          :column-auto-width="true"
          :remote-operations="false"
          :column-min-width="50"
          height="70vh"
        >
          <DxPaging :page-size="50" />
          <DxPager
            :show-page-size-selector="true"
            :allowed-page-sizes="pageSizes"
            :show-info="true"
          />
          <DxScrolling column-rendering-mode="virtual" />
          <DxColumnFixing :enabled="true" />
          <DxColumnChooser :enabled="true" />
          <DxHeaderFilter :visible="true" />
          <DxFilterRow :visible="true" />
          <DxFilterPanel :visible="true" />
          <DxExport :enabled="true" :allow-export-selected-data="true" />
          <DxSelection mode="single" />

          <DxColumn
            data-field="STOKKOD"
            caption="Stok Kod"
            :width="120"
            :allow-sorting="true"
          />
          <DxColumn
            data-field="STOKAD"
            caption="Stok Ad"
            :min-width="200"
            :allow-sorting="true"
          />
          <DxColumn
            v-if="gor === 'block'"
            data-field="FIILISTOK"
            caption="Fiili Stok"
            :width="120"
            data-type="number"
            format="#,##0.00"
            :allow-sorting="true"
            alignment="right"
          >
            <DxSummary>
              <DxTotalItem
                column="FIILISTOK"
                summary-type="sum"
                value-format="#,##0.00"
                display-format="Toplam: {0}"
              />
            </DxSummary>
          </DxColumn>
          <DxColumn
            v-if="gor === 'block'"
            data-field="REZERVESTOK"
            caption="Rezerve Stok"
            :width="130"
            data-type="number"
            format="#,##0.00"
            :allow-sorting="true"
            alignment="right"
          >
            <DxSummary>
              <DxTotalItem
                column="REZERVESTOK"
                summary-type="sum"
                value-format="#,##0.00"
                display-format="Toplam: {0}"
              />
            </DxSummary>
          </DxColumn>
          <DxColumn
            data-field="GERCEKSTOK"
            caption="Gerçek Stok"
            :width="130"
            data-type="number"
            format="#,##0.00"
            :allow-sorting="true"
            alignment="right"
            cell-template="gercekStokTemplate"
          >
            <DxSummary>
              <DxTotalItem
                column="GERCEKSTOK"
                summary-type="sum"
                value-format="#,##0.00"
                display-format="Toplam: {0}"
              />
            </DxSummary>
          </DxColumn>

          <template #gercekStokTemplate="{ data }">
            <span :style="{ fontWeight: 600 }">
              {{ formatNumber(data.value) }}
            </span>
          </template>
        </DxDataGrid>
      </div>
    </div>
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
  DxScrolling,
  DxSummary,
  DxTotalItem,
} from "devextreme-vue/data-grid";
import DataSource from "devextreme/data/data_source";
import ArrayStore from "devextreme/data/array_store";

export default {
  name: "StokKullanilabilirlikRaporu",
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
    DxScrolling,
    DxSummary,
    DxTotalItem,
  },
  data() {
    return {
      gor: "none",
      listeleYukleniyor: false,
      pageSizes: [25, 50, 100, 200],
      dataSource: new DataSource({
        store: new ArrayStore({
          data: [],
          key: "STOKKOD",
        }),
      }),
    };
  },
  mounted() {
    this.fiiliStokGormeYetkisi();
  },
  methods: {
    async fiiliStokGormeYetkisi() {
      const userData = JSON.parse(localStorage.getItem("UserData"));
      if (!userData || !userData.companies || !userData.companies[0]) return;

      const customerIdCode = userData.companies[0].customerId;
      try {
        const cevapYetkisi = await this.$http.get(
          "v1/User/GetComponentSettings?Id=" + customerIdCode
        );
        const yetkiKontrol = cevapYetkisi.data.data || [];
        yetkiKontrol.forEach((or) => {
          if (or.key === "FiiliStokGormeYetkisi") {
            if (or.value && or.value.includes(userData.email)) {
              this.gor = "block";
            }
          }
        });
      } catch (e) {
        // yetki kontrolü hata verirse sessizce devam
      }
    },
    async listele() {
      try {
        this.listeleYukleniyor = true;
        this.$vs.loading();

        const kriterler = {
          queryKey: "FiiliRezerveStok",
        };

        const response = await this.$http.post(
          "v1/Dynamic/GetQueryReplaceData",
          kriterler
        );

        if (response.status === 200) {
          const data = JSON.parse(response.data.data.dataJson);
          this.dataSource = new DataSource({
            store: new ArrayStore({
              data: Array.isArray(data) ? data : [],
              key: "STOKKOD",
            }),
          });
        }

        this.$vs.loading.close();
        this.listeleYukleniyor = false;
      } catch (error) {
        this.$vs.loading.close();
        this.listeleYukleniyor = false;
        const errorMessage =
          (error.response &&
            error.response.data &&
            error.response.data.Message) ||
          "Stok listesi getirilirken bir hata oluştu.";
        this.$vs.notify({
          title: "Hata",
          text: errorMessage,
          color: "danger",
          position: "top-center",
        });
      }
    },
    formatNumber(value) {
      if (value == null || (value !== 0 && !value)) return "0.00";
      return new Intl.NumberFormat("tr-TR", {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
      }).format(value);
    },
  },
};
</script>
