<template>
  <div>
    <div class="vx-row w-full">
      <div class="vx-col w-full lg:w-1/12">
        <vs-radio
          color="success"
          v-model="acikkapali"
          vs-value="Y"
          style="width: 190px"
        >Onay Bekleyenler</vs-radio>
      </div>
      <div class="vx-col w-full lg:w-1/12">
        <vs-radio
          color="danger"
          v-model="acikkapali"
          vs-value="OK"
          style="width: 180px"
        >Onaylananlar</vs-radio>
      </div>
      <div class="vx-col w-full lg:w-1/12">
        <vs-radio
          color="danger"
          v-model="acikkapali"
          vs-value="R"
          style="width: 180px"
        >Red Verilenler</vs-radio>
      </div>
      <div class="vx-col w-full lg:w-7/12"></div>
      <div class="vx-col w-full lg:w-2/12">
        <vs-button
          style="
            width: 220px;
            margin-left: 5px;
            float: right;
            margin-top: -12px !important;
          "
          width="100%"
          @click="ListeleClick()"
        >LİSTELE & YENİLE</vs-button>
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
            height="400px"
          >
            <DxSelection mode="single" />
            <DxMasterDetail :enabled="true" :autoExpandAll="true" template="detailTemplate" />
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
            <template #detailTemplate="{ data }">
              <satinalmatalep-detail-view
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
              ></satinalmatalep-detail-view>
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
import satinalmatalepDetailView from "./satinalmatalepDetailView.vue";
import moment from "moment";
import notify from "devextreme/ui/notify";
import DataSource from "devextreme/data/data_source";
import ArrayStore from "devextreme/data/array_store";

