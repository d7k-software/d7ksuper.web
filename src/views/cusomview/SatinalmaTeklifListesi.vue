<template>
  <div id="profile-page">
    <!-- COL AREA -->
    <div class="vx-row mt-1">
      <!-- COL 2 -->
      <div class="vx-col w-full sm:w-4/12">
        <vs-radio
          color="success"
          v-model="acikkapali"
          vs-value="A"
          style="width: 70px"
          >Açık
        </vs-radio>
        <vs-radio
          color="danger"
          v-model="acikkapali"
          vs-value="K"
          style="width: 80px"
          >Kapalı
        </vs-radio>
        <vs-radio
          color="dark"
          v-model="acikkapali"
          vs-value="T"
          style="width: 70px"
          >Tümü
        </vs-radio>
      </div>
      <div class="vx-col w-full sm:w-6/12"></div>
      <div class="vx-col w-full sm:w-2/12">
        <vs-button class="w-full" @click="ListeleClick()">LİSTELE </vs-button>
      </div>
    </div>
    <!-- COL 2 -->
    <div class="vx-row mt-3">
      <!-- COL 2 -->
      <div class="vx-col w-full">
        <DxDataGrid
          :data-source="dataSource"
          width="100%"
          :word-wrap-enabled="false"
          :remote-operations="false"
          :column-min-width="50"
          :show-borders="true"
          :show-row-lines="true"
          :allow-column-reordering="true"
          :allow-column-resizing="true"
          :column-auto-width="true"
          height="65vh"
        >
          <DxPaging :page-size="50" />

          <DxPager
            :visible="true"
            :allowed-page-sizes="pageSizes"
            :show-page-size-selector="true"
          />

          <DxGroupPanel :visible="true" />
          <DxHeaderFilter :visible="true" />
          <DxFilterRow :visible="true" />
          <DxFilterPanel :visible="true" />
          <DxGrouping :auto-expand-all="true" />
          <DxExport :enabled="true" :allow-export-selected-data="true" />
          <DxColumn
            :width="120"
            data-field="EVRAKNO"
            caption="Evrak No"
            :allow-editing="false"
          />

          <DxColumn :width="80" data-field="GENEL_ACIKKAPALI" caption="Durum" />
          <DxColumn
            :width="120"
            data-field="KOD"
            caption="Stok Kodu"
            :allow-editing="false"
          />

          <DxColumn data-field="AD" caption="Stok Adı" :allow-editing="false" />

          <DxColumn
            :width="100"
            data-field="CH_KODU"
            caption="Tedarikçi Kodu"
          />

          <DxColumn :width="250" data-field="CH_AD" caption="Tedarikçi Adı" />
          <DxColumn
            :width="100"
            data-field="SF_MIKTAR"
            caption="Miktar"
            alignment="right"
            format="#,##0.###"
            data-type="number"
          />
          <DxColumn
            :width="100"
            data-field="OR_FIYAT"
            caption="Fiyat"
            alignment="right"
            format="#,##0.00"
            data-type="number"
          />

          <DxColumn :width="90" data-field="PRICEUNIT" caption="Birim" />
          <DxColumn
            :width="140"
            data-field="RTESTARIH"
            caption="Teslim Tarihi"
            data-type="date"
            format="yyyy/MM/dd"
            :allow-editing="true"
            :visible="true"
          />

          <DxColumn :width="200" data-field="ACIKLAMA" caption="Açıklama" />

          <DxColumn
            :width="120"
            data-field="STOK47T_ARTNO"
            caption="Talep No"
          />

          <DxColumn
            :width="90"
            caption="işlemler"
            :allow-editing="false"
            cell-template="islem"
            fixedPosition="right"
            :fixed="true"
          />

          <template #islem="{ data }">
            <div class="vx-row">
              <div class="vx-col w-full">
                <vx-tooltip text="Evrak Aç">
                  <vs-button
                    radius
                    size="small"
                    color="warning"
                    type="filled"
                    icon-pack="feather"
                    icon="icon-send"
                    @click="siparisiAc(data)"
                  ></vs-button>
                </vx-tooltip>
              </div>
            </div>
          </template>
        </DxDataGrid>
      </div>
    </div>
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
  DxPaging,
} from "devextreme-vue/data-grid";
import { DxPopup } from "devextreme-vue/popup";
import { DxScrollView } from "devextreme-vue/scroll-view";
import { exportDataGrid } from "devextreme/excel_exporter";
import DxButton from "devextreme-vue/button";
import DxCheckBox from "devextreme-vue/check-box";
import { VueContext } from "vue-context";
import DataSource from "devextreme/data/data_source";
import ArrayStore from "devextreme/data/array_store";
var emitter = require("tiny-emitter/instance");

export default {
  props: ["url", "comp"],
  components: {
    VueContext,
    DxCheckBox,
    DxPopup,
    DxScrollView,
    DxButton,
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
  },
  data() {
    return {
      dataSource: new DataSource({
        store: new ArrayStore({
          data: null,
          key: "ID",
        }),
      }),
      acikkapali: "A",

      pageSizes: [50, 100, 200, 500],
      filterBuilderPopupPosition: {
        of: window,
        at: "top",
        my: "top",
        offset: { y: 10 },
      },
    };
  },

  methods: {
    async siparisiAc(data) {
      var evrakno = data.data.EVRAKNO;
      this.$store
        .dispatch("platformSettingsStore/tabFind", "SatinalmaTeklif")
        .then((tabIndex) => {
          emitter.emit("SatinalmaTeklif", evrakno);
          emitter.emit("SayfaDegis", 0);
        });
    },

    async ListeleClick() {
      this.$vs.loading();

      this.dataSource = new DataSource({
        store: new ArrayStore({
          data: null,
        }),
      });
      var kriterler1 = {
        metin1: this.acikkapali,
        queryKey: "TeklifListeleriGetir",
      };
      await this.$http
        .post("v1/Dynamic/GetQueryReplaceData", kriterler1)
        .then((response) => {
          var degerT = JSON.parse(response.data.data.dataJson);
          degerT.forEach((or) => {
            this.dataSource
              .store()
              .insert(or)
              .then(() => this.dataSource.reload());
          });
          this.$vs.loading.close();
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
    },
  },
};
</script>
