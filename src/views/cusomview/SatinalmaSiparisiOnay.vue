<template>
  <div id="profile-page">
    <!-- COL AREA -->

    <div class="vx-row">
      <!-- COL 2 -->
      <div class="vx-col w-full">
        <vs-radio
          color="success"
          v-model="acikkapali"
          vs-value="A"
          style="width: 190px"
          >Onay Bekleyenler</vs-radio
        >
        <vs-radio
          color="danger"
          v-model="acikkapali"
          vs-value="K"
          style="width: 180px"
          >Onaylananlar</vs-radio
        >
        <vs-radio
          color="danger"
          v-model="acikkapali"
          vs-value="R"
          style="width: 180px"
          >Red Verilenler</vs-radio
        >

        <vs-button
          style="
            width: 220px;
            margin-left: 5px;
            float: right;
            margin-top: -12px !important;
          "
          width="100%"
          @click="ListeleClick()"
          >LİSTELE & YENİLE</vs-button
        >
      </div>
    </div>
    <!-- COL 2 -->
    <div class="vx-row" style="margin-top: 10px">
      <div class="vx-col w-full">
        <DxDataGrid
          :data-source="dataSource"
          width="100%"
          :word-wrap-enabled="false"
          :columns="columns"
          :remote-operations="false"
          column-resizing-mode="widget"
          :column-min-width="50"
          :show-borders="true"
          :show-row-lines="true"
          :row-alternation-enabled="true"
          :allow-column-reordering="true"
          :allow-column-resizing="true"
          :column-auto-width="true"
        >
          <DxPaging :page-size="10" />
          <!-- <DxPaging :enabled="false" /> -->
          <DxScrolling column-rendering-mode="virtual" />
          <DxPager
            :show-page-size-selector="true"
            :allowed-page-sizes="pageSizes"
            :show-info="true"
          />
          <DxColumnFixing :enabled="true" />
          <DxStateStoring
            :enabled="true"
            type="custom"
            storage-key="storage"
            :customSave="saveLayout"
          />
          <DxColumnChooser :enabled="true" />
          <DxGroupPanel :visible="true" />
          <DxHeaderFilter :visible="true" />
          <DxFilterRow :visible="true" />
          <DxFilterPanel :visible="true" />
          <DxGrouping :auto-expand-all="true" />
          <DxExport :enabled="true" :allow-export-selected-data="true" />

          <template #template1="{ data }">
            <div class="flex flex-wrap" style="float: left">
              <vs-button
                color="warning"
                style="
                  padding: 0.2rem 2rem !important;
                  padding-left: 0px !important;
                  width: 90px;
                "
                @click="detay(data), (popupAdd = true)"
              >
                <vs-avatar
                  style="height: 100%"
                  icon-pack="feather"
                  icon="icon-edit"
                />Detay
              </vs-button>
            </div>
          </template>
        </DxDataGrid>
      </div>
    </div>

    <vs-popup
      fullscreen
      class="holamundo"
      title="Satınalma sipariş detayları"
      :active.sync="popupAdd"
      style="z-index: 10 !important"
    >
      <div class="vx-row">
        <!-- COL 2 -->
        <div class="vx-col w-full" style="margin: 0px">
          <div class="vx-row" style="width: 100%; margin: 0px; padding: 0px">
            <div class="vx-col w-full sm:w-8/12">
              <div class="vx-row">
                <div
                  class="vx-col sm:w-1/12 w-full"
                  style="margin: 0px; padding: 0"
                >
                  <div class="w-full">
                    <span>Sip. No</span>
                  </div>
                  <div class="w-full">
                    <vs-input
                      v-model="STOK46E.EVRAKNO"
                      label
                      class="w-full"
                      autocomplete="nope"
                      disabled="true"
                    />
                  </div>
                </div>
                <div
                  class="vx-col sm:w-1/12 w-full"
                  style="margin: 0px; padding: 0; padding-left: 3px"
                >
                  <div class="w-full">
                    <span>Tarih</span>
                  </div>
                  <div class="w-full">
                    <vs-input
                      v-model="STOK46E.TARIH"
                      label
                      class="w-full"
                      autocomplete="nope"
                      disabled="true"
                    />
                  </div>
                </div>
                <div
                  class="vx-col sm:w-1/12 w-full"
                  style="margin: 0px; padding: 0; padding-left: 3px"
                >
                  <div class="w-full">
                    <span>Öde. Gn.</span>
                  </div>
                  <div class="w-full">
                    <vs-input
                      v-model="STOK46E.ODEMEGUNU"
                      label
                      class="w-full"
                      autocomplete="nope"
                      disabled="true"
                    />
                  </div>
                </div>
                <div
                  class="vx-col sm:w-4/12 w-full"
                  style="margin: 0px; padding: 0; padding-left: 3px"
                >
                  <div class="w-full">
                    <span>Tedarikçi</span>
                  </div>
                  <div class="w-full">
                    <vs-input
                      v-model="STOK46E.TEDARIKCI"
                      label
                      class="w-full"
                      autocomplete="nope"
                      disabled="true"
                    />
                  </div>
                </div>

                <div
                  class="vx-col sm:w-2/12 w-full"
                  style="margin: 0px; padding: 0; padding-left: 3px"
                >
                  <div class="w-full">
                    <span>Siparişi Veren</span>
                  </div>
                  <div class="w-full">
                    <vs-input
                      v-model="STOK46E.SIPIVEREN"
                      label
                      class="w-full"
                      autocomplete="nope"
                      disabled="true"
                    />
                  </div>
                </div>
                <div
                  class="vx-col sm:w-3/12 w-full"
                  style="margin: 0px; padding: 0; padding-left: 3px"
                >
                  <div class="w-full">
                    <span>Onay Geçmişi</span>
                  </div>
                  <div class="w-full">
                    <vs-input
                      v-model="STOK46E.ONAY_GECMISI"
                      label
                      class="w-full"
                      autocomplete="nope"
                      disabled="true"
                    />
                  </div>
                </div>
              </div>
            </div>

            <div class="vx-col sm:w-4/12 w-full">
              <div class="vx-row">
                <div
                  class="vx-col sm:w-3/12 w-full"
                  style="margin: 0px; padding: 0; padding-left: 3px"
                >
                  <div class="w-full">
                    <span>Tutar</span>
                  </div>
                  <div class="w-full">
                    <vs-input
                      v-model="STOK46E.TUTAR"
                      type="string"
                      value-format="#,##0.###"
                      label
                      class="w-full"
                      autocomplete="nope"
                      disabled="true"
                    />
                  </div>
                </div>

                <div
                  class="vx-col sm:w-2/12 w-full"
                  style="margin: 0px; padding: 0; padding-left: 3px"
                >
                  <div class="w-full">
                    <span>Para Br.</span>
                  </div>
                  <div class="w-full">
                    <vs-input
                      v-model="STOK46E.PRICEUNIT"
                      label
                      class="w-full"
                      autocomplete="nope"
                      disabled="true"
                    />
                  </div>
                </div>
                <div class="vx-col sm:w-5/12 w-full">
                  <vs-button
                    class="w-full"
                    color="warning"
                    @click="RedHariciTumunuOnayla()"
                    v-if="butonyetkiBilgisi == 'var'"
                  >
                    <span>Red Seçilen Harici Tümünü</span>
                    <br />
                    <span>Onayla & Kaydet</span>
                  </vs-button>
                </div>

                <div class="vx-col sm:w-2/12 w-full">
                  <vs-button
                    class="w-full"
                    color="success"
                    type="filled"
                    icon-pack="feather"
                    icon="icon-save"
                    @click="ErpKaydet()"
                    v-if="butonyetkiBilgisi == 'var'"
                  >
                    <span>Kaydet</span>
                  </vs-button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div class="vx-row">
        <div class="vx-col w-full lg:w-8/12" style="margin: 0px">
          <vs-input
            class="w-full"
            label="Açıklama"
            placeholder="Açıklama"
            v-model="STOK46E.REFTEXT02"
          />
        </div>
        <div class="vx-col w-full lg:w-4/12" style="margin: 0px">
          <vs-input
            class="w-full"
            label="Ödeme Koşulları"
            placeholder="Ödeme Koşulları"
            disabled
            v-model="ODEMEKOSULLARI_1"
          />
        </div>
      </div>
      <div class="vx-row mt-6">
        <div class="vx-col w-full">
          <hr />
        </div>
      </div>
      <div class="vx-row mt-6">
        <div class="vx-col w-full">
          <DxDataGrid
            :data-source="dataSourceDetay"
            width="100%"
            :word-wrap-enabled="false"
            ref="detayGridi"
            :columns="columnsDetay"
            :remote-operations="false"
            column-resizing-mode="widget"
            :column-min-width="50"
            :show-borders="true"
            :show-row-lines="true"
            :row-alternation-enabled="true"
            :allow-column-reordering="true"
            :allow-column-resizing="true"
            :column-auto-width="true"
            key-expr="ID"
            @selection-changed="selectionChanged"
            @content-ready="contentReady"
          >
            <DxSelection mode="single" />
            <DxMasterDetail :enabled="true" template="detailTemplate" />
            <DxPaging :page-size="10" />
            <!-- <DxPaging :enabled="false" /> -->
            <DxScrolling column-rendering-mode="virtual" />
            <DxPager
              :show-page-size-selector="true"
              :allowed-page-sizes="pageSizes"
              :show-info="true"
            />
            <DxColumnFixing :enabled="true" />
            <!-- <DxStateStoring
              :enabled="true"
              type="custom"
              storage-key="storage"
              :customSave="saveLayoutDetay"
            />-->
            <DxColumnChooser :enabled="true" />
            <DxGroupPanel :visible="true" />
            <DxHeaderFilter :visible="true" />
            <DxFilterRow :visible="false" style="z-index: 11 !important" />
            <DxFilterPanel :visible="false" style="z-index: 11 !important" />
            <DxGrouping :auto-expand-all="true" />

            <template #durumTemplate="{ data }">
              <div class="demo-alignment">
                <vs-chip
                  v-if="data.data.STATUS == 'Y'"
                  color="warning"
                  style="margin-top: 0 !important"
                  >Yeni</vs-chip
                >
                <vs-chip
                  v-else-if="data.data.STATUS == 'O'"
                  color="success"
                  style="margin-top: 0 !important"
                  >Onay</vs-chip
                >
                <vs-chip
                  v-else-if="data.data.STATUS == 'R'"
                  color="danger"
                  style="margin-top: 0 !important"
                  >Red</vs-chip
                >
                <vs-chip
                  v-else-if="data.data.STATUS == 'İ'"
                  color="close"
                  style="margin-top: 0 !important"
                  >İptal</vs-chip
                >
              </div>
            </template>
            <template #template2="{ data }">
              <div class="flex flex-wrap">
                <vx-tooltip
                  text="Onay"
                  style="text-align: center; margin: auto"
                >
                  <vs-button
                    color="success"
                    @click="onay(data)"
                    v-if="butonyetkiBilgisi == 'var'"
                    style="
                      padding: 0.2rem 2rem !important;
                      padding-left: 0px !important;
                      width: 40px;
                    "
                  >
                    <vs-avatar
                      style="height: 100%"
                      icon-pack="feather"
                      icon="icon-check"
                    />
                  </vs-button>
                </vx-tooltip>

                <vx-tooltip text="Red" style="text-align: center; margin: auto">
                  <vs-button
                    color="danger"
                    @click="red(data)"
                    v-if="butonyetkiBilgisi == 'var'"
                    style="
                      padding: 0.15rem 2rem !important;
                      margin-left: 10px;
                      padding-left: 0px !important;
                      width: 40px;
                    "
                  >
                    <vs-avatar
                      style="height: 100%"
                      icon-pack="feather"
                      icon="icon-x"
                    />
                  </vs-button>
                </vx-tooltip>
                <vx-tooltip
                  text="Açıklama"
                  style="text-align: center; margin: auto"
                >
                  <vs-button
                    color="warning"
                    @click="soru(data)"
                    style="
                      padding: 0.15rem 2rem !important;
                      margin-left: 10px;
                      padding-left: 0px !important;
                      width: 40px;
                    "
                  >
                    <vs-avatar
                      style="height: 100%"
                      icon-pack="feather"
                      icon="icon-search"
                    />
                  </vs-button>
                </vx-tooltip>
              </div>
            </template>
            <template #detailTemplate="{ data }">
              <satinalmaonay-detail-view
                :kod="data.data.KOD"
                :artNo="data.data.ARTNO"
                :teklifler="sonTeklifler"
                :alimlar="sonAlimlar"
                :bolum="data.data.BOLUM"
                :kisi="data.data.KISI"
                :note0="data.data.NOTE0"
                :note1="data.data.NOTE1"
                :note2="data.data.NOTE2"
                :talepmiktari="data.data.TALEP_MIKTAR"
              ></satinalmaonay-detail-view>
            </template>
          </DxDataGrid>
        </div>
      </div>
    </vs-popup>
    <vs-popup
      class="holamundo"
      title="Satınalma sipariş detayları Açıklama"
      :active.sync="aciklamaPopup"
      style="z-index: 11 !important"
    >
      <div class="vx-row">
        <div class="vx-col w-full">
          <vs-textarea
            label="Satır Notlar 1"
            v-model="notAlanlari.STRNOT1"
            disabled
          />
        </div>
      </div>
      <div class="vx-row">
        <div class="vx-col w-full">
          <vs-textarea
            label="Satır Notlar 2"
            v-model="notAlanlari.STRNOT2"
            disabled
          />
        </div>
      </div>
      <div class="vx-row">
        <div class="vx-col w-full">
          <vs-textarea
            label="Satır Notlar 3"
            v-model="notAlanlari.STRNOT3"
            disabled
          />
        </div>
      </div>
      <div class="vx-row">
        <div class="vx-col w-full">
          <vs-textarea
            label="Satır Notlar 4"
            v-model="notAlanlari.STRNOT4"
            disabled
          />
        </div>
      </div>
    </vs-popup>
    <vs-prompt
      @cancel="clearValMultiple"
      @accept="acceptAlert"
      @close="close"
      is-valid="true"
      accept-text="Reddet"
      cancel-text="Vazgeç"
      title="Red Açıklaması"
      :active.sync="activePrompt"
    >
      <div class="con-exemple-prompt">
        <b>Red</b> için bir açıklama girebilirsiniz.
        <vs-textarea placeholder="Açıklama" v-model="valMultipe.value1" />
      </div>
    </vs-prompt>

    <vs-prompt
      @cancel="clearValMultiple"
      @accept="acceptAlert"
      @close="close"
      is-valid="true"
      accept-text="Onayla"
      cancel-text="Vazgeç"
      title="Onay Açıklaması"
      :active.sync="activePromptOnay"
    >
      <div class="con-exemple-prompt">
        <b>Onay</b> için bir açıklama girebilirsiniz.
        <vs-textarea placeholder="Açıklama" v-model="valMultipe.value1" />
      </div>
    </vs-prompt>
  </div>
