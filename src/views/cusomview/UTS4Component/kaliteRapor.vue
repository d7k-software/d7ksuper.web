<template>
  <div class="vx-row mt-1">
    <div class="vx-col w-full">
      <div class="vx-row mt-2">
        <div class="vx-col w-full lg:w-5/12">
          <div class="vx-row mt-1">
            <div class="vx-col w-full lg:w-4/12">
              <label class="mt-1">{{
                $t("kaliteRapor.labels.controlType")
              }}</label>
            </div>
            <div class="vx-col w-full lg:w-8/12">
              <vs-select
                class="w-full"
                autocomplete
                v-model="selectedKontrolTuru"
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
          </div>
          <div class="vx-row mt-2">
            <div class="vx-col w-full lg:w-4/12">
              <label class="mt-1">{{ $t("kaliteRapor.labels.date") }}</label>
            </div>
            <div class="vx-col w-full lg:w-4/12">
              <DxDateBox
                type="date"
                v-model="tarih.bas"
                :format="kriterDateFormat"
                :showClearButton="true"
              />
            </div>
            <div class="vx-col w-full lg:w-4/12">
              <DxDateBox
                type="date"
                v-model="tarih.bit"
                :format="kriterDateFormat"
                :showClearButton="true"
              />
            </div>
          </div>
          <div class="vx-row mt-2">
            <div class="vx-col w-full lg:w-4/12">
              <label class="mt-1">{{
                $t("kaliteRapor.labels.documentNo")
              }}</label>
            </div>
            <div class="vx-col w-full lg:w-8/12">
              <vs-input v-model="selectedEvrak" class="w-full"></vs-input>
            </div>
          </div>
        </div>
        <div class="vx-col w-full lg:w-5/12">
          <div class="vx-row mt-1">
            <div class="vx-col w-full lg:w-4/12">
              <label class="mt-1">{{
                $t("kaliteRapor.labels.jobOrder")
              }}</label>
            </div>
            <div class="vx-col w-full lg:w-8/12">
              <vs-input v-model="selectedJob" class="w-full"></vs-input>
            </div>
          </div>
          <div class="vx-row mt-2">
            <div class="vx-col w-full lg:w-4/12">
              <label class="mt-1">{{ $t("kaliteRapor.labels.machine") }}</label>
            </div>
            <div class="vx-col w-full lg:w-8/12">
              <v-select
                class="w-full"
                label="KOD"
                :filterable="false"
                :options="tezgahlar"
                v-model="selectedTezgah"
                :reduce="(item) => item"
                :getOptionLabel="(tezgahlar) => tezgahlar"
                @search="onSearch"
              >
                <template slot="no-options">Ara..</template>

                <template slot="option" slot-scope="option">
                  <div class="d-center">{{ option.KOD }} - {{ option.AD }}</div>
                </template>

                <template slot="selected-option" slot-scope="option">
                  <div class="selected d-center">
                    {{ option.KOD }} - {{ option.AD }}
                  </div>
                </template>
              </v-select>
            </div>
          </div>
          <div class="vx-row mt-2">
            <div class="vx-col w-full lg:w-4/12">
              <label class="mt-1">{{ $t("kaliteRapor.labels.code") }}</label>
            </div>
            <div class="vx-col w-full lg:w-8/12">
              <vs-input v-model="selectedCode" class="w-full"></vs-input>
            </div>
          </div>
        </div>
        <div class="vx-col w-full lg:w-2/12">
          <div class="vx-row mt-1">
            <div class="vx-col w-full">
              <vs-button color="success" class="w-full" @click="listele()">
                {{ $t("kaliteRapor.buttons.list") }}</vs-button
              >
            </div>
          </div>
          <div class="vx-row mt-2"></div>
        </div>
      </div>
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
            height="30vh"
          >
            <DxEditing
              :allow-updating="false"
              :allow-adding="false"
              mode="cell"
              :allow-deleting="false"
              :use-icons="true"
            />
            <DxPager
              :allowed-page-sizes="pageSizes"
              :show-page-size-selector="true"
            />
            <DxPaging :page-size="50" />
            <DxColumnFixing :enabled="true" />
            <DxColumnChooser :enabled="false" />
            <DxGroupPanel :visible="false" />
            <DxHeaderFilter :visible="true" />
            <DxFilterRow :visible="true" />
            <DxFilterPanel :visible="false" />
            <DxGrouping :auto-expand-all="false" />
            <DxColumn
              :allow-editing="false"
              data-field="TARIH"
              :caption="$t('kaliteRapor.gridSummary.date')"
              :width="130"
              data-type="date"
              format="dd/MM/yyyy"
            />
            <DxColumn
              :allow-editing="false"
              data-field="TZG"
              :caption="$t('kaliteRapor.gridSummary.machine')"
              :width="120"
            />

            <DxColumn
              :allow-editing="false"
              data-field="MPSNO"
              :caption="$t('kaliteRapor.gridSummary.mpsNo')"
              :width="120"
            />
            <DxColumn
              :allow-editing="false"
              data-field="KOD"
              :caption="$t('kaliteRapor.gridSummary.code')"
              :width="120"
            />
            <DxColumn
              :allow-editing="false"
              data-field="AD"
              :caption="$t('kaliteRapor.gridSummary.name')"
            />

            <DxColumn
              :allow-editing="false"
              data-field="KNTTUR"
              :caption="$t('kaliteRapor.gridSummary.controlType')"
            />
            <DxColumn
              :allow-editing="false"
              data-field="KNTEDENAD"
              :caption="$t('kaliteRapor.gridSummary.inspector')"
            />
            <DxColumn
              :allow-editing="false"
              data-field="ACK"
              :caption="$t('kaliteRapor.gridSummary.description')"
            />
            <DxColumn
              :width="120"
              :fixed="true"
              fixedPosition="right"
              :caption="$t('kaliteRapor.gridSummary.actions')"
              alignment="right"
              cell-template="duzenleSatir"
            />
            <template #duzenleSatir="{ data }">
              <div class="vx-row ml-2">
                <vx-tooltip
                  :text="$t('kaliteRapor.gridSummary.detailTooltip')"
                  style="margin-left: 5px; margin-right: 5px"
                >
                  <vs-button
                    class="w-full"
                    size="small"
                    @click="satirDetay(data.data)"
                    icon-pack="feather"
                    icon="icon-list"
                  ></vs-button>
                </vx-tooltip>
              </div>
            </template>
          </DxDataGrid>
        </div>
      </div>
      <div class="vx-row mt-3">
        <div class="vx-col w-full">
          <DxDataGrid
            :data-source="detaySource"
            :show-borders="true"
            :remote-operations="false"
            column-resizing-mode="widget"
            :column-min-width="100"
            :row-alternation-enabled="false"
            :allow-column-reordering="true"
            :allow-column-resizing="true"
            :word-wrap-enabled="true"
            :show-row-lines="true"
            height="30vh"
          >
            <DxEditing
              :allow-updating="false"
              :allow-adding="false"
              mode="cell"
              :allow-deleting="false"
              :use-icons="true"
            />
            <DxColumn
              :allow-editing="false"
              data-field="QS_VARCODE"
              :caption="$t('kaliteRapor.gridDetail.code')"
              :width="120"
            />
            <DxColumn
              :allow-editing="false"
              data-field="VARASPNAME"
              :caption="$t('kaliteRapor.gridDetail.specialDescription')"
            />
            <DxColumn
              :allow-editing="false"
              data-field="OPALET"
              :caption="$t('kaliteRapor.gridDetail.measuringInstrument')"
            />
            <DxColumn
              :width="100"
              :allow-editing="false"
              data-field="KTS"
              :caption="$t('kaliteRapor.gridDetail.characteristic')"
            />
            <DxColumn
              :caption="$t('kaliteRapor.gridDetail.expectedValue')"
              data-field="BEKDEGER"
            />

            <DxColumn
              :width="120"
              :caption="$t('kaliteRapor.gridDetail.measurementResult')"
              data-field="OLCUM"
            />

            <DxColumn
              :caption="$t('kaliteRapor.gridDetail.okNok')"
              data-field="KONTROL_METOD"
              :width="130"
            />

            <DxColumn
              :width="130"
              data-field="SONUC"
              :caption="$t('kaliteRapor.gridDetail.result')"
              cell-template="sonucTemp"
            />
            <template #sonucTemp="{ data }">
              <div class="vx-row">
                <div class="vx-col w-full">
                  <b-badge
                    class="w-full"
                    variant="success"
                    v-if="data.data.SONUC.trim() === 'OK'"
                  >
                    {{ $t("kaliteRapor.gridDetail.ok") }}
                  </b-badge>
                  <b-badge
                    class="w-full"
                    variant="success"
                    v-if="data.data.SONUC.trim() === 'S.OK'"
                  >
                    {{ $t("kaliteRapor.gridDetail.conditionalOk") }}
                  </b-badge>
                  <b-badge
                    class="w-full"
                    variant="danger"
                    v-if="data.data.SONUC.trim() === 'NOK'"
                  >
                    {{ $t("kaliteRapor.gridDetail.nok") }}
                  </b-badge>
                </div>
              </div>
            </template>
            <DxColumn
              :width="120"
              data-field="SAPMA"
              :caption="$t('kaliteRapor.gridDetail.deviation')"
              :allow-editing="false"
            />

            <DxColumn
              :width="350"
              data-field="ACK_EVRAK"
              :caption="$t('kaliteRapor.gridDetail.docExplanation')"
              :allow-editing="false"
            />
            <DxColumn
              :width="350"
              data-field="ACK"
              :caption="$t('kaliteRapor.gridDetail.strExplanation')"
              :allow-editing="false"
            />
          </DxDataGrid>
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
import vSelect from "vue-select";
import DxDateBox from "devextreme-vue/date-box";
import kaliteRaporMessages from "./kaliteRapor.js";
export default {
  props: {
    makine: {
      type: Object,
    },
    mps: {
      type: Object,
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
      detaySource: new DataSource({
        store: new ArrayStore({
          data: null,
        }),
      }),
      pageSizes: [10, 20, 40, 50],
      selectedKontrolTuru: null,
      kontrolTurleri: [],
      selectedJob: "",
      selectedTezgah: null,
      tezgahlar: [],
      selectedEvrak: "",
      selectedCode: "",
      tarih: {
        bas: "",
        bit: "",
      },
      now: null,
      kriterDateFormat: { year: "4-digit", month: "narrow", day: "2-digit" },
    };
  },
  created() {
    if (this.$i18n && kaliteRaporMessages) {
      Object.keys(kaliteRaporMessages).forEach((locale) => {
        this.$i18n.mergeLocaleMessage(locale, kaliteRaporMessages[locale]);
      });
    }
    this.kontrolTurleriGetir();

    if (this.makine.TEZGAHKOD != "" || this.makine.TEZGAHAD != "") {
      var tezgah = {
        KOD: this.makine.TEZGAHKOD,
        AD: this.makine.TEZGAHAD,
      };
      this.tezgahlar.push(tezgah);
      this.selectedTezgah = tezgah;
    }
    if (this.mps != null) {
      this.selectedJob = this.mps.EVRAKNO;
    }
  },
  computed: {},
  watch: {},
  methods: {
    async satirDetay(satir) {
      this.detaySource = new DataSource({
        store: new ArrayStore({
          data: null,
        }),
      });
      this.$vs.loading();
      this.kriterler1 = {
        metin1: satir.EVRAKNO,
        queryKey: "Uts2KltRaporDetay",
      };
      this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then((response) => {
          var satirlar = JSON.parse(response.data.data.dataJson);
          this.$vs.loading.close();
          if (satirlar.length > 0) {
            if (satirlar[0].HATA == 1) {
              this.$vs.dialog({
                title: this.$t("kaliteRapor.dialogs.errorTitle"),
                text: satirlar[0].ACIKLAMA,
                color: "danger",
                acceptText: this.$t("kaliteRapor.dialogs.errorOk"),
              });
              return;
            }

            this.detaySource = new DataSource({
              store: new ArrayStore({
                data: satirlar,
              }),
            });
          }
        })
        .catch((error) => {
          this.$vs.loading.close();
          this.$vs.notify({
            title: this.$t("kaliteRapor.messages.errorTitle"),
            text:
              (error.response && error.response.data) ||
              this.$t("kaliteRapor.messages.detailErrorText"),
            color: "danger",
            position: "top-center",
          });
        });
    },
    async listele() {
      console.log(this.selectedTezgah);
      this.dataSource = new DataSource({
        store: new ArrayStore({
          data: null,
        }),
      });
      this.$vs.loading();
      this.kriterler1 = {
        metin1: this.selectedEvrak || "",
        metin2: this.selectedKontrolTuru || "",
        metin3: this.selectedJob || "",
        metin4:
          this.selectedTezgah && this.selectedTezgah.KOD
            ? this.selectedTezgah.KOD
            : "",
        metin5:
          this.tarih && this.tarih.bas
            ? moment(this.tarih.bas).format("YYYY/MM/DD")
            : "",
        metin6:
          this.tarih && this.tarih.bit
            ? moment(this.tarih.bit).format("YYYY/MM/DD")
            : "",
        metin7: this.selectedCode || "",
        queryKey: "Uts2KltRaporOzet",
      };

      this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then((response) => {
          var satirlar = JSON.parse(response.data.data.dataJson);
          this.$vs.loading.close();
          if (satirlar.length > 0) {
            if (satirlar[0].HATA == 1) {
              this.$vs.dialog({
                title: this.$t("kaliteRapor.dialogs.errorTitle"),
                text: satirlar[0].ACIKLAMA,
                color: "danger",
                acceptText: this.$t("kaliteRapor.dialogs.errorOk"),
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
            title: this.$t("kaliteRapor.messages.errorTitle"),
            text:
              (error.response && error.response.data) ||
              this.$t("kaliteRapor.messages.summaryErrorText"),
            color: "danger",
            position: "top-center",
          });
        });
    },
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
    onSearch(search, loading) {
      if (search.length >= 4) {
        loading(true);
        this.search(loading, search);
      }
    },
    search(loading, search) {
      this.kriterler1 = {
        metin1: search ? search.toUpperCase() : "",
        queryKey: "Uts2TezgahList",
      };

      this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then((res) => {
          this.tezgahlar = JSON.parse(res.data.data.dataJson);

          loading(false);
        });
    },
  },
};
</script>
<style></style>
