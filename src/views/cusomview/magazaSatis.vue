<template>
  <div class="vx-row">
    <div class="vx-col w-full lg:w-2/3">
      <vx-card class="mt-base">
        <div class="vx-row w-full">
          <div class="vx-col w-full">
            <div class="vx-row w-full">
              <div class="vx-col sm:w-2/5 w-full">
                <div class="w-full">
                  <span>Barkod</span>
                </div>
                <vs-input
                  v-model="kriterler.barkod"
                  label=""
                  icon-no-border
                  ref="barkodGirisi"
                  class="w-full"
                  icon="icon-align-justify"
                  icon-pack="feather"
                  autocomplete="nope"
                  @change="barkodCikis"
                />
                <div
                  class="
                    con-text-validation
                    span-text-validation-danger
                    vs-input--text-validation-span
                  "
                >
                  <span class="span-text-validation"> . </span>
                </div>
              </div>
              <div class="vx-col sm:w-3/5 w-full">
                <div class="w-full">
                  <span>Stok Kodu / Stok Adı ile Arama </span>
                </div>
                <div class="w-full">
                  <v-select
                    label="AD"
                    @input="kodAdSourceCikis"
                    :filterable="false"
                    :options="options"
                    @search="onSearch"
                    v-model="kriterler.kodAdSource"
                    style="width: auto; height: 30px"
                  >
                    <template slot="no-options"> Ürün ara.. </template>
                    <template slot="option" slot-scope="option">
                      <div class="d-center">
                        {{ option["AD"] }}
                      </div>
                    </template>
                    <template slot="selected-option" slot-scope="option">
                      <div class="selected d-center">
                        {{ option["AD"] }}
                      </div>
                    </template>
                  </v-select>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div class="vx-row w-full" style="margin: 0">
          <div class="vx-row w-full" style="width: 100%; margin: 0px">
            <DxDataGrid
              id="gridContainer"
              :data-source="dataSource"
              :show-borders="true"
              :selected-row-keys="selectedItemKeys"
              @selection-changed="selectionChanged"
              @saved="logEvent('Saved')"
            >
              <DxEditing
                :allow-updating="true"
                :allow-adding="false"
                :allow-deleting="true"
                :select-text-on-edit-start="selectTextOnEditStart"
                :start-edit-action="startEditAction"
                mode="batch"
              />
              <DxPaging :enabled="false" />
              <DxColumn
                :width="125"
                data-field="ID"
                caption="ID"
                :visible="false"
              />
              <DxColumn
                :width="225"
                data-field="KOD"
                caption="Stok Kodu"
                :allow-editing="false"
              />
              <DxColumn
                :width="auto"
                data-field="AD"
                caption="Stok Adı"
                :allow-editing="false"
              />
              <DxColumn
                :width="90"
                data-field="MIKTAR"
                caption="Miktar"
                alignment="right"
                format="#,##0.###"
                dataType="number"
              >
              </DxColumn>
              <DxColumn
                :width="90"
                data-field="B_OR_FIYAT_1"
                format="#,##0.00"
                alignment="right"
                dataType="number"
                caption="Birim Fiyat"
              />
              <DxColumn
                :width="90"
                data-field="TUTAR"
                format="#,##0.00"
                alignment="right"
                dataType="number"
                caption="Tutar"
                :allow-editing="false"
                :calculate-cell-value="calcRowPrice"
              />
            </DxDataGrid>
          </div>
        </div>
      </vx-card>
    </div>
    <div class="vx-col w-full lg:w-1/3">
      <vx-card class="mt-base">
        <p class="font-semibold mb-3">Toplamlar</p>
        <div class="flex justify-between mb-2">
          <span class="font-medium text-grey">Tutar</span>
          <span class="font-medium text-black">{{ prices.price }}</span>
        </div>
        <div class="flex justify-between mb-2">
          <span class="font-medium text-grey">İskonto</span>
          <span class="font-medium text-success">{{ prices.discount }}</span>
        </div>
        <div class="flex justify-between mb-2">
          <span class="font-medium text-grey">KDV</span>
          <span class="font-medium text-black">{{ prices.tax }}</span>
        </div>

        <vs-divider />

        <div class="flex justify-between font-semibold mb-3">
          <span>Toplam Tutar</span>
          <span>{{ prices.totalPrice }}</span>
        </div>

        <vs-button class="w-full mb-3" @click="$refs.checkoutWizard.nextTab()"
          >Siparişi Kaydet</vs-button
        >

        <vs-button class="w-full" @click="$refs.checkoutWizard.nextTab()"
          >Erp'ye Aktar</vs-button
        >
      </vx-card>
    </div>
  </div>
  <!-- <div id="profile-page" style="z-index: 8 !important">
    <div class="vx-row sm:w-3/5 w-full">
      <div class="vx-col options sm:w-4/6 w-full">
        <div class="vx-row sm:w-5/5 w-full">
          <div class="vx-col sm:w-2/5 w-full">
            <div class="w-full">
              <span>Barkod</span>
            </div>
            <vs-input
              v-model="kriterler.barkod"
              label=""
              icon-no-border
              ref="barkodGirisi"
              class="w-full"
              icon="icon-align-justify"
              icon-pack="feather"
              autocomplete="nope"
              @change="barkodCikis"
            />
            <div
              class="
                con-text-validation
                span-text-validation-danger
                vs-input--text-validation-span
              "
            >
              <span class="span-text-validation"> . </span>
            </div>
          </div>
          <div class="vx-col sm:w-3/5 w-full">
            <div class="w-full">
              <span>Stok Kodu / Stok Adı ile Arama </span>
            </div>
            <div class="w-full">
              <v-select
                label="AD"
                @input="kodAdSourceCikis"
                :filterable="false"
                :options="options"
                @search="onSearch"
                v-model="kriterler.kodAdSource"
                style="width: auto; height: 30px"
              >
                <template slot="no-options"> Ürün ara.. </template>
                <template slot="option" slot-scope="option">
                  <div class="d-center">
                    {{ option["AD"] }}
                  </div>
                </template>
                <template slot="selected-option" slot-scope="option">
                  <div class="selected d-center">
                    {{ option["AD"] }}
                  </div>
                </template>
              </v-select>
            </div>
          </div>
       
        </div>
      </div>
      <div class="vx-col sm:w-2/5 w-full"></div>
    </div>

    <div class="vx-row sm:w-5/5 w-full" style="margin: 0">
      <div class="vx-row options w-full" style="width: 100%; margin-top: 10px">
        <DxDataGrid
          id="gridContainer"
          :data-source="dataSource"
          :show-borders="true"
          :selected-row-keys="selectedItemKeys"
          @selection-changed="selectionChanged"
        >
          

          <DxEditing
            :allow-updating="true"
            :allow-adding="false"
            :allow-deleting="true"
            :select-text-on-edit-start="selectTextOnEditStart"
            :start-edit-action="startEditAction"
            mode="batch"
          />
          <DxPaging :enabled="false" />
          <DxColumn
            :width="125"
            data-field="ID"
            caption="ID"
            :visible="false"
          />
          <DxColumn
            :width="225"
            data-field="KOD"
            caption="Stok Kodu"
            :allow-editing="false"
          />
          <DxColumn
            :width="auto"
            data-field="AD"
            caption="Stok Adı"
            :allow-editing="false"
          />
          <DxColumn
            :width="90"
            data-field="MIKTAR"
            caption="Miktar"
            alignment="right"
            format="#,##0.###"
            dataType="number"
          >
          </DxColumn>
          <DxColumn
            :width="90"
            data-field="B_OR_FIYAT_1"
            format="#,##0.00"
            alignment="right"
            dataType="number"
            caption="Birim Fiyat"
          />
          <DxColumn
            :width="90"
            data-field="TUTAR"
            format="#,##0.00"
            alignment="right"
            dataType="number"
            caption="Tutar"
            :allow-editing="false"
            :calculate-cell-value="calcRowPrice"
          />

         
        </DxDataGrid>
      </div>
    </div>
  </div> -->
