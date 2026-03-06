<template>
  <div>
    <div class="vx-row">
      <!-- 1 -->
      <div class="vx-col w-full lg:w-2/12">
        <div class="vx-row mb-3">
          <div class="vx-col mt-1 w-full lg:w-4/12">
            <span>Evrak No</span>
          </div>
          <vs-input
            class="vx-col w-full lg:w-8/12"
            size="small"
            disabled
            v-model="secilenEvrakNo"
            style="color: red !important"
          />
        </div>

        <div class="vx-row mb-3">
          <div class="vx-col mt-1 w-full lg:w-4/12"><span>Tarih</span></div>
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
          <div class="vx-col mt-1 w-full lg:w-4/12"><span>Zaman</span></div>
          <div class="vx-col w-full lg:w-8/12">
            <vs-input
              class="w-full"
              size="small"
              disabled
              v-model="secilenSaat"
              style="color: red !important"
            />
          </div>
        </div>

        <div class="vx-row mb-3">
          <div class="vx-col mt-1 w-full lg:w-4/12">
            <span>Belge No</span>
          </div>
          <div class="vx-col w-full lg:w-8/12">
            <vs-input class="w-full" size="small" v-model="secilenBelgeNo" />
          </div>
        </div>
      </div>

      <!-- 2 -->
      <div class="vx-col w-full lg:w-2/12">
        <div class="vx-row mb-3">
          <div class="vx-col mt-1 w-full lg:w-4/12">
            <span>Cari Kod</span>
          </div>
          <div class="vx-col w-full lg:w-8/12">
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
                <div class="d-center">
                  {{ option["AD"] }} - {{ option["KOD"] }}
                </div>
              </template>
              <template slot="selected-option" slot-scope="option">
                <div class="selected d-center">{{ option["AD"] }}</div>
              </template>
            </v-select>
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
              disabled
              v-model="secilenMusteri.AD"
              style="color: red !important"
            />
          </div>
        </div>

        <div class="vx-row mb-3">
          <div class="vx-col mt-1 w-full lg:w-4/12">
            <span>Ödemeler</span>
          </div>
          <div class="vx-col w-full lg:w-8/12">
            <vs-select class="w-full" autocomplete v-model="secilenOdeme">
              <vs-select-item
                v-for="(item, index) in odemeler"
                :key="index"
                :value="item"
                :text="item.AD"
              />
            </vs-select>
          </div>
        </div>

        <div class="vx-row mb-3">
          <div class="vx-col mt-1 w-full lg:w-4/12">
            <span>Tic. İş. Gr.</span>
          </div>
          <div class="vx-col w-full lg:w-8/12">
            <vs-select class="w-full" autocomplete v-model="secilenTicariGrup">
              <vs-select-item
                v-for="(item, index) in ticariGruplar"
                :key="index"
                :value="item"
                :text="item.AD"
              />
            </vs-select>
          </div>
        </div>
      </div>

      <!-- 3 -->
      <div class="vx-col w-full lg:w-2/12">
        <div class="vx-row mb-3">
          <div class="vx-col mt-1 w-full lg:w-4/12">
            <span>İşyeri</span>
          </div>
          <div class="vx-col w-full lg:w-8/12">
            <vs-select class="w-full" autocomplete v-model="secilenIsyeri">
              <vs-select-item
                v-for="(item, index) in isyerilist"
                :key="index"
                :value="item"
                :text="item.KOD + ' - ' + item.AD"
              />
            </vs-select>
          </div>
        </div>

        <div class="vx-row mb-3">
          <div class="vx-col mt-1 w-full lg:w-4/12"><span>Bölüm</span></div>
          <div class="vx-col w-full lg:w-8/12">
            <vs-select class="w-full" autocomplete v-model="secilenBolum">
              <vs-select-item
                v-for="(item, index) in bolumlist"
                :key="index"
                :value="item"
                :text="item.KOD + ' - ' + item.AD"
              />
            </vs-select>
          </div>
        </div>

        <div class="vx-row mb-3">
          <div class="vx-col mt-1 w-full lg:w-4/12">
            <span>Fabrika</span>
          </div>
          <div class="vx-col w-full lg:w-8/12">
            <vs-select class="w-full" autocomplete v-model="secilenFabrika">
              <vs-select-item
                v-for="(item, index) in fabrikaList"
                :key="index"
                :value="item"
                :text="item.KOD + ' - ' + item.AD"
              />
            </vs-select>
          </div>
        </div>

        <div class="vx-row mb-3">
          <div class="vx-col mt-1 w-full lg:w-4/12"><span>Ambar</span></div>
          <div class="vx-col w-full lg:w-8/12">
            <vs-select class="w-full" autocomplete v-model="secilenDepo">
              <vs-select-item
                v-for="(item, index) in depolar"
                :key="index"
                :value="item"
                :text="item.KOD + ' - ' + item.AD"
              />
            </vs-select>
          </div>
        </div>
      </div>

      <!-- 4 -->
      <div class="vx-col w-full lg:w-2/12">
        <div class="vx-row mb-3">
          <div class="vx-col mt-1 w-full lg:w-4/12">
            <span>Satış El.</span>
          </div>
          <div class="vx-col w-full lg:w-8/12">
            <vs-select
              class="w-full"
              autocomplete
              v-model="secilenSatisElemani"
            >
              <vs-select-item
                v-for="(item, index) in satisElemanlari"
                :key="index"
                :value="item"
                :text="item.AD"
              />
            </vs-select>
          </div>
        </div>
        <div class="vx-row mb-3">
          <div class="vx-col mt-1 w-full lg:w-4/12">
            <span>Özel Kod</span>
          </div>
          <div class="vx-col w-full lg:w-8/12">
            <vs-select class="w-full" autocomplete v-model="secilenOzelKod">
              <vs-select-item
                v-for="(item, index) in ozelKodlar"
                :key="index"
                :value="item"
                :text="item.AD"
              />
            </vs-select>
          </div>
        </div>
      </div>

      <!-- 5 (Butonlar) -->
      <div
        class="vx-col w-full lg:w-4/12 flex flex-col justify-start mt-4 lg:mt-0"
      >
        <div class="vx-row">
          <div class="vx-col w-6/12 mb-2">
            <vs-button
              color="primary"
              class="w-full flex items-center justify-center"
              @click="siparisSec()"
            >
              <div class="flex items-center justify-center w-full">
                <feather-icon
                  icon="ClipboardIcon"
                  size="12"
                  class="mr-2"
                  svgClasses="w-6 h-6"
                />
                <span>Sipariş Seç</span>
              </div>
            </vs-button>
          </div>

          <div class="vx-col w-6/12 mb-2">
            <vs-button
              color="success"
              class="w-full flex items-center justify-center"
              @click="kaydet()"
            >
              <div class="flex items-center justify-center w-full">
                <feather-icon
                  icon="SaveIcon"
                  size="12"
                  class="mr-2"
                  svgClasses="w-6 h-6"
                />
                <span>Kaydet</span>
              </div>
            </vs-button>
          </div>

          <div class="vx-col w-6/12 mb-2">
            <vs-button
              color="primary"
              class="w-full flex items-center justify-center"
              @click="satirEkle()"
            >
              <div class="flex items-center justify-center w-full">
                <feather-icon
                  icon="PlusIcon"
                  size="12"
                  class="mr-2"
                  svgClasses="w-6 h-6"
                />
                <span>Satır Ekle</span>
              </div>
            </vs-button>
          </div>

          <div class="vx-col w-6/12 mb-2">
            <vs-button
              color="danger"
              class="w-full flex items-center justify-center"
              @click="Sil()"
            >
              <div class="flex items-center justify-center w-full">
                <feather-icon
                  icon="Trash2Icon"
                  size="12"
                  class="mr-2"
                  svgClasses="w-6 h-6"
                />
                <span>Sil</span>
              </div>
            </vs-button>
          </div>
          <div class="vx-col w-6/12 mb-2">
            <vs-button
              color="dark"
              class="w-full flex items-center justify-center"
              @click="temizle()"
            >
              <div class="flex items-center justify-center w-full">
                <feather-icon
                  icon="XCircleIcon"
                  size="12"
                  class="mr-2"
                  svgClasses="w-6 h-6"
                />
                <span>Temizle</span>
              </div>
            </vs-button>
          </div>
        </div>
      </div>
    </div>
    <div class="vx-row">
      <div class="vx-col w-full">
        <DxDataGrid
          :data-source="siparisSatirList"
          :remote-operations="false"
          :allow-column-resizing="true"
          :allow-column-reordering="true"
          :column-min-width="80"
          :row-alternation-enabled="true"
          :show-borders="true"
          :show-row-lines="true"
          :show-column-headers="true"
          :word-wrap-enabled="true"
          height="40vh"
          @row-updated="editRecord"
        >
          <DxEditing
            :allow-updating="true"
            :allow-adding="false"
            :allow-deleting="false"
            :allow-editing="true"
            mode="cell"
          >
          </DxEditing>
          <DxFilterRow :visible="false" />
          <DxFilterPanel :visible="false" />
          <DxFilterBuilderPopup :position="filterBuilderPopupPosition" />
          <DxHeaderFilter :visible="false" />

          <DxColumnFixing :enabled="true" />

          <DxColumn
            data-field="TUR"
            caption="Türü"
            :width="100"
            cssClass="ColumnsAutomatic"
          >
            <DxLookup
              :data-source="satirTurler"
              value-expr="KOD"
              display-expr="AD"
            />
          </DxColumn>

          <DxColumn
            caption="Masraf Merkezi"
            :width="200"
            cssClass="ColumnsAutomatic"
            cell-template="masraf"
          >
          </DxColumn>
          <template #masraf="{ data }">
            <div class="vx-row">
              <div class="vx-col w-full">
                <vs-select
                  class="w-full"
                  autocomplete
                  v-model="data.data.MASRAFMERKEZI"
                >
                  <vs-select-item
                    :key="index"
                    :value="item"
                    :text="item.MASRAF_AD"
                    v-for="(item, index) in masrafMerkezleri"
                  />
                </vs-select>
              </div>
            </div>
          </template>
          <DxColumn
            caption="Kodu"
            :allow-editing="false"
            cell-template="kodgirX"
          />

          <template #kodgirX="{ data }">
            <div class="vx-row">
              <div class="vx-col w-full">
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
            data-field="ACIKLAMA"
            caption="Açıklama"
            :allow-editing="true"
            cssClass="ColumnsAutomatic"
          />

          <DxColumn
            data-field="MIKTAR"
            caption="Miktar"
            :width="100"
            format="#,##0.###"
            data-type="number"
            :allow-editing="true"
            cssClass="ColumnsAutomatic"
          />
          <DxColumn
            data-field="PRODUCT.BIRIM"
            caption="Birim"
            :width="100"
            cssClass="ColumnsAutomatic"
          >
            <DxLookup
              :data-source="birimList"
              value-expr="KOD"
              display-expr="AD"
            />
          </DxColumn>

          <DxColumn
            data-field="BIRIMFIYAT"
            caption="Birim Fiyat"
            :width="120"
            format="#,##0.###"
            data-type="number"
            :allow-editing="true"
            cssClass="ColumnsAutomatic"
          />

          <DxColumn
            data-field="TOPLAMTUTAR"
            caption="KDV Hariç Tutar"
            :width="120"
            format="#,##0.###"
            data-type="number"
            :allow-editing="false"
          />

          <DxColumn
            caption="Para Birimi"
            :width="120"
            cssClass="ColumnsAutomatic"
            cell-template="parabirimiX"
          >
          </DxColumn>

          <template #parabirimiX="{ data }">
            <div class="vx-row">
              <div class="vx-col w-full">
                <vs-select
                  class="w-full"
                  autocomplete
                  v-model="data.data.PARABIRIMI"
                >
                  <vs-select-item
                    :key="index"
                    :value="item"
                    :text="item.AD"
                    v-for="(item, index) in paraBirimleri"
                  />
                </vs-select>
              </div>
            </div>
          </template>

          <DxColumn
            data-field="KDV"
            caption="KDV"
            :width="120"
            cssClass="ColumnsAutomatic"
          >
            <DxLookup
              :data-source="satirKDV"
              value-expr="KOD"
              display-expr="AD"
            />
          </DxColumn>
          <DxColumn
            caption="İşlemler"
            :width="60"
            cell-template="activity"
            fixedPosition="right"
            :fixed="true"
          >
          </DxColumn>

          <template #activity="{ data }">
            <div class="flex items-center justify-center w-full h-full">
              <vx-tooltip text="Satırı Sil">
                <vs-button
                  radius
                  size="small"
                  color="danger"
                  @click="satirSil(data.data)"
                  type="filled"
                  icon-pack="feather"
                  icon="icon-trash"
                />
              </vx-tooltip>
            </div>
          </template>
          <DxColumnFixing :enabled="true" />

          <DxGroupPanel :visible="false" />
          <DxSearchPanel :visible="false" :highlight-case-sensitive="true" />
          <DxGrouping :auto-expand-all="false" />
          <DxPager
            :allowed-page-sizes="pageSizes"
            :show-page-size-selector="true"
          />
          <DxPaging :page-size="100" />
        </DxDataGrid>
      </div>
    </div>
    <div class="vx-row mt-3">
      <div class="vx-col w-full lg:w-2/12"></div>
      <div class="vx-col w-full lg:w-2/12">
        <div class="vx-row">
          <div class="vx-col w-full">
            <h4>Kullanılacak Para Birimi</h4>
          </div>
        </div>
        <div class="vx-row mt-2">
          <div class="vx-col w-full">
            <vs-radio color="danger" v-model="satirRadio" vs-value="1"
              >Yerel Para Birimi</vs-radio
            >
          </div>
        </div>
        <div class="vx-row mt-2">
          <div class="vx-col w-full">
            <vs-radio color="danger" v-model="satirRadio" vs-value="2"
              >İşlem Dövizi</vs-radio
            >
          </div>
        </div>
      </div>
      <div class="vx-col w-full lg:w-3/12 d-flex flex-column gap-3">
        <div class="vx-row mb-3">
          <div class="vx-col mt-1 w-full lg:w-4/12">
            <span>İşlem Dövizi</span>
          </div>
          <div class="vx-col w-full lg:w-8/12">
            <vs-select
              class="w-full"
              autocomplete
              @input="hesapla"
              v-model="secilenDoviz"
              style="max-height: 12px !important; padding: 0px !important"
            >
              <vs-select-item
                :key="index"
                :value="item"
                :text="item.TARIH + ' - ' + item.DOVIZTURU"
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
              style="color: red !important"
              type="number"
              :value="
                secilenDoviz && secilenDoviz.KUR != null ? secilenDoviz.KUR : 1
              "
              disabled
            />
          </div>
        </div>
      </div>
      <div class="vx-col w-full lg:w-2/12">
        <div class="vx-row mb-3">
          <div class="vx-col mt-1 w-full lg:w-6/12"></div>
          <div class="vx-col mt-1 w-full lg:w-6/12">
            <span>Yerel Para Birimi</span>
          </div>
        </div>
        <div class="vx-row mb-3">
          <div class="vx-col mt-1 w-full lg:w-6/12">
            <span>Net</span>
          </div>
          <div class="vx-col w-full lg:w-6/12">
            <vs-input
              class="w-full"
              style="color: red !important"
              type="number"
              v-model="secilenToplamNet"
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
              style="color: red !important"
              type="number"
              v-model="secilenToplamKdv"
              disabled
            />
          </div>
        </div>

        <div class="vx-row mb-3">
          <div class="vx-col mt-1 w-full lg:w-6/12">
            <span>Toplam</span>
          </div>
          <div class="vx-col w-full lg:w-6/12">
            <vs-input
              class="w-full"
              style="color: red !important"
              type="number"
              v-model="secilenToplamTutar"
              disabled
            />
          </div>
        </div>
      </div>
      <div class="vx-col w-full lg:w-1/12">
        <div class="vx-row mb-3">
          <div class="vx-col mt-1 w-full">
            <span>İşlem Dövizi</span>
          </div>
        </div>
        <div class="vx-row mb-3">
          <div class="vx-col w-full">
            <vs-input
              class="w-full"
              style="color: red !important"
              type="number"
              v-model="secilenToplamNetdoviz"
              disabled
            />
          </div>
        </div>
        <div class="vx-row mb-3">
          <div class="vx-col w-full">
            <vs-input
              class="w-full"
              style="color: red !important"
              type="number"
              v-model="secilenToplamKdvdoviz"
              disabled
            />
          </div>
        </div>

        <div class="vx-row mb-3">
          <div class="vx-col w-full">
            <vs-input
              class="w-full"
              style="color: red !important"
              type="number"
              v-model="secilenToplamTutardoviz"
              disabled
            />
          </div>
        </div>
      </div>
      <div class="vx-col w-full lg:w-1/12"></div>
    </div>
    <vs-popup
      class="holamundo"
      title="Siparisler Görüntüle"
      :active.sync="siparisPopupVisible"
    >
      <div class="vx-row" style="height: 450px; margin-top: 15px">
        <div class="vx-col w-full">
          <DxDataGrid
            :data-source="siparisList"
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
            height="420px"
          >
            <DxEditing
              :allow-updating="false"
              :allow-adding="false"
              :allow-deleting="false"
              :allow-editing="false"
              mode="cell"
            ></DxEditing>
            <DxFilterRow :visible="true" />
            <DxFilterPanel :visible="true" />
            <DxFilterBuilderPopup :position="filterBuilderPopupPosition" />
            <DxHeaderFilter :visible="true" />

            <DxColumnFixing :enabled="true" />

            <DxColumn
              :width="80"
              data-field="TARIH"
              format="dd/MM/yyyy"
              alignment="right"
              data-type="date"
              caption="Tarih"
              :visible="true"
            />
            <DxColumn
              :width="160"
              data-field="CARIKOD"
              caption="Cari Kod"
              :allow-editing="false"
            />
            <DxColumn
              data-field="CARIAD"
              caption="Cari Ad"
              :allow-editing="false"
            />
            <DxColumn
              data-field="DEPO_AD"
              caption="Depo"
              :allow-editing="false"
            />

            <DxColumn
              :width="160"
              data-field="TLTUTAR"
              caption="Tutar"
              format="#,##0.00"
              :allow-editing="false"
            />
            <DxColumn
              :width="80"
              data-field="PARABIRIMI"
              caption="Para Birimi"
              :allow-editing="false"
            />
            <DxColumn
              caption="İşlemler"
              :width="60"
              cell-template="activity"
              fixedPosition="right"
              :fixed="true"
            >
            </DxColumn>

            <template #activity="{ data }">
              <div class="flex items-center justify-center w-full h-full">
                <vx-tooltip text="Detay Görüntüle">
                  <vs-button
                    radius
                    size="small"
                    color="warning"
                    @click="siparisDetayGoruntule(data.data)"
                    type="filled"
                    icon-pack="feather"
                    icon="icon-edit"
                  />
                </vx-tooltip>
              </div>
            </template>

            <DxColumnFixing :enabled="true" />

            <DxGroupPanel :visible="false" />
            <DxSearchPanel :visible="false" :highlight-case-sensitive="true" />
            <DxGrouping :auto-expand-all="false" />
            <DxPager
              :allowed-page-sizes="pageSizes"
              :show-page-size-selector="true"
            />
            <DxPaging :page-size="20" />
          </DxDataGrid>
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
  DxKeyboardNavigation,
} from "devextreme-vue/data-grid";
import DataSource from "devextreme/data/data_source";
import ArrayStore from "devextreme/data/array_store";
import * as lang from "vuejs-datepicker/src/locale";
import moment from "moment";
import vSelect from "vue-select";
import DxSelectBox from "devextreme-vue/select-box";
import notify from "devextreme/ui/notify";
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
    DxKeyboardNavigation,
  },
  data() {
    return {
      pageSizes: [20, 50, 100, "all"],
      languages: lang,
      format: "dd/MM/yyyy",
      filterBuilderPopupPosition: {
        of: window,
        at: "top",
        my: "top",
        offset: { y: 10 },
      },

      siparisSatirList: new DataSource({
        store: new ArrayStore({
          data: [],
          key: "ID",
        }),
      }),
      siparisList: new DataSource({
        store: new ArrayStore({
          data: [],
          key: "ID",
        }),
      }),

      //Select Modeller
      secilenMusteri: {
        KOD: "",
        AD: "",
        ODEMEREF: 0,
      },
      secilenOdeme: {
        KOD: "",
        AD: "",
        LOGICALREF: 0,
      },

      secilenTarih: "",
      secilenYuklemeTarihi: "",
      secilenSatisElemani: {
        KOD: "",
        AD: "",
        LOGICALREF: 0,
      },
      secilenDepo: { KOD: "", AD: "", LOGICALREF: 0 },
      secilenTicariGrup: { KOD: "", AD: "", LOGICALREF: 0 },
      secilenEvrakNo: "",
      secilenSaat: "",
      secilenBelgeNo: "",
      secilenFabrika: { KOD: "", AD: "" },
      secilenIsyeri: { KOD: "", AD: "" },
      secilenBolum: { KOD: "", AD: "" },
      secilenOzelKod: { KOD: "", AD: "" },
      secilenDoviz: "",
      secilenToplamTutar: 0,
      secilenToplamNet: 0,
      secilenToplamKdv: 0,
      secilenToplamTutardoviz: 0,
      secilenToplamNetdoviz: 0,
      secilenToplamKdvdoviz: 0,
      //Select Modeller bitti
      //

      //Array Modelleri
      selectedRowsData: [],
      musteriler: [],
      odemeler: [],
      masrafMerkezleri: [],
      satisElemanlari: [],
      depolar: [],
      ticariGruplar: [],
      fabrikaList: [],
      bolumlist: [],
      isyerilist: [],
      paraBirimleri: [],
      islemDovizleri: [],
      ozelKodlar: [],
      birimList: [],
      satirTurler: [
        { KOD: 0, AD: "Malzeme" },
        { KOD: 4, AD: "Hizmet" },
      ],
      satirKDV: [
        { KOD: 1, AD: "Dahil" },
        { KOD: 0, AD: "Hariç" },
      ],
      ortakSearch: [], // Kod Ve Hizmet Aramalrını satır türüne göre veriyorum
      //Array Modelleribitti

      // Popup Aralıgı
      siparisPopupVisible: false,
      satirRadio: "1", // 4 Fiyatlandırma dövizi - 3 Euro - 2 İşlem Dövizi - 1 Raporlama Dövizi - 0 Yerel Para Birimi
      secilisatirTuru: 0, // satır türü seçime göre değişecek
    };
  },
  computed: {},

  created() {
    this.odemePlanlariGetir();
    this.masrafMerkezleriGetir();
    this.satisElemanlariGetir();
    this.depolariGetir();
    this.ticariIslemGruplariGetir();
    this.bolumleriGetir();
    this.isyerleriGetir();
    this.fabrikalarGetir();
    this.paraBirimleriGetir();
    this.birimleriGetir();
    this.ozelKodlarGetir();
    this.dovizleriGetir();
    this.secilenSaat = moment(new Date()).format("HH:mm:ss");
  },
  methods: {
    async siparisSec() {
      this.siparisPopupVisible = true;
      this.siparisList = new DataSource({
        store: new ArrayStore({
          data: null,
          key: "ID",
        }),
      });
      this.kriterler1 = {
        queryKey: "SatisSiparisleriEvraklarGetir",
      };
      await this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then((response) => {
          var satirlar = JSON.parse(response.data.data.dataJson);

          satirlar.forEach((or) => {
            this.siparisList
              .store()
              .insert(or)
              .then(() => this.siparisList.reload());
          });
        });
    },
    async siparisDetayGoruntule(data) {
      console.log(data);
      this.secilenMusteri.KOD = data.CARIKOD;
      this.secilenMusteri.AD = data.CARIAD;

      this.secilenOdeme == null;
      for (var i = 0; i < this.odemeler.length; i++) {
        if (data.ODEMEKOD == this.odemeler[i].LOGICALREF) {
          this.secilenOdeme = this.odemeler[i];
        }
      }

      this.secilenSatisElemani == null;
      for (var a = 0; a < this.satisElemanlari.length; a++) {
        if (data.SATISELEMANKOD == this.satisElemanlari[a].LOGICALREF) {
          this.secilenSatisElemani = this.satisElemanlari[a];
        }
      }
      this.secilenTicariGrup = { KOD: "", AD: "", LOGICALREF: 0 };
      for (var a = 0; a < this.ticariGruplar.length; a++) {
        if (data.TICARIISLEMGRUPKOD == this.ticariGruplar[a].KOD) {
          this.secilenTicariGrup = this.ticariGruplar[a];
        }
      }

      this.secilenDepo = null;
      for (var a = 0; a < this.depolar.length; a++) {
        if (data.DEPO_KOD == this.depolar[a].KOD) {
          this.secilenDepo = this.depolar[a];
        }
      }
      this.secilenDoviz = null;
      for (var a = 0; a < this.islemDovizleri.length; a++) {
        if (data.DOVIZKOD == this.islemDovizleri[a].KOD) {
          this.secilenDoviz = this.islemDovizleri[a];
        }
      }

      this.secilenTarih = moment(data.TARIH).format("YYYY-MM-DD");
      this.secilenSaat = data.SAAT;
      this.secilenYuklemeTarihi = moment(data.YUKLEMETARIHI).format(
        "YYYY-MM-DD"
      );

      this.secilenBolum.AD = data.BOLUM_AD;
      this.secilenBolum.NR = data.BOLUM_KOD;

      this.secilenFabrika.AD = data.FABRIKA_AD;
      this.secilenFabrika.NR = data.FABRIKA_KOD;

      this.secilenIsyeri.AD = data.ISYERI_AD;
      this.secilenIsyeri.NR = data.ISYERI_KOD;

      this.secilenBelgeNo = data.ACIKLAMA;
      this.secilenEvrakNo = data.EVRAKNO;

      this.siparisSatirList = new DataSource({
        store: new ArrayStore({
          data: null,
          key: "ID",
        }),
      });
      this.kriterler1 = {
        metin1: data.LOGICALREF.toString(),
        queryKey: "SatisSiparisleriSatirlarGetir",
      };
      await this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then(async (response) => {
          var satirlar = JSON.parse(response.data.data.dataJson);
          for (var i = 0; i < satirlar.length; i++) {
            var masrafMerkez = null;
            if (satirlar[i].MASRAF_KOD > 0) {
              masrafMerkez = this.masrafMerkezleri.filter(
                (item) => item.MASRAF_REF === satirlar[i].MASRAF_KOD
              )[0];
            }

            var newProduct = {
              KOD: satirlar[i].STOKKOD,
              AD: satirlar[i].STOKAD,
              BIRIM: satirlar[i].BIRIMKOD,
            };
            console.log(newProduct);
            this.ortakSearch.push(newProduct);

            var newRow = {
              MASRAFMERKEZI: masrafMerkez,
              TUR: satirlar[i].TUR,
              ACIKLAMA: satirlar[i].ACIKLAMA,
              MIKTAR: satirlar[i].MIKTAR,
              BIRIMFIYAT: satirlar[i].BIRIMFIYAT,
              TOPLAMTUTAR: satirlar[i].MIKTAR * satirlar[i].BIRIMFIYAT,
              PARABIRIMI: this.paraBirimleri.filter(
                (item) => item.KOD === parseInt(satirlar[i].PARABIRIMKOD)
              )[0],
              PRODUCT: newProduct,
              KDV: satirlar[i].KDV_DURUM,
              KDVTUTAR: satirlar[i].KDVTUTAR,
              KDVORANI: satirlar[i].KDV,
              LOGICALREF: satirlar[i].LOGICALREF,
            };
            this.siparisSatirList
              .store()
              .insert(newRow)
              .then(() => this.siparisSatirList.reload());
          }

          await this.hesapla();
        });
      this.siparisPopupVisible = false;

      // Satırları getircem
    },
    async satirSil(satir) {
      this.$vs.dialog({
        type: "confirm",
        color: "danger",
        title: `Satır Sil`,
        text: "Seçili satırı silmek istediğinizden eminmisiniz.?",
        acceptText: "Evet",
        cancelText: "Vazgeç",
        accept: async () => {
          //this.$vs.loading();
          this.siparisSatirList.store().remove(satir.ID);
          this.siparisSatirList.reload();
          // this.$vs.loading.close();
        },
      });
    },
    async editRecord(e) {
      var satir = e.data;
      if (this.secilisatirTuru != satir.TUR) {
        this.secilisatirTuru = satir.TUR;
        satir.PRODUCT = "";
      }
      if (satir.BIRIMFIYAT > 0 && satir.MIKTAR > 0) {
        satir.TOPLAMTUTAR = Number(satir.BIRIMFIYAT) * Number(satir.MIKTAR);
        await this.hesapla();
      } else {
        return;
      }
    },
    async hesapla() {
      var satirlar = this.siparisSatirList.store()._array;
      var toplamKDV = 0;
      var toplamTutar = 0;
      var toplamNet = 0;
      for (var i = 0; i < satirlar.length; i++) {
        toplamNet =
          Number(satirlar[i].MIKTAR) * Number(satirlar[i].BIRIMFIYAT) +
          Number(toplamNet);

        if (satirlar[i].KDV == 1) {
          satirlar[i].KDVTUTAR =
            (Number(satirlar[i].MIKTAR) *
              Number(satirlar[i].BIRIMFIYAT) *
              Number(satirlar[i].KDVORANI)) /
            100;
          toplamKDV = Number(satirlar[i].KDVTUTAR) + Number(toplamKDV);
        }

        toplamTutar = Number(toplamNet) + Number(toplamKDV);
      }
      var kur = 1;
      if (this.secilenDoviz && this.secilenDoviz.KUR != null) {
        kur = Number(this.secilenDoviz.KUR);
      }
      if (!kur || isNaN(kur)) kur = 1;

      this.secilenToplamTutar = toplamTutar;
      this.secilenToplamNet = toplamNet;
      this.secilenToplamKdv = toplamKDV;

      this.secilenToplamTutardoviz = (Number(toplamTutar) / kur).toFixed(3);

      this.secilenToplamNetdoviz = (Number(toplamNet) / kur).toFixed(3);

      this.secilenToplamKdvdoviz = (Number(toplamKDV) / kur).toFixed(3);
    },
    async aramaYap(e) {
      var satirlar = this.siparisSatirList.store()._array;
      this.ortakSearch = [];
      for (var a = 0; a < satirlar.length; a++) {
        if (satirlar[a].PRODUCT != null && satirlar[a].PRODUCT != undefined) {
          if (satirlar[a].PRODUCT.KOD != "" && satirlar[a].PRODUCT.AD != "") {
            this.ortakSearch.push(satirlar[a].PRODUCT);
          }
        }
      }

      if (this.secilisatirTuru == 4) {
        if (e.srcElement.value.length > 3) {
          this.kriterler1 = {
            metin1: e.srcElement.value,
            queryKey: "LogoHizmetleriGetir",
          };
          this.$http
            .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
            .then((res) => {
              var tumSatirlar = JSON.parse(res.data.data.dataJson);

              if (tumSatirlar != null) {
                for (var i = 0; i < tumSatirlar.length; i++) {
                  this.ortakSearch.push(tumSatirlar[i]);
                }
              }
            });
        }
      } else {
        if (e.srcElement.value.length > 3) {
          this.kriterler1 = {
            metin1: e.srcElement.value,
            queryKey: "LogoSatinAlmaUrunkodAdSource",
          };
          this.$http
            .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
            .then((res) => {
              var tumSatirlar = JSON.parse(res.data.data.dataJson);

              if (tumSatirlar != null) {
                for (var i = 0; i < tumSatirlar.length; i++) {
                  this.ortakSearch.push(tumSatirlar[i]);
                }
              }
            });
        }
      }
    },
    async satirEkle() {
      var newRow = {
        MASRAFMERKEZI: { MASRAF_AD: "", MASRAF_KOD: "", MASRAF_REF: "" },
        TUR: 0, // Malzeme Standart
        ACIKLAMA: "",
        MIKTAR: 0,
        BIRIMFIYAT: 0,
        TOPLAMTUTAR: 0,
        PARABIRIMI: null, //TL Standart
        PRODUCT: { KOD: "", AD: "", BIRIM: "" },
        KDV: 1, // Dahil,
        KDVTUTAR: 0,
        KDVORANI: 20,
      };
      for (var i = 0; i < this.paraBirimleri.length; i++) {
        if (this.paraBirimleri[i].KOD == 160) {
          newRow.PARABIRIMI = this.paraBirimleri[i];
        }
      }
      this.secilisatirTuru = 0; // ilk satır tip malzeme olarak eklendi
      this.siparisSatirList
        .store()
        .insert(newRow)
        .then(() => this.siparisSatirList.reload());
    },
    async kaydet() {
      if (this.secilenTarih == null || this.secilenTarih == "") {
        this.$vs.notify({
          color: "danger",
          title: "Hata",
          text: "Tarih Seçimi Boş Olamaz!",
        });
        return;
      }
      if (this.secilenMusteri == null) {
        this.$vs.notify({
          color: "danger",
          title: "Hata",
          text: "Tedarikçi Seçimi Boş Olamaz!",
        });
        return;
      } else {
        if (this.secilenMusteri.KOD == "" || this.secilenMusteri.AD == "") {
          this.$vs.notify({
            color: "danger",
            title: "Hata",
            text: "Tedarikçi Seçimi Boş Olamaz!",
          });
          return;
        }
      }
      if (this.secilenTicariGrup == null) {
        this.$vs.notify({
          color: "danger",
          title: "Hata",
          text: "Ticari İşlem Grubu Seçimi Boş Olamaz!",
        });
        return;
      } else {
        if (
          this.secilenTicariGrup.KOD == "" ||
          this.secilenTicariGrup.AD == ""
        ) {
          this.$vs.notify({
            color: "danger",
            title: "Hata",
            text: "Ticari İşlem Grubu Seçimi Boş Olamaz!",
          });
          return;
        }
      }
      if (this.secilenTicariGrup == null) {
        this.$vs.notify({
          color: "danger",
          title: "Hata",
          text: "Ticari İşlem Grubu Seçimi Boş Olamaz!",
        });
        return;
      } else {
        if (
          this.secilenTicariGrup.KOD == "" ||
          this.secilenTicariGrup.AD == ""
        ) {
          this.$vs.notify({
            color: "danger",
            title: "Hata",
            text: "Ticari İşlem Grubu Seçimi Boş Olamaz!",
          });
          return;
        }
      }
      if (this.secilenOdeme == null) {
        this.$vs.notify({
          color: "danger",
          title: "Hata",
          text: "Ödeme Şekli Seçimi Boş Olamaz!",
        });
        return;
      } else {
        if (this.secilenOdeme.KOD == "" || this.secilenOdeme.AD == "") {
          this.$vs.notify({
            color: "danger",
            title: "Hata",
            text: "Ödeme Şekli Seçimi Boş Olamaz!",
          });
          return;
        }
      }
      if (
        this.secilenYuklemeTarihi == null ||
        this.secilenYuklemeTarihi == ""
      ) {
        this.$vs.notify({
          color: "danger",
          title: "Hata",
          text: "Yükleme Tarih Seçimi Boş Olamaz!",
        });
        return;
      }
      if (this.secilenSatisElemani == null) {
        this.$vs.notify({
          color: "danger",
          title: "Hata",
          text: "Satış Elemanı Seçimi Boş Olamaz!",
        });
        return;
      } else {
        if (
          this.secilenSatisElemani.KOD == "" ||
          this.secilenSatisElemani.AD == ""
        ) {
          this.$vs.notify({
            color: "danger",
            title: "Hata",
            text: "Satış Elemanı Seçimi Boş Olamaz!",
          });
          return;
        }
      }
      if (this.secilenDepo == null) {
        this.$vs.notify({
          color: "danger",
          title: "Hata",
          text: "Depo Seçimi Boş Olamaz!",
        });
        return;
      } else {
        if (this.secilenDepo.KOD == "" || this.secilenDepo.AD == "") {
          this.$vs.notify({
            color: "danger",
            title: "Hata",
            text: "Depo Seçimi Boş Olamaz!",
          });
          return;
        }
      }

      var sendModel = {
        ROWS: this.siparisSatirList.store()._array, // Satın alma satırları

        EVR_DURUM: "ONAYBEKLIYOR",

        ACIKLAMA: this.secilenBelgeNo, // Bu alana açıklama giriliyormuş
        EVRAKNO: this.secilenEvrakNo,
        EVR_RADIO: this.evrakRadio,
        STR_RADIO: this.satirRadio,

        MUS_KOD: this.secilenMusteri.KOD,
        MUS_AD: this.secilenMusteri.AD,

        ODE_KOD: this.secilenOdeme.KOD,
        ODE_AD: this.secilenOdeme.AD,
        ODE_LOGICALREF: this.secilenOdeme.LOGICALREF,

        SAT_KOD: this.secilenSatisElemani.KOD,
        SAT_AD: this.secilenSatisElemani.AD,
        SAT_LOGICALREF: this.secilenSatisElemani.LOGICALREF,

        DEP_KOD: this.secilenDepo.KOD,
        DEP_AD: this.secilenDepo.AD,
        DEP_LOGICALREF: this.secilenDepo.LOGICALREF,

        TIC_KOD: this.secilenTicariGrup.KOD,
        TIC_AD: this.secilenTicariGrup.AD,
        TIC_LOGICALREF: this.secilenTicariGrup.LOGICALREF,

        DOV_KOD: this.secilenDoviz.KOD,
        DOV_TURU: this.secilenDoviz.DOVIZTURU,
        DOV_KUR: this.secilenDoviz.KUR,
        DOV_TARIH: this.secilenDoviz.TARIH,

        EVR_TARIH: moment(this.secilenTarih).format("YYYY/MM/DD"),
        EVR_SAAT: this.secilenSaat,
        YUK_TARIH: moment(this.secilenYuklemeTarihi).format("YYYY/MM/DD"),

        BOL_KOD: this.secilenBolum.KOD,
        BOL_AD: this.secilenBolum.AD,

        FAB_KOD: this.secilenFabrika.KOD,
        FAB_AD: this.secilenFabrika.AD,

        ISY_KOD: this.secilenIsyeri.KOD,
        ISY_AD: this.secilenIsyeri.AD,

        TOPLAM_TUTAR: this.secilenToplamTutar,
        TOPLAM_KDV: this.secilenToplamKdv,
        NET_TUTAR: this.secilenToplamNet,

        PARABIRIMI: this.secilenDoviz.DOVIZTURU,

        DOV_TOP_TUTAR: this.secilenToplamTutardoviz,
        DOV_TOP_KDV: this.secilenToplamKdvdoviz,
        DOV_NET_TUTAR: this.secilenToplamNetdoviz,
        DOVIZ_BIRIMI: this.secilenDoviz.DOVIZTURU,
      };

      this.$vs.loading();

      var jsonconvert = JSON.stringify(sendModel);
      var request = {
        FunctionName: "d7kRun",
        MacroName: "D7KSUP007",
        JsonParams: jsonconvert,
        MacroKey: "LogoSatisSiparisOlustur",
      };
      await this.$http
        .post("Com/RunMacroWithAuth", request)
        .then((response0) => {
          var response = JSON.parse(response0.data.data);
          if (response.result == true) {
            this.$vs.notify({
              title: "Başarılı",
              text: "İşlem Başarılı.",
              color: "success",
              position: "top-center",
            });
            this.temizle();
            this.$vs.loading.close();
          } else {
            this.$vs.loading.close();
            this.$vs.notify({
              title: "Hata",
              text:
                "İşlem Hatalı Lütfen Tekrar Deneyiniz !!" + response.message,
              color: "danger",
              position: "top-center",
            });

            return;
          }
        })
        .catch((response) => {
          this.$vs.loading.close();
          this.$vs.notify({
            title: "Hata",
            text: "İşlem Hatalı Lütfen Tekrar Deneyiniz !" + response.message,
            color: "danger",
            position: "top-center",
          });
        });
    },
    async Sil() {
      this.$vs.dialog({
        type: "confirm",
        color: "danger",
        title: `Evrak Sil`,
        text: "Seçili Evrak silmek istediğinizden emin misiniz.?",
        acceptText: "Evet",
        cancelText: "Vazgeç",
        accept: async () => {},
      });
    },
    async temizle() {
      this.siparisSatirList = new DataSource({
        store: new ArrayStore({
          data: null,
          key: "ID",
        }),
      });
      this.secilenMusteri = {
        AD: "",
        KOD: "",
        ODEMEREF: 0,
      };

      this.secilenOdeme = null;
      this.secilenSatisElemani = null;
      this.secilenTicariGrup = null;
      this.secilenDepo = null;
      this.secilenTarih = "";
      this.secilenYuklemeTarihi = "";
      this.secilenEvrakNo = "";
      this.secilenSaat = moment(new Date()).format("HH:mm:ss");
      this.secilenBelgeNo = "";

      this.secilenToplamTutar = 0;
      this.secilenToplamNet = 0;
      this.secilenToplamKdv = 0;
      this.secilenToplamTutardoviz = 0;
      this.secilenToplamNetdoviz = 0;
      this.secilenToplamKdvdoviz = 0;
    },
    async musterionSearch(search, loading) {
      if (search.length >= 4) {
        loading(true);
        search = search.toUpperCase();
        this.kriterler1 = {
          metin1: search,
          queryKey: "LogoSatinalmaCarikodAdSource",
        };
        this.$http
          .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
          .then((res) => {
            this.musteriler = JSON.parse(res.data.data.dataJson);

            loading(false);
          });
      }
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
    },
    async odemePlanlariGetir() {
      this.kriterler1 = {
        queryKey: "LogoOdemePlanlari",
      };
      await this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then((response) => {
          var satirlar = JSON.parse(response.data.data.dataJson);
          this.odemeler = satirlar;
          console.log(this.odemeler);
        });
    },
    async masrafMerkezleriGetir() {
      this.kriterler1 = {
        queryKey: "LogoMasrafMerkezleri",
      };
      await this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then((response) => {
          var satirlar = JSON.parse(response.data.data.dataJson);
          this.masrafMerkezleri = satirlar;
        });
    },
    async satisElemanlariGetir() {
      this.kriterler1 = {
        queryKey: "LogoSatisElemaniKodlari",
      };
      await this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then((response) => {
          var satirlar = JSON.parse(response.data.data.dataJson);
          this.satisElemanlari = satirlar;
        });
    },
    async depolariGetir() {
      this.kriterler1 = {
        queryKey: "LogoAmbarGetir",
      };
      await this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then((response) => {
          var satirlar = JSON.parse(response.data.data.dataJson);
          this.depolar = satirlar;
        });
    },
    async ticariIslemGruplariGetir() {
      this.kriterler1 = {
        queryKey: "LogoTicariIslemGruplari",
      };
      await this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then((response) => {
          var satirlar = JSON.parse(response.data.data.dataJson);
          this.ticariGruplar = satirlar;
        });
    },
    async fabrikalarGetir() {
      this.kriterler1 = {
        queryKey: "LogoFabrikaGetir",
      };
      await this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then((response) => {
          var satirlar = JSON.parse(response.data.data.dataJson);
          this.fabrikaList = satirlar;
          this.secilenFabrika = this.fabrikaList[0];
        });
    },
    async isyerleriGetir() {
      this.kriterler1 = {
        queryKey: "LogoIsyeriGetir",
      };
      await this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then((response) => {
          var satirlar = JSON.parse(response.data.data.dataJson);
          this.isyerilist = satirlar;
          this.secilenIsyeri = this.isyerilist[0];
        });
    },
    async bolumleriGetir() {
      this.kriterler1 = {
        queryKey: "LogoBolumGetir",
      };
      await this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then((response) => {
          var satirlar = JSON.parse(response.data.data.dataJson);
          this.bolumlist = satirlar;
          this.secilenBolum = this.bolumlist[0];
        });
    },
    async paraBirimleriGetir() {
      this.kriterler1 = {
        queryKey: "LogoParaBirimleriGetir",
      };
      await this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then((response) => {
          var satirlar = JSON.parse(response.data.data.dataJson);
          this.paraBirimleri = satirlar;
        });
    },
    async birimleriGetir() {
      this.kriterler1 = {
        queryKey: "LogoBirimlerGetir",
      };
      await this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then((response) => {
          var satirlar = JSON.parse(response.data.data.dataJson);
          this.birimList = satirlar;
          console.log(this.birimList);
        });
    },
    async dovizleriGetir() {
      this.kriterler1 = {
        queryKey: "LogoKurBilgileriniGetir",
      };
      await this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then((response) => {
          var satirlar = JSON.parse(response.data.data.dataJson);
          satirlar.forEach((x) => {
            x.TARIH = moment(x.TARIH).format("DD/MM/YYYY");
          });
          this.islemDovizleri = satirlar;
          this.secilenDoviz = this.islemDovizleri[0];
        });
    },
    async ozelKodlarGetir() {
      this.kriterler1 = {
        queryKey: "LogoOzelKodGetir",
      };
      await this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then((response) => {
          var satirlar = JSON.parse(response.data.data.dataJson);
          this.ozelKodlar = satirlar;
        });
    },
    statusDisplay(rowData) {
      switch (rowData.STATUS) {
        case 0:
          return "Öneri";
        case 1:
        case 2:
          return "Karşılanıyor";
        case 3:
          return "Karşılandı";
        default:
          return "";
      }
    },
  },
};
</script>
<style type="text/css">
.ColumnsAutomatic {
  color: #db4747;
  background-color: aliceblue;
}
</style>
<style>
[dir] .vs-input input,
[dir] .vs-input__input,
[dir] .vs-input--input {
  font-size: 14px !important;
  padding: 9px !important  ;
}
</style>
