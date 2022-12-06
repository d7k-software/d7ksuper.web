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
      <div class="vx-col w-full lg:w-3/12">
        <label>Vardiya Seç</label>
        <vs-select
          autocomplate
          class="selectExample"
          label=""
          v-model="seciliVardiya"
          width="100%"
        >
          <vs-select-item
            :key="index"
            :value="item.VARDIYAKOD"
            :text="item.VARDIYAKOD"
            v-for="(item, index) in vardiyalar"
          />
        </vs-select>
      </div>
      <!-- <div
        class="vx-col w-full lg:w-1/12"
        style="float: right !important; margin-top: 20px"
      >
        <vs-button
          color="success"
          style="height: %100px; float: right !important"
          @click="vardiyaSec"
        >
          Vardiya Sec</vs-button
        >
      </div> -->
      <div class="vx-col w-full lg:w-4/12"></div>
      <div
        class="vx-col w-full lg:w-1/12"
        style="float: right !important; margin-top: 20px"
      >
        <vs-button
          color="success"
          style="height: %100px; float: right !important"
          @click="listele"
        >
          Listele</vs-button
        >
      </div>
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
          height="650px"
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
            data-field="ID"
            caption="ID"
            :visible="false"
            sort-order="desc"
          />
          <DxColumn
            caption="İşlem"
            :fixed="true"
            fixedPosition="right"
            cell-template="settingTemplate"
            sort-order="desc"
          />

          <DxColumnFixing :enabled="true" />

          <template
            #settingTemplate="{ data }"
            style="margin-bottom: 0px !important"
          >
            <vs-card
              :style="`border: 8px solid ${getRenkGorun(
                data.data.STATU
              )}; background-color:${getRenkBG(data.data.VARDIYA_STATU)}`"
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
                  <div class="vx-row">
                    <div class="vx-col">
                      <h6>Operator: {{ data.data.OPERATOR }}</h6>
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
                        v-model="data.data.MIKTAR"
                      />
                    </div>
                    <div
                      class="vx-col lg:w-4/12"
                      style="min-width: 250px"
                      v-if="data.data.VARDIYA_STATU == 'BITTI '"
                    >
                      <h3>DURUM: Vardiya Başlatılmayı Bekliyor.</h3>
                    </div>

                    <div
                      class="vx-col lg:w-4/12"
                      style="min-width: 250px"
                      v-if="data.data.VARDIYA_STATU == ''"
                    >
                      <h3>DURUM: {{ getAktifDurum(data.data["STATU"]) }}</h3>
                      <h5 v-if="data.data.STATU === 'D'">
                        SEBEP: {{ data.data.DURSEBEPAD }}
                      </h5>
                    </div>
                  </div>
                </div>
              </div>
              <vs-divider />
              <div
                class="vx-row"
                v-if="
                  data.data.VARDIYA_STATU == null || data.data.STATU == null
                "
              >
                <div class="vx-col lg:w-3/12">
                  <vs-button color="#138535"> Üretim Başlat </vs-button>
                </div>
              </div>
              <div
                class="vx-row"
                v-if="
                  data.data.VARDIYA_STATU != null && data.data.STATU != null
                "
              >
                <div class="vx-col lg:w-3/12">
                  <vs-button
                    color="success"
                    v-if="data.data.STATU != null"
                    :disabled="
                      data.data.STATU != 'U' ||
                      data.data.VARDIYA_STATU == 'BITTI '
                    "
                  >
                    Üretim Bildir
                  </vs-button>
                </div>

                <div class="vx-col lg:w-3/12">
                  <vs-button
                    v-if="data.data.STATU != 'A'"
                    :disabled="
                      data.data.STATU === 'D' ||
                      data.data.VARDIYA_STATU == 'BITTI '
                    "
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
                  <vs-button
                    v-if="data.data.STATU === 'A'"
                    :disabled="data.data.VARDIYA_STATU == 'BITTI '"
                    color="warning"
                    @click="
                      () => {
                        popupAyarBitir = true;
                        selectedRowAyar = data.data;
                      }
                    "
                  >
                    Ayar Bitir
                  </vs-button>
                </div>

                <div class="vx-col lg:w-3/12">
                  <vs-button
                    color="danger"
                    :disabled="data.data.VARDIYA_STATU == 'BITTI '"
                    @click="
                      () => {
                        popupDurusSec = true;
                        selectedRowAyar = data.data;
                      }
                    "
                    v-if="data.data.STATU != 'D'"
                  >
                    Duruş Başlat
                  </vs-button>
                  <vs-button
                    color="danger"
                    :disabled="data.data.VARDIYA_STATU == 'BITTI '"
                    @click="
                      () => {
                        popupDurusBitir = true;
                        selectedRowAyar = data.data;
                      }
                    "
                    v-if="data.data.STATU === 'D'"
                  >
                    Duruş Bitir
                  </vs-button>
                </div>

                <div class="vx-col lg:w-3/12">
                  <vs-button
                    color="#54C1F0"
                    @click="
                      () => {
                        popupVardiyaBasla = true;
                        selectedRowAyar = data.data;
                      }
                    "
                    v-if="
                      data.data.VARDIYA_STATU == 'BITTI ' ||
                      data.data.VARDIYA_STATU == null
                    "
                  >
                    Vardiya Başlat
                  </vs-button>
                  <vs-button
                    color="#007AAE"
                    @click="
                      () => {
                        popupVardiyaBitir = true;
                        selectedRowAyar = data.data;
                      }
                    "
                    v-if="data.data.VARDIYA_STATU == ''"
                  >
                    Vardiya Bitir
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
            @click="ayarEdit()"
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
    <vs-popup
      class="holamundo"
      title="Uyarı"
      height="auto"
      :active.sync="popupAyarBitir"
      ><div class="text" style="margin: 5% !important">
        <p style="text-align: center !important">
          <b> Ayar Durumunu Bitirmek İstediğinize Emin Misiniz?</b>
        </p>
      </div>

      <div class="vx-row" style="margin: 5% !important">
        <div class="vx-col sm:w-1/2 w-full">
          <vs-button
            color="success"
            type="border"
            class="w-full"
            @click="ayarEdit()"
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
    <vs-popup
      class="holamundo"
      title="Uyarı"
      height="auto"
      :active.sync="popupDurusBitir"
      ><div class="text" style="margin: 5% !important">
        <p style="text-align: center !important">
          <b> Duruşu Bitirmek İstediğinize Emin Misiniz?</b>
        </p>
      </div>

      <div class="vx-row" style="margin: 5% !important">
        <div class="vx-col sm:w-1/2 w-full">
          <vs-button
            color="success"
            type="border"
            class="w-full"
            @click="durusEdit()"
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
    <vs-popup
      class="holamundo"
      title="Duruş Seç"
      height="auto"
      :active.sync="popupDurusSec"
      ><div class="text" style="margin: 5% !important">
        <p style="text-align: center !important">
          <b> Duruş Seçiniz</b>
        </p>
      </div>

      <div class="vx-row" style="margin: 5% !important">
        <table v-for="durus in duruslar">
          <tr>
            <th class="header">
              <vs-button
                style="width: 140px; padding: 5px"
                @click="durusEdit(durus)"
                >{{ durus.DURSEBEPAD }}
              </vs-button>
            </th>
          </tr>
        </table>
      </div>
    </vs-popup>
    <vs-popup
      class="holamundo"
      title="Uyarı"
      height="auto"
      :active.sync="popupVardiyaBitir"
      ><div class="text" style="margin: 5% !important">
        <p style="text-align: center !important">
          <b> Vardiya Bitirmek İstediğinize Emin Misiniz?</b>
        </p>
      </div>

      <div class="vx-row" style="margin: 5% !important">
        <div class="vx-col sm:w-1/2 w-full">
          <vs-button
            color="success"
            type="border"
            class="w-full"
            @click="vardiyaBitirEdit()"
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
    <vs-popup
      class="holamundo"
      title="Uyarı"
      height="auto"
      :active.sync="popupVardiyaBasla"
      ><div class="text" style="margin: 5% !important">
        <p style="text-align: center !important">
          <b> Vardiya Başlatmak İstediğinize Emin Misiniz?</b>
        </p>
      </div>

      <div class="vx-row" style="margin: 5% !important">
        <div class="vx-col sm:w-1/2 w-full">
          <vs-button
            color="success"
            type="border"
            class="w-full"
            @click="vardiyaBaslaEdit()"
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
      barcodeCode: "",
      popupCamera: false,
      selectedRowAyar: [],
      popupAyar: false,
      popupAyarBitir: false,
      popupDurusBitir: false,
      popupDurusSec: false,
      popupVardiyaBitir: false,
      popupVardiyaBasla: false,
      pageSizes: [50, 100, 200, 500],
      duruslar: [],
      seciliVardiya: "",
      vardiyalar: [],
    };
  },

  mounted() {
    this.durumlariGetir();
    this.vardiyalariGetir();
  },

  methods: {
    async vardiyaBaslaEdit() {
      console.log(this.selectedRowAyar);
      if (this.seciliVardiya == "" || this.seciliVardiya == null) {
        this.$vs.notify({
          title: "Hata",
          text: "Önce Vardiya Seçiniz",
          color: "danger",
          position: "top-center",
        });
        this.popupVardiyaBasla = false;
        return;
      }
      var request = {
        queryKey: "LogoOperasyonBildirimVardiyaBasla",
        args: [
          {
            key: "@EVRAKNO",
            value: this.selectedRowAyar.EVRAKNO,
          },
          {
            key: "@JOBNO",
            value: this.selectedRowAyar.JOBNO,
          },
          {
            key: "@URETIM_MIKTARI",
            value: this.selectedRowAyar.URETIM_MIKTARI.toString(),
          },
          {
            key: "@VARDIYA_STATU",
            value: "",
          },
          {
            key: "@BASLANGICTARIH",
            value: moment(new Date()).format("DD/MM/YYYY - HH:mm:ss"),
          },
          {
            key: "@BITISTARIH",
            value: "",
          },
          {
            key: "@STATU",
            value: this.selectedRowAyar.STATU,
          },
          {
            key: "@VARDIYA",
            value: this.seciliVardiya,
          },
          {
            key: "@OPERATOR",
            value: this.selectedRowAyar.OPERATOR,
          },
          {
            key: "@DURSEBEPAD",
            value: "",
          },
          {
            key: "@DURSEBEPKOD",
            value: "",
          },
          {
            key: "@ID",
            value: this.selectedRowAyar.ID.toString(),
          },
        ],
      };

      this.$http
        .post("v1/Dynamic/GetAllWithParams", request)
        .then((response) => {
          this.$vs.loading.close();
          this.popupVardiyaBasla = false;
          if (response.status == 200) {
            this.$vs.notify({
              title: "Başarılı",
              text: "İşlem Başarılı.",
              color: "success",
              position: "top-center",
            });
            this.dataSource.store()._array.forEach((a) => {
              if (a.ID == this.selectedRowAyar.ID) {
                this.dataSource.store().remove(a);
              }
              this.dataSource.reload();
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
            yeniSatir.STATU = this.selectedRowAyar.STATU;
            yeniSatir.VARDIYA = this.selectedRowAyar.VARDIYA;
            yeniSatir.VARDIYA_STATU = "";
            yeniSatir.OPERATOR = this.selectedRowAyar.OPERATOR;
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
          this.popupVardiyaBasla = false;
        });
    },
    async vardiyaBitirEdit() {
      var request = {
        queryKey: "LogoOperasyonBildirimVardiyaBitti",
        args: [
          {
            key: "@ID",
            value: this.selectedRowAyar.ID.toString(),
          },
          {
            key: "@VARDIYA_STATU",
            value: "BITTI",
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
          this.popupVardiyaBitir = false;
          if (response.status == 200) {
            this.dataSource.store()._array.forEach((a) => {
              if (a.ID == this.selectedRowAyar.ID) {
                a.VARDIYA_STATU = "BITTI ";
                a.BITISTARIH = moment(new Date()).format(
                  "DD/MM/YYYY - HH:mm:ss"
                );
                this.dataSource.reload();
              }
            });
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
    async vardiyaSec() {
      if (this.seciliVardiya == "" || this.seciliVardiya == null) {
        this.$vs.notify({
          title: "Hata",
          text: "Önce Vardiya Seçiniz",
          color: "danger",
          position: "top-center",
        });
        return;
      }
    },
    async durusEdit(durus) {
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
          }
          if (this.selectedRowAyar.STATU != "D") {
            this.durusOlustur(durus);
          } else {
            this.durusBitir();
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
    async durusOlustur(durus) {
      var request = {
        queryKey: "LogoOperasyonBildirimEkle",
        args: [
          {
            key: "@EVRAKNO",
            value: this.selectedRowAyar.EVRAKNO,
          },
          {
            key: "@JOBNO",
            value: this.selectedRowAyar.JOBNO,
          },
          {
            key: "@URETIM_MIKTARI",
            value: this.selectedRowAyar.URETIM_MIKTARI.toString(),
          },
          {
            key: "@VARDIYA_STATU",
            value: "",
          },
          {
            key: "@BASLANGICTARIH",
            value: moment(new Date()).format("DD/MM/YYYY - HH:mm:ss"),
          },
          {
            key: "@BITISTARIH",
            value: "",
          },
          {
            key: "@STATU",
            value: "D",
          },
          {
            key: "@VARDIYA",
            value: this.selectedRowAyar.VARDIYA,
          },
          {
            key: "@OPERATOR",
            value: this.selectedRowAyar.OPERATOR,
          },
          {
            key: "@DURSEBEPKOD",
            value: durus.DURSEBEPKOD,
          },
          {
            key: "@DURSEBEPAD",
            value: durus.DURSEBEPAD,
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
            yeniSatir.STATU = "D";
            yeniSatir.VARDIYA = this.selectedRowAyar.VARDIYA;
            yeniSatir.VARDIYA_STATU = "";
            yeniSatir.OPERATOR = this.selectedRowAyar.OPERATOR;
            yeniSatir.KOD = this.selectedRowAyar.KOD;
            yeniSatir.AD = this.selectedRowAyar.AD;
            yeniSatir.DURSEBEPKOD = durus.DURSEBEPKOD;
            yeniSatir.DURSEBEPAD = durus.DURSEBEPAD;
            this.dataSource.store().insert(yeniSatir);
            this.popupDurusSec = false;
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
    async durusBitir() {
      this.popupDurusBitir = false;

      var request = {
        queryKey: "LogoOperasyonBildirimEkle",
        args: [
          {
            key: "@EVRAKNO",
            value: this.selectedRowAyar.EVRAKNO,
          },
          {
            key: "@JOBNO",
            value: this.selectedRowAyar.JOBNO,
          },
          {
            key: "@URETIM_MIKTARI",
            value: this.selectedRowAyar.URETIM_MIKTARI.toString(),
          },
          {
            key: "@VARDIYA_STATU",
            value: "",
          },
          {
            key: "@BASLANGICTARIH",
            value: moment(new Date()).format("DD/MM/YYYY - HH:mm:ss"),
          },
          {
            key: "@BITISTARIH",
            value: "",
          },
          {
            key: "@STATU",
            value: "U",
          },
          {
            key: "@VARDIYA",
            value: this.selectedRowAyar.VARDIYA,
          },
          {
            key: "@OPERATOR",
            value: this.selectedRowAyar.OPERATOR,
          },
          {
            key: "@DURSEBEPKOD",
            value: "",
          },
          {
            key: "@DURSEBEPAD",
            value: "",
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
            yeniSatir.STATU = "U";
            yeniSatir.VARDIYA = this.selectedRowAyar.VARDIYA;
            yeniSatir.VARDIYA_STATU = "";
            yeniSatir.OPERATOR = this.selectedRowAyar.OPERATOR;
            yeniSatir.KOD = this.selectedRowAyar.KOD;
            yeniSatir.AD = this.selectedRowAyar.AD;
            this.dataSource.store().insert(yeniSatir);
            this.popupAyar = false;
            this.dataSource.reload();
          }
        });
    },
    async listele() {
      this.dataSource = new DataSource({
        store: new ArrayStore({
          data: null,
        }),
      });

      var request = {
        queryKey: "LogoOperasyonBildirimListele",
        args: [
          {
            key: "@OPERATOR",
            value: this.barcodeCode,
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
            var satirlar = JSON.parse(response.data.data.dataJson);
            this.barcodeCode = "";
            satirlar.forEach((or) => {
              this.dataSource
                .store()
                .insert(or)
                .then(() => this.dataSource.reload());
            });
          }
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
    async ayarEdit() {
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
          }
          if (this.selectedRowAyar.STATU != "A") {
            this.ayarOlustur();
          } else {
            this.ayarBitir();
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
    async ayarOlustur() {
      this.$vs.loading();
      var request = {
        queryKey: "LogoOperasyonBildirimEkle",
        args: [
          {
            key: "@EVRAKNO",
            value: this.selectedRowAyar.EVRAKNO,
          },
          {
            key: "@JOBNO",
            value: this.selectedRowAyar.JOBNO,
          },
          {
            key: "@VARDIYA_STATU",
            value: "",
          },
          {
            key: "@URETIM_MIKTARI",
            value: this.selectedRowAyar.URETIM_MIKTARI.toString(),
          },
          {
            key: "@BASLANGICTARIH",
            value: moment(new Date()).format("DD/MM/YYYY - HH:mm:ss"),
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
            key: "@OPERATOR",
            value: this.selectedRowAyar.OPERATOR,
          },
          {
            key: "@DURSEBEPAD",
            value: "",
          },
          {
            key: "@DURSEBEPKOD",
            value: "",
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
            yeniSatir.VARDIYA_STATU = "";
            yeniSatir.OPERATOR = this.selectedRowAyar.OPERATOR;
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
    async ayarBitir() {
      this.popupAyarBitir = false;
      this.$vs.loading();
      var request = {
        queryKey: "LogoOperasyonBildirimEkle",
        args: [
          {
            key: "@EVRAKNO",
            value: this.selectedRowAyar.EVRAKNO,
          },
          {
            key: "@JOBNO",
            value: this.selectedRowAyar.JOBNO,
          },
          {
            key: "@VARDIYA_STATU",
            value: "",
          },
          {
            key: "@URETIM_MIKTARI",
            value: this.selectedRowAyar.URETIM_MIKTARI.toString(),
          },
          {
            key: "@BASLANGICTARIH",
            value: moment(new Date()).format("DD/MM/YYYY - HH:mm:ss"),
          },
          {
            key: "@BITISTARIH",
            value: "",
          },
          {
            key: "@STATU",
            value: "U",
          },
          {
            key: "@VARDIYA",
            value: this.selectedRowAyar.VARDIYA,
          },
          {
            key: "@OPERATOR",
            value: this.selectedRowAyar.OPERATOR,
          },
          {
            key: "@DURSEBEPAD",
            value: "",
          },
          {
            key: "@DURSEBEPKOD",
            value: "",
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
            yeniSatir.STATU = "U";
            yeniSatir.VARDIYA = this.selectedRowAyar.VARDIYA;
            yeniSatir.VARDIYA_STATU = "";
            yeniSatir.OPERATOR = this.selectedRowAyar.OPERATOR;
            yeniSatir.KOD = this.selectedRowAyar.KOD;
            yeniSatir.AD = this.selectedRowAyar.AD;
            this.dataSource.store().insert(yeniSatir);
            this.popupAyar = false;
            this.dataSource.reload();
          }
        });
    },

    closePopup() {
      this.popupAyar = false;
      this.popupAyarBitir = false;
      this.popupDurusBitir = false;
      this.popupVardiyaBitir = false;
      this.popupVardiyaBasla = false;
    },

    async durumlariGetir() {
      this.kriterler1 = {
        queryKey: "LogoOperasyonBildirimDuruslar",
      };
      var response = await this.$http.post(
        "v1/Dynamic/GetQueryReplaceData",
        this.kriterler1
      );
      this.duruslar = JSON.parse(response.data.data.dataJson);
    },
    async vardiyalariGetir() {
      this.kriterler1 = {
        queryKey: "LogoOperasyonBildirimVardiyalar",
      };
      var response = await this.$http.post(
        "v1/Dynamic/GetQueryReplaceData",
        this.kriterler1
      );
      this.vardiyalar = JSON.parse(response.data.data.dataJson);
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
        case null:
          return "#dfdfdf";
        case "":
          return "#dfdfdf";
      }
    },
    getRenkBG(VARDIYA_STATU) {
      if (VARDIYA_STATU == "BITTI ") {
        return "#E0C2AE";
      } else if (VARDIYA_STATU == null) {
        return "#dfdfdf";
      } else if (VARDIYA_STATU == "") {
        return "#ffffff";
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
