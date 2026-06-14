<template>
  <div>
    <div class="vx-row mb-0">
      <div class="vx-col w-full">
        <div ref="gridWrapper">
        <DxDataGrid
          :data-source="dataSource"
          :height="gridHeight"
          :word-wrap-enabled="true"
          :show-borders="true"
          :show-row-lines="true"
          :row-alternation-enabled="true"
          :allow-column-reordering="true"
          :allow-column-resizing="true"
          :column-auto-width="true"
          :remote-operations="false"
          column-resizing-mode="widget"
          :column-min-width="50"
          @context-menu-preparing="onContextMenuPreparing"
          @toolbar-preparing="onToolbarPreparing"
        >
          <DxPaging :enabled="false" />
          <DxColumnFixing :enabled="true" />
          <DxColumnChooser :enabled="true" />
          <DxGroupPanel :visible="true" />
          <DxHeaderFilter :visible="true" />
          <DxFilterRow :visible="true" />
          <DxFilterPanel :visible="true" />
          <DxGrouping :auto-expand-all="true" />
          <DxExport :enabled="true" :allow-export-selected-data="true" />
          <DxEditing
            :allow-updating="true"
            :allow-adding="false"
            :allow-deleting="false"
            mode="cell"
          />
          <DxSelection mode="single" :allowSelectAll="true" :width="40" />
          <DxColumn
            data-field="EVRAKNO"
            caption="Evrak No"
            :allow-editing="false"
            :group-index="0"
            group-cell-template="groupCellTemplate"
          />
 
          <DxColumn
            data-field="MUSTERIADI"
            caption="Müşteri"
            :visible="false"
            :allow-editing="false"
          />
          <template #groupCellTemplate="{ data }">
            <div class="vx-row">
              <div class="vx-col">
                EvrakNo: {{ data.value }}
                <span v-if="musteriAdi(data)">— {{ musteriAdi(data) }}</span>
              </div>
              <div class="vx-col w-full lg:w-1/12">
                <vs-button
                  color="success"
                  icon="icon-printer"
                  icon-pack="feather"
                  class="w-full"
                  style="float: right !important; padding: 3px"
                  @click="evrakYazdir(data)"
                  >Yazdir</vs-button
                >
              </div>
            </div>
          </template>

          <DxColumn
            data-field="TARIH"
            caption="Tarih"
            data-type="date"
            format="dd/MM/yyyy"
            :allow-editing="false"
          />
          <DxColumn
            data-field="KOD"
            caption="Stok Kodu"
            :allow-editing="false"
          />
          <DxColumn data-field="AD" caption="Stok Adı" :allow-editing="false" />
          <DxColumn
            data-field="SERINO"
            caption="SeriNo"
            :allow-editing="false"
          />
          <DxColumn
            data-field="MIKTAR"
            caption="Sevk Miktarı"
            data-type="number"
            format="#,##0.###"
            :allow-editing="false"
          />
          <DxColumn data-field="BIRIM" caption="Birim" :allow-editing="false" />
          <DxColumn
            data-field="GONDEPO"
            caption="Gönderen Depo"
            :allow-editing="false"
          />
          <DxColumn
            data-field="ACIKLAMA"
            caption="Açıklama"
            :allow-editing="false"
          />
        </DxDataGrid>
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
  DxPaging,
  DxScrolling,
  DxEditing,
  DxFormat,
  DxLookup,
  DxToolbar,
  DxItem,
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