export default {
  props: ["comp"],
  components: {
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
    ArrayStore,
    satinalmatalepDetailView
  },
  data() {
    return {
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
      acikkapali: "Y",
      selectedRow: "",
      popupDetay: false,
      columns: [
        {
          visibleIndex: 0,
          caption: "ID",
          dataField: "ID",
          visible: false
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
          caption: "Kod",
          dataField: "KOD",
          visible: true,
          width: "150px"
        },
        {
          visibleIndex: 4,
          caption: "Ad",
          dataField: "KOD_STOK00_AD",
          visible: true,
          width: "300px"
        },
        {
          visibleIndex: 5,
          caption: "Talep Edilen Teslim Tarihi",
          dataField: "RTALEPEDILENTESTARIH",
          dataType: "date",
          format: "dd/MM/yyyy",
          visible: true,
          width: "110px"
        },
        {
          visibleIndex: 6,
          caption: "Departman",
          dataField: "CODEDBOLUM",
          visible: true,
          width: "130px"
        },
        {
          visibleIndex: 7,
          caption: "Personal",
          dataField: "CODEDKISI",
          visible: true,
          width: "130px"
        },
        {
          visibleIndex: 8,
          caption: "Miktar",
          dataField: "SF_MIKTAR",
          visible: true,
          format: "#,##0.###",
          dataType: "number",
          width: "120px"
        },

        {
          visibleIndex: 9,
          caption: "Birim",
          dataField: "SF_SF_UNIT",
          visible: true,
          width: "110px"
        },

        {
          visibleIndex: 10,
          caption: "Onay2",
          dataField: "ONAY2",
          visible: true,
          width: "200px"
        },
        {
          visibleIndex: 11,
          caption: "Onay Red Açıklama",
          dataField: "ONAYREDACIKLAMA",
          visible: true,
          width: "200px"
        },
        {
          visibleIndex: 12,
          caption: "Açıklama1",
          dataField: "NOTE0",
          visible: true,
          width: "200px"
        },
        {
          visibleIndex: 13,
          caption: "Açıklama2",
          dataField: "NOTE1",
          visible: true,
          width: "200px"
        },
        {
          visibleIndex: 14,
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
          caption: "ID",
          dataField: "ID",
          visible: false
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
          caption: "Kod",
          dataField: "KOD",
          visible: true,
          width: "150px"
        },
        {
          visibleIndex: 4,
          caption: "Ad",
          dataField: "KOD_STOK00_AD",
          visible: true,
          width: "300px"
        },
        {
          visibleIndex: 5,
          caption: "Talep Edilen Teslim Tarihi",
          dataField: "RTALEPEDILENTESTARIH",
          dataType: "date",
          format: "dd/MM/yyyy",
          visible: true,
          width: "110px"
        },
        {
          visibleIndex: 6,
          caption: "Departman",
          dataField: "CODEDBOLUM",
          visible: true,
          width: "130px"
        },
        {
          visibleIndex: 7,
          caption: "Personal",
          dataField: "CODEDKISI",
          visible: true,
          width: "130px"
        },
        {
          visibleIndex: 8,
          caption: "Miktar",
          dataField: "SF_MIKTAR",
          visible: true,
          format: "#,##0.###",
          dataType: "number",
          width: "120px"
        },

        {
          visibleIndex: 9,
          caption: "Birim",
          dataField: "SF_SF_UNIT",
          visible: true,
          width: "110px"
        },

        {
          visibleIndex: 10,
          caption: "Onay2",
          dataField: "ONAY2",
          visible: true,
          width: "200px"
        },
        {
          visibleIndex: 11,
          caption: "Onay Red Açıklama",
          dataField: "ONAYREDACIKLAMA",
          visible: true,
          width: "200px"
        },
        {
          visibleIndex: 12,
          caption: "Açıklama1",
          dataField: "NOTE0",
          visible: true,
          width: "200px"
        },
        {
          visibleIndex: 13,
          caption: "Açıklama2",
          dataField: "NOTE1",
          visible: true,
          width: "200px"
        },
        {
          visibleIndex: 14,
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
      inputOnay: "",
      inputRed: "",
      activePromptRed: false,
      activePromptOnay: false,
      evrakStatu: ""
    };
  },
  created() {
    this.compSetting();
    this.initTableDetay();
    this.ListeleClick();
  },
  methods: {
    async acceptOnay() {
      this.$vs.loading();
      this.selectedRow.ONAYREDACIKLAMA = this.inputOnay;
      this.$refs.detayGridi.dataSource._items[0].ONAYREDACIKLAMA = this.inputOnay;
      this.$refs.detayGridi.dataSource.reload();
      this.evrakStatu = "OK";
      this.dataSource.store()._array.forEach(ID => {
        this.dataSource.store().remove(this.selectedRow.ID);
      });
      this.dataSource.reload();
      this.kriterler1 = {
        metin1: this.evrakStatu,
        metin2: this.selectedRow.ONAYREDACIKLAMA,
        metin3: moment(new Date()).format("YYYY/MM/DD"),
        metin4: this.selectedRow.EVRAKNO.trim(),
        metin5: this.selectedRow.ARTNO.trim(),
        queryKey: "STOK47_EvrakGüncelle"
      };
      await this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then(response => {
          if (response.status == 200) {
            this.$vs.dialog({
              color: "success",
              title: "Başarılı",
              text: "Güncelleme Başarılı Şekilde Tamamlandı",
              acceptText: "Tamam"
            });
            this.$vs.loading.close();
            this.popupDetay = false;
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
    async acceptRed() {
      this.$vs.loading();
      this.selectedRow.ONAYREDACIKLAMA = this.inputRed;
      this.$refs.detayGridi.dataSource._items[0].ONAYREDACIKLAMA = this.inputRed;
      this.$refs.detayGridi.dataSource.reload();
      this.evrakStatu = "R";
      this.dataSource.store()._array.forEach(ID => {
        this.dataSource.store().remove(this.selectedRow.ID);
      });
      this.dataSource.reload();
      this.kriterler1 = {
        metin1: this.evrakStatu,
        metin2: this.selectedRow.ONAYREDACIKLAMA,
        metin3: moment(new Date()).format("YYYY/MM/DD"),
        metin4: this.selectedRow.EVRAKNO.trim(),
        metin5: this.selectedRow.ARTNO.trim(),
        queryKey: "STOK47_EvrakGüncelle"
      };
      await this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then(response => {
          if (response.status == 200) {
            this.$vs.dialog({
              color: "success",
              title: "Başarılı",
              text: "Güncelleme Başarılı Şekilde Tamamlandı",
              acceptText: "Tamam"
            });
            this.$vs.loading.close();
            this.popupDetay = false;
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
    async close() {
      this.activePromptOnay = false;
      this.activePromptRed = false;
    },
    async onay(data) {
      this.evrakStatu = "";
      this.activePromptOnay = true;
      this.inputOnay = "";
      this.inputOnay = this.selectedRow.ONAYREDACIKLAMA.trim();
    },
    async red(data) {
      this.evrakStatu = "";
      this.activePromptRed = true;
      this.inputRed = "";
      this.inputRed = this.selectedRow.ONAYREDACIKLAMA.trim();
    },
    formatDate(newDate) {
      return moment(newDate).format("DD/MM/YYYY");
    },
    async ListeleClick() {
      this.$vs.loading();
      this.dataSource = new DataSource({
        store: new ArrayStore({
          data: null,
          key: "ID"
        })
      });

      this.kriterler1 = {
        metin1: this.acikkapali,
        queryKey: "STOK47_EvraklariGetir"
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
      this.evrakStatu = "";
      var sonUcAlimParametresi = this.selectedRow.KOD;
      var sonUcTeklifParametresi = this.selectedRow.ARTNO;

      this.kriterler1 = {
        metin1: sonUcAlimParametresi,
        queryKey: "STOK47_Son3AlimGetir"
      };
      var ucAlimResponse = await this.$http.post(
        "v1/Dynamic/GetQueryReplaceData",
        this.kriterler1
      );

      this.kriterler1 = {
        metin1: sonUcTeklifParametresi,
        queryKey: "STOK47_TeklifGetir"
      };
      var ucTeklifResponse = await this.$http.post(
        "v1/Dynamic/GetQueryReplaceData",
        this.kriterler1
      );

      this.sonAlimlar = JSON.parse(ucAlimResponse.data.data.dataJson);
      this.sonTeklifler = JSON.parse(ucTeklifResponse.data.data.dataJson);

      this.dataSourceDetay
        .store()
        .insert(this.selectedRow)
        .then(() => this.dataSourceDetay.reload());
      this.$vs.loading.close();
      this.popupDetay = true;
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