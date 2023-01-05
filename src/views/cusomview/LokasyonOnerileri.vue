<template>
  <div>
    <div class="vx-row" style="margin-top: 10px">
      <div class="vx-col w-full lg:w-8/12"></div>
      <div class="vx-col w-full lg:w-2/12">
        <vs-button
          color="success"
          class="w-full"
          style="float: center"
          @click="evrakYukle()"
          >Evrak Yükle
        </vs-button>
      </div>
      <div class="vx-col lg:w-2/12">
        <vs-button
          style="float: right !important"
          color="warning"
          class="lg:w-full"
          @click="temizleEvrak()"
          >Ekranı Temizle</vs-button
        >
      </div>
    </div>
    <div class="vx-row" style="margin-top: 20px">
      <div class="vx-col w-full">
        <DxDataGrid
          id="gridContainer"
          ref="Detay1Gridi"
          :data-source="dataSource"
          :show-borders="true"
          :remote-operations="false"
          column-resizing-mode="widget"
          :show-row-lines="true"
          :column-min-width="50"
        >
          <DxEditing
            :allow-updating="true"
            :allow-adding="false"
            :allow-deleting="false"
            mode="cell"
          />
          <DxFilterRow :visible="true" />
          <DxFilterPanel :visible="true" />
          <DxExport :enabled="true" :allow-export-selected-data="true" />
          <DxGroupPanel :visible="true" />
          <DxGrouping :auto-expand-all="true" />
          <DxHeaderFilter :visible="true" />
          <DxPaging :enabled="false" />
          <DxColumn
            data-field="EVRAKID"
            caption="EVRAK ID"
            :visible="true"
            :group-index="0"
          />
          <DxColumn data-field="ID" caption="ID" :visible="false" />
          <DxColumn
            :width="180"
            data-field="KOD"
            caption="Stok Kodu"
            :allow-editing="false"
          />

          <DxColumn data-field="AD" caption="Stok Adı" :allow-editing="false" />

          <DxColumn
            :width="150"
            data-field="MIKTAR"
            caption="Miktar"
            alignment="right"
            format="#,##0.###"
            dataType="number"
            :allow-editing="false"
          >
          </DxColumn>

          <DxColumn
            :width="150"
            data-field="L1"
            caption="L1"
            alignment="right"
            format="#,##0.###"
            dataType="number"
            :allow-editing="false"
          >
          </DxColumn>
          <DxColumn
            :width="150"
            data-field="L2"
            caption="L2"
            alignment="right"
            format="#,##0.###"
            dataType="number"
            :allow-editing="false"
          >
          </DxColumn>
          <DxColumn
            :width="150"
            data-field="L3"
            caption="L3"
            alignment="right"
            format="#,##0.###"
            dataType="number"
            :allow-editing="false"
          >
          </DxColumn>
          <DxColumn
            :width="150"
            data-field="L4"
            caption="L4"
            alignment="right"
            format="#,##0.###"
            dataType="number"
            :allow-editing="false"
          >
          </DxColumn>
          <DxColumn
            :width="150"
            data-field="DEPO"
            caption="Depo"
            alignment="right"
            dataType="string"
            :allow-editing="false"
          >
          </DxColumn>
          <DxColumn
            data-field="ACIKLAMA"
            caption="Açıklama"
            :allow-editing="false"
          />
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
      :active.sync="popupDeleteQuestion"
      ><div class="text" style="margin: 5% !important">
        <p style="text-align: center !important">
          <b> Silme İşlemi Yapmak İstediğinize Emin Misiniz?</b>
        </p>
      </div>

      <div class="vx-row" style="margin: 5% !important">
        <div class="vx-col sm:w-1/2 w-full">
          <vs-button
            color="success"
            type="border"
            class="w-full"
            @click="deleteQuestion()"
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
      title="Evrak Yükle"
      height="auto"
      :active.sync="popupEvrakYukle"
      style="z-index: 90 !important"
    >
      <div class="vx-row w-full">
        <div class="vx-col w-full lg:w-7/12" style="float: right"></div>
        <div class="vx-col w-full lg:w-2/12" style="float: right">
          <vs-switch v-model="oneriStatu" style="width: 80%; margin-top: 3%">
            <span slot="on">Açık</span>
            <span slot="off">Kapalı</span>
          </vs-switch>
        </div>
        <div class="vx-col w-full lg:w-3/12" style="float: right">
          <vs-button class="w-full" @click="evraklariGetir()"
            >LİSTELE</vs-button
          >
        </div>
      </div>
      <div class="vx-row" style="margin-top: 10px">
        <div class="vx-col w-full">
          <DxDataGrid
            id="gridContainer"
            :data-source="evrakdataSource"
            :remote-operations="false"
            :column-min-width="50"
            :allow-column-reordering="true"
            :allow-column-resizing="true"
            :column-auto-width="true"
            :show-row-lines="true"
            :show-column-lines="true"
            :show-borders="true"
            @selection-changed="onSelectionChanged"
          >
            <DxHeaderFilter :visible="true" />
            <DxFilterRow :visible="true" />
            <DxFilterPanel :visible="true" />
            <DxEditing
              :allow-updating="true"
              :allow-adding="false"
              :allow-deleting="false"
              mode="cell"
            />
            <DxPaging :enabled="false" />
            <DxSelection mode="multiple" :allowSelectAll="true" :width="40" />
            <DxColumn
              data-field="ID"
              caption="ID"
              :width="60"
              :allow-editing="false"
            />
            <DxColumn
              :width="65"
              cellTemplate="statutemp"
              caption="Durum"
            ></DxColumn>
            <template #statutemp="{ data }">
              <div class="flex flex-wrap" style="z-index: 11 !important">
                <vx-tooltip
                  text="Açık"
                  v-if="data.data.STATU == null || data.data.STATU == 'A'"
                >
                  <vs-button
                    style="margin-left: 5px"
                    radius
                    color="success"
                    type="filled"
                    icon-pack="feather"
                    icon="icon-activity"
                    @click="editStatu(data)"
                  ></vs-button>
                </vx-tooltip>
                <vx-tooltip text="Kapalı" v-else>
                  <vs-button
                    style="margin-left: 5px"
                    radius
                    color="dark"
                    type="filled"
                    icon-pack="feather"
                    icon="icon-activity"
                    @click="editStatu(data)"
                  ></vs-button>
                </vx-tooltip>
              </div>
            </template>

            <DxColumn
              :width="120"
              data-field="TALEPEDENBOLUM"
              caption="Talep Eden Bölüm"
              :allow-editing="false"
            />
            <DxColumn
              :width="200"
              data-field="VERENDEPOAD"
              caption="Veren Depo"
              :allow-editing="false"
            />
            <DxColumn
              :width="200"
              data-field="ALANDEPOAD"
              caption="Alan Depo"
              :allow-editing="false"
            />

            <DxColumn
              :width="200"
              data-field="ACIKLAMA"
              caption="Açıklama"
              :allow-editing="false"
            />
          </DxDataGrid>
        </div>
      </div>
      <div class="vx-row" style="margin-top: 10px">
        <div class="vx-col w-full">
          <vs-button
            color="success"
            class="w-full"
            style="float: center"
            @click="seciliEvraklariYukle()"
            >Hesapla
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
  DxSummary,
  DxTotalItem,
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
  DxScrolling,
  DxEditing,
  DxFormat,
  DxLookup,
  DxToolbar,
  DxItem,
} from "devextreme-vue/data-grid";
import { FormWizard, TabContent } from "vue-form-wizard";
import "vue-form-wizard/dist/vue-form-wizard.min.css";
import { DxPopup } from "devextreme-vue/popup";
import { DxScrollView } from "devextreme-vue/scroll-view";
import DxButton from "devextreme-vue/button";
import DxCheckBox from "devextreme-vue/check-box";
import * as lang from "vuejs-datepicker/src/locale";
import "flatpickr/dist/flatpickr.css";
import DxDateBox from "devextreme-vue/date-box";
import DatePicker from "vue2-datepicker";
import "vue2-datepicker/index.css";
import DateBox from "devextreme/ui/date_box";
import notify from "devextreme/ui/notify";
import moment from "moment";
import DataSource from "devextreme/data/data_source";
import ArrayStore from "devextreme/data/array_store";
import Field from "./customSelect/Field";
import Item from "./customSelect/Item";
import DxSelectBox from "devextreme-vue/select-box";
import DxTextArea from "devextreme-vue/text-area";
import DxTextBox from "devextreme-vue/text-box";
import BarcodeCamera from "./camera/cameraComponent.vue";

