<template>
  <div class="hello">
    <div class="vx-row w-full">
      <div class="vx-col w-full lg:w-8/12" style="float: right"></div>
      <div class="vx-col w-full lg:w-3/12">
        <vx-input-group
          class="mb-base"
          prependClasses="border border-solid border-grey border-r-0"
        >
          <vs-input
            label="İş Emri"
            placeholder="İş Emri"
            v-model="barcodeCode"
            @input="listele()"
            icon-no-border
            class="w-full"
          />
        </vx-input-group>
      </div>
      <div
        class="vx-col w-full lg:w-1/12"
        style="float: right; margin-top: 19px"
      >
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
          <DxColumn data-field="TIP" caption="Tip" :allow-editing="false" />
          <DxColumn
            :width="90"
            data-field="TARIH"
            caption="Tarih"
            :allow-editing="false"
            data-type="date"
            sort-order="desc"
          />

          <DxColumn
            :width="130"
            data-field="EVRAKNO"
            caption="Evrak No"
            :allow-editing="false"
          />
          <DxColumn
            data-field="KOD"
            caption="Stok Kod"
            :allow-editing="false"
          />
          <DxColumn data-field="AD" caption="Stok Ad" :allow-editing="false" />
          <DxColumn
            data-field="URT_MIKTAR"
            alignment="right"
            dataType="number"
            caption="Üretim Mik"
            :allow-editing="false"
          />
          <DxSummary>
            <DxGroupItem
              column="URT_MIKTAR"
              summary-type="sum"
              :show-in-group-footer="true"
              value-format="0,###"
              display-format="Toplam: {0}"
            />
          </DxSummary>

          <DxColumn
            data-field="IS_EMRI_NO"
            caption="İş Emri No"
            :allow-editing="false"
            :group-index="0"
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
            data-field="LOTNUMBER"
            caption="Lot No"
            :allow-editing="false"
          />
          <DxColumn
            data-field="LOTNUMBER_FORMATLI"
            caption="Lot No Formatlı"
            :allow-editing="false"
          />
          <!-- <DxColumn
            :width="90"
            data-field="OLUSTURMA_TARIH"
            caption="Olusturma Tarihi"
            format="dd/MM/yyyy - hh:mm"
            :allow-editing="false"
            data-type="date"
          /> -->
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
  DxGroupItem,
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
      barcodeCode: "",
    };
  },

  methods: {
    async listele() {
      this.$vs.loading();
      this.dataSource = new DataSource({
        store: new ArrayStore({
          data: null,
          key: "ID",
        }),
      });

      this.kriterler1 = {
        metin1: this.barcodeCode,
        queryKey: "UretimFisiKayitlariRaporu",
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
