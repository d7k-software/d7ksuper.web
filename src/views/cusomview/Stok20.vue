<template>
  <div id="stok20-page">
    <div class="stok20-align-block">
    <div class="vx-row stok20-top-row">
      <div class="vx-col w-full lg:w-1/12">
        <div class="vx-row">
          <div class="vx-col w-full lg:w-6/12" style="padding-left: 3px; padding-right: 3px">
            <vs-button
              color="orange"
              icon="icon-chevrons-left"
              icon-pack="feather"
              class="lg:w-full"
              @click="IlkEvrakaGit"
            ></vs-button>
          </div>
          <div class="vx-col w-full lg:w-6/12" style="padding-left: 3px; padding-right: 3px">
            <vs-button
              color="orange"
              icon="icon-chevrons-right"
              icon-pack="feather"
              class="lg:w-full"
              @click="SonEvrakaGit"
            ></vs-button>
          </div>
        </div>
        <div class="vx-row" style="margin-top: 3% !important">
          <div class="vx-col w-full lg:w-6/12" style="padding-left: 3px; padding-right: 3px">
            <vs-button
              color="#ff7c00"
              icon="icon-chevron-left"
              icon-pack="feather"
              class="lg:w-full"
              @click="BirOncekiEvrakaGit"
            ></vs-button>
          </div>
          <div class="vx-col w-full lg:w-6/12" style="padding-left: 3px; padding-right: 3px">
            <vs-button
              color="#ff7c00"
              icon="icon-chevron-right"
              icon-pack="feather"
              class="lg:w-full"
              @click="BirSonrakiEvrakaGit"
            ></vs-button>
          </div>
        </div>
      </div>
      <div class="vx-col w-full lg:w-2/12">
        <div class="vx-row" style>
          <div class="vx-col w-full lg:w-3/12" style="padding-left: 3px; padding-right: 3px">
            <vs-button
              color="success"
              class="lg:w-full"
              style="height: 83px; padding: 0"
              @click="EkranTemizle()"
            >
              <feather-icon icon="PlusCircleIcon"></feather-icon>
              <br />Yeni Evrak
            </vs-button>
          </div>
          <div class="vx-col w-full lg:w-3/12" style="padding-left: 3px; padding-right: 3px">
            <vs-button
              color="orange"
              v-if="tabIndex==0"
              class="lg:w-full"
              style="height: 83px; padding: 0"
              @click="uretimsatirEkle()"
            >
              <feather-icon icon="PlusCircleIcon"></feather-icon>
              <br />Satır Ekle
            </vs-button>
            <vs-button
              color="orange"
              v-if="tabIndex==1"
              class="lg:w-full"
              style="height: 83px; padding: 0"
              @click="imalatSatirlariEkle()"
            >
              <feather-icon icon="PlusCircleIcon"></feather-icon>
              <br />Ekle
            </vs-button>
          </div>
          <div class="vx-col w-full lg:w-3/12" style="padding-left: 3px; padding-right: 3px">
            <vs-button
              color="success"
              class="lg:w-full"
              style="height: 83px; padding: 0"
              @click="kaydet()"
            >
              <feather-icon icon="SaveIcon"></feather-icon>
              <br />Kaydet
            </vs-button>
          </div>
          <div class="vx-col w-full lg:w-3/12" style="padding-left: 3px; padding-right: 3px">
            <vs-button
              color="danger"
              class="lg:w-full"
              style="height: 83px !important; padding: 0"
              @click="EvrakSil()"
            >
              <feather-icon icon="Trash2Icon"></feather-icon>
              <br />Sil
            </vs-button>
          </div>
        </div>
      </div>
      <div class="vx-col w-full lg:w-9/12 stok20-form-col">
        <div class="stok20-form-grid">
          <div class="stok20-kriter-field stok20-kriter-field--evrak">
            <label class="kriter-label">Evrak No</label>
            <div class="stok20-evrak-row">
              <div class="kriter-input-wrap kriter-input-wrap--readonly stok20-evrak-input">
                <vs-input disabled class="w-full kriter-input" v-model="STOK20E.EVRAKNO" />
              </div>
              <vs-button
                color="success"
                icon="icon-list"
                icon-pack="feather"
                class="stok20-list-btn"
                @click="sipGetir()"
              ></vs-button>
            </div>
          </div>

          <div class="stok20-kriter-field">
            <label
              class="kriter-label"
              :class="{ 'kriter-label-error': isKriterLabelError('TARIH') }"
              >Tarih</label
            >
            <DxDateBox
              class="kriter-date-box"
              :value="bugun"
              type="date"
              v-model="STOK20E.TARIH"
              :format="kriterDateFormat"
              :show-clear-button="true"
            />
          </div>

          <div class="stok20-kriter-field">
            <label
              class="kriter-label"
              :class="{ 'kriter-label-error': isKriterLabelError('AMBCODE') }"
              >Ürün Depo</label
            >
            <div class="kriter-input-wrap kriter-select-wrap">
              <vs-select
                class="w-full kriter-select"
                autocomplete
                v-model="STOK20E.AMBCODE"
              >
                <vs-select-item
                  :key="index"
                  :value="item.KOD"
                  :text="item.AD"
                  v-for="(item, index) in urunDepolari"
                />
              </vs-select>
              <button
                v-if="hasDepoKriter(STOK20E.AMBCODE)"
                type="button"
                class="kriter-clear-btn"
                title="Temizle"
                @click="clearKriter('AMBCODE')"
              >
                ×
              </button>
            </div>
          </div>

          <div class="stok20-kriter-field">
            <label
              class="kriter-label"
              :class="{ 'kriter-label-error': isKriterLabelError('IMALATAMBCODE') }"
              >Tüketim Depo</label
            >
            <div class="kriter-input-wrap kriter-select-wrap">
              <vs-select
                class="w-full kriter-select"
                autocomplete
                v-model="STOK20E.IMALATAMBCODE"
              >
                <vs-select-item
                  :key="index"
                  :value="item.KOD"
                  :text="item.AD"
                  v-for="(item, index) in imalatDepolari"
                />
              </vs-select>
              <button
                v-if="hasDepoKriter(STOK20E.IMALATAMBCODE)"
                type="button"
                class="kriter-clear-btn"
                title="Temizle"
                @click="clearKriter('IMALATAMBCODE')"
              >
                ×
              </button>
            </div>
          </div>

          <div class="stok20-kriter-field stok20-kriter-field--h36b">
            <span class="kriter-label kriter-label--spacer" aria-hidden="true">&nbsp;</span>
            <vs-button
              color="success"
              class="w-full stok20-h36b-btn"
              @click="h36BHesapla()"
              >Ürün Ağacına Göre Yeniden Hesapla ve Stoktan Bul</vs-button
            >
          </div>
        </div>
      </div>
    </div>

    <div class="stok20-tabs-section" ref="gridWrapper">
        <vs-tabs v-model="tabIndex">
          <vs-tab label="Üretim Satırları">
            <div class="stok20-tab-grid-wrap">
                <DxDataGrid
                  id="gridContainerUretim"
                  ref="mainGridUretim"
                  :data-source="dataSource"
                  width="100%"
                  :show-borders="true"
                  :remote-operations="false"
                  column-resizing-mode="widget"
                  :column-min-width="50"
                  :row-alternation-enabled="false"
                  :allow-column-resizing="true"
                  :allow-column-reordering="true"
                  :word-wrap-enabled="false"
                  :show-row-lines="true"
                  :column-auto-width="true"
                  :height="gridHeight"
                  @context-menu-preparing="onContextMenuPreparing"
                >
                  <DxEditing
                    :allow-updating="true"
                    :allow-adding="false"
                    :allow-deleting="false"
                    mode="cell"
                  />
                  <DxPaging :enabled="false" />
                  <DxColumn data-field="ID" caption="ID" :visible="false" />

                  <DxColumn
                    :width="180"
                    data-field="KOD"
                    caption="Stok Kodu"
                    :allow-editing="false"
                  ></DxColumn>

                  <DxColumn data-field="AD" caption="Stok Adı" :allow-editing="false" />
                  <DxColumn
                    data-field="SERINO"
                    caption="Seri No"
                    :allow-editing="false"
                    :width="180"
                  />

                  <DxColumn
                    :width="120"
                    data-field="SF_MIKTAR"
                    caption="Miktar"
                    alignment="right"
                    format="#,##0.###"
                    data-type="number"
                    :allow-editing="true"
                    cssClass="ColumnsAutomatic"
                  ></DxColumn>

                  <DxColumn
                    :width="60"
                    data-field="SF_SF_UNIT"
                    caption="Birim"
                    :allow-editing="false"
                  ></DxColumn>
                  <DxColumn
                    width="120px"
                    caption="işlemler"
                    :allow-editing="false"
                    cell-template="islem"
                    fixedPosition="right"
                  />

                  <template #islem="{ data }">
                    <div class="vx-row" style="margin: auto; width: 120px; float: left">
                      <vx-tooltip text="Sil" style="margin-left: 5px; margin-right: 5px">
                        <vs-button
                          radius
                          size="small"
                          color="danger"
                          @click="deleteRow(data.data)"
                          type="filled"
                          icon-pack="feather"
                          icon="icon-trash"
                        ></vs-button>
                      </vx-tooltip>
                    </div>
                  </template>
                </DxDataGrid>
            </div>
          </vs-tab>
          <vs-tab label="Tüketim Satırları">
            <div class="stok20-tab-grid-wrap">
                <DxDataGrid
                  id="gridContainerTuketim"
                  ref="mainGridTuketim"
                  :data-source="detaySource"
                  width="100%"
                  :show-borders="true"
                  :remote-operations="false"
                  column-resizing-mode="widget"
                  :column-min-width="50"
                  :row-alternation-enabled="false"
                  :allow-column-resizing="true"
                  :allow-column-reordering="true"
                  :word-wrap-enabled="false"
                  :show-row-lines="true"
                  :column-auto-width="true"
                  :height="gridHeight"
                  @row-updated="editRows"
                  @context-menu-preparing="onContextMenuPreparing"
                >
                  <DxEditing
                    :allow-updating="true"
                    :allow-adding="false"
                    :allow-deleting="false"
                    mode="cell"
                  />
                  <DxPaging :enabled="false" />
                  <DxColumn data-field="ID" caption="ID" :visible="false" />

                  <DxColumn
                    :width="180"
                    data-field="KOD"
                    caption="Stok Kodu"
                    :allow-editing="false"
                    sort-order="desc"
                  ></DxColumn>

                  <DxColumn data-field="AD" caption="Stok Adı" :allow-editing="false" />

                  <DxColumn
                    data-field="SERINO"
                    caption="Seri No"
                    :allow-editing="false"
                    :width="180"
                  />
                  <DxColumn
                    data-field="BILGISATIRIE"
                    caption="Mlz Düşümü Yapılmasın"
                    :width="200"
                    cssClass="ColumnsAutomatic"
                  >
                    <DxLookup :data-source="satirTurler" value-expr="KOD" display-expr="AD" />
                  </DxColumn>
                  <!-- <DxColumn
                    data-field="BILGISATIRIE"
                    caption="Mlz Düşümü Yapılacak mı?"
                    cell-template="durum"
                    :allow-editing="false"
                    :width="200"
                  />
                  <template #durum="{ data }">
                    <div class="vx-row" style="margin: auto; width: 120px; float: left">
                      <div class="vx-col w-full">
                        <p v-if="data.data.BILGISATIRIE=='E'">Evet</p>
                        <p v-if="data.data.BILGISATIRIE!='E'">Hayır</p>
                      </div>
                    </div>
                  </template>-->

                  <DxColumn
                    :width="120"
                    data-field="SF_MIKTAR"
                    caption="Miktar"
                    alignment="right"
                    format="#,##0.###"
                    data-type="number"
                    :allow-editing="true"
                    cssClass="ColumnsAutomatic"
                  ></DxColumn>

                  <DxColumn
                    :width="60"
                    data-field="SF_SF_UNIT"
                    caption="Birim"
                    :allow-editing="false"
                  ></DxColumn>
                  <DxColumn
                    width="80px"
                    :allow-editing="false"
                    cell-template="duzenle"
                    fixedPosition="right"
                  />

                  <template #duzenle="{ data }">
                    <div
                      class="vx-row"
                      style="margin: auto; width: 120px; float: left"                     
                    >
                      <vx-tooltip
                        text="Yerine Stok Ekle"
                        style="margin-left: 5px; margin-right: 5px"
                      >
                        <vs-button
                          radius
                          size="small"
                          color="#009BDE"
                          @click="tuketimeditRow(data.data)"
                          type="filled"
                          icon-pack="feather"
                          icon="icon-plus"
                        ></vs-button>
                      </vx-tooltip>
                    </div>
                  </template>
                  <DxColumn
                    width="80px"
                    caption="işlemler"
                    :allow-editing="false"
                    cell-template="islem"
                    fixedPosition="right"
                  />

                  <template #islem="{ data }">
                    <div class="vx-row" style="margin: auto; width: 120px; float: left">
                      <vx-tooltip text="Sil" style="margin-left: 5px; margin-right: 5px">
                        <vs-button
                          radius
                          size="small"
                          color="danger"
                          @click="tuketimdeleteRow(data.data)"
                          type="filled"
                          icon-pack="feather"
                          icon="icon-trash"
                        ></vs-button>
                      </vx-tooltip>
                    </div>
                  </template>
                </DxDataGrid>
            </div>
          </vs-tab>
        </vs-tabs>
    </div>
    </div>

    <vs-popup title="Stok Ekle" :active.sync="popupUretimSatir">
      <div class="vx-row" style="height:500px">
        <div class="vx-col w-full lg:w-9/12">
          <v-select
            label="AD"
            :filterable="false"
            :options="products"
            v-model="selectedProduct"
            :getOptionLabel="(products) => products.AD"
            @search="urunonSearch"
          >
            <template slot="no-options">Ürün ara..</template>
            <template slot="option" slot-scope="option">
              <div class="d-center">{{ option["KOD"] }} - {{ option["AD"] }}</div>
            </template>
            <template slot="selected-option" slot-scope="option">
              <div class="selected d-center">{{ option["KOD"] }} - {{ option["AD"] }}</div>
            </template>
          </v-select>
        </div>
        <div class="vx-col w-full lg:w-3/12">
          <vs-button color="success" class="w-full" @click="uretimsatirEkleSend()">Satır Ekle</vs-button>
        </div>
      </div>
    </vs-popup>
    <vs-popup title="Stok Ekle" :active.sync="popupTuketimSatir" fullscreen>
      <div class="vx-row">
        <div class="vx-col w-full lg:w-9/12">
          <vs-input class="w-full" label="Ürün Ara" v-model="urunsearchInput" />
        </div>
        <div class="vx-col w-full lg:w-3/12 mt-5">
          <vs-button color="success" class="w-full mt-1" @click="tuketimsatirEkleSend()">Seçilenleri Ekle</vs-button>
        </div>
      </div>
      <div class="vx-row mt-3" style="height:600px">
        <div class="vx-col w-full">
          <DxDataGrid
            id="gridContainer"
            ref="gridTuketim2"
            :data-source="tuketimSource"
            :show-borders="true"
            :remote-operations="false"
            column-resizing-mode="widget"
            :column-min-width="50"
            :row-alternation-enabled="false"
            :allow-column-resizing="true"
            :allow-column-reordering="true"
            :word-wrap-enabled="false"
            :show-row-lines="true"
            :column-auto-width="true"
            height="600px"
            @selection-changed="onSelectionChanged"
            @row-updated="editRows2"
          >
            <DxEditing
              :allow-updating="true"
              :allow-adding="false"
              :allow-deleting="false"
              mode="cell"
            />
            <DxSelection select-all-mode="allPages" show-check-boxes-mode="always" mode="multiple" />
            <DxPager
              :allowed-page-sizes="pageSizes"
              :show-page-size-selector="true"
            />
            <DxPaging :page-size="100" />
            <DxFilterRow :visible="true" />
            <DxFilterPanel :visible="true" />
            <DxColumn data-field="ID" caption="ID" :visible="false" />

            <DxColumn :width="180" data-field="KOD" caption="Stok Kodu" :allow-editing="false"></DxColumn>

            <DxColumn data-field="AD" caption="Stok Adı" :allow-editing="false" />

            <DxColumn data-field="SERINO" caption="Seri No" :allow-editing="false" :width="180" />

            <DxColumn
              :width="120"
              data-field="SF_MIKTAR"
              caption="Miktar"
              alignment="right"
              format="#,##0.###"
              data-type="number"
              :allow-editing="true"
              cssClass="ColumnsAutomatic"
            ></DxColumn>

            <DxColumn
              :width="120"
              data-field="SF_MIKTAR2"
              caption="Depo Miktar"
              alignment="right"
              format="#,##0.###"
              data-type="number"
              :allow-editing="false"
            ></DxColumn>

            <DxColumn :width="60" data-field="SF_SF_UNIT" caption="Birim" :allow-editing="false"></DxColumn>
          </DxDataGrid>
        </div>
      </div>
    </vs-popup>
    <vs-popup title="Stok Ekle" :active.sync="popupSatirDegis" fullscreen>
      <div class="vx-row">
        <div class="vx-col w-full lg:w-9/12"></div>
        <div class="vx-col w-full lg:w-3/12">
          <vs-button color="success" class="w-full" @click="tuketimsatirDegistir()">Seçilenleri Ekle</vs-button>
        </div>
      </div>
      <div class="vx-row mt-3" style="height:600px">
        <div class="vx-col w-full">
          <DxDataGrid
            id="gridContainer"
            ref="gridTuketim"
            :data-source="tuketimSource"
            :show-borders="true"
            :remote-operations="false"
            column-resizing-mode="widget"
            :column-min-width="50"
            :row-alternation-enabled="false"
            :allow-column-resizing="true"
            :allow-column-reordering="true"
            :word-wrap-enabled="false"
            :show-row-lines="true"
            :column-auto-width="true"
            height="600px"
            @selection-changed="onSelectionChanged2"
            @row-updated="editRows2"
          >
            <DxEditing
              :allow-updating="true"
              :allow-adding="false"
              :allow-deleting="false"
              mode="cell"
            />
            <DxSelection select-all-mode="allPages" show-check-boxes-mode="always" mode="multiple" />
            <DxPaging :enabled="false" />
            <DxColumn data-field="ID" caption="ID" :visible="false" />

            <DxColumn :width="180" data-field="KOD" caption="Stok Kodu" :allow-editing="false"></DxColumn>

            <DxColumn data-field="AD" caption="Stok Adı" :allow-editing="false" />

            <DxColumn data-field="SERINO" caption="Seri No" :allow-editing="false" :width="180" />

            <DxColumn
              :width="120"
              data-field="SF_MIKTAR"
              caption="Miktar"
              alignment="right"
              format="#,##0.###"
              data-type="number"
              :allow-editing="true"
              cssClass="ColumnsAutomatic"
            ></DxColumn>

            <DxColumn
              :width="120"
              data-field="SF_MIKTAR2"
              caption="Depo Miktar"
              alignment="right"
              format="#,##0.###"
              data-type="number"
              :allow-editing="false"
            ></DxColumn>

            <DxColumn :width="60" data-field="SF_SF_UNIT" caption="Birim" :allow-editing="false"></DxColumn>
          </DxDataGrid>
        </div>
      </div>
    </vs-popup>
    <vs-popup title="Üretim Evrak Satırları" :active.sync="popupUretimEvrakSatirlari" fullscreen style="z-index: 1000 !important">
      <div class="vx-row mt-3" style="height:700px">
        <div class="vx-col w-full">
          <DxDataGrid
            id="gridUretimEvrakSatirlari"
            :data-source="uretimEvrakSatirlariSource"
            :show-borders="true"
            :remote-operations="false"
            column-resizing-mode="widget"
            :column-min-width="50"
            :row-alternation-enabled="false"
            :allow-column-resizing="true"
            :allow-column-reordering="true"
            :word-wrap-enabled="false"
            :show-row-lines="true"
            :column-auto-width="true"
            height="700px"
            z-index="10000 !important"
          >
            <DxEditing
              :allow-updating="false"
              :allow-adding="false"
              :allow-deleting="false"
              mode="cell"
            />
            <DxPager
              :allowed-page-sizes="pageSizes"
              :show-page-size-selector="true"
              :show-info="true"
            />

            <DxExport :enabled="true" :allow-export-selected-data="true" />
            <DxGroupPanel :visible="true" />
            <DxGrouping :auto-expand-all="true" />
            <DxHeaderFilter :visible="true" />
            <DxPaging :page-size="50" />
            <DxFilterRow :visible="true" />
            <DxFilterPanel :visible="true" />
            <DxColumn :width="120" data-field="EVRAKNO" caption="Evrak No" :allow-editing="false"></DxColumn>
            <DxColumn :width="180" data-field="KOD" caption="Stok Kodu" :allow-editing="false"></DxColumn>
            <DxColumn data-field="AD" caption="Stok Adı" :allow-editing="false" />
            <DxColumn data-field="SERINO" caption="Seri No" :allow-editing="false" :width="180" />
            <DxColumn data-field="LOTNUMBER" caption="Lot No" :allow-editing="false" :width="180" />
            <DxColumn
              :width="120"
              data-field="TARIH"
              caption="Tarih"
              data-type="date"
              :allow-editing="false"
            ></DxColumn>
            <DxColumn :width="120" data-field="AMBCODE" caption="Depo Kodu" :allow-editing="false"></DxColumn>
            <DxColumn
              :width="120"
              data-field="MIKTAR"
              caption="Miktar"
              alignment="right"
              format="#,##0.###"
              data-type="number"
              :allow-editing="false"
            ></DxColumn>
            <DxColumn :width="60" data-field="BIRIM" caption="Birim" :allow-editing="false"></DxColumn>
            <DxColumn
                :width="120"
                :fixed="true"
                caption="İşlemler"
                fixedPosition="right"
                cellTemplate="KartTemplate"
              ></DxColumn>

              <template #KartTemplate="{ data }">
                <div class="flex flex-wrap">
                  <vs-button
                    class="w-full"
                    style="padding: 2px"
                    size="sm"
                    color="danger"
                    @click="selectRow(data.data)"
                    >Aç
                  </vs-button>
                </div>
              </template>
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
  DxItem
} from "devextreme-vue/data-grid";
import { FormWizard, TabContent } from "vue-form-wizard";
import "vue-form-wizard/dist/vue-form-wizard.min.css";
import { DxPopup } from "devextreme-vue/popup";
import { DxScrollView } from "devextreme-vue/scroll-view";
import DxButton from "devextreme-vue/button";
import DxCheckBox from "devextreme-vue/check-box";

