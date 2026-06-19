<template>
  <div id="ongoru-listele-olustur-page">
    <div class="vx-row" style="margin: 0">
      <div class="vx-col w-full sm:w-1/12">
        <div class="vx-row">
          <div class="vx-col w-full sm:w-6/12">
            <div class="vx-row">
              <div
                class="vx-col w-full sm:w-6/12"
                style="padding-left: 3px; padding-right: 3px"
              >
                <vs-button
                  color="orange"
                  icon="icon-chevrons-left"
                  icon-pack="feather"
                  class="w-full"
                  @click="IlkEvrakaGit"
                ></vs-button>
              </div>
              <div
                class="vx-col w-full lg:w-6/12"
                style="padding-left: 3px; padding-right: 3px"
              >
                <vs-button
                  color="orange"
                  icon="icon-chevrons-right"
                  icon-pack="feather"
                  class="w-full"
                  @click="SonEvrakaGit"
                ></vs-button>
              </div>
            </div>
            <div class="vx-row" style="margin-top: 5px !important">
              <div
                class="vx-col w-full lg:w-6/12"
                style="padding-left: 3px; padding-right: 3px"
              >
                <vs-button
                  color="#ff7c00"
                  icon="icon-chevron-left"
                  icon-pack="feather"
                  class="w-full"
                  @click="BirOncekiEvrakaGit"
                ></vs-button>
              </div>
              <div
                class="vx-col w-full lg:w-6/12"
                style="padding-left: 3px; padding-right: 3px"
              >
                <vs-button
                  color="#ff7c00"
                  icon="icon-chevron-right"
                  icon-pack="feather"
                  class="w-full"
                  @click="BirSonrakiEvrakaGit"
                ></vs-button>
              </div>
            </div>
          </div>
          <div
            class="vx-col w-full sm:w-6/12"
            style="padding-left: 3px; padding-right: 3px"
          >
            <vs-button
              color="success"
              class="w-full"
              size="small"
              style="height: 83px; padding: 0"
              @click="yeniSiparis"
            >
              <feather-icon icon="PlusCircleIcon"></feather-icon>
              <br />Yeni Öngörü
            </vs-button>
          </div>
        </div>
      </div>
      <div class="vx-col w-full sm:w-2/12">
        <div class="vx-row" style>
          <!-- <div class="vx-col w-full lg:w-3/12" style="padding-left: 3px; padding-right: 3px">
            <vs-button
              color="#004F9F"
              class="w-full"
              size="small"
              style="height: 83px; padding: 0"
              @click="talepler()"
            >
              <feather-icon icon="ListIcon"></feather-icon>
              <br />Talepler
            </vs-button>
          </div>-->
          <div
            class="vx-col w-full lg:w-3/12"
            style="padding-left: 3px; padding-right: 3px"
          >
            <vs-button
              color="orange"
              class="w-full"
              size="small"
              style="height: 83px; padding: 0"
              @click="satirEkle(''), (popupAdd = true)"
            >
              <feather-icon icon="PlusCircleIcon"></feather-icon>
              <br />Satır Ekle
            </vs-button>
          </div>
          <div
            class="vx-col w-full lg:w-3/12"
            style="padding-left: 3px; padding-right: 3px"
          >
            <vs-button
              color="success"
              class="w-full"
              size="small"
              style="height: 83px; padding: 0"
              @click="kaydet()"
            >
              <feather-icon icon="SaveIcon"></feather-icon>
              <br />Kaydet
            </vs-button>
          </div>
          <div
            class="vx-col w-full lg:w-3/12"
            style="padding-left: 3px; padding-right: 3px"
          >
            <vs-button
              :disabled="OTOSP1E.EVRAKNO == ''"
              color="danger"
              class="w-full"
              size="small"
              style="height: 83px !important; padding: 0"
              @click="
                () => {
                  silPopup = true;
                }
              "
            >
              <feather-icon icon="Trash2Icon"></feather-icon>
              <br />Sil
            </vs-button>
          </div>
        </div>
      </div>
      <div class="vx-col w-full sm:w-9/12 ongoru-form-col">
        <div class="vx-row ongoru-kriter-row" style="margin: 0 !important">
          <div class="vx-col w-full lg:w-2/12 ongoru-kriter-field">
            <label class="kriter-label">Öngörü No</label>
            <div class="kriter-input-wrap kriter-input-wrap--readonly">
              <vs-input
                disabled
                class="w-full kriter-input"
                v-model="OTOSP1E.EVRAKNO"
              />
            </div>
          </div>
          <div class="vx-col w-full lg:w-2/12 ongoru-kriter-field">
            <label class="kriter-label">Tarih</label>
            <div class="kriter-input-wrap kriter-input-wrap--readonly">
              <vs-input
                disabled
                class="w-full kriter-input"
                v-model="OTOSP1E.TARIHG"
              />
            </div>
          </div>
          <div class="vx-col w-full lg:w-4/12 ongoru-kriter-field">
            <label
              class="kriter-label"
              :class="{ 'kriter-label-error': isKriterLabelError('secilenMusteri') }"
              >Müşteri Seçiniz</label
            >
            <div class="kriter-input-wrap kriter-v-select-wrap">
              <v-select
                class="w-full kriter-v-select"
                @input="musteriCikis()"
                :filterable="false"
                :clearable="true"
                :options="musteriler"
                v-model="secilenMusteri"
                :getOptionLabel="(musteriler) => musteriler.AD"
                @search="musterionSearch"
              >
                <template slot="no-options">Müşteri ara..</template>
                <template slot="option" slot-scope="option">
                  <div class="d-center">{{ option["AD"] }}</div>
                </template>
                <template slot="selected-option" slot-scope="option">
                  <div class="selected d-center">{{ option["AD"] }}</div>
                </template>
              </v-select>
            </div>
          </div>

          <div class="vx-col w-full lg:w-2/12 ongoru-kriter-field">
            <label
              class="kriter-label"
              :class="{ 'kriter-label-error': isKriterLabelError('KUR') }"
              >Kur</label
            >
            <div class="kriter-input-wrap">
              <vs-input
                class="w-full kriter-input"
                @input="kurCikis()"
                type="number"
                v-model="OTOSP1E.KUR"
              />
              <button
                v-if="hasKurKriter(OTOSP1E.KUR)"
                type="button"
                class="kriter-clear-btn"
                title="Temizle"
                @click="clearKriter('KUR')"
              >
                ×
              </button>
            </div>
          </div>
          <div class="vx-col w-full lg:w-2/12 ongoru-kriter-field">
            <label
              class="kriter-label"
              :class="{ 'kriter-label-error': isKriterLabelError('PRICEUNIT') }"
              >Para Birimi</label
            >
            <div class="kriter-input-wrap kriter-select-wrap">
              <vs-select
                autocomplete
                class="w-full kriter-select"
                v-model="OTOSP1E.PRICEUNIT"
                @change="parabirimDegis()"
              >
                <vs-select-item
                  :key="index"
                  :value="item.KOD"
                  :text="item.KOD"
                  v-for="(item, index) in parabirimleri"
                />
              </vs-select>
              <button
                v-if="hasDepoKriter(OTOSP1E.PRICEUNIT)"
                type="button"
                class="kriter-clear-btn"
                title="Temizle"
                @click="clearKriter('PRICEUNIT')"
              >
                ×
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>

    <div class="vx-row mt-1 ongoru-kriter-row">
      <div class="vx-col sm:w-12/12 w-full ongoru-kriter-field">
        <label class="kriter-label">Açıklama</label>
        <div class="kriter-input-wrap">
          <vs-input
            v-model="OTOSP1E.ACIKLAMA"
            label
            class="w-full kriter-input"
            autocomplete="nope"
          />
          <button
            v-if="hasTextKriter(OTOSP1E.ACIKLAMA)"
            type="button"
            class="kriter-clear-btn"
            title="Temizle"
            @click="clearKriter('ACIKLAMA')"
          >
            ×
          </button>
        </div>
      </div>
      <!-- <div class="vx-col sm:w-4/12 w-full">
        <div class="w-full">
          <vs-input
            v-model="OTOSP1E.SIPLEILGILINOTLAR_2"
            label="Not 2"
            class="w-full"
            autocomplete="nope"
          />
        </div>
      </div>-->
      <!-- <div class="vx-col sm:w-2/12 w-full">
        <div class="w-full">
          <vs-input
            v-model="OTOSP1E.SIPIVEREN"
            label="Siparişi Veren"
            class="w-full"
            autocomplete="nope"
          />
        </div>
      </div>-->
      <!-- <div class="vx-col sm:w-2/12 w-full">
        <label style="color: red">Siparişi Alan</label>
        <v-select
          @input="sipVerenCikis()"
          :filterable="false"
          :options="sipialanlar"
          v-model="secilenSipiAlan"
          :getOptionLabel="(sipialanlar) => sipialanlar.AD"
          @search="sipialanonSearch"
        >
          <template slot="no-options">Ara..</template>
          <template slot="option" slot-scope="option">
            <div class="d-center">{{ option["AD"] }}</div>
          </template>
          <template slot="selected-option" slot-scope="option">
            <div class="selected d-center">{{ option["AD"] }}</div>
          </template>
        </v-select>
      </div>-->
    </div>

    <div class="vx-row mt-2">
      <div class="vx-col w-full">
        <div ref="gridWrapper" class="w-full">
        <DxDataGrid
          id="gridContainer"
          :data-source="dataSource"
          :show-borders="true"
          :remote-operations="false"
          column-resizing-mode="widget"
          :column-min-width="50"
          :row-alternation-enabled="false"
          :allow-column-reordering="true"
          :allow-column-resizing="true"
          :selected-row-keys="selectedItemKeys"
          @selection-changed="selectionChanged"
          @context-menu-preparing="onContextMenuPreparing"
          :height="gridHeight"
        >
          <DxEditing
            :allow-updating="true"
            :allow-adding="false"
            :allow-deleting="false"
            mode="cell"
          />
          <DxPaging :enabled="false" />
          <DxColumn data-field="ID" caption="ID" :visible="false" />

          <DxColumnFixing :enabled="true" />
          <DxColumn
            caption=" A/K"
            :fixed="true"
            cell-template="settingTemplate"
            :width="80"
            id="statu"
            cssClass="ColumnsColor"
          />
          <template #settingTemplate="{ data }">
            <div class="vx-row w-full" style="padding: 0px; margin: 0px">
              <div class="w-full" style="padding: 0px; margin: 0px">
                <vs-select
                  style="padding: 0px; margin: 0px"
                  autocomplete
                  class="w-full"
                  v-model="data.data.ACIKKAPALI"
                  @change="satirstatuSec(data.data)"
                >
                  <vs-select-item :value="'A'" text="A" />
                  <vs-select-item :value="'K'" text="K" />
                </vs-select>
              </div>
            </div>
          </template>

          <DxColumn
            :width="120"
            data-field="KOD"
            caption="Stok Kodu"
            :allow-editing="false"
            :visible="true"
          ></DxColumn>

          <DxColumn data-field="AD" caption="Stok Adı" :allow-editing="false" />
          <DxColumn
            cssClass="ColumnsColor"
            data-field="NOTE0"
            caption="Açıklama"
            :allow-editing="true"
          />
          <!-- <DxColumn cssClass="ColumnsColor" data-field="" caption="Grup Kodu" :allow-editing="true" /> -->
          <DxColumn
            caption="Kalite"
            cell-template="grupCode"
            cssClass="ColumnsColor"
          />
          <template #grupCode="{ data }">
            <div class="vx-row w-full" style="padding: 0px; margin: 0px">
              <div class="w-full" style="padding: 0px; margin: 0px">
                <vs-select
                  autocomplete
                  class="w-full"
                  v-model="data.data.REF_TEXT_212"
                  id="vsselectMethod"
                >
                  <vs-select-item
                    :key="index"
                    :value="item.KOD"
                    :text="item.AD"
                    v-for="(item, index) in groupCodes"
                  />
                </vs-select>
              </div>
            </div>
          </template>
          <DxColumn
            cssClass="ColumnsColor"
            :width="120"
            data-field="SF_MIKTAR"
            caption="Miktar"
            alignment="right"
            format="#,##0.###"
            data-type="number"
          ></DxColumn>

          <!-- <DxColumn :width="60" data-field="SF_SF_UNIT" caption="Birim" :allow-editing="false" />
          <DxColumn cssClass="ColumnsColor" :width="90" data-field="OR_FIYAT" format="#,##0.####" alignment="right"
            data-type="number" caption="Birim Fiyat" />
          <DxColumn :width="80" data-field="OR_TUTAR" format="#,##0.##" alignment="right" data-type="number"
            caption="Tutar" :allow-editing="false" :calculate-cell-value="orTutarHesapla" />

          <DxColumn :width="80" data-field="KUR" format="#,##0.####" alignment="right" data-type="number" caption="Kur"
            :allow-editing="false" />

          <DxColumn :width="90" data-field="PRICEUNIT" :allow-editing="false" caption="Para Birimi"></DxColumn>

          <DxColumn :width="90" data-field="TL_TUTAR" format="#,##0.##" alignment="right" data-type="number"
            caption="TL Tutar" :allow-editing="false" :calculate-cell-value="tlTutarHesapla" /> -->

          <DxColumn
            cssClass="ColumnsColor"
            :width="110"
            data-field="RTESTARIH"
            data-type="date"
            caption="Teslim Tarihi"
          />
          <!-- <DxColumn
            :width="120"
            data-field="KAPANAN"
            caption="İrsaliye Girişi"
            alignment="right"
            format="#,##0.###"
            data-type="number"
            :allow-editing="false"
          ></DxColumn>-->
          <DxColumn
            :width="80"
            :fixed="true"
            caption="İşlemler"
            fixedPosition="right"
            cellTemplate="KartTemplate"
          >
          </DxColumn>
          <template #KartTemplate="{ data }">
            <div class="flex flex-wrap" v-if="data.data.KAPANAN === 0">
              <vs-button
                color="danger"
                @click="removeTip(data)"
                style="
                  padding: 0.2rem 2rem !important;
                  padding-left: 0px !important;
                  width: 40px;
                "
              >
                <vs-avatar
                  style="height: 100%"
                  icon-pack="feather"
                  icon="icon-trash"
                />
              </vs-button>
            </div>
          </template>
          <DxSummary>
            <DxTotalItem
              column="SF_MIKTAR"
              value-format="#,##0.###"
              summary-type="sum"
              display-format="{0}"
              alignment="right"
            />
            <DxTotalItem
              column="OR_TUTAR"
              value-format="#,##0.##"
              summary-type="sum"
              display-format="{0}"
              alignment="right"
            />
            <DxTotalItem
              column="TL_TUTAR"
              value-format="#,##0.##"
              summary-type="sum"
              display-format="{0}"
              alignment="right"
            />
          </DxSummary>
        </DxDataGrid>
        </div>
      </div>
    </div>

    <vs-popup
      class="holamundo"
      title="Stok Kartı Seçim Ekranı"
      :active.sync="popupAdd"
    >
      <div class="vx-col w-full">
        <div class="vx-col w-full">
          <div class="vx-row full">
            <div class="vx-col lg:w-5/12">
              <h4>Ürün Seçiniz</h4>
            </div>
            <div class="vx-col lg:w-7/12">
              <vs-button
                color="success"
                style="margin-bottom: 10px"
                icon-pack="feather"
                class="lg:w-full"
                @click="popupUrunGoster"
                >Ekle</vs-button
              >
            </div>
          </div>
        </div>
        <v-select
          label="AD"
          :filterable="false"
          :options="urunler"
          v-model="secilenUrun"
          :getOptionLabel="(urunler) => urunler.AD"
          @search="urunonSearch"
        >
          <template slot="no-options">Ürün ara..</template>
          <template slot="option" slot-scope="option">
            <div class="d-center">{{ option["KOD"] }} - {{ option["AD"] }}</div>
          </template>
          <template slot="selected-option" slot-scope="option">
            <div class="selected d-center">
              {{ option["KOD"] }} - {{ option["AD"] }}
            </div>
          </template>
        </v-select>
      </div>
      <div class="wx-row" style="height: 300px"></div>
    </vs-popup>
    <vs-popup class="fullscreen" title="Talepler" :active.sync="talepPopup">
      <div class="vx-row">
        <div class="vx-col w-full lg:w-10/12"></div>
        <div class="vx-col w-full lg:w-2/12">
          <vs-button
            color="success"
            icon="icon-print"
            icon-pack="feather"
            class="w-full"
            style="height: 100%; float: right !important"
            @click="secilenleriEkle()"
            >Seçilen Talepleri Ekle</vs-button
          >
        </div>
      </div>
      <div class="wx-row" style="height: 650px; margin-top: 10px">
        <div class="vx-col w-full">
          <DxDataGrid
            :data-source="talepSource"
            height="650px"
            :word-wrap-enabled="false"
            :show-borders="true"
            :show-row-lines="true"
            :row-alternation-enabled="true"
            :allow-column-reordering="true"
            :allow-column-resizing="true"
            :column-auto-width="true"
            :remote-operations="false"
            column-resizing-mode="widget"
            :column-min-width="90"
            @selection-changed="onSelectionChanged"
          >
            <DxPager
              :allowed-page-sizes="pageSizes"
              :show-page-size-selector="true"
            />
            <DxPaging :page-size="50" />
            <DxColumnFixing :enabled="true" />
            <DxColumnChooser :enabled="true" />
            <DxGroupPanel :visible="true" />
            <DxHeaderFilter :visible="true" />
            <DxFilterRow :visible="true" />
            <DxFilterPanel :visible="true" />
            <DxGrouping :auto-expand-all="true" />
            <DxExport :enabled="true" :allow-export-selected-data="true" />
            <DxEditing
              :allow-updating="false"
              :allow-adding="false"
              :allow-deleting="false"
              mode="cell"
            />
            <DxSelection mode="multiple" :allowSelectAll="true" :width="40" />
            <DxColumn
              data-field="EVRAKNO"
              caption="Evrak No"
              :allow-editing="false"
            />
            <DxColumn
              data-field="BOLUM"
              caption="Bölüm"
              :allow-editing="false"
            />
            <DxColumn
              data-field="TALEP_EDEN"
              caption="Talep Eden"
              :width="120"
              :allow-editing="false"
            />

            <DxColumn data-field="KOD" caption="Kod" :allow-editing="false" />
            <DxColumn
              :width="200"
              data-field="AD"
              caption="Ad"
              :allow-editing="false"
            />
            <DxColumn
              :width="90"
              data-field="MIKTAR"
              format="#,##0.###"
              alignment="right"
              data-type="number"
              :allow-editing="false"
              caption="Miktar"
            />
            <DxColumn
              :width="90"
              data-field="KAPANAN"
              format="#,##0.###"
              alignment="right"
              data-type="number"
              :allow-editing="false"
              caption="Kapanan"
            />
            <DxColumn
              :width="90"
              data-field="BAKIYE"
              format="#,##0.###"
              alignment="right"
              data-type="number"
              :allow-editing="false"
              caption="Bakiye"
            />

            <DxColumn
              data-field="BIRIM"
              caption="Birim"
              :width="120"
              :allow-editing="false"
            />
            <DxColumn
              data-field="ACIKLAMA"
              caption="Açıklama"
              :allow-editing="false"
            />
            <DxColumn
              data-field="ARTNO"
              caption="ArtNo"
              :allow-editing="false"
              :visible="false"
            />
          </DxDataGrid>
        </div>
      </div>
    </vs-popup>
    <vs-popup
      class="holamundo"
      title="Uyarı"
      height="auto"
      :active.sync="silPopup"
    >
      <div class="text" style="margin: 5% !important">
        <p style="text-align: center !important">
          <b>Evrakı Silmek İstediğinize Eminmisiniz ?</b>
        </p>
      </div>

      <div class="vx-row" style="margin: 5% !important">
        <div class="vx-col sm:w-1/2 w-full">
          <vs-button
            color="success"
            type="border"
            class="w-full"
            @click="EvrakSil()"
            >Evet</vs-button
          >
        </div>
        <div class="vx-col sm:w-1/2 w-full">
          <vs-button
            class="w-full"
            color="danger"
            type="border"
            @click="closePopup()"
            >Hayır</vs-button
          >
        </div>
      </div>
    </vs-popup>
  </div>
