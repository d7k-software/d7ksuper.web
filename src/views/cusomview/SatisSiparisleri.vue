<template>
  <div>
    <div class="vx-row w-full">
      <div class="vx-col w-full lg:w-2/12">
        <label>Tarih Aralığı</label>
        <Datepicker range v-model="selectedDate" />
      </div>
      <div class="vx-col w-full lg:w-6/12">
        <label>Müşteri Seç</label>
        <v-select
          :filterable="false"
          :options="firmaBilgileri"
          v-model="selectedFirm"
          :getOptionLabel="(firmaBilgileri) => firmaBilgileri.KOD"
          @search="musterionSearch"
        >
          <template slot="no-options">Firma ara..</template>
          <template slot="option" slot-scope="option">
            <div class="d-center">{{option["KOD"]+" - " +option["AD"] }}</div>
          </template>
          <template slot="selected-option" slot-scope="option">
            <div class="selected d-center">{{ option["KOD"]+" - " +option["AD"] }}</div>
          </template>
        </v-select>
      </div>
      <div class="vx-col w-full lg:w-2/12"></div>
      <div class="vx-col w-full lg:w-2/12">
        <vs-button class="w-full" @click="ListeleClick()">LİSTELE & YENİLE</vs-button>
      </div>
    </div>
    <div class="vx-row w-full" style="margin-top:10px">
      <div class="vx-col w-full">
        <DxDataGrid
          :data-source="dataSource"
          :columns="columns"
          :word-wrap-enabled="true"
          :show-borders="true"
          :show-row-lines="true"
          :show-column-lines="true"
          :row-alternation-enabled="true"
          :allow-column-reordering="true"
          :allow-column-resizing="true"
          :column-auto-width="true"
          :remote-operations="false"
          column-resizing-mode="widget"
          :column-min-width="50"
          key-expr="ID"
        >
          <DxStateStoring
            :enabled="true"
            type="custom"
            storage-key="storage"
            :customSave="saveLayout"
          />
          <DxPaging :page-size="10" />
          <DxPager :show-page-size-selector="true" allowed-page-sizes="30" :show-info="true" />
          <DxColumnFixing :enabled="true" />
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
                style="padding: 0.1rem 1rem !important;width: 80px;"
                @click="detayGit(data)"
              >
                <vs-avatar style="height: 100%" icon-pack="feather" icon="icon-edit" />Detay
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
      :active.sync="popupDetay"
      style="z-index: 10 !important"
    >
      <div class="vx-row" style="margin: auto">
        <div class="vx-col w-full lg:w-6/12" style="margin-top:10px">
          <vs-input placeholder="Açıklama" v-model="evrakaciklama" class="mt-4 mb-2 w-full" />
        </div>
        <div class="vx-col w-full lg:w-1/12" style="margin-top:22px">
          <vs-button class="w-full" @click="aciklamaKaydet()">Kaydet</vs-button>
        </div>
      </div>
      <div class="vx-row" style="margin: auto">
        <div class="vx-col w-full" style="margin-top:10px">
          <!-- detay Gridi gelicek -->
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
            height="650px"
          >
            <DxSelection mode="single" />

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
              :customSave="saveLayoutDetay"
            />

            <DxColumnFixing :enabled="true" />
            <DxColumnChooser :enabled="true" />
            <DxGroupPanel :visible="true" />
            <DxHeaderFilter :visible="true" />
            <DxFilterRow :visible="true" />
            <DxFilterPanel :visible="true" />
            <DxGrouping :auto-expand-all="true" />
            <DxExport :enabled="true" :allow-export-selected-data="true" />
            <template #template2="{ data }">
              <div class="flex flex-wrap">
                <vx-tooltip text="Onay" style="text-align: center; margin: auto">
                  <vs-button
                    color="success"
                    @click="onay(data)"
                    style="
                      padding: 0.2rem 2rem !important;
                      padding-left: 0px !important;
                      width: 40px;
                    "
                  >
                    <vs-avatar style="height: 100%" icon-pack="feather" icon="icon-check" />
                  </vs-button>
                </vx-tooltip>

                <vx-tooltip text="Red" style="text-align: center; margin: auto">
                  <vs-button
                    color="danger"
                    @click="red(data)"
                    style="
                      padding: 0.15rem 2rem !important;
                      margin-left: 10px;
                      padding-left: 0px !important;
                      width: 40px;
                    "
                  >
                    <vs-avatar style="height: 100%" icon-pack="feather" icon="icon-x" />
                  </vs-button>
                </vx-tooltip>
              </div>
            </template>
          </DxDataGrid>
        </div>
      </div>
    </vs-popup>
    <vs-prompt
      @accept="acceptOnay"
      @close="close"
      is-valid="true"
      accept-text="Onayla"
      cancel-text="Vazgeç"
      title="Onay Açıklaması"
      :active.sync="activePromptOnay"
    >
      <div class="con-exemple-prompt">
        <b>Onay</b> için bir açıklama girebilirsiniz.
        <vs-input placeholder="Açıklama" v-model="inputOnay" class="mt-4 mb-2 w-full" />
      </div>
    </vs-prompt>
    <vs-prompt
      @accept="acceptRed"
      @close="close"
      is-valid="true"
      accept-text="Reddet"
      cancel-text="Vazgeç"
      title="Red Açıklaması"
      :active.sync="activePromptRed"
    >
      <div class="con-exemple-prompt">
        <b>Red</b> için bir açıklama girebilirsiniz.
        <vs-input placeholder="Açıklama" v-model="inputRed" class="mt-4 mb-2 w-full" />
      </div>
    </vs-prompt>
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
  DxSummary
} from "devextreme-vue/data-grid";
import moment from "moment";
import notify from "devextreme/ui/notify";
import DataSource from "devextreme/data/data_source";
import ArrayStore from "devextreme/data/array_store";
import VueDatepickerUi from "vue-datepicker-ui";
import vSelect from "vue-select";