import "flatpickr/dist/flatpickr.css";
import DxDateBox from "devextreme-vue/date-box";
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
  DxAsyncRule
} from "devextreme-vue/validator";
import vSelect from "vue-select";
import Datepicker from "vuejs-datepicker";
import contextMenu from "../ui-elements/MixingMenu";
import {
  teardownContentAreaHeight,
  calcContentAreaHeight,
} from "../dinamicviewer/dinamicContentHeight";
var emitter = require("tiny-emitter/instance");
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
    Datepicker,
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
    notify
  },
  watch: {
    urunsearchInput(newVal) {
      if (newVal.length > 4) {
        this.urunAraGetir(newVal);
      }
    },
    tabIndex() {
      this.updateGridHeight();
    },
  },
  data() {
    return {
      urunsearchInput: "",
      userData: "",
      pageSizes: [50, 100, 200, 500],
      dataSource: new DataSource({
        store: new ArrayStore({
          data: null,
          key: "GUID"
        })
      }),
      detaySource: new DataSource({
        store: new ArrayStore({
          data: null,
          key: "GUID"
        })
      }),
      tuketimSource: new DataSource({
        store: new ArrayStore({
          data: null,
          key: "GUID"
        })
      }),
      uretimEvrakSatirlariSource: new DataSource({
        store: new ArrayStore({
          data: null, 
        })
      }),
      format: "dd/MM/yyyy",
      kriterDateFormat: { year: "4-digit", month: "narrow", day: "2-digit" },
      bugun: {
        year: new Date().getFullYear(),
        month: new Date().getMonth(),
        day: new Date().getDay()
      },

      STOK20E: {
        EVRAKNO: "",
        TARIH: "",
        AMBCODE: "",
        IMALATAMBCODE: ""
      },
      popupUretimSatir: false,
      popupTuketimSatir: false,
      popupSatirDegis: false,
      popupUretimEvrakSatirlari: false,
      tabIndex: 0,
      urunDepolari: [],
      imalatDepolari: [],
      oncekievrakno: "",
      selectedProduct: null,
      products: [],
      satirTurler: [
        { KOD: "E", AD: "Evet" },
        { KOD: "", AD: " " }
      ],
      selectedRows: [],
      evrakyenidenYukle: "",
      secilenSatir: "",
      satirDepolari: [],
      gridHeight: 400,
      kriterShowErrors: false,
      kriterInvalidFields: [],
    };
  },
  computed: {},
  methods: {
    getTabBarOffset(wrapperEl) {
      const root = wrapperEl || this.$refs.gridWrapper;
      if (!root) return 0;
      let offset = 0;
      const tabHeaders =
        root.querySelector(".con-ul-tabs") ||
        root.querySelector(".vs-tabs--ul");
      if (tabHeaders) {
        offset += tabHeaders.getBoundingClientRect().height;
      }
      const slot =
        root.querySelector(".con-slot-tabs") ||
        root.querySelector(".vs-tabs--content");
      if (slot) {
        const style = window.getComputedStyle(slot);
        offset += parseFloat(style.paddingTop) || 0;
        offset += parseFloat(style.paddingBottom) || 0;
        offset += parseFloat(style.marginTop) || 0;
        offset += parseFloat(style.marginBottom) || 0;
      }
      return offset;
    },
    refreshActiveGrid() {
      this.$nextTick(() => {
        const refName =
          this.tabIndex === 0 ? "mainGridUretim" : "mainGridTuketim";
        const grid = this.$refs[refName];
        if (grid && grid.instance) {
          grid.instance.updateDimensions();
        }
      });
    },
    updateGridHeight() {
      this.$nextTick(() => {
        requestAnimationFrame(() => {
          const wrapperEl = this.$refs.gridWrapper;
          if (!wrapperEl) return;
          const sectionHeight = calcContentAreaHeight(wrapperEl);
          const tabOffset = this.getTabBarOffset(wrapperEl);
          this.gridHeight = Math.max(
            Math.floor(sectionHeight - tabOffset - 4),
            200
          );
          this.refreshActiveGrid();
        });
      });
    },
    reloadUretimGrid() {
      return this.dataSource.reload().then(() => {
        this.$nextTick(() => this.updateGridHeight());
      });
    },
    reloadTuketimGrid() {
      return this.detaySource.reload().then(() => {
        this.$nextTick(() => this.updateGridHeight());
      });
    },
    hasDepoKriter(value) {
      return value != null && value !== "";
    },
    hasDateKriter(value) {
      return value != null && value !== "";
    },
    clearKriter(field) {
      const emptyValues = {
        TARIH: null,
        AMBCODE: "",
        IMALATAMBCODE: "",
      };
      if (Object.prototype.hasOwnProperty.call(emptyValues, field)) {
        this.STOK20E[field] = emptyValues[field];
      }
    },
    isKriterEmpty(field) {
      if (field === "TARIH") {
        return !this.hasDateKriter(this.STOK20E.TARIH);
      }
      if (field === "AMBCODE" || field === "IMALATAMBCODE") {
        return !this.hasDepoKriter(this.STOK20E[field]);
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
      return ["TARIH", "AMBCODE", "IMALATAMBCODE"];
    },
    validateKaydetKriterler() {
      this.kriterShowErrors = true;
      this.kriterInvalidFields = this.getKaydetRequiredKriterler().filter(
        (field) => this.isKriterEmpty(field)
      );
      return this.kriterInvalidFields.length === 0;
    },
    async selectRow(data) {
      this.popupUretimEvrakSatirlari = false;
      this.EvrakYukle(data.EVRAKNO, "sonKayitGetir");
    },
    async sipGetir() {
      this.$vs.loading();
      this.uretimEvrakSatirlariSource = new DataSource({
        store: new ArrayStore({
          data: null 
        })
      });

      this.kriterler1 = {
        queryKey: "UretimEvrakSatirlariniGetir"
      };

      await this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then(response => {
          this.$vs.loading.close();
          if (response.status == 200) {
            var satirlar = JSON.parse(response.data.data.dataJson);
            if (satirlar && satirlar.length > 0) {
              this.uretimEvrakSatirlariSource = new DataSource({
                  store: new ArrayStore({
                    data: satirlar 
                  })
               });
              this.uretimEvrakSatirlariSource.reload();
              this.popupUretimEvrakSatirlari = true;
            } else {
              this.$vs.notify({
                title: "Uyarı",
                text: "Veri bulunamadı.",
                color: "orange",
                position: "top-center"
              });
            }
          }
        })
        .catch(error => {
          this.$vs.loading.close();
          this.$vs.notify({
            title: "Hata",
            text: error.response.data.Message,
            color: "red",
            position: "top-center"
          });
        });
    },
    async editRows2(e) {
      var satir = e.data;      
    },
    async editRows(e) {
      var satir = e.data;     
    },
    //
    async onSelectionChanged2(e) {
      this.selectedRows = e.selectedRowsData;
    },
    async onSelectionChanged(e) {
      this.selectedRows = e.selectedRowsData;
    },
    async tuketimsatirEkleSend() {
      var satirlar = this.selectedRows;
      for (var i = 0; i < satirlar.length; i++) {
        var newRow = satirlar[i];
        newRow.BILGISATIRIE = "";
        newRow.ID = "";
        this.detaySource
          .store()
          .insert(newRow)
          .then(() => this.reloadTuketimGrid());
      }

      this.popupTuketimSatir = false;
    },
    async tuketimsatirDegistir() {
      var satirlar = this.selectedRows;
      var toplamMiktar = 0;
      for (var i = 0; i < satirlar.length; i++) {
        var newRow = satirlar[i];
        newRow.BILGISATIRIE = "";
        newRow.ID = "";
        toplamMiktar = toplamMiktar + Number(satirlar[i].SF_MIKTAR);
        this.detaySource
          .store()
          .insert(newRow)
          .then(() => this.reloadTuketimGrid());
      }

      var degisecekSatir = this.detaySource
        .store()
        ._array.filter(x => x.GUID == this.secilenSatir.GUID);
      if (degisecekSatir != null) {
        if (degisecekSatir[0].SF_MIKTAR == toplamMiktar) {
          this.detaySource.store().remove(degisecekSatir[0].GUID);
          this.reloadTuketimGrid();
        } else if (toplamMiktar > degisecekSatir[0].SF_MIKTAR) {
          this.detaySource.store().remove(degisecekSatir[0].GUID);
          this.reloadTuketimGrid();
        } else {
          degisecekSatir[0].SF_MIKTAR =
            Number(degisecekSatir[0].SF_MIKTAR) - toplamMiktar;
        }
      }

      this.popupSatirDegis = false;
    },
    async tuketimeditRow(satir) {
      this.$refs.gridTuketim.instance.clearSelection();
      this.$refs.gridTuketim2.instance.clearSelection();
      this.selectedRows = [];
      this.secilenSatir = satir;
      if (
        this.STOK20E.IMALATAMBCODE == "" ||
        this.STOK20E.IMALATAMBCODE == null
      ) {
        this.$vs.notify({
          title: "Hata",
          text: "Lütfen önce depo seçiniz..",
          color: "red",
          position: "top-center"
        });
        return;
      }
      this.$vs.loading();
      this.tuketimSource = new DataSource({
        store: new ArrayStore({
          data: null,
          key: "GUID"
        })
      });

      this.kriterler1 = {
        metin1: this.STOK20E.IMALATAMBCODE,
        metin2: satir.KOD,
        queryKey: "DepodakiUrunleriGetir"
      };
      await this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then(response => {
          this.$vs.loading.close();
          if (response.status == 200) {
            this.$vs.notify({
              title: "Başarılı",
              text: "İşlem Başarılı.",
              color: "success",
              position: "top-center"
            });
            var satirlar = JSON.parse(response.data.data.dataJson);
            var tuketimSatirlar = this.detaySource.store()._array;
            for (var i = 0; i < satirlar.length; i++) {
              if (tuketimSatirlar.length > 0) {
                var okutma = tuketimSatirlar.filter(
                  s =>
                    s.ID == "" &&
                    s.KOD == satirlar[i].KOD &&
                    s.FOKOD == satirlar[i].FOKOD &&
                    s.SERINO == satirlar[i].SERINO &&
                    s.LOTNUMBER == satirlar[i].LOTNUMBER &&
                    s.LOCATION1 == satirlar[i].LOCATION1 &&
                    s.LOCATION2 == satirlar[i].LOCATION2 &&
                    s.LOCATION3 == satirlar[i].LOCATION3 &&
                    s.LOCATION4 == satirlar[i].LOCATION4 &&
                    s.VRI_NUM1 == satirlar[i].VRI_NUM1 &&
                    s.VRI_NUM2 == satirlar[i].VRI_NUM2 &&
                    s.VRI_RECETE == satirlar[i].VRI_RECETE &&
                    s.VRI_VR_C == satirlar[i].VRI_VR_C &&
                    s.VRI_VR_R1 == satirlar[i].VRI_VR_R1 &&
                    s.VRI_VR_R2 == satirlar[i].VRI_VR_R2 &&
                    s.VRI_VR_R4 == satirlar[i].VRI_VR_R3
                );

                var sum = 0;
                if (okutma != null) {
                  sum = okutma.reduce(
                    (total, current) =>
                      Number(total) + Number(current.SF_MIKTAR),
                    0
                  );

                  satirlar[i].SF_MIKTAR =
                    Number(satirlar[i].SF_MIKTAR) - Number(sum);

                  if (satirlar[i].SF_MIKTAR > 0) {
                    satirlar[i].SF_MIKTAR2 = Number(satirlar[i].SF_MIKTAR);
                    this.tuketimSource
                      .store()
                      .insert(satirlar[i])
                      .then(() => this.tuketimSource.reload());
                  }
                }
              } else {
                satirlar[i].SF_MIKTAR2 = Number(satirlar[i].SF_MIKTAR);
                this.tuketimSource
                  .store()
                  .insert(satirlar[i])
                  .then(() => this.tuketimSource.reload());
              }
            }

            this.popupSatirDegis = true;
          }
        })
        .catch(error => {
          this.$vs.loading.close();
          this.$vs.notify({
            title: "Hata",
            text: error.response.data.Message,
            color: "red",
            position: "top-center"
          });
        });
    },
    async imalatSatirlariEkle() {
      this.$refs.gridTuketim.instance.clearSelection();
      this.$refs.gridTuketim2.instance.clearSelection();
      if (
        this.STOK20E.IMALATAMBCODE == "" ||
        this.STOK20E.IMALATAMBCODE == null
      ) {
        this.$vs.notify({
          title: "Hata",
          text: "Lütfen önce depo seçiniz..",
          color: "red",
          position: "top-center"
        });
        return;
      }
     
      this.selectedRows = [];
      this.tuketimSource = new DataSource({
        store: new ArrayStore({
          data: null,
          key: "GUID"
        })
      });
      this.urunsearchInput = "";
      this.popupTuketimSatir = true;

    
    },
   async urunAraGetir(search) {
      this.tuketimSource = new DataSource({
        store: new ArrayStore({
          data: null,
          key: "GUID",
        }),
      });
      this.$vs.loading();
      this.kriterler1 = {
        metin1: this.STOK20E.IMALATAMBCODE,
        metin2: "BOS",
        metin3: search.toUpperCase(),
        queryKey: "DepodakiUrunleriAra"
      };
      await this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then(response => {
         this.$vs.loading.close();
          if (response.status == 200) {
            var satirlar = JSON.parse(response.data.data.dataJson);
            var tuketimSatirlar = this.detaySource.store()._array;
            for (var i = 0; i < satirlar.length; i++) {
              if (tuketimSatirlar.length > 0) {
                var okutma = tuketimSatirlar.filter(
                  s =>
                    s.ID == "" &&
                    s.KOD == satirlar[i].KOD &&
                    s.FOKOD == satirlar[i].FOKOD &&
                    s.SERINO == satirlar[i].SERINO &&
                    s.LOTNUMBER == satirlar[i].LOTNUMBER &&
                    s.LOCATION1 == satirlar[i].LOCATION1 &&
                    s.LOCATION2 == satirlar[i].LOCATION2 &&
                    s.LOCATION3 == satirlar[i].LOCATION3 &&
                    s.LOCATION4 == satirlar[i].LOCATION4 &&
                    s.VRI_NUM1 == satirlar[i].VRI_NUM1 &&
                    s.VRI_NUM2 == satirlar[i].VRI_NUM2 &&
                    s.VRI_RECETE == satirlar[i].VRI_RECETE &&
                    s.VRI_VR_C == satirlar[i].VRI_VR_C &&
                    s.VRI_VR_R1 == satirlar[i].VRI_VR_R1 &&
                    s.VRI_VR_R2 == satirlar[i].VRI_VR_R2 &&
                    s.VRI_VR_R4 == satirlar[i].VRI_VR_R3
                );

                var sum = 0;
                if (okutma != null) {
                  sum = okutma.reduce(
                    (total, current) =>
                      Number(total) + Number(current.SF_MIKTAR),
                    0
                  );

                  satirlar[i].SF_MIKTAR =
                    Number(satirlar[i].SF_MIKTAR) - Number(sum);

                  if (satirlar[i].SF_MIKTAR > 0) {
                    satirlar[i].SF_MIKTAR2 = Number(satirlar[i].SF_MIKTAR);
                    this.tuketimSource
                      .store()
                      .insert(satirlar[i])
                      .then(() => this.tuketimSource.reload());
                  }
                }
              } else {
                satirlar[i].SF_MIKTAR2 = Number(satirlar[i].SF_MIKTAR);
                this.tuketimSource
                  .store()
                  .insert(satirlar[i])
                  .then(() => this.tuketimSource.reload());
              }
            } 
          }
        })
        .catch(error => {
          this.$vs.loading.close();
          this.$vs.notify({
            title: "Hata",
            text: error.response.data.Message,
            color: "red",
            position: "top-center"
          });
        });
    },

    async tuketimdeleteRow(data) {
      this.$vs.dialog({
        type: "confirm",
        color: "danger",
        title: `Silme`,
        text: "Satırı Silmek istediğinizden eminmisiniz ?",
        acceptText: "Sil",
        cancelText: "Vazgeç",
        accept: async () => {
          this.detaySource.store().remove(data.GUID);
          this.reloadTuketimGrid();
        }
      });
    },
    async deleteRow(data) {
      this.$vs.dialog({
        type: "confirm",
        color: "danger",
        title: `Silme`,
        text: "Satırı Silmek istediğinizden eminmisiniz ?",
        acceptText: "Sil",
        cancelText: "Vazgeç",
        accept: async () => {
          this.dataSource.store().remove(data.GUID);
          this.reloadUretimGrid();
        }
      });
    },
    async uretimsatirEkleSend() {
      this.popupUretimSatir = false;
      var newRow = {
        AD: this.selectedProduct.AD,
        KOD: this.selectedProduct.KOD,
        SF_SF_UNIT: this.selectedProduct.SF_SF_UNIT,
        SF_MIKTAR: 0,
        FOKOD: "",
        LOCATION1: "",
        LOCATION2: "",
        LOCATION3: "",
        LOCATION4: "",
        LOTNUMBER: "",
        SERINO: "",
        SF_VRI_NUM1: "",
        SF_VRI_NUM2: "",
        SF_VRI_RECETE: "",
        SF_VRI_VR_C: "",
        SF_VRI_VR_R1: "",
        SF_VRI_VR_R2: "",
        SF_VRI_VR_R3: ""
        //  ALAN_DEPO_KOD: ""
      };
      this.dataSource
        .store()
        .insert(newRow)
        .then(() => this.reloadUretimGrid());
    },
    async uretimsatirEkle() {
      this.popupUretimSatir = true;
      this.selectedProduct = null;
    },
    async h36BHesapla() {
      if (this.STOK20E.EVRAKNO == "") {
        this.$vs.notify({
          title: "Hata",
          text: "Evrak Boş Olamaz.!",
          color: "danger",
          position: "top-center"
        });
        return;
      }
      var uretimsatirlar = this.dataSource.store()._array;
      if (uretimsatirlar.length == 0) {
        this.$vs.notify({
          title: "Hata",
          text: "Üretim Satırları Boş Olamaz.!",
          color: "danger",
          position: "top-center"
        });
        return;
      }
      this.tabIndex = 1;
      var JsonParams = {
        EVRAKNO: this.STOK20E.EVRAKNO,
        TARIH: this.STOK20E.TARIH,
        AMBCODE: this.STOK20E.AMBCODE,
        IMALATAMBCODE: this.STOK20E.IMALATAMBCODE,
        H36B: true,
        URETIMSATIRLAR: this.dataSource.store()._array,
        TUKETIMSATIRLAR: this.detaySource.store()._array
      };
      // console.log(JsonParams);
      var jsonconvert = JSON.stringify(JsonParams);
      var request = {
        FunctionName: "d7kRun",
        MacroName: "D7KSUP007",
        JsonParams: jsonconvert,
        MacroKey: "Stok20TSatirlarUretimFisiKesme"
      };
      this.$vs.loading();
      await this.$http
        .post("Com/RunMacroWithAuth", request)
        .then(response0 => {
          var response = JSON.parse(response0.data.data);
          if (response.result == true) {
            this.$vs.notify({
              title: "Başarılı",
              text: "İşlem Başarılı.",
              color: "success",
              position: "top-center"
            });
            this.$vs.loading.close();

            this.evrakyenidenYukle = response.data;
            this.EkranTemizle();
            this.EvrakYukle(this.evrakyenidenYukle, "sonKayitGetir");
          } else {
            this.$vs.loading.close();
            this.$vs.notify({
              title: "Hata",
              text:
                "İşlem Hatalı Lütfen Tekrar Deneyiniz !!" + response.message,
              color: "danger",
              position: "top-center"
            });
            return;
          }
        })
        .catch(response => {
          this.$vs.loading.close();
          this.$vs.notify({
            title: "Hata",
            text: "İşlem Hatalı Lütfen Tekrar Deneyiniz !" + response.message,
            color: "danger",
            position: "top-center"
          });
        });
    },
    async EvrakSil() {
      if (this.STOK20E != null) {
        if (this.STOK20E.EVRAKNO == "" || this.STOK20E.EVRAKNO == null) {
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
            ModulName: "STOK20",
            DocNo: this.STOK20E.EVRAKNO
          };
          var jsonconvert = JSON.stringify(JsonParams);
          var request = {
            FunctionName: "d7kRun",
            MacroName: "D7KSUP007",
            JsonParams: jsonconvert,
            MacroKey: "EvrakSil"
          };
          this.$vs.loading();
          await this.$http
            .post("Com/RunMacroWithAuth", request)
            .then(response0 => {
              var response = JSON.parse(response0.data.data);
              if (response.result == true) {
                this.$vs.notify({
                  title: "Başarılı",
                  text: "İşlem Başarılı.",
                  color: "success",
                  position: "top-center"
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
                  position: "top-center"
                });
                return;
              }
            })
            .catch(response => {
              this.$vs.loading.close();
              this.$vs.notify({
                title: "Hata",
                text:
                  "İşlem Hatalı Lütfen Tekrar Deneyiniz !" + response.message,
                color: "danger",
                position: "top-center"
              });
            });
        }
      });
    },

    async kaydet() {
      if (!this.validateKaydetKriterler()) {
        if (this.isKriterEmpty("TARIH")) {
          this.$vs.notify({
            title: "Hata",
            text: "Tarih Seçimi Boş Olamaz !",
            color: "danger",
            position: "top-center",
          });
        } else if (this.isKriterEmpty("AMBCODE")) {
          this.$vs.notify({
            title: "Hata",
            text: "Ürün Depo Seçimi Boş Olamaz !",
            color: "danger",
            position: "top-center",
          });
        } else if (this.isKriterEmpty("IMALATAMBCODE")) {
          this.$vs.notify({
            title: "Hata",
            text: "Tüketim Depo Seçimi Boş Olamaz !",
            color: "danger",
            position: "top-center",
          });
        }
        return;
      }
      var uretimsatirlar = this.dataSource.store()._array;
      if (uretimsatirlar.length == 0) {
        this.$vs.notify({
          title: "Hata",
          text: "Üretim Satırları Boş Olamaz.!",
          color: "danger",
          position: "top-center"
        });
        return;
      }
      var JsonParams = {
        EVRAKNO: this.STOK20E.EVRAKNO,
        TARIH: this.STOK20E.TARIH,
        AMBCODE: this.STOK20E.AMBCODE,
        IMALATAMBCODE: this.STOK20E.IMALATAMBCODE,
        H36B: false,
        URETIMSATIRLAR: this.dataSource.store()._array,
        TUKETIMSATIRLAR: this.detaySource.store()._array
      };
      // console.log(JsonParams);
      var jsonconvert = JSON.stringify(JsonParams);
      var request = {
        FunctionName: "d7kRun",
        MacroName: "D7KSUP007",
        JsonParams: jsonconvert,
        MacroKey: "Stok20TSatirlarUretimFisiKesme"
      };
      this.$vs.loading();
      await this.$http
        .post("Com/RunMacroWithAuth", request)
        .then(response0 => {
          var response = JSON.parse(response0.data.data);
          if (response.result == true) {
            this.$vs.notify({
              title: "Başarılı",
              text: "İşlem Başarılı.",
              color: "success",
              position: "top-center"
            });
            this.$vs.loading.close();

            this.evrakyenidenYukle = response.data;

            this.EkranTemizle();
            this.EvrakYukle(this.evrakyenidenYukle, "sonKayitGetir");
          } else {
            this.$vs.loading.close();
            this.$vs.dialog({
              color: "danger",
              title: "Hata",
              text:
                "İşlem Hatalı Lütfen Tekrar Deneyiniz !!" + response.message,
              position: "top-center",
              acceptText: "Kapat",
              accept: null
            });
            return;
          }
        })
        .catch(response => {
          this.$vs.loading.close();
          this.$vs.notify({
            title: "Hata",
            text: "İşlem Hatalı Lütfen Tekrar Deneyiniz !" + response.message,
            color: "danger",
            position: "top-center"
          });
        });
    },
    async EkranTemizle() {
      this.kriterShowErrors = false;
      this.kriterInvalidFields = [];
      this.STOK20E.EVRAKNO = "";
      this.STOK20E.TARIH = moment(new Date()).format("YYYY/MM/DD"); //2024/04/20
      this.STOK20E.AMBCODE = "";
      this.STOK20E.IMALATAMBCODE = "";

      this.dataSource = new DataSource({
        store: new ArrayStore({
          data: null,
          key: "GUID"
        })
      });
      this.detaySource = new DataSource({
        store: new ArrayStore({
          data: null,
          key: "GUID"
        })
      });
      this.$nextTick(() => this.updateGridHeight());
    },
    async IlkEvrakaGit() {
      this.EvrakYukle("", "ilkevrak");
    },
    async SonEvrakaGit() {
      this.EvrakYukle("", "sonevrak");
    },
    async BirOncekiEvrakaGit() {
      var evrakno = this.STOK20E.EVRAKNO;
      if (this.STOK20E.EVRAKNO == "") {
        evrakno = this.oncekievrakno;
      }
      this.EvrakYukle(evrakno, "bironceki");
    },
    async BirSonrakiEvrakaGit() {
      var evrakno = this.STOK20E.EVRAKNO;
      if (this.STOK20E.EVRAKNO == "") {
        evrakno = this.oncekievrakno;
      }
      this.EvrakYukle(evrakno, "birsonraki");
    },
    async EvrakYukle(evrakno, islem) {
      if (islem == "sonevrak") {
        this.kriterler1 = {
          metin1: "STOK20E",
          metin2: evrakno,
          queryKey: "SonEvrakNoGetir"
        };
      } else if (islem == "ilkevrak") {
        this.kriterler1 = {
          metin1: "STOK20E",
          metin2: evrakno,
          queryKey: "IlkEvrakNoGetir"
        };
      } else if (islem == "bironceki") {
        this.kriterler1 = {
          metin1: "STOK20E WHERE ",
          metin2: evrakno,
          queryKey: "BirOncekiEvrakNoGetir"
        };
      } else if (islem == "birsonraki") {
        this.kriterler1 = {
          metin1: "STOK20E WHERE ",
          metin2: evrakno,
          queryKey: "BirSonrakiEvrakNoGetir"
        };
      } else if (islem == "sonKayitGetir") {
        this.kriterler1 = {
          metin1: "STOK20E WHERE ",
          metin2: evrakno,
          queryKey: "SonKaydedilenEvrakGetir"
        };
      }  

      this.$vs.loading();
      await this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then(async response => {
          if (response.status == 200) {
            this.$vs.loading.close();
            var deger = JSON.parse(response.data.data.dataJson);

            if (deger.length > 0) {
              this.kriterler2 = {
                metin1: deger[0].EVRAKNO,
                queryKey: "Stok20eEvrakBilgileriniGetir"
              };
              this.EkranTemizle();
              //
              await this.$http
                .post("v1/Dynamic/GetQueryReplaceData", this.kriterler2)
                .then(async response2 => {
                  if (response2.status == 200) {
                    if (deger.length > 0) {
                      var deger2 = JSON.parse(response2.data.data.dataJson);
                      this.STOK20E = deger2[0];
                      await this.stok20TGetir(deger[0].EVRAKNO);
                      await this.stok20TIGetir(deger[0].EVRAKNO);
                      this.$nextTick(() => this.updateGridHeight());
                    } else {
                      this.$vs.notify({
                        title: "Hata",
                        text: "Evrak Bulunamadı..",
                        color: "red",
                        position: "top-center"
                      });
                      return;
                    }
                  }
                })
                .catch(error => {
                  this.$vs.loading.close();
                  this.$vs.notify({
                    title: "Hata",
                    text: error.response.data.Message,
                    color: "red",
                    position: "top-center"
                  });
                });
              //
            } else {
              return;
            }
          }
        })
        .catch(error => {
          this.$vs.loading.close();
          this.$vs.notify({
            title: "Hata",
            text: error.response.data.Message,
            color: "red",
            position: "top-center"
          });
        });
    },
    async stok20TGetir(evrakno) {
      this.$vs.loading();
      this.kriterler1 = {
        metin1: evrakno,
        queryKey: "Stok20TSatirlariGetir"
      };
      await this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then(async response => {
          if (response.status == 200) {
            this.$vs.loading.close();
            var satirlar = JSON.parse(response.data.data.dataJson);
            if (satirlar.length > 0) {
              satirlar.forEach(or => {
                this.dataSource
                  .store()
                  .insert(or)
                  .then(() => this.reloadUretimGrid());
              });
            } else {
              this.$vs.notify({
                title: "Uyarı",
                text: "Evrak Ürün Satırları Boş..",
                color: "Orange",
                position: "top-center"
              });
              return;
            }
          }
        })
        .catch(error => {
          this.$vs.loading.close();
          this.$vs.notify({
            title: "Hata",
            text: error.response.data.Message,
            color: "red",
            position: "top-center"
          });
        });
    },
    async stok20TIGetir(evrakno) {
      this.$vs.loading();
      this.kriterler1 = {
        metin1: evrakno,
        queryKey: "Stok20TISatirlariGetir"
      };
      await this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then(async response => {
          if (response.status == 200) {
            this.$vs.loading.close();
            var satirlar = JSON.parse(response.data.data.dataJson);
            if (satirlar.length > 0) {
              satirlar.forEach(or => {
                or.SF_MIKTAR = Number(or.SF_MIKTAR);
                or.SF_MIKTAR2 = or.SF_MIKTAR;
                or.DB = "EVET";
                this.detaySource
                  .store()
                  .insert(or)
                  .then(() => this.reloadTuketimGrid());
              });
            } else {
              this.$vs.notify({
                title: "Uyarı",
                text: "İmalat Satırları Boş..",
                color: "Orange",
                position: "top-center"
              });
              return;
            }
          }
        })
        .catch(error => {
          this.$vs.loading.close();
          this.$vs.notify({
            title: "Hata",
            text: error.response.data.Message,
            color: "red",
            position: "top-center"
          });
        });
    },
    async urunDepolariGetir() {
      this.kriterler1 = {
        queryKey: "Stok20UrunDepolariGetir"
      };
      var response = await this.$http.post(
        "v1/Dynamic/GetQueryReplaceData",
        this.kriterler1
      );

      this.urunDepolari = JSON.parse(response.data.data.dataJson);
    },
    async imalatDepolariGetir() {
      this.kriterler1 = {
        queryKey: "Stok20TuketimDepolariGetir"
      };
      var response = await this.$http.post(
        "v1/Dynamic/GetQueryReplaceData",
        this.kriterler1
      );

      this.imalatDepolari = JSON.parse(response.data.data.dataJson);
    },
    urunonSearch(search, loading) {
      if (search.length >= 4) {
        loading(true);
        search = search.toUpperCase();
        this.urunsearch(loading, search, this);
      }
    },
    urunsearch(loading, search, vm) {
      this.kriterler1 = {
        metin1: search,
        queryKey: "Stok20KodAdSource"
      };
      this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then(res => {
          vm.products = JSON.parse(res.data.data.dataJson);
          loading(false);
        });
    },
    async satirDepolariGetir() {
      this.kriterler1 = {
        queryKey: "Stok20UrunDepolariGetir"
      };
      var response = await this.$http.post(
        "v1/Dynamic/GetQueryReplaceData",
        this.kriterler1
      );

      this.satirDepolari = JSON.parse(response.data.data.dataJson);
    }
  },
  created() {
    var self = this;
    emitter.on("EvragiYukleSTOK20", function (evrakno) { 
      self.EvrakYukle(evrakno, "sonKayitGetir");
    });

    var uData = JSON.parse(localStorage.getItem("UserData"));
    this.userData = uData;
    this.urunDepolariGetir();
    this.imalatDepolariGetir();
    this.satirDepolariGetir();
  },
  mounted() {
    const handler = () => this.updateGridHeight();
    this._contentHeightResizeHandler = handler;
    window.addEventListener("resize", handler);
    if (typeof ResizeObserver !== "undefined") {
      this.$nextTick(() => {
        const wrapperEl = this.$refs.gridWrapper;
        if (!wrapperEl) return;
        const contentArea = wrapperEl.closest(".content-area__content");
        if (!contentArea) return;
        this._contentAreaObserver = new ResizeObserver(handler);
        this._contentAreaObserver.observe(contentArea);
      });
    }
    handler();
  },
  beforeDestroy() {
    teardownContentAreaHeight(this);
  }
};
</script>