</template>

<script>
import {
  DxDataGrid,
  DxColumn,
  DxSummary,
  DxTotalItem,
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
  DxPaging,
  DxScrolling,
  DxEditing,
  DxFormat,
  DxLookup,
  DxToolbar,
  DxItem,
} from "devextreme-vue/data-grid";
import { FormWizard, TabContent } from "vue-form-wizard";
import "vue-form-wizard/dist/vue-form-wizard.min.css";
import { DxPopup } from "devextreme-vue/popup";
import { DxScrollView } from "devextreme-vue/scroll-view";
import DxButton from "devextreme-vue/button";
import DxCheckBox from "devextreme-vue/check-box";
import * as lang from "vuejs-datepicker/src/locale";
import "flatpickr/dist/flatpickr.css";
import DxDateBox from "devextreme-vue/date-box";
import DatePicker from "vue2-datepicker";
import "vue2-datepicker/index.css";
import DateBox from "devextreme/ui/date_box";
import notify from "devextreme/ui/notify";
import moment from "moment";
import GrupPopup from "../grupPopup.vue";
import DxList from "devextreme-vue/list";
import DataSource from "devextreme/data/data_source";
import ArrayStore from "devextreme/data/array_store";
import Field from "./customSelect/Field";
import Item from "./customSelect/Item";

