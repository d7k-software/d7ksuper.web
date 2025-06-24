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
            <DxColumn
              :allow-editing="false"
              data-field="VARCODE"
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
              data-field="OLCUALET"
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
                  v-if="data.data.VARCODE != 0 || data.data.TOLERANS_P != 0"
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
          </DxDataGrid>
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
            <DxColumn
              :allow-editing="false"
              data-field="VARCODE"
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
              data-field="OLCUALET"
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
                  v-if="data.data.VARCODE != 0 || data.data.TOLERANS_P != 0"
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
            <DxColumn
              :width="120"
              caption="Ölçüm Sonucu"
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
              caption="OK_NOK"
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
                    <vs-select-item value="OK" text="Ok" />
                    <vs-select-item value="NOK" text="Not Ok" />
                    <vs-select-item value="S.OK" text="Şartlı Ok" />
                  </vs-select>
                </div>
              </div>
            </template>
            <DxColumn
              :width="120"
              data-field="SAPMA"
              caption="Sapma"
              :allow-editing="false"
            />
            <DxColumn :width="130" caption="Sonuç" cell-template="sonucTemp" />
            <template #sonucTemp="{ data }">
              <div class="vx-row">
                <div class="vx-col w-full">
                  <b-badge
                    class="w-full"
                    variant="success"
                    v-if="data.data.SONUC === true"
                  >
                    OK
                  </b-badge>
                  <b-badge
                    class="w-full"
                    variant="danger"
                    v-if="data.data.SONUC === false"
                  >
                    NOK
                  </b-badge>
                </div>
              </div>
            </template>
            <DxColumn
              :width="350"
              data-field="ACK"
              caption="Açıklama"
              cssClass="ColumnsAutomatic"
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
    if (this.makine != null) {
      var tezgah = {
        KOD: this.makine.TEZGAHKOD,
        AD: this.makine.TEZGAHAD,
      };
      this.tezgahlar.push(tezgah);
      this.selectedTezgah = tezgah;
    }
    if (this.mps != null) {
      this.selectedEvrak = this.mps.EVRAKNO;
      this.selectedJob = this.mps.JOBNO;
    }
  },
  computed: {},
  watch: {},
  methods: {
    async listele() {
      this.dataSource = new DataSource({
        store: new ArrayStore({
          data: null,
        }),
      });
      this.$vs.loading();
      this.kriterler1 = {
        metin1: "",
        metin2: "",
        metin3: "",
        metin4: "",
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
