<template>
  <div id="siparis-ihtiyac-planlama-page">
    <div class="vx-row mb-0">
      <div class="vx-col w-full">
        <div ref="gridWrapper" class="w-full">
          <dx-data-grid
            ref="gridRef"
            :data-source="dataSource"
            :key-expr="'KOD'"
            width="100%"
            :height="gridHeight"
            :show-borders="true"
            :column-auto-width="true"
            :row-alternation-enabled="true"
            :hover-state-enabled="true"
            :allow-column-reordering="true"
            :allow-column-resizing="true"
            :column-resizing-mode="'widget'"
            :word-wrap-enabled="true"
            :remote-operations="false"
            :loading-timeout="0"
            :repaint-changes-only="true"
            @context-menu-preparing="onContextMenuPreparing"
            @selection-changed="onSelectionChanged"
            @toolbar-preparing="onToolbarPreparing"
          >
            <DxSelection mode="multiple" show-check-boxes-mode="always" />
            <dx-load-panel :enabled="loading" />
            <dx-filter-row :visible="true" />
            <dx-search-panel
              :visible="true"
              :width="250"
              placeholder="Ara..."
            />
            <dx-paging :page-size="25" />
            <dx-pager
              :show-page-size-selector="true"
              :allowed-page-sizes="[10, 25, 50, 100]"
              :show-info="true"
            />

            <!-- Kolonlar -->
            <dx-column data-field="KOD" caption="Alt Kod" />
            <dx-column data-field="AD" caption="Alt Ad" />

            <dx-column
              data-field="TOPLAM_IHTIYAC"
              caption="Toplam İhtiyaç"
              alignment="right"
              data-type="number"
              :format="{ type: 'fixedPoint', precision: 3 }"
              :customize-text="toplamIhtiyacCustomizeText"
            />

            <dx-column
              data-field="SERBEST_STOK_MIKTARI"
              caption="Serbest Stok"
              alignment="right"
              data-type="number"
              :format="{ type: 'fixedPoint', precision: 0 }"
            />
            <dx-column
              v-if="!AykaTemplate"
              data-field="REZERVE_STOK_MIKTARI"
              caption="Rezerve Stok"
              alignment="right"
              data-type="number"
              :format="{ type: 'fixedPoint', precision: 0 }"
            />
            <dx-column
              v-if="!AykaTemplate"
              data-field="IS_EMRI_MIKTARI"
              caption="İş Emri Miktarı"
              alignment="right"
              data-type="number"
              :format="{ type: 'fixedPoint', precision: 0 }"
            />
            <dx-column
              data-field="SATINALMA_TALEBI_MIKTARI"
              caption="Satınalma Talebi"
              alignment="right"
              data-type="number"
              :format="{ type: 'fixedPoint', precision: 0 }"
            />
            <dx-column
              data-field="SATINALMA_SIPARISI_MIKTARI"
              caption="Satınalma Siparişi"
              alignment="right"
              data-type="number"
              :format="{ type: 'fixedPoint', precision: 0 }"
            />
            <dx-column
              v-if="AykaTemplate || kalanGozuksun"
              caption="Kalan İhtiyaç"
              alignment="right"
              data-type="number"
              :calculate-cell-value="getKalanIhtiyac"
              :format="{ type: 'fixedPoint', precision: 2 }"
              :cell-template="kalanIhtiyacCellTemplate"
            />
            <dx-column
              data-field="SF_SF_UNIT"
              caption="Birim"
              alignment="right"
            />

            <dx-summary>
              <dx-total-item
                name="toplamIhtiyac"
                column="TOPLAM_IHTIYAC"
                summary-type="sum"
                :customize-text="toplamIhtiyacSummaryCustomizeText"
              />
            </dx-summary>

            <dx-export :enabled="true" file-name="SiparisIhtiyacPlanlama" />

            <template #siparisIhtiyacToolbarKriter>
              <div class="siparis-ihtiyac-toolbar-kriter" @click.stop>
                <div
                  class="kriter-input-wrap siparis-ihtiyac-toolbar-field"
                  :class="{
                    'kriter-input-wrap--error': isKriterLabelError('siparisNo'),
                    'kriter-input-wrap--readonly':
                      stokKodu.trim() !== '' || Number(miktar) > 0,
                  }"
                >
                  <vs-input
                    v-model="siparisNo"
                    :disabled="stokKodu.trim() !== '' || Number(miktar) > 0"
                    placeholder="Sipariş numarası..."
                    class="w-full kriter-input siparis-ihtiyac-toolbar-input"
                  />
                  <button
                    v-if="
                      hasTextKriter(siparisNo) &&
                      stokKodu.trim() === '' &&
                      !(Number(miktar) > 0)
                    "
                    type="button"
                    class="kriter-clear-btn"
                    title="Temizle"
                    @click="clearKriter('siparisNo')"
                  >
                    ×
                  </button>
                </div>

                <div
                  class="kriter-input-wrap siparis-ihtiyac-toolbar-field"
                  :class="{
                    'kriter-input-wrap--error': isKriterLabelError('stokKodu'),
                    'kriter-input-wrap--readonly': siparisNo.trim() !== '',
                  }"
                >
                  <vs-input
                    v-model="stokKodu"
                    :disabled="siparisNo.trim() !== ''"
                    placeholder="Stok kodu..."
                    class="w-full kriter-input siparis-ihtiyac-toolbar-input"
                  />
                  <button
                    v-if="hasTextKriter(stokKodu) && siparisNo.trim() === ''"
                    type="button"
                    class="kriter-clear-btn"
                    title="Temizle"
                    @click="clearKriter('stokKodu')"
                  >
                    ×
                  </button>
                </div>

                <div
                  class="siparis-ihtiyac-toolbar-field siparis-ihtiyac-toolbar-miktar"
                  :class="{
                    'kriter-input-wrap--error': isKriterLabelError('miktar'),
                    'kriter-input-wrap--readonly': siparisNo.trim() !== '',
                  }"
                >
                  <vs-input-number
                    v-model="miktar"
                    :disabled="siparisNo.trim() !== ''"
                    min="0"
                    step="1"
                    class="w-full"
                  />
                </div>
              </div>
            </template>
          </dx-data-grid>
        </div>
      </div>

      <!-- Grup Kodları Popup -->
      <grup-popup
        class="holamundo"
        :title="aktifPopupBaslik"
        :tabloAdi="aktifPopupTablo"
        :kosul="aktifPopupEvrakNo"
        :veriler="aktifPopupVeriler"
        :active.sync="aktifPopupAc"
        @veridegisimiemit="veridegisimi"
      />

      <!-- İÇ SATIN ALMA TALEP POPUP (normal vs-popup, içi DevExtreme grid) -->
      <vs-popup
        class="holamundo"
        title="İç Satın Alma Talep Oluştur"
        :active.sync="popupIcTalep"
        fullscreen
        style="z-index: 1000 !important"
      >
        <div class="vx-row">
          <div class="vx-col w-full lg:w-4/12">
            <div class="w-full">
              <span
                style="font-size: 12px; margin-left: 3px"
                class="text-danger"
                >Talep Eden Bölüm</span
              >
            </div>
            <vx-input-group
              prependClasses="border border-solid border-grey border-r-0"
            >
              <template slot="prepend">
                <div class="prepend-text">
                  <a
                    href="#"
                    @click.prevent="
                      popupAc(
                        'Talep Edilen Bölümler',
                        'GECOUST',
                        'DEPT',
                        talepEdenBolum
                      )
                    "
                    class="flex items-center text-sm"
                  >
                    <feather-icon icon="EditIcon" svgClasses="w-5 h-5" />
                  </a>
                </div>
              </template>
              <vs-select
                :options="talepEdenBolum"
                autocomplete
                class="selectExample"
                label
                v-model="STOK47E.CODEDBOLUM"
                width="100%"
              >
                <vs-select-item
                  :key="index"
                  :value="item.KOD"
                  :text="item.AD"
                  v-for="(item, index) in talepEdenBolum"
                />
              </vs-select>
            </vx-input-group>
          </div>

          <div class="vx-col w-full lg:w-4/12">
            <div class="vx-col w-full">
              <label style="color: red; fontsize: 12px"
                >Talep Eden Personel</label
              >
            </div>
            <v-select
              :filterable="false"
              :options="personeller"
              v-model="secilenPersonel"
              :getOptionLabel="(p) => p.AD"
              @search="personelonSearch"
            >
              <template slot="no-options">Personel ara..</template>
              <template slot="option" slot-scope="option">
                <div class="d-center m-0">
                  {{ option["KOD"] + " - " + option["AD"] }}
                </div>
              </template>
              <template slot="selected-option" slot-scope="option">
                <div class="selected d-center m-0">
                  {{ option["KOD"] + " - " + option["AD"] }}
                </div>
              </template>
            </v-select>
          </div>
          <div class="vx-col w-full lg:w-4/12">
            <vs-input
              type="date"
              label="Talep Edilen Tarih"
              class="w-full"
              v-model="talepForm.talepTarihi"
            />
          </div>
        </div>

        <div class="vx-row mt-2">
          <div class="vx-col w-full lg:w-4/12">
            <div class="w-full">
              <span style="font-size: 12px; margin-left: 3px">Grup Kodu 1</span>
            </div>
            <vx-input-group
              prependClasses="border border-solid border-grey border-r-0"
            >
              <template slot="prepend">
                <div class="prepend-text">
                  <a
                    href="#"
                    @click.prevent="
                      popupAc('GRUP KODLARI 1', 'GECOUST', 'S47GK1', talepCinsi)
                    "
                    class="flex items-center text-sm"
                  >
                    <feather-icon icon="EditIcon" svgClasses="w-5 h-5" />
                  </a>
                </div>
              </template>
              <vs-select
                :options="talepCinsi"
                autocomplete
                class="selectExample"
                label
                v-model="grupKodlar.GK_1"
                width="100%"
              >
                <vs-select-item
                  :key="index"
                  :value="item.KOD"
                  :text="item.AD"
                  v-for="(item, index) in talepCinsi"
                />
              </vs-select>
            </vx-input-group>
          </div>
          <div class="vx-col sm:w-4/12 w-full">
            <div class="w-full">
              <span style="font-size: 12px; margin-left: 3px">Grup Kodu 2</span>
            </div>
            <div class="w-full">
              <vx-input-group
                prependClasses="border border-solid border-grey border-r-0"
              >
                <template slot="prepend">
                  <div class="prepend-text">
                    <a
                      href="#"
                      @click.prevent="
                        popupAc(
                          'GRUP KODLARI 2',
                          'GECOUST',
                          'S47GK2',
                          satinAlmaSorumlu
                        )
                      "
                      class="flex items-center text-sm"
                    >
                      <feather-icon icon="EditIcon" svgClasses="w-5 h-5" />
                    </a>
                  </div>
                </template>
                <vs-select
                  :options="satinAlmaSorumlu"
                  autocomplete
                  class="selectExample"
                  v-model="grupKodlar.GK_2"
                  width="100%"
                >
                  <vs-select-item
                    :key="index"
                    :value="item.KOD"
                    :text="item.KOD"
                    v-for="(item, index) in satinAlmaSorumlu"
                  />
                </vs-select>
              </vx-input-group>
            </div>
          </div>

          <div class="vx-col sm:w-4/12 w-full">
            <div class="w-full">
              <span style="font-size: 12px; margin-left: 3px">Grup Kodu 3</span>
            </div>
            <div class="w-full">
              <vx-input-group
                prependClasses="border border-solid border-grey border-r-0"
              >
                <template slot="prepend">
                  <div class="prepend-text">
                    <a
                      href="#"
                      @click.prevent="
                        popupAc(
                          'GRUP KODLARI 3',
                          'GECOUST',
                          'S47GK3',
                          satinAlmaTalebi
                        )
                      "
                      class="flex items-center text-sm"
                    >
                      <feather-icon icon="EditIcon" svgClasses="w-5 h-5" />
                    </a>
                  </div>
                </template>
                <vs-select
                  :options="satinAlmaTalebi"
                  autocomplete
                  class="selectExample"
                  v-model="grupKodlar.GK_3"
                  width="100%"
                >
                  <vs-select-item
                    :key="index"
                    :value="item.KOD"
                    :text="item.KOD"
                    v-for="(item, index) in satinAlmaTalebi"
                  />
                </vs-select>
              </vx-input-group>
            </div>
          </div>
        </div>

        <div class="vx-row mt-2">
          <div class="vx-col w-full lg:w-6/12">
            <span style="font-size: 12px; margin-left: 3px">Not </span>
            <vs-input class="w-full" v-model="STOK47E.SIPLEILGILINOTLAR_1" />
          </div>
          <div class="vx-col sm:w-6/12 w-full">
            <div class="w-full">
              <span style="font-size: 12px; margin-left: 3px">Not 2</span>
              <vs-input
                v-model="STOK47E.SIPLEILGILINOTLAR_2"
                class="w-full"
                autocomplete="off"
              />
            </div>
          </div>
        </div>

        <!-- Satırlar: IcSatinAlmaTalebi detay yapısına uygun DevExtreme grid -->
        <div class="vx-row mt-4">
          <div class="vx-col w-full">
            <dx-data-grid
              :data-source="icTalepSatirlari"
              :show-borders="true"
              :remote-operations="false"
              column-resizing-mode="widget"
              :column-min-width="50"
              :row-alternation-enabled="false"
              :allow-column-reordering="true"
              :allow-column-resizing="true"
              :word-wrap-enabled="true"
              :show-row-lines="true"
              height="55vh"
              style="z-index: 10000 !important"
            >
              <dx-editing
                :allow-updating="true"
                :allow-adding="false"
                :allow-deleting="false"
                mode="cell"
              />
              <dx-column :width="70" caption="A/K" data-field="ACIKKAPALI" />
              <dx-column
                :width="180"
                data-field="KOD"
                caption="Stok Kodu"
                :allow-editing="false"
              />
              <dx-column
                :width="260"
                data-field="KOD_STOK00_AD"
                caption="Stok Adı"
                :allow-editing="false"
              />
              <dx-column :width="280" data-field="NOTE0" caption="Açıklama" />
              <dx-column
                :width="260"
                data-field="NONSTOK_AD"
                caption="Stoksuz Ürün Adı"
              />
              <dx-column
                :width="120"
                data-field="SF_MIKTAR"
                caption="Miktar"
                alignment="right"
                format="#,##0.###"
                data-type="number"
              />
              <dx-column :width="80" data-field="SF_SF_UNIT" caption="Birim" />
              <dx-column
                :width="140"
                data-field="RTALEPEDILENTESTARIH"
                caption="Teslim Tarihi"
                data-type="date"
                format="dd/MM/yyyy"
              />
              <dx-column
                :width="120"
                data-field="SATISSIPNO"
                caption="Satış Sipariş No"
              />
              <dx-column data-field="PROJENO" caption="Proje" :width="200">
                <dx-lookup
                  :data-source="projeler"
                  value-expr="EVRAKNO"
                  display-expr="ACIKLAMA"
                />
              </dx-column>
            </dx-data-grid>
          </div>
        </div>

        <div class="vx-row mt-4">
          <div class="vx-col w-full lg:w-3/12 ml-auto">
            <vs-button
              color="success"
              type="filled"
              class="w-full"
              @click="icTalepOnayla"
            >
              Talep Oluştur
            </vs-button>
          </div>
        </div>
      </vs-popup>

      <!-- AYKA TEMPLATE İŞ EMRİ POPUP -->
      <vs-popup
        class="holamundo"
        title="İş Emri Oluştur"
        :active.sync="popupIsEmri"
        fullscreen
        style="z-index: 1000 !important"
      >
        <div class="vx-row items-start">
          <!-- SOL: GRUPEVRAKNO -->
          <div class="vx-col w-full lg:w-3/12">
            <label class="font-semibold text-sm mb-1 block text-danger">
              GRUPEVRAKNO
            </label>
            <vs-input
              v-model="GRUPEVRAKNO"
              readonly
              icon-pack="feather"
              icon="icon-hash"
              placeholder="Hesapla ile otomatik alınır..."
              class="w-full"
            />
          </div>

          <!-- ORTA: CHECKBOXLAR / PICKERLER -->
          <div class="vx-col w-full lg:w-7/12">
            <div class="vx-row">
              <div class="vx-col w-full md:w-4/12">
                <div class="mt-1">
                  <DxCheckBox
                    :value.sync="isEmriSecenekleri.siparisler"
                    text="Siparişler"
                  />
                </div>
                <div class="mt-2">
                  <DxCheckBox
                    :value.sync="isEmriSecenekleri.guvenlikStogu"
                    text="Güvenlik Stoğu"
                  />
                </div>
                <div class="mt-2">
                  <DxCheckBox
                    :value.sync="isEmriSecenekleri.mpsIhtiyac"
                    text="MPS İhtiyaçları"
                  />
                </div>
              </div>

              <div class="vx-col w-full md:w-4/12">
                <div class="mt-1">
                  <DxCheckBox
                    :value.sync="isEmriSecenekleri.serbestStok"
                    text="Serbest Stokları Dikkate Al"
                  />
                </div>
                <div class="mt-2">
                  <DxCheckBox
                    :value.sync="isEmriSecenekleri.rezerveStok"
                    text="Rezerve Stokları Dikkate Al"
                  />
                </div>
                <div class="mt-2">
                  <DxCheckBox
                    :value.sync="isEmriSecenekleri.isemirleri"
                    text="İş Emirlerini Dikkate Al"
                  />
                </div>
              </div>

              <div class="vx-col w-full md:w-4/12">
                <div class="mt-1">
                  <DxCheckBox
                    :value.sync="isEmriSecenekleri.satinalmaTalepleri"
                    text="Satınalma Taleplerini Dikkate Al"
                  />
                </div>
                <div class="mt-2">
                  <DxCheckBox
                    :value.sync="isEmriSecenekleri.satinalmaSiparisleri"
                    text="Satınalma Siparişlerini Dikkate Al"
                  />
                </div>
              </div>
            </div>
          </div>

          <!-- SAĞ: BUTONLAR ALT ALTA -->
          <div class="vx-col w-full lg:w-2/12 ml-auto">
            <div class="vx-row">
              <div class="vx-col w-full">
                <vs-button
                  color="primary"
                  icon-pack="feather"
                  icon="icon-refresh-ccw"
                  type="filled"
                  class="w-full"
                  :disabled="isEmriHesaplamaYukleniyor"
                  @click="isEmriHesapla"
                >
                  Hesapla
                </vs-button>
              </div>

              <div class="vx-col w-full mt-2">
                <vs-button
                  color="success"
                  icon-pack="feather"
                  icon="icon-save"
                  type="filled"
                  class="w-full"
                  :disabled="
                    isEmriHesaplamaYukleniyor || !selectedIsEmriSatirlari.length
                  "
                  @click="isEmriOnayla"
                >
                  İş Emri Oluştur
                </vs-button>
              </div>
            </div>
          </div>
        </div>

        <div class="vx-row mt-4">
          <div class="vx-col w-full">
            <dx-data-grid
              ref="isEmriGridRef"
              :data-source="isEmriHesaplananlar"
              :show-borders="true"
              :remote-operations="false"
              :column-auto-width="true"
              :row-alternation-enabled="true"
              :hover-state-enabled="true"
              :allow-column-reordering="true"
              :allow-column-resizing="true"
              :word-wrap-enabled="true"
              :show-row-lines="true"
              height="70vh"
              @selection-changed="onIsEmriSelectionChanged"
              @context-menu-preparing="onContextMenuPreparing"
            >
              <DxSelection mode="multiple" show-check-boxes-mode="always" />
              <dx-load-panel :enabled="isEmriHesaplamaYukleniyor" />
              <dx-filter-row :visible="true" />
              <dx-search-panel
                :visible="true"
                :width="250"
                placeholder="Ara..."
              />
              <dx-paging :page-size="25" />
              <dx-pager
                :show-page-size-selector="true"
                :allowed-page-sizes="[10, 25, 50, 100]"
                :show-info="true"
              />
              <dx-editing
                :allow-updating="true"
                :allow-adding="false"
                :allow-deleting="false"
                mode="cell"
              />

              <dx-column data-field="ID" caption="ID" :visible="false" />
              <dx-column
                data-field="modul"
                caption="İhtiyaç Tipi"
                :width="150"
                :allow-editing="false"
              />
              <dx-column
                data-field="evrakno"
                caption="Evrak No"
                :width="130"
                :allow-editing="false"
              />
              <dx-column
                data-field="artno"
                caption="Satır ID"
                :width="120"
                :allow-editing="false"
              />
              <dx-column
                data-field="tarih"
                caption="Tarih"
                data-type="date"
                format="dd/MM/yyyy"
                :width="110"
                :allow-editing="false"
              />
              <dx-column
                data-field="kod"
                caption="Stok Kodu"
                :width="140"
                :allow-editing="false"
              />
              <dx-column
                data-field="ad"
                caption="Stok Adı"
                :allow-editing="false"
              />
              <dx-column
                data-field="kalan"
                caption="Miktar"
                alignment="right"
                data-type="number"
                format="#,##0.###"
                :width="120"
                :allow-editing="true"
              />
            </dx-data-grid>
          </div>
        </div>
      </vs-popup>
    </div>
  </div>
