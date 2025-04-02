<template>
  <div
    class="vx-row"
    :style="`margin:0px;border-radius: 10px
    ;border: 10px solid ${getBorderColor(requestModel.DURUM)};`"
  >
    <div class="vx-col w-full p-3">
      <div class="vx-row">
        <div class="vx-col w-full lg:w-10/12">
          <div class="vx-row">
            <div class="vx-col w-full lg:w-4/12">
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
            <div class="vx-col w-full lg:w-2/12">
              <small for="">İstasyon</small>
              <vs-input
                disabled
                style="color: red"
                placeholder="İstasyon"
                v-model="requestModel.TEZGAHKOD"
                icon-no-border
                class="w-full"
              />
            </div>
            <div class="vx-col w-full lg:w-2/12">
              <small for="">Vardiya</small>
              <vs-input
                style="color: red"
                disabled
                placeholder="Vardiya"
                v-model="requestModel.VARD"
                icon-no-border
                class="w-full"
              />
            </div>
            <div class="vx-col w-full lg:w-2/12">
              <small for="">Operator</small>
              <vs-input
                style="color: red"
                disabled
                placeholder="Operator"
                v-model="requestModel.PERSKOD"
                icon-no-border
                class="w-full"
              />
            </div>
            <div class="vx-col w-full lg:w-1/12">
              <small for="">Operator Sayı</small>
              <vs-input
                style="color: red"
                disabled
                type="number"
                v-model="requestModel.OPRTSAYI"
                icon-no-border
                class="w-full"
              />
            </div>
            <div class="vx-col w-full lg:w-1/12">
              <small for="">MPS Sayı</small>
              <vs-input
                style="color: red"
                disabled
                type="number"
                v-model="requestModel.MPSSAYI"
                icon-no-border
                class="w-full"
              />
            </div>
          </div>
          <div class="vx-row">
            <div class="vx-col w-full">
              <DxDataGrid
                :data-source="dataSource"
                :show-borders="true"
                :remote-operations="false"
                :column-min-width="50"
                :show-row-lines="true"
                :word-wrap-enabled="true"
                :row-alternation-enabled="false"
                :allow-column-reordering="false"
                :allow-column-resizing="false"
                :column-auto-width="true"
                column-resizing-mode="widget"
                height="55vh"
                @row-prepared="onRowPrepared"
              >
                <DxEditing
                  :allow-updating="false"
                  :allow-adding="false"
                  mode="cell"
                  :allow-deleting="false"
                  :use-icons="true"
                />

                <DxPaging :enabled="false" />

                <DxExport
                  :enabled="false"
                  :allow-export-selected-data="false"
                />
                <DxColumnFixing :enabled="true" />
                <DxColumnChooser :enabled="false" />
                <DxGroupPanel :visible="false" />
                <DxHeaderFilter :visible="false" />
                <DxFilterRow :visible="false" />
                <DxFilterPanel :visible="false" />
                <DxGrouping :auto-expand-all="false" />
                <DxColumn
                  :width="110"
                  data-field="EVRAKNO"
                  caption="Evrak No"
                  :allow-editing="false"
                  :visible="true"
                />
                <DxColumn
                  :width="110"
                  data-field="KOD"
                  caption="Kod"
                  :allow-editing="false"
                  :visible="true"
                />
                <DxColumn
                  data-field="AD"
                  caption="Ad"
                  :allow-editing="false"
                  :visible="true"
                />

                <DxColumn
                  :width="160"
                  data-field="SASENO"
                  caption="Şase No"
                  :allow-editing="false"
                  :visible="true"
                />
                <DxColumn
                  :width="100"
                  data-field="TOPLAM"
                  caption="Toplam"
                  data-type="number"
                  :allow-editing="false"
                  :visible="true"
                />
                <DxColumn
                  :width="100"
                  data-field="TOPURT"
                  caption="Üretim"
                  data-type="number"
                  :allow-editing="false"
                  :visible="true"
                />
                <DxColumn
                  :width="100"
                  data-field="TOPFIRE"
                  caption="Fire"
                  data-type="number"
                  :allow-editing="false"
                  :visible="true"
                />
                <DxColumn
                  :width="100"
                  data-field="BAKIYE"
                  caption="Bakiye"
                  data-type="number"
                  :allow-editing="false"
                  :visible="true"
                />

                <DxColumn
                  :width="140"
                  :fixed="true"
                  caption="İşlemler"
                  fixedPosition="right"
                  cellTemplate="KartTemplate"
                ></DxColumn>

                <template #KartTemplate="{ data }">
                  <div class="flex flex-wrap" v-if="requestModel.DURUM != 'VS'">
                    <vs-button
                      :disabled="requestModel.DURUM == ''"
                      v-if="
                        data.data.SONDURUSRT == 'DS' ||
                        data.data.SONDURUSRT == ''
                      "
                      class="w-full"
                      style="padding: 5px; height: 40px"
                      size="sm"
                      color="danger"
                      @click="rowChangeStatu(data.data, 'DURUSBASLA')"
                      >Duruş Başlat
                    </vs-button>

                    <vs-button
                      :disabled="requestModel.DURUM == ''"
                      v-if="data.data.SONDURUSRT == 'DB'"
                      style="padding: 5px; height: 40px"
                      class="w-full"
                      size="sm"
                      color="success"
                      @click="rowChangeStatu(data.data, 'DURUSSONLANDIR')"
                      >Duruş Bitir
                    </vs-button>
                  </div>
                </template>
              </DxDataGrid>
            </div>
          </div>
        </div>
        <div class="vx-col w-full lg:w-2/12">
          <div class="vx-row mt-4">
            <div class="vx-col w-full">
              <vs-card>
                <h6>Durum:</h6>
                <vs-textarea
                  style="color: red"
                  disabled
                  v-model="requestModel.STATU"
                />
              </vs-card>
            </div>
          </div>
          <div class="vx-row mt-4">
            <div class="vx-col w-full mt-1">
              <vs-button
                style="height: 100px"
                color="#5AA3EF"
                class="w-full"
                @click="isEmriBaslatBitir()"
              >
                İş Emri Başlat / Bitir
              </vs-button>
            </div>
          </div>
          <div class="vx-row mt-4">
            <div class="vx-col w-full">
              <vs-button
                style="height: 100px"
                class="w-full"
                color="warning"
                @click="vardiyaBaslatBitir()"
              >
                Vardiya Başlat / Bitir
              </vs-button>
            </div>
          </div>
          <div class="vx-row mt-4">
            <div class="vx-col w-full">
              <vs-button
                style="height: 100px"
                color="success"
                class="w-full"
                @click="uretimGiris()"
              >
                Üretim Giriş
              </vs-button>
            </div>
          </div>
          <div class="vx-row mt-4">
            <div class="vx-col w-full">
              <vs-button
                style="height: 100px"
                color="black"
                class="w-full"
                @click="uretimFireRapor()"
              >
                Üretim / Fire Raporu
              </vs-button>
            </div>
          </div>

          <div class="vx-row mt-6">
            <div class="vx-col w-full">
              <vs-button
                style="height: 100px"
                color="danger"
                class="w-full"
                @click="ekranTemizle()"
              >
                Ekranı Temizle
              </vs-button>
            </div>
          </div>
        </div>
      </div>
    </div>

    <vs-popup
      style="z-index: 50 !important"
      class="holamundo"
      title="Operator Sayısı"
      :active.sync="operatorPop"
    >
      <div class="vx-row mb-5">
        <div class="vx-col w-full lg:w-9/12">
          <vs-input
            class="w-full"
            type="number"
            label="Operator Sayısı"
            v-model="requestModel.OPRTSAYI"
          />
        </div>
        <div class="vx-col w-full lg:w-3/12 mt-2">
          <vs-button
            color="danger"
            icon="icon-print"
            icon-pack="feather"
            class="w-full mt-5"
            @click="isEmriBaslatBitir()"
            >Devam Et
          </vs-button>
        </div>
      </div>
    </vs-popup>
    <vs-popup
      style="z-index: 50 !important"
      class="holamundo"
      title="Operator Sayısı"
      :active.sync="operatorPopVardiya"
    >
      <div class="vx-row mb-5">
        <div class="vx-col w-full lg:w-9/12">
          <vs-input
            class="w-full"
            type="number"
            label="Operator Sayısı"
            v-model="requestModel.OPRTSAYI"
          />
        </div>
        <div class="vx-col w-full lg:w-3/12 mt-2">
          <vs-button
            color="danger"
            icon="icon-print"
            icon-pack="feather"
            class="w-full mt-5"
            @click="vardiyaBaslatBitir()"
            >Vardiya Başlat
          </vs-button>
        </div>
      </div>
    </vs-popup>

    <vs-popup
      style="z-index: 50 !important"
      class="holamundo"
      title="Duruş Seçim"
      :active.sync="durusPop"
    >
      <div class="vx-row mb-2">
        <div class="vx-col w-full">
          <label for="">Açıklama</label>
          <vs-textarea height="120px" placeholder="" v-model="durusAciklama" />
        </div>
      </div>
      <div class="vx-row mb-5">
        <div class="vx-col w-full">
          <div class="grid grid-cols-4 gap-2">
            <div v-for="(item, index) in durusTipleri" :key="index">
              <vs-button
                style="height: 90px"
                color="danger"
                class="w-full"
                @click="sendDurus(item)"
              >
                {{ item.AD }}
              </vs-button>
            </div>
          </div>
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
import { BTabs, BTab, BButton } from "bootstrap-vue";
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
      pageSizes: [50, 100, 200, 500],
      dataSource: new DataSource({
        store: new ArrayStore({
          data: null,
          key: "ID",
        }),
      }),
      user: null,
      barcodeCode: "",
      requestModel: {
        SAYAC: "",
        TEZGAHKOD: "",
        TEZGAHAD: "",
        PERSKOD: "",
        PERSAD: "",
        VARD: "",
        VARDAD: "",
        OPRTSAYI: 0,
        MPSSAYI: 0,
        DURUM: "",
        STATU: "",
        ALTID: 0,
        VRDID: 0,
      },

      operatorPop: false,
      operatorPopVardiya: false,
      //
      durusTipleri: [],
      durusPop: false,
      durusAciklama: "",
      durusSatir: null,
      //
      vardiyaSatir: null,
    };
  },
  created() {
    this.duruslariGetir();
    this.user = JSON.parse(localStorage.getItem("UserData"));
  },
  methods: {
    //

    // Aktivite Methodları
    async isEmriBaslatBitir() {
      if (this.requestModel.DURUM == "VS" || this.requestModel.DURUM == "DB") {
        return;
      }
      if (this.requestModel.OPRTSAYI == 0) {
        this.operatorPop = true;
        return;
      } else {
        this.operatorPop = false;
      }
      if (this.requestModel.TEZGAHKOD == "") {
        this.$vs.notify({
          title: "Hata",
          text: "Tezgah Bilgisi Boş Olamaz..!",
          color: "danger",
          position: "top-center",
        });
        return;
      }
      if (this.requestModel.PERSKOD == "") {
        this.$vs.notify({
          title: "Hata",
          text: "Personel Bilgisi Boş Olamaz..!",
          color: "danger",
          position: "top-center",
        });
        return;
      }
      if (this.requestModel.VARD == "") {
        this.$vs.notify({
          title: "Hata",
          text: "Vardiya Bilgisi Boş Olamaz..!",
          color: "danger",
          position: "top-center",
        });
        return;
      }
      if (this.requestModel.OPRTSAYI == "") {
        this.$vs.notify({
          title: "Hata",
          text: "Operator Sayısı Boş Olamaz..!",
          color: "danger",
          position: "top-center",
        });
        return;
      }

      var satirlar = this.dataSource.store()._array;
      var durusKontrol = satirlar.filter((x) => x.SONDURUSRT == "DB");
      if (durusKontrol.length > 0) {
        this.$vs.notify({
          title: "Hata",
          text: "Önce duruşları bitirmelisiniz..!",
          color: "danger",
          position: "top-center",
        });
        return;
      }

      // iş emri bitirebilme durumuna göre if koyulacak ??

      var tezgahAktifJob = await this.getRunWork(this.requestModel.TEZGAHKOD);
      if (tezgahAktifJob.length > 0) {
        this.$vs.dialog({
          type: "confirm",
          color: "danger",
          title: `İş Emri Bitir`,
          text: "İş Emirlerini Bitirmek İstediğinizden Emin misiniz ?",
          acceptText: "Bitir",
          cancelText: "İptal",
          accept: async () => {
            this.$vs.loading();
            var req = {
              queryKey: "Uts1IsEmriBitir",
              args: [
                {
                  key: "@ALTID",
                  value: this.requestModel.ALTID.toString(),
                },
                {
                  key: "@VRDID",
                  value: this.requestModel.VRDID.toString(),
                },
                {
                  key: "@TEZGAH",
                  value: this.requestModel.TEZGAHKOD,
                },
                {
                  key: "@VARDIYAKOD",
                  value: this.requestModel.VARD,
                },
                {
                  key: "@OPERATORKOD",
                  value: this.requestModel.PERSKOD,
                },
                {
                  key: "@OPERATORSAYISI",
                  value: this.requestModel.OPRTSAYI.toString(),
                },

                {
                  key: "@MPSNO",
                  value: satirlar[0].EVRAKNO,
                },
                {
                  key: "@JOBNO",
                  value: satirlar[0].JOBNO,
                },
                {
                  key: "@ERPUSER",
                  value: this.user.erpUserName,
                },
                {
                  key: "@MPSSAYI",
                  value: this.requestModel.MPSSAYI.toString(),
                },
                {
                  key: "@GROUPID",
                  value: this.requestModel.SAYAC.toString(),
                },
              ],
            };

            this.$http
              .post("v1/Dynamic/GetAllWithParams", req)
              .then(async (response) => {
                if (response.status == 200) {
                  await this.ekranTemizle();
                  this.$vs.loading.close();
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
          },
        });
      } else {
        this.$vs.dialog({
          type: "confirm",
          color: "success",
          title: `İş Emri Başlat`,
          text: "İş Emirlerini Başlatmak İstediğinizden Emin misiniz ?",
          acceptText: "Başlat",
          cancelText: "İptal",
          accept: async () => {
            this.$vs.loading();
            var satirlar = this.dataSource.store()._array;
            var syc = await this.sayac();
            this.requestModel.SAYAC = syc.toString();

            var req = {
              queryKey: "Uts1IsemriBaslat",
              args: [
                {
                  key: "@SAYAC",
                  value: this.requestModel.SAYAC,
                },
                {
                  key: "@VARDIYAKOD",
                  value: this.requestModel.VARD,
                },
                {
                  key: "@ILKISEMRI",
                  value: satirlar[0].EVRAKNO.toString().padStart(10, " "),
                },
                {
                  key: "@ILKISJOBNO",
                  value: satirlar[0].JOBNO.toString().padStart(16, " "),
                },
                {
                  key: "@TEZGAH",
                  value: this.requestModel.TEZGAHKOD,
                },
                {
                  key: "@OPERASYONKOD",
                  value: satirlar[0].OPKOD.trim(),
                },
                {
                  key: "@OPERATORKOD",
                  value: this.requestModel.PERSKOD,
                },
                {
                  key: "@ERPUSER",
                  value: this.user.erpUserName,
                },
                {
                  key: "@OPERATORSAYISI",
                  value: this.requestModel.OPRTSAYI.toString(),
                },
                {
                  key: "@SATIRSAYISI",
                  value: satirlar.length.toString(),
                },
                {
                  key: "@SATIRLAR",
                  value: JSON.stringify(satirlar),
                },
              ],
            };

            this.$http
              .post("v1/Dynamic/GetAllWithParams", req)
              .then(async (response) => {
                if (response.status == 200) {
                  var tezgahAktifJob = await this.getRunWork(
                    this.requestModel.TEZGAHKOD
                  );
                  var tezgahSatirlar = await this.getWorkRows(
                    this.requestModel.TEZGAHKOD
                  );
                  await this.ekranTemizle();

                  this.dataSource = new DataSource({
                    store: new ArrayStore({
                      data: null,
                      key: "ID",
                    }),
                  });

                  this.requestModel = {
                    PERSKOD: "",
                    PERSAD: "",
                    VARD: "",
                    VARDAD: "",
                    OPRTSAYI: 0,
                    MPSSAYI: 0,
                    DURUM: "",
                    STATU: "",
                    ALTID: 0,
                    VRDID: 0,
                  };

                  if (tezgahAktifJob.length > 0) {
                    this.requestModel = {
                      SAYAC: tezgahAktifJob[0].GROUPID,
                      TEZGAHKOD: tezgahAktifJob[0].TEZGAH,
                      TEZGAHAD: tezgahAktifJob[0].TEZGAHAD,
                      PERSKOD: tezgahAktifJob[0].OPERATOR,
                      PERSAD: tezgahAktifJob[0].OPRTAD,
                      VARD: tezgahAktifJob[0].VARDIYA,
                      VARDAD: "",
                      OPRTSAYI: tezgahAktifJob[0].OPRTSAYI,
                      MPSSAYI: tezgahAktifJob[0].MPSSAYI,
                      DURUM: tezgahAktifJob[0].SONRT,
                      STATU: "",
                      ALTID: tezgahAktifJob[0].ALTID,
                      VRDID: tezgahAktifJob[0].VRDID,
                    };
                    if (tezgahSatirlar.length > 0) {
                      tezgahSatirlar.forEach((or) => {
                        or.BAKIYE = or.TOPLAM - (or.TOPURT + or.TOPFIRE);
                        this.dataSource
                          .store()
                          .insert(or)
                          .then(() => this.dataSource.reload());
                      });
                    }
                    this.getForStatus(this.requestModel.DURUM);
                    this.$vs.loading.close();
                  }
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
          },
        });
      }
    },

    async uretimGiris() {
      if (this.requestModel.TEZGAHKOD == "") {
        this.$vs.notify({
          title: "Hata",
          text: "Tezgah Bilgisi Boş Olamaz..!",
          color: "danger",
          position: "top-center",
        });
        return;
      }
      if (this.requestModel.PERSKOD == "") {
        this.$vs.notify({
          title: "Hata",
          text: "Personel Bilgisi Boş Olamaz..!",
          color: "danger",
          position: "top-center",
        });
        return;
      }
      if (this.requestModel.VARD == "") {
        this.$vs.notify({
          title: "Hata",
          text: "Vardiya Bilgisi Boş Olamaz..!",
          color: "danger",
          position: "top-center",
        });
        return;
      }
    },
    async uretimFireRapor() {
      if (this.requestModel.TEZGAHKOD == "") {
        this.$vs.notify({
          title: "Hata",
          text: "Tezgah Bilgisi Boş Olamaz..!",
          color: "danger",
          position: "top-center",
        });
        return;
      }
      if (this.requestModel.PERSKOD == "") {
        this.$vs.notify({
          title: "Hata",
          text: "Personel Bilgisi Boş Olamaz..!",
          color: "danger",
          position: "top-center",
        });
        return;
      }
      if (this.requestModel.VARD == "") {
        this.$vs.notify({
          title: "Hata",
          text: "Vardiya Bilgisi Boş Olamaz..!",
          color: "danger",
          position: "top-center",
        });
        return;
      }
    },
    // VARDIYA BASLANGIC
    async vardiyaBaslatBitir() {
      if (this.requestModel.TEZGAHKOD == "") {
        this.$vs.notify({
          title: "Hata",
          text: "Tezgah Bilgisi Boş Olamaz..!",
          color: "danger",
          position: "top-center",
        });
        return;
      }
      if (this.requestModel.PERSKOD == "") {
        this.$vs.notify({
          title: "Hata",
          text: "Personel Bilgisi Boş Olamaz..!",
          color: "danger",
          position: "top-center",
        });
        return;
      }
      if (this.requestModel.VARD == "") {
        this.$vs.notify({
          title: "Hata",
          text: "Vardiya Bilgisi Boş Olamaz..!",
          color: "danger",
          position: "top-center",
        });
        return;
      }
      if (this.requestModel.OPRTSAYI == 0) {
        this.operatorPopVardiya = true;
        return;
      } else {
        this.operatorPopVardiya = false;
      }
      this.vardiyaSatir = null;

      var satirlar = this.dataSource.store()._array;
      if (satirlar.length > 0) {
        this.vardiyaSatir = satirlar[0];
        if (this.requestModel.DURUM != "VS") {
          this.vardiyaBitir();
        } else if (this.requestModel.DURUM == "VS") {
          this.vardiyaBasla();
        }
      }
    },
    async vardiyaBitir() {
      this.$vs.dialog({
        type: "confirm",
        color: "danger",
        title: `Vardiya Bitir`,
        text: "Vardiya Bitirmek İstediğinizden Emin misiniz ?",
        acceptText: "Bitir",
        cancelText: "İptal",
        accept: async () => {
          var req = {
            queryKey: "Uts1VardiyaBitir",
            args: [
              {
                key: "@VARDIYAKOD",
                value: this.requestModel.VARD,
              },
              {
                key: "@MPSNO",
                value: this.vardiyaSatir.EVRAKNO,
              },
              {
                key: "@JOBNO",
                value: this.vardiyaSatir.JOBNO,
              },
              {
                key: "@TEZGAH",
                value: this.requestModel.TEZGAHKOD,
              },
              {
                key: "@ALTID",
                value: this.requestModel.ALTID.toString(),
              },
              {
                key: "@GROUPID",
                value: this.requestModel.SAYAC.toString(),
              },
              {
                key: "@VRDID",
                value: this.requestModel.VRDID.toString(),
              },
              {
                key: "@ERPUSER",
                value: this.user.erpUserName,
              },
              {
                key: "@OPERATORSAYISI",
                value: this.requestModel.OPRTSAYI.toString(),
              },
              {
                key: "@MPSSAYI",
                value: this.requestModel.MPSSAYI.toString(),
              },
              {
                key: "@OPERATORKOD",
                value: this.requestModel.PERSKOD,
              },
            ],
          };

          this.$http
            .post("v1/Dynamic/GetAllWithParams", req)
            .then(async (response) => {
              if (response.status == 200) {
                var tezgahAktifJob = await this.getRunWork(
                  this.requestModel.TEZGAHKOD
                );
                var tezgahSatirlar = await this.getWorkRows(
                  this.requestModel.TEZGAHKOD
                );
                await this.ekranTemizle();

                this.dataSource = new DataSource({
                  store: new ArrayStore({
                    data: null,
                    key: "ID",
                  }),
                });

                this.requestModel = {
                  TEZGAHKOD: "",
                  TEZGAHAD: "",
                  PERSKOD: "",
                  PERSAD: "",
                  VARD: "",
                  VARDAD: "",
                  OPRTSAYI: 0,
                  MPSSAYI: 0,
                  DURUM: "",
                  STATU: "",
                  ALTID: 0,
                  VRDID: 0,
                };

                if (tezgahAktifJob.length > 0) {
                  this.requestModel = {
                    SAYAC: tezgahAktifJob[0].GROUPID,
                    TEZGAHKOD: tezgahAktifJob[0].TEZGAH,
                    TEZGAHAD: tezgahAktifJob[0].TEZGAHAD,
                    PERSKOD: tezgahAktifJob[0].OPERATOR,
                    PERSAD: tezgahAktifJob[0].OPRTAD,
                    VARD: tezgahAktifJob[0].VARDIYA,
                    VARDAD: "",
                    OPRTSAYI: tezgahAktifJob[0].OPRTSAYI,
                    MPSSAYI: tezgahAktifJob[0].MPSSAYI,
                    DURUM: tezgahAktifJob[0].SONRT,
                    STATU: "",
                    ALTID: tezgahAktifJob[0].ALTID,
                    VRDID: tezgahAktifJob[0].VRDID,
                  };
                  if (tezgahSatirlar.length > 0) {
                    tezgahSatirlar.forEach((or) => {
                      or.BAKIYE = or.TOPLAM - (or.TOPURT + or.TOPFIRE);
                      this.dataSource
                        .store()
                        .insert(or)
                        .then(() => this.dataSource.reload());
                    });
                  }
                  this.getForStatus(this.requestModel.DURUM);
                  this.$vs.loading.close();
                }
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
        },
      });
    },
    async vardiyaBasla() {
      this.$vs.dialog({
        type: "confirm",
        color: "success",
        title: `Vardiya Basla`,
        text: "Vardiya Başlamak İstediğinizden Emin misiniz ?",
        acceptText: "Bitir",
        cancelText: "İptal",
        accept: async () => {
          var req = {
            queryKey: "Uts1VardiyaBasla",
            args: [
              {
                key: "@VARDIYAKOD",
                value: this.requestModel.VARD,
              },
              {
                key: "@MPSNO",
                value: this.vardiyaSatir.EVRAKNO,
              },
              {
                key: "@JOBNO",
                value: this.vardiyaSatir.JOBNO,
              },
              {
                key: "@TEZGAH",
                value: this.requestModel.TEZGAHKOD,
              },
              {
                key: "@ALTID",
                value: this.requestModel.ALTID.toString(),
              },
              {
                key: "@GROUPID",
                value: this.requestModel.SAYAC.toString(),
              },
              {
                key: "@ERPUSER",
                value: this.user.erpUserName,
              },
              {
                key: "@OPERATORSAYISI",
                value: this.requestModel.OPRTSAYI.toString(),
              },
              {
                key: "@MPSSAYI",
                value: this.requestModel.MPSSAYI.toString(),
              },
              {
                key: "@OPERATORKOD",
                value: this.requestModel.PERSKOD,
              },
            ],
          };

          this.$http
            .post("v1/Dynamic/GetAllWithParams", req)
            .then(async (response) => {
              if (response.status == 200) {
                var tezgahAktifJob = await this.getRunWork(
                  this.requestModel.TEZGAHKOD
                );
                var tezgahSatirlar = await this.getWorkRows(
                  this.requestModel.TEZGAHKOD
                );
                console.log("Evrak Bilgisi", tezgahAktifJob);
                console.log("Satır Bilgisi", tezgahSatirlar);
                await this.ekranTemizle();

                this.dataSource = new DataSource({
                  store: new ArrayStore({
                    data: null,
                    key: "ID",
                  }),
                });

                this.requestModel = {
                  TEZGAHKOD: "",
                  TEZGAHAD: "",
                  PERSKOD: "",
                  PERSAD: "",
                  VARD: "",
                  VARDAD: "",
                  OPRTSAYI: 0,
                  MPSSAYI: 0,
                  DURUM: "",
                  STATU: "",
                  ALTID: 0,
                  VRDID: 0,
                };

                if (tezgahAktifJob.length > 0) {
                  this.requestModel = {
                    SAYAC: tezgahAktifJob[0].GROUPID,
                    TEZGAHKOD: tezgahAktifJob[0].TEZGAH,
                    TEZGAHAD: tezgahAktifJob[0].TEZGAHAD,
                    PERSKOD: tezgahAktifJob[0].OPERATOR,
                    PERSAD: tezgahAktifJob[0].OPRTAD,
                    VARD: tezgahAktifJob[0].VARDIYA,
                    VARDAD: "",
                    OPRTSAYI: tezgahAktifJob[0].OPRTSAYI,
                    MPSSAYI: tezgahAktifJob[0].MPSSAYI,
                    DURUM: tezgahAktifJob[0].SONRT,
                    STATU: "",
                    ALTID: tezgahAktifJob[0].ALTID,
                    VRDID: tezgahAktifJob[0].VRDID,
                  };
                  if (tezgahSatirlar.length > 0) {
                    tezgahSatirlar.forEach((or) => {
                      or.BAKIYE = or.TOPLAM - (or.TOPURT + or.TOPFIRE);
                      this.dataSource
                        .store()
                        .insert(or)
                        .then(() => this.dataSource.reload());
                    });
                  }
                  this.getForStatus(this.requestModel.DURUM);
                  this.$vs.loading.close();
                }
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
        },
      });
    },
    // VARDİYA BITIS
    // DURUS BASLANGIC
    async sendDurus(item) {
      if (item.ACIKLAMA == "VAR" && this.durusAciklama == "") {
        this.$vs.notify({
          title: "Uyarı",
          text: "Lütfen açıklama girişi yapınız..!",
          color: "warning",
          position: "top-center",
        });
        return;
      }

      this.$vs.dialog({
        type: "confirm",
        color: "success",
        title: `Duruş Başlat`,
        text: "Duruş Başlatmak İstediğinizden Emin misiniz ?",
        acceptText: "Başlat",
        cancelText: "İptal",
        accept: async () => {
          var req = {
            queryKey: "Uts1DurusBaslat",
            args: [
              {
                key: "@VARDIYAKOD",
                value: this.requestModel.VARD,
              },
              {
                key: "@MPSNO",
                value: this.durusSatir.EVRAKNO,
              },
              {
                key: "@JOBNO",
                value: this.durusSatir.JOBNO,
              },
              {
                key: "@TEZGAH",
                value: this.requestModel.TEZGAHKOD,
              },
              {
                key: "@OPERASYON",
                value: "",
              },
              {
                key: "@DURMASEBEBI",
                value: item.KOD,
              },
              {
                key: "@ALTID",
                value: this.durusSatir.ALTID.toString(),
              },
              {
                key: "@GROUPID",
                value: this.durusSatir.GROUPID.toString(),
              },
              {
                key: "@VRDID",
                value: this.requestModel.VRDID.toString(),
              },
              {
                key: "@DURUSACIKLAMA",
                value: this.durusAciklama,
              },
              {
                key: "@ERPUSER",
                value: this.user.erpUserName,
              },
              {
                key: "@OPERATORSAYISI",
                value: this.requestModel.OPRTSAYI.toString(),
              },
              {
                key: "@MPSSAYI",
                value: this.requestModel.MPSSAYI.toString(),
              },
              {
                key: "@OPERATORKOD",
                value: this.requestModel.PERSKOD,
              },
            ],
          };

          this.$http
            .post("v1/Dynamic/GetAllWithParams", req)
            .then((response) => {
              if (response.status == 200) {
                var satir = JSON.parse(response.data.data.dataJson);
                this.durusSatir.DURUSID = satir[0].DURUSID;
                this.durusSatir.SONDURUSRT = "DB";
                this.durusPop = false;
                this.dataSource.reload();
                this.$vs.loading.close();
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
        },
      });
    },
    async sendDurusBitir() {
      this.$vs.dialog({
        type: "confirm",
        color: "success",
        title: `Duruş Başlat`,
        text: "Duruş Bitirmek İstediğinizden Emin misiniz ?",
        acceptText: "Bitir",
        cancelText: "İptal",
        accept: async () => {
          var req = {
            queryKey: "Uts1DurusBitir",
            args: [
              {
                key: "@VARDIYAKOD",
                value: this.requestModel.VARD,
              },
              {
                key: "@MPSNO",
                value: this.durusSatir.EVRAKNO,
              },
              {
                key: "@JOBNO",
                value: this.durusSatir.JOBNO,
              },
              {
                key: "@TEZGAH",
                value: this.requestModel.TEZGAHKOD,
              },
              {
                key: "@OPERASYON",
                value: "",
              },
              {
                key: "@DURUSID",
                value: this.durusSatir.DURUSID.toString(),
              },
              {
                key: "@DURMASEBEBI",
                value: this.durusSatir.DURMA_SEBEBI,
              },
              {
                key: "@ALTID",
                value: this.durusSatir.ALTID.toString(),
              },
              {
                key: "@GROUPID",
                value: this.durusSatir.GROUPID.toString(),
              },
              {
                key: "@VRDID",
                value: this.requestModel.VRDID.toString(),
              },
              {
                key: "@ERPUSER",
                value: this.user.erpUserName,
              },
              {
                key: "@OPERATORSAYISI",
                value: this.requestModel.OPRTSAYI.toString(),
              },
              {
                key: "@MPSSAYI",
                value: this.requestModel.MPSSAYI.toString(),
              },
              {
                key: "@OPERATORKOD",
                value: this.requestModel.PERSKOD,
              },
            ],
          };

          this.$http
            .post("v1/Dynamic/GetAllWithParams", req)
            .then((response) => {
              if (response.status == 200) {
                var satir = JSON.parse(response.data.data.dataJson);
                this.durusSatir.DURUSID = satir[0].DURUSID;
                this.durusSatir.SONDURUSRT = "DS";
                this.dataSource.reload();
                this.$vs.loading.close();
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
        },
      });
    },
    // buraya gelip başlangıç mı bitiş mi onu ayırıyorum..
    async rowChangeStatu(item, statu) {
      this.durusSatir = item;
      this.kriterler1 = {
        metin1: item.EVRAKNO,
        metin2: this.requestModel.TEZGAHKOD,
        queryKey: "Uts1DurumOnKontrol",
      };
      await this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then(async (response) => {
          this.$vs.loading.close();
          if (response.status == 200) {
            var satirlar = JSON.parse(response.data.data.dataJson);

            // Burada kontrol ettim ve daha hiç kayıt yok yani durum hiç değişmemiş.
            if (satirlar.length == 0) {
              if (statu == "DURUSBASLA") {
                this.durusAciklama = "";
                this.durusPop = true;
              } else if (statu == "DURUSSONLANDIR") {
                this.sendDurusBitir();
              }
            } else {
              var durumID = satirlar[0].SON_DURUM_ID;
              if (durumID == item.DURUSID) {
                if (statu == "DURUSBASLA") {
                  this.durusAciklama = "";
                  this.durusPop = true;
                } else if (statu == "DURUSSONLANDIR") {
                  this.sendDurusBitir();
                }
              } else {
                this.$vs.notify({
                  title: "Uyarı",
                  text: "İş Emrinde Değişiklik Yapılmış Satırlar Güncelleniyor..!",
                  color: "Warning",
                  position: "top-center",
                });
                this.dataSource = new DataSource({
                  store: new ArrayStore({
                    data: null,
                    key: "ID",
                  }),
                });
                var tezgahSatirlar = await this.getWorkRows(
                  this.requestModel.TEZGAHKOD
                );
                if (tezgahSatirlar.length > 0) {
                  tezgahSatirlar.forEach((or) => {
                    or.BAKIYE = or.TOPLAM - (or.TOPURT + or.TOPFIRE);
                    this.dataSource
                      .store()
                      .insert(or)
                      .then(() => this.dataSource.reload());
                  });
                }
                return;
              }
            }
          }
        })
        .catch((error) => {
          this.$vs.loading.close();
          this.$vs.notify({
            title: "Hata",
            text: error.response.data.Message,
            color: "red",
            position: "top-center",
          });
        });
    },
    // DURUS BITIS

    // Sorgulama istekleri Altta
    async listele() {
      try {
        this.$vs.loading();
        var tezgahBilgileri = await this.selectTezgah(this.barcodeCode);
        var tezgahDurumu = await this.selectStatu(this.barcodeCode);

        if (tezgahBilgileri.length > 0) {
          if (tezgahDurumu.length > 0) {
            var tezgahAktifJob = await this.getRunWork(this.barcodeCode);
            var tezgahSatirlar = await this.getWorkRows(this.barcodeCode);
            await this.ekranTemizle();

            if (tezgahAktifJob.length > 0) {
              this.requestModel = {
                SAYAC: tezgahAktifJob[0].GROUPID,
                TEZGAHKOD: tezgahAktifJob[0].TEZGAH,
                TEZGAHAD: tezgahAktifJob[0].TEZGAHAD,
                PERSKOD: tezgahAktifJob[0].OPERATOR,
                PERSAD: tezgahAktifJob[0].OPRTAD,
                VARD: tezgahAktifJob[0].VARDIYA,
                VARDAD: "",
                OPRTSAYI: tezgahAktifJob[0].OPRTSAYI,
                MPSSAYI: tezgahAktifJob[0].MPSSAYI,
                DURUM: tezgahAktifJob[0].SONRT,
                STATU: tezgahAktifJob[0].STATU,
                ALTID: tezgahAktifJob[0].ALTID,
                VRDID: tezgahAktifJob[0].VRDID,
              };
              if (tezgahSatirlar.length > 0) {
                tezgahSatirlar.forEach((or) => {
                  or.BAKIYE = or.TOPLAM - (or.TOPURT + or.TOPFIRE);
                  this.dataSource
                    .store()
                    .insert(or)
                    .then(() => this.dataSource.reload());
                });
              }
              this.getForStatus(this.requestModel.DURUM);

              console.log("Evrak Bilgileri", this.requestModel);
              console.log("Satır Bilgileri", this.dataSource.store()._array);
              // Eğer Durum "VS" Operator ve Vardiya alanı boş olacak...! Adam vardiyayı okutup tekrar vardiya başlatacak..
              if (this.requestModel.DURUM == "VS") {
                this.requestModel.VARDIYA = "";
                this.requestModel.VARD = "";
                this.requestModel.PERSKOD = "";
                this.requestModel.PERSAD = "";
                this.requestModel.VRDID = 0;
              }
            }
          } else {
            this.dataSource = new DataSource({
              store: new ArrayStore({
                data: null,
                key: "ID",
              }),
            });

            this.requestModel = {
              TEZGAHKOD: "",
              TEZGAHAD: "",
              PERSKOD: "",
              PERSAD: "",
              VARD: "",
              VARDAD: "",
              OPRTSAYI: 0,
              MPSSAYI: 0,
              DURUM: "",
              STATU: "",
              ALTID: 0,
              VRDID: 0,
            };
            this.requestModel.TEZGAHKOD = tezgahBilgileri[0].KOD;
            this.requestModel.TEZGAHAD = tezgahBilgileri[0].AD;
          }
        }

        // Burada bir üretim oluştururken satır ekleme mevcut aksi halde satır eklemeye durum herhangi bir şekilde dolu ise izin vermem
        var mpsBilgileri = await this.selectMPS(this.barcodeCode);
        if (mpsBilgileri.length > 0) {
          if (this.requestModel.DURUM == "") {
            if (this.requestModel.TEZGAHKOD != "") {
              if (mpsBilgileri[0].ACIK_KAPALI == "K") {
                this.$vs.notify({
                  title: "Hata",
                  text: "Kapalı İş Emrini Okutamazsınız..!",
                  color: "danger",
                  position: "top-center",
                });
              } else {
                var satirlar = this.dataSource.store()._array;

                if (satirlar.length > 0) {
                  var satir = satirlar.filter(
                    (s) => s.EVRAKNO == this.barcodeCode
                  );

                  if (satir.length == 0) {
                    await this.operasyonKontrol(
                      this.barcodeCode,
                      this.requestModel.TEZGAHKOD
                    );
                  } else {
                    this.$vs.notify({
                      title: "Hata",
                      text: "İş Emri Zaten Mevcut...!!",
                      color: "danger",
                      position: "top-center",
                    });
                  }
                } else {
                  await this.operasyonKontrol(
                    this.barcodeCode,
                    this.requestModel.TEZGAHKOD
                  );
                }
              }
            } else {
              this.$vs.notify({
                title: "Uyarı",
                text: "Önce Tezgah Okutmanız Gerekiyor...!",
                color: "danger",
                position: "top-center",
              });
            }
          } else {
            this.$vs.notify({
              title: "Hata",
              text: "Sonradan İş Emri Ekleyemezsiniz..!",
              color: "danger",
              position: "top-center",
            });
          }
        }

        var vardiyaBilgileri = await this.selectVardiya(this.barcodeCode);
        if (vardiyaBilgileri.length > 0) {
          this.requestModel.VARD = vardiyaBilgileri[0].KOD;
          this.requestModel.VARDAD = vardiyaBilgileri[0].AD;
        }

        var personelBilgileri = await this.selectPersonel(this.barcodeCode);
        if (personelBilgileri.length > 0) {
          this.requestModel.PERSKOD = personelBilgileri[0].KOD;
          this.requestModel.PERSAD = personelBilgileri[0].AD;
        }

        this.barcodeCode = "";
        this.$vs.loading.close();
      } catch (error) {
        this.$vs.loading.close();
        console.log(error);
      }
    },
    async getWorkRows(barcodeCode) {
      this.kriterler1 = {
        metin1: barcodeCode,
        queryKey: "Uts1CalisanMpslerGetir",
      };
      var response = await this.$http.post(
        "v1/Dynamic/GetQueryReplaceData",
        this.kriterler1
      );
      var sorguSonucu = JSON.parse(response.data.data.dataJson);

      return sorguSonucu;
    },
    async getRunWork(barcodeCode) {
      this.kriterler1 = {
        metin1: barcodeCode,
        queryKey: "Uts1CalisanIsiGetir",
      };
      var response = await this.$http.post(
        "v1/Dynamic/GetQueryReplaceData",
        this.kriterler1
      );
      var sorguSonucu = JSON.parse(response.data.data.dataJson);

      return sorguSonucu;
    },
    async selectStatu(barcodeCode) {
      this.kriterler1 = {
        metin1: barcodeCode,
        queryKey: "Uts1TezgahCalismaKontrol",
      };
      var response = await this.$http.post(
        "v1/Dynamic/GetQueryReplaceData",
        this.kriterler1
      );
      var sorguSonucu = JSON.parse(response.data.data.dataJson);

      return sorguSonucu;
    },
    async selectPersonel(barcodeCode) {
      this.kriterler1 = {
        metin1: barcodeCode,
        queryKey: "Uts1PersonelKontrol",
      };
      var response = await this.$http.post(
        "v1/Dynamic/GetQueryReplaceData",
        this.kriterler1
      );
      var sorguSonucu = JSON.parse(response.data.data.dataJson);

      return sorguSonucu;
    },
    async selectVardiya(barcodeCode) {
      this.kriterler1 = {
        metin1: barcodeCode,
        queryKey: "Uts1VardiyaKontrol",
      };
      var response = await this.$http.post(
        "v1/Dynamic/GetQueryReplaceData",
        this.kriterler1
      );
      var sorguSonucu = JSON.parse(response.data.data.dataJson);

      return sorguSonucu;
    },
    async selectTezgah(barcodeCode) {
      this.kriterler1 = {
        metin1: barcodeCode,
        queryKey: "Uts1TezgahKontrol",
      };
      var response = await this.$http.post(
        "v1/Dynamic/GetQueryReplaceData",
        this.kriterler1
      );
      var sorguSonucu = JSON.parse(response.data.data.dataJson);

      return sorguSonucu;
    },
    async selectMPS(barcodeCode) {
      this.kriterler1 = {
        metin1: barcodeCode,
        queryKey: "Uts1MpsKontrol",
      };
      var response = await this.$http.post(
        "v1/Dynamic/GetQueryReplaceData",
        this.kriterler1
      );
      var sorguSonucu = JSON.parse(response.data.data.dataJson);

      return sorguSonucu;
    },
    async operasyonKontrol(barcodeCode, tezgah) {
      this.kriterler1 = {
        metin1: barcodeCode,
        metin2: tezgah,
        queryKey: "Uts1GetMpstTable",
      };
      this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then((response) => {
          var satirlar = JSON.parse(response.data.data.dataJson);

          satirlar.forEach((or) => {
            or.BAKIYE = or.TOPLAM - (or.TOPURT + or.TOPFIRE);
            this.dataSource
              .store()
              .insert(or)
              .then(() => this.dataSource.reload());
          });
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
    },
    async duruslariGetir() {
      this.kriterler1 = {
        queryKey: "Uts1DurusListesi",
      };
      var response = await this.$http.post(
        "v1/Dynamic/GetQueryReplaceData",
        this.kriterler1
      );
      this.durusTipleri = JSON.parse(response.data.data.dataJson);
    },
    //

    async ekranTemizle() {
      this.dataSource = new DataSource({
        store: new ArrayStore({
          data: null,
          key: "ID",
        }),
      });
      this.barcodeCode = "";
      this.requestModel = {
        SAYAC: "",
        TEZGAHKOD: "",
        TEZGAHAD: "",
        PERSKOD: "",
        PERSAD: "",
        VARD: "",
        VARDAD: "",
        OPRTSAYI: 0,
        MPSSAYI: 0,
        DURUM: "",
        STATU: "",
        ALTID: 0,
        VRDID: 0,
      };
      this.durusAciklama = "";
      this.durusSatir = null;
      this.vardiyaSatir = null;
    },
    async sayac() {
      var response = await this.$http.get(
        "Sayac/Generate?count=1&name=UTSSAYAC"
      );
      return response.data[0];
    },

    // Dinamik CSS için methodlar
    getBorderColor(durum) {
      switch (durum) {
        case "OB":
          return "#3FCD7E";
        case "DB":
          return "#db4747";
        case "VS":
          return "#9A32CD";
        case "VB":
          return "#3FCD7E";
        default:
          return "#fff";
      }
    },
    getForStatus(status) {
      switch (status) {
        case "OB":
          return (this.requestModel.STATU = "Çalışma Devam Ediyor");
        case "VB":
          return (this.requestModel.STATU = "Çalışma Devam Ediyor");
        case "VS":
          return (this.requestModel.STATU = "Vardiya Bitti"); // mor çerçeve Operator ve Vardiya alanı boş olacak...! Adam vardiyayı okutup tekrar vardiya başlatacak..

        default:
          return (this.requestModel.STATU = ""); // Diğer durumlar için sınıf eklenmez
      }
    },
    onRowPrepared(e) {
      if (e.rowType === "data") {
        // Örnek: status alanına göre renk belirleme
        if (e.data.SONDURUSRT === "") {
          e.rowElement.style.backgroundColor = "#d4edda"; //d4edda
        } else if (e.data.SONDURUSRT === "DS") {
          e.rowElement.style.backgroundColor = "#69D99B"; // Kırmızı
        } else if (e.data.SONDURUSRT === "DB") {
          e.rowElement.style.backgroundColor = "#f8d7da";
        }
      }

      if (this.requestModel.DURUM == "VS") {
        e.rowElement.style.backgroundColor = "#FFFFE1";
      }
    },
  },
};
</script>

<style></style>