<style>
#stok20-page {
  --kriter-field-height: 36px;
  width: 100%;
  max-width: 100%;
  min-width: 0;
  box-sizing: border-box;
}

#stok20-page .stok20-align-block {
  width: 100%;
  max-width: 100%;
  min-width: 0;
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

#stok20-page .stok20-align-block .vx-row {
  margin-left: 0;
  margin-right: 0;
}

#stok20-page .stok20-top-row {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 2fr) minmax(0, 9fr);
  align-items: start;
  width: 100%;
  max-width: 100%;
  gap: 8px;
  box-sizing: border-box;
}

#stok20-page .stok20-top-row > .vx-col {
  width: 100% !important;
  max-width: 100% !important;
  padding-left: 0;
  padding-right: 0;
}

#stok20-page .stok20-form-col {
  min-width: 0;
}

#stok20-page .stok20-form-grid {
  display: grid;
  grid-template-columns: minmax(0, 1.4fr) minmax(0, 1fr) minmax(0, 1fr) minmax(0, 1fr) minmax(0, 2fr);
  gap: 8px;
  align-items: end;
  width: 100%;
}

#stok20-page .stok20-kriter-field {
  min-width: 0;
}

#stok20-page .stok20-evrak-row {
  display: flex;
  align-items: center;
  gap: 4px;
  width: 100%;
}