</template>

<script>
import contextMenu from "../ui-elements/MixingMenu";
import {
  DxDataGrid,
  DxColumn,
  DxFilterRow,
  DxSearchPanel,
  DxPaging,
  DxPager,
  DxSummary,
  DxTotalItem,
  DxExport,
  DxLoadPanel,
  DxSelection,
  DxEditing,
  DxLookup,
} from "devextreme-vue/data-grid";
import GrupPopup from "../grupPopup.vue";
import vSelect from "vue-select";
import DxCheckBox from "devextreme-vue/check-box";
import moment from "moment";
import {
  setupContentAreaHeight,
  teardownContentAreaHeight,
  updateContentHeight,
} from "../dinamicviewer/dinamicContentHeight";

export default {
  mixins: [contextMenu],
  components: {
    DxDataGrid,
    DxColumn,
    DxFilterRow,
    DxSearchPanel,
    DxPaging,
    DxPager,
    DxSummary,
    DxTotalItem,
    DxExport,
    DxLoadPanel,
    DxSelection,
    DxEditing,
    DxLookup,
    DxCheckBox,
    vSelect,
    GrupPopup,
  },
  data() {
    return {
      dataSource: null,
      siparisNo: "",
      stokKodu: "",
      miktar: 0,
      loading: false,
      kalanGozuksun: false,
      AykaTemplate: false,

      rows: [], // Grid datası
      dipToplam: 0, // Toplam ihtiyaç
      selectedItems: [],
      popupIcTalep: false,
      popupIsEmri: false,
      isEmriHesaplamaYukleniyor: false,
      isEmriHesaplananlar: [],
      selectedIsEmriSatirlari: [],
      GRUPEVRAKNO: "",
      isEmriSecenekleri: {
        serbestStok: false,
        rezerveStok: false,
        isemirleri: false,
        satinalmaTalepleri: false,
        satinalmaSiparisleri: false,
        siparisler: false,
        guvenlikStogu: false,
        mpsIhtiyac: false,
      },
      STOK47E: {
        EVRAKNO: "",
        SIPLEILGILINOTLAR_1: "",
        SIPLEILGILINOTLAR_2: "",
        CODEDBOLUM: "",
      },
      grupKodlar: {
        GK_1: "",
        GK_2: "",
        GK_3: "",
      },
      talepEdenBolum: [],
      talepCinsi: [],
      satinAlmaSorumlu: [],
      satinAlmaTalebi: [],
      aktifPopupBaslik: "",
      aktifPopupTablo: "",
      aktifPopupEvrakNo: "",
      aktifPopupVeriler: [],
      aktifPopupAc: false,
      personeller: [],
      secilenPersonel: null,
      talepForm: {
        talepTarihi: moment().format("YYYY-MM-DD"),
        acikkapali: "A",
      },
      icTalepSatirlari: [],
      kriterler1: {},
      projeler: [],
      gridHeight: 400,
      kriterShowErrors: false,
      kriterInvalidFields: [],
    };
  },
  async created() {
    this.kalanGozuksunMu();
  },
  mounted() {
    setupContentAreaHeight(this, "gridWrapper", "gridHeight");
    this.$nextTick(() => this.updateGridHeight());
  },
  beforeDestroy() {
    teardownContentAreaHeight(this);
  },
  methods: {
    updateGridHeight() {
      updateContentHeight(this, "gridWrapper", "gridHeight");
    },
    onToolbarPreparing(e) {
      if (
        e.toolbarOptions.items.some((item) => item.name === "kriterToolbar")
      ) {
        return;
      }
      const exportIndex = e.toolbarOptions.items.findIndex(
        (item) => item.name === "exportButton"
      );
      const insertIndex =
        exportIndex >= 0 ? exportIndex : e.toolbarOptions.items.length;
      const selectionDisabled = !this.selectedItems.length;

      e.toolbarOptions.items.push({
        location: "center",
        locateInMenu: "never",
        name: "kriterToolbar",
        cssClass: "siparis-ihtiyac-toolbar-kriter-item",
        template: "siparisIhtiyacToolbarKriter",
      });

      e.toolbarOptions.items.splice(insertIndex, 0, {
        location: "after",
        locateInMenu: "never",
        sortIndex: 21,
        widget: "dxButton",
        name: "icSatinalmaButton",
        options: {
          text: "İç Satın Alma",
          hint: "İç Satın Alma",
          icon: "cart",
          stylingMode: "contained",
          disabled: selectionDisabled,
          elementAttr: { class: "siparis-ihtiyac-ic-satinalma-button" },
          onInitialized: (args) => {
            this._icSatinalmaToolbarBtn = args.component;
          },
          onClick: () => this.openIcSatinalma(),
        },
      }, {
        location: "after",
        locateInMenu: "never",
        sortIndex: 22,
        widget: "dxButton",
        name: "isEmriButton",
        options: {
          text: "İş Emri Oluştur",
          hint: "İş Emri Oluştur",
          icon: "columnfield",
          stylingMode: "contained",
          disabled: selectionDisabled,
          elementAttr: { class: "siparis-ihtiyac-is-emri-button" },
          onInitialized: (args) => {
            this._isEmriToolbarBtn = args.component;
          },
          onClick: () => this.openAykaIsEmriHesapla(),
        },
      }, {
        location: "after",
        locateInMenu: "never",
        sortIndex: 23,
        widget: "dxButton",
        name: "listeleButton",
        options: {
          text: "Listele",
          hint: "Listele",
          icon: "bulletlist",
          stylingMode: "contained",
          elementAttr: { class: "dinamic-table-listele-button" },
          onClick: () => this.listele(),
        },
      });
    },
    updateToolbarActionButtons() {
      const disabled = !this.selectedItems.length;
      if (this._icSatinalmaToolbarBtn) {
        this._icSatinalmaToolbarBtn.option("disabled", disabled);
      }
      if (this._isEmriToolbarBtn) {
        this._isEmriToolbarBtn.option("disabled", disabled);
      }
    },
    hasTextKriter(value) {
      return value != null && String(value).trim() !== "";
    },
    clearKriter(field) {
      if (field === "siparisNo") this.siparisNo = "";
      if (field === "stokKodu") this.stokKodu = "";
      if (field === "miktar") this.miktar = 0;
    },
    isKriterLabelError(field) {
      if (!this.kriterShowErrors || !this.kriterInvalidFields.includes(field)) {
        return false;
      }
      return true;
    },
    setKriterErrorsFromValidation(v) {
      this.kriterShowErrors = true;
      if (!v.ok) {
        const no = String(this.siparisNo || "").trim();
        const kod = String(this.stokKodu || "").trim();
        const mikt = Number(this.miktar);
        if (!no && !kod && !(mikt > 0)) {
          this.kriterInvalidFields = ["siparisNo", "stokKodu", "miktar"];
        } else if (no && (kod || mikt > 0)) {
          this.kriterInvalidFields = ["siparisNo", "stokKodu", "miktar"];
        } else if (!no) {
          this.kriterInvalidFields = [];
          if (!kod) this.kriterInvalidFields.push("stokKodu");
          if (!(mikt > 0)) this.kriterInvalidFields.push("miktar");
        }
        return;
      }
      this.kriterInvalidFields = [];
    },
    toplamIhtiyacCustomizeText(e) {
      const val = Number(e.value) || 0;

      return val.toLocaleString("tr-TR", {
        minimumFractionDigits: 0,
        maximumFractionDigits: 3,
      });
    },

    toplamIhtiyacSummaryCustomizeText(e) {
      const val = Number(e.value) || 0;

      return (
        "Toplam: " +
        val.toLocaleString("tr-TR", {
          minimumFractionDigits: 0,
          maximumFractionDigits: 3,
        })
      );
    },

    icTalepOnayla() {
      this.$vs.dialog({
        type: "confirm",
        color: "primary",
        title: "Onay",
        text: "Talep oluşturmak istediğinize emin misiniz?",
        acceptText: "Evet",
        cancelText: "Vazgeç",
        accept: this.icTalepKaydet,
      });
    },

    onSelectionChanged(e) {
      this.selectedItems = e.selectedRowsData || [];
      this.updateToolbarActionButtons();
    },

    onIsEmriSelectionChanged(e) {
      this.selectedIsEmriSatirlari = e.selectedRowsData || [];
    },

    getKalanIhtiyac(row) {
      return (
        (Number(row.TOPLAM_IHTIYAC) || 0) -
        (Number(row.SERBEST_STOK_MIKTARI) || 0) -
        (Number(row.SATINALMA_TALEBI_MIKTARI) || 0) -
        (Number(row.SATINALMA_SIPARISI_MIKTARI) || 0)
      );
    },

    kalanIhtiyacCellTemplate(container, options) {
      const val = Number(options.value) || 0;
      const color = val > 0 ? "red" : "green";

      container.innerHTML = `
        <span style="color:${color}; font-weight:600;">
          ${val.toLocaleString("tr-TR", {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2,
          })}
        </span>
      `;
    },

    openIcSatinalma() {
      if (!this.selectedItems.length) return;

      this.icTalepSatirlari = this.selectedItems.map((x, index) => {
        const serbestStok = Number(x.SERBEST_STOK_MIKTARI) || 0;
        const toplamIhtiyac = Number(x.TOPLAM_IHTIYAC) || 0;
        const kalanIhtiyac = this.getKalanIhtiyac(x);

        const hesaplananMiktar = this.AykaTemplate
          ? kalanIhtiyac > 0
            ? kalanIhtiyac
            : 0
          : serbestStok >= toplamIhtiyac
          ? 0
          : toplamIhtiyac - serbestStok;

        return {
          EVRAKNO: "",
          KOD: x.KOD,
          KOD_STOK00_AD: x.AD,
          SF_MIKTAR: hesaplananMiktar,
          ACIKKAPALI: this.talepForm.acikkapali,
          SATISSIPNO: this.siparisNo || "",
          RTALEPEDILENTESTARIH: this.talepForm.talepTarihi,
          SF_SF_UNIT: x.SF_SF_UNIT,
          NOTE0: "",
          NONSTOK_AD: "",
          PROJENO: null,
          ID: index + 1,

          TOPLAM_IHTIYAC: Number(x.TOPLAM_IHTIYAC) || 0,
          SERBEST_STOK_MIKTARI: Number(x.SERBEST_STOK_MIKTARI) || 0,
          SATINALMA_TALEBI_MIKTARI: Number(x.SATINALMA_TALEBI_MIKTARI) || 0,
          SATINALMA_SIPARISI_MIKTARI: Number(x.SATINALMA_SIPARISI_MIKTARI) || 0,
        };
      });

      this.popupIcTalep = true;
      this.getTalepEdenBolum();
      this.getTalepCinsi();
      this.getProjeler();
    },

    _aykaDagitimSatirlariHazirla() {
      return (this.selectedItems || []).map((x, index) => {
        const toplamIhtiyac = Number(
          x.IHTIYAC_MIKTAR ||
            x.TOPLAM_IHTIYAC ||
            x.SIPARIS_MIKTARI ||
            x.SF_MIKTAR ||
            x.kalan ||
            0
        );

        return {
          KART_TIPI: String(x.KART_TIPI || x.kart_tipi || "U").trim() || "U",
          KOD: x.KOD || x.kod || "",
          AD: x.AD || x.ad || "",
          BIRIM: x.BIRIM || x.SF_SF_UNIT || x.birim || "",
          GUVENLIK_STOGU: Number(x.GUVENLIK_STOGU) || 0,
          SIPARIS_MIKTARI: Number(x.SIPARIS_MIKTARI || toplamIhtiyac) || 0,
          IS_EMRI_IHTIYAC_MIKTAR: Number(x.IS_EMRI_IHTIYAC_MIKTAR) || 0,
          SERBEST_STOK_MIKTARI: Number(x.SERBEST_STOK_MIKTARI) || 0,
          REZERVE_STOK_MIKTARI: Number(x.REZERVE_STOK_MIKTARI) || 0,
          IS_EMRI_MIKTARI: Number(x.IS_EMRI_MIKTARI) || 0,
          SATINALMA_TALEBI_MIKTARI: Number(x.SATINALMA_TALEBI_MIKTARI) || 0,
          SATINALMA_SIPARISI_MIKTARI: Number(x.SATINALMA_SIPARISI_MIKTARI) || 0,
          IHTIYAC_MIKTAR: Number(x.IHTIYAC_MIKTAR || toplamIhtiyac) || 0,
          ID: x.ID || x.id || x.KOD || index + 1,
        };
      });
    },

    _parseDagitimResponse(response) {
      if (!response || !response.data) return [];

      const rawData = response.data.data;
      if (!rawData) return [];

      let parsed = rawData;
      if (typeof parsed === "string") {
        parsed = JSON.parse(parsed);
      }

      let dataMetni = parsed.data || parsed.Data || parsed;
      if (typeof dataMetni === "string") {
        dataMetni = dataMetni.replace(/\#\#\#/g, '"').replace(/###/g, '""');
        return JSON.parse(dataMetni);
      }

      return Array.isArray(dataMetni) ? dataMetni : [];
    },

    _boolToOneZero(value) {
      return value === true ? 1 : 0;
    },

    _isEmriHesaplamaJsonHazirla() {
      return {
        SIPARISNO: this.siparisNo || "",
        SERBESTSTOK: this._boolToOneZero(this.isEmriSecenekleri.serbestStok),
        REZERVESTOK: this._boolToOneZero(this.isEmriSecenekleri.rezerveStok),
        ISEMIRLERI: this._boolToOneZero(this.isEmriSecenekleri.isemirleri),
        SATINALMATALEPLERI: this._boolToOneZero(
          this.isEmriSecenekleri.satinalmaTalepleri
        ),
        SATINALMASIPARISLERI: this._boolToOneZero(
          this.isEmriSecenekleri.satinalmaSiparisleri
        ),
        SIPARISLER: this._boolToOneZero(this.isEmriSecenekleri.siparisler),
        GUVENLIKSTOGU: this._boolToOneZero(
          this.isEmriSecenekleri.guvenlikStogu
        ),
        MPSIHTIYAC: this._boolToOneZero(this.isEmriSecenekleri.mpsIhtiyac),
        SATIRLAR: this._aykaDagitimSatirlariHazirla(),
      };
    },

    openAykaIsEmriHesapla() {
      if (!this.selectedItems.length) {
        this.$vs.notify({
          color: "danger",
          title: "Uyarı",
          text: "Seçili satır yok!",
          position: "top-center",
        });
        return;
      }

      this.popupIsEmri = true;
      this.isEmriHesaplamaYukleniyor = false;
      this.isEmriHesaplananlar = [];
      this.selectedIsEmriSatirlari = [];
      this.GRUPEVRAKNO = "";
    },

    async isEmriHesapla() {
      if (!this.selectedItems.length) {
        this.$vs.notify({
          color: "danger",
          title: "Uyarı",
          text: "Seçili satır yok!",
          position: "top-center",
        });
        return;
      }

      this.isEmriHesaplamaYukleniyor = true;
      this.isEmriHesaplananlar = [];
      this.selectedIsEmriSatirlari = [];
      this.GRUPEVRAKNO = "";

      const request = {
        FunctionName: "d7kRun",
        MacroName: "D7KSUP007",
        JsonParams: JSON.stringify(this._isEmriHesaplamaJsonHazirla()),
        MacroKey: "IhtiyacPlanlamaDagitim",
      };

      try {
        const response = await this.$http.post("Com/RunMacroWithAuth", request);

        if (response.status === 200 && response.data.succeeded === false) {
          this.$vs.dialog({
            color: "danger",
            title: "Makro Hatası",
            text: response.data.message,
            acceptText: "Kapat",
            accept: null,
          });
          return;
        }

        const responseRows = this._parseDagitimResponse(response);
        const uretilecekler = (responseRows || [])
          .filter(
            (x) => String(x.kart_tipi || x.KART_TIPI || "").trim() === "U"
          )
          .map((x, index) => ({
            ...x,
            ID: x.ID || x.id || index + 1,
            modul: x.modul || x.MODUL || "",
            evrakno: x.evrakno || x.EVRAKNO || "",
            artno: x.artno || x.ARTNO || "",
            tarih: x.tarih || x.TARIH || null,
            kod: x.kod || x.KOD || "",
            ad: x.ad || x.AD || "",
            kalan: Number(x.kalan || x.KALAN || x.miktar || x.MIKTAR) || 0,
            musteri: x.musteri || x.MUSTERI || "",
          }))
          .filter((x) => (Number(x.kalan) || 0) > 0);

        this.isEmriHesaplananlar = uretilecekler;

        if (!uretilecekler.length) {
          this.$vs.notify({
            color: "warning",
            title: "Uyarı",
            text: "Hesaplanacak data bulunamadı.",
            position: "top-center",
          });
          return;
        }

        await this.isEmriGrupEvrakNoAl(uretilecekler);

        this.$vs.notify({
          color: "success",
          title: "Başarılı",
          text: "Hesaplama başarılı.",
          position: "top-center",
        });
      } catch (error) {
        this.$vs.notify({
          color: "danger",
          title: "Hata",
          text:
            (error.response &&
              error.response.data &&
              (error.response.data.Message || error.response.data.message)) ||
            "Hesaplama sırasında bir hata oluştu.",
          position: "top-center",
        });
      } finally {
        this.isEmriHesaplamaYukleniyor = false;
      }
    },

    async isEmriGrupEvrakNoAl(satirlar) {
      const seciliSatirlar =
        satirlar && satirlar.length
          ? satirlar
          : this.selectedIsEmriSatirlari && this.selectedIsEmriSatirlari.length
          ? this.selectedIsEmriSatirlari
          : this.isEmriHesaplananlar || [];

      if (!seciliSatirlar.length) {
        this.GRUPEVRAKNO = "";
        return "";
      }

      this.kriterler1 = {
        metin1: this.siparisNo || "",
        metin2: JSON.stringify(seciliSatirlar),
        queryKey: "IsEmriGrupKoduOlustur",
      };

      try {
        const res = await this.$http.post(
          "v1/Dynamic/GetQueryReplaceData",
          this.kriterler1
        );

        let liste = [];

        try {
          liste = JSON.parse(res.data.data.dataJson);
        } catch (e) {
          liste = [];
        }

        this.GRUPEVRAKNO =
          liste && liste.length && liste[0].GRUPEVRAKNO
            ? String(liste[0].GRUPEVRAKNO).trim()
            : "";

        if (!this.GRUPEVRAKNO) {
          return "";
        }

        return this.GRUPEVRAKNO;
      } catch (error) {
        this.GRUPEVRAKNO = "";
        return "";
      }
    },

    isEmriOnayla() {
      this.$vs.dialog({
        type: "confirm",
        color: "primary",
        title: "Onay",
        text: "Seçili satırlar için iş emri oluşturmak istediğinize emin misiniz?",
        acceptText: "Evet",
        cancelText: "Vazgeç",
        accept: this.isEmriKaydet,
      });
    },

    async isEmriKaydet() {
      if (!this.selectedIsEmriSatirlari.length) {
        this.$vs.notify({
          color: "danger",
          title: "Uyarı",
          text: "İş emri oluşturmak için satır seçiniz.",
          position: "top-center",
        });
        return;
      }

      for (let i = 0; i < this.selectedIsEmriSatirlari.length; i++) {
        const satir = this.selectedIsEmriSatirlari[i];
        if (!satir.kalan || Number(satir.kalan) <= 0) {
          this.$vs.notify({
            color: "danger",
            title: "Uyarı",
            text: "Miktarı sıfır olan satır için iş emri oluşturulamaz.",
            position: "top-center",
          });
          return;
        }
      }

      this.$vs.loading();

      const json = {
        GRUPEVRAKNO: this.GRUPEVRAKNO || "",
        SATIRLAR: this.selectedIsEmriSatirlari,
      };

      const request = {
        FunctionName: "d7kRun",
        MacroName: "D7KSUP007",
        JsonParams: JSON.stringify(json),
        MacroKey: "IhtiyacPlanlamaIsEmriOlustur",
      };

      try {
        const response = await this.$http.post("Com/RunMacroWithAuth", request);
        this.$vs.loading.close();

        if (response.status === 200 && response.data.succeeded) {
          this.$vs.notify({
            color: "success",
            title: "Başarılı",
            text: "İş emri oluşturuldu.",
            position: "top-center",
          });

          this.popupIsEmri = false;
          this.isEmriHesaplananlar = [];
          this.selectedIsEmriSatirlari = [];
          this.GRUPEVRAKNO = "";

          await this.listele();
        } else {
          this.$vs.dialog({
            color: "danger",
            title: "Makro Hatası",
            text: response.data.message,
            acceptText: "Kapat",
            accept: null,
          });
        }
      } catch (error) {
        this.$vs.loading.close();
        this.$vs.dialog({
          color: "danger",
          title: "Web Hatası",
          text:
            (error.response &&
              error.response.data &&
              (error.response.data.Message || error.response.data.message)) ||
            "Web tarafında bir sorun oluştu sistem yöneticiniz ile görüşünüz.!",
          acceptText: "Kapat",
          accept: null,
        });
      }
    },

    personelonSearch(search, loading) {
      if (!search || search.length < 4) return;
      loading(true);
      const upper = search.toUpperCase();
      this.personelsearch(loading, upper, this);
    },

    personelsearch(loading, search, vm) {
      vm.kriterler1 = {
        metin1: search,
        queryKey: "Pers00kodAdSource",
      };
      vm.$http
        .post("v1/Dynamic/GetQueryReplaceData", vm.kriterler1)
        .then((res) => {
          vm.personeller = JSON.parse(res.data.data.dataJson);
          loading(false);
        });
    },

    async getTalepEdenBolum() {
      if (this.talepEdenBolum && this.talepEdenBolum.length) return;
      this.kriterler1 = {
        metin1: "GECOUST",
        metin2: "DEPT",
        queryKey: "DinamikGrupDataGetir",
      };
      const response = await this.$http.post(
        "v1/Dynamic/GetQueryReplaceData",
        this.kriterler1
      );
      this.talepEdenBolum = JSON.parse(response.data.data.dataJson);
    },

    async getTalepCinsi() {
      if (this.talepCinsi && this.talepCinsi.length) return;
      this.kriterler1 = {
        metin1: "GECOUST",
        metin2: "S47GK1",
        queryKey: "DinamikGrupDataGetir",
      };
      const response = await this.$http.post(
        "v1/Dynamic/GetQueryReplaceData",
        this.kriterler1
      );
      this.talepCinsi = JSON.parse(response.data.data.dataJson);
    },

    popupAc(popupBaslik, popupTablo, popupEvrakNo, popupVeriler) {
      this.aktifPopupBaslik = popupBaslik;
      this.aktifPopupTablo = popupTablo;
      this.aktifPopupEvrakNo = popupEvrakNo;
      this.aktifPopupVeriler = JSON.parse(JSON.stringify(popupVeriler));
      this.aktifPopupAc = true;
    },

    veridegisimi(tablonunAdi, kosulu, verileri, basariDurumu) {
      if (basariDurumu === true) {
        if (kosulu === "DEPT") {
          this.talepEdenBolum = verileri;
        } else if (kosulu === "S47GK1") {
          this.talepCinsi = verileri;
        } else if (kosulu === "S47GK2") {
          this.satinAlmaSorumlu = verileri;
        } else if (kosulu === "S47GK3") {
          this.satinAlmaTalebi = verileri;
        }
      }
    },

    async getProjeler() {
      if (this.projeler && this.projeler.length) return;
      this.kriterler1 = {
        queryKey: "ProjeTanimlariGetirAktifler",
      };
      const response = await this.$http.post(
        "v1/Dynamic/GetQueryReplaceData",
        this.kriterler1
      );
      this.projeler = JSON.parse(response.data.data.dataJson);
    },

    formatDate(newDate) {
      return moment(newDate).format("YYYY/MM/DD");
    },

    async icTalepKaydet() {
      if (!this.grupKodlar.GK_1 && this.AykaTemplate) {
        this.$vs.notify({
          color: "danger",
          title: "Uyarı",
          text: "Grup Kodu 1 tanımlama boş olamaz..!",
          position: "top-center",
        });
        return;
      }

      if (!this.STOK47E.CODEDBOLUM) {
        this.$vs.notify({
          color: "danger",
          title: "Uyarı",
          text: "Lütfen Talep Edilen Bölümü Seçiniz!",
          position: "top-center",
        });
        return;
      }

      if (!this.secilenPersonel) {
        this.$vs.notify({
          color: "danger",
          title: "Uyarı",
          text: "Lütfen Talep Edilen Personeli Seçiniz!",
          position: "top-center",
        });
        return;
      }

      if (!this.talepForm.talepTarihi) {
        this.$vs.notify({
          color: "danger",
          title: "Uyarı",
          text: "Lütfen talep tarihini seçiniz!",
          position: "top-center",
        });
        return;
      }

      for (let i = 0; i < this.icTalepSatirlari.length; i++) {
        const satir = this.icTalepSatirlari[i];
        if ((!satir.SF_MIKTAR || satir.SF_MIKTAR <= 0) && this.AykaTemplate) {
          this.$vs.notify({
            color: "danger",
            title: "Uyarı",
            text: "Miktarı sıfır olamaz!",
            position: "top-center",
          });
          return;
        }
      }

      const req = this.icTalepSatirlari
        .map((or) => {
          const kalanIhtiyac = this.getKalanIhtiyac(or);

          return {
            ACIKKAPALI: this.talepForm.acikkapali,
            ID: 0,
            KOD: or.KOD,
            KOD_STOK00_AD: or.KOD_STOK00_AD,
            SF_MIKTAR: or.SF_MIKTAR,
            RTALEPEDILENTESTARIH: this.formatDate(this.talepForm.talepTarihi),
            SATISSIPNO: or.SATISSIPNO,
            SF_SF_UNIT: or.SF_SF_UNIT || "",
            NOTE0: or.NOTE0 || "",
            NONSTOK_AD: or.NONSTOK_AD || "",
            ...(this.AykaTemplate || this.kalanGozuksun
              ? { KALAN_IHTIYAC: kalanIhtiyac }
              : {}),
          };
        })
        .filter(
          (x) =>
            !(this.AykaTemplate || this.kalanGozuksun) ||
            (x.KALAN_IHTIYAC || 0) > 0
        );

      const jsonmodel = {
        EVRAKNO: this.STOK47E.EVRAKNO,
        CODEDKISI: this.secilenPersonel.KOD,
        SIPLEILGILINOTLAR_1: this.STOK47E.SIPLEILGILINOTLAR_1,
        SIPLEILGILINOTLAR_2: this.STOK47E.SIPLEILGILINOTLAR_2,
        CODEDBOLUM: this.STOK47E.CODEDBOLUM,
        GK_1: this.grupKodlar.GK_1,
        GK_2: this.grupKodlar.GK_2,
        GK_3: this.grupKodlar.GK_3,
        data: req,
      };

      const jsonconvert = JSON.stringify(jsonmodel);

      this.$vs.loading();

      const request = {
        FunctionName: "d7kRun",
        MacroName: "D7KSUP007",
        JsonParams: jsonconvert,
        MacroKey: "SatinalmaTalebiOlustur",
      };

      try {
        const response = await this.$http.post("Com/RunMacroWithAuth", request);
        this.$vs.loading.close();

        if (response.status === 200 && response.data.succeeded) {
          this.$vs.notify({
            color: "success",
            title: "Başarılı",
            text: "Kayıt Başarılı..!",
            position: "top-center",
          });

          this.popupIcTalep = false;
          this.icTalepSatirlari = [];
          this.selectedItems = [];

          this.STOK47E = {
            EVRAKNO: "",
            SIPLEILGILINOTLAR_1: "",
            SIPLEILGILINOTLAR_2: "",
            CODEDBOLUM: "",
          };

          this.grupKodlar = {
            GK_1: "",
            GK_2: "",
            GK_3: "",
          };

          this.secilenPersonel = null;
          this.talepForm.talepTarihi = moment().format("YYYY-MM-DD");

          this.listele();
        } else {
          this.$vs.dialog({
            color: "danger",
            title: "Makro Hatası",
            text: response.data.message,
            acceptText: "Kapat",
            accept: null,
          });
        }
      } catch (error) {
        this.$vs.loading.close();
        this.$vs.notify({
          color: "danger",
          title: "Hata",
          text:
            (error.response &&
              error.response.data &&
              error.response.data.Message) ||
            "Bir hata oluştu.",
        });
      }
    },

    _validateInputs() {
      const no = String(this.siparisNo || "").trim();
      const kod = String(this.stokKodu || "").trim();
      const mikt = Number(this.miktar);

      if (no && (kod || mikt > 0)) {
        this.$vs.notify({
          color: "danger",
          title: "Uyarı",
          text: "Ya Sipariş No girin ya da Stok Kodu + Miktar girin. Aynı anda kullanılamaz.",
          position: "top-center",
        });
        return { ok: false };
      }

      if (!no && !kod && !(mikt > 0)) {
        this.$vs.notify({
          color: "danger",
          title: "Uyarı",
          text: "Sipariş No veya Stok Kodu + Miktar giriniz.",
          position: "top-center",
        });
        return { ok: false };
      }

      if (no) {
        return {
          ok: true,
          mode: "siparis",
          metin1: no,
          metin2: "",
          metin3: "",
        };
      }

      if (!kod) {
        this.$vs.notify({
          color: "danger",
          title: "Uyarı",
          text: "Stok Kodu giriniz.",
          position: "top-center",
        });
        return { ok: false };
      }

      if (!Number.isFinite(mikt) || mikt <= 0) {
        this.$vs.notify({
          color: "danger",
          title: "Uyarı",
          text: "Miktar giriniz!",
          position: "top-center",
        });
        return { ok: false };
      }

      return {
        ok: true,
        mode: "stok",
        metin1: "",
        metin2: kod,
        metin3: String(mikt),
      };
    },

    async listele() {
      const v = this._validateInputs();
      this.setKriterErrorsFromValidation(v);
      if (!v.ok) return;

      this.loading = true;
      this.$vs.loading();

      try {
        this.dataSource = null;

        const siparisNo = String(this.siparisNo || "").trim();
        const stokKodu = String(this.stokKodu || "").trim();
        const miktarStr = String(this.miktar != null ? this.miktar : "").trim();

        this.kriterler1 = {
          metin1: siparisNo,
          metin2: stokKodu,
          metin3: miktarStr,
          queryKey: "SiparisIhtiyacPlanlama",
        };

        const response = await this.$http.post(
          "v1/Dynamic/GetQueryReplaceData",
          this.kriterler1
        );

        this.dataSource = JSON.parse(response.data.data.dataJson);
      } catch (error) {
        this.$vs.notify({
          color: "danger",
          title: "Hata",
          text:
            (error.response &&
              error.response.data &&
              error.response.data.Message) ||
            "Listeleme sırasında bir hata oluştu.",
          position: "top-center",
        });
      } finally {
        this.loading = false;
        this.$vs.loading.close();
        this.$nextTick(() => this.updateGridHeight());
      }
    },

    async kalanGozuksunMu() {
      var userData = JSON.parse(localStorage.getItem("UserData"));
      var customerIdCode = userData.companies[0].customerId;

      try {
        const cevapYetkisi = await this.$http.get(
          "v1/User/GetComponentSettings?Id=" + customerIdCode
        );

        const yetkiKontrol = cevapYetkisi.data.data || [];

        const kalanSetting = yetkiKontrol.find(
          (or) => or.key === "KalanMiktarGozuksun"
        );

        const aykaSetting = yetkiKontrol.find(
          (or) => or.key === "AykaTemplate"
        );

        this.kalanGozuksun =
          !!kalanSetting && String(kalanSetting.value || "").includes("Evet");

        this.AykaTemplate =
          !!aykaSetting && String(aykaSetting.value || "").includes("Evet");
      } catch (error) {
        this.kalanGozuksun = false;
        this.AykaTemplate = false;
      }
    },
  },
};
</script>

<style>
#siparis-ihtiyac-planlama-page {
  --kriter-field-height: 36px;
  width: 100%;
}

