<template>
  <div class>
    <div class="vx-row" style="margin: 0">
      <div class="vx-col w-full lg:w-10/12" style="float: right !important"></div>
      <div class="vx-col w-full lg:w-2/12" style="float: right !important">
        <vs-button
          style="margin-left: 5px; margin-top: 20px"
          color="success"
          class="w-full"
          icon-pack="feather"
          icon="icon-refresh-ccw"
          @click="Listele()"
        >Listele</vs-button>
      </div>
    </div>

    <div class="vx-row w-full" style="width: 100%; margin: 0px; margin-top: 15px !important">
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

          <DxColumn data-field="MUSTERIADI" caption="Müşteri Adı" :allow-editing="false" />
          <DxColumn width="180px" data-field="KOD" caption="Stok Kodu" alignment="left" />

          <DxColumn width="340px" data-field="AD" caption=" Stok Adı" :allow-editing="false" />
          <DxColumn
            width="150px"
            data-field="PREPRICE"
            caption="Eski Fiyat"
            alignment="left"
            data-type="number"
          />
          <DxColumn
            width="150px"
            data-field="PRICE"
            caption="Yeni Fiyat"
            alignment="left"
            data-type="number"
          />
          <DxColumn width="180px" data-field="PRICEUNIT" caption="Para Birimi" alignment="left" />
          <DxColumn
            width="120px"
            data-field="KRI_TARIH_1"
            caption="Baş. Tarih"
            alignment="left"
            data-type="date"
            format="dd/MM/yyyy"
          />
          <DxColumn
            width="120px"
            data-field="KRI_TARIH_2"
            caption="Bit. Tarihi"
            alignment="left"
            data-type="date"
            format="dd/MM/yyyy"
          />
          <DxColumn
            width="150px"
            data-field="DURUM"
            caption="DURUM"
            alignment="left"
            cell-template="durumStatus"
          />

          <template #durumStatus="{ data }">
            <div>
              <span v-if="data.data.DURUM == 0" class="flex items-center px-2 py-1 rounded">
                <div class="h-3 w-3 rounded-full mr-2 bg-warning"></div>Onay Bekliyor
              </span>
              <span v-if="data.data.DURUM == 1" class="flex items-center px-2 py-1 rounded">
                <div class="h-3 w-3 rounded-full mr-2 bg-success"></div>Onaylı
              </span>

              <span v-if="data.data.DURUM == 5" class="flex items-center px-2 py-1 rounded">
                <div class="h-3 w-3 rounded-full mr-2 bg-danger"></div>İptal
              </span>
              <span v-if="data.data.DURUM == 4" class="flex items-center px-2 py-1 rounded">
                <div class="h-3 w-3 rounded-full mr-2 bg-warning"></div>Fiyat Bekliyor
              </span>
            </div>
          </template>
          <DxColumn
            width="120px"
            caption="İşlemler"
            alignment="left"
            :allow-editing="false"
            cell-template="duzenleSatir"
          />
          <template #duzenleSatir="{ data }">
            <div
              class="vx-row"
              style="margin: auto; width: 120px; float: left"
              v-if="data.data.DURUM==0"
            >
              <vs-button
                size="small"
                alignment="cener"
                color="success"
                @click="detay(data.data)"
                icon-pack="feather"
                icon="icon-check"
              >Onayla</vs-button>
            </div>
          </template>
        </DxDataGrid>
      </div>
    </div>
    <vs-popup class="holamundo" title="Detay" height="auto" :active.sync="popupDetay">
      <div class="vx-row">
        <div class="vx-col w-full lg:w-4/12">
          <img :src="seciliSatir.LINK" style="max-height:400px" />
        </div>
        <div class="vx-col w-full lg:w-2/12"></div>
        <div class="vx-col w-full lg:w-6/12">
          <div class="vx-row">
            <div class="vx-col w-full">
              <vs-card>
                <div class="vx-row">
                  <div class="vx-col w-full">
                    <h5>
                      <b>Ürün Adı:</b>
                      {{seciliSatir.AD}}
                    </h5>
                  </div>
                </div>
                <div class="vx-row" style="margin-top:10px">
                  <div class="vx-col w-full">
                    <h5>
                      <b>Ürün Kod:</b>
                      {{seciliSatir.KOD}}
                    </h5>
                  </div>
                </div>
                <div class="vx-row" style="margin-top:10px">
                  <div class="vx-col w-full">
                    <h5>
                      <b>Eski Fiyat:</b>
                      {{seciliSatir.PREPRICE}}
                    </h5>
                  </div>
                </div>
                <div class="vx-row" style="margin-top:10px">
                  <div class="vx-col w-full">
                    <h5>
                      <b>Yeni Fiyat:</b>
                      {{seciliSatir.PRICE}}
                    </h5>
                  </div>
                </div>
                <div class="vx-row" style="margin-top:10px">
                  <div class="vx-col w-full">
                    <h5>
                      <b>Para Birimi:</b>
                      {{seciliSatir.PRICEUNIT}}
                    </h5>
                  </div>
                </div>
                <div class="vx-row" style="margin-top:10px">
                  <div class="vx-col w-full">
                    <h5>
                      <b>Başlangıç Tarihi:</b>
                      {{seciliSatir.KRI_TARIH_1}}
                    </h5>
                  </div>
                </div>
                <div class="vx-row" style="margin-top:10px">
                  <div class="vx-col w-full">
                    <h5>
                      <b>Bitiş Tarihi:</b>
                      {{seciliSatir.KRI_TARIH_2}}
                    </h5>
                  </div>
                </div>
              </vs-card>
            </div>
          </div>
        </div>
      </div>
      <div class="vx-row">
        <div class="vx-col w-full lg:w-8/12"></div>
        <div class="vx-col w-full lg:w-4/12">
          <vs-button class="w-full" color="success" @click="fiyatOnayla()">Onayla</vs-button>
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
  DxAsyncRule
} from "devextreme-vue/validator";
import vSelect from "vue-select";