import DxSelectBox from "devextreme-vue/select-box";
import DxTextArea from "devextreme-vue/text-area";
import DxTextBox from "devextreme-vue/text-box";
import { DxDropDownOptions } from "devextreme-vue/lookup";
import yaziciServisi from "../../yaziciServisi";
import {
  setupContentAreaHeight,
  teardownContentAreaHeight,
  updateContentHeight,
} from "../dinamicviewer/dinamicContentHeight";
var emitter = require("tiny-emitter/instance");
import {
  DxValidator,
  DxRequiredRule,
  DxCompareRule,
  DxEmailRule,
  DxPatternRule,
  DxStringLengthRule,
  DxRangeRule,
  DxAsyncRule,
} from "devextreme-vue/validator";
import vSelect from "vue-select";
import contextMenu from "../ui-elements/MixingMenu";
export default {
  props: ["url", "comp"],
  mixins: [contextMenu],
  components: {
    DxList,
    DxCheckBox,
    DxPopup,
    GrupPopup,
    DxScrollView,
    DxDropDownOptions,
    vSelect,
    Field,
    Item,
    DxSelectBox,
    DxTextArea,
    DxTextBox,
    DxButton,
    FormWizard,
    TabContent,
    DxDataGrid,
    DxDateBox,
    DateBox,
    DxScrolling,
    DxColumn,
    DxSummary,
    DxTotalItem,
    DxExport,
    DxSelection,
    DxGroupPanel,
    DxGrouping,
    DxFilterRow,
    DxFormat,
    DxLoadPanel,
    DxMasterDetail,
    DxColumnFixing,
    DxStateStoring,
    DxHeaderFilter,
    DxFilterPanel,
    DxColumnChooser,
    DxPager,
    DxPaging,
    DatePicker,
    DxScrolling,
    DxEditing,
    DxLookup,
    DxToolbar,
    DxItem,
    DxValidator,
    DxRequiredRule,
    DxCompareRule,
    DxEmailRule,
    DxPatternRule,
    DxStringLengthRule,
    DxRangeRule,
    DxAsyncRule,
    moment,
  },
  data() {
    return {
      groupCodes: [],
      pageSizes: [50, 100, 200, 500],
      gridHeight: 400,
      kriterShowErrors: false,
      kriterInvalidFields: [],
      dataSource: new DataSource({
        store: new ArrayStore({
          data: null,
          key: "ID",
        }),
      }),
      talepSource: new DataSource({
        store: new ArrayStore({
          data: null,
          key: "ID",
        }),
      }),
      seciliTalepler: [],
      talepPopup: false,
      popupAdd: false,
      silPopup: false,
      OTOSP1E: {
        EVRAKNO: "",
        TARIH: "",
        TARIHG: "",
        CH_KODU: "",
        CH_KODU_AD: "",
        ACIKLAMA: "",
        SIPLEILGILINOTLAR_2: "",
        SIPIALAN: "",
        SIPIVEREN: "",
        PRICEUNIT: "",
        KUR: 0,
      },
      STOK46T: [
        {
          EVRAKNO: "",
          TRNUM: "",
          SRNUM: "",
          KOD: "",
          AD: "",
          SF_MIKTAR: 0,
          SF_SF_UNIT: "",
          OR_FIYAT: 0,
          OR_TUTAR: 0,
          TL_TUTAR: 0,
          KUR: 0,
          PRICEUNIT: "",
          ACIKKAPALI: "",
          RTESTARIH: "",
          NOTE0: "",
          TALEPARTNO: "",
        },
      ],
      parabirimleri: null,
      kriterler1: {},
      oncekievrakno: "",
      musteriler: [],
      urunler: [],
      sipialanlar: [],
      selected: "",
      kriterler: {
        barkod: "",
        kodAdSource: {},
      },
      options: [],
      languages: lang,
      secilenMusteri: null,
      secilenUrun: null,
      secilenSipiAlan: null,
      selectedItemKeys: [],
      selectionChanged: (data) => {
        this.selectedItemKeys = data.selectedRowKeys;
      },
    };
  },

  methods: {
    updateGridHeight() {
      updateContentHeight(this, "gridWrapper", "gridHeight");
    },
    hasTextKriter(value) {
      return value != null && String(value).trim() !== "";
    },
    hasDepoKriter(value) {
      return value != null && value !== "";
    },
    hasMusteriKriter(value) {
      return (
        value != null &&
        value !== "" &&
        value.KOD &&
        String(value.KOD).trim() !== ""
      );
    },
    hasKurKriter(value) {
      return value != null && value !== "" && Number(value) !== 0;
    },
    clearKriter(field) {
      if (field === "ACIKLAMA") {
        this.OTOSP1E.ACIKLAMA = "";
        return;
      }
      if (field === "KUR") {
        this.OTOSP1E.KUR = 0;
        this.kurCikis();
        return;
      }
      if (field === "PRICEUNIT") {
        this.OTOSP1E.PRICEUNIT = "";
        this.parabirimDegis();
        return;
      }
      if (field === "secilenMusteri") {
        this.secilenMusteri = { AD: "", KOD: "", PRICEUNIT: "" };
        this.OTOSP1E.CH_KODU = "";
        this.OTOSP1E.CH_KODU_AD = "";
      }
    },
    isKriterEmpty(field) {
      if (field === "secilenMusteri") {
        return !this.hasMusteriKriter(this.secilenMusteri);
      }
      if (field === "KUR") {
        return !this.hasKurKriter(this.OTOSP1E.KUR);
      }
      if (field === "PRICEUNIT") {
        return !this.hasDepoKriter(this.OTOSP1E.PRICEUNIT);
      }
      return false;
    },
    isKriterLabelError(field) {
      if (!this.kriterShowErrors || !this.kriterInvalidFields.includes(field)) {
        return false;
      }
      return this.isKriterEmpty(field);
    },
    getKaydetRequiredKriterler() {
      return ["secilenMusteri", "KUR", "PRICEUNIT"];
    },
    validateKaydetKriterler() {
      this.kriterShowErrors = true;
      this.kriterInvalidFields = this.getKaydetRequiredKriterler().filter(
        (field) => this.isKriterEmpty(field)
      );
      return this.kriterInvalidFields.length === 0;
    },
    addClickEventListeners() {
      let inputs = document.querySelectorAll(
        'input.dx-texteditor-input[inputmode="decimal"]'
      );
      inputs = inputs.length > 0 ? inputs[inputs.length - 1] : null;
      if (inputs) {
        inputs.setSelectionRange(0, inputs.value.length);
      }
    },
    async closePopup() {
      this.silPopup = false;
    },
    async removeTip(e) {
      var silinecek = e.data;
      if (silinecek.KAPANAN > 0) {
        notify("Sipariş Satırında İrsaliye Girişi Yapılmış..!", "error", 2222);
        return;
      } else {
        this.dataSource.store()._array.forEach((key) => {
          this.dataSource.store().remove(silinecek.ID);
        });
        this.dataSource.reload();
        this.$nextTick(() => this.updateGridHeight());
      }
    },
    async musteriCikis() {
      this.OTOSP1E.CH_KODU = this.secilenMusteri.KOD;
      this.OTOSP1E.CH_KODU_AD = this.secilenMusteri.AD;
      this.OTOSP1E.PRICEUNIT = this.secilenMusteri.PRICEUNIT;
      var tarih =
        this.OTOSP1E.TARIH == ""
          ? moment(new Date()).format("YYYY/MM/DD")
          : this.OTOSP1E.TARIH;

      this.kuruBul(tarih, this.OTOSP1E.PRICEUNIT);
    },
    async kuruBul(tarih, parabirimi) {
      //console.log(tarih, parabirimi);
      var kriterler1 = {
        metin1: tarih,
        metin2: parabirimi,
        queryKey: "BuGununKurunuGetir",
      };
      await this.$http
        .post("v1/Dynamic/GetQueryReplaceData", kriterler1)
        .then((response) => {
          var degerT = JSON.parse(response.data.data.dataJson);
          this.OTOSP1E.KUR = degerT[0].KUR;
        });
    },
    async sipVerenCikis() {
      this.OTOSP1E.SIPIALAN = this.secilenSipiAlan.AD;
    },

    // async talepler() {
    //   this.$vs.loading();
    //   this.talepSource = new DataSource({
    //     store: new ArrayStore({
    //       data: null,
    //       key: "ID"
    //     })
    //   });
    //   var kriterler1 = {
    //     queryKey: "OTOSP1TalepListesi"
    //   };
    //   await this.$http
    //     .post("v1/Dynamic/GetQueryReplaceData", kriterler1)
    //     .then(response => {
    //       var degerT = JSON.parse(response.data.data.dataJson);

    //       degerT.forEach(or => {
    //         this.talepSource
    //           .store()
    //           .insert(or)
    //           .then(() => this.talepSource.reload());
    //       });
    //       this.$vs.loading.close();
    //       this.talepPopup = true;
    //     });
    // },
    // Talepleri eklediğimiz yer
    async secilenleriEkle() {
      this.seciliTalepler.forEach((s) => {
        this.dataSource.store().insert({
          ACIKKAPALI: "A",
          KOD: s.KOD,
          AD: s.AD,
          SF_MIKTAR: s.BAKIYE,
          SF_SF_UNIT: s.BIRIM,
          OR_FIYAT: 0,
          KUR: this.OTOSP1E.KUR,
          PRICEUNIT: this.OTOSP1E.PRICEUNIT,
          RTESTARIH: this.formatDate(new Date()),
          TALEPARTNO: s.ARTNO,
          EVRAKNO: this.OTOSP1E.EVRAKNO,
          OR_TUTAR: 0,
          TL_TUTAR: 0,
          NOTE0: "",
          TRNUM: "",
          SRNUM: "",
          KAPANAN: 0,
          REF_TEXT_212: "",
        });
      });
      this.dataSource.reload();
      this.talepPopup = false;
      this.$nextTick(() => this.updateGridHeight());
    },
    async satirstatuSec(data) {
      //console.log(data, "geldi");
    },
    onSelectionChanged({ selectedRowKeys, selectedRowsData }) {
      this.seciliTalepler = selectedRowsData;
    },
    parabirimDegis() {
      this.dataSource.store()._array.forEach((s) => {
        s.PRICEUNIT = this.OTOSP1E.PRICEUNIT;
      });
    },
    kurCikis() {
      this.dataSource.store()._array.forEach((s) => {
        s.KUR = this.OTOSP1E.KUR;
      });
    },

    orTutarHesapla(row) {
      return row.SF_MIKTAR * row.OR_FIYAT;
    },
    tlTutarHesapla(row) {
      return row.SF_MIKTAR * row.OR_FIYAT * row.KUR;
    },
    iskontoluTutarHesapla(row) {
      return row.SF_MIKTAR * row.OR_FIYAT - row.OR_TISKONTO_1;
    },
    bakiyeHesapla(row) {
      return row.SF_MIKTAR - row.SEVK_MIKTAR;
    },

    async getParaBirimleri() {
      if (this.parabirimleri == null) {
        this.kriterler1 = {
          metin1: "GECOUST",
          metin2: "*PUNIT",
          queryKey: "DinamikGrupDataGetir",
        };
        var response = await this.$http.post(
          "v1/Dynamic/GetQueryReplaceData",
          this.kriterler1
        );

        if (response !== null) {
          this.parabirimleri = JSON.parse(response.data.data.dataJson);
        }
      }
    },
    musterionSearch(search, loading) {
      if (search.length >= 4) {
        loading(true);
        this.musterisearch(loading, search, this);
      }
    },
    musterisearch(loading, search, vm) {
      this.kriterler1 = {
        metin1: search,
        queryKey: "CarikodAdSource",
      };
      this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then((res) => {
          vm.musteriler = JSON.parse(res.data.data.dataJson);
          loading(false);
        });
    },
    urunonSearch(search, loading) {
      if (search.length >= 4) {
        loading(true);
        this.urunsearch(loading, search, this);
      }
    },
    urunsearch(loading, search, vm) {
      this.kriterler1 = {
        metin1: search,
        queryKey: "UrunkodAdSource",
      };
      this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then((res) => {
          vm.urunler = JSON.parse(res.data.data.dataJson);
          loading(false);
        });
    },
    sipialanonSearch(search, loading) {
      if (search.length >= 4) {
        loading(true);
        this.sipialansearch(loading, search, this);
      }
    },
    sipialansearch(loading, search, vm) {
      this.kriterler1 = {
        metin1: search,
        queryKey: "Pers00AdSource",
      };
      this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then((res) => {
          vm.sipialanlar = JSON.parse(res.data.data.dataJson);
          loading(false);
        });
    },
    async yeniSiparis() {
      this.EkranTemizle();
    },
    async kaydet() {
      if (!this.validateKaydetKriterler()) {
        if (this.isKriterEmpty("secilenMusteri")) {
          notify("Tedarikçi Seçimi Boş Olamaz!", "error", 2222);
        } else if (this.isKriterEmpty("KUR")) {
          notify("Kur bilgisi Giriniz !", "error", 2222);
        } else if (this.isKriterEmpty("PRICEUNIT")) {
          notify("Lütfen Para Birimi Seçiniz!", "error", 2222);
        }
        return;
      }

      var satirdata = this.dataSource.store()._array;
      for (let i = 0; i < satirdata.length; i++) {
        const satir = satirdata[i];
        if (satir.SF_MIKTAR == 0 || satir.SF_MIKTAR < 0) {
          notify("Sipariş Miktarı Sıfır Olamaz!", "error", 2000);
          return;
        }
        // if (satir.OR_FIYAT == 0 || satir.OR_FIYAT < 0) {
        //   notify("Birim Fiyat Sıfır Olamaz!", "error", 2000);
        //   return;
        // }
        if (satir.RTESTARIH == "" || satir.RTESTARIH == null) {
          notify("Tarih Boş Olamaz!", "error", 2000);
          return;
        }
      }

      const req = [];
      //console.log(satirdata);
      satirdata.forEach((or) => {
        const reqItem = {
          EVRAKNO: or.EVRAKNO,
          ACIKKAPALI: or.ACIKKAPALI,
          KOD: or.KOD,
          AD: or.AD,
          SF_MIKTAR: or.SF_MIKTAR,
          SF_SF_UNIT: or.SF_SF_UNIT,
          OR_FIYAT: or.OR_FIYAT,
          OR_TUTAR: or.OR_TUTAR,
          TL_TUTAR: or.TL_TUTAR,
          KUR: or.KUR,
          PRICEUNIT: or.PRICEUNIT,
          TALEPARTNO: or.TALEPARTNO,
          RTESTARIH: or.RTESTARIH,
          TRNUM: or.TRNUM,
          SRNUM: or.SRNUM,
          NOTE0: or.NOTE0,
          ID: or.ID,
          REF_TEXT_212: or.REF_TEXT_212,
        };
        req.push(reqItem);
      });
      if (this.OTOSP1E.ACIKLAMA == undefined) {
        this.OTOSP1E.ACIKLAMA = " ";
      }
      if (this.OTOSP1E.SIPLEILGILINOTLAR_2 == undefined) {
        this.OTOSP1E.SIPLEILGILINOTLAR_2 = " ";
      }
      if (this.OTOSP1E.SIPIALAN == undefined) {
        this.OTOSP1E.SIPIALAN = " ";
      }
      // console.log(req); this.seciliSatir.SIPARIS_NO == null ? "" : this.seciliSatir.SIPARIS_NO
      var jsonmodel = {
        EVRAKNO: this.OTOSP1E.EVRAKNO,
        MUSTERIKODU: this.OTOSP1E.CH_KODU,
        ACIKLAMA: this.OTOSP1E.ACIKLAMA == "" ? " " : this.OTOSP1E.ACIKLAMA,
        TARIH: this.OTOSP1E.TARIH,
        CH_KODU: this.OTOSP1E.CH_KODU,
        CH_KODU_AD: this.OTOSP1E.CH_KODU_AD,
        PRICEUNIT: this.OTOSP1E.PRICEUNIT,
        KUR: this.OTOSP1E.KUR,
        data: req,
      };
      var jsonconvert = JSON.stringify(jsonmodel);

      var request = {
        FunctionName: "d7kRun",
        MacroName: "D7KSUP007",
        JsonParams: jsonconvert,
        MacroKey: "OngoruSiparisiOlustur",
      };

      this.$vs.loading();
      var response0 = await this.$http.post("Com/RunMacroWithAuth", request);
      this.$vs.loading.close();
      var response = JSON.parse(response0.data.data);
      //console.log(response);
      this.$vs.loading.close();
      if (response == null) {
        this.$vs.loading.close();
        this.$vs.dialog({
          color: "danger",
          title: "Hata",
          text: "Evrak İşlenirken Hata Oluştu.!",
          acceptText: "Kapat",
          accept: null,
        });
        return;
      }

      if (response.result == false) {
        this.$vs.loading.close();
        this.$vs.dialog({
          color: "danger",
          title: "Hata",
          text: response.message,
          acceptText: "Kapat",
          accept: null,
        });
      } else {
        this.$vs.loading.close();
        this.$vs.dialog({
          color: "success",
          title: "Başarılı",
          text: "İşlem Başarılı Bir Şekilde Gerçekleştirildi",
          acceptText: "Kapat",
          accept: null,
        });
        this.EvrakYukle(response.data, "");
      }
    },
    async EvrakSil() {
      var satirdata = this.dataSource.store()._array;
      for (let i = 0; i < satirdata.length; i++) {
        const satir = satirdata[i];
        if (satir.KAPANAN > 0) {
          this.$vs.dialog({
            color: "danger",
            title: "Hata",
            text: "Evrak Silinemez. Sipariş Satırında İrsaliye Girişi Yapılmış..!",
            acceptText: "Kapat",
            accept: async () => {
              this.closePopup();
            },
          });
          return;
        }
      }

      this.oncekievrakno = this.OTOSP1E.EVRAKNO;
      var kriterler2 = {
        ModulName: "OTOSP1",
        DocNo: this.OTOSP1E.EVRAKNO,
      };
      var request = {
        FunctionName: "d7kRun",
        MacroName: "D7KSUP007",
        JsonParams: JSON.stringify(kriterler2),
        MacroKey: "EvrakSil",
      };
      this.$vs.loading();
      var response0 = await this.$http.post("Com/RunMacroWithAuth", request);
      var response = JSON.parse(response0.data.data);
      this.$vs.loading.close();
      if (response.result == false) {
        this.$vs.dialog({
          color: "danger",
          title: "Hata",
          text: response.message,
          acceptText: "Kapat",
          accept: null,
        });
      } else {
        this.EkranTemizle();
        this.closePopup();
      }
    },
    async EkranTemizle() {
      this.OTOSP1E.EVRAKNO = "";
      this.secilenMusteri = {
        AD: "",
        KOD: "",
        PRICEUNIT: "",
      };
      this.OTOSP1E.ACIKLAMA = "";
      this.OTOSP1E.SIPLEILGILINOTLAR_2 = "";
      this.secilenSipiAlan = {
        AD: "",
        KOD: "",
      };
      this.OTOSP1E.SIPIVEREN = "";
      this.OTOSP1E.TARIH = "";
      this.OTOSP1E.TARIHG = "";
      this.OTOSP1E.KUR = 0;
      this.OTOSP1E.PRICEUNIT = null;
      this.OTOSP1E.CH_KODU = "";
      this.OTOSP1E.CH_KODU_AD = "";
      this.OTOSP1E.SIPIALAN = "";

      this.dataSource = new DataSource({
        store: new ArrayStore({
          data: null,
          key: "ID",
        }),
      });
      this.kriterShowErrors = false;
      this.kriterInvalidFields = [];
      this.$nextTick(() => this.updateGridHeight());
    },
    async IlkEvrakaGit() {
      this.EvrakYukle("", "ilkevrak");
    },
    async SonEvrakaGit() {
      this.EvrakYukle("", "sonevrak");
    },
    async BirOncekiEvrakaGit() {
      var evrakno = this.OTOSP1E.EVRAKNO;
      if (this.OTOSP1E.EVRAKNO == "") {
        evrakno = this.oncekievrakno;
      }
      this.EvrakYukle(evrakno, "bironceki");
    },
    async BirSonrakiEvrakaGit() {
      var evrakno = this.OTOSP1E.EVRAKNO;
      if (this.OTOSP1E.EVRAKNO == "") {
        evrakno = this.oncekievrakno;
      }
      this.EvrakYukle(evrakno, "birsonraki");
    },
    async EvrakYukle(evrakno, islem) {
      this.EkranTemizle();
      this.dataSource = new DataSource({
        store: new ArrayStore({
          data: null,
          key: "ID",
        }),
      });

      if (islem == "sonevrak") {
        this.kriterler1 = {
          metin1: "OTOSP1E",
          queryKey: "SonEvrakNoGetir",
        };
        var response = await this.$http.post(
          "v1/Dynamic/GetQueryReplaceData",
          this.kriterler1
        );
        var deger = JSON.parse(response.data.data.dataJson);
        if (deger.length > 0) {
          this.OTOSP1E.EVRAKNO = (
            "          " + deger[0].EVRAKNO.trim()
          ).substr(-10);
        }
      } else if (islem == "ilkevrak") {
        this.kriterler1 = {
          metin1: "OTOSP1E",
          queryKey: "IlkEvrakNoGetir",
        };
        var response = await this.$http.post(
          "v1/Dynamic/GetQueryReplaceData",
          this.kriterler1
        );
        var deger = JSON.parse(response.data.data.dataJson);
        if (deger.length > 0) {
          this.OTOSP1E.EVRAKNO = (
            "          " + deger[0].EVRAKNO.trim()
          ).substr(-10);
        }
      } else if (islem == "bironceki") {
        this.kriterler1 = {
          metin1: "OTOSP1E WHERE",
          metin2: evrakno,
          queryKey: "BirOncekiEvrakNoGetir",
        };
        var response = await this.$http.post(
          "v1/Dynamic/GetQueryReplaceData",
          this.kriterler1
        );
        var deger = JSON.parse(response.data.data.dataJson);
        if (deger.length > 0) {
          this.OTOSP1E.EVRAKNO = (
            "          " + deger[0].EVRAKNO.trim()
          ).substr(-10);
        }
      } else if (islem == "birsonraki") {
        this.kriterler1 = {
          metin1: "OTOSP1E WHERE",
          metin2: evrakno,
          queryKey: "BirSonrakiEvrakNoGetir",
        };
        var response = await this.$http.post(
          "v1/Dynamic/GetQueryReplaceData",
          this.kriterler1
        );
        var deger = JSON.parse(response.data.data.dataJson);
        if (deger.length > 0) {
          this.OTOSP1E.EVRAKNO = (
            "          " + deger[0].EVRAKNO.trim()
          ).substr(-10);
        }
      } else if (islem == "") {
        this.OTOSP1E.EVRAKNO = ("          " + evrakno).substr(-10);
      }

      if (evrakno != "" && this.OTOSP1E.EVRAKNO == "") {
        this.OTOSP1E.EVRAKNO = evrakno;
      }

      if (this.OTOSP1E.EVRAKNO != "") {
        this.kriterler1 = {
          metin1: this.OTOSP1E.EVRAKNO,
          queryKey: "OTOSP1EOngoruEvrakGetir",
        };

        await this.$http
          .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
          .then(async (response) => {
            this.$vs.loading.close();
            if (response.status == 200) {
              var evrak = JSON.parse(response.data.data.dataJson);

              this.secilenMusteri = {
                AD: evrak[0].MUSTERIKODU_AD,
                KOD: evrak[0].MUSTERIKODU,
              };
              this.secilenSipiAlan = {
                AD: evrak[0].SIPIALAN,
                KOD: evrak[0].SIPIALAN,
              };
              this.OTOSP1E.SIPIVEREN = evrak[0].SIPIVEREN;
              this.OTOSP1E.SIPIALAN = evrak[0].SIPIALAN;
              // console.log(evrak[0]);
              this.OTOSP1E.TARIH = evrak[0].TARIH;
              this.OTOSP1E.TARIHG = moment(evrak[0].TARIH).format("DD/MM/YYYY");
              this.OTOSP1E.PRICEUNIT = evrak[0].PRICEUNIT;
              this.OTOSP1E.KUR = evrak[0].KUR;
              this.OTOSP1E.ACIKLAMA = evrak[0].ACIKLAMA;
              this.OTOSP1E.SIPLEILGILINOTLAR_2 = evrak[0].SIPLEILGILINOTLAR_2;
              this.OTOSP1E.CH_KODU = evrak[0].CH_KODU;
              this.OTOSP1E.CH_KODU_AD = evrak[0].CH_KODU_AD;

              //  console.log(evrak);
              var kriterler1 = {
                metin1: this.OTOSP1E.EVRAKNO,
                queryKey: "OTOSP1tOngoruSatirlariGetir",
              };
              await this.$http
                .post("v1/Dynamic/GetQueryReplaceData", kriterler1)
                .then((resX) => {
                  var degerT = JSON.parse(resX.data.data.dataJson);

                  degerT.forEach((or) => {
                    this.dataSource
                      .store()
                      .insert(or)
                      .then(() => {
                        this.dataSource.reload();
                        this.$nextTick(() => this.updateGridHeight());
                      });
                  });
                })
                .catch((er) => {
                  this.$vs.loading.close();
                  this.$vs.notify({
                    title: "Hata",
                    text: er.response.data.Message,
                    color: "red",
                    position: "top-center",
                  });
                });
            }
          })
          .catch((error) => {
            this.$vs.loading.close();
            this.$vs.notify({
              title: "Hata",
              text: error.response.data.Message,
              color: "red",
              position: "top-center",
            });
          });
      }
      yaziciServisi.evrakSec(this.OTOSP1E.EVRAKNO, this.comp.key, this.$http);
    },
    async satirEkle() {
      this.popupAdd = true;
    },
    // yeni satır ürün eklediği yer
    async popupUrunGoster() {
      this.dataSource
        .store()
        .insert({
          ACIKKAPALI: "A",
          KOD: this.secilenUrun.KOD,
          AD: this.secilenUrun.AD,
          SF_MIKTAR: 0,
          SF_SF_UNIT: this.secilenUrun.IUNIT,
          OR_FIYAT: 0,
          KUR: this.OTOSP1E.KUR,
          PRICEUNIT: this.OTOSP1E.PRICEUNIT,
          RTESTARIH: this.formatDate(new Date()),
          TALEPARTNO: "",
          EVRAKNO: this.OTOSP1E.EVRAKNO,
          OR_TUTAR: 0,
          TL_TUTAR: 0,
          NOTE0: "",
          TRNUM: "",
          SRNUM: "",
          KAPANAN: 0,
          REF_TEXT_212: "",
        })
        .then(() => {
          this.dataSource.reload();
          this.$nextTick(() => this.updateGridHeight());
        });
      this.popupAdd = false;
    },
    formatDate(newDate) {
      return moment(newDate).format("YYYY/MM/DD");
    },
    async evrakYazdir() {
      // console.log(this.OTOSP1E);
      // console.log(this.dataSource.store()._array);
    },
  },
  created() {
    this.getParaBirimleri();
    var self = this;
    emitter.on("EvragiYukleSTOK46", function (evrakno) {
      self.EvrakYukle(evrakno, "");
    });
  },
  async mounted() {
    setupContentAreaHeight(this, "gridWrapper", "gridHeight");
    this.$nextTick(() => this.updateGridHeight());
    const observer = new MutationObserver(() => this.addClickEventListeners());
    observer.observe(document.body, {
      childList: true,
      subtree: true,
    });
    const kriterler = {
      queryKey: "KombineKaliteGrupKoduGetir",
    };
    var response = await this.$http.post(
      "v1/Dynamic/GetQueryReplaceData",
      kriterler
    );
    this.groupCodes = JSON.parse(response.data.data.dataJson);
  },
  beforeDestroy() {
    teardownContentAreaHeight(this);
  },
};
</script>
<style lang="scss">
@import "@/assets/scss/vuexy/pages/profile.scss";
</style>
<style>
[dir="ltr"] .dx-datagrid .dx-column-lines > td:first-child {
  padding: 0px;
  text-align: center;
}

