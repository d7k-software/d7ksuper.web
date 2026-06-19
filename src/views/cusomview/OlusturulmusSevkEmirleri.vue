<template>
  <div>
    <div class="vx-row">
      <div class="vx-col w-full">
        <div ref="gridWrapper">
          <DxDataGrid
            ref="mainGrid"
            :data-source="dataSource"
            :height="gridHeight"
            :word-wrap-enabled="true"
            :show-borders="true"
            :show-row-lines="true"
            :row-alternation-enabled="true"
            :allow-column-reordering="true"
            :allow-column-resizing="true"
            :column-auto-width="true"
            :remote-operations="false"
            column-resizing-mode="widget"
            :column-min-width="50"
            @selection-changed="onSelectionChanged"
            @toolbar-preparing="onToolbarPreparing"
          >
            <DxPaging :enabled="true" />

            <DxPager
              :show-page-size-selector="true"
              :allowed-page-sizes="pageSizes"
              :show-info="true"
            />

            <DxColumnFixing :enabled="true" />
            <DxColumnChooser :enabled="true" />
            <DxGroupPanel :visible="true" />
            <DxHeaderFilter :visible="true" />
            <DxFilterRow :visible="true" />
            <DxFilterPanel :visible="true" />
            <DxGrouping :auto-expand-all="true" />
            <DxExport :enabled="true" :allow-export-selected-data="true" />

            <DxEditing
              :allow-updating="true"
              :allow-adding="false"
              :allow-deleting="false"
              mode="cell"
            />

            <DxSelection mode="multiple" :allowSelectAll="true" :width="40" />

            <DxColumn
              :width="120"
              data-field="SEVKEMRINO"
              caption="Sevk Emri No"
              :allow-editing="false"
            />

            <DxColumn
              :width="120"
              data-field="FICHENO"
              caption="Sipariş No"
              :allow-editing="false"
              :visible="true"
            />

            <DxColumn
              :width="120"
              data-field="CARIKODU"
              caption="Müşteri Kodu"
              :allow-editing="false"
            />

            <DxColumn
              data-field="CARIKODU_AD"
              caption="Müşteri Adı"
              :allow-editing="false"
            />

            <DxColumn
              :width="100"
              data-field="ARTNO"
              caption="Art No"
              :visible="false"
              :allow-editing="false"
            />

            <DxColumn
              :width="90"
              data-field="TARIH"
              :visible="false"
              caption="Sipariş Tarih"
              :allow-editing="false"
              data-type="date"
            />

            <DxColumn
              :width="120"
              data-field="AMBCODE_AD"
              caption="Depo"
              :allow-editing="false"
            />

            <DxColumn
              :width="120"
              data-field="AddressCode"
              caption="Adres Kod"
              :allow-editing="false"
            />

            <DxColumn
              data-field="SEVKACIKLAMA"
              caption="Lokasyon"
              :allow-editing="false"
              :visible="true"
            />

            <DxColumn
              data-field="DURUM"
              caption="Durum"
              :allow-editing="false"
              :width="220"
            />

            <DxColumn
              :width="120"
              :fixed="true"
              caption="İşlemler"
              fixedPosition="right"
              cellTemplate="cariKartTemplate"
            />

            <template #cariKartTemplate="{ data }">
              <div class="vx-row">
                <div class="vx-col sm:w-1/2 w-full">
                  <vs-button
                    style="
                      padding: 0.15rem 2rem !important;
                      padding-left: 0px !important;
                      background-color: #6c7b8b !important;
                      width: 40px;
                    "
                    @click="detayGetir(data)"
                  >
                    <vx-tooltip
                      text="Detay"
                      style="text-align: center; margin: auto"
                    >
                      <vs-avatar
                        style="height: 100%"
                        icon-pack="feather"
                        icon="icon-search"
                      />
                    </vx-tooltip>
                  </vs-button>
                </div>

                <div
                  class="vx-col sm:w-1/2 w-full"
                  style="margin-left: -5px"
                  v-if="yazdirGorunmeYetkisi"
                >
                  <vs-button
                    style="
                      padding: 0.15rem 2rem !important;
                      padding-left: 0px !important;
                      background-color: #6c7b8b !important;
                      width: 40px;
                    "
                    @click="printExcelPopup(data)"
                  >
                    <vx-tooltip
                      text="Yazdır"
                      style="text-align: center; margin: auto"
                    >
                      <vs-avatar
                        style="height: 100%"
                        icon-pack="feather"
                        icon="icon-printer"
                      />
                    </vx-tooltip>
                  </vs-button>
                </div>
              </div>
            </template>
          </DxDataGrid>
        </div>
      </div>
    </div>

    <vs-popup
      class="holamundo"
      title="Uyarı"
      height="auto"
      :active.sync="seciliPopup"
    >
      <div class="text" style="margin: 5% !important">
        <p style="text-align: center !important">
          <b
            >Sevk Emrinin Tüm Bakiyesini Göndermek İstediğinize Eminmisiniz ?</b
          >
        </p>
      </div>

      <div class="vx-row" style="margin: 5% !important">
        <div class="vx-col sm:w-1/2 w-full">
          <vs-button
            color="success"
            type="border"
            class="w-full"
            @click="aktarimKontrol('tumunuGonder')"
          >
            Evet
          </vs-button>
        </div>

        <div class="vx-col sm:w-1/2 w-full">
          <vs-button
            class="w-full"
            color="danger"
            type="border"
            @click="closePopup()"
          >
            Hayır
          </vs-button>
        </div>
      </div>
    </vs-popup>

    <vs-popup
      fullscreen
      class="holamundo"
      title="Detay"
      height="auto"
      style="z-index: 9 !important"
      :active.sync="detayPopup"
    >
      <div class="vx-row" style="margin: 1% !important">
        <div class="vx-col w-full lg:w-8/12">
          <label>Açıklama Alanı</label>
          <vs-input class="w-full" size="big" disabled v-model="sevkaciklama" />
        </div>

        <div class="vx-col w-full lg:w-4/12">
          <div class="detay-popup-actions">
            <vs-button
              v-if="yazdirGorunmeYetkisi"
              color="warning"
              @click="yazdir()"
            >
              Yazdır
            </vs-button>

            <vs-button
              :style="`display: ${cevapVer}`"
              @click="aktarimKontrol('normal')"
            >
              İrsaliye Oluştur
            </vs-button>

            <vs-button
              :style="`display: ${cevapVer}`"
              @click="aktarimKontrol('tumunuGonder')"
            >
              TÜMÜNE SEVK VER VE GÖNDER
            </vs-button>
          </div>
        </div>
      </div>

      <div class="vx-row" style="margin: 1% !important">
        <div class="vx-col w-full">
          <div ref="detayGridWrapper">
            <DxDataGrid
              ref="detayGrid"
              :data-source="detaySource"
              :height="detayGridHeight"
              :word-wrap-enabled="true"
              :show-borders="true"
              :show-row-lines="true"
              :row-alternation-enabled="false"
              :allow-column-reordering="true"
              :allow-column-resizing="true"
              :column-auto-width="true"
              :remote-operations="true"
              :column-min-width="100"
              @row-updated="sevkMikKontrol"
              @context-menu-preparing="onContextMenuPreparing"
              @toolbar-preparing="onDetayToolbarPreparing"
            >
              <DxPaging :enabled="false" />
              <DxPager
                :show-page-size-selector="true"
                :allowed-page-sizes="pageSizes"
                :show-info="true"
              />

              <DxColumnFixing :enabled="true" />
              <DxHeaderFilter :visible="true" />
              <DxFilterRow :visible="true" />
              <DxFilterPanel :visible="true" />
              <DxColumnChooser :enabled="true" />
              <DxGroupPanel :visible="true" />
              <DxGrouping :auto-expand-all="true" />
              <DxExport :enabled="true" :allow-export-selected-data="true" />

              <DxEditing
                :allow-updating="true"
                :allow-adding="false"
                :allow-deleting="false"
                mode="cell"
              />

              <DxColumn
                :width="90"
                data-field="SEVKEMRINO"
                caption="Sevk Emri No"
                :allow-editing="false"
              />

              <DxColumn
                :width="40"
                data-field="EVRAKNO"
                caption="Sipariş No"
                :allow-editing="false"
              />

              <DxColumn
                :width="100"
                data-field="ARTNO"
                caption="Art No"
                :allow-editing="false"
                :visible="false"
              />

              <DxColumn
                :width="80"
                data-field="KOD"
                caption="Stok Kodu"
                :allow-editing="false"
              />

              <DxColumn
                :width="210"
                data-field="AD"
                caption="Stok Adı"
                :allow-editing="false"
              />

              <DxColumn
                :width="80"
                data-field="SEVKADRESI"
                caption="Lokasyon"
                :allow-editing="false"
              />

              <DxColumn
                :width="60"
                data-field="SIPARIS_MIKTAR"
                caption="Sipariş Miktarı"
                cssClass="ColumnsAutomatic3"
                alignment="right"
                format="#,##0.###"
                data-type="number"
                :allow-editing="false"
              />

              <DxColumn
                :width="60"
                data-field="SEVK_EDILEN_MIKTAR"
                caption="Sevk Edilen Miktar"
                cssClass="ColumnsAutomatic3"
                alignment="right"
                format="#,##0.###"
                data-type="number"
                :allow-editing="false"
              />

              <DxColumn
                :width="60"
                data-field="SIPARIS_BAKIYE_MIKTAR"
                caption="Sipariş Bakiyesi"
                cssClass="ColumnsAutomatic3"
                alignment="right"
                format="#,##0.###"
                data-type="number"
                :allow-editing="false"
              />

              <DxColumn
                :width="60"
                data-field="TOPLAM_SEVK_EMRI_MIKTAR"
                caption="Toplam SE Miktarı"
                cssClass="ColumnsAutomatic"
                alignment="right"
                format="#,##0.###"
                data-type="number"
                :allow-editing="false"
                :visible="detaySeMiktarKolonlariGoster"
              />

              <DxColumn
                :width="60"
                data-field="BU_SEVK_EMRI_MIKTAR"
                caption="Bu SE Miktarı"
                cssClass="ColumnsAutomatic"
                alignment="right"
                format="#,##0.###"
                data-type="number"
                :allow-editing="false"
                :visible="detaySeMiktarKolonlariGoster"
              />

              <DxColumn
                :width="60"
                data-field="BU_SEVK_EMRI_SEVK_EDILEN_MIKTAR"
                caption="Bu SE Sevk Edilen"
                cssClass="ColumnsAutomatic"
                alignment="right"
                format="#,##0.###"
                data-type="number"
                :allow-editing="false"
                :visible="detaySeMiktarKolonlariGoster"
              />

              <DxColumn
                :width="60"
                data-field="BU_SEVK_EMRI_BAKIYE_MIKTAR"
                caption="Bu SE Bakiyesi"
                cssClass="ColumnsAutomatic"
                alignment="right"
                format="#,##0.###"
                data-type="number"
                :allow-editing="false"
                :visible="detaySeMiktarKolonlariGoster"
              />

              <DxColumn
                :width="60"
                data-field="GONDERILEBILIR_MIKTAR"
                caption="Gönderile bilir Miktar"
                cssClass="ColumnsAutomatic2"
                alignment="right"
                format="#,##0.###"
                data-type="number"
                :allow-editing="false"
              />

              <DxColumn
                :width="30"
                data-field="SF_SF_UNIT"
                caption="Birim"
                :allow-editing="false"
              />

              <DxColumn
                :width="60"
                data-field="YENI_SEVK_MIKTAR"
                caption="Yeni Sevk Miktarı"
                cssClass="ColumnsAutomatic2"
                alignment="right"
                format="#,##0.###"
                data-type="number"
                :allow-editing="true"
              />

              <DxColumn
                :width="60"
                data-field="ST_MIKTAR"
                caption="ERP Stok Miktarı"
                alignment="right"
                format="#,##0.###"
                data-type="number"
                :allow-editing="false"
              />

              <DxColumn
                :width="60"
                data-field="D7K_STOK_MIKTAR"
                caption="D7k Stok Miktarı"
                alignment="right"
                format="#,##0.###"
                data-type="number"
                :allow-editing="false"
              />

              <DxColumn
                :width="60"
                :fixed="true"
                caption="İşlemler"
                fixedPosition="right"
                cellTemplate="detayIslemTemplate"
              />

              <template #detayIslemTemplate="{ data }">
                <div class="flex flex-wrap">
                  <vx-tooltip
                    text="Sil"
                    v-if="
                      data.data.OLUSTURAN &&
                      data.data.OLUSTURAN.trim() == olusturanEmail
                    "
                  >
                    <vs-button
                      style="margin-left: 5px"
                      radius
                      color="danger"
                      type="filled"
                      icon-pack="feather"
                      icon="icon-delete"
                      @click="
                        () => {
                          popupDeleteQuestion = true;
                          selectedQuestion = data.data;
                        }
                      "
                    />
                  </vx-tooltip>

                  <vx-tooltip text="Güncelle">
                    <vs-button
                      style="margin-left: 5px"
                      radius
                      color="warning"
                      type="filled"
                      icon-pack="feather"
                      icon="icon-edit"
                      @click="SevkEdit(data)"
                    />
                  </vx-tooltip>
                </div>
              </template>
            </DxDataGrid>
          </div>
        </div>
      </div>
    </vs-popup>

    <vs-popup
      class="holamundo"
      title="Uyarı"
      height="auto"
      :active.sync="popupDeleteQuestion"
    >
      <div class="text" style="margin: 5% !important">
        <p style="text-align: center !important">
          <b>Silme İşlemi Yapmak İstediğinize Emin Misiniz?</b>
        </p>
      </div>

      <div class="vx-row" style="margin: 5% !important">
        <div class="vx-col sm:w-1/2 w-full">
          <vs-button
            color="success"
            type="border"
            class="w-full"
            @click="deleteQuestion()"
          >
            Evet
          </vs-button>
        </div>

        <div class="vx-col sm:w-1/2 w-full">
          <vs-button
            class="w-full"
            color="danger"
            type="border"
            @click="closePopup()"
          >
            Hayır
          </vs-button>
        </div>
      </div>
    </vs-popup>

    <vs-popup
      class="holamundo"
      title="Sevk Emri Miktar Güncelle"
      height="auto"
      :active.sync="popupEdit"
    >
      <div class="vx-row" style="margin-top: 10px">
        <div class="vx-col w-full" style="margin-top: 7px; text-align: center">
          <span style="color: red"> Sipariş Miktarı: {{ maxSevkMiktar }} </span>
        </div>
      </div>

      <div class="vx-row" style="margin-top: 10px">
        <div class="vx-col w-full" style="margin-top: 7px; text-align: center">
          <span style="color: red">
            Bu SE Sevk Edilen Miktar: {{ minSevkMiktar }}
          </span>
        </div>
      </div>

      <div class="vx-row" style="margin-top: 10px">
        <div class="vx-col sm:w-4/12" style="margin-top: 7px"></div>

        <div class="vx-col sm:w-4/12">
          <span>Bu SE Miktarı</span>
          <vs-input
            class="w-full"
            type="number"
            v-model="sevkMiktar"
            @change="sevkEmriSatirGuncelle()"
          />
        </div>

        <div class="vx-col sm:w-4/12"></div>
      </div>
    </vs-popup>

    <vs-popup
      class="holamundo"
      title="Uyarı"
      height="auto"
      :active.sync="yazdirPopup"
    >
      <div class="vx-row" style="margin: 5% !important">
        <div class="vx-col w-full">
          <vs-table width="100%" height="100%" :data="[1]" style="color: red">
            <template style="border: 1px solid #f8f8f8">
              <vs-th style="border: none; text-align: center">Form Adı</vs-th>
              <vs-th style="border: none; text-align: center">İşlem</vs-th>
            </template>

            <template>
              <tbody style="border: 1px solid #f8f8f8">
                <vs-tr style="border: 1px solid #f8f8f8">
                  <vs-td style="border: 1px solid #f8f8f8">
                    <h5>İç Piyasa Formu</h5>
                  </vs-td>

                  <vs-td style="border: 1px solid #f8f8f8">
                    <vs-button
                      color="success"
                      class="w-full"
                      width="120px"
                      @click="icPiyasa()"
                    >
                      Yazdır
                    </vs-button>
                  </vs-td>
                </vs-tr>
              </tbody>
            </template>
          </vs-table>
        </div>
      </div>
    </vs-popup>

    <vs-popup
      class="holamundo"
      title="Uyarı"
      height="auto"
      :active.sync="popupEvrakBirlestir"
    >
      <div class="text" style="margin: 5% !important">
        <p style="text-align: center !important">
          <b>Sevk Emirlerini Birleştirmek İstediğinize Eminmisiniz ?</b>
        </p>

        <p style="text-align: center !important">
          <b>{{ evraklar }}</b>
        </p>
      </div>

      <div class="vx-row" style="margin: 5% !important">
        <div class="vx-col sm:w-1/2 w-full">
          <vs-button
            color="success"
            type="border"
            class="w-full"
            @click="evrakBirlestir()"
          >
            Evet
          </vs-button>
        </div>

        <div class="vx-col sm:w-1/2 w-full">
          <vs-button
            class="w-full"
            color="danger"
            type="border"
            @click="closePopup()"
          >
            Hayır
          </vs-button>
        </div>
      </div>
    </vs-popup>

    <vs-popup
      class="holamundo"
      title="Uyarı"
      height="auto"
      :active.sync="proformayazdirPopup"
    >
      <div class="vx-row" style="margin: 5% !important">
        <div class="vx-col w-full">
          <vs-table
            width="100%"
            height="100%"
            :data="[1, 2]"
            style="color: red"
          >
            <template style="border: 1px solid #f8f8f8">
              <vs-th style="border: none; text-align: center">Form Adı</vs-th>
              <vs-th style="border: none; text-align: center">İşlem</vs-th>
            </template>

            <template>
              <tbody style="border: 1px solid #f8f8f8">
                <vs-tr style="border: 1px solid #f8f8f8">
                  <vs-td style="border: 1px solid #f8f8f8">
                    <h5>İhracat Proforma</h5>
                  </vs-td>

                  <vs-td style="border: 1px solid #f8f8f8">
                    <vs-button
                      color="success"
                      class="w-full"
                      width="120px"
                      @click="printExcelihracat()"
                    >
                      Yazdır
                    </vs-button>
                  </vs-td>
                </vs-tr>
              </tbody>

              <tbody style="border: 1px solid #f8f8f8">
                <vs-tr style="border: 1px solid #f8f8f8">
                  <vs-td style="border: 1px solid #f8f8f8">
                    <h5>İhraç Proforma</h5>
                  </vs-td>

                  <vs-td style="border: 1px solid #f8f8f8">
                    <vs-button
                      color="success"
                      class="w-full"
                      width="120px"
                      @click="printExcelihrac()"
                    >
                      Yazdır
                    </vs-button>
                  </vs-td>
                </vs-tr>
              </tbody>
            </template>
          </vs-table>
        </div>
      </div>
    </vs-popup>
  </div>
