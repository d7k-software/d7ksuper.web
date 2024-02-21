<template>
  <div style="margin-top:-15px">
    <vs-tabs v-model="tabIndex">
      <vs-tab label="Satınalma Siparişi Oluştur">
        <div class="vx-row">
          <div class="vx-col w-full lg:w-2/12">
            <div class="vx-row mb-3">
              <div class="vx-col mt-1 w-full lg:w-4/12">
                <span>Evrak No</span>
              </div>
              <div class="vx-col w-full lg:w-8/12">
                <vs-input style="width: 100%" size="small" />
              </div>
            </div>
            <div class="vx-row mb-3">
              <div class="vx-col mt-1 w-full lg:w-4/12">
                <span>Tarih</span>
              </div>
              <div class="vx-col w-full lg:w-8/12">
                <vs-input class="w-full" type="date" format="yyyy/MM/dd" size="small"></vs-input>
              </div>
            </div>
            <div class="vx-row mb-3">
              <div class="vx-col mt-1 w-full lg:w-4/12">
                <span>Zaman</span>
              </div>
              <div class="vx-col w-full lg:w-8/12">
                <vs-input style="width: 100%" size="small" />
              </div>
            </div>
            <div class="vx-row mb-3">
              <div class="vx-col mt-1 w-full lg:w-4/12">
                <span>Belge No</span>
              </div>
              <div class="vx-col w-full lg:w-8/12">
                <vs-input style="width: 100%" size="small" />
              </div>
            </div>
          </div>
          <div class="vx-col w-full lg:w-2/12">
            <div class="vx-row mb-3">
              <div class="vx-col mt-1 w-full lg:w-4/12">
                <span>Cari Kod</span>
              </div>
              <div class="vx-col w-full lg:w-8/12">
                <vx-input-group prependClasses="border border-solid border-grey border-r-0">
                  <template slot="prepend">
                    <div class="prepend-text">
                      <a href="#" @click="cariSecim()" class="flex items-center text-sm">
                        <feather-icon icon="EditIcon" svgClasses="w-5 h-5" />
                      </a>
                    </div>
                  </template>
                  <vs-input
                    class="w-full"
                    size="small"
                    v-model="secilenMusteri.KOD"
                    disabled
                    style="color:red !important"
                  />
                </vx-input-group>
              </div>
            </div>
            <div class="vx-row mb-3">
              <div class="vx-col mt-1 w-full lg:w-4/12">
                <span>Cari Ad</span>
              </div>
              <div class="vx-col w-full lg:w-8/12">
                <vs-input
                  class="w-full"
                  size="small"
                  v-model="secilenMusteri.AD"
                  disabled
                  style="color:red !important"
                />
              </div>
            </div>
            <div class="vx-row mb-3">
              <div class="vx-col mt-1 w-full lg:w-4/12">
                <span>Ödemeler</span>
              </div>
              <div class="vx-col w-full lg:w-8/12">
                <vs-input class="w-full" size="small" />
              </div>
            </div>
            <div class="vx-row mb-3">
              <div class="vx-col mt-1 w-full lg:w-4/12">
                <span>Tic. İş. Gr.</span>
              </div>
              <div class="vx-col w-full lg:w-8/12">
                <vs-input class="w-full" size="small" />
              </div>
            </div>
          </div>
          <div class="vx-col w-full lg:w-2/12">
            <div class="vx-row mb-3">
              <div class="vx-col mt-1 w-full lg:w-4/12">
                <span>İşyeri</span>
              </div>
              <div class="vx-col w-full lg:w-8/12">
                <vs-input style="width: 100%" size="small" />
              </div>
            </div>
            <div class="vx-row mb-3">
              <div class="vx-col mt-1 w-full lg:w-4/12">
                <span>Bölüm</span>
              </div>
              <div class="vx-col w-full lg:w-8/12">
                <vs-input style="width: 100%" size="small" />
              </div>
            </div>
            <div class="vx-row mb-3">
              <div class="vx-col mt-1 w-full lg:w-4/12">
                <span>Fabrika</span>
              </div>
              <div class="vx-col w-full lg:w-8/12">
                <vs-input style="width: 100%" size="small" />
              </div>
            </div>
            <div class="vx-row mb-3">
              <div class="vx-col mt-1 w-full lg:w-4/12">
                <span>Ambar</span>
              </div>
              <div class="vx-col w-full lg:w-8/12">
                <vs-input style="width: 100%" size="small" />
              </div>
            </div>
          </div>
          <div class="vx-col w-full lg:w-2/12">
            <div class="vx-row mb-3">
              <div class="vx-col mt-1 w-full lg:w-4/12">
                <span>Yük. Tarihi</span>
              </div>
              <div class="vx-col w-full lg:w-8/12">
                <vs-input style="width: 100%" size="small" />
              </div>
            </div>
          </div>
          <div class="vx-col w-full lg:w-3/12">
            <div class="vx-row mb-3">
              <div class="vx-col mt-1 w-full lg:w-4/12">
                <span>Özel Kod</span>
              </div>
              <div class="vx-col w-full lg:w-8/12">
                <vs-input style="width: 100%" size="small" />
              </div>
            </div>
            <div class="vx-row mb-3">
              <div class="vx-col mt-1 w-full lg:w-4/12">
                <span>Yetki Kodu</span>
              </div>
              <div class="vx-col w-full lg:w-8/12">
                <vs-input style="width: 100%" size="small" />
              </div>
            </div>
            <div class="vx-row mb-3">
              <div class="vx-col mt-1 w-full lg:w-4/12">
                <span>Satış El.</span>
              </div>
              <div class="vx-col w-full lg:w-8/12">
                <vs-input style="width: 100%" size="small" />
              </div>
            </div>
            <div class="vx-row mb-3">
              <div class="vx-col mt-1 w-full lg:w-4/12">
                <span>Proje Kodu</span>
              </div>
              <div class="vx-col w-full lg:w-8/12">
                <vs-input style="width: 100%" size="small" />
              </div>
            </div>
          </div>
          <div class="vx-col w-full lg:w-1/12" style="float: right">
            <div class="vx-row mb-3">
              <div class="vx-col mt-1 w-full">
                <vs-button size="small" @click="kaydet()" color="success" class="w-full">Kaydet</vs-button>
              </div>
            </div>
            <div class="vx-row mb-3">
              <div class="vx-col mt-1 w-full">
                <vs-button size="small" @click="vazgec()" color="danger" class="w-full">Vazgeç</vs-button>
              </div>
            </div>
          </div>
        </div>
        <div class="vx-row">
          <div class="vx-col w-full">
            <DxDataGrid
              :data-source="satinAlmaSource"
              :remote-operations="false"
              :allow-column-resizing="true"
              :allow-column-reordering="true"
              column-resizing-mode="widget"
              :column-min-width="100"
              :row-alternation-enabled="false"
              :show-borders="true"
              :show-row-lines="true"
              :show-column-headers="true"
              :word-wrap-enabled="true"
              height="400px"
            >
              <DxEditing
                :allow-updating="true"
                :allow-adding="false"
                :allow-deleting="false"
                :allow-editing="true"
                mode="cell"
              ></DxEditing>
              <DxFilterRow :visible="false" />
              <DxFilterPanel :visible="false" />
              <DxFilterBuilderPopup :position="filterBuilderPopupPosition" />
              <DxHeaderFilter :visible="false" />

              <DxColumnFixing :enabled="true" />
              <DxColumn data-field="ID" caption="ID" :visible="false" sort-order="desc" />

              <DxColumn :width="160" data-field="TUR" caption="Türü" :allow-editing="false" />
              <DxColumn data-field="KOD" caption="Kodu" :allow-editing="false" />
              <DxColumn data-field="ACIKLAMA" caption="Açıklama" :allow-editing="false" />
              <DxColumn data-field="AD" caption="Adı" :allow-editing="false" />
              <DxColumn
                data-field="MIKTAR"
                caption="Miktar"
                :width="160"
                format="#,##0.###"
                data-type="number"
                :allow-editing="false"
              />
              <DxColumn data-field="BIRIM" caption="Birim" :width="160" :allow-editing="false" />
              <DxColumn
                data-field="BIRIMFIYAT"
                caption="Birim Fiyat"
                :width="160"
                format="#,##0.###"
                data-type="number"
                :allow-editing="false"
              />

              <DxColumn
                data-field="TOPLAMTUTAR"
                caption="Toplam Tutar"
                :width="160"
                format="#,##0.###"
                data-type="number"
                :allow-editing="false"
              />
              <DxColumn
                data-field="PARABIRIMI"
                caption="Para Birimi"
                :width="160"
                :allow-editing="false"
              />
              <DxColumn
                data-field="MASRAFMERKEZI"
                caption="Masraf Merkezi"
                :width="200"
                :allow-editing="false"
              />
              <DxColumnFixing :enabled="true" />

              <DxGroupPanel :visible="false" />
              <DxSearchPanel :visible="false" :highlight-case-sensitive="true" />
              <DxGrouping :auto-expand-all="false" />
              <DxPager :allowed-page-sizes="pageSizes" :show-page-size-selector="true" />
              <DxPaging :page-size="100" />
            </DxDataGrid>
          </div>
        </div>
        <div class="vx-row mt-3">
          <div class="vx-col w-full lg:w-2/12">
            <div class="vx-row">
              <div class="vx-col w-full">
                <h4>Kullanılacak Para Birimi</h4>
              </div>
            </div>
            <div class="vx-row mt-2">
              <div class="vx-col w-full">
                <vs-radio color="danger" v-model="evrakRadio" vs-value="A">Raporlama Dövizi</vs-radio>
              </div>
            </div>
            <div class="vx-row mt-2">
              <div class="vx-col w-full">
                <vs-radio color="danger" v-model="evrakRadio" vs-value="B">İşlem Dövizi</vs-radio>
              </div>
            </div>
            <div class="vx-row mt-2">
              <div class="vx-col w-full">
                <vs-radio color="danger" v-model="evrakRadio" vs-value="C">Euro</vs-radio>
              </div>
            </div>
          </div>
          <div class="vx-col w-full lg:w-2/12">
            <div class="vx-row">
              <div class="vx-col w-full">
                <h4>Satırlar</h4>
              </div>
            </div>
            <div class="vx-row mt-2">
              <div class="vx-col w-full">
                <vs-radio color="danger" v-model="satirRadio" vs-value="0">Yerel Para Birimi</vs-radio>
              </div>
            </div>
            <div class="vx-row mt-2">
              <div class="vx-col w-full">
                <vs-radio color="danger" v-model="satirRadio" vs-value="1">Raporlama Dövizi</vs-radio>
              </div>
            </div>
            <div class="vx-row mt-2">
              <div class="vx-col w-full">
                <vs-radio color="danger" v-model="satirRadio" vs-value="2">İşlem Dövizi</vs-radio>
              </div>
            </div>
            <div class="vx-row mt-2">
              <div class="vx-col w-full">
                <vs-radio color="danger" v-model="satirRadio" vs-value="3">Euro</vs-radio>
              </div>
            </div>
            <div class="vx-row mt-2">
              <div class="vx-col w-full">
                <vs-radio color="danger" v-model="satirRadio" vs-value="4">Fiyatlandırma Dövizi</vs-radio>
              </div>
            </div>
          </div>
        </div>
      </vs-tab>
      <vs-tab label="Satınalma Talepleri" vs-label="Edit">
        <div class="vx-row mb-3">
          <div class="vx-col w-full lg:w-10/12" style="float: right"></div>
          <div class="vx-col w-full lg:w-2/12" style="float: right">
            <vs-button color="success" class="w-full" @click="TalepleriGetir()">Listele</vs-button>
          </div>
        </div>
        <div class="vx-row">
          <div class="vx-col w-full">
            <DxDataGrid
              :data-source="talepSource"
              :remote-operations="false"
              :allow-column-resizing="true"
              :allow-column-reordering="true"
              column-resizing-mode="widget"
              :column-min-width="100"
              :row-alternation-enabled="false"
              :show-borders="true"
              :show-row-lines="true"
              :show-column-headers="true"
              :word-wrap-enabled="true"
              height="550px"
            >
              <DxEditing
                :allow-updating="true"
                :allow-adding="false"
                :allow-deleting="false"
                :allow-editing="true"
                mode="cell"
              ></DxEditing>
              <DxFilterRow :visible="false" />
              <DxFilterPanel :visible="false" />
              <DxFilterBuilderPopup :position="filterBuilderPopupPosition" />
              <DxHeaderFilter :visible="false" />

              <DxColumnFixing :enabled="true" />
              <DxColumn data-field="ID" caption="ID" :visible="false" sort-order="desc" />

              <DxColumn :width="160" data-field="KOD" caption="Türü" :allow-editing="false" />
              <DxColumn data-field="AD" caption="Kodu" :allow-editing="false" />
              <DxColumn
                data-field="STOK_MIKTAR"
                caption="Stok Miktarı"
                :width="160"
                format="#,##0.###"
                data-type="number"
                :allow-editing="false"
              />
              <DxColumn
                data-field="STOKMIKTARBIRIM"
                caption="Birim"
                :width="160"
                :allow-editing="false"
              />

              <DxColumn
                data-field="ACIKLAMA"
                caption="Açıklama"
                cssClass="ColumnsColor"
                :width="350"
                :allow-editing="true"
              />

              <DxColumnFixing :enabled="true" />

              <DxGroupPanel :visible="false" />
              <DxSearchPanel :visible="false" :highlight-case-sensitive="true" />
              <DxGrouping :auto-expand-all="false" />
              <DxPager :allowed-page-sizes="pageSizes" :show-page-size-selector="true" />
              <DxPaging :page-size="100" />
            </DxDataGrid>
          </div>
        </div>
      </vs-tab>
    </vs-tabs>
    <vs-popup class="holamundo" title="Cari Seçimi" :active.sync="cariPopup">
      <div class="vx-row" style="height:450px">
        <div class="vx-col w-full lg:w-10/12">
          <v-select
            label="AD"
            :filterable="false"
            :options="musteriler"
            v-model="secilenMusteri"
            :getOptionLabel="(musteriler) => musteriler.AD"
            @search="musterionSearch"
            @input="urunsearchClear"
          >
            <template slot="no-options">Tedarikçi ara..</template>
            <template slot="option" slot-scope="option">
              <div class="d-center">{{ option["AD"] }} - {{ option["KOD"] }}</div>
            </template>
            <template slot="selected-option" slot-scope="option">
              <div class="selected d-center">{{ option["AD"] }}</div>
            </template>
          </v-select>
        </div>
        <div class="vx-col w-full lg:w-2/12">
          <vs-button @click="cariSec()" color="danger" class="w-full">Tamam</vs-button>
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
  DxSummary,
  DxTotalItem,
  DxKeyboardNavigation
} from "devextreme-vue/data-grid";
import DataSource from "devextreme/data/data_source";
import ArrayStore from "devextreme/data/array_store";
import * as lang from "vuejs-datepicker/src/locale";

