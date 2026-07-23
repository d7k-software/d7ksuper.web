<template>
  <div id="profile-page" class="siparis-onay-page">
    <div class="liste-toolbar">
      <div class="liste-toolbar__filters">
        <vs-radio color="success" v-model="acikkapali" vs-value="A">
          Onay Bekleyenler
        </vs-radio>
        <vs-radio color="danger" v-model="acikkapali" vs-value="K">
          Onaylananlar
        </vs-radio>
        <vs-radio color="danger" v-model="acikkapali" vs-value="R">
          Red Verilenler
        </vs-radio>
      </div>
      <vs-button class="liste-toolbar__btn" @click="ListeleClick()">
        LİSTELE &amp; YENİLE
      </vs-button>
    </div>

    <div class="liste-grid-wrap">
      <DxDataGrid
        :data-source="dataSource"
        width="100%"
        height="67vh"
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
        <DxPaging :page-size="50" />
        <DxScrolling mode="standard" />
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
          <div class="liste-action-cell">
            <vs-button
              color="warning"
              @click="detay(data), (popupAdd = true)"
              size="small"
            >
              Detay
            </vs-button>
          </div>
        </template>
      </DxDataGrid>
    </div>

    <vs-popup
      fullscreen
      class="holamundo siparis-onay-popup"
      title="Satınalma sipariş detayları"
      :active.sync="popupAdd"
      style="z-index: 10 !important"
      :min-height="800"
    >
      <div class="vx-row">
        <div class="vx-col w-1/2 sm:w-1/12">
          <small>Sip. No</small>
          <vs-input
            v-model="STOK46E.EVRAKNO"
            class="w-full"
            autocomplete="nope"
            disabled
          />
        </div>
        <div class="vx-col w-1/2 sm:w-1/12">
          <small>Tarih</small>
          <vs-input
            v-model="STOK46E.TARIH"
            class="w-full"
            autocomplete="nope"
            disabled
          />
        </div>
        <div class="vx-col w-1/2 sm:w-1/12">
          <small>Öde. Gn.</small>
          <vs-input
            v-model="STOK46E.ODEMEGUNU"
            class="w-full"
            autocomplete="nope"
            disabled
          />
        </div>
        <div class="vx-col w-full sm:w-3/12">
          <small>Tedarikçi</small>
          <vs-input
            v-model="STOK46E.TEDARIKCI"
            class="w-full"
            autocomplete="nope"
            disabled
          />
        </div>
        <div class="vx-col w-1/2 sm:w-2/12">
          <small>Siparişi Veren</small>
          <vs-input
            v-model="STOK46E.SIPIVEREN"
            class="w-full"
            autocomplete="nope"
            disabled
          />
        </div>
        <div class="vx-col w-1/2 sm:w-2/12">
          <small>Onay Geçmişi</small>
          <vs-input
            v-model="STOK46E.ONAY_GECMISI"
            class="w-full"
            autocomplete="nope"
            disabled
          />
        </div>
        <div class="vx-col w-1/2 sm:w-1/12">
          <small>Tutar</small>
          <vs-input
            v-model="STOK46E.TUTAR"
            class="w-full"
            autocomplete="nope"
            disabled
          />
        </div>
        <div class="vx-col w-1/2 sm:w-1/12">
          <small>Para Br.</small>
          <vs-input
            v-model="STOK46E.PRICEUNIT"
            class="w-full"
            autocomplete="nope"
            disabled
          />
        </div>
      </div>

      <div class="vx-row">
        <div class="vx-col w-full sm:w-5/12">
          <small>Açıklama</small>
          <vs-input class="w-full" v-model="STOK46E.REFTEXT02" />
        </div>
        <div class="vx-col w-full sm:w-3/12">
          <small>Ödeme Koşulları</small>
          <vs-input
            class="w-full"
            placeholder="Ödeme Koşulları"
            disabled
            v-model="ODEMEKOSULLARI_1"
          />
        </div>
        <div
          class="vx-col w-full sm:w-2/12 mt-5"
          v-if="butonyetkiBilgisi == 'var'"
        >
          <vs-button
            class="w-full"
            color="warning"
            size="small"
            @click="RedHariciTumunuOnayla()"
          >
            RED Hariç Onayla &amp; Kaydet
          </vs-button>
        </div>
        <div
          class="vx-col w-full sm:w-2/12 mt-5"
          v-if="butonyetkiBilgisi == 'var'"
        >
          <vs-button
            color="success"
            type="filled"
            size="small"
            class="w-full"
            icon-pack="feather"
            icon="icon-save"
            @click="ErpKaydet()"
          >
            Kaydet
          </vs-button>
        </div>
      </div>

      <div class="vx-row" style="min-height: 70vh">
        <div class="vx-col w-full">
          <DxDataGrid
            :data-source="dataSourceDetay"
            height="70vh"
            :word-wrap-enabled="true"
            ref="detayGridi"
            :columns="columnsDetay"
            :remote-operations="false"
            column-resizing-mode="widget"
            :column-min-width="70"
            :show-borders="true"
            :show-row-lines="true"
            :row-alternation-enabled="true"
            :allow-column-reordering="true"
            :allow-column-resizing="true"
            :column-auto-width="false"
            key-expr="ID"
            @selection-changed="selectionChanged"
            @content-ready="contentReady"
          >
            <DxSelection mode="single" />
            <DxMasterDetail :enabled="true" template="detailTemplate" />
            <DxPaging :page-size="10" />
            <DxScrolling mode="standard" />
            <DxPager
              :show-page-size-selector="true"
              :allowed-page-sizes="pageSizes"
              :show-info="true"
            />
            <DxColumnFixing :enabled="true" />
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
                :strnot1="data.data.STRNOT1 || data.data.NOTE0"
                :strnot2="data.data.STRNOT2 || data.data.NOTE1"
                :strnot3="data.data.STRNOT3 || data.data.NOTE2"
                :strnot4="data.data.STRNOT4 || data.data.NOTE3"
                :talepmiktari="data.data.TALEP_MIKTAR"
              ></satinalmaonay-detail-view>
            </template>
          </DxDataGrid>
        </div>
      </div>

      <DxPopup
        :visible="aciklamaPopup"
        title="Satır Notları"
        :show-title="true"
        :width="620"
        height="auto"
        :max-height="500"
        :drag-enabled="true"
        :close-on-outside-click="true"
        :show-close-button="true"
        :shading="true"
        :z-index="20000"
        content-template="notContent"
        @hiding="aciklamaPopup = false"
      >
        <template #notContent>
          <div class="satir-notlari-popup">
            <div class="satir-not-item">
              <label>Satır Notlar 1</label>
              <vs-textarea v-model="notAlanlari.STRNOT1" disabled />
            </div>
            <div class="satir-not-item">
              <label>Satır Notlar 2</label>
              <vs-textarea v-model="notAlanlari.STRNOT2" disabled />
            </div>
            <div class="satir-not-item">
              <label>Satır Notlar 3</label>
              <vs-textarea v-model="notAlanlari.STRNOT3" disabled />
            </div>
            <div class="satir-not-item">
              <label>Satır Notlar 4</label>
              <vs-textarea v-model="notAlanlari.STRNOT4" disabled />
            </div>
          </div>
        </template>
      </DxPopup>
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
          width: "85px",
        },
        {
          caption: "Birim",
          dataField: "SF_SF_UNIT",
          dataType: "string",
          visible: true,
          width: "55px",
        },
        {
          caption: "Birim Fiyat",
          dataField: "OR_FIYAT",
          format: "#,##0.###0",
          dataType: "number",
          visible: true,
          width: "90px",
        },

        {
          caption: "Tutar",
          dataField: "OR_TUTAR",
          format: "#,##0.###0",
          dataType: "number",
          visible: true,
          width: "100px",
        },

        {
          caption: "Para Birimi",
          dataField: "PRICEUNIT",
          dataType: "string",
          visible: true,
          width: "55px",
        },
        {
          caption: "Depo Adet",
          dataField: "DEPOADET",
          format: "#,##0.##",
          dataType: "number",
          visible: true,
          width: "80px",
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
          width: "100px",
          visible: true,
        },
        {
          caption: "Açıklama",
          dataField: "REFTEXT02",
          dataType: "string",
          visible: true,
          width: "260px",
          minWidth: 180,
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
      notAlanlari: {
        STRNOT1: "",
        STRNOT2: "",
        STRNOT3: "",
        STRNOT4: "",
      },
      butonyetkiBilgisi: "yok",
    };
  },
  methods: {
    pickNot(row, keys) {
      for (let i = 0; i < keys.length; i++) {
        const val = row[keys[i]];
        if (val !== undefined && val !== null && String(val).trim() !== "") {
          return String(val).trim();
        }
      }
      return "";
    },
    async soru(data) {
      const row = (data && data.data) || data || {};
      this.notAlanlari = {
        STRNOT1: this.pickNot(row, ["STRNOT1", "STRNOTE1", "NOTE0", "NOTE_0"]),
        STRNOT2: this.pickNot(row, ["STRNOT2", "STRNOTE2", "NOTE1", "NOTE_1"]),
        STRNOT3: this.pickNot(row, ["STRNOT3", "STRNOTE3", "NOTE2", "NOTE_2"]),
        STRNOT4: this.pickNot(row, ["STRNOT4", "STRNOTE4", "NOTE3", "NOTE_3"]),
      };
      this.$nextTick(() => {
        this.aciklamaPopup = true;
      });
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
.siparis-onay-page {
  width: 100%;
}

.liste-toolbar {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 10px 16px;
  margin-bottom: 10px;
}

.liste-toolbar__filters {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px 18px;
}

.liste-toolbar__filters ::v-deep .vs-radio {
  margin: 0 !important;
  white-space: nowrap;
}

.liste-toolbar__btn {
  min-width: 180px;
  flex: 0 0 auto;
}

.liste-grid-wrap {
  width: 100%;
  min-height: 67vh;
}

.liste-action-cell {
  display: flex;
  align-items: center;
}

.liste-detay-btn {
  padding: 0.2rem 0.75rem !important;
  width: 90px;
}

.siparis-detay-grid {
  width: 100%;
}

.siparis-popup-body {
  display: flex;
  flex-direction: column;
}

.siparis-header {
  flex: 0 0 auto;
  padding-bottom: 6px;
}

.siparis-label {
  display: block;
  font-size: 11px;
  font-weight: 600;
  color: #666;
  line-height: 1.2;
  margin-bottom: 2px;
  white-space: nowrap;
}

.siparis-actions {
  display: flex;
  flex-wrap: nowrap;
  gap: 6px;
  align-items: center;
  width: 100%;
}

.siparis-btn {
  min-height: 36px;
  height: 36px;
  line-height: 1.1;
  padding: 6px 10px !important;
  white-space: nowrap;
}

.siparis-btn--warn {
  flex: 1 1 auto;
}

.siparis-btn--save {
  flex: 0 0 auto;
}

.siparis-header ::v-deep .vs-inputx,
.siparis-header ::v-deep input {
  height: 34px !important;
  min-height: 34px !important;
  font-size: 13px !important;
  background-color: #fff !important;
}

.satir-notlari-popup {
  padding: 8px 4px 12px;
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.satir-not-item label {
  display: block;
  font-size: 12px;
  font-weight: 600;
  color: #555;
  margin-bottom: 4px;
}

.satir-not-item ::v-deep textarea {
  min-height: 64px !important;
  font-size: 13px !important;
  background: #fafafa !important;
}

.siparis-onay-popup ::v-deep .vs-popup--content {
  overflow-y: auto !important;
  overflow-x: hidden !important;
  max-height: calc(100vh - 60px);
}

@media (max-height: 500px) and (orientation: landscape) {
  .siparis-popup-body {
    height: calc(100vh - 48px);
    max-height: calc(100vh - 48px);
  }

  .siparis-label {
    font-size: 10px;
  }

  .siparis-header ::v-deep .vs-inputx,
  .siparis-header ::v-deep input {
    height: 28px !important;
    min-height: 28px !important;
    font-size: 12px !important;
  }

  .siparis-btn {
    min-height: 28px;
    height: 28px;
    padding: 4px 8px !important;
    font-size: 11px !important;
  }
}

@media (max-width: 768px) {
  .liste-toolbar {
    flex-direction: column;
    align-items: stretch;
  }

  .liste-toolbar__btn {
    width: 100%;
    min-width: 0;
  }

  .liste-grid-wrap,
  .liste-grid-wrap ::v-deep .dx-datagrid {
    min-height: 60vh;
  }

  .siparis-actions {
    flex-wrap: wrap;
  }

  .siparis-btn--warn,
  .siparis-btn--save {
    flex: 1 1 auto;
  }
}
</style>