import contextMenu from "../ui-elements/MixingMenu";
import {
  setupContentAreaHeight,
  teardownContentAreaHeight,
  updateContentHeight,
} from "../dinamicviewer/dinamicContentHeight";
export default {
  props: ["url", "comp"],
  mixins: [contextMenu],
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
    moment,
    notify,
  },
  data() {
    return {
      pageSizes: [50, 100, 200, 500],
      gridHeight: 400,
      dataSource: new DataSource({
        store: new ArrayStore({
          data: null,
          key: "ID",
        }),
      }),
    };
  },

  mounted() {
    setupContentAreaHeight(this, "gridWrapper", "gridHeight");
    this.$nextTick(() => this.updateGridHeight());
  },

  beforeDestroy() {
    teardownContentAreaHeight(this);
  },

  methods: {
    updateGridHeight() {
      updateContentHeight(this, "gridWrapper", "gridHeight");
    },

    onToolbarPreparing(e) {
      if (e.toolbarOptions.items.some((item) => item.name === "listeleButton")) {
        return;
      }

      const exportIndex = e.toolbarOptions.items.findIndex(
        (item) => item.name === "exportButton"
      );
      const listeleItem = {
        location: "after",
        locateInMenu: "never",
        widget: "dxButton",
        name: "listeleButton",
        options: {
          text: "Listele",
          hint: "Listele",
          icon: "bulletlist",
          stylingMode: "contained",
          type: "normal",
          elementAttr: {
            class: "dinamic-table-listele-button",
          },
          onClick: () => this.Listele(),
        },
      };

      if (exportIndex >= 0) {
        e.toolbarOptions.items.splice(exportIndex, 0, listeleItem);
      } else {
        e.toolbarOptions.items.push(listeleItem);
      }
    },

    musteriAdi(cell) {
      const items =
        cell && cell.data && Array.isArray(cell.data.items)
          ? cell.data.items
          : [];
      if (items.length && items[0] && items[0].MUSTERIADI) {
        return items[0].MUSTERIADI;
      }
      return "";
    },
    async Listele() {
      this.dataSource = new DataSource({
        store: new ArrayStore({
          data: null,
          key: "ID",
        }),
      });

      this.$vs.loading();

      this.kriterler1 = {
        queryKey: "GerceklesenSevkRaporu",
      };

      await this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then(async (response) => {
          if (response.status == 200) {
            this.$vs.notify({
              color: "success",
              title: "Başarılı",
              text: "İşlem Başarılı",
            });

            var satirlar = JSON.parse(response.data.data.dataJson);

            satirlar.forEach((or) => {
              this.dataSource
                .store()
                .insert(or)
                .then(() => this.dataSource.reload());
            });

            this.$vs.loading.close();
            this.updateGridHeight();
          }
        })
        .catch((error) => {
          this.$vs.loading.close();
          this.$vs.notify({
            title: "Hata",
            text: error.response.data.Message,
            color: "red",
            position: "top-center",
          });
          this.updateGridHeight();
        });
    },
    async evrakYazdir(data) {
      var etiket = await this.etiketGetir("GerceklesenSevkRaporuFormu");
      var satirlar = data.data.items;
      var printContent = await this.icyazdir(etiket.labelData, satirlar);
      var disp_setting =
        "toolbar=no,location=no,directories=no,menubar=no, scrollbars=no,width=1000, height=1000";
      var myWindow = window.open("", "", disp_setting);
      myWindow.document.open();
      myWindow.document.write(printContent);
      myWindow.document.close();
      myWindow.focus();
    },
    icyazdir(etiket, satirlar) {
      var yenisatir = "";
      var formSatir = [];
      var satirlarArray = [];
      var satirTexts = "";

      var groupedData = [];
      satirlar.forEach(function (current) {
        var existingItem = groupedData.find((item) => item.KOD === current.KOD);

        if (existingItem) {
          existingItem.MIKTAR += current.MIKTAR;
          existingItem.KASA += 1;
        } else {
          groupedData.push({
            KOD: current.KOD,
            AD: current.AD,
            MIKTAR: current.MIKTAR,
            BIRIM: current.BIRIM,
            KASA: 1,
          });
        }
      });
      var veriConvert = groupedData.map(function (item, index) {
        return {
          KOD: item.KOD,
          AD: item.AD,
          MIKTAR: item.MIKTAR,
          BIRIM: item.BIRIM,
          KASA: item.KASA,
        };
      });

      // Artık serino ve açıklama yok satırların toplanmış hali var
      //satirlar yerine yeni data veriConvert

      var say = 0;
      for (let i = 0; i < veriConvert.length; i++) {
        say = say + 1;
        yenisatir =
          "<tr><th style='text-align: left;'>@KOD</th><th style='text-align: left;'>@AD</th><th style='text-align: right;'>@MIKTAR</th><th style='text-align: center;'>@BIRIM</th><th style='text-align: right;'>@KASA</th></tr>";
        //yenisatir = yenisatir.replaceAll("@SERINO", satirlar[i].SERINO);
        yenisatir = yenisatir.replaceAll("@KOD", veriConvert[i].KOD);
        yenisatir = yenisatir.replaceAll("@AD", veriConvert[i].AD);

        yenisatir = yenisatir.replaceAll("@MIKTAR", veriConvert[i].MIKTAR);
        yenisatir = yenisatir.replaceAll("@KASA", veriConvert[i].KASA);
        yenisatir = yenisatir.replaceAll("@BIRIM", veriConvert[i].BIRIM);
        yenisatir = yenisatir.replaceAll("@ACIKLAMA", veriConvert[i].ACIKLAMA);
        satirTexts = satirTexts + yenisatir;
        if (say == 20 || i == veriConvert.length - 1) {
          satirlarArray.push(satirTexts);
          satirTexts = "";
          say = 0;
        }
      }

      var htmls = "";

      for (let a = 0; a < satirlarArray.length; a++) {
        var form = etiket;

        if (a == satirlarArray.length - 1) {
          form = form.replaceAll("@SATIR", satirlarArray[a]);
          form = form.replaceAll("@DIGER", "");
        } else {
          form = form.replaceAll("@SATIR", satirlarArray[a]);
          form = form.replaceAll(
            "@DIGER",
            "<h5 style='text-align:center !important'>Diğer Sayfaya Geç</h5>"
          );
        }

        htmls = htmls + form;
      }
      htmls = htmls.replaceAll(
        "@TARIH",
        moment(new Date()).format("DD/MM/YYYY")
      );
      return htmls;
    },
    async etiketGetir(selectedEtiket) {
      var response = await this.$http.get(
        "v1/User/GetLabel?key=" + selectedEtiket
      );
      if (response.status == 200) {
        var etiketMetni = response.data.data;
        return etiketMetni;
      } else {
        return "HATA";
      }
    },
  },
  created() {},
};
</script>


<style lang="scss">
@import "@/assets/scss/vuexy/pages/profile.scss";
</style>
<style>
.dinamic-table-listele-button.dx-button-mode-contained {
  background-color: rgba(var(--vs-primary), 1) !important;
  border-color: rgba(var(--vs-primary), 1) !important;
}
.dinamic-table-listele-button.dx-button-mode-contained .dx-button-text,
.dinamic-table-listele-button.dx-button-mode-contained .dx-icon {
  color: #fff !important;
}
.dinamic-table-listele-button.dx-button-mode-contained.dx-state-hover {
  background-color: rgba(var(--vs-primary), 0.85) !important;
  border-color: rgba(var(--vs-primary), 0.85) !important;
}
</style>
