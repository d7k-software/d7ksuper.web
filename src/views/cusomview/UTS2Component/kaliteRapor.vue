<template>
  <div class="vx-row mt-1">
    <div class="vx-col w-full">
      <div class="vx-row mt-2">
        <div class="vx-col w-full lg:w-5/12">
          <div class="vx-row mt-1">
            <div class="vx-col w-full lg:w-4/12">
              <label class="mt-1">Kontrol Türü</label>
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
              <label class="mt-1">Tarih</label>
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
              <label class="mt-1">Evrak No</label>
            </div>
            <div class="vx-col w-full lg:w-8/12">
              <vs-input v-model="selectedEvrak" class="w-full"></vs-input>
            </div>
          </div>
        </div>
        <div class="vx-col w-full lg:w-5/12">
          <div class="vx-row mt-1">
            <div class="vx-col w-full lg:w-4/12">
              <label class="mt-1">İş Emri</label>
            </div>
            <div class="vx-col w-full lg:w-8/12">
              <vs-input v-model="selectedJob" class="w-full"></vs-input>
            </div>
          </div>
          <div class="vx-row mt-2">
            <div class="vx-col w-full lg:w-4/12">
              <label class="mt-1">Tezgah</label>
            </div>
            <div class="vx-col w-full lg:w-8/12">
              <v-select
                class="w-full"
                label="KOD"
                :filterable="false"
                :options="tezgahlar"
                v-model="selectedTezgah"
                :reduce="(item) => item.KOD"
                :getOptionLabel="(tezgahlar) => tezgahlar.KOD"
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
              <label class="mt-1">Kod</label>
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
                Listele</vs-button
              >
            </div>
          </div>
          <div class="vx-row mt-2">
            <div class="vx-col w-full">
              <vs-button color="danger" class="w-full"> Evrak Yükle </vs-button>
            </div>
          </div>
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
              caption="Tarih"
              :width="130"
              data-type="date"
              format="dd/MM/yyyy"
            />
            <DxColumn
              :allow-editing="false"
              data-field="TZG"
              caption="Tezgah"
              :width="120"
            />

            <DxColumn
              :allow-editing="false"
              data-field="MPSNO"
              caption="MpsNo"
              :width="120"
            />
            <DxColumn
              :allow-editing="false"
              data-field="KOD"
              caption="Kod"
              :width="120"
            />
            <DxColumn :allow-editing="false" data-field="AD" caption=" Ad" />

            <DxColumn
              :allow-editing="false"
              data-field="KNTTUR"
              caption="Kont. Tür"
            />
            <DxColumn
              :allow-editing="false"
              data-field="KNTEDENAD"
              caption="Kont. Eden"
            />
            <DxColumn
              :allow-editing="false"
              data-field="ACK"
              caption="Açıklama"
            />
            <DxColumn
              :width="120"
              :fixed="true"
              fixedPosition="right"
              caption="İşlemler"
              alignment="right"
              cell-template="duzenleSatir"
            />
            <template #duzenleSatir="{ data }">
              <div class="vx-row ml-2">
                <vx-tooltip
                  text="Detay"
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
              caption="Kod"
              :width="120"
            />
            <DxColumn
              :allow-editing="false"
              data-field="VARASPNAME"
              caption="Özel Açıklama"
            />
            <DxColumn
              :allow-editing="false"
              data-field="OPALET"
              caption="Ölçü Aleti"
            />
            <DxColumn
              :width="100"
              :allow-editing="false"
              data-field="KTS"
              caption="Karakteristik"
            />
            <DxColumn caption="Beklenen Değer" cell-template="chTemplate" />
            <template #chTemplate="{ data }">
              <div class="vx-row">
                <div
                  class="vx-col w-full"
                  v-if="data.data.TOLERANS_N != 0 || data.data.TOLERANS_P != 0"
                >
                  <p>
                    {{ data.data.NORMALTEXT1 }} ( - {{ data.data.TOLERANS_N }} /
                    + {{ data.data.TOLERANS_P }} ) {{ data.data.BIRIM }}
                  </p>
                </div>
                <div class="vx-col w-full" v-else>
                  <p>{{ data.data.NORMALTEXT1 }} {{ data.data.BIRIM }}</p>
                </div>
              </div>
            </template>
            <DxColumn :width="120" caption="Ölçüm Sonucu" data-field="OLCUM" />

            <DxColumn
              caption="OK_NOK"
              data-field="KONTROL_METOD"
              :width="130"
            />

            <DxColumn
              :width="130"
              data-field="SONUC"
              caption="Sonuç"
              cell-template="sonucTemp"
            />
            <template #sonucTemp="{ data }">
              <div class="vx-row">
                <div class="vx-col w-full">
                  <b-badge
                    class="w-full"
                    variant="success"
                    v-if="data.data.SONUC === 'OK'"
                  >
                    OK
                  </b-badge>
                  <b-badge
                    class="w-full"
                    variant="success"
                    v-if="data.data.SONUC === 'S.OK'"
                  >
                    S.OK
                  </b-badge>
                  <b-badge
                    class="w-full"
                    variant="danger"
                    v-if="data.data.SONUC === 'NOK'"
                  >
                    NOK
                  </b-badge>
                </div>
              </div>
            </template>
            <DxColumn
              :width="120"
              data-field="SAPMA"
              caption="Sapma"
              :allow-editing="false"
            />

            <DxColumn
              :width="350"
              data-field="ACK1"
              caption="Açıklama"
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
                title: "Hata",
                text: satirlar[0].ACIKLAMA,
                color: "danger",
                acceptText: "Tamam",
              });
              return;
            }
            for (var i = 0; i < satirlar.length; i++) {
              var satir = satirlar[i];
              let min = satir.OLCUM - satir.TOLERANS_N;
              let max = satir.OLCUM + satir.TOLERANS_P;
              let olcumDegeri = parseFloat(satir.OLCUM);
              if (!isNaN(olcumDegeri)) {
                if (olcumDegeri >= min && olcumDegeri <= max) {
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
                satir.SAPMA = null;
              }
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
            title: "Hata",
            text: error.response.data,
            color: "danger",
            position: "top-center",
          });
        });
    },
    async listele() {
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
        metin5: this.tarih && this.tarih.bas ? this.tarih.bas : "",
        metin6: this.tarih && this.tarih.bit ? this.tarih.bit : "",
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
            title: "Hata",
            text: error.response.data,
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
        metin1: search,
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