import {
  DxValidator,
  DxRequiredRule,
  DxCompareRule,
  DxEmailRule,
  DxPatternRule,
  DxStringLengthRule,
  DxRangeRule,
  DxAsyncRule,
} from "devextreme-vue/validator";
import vSelect from "vue-select";

export default {
  props: ["url", "comp"],
  components: {
    DxCheckBox,
    DxPopup,
    DxScrollView,
    vSelect,
    Field,
    Item,
    DxSelectBox,
    DxTextArea,
    DxTextBox,
    DxButton,
    FormWizard,
    TabContent,
    DxDataGrid,
    DxDateBox,
    DateBox,
    DxColumn,
    DxSummary,
    DxTotalItem,
    DxExport,
    DxSelection,
    DxGroupPanel,
    DxGrouping,
    DxFilterRow,
    DxFormat,
    DxLoadPanel,
    DxMasterDetail,
    DxColumnFixing,
    DxStateStoring,
    DxHeaderFilter,
    DxFilterPanel,
    DxColumnChooser,
    DxPager,
    DxPaging,
    DatePicker,
    DxScrolling,
    DxEditing,
    DxLookup,
    DxToolbar,
    DxItem,
    DxValidator,
    DxRequiredRule,
    DxCompareRule,
    DxEmailRule,
    DxPatternRule,
    DxStringLengthRule,
    DxRangeRule,
    DxAsyncRule,
    moment,
    BarcodeCamera,
    ArrayStore,
    DataSource,
  },
  data() {
    return {
      dataSource: new DataSource({
        store: new ArrayStore({
          data: null,
        }),
      }),
      evrakdataSource: new DataSource({
        store: new ArrayStore({
          data: null,
        }),
      }),
      popupEvrakYukle: false,
      popupDeleteQuestion: false,
      talepedenEmail: "",
      status: [],
      oneriStatu: true,

      selectedQuestion: [],
      selectedEvrak: [],
      selectedRows: [],
      talepBolumu: "",
      verenDepoKod: null,
      verenDepoAd: "",
      alanDepoKod: null,
      alanDepoAd: "",
      evrakNo: "",
      evrakNoSend: "",
      evrakAciklama: "",
      //barcode
      barcodeCode: "",
      popupCamera: false,

      //kodadsource
      kriterler: {
        barkod: "",
        kodAdSource: {},
      },
      options: [],
      kriterler1: {},
      pageSizes: [20, 50, 100, 200, 500],
    };
  },

  methods: {
    async editStatu(data) {
      var satir = data.data;

      if (satir.STATU == "A") {
        var request = {
          queryKey: "LokasyonOnerileriStatuDegis",
          args: [
            {
              key: "@ID",
              value: satir.ID.toString(),
            },
            {
              key: "@STATU",
              value: "K",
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
              satir.STATU = "K";
              this.evrakdataSource
                .store()
                .remove(satir)
                .then(() => this.evrakdataSource.reload());
            }
          })
          .catch((error) => {
            this.$vs.loading.close();
            this.$vs.notify({
              title: "Hata",
              text: error.response.data,
              color: "danger",
              position: "top-center",
            });
          });
      } else {
        var request = {
          queryKey: "LokasyonOnerileriStatuDegis",
          args: [
            {
              key: "@ID",
              value: satir.ID.toString(),
            },
            {
              key: "@STATU",
              value: "A",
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
              satir.STATU = "A";
              this.evrakdataSource
                .store()
                .remove(satir)
                .then(() => this.evrakdataSource.reload());
            }
          })
          .catch((error) => {
            this.$vs.loading.close();
            this.$vs.notify({
              title: "Hata",
              text: error.response.data,
              color: "danger",
              position: "top-center",
            });
          });
      }
    },
    async onSelectionChanged(e) {
      this.selectedRows = e.selectedRowsData;
    },
    async seciliEvraklariYukle() {
      //#region START
      var orgu = "";
      this.selectedRows.forEach((or) => {
        if (orgu.length != 0) {
          orgu = orgu + ",";
        }
        orgu = orgu + or.ID.toString();
      });

      this.dataSource = new DataSource({
        store: new ArrayStore({
          data: null,
        }),
      });
      var request = {
        queryKey: "LokasyonOnerileriEvraklariGetir",
        args: [
          {
            key: "@EVRAKIDLER",
            value: orgu,
          },
        ],
      };

      var stokKodlariListesi = [];

      var orgu = "";
      var malzemeTalepleriJson = await this.$http.post(
        "v1/Dynamic/GetAllWithParams",
        request
      );
      var malzemeTalepleriSatirlari = JSON.parse(
        malzemeTalepleriJson.data.data.dataJson
      );

      malzemeTalepleriSatirlari.forEach((or) => {
        or.BEKLENEN = or.MIKTAR;
        var stokKodlari = stokKodlariListesi.filter((q) => q == or.KOD.trim());
        if (stokKodlari.length == 0) {
          stokKodlariListesi.push(or.KOD.trim());
        }
      });

      var urunidleri = stokKodlariListesi.join("','");
      urunidleri = "'" + urunidleri + "'";

      var lokasyonSatirlari = [];
      this.kriterler1 = {
        metin1: urunidleri,
        queryKey: "UcantayLokasyonOneriRaporu",
      };
      var lokasyonSatirlariJson = await this.$http.post(
        "v1/Dynamic/GetQueryReplaceData",
        this.kriterler1
      );
      lokasyonSatirlari = JSON.parse(lokasyonSatirlariJson.data.data.dataJson);
      //#endregion

      for (var talepSatiri of malzemeTalepleriSatirlari) {
        if (
          lokasyonSatirlari.filter(
            (q) => q.KOD.trim() == talepSatiri.KOD.trim() && q.KALAN > 0
          ).length == 0
        ) {
          talepSatiri.ACIKLAMA = "Lokasyonlu stok bulunamadı.";
        } else {
          for (var stokLokasyonSatiri of lokasyonSatirlari.filter(
            (q) => q.KOD.trim() == talepSatiri.KOD.trim() && q.KALAN > 0
          )) {
            if (stokLokasyonSatiri.KALAN == talepSatiri.BEKLENEN) {
              talepSatiri.L1 = stokLokasyonSatiri.LOCATION1;
              talepSatiri.L2 = stokLokasyonSatiri.LOCATION2;
              talepSatiri.L3 = stokLokasyonSatiri.LOCATION3;
              talepSatiri.L4 = stokLokasyonSatiri.LOCATION4;
              talepSatiri.DEPO = stokLokasyonSatiri.DEPO;
              stokLokasyonSatiri.KALAN -= talepSatiri.BEKLENEN;
              talepSatiri.BEKLENEN -= talepSatiri.BEKLENEN;
              // talepSatiri.ACIKLAMA =
              //   "T. Kalan: " +
              //   talepSatiri.BEKLENEN +
              //   ", L.: " +
              //   stokLokasyonSatiri.STOK_MIKTAR +
              //   ", L. Kalan: " +
              //   stokLokasyonSatiri.KALAN;

              break;
            } else if (stokLokasyonSatiri.KALAN > talepSatiri.BEKLENEN) {
              talepSatiri.L1 = stokLokasyonSatiri.LOCATION1;
              talepSatiri.L2 = stokLokasyonSatiri.LOCATION2;
              talepSatiri.L3 = stokLokasyonSatiri.LOCATION3;
              talepSatiri.L4 = stokLokasyonSatiri.LOCATION4;
              talepSatiri.DEPO = stokLokasyonSatiri.DEPO;
              // console.log(talepSatiri.KOD, talepSatiri.BEKLENEN);
              stokLokasyonSatiri.KALAN -= talepSatiri.BEKLENEN;
              talepSatiri.BEKLENEN -= talepSatiri.BEKLENEN;

              // talepSatiri.ACIKLAMA =
              //   "T. Kalan: " +
              //   talepSatiri.BEKLENEN +
              //   ", L.: " +
              //   stokLokasyonSatiri.STOK_MIKTAR +
              //   ", L. Kalan: " +
              //   stokLokasyonSatiri.KALAN;

              break;
            } else {
              talepSatiri.BEKLENEN -= stokLokasyonSatiri.KALAN;
              stokLokasyonSatiri.KALAN -= stokLokasyonSatiri.KALAN;
              var talepSatiriKopyasi = JSON.parse(JSON.stringify(talepSatiri));
              talepSatiriKopyasi.MIKTAR = talepSatiri.BEKLENEN;
              talepSatiriKopyasi.BEKLENEN = talepSatiri.BEKLENEN;
              talepSatiri.MIKTAR -= talepSatiriKopyasi.MIKTAR;
              malzemeTalepleriSatirlari.push(talepSatiriKopyasi);

              talepSatiri.L1 = stokLokasyonSatiri.LOCATION1;
              talepSatiri.L2 = stokLokasyonSatiri.LOCATION2;
              talepSatiri.L3 = stokLokasyonSatiri.LOCATION3;
              talepSatiri.L4 = stokLokasyonSatiri.LOCATION4;
              talepSatiri.DEPO = stokLokasyonSatiri.DEPO;

              // talepSatiri.ACIKLAMA =
              //   "T. Kalan: " +
              //   talepSatiri.BEKLENEN +
              //   ", L.: " +
              //   stokLokasyonSatiri.STOK_MIKTAR +
              //   ", L. Kalan: " +
              //   stokLokasyonSatiri.KALAN;

              break;
            }
          }
        }
      }

      malzemeTalepleriSatirlari.forEach((talepSatiri) => {
        this.dataSource
          .store()
          .insert(talepSatiri)
          .then(() => this.dataSource.reload());
      });

      this.popupEvrakYukle = false;
    },

    async evrakYukle() {
      this.popupEvrakYukle = true;
    },
    async evraklariGetir() {
      this.evrakdataSource = new DataSource({
        store: new ArrayStore({
          data: null,
        }),
      });
      this.kriterler1 = {
        metin1: this.oneriStatu == true ? "A" : "K",
        queryKey: "MalzemeTalebiOlusturEvrakGetir",
      };
      var response = await this.$http.post(
        "v1/Dynamic/GetQueryReplaceData",
        this.kriterler1
      );

      var satirlar = JSON.parse(response.data.data.dataJson);
      satirlar.forEach((or) => {
        this.evrakdataSource
          .store()
          .insert(or)
          .then(() => this.evrakdataSource.reload());
      });
    },
    async temizleEvrak() {
      this.talepBolumu = "";
      this.verenDepoAd = "";
      this.verenDepoKod = null;
      this.alanDepoAd = "";
      this.alanDepoKod = null;
      this.evrakNo = "";
      this.evrakNoSend = "";
      this.evrakAciklama = "";
      this.dataSource = new DataSource({
        store: new ArrayStore({
          data: null,
        }),
      });
    },
    async deleteQuestion() {
      if (
        this.selectedQuestion.ID == null ||
        this.selectedQuestion.ID == undefined
      ) {
        this.dataSource.store()._array.forEach((x) => {
          if (x.KOD == this.selectedQuestion.KOD) {
            this.dataSource.store().remove(x);
            this.dataSource.reload();
            this.popupDeleteQuestion = false;
            notify("İşlem Başarılı.", "success", 1000);
          }
        });
      } else {
        var request = {
          queryKey: "MalzemeTalebiOlusturEvrakSatirSil",
          args: [
            {
              key: "@ID",
              value: this.selectedQuestion.ID.toString(),
            },
          ],
        };
        this.$http
          .post("v1/Dynamic/GetAllWithParams", request)
          .then((response) => {
            if (response.status == 200) {
              var cevap = JSON.parse(response.data.data.dataJson);
              if (cevap[0].SONUC == "true") {
                this.dataSource.store()._array.forEach((x) => {
                  if (x.ID == this.selectedQuestion.ID) {
                    this.dataSource.store().remove(x);
                    this.dataSource.reload();
                    this.popupDeleteQuestion = false;
                    notify("İşlem Başarılı.", "success", 1000);
                  }
                });
              }
            }
          })
          .catch((error) => {
            this.$vs.notify({
              title: "Hata",
              text: error.response.data,
              color: "danger",
              position: "top-center",
            });
          });
      }
    },
    closePopup() {
      this.popupDeleteQuestion = false;
    },
    async acikKapaliClick(data) {
      if (data.data.ACIKKAPALI == "0") {
        data.data.ACIKKAPALI = "1";
      } else if (data.data.ACIKKAPALI == "1") {
        data.data.ACIKKAPALI = "0";
      }
    },
    async kodAdSourceCikis() {
      var list = this.dataSource.store()._array;

      var sonuc = list.filter((q) => q.KOD == this.kriterler.kodAdSource.KOD);
      if (sonuc.length > 0) {
        this.$vs.notify({
          title: "Hata",
          text: "Ürün Listede Mevcut !",
          color: "danger",
          position: "top-center",
        });
      } else {
        this.dataSource
          .store()
          .insert(this.kriterler.kodAdSource)
          .then(() => this.dataSource.reload());
      }
      this.kriterler.kodAdSource = {};
      this.options = [];
    },
    onSearch(search, loading) {
      if (search.length >= 4) {
        loading(true);
        this.search(loading, search, this);
      }
    },
    search(loading, search, vm) {
      this.kriterler1 = {
        metin1: search,
        queryKey: "MalzemeTalebiOlusturKodAdSource",
      };
      this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then((res) => {
          vm.options = JSON.parse(res.data.data.dataJson);
          loading(false);
        });
    },
    listener(listener) {
      this.barcodeCode = listener;
      this.popupCamera = false;
      this.barcodeCikis();
    },
    BarcodeRead() {
      this.popupCamera = true;
    },
    async barcodeCikis() {
      this.$vs.loading();
      this.kriterler1 = {
        metin1: this.barcodeCode,
        queryKey: "MalzemeTalebiBarkodCikis",
      };

      await this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then((response) => {
          if (response.status == 200) {
            this.$vs.notify({
              title: "Başarılı",
              text: "İşlem Başarılı.",
              color: "success",
              position: "top-center",
            });
            var satirlar = JSON.parse(response.data.data.dataJson);
            var list = this.dataSource.store()._array;

            if (list.length > 0) {
              satirlar.forEach(async (s) => {
                var sonuc = list.filter((q) => q.KOD.trim() == s.KOD.trim());

                if (sonuc.length > 0) {
                  this.$vs.notify({
                    title: "Başarılı",
                    text: "Ürün Miktarları Güncellendi",
                    color: "success",
                    position: "top-center",
                  });

                  sonuc[0].MIKTAR = Number(sonuc[0].MIKTAR);
                  s.MIKTAR = Number(s.MIKTAR);

                  sonuc[0].MIKTAR = sonuc[0].MIKTAR + s.MIKTAR;
                } else {
                  this.dataSource
                    .store()
                    .insert(s)
                    .then(() => this.dataSource.reload());
                }
              });
            } else {
              satirlar.forEach((satir) => {
                this.dataSource
                  .store()
                  .insert(satir)
                  .then(() => this.dataSource.reload());
              });
            }
            this.dataSource.reload();

            this.barcodeCode = "";
            this.$vs.loading.close();
          }
        })
        .catch((error) => {
          this.$vs.notify({
            title: "Hata",
            text: error.message,
            color: "danger",
            position: "top-center",
          });
          this.$vs.loading.close();
        });
    },
    closePopup() {
      this.popupAyar = false;
    },
    CamClose() {
      this.popupCamera = false;
    },
  },
  mounted() {
    this.evraklariGetir();
  },
  created() {
    var user = JSON.parse(localStorage.getItem("UserData"));
    this.talepedenEmail = user.email;
  },
};
</script>
<style lang="scss">
@import "@/assets/scss/vuexy/pages/profile.scss";
</style>
