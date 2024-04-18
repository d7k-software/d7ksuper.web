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
          <div class="vx-col w-full lg:w-4/12">
            <label>Sipariş No</label>
            <vs-input disabled class="w-full" v-model="STOK40E.EVRAKNO" />
          </div>
          <div class="vx-col w-full lg:w-2/12">
            <vs-button
              color="success"
              icon="icon-list"
              icon-pack="feather"
              class="w-full"
              style="margin-top:19px"
              @click="sipGetir()"
            ></vs-button>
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
          <div class="vx-col sm:w-5/12 w-full">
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
          <div class="vx-col sm:w-5/12 w-full">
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
          <div class="vx-col sm:w-2/12 w-full">
            <div class="vx-row mt-4">
              <div class="vx-col w-full">
                <vs-input
                  label="Tartım Sonucu"
                  v-if="masaustu == true"
                  disabled
                  v-model="tartimSonucu"
                  color="danger"
                  class="w-full"
                ></vs-input>
              </div>
            </div>
            <div class="vx-row mt-2">
              <div class="vx-col w-full">
                <vs-button
                  v-if="masaustu == true"
                  color="danger"
                  class="w-full"
                  @click="tart()"
                >Tart</vs-button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <div class="vx-row" style="margin-top: 10px !important">
      <div class="vx-col w-full">
        <DxDataGrid
          id="gridContainer"
          :data-source="dataSource"
          :columns="columns"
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
            :allow-updating="false"
            :allow-adding="false"
            :allow-deleting="false"
            mode="cell"
          />
          <DxColumnFixing :enabled="true" />
          <DxPaging :enabled="false" />
          <DxStateStoring
            :enabled="true"
            type="custom"
            storage-key="storage"
            :customSave="saveLayout"
          />

          <template #KartTemplate="{ data }">
            <div class="flex flex-wrap">
              <div class="vx-row">
                <div class="vx-col w-full sm:w-6/12">
                  <vx-tooltip text="Üretim Bildir" position="top">
                    <vs-button
                      color="danger"
                      @click="urtBildir(data.data)"
                      style="
                padding: 0.2rem 2rem !important;
                padding-left: 0px !important;
                width: 40px;
              "
                    >
                      <vs-avatar style="height: 100%" icon-pack="feather" icon="icon-plus" />
                    </vs-button>
                  </vx-tooltip>
                </div>
                <div class="vx-col w-full sm:w-6/12">
                  <vx-tooltip text="Yazdır" position="top">
                    <vs-button
                      color="success"
                      @click="yazdir(data.data)"
                      style="
                padding: 0.2rem 2rem !important;
                padding-left: 0px !important;
                width: 40px;
              "
                    >
                      <vs-avatar style="height: 100%" icon-pack="feather" icon="icon-printer" />
                    </vs-button>
                  </vx-tooltip>
                </div>
              </div>
            </div>
          </template>
        </DxDataGrid>
      </div>
    </div>

    <vs-popup class="holamundo" title="Üretim Bildirim Ekranı" :active.sync="popupAdd">
      <div class="vx-row">
        <div class="vx-col w-full lg:w-6/12">
          <label>Ürün Deposu</label>
          <vs-select autocomplete class="selectExample" v-model="urunDepo" width="100%">
            <vs-select-item
              :key="index"
              :value="item"
              :text="item.KOD + ' - ' + item.AD"
              v-for="(item, index) in urundepolar"
            />
          </vs-select>
        </div>
        <div class="vx-col w-full lg:w-6/12">
          <label>İmalat Depolar</label>
          <vs-select autocomplete class="selectExample" v-model="imalatDepo" width="100%">
            <vs-select-item
              :key="index"
              :value="item"
              :text="item.KOD + ' - ' + item.AD"
              v-for="(item, index) in imalatdepolar"
            />
          </vs-select>
        </div>
      </div>
      <div class="vx-row" style="margin-top:10px">
        <div class="vx-col w-full lg:w-12/12">
          <div class="vx-row">
            <div class="vx-col w-full lg:w-4/12">
              <vs-input disabled v-model="selectedRow.KOD" label="Ürün Kod" class="w-full" />
            </div>
            <div class="vx-col w-full lg:w-8/12">
              <vs-input disabled v-model="selectedRow.AD" label="Ürün Ad" class="w-full" />
            </div>
          </div>
        </div>
        <!-- Sonradan Devreye Sokulacak -->
        <!-- <div class="vx-col w-full lg:w-3/12">
          <vs-button
            color="success"
            style="margin-top:18px"
            icon-pack="feather"
            icon="icon-plus"
            class="lg:w-full"
            @click="urunDeger()"
          >Listele</vs-button>
        </div>-->
      </div>

      <div class="vx-row" style="margin-top: 10px">
        <div class="vx-col w-full lg:w-3/12">
          <vs-input
            type="number"
            :disabled="masaustu==true"
            v-model="request.paketMiktar"
            label="Paket Miktarı"
          />
        </div>
        <div class="vx-col lg:w-3/12">
          <vs-input type="number" v-model="request.paketIcerikMiktar" label="Paket İçerik Miktarı" />
        </div>
        <div class="vx-col lg:w-3/12">
          <vs-input type="number" v-model="toplamMik" disabled label="Toplam Miktar" />
        </div>
        <div class="vx-col lg:w-3/12">
          <vs-input v-model="selectedRow.SF_SF_UNIT" disabled label="Birim" />
        </div>
      </div>

      <!-- source alanı  Şimdilik Devre Dışı-->
      <!-- <div class="vx-row" style="margin-top: 15px !important">
        <div class="vx-col w-full">
          <DxDataGrid
            :data-source="uretimSource"
            :show-row-lines="true"
            :show-borders="true"
            :column-auto-width="true"
            height="400px"
          >
            <DxPager
              :show-page-size-selector="true"
              :allowed-page-sizes="pageSizes"
              :show-info="true"
            />
            <DxExport :enabled="false" :allow-export-selected-data="true" />
            <DxPaging :enabled="true" />
            <DxHeaderFilter :visible="false" />
            <DxFilterRow :visible="false" />
            <DxFilterPanel :visible="false" />
            <DxEditing
              :allow-updating="false"
              :allow-adding="false"
              mode="cell"
              :allow-deleting="false"
              :use-icons="true"
            />
            <DxGroupPanel :visible="false" />
            <DxGrouping :auto-expand-all="false" />

            <DxColumn data-field="ID" caption="ID" :visible="false" />
            <DxColumn data-field="BOMREC_KAYNAKCODE" caption="Hammadde Kod" alignment="left" />

            <DxColumn data-field="AD" caption="Hammadde Adı" alignment="left" />
            <DxColumn
              data-field="KAYNAK0"
              caption="Hammadde Miktarı"
              alignment="right"
              :allow-editing="false"
              format="#,##0.00"
            />
            <DxColumn
              data-field="MAMULMIKTAR"
              caption="İhtiyaç Miktarı"
              alignment="right"
              :allow-editing="false"
            />
            <DxColumn
              data-field="SF_MIKTAR"
              caption="Stok Miktarı"
              alignment="right"
              :allow-editing="false"
              format="#,##0.00"
            />
            <DxColumn data-field="IUNIT" caption="BİRİM" alignment="left" :allow-editing="false" />
          </DxDataGrid>
        </div>
      </div>-->
      <!-- ekleme alanı  -->

      <div class="vx-row" style="margin-top: 30px">
        <div class="vx-col lg:w-4/12">
          <vs-select
            autocomplete
            label="Vardiya"
            class="w-full"
            v-model="seciliVardiya"
            :options="vardiyalar"
            v-if="vardiyaZorunlu == 'EVET'"
          >
            <vs-select-item
              :key="index"
              :value="item.AD"
              :text="item.AD"
              v-for="(item, index) in vardiyalar"
            />
          </vs-select>
        </div>
        <div class="vx-col lg:w-4/12"></div>
        <div class="vx-col lg:w-4/12">
          <vs-button
            color="success"
            style="margin-bottom: 10px;float right !important"
            icon-pack="feather"
            icon="icon-plus"
            class="w-full mt-5"
            @click="urtKaydet()"
          >Kaydet</vs-button>
        </div>
      </div>
    </vs-popup>

    <vs-popup
      fullscreen
      title="Sipariş Seç"
      :active.sync="siparisSecPopup"
      style="z-index: 9 !important"
    >
      <div class="vx-row" style="z-index: 9 !important">
        <div class="vx-col w-full" style="z-index: 9 !important">
          <DxDataGrid
            id="gridContainer"
            :data-source="ListSource"
            :show-borders="true"
            :remote-operations="false"
            :column-min-width="100"
            :selected-row-keys="selectedItemKeys"
            :show-row-lines="true"
            :word-wrap-enabled="true"
          >
            <DxEditing :allow-adding="false" mode="cell" :use-icons="true" />

            <DxPager :show-page-size-selector="true" allowed-page-sizes="20" :show-info="true" />
            <DxHeaderFilter :visible="false" style="z-index: 11 !important" />
            <DxFilterRow :visible="true" style="z-index: 11 !important" />
            <DxFilterPanel :visible="false" style="z-index: 11 !important" />
            <DxColumn data-field="ID" caption="ID" :visible="false" />

            <DxColumn
              data-field="EVRAKNO"
              caption="Evrak Numarası"
              :allow-editing="false"
              :visible="true"
            />
            <DxColumn
              data-field="MUSTERIKODU"
              caption="Müşteri Kodu"
              :allow-editing="false"
              :visible="true"
            />
            <DxColumn
              data-field="MUSTERIKODU_AD"
              caption="Müşteri Adı"
              :allow-editing="false"
              :visible="true"
            />
            <DxColumn
              data-field="CHSIPNO"
              caption="Müşterini Sip. No"
              :allow-editing="false"
              :visible="true"
            />
            <DxColumn
              data-field="TARIH"
              caption="Tarih"
              data-type="date"
              format="dd/MM/yyyy"
              :allow-editing="false"
              :visible="true"
            />
            <DxColumn :width="120" :fixed="true" fixedPosition="right" cellTemplate="template"></DxColumn>

            <template #template="{ data }">
              <div class="vx-row">
                <div class="vx-col lg:w-6/12">
                  <vs-button
                    style="
                  padding: 0.15rem 2rem !important;
                  padding-left: 0px !important;
                  width: 40px;
                "
                    color="success"
                    @click="siparisAc(data.data)"
                  >
                    <vx-tooltip text="Sipariş Aç" style="text-align: center; margin: auto">
                      <vs-avatar style="height: 100%" icon-pack="feather" icon="icon-check" />
                    </vx-tooltip>
                  </vs-button>
                </div>
                <div class="vx-col lg:w-6/12">
                  <vs-button
                    style="
                  padding: 0.1rem 2rem !important;
                  padding-left: 0px !important;
                  width: 40px;
                "
                    color="warning"
                    @click="siparisDetay(data.data)"
                  >
                    <vx-tooltip text="Sipariş Detay" style="text-align: center; margin: auto">
                      <vs-avatar style="height: 100%" icon-pack="feather" icon="icon-eye" />
                    </vx-tooltip>
                  </vs-button>
                </div>
              </div>
            </template>
          </DxDataGrid>
        </div>
      </div>
    </vs-popup>
    <vs-popup
      fullscreen
      title="Sipariş Detay"
      :active.sync="detayPopup"
      style="z-index: 90 !important;background-color:grey;"
    >
      <div class="vx-row" style="z-index: 90 !important">
        <div class="vx-col w-full" style="z-index: 90 !important">
          <DxDataGrid
            id="gridContainer"
            :data-source="DetaySource"
            :show-borders="true"
            :remote-operations="false"
            :column-min-width="100"
            :selected-row-keys="selectedItemKeys"
            :show-row-lines="true"
            :word-wrap-enabled="true"
          >
            <DxEditing :allow-adding="false" mode="cell" :use-icons="true" />

            <DxPager :show-page-size-selector="true" allowed-page-sizes="20" :show-info="true" />
            <DxHeaderFilter :visible="true" />
            <DxFilterRow :visible="true" />
            <DxFilterPanel :visible="true" />
            <DxColumn
              :width="150"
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
              :allow-editing="false"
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
            <DxColumn
              :width="120"
              data-field="KAPANAN"
              caption="Sevk Miktar"
              alignment="right"
              format="#,##0.###"
              data-type="number"
              :allow-editing="false"
            ></DxColumn>
            <DxColumn
              :width="120"
              data-field="URTMIKTAR"
              caption="Üretim Miktarı"
              alignment="right"
              format="#,##0.###"
              data-type="number"
              :allow-editing="false"
            ></DxColumn>
            <DxColumn
              cssClass="ColumnsColor"
              :width="120"
              data-field="URETIMBAKIYE"
              caption="Üretim Bakiye"
              alignment="right"
              format="#,##0.###"
              data-type="number"
            ></DxColumn>
            <DxColumn
              cssClass="ColumnsColor"
              :width="120"
              data-field="SEVKBAKIYE"
              caption="Sevk Bakiye"
              alignment="right"
              format="#,##0.###"
              data-type="number"
            ></DxColumn>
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
      ListSource: new DataSource({
        store: new ArrayStore({
          data: null,
          key: "ID"
        })
      }),
      DetaySource: new DataSource({
        store: new ArrayStore({
          data: null,
          key: "ID"
        })
      }),
      columns: [
        {
          visibleIndex: 0,
          caption: "ID",
          dataField: "ID",
          dataType: "string",
          visible: false
        },
        {
          visibleIndex: 1,
          id: "statu",
          alignment: "center",
          caption: "A/K",
          dataField: "ACIKKAPALI",
          dataType: "string",
          visible: true,
          width: "100px"
        },
        {
          visibleIndex: 2,
          caption: "Stok Kodu",
          dataField: "KOD",
          dataType: "string",
          visible: true,
          width: "100px"
        },
        {
          visibleIndex: 3,
          caption: "Stok Adı",
          dataField: "AD",
          dataType: "string",
          visible: true
        },
        {
          visibleIndex: 4,
          caption: "Açıklama",
          dataField: "NOTE0",
          dataType: "string",
          visible: true
        },
        {
          visibleIndex: 5,
          cssClass: "ColumnsColor",
          caption: "Miktar",
          dataField: "SF_MIKTAR",
          format: "#,##0.###",
          dataType: "number",
          visible: true,
          width: "120px"
        },
        {
          visibleIndex: 6,
          cssClass: "ColumnsColor",
          caption: "Sevk Miktar",
          dataField: "KAPANAN",
          format: "#,##0.###",
          dataType: "number",
          visible: true,
          width: "120px"
        },
        {
          visibleIndex: 7,
          cssClass: "ColumnsColor",
          caption: "Üretim Miktarı",
          dataField: "URTMIKTAR",
          format: "#,##0.###",
          dataType: "number",
          visible: true,
          width: "120px"
        },
        {
          visibleIndex: 8,
          cssClass: "ColumnsColor",
          caption: "Üretim Bakiye",
          dataField: "URETIMBAKIYE",
          format: "#,##0.###",
          dataType: "number",
          visible: true,
          width: "120px"
        },
        {
          visibleIndex: 9,
          cssClass: "ColumnsColor",
          caption: "Sevk Bakiye",
          dataField: "SEVKBAKIYE",
          format: "#,##0.###",
          dataType: "number",
          visible: true,
          width: "120px"
        },
        {
          visibleIndex: 10,
          caption: "Birim",
          dataField: "SF_SF_UNIT",
          dataType: "string",
          visible: true,
          width: "60px"
        },
        {
          visibleIndex: 11,
          dataField: "ACTION_CARIKART",
          caption: "İşlemler",
          dataType: "string",
          width: 140,
          visible: true,
          fixed: true,
          fixedPosition: "right",
          cellTemplate: "KartTemplate"
        }
      ],
      seciliTalepler: [],
      detayPopup: false,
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
      secilenMusteri: {
        AD: "",
        KOD: ""
      },
      secilenUrun: null,
      secilenSipiAlan: null,
      selectedItemKeys: [],
      selectionChanged: data => {
        this.selectedItemKeys = data.selectedRowKeys;
      },
      uretimSource: new DataSource({
        store: new ArrayStore({
          data: null,
          key: "ID"
        })
      }),
      urunDepo: "",
      urundepolar: [],
      imalatDepo: "",
      imalatdepolar: [],
      request: {
        paketMiktar: "",
        paketIcerikMiktar: "",
        toplamMiktar: ""
      },
      selectedRow: "",
      popupAdd: false,
      siparisSecPopup: false,
      vardiyaZorunlu: "",
      seciliVardiya: "",
      vardiyalar: [],
      masaustu: false,
      tartimSonucu: ""
    };
  },
  computed: {
    toplamMik() {
      this.request.toplamMiktar =
        this.request.paketIcerikMiktar * this.request.paketMiktar;

      if (this.request.toplamMiktar > 0) {
        this.hesapMethod();
      }

      return this.request.toplamMiktar;
    }
  },
  created() {
    this.initTable();
    this.imalatdepolariGetir();
    this.urundepolariGetir();
    this.vardiyaSecimvarmi();
    this.vardiyalariGetir();
    var self = this;
    var evrakNo = "";
    emitter.on("EvragiYukleSTOK46", function(evrakNo) {
      self.EvrakYukle(evrakNo, "");
    });
    etiketServisi.evrakSec(
      "",
      "GetStok20E",
      "GetStok20T",
      "",
      "GetStok20T",
      "pasif",
      ""
    );

    // Tartım için ???
    const urlParams = new URLSearchParams(window.location.search);
    const masaustu = urlParams.get("Masaustu");
    if (masaustu === "Evet") {
      this.masaustu = true;
    }
  },
  mounted() {
    window.chrome.webview.addEventListener("message", this.iframeEvent, false);
  },
  methods: {
    iframeEvent(event) {
      if (
        event.data &&
        typeof event.data === "string" &&
        event.data.includes("TART_SONUC")
      ) {
        var parts = event.data.split("|");
        if (parts.length > 1) {
          var cevap = parts[1];
          this.tartimSonucu = cevap;
          console.log("Tartım sonucu:", this.tartimSonucu);
        }
      }
    },
    async tart() {
      try {
        window.chrome.webview.postMessage("TART|");
      } catch {}
    },
    async vardiyalariGetir() {
      this.kriterler1 = {
        queryKey: "SiparisUretimBildirimiVardiyalar"
      };
      var response = await this.$http.post(
        "v1/Dynamic/GetQueryReplaceData",
        this.kriterler1
      );
      this.vardiyalar = JSON.parse(response.data.data.dataJson);
    },
    async vardiyaSecimvarmi() {
      var userData = JSON.parse(localStorage.getItem("UserData"));
      var customerIdCode = userData.companies[0].customerId;
      this.$http
        .get("v1/User/GetComponentSettings?Id=" + customerIdCode)
        .then(cevapYetkisi => {
          var yetkiKontrol = cevapYetkisi.data.data;

          yetkiKontrol.forEach(or => {
            if (or.key == "VardiyaSecimiZorunlumu") {
              if (or.value == "Evet") {
                this.vardiyaZorunlu = "EVET";
              } else {
                this.vardiyaZorunlu = "";
              }
            }
          });
        });

      return;
    },
    async siparisDetay(data) {
      this.DetaySource = new DataSource({
        store: new ArrayStore({
          data: null,
          key: "ID"
        })
      });
      var kriterler1 = {
        metin1: data.EVRAKNO,
        queryKey: "SiparisUretimBildirimiSatirlar"
      };
      await this.$http
        .post("v1/Dynamic/GetQueryReplaceData", kriterler1)
        .then(resX => {
          var degerT = JSON.parse(resX.data.data.dataJson);

          degerT.forEach(or => {
            this.DetaySource.store()
              .insert(or)
              .then(() => this.DetaySource.reload());
          });
          this.detayPopup = true;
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
    },
    async siparisAc(data) {
      this.siparisSecPopup = false;
      var evrakno = data.EVRAKNO;
      if (data.EVRAKNO == "") {
        evrakno = data.EVRAKNO;
      }

      this.EvrakYukle(evrakno, "");
      // Sorgudan gelen datayı popup içinden seçip aldım.
    },

    async sipGetir() {
      this.ListSource = new DataSource({
        store: new ArrayStore({
          data: null,
          key: "ID"
        })
      });
      this.kriterler1 = {
        queryKey: "UretimSiparisGetirDoldur"
      };

      await this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then(resX => {
          var degerT = JSON.parse(resX.data.data.dataJson);

          degerT.forEach(or => {
            this.ListSource.store()
              .insert(or)
              .then(() => this.ListSource.reload());
          });
          this.siparisSecPopup = true;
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
    },
    hesapMethod() {
      for (var i = 0; i < this.uretimSource.store()._array.length; i++) {
        var hesap =
          this.request.toplamMiktar *
          this.uretimSource.store()._array[i].KAYNAK0;

        this.uretimSource.store()._array[i].MAMULMIKTAR = hesap.toFixed(2);
      }
      this.uretimSource.reload();
    },
    async urtKaydet() {
      if (this.vardiyaZorunlu == "EVET") {
        if (this.seciliVardiya == "") {
          notify("Lütfen vardiya seçiniz..!", "error", 2000);
          return;
        }
      }
      if (this.urunDepo == "" || this.urunDepo == null) {
        notify("Depo Seçimi Boş Olamaz..", "error", 2000);
        return;
      }
      if (this.imalatDepo == "" || this.imalatDepo == null) {
        notify("Depo Seçimi Boş Olamaz..", "error", 2000);
        return;
      }
      if (
        this.request.paketMiktar == 0 ||
        this.request.paketMiktar == null ||
        this.request.paketMiktar == ""
      ) {
        notify("Paket Miktar Kontrol Ediniz..", "error", 2000);
        return;
      }
      if (
        this.request.paketIcerikMiktar == 0 ||
        this.request.paketIcerikMiktar == null ||
        this.request.paketIcerikMiktar == ""
      ) {
        notify("Paket İçerik Miktar Kontrol Ediniz..", "error", 2000);
        return;
      }
      if (
        this.request.toplamMiktar == 0 ||
        this.request.toplamMiktar == null ||
        this.request.toplamMiktar == ""
      ) {
        notify("Toplam Miktar Kontrol Ediniz..", "error", 2000);
        return;
      }

      var jsonmodel = {
        EVRAKNO: this.selectedRow.EVRAKNO,
        AD: this.selectedRow.AD,
        KOD: this.selectedRow.KOD,
        PAKETMIKTAR: this.request.paketMiktar,
        PAKETICERIKMIKTAR: this.request.paketIcerikMiktar,
        TOPLAMMIKTAR: this.toplamMik,
        IUNIT: this.selectedRow.IUNIT,
        AMBCODE: this.urunDepo.KOD,
        IMALATAMBCODE: this.imalatDepo.KOD,
        ARTNO: this.selectedRow.EVRAKNO + this.selectedRow.TRNUM,
        VARDIYA: this.seciliVardiya
      };

      var jsonconvert = JSON.stringify(jsonmodel);

      var request = {
        FunctionName: "d7kRun",
        MacroName: "D7KSUP007",
        JsonParams: jsonconvert,
        MacroKey: "SiparisUretimBildirimOlustur"
      };

      this.$vs.loading();
      var response0 = await this.$http.post("Com/RunMacroWithAuth", request);
      this.$vs.loading.close();
      var response = JSON.parse(response0.data.data);
      this.$vs.loading.close();
      if (response == null) {
        this.$vs.loading.close();
        this.$vs.dialog({
          color: "danger",
          title: "Hata",
          text: "Evrak İşlenirken Hata Oluştu.!",
          acceptText: "Kapat",
          accept: null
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
          accept: null
        });
      } else {
        this.$vs.loading.close();
        this.$vs.dialog({
          color: "success",
          title: "Başarılı",
          text: "İşlem Başarılı Bir Şekilde Gerçekleştirildi",
          acceptText: "Kapat",
          accept: null
        });
        this.tartimSonucu = "";
        var kriterler1 = {
          metin1: this.selectedRow.EVRAKNO,
          queryKey: "SiparisUretimBildirimiSatirlar"
        };
        await this.$http
          .post("v1/Dynamic/GetQueryReplaceData", kriterler1)
          .then(resX => {
            this.dataSource = new DataSource({
              store: new ArrayStore({
                data: null,
                key: "ID"
              })
            });

            var degerT = JSON.parse(resX.data.data.dataJson);

            degerT.forEach(or => {
              this.dataSource
                .store()
                .insert(or)
                .then(() => this.dataSource.reload());
            });
            this.urtKaydetYazdir(response.data);
            this.popupAdd = false;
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
    },
    async urtKaydetYazdir(evrakNo) {
      etiketServisi.evrakSec(
        evrakNo,
        "GetStok20E",
        "GetStok20T",
        "",
        "GetStok20T",
        "pasif",
        ""
      );
      emitter.emit("EvrakGoruntuleAc", evrakNo.trim());
    },
    async urunDeger() {
      console.log(this.selectedRow);
    },
    async urtBildir(data) {
      this.selectedRow = data;
      if (this.masaustu == true) {
        this.request.paketMiktar = 1;
        if (this.tartimSonucu == "" || this.tartimSonucu == null) {
          notify("Önce Tartım Yapmalısınız!!!", "error", 2000);
          return;
        }
        this.request.paketIcerikMiktar = this.tartimSonucu;
        this.seciliVardiya = "";
        this.popupAdd = true;
      } else {
        this.selectedRow = data;
        this.popupAdd = true;
        this.request.paketMiktar = 0;
        this.request.paketIcerikMiktar = 0;
        this.seciliVardiya = "";
      }
    },
    async yazdir(data) {
      var artNo = data.EVRAKNO + data.TRNUM;
      var evrakNo = data.EVRAKNO;

      etiketServisi.evrakSec(
        "",
        "SiparisUretimBildirimiGetStok20E",
        "GetStok20T",
        "",
        "GetStok20T",
        "pasif",
        artNo
      );
      emitter.emit("EvrakGoruntuleAc", evrakNo.trim());
    },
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
        this.$vs.loading();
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
                queryKey: "SiparisUretimBildirimiSatirlar"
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
    },
    async satirEkle() {
      this.popupAdd = true;
    },

    formatDate(newDate) {
      return moment(newDate).format("YYYY/MM/DD");
    },
    async imalatdepolariGetir() {
      this.kriterler1 = {
        queryKey: "SiparisUretimBildirimImalatDepoGetir"
      };
      var response = await this.$http.post(
        "v1/Dynamic/GetQueryReplaceData",
        this.kriterler1
      );
      this.imalatdepolar = JSON.parse(response.data.data.dataJson);
      var imalatVarsayilan = this.imalatdepolar.filter(s => {
        return s.VARSAYILAN === 1;
      });
      if (imalatVarsayilan.length > 0) {
        this.imalatDepo = imalatVarsayilan[0];
      } else {
        this.imalatDepo = "";
      }
    },
    async urundepolariGetir() {
      this.kriterler1 = {
        queryKey: "SiparisUretimBildirimUrunDepoGetir"
      };
      var response = await this.$http.post(
        "v1/Dynamic/GetQueryReplaceData",
        this.kriterler1
      );

      this.urundepolar = JSON.parse(response.data.data.dataJson);

      var urunVarsayilan = this.urundepolar.filter(s => {
        return s.VARSAYILAN === 1;
      });
      if (urunVarsayilan.length > 0) {
        this.urunDepo = urunVarsayilan[0];
      } else {
        this.urunDepo = "";
      }
    },
    async saveLayout(state) {
      state.columns.forEach(element => {
        var column_custom_ref = this.columns.filter(
          x => x.dataField == element.dataField
        )[0];
        if (column_custom_ref.cellTemplate != null)
          element.cellTemplate = column_custom_ref.cellTemplate;
        if (column_custom_ref.format != null)
          element.format = column_custom_ref.format;
        if (column_custom_ref.minWidth != null)
          element.minWidth = column_custom_ref.minWidth;
        if (column_custom_ref.maxWidth != null)
          element.maxWidth = column_custom_ref.maxWidth;
        if (column_custom_ref.caption != null)
          element.caption = column_custom_ref.caption;
      });
      var compId = this.comp.key;
      var request = {
        userId: "0",
        componentKey: compId,
        settingText: JSON.stringify(state.columns)
      };
      var response = await this.$http.post(
        "v1/UserSetting/AddSettingByComponent",
        request
      );
    },
    async initTable() {
      var settings = await this.$http.get(
        "v1/UserSetting/GetSettingByComponentKey?componentKey=" + this.comp.key
      );
      var columsData = settings.data.data.settingText;
      if (columsData != "") {
        this.columns = eval(columsData);
      }
    }
  }
};
</script>
<style lang="scss">
@import "@/assets/scss/vuexy/pages/profile.scss";
</style>
<style>
.ColumnsColor {
  background-color: #f8f8ff;
}
</style>