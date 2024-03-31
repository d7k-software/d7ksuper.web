<template>
  <div>
    <div class="vx-row">
      <div class="vx-col w-full lg:w-1/12">
        <div class="vx-row">
          <div class="vx-col w-full lg:w-6/12" style="padding-left: 3px; padding-right: 3px">
            <vs-button
              color="orange"
              icon="icon-chevrons-left"
              icon-pack="feather"
              class="lg:w-full"
              @click="IlkEvrakaGit"
            ></vs-button>
          </div>
          <div class="vx-col w-full lg:w-6/12" style="padding-left: 3px; padding-right: 3px">
            <vs-button
              color="orange"
              icon="icon-chevrons-right"
              icon-pack="feather"
              class="lg:w-full"
              @click="SonEvrakaGit"
            ></vs-button>
          </div>
        </div>
        <div class="vx-row" style="margin-top: 3% !important">
          <div class="vx-col w-full lg:w-6/12" style="padding-left: 3px; padding-right: 3px">
            <vs-button
              color="#ff7c00"
              icon="icon-chevron-left"
              icon-pack="feather"
              class="lg:w-full"
              @click="BirOncekiEvrakaGit"
            ></vs-button>
          </div>
          <div class="vx-col w-full lg:w-6/12" style="padding-left: 3px; padding-right: 3px">
            <vs-button
              color="#ff7c00"
              icon="icon-chevron-right"
              icon-pack="feather"
              class="lg:w-full"
              @click="BirSonrakiEvrakaGit"
            ></vs-button>
          </div>
        </div>
      </div>
      <div class="vx-col w-full lg:w-2/12">
        <div class="vx-row" style>
          <div class="vx-col w-full lg:w-3/12" style="padding-left: 3px; padding-right: 3px">
            <vs-button
              color="success"
              class="lg:w-full"
              style="height: 83px; padding: 0"
              @click="EkranTemizle()"
            >
              <feather-icon icon="PlusCircleIcon"></feather-icon>
              <br />Yeni Evrak
            </vs-button>
          </div>
          <div class="vx-col w-full lg:w-3/12" style="padding-left: 3px; padding-right: 3px">
            <vs-button
              color="orange"
              v-if="tabIndex==0"
              class="lg:w-full"
              style="height: 83px; padding: 0"
              @click="uretimsatirEkle()"
            >
              <feather-icon icon="PlusCircleIcon"></feather-icon>
              <br />Satır Ekle
            </vs-button>
            <vs-button
              color="orange"
              v-if="tabIndex==1"
              class="lg:w-full"
              style="height: 83px; padding: 0"
              @click="imalatSatirlariEkle()"
            >
              <feather-icon icon="PlusCircleIcon"></feather-icon>
              <br />Ekle
            </vs-button>
          </div>
          <div class="vx-col w-full lg:w-3/12" style="padding-left: 3px; padding-right: 3px">
            <vs-button
              color="success"
              class="lg:w-full"
              style="height: 83px; padding: 0"
              @click="kaydet()"
            >
              <feather-icon icon="SaveIcon"></feather-icon>
              <br />Kaydet
            </vs-button>
          </div>
          <div class="vx-col w-full lg:w-3/12" style="padding-left: 3px; padding-right: 3px">
            <vs-button
              color="danger"
              class="lg:w-full"
              style="height: 83px !important; padding: 0"
              @click="EvrakSil()"
            >
              <feather-icon icon="Trash2Icon"></feather-icon>
              <br />Sil
            </vs-button>
          </div>
        </div>
      </div>
      <div class="vx-col w-full lg:w-9/12">
        <div class="vx-row" style="margin: 0px !important">
          <div class="vx-col w-full lg:w-2/12" style="padding: 0px; margin-left: 1% !important">
            <vs-input disabled class="w-full" v-model="STOK20E.EVRAKNO" label="Evrak No" />
          </div>

          <div class="vx-col w-full lg:w-2/12">
            <DxDateBox
              style="margin-top: 20px !important"
              label="Tarih"
              :value="bugun"
              type="date"
              v-model="STOK20E.TARIH"
              :format="kriterDateFormat"
            />
          </div>

          <div class="vx-col w-full lg:w-2/12" style="padding: 0px; margin-left: 1% !important">
            <vs-select class="w-full" label="Ürün Depo" autocomplete v-model="STOK20E.AMBCODE">
              <vs-select-item
                :key="index"
                :value="item.KOD"
                :text="item.AD"
                v-for="(item, index) in urunDepolari"
              />
            </vs-select>
          </div>
          <div class="vx-col w-full lg:w-2/12" style="padding: 0px; margin-left: 1% !important">
            <vs-select
              class="w-full"
              label="Ürün Depo"
              autocomplete
              v-model="STOK20E.IMALATAMBCODE"
            >
              <vs-select-item
                :key="index"
                :value="item.KOD"
                :text="item.AD"
                v-for="(item, index) in imalatDepolari"
              />
            </vs-select>
          </div>
        </div>
      </div>
    </div>

    <div class="vx-row" style="margin-top:10px">
      <div class="vx-col w-full">
        <vs-tabs v-model="tabIndex">
          <vs-tab label="Üretim Satırları">
            <div class="vx-row">
              <div class="vx-col w-full">
                <DxDataGrid
                  id="gridContainer"
                  :data-source="dataSource"
                  :show-borders="true"
                  :remote-operations="false"
                  column-resizing-mode="widget"
                  :column-min-width="50"
                  :row-alternation-enabled="true"
                  :allow-column-resizing="true"
                  :allow-column-reordering="true"
                  :word-wrap-enabled="false"
                  :show-row-lines="true"
                  :column-auto-width="true"
                >
                  <DxEditing
                    :allow-updating="false"
                    :allow-adding="false"
                    :allow-deleting="false"
                    mode="cell"
                  />
                  <DxPaging :enabled="false" />
                  <DxColumn data-field="ID" caption="ID" :visible="false" />

                  <DxColumn
                    :width="180"
                    data-field="KOD"
                    caption="Stok Kodu"
                    :allow-editing="false"
                  ></DxColumn>

                  <DxColumn data-field="AD" caption="Stok Adı" :allow-editing="false" />
                  <DxColumn
                    data-field="SERINO"
                    caption="Seri No"
                    :allow-editing="false"
                    :width="180"
                  />

                  <DxColumn
                    :width="120"
                    data-field="SF_MIKTAR"
                    caption="Miktar"
                    alignment="right"
                    format="#,##0.###"
                    data-type="number"
                  ></DxColumn>

                  <DxColumn
                    :width="60"
                    data-field="SF_SF_UNIT"
                    caption="Birim"
                    :allow-editing="false"
                  ></DxColumn>
                </DxDataGrid>
              </div>
            </div>
          </vs-tab>
          <vs-tab label="Tüketim Satırları">
            <div class="vx-row">
              <div class="vx-col w-full">
                <DxDataGrid
                  id="gridContainer"
                  :data-source="detaySource"
                  :show-borders="true"
                  :remote-operations="false"
                  column-resizing-mode="widget"
                  :column-min-width="50"
                  :row-alternation-enabled="true"
                  :allow-column-resizing="true"
                  :allow-column-reordering="true"
                  :word-wrap-enabled="false"
                  :show-row-lines="true"
                  :column-auto-width="true"
                >
                  <DxEditing
                    :allow-updating="false"
                    :allow-adding="false"
                    :allow-deleting="false"
                    mode="cell"
                  />
                  <DxPaging :enabled="false" />
                  <DxColumn data-field="ID" caption="ID" :visible="false" />

                  <DxColumn
                    :width="180"
                    data-field="KOD"
                    caption="Stok Kodu"
                    :allow-editing="false"
                  ></DxColumn>

                  <DxColumn data-field="AD" caption="Stok Adı" :allow-editing="false" />

                  <DxColumn
                    data-field="SERINO"
                    caption="Seri No"
                    :allow-editing="false"
                    :width="180"
                  />
                  <DxColumn
                    data-field="BILGISATIRIE"
                    caption="Mlz Düşümü Yapılacak mı?"
                    :allow-editing="false"
                    :width="200"
                  />

                  <DxColumn
                    :width="120"
                    data-field="SF_MIKTAR"
                    caption="Miktar"
                    alignment="right"
                    format="#,##0.###"
                    data-type="number"
                  ></DxColumn>

                  <DxColumn
                    :width="60"
                    data-field="SF_SF_UNIT"
                    caption="Birim"
                    :allow-editing="false"
                  ></DxColumn>
                </DxDataGrid>
              </div>
            </div>
          </vs-tab>
        </vs-tabs>
      </div>
    </div>
    <vs-popup title="Stok Ekle" :active.sync="popupUretimSatir">
      <div class="vx-row" style="height:500px">
        <div class="vx-col w-full lg:w-9/12">
          <v-select
            label="AD"
            :filterable="false"
            :options="products"
            v-model="selectedProduct"
            :getOptionLabel="(products) => products.AD"
            @search="urunonSearch"
          >
            <template slot="no-options">Ürün ara..</template>
            <template slot="option" slot-scope="option">
              <div class="d-center">{{ option["KOD"] }} - {{ option["AD"] }}</div>
            </template>
            <template slot="selected-option" slot-scope="option">
              <div class="selected d-center">{{ option["KOD"] }} - {{ option["AD"] }}</div>
            </template>
          </v-select>
        </div>
        <div class="vx-col w-full lg:w-3/12">
          <vs-button color="success" class="w-full" @click="uretimsatirEkleSend()">Satır Ekle</vs-button>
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
  DxItem
} from "devextreme-vue/data-grid";
import { FormWizard, TabContent } from "vue-form-wizard";
import "vue-form-wizard/dist/vue-form-wizard.min.css";
import { DxPopup } from "devextreme-vue/popup";
import { DxScrollView } from "devextreme-vue/scroll-view";
import DxButton from "devextreme-vue/button";
import DxCheckBox from "devextreme-vue/check-box";

