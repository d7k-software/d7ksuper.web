<template>
  <div id="profile-page">
    <div class="vx-row">
      <div class="vx-col w-full lg:w-1/12">
        <vs-button
          color="orange"
          class="w-full"
          icon="icon-chevrons-left"
          icon-pack="feather"
          style="float: right !important"
          @click="geriGetir()"
        >
          Geri
        </vs-button>
      </div>
      <div class="vx-col w-full lg:w-1/12" style="text-align: center">
        <h3 style="margin-top: 10px; color: orange">{{ year }}</h3>
      </div>
      <div class="vx-col w-full lg:w-1/12">
        <vs-button
          color="orange"
          icon="icon-chevrons-right"
          icon-pack="feather"
          class="lg:w-full"
          @click="ileriGit()"
          >İleri</vs-button
        >
      </div>
      <div class="vx-col w-full lg:w-9/12"></div>
    </div>
    <div class="vx-row" style="margin-top: 20px">
      <div class="vx-col w-full">
        <DxDataGrid
          :data-source="dataSource"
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
          @row-updated="editRecord"
        >
          <DxEditing
            :allow-updating="true"
            :allow-adding="false"
            :allow-deleting="false"
            mode="cell"
          >
          </DxEditing>
          <DxColumn
            data-field="id"
            caption="id"
            :visible="false"
            sort-order="desc"
          />
          <DxColumn data-field="yil" caption="Yıl" :allow-editing="false" />
          <DxColumn data-field="kanal" caption="Kanal" :allow-editing="false" />
          <DxColumn
            data-field="ocak"
            caption="Ocak"
            format="#,##0.###"
            dataType="number"
          />
          <DxColumn
            data-field="subat"
            caption="Şubat"
            format="#,##0.###"
            dataType="number"
          />
          <DxColumn
            data-field="mart"
            caption="Mart"
            format="#,##0.###"
            dataType="number"
          />
          <DxColumn
            data-field="nisan"
            caption="Nisan"
            format="#,##0.###"
            dataType="number"
          />
          <DxColumn
            data-field="mayis"
            caption="Mayıs"
            format="#,##0.###"
            dataType="number"
          />
          <DxColumn
            data-field="haziran"
            caption="Haziran"
            format="#,##0.###"
            dataType="number"
          />
          <DxColumn
            data-field="temmuz"
            caption="Temmuz"
            format="#,##0.###"
            dataType="number"
          />
          <DxColumn
            data-field="agustos"
            caption="Ağustos"
            format="#,##0.###"
            dataType="number"
          />
          <DxColumn
            data-field="eylul"
            caption="Eylül"
            format="#,##0.###"
            dataType="number"
          />
          <DxColumn
            data-field="ekim"
            caption="Ekim"
            format="#,##0.###"
            dataType="number"
          />
          <DxColumn
            data-field="kasim"
            caption="Kasım"
            format="#,##0.###"
            dataType="number"
          />
          <DxColumn
            data-field="aralik"
            caption="Aralık"
            format="#,##0.###"
            dataType="number"
          />

          <DxFilterRow :visible="true" />
          <DxFilterPanel :visible="true" />
          <DxFilterBuilderPopup :position="filterBuilderPopupPosition" />
          <DxHeaderFilter :visible="true" />

          <DxPaging :page-size="20" />

          <DxColumnFixing :enabled="true" />

          <DxColumnChooser :enabled="true" />
          <DxGroupPanel :visible="true" />
          <DxGrouping :auto-expand-all="true" />
          <DxExport :enabled="true" :allow-export-selected-data="true" />

          <DxGroupPanel :visible="true" />
          <DxSearchPanel :visible="true" :highlight-case-sensitive="true" />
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
import { DxScrollView } from "devextreme-vue/scroll-view";
import { exportDataGrid } from "devextreme/excel_exporter";
import ExcelJS from "exceljs";
import saveAs from "file-saver";
import DxButton from "devextreme-vue/button";
import { DxItem } from "devextreme-vue/form";

import DataSource from "devextreme/data/data_source";
import ArrayStore from "devextreme/data/array_store";

