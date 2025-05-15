<template>
  <div class="w-full">
    <div class="vx-row mt-2">
      <div class="vx-col w-full lg:w-9/12">
        <label for="">Manuel Etiket Sebebi</label>
        <vs-textarea v-model="durSebep" />
      </div>
      <div class="vx-col w-full lg:w-1/12"></div>
      <div class="vx-col w-full lg:w-2/12 mt-5">
        <vs-button
          color="success"
          class="w-full flex items-center justify-center text-center mt-2"
          style="height: 70px"
          @click="manuelEtiket()"
        >
          Kaydet
        </vs-button>
      </div>
    </div>
    <div class="vx-row mt-2">
      <div class="vx-col w-full">
        <DxDataGrid
          id="gridContainer"
          :data-source="dataSource"
          :word-wrap-enabled="true"
          :show-borders="true"
          :show-row-lines="true"
          :row-alternation-enabled="false"
          :allow-column-reordering="true"
          :allow-column-resizing="true"
          :column-auto-width="true"
          :remote-operations="false"
          column-resizing-mode="widget"
          :column-min-width="80"
          height="50vh"
          @selection-changed="onSelectionChanged"
        >
          <DxPager
            :allowed-page-sizes="pageSizes"
            :show-page-size-selector="true"
          />
          <DxPaging :page-size="50" />
          <DxColumnFixing :enabled="false" />
          <DxColumnChooser :enabled="false" />
          <DxGroupPanel :visible="false" />
          <DxHeaderFilter :visible="true" />
          <DxFilterRow :visible="true" />
          <DxFilterPanel :visible="false" />
          <DxGrouping :auto-expand-all="false" />
          <DxExport :enabled="false" />
          <DxEditing
            :allow-updating="false"
            :allow-adding="false"
            :allow-deleting="false"
            mode="cell"
          />
          <DxSelection mode="single" :allowSelectAll="true" :width="40" />
          <DxColumn
            data-field="KOD"
            caption="Kod"
            :allow-editing="false"
            :width="90"
          />
          <DxColumn data-field="AD" caption="Ad" :allow-editing="false" />
          <DxColumn data-field="MPS" caption="Mps No" :allow-editing="false" />
          <DxColumn
            :width="100"
            data-field="BASKISAYI"
            caption="Baskı Sayısı"
            data-type="number"
            format="#,###"
            :allow-editing="false"
          />
          <DxColumn
            :width="100"
            data-field="URTBAK"
            caption="Mps Bakiyesi"
            data-type="number"
            format="#,###"
            :allow-editing="false"
          />
          <DxColumn
            :width="100"
            data-field="FIR"
            caption="Fire"
            data-type="number"
            format="#,###"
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
} from "devextreme-vue/data-grid";
import moment from "moment";
import notify from "devextreme/ui/notify";
import { BTabs, BTab } from "bootstrap-vue";
import DxButton from "devextreme-vue/button";
import { DxItem } from "devextreme-vue/form";
import DataSource from "devextreme/data/data_source";
import ArrayStore from "devextreme/data/array_store";

