<template>
  <div class="vx-row mt-3">
    <div class="vx-col w-full">
      <b-tabs>
        <!-- TAB 1 -->
        <b-tab :title="$t('kalitePlani.tabs.controlPlan')">
          <!-- ÜST FORM -->
          <div class="vx-row mb-4">
            <div class="vx-col w-full lg:w-6/12">
              <div class="vx-row">
                <div class="vx-col w-full lg:w-8/12">
                  <small>{{ $t("kalitePlani.labels.controlType") }}</small>
                  <vs-select
                    class="w-full"
                    autocomplete
                    v-model="form.kontrolTuru"
                    :options="kontrolTurleri"
                  >
                    <vs-select-item
                      :key="index"
                      :value="item.KOD"
                      :text="item.KOD"
                      v-for="(item, index) in kontrolTurleri"
                    />
                  </vs-select>
                </div>
                <div class="vx-col w-full lg:w-4/12">
                  <div class="vx-row">
                    <div class="mt-6 pt-2">
                      <h5>
                        {{ $t("kalitePlani.labels.sheetNoPrefix") }}
                        {{ form.foyNo }}
                      </h5>
                    </div>
                  </div>
                </div>
              </div>
              <div class="vx-row">
                <div class="vx-col w-full lg:w-8/12">
                  <small>{{ $t("kalitePlani.labels.inspector") }}</small>

                  <v-select
                    class="w-full"
                    label="KOD"
                    :filterable="false"
                    :options="kontrolEdenler"
                    v-model="form.kontrolEden"
                    :reduce="(item) => item.KOD"
                    :getOptionLabel="(kontrolEdenler) => kontrolEdenler.KOD"
                    @search="onSearch"
                  >
                    <template slot="no-options">Ara..</template>

                    <template slot="option" slot-scope="option">
                      <div class="d-center">
                        {{ option.KOD }} - {{ option.AD }}
                      </div>
                    </template>

                    <template slot="selected-option" slot-scope="option">
                      <div class="selected d-center">
                        {{ option.KOD }} - {{ option.AD }}
                      </div>
                    </template>
                  </v-select>
                </div>
                <div class="vx-col w-full lg:w-4/12">
                  <vs-button
                    color="danger"
                    class="w-full mt-6"
                    @click="temizle()"
                  >
                    {{ $t("kalitePlani.buttons.clearEnteredValues") }}
                  </vs-button>
                </div>
              </div>
              <div class="vx-row mt-2">
                <div class="vx-col w-full lg:w-1/12">
                  <vs-button
                    color="success"
                    class="w-full"
                    style="opacity: 1"
                    @click="olcumOkey()"
                  >
                  </vs-button>
                </div>
                <div class="vx-col w-full lg:w-7/12"></div>
                <div class="vx-col w-full lg:w-4/12"></div>
              </div>
            </div>
            <div class="vx-col w-full lg:w-4/12">
              <div class="vx-row">
                <div class="vx-col w-full">
                  <small>{{ $t("kalitePlani.labels.code") }}</small>
                  <vs-select
                    class="w-full"
                    autocomplete
                    v-model="form.kod"
                    :options="kodlar"
                  >
                    <vs-select-item
                      :key="index"
                      :value="item.KOD"
                      :text="item.KOD"
                      v-for="(item, index) in kodlar"
                    />
                  </vs-select>
                </div>
              </div>
              <div class="vx-row">
                <div class="vx-col w-full">
                  <small>{{ $t("kalitePlani.labels.description") }}</small>
                  <vs-textarea
                    v-model="form.aciklama"
                    size="small"
                    class="w-full"
                  />
                </div>
              </div>
            </div>
            <div class="vx-col w-full lg:w-2/12">
              <div class="vx-row mt-6">
                <div class="vx-col w-full">
                  <div class="vx-row">
                    <div class="vx-col w-full">
                      <vs-input
                        :type="showAsPassword ? 'password' : 'text'"
                        :placeholder="$t('kalitePlani.labels.passwordPlaceholder')"
                        v-model="password"
                        icon-no-border
                        class="w-full"
                        autocomplete="new-password"
                        name="parola"
                        @focus="showAsPassword = true"
                      />
                    </div>
                  </div>
                  <div class="vx-row mt-6">
                    <div class="vx-col w-full">
                      <vs-button
                        color="primary"
                        class="mb-2 w-full"
                        @click="kaydetKontrol()"
                      >
                        {{ $t("kalitePlani.buttons.save") }}
                      </vs-button>
                    </div>
                  </div>
                  <!-- <div class="vx-row mt-2">
                    <div class="vx-col w-full">
                      <vs-button color="danger" class="w-full">
                        Kontrol Plan Aç
                      </vs-button>
                    </div>
                  </div> -->
                </div>
              </div>
            </div>
          </div>

          <!-- DATA GRID -->
          <div class="vx-row mt-3">
            <div class="vx-col w-full">
              <DxDataGrid
                :data-source="dataSource"
                :show-borders="true"
                :remote-operations="false"
                column-resizing-mode="widget"
                :column-min-width="100"
                :row-alternation-enabled="false"
                :allow-column-reordering="true"
                :allow-column-resizing="true"
                :word-wrap-enabled="true"
                :show-row-lines="true"
                height="62vh"
              >
                <DxColumn
                  :allow-editing="false"
                  data-field="VARCODE"
                  :caption="$t('kalitePlani.grid.code')"
                  :width="120"
                />
                <DxColumn
                  :allow-editing="false"
                  data-field="VARASPNAME"
                  :caption="$t('kalitePlani.grid.specialDescription')"
                />
                <DxColumn
                  :allow-editing="false"
                  data-field="OLCUALET"
                  :caption="$t('kalitePlani.grid.measuringInstrument')"
                />
                <DxColumn
                  :width="100"
                  :allow-editing="false"
                  data-field="KTS"
                  :caption="$t('kalitePlani.grid.characteristic')"
                />
                <DxColumn
                  :caption="$t('kalitePlani.grid.expectedValue')"
                  cell-template="chTemplate"
                />
                <template #chTemplate="{ data }">
                  <div class="vx-row">
                    <div
                      class="vx-col w-full"
                      v-if="
                        data.data.TOLERANS_N != 0 || data.data.TOLERANS_P != 0
                      "
                    >
                      <p>
                        {{ data.data.NORMALTEXT1 }} ( -
                        {{ data.data.TOLERANS_N }} / +
                        {{ data.data.TOLERANS_P }} ) {{ data.data.BIRIM }}
                      </p>
                    </div>
                    <div class="vx-col w-full" v-else>
                      <p>{{ data.data.NORMALTEXT1 }} {{ data.data.BIRIM }}</p>
                    </div>
                  </div>
                </template>
                <DxColumn
                  :width="120"
                  :caption="$t('kalitePlani.grid.measurementResult')"
                  cell-template="olcumTemp"
                />
                <template #olcumTemp="{ data }">
                  <div class="vx-row">
                    <div class="vx-col w-full" v-if="data.data.VARTYPE == 'N'">
                      <vs-input
                        class="w-full"
                        type="number"
                        v-model="data.data.OLCUM"
                        @change="olcumUpdate(data.data)"
                      />
                    </div>
                  </div>
                </template>
                <DxColumn
                  :caption="$t('kalitePlani.grid.okNok')"
                  cell-template="okTemplate"
                  :width="130"
                />
                <template #okTemplate="{ data }">
                  <div class="vx-row">
                    <div class="vx-col w-full" v-if="data.data.VARTYPE != 'N'">
                      <vs-select
                        autocomplete
                        class="w-full"
                        v-model="data.data.OK_NOK"
                        @change="okNonChange(data.data)"
                      >
                        <vs-select-item
                          value="OK"
                          :text="$t('kalitePlani.grid.okOption')"
                        />
                        <vs-select-item
                          value="NOK"
                          :text="$t('kalitePlani.grid.nokOption')"
                        />
                        <vs-select-item
                          value="S.OK"
                          :text="$t('kalitePlani.grid.conditionalOkOption')"
                        />
                      </vs-select>
                    </div>
                  </div>
                </template>
                <DxColumn
                  :width="120"
                  data-field="SAPMA"
                  :caption="$t('kalitePlani.grid.deviation')"
                  :allow-editing="false"
                />
                <DxColumn
                  :width="130"
                  :caption="$t('kalitePlani.grid.result')"
                  cell-template="sonucTemp"
                />
                <template #sonucTemp="{ data }">
                  <div class="vx-row">
                    <div class="vx-col w-full">
                      <b-badge
                        class="w-full"
                        variant="success"
                        v-if="data.data.SONUC === true"
                      >
                        {{ $t("kalitePlani.grid.ok") }}
                      </b-badge>
                      <b-badge
                        class="w-full"
                        variant="danger"
                        v-if="data.data.SONUC === false"
                      >
                        {{ $t("kalitePlani.grid.nok") }}
                      </b-badge>
                    </div>
                  </div>
                </template>
                <DxColumn
                  :width="350"
                  data-field="ACK"
                  :caption="$t('kalitePlani.grid.explanation')"
                  cssClass="ColumnsAutomatic"
                  :allow-editing="true"
                />

                <DxEditing
                  :allow-updating="true"
                  :allow-adding="false"
                  mode="cell"
                  :allow-deleting="false"
                  :use-icons="true"
                />
              </DxDataGrid>
            </div>
          </div>
        </b-tab>

        <!-- TAB 2  
        <b-tab title="Resimler">
          <p>Resimler sekmesi içerikleri buraya gelecek...</p>
        </b-tab>-->
      </b-tabs>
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
import vSelect from "vue-select";
import DxDateBox from "devextreme-vue/date-box";
import kalitePlaniMessages from "./kalitePlani.js";
export default {
  props: {
    makine: {
      type: Object,
      required: true,
    },
    mps: {
      type: Object,
      required: true,
    },
    ikaz: {
      type: Boolean,
      required: true,
    },
  },
  components: {
    DxDateBox,
    vSelect,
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
      dataSource: new DataSource({
        store: new ArrayStore({
          data: null,
        }),
      }),
      pageSizes: [10, 20, 40, 50],
      form: {
        kontrolTuru: null,
        kontrolEden: null,
        sifre: "",
        foyNo: "",
        kod: "",
        aciklama: "",
      },
      kontrolTurleri: [],
      kontrolEdenler: [],
      kodlar: [],
      password: "",
      showAsPassword: false,
    };
  },
  created() {
    if (this.$i18n && kalitePlaniMessages) {
      Object.keys(kalitePlaniMessages).forEach((locale) => {
        this.$i18n.mergeLocaleMessage(locale, kalitePlaniMessages[locale]);
      });
    }
    this.kontrolTurleriGetir();
    this.kodlariGetir();
    this.getFoyNo();
    this.form = {
      kontrolTuru: null,
      kontrolEden: null,
      sifre: "",
      foyNo: "",
      kod: "",
      aciklama: "",
    };
    this.dataSource = new DataSource({
      store: new ArrayStore({
        data: null,
      }),
    });
  },
  computed: {
    takipEdilecekAlanlar() {
      return [
        this.makine.TEZGAHKOD,
        this.form.kontrolTuru,
        this.form.kontrolEden,
      ].join("|"); // tüm değerleri tek string haline getir
    },
  },
  watch: {
    takipEdilecekAlanlar() {
      this.tetikleMethod(); // herhangi biri değiştiğinde bu çalışır
    },
  },
  methods: {
    // Hepsini full aralıkda doldur çaktırmadan
    async olcumOkey() {
      var satirlar = this.dataSource.store()._array;

      for (let satir of satirlar) {
        // Sayısal tipte (VARTYPE == 'N') ölçüm alanı doldurulsun
        if (satir.VARTYPE === "N") {
          let min = satir.DEGER - satir.TOLERANS_N;
          let max = satir.DEGER + satir.TOLERANS_P;

          // Tam aralığın ortasına denk gelecek şekilde ölçüm koy
          let olcumDegeri = (min + max) / 2;

          satir.OLCUM = olcumDegeri.toFixed(2); // virgülsüz düzgün format
          satir.SAPMA = 0;
          satir.SONUC = true;
          satir.OK_NOK = "OK"; // otomatik OK işaretle
        }
        // Sayısal olmayanlarda direkt OK geç
        else {
          satir.OK_NOK = "OK";
          satir.SONUC = true;
          satir.OLCUM = 0;
          satir.SAPMA = 0;
        }
      }

      // Gridin refresh olması için
      this.dataSource.reload();
    },
    async temizle() {
      this.$vs.dialog({
        type: "confirm",
        color: "success",
        title: this.$t("kalitePlani.dialogs.clearTitle"),
        text: this.$t("kalitePlani.dialogs.clearText"),
        acceptText: this.$t("kalitePlani.dialogs.clearConfirm"),
        cancelText: this.$t("kalitePlani.dialogs.clearCancel"),
        accept: async () => {
          var satirlar = this.dataSource.store()._array;

          for (let satir of satirlar) {
            satir.OLCUM = 0;
            satir.SAPMA = 0;
            satir.OK_NOK = "";
            satir.SONUC = null;
          }

          // Grid yenilensin
          this.dataSource.reload();
        },
      });
    },
    //
    olcumUpdate(satir) {
      let min = satir.DEGER - satir.TOLERANS_N;
      let max = satir.DEGER + satir.TOLERANS_P;
      let olcumDegeri = parseFloat(satir.OLCUM);
      if (!isNaN(olcumDegeri)) {
        if (olcumDegeri >= min && olcumDegeri <= max) {
          satir.SONUC = true;
          satir.SAPMA = 0;
        } else {
          satir.SONUC = false;

          if (olcumDegeri < min) {
            satir.SAPMA = olcumDegeri - min;
          } else if (olcumDegeri > max) {
            satir.SAPMA = olcumDegeri - max;
          }
        }
      } else {
        satir.SONUC = null;
        satir.SAPMA = null;
      }
    },
    okNonChange(satir) {
      if (satir.OK_NOK == "OK" || satir.OK_NOK == "S.OK") {
        satir.SONUC = true;
      } else {
        satir.SONUC = false;
      }
    },
    async tetikleMethod() {
      if (this.form.kontrolTuru == "" || this.form.kontrolTuru == null) {
        return;
      }
      if (this.form.kontrolEden == "" || this.form.kontrolEden == null) {
        return;
      }
      if (this.makine.TEZGAHKOD == "" || this.makine.TEZGAHKOD == null) {
        return;
      }
      this.dataSource = new DataSource({
        store: new ArrayStore({
          data: null,
        }),
      });
      this.$vs.loading();
      this.kriterler1 = {
        metin1: this.makine.TEZGAHKOD,
        metin2: this.form.foyNo,
        metin3: this.form.kontrolTuru,
        metin4: this.form.kontrolEden,
        queryKey: "Uts2KltKontrolPlanGetir",
      };
      this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then((response) => {
          var satirlar = JSON.parse(response.data.data.dataJson);
          this.$vs.loading.close();
          if (satirlar.length > 0) {
            if (satirlar[0].HATA == 1) {
              this.$vs.dialog({
                title: "Hata",
                text: satirlar[0].ACIKLAMA,
                color: "danger",
                acceptText: "Tamam",
              });
              return;
            }
            this.dataSource = new DataSource({
              store: new ArrayStore({
                data: satirlar,
              }),
            });
          }
        })
        .catch((error) => {
          this.$vs.loading.close();
          this.$vs.notify({
            title: this.$t("kalitePlani.messages.errorTitle"),
            text:
              (error.response && error.response.data) ||
              this.$t("kalitePlani.messages.getPlanErrorText"),
            color: "danger",
            position: "top-center",
          });
        });
    },
    //Uts2KltGetFoyNo
    async getFoyNo() {
      this.$vs.loading();
      this.kriterler1 = {
        metin1: this.makine.TEZGAHKOD,
        metin2: this.mps.EVRAKNO,
        queryKey: "Uts2KltGetFoyNo",
      };
      this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then((response) => {
          var satirlar = JSON.parse(response.data.data.dataJson);

          if (satirlar.length > 0) {
            this.form.foyNo = satirlar[0].KaliteKontrolNo;
          }
          this.$vs.loading.close();
        })
        .catch((error) => {
          this.$vs.loading.close();
          this.$vs.notify({
            title: this.$t("kalitePlani.messages.errorTitle"),
            text:
              (error.response && error.response.data) ||
              this.$t("kalitePlani.messages.getFoyNoErrorText"),
            color: "danger",
            position: "top-center",
          });
        });
    },
    //
    async kontrolTurleriGetir() {
      this.kriterler1 = {
        queryKey: "Uts2KltKntTurList",
      };
      this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then((res) => {
          this.kontrolTurleri = JSON.parse(res.data.data.dataJson);
        });
    },
    async kodlariGetir() {
      this.kriterler1 = {
        metin1: this.mps.EVRAKNO,
        queryKey: "Uts2KltKodList",
      };
      this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then((res) => {
          this.kodlar = JSON.parse(res.data.data.dataJson);
        });
    },
    async parolaGetir() {},
    onSearch(search, loading) {
      if (search.length >= 4) {
        loading(true);
        this.search(loading, search);
      }
    },
    search(loading, search) {
      this.kriterler1 = {
        metin1: search.toUpperCase(),
        queryKey: "Uts2OprtList",
      };
      this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then((res) => {
          this.kontrolEdenler = JSON.parse(res.data.data.dataJson);

          loading(false);
        });
    },
    async kaydetKontrol() {
      var satirlar = this.dataSource.store()._array;
      for (var i = 0; i < satirlar.length; i++) {
        var satir = satirlar[i];

        if (satir.VARTYPE == "N" && (satir.OLCUM == "" || satir.OLCUM == 0)) {
          this.$vs.dialog({
            title: this.$t("kalitePlani.messages.errorTitle"),
            text: this.$t("kalitePlani.messages.measurementEmptyText"),
            color: "danger",
            acceptText: this.$t("kalitePlani.dialogs.errorOk"),
          });
          return;
        }
        if (
          satir.VARTYPE != "N" &&
          (satir.OK_NOK == "" || satir.OK_NOK == null)
        ) {
          this.$vs.dialog({
            title: this.$t("kalitePlani.messages.errorTitle"),
            text: this.$t("kalitePlani.messages.okNokEmptyText"),
            color: "danger",
            acceptText: this.$t("kalitePlani.dialogs.errorOk"),
          });
          return;
        }
      }

      if (this.ikaz == true) {
        if (this.form.kontrolTuru == "ILKAYAR") {
          if (this.form.aciklama.length < 10) {
            this.$vs.dialog({
              title: this.$t("kalitePlani.messages.errorTitle"),
              text: this.$t("kalitePlani.messages.descriptionTooShortText"),
              color: "danger",
              acceptText: this.$t("kalitePlani.dialogs.errorOk"),
            });
            return;
          }
        }
      }

      this.kriterler1 = {
        metin1: this.form.kontrolEden,
        metin2: this.password,
        queryKey: "Uts2GetKalitePass",
      };
      this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then((res) => {
          var satirlar = JSON.parse(res.data.data.dataJson);
          if (satirlar.length > 0) {
            if (satirlar.length > 0) {
              var truPass = satirlar[0].PASS;
              if (truPass == this.password) {
                this.$vs.dialog({
                  type: "confirm",
                  color: "success",
                  title: this.$t("kalitePlani.dialogs.saveTitle"),
                  text: this.$t("kalitePlani.dialogs.saveText"),
                  acceptText: this.$t("kalitePlani.dialogs.saveConfirm"),
                  cancelText: this.$t("kalitePlani.dialogs.saveCancel"),
                  accept: async () => {
                    this.kaydet();
                    this.password = "";
                  },
                });
              } else {
                this.$vs.notify({
                  title: this.$t("kalitePlani.messages.passwordWarningTitle"),
                  text: this.$t("kalitePlani.messages.passwordWrongText"),
                  color: "danger",
                  position: "top-center",
                });
                return;
              }
            }
          }
        });
    },
    async kaydet() {
      var satirlar = this.dataSource.store()._array;
      for (var i = 0; i < satirlar.length; i++) {
        var satir = satirlar[i];

        satir.TRNUM = String(i + 1).padStart(6, "0");
        satir.EVRAKNO = "";
        satir.KONTROL_METOD = "";
        satir.NIHAI_SONUC = "";
        satir.OLCUM_OK_NOK = "";
        satir.NUMUNE_FREKANS = "";
        satir.BEKDEGER = "";
        if (satir.OK_NOK == "OK" || satir.OK_NOK == "S.OK") {
          satir.NIHAI_SONUC = "OK";
          satir.KONTROL_METOD = satir.OK_NOK;
        } else if (satir.OK_NOK == "NOK") {
          satir.NIHAI_SONUC = "NOK";
          satir.KONTROL_METOD = satir.OK_NOK;
        }
        if (satir.OK_NOK == "") {
          satir.OLCUM_OK_NOK =
            "+" +
            (satir.OLCUM || "").toString().replace(",", ".").padStart(10, " ");
        } else {
          satir.OLCUM_OK_NOK = satir.OK_NOK;
        }
        if (satir.SONUC == true) {
          satir.NIHAI_SONUC = "OK";
        } else {
          satir.NIHAI_SONUC = "NOK";
        }
        if (satir.TOLERANS_N != 0 || satir.TOLERANS_P != 0) {
          satir.BEKDEGER =
            satir.NORMALTEXT1 +
            " ( - " +
            satir.TOLERANS_N +
            " / + " +
            satir.TOLERANS_P +
            " ) " +
            satir.BIRIM;
        } else {
          satir.BEKDEGER = satir.NORMALTEXT1 + " " + satir.BIRIM;
        }
      }

      var EVRAK = {
        KOD: this.mps.KOD,
        SERINO: this.mps.EVRAKNO,
        ASAMA: "",
        FOYNO: this.form.foyNo,
        KONTROLEDEN: this.form.kontrolEden,
        ALTID: this.makine.ALTID,
        VRDID: this.makine.VRDID,
        ACK: this.form.aciklama,
        TZG: this.makine.TEZGAHKOD,
        KNTTUR: this.form.kontrolTuru,
        LINES: satirlar,
      };

      this.$vs.loading();
      this.kriterler1 = {
        metin1: JSON.stringify(EVRAK),
        metin2: this.makine.TEZGAHKOD,
        metin3: this.mps.EVRAKNO,
        queryKey: "Uts2KltKaydet",
      };
      this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then((response) => {
          if (response.status == 200) {
            var resp = JSON.parse(response.data.data.dataJson);
            this.$vs.loading.close();
            if (resp.length > 0) {
              if (resp[0].Result == 0) {
                this.$vs.dialog({
                  title: this.$t("kalitePlani.messages.errorTitle"),
                  text: resp[0].ErrorMessage,
                  color: "danger",
                  acceptText: this.$t("kalitePlani.dialogs.errorOk"),
                });
                return;
              } else {
                this.$vs.notify({
                  title: this.$t("kalitePlani.messages.successTitle"),
                  text: this.$t("kalitePlani.messages.operationSuccessText"),
                  color: "success",
                  position: "top-center",
                });
                this.$emit("some-event");
              }
            }
          }
        })
        .catch((error) => {
          this.$vs.loading.close();
          this.$vs.notify({
            title: this.$t("kalitePlani.messages.errorTitle"),
            text:
              (error.response && error.response.data) ||
              this.$t("kalitePlani.messages.saveErrorText"),
            color: "danger",
            position: "top-center",
          });
        });
    },
  },
};
</script>
<style>
.ColumnsAutomatic {
  background-color: #ecf2ff !important;
}
.preserve-whitespace {
  white-space: pre;
}
</style>
