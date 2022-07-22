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
            color="warning"
            icon="icon-print"
            icon-pack="feather"
            class="w-full"
            style="height: 100%; float: right !important"
            @click="onSaving"
          >
            KAYDET
          </vs-button>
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
            @click="listele"
          >
            LİSTELE
          </vs-button>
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
            color="danger"
            icon="icon-print"
            icon-pack="feather"
            class="w-full"
            style="height: 100%; float: right !important"
            @click="son4get"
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
                    {{ option["reftexT02"] }} - {{ option["reftexT03"] }}
                  </div>
                </template>
              </v-select>
            </div>
          </div>
        </div>

        <div
          class="vx-row w-full"
          style="margin-left: 0px; margin-top: 2% !important"
        >
          <div class="vx-row w-full" style="width: 100%; margin: 0px">
            <DxDataGrid
              id="gridContainer"
              :data-source="gelenData"
              :show-borders="true"
              :remote-operations="false"
              :column-min-width="50"
              :selected-row-keys="selectedItemKeys"
              :show-row-lines="true"
              :word-wrap-enabled="true"
              @row-updated="editRecord"
              @row-removed="removeRecord"
            >
              <DxEditing
                :allow-updating="true"
                :allow-adding="false"
                mode="cell"
                :allow-deleting="true"
                :use-icons="true"
              />

              <DxPaging :page-size="20" />
              <DxPager
                :show-page-size-selector="true"
                allowed-page-sizes="20"
                :show-info="true"
              />
              <DxHeaderFilter :visible="true" />
              <DxFilterRow :visible="true" />
              <DxFilterPanel :visible="true" />
              <DxColumn data-field="ID" caption="ID" :visible="false" />

              <DxColumn
                data-field="reftexT01"
                caption="Referans"
                :allow-editing="false"
                :visible="false"
              />
              <DxColumn
                data-field="reftexT02"
                caption="Kod"
                :allow-editing="false"
                :visible="true"
              />
              <DxColumn
                data-field="reftexT03"
                caption="Ad"
                :allow-editing="false"
                :visible="true"
              />
              <DxColumn
                data-field="reftexT04"
                caption="Grup Adı"
                :allow-editing="true"
                :visible="true"
              />
              <DxColumn
                data-field="refnuM01"
                caption="Değer 1"
                format="#,##0"
                dataType="number"
                :allow-editing="false"
                :visible="true"
              />
              <DxColumn
                data-field="refnuM02"
                caption="Değer 2"
                dataType="number"
                format="#,##0"
                :allow-editing="false"
                :visible="true"
              />
              <DxColumn
                data-field="refnuM03"
                caption="Değer 3"
                dataType="number"
                format="#,##0"
                :allow-editing="false"
                :visible="true"
              />
              <DxColumn
                data-field="refnuM04"
                caption="Değer 4"
                dataType="number"
                format="#,##0"
                :allow-editing="false"
                :visible="true"
              />

              <DxColumn
                data-field="refnuM05"
                caption="Değer Ortalaması"
                dataType="number"
                format="#,##0"
                :allow-editing="false"
                :visible="true"
              />
              <DxColumn
                data-field="refnuM06"
                dataType="number"
                caption="Değer Gir"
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
import moment from "moment";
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
      gelenData: new DataSource({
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

  async created() {},
  methods: {
    async listele() {
      this.getTabloDatasi();
    },

    async son4get() {
      if (
        this.gelenData.store()._array == null ||
        this.gelenData.store()._array == ""
      ) {
        notify("Lütfen Önce Ürünleri Listeleyiniz", "error", 1000);
        return;
      }

      var son4 = this.gelenData.store()._array;
      //console.log(son4);

      son4.forEach(async (or) => {
        // console.log(or.reftexT02);
        this.kriterler1 = {
          metin1: or.reftexT02,
          queryKey: "OyuncakStokTablosuDeger",
        };
        var response = await this.$http.post(
          "v1/Dynamic/GetQueryReplaceData",
          this.kriterler1
        );
        var degerler = JSON.parse(response.data.data.dataJson);
        console.log(degerler);
        or.refnuM01 = degerler[0].DONEN1;
        or.refnuM02 = degerler[0].DONEN2;
        or.refnuM03 = degerler[0].DONEN3;
        or.refnuM04 = degerler[0].DONEN4;
        or.refnuM05 = degerler[0].DONENORT;

        //console.log(degerler);
      });
    },
    //Alttaki Tablo doldurma kısmı başlangıçla tetikleniyor
    async getTabloDatasi() {
      this.$vs.loading();
      try {
        // bu kısımda 2 li denetim mevcut GetByRef02 içeri 2 parametre alıyr ref01 ve ref02 kontrolü var
        var response = await this.$http.get(
          "GenelAmacli/GetByRef01?ref01=" + this.role
        );
        if (response.status == 200) {
          this.gelenData = new DataSource({
            store: new ArrayStore({
              data: response.data,
              key: "",
            }),
          });
          // console.log(this.gelenData);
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

    //Üstteki tablodaki kaydet kısmı
    async onSaving(e) {
      // console.log(this.gelenData.store()._array);
      if (
        this.gelenData.store()._array == null ||
        this.gelenData.store()._array == ""
      ) {
        notify("Lütfen ürün seçiniz!", "error", 1000);
        return;
      }
      if (
        this.gelenData.store()._array.filter((f) => f.REFTEXT01 == "").length ==
        0
      ) {
        notify("Lütfen ürün seçiniz!", "error", 1000);
        return;
      }

      this.$vs.loading();

      var orders = this.gelenData
        .store()
        ._array.filter((f) => f.REFTEXT01 == "");
      //console.log(orders);

      const req = [];
      orders.forEach((or) => {
        const reqItem = {
          REFTEXT01: this.role,
          REFTEXT02: or.reftexT02,
          REFTEXT03: or.reftexT03,
          REFTEXT04: or.reftexT04,
          REFTEXT05: "",
          REFTEXT06: "",
          REFTEXT07: "",
          REFTEXT08: "",
          REFTEXT09: "",
          REFTEXT10: "",
          REFNUM01: or.refnuM01,
          REFNUM02: or.refnuM02,
          REFNUM03: or.refnuM03,
          REFNUM04: or.refnuM04,
          REFNUM05: or.refnuM05,
          REFNUM06: or.refnuM06,
          REFNUM07: 0,
          REFNUM08: 0,
          REFNUM09: 0,
          REFNUM10: 0,
        };
        req.push(reqItem);
      });

      // console.log(req);

      this.$http
        .post("GenelAmacli/CreateList", req)
        .then((response) => {
          this.$vs.notify({
            title: "Başarılı",
            text: "Kayıt başarılı.",
            color: "success",
            position: "top-center",
          });
          this.getTabloDatasi();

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

    //Alttaki Tablodaki update kısmı
    async editRecord(e) {
      if (e.data.REFTEXT01 == "") {
        return;
      }
      let newRecordRequest = {
        id: e.data.id,
        REFTEXT01: e.data.reftexT01,
        REFTEXT02: e.data.reftexT02,
        REFTEXT03: e.data.reftexT03,
        REFTEXT04: e.data.reftexT04,
        REFTEXT05: "",
        REFTEXT06: "",
        REFTEXT07: "",
        REFTEXT08: "",
        REFTEXT09: "",
        REFTEXT10: "",
        REFNUM01: e.data.refnuM01,
        REFNUM02: e.data.refnuM02,
        REFNUM03: e.data.refnuM03,
        REFNUM04: e.data.refnuM04,
        REFNUM05: e.data.refnuM05,
        REFNUM06: e.data.refnuM06,
        REFNUM07: 0,
        REFNUM08: 0,
        REFNUM09: 0,
        REFNUM10: 0,
      };

      this.$http
        .put("GenelAmacli/Update", newRecordRequest)
        .then((response) => {
          this.$vs.notify({
            title: "Başarılı",
            text: "Güncellendi.",
            color: "success",
            position: "top-center",
          });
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
        });
    },

    //Alttaki Tablodaki Silme kısmı
    async removeRecord(e) {
      if (e.data.REFTEXT01 == "") {
        return;
      }
      this.$http
        .delete("GenelAmacli/Delete?id=" + e.data.id)
        .then((response) => {
          this.$vs.notify({
            title: "Başarılı",
            text: "Silme Başarılı.",
            color: "success",
            position: "top-center",
          });
        })
        .catch((error) => {
          this.$vs.notify({
            title: "Hata",
            text: error.response.data,
            color: "danger",
            position: "top-center",
          });
        });
    },

    async kodAdSourceCikis() {
      this.kriterler.kodAdSource.REFTEXT01 = "";
      if (
        this.gelenData
          .store()
          ._array.filter(
            (f) => f.reftexT02 == this.kriterler.kodAdSource.reftexT02
          ).length > 0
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
        queryKey: "OyuncakStokTablosukodAdSource",
      };
      this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then((res) => {
          vm.options = JSON.parse(res.data.data.dataJson);
          //console.log(vm.options);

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
