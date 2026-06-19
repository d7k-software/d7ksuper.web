<template>
  <div id="ihtiyac-planlama-page">
    <vs-tabs v-model="tabIndex" alignment="fixed">
      <vs-tab label="İhtiyaç Planlama">
        <div class="vx-row mt-5 mb-0">
          <div class="vx-col w-full lg:w-4/12">
            <label class="kriter-label">Sipariş No</label>
            <div class="kriter-input-wrap">
              <vs-input
                class="w-full kriter-input"
                v-model="requestData.siparisNo"
              />
              <button
                v-if="hasTextKriter(requestData.siparisNo)"
                type="button"
                class="kriter-clear-btn"
                title="Temizle"
                @click="clearKriter('siparisNo')"
              >
                ×
              </button>
            </div>
          </div>

          <div class="vx-col w-full lg:w-2/12">
            <div class="vx-row">
              <div class="vx-col w-full">
                <DxCheckBox style="float:left" :value.sync="requestData.siparisler" text="Siparişler" />
              </div>
            </div>
            <div class="vx-row mt-1">
              <div class="vx-col w-full justify-content-start">
                <DxCheckBox style="float:left" :value.sync="requestData.guvenlikStogu" text="Güvenlik Stoğu" />
              </div>
            </div>
            <div class="vx-row mt-1">
              <div class="vx-col w-full">
                <DxCheckBox style="float:left" :value.sync="requestData.mpsIhtiyac" text="MPS İhtiyaçları" />
              </div>
            </div>
          </div>
          <div class="vx-col w-full lg:w-2/12">
            <div class="vx-row">
              <div class="vx-col w-full">
                <DxCheckBox :value.sync="requestData.serbestStok" text="Serbest Stokları Dikkate Al"
                  style="float:left" />
              </div>
            </div>
            <div class="vx-row mt-1">
              <div class="vx-col w-full">
                <DxCheckBox style="float:left" :value.sync="requestData.rezerveStok"
                  text="Rezerve Stokları Dikkate Al" />
              </div>
            </div>
            <div class="vx-row mt-1">
              <div class="vx-col w-full">
                <DxCheckBox style="float:left" :value.sync="requestData.isemirleri" text="İş Emirlerini Dikkate Al" />
              </div>
            </div>
          </div>
          <div class="vx-col w-full lg:w-2/12">
            <div class="vx-row">
              <div class="vx-col w-full">
                <DxCheckBox :value.sync="requestData.satinalmaTalepleri" text="Satınalma Taleplerini Dikkate Al"
                  style="float:left" />
              </div>
            </div>
            <div class="vx-row mt-1">
              <div class="vx-col w-full">
                <DxCheckBox style="float:left" :value.sync="requestData.satinalmaSiparisleri"
                  text="Satınalma Siparişlerini Dikkate Al" />
              </div>
            </div>
          </div>

          <div class="vx-col w-full lg:w-2/12">
            <div class="vx-row">
              <div class="vx-col w-full">
                <vs-button color="success" class="w-full" icon-pack="feather" icon="icon-refresh-ccw"
                  @click="Listele()">Listele</vs-button>
              </div>
            </div>
            <div class="vx-row mt-3">
              <div class="vx-col w-full">
                <vs-button color="danger" class="w-full" icon-pack="feather" icon="icon-grid"
                  @click="sendData()">Hesapla</vs-button>
              </div>
            </div>
          </div>
        </div>
        <div class="vx-row mt-5 mb-0">
          <div class="vx-col w-full">
            <div ref="gridWrapperMain" class="w-full">
            <DxDataGrid id="gridContainer" ref="mainGrid" :data-source="dataSource" :show-borders="true" :remote-operations="false"
              column-resizing-mode="widget" :column-min-width="50" :row-alternation-enabled="false"
              :show-row-lines="true" :allow-column-reordering="true" :allow-column-resizing="true"
              :word-wrap-enabled="true" :height="gridHeight" :columns="columns" @selection-changed="onSelectionChanged"
              @context-menu-preparing="onContextMenuPreparing">
              <DxEditing :allow-updating="false" :allow-adding="false" :allow-deleting="false" mode="cell" />
              <DxFilterPanel :visible="true" />
              <DxFilterRow :visible="true" />
              <DxColumnFixing :enabled="true" />
              <DxPaging :enabled="false" />

              <DxSelection mode="multiple" :allowSelectAll="true" :width="40" />
              <DxColumnFixing :enabled="true" />

              <template #karttipiTemplate="{ data }">
                <div class="vx-row">
                  <div class="vx-col" v-if="data.data.KART_TIPI == 'U'">
                    <vx-tooltip text="Üretilen" style="margin-left: 5px; margin-right: 5px">
                      <img src="https://document.d7ksuper.com\Dokuman\icon\uretilen.png"
                        style="witdh:25px;height:25px" />
                    </vx-tooltip>
                  </div>
                  <div class="vx-col" v-if="data.data.KART_TIPI == 'S'">
                    <vx-tooltip text="Satınalınan" style="margin-left: 5px; margin-right: 5px">
                      <img src="https://document.d7ksuper.com\Dokuman\icon\satinalinan.png"
                        style="witdh:25px;height:25px" />
                    </vx-tooltip>
                  </div>
                  <div class="vx-col" v-if="data.data.KART_TIPI == 'T'">
                    <vx-tooltip text="Tümden Gelen" style="margin-left: 5px; margin-right: 5px">
                      <img src="https://document.d7ksuper.com\Dokuman\icon\tumdengelen.png"
                        style="witdh:25px;height:25px" />
                    </vx-tooltip>
                  </div>
                  <div class="vx-col" v-if="data.data.KART_TIPI == 'F'">
                    <vx-tooltip text="Fason" style="margin-left: 5px; margin-right: 5px">
                      <img src="https://document.d7ksuper.com\Dokuman\icon\fason.png" style="witdh:25px;height:25px" />
                    </vx-tooltip>
                  </div>
                </div>
              </template>
              <DxSummary>
                <DxTotalItem column="SF_MIKTAR" value-format="#,##0.###" summary-type="sum" display-format="{0}"
                  alignment="right" />
                <DxTotalItem column="OR_TUTAR" value-format="#,##0.##" summary-type="sum" display-format="{0}"
                  alignment="right" />
                <DxTotalItem column="TL_TUTAR" value-format="#,##0.##" summary-type="sum" display-format="{0}"
                  alignment="right" />
              </DxSummary>
            </DxDataGrid>
            </div>
          </div>
        </div>
      </vs-tab>
      <vs-tab label="Üretilecekler">
        <div class="vx-row mt-5 mb-0">
          <div class="vx-col w-full">
            <div ref="gridWrapperUretim" class="w-full">
            <DxDataGrid ref="uretimGrid" :data-source="uretilecekler" :show-row-lines="true" :show-borders="true"
              :column-auto-width="true" :word-wrap-enabled="true" :row-alternation-enabled="true"
              :allow-column-reordering="true" :allow-column-resizing="true" :remote-operations="false" :height="gridHeight"
              @selection-changed="changedUretilecekler" @context-menu-preparing="onContextMenuPreparing"
              @toolbar-preparing="onUretimToolbarPreparing">
              <DxPager :show-page-size-selector="true" :allowed-page-sizes="pageSizes" :show-info="true" />
              <DxSelection mode="multiple" :allowSelectAll="true" :width="40" />
              <DxExport :enabled="true" :allow-export-selected-data="true" />
              <DxPaging :enabled="true" />
              <DxColumnFixing :enabled="true" />
              <DxColumnChooser :enabled="true" />
              <DxHeaderFilter :visible="true" />
              <DxFilterRow :visible="true" />
              <DxFilterPanel :visible="true" />
              <DxEditing :allow-updating="true" :allow-adding="false" mode="cell" :allow-deleting="false"
                :use-icons="true" />
              <DxGroupPanel :visible="false" />
              <DxGrouping :auto-expand-all="false" />
              <DxColumn data-field="ID" caption="ID" :visible="false" />
              <DxColumn data-field="modul" :width="180" caption="İhtiyaç Tipi" :allow-editing="false" />
              <DxColumn data-field="evrakno" :width="130" caption="Evrak No" :allow-editing="false" />
              <DxColumn data-field="artno" :width="180" caption="Satır ID" :allow-editing="false" />
              <DxColumn data-field="tarih" caption="Tarih" data-type="date" format="dd/MM/yyyy" :width="110"
                :allow-editing="false" />
              <DxColumn data-field="kod" :width="130" caption="Stok Kodu" :allow-editing="false" />
              <DxColumn data-field="ad" caption="Stok Adı" :allow-editing="false" />
              <DxColumn :width="120" data-field="kalan" caption="Miktar" alignment="right" format="#,##0.###"
                data-type="number" :allow-editing="true"></DxColumn>
              <DxColumn data-field="musteri" :width="130" caption="Müşteri" :allow-editing="false" />
            </DxDataGrid>
            </div>
          </div>
        </div>
      </vs-tab>
      <vs-tab label="Satınalınacaklar">
        <div class="vx-row mt-5 mb-0">
          <div class="vx-col w-full">
            <div ref="gridWrapperSatinalma" class="w-full">
            <DxDataGrid ref="satinalmaGrid" :data-source="satinalinacaklar" :show-row-lines="true" :show-borders="true"
              :column-auto-width="true" :word-wrap-enabled="true" :row-alternation-enabled="true"
              :allow-column-reordering="true" :allow-column-resizing="true" :remote-operations="false" :height="gridHeight"
              @selection-changed="changedSatinalinacaklar" @context-menu-preparing="onContextMenuPreparing"
              @toolbar-preparing="onSatinalmaToolbarPreparing">
              <DxPager :show-page-size-selector="true" :allowed-page-sizes="pageSizes" :show-info="true" />
              <DxSelection mode="multiple" :allowSelectAll="true" :width="40" />
              <DxExport :enabled="true" :allow-export-selected-data="true" />
              <DxPaging :enabled="true" />
              <DxColumnFixing :enabled="true" />
              <DxColumnChooser :enabled="true" />
              <DxHeaderFilter :visible="true" />
              <DxFilterRow :visible="true" />
              <DxFilterPanel :visible="true" />
              <DxEditing :allow-updating="true" :allow-adding="false" mode="cell" :allow-deleting="false"
                :use-icons="true" />
              <DxGroupPanel :visible="false" />
              <DxGrouping :auto-expand-all="false" />
              <DxColumn data-field="ID" caption="ID" :visible="false" />
              <DxColumn data-field="modul" :width="180" caption="İhtiyaç Tipi" :allow-editing="false" />
              <DxColumn data-field="evrakno" :width="130" caption="Evrak No" :allow-editing="false" />
              <DxColumn data-field="artno" :width="180" caption="Satır ID" :allow-editing="false" />
              <DxColumn data-field="tarih" caption="Tarih" data-type="date" format="dd/MM/yyyy" :width="110"
                :allow-editing="false" />
              <DxColumn data-field="kod" :width="130" caption="Stok Kodu" :allow-editing="false" />
              <DxColumn data-field="ad" caption="Stok Adı" :allow-editing="false" />
              <DxColumn :width="120" data-field="kalan" caption="Miktar" alignment="right" format="#,##0.###"
                data-type="number" :allow-editing="false"></DxColumn>
              <DxColumn data-field="musteri" :width="130" caption="Müşteri" :allow-editing="false" />

              <template #ihtiyacSatinalmaToolbarKriter>
                <div class="ihtiyac-satinalma-toolbar-kriter" @click.stop>
                  <div
                    class="kriter-input-wrap kriter-select-wrap ihtiyac-satinalma-toolbar-field"
                  >
                    <vs-select
                      autocomplete
                      placeholder="Bölüm seçimi..."
                      class="w-full kriter-select"
                      v-model="satinalmaBolum"
                    >
                      <vs-select-item
                        :key="index"
                        :value="item.KOD"
                        :text="item.KOD + ' - ' + item.AD"
                        v-for="(item, index) in bolumler"
                      />
                    </vs-select>
                    <button
                      v-if="hasDepoKriter(satinalmaBolum)"
                      type="button"
                      class="kriter-clear-btn"
                      title="Temizle"
                      @click="clearKriter('satinalmaBolum')"
                    >
                      ×
                    </button>
                  </div>

                  <div
                    class="kriter-input-wrap kriter-select-wrap ihtiyac-satinalma-toolbar-field"
                  >
                    <vs-select
                      autocomplete
                      placeholder="Personel seçimi..."
                      class="w-full kriter-select"
                      v-model="satinalmaPersonel"
                    >
                      <vs-select-item
                        :key="index"
                        :value="item.KOD"
                        :text="item.KOD + ' - ' + item.AD"
                        v-for="(item, index) in personeller"
                      />
                    </vs-select>
                    <button
                      v-if="hasDepoKriter(satinalmaPersonel)"
                      type="button"
                      class="kriter-clear-btn"
                      title="Temizle"
                      @click="clearKriter('satinalmaPersonel')"
                    >
                      ×
                    </button>
                  </div>
                </div>
              </template>
            </DxDataGrid>
            </div>
          </div>
        </div>
      </vs-tab>
      <vs-tab label="Hesaplama Analizi">
        <div class="vx-row mt-5 mb-0">
          <div class="vx-col w-full">
            <div ref="gridWrapperAnaliz" class="w-full">
            <DxDataGrid ref="analizGrid" :data-source="analizSource" :show-row-lines="true" :show-borders="true"
              :column-auto-width="true" :word-wrap-enabled="true" :row-alternation-enabled="true"
              :allow-column-reordering="true" :allow-column-resizing="true" :remote-operations="false" :height="gridHeight"
              @context-menu-preparing="onContextMenuPreparing">
              <DxPager :show-page-size-selector="true" :allowed-page-sizes="pageSizes" :show-info="true" />
              <DxExport :enabled="true" :allow-export-selected-data="true" />
              <DxPaging :enabled="true" />
              <DxColumnFixing :enabled="true" />
              <DxColumnChooser :enabled="true" />
              <DxHeaderFilter :visible="true" />
              <DxFilterRow :visible="true" />
              <DxFilterPanel :visible="true" />
              <DxEditing :allow-updating="true" :allow-adding="false" mode="cell" :allow-deleting="false"
                :use-icons="true" />
              <DxGroupPanel :visible="false" />
              <DxGrouping :auto-expand-all="false" />
              <DxColumn data-field="ID" caption="ID" :visible="false" />
              <DxColumn data-field="modul" :width="180" caption="İhtiyaç Tipi" :allow-editing="false" />
              <DxColumn data-field="evrakno" :width="130" caption="Evrak No" :allow-editing="false" />
              <DxColumn data-field="artno" :width="180" caption="Satır ID" :allow-editing="false" />
              <DxColumn data-field="tarih" caption="Tarih" data-type="date" format="dd/MM/yyyy" :width="110"
                :allow-editing="false" />
              <DxColumn data-field="kod" :width="130" caption="Stok Kodu" :allow-editing="false" />
              <DxColumn data-field="ad" caption="Stok Adı" :allow-editing="false" />
              <DxColumn :width="120" data-field="rezerve_stok_dagitim" caption="Rezerve Dağıtım" alignment="right"
                format="#,##0.###" data-type="number" :allow-editing="false"></DxColumn>
              <DxColumn :width="120" data-field="serbest_stok_dagitim" caption="Serbest Stok Dağıtım" alignment="right"
                format="#,##0.###" data-type="number" :allow-editing="false"></DxColumn>
              <DxColumn :width="120" data-field="rezerve_mps_dagitim" caption="Rezerve Mps Dağıtım" alignment="right"
                format="#,##0.###" data-type="number" :allow-editing="false"></DxColumn>
              <DxColumn :width="120" data-field="serbest_mps_dagitim" caption="Serbest Mps Dağıtım" alignment="right"
                format="#,##0.###" data-type="number" :allow-editing="false"></DxColumn>
              <DxColumn :width="120" data-field="satinalma_siparisi_dagitim" caption="Satınalma Sipariş Dağıtım"
                alignment="right" format="#,##0.###" data-type="number" :allow-editing="false"></DxColumn>
              <DxColumn :width="120" data-field="satinalma_talebi_dagitim" caption="Satınalma Talebi Dağıtım"
                alignment="right" format="#,##0.###" data-type="number" :allow-editing="false"></DxColumn>
              <DxColumn :width="120" data-field="miktar" caption="Miktar" alignment="right" format="#,##0.###"
                data-type="number" :allow-editing="false"></DxColumn>
              <DxColumn :width="120" data-field="kalan" caption="Kalan" alignment="right" format="#,##0.###"
                data-type="number" :allow-editing="false"></DxColumn>
            </DxDataGrid>
            </div>
          </div>
        </div>
      </vs-tab>
    </vs-tabs>

    <vs-popup fullscreen title="Sipariş Detay" :active.sync="detayPopup"
      style="z-index: 90 !important;background-color:grey;">
      <div class="vx-row" style="z-index: 90 !important">
        <div class="vx-col w-full" style="z-index: 90 !important">
          <DxDataGrid id="gridContainer" :data-source="analizSource" :show-borders="true" :remote-operations="false"
            :column-min-width="100" :show-row-lines="true" :word-wrap-enabled="true">
            <DxEditing :allow-adding="false" mode="cell" :use-icons="true" />

            <DxPager :show-page-size-selector="true" allowed-page-sizes="20" :show-info="true" />
            <DxHeaderFilter :visible="true" />
            <DxFilterRow :visible="true" />
            <DxFilterPanel :visible="true" />
            <DxColumn :width="150" data-field="KOD" caption="Stok Kodu" :allow-editing="false" :visible="true">
            </DxColumn>

            <DxColumn data-field="AD" caption="Stok Adı" :allow-editing="false" />
            <DxColumn cssClass="ColumnsColor" data-field="NOTE0" caption="Açıklama" :allow-editing="false" />
            <DxColumn cssClass="ColumnsColor" :width="120" data-field="SF_MIKTAR" caption="Miktar" alignment="right"
              format="#,##0.###" data-type="number"></DxColumn>
            <DxColumn :width="120" data-field="KAPANAN" caption="Sevk Miktar" alignment="right" format="#,##0.###"
              data-type="number" :allow-editing="false"></DxColumn>
            <DxColumn :width="120" data-field="URTMIKTAR" caption="Üretim Miktarı" alignment="right" format="#,##0.###"
              data-type="number" :allow-editing="false"></DxColumn>
            <DxColumn cssClass="ColumnsColor" :width="120" data-field="URETIMBAKIYE" caption="Üretim Bakiye"
              alignment="right" format="#,##0.###" data-type="number"></DxColumn>
            <DxColumn cssClass="ColumnsColor" :width="120" data-field="SEVKBAKIYE" caption="Sevk Bakiye"
              alignment="right" format="#,##0.###" data-type="number"></DxColumn>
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
import contextMenu from "../ui-elements/MixingMenu";
import {
  calcContentAreaHeight,
  teardownContentAreaHeight,
} from "../dinamicviewer/dinamicContentHeight";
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
  mixins: [contextMenu],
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
  watch: {
    tabIndex() {
      this.updateGridHeight();
    },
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
      analizSource: new DataSource({
        store: new ArrayStore({
          data: null,
          key: "ID"
        })
      }),
      uretilecekler: new DataSource({
        store: new ArrayStore({
          data: null,
          key: "ID"
        })
      }),
      satinalinacaklar: new DataSource({
        store: new ArrayStore({
          data: null,
          key: "ID"
        })
      }),
      columns: [
        {
          caption: "ID",
          dataField: "ID",
          dataType: "string",
          visible: false
        },
        {
          caption: "Kart Tipi",
          dataField: "KART_TIPI",
          dataType: "string",
          visible: true,
          width: "40px",
          cellTemplate: "karttipiTemplate"
        },
        {
          caption: "Stok Kodu",
          dataField: "KOD",
          dataType: "string",
          visible: true,
          width: "120px",
          alignment: "center"
        },
        {
          caption: "Stok Adı",
          dataField: "AD",
          dataType: "string",
          visible: true,
          alignment: "left"
        },
        {
          caption: "( - ) Eksi Değerler",
          alignment: "center",
          columns: [
            {
              visibleIndex: 4,
              caption: "Sipariş Miktarı",
              dataField: "SIPARIS_MIKTARI",
              format: "#,##0.###",
              dataType: "number",
              visible: true,
              width: "120px",
              cssClass: "ColumnsAutomatic",
              alignment: "center"
            },
            {
              visibleIndex: 5,
              caption: "Güvenlik Stoğu",
              dataField: "GUVENLIK_STOGU",
              format: "#,##0.###",
              dataType: "number",
              visible: true,
              width: "120px",
              cssClass: "ColumnsAutomatic",
              alignment: "center"
            },
            {
              visibleIndex: 6,
              caption: "İş Emri İhtiyaç Miktarı",
              dataField: "IS_EMRI_IHTIYAC_MIKTAR",
              format: "#,##0.###",
              dataType: "number",
              visible: true,
              width: "120px",
              cssClass: "ColumnsAutomatic",
              alignment: "center"
            }
          ]
        },
        {
          caption: "Birim",
          dataField: "BIRIM",
          dataType: "string",
          visible: true,
          width: "60px",
          alignment: "center"
        },
        {
          caption: "( + ) Artı Değerler",
          alignment: "center",
          columns: [
            {
              caption: "Serbest Stok Miktarı",
              dataField: "SERBEST_STOK_MIKTARI",
              format: "#,##0.###",
              dataType: "number",
              visible: true,
              width: "120px",
              cssClass: "ColumnsAutomatic2",
              alignment: "center"
            },
            {
              caption: "Rezerv Stok Miktarı",
              dataField: "REZERVE_STOK_MIKTARI",
              format: "#,##0.###",
              dataType: "number",
              visible: true,
              width: "120px",
              cssClass: "ColumnsAutomatic2",
              alignment: "center"
            },
            {
              caption: "İş Emri Miktarı",
              dataField: "IS_EMRI_MIKTARI",
              format: "#,##0.###",
              dataType: "number",
              visible: true,
              width: "120px",
              cssClass: "ColumnsAutomatic2",
              alignment: "center"
            },
            {
              caption: "Satınalma Talep Miktarı",
              dataField: "SATINALMA_TALEBI_MIKTARI",
              format: "#,##0.###",
              dataType: "number",
              visible: true,
              width: "120px",
              cssClass: "ColumnsAutomatic2",
              alignment: "center"
            },
            {
              caption: "Satınalma Sipariş Miktarı",
              dataField: "SATINALMA_SIPARISI_MIKTARI",
              format: "#,##0.###",
              dataType: "number",
              visible: true,
              width: "120px",
              cssClass: "ColumnsAutomatic2",
              alignment: "center"
            }
          ]
        },
        {
          caption: "İhtiyaç Miktarı",
          dataField: "IHTIYAC_MIKTAR",
          format: "#,##0.###",
          dataType: "number",
          visible: true,
          width: "120px",
          alignment: "center"
        }
      ],
      requestData: {
        siparisNo: "",
        serbestStok: true,
        rezerveStok: true,
        isemirleri: true,
        satinalmaTalepleri: true,
        satinalmaSiparisleri: true,
        siparisler: false,
        guvenlikStogu: false,
        mpsIhtiyac: false
      },
      detayPopup: false,
      selectedRows: [],
      selectedUretilecekler: [],
      selectedSatinalinacaklar: [],
      satinalmaPersonel: null,
      satinalmaBolum: null,
      personeller: [],
      bolumler: [],
      tabIndex: 0,
      gridHeight: 400,
    };
  },
  methods: {
    getActiveGridWrapperRef() {
      const refs = [
        "gridWrapperMain",
        "gridWrapperUretim",
        "gridWrapperSatinalma",
        "gridWrapperAnaliz",
      ];
      return refs[this.tabIndex] || "gridWrapperMain";
    },
    getActiveGridRef() {
      const refs = ["mainGrid", "uretimGrid", "satinalmaGrid", "analizGrid"];
      return refs[this.tabIndex] || "mainGrid";
    },
    updateGridHeight() {
      this.$nextTick(() => {
        requestAnimationFrame(() => {
          const wrapperEl = this.$refs[this.getActiveGridWrapperRef()];
          if (!wrapperEl) return;
          this.gridHeight = Math.max(calcContentAreaHeight(wrapperEl), 200);
          const grid = this.$refs[this.getActiveGridRef()];
          if (grid && grid.instance) {
            grid.instance.updateDimensions();
          }
        });
      });
    },
    hasTextKriter(value) {
      return value != null && String(value).trim() !== "";
    },
    hasDepoKriter(value) {
      return value != null && value !== "";
    },
    clearKriter(field) {
      if (field === "siparisNo") this.requestData.siparisNo = "";
      if (field === "satinalmaBolum") this.satinalmaBolum = null;
      if (field === "satinalmaPersonel") this.satinalmaPersonel = null;
    },
    onUretimToolbarPreparing(e) {
      if (
        e.toolbarOptions.items.some((item) => item.name === "isEmriOlusturButton")
      ) {
        return;
      }
      const exportIndex = e.toolbarOptions.items.findIndex(
        (item) => item.name === "exportButton"
      );
      const insertIndex =
        exportIndex >= 0 ? exportIndex : e.toolbarOptions.items.length;
      e.toolbarOptions.items.splice(insertIndex, 0, {
        location: "after",
        locateInMenu: "never",
        widget: "dxButton",
        name: "isEmriOlusturButton",
        options: {
          text: "İş Emri Oluştur",
          hint: "İş Emri Oluştur",
          icon: "columnfield",
          stylingMode: "contained",
          disabled: !this.selectedUretilecekler.length,
          elementAttr: { class: "ihtiyac-planlama-is-emri-button" },
          onInitialized: (args) => {
            this._uretimIsEmriToolbarBtn = args.component;
          },
          onClick: () => this.isEmriOlustur(),
        },
      });
    },
    updateUretimToolbarButton() {
      const disabled = !this.selectedUretilecekler.length;
      if (this._uretimIsEmriToolbarBtn) {
        this._uretimIsEmriToolbarBtn.option("disabled", disabled);
      }
    },
    onSatinalmaToolbarPreparing(e) {
      if (
        e.toolbarOptions.items.some(
          (item) => item.name === "satinalmaKriterToolbar"
        )
      ) {
        return;
      }

      e.toolbarOptions.items.push({
        location: "center",
        locateInMenu: "never",
        name: "satinalmaKriterToolbar",
        cssClass: "ihtiyac-satinalma-toolbar-kriter-item",
        template: "ihtiyacSatinalmaToolbarKriter",
      });

      const exportIndex = e.toolbarOptions.items.findIndex(
        (item) => item.name === "exportButton"
      );
      const insertIndex =
        exportIndex >= 0 ? exportIndex : e.toolbarOptions.items.length;
      e.toolbarOptions.items.splice(insertIndex, 0, {
        location: "after",
        locateInMenu: "never",
        widget: "dxButton",
        name: "satinalmaTalepButton",
        options: {
          text: "Satınalma Talebi Oluştur",
          hint: "Satınalma Talebi Oluştur",
          icon: "cart",
          stylingMode: "contained",
          disabled: !this.selectedSatinalinacaklar.length,
          elementAttr: { class: "ihtiyac-planlama-satinalma-talep-button" },
          onInitialized: (args) => {
            this._satinalmaTalepToolbarBtn = args.component;
          },
          onClick: () => this.satinalmatalepOlustur(),
        },
      });
    },
    updateSatinalmaToolbarButton() {
      const disabled = !this.selectedSatinalinacaklar.length;
      if (this._satinalmaTalepToolbarBtn) {
        this._satinalmaTalepToolbarBtn.option("disabled", disabled);
      }
    },
    async Listele() {
      this.satinalinacaklar = new DataSource({
        store: new ArrayStore({
          data: null,
          key: "ID"
        })
      });
      this.uretilecekler = new DataSource({
        store: new ArrayStore({
          data: null,
          key: "ID"
        })
      });
      this.analizSource = new DataSource({
        store: new ArrayStore({
          data: null,
          key: "ID"
        })
      });
      var serbeststok = 0;
      var rezerveStok = 0;
      var isemirleri = 0;
      var satinalmaTalepleri = 0;
      var satinalmaSiparisleri = 0;
      var siparisler = 0;
      var guvenlikStogu = 0;
      var mpsIhtiyac = 0;

      if (this.requestData.serbestStok == true) {
        serbeststok = 1;
      } else {
        serbeststok = 0;
      }
      if (this.requestData.rezerveStok == true) {
        rezerveStok = 1;
      } else {
        rezerveStok = 0;
      }
      if (this.requestData.isemirleri == true) {
        isemirleri = 1;
      } else {
        isemirleri = 0;
      }
      if (this.requestData.satinalmaTalepleri == true) {
        satinalmaTalepleri = 1;
      } else {
        satinalmaTalepleri = 0;
      }
      if (this.requestData.satinalmaSiparisleri == true) {
        satinalmaSiparisleri = 1;
      } else {
        satinalmaSiparisleri = 0;
      }
      if (this.requestData.siparisler == true) {
        siparisler = 1;
      } else {
        siparisler = 0;
      }
      if (this.requestData.guvenlikStogu == true) {
        guvenlikStogu = 1;
      } else {
        guvenlikStogu = 0;
      }
      if (this.requestData.mpsIhtiyac == true) {
        mpsIhtiyac = 1;
      } else {
        mpsIhtiyac = 0;
      }
      this.dataSource = new DataSource({
        store: new ArrayStore({
          data: null,
          key: "ID"
        })
      });
      this.$vs.loading();
      this.kriterler1 = {
        metin1: this.requestData.siparisNo, // Sipariş numarası
        metin2: serbeststok.toString(), // Serbest stokları dikkate al
        metin3: rezerveStok.toString(), // Rezerve stokları dikkate al
        metin4: isemirleri.toString(), // İş emirlerini dikkate al
        metin5: satinalmaTalepleri.toString(), // satinalma taleplerini dikkate al
        metin6: satinalmaSiparisleri.toString(), // satinalma siparişlerini dikkate al
        metin7: siparisler.toString(), // Siparişler
        metin8: guvenlikStogu.toString(), // Güvenlik stok
        metin9: mpsIhtiyac.toString(), // MPS ihtiyaç
        queryKey: "IhtiyacPlanlama"
      };
      await this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then(async response => {
          if (response.status == 200) {
            var satirlar = JSON.parse(response.data.data.dataJson);
            satirlar.forEach(or => {
              this.dataSource
                .store()
                .insert(or)
                .then(() => this.dataSource.reload());
            });
            this.$vs.loading.close();
            this.$nextTick(() => this.updateGridHeight());
          } else {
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
    async changedSatinalinacaklar(e) {
      this.selectedSatinalinacaklar = e.selectedRowsData;
      this.updateSatinalmaToolbarButton();
    },
    async changedUretilecekler(e) {
      this.selectedUretilecekler = e.selectedRowsData;
      this.updateUretimToolbarButton();
    },
    async onSelectionChanged(e) {
      this.selectedRows = e.selectedRowsData;
    },
    // Satınalma oluştur kısmı
    async satinalmatalepOlustur() {
      if (this.satinalmaPersonel == " " || this.satinalmaPersonel == null) {
        notify("Personel Seçimi Boş Olamaz..!", "error", 2000);
        return;
      }
      if (this.satinalmaBolum == " " || this.satinalmaBolum == null) {
        notify("Bölüm Seçimi Boş Olamaz..!", "error", 2000);
        return;
      }
      if (
        this.selectedSatinalinacaklar.length == 0 ||
        this.selectedSatinalinacaklar == null
      ) {
        notify("Seçili Satır yok", "error", 2000);
        return;
      }
      this.$vs.loading();
      var json = {
        CODEDBOLUM: this.satinalmaBolum,
        CODEDKISI: this.satinalmaPersonel,
        SATIRLAR: this.selectedSatinalinacaklar
      };
      var jsonconvert = JSON.stringify(json);
      // console.log(jsonconvert);
      var request = {
        FunctionName: "d7kRun",
        MacroName: "D7KSUP007",
        JsonParams: jsonconvert,
        MacroKey: "IhtiyacPlanlamaSatinalmatalebiOlustur"
      };
      try {
        await this.$http
          .post("Com/RunMacroWithAuth", request)
          .then(response => {
            if (response.status == 200) {
              if (response.data.succeeded == false) {
                this.$vs.loading.close();
                this.$vs.dialog({
                  color: "danger",
                  title: "Makro Hatası",
                  text: response.data.message,
                  acceptText: "Kapat",
                  accept: null
                });
                return;
              } else {
                this.$vs.loading.close();
                for (var i = 0; i < this.selectedSatinalinacaklar.length; i++) {
                  this.satinalinacaklar
                    .store()
                    .remove(this.selectedSatinalinacaklar[i].ID);
                }
                this.satinalinacaklar.reload();

                notify("İşlem Başarılı..", "success", 2000);
              }
            } else {
              // Api dönüş hatasına bakıcam
              this.$vs.loading.close();
              this.$vs.dialog({
                color: "danger",
                title: "Api Hatası",
                text: response.data.message,
                position: "top-center"
              });
            }
          });
      } catch {
        this.$vs.loading.close();
        this.$vs.dialog({
          color: "danger",
          title: "Web Hatası",
          text:
            "Web tarafın bir sorun oluştu sistem yöneticiniz ile görüşünüz.!",
          acceptText: "Kapat",
          accept: null
        });
      }
    },
    // İş emri oluştur kısmı
    async isEmriOlustur() {
      if (
        this.selectedUretilecekler.length == 0 ||
        this.selectedUretilecekler == null
      ) {
        notify("Seçili Satır yok", "error", 2000);
        return;
      }

      this.$vs.loading();
      var json = {
        SATIRLAR: this.selectedUretilecekler
      };
      var jsonconvert = JSON.stringify(json);
      // console.log(jsonconvert);
      var request = {
        FunctionName: "d7kRun",
        MacroName: "D7KSUP007",
        JsonParams: jsonconvert,
        MacroKey: "IhtiyacPlanlamaIsEmriOlustur"
      };
      try {
        await this.$http
          .post("Com/RunMacroWithAuth", request)
          .then(response => {
            if (response.status == 200) {
              if (response.data.succeeded == false) {
                this.$vs.loading.close();
                this.$vs.dialog({
                  color: "danger",
                  title: "Makro Hatası",
                  text: response.data.message,
                  acceptText: "Kapat",
                  accept: null
                });
                return;
              } else {
                this.$vs.loading.close();
                console.log(this.selectedUretilecekler);

                for (var i = 0; i < this.selectedUretilecekler.length; i++) {
                  this.uretilecekler
                    .store()
                    .remove(this.selectedUretilecekler[i].ID);
                }
                this.uretilecekler.reload();

                notify("İşlem Başarılı..", "success", 2000);
              }
            } else {
              console.log(response);
              // Api dönüş hatasına bakıcam
              this.$vs.loading.close();
              this.$vs.dialog({
                color: "danger",
                title: "Api Hatası",
                text: response.data.message,
                position: "top-center"
              });
            }
          });
      } catch {
        this.$vs.loading.close();
        this.$vs.dialog({
          color: "danger",
          title: "Web Hatası",
          text:
            "Web tarafın bir sorun oluştu sistem yöneticiniz ile görüşünüz.!",
          acceptText: "Kapat",
          accept: null
        });
      }
    },
    // Hesapla kısmı
    async sendData() {
      if (this.selectedRows.length == 0 || this.selectedRows == null) {
        notify("Seçili Satır yok", "error", 2000);
        return;
      }

      this.uretilecekler = new DataSource({
        store: new ArrayStore({
          data: null,
          key: "ID"
        })
      });

      this.satinalinacaklar = new DataSource({
        store: new ArrayStore({
          data: null,
          key: "ID"
        })
      });

      this.analizSource = new DataSource({
        store: new ArrayStore({
          data: null,
          key: "ID"
        })
      });

      var json = {
        SIPARISNO: this.requestData.siparisNo,
        SERBESTSTOK: this.requestData.serbestStok ? 1 : 0,
        REZERVESTOK: this.requestData.rezerveStok ? 1 : 0,
        ISEMIRLERI: this.requestData.isemirleri ? 1 : 0,
        SATINALMATALEPLERI: this.requestData.satinalmaTalepleri ? 1 : 0,
        SATINALMASIPARISLERI: this.requestData.satinalmaSiparisleri ? 1 : 0,
        SIPARISLER: this.requestData.siparisler ? 1 : 0,
        GUVENLIKSTOGU: this.requestData.guvenlikStogu ? 1 : 0,
        MPSIHTIYAC: this.requestData.mpsIhtiyac ? 1 : 0,
        SATIRLAR: this.selectedRows
      };
      var jsonconvert = JSON.stringify(json);
      // console.log(jsonconvert);
      var request = {
        FunctionName: "d7kRun",
        MacroName: "D7KSUP007",
        JsonParams: jsonconvert,
        MacroKey: "IhtiyacPlanlamaDagitim"
      };

      try {
        await this.$http
          .post("Com/RunMacroWithAuth", request)
          .then(response => {
            if (response.status == 200) {
              if (response.data.succeeded == false) {
                this.$vs.loading.close();
                this.$vs.dialog({
                  color: "danger",
                  title: "Makro Hatası",
                  text: response.data.message,
                  acceptText: "Kapat",
                  accept: null
                });
                return;
              } else {
                this.$vs.loading.close();
                //console.log(response);
                //var satirlar = JSON.parse(response.data.data);
                var veri_metni = response.data.data;
                var veri = JSON.parse(veri_metni); // "data" alanını alalım ve özel karakterleri düzelte
                var dataMetni = veri.data
                  .replace(/\#\#\#/g, '"')
                  .replace(/###/g, '""');
                var responseRow = JSON.parse(dataMetni);
                // console.log(responseRow);
                if (responseRow != null) {
                  if (responseRow.length > 0) {
                    for (var i = 0; i < responseRow.length; i++) {
                      if (responseRow[i].kart_tipi.trim() == "U") {
                        this.uretilecekler
                          .store()
                          .insert(responseRow[i])
                          .then(() => this.uretilecekler.reload());
                      } else {
                        this.satinalinacaklar
                          .store()
                          .insert(responseRow[i])
                          .then(() => this.satinalinacaklar.reload());
                      }
                      this.analizSource
                        .store()
                        .insert(responseRow[i])
                        .then(() => this.analizSource.reload());
                    }
                    notify("İşlem Başarılı..", "success", 2000);
                    this.$nextTick(() => this.updateGridHeight());
                  }
                }
              }
            } else {
              console.log(response);
              // Api dönüş hatasına bakıcam
              this.$vs.loading.close();
              this.$vs.dialog({
                color: "danger",
                title: "Api Hatası",
                text: response.data.message,
                position: "top-center"
              });
            }
          });
      } catch {
        this.$vs.loading.close();
        this.$vs.dialog({
          color: "danger",
          title: "Web Hatası",
          text:
            "Web tarafın bir sorun oluştu sistem yöneticiniz ile görüşünüz.!",
          acceptText: "Kapat",
          accept: null
        });
      }
    },
    async getBolumler() {
      this.kriterler1 = {
        metin1: "GECOUST",
        metin2: "DEPT",
        queryKey: "DinamikGrupDataGetir"
      };
      var response = await this.$http.post(
        "v1/Dynamic/GetQueryReplaceData",
        this.kriterler1
      );

      this.bolumler = JSON.parse(response.data.data.dataJson);
    },
    async getPersoneller() {
      this.kriterler1 = {
        queryKey: "PERS00Getir"
      };
      var response = await this.$http.post(
        "v1/Dynamic/GetQueryReplaceData",
        this.kriterler1
      );
      this.personeller = JSON.parse(response.data.data.dataJson);
    }
  },
  created() {
    this.getPersoneller();
    this.getBolumler();
  },
  mounted() {
    const handler = () => this.updateGridHeight();
    this._contentHeightResizeHandler = handler;
    window.addEventListener("resize", handler);
    if (typeof ResizeObserver !== "undefined") {
      this.$nextTick(() => {
        const wrapperEl = this.$refs.gridWrapperMain;
        if (!wrapperEl) return;
        const contentArea = wrapperEl.closest(".content-area__content");
        if (!contentArea) return;
        this._contentAreaObserver = new ResizeObserver(handler);
        this._contentAreaObserver.observe(contentArea);
      });
    }
    handler();
  },
  beforeDestroy() {
    teardownContentAreaHeight(this);
  }
};
</script>
<style>
#ihtiyac-planlama-page {
  --kriter-field-height: 36px;
  width: 100%;
}

#ihtiyac-planlama-page .kriter-label {
  display: block;
  margin: 0 0 2px 0;
  line-height: 1.2;
  font-size: 0.85rem;
}

#ihtiyac-planlama-page .kriter-label--spacer {
  visibility: hidden;
}

#ihtiyac-planlama-page .kriter-input-wrap {
  position: relative;
  min-height: var(--kriter-field-height);
}

#ihtiyac-planlama-page .kriter-input-wrap .kriter-input .vs-input--input {
  height: var(--kriter-field-height) !important;
  min-height: var(--kriter-field-height) !important;
  padding-right: 28px !important;
  font-size: 14px !important;
}

