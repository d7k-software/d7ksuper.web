<template>
  <div id="kombine-satis-siparisi-page">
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
                  @click="IlkEvrakaGit"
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
                  @click="SonEvrakaGit"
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
                  @click="BirOncekiEvrakaGit"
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
                  @click="BirSonrakiEvrakaGit"
                ></vs-button>
              </div>
            </div>
          </div>
          <div class="vx-col w-full sm:w-6/12">
            <div class="vx-row" style>
              <div
                class="vx-col w-full lg:w-12/12"
                style="padding-left: 3px; padding-right: 3px"
              >
                <vs-button
                  ref="loadableButton"
                  id="button-with-loading"
                  color="success"
                  class="w-full vs-con-loading__container"
                  size="small"
                  style="height: 83px; padding: 0"
                  @click="ongoruKaydet()"
                  :disabled="OTOSP1E.EVRAKNO == ''"
                >
                  <feather-icon icon="SaveIcon"></feather-icon>
                  <br />Kaydet
                </vs-button>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div class="vx-col w-full sm:w-1/12">
        <div class="vx-col w-full sm:w-6/12">
          <div class="vx-row" style>
            <div
              class="vx-col w-full lg:w-12/12"
              style="padding-left: 3px; padding-right: 3px"
            >
              <vs-button
                color="rgb(79,167,245)"
                class="w-full"
                size="small"
                style="height: 83px; padding: 0"
                @click="openAddressPopUp"
                :disabled="OTOSP1E.EVRAKNO == ''"
              >
                <feather-icon icon="MapPinIcon"></feather-icon>
                <br />Adres Seç
              </vs-button>
            </div>
          </div>
        </div>
      </div>
      <div class="vx-col w-full sm:w-9/12 kombine-form-col">
        <div class="vx-row kombine-kriter-row" style="margin: 0 !important">
          <div class="vx-col w-full lg:w-2/12 kombine-kriter-field">
            <label class="kriter-label">Öngörü No</label>
            <div class="kriter-input-wrap kriter-input-wrap--readonly">
              <vs-input
                disabled
                class="w-full kriter-input"
                v-model="OTOSP1E.EVRAKNO"
              />
            </div>
          </div>
          <div class="vx-col w-full lg:w-2/12 kombine-kriter-field">
            <label class="kriter-label">Tarih</label>
            <div class="kriter-input-wrap kriter-input-wrap--readonly">
              <vs-input
                disabled
                class="w-full kriter-input"
                v-model="OTOSP1E.TARIHG"
              />
            </div>
          </div>
          <div class="vx-col w-full lg:w-8/12 kombine-kriter-field">
            <label
              class="kriter-label"
              :class="{ 'kriter-label-error': isKriterLabelError('secilenMusteri') }"
              >Müşteri</label
            >
            <div class="kriter-input-wrap kriter-input-wrap--readonly">
              <vs-input
                disabled
                class="w-full kriter-input"
                :value="secilenMusteri ? secilenMusteri.AD : ''"
              />
            </div>
          </div>
        </div>
      </div>
    </div>

    <div
      ref="gridWrapper"
      class="kombine-table-scroll vs-con-loading__container"
      id="div-with-loading"
      :style="{ height: gridHeight + 'px' }"
    >
      <table class="w-full mt-2" v-if="allRows.length > 0">
        <tr>
          <th>Stok Kodu</th>
          <th>Stok Adı</th>
          <th style="width: 70px">Paket İçeriği</th>
          <th style="width: 70px">Nest Kodu</th>
          <th>Stok Miktar</th>
          <th v-for="(address, index) in selectedAddressList" :key="index">
            {{ address.AD }}
          </th>

          <th v-if="selectedAddressList.length > 0">Kalan Miktar</th>
        </tr>
        <tr v-for="(row, index) in allRows" :key="index">
          <td>
            {{ row.KOD }}
          </td>
          <td>
            {{ row.AD }}
          </td>
          <td>
            <input
              @input="updateValue($event, row, 'PAKET_ICERIGI')"
              @blur="formatOnBlur($event, row, 'PAKET_ICERIGI')"
              class="addressUnit"
              :value="formattedValue(row, 'PAKET_ICERIGI')"
              style="width: 70px"
            />
          </td>
          <td>
            <input
              @focus="selectText"
              class="addressUnit"
              type="text"
              v-model="allRows[index].NEST_KODU"
              style="width: 70px"
            />
          </td>
          <td>
            {{ row.SF_MIKTAR.toLocaleString("tr-TR") }}
          </td>
          <td
            v-for="(colAdress, indexRow) in row.ADRES"
            :key="indexRow"
            class="addressCol"
          >
            <input
              @focus="selectText"
              class="addressUnit"
              type="text"
              @input="updateValue($event, row, 'MIKTAR', indexRow)"
              @blur="formatOnBlur($event, row, 'MIKTAR', indexRow)"
              :value="formattedValue(row, 'MIKTAR', indexRow)"
            />
            <!-- <input
            @focus="selectText"
            class="addressUnit"
            type="text"
            @input="updateValue($event, row, 'MIKTAR', indexRow)"
            @blur="formatOnBlur($event, row, 'MIKTAR', indexRow)"
            :value="formattedValue(row, 'MIKTAR', indexRow)"
            /> -->
          </td>

          <td v-if="row.ADRES && row.ADRES.length > 0">
            {{
              row.ADRES
                ? calc(row.ADRES, row.SF_MIKTAR).toLocaleString("tr-TR")
                : ""
            }}
          </td>
        </tr>
      </table>
    </div>
    <vs-popup
      class="holamundo w-100"
      title="Adres Seç"
      :active.sync="addressPopUp"
    >
      <transition name="collapse">
        <div class="w-full flex justify-center" v-if="collapseAdress">
          <div class="flex w-3/5 flex-col gap-y-2">
            <vs-input
              label-placeholder="Adres Adı"
              v-model="address.name"
              class="w-full"
              :danger="!address.name.length > 0"
              danger-text="Eksik Bilgi"
              val-icon-danger="icon-x"
              val-icon-pack="feather"
            />
            <vs-input
              label-placeholder="DC kodu"
              v-model="address.dc"
              class="w-full"
              :danger="!address.dc.length > 0"
              danger-text="Eksik Bilgi"
              val-icon-danger="icon-x"
              val-icon-pack="feather"
            />
            <vs-textarea
              counter="50"
              label="Açık Adres"
              v-model="address.description"
              @input="checkMaxLength"
            />
          </div>
        </div>
      </transition>
      <div class="w-full flex justify-center mb-5">
        <vs-button
          color="danger"
          class="w-3/5"
          type="gradient"
          :icon="collapseAdress ? 'save' : 'add_circle'"
          :disabled="getDisabled()"
          @click="updateAdress"
          >{{ collapseAdress ? "Kaydet" : "Adres Ekle" }}</vs-button
        >
      </div>
      <div class="w-full flex justify-center mb-5">
        <vs-input class="inputx" placeholder="Ara.." />
      </div>
      <div
        class="rounded-lg flex flex-row w-full justify-center items-center relative mb-2"
        v-for="(address, index) in addressList"
        :key="index"
        style="
          background-color: #8080801c;
          box-shadow: rgb(0 0 0 / 10%) 0px 0px 9px 0px inset;
        "
      >
        <vs-button
          color="dark"
          type="border"
          class="w-3/5 mb-5 mt-5 text-left"
          @click="addAddress(address, address.SIPEVRAKNO)"
          :style="isActive(address)"
        >
          <div class="font-bold mb-3 underline-offset-1">
            Adres Adı :
            <span class="underline">
              {{ address.AD }}
            </span>
          </div>
          <div class="mb-3">
            <span class="font-bold"> Adress : </span>

            <span class="font-medium italic">
              {{ address.ADRES_1 }}
            </span>
          </div>
          <div class="font-bold">
            DC <span class="italic">#{{ address.DC }}</span>
          </div>
        </vs-button>
        <div class="flex flex-column mb-8 gap-y-2 ml-2">
          <vs-button
            class="flex absolute p-0 mt-5"
            color="warning"
            type="gradient"
            icon-pack="feather"
            icon="icon-edit"
            style="height: 35%; width: 40px; top: 0px"
            @click="editAdress(address)"
          >
          </vs-button>
          <vs-button
            class="flex absolute mb-5 p-0"
            style="height: 35%; width: 40px; bottom: 0px"
            color="danger"
            @click="activeOrPassiveAddress(address)"
            type="gradient"
            icon-pack="feather"
            icon="icon-minus"
          >
          </vs-button>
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
import {
  setupContentAreaHeight,
  teardownContentAreaHeight,
  updateContentHeight,
} from "../dinamicviewer/dinamicContentHeight";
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
import contextMenu from "../ui-elements/MixingMenu";
export default {
  props: ["url", "comp"],
  mixins: [contextMenu],
  directives: {
    formatNumber: {
      bind(el, binding, vnode) {
        const formatValue = (value) => {
          // Sadece sayı karakterlerini kabul et
          let numericValue = value.replace(/[^0-9]/g, "");

          // Boşsa geri dön
          if (!numericValue) return "";

          // Türk formatında sayı oluşturma
          return numericValue.replace(/\B(?=(\d{3})+(?!\d))/g, ".");
        };

        const parseValue = (value) => {
          // Formatlanmış değerden sayıyı ayıkla
          return value.replace(/\D/g, "");
        };

        // Input olayında, değeri formatla ve modelin doğrudan etkilenmesini sağla
        el.addEventListener("input", (event) => {
          // Formatlama işlemi
          const formattedValue = formatValue(event.target.value);
          // Formatlanmış değeri göster
          el.value = formattedValue;
          // Modeli güncelle
          vnode.componentInstance.$emit("input", parseValue(formattedValue));
        });

        // Kullanıcı inputtan çıkarken formatlanmış değeri göster
        el.addEventListener("blur", () => {
          const rawValue = parseValue(el.value);
          // Formatlanmış değeri göster
          el.value = formatValue(rawValue);
          // Modeli güncelle
          vnode.componentInstance.$emit("input", rawValue);
        });
      },
    },
  },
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
      collapseAdress: false,
      address: {
        evrakno: "",
        name: "",
        description: "",
        dc: "",
      },
      allRows: [],
      selectedAddressList: [],
      addressPopUp: false,
      addressList: [],
      pageSizes: [50, 100, 200, 500],
      gridHeight: 400,
      kriterShowErrors: false,
      kriterInvalidFields: [],
      dataSource: new DataSource({
        store: new ArrayStore({
          data: null,
          key: "ID",
        }),
      }),
      talepSource: new DataSource({
        store: new ArrayStore({
          data: null,
          key: "ID",
        }),
      }),
      seciliTalepler: [],
      talepPopup: false,
      popupAdd: false,
      silPopup: false,
      OTOSP1E: {
        EVRAKNO: "",
        TARIH: "",
        TARIHG: "",
        CH_KODU: "",
        CH_KODU_AD: "",
        ACIKLAMA: "",
        SIPLEILGILINOTLAR_2: "",
        SIPIALAN: "",
        SIPIVEREN: "",
        PRICEUNIT: "",
        KUR: 0,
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
          TALEPARTNO: "",
        },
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
        kodAdSource: {},
      },
      options: [],
      languages: lang,
      secilenMusteri: null,
      secilenUrun: null,
      secilenSipiAlan: null,
      selectedItemKeys: [],
      selectionChanged: (data) => {
        this.selectedItemKeys = data.selectedRowKeys;
      },
    };
  },

  methods: {
    updateGridHeight() {
      updateContentHeight(this, "gridWrapper", "gridHeight");
    },
    hasMusteriKriter(value) {
      return (
        value != null &&
        value !== "" &&
        value.KOD &&
        String(value.KOD).trim() !== ""
      );
    },
    isKriterEmpty(field) {
      if (field === "secilenMusteri") {
        return !this.hasMusteriKriter(this.secilenMusteri);
      }
      return false;
    },
    isKriterLabelError(field) {
      if (!this.kriterShowErrors || !this.kriterInvalidFields.includes(field)) {
        return false;
      }
      return this.isKriterEmpty(field);
    },
    getKaydetRequiredKriterler() {
      return ["secilenMusteri"];
    },
    validateKaydetKriterler() {
      this.kriterShowErrors = true;
      this.kriterInvalidFields = this.getKaydetRequiredKriterler().filter(
        (field) => this.isKriterEmpty(field)
      );
      return this.kriterInvalidFields.length === 0;
    },
    editAdress(adres) {
      this.collapseAdress = true;
      this.address.name = adres.AD;
      this.address.dc = adres.DC;
      this.address.description = adres.ADRES_1;
      this.address.evrakno = adres.EVRAKNO;
    },
    updateValue(event, row, field, indexRow = null) {
      // Kullanıcının girdiği değeri sadece rakamlardan oluşacak şekilde filtrele
      const value = event.target.value.replace(/[^0-9]/g, "");
      // `row` nesnesinin belirli bir `field` değerini güncelle
      if (indexRow == null) {
        this.$set(this.allRows, this.allRows.indexOf(row), {
          ...row,
          [field]: Number(value),
        });
      } else {
        this.$set(this.allRows[this.allRows.indexOf(row)].ADRES, indexRow, {
          ...row.ADRES[indexRow],
          [field]: Number(value),
        });
      }
    },
    formatOnBlur(event, row, field, indexRow = null) {
      const value = event.target.value.replace(/[^0-9]/g, "");
      event.target.value = this.formatValue(value);
    },
    formattedValue(row, field, indexRow = null) {
      if (indexRow == null) {
        const value = row[field] || "";
        return this.formatValue(value);
      } else {
        const value = row.ADRES[indexRow][field] || "";
        return this.formatValue(value);
      }
    },
    formatValue(value) {
      const stringValue = String(value);

      if (stringValue) {
        return stringValue.replace(/\B(?=(\d{3})+(?!\d))/g, ".");
      }

      return 0;
    },

    async ongoruKaydet() {
      if (!this.validateKaydetKriterler()) {
        notify("Lütfen Önce Evrak Seçiniz", "error", 1500);
        return;
      }
      this.$vs.loading({
        background: this.backgroundLoading,
        color: this.colorLoading,
        container: "#button-with-loading",
        scale: 0.45,
      });
      this.$vs.loading({
        container: "#div-with-loading",
        scale: 1,
      });
      var jsonmodel = {
        EVRAKNO: this.OTOSP1E.EVRAKNO,
        CHCODE: this.secilenMusteri.KOD,
        SATIRLAR: this.allRows,
      };

      var jsonconvert = JSON.stringify(jsonmodel);

      var request = {
        FunctionName: "d7kRun",
        MacroName: "D7KSUP007",
        JsonParams: jsonconvert,
        MacroKey: "KombineSatisSiparisiOlustur",
      };
      this.$http
        .post("Com/RunMacroWithAuth", request)
        .then(async (response) => {
          await this.EvrakYukle(jsonmodel.EVRAKNO);
          this.$vs.loading.close("#div-with-loading > .con-vs-loading");
          this.$vs.loading.close("#button-with-loading > .con-vs-loading");
        })
        .catch((err) => {
          this.$vs.loading.close("#div-with-loading > .con-vs-loading");
          this.$vs.loading.close("#button-with-loading > .con-vs-loading");
        });
    },
    getDisabled() {
      if (this.collapseAdress) {
        if (
          this.address.description.length < 1 ||
          this.address.name.length < 1 ||
          this.address.dc.length < 1
        ) {
          return true;
        } else {
          return false;
        }
      } else {
        return false;
      }
    },
    checkMaxLength() {
      if (this.address.description.length > 50) {
        this.address.description = this.address.description.slice(0, 50);
      }
    },
    async activeOrPassiveAddress(address) {
      address.AKTIF_PASIF == "*"
        ? (address.AKTIF_PASIF = "")
        : (address.AKTIF_PASIF = "*");
      address.NAME2 = address.DC;
      address.CHCODE = this.secilenMusteri.KOD;

      var jsonconvert = JSON.stringify(address);

      var request = {
        FunctionName: "d7kRun",
        MacroName: "D7KSUP007",
        JsonParams: jsonconvert,
        MacroKey: "AdresKartiOlustur",
      };
      await this.$http
        .post("Com/RunMacroWithAuth", request)
        .then((response) => {
          this.fetchAddress();
        })
        .catch((err) => {});
    },
    async updateAdress() {
      if (this.collapseAdress) {
        if (this.address.name !== "" && this.address.description !== "") {
          var jsonmodel = {
            EVRAKNO: this.address.evrakno || "",
            AD: this.address.name,
            NAME2: this.address.dc,
            CHCODE: this.secilenMusteri.KOD,
            ADRES_1: this.address.description,
            AKTIF_PASIF: "1",
          };
          var jsonconvert = JSON.stringify(jsonmodel);

          var request = {
            FunctionName: "d7kRun",
            MacroName: "D7KSUP007",
            JsonParams: jsonconvert,
            MacroKey: "AdresKartiOlustur",
          };

          await this.$http
            .post("Com/RunMacroWithAuth", request)
            .then((response) => {
              this.fetchAddress();
              this.address.name = "";
              this.address.dc = "";
              this.address.description = "";
              this.collapseAdress = false;
            })
            .catch((err) => {});
        } else {
          this.address.error = true;
        }
      } else {
        this.collapseAdress = true;
      }
    },
    selectText(event) {
      event.target.select();
    },
    addAddress(adres, sipNo) {
      let address = adres;
      this.$set(address, "MIKTAR", 0);
      this.$set(address, "SIPEVRAKNO", "");
      this.$set(address, "SIPARIS_TRNUM", "");

      if (
        !this.selectedAddressList.find(
          (adres) => address.EVRAKNO == adres.EVRAKNO
        )
      ) {
        this.selectedAddressList.push(address);

        this.allRows.forEach((row) => {
          if (row.ADRES) {
            row.ADRES.push({ ...address });
          } else {
            this.$set(row, "ADRES", [JSON.parse(JSON.stringify(address))]);
          }
        });
      } else {
        var kriterler2 = {
          ModulName: "STOK40",
          DocNo: sipNo,
        };

        var request = {
          FunctionName: "d7kRun",
          MacroName: "D7KSUP007",
          JsonParams: JSON.stringify(kriterler2),
          MacroKey: "EvrakSil",
        };
        this.$http
          .post("Com/RunMacroWithAuth", request)
          .then((response) => {
            this.selectedAddressList = this.selectedAddressList.filter(
              (selectedAddress) => selectedAddress.EVRAKNO !== adres.EVRAKNO
            );
            this.allRows = this.allRows.map((rows) => {
              return {
                ...rows,
                ADRES: rows.ADRES.filter(
                  (rowAdres) => rowAdres.EVRAKNO !== adres.EVRAKNO
                ),
              };
            });
          })
          .catch();
      }
      this.addressPopUp = false;

      notify("Adres Eklendi", "success", 1000);
      this.$nextTick(() => this.updateGridHeight());
    },
    openAddressPopUp() {
      if (this.secilenMusteri && this.secilenMusteri.KOD) {
        this.address.name = "";
        this.address.dc = "";
        this.address.description = "";
        this.collapseAdress = false;
        this.addressPopUp = !this.addressPopUp;
      } else {
        notify("Lütfen Önce Evrak Seçiniz", "error", 1500);
      }
    },
    async fetchAddress() {
      if (this.secilenMusteri && this.secilenMusteri.KOD) {
        var kriterler1 = {
          metin1: this.secilenMusteri.KOD,
          queryKey: "CarininAdresKartlari",
        };
        await this.$http
          .post("v1/Dynamic/GetQueryReplaceData", kriterler1)
          .then((response) => {
            this.addressList = JSON.parse(response.data.data.dataJson);
          });
      }
    },
    async closePopup() {
      this.silPopup = false;
    },
    async removeTip(e) {
      var silinecek = e.data;
      if (silinecek.KAPANAN > 0) {
        notify("Sipariş Satırında İrsaliye Girişi Yapılmış..!", "error", 2222);
        return;
      } else {
        this.dataSource.store()._array.forEach((key) => {
          this.dataSource.store().remove(silinecek.ID);
        });
        this.dataSource.reload();
      }
    },
    async musteriCikis() {
      this.OTOSP1E.CH_KODU = this.secilenMusteri.KOD;
      this.OTOSP1E.CH_KODU_AD = this.secilenMusteri.AD;
      this.OTOSP1E.PRICEUNIT = this.secilenMusteri.PRICEUNIT;
      var tarih =
        this.OTOSP1E.TARIH == ""
          ? moment(new Date()).format("YYYY/MM/DD")
          : this.OTOSP1E.TARIH;

      this.kuruBul(tarih, this.OTOSP1E.PRICEUNIT);
    },
    async kuruBul(tarih, parabirimi) {
      //console.log(tarih, parabirimi);
      var kriterler1 = {
        metin1: tarih,
        metin2: parabirimi,
        queryKey: "BuGununKurunuGetir",
      };
      await this.$http
        .post("v1/Dynamic/GetQueryReplaceData", kriterler1)
        .then((response) => {
          var degerT = JSON.parse(response.data.data.dataJson);
          this.OTOSP1E.KUR = degerT[0].KUR;
        });
    },
    async sipVerenCikis() {
      this.OTOSP1E.SIPIALAN = this.secilenSipiAlan.AD;
    },

    async secilenleriEkle() {
      this.seciliTalepler.forEach((s) => {
        this.dataSource.store().insert({
          ACIKKAPALI: "A",
          KOD: s.KOD,
          AD: s.AD,
          SF_MIKTAR: s.BAKIYE,
          SF_SF_UNIT: s.BIRIM,
          OR_FIYAT: 0,
          KUR: this.OTOSP1E.KUR,
          PRICEUNIT: this.OTOSP1E.PRICEUNIT,
          RTESTARIH: this.formatDate(new Date()),
          TALEPARTNO: s.ARTNO,
          EVRAKNO: this.OTOSP1E.EVRAKNO,
          OR_TUTAR: 0,
          TL_TUTAR: 0,
          NOTE0: "",
          TRNUM: "",
          SRNUM: "",
          KAPANAN: 0,
        });
      });
      this.dataSource.reload();
      this.talepPopup = false;
    },
    async satirstatuSec(data) {
      //console.log(data, "geldi");
    },
    onSelectionChanged({ selectedRowKeys, selectedRowsData }) {
      this.seciliTalepler = selectedRowsData;
    },
    parabirimDegis() {
      this.dataSource.store()._array.forEach((s) => {
        s.PRICEUNIT = this.OTOSP1E.PRICEUNIT;
      });
    },
    kurCikis() {
      this.dataSource.store()._array.forEach((s) => {
        s.KUR = this.OTOSP1E.KUR;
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

    async getParaBirimleri() {
      if (this.parabirimleri == null) {
        this.kriterler1 = {
          metin1: "GECOUST",
          metin2: "*PUNIT",
          queryKey: "DinamikGrupDataGetir",
        };
        var response = await this.$http.post(
          "v1/Dynamic/GetQueryReplaceData",
          this.kriterler1
        );

        if (response !== null) {
          this.parabirimleri = JSON.parse(response.data.data.dataJson);
        }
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
        queryKey: "UrunkodAdSource",
      };
      this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then((res) => {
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
        queryKey: "Pers00AdSource",
      };
      this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then((res) => {
          vm.sipialanlar = JSON.parse(res.data.data.dataJson);
          loading(false);
        });
    },
    async yeniSiparis() {
      this.EkranTemizle();
    },
    async kaydet() {
      if (
        this.OTOSP1E.CH_KODU == "" ||
        this.OTOSP1E.CH_KODU_AD == "" ||
        this.OTOSP1E.CH_KODU == null ||
        this.OTOSP1E.CH_KODU_AD == null
      ) {
        notify("Tedarikçi Seçimi Boş Olamaz!", "error", 2222);
        return;
      }
      if (
        this.OTOSP1E.KUR == "" ||
        this.OTOSP1E.KUR == null ||
        this.OTOSP1E.KUR == 0
      ) {
        notify("Kur bilgisi Giriniz !", "error", 2222);
        return;
      }
      if (this.OTOSP1E.PRICEUNIT == "" || this.OTOSP1E.PRICEUNIT == null) {
        notify("Lütfen Para Birimi Seçiniz!", "error", 2222);
        return;
      }

      var satirdata = this.dataSource.store()._array;
      for (let i = 0; i < satirdata.length; i++) {
        const satir = satirdata[i];
        if (satir.SF_MIKTAR == 0 || satir.SF_MIKTAR < 0) {
          notify("Sipariş Miktarı Sıfır Olamaz!", "error", 2000);
          return;
        }

        if (satir.RTESTARIH == "" || satir.RTESTARIH == null) {
          notify("Tarih Boş Olamaz!", "error", 2000);
          return;
        }
      }

      const req = [];
      satirdata.forEach((or) => {
        const reqItem = {
          EVRAKNO: or.EVRAKNO,
          ACIKKAPALI: or.ACIKKAPALI,
          KOD: or.KOD,
          AD: or.AD,
          SF_MIKTAR: or.SF_MIKTAR,
          SF_SF_UNIT: or.SF_SF_UNIT,
          OR_FIYAT: or.OR_FIYAT,
          OR_TUTAR: or.OR_TUTAR,
          TL_TUTAR: or.TL_TUTAR,
          KUR: or.KUR,
          PRICEUNIT: or.PRICEUNIT,
          TALEPARTNO: or.TALEPARTNO,
          RTESTARIH: or.RTESTARIH,
          TRNUM: or.TRNUM,
          SRNUM: or.SRNUM,
          NOTE0: or.NOTE0,
          ID: or.ID,
        };
        req.push(reqItem);
      });
      if (this.OTOSP1E.ACIKLAMA == undefined) {
        this.OTOSP1E.ACIKLAMA = " ";
      }
      if (this.OTOSP1E.SIPLEILGILINOTLAR_2 == undefined) {
        this.OTOSP1E.SIPLEILGILINOTLAR_2 = " ";
      }
      if (this.OTOSP1E.SIPIALAN == undefined) {
        this.OTOSP1E.SIPIALAN = " ";
      }
      // console.log(req); this.seciliSatir.SIPARIS_NO == null ? "" : this.seciliSatir.SIPARIS_NO
      var jsonmodel = {
        EVRAKNO: this.OTOSP1E.EVRAKNO,
        MUSTERIKODU: this.OTOSP1E.CH_KODU,
        ACIKLAMA: this.OTOSP1E.ACIKLAMA == "" ? " " : this.OTOSP1E.ACIKLAMA,
        TARIH: this.OTOSP1E.TARIH,
        CH_KODU: this.OTOSP1E.CH_KODU,
        CH_KODU_AD: this.OTOSP1E.CH_KODU_AD,
        PRICEUNIT: this.OTOSP1E.PRICEUNIT,
        KUR: this.OTOSP1E.KUR,
        data: req,
      };
      var jsonconvert = JSON.stringify(jsonmodel);

      var request = {
        FunctionName: "d7kRun",
        MacroName: "D7KSUP007",
        JsonParams: jsonconvert,
        MacroKey: "OngoruSiparisiOlustur",
      };

      this.$vs.loading();
      var response0 = await this.$http.post("Com/RunMacroWithAuth", request);
      this.$vs.loading.close();
      var response = JSON.parse(response0.data.data);
      //console.log(response);
      this.$vs.loading.close();
      if (response == null) {
        this.$vs.loading.close();
        this.$vs.dialog({
          color: "danger",
          title: "Hata",
          text: "Evrak İşlenirken Hata Oluştu.!",
          acceptText: "Kapat",
          accept: null,
        });
        return;
      }

      if (response.result == false) {
        this.$vs.loading.close();
        this.$vs.dialog({
          color: "danger",
          title: "Hata",
          text: response.message,
          acceptText: "Kapat",
          accept: null,
        });
      } else {
        this.$vs.loading.close();
        this.$vs.dialog({
          color: "success",
          title: "Başarılı",
          text: "İşlem Başarılı Bir Şekilde Gerçekleştirildi",
          acceptText: "Kapat",
          accept: null,
        });
        this.EvrakYukle(response.data, "");
      }
    },
    async EvrakSil() {
      var satirdata = this.dataSource.store()._array;
      for (let i = 0; i < satirdata.length; i++) {
        const satir = satirdata[i];
        if (satir.KAPANAN > 0) {
          this.$vs.dialog({
            color: "danger",
            title: "Hata",
            text: "Evrak Silinemez. Sipariş Satırında İrsaliye Girişi Yapılmış..!",
            acceptText: "Kapat",
            accept: async () => {
              this.closePopup();
            },
          });
          return;
        }
      }

      this.oncekievrakno = this.OTOSP1E.EVRAKNO;
      var kriterler2 = {
        ModulName: "OTOSP1",
        DocNo: this.OTOSP1E.EVRAKNO,
      };
      var request = {
        FunctionName: "d7kRun",
        MacroName: "D7KSUP007",
        JsonParams: JSON.stringify(kriterler2),
        MacroKey: "EvrakSil",
      };
      this.$vs.loading();
      var response0 = await this.$http.post("Com/RunMacroWithAuth", request);
      var response = JSON.parse(response0.data.data);
      this.$vs.loading.close();
      if (response.result == false) {
        this.$vs.dialog({
          color: "danger",
          title: "Hata",
          text: response.message,
          acceptText: "Kapat",
          accept: null,
        });
      } else {
        this.EkranTemizle();
        this.closePopup();
      }
    },
    async EkranTemizle() {
      this.OTOSP1E.EVRAKNO = "";
      this.secilenMusteri = {
        AD: "",
        KOD: "",
        PRICEUNIT: "",
      };
      this.OTOSP1E.ACIKLAMA = "";
      this.OTOSP1E.SIPLEILGILINOTLAR_2 = "";
      this.secilenSipiAlan = {
        AD: "",
        KOD: "",
      };
      this.OTOSP1E.SIPIVEREN = "";
      this.OTOSP1E.TARIH = "";
      this.OTOSP1E.TARIHG = "";
      this.OTOSP1E.KUR = 0;
      this.OTOSP1E.PRICEUNIT = null;
      this.OTOSP1E.CH_KODU = "";
      this.OTOSP1E.CH_KODU_AD = "";
      this.OTOSP1E.SIPIALAN = "";

      this.dataSource = new DataSource({
        store: new ArrayStore({
          data: null,
          key: "ID",
        }),
      });
      this.allRows = [];
      this.selectedAddressList = [];
      this.kriterShowErrors = false;
      this.kriterInvalidFields = [];
      this.$nextTick(() => this.updateGridHeight());
    },
    async IlkEvrakaGit() {
      this.EvrakYukle("", "ilkevrak");
    },
    async SonEvrakaGit() {
      this.EvrakYukle("", "sonevrak");
    },
    async BirOncekiEvrakaGit() {
      var evrakno = this.OTOSP1E.EVRAKNO;
      if (this.OTOSP1E.EVRAKNO == "") {
        evrakno = this.oncekievrakno;
      }
      this.EvrakYukle(evrakno, "bironceki");
    },
    async BirSonrakiEvrakaGit() {
      var evrakno = this.OTOSP1E.EVRAKNO;
      if (this.OTOSP1E.EVRAKNO == "") {
        evrakno = this.oncekievrakno;
      }
      this.EvrakYukle(evrakno, "birsonraki");
    },
    async EvrakYukle(evrakno, islem) {
      this.EkranTemizle();
      this.dataSource = new DataSource({
        store: new ArrayStore({
          data: null,
          key: "ID",
        }),
      });

      if (islem == "sonevrak") {
        this.kriterler1 = {
          metin1: "OTOSP1E",
          queryKey: "SonEvrakNoGetir",
        };
        var response = await this.$http.post(
          "v1/Dynamic/GetQueryReplaceData",
          this.kriterler1
        );
        var deger = JSON.parse(response.data.data.dataJson);
        if (deger.length > 0) {
          this.OTOSP1E.EVRAKNO = (
            "          " + deger[0].EVRAKNO.trim()
          ).substr(-10);
        }
      } else if (islem == "ilkevrak") {
        this.kriterler1 = {
          metin1: "OTOSP1E",
          queryKey: "IlkEvrakNoGetir",
        };
        var response = await this.$http.post(
          "v1/Dynamic/GetQueryReplaceData",
          this.kriterler1
        );
        var deger = JSON.parse(response.data.data.dataJson);
        if (deger.length > 0) {
          this.OTOSP1E.EVRAKNO = (
            "          " + deger[0].EVRAKNO.trim()
          ).substr(-10);
        }
      } else if (islem == "bironceki") {
        this.kriterler1 = {
          metin1: "OTOSP1E WHERE",
          metin2: evrakno,
          queryKey: "BirOncekiEvrakNoGetir",
        };
        var response = await this.$http.post(
          "v1/Dynamic/GetQueryReplaceData",
          this.kriterler1
        );
        var deger = JSON.parse(response.data.data.dataJson);
        if (deger.length > 0) {
          this.OTOSP1E.EVRAKNO = (
            "          " + deger[0].EVRAKNO.trim()
          ).substr(-10);
        }
      } else if (islem == "birsonraki") {
        this.kriterler1 = {
          metin1: "OTOSP1E WHERE",
          metin2: evrakno,
          queryKey: "BirSonrakiEvrakNoGetir",
        };
        var response = await this.$http.post(
          "v1/Dynamic/GetQueryReplaceData",
          this.kriterler1
        );
        var deger = JSON.parse(response.data.data.dataJson);
        if (deger.length > 0) {
          this.OTOSP1E.EVRAKNO = (
            "          " + deger[0].EVRAKNO.trim()
          ).substr(-10);
        }
      } else if (islem == "") {
        this.OTOSP1E.EVRAKNO = ("          " + evrakno).substr(-10);
      }

      if (evrakno != "" && this.OTOSP1E.EVRAKNO == "") {
        this.OTOSP1E.EVRAKNO = evrakno;
      }

      if (this.OTOSP1E.EVRAKNO != "") {
        this.kriterler1 = {
          metin1: this.OTOSP1E.EVRAKNO,
          queryKey: "OTOSP1EOngoruEvrakGetir",
        };

        await this.$http
          .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
          .then(async (response) => {
            this.$vs.loading.close();
            if (response.status == 200) {
              var evrak = JSON.parse(response.data.data.dataJson);

              this.secilenMusteri = {
                AD: evrak[0].MUSTERIKODU_AD,
                KOD: evrak[0].MUSTERIKODU,
              };
              this.secilenSipiAlan = {
                AD: evrak[0].SIPIALAN,
                KOD: evrak[0].SIPIALAN,
              };
              this.OTOSP1E.SIPIVEREN = evrak[0].SIPIVEREN;
              this.OTOSP1E.SIPIALAN = evrak[0].SIPIALAN;
              // console.log(evrak[0]);
              this.OTOSP1E.TARIH = evrak[0].TARIH;
              this.OTOSP1E.TARIHG = moment(evrak[0].TARIH).format("DD/MM/YYYY");
              this.OTOSP1E.PRICEUNIT = evrak[0].PRICEUNIT;
              this.OTOSP1E.KUR = evrak[0].KUR;
              this.OTOSP1E.ACIKLAMA = evrak[0].ACIKLAMA;
              this.OTOSP1E.SIPLEILGILINOTLAR_2 = evrak[0].SIPLEILGILINOTLAR_2;
              this.OTOSP1E.CH_KODU = evrak[0].CH_KODU;
              this.OTOSP1E.CH_KODU_AD = evrak[0].CH_KODU_AD;

              var kriterler1 = {
                metin1: this.OTOSP1E.EVRAKNO,
                queryKey: "OTOSP1tOngoruSatirlariGetir",
              };

              await this.$http
                .post("v1/Dynamic/GetQueryReplaceData", kriterler1)
                .then(async (resX) => {
                  this.allRows = JSON.parse(resX.data.data.dataJson);

                  // seçili adresler için sorgu
                  var kriterler = {
                    metin1: this.OTOSP1E.EVRAKNO,
                    queryKey: "KombineSatisSiparisiEvrakBilgileri",
                  };

                  this.selectedAddressList = await this.$http
                    .post("v1/Dynamic/GetQueryReplaceData", kriterler)
                    .then((address) => {
                      address = JSON.parse(address.data.data.dataJson);
                      address.forEach((ad) => {
                        this.$set(ad, "MIKTAR", 0);
                      });
                      return address;
                    });
                  this.selectedAddressList.forEach((adres) => {
                    this.addressList.forEach((address) => {
                      if (address.EVRAKNO == adres.EVRAKNO) {
                        address.SIPEVRAKNO = adres.SIPEVRAKNO;
                      }
                    });
                  });
                  // seçili adresler için sorgu

                  this.allRows.forEach((row) => {
                    this.$set(
                      row,
                      "ADRES",
                      JSON.parse(JSON.stringify(this.selectedAddressList))
                    );

                    if (!row.PAKET_ICERIGI) {
                      this.$set(row, "PAKET_ICERIGI", 0);
                      this.$set(row, "NEST_KODU", "");
                    }
                  });

                  // seçili adresler için sorgu
                  var kriterler = {
                    metin1: this.OTOSP1E.EVRAKNO,
                    queryKey: "KombineSatisSiparisiSatirBilgileri",
                  };

                  await this.$http
                    .post("v1/Dynamic/GetQueryReplaceData", kriterler)
                    .then((addressRow) => {
                      addressRow = JSON.parse(addressRow.data.data.dataJson);
                      this.allRows.forEach((siparisSatir) => {
                        addressRow.forEach((row) => {
                          if (row.ONGORU_TRNUM == siparisSatir.TRNUM) {
                            siparisSatir.ADRES = Object.values(
                              siparisSatir.ADRES
                            );
                            siparisSatir.ADRES.forEach((siparisAdres) => {
                              if (siparisAdres.SIPEVRAKNO == row.SIPEVRAKNO) {
                                const miktar = row.MIKTAR;

                                siparisAdres.MIKTAR = miktar;
                              }
                            });
                          }
                        });
                      });
                    });
                  // seçili adresler için sorgu

                  this.$nextTick(() => this.updateGridHeight());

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
                  // this.$vs.notify({
                  //   title: "Hata",
                  //   text: er.response.data.Message,
                  //   color: "red",
                  //   position: "top-center",
                  // });
                  console.log(er);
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
      yaziciServisi.evrakSec(this.OTOSP1E.EVRAKNO, this.comp.key, this.$http);
    },
    async satirEkle() {
      this.popupAdd = true;
    },
    // yeni satır ürün eklediği yer
    async popupUrunGoster() {
      this.dataSource
        .store()
        .insert({
          ACIKKAPALI: "A",
          KOD: this.secilenUrun.KOD,
          AD: this.secilenUrun.AD,
          SF_MIKTAR: 0,
          SF_SF_UNIT: this.secilenUrun.IUNIT,
          OR_FIYAT: 0,
          KUR: this.OTOSP1E.KUR,
          PRICEUNIT: this.OTOSP1E.PRICEUNIT,
          RTESTARIH: this.formatDate(new Date()),
          TALEPARTNO: "",
          EVRAKNO: this.OTOSP1E.EVRAKNO,
          OR_TUTAR: 0,
          TL_TUTAR: 0,
          NOTE0: "",
          TRNUM: "",
          SRNUM: "",
          KAPANAN: 0,
        })
        .then(() => this.dataSource.reload());
      this.popupAdd = false;
    },
    formatDate(newDate) {
      return moment(newDate).format("YYYY/MM/DD");
    },
    async evrakYazdir() {
      // console.log(this.OTOSP1E);
      // console.log(this.dataSource.store()._array);
    },
  },
  created() {
    this.getParaBirimleri();
    var self = this;
    emitter.on("EvragiYukleSTOK46", function (evrakno) {
      self.EvrakYukle(evrakno, "");
    });
  },
  watch: {
    secilenMusteri() {
      this.fetchAddress();
    },
  },
  mounted() {
    setupContentAreaHeight(this, "gridWrapper", "gridHeight");
    this.$nextTick(() => this.updateGridHeight());
  },
  beforeDestroy() {
    teardownContentAreaHeight(this);
  },
  computed: {
    isActive() {
      return (address) => {
        if (
          this.selectedAddressList.find(
            (selectedAddress) => selectedAddress.EVRAKNO == address.EVRAKNO
          )
        ) {
          return "background-color:black!important;color:white";
        } else {
          return "background-color:white!important;color:black";
        }
      };
    },
    calc() {
      return (adres, miktar) => {
        let kalan = miktar;
        adres.forEach((address) => {
          kalan = kalan - address.MIKTAR;
        });
        return kalan;
      };
    },
  },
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

#kombine-satis-siparisi-page {
  --kriter-field-height: 36px;
}

#kombine-satis-siparisi-page .kombine-form-col {
  min-width: 0;
}

#kombine-satis-siparisi-page .kombine-kriter-field {
  min-width: 0;
}

#kombine-satis-siparisi-page .kombine-kriter-row {
  margin-left: -4px;
  margin-right: -4px;
  margin-bottom: 0;
}

#kombine-satis-siparisi-page .kombine-kriter-row > .vx-col {
  padding-left: 4px;
  padding-right: 4px;
}

#kombine-satis-siparisi-page .kombine-table-scroll {
  overflow: auto;
  width: 100%;
}

#kombine-satis-siparisi-page .kriter-label {
  display: block;
  margin: 0 0 2px 0;
  padding: 0;
  line-height: 1.2;
  font-size: 0.85rem;
}

#kombine-satis-siparisi-page .kriter-label-error {
  color: #ea5455 !important;
}

#kombine-satis-siparisi-page .kriter-input-wrap {
  position: relative;
  min-height: var(--kriter-field-height);
}

#kombine-satis-siparisi-page .kriter-input-wrap--readonly .vs-con-input,
#kombine-satis-siparisi-page .kriter-input-wrap--readonly .vs-con-input-label {
  width: 100%;
  margin-bottom: 0 !important;
}

