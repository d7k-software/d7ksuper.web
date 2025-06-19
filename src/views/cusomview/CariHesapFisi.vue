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
        <div class="vx-col w-full sm:w-2/12 pl-4">
          <div class="vx-row">
            <div class="vx-col w-full lg:w-3/12 pr-2 pl-1">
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
            <div class="vx-col w-full lg:w-3/12 pr-2 pl-1">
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
            <div class="vx-col w-full lg:w-3/12 pr-2 pl-1">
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
            <div class="vx-col w-full lg:w-3/12 pr-2 pl-1">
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
        <div class="vx-col w-full lg:w-9/12">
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
            id="gridContainer"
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
            @context-menu-preparing="onContextMenuPreparing"
            @editorPreparing="onEditorPreparing"
            style="z-index: 999 !important"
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
                    :getOptionLabel="(cari) => cari.KOD"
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
                        {{ option.KOD }} - {{ option.AD }}
                      </div>
                    </template>
                  </v-select>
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
              data-field="BORC"
              caption="Borç"
              alignment="right"
              format="#,##0.###"
              data-type="number"
              cssClass="ColumnsColor"
            ></DxColumn>
            <DxColumn
              :width="100"
              data-field="ALACAK"
              caption="Alacak"
              alignment="right"
              format="#,##0.###"
              data-type="number"
              cssClass="ColumnsColor"
            ></DxColumn>
            <DxColumn
              :width="100"
              data-field="CH_KUR"
              caption="Birim"
              :allow-editing="false"
              cell-template="priceTemplate"
              cssClass="ColumnsColor"
            />

            <template #priceTemplate="{ data }">
              <div class="vx-row" style="padding: 0px; margin: 0px">
                <div class="w-full" style="padding: 0px; margin: 0px">
                  <vs-select
                    style="padding: 0px; margin: 0px; z-index: 1000 !important"
                    autocomplete
                    class="w-full"
                    v-model="data.data.CH_KUR"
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
      popupAdd: false,

      urunsearchInput: "",
      rowCount: 0,
      selectedRows: [],
      urunler: new DataSource({
        store: new ArrayStore({
          data: null,
          key: "ID",
        }),
      }),
      Image: "",
      popupImage: false,
      dateEditorOptions: {
        min: today,
      },
      talepSource: new DataSource({
        store: new ArrayStore({
          data: null,
          key: "ID",
        }),
      }),
      seciliTalepler: [],
      talepPopup: false,
      parabirimleri: [],
      chKods: [],
      selectChkod: null,
      chKodPop: false,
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
    //   this.initTable();
    var self = this;
    emitter.on("SatinalmaTeklif", function (evrakno) {
      self.EvrakYukle(evrakno, "");
    });
  },
  methods: {
    async viewImage(image) {
      this.popupImage = true;
      this.Image = image;
    },
    async onSelectionChanged(e) {
      this.selectedRows = e.selectedRowsData;
    },
    async listeyeDon() {
      this.urunsearchInput = "";
      this.urunler = new DataSource({
        store: new ArrayStore({
          data: null,
          key: "ID",
        }),
      });
    },
    async okutulanlarGoster() {
      this.urunler = new DataSource({
        store: new ArrayStore({
          data: null,
          key: "ID",
        }),
      });

      this.selectedRows.forEach((or) => {
        this.urunler
          .store()
          .insert(or)
          .then(() => this.urunler.reload());
      });
    },
    async satirEkle() {
      this.urunler = new DataSource({
        store: new ArrayStore({
          data: null,
          key: "ID",
        }),
      });
      this.urunsearchInput = "";
      this.selectedRows = [];

      this.popupAdd = true;
    },
    getImageUrl(imagePath) {
      const timestamp = new Date().getTime(); // Zaman damgası
      return `${imagePath}?t=${timestamp}`;
    },
    setDefaultIcon(event) {
      event.target.src = "https://link.d7ksuper.com/linkal/noimage.png"; // Varsayılan ikon yolu burada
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
    urunsearch(search) {
      this.urunler = new DataSource({
        store: new ArrayStore({
          data: null,
          key: "ID",
        }),
      });
      this.$vs.loading();
      this.kriterler1 = {
        metin1: search,
        queryKey: "UrunkodAdSource",
      };
      this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then((res) => {
          this.$vs.loading.close();
          var satirlar = JSON.parse(res.data.data.dataJson);
          var list = [];
          for (var i = 0; i < satirlar.length; i++) {
            var satir = {
              ID: i,
              KDV: satirlar[i].KDV || 0,
              KOD: satirlar[i].KOD,
              PICTURE: satirlar[i].PICTURE,
              KOD2: satirlar[i].KOD2,
              AD: satirlar[i].AD,
              AD2: satirlar[i].AD2,
              SON_KUL: satirlar[i].SON_KUL,
              IUNIT: satirlar[i].IUNIT,
              GK_1_AD: satirlar[i].GK_1_AD,
              GK_2_AD: satirlar[i].GK_2_AD,
              GK_3_AD: satirlar[i].GK_3_AD,
              GK_4_AD: satirlar[i].GK_4_AD,
              GK_5_AD: satirlar[i].GK_5_AD,
              ORT_GUN: satirlar[i].ORT_GUN,
            };
            list.push(satir);
          }

          this.urunler = new DataSource({
            store: new ArrayStore({
              data: list,
            }),
          });
        });
    },
    /* bu alan değişecek makrodan tekrardan evrak oluşsun mu yoksa oluşmasın mı  */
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
      const req = [];
      satirlar.forEach((or) => {
        const reqItem = {
          EVRAKNO: or.EVRAKNO,
          TRNUM: or.TRNUM,
          SRNUM: or.SRNUM,
          STOK00_KOD: or.KOD,
          CH_KODU: or.CH_KODU,
          STOK47T_ARTNO: or.STOK47T_ARTNO,
          SF_MIKTAR: or.SF_MIKTAR,
          ACIKLAMA: or.ACIKLAMA,
          RTESTARIH: or.RTESTARIH,
          OR_FIYAT: or.OR_FIYAT,
          PRICEUNIT: or.PRICEUNIT,
          ACIKKAPALI: or.ACIKKAPALI,
          AD: or.AD,
        };
        req.push(reqItem);
      });

      var jsonmodel = {
        EVRAKNO: this.CARI20.EVRAKNO,
        TARIH: moment(this.CARI20.TARIH).format("YYYY/MM/DD"),
        ACIKLAMA: this.CARI20.ACIKLAMA,
        SATIRLAR: req,
      };
      var jsonconvert = JSON.stringify(jsonmodel);
      var request = {
        FunctionName: "d7kRun",
        MacroName: "D7KSUP007",
        JsonParams: jsonconvert,
        MacroKey: "TeklifModuluOlustur",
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
    async EvrakSil(deger) {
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
    disabledStartDate(date) {
      const today = new Date();
      today.setHours(0, 0, 0, 0);

      return (
        date < today || date < new Date(today.getTime() + 15 * 24 * 3600 * 1000)
      );
    },
    async popupUrunGoster() {
      var satirlar = this.selectedRows;

      for (var i = 0; i < satirlar.length; i++) {
        var or = satirlar[i];

        if (or.ORT_GUN == 0) {
          or.ORT_GUN = 3;
        }

        const newDate = this.addDays(new Date(), or.ORT_GUN);
        this.today = newDate;

        this.dataSource.store().insert({
          EVRAKNO: "",
          ACIKKAPALI: "A",
          KOD: or.KOD,
          AD: or.AD,
          SF_MIKTAR: 0,
          OR_FIYAT: 0,
          RTESTARIH: this.formatDate(newDate),
          PRICEUNIT: "TL",
          ACIKLAMA: "",
          ORT_GUN: or.ORT_GUN,
          TRNUM: "",
          SRNUM: "",
          CH_KODU: "",
          CH_AD: "",
          STOK47T_ARTNO: "",
        });
      }

      this.dataSource.reload();
      this.selectedRows = [];
      this.popupAdd = false;
    },
    onCariSelect(row) {
      const secilen = this.cariler.find((c) => c.KOD === row.data.CH_KODU);

      if (secilen) {
        row.data.CH_AD = secilen.AD;
        row.data.PRICEUNIT = secilen.PRICEUNIT;
      } else {
        row.data.CH_AD = null;
        row.data.PRICEUNIT = null;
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
    formatDate(newDate) {
      return moment(newDate).format("YYYY/MM/DD");
    },
    addDays(date, days) {
      const result = new Date(date);
      result.setDate(result.getDate() + days);
      return result;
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
