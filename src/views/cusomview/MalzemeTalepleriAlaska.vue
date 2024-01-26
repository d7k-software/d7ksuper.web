<template>
  <div class>
    <div class="vx-row" style="margin: 0">
      <div class="vx-col w-full lg:w-8/12" style="float: right !important"></div>
      <div class="vx-col w-full lg:w-2/12" style="float: right !important">
        <vs-button
          v-if="butonyetkiBilgisi=='var'"
          style="margin-left: 5px; margin-top: 20px"
          color="danger"
          class="w-full"
          icon-pack="feather"
          icon="icon-plus"
          @click="transferOlustur()"
        >Transfer Oluştur</vs-button>
      </div>
      <div class="vx-col w-full lg:w-2/12" style="float: right !important">
        <vs-button
          style="margin-left: 5px; margin-top: 20px"
          color="success"
          class="w-full"
          icon-pack="feather"
          icon="icon-refresh-ccw"
          @click="Listele()"
        >Listele</vs-button>
      </div>
    </div>

    <div class="vx-row w-full" style="width: 100%; margin: 0px; margin-top: 15px !important">
      <div class="vx-col w-full">
        <DxDataGrid
          :data-source="dataSource"
          :show-row-lines="true"
          :show-borders="true"
          :column-auto-width="true"
          height="650px"
          @selection-changed="onSelectionChanged"
        >
          <DxSelection mode="multiple" :allowSelectAll="true" :width="40" />
          <DxPager
            :show-page-size-selector="true"
            :allowed-page-sizes="pageSizes"
            :show-info="true"
          />
          <DxExport :enabled="true" :allow-export-selected-data="true" />
          <DxPaging :enabled="true" />
          <DxHeaderFilter :visible="true" />
          <DxFilterRow :visible="true" />
          <DxFilterPanel :visible="true" />
          <DxEditing
            :allow-updating="false"
            :allow-adding="false"
            mode="cell"
            :allow-deleting="false"
            :use-icons="true"
          />
          <DxGroupPanel :visible="true" />
          <DxGrouping :auto-expand-all="true" />

          <DxColumn data-field="ID" caption="ID" :visible="false" />

          <DxColumn
            data-field="EVRAKNO"
            caption="Evrak No"
            :allow-editing="false"
            :group-index="0"
            sort-order="desc"
          />
          <DxColumn width="180px" data-field="KOD" caption="Stok Kodu" alignment="left" />

          <DxColumn data-field="AD" caption=" Stok Adı" :allow-editing="false" />
          <!-- <DxColumn width="150px" data-field="AMBCODE" caption="Veren Depo" />
          <DxColumn width="150px" data-field="AMBCODE2" caption="Alan Depo" />-->
          <DxColumn width="150px" data-field="SF_MIKTAR" caption="Miktar" format="#,##0.###" />
          <DxColumn
            width="150px"
            format="#,##0.###"
            data-field="KAPANAN"
            caption="Kapanan Miktar"
            cssClass="ColumnsAutomatic"
          />
          <DxColumn
            width="150px"
            data-field="BAKIYE"
            caption="Bakiye Miktar"
            format="#,##0.###"
            cssClass="ColumnsAutomatic"
          />

          <DxColumn width="180px" data-field="SF_SF_UNIT" caption="Birim" />
          <DxColumn
            width="120px"
            data-field="TARIH"
            caption="Tarih"
            alignment="left"
            data-type="date"
            format="yyyy/MM/dd"
          />
          <DxColumn
            width="120px"
            data-field="SAAT"
            caption="Saat"
            alignment="left"
            data-type="time"
            format="HH:MM"
          />
          <DxColumn width="150px" data-field="KULLANICI" caption="Oluşturan" />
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
import * as lang from "vuejs-datepicker/src/locale";
import "flatpickr/dist/flatpickr.css";
import DxDateBox from "devextreme-vue/date-box";
import DatePicker from "vue2-datepicker";
import "vue2-datepicker/index.css";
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
import yaziciServisi from "../../yaziciServisi";
var emitter = require("tiny-emitter/instance");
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
    DatePicker,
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
    moment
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
      options: [],
      butonyetkiBilgisi: "yok",
      selectedRows: []
    };
  },

  methods: {
    async transferOlustur() {
      this.$vs.dialog({
        type: "confirm",
        color: "danger",
        title: `Depodan Depoya Transfer`,
        text:
          "Seçili ürünler için Depodan Depoya Transfer oluşturmak istediğinize emin misiniz ?",
        acceptText: "Evet",
        cancelText: "Hayır",
        accept: async () => {
          for (var i = 0; i < this.selectedRows.length; i++) {
            if (this.selectedRows[i].BAKIYE == 0) {
              notify("Bakiye 0 Olamaz...!", "error", 3000);
              return;
            }
          }
          const req = [];
          this.selectedRows.forEach(or => {
            const reqItem = {
              AD: or.AD.trim(),
              KOD: or.KOD.trim(),
              AMBCODE: or.AMBCODE.trim(),
              AMBCODE2: or.AMBCODE2.trim(),
              SF_MIKTAR: or.BAKIYE,
              SF_UNIT: or.SF_SF_UNIT,
              ARTNO: or.SIPARTNO
            };
            req.push(reqItem);
          });

          var jsonmodel = {
            ITEMS: req
          };

          this.$vs.loading();
          try {
            var request = {
              FunctionName: "d7kRun",
              MacroName: "D7KSUP007",
              JsonParams: JSON.stringify(jsonmodel),
              MacroKey: "DepoTransferFisiOlusturAlaska"
            };

            await this.$http
              .post("Com/RunMacroWithAuth", request)
              .then(response => {
                if (response.data.succeeded == false) {
                  this.$vs.dialog({
                    color: "danger",
                    title: "Hata",
                    text: response.data.message,
                    acceptText: "Kapat",
                    accept: null
                  });
                  this.$vs.loading.close();
                  return;
                }
                var cevap = JSON.parse(response.data.data);
                this.$vs.notify({
                  title: "Başarılı",
                  text: "İşlem Başarılı.",
                  color: "success",
                  position: "top-center"
                });

                this.selectedRows.forEach(or => {
                  or.BAKIYE = Number(or.BAKIYE) - Number(or.SF_MIKTAR);
                  or.KAPANAN = Number(or.SF_MIKTAR) + Number(or.KAPANAN);
                });

                this.$vs.loading.close();
              });
          } catch {
            this.$vs.loading.close();
            this.$vs.dialog({
              color: "danger",
              title: "Hata",
              text: "bir sorun oluştu lütfen tekrar deneyin.!",
              acceptText: "Kapat",
              accept: null
            });
          }
        }
      });
    },
    async onSelectionChanged(e) {
      this.selectedRows = e.selectedRowsData;
    },
    async Listele() {
      this.dataSource = new DataSource({
        store: new ArrayStore({
          data: null,
          key: "ID"
        })
      });
      this.$vs.loading();

      this.kriterler1 = {
        queryKey: "MalzemeTalepleriGetirListele"
      };

      await this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then(async response => {
          if (response.status == 200) {
            this.$vs.notify({
              color: "success",
              title: "Başarılı",
              text: "İşlem Başarılı"
            });
            // SATİRLARA BASMA İÇİN dataSource
            var satirlar = JSON.parse(response.data.data.dataJson);
            satirlar.forEach(or => {
              this.dataSource
                .store()
                .insert(or)
                .then(() => this.dataSource.reload());
            });

            this.$vs.loading.close();
          }
        })
        .catch(error => {
          this.$vs.loading.close();
          this.$vs.notify({
            title: "Hata",
            text: error.response.data.Message,
            color: "red",
            position: "top-center"
          });
        });
    },
    async butonbasmaYetkisi() {
      var userData = JSON.parse(localStorage.getItem("UserData"));
      var customerIdCode = userData.companies[0].customerId;
      this.$http
        .get("v1/User/GetComponentSettings?Id=" + customerIdCode)
        .then(cevapYetkisi => {
          var yetkiKontrol = cevapYetkisi.data.data;
          for (var i = 0; i < yetkiKontrol.length; i++) {
            if (yetkiKontrol[i].key == "MalzemeTalebiGonderecekKisiler") {
              if (yetkiKontrol[i].value.includes(userData.email)) {
                this.butonyetkiBilgisi = "var";
              }
              if (yetkiKontrol[i].value == userData.email) {
                this.butonyetkiBilgisi = "var";
              }
            }
          }
        });

      return;
    }
  },
  mounted() {
    this.butonbasmaYetkisi();
  }
};
</script>


<style lang="scss">
@import "@/assets/scss/vuexy/pages/profile.scss";
</style>
<style type="text/css">
.ColumnsAutomatic {
  background-color: #f5f5f5;
}
.ColumnsAutomatic2 {
  color: #303030;
}
</style>