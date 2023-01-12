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
          <DxPaging :enabled="false" />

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
            mode="cell"
          />
          <DxColumn
            data-field="ID"
            caption="ID"
            :visible="false"
            sort-order="desc"
          />
          <DxColumn
            :width="90"
            data-field="BASLANGICTARIH"
            caption="Başlangıç Tarihi"
            :allow-editing="false"
            data-type="date"
          >
          </DxColumn>
          <DxColumn
            :width="100"
            data-field="BITISTARIH"
            caption="Bitiş Tarihi"
            :allow-editing="false"
          >
          </DxColumn>
          <DxColumn
            :width="120"
            data-field="DURSEBEPAD"
            caption="Duruş Sebep Ad"
            :allow-editing="false"
          />

          <DxColumn
            :width="130"
            data-field="DURSEBEPKOD"
            caption="Duruş Sebep Kod"
            :allow-editing="false"
          />
          <DxColumn
            data-field="EVRAKNO"
            caption="Evrak No"
            :allow-editing="false"
          />
          <DxColumn
            data-field="JOBNO"
            caption="İş Emri No"
            :allow-editing="false"
          />

          <DxColumn
            data-field="ISKARTA_MIKTARI"
            alignment="right"
            dataType="number"
            caption="Iskarta Mik"
            :allow-editing="false"
          />
          <DxColumn
            data-field="FIRE_MIKTARI"
            alignment="right"
            dataType="number"
            caption="Fire Mik"
            :allow-editing="false"
          />
          <DxColumn
            data-field="URETIM_MIKTARI"
            alignment="right"
            dataType="number"
            caption="Üretim Mik"
            :allow-editing="false"
          />
          <DxColumn
            data-field="SARF_MIKTARI"
            alignment="right"
            dataType="number"
            caption="Sarf Mik"
            :allow-editing="false"
          />

          <DxColumn
            data-field="OPERATOR"
            caption="Operatör"
            :allow-editing="false"
          />
          <DxColumn
            data-field="VARDIYA"
            caption="Vardiya"
            :allow-editing="false"
          />
          <DxColumn
            data-field="VARDIYA_STATU"
            caption="Vardiya Durum"
            :allow-editing="false"
          />

          <DxColumn data-field="STATU" caption="Durum" :allow-editing="false" />
          <DxColumn
            data-field="SURE"
            alignment="right"
            dataType="number"
            caption="Süre dk"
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
        queryKey: "OperasyonKayitlariGetir",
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