export default {
  props: ["comp"],
  components: {
    Datepicker: VueDatepickerUi,
    vSelect,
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
    moment,
    notify,
    DataSource,
    ArrayStore
  },
  data() {
    return {
      selectedDate: [
        new Date(new Date().getTime() - 30 * 24 * 60 * 60 * 1000),
        new Date(new Date().getTime() + 60 * 24 * 60 * 60 * 1000)
      ],
      dataSource: new DataSource({
        store: new ArrayStore({
          data: null,
          key: "ID"
        })
      }),
      dataSourceDetay: new DataSource({
        store: new ArrayStore({
          data: null,
          key: "ID"
        })
      }),
      pageSizes: [50, 100, 200, 500],
      filterBuilderPopupPosition: {
        of: window,
        at: "top",
        my: "top",
        offset: { y: 10 }
      },

      selectedRow: "",
      selectedDetayRow: "",
      popupDetay: false,
      columns: [
        {
          visibleIndex: 0,
          caption: "AçıkKapalı",
          dataField: "ACIKKAPALI",
          visible: true
        },
        {
          visibleIndex: 1,
          caption: "Tarih",
          dataField: "TARIH",
          dataType: "date",
          format: "dd/MM/yyyy",
          visible: true,
          width: "110px"
        },
        {
          visibleIndex: 2,
          caption: "Evrak No",
          dataField: "EVRAKNO",
          visible: true
        },
        {
          visibleIndex: 3,
          caption: "Müşteri",
          dataField: "MUSTERI",
          visible: true
        },
        {
          visibleIndex: 4,
          caption: "Ülke",
          dataField: "CH_COUNTRY",
          visible: true
        },
        {
          visibleIndex: 5,
          caption: "Ödeme Günü",
          dataField: "ODEMEGUNU",
          visible: true
        },
        {
          visibleIndex: 6,
          caption: "Ödeme Koşulları1",
          dataField: "ODEMEKOSULLARI_1",
          visible: true
        },
        {
          visibleIndex: 7,
          caption: "Ödeme Koşulları2",
          dataField: "ODEMEKOSULLARI_2",
          visible: true
        },
        {
          visibleIndex: 8,
          caption: "Para Birimi",
          dataField: "PRICEUNIT",
          visible: true
        },
        {
          visibleIndex: 9,
          caption: "Not 1",
          dataField: "SIPLEILGILINOTLAR_1",
          visible: true
        },
        {
          visibleIndex: 10,
          caption: "Not 2",
          dataField: "SIPLEILGILINOTLAR_2",
          visible: true
        },
        {
          visibleIndex: 11,
          caption: "Not 3",
          dataField: "SIPLEILGILINOTLAR_3",
          visible: true
        },
        {
          visibleIndex: 12,
          caption: "Not 4",
          dataField: "SIPLEILGILINOTLAR_4",
          visible: true
        },
        {
          visibleIndex: 13,
          caption: "İskontolu Top. Tutar",
          dataField: "OR_ISKONTOLUTOPLAM",
          format: "#,##0.00",
          dataType: "number",
          visible: true
        },
        {
          visibleIndex: 14,
          caption: "ID",
          dataField: "ID",
          visible: false
        },
        {
          visibleIndex: 15,
          dataField: "ACTION_CARIKART",
          caption: "İşlem",
          dataType: "string",
          visible: true,
          fixed: true,
          fixedPosition: "right",
          cellTemplate: "template1",
          width: "90px"
        }
      ],
      columnsDetay: [
        {
          visibleIndex: 0,
          caption: "A/K",
          dataField: "ACIKKAPALI",
          visible: true
        },
        {
          visibleIndex: 1,
          caption: "Evrak No",
          dataField: "EVRAKNO",
          visible: true,
          width: "110px"
        },
        {
          visibleIndex: 2,
          caption: "Art No",
          dataField: "ARTNO",
          visible: true,
          width: "110px"
        },
        {
          visibleIndex: 3,
          caption: "Müşteri",
          dataField: "MUSTERI",
          visible: true,
          width: "150px"
        },
        {
          visibleIndex: 4,
          caption: "Kod",
          dataField: "KOD",
          visible: true,
          width: "110px"
        },
        {
          visibleIndex: 5,
          caption: "Tolerans",
          dataField: "TOLERANS",
          visible: true,
          width: "110px"
        },

        {
          visibleIndex: 6,
          caption: "Birim Fiyat",
          dataField: "BIRIMFIYAT",
          format: "#,##0.###",
          dataType: "number",
          visible: true,
          width: "100px"
        },
        {
          visibleIndex: 7,
          caption: "Para Birimi",
          dataField: "PARABIRIMI",
          visible: true,
          width: "150px"
        },
        {
          visibleIndex: 8,
          caption: "Miktar",
          dataField: "MIKTAR",
          visible: true,
          format: "#,##0.###",
          dataType: "number",
          width: "120px"
        },
        {
          visibleIndex: 9,
          caption: "Tutar",
          dataField: "TUTAR",
          visible: true,
          format: "#,##0.###",
          dataType: "number",
          width: "120px"
        },
        {
          visibleIndex: 10,
          caption: "R.Tes.Tarih",
          dataField: "RTESTARIH",
          dataType: "date",
          format: "dd/MM/yyyy",
          visible: true,
          width: "110px"
        },
        {
          visibleIndex: 11,
          caption: "Ödeme Günü",
          dataField: "ODEMEGUNU",
          visible: true,
          width: "150px"
        },
        {
          visibleIndex: 12,
          caption: "Ödeme Şekli",
          dataField: "ODEMESEKLI",
          visible: true,
          width: "150px"
        },

        {
          visibleIndex: 13,
          caption: "Müş.SipNO",
          dataField: "MUSTERISIPNO",
          visible: true,
          width: "110px"
        },
        {
          visibleIndex: 14,
          caption: "Ürt.Not1",
          dataField: "URETIMNOTU1",
          visible: true,
          width: "150px"
        },
        {
          visibleIndex: 15,
          caption: "Ürt.Not2",
          dataField: "URETIMNOTU2",
          visible: true,
          width: "150px"
        },
        {
          visibleIndex: 16,
          caption: "Ürt.Not3",
          dataField: "URETIMNOTU3",
          visible: true,
          width: "150px"
        },
        {
          visibleIndex: 17,
          caption: "İşçilik",
          dataField: "ISCILIK",
          visible: true,
          width: "150px"
        },
        {
          visibleIndex: 18,
          caption: "LME_Fiyat",
          dataField: "LME_FIYAT",
          visible: true,
          format: "#,##0.###",
          dataType: "number",
          width: "120px"
        },
        {
          visibleIndex: 19,
          caption: "YönetimGenelNot",
          dataField: "YONETIMGENELNOT",
          visible: true,
          width: "150px"
        },
        {
          visibleIndex: 20,
          caption: "YönetimGenelNotTarih",
          dataField: "YONETIMGENELNOTTARIH",
          dataType: "date",
          format: "dd/MM/yyyy",
          visible: true,
          width: "110px"
        },
        {
          visibleIndex: 21,
          caption: "YönetimNotTarih",
          dataField: "YONETIMNOTTARIHI",
          dataType: "date",
          format: "dd/MM/yyyy",
          visible: true,
          width: "110px"
        },
        {
          visibleIndex: 22,
          caption: "YönetimSatırNotu",
          dataField: "YONETIMSATIRNOTU",
          visible: true,
          width: "150px"
        },
        {
          visibleIndex: 23,
          caption: "Onay Durum",
          dataField: "ONAYDURUM",
          visible: true,
          width: "90px"
        },
        {
          visibleIndex: 24,
          caption: "Sevk Edilen",
          dataField: "SEVKEDILEN",
          visible: true,
          width: "110px"
        },
        {
          visibleIndex: 25,
          caption: "FL İşçilik",
          dataField: "FL_ISCILIK",
          visible: true,
          format: "#,##0.###",
          dataType: "number",
          width: "120px"
        },
        {
          visibleIndex: 26,
          caption: "FL LME",
          dataField: "FL_LME",
          visible: true,
          format: "#,##0.###",
          dataType: "number",
          width: "120px"
        },
        {
          visibleIndex: 27,
          dataField: "ACTION_CARIKART",
          caption: "İşlem",
          dataType: "string",
          visible: true,
          fixed: true,
          fixedPosition: "right",
          cellTemplate: "template2",
          width: "120px"
        }
      ],
      sonAlimlar: [],
      sonTeklifler: [],
      detayId: [],
      firmaBilgileri: [],
      selectedFirm: "",
      inputOnay: "",
      inputRed: "",
      activePromptRed: false,
      activePromptOnay: false,
      evrakStatu: "",
      evrakaciklama: "",
      username: ""
    };
  },
  created() {
    this.compSetting();
    this.initTableDetay();
    this.ListeleClick();
    var user = JSON.parse(localStorage.getItem("UserData"));

    this.username = user.email.slice(0, 29);
    //console.log(this.username); bu kısımda db de 30 karakter sınırı varmış
  },
  methods: {
    async acceptOnay() {
      this.$vs.loading();

      //'@EVRAKNO','@TRNUM','@OR_TRNUM','@SUBSRNUM','@REFDATE01','@REFTEXT01','@DURUM','@ONAYUSER','@ARTNO'
      var request = {
        queryKey: "STOK40T_Evrakinsert",
        args: [
          {
            key: "@EVRAKNO",
            value: this.selectedDetayRow.EVRAKNO
          },
          {
            key: "@TRNUM",
            value: this.selectedDetayRow.TRNUM
          },
          {
            key: "@OR_TRNUM",
            value: this.selectedDetayRow.TRNUM
          },
          {
            key: "@SUBSRNUM",
            value: "000001"
          },
          {
            key: "@REFDATE01",
            value: moment(new Date()).format("DD/MM/YYYY")
          },
          {
            key: "@REFTEXT01",
            value: this.inputOnay
          },
          {
            key: "@DURUM",
            value: "O"
          },
          {
            key: "@ONAYUSER",
            value: this.username
          },
          {
            key: "@ARTNO",
            value: this.selectedDetayRow.ARTNO
          }
        ]
      };

      this.$http
        .post("v1/Dynamic/GetAllWithParams", request)
        .then(async response => {
          if (response.status == 200) {
            this.$vs.notify({
              title: "Başarılı",
              text: "İşlem Başarılı.",
              color: "success",
              position: "top-center"
            });
            this.dataSourceDetay.store()._array.forEach(s => {
              if (s.ARTNO.trim() == this.selectedDetayRow.ARTNO) {
                s.YONETIMSATIRNOTU = this.inputOnay;
                s.YONETIMNOTTARIHI = moment(new Date()).format("DD/MM/YYYY");
                s.ONAYDURUM = "O";
              }
            });

            this.$vs.loading.close();
            this.activePromptOnay = false;
          }
        })
        .catch(error => {
          this.$vs.notify({
            title: "Hata",
            text: error.response.data,
            color: "danger",
            position: "top-center"
          });
          this.$vs.loading.close();
        });
    },
    async acceptRed() {
      this.$vs.loading();

      //'@EVRAKNO','@TRNUM','@OR_TRNUM','@SUBSRNUM','@REFDATE01','@REFTEXT01','@DURUM','@ONAYUSER','@ARTNO'
      var request = {
        queryKey: "STOK40T_Evrakinsert",
        args: [
          {
            key: "@EVRAKNO",
            value: this.selectedDetayRow.EVRAKNO
          },
          {
            key: "@TRNUM",
            value: this.selectedDetayRow.TRNUM
          },
          {
            key: "@OR_TRNUM",
            value: this.selectedDetayRow.TRNUM
          },
          {
            key: "@SUBSRNUM",
            value: "000001"
          },
          {
            key: "@REFDATE01",
            value: moment(new Date()).format("DD/MM/YYYY")
          },
          {
            key: "@REFTEXT01",
            value: this.inputRed
          },
          {
            key: "@DURUM",
            value: "R"
          },
          {
            key: "@ONAYUSER",
            value: this.username
          },
          {
            key: "@ARTNO",
            value: this.selectedDetayRow.ARTNO
          }
        ]
      };

      this.$http
        .post("v1/Dynamic/GetAllWithParams", request)
        .then(async response => {
          if (response.status == 200) {
            this.$vs.notify({
              title: "Başarılı",
              text: "İşlem Başarılı.",
              color: "success",
              position: "top-center"
            });
            this.$vs.loading.close();
            this.dataSourceDetay.store()._array.forEach(s => {
              if (s.ARTNO.trim() == this.selectedDetayRow.ARTNO) {
                s.YONETIMSATIRNOTU = this.inputRed;
                s.YONETIMNOTTARIHI = moment(new Date()).format("DD/MM/YYYY");
                s.ONAYDURUM = "R";
              }
            });
            this.activePromptRed = false;
          }
        })
        .catch(error => {
          this.$vs.notify({
            title: "Hata",
            text: error.response.data,
            color: "danger",
            position: "top-center"
          });
          this.$vs.loading.close();
        });
    },
    async close() {
      this.activePromptOnay = false;
      this.activePromptRed = false;
    },
    async onay(data) {
      this.selectedDetayRow = "";
      this.selectedDetayRow = data.data;
      this.evrakStatu = "";
      this.activePromptOnay = true;
      this.inputOnay = "";
      // this.inputOnay = this.selectedRow.ONAYREDACIKLAMA.trim();
    },
    async red(data) {
      this.evrakStatu = "";
      this.selectedDetayRow = "";
      this.selectedDetayRow = data.data;
      this.activePromptRed = true;
      this.inputRed = "";
      // this.inputRed = this.selectedRow.ONAYREDACIKLAMA.trim();
    },
    formatDate(newDate) {
      return moment(newDate).format("DD/MM/YYYY");
    },
    async aciklamaKaydet() {
      this.$vs.loading();
      this.kriterler1 = {
        metin1: this.selectedRow.EVRAKNO.trim(),
        metin2: this.evrakaciklama,
        queryKey: "STOK40E_EvrakUpdate"
      };
      await this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then(response => {
          if (response.status == 200) {
            this.$vs.loading.close();
            this.$vs.notify({
              title: "Başarılı",
              text: "İşlem Başarılı.",
              color: "success",
              position: "top-center"
            });
            this.dataSource.store()._array.forEach(s => {
              if (s.EVRAKNO.trim() == this.selectedRow.EVRAKNO.trim()) {
                s.SIPLEILGILINOTLAR_4 = this.evrakaciklama;
              }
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

      this.$vs.loading.close();
    },

    async ListeleClick() {
      var dates = [];
      this.selectedDate.forEach(s => {
        s = moment(s).format("YYYY/MM/DD");
        dates.push(s);
      });

      this.$vs.loading();
      this.dataSource = new DataSource({
        store: new ArrayStore({
          data: null,
          key: "ID"
        })
      });
      var orgu = "(E.ACIKKAPALI <> 'K') ";

      if (dates.length > 0) {
        orgu = orgu + " and E.TARIH >= '" + dates[0] + "' ";
      }
      if (dates.length > 0) {
        orgu = orgu + " and E.TARIH <= '" + dates[1] + "' ";
      }
      if (this.selectedFirm != "" && this.selectedFirm != null) {
        if (this.selectedFirm.KOD != "" || this.selectedFirm.KOD != null) {
          orgu = orgu + " and C.KOD like '%" + this.selectedFirm.KOD + "%'";
        }
      }

      this.kriterler1 = {
        metin1: orgu,
        queryKey: "STOK40_EvraklariGetir"
      };
      await this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then(response => {
          if (response.status == 200) {
            var satirlar = JSON.parse(response.data.data.dataJson);

            satirlar.forEach(or => {
              this.dataSource
                .store()
                .insert(or)
                .then(() => this.dataSource.reload());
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

      this.$vs.loading.close();
    },

    async detayGit(data) {
      this.$vs.loading();
      this.dataSourceDetay = new DataSource({
        store: new ArrayStore({
          data: null,
          key: "ID"
        })
      });

      this.selectedRow = data.data;
      //console.log(this.selectedRow);

      this.evrakaciklama = "";

      this.evrakaciklama = this.selectedRow.SIPLEILGILINOTLAR_4;
      // console.log(this.evrakaciklama);
      this.kriterler1 = {
        metin1: this.selectedRow.EVRAKNO.trim(),
        queryKey: "STOK40_EvraklariDetay"
      };
      await this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then(response => {
          if (response.status == 200) {
            var satirlar = JSON.parse(response.data.data.dataJson);

            satirlar.forEach(or => {
              this.dataSourceDetay
                .store()
                .insert(or)
                .then(() => this.dataSourceDetay.reload());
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

      this.$vs.loading.close();
      this.popupDetay = true;
    },
    musterionSearch(search, loading) {
      if (search.length >= 3) {
        loading(true);
        this.musterisearch(loading, search, this);
      }
    },
    musterisearch(loading, search, vm) {
      this.kriterler1 = {
        metin1: search,
        queryKey: "STOK40_CARI00LIST"
      };
      this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then(res => {
          this.firmaBilgileri = JSON.parse(res.data.data.dataJson);
          loading(false);
        });
    },
    //component ayarları getir
    async compSetting() {
      var settings = await this.$http.get(
        "v1/UserSetting/GetSettingByComponentKey?componentKey=" + this.comp.key
      );

      var columsData = settings.data.data.settingText;
      if (columsData != "") {
        this.columns = eval(columsData);
      }
    },
    //component ayarları kaydet değişiklik sonrası otomatik kaydediyor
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
    // Detay component ayarları kaydet değişiklik sonrası otomatik kaydediyor
    async saveLayoutDetay(state) {
      state.columns.forEach(element => {
        var column_custom_ref = this.columnsDetay.filter(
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
      var user = JSON.parse(localStorage.getItem("UserData"));
      var userId = user.id;

      var request = {
        componentId: 111,
        userId: userId,
        componentKey: this.comp.key + "detay",
        settingText: JSON.stringify(state.columns)
      };

      var response = await this.$http.post(
        "v1/UserSetting/AddSettingByComponent",
        request
      );
    },
    async initTableDetay() {
      var settings = await this.$http.get(
        "v1/UserSetting/GetComponentKey?componentKey=" + this.comp.key + "detay"
      );

      var columsData = settings.data.data.settingText;
      if (columsData != "") {
        this.columnsDetay = eval(columsData);
      }
      // console.log(this.columnsDetay);
    }
  }
};
</script>

<style>
</style>