#siparis-ihtiyac-planlama-page
  .dx-datagrid-header-panel
  .dx-toolbar-items-container
  .dx-toolbar-center {
  flex: 1 1 auto !important;
  min-width: 0;
  display: flex;
  align-items: center;
}

#siparis-ihtiyac-planlama-page
  .dx-datagrid-header-panel
  .dx-toolbar-center
  .siparis-ihtiyac-toolbar-kriter-item {
  flex: 1 1 auto !important;
  min-width: 0;
  max-width: none !important;
  width: 100%;
  padding-right: 8px;
}

#siparis-ihtiyac-planlama-page
  .dx-datagrid-header-panel
  .dx-toolbar-center
  .siparis-ihtiyac-toolbar-kriter-item
  .dx-toolbar-item-content {
  width: 100%;
}

#siparis-ihtiyac-planlama-page
  .dx-datagrid-header-panel
  .siparis-ihtiyac-toolbar-kriter-item {
  flex: 1 1 auto !important;
  min-width: 0;
  max-width: none;
}

#siparis-ihtiyac-planlama-page
  .dx-datagrid-header-panel
  .siparis-ihtiyac-toolbar-kriter-item
  .dx-toolbar-item-content {
  width: 100%;
}

#siparis-ihtiyac-planlama-page .siparis-ihtiyac-toolbar-kriter {
  display: flex;
  align-items: center;
  gap: 8px;
  width: 100%;
  min-width: 0;
}

