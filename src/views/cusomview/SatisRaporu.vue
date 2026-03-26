<template>
  <div
    class="satis-raporu-view satis-raporu p-4"
    :class="{ 'satis-raporu-view--fab-pad': listeleFabVisible }"
  >
    <!-- Scroll: üst köşe — görünmez kalır; aşağı kayınca FAB açılır -->
    <div
      ref="listeleFabSentinel"
      class="satis-raporu-view__fab-sentinel"
      aria-hidden="true"
    />
    <!-- FİLTRE ALANI -->
    <div class="satis-filtre-panel satis-filtre-panel--compact mb-3">
      <div class="satis-filtre-panel-body">
        <div class="vx-row satis-filtre-grid">
          <div class="vx-col w-full xl:w-2/12 mb-2 xl:mb-0">
            <div class="vx-row">
              <div class="vx-col w-full sm:w-6/12 pr-1">
                <label class="satis-filtre-label">Başlangıç</label>
                <DxDateBox
                  type="date"
                  v-model="baslangicTarihi"
                  :format="kriterDateFormat"
                  class="satis-filtre-date"
                />
              </div>
              <div class="vx-col w-full sm:w-6/12 pl-1">
                <label class="satis-filtre-label">Bitiş</label>
                <DxDateBox
                  type="date"
                  v-model="bitisTarihi"
                  :format="kriterDateFormat"
                  class="satis-filtre-date"
                />
              </div>
            </div>
          </div>

          <div class="vx-col w-full md:w-6/12 xl:w-4/12 mb-2 md:mb-0">
            <div class="satis-filtre-field mb-0">
              <div class="satis-filtre-label-row">
                <label class="satis-filtre-label satis-filtre-label--inline">
                  <feather-icon
                    icon="UsersIcon"
                    svgClasses="satis-filtre-label-ico"
                  />
                  Cari
                </label>
                <div ref="cariSecimWrap" class="satis-filtre-secim-wrap">
                  <button
                    type="button"
                    class="satis-filtre-badge"
                    :class="{
                      'satis-filtre-badge--active': secilenCariler.length > 0,
                    }"
                    title="Seçili cariler"
                    @click.stop="toggleCariPopover"
                  >
                    {{ secilenCariler.length }}
                  </button>
                  <transition name="satis-filtre-pop">
                    <div
                      v-show="cariPopoverAcik"
                      class="satis-filtre-popover"
                      @click.stop
                    >
                      <div class="satis-filtre-popover-head">
                        <span>Seçili cariler</span>
                        <span
                          v-if="secilenCariler.length"
                          class="satis-filtre-popover-count"
                          >{{ secilenCariler.length }}</span
                        >
                      </div>
                      <div
                        v-if="!secilenCariler.length"
                        class="satis-filtre-popover-empty"
                      >
                        Henüz cari yok. Yukarıdan arayıp ekleyin.
                      </div>
                      <ul v-else class="satis-filtre-popover-list">
                        <li
                          v-for="c in secilenCariler"
                          :key="'pop-cari-' + (c.KOD || '')"
                          class="satis-filtre-popover-item"
                        >
                          <div class="satis-filtre-popover-item-text">
                            <span class="satis-filtre-popover-kod">{{
                              (c.KOD || "").trim()
                            }}</span>
                            <span class="satis-filtre-popover-ad">{{
                              c.AD || "—"
                            }}</span>
                          </div>
                          <button
                            type="button"
                            class="satis-filtre-popover-remove"
                            title="Kaldır"
                            @click="cariListedenCikar(c.KOD)"
                          >
                            <feather-icon icon="XIcon" svgClasses="h-4 w-4" />
                          </button>
                        </li>
                      </ul>
                    </div>
                  </transition>
                </div>
              </div>
              <v-select
                class="satis-filtre-vselect"
                label="AD"
                :filterable="false"
                :options="cariler"
                v-model="secilenCari"
                :getOptionLabel="
                  (cari) => (cari && cari.AD ? String(cari.AD) : '')
                "
                :clearable="true"
                @search="cariAra"
                @input="onCariSecildi"
                placeholder="Arayıp cari seçin (en az 4 karakter)…"
              >
                <template slot="no-options">Cari aramak için yazın…</template>
                <template slot="option" slot-scope="option">
                  <div class="d-center" style="font-size: 0.85rem">
                    {{ option["KOD"] }} — {{ option["AD"] }}
                  </div>
                </template>
                <template slot="selected-option" slot-scope="option">
                  <div class="selected d-center" style="font-size: 0.85rem">
                    {{ option["KOD"] }} — {{ option["AD"] }}
                  </div>
                </template>
              </v-select>
            </div>
          </div>

          <div class="vx-col w-full md:w-6/12 xl:w-5/12 mb-2 md:mb-0">
            <div class="satis-filtre-field mb-0">
              <div class="satis-filtre-label-row">
                <label class="satis-filtre-label satis-filtre-label--inline">
                  <feather-icon
                    icon="PackageIcon"
                    svgClasses="satis-filtre-label-ico"
                  />
                  Stok
                </label>
                <div ref="urunSecimWrap" class="satis-filtre-secim-wrap">
                  <button
                    type="button"
                    class="satis-filtre-badge"
                    :class="{
                      'satis-filtre-badge--active': secilenUrunler.length > 0,
                    }"
                    title="Seçili stok kodları"
                    @click.stop="toggleUrunPopover"
                  >
                    {{ secilenUrunler.length }}
                  </button>
                  <transition name="satis-filtre-pop">
                    <div
                      v-show="urunPopoverAcik"
                      class="satis-filtre-popover"
                      @click.stop
                    >
                      <div class="satis-filtre-popover-head">
                        <span>Seçili stok kodları</span>
                        <span
                          v-if="secilenUrunler.length"
                          class="satis-filtre-popover-count"
                          >{{ secilenUrunler.length }}</span
                        >
                      </div>
                      <div
                        v-if="!secilenUrunler.length"
                        class="satis-filtre-popover-empty"
                      >
                        Henüz stok seçilmedi. Yukarıdan arayıp ekleyin.
                      </div>
                      <ul v-else class="satis-filtre-popover-list">
                        <li
                          v-for="u in secilenUrunler"
                          :key="'pop-urun-' + (u.KOD || '')"
                          class="satis-filtre-popover-item"
                        >
                          <div class="satis-filtre-popover-item-text">
                            <span class="satis-filtre-popover-kod">{{
                              (u.KOD || "").trim()
                            }}</span>
                            <span class="satis-filtre-popover-ad">{{
                              u.AD || "—"
                            }}</span>
                          </div>
                          <button
                            type="button"
                            class="satis-filtre-popover-remove"
                            title="Kaldır"
                            @click="urunListedenCikar(u.KOD)"
                          >
                            <feather-icon icon="XIcon" svgClasses="h-4 w-4" />
                          </button>
                        </li>
                      </ul>
                    </div>
                  </transition>
                </div>
              </div>
              <v-select
                class="satis-filtre-vselect"
                label="AD"
                :filterable="false"
                :options="urunler"
                v-model="secilenUrun"
                :getOptionLabel="(u) => (u && u.AD ? String(u.AD) : '')"
                :clearable="true"
                @search="urunAra"
                @input="onUrunSecildi"
                placeholder="Arayıp stok seçin (en az 4 karakter)…"
              >
                <template slot="no-options">Ürün aramak için yazın…</template>
                <template slot="option" slot-scope="option">
                  <div class="d-center" style="font-size: 0.85rem">
                    {{ option["KOD"] }} — {{ option["AD"] }}
                  </div>
                </template>
                <template slot="selected-option" slot-scope="option">
                  <div class="selected d-center" style="font-size: 0.85rem">
                    {{ option["KOD"] }} — {{ option["AD"] }}
                  </div>
                </template>
              </v-select>
            </div>
          </div>

          <div class="vx-col w-full xl:w-1/12">
            <vs-button
              class="satis-filtre-listele-btn w-full"
              color="primary"
              type="filled"
              @click="listele"
            >
              <feather-icon
                icon="ListIcon"
                svgClasses="h-4 w-4 mr-1 inline-block"
              />
              Listele
            </vs-button>
          </div>
        </div>
      </div>
    </div>

    <!-- Yüzen Listele (FAB) — sadece aşağı kaydırınca -->
    <transition name="satis-raporu-fab-fade">
      <div v-show="listeleFabVisible" class="satis-raporu-view__listele-fab">
        <vs-button
          class="satis-raporu-view__listele-fab-btn"
          color="primary"
          type="filled"
          title="Listele"
          aria-label="Listele"
          @click="listele"
        >
          <feather-icon
            icon="ListIcon"
            svgClasses="h-4 w-4 mr-1 sm:mr-2 inline-block"
          />
          <span class="satis-raporu-view__listele-fab-label">Listele</span>
        </vs-button>
      </div>
    </transition>

    <!-- ÖZET KARTLAR -->
    <div class="vx-row mb-4 satis-raporu-ozet-kartlar">
      <div class="vx-col w-full sm:w-3/12 mb-4 satis-raporu-ozet-kart-col">
        <statistics-card-line
          icon="TrendingUpIcon"
          color="success"
          :statistic="ceyrekOzetKartTutarText"
          :statistic-title="ceyrekOzetKartBaslikText"
          :hide-chart="true"
        />
      </div>
      <div class="vx-col w-full sm:w-3/12 mb-4 satis-raporu-ozet-kart-col">
        <statistics-card-line
          icon="FileTextIcon"
          color="primary"
          :statistic="formatSayi(faturaAdedi)"
          statistic-title="Fatura Adedi"
          :hide-chart="true"
        />
      </div>
      <div class="vx-col w-full sm:w-3/12 mb-4 satis-raporu-ozet-kart-col">
        <statistics-card-line
          icon="DollarSignIcon"
          color="warning"
          :statistic="formatPara(ortalamaTutar)"
          statistic-title="Ortalama Fatura Tutarı"
          :hide-chart="true"
        />
      </div>
      <div class="vx-col w-full sm:w-3/12 mb-4 satis-raporu-ozet-kart-col">
        <statistics-card-line
          icon="UsersIcon"
          color="danger"
          :statistic="formatSayi(musteriSayisi)"
          statistic-title="Müşteri Sayısı"
          :hide-chart="true"
        />
      </div>
    </div>

    <!-- GRAFİKLER -->
    <div class="vx-row mb-4">
      <div class="vx-col w-full lg:w-6/12 mb-4">
        <vx-card
          class="aylik-satis-card"
          :class="{ 'aylik-satis-card--detay': aylikAyDetayModu }"
          title="Aylık Satış Tutarı"
        >
          <div
            v-if="!aylikAyDetayModu"
            class="p-4 aylik-satis-chart-wrap"
            @contextmenu.prevent="onAylikSatisChartContextMenu"
          >
            <vue-apex-charts
              :key="'aylik-' + aylikSatisChartRenderKey"
              type="bar"
              height="500"
              :options="aylikSatisChartOptions"
              :series="aylikSatisChartSeries"
            />
            <div
              v-show="aylikContextMenuVisible"
              class="top-musteri-context-menu"
              :style="{
                position: 'fixed',
                top: aylikContextMenuY + 'px',
                left: aylikContextMenuX + 'px',
                zIndex: 99999,
              }"
              @click.stop
            >
              <button
                type="button"
                class="top-musteri-context-menu__item"
                @click="onAylikMusteriBazli"
              >
                Müşteri bazlı
              </button>
              <button
                type="button"
                class="top-musteri-context-menu__item"
                @click="onAylikStokBazli"
              >
                Stok bazlı
              </button>
            </div>
          </div>
          <div v-else class="p-4">
            <div
              class="sat-tutar-detay-header-actions flex flex-wrap items-center mb-3"
            >
              <vs-button
                type="border"
                color="primary"
                class="sat-tutar-detay-geri-btn"
                @click="geriAylikSatisAnaGrafik"
                size="small"
              >
                <feather-icon
                  icon="ArrowLeftIcon"
                  svgClasses="h-3 w-3 mr-1 inline-block"
                />
                Geri
              </vs-button>
              <span
                v-if="aylikAyDetayBaslik"
                class="sat-tutar-detay-cari-ad ml-2 sm:ml-3"
              >
                {{ aylikAyDetayBaslik }}
              </span>
            </div>
            <vue-apex-charts
              :key="'aylik-ay-detay-' + aylikAyDetayChartRenderKey"
              type="bar"
              height="500"
              :options="aylikAyDetayChartOptions"
              :series="aylikAyDetayChartSeries"
            />
          </div>
        </vx-card>
      </div>
      <div class="vx-col w-full lg:w-6/12 mb-4">
        <vx-card title="Çeyrek Bazında Satış Tutarı">
          <div class="p-4">
            <vue-apex-charts
              :key="'ceyrek-liste-' + ceyrekSatisChartRenderKey"
              type="bar"
              height="500"
              :options="ceyrekSatisChartOptions"
              :series="ceyrekSatisChartSeries"
            />
          </div>
        </vx-card>
      </div>
    </div>

    <div class="vx-row mb-4">
      <div class="vx-col w-full lg:w-6/12 mb-4">
        <vx-card
          class="sat-tutar-musteri-card"
          :class="{
            'sat-tutar-musteri-card--detay': satisTutarinaGoreDetayModu,
          }"
          title="Satış Tutarına Göre"
        >
          <!--
            VxCard `actions` slot’u Vue 2.6+ bazı kurulumlarda $slots.actions boş kaldığı için
            hasAction=false oluyor; Geri hiç çizilmiyordu. Detayda üst başlık gizlenir, Geri gövdede.
          -->
          <div
            v-if="!satisTutarinaGoreDetayModu"
            class="p-4 top-musteri-chart-wrap"
            @contextmenu.prevent="onTopMusteriChartContextMenu"
          >
            <vue-apex-charts
              :key="'top-musteri-' + topMusterilerChartRenderKey"
              type="bar"
              height="500"
              :options="topMusterilerChartOptions"
              :series="topMusterilerChartSeries"
            />
            <div
              v-show="topMusteriContextMenuVisible"
              class="top-musteri-context-menu"
              :style="{
                position: 'fixed',
                top: topMusteriContextMenuY + 'px',
                left: topMusteriContextMenuX + 'px',
                zIndex: 99999,
              }"
              @click.stop
            >
              <button
                type="button"
                class="top-musteri-context-menu__item"
                @click="onTopMusteriSatisDetayiGor"
              >
                Satış detayı gör
              </button>
              <button
                type="button"
                class="top-musteri-context-menu__item"
                @click="onTopMusteriCariSecFromMenu"
              >
                Cari seç
              </button>
            </div>
          </div>
          <div v-else class="p-4">
            <div
              class="sat-tutar-detay-header-actions flex flex-wrap items-center mb-3"
            >
              <vs-button
                type="border"
                color="primary"
                class="sat-tutar-detay-geri-btn"
                @click="geriSatisTutarinaGoreAnaGrafik"
                size="small"
              >
                <feather-icon
                  icon="ArrowLeftIcon"
                  svgClasses="h-3 w-3 mr-1 inline-block"
                />
                Geri
              </vs-button>
              <span
                v-if="musteriSatisDetayCariAd"
                class="sat-tutar-detay-cari-ad ml-2 sm:ml-3"
              >
                {{ musteriSatisDetayCariAd }}
              </span>
            </div>
            <vue-apex-charts
              :key="'musteri-detay-' + musteriSatisDetayChartRenderKey"
              type="bar"
              height="500"
              :options="musteriSatisDetayChartOptions"
              :series="musteriSatisDetayChartSeries"
            />
          </div>
        </vx-card>
      </div>
      <div class="vx-col w-full lg:w-6/12 mb-4">
        <vx-card
          class="top-urun-card"
          :class="{ 'top-urun-card--detay': topUrunDetayModu }"
          title="En Çok Satan Ürünler"
        >
          <div
            v-if="!topUrunDetayModu"
            class="p-4 top-urun-chart-wrap"
            @contextmenu.prevent="onTopUrunChartContextMenu"
          >
            <vue-apex-charts
              :key="'top-urun-' + topUrunlerChartRenderKey"
              type="bar"
              height="500"
              :options="topUrunlerChartOptions"
              :series="topUrunlerChartSeries"
            />
            <div
              v-show="topUrunContextMenuVisible"
              class="top-musteri-context-menu"
              :style="{
                position: 'fixed',
                top: topUrunContextMenuY + 'px',
                left: topUrunContextMenuX + 'px',
                zIndex: 99999,
              }"
              @click.stop
            >
              <button
                type="button"
                class="top-musteri-context-menu__item"
                @click="onTopUrunStokDetayGor"
              >
                Detay gör
              </button>
              <button
                type="button"
                class="top-musteri-context-menu__item"
                @click="onTopUrunSecFromMenu"
              >
                Seç
              </button>
            </div>
          </div>
          <div v-else class="p-4">
            <div
              class="sat-tutar-detay-header-actions flex flex-wrap items-center mb-3"
            >
              <vs-button
                type="border"
                color="primary"
                class="sat-tutar-detay-geri-btn"
                @click="geriTopUrunAnaGrafik"
                size="small"
              >
                <feather-icon
                  icon="ArrowLeftIcon"
                  svgClasses="h-3 w-3 mr-1 inline-block"
                />
                Geri
              </vs-button>
              <span
                v-if="topUrunDetayBaslik"
                class="sat-tutar-detay-cari-ad ml-2 sm:ml-3"
              >
                {{ topUrunDetayBaslik }}
              </span>
            </div>
            <vue-apex-charts
              :key="'top-urun-detay-' + topUrunDetayChartRenderKey"
              type="bar"
              height="500"
              :options="topUrunDetayChartOptions"
              :series="topUrunDetayChartSeries"
            />
          </div>
        </vx-card>
      </div>
    </div>

    <!-- DETAY TABLOSU -->
    <div class="vx-row">
      <div class="vx-col w-full">
        <vx-card title="Detaylı Satış Listesi">
          <div class="p-4">
            <DxDataGrid
              :data-source="dataSource"
              height="62vh"
              :word-wrap-enabled="true"
              :show-borders="true"
              :show-row-lines="true"
              :row-alternation-enabled="true"
              :allow-column-reordering="true"
              :allow-column-resizing="true"
              :column-auto-width="true"
              :remote-operations="false"
              column-resizing-mode="widget"
              :column-min-width="60"
            >
              <DxPaging :page-size="50" />
              <DxPager
                :show-page-size-selector="true"
                :allowed-page-sizes="[20, 50, 100, 200]"
                :show-info="true"
              />
              <DxColumnFixing :enabled="true" />
              <DxColumnChooser :enabled="true" />
              <DxGroupPanel :visible="true" />
              <DxHeaderFilter :visible="true" />
              <DxFilterRow :visible="true" />
              <DxFilterPanel :visible="true" />
              <DxGrouping :auto-expand-all="false" />
              <DxExport :enabled="true" :allow-export-selected-data="true" />

              <DxColumn
                data-field="FaturaNo"
                caption="Fatura No"
                :width="140"
                :allow-editing="false"
              />
              <DxColumn
                data-field="FaturaTarihi"
                caption="Fatura Tarihi"
                data-type="datetime"
                format="dd/MM/yyyy"
                :width="130"
                :allow-editing="false"
              />
              <DxColumn
                data-field="CariKodu"
                caption="Cari Kodu"
                :width="120"
                :allow-editing="false"
              />
              <DxColumn
                data-field="CariUnvan"
                caption="Cari Ünvan"
                :min-width="250"
                :allow-editing="false"
              />
              <DxColumn
                data-field="SatisKanal"
                caption="Satış Kanalı"
                :width="130"
                :allow-editing="false"
              />
              <DxColumn
                data-field="ParaBirimi"
                caption="PB"
                :width="80"
                :allow-editing="false"
              />
              <DxColumn
                data-field="ToplamNetTutar"
                caption="Net Tutar"
                data-type="number"
                format="#,##0.00"
                alignment="right"
                :width="150"
                :allow-editing="false"
              />
              <DxColumn
                data-field="ToplamKdvTutar"
                caption="KDV"
                data-type="number"
                format="#,##0.00"
                alignment="right"
                :width="130"
                :allow-editing="false"
              />
              <DxColumn
                data-field="ToplamBrutTutar"
                caption="Brüt Tutar"
                data-type="number"
                format="#,##0.00"
                alignment="right"
                :width="150"
                :allow-editing="false"
              />

              <DxSummary>
                <DxTotalItem
                  column="ToplamNetTutar"
                  summary-type="sum"
                  value-format="#,##0.00"
                  display-format="Toplam Net: {0}"
                  alignment="right"
                />
                <DxTotalItem
                  column="ToplamBrutTutar"
                  summary-type="sum"
                  value-format="#,##0.00"
                  display-format="Toplam Brüt: {0}"
                  alignment="right"
                />
              </DxSummary>
            </DxDataGrid>
          </div>
        </vx-card>
      </div>
    </div>
  </div>
