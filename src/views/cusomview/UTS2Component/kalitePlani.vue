<template>
  <div class="vx-row mt-3">
    <div class="vx-col w-full">
      <b-tabs>
        <!-- TAB 1 -->
        <b-tab title="Kontrol Planı">
          <!-- ÜST FORM -->
          <div class="vx-row mb-4">
            <div class="vx-col w-full lg:w-7/12">
              <div class="vx-row">
                <div class="vx-col w-full lg:w-7/12">
                  <small>Kontrol Türü</small>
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
                <div class="vx-col w-full lg:w-5/12">
                  <div class="mt-6 pt-2">
                    <h5>Föy No: {{ form.foyNo }}</h5>
                  </div>
                </div>
              </div>
              <div class="vx-row">
                <div class="vx-col w-full lg:w-7/12">
                  <small>Kontrol Eden</small>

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
                <div class="vx-col w-full lg:w-5/12">
                  <small>Şifre</small>
                  <vs-input class="w-full" v-model="form.sifre" size="small" />
                </div>
              </div>
            </div>
            <div class="vx-col w-full lg:w-3/12">
              <div class="vx-row">
                <div class="vx-col w-full">
                  <small>Kod</small>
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
                  <small>Açıklama</small>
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
                  <div class="vx-row mt-2">
                    <div class="vx-col w-full">
                      <vs-button
                        color="primary"
                        class="mb-2 w-full"
                        @click="kaydet()"
                      >
                        Kaydet
                      </vs-button>
                    </div>
                  </div>
                  <div class="vx-row mt-2">
                    <div class="vx-col w-full">
                      <vs-button color="danger" class="w-full">
                        Kontrol Plan Aç
                      </vs-button>
                    </div>
                  </div>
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
                <DxColumn data-field="VARCODE" caption="Kod" width="100" />
                <DxColumn data-field="VARASPNAME" caption="Özel Açıklama" />
                <DxColumn data-field="OLCUALET" caption="Ölçü Aleti" />
                <DxColumn data-field="KTS" caption="Karakteristik" />
                <DxColumn caption="Beklenen Değer" cell-template="chTemplate" />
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
                      <p>{{ data.data.NORMALTEXT1 }}</p>
                    </div>
                  </div>
                </template>
                <DxColumn data-field="OLCUSTR" caption="Ölçüm Sonucu" />
                <DxColumn data-field="ISM" caption="OK/NOK" />
                <DxColumn data-field="TOLERANS_N" caption="Sapma -" />
                <DxColumn data-field="TOLERANS_P" caption="Sapma +" />
                <DxColumn data-field="ILKAYAR" caption="Sonuç" />
                <DxColumn data-field="ACK" caption="Açıklama" />

                <DxEditing
                  :allow-updating="false"
                  :allow-adding="false"
                  :allow-deleting="false"
                />
              </DxDataGrid>
            </div>
          </div>
        </b-tab>

        <!-- TAB 2 -->
        <b-tab title="Resimler">
          <p>Resimler sekmesi içerikleri buraya gelecek...</p>
        </b-tab>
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
    };
  },
  created() {
    this.kontrolTurleriGetir();
    this.kodlariGetir();
    this.getFoyNo();
    console.log(this.makine);
    console.log(this.mps);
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
    tetikleMethod() {
      console.log("Alanlardan biri değişti veya doldu.");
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
          console.log(satirlar);
          this.dataSource = new DataSource({
            store: new ArrayStore({
              data: satirlar,
            }),
          });
          this.$vs.loading.close();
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
    //Uts2KltGetFoyNo
    async getFoyNo() {
      this.kriterler1 = {
        metin1: this.makine.TEZGAHKOD,
        metin2: this.mps.EVRAKNO,
        queryKey: "Uts2KltGetFoyNo",
      };
      this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then((response) => {
          var satirlar = JSON.parse(response.data.data.dataJson);
          console.log(satirlar);
          if (satirlar.length > 0) {
            this.form.foyNo = satirlar[0].KaliteKontrolNo;
          }
          this.$vs.loading.close();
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
    onSearch(search, loading) {
      if (search.length >= 4) {
        loading(true);
        this.search(loading, search);
      }
    },
    search(loading, search) {
      this.kriterler1 = {
        metin1: search,
        queryKey: "Uts2OprtList",
      };
      this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then((res) => {
          this.kontrolEdenler = JSON.parse(res.data.data.dataJson);

          loading(false);
        });
    },
    async kaydet() {
      console.log(this.mps.EVRAKNO);
      console.log(this.makine.TEZGAHKOD);
      console.log(this.form.kontrolTuru);
      console.log(this.form.kontrolEden);
      console.log(this.form.foyNo);
    },
  },
};
</script>

<style></style>
