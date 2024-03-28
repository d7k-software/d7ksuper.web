<template>
  <div>
    <div class="vx-row">
      <div class="vx-col w-full lg:w-8/12">div</div>
      <div class="vx-col w-full lg:w-4/12">div</div>
    </div>
    <vs-popup title="Tarih Güncelle" :active.sync="popupDateUpdate">
      <div class="vx-row" style="height:500px">
        <div class="vx-col lg:w-8/12">div</div>

        <div class="vx-col lg:w-4/12"></div>
      </div>
    </vs-popup>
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
  DxItem
} from "devextreme-vue/data-grid";
import { FormWizard, TabContent } from "vue-form-wizard";
import "vue-form-wizard/dist/vue-form-wizard.min.css";
import { DxPopup } from "devextreme-vue/popup";
import { DxScrollView } from "devextreme-vue/scroll-view";
import DxButton from "devextreme-vue/button";
import DxCheckBox from "devextreme-vue/check-box";

import "flatpickr/dist/flatpickr.css";
import DxDateBox from "devextreme-vue/date-box";
import DateBox from "devextreme/ui/date_box";
import notify from "devextreme/ui/notify";
import moment from "moment";
import GrupPopup from "../grupPopup.vue";
import DxList from "devextreme-vue/list";
import DataSource from "devextreme/data/data_source";
import ArrayStore from "devextreme/data/array_store";
import Field from "./customSelect/Field";
import Item from "./customSelect/Item";
import DxSelectBox from "devextreme-vue/select-box";
import DxTextArea from "devextreme-vue/text-area";
import DxTextBox from "devextreme-vue/text-box";
import { DxDropDownOptions } from "devextreme-vue/lookup";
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
import * as lang from "vuejs-datepicker/src/locale";
import Datepicker from "vuejs-datepicker";
export default {
  props: ["url", "comp"],
  components: {
    DxList,
    DxCheckBox,
    DxPopup,
    GrupPopup,
    DxScrollView,
    DxDropDownOptions,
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
    DxScrolling,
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
    Datepicker,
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
    moment,
    notify
  },
  data() {
    return {
      pageSizes: [50, 100, 200, 500],
      dataSource: new DataSource({
        store: new ArrayStore({
          data: null,
          key: "ID"
        })
      }),
      format: "dd/MM/yyyy",
      oturumSahibi: ""
    };
  },
  computed: {},
  methods: {
    async fiyatIptal(data) {
      // fiyat iptal alanı

      if (this.seciliIptalNedeni == "" || this.seciliIptalNedeni == null) {
        notify("Lütfen İptal Nedeni Seçiniz..!", "error", 3000);
        return;
      } else {
        this.popupIptal = false;
      }

      this.$vs.dialog({
        type: "confirm",
        color: "danger",
        title: `Fiyat İptal`,
        text: "İptal Etmek istediğinizden eminmisiniz.",
        acceptText: "Evet",
        cancelText: "Vazgeç",
        accept: async () => {
          this.$vs.loading();

          this.kriterler1 = {
            queryKey: ""
          };

          await this.$http
            .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
            .then(async response => {
              if (response.status == 200) {
                this.$vs.loading.close();
                this.$vs.dialog({
                  color: "success",
                  title: "Başarılı",
                  text: "İptal başarılı",
                  acceptText: "Kapat",
                  accept: null
                });
              } else {
                this.$vs.loading.close();
                this.$vs.dialog({
                  color: "danger",
                  title: "Hata",
                  text: "İptal başarısız",
                  acceptText: "Kapat",
                  accept: null
                });
              }
            });
        }
      });
    }
  },
  created() {
    var uData = JSON.parse(localStorage.getItem("UserData"));
    this.oturumSahibi = uData;
  }
};
</script>

<style>
</style>