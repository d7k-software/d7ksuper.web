<template>
  <div>
    <div class="vx-row" style="margin-top: 20px">
      <div class="vx-col w-full lg:w-1/2">
        <vs-button color="dark" @click="listele()" class="w-full mt-6"
          >Test</vs-button
        >
      </div>
      <div class="vx-col w-full lg:w-1/2">
        <vs-button color="danger" @click="iptal()" class="w-full mt-6"
          >İptal</vs-button
        >
      </div>
    </div>
    <div class="vx-row" style="margin-top: 20px">
      <div class="vx-col w-full">
        <uretim-hareketleri
          :tezgahObject="tezgahObject"
          :style="{ display: showDurusDuzenle }"
        ></uretim-hareketleri>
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
  DxSummary,
} from "devextreme-vue/data-grid";
import moment from "moment";
import notify from "devextreme/ui/notify";
import DataSource from "devextreme/data/data_source";
import ArrayStore from "devextreme/data/array_store";
import vSelect from "vue-select";
import UretimHareketleri from "./pageComponent/UretimHareketleri.vue";
export default {
  components: {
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
    DxSummary,
    moment,
    notify,
    DataSource,
    ArrayStore,
    vSelect,
    UretimHareketleri,
  },
  data() {
    return {
      tezgahObject: null,
      showDurusDuzenle: "none",
    };
  },

  methods: {
    async iptal() {
      this.tezgahObject = null;
      this.showDurusDuzenle = "none";
    },
    // Test makrosu
    async listele() {
      var tezgahObject = { Ad: "Ahmet Emin", Soyad: "Yılmaz", Yas: 30 };
      var js = JSON.stringify(tezgahObject);
      console.log(js);
      try {
        var request = {
          FunctionName: "d7kRun",
          MacroName: "D7KSUP007",
          JsonParams: js,
          MacroKey: "MediatorKodTesti",
        };

        console.log(request);

        await this.$http
          .post("Com/RunMacroWithAuth", request)
          .then(async (response) => {
            if (response.data.succeeded == false) {
              this.$vs.dialog({
                color: "danger",
                title: "Hata",
                text: response.data.message,
                acceptText: "Kapat",
                accept: null,
              });
              this.$vs.loading.close();
              return;
            }

            this.$vs.loading.close();
          });
      } catch {
        this.$vs.loading.close();
        this.$vs.dialog({
          color: "danger",
          title: "Hata",
          text: "bir sorun oluştu lütfen tekrar deneyin.!",
          acceptText: "Kapat",
          accept: null,
        });
      }
    },
  },
};
</script>

<style></style>
