<template>
  <div class="min-h-max">
    <TransitionGroup name="list">
      <!-- İş Listesi -->
      <div v-if="component == 'main'" :key="'main'">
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
      <div v-else :key="'ekle'">
        <div class="flex w-full justify-start mb-4">
          <vs-button icon-pack="feather" icon="icon-arrow-left-circle" @click="component = 'main'" :color="colorx"
            :gradient-color-secondary="colorx2" type="gradient">İş
            Listesine Dön</vs-button>
        </div>
        <div>
          <div class="vx-row">
            <div class="vx-col sm:w-1/2 w-full mb-2 flex flex-col justify-end">
              <div v-if="selected.customer">
                <label for="" class="vs-select--label input-select-label-primary--active">Müşteri</label>
                <div class="font-bold p-3 text-primary flex justify-between items-center "
                  style="border-radius:5px;border:solid 1px rgba(var(--vs-primary), 1);">
                  {{
                    selected.customer.AD
                  }}
                  <feather-icon icon="XIcon" svgClasses="h-5 w-5" class="cursor-pointer"
                    @click="selected.customer = null" />
                </div>
              </div>
              <vs-select v-else autocomplete class="w-full" label="Müşteri Seç" @input-change="search"
                v-model="selected.customer" :noData="'Ara..'">
                <vs-select-item :key="index" :value="item" :text="item.AD" v-for="item, index in customerOption" />
              </vs-select>
            </div>
            <div class="vx-col sm:w-1/2 w-full mb-2 flex flex-col justify-end">
              <div v-if="selected.system">
                <label for="" class="vs-select--label input-select-label-primary--active">D7K Sistemi</label>
                <div class="font-bold p-3 text-primary flex justify-between items-center"
                  style="border-radius:5px;border:solid 1px rgba(var(--vs-primary), 1);">
                  {{
                    selected.system.AD
                  }}
                  <feather-icon icon="XIcon" svgClasses="h-5 w-5" class="cursor-pointer"
                    @click="selected.system = null" />
                </div>
              </div>
              <vs-select v-else autocomplete class="w-full" label="D7K Sistemi" v-model="selected.system"
                :noData="'Ara..'">
                <vs-select-item :key="index" :value="item" :text="item.AD" v-for="item, index in systemList" />
              </vs-select>
            </div>
          </div>
          <div class="vx-row">
            <div class="vx-col sm:w-1/2 w-full mb-2 flex flex-col justify-start">
              <div v-if="selected.project">
                <label for="" class="vs-select--label input-select-label-primary--active">Proje</label>
                <div class="font-bold p-3 text-primary flex justify-between items-center"
                  style="border-radius:5px;border:solid 1px rgba(var(--vs-primary), 1);">
                  {{
                    selected.project.PROJE_ADI_ASAMA_TANIMI
                  }}
                  <feather-icon icon="XIcon" svgClasses="h-5 w-5" class="cursor-pointer"
                    @click="selected.project = null" />
                </div>
              </div>
              <vs-select v-else autocomplete class="w-full" label="Proje" v-model="selected.project" :noData="'Ara..'">
                <vs-select-item :key="index" :value="item" :text="item.PROJE_ADI_ASAMA_TANIMI"
                  v-for="item, index in projectList" />
              </vs-select>
            </div>
            <div class="vx-col sm:w-1/2 w-full mb-2 flex flex-col justify-end">
              <label for="" class="vs-select--label input-select-label-primary--active">Çalışma Saati</label>
              <vs-slider :min="0" :max="8" icon="access_time" step=1 v-model="selected.workHour" text-fixed="Saat" />
            </div>
          </div>
          <div class="vx-row">
            <div class="vx-col sm:w-1/2 w-full mb-2 z-10">
              <label for="" class="vs-select--label input-select-label-primary--active">Tarih</label>
              <datepicker class="datePick w-full" v-model="selected.date" placeholder="Tarih Seçin" :language="tr"
                :format="'dd/MM/yyyy'" monday-first>
              </datepicker>
              <label for="" class="vs-select--label input-select-label-primary--active mt-8">Çalışma Tipi</label>
              <div class="flex gap-x-6">
                <vs-radio v-model="selected.workType" vs-name="radios1" vs-value="Mesai içi">Mesai içi</vs-radio>
                <vs-radio v-model="selected.workType" vs-name="radios1" vs-value="Mesai Dışı">Mesai Dışı</vs-radio>
                <vs-radio v-model="selected.workType" vs-name="radios1" vs-value="Freelance">Freelance</vs-radio>
              </div>
            </div>
            <div class="vx-col sm:w-1/2 w-full mb-6">
              <label for="" class="vs-select--label input-select-label-primary--active">Açıklama</label>
              <vs-textarea height="200px" placeholder="" v-model="selected.description" />
            </div>
          </div>
          <div class="vx-row">
            <div class="vx-col w-full mb-6">
              <vs-button @click="saveWork" class="w-full" :color="'#FF5900'" :gradient-color-secondary="'#CC0505'"
                type="gradient">Kaydet</vs-button>
            </div>
          </div>
        </div>
      </div>
      <!-- İş Ekleme -->
    </TransitionGroup>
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
import { tr } from "vuejs-datepicker/src/locale";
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
    tr,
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
      tr: tr.Turkish,
      hours: 8,
      selected: {
        customer: null,
        system: null,
        description: null,
        project: null,
        workHour: 8,
        date: null,
        workType: "Mesai içi"
      },

      customerOption: [],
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
    saveWork() {
      this.$store.dispatch("d7kWorkListStore/saveWork", this.selected)
    },
    search(event) {
      if (event.target.value.length > 2) {
        this.customerOption = this.customerList.filter((customer) => {
          return customer.AD.includes(event.target.value.toUpperCase())
        })
      } else {
        this.customerOption = []
      }
    }
  },
  async mounted() {
    await this.$store.dispatch("d7kWorkListStore/fetchAllProject")
    this.$store.dispatch("d7kWorkListStore/fetchWorkList")
    this.$store.dispatch("d7kWorkListStore/fetchWorkListCustomerList")
    this.$store.dispatch("d7kWorkListStore/fetchSystem")
  },
  computed: {
    ...mapGetters("d7kWorkListStore", {
      workList: "getWorkList",
      customerList: "getCustomerList",
      systemList: "getSystemList",
      projectList: "getProject"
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
.datePick input {
  width: 100%;
}

.stroke {
  fill: #ff8400;
  stroke: #ff8400;
}

.list-enter-active,
.list-leave-active {
  transition: all 0.5s ease;
}

.list-enter-from,
.list-leave-to {
  opacity: 0;
  transform: translateX(30px);
}

#gridContainer {
  height: 650px;
}
</style>
