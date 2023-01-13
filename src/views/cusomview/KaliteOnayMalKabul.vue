<template>
  <div class="hello">
    <div class="vx-row w-full">
      <div class="vx-col w-full lg:w-11/12" style="float: right"></div>
      <div class="vx-col w-full lg:w-1/12" style="float: right">
        <vs-button class="w-full" @click="listele()">LİSTELE</vs-button>
      </div>
    </div>
    <div class="vx-row w-full" style="margin-top: 10px">
      <div class="vx-col w-full">
        <DxDataGrid
          :data-source="dataSource"
          height="650px"
          :word-wrap-enabled="true"
          :show-borders="true"
          :show-row-lines="true"
          :row-alternation-enabled="true"
          :allow-column-reordering="true"
          :allow-column-resizing="true"
          :column-auto-width="true"
          :remote-operations="false"
          column-resizing-mode="widget"
          :column-min-width="50"
        >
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
            :allow-updating="false"
            :allow-adding="false"
            :allow-deleting="false"
          />

          <DxColumn
            :width="120"
            data-field="KALITEONAY"
            caption="Kalite Onay"
            :allow-editing="false"
          />
          <DxColumn
            data-field="IRSSERI"
            alignment="right"
            dataType="number"
            caption="İrsaliye Seri No"
            :allow-editing="false"
          />
          <DxColumn
            data-field="TEDARIKCIIRSALIYENO"
            alignment="right"
            dataType="number"
            caption="Ted. İrs No"
            :allow-editing="false"
          />

          <DxColumn
            :width="90"
            data-field="IRSALIYETARIHI"
            caption="İrsaliye Tarihi"
            :allow-editing="false"
            data-type="date"
            sort-order="desc"
          >
          </DxColumn>

          <DxColumn
            :width="130"
            data-field="STOK_KODU"
            caption="Stok Kodu"
            :allow-editing="false"
          />
          <DxColumn
            data-field="STOK_ADI"
            caption="Stok Adı"
            :allow-editing="false"
          />

          <DxColumn data-field="DEPO" caption="Depo" :allow-editing="false" />
          <DxColumn
            data-field="MIKTAR"
            alignment="right"
            dataType="number"
            caption="Miktar"
            :allow-editing="false"
          />
          <DxColumn data-field="BIRIM" caption="Birim" :allow-editing="false" />

          <DxColumn
            :width="90"
            data-field="EVRAKTARIHI"
            caption="Evrak Tarihi"
            :allow-editing="false"
            data-type="date"
          >
          </DxColumn>

          <DxColumn
            data-field="TEDARIKLOT"
            caption="T. Lot No"
            :allow-editing="false"
          />

          <DxColumn
            data-field="UCTLOTNUMARASI"
            caption="UCT Lot No"
            :allow-editing="false"
          />

          <DxColumn
            data-field="SERINO"
            caption="Seri No"
            :allow-editing="false"
          />
          <DxColumn
            :width="90"
            data-field="URT_TARIH"
            caption="Uretim Tarihi"
            :allow-editing="false"
            data-type="date"
          />
          <DxColumn
            :width="90"
            data-field="SKT_TARIH"
            caption="SKT Tarih"
            :allow-editing="false"
            data-type="date"
          />
          <DxColumn
            data-field="EVRAK_NO"
            caption="Evrak No"
            :allow-editing="false"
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

export default {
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
    DxCheckBox,
    DxScrollView,
    DxDateBox,
    DxSummary,
    DxTotalItem,
    DatePicker,
  },
  data() {
    return {
      filterBuilderPopupPosition: {
        of: window,
        at: "top",
        my: "top",
        offset: { y: 10 },
      },
      pageSizes: [50, 100, 200, 500],
      dataSource: new DataSource({
        store: new ArrayStore({
          data: null,
          key: "ID",
        }),
      }),

      languages: lang,
    };
  },

  methods: {
    async listele() {
      this.dataSource = new DataSource({
        store: new ArrayStore({
          data: null,
          key: "ID",
        }),
      });

      this.kriterler1 = {
        queryKey: "MalKabulKaliteRaporu",
      };
      await this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then((response) => {
          this.$vs.loading.close();
          if (response.status == 200) {
            this.$vs.notify({
              title: "Başarılı",
              text: "İşlem Başarılı.",
              color: "success",
              position: "top-center",
            });
            var satirlar = JSON.parse(response.data.data.dataJson);
            console.log(satirlar);
            satirlar.forEach((or) => {
              this.dataSource
                .store()
                .insert(or)
                .then(() => this.dataSource.reload());
            });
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
<style type="text/css">
.ColumnsAutomatic {
  background-color: #b9ceff;
}
.ColumnsColor {
  background-color: #f8f8ff;
}
</style>
