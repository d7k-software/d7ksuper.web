<template>
  <div class="ozel-sayfa">
    <div class="vx-row">
      <div class="vx-col w-full">
        <div class="vx-row">
          <div class="vx-col w-full sm:w-1/12 pl-4">
            <div class="vx-row">
              <div class="vx-col w-full lg:w-6/12 pr-2">
                <vs-button
                  color="orange"
                  icon="icon-chevrons-left"
                  icon-pack="feather"
                  class="w-full"
                  @click="IlkEvrakaGit"
                ></vs-button>
              </div>
              <div class="vx-col w-full lg:w-6/12 pl-2">
                <vs-button
                  color="orange"
                  icon="icon-chevrons-right"
                  icon-pack="feather"
                  class="w-full"
                  @click="SonEvrakaGit"
                ></vs-button>
              </div>
            </div>
            <div class="vx-row mt-2">
              <div class="vx-col w-full lg:w-6/12 pr-2">
                <vs-button
                  color="#ff7c00"
                  icon="icon-chevron-left"
                  icon-pack="feather"
                  class="w-full"
                  @click="BirOncekiEvrakaGit"
                ></vs-button>
              </div>
              <div class="vx-col w-full lg:w-6/12 pl-2">
                <vs-button
                  color="#ff7c00"
                  icon="icon-chevron-right"
                  icon-pack="feather"
                  class="w-full"
                  @click="BirSonrakiEvrakaGit"
                >
                </vs-button>
              </div>
            </div>
          </div>
          <div class="vx-col w-full sm:w-3/12 pl-4">
            <div class="vx-row">
              <div class="vx-col w-full lg:w-2/12 pr-2 pl-1">
                <vs-button
                  color="success"
                  class="w-full"
                  style="height: 83px; padding: 0"
                  @click="yeniSiparis"
                >
                  <feather-icon icon="PlusCircleIcon"></feather-icon>
                  <br />Yeni
                </vs-button>
              </div>
              <div class="vx-col w-full lg:w-2/12 pr-2 pl-1">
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
              </div>
              <div class="vx-col w-full lg:w-2/12 pr-2 pl-1">
                <vs-button
                  color="orange"
                  class="w-full"
                  style="height: 83px; padding: 0"
                  @click="satirEkle('')"
                >
                  <feather-icon icon="PlusCircleIcon"></feather-icon>
                  <br />Satır Ekle
                </vs-button>
              </div>
              <div class="vx-col w-full lg:w-2/12 pr-2 pl-1">
                <vs-button
                  color="success"
                  class="w-full"
                  style="height: 83px; padding: 0"
                  @click="kaydet"
                >
                  <feather-icon icon="SaveIcon"></feather-icon>
                  <br />Kaydet
                </vs-button>
              </div>
              <div class="vx-col w-full lg:w-2/12 pr-2 pl-1">
                <vs-button
                  color="dark"
                  class="w-full"
                  style="height: 83px; padding: 0"
                  @click="chKodSec()"
                >
                  <feather-icon icon="PrinterIcon"></feather-icon>
                  <br />Yazdır
                </vs-button>
              </div>
              <div class="vx-col w-full lg:w-2/12 pr-2 pl-1">
                <vs-button
                  color="danger"
                  class="w-full"
                  style="height: 83px !important; padding: 0"
                  @click="EvrakSil"
                >
                  <feather-icon icon="Trash2Icon"></feather-icon>
                  <br />Sil
                </vs-button>
              </div>
            </div>
          </div>
          <div class="vx-col w-full lg:w-8/12">
            <div class="vx-row">
              <div class="vx-col w-full sm:w-2/12">
                <vs-input
                  disabled
                  label="Evrak No"
                  class="w-full"
                  v-model="ZU_TEK10E.EVRAKNO"
                />
              </div>
              <div class="vx-col w-full sm:w-2/12">
                <label> Tarih</label>
                <DxDateBox
                  type="date"
                  v-model="ZU_TEK10E.TARIH"
                  style="height: 41px"
                />
              </div>
              <div class="vx-col w-full sm:w-8/12">
                <vs-input
                  v-model="ZU_TEK10E.ACIKLAMA"
                  label="Açıklama"
                  class="w-full"
                />
              </div>
            </div>
          </div>
        </div>
        <!-- <div class="vx-row mt-3">
          <div class="vx-col w-full">
            <vs-input v-model="ZU_TEK10E.NOT1" label="Yönetici Notu" class="w-full" readonly/>
          </div>
        </div> -->
        <div class="vx-row mt-3">
          <div class="vx-col w-full">
            <DxDataGrid
              id="gridContainer"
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
              @editorPreparing="onEditorPreparing"
              style="z-index: 999 !important"
              height="75vh"
              :columns="columns"
              @option-changed="onOptionChanged"
              @context-menu-preparing="onContextMenuPreparing"
            >
              <DxStateStoring
                :enabled="true"
                type="custom"
                :custom-load="loadLayout"
                :custom-save="saveLayout"
              />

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
                <div class="vx-row" style="padding: 0px; margin: 0px">
                  <div class="w-full" style="padding: 0px; margin: 0px">
                    <vs-select
                      style="
                        padding: 0px;
                        margin: 0px;
                        z-index: 1000 !important;
                      "
                      autocomplete
                      class="w-full"
                      v-model="data.data.ACIKKAPALI"
                    >
                      <vs-select-item :value="'A'" text="A" />
                      <vs-select-item :value="'K'" text="K" />
                    </vs-select>
                  </div>
                </div>
              </template>
              <DxColumn
                :width="90"
                data-field="KOD"
                caption="Stok Kodu"
                :allow-editing="false"
              ></DxColumn>
              <DxColumn
                data-field="AD"
                caption="Stok Adı"
                :allow-editing="false"
              ></DxColumn>
              <DxColumn
                caption="Tedarikçi"
                cell-template="chTemplate"
                :width="300"
                cssClass="ColumnsColor"
              />
              <template #chTemplate="{ data }">
                <div class="vx-row" style="padding: 0px; margin: 0px">
                  <div class="w-full" style="padding: 0px; margin: 0px">
                    <v-select
                      class="w-full"
                      label="KOD"
                      :filterable="false"
                      :options="cariler"
                      :reduce="(cari) => cari.KOD"
                      v-model="data.data.CH_KODU"
                      :getOptionLabel="(cari) => cari.KOD"
                      @input="onCariSelect(data)"
                      @search="musterionSearch"
                    >
                      <template slot="no-options">Müşteri ara..</template>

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
                </div>
              </template>
              <DxColumn
                :width="300"
                data-field="ACIKLAMA"
                caption="Açıklama"
                :allow-editing="true"
                cssClass="ColumnsColor"
              >
              </DxColumn>
              <DxColumn
                :width="100"
                data-field="SF_MIKTAR"
                caption="Miktar"
                alignment="right"
                format="#,##0.###"
                data-type="number"
                cssClass="ColumnsColor"
              ></DxColumn>
              <DxColumn
                :width="100"
                data-field="OR_FIYAT"
                caption="Fiyat"
                alignment="right"
                format="#,##0.###"
                data-type="number"
                cssClass="ColumnsColor"
              ></DxColumn>
              <DxColumn
                :width="100"
                data-field="PRICEUNIT"
                caption="Birim"
                :allow-editing="false"
                cell-template="priceTemplate"
                cssClass="ColumnsColor"
              />

              <template #priceTemplate="{ data }">
                <div class="vx-row" style="padding: 0px; margin: 0px">
                  <div class="w-full" style="padding: 0px; margin: 0px">
                    <vs-select
                      style="
                        padding: 0px;
                        margin: 0px;
                        z-index: 1000 !important;
                      "
                      autocomplete
                      class="w-full"
                      v-model="data.data.PRICEUNIT"
                    >
                      <vs-select-item
                        :key="index"
                        :value="item.KOD"
                        :text="item.KOD"
                        v-for="(item, index) in parabirimleri"
                      />
                    </vs-select>
                  </div>
                </div>
              </template>

              <DxColumn
                :width="140"
                data-field="RTESTARIH"
                caption="Teslim Tarihi"
                data-type="date"
                format="dd/MM/yyyy"
                :allow-editing="true"
                :visible="true"
                cssClass="ColumnsColor"
              />
              <DxColumn
                data-field="CHPROJENO"
                caption="Proje"
                :width="200"
                cssClass="ColumnsAutomatic"
              >
                <DxLookup
                  :data-source="projeler"
                  value-expr="EVRAKNO"
                  display-expr="ACIKLAMA"
                />
              </DxColumn>
              <DxColumn
                data-field="NOT1"
                caption="Yönetici Notu"
                :allow-editing="false"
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
                <div
                  class="vx-row"
                  style="margin: auto; width: 120px; float: left"
                >
                  <vx-tooltip
                    text="iptal"
                    style="margin-left: 5px; margin-right: 5px"
                  >
                    <vs-button
                      radius
                      size="small"
                      alignment="cener"
                      color="danger"
                      @click="satirİptal(data.data)"
                      type="filled"
                      icon-pack="feather"
                      icon="icon-trash"
                    ></vs-button>
                  </vx-tooltip>
                </div>
              </template>
            </DxDataGrid>
          </div>
        </div>

        <vs-popup
          style="z-index: 10 !important"
          class="holamundo"
          title="Stok Kartı Seçim Ekranı"
          :active.sync="popupAdd"
        >
          <div class="vx-row mt-3">
            <div class="vx-col w-full lg:w-6/12"></div>

            <div class="vx-col w-full lg:w-6/12">
              <vs-button
                color="success"
                icon-pack="feather"
                class="w-full"
                @click="popupUrunGoster"
                >Ekle
              </vs-button>
            </div>
          </div>
          <div class="vx-row mt-3">
            <div class="vx-col w-full">
              <vs-input
                class="w-full"
                label="Ürün Ara"
                v-model="urunsearchInput"
              />
            </div>
          </div>
          <div class="vx-row mt-3">
            <div class="vx-col w-full">
              <DxDataGrid
                id="gridContainer"
                :data-source="urunler"
                :show-borders="true"
                :show-row-lines="true"
                :remote-operations="false"
                :column-min-width="80"
                :word-wrap-enabled="true"
                :row-alternation-enabled="true"
                :allow-column-resizing="true"
                :column-auto-width="true"
                column-resizing-mode="widget"
                @selection-changed="onSelectionChanged"
                height="65vh"
              >
                <DxEditing
                  :allow-updating="false"
                  :allow-adding="false"
                  :allow-deleting="false"
                  mode="cell"
                />
                <DxSelection
                  mode="multiple"
                  :allowSelectAll="true"
                  :width="40"
                />
                <DxPaging :enabled="true" />
                <DxHeaderFilter :visible="false" />
                <DxFilterRow :visible="true" />
                <DxPager
                  :show-page-size-selector="true"
                  :allowed-page-sizes="pageSizes"
                  :show-info="true"
                />
                <DxColumn data-field="ID" caption="ID" :visible="false" />

                <DxColumnFixing :enabled="true" />
                <DxColumn
                  :width="80"
                  data-field="PICTURE"
                  caption="Resim"
                  :allow-editing="false"
                  cellTemplate="pictureTemplate"
                  :visible="true"
                ></DxColumn>
                <template #pictureTemplate="{ data }">
                  <div class="vx-row">
                    <div class="vx-col w-full">
                      <!-- :src="data.data.PICTURE" -->
                      <img
                        :src="getImageUrl(data.data.PICTURE)"
                        style="height: 50px; float: center"
                        @error="setDefaultIcon"
                        @click="viewImage(data.data.PICTURE)"
                      />
                    </div>
                  </div>
                </template>

                <DxColumn
                  cssClass="ColumnsColor"
                  :width="110"
                  data-field="KOD"
                  caption="Kod"
                  alignment="right"
                >
                </DxColumn>

                <DxColumn data-field="AD" caption="Ad" :allow-editing="false" />

                <DxColumn
                  :width="90"
                  data-field="IUNIT"
                  :allow-editing="false"
                  caption="Birim"
                ></DxColumn>

                <DxColumn
                  :width="90"
                  data-field="GK_1_AD"
                  :allow-editing="false"
                  caption="GK1"
                ></DxColumn>
                <DxColumn
                  :width="90"
                  data-field="GK_2_AD"
                  :allow-editing="false"
                  caption="GK2"
                ></DxColumn>
              </DxDataGrid>
            </div>
          </div>
        </vs-popup>

        <vs-popup
          style="z-index: 100 !important"
          class="holamundo"
          title="Ürün Resmi"
          height="auto"
          :active.sync="popupImage"
        >
          <div class="vx-row">
            <div class="vx-col sm:w-3/12 w-full"></div>
            <div class="vx-col sm:w-6/12 w-full flex justify-center">
              <img
                :src="getImageUrl(Image)"
                @error="setDefaultIcon"
                style="height: auto; max-height: 600px"
              />
            </div>
            <div class="vx-col sm:w-3/12 w-full"></div>
          </div>
        </vs-popup>
        <vs-popup
          style="z-index: 10 !important"
          class="fullscreen"
          title="Talepler"
          :active.sync="talepPopup"
        >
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
                >Seçilen Talepleri Ekle
              </vs-button>
            </div>
          </div>
          <div class="wx-row mt-3">
            <div class="vx-col w-full">
              <DxDataGrid
                :data-source="talepSource"
                height="65vh"
                :show-borders="true"
                :show-row-lines="true"
                :row-alternation-enabled="true"
                :allow-column-reordering="true"
                :allow-column-resizing="true"
                :column-auto-width="true"
                :remote-operations="false"
                column-resizing-mode="widget"
                :column-min-width="50"
                @selection-changed="taleponSelectionChanged"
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
                <DxSelection
                  mode="multiple"
                  :allowSelectAll="true"
                  :width="40"
                />

                <DxColumn
                  data-field="TEKLIF_SAYISI"
                  caption="Teklif Sayısı"
                  :allow-editing="false"
                  cssClass="ColumnsRed"
                />
                <DxColumn
                  data-field="EVRAKNO"
                  caption="Evrak No"
                  :allow-editing="false"
                  :group-index="0"
                  sort-order="desc"
                  :show-when-grouped="false"
                  :allow-grouping="true"
                />
                <DxColumn
                  data-field="PROJEACIKLAMA"
                  caption="Proje"
                  :allow-editing="false"
                />
                <DxColumn
                  :width="120"
                  data-field="TARIH"
                  caption="Tarih"
                  data-type="date"
                  format="dd/MM/yyyy"
                  :visible="true"
                />
                <DxColumn
                  data-field="GK_1_AD"
                  caption="Grup Kodu 1"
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

                <DxColumn
                  data-field="KOD"
                  caption="Kod"
                  :allow-editing="false"
                />
                <DxColumn data-field="AD" caption="Ad" :allow-editing="false" />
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
                  :width="120"
                  data-field="RTALEPEDILENTESTARIH"
                  caption="Teslim Tarihi"
                  data-type="date"
                  format="dd/MM/yyyy"
                  :visible="true"
                />
                <DxColumn
                  data-field="ACIKLAMA"
                  caption="Açıklama"
                  :allow-editing="false"
                />
                <DxColumn
                  data-field="ARTNO"
                  caption="Talep No"
                  :allow-editing="false"
                  :visible="false"
                />
              </DxDataGrid>
            </div>
          </div>
        </vs-popup>

        <vs-popup
          class="holamundo"
          title="Cari Seç"
          height="auto"
          :active.sync="chKodPop"
        >
          <div class="vx-row">
            <div class="vx-col w-full">
              <vs-select autocomplete class="w-full" v-model="selectChkod">
                <vs-select-item
                  :key="index"
                  :value="item.KOD"
                  :text="item.KOD + ' - ' + item.AD + ' - ' + item.EMAIL"
                  v-for="(item, index) in chKods"
                />
              </vs-select>
            </div>
          </div>
          <div class="vx-row mt-6" style="height: 25vh">
            <div class="vx-col sm:w-6/12 w-full"></div>
            <div class="vx-col sm:w-3/12 w-full">
              <vs-button color="success" class="w-full" @click="emailGonder()">
                Email Gönder
              </vs-button>
            </div>
            <div class="vx-col sm:w-3/12 w-full">
              <vs-button color="dark" class="w-full" @click="pdfYazdir()">
                Yazdır
              </vs-button>
            </div>
          </div>
        </vs-popup>
      </div>
    </div>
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
import axios from "axios";
import contextMenu from "../ui-elements/MixingMenu";
var emitter = require("tiny-emitter/instance");
export default {
  props: ["url", "comp"],
  mixins: [contextMenu],
  components: {
    axios,
    DxList,
    DxDataGrid,
    DxCheckBox,
    DxPopup,
    GrupPopup,
    DxScrollView,
    DxGroupPanel,
    DxGrouping,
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
  },
  data() {
    const today = new Date();
    today.setDate(today.getDate() + 3);
    return {
      dataSource: new DataSource({
        store: new ArrayStore({
          data: null,
          key: "ID",
        }),
      }),
      pageSizes: [20, 50, 100, 500],
      cariler: [],
      ZU_TEK10E: {
        EVRAKNO: "",
        TARIH: moment(new Date()).format("YYYY/MM/DD"),
        ACIKLAMA: "",
      },
      kriterDateFormat: { year: "4-digit", month: "narrow", day: "2-digit" },
      selectCari: null,
      selectRow: null,
      cariPop: false,
      popupAdd: false,

      urunsearchInput: "",
      rowCount: 0,
      selectedRows: [],
      urunler: new DataSource({
        store: new ArrayStore({
          data: null,
          key: "ID",
        }),
      }),
      Image: "",
      popupImage: false,
      dateEditorOptions: {
        min: today,
      },
      talepSource: new DataSource({
        store: new ArrayStore({
          data: null,
          key: "ID",
        }),
      }),
      seciliTalepler: [],
      talepPopup: false,
      parabirimleri: [],
      chKods: [],
      selectChkod: null,
      chKodPop: false,
      projeler: [],
      columns: [],
    };
  },
  watch: {
    urunsearchInput(newVal) {
      if (newVal.length > 3) {
        this.urunsearch(newVal);
        //this.urunsearchInput = "";
      }
    },
  },
  created() {
    this.getParaBirimleri();
    this.getProjeler();
    //   this.initTable();
    var self = this;
    emitter.on("SatinalmaTeklif", function (evrakno) {
      self.EvrakYukle(evrakno, "");
    });
  },
  methods: {
    async emailGonder() {
      var cari = this.chKods.filter((s) => s.KOD == this.selectChkod);
      if (cari != null) {
        if (cari.length > 0) {
          var email = cari[0].EMAIL;
          if (email == "") {
            this.$vs.dialog({
              title: "Hata",
              text: "Email Adresi Boş Olamaz..",
              color: "danger",
              acceptText: "Tamam",
            });
            return;
          }
        }
      }

      this.$vs.dialog({
        type: "confirm",
        color: "success",
        title: `Talep Formu`,
        text: "Talep Formunu Müşteri Mail Adresine İletmek İstediğinize Emin misiniz ?",
        acceptText: "Evet",
        cancelText: "İptal",
        accept: async () => {
          var request = {
            expireDay: 3, // teklif toplama gün süresi
            targetModule: "TeklifToplama",
            subject: "Yeni Teklif Talebi",
            description:
              "Firmamız tarafından satın alınacak ürünler için sizden fiyat teklifi talep edilmektedir. Aşağıdaki butona tıklayarak açılan form üzerinden teklifinizi bize iletebilirsiniz.",
            email: cari[0].EMAIL,
            platform: "D7K",
            evrakNo: this.ZU_TEK10E.EVRAKNO,
          };

          this.$vs.loading();
          await this.$http
            .post("DynamicLink/Create", request)
            .then(async (response) => {
              this.$vs.loading.close();
              if (response.status == 200) {
                this.chKodPop = false;
                this.$vs.notify({
                  title: "Başarılı",
                  text: "Talep başarıyla iletildi..",
                  color: "success",
                });
              }
            })
            .catch((response) => {
              this.$vs.loading.close();
              this.$vs.dialog({
                title: "Hata",
                text: response.message,
                color: "danger",
                acceptText: "Tamam",
              });
            });
        },
      });
    },
    async onOptionChanged(e) {
      const keysToTrack = [
        "columns",
        "grouping",
        "sorting",
        "paging",
        "filterValue",
        "columnChooser",
        "columnFixing",
      ];

      if (keysToTrack.includes(e.name)) {
        // DevExtreme grid objesine erişip state al:
        const grid = e.component;
        const state = grid.state();
        await this.saveLayout(state);
      }
    },
    async saveLayout(state) {
      const json = JSON.stringify(state);
      var user = JSON.parse(localStorage.getItem("UserData"));

      const request = {
        userId: user.id,
        componentKey: this.comp.key,
        settingText: json,
      };

      await this.$http.post("v1/UserSetting/AddSettingByComponent", request);
    },
    async loadLayout() {
      const response = await this.$http.get(
        `v1/UserSetting/GetSettingByComponentKey?componentKey=${this.comp.key}`
      );
      const json = response.data.data.settingText;
      if (!json) return null;

      const parsedState = JSON.parse(json);
      return parsedState;
    },
    async getProjeler() {
      this.kriterler1 = {
        queryKey: "ProjeTanimlariGetirAktifler" /* Proje sorgu getir sorgusu */,
      };
      this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then((res) => {
          this.projeler = JSON.parse(res.data.data.dataJson);
          loading(false);
        });
    },
    async chKodSec() {
      const satirlar = this.dataSource.store()._array;

      // Hiç satır yoksa uyarı ver
      if (!satirlar || satirlar.length === 0) {
        this.$vs.notify({
          color: "warning",
          title: "Uyarı",
          text: "Yazdıracak teklif bulunamadı...",
          position: "top-center",
        });
        return;
      }

      this.chKods = [];
      this.selectChkod = null;

      for (let i = 0; i < satirlar.length; i++) {
        const kod = satirlar[i].CH_KODU && satirlar[i].CH_KODU.trim();
        const ad = satirlar[i].CH_AD && satirlar[i].CH_AD.trim();
        const email = satirlar[i].CH_EMAIL && satirlar[i].CH_EMAIL.trim();

        // Hem kod hem ad dolu olacak ve chKods içinde daha önce eklenmemiş olacak
        if (kod && ad) {
          const zatenVar = this.chKods.some(
            (x) => x.KOD === kod && x.AD === ad
          );
          if (!zatenVar) {
            this.chKods.push({
              KOD: kod,
              AD: ad,
              EMAIL: email,
            });
          }
        }
      }
      // Popup aç
      this.chKodPop = true;
    },
    async pdfYazdir() {
      if (this.ZU_TEK10E.EVRAKNO == null || this.ZU_TEK10E.EVRAKNO == "") {
        this.$vs.notify({
          color: "warning",
          title: "Uyarı",
          text: "Evrak Numarası Bulunamadı.. Kayıtlı Evrak Olmasına Dikkat Ediniz..",
          position: "top-center",
        });
        return;
      }
      if (this.selectChkod == null || this.selectChkod == "") {
        this.$vs.notify({
          color: "warning",
          title: "Uyarı",
          text: "Lütfen Cari Seçimi Yapınız...!",
          position: "top-center",
        });
        return;
      }
      try {
        this.$vs.loading();
        var jsonmodel = {
          FORMNO: "TEKLF-001",
          EVRAKNO: this.ZU_TEK10E.EVRAKNO,
          CH_KODU: this.selectChkod,
        };
        var request = {
          FunctionName: "d7kRun",
          MacroName: "D7KSUP007",
          JsonParams: JSON.stringify(jsonmodel),
          MacroKey: "SatinalmaTeklif_PDF_Form_Calistir",
        };
        await this.$http
          .post("Com/RunMacroWithAuth", request)
          .then((response) => {
            if (response.data.succeeded == false) {
              this.$vs.loading.close();
              this.$vs.dialog({
                color: "danger",
                title: "Hata",
                text: response.data.message,
                acceptText: "Kapat",
                accept: null,
              });

              return;
            } else {
              this.$vs.loading.close();
              var cevap = JSON.parse(response.data.data);
              this.chKodPop = false;
              this.pdfView(cevap.data);
            }
          });
      } catch {
        this.$vs.loading.close();
        this.$vs.dialog({
          color: "danger",
          title: "Hata",
          text: "bir sorun oluştu lütfen tekrar deneyin.!",
          acceptText: "Kapat",
          accept: null,
        });
      }
    },
    async pdfView(fileName) {
      try {
        var token = localStorage.getItem("UserToken");
        const config = {
          method: "get",
          url:
            "https://api.d7ksuper.com/api/Document/GetName?fileName=" +
            fileName, // API endpoint URL
          responseType: "blob", // Dosyanın Blob olarak işlenmesini sağlar
          headers: {
            Authorization: "Bearer " + token, // Token burada ekleniyor
          },
        };
        this.$vs.loading();
        axios(config)
          .then((response) => {
            //const fileURL = window.URL.createObjectURL(new Blob([response.data]));
            const fileURL = window.URL.createObjectURL(
              new Blob([response.data], { type: "application/pdf" })
            );
            const fileLink = document.createElement("a");
            fileLink.href = fileURL;
            fileLink.setAttribute("target", "_blank"); // Yeni sekmede açılır

            //fileLink.setAttribute("download", this.fileName);
            fileLink.click();
            this.$vs.loading.close();
            this.fileName = "";
          })
          .catch((error) => {
            this.$vs.loading.close();
            console.error("Error downloading the file:", error);
          });
      } catch (e) {
        this.$vs.loading.close();
        console.error("Error downloading the file:", e);
      }
    },
    async talepler() {
      this.$vs.loading();
      this.talepSource = new DataSource({
        store: new ArrayStore({
          data: null,
          key: "ID",
        }),
      });
      var kriterler1 = {
        queryKey: "Stok46TalepListesiTeklifEkrani",
      };
      await this.$http
        .post("v1/Dynamic/GetQueryReplaceData", kriterler1)
        .then((response) => {
          var degerT = JSON.parse(response.data.data.dataJson);
          degerT.forEach((or) => {
            this.talepSource
              .store()
              .insert(or)
              .then(() => this.talepSource.reload());
          });
          this.$vs.loading.close();
          this.talepPopup = true;
        });
    },
    // Talepleri eklediğimiz yer
    async secilenleriEkle() {
      var satirlar = this.seciliTalepler;

      for (var i = 0; i < satirlar.length; i++) {
        var or = satirlar[i];

        if (or.ORT_GUN == 0) {
          or.ORT_GUN = 3;
        }

        await this.dataSource.store().insert({
          EVRAKNO: "",
          ACIKKAPALI: "A",
          KOD: or.KOD,
          AD: or.AD,
          SF_MIKTAR: or.BAKIYE,
          OR_FIYAT: 0,
          RTESTARIH: or.RTALEPEDILENTESTARIH,
          PRICEUNIT: "TL",
          ACIKLAMA: or.ACIKLAMA,
          TRNUM: "",
          SRNUM: "",
          CH_KODU: "",
          CH_AD: "",
          STOK47T_ARTNO: or.ARTNO,
          CHPROJENO: or.CHPROJENO,
        });
      }

      this.dataSource.reload();
      this.seciliTalepler = [];
      this.talepPopup = false;
    },
    taleponSelectionChanged({ selectedRowKeys, selectedRowsData }) {
      this.seciliTalepler = selectedRowsData;
    },
    //
    async chSec(row) {
      this.selectCari = null;
      this.selectRow = row;
      this.cariPop = true;
    },
    async cariSec() {
      if (this.selectCari != null) {
        this.selectRow.CH_KODU = this.selectCari.KOD;
        this.selectRow.PRICEUNIT = this.selectCari.PRICEUNIT;
        this.cariPop = false;
      } else {
        this.$vs.notify({
          title: "Hata",
          text: "Cari Seçim Boş Olamaz..!",
          color: "danger",
          position: "top-center",
        });
        return;
      }
    },
    //Tarih önceki günleri engelleme
    onEditorPreparing(e) {
      if (
        e.parentType === "dataRow" &&
        e.dataField === "RTALEPEDILENTESTARIH"
      ) {
        const today = new Date();
        const minDate = new Date(today);

        if (e.row.data.ORT_GUN == 0) {
          e.row.data.ORT_GUN = 3;
        }

        minDate.setDate(today.getDate() + e.row.data.ORT_GUN);

        e.editorOptions.min = minDate;
      }
    },
    async viewImage(image) {
      this.popupImage = true;
      this.Image = image;
    },
    async onSelectionChanged(e) {
      this.selectedRows = e.selectedRowsData;
    },
    async listeyeDon() {
      this.urunsearchInput = "";
      this.urunler = new DataSource({
        store: new ArrayStore({
          data: null,
          key: "ID",
        }),
      });
    },
    async okutulanlarGoster() {
      this.urunler = new DataSource({
        store: new ArrayStore({
          data: null,
          key: "ID",
        }),
      });

      this.selectedRows.forEach((or) => {
        this.urunler
          .store()
          .insert(or)
          .then(() => this.urunler.reload());
      });
    },
    async satirEkle() {
      this.urunler = new DataSource({
        store: new ArrayStore({
          data: null,
          key: "ID",
        }),
      });
      this.urunsearchInput = "";
      this.selectedRows = [];

      this.popupAdd = true;
    },
    getImageUrl(imagePath) {
      const timestamp = new Date().getTime(); // Zaman damgası
      return `${imagePath}?t=${timestamp}`;
    },
    setDefaultIcon(event) {
      event.target.src = "https://link.d7ksuper.com/linkal/noimage.png"; // Varsayılan ikon yolu burada
    },
    //
    async satirİptal(satir) {
      this.$vs.dialog({
        type: "confirm",
        color: "danger",
        title: `Satır Sil`,
        text: "Silmek istediğinizden eminmisiniz.",
        acceptText: "Sil",
        cancelText: "Vazgeç",
        accept: async () => {
          this.dataSource.store().remove(satir.ID);
          this.dataSource.reload();
        },
      });
    },
    popupAc(popupBaslik, popupTablo, popupEvrakNo, popupVeriler) {
      this.aktifPopupBaslik = popupBaslik;
      this.aktifPopupTablo = popupTablo;
      this.aktifPopupEvrakNo = popupEvrakNo;
      this.aktifPopupVeriler = JSON.parse(JSON.stringify(popupVeriler));
      this.aktifPopupAc = true;
    },
    veridegisimi(tablonunAdi, kosulu, verileri, basariDurumu) {
      //grup popupdan sana gelen cevap
      if (basariDurumu == true) {
        if (kosulu == "DEPT") {
          this.talepEdenBolum = verileri;
        } else if (kosulu == "S47GK1") {
          this.talepCinsi = verileri;
        } else if (kosulu == "S47GK2") {
          this.satinAlmaSorumlu = verileri;
        } else if (kosulu == "S47GK3") {
          this.satinAlmaTalebi = verileri;
        }
      }
    },
    urunsearch(search) {
      this.urunler = new DataSource({
        store: new ArrayStore({
          data: null,
          key: "ID",
        }),
      });
      this.$vs.loading();
      this.kriterler1 = {
        metin1: search,
        queryKey: "UrunkodAdSource",
      };
      this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then((res) => {
          this.$vs.loading.close();
          var satirlar = JSON.parse(res.data.data.dataJson);
          var list = [];
          for (var i = 0; i < satirlar.length; i++) {
            var satir = {
              ID: i,
              KDV: satirlar[i].KDV || 0,
              KOD: satirlar[i].KOD,
              PICTURE: satirlar[i].PICTURE,
              KOD2: satirlar[i].KOD2,
              AD: satirlar[i].AD,
              AD2: satirlar[i].AD2,
              SON_KUL: satirlar[i].SON_KUL,
              IUNIT: satirlar[i].IUNIT,
              GK_1_AD: satirlar[i].GK_1_AD,
              GK_2_AD: satirlar[i].GK_2_AD,
              GK_3_AD: satirlar[i].GK_3_AD,
              GK_4_AD: satirlar[i].GK_4_AD,
              GK_5_AD: satirlar[i].GK_5_AD,
              ORT_GUN: satirlar[i].ORT_GUN,
              CHPROJENO: "",
            };
            list.push(satir);
          }

          this.urunler = new DataSource({
            store: new ArrayStore({
              data: list,
            }),
          });
        });
    },
    /* bu alan değişecek makrodan tekrardan evrak oluşsun mu yoksa oluşmasın mı  */
    async yeniSiparis() {
      this.EkranTemizle();
    },
    async kaydet() {
      if (this.ZU_TEK10E.TARIH == "") {
        this.$vs.notify({
          title: "Hata",
          text: "Tarih Boş Olamaz..!",
          color: "danger",
          position: "top-center",
        });
        return;
      }
      var satirlar = this.dataSource.store()._array;
      const req = [];
      satirlar.forEach((or) => {
        const reqItem = {
          EVRAKNO: or.EVRAKNO,
          TRNUM: or.TRNUM,
          SRNUM: or.SRNUM,
          STOK00_KOD: or.KOD,
          CH_KODU: or.CH_KODU,
          STOK47T_ARTNO: or.STOK47T_ARTNO,
          SF_MIKTAR: or.SF_MIKTAR,
          ACIKLAMA: or.ACIKLAMA,
          RTESTARIH: or.RTESTARIH,
          OR_FIYAT: or.OR_FIYAT,
          PRICEUNIT: or.PRICEUNIT,
          ACIKKAPALI: or.ACIKKAPALI,
          AD: or.AD,
          CHPROJENO: or.CHPROJENO,
        };
        req.push(reqItem);
      });

      var jsonmodel = {
        EVRAKNO: this.ZU_TEK10E.EVRAKNO,
        TARIH: moment(this.ZU_TEK10E.TARIH).format("YYYY/MM/DD"),
        ACIKLAMA: this.ZU_TEK10E.ACIKLAMA,
        SATIRLAR: req,
      };
      var jsonconvert = JSON.stringify(jsonmodel);
      var request = {
        FunctionName: "d7kRun",
        MacroName: "D7KSUP007",
        JsonParams: jsonconvert,
        MacroKey: "TeklifModuluOlustur",
      };

      this.$vs.loading();
      await this.$http
        .post("Com/RunMacroWithAuth", request)
        .then(async (response0) => {
          var response = JSON.parse(response0.data.data);
          if (response.result == true) {
            this.EvrakYukle(response.data, "");
            this.$vs.loading.close();
            this.$vs.notify({
              color: "success",
              title: "Başarılı..",
              text: "İşlem Başarılı..",
            });
          } else {
            this.$vs.loading.close();
            this.$vs.dialog({
              color: "danger",
              title: "Hata..",
              text: response.message,
              acceptText: "Tamam",
            });
          }
        })
        .catch((response) => {
          this.$vs.loading.close();
          this.$vs.dialog({
            title: "Hata",
            text: response.message,
            color: "danger",
            acceptText: "Tamam",
          });
        });
    },
    async EvrakSil(deger) {
      if (this.ZU_TEK10E != null) {
        if (this.ZU_TEK10E.EVRAKNO == "" || this.ZU_TEK10E.EVRAKNO == null) {
          notify("Lütfen Evrak Seçiniz.!", "error", 2000);
          return;
        }
      }
      this.$vs.dialog({
        type: "confirm",
        color: "danger",
        title: `Evrak Sil`,
        text: "Silmek istediğinizden eminmisiniz.",
        acceptText: "Sil",
        cancelText: "Vazgeç",
        accept: async () => {
          var JsonParams = {
            ModulName: "ZU_TEK10",
            DocNo: this.ZU_TEK10E.EVRAKNO,
          };
          var jsonconvert = JSON.stringify(JsonParams);
          var request = {
            FunctionName: "d7kRun",
            MacroName: "D7KSUP007",
            JsonParams: jsonconvert,
            MacroKey: "EvrakSil",
          };
          this.$vs.loading();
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
                this.$vs.loading.close();
                this.EkranTemizle();
              } else {
                this.$vs.loading.close();
                this.$vs.notify({
                  title: "Hata",
                  text:
                    "İşlem Hatalı Lütfen Tekrar Deneyiniz !!" +
                    response.message,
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
                text:
                  "İşlem Hatalı Lütfen Tekrar Deneyiniz !" + response.message,
                color: "danger",
                position: "top-center",
              });
            });
        },
      });
    },
    async EkranTemizle() {
      this.ZU_TEK10E.EVRAKNO = "";
      this.ZU_TEK10E.ACIKLAMA = "";
      this.ZU_TEK10E.TARIH = moment(new Date()).format("YYYY/MM/DD");
      emitter.emit("EvrakDocumentNo", this.ZU_TEK10E.EVRAKNO);
      this.dataSource = new DataSource({
        store: new ArrayStore({
          data: null,
          key: "ID",
        }),
      });
    },
    async IlkEvrakaGit() {
      this.EvrakYukle("", "ilkevrak");
    },
    async SonEvrakaGit() {
      this.EvrakYukle("", "sonevrak");
    },
    async BirOncekiEvrakaGit() {
      var evrakno = this.ZU_TEK10E.EVRAKNO;
      if (this.ZU_TEK10E.EVRAKNO == "") {
        evrakno = this.oncekievrakno;
      }
      this.EvrakYukle(evrakno, "bironceki");
    },
    async BirSonrakiEvrakaGit() {
      var evrakno = this.ZU_TEK10E.EVRAKNO;
      if (this.ZU_TEK10E.EVRAKNO == "") {
        evrakno = this.oncekievrakno;
      }
      this.EvrakYukle(evrakno, "birsonraki");
    },
    async EvrakYukle(evrakno, islem) {
      this.$vs.loading();
      this.EkranTemizle();
      this.dataSource = new DataSource({
        store: new ArrayStore({
          data: null,
          key: "ID",
        }),
      });

      if (islem == "sonevrak") {
        this.kriterler1 = {
          metin1: "ZU_TEK10E",
          queryKey: "SonEvrakNoGetir",
        };
        var response = await this.$http.post(
          "v1/Dynamic/GetQueryReplaceData",
          this.kriterler1
        );
        var deger = JSON.parse(response.data.data.dataJson);
        if (deger.length > 0) {
          this.ZU_TEK10E.EVRAKNO = (
            "          " + deger[0].EVRAKNO.trim()
          ).substr(-10);
        }
      } else if (islem == "ilkevrak") {
        this.kriterler1 = {
          metin1: "ZU_TEK10E",
          queryKey: "IlkEvrakNoGetir",
        };
        var response = await this.$http.post(
          "v1/Dynamic/GetQueryReplaceData",
          this.kriterler1
        );
        var deger = JSON.parse(response.data.data.dataJson);
        if (deger.length > 0) {
          this.ZU_TEK10E.EVRAKNO = (
            "          " + deger[0].EVRAKNO.trim()
          ).substr(-10);
        }
      } else if (islem == "bironceki") {
        this.kriterler1 = {
          metin1: "ZU_TEK10E WHERE",
          metin2: evrakno,
          queryKey: "BirOncekiEvrakNoGetir",
        };
        var response = await this.$http.post(
          "v1/Dynamic/GetQueryReplaceData",
          this.kriterler1
        );
        var deger = JSON.parse(response.data.data.dataJson);
        if (deger.length > 0) {
          this.ZU_TEK10E.EVRAKNO = (
            "          " + deger[0].EVRAKNO.trim()
          ).substr(-10);
        }
      } else if (islem == "birsonraki") {
        this.kriterler1 = {
          metin1: "ZU_TEK10E WHERE",
          metin2: evrakno,
          queryKey: "BirSonrakiEvrakNoGetir",
        };
        var response = await this.$http.post(
          "v1/Dynamic/GetQueryReplaceData",
          this.kriterler1
        );
        var deger = JSON.parse(response.data.data.dataJson);
        if (deger.length > 0) {
          this.ZU_TEK10E.EVRAKNO = (
            "          " + deger[0].EVRAKNO.trim()
          ).substr(-10);
        }
      } else if (islem == "") {
        this.ZU_TEK10E.EVRAKNO = ("          " + evrakno).substr(-10);
      }

      if (evrakno != "" && this.ZU_TEK10E.EVRAKNO == "") {
        this.ZU_TEK10E.EVRAKNO = evrakno;
      }

      if (this.ZU_TEK10E.EVRAKNO != "") {
        this.kriterler1 = {
          metin1: this.ZU_TEK10E.EVRAKNO,
          queryKey: "TeklifModuluEvrakBilgileri",
        };
        var response = await this.$http
          .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
          .then(async (response) => {
            this.$vs.loading.close();
            if (response.status == 200) {
              var degerE = JSON.parse(response.data.data.dataJson);

              this.ZU_TEK10E.ACIKLAMA = degerE[0].ACIKLAMA;
              this.ZU_TEK10E.TARIH = degerE[0].TARIH;
              this.ZU_TEK10E.EVRAKNO = degerE[0].EVRAKNO;
              this.ZU_TEK10E.NOT1 = degerE[0].NOT1;

              this.kriterler1 = {
                metin1: this.ZU_TEK10E.EVRAKNO,
                queryKey: "TeklifModuluSatirBilgileri",
              };
              await this.$http
                .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
                .then((resX) => {
                  var degerT = JSON.parse(resX.data.data.dataJson);

                  degerT.forEach((or) => {
                    if (
                      (or.CH_AD || "").trim() !== "" &&
                      (or.CH_KODU || "").trim() !== ""
                    ) {
                      const trimmedKodu = or.CH_KODU.trim();

                      const zatenVar = this.cariler.some(
                        (c) => (c.KOD || "").trim() === trimmedKodu
                      );

                      if (!zatenVar) {
                        const cari = {
                          KOD: trimmedKodu,
                          AD: or.CH_AD.trim(),
                          PRICEUNIT: or.PRICEUNIT,
                        };

                        this.cariler.push(cari);
                      }
                    }

                    this.dataSource
                      .store()
                      .insert(or)
                      .then(() => this.dataSource.reload());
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

              emitter.emit("EvrakDocumentNo", this.ZU_TEK10E.EVRAKNO);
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

      this.$vs.loading.close();
    },
    disabledStartDate(date) {
      const today = new Date();
      today.setHours(0, 0, 0, 0);

      return (
        date < today || date < new Date(today.getTime() + 15 * 24 * 3600 * 1000)
      );
    },
    async popupUrunGoster() {
      var satirlar = this.selectedRows;

      for (var i = 0; i < satirlar.length; i++) {
        var or = satirlar[i];

        if (or.ORT_GUN == 0) {
          or.ORT_GUN = 3;
        }

        const newDate = this.addDays(new Date(), or.ORT_GUN);
        this.today = newDate;

        this.dataSource.store().insert({
          EVRAKNO: "",
          ACIKKAPALI: "A",
          KOD: or.KOD,
          AD: or.AD,
          SF_MIKTAR: 0,
          OR_FIYAT: 0,
          RTESTARIH: this.formatDate(newDate),
          PRICEUNIT: "TL",
          ACIKLAMA: "",
          ORT_GUN: or.ORT_GUN,
          TRNUM: "",
          SRNUM: "",
          CH_KODU: "",
          CH_AD: "",
          STOK47T_ARTNO: "",
          CHPROJENO: "",
        });
      }

      this.dataSource.reload();
      this.selectedRows = [];
      this.popupAdd = false;
    },
    onCariSelect(row) {
      const secilen = this.cariler.find((c) => c.KOD === row.data.CH_KODU);

      if (secilen) {
        row.data.CH_AD = secilen.AD;
        row.data.PRICEUNIT = secilen.PRICEUNIT;
      } else {
        row.data.CH_AD = null;
        row.data.PRICEUNIT = null;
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
          const gelenler = JSON.parse(res.data.data.dataJson);

          if (Array.isArray(gelenler)) {
            gelenler.forEach((yeni) => {
              const zatenVar = vm.cariler.some(
                (mevcut) =>
                  (mevcut.KOD || "").trim() === (yeni.KOD || "").trim()
              );

              if (!zatenVar) {
                vm.cariler.push(yeni);
              }
            });
          }

          loading(false);
        });
    },
    formatDate(newDate) {
      return moment(newDate).format("YYYY/MM/DD");
    },
    addDays(date, days) {
      const result = new Date(date);
      result.setDate(result.getDate() + days);
      return result;
    },
    async getParaBirimleri() {
      this.kriterler1 = {
        queryKey: "ParaBirimleriniGetir",
      };
      var response = await this.$http.post(
        "v1/Dynamic/GetQueryReplaceData",
        this.kriterler1
      );

      this.parabirimleri = JSON.parse(response.data.data.dataJson);
    },

    //

    async initTable() {
      try {
        var settings = await this.$http.get(
          "v1/UserSetting/GetSettingByComponentKey?componentKey=" +
            this.comp.key
        );
        var columsData = settings.data.data.settingText;
        if (columsData != "") {
          this.columns = eval(columsData);
        }
      } catch (error) {}
    },
  },
};
</script>
<style>
/* .ColumnsColor {
  background-color: aliceblue;
  z-index: 10 !important;
}
.ColumnsRed {
  background-color: aliceblue;
}

.dx-datagrid-rowsview .dx-row td:has(.vselect-wrapper) {
  overflow: visible !important;
  z-index: 10 !important;
}
 
.dx-datagrid-rowsview .dx-row td {
  overflow: visible !important;
  z-index: 10 !important;
}

.vs__dropdown-menu {
  min-height: 200px !important;
  overflow-y: auto !important;
  z-index: 100 !important;
}

ul.vs__dropdown-menu > li {
  box-sizing: border-box;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  z-index: 99999 !important;
} */
.ozel-sayfa .ColumnsColor {
  background-color: aliceblue;
  z-index: 10 !important;
}

.ozel-sayfa .ColumnsRed {
  background-color: aliceblue;
}

.ozel-sayfa .dx-datagrid-rowsview .dx-row td:has(.vselect-wrapper) {
  overflow: visible !important;
  z-index: 10 !important;
}

.ozel-sayfa .dx-datagrid-rowsview .dx-row td {
  overflow: visible !important;
  z-index: 10 !important;
}

.ozel-sayfa .vs__dropdown-menu {
  min-height: 200px !important;
  overflow-y: auto !important;
  z-index: 100 !important;
}

.ozel-sayfa ul.vs__dropdown-menu > li {
  box-sizing: border-box;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  z-index: 99999 !important;
}
</style>