#ongoru-listele-olustur-page {
  --kriter-field-height: 36px;
}

#ongoru-listele-olustur-page .ongoru-form-col {
  min-width: 0;
}

#ongoru-listele-olustur-page .ongoru-kriter-field {
  min-width: 0;
}

#ongoru-listele-olustur-page .ongoru-kriter-row {
  margin-left: -4px;
  margin-right: -4px;
  margin-bottom: 0;
}

#ongoru-listele-olustur-page .ongoru-kriter-row > .vx-col {
  padding-left: 4px;
  padding-right: 4px;
}

#ongoru-listele-olustur-page .kriter-label {
  display: block;
  margin: 0 0 2px 0;
  padding: 0;
  line-height: 1.2;
  font-size: 0.85rem;
}

#ongoru-listele-olustur-page .kriter-label-error {
  color: #ea5455 !important;
}

#ongoru-listele-olustur-page .kriter-input-wrap {
  position: relative;
  min-height: var(--kriter-field-height);
}

#ongoru-listele-olustur-page .kriter-input-wrap--readonly .vs-con-input,
#ongoru-listele-olustur-page .kriter-input-wrap--readonly .vs-con-input-label {
  width: 100%;
  margin-bottom: 0 !important;
}

#ongoru-listele-olustur-page .kriter-input-wrap--readonly .vs-input--input {
  height: var(--kriter-field-height) !important;
  min-height: var(--kriter-field-height) !important;
  padding-top: 0 !important;
  padding-bottom: 0 !important;
  line-height: var(--kriter-field-height) !important;
  font-size: 14px !important;
  border-radius: 4px;
  box-sizing: border-box;
}

