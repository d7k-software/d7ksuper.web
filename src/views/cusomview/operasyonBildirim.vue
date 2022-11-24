<template>
  <div class="hello">
    <div class="vx-row">
      <div class="vx-col w-full lg:w-3/12">
        <label>Barkod Okuma</label>
        <vx-input-group
          class="mb-base"
          prependClasses="border border-solid border-grey border-r-0"
        >
          <template slot="prepend">
            <div class="prepend-text" @click="BarcodeRead()">
              <a class="flex items-center text-sm">
                <feather-icon icon="CameraIcon" svgClasses="w-5 h-5" />
              </a>
            </div>
          </template>
          <vs-input
            placeholder="Barkod"
            v-model="barcodeCode"
            icon-no-border
            class="w-full"
          />
        </vx-input-group>
      </div>
      <div class="vx-col w-full lg:w-9/12"></div>
    </div>
    <div class="vx-row" style="margin-top: 10px">
      <div class="vx-col w-full">
        <DxDataGrid
          :data-source="dataSource"
          :remote-operations="false"
          :allow-column-resizing="true"
          :allow-column-reordering="true"
          column-resizing-mode="widget"
          :row-alternation-enabled="true"
          :column-min-width="50"
          :show-borders="true"
        >
          <DxEditing
            :allow-updating="false"
            :allow-adding="false"
            :allow-deleting="false"
            mode="popup"
          >
          </DxEditing>
          <DxFilterRow :visible="true" />
          <DxFilterPanel :visible="true" />
          <DxFilterBuilderPopup :position="filterBuilderPopupPosition" />
          <DxHeaderFilter :visible="true" />

          <DxColumn
            data-field="IS_EMRI_NO"
            caption="İş Emri No"
            type="number"
          />
          <DxColumn data-field="TEZGAH" caption="Tezgah" />
          <!-- <DxColumn
            data-field="createDate"
            caption="Oluşturma Tarihi"
            dataType="datetime"
          /> -->
          <DxColumn data-field="OPERASYON" caption="Operasyon" align="center" />
          <DxColumn data-field="STOK_KOD" caption="Stok Kodu" />
          <DxColumn data-field="STOK_AD" caption="Stok Adı" />
          <DxColumn data-field="IS_EMRI_MIKTAR" caption="İş Emri Miktarı" />
          <DxColumn data-field="URETIM_MIKTAR" caption="Üretim Miktarı" />
          <DxColumn data-field="BAKIYE" caption="Bakiye Miktarı" />
          <DxColumn
            :width="120"
            cellTemplate="statu"
            caption="Statü"
          ></DxColumn>
          <template #statu="{ data }">
            <div class="flex flex-wrap">
              <vx-tooltip text="Aktivite Var" v-if="data.data.STATU === true">
                <vs-button
                  style="margin-left: 5px"
                  radius
                  color="success"
                  type="filled"
                  icon-pack="feather"
                  icon="icon-activity"
                ></vs-button>
              </vx-tooltip>
              <vx-tooltip text="Aktivite Yok" v-else>
                <vs-button
                  style="margin-left: 5px"
                  radius
                  color="dark"
                  type="filled"
                  icon-pack="feather"
                  icon="icon-activity"
                ></vs-button>
              </vx-tooltip>
            </div>
          </template>

          <DxColumnFixing :enabled="true" />
          <DxColumn
            caption="İşlem"
            :fixed="true"
            fixedPosition="right"
            cell-template="settingTemplate"
            :width="120"
          />
          <DxColumnFixing :enabled="true" />

          <template #settingTemplate="{ data }">
            <div class="flex flex-wrap">
              <vx-tooltip text="Düzenle">
                <vs-button
                  style="margin-left: 5px"
                  radius
                  color="warning"
                  type="filled"
                  icon-pack="feather"
                  icon="icon-edit"
                  @click="editSablon(data.data)"
                ></vs-button>
              </vx-tooltip>

              <vx-tooltip text="Şablon Sil">
                <vs-button
                  style="margin-left: 5px"
                  radius
                  color="danger"
                  type="filled"
                  icon-pack="feather"
                  icon="icon-trash"
                  @click="
                    () => {
                      popupDelete = true;
                      selectedSablon = data.data;
                    }
                  "
                ></vs-button>
              </vx-tooltip>
            </div>
          </template>

          <DxGroupPanel :visible="true" />
          <DxSearchPanel :visible="true" :highlight-case-sensitive="true" />
          <DxGrouping :auto-expand-all="true" />
          <DxPager
            :allowed-page-sizes="pageSizes"
            :show-page-size-selector="true"
          />
          <DxPaging :page-size="100" />
        </DxDataGrid>
      </div>
    </div>
    <vs-popup
      class="holamundo"
      title="Barkod Okutma"
      :active.sync="popupCamera"
    >
      <div class="vx-row">
        <div class="vx-col w-full">
          <BarcodeCamera @listener="listener" v-if="this.popupCamera == true" />
        </div>
      </div>
      <div class="vx-row" style="margin-top: 10px">
        <div class="vx-col w-full">
          <vs-button
            color="orange"
            class="w-full"
            style="float: center"
            @click="CamClose()"
            >Kapat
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
} from "devextreme-vue/data-grid";

import notify from "devextreme/ui/notify";

import DxButton from "devextreme-vue/button";
import { DxItem } from "devextreme-vue/form";
import DataSource from "devextreme/data/data_source";
import ArrayStore from "devextreme/data/array_store";
import BarcodeCamera from "./camera/cameraComponent.vue";

export default {
  components: {
    BarcodeCamera,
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
    ArrayStore,
    DataSource,
    DxItem,
    DxButton,
  },
  data() {
    return {
      barcodeCode: "",
      popupCamera: false,
      pageSizes: [50, 100, 200, 500],
      filterBuilderPopupPosition: {
        of: window,
        at: "top",
        my: "top",
        offset: { y: 10 },
      },
      dataSource: new DataSource({
        store: new ArrayStore({
          data: null,
          key: "ID",
        }),
      }),
    };
  },

  methods: {
    BarcodeRead() {
      this.popupCamera = true;
    },
    listener(listener) {
      this.barcodeCode = listener;
      this.popupCamera = false;
    },
    CamClose() {
      this.popupCamera = false;
    },
  },
};
</script>
<style scoped>
</style>