</template>

<script>
import {
  DxDataGrid,
  DxColumn,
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
  DxEditing,
  DxLookup,
  DxForm,
  DxPaging,
  DxSearchPanel,
  DxFilterBuilderPopup,
  DxScrolling,
  DxRequiredRule,
  DxEmailRule,
  DxPatternRule,
  DxAsyncRule,
  DxTotalItem,
  DxSummary,
} from "devextreme-vue/data-grid";

import contextMenu from "../ui-elements/MixingMenu";
import moment from "moment";
import notify from "devextreme/ui/notify";
import { BTabs, BTab } from "bootstrap-vue";
import DxButton from "devextreme-vue/button";
import DxCheckBox from "devextreme-vue/check-box";
import { DxItem } from "devextreme-vue/form";
import DataSource from "devextreme/data/data_source";
import ArrayStore from "devextreme/data/array_store";
import DatePicker from "vue2-datepicker";
import DxDateBox from "devextreme-vue/date-box";
import { DxPopup } from "devextreme-vue/popup";
import { DxScrollView } from "devextreme-vue/scroll-view";
import * as lang from "vuejs-datepicker/src/locale";
import {
  setupContentAreaHeight,
  teardownContentAreaHeight,
  updateContentHeight,
  updateBoundaryHeight,
} from "../dinamicviewer/dinamicContentHeight";

