<template>
  <div>
    <div class="vx-row">
      <div class="vx-col w-full sm:w-3/12">
        <div class="vx-row">
          <div class="vx-col w-full" v-if="barkodyetkiBilgisi == 'yok'">
            <vs-input
              placeholder="Barkod"
              label="Barkod Okut"
              v-model="barcodeCode"
              @input="listele()"
              icon-no-border
              class="w-full"
            />
          </div>
          <div class="vx-col w-full" v-if="barkodyetkiBilgisi == 'var'">
            <vs-input
              placeholder="Barkod"
              label="Barkod Okut"
              v-model="barcodeCode"
              @input="listele10()"
              icon-no-border
              class="w-full"
            />
          </div>
        </div>
        <div class="vx-row mt-2">
          <div class="vx-col w-full">
            <label>Müşteri</label>
            <vs-input
              disabled
              class="w-full"
              autocomplete="nope"
              v-model="this.MMPS10E.MUSTERIAD"
            />
          </div>
        </div>
      </div>
      <div class="vx-col w-full sm:w-3/12">
        <div class="vx-row">
          <div class="vx-col w-full lg:w-7/12">
            <vs-input
              disabled
              class="w-full"
              label="Evrak No"
              v-model="this.MMPS10E.EVRAKNO"
            />
          </div>
          <div class="vx-col w-full lg:w-5/12 mt-1">
            <vs-button
              class="mt-6 w-full"
              icon="icon-list"
              icon-pack="feather"
              @click="sipGetir()"
              >MPS NO</vs-button
            >
          </div>
        </div>
        <div class="vx-row mt-2">
          <div class="vx-col w-full">
            <vs-input
              disabled
              class="w-full"
              label="Üretimden Teslim Tarihi"
              v-model="this.MMPS10E.URETIMDENTESTARIH"
            />
          </div>
        </div>
      </div>
      <div class="vx-col w-full sm:w-6/12">
        <div class="vx-row w-full">
          <div class="vx-col sm:w-6/12 w-full">
            <div class="w-full">
              <label>Not1</label>
              <vs-textarea
                height="90px"
                class="w-full"
                disabled
                v-model="this.MMPS10E.NOTLAR_1"
              />
            </div>
          </div>
          <div class="vx-col sm:w-6/12 w-full">
            <div class="w-full">
              <label>Not2</label>
              <vs-textarea
                class="w-full"
                height="90px"
                disabled
                v-model="this.MMPS10E.NOTLAR_1"
              />
            </div>
          </div>
        </div>
      </div>
    </div>

    <div class="vx-row mt-3">
      <div class="vx-col w-full">
        <DxDataGrid
          id="gridContainer"
          :data-source="dataSource"
          :columns="columns"
          :show-borders="true"
          :remote-operations="false"
          column-resizing-mode="widget"
          :column-min-width="50"
          :row-alternation-enabled="true"
          :show-row-lines="true"
          :allow-column-reordering="true"
          :allow-column-resizing="true"
          height="65vh"
        >
          <DxEditing
            :allow-updating="false"
            :allow-adding="false"
            :allow-deleting="false"
            mode="cell"
          />
          <DxFilterPanel :visible="true" />
          <DxFilterRow :visible="true" />
          <DxColumnFixing :enabled="true" />
          <DxPaging :enabled="false" />

          <template #stokTemplate="{ data }">
            <div class="flex flex-wrap">
              <div class="vx-row">
                <div class="vx-col w-full">
                  <vx-tooltip text="Üretim Bildir" position="top">
                    <vs-button
                      color="danger"
                      @click="urtBildir(data.data)"
                      style="
                        padding: 0.2rem 2rem !important;
                        padding-left: 0px !important;
                        width: 40px;
                      "
                    >
                      <vs-avatar
                        style="height: 100%"
                        icon-pack="feather"
                        icon="icon-plus"
                      />
                    </vs-button>
                  </vx-tooltip>
                </div>
              </div>
            </div>
          </template>

          <template #KartTemplate="{ data }">
            <div class="flex flex-wrap">
              <div class="vx-row">
                <div class="vx-col w-full sm:w-6/12">
                  <vx-tooltip text="Palet Etiketi" position="top">
                    <vs-button
                      color="success"
                      @click="yazdir(data.data)"
                      style="
                        padding: 0.2rem 2rem !important;
                        padding-left: 0px !important;
                        width: 40px;
                      "
                    >
                      <vs-avatar
                        style="height: 100%"
                        icon-pack="feather"
                        icon="icon-printer"
                      />
                    </vs-button>
                  </vx-tooltip>
                </div>
                <div class="vx-col w-full sm:w-6/12">
                  <vx-tooltip text="Logosuz" position="top">
                    <vs-button
                      color="warning"
                      @click="yazdir2(data.data)"
                      style="
                        padding: 0.2rem 2rem !important;
                        padding-left: 0px !important;
                        width: 40px;
                      "
                    >
                      <vs-avatar
                        style="height: 100%"
                        icon-pack="feather"
                        icon="icon-printer"
                      />
                    </vs-button>
                  </vx-tooltip>
                </div>
              </div>
            </div>
          </template>
        </DxDataGrid>
      </div>
    </div>
    <vs-popup
      fullscreen
      title="Sipariş Seç"
      :active.sync="siparisSecPopup"
      style="z-index: 9 !important"
    >
      <div class="vx-row" style="z-index: 9 !important">
        <div class="vx-col w-full" style="z-index: 9 !important">
          <DxDataGrid
            id="gridContainer"
            :data-source="detaySource"
            :show-borders="true"
            :remote-operations="false"
            :column-min-width="100"
            :show-row-lines="true"
            :word-wrap-enabled="true"
          >
            <DxEditing :allow-adding="false" mode="cell" :use-icons="true" />

            <DxPager
              :show-page-size-selector="true"
              allowed-page-sizes="20"
              :show-info="true"
            />
            <DxHeaderFilter :visible="false" style="z-index: 11 !important" />
            <DxFilterRow :visible="true" style="z-index: 11 !important" />
            <DxFilterPanel :visible="false" style="z-index: 11 !important" />
            <DxColumn data-field="ID" caption="ID" :visible="false" />

            <DxColumn
              data-field="EVRAKNO"
              caption="Evrak Numarası"
              :allow-editing="false"
              :visible="true"
            />

            <DxColumn
              data-field="MUSTERIAD"
              caption="Müşteri Adı"
              :allow-editing="false"
              :visible="true"
            />
            <DxColumn
              data-field="KOD"
              caption="Stok Kod"
              :allow-editing="false"
              :visible="true"
            />
            <DxColumn
              data-field="AD"
              caption="Stok Ad"
              :allow-editing="false"
              :visible="true"
            />

            <DxColumn
              data-field="TARIH"
              caption="Tarih"
              data-type="date"
              format="dd/MM/yyyy"
              :allow-editing="false"
              :visible="true"
            />
            <DxColumn
              :width="120"
              :fixed="true"
              fixedPosition="right"
              cellTemplate="template"
            ></DxColumn>

            <template #template="{ data }">
              <div class="vx-row">
                <div class="vx-col lg:w-6/12">
                  <vs-button
                    style="
                      padding: 0.15rem 2rem !important;
                      padding-left: 0px !important;
                      width: 40px;
                    "
                    color="success"
                    @click="siparisAc(data.data)"
                  >
                    <vx-tooltip
                      text="Sipariş Aç"
                      style="text-align: center; margin: auto"
                    >
                      <vs-avatar
                        style="height: 100%"
                        icon-pack="feather"
                        icon="icon-check"
                      />
                    </vx-tooltip>
                  </vs-button>
                </div>
                <div class="vx-col lg:w-6/12"></div>
              </div>
            </template>
          </DxDataGrid>
        </div>
      </div>
    </vs-popup>
    <vs-popup
      class="holamundo"
      title="Üretim Bildirim Ekranı"
      :active.sync="popupAdd"
    >
      <div class="vx-row">
        <div class="vx-col w-full lg:w-6/12">
          <label>Ürün Deposu</label>
          <vs-select
            autocomplete
            class="selectExample"
            v-model="urunDepo"
            width="100%"
          >
            <vs-select-item
              :key="index"
              :value="item"
              :text="item.KOD + ' - ' + item.AD"
              v-for="(item, index) in urundepolar"
            />
          </vs-select>
        </div>
        <div class="vx-col w-full lg:w-6/12">
          <label>İmalat Depolar</label>
          <vs-select
            autocomplete
            class="selectExample"
            v-model="imalatDepo"
            width="100%"
          >
            <vs-select-item
              :key="index"
              :value="item"
              :text="item.KOD + ' - ' + item.AD"
              v-for="(item, index) in imalatdepolar"
            />
          </vs-select>
        </div>
      </div>
      <div class="vx-row" style="margin-top: 10px">
        <div class="vx-col w-full lg:w-12/12">
          <div class="vx-row">
            <div class="vx-col w-full lg:w-4/12">
              <vs-input
                disabled
                v-model="selectedRow.KOD"
                label="Ürün Kod"
                class="w-full"
              />
            </div>
            <div class="vx-col w-full lg:w-8/12">
              <vs-input
                disabled
                v-model="selectedRow.AD"
                label="Ürün Ad"
                class="w-full"
              />
            </div>
          </div>
        </div>
      </div>

      <div class="vx-row" style="margin-top: 10px">
        <div class="vx-col w-full lg:w-3/12">
          <vs-input
            type="number"
            v-model="request.paketMiktar"
            label="Paket Miktarı"
          />
        </div>
        <div class="vx-col lg:w-3/12">
          <vs-input
            type="number"
            v-model="request.paketIcerikMiktar"
            label="Paket İçerik Miktarı"
          />
        </div>
        <div class="vx-col lg:w-3/12">
          <vs-input
            type="number"
            v-model="toplamMik"
            disabled
            label="Toplam Miktar"
          />
        </div>
        <div class="vx-col lg:w-3/12">
          <vs-input v-model="selectedRow.SF_SF_UNIT" disabled label="Birim" />
        </div>
      </div>

      <div class="vx-row" style="margin-top: 30px">
        <div class="vx-col lg:w-4/12"></div>
        <div class="vx-col lg:w-4/12"></div>
        <div class="vx-col lg:w-4/12">
          <vs-button
            color="success"
            style="margin-bottom: 10px;float right !important"
            icon-pack="feather"
            icon="icon-plus"
            class="w-full mt-5"
            @click="urtKaydet()"
            >Kaydet</vs-button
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
import "vue-form-wizard/dist/vue-form-wizard.min.css";
import { DxScrollView } from "devextreme-vue/scroll-view";
import * as lang from "vuejs-datepicker/src/locale";
import "flatpickr/dist/flatpickr.css";
import DatePicker from "vue2-datepicker";
import "vue2-datepicker/index.css";
import notify from "devextreme/ui/notify";
import moment from "moment";
import DataSource from "devextreme/data/data_source";
import ArrayStore from "devextreme/data/array_store";

