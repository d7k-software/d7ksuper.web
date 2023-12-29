<template>
  <div>
    <div class="vx-row">
      <div class="vx-col w-full lg:w-1/12">
        <div class="vx-row">
          <div class="vx-col w-full">
            <div class="vx-row">
              <div class="vx-col w-full sm:w-6/12" style="padding-left: 3px; padding-right: 3px">
                <vs-button
                  color="orange"
                  icon="icon-chevrons-left"
                  icon-pack="feather"
                  style="height:52px !important"
                  class="w-full"
                  @click="IlkEvrakaGit"
                ></vs-button>
              </div>
              <div class="vx-col w-full lg:w-6/12" style="padding-left: 3px; padding-right: 3px">
                <vs-button
                  color="orange"
                  icon="icon-chevrons-right"
                  icon-pack="feather"
                  style="height:52px !important"
                  class="w-full"
                  @click="SonEvrakaGit"
                ></vs-button>
              </div>
            </div>
            <div class="vx-row" style="margin-top: 5px !important">
              <div class="vx-col w-full lg:w-6/12" style="padding-left: 3px; padding-right: 3px">
                <vs-button
                  color="#ff7c00"
                  icon="icon-chevron-left"
                  icon-pack="feather"
                  style="height:52px !important"
                  class="w-full"
                  @click="BirOncekiEvrakaGit"
                ></vs-button>
              </div>
              <div class="vx-col w-full lg:w-6/12" style="padding-left: 3px; padding-right: 3px">
                <vs-button
                  color="#ff7c00"
                  icon="icon-chevron-right"
                  icon-pack="feather"
                  style="height:52px !important"
                  class="w-full"
                  @click="BirSonrakiEvrakaGit"
                ></vs-button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div class="vx-col w-full sm:w-3/12">
        <div class="vx-row">
          <div class="vx-col w-full lg:w-6/12">
            <label>Sipariş No</label>
            <vs-input disabled class="w-full" v-model="STOK40E.EVRAKNO" />
          </div>
          <div class="vx-col w-full lg:w-6/12">
            <label>Tarih</label>
            <vs-input disabled class="w-full" v-model="STOK40E.TARIHG" />
          </div>
        </div>
        <div class="vx-row">
          <div class="vx-col w-full">
            <label>Müşteri</label>
            <vs-input v-model="secilenMusteri.AD" disabled class="w-full" autocomplete="nope" />
          </div>
        </div>
      </div>
      <div class="vx-col w-full sm:w-8/12">
        <div class="vx-row w-full" style="margin-top: 5px">
          <div class="vx-col sm:w-6/12 w-full">
            <div class="w-full">
              <label>Not1</label>
              <vs-textarea
                v-model="STOK40E.SIPLEILGILINOTLAR_1"
                height="90px"
                class="w-full"
                disabled
              />
            </div>
          </div>
          <div class="vx-col sm:w-6/12 w-full">
            <div class="w-full">
              <label>Not2</label>
              <vs-textarea
                v-model="STOK40E.SIPLEILGILINOTLAR_2"
                class="w-full"
                disabled
                height="90px"
              />
            </div>
          </div>
        </div>
      </div>
    </div>

    <div class="vx-row w-full" style="width: 100%; margin: 0px; margin-top: 10px !important">
      <DxDataGrid
        id="gridContainer"
        :data-source="dataSource"
        :show-borders="true"
        :remote-operations="false"
        column-resizing-mode="widget"
        :column-min-width="50"
        :row-alternation-enabled="false"
        :allow-column-reordering="true"
        :allow-column-resizing="true"
        :selected-row-keys="selectedItemKeys"
        @selection-changed="selectionChanged"
        height="550"
      >
        <DxEditing
          :allow-updating="true"
          :allow-adding="false"
          :allow-deleting="false"
          mode="cell"
        />
        <DxPaging :enabled="false" />
        <DxColumn data-field="ID" caption="ID" :visible="false" />

        <DxColumnFixing :enabled="true" />
        <DxColumn
          caption=" A/K"
          :fixed="true"
          cell-template="settingTemplate"
          :width="80"
          id="statu"
          cssClass="ColumnsColor"
        />
        <template #settingTemplate="{ data }">
          <div class="vx-row w-full" style="padding: 0px; margin: 0px">
            <div class="w-full" style="padding: 0px; margin: 0px">
              <vs-select
                style="padding: 0px; margin: 0px"
                autocomplete
                class="w-full"
                v-model="data.data.ACIKKAPALI"
                @change="satirstatuSec(data.data)"
              >
                <vs-select-item :value="'A'" text="A" />
                <vs-select-item :value="'K'" text="K" />
              </vs-select>
            </div>
          </div>
        </template>

        <DxColumn
          :width="120"
          data-field="KOD"
          caption="Stok Kodu"
          :allow-editing="false"
          :visible="true"
        ></DxColumn>

        <DxColumn data-field="AD" caption="Stok Adı" :allow-editing="false" />
        <DxColumn
          cssClass="ColumnsColor"
          data-field="NOTE0"
          caption="Açıklama"
          :allow-editing="true"
        />
        <DxColumn
          cssClass="ColumnsColor"
          :width="120"
          data-field="SF_MIKTAR"
          caption="Miktar"
          alignment="right"
          format="#,##0.###"
          data-type="number"
        ></DxColumn>

        <DxColumn :width="60" data-field="SF_SF_UNIT" caption="Birim" :allow-editing="false" />
        <DxColumn
          cssClass="ColumnsColor"
          :width="90"
          data-field="OR_FIYAT"
          format="#,##0.0000"
          alignment="right"
          data-type="number"
          caption="Birim Fiyat"
        />
        <DxColumn
          :width="80"
          data-field="OR_TUTAR"
          format="#,##0.00"
          alignment="right"
          data-type="number"
          caption="Tutar"
          :allow-editing="false"
          :calculate-cell-value="orTutarHesapla"
        />

        <DxColumn :width="90" data-field="PRICEUNIT" :allow-editing="false" caption="Para Birimi"></DxColumn>

        <DxColumn
          :width="80"
          :fixed="true"
          caption="İşlemler"
          fixedPosition="right"
          cellTemplate="KartTemplate"
        ></DxColumn>
        <template #KartTemplate="{ data }">
          <div class="flex flex-wrap" v-if="data.data.KAPANAN === 0">
            <vs-button
              color="success"
              @click="yazdir(data)"
              style="
                padding: 0.2rem 2rem !important;
                padding-left: 0px !important;
                width: 40px;
              "
            >
              <vs-avatar style="height: 100%" icon-pack="feather" icon="icon-printer" />
            </vs-button>
          </div>
        </template>
        <DxSummary>
          <DxTotalItem
            column="OR_TUTAR"
            value-format="#,##0.00"
            summary-type="sum"
            display-format="{0}"
            alignment="right"
          />
          <DxTotalItem
            column="TL_TUTAR"
            value-format="#,##0.00"
            summary-type="sum"
            display-format="{0}"
            alignment="right"
          />
        </DxSummary>
      </DxDataGrid>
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

