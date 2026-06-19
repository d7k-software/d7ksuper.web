<template>
  <div id="mps-uretim-bildirimi2-page">
    <div class="mps-uretim-align-block">
      <div class="mps-uretim-header-row">
        <div class="mps-uretim-form-col mps-uretim-form-col--left">
          <div class="mps-uretim-kriter-field" v-if="barkodyetkiBilgisi == 'yok'">
            <label class="kriter-label">Barkod Okut</label>
            <div class="kriter-input-wrap">
              <vs-input
                placeholder="Barkod"
                v-model="barcodeCode"
                @input="listele()"
                icon-no-border
                class="w-full kriter-input"
              />
              <button
                v-if="hasTextKriter(barcodeCode)"
                type="button"
                class="kriter-clear-btn"
                title="Temizle"
                @click="clearKriter('barcodeCode')"
              >
                ×
              </button>
            </div>
          </div>
          <div class="mps-uretim-kriter-field" v-if="barkodyetkiBilgisi == 'var'">
            <label class="kriter-label">Barkod Okut</label>
            <div class="kriter-input-wrap">
              <vs-input
                placeholder="Barkod"
                v-model="barcodeCode"
                @input="listele10()"
                icon-no-border
                class="w-full kriter-input"
              />
              <button
                v-if="hasTextKriter(barcodeCode)"
                type="button"
                class="kriter-clear-btn"
                title="Temizle"
                @click="clearKriter('barcodeCode')"
              >
                ×
              </button>
            </div>
          </div>
          <div class="mps-uretim-kriter-field mps-uretim-kriter-field--spaced">
            <label class="kriter-label">Müşteri</label>
            <div class="kriter-input-wrap kriter-input-wrap--readonly">
              <vs-input
                disabled
                class="w-full kriter-input"
                autocomplete="nope"
                v-model="MMPS10E.MUSTERIAD"
              />
            </div>
          </div>
        </div>
        <div class="mps-uretim-form-col mps-uretim-form-col--mid">
          <div class="vx-row mps-uretim-kriter-row">
            <div class="vx-col w-full lg:w-7/12 mps-uretim-kriter-field">
              <label class="kriter-label">Evrak No</label>
              <div class="kriter-input-wrap kriter-input-wrap--readonly">
                <vs-input
                  disabled
                  class="w-full kriter-input"
                  v-model="MMPS10E.EVRAKNO"
                />
              </div>
            </div>
            <div class="vx-col w-full lg:w-5/12 mps-uretim-mps-btn-col">
              <span class="kriter-label kriter-label--spacer" aria-hidden="true">&nbsp;</span>
              <vs-button
                class="w-full mps-uretim-action-btn"
                icon="icon-list"
                icon-pack="feather"
                @click="sipGetir()"
                >MPS NO</vs-button
              >
            </div>
          </div>
          <div class="mps-uretim-kriter-field mps-uretim-kriter-field--spaced">
            <label class="kriter-label">Üretimden Teslim Tarihi</label>
            <div class="kriter-input-wrap kriter-input-wrap--readonly">
              <vs-input
                disabled
                class="w-full kriter-input"
                v-model="MMPS10E.URETIMDENTESTARIH"
              />
            </div>
          </div>
        </div>
        <div class="mps-uretim-form-col mps-uretim-form-col--notes">
          <div class="mps-uretim-notes-row">
            <div class="mps-uretim-note-field">
              <label class="kriter-label">Not1</label>
              <vs-textarea
                height="90px"
                class="w-full mps-uretim-not-textarea"
                disabled
                v-model="MMPS10E.NOTLAR_1"
              />
            </div>
            <div class="mps-uretim-note-field">
              <label class="kriter-label">Not2</label>
              <vs-textarea
                class="w-full mps-uretim-not-textarea"
                height="90px"
                disabled
                v-model="MMPS10E.NOTLAR_2"
              />
            </div>
          </div>
        </div>
      </div>

      <div ref="gridWrapper" class="mps-uretim-grid-wrap mps-uretim-grid-section">
        <DxDataGrid
          ref="mainGrid"
          id="gridContainer"
          :data-source="dataSource"
          :columns="columns"
          width="100%"
          :show-borders="true"
          :remote-operations="false"
          column-resizing-mode="widget"
          :column-min-width="50"
          :column-auto-width="true"
          :row-alternation-enabled="true"
          :show-row-lines="true"
          :allow-column-reordering="true"
          :allow-column-resizing="true"
          :height="gridHeight"
        >
          <DxEditing
            :allow-updating="false"
            :allow-adding="false"
            :allow-deleting="false"
            mode="cell"
          />
          <DxFilterPanel :visible="true" />
          <DxFilterRow :visible="true" />
          <DxColumnFixing :enabled="true" />
          <DxPaging :enabled="false" />

          <template #stokTemplate="{ data }">
            <div class="flex flex-wrap">
              <div class="vx-row">
                <div class="vx-col w-full">
                  <vx-tooltip text="Üretim Bildir" position="top">
                    <vs-button
                      color="danger"
                      @click="urtBildir(data.data)"
                      style="
                        padding: 0.2rem 2rem !important;
                        padding-left: 0px !important;
                        width: 40px;
                      "
                    >
                      <vs-avatar
                        style="height: 100%"
                        icon-pack="feather"
                        icon="icon-plus"
                      />
                    </vs-button>
                  </vx-tooltip>
                </div>
              </div>
            </div>
          </template>

          <template #KartTemplate="{ data }">
            <div class="vx-row">
              <div class="vx-col w-full sm:w-3/12">
                <vx-tooltip text="Palet Etiketi" position="top">
                  <vs-button
                    color="success"
                    @click="yazdir(data.data)"
                    style="
                      padding: 0.2rem 1rem !important;
                      padding-left: 0px !important;
                      width: 40px;
                    "
                  >
                    <vs-avatar
                      style="height: 100%"
                      icon-pack="feather"
                      icon="icon-printer"
                    />
                  </vs-button>
                </vx-tooltip>
              </div>

              <div class="vx-col w-full sm:w-3/12"></div>
            </div>
          </template>
        </DxDataGrid>
      </div>
    </div>

    <vs-popup
      fullscreen
      title="Sipariş Seç"
      :active.sync="siparisSecPopup"
      style="z-index: 9 !important"
    >
      <div class="vx-row" style="z-index: 9 !important">
        <div class="vx-col w-full" style="z-index: 9 !important">
          <DxDataGrid
            id="gridContainer"
            :data-source="detaySource"
            :show-borders="true"
            :remote-operations="false"
            :column-min-width="100"
            :show-row-lines="true"
            :word-wrap-enabled="false"
          >
            <DxEditing :allow-adding="false" mode="cell" :use-icons="true" />

            <DxPaging :page-size="20" />
            <DxPager
              :allowed-page-sizes="pageSizes"
              :show-page-size-selector="true"
            />
            <DxHeaderFilter :visible="false" style="z-index: 11 !important" />
            <DxFilterRow :visible="true" style="z-index: 11 !important" />
            <DxFilterPanel :visible="false" style="z-index: 11 !important" />
            <DxColumn data-field="ID" caption="ID" :visible="false" />

            <DxColumn
              :width="123"
              data-field="EVRAKNO"
              caption="Evrak Numarası"
              :allow-editing="false"
              :visible="true"
            />

            <DxColumn
              data-field="MUSTERIAD"
              caption="Müşteri Adı"
              :allow-editing="false"
              :visible="true"
            />
            <DxColumn
              :width="133"
              data-field="KOD"
              caption="Stok Kod"
              :allow-editing="false"
              :visible="true"
            />
            <DxColumn
              data-field="AD"
              caption="Stok Ad"
              :allow-editing="false"
              :visible="true"
            />

            <DxColumn
              :width="120"
              data-field="BAKIYE"
              caption="Bakiye"
              format="#,##0.###"
              data-type="number"
              :allow-editing="false"
              :visible="true"
            />

            <DxColumn
              :width="80"
              data-field="BIRIM"
              caption="Birim"
              :allow-editing="false"
              :visible="true"
            />

            <DxColumn
              :width="133"
              data-field="TARIH"
              caption="Tarih"
              data-type="date"
              format="dd/MM/yyyy"
              :allow-editing="false"
              :visible="true"
            />
            <DxColumn
              :width="120"
              :fixed="true"
              caption="İşlemler"
              fixedPosition="right"
              cellTemplate="template"
            ></DxColumn>

            <template #template="{ data }">
              <div class="vx-row">
                <div class="vx-col lg:w-6/12">
                  <vs-button
                    style="
                      padding: 0.15rem 2rem !important;
                      padding-left: 0px !important;
                      width: 40px;
                    "
                    color="success"
                    @click="siparisAc(data.data)"
                  >
                    <vx-tooltip
                      text="Sipariş Aç"
                      style="text-align: center; margin: auto"
                    >
                      <vs-avatar
                        style="height: 100%"
                        icon-pack="feather"
                        icon="icon-check"
                      />
                    </vx-tooltip>
                  </vs-button>
                </div>
              </div>
            </template>
          </DxDataGrid>
        </div>
      </div>
    </vs-popup>
    <vs-popup
      class="holamundo"
      title="Üretim Bildirim Ekranı"
      :active.sync="popupAdd"
      fullscreen
      style="z-index: 1000 !important"
    >
      <!-- Step 1: Üretim Bildirim Formu -->
      <div
        v-if="uretimBildirimWizardStep === 1"
        class="vx-row mt-3"
        style="height: 700px; max-height: 700px; overflow-y: auto"
      >
        <div class="vx-col w-full">
          <div class="vx-row mt-3">
            <div class="vx-col w-full lg:w-6/12">
              <label>Ürün Deposu</label>
              <vs-select
                autocomplete
                class="selectExample"
                v-model="urunDepo"
                width="100%"
              >
                <vs-select-item
                  :key="index"
                  :value="item"
                  :text="item.KOD + ' - ' + item.AD"
                  v-for="(item, index) in urundepolar"
                />
              </vs-select>
            </div>
            <div class="vx-col w-full lg:w-6/12">
              <label>İmalat Depolar</label>
              <vs-select
                autocomplete
                class="selectExample"
                v-model="imalatDepo"
                width="100%"
              >
                <vs-select-item
                  :key="index"
                  :value="item"
                  :text="item.KOD + ' - ' + item.AD"
                  v-for="(item, index) in imalatdepolar"
                />
              </vs-select>
            </div>
          </div>
          <div class="vx-row mt-3" v-if="selectedRow">
            <div class="vx-col w-full lg:w-12/12">
              <div class="vx-row">
                <div class="vx-col w-full lg:w-4/12">
                  <vs-input
                    disabled
                    :value="selectedRow ? selectedRow.KOD : ''"
                    label="Ürün Kod"
                    class="w-full"
                  />
                </div>
                <div class="vx-col w-full lg:w-8/12">
                  <vs-input
                    disabled
                    :value="selectedRow ? selectedRow.AD : ''"
                    label="Ürün Ad"
                    class="w-full"
                  />
                </div>
              </div>
            </div>
          </div>
          <div class="vx-row mt-3">
            <div class="vx-col w-full lg:w-3/12">
              <vs-input
                class="w-full"
                type="number"
                v-model="request.paketMiktar"
                label="Paket Miktarı"
              />
            </div>
            <div class="vx-col lg:w-3/12">
              <vs-input
                class="w-full"
                type="number"
                v-model="request.paketIcerikMiktar"
                label="Paket İçerik Miktarı"
              />
            </div>
            <div class="vx-col lg:w-3/12">
              <vs-input
                class="w-full"
                type="number"
                v-model="toplamMik"
                disabled
                label="Toplam Miktar"
              />
            </div>
            <div class="vx-col lg:w-3/12">
              <vs-input
                class="w-full"
                :value="selectedRow ? selectedRow.SF_SF_UNIT : ''"
                disabled
                label="Birim"
              />
            </div>
          </div>
          <div class="vx-row mt-3">
            <div class="vx-col lg:w-4/12"></div>
            <div class="vx-col lg:w-4/12"></div>
            <div class="vx-col lg:w-4/12">
              <vs-button
                color="success"
                icon-pack="feather"
                icon="icon-arrow-right"
                class="w-full mt-5"
                @click="urtSonraki()"
                >Sonraki
              </vs-button>
            </div>
          </div>
        </div>
      </div>

      <!-- Step 2: Stok20TISatirlari Tablosu -->
      <div
        v-if="uretimBildirimWizardStep === 2"
        class="vx-row mt-3"
        style="height: 700px; max-height: 700px; overflow-y: auto"
      >
        <div class="vx-col w-full">
          <div class="vx-row mb-4">
            <div class="vx-col w-full lg:w-2/12">
              <vs-button
                color="warning"
                icon-pack="feather"
                icon="icon-arrow-left"
                @click="uretimBildirimWizardStep = 1"
              >
                Geri
              </vs-button>
            </div>
            <div class="vx-col w-full lg:w-8/12"></div>
            <div class="vx-col w-full lg:w-2/12">
              <vs-button
                color="warning"
                icon-pack="feather"
                icon="icon-plus"
                class="w-full"
                @click="stokEklePopupAc()"
              >
                Stok Ekle
              </vs-button>
            </div>
          </div>
          <div class="vx-row mb-4">
            <div class="vx-col w-full lg:w-12/12">
              <DxDataGrid
                id="gridContainerUretim"
                :data-source="stok20TISatirlariSource"
                :show-borders="true"
                :remote-operations="false"
                :column-min-width="100"
                :show-row-lines="true"
                :word-wrap-enabled="false"
                height="550px"
                style="z-index: 10000 !important"
              >
                <DxEditing
                  :allow-updating="true"
                  :allow-adding="false"
                  :allow-deleting="false"
                  mode="cell"
                />

                <DxPager
                  :show-page-size-selector="true"
                  allowed-page-sizes="20"
                  :show-info="true"
                />
                <DxHeaderFilter
                  :visible="false"
                  style="z-index: 11 !important"
                />
                <DxFilterRow :visible="true" style="z-index: 11 !important" />
                <DxFilterPanel
                  :visible="false"
                  style="z-index: 11 !important"
                />

                <DxColumn
                  data-field="KOD"
                  caption="Stok Kod"
                  :allow-editing="false"
                  :visible="true"
                  :width="120"
                />
                <DxColumn
                  data-field="AD"
                  caption="Stok Ad"
                  :allow-editing="false"
                  :visible="true"
                />
                <DxColumn
                  data-field="STOK"
                  caption="Stok"
                  data-type="number"
                  format="#,##0.###"
                  :allow-editing="false"
                  :visible="true"
                  :width="130"
                />
                <DxColumn
                  data-field="SF_UNIT"
                  caption="Birim"
                  :allow-editing="false"
                  :visible="true"
                  :width="80"
                />
                <DxColumn
                  data-field="MIKTAR"
                  caption="İhtiyaç Miktarı"
                  data-type="number"
                  format="#,##0.###"
                  :allow-editing="false"
                  :visible="true"
                  :width="130"
                />
                <DxColumn
                  data-field="SENNETUKETTIN"
                  caption="Sen Ne Tükettin"
                  data-type="number"
                  format="#,##0.###"
                  :allow-editing="true"
                  :visible="true"
                  :width="130"
                  cssClass="ColumnsAutomatic"
                />
                <DxColumn
                  data-field="MLZDUSUMU"
                  caption="Mlz Düşümü Yapılmasın"
                  :allow-editing="true"
                  :visible="true"
                  :width="120"
                  :calculate-cell-value="mlzDusumuHesapla"
                  cssClass="ColumnsAutomatic"
                >
                  <DxLookup
                    :data-source="satirTurler"
                    value-expr="KOD"
                    display-expr="AD"
                  />
                </DxColumn>
                <DxColumn
                  caption="İşlemler"
                  :width="100"
                  :allow-editing="false"
                  :fixed="true"
                  fixedPosition="right"
                  cellTemplate="islemlerTemplate"
                />

                <template #islemlerTemplate="{ data }">
                  <div class="vx-row">
                    <div class="vx-col w-full">
                      <vs-button
                        style="
                          padding: 0.15rem 1rem !important;
                          padding-left: 0px !important;
                          width: 40px;
                        "
                        color="danger"
                        @click="satirSil(data.data)"
                      >
                        <vx-tooltip
                          text="Satır Sil"
                          style="text-align: center; margin: auto"
                        >
                          <vs-avatar
                            style="height: 100%"
                            icon-pack="feather"
                            icon="icon-trash-2"
                          />
                        </vx-tooltip>
                      </vs-button>
                    </div>
                  </div>
                </template>
              </DxDataGrid>
            </div>
          </div>
          <div class="vx-row mb-4">
            <div class="vx-col w-full lg:w-8/12"></div>

            <div class="vx-col w-full lg:w-4/12">
              <vs-button
                color="success"
                icon-pack="feather"
                icon="icon-plus"
                class="w-full mt-5"
                @click="uretimKaydet()"
                >Kaydet
              </vs-button>
            </div>
          </div>
        </div>
      </div>
    </vs-popup>
    <vs-popup
      class="holamundo"
      title="Manuel Etiket Yazdır"
      :active.sync="manuelEtiketPopup"
    >
      <div class="vx-row">
        <div class="vx-col w-full lg:w-4/12">
          <label>Personel Seç</label>
          <vs-select
            autocomplete
            class="selectExample"
            v-model="manuelEtiket.PERSKOD"
            width="100%"
          >
            <vs-select-item
              :key="index"
              :value="item.KOD"
              :text="item.KOD + ' - ' + item.AD"
              v-for="(item, index) in getUsers"
            />
          </vs-select>
        </div>
        <div class="vx-col w-full lg:w-4/12">
          <label>Miktar</label>
          <vs-input
            class="w-full"
            v-model="manuelEtiket.MIKTAR"
            type="number"
          />
        </div>
        <div class="vx-col w-full lg:w-4/12"></div>
      </div>

      <div class="vx-row mt-5">
        <div class="vx-col lg:w-8/12">
          <label>Açıklama</label>
          <vs-textarea v-model="manuelEtiket.ACIKLAMA" />
        </div>

        <div class="vx-col lg:w-4/12 mt-6">
          <vs-button
            color="success"
            class="w-full mt-6"
            @click="manuelEtiketKaydet()"
            >Yazdır
          </vs-button>
        </div>
      </div>
    </vs-popup>
    <vs-popup title="Yazdırılacak Sayfa Sayısı" :active.sync="sayfaSayisiPopup">
      <div class="vx-row" style="z-index: 90 !important">
        <div class="vx-col w-full lg:w-4/12" style="z-index: 90 !important">
          <vs-input
            v-model="yazdırmaSayisi"
            type="number"
            label="Sayfa Sayısı"
          />
        </div>
        <div class="vx-col lg:w-4/12"></div>
        <div class="vx-col w-full lg:w-4/12" style="z-index: 90 !important">
          <vs-button
            color="success"
            style="margin-bottom: 10px;float right !important"
            icon-pack="feather"
            icon="icon-plus"
            class="w-full mt-5"
            @click="htmlAyarla()"
            >Yazdır
          </vs-button>
        </div>
      </div>
    </vs-popup>
    <vs-popup title="Stok Ekle" :active.sync="stokEklePopup" fullscreen>
      <div class="vx-row">
        <div class="vx-col w-full lg:w-9/12">
          <vs-input
            class="w-full"
            label="Ürün Ara"
            v-model="urunsearchInput"
            @input="urunAraGetir"
          />
        </div>
        <div class="vx-col w-full lg:w-3/12 mt-5">
          <vs-button
            color="success"
            class="w-full mt-1"
            @click="stokEkleSeçilenleriEkle()"
          >
            Seçilenleri Ekle
          </vs-button>
        </div>
      </div>
      <div class="vx-row mt-3" style="height: 600px">
        <div class="vx-col w-full">
          <DxDataGrid
            id="gridContainerStokEkle"
            ref="gridStokEkle"
            :data-source="stokEkleSource"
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
            @selection-changed="onStokEkleSelectionChanged"
          >
            <DxEditing
              :allow-updating="false"
              :allow-adding="false"
              :allow-deleting="false"
              mode="cell"
            />
            <DxSelection
              select-all-mode="allPages"
              show-check-boxes-mode="always"
              mode="multiple"
            />
            <DxPager
              :allowed-page-sizes="pageSizes"
              :show-page-size-selector="true"
            />
            <DxPaging :page-size="100" />
            <DxFilterRow :visible="true" />
            <DxFilterPanel :visible="true" />
            <DxColumn data-field="GUID" caption="GUID" :visible="false" />

            <DxColumn
              :width="180"
              data-field="KOD"
              caption="Stok Kodu"
              :allow-editing="false"
            ></DxColumn>

            <DxColumn
              data-field="AD"
              caption="Stok Adı"
              :allow-editing="false"
            />

            <DxColumn
              :width="120"
              data-field="SF_MIKTAR"
              caption="Depo Miktar"
              alignment="right"
              format="#,##0.###"
              data-type="number"
              :allow-editing="false"
            ></DxColumn>

            <DxColumn
              :width="60"
              data-field="SF_SF_UNIT"
              caption="Birim"
              :allow-editing="false"
            ></DxColumn>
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
  DxItem,
} from "devextreme-vue/data-grid";
import "vue-form-wizard/dist/vue-form-wizard.min.css";
import { DxScrollView } from "devextreme-vue/scroll-view";
import * as lang from "vuejs-datepicker/src/locale";
import "flatpickr/dist/flatpickr.css";
import DatePicker from "vue2-datepicker";
import "vue2-datepicker/index.css";
import notify from "devextreme/ui/notify";
import moment from "moment";
import DataSource from "devextreme/data/data_source";
import ArrayStore from "devextreme/data/array_store";
import yaziciServisi from "../../yaziciServisi";
var emitter = require("tiny-emitter/instance");
import { Base64 } from "js-base64";
import etiketServisi from "../../etiketServisi.js";
import vSelect from "vue-select";
import axios from "axios";
import {
  setupContentAreaHeight,
  teardownContentAreaHeight,
  updateContentHeight,
} from "../dinamicviewer/dinamicContentHeight";
export default {
  props: ["url", "comp"],
  components: {
    vSelect,
    notify,
    DatePicker,
    moment,
    ArrayStore,
    DataSource,
    DxScrollView,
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
    axios,
  },
  data() {
    return {
      barkodyetkiBilgisi: "yok",
      fasonbutonyetkisi: false,
      manuelEtiketYazdir: false,
      gridHeight: 400,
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
      stok20TISatirlariSource: new DataSource({
        store: new ArrayStore({
          data: null,
          key: "GUID",
        }),
      }),
      siparisWizardStep: 1,
      selectedSiparisRow: null,
      siparisSecPopup: false,
      uretimBildirimWizardStep: 1,
      popupAdd: false,
      selectedRow: null,
      pageSizes: [20, 50, 100, 200, 500],
      filterBuilderPopupPosition: {
        of: window,
        at: "top",
        my: "top",
        offset: { y: 10 },
      },
      barcodeCode: "",
      urunDepo: "",
      urundepolar: [],
      imalatDepo: "",
      imalatdepolar: [],
      request: {
        paketMiktar: "",
        paketIcerikMiktar: "",
        toplamMiktar: "",
      },
      MMPS10E: {
        EVRAKNO: "",
        MUSTERIAD: "",
        URETIMDENTESTARIH: "",
        NOTLAR_1: "",
        NOTLAR_2: "",
      },
      manuelEtiket: {
        ACIKLAMA: "",
        KOD: "",
        AD: "",
        PERSKOD: "",
        MIKTAR: 0,
        MUSTERIKOD: "",
        MUSTERIAD: "",
        SIPNO: "",
        BARKOD: "",
        D7KUSER: "",
        TARIH: "",
      },
      getUsers: [],
      manuelEtiketYazdir: false,
      manuelEtiketPopup: false,
      manuelEtiketRow: null,
      yazdırmaSayisi: 1,
      htmlEtiketi: "",
      sayfaSayisiPopup: false,
      stokEklePopup: false,
      stokEkleSource: new DataSource({
        store: new ArrayStore({
          data: null,
          key: "GUID",
        }),
      }),
      urunsearchInput: "",
      selectedStokRows: [],
      satirTurler: [
        { KOD: "E", AD: "Evet" },
        { KOD: "", AD: " " },
      ],
      columns: [
        {
          visibleIndex: 0,
          caption: "ID",
          dataField: "ID",
          dataType: "string",
          visible: false,
        },
        {
          id: "statu",
          alignment: "center",
          caption: "A/K",
          dataField: "ACIK_KAPALI",
          dataType: "string",
          visible: true,
          width: 90,
        },

        {
          caption: "Üretim",
          dataType: "string",
          width: 60,
          visible: true,
          cellTemplate: "stokTemplate",
        },
        {
          caption: "Stok Kodu",
          dataField: "KOD",
          dataType: "string",
          visible: true,
          width: 150,
        },
        {
          caption: "Stok Adı",
          dataField: "AD",
          dataType: "string",
          visible: true,
        },
        {
          caption: "Açıklama",
          dataField: "NOTE0",
          dataType: "string",
          visible: true,
        },
        {
          cssClass: "ColumnsColor",
          caption: "Miktar",
          dataField: "MIKTAR",
          format: "#,##0.###",
          dataType: "number",
          visible: true,
          width: "120px",
        },

        {
          cssClass: "ColumnsColor",
          caption: "Üretilen Miktar",
          dataField: "URTMIKTAR",
          format: "#,##0.###",
          dataType: "number",
          visible: true,
          width: "120px",
        },
        {
          cssClass: "ColumnsColor",
          caption: "Bakiye",
          dataField: "URETIMBAKIYE",
          format: "#,##0.###",
          dataType: "number",
          visible: true,
          width: "120px",
        },

        {
          caption: "Birim",
          dataField: "SF_SF_UNIT",
          dataType: "string",
          visible: true,
          width: "60px",
        },
        {
          dataField: "ACTION_CARIKART",
          caption: "İşlemler",
          dataType: "string",
          width: 225,
          visible: true,
          fixed: true,
          fixedPosition: "right",
          cellTemplate: "KartTemplate",
        },
      ],
    };
  },
  created() {
    this.imalatdepolariGetir();
    this.urundepolariGetir();
    this.butonbasmaYetkisi();
    this.manuelYazdirmaYetkisi();
    this.getPersonel();
    this.fasonbutonbasmaYetkisi();
  },
  mounted() {
    setupContentAreaHeight(this, "gridWrapper", "gridHeight");
    this.$nextTick(() => this.updateGridHeight());
  },
  beforeDestroy() {
    teardownContentAreaHeight(this);
  },
  computed: {
    toplamMik() {
      this.request.toplamMiktar =
        this.request.paketIcerikMiktar * this.request.paketMiktar;

      return this.request.toplamMiktar;
    },
  },
  methods: {
    updateGridHeight() {
      updateContentHeight(this, "gridWrapper", "gridHeight");
      this.$nextTick(() => {
        const grid = this.$refs.mainGrid;
        if (grid && grid.instance) {
          grid.instance.updateDimensions();
        }
      });
    },
    hasTextKriter(value) {
      return value != null && String(value).trim() !== "";
    },
    clearKriter(field) {
      if (field === "barcodeCode") {
        this.barcodeCode = "";
      }
    },
    async uretimKaydet() {
      // console.log("uretimKaydet çağrıldı, selectedRow:", this.selectedRow);
      //console.log("stok20TISatirlariSource:", this.stok20TISatirlariSource.store()._array);
      //console.log("Toplam Miktar:", this.request.paketIcerikMiktar * this.request.paketMiktar);

      if (this.urunDepo == "" || this.urunDepo == null) {
        notify("Depo Seçimi Boş Olamaz..", "error", 2000);
        return;
      }
      if (this.imalatDepo == "" || this.imalatDepo == null) {
        notify("Depo Seçimi Boş Olamaz..", "error", 2000);
        return;
      }
      if (
        this.request.paketMiktar == 0 ||
        this.request.paketMiktar == null ||
        this.request.paketMiktar == ""
      ) {
        notify("Paket Miktar Kontrol Ediniz..", "error", 2000);
        return;
      }
      if (
        this.request.paketIcerikMiktar == 0 ||
        this.request.paketIcerikMiktar == null ||
        this.request.paketIcerikMiktar == ""
      ) {
        notify("Paket İçerik Miktar Kontrol Ediniz..", "error", 2000);
        return;
      }
      if (
        this.request.toplamMiktar == 0 ||
        this.request.toplamMiktar == null ||
        this.request.toplamMiktar == ""
      ) {
        notify("Toplam Miktar Kontrol Ediniz..", "error", 2000);
        return;
      }
      var satirlar = this.stok20TISatirlariSource.store()._array;
      const req = [];
      satirlar.forEach((or) => {
        const reqItem = {
          KOD: or.KOD,
          AD: or.AD,
          TUKETMENGEREKENMIKTAR: or.MIKTAR,
          BIRIM: or.SF_UNIT,
          SENNETUKETTIN:
            or.SENNETUKETTIN === null ||
            or.SENNETUKETTIN === undefined ||
            or.SENNETUKETTIN === ""
              ? 0
              : Number(or.SENNETUKETTIN),
          MLZDUSUMU: or.MLZDUSUMU,
        };
        req.push(reqItem);
      });

      var jsonmodel = {
        EVRAKNO: this.MMPS10E.EVRAKNO,
        AD: this.selectedRow.AD,
        KOD: this.selectedRow.KOD,
        PAKETMIKTAR: this.request.paketMiktar,
        PAKETICERIKMIKTAR: this.request.paketIcerikMiktar,
        TOPLAMMIKTAR: this.toplamMik,
        IUNIT: this.selectedRow.IUNIT,
        AMBCODE: this.urunDepo.KOD,
        IMALATAMBCODE: this.imalatDepo.KOD,
        ARTNO: this.selectedRow.ARTNO,
        TRNUM: this.selectedRow.TRNUM,
        SF_VRI_VR_R3: this.selectedRow.SF_VRI_VR_R3,
        SATIRLAR: req,
      };
      

      var jsonconvert = JSON.stringify(jsonmodel);

      var request = {
        FunctionName: "d7kRun",
        MacroName: "D7KSUP007",
        JsonParams: jsonconvert,
        MacroKey: "MMPS10EUretimBildirimOlustur2",
      };

      // buraya dialog ekleyelim üretimi kaydeymek istiyormusunuz soralım
      this.$vs.dialog({
        title: "Üretim Kaydet",
        text: "Üretim Kaydetmek İstediğinizden Emin Misiniz ?",
        color: "warning",
        position: "top-center",
        acceptText: "Evet",
        cancelText: "Vazgeç",
        accept: async () => {
          this.$vs.loading();
          try {
            await this.$http
              .post("Com/RunMacroWithAuth", request)
              .then(async (response0) => {
                this.$vs.loading.close();
                var response = JSON.parse(response0.data.data);
                if (response.result == true) {
                  this.$vs.notify({
                    color: "success",
                    title: "Başarılı",
                    text: "İşlem Başarılı",
                  });
                  this.selectedRow.URTMIKTAR =
                    Number(this.selectedRow.URTMIKTAR) + Number(this.toplamMik);

                  if (Number(this.selectedRow.URETIMBAKIYE) > 0) {
                    this.selectedRow.URETIMBAKIYE =
                      Number(this.selectedRow.URETIMBAKIYE) -
                      Number(this.toplamMik);
                  }

                  this.popupAdd = false;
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
          } catch {
            this.$vs.loading.close();
            this.$vs.dialog({
              color: "danger",
              title: "Web Hatası",
              text: "Web tarafın bir sorun oluştu sistem yöneticiniz ile görüşünüz.!",
              acceptText: "Kapat",
              accept: null,
            });
          }
        },
      });
    },

    stokEklePopupAc() {
      this.stokEklePopup = true;
      this.urunsearchInput = "";
      this.stokEkleSource = new DataSource({
        store: new ArrayStore({
          data: null,
          key: "GUID",
        }),
      });
    },
    async urunAraGetir() {
      if (!this.urunsearchInput || this.urunsearchInput.length < 4) {
        return;
      }

      this.stokEkleSource = new DataSource({
        store: new ArrayStore({
          data: null,
          key: "GUID",
        }),
      });

      this.$vs.loading();
      this.kriterler1 = {
        metin1: this.imalatDepo ? this.imalatDepo.KOD : "",
        metin2: "BOS",
        metin3: this.urunsearchInput.toUpperCase(),
        queryKey: "DepodakiUrunleriAraGetir",
      };

      await this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then((resX) => {
          var degerT = JSON.parse(resX.data.data.dataJson);

          if (degerT && degerT.length > 0) {
            degerT.forEach((or) => {
              this.stokEkleSource
                .store()
                .insert(or)
                .then(() => this.stokEkleSource.reload());
            });
          }
          this.$vs.loading.close();
        })
        .catch((er) => {
          this.$vs.loading.close();
          this.$vs.notify({
            title: "Hata",
            text:
              er.response && er.response.data
                ? er.response.data.Message
                : "Sorgu hatası oluştu",
            color: "red",
            position: "top-center",
          });
        });
    },
    onStokEkleSelectionChanged(e) {
      this.selectedStokRows = e.selectedRowsData;
    },
    stokEkleSeçilenleriEkle() {
      if (!this.selectedStokRows || this.selectedStokRows.length === 0) {
        this.$vs.notify({
          title: "Uyarı",
          text: "Lütfen en az bir stok seçiniz",
          color: "warning",
          position: "top-center",
        });
        return;
      }

      // Mevcut tablodaki stok kodlarını al
      var mevcutSatirlar = this.stok20TISatirlariSource.items();
      var mevcutStokKodlari = mevcutSatirlar
        .map((satir) => (satir.KOD ? satir.KOD.trim() : ""))
        .filter((kod) => kod !== "");

      var evrakNo = this.MMPS10E.EVRAKNO;
      var eklenenSayisi = 0;
      var atlananSayisi = 0;
      var atlananKodlar = [];

      for (var i = 0; i < this.selectedStokRows.length; i++) {
        var stok = this.selectedStokRows[i];
        var stokKod = stok.KOD ? stok.KOD.trim() : "";

        // Eğer bu stok kodu zaten tabloda varsa, ekleme
        if (mevcutStokKodlari.includes(stokKod)) {
          atlananSayisi++;
          atlananKodlar.push(stokKod);
          continue;
        }

        var newRow = {
          GUID: this.generateGUID(),
          EVRAKNO: evrakNo,
          TRNUM: "",
          SRNUM: "",
          JOBNO: "",
          KOD: stok.KOD,
          AD: stok.AD,
          MIKTAR: 0,
          STOK: stok.SF_MIKTAR || 0,
          SF_UNIT: stok.SF_SF_UNIT || "",
          SENNETUKETTIN: 0,
          MLZDUSUMU: "",
        };

        this.stok20TISatirlariSource
          .store()
          .insert(newRow)
          .then(() => this.stok20TISatirlariSource.reload());

        // Eklenen stok kodunu listeye ekle (aynı seçimde duplicate kontrolü için)
        mevcutStokKodlari.push(stokKod);
        eklenenSayisi++;
      }

      this.stokEklePopup = false;
      this.selectedStokRows = [];

      // Mesaj göster
      var mesaj = "";
      if (eklenenSayisi > 0 && atlananSayisi > 0) {
        mesaj = `${eklenenSayisi} Ürün eklendi, ${atlananSayisi} ürün atlandı (zaten mevcut)`;
        this.$vs.notify({
          title: "Bilgi",
          text: mesaj,
          color: "warning",
          position: "top-center",
        });
      } else if (eklenenSayisi > 0) {
        mesaj = `${eklenenSayisi} ürün eklendi`;
        this.$vs.notify({
          title: "Başarılı",
          text: mesaj,
          color: "success",
          position: "top-center",
        });
      } else {
        mesaj = "Seçilen stoklar zaten tabloda mevcut";
        this.$vs.notify({
          title: "Uyarı",
          text: mesaj,
          color: "warning",
          position: "top-center",
        });
      }
    },
    generateGUID() {
      return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(
        /[xy]/g,
        function (c) {
          var r = (Math.random() * 16) | 0,
            v = c == "x" ? r : (r & 0x3) | 0x8;
          return v.toString(16);
        }
      );
    },
    satirSil(rowData) {
      // Kullanıcıya soru sor
      this.$vs.dialog({
        type: "confirm",
        color: "danger",
        title: "Satır Silme",
        text: "Bu satırı silmek istediğinize emin misiniz?",
        acceptText: "Evet",
        cancelText: "Hayır",
        accept: () => {
          // Kullanıcı onayladı, satırı sil
          // Key olarak EVRAKNO, TRNUM, SRNUM kombinasyonu kullanılıyor
          var key = rowData.GUID;
          this.stok20TISatirlariSource
            .store()
            .remove(key)
            .then(() => {
              this.stok20TISatirlariSource.reload();
              this.$vs.notify({
                title: "Başarılı",
                text: "Satır silindi",
                color: "success",
                position: "top-center",
              });
            })
            .catch((error) => {
              console.error("Satır silme hatası:", error);
              this.$vs.notify({
                title: "Hata",
                text: "Satır silinirken hata oluştu",
                color: "danger",
                position: "top-center",
              });
            });
        },
      });
    },
    mlzDusumuHesapla(data) {
      // DevExtreme'de data.data veya direkt data olabilir
      var rowData = data.data || data;

      if (!rowData) return "";

      var stok = rowData.STOK != null ? parseFloat(rowData.STOK) || 0 : 0;

      // Önce "Sen Ne Tükettin" kontrolü yapılmalı (öncelikli)
      if (rowData.SENNETUKETTIN != null) {
        var senNeTukettin = parseFloat(rowData.SENNETUKETTIN) || 0;

        // Eğer 0'dan büyük ve stoktan küçük ise boş dön (diğer kontrollere bakma)
        if (senNeTukettin > 0 && senNeTukettin < stok) {
          return "";
        }

        // Eğer stoktan fazla ise "E" dön
        if (senNeTukettin > stok) {
          return "E";
        }
      }

      // Sonra İhtiyaç miktarı (MIKTAR) kontrolü
      if (rowData.MIKTAR != null) {
        var miktar = parseFloat(rowData.MIKTAR) || 0;
        if (miktar > stok) {
          return "E";
        }
      }

      return "";
    },

    async urtSonraki() {
      console.log("urtSonraki çağrıldı, selectedRow:", this.selectedRow);

      // İlk önce selectedRow kontrolü
      if (!this.selectedRow) {
        console.log("selectedRow null/undefined");
        this.$vs.notify({
          title: "Hata",
          text: "Stok bilgisi bulunamadı..",
          color: "danger",
          position: "top-center",
        });
        return;
      }

      if (!this.urunDepo || this.urunDepo == "") {
        this.$vs.notify({
          title: "Hata",
          text: "Ürün Deposu seçimi boş olamaz..",
          color: "danger",
          position: "top-center",
        });
        return;
      }
      if (!this.imalatDepo || this.imalatDepo == "") {
        this.$vs.notify({
          title: "Hata",
          text: "İmalat Deposu seçimi boş olamaz..",
          color: "danger",
          position: "top-center",
        });
        return;
      }
      if (
        !this.request.paketMiktar ||
        this.request.paketMiktar == 0 ||
        this.request.paketMiktar == null ||
        this.request.paketMiktar == ""
      ) {
        this.$vs.notify({
          title: "Hata",
          text: "Paket Miktar kontrol ediniz..",
          color: "danger",
          position: "top-center",
        });
        return;
      }
      if (
        !this.request.paketIcerikMiktar ||
        this.request.paketIcerikMiktar == 0 ||
        this.request.paketIcerikMiktar == null ||
        this.request.paketIcerikMiktar == ""
      ) {
        this.$vs.notify({
          title: "Hata",
          text: "Paket İçerik Miktar kontrol ediniz..",
          color: "danger",
          position: "top-center",
        });
        return;
      }

      // Toplam miktarı hesapla
      var toplamMiktarHesaplanan =
        this.request.paketIcerikMiktar * this.request.paketMiktar;
      if (!toplamMiktarHesaplanan || toplamMiktarHesaplanan == 0) {
        this.$vs.notify({
          title: "Hata",
          text: "Toplam Miktar kontrol ediniz..",
          color: "danger",
          position: "top-center",
        });
        return;
      }

      // MpsUretimBildirimiTuketilmesiGerekenHammaddeler sorgusunu çağır
      var evrakNo = this.MMPS10E.EVRAKNO;
      var imalatDepoKod = this.imalatDepo.KOD;
      var toplamMiktarStr = toplamMiktarHesaplanan.toString();

      this.stok20TISatirlariSource = new DataSource({
        store: new ArrayStore({
          data: null,
          key: "GUID",
        }),
      });

      this.kriterler1 = {
        metin1: evrakNo ? evrakNo.trim() : "",
        metin2: imalatDepoKod ? imalatDepoKod.trim() : "",
        metin3: toplamMiktarStr,
        queryKey: "MpsUretimBildirimiTuketilmesiGerekenHammaddeler",
      };

      this.$vs.loading();
      await this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then((resX) => {
          var degerT = JSON.parse(resX.data.data.dataJson);

          if (degerT && degerT.length > 0) {
            degerT.forEach((or) => {
              this.stok20TISatirlariSource
                .store()
                .insert(or)
                .then(() => this.stok20TISatirlariSource.reload());
            });
            console.log(
              "MpsUretimBildirimiTuketilmesiGerekenHammaddeler verileri:",
              degerT
            );
            console.log("Alanlar:", Object.keys(degerT[0]));
          } else {
            console.log(
              "MpsUretimBildirimiTuketilmesiGerekenHammaddeler verileri: []"
            );
            console.log("Alanlar: []");
          }
          this.$vs.loading.close();
          this.uretimBildirimWizardStep = 2;
        })
        .catch((er) => {
          this.$vs.loading.close();
          this.$vs.notify({
            title: "Hata",
            text:
              er.response && er.response.data
                ? er.response.data.Message
                : "Sorgu hatası oluştu",
            color: "red",
            position: "top-center",
          });
        });
    },

    async fasonEtiket(data) {
      var evrakNo = this.MMPS10E.EVRAKNO;
      etiketServisi.evrakSec(
        "",
        "MMPS10GetStok20E",
        "MpsGetStok20T",
        "",
        "GetStok20TFason",
        "pasif",
        evrakNo
      );
      emitter.emit("EvrakGoruntuleAc", evrakNo.trim());
    },
    async urtBildir(data) {
      if (!data || !data.KOD) {
        this.$vs.notify({
          title: "Hata",
          text: "Stok kodu bulunamadı!",
          color: "danger",
          position: "top-center",
        });
        return;
      }

      this.selectedRow = data;

      this.uretimBildirimWizardStep = 1;
      this.popupAdd = true;
      this.request.paketMiktar = 0;
      this.request.paketIcerikMiktar = 0;

      // DataSource'u temizle
      this.stok20TISatirlariSource = new DataSource({
        store: new ArrayStore({
          data: null,
          key: "GUID",
        }),
      });
    },
    async listele10() {
      if (this.barcodeCode.length == 10 || this.barcodeCode.length > 10) {
        this.kriterler1 = {
          metin1: this.barcodeCode.trim(),
          queryKey: "MMPS10EEvrakGetirKriterli",
        };
        this.$vs.loading();
        await this.$http
          .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
          .then(async (response) => {
            this.$vs.loading.close();
            this.barcodeCode = "";
            if (response.status == 200) {
              var cevap = JSON.parse(response.data.data.dataJson);

              if (cevap != null) {
                if (cevap.length > 0) {
                  cevap = cevap[0];
                  this.MMPS10E.EVRAKNO = cevap.EVRAKNO;
                  this.MMPS10E.MUSTERIAD = cevap.MUSTERIAD;
                  this.MMPS10E.URETIMDENTESTARIH = cevap.URETIMDENTESTARIH;
                  this.MMPS10E.NOTLAR_1 = cevap.NOTLAR_1;
                  this.MMPS10E.NOTLAR_2 = cevap.NOTLAR_2;

                  // satırları getircem

                  var kriterler1 = {
                    metin1: this.MMPS10E.EVRAKNO.trim(),
                    queryKey: "MMPS10TMSatirBilgileri",
                  };
                  await this.$http
                    .post("v1/Dynamic/GetQueryReplaceData", kriterler1)
                    .then((resX) => {
                      this.dataSource = new DataSource({
                        store: new ArrayStore({
                          data: null,
                        }),
                      });
                      var satirlar = JSON.parse(resX.data.data.dataJson);
                      satirlar.forEach((or) => {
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

                  //
                } else {
                  this.$vs.loading.close();
                  this.$vs.notify({
                    title: "Hata",
                    text: "İş Emri Bulunamadı..!",
                    color: "danger",
                    position: "top-center",
                  });

                  this.dataSource = new DataSource({
                    store: new ArrayStore({
                      data: null,
                    }),
                  });
                  this.MMPS10E.EVRAKNO = "";
                  this.MMPS10E.MUSTERIAD = "";
                  this.MMPS10E.URETIMDENTESTARIH = "";
                  this.MMPS10E.NOTLAR_1 = "";
                  this.MMPS10E.NOTLAR_2 = "";
                  return;
                }
              } else {
                this.$vs.loading.close();
                this.$vs.notify({
                  title: "Hata",
                  text: "İş Emri Bulunamadı..!",
                  color: "danger",
                  position: "top-center",
                });
                this.dataSource = new DataSource({
                  store: new ArrayStore({
                    data: null,
                  }),
                });
                this.MMPS10E.EVRAKNO = "";
                this.MMPS10E.MUSTERIAD = "";
                this.MMPS10E.URETIMDENTESTARIH = "";
                this.MMPS10E.NOTLAR_1 = "";
                this.MMPS10E.NOTLAR_2 = "";
                return;
              }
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
      }
    },
    async listele() {
      this.kriterler1 = {
        metin1: this.barcodeCode.trim(),
        queryKey: "MMPS10EEvrakGetirKriterli",
      };
      this.$vs.loading();
      await this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then(async (response) => {
          this.$vs.loading.close();
          this.barcodeCode = "";
          if (response.status == 200) {
            var cevap = JSON.parse(response.data.data.dataJson);

            if (cevap != null) {
              if (cevap.length > 0) {
                cevap = cevap[0];
                this.MMPS10E.EVRAKNO = cevap.EVRAKNO;
                this.MMPS10E.MUSTERIAD = cevap.MUSTERIAD;
                this.MMPS10E.URETIMDENTESTARIH = cevap.URETIMDENTESTARIH;
                this.MMPS10E.NOTLAR_1 = cevap.NOTLAR_1;
                this.MMPS10E.NOTLAR_2 = cevap.NOTLAR_2;

                // satırları getircem

                var kriterler1 = {
                  metin1: this.MMPS10E.EVRAKNO.trim(),
                  queryKey: "MMPS10TMSatirBilgileri",
                };
                await this.$http
                  .post("v1/Dynamic/GetQueryReplaceData", kriterler1)
                  .then((resX) => {
                    this.dataSource = new DataSource({
                      store: new ArrayStore({
                        data: null,
                      }),
                    });
                    var satirlar = JSON.parse(resX.data.data.dataJson);
                    satirlar.forEach((or) => {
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

                //
              } else {
                this.$vs.loading.close();
                this.$vs.notify({
                  title: "Hata",
                  text: "İş Emri Bulunamadı..!",
                  color: "danger",
                  position: "top-center",
                });

                this.dataSource = new DataSource({
                  store: new ArrayStore({
                    data: null,
                  }),
                });
                this.MMPS10E.EVRAKNO = "";
                this.MMPS10E.MUSTERIAD = "";
                this.MMPS10E.URETIMDENTESTARIH = "";
                this.MMPS10E.NOTLAR_1 = "";
                this.MMPS10E.NOTLAR_2 = "";
                return;
              }
            } else {
              this.$vs.loading.close();
              this.$vs.notify({
                title: "Hata",
                text: "İş Emri Bulunamadı..!",
                color: "danger",
                position: "top-center",
              });
              this.dataSource = new DataSource({
                store: new ArrayStore({
                  data: null,
                }),
              });
              this.MMPS10E.EVRAKNO = "";
              this.MMPS10E.MUSTERIAD = "";
              this.MMPS10E.URETIMDENTESTARIH = "";
              this.MMPS10E.NOTLAR_1 = "";
              this.MMPS10E.NOTLAR_2 = "";
              return;
            }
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
    async sipGetir() {
      this.detaySource = new DataSource({
        store: new ArrayStore({
          data: null,
          key: "ID",
        }),
      });
      this.kriterler1 = {
        queryKey: "MMPS10EEvraklariGetir",
      };
      this.$vs.loading();
      await this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then((resX) => {
          var degerT = JSON.parse(resX.data.data.dataJson);

          degerT.forEach((or) => {
            this.detaySource
              .store()
              .insert(or)
              .then(() => this.detaySource.reload());
          });
          this.$vs.loading.close();
          this.siparisSecPopup = true;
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
    },
    async siparisAc(data) {
      this.siparisSecPopup = false;
      var evrakno = data.EVRAKNO;
      this.kriterler1 = {
        metin1: evrakno.trim(),
        queryKey: "MMPS10EEvrakGetirKriterli",
      };
      this.$vs.loading();
      await this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then(async (response) => {
          this.$vs.loading.close();
          this.barcodeCode = "";
          if (response.status == 200) {
            var cevap = JSON.parse(response.data.data.dataJson);

            if (cevap != null) {
              if (cevap.length > 0) {
                cevap = cevap[0];
                this.MMPS10E.EVRAKNO = cevap.EVRAKNO;
                this.MMPS10E.MUSTERIAD = cevap.MUSTERIAD;
                this.MMPS10E.URETIMDENTESTARIH = cevap.URETIMDENTESTARIH;
                this.MMPS10E.NOTLAR_1 = cevap.NOTLAR_1;
                this.MMPS10E.NOTLAR_2 = cevap.NOTLAR_2;

                // satırları getircem

                var kriterler1 = {
                  metin1: this.MMPS10E.EVRAKNO.trim(),
                  queryKey: "MMPS10TMSatirBilgileri",
                };
                await this.$http
                  .post("v1/Dynamic/GetQueryReplaceData", kriterler1)
                  .then((resX) => {
                    this.dataSource = new DataSource({
                      store: new ArrayStore({
                        data: null,
                      }),
                    });
                    var satirlar = JSON.parse(resX.data.data.dataJson);
                    satirlar.forEach((or) => {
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

                //
              } else {
                this.$vs.loading.close();
                this.$vs.notify({
                  title: "Hata",
                  text: "İş Emri Bulunamadı..!",
                  color: "danger",
                  position: "top-center",
                });

                this.dataSource = new DataSource({
                  store: new ArrayStore({
                    data: null,
                  }),
                });
                this.MMPS10E.EVRAKNO = "";
                this.MMPS10E.MUSTERIAD = "";
                this.MMPS10E.URETIMDENTESTARIH = "";
                this.MMPS10E.NOTLAR_1 = "";
                this.MMPS10E.NOTLAR_2 = "";
                return;
              }
            } else {
              this.$vs.loading.close();
              this.$vs.notify({
                title: "Hata",
                text: "İş Emri Bulunamadı..!",
                color: "danger",
                position: "top-center",
              });
              this.dataSource = new DataSource({
                store: new ArrayStore({
                  data: null,
                }),
              });
              this.MMPS10E.EVRAKNO = "";
              this.MMPS10E.MUSTERIAD = "";
              this.MMPS10E.URETIMDENTESTARIH = "";
              this.MMPS10E.NOTLAR_1 = "";
              this.MMPS10E.NOTLAR_2 = "";
              return;
            }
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

      var evrakNo = this.MMPS10E.EVRAKNO;
      yaziciServisi.evrakSec(evrakNo, this.comp.key, this.$http);
    },
    async imalatdepolariGetir() {
      this.kriterler1 = {
        queryKey: "MMPS10EImalatDepoGetir",
      };
      var response = await this.$http.post(
        "v1/Dynamic/GetQueryReplaceData",
        this.kriterler1
      );
      this.imalatdepolar = JSON.parse(response.data.data.dataJson);
      var imalatVarsayilan = this.imalatdepolar.filter((s) => {
        return s.VARSAYILAN === 1;
      });
      if (imalatVarsayilan.length > 0) {
        this.imalatDepo = imalatVarsayilan[0];
      } else {
        this.imalatDepo = "";
      }
    },
    async urundepolariGetir() {
      this.kriterler1 = {
        queryKey: "MMPS10EUrunDepoGetir",
      };
      var response = await this.$http.post(
        "v1/Dynamic/GetQueryReplaceData",
        this.kriterler1
      );

      this.urundepolar = JSON.parse(response.data.data.dataJson);

      var urunVarsayilan = this.urundepolar.filter((s) => {
        return s.VARSAYILAN === 1;
      });
      if (urunVarsayilan.length > 0) {
        this.urunDepo = urunVarsayilan[0];
      } else {
        this.urunDepo = "";
      }
    },

    async yazdir(data) {
      var evrakNo = this.MMPS10E.EVRAKNO;

      etiketServisi.evrakSec(
        "",
        "MMPS10GetStok20E",
        "MpsGetStok20T",
        "",
        "GetStok20T",
        "pasif",
        evrakNo
      );
      emitter.emit("EvrakGoruntuleAc", evrakNo.trim());
    },

    async butonbasmaYetkisi() {
      var userData = JSON.parse(localStorage.getItem("UserData"));
      var customerIdCode = userData.companies[0].customerId;
      this.$http
        .get("v1/User/GetComponentSettings?Id=" + customerIdCode)
        .then((cevapYetkisi) => {
          var yetkiKontrol = cevapYetkisi.data.data;
          yetkiKontrol.forEach((or) => {
            if (or.key == "BarkodOkutmaAlanıAktif") {
              this.barkodyetkiBilgisi = "var";
            }
          });
        });

      return;
    },
    async fasonbutonbasmaYetkisi() {
      var userData = JSON.parse(localStorage.getItem("UserData"));
      var customerIdCode = userData.companies[0].customerId;
      this.$http
        .get("v1/User/GetComponentSettings?Id=" + customerIdCode)
        .then((cevapYetkisi) => {
          var yetkiKontrol = cevapYetkisi.data.data;
          yetkiKontrol.forEach((or) => {
            if (or.key == "FasonYazdirGozuksun") {
              if (or.value == "Evet") {
                this.fasonbutonyetkisi = true;
              }
            }
          });
        });

      return;
    },
    async manuelYazdirmaYetkisi() {
      var userData = JSON.parse(localStorage.getItem("UserData"));
      var customerIdCode = userData.companies[0].customerId;
      this.$http
        .get("v1/User/GetComponentSettings?Id=" + customerIdCode)
        .then((cevapYetkisi) => {
          var yetkiKontrol = cevapYetkisi.data.data;

          yetkiKontrol.forEach((or) => {
            if (or.key == "ManuelEtiketYazdir") {
              if (or.value == "Evet") {
                this.manuelEtiketYazdir = true;
              } else {
                this.manuelEtiketYazdir = false;
              }
            }
          });
        });

      return;
    },
    // manuel Etiket Alanı
    async manuelEtiketSelect(row) {
      this.manuelEtiketRow = row;
      var user = JSON.parse(localStorage.getItem("UserData"));
      this.manuelEtiket = {
        ACIKLAMA: "",
        KOD: row.KOD,
        AD: row.AD,
        PERSKOD: "",
        MIKTAR: 0,
        MUSTERIKOD: "",
        MUSTERIAD: this.MMPS10E.MUSTERIAD,
        SIPNO: row.CHSIPNO,
        BARKOD: "",
        D7KUSER: user.email,
        TARIH: moment(new Date()).format("DD/MM/YYYY"),
      };
      this.manuelEtiketPopup = true;
    },
    async manuelEtiketKaydet() {
      if (
        this.manuelEtiket.PERSKOD == "" ||
        this.manuelEtiket.PERSKOD == null
      ) {
        notify("Personel Seçimi Zorunlu..!", "error", 2000);
        return;
      }
      if (
        this.manuelEtiket.ACIKLAMA == "" ||
        this.manuelEtiket.ACIKLAMA == null
      ) {
        notify("Açıklama Zorunlu..!", "error", 2000);
        return;
      }
      if (this.manuelEtiket.MIKTAR == "" || this.manuelEtiket.MIKTAR == null) {
        notify("Miktar Zorunlu..!", "error", 2000);
        return;
      }
      this.manuelEtiket.BARKOD =
        moment(new Date()).format("DD/MM/YYYY-") + this.manuelEtiket.PERSKOD;
      this.$vs.loading();
      this.manuelEtiketPopup = false;
      var jsonconvert = JSON.stringify(this.manuelEtiket);
      var request = {
        FunctionName: "d7kRun",
        MacroName: "D7KSUP007",
        JsonParams: jsonconvert,
        MacroKey: "ManuelEtiketOlustur",
      };
      await this.$http
        .post("Com/RunMacroWithAuth", request)
        .then(async (response0) => {
          var response = JSON.parse(response0.data.data);
          if (response.result == true) {
            this.$vs.loading.close();
            var etiket = await this.etiketGetir("KoliEtiketi");
            if (etiket == null) {
              notify("Etiket bulunamadı..!", "error", 2000);
              return;
            }
            var etiketLabel = await this.manuelEtiketDuzenle(
              etiket.labelData,
              this.manuelEtiketRow
            );
            if (etiket.etiketBoyut == null || etiket.etiketBoyut == "100X70") {
              this.zplGetir(etiketLabel);
            } else if (
              etiket.etiketBoyut != null &&
              etiket.etiketBoyut == "100X100"
            ) {
              this.zplGetir100X100(etiketLabel);
            } else if (
              etiket.etiketBoyut != null &&
              etiket.etiketBoyut == "100X80"
            ) {
              this.zplGetir100X80(etiketLabel);
            }
          } else {
            this.$vs.loading.close();
            this.$vs.notify({
              title: "Hata",
              text:
                "İşlem Hatalı Lütfen Tekrar Deneyiniz !!" + response.message,
              color: "danger",
              position: "top-center",
              time: 6000,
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
    async manuelEtiketDuzenle(etiket, satir) {
      etiket = etiket.replaceAll(
        "@Ref01",
        satir.Ref01 == undefined ? "" : satir.Ref01
      );
      etiket = etiket.replaceAll(
        "@Ref02",
        satir.Ref02 == undefined ? "" : satir.Ref02
      );

      etiket = etiket.replaceAll(
        "@LotNumber",
        satir.LotNumber == undefined ? "" : satir.LotNumber
      );
      etiket = etiket.replaceAll(
        "@ProductCode",
        satir.KOD == undefined ? "" : satir.KOD
      );
      etiket = etiket.replaceAll("@Aciklama", this.manuelEtiket.ACIKLAMA);

      etiket = etiket.replaceAll(
        "RefBarcodeValue",
        moment(new Date()).format("DD/MM/YYYY-") + this.manuelEtiket.PERSKOD
      );

      if (satir.AD != undefined) {
        if (satir.AD.length > 32) {
          var ilkParca = satir.AD.substring(0, 35);
          var ikinciParca = satir.AD.substring(35);
          etiket = etiket.replaceAll(
            "@RefLong01",
            ilkParca == undefined ? "" : ilkParca
          );
          etiket = etiket.replaceAll(
            "@RefLong02",
            ikinciParca == undefined ? "" : ikinciParca
          );
        } else {
          etiket = etiket.replaceAll(
            "@RefLong01",
            satir.AD == undefined ? "" : satir.AD
          );
          etiket = etiket.replaceAll("@RefLong02", "");
        }
      }

      etiket = etiket.replaceAll(
        "@UnitFormatted",
        this.manuelEtiket.MIKTAR + " AD"
      );

      if (this.MMPS10E.MUSTERIAD != undefined) {
        if (this.MMPS10E.MUSTERIAD.length > 35) {
          var ilk = this.MMPS10E.MUSTERIAD.substring(0, 35);
          var ikinci = this.MMPS10E.MUSTERIAD.substring(35);
          etiket = etiket.replaceAll(
            "@MusteriAd01",
            ilk == undefined ? "" : ilk
          );
          etiket = etiket.replaceAll(
            "@MusteriAd02",
            ikinci == undefined ? "" : ikinci
          );
        } else {
          etiket = etiket.replaceAll(
            "@MusteriAd01",
            this.MMPS10E.MUSTERIAD == undefined ? "" : this.MMPS10E.MUSTERIAD
          );
          etiket = etiket.replaceAll("@MusteriAd02", "");
        }
      } else {
        etiket = etiket.replaceAll("@MusteriAd01", "");
        etiket = etiket.replaceAll("@MusteriAd02", "");
      }

      etiket = etiket.replaceAll(
        "@Sipno",
        this.MMPS10E.EVRAKNO + " - " + satir.CHSIPNO
      );

      etiket = etiket.replaceAll(
        "@TARIH",
        moment(new Date()).format("DD/MM/YYYY")
      );

      etiket = etiket.replace("İ", "I"); // İ harfi -> I harfi
      etiket = etiket.replace("Ğ", "G"); // ğ harfi -> g harfi
      etiket = etiket.replace("Ü", "U"); // ü harfi -> u harfi
      etiket = etiket.replace("Ş", "S"); // ş harfi -> s harfi
      etiket = etiket.replace("Ç", "C"); // ç harfi -> c harfi
      etiket = etiket.replace("Ö", "O"); // ö harfi -> o harfi

      return etiket;
    },
    async zplGetir(etiketLabel) {
      const data = {
        zpl: Base64.encode(etiketLabel), // Buraya gönderilecek base64 ZPL verisini yazın
        width: 100,
        height: 70,
      };

      axios
        .post("https://zplconvert.d7ksuper.com/zpl/generate", data)
        .then((response) => {
          var htmlticket =
            "<html><head><title>Etiket</title></head><body class='document'><div class='page' style='z-index:5'><div class='subpage' style='z-index:5;margin-top:0'><img style='width:98mm;height:68mm' src='@TICKET'></div></div></body><style>body{margin:0;padding:0;background-color:#fafafa;font:12pt Tahoma}.page{width:98mm;min-height:68mm;padding:0mm;margin:0mm auto;border-radius:5px;background:#fff;box-shadow:0 0 0 rgba(0,0,0,.1)}.subpage{height:70mm;outline:1mm #fff solid}@media print{body,html{width:100mm;height:70mm}}.button {background-color: #4AC76B;color: white;position: fixed;bottom: 30px;right: 40px;width: 150px;padding: 10px 20px;border: none;border-radius: 5px;cursor: pointer;box-shadow: 0px 0px 10px rgba(0, 0, 0, 0.4);}</style></html>";
          htmlticket = htmlticket.replaceAll("@TICKET", response.data.fileUrl);
          this.htmlEtiketi = htmlticket;
          this.sayfaSayisiPopup = true;
          // Gelen yanıtı işleyin
        })
        .catch((error) => {
          console.error("Error:", error);
          // Hata durumunu işleyin
        });
    },
    async zplGetir100X100(etiketLabel) {
      const data = {
        zpl: Base64.encode(etiketLabel), // Buraya gönderilecek base64 ZPL verisini yazın
        width: 100,
        height: 100,
      };

      axios
        .post("https://zplconvert.d7ksuper.com/zpl/generate", data)
        .then((response) => {
          var htmlticket =
            "<html><head><title>Etiket</title></head><body class='document'><div class='page' style='z-index:5'><div class='subpage' style='z-index:5;margin-top:0'><img style='width:98mm;height:98mm' src='@TICKET'></div></div></body><style>body{margin:0;padding:0;background-color:#fafafa;font:12pt Tahoma}.page{width:98mm;min-height:68mm;padding:0mm;margin:0mm auto;border-radius:5px;background:#fff;box-shadow:0 0 0 rgba(0,0,0,.1)}.subpage{height:100mm;outline:1mm #fff solid}@media print{body,html{width:100mm;height:100mm}}.button {background-color: #4AC76B;color: white;position: fixed;bottom: 30px;right: 40px;width: 150px;padding: 10px 20px;border: none;border-radius: 5px;cursor: pointer;box-shadow: 0px 0px 10px rgba(0, 0, 0, 0.4);}</style></html>";
          htmlticket = htmlticket.replaceAll("@TICKET", response.data.fileUrl);
          this.htmlEtiketi = htmlticket;
          this.sayfaSayisiPopup = true;
          // Gelen yanıtı işleyin
        })
        .catch((error) => {
          console.error("Error:", error);
          // Hata durumunu işleyin
        });
    },
    async zplGetir100X80(etiketLabel) {
      const data = {
        zpl: Base64.encode(etiketLabel), // Buraya gönderilecek base64 ZPL verisini yazın
        width: 100,
        height: 80,
      };

      axios
        .post("https://zplconvert.d7ksuper.com/zpl/generate", data)
        .then((response) => {
          var htmlticket =
            "<html><head><title>Etiket</title></head><body class='document'><div class='page' style='z-index:5'><div class='subpage' style='z-index:5;margin-top:0'><img style='width:98mm;height:78mm' src='@TICKET'></div></div></body><style>body{margin:0;padding:0;background-color:#fafafa;font:12pt Tahoma}.page{width:98mm;min-height:68mm;padding:0mm;margin:0mm auto;border-radius:5px;background:#fff;box-shadow:0 0 0 rgba(0,0,0,.1)}.subpage{height:80mm;outline:1mm #fff solid}@media print{body,html{width:100mm;height:80mm}}.button {background-color: #4AC76B;color: white;position: fixed;bottom: 30px;right: 40px;width: 150px;padding: 10px 20px;border: none;border-radius: 5px;cursor: pointer;box-shadow: 0px 0px 10px rgba(0, 0, 0, 0.4);}</style></html>";
          htmlticket = htmlticket.replaceAll("@TICKET", response.data.fileUrl);
          this.htmlEtiketi = htmlticket;
          this.sayfaSayisiPopup = true;
        })
        .catch((error) => {
          console.error("Error:", error);
          // Hata durumunu işleyin
        });
      // return (
      //   "http://api.labelary.com/v1/printers/6dpmm/labels/5.3x4.24/0/" +
      //   etiketLabel
      // );
    },
    async etiketGetir(selectedEtiket) {
      var etiketAdi = selectedEtiket;
      var response = await this.$http.get("v1/User/GetLabel?key=" + etiketAdi);
      if (response.status == 200) {
        var etiketMetni = response.data.data;

        return etiketMetni;
      } else {
        return "HATA";
      }
    },
    async getPersonel() {
      this.kriterler1 = {
        queryKey: "PersonelKodAdGetir",
      };
      var response = await this.$http.post(
        "v1/Dynamic/GetQueryReplaceData",
        this.kriterler1
      );

      this.getUsers = JSON.parse(response.data.data.dataJson);
    },
    async htmlAyarla() {
      if (this.yazdırmaSayisi == null || this.yazdırmaSayisi == 0) {
        notify("Yazdırma sayısı 0 dan büyük olmalı...!");
        return;
      }
      var html = "";

      for (var i = 0; i < this.yazdırmaSayisi; i++) {
        html = html + this.htmlEtiketi;
      }

      var disp_setting =
        "toolbar=no,location=no,directories=no,menubar=no, scrollbars=no,width=1000, height=1000";
      var myWindow = window.open("", "", disp_setting);
      myWindow.document.open();

      myWindow.document.write(html);

      // var button = myWindow.document.createElement("button");
      // button.innerHTML = "Yazdır";
      // button.className = "button";
      // button.addEventListener("click", () => {
      //   myWindow.print();
      // });
      // var body = myWindow.document.getElementsByTagName("body")[0];
      // body.appendChild(button);
      myWindow.document.close();
      myWindow.focus();
      this.sayfaSayisiPopup = false;
    },
  },
};
</script>

<style>
#mps-uretim-bildirimi2-page {
  --kriter-field-height: 36px;
  width: 100%;
  max-width: 100%;
  min-width: 0;
  box-sizing: border-box;
}

#mps-uretim-bildirimi2-page .mps-uretim-align-block {
  width: 100%;
  max-width: 100%;
  min-width: 0;
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

#mps-uretim-bildirimi2-page .mps-uretim-align-block .vx-row {
  margin-left: 0;
  margin-right: 0;
}

#mps-uretim-bildirimi2-page .mps-uretim-header-row {
  display: grid;
  grid-template-columns: 25% 25% minmax(0, 1fr);
  align-items: start;
  width: 100%;
  max-width: 100%;
  gap: 8px;
  box-sizing: border-box;
}

#mps-uretim-bildirimi2-page .mps-uretim-form-col {
  min-width: 0;
}

#mps-uretim-bildirimi2-page .mps-uretim-kriter-field {
  min-width: 0;
}

#mps-uretim-bildirimi2-page .mps-uretim-kriter-field--spaced {
  margin-top: 8px;
}

#mps-uretim-bildirimi2-page .mps-uretim-notes-row {
  display: flex;
  align-items: flex-start;
  width: 100%;
  gap: 8px;
}

#mps-uretim-bildirimi2-page .mps-uretim-note-field {
  flex: 1 1 0;
  min-width: 0;
}

#mps-uretim-bildirimi2-page .mps-uretim-kriter-row {
  margin-left: 0;
  margin-right: 0;
  margin-bottom: 0;
}

#mps-uretim-bildirimi2-page .mps-uretim-align-block .mps-uretim-kriter-row > .vx-col {
  padding-left: 4px;
  padding-right: 4px;
}

#mps-uretim-bildirimi2-page .mps-uretim-align-block .mps-uretim-form-col--left .mps-uretim-kriter-field:first-child .kriter-input-wrap {
  padding-left: 0;
}

#mps-uretim-bildirimi2-page .mps-uretim-grid-section {
  width: 100%;
  max-width: 100%;
  min-width: 0;
  margin-top: 8px;
  padding: 0;
  box-sizing: border-box;
}

#mps-uretim-bildirimi2-page .mps-uretim-grid-wrap {
  width: 100%;
  max-width: 100%;
  min-width: 0;
}

#mps-uretim-bildirimi2-page .mps-uretim-grid-wrap .dx-datagrid,
#mps-uretim-bildirimi2-page .mps-uretim-grid-wrap .dx-datagrid-rowsview,
#mps-uretim-bildirimi2-page .mps-uretim-grid-wrap .dx-datagrid-headers {
  width: 100% !important;
  max-width: 100%;
  box-sizing: border-box;
}

#mps-uretim-bildirimi2-page .kriter-label {
  display: block;
  margin: 0 0 2px 0;
  padding: 0;
  line-height: 1.2;
  font-size: 0.85rem;
}

#mps-uretim-bildirimi2-page .kriter-label--spacer {
  visibility: hidden;
  user-select: none;
}

#mps-uretim-bildirimi2-page .kriter-input-wrap {
  position: relative;
  min-height: var(--kriter-field-height);
}

#mps-uretim-bildirimi2-page .kriter-input-wrap--readonly .vs-con-input,
#mps-uretim-bildirimi2-page .kriter-input-wrap--readonly .vs-con-input-label {
  width: 100%;
  margin-bottom: 0 !important;
}

#mps-uretim-bildirimi2-page .kriter-input-wrap--readonly .vs-input--input,
#mps-uretim-bildirimi2-page .kriter-input-wrap .kriter-input .vs-input--input,
#mps-uretim-bildirimi2-page .vs-input.kriter-input .vs-input--input {
  height: var(--kriter-field-height) !important;
  min-height: var(--kriter-field-height) !important;
  padding-top: 0 !important;
  padding-bottom: 0 !important;
  padding-left: 9px !important;
  padding-right: 28px !important;
  line-height: var(--kriter-field-height) !important;
  font-size: 14px !important;
  border-radius: 4px;
  box-sizing: border-box;
}

#mps-uretim-bildirimi2-page .kriter-input-wrap .vs-con-input,
#mps-uretim-bildirimi2-page .kriter-input-wrap .vs-con-input-label {
  width: 100%;
  margin-bottom: 0 !important;
}

#mps-uretim-bildirimi2-page .kriter-input-wrap .kriter-clear-btn {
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

#mps-uretim-bildirimi2-page .kriter-input-wrap .kriter-clear-btn:hover {
  color: #ea5455;
}

#mps-uretim-bildirimi2-page .mps-uretim-action-btn,
#mps-uretim-bildirimi2-page .mps-uretim-action-btn.vs-button {
  height: var(--kriter-field-height) !important;
  min-height: var(--kriter-field-height) !important;
  max-height: var(--kriter-field-height) !important;
  padding: 0 6px !important;
  border-radius: 4px;
  box-sizing: border-box;
  font-size: 12px !important;
}

#mps-uretim-bildirimi2-page .mps-uretim-action-btn .vs-button-text {
  padding: 0 !important;
  line-height: 1 !important;
}

#mps-uretim-bildirimi2-page .mps-uretim-not-textarea,
#mps-uretim-bildirimi2-page .mps-uretim-not-textarea .vs-textarea {
  width: 100%;
}

#mps-uretim-bildirimi2-page .mps-uretim-not-textarea .vs-textarea {
  margin-top: 0;
  margin-bottom: 0;
}

@media (max-width: 991px) {
  #mps-uretim-bildirimi2-page .mps-uretim-header-row {
    grid-template-columns: 1fr;
  }
}
</style>
