<template>
  <div>
    <div class="vx-row w-full">
      <div class="vx-col w-full lg:w-1/12">
        <vs-radio
          color="success"
          v-model="acikkapali"
          vs-value="A"
          style="width: 190px"
        >Onay Bekleyenler</vs-radio>
      </div>
      <div class="vx-col w-full lg:w-1/12">
        <vs-radio color="danger" v-model="acikkapali" vs-value="K" style="width: 180px">Onaylananlar</vs-radio>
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
      <div class="vx-row w-full">
        <div class="vx-col w-full lg:w-12/12">{{selectedRow}}</div>
      </div>
      <div class="vx-row" style="width: 100%; margin: 0px; padding: 0px">
        <div class="vx-col sm:w-9/12 w-full"></div>
        <div class="vx-col sm:w-2/12 w-full">
          <vs-button color="warning" @click="RedHariciTumunuOnayla()">
            Red Seçilen Harici Tümünü
            <br />Onayla & Kaydet
          </vs-button>
        </div>

        <div class="vx-col sm:w-1/12 w-full" style="margin-top:10px">
          <vs-button
            class="dropbtn"
            color="success"
            type="filled"
            icon-pack="feather"
            icon="icon-save"
            @click="ErpKaydet()"
          >Kaydet</vs-button>
        </div>
      </div>

      <div class="vx-row" style="margin: auto">
        <div class="vx-col w-full" style="margin: 0px">
          <!-- detay Gridi gelicek -->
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
  DxSummary
} from "devextreme-vue/data-grid";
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
    ArrayStore
  },
  data() {
    return {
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
      pageSizes: [50, 100, 200, 500],
      filterBuilderPopupPosition: {
        of: window,
        at: "top",
        my: "top",
        offset: { y: 10 }
      },
      acikkapali: "A",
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
      ]
    };
  },
  created() {
    this.compSetting();
    this.initTableDetay();
  },
  methods: {
    async ListeleClick() {
      this.$vs.loading();
      this.dataSource = new DataSource({
        store: new ArrayStore({
          data: null,
          key: "ID"
        })
      });

      this.kriterler1 = {
        queryKey: "STOK47_EvraklariGetir"
      };
      var response = await this.$http.post(
        "v1/Dynamic/GetQueryReplaceData",
        this.kriterler1
      );
      var satirlar = JSON.parse(response.data.data.dataJson);

      satirlar.forEach(or => {
        this.dataSource
          .store()
          .insert(or)
          .then(() => this.dataSource.reload());
      });

      this.$vs.loading.close();
    },
    async detayGit(data) {
      this.selectedRow = data.data;
      this.popupDetay = true;
      console.log(this.selectedRow);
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
    }
    // Detay component ayarları kaydet değişiklik sonrası otomatik kaydediyor
  }
};
</script>

<style>
</style>