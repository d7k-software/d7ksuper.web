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
          >LİSTELE</vs-button>
        </div>
      </div>
      <div class="vx-row w-full" style="margin-left: 0px;margin-top: 10px;">
        <div class="vx-col w-full lg:w-full">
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
              />
              <DxColumnFixing :enabled="true" />

              <DxPaging :page-size="0" />
              <DxPager :show-page-size-selector="true" allowed-page-sizes="20" :show-info="false" />
              <DxExport :enabled="true" :allow-export-selected-data="true" />
              <DxHeaderFilter :visible="true" />
              <DxFilterRow :visible="true" />
              <DxFilterPanel :visible="true" />
              <DxColumn data-field="ID" caption="ID" :visible="false" />
              <DxGrouping :auto-expand-all="true" />
              <DxGroupPanel :visible="true" />

              <DxColumn
                data-field="ANAGRUP"
                :group-index="0"
                caption="Ürün Grubu"
                :allow-gruping="true"
                :allow-editing="false"
                :visible="true"
              />
              <DxColumn
                data-field="MALZEME_CINSI"
                caption="Malzeme Cinsi"
                :allow-editing="false"
                :visible="true"
              />
              <DxColumn
                data-field="ANLIK_STOK_MALIYET"
                caption="Mevcut Stok Maliyeti"
                :allow-editing="true"
                data-type="number"
                format="#,##0"
                :visible="true"
              />

              <DxColumn
                data-field="ONCEKI_STOK_MALIYET"
                caption="30 Gün Önceki Maliyet"
                :allow-editing="true"
                data-type="number"
                format="#,##0"
                :visible="true"
              />

              <DxColumn
                data-field="MEVCUT_STOK_GUN"
                caption="Mevcut Stok Gün"
                :allow-editing="true"
                data-type="number"
                format="#,##0"
                :visible="true"
              />

              <DxColumn
                data-field="HEDEF_STOK_GUN"
                caption="Hedef Stok Gün"
                :allow-editing="true"
                data-type="number"
                format="#,##0"
                :visible="true"
              />

              <DxColumn
                data-field="HEDEF_STOK_MALIYET"
                caption="Hedef Stok Maliyet"
                :allow-editing="true"
                data-type="number"
                format="#,##0"
                :visible="true"
              />

              <DxColumn
                data-field="FARK"
                caption="Fark"
                :allow-editing="true"
                data-type="number"
                format="#,##0"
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
  DxItem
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
  DxAsyncRule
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
    DxAsyncRule
  },
  data() {
    return {
      dataSource: new DataSource({
        store: new ArrayStore({
          data: null,
          key: "ID"
        })
      }),
      pageSizes: [50, 100, 200, 500],
      filterBuilderPopupPosition: {
        of: window,
        at: "top",
        my: "top",
        offset: { y: 10 }
      }
    };
  },

  async created() {},
  methods: {
    async listele() {
      this.$vs.loading();

      this.dataSource = new DataSource({
        store: new ArrayStore({
          data: null,
          key: "ID"
        })
      });

      var responseData = await this.$http.get(
        "GenelAmacli/GetByRef01?ref01=TurnOverHedefRaporuParametreleri"
      );

      //console.log(responseData);

      //-----------------------------------------------------------
      this.kriterler1 = {
        queryKey: "TurnOverUrunGruplari"
      };
      var response = await this.$http.post(
        "v1/Dynamic/GetQueryReplaceData",
        this.kriterler1
      );
      var deger0 = JSON.parse(response.data.data.dataJson);

      //-----------------------------------------------------------

      this.kriterler1 = {
        queryKey: "TurnOverSuankiStoklarVeMaliyeti"
      };
      var response = await this.$http.post(
        "v1/Dynamic/GetQueryReplaceData",
        this.kriterler1
      );
      var deger1 = JSON.parse(response.data.data.dataJson);

      //-----------------------------------------------------------

      this.kriterler1 = {
        queryKey: "TurnOverEksi30GunStoklarVeMaliyeti"
      };
      var response = await this.$http.post(
        "v1/Dynamic/GetQueryReplaceData",
        this.kriterler1
      );
      var deger2 = JSON.parse(response.data.data.dataJson);

      //-----------------------------------------------------------

      deger0.forEach(or => {
        var dbdat0 = responseData.data.filter(
          s => s.reftexT02 == or.ANAGRUP && s.reftexT03 == or.MALZEME_CINSI
        )[0];
        var dbdat1 = deger1.filter(
          s => s.ANAGRUP == or.ANAGRUP && s.MALZEME_CINSI == or.MALZEME_CINSI
        )[0];
        var dbdat2 = deger2.filter(
          s => s.ANAGRUP == or.ANAGRUP && s.MALZEME_CINSI == or.MALZEME_CINSI
        )[0];
        or.ANLIK_STOK_MALIYET = dbdat1 != null ? dbdat1.TUTAR : 0;
        or.ONCEKI_STOK_MALIYET = dbdat2 != null ? dbdat2.TUTAR : 0;
        or.MEVCUT_STOK_GUN =
          or.ONCEKI_STOK_MALIYET > 0 && or.ANLIK_STOK_MALIYET > 0
            ? 30 / (or.ONCEKI_STOK_MALIYET / or.ANLIK_STOK_MALIYET)
            : 0;
        or.HEDEF_STOK_GUN = dbdat0 != null ? dbdat0.refnuM01 : 0;
        or.HEDEF_STOK_MALIYET =
          or.ANLIK_STOK_MALIYET > 0 && or.MEVCUT_STOK_GUN > 0
            ? (or.ANLIK_STOK_MALIYET / or.MEVCUT_STOK_GUN) * or.HEDEF_STOK_GUN
            : 0;
        or.FARK = or.ANLIK_STOK_MALIYET - or.HEDEF_STOK_MALIYET;
        this.dataSource
          .store()
          .insert(or)
          .then(() => this.dataSource.reload());
      });
      this.$vs.loading.close();
    },
    formatDate(newDate) {
      return moment(newDate).format("DD/MM/YYYY");
    }
  },
  mounted() {}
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