#ongoru-listele-olustur-page .kriter-input-wrap .vs-con-input,
#ongoru-listele-olustur-page .kriter-input-wrap .vs-con-input-label,
#ongoru-listele-olustur-page .vs-con-input.kriter-input,
#ongoru-listele-olustur-page .vs-con-input-label.kriter-input {
  width: 100%;
  margin-bottom: 0 !important;
}

#ongoru-listele-olustur-page .kriter-input-wrap .kriter-input .vs-input--input,
#ongoru-listele-olustur-page .vs-input.kriter-input .vs-input--input {
  height: var(--kriter-field-height) !important;
  min-height: var(--kriter-field-height) !important;
  padding-top: 0 !important;
  padding-bottom: 0 !important;
  padding-left: 9px !important;
  padding-right: 22px !important;
  line-height: var(--kriter-field-height) !important;
  font-size: 14px !important;
  border-radius: 4px;
  box-sizing: border-box;
}

#ongoru-listele-olustur-page .kriter-select-wrap .con-select {
  width: 100%;
  height: var(--kriter-field-height);
  min-height: var(--kriter-field-height);
  margin-bottom: 0 !important;
}

#ongoru-listele-olustur-page .kriter-select-wrap .vs-select {
  width: 100%;
}

#ongoru-listele-olustur-page .kriter-select-wrap .vs-select--input,
#ongoru-listele-olustur-page .kriter-select-wrap input.vs-select--input {
  height: var(--kriter-field-height) !important;
  min-height: var(--kriter-field-height) !important;
  padding-top: 0 !important;
  padding-bottom: 0 !important;
  padding-left: 9px !important;
  padding-right: 52px !important;
  line-height: var(--kriter-field-height) !important;
  font-size: 14px !important;
  border-radius: 4px;
  box-sizing: border-box;
}