#ihtiyac-planlama-page .kriter-input-wrap.kriter-select-wrap .vs-select {
  min-height: var(--kriter-field-height);
}

#ihtiyac-planlama-page
  .kriter-input-wrap.kriter-select-wrap
  .vs-select
  .vs-select--input {
  min-height: var(--kriter-field-height) !important;
  padding-right: 52px !important;
}

#ihtiyac-planlama-page .kriter-input-wrap .kriter-clear-btn {
  position: absolute;
  right: 8px;
  top: 50%;
  transform: translateY(-50%);
  border: none;
  background: transparent;
  color: #b0b0b0;
  font-size: 12px;
  cursor: pointer;
  z-index: 2;
}

#ihtiyac-planlama-page
  .kriter-input-wrap.kriter-select-wrap
  .kriter-clear-btn {
  right: 28px;
}

#ihtiyac-planlama-page .kriter-input-wrap .kriter-clear-btn:hover {
  color: #ea5455;
}

#ihtiyac-planlama-page
  .dx-datagrid-header-panel
  .dx-toolbar-items-container
  .dx-toolbar-center {
  flex: 1 1 auto !important;
  min-width: 0;
  display: flex;
  align-items: center;
}

#ihtiyac-planlama-page
  .dx-datagrid-header-panel
  .dx-toolbar-items-container
  .dx-toolbar-center
  .ihtiyac-satinalma-toolbar-kriter-item {
  flex: 1 1 auto !important;
  min-width: 0;
  max-width: none !important;
  width: 100%;
  padding-right: 8px;
}