function checkImage(element) {
  return new Promise((resolve, reject) => {
    let img = new Image();
    img.src = element.LINK;

    img.onload = function() {
      // Resim varsa
      resolve(true);
    };

    img.onerror = function() {
      // Resim yoksa
      reject(false);
    };
  });
}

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
      kriterler1: {},
      musteriler: [],
      kriterler: {
        barkod: "",
        kodAdSource: {}
      },
      options: [],
      secilenMusteri: null,
      popupDetay: false,
      seciliSatir: ""
    };
  },

  methods: {
    async fiyatOnayla() {
      if (
        this.seciliSatir.KRI_TARIH_1 == "" ||
        this.seciliSatir.KRI_TARIH_1 == null
      ) {
        notify("Fiyat Başlangıç Tarihi Boş Olamaz..!", "error", 3000);
        return;
      }
      if (
        this.seciliSatir.KRI_TARIH_2 == "" ||
        this.seciliSatir.KRI_TARIH_2 == null
      ) {
        notify("Fiyat Bitiş Tarihi Boş Olamaz..!", "error", 3000);
        return;
      }

      this.$vs.loading();
      var jsonmodel = {
        MUSTERIADI: this.seciliSatir.MUSTERIADI,
        MUSTERIKODU: this.seciliSatir.MUSTERIKOD,
        KOD: this.seciliSatir.KOD,
        PREPRICE: this.seciliSatir.PREPRICE,
        PRICE: this.seciliSatir.PRICE,
        PRICEUNIT: this.seciliSatir.PRICEUNIT,
        KRI_TARIH_1: this.seciliSatir.KRI_TARIH_1,
        KRI_TARIH_2: this.seciliSatir.KRI_TARIH_2,
        TRNUM: this.seciliSatir.TRNUM,
        EVRAKNO: this.seciliSatir.EVRAKNO,
        DURUM: 3
      };

      var jsonconvert = JSON.stringify(jsonmodel);
      var request = {
        FunctionName: "d7kRun",
        MacroName: "D7KSUP007",
        JsonParams: jsonconvert,
        MacroKey: "FiyatListesiOlustur"
      };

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

            this.dataSource.store().remove(this.seciliSatir.ID);
            this.dataSource.reload();
            this.$vs.loading.close();
            this.popupDetay = false;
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
    async detay(element) {
      try {
        await checkImage(element);
      } catch (error) {
        // Resim yoksa Hata alıp durur.
        notify(
          "Ürünün Resmi Yok. Onaylama İşlemi Yapamazsınız.",
          "error",
          3000
        );
        return false;
      }

      this.seciliSatir = element;
      this.popupDetay = true;
    },

    async Listele() {
      this.dataSource = new DataSource({
        store: new ArrayStore({
          data: null,
          key: "ID"
        })
      });

      this.$vs.loading();

      this.kriterler1 = {
        queryKey: "MusterininFiyatListesiSatirlari"
      };

      await this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then(async response => {
          if (response.status == 200) {
            this.$vs.notify({
              color: "success",
              title: "Başarılı",
              text: "İşlem Başarılı"
            });

            var satirlar = JSON.parse(response.data.data.dataJson);
            satirlar.forEach(or => {
              or.LINK =
                "https://document.d7ksuper.com/Dokuman/linkal/ucantay/" +
                or.KOD.substring(0, 8) +
                ".png";
              this.dataSource
                .store()
                .insert(or)
                .then(() => this.dataSource.reload());
            });

            this.$vs.loading.close();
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
    /* klavyeden select işlemi için metod */
    async getStatus() {
      this.statusler = [
        { KOD: "0", AD: "Onay Bekliyor" },
        { KOD: "1", AD: "Onaylı" },
        { KOD: "5", AD: "İptal" },
        { KOD: "9", AD: "Tümü" }
      ];
      this.krtstatus = this.krtstatus = this.statusler.filter(
        s => s.KOD == "9"
      )[0].KOD;
    },
    async getParaBirimleri() {
      if (this.parabirimleri == null) {
        this.kriterler1 = {
          metin1: "GECOUST",
          metin2: "*PUNIT",
          queryKey: "DinamikGrupDataGetir"
        };
        var response = await this.$http.post(
          "v1/Dynamic/GetQueryReplaceData",
          this.kriterler1
        );

        if (response !== null) {
          this.parabirimleri = JSON.parse(response.data.data.dataJson);
        }
      }
    }
  },
  created() {
    this.getParaBirimleri();
    this.getStatus();
  }
};
</script>


<style lang="scss">
@import "@/assets/scss/vuexy/pages/profile.scss";
</style>