#siparis-ihtiyac-planlama-page .siparis-ihtiyac-toolbar-field {
  flex: 1 1 0;
  min-width: 0;
  width: auto;
}

#siparis-ihtiyac-planlama-page .siparis-ihtiyac-toolbar-miktar {
  flex: 0 0 150px;
  min-width: 120px;
  max-width: 200px;
}

#siparis-ihtiyac-planlama-page .kriter-input-wrap {
  position: relative;
  min-height: var(--kriter-field-height);
}

#siparis-ihtiyac-planlama-page .kriter-input-wrap .kriter-input .vs-input--input {
  height: var(--kriter-field-height) !important;
  min-height: var(--kriter-field-height) !important;
  padding-right: 28px !important;
  font-size: 14px !important;
}

#siparis-ihtiyac-planlama-page
  .kriter-input-wrap--readonly
  .kriter-input
  .vs-input--input {
  padding-right: 9px !important;
}

#siparis-ihtiyac-planlama-page .kriter-input-wrap--error .vs-input--input {
  border-color: #ea5455 !important;
}

#siparis-ihtiyac-planlama-page
  .siparis-ihtiyac-toolbar-miktar.kriter-input-wrap--error
  .vs-input-number {
  border-color: #ea5455 !important;
}

#siparis-ihtiyac-planlama-page .siparis-ihtiyac-toolbar-miktar .vs-input-number {
  min-height: var(--kriter-field-height);
}