import DxCheckBox from "devextreme-vue/check-box";
import { VueContext } from "vue-context";
import GrupPopup from "../grupPopup.vue"; //gruplar için ekleniyor.
import moment from "moment";
export default {
  props: ["url", "comp"],
  components: {
    DxRequiredRule,
    DxEmailRule,
    DxPatternRule,
    DxAsyncRule,
    DxCheckBox,
    DxScrollView,
    DxButton,
    DxDataGrid,
    VueContext,
    GrupPopup,
    DxColumn,
    DxExport,
    DxSelection,
    DxSearchPanel,
    DxFilterBuilderPopup,
    DxItem,
    DxScrolling,
    DxGroupPanel,
    DxEditing,
    DxPopup,
    DxLookup,
    DxForm,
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
    DataSource,
    ArrayStore,
    moment,
  },
  data() {
    return {
      role: "MAILGRUBU",
      phonePattern: "^5[0-9]{9}$",
      users: [],
      dataSource: [],
      roles: [],
      year: moment(new Date()).format("YYYY"),
      pageSizes: [50, 100, 200, 500],
      filterBuilderPopupPosition: {
        of: window,
        at: "top",
        my: "top",
        offset: { y: 10 },
      },
      dataSource: new DataSource({
        store: new ArrayStore({
          data: null,
          key: "ID",
        }),
      }),
    };
  },

  methods: {
    async Listele() {
      //   this.$vs.loading();

      try {
        this.dataSource = new DataSource({
          store: new ArrayStore({
            data: null,
            key: "ID",
          }),
        });
        var response = await this.$http.get(
          "ButceHedefler/GetByYil?yil=" + this.year
        );
        if (response.status == 200) {
          this.dataSource = new DataSource({
            store: new ArrayStore({
              data: response.data,
              key: "",
            }),
          });
        }
        console.log(response);
        this.$vs.loading.close();
      } catch (e) {}
    },
    async editRecord(e) {
      let editRecordRequest = {
        id: e.data.id,
        yil: e.data.yil,
        kanal: e.data.kanal,
        ocak: e.data.ocak,
        subat: e.data.subat,
        mart: e.data.mart,
        nisan: e.data.nisan,
        mayis: e.data.mayis,
        haziran: e.data.haziran,
        temmuz: e.data.temmuz,
        agustos: e.data.agustos,
        eylul: e.data.eylul,
        ekim: e.data.ekim,
        kasim: e.data.kasim,
        aralik: e.data.aralik, //para ödeme güncellemesi
      };

      this.$http
        .put("ButceHedefler/Update", editRecordRequest)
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
    async geriGetir() {
      this.year = Number(this.year) - 1;
      try {
        this.dataSource = new DataSource({
          store: new ArrayStore({
            data: null,
            key: "ID",
          }),
        });
        await this.$http
          .get("ButceHedefler/GetByYil?yil=" + this.year)
          .then(async (response) => {
            if (response.data.length == 0) {
              const req = [];
              var ozelKanal = {
                yil: this.year,
                kanal: "Özel Kanal",
                ocak: 0,
                subat: 0,
                mart: 0,
                nisan: 0,
                mayis: 0,
                haziran: 0,
                temmuz: 0,
                agustos: 0,
                eylul: 0,
                ekim: 0,
                kasim: 0,
                aralik: 0,
              };
              var ihracat = {
                yil: this.year,
                kanal: "İhracat",
                ocak: 0,
                subat: 0,
                mart: 0,
                nisan: 0,
                mayis: 0,
                haziran: 0,
                temmuz: 0,
                agustos: 0,
                eylul: 0,
                ekim: 0,
                kasim: 0,
                aralik: 0,
              };
              var discount = {
                yil: this.year,
                kanal: "Discount",
                ocak: 0,
                subat: 0,
                mart: 0,
                nisan: 0,
                mayis: 0,
                haziran: 0,
                temmuz: 0,
                agustos: 0,
                eylul: 0,
                ekim: 0,
                kasim: 0,
                aralik: 0,
              };
              var sistem = {
                yil: this.year,
                kanal: "Sistem Pazarlama",
                ocak: 0,
                subat: 0,
                mart: 0,
                nisan: 0,
                mayis: 0,
                haziran: 0,
                temmuz: 0,
                agustos: 0,
                eylul: 0,
                ekim: 0,
                kasim: 0,
                aralik: 0,
              };
              req.push(sistem);
              req.push(discount);
              req.push(ihracat);
              req.push(ozelKanal);
              this.$http
                .post("ButceHedefler/CreateList", req)
                .then((response1) => {
                  this.dataSource = new DataSource({
                    store: new ArrayStore({
                      data: response1.data,
                      key: "",
                    }),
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
              this.$vs.loading.close();
            } else {
              this.dataSource = new DataSource({
                store: new ArrayStore({
                  data: response.data,
                  key: "",
                }),
              });
              this.$vs.loading.close();
            }
          })
          .catch((response) => {
            this.$vs.loading.close();
            notify("İşlem Hatalı Lütfen Tekrar Deneyiniz !", "error", 2000);
          });
      } catch (e) {
        this.$vs.loading.close();
        notify("İşlem Hatalı Lütfen Tekrar Deneyiniz !", "error", 2000);
      }
    },
    async ileriGit() {
      this.year = Number(this.year) + 1;
      try {
        this.dataSource = new DataSource({
          store: new ArrayStore({
            data: null,
            key: "ID",
          }),
        });
        await this.$http
          .get("ButceHedefler/GetByYil?yil=" + this.year)
          .then(async (response) => {
            if (response.data.length == 0) {
              const req = [];
              var ozelKanal = {
                yil: this.year,
                kanal: "Özel Kanal",
                ocak: 0,
                subat: 0,
                mart: 0,
                nisan: 0,
                mayis: 0,
                haziran: 0,
                temmuz: 0,
                agustos: 0,
                eylul: 0,
                ekim: 0,
                kasim: 0,
                aralik: 0,
              };
              var ihracat = {
                yil: this.year,
                kanal: "İhracat",
                ocak: 0,
                subat: 0,
                mart: 0,
                nisan: 0,
                mayis: 0,
                haziran: 0,
                temmuz: 0,
                agustos: 0,
                eylul: 0,
                ekim: 0,
                kasim: 0,
                aralik: 0,
              };
              var discount = {
                yil: this.year,
                kanal: "Discount",
                ocak: 0,
                subat: 0,
                mart: 0,
                nisan: 0,
                mayis: 0,
                haziran: 0,
                temmuz: 0,
                agustos: 0,
                eylul: 0,
                ekim: 0,
                kasim: 0,
                aralik: 0,
              };
              var sistem = {
                yil: this.year,
                kanal: "Sistem Pazarlama",
                ocak: 0,
                subat: 0,
                mart: 0,
                nisan: 0,
                mayis: 0,
                haziran: 0,
                temmuz: 0,
                agustos: 0,
                eylul: 0,
                ekim: 0,
                kasim: 0,
                aralik: 0,
              };
              req.push(sistem);
              req.push(discount);
              req.push(ihracat);
              req.push(ozelKanal);
              this.$http
                .post("ButceHedefler/CreateList", req)
                .then((response1) => {
                  this.dataSource = new DataSource({
                    store: new ArrayStore({
                      data: response1.data,
                      key: "",
                    }),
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
              this.$vs.loading.close();
            } else {
              this.dataSource = new DataSource({
                store: new ArrayStore({
                  data: response.data,
                  key: "",
                }),
              });
              this.$vs.loading.close();
            }
          })
          .catch((response) => {
            this.$vs.loading.close();
            notify("İşlem Hatalı Lütfen Tekrar Deneyiniz !", "error", 2000);
          });
      } catch (e) {
        this.$vs.loading.close();
        notify("İşlem Hatalı Lütfen Tekrar Deneyiniz !", "error", 2000);
      }
    },
  },
  mounted() {
    this.Listele();
  },
};
</script>

<style lang="scss">
@import "@/assets/scss/vuexy/pages/profile.scss";
</style>
