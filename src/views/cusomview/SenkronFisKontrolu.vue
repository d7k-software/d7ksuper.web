<template>
  <div>
    <div class="vx-row" style="margin-top: 20px">
      <div class="vx-col w-full">
        <DxDataGrid
          id="gridContainer"
          :data-source="dataSource"
          :show-borders="true"
          :remote-operations="false"
          column-resizing-mode="widget"
          :show-row-lines="true"
          :column-min-width="50"
        >
          <DxEditing
            :allow-updating="false"
            :allow-adding="false"
            :allow-deleting="false"
            mode="cell"
          />
          <DxFilterRow :visible="true" />
          <DxFilterPanel :visible="true" />
          <DxExport :enabled="true" :allow-export-selected-data="true" />
          <DxHeaderFilter :visible="true" />
          <DxPaging :enabled="false" />
          <DxColumn data-field="EVRAKNO" caption="Evrak No" sort-order="asc" />
          <DxColumn data-field="SENKRON" caption="Durumu" />
          <DxSummary>
            <DxTotalItem
              column="EVRAKNO"
              summary-type="count"
              display-format="Evrak Sayısı: {0}"
            />
          </DxSummary>
        </DxDataGrid>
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
  DxPaging,
  DxScrolling,
  DxEditing,
  DxFormat,
  DxLookup,
  DxToolbar,
  DxItem,
} from "devextreme-vue/data-grid";
import DataSource from "devextreme/data/data_source";
import ArrayStore from "devextreme/data/array_store";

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
    DxFormat,
    DxLoadPanel,
    DxMasterDetail,
    DxColumnFixing,
    DxStateStoring,
    DxHeaderFilter,
    DxFilterPanel,
    DxColumnChooser,
    DxPager,
    DxPaging,
    DxScrolling,
    DxEditing,
    DxLookup,
    DxToolbar,
    DxItem,
    ArrayStore,
    DataSource,
  },
  data() {
    return {
      dataSource: new DataSource({
        store: new ArrayStore({
          data: null,
        }),
      }),
      options: [],
      pageSizes: [20, 50, 100, 200, 500],
    };
  },

  methods: {
    async evraklariGetir() {
      this.$vs.loading();
      //#region  FISLERI GETIR
      this.dataSource = new DataSource({
        store: new ArrayStore({
          data: null,
        }),
      });
      var kriterler1 = {
        queryKey: "LogoFisListesiGetir",
      };
      var logoResponse = await this.$http.post(
        "v1/Dynamic/GetQueryReplaceData",
        kriterler1
      );

      var logoFisleri = JSON.parse(logoResponse.data.data.dataJson);
      kriterler1 = {
        queryKey: "DinamoFisListesiGetir",
      };
      var dinamoResponse = await this.$http.post(
        "v1/Dynamic/GetQueryReplaceData",
        kriterler1
      );
      var dinamoFisleri = JSON.parse(dinamoResponse.data.data.dataJson);
      //#endregion

      //#region FISLERI HESAPLA
      var satirlar = [];
      for (var logoFisi of logoFisleri) {
        var satir = satirlar.filter(
          (q) => q.EVRAKNO.trim() == logoFisi.EVRAKNO.trim()
        );
        if (satir.length > 0) {
          satir[0].SENKRON = "✅";
        } else {
          satirlar.push({
            SENKRON: "📌",
            EVRAKNO: logoFisi.EVRAKNO.trim(),
          });
        }
      }

      for (var dinamoFisi of dinamoFisleri) {
        var satir = satirlar.filter(
          (q) => q.EVRAKNO.trim() == dinamoFisi.EVRAKNO.trim()
        );
        if (satir.length > 0) {
          satir[0].SENKRON = "✅";
        } else {
          satirlar.push({
            SENKRON: "📌",
            EVRAKNO: dinamoFisi.EVRAKNO.trim(),
          });
        }
      }
      //#endregion

      satirlar.forEach((or) => {
        this.dataSource
          .store()
          .insert(or)
          .then(() => this.dataSource.reload());
      });

      this.$vs.loading.close();
    },
  },
  mounted() {
    this.evraklariGetir();
  },
  created() {},
};
</script>
<style lang="scss">
@import "@/assets/scss/vuexy/pages/profile.scss";
</style>