#siparis-ihtiyac-planlama-page .kriter-input-wrap .kriter-clear-btn {
  position: absolute;
  right: 8px;
  top: 50%;
  transform: translateY(-50%);
  border: none;
  background: transparent;
  color: #b0b0b0;
  font-size: 12px;
  cursor: pointer;
  z-index: 2;
}

#siparis-ihtiyac-planlama-page .kriter-input-wrap .kriter-clear-btn:hover {
  color: #ea5455;
}

.dinamic-table-listele-button.dx-button-mode-contained {
  background-color: rgba(var(--vs-primary), 1) !important;
  border-color: rgba(var(--vs-primary), 1) !important;
}

.dinamic-table-listele-button.dx-button-mode-contained .dx-button-text,
.dinamic-table-listele-button.dx-button-mode-contained .dx-icon {
  color: #fff !important;
}

.siparis-ihtiyac-ic-satinalma-button.dx-button-mode-contained {
  background-color: #ff9f43 !important;
  border-color: #ff9f43 !important;
}

.siparis-ihtiyac-ic-satinalma-button.dx-button-mode-contained .dx-button-text,
.siparis-ihtiyac-ic-satinalma-button.dx-button-mode-contained .dx-icon {
  color: #fff !important;
}

.siparis-ihtiyac-is-emri-button.dx-button-mode-contained {
  background-color: #ea5455 !important;
  border-color: #ea5455 !important;
}

.siparis-ihtiyac-is-emri-button.dx-button-mode-contained .dx-button-text,
.siparis-ihtiyac-is-emri-button.dx-button-mode-contained .dx-icon {
  color: #fff !important;
}
</style>
