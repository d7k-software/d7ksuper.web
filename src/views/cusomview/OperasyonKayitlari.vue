<template>
  <div class="hello">
    <div class="vx-row w-full">
      <div class="vx-col w-full lg:w-7/12" style="float: right"></div>
      <div class="vx-col sm:w-2/12 w-full">
        <!--Ödeme Türü -->
        <div class="vx-col w-full">
          <span>Başlangıç Tarihi</span>
        </div>

        <div class="vx-col w-full">
          <DxDateBox
            :value="now"
            type="date"
            v-model="tarih1"
            style="width: 85% !important"
            :format="kriterDateFormat"
          />
        </div>
      </div>
      <div class="vx-col sm:w-2/12 w-full">
        <!--Ödeme Türü -->
        <div class="vx-col w-full">
          <span>Bitiş Tarihi</span>
        </div>

        <div class="vx-col w-full">
          <DxDateBox
            :value="now"
            type="date"
            v-model="tarih2"
            style="width: 85% !important"
            :format="kriterDateFormat"
          />
        </div>
      </div>
      <div class="vx-col w-full lg:w-1/12 mt-5" style="float: right">
        <vs-button class="w-full" @click="listele()">LİSTELE</vs-button>
      </div>
    </div>
    <div class="vx-row" style="margin-top: 10px">
      <div class="vx-col w-full">
        <DxDataGrid
          :data-source="dataSource"
          height="650px"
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
        >
          <DxPaging :page-size="20" />
          <DxPager
            :show-page-size-selector="true"
            :allowed-page-sizes="pageSizes"
            :show-info="true"
          />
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
          <DxColumn data-field="ID" caption="ID" :visible="false" sort-order="desc" />
          <DxColumn :width="120" data-field="KOD" caption="Kod" :allow-editing="false" />
          <DxColumn :width="200" data-field="AD" caption="Ad" :allow-editing="false" />

          <DxColumn
            :width="160"
            data-field="BASLANGICTARIH"
            caption="Başlangıç Tarihi"
            :allow-editing="false"
            data-type="datetime"
          ></DxColumn>
          <DxColumn
            :width="160"
            data-field="BITISTARIH"
            caption="Bitiş Tarihi"
            :allow-editing="false"
            data-type="datetime"
          ></DxColumn>
          <DxColumn
            :width="120"
            data-field="DURSEBEPAD"
            caption="Duruş Sebep Ad"
            :allow-editing="false"
          />

          <DxColumn
            :width="130"
            data-field="DURSEBEPKOD"
            caption="Duruş Sebep Kod"
            :allow-editing="false"
          />
          <DxColumn data-field="EVRAKNO" caption="Evrak No" :allow-editing="false" />
          <DxColumn :width="150" data-field="JOBNO" caption="İş Emri No" :allow-editing="false" />
          <DxColumn :width="100" data-field="TEZGAH" caption="Tezgah" :allow-editing="false" />
          <DxColumn :width="100" data-field="OPERASYON" caption="Operasyon" :allow-editing="false" />
          <DxColumn
            data-field="ISKARTA_MIKTARI"
            alignment="right"
            data-type="number"
            caption="Iskarta Mik"
            :allow-editing="false"
          />
          <DxColumn
            data-field="FIRE_MIKTARI"
            alignment="right"
            data-type="number"
            caption="Fire Mik"
            :allow-editing="false"
          />
          <DxColumn
            data-field="URETIM_MIKTARI"
            alignment="right"
            data-type="number"
            caption="Üretim Mik"
            :allow-editing="false"
          />
          <DxColumn
            data-field="SARF_MIKTARI"
            alignment="right"
            data-type="number"
            caption="Sarf Mik"
            :allow-editing="false"
          />

          <DxColumn data-field="OPERATOR" caption="Operatör" :allow-editing="false" />
          <DxColumn data-field="VARDIYA" caption="Vardiya" :allow-editing="false" />
          <DxColumn data-field="VARDIYA_STATU" caption="Vardiya Durum" :allow-editing="false" />

          <DxColumn data-field="STATU" caption="Durum" :allow-editing="false" />
          <DxColumn
            data-field="SURE"
            alignment="right"
            data-type="number"
            caption="Süre dk"
            :allow-editing="false"
          />
        </DxDataGrid>
      </div>
    </div>
  </div>
</template>
<script>
import {
  DxDataGrid,
  DxColumn,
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
  DxEditing,
  DxLookup,
  DxForm,
  DxPaging,
  DxSearchPanel,
  DxFilterBuilderPopup,
  DxScrolling,
  DxRequiredRule,
  DxEmailRule,
  DxPatternRule,
  DxAsyncRule,
  DxTotalItem,
  DxSummary
} from "devextreme-vue/data-grid";
import moment from "moment";
import notify from "devextreme/ui/notify";
import { BTabs, BTab } from "bootstrap-vue";
import DxButton from "devextreme-vue/button";
import DxCheckBox from "devextreme-vue/check-box";
import { DxItem } from "devextreme-vue/form";
import DataSource from "devextreme/data/data_source";
import ArrayStore from "devextreme/data/array_store";
import DatePicker from "vue2-datepicker";
import DxDateBox from "devextreme-vue/date-box";
import { DxPopup } from "devextreme-vue/popup";
import { DxScrollView } from "devextreme-vue/scroll-view";
import * as lang from "vuejs-datepicker/src/locale";

export default {
  components: {
    BTabs,
    BTab,
    DxDataGrid,
    DxColumn,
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
    DxEditing,
    DxPopup,
    DxLookup,
    DxForm,
    DxPaging,
    DxSearchPanel,
    DxFilterBuilderPopup,
    DxScrolling,
    DxRequiredRule,
    DxEmailRule,
    DxPatternRule,
    DxAsyncRule,
    ArrayStore,
    DataSource,
    DxItem,
    DxButton,
    notify,
    moment,
    DxCheckBox,
    DxScrollView,
    DxDateBox,
    DxSummary,
    DxTotalItem,
    DatePicker
  },
  data() {
    return {
      now: null,
      tarih1: null,
      tarih2: null,
      kriterDateFormat: { year: "4-digit", month: "narrow", day: "2-digit" },
      filterBuilderPopupPosition: {
        of: window,
        at: "top",
        my: "top",
        offset: { y: 10 }
      },
      pageSizes: [50, 100, 200, 500],
      dataSource: new DataSource({
        store: new ArrayStore({
          data: null,
          key: "ID"
        })
      }),

      languages: lang
    };
  },

  methods: {
    async listele() {
      if (this.tarih1 == null || this.tarih1 == "") {
        notify("Başlangıç Tarihi boş olamaz...!", "error", 2000);
        return;
      }
      if (this.tarih2 == null || this.tarih2 == "") {
        notify("Bitiş Tarihi boş olamaz...!", "error", 2000);
        return;
      }
      this.$vs.loading();
      this.dataSource = new DataSource({
        store: new ArrayStore({
          data: null,
          key: "ID"
        })
      });

      this.kriterler1 = {
        metin1: moment(this.tarih1).format("YYYY/MM/DD"),
        metin2: moment(this.tarih2).format("YYYY/MM/DD"),
        queryKey: "OperasyonKayitlariGetir"
      };
      await this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then(response => {
          if (response.status == 200) {
            this.$vs.notify({
              title: "Başarılı",
              text: "İşlem Başarılı.",
              color: "success",
              position: "top-center"
            });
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
    }
  }
};
</script> 
<style type="text/css">
.ColumnsAutomatic {
  background-color: #b9ceff;
}
.ColumnsColor {
  background-color: #f8f8ff;
}
</style>
