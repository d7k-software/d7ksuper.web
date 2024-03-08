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
                <vs-input
                  class="w-full"
                  size="small"
                  disabled
                  v-model="secilenEvrakNo"
                  style="color:red !important"
                />
              </div>
            </div>
            <div class="vx-row mb-3">
              <div class="vx-col mt-1 w-full lg:w-4/12">
                <span>Tarih</span>
              </div>
              <div class="vx-col w-full lg:w-8/12">
                <vs-input
                  class="w-full"
                  type="date"
                  format="yyyy/MM/dd"
                  size="small"
                  v-model="secilenTarih"
                ></vs-input>
              </div>
            </div>
            <div class="vx-row mb-3">
              <div class="vx-col mt-1 w-full lg:w-4/12">
                <span>Zaman</span>
              </div>
              <div class="vx-col w-full lg:w-8/12">
                <vs-input
                  style="color:red !important"
                  size="small"
                  v-model="secilenSaat"
                  disabled
                  class="w-full"
                />
              </div>
            </div>
            <div class="vx-row mb-3">
              <div class="vx-col mt-1 w-full lg:w-4/12">
                <span>Belge No</span>
              </div>
              <div class="vx-col w-full lg:w-8/12">
                <vs-input size="small" v-model="secilenBelgeNo" class="w-full" />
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
                <vs-select
                  class="w-full"
                  autocomplete
                  v-model="secilenOdeme"
                  style="max-height:12px !important;padding:0px !important"
                >
                  <vs-select-item
                    :key="index"
                    :value="item"
                    :text="item.AD"
                    v-for="(item, index) in odemeler"
                  />
                </vs-select>
              </div>
            </div>
            <div class="vx-row mb-3">
              <div class="vx-col mt-1 w-full lg:w-4/12">
                <span>Tic. İş. Gr.</span>
              </div>
              <div class="vx-col w-full lg:w-8/12">
                <vs-select
                  class="w-full"
                  autocomplete
                  v-model="secilenTicariGrup"
                  style="max-height:12px !important;padding:0px !important"
                >
                  <vs-select-item
                    :key="index"
                    :value="item"
                    :text="item.AD"
                    v-for="(item, index) in ticariGruplar"
                  />
                </vs-select>
              </div>
            </div>
          </div>
          <div class="vx-col w-full lg:w-2/12">
            <div class="vx-row mb-3">
              <div class="vx-col mt-1 w-full lg:w-4/12">
                <span>İşyeri</span>
              </div>
              <div class="vx-col w-full lg:w-8/12">
                <vs-select
                  class="w-full"
                  autocomplete
                  v-model="secilenFabrika"
                  style="max-height:12px !important;padding:0px !important"
                >
                  <vs-select-item
                    :key="index"
                    :value="item"
                    :text="item.NR+' - '+item.AD"
                    v-for="(item, index) in fabrikaBolumIsyerleri"
                  />
                </vs-select>
              </div>
            </div>
            <div class="vx-row mb-3">
              <div class="vx-col mt-1 w-full lg:w-4/12">
                <span>Bölüm</span>
              </div>
              <div class="vx-col w-full lg:w-8/12">
                <vs-select
                  class="w-full"
                  autocomplete
                  v-model="secilenFabrika"
                  style="max-height:12px !important;padding:0px !important"
                >
                  <vs-select-item
                    :key="index"
                    :value="item"
                    :text="item.NR+' - '+item.AD"
                    v-for="(item, index) in fabrikaBolumIsyerleri"
                  />
                </vs-select>
              </div>
            </div>
            <div class="vx-row mb-3">
              <div class="vx-col mt-1 w-full lg:w-4/12">
                <span>Fabrika</span>
              </div>
              <div class="vx-col w-full lg:w-8/12">
                <vs-select
                  class="w-full"
                  autocomplete
                  v-model="secilenFabrika"
                  style="max-height:12px !important;padding:0px !important"
                >
                  <vs-select-item
                    :key="index"
                    :value="item"
                    :text="item.NR+' - '+item.AD"
                    v-for="(item, index) in fabrikaBolumIsyerleri"
                  />
                </vs-select>
              </div>
            </div>
            <div class="vx-row mb-3">
              <div class="vx-col mt-1 w-full lg:w-4/12">
                <span>Ambar</span>
              </div>
              <div class="vx-col w-full lg:w-8/12">
                <vs-select
                  class="w-full"
                  autocomplete
                  v-model="secilenDepo"
                  style="max-height:12px !important;padding:0px !important"
                >
                  <vs-select-item
                    :key="index"
                    :value="item"
                    :text="item.KOD+' - '+item.AD"
                    v-for="(item, index) in depolar"
                  />
                </vs-select>
              </div>
            </div>
          </div>
          <div class="vx-col w-full lg:w-2/12">
            <div class="vx-row mb-3">
              <div class="vx-col mt-1 w-full lg:w-4/12">
                <span>Yük. Tarihi</span>
              </div>
              <div class="vx-col w-full lg:w-8/12">
                <vs-input
                  class="w-full"
                  type="date"
                  format="yyyy/MM/dd"
                  size="small"
                  v-model="secilenYuklemeTarihi"
                ></vs-input>
              </div>
            </div>
            <div class="vx-row mb-3">
              <div class="vx-col mt-1 w-full lg:w-4/12">
                <span>Tes. Şekli</span>
              </div>
              <div class="vx-col w-full lg:w-8/12">
                <vs-select
                  class="w-full"
                  autocomplete
                  v-model="secilenTeslimatSekli"
                  style="max-height:12px !important;padding:0px !important"
                >
                  <vs-select-item
                    :key="index"
                    :value="item"
                    :text="item.AD"
                    v-for="(item, index) in teslimatSekilleri"
                  />
                </vs-select>
              </div>
            </div>
          </div>
          <div class="vx-col w-full lg:w-3/12">
            <div class="vx-row mb-3">
              <div class="vx-col mt-1 w-full lg:w-4/12">
                <span>Satış El.</span>
              </div>
              <div class="vx-col w-full lg:w-8/12">
                <vs-select
                  class="w-full"
                  autocomplete
                  v-model="secilenSatisElemani"
                  style="max-height:12px !important;padding:0px !important"
                >
                  <vs-select-item
                    :key="index"
                    :value="item"
                    :text="item.KOD+' - '+item.AD"
                    v-for="(item, index) in satisElemanlari"
                  />
                </vs-select>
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
            <div class="vx-row mb-3">
              <div class="vx-col mt-1 w-full">
                <vs-button
                  size="small"
                  icon-pack="feather"
                  icon="icon-plus"
                  @click="satirEkle()"
                  color="black"
                  class="w-full"
                >Satır Ekle</vs-button>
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
              :column-min-width="100"
              :row-alternation-enabled="true"
              :show-borders="true"
              :show-row-lines="true"
              :show-column-headers="true"
              :word-wrap-enabled="true"
              height="400px"
              @row-updated="editRecord"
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

              <DxColumn data-field="TUR" caption="Türü" :width="120" cssClass="ColumnsAutomatic">
                <DxLookup :data-source="satirTurler" value-expr="KOD" display-expr="AD" />
              </DxColumn>

              <DxColumn
                data-field="MASRAFMERKEZI"
                caption="Masraf Merkezi"
                :width="200"
                cssClass="ColumnsAutomatic"
              >
                <DxLookup
                  :data-source="masrafMerkezleri"
                  value-expr="MASRAFMERKEZI"
                  display-expr="AD"
                />
              </DxColumn>

              <DxColumn :width="500" caption="Kodu" :allow-editing="false" cell-template="kodgirX" />

              <template #kodgirX="{ data }">
                <div class="vx-row">
                  <div class="vx-col w-full">
                    <!-- @change="aramaCikis" -->
                    <vs-select
                      class="w-full"
                      autocomplete
                      v-model="data.data.PRODUCT"
                      @input-change="aramaYap"
                    >
                      <vs-select-item
                        :key="index"
                        :value="item"
                        :text="item.KOD + ' - ' + item.AD"
                        v-for="(item, index) in ortakSearch"
                      />
                    </vs-select>
                  </div>
                </div>
              </template>

              <DxColumn
                :width="400"
                data-field="ACIKLAMA"
                caption="Açıklama"
                :allow-editing="true"
                cssClass="ColumnsAutomatic"
              />

              <DxColumn
                data-field="MIKTAR"
                caption="Miktar"
                :width="160"
                format="#,##0.###"
                data-type="number"
                :allow-editing="true"
                cssClass="ColumnsAutomatic"
              />
              <DxColumn data-field="BIRIM" caption="Birim" :width="200" cssClass="ColumnsAutomatic">
                <DxLookup :data-source="satirBirim" value-expr="AD" display-expr="AD" />
              </DxColumn>

              <DxColumn
                data-field="BIRIMFIYAT"
                caption="Birim Fiyat"
                :width="160"
                format="#,##0.###"
                data-type="number"
                :allow-editing="true"
                cssClass="ColumnsAutomatic"
              />

              <DxColumn
                data-field="TOPLAMTUTAR"
                caption="KDV Hariç Tutar"
                :width="160"
                format="#,##0.###"
                data-type="number"
                :allow-editing="false"
              />

              <DxColumn
                data-field="PARABIRIMI"
                caption="Para Birimi"
                :width="120"
                cssClass="ColumnsAutomatic"
              >
                <DxLookup :data-source="paraBirimleri" value-expr="KOD" display-expr="AD" />
              </DxColumn>
              <DxColumn data-field="KDV" caption="KDV" :width="200" cssClass="ColumnsAutomatic">
                <DxLookup :data-source="satirKDV" value-expr="KOD" display-expr="AD" />
              </DxColumn>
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
          <div class="vx-col w-full lg:w-3/12">
            <div class="vx-row mb-3">
              <div class="vx-col mt-1 w-full lg:w-4/12">
                <span>İşlem Dövizi</span>
              </div>
              <div class="vx-col w-full lg:w-8/12">
                <vs-select
                  class="w-full"
                  autocomplete
                  v-model="secilenDoviz"
                  style="max-height:12px !important;padding:0px !important"
                >
                  <vs-select-item
                    :key="index"
                    :value="item"
                    :text="item.TARIH+' - '+item.DOVIZTURU"
                    v-for="(item, index) in islemDovizleri"
                  />
                </vs-select>
              </div>
            </div>
            <div class="vx-row mb-3">
              <div class="vx-col mt-1 w-full lg:w-4/12">
                <span>İşlem Dövizi Kur</span>
              </div>
              <div class="vx-col w-full lg:w-8/12">
                <vs-input
                  class="w-full"
                  style="color:red !important"
                  size="small"
                  type="number"
                  v-model="secilenDoviz.KUR"
                  disabled
                />
              </div>
            </div>
          </div>
          <div class="vx-col w-full lg:w-1/12"></div>
          <div class="vx-col w-full lg:w-2/12">
            <div class="vx-row mb-3">
              <div class="vx-col mt-1 w-full lg:w-4/12"></div>
              <div class="vx-col mt-1 w-full lg:w-8/12">
                <span>Yerel Para Birimi</span>
              </div>
            </div>
            <div class="vx-row mb-3">
              <div class="vx-col mt-1 w-full lg:w-6/12">
                <span>Toplam</span>
              </div>
              <div class="vx-col w-full lg:w-6/12">
                <vs-input
                  class="w-full"
                  style="color:red !important"
                  size="small"
                  type="number"
                  v-model="secilenToplamTutar"
                  disabled
                />
              </div>
            </div>
            <div class="vx-row mb-3">
              <div class="vx-col mt-1 w-full lg:w-6/12">
                <span>Toplam KDV</span>
              </div>
              <div class="vx-col w-full lg:w-6/12">
                <vs-input
                  class="w-full"
                  style="color:red !important"
                  size="small"
                  type="number"
                  v-model="secilenToplamKdv"
                  disabled
                />
              </div>
            </div>
            <div class="vx-row mb-3">
              <div class="vx-col mt-1 w-full lg:w-6/12">
                <span>Net</span>
              </div>
              <div class="vx-col w-full lg:w-6/12">
                <vs-input
                  class="w-full"
                  style="color:red !important"
                  size="small"
                  type="number"
                  v-model="secilenToplamNet"
                  disabled
                />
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
            @input="cariSecimCikis"
          >
            <!-- @input="urunsearchClear" -->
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
import moment from "moment";
import vSelect from "vue-select";
import DxSelectBox from "devextreme-vue/select-box";
export default {
  props: ["comp"],
  components: {
    DxSelectBox,
    moment,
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
          data: null,
          key: "ID"
        })
      }),
      talepSource: new DataSource({
        store: new ArrayStore({
          data: null,
          key: "ID"
        })
      }),
      //Select Modeller
      secilenMusteri: {
        KOD: "",
        AD: "",
        ODEMEREF: 0
      },
      secilenOdeme: {
        KOD: "",
        AD: "",
        LOGICALREF: null
      },
      secilenTeslimatSekli: {
        KOD: "",
        AD: "",
        LOGICALREF: null
      },
      secilenTarih: "",
      secilenYuklemeTarihi: "",
      secilenSatisElemani: {
        KOD: "",
        AD: "",
        LOGICALREF: null
      },
      secilenDepo: { KOD: "", AD: "", LOGICALREF: null },
      secilenTicariGrup: { KOD: "", AD: "", LOGICALREF: null },
      secilenEvrakNo: "",
      secilenSaat: "",
      secilenBelgeNo: "",
      secilenFabrika: { NR: "", AD: "" },
      secilenIsyeri: { NR: "", AD: "" },
      secilenBolum: { NR: "", AD: "" },
      secilenDoviz: "",
      secilenToplamTutar: 0,
      secilenToplamNet: 0,
      secilenToplamKdv: 0,
      //Select Modeller bitti
      //

      //Array Modelleri
      selectedRowsData: [],
      musteriler: [],
      odemeler: [],
      masrafMerkezleri: [],
      teslimatSekilleri: [],
      satisElemanlari: [],
      depolar: [],
      ticariGruplar: [],
      fabrikaBolumIsyerleri: [],
      paraBirimleri: [],
      islemDovizleri: [],
      satirTurler: [
        { KOD: 0, AD: "Malzeme" },
        { KOD: 4, AD: "Hizmet" }
      ],
      satirKDV: [
        { KOD: 1, AD: "Dahil" },
        { KOD: 0, AD: "Hariç" }
      ],
      satirBirim: [{ AD: "KG" }, { AD: "KOLI" }],
      ortakSearch: [], // Kod Ve Hizmet Aramalrını satır türüne göre veriyorum
      //Array Modelleribitti
      //
      // Popup Aralıgı
      cariPopup: false,

      // Popup Aralıgı
      tabIndex: 0,
      evrakRadio: "A", // A Raporlama Dövizi - B İşlem Dövizi - C Euro
      satirRadio: "0", // 4 Fiyatlandırma dövizi - 3 Euro - 2 İşlem Dövizi - 1 Raporlama Dövizi - 0 Yerel Para Birimi
      secilisatirTuru: 0 // satır türü seçime göre değişecek
    };
  },
  computed: {},

  created() {
    this.odemePlanlariGetir();
    this.masrafMerkezleriGetir();
    this.teslimatSekilleriGetir();
    this.satisElemanlariGetir();
    this.depolariGetir();
    this.ticariIslemGruplariGetir();
    this.fabrikaBolumIsyeriBilgisiGetir();
    this.paraBirimleriGetir();
    this.dovizleriGetir();
    this.secilenSaat = moment(new Date()).format("HH:mm:ss");
  },
  methods: {
    async editRecord(e) {
      var satir = e.data;
      if (this.secilisatirTuru != satir.TUR) {
        this.secilisatirTuru = satir.TUR;
        satir.PRODUCT = "";
      }
      if (satir.BIRIMFIYAT > 0 && satir.MIKTAR > 0) {
        satir.TOPLAMTUTAR = Number(satir.BIRIMFIYAT) * Number(satir.MIKTAR);
      }
      var satirlar = this.satinAlmaSource.store()._array;
      var toplamKDV = 0;
      var toplamTutar = 0;
      var toplamNet = 0;
      for (var i = 0; satirlar.length > 0; i++) {
        var satirTutar =
          Number(satirlar[i].MIKTAR) * Number(satirlar[i].BIRIMFIYAT);
        satirlar[i].KDVTUTAR =
          (Number(satirlar[i].MIKTAR) *
            Number(satirlar[i].BIRIMFIYAT) *
            Number(satirlar[i].KDVORANI)) /
          100;

        var satirKDV = 0;
        if (satirlar[i].KDV == 1) {
          //KDV dahil hesabı var ?? Yoksa birim fiyat kdv hesapla varsa KDV üzerinden hesap yap
        }
      }
    },

    async aramaYap(e) {
      // Burada satırturu değişimi olduğu taktirde searh ona göre bakılıyor.
      // ortak search burdan doluyo
      if (this.secilisatirTuru == 4) {
        if (e.srcElement.value.length > 3) {
          this.kriterler1 = {
            metin1: e.srcElement.value,
            queryKey: "LogoHizmetleriGetir"
          };
          this.$http
            .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
            .then(res => {
              this.ortakSearch = JSON.parse(res.data.data.dataJson);
            });
        }
      } else {
        if (e.srcElement.value.length > 3) {
          this.kriterler1 = {
            metin1: e.srcElement.value,
            queryKey: "LogoSatinAlmaUrunkodAdSource"
          };
          this.$http
            .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
            .then(res => {
              this.ortakSearch = JSON.parse(res.data.data.dataJson);
            });
        }
      }
    },
    async aramaCikis(e) {
      console.log(e);
    },
    async satirEkle() {
      var newRow = {
        MASRAFMERKEZI: 0,
        TUR: 0, // Malzeme Standart
        ACIKLAMA: "",
        MIKTAR: 0,
        BIRIM: "KG", // Dahil
        BIRIMFIYAT: 0,
        TOPLAMTUTAR: 0,
        PARABIRIMI: 160, //TL Standart
        PRODUCT: "",
        KDV: 1, // Dahil,
        KDVTUTAR: 0,
        KDVORANI: 20
      };
      this.secilisatirTuru = 0; // ilk satır tip malzeme olarak eklendi
      this.satinAlmaSource
        .store()
        .insert(newRow)
        .then(() => this.satinAlmaSource.reload());
    },
    async kaydet() {
      console.log(this.satinAlmaSource.store()._array);
      // var newRow = {
      //   MASRAFMERKEZI: 0,
      //   TUR: 0, // Malzeme Standart
      //   ACIKLAMA: "",
      //   MIKTAR: 0,
      //   BIRIM: "KG", // Dahil
      //   BIRIMFIYAT: 0,
      //   TOPLAMTUTAR: 0,
      //   PARABIRIMI: 160, //TL Standart
      //   PRODUCT: "",
      //   KDV: 1 // Dahil
      // };

      console.log(this.evrakRadio); // Evrak Döviz tipi string
      console.log(this.satirRadio); // Satır Döviz tipi string
      console.log(this.secilenMusteri); // Müşteri KOD,AD,ODEMEREF
      console.log(this.secilenOdeme); // Ödeme günü KOD,AD,LOGICALREF
      console.log(this.secilenTeslimatSekli); //Teslimat Şekli KOD,AD,LOGICALREF
      console.log(this.secilenSatisElemani); //Satış Elemanı KOD,AD,LOGICALREF
      console.log(this.secilenDepo); // Ambar alanı KOD,AD,LOGICALREF
      console.log(this.secilenTicariGrup); // Ticari iş grubu KOD,AD,LOGICALREF
      console.log(this.secilenDoviz); // işlem Dövizi KOD,KUR,DOVIZTURU,TARIH
      console.log(this.secilenTarih); // Evrak oluşturma Tarihi
      console.log(this.secilenSaat); // Evrak oluşturma Saati
      console.log(this.secilenYuklemeTarihi); // Yükleme tarihi alanı
      console.log(this.secilenBolum); //  NR: "", AD: ""
      console.log(this.secilenFabrika); //  NR: "", AD: ""
      console.log(this.secilenIsyeri); //  NR: "", AD: ""
      console.log(this.secilenBelgeNo); // Bu alana açıklama giriyorlarmış
      console.log(this.secilenEvrakNo); // bu alan sadece evrak güncellemede kullanılacak

      // var sendModel={

      // }
    },
    async vazgec() {
      this.secilenMusteri = {
        AD: "",
        KOD: "",
        ODEMEREF: 0
      };
      this.secilenOdeme = null;
      this.secilenTeslimatSekli = null;
      this.secilenSatisElemani = null;
      this.secilenTicariGrup = null;
      this.secilenDepo = null;
      this.secilenTarih = "";
      this.secilenEvrakNo = "";
      this.secilenSaat = moment(new Date()).format("HH:mm:ss");
      this.secilenBelgeNo = "";
      this.secilenFabrika = null;
      this.secilenIsyeri = null;
      this.secilenBolum = null;
      this.evrakRadio = "A";
      this.satirRadio = "0";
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
        queryKey: "LogoSatinalmaCarikodAdSource"
      };
      this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then(res => {
          this.musteriler = JSON.parse(res.data.data.dataJson);
          loading(false);
        });
    },
    async cariSecim() {
      this.secilenMusteri = {
        AD: "",
        KOD: "",
        ODEMEREF: 0
      };
      this.cariPopup = true;
    },
    async cariSecimCikis() {
      if (this.secilenMusteri != null) {
        if (this.secilenMusteri.ODEMEREF > 0) {
          for (var i = 0; i < this.odemeler.length; i++) {
            if (this.secilenMusteri.ODEMEREF == this.odemeler[i].LOGICALREF) {
              this.secilenOdeme = this.odemeler[i];
            }
          }
        }
      }
      this.cariPopup = false;
    },
    async cariSec() {
      this.cariPopup = false;
    },
    async odemePlanlariGetir() {
      this.kriterler1 = {
        queryKey: "LogoOdemePlanlari"
      };
      await this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then(response => {
          var satirlar = JSON.parse(response.data.data.dataJson);
          this.odemeler = satirlar;
        });
    },
    async masrafMerkezleriGetir() {
      this.kriterler1 = {
        queryKey: "LogoMasrafMerkezleri"
      };
      await this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then(response => {
          var satirlar = JSON.parse(response.data.data.dataJson);
          this.masrafMerkezleri = satirlar;
        });
    },
    async teslimatSekilleriGetir() {
      this.kriterler1 = {
        queryKey: "LogoTeslimatSekilleri"
      };
      await this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then(response => {
          var satirlar = JSON.parse(response.data.data.dataJson);
          this.teslimatSekilleri = satirlar;
        });
    },
    async satisElemanlariGetir() {
      this.kriterler1 = {
        queryKey: "LogoSatisElemaniKodlari"
      };
      await this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then(response => {
          var satirlar = JSON.parse(response.data.data.dataJson);
          this.satisElemanlari = satirlar;
        });
    },
    async depolariGetir() {
      this.kriterler1 = {
        queryKey: "LogoDepolariGetir"
      };
      await this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then(response => {
          var satirlar = JSON.parse(response.data.data.dataJson);
          this.depolar = satirlar;
        });
    },
    async ticariIslemGruplariGetir() {
      this.kriterler1 = {
        queryKey: "LogoTicariIslemGruplari"
      };
      await this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then(response => {
          var satirlar = JSON.parse(response.data.data.dataJson);
          this.ticariGruplar = satirlar;
        });
    },
    async fabrikaBolumIsyeriBilgisiGetir() {
      this.kriterler1 = {
        queryKey: "LogoFabrikaBolumIsyeri"
      };
      await this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then(response => {
          var satirlar = JSON.parse(response.data.data.dataJson);
          this.fabrikaBolumIsyerleri = satirlar;
          this.secilenFabrika = this.fabrikaBolumIsyerleri[0];
          this.secilenIsyeri = this.fabrikaBolumIsyerleri[0];
          this.secilenBolum = this.fabrikaBolumIsyerleri[0];
        });
    },
    async paraBirimleriGetir() {
      this.kriterler1 = {
        queryKey: "LogoParaBirimleriGetir"
      };
      await this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then(response => {
          var satirlar = JSON.parse(response.data.data.dataJson);
          this.paraBirimleri = satirlar;
        });
    },
    async dovizleriGetir() {
      this.kriterler1 = {
        queryKey: "LogoKurBilgileriniGetir"
      };
      await this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then(response => {
          var satirlar = JSON.parse(response.data.data.dataJson);
          satirlar.forEach(x => {
            x.TARIH = moment(x.TARIH).format("DD/MM/YYYY");
          });
          this.islemDovizleri = satirlar;
          this.secilenDoviz = this.islemDovizleri[0];
        });
    }
  }
};
</script>
<style type="text/css">
.ColumnsAutomatic {
  color: #db4747;
  background-color: aliceblue;
}
.ColumnsAutomatic2 {
  color: #303030;
}
</style>
<style>
[dir] .con-select .vs-select--input {
  padding: 6px;
}
</style>