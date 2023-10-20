<template>
  <div class>
    <div class="vx-row" style="margin: 0">
      <div class="vx-col w-full sm:w-1/12">
        <div class="vx-row">
          <div class="vx-col w-full sm:w-6/12">
            <div class="vx-row">
              <div
                class="vx-col w-full sm:w-6/12"
                style="padding-left: 3px; padding-right: 3px"
              >
                <vs-button
                  color="orange"
                  icon="icon-chevrons-left"
                  icon-pack="feather"
                  class="w-full"
                  @click="ilkEvrakaGit"
                ></vs-button>
              </div>
              <div
                class="vx-col w-full lg:w-6/12"
                style="padding-left: 3px; padding-right: 3px"
              >
                <vs-button
                  color="orange"
                  icon="icon-chevrons-right"
                  icon-pack="feather"
                  class="w-full"
                  @click="sonEvrakaGit"
                ></vs-button>
              </div>
            </div>
            <div class="vx-row" style="margin-top: 5px !important">
              <div
                class="vx-col w-full lg:w-6/12"
                style="padding-left: 3px; padding-right: 3px"
              >
                <vs-button
                  color="#ff7c00"
                  icon="icon-chevron-left"
                  icon-pack="feather"
                  class="w-full"
                  @click="birOncekiEvrakaGit"
                ></vs-button>
              </div>
              <div
                class="vx-col w-full lg:w-6/12"
                style="padding-left: 3px; padding-right: 3px"
              >
                <vs-button
                  color="#ff7c00"
                  icon="icon-chevron-right"
                  icon-pack="feather"
                  class="w-full"
                  @click="birSonrakiEvrakaGit"
                ></vs-button>
              </div>
            </div>
          </div>

          <div
            class="vx-col w-full sm:w-6/12"
            style="padding-left: 3px; padding-right: 3px"
          >
            <vs-button
              color="success"
              class="w-full"
              size="small"
              style="height: 83px; padding: 0"
              @click="yeniSiparis"
            >
              <feather-icon icon="PlusCircleIcon"></feather-icon>
              <br />Yeni Sipariş
            </vs-button>
          </div>
        </div>
      </div>

      <div class="vx-col w-full sm:w-2/12">
        <div class="vx-row" style>
          <div
            class="vx-col w-full lg:w-3/12"
            style="padding-left: 3px; padding-right: 3px"
          >
            <vs-button
              color="warning"
              class="w-full"
              size="small"
              style="height: 83px; padding: 0"
              @click="satirEkle(''), (popupAdd = true)"
            >
              <feather-icon icon="PlusCircleIcon"></feather-icon>
              <br />Hammadde Ekle
            </vs-button>
          </div>

          <div
            class="vx-col w-full lg:w-3/12"
            style="padding-left: 3px; padding-right: 3px"
          >
            <vs-button
              color="warning"
              class="w-full"
              size="small"
              style="height: 83px; padding: 0"
              @click="satirEkle(''), (popupAdd = true)"
            >
              <feather-icon icon="PlusCircleIcon"></feather-icon>
              <br />Tezgah Ekle
            </vs-button>
          </div>
          <div
            class="vx-col w-full lg:w-3/12"
            style="padding-left: 3px; padding-right: 3px"
          >
            <vs-button
              color="success"
              class="w-full"
              size="small"
              style="height: 83px; padding: 0"
              @click="kaydet()"
            >
              <feather-icon icon="SaveIcon"></feather-icon>
              <br />Kaydet
            </vs-button>
          </div>

          <div
            class="vx-col w-full lg:w-3/12"
            style="padding-left: 3px; padding-right: 3px"
          >
            <vs-button
              color="danger"
              class="w-full"
              size="small"
              style="height: 83px !important; padding: 0"
              @click="
                () => {
                  silPopup = true;
                }
              "
            >
              <feather-icon icon="Trash2Icon"></feather-icon>
              <br />Sil
            </vs-button>
          </div>
        </div>
      </div>

      <div class="vx-col w-full sm:w-9/12">
        <div class="vx-row" style="margin: 0 !important">
          <div class="vx-col w-full lg:w-2/12">
            <vs-input
              disabled
              label="Ürün No"
              class="w-full"
              v-model="BOMU01E.EVRAKNO"
            />
          </div>

          <div class="vx-col w-full lg:w-5/12">
            <label style="color: red">Ürün Seçiniz</label>
            <v-select
              label="AD"
              :filterable="false"
              :options="urunler"
              v-model="secilenUrun"
              :getOptionLabel="(urunler) => urunler.AD"
              @search="urunonSearch"
            >
              <template slot="no-options">Ürün ara..</template>
              <template slot="option" slot-scope="option">
                <div class="d-center">{{ option["AD"] }}</div>
              </template>
              <template slot="selected-option" slot-scope="option">
                <div class="selected d-center">{{ option["AD"] }}</div>
              </template>
            </v-select>
          </div>
          <div class="vx-col w-full lg:w-5/12">
            <div class="w-full">
              <vs-input
                v-model="BOMU01E.ACIKLAMA"
                label="Açıklama"
                class="w-full"
                autocomplete="nope"
              />
            </div>
          </div>
        </div>
      </div>
    </div>

    <div
      class="vx-row w-full"
      style="width: 100%; margin: 0px; margin-top: 15px !important"
    >
      <div class="vx-col w-full">
        <DxDataGrid
          :data-source="dataSource"
          :show-row-lines="true"
          :show-borders="true"
          :column-auto-width="true"
        >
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
          <DxGrouping :auto-expand-all="false" />

          <DxColumn data-field="ID" caption="ID" :visible="false" />
          <DxColumn
            data-field="BOMREC_INPUTTYPE"
            caption="Hammadde/Operasyon"
            alignment="left"
            :allow-editing="false"
          />
          <DxColumn
            data-field="SBOMREC_KAYNAKCODE"
            caption="Hammadde/Tezgah Kodu"
            alignment="left"
          />

          <DxColumn
            data-field="AD"
            caption="Kaynak Adı"
            :allow-editing="false"
          />

          <DxColumn
            width="160px"
            data-field="BOMREC_OPERASYON"
            caption="Operasyon Kodu"
            alignment="left"
            :allow-editing="false"
          />
          <DxColumn
            data-field="IMLAD"
            caption="Operasyon Adı"
            alignment="left"
            :allow-editing="false"
          />
          <DxColumn
            data-field="BOMREC_KAYNAK0"
            caption="Hammadde Miktarı/Zaman"
            alignment="left"
            :allow-editing="false"
          />
          <DxColumn
            data-field="IUNIT"
            caption="Birim"
            alignment="right"
            data-type="number"
            :allow-editing="false"
          />
        </DxDataGrid>
      </div>
    </div>
  </div>
