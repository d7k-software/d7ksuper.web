<template>
  <div>
    <!-- İş Listesi -->
    <div v-if="component == 'main'">
      <div class="flex w-full justify-end mb-4">
        <vs-button @click="component = 'add'" :color="colorx" :gradient-color-secondary="colorx2" type="gradient"
          icon-pack="feather" icon="icon-plus">İş
          Ekle</vs-button>
      </div>
      <DxDataGrid :data-source="dataSource" :show-borders="true" :remote-operations="false" :word-wrap-enabled="true"
        :column-min-width="50" :allow-column-reordering="true" :column-auto-width="true"
        :selected-row-keys="selectedItemKeys">
        <DxColumnChooser :enabled="true" />
        <DxLoadPanel :enabled="true" />
        <DxPaging :page-size="50" />
        <DxPager :show-page-size-selector="true" :allowed-page-sizes="pageSizes" :show-info="true" />

        <DxEditing :allow-updating="false" :allow-adding="false" mode="grid" :allow-deleting="false"
          :use-icons="false" />
        <DxColumnFixing :enabled="true" />
        <DxFilterRow :visible="true" />

        <DxHeaderFilter :visible="true" />
        <DxExport :enabled="true" :allow-export-selected-data="true" />
        <DxColumn data-field="EVRAKNO" caption="Evrak No" />
        <DxColumn data-field="CH_ADI" caption="Müşteri Adı" />
        <DxColumn data-field="PROJE_ADI" caption="Proje" />
        <DxColumn data-field="ACIKLAMA" caption="Açıklama" />
        <DxColumn data-field="OLUSTURAN" caption="Oluşturan" />
        <DxColumn data-field="BASTARIH" caption="Tarih" data-type="date" sort-order="desc" format="dd.MM.yyyy" />
        <DxColumn data-field="PERSONEL_SAAT" caption="Çalışma Saati" />
      </DxDataGrid>
    </div>
    <!-- İş Listesi -->

    <!-- İş Ekleme -->
    <div v-else>
      <div class="flex w-full justify-start mb-4">
        <vs-button icon-pack="feather" icon="icon-arrow-left-circle" @click="component = 'main'" :color="colorx"
          :gradient-color-secondary="colorx2" type="gradient">İş
          Listesine Dön</vs-button>
      </div>
      <div>
        <div class="vx-row">
          <div class="vx-col sm:w-1/2 w-full mb-2">
            <vs-select class="selectExample" label="Müşteri Seç" @input-change="search" v-model="selectedCustomer">
              <vs-select-item :key="index" :value="item.value" :text="item.text" v-for="item, index in options2" />
            </vs-select>
          </div>
          <div class="vx-col sm:w-1/2 w-full mb-2">
            <vs-input class="w-full" label-placeholder="Last Name" v-model="input26" />
          </div>
        </div>
        <div class="vx-row">
          <div class="vx-col sm:w-1/2 w-full mb-2">
            <vs-input class="w-full" label-placeholder="City" v-model="input27" />
          </div>
          <div class="vx-col sm:w-1/2 w-full mb-2">
            <vs-input class="w-full" label-placeholder="Country" v-model="input28" />
          </div>
        </div>
        <div class="vx-row">
          <div class="vx-col sm:w-1/2 w-full mb-2">
            <vs-input class="w-full" label-placeholder="Company" v-model="input29" />
          </div>
          <div class="vx-col sm:w-1/2 w-full mb-6">
            <vs-input type="email" class="w-full" label-placeholder="Email" v-model="input30" />
          </div>
        </div>
        <div class="vx-row">
          <div class="vx-col w-full mb-6">
            <vs-checkbox class="inline-flex" v-model="check7">Remember Me</vs-checkbox>
          </div>
        </div>
        <div class="vx-row">
          <div class="vx-col w-full">
            <vs-button class="mr-3 mb-2">Submit</vs-button>
            <vs-button color="warning" type="border" class="mb-2"
              @click="input25 = input26 = input27 = input28 = input29 = input30 = ''; check7 = false;">Reset</vs-button>
          </div>
        </div>
      </div>
    </div>
    <!-- İş Ekleme -->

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
import "vue-datepicker-ui/lib/vuedatepickerui.css";
import VueDatepickerUi from "vue-datepicker-ui";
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
import * as lang from "vuejs-datepicker/src/locale";
import { mapGetters } from "vuex";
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
    lang,
    DxCheckBox,
    DxGroupItem,
    flatPickr,
    DxPopup,
    DxLoadPanel,
    DxSorting,
    Datepicker: VueDatepickerUi,
    VueDatepickerUi,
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
      colorx: '#8652FF',
      colorx2: '#3EC9D6',
      pageSizes: [50, 100, 200, 500],
      selectedItemKeys: [],
      component: 'main'
    };
  },

  async created() {
  },
  methods: {
  },
  async mounted() {
    await this.$store.dispatch("d7kWorkListStore/fetchAllProject")
    this.$store.dispatch("d7kWorkListStore/fetchWorkList")
    this.$store.dispatch("d7kWorkListStore/fetchWorkListCustomerList")
  },
  computed: {
    ...mapGetters("d7kWorkListStore", {
      workList: "getWorkList",
    }),
    dataSource() {
      return new DataSource({
        store: new ArrayStore({
          data: this.workList,
          key: "EVRAKNO"
        })
      });
    }
  },
  watch: {
    // workList(newVal) {
    //   newVal.forEach(or => {
    //     this.dataSource
    //       .store()
    //       .insert(or)
    //       .then(() => this.dataSource.reload());
    //   });
    // }
  },
};
</script>

<style lang="scss">
@import "@/assets/scss/vuexy/pages/profile.scss";
</style>
<style>
.stroke {
  fill: #ff8400;
  stroke: #ff8400;
}

#gridContainer {
  height: 650px;
}
</style>
