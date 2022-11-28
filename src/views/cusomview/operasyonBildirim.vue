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
        <b-card
          title="Card Title"
          img-src="https://picsum.photos/600/300/?image=25"
          img-alt="Image"
          img-top
          tag="article"
          style="max-width: 20rem"
          class="mb-2"
        >
          <b-card-text>
            Some quick example text to build on the card title and make up the
            bulk of the card's content.
          </b-card-text>

          <b-button href="#" variant="primary">Go somewhere</b-button>
        </b-card>
        <!-- <table v-for="satir in satirlar">
          <th>
            <vs-card>
          <div class="vx-row" style="float: right">
            <div
              class="vx-row lg:w-4/12"
              style="float: right; margin-right: 1px"
            >
              <div class="vx-col">
                <vs-button color="success" style="padding: 8px; float: right">
                  <feather-icon icon="ActivityIcon" svgClasses="w-5 h-5" />
                </vs-button>
              </div>
            </div>
            <div
              class="vx-row lg:w-4/12"
              style="float: right; margin-right: 1px"
            >
              <div class="vx-col">
                <vs-button color="warning" style="padding: 8px; float: right">
                  <feather-icon icon="EditIcon" svgClasses="w-5 h-5" />
                </vs-button>
              </div>
            </div>
            <div
              class="vx-row lg:w-4/12"
              style="float: right; margin-right: 1px"
            >
              <div class="vx-col">
                <vs-button
                  color="danger"
                  @click="iptal(satir)"
                  style="padding: 8px; float: right"
                >
                  <feather-icon icon="TrashIcon" svgClasses="w-5 h-5" />
                </vs-button>
              </div>
            </div>
          </div>
          <div class="vx-row" style="margin-top: 10px">
            <div class="vx-col w-full">
              <div class="vx-row" style="margin-top: 10px">
                <div class="vx-col lg:w-4/12" style="min-width: 150px">
                  <div class="vx-row">
                    <div class="vx-col">
                      <h4>Operasyon</h4>
                    </div>
                  </div>
                  <div class="vx-row" style="float: right; margin-top: 5px">
                    <div class="vx-col">
                      <h6>{{ satir.OPERASYON }}</h6>
                    </div>
                  </div>
                </div>
                <div class="vx-col lg:w-1/12"></div>
                <div class="vx-col lg:w-4/12" style="min-width: 150px">
                  <div class="vx-row">
                    <div class="vx-col">
                      <h4>Stok Kodu</h4>
                    </div>
                  </div>
                  <div class="vx-row" style="float: right; margin-top: 5px">
                    <div class="vx-col">
                      <h6>{{ satir.STOK_KOD }}</h6>
                    </div>
                  </div>
                </div>
                <div class="vx-col lg:w-1/12"></div>
                <div class="vx-col lg:w-4/12" style="min-width: 150px">
                  <div class="vx-row">
                    <div class="vx-col">
                      <h4>Stok Adı</h4>
                    </div>
                  </div>
                  <div class="vx-row" style="margin-top: 5px">
                    <div class="vx-col">
                      <h6>{{ satir.STOK_AD }}</h6>
                    </div>
                  </div>
                </div>
              </div>
              <vs-divider />
              <div class="vx-row" style="margin-top: 10px">
                <div class="vx-col lg:w-4/12" style="min-width: 150px">
                  <div class="vx-row">
                    <div class="vx-col">
                      <h4>İş Emri Miktarı</h4>
                    </div>
                  </div>
                  <div class="vx-row" style="float: right; margin-top: 5px">
                    <div class="vx-col">
                      <h6>{{ satir.IS_EMRI_MIKTAR }}</h6>
                    </div>
                  </div>
                </div>
                <div class="vx-col lg:w-1/12"></div>
                <div class="vx-col lg:w-4/12" style="min-width: 150px">
                  <div class="vx-row">
                    <div class="vx-col">
                      <h4>Üretim Miktarı</h4>
                    </div>
                  </div>
                  <div class="vx-row" style="float: right; margin-top: 5px">
                    <div class="vx-col">
                      <h6>{{ satir.URETIM_MIKTAR }}</h6>
                    </div>
                  </div>
                </div>
                <div class="vx-col lg:w-1/12"></div>
                <div class="vx-col lg:w-4/12" style="min-width: 150px">
                  <div class="vx-row">
                    <div class="vx-col">
                      <h4>Bakiye</h4>
                    </div>
                  </div>
                  <div class="vx-row" style="float: right; margin-top: 5px">
                    <div class="vx-col">
                      <h6>{{ satir.BAKIYE }}</h6>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </vs-card>
          </th>
        </table> -->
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
import { BRow, BCol, BContainer, BCard } from "bootstrap-vue";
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
    BRow,
    BCol,
    BContainer,
    BCard,
  },
  data() {
    return {
      barcodeCode: "",
      popupCamera: false,
      satirlar: [],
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
