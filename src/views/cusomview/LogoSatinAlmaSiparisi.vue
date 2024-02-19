<template>
  <div style="margin-top:-15px">
    <vs-tabs v-model="tabIndex">
      <!-- vs-alignment="fixed" alignment="fixed" -->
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
                <vs-input type="date" format="yyyy/MM/dd" size="small"></vs-input>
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
                <vs-input style="width: 100%" size="small" />
              </div>
            </div>
            <div class="vx-row mb-3">
              <div class="vx-col mt-1 w-full lg:w-4/12">
                <span>Cari Ad</span>
              </div>
              <div class="vx-col w-full lg:w-8/12">
                <vs-input style="width: 100%" size="small" />
              </div>
            </div>
            <div class="vx-row mb-3">
              <div class="vx-col mt-1 w-full lg:w-4/12">
                <span>Ödemeler</span>
              </div>
              <div class="vx-col w-full lg:w-8/12">
                <vs-input style="width: 100%" size="small" />
              </div>
            </div>
            <div class="vx-row mb-3">
              <div class="vx-col mt-1 w-full lg:w-4/12">
                <span>Tic. İş. Gr.</span>
              </div>
              <div class="vx-col w-full lg:w-8/12">
                <vs-input style="width: 100%" size="small" />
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
          <div class="vx-col w-full lg:w-2/12">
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
          <div class="vx-col w-full lg:w-2/12" style="float: right"></div>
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
export default {
  props: ["comp"],
  components: {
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
      tabIndex: 0
    };
  },
  created() {},
  methods: { async TalepleriGetir() {} }
};
</script>

<style>
</style>