#ihtiyac-planlama-page
  .dx-datagrid-header-panel
  .dx-toolbar-center
  .ihtiyac-satinalma-toolbar-kriter-item
  .dx-toolbar-item-content {
  width: 100%;
}

#ihtiyac-planlama-page .ihtiyac-satinalma-toolbar-kriter {
  display: flex;
  align-items: center;
  gap: 8px;
  width: 100%;
  min-width: 0;
}

#ihtiyac-planlama-page .ihtiyac-satinalma-toolbar-field {
  flex: 1 1 0;
  min-width: 0;
  width: auto;
}

#ihtiyac-planlama-page
  .kriter-input-wrap.kriter-select-wrap
  .kriter-clear-btn {
  right: 28px;
}

.ColumnsAutomatic {
  background-color: #ecf2ff !important;
}

.ColumnsAutomatic2 {
  background-color: #fbffec !important;
}

.ihtiyac-planlama-is-emri-button.dx-button-mode-contained {
  background-color: #ea5455 !important;
  border-color: #ea5455 !important;
}

.ihtiyac-planlama-is-emri-button.dx-button-mode-contained .dx-button-text,
.ihtiyac-planlama-is-emri-button.dx-button-mode-contained .dx-icon {
  color: #fff !important;
}

.ihtiyac-planlama-satinalma-talep-button.dx-button-mode-contained {
  background-color: #ea5455 !important;
  border-color: #ea5455 !important;
}

.ihtiyac-planlama-satinalma-talep-button.dx-button-mode-contained .dx-button-text,
.ihtiyac-planlama-satinalma-talep-button.dx-button-mode-contained .dx-icon {
  color: #fff !important;
}
</style>