</template>

<script>
import DxDateBox from "devextreme-vue/date-box";
import moment from "moment";
import VueApexCharts from "vue-apexcharts";
import {
  DxDataGrid,
  DxColumn,
  DxPaging,
  DxPager,
  DxColumnFixing,
  DxColumnChooser,
  DxGroupPanel,
  DxHeaderFilter,
  DxFilterRow,
  DxFilterPanel,
  DxGrouping,
  DxExport,
  DxSummary,
  DxTotalItem,
} from "devextreme-vue/data-grid";
import DataSource from "devextreme/data/data_source";
import ArrayStore from "devextreme/data/array_store";
import StatisticsCardLine from "@/components/statistics-cards/StatisticsCardLine.vue";
import vSelect from "vue-select";
import "vue-select/dist/vue-select.css";

export default {
  name: "SatisRaporu",
  components: {
    "v-select": vSelect,
    DxDateBox,
    DxDataGrid,
    DxColumn,
    DxPaging,
    DxPager,
    DxColumnFixing,
    DxColumnChooser,
    DxGroupPanel,
    DxHeaderFilter,
    DxFilterRow,
    DxFilterPanel,
    DxGrouping,
    DxExport,
    DxSummary,
    DxTotalItem,
    VueApexCharts,
    StatisticsCardLine,
  },
  data() {
    return {
      baslangicTarihi: moment().startOf("year").toDate(),
      bitisTarihi: new Date(),
      kriterDateFormat: "dd/MM/yyyy",
      dataSource: new DataSource({
        store: new ArrayStore({
          data: [],
          key: "FaturaNo",
        }),
      }),
      rawData: [],
      /** SatisTutarinaGoreMusteri sorgu sonucu (debug / sonraki adım) */
      satisTutarinaGoreMusteriData: [],
      ceyrekBazliSatisRaw: [],
      ayBazliSatisRaw: [],
      cariler: [],
      secilenCari: null,
      /** Listele’de metin3 — SQL IN listesi olarak gönderilir */
      secilenCariler: [],
      urunler: [],
      secilenUrun: null,
      /** Listele’de metin4 — SQL IN listesi olarak gönderilir */
      secilenUrunler: [],
      cariPopoverAcik: false,
      urunPopoverAcik: false,
      /** Yüzen Listele: aşağı kaydırınca true (IntersectionObserver) */
      listeleFabVisible: false,
      /** Aylık grafik — çubuk başına yıl/ay (sağ tık SecilenAyinMusteriler) */
      aylikSatisChartTooltipRows: [],
      aylikChartHoverIndex: -1,
      aylikContextMenuVisible: false,
      aylikContextMenuX: 0,
      aylikContextMenuY: 0,
      aylikContextMenuIndex: -1,
      aylikAyDetayModu: false,
      /** 'musteri' | 'stok' — detay grafiği tooltip / renk */
      aylikAyDetayTip: null,
      aylikAyDetayBaslik: "",
      aylikAyDetayChartRenderKey: 0,
      aylikAyDetayChartSeries: [
        {
          name: "Satış Tutarı",
          data: [],
        },
      ],
      aylikAyDetayChartTooltipRows: [],
      aylikAyDetayChartOptions: {
        chart: {
          toolbar: { show: false },
          parentHeightOffset: 0,
          foreColor: "#000000",
        },
        plotOptions: {
          bar: {
            horizontal: true,
            barHeight: "60%",
          },
        },
        dataLabels: {
          enabled: true,
          style: {
            colors: ["#000000"],
          },
          formatter(val) {
            return new Intl.NumberFormat("tr-TR", {
              style: "currency",
              currency: "TRY",
              minimumFractionDigits: 0,
            }).format(val);
          },
        },
        grid: {
          padding: { left: 8, right: 12 },
        },
        xaxis: {
          categories: [],
          labels: {
            style: {
              colors: "#000000",
            },
          },
          title: {
            text: "Satış Tutarı",
            style: { color: "#000000" },
          },
        },
        yaxis: {
          labels: {
            maxWidth: 260,
            style: {
              fontSize: "11px",
              colors: "#000000",
            },
          },
        },
        colors: ["#00CFE8"],
        legend: {
          labels: {
            colors: "#000000",
          },
        },
        tooltip: {
          enabled: true,
        },
      },
      aylikSatisChartRenderKey: 0,
      ceyrekSatisChartRenderKey: 0,
      /** Çeyrek sorgusundan ilk karta: en güncel çeyrek satırı (yıl, çeyrek, tutar) */
      ceyrekKartOzet: null,
      faturaAdedi: 0,
      ortalamaTutar: 0,
      musteriSayisi: 0,
      aylikSatisChartSeries: [
        {
          name: "Satış Tutarı",
          data: [],
        },
      ],
      aylikSatisChartOptions: {
        chart: {
          toolbar: { show: false },
          parentHeightOffset: 0,
          foreColor: "#000000",
        },
        plotOptions: {
          bar: {
            horizontal: true,
            barHeight: "60%",
          },
        },
        dataLabels: {
          enabled: true,
          style: {
            colors: ["#000000"],
          },
          formatter(val) {
            return new Intl.NumberFormat("tr-TR", {
              style: "currency",
              currency: "TRY",
              minimumFractionDigits: 0,
            }).format(val);
          },
        },
        grid: {
          padding: { left: 8, right: 12 },
        },
        xaxis: {
          categories: [],
          labels: {
            style: {
              colors: "#000000",
            },
          },
          title: {
            text: "Satış Tutarı",
            style: { color: "#000000" },
          },
        },
        yaxis: {
          labels: {
            maxWidth: 220,
            style: {
              fontSize: "11px",
              colors: "#000000",
            },
          },
        },
        colors: ["#7367F0"],
        legend: {
          labels: {
            colors: "#000000",
          },
        },
        tooltip: {
          enabled: true,
          y: {
            formatter(val) {
              return new Intl.NumberFormat("tr-TR", {
                style: "currency",
                currency: "TRY",
                minimumFractionDigits: 0,
              }).format(val);
            },
          },
        },
      },
      ceyrekSatisChartSeries: [
        {
          name: "Satış Tutarı",
          data: [],
        },
      ],
      ceyrekSatisChartOptions: {
        chart: {
          toolbar: { show: false },
          parentHeightOffset: 0,
          foreColor: "#000000",
        },
        plotOptions: {
          bar: {
            horizontal: true,
            barHeight: "60%",
          },
        },
        dataLabels: {
          enabled: true,
          style: {
            colors: ["#000000"],
          },
          formatter(val) {
            return new Intl.NumberFormat("tr-TR", {
              style: "currency",
              currency: "TRY",
              minimumFractionDigits: 0,
            }).format(val);
          },
        },
        grid: {
          padding: { left: 8, right: 12 },
        },
        xaxis: {
          categories: [],
          labels: {
            style: {
              colors: "#000000",
            },
          },
          title: {
            text: "Satış Tutarı",
            style: {
              color: "#000000",
            },
          },
        },
        yaxis: {
          labels: {
            maxWidth: 220,
            style: {
              fontSize: "11px",
              colors: "#000000",
            },
          },
        },
        colors: ["#28C76F"],
        legend: {
          labels: {
            colors: "#000000",
          },
        },
        tooltip: {
          enabled: true,
          y: {
            formatter(val) {
              return new Intl.NumberFormat("tr-TR", {
                style: "currency",
                currency: "TRY",
                minimumFractionDigits: 0,
              }).format(val);
            },
          },
        },
      },
      kanalDagilimiChartSeries: [],
      kanalDagilimiChartOptions: {
        labels: [],
        legend: { position: "bottom" },
        colors: ["#7367F0", "#28C76F", "#EA5455", "#FF9F43", "#00CFE8"],
      },
      gunlukSatisChartSeries: [
        {
          name: "Net Tutar",
          data: [],
        },
      ],
      gunlukSatisChartOptions: {
        chart: { toolbar: { show: false } },
        stroke: { curve: "smooth", width: 3 },
        xaxis: {
          categories: [],
          title: { text: "Tarih" },
        },
        yaxis: {
          title: { text: "Net Tutar" },
          labels: {
            formatter(val) {
              return new Intl.NumberFormat("tr-TR", {
                minimumFractionDigits: 0,
                maximumFractionDigits: 0,
              }).format(val);
            },
          },
        },
        colors: ["#28C76F"],
        tooltip: {
          y: {
            formatter(val) {
              return new Intl.NumberFormat("tr-TR", {
                style: "currency",
                currency: "TRY",
                minimumFractionDigits: 0,
              }).format(val);
            },
          },
        },
      },
      topUrunlerChartSeries: [
        {
          name: "Net Tutar",
          data: [],
        },
      ],
      topUrunlerChartOptions: {
        chart: {
          toolbar: { show: false },
          // Flex/kolon layout’ta ilk ölçümde kayma olmasın diye
          parentHeightOffset: 0,
        },
        plotOptions: {
          bar: {
            horizontal: true,
            barHeight: "60%",
          },
        },
        dataLabels: {
          enabled: true,
          style: {
            colors: ["#000000"],
          },
          formatter(val) {
            return new Intl.NumberFormat("tr-TR", {
              style: "currency",
              currency: "TRY",
              minimumFractionDigits: 0,
            }).format(val);
          },
        },
        grid: {
          padding: { left: 8, right: 12 },
        },
        xaxis: {
          categories: [],
          title: { text: "Net Tutar" },
        },
        yaxis: {
          labels: {
            maxWidth: 220,
            style: {
              fontSize: "11px",
            },
          },
        },
        colors: ["#FF9F43"],
        tooltip: {
          enabled: true,
        },
      },
      topUrunlerChartRenderKey: 0,
      /** En çok satan ürünler grafiği tooltip (kod, ad, miktar) — sıra seri ile aynı */
      topUrunlerChartTooltipRows: [],
      topUrunChartHoverIndex: -1,
      topUrunContextMenuVisible: false,
      topUrunContextMenuX: 0,
      topUrunContextMenuY: 0,
      topUrunContextMenuIndex: -1,
      /** StokDetayinaGoreMusteriler — ana ürün grafiği yerine cari satış çubukları */
      topUrunDetayModu: false,
      topUrunDetayBaslik: "",
      topUrunDetayChartRenderKey: 0,
      topUrunDetayChartSeries: [
        {
          name: "Satış Tutarı",
          data: [],
        },
      ],
      topUrunDetayChartTooltipRows: [],
      topUrunDetayChartOptions: {
        chart: {
          toolbar: { show: false },
          parentHeightOffset: 0,
          foreColor: "#000000",
        },
        plotOptions: {
          bar: {
            horizontal: true,
            barHeight: "60%",
          },
        },
        dataLabels: {
          enabled: true,
          style: {
            colors: ["#000000"],
          },
          formatter(val) {
            return new Intl.NumberFormat("tr-TR", {
              style: "currency",
              currency: "TRY",
              minimumFractionDigits: 0,
            }).format(val);
          },
        },
        grid: {
          padding: { left: 8, right: 12 },
        },
        xaxis: {
          categories: [],
          labels: {
            style: {
              colors: "#000000",
            },
          },
          title: {
            text: "Satış Tutarı",
            style: {
              color: "#000000",
            },
          },
        },
        yaxis: {
          labels: {
            maxWidth: 260,
            style: {
              fontSize: "11px",
              colors: "#000000",
            },
          },
        },
        colors: ["#28C76F"],
        legend: {
          labels: {
            colors: "#000000",
          },
        },
        tooltip: {
          enabled: true,
        },
      },
      topMusterilerChartSeries: [
        {
          name: "Satış Tutarı",
          data: [],
        },
      ],
      topMusterilerChartRenderKey: 0,
      topMusterilerChartTooltipRows: [],
      /** Sağ tık menüsü — çubuk üzerindeyken index (dataPointMouseEnter) */
      topMusteriChartHoverIndex: -1,
      topMusteriContextMenuVisible: false,
      topMusteriContextMenuX: 0,
      topMusteriContextMenuY: 0,
      topMusteriContextMenuIndex: -1,
      /** Satış detayı (SatisDetayStoklariLogo) — ana cari grafiği yerine ürün çubukları */
      satisTutarinaGoreDetayModu: false,
      musteriSatisDetayCariAd: "",
      musteriSatisDetayChartRenderKey: 0,
      musteriSatisDetayChartSeries: [
        {
          name: "Net Tutar",
          data: [],
        },
      ],
      musteriSatisDetayChartTooltipRows: [],
      musteriSatisDetayChartOptions: {
        chart: {
          toolbar: { show: false },
          parentHeightOffset: 0,
        },
        plotOptions: {
          bar: {
            horizontal: true,
            barHeight: "60%",
          },
        },
        dataLabels: {
          enabled: true,
          style: {
            colors: ["#000000"],
          },
          formatter(val) {
            return new Intl.NumberFormat("tr-TR", {
              style: "currency",
              currency: "TRY",
              minimumFractionDigits: 0,
            }).format(val);
          },
        },
        grid: {
          padding: { left: 8, right: 12 },
        },
        xaxis: {
          categories: [],
          title: { text: "Net Tutar" },
        },
        yaxis: {
          labels: {
            maxWidth: 220,
            style: {
              fontSize: "11px",
            },
          },
        },
        colors: ["#00CFE8"],
        tooltip: {
          enabled: true,
        },
      },
      topMusterilerChartOptions: {
        chart: {
          toolbar: { show: false },
          parentHeightOffset: 0,
          foreColor: "#000000",
        },
        plotOptions: {
          bar: {
            horizontal: true,
            barHeight: "60%",
          },
        },
        dataLabels: {
          enabled: true,
          style: {
            colors: ["#000000"],
          },
          formatter(val) {
            return new Intl.NumberFormat("tr-TR", {
              style: "currency",
              currency: "TRY",
              minimumFractionDigits: 0,
            }).format(val);
          },
        },
        grid: {
          padding: { left: 8, right: 12 },
        },
        xaxis: {
          categories: [],
          labels: {
            style: {
              colors: "#000000",
            },
          },
          title: {
            text: "Satış Tutarı",
            style: {
              color: "#000000",
            },
          },
        },
        yaxis: {
          labels: {
            maxWidth: 260,
            style: {
              fontSize: "11px",
              colors: "#000000",
            },
          },
        },
        colors: ["#7367F0"],
        legend: {
          labels: {
            colors: "#000000",
          },
        },
        tooltip: {
          enabled: true,
        },
      },
    };
  },
  computed: {
    ceyrekOzetKartTutarText() {
      const o = this.ceyrekKartOzet;
      if (!o || !Number.isFinite(o.tutar)) return "—";
      return this.formatPara(o.tutar);
    },
    ceyrekOzetKartBaslikText() {
      const o = this.ceyrekKartOzet;
      if (!o || o.yil == null) {
        return "Yıl / çeyrek · Listele ile güncellenir";
      }
      const cq =
        o.ceyrek != null && Number.isFinite(Number(o.ceyrek))
          ? Number(o.ceyrek)
          : "—";
      return `${o.yil} yılı · ${cq}. çeyrek`;
    },
  },
  mounted() {
    document.addEventListener("click", this.onFiltreDisiTikla);
    this.$nextTick(() => this.initListeleFabObserver());
  },
  beforeDestroy() {
    document.removeEventListener("click", this.onFiltreDisiTikla);
    this.destroyListeleFabObserver();
  },
  methods: {
    initListeleFabObserver() {
      this.destroyListeleFabObserver();
      const el = this.$refs.listeleFabSentinel;
      if (!el || typeof IntersectionObserver === "undefined") {
        this.listeleFabVisible = false;
        return;
      }
      this._listeleFabObserver = new IntersectionObserver(
        (entries) => {
          const entry = entries[0];
          if (!entry) return;
          this.listeleFabVisible = !entry.isIntersecting;
        },
        { root: null, rootMargin: "0px", threshold: 0 }
      );
      this._listeleFabObserver.observe(el);
    },
    destroyListeleFabObserver() {
      if (this._listeleFabObserver) {
        this._listeleFabObserver.disconnect();
        this._listeleFabObserver = null;
      }
    },
    onFiltreDisiTikla(e) {
      this.topMusteriContextMenuVisible = false;
      this.topUrunContextMenuVisible = false;
      this.aylikContextMenuVisible = false;
      const c = this.$refs.cariSecimWrap;
      const u = this.$refs.urunSecimWrap;
      if (c && !c.contains(e.target)) this.cariPopoverAcik = false;
      if (u && !u.contains(e.target)) this.urunPopoverAcik = false;
    },
    toggleCariPopover() {
      this.cariPopoverAcik = !this.cariPopoverAcik;
      if (this.cariPopoverAcik) this.urunPopoverAcik = false;
    },
    toggleUrunPopover() {
      this.urunPopoverAcik = !this.urunPopoverAcik;
      if (this.urunPopoverAcik) this.cariPopoverAcik = false;
    },
    /**
     * metin3 / metin4 — virgülle ayrılmış kod listesi (tırnaksız): K1,K2,K3
     * Liste boşsa boş string.
     */
    buildSqlInMetinFromKodlar(kodlar) {
      const temiz = (kodlar || [])
        .map((k) => (k != null ? String(k).trim() : ""))
        .filter(Boolean);
      return temiz.join(",");
    },
    /** metin3 — seçili cari kodları, IN listesi */
    getSorguCariKodu() {
      const kodlar = this.secilenCariler.map((c) =>
        c && c.KOD != null ? String(c.KOD).trim() : ""
      );
      return this.buildSqlInMetinFromKodlar(kodlar);
    },
    /** metin4 — seçili stok kodları, IN listesi */
    getSorguUrunKodu() {
      const kodlar = this.secilenUrunler.map((u) =>
        u && u.KOD != null ? String(u.KOD).trim() : ""
      );
      return this.buildSqlInMetinFromKodlar(kodlar);
    },
    onCariSecildi(cari) {
      if (!cari || !cari.KOD) return;
      const kod = String(cari.KOD).trim();
      if (!kod) {
        this.secilenCari = null;
        return;
      }
      const zaten = this.secilenCariler.some(
        (c) => (c.KOD || "").trim() === kod
      );
      if (!zaten) {
        this.secilenCariler = [
          ...this.secilenCariler,
          { KOD: cari.KOD, AD: cari.AD != null ? String(cari.AD) : "" },
        ];
      }
      this.$nextTick(() => {
        this.secilenCari = null;
      });
    },
    cariListedenCikar(kod) {
      const k = kod != null ? String(kod).trim() : "";
      if (!k) return;
      this.secilenCariler = this.secilenCariler.filter(
        (c) => (c.KOD || "").trim() !== k
      );
    },
    onUrunSecildi(urun) {
      if (!urun || !urun.KOD) return;
      const kod = String(urun.KOD).trim();
      if (!kod) {
        this.secilenUrun = null;
        return;
      }
      const zaten = this.secilenUrunler.some(
        (u) => (u.KOD || "").trim() === kod
      );
      if (!zaten) {
        this.secilenUrunler = [
          ...this.secilenUrunler,
          { KOD: urun.KOD, AD: urun.AD != null ? String(urun.AD) : "" },
        ];
      }
      this.$nextTick(() => {
        this.secilenUrun = null;
      });
    },
    urunListedenCikar(kod) {
      const k = kod != null ? String(kod).trim() : "";
      if (!k) return;
      this.secilenUrunler = this.secilenUrunler.filter(
        (u) => (u.KOD || "").trim() !== k
      );
    },
    cariAra(search, loading) {
      if (search.length >= 4) {
        loading(true);
        this.cariGetir(loading, search, this);
      }
    },
    cariGetir(loading, cariAdi, vm) {
      const kosullar = {
        metin1: cariAdi,
        metin2: "",
        queryKey: "CariHesaplariSpecodeKriterli",
      };
      this.$http
        .post("v1/Dynamic/GetQueryReplaceData", kosullar)
        .then((res) => {
          const gelenler = JSON.parse(res.data.data.dataJson || "[]");
          vm.cariler = gelenler;
          loading(false);
        })
        .catch((error) => {
          loading(false);
          console.error("Cari getirme hatası:", error);
        });
    },
    urunAra(search, loading) {
      if (search.length >= 4) {
        loading(true);
        this.urunGetir(loading, search, this);
      }
    },
    urunGetir(loading, arama, vm) {
      const kosullar = {
        metin1: arama,
        queryKey: "UrunkodAdSource",
      };
      this.$http
        .post("v1/Dynamic/GetQueryReplaceData", kosullar)
        .then((res) => {
          const gelenler = JSON.parse(res.data.data.dataJson || "[]");
          vm.urunler = Array.isArray(gelenler) ? gelenler : [];
          loading(false);
        })
        .catch((error) => {
          loading(false);
          console.error("Ürün getirme hatası:", error);
        });
    },
    onTopMusteriDataPointMouseEnter(_event, _chartContext, config) {
      const idx =
        config && typeof config.dataPointIndex === "number"
          ? config.dataPointIndex
          : -1;
      this.topMusteriChartHoverIndex = idx;
    },
    onTopMusteriDataPointMouseLeave() {
      this.topMusteriChartHoverIndex = -1;
    },
    onTopMusteriChartContextMenu(e) {
      const idx = this.topMusteriChartHoverIndex;
      if (idx < 0) return;
      const row =
        idx >= 0 && this.topMusterilerChartTooltipRows[idx]
          ? this.topMusterilerChartTooltipRows[idx]
          : null;
      if (!row || !row.cariKod) return;
      this.topMusteriContextMenuIndex = idx;
      this.topMusteriContextMenuX = e.clientX;
      this.topMusteriContextMenuY = e.clientY;
      this.topMusteriContextMenuVisible = true;
    },
    async onTopMusteriSatisDetayiGor() {
      const idx = this.topMusteriContextMenuIndex;
      this.topMusteriContextMenuVisible = false;
      const row =
        idx >= 0 && this.topMusterilerChartTooltipRows[idx]
          ? this.topMusterilerChartTooltipRows[idx]
          : null;
      if (!row || !row.cariKod) return;

      const startDate = moment(this.baslangicTarihi).format("DD/MM/YYYY");
      const endDate = moment(this.bitisTarihi).format("DD/MM/YYYY");
      const cariKod = String(row.cariKod).trim();
      if (!cariKod) return;

      const kriterler = {
        metin1: startDate,
        metin2: endDate,
        metin3: cariKod,
        metin4: "",
        metin5: "",
        queryKey: "SatisDetayStoklariLogo",
      };

      try {
        this.$vs.loading();
        const response = await this.$http.post(
          "v1/Dynamic/GetQueryReplaceData",
          kriterler
        );
        if (response.status === 200) {
          const data = JSON.parse(response.data.data.dataJson || "[]");
          const liste = Array.isArray(data) ? data : [];
          if (liste.length === 0) {
            this.$vs.notify({
              title: "Satış detayı",
              text: "Bu cari için kayıt bulunamadı.",
              color: "warning",
              position: "top-center",
            });
            return;
          }
          this.musteriSatisDetayCariAd = row.cariAd
            ? String(row.cariAd).trim()
            : "";
          this.applyMusteriSatisDetayStoklariChart(liste);
          if (!this.musteriSatisDetayChartTooltipRows.length) {
            this.$vs.notify({
              title: "Satış detayı",
              text: "Grafik için geçerli stok satırı bulunamadı.",
              color: "warning",
              position: "top-center",
            });
            return;
          }
          this.satisTutarinaGoreDetayModu = true;
        }
      } catch (error) {
        console.error("SatisDetayStoklariLogo sorgu hatası:", error);
        const errorMessage =
          error.response && error.response.data && error.response.data.Message
            ? error.response.data.Message
            : "Bir hata oluştu.";
        this.$vs.notify({
          title: "Hata",
          text: errorMessage,
          color: "danger",
          position: "top-center",
        });
      } finally {
        this.$vs.loading.close();
      }
    },
    onTopMusteriCariSecFromMenu() {
      const idx = this.topMusteriContextMenuIndex;
      this.topMusteriContextMenuVisible = false;
      const row =
        idx >= 0 && this.topMusterilerChartTooltipRows[idx]
          ? this.topMusterilerChartTooltipRows[idx]
          : null;
      this.topMusteriCariEkleDialog(row);
    },
    /**
     * «Satış Tutarına Göre» — sağ tık menüsünden cariyi çoklu filtreye ekle
     */
    topMusteriCariEkleDialog(row) {
      if (!row || !row.cariKod) return;

      const kod = String(row.cariKod).trim();
      const ad = row.cariAd ? String(row.cariAd).trim() : "";
      if (this.secilenCariler.some((c) => (c.KOD || "").trim() === kod)) {
        this.$vs.notify({
          title: "Cari",
          text: "Bu cari zaten listede.",
          color: "primary",
          position: "top-center",
        });
        return;
      }

      const yeniEtiket = `${kod} — ${ad}`;
      this.$vs.dialog({
        type: "confirm",
        color: "primary",
        title: "Cari ekle",
        text: `${yeniEtiket} cari filtresine eklensin mi?`,
        acceptText: "Evet",
        cancelText: "Vazgeç",
        accept: () => {
          const cariObj = { KOD: kod, AD: ad };
          this.secilenCariler = [...this.secilenCariler, cariObj];
          const exists = this.cariler.some((c) => (c.KOD || "").trim() === kod);
          if (!exists) {
            this.cariler = [...this.cariler, cariObj];
          }
          this.$vs.notify({
            title: "Cari",
            text: `Listeye eklendi: ${kod}`,
            color: "success",
            position: "top-center",
          });
        },
      });
    },
    onTopUrunDataPointMouseEnter(_event, _chartContext, config) {
      const idx =
        config && typeof config.dataPointIndex === "number"
          ? config.dataPointIndex
          : -1;
      this.topUrunChartHoverIndex = idx;
    },
    onTopUrunDataPointMouseLeave() {
      this.topUrunChartHoverIndex = -1;
    },
    onTopUrunChartContextMenu(e) {
      const idx = this.topUrunChartHoverIndex;
      if (idx < 0) return;
      const row =
        idx >= 0 && this.topUrunlerChartTooltipRows[idx]
          ? this.topUrunlerChartTooltipRows[idx]
          : null;
      if (!row || !row.kod) return;
      this.topUrunContextMenuIndex = idx;
      this.topUrunContextMenuX = e.clientX;
      this.topUrunContextMenuY = e.clientY;
      this.topUrunContextMenuVisible = true;
    },
    onAylikChartDataPointMouseEnter(_event, _chartContext, config) {
      const idx =
        config && typeof config.dataPointIndex === "number"
          ? config.dataPointIndex
          : -1;
      this.aylikChartHoverIndex = idx;
    },
    onAylikChartDataPointMouseLeave() {
      this.aylikChartHoverIndex = -1;
    },
    onAylikSatisChartContextMenu(e) {
      const idx = this.aylikChartHoverIndex;
      if (idx < 0) return;
      const row =
        idx >= 0 && this.aylikSatisChartTooltipRows[idx]
          ? this.aylikSatisChartTooltipRows[idx]
          : null;
      if (!row || row.yil == null || row.ay == null) return;
      this.aylikContextMenuIndex = idx;
      this.aylikContextMenuX = e.clientX;
      this.aylikContextMenuY = e.clientY;
      this.aylikContextMenuVisible = true;
    },
    /** Cari ünvanının eksende kısa etiket için ilk kelimesi */
    cariAdIlkKelime(cariAdi) {
      const s = cariAdi != null ? String(cariAdi).trim() : "";
      if (!s) return "—";
      const parts = s.split(/\s+/).filter(Boolean);
      return parts.length ? parts[0] : "—";
    },
    applyAylikMusteriBazliChart(rawData) {
      const arr = Array.isArray(rawData) ? rawData : [];
      const rows = arr
        .map((x) => {
          const cariKod =
            x.CariKodu != null
              ? String(x.CariKodu).trim()
              : x.CARIKOD != null
              ? String(x.CARIKOD).trim()
              : "";
          const cariAd =
            x.CariAdi != null
              ? String(x.CariAdi).trim()
              : x.CARIAD != null
              ? String(x.CARIAD).trim()
              : "";
          const tutar = Number(x.SATISTUTAR);
          const eksenEtiket = this.cariAdIlkKelime(cariAd);
          return {
            cariKod,
            cariAd,
            tutar,
            eksenEtiket,
          };
        })
        .filter((r) => r.cariKod || r.cariAd)
        .sort((a, b) => b.tutar - a.tutar)
        .slice(0, 15);

      this.aylikAyDetayChartTooltipRows = rows;
      const categories = rows.map((r) => r.eksenEtiket || "—");
      const tutarlar = rows.map((r) =>
        Number.isFinite(r.tutar) ? r.tutar : 0
      );

      this.aylikAyDetayChartOptions = {
        ...this.aylikAyDetayChartOptions,
        colors: ["#00CFE8"],
        chart: {
          ...this.aylikAyDetayChartOptions.chart,
          events: {},
        },
        xaxis: {
          ...this.aylikAyDetayChartOptions.xaxis,
          categories,
          title: {
            ...this.aylikAyDetayChartOptions.xaxis.title,
            text: "Satış Tutarı",
          },
        },
        tooltip: {
          ...this.aylikAyDetayChartOptions.tooltip,
          enabled: true,
          custom: (opts) => this.aylikAyDetayTooltipHtml(opts),
        },
      };
      this.aylikAyDetayChartSeries = [
        {
          name: "Satış Tutarı",
          data: tutarlar,
        },
      ];
      this.aylikAyDetayTip = "musteri";
      this.aylikAyDetayChartRenderKey += 1;
    },
    applyAylikStokBazliChart(rawData) {
      const arr = Array.isArray(rawData) ? rawData : [];
      const rows = arr
        .map((x) => {
          const stokKod =
            x.StokKodu != null
              ? String(x.StokKodu).trim()
              : x.KOD != null
              ? String(x.KOD).trim()
              : x.STOKKOD != null
              ? String(x.STOKKOD).trim()
              : x.STOK_KOD != null
              ? String(x.STOK_KOD).trim()
              : "";
          const stokAd = this.pickUrunAdiFromRow(x);
          const tutarRaw =
            x.SatisTutar != null
              ? x.SatisTutar
              : x.SATISTUTAR != null
              ? x.SATISTUTAR
              : x.TOPLAMTUTAR != null
              ? x.TOPLAMTUTAR
              : NaN;
          const tutar = Number(tutarRaw);
          const miktar = this.pickMiktarFromRow(x);
          const eksenEtiket = this.cariAdIlkKelime(stokAd);
          return {
            stokKod,
            stokAd,
            tutar,
            miktar,
            eksenEtiket,
          };
        })
        .filter((r) => r.stokKod || r.stokAd)
        .sort((a, b) => b.tutar - a.tutar)
        .slice(0, 15);

      this.aylikAyDetayChartTooltipRows = rows;
      const categories = rows.map((r) => r.eksenEtiket || "—");
      const tutarlar = rows.map((r) =>
        Number.isFinite(r.tutar) ? r.tutar : 0
      );

      this.aylikAyDetayChartOptions = {
        ...this.aylikAyDetayChartOptions,
        colors: ["#FF9F43"],
        chart: {
          ...this.aylikAyDetayChartOptions.chart,
          events: {},
        },
        xaxis: {
          ...this.aylikAyDetayChartOptions.xaxis,
          categories,
          title: {
            ...this.aylikAyDetayChartOptions.xaxis.title,
            text: "Satış Tutarı",
          },
        },
        tooltip: {
          ...this.aylikAyDetayChartOptions.tooltip,
          enabled: true,
          custom: (opts) => this.aylikAyDetayTooltipHtml(opts),
        },
      };
      this.aylikAyDetayChartSeries = [
        {
          name: "Satış Tutarı",
          data: tutarlar,
        },
      ];
      this.aylikAyDetayTip = "stok";
      this.aylikAyDetayChartRenderKey += 1;
    },
    aylikAyDetayTooltipHtml({ series, seriesIndex, dataPointIndex }) {
      const row = this.aylikAyDetayChartTooltipRows[dataPointIndex];
      const val =
        series &&
        series[seriesIndex] &&
        series[seriesIndex][dataPointIndex] != null
          ? series[seriesIndex][dataPointIndex]
          : null;
      const fmtTutar =
        val != null && Number.isFinite(Number(val))
          ? new Intl.NumberFormat("tr-TR", {
              style: "currency",
              currency: "TRY",
              minimumFractionDigits: 0,
            }).format(Number(val))
          : "—";

      if (this.aylikAyDetayTip === "stok") {
        const kod =
          row && row.stokKod ? this.escapeTooltipHtml(row.stokKod) : "—";
        const ad = row && row.stokAd ? this.escapeTooltipHtml(row.stokAd) : "";
        const adBlock = ad
          ? `<div style="font-weight:600;margin-bottom:6px;max-width:300px;white-space:normal;line-height:1.35;">${ad}</div>`
          : "";
        const miktarLine =
          row && row.miktar != null && Number.isFinite(Number(row.miktar))
            ? `<div style="margin-bottom:4px;"><span style="opacity:0.75;">Miktar:</span> ${this.formatSayi(
                Number(row.miktar)
              )}</div>`
            : "";
        return `<div class="apexcharts-tooltip-custom" style="padding:10px 12px;font-size:12px;">
          ${adBlock}
          <div style="margin-bottom:4px;"><span style="opacity:0.75;">Stok kod:</span> ${kod}</div>
          ${miktarLine}
          <div><span style="opacity:0.75;">Satış tutarı:</span> ${fmtTutar}</div>
        </div>`;
      }

      const kod =
        row && row.cariKod ? this.escapeTooltipHtml(row.cariKod) : "—";
      const ad = row && row.cariAd ? this.escapeTooltipHtml(row.cariAd) : "";
      const adBlock = ad
        ? `<div style="font-weight:600;margin-bottom:6px;max-width:300px;white-space:normal;line-height:1.35;">${ad}</div>`
        : "";
      return `<div class="apexcharts-tooltip-custom" style="padding:10px 12px;font-size:12px;">
        ${adBlock}
        <div style="margin-bottom:4px;"><span style="opacity:0.75;">Cari kod:</span> ${kod}</div>
        <div><span style="opacity:0.75;">Satış tutarı:</span> ${fmtTutar}</div>
      </div>`;
    },
    geriAylikSatisAnaGrafik() {
      this.aylikAyDetayModu = false;
      this.aylikAyDetayBaslik = "";
      this.aylikAyDetayTip = null;
    },
    async onAylikMusteriBazli() {
      const idx = this.aylikContextMenuIndex;
      this.aylikContextMenuVisible = false;
      const row =
        idx >= 0 && this.aylikSatisChartTooltipRows[idx]
          ? this.aylikSatisChartTooltipRows[idx]
          : null;
      if (!row || row.yil == null || row.ay == null) return;

      const kriterler = {
        metin1: String(row.yil),
        metin2: String(row.ay),
        metin3: "",
        metin4: "",
        metin5: "",
        queryKey: "SecilenAyinMusterileri",
      };

      try {
        this.$vs.loading();
        const response = await this.$http.post(
          "v1/Dynamic/GetQueryReplaceData",
          kriterler
        );
        if (response.status === 200) {
          const data = JSON.parse(response.data.data.dataJson || "[]");
          const liste = Array.isArray(data) ? data : [];
          console.log("SecilenAyinMusterileri", liste);
          if (liste.length === 0) {
            this.$vs.notify({
              title: "Müşteri bazlı",
              text: "Bu ay için kayıt bulunamadı.",
              color: "warning",
              position: "top-center",
            });
            return;
          }
          this.aylikAyDetayBaslik = `${row.yil} · ${row.ay}. AY - Müşteri Bazlı (Top 10)`;
          this.applyAylikMusteriBazliChart(liste);
          if (!this.aylikAyDetayChartTooltipRows.length) {
            this.$vs.notify({
              title: "Müşteri bazlı",
              text: "Grafik için geçerli satır bulunamadı.",
              color: "warning",
              position: "top-center",
            });
            return;
          }
          this.aylikAyDetayModu = true;
        }
      } catch (error) {
        console.error("SecilenAyinMusterileri sorgu hatası:", error);
        const errorMessage =
          error.response && error.response.data && error.response.data.Message
            ? error.response.data.Message
            : "Bir hata oluştu.";
        this.$vs.notify({
          title: "Hata",
          text: errorMessage,
          color: "danger",
          position: "top-center",
        });
      } finally {
        this.$vs.loading.close();
      }
    },
    async onAylikStokBazli() {
      const idx = this.aylikContextMenuIndex;
      this.aylikContextMenuVisible = false;
      const row =
        idx >= 0 && this.aylikSatisChartTooltipRows[idx]
          ? this.aylikSatisChartTooltipRows[idx]
          : null;
      if (!row || row.yil == null || row.ay == null) return;

      const kriterler = {
        metin1: String(row.yil),
        metin2: String(row.ay),
        metin3: "",
        metin4: "",
        metin5: "",
        queryKey: "SecilenAyinStoklari",
      };

      try {
        this.$vs.loading();
        const response = await this.$http.post(
          "v1/Dynamic/GetQueryReplaceData",
          kriterler
        );
        if (response.status === 200) {
          const data = JSON.parse(response.data.data.dataJson || "[]");
          const liste = Array.isArray(data) ? data : [];
          console.log("SecilenAyinStoklari", liste);
          if (liste.length === 0) {
            this.$vs.notify({
              title: "Stok bazlı",
              text: "Bu ay için kayıt bulunamadı.",
              color: "warning",
              position: "top-center",
            });
            return;
          }
          this.aylikAyDetayBaslik = `${row.yil} · ${row.ay}. AY- Stok Bazlı (Top 10)`;
          this.applyAylikStokBazliChart(liste);
          if (!this.aylikAyDetayChartTooltipRows.length) {
            this.$vs.notify({
              title: "Stok bazlı",
              text: "Grafik için geçerli satır bulunamadı.",
              color: "warning",
              position: "top-center",
            });
            return;
          }
          this.aylikAyDetayModu = true;
        }
      } catch (error) {
        console.error("SecilenAyinStoklari sorgu hatası:", error);
        const errorMessage =
          error.response && error.response.data && error.response.data.Message
            ? error.response.data.Message
            : "Bir hata oluştu.";
        this.$vs.notify({
          title: "Hata",
          text: errorMessage,
          color: "danger",
          position: "top-center",
        });
      } finally {
        this.$vs.loading.close();
      }
    },
    onTopUrunSecFromMenu() {
      const idx = this.topUrunContextMenuIndex;
      this.topUrunContextMenuVisible = false;
      const row =
        idx >= 0 && this.topUrunlerChartTooltipRows[idx]
          ? this.topUrunlerChartTooltipRows[idx]
          : null;
      this.topUrunUrunEkleDialog(row);
    },
    /**
     * «En Çok Satan Ürünler» — sağ tık «Seç» ile stok kodunu çoklu filtreye ekle
     */
    topUrunUrunEkleDialog(row) {
      if (!row || !row.kod) return;

      const kod = String(row.kod).trim();
      const ad = row.urunAdi ? String(row.urunAdi).trim() : "";
      if (this.secilenUrunler.some((u) => (u.KOD || "").trim() === kod)) {
        this.$vs.notify({
          title: "Ürün",
          text: "Bu stok kodu zaten listede.",
          color: "primary",
          position: "top-center",
        });
        return;
      }

      const yeniEtiket = `${kod} — ${ad}`;
      this.$vs.dialog({
        type: "confirm",
        color: "primary",
        title: "Stok kodu ekle",
        text: `${yeniEtiket} ürün filtresine eklensin mi?`,
        acceptText: "Evet",
        cancelText: "Vazgeç",
        accept: () => {
          const urunObj = { KOD: kod, AD: ad };
          this.secilenUrunler = [...this.secilenUrunler, urunObj];
          const exists = this.urunler.some((u) => (u.KOD || "").trim() === kod);
          if (!exists) {
            this.urunler = [...this.urunler, urunObj];
          }
          this.$vs.notify({
            title: "Ürün",
            text: `Listeye eklendi: ${kod}`,
            color: "success",
            position: "top-center",
          });
        },
      });
    },
    formatPara(value) {
      if (!value || isNaN(value)) return "0 ₺";
      return (
        new Intl.NumberFormat("tr-TR", {
          minimumFractionDigits: 2,
          maximumFractionDigits: 2,
        }).format(value) + " ₺"
      );
    },
    formatSayi(value) {
      if (!value || isNaN(value)) return "0";
      return new Intl.NumberFormat("tr-TR", {
        minimumFractionDigits: 0,
        maximumFractionDigits: 0,
      }).format(value);
    },
    escapeTooltipHtml(text) {
      return String(text)
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;");
    },
    /** Sorgu kolon adı farklı olabileceği için yaygın Logo alanları */
    pickUrunAdiFromRow(x) {
      const keys = [
        "StokAdi",
        "STOKADI",
        "MALZEMEADI",
        "URUNADI",
        "STOK_ADI",
        "AD",
        "ACIKLAMA",
      ];
      for (let i = 0; i < keys.length; i++) {
        const v = x[keys[i]];
        if (v != null && String(v).trim() !== "") return String(v).trim();
      }
      return "";
    },
    pickMiktarFromRow(x) {
      const keys = [
        "Miktar",
        "MIKTAR",
        "TOPLAMIKTAR",
        "TOPLAMMIKTAR",
        "TOPLAM_MIKTAR",
      ];
      for (let i = 0; i < keys.length; i++) {
        const v = x[keys[i]];
        if (v != null && v !== "") {
          const n = Number(v);
          if (Number.isFinite(n)) return n;
        }
      }
      return null;
    },
    /** CeyrekBazliSatisTutarlari — eksen etiketi (kolon adları değişebilir) */
    pickCeyrekEtiketFromRow(x) {
      const keys = [
        "YILCEYREK",
        "YIL_CEYREK",
        "DONEM",
        "DONEMADI",
        "CEYREKADI",
        "ETIKET",
        "ACIKLAMA",
      ];
      for (let i = 0; i < keys.length; i++) {
        const v = x[keys[i]];
        if (v != null && String(v).trim() !== "") return String(v).trim();
      }
      const y =
        x.YIL != null && String(x.YIL).trim() !== ""
          ? String(x.YIL).trim()
          : "";
      const c =
        x.CEYREK != null && String(x.CEYREK).trim() !== ""
          ? String(x.CEYREK).trim()
          : x.CEYREKNO != null && String(x.CEYREKNO).trim() !== ""
          ? String(x.CEYREKNO).trim()
          : "";
      if (y && c) return `${y} Q${c}`;
      if (y) return y;
      if (c) return `Q${c}`;
      return "";
    },
    pickCeyrekTutarFromRow(x) {
      const keys = [
        "SATISTUTAR",
        "TOPLAMSATIS",
        "TOPLAMTUTAR",
        "NETTUTAR",
        "TUTAR",
        "SATIS",
      ];
      for (let i = 0; i < keys.length; i++) {
        const v = x[keys[i]];
        if (v != null && v !== "") {
          const n = Number(v);
          if (Number.isFinite(n)) return n;
        }
      }
      return NaN;
    },
    topUrunlerTooltipHtml({ series, seriesIndex, dataPointIndex }) {
      const row = this.topUrunlerChartTooltipRows[dataPointIndex];
      const val =
        series &&
        series[seriesIndex] &&
        series[seriesIndex][dataPointIndex] != null
          ? series[seriesIndex][dataPointIndex]
          : null;
      const fmtTutar =
        val != null && Number.isFinite(Number(val))
          ? new Intl.NumberFormat("tr-TR", {
              style: "currency",
              currency: "TRY",
              minimumFractionDigits: 0,
            }).format(Number(val))
          : "—";
      const kod = row && row.kod ? this.escapeTooltipHtml(row.kod) : "—";
      const ad = row && row.urunAdi ? this.escapeTooltipHtml(row.urunAdi) : "";
      const m =
        row && row.miktar != null && Number.isFinite(row.miktar)
          ? this.formatSayi(row.miktar)
          : "—";
      const adBlock = ad
        ? `<div style="font-weight:600;margin-bottom:6px;max-width:280px;white-space:normal;line-height:1.35;">${ad}</div>`
        : "";
      return `<div class="apexcharts-tooltip-custom" style="padding:10px 12px;font-size:12px;">
        ${adBlock}
        <div style="margin-bottom:4px;"><span style="opacity:0.75;">Kod:</span> ${kod}</div>
        <div style="margin-bottom:4px;"><span style="opacity:0.75;">Miktar:</span> ${m}</div>
        <div><span style="opacity:0.75;">Net tutar:</span> ${fmtTutar}</div>
      </div>`;
    },
    topMusterilerTooltipHtml({ series, seriesIndex, dataPointIndex }) {
      const row = this.topMusterilerChartTooltipRows[dataPointIndex];
      const val =
        series &&
        series[seriesIndex] &&
        series[seriesIndex][dataPointIndex] != null
          ? series[seriesIndex][dataPointIndex]
          : null;
      const fmtTutar =
        val != null && Number.isFinite(Number(val))
          ? new Intl.NumberFormat("tr-TR", {
              style: "currency",
              currency: "TRY",
              minimumFractionDigits: 0,
            }).format(Number(val))
          : "—";
      const kod =
        row && row.cariKod ? this.escapeTooltipHtml(row.cariKod) : "—";
      const ad = row && row.cariAd ? this.escapeTooltipHtml(row.cariAd) : "";
      const adBlock = ad
        ? `<div style="font-weight:600;margin-bottom:6px;max-width:300px;white-space:normal;line-height:1.35;">${ad}</div>`
        : "";
      return `<div class="apexcharts-tooltip-custom" style="padding:10px 12px;font-size:12px;">
        ${adBlock}
        <div style="margin-bottom:4px;"><span style="opacity:0.75;">Cari kod:</span> ${kod}</div>
        <div><span style="opacity:0.75;">Satış tutarı:</span> ${fmtTutar}</div>
      </div>`;
    },
    /** StokDetayinaGoreMusteriler grafiği — Satış Tutarına Göre ile aynı tooltip, ayrı satır dizisi */
    topUrunDetayMusteriTooltipHtml({ series, seriesIndex, dataPointIndex }) {
      const row = this.topUrunDetayChartTooltipRows[dataPointIndex];
      const val =
        series &&
        series[seriesIndex] &&
        series[seriesIndex][dataPointIndex] != null
          ? series[seriesIndex][dataPointIndex]
          : null;
      const fmtTutar =
        val != null && Number.isFinite(Number(val))
          ? new Intl.NumberFormat("tr-TR", {
              style: "currency",
              currency: "TRY",
              minimumFractionDigits: 0,
            }).format(Number(val))
          : "—";
      const kod =
        row && row.cariKod ? this.escapeTooltipHtml(row.cariKod) : "—";
      const ad = row && row.cariAd ? this.escapeTooltipHtml(row.cariAd) : "";
      const adBlock = ad
        ? `<div style="font-weight:600;margin-bottom:6px;max-width:300px;white-space:normal;line-height:1.35;">${ad}</div>`
        : "";
      return `<div class="apexcharts-tooltip-custom" style="padding:10px 12px;font-size:12px;">
        ${adBlock}
        <div style="margin-bottom:4px;"><span style="opacity:0.75;">Cari kod:</span> ${kod}</div>
        <div><span style="opacity:0.75;">Satış tutarı:</span> ${fmtTutar}</div>
      </div>`;
    },
    musteriSatisDetayTooltipHtml({ series, seriesIndex, dataPointIndex }) {
      const row = this.musteriSatisDetayChartTooltipRows[dataPointIndex];
      const val =
        series &&
        series[seriesIndex] &&
        series[seriesIndex][dataPointIndex] != null
          ? series[seriesIndex][dataPointIndex]
          : null;
      const fmtTutar =
        val != null && Number.isFinite(Number(val))
          ? new Intl.NumberFormat("tr-TR", {
              style: "currency",
              currency: "TRY",
              minimumFractionDigits: 0,
            }).format(Number(val))
          : "—";
      const kod = row && row.kod ? this.escapeTooltipHtml(row.kod) : "—";
      const ad = row && row.urunAdi ? this.escapeTooltipHtml(row.urunAdi) : "";
      const m =
        row && row.miktar != null && Number.isFinite(row.miktar)
          ? this.formatSayi(row.miktar)
          : "—";
      const adBlock = ad
        ? `<div style="font-weight:600;margin-bottom:6px;max-width:280px;white-space:normal;line-height:1.35;">${ad}</div>`
        : "";
      return `<div class="apexcharts-tooltip-custom" style="padding:10px 12px;font-size:12px;">
        ${adBlock}
        <div style="margin-bottom:4px;"><span style="opacity:0.75;">Kod:</span> ${kod}</div>
        <div style="margin-bottom:4px;"><span style="opacity:0.75;">Miktar:</span> ${m}</div>
        <div><span style="opacity:0.75;">Net tutar:</span> ${fmtTutar}</div>
      </div>`;
    },
    /**
     * SatisDetayStoklariLogo sonucu — En Çok Satan Ürünler ile aynı mantık (ilk 10, yatay bar).
     */
    applyMusteriSatisDetayStoklariChart(rawData) {
      const arr = Array.isArray(rawData) ? rawData : [];
      const rows = arr
        .map((x) => {
          const kod = x.KOD != null ? String(x.KOD).trim() : "";
          const tutar = Number(x.TOPLAMTUTAR);
          const miktarRaw = this.pickMiktarFromRow(x);
          const miktar = miktarRaw != null ? miktarRaw : NaN;
          return {
            kod,
            tutar,
            miktar: Number.isFinite(miktar) ? miktar : null,
            urunAdi: this.pickUrunAdiFromRow(x),
          };
        })
        .filter((x) => x.kod)
        .sort((a, b) => b.tutar - a.tutar)
        .slice(0, 10);

      this.musteriSatisDetayChartTooltipRows = rows;
      const kodlar = rows.map((x) => x.kod);
      const tutarlar = rows.map((x) =>
        Number.isFinite(x.tutar) ? x.tutar : 0
      );

      this.musteriSatisDetayChartOptions = {
        ...this.musteriSatisDetayChartOptions,
        chart: {
          ...this.musteriSatisDetayChartOptions.chart,
          events: {},
        },
        xaxis: {
          ...this.musteriSatisDetayChartOptions.xaxis,
          categories: kodlar,
        },
        tooltip: {
          ...this.musteriSatisDetayChartOptions.tooltip,
          enabled: true,
          custom: (opts) => this.musteriSatisDetayTooltipHtml(opts),
        },
      };
      this.musteriSatisDetayChartSeries = [
        {
          ...this.musteriSatisDetayChartSeries[0],
          name: "Net Tutar",
          data: tutarlar,
        },
      ];
      this.musteriSatisDetayChartRenderKey += 1;
    },
    geriSatisTutarinaGoreAnaGrafik() {
      this.satisTutarinaGoreDetayModu = false;
      this.musteriSatisDetayCariAd = "";
    },
    /**
     * StokDetayinaGoreMusteriler — SatisTutarinaGoreMusteri ile aynı satır şekli (CARIKOD, CARIAD, TOPLAMSATIS).
     */
    applyTopUrunDetayMusteriChart(rawData) {
      const rows = Array.isArray(rawData) ? rawData : [];
      const chartRows = rows
        .map((x) => {
          const cariKod = x.CARIKOD != null ? String(x.CARIKOD).trim() : "";
          const cariAd = x.CARIAD != null ? String(x.CARIAD).trim() : "";
          const tutar = Number(x.TOPLAMSATIS);
          return {
            cariKod,
            cariAd,
            tutar,
          };
        })
        .filter((x) => x.cariKod || x.cariAd)
        .sort((a, b) => b.tutar - a.tutar)
        .slice(0, 10);

      this.topUrunDetayChartTooltipRows = chartRows;
      const categories = chartRows.map((x) => x.cariKod || x.cariAd);
      const tutarlar = chartRows.map((x) =>
        Number.isFinite(x.tutar) ? x.tutar : 0
      );

      this.topUrunDetayChartOptions = {
        ...this.topUrunDetayChartOptions,
        chart: {
          ...this.topUrunDetayChartOptions.chart,
          events: {},
        },
        xaxis: {
          ...this.topUrunDetayChartOptions.xaxis,
          categories,
          title: {
            ...this.topUrunDetayChartOptions.xaxis.title,
            text: "Satış Tutarı",
          },
        },
        tooltip: {
          ...this.topUrunDetayChartOptions.tooltip,
          enabled: true,
          custom: (opts) => this.topUrunDetayMusteriTooltipHtml(opts),
        },
      };
      this.topUrunDetayChartSeries = [
        {
          name: "Satış Tutarı",
          data: tutarlar,
        },
      ];
      this.topUrunDetayChartRenderKey += 1;
    },
    geriTopUrunAnaGrafik() {
      this.topUrunDetayModu = false;
      this.topUrunDetayBaslik = "";
    },
    async onTopUrunStokDetayGor() {
      const idx = this.topUrunContextMenuIndex;
      this.topUrunContextMenuVisible = false;
      const row =
        idx >= 0 && this.topUrunlerChartTooltipRows[idx]
          ? this.topUrunlerChartTooltipRows[idx]
          : null;
      if (!row || !row.kod) return;

      const startDate = moment(this.baslangicTarihi).format("DD/MM/YYYY");
      const endDate = moment(this.bitisTarihi).format("DD/MM/YYYY");
      const stokKod = String(row.kod).trim();
      if (!stokKod) return;

      const kriterler = {
        metin1: startDate,
        metin2: endDate,
        metin3: stokKod,
        metin4: "",
        metin5: "",
        queryKey: "StokDetayinaGoreMusteriler",
      };

      try {
        this.$vs.loading();
        const response = await this.$http.post(
          "v1/Dynamic/GetQueryReplaceData",
          kriterler
        );
        if (response.status === 200) {
          const data = JSON.parse(response.data.data.dataJson || "[]");
          const liste = Array.isArray(data) ? data : [];
          if (liste.length === 0) {
            this.$vs.notify({
              title: "Detay",
              text: "Bu stok için cari kaydı bulunamadı.",
              color: "warning",
              position: "top-center",
            });
            return;
          }
          const kodEtiket = stokKod;
          const ad = row.urunAdi ? String(row.urunAdi).trim() : "";
          this.topUrunDetayBaslik = ad ? `${kodEtiket} — ${ad}` : kodEtiket;
          this.applyTopUrunDetayMusteriChart(liste);
          if (!this.topUrunDetayChartTooltipRows.length) {
            this.$vs.notify({
              title: "Detay",
              text: "Grafik için geçerli cari satırı bulunamadı.",
              color: "warning",
              position: "top-center",
            });
            return;
          }
          this.topUrunDetayModu = true;
        }
      } catch (error) {
        console.error("StokDetayinaGoreMusteriler sorgu hatası:", error);
        const errorMessage =
          error.response && error.response.data && error.response.data.Message
            ? error.response.data.Message
            : "Bir hata oluştu.";
        this.$vs.notify({
          title: "Hata",
          text: errorMessage,
          color: "danger",
          position: "top-center",
        });
      } finally {
        this.$vs.loading.close();
      }
    },
    async listele() {
      if (!this.baslangicTarihi || !this.bitisTarihi) {
        this.$vs.notify({
          title: "Uyarı",
          text: "Lütfen başlangıç ve bitiş tarihlerini seçiniz.",
          color: "warning",
          position: "top-center",
        });
        return;
      }
      this.satisTutarinaGoreDetayModu = false;
      this.musteriSatisDetayCariAd = "";
      this.topUrunDetayModu = false;
      this.topUrunDetayBaslik = "";
      this.aylikAyDetayModu = false;
      this.aylikAyDetayBaslik = "";
      this.aylikAyDetayTip = null;
      await this.listeleEnCokSatanUrunler();
      await this.listeleSatisTutarinaGoreMusteri();
      await this.listeleCeyrekBazliSatisTutarlari();
      await this.listeleAyBazliSatisTutarlari();
    },
    async listeleEnCokSatanUrunler() {
      const startDate = moment(this.baslangicTarihi).format("DD/MM/YYYY");
      const endDate = moment(this.bitisTarihi).format("DD/MM/YYYY");

      const kriterler = {
        metin1: startDate,
        metin2: endDate,
        metin3: this.getSorguCariKodu(),
        metin4: this.getSorguUrunKodu(),
        metin5: "",
        queryKey: "EnCokSatilanStoklarLogo",
      };

      try {
        this.$vs.loading();
        this.rawData = [];
        this.dataSource = new DataSource({
          store: new ArrayStore({
            data: [],
            key: "FaturaNo",
          }),
        });

        const response = await this.$http.post(
          "v1/Dynamic/GetQueryReplaceData",
          kriterler
        );

        if (response.status === 200) {
          const data = JSON.parse(response.data.data.dataJson || "[]");
          this.rawData = Array.isArray(data) ? data : [];

          // EN ÇOK SATAN ÜRÜNLER (İlk 10) — sıra + sayı garantisi (eksen/çubuk kayması olmasın)
          const rows = this.rawData
            .map((x) => {
              const kod = x.KOD != null ? String(x.KOD).trim() : "";
              const tutar = Number(x.TOPLAMTUTAR);
              const miktarRaw = this.pickMiktarFromRow(x);
              const miktar = miktarRaw != null ? miktarRaw : NaN;
              return {
                kod,
                tutar,
                miktar: Number.isFinite(miktar) ? miktar : null,
                urunAdi: this.pickUrunAdiFromRow(x),
              };
            })
            .filter((x) => x.kod)
            .sort((a, b) => b.tutar - a.tutar)
            .slice(0, 10);

          this.topUrunlerChartTooltipRows = rows;

          const kodlar = rows.map((x) => x.kod);
          const tutarlar = rows.map((x) =>
            Number.isFinite(x.tutar) ? x.tutar : 0
          );

          this.topUrunlerChartOptions = {
            ...this.topUrunlerChartOptions,
            chart: {
              ...this.topUrunlerChartOptions.chart,
              events: {
                dataPointMouseEnter: (e, chartCtx, cfg) => {
                  this.onTopUrunDataPointMouseEnter(e, chartCtx, cfg);
                },
                dataPointMouseLeave: () => {
                  this.onTopUrunDataPointMouseLeave();
                },
              },
            },
            xaxis: {
              ...this.topUrunlerChartOptions.xaxis,
              categories: kodlar,
            },
            tooltip: {
              ...this.topUrunlerChartOptions.tooltip,
              enabled: true,
              custom: (opts) => this.topUrunlerTooltipHtml(opts),
            },
          };
          this.topUrunlerChartSeries = [
            {
              ...this.topUrunlerChartSeries[0],
              data: tutarlar,
            },
          ];
          this.topUrunlerChartRenderKey += 1;
        }
        this.$vs.loading.close();
      } catch (error) {
        this.$vs.loading.close();
        console.error("En çok satan ürünler sorgu hatası:", error);
        const errorMessage =
          error.response && error.response.data && error.response.data.Message
            ? error.response.data.Message
            : "Bir hata oluştu.";
        this.$vs.notify({
          title: "Hata",
          text: errorMessage,
          color: "danger",
          position: "top-center",
        });
      }
    },
    /**
     * Aynı tarih kriterleri (metin1–metin5) — queryKey: SatisTutarinaGoreMusteri
     * «Satış Tutarına Göre» yatay bar grafiğini doldurur (CARIKOD, CARIAD, TOPLAMSATIS).
     */
    async listeleSatisTutarinaGoreMusteri() {
      const startDate = moment(this.baslangicTarihi).format("DD/MM/YYYY");
      const endDate = moment(this.bitisTarihi).format("DD/MM/YYYY");

      const kriterler = {
        metin1: startDate,
        metin2: endDate,
        metin3: this.getSorguCariKodu(),
        metin4: this.getSorguUrunKodu(),
        metin5: "",
        queryKey: "SatisTutarinaGoreMusteri",
      };

      try {
        const response = await this.$http.post(
          "v1/Dynamic/GetQueryReplaceData",
          kriterler
        );

        if (response.status === 200) {
          const data = JSON.parse(response.data.data.dataJson || "[]");
          const rows = Array.isArray(data) ? data : [];
          this.satisTutarinaGoreMusteriData = rows;

          const chartRows = rows
            .map((x) => {
              const cariKod = x.CARIKOD != null ? String(x.CARIKOD).trim() : "";
              const cariAd = x.CARIAD != null ? String(x.CARIAD).trim() : "";
              const tutar = Number(x.TOPLAMSATIS);
              return {
                cariKod,
                cariAd,
                tutar,
              };
            })
            .filter((x) => x.cariKod || x.cariAd)
            .sort((a, b) => b.tutar - a.tutar)
            .slice(0, 10);

          this.topMusterilerChartTooltipRows = chartRows;

          const categories = chartRows.map((x) => x.cariKod || x.cariAd);
          const tutarlar = chartRows.map((x) =>
            Number.isFinite(x.tutar) ? x.tutar : 0
          );

          this.topMusterilerChartOptions = {
            ...this.topMusterilerChartOptions,
            chart: {
              ...this.topMusterilerChartOptions.chart,
              events: {
                dataPointMouseEnter: (e, chartCtx, cfg) => {
                  this.onTopMusteriDataPointMouseEnter(e, chartCtx, cfg);
                },
                dataPointMouseLeave: () => {
                  this.onTopMusteriDataPointMouseLeave();
                },
              },
            },
            xaxis: {
              ...this.topMusterilerChartOptions.xaxis,
              categories,
              title: {
                ...this.topMusterilerChartOptions.xaxis.title,
                text: "Satış Tutarı",
              },
            },
            tooltip: {
              ...this.topMusterilerChartOptions.tooltip,
              enabled: true,
              custom: (opts) => this.topMusterilerTooltipHtml(opts),
            },
          };
          this.topMusterilerChartSeries = [
            {
              name: "Satış Tutarı",
              data: tutarlar,
            },
          ];
          this.topMusterilerChartRenderKey += 1;
        }
      } catch (error) {
        console.error("SatisTutarinaGoreMusteri sorgu hatası:", error);
        const errorMessage =
          error.response && error.response.data && error.response.data.Message
            ? error.response.data.Message
            : "Bir hata oluştu.";
        this.$vs.notify({
          title: "Hata",
          text: errorMessage,
          color: "danger",
          position: "top-center",
        });
      }
    },
    /**
     * metin1–metin5 aynı — queryKey: CeyrekBazliSatisTutarlari → «Çeyrek Bazında Satış Tutarı» grafiği
     */
    async listeleCeyrekBazliSatisTutarlari() {
      const startDate = moment(this.baslangicTarihi).format("DD/MM/YYYY");
      const endDate = moment(this.bitisTarihi).format("DD/MM/YYYY");

      const kriterler = {
        metin1: startDate,
        metin2: endDate,
        metin3: this.getSorguCariKodu(),
        metin4: this.getSorguUrunKodu(),
        metin5: "",
        queryKey: "CeyrekBazliSatisTutarlari",
      };

      try {
        const response = await this.$http.post(
          "v1/Dynamic/GetQueryReplaceData",
          kriterler
        );

        if (response.status === 200) {
          const data = JSON.parse(response.data.data.dataJson || "[]");
          const src = Array.isArray(data) ? data : [];
          this.ceyrekBazliSatisRaw = src;

          const rows = src
            .map((x) => {
              const etiket = this.pickCeyrekEtiketFromRow(x);
              const tutar = this.pickCeyrekTutarFromRow(x);
              const yil = Number(x.YIL);
              const ceyrek = Number(x.CEYREK != null ? x.CEYREK : x.CEYREKNO);
              return {
                etiket,
                tutar,
                yil: Number.isFinite(yil) ? yil : null,
                ceyrek: Number.isFinite(ceyrek) ? ceyrek : null,
              };
            })
            .filter(
              (r) => r.etiket && r.tutar != null && Number.isFinite(r.tutar)
            )
            .sort((a, b) => {
              if (a.yil != null && b.yil != null && a.yil !== b.yil) {
                return a.yil - b.yil;
              }
              if (
                a.ceyrek != null &&
                b.ceyrek != null &&
                a.ceyrek !== b.ceyrek
              ) {
                return a.ceyrek - b.ceyrek;
              }
              return 0;
            });

          const categories = rows.map((r) =>
            r.yil != null && r.ceyrek != null
              ? `${r.yil} · ${r.ceyrek}. çeyrek`
              : r.etiket
          );
          const tutarlar = rows.map((r) => r.tutar);

          if (rows.length) {
            const son = rows[rows.length - 1];
            this.ceyrekKartOzet = {
              yil: son.yil,
              ceyrek: son.ceyrek,
              tutar: son.tutar,
            };
          } else {
            this.ceyrekKartOzet = null;
          }

          this.ceyrekSatisChartOptions = {
            ...this.ceyrekSatisChartOptions,
            xaxis: {
              ...this.ceyrekSatisChartOptions.xaxis,
              categories,
              title: {
                ...this.ceyrekSatisChartOptions.xaxis.title,
                text: "Satış Tutarı",
              },
            },
          };
          this.ceyrekSatisChartSeries = [
            {
              name: "Satış Tutarı",
              data: tutarlar,
            },
          ];
          this.ceyrekSatisChartRenderKey += 1;
        }
      } catch (error) {
        console.error("CeyrekBazliSatisTutarlari sorgu hatası:", error);
        const errorMessage =
          error.response && error.response.data && error.response.data.Message
            ? error.response.data.Message
            : "Bir hata oluştu.";
        this.$vs.notify({
          title: "Hata",
          text: errorMessage,
          color: "danger",
          position: "top-center",
        });
      }
    },
    /**
     * metin1–metin5 aynı — queryKey: AyBazliSatisTutarlari → «Aylık Satış Tutarı» sütun grafiği
     */
    async listeleAyBazliSatisTutarlari() {
      const startDate = moment(this.baslangicTarihi).format("DD/MM/YYYY");
      const endDate = moment(this.bitisTarihi).format("DD/MM/YYYY");

      const kriterler = {
        metin1: startDate,
        metin2: endDate,
        metin3: this.getSorguCariKodu(),
        metin4: this.getSorguUrunKodu(),
        metin5: "",
        queryKey: "AyBazliSatisTutarlari",
      };

      try {
        const response = await this.$http.post(
          "v1/Dynamic/GetQueryReplaceData",
          kriterler
        );

        if (response.status === 200) {
          const data = JSON.parse(response.data.data.dataJson || "[]");
          const src = Array.isArray(data) ? data : [];
          this.ayBazliSatisRaw = src;

          const chartRows = src
            .map((x) => {
              const yil = Number(x.YIL);
              const ay = Number(x.AY);
              const tutar = Number(x.SATISTUTAR);
              return {
                yil: Number.isFinite(yil) ? yil : null,
                ay: Number.isFinite(ay) ? ay : null,
                tutar,
              };
            })
            .filter(
              (r) => r.yil != null && r.ay != null && Number.isFinite(r.tutar)
            )
            .sort((a, b) => {
              if (a.yil !== b.yil) return a.yil - b.yil;
              return a.ay - b.ay;
            });

          const categories = chartRows.map((r) => `${r.yil} · ${r.ay}. ay`);
          const tutarlar = chartRows.map((r) => r.tutar);

          this.aylikSatisChartTooltipRows = chartRows;

          this.aylikSatisChartOptions = {
            ...this.aylikSatisChartOptions,
            chart: {
              ...this.aylikSatisChartOptions.chart,
              events: {
                dataPointMouseEnter: (e, chartCtx, cfg) => {
                  this.onAylikChartDataPointMouseEnter(e, chartCtx, cfg);
                },
                dataPointMouseLeave: () => {
                  this.onAylikChartDataPointMouseLeave();
                },
              },
            },
            xaxis: {
              ...this.aylikSatisChartOptions.xaxis,
              categories,
              title: {
                ...this.aylikSatisChartOptions.xaxis.title,
                text: "Satış Tutarı",
              },
            },
          };
          this.aylikSatisChartSeries = [
            {
              name: "Satış Tutarı",
              data: tutarlar,
            },
          ];
          this.aylikSatisChartRenderKey += 1;
        }
      } catch (error) {
        console.error("AyBazliSatisTutarlari sorgu hatası:", error);
        const errorMessage =
          error.response && error.response.data && error.response.data.Message
            ? error.response.data.Message
            : "Bir hata oluştu.";
        this.$vs.notify({
          title: "Hata",
          text: errorMessage,
          color: "danger",
          position: "top-center",
        });
      }
    },
  },
};
</script>

