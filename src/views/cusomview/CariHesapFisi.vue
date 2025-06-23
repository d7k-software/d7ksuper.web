<template>
  <div class="vx-row">
    <div class="vx-col w-full">
      <div class="vx-row">
        <div class="vx-col w-full sm:w-1/12 pl-4">
          <div class="vx-row">
            <div class="vx-col w-full lg:w-6/12 pr-2">
              <vs-button
                color="orange"
                icon="icon-chevrons-left"
                icon-pack="feather"
                class="w-full"
                @click="IlkEvrakaGit"
              ></vs-button>
            </div>
            <div class="vx-col w-full lg:w-6/12 pl-2">
              <vs-button
                color="orange"
                icon="icon-chevrons-right"
                icon-pack="feather"
                class="w-full"
                @click="SonEvrakaGit"
              ></vs-button>
            </div>
          </div>
          <div class="vx-row mt-2">
            <div class="vx-col w-full lg:w-6/12 pr-2">
              <vs-button
                color="#ff7c00"
                icon="icon-chevron-left"
                icon-pack="feather"
                class="w-full"
                @click="BirOncekiEvrakaGit"
              ></vs-button>
            </div>
            <div class="vx-col w-full lg:w-6/12 pl-2">
              <vs-button
                color="#ff7c00"
                icon="icon-chevron-right"
                icon-pack="feather"
                class="w-full"
                @click="BirSonrakiEvrakaGit"
              >
              </vs-button>
            </div>
          </div>
        </div>
        <div class="vx-col w-full sm:w-3/12 pl-4">
          <div class="vx-row">
            <div class="vx-col w-full lg:w-2/12 pr-2 pl-1">
              <vs-button
                color="success"
                class="w-full"
                style="height: 83px; padding: 0"
                @click="yeniSiparis"
              >
                <feather-icon icon="PlusCircleIcon"></feather-icon>
                <br />Yeni
              </vs-button>
            </div>
            <div class="vx-col w-full lg:w-2/12 pr-2 pl-1">
              <vs-button
                color="orange"
                class="w-full"
                style="height: 83px; padding: 0"
                @click="satirEkle('')"
              >
                <feather-icon icon="PlusCircleIcon"></feather-icon>
                <br />Satır Ekle
              </vs-button>
            </div>
            <div class="vx-col w-full lg:w-2/12 pr-2 pl-1">
              <vs-button
                color="dark"
                class="w-full"
                style="height: 83px; padding: 0"
                @click="listeGet('')"
              >
                <feather-icon icon="ListIcon"></feather-icon>
                <br />Evraklar
              </vs-button>
            </div>
            <div class="vx-col w-full lg:w-2/12 pr-2 pl-1">
              <vs-button
                color="success"
                class="w-full"
                style="height: 83px; padding: 0"
                @click="kaydet"
              >
                <feather-icon icon="SaveIcon"></feather-icon>
                <br />Kaydet
              </vs-button>
            </div>
            <div class="vx-col w-full lg:w-2/12 pr-2 pl-1">
              <vs-button
                color="danger"
                class="w-full"
                style="height: 83px !important; padding: 0"
                @click="EvrakSil"
              >
                <feather-icon icon="Trash2Icon"></feather-icon>
                <br />Sil
              </vs-button>
            </div>
          </div>
        </div>
        <div class="vx-col w-full lg:w-8/12">
          <div class="vx-row">
            <div class="vx-col w-full sm:w-2/12">
              <vs-input
                disabled
                label="Evrak No"
                class="w-full"
                v-model="CARI20.EVRAKNO"
              />
            </div>
            <div class="vx-col w-full sm:w-2/12">
              <label> Tarih</label>
              <DxDateBox
                type="date"
                v-model="CARI20.TARIH"
                style="height: 41px"
              />
            </div>
            <div class="vx-col w-full sm:w-8/12">
              <vs-input
                v-model="CARI20.ACIKLAMA"
                label="Açıklama"
                class="w-full"
              />
            </div>
          </div>
        </div>
      </div>
      <div class="vx-row mt-3">
        <div class="vx-col w-full">
          <DxDataGrid
            :data-source="dataSource"
            :show-borders="true"
            :remote-operations="false"
            column-resizing-mode="widget"
            :column-min-width="100"
            :row-alternation-enabled="false"
            :allow-column-reordering="true"
            :allow-column-resizing="true"
            :word-wrap-enabled="true"
            :show-row-lines="true"
            height="62vh"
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
              caption="Müşteri"
              cell-template="chTemplate"
              cssClass="ColumnsColor"
            />
            <template #chTemplate="{ data }">
              <div class="vx-row" style="padding: 0px; margin: 0px">
                <div class="w-full" style="padding: 0px; margin: 0px">
                  <v-select
                    class="w-full"
                    label="KOD"
                    :filterable="false"
                    :options="cariler"
                    :reduce="(cari) => cari.KOD"
                    v-model="data.data.CH_KOD"
                    @input="onCariSelect(data)"
                    @search="musterionSearch"
                  >
                    <template slot="no-options">Müşteri ara..</template>

                    <template slot="option" slot-scope="option">
                      <div class="d-center">
                        {{ option.KOD }} - {{ option.AD }}
                      </div>
                    </template>

                    <template slot="selected-option" slot-scope="option">
                      <div class="selected d-center">
                        {{ option.KOD }} - {{ data.data.CH_AD }}
                      </div>
                    </template>
                  </v-select>
                </div>
              </div>
            </template>
            <DxColumn
              :width="200"
              data-field="NITELIK"
              caption="Nitelik"
              :allow-editing="false"
              cell-template="nitelikTemplate"
              cssClass="ColumnsColor"
            />

            <template #nitelikTemplate="{ data }">
              <div class="vx-row" style="padding: 0px; margin: 0px">
                <div class="w-full" style="padding: 0px; margin: 0px">
                  <vs-select
                    style="padding: 0px; margin: 0px; z-index: 1000 !important"
                    autocomplete
                    class="w-full"
                    v-model="data.data.NITELIK"
                  >
                    <vs-select-item
                      :key="index"
                      :value="item.KOD"
                      :text="item.KOD + ' - ' + item.AD"
                      v-for="(item, index) in nitelikler"
                    />
                  </vs-select>
                </div>
              </div>
            </template>
            <DxColumn
              :width="300"
              data-field="ACIKLAMA"
              caption="Açıklama"
              :allow-editing="true"
              cssClass="ColumnsColor"
            ></DxColumn>
            <DxColumn
              :width="100"
              data-field="CH_BORCFIYAT"
              caption="Borç"
              alignment="right"
              format="#,##0.###"
              data-type="number"
              cssClass="ColumnsColor"
            ></DxColumn>
            <DxColumn
              :width="100"
              data-field="CH_ALACAKFIYAT"
              caption="Alacak"
              alignment="right"
              format="#,##0.###"
              data-type="number"
              cssClass="ColumnsColor"
            ></DxColumn>

            <DxColumn
              :width="100"
              data-field="PRICEUNIT"
              caption="Birim"
              :allow-editing="false"
              cell-template="priceTemplate"
              cssClass="ColumnsColor"
            />

            <template #priceTemplate="{ data }">
              <div class="vx-row" style="padding: 0px; margin: 0px">
                <div class="w-full" style="padding: 0px; margin: 0px">
                  <vs-select
                    @input="priceUnitChange(data.data)"
                    style="padding: 0px; margin: 0px"
                    autocomplete
                    class="w-full"
                    v-model="data.data.PRICEUNIT"
                  >
                    <vs-select-item
                      :key="index"
                      :value="item.KOD"
                      :text="item.KOD"
                      v-for="(item, index) in parabirimleri"
                    />
                  </vs-select>
                </div>
              </div>
            </template>
            <DxColumn
              :width="100"
              data-field="CH_KURV"
              caption="Kur"
              alignment="right"
              format="#,##0.###"
              data-type="number"
              cssClass="ColumnsColor"
            ></DxColumn>

            <DxColumn
              :width="120"
              :fixed="true"
              fixedPosition="right"
              caption="İşlemler"
              alignment="right"
              cell-template="duzenleSatir"
            />
            <template #duzenleSatir="{ data }">
              <div
                class="vx-row"
                style="margin: auto; width: 120px; float: left"
              >
                <vx-tooltip
                  text="iptal"
                  style="margin-left: 5px; margin-right: 5px"
                >
                  <vs-button
                    radius
                    size="small"
                    alignment="cener"
                    color="danger"
                    @click="satirİptal(data.data)"
                    type="filled"
                    icon-pack="feather"
                    icon="icon-trash"
                  ></vs-button>
                </vx-tooltip>
              </div>
            </template>
          </DxDataGrid>
        </div>
      </div>
    </div>
    <vs-popup
      style="z-index: 60 !important; background-color: #2c2c2c"
      class="holamundo"
      title="Evraklar"
      :active.sync="listPopup"
      fullscreen
    >
      <div class="vx-row mb-2">
        <div class="vx-col w-full">
          <DxDataGrid
            :data-source="detaySource"
            :show-borders="true"
            :remote-operations="false"
            :column-min-width="50"
            :show-row-lines="true"
            :word-wrap-enabled="false"
            :row-alternation-enabled="false"
            :allow-column-reordering="false"
            :allow-column-resizing="false"
            :column-auto-width="true"
            column-resizing-mode="widget"
            height="50vh"
          >
            <DxEditing
              :allow-updating="false"
              :allow-adding="false"
              mode="cell"
              :allow-deleting="false"
              :use-icons="true"
            />

            <DxPaging :enabled="true" />
            <DxPager
              :show-page-size-selector="true"
              :allowed-page-sizes="pageSizes"
              :show-info="true"
            />
            <DxExport :enabled="false" :allow-export-selected-data="false" />
            <DxColumnFixing :enabled="true" />
            <DxColumnChooser :enabled="false" />
            <DxGroupPanel :visible="false" />
            <DxHeaderFilter :visible="false" />
            <DxFilterRow :visible="true" />
            <DxFilterPanel :visible="false" />
            <DxGrouping :auto-expand-all="true" />
            <DxColumn
              :width="120"
              :group-index="0"
              data-field="EVRAKNO"
              caption="Kod"
              :allow-editing="false"
              :visible="true"
              group-cell-template="groupCellTemplate"
              sort-order="desc"
            />
            <template #groupCellTemplate="{ data }">
              <div class="vx-row">
                <div class="vx-col">{{ data.value }}. Evrak</div>

                <div class="vx-col w-full lg:w-1/12">
                  <vs-button
                    color="success"
                    class="w-full"
                    size="small"
                    @click="evrakAc(data)"
                  >
                    Evrak Aç
                  </vs-button>
                </div>
              </div>
            </template>

            <DxColumn
              :width="120"
              data-field="TARIH"
              caption="Tarih"
              :allow-editing="false"
              :visible="true"
              data-type="date"
              format="yyyy/MM/dd"
            />
            <DxColumn
              :width="120"
              data-field="CARIKOD"
              caption="Cari Kod"
              :allow-editing="false"
              :visible="true"
            />
            <DxColumn
              data-field="CARIAD"
              caption="Cari Ad"
              :allow-editing="false"
              :visible="true"
            />
            <DxColumn
              :width="100"
              data-field="CH_BORCFIYAT"
              caption="Borç"
              alignment="right"
              format="#,##0.###"
              data-type="number"
              cssClass="ColumnsColor"
            ></DxColumn>
            <DxColumn
              :width="100"
              data-field="CH_ALACAKFIYAT"
              caption="Alacak"
              alignment="right"
              format="#,##0.###"
              data-type="number"
              cssClass="ColumnsColor"
            ></DxColumn>
            <DxColumn
              :width="90"
              data-field="PRICEUNIT"
              caption="Birim"
              :allow-editing="false"
              :visible="true"
            />
            <DxColumn
              data-field="ACIKLAMA"
              caption="Açıklama"
              :allow-editing="false"
              :visible="true"
            />
          </DxDataGrid>
        </div>
      </div>
    </vs-popup>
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
import axios from "axios";
import contextMenu from "../ui-elements/MixingMenu";
var emitter = require("tiny-emitter/instance");
export default {
  props: ["url", "comp"],
  mixins: [contextMenu],
  components: {
    axios,
    DxList,
    DxDataGrid,
    DxCheckBox,
    DxPopup,
    GrupPopup,
    DxScrollView,
    DxGroupPanel,
    DxGrouping,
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
  },
  data() {
    const today = new Date();
    today.setDate(today.getDate() + 3);
    return {
      dataSource: new DataSource({
        store: new ArrayStore({
          data: null,
          key: "ID",
        }),
      }),
      detaySource: new DataSource({
        store: new ArrayStore({
          data: null,
          key: "ID",
        }),
      }),
      pageSizes: [20, 50, 100, 500],
      cariler: [],
      CARI20: {
        EVRAKNO: "",
        TARIH: moment(new Date()).format("YYYY/MM/DD"),
        ACIKLAMA: "",
      },
      kriterDateFormat: { year: "4-digit", month: "narrow", day: "2-digit" },
      selectCari: null,
      selectRow: null,
      cariPop: false,
      listPopup: false,
      rowCount: 0,
      selectedRows: [],
      parabirimleri: [],
      nitelikler: [],
    };
  },
  watch: {
    urunsearchInput(newVal) {
      if (newVal.length > 3) {
        this.urunsearch(newVal);
        //this.urunsearchInput = "";
      }
    },
  },
  created() {
    this.getParaBirimleri();
    this.getNitelikleriGetir();
  },
  methods: {
    priceUnitChange(satir) {
      if (satir.PRICEUNIT == "TL" || satir.PRICEUNIT == "TL ") {
        satir.CH_KURV = 1;
      }
    },
    async evrakAc(data) {
      var evrakNo = data.data.key;
      this.EvrakYukle(evrakNo, "");
      this.listPopup = false;
    },
    async listeGet() {
      this.detaySource = new DataSource({
        store: new ArrayStore({
          data: null,
          key: "ID",
        }),
      });

      this.kriterler1 = {
        queryKey: "Cari20EvraklariListele",
      };
      this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then((response) => {
          var satirlar = JSON.parse(response.data.data.dataJson);
          this.detaySource = new DataSource({
            store: new ArrayStore({
              data: satirlar,
            }),
          });
          this.$vs.loading.close();
          this.listPopup = true;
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
    async satirEkle() {
      const satir = {
        EVRAKNO: this.CARI20.EVRAKNO,
        TRNUM: "",
        SRNUM: "",
        CH_KOD: "",
        CH_AD: "",
        CH_ALACAKFIYAT: 0,
        CH_BORCFIYAT: 0,
        NITELIK: "",
        PRICEUNIT: "TL",
        ACIKLAMA: "",
        CH_KURV: 1,
      };
      this.dataSource
        .store()
        .insert(satir)
        .then(() => this.dataSource.reload());
    },
    //
    async satirİptal(satir) {
      this.$vs.dialog({
        type: "confirm",
        color: "danger",
        title: `Satır Sil`,
        text: "Silmek istediğinizden eminmisiniz.",
        acceptText: "Sil",
        cancelText: "Vazgeç",
        accept: async () => {
          this.dataSource.store().remove(satir.ID);
          this.dataSource.reload();
        },
      });
    },
    popupAc(popupBaslik, popupTablo, popupEvrakNo, popupVeriler) {
      this.aktifPopupBaslik = popupBaslik;
      this.aktifPopupTablo = popupTablo;
      this.aktifPopupEvrakNo = popupEvrakNo;
      this.aktifPopupVeriler = JSON.parse(JSON.stringify(popupVeriler));
      this.aktifPopupAc = true;
    },
    veridegisimi(tablonunAdi, kosulu, verileri, basariDurumu) {
      //grup popupdan sana gelen cevap
      if (basariDurumu == true) {
        if (kosulu == "DEPT") {
          this.talepEdenBolum = verileri;
        } else if (kosulu == "S47GK1") {
          this.talepCinsi = verileri;
        } else if (kosulu == "S47GK2") {
          this.satinAlmaSorumlu = verileri;
        } else if (kosulu == "S47GK3") {
          this.satinAlmaTalebi = verileri;
        }
      }
    },
    async yeniSiparis() {
      this.EkranTemizle();
    },
    async kaydet() {
      if (this.CARI20.TARIH == "") {
        this.$vs.notify({
          title: "Hata",
          text: "Tarih Boş Olamaz..!",
          color: "danger",
          position: "top-center",
        });
        return;
      }
      var satirlar = this.dataSource.store()._array;
      for (var i = 0; i < satirlar.length; i++) {
        var satir = satirlar[i];
        if (satir.PRICEUNIT == "TL" || satir.PRICEUNIT == "TL ") {
          satir.CH_KURV = 1;
        }
      }

      var jsonmodel = {
        EVRAKNO: this.CARI20.EVRAKNO,
        TARIH: moment(this.CARI20.TARIH).format("YYYY/MM/DD"),
        ACIKLAMA: this.CARI20.ACIKLAMA,
        SATIRLAR: satirlar,
      };
      var jsonconvert = JSON.stringify(jsonmodel);
      var request = {
        FunctionName: "d7kRun",
        MacroName: "D7KSUP007",
        JsonParams: jsonconvert,
        MacroKey: "CariHesapIslemFisiOlustur",
      };

      this.$vs.loading();
      await this.$http
        .post("Com/RunMacroWithAuth", request)
        .then(async (response0) => {
          var response = JSON.parse(response0.data.data);
          if (response.result == true) {
            this.EvrakYukle(response.data, "");
            this.$vs.loading.close();
            this.$vs.notify({
              color: "success",
              title: "Başarılı..",
              text: "İşlem Başarılı..",
            });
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
    async EvrakSil() {
      if (this.CARI20 != null) {
        if (this.CARI20.EVRAKNO == "" || this.CARI20.EVRAKNO == null) {
          notify("Lütfen Evrak Seçiniz.!", "error", 2000);
          return;
        }
      }
      this.$vs.dialog({
        type: "confirm",
        color: "danger",
        title: `Evrak Sil`,
        text: "Silmek istediğinizden eminmisiniz.",
        acceptText: "Sil",
        cancelText: "Vazgeç",
        accept: async () => {
          var JsonParams = {
            ModulName: "CARI20",
            DocNo: this.CARI20.EVRAKNO,
          };
          var jsonconvert = JSON.stringify(JsonParams);
          var request = {
            FunctionName: "d7kRun",
            MacroName: "D7KSUP007",
            JsonParams: jsonconvert,
            MacroKey: "EvrakSil",
          };
          this.$vs.loading();
          await this.$http
            .post("Com/RunMacroWithAuth", request)
            .then((response0) => {
              var response = JSON.parse(response0.data.data);
              if (response.result == true) {
                this.$vs.notify({
                  title: "Başarılı",
                  text: "İşlem Başarılı.",
                  color: "success",
                  position: "top-center",
                });
                this.$vs.loading.close();
                this.EkranTemizle();
              } else {
                this.$vs.loading.close();
                this.$vs.notify({
                  title: "Hata",
                  text:
                    "İşlem Hatalı Lütfen Tekrar Deneyiniz !!" +
                    response.message,
                  color: "danger",
                  position: "top-center",
                });
                return;
              }
            })
            .catch((response) => {
              this.$vs.loading.close();
              this.$vs.notify({
                title: "Hata",
                text:
                  "İşlem Hatalı Lütfen Tekrar Deneyiniz !" + response.message,
                color: "danger",
                position: "top-center",
              });
            });
        },
      });
    },
    async EkranTemizle() {
      this.CARI20.EVRAKNO = "";
      this.CARI20.ACIKLAMA = "";
      this.CARI20.TARIH = moment(new Date()).format("YYYY/MM/DD");

      this.dataSource = new DataSource({
        store: new ArrayStore({
          data: null,
          key: "ID",
        }),
      });
    },
    async IlkEvrakaGit() {
      this.EvrakYukle("", "ilkevrak");
    },
    async SonEvrakaGit() {
      this.EvrakYukle("", "sonevrak");
    },
    async BirOncekiEvrakaGit() {
      var evrakno = this.CARI20.EVRAKNO;
      if (this.CARI20.EVRAKNO == "") {
        evrakno = this.oncekievrakno;
      }
      this.EvrakYukle(evrakno, "bironceki");
    },
    async BirSonrakiEvrakaGit() {
      var evrakno = this.CARI20.EVRAKNO;
      if (this.CARI20.EVRAKNO == "") {
        evrakno = this.oncekievrakno;
      }
      this.EvrakYukle(evrakno, "birsonraki");
    },
    async EvrakYukle(evrakno, islem) {
      this.$vs.loading();
      this.EkranTemizle();
      this.dataSource = new DataSource({
        store: new ArrayStore({
          data: null,
          key: "ID",
        }),
      });

      if (islem == "sonevrak") {
        this.kriterler1 = {
          metin1: "CARI20E",
          queryKey: "SonEvrakNoGetir",
        };
        var response = await this.$http.post(
          "v1/Dynamic/GetQueryReplaceData",
          this.kriterler1
        );
        var deger = JSON.parse(response.data.data.dataJson);
        if (deger.length > 0) {
          this.CARI20.EVRAKNO = ("          " + deger[0].EVRAKNO.trim()).substr(
            -10
          );
        }
      } else if (islem == "ilkevrak") {
        this.kriterler1 = {
          metin1: "CARI20E",
          queryKey: "IlkEvrakNoGetir",
        };
        var response = await this.$http.post(
          "v1/Dynamic/GetQueryReplaceData",
          this.kriterler1
        );
        var deger = JSON.parse(response.data.data.dataJson);
        if (deger.length > 0) {
          this.CARI20.EVRAKNO = ("          " + deger[0].EVRAKNO.trim()).substr(
            -10
          );
        }
      } else if (islem == "bironceki") {
        this.kriterler1 = {
          metin1: "CARI20E WHERE",
          metin2: evrakno,
          queryKey: "BirOncekiEvrakNoGetir",
        };
        var response = await this.$http.post(
          "v1/Dynamic/GetQueryReplaceData",
          this.kriterler1
        );
        var deger = JSON.parse(response.data.data.dataJson);
        if (deger.length > 0) {
          this.CARI20.EVRAKNO = ("          " + deger[0].EVRAKNO.trim()).substr(
            -10
          );
        }
      } else if (islem == "birsonraki") {
        this.kriterler1 = {
          metin1: "CARI20E WHERE",
          metin2: evrakno,
          queryKey: "BirSonrakiEvrakNoGetir",
        };
        var response = await this.$http.post(
          "v1/Dynamic/GetQueryReplaceData",
          this.kriterler1
        );
        var deger = JSON.parse(response.data.data.dataJson);
        if (deger.length > 0) {
          this.CARI20.EVRAKNO = ("          " + deger[0].EVRAKNO.trim()).substr(
            -10
          );
        }
      } else if (islem == "") {
        this.CARI20.EVRAKNO = ("          " + evrakno).substr(-10);
      }

      if (evrakno != "" && this.CARI20.EVRAKNO == "") {
        this.CARI20.EVRAKNO = evrakno;
      }

      if (this.CARI20.EVRAKNO != "") {
        this.kriterler1 = {
          metin1: this.CARI20.EVRAKNO,
          queryKey: "Cari20ModuluEvrakBilgileri",
        };
        var response = await this.$http
          .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
          .then(async (response) => {
            this.$vs.loading.close();
            if (response.status == 200) {
              var degerE = JSON.parse(response.data.data.dataJson);

              this.CARI20.ACIKLAMA = degerE[0].ACIKLAMA;
              this.CARI20.TARIH = degerE[0].TARIH;

              this.kriterler1 = {
                metin1: this.CARI20.EVRAKNO,
                queryKey: "Cari20ModuluSatirBilgileri",
              };
              await this.$http
                .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
                .then((resX) => {
                  var degerT = JSON.parse(resX.data.data.dataJson);

                  degerT.forEach((or) => {
                    const chKod = (or.CH_KOD || "").trim();
                    const chAd = (or.CH_AD || "").trim();

                    if (chKod !== "" && chAd !== "") {
                      const mevcut = this.cariler.find(
                        (c) => (c.KOD || "").trim() === chKod
                      );

                      if (mevcut) {
                        // Eğer aynı KOD varsa ama AD farklıysa güncelle
                        if ((mevcut.AD || "").trim() !== chAd) {
                          mevcut.AD = chAd;
                        }
                      } else {
                        // Hiç yoksa ekle
                        this.cariler.push({
                          KOD: chKod,
                          AD: chAd,
                        });
                      }
                      console.log(this.cariler);
                    }

                    // Veri kaynağına ekleme işlemi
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

      this.$vs.loading.close();
    },
    onCariSelect(row) {
      const chKod = (row.data.CH_KOD || "").trim();

      const secilen = this.cariler.find((c) => (c.KOD || "").trim() === chKod);
      console.log("geldi");
      if (secilen) {
        row.data.CH_AD = secilen.AD;
      } else {
        row.data.CH_AD = "";
      }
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
        queryKey: "CarikodAdSource",
      };
      this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then((res) => {
          const gelenler = JSON.parse(res.data.data.dataJson);

          if (Array.isArray(gelenler)) {
            gelenler.forEach((yeni) => {
              const zatenVar = vm.cariler.some(
                (mevcut) =>
                  (mevcut.KOD || "").trim() === (yeni.KOD || "").trim()
              );

              if (!zatenVar) {
                vm.cariler.push(yeni);
              }
            });
          }

          loading(false);
        });
    },
    async getParaBirimleri() {
      this.kriterler1 = {
        queryKey: "ParaBirimleriniGetir",
      };
      var response = await this.$http.post(
        "v1/Dynamic/GetQueryReplaceData",
        this.kriterler1
      );
      this.parabirimleri = JSON.parse(response.data.data.dataJson);
    },
    async getNitelikleriGetir() {
      this.kriterler1 = {
        queryKey: "Cari20NitelikGetir",
      };
      var response = await this.$http.post(
        "v1/Dynamic/GetQueryReplaceData",
        this.kriterler1
      );
      this.nitelikler = JSON.parse(response.data.data.dataJson);
    },
  },
};
</script>
<style>
.ColumnsColor {
  background-color: aliceblue;
  z-index: 10 !important;
}
.ColumnsRed {
  background-color: aliceblue;
}

.dx-datagrid-rowsview .dx-row td:has(.vselect-wrapper) {
  overflow: visible !important;
  z-index: 10 !important;
}
/* Bu kısımdaki overflow kısmı kolonlarda ki verinin uzunsa üste binmesine neden oluyor ama v-select için zorunlu aşamadım */
.dx-datagrid-rowsview .dx-row td {
  overflow: visible !important;
  z-index: 10 !important;
}

.vs__dropdown-menu {
  min-height: 200px !important;
  overflow-y: auto !important;
  z-index: 100 !important;
}

ul.vs__dropdown-menu > li {
  box-sizing: border-box;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  z-index: 99999 !important;
}
</style>