</template>

<script>
//import vSelect from "vue-select";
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
import { DxPopup } from "devextreme-vue/popup";
import { DxScrollView } from "devextreme-vue/scroll-view";
import { exportDataGrid } from "devextreme/excel_exporter";
import ExcelJS from "exceljs";
import saveAs from "file-saver";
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
import axios from "axios";

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export default {
  props: ["url", "comp"],
  components: {
    DxCheckBox,
    DxPopup,
    DxScrollView,
    vSelect,
    Field,
    Item,
    DxSelectBox,
    DxTextArea,
    DxTextBox,
    DxButton,
    DxDataGrid,
    DxDateBox,
    DateBox,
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
  },
  data() {
    return {
      url: "",
      dataSource: new DataSource({
        store: new ArrayStore({
          data: null,
          key: "ID",
        }),
      }),
      prices: {
        price: 0,
        discount: 0,
        tax: 0,
        totalPrice: 0,
      },
      sections: null,
      selectTextOnEditStart: true,
      startEditAction: "click",
      selected: "",
      taskEndPopup: false,
      selectedEndTask: [],
      pageSizes: 500,
      pageSizesDetay: 500,
      openPopup: false,
      isShowType: false,
      isNavOpen: false,
      newsData: [],
      details: [],
      wasSidebarOpen: null,
      pageSizes: [20, 50, 100, 200, 500],
      kriterler: {
        barkod: "",
        kodAdSource: {},
      },
      options: [],
      popupActivo: false,
      kriterler1: {},
      popupAdd: false,
      languages: lang,
      selectedItemKeys: [],
      selectionChanged: (data) => {
        this.selectedItemKeys = data.selectedRowKeys;
      },
      deleteRecords: () => {
        this.selectedItemKeys.forEach((key) => {
          this.dataSource.store().remove(key);
        });
        this.selectedItemKeys = [];
        this.dataSource.reload();
      },
    };
  },

  methods: {
    formatDate(newDate) {
      return moment(newDate).format("YYYY-MM-DD");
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
        queryKey: "MagazakodAdSource",
      };
      this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then((res) => {
          vm.options = JSON.parse(res.data.data.dataJson);
          loading(false);
        });
    },
    async ListeleClick() {
      this.$vs.loading();

      this.kriterler1 = {
        metin1: this.kriterler.barkod,
        queryKey: "MagazaBarkodCikis",
      };
      var response = await this.$http.post(
        "v1/Dynamic/GetQueryReplaceData",
        this.kriterler1
      );

      this.dataSource = new DataSource({
        store: new ArrayStore({
          data: JSON.parse(response.data.data.dataJson),
        }),
      });

      this.$vs.loading.close();
    },

    async barkodCikis() {
      this.$vs.loading();
      if (this.kriterler.barkod != null && this.kriterler.barkod != "") {
        this.kriterler1 = {
          metin1: this.kriterler.barkod,
          queryKey: "MagazaBarkodCikis",
        };

        var response = await this.$http.post(
          "v1/Dynamic/GetQueryReplaceData",
          this.kriterler1
        );

        if (response != null) {
          var dtS = JSON.parse(response.data.data.dataJson);
          if (dtS.length > 0) {
            this.dataSource
              .store()
              .insert(dtS[0])
              .then(() => this.dataSource.reload());
          } else {
            notify("Ürün bulunamadı.", "error", 1500);
          }
        } else {
          notify("Bir hata oluştu.", "error", 1500);
        }
        this.kriterler.barkod = "";
      }
      this.$vs.loading.close();
      this.$refs.email.focus();
    },

    async kodAdSourceCikis() {
      this.dataSource
        .store()
        .insert(this.kriterler.kodAdSource)
        .then(() => this.dataSource.reload());

      this.kriterler.kodAdSource = {};
      this.options = [];
    },
    calcRowPrice(row) {
      var calcResult = row.MIKTAR * row.B_OR_FIYAT_1;
      return calcResult;
    },
  },

  created() {},
};