var emitter = require("tiny-emitter/instance");

import etiketServisi from "../../etiketServisi.js";
import vSelect from "vue-select";
export default {
  props: ["url", "comp"],
  components: {
    vSelect,
    notify,
    DatePicker,
    moment,
    ArrayStore,
    DataSource,
    DxScrollView,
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
  },
  data() {
    return {
      barkodyetkiBilgisi: "yok",
      dataSource: new DataSource({
        store: new ArrayStore({
          data: null,
        }),
      }),
      detaySource: new DataSource({
        store: new ArrayStore({
          data: null,
        }),
      }),
      siparisSecPopup: false,
      popupAdd: false,
      selectedRow: "",
      pageSizes: [50, 100, 200, 500],
      filterBuilderPopupPosition: {
        of: window,
        at: "top",
        my: "top",
        offset: { y: 10 },
      },
      barcodeCode: "",
      urunDepo: "",
      urundepolar: [],
      imalatDepo: "",
      imalatdepolar: [],
      request: {
        paketMiktar: "",
        paketIcerikMiktar: "",
        toplamMiktar: "",
      },
      MMPS10E: {
        EVRAKNO: "",
        MUSTERIAD: "",
        URETIMDENTESTARIH: "",
        NOTLAR_1: "",
        NOTLAR_2: "",
      },
      columns: [
        {
          visibleIndex: 0,
          caption: "ID",
          dataField: "ID",
          dataType: "string",
          visible: false,
        },
        {
          id: "statu",
          alignment: "center",
          caption: "A/K",
          dataField: "ACIK_KAPALI",
          dataType: "string",
          visible: true,
          width: 90,
        },

        {
          caption: "Üretim",
          dataType: "string",
          width: 60,
          visible: true,
          cellTemplate: "stokTemplate",
        },
        {
          caption: "Stok Kodu",
          dataField: "KOD",
          dataType: "string",
          visible: true,
          width: 150,
        },
        {
          caption: "Stok Adı",
          dataField: "AD",
          dataType: "string",
          visible: true,
        },
        {
          caption: "Açıklama",
          dataField: "NOTE0",
          dataType: "string",
          visible: true,
        },
        {
          cssClass: "ColumnsColor",
          caption: "Miktar",
          dataField: "MIKTAR",
          format: "#,##0.###",
          dataType: "number",
          visible: true,
          width: "120px",
        },

        {
          cssClass: "ColumnsColor",
          caption: "Üretilen Miktar",
          dataField: "URTMIKTAR",
          format: "#,##0.###",
          dataType: "number",
          visible: true,
          width: "120px",
        },
        {
          cssClass: "ColumnsColor",
          caption: "Bakiye",
          dataField: "URETIMBAKIYE",
          format: "#,##0.###",
          dataType: "number",
          visible: true,
          width: "120px",
        },

        {
          caption: "Birim",
          dataField: "SF_SF_UNIT",
          dataType: "string",
          visible: true,
          width: "60px",
        },
        {
          dataField: "ACTION_CARIKART",
          caption: "İşlemler",
          dataType: "string",
          width: 120,
          visible: true,
          fixed: true,
          fixedPosition: "right",
          cellTemplate: "KartTemplate",
        },
      ],
    };
  },
  created() {
    this.imalatdepolariGetir();
    this.urundepolariGetir();
    this.butonbasmaYetkisi();
  },
  computed: {
    toplamMik() {
      this.request.toplamMiktar =
        this.request.paketIcerikMiktar * this.request.paketMiktar;

      return this.request.toplamMiktar;
    },
  },
  methods: {
    async urtBildir(data) {
      this.selectedRow = data;

      this.popupAdd = true;
      this.request.paketMiktar = 0;
      this.request.paketIcerikMiktar = 0;
    },
    async listele10() {
      if (this.barcodeCode.length == 10 || this.barcodeCode.length > 10) {
        this.kriterler1 = {
          metin1: this.barcodeCode.trim(),
          queryKey: "MMPS10EEvrakGetirKriterli",
        };
        this.$vs.loading();
        await this.$http
          .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
          .then(async (response) => {
            this.$vs.loading.close();
            this.barcodeCode = "";
            if (response.status == 200) {
              var cevap = JSON.parse(response.data.data.dataJson);

              if (cevap != null) {
                if (cevap.length > 0) {
                  cevap = cevap[0];
                  this.MMPS10E.EVRAKNO = cevap.EVRAKNO;
                  this.MMPS10E.MUSTERIAD = cevap.MUSTERIAD;
                  this.MMPS10E.URETIMDENTESTARIH = cevap.URETIMDENTESTARIH;
                  this.MMPS10E.NOTLAR_1 = cevap.NOTLAR_1;
                  this.MMPS10E.NOTLAR_2 = cevap.NOTLAR_2;

                  // satırları getircem

                  var kriterler1 = {
                    metin1: this.MMPS10E.EVRAKNO.trim(),
                    queryKey: "MMPS10TMSatirBilgileri",
                  };
                  await this.$http
                    .post("v1/Dynamic/GetQueryReplaceData", kriterler1)
                    .then((resX) => {
                      this.dataSource = new DataSource({
                        store: new ArrayStore({
                          data: null,
                        }),
                      });
                      var satirlar = JSON.parse(resX.data.data.dataJson);
                      satirlar.forEach((or) => {
                        this.dataSource
                          .store()
                          .insert(or)
                          .then(() => this.dataSource.reload());
                      });
                    })
                    .catch((er) => {
                      this.$vs.loading.close();
                      this.$vs.notify({
                        title: "Hata",
                        text: er.response.data.Message,
                        color: "red",
                        position: "top-center",
                      });
                    });

                  //
                } else {
                  this.$vs.loading.close();
                  this.$vs.notify({
                    title: "Hata",
                    text: "İş Emri Bulunamadı..!",
                    color: "danger",
                    position: "top-center",
                  });

                  this.dataSource = new DataSource({
                    store: new ArrayStore({
                      data: null,
                    }),
                  });
                  this.MMPS10E.EVRAKNO = "";
                  this.MMPS10E.MUSTERIAD = "";
                  this.MMPS10E.URETIMDENTESTARIH = "";
                  this.MMPS10E.NOTLAR_1 = "";
                  this.MMPS10E.NOTLAR_2 = "";
                  return;
                }
              } else {
                this.$vs.loading.close();
                this.$vs.notify({
                  title: "Hata",
                  text: "İş Emri Bulunamadı..!",
                  color: "danger",
                  position: "top-center",
                });
                this.dataSource = new DataSource({
                  store: new ArrayStore({
                    data: null,
                  }),
                });
                this.MMPS10E.EVRAKNO = "";
                this.MMPS10E.MUSTERIAD = "";
                this.MMPS10E.URETIMDENTESTARIH = "";
                this.MMPS10E.NOTLAR_1 = "";
                this.MMPS10E.NOTLAR_2 = "";
                return;
              }
            }
          })
          .catch((response) => {
            this.$vs.loading.close();
            this.$vs.notify({
              title: "Hata",
              text: "İşlem Hatalı Lütfen Tekrar Deneyiniz !" + response.message,
              color: "danger",
              position: "top-center",
            });
          });
      }
    },
    async listele() {
      this.kriterler1 = {
        metin1: this.barcodeCode.trim(),
        queryKey: "MMPS10EEvrakGetirKriterli",
      };
      this.$vs.loading();
      await this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then(async (response) => {
          this.$vs.loading.close();
          this.barcodeCode = "";
          if (response.status == 200) {
            var cevap = JSON.parse(response.data.data.dataJson);

            if (cevap != null) {
              if (cevap.length > 0) {
                cevap = cevap[0];
                this.MMPS10E.EVRAKNO = cevap.EVRAKNO;
                this.MMPS10E.MUSTERIAD = cevap.MUSTERIAD;
                this.MMPS10E.URETIMDENTESTARIH = cevap.URETIMDENTESTARIH;
                this.MMPS10E.NOTLAR_1 = cevap.NOTLAR_1;
                this.MMPS10E.NOTLAR_2 = cevap.NOTLAR_2;

                // satırları getircem

                var kriterler1 = {
                  metin1: this.MMPS10E.EVRAKNO.trim(),
                  queryKey: "MMPS10TMSatirBilgileri",
                };
                await this.$http
                  .post("v1/Dynamic/GetQueryReplaceData", kriterler1)
                  .then((resX) => {
                    this.dataSource = new DataSource({
                      store: new ArrayStore({
                        data: null,
                      }),
                    });
                    var satirlar = JSON.parse(resX.data.data.dataJson);
                    satirlar.forEach((or) => {
                      this.dataSource
                        .store()
                        .insert(or)
                        .then(() => this.dataSource.reload());
                    });
                  })
                  .catch((er) => {
                    this.$vs.loading.close();
                    this.$vs.notify({
                      title: "Hata",
                      text: er.response.data.Message,
                      color: "red",
                      position: "top-center",
                    });
                  });

                //
              } else {
                this.$vs.loading.close();
                this.$vs.notify({
                  title: "Hata",
                  text: "İş Emri Bulunamadı..!",
                  color: "danger",
                  position: "top-center",
                });

                this.dataSource = new DataSource({
                  store: new ArrayStore({
                    data: null,
                  }),
                });
                this.MMPS10E.EVRAKNO = "";
                this.MMPS10E.MUSTERIAD = "";
                this.MMPS10E.URETIMDENTESTARIH = "";
                this.MMPS10E.NOTLAR_1 = "";
                this.MMPS10E.NOTLAR_2 = "";
                return;
              }
            } else {
              this.$vs.loading.close();
              this.$vs.notify({
                title: "Hata",
                text: "İş Emri Bulunamadı..!",
                color: "danger",
                position: "top-center",
              });
              this.dataSource = new DataSource({
                store: new ArrayStore({
                  data: null,
                }),
              });
              this.MMPS10E.EVRAKNO = "";
              this.MMPS10E.MUSTERIAD = "";
              this.MMPS10E.URETIMDENTESTARIH = "";
              this.MMPS10E.NOTLAR_1 = "";
              this.MMPS10E.NOTLAR_2 = "";
              return;
            }
          }
        })
        .catch((response) => {
          this.$vs.loading.close();
          this.$vs.notify({
            title: "Hata",
            text: "İşlem Hatalı Lütfen Tekrar Deneyiniz !" + response.message,
            color: "danger",
            position: "top-center",
          });
        });
    },
    async sipGetir() {
      this.detaySource = new DataSource({
        store: new ArrayStore({
          data: null,
          key: "ID",
        }),
      });
      this.kriterler1 = {
        queryKey: "MMPS10EEvraklariGetir",
      };
      this.$vs.loading();
      await this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then((resX) => {
          var degerT = JSON.parse(resX.data.data.dataJson);

          degerT.forEach((or) => {
            this.detaySource
              .store()
              .insert(or)
              .then(() => this.detaySource.reload());
          });
          this.$vs.loading.close();
          this.siparisSecPopup = true;
        })
        .catch((er) => {
          this.$vs.loading.close();
          this.$vs.notify({
            title: "Hata",
            text: er.response.data.Message,
            color: "red",
            position: "top-center",
          });
        });
    },
    async siparisAc(data) {
      this.siparisSecPopup = false;
      var evrakno = data.EVRAKNO;
      this.kriterler1 = {
        metin1: evrakno.trim(),
        queryKey: "MMPS10EEvrakGetirKriterli",
      };
      this.$vs.loading();
      await this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then(async (response) => {
          this.$vs.loading.close();
          this.barcodeCode = "";
          if (response.status == 200) {
            var cevap = JSON.parse(response.data.data.dataJson);

            if (cevap != null) {
              if (cevap.length > 0) {
                cevap = cevap[0];
                this.MMPS10E.EVRAKNO = cevap.EVRAKNO;
                this.MMPS10E.MUSTERIAD = cevap.MUSTERIAD;
                this.MMPS10E.URETIMDENTESTARIH = cevap.URETIMDENTESTARIH;
                this.MMPS10E.NOTLAR_1 = cevap.NOTLAR_1;
                this.MMPS10E.NOTLAR_2 = cevap.NOTLAR_2;

                // satırları getircem

                var kriterler1 = {
                  metin1: this.MMPS10E.EVRAKNO.trim(),
                  queryKey: "MMPS10TMSatirBilgileri",
                };
                await this.$http
                  .post("v1/Dynamic/GetQueryReplaceData", kriterler1)
                  .then((resX) => {
                    this.dataSource = new DataSource({
                      store: new ArrayStore({
                        data: null,
                      }),
                    });
                    var satirlar = JSON.parse(resX.data.data.dataJson);
                    satirlar.forEach((or) => {
                      this.dataSource
                        .store()
                        .insert(or)
                        .then(() => this.dataSource.reload());
                    });
                  })
                  .catch((er) => {
                    this.$vs.loading.close();
                    this.$vs.notify({
                      title: "Hata",
                      text: er.response.data.Message,
                      color: "red",
                      position: "top-center",
                    });
                  });

                //
              } else {
                this.$vs.loading.close();
                this.$vs.notify({
                  title: "Hata",
                  text: "İş Emri Bulunamadı..!",
                  color: "danger",
                  position: "top-center",
                });

                this.dataSource = new DataSource({
                  store: new ArrayStore({
                    data: null,
                  }),
                });
                this.MMPS10E.EVRAKNO = "";
                this.MMPS10E.MUSTERIAD = "";
                this.MMPS10E.URETIMDENTESTARIH = "";
                this.MMPS10E.NOTLAR_1 = "";
                this.MMPS10E.NOTLAR_2 = "";
                return;
              }
            } else {
              this.$vs.loading.close();
              this.$vs.notify({
                title: "Hata",
                text: "İş Emri Bulunamadı..!",
                color: "danger",
                position: "top-center",
              });
              this.dataSource = new DataSource({
                store: new ArrayStore({
                  data: null,
                }),
              });
              this.MMPS10E.EVRAKNO = "";
              this.MMPS10E.MUSTERIAD = "";
              this.MMPS10E.URETIMDENTESTARIH = "";
              this.MMPS10E.NOTLAR_1 = "";
              this.MMPS10E.NOTLAR_2 = "";
              return;
            }
          }
        })
        .catch((response) => {
          this.$vs.loading.close();
          this.$vs.notify({
            title: "Hata",
            text: "İşlem Hatalı Lütfen Tekrar Deneyiniz !" + response.message,
            color: "danger",
            position: "top-center",
          });
        });
    },
    async imalatdepolariGetir() {
      this.kriterler1 = {
        queryKey: "MMPS10EImalatDepoGetir",
      };
      var response = await this.$http.post(
        "v1/Dynamic/GetQueryReplaceData",
        this.kriterler1
      );
      this.imalatdepolar = JSON.parse(response.data.data.dataJson);
      var imalatVarsayilan = this.imalatdepolar.filter((s) => {
        return s.VARSAYILAN === 1;
      });
      if (imalatVarsayilan.length > 0) {
        this.imalatDepo = imalatVarsayilan[0];
      } else {
        this.imalatDepo = "";
      }
    },
    async urundepolariGetir() {
      this.kriterler1 = {
        queryKey: "MMPS10EUrunDepoGetir",
      };
      var response = await this.$http.post(
        "v1/Dynamic/GetQueryReplaceData",
        this.kriterler1
      );

      this.urundepolar = JSON.parse(response.data.data.dataJson);

      var urunVarsayilan = this.urundepolar.filter((s) => {
        return s.VARSAYILAN === 1;
      });
      if (urunVarsayilan.length > 0) {
        this.urunDepo = urunVarsayilan[0];
      } else {
        this.urunDepo = "";
      }
    },
    async urtKaydet() {
      if (this.urunDepo == "" || this.urunDepo == null) {
        notify("Depo Seçimi Boş Olamaz..", "error", 2000);
        return;
      }
      if (this.imalatDepo == "" || this.imalatDepo == null) {
        notify("Depo Seçimi Boş Olamaz..", "error", 2000);
        return;
      }
      if (
        this.request.paketMiktar == 0 ||
        this.request.paketMiktar == null ||
        this.request.paketMiktar == ""
      ) {
        notify("Paket Miktar Kontrol Ediniz..", "error", 2000);
        return;
      }
      if (
        this.request.paketIcerikMiktar == 0 ||
        this.request.paketIcerikMiktar == null ||
        this.request.paketIcerikMiktar == ""
      ) {
        notify("Paket İçerik Miktar Kontrol Ediniz..", "error", 2000);
        return;
      }
      if (
        this.request.toplamMiktar == 0 ||
        this.request.toplamMiktar == null ||
        this.request.toplamMiktar == ""
      ) {
        notify("Toplam Miktar Kontrol Ediniz..", "error", 2000);
        return;
      }

      var jsonmodel = {
        EVRAKNO: this.MMPS10E.EVRAKNO,
        AD: this.selectedRow.AD,
        KOD: this.selectedRow.KOD,
        PAKETMIKTAR: this.request.paketMiktar,
        PAKETICERIKMIKTAR: this.request.paketIcerikMiktar,
        TOPLAMMIKTAR: this.toplamMik,
        IUNIT: this.selectedRow.IUNIT,
        AMBCODE: this.urunDepo.KOD,
        IMALATAMBCODE: this.imalatDepo.KOD,
        ARTNO: this.MMPS10E.EVRAKNO + this.selectedRow.TRNUM,
        TRNUM: this.selectedRow.TRNUM,
      };

      var jsonconvert = JSON.stringify(jsonmodel);

      var request = {
        FunctionName: "d7kRun",
        MacroName: "D7KSUP007",
        JsonParams: jsonconvert,
        MacroKey: "MMPS10EUretimBildirimOlustur",
      };

      this.$vs.loading();
      try {
        await this.$http
          .post("Com/RunMacroWithAuth", request)
          .then((response) => {
            if (response.status == 200) {
              if (response.data.succeeded == false) {
                this.$vs.loading.close();
                this.$vs.dialog({
                  color: "danger",
                  title: "Makro Hatası",
                  text: response.data.message,
                  acceptText: "Kapat",
                  accept: null,
                });
                return;
              } else {
                this.$vs.loading.close();
                this.$vs.notify({
                  color: "success",
                  title: "Başarılı",
                  text: "İşlem Başarılı",
                });
                this.selectedRow.URTMIKTAR =
                  Number(this.selectedRow.URTMIKTAR) + Number(this.toplamMik);
                // Fazla üretim bildirimi oldugu için eksiye inmesin kontrolü
                if (Number(this.selectedRow.URETIMBAKIYE) > 0) {
                  this.selectedRow.URETIMBAKIYE =
                    Number(this.selectedRow.URETIMBAKIYE) -
                    Number(this.toplamMik);
                }

                this.popupAdd = false;
              }
            } else {
              console.log(response);
              // Api dönüş hatasına bakıcam
              this.$vs.loading.close();
              this.$vs.dialog({
                color: "danger",
                title: "Api Hatası",
                text: response.data.message,
                position: "top-center",
              });
            }
          });
      } catch {
        this.$vs.loading.close();
        this.$vs.dialog({
          color: "danger",
          title: "Web Hatası",
          text: "Web tarafın bir sorun oluştu sistem yöneticiniz ile görüşünüz.!",
          acceptText: "Kapat",
          accept: null,
        });
      }
    },
    async yazdir(data) {
      var evrakNo = this.MMPS10E.EVRAKNO;

      etiketServisi.evrakSec(
        "",
        "MMPS10GetStok20E",
        "GetStok20T",
        "",
        "GetStok20T_Logolu",
        "pasif",
        evrakNo
      );
      emitter.emit("EvrakGoruntuleAc", evrakNo.trim());
    },
    async yazdir2(data) {
      var evrakNo = this.MMPS10E.EVRAKNO;

      etiketServisi.evrakSec(
        "",
        "MMPS10GetStok20E",
        "GetStok20T",
        "",
        "GetStok20T_Logosuz",
        "pasif",
        evrakNo
      );
      emitter.emit("EvrakGoruntuleAc", evrakNo.trim());
    },
    async butonbasmaYetkisi() {
      var userData = JSON.parse(localStorage.getItem("UserData"));
      var customerIdCode = userData.companies[0].customerId;
      this.$http
        .get("v1/User/GetComponentSettings?Id=" + customerIdCode)
        .then((cevapYetkisi) => {
          var yetkiKontrol = cevapYetkisi.data.data;
          yetkiKontrol.forEach((or) => {
            if (or.key == "BarkodOkutmaAlanıAktif") {
              this.barkodyetkiBilgisi = "var";
            }
          });
        });

      return;
    },
  },
};
</script>

<style></style>
