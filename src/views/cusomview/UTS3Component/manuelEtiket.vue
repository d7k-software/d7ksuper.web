<template>
  <div class="w-full">
    <div class="vx-row mt-2">
      <div class="vx-col w-full lg:w-3/12"></div>
      <div class="vx-col w-full lg:w-9/12"></div>
    </div>
    <div class="vx-row mt-2">
      <div class="vx-col w-full">
        <DxDataGrid
          :data-source="dataSource"
          :word-wrap-enabled="true"
          :show-borders="true"
          :show-row-lines="true"
          :row-alternation-enabled="false"
          :allow-column-reordering="true"
          :allow-column-resizing="true"
          :column-auto-width="true"
          :remote-operations="false"
          column-resizing-mode="widget"
          :column-min-width="80"
          height="50vh"
        >
          <DxPager
            :allowed-page-sizes="pageSizes"
            :show-page-size-selector="true"
          />
          <DxPaging :page-size="50" />
          <DxColumnFixing :enabled="false" />
          <DxColumnChooser :enabled="false" />
          <DxGroupPanel :visible="false" />
          <DxHeaderFilter :visible="true" />
          <DxFilterRow :visible="true" />
          <DxFilterPanel :visible="false" />
          <DxGrouping :auto-expand-all="false" />
          <DxExport :enabled="false" />
          <DxEditing
            :allow-updating="false"
            :allow-adding="false"
            :allow-deleting="false"
            mode="cell"
          />
          <!-- <DxSelection mode="single" :allowSelectAll="true" :width="40" /> -->
          <DxColumn
            data-field="KOD"
            caption="Kod"
            :allow-editing="false"
            :width="90"
          />
          <DxColumn data-field="AD" caption="Ad" :allow-editing="false" />
          <DxColumn data-field="MPS" caption="Mps No" :allow-editing="false" />
          <DxColumn
            :width="100"
            data-field="BASKISAYI"
            caption="Baskı Sayısı"
            data-type="number"
            format="#,###"
            :allow-editing="false"
          />
          <DxColumn
            :width="100"
            data-field="URTBAK"
            caption="Mps Bakiyesi"
            data-type="number"
            format="#,###"
            :allow-editing="false"
          />
          <DxColumn
            :width="100"
            data-field="FIR"
            caption="Fire"
            data-type="number"
            format="#,###"
            :allow-editing="false"
          />

          <DxColumn
            :width="140"
            :fixed="true"
            caption="İşlemler"
            fixedPosition="right"
            cellTemplate="KartTemplate"
          ></DxColumn>

          <template #KartTemplate="{ data }">
            <div class="vx-row">
              <div class="vx-col w-full">
                <vs-button
                  class="w-full"
                  style="padding: 7px"
                  size="small"
                  color="danger"
                  >Seç
                </vs-button>
              </div>
            </div>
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
} from "devextreme-vue/data-grid";
import moment from "moment";
import notify from "devextreme/ui/notify";
import { BTabs, BTab } from "bootstrap-vue";
import DxButton from "devextreme-vue/button";
import { DxItem } from "devextreme-vue/form";
import DataSource from "devextreme/data/data_source";
import ArrayStore from "devextreme/data/array_store";

export default {
  props: {
    evrak: {
      type: Object,
      required: true,
    },
    mps1: {
      type: Object,
      required: true,
    },
    mps2: {
      type: Object,
      required: true,
    },
  },
  components: {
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
    notify,
    moment,
  },
  data() {
    return {
      dataSource: new DataSource({
        store: new ArrayStore({
          data: null,
          key: "ID",
        }),
      }),
      pageSizes: [50, 100, 200, 500],
    };
  },

  created() {
    this.getTable();
    console.log("this.malEvrak", this.evrak);
    console.log("this.malMps1", this.mps1);
    console.log("this.malMps2", this.mps2);
  },
  methods: {
    async formSearch() {
      this.kriterler1 = {
        metin1: this.transfer.barkod,
        queryKey: "Uts3MlzTrsGetStok01",
      };
      this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then((response) => {
          var satirlar = JSON.parse(response.data.data.dataJson);
          if (satirlar.length > 0) {
            var satir = satirlar[0];
            console.log(satir);
          }
        })
        .catch((error) => {
          this.$vs.loading.close();
          this.$vs.notify({
            title: "Hata",
            text: error.response.data,
            color: "danger",
            position: "top-center",
          });
        });
    },
    async getTable() {
      this.kriterler1 = {
        metin1: this.evrak && this.evrak.TEZGAH ? this.evrak.TEZGAH : "",
        metin2: this.mps1 && this.mps1.MPSNO ? this.mps1.MPSNO : "",
        metin3: this.mps2 && this.mps2.MPSNO ? this.mps2.MPSNO : "",
        queryKey: "Uts3ManUrtForm2Ac",
      };
      this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then((response) => {
          var satirlar = JSON.parse(response.data.data.dataJson);
          console.log(satirlar);
          satirlar.forEach((or) => {
            this.dataSource
              .store()
              .insert(or)
              .then(() => this.dataSource.reload());
          });
        })
        .catch((error) => {
          this.$vs.loading.close();
          this.$vs.notify({
            title: "Hata",
            text: error.response.data,
            color: "danger",
            position: "top-center",
          });
        });
    },
  },
};
</script>

<style></style>
