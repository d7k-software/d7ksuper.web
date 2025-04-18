<template>
  <div>
    <div v-if="comp.componentType == 13">
      <vs-alert color="danger" icon-pack="feather" icon="icon-info">
        <span><strong>*</strong> işareti olan alanlar boş geçilemez.</span>
      </vs-alert>
      <div class="options">
        <div
          class="option"
          :key="dinamicFilter.name"
          v-for="dinamicFilter in filters"
        >
          <vs-input
            v-if="dinamicFilter.type == 'text'"
            class="w-full"
            style="width: 85% !important"
            v-model="dinamicFilter.value"
            :placeholder="dinamicFilter.placeHolder"
          />
          <datepicker
            v-if="dinamicFilter.type == 'date'"
            :language="languages.tr"
            format="yyyy/MM/dd"
            style="width: 85% !important"
            v-model="dinamicFilter.value"
            :placeholder="dinamicFilter.placeHolder"
          ></datepicker>
          <vs-checkbox
            v-if="dinamicFilter.type == 'check'"
            v-model="dinamicFilter.value"
            style="width: 85% !important"
            >{{ dinamicFilter.placeHolder }}</vs-checkbox
          >
          <v-select
            v-if="dinamicFilter.type == 'select'"
            v-model="dinamicFilter.value"
            style="width: 85% !important;backgroud-color:#fff"
            :options="dinamicFilter.data"
            :placeholder="dinamicFilter.placeHolder"
          />
          <span v-if="dinamicFilter.requ" class="req"><strong>*</strong></span>
        </div>

        <div class="option">
          <vs-button class="mr-3 mb-2 " width="100%" @click="applyFilter()"
            >Listele</vs-button
          >
        </div>
      </div>
    </div>
    <div class="row no-gutters">          <!-- no-gutters: -margin’leri sıfırlar -->
      <div class="col-12 px-0">  


    <DxPivotGrid
      id="sales"
      :allow-sorting-by-summary="true"
      :allow-sorting="true"
      :allow-filtering="true"
      :allow-expand-all="true"
      :height="520"
      :word-wrap-enabled="true"
      :show-borders="true"
      :data-source="dataSource"
      :show-totals-prior="showTotalsPrior"
      :data-field-area="dataFieldArea"
      :row-header-layout="rowHeaderLayout"
    >
      <DxStateStoring
        :enabled="true"
        type="custom"
        storage-key="storage"
        :customSave="saveLayout"
      />
      <DxExport :enabled="true" file-name="Sales" />
      <DxFieldChooser :height="500" />
      <DxFieldPanel
        :show-column-fields="true"
        :show-data-fields="true"
        :show-filter-fields="true"
        :show-row-fields="true"
        :allow-field-dragging="true"
        :visible="true"
      />
    </DxPivotGrid>
  </div>
</div>

    <div class="options" style="visibility: hidden;">
      <div class="caption">Seçenekler</div>
      <div class="option">
        <DxCheckBox
          id="show-totals-prior"
          :value="true"
          :on-value-changed="onShowTotalsPriorChanged"
          text="Önceki Toplamları Göster"
        />
      </div>
      <div class="option">
        <DxCheckBox
          id="data-field-area"
          :value="dataFieldArea === 'row'"
          :on-value-changed="onDataFieldAreaChanged"
          text="Satırlardaki Veri Alanı Başlıkları"
        />
      </div>
      <div class="option">
        <DxCheckBox
          id="row-header-layout"
          :value="true"
          :on-value-changed="onRowHeaderLayoutChanged"
          text="Ağaç Satırı Başlık Düzeni"
        />
      </div>
    </div>
  </div>
</template>