#stok20-page .stok20-evrak-input {
  flex: 1 1 0;
  min-width: 0;
}

#stok20-page .stok20-list-btn {
  width: var(--kriter-field-height) !important;
  min-width: var(--kriter-field-height) !important;
  height: var(--kriter-field-height) !important;
  padding: 0 !important;
  flex-shrink: 0;
}

#stok20-page .stok20-h36b-btn.vs-button {
  height: auto !important;
  min-height: var(--kriter-field-height);
  padding: 4px 8px !important;
  font-size: 11px !important;
  line-height: 1.2 !important;
  white-space: normal;
}

#stok20-page .kriter-label--spacer {
  visibility: hidden;
}

#stok20-page .stok20-tabs-section {
  width: 100%;
  max-width: 100%;
  min-width: 0;
  margin-top: 8px;
  padding: 0;
  box-sizing: border-box;
}

#stok20-page .stok20-tabs-section .vs-tabs--content,
#stok20-page .stok20-tabs-section .con-slot-tabs {
  padding: 8px 0 0 0 !important;
}

#stok20-page .stok20-tab-grid-wrap {
  width: 100%;
  max-width: 100%;
  min-width: 0;
}

#stok20-page .stok20-tab-grid-wrap .dx-datagrid,
#stok20-page .stok20-tab-grid-wrap .dx-datagrid-rowsview,
#stok20-page .stok20-tab-grid-wrap .dx-datagrid-headers {
  width: 100% !important;
  max-width: 100%;
  box-sizing: border-box;
}