export default {
  mixins: [contextMenu],

  components: {
    BTabs,
    BTab,
    DxDataGrid,
    DxColumn,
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
    DxEditing,
    DxPopup,
    DxLookup,
    DxForm,
    DxPaging,
    DxSearchPanel,
    DxFilterBuilderPopup,
    DxScrolling,
    DxRequiredRule,
    DxEmailRule,
    DxPatternRule,
    DxAsyncRule,
    DxItem,
    DxButton,
    DxCheckBox,
    DxScrollView,
    DxDateBox,
    DxSummary,
    DxTotalItem,
    DatePicker,
  },

  data() {
    return {
      cevapVer: "none",
      yazdirGorunmeYetkisi: false,

      filterBuilderPopupPosition: {
        of: window,
        at: "top",
        my: "top",
        offset: { y: 10 },
      },

      pageSizes: [50, 100, 200, 500],

      gridHeight: 400,
      detayGridHeight: 400,

      dataSource: new DataSource({
        store: new ArrayStore({
          key: "SEVKEMRINO",
          data: [],
        }),
      }),

      detaySource: new DataSource({
        store: new ArrayStore({
          key: "SEVKEMRIID",
          data: [],
        }),
      }),

      kriterDateFormat: { year: "4-digit", month: "narrow", day: "2-digit" },

      selectedRow: {},
      selectedRows: [],
      selectedQuestion: {},
      aktarimKontrolSatirlari: [],
      detaySeciliSatir: {},

      detayPopup: false,
      seciliPopup: false,
      popupEdit: false,
      popupDeleteQuestion: false,
      yazdirPopup: false,
      popupEvrakBirlestir: false,
      proformayazdirPopup: false,

      olusturanEmail: "",

      sevkMiktar: 0,
      minSevkMiktar: 0,
      maxSevkMiktar: 0,

      languages: lang,

      buttonVisible: true,
      evraklar: [],
      printRow: "",
      printRows: "",
      acikkapali: "A",
      sevkaciklama: "",
      detaySeMiktarKolonlariGoster: false,
    };
  },

  mounted() {
    setupContentAreaHeight(this, "gridWrapper", "gridHeight");
    this.$nextTick(() => this.updateGridHeight());

    this.irsaliyeOlusturYetkisi();
    this.yazdirGormeYetkisi();

    var userData = JSON.parse(localStorage.getItem("UserData"));
    this.olusturanEmail = userData.email;
  },

  beforeDestroy() {
    teardownContentAreaHeight(this);
    this.teardownDetayGridHeight();
  },

  watch: {
    detayPopup(value) {
      if (value) {
        this.$nextTick(() => this.setupDetayGridHeight());
      } else {
        this.teardownDetayGridHeight();
      }
    },

    selectedRows() {
      this.buttonVisible = this.selectedRows.length <= 1;
      this.updateBirlestirToolbarState();
    },
  },

  methods: {
    createDataSource(data, keyField) {
      return new DataSource({
        store: new ArrayStore({
          key: keyField,
          data: data || [],
        }),
      });
    },

    toNumber(value) {
      var numberValue = Number(value || 0);
      return isNaN(numberValue) ? 0 : numberValue;
    },

    hesaplaDetaySatirMiktarlari(satir) {
      satir.SIPARIS_MIKTAR = this.toNumber(satir.SIPARIS_MIKTAR);
      satir.SEVK_EDILEN_MIKTAR = this.toNumber(satir.SEVK_EDILEN_MIKTAR);
      satir.SIPARIS_BAKIYE_MIKTAR = this.toNumber(satir.SIPARIS_BAKIYE_MIKTAR);

      satir.TOPLAM_SEVK_EMRI_MIKTAR = this.toNumber(
        satir.TOPLAM_SEVK_EMRI_MIKTAR
      );

      satir.BU_SEVK_EMRI_MIKTAR = this.toNumber(satir.BU_SEVK_EMRI_MIKTAR);

      satir.BU_SEVK_EMRI_SEVK_EDILEN_MIKTAR = this.toNumber(
        satir.BU_SEVK_EMRI_SEVK_EDILEN_MIKTAR
      );

      satir.BU_SEVK_EMRI_BAKIYE_MIKTAR =
        satir.BU_SEVK_EMRI_MIKTAR - satir.BU_SEVK_EMRI_SEVK_EDILEN_MIKTAR;

      if (satir.BU_SEVK_EMRI_BAKIYE_MIKTAR < 0) {
        satir.BU_SEVK_EMRI_BAKIYE_MIKTAR = 0;
      }

      if (satir.SIPARIS_BAKIYE_MIKTAR < 0) {
        satir.SIPARIS_BAKIYE_MIKTAR = 0;
      }

      satir.GONDERILEBILIR_MIKTAR = Math.min(
        satir.SIPARIS_BAKIYE_MIKTAR,
        satir.BU_SEVK_EMRI_BAKIYE_MIKTAR
      );

      if (satir.GONDERILEBILIR_MIKTAR < 0) {
        satir.GONDERILEBILIR_MIKTAR = 0;
      }

      satir.YENI_SEVK_MIKTAR = this.toNumber(satir.YENI_SEVK_MIKTAR);
      satir.ST_MIKTAR = this.toNumber(satir.ST_MIKTAR);
      satir.D7K_STOK_MIKTAR = this.toNumber(satir.D7K_STOK_MIKTAR);

      return satir;
    },

    hesaplaTumDetaySatirlari() {
      var satirlar = this.detaySource.store()._array || [];

      satirlar.forEach((satir) => {
        this.hesaplaDetaySatirMiktarlari(satir);
      });

      this.detaySource.reload();
    },

    updateBirlestirToolbarState() {
      this.$nextTick(() => {
        const grid = this.$refs.mainGrid && this.$refs.mainGrid.instance;
        if (!grid) return;

        const headerPanel = grid.getView("headerPanel");
        if (headerPanel && headerPanel.setToolbarItemDisabled) {
          headerPanel.setToolbarItemDisabled(
            "birlestirButton",
            this.buttonVisible
          );
        }
      });
    },

    updateGridHeight() {
      updateContentHeight(this, "gridWrapper", "gridHeight");
    },

    setupDetayGridHeight() {
      this.teardownDetayGridHeight();

      const handler = () => this.updateDetayGridHeight();
      this._detayGridHeightHandler = handler;
      window.addEventListener("resize", handler);

      this.$nextTick(() => {
        const wrapperEl = this.$refs.detayGridWrapper;
        if (!wrapperEl) return;

        const popupContent = wrapperEl.closest(".vs-popup--content");
        if (popupContent && typeof ResizeObserver !== "undefined") {
          this._detayPopupObserver = new ResizeObserver(handler);
          this._detayPopupObserver.observe(popupContent);
        }

        handler();
      });
    },

    teardownDetayGridHeight() {
      if (this._detayGridHeightHandler) {
        window.removeEventListener("resize", this._detayGridHeightHandler);
        this._detayGridHeightHandler = null;
      }

      if (this._detayPopupObserver) {
        this._detayPopupObserver.disconnect();
        this._detayPopupObserver = null;
      }
    },

    updateDetayGridHeight() {
      updateBoundaryHeight(
        this,
        "detayGridWrapper",
        "detayGridHeight",
        ".vs-popup--content"
      );
    },

    onDetayToolbarPreparing(e) {
      if (
        e.toolbarOptions.items.some(
          (item) => item.name === "detayListeleButton"
        )
      ) {
        return;
      }

      const exportIndex = e.toolbarOptions.items.findIndex(
        (item) => item.name === "exportButton"
      );
      const insertIndex =
        exportIndex >= 0 ? exportIndex : e.toolbarOptions.items.length;

      const listeleItem = {
        location: "after",
        locateInMenu: "never",
        sortIndex: 28,
        widget: "dxButton",
        name: "detayListeleButton",
        options: {
          text: "Listele",
          hint: "Listele",
          icon: "bulletlist",
          stylingMode: "contained",
          type: "normal",
          elementAttr: {
            class: "dinamic-table-listele-button",
          },
          onClick: () => this.listeleDetay(),
        },
      };

      const gosterGizleItem = {
        location: "after",
        locateInMenu: "never",
        sortIndex: 27,
        widget: "dxButton",
        name: "detaySeMiktarKolonToggleButton",
        options: {
          text: this.detaySeMiktarKolonlariGoster ? "Özet" : "Detay",
          hint: "SE miktar kolonlarını göster/gizle",
          icon: "columnchooser",
          stylingMode: "contained",
          type: "default",
          onInitialized: (ev) => {
            this._detaySeMiktarToggleBtn = ev.component;
          },
          onClick: () => this.toggleDetaySeMiktarKolonlari(),
        },
      };

      e.toolbarOptions.items.splice(
        insertIndex,
        0,
        gosterGizleItem,
        listeleItem
      );
    },

    onToolbarPreparing(e) {
      if (
        e.toolbarOptions.items.some((item) => item.name === "birlestirButton")
      ) {
        return;
      }

      const exportIndex = e.toolbarOptions.items.findIndex(
        (item) => item.name === "exportButton"
      );
      const insertIndex =
        exportIndex >= 0 ? exportIndex : e.toolbarOptions.items.length;

      const birlestirItem = {
        location: "after",
        locateInMenu: "never",
        sortIndex: 20,
        widget: "dxButton",
        name: "birlestirButton",
        options: {
          text: "Sevk Emirlerini Birleştir",
          hint: "Sevk Emirlerini Birleştir",
          icon: "group",
          stylingMode: "contained",
          type: "success",
          disabled: this.buttonVisible,
          onClick: () => this.birlestir(),
        },
      };

      const acikKapaliItem = {
        location: "after",
        locateInMenu: "never",
        sortIndex: 25,
        name: "acikKapaliFilter",
        template: (_, __, container) => {
          this.renderAcikKapaliFilter(container);
        },
      };

      const listeleItem = {
        location: "after",
        locateInMenu: "never",
        sortIndex: 28,
        widget: "dxButton",
        options: {
          text: "Listele",
          hint: "Listele",
          icon: "bulletlist",
          stylingMode: "contained",
          type: "normal",
          elementAttr: {
            class: "dinamic-table-listele-button",
          },
          onClick: () => this.listele(),
        },
      };

      e.toolbarOptions.items.splice(insertIndex, 0, listeleItem);
      e.toolbarOptions.items.splice(insertIndex, 0, acikKapaliItem);
      e.toolbarOptions.items.splice(insertIndex, 0, birlestirItem);
    },

    renderAcikKapaliFilter(container) {
      container.innerHTML = "";
      this._acikKapaliFilterContainer = container;

      const wrap = document.createElement("div");
      wrap.className = "sevk-emirleri-acikkapali-filter";

      [
        { label: "Açık", value: "A" },
        { label: "Tümü", value: "T" },
      ].forEach(({ label, value }) => {
        const labelEl = document.createElement("label");
        labelEl.className = "sevk-emirleri-acikkapali-radio";

        const input = document.createElement("input");
        input.type = "radio";
        input.name = "sevkAcikKapaliFilter";
        input.value = value;
        input.checked = this.acikkapali === value;
        input.addEventListener("change", () => this.setAcikKapaliFilter(value));

        labelEl.appendChild(input);
        labelEl.append(" " + label);
        wrap.appendChild(labelEl);
      });

      container.appendChild(wrap);
    },

    setAcikKapaliFilter(value) {
      this.acikkapali = value;
      this.syncAcikKapaliRadios();
    },

    syncAcikKapaliRadios() {
      const container = this._acikKapaliFilterContainer;
      if (!container) return;

      container.querySelectorAll('input[type="radio"]').forEach((input) => {
        input.checked = input.value === this.acikkapali;
      });
    },

    parseMacroResponse(response0) {
      const apiData = response0.data;

      if (!apiData || !apiData.data) {
        return {
          result: false,
          message:
            (apiData && apiData.message) || "İşlem sırasında bir hata oluştu.",
          data: "",
        };
      }

      try {
        return JSON.parse(apiData.data);
      } catch (e) {
        try {
          const sanitized = apiData.data.replace(/[\u0000-\u001f]/g, (char) => {
            const map = {
              "\b": "\\b",
              "\f": "\\f",
              "\n": "\\n",
              "\r": "\\r",
              "\t": "\\t",
            };
            return map[char] || "";
          });

          return JSON.parse(sanitized);
        } catch (e2) {
          return {
            result: apiData.succeeded === true,
            message: apiData.message || "İşlem sırasında bir hata oluştu.",
            data: "",
          };
        }
      }
    },

    async printExcelPopup(data) {
      this.printRow = data.data;
      this.proformayazdirPopup = true;
    },

    async printExcelihracat() {
      this.$vs.loading();

      try {
        var response = await this.$http.get(
          "Import/ExcelExport?evrakNo=" +
            this.printRow.SEVKEMRINO +
            "&compKey=OlusturulmusSevkEmirleri" +
            "&gkey=SevkGenelBilgileriihracat" +
            "&ekey=SevkEvrakBilgileriihracat" +
            "&skey=SevkSatirBilgileriihracat"
        );

        window.open(response.data, "_blank");
        this.proformayazdirPopup = false;
      } finally {
        this.$vs.loading.close();
      }
    },

    async printExcelihrac() {
      this.$vs.loading();

      try {
        var response = await this.$http.get(
          "Import/ExcelExport?evrakNo=" +
            this.printRow.SEVKEMRINO +
            "&compKey=OlusturulmusSevkEmirleri" +
            "&gkey=SevkGenelBilgileriihrac" +
            "&ekey=SevkEvrakBilgileriihrac" +
            "&skey=SevkSatirBilgileriihrac"
        );

        window.open(response.data, "_blank");
        this.proformayazdirPopup = false;
      } finally {
        this.$vs.loading.close();
      }
    },

    async birlestir() {
      var miktarKontrol = "bos";
      var evrakKontrol = [];
      this.evraklar = [];
      var say = 0;

      if (!this.selectedRows || this.selectedRows.length <= 1) {
        notify(
          "Birleştirmek için en az iki sevk emri seçmelisiniz.",
          "error",
          2000
        );
        return;
      }

      this.$vs.loading();

      this.selectedRows.forEach(async (s) => {
        this.kriterler1 = {
          metin1: s.SEVKEMRINO,
          queryKey: "OlusturulanSevkEmirleriBirlesimKontrol",
        };

        await this.$http
          .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
          .then((response) => {
            if (response.status == 200) {
              say = say + 1;
              var cevap = JSON.parse(response.data.data.dataJson);

              if (cevap.length > 0) {
                this.evraklar.push(s.SEVKEMRINO);

                if (Number(cevap[0].SEVK_EDILEN_MIKTAR || 0) > 0) {
                  miktarKontrol = "dolu";
                  evrakKontrol.push(s.SEVKEMRINO);
                }

                if (this.selectedRows.length == say) {
                  this.$vs.loading.close();
                  this.kontrol(miktarKontrol, evrakKontrol);
                }
              }
            }
          })
          .catch((error) => {
            this.$vs.loading.close();
            this.$vs.notify({
              title: "Hata",
              text:
                error.response && error.response.data
                  ? error.response.data.Message
                  : error.message,
              color: "red",
              position: "top-center",
            });
          });
      });

      this.$vs.loading.close();
    },

    async kontrol(miktarKontrol, evrakKontrol) {
      if (miktarKontrol == "dolu") {
        this.$vs.dialog({
          color: "danger",
          title: "Hata",
          text: evrakKontrol + " Nolu Evrak Birleştirilemez",
          acceptText: "Kapat",
          accept: null,
        });
      } else if (miktarKontrol == "bos") {
        this.popupEvrakBirlestir = true;
      }
    },

    async evrakBirlestir() {
      this.$vs.loading();

      var syc = await this.sayac();
      syc = "SE" + syc;
      var say = 0;

      this.selectedRows.forEach((s) => {
        say = say + 1;

        var request = {
          queryKey: "SevkEmriSiparisBirlestir",
          args: [
            {
              key: "@ESAYAC",
              value: s.SEVKEMRINO,
            },
            {
              key: "@YSAYAC",
              value: syc.toString(),
            },
          ],
        };

        this.$http
          .post("v1/Dynamic/GetAllWithParams", request)
          .then((response) => {
            this.$vs.loading.close();

            if (response.status == 200) {
              this.dataSource.store().remove(s.SEVKEMRINO);

              if (this.selectedRows.length == say) {
                this.$vs.loading.close();
                this.popupEvrakBirlestir = false;
                this.dataSource = this.createDataSource([], "SEVKEMRINO");
                this.listele();
              }
            }
          })
          .catch((error) => {
            this.$vs.loading.close();
            this.$vs.notify({
              title: "Hata",
              text:
                error.response && error.response.data
                  ? error.response.data
                  : error.message,
              color: "danger",
              position: "top-center",
            });
          });
      });
    },

    onSelectionChanged(e) {
      e.selectedRowsData.forEach((s) => {
        if (e.selectedRowsData[0].CARIKODU != s.CARIKODU) {
          e.component.deselectRows(s.ID);
          notify("Cari Kodları Eşleşmedi !", "error", 2000);
          return;
        }

        if (e.selectedRowsData[0].AddressCode != s.AddressCode) {
          e.component.deselectRows(s.ID);
          notify("Adresler Eşleşmedi !", "error", 2000);
          return;
        }

        if (s.AddressCode == "" || s.AddressCode == null) {
          e.component.deselectRows(s.ID);
          notify("Adres Kodu Boş !", "error", 2000);
          return;
        }
      });

      this.selectedRows = e.selectedRowsData;
    },

    async sayac() {
      var response = await this.$http.get(
        "Sayac/Generate?count=1&name=SEVKSAYAC"
      );

      return response.data[0];
    },

    async closePopup() {
      this.seciliPopup = false;
      this.popupEvrakBirlestir = false;
      this.popupDeleteQuestion = false;
    },

    async SevkEdit(data) {
      this.detaySeciliSatir = data.data;

      if (this.detaySeciliSatir.OLUSTURAN == this.olusturanEmail) {
        this.kriterler1 = {
          metin1: this.detaySeciliSatir.SEVKEMRIID.toString(),
          queryKey: "OlusturulmusSevkEmirleriSilmeKontrolMiktar",
        };

        await this.$http
          .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
          .then(async (response) => {
            this.$vs.loading.close();

            if (response.status == 200) {
              var gelensatir = JSON.parse(response.data.data.dataJson);

              this.minSevkMiktar = Number(gelensatir[0].SEVKMIKTAR || 0);
              this.maxSevkMiktar = Number(gelensatir[0].SIPMIKTAR || 0);

              var satirdata = this.detaySource.store()._array || [];

              satirdata.forEach((s) => {
                if (s.SEVKEMRIID == this.detaySeciliSatir.SEVKEMRIID) {
                  s.BU_SEVK_EMRI_SEVK_EDILEN_MIKTAR = this.minSevkMiktar;
                  this.hesaplaDetaySatirMiktarlari(s);
                }
              });

              this.popupEdit = true;
            }
          })
          .catch((error) => {
            this.$vs.loading.close();
            this.$vs.notify({
              title: "Hata",
              text:
                error.response && error.response.data
                  ? error.response.data.Message
                  : error.message,
              color: "red",
              position: "top-center",
            });
          });
      } else {
        this.$vs.dialog({
          color: "danger",
          title: "Hata",
          text: "Sevk Emrini Sadece Oluşturan Kişi Güncelleyebilir",
          acceptText: "Kapat",
          accept: null,
        });

        return;
      }
    },

    async sevkEmriSatirGuncelle() {
      var yeniMiktar = Number(this.sevkMiktar || 0);
      var sevkEdilenMiktar = Number(this.minSevkMiktar || 0);
      var siparisMiktar = Number(this.maxSevkMiktar || 0);

      if (yeniMiktar < sevkEdilenMiktar) {
        this.$vs.dialog({
          color: "danger",
          title: "Hata",
          text: "Sevk edilmiş miktardan az olamaz !",
          acceptText: "Kapat",
          accept: null,
        });

        this.sevkMiktar = 0;
        return;
      }

      if (yeniMiktar > siparisMiktar) {
        this.$vs.dialog({
          color: "danger",
          title: "Hata",
          text: "Sipariş miktarından büyük olamaz !",
          acceptText: "Kapat",
          accept: null,
        });

        this.sevkMiktar = 0;
        return;
      }

      this.$vs.loading();

      this.kriterler1 = {
        metin1: this.detaySeciliSatir.SEVKEMRIID.toString(),
        metin2: yeniMiktar.toString(),
        queryKey: "OlusturulmusSevkEmirleriMiktarGuncelle",
      };

      await this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then(async (response) => {
          this.$vs.loading.close();

          if (response.status == 200) {
            var satirdata = this.detaySource.store()._array || [];

            satirdata.forEach((s) => {
              if (s.SEVKEMRIID == this.detaySeciliSatir.SEVKEMRIID) {
                s.BU_SEVK_EMRI_MIKTAR = yeniMiktar;
                this.hesaplaDetaySatirMiktarlari(s);
              }
            });

            this.detaySource.reload();
            this.sevkMiktar = 0;
            this.popupEdit = false;
          }
        })
        .catch((error) => {
          this.$vs.loading.close();
          this.$vs.notify({
            title: "Hata",
            text:
              error.response && error.response.data
                ? error.response.data.Message
                : error.message,
            color: "red",
            position: "top-center",
          });
        });
    },

    async sevkMikKontrol(e) {
      var satir = e.data;

      this.hesaplaDetaySatirMiktarlari(satir);

      var yeniSevkMiktar = Number(satir.YENI_SEVK_MIKTAR || 0);
      var gonderilebilirMiktar = Number(satir.GONDERILEBILIR_MIKTAR || 0);

      if (yeniSevkMiktar < 0) {
        this.$vs.notify({
          title: "Hata",
          text: "Sevk miktarı sıfırdan küçük olamaz !",
          color: "danger",
          position: "top-center",
        });

        satir.YENI_SEVK_MIKTAR = 0;
        return;
      }

      if (yeniSevkMiktar > gonderilebilirMiktar) {
        this.$vs.notify({
          title: "Hata",
          text: "Gönderilebilir miktardan büyük sevk miktarı giremezsiniz !",
          color: "danger",
          position: "top-center",
        });

        satir.YENI_SEVK_MIKTAR = 0;
        return;
      }
    },

    getD7kStokInKriteri(satirlar) {
      var kodlar = [];

      satirlar.forEach((s) => {
        var kod = s.KOD == null ? "" : s.KOD.toString().trim();

        if (kod != "" && !kodlar.includes(kod)) {
          kodlar.push(kod);
        }
      });

      return kodlar
        .map((kod) => "'" + kod.replaceAll("'", "''") + "'")
        .join(",");
    },

    async d7kStokMiktarlariGetir(satirlar, ambcode) {
      var inKriter = this.getD7kStokInKriteri(satirlar);

      if (inKriter == "") {
        return [];
      }

      this.kriterler1 = {
        metin1: inKriter,
        metin2: ambcode,
        queryKey: "D7kStoklariniGetir",
      };

      var response = await this.$http.post(
        "v1/Dynamic/GetQueryReplaceData",
        this.kriterler1
      );

      if (response.status == 200) {
        return JSON.parse(response.data.data.dataJson);
      }

      return [];
    },

    d7kStokMiktarlariniSatirlaraEslestir(satirlar, d7kStoklar) {
      var stokMap = {};

      d7kStoklar.forEach((s) => {
        var kod = s.KOD == null ? "" : s.KOD.toString().trim();

        if (kod != "") {
          stokMap[kod] = Number(s.MIKTAR || 0);
        }
      });

      satirlar.forEach((s) => {
        var kod = s.KOD == null ? "" : s.KOD.toString().trim();

        s.D7K_STOK_MIKTAR = stokMap[kod] || 0;
        this.hesaplaDetaySatirMiktarlari(s);
      });

      return satirlar;
    },

    async loadDetaySatirlar() {
      if (!this.selectedRow || !this.selectedRow.SEVKEMRINO) {
        return;
      }

      this.$vs.loading();
      this.detaySource = this.createDataSource([], "SEVKEMRIID");

      try {
        this.kriterler1 = {
          metin1: this.selectedRow.SEVKEMRINO,
          metin2: this.selectedRow.AMBCODE.toString(),
          queryKey: "OlusturulanSevkEmirleriSatirDetay",
        };

        const response2 = await this.$http.post(
          "v1/Dynamic/GetQueryReplaceData",
          this.kriterler1
        );

        if (response2.status == 200) {
          var satirlar = JSON.parse(response2.data.data.dataJson);

          satirlar = satirlar.map((s) => this.hesaplaDetaySatirMiktarlari(s));

          var d7kStoklar = await this.d7kStokMiktarlariGetir(
            satirlar,
            this.selectedRow.AMBCODE.toString()
          );

          satirlar = this.d7kStokMiktarlariniSatirlaraEslestir(
            satirlar,
            d7kStoklar
          );

          this.detaySource = this.createDataSource(satirlar, "SEVKEMRIID");
          await this.detaySource.reload();
        }
      } catch (error) {
        this.$vs.notify({
          title: "Hata",
          text:
            (error.response &&
              error.response.data &&
              error.response.data.Message) ||
            error.message ||
            "Detay yüklenirken hata oluştu.",
          color: "red",
          position: "top-center",
        });
      } finally {
        this.$vs.loading.close();
      }
    },

    async listeleDetay() {
      await this.loadDetaySatirlar();
    },

    toggleDetaySeMiktarKolonlari() {
      this.detaySeMiktarKolonlariGoster = !this.detaySeMiktarKolonlariGoster;
      if (this._detaySeMiktarToggleBtn) {
        this._detaySeMiktarToggleBtn.option(
          "text",
          this.detaySeMiktarKolonlariGoster ? "Özet" : "Detay"
        );
      }
    },

    async detayGetir(data) {
      this.selectedRow = data.data;
      this.sevkaciklama = this.selectedRow.ACIKLAMA;
      this.detaySeMiktarKolonlariGoster = false;
      if (this._detaySeMiktarToggleBtn) {
        this._detaySeMiktarToggleBtn.option("text", "Detay");
      }
      await this.loadDetaySatirlar();
      this.detayPopup = true;
    },

    aktarimDurumlariniEslestir(satirlar, aktarimSatirlari) {
      const aktarimMap = {};

      (aktarimSatirlari || []).forEach((a) => {
        if (a.SEVKEMRINO) {
          aktarimMap[a.SEVKEMRINO] = a;
        }
      });

      return (satirlar || []).map((satir) => {
        const eslesen = aktarimMap[satir.SEVKEMRINO];
        let durum = "";

        if (eslesen) {
          const hata =
            eslesen.HATA == null ? "" : eslesen.HATA.toString().trim();

          const karsiEvrakNo =
            eslesen.KARSIEVRAKNO == null
              ? ""
              : eslesen.KARSIEVRAKNO.toString().trim();

          if (karsiEvrakNo === "") {
            if (hata === "") {
              durum = eslesen.EVRAKNO + " - LOGO ERP Aktarılmayı bekliyor";
            } else {
              durum =
                eslesen.EVRAKNO + " - LOGO ERP Aktarımda Hata Aldı: " + hata;
            }
          }
        }

        return {
          ...satir,
          DURUM: durum,
        };
      });
    },

    async sevkEmirleriTopluSorgu(satirlar) {
      const sevkEmriNolari = [
        ...new Set(
          (satirlar || [])
            .map((s) => s.SEVKEMRINO)
            .filter((no) => no != null && no !== "")
        ),
      ];

      if (sevkEmriNolari.length === 0) {
        return;
      }

      const metin1 = sevkEmriNolari.join("','");

      const kriterler = {
        metin1: metin1,
        queryKey: "OlusturulmusSevkEmirleriAktarımTopluKontrolu",
      };

      await this.$http
        .post("v1/Dynamic/GetQueryReplaceData", kriterler)
        .then((response) => {
          if (response.status == 200) {
            const aktarimSatirlari = JSON.parse(response.data.data.dataJson);

            const guncelSatirlar = this.aktarimDurumlariniEslestir(
              satirlar,
              aktarimSatirlari
            );

            this.dataSource = this.createDataSource(
              guncelSatirlar,
              "SEVKEMRINO"
            );
            this.dataSource.reload();
            this.updateGridHeight();
          }
        })
        .catch((error) => {
          this.$vs.notify({
            title: "Hata",
            text:
              error.response && error.response.data
                ? error.response.data.Message
                : error.message,
            color: "red",
            position: "top-center",
          });
        });
    },

    async listele() {
      this.dataSource = this.createDataSource([]);

      this.$vs.loading();

      this.kriterler1 = {
        metin1: this.acikkapali,
        queryKey: "OlusturulmusSevkEmirleriniGetir",
      };

      await this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then(async (response) => {
          this.$vs.loading.close();

          if (response.status == 200) {
            this.$vs.notify({
              title: "Başarılı",
              text: "İşlem Başarılı.",
              color: "success",
              position: "top-center",
            });

            var satirlar = JSON.parse(response.data.data.dataJson);

            this.dataSource = this.createDataSource(satirlar, "SEVKEMRINO");
            this.dataSource.reload();

            if (satirlar.length > 0) {
              this.sevkEmirleriTopluSorgu(satirlar);
            }

            this.updateGridHeight();
          }
        })
        .catch((error) => {
          this.$vs.loading.close();
          this.$vs.notify({
            title: "Hata",
            text:
              error.response && error.response.data
                ? error.response.data.Message
                : error.message,
            color: "red",
            position: "top-center",
          });
          this.updateGridHeight();
        });
    },

    async aktarimKontrol(type) {
      if (!this.selectedRow || !this.selectedRow.SEVKEMRINO) {
        this.$vs.notify({
          title: "Hata",
          text: "Lütfen bir sevk emri seçiniz !",
          color: "danger",
          position: "top-center",
        });
        return;
      }

      this.kriterler1 = {
        metin1: this.selectedRow.SEVKEMRINO,
        queryKey: "OlusturulmusSevkEmirleriAktarımKontrolu",
      };

      this.$vs.loading();

      await this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then((response) => {
          this.$vs.loading.close();

          if (response.status == 200) {
            var satirlar = JSON.parse(response.data.data.dataJson);

            if (satirlar.length > 0) {
              this.detayPopup = false;
              this.listele();

              this.$vs.dialog({
                title: "Dikkat",
                text: "İrsaliye Logoya aktarılmayı bekliyor. !",
                color: "warning",
                acceptText: "Tamam",
              });

              return;
            }

            if (type == "tumunuGonder") {
              this.tumunuGonder();
            } else if (type == "normal") {
              this.irsaliyeOlustur();
            }
          }
        })
        .catch((error) => {
          this.$vs.loading.close();

          this.$vs.notify({
            title: "Hata",
            text:
              error.response && error.response.data
                ? error.response.data.Message
                : error.message,
            color: "red",
            position: "top-center",
          });
        });
    },

    buildIrsaliyeModelSatirlari(satirdata) {
      const evraksatirlari = [];

      satirdata.forEach((or) => {
        this.hesaplaDetaySatirMiktarlari(or);

        const yeniSevkMiktar = Number(or.YENI_SEVK_MIKTAR || 0);
        const dnMiktar = Number(or.DN_MIKTAR) || 1;

        const reqItem = {
          Code: or.KOD,
          NewUnit: yeniSevkMiktar / dnMiktar,
          UnitType: or.SF_SF_UNIT,
          ArtNo: or.ARTNO,
          SevkEmriId: or.SEVKEMRIID.toString(),
          SevkEmriNo: or.SEVKEMRINO,
          Price: or.PRICEUNIT,
          VatRate: or.KDV,
          DN_MIKTAR: dnMiktar,
        };

        if (yeniSevkMiktar > 0) {
          evraksatirlari.push(reqItem);
        }
      });

      const satirToplamBilgileri = Object.values(
        satirdata
          .filter((or) => Number(or.YENI_SEVK_MIKTAR) > 0)
          .reduce((acc, or) => {
            const kod = or.KOD;
            const dnMiktar = Number(or.DN_MIKTAR) || 1;
            const sevkMiktar = Number(or.YENI_SEVK_MIKTAR) || 0;

            if (!acc[kod]) {
              acc[kod] = {
                KOD: kod,
                TOPLAMMIKTAR: 0,
              };
            }

            acc[kod].TOPLAMMIKTAR += sevkMiktar / dnMiktar;

            return acc;
          }, {})
      );

      return {
        evraksatirlari,
        satirToplamBilgileri,
      };
    },

    async irsaliyeOlustur() {
      this.$vs.dialog({
        type: "confirm",
        color: "danger",
        title: `İrsaliye Oluştur`,
        text: "İrsaliye oluşturmak istediğinize eminmisiniz..?",
        acceptText: "Gönder",
        cancelText: "Vazgeç",
        accept: async () => {
          var satirdata = this.detaySource.store()._array || [];

          const modelSatirlari = this.buildIrsaliyeModelSatirlari(satirdata);

          if (modelSatirlari.evraksatirlari.length > 0) {
            this.$vs.loading();

            var jsonmodel = {
              EvrakBilgileri: {
                CARIKODU: this.selectedRow.CARIKODU,
                CARIKODU_AD: this.selectedRow.CARIKODU_AD,
                AddressCode: this.selectedRow.AddressCode,
                AMBCODE: this.selectedRow.AMBCODE.toString(),
              },
              SatirBilgileri: modelSatirlari.evraksatirlari,
              SatirToplamBilgileri: modelSatirlari.satirToplamBilgileri,
            };

            var request = {
              FunctionName: "d7kRun",
              MacroName: "D7KSUP007",
              JsonParams: JSON.stringify(jsonmodel),
              MacroKey: "WebSevkIrsaliyesiOlustur",
            };

            await this.$http
              .post("Com/RunMacroWithAuth", request)
              .then(async (response0) => {
                var response = this.parseMacroResponse(response0);

                if (response.result == true) {
                  this.detayPopup = false;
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
          } else {
            this.$vs.notify({
              title: "Hata",
              text: "Lütfen Sevk Miktarı Girdiğinize Emin Olun !",
              color: "danger",
              position: "top-center",
            });

            return;
          }
        },
      });
    },

    async tumunuGonder() {
      this.$vs.dialog({
        type: "confirm",
        color: "danger",
        title: `Tümünü Göndermek`,
        text: "Tümünü Göndermek İstediğinize Eminmisiniz..?",
        acceptText: "Gönder",
        cancelText: "Vazgeç",
        accept: async () => {
          var satirdata = this.detaySource.store()._array || [];

          satirdata.forEach((or) => {
            this.hesaplaDetaySatirMiktarlari(or);
            or.YENI_SEVK_MIKTAR = Number(or.GONDERILEBILIR_MIKTAR || 0);
          });

          this.seciliPopup = false;

          const modelSatirlari = this.buildIrsaliyeModelSatirlari(satirdata);

          if (modelSatirlari.evraksatirlari.length > 0) {
            this.$vs.loading();

            var jsonmodel = {
              EvrakBilgileri: {
                CARIKODU: this.selectedRow.CARIKODU,
                CARIKODU_AD: this.selectedRow.CARIKODU_AD,
                AddressCode: this.selectedRow.AddressCode,
                AMBCODE: this.selectedRow.AMBCODE.toString(),
              },
              SatirBilgileri: modelSatirlari.evraksatirlari,
              SatirToplamBilgileri: modelSatirlari.satirToplamBilgileri,
            };

            var request = {
              FunctionName: "d7kRun",
              MacroName: "D7KSUP007",
              JsonParams: JSON.stringify(jsonmodel),
              MacroKey: "WebSevkIrsaliyesiOlustur",
            };

            await this.$http
              .post("Com/RunMacroWithAuth", request)
              .then(async (response0) => {
                var response = this.parseMacroResponse(response0);

                if (response.result == true) {
                  this.detayPopup = false;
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
          } else {
            this.$vs.notify({
              title: "Hata",
              text: "Gönderilebilir sevk miktarı bulunamadı !",
              color: "danger",
              position: "top-center",
            });

            return;
          }
        },
      });
    },

    async yazdir() {
      this.yazdirPopup = true;
    },

    async disPiyasa() {
      var etiket = await this.etiketGetir("UcantayDisPiyasaForm");
      var printContent = await this.disyazdir(etiket);

      var disp_setting =
        "toolbar=no,location=no,directories=no,menubar=no, scrollbars=no,width=1000, height=1000";

      var myWindow = window.open("", "", disp_setting);
      myWindow.document.open();
      myWindow.document.write(printContent);
      myWindow.document.close();
      myWindow.focus();

      this.yazdirPopup = false;
      this.detayPopup = false;
    },

    disyazdir(etiket) {
      etiket = etiket.replaceAll(
        "@REF02",
        moment(this.selectedRow.TARIH).format("DD/MM/YYYY")
      );

      return etiket;
    },

    async icPiyasa() {
      var etiket = await this.etiketGetir("UcantayIcPiyasaForm");
      var printContent = await this.icyazdir(etiket.labelData);

      var disp_setting =
        "toolbar=no,location=no,directories=no,menubar=no, scrollbars=no,width=1000, height=1000";

      var myWindow = window.open("", "", disp_setting);
      myWindow.document.open();
      myWindow.document.write(printContent);
      myWindow.document.close();
      myWindow.focus();

      this.yazdirPopup = false;
      this.detayPopup = false;
    },

    icyazdir(etiket) {
      var satirlar = this.detaySource.store()._array || [];
      var formSatir = [];

      satirlar.forEach((s) => {
        var yenisatir =
          " <tr><th>@REF01</th><th>@REF02</th><td>@REF03</td><td>@REF04</td><td>@REF05</td><td>@REF06</td></tr>";

        yenisatir = yenisatir.replaceAll("@REF01", this.selectedRow.SEVKEMRINO);
        yenisatir = yenisatir.replaceAll(
          "@REF02",
          this.selectedRow.CARIKODU_AD
        );
        yenisatir = yenisatir.replaceAll(
          "@REF03",
          this.selectedRow.AddressCode + " - " + s.SEVKADRESI
        );
        yenisatir = yenisatir.replaceAll("@REF04", s.KOD);
        yenisatir = yenisatir.replaceAll("@REF05", s.AD);
        yenisatir = yenisatir.replaceAll("@REF06", s.BU_SEVK_EMRI_MIKTAR);

        formSatir.push(yenisatir);
      });

      etiket = etiket.replaceAll("@YeniSatir", formSatir);

      etiket = etiket.replaceAll(
        "@ACIKLAMA",
        this.sevkaciklama == null ? "" : this.sevkaciklama
      );

      return etiket;
    },

    async etiketGetir(selectedEtiket) {
      var response = await this.$http.get(
        "v1/User/GetLabel?key=" + selectedEtiket
      );

      if (response.status == 200) {
        var etiketMetni = response.data.data;
        return etiketMetni;
      } else {
        return "HATA";
      }
    },

    async irsaliyeOlusturYetkisi() {
      var userData = JSON.parse(localStorage.getItem("UserData"));
      var customerIdCode = userData.companies[0].customerId;

      this.$http
        .get("v1/User/GetComponentSettings?Id=" + customerIdCode)
        .then((cevapYetkisi) => {
          var yetkiKontrol = cevapYetkisi.data.data;

          yetkiKontrol.forEach((or) => {
            if (or.key == "SevkIrsaliyesiOlusturmaYetkisi") {
              if (or.value.includes(userData.email)) {
                this.cevapVer = "block";
              }
            }
          });
        });

      return;
    },

    async yazdirGormeYetkisi() {
      var userData = JSON.parse(localStorage.getItem("UserData"));
      var customerIdCode = userData.companies[0].customerId;

      this.$http
        .get("v1/User/GetComponentSettings?Id=" + customerIdCode)
        .then((cevapYetkisi) => {
          var yetkiKontrol = cevapYetkisi.data.data;

          yetkiKontrol.forEach((or) => {
            if (or.key == "yazdirGorunmeYetkisi") {
              if (or.value == "Evet") {
                this.yazdirGorunmeYetkisi = true;
              }
            }
          });
        });

      return;
    },

    async deleteQuestion() {
      this.kriterler1 = {
        metin1: this.selectedQuestion.SEVKEMRIID.toString(),
        queryKey: "OlusturulmusSevkEmirleriSilmeKontrolMiktar",
      };

      await this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then(async (response) => {
          this.$vs.loading.close();

          if (response.status == 200) {
            var gelensatir = JSON.parse(response.data.data.dataJson);

            var seciliSatir = this.detaySource
              .store()
              ._array.filter(
                (s) => s.SEVKEMRIID == this.selectedQuestion.SEVKEMRIID
              );

            if (seciliSatir.length > 0) {
              var sevkEdilenMiktar = Number(gelensatir[0].SEVKMIKTAR || 0);

              if (sevkEdilenMiktar > 0) {
                this.detaySource.store()._array.forEach((s) => {
                  if (s.SEVKEMRIID == this.selectedQuestion.SEVKEMRIID) {
                    s.BU_SEVK_EMRI_SEVK_EDILEN_MIKTAR = sevkEdilenMiktar;
                    this.hesaplaDetaySatirMiktarlari(s);
                  }
                });

                this.popupDeleteQuestion = false;

                this.$vs.dialog({
                  color: "danger",
                  title: "Hata",
                  text: "Silmek istediğiniz satır sevk edilmiş.",
                  acceptText: "Kapat",
                  accept: null,
                });
              } else if (sevkEdilenMiktar == 0) {
                this.$vs.loading();

                this.kriterler1 = {
                  metin1: this.selectedQuestion.SEVKEMRIID.toString(),
                  queryKey: "OlusturulmusSevkEmirleriSil",
                };

                await this.$http
                  .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
                  .then(async (response) => {
                    this.$vs.loading.close();

                    if (response.status == 200) {
                      this.detaySource
                        .store()
                        .remove(seciliSatir[0].SEVKEMRIID);
                      this.detaySource.reload();
                      this.popupDeleteQuestion = false;

                      this.$vs.dialog({
                        color: "success",
                        title: "Başarılı",
                        text: "Silme İşlemi Tamamlandı.",
                        acceptText: "Kapat",
                        accept: null,
                      });
                    }
                  })
                  .catch((error) => {
                    this.$vs.loading.close();

                    this.$vs.notify({
                      title: "Hata",
                      text:
                        error.response && error.response.data
                          ? error.response.data.Message
                          : error.message,
                      color: "red",
                      position: "top-center",
                    });
                  });
              } else {
                this.popupDeleteQuestion = false;

                this.$vs.dialog({
                  color: "success",
                  title: "Başarılı",
                  text: "Bir sorun oluştu. Lütfen daha sonra tekrar deneyiniz !",
                  acceptText: "Kapat",
                  accept: null,
                });
              }
            }
          }
        })
        .catch((error) => {
          this.$vs.loading.close();

          this.$vs.notify({
            title: "Hata",
            text:
              error.response && error.response.data
                ? error.response.data.Message
                : error.message,
            color: "red",
            position: "top-center",
          });
        });
    },
  },
};
</script>

<style type="text/css">
.ColumnsAutomatic {
  background-color: #b9ceff;
}

.ColumnsAutomatic2 {
  background-color: #d7e4ff;
}

.ColumnsAutomatic3 {
  background-color: #e6ffb9;
}

.ColumnsColor {
  background-color: #f8f8ff;
}

.dinamic-table-listele-button.dx-button-mode-contained {
  background-color: rgba(var(--vs-primary), 1) !important;
  border-color: rgba(var(--vs-primary), 1) !important;
}

.dinamic-table-listele-button.dx-button-mode-contained .dx-button-text,
.dinamic-table-listele-button.dx-button-mode-contained .dx-icon {
  color: #fff !important;
}

.dinamic-table-listele-button.dx-button-mode-contained.dx-state-hover {
  background-color: rgba(var(--vs-primary), 0.85) !important;
  border-color: rgba(var(--vs-primary), 0.85) !important;
}

.sevk-emirleri-acikkapali-filter {
  display: inline-flex;
  align-items: center;
  gap: 12px;
  margin: 0 10px;
  padding: 0 4px;
  height: 36px;
  white-space: nowrap;
}

.sevk-emirleri-acikkapali-radio {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  margin: 0;
  font-size: 13px;
  color: #626262;
  cursor: pointer;
  user-select: none;
}

.sevk-emirleri-acikkapali-radio input {
  margin: 0;
  cursor: pointer;
}

.dx-datagrid-header-panel
  .dx-toolbar-item-content
  .sevk-emirleri-acikkapali-filter {
  vertical-align: middle;
}

.detay-popup-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  align-items: flex-end;
  justify-content: flex-end;
  min-height: 52px;
  margin-top: 17px;
}
</style>