import vSelect from "vue-select";
export default {
  props: ["comp"],
  components: {
    vSelect,
    lang,
    ArrayStore,
    DataSource,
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
    DxSummary,
    DxTotalItem,
    DxKeyboardNavigation
  },
  data() {
    return {
      pageSizes: [50, 100, "all"],
      languages: lang,
      format: "dd/MM/yyyy",
      filterBuilderPopupPosition: {
        of: window,
        at: "top",
        my: "top",
        offset: { y: 10 }
      },
      satinAlmaSource: new DataSource({
        store: new ArrayStore({
          data: null
        })
      }),
      talepSource: new DataSource({
        store: new ArrayStore({
          data: null
        })
      }),
      //Select Modeller
      secilenMusteri: {
        KOD: "",
        AD: ""
      },

      //Select Modeller bitti
      //
      //Array Modelleri
      musteriler: [],

      //Array Modelleribitti
      //
      // Popup Aralıgı
      cariPopup: false,

      // Popup Aralıgı
      tabIndex: 0,
      evrakRadio: "A",
      satirRadio: "0"
    };
  },
  created() {},
  methods: {
    async kaydet() {
      console.log(this.evrakRadio);
      console.log(this.satirRadio);
    },
    async vazgec() {
      console.log(this.evrakRadio);
      console.log(this.satirRadio);
    },
    async TalepleriGetir() {
      console.log("");
    },
    musterionSearch(search, loading) {
      if (search.length >= 4) {
        loading(true);
        search = search.toUpperCase();
        this.musterisearch(loading, search);
      }
    },
    musterisearch(loading, search, vm) {
      this.kriterler1 = {
        metin1: search,
        queryKey: "CarikodAdSource"
      };
      this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then(res => {
          this.musteriler = JSON.parse(res.data.data.dataJson);
          loading(false);
        });
    },
    async cariSecim() {
      this.secilenUrun = { KOD: "", AD: "" };
      this.cariPopup = true;
    },
    async cariSec() {
      this.cariPopup = false;
    }
  }
};
</script>

<style>
</style>