</template>
<script>
/* değişecek */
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
  DxAsyncRule,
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
    moment,
  },
  data() {
    return {
      pageSizes: [50, 100, 200, 500],

      dataSource: new DataSource({
        store: new ArrayStore({
          data: null,
          key: "ID",
        }),
      }),

      urunler: [],
      secilenUrun: {
        KOD: "",
        AD: "",
      },
      /*  */
      BOMU01E: {
        EVRAKNO: "",
        AKTIF_PASIF: "",
        MAMULCODE: "",
        AD: "",
        MAMULMIKTAR: "",
        IUNIT: "",
        ACIKLAMA: "",
      },

      BOMU01T: {
        EVRAKNO: "",
        BOMREC_INPUTTYPE: "",
        SBOMREC_KAYNAKCODE: "",
        AD: "",
        BOMREC_KAYNAK0: "",
        IUNIT: "",
        BOMREC_OPERASYON: "",
        IMLAD: "",
      },
      oncekievrakno: "",
    };
  },

  methods: {
    async ilkEvrakaGit() {
      this.evrakYukle("", "ilkevrak");
    },
    async sonEvrakaGit() {
      this.evrakYukle("", "sonevrak");
    },
    async birOncekiEvrakaGit() {
      var evrakno = this.BOMU01E.EVRAKNO;
      if (this.BOMU01E.EVRAKNO == "") {
        evrakno = this.oncekievrakno;
      }
      this.evrakYukle(evrakno, "bironceki");
    },
    async birSonrakiEvrakaGit() {
      var evrakno = this.BOMU01E.EVRAKNO;
      if (this.BOMU01E.EVRAKNO == "") {
        evrakno = this.oncekievrakno;
      }
      this.evrakYukle(evrakno, "birsonraki");
    },
    async evrakYukle(evrakno, islem) {
      this.dataSource = new DataSource({
        store: new ArrayStore({
          data: null,
          key: "ID",
        }),
      });

      if (islem == "sonevrak") {
        this.kriterler1 = {
          metin1: "BOMU01E",
          queryKey: "SonEvrakNoGetir" /* son evrak için */,
        };
        var response = await this.$http.post(
          "v1/Dynamic/GetQueryReplaceData",
          this.kriterler1
        );
        var deger = JSON.parse(response.data.data.dataJson);
        if (deger.length > 0) {
          this.BOMU01E.EVRAKNO = (
            "          " + deger[0].EVRAKNO.trim()
          ).substr(-10);
        }
      } else if (islem == "ilkevrak") {
        this.kriterler1 = {
          metin1: "BOMU01E",
          queryKey: "IlkEvrakNoGetir",
        };
        var response = await this.$http.post(
          "v1/Dynamic/GetQueryReplaceData",
          this.kriterler1
        );
        console.log(response);
        var deger = JSON.parse(response.data.data.dataJson);
        if (deger.length > 0) {
          this.BOMU01E.EVRAKNO = (
            "          " + deger[0].EVRAKNO.trim()
          ).substr(-10);
        }
      } else if (islem == "bironceki") {
        this.kriterler1 = {
          metin1: "BOMU01E WHERE",
          metin2: evrakno,
          queryKey: "BirOncekiEvrakNoGetir",
        };
        var response = await this.$http.post(
          "v1/Dynamic/GetQueryReplaceData",
          this.kriterler1
        );
        var deger = JSON.parse(response.data.data.dataJson);
        if (deger.length > 0) {
          this.BOMU01E.EVRAKNO = (
            "          " + deger[0].EVRAKNO.trim()
          ).substr(-10);
        }
      } else if (islem == "birsonraki") {
        this.kriterler1 = {
          metin1: "BOMU01E WHERE",
          metin2: evrakno,
          queryKey: "BirSonrakiEvrakNoGetir",
        };
        var response = await this.$http.post(
          "v1/Dynamic/GetQueryReplaceData",
          this.kriterler1
        );
        var deger = JSON.parse(response.data.data.dataJson);
        if (deger.length > 0) {
          this.BOMU01E.EVRAKNO = (
            "          " + deger[0].EVRAKNO.trim()
          ).substr(-10);
        }
      } else if (islem == "") {
        this.BOMU01E.EVRAKNO = ("          " + evrakno).substr(-10);
      }

      if (evrakno != "" && this.BOMU01E.EVRAKNO == "") {
        this.BOMU01E.EVRAKNO = evrakno;
      }

      if (this.BOMU01E.EVRAKNO != "") {
        this.kriterler1 = {
          metin1: this.BOMU01E.EVRAKNO,
          queryKey: "Bomu01EEvrakGetir" /* 2 e  sorgu */,
        };

        await this.$http
          .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
          .then(async (response) => {
            this.$vs.loading.close();
            if (response.status == 200) {
              var evrak = JSON.parse(response.data.data.dataJson);
              /*
              this.secilenUrun = {
                AD: evrak[0].MUSTERIKODU_AD, 
                KOD: evrak[0].MUSTERIKODU
              };

*/
              // console.log(evrak[0]);

              this.BOMU01E.ACIKLAMA = evrak[0].ACIKLAMA;

              //  console.log(evrak);

              var kriterler1 = {
                metin1: this.BOMU01E.EVRAKNO,
                queryKey: "Bomu01TSatirlariGetir" /* 1 t sorgu  */,
              };
              await this.$http
                .post("v1/Dynamic/GetQueryReplaceData", kriterler1)
                .then((resX) => {
                  var degerT = JSON.parse(resX.data.data.dataJson);

                  degerT.forEach((or) => {
                    this.dataSource
                      .store()
                      .insert(or)
                      .then(() => this.dataSource.reload());
                  });
                })
                .catch((er) => {
                  this.$vs.loading.close();
                  this.$vs.notify({
                    title: "Hata",
                    text: er.response.data.Message,
                    color: "red",
                    position: "top-center",
                  });
                });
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
          });
      }
      yaziciServisi.evrakSec(this.BOMU01E.EVRAKNO, this.comp.key, this.$http);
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
        queryKey: "UrunkodAdSource",
      };
      this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then((res) => {
          vm.urunler = JSON.parse(res.data.data.dataJson);
          loading(false);
        });
    },
  },
  created() {},
};
</script>
