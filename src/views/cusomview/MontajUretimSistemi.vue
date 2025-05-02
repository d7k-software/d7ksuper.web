<template>
  <div>
    <div class="vx-row">
      <div class="vx-col w-full">
        <div class="vx-row">
          <div class="vx-col w-full lg:w-4/12">
            <div class="vx-row">
              <div class="vx-col w-full">
                <small for="">Barkod Okut</small>
                <vx-input-group
                  class="mb-base"
                  prependClasses="border border-solid border-grey border-r-0"
                >
                  <template slot="prepend">
                    <div class="prepend-text" @click="listele()">
                      <a class="flex items-center text-sm">
                        <feather-icon icon="SearchIcon" svgClasses="w-5 h-5" />
                      </a>
                    </div>
                  </template>
                  <vs-input
                    placeholder="Barkod"
                    v-model="barcodeCode"
                    icon-no-border
                    class="w-full"
                    @keyup.enter="listele()"
                  />
                </vx-input-group>
              </div>
            </div>
            <div class="vx-row">
              <div class="vx-col w-full">
                <vs-input class="w-full" label="OPERATOR" />
              </div>
            </div>
            <div class="vx-row mt-2">
              <div class="vx-col w-full">
                <vs-input class="w-full" label="VARDİYA" />
              </div>
            </div>
            <div class="vx-row mt-2">
              <div class="vx-col w-full">
                <vs-input class="w-full" label="TEZGAH" />
              </div>
            </div>
            <div class="vx-row mt-2">
              <div class="vx-col w-full lg:w-6/12">
                <vs-input class="w-full" label="KASA MİKTARI" disabled />
              </div>
              <div class="vx-col w-full lg:w-6/12 mt-2">
                <vs-button color="dark" class="w-full mt-6">
                  DEĞİŞTİR
                </vs-button>
              </div>
            </div>
            <div class="vx-row mt-2">
              <div class="vx-col w-full">
                <vs-input class="w-full" label="KOD" disabled />
              </div>
            </div>
            <div class="vx-row mt-2">
              <div class="vx-col w-full">
                <vs-input class="w-full" label="AD" disabled />
              </div>
            </div>
            <div class="vx-row mt-2">
              <div class="vx-col w-full">
                <vs-input class="w-full" label="DEPO MİKTARI" disabled />
              </div>
            </div>
            <div class="vx-row mt-2">
              <div class="vx-col w-full">
                <vs-input class="w-full" label="OKUTULAN" disabled />
              </div>
            </div>
          </div>
          <div class="vx-col w-full lg:w-8/12">
            <div class="vx-row">
              <div class="vx-col w-full lg:w-4/12 mt-2">
                <vs-button
                  color="danger"
                  class="w-full mt-4"
                  style="height: 60px"
                >
                  KASA ETİKETİ AL
                </vs-button>
              </div>
              <div class="vx-col w-full lg:w-4/12 mt-2">
                <vs-button
                  color="dark"
                  class="w-full mt-4"
                  style="height: 60px"
                >
                  EKRANI TEMİZLE
                </vs-button>
              </div>
              <div class="vx-col w-full lg:w-4/12 mt-2">
                <vs-button
                  color="dark"
                  class="w-full mt-4"
                  style="height: 60px"
                >
                  KESİM SİSTEMİ
                </vs-button>
              </div>
            </div>
            <div class="vx-row">
              <div class="vx-col w-full lg:w-4/12 mt-2">
                <vs-button
                  color="danger"
                  class="w-full mt-4"
                  style="height: 60px"
                >
                  ÇIKIŞ
                </vs-button>
              </div>
              <div class="vx-col w-full lg:w-4/12 mt-2">
                <vs-button
                  color="dark"
                  class="w-full mt-4"
                  style="height: 60px"
                >
                  SON 12 ÜRETİM
                </vs-button>
              </div>
              <div class="vx-col w-full lg:w-4/12 mt-2">
                <vs-button
                  color="dark"
                  class="w-full mt-4"
                  style="height: 60px"
                >
                  KESİLENLER LİSTESİ
                </vs-button>
              </div>
            </div>
            <div class="vx-row">
              <div class="vx-col w-full lg:w-4/12 mt-2"></div>
              <div class="vx-col w-full lg:w-4/12 mt-2">
                <vs-button
                  color="dark"
                  class="w-full mt-4"
                  style="height: 60px"
                >
                  YARI MAMUL URT BAŞLAT
                </vs-button>
              </div>
              <div class="vx-col w-full lg:w-4/12 mt-2">
                <vs-button
                  color="dark"
                  class="w-full mt-4"
                  style="height: 60px"
                >
                  YARI MAMUL TRANSFER
                </vs-button>
              </div>
            </div>
          </div>
        </div>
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
import moment from "moment";
import notify from "devextreme/ui/notify";
import { BTabs, BTab } from "bootstrap-vue";
import DxButton from "devextreme-vue/button";
import { DxItem } from "devextreme-vue/form";
import DataSource from "devextreme/data/data_source";
import ArrayStore from "devextreme/data/array_store";

export default {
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
    ArrayStore,
    DataSource,
    DxItem,
    DxButton,
    notify,
    moment,
  },
  data() {
    return {
      user: null,
      barcodeCode: "",
    };
  },
  created() {
    this.user = JSON.parse(localStorage.getItem("UserData"));
  },
  methods: {
    async listele() {
      console.log(this.barcodeCode);
    },
  },
};
</script>

<style></style>
