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
      <div
        class="vx-col w-full lg:w-3/12"
        style="
          height: %100px;
          padding-left: 3px;
          padding-right: 3px;
          float: right !important;
        "
      >
        <vs-button
          color="success"
          icon="icon-print"
          icon-pack="feather"
          class="lg:w-2/12 sm:w-2/12 md:w-2/12"
          style="height: %100px; float: right !important"
          @click="listele"
        >
          Listele</vs-button
        >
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
          :show-column-headers="false"
          height="800px"
        >
          <DxEditing
            :allow-updating="false"
            :allow-adding="false"
            :allow-deleting="false"
            mode="popup"
          >
          </DxEditing>
          <DxFilterRow :visible="true" />
          <DxFilterPanel :visible="false" />
          <DxFilterBuilderPopup :position="filterBuilderPopupPosition" />
          <DxHeaderFilter :visible="false" />

          <DxColumnFixing :enabled="true" />
          <DxColumn
            caption="İşlem"
            :fixed="true"
            fixedPosition="right"
            cell-template="settingTemplate"
          />
          <DxColumnFixing :enabled="true" />

          <template #settingTemplate="{ data }">
            <vs-card style="padding: 5px; border: 1px solid #dddddd">
              <div class="vx-row">
                <div class="vx-col lg:w-11/12">
                  <div class="vx-row" style="margin-top: 10px">
                    <div class="vx-col lg:w-4/12" style="min-width: 250px">
                      <div class="vx-row">
                        <div class="vx-col">
                          <h4>Operasyon</h4>
                        </div>
                      </div>
                      <div class="vx-row" style="float: right; margin-top: 5px">
                        <div class="vx-col">
                          <h6>1356</h6>
                        </div>
                      </div>
                    </div>
                    <div class="vx-col lg:w-4/12" style="min-width: 250px">
                      <div class="vx-row">
                        <div class="vx-col">
                          <h4>Stok Kodu</h4>
                        </div>
                      </div>
                      <div class="vx-row" style="float: right; margin-top: 5px">
                        <div class="vx-col">
                          <h6>AY-136000</h6>
                        </div>
                      </div>
                    </div>
                    <div class="vx-col lg:w-4/12" style="min-width: 250px">
                      <div class="vx-row">
                        <div class="vx-col">
                          <h4>Stok Adı</h4>
                        </div>
                      </div>
                      <div class="vx-row" style="margin-top: 5px">
                        <div class="vx-col">
                          <h6>Cosby - Fun</h6>
                        </div>
                      </div>
                    </div>
                  </div>
                  <vs-divider />
                  <div class="vx-row" style="margin-top: 10px">
                    <div class="vx-col lg:w-4/12" style="min-width: 250px">
                      <div class="vx-row">
                        <div class="vx-col">
                          <h4>İş Emri Miktarı</h4>
                        </div>
                      </div>
                      <div class="vx-row" style="float: right; margin-top: 5px">
                        <div class="vx-col">
                          <h6>1506223</h6>
                        </div>
                      </div>
                    </div>

                    <div class="vx-col lg:w-4/12" style="min-width: 250px">
                      <div class="vx-row">
                        <div class="vx-col">
                          <h4>Üretim Miktarı</h4>
                        </div>
                      </div>
                      <div class="vx-row" style="float: right; margin-top: 5px">
                        <div class="vx-col">
                          <h6>1506223</h6>
                        </div>
                      </div>
                    </div>

                    <div class="vx-col lg:w-4/12" style="min-width: 250px">
                      <div class="vx-row">
                        <div class="vx-col">
                          <h4>Bakiye</h4>
                        </div>
                      </div>
                      <div class="vx-row" style="float: right; margin-top: 5px">
                        <div class="vx-col">
                          <h6>1506223</h6>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div class="vx-col lg:w-1/12" style="float: right !important">
                  <div class="vx-col" style="float: right !important">
                    <div class="vx-row">
                      <div class="vx-col">
                        <vs-button
                          color="success"
                          style="padding: 8px; float: right"
                        >
                          <feather-icon
                            icon="ActivityIcon"
                            svgClasses="w-5 h-5"
                          />
                        </vs-button>
                      </div>
                    </div>
                    <div class="vx-row" style="margin-top: 3px">
                      <div class="vx-col">
                        <vs-button
                          color="warning"
                          style="padding: 8px; float: right"
                          @click="editSatir()"
                        >
                          <feather-icon icon="EditIcon" svgClasses="w-5 h-5" />
                        </vs-button>
                      </div>
                    </div>
                    <div class="vx-row" style="margin-top: 3px">
                      <div class="vx-col">
                        <vs-button
                          color="danger"
                          @click="silSatir()"
                          style="padding: 8px; float: right"
                        >
                          <feather-icon icon="TrashIcon" svgClasses="w-5 h-5" />
                        </vs-button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </vs-card>
          </template>

          <DxGroupPanel :visible="false" />
          <DxSearchPanel :visible="false" :highlight-case-sensitive="true" />
          <DxGrouping :auto-expand-all="false" />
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
    listele() {
      var yeniSatir = [];
      this.dataSource
        .store()
        .insert(yeniSatir)
        .then(() => this.dataSource.reload());
    },
    editSatir() {
      console.log("Edit");
    },
    silSatir() {
      console.log("Sil Satir");
    },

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
<style scoped></style>