#ongoru-listele-olustur-page .kriter-v-select-wrap .kriter-v-select {
  width: 100%;
}

#ongoru-listele-olustur-page .kriter-v-select-wrap .vs__dropdown-toggle {
  min-height: var(--kriter-field-height);
  height: var(--kriter-field-height);
  padding-top: 0;
  padding-bottom: 0;
  padding-right: 0;
  border-radius: 4px;
  font-size: 14px;
}

#ongoru-listele-olustur-page .kriter-v-select-wrap .vs__selected-options {
  min-height: calc(var(--kriter-field-height) - 2px);
  padding: 0 4px;
  flex-wrap: nowrap;
  overflow: hidden;
}

#ongoru-listele-olustur-page .kriter-v-select-wrap .vs__selected {
  display: block;
  max-width: 100%;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

#ongoru-listele-olustur-page .kriter-v-select-wrap .vs__search {
  min-width: 0;
  margin: 0;
  padding: 0;
  font-size: 14px;
}

#ongoru-listele-olustur-page .kriter-v-select-wrap .vs__actions {
  padding: 0 6px 0 2px;
}

#ongoru-listele-olustur-page .kriter-v-select-wrap {
  width: 100%;
}

#ongoru-listele-olustur-page .kriter-input-wrap .kriter-clear-btn {
  position: absolute;
  right: 5px;
  top: 50%;
  transform: translateY(-50%);
  display: flex;
  align-items: center;
  justify-content: center;
  width: 14px;
  height: 14px;
  border: none;
  background: transparent;
  color: #b0b0b0;
  font-size: 12px;
  line-height: 1;
  padding: 0;
  cursor: pointer;
  z-index: 2;
}

