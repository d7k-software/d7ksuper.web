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

          <template
            #settingTemplate="{ data }"
            style="margin-bottom: 0px !important"
          >
            <vs-card
              :style="`border: 7px solid ${getRenkGorun(data.data.STATU)}`"
            >
              <div class="vx-row">
                <div class="vx-col lg:w-11/12">
                  <div class="vx-row" style="margin-top: 5px">
                    <div class="vx-col lg:w-2/12" style="min-width: 250px">
                      <div class="vx-row">
                        <div class="vx-col">
                          <h4>Operasyon</h4>
                        </div>
                      </div>
                      <div class="vx-row" style="float: right; margin-top: 5px">
                        <div class="vx-col">
                          <h6>{{ data.data.EVRAKNO }}</h6>
                        </div>
                      </div>
                    </div>
                    <div class="vx-col lg:w-4/12" style="min-width: 250px">
                      <div class="vx-row">
                        <div class="vx-col">
                          <h4>Sipariş NO</h4>
                        </div>
                      </div>
                      <div class="vx-row" style="float: right; margin-top: 5px">
                        <div class="vx-col">
                          <h6>{{ data.data.SIPARISNO }}</h6>
                        </div>
                      </div>
                    </div>
                    <div class="vx-col lg:w-4/12" style="min-width: 250px">
                      <div class="vx-row">
                        <div class="vx-col">
                          <h4>{{ data.data.MUSTERIAD }}</h4>
                        </div>
                      </div>
                      <div class="vx-row" style="margin-top: 5px">
                        <div class="vx-col">
                          <h6>{{ data.data.MUSTERIKOD }}</h6>
                        </div>
                      </div>
                    </div>
                  </div>
                  <vs-divider />
                  <div class="vx-row" style="margin-top: 10px">
                    <div class="vx-col lg:w-2/12" style="min-width: 250px">
                      <div class="vx-row">
                        <div class="vx-col">
                          <h4>İş Emri No</h4>
                        </div>
                      </div>
                      <div class="vx-row" style="float: right; margin-top: 5px">
                        <div class="vx-col">
                          <h6>{{ data.data.JOBNO }}</h6>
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
                          <h6>{{ data.data.URETIM_MIKTARI }}</h6>
                        </div>
                      </div>
                    </div>

                    <div
                      class="vx-col lg:w-4/12"
                      style="min-width: 250px; background-color: #e6e6e6"
                    >
                      <div class="vx-row">
                        <div class="vx-col">
                          <h4>DURUM</h4>
                        </div>
                      </div>
                      <div class="vx-row" style="float: right; margin-top: 5px">
                        <div class="vx-col">
                          <h6>
                            {{
                              data.data.STATU == "D"
                                ? "DURUŞ"
                                : "A"
                                ? "AYAR"
                                : "U"
                                ? "ÜRETİM"
                                : ""
                            }}
                          </h6>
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
                          style="
                            padding: 5px;
                            float: right;
                            min-width: 100px !important;
                          "
                        >
                          Üretim Bildir
                        </vs-button>
                      </div>
                    </div>
                    <div class="vx-row" style="margin-top: 10px">
                      <div class="vx-col">
                        <vs-button
                          color="warning"
                          style="
                            padding: 5px;
                            float: right;
                            min-width: 100px !important;
                          "
                          @click="editSatir(data)"
                        >
                          Ayara Başla
                        </vs-button>
                      </div>
                    </div>
                    <div class="vx-row" style="margin-top: 10px">
                      <div class="vx-col">
                        <vs-button
                          color="danger"
                          @click="silSatir()"
                          style="
                            padding: 5px;
                            float: right;
                            min-width: 100px !important;
                          "
                        >
                          Duruş Başla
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
    notify,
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
        }),
      }),
    };
  },

  methods: {
    async listele() {
      this.dataSource = new DataSource({
        store: new ArrayStore({
          data: null,
        }),
      });
      this.kriterler1 = {
        queryKey: "LogoOperasyonBildirimListele",
      };
      var response = await this.$http.post(
        "v1/Dynamic/GetQueryReplaceData",
        this.kriterler1
      );

      var satirlar = JSON.parse(response.data.data.dataJson);
      satirlar.forEach((or) => {
        this.dataSource
          .store()
          .insert(or)
          .then(() => this.dataSource.reload());
      });
    },
    async olustur() {
      // var yeniSatir = [];
      // this.dataSource
      //   .store()
      //   .insert(yeniSatir)
      //   .then(() => this.dataSource.reload());
      // return;
      //   this.kriterler1 = {

      //   metin1: "141",
      //   metin2: "1",
      //   metin3: "SA-152",
      //   metin4: "OY-153643",
      //   metin5: "MARİFET DAN.",
      //   metin6: "1500",
      //   metin7: "29/11/2022 10:25:60",
      //   metin8: "29/11/2022 12:25:60",
      //   metin9: "U",
      //   metin10: "A",
      //   metin11: "AHMETMEHMET",
      //   queryKey: "LogoOperasyonBildirimEkle",
      // };
      // //
      var request = {
        queryKey: "LogoOperasyonBildirimEkle",
        args: [
          {
            key: "@EVRAKNO",
            value: "142",
          },
          {
            key: "@JOBNO",
            value: "2",
          },
          {
            key: "@SIPARISNO",
            value: "SA-1540",
          },
          {
            key: "@MUSTERIKOD",
            value: "OY-154523",
          },
          {
            key: "@MUSTERIAD",
            value: "MARIFET DANISMANLIK",
          },
          {
            key: "@URETIM_MIKTARI",
            value: "1200",
          },
          {
            key: "@BASLANGICTARIH",
            value: "29/11/2022 10:25:60",
          },
          {
            key: "@BITISTARIH",
            value: "29/11/2022 12:25:60",
          },
          {
            key: "@BITISTARIH",
            value: "29/11/2022 12:25:60",
          },
          {
            key: "@STATU",
            value: "D",
          },
          {
            key: "@VARDIYA",
            value: "A",
          },
          {
            key: "@OPERATORLER",
            value: "AHMET-MEHMET",
          },
        ],
      };

      //(@EVRAKNO,@JOBNO,'@SIPARISNO','@MUSTERIKOD','@MUSTERIAD',@URETIM_MIKTARI,'@BASLANGICTARIH','@BITISTARIH','@STATU','@VARDIYA','@OPERATORLER')
      var response = await this.$http.post(
        "v1/Dynamic/GetAllWithParams",
        request
      );
    },

    editSatir(data) {
      console.log(data.data);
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
    getRenkGorun(STATU) {
      switch (STATU) {
        case "D":
          return "#DB4747";
        case "V":
          return "#60C5F1";
        case "A":
          return "#FFF759";
        case "U":
          return "#29E761";
        case "":
          return "#FFFFFF";
      }
    },
  },
};
</script>
<style scoped>
.con-vs-card.dx-template-wrapper {
  margin-bottom: 0px;
}
</style>