#kombine-satis-siparisi-page .kriter-input-wrap--readonly .vs-input--input {
  height: var(--kriter-field-height) !important;
  min-height: var(--kriter-field-height) !important;
  padding-top: 0 !important;
  padding-bottom: 0 !important;
  line-height: var(--kriter-field-height) !important;
  font-size: 14px !important;
  border-radius: 4px;
  box-sizing: border-box;
}

#kombine-satis-siparisi-page .kriter-input-wrap .vs-con-input,
#kombine-satis-siparisi-page .kriter-input-wrap .vs-con-input-label,
#kombine-satis-siparisi-page .vs-con-input.kriter-input,
#kombine-satis-siparisi-page .vs-con-input-label.kriter-input {
  width: 100%;
  margin-bottom: 0 !important;
}

#kombine-satis-siparisi-page .kriter-input-wrap .kriter-input .vs-input--input,
#kombine-satis-siparisi-page .vs-input.kriter-input .vs-input--input {
  height: var(--kriter-field-height) !important;
  min-height: var(--kriter-field-height) !important;
  padding-top: 0 !important;
  padding-bottom: 0 !important;
  padding-left: 9px !important;
  padding-right: 9px !important;
  line-height: var(--kriter-field-height) !important;
  font-size: 14px !important;
  border-radius: 4px;
  box-sizing: border-box;
}