var listemedenmigeliyor = "";

function dateConvert(deger) {
  deger = String(deger);
  var ayc = "";

  if (deger.substr(4, 3) == "Jan") {
    ayc = "01";
  }
  if (deger.substr(4, 3) == "Feb") {
    ayc = "02";
  }
  if (deger.substr(4, 3) == "Mar") {
    ayc = "03";
  }
  if (deger.substr(4, 3) == "Apr") {
    ayc = "04";
  }
  if (deger.substr(4, 3) == "May") {
    ayc = "05";
  }
  if (deger.substr(4, 3) == "Jun") {
    ayc = "06";
  }
  if (deger.substr(4, 3) == "Jul") {
    ayc = "07";
  }
  if (deger.substr(4, 3) == "Aug") {
    ayc = "08";
  }
  if (deger.substr(4, 3) == "Sep") {
    ayc = "09";
  }
  if (deger.substr(4, 3) == "Oct") {
    ayc = "10";
  }
  if (deger.substr(4, 3) == "Nov") {
    ayc = "11";
  }
  if (deger.substr(4, 3) == "Dec") {
    ayc = "12";
  }
  var ay = ayc;
  var gun = deger.substr(8, 2);
  var yil = deger.substr(11, 4);
  return yil + "-" + ay + "-" + gun;
}
</script>
<style lang="scss">
@import "@/assets/scss/vuexy/pages/profile.scss";
</style>

<style scoped>
.options {
  padding: 20px;
  margin-top: 20px;
  background-color: rgba(191, 191, 191, 0.15);
}

.caption {
  font-size: 18px;
  font-weight: 500;
}

.option {
  width: 33%;
  display: inline-block;
  margin-top: 10px;
}

/* .dropbtn {
  background-color: #04aa6d;
  color: white;
  padding: 16px;
  font-size: 16px;
  border: none;
} */

/* The container <div> - needed to position the dropdown content */
.dropdown {
  position: relative;
  display: inline-block;
}

/* Dropdown Content (Hidden by Default) */
.dropdown-content {
  display: none;
  position: absolute;
  z-index: 1;
}

/* Links inside the dropdown */
.dropdown-content a {
  text-decoration: none;
  display: block;
}

/* Change color of dropdown links on hover */

/* Show the dropdown menu on hover */
.dropdown:hover .dropdown-content {
  display: block;
}
</style>

<style>
#data-grid-demo {
  min-height: 700px;
}

#gridDeleteSelected {
  position: absolute;
  z-index: 1;
  right: 0;
  margin: 1px;
  top: 0;
}

#gridDeleteSelected .dx-button-text {
  line-height: 0;
}
</style>




