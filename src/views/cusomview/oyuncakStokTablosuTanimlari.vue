<template>
  <div>
    <div class="vx-row">
      <div class="vx-col w-full lg:w-full">
        <div
          class="vx-col w-full"
          style="
            height: %100px;
            padding-left: 3px;
            padding-right: 3px;
            float: right !important;
          "
        >
          <vs-button
            color="success"
            icon="icon-print"
            icon-pack="feather"
            class="lg:w-2/12 sm:w-2/12 md:w-2/12"
            style="height: %100px; float: right !important"
            @click="listele"
          >
            SON 4 AY TÜKETİMLERİNİ GETİR
          </vs-button>
        </div>
      </div>
      <div class="vx-col w-full lg:w-full">
        <div class="vx-row w-full">
          <div class="vx-col w-full" style="margin-bottom: 25px">
            <div class="w-full">
              <span>Stok Kodu / Stok Adı ile Arama </span>
            </div>
            <div class="vx-col w-full">
              <v-select
                label="AD"
                @input="kodAdSourceCikis"
                :filterable="false"
                :options="options"
                :getOptionLabel="(options) => options.AD"
                @search="onSearch"
                v-model="kriterler.kodAdSource"
                style="width: 100%; height: 30px"
              >
                <template slot="no-options"> Ürün ara.. </template>
                <template slot="option" slot-scope="option">
                  <div
                    class="vx-col"
                    style="margin-top: 1%; width: 650px !important"
                  >
                    {{ option["AD"] }}
                  </div>
                </template>
              </v-select>
            </div>
          </div>
        </div>

        <div class="vx-row w-full" style="margin: 0">
          <div class="vx-row w-full" style="width: 100%; margin: 0px">
            <DxDataGrid
              id="gridContainer"
              :data-source="source"
              :show-borders="true"
              :remote-operations="false"
              :column-min-width="50"
              :selected-row-keys="selectedItemKeys"
              :show-row-lines="true"
              :word-wrap-enabled="true"
            >
              <DxEditing
                :allow-updating="true"
                :allow-adding="false"
                mode="cell"
                :allow-deleting="true"
                :use-icons="true"
              />

              <DxPaging :enabled="false" />
              <DxColumn data-field="ID" caption="ID" :visible="false" />

              <DxColumn
                format="#,##0.00"
                alignment="right"
                dataType="number"
                data-field="M3"
                caption="M3"
                :allow-editing="true"
                :visible="false"
              />

              <DxColumn
                data-field="AD"
                caption="AD"
                :allow-editing="false"
                :visible="true"
              />
              <DxColumn
                data-field="REFTEXT02"
                caption="REFTEXT02"
                :allow-editing="true"
                :visible="true"
              />
              <DxColumn
                data-field="REFTEXT03"
                caption="REFTEXT03"
                :allow-editing="true"
                :visible="true"
              />
              <DxColumn
                data-field="REFTEXT04"
                caption="REFTEXT04"
                :allow-editing="true"
                :visible="false"
              />
              <DxColumn
                data-field="REFTEXT05"
                caption="REFTEXT05"
                :allow-editing="true"
                :visible="false"
              />
              <DxColumn
                data-field="REFTEXT06"
                caption="REFTEXT06"
                :allow-editing="true"
                :visible="false"
              />
              <DxColumn
                data-field="REFTEXT07"
                caption="REFTEXT07"
                :allow-editing="true"
                :visible="false"
              />
              <DxColumn
                data-field="REFTEXT08"
                caption="REFTEXT08"
                :allow-editing="true"
                :visible="false"
              />
              <DxColumn
                data-field="REFTEXT09"
                caption="REFTEXT09"
                :allow-editing="true"
                :visible="false"
              />
              <DxColumn
                data-field="REFTEXT10"
                caption="REFTEXT10"
                :allow-editing="true"
                :visible="false"
              />

              <DxColumn
                data-field="REFNUM01"
                caption="REFNUM01"
                :allow-editing="true"
                :visible="false"
              />
              <DxColumn
                data-field="REFNUM02"
                caption="REFNUM02"
                :allow-editing="true"
                :visible="false"
              />
              <DxColumn
                data-field="REFNUM03"
                caption="REFNUM03"
                :allow-editing="true"
                :visible="false"
              />
              <DxColumn
                data-field="REFNUM04"
                caption="REFNUM04"
                :allow-editing="true"
                :visible="false"
              />
              <DxColumn
                data-field="REFNUM05"
                caption="REFNUM05"
                :allow-editing="true"
                :visible="false"
              />
              <DxColumn
                data-field="REFNUM06"
                caption="REFNUM06"
                :allow-editing="true"
                :visible="false"
              />
              <DxColumn
                data-field="REFNUM07"
                caption="REFNUM07"
                :allow-editing="true"
                :visible="false"
              />
              <DxColumn
                data-field="REFNUM08"
                caption="REFNUM08"
                :allow-editing="true"
                :visible="false"
              />
              <DxColumn
                data-field="REFNUM09"
                caption="REFNUM09"
                :allow-editing="true"
                :visible="false"
              />
              <DxColumn
                data-field="REFNUM10"
                caption="REFNUM10"
                :allow-editing="true"
                :visible="false"
              />
            </DxDataGrid>
          </div>
        </div>
      </div>
    </div>
    <div class="vx-row" style="margin-top: 5%">
      <div class="vx-col w-full">
        <DxDataGrid
          :data-source="gelenData"
          width="100%"
          :word-wrap-enabled="false"
          key-expr="id"
          :remote-operations="false"
          column-resizing-mode="widget"
          :column-min-width="50"
          :show-borders="true"
          :show-row-lines="true"
          :row-alternation-enabled="true"
          :allow-column-reordering="true"
          :allow-column-resizing="true"
          :column-auto-width="true"
        >
          <DxEditing
            :allow-updating="true"
            :allow-adding="true"
            :allow-deleting="true"
            mode="popup"
          >
            <DxPopup
              :show-title="true"
              :width="800"
              :height="600"
              title="Kullanıcı Bilgileri"
            />
            <DxForm>
              <DxItem :col-count="2" :col-span="2" item-type="group">
                <DxItem data-field="reftexT01">
                  <DxRequiredRule />
                </DxItem>
                <DxItem data-field="reftexT02">
                  <DxRequiredRule />
                </DxItem>
                <DxItem data-field="reftexT03">
                  <DxRequiredRule />
                </DxItem>
                <DxItem data-field="reftexT04">
                  <DxRequiredRule />
                  <DxEmailRule />
                </DxItem>
              </DxItem>
            </DxForm>
          </DxEditing>
          <DxColumn data-field="reftexT01" caption="Rol" />
          <DxColumn data-field="reftexT02" caption="Kod" />
          <DxColumn data-field="reftexT03" caption="Ad" />
          <DxColumn data-field="reftexT04" caption="Grup Adı" />

          <DxFilterRow :visible="true" />
          <DxFilterPanel :visible="true" />

          <DxHeaderFilter :visible="true" />

          <DxPaging :page-size="20" />
          <DxPager
            :show-page-size-selector="true"
            :allowed-page-sizes="pageSizes"
            :show-info="true"
          />
          <DxColumnFixing :enabled="true" />

          <DxColumnChooser :enabled="true" />
          <DxGroupPanel :visible="true" />
          <DxGrouping :auto-expand-all="true" />
          <DxExport :enabled="true" :allow-export-selected-data="true" />

          <DxGroupPanel :visible="true" />

          <DxGrouping :auto-expand-all="true" />
          <DxPager
            :allowed-page-sizes="pageSizes"
            :show-page-size-selector="true"
          />
          <DxPaging :page-size="100" />
        </DxDataGrid>
      </div>
    </div>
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
  DxForm,
  DxPaging,
  DxScrolling,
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
    flatPickr,
    DxPopup,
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
      role: "OyuncakStokTablosuUcantay",
      phonePattern: "^5[0-9]{9}$",
      users: [],
      gelenData: [],
      source: new DataSource({
        store: new ArrayStore({
          data: null,
          key: "ID",
        }),
      }),
      roles: [],
      options: [],
      selectedItemKeys: [],
      selectionChanged: (data) => {
        this.selectedItemKeys = data.selectedRowKeys;
      },
      kriterler: {
        barkod: "",
        kodAdSource: {},
      },
      pageSizes: [50, 100, 200, 500],
      filterBuilderPopupPosition: {
        of: window,
        at: "top",
        my: "top",
        offset: { y: 10 },
      },
    };
  },

  async created() {
    await this.SelectRole();
  },
  methods: {
    //OyuncakStokTablosuUcantay sorgu kodu
    async listele() {
      console.log("Listele");
    },

    async newRecord(e) {
      this.$vs.loading();

      let newRecordRequest = {
        REFTEXT01: this.role,
        REFTEXT02: e.data.reftexT02,
        REFTEXT03: e.data.reftexT03,
        REFTEXT04: e.data.reftexT04,
        REFTEXT05: e.data.reftexT05,
        REFTEXT06: "",
        REFTEXT07: "",
        REFTEXT08: "",
        REFTEXT09: "",
        REFTEXT10: "",
      };

      this.$http
        .post("GenelAmacli/Create", newRecordRequest)
        .then((response) => {
          this.$vs.notify({
            title: "Başarılı",
            text: "Kullanıcı kaydı başarılı.",
            color: "success",
            position: "top-center",
          });
          this.$vs.loading.close();
        })
        .catch((error) => {
          this.$vs.notify({
            title: "Hata",
            text: error.response.data,
            color: "danger",
            position: "top-center",
          });
          this.$vs.loading.close();
        });
    },

    async editRecord(e) {
      this.$vs.loading();

      let newRecordRequest = {
        id: e.data.id,
        REFTEXT01: e.data.reftexT01,
        REFTEXT02: e.data.reftexT02,
        REFTEXT03: e.data.reftexT03,
        REFTEXT04: e.data.reftexT04,
        REFTEXT05: e.data.reftexT05,
        REFTEXT06: "",
        REFTEXT07: "",
        REFTEXT08: "",
        REFTEXT09: "",
        REFTEXT10: "",
      };

      this.$http
        .put("GenelAmacli/Update", newRecordRequest)
        .then((response) => {
          this.$vs.notify({
            title: "Başarılı",
            text: "Kullanıcı güncellendi.",
            color: "success",
            position: "top-center",
          });
          this.InitUsers();
        })
        .catch((error) => {
          window.setTimeout(function () {
            e.component.cancelEditData();
          }, 0);
          this.$vs.notify({
            title: "Hata",
            text: error.response.data,
            color: "danger",
            position: "top-center",
          });
          this.InitUsers();
        });
    },

    async removeRecord(e) {
      this.$vs.loading();
      this.$http
        .delete("GenelAmacli/Delete?id=" + e.data.id)
        .then((response) => {
          this.$vs.notify({
            title: "Başarılı",
            text: "Kullanıcı silindi.",
            color: "success",
            position: "top-center",
          });
          this.InitUsers();
        })
        .catch((error) => {
          this.$vs.notify({
            title: "Hata",
            text: error.response.data,
            color: "danger",
            position: "top-center",
          });
          this.InitUsers();
        });
    },

    async SelectRole() {
      this.$vs.loading();
      try {
        // bu kısımda 2 li denetim mevcut GetByRef02 içeri 2 parametre alıyr ref01 ve ref02 kontrolü var
        var response = await this.$http.get(
          "GenelAmacli/GetByRef01?ref01=" + this.role
        );
        if (response.status == 200) {
          this.gelenData = response.data;
          // console.log(this.users);
        } else {
          this.$vs.notify({
            title: "Hata",
            text: response.data,
            color: "danger",
            position: "top-center",
          });
        }
        this.$vs.loading.close();
      } catch (e) {
        this.$vs.loading.close();
        this.$vs.notify({
          title: "Hata",
          text: "Bir sorun oluştu lütfen daha sonra tekrar deneyiniz.",
          color: "danger",
          position: "top-center",
        });
      }
    },

    async kodAdSourceCikis() {
      console.log("geldim");
      this.source
        .store()
        .insert(this.kriterler.kodAdSource)
        .then(() => this.source.reload());

      console.log("geldim2");

      this.kriterler.kodAdSource = {};
      this.options = [];
      this.vSelectStatus = true;

      //this.calcTottal();
    },
    onSearch(search, loading) {
      if (search.length >= 4) {
        loading(true);
        this.search(loading, search, this);
      }
    },
    search(loading, search, vm) {
      this.kriterler1 = {
        metin1: search,
        queryKey: "OyuncakStokTablosuUcantay",
      };
      this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then((res) => {
          vm.options = JSON.parse(res.data.data.dataJson);
          console.log(vm.options);

          loading(false);
        });
    },
  },
  mounted() {},
};
</script>

<style lang="scss">
@import "@/assets/scss/vuexy/pages/profile.scss";
</style>
