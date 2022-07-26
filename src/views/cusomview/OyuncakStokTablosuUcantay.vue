 <template>
  <div>
    <div class="vx-row">
      <div class="vx-col w-full lg:w-full">
        <div
          class="vx-col w-full lg:w-2/12"
          style="
            height: 100%;
            padding-left: 3px;
            padding-right: 3px;
            float: right !important;
          "
        >
          <vs-button
            color="success"
            icon="icon-print"
            icon-pack="feather"
            class="w-full"
            style="height: 100%; float: right !important"
            @click="listele"
          >
            LİSTELE
          </vs-button>
        </div>
      </div>
      <div class="vx-col w-full lg:w-full">
        <div class="vx-row w-full" style="margin-left: 0px">
          <div class="vx-row w-full" style="width: 100%; margin: 0px">
            <DxDataGrid
              id="gridContainer"
              :data-source="dataSource"
              :show-borders="true"
              :remote-operations="false"
              :column-min-width="50"
              :show-row-lines="true"
              :word-wrap-enabled="true"
            >
              <DxLoadPanel :enabled="true" />
              <DxScrolling mode="virtual" />
              <DxSorting mode="none" />
              <DxColumnFixing :enabled="true" />
              <DxEditing
                :allow-updating="false"
                :allow-adding="false"
                mode="grid"
                :allow-deleting="false"
                :use-icons="false"
              /><DxColumnFixing :enabled="true" />

              <DxPaging :page-size="0" />
              <DxPager
                :show-page-size-selector="true"
                allowed-page-sizes="20"
                :show-info="false"
              />
              <DxHeaderFilter :visible="true" />
              <DxFilterRow :visible="true" />
              <DxFilterPanel :visible="true" />
              <DxColumn data-field="ID" caption="ID" :visible="false" />
              <DxGrouping :auto-expand-all="true" />
              <DxGroupPanel :visible="true" />
              <DxSummary>
                <DxGroupItem
                  column="STOK"
                  summary-type="sum"
                  :show-in-group-footer="true"
                  value-format="0,###"
                  display-format="Stok: {0}"
                />
                <DxGroupItem
                  column="SIPARIS"
                  summary-type="sum"
                  :show-in-group-footer="true"
                  value-format="0,###"
                  display-format="Sipariş: {0}"
                />
                <DxGroupItem
                  column="TOPLAM"
                  summary-type="sum"
                  :show-in-group-footer="true"
                  value-format="0,###"
                  display-format="Toplam: {0}"
                />
              </DxSummary>
              <DxColumn
                data-field="GRUBU"
                :group-index="0"
                caption="Ürün Grubu"
                :allow-gruping="true"
                :allow-editing="false"
                :visible="true"
              />
              <DxColumn
                data-field="KOD"
                caption="Stok Kodu"
                :allow-editing="false"
                :visible="true"
              />
              <DxColumn
                data-field="AD"
                caption="Stok Adı"
                :allow-editing="false"
                :visible="true"
              />
              <DxColumn
                data-field="STOK"
                caption="Stok Miktarı"
                :allow-editing="true"
                dataType="number"
                format="#,##0"
                :visible="true"
              />
              <DxColumn
                data-field="STOKDIB"
                caption="Stok DIB"
                :allow-editing="true"
                dataType="number"
                format="#,##0"
                :visible="true"
              />
              <DxColumn
                data-field="SIPARIS"
                caption="Yoldakiler"
                format="#,##0"
                dataType="number"
                :allow-editing="false"
                :visible="true"
              />
              <DxColumn
                data-field="TOPLAM"
                caption="Toplam"
                dataType="number"
                format="#,##0"
                :allow-editing="false"
                :visible="true"
              />
              <DxColumn
                data-field="AYLIK"
                caption="Aylık Tüketim"
                dataType="number"
                format="#,##0"
                :allow-editing="false"
                :visible="true"
              />
              <DxColumn
                data-field="DEPOGIRISTARIH"
                caption="Depo Giriş Tarihi"
                dataType="date"
                format="dd/MM/yyyy"
                :allow-editing="false"
                :visible="true"
              />
              <DxColumn
                data-field="STOK_BITIS_TARIHI"
                caption="Stok Bitiş Tarihi"
                dataType="date"
                format="dd/MM/yyyy"
                :allow-editing="false"
                :visible="true"
              />

              <DxColumn
                data-field="STOK_YOL_BITIS_TARIHI"
                caption="Stok + Yol Bitiş Tarihi"
                dataType="date"
                format="dd/MM/yyyy"
                :allow-editing="false"
                :visible="true"
              />
            </DxDataGrid>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import {
  DxDataGrid,
  DxGroupItem,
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
  DxForm,
  DxPaging,
  DxScrolling,
  DxSorting,
  DxEditing,
  DxFormat,
  DxLookup,
  DxToolbar,
  DxItem,
} from "devextreme-vue/data-grid";
import flatPickr from "vue-flatpickr-component";
import { FormWizard, TabContent } from "vue-form-wizard";
import "vue-form-wizard/dist/vue-form-wizard.min.css";
import { DxPopup } from "devextreme-vue/popup";
import { DxScrollView } from "devextreme-vue/scroll-view";
import DxButton from "devextreme-vue/button";
import DxCheckBox from "devextreme-vue/check-box";
import "flatpickr/dist/flatpickr.css";
import DxDateBox from "devextreme-vue/date-box";
import Datepicker from "vue2-datepicker";
import "vue2-datepicker/index.css";
import DateBox from "devextreme/ui/date_box";
import notify from "devextreme/ui/notify";
import DataSource from "devextreme/data/data_source";
import ArrayStore from "devextreme/data/array_store";
import Field from "./customSelect/Field";
import Item from "./customSelect/Item";
import DxSelectBox from "devextreme-vue/select-box";
import DxTextArea from "devextreme-vue/text-area";
import DxTextBox from "devextreme-vue/text-box";
import {
  DxValidator,
  DxRequiredRule,
  DxCompareRule,
  DxEmailRule,
  DxPatternRule,
  DxStringLengthRule,
  DxRangeRule,
  DxAsyncRule,
} from "devextreme-vue/validator";
import vSelect from "vue-select";

export default {
  props: ["url", "comp"],
  components: {
    DxCheckBox,
    DxGroupItem,
    flatPickr,
    DxPopup,
    DxLoadPanel,
    DxSorting,
    Datepicker,
    DxScrollView,
    DxForm,
    vSelect,
    Field,
    Item,
    DxSelectBox,
    DxTextArea,
    DxTextBox,
    DxButton,
    FormWizard,
    TabContent,
    DxDataGrid,
    DxDateBox,
    DateBox,
    notify,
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
    DxValidator,
    DxRequiredRule,
    DxCompareRule,
    DxEmailRule,
    DxPatternRule,
    DxStringLengthRule,
    DxRangeRule,
    DxAsyncRule,
  },
  data() {
    return {
      dataSource: new DataSource({
        store: new ArrayStore({
          data: null,
          key: "ID",
        }),
      }),
      source: new DataSource({
        store: new ArrayStore({
          data: null,
          key: "ID",
        }),
      }),

      pageSizes: [50, 100, 200, 500],
      filterBuilderPopupPosition: {
        of: window,
        at: "top",
        my: "top",
        offset: { y: 10 },
      },
    };
  },

  async created() {},
  methods: {
    async listele() {
      this.$vs.loading();

      var responseParam = await this.$http.get(
        "GenelAmacli/GetByRef01In?ref01=OyuncakStokTablosuUcantay"
      );

      var responseData = await this.$http.get(
        "GenelAmacli/GetByRef01?ref01=OyuncakStokTablosuUcantay"
      );

      this.kriterler1 = {
        metin1: responseParam.data,
        queryKey: "OyuncakStokTablosuUcantay",
      };
      var response = await this.$http.post(
        "v1/Dynamic/GetQueryReplaceData",
        this.kriterler1
      );

      var degerT = JSON.parse(response.data.data.dataJson);
      //console.log(degerT);

      degerT.forEach((or) => {
        var dbdat = responseData.data.filter((s) => s.reftexT02 == or.KOD)[0];
        or.GRUBU = dbdat.reftexT04;
        or.AYLIK = dbdat.refnuM06;

        if (or.AYLIK > 0) {
          const d = new Date();
          //console.log(Math.floor((or.STOK / dbdat.refnuM06) * 30));
          d.setDate(d.getDate() + Math.floor((or.STOK / dbdat.refnuM06) * 30));
          or.STOK_BITIS_TARIHI = d;

          const e = new Date();
          e.setDate(
            e.getDate() +
              Math.floor(((or.STOK + or.SIPARIS) / dbdat.refnuM06) * 30)
          );
          or.STOK_YOL_BITIS_TARIHI = e;
        }

        this.dataSource
          .store()
          .insert(or)
          .then(() => this.dataSource.reload());
      });
      this.$vs.loading.close();
    },
    formatDate(newDate) {
      return moment(newDate).format("DD/MM/YYYY");
    },
  },
  mounted() {},
};
</script>

<style lang="scss">
@import "@/assets/scss/vuexy/pages/profile.scss";
</style>
<style>
#gridContainer {
  height: 650px;
}
</style>