<style scoped lang="scss">
/* Tüm kurallar .satis-raporu-view kökü altında — bu sayfaya özel, başka view’lara sızmasın */
.satis-raporu-view {
  .satis-filtre-panel {
    background: linear-gradient(145deg, #ffffff 0%, #f4f6fb 100%);
    border: 1px solid rgba(115, 103, 240, 0.1);
    border-radius: 8px;
    box-shadow: 0 2px 12px rgba(34, 41, 47, 0.04);
    overflow: visible;
  }

  .satis-filtre-panel--compact .satis-filtre-panel-body {
    padding: 10px 12px 12px;
  }

  .satis-filtre-panel-body {
    padding: 12px 14px 14px;
  }

  .satis-filtre-grid {
    align-items: flex-end;
  }

  .satis-filtre-label {
    display: block;
    font-size: 0.6875rem;
    font-weight: 600;
    text-transform: uppercase;
    letter-spacing: 0.03em;
    color: #6e6b7b;
    margin-bottom: 4px;
    line-height: 1.2;
  }

  .satis-filtre-label--inline {
    display: inline-flex;
    align-items: center;
    gap: 4px;
    margin-bottom: 0;
    text-transform: none;
    letter-spacing: 0;
    font-size: 0.8125rem;
    font-weight: 600;
    color: #5e5873;
  }

  .satis-filtre-label-ico {
    width: 14px;
    height: 14px;
    color: #7367f0;
  }

  .satis-filtre-label-row {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
    margin-bottom: 4px;
    flex-wrap: nowrap;
  }

  .satis-filtre-field {
    position: relative;
  }

  .satis-filtre-secim-wrap {
    position: relative;
    flex-shrink: 0;
  }

  .satis-filtre-badge {
    min-width: 22px;
    height: 22px;
    padding: 0 6px;
    border: none;
    border-radius: 999px;
    font-size: 0.6875rem;
    font-weight: 700;
    line-height: 1;
    cursor: pointer;
    background: #ebe9f1;
    color: #b9b9c3;
    transition: background 0.15s ease, color 0.15s ease, box-shadow 0.15s ease;
  }

  .satis-filtre-badge:hover {
    background: #e0deea;
    color: #6e6b7b;
  }

  .satis-filtre-badge--active {
    background: linear-gradient(135deg, #7367f0 0%, #9e95f5 100%);
    color: #fff;
    box-shadow: 0 2px 8px rgba(115, 103, 240, 0.35);
  }

  .satis-filtre-popover {
    position: absolute;
    right: 0;
    top: calc(100% + 6px);
    z-index: 20050;
    min-width: 320px;
    max-width: min(440px, 96vw);
    max-height: 220px;
    display: flex;
    flex-direction: column;
    background: #fff;
    border: 1px solid rgba(115, 103, 240, 0.15);
    border-radius: 10px;
    box-shadow: 0 12px 40px rgba(34, 41, 47, 0.12);
  }

  .satis-filtre-popover-head {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 6px 10px;
    font-size: 0.6875rem;
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 0.03em;
    color: #5e5873;
    border-bottom: 1px solid #ebe9f1;
  }

  .satis-filtre-popover-count {
    background: #7367f0;
    color: #fff;
    font-size: 0.6875rem;
    padding: 2px 8px;
    border-radius: 999px;
  }

  .satis-filtre-popover-empty {
    padding: 12px 12px;
    font-size: 0.75rem;
    color: #b9b9c3;
    text-align: center;
    line-height: 1.4;
  }

  .satis-filtre-popover-list {
    list-style: none;
    margin: 0;
    padding: 6px;
    overflow-y: auto;
    flex: 1;
  }

  .satis-filtre-popover-item {
    display: flex;
    align-items: flex-start;
    gap: 6px;
    padding: 6px 6px;
    border-radius: 6px;
    transition: background 0.12s ease;
  }

  .satis-filtre-popover-item:hover {
    background: #f8f8f8;
  }

  .satis-filtre-popover-item-text {
    flex: 1;
    min-width: 0;
    display: flex;
    flex-direction: column;
    gap: 2px;
  }

  .satis-filtre-popover-kod {
    font-size: 0.8125rem;
    font-weight: 700;
    color: #7367f0;
  }

  .satis-filtre-popover-ad {
    font-size: 0.75rem;
    color: #6e6b7b;
    line-height: 1.35;
    word-break: break-word;
  }

  .satis-filtre-popover-remove {
    flex-shrink: 0;
    border: none;
    background: transparent;
    padding: 4px;
    cursor: pointer;
    border-radius: 6px;
    color: #b9b9c3;
    line-height: 0;
    transition: background 0.12s ease, color 0.12s ease;
  }

  .satis-filtre-popover-remove:hover {
    background: rgba(234, 84, 85, 0.1);
    color: #ea5455;
  }

  .satis-filtre-pop-enter-active,
  .satis-filtre-pop-leave-active {
    transition: opacity 0.15s ease, transform 0.15s ease;
  }

  .satis-filtre-pop-enter,
  .satis-filtre-pop-leave-to {
    opacity: 0;
    transform: translateY(-6px);
  }

  .satis-filtre-date {
    width: 100%;
  }

  .satis-filtre-listele-btn {
    min-height: 34px;
    height: 34px;
    padding-top: 0 !important;
    padding-bottom: 0 !important;
    font-weight: 600;
    font-size: 0.875rem;
    border-radius: 6px;
    display: inline-flex !important;
    align-items: center;
    justify-content: center;
  }

  .satis-filtre-vselect ::v-deep .vs__dropdown-toggle {
    min-height: 34px;
    padding-top: 2px;
    padding-bottom: 2px;
    border-radius: 6px;
    border-color: #d8d6de;
  }

  .satis-filtre-vselect ::v-deep .vs__selected-options {
    min-height: 28px;
  }

  /* Üstte kalan görünmez çizgi — viewport’tan çıkınca FAB gösterilir */
  .satis-raporu-view__fab-sentinel {
    height: 1px;
    width: 100%;
    margin: 0;
    padding: 0;
    overflow: hidden;
    pointer-events: none;
    visibility: hidden;
  }

  &--fab-pad {
    padding-bottom: 5.5rem;
  }

  .satis-raporu-fab-fade-enter-active,
  .satis-raporu-fab-fade-leave-active {
    transition: opacity 0.2s ease, transform 0.2s ease;
  }

  .satis-raporu-fab-fade-enter,
  .satis-raporu-fab-fade-leave-to {
    opacity: 0;
    transform: translateY(10px);
  }

  .satis-raporu-view__listele-fab {
    position: fixed;
    right: 2rem;
    bottom: calc(9rem + env(safe-area-inset-bottom, 0px));
    z-index: 10050;
    pointer-events: none;
  }

  .satis-raporu-view__listele-fab-btn {
    pointer-events: auto;
    min-height: 48px !important;
    height: auto !important;
    padding: 0.65rem 1.35rem !important;
    font-weight: 600;
    font-size: 0.9rem;
    box-shadow: 0 6px 20px rgba(115, 103, 240, 0.42);
    display: inline-flex !important;
    align-items: center;
    justify-content: center;
  }

  .satis-raporu-view__listele-fab-btn:hover {
    box-shadow: 0 8px 24px rgba(115, 103, 240, 0.5);
  }

  @media (max-width: 575px) {
    .satis-raporu-view__listele-fab-label {
      display: none;
    }
    .satis-raporu-view__listele-fab-btn {
      width: 52px;
      height: 52px !important;
      min-width: 52px;
      padding: 0 !important;
      border-radius: 50% !important;
    }
    .satis-raporu-view__listele-fab-btn .feather-icon {
      margin: 0 !important;
    }
  }

  .satis-raporu-ozet-kartlar .satis-raporu-ozet-kart-col {
    min-height: 132px;
  }

  .top-musteri-context-menu {
    min-width: 180px;
    padding: 4px 0;
    background: #fff;
    border: 1px solid #e0e0e6;
    border-radius: 6px;
    box-shadow: 0 4px 16px rgba(0, 0, 0, 0.12);
  }

  .top-musteri-context-menu__item {
    display: block;
    width: 100%;
    padding: 8px 14px;
    border: none;
    background: transparent;
    text-align: left;
    font-size: 13px;
    color: #5e5873;
    cursor: pointer;
  }

  .top-musteri-context-menu__item:hover {
    background: #f8f8f8;
    color: #7367f0;
  }

  .satis-tutar-detay-cari-ad {
    font-size: 1rem;
    font-weight: 600;
    color: #5e5873;
    line-height: 1.35;
    max-width: 100%;
  }

  /* Detay modunda varsayılan başlık gizlenir; Geri + cari kart gövdesinin üstünde */
  .sat-tutar-musteri-card--detay ::v-deep .vx-card__header {
    display: none !important;
  }

  .top-urun-card--detay ::v-deep .vx-card__header {
    display: none !important;
  }

  .aylik-satis-card--detay ::v-deep .vx-card__header {
    display: none !important;
  }

  .sat-tutar-detay-header-actions {
    gap: 6px;
  }

  .sat-tutar-detay-geri-btn {
    flex-shrink: 0;
  }
} /* .satis-raporu-view */
</style>