#ongoru-listele-olustur-page .kriter-input-wrap.kriter-select-wrap .kriter-clear-btn {
  right: 28px;
}

#ongoru-listele-olustur-page .kriter-input-wrap .kriter-clear-btn:hover {
  color: #ea5455;
}

#ongoru-listele-olustur-page .ColumnsColor {
  background-color: #f8f8ff;
}
</style>
<style scoped>
.options {
  padding: 20px;
  margin-top: 20px;
  background-color: rgba(191, 191, 191, 0.15);
}

.ColumnsAutomatic {
  background-color: gray;
}

.caption {
  font-size: 18px;
  font-weight: 500;
}

.option {
  width: 33%;
  display: inline-block;
  margin-top: 10px;
}

.dropdown {
  position: relative;
  display: inline-block;
}

.dropdown-content {
  display: none;
  position: absolute;
  z-index: 1;
}

.dropdown-content a {
  text-decoration: none;
  display: block;
}

.dropdown:hover .dropdown-content {
  display: block;
}
</style>
<style>
#data-grid-demo {
  min-height: 700px;
}

#gridDeleteSelected {
  position: absolute;
  z-index: 1;
  right: 0;
  margin: 1px;
  top: 0;
}

#gridDeleteSelected .dx-button-text {
  line-height: 0;
}

.options {
  padding: 20px;
  background-color: rgba(191, 191, 191, 0.15);
}

.caption {
  font-size: 18px;
  font-weight: 500;
}

.option {
  width: 33%;
  display: inline-block;
}
</style>