<script>
import DxPivotGrid, {
  DxExport,
  DxFieldChooser,
  DxFieldPanel,
  DxStateStoring
} from "devextreme-vue/pivot-grid";
import PivotGridDataSource from "devextreme/ui/pivot_grid/data_source";
import DxCheckBox from "devextreme-vue/check-box";
import moment from "moment";
import * as lang from "vuejs-datepicker/src/locale";
import Datepicker from "vuejs-datepicker";
import vSelect from "vue-select";
export default {
  props: ["url", "comp"],
  components: {
    DxPivotGrid,
    DxExport,
    Datepicker,
    DxFieldChooser,
    DxFieldPanel,
    DxStateStoring,
    DxCheckBox,
    "v-select": vSelect
  },
  data() {
    return {
      columns: [],
      dataSource: null,
      showTotalsPrior: "both",
      dataFieldArea: "column",
      rowHeaderLayout: "tree",
      languages: lang,
      filters: []
    };
  },
  methods: {
    async saveLayout(state) {
      var compId = this.comp.key; //this.$route.params.paramsId;
      state.fields.forEach(element => {
        try {
          var column_custom_ref = this.columns.filter(
            x => x.dataField == element.dataField
          )[0];

          if (column_custom_ref.summaryType != null)
            element.summaryType = column_custom_ref.summaryType;

          if (column_custom_ref.format != null)
            element.format = column_custom_ref.format;

          if (column_custom_ref.caption != null)
            element.caption = column_custom_ref.caption;
        } catch (error) {}
      });

      var request = {
        userId: "0",
        componentKey: compId,
        settingText: JSON.stringify(state.fields)
      };
      var response = await this.$http.post(
        "v1/UserSetting/AddSettingByComponent",
        request
      );
    },
    onShowTotalsPriorChanged(data) {
      this.showTotalsPrior = data.value ? "both" : "none";
    },

    onDataFieldAreaChanged(data) {
      this.dataFieldArea = data.value ? "row" : "column";
    },

    onRowHeaderLayoutChanged(data) {
      this.rowHeaderLayout = data.value ? "tree" : "standard";
    },
    async procData(response) {
      var data = JSON.parse(response.data.data.dataJson);
      if (response.data.data.userSetting == null) {
        var keyNames = Object.keys(data[0]);
        this.columns = [];
        keyNames.forEach(colum => {
          this.columns.push({
            caption: colum,
            dataField: colum,
            expanded: true,
            area: "filter"
          });
        });
        this.dataSource = new PivotGridDataSource({
          fields: this.columns,
          store: JSON.parse(response.data.data.dataJson)
        });
      } else {
        this.columns = eval(response.data.data.userSetting);
        this.dataSource = new PivotGridDataSource({
          fields: this.columns,
          store: JSON.parse(response.data.data.dataJson)
        });
      }
      if (this.comp.componentType == 13) {
        var fs = eval(response.data.data.componentFilters);
        this.filters = fs.sort((a, b) => a.index - b.index);

        for (let f of this.filters) {
          if (f.dataUrl != undefined && f.dataUrl != null) {
            let dataResponse = await this.$http.get(f.dataUrl);
            f.data = JSON.parse(dataResponse.data.data.dataJson);
          }
        }
      }

      this.$vs.loading.close();
    },
    formatDate(newDate) {
      return moment(newDate).format("YYYY/MM/DD");
    },
    async applyFilter() {
  
      var formattedFilters = {};
      for (let f of this.filters) {
        if (f.requ) {
          if (f.value.length < 1) {
            this.$vs.notify({
              title: "Uyarı",
              text: "Zorunlu alanları doldurunuz.",
              color: "warning"
            });
            return;
          }
        }

        if (f.type == "date") {
          formattedFilters[f.name] = this.formatDate(f.value);
        } else if (f.type == "check") {
          if (f.value == true) {
            formattedFilters[f.name] = "1";
          } else {
            formattedFilters[f.name] = "0";
          }
        } else {
          formattedFilters[f.name] = f.value;
        }
      }


      var newUrl = this.url.replace(
        "JsonParams=",
        "JsonParams=" + JSON.stringify(formattedFilters)
      );
      this.$vs.loading();
      var response = await this.$http.get(newUrl);
      await this.procData(response);
    }
  },
  async created() {
    this.$vs.loading();
    var response = await this.$http.get(this.url);
    await this.procData(response);
  }
};
</script>

<style scoped>
.options {
  padding: 20px;
  margin-top: 20px;

  background-color: rgba(191, 191, 191, 0.15);
}

.caption {
  font-size: 18px;
  font-weight: 500;
}

.option {
  width: 33%;
  display: inline-flex;
  margin-top: 10px;
}
</style>
<style>
.vs--searchable .vs__dropdown-toggle {
  cursor: text;
  background-color: white !important;
}
.v-select .vs__dropdown-toggle {
  padding: 0.59px 0 4px 0;
  background-color: white;
}
.req {
  color: red;
}
</style>