</template>

<script>
//import vSelect from "vue-select";
import satinalmaonayDetailView from "./satinalmaonayDetailView.vue";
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
  DxPaging,
  DxScrolling,
} from "devextreme-vue/data-grid";
import notify from "devextreme/ui/notify";
import { DxPopup } from "devextreme-vue/popup";
import { DxScrollView } from "devextreme-vue/scroll-view";
import { exportDataGrid } from "devextreme/excel_exporter";
import ExcelJS from "exceljs";
import saveAs from "file-saver";
import DxButton from "devextreme-vue/button";
import DxCheckBox from "devextreme-vue/check-box";
import { VueContext } from "vue-context";
import DataSource from "devextreme/data/data_source";
import ArrayStore from "devextreme/data/array_store";
import GrupPopup from "../grupPopup.vue"; //gruplar için ekleniyor.
import moment from "moment";
import TheNavbarHorizontalVue from "../../layouts/components/navbar/TheNavbarHorizontal.vue";

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}
export default {
  props: ["comp"],
  components: {
    DxCheckBox,
    DxPopup,
    DxScrollView,
    DxButton,
    DxDataGrid,
    VueContext,
    GrupPopup,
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
    DxPaging,
    satinalmaonayDetailView,
    DxScrolling,
  },
  data() {
    return {
      url: "",
      evrakno: "",
      acikkapali: "A",
      columns: [
        {
          visibleIndex: 0,
          caption: "ID",
          dataField: "ID",
          dataType: "string",
          visible: false,
        },
        {
          visibleIndex: 1,
          caption: "Sipariş No",
          dataField: "EVRAKNO",
          dataType: "string",
          visible: true,
          width: "100px",
        },
        {
          visibleIndex: 2,
          caption: "Sipariş Tarihi",
          dataField: "TARIH",
          dataType: "date",
          format: "dd/MM/yyyy",
          width: "120px",
          visible: true,
        },
        {
          visibleIndex: 3,
          caption: "Tedarikçi Kodu",
          dataField: "CH_KODU",
          dataType: "string",
          visible: true,
          width: "150px",
        },
        {
          visibleIndex: 4,
          caption: "Tedarikçi Adı",
          dataField: "CH_KODU_AD",
          dataType: "string",
          visible: true,
        },
        {
          visibleIndex: 5,
          caption: "Siparişi Veren",
          dataField: "SIPIVEREN",
          dataType: "string",
          visible: true,
          width: "150px",
        },

        {
          visibleIndex: 6,
          caption: "Tutar",
          dataField: "OR_TUTAR",
          format: "#,##0.00",
          dataType: "number",
          visible: true,
          width: "150px",
        },
        {
          visibleIndex: 7,
          caption: "Para Birimi",
          dataField: "PRICEUNIT",
          dataType: "string",
          visible: true,
          width: "60px",
        },
        {
          visibleIndex: 8,
          caption: "Açıklama",
          dataField: "REFTEXT02",
          visible: false,
          width: "200px",
        },
        {
          visibleIndex: 9,
          dataField: "ACTION_CARIKART",
          caption: "İşlem",
          dataType: "string",
          width: 107,
          visible: true,
          fixed: true,
          fixedPosition: "right",
          cellTemplate: "template1",
        },
      ],
      columnsDetay: [
        {
          caption: "ID",
          dataField: "ID",
          dataType: "string",
          visible: false,
        },
        {
          caption: "ArtNo",
          dataField: "ARTNO",
          dataType: "string",
          visible: false,
          width: "100px",
        },
        {
          caption: "Durum",
          dataField: "STATUS",
          dataType: "string",
          visible: true,
          width: "80px",
          cellTemplate: "durumTemplate",
        },
        {
          visibleIndex: 2,
          caption: "Stok Kodu",
          dataField: "KOD",
          dataType: "string",
          visible: true,
          width: "150px",
        },
        {
          caption: "Stok Adı",
          dataField: "AD",
          dataType: "string",
          visible: true,
        },
        {
          caption: "Miktar",
          dataField: "SF_MIKTAR",
          format: "#,##0.###",
          dataType: "number",
          visible: true,
          width: "150px",
        },
        {
          caption: "Birim",
          dataField: "SF_SF_UNIT",
          dataType: "string",
          visible: true,
          width: "80px",
        },
        {
          caption: "Birim Fiyat",
          dataField: "OR_FIYAT",
          format: "#,##0.###0",
          dataType: "number",
          visible: true,
          width: "150px",
        },

        {
          caption: "Tutar",
          dataField: "OR_TUTAR",
          format: "#,##0.###0",
          dataType: "number",
          visible: true,
          width: "150px",
        },

        {
          caption: "Para Birimi",
          dataField: "PRICEUNIT",
          dataType: "string",
          visible: true,
          width: "60px",
        },
        {
          caption: "Depo Adet",
          dataField: "DEPOADET",
          format: "#,##0.##",
          dataType: "number",
          visible: true,
          width: "100px",
        },
        {
          caption: "Ödeme Günü",
          dataField: "ODEMEGUNU",
          dataType: "string",
          visible: false,
          width: "60px",
        },

        {
          caption: "Teslim Tarihi",
          dataField: "RTESTARIH",
          dataType: "date",
          format: "dd/MM/yyyy",
          width: "120px",
          visible: true,
        },
        {
          caption: "Açıklama",
          dataField: "REFTEXT02",
          dataType: "string",
          visible: true,
          width: "150px",
        },
        {
          dataField: "ACTION_CARIKART",
          caption: "İşlem",
          dataType: "string",
          width: 157,
          visible: true,
          fixed: true,
          fixedPosition: "right",
          cellTemplate: "template2",
        },
      ],
      dataSource: new DataSource({
        store: new ArrayStore({
          data: null,
          key: "ID",
        }),
      }),
      dataSourceDetay: new DataSource({
        store: new ArrayStore({
          data: null,
          key: "ID",
        }),
      }),
      pageSizes: 10,
      pageSizes: [50, 100, 200, 500],
      filterBuilderPopupPosition: {
        of: window,
        at: "top",
        my: "top",
        offset: { y: 10 },
      },

      popupAdd: false,
      kriterler1: {},
      sonAlimlar: [],
      sonTeklifler: [],
      STOK46E: {
        EVRAKNO: "",
        TEDARIKCI: "",
        TARIH: "",
        SIPIVEREN: "",
        TUTAR: "",
        PRICEUNIT: "",
        ONAY_GECMISI: "",
        ODEMEGUNU: "",
        REFTEXT02: "",
      },
      ODEMEKOSULLARI_1: "",
      activePrompt: false,
      activePromptOnay: false,
      val: "",
      valMultipe: {
        value1: "",
      },
      odaklansatirdataid: "",
      detayId: [],
      aciklamaPopup: false,
      notAlanlari: "",
      butonyetkiBilgisi: "yok",
    };
  },
  methods: {
    async soru(data) {
      this.notAlanlari = "";
      this.notAlanlari = data.data;
      this.aciklamaPopup = true;
      console.log(data);
    },
    formatDate(newDate) {
      return moment(newDate).format("DD/MM/YYYY");
    },
    acceptAlert() {
      this.$refs.detayGridi.dataSource._items.forEach((or) => {
        if (or.ID.trim() === this.odaklansatirdataid.trim()) {
          or.REFTEXT02 = this.valMultipe.value1;
        }
      });

      this.$refs.detayGridi.dataSource.reload();
    },

    close() {},
    clearValMultiple() {
      this.valMultipe.value1 = "";
    },
    contentReady(e) {
      if (!e.component.getSelectedRowKeys().length) {
        e.component.selectRowsByIndexes(0);
      }
    },
    selectionChanged(e) {
      e.component.collapseAll(-1);
      e.component.expandRow(e.currentSelectedRowKeys[0]);
    },
    async ListeleClick() {
      this.$vs.loading();

      var key = "";
      if (this.acikkapali == "A") {
        key = "SatinalmaSiparisiOnayEvrakGetir";
      }
      if (this.acikkapali == "K") {
        key = "SatinalmaSiparisiOnayEvrakGetirKapali";
      }
      if (this.acikkapali == "R") {
        key = "SatinalmaSiparisiRedEvrakGetir";
      }

      this.kriterler1 = {
        queryKey: key,
      };
      var response = await this.$http.post(
        "v1/Dynamic/GetQueryReplaceData",
        this.kriterler1
      );

      this.dataSource = new DataSource({
        store: new ArrayStore({
          data: JSON.parse(response.data.data.dataJson),
          key: "ID",
        }),
      });
      //console.log(this.dataSource);

      this.$vs.loading.close();
    },
    async detay(data) {
      this.detayId = data;
      this.$vs.loading();
      this.STOK46E.EVRAKNO = data.data.EVRAKNO.trim();
      this.STOK46E.TARIH = this.formatDate(data.data.TARIH.trim());
      this.STOK46E.TEDARIKCI = data.data.CH_KODU_AD.trim();
      this.STOK46E.SIPIVEREN = data.data.SIPIVEREN.trim();
      this.STOK46E.TUTAR = data.data.OR_TUTAR;
      this.STOK46E.PRICEUNIT = data.data.PRICEUNIT.trim();
      this.STOK46E.ODEMEGUNU = data.data.ODEMEGUNU;
      this.STOK46E.REFTEXT02 = data.data.REFTEXT02;
      this.ODEMEKOSULLARI_1 = data.data.ODEMEKOSULLARI_1;
      var orgu = "";
      if (data.data.ARTIKEL_REF_NUM_2 > 0) {
        if (orgu !== "") {
          orgu = orgu + " / ";
        }
        orgu = orgu + data.data.ARTIKEL_REF_REF_2.trim();
      }
      if (data.data.ARTIKEL_REF_NUM_3 > 0) {
        if (orgu !== "") {
          orgu = orgu + " / ";
        }
        orgu = orgu + data.data.ARTIKEL_REF_REF_3.trim();
      }
      if (data.data.ARTIKEL_REF_NUM_4 > 0) {
        if (orgu !== "") {
          orgu = orgu + " / ";
        }
        orgu = orgu + data.data.ARTIKEL_REF_REF_4.trim();
      }

      this.STOK46E.ONAY_GECMISI = orgu;

      this.popupAdd = true;
      this.evrakno = ("          " + data.data.EVRAKNO.trim()).substr(-10);

      this.kriterler1 = {
        metin1: this.evrakno,
        queryKey: "SatinalmaSiparisiOnayDetayGetir",
      };
      var response = await this.$http.post(
        "v1/Dynamic/GetQueryReplaceData",
        this.kriterler1
      );
      var detaylar = JSON.parse(response.data.data.dataJson);

      //#region IN OLUŞTURMA
      var sonUcAlimIn = "";
      var sonUnTeklifIn = "";
      detaylar.forEach((detaySatir) => {
        sonUcAlimIn += "'" + detaySatir.KOD + "',";
        sonUnTeklifIn += "'" + detaySatir.ARTNO.trim() + "',";
      });
      var sonUcAlimParametresi = sonUcAlimIn.slice(0, -1);
      var sonUcTeklifParametresi = sonUnTeklifIn.slice(0, -1);

      //#endregion

      this.kriterler1 = {
        metin1: sonUcAlimParametresi,
        queryKey: "SatinalmaSiparisiOnaySon3AlimGetir",
      };
      var ucAlimResponse = await this.$http.post(
        "v1/Dynamic/GetQueryReplaceData",
        this.kriterler1
      );

      this.kriterler1 = {
        metin1: sonUcTeklifParametresi,
        queryKey: "SatinalmaSiparisiOnayTeklifGetir",
      };
      var ucTeklifResponse = await this.$http.post(
        "v1/Dynamic/GetQueryReplaceData",
        this.kriterler1
      );

      this.sonAlimlar = JSON.parse(ucAlimResponse.data.data.dataJson);
      this.sonTeklifler = JSON.parse(ucTeklifResponse.data.data.dataJson);

      this.dataSourceDetay = new DataSource({
        store: new ArrayStore({
          data: detaylar,
          key: "ID",
        }),
      });

      this.$vs.loading.close();
    },
    async RedHariciTumunuOnayla() {
      //console.log(this.detayId.data.ID);

      this.dataSource.store()._array.forEach((ID) => {
        this.dataSource.store().remove(this.detayId.data.ID);
      });
      this.dataSource.reload();
      this.$refs.detayGridi.dataSource._items.forEach((or) => {
        if (or.STATUS != "R") {
          or.STATUS = "O";
        }
      });
      this.ErpKaydet();
    },
    async ErpKaydet() {
      // console.log(this.STOK46E.REFTEXT02);

      var kriterler0 = {
        metin1: ("                   " + this.STOK46E.EVRAKNO.trim()).substr(
          -10
        ),
        metin2: this.STOK46E.REFTEXT02,
        queryKey: "SatinalmaSiparisiOnayUpdateSTOK46E",
      };
      this.$http.post("v1/Dynamic/GetQueryReplaceData", kriterler0);

      var satirdata = this.dataSourceDetay.store()._array;
      await satirdata.forEach((or) => {
        this.kriterler1 = {
          metin1: ("                   " + or.ARTNO.trim()).substr(-16),
          metin2: or.STATUS,
          metin3: or.REFTEXT02,
          queryKey: "SatinalmaSiparisiOnayUpdate",
        };
        this.$http.post("v1/Dynamic/GetQueryReplaceData", this.kriterler1);
      });

      this.kriterler1 = {
        metin1: "STOK46E",
        metin2: this.evrakno,
        metin9: "Olumlu",
        queryKey: "KilitliTutulanEvragiBosalt",
      };
      this.$http.post("v1/Dynamic/GetQueryReplaceData", this.kriterler1);

      this.$vs.loading.close();
      this.popupAdd = false;

      this.$vs.dialog({
        color: "success",
        title: "Başarılı",
        text: "İşlem Başarılı Bir Şekilde Gerçekleştirildi",
        acceptText: "Kapat",
        accept: null,
      });
      //this.ListeleClick();
    },

    onay(data) {
      this.activePromptOnay = true;
      this.valMultipe.value1 = data.data.REFTEXT02;
      this.odaklansatirdataid = data.data.ID;
      data.data.STATUS = "O";
    },

    red(data) {
      this.activePrompt = true;
      this.valMultipe.value1 = data.data.REFTEXT02;
      data.data.STATUS = "R";
      this.odaklansatirdataid = data.data.ID;
    },

    tamamla() {
      var sonListe = this.dataSourceDetay
        .store()
        ._array.filter((s) => s.STATUS == "O" && s.STATUS == "R");
    },
    async saveLayout(state) {
      state.columns.forEach((element) => {
        var column_custom_ref = this.columns.filter(
          (x) => x.dataField == element.dataField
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
        settingText: JSON.stringify(state.columns),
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
    },
    //pasif grid ayarı temizle kısmında sorun oluyor
    async saveLayoutDetay(state) {
      state.columns.forEach((element) => {
        var column_custom_ref = this.columnsDetay.filter(
          (x) => x.dataField == element.dataField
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
      var user = JSON.parse(localStorage.getItem("UserData"));
      var userId = user.id;
      var request = {
        userId: userId,
        componentKey: "SatinalmaSiparisiOnayDetay",
        settingText: JSON.stringify(state.columns),
      };
      var response = await this.$http.post(
        "v1/UserSetting/AddSettingByComponent",
        request
      );
    },
    async initTableDetay() {
      var settings = await this.$http.get(
        "v1/UserSetting/GetComponentKey?componentKey=SatinalmaSiparisiOnayDetay"
      );
      var columsData = settings.data.data.settingText;
      if (columsData != "") {
        this.columnsDetay = eval(columsData);
      }
      // console.log(this.columnsDetay);
    },

    async butonbasmaYetkisi() {
      var userData = JSON.parse(localStorage.getItem("UserData"));
      var customerIdCode = userData.companies[0].customerId;
      this.$http
        .get("v1/User/GetComponentSettings?Id=" + customerIdCode)
        .then((cevapYetkisi) => {
          var yetkiKontrol = cevapYetkisi.data.data;
          //console.log(this.butonyetkiBilgisi);
          yetkiKontrol.forEach((or) => {
            if (or.key == "RedOnayButonGormeYetkisiVar") {
              if (or.value.includes(userData.email)) {
                this.butonyetkiBilgisi = "var";
                // console.log(this.butonyetkiBilgisi);
              }
              if (or.value == userData.email) {
                this.butonyetkiBilgisi = "var";
                //  console.log(this.butonyetkiBilgisi);
              }
            }
          });
        });
      // console.log(this.butonyetkiBilgisi);
      return;
    },
  },
  created() {
    this.initTable();
    this.ListeleClick();
    this.butonbasmaYetkisi();
  },
};
</script>
<style lang="scss">
@import "@/assets/scss/vuexy/pages/profile.scss";
</style>

<style scoped>
.options {
  padding: 20px;
  margin-top: 20px;
  background-color: rgba(191, 191, 191, 0.15);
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

/* .dropbtn {
  background-color: #04aa6d;
  color: white;
  padding: 16px;
  font-size: 16px;
  border: none;
} */

/* The container <div> - needed to position the dropdown content */
.dropdown {
  position: relative;
  display: inline-block;
}

/* Dropdown Content (Hidden by Default) */
.dropdown-content {
  display: none;
  position: absolute;
  z-index: 1;
}

/* Links inside the dropdown */
.dropdown-content a {
  text-decoration: none;
  display: block;
}

/* Change color of dropdown links on hover */

/* Show the dropdown menu on hover */
.dropdown:hover .dropdown-content {
  display: block;
}
</style>
<style scoped>
.vs-input {
  color: brown;
  font-size: 1.5rem !important;
  background-color: white !important;
}
</style>