#kombine-satis-siparisi-page .ColumnsColor {
  background-color: #f8f8ff;
}

#kombine-satis-siparisi-page table tr:nth-child(even) {
  background-color: #e6f7ff;
}

#kombine-satis-siparisi-page .addressCol {
  background-color: rgb(139 142 227 / 12%);
}
</style>
<style scoped>
.addressUnit {
  border: none;
  outline: none;
  color: #838383;
  padding: 5px 2px;
  border: 1px solid rgba(184, 183, 183, 0);
}

.addressUnit:focus {
  border: 1px solid rgb(184, 183, 183);
  border-radius: 5px;
}

.options {
  padding: 20px;
  margin-top: 20px;
  background-color: rgba(191, 191, 191, 0.15);
}

.ColumnsAutomatic {
  background-color: gray;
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

.dropdown {
  position: relative;
  display: inline-block;
}

.dropdown-content {
  display: none;
  position: absolute;
  z-index: 1;
}

.dropdown-content a {
  text-decoration: none;
  display: block;
}

.dropdown:hover .dropdown-content {
  display: block;
}

th,
td {
  padding: 1em;
}

td:not(:last-child) {
  border-right: 1pt solid #00000026;
}

table {
  border-collapse: collapse;
}

tr:not(:last-child) {
  border-bottom: 1pt solid #00000026;
}

.custom-notify {
  z-index: 54000;
}

table input {
  background-color: transparent;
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

.options {
  padding: 20px;
  background-color: rgba(191, 191, 191, 0.15);
}

.caption {
  font-size: 18px;
  font-weight: 500;
}

.option {
  width: 33%;
  display: inline-block;
}

.collapse-enter,
.collapse-leave-to {
  max-height: 0px;
}

.collapse-enter-to,
.collapse-leave {
  max-height: 1000px;
}

.collapse-enter-active {
  transition: all ease 1s;
}

.collapse-leave-active {
  transition: all 0.1s;
}
</style>