import "flatpickr/dist/flatpickr.css";
import DxDateBox from "devextreme-vue/date-box";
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
  DxAsyncRule
} from "devextreme-vue/validator";
import vSelect from "vue-select";
import Datepicker from "vuejs-datepicker";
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
    Datepicker,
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
    notify
  },
  data() {
    return {
      userData: "",
      pageSizes: [50, 100, 200, 500],
      dataSource: new DataSource({
        store: new ArrayStore({
          data: null,
          key: "ID"
        })
      }),
      detaySource: new DataSource({
        store: new ArrayStore({
          data: null,
          key: "ID"
        })
      }),
      format: "dd/MM/yyyy",
      kriterDateFormat: { year: "4-digit", month: "narrow", day: "2-digit" },
      bugun: {
        year: new Date().getFullYear(),
        month: new Date().getMonth(),
        day: new Date().getDay()
      },
      STOK60T: [
        {
          ID: "",
          KOD: "",
          KOD2: "",
          AD: "",
          SERINO: "",
          SF_MIKTAR: 0,
          SF_SF_UNIT: "",
          CH_KODU_AD: "",
          SIPARTNO: "",
          SIPARISNO: ""
        }
      ],
      STOK20E: {
        EVRAKNO: "",
        TARIH: "",
        AMBCODE: "",
        IMALATAMBCODE: ""
      },
      popupUretimSatir: false,
      tabIndex: 0,
      urunDepolari: [],
      imalatDepolari: [],
      oncekievrakno: "",
      selectedProduct: null,
      products: []
    };
  },
  computed: {},
  methods: {
    async uretimsatirEkleSend() {
      this.popupUretimSatir = false;
      console.log(this.selectedProduct);
    },
    async uretimsatirEkle() {
      this.popupUretimSatir = true;
      this.selectedProduct = null;
    },
    async fiyatIptal(data) {
      // fiyat iptal alanı

      if (this.seciliIptalNedeni == "" || this.seciliIptalNedeni == null) {
        notify("Lütfen İptal Nedeni Seçiniz..!", "error", 3000);
        return;
      } else {
        // this.popupIptal = false;
      }

      this.$vs.dialog({
        type: "confirm",
        color: "danger",
        title: `Fiyat İptal`,
        text: "İptal Etmek istediğinizden eminmisiniz.",
        acceptText: "Evet",
        cancelText: "Vazgeç",
        accept: async () => {
          this.$vs.loading();

          this.kriterler1 = {
            queryKey: ""
          };

          await this.$http
            .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
            .then(async response => {
              if (response.status == 200) {
                this.$vs.loading.close();
                this.$vs.dialog({
                  color: "success",
                  title: "Başarılı",
                  text: "İptal başarılı",
                  acceptText: "Kapat",
                  accept: null
                });
              } else {
                this.$vs.loading.close();
                this.$vs.dialog({
                  color: "danger",
                  title: "Hata",
                  text: "İptal başarısız",
                  acceptText: "Kapat",
                  accept: null
                });
              }
            });
        }
      });
    },
    async satirEkle() {
      console.log("yeni satır");
    },
    async yeniEvrak(deger) {
      console.log(deger);
    },
    async EvrakSil() {
      console.log("evrak sil");
    },
    async kaydet() {
      // console.log(this.STOK20E);
      // console.log(this.dataSource.store()._array);
      // console.log(this.detaySource.store()._array);
      var JsonParams = {
        EVRAKNO: this.STOK20E.EVRAKNO,
        TARIH: this.STOK20E.TARIH,
        AMBCODE: this.STOK20E.AMBCODE,
        IMALATAMBCODE: this.STOK20E.IMALATAMBCODE,
        URETIMSATIRLAR: this.dataSource.store()._array,
        TUKETIMSATIRLAR: this.detaySource.store()._array
      };
      console.log(JsonParams);
      var jsonconvert = JSON.stringify(JsonParams);
      var request = {
        FunctionName: "d7kRun",
        MacroName: "D7KSUP007",
        JsonParams: jsonconvert,
        MacroKey: "Stok20TSatirlarUretimFisiKesme"
      };
      this.$vs.loading();
      await this.$http
        .post("Com/RunMacroWithAuth", request)
        .then(response0 => {
          var response = JSON.parse(response0.data.data);
          if (response.result == true) {
            this.$vs.notify({
              title: "Başarılı",
              text: "İşlem Başarılı.",
              color: "success",
              position: "top-center"
            });
            this.$vs.loading.close();
            this.EkranTemizle();
          } else {
            this.$vs.loading.close();
            this.$vs.notify({
              title: "Hata",
              text:
                "İşlem Hatalı Lütfen Tekrar Deneyiniz !!" + response.message,
              color: "danger",
              position: "top-center"
            });
            return;
          }
        })
        .catch(response => {
          this.$vs.loading.close();
          this.$vs.notify({
            title: "Hata",
            text: "İşlem Hatalı Lütfen Tekrar Deneyiniz !" + response.message,
            color: "danger",
            position: "top-center"
          });
        });
    },
    async EkranTemizle() {
      this.STOK20E.EVRAKNO = "";
      this.STOK20E.TARIH = "";
      this.STOK20E.AMBCODE = "";
      this.STOK20E.IMALATAMBCODE = "";

      this.dataSource = new DataSource({
        store: new ArrayStore({
          data: null,
          key: "ID"
        })
      });
      this.detaySource = new DataSource({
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
      var evrakno = this.STOK20E.EVRAKNO;
      if (this.STOK20E.EVRAKNO == "") {
        evrakno = this.oncekievrakno;
      }
      this.EvrakYukle(evrakno, "bironceki");
    },
    async BirSonrakiEvrakaGit() {
      var evrakno = this.STOK20E.EVRAKNO;
      if (this.STOK20E.EVRAKNO == "") {
        evrakno = this.oncekievrakno;
      }
      this.EvrakYukle(evrakno, "birsonraki");
    },
    async EvrakYukle(evrakno, islem) {
      if (islem == "sonevrak") {
        this.kriterler1 = {
          metin1: "STOK20E",
          metin2: evrakno,
          queryKey: "SonEvrakNoGetir"
        };
      } else if (islem == "ilkevrak") {
        this.kriterler1 = {
          metin1: "STOK20E",
          metin2: evrakno,
          queryKey: "IlkEvrakNoGetir"
        };
      } else if (islem == "bironceki") {
        this.kriterler1 = {
          metin1: "STOK20E WHERE ",
          metin2: evrakno,
          queryKey: "BirOncekiEvrakNoGetir"
        };
      } else if (islem == "birsonraki") {
        this.kriterler1 = {
          metin1: "STOK20E WHERE ",
          metin2: evrakno,
          queryKey: "BirSonrakiEvrakNoGetir"
        };
      }
      this.$vs.loading();
      await this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then(async response => {
          if (response.status == 200) {
            this.$vs.loading.close();
            var deger = JSON.parse(response.data.data.dataJson);
            if (deger.length > 0) {
              this.kriterler2 = {
                metin1: deger[0].EVRAKNO,
                queryKey: "Stok20eEvrakBilgileriniGetir"
              };
              this.EkranTemizle();
              //
              await this.$http
                .post("v1/Dynamic/GetQueryReplaceData", this.kriterler2)
                .then(async response2 => {
                  if (response2.status == 200) {
                    if (deger.length > 0) {
                      var deger2 = JSON.parse(response2.data.data.dataJson);
                      this.STOK20E = deger2[0];
                      await this.stok20TGetir(deger[0].EVRAKNO);
                      await this.stok20TIGetir(deger[0].EVRAKNO);
                    } else {
                      this.$vs.notify({
                        title: "Hata",
                        text: "Evrak Bulunamadı..",
                        color: "red",
                        position: "top-center"
                      });
                      return;
                    }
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
              //
            } else {
              return;
            }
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
    },
    async stok20TGetir(evrakno) {
      this.$vs.loading();
      this.kriterler1 = {
        metin1: evrakno,
        queryKey: "Stok20TSatirlariGetir"
      };
      await this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then(async response => {
          if (response.status == 200) {
            this.$vs.loading.close();
            var satirlar = JSON.parse(response.data.data.dataJson);
            if (satirlar.length > 0) {
              console.log(satirlar);
              satirlar.forEach(or => {
                this.dataSource
                  .store()
                  .insert(or)
                  .then(() => this.dataSource.reload());
              });
            } else {
              this.$vs.notify({
                title: "Uyarı",
                text: "Evrak Ürün Satırları Boş..",
                color: "Orange",
                position: "top-center"
              });
              return;
            }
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
    },
    async stok20TIGetir(evrakno) {
      this.$vs.loading();
      this.kriterler1 = {
        metin1: evrakno,
        queryKey: "Stok20TISatirlariGetir"
      };
      await this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then(async response => {
          if (response.status == 200) {
            this.$vs.loading.close();
            var satirlar = JSON.parse(response.data.data.dataJson);
            if (satirlar.length > 0) {
              console.log(satirlar);
              satirlar.forEach(or => {
                this.detaySource
                  .store()
                  .insert(or)
                  .then(() => this.detaySource.reload());
              });
            } else {
              this.$vs.notify({
                title: "Uyarı",
                text: "İmalat Satırları Boş..",
                color: "Orange",
                position: "top-center"
              });
              return;
            }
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
    },
    async urunDepolariGetir() {
      this.kriterler1 = {
        queryKey: "Stok20UrunDepolariGetir"
      };
      var response = await this.$http.post(
        "v1/Dynamic/GetQueryReplaceData",
        this.kriterler1
      );

      this.urunDepolari = JSON.parse(response.data.data.dataJson);
    },
    async imalatDepolariGetir() {
      this.kriterler1 = {
        queryKey: "Stok20TuketimDepolariGetir"
      };
      var response = await this.$http.post(
        "v1/Dynamic/GetQueryReplaceData",
        this.kriterler1
      );

      this.imalatDepolari = JSON.parse(response.data.data.dataJson);
    },
    urunonSearch(search, loading) {
      if (search.length >= 4) {
        loading(true);
        search = search.toUpperCase();
        this.urunsearch(loading, search, this);
      }
    },
    urunsearch(loading, search, vm) {
      this.kriterler1 = {
        metin1: search,
        queryKey: "Stok20KodAdSource"
      };
      this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then(res => {
          vm.products = JSON.parse(res.data.data.dataJson);
          loading(false);
        });
    }
  },
  created() {
    var uData = JSON.parse(localStorage.getItem("UserData"));
    this.userData = uData;
    this.urunDepolariGetir();
    this.imalatDepolariGetir();
  }
};
</script>

<style>
</style>