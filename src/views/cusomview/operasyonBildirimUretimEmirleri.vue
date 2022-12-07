<template>
  <div class="hello">
    <vs-tabs alignment="fixed" ref="AktifSihirbaz" :value="tabIndex">
      <vs-tab label="Operasyon Üretim Emirleri" icon="search">
        <div class="vx-row" style="margin-top: 10px">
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
              :show-row-lines="true"
              :show-column-headers="true"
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
              <DxColumn data-field="ISEMRI_NO" caption="ISEMRI_NO" />
              <DxColumn data-field="UE_NO" caption="UE_NO" />
              <DxColumn data-field="IS_ISTASYONU" caption="IS_ISTASYONU" />
              <DxColumn data-field="CALISAN_AD" caption="CALISAN_AD" />
              <DxColumn data-field="CALISAN_KOD" caption="CALISAN_KOD" />
              <DxColumn data-field="UE_PLN_MIKTAR" caption="UE_PLN_MIKTAR" />

              <DxColumn
                caption="İşlem"
                :fixed="true"
                fixedPosition="right"
                cell-template="settingTemplate"
              />
              <template
                #settingTemplate="{ data }"
                style="margin-bottom: 0px !important"
              >
                <div>
                  <vs-button color="#007AAE" @click="detayGit(data)">
                    Detay
                  </vs-button>
                </div>
              </template>
              <DxColumnFixing :enabled="true" />

              <DxGroupPanel :visible="false" />
              <DxSearchPanel
                :visible="false"
                :highlight-case-sensitive="true"
              />
              <DxGrouping :auto-expand-all="false" />
              <DxPager
                :allowed-page-sizes="pageSizes"
                :show-page-size-selector="true"
              />
              <DxPaging :page-size="100" />
            </DxDataGrid>
          </div>
        </div>
      </vs-tab>
      <vs-tab label="Operasyon Detay" icon="settings" activeChild>
        <div class="vx-row" style="margin-top: 10px; border: 15px solid red">
          <div class="vx-col w-full">
            <div class="vx-row">
              <div class="vx-col w-full lg:w-7/12">
                <div class="vx-row" style="margin-top: 10px">
                  <div
                    class="vx-col w-full"
                    style="text-align: center !important"
                  >
                    <h2>Üretim Başladı</h2>
                  </div>
                </div>
                <div class="vx-row" style="margin-top: 10px">
                  <div class="vx-col sm:w-2/12" style="margin-top: 7px">
                    <span>Bant/Tezgah</span>
                  </div>
                  <div class="vx-col sm:w-4/12">
                    <vs-input
                      class="w-full"
                      placeholder="Bant / Tezgah"
                      v-model="detayGor.istasyonKod"
                    />
                  </div>
                  <div class="vx-col sm:w-1/12">
                    <vs-button icon-pack="feather" icon="icon-edit"></vs-button>
                  </div>
                  <div class="vx-col sm:w-5/12">
                    <vs-input
                      class="w-full"
                      placeholder="İçerik"
                      v-model="detayGor.istasyonAd"
                    />
                  </div>
                </div>
                <div class="vx-row" style="margin-top: 10px">
                  <div class="vx-col w-full sm:w-2/12" style="margin-top: 7px">
                    <span>Operasyon</span>
                  </div>
                  <div class="vx-col sm:w-4/12">
                    <vs-input class="w-full" placeholder="Operasyon" />
                  </div>
                  <div class="vx-col sm:w-1/12">
                    <vs-button icon-pack="feather" icon="icon-edit"></vs-button>
                  </div>
                  <div class="vx-col sm:w-5/12">
                    <vs-input class="w-full" placeholder="İçerik" />
                  </div>
                </div>
                <div class="vx-row" style="margin-top: 10px">
                  <div class="vx-col sm:w-2/12" style="margin-top: 7px">
                    <span>Operatör</span>
                  </div>
                  <div class="vx-col sm:w-4/12">
                    <vs-input
                      class="w-full"
                      placeholder="Operatör"
                      v-model="detayGor.operator"
                    />
                  </div>
                  <div class="vx-col sm:w-1/12">
                    <vs-button icon-pack="feather" icon="icon-edit"></vs-button>
                  </div>
                  <div class="vx-col sm:w-4/12">
                    <vs-input class="w-full" placeholder="İçerik" />
                  </div>
                  <div class="vx-col sm:w-1/12">
                    <vs-button
                      icon-pack="feather"
                      icon="icon-edit"
                      style="padding: 3px !important"
                    ></vs-button>
                  </div>
                </div>
                <div class="vx-row" style="margin-top: 10px">
                  <div class="vx-col sm:w-2/12" style="margin-top: 25px">
                    <span>MPS</span>
                  </div>
                  <div class="vx-col sm:w-4/12" style="margin-top: 19px">
                    <vs-input class="w-full" placeholder="MPS" />
                  </div>
                  <div class="vx-col sm:w-1/12" style="margin-top: 19px">
                    <vs-button icon-pack="feather" icon="icon-edit"></vs-button>
                  </div>

                  <div class="vx-col sm:w-5/12">
                    <span>Vardiya</span>
                    <vs-select
                      autocomplete
                      class="w-full"
                      label=""
                      v-model="seciliVardiya"
                    >
                      <vs-select-item
                        :key="index"
                        :value="item.VARDIYAKOD"
                        :text="item.VARDIYAKOD"
                        v-for="(item, index) in vardiyalar"
                      />
                    </vs-select>
                  </div>
                </div>
                <div class="vx-row" style="margin-top: 12px">
                  <div class="vx-col sm:w-2/12" style="margin-top: 7px">
                    <span>KOD</span>
                  </div>
                  <div class="vx-col sm:w-4/12">
                    <vs-input
                      class="w-full"
                      placeholder="KOD"
                      v-model="detayGor.urunKod"
                    />
                  </div>
                  <div class="vx-col sm:w-1/12" style="margin-top: 7px">
                    <span>TÜRÜ</span>
                  </div>
                  <div class="vx-col sm:w-5/12">
                    <vs-input
                      class="w-full"
                      placeholder="TÜRÜ"
                      v-model="detayGor.urunTur"
                    />
                  </div>
                </div>
                <div class="vx-row" style="margin-top: 10px">
                  <div class="vx-col sm:w-2/12" style="margin-top: 7px">
                    <span>AD</span>
                  </div>
                  <div class="vx-col sm:w-10/12">
                    <vs-input
                      class="w-full"
                      placeholder="AD"
                      v-model="detayGor.urunAd"
                    />
                  </div>
                </div>
                <div
                  class="vx-row"
                  style="margin-top: 10px; margin-bottom: 10px"
                >
                  <div class="vx-col sm:w-2/12">
                    <span>İş Emri Miktarı</span>
                    <vs-input
                      class="w-full"
                      placeholder="İş Emri Miktarı"
                      disabled
                      type="number"
                      v-model="detayGor.pUretimMiktar"
                    />
                  </div>
                  <div class="vx-col w-full sm:w-2/12">
                    <span>Üretilen Miktar</span>
                    <vs-input
                      class="w-full"
                      placeholder="Üretilen Miktar"
                      disabled
                      type="number"
                    />
                  </div>
                  <div class="vx-col w-full sm:w-2/12">
                    <span>Bakiye Miktar</span>
                    <vs-input
                      class="w-full"
                      placeholder="Bakiye Miktar"
                      disabled
                      type="number"
                    />
                  </div>
                  <div class="vx-col w-full sm:w-3/12">
                    <span>Yüklü Hammadde</span>
                    <vs-input
                      class="w-full"
                      placeholder="Yüklü Hammadde"
                      disabled
                      type="number"
                    />
                  </div>
                  <div class="vx-col w-full sm:w-3/12">
                    <span>Max Kazan</span>
                    <vs-input
                      class="w-full"
                      placeholder="Max Kazan"
                      disabled
                      type="number"
                    />
                  </div>
                </div>
              </div>
              <div class="vx-col w-full lg:w-5/12">
                <div class="vx-row" style="margin-top: 10px">
                  <div class="vx-col w-full sm:w-4/12" style="margin-top: 7px">
                    <span>Üretime Başlama Zamanı</span>
                  </div>
                  <div class="vx-col w-full sm:w-8/12">
                    <vs-input
                      class="w-full"
                      placeholder="Üretime Başlama Zamanı"
                    />
                  </div>
                </div>
                <div class="vx-row" style="margin-top: 10px">
                  <div class="vx-col sm:w-4/12" style="margin-top: 7px">
                    <span>Tahmini Üretim Süresi</span>
                  </div>
                  <div class="vx-col sm:w-8/12">
                    <vs-input
                      class="w-full"
                      placeholder="Tahmini Üretim Süresi"
                      v-model="detayGor.pUretimMiktar"
                    />
                  </div>
                </div>
                <div class="vx-row" style="margin-top: 10px">
                  <div class="vx-col w-full sm:w-4/12" style="margin-top: 7px">
                    <span>Zaman Sayacı</span>
                  </div>
                  <div class="vx-col w-full sm:w-8/12">
                    <vs-input class="w-full" placeholder="Zaman Sayacı" />
                  </div>
                </div>
                <vs-divider />
                <div class="vx-row" style="margin-top: 10px">
                  <div class="vx-col w-full sm:w-6/12">
                    <vs-button class="w-full" size="large">
                      Ayara Başla</vs-button
                    >
                  </div>
                  <div class="vx-col w-full sm:w-6/12">
                    <vs-button class="w-full" size="large">
                      Duruş Başlat</vs-button
                    >
                  </div>
                </div>
                <div
                  class="vx-row"
                  style="margin-top: 10px; margin-bottom: 10px"
                >
                  <div class="vx-col w-full sm:w-6/12">
                    <vs-button class="w-full" size="large">
                      Üretim Bildir</vs-button
                    >
                  </div>
                  <div class="vx-col w-full sm:w-6/12">
                    <vs-button class="w-full" size="large">
                      Vardiya Bitir</vs-button
                    >
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </vs-tab>
    </vs-tabs>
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
      pageSizes: [50, 100, 200, 500],
      duruslar: [],
      seciliVardiya: "",
      vardiyalar: [],
      tabIndex: 0,
      tabActive: true,
      detayGor: {
        operator: "",
        urunKod: "",
        urunAd: "",
        urunTur: "",
        istasyonAd: "",
        istasyonKod: "",
        pUretimSure: "",
        pUretimMiktar: 0,
      },
    };
  },

  mounted() {
    this.vardiyalariGetir();
  },

  methods: {
    async listele() {
      this.barcodeCode = "10";
      if (this.barcodeCode == "" || this.barcodeCode == null) {
        notify("Lütfen Barkod Okutunuz", "error", 2000);
        return;
      }
      this.dataSource = new DataSource({
        store: new ArrayStore({
          data: null,
        }),
      });

      var request = {
        queryKey: "LogoOperasyonBildirimBarkodCikis",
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
            console.log(satirlar);
            satirlar.forEach((or) => {
              this.dataSource
                .store()
                .insert(or)
                .then(() => this.dataSource.reload());
            });
          }
        });
    },
    async detayGit(data) {
      this.tabActive = false;
      if (this.$refs.AktifSihirbaz.childActive == 0) {
        this.$refs.AktifSihirbaz.childActive = 1;
        this.tabIndex = 1;
      }

      var seciliSatir = data.data;
      this.detayGor.operator = seciliSatir.CALISAN_AD;
      this.detayGor.urunKod = seciliSatir.ANA_URUN_KODU;
      this.detayGor.urunAd = seciliSatir.ANA_URUN_ACIK;
      this.detayGor.istasyonAd = seciliSatir.IS_ISTASYONU_ADI;
      this.detayGor.istasyonKod = seciliSatir.IS_ISTASYONU;
      this.detayGor.pUretimSure = seciliSatir.PLAN_SURE;
      this.detayGor.pUretimMiktar = seciliSatir.UE_PLN_MIKTAR;
      this.detayGor.urunTur = seciliSatir.ANA_URUN_TURU;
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
