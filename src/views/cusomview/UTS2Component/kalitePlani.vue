<template>
  <div class="vx-row mt-3">
    <div class="vx-col w-full">
      <b-tabs>
        <!-- TAB 1 -->
        <b-tab title="Kontrol Planı">
          <!-- ÜST FORM -->
          <div class="vx-row mb-4">
            <div class="vx-col w-full lg:w-5/12">
              <div class="vx-row">
                <div class="vx-col w-full lg:w-6/12">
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
                <div class="vx-col w-full lg:w-6/12">
                  <div class="mt-6 pt-2">
                    <h5>Föy No: {{ form.foyNo }}</h5>
                  </div>
                </div>
              </div>
              <div class="vx-row">
                <div class="vx-col w-full lg:w-6/12">
                  <small>Kontrol Eden</small>
                  <vs-select
                    class="w-full"
                    autocomplete
                    v-model="form.kontrolEden"
                    :options="kontrolEdenler"
                  >
                    <vs-select-item
                      :key="index"
                      :value="item.KOD"
                      :text="item.KOD"
                      v-for="(item, index) in kontrolEdenler"
                    />
                  </vs-select>
                </div>
                <div class="vx-col w-full lg:w-6/12">
                  <small>Şifre</small>
                  <vs-input class="w-full" v-model="form.sifre" size="small" />
                </div>
              </div>
            </div>
            <div class="vx-col w-full lg:w-3/12">
              <div class="vx-row">
                <div class="vx-col w-full">
                  <small>Kod</small>
                  <v-select :options="kodlar" v-model="form.kod" dense />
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

            <div class="vx-col w-full lg:w-4/12">
              <div class="vx-row mt-6">
                <div class="vx-col w-full lg:w-6/12">
                  <div class="vx-row mt-2">
                    <div class="vx-col w-full">
                      <vs-button color="primary" class="mb-2 w-full">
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
                <div class="vx-col w-full lg:w-6/12">
                  <div class="vx-row mt-2">
                    <div class="vx-col w-full">
                      <vs-button color="warning" class="mb-2 w-full">
                        Rapor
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
                :column-auto-width="true"
                height="60vh"
              >
                <DxColumn data-field="KOD" caption="Kod" width="100" />
                <DxColumn data-field="OZEL_ACIKLAMA" caption="Özel Açıklama" />
                <DxColumn data-field="OLCU_ALETI" caption="Ölçü Aleti" />
                <DxColumn data-field="KARAKTERISTIK" caption="Karakteristik" />
                <DxColumn
                  data-field="BEKLENEN_DEGER"
                  caption="Beklenen Değer"
                />
                <DxColumn data-field="OLCUM_SONUCU" caption="Ölçüm Sonucu" />
                <DxColumn data-field="OK_NOK" caption="OK/NOK" />
                <DxColumn data-field="SAPMA" caption="Sapma" />
                <DxColumn data-field="SONUC" caption="Sonuç" />
                <DxColumn data-field="ACIKLAMA" caption="Açıklama" />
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
        foyNo: 14,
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
    this.kodTurleri();
  },
  methods: {
    //Uts2OprtList bu sayfada kullanılacak mıs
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
    async kodTurleri() {
      this.kriterler1 = {
        queryKey: "Uts2KltKodList",
      };
      this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then((res) => {
          this.kontrolEdenler = JSON.parse(res.data.data.dataJson);
        });
    },
  },
};
</script>

<style></style>