export default {
  props: {
    evrak: {
      type: Object,
      required: true,
    },
    mps1: {
      type: Object,
      required: true,
    },
    mps2: {
      type: Object,
      required: true,
    },
  },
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
  },
  data() {
    return {
      dataSource: new DataSource({
        store: new ArrayStore({
          data: null,
          key: "ID",
        }),
      }),
      pageSizes: [50, 100, 200, 500],
      durSebep: "",
      selectedRow: null,
      user: null,
    };
  },

  created() {
    this.getTable();
    this.user = JSON.parse(localStorage.getItem("UserData"));
  },
  methods: {
    onSelectionChanged(e) {
      const selectedRowKeys = e.selectedRowKeys;
      const selectedData = e.selectedRowsData;

      if (selectedData.length > 0) {
        this.selectedRow = selectedData[0];
      }
    },
    async manuelMacro() {
      this.$vs.dialog({
        type: "confirm",
        color: "success",
        title: `Manuel Etiket`,
        text: "Manuel Üretim Yapmak İstediğinize Eminmisiniz ?",
        acceptText: "Evet",
        cancelText: "Vazgeç",
        accept: async () => {
          this.$vs.loading();
          var jsonmodel = {
            TEZGAH: this.evrak && this.evrak.TEZGAH ? this.evrak.TEZGAH : "",
            VARDIYA: this.evrak && this.evrak.VARDIYA ? this.evrak.VARDIYA : "",
            SECILEN_MPS:
              this.selectedRow && this.selectedRow.MPS
                ? this.selectedRow.MPS
                : "",
            ERPUSER: this.user.erpUserName,
            MN_SEBEP: this.durSebep,
          };

          var jsonconvert = JSON.stringify(jsonmodel);
          var request = {
            FunctionName: "d7kRun",
            MacroName: "D7KSUP007",
            JsonParams: jsonconvert,
            MacroKey: "Uts3ManuelUretimYap",
          };
          await this.$http
            .post("Com/RunMacroWithAuth", request)
            .then(async (response0) => {
              var response = JSON.parse(response0.data.data);
              if (response.result == true) {
                this.$vs.loading.close();
                this.$vs.notify({
                  title: "Başarılı",
                  text: "Etiket Başarılı",
                  color: "success",
                  position: "top-center",
                });
                this.$emit("some-event"); // parent'ta tanımlı methodu tetikler
              } else {
                this.$vs.loading.close();
                this.$vs.dialog({
                  color: "danger",
                  title: "Hata..",
                  text: response.message,
                  acceptText: "Tamam",
                });
              }
            })
            .catch((response) => {
              this.$vs.loading.close();
              this.$vs.dialog({
                title: "Hata",
                text: response.message,
                color: "danger",
                acceptText: "Tamam",
              });
            });
        },
      });
    },
    async manuelEtiket() {
      this.$vs.loading();

      var sebepZorunlu = await this.sebepDurum(this.evrak.TEZGAH);
      var durum = sebepZorunlu[0].SEBEP_ZORUNLUMU;

      this.kriterler1 = {
        metin1: this.evrak && this.evrak.TEZGAH ? this.evrak.TEZGAH : "",
        queryKey: "Uts3ManEtkMpsSecilecekmi",
      };
      this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then(async (response) => {
          var satirlar = JSON.parse(response.data.data.dataJson);
          if (satirlar.length > 0) {
            var satir = satirlar[0];
            this.$vs.loading.close();
            if (satir.MPS_SECILECEKMI == 0) {
              if (durum == 1) {
                if (this.durSebep == "") {
                  this.$vs.notify({
                    title: "Uyarı",
                    text: "Lütfen Etiket Alma Sebebinizi Giriniz..",
                    color: "warning",
                    position: "top-center",
                  });
                  this.$vs.loading.close();
                  return;
                } else {
                  //Macroya gönder
                  this.$vs.loading.close();
                  this.manuelMacro();
                }
              } else {
                this.$vs.loading.close();
                this.manuelMacro();
              }
            } else if (satir.MPS_SECILECEKMI == 1) {
              if (this.selectedRow == null) {
                this.$vs.notify({
                  title: "Uyarı",
                  text: "Lütfen İş Emri Seçiniz..",
                  color: "warning",
                  position: "top-center",
                });
                this.$vs.loading.close();
                return;
              } else {
                if (durum == 1) {
                  if (this.durSebep == "") {
                    this.$vs.notify({
                      title: "Uyarı",
                      text: "Lütfen Etiket Alma Sebebinizi Giriniz..",
                      color: "warning",
                      position: "top-center",
                    });
                    this.$vs.loading.close();
                    return;
                  } else {
                    this.$vs.loading.close();
                    this.manuelMacro();
                  }
                } else {
                  this.$vs.loading.close();
                  this.manuelMacro();
                }
              }
            }
          }
        })
        .catch((error) => {
          this.$vs.loading.close();
          this.$vs.notify({
            title: "Hata",
            text: error.response.data,
            color: "danger",
            position: "top-center",
          });
        });
    },
    async sebepDurum(tezgah) {
      this.kriterler1 = {
        metin1: tezgah,
        queryKey: "Uts3ManUrtSebepZorunlumu",
      };
      var response = await this.$http.post(
        "v1/Dynamic/GetQueryReplaceData",
        this.kriterler1
      );
      var sorguSonucu = JSON.parse(response.data.data.dataJson);

      return sorguSonucu;
    },
    async getTable() {
      this.kriterler1 = {
        metin1: this.evrak && this.evrak.TEZGAH ? this.evrak.TEZGAH : "",
        metin2: this.mps1 && this.mps1.MPSNO ? this.mps1.MPSNO : "",
        metin3: this.mps2 && this.mps2.MPSNO ? this.mps2.MPSNO : "",
        queryKey: "Uts3ManUrtForm2Ac",
      };
      this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then((response) => {
          var satirlar = JSON.parse(response.data.data.dataJson);
          // console.log(satirlar);
          satirlar.forEach((or) => {
            this.dataSource
              .store()
              .insert(or)
              .then(() => this.dataSource.reload());
          });
        })
        .catch((error) => {
          this.$vs.loading.close();
          this.$vs.notify({
            title: "Hata",
            text: error.response.data,
            color: "danger",
            position: "top-center",
          });
        });
    },
  },
};
</script>

<style>
#gridContainer .dx-selection.dx-row > td {
  background-color: #11ec73 !important;
}
</style>
