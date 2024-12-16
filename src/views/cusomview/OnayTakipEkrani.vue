<template>
  <div>
    <div class="vx-row">
      <div class="vx-col w-full lg:w-6/12"></div>
      <div class="vx-col w-full lg:w-2/12 mt-1">
        <vs-button
          color="warning"
          icon="icon-print"
          icon-pack="feather"
          class="w-full mt-6"
          @click="temizle()"
          >Temizle
        </vs-button>
      </div>
      <div class="vx-col w-full lg:w-2/12">
        <vs-input
          v-model="evrakNo"
          label="Onay Bekleyen Evrak"
          class="w-full"
        ></vs-input>
      </div>
      <div class="vx-col w-full lg:w-2/12 mt-1">
        <vs-button
          color="success"
          icon="icon-print"
          icon-pack="feather"
          class="w-full mt-6"
          @click="listele()"
          >Evrak Bul
        </vs-button>
      </div>
    </div>
    <div class="vx-row mt-3">
      <div class="vx-col w-full">
        <DxDataGrid
          :data-source="dataSource"
          height="67vh"
          :word-wrap-enabled="true"
          :show-borders="true"
          :show-row-lines="true"
          :row-alternation-enabled="true"
          :allow-column-reordering="true"
          :allow-column-resizing="true"
          :column-auto-width="true"
          :remote-operations="false"
          :column-min-width="50"
        >
          <DxPager
            :allowed-page-sizes="pageSizes"
            :show-page-size-selector="true"
          />
          <DxPaging :page-size="50" />
          <DxColumnFixing :enabled="true" />
          <DxColumnChooser :enabled="true" />
          <DxGroupPanel :visible="false" />
          <DxHeaderFilter :visible="true" />
          <DxFilterRow :visible="true" />
          <DxFilterPanel :visible="true" />
          <DxGrouping :auto-expand-all="false" />
          <DxExport :enabled="true" :allow-export-selected-data="true" />
          <DxEditing
            :allow-updating="false"
            :allow-adding="false"
            :allow-deleting="false"
            mode="cell"
          />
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
} from "devextreme-vue/data-grid";
import moment from "moment";
import notify from "devextreme/ui/notify";
import DataSource from "devextreme/data/data_source";
import ArrayStore from "devextreme/data/array_store";
import vSelect from "vue-select";
export default {
  components: {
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
    moment,
    notify,
    DataSource,
    ArrayStore,
    vSelect,
  },
  data() {
    return {
      pageSizes: [50, 100, 200, 500],
      dataSource: new DataSource({
        store: new ArrayStore({
          data: null,
          key: "ID",
        }),
      }),
      evrakNo: "",
    };
  },
  methods: {
    async temizle() {
      this.evrakNo = "";
      this.dataSource = new DataSource({
        store: new ArrayStore({
          data: null,
        }),
      });
    },
    async listele() {
      this.$vs.loading();
      this.kriterler1 = {
        metin1: this.evrakNo,
        queryKey: "OnayTakipEkraniKriterli",
      };
      await this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then((response) => {
          if (response.status == 200) {
            var satirlar = JSON.parse(response.data.data.dataJson);
            this.dataSource = new DataSource({
              store: new ArrayStore({
                data: satirlar,
              }),
            });
            this.$vs.loading.close();
          }
        })
        .catch((error) => {
          this.$vs.loading.close();
          this.$vs.notify({
            title: "Hata",
            text: error.response.data.Message,
            color: "red",
            position: "top-center",
          });
        });
    },
  },
};
</script>

<style></style>
