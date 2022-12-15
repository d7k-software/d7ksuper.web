<template>
  <div class="hello">
    <b-tabs v-model="tabIndex" pills horizontal class="flex-tab-row">
      <b-tab
        title="Üretim Emirleri"
        active
        title-item-class="mytab"
        @click="tabback()"
      >
        <div class="vx-row" style="margin-top: 10px">
          <div class="vx-col w-full">
            <div class="vx-row">
              <div class="vx-col w-full">
                <div class="vx-row">
                  <div class="vx-col sm:w-1/6 w-full" style="margin-left: 0px">
                    <div class="w-full">
                      <span>Müşteri Adı</span>
                    </div>
                    <div class="w-full">
                      <vs-input
                        v-model="musteriadi"
                        label=""
                        class="w-full"
                        autocomplete="nope"
                      />
                    </div>
                  </div>
                  <div class="vx-col sm:w-1/6 w-full" style="margin-left: 0px">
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

                      <div
                        class="con-text-validation span-text-validation-danger vs-input--text-validation-span"
                      >
                        <span class="span-text-validation"> .</span>
                      </div>
                    </div>
                  </div>
                  <div class="vx-col sm:w-1/6 w-full" style="margin-left: 0px">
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

                      <div
                        class="con-text-validation span-text-validation-danger vs-input--text-validation-span"
                      >
                        <span class="span-text-validation"> .</span>
                      </div>
                    </div>
                  </div>
                  <div class="vx-col sm:w-1/6 w-full" style="margin-left: 0px">
                    <div class="w-full">
                      <span>Ürün Adı</span>
                    </div>
                    <div class="w-full">
                      <vs-input
                        v-model="stokadi"
                        label=""
                        class="w-full"
                        autocomplete="nope"
                      />
                    </div>
                  </div>
                  <div class="vx-col sm:w-1/6 w-full" style="margin-left: 0px">
                    <div class="vx-col w-full" style="padding-bottom: 10px">
                      <span>Durum</span>
                    </div>

                    <vs-radio
                      color="success"
                      v-model="acikkapali2"
                      vs-value="A"
                      style="width: 70px"
                      >Açık</vs-radio
                    >
                    <vs-radio
                      color="danger"
                      v-model="acikkapali2"
                      vs-value="K"
                      style="width: 80px"
                      >Kapalı</vs-radio
                    >
                    <vs-radio
                      color="dark"
                      v-model="acikkapali2"
                      vs-value="T"
                      style="width: 70px"
                      >Tümü</vs-radio
                    >
                  </div>
                  <div class="vx-col sm:w-1/6 w-full" style="float: right">
                    <div class="w-full">
                      <span> . </span>
                    </div>
                    <vs-button width="100%" @click="listele()"
                      >LİSTELE</vs-button
                    >
                  </div>
                </div>
              </div>
            </div>
            <div class="vx-row w-full">
              <div class="vx-col w-full">
                <DxDataGrid
                  :data-source="dataSource"
                  height="650px"
                  :word-wrap-enabled="false"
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
                  <DxPaging :enabled="false" />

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
                  <DxExport
                    :enabled="true"
                    :allow-export-selected-data="true"
                  />
                  <DxColumn
                    :width="120"
                    data-field="EVRAKNO"
                    caption="Sipariş No"
                    :allow-editing="false"
                  >
                  </DxColumn>
                  <DxColumn
                    :width="100"
                    data-field="ARTNO"
                    caption="Art No"
                    :allow-editing="false"
                    :visible="false"
                  >
                  </DxColumn>
                  <DxColumn
                    :width="120"
                    data-field="TARIH"
                    caption="Tarih"
                    :allow-editing="false"
                    data-type="date"
                  >
                  </DxColumn>
                  <DxColumn
                    data-field="MUSTERIKODU"
                    caption="Müşteri Kodu"
                    :allow-editing="false"
                  />
                  <DxColumn
                    data-field="MUSTERIKODU_AD"
                    caption="Müşteri Adı"
                    :allow-editing="false"
                  />
                  <DxColumn
                    data-field="LOKASYON"
                    caption="Lokasyon"
                    :allow-editing="false"
                  />

                  <DxColumn
                    data-field="KOD"
                    caption="Stok Kodu"
                    :allow-editing="false"
                  />
                  <DxColumn
                    data-field="AD"
                    caption="Stok Adı"
                    :allow-editing="false"
                  />
                  <DxColumn
                    :width="130"
                    data-field="SF_MIKTAR"
                    caption="Sipariş Miktarı"
                    alignment="right"
                    format="#,##0.###"
                    dataType="number"
                    :allow-editing="false"
                  >
                  </DxColumn>
                  <DxColumn
                    data-field="SF_UNIT"
                    caption="Birim"
                    :allow-editing="false"
                  >
                  </DxColumn>
                  <DxColumn
                    :width="120"
                    data-field="SF_NETKAPANANMIK"
                    caption="Sevk Miktarı"
                    alignment="right"
                    format="#,##0.###"
                    dataType="number"
                    :allow-editing="false"
                  >
                  </DxColumn>
                  <DxColumn
                    :width="160"
                    data-field="SF_SEVKEMRIMIK"
                    caption="Sevk Emri Miktarı"
                    alignment="right"
                    format="#,##0.###"
                    dataType="number"
                    :allow-editing="false"
                  >
                  </DxColumn>
                  <DxColumn
                    :width="120"
                    data-field="BAKIYE_MIKTAR"
                    caption="Bakiye Miktar"
                    alignment="right"
                    format="#,##0.###"
                    dataType="number"
                    :allow-editing="false"
                  >
                  </DxColumn>
                  <DxColumn
                    :width="170"
                    data-field="SEVK_EMRI_BAKIYE_MIKTAR"
                    caption="Sevk Emri Bakiye Miktarı"
                    alignment="right"
                    format="#,##0.###"
                    dataType="number"
                    :allow-editing="false"
                  >
                  </DxColumn>
                  <DxColumn
                    :width="170"
                    data-field="EDIT_SEVK_MIKTAR"
                    caption="Sevk Edit"
                    alignment="right"
                    format="#,##0.###"
                    dataType="number"
                    :allow-editing="true"
                  >
                  </DxColumn>
                  <DxColumn
                    :width="120"
                    data-field="RTESTARIH"
                    caption="Termin Tarihi"
                    :allow-editing="false"
                    data-type="date"
                  >
                  </DxColumn>
                  <DxColumn
                    :width="120"
                    data-field="STOK_MIKTAR"
                    caption="Stok Miktarı"
                    alignment="right"
                    format="#,##0.###"
                    dataType="number"
                    :allow-editing="false"
                  >
                  </DxColumn>
                  <DxColumn
                    data-field="ACIKKAPALI"
                    caption="Açık Kapalı"
                    :allow-editing="false"
                  >
                  </DxColumn>
                </DxDataGrid>
              </div>
            </div>
          </div>
        </div>
      </b-tab>
      <b-tab
        title="Operasyon"
        @click="tabnext()"
        :disabled="tabActive"
        title-item-class="mytab"
      >
      </b-tab>
      <b-tab title="Gizli" title-item-class="mytab"> </b-tab>
    </b-tabs>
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
    DatePicker,
  },
  data() {
    return {
      filterBuilderPopupPosition: {
        of: window,
        at: "top",
        my: "top",
        offset: { y: 10 },
      },
      pageSizes: [50, 100, 200, 500],
      dataSource: new DataSource({
        store: new ArrayStore({
          data: null,
        }),
      }),
      tabIndex: 0,
      tabActive: false,
      url: "",
      now: null,
      kriterDateFormat: { year: "4-digit", month: "narrow", day: "2-digit" },
      columns: null,
      selected: "",
      taskEndPopup: false,
      selectedEndTask: [],
      openPopup: false,
      isShowType: false,
      isNavOpen: false,
      newsData: [],
      details: [],
      wasSidebarOpen: null,
      musteriadi: "",
      stokadi: "",
      tarih1: null,
      tarih2: null,
      acikkapali2: "A",
      popupActivo: false,
      popupAdd: false,
      languages: lang,
    };
  },

  mounted() {},

  methods: {
    async uretimBildirHesapla() {
      if (this.tabIndex == 1) {
        this.tabIndex = 2;
      }
    },
    tabnext() {
      console.log("ileri Geldim");
    },
    tabback() {
      console.log("geri Geldim");
    },

    async vardiyaSec() {
      if (this.seciliVardiya == "" || this.seciliVardiya == null) {
        this.$vs.notify({
          title: "Hata",
          text: "Önce Vardiya Seçiniz",
          color: "danger",
          position: "top-center",
        });
        return;
      }
    },

    async listele() {
      var orgu = "1 = 1 ";
      if (this.musteriadi != "") {
        orgu = orgu + " and CARI00.AD like '%" + this.musteriadi.trim() + "%' ";
      }
      if (this.tarih1 != "" && this.tarih1 != null) {
        orgu = orgu + " and TARIH >= '" + dateConvert(this.tarih1) + "' ";
      }
      if (this.tarih2 != "" && this.tarih2 != null) {
        orgu = orgu + " and TARIH <= '" + dateConvert(this.tarih2) + "' ";
      }
      if (this.stokadi != "") {
        orgu = orgu + " and STOK00.AD like '%" + this.stokadi.trim() + "%' ";
      }
      if (this.acikkapali2 == "A") {
        orgu = orgu + " and STOK40T.ACIKKAPALI <> 'K' ";
      }

      if (this.acikkapali2 == "K") {
        orgu = orgu + " and STOK40T.ACIKKAPALI = 'K' ";
      }
      this.kriterler1 = {
        metin1: orgu,
        queryKey: "SevkEmriSiparisListele",
      };
      await this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then((response) => {
          this.$vs.loading.close();
          if (response.status == 200) {
            this.$vs.notify({
              title: "Başarılı",
              text: "İşlem Başarılı.",
              color: "success",
              position: "top-center",
            });
            var satirlar = JSON.parse(response.data.data.dataJson);

            satirlar.forEach((or) => {
              this.dataSource
                .store()
                .insert(or)
                .then(() => this.dataSource.reload());
            });
          }
        });
    },
  },
};
</script>
<style>
.flex-tab-row ul {
  position: relative;
}
.flex-tab-row ul li:first-child {
  float: left;
}
.flex-tab-row ul li:last-child {
  display: none;
}
.nav-pills .mytab .nav-link:not(.active) {
  background-color: #4caf50 !important;
  opacity: 0.5;
}

.nav-pills .mytab .nav-link {
  background-color: #4caf50;
  border-radius: 10px;
  border: none;
  color: white;
  padding: 10px;
  text-align: center;
  text-decoration: none;
  display: inline-block;
  font-size: 16px;
  margin: 4px 2px;
  cursor: pointer;
}
.nav .nav-pills {
  position: relative !important;
}
.nav-item .mytab {
  float: left !important;
}
.tab-content > .tab-pane {
  border: 3px solid #4caf50;
  border-left: 0px none;
  border-right: 0px none;
  border-bottom: 0px none;
}
</style>

<style scoped>
.nav-item {
  background-color: #4caf50;
  border: none;
  color: white;
  padding: 15px 32px;
  text-align: center;
  text-decoration: none;
  display: inline-block;
  font-size: 16px;
  margin: 4px 2px;
  cursor: pointer;
}
.con-vs-card.dx-template-wrapper {
  margin-bottom: 0px;
}

#bluediv {
  width: 150px;
  background-color: lightblue;
  word-wrap: break-word !important;
}

th,
td {
  border: 0.5px solid black;
  width: 43%;
  padding: 5px;
}
</style>
