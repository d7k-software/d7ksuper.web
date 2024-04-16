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
            :disabled="this.gelenData.store()._array==0"
            color="warning"
            icon="icon-print"
            icon-pack="feather"
            class="w-full"
            style="height: 100%; float: right !important"
            @click="onSaving()"
          >Kaydet</vs-button>
        </div>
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
            @click="listele()"
          >LİSTELE</vs-button>
        </div>
      </div>
      <div class="vx-col w-full lg:w-full">
        <div class="vx-row w-full">
          <div class="vx-col w-full" style="margin-bottom: 25px">
            <div class="w-full">
              <span>Stok Kodu / Stok Adı ile Arama</span>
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
                <template slot="no-options">Ürün ara..</template>
                <template slot="option" slot-scope="option">
                  <div
                    class="vx-col"
                    style="margin-top: 1%; width: 650px !important"
                  >{{ option["KOD"] }} - {{ option["AD"] }}</div>
                </template>
              </v-select>
            </div>
          </div>
        </div>

        <div class="vx-row w-full" style="margin-left: 0px; margin-top: 2% !important">
          <div class="vx-row w-full" style="width: 100%; margin: 0px">
            <DxDataGrid
              id="gridContainer"
              :data-source="gelenData"
              :show-borders="true"
              :remote-operations="false"
              :column-min-width="50"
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
              <DxPager
                :show-page-size-selector="true"
                allowed-page-sizes="20"
                :show-info="true"
                :enabled="false"
              />
              <DxHeaderFilter :visible="true" />
              <DxFilterRow :visible="true" />
              <DxFilterPanel :visible="true" />
              <DxColumn data-field="KANAL" caption="KANAL">
                <DxLookup :data-source="kanalStore" value-expr="text" display-expr="text" />
              </DxColumn>
              <DxColumn data-field="KOD" caption="KOD" :allow-editing="false" :visible="true" />
              <DxColumn data-field="AD" caption="AD" :allow-editing="false" :visible="true" />
              <DxColumn
                data-field="MUSKOD"
                caption="Müşteri Ürün Kodu"
                :allow-editing="true"
                :visible="true"
              />
              <DxColumn
                data-field="HAFORTSAT"
                caption="HAF.ORT.SAT"
                :allow-editing="true"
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
    DxAsyncRule
  },
  data() {
    return {
      phonePattern: "^5[0-9]{9}$",
      users: [],
      gelenData: new DataSource({
        store: new ArrayStore({
          data: null
        })
      }),
      kanalStore: [
        { text: "A101" },
        { text: "BİM" },
        { text: "ŞOK" },
        { text: "FİLE" },
        { text: "METRO" },
        { text: "TEDİ" },
        { text: "HAKMAR" }
      ],

      options: [],

      kriterler: {
        barkod: "",
        kodAdSource: {}
      },
      pageSizes: [50, 100, 200, 500],
      filterBuilderPopupPosition: {
        of: window,
        at: "top",
        my: "top",
        offset: { y: 10 }
      }
    };
  },

  methods: {
    //Alttaki Tablo doldurma kısmı başlangıçla tetikleniyor
    async listele() {
      this.gelenData = new DataSource({
        store: new ArrayStore({
          data: null
        })
      });
      this.kriterler1 = {
        queryKey: "DSSRaporParametreKontrol",
        metin1: "Clicksens2019raporu"
      };
      await this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then(response => {
          this.$vs.loading.close();

          if (response.status == 200) {
            var cevap = JSON.parse(response.data.data.dataJson);
            if (cevap.length == 0) {
              notify("Daha Önce Hiç Kayıt Atılmamış..!", "error", 2000);
              return;
            }
            this.$vs.notify({
              title: "Başarılı",
              text: "İşlem Başarılı.",
              color: "success",
              position: "top-center"
            });
            cevap = cevap[0];
            var data = JSON.parse(cevap.JSONDATA);

            var satirlar = data[0].data;
            satirlar.forEach(or => {
              this.gelenData
                .store()
                .insert(or)
                .then(() => this.gelenData.reload());
            });
          }
        });
    },

    //Üstteki tablodaki kaydet kısmı
    async onSaving() {
      this.kriterler1 = {
        queryKey: "DSSRaporParametreKontrol",
        metin1: "Clicksens2019raporu"
      };
      await this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then(response => {
          this.$vs.loading.close();
          if (response.status == 200) {
            var cevap = JSON.parse(response.data.data.dataJson);
            if (cevap.length == 0) {
              this.insertTable();
            } else {
              cevap = cevap[0];
              this.updateTable();
            }
          }
        });

      // this.$vs.loading();
    },

    async updateTable() {
      var satirlar = this.gelenData.store()._array;
      var data = [{ data: satirlar }];

      var jsonconvert = JSON.stringify(data);

      this.kriterler1 = {
        queryKey: "DSSRaporuUpdateDb",
        metin1: jsonconvert,
        metin2: "Clicksens2019raporu"
      };
      await this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then(response => {
          this.$vs.loading.close();

          if (response.status == 200) {
            this.$vs.notify({
              title: "Başarılı",
              text: "İşlem Başarılı.",
              color: "success",
              position: "top-center"
            });
            this.gelenData = new DataSource({
              store: new ArrayStore({
                data: null
              })
            });
          }
        });
    },
    async insertTable() {
      var satirlar = this.gelenData.store()._array;
      var data = [{ data: satirlar }];

      var jsonconvert = JSON.stringify(data);

      this.kriterler1 = {
        queryKey: "DSSRaporuInsertDb",
        metin1: jsonconvert
      };
      await this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then(response => {
          this.$vs.loading.close();

          if (response.status == 200) {
            this.$vs.notify({
              title: "Başarılı",
              text: "İşlem Başarılı.",
              color: "success",
              position: "top-center"
            });
            this.gelenData = new DataSource({
              store: new ArrayStore({
                data: null
              })
            });
          }
        });
    },

    async kodAdSourceCikis() {
      if (
        this.gelenData
          .store()
          ._array.filter(f => f.KOD == this.kriterler.kodAdSource.KOD).length >
        0
      ) {
        notify(
          "Bu ürün daha önce eklenmiş. Lütfen farklı ürün seçiniz!",
          "error",
          2000
        );
        return;
      }
      this.gelenData
        .store()
        .insert(this.kriterler.kodAdSource)
        .then(() => this.gelenData.reload());

      this.kriterler.kodAdSource = {};
      this.options = [];
      this.vSelectStatus = true;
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
        queryKey: "DssRaporukodAdSource"
      };
      this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then(res => {
          vm.options = JSON.parse(res.data.data.dataJson);

          loading(false);
        });
    }
  },
  mounted() {}
};
</script>

<style lang="scss">
@import "@/assets/scss/vuexy/pages/profile.scss";
</style>
