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
          :word-wrap-enabled="true"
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
              :style="`border: 8px solid ${getRenkGorun(data.data.STATU)}`"
              ><div
                class="vx-row"
                v-if="
                  data.data.MUSTERIAD != null && data.data.SIPARISNO != null
                "
              >
                <div class="vx-col">
                  <div class="vx-row">
                    <div class="vx-col">
                      <h6>Firma Bilgisi: {{ data.data.MUSTERIAD }}</h6>
                    </div>
                  </div>
                  <div class="vx-row">
                    <div class="vx-col">
                      <h6>Sipariş No: {{ data.data.SIPARISNO }}</h6>
                    </div>
                  </div>
                </div>
                <vs-divider />
              </div>

              <div class="vx-row">
                <div class="vx-col w-full">
                  <div class="vx-row" style="margin-top: 5px">
                    <div class="vx-col lg:w-4/12" style="min-width: 250px">
                      <label for="">Üretim Emri</label>
                      <vs-input
                        class="w-full"
                        type="number"
                        disabled
                        v-model="data.data.EVRAKNO"
                      />
                    </div>
                    <div class="vx-col lg:w-4/12">
                      <label for="">Sipariş No</label>
                      <vs-input
                        class="w-full"
                        disabled
                        v-model="data.data.SIPARISNO"
                      />
                    </div>
                    <div
                      class="vx-col lg:w-4/12"
                      style="min-width: 120px; max-width: 350px"
                    >
                      <h6>
                        {{ data.data.AD }}
                      </h6>
                      <h6>
                        {{ data.data.KOD }}
                      </h6>
                    </div>
                  </div>
                  <vs-divider />
                  <div class="vx-row" style="margin-top: 10px">
                    <div class="vx-col lg:w-4/12" style="min-width: 250px">
                      <label for="">İş Emri</label>
                      <vs-input
                        class="w-full"
                        type="number"
                        disabled
                        v-model="data.data.JOBNO"
                      />
                    </div>

                    <div class="vx-col lg:w-4/12" style="min-width: 250px">
                      <label for="">Üretim Miktarı</label>
                      <vs-input
                        class="w-full"
                        type="number"
                        disabled
                        v-model="data.data.URETIM_MIKTARI"
                      />
                    </div>

                    <div class="vx-col lg:w-4/12" style="min-width: 250px">
                      <h5>DURUM: {{ getAktifDurum(data.data["STATU"]) }}</h5>
                    </div>
                  </div>
                </div>
              </div>
              <vs-divider />
              <div class="vx-row">
                <div class="vx-col lg:w-4/12">
                  <vs-button color="success"> Üretim Bildir </vs-button>
                </div>

                <div class="vx-col lg:w-4/12">
                  <vs-button
                    color="warning"
                    @click="
                      () => {
                        popupAyar = true;
                        selectedRowAyar = data.data;
                      }
                    "
                  >
                    Ayara Başla
                  </vs-button>
                </div>

                <div class="vx-col lg:w-4/12">
                  <vs-button color="danger" @click="silSatir()">
                    Duruş Başla
                  </vs-button>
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
    <vs-popup
      class="holamundo"
      title="Uyarı"
      height="auto"
      :active.sync="popupAyar"
      ><div class="text" style="margin: 5% !important">
        <p style="text-align: center !important">
          <b> Ayar Durumuna Geçmek İstediğinize Emin Misiniz?</b>
        </p>
      </div>

      <div class="vx-row" style="margin: 5% !important">
        <div class="vx-col sm:w-1/2 w-full">
          <vs-button
            color="success"
            type="border"
            class="w-full"
            @click="editSatir()"
            >Evet</vs-button
          >
        </div>
        <div class="vx-col sm:w-1/2 w-full">
          <vs-button
            class="w-full"
            color="danger"
            type="border"
            @click="closePopup()"
            >Hayır</vs-button
          >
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
import moment from "moment";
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
    moment,
  },
  data() {
    return {
      barcodeCode: "",
      popupCamera: false,
      selectedRowAyar: [],
      popupAyar: false,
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
    async ayarOlustur() {
      this.$vs.loading();
      var request = {
        queryKey: "LogoOperasyonBildirimEkle",
        args: [
          {
            key: "@EVRAKNO",
            value: this.selectedRowAyar.EVRAKNO.toString(),
          },
          {
            key: "@JOBNO",
            value: this.selectedRowAyar.JOBNO.toString(),
          },
          {
            key: "@SIPARISNO",
            value: this.selectedRowAyar.SIPARISNO,
          },
          {
            key: "@MUSTERIKOD",
            value: this.selectedRowAyar.MUSTERIKOD,
          },
          {
            key: "@MUSTERIAD",
            value: this.selectedRowAyar.MUSTERIAD,
          },
          {
            key: "@URETIM_MIKTARI",
            value: this.selectedRowAyar.URETIM_MIKTARI.toString(),
          },
          {
            key: "@BASLANGICTARIH",
            value: this.selectedRowAyar.BASLANGICTARIH,
          },
          {
            key: "@BITISTARIH",
            value: "",
          },
          {
            key: "@STATU",
            value: "A",
          },
          {
            key: "@VARDIYA",
            value: this.selectedRowAyar.VARDIYA,
          },
          {
            key: "@OPERATORLER",
            value: this.selectedRowAyar.OPERATORLER,
          },
          {
            key: "@KOD",
            value: this.selectedRowAyar.KOD,
          },
          {
            key: "@AD",
            value: this.selectedRowAyar.AD,
          },
        ],
      };

      this.$http
        .post("v1/Dynamic/GetAllWithParams", request)
        .then((response) => {
          this.$vs.loading.close();
          if (response.status == 200) {
            this.$vs.notify({
              title: "Başarılı",
              text: "İşlem Başarılı.",
              color: "success",
              position: "top-center",
            });
            var cevap = JSON.parse(response.data.data.dataJson);
            var yeniSatir = [];
            yeniSatir.ID = cevap[0].ID;
            yeniSatir.EVRAKNO = this.selectedRowAyar.EVRAKNO;
            yeniSatir.JOBNO = this.selectedRowAyar.JOBNO;
            yeniSatir.SIPARISNO = this.selectedRowAyar.SIPARISNO;
            yeniSatir.MUSTERIKOD = this.selectedRowAyar.MUSTERIKOD;
            yeniSatir.MUSTERIAD = this.selectedRowAyar.MUSTERIAD;
            yeniSatir.URETIM_MIKTARI = this.selectedRowAyar.URETIM_MIKTARI;
            yeniSatir.BASLANGICTARIH = this.selectedRowAyar.BASLANGICTARIH;
            yeniSatir.STATU = "A";
            yeniSatir.VARDIYA = this.selectedRowAyar.VARDIYA;
            yeniSatir.OPERATORLER = this.selectedRowAyar.OPERATORLER;
            yeniSatir.KOD = this.selectedRowAyar.KOD;
            yeniSatir.AD = this.selectedRowAyar.AD;
            this.dataSource.store().insert(yeniSatir);
            this.popupAyar = false;
            this.dataSource.reload();
          }
        })
        .catch((error) => {
          this.$vs.notify({
            title: "Hata",
            text: error.response.data,
            color: "danger",
            position: "top-center",
          });
          this.$vs.loading.close();
        });
    },

    closePopup() {
      this.popupAyar = false;
    },
    async editSatir() {
      this.$vs.loading();
      var request = {
        queryKey: "LogoOperasyonBildirimDuzenle_Bitir",
        args: [
          {
            key: "@ID",
            value: this.selectedRowAyar.ID.toString(),
          },
          {
            key: "@BITISTARIH",
            value: moment(new Date()).format("DD/MM/YYYY - HH:mm:ss"),
          },
        ],
      };

      this.$http
        .post("v1/Dynamic/GetAllWithParams", request)
        .then((response) => {
          this.$vs.loading.close();
          if (response.status == 200) {
            this.dataSource.store()._array.forEach((a) => {
              if (a.ID == this.selectedRowAyar.ID) {
                this.dataSource.store().remove(a);
              }
              this.dataSource.reload();
            });
            this.ayarOlustur();
          }
        })
        .catch((error) => {
          this.$vs.notify({
            title: "Hata",
            text: error.response.data,
            color: "danger",
            position: "top-center",
          });
          this.$vs.loading.close();
        });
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
    getAktifDurum(STATU) {
      switch (STATU) {
        case "U":
          return "Üretim";
        case "A":
          return "Ayar";
        case "D":
          return "Duruş";
      }
    },
    getRenkGorun(STATU) {
      switch (STATU) {
        case "D":
          return "#DB4747";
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
#myDIV {
  height: 300px;
  background-color: #ffffff;
}
#bluediv {
  width: 150px;
  background-color: lightblue;
  word-wrap: break-word !important;
}
</style>