import etiketServisi from "../../etiketServisi.js";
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
      talepSource: new DataSource({
        store: new ArrayStore({
          data: null,
          key: "ID"
        })
      }),
      seciliTalepler: [],
      talepPopup: false,
      popupAdd: false,
      silPopup: false,
      STOK40E: {
        EVRAKNO: "",
        TARIH: "",
        TARIHG: "",
        CH_KODU: "",
        CH_KODU_AD: "",
        SIPLEILGILINOTLAR_1: "",
        SIPLEILGILINOTLAR_2: "",
        SIPIALAN: "",
        SIPIVEREN: "",
        PRICEUNIT: "",
        KUR: 0
      },
      STOK46T: [
        {
          EVRAKNO: "",
          TRNUM: "",
          SRNUM: "",
          KOD: "",
          AD: "",
          SF_MIKTAR: 0,
          SF_SF_UNIT: "",
          OR_FIYAT: 0,
          OR_TUTAR: 0,
          TL_TUTAR: 0,
          KUR: 0,
          PRICEUNIT: "",
          ACIKKAPALI: "",
          RTESTARIH: "",
          NOTE0: "",
          TALEPARTNO: ""
        }
      ],
      parabirimleri: null,
      kriterler1: {},
      oncekievrakno: "",
      musteriler: [],
      urunler: [],
      sipialanlar: [],
      selected: "",
      kriterler: {
        barkod: "",
        kodAdSource: {}
      },
      options: [],
      languages: lang,
      secilenMusteri: null,
      secilenUrun: null,
      secilenSipiAlan: null,
      selectedItemKeys: [],
      selectionChanged: data => {
        this.selectedItemKeys = data.selectedRowKeys;
      }
    };
  },

  methods: {
    async musteriCikis() {
      this.STOK40E.CH_KODU = this.secilenMusteri.KOD;
      this.STOK40E.CH_KODU_AD = this.secilenMusteri.AD;
      this.STOK40E.PRICEUNIT = this.secilenMusteri.PRICEUNIT;
      var tarih =
        this.STOK40E.TARIH == ""
          ? moment(new Date()).format("YYYY/MM/DD")
          : this.STOK40E.TARIH;

      this.kuruBul(tarih, this.STOK40E.PRICEUNIT);
    },
    async kuruBul(tarih, parabirimi) {
      //console.log(tarih, parabirimi);
      var kriterler1 = {
        metin1: tarih,
        metin2: parabirimi,
        queryKey: "BuGununKurunuGetir"
      };
      await this.$http
        .post("v1/Dynamic/GetQueryReplaceData", kriterler1)
        .then(response => {
          var degerT = JSON.parse(response.data.data.dataJson);
          this.STOK40E.KUR = degerT[0].KUR;
        });
    },
    async sipVerenCikis() {
      this.STOK40E.SIPIALAN = this.secilenSipiAlan.AD;
    },

    async satirstatuSec(data) {
      //console.log(data, "geldi");
    },
    onSelectionChanged({ selectedRowKeys, selectedRowsData }) {
      this.seciliTalepler = selectedRowsData;
    },
    parabirimDegis() {
      this.dataSource.store()._array.forEach(s => {
        s.PRICEUNIT = this.STOK40E.PRICEUNIT;
      });
    },
    kurCikis() {
      this.dataSource.store()._array.forEach(s => {
        s.KUR = this.STOK40E.KUR;
      });
    },

    orTutarHesapla(row) {
      return row.SF_MIKTAR * row.OR_FIYAT;
    },
    tlTutarHesapla(row) {
      return row.SF_MIKTAR * row.OR_FIYAT * row.KUR;
    },
    iskontoluTutarHesapla(row) {
      return row.SF_MIKTAR * row.OR_FIYAT - row.OR_TISKONTO_1;
    },
    bakiyeHesapla(row) {
      return row.SF_MIKTAR - row.SEVK_MIKTAR;
    },

    musterionSearch(search, loading) {
      if (search.length >= 4) {
        loading(true);
        this.musterisearch(loading, search, this);
      }
    },
    musterisearch(loading, search, vm) {
      this.kriterler1 = {
        metin1: search,
        queryKey: "CarikodAdSource"
      };
      this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then(res => {
          vm.musteriler = JSON.parse(res.data.data.dataJson);
          loading(false);
        });
    },
    urunonSearch(search, loading) {
      if (search.length >= 4) {
        loading(true);
        this.urunsearch(loading, search, this);
      }
    },
    urunsearch(loading, search, vm) {
      this.kriterler1 = {
        metin1: search,
        queryKey: "UrunkodAdSource"
      };
      this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then(res => {
          vm.urunler = JSON.parse(res.data.data.dataJson);
          loading(false);
        });
    },
    sipialanonSearch(search, loading) {
      if (search.length >= 4) {
        loading(true);
        this.sipialansearch(loading, search, this);
      }
    },
    sipialansearch(loading, search, vm) {
      this.kriterler1 = {
        metin1: search,
        queryKey: "Pers00AdSource"
      };
      this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then(res => {
          vm.sipialanlar = JSON.parse(res.data.data.dataJson);
          loading(false);
        });
    },
    async EkranTemizle() {
      this.STOK40E.EVRAKNO = "";
      this.secilenMusteri = {
        AD: "",
        KOD: "",
        PRICEUNIT: ""
      };
      this.STOK40E.SIPLEILGILINOTLAR_1 = "";
      this.STOK40E.SIPLEILGILINOTLAR_2 = "";
      this.secilenSipiAlan = {
        AD: "",
        KOD: ""
      };
      this.STOK40E.SIPIVEREN = "";
      this.STOK40E.TARIH = "";
      this.STOK40E.TARIHG = "";
      this.STOK40E.KUR = 0;
      this.STOK40E.PRICEUNIT = null;
      this.STOK40E.CH_KODU = "";
      this.STOK40E.CH_KODU_AD = "";
      this.STOK40E.SIPIALAN = "";

      this.dataSource = new DataSource({
        store: new ArrayStore({
          data: null,
          key: "ID"
        })
      });
    },

    async IlkEvrakaGit() {
      this.EvrakYukle("", "ilkevrak");
    },
    async SonEvrakaGit() {
      this.EvrakYukle("", "sonevrak");
    },
    async BirOncekiEvrakaGit() {
      var evrakno = this.STOK40E.EVRAKNO;
      if (this.STOK40E.EVRAKNO == "") {
        evrakno = this.oncekievrakno;
      }
      this.EvrakYukle(evrakno, "bironceki");
    },
    async BirSonrakiEvrakaGit() {
      var evrakno = this.STOK40E.EVRAKNO;
      if (this.STOK40E.EVRAKNO == "") {
        evrakno = this.oncekievrakno;
      }
      this.EvrakYukle(evrakno, "birsonraki");
    },
    async EvrakYukle(evrakno, islem) {
      this.EkranTemizle();
      this.dataSource = new DataSource({
        store: new ArrayStore({
          data: null,
          key: "ID"
        })
      });

      if (islem == "sonevrak") {
        this.kriterler1 = {
          metin1: "STOK40E",
          queryKey: "SonEvrakNoGetir"
        };
        var response = await this.$http.post(
          "v1/Dynamic/GetQueryReplaceData",
          this.kriterler1
        );
        var deger = JSON.parse(response.data.data.dataJson);
        if (deger.length > 0) {
          this.STOK40E.EVRAKNO = (
            "          " + deger[0].EVRAKNO.trim()
          ).substr(-10);
        }
      } else if (islem == "ilkevrak") {
        this.kriterler1 = {
          metin1: "STOK40E",
          queryKey: "IlkEvrakNoGetir"
        };
        var response = await this.$http.post(
          "v1/Dynamic/GetQueryReplaceData",
          this.kriterler1
        );
        var deger = JSON.parse(response.data.data.dataJson);
        if (deger.length > 0) {
          this.STOK40E.EVRAKNO = (
            "          " + deger[0].EVRAKNO.trim()
          ).substr(-10);
        }
      } else if (islem == "bironceki") {
        this.kriterler1 = {
          metin1: "STOK40E WHERE",
          metin2: evrakno,
          queryKey: "BirOncekiEvrakNoGetir"
        };
        var response = await this.$http.post(
          "v1/Dynamic/GetQueryReplaceData",
          this.kriterler1
        );
        var deger = JSON.parse(response.data.data.dataJson);
        if (deger.length > 0) {
          this.STOK40E.EVRAKNO = (
            "          " + deger[0].EVRAKNO.trim()
          ).substr(-10);
        }
      } else if (islem == "birsonraki") {
        this.kriterler1 = {
          metin1: "STOK40E WHERE",
          metin2: evrakno,
          queryKey: "BirSonrakiEvrakNoGetir"
        };
        var response = await this.$http.post(
          "v1/Dynamic/GetQueryReplaceData",
          this.kriterler1
        );
        var deger = JSON.parse(response.data.data.dataJson);
        if (deger.length > 0) {
          this.STOK40E.EVRAKNO = (
            "          " + deger[0].EVRAKNO.trim()
          ).substr(-10);
        }
      } else if (islem == "") {
        this.STOK40E.EVRAKNO = ("          " + evrakno).substr(-10);
      }

      if (evrakno != "" && this.STOK40E.EVRAKNO == "") {
        this.STOK40E.EVRAKNO = evrakno;
      }

      if (this.STOK40E.EVRAKNO != "") {
        this.kriterler1 = {
          metin1: this.STOK40E.EVRAKNO,
          queryKey: "Stok40ESiparisEvrakGetir"
        };

        await this.$http
          .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
          .then(async response => {
            this.$vs.loading.close();
            if (response.status == 200) {
              var evrak = JSON.parse(response.data.data.dataJson);

              this.secilenMusteri = {
                AD: evrak[0].MUSTERIKODU_AD,
                KOD: evrak[0].MUSTERIKODU
              };
              this.secilenSipiAlan = {
                AD: evrak[0].SIPIALAN,
                KOD: evrak[0].SIPIALAN
              };
              this.STOK40E.SIPIVEREN = evrak[0].SIPIVEREN;
              this.STOK40E.SIPIALAN = evrak[0].SIPIALAN;
              // console.log(evrak[0]);
              this.STOK40E.TARIH = evrak[0].TARIH;
              this.STOK40E.TARIHG = moment(evrak[0].TARIH).format("DD/MM/YYYY");
              this.STOK40E.PRICEUNIT = evrak[0].PRICEUNIT;
              this.STOK40E.KUR = evrak[0].KUR;
              this.STOK40E.SIPLEILGILINOTLAR_1 = evrak[0].SIPLEILGILINOTLAR_1;
              this.STOK40E.SIPLEILGILINOTLAR_2 = evrak[0].SIPLEILGILINOTLAR_2;
              this.STOK40E.CH_KODU = evrak[0].CH_KODU;
              this.STOK40E.CH_KODU_AD = evrak[0].CH_KODU_AD;

              //  console.log(evrak);
              var kriterler1 = {
                metin1: this.STOK40E.EVRAKNO,
                queryKey: "Stok40tSiparisSatirlariGetir"
              };
              await this.$http
                .post("v1/Dynamic/GetQueryReplaceData", kriterler1)
                .then(resX => {
                  var degerT = JSON.parse(resX.data.data.dataJson);

                  degerT.forEach(or => {
                    this.dataSource
                      .store()
                      .insert(or)
                      .then(() => this.dataSource.reload());
                  });
                })
                .catch(er => {
                  this.$vs.loading.close();
                  this.$vs.notify({
                    title: "Hata",
                    text: er.response.data.Message,
                    color: "red",
                    position: "top-center"
                  });
                });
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
      yaziciServisi.evrakSec(this.STOK40E.EVRAKNO, this.comp.key, this.$http);
      etiketServisi.evrakSec(
        "",
        "GetStok25E",
        "GetStok25T",
        "",
        "GetStok25T",
        "pasif",
        ""
      );
    },
    async satirEkle() {
      this.popupAdd = true;
    },

    formatDate(newDate) {
      return moment(newDate).format("YYYY/MM/DD");
    }
  },
  created() {
    var self = this;
    emitter.on("EvragiYukleSTOK46", function(evrakno) {
      self.EvrakYukle(evrakno, "");
    });
  }
};
</script>
<style lang="scss">
@import "@/assets/scss/vuexy/pages/profile.scss";
</style>
<style>
[dir="ltr"] .dx-datagrid .dx-column-lines > td:first-child {
  padding: 0px;
  text-align: center;
}
.ColumnsColor {
  background-color: #f8f8ff;
}
</style> 