#stok20-page .kriter-label {
  display: block;
  margin: 0 0 2px 0;
  padding: 0;
  line-height: 1.2;
  font-size: 0.85rem;
}

#stok20-page .kriter-label-error {
  color: #ea5455 !important;
}

#stok20-page .kriter-input-wrap {
  position: relative;
  min-height: var(--kriter-field-height);
}

#stok20-page .kriter-input-wrap--readonly .vs-con-input,
#stok20-page .kriter-input-wrap--readonly .vs-con-input-label {
  width: 100%;
  margin-bottom: 0 !important;
}

#stok20-page .kriter-input-wrap--readonly .vs-input--input {
  height: var(--kriter-field-height) !important;
  min-height: var(--kriter-field-height) !important;
  padding-top: 0 !important;
  padding-bottom: 0 !important;
  line-height: var(--kriter-field-height) !important;
  font-size: 14px !important;
  border-radius: 4px;
  box-sizing: border-box;
}

#stok20-page .kriter-select-wrap .con-select {
  width: 100%;
  height: var(--kriter-field-height);
  min-height: var(--kriter-field-height);
  margin-bottom: 0 !important;
}

#stok20-page .kriter-select-wrap .vs-select {
  width: 100%;
}

#stok20-page .kriter-select-wrap .vs-select--input,
#stok20-page .kriter-select-wrap input.vs-select--input {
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

#stok20-page .kriter-date-box.dx-datebox.dx-texteditor {
  height: var(--kriter-field-height);
  min-height: var(--kriter-field-height);
}

#stok20-page .kriter-input-wrap .kriter-clear-btn {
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

#stok20-page .kriter-input-wrap.kriter-select-wrap .kriter-clear-btn {
  right: 28px;
}

#stok20-page .kriter-input-wrap .kriter-clear-btn:hover {
  color: #ea5455;
}

.ColumnsAutomatic {
  color: #db4747;
  background-color: aliceblue;
}
</style>