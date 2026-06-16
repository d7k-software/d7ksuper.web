<template>
  <div id="sevk-emirleri-page">
    <b-tabs v-model="activeTabIndex">
      <b-tab title="Sipariş Bazlı Sevk Emirleri" active>
        <div class="vx-row mt-3">
          <div class="vx-col w-full">
            <div ref="evrakGridWrapper">
              <DxDataGrid
                :data-source="evrakBazliDataSource"
                :height="evrakGridHeight"
                :word-wrap-enabled="true"
                :show-borders="true"
                :show-row-lines="true"
                :row-alternation-enabled="true"
                :allow-column-reordering="true"
                :allow-column-resizing="true"
                :column-auto-width="true"
                :remote-operations="false"
                column-resizing-mode="widget"
                :column-min-width="50"
                @toolbar-preparing="onEvrakToolbarPreparing"
              >
                <DxPaging :enabled="true" />

                <DxPager
                  :show-page-size-selector="true"
                  :allowed-page-sizes="pageSizes"
                  :show-info="true"
                />

                <DxColumnFixing :enabled="true" />
                <DxColumnChooser :enabled="true" />
                <DxGroupPanel :visible="true" />
                <DxHeaderFilter :visible="true" />
                <DxFilterRow :visible="true" />
                <DxFilterPanel :visible="true" />
                <DxGrouping :auto-expand-all="true" />
                <DxExport :enabled="true" :allow-export-selected-data="true" />

                <DxEditing
                  :allow-updating="true"
                  :allow-adding="false"
                  :allow-deleting="false"
                  mode="cell"
                />

                <DxColumn
                  :width="120"
                  data-field="EVRAKNO"
                  caption="Sipariş No"
                  :allow-editing="false"
                />

                <DxColumn
                  :width="100"
                  data-field="ARTNO"
                  caption="Art No"
                  :allow-editing="false"
                  :visible="false"
                />

                <DxColumn
                  :width="90"
                  data-field="TARIH"
                  caption="Tarih"
                  :allow-editing="false"
                  data-type="date"
                />

                <DxColumn
                  :width="130"
                  data-field="MUSTERIKODU"
                  caption="Müşteri Kodu"
                  :allow-editing="false"
                />

                <DxColumn
                  data-field="MUSTERIKODU_AD"
                  caption="Müşteri Adı"
                  :allow-editing="false"
                />

                <DxColumn
                  data-field="LOKASYON"
                  caption="Lokasyon"
                  :allow-editing="false"
                />

                <DxColumn
                  :width="100"
                  :fixed="true"
                  caption="İşlemler"
                  fixedPosition="right"
                  cellTemplate="evrakIslemTemplate"
                />

                <template #evrakIslemTemplate="{ data }">
                  <div class="row">
                    <div class="vx-col w-full">
                      <vs-button
                        style="
                          margin-left: 15px;
                          padding: 0.15rem 2rem !important;
                          padding-left: 0px !important;
                          background-color: #6c7b8b !important;
                          width: 40px;
                        "
                        @click="detayGetirEvrakBazli(data)"
                      >
                        <vx-tooltip
                          text="Detay"
                          style="text-align: center; margin: auto"
                        >
                          <vs-avatar
                            style="height: 100%"
                            icon-pack="feather"
                            icon="icon-search"
                          />
                        </vx-tooltip>
                      </vs-button>
                    </div>
                  </div>
                </template>
              </DxDataGrid>
            </div>
          </div>
        </div>
      </b-tab>

      <b-tab title="Cari Bazlı Sevk Emirleri">
        <div class="vx-row mt-3">
          <div class="vx-col w-full">
            <div ref="cariGridWrapper">
              <DxDataGrid
                :data-source="cariBazliDataSource"
                :height="cariGridHeight"
                :word-wrap-enabled="true"
                :show-borders="true"
                :show-row-lines="true"
                :row-alternation-enabled="true"
                :allow-column-reordering="true"
                :allow-column-resizing="true"
                :column-auto-width="true"
                :remote-operations="false"
                column-resizing-mode="widget"
                :column-min-width="50"
                @toolbar-preparing="onCariToolbarPreparing"
              >
                <DxPaging :enabled="true" />

                <DxPager
                  :show-page-size-selector="true"
                  :allowed-page-sizes="pageSizes"
                  :show-info="true"
                />

                <DxColumnFixing :enabled="true" />
                <DxColumnChooser :enabled="true" />
                <DxGroupPanel :visible="true" />
                <DxHeaderFilter :visible="true" />
                <DxFilterRow :visible="true" />
                <DxFilterPanel :visible="true" />
                <DxGrouping :auto-expand-all="true" />
                <DxExport :enabled="true" :allow-export-selected-data="true" />

                <DxEditing
                  :allow-updating="true"
                  :allow-adding="false"
                  :allow-deleting="false"
                  mode="cell"
                />

                <DxColumn
                  :width="130"
                  data-field="MUSTERIKODU"
                  caption="Müşteri Kodu"
                  :allow-editing="false"
                />
                <DxColumn
                  data-field="LOKASYON"
                  caption="Lokasyon"
                  :allow-editing="false"
                />
                <DxColumn
                  data-field="MUSTERIKODU_AD"
                  caption="Müşteri Adı"
                  :allow-editing="false"
                />

                <DxColumn
                  :width="100"
                  data-field="EVRAK_SAYISI"
                  caption="Evrak Sayısı"
                  alignment="right"
                  data-type="number"
                  :allow-editing="false"
                />

                <DxColumn
                  :width="100"
                  :fixed="true"
                  caption="İşlemler"
                  fixedPosition="right"
                  cellTemplate="cariIslemTemplate"
                />

                <template #cariIslemTemplate="{ data }">
                  <div class="row">
                    <div class="vx-col w-full">
                      <vs-button
                        style="
                          margin-left: 15px;
                          padding: 0.15rem 2rem !important;
                          padding-left: 0px !important;
                          background-color: #6c7b8b !important;
                          width: 40px;
                        "
                        @click="detayGetirCariBazli(data)"
                      >
                        <vx-tooltip
                          text="Detay"
                          style="text-align: center; margin: auto"
                        >
                          <vs-avatar
                            style="height: 100%"
                            icon-pack="feather"
                            icon="icon-search"
                          />
                        </vx-tooltip>
                      </vs-button>
                    </div>
                  </div>
                </template>
              </DxDataGrid>
            </div>
          </div>
        </div>
      </b-tab>
    </b-tabs>

    <vs-popup
      fullscreen
      class="holamundo sevk-emirleri-detay-popup"
      title="Detay"
      height="auto"
      style="z-index: 9 !important"
      :active.sync="detayPopup"
    >
      <div class="sevk-emirleri-kriter-scope">
        <div class="vx-row mt-2">
          <div class="vx-col w-full">
            <div ref="detayGridWrapper" class="sevk-detay-grid-wrapper">
              <DxDataGrid
                ref="detayGrid"
                :data-source="detaySource"
                :height="detayGridHeight"
                :word-wrap-enabled="true"
                :show-borders="true"
                :show-row-lines="true"
                :row-alternation-enabled="false"
                :allow-column-reordering="true"
                :allow-column-resizing="true"
                :column-auto-width="true"
                :remote-operations="false"
                column-resizing-mode="widget"
                :column-min-width="100"
                @row-updated="sevkEmriOlustur"
                @context-menu-preparing="onContextMenuPreparing"
              >
                <DxPaging :enabled="false" />

                <DxPager
                  :show-page-size-selector="true"
                  :allowed-page-sizes="pageSizes"
                  :show-info="true"
                />

                <DxColumnFixing :enabled="true" />
                <DxColumnChooser :enabled="true" />
                <DxGroupPanel :visible="true" />
                <DxFilterPanel :visible="true" style="z-index: 10 !important" />
                <DxGrouping :auto-expand-all="true" />
                <DxExport :enabled="true" :allow-export-selected-data="true" />

                <DxEditing
                  :allow-updating="true"
                  :allow-adding="false"
                  :allow-deleting="false"
                  mode="cell"
                />

                <DxColumn
                  :width="100"
                  data-field="EVRAKNO"
                  caption="Sipariş No"
                  :allow-editing="false"
                />

                <DxColumn
                  :width="100"
                  data-field="ARTNO"
                  caption="Art No"
                  :allow-editing="false"
                  :visible="false"
                />

                <DxColumn
                  :width="90"
                  data-field="TARIH"
                  caption="Tarih"
                  :allow-editing="false"
                  data-type="date"
                />

                <DxColumn
                  data-field="MUSTERIKODU"
                  caption="Müşteri Kodu"
                  :allow-editing="false"
                  :visible="false"
                />

                <DxColumn
                  data-field="MUSTERIKODU_AD"
                  caption="Müşteri Adı"
                  :allow-editing="false"
                />

                <DxColumn
                  data-field="LOKASYON"
                  caption="Lokasyon"
                  :allow-editing="false"
                />

                <DxColumn
                  data-field="KOD"
                  caption="Stok Kodu"
                  :allow-editing="false"
                />

                <DxColumn
                  :width="250"
                  data-field="AD"
                  caption="Stok Adı"
                  :allow-editing="false"
                />

                <DxColumn
                  :width="100"
                  data-field="SF_MIKTAR"
                  caption="Sipariş Miktarı"
                  cssClass="ColumnsColor"
                  alignment="right"
                  format="#,##0.###"
                  data-type="number"
                  :allow-editing="false"
                />

                <DxColumn
                  :width="100"
                  data-field="SF_NETKAPANANMIK"
                  caption="Sevk Miktarı"
                  cssClass="ColumnsColor"
                  alignment="right"
                  format="#,##0.###"
                  data-type="number"
                  :allow-editing="false"
                />

                <DxColumn
                  :width="100"
                  data-field="BAKIYE_MIKTAR"
                  caption="Sipariş Bakiye Miktar"
                  cssClass="ColumnsColor"
                  alignment="right"
                  format="#,##0.###"
                  data-type="number"
                  :allow-editing="false"
                />

                <DxColumn
                  :width="100"
                  data-field="SF_SEVKEMRIMIK"
                  caption="Sevk Emri Miktarı"
                  alignment="right"
                  format="#,##0.###"
                  data-type="number"
                  :allow-editing="false"
                />

                <DxColumn
                  :width="100"
                  data-field="SEVK_EMRI_BAKIYE_MIKTAR"
                  caption="Sevk Emri Bakiye Miktarı"
                  alignment="right"
                  format="#,##0.###"
                  data-type="number"
                  :allow-editing="false"
                />

                <DxColumn
                  :width="100"
                  data-field="EDIT_SEVK_MIKTAR"
                  caption="Sevk Düzenle"
                  cssClass="ColumnsAutomatic"
                  alignment="right"
                  format="#,##0.###"
                  data-type="number"
                  :allow-editing="true"
                />

                <DxColumn
                  data-field="SF_UNIT"
                  caption="Birim"
                  :allow-editing="false"
                />

                <DxColumn
                  :width="120"
                  data-field="RTESTARIH"
                  caption="Teslim Tarihi"
                  :allow-editing="false"
                  data-type="date"
                />

                <DxColumn
                  :width="120"
                  data-field="STOK_MIKTAR"
                  caption="Stok Miktarı"
                  alignment="right"
                  format="#,##0.###"
                  data-type="number"
                  :allow-editing="false"
                />

                <DxColumn
                  :width="120"
                  data-field="OLUSTURULMUS_SEVKEMRI_MIKTAR"
                  caption="Oluşturulmuş Sevk.Mik"
                  alignment="right"
                  format="#,##0.###"
                  data-type="number"
                  :allow-editing="false"
                />

                <DxColumn
                  data-field="ACIKKAPALI"
                  caption="Açık Kapalı"
                  :allow-editing="false"
                />
              </DxDataGrid>
              <div class="sevk-detay-footer-overlay sevk-emirleri-kriter-scope">
                <div class="sevk-detay-footer-fields">
                  <div
                    class="sevk-detay-footer-field sevk-detay-footer-field--m3"
                  >
                    <div class="kriter-input-wrap kriter-input-wrap--readonly">
                      <vs-input
                        id="inputM3Toplam"
                        class="w-full kriter-input kriter-input--m3"
                        type="text"
                        disabled
                        placeholder="M3 Hesabı"
                        v-model="toplamM3"
                      />
                    </div>
                  </div>
                  <div
                    class="sevk-detay-footer-field sevk-detay-footer-field--aciklama"
                  >
                    <div class="kriter-input-wrap">
                      <vs-input
                        id="inputSevkAciklama"
                        class="w-full kriter-input"
                        placeholder="Açıklama Alanı"
                        v-model="sevkaciklama"
                      />
                      <button
                        v-if="hasTextKriter(sevkaciklama)"
                        type="button"
                        class="kriter-clear-btn"
                        title="Temizle"
                        @click="clearKriter('sevkaciklama')"
                      >
                        ×
                      </button>
                    </div>
                  </div>
                </div>
                <div class="sevk-detay-footer-actions">
                  <vs-button
                    size="small"
                    class="sevk-detay-footer-vsx-btn sevk-detay-footer-vsx-btn--tumune"
                    @click="tumunukaydet()"
                  >
                    TÜMÜNE SEVK EMRİ VER VE KAYDET
                  </vs-button>
                  <vs-button
                    size="small"
                    color="success"
                    class="sevk-detay-footer-vsx-btn"
                    @click="kaydet()"
                  >
                    KAYDET
                  </vs-button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </vs-popup>

    <vs-popup
      class="holamundo"
      title="Uyarı"
      height="auto"
      :active.sync="uyariPopup"
    >
      <div class="text" style="margin: 5% !important">
        <p style="text-align: center !important">
          <b>
            Sipariş Sevk Edilebilir Değil Lütfen Sipariş Sorumlusu ile Görüşün !
          </b>
        </p>

        <p style="text-align: center !important">
          <b>Sipariş Sorumlusu: {{ sevkelemani }}</b>
        </p>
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
  DxTotalItem,
  DxSummary,
} from "devextreme-vue/data-grid";

import moment from "moment";
import notify from "devextreme/ui/notify";
import { BTabs, BTab } from "bootstrap-vue";
import DxButton from "devextreme-vue/button";
import DxCheckBox from "devextreme-vue/check-box";
import { DxItem } from "devextreme-vue/form";
import DataSource from "devextreme/data/data_source";
import ArrayStore from "devextreme/data/array_store";
import DxDateBox from "devextreme-vue/date-box";
import { DxPopup } from "devextreme-vue/popup";
import { DxScrollView } from "devextreme-vue/scroll-view";
import contextMenu from "../ui-elements/MixingMenu";
import {
  setupContentAreaHeight,
  teardownContentAreaHeight,
  updateContentHeight,
  updateBoundaryHeight,
} from "../dinamicviewer/dinamicContentHeight";

export default {
  mixins: [contextMenu],
  components: {
    BTabs,
    BTab,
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
    ArrayStore,
    DataSource,
    DxItem,
    DxButton,
    notify,
    moment,
    DxCheckBox,
    DxScrollView,
    DxDateBox,
    DxSummary,
    DxTotalItem,
  },

  data() {
    return {
      activeTabIndex: 0,
      detayListeTipi: "evrak",

      pageSizes: [50, 100, 200, 500],

      evrakGridHeight: 400,
      cariGridHeight: 400,
      detayGridHeight: 400,

      evrakBazliDataSource: this.createEmptyDataSource(),
      cariBazliDataSource: this.createEmptyDataSource(),
      detaySource: this.createEmptyDataSource(),

      uyariPopup: false,
      detayPopup: false,

      sevkizni: null,
      sevkelemani: "",
      olusturanEmail: "",
      toplamM3: "",
      sevkaciklama: "",
    };
  },

  watch: {
    activeTabIndex() {
      this.updateGridHeights();
    },
    detayPopup(value) {
      if (value) {
        this.$nextTick(() => this.setupDetayGridHeight());
      } else {
        this.teardownDetayGridHeight();
      }
    },
  },

  mounted() {
    setupContentAreaHeight(this, "evrakGridWrapper", "evrakGridHeight", () => {
      this.updateGridHeights();
    });

    try {
      var raw = localStorage.getItem("UserData");
      if (raw) {
        var userData = JSON.parse(raw);
        this.olusturanEmail = userData && userData.email ? userData.email : "";
      }
    } catch (error) {
      this.olusturanEmail = "";
    }
  },

  beforeDestroy() {
    teardownContentAreaHeight(this);
    this.teardownDetayGridHeight();
  },

  methods: {
    updateGridHeights() {
      updateContentHeight(this, "evrakGridWrapper", "evrakGridHeight");
      updateContentHeight(this, "cariGridWrapper", "cariGridHeight");
    },

    hasTextKriter(value) {
      return value != null && String(value).trim() !== "";
    },
    clearKriter(field) {
      if (field === "sevkaciklama") {
        this.sevkaciklama = "";
      }
    },

    setupDetayGridHeight() {
      this.teardownDetayGridHeight();

      const handler = () => {
        this.updateDetayGridHeight();
      };
      this._detayGridHeightHandler = handler;
      window.addEventListener("resize", handler);

      this.$nextTick(() => {
        const wrapperEl = this.$refs.detayGridWrapper;
        if (!wrapperEl) return;

        const popupContent = wrapperEl.closest(".vs-popup--content");
        if (popupContent && typeof ResizeObserver !== "undefined") {
          this._detayPopupObserver = new ResizeObserver(handler);
          this._detayPopupObserver.observe(popupContent);
        }

        handler();
      });
    },

    teardownDetayGridHeight() {
      if (this._detayGridHeightHandler) {
        window.removeEventListener("resize", this._detayGridHeightHandler);
        this._detayGridHeightHandler = null;
      }

      if (this._detayPopupObserver) {
        this._detayPopupObserver.disconnect();
        this._detayPopupObserver = null;
      }
    },

    updateDetayGridHeight() {
      updateBoundaryHeight(
        this,
        "detayGridWrapper",
        "detayGridHeight",
        ".vs-popup--content"
      );
    },

    prepareListeleToolbar(e, onClick) {
      const exportIndex = e.toolbarOptions.items.findIndex(
        (item) => item.name === "exportButton"
      );
      const listeleItem = {
        location: "after",
        widget: "dxButton",
        options: {
          text: "Listele",
          hint: "Listele",
          icon: "bulletlist",
          stylingMode: "contained",
          type: "normal",
          elementAttr: {
            class: "dinamic-table-listele-button",
          },
          onClick,
        },
      };

      if (exportIndex >= 0) {
        e.toolbarOptions.items.splice(exportIndex, 0, listeleItem);
      } else {
        e.toolbarOptions.items.push(listeleItem);
      }
    },

    onEvrakToolbarPreparing(e) {
      this.prepareListeleToolbar(e, () => this.listeleEvrakBazli());
    },

    onCariToolbarPreparing(e) {
      this.prepareListeleToolbar(e, () => this.listeleCariBazli());
    },

    getHttpErrorMessage(error) {
      if (!error || !error.response) {
        return error && error.message
          ? error.message
          : "Beklenmeyen bir hata oluştu.";
      }

      var data = error.response.data;

      if (typeof data === "string") {
        return data;
      }

      if (data && data.Message) {
        return data.Message;
      }

      if (data && data.message) {
        return data.message;
      }

      return "İşlem sırasında hata oluştu.";
    },

    canOpenSevkDetay(satir, listeTipi) {
      if (listeTipi == "cari") {
        return true;
      }

      return satir.STATUS == 4;
    },

    async loadRowsIntoDataSource(dataSource, satirlar, beforeInsert) {
      var store = dataSource.store();

      for (var i = 0; i < satirlar.length; i++) {
        var satir = satirlar[i];

        if (beforeInsert) {
          beforeInsert(satir);
        }

        await store.insert(satir);
      }

      await dataSource.reload();
    },

    createEmptyDataSource() {
      return new DataSource({
        store: new ArrayStore({
          data: [],
          key: "ID",
        }),
      });
    },

    getSatirEvraklari(satir) {
      var evrakText = "";

      if (satir && satir.EVRAKLAR) {
        evrakText = satir.EVRAKLAR;
      } else if (satir && satir.EVRAKNO) {
        evrakText = satir.EVRAKNO;
      }

      return evrakText
        .toString()
        .split(",")
        .map((x) => x.trim())
        .filter((x) => x != "");
    },

    getCariBazliEvrakParam(satir) {
      return this.getSatirEvraklari(satir).join(",");
    },

    async listeleEvrakBazli() {
      this.evrakBazliDataSource = this.createEmptyDataSource();

      this.$vs.loading();

      this.kriterler1 = {
        metin1: "A",
        queryKey: "SevkEmriSiparisEvrakListele",
      };

      try {
        var response = await this.$http.post(
          "v1/Dynamic/GetQueryReplaceData",
          this.kriterler1
        );

        if (response.status == 200) {
          var evrakSatirlar = JSON.parse(response.data.data.dataJson);

          await this.loadRowsIntoDataSource(
            this.evrakBazliDataSource,
            evrakSatirlar,
            function (or) {
              or.__LISTE_TIPI = "evrak";
            }
          );
        }
      } catch (error) {
        this.$vs.notify({
          title: "Hata",
          text: this.getHttpErrorMessage(error),
          color: "red",
          position: "top-center",
        });
      } finally {
        this.$vs.loading.close();
        this.updateGridHeights();
      }
    },

    async listeleCariBazli() {
      this.cariBazliDataSource = this.createEmptyDataSource();

      this.$vs.loading();

      this.kriterler1 = {
        metin1: "A",
        queryKey: "CariBazliSevkEmriSiparisEvrakListele",
      };

      try {
        var cariResponse = await this.$http.post(
          "v1/Dynamic/GetQueryReplaceData",
          this.kriterler1
        );

        if (cariResponse.status == 200) {
          var cariSatirlar = JSON.parse(cariResponse.data.data.dataJson);
          var self = this;

          await this.loadRowsIntoDataSource(
            this.cariBazliDataSource,
            cariSatirlar,
            function (or) {
              or.__LISTE_TIPI = "cari";

              if (!or.EVRAKLAR && or.EVRAKNO) {
                or.EVRAKLAR = or.EVRAKNO;
              }

              if (!or.EVRAK_SAYISI) {
                or.EVRAK_SAYISI = self.getSatirEvraklari(or).length;
              }
            }
          );
        }
      } catch (error) {
        this.$vs.notify({
          title: "Hata",
          text: this.getHttpErrorMessage(error),
          color: "red",
          position: "top-center",
        });
      } finally {
        this.$vs.loading.close();
        this.updateGridHeights();
      }
    },

    async detayGetirEvrakBazli(data) {
      await this.detayGetir(data.data, "evrak", {
        metin1: data.data.EVRAKNO,
        queryKey: "SevkEmriSiparisDetayListele",
      });
    },

    async detayGetirCariBazli(data) {
      await this.detayGetir(data.data, "cari", {
        metin1: this.getCariBazliEvrakParam(data.data),
        queryKey: "CariBazliSevkEmriSiparisDetayListele",
      });
    },

    async detayGetir(satir, listeTipi, kriterler) {
      this.detayListeTipi = listeTipi;
      this.toplamM3 = "";
      this.sevkaciklama = "";
      this.sevkizni = satir.STATUS;
      this.sevkelemani = satir.SATISELEMANI_ADI || "";

      if (!this.canOpenSevkDetay(satir, listeTipi)) {
        this.uyariPopup = true;
        return;
      }

      this.$vs.loading();
      this.detaySource = this.createEmptyDataSource();

      try {
        var response = await this.$http.post(
          "v1/Dynamic/GetQueryReplaceData",
          kriterler
        );

        if (response.status == 200) {
          this.$vs.notify({
            title: "Başarılı",
            text: "İşlem Başarılı.",
            color: "success",
            position: "top-center",
          });

          var detaySatirlar = JSON.parse(response.data.data.dataJson);

          await this.loadRowsIntoDataSource(
            this.detaySource,
            detaySatirlar,
            function (or) {
              if (or.SIPARIS_STOK_MIKTAR == null) {
                or.SIPARIS_STOK_MIKTAR = or.STOK_MIKTAR || 0;
              }
            }
          );

          this.detayPopup = true;
          this.$nextTick(() => {
            this.updateDetayGridHeight();
          });
        }
      } catch (error) {
        this.$vs.notify({
          title: "Hata",
          text: this.getHttpErrorMessage(error),
          color: "red",
          position: "top-center",
        });
      } finally {
        this.$vs.loading.close();
      }
    },

    resetEditSevkMiktar(artNo) {
      this.detaySource.store()._array.forEach((a) => {
        if (a.ARTNO == artNo) {
          a.EDIT_SEVK_MIKTAR = 0;
        }
      });
    },

    async sevkEmriOlustur(e) {
      var satir = e.data;
      var hasError = false;

      if (satir.EDIT_SEVK_MIKTAR < 0) {
        this.$vs.notify({
          title: "Hata",
          text: "Bakiye Miktarı 0 dan Küçük Olamaz",
          color: "danger",
          position: "top-center",
        });
        hasError = true;
      }

      if (satir.EDIT_SEVK_MIKTAR > satir.BAKIYE_MIKTAR) {
        this.$vs.notify({
          title: "Hata",
          text: "Sevk Emri, Sipariş Miktarından Büyük Olamaz",
          color: "danger",
          position: "top-center",
        });
        hasError = true;
      }

      if (satir.EDIT_SEVK_MIKTAR > satir.SEVK_EMRI_BAKIYE_MIKTAR) {
        this.$vs.notify({
          title: "Hata",
          text: "Sevk Emri, Sipariş Miktarından Büyük Olamaz",
          color: "danger",
          position: "top-center",
        });
        hasError = true;
      }

      if (hasError) {
        this.resetEditSevkMiktar(satir.ARTNO);
        await this.detaySource.reload();
        return;
      }

      this.m3Hesapla();

      if (satir.EDIT_SEVK_MIKTAR == 0) {
        satir.EDIT_SEVK_MIKTAR = 0;
      }
    },

    async m3Hesapla() {
      var toplam = 0;
      var satirlar = this.detaySource.store()._array;

      for (var i = 0; i < satirlar.length; i++) {
        var edit_sevk_miktar = Number(satirlar[i]["EDIT_SEVK_MIKTAR"] || 0);
        var m3_degeri = Number(satirlar[i]["M3"] || 0);

        toplam += edit_sevk_miktar * m3_degeri;
      }

      this.toplamM3 = toplam > 0 ? toplam.toFixed(3) : "";
    },

    async postSevkEmriSiparisGir(syc, artNo, miktar, createDate) {
      var response = await this.$http.post("v1/Dynamic/GetAllWithParams", {
        queryKey: "SevkEmriSiparisGir",
        args: [
          {
            key: "@SAYAC",
            value: syc.toString(),
          },
          {
            key: "@ARTNO",
            value: artNo.toString(),
          },
          {
            key: "@MIKTAR",
            value: miktar.toString(),
          },
          {
            key: "@CREATEDTARIH",
            value: createDate,
          },
          {
            key: "@OLUSTURAN",
            value: this.olusturanEmail,
          },
        ],
      });

      if (response.status != 200) {
        throw new Error("Sevk emri kaydı başarısız.");
      }

      return response;
    },

    async tumunukaydet() {
      this.$vs.dialog({
        type: "confirm",
        color: "success",
        title: `Sevk Emri`,
        text: "Tümüne sevk emri vermek istediğinizden eminmisiniz ?",
        acceptText: "Evet",
        cancelText: "Vazgeç",
        accept: async () => {
          var satirlar = this.detaySource.store()._array;
          var createDate = moment(new Date()).format("DD/MM/YYYY - HH:mm");
          var kayitlar = [];

          for (var i = 0; i < satirlar.length; i++) {
            var satir = satirlar[i];

            if (satir.BAKIYE_MIKTAR == 0 || satir.BAKIYE_MIKTAR < 0) {
              this.$vs.notify({
                title: "Hata",
                text: "Bakiye Miktarı 0 dan küçük olamaz.",
                color: "danger",
                position: "top-center",
              });
              return;
            }

            if (satir.SF_SEVKEMRIMIK >= satir.BAKIYE_MIKTAR) {
              this.$vs.notify({
                title: "Hata",
                text: "Sevk Emri, Sipariş Miktarından Büyük Olamaz",
                color: "danger",
                position: "top-center",
              });
              return;
            }

            var KalanMik = satir.BAKIYE_MIKTAR - satir.SF_SEVKEMRIMIK;

            satir.SF_SEVKEMRIMIK =
              Number(satir.SF_SEVKEMRIMIK) + Number(KalanMik);

            satir.SEVK_EMRI_BAKIYE_MIKTAR =
              Number(satir.SEVK_EMRI_BAKIYE_MIKTAR) - Number(KalanMik);

            kayitlar.push({
              satir: satir,
              miktar: KalanMik,
            });
          }

          var syc;

          try {
            syc = "SE" + (await this.sayac());
          } catch (error) {
            return;
          }

          this.$vs.loading();

          try {
            await Promise.all(
              kayitlar.map((k) =>
                this.postSevkEmriSiparisGir(
                  syc,
                  k.satir.ARTNO,
                  k.miktar,
                  createDate
                )
              )
            );

            await this.aciklamaEkle(syc);
            await this.detaySource.reload();
            this.detayPopup = false;

            this.$vs.notify({
              title: "Başarılı",
              text: "İşlem Başarılı.",
              color: "success",
              position: "top-center",
            });
          } catch (error) {
            this.$vs.notify({
              title: "Hata",
              text: this.getHttpErrorMessage(error),
              color: "danger",
              position: "top-center",
            });
          } finally {
            this.$vs.loading.close();
          }
        },
      });
    },

    async kaydet() {
      this.$vs.dialog({
        type: "confirm",
        color: "success",
        title: `Sevk Emri`,
        text: "Seçili satırlara sevk emri vermek istediğinizden eminmisiniz ?",
        acceptText: "Evet",
        cancelText: "Vazgeç",
        accept: async () => {
          var kaydedilecekSatirlar = this.detaySource
            .store()
            ._array.filter((x) => x.EDIT_SEVK_MIKTAR > 0);

          if (kaydedilecekSatirlar.length == 0) {
            this.$vs.notify({
              title: "Hata",
              text: "Sevk Emri verilecek satır bulunamadı..!",
              color: "danger",
              position: "top-center",
            });
            return;
          }

          var syc;

          try {
            syc = "SE" + (await this.sayac());
          } catch (error) {
            return;
          }

          var createDate = moment(new Date()).format("DD/MM/YYYY - HH:mm");

          this.$vs.loading();

          try {
            await Promise.all(
              kaydedilecekSatirlar.map((x) =>
                this.postSevkEmriSiparisGir(
                  syc,
                  x.ARTNO,
                  x.EDIT_SEVK_MIKTAR,
                  createDate
                )
              )
            );

            kaydedilecekSatirlar.forEach((x) => {
              x.SF_SEVKEMRIMIK = x.SF_SEVKEMRIMIK + x.EDIT_SEVK_MIKTAR;
              x.SEVK_EMRI_BAKIYE_MIKTAR =
                x.SEVK_EMRI_BAKIYE_MIKTAR - x.EDIT_SEVK_MIKTAR;
              x.EDIT_SEVK_MIKTAR = 0;
            });

            await this.aciklamaEkle(syc);
            await this.detaySource.reload();
            this.detayPopup = false;

            this.$vs.notify({
              title: "Başarılı",
              text: "İşlem Başarılı.",
              color: "success",
              position: "top-center",
            });
          } catch (error) {
            this.$vs.notify({
              title: "Hata",
              text: this.getHttpErrorMessage(error),
              color: "danger",
              position: "top-center",
            });
          } finally {
            this.$vs.loading.close();
          }
        },
      });
    },

    async aciklamaEkle(syc) {
      try {
        var response = await this.$http.post("v1/Dynamic/GetAllWithParams", {
          queryKey: "SevkEmriSiparisAciklamaGir",
          args: [
            {
              key: "@SAYAC",
              value: syc.toString(),
            },
            {
              key: "@ACIKLAMA",
              value: this.sevkaciklama,
            },
          ],
        });

        if (response.status == 200) {
          this.sevkaciklama = "";
        }
      } catch (error) {
        this.$vs.notify({
          title: "Hata",
          text: this.getHttpErrorMessage(error),
          color: "danger",
          position: "top-center",
        });
        throw error;
      }
    },

    async sayac() {
      try {
        var response = await this.$http.get(
          "Sayac/Generate?count=1&name=SEVKSAYAC"
        );

        return response.data[0];
      } catch (error) {
        this.$vs.notify({
          title: "Hata",
          text: this.getHttpErrorMessage(error),
          color: "danger",
          position: "top-center",
        });
        throw error;
      }
    },
  },
};
</script>

<style type="text/css">
.ColumnsAutomatic {
  background-color: #b9ceff;
}

.ColumnsColor {
  background-color: #f8f8ff;
}

#sevk-emirleri-page,
.sevk-emirleri-detay-popup,
.sevk-emirleri-kriter-scope {
  --kriter-field-height: 36px;
}

#sevk-emirleri-page .kriter-label,
.sevk-emirleri-detay-popup .kriter-label,
.sevk-emirleri-kriter-scope .kriter-label {
  display: block;
  margin: 0 0 2px 0;
  padding: 0;
  line-height: 1.2;
  font-size: 0.85rem;
}

.kriter-input-wrap {
  position: relative;
}

#sevk-emirleri-page .kriter-input-wrap .vs-con-input,
#sevk-emirleri-page .kriter-input-wrap .vs-con-input-label,
.sevk-emirleri-detay-popup .kriter-input-wrap .vs-con-input,
.sevk-emirleri-detay-popup .kriter-input-wrap .vs-con-input-label,
.sevk-emirleri-kriter-scope .kriter-input-wrap .vs-con-input,
.sevk-emirleri-kriter-scope .kriter-input-wrap .vs-con-input-label {
  width: 100%;
  margin-bottom: 0 !important;
}

#sevk-emirleri-page .kriter-input-wrap .kriter-input .vs-input--input,
#sevk-emirleri-page .vs-con-input.kriter-input .vs-input--input,
#sevk-emirleri-page .kriter-input .vs-input--input,
.sevk-emirleri-detay-popup .kriter-input-wrap .kriter-input .vs-input--input,
.sevk-emirleri-detay-popup .vs-con-input.kriter-input .vs-input--input,
.sevk-emirleri-detay-popup .kriter-input .vs-input--input,
.sevk-emirleri-kriter-scope .kriter-input-wrap .kriter-input .vs-input--input,
.sevk-emirleri-kriter-scope .vs-con-input.kriter-input .vs-input--input,
.sevk-emirleri-kriter-scope .kriter-input .vs-input--input {
  height: var(--kriter-field-height) !important;
  min-height: var(--kriter-field-height) !important;
  padding-top: 0 !important;
  padding-bottom: 0 !important;
  padding-left: 9px !important;
  line-height: var(--kriter-field-height) !important;
  font-size: 14px !important;
  border-radius: 4px;
  box-sizing: border-box;
}

#sevk-emirleri-page .kriter-input-wrap .kriter-input .vs-input--input,
.sevk-emirleri-detay-popup .kriter-input-wrap .kriter-input .vs-input--input,
.sevk-emirleri-kriter-scope .kriter-input-wrap .kriter-input .vs-input--input {
  padding-right: 28px !important;
}

#sevk-emirleri-page .kriter-input-wrap--readonly .kriter-input .vs-input--input,
#sevk-emirleri-page
  .kriter-input-wrap--readonly
  .vs-con-input.kriter-input
  .vs-input--input,
.sevk-emirleri-detay-popup
  .kriter-input-wrap--readonly
  .kriter-input
  .vs-input--input,
.sevk-emirleri-detay-popup
  .kriter-input-wrap--readonly
  .vs-con-input.kriter-input
  .vs-input--input,
.sevk-emirleri-kriter-scope
  .kriter-input-wrap--readonly
  .kriter-input
  .vs-input--input,
.sevk-emirleri-kriter-scope
  .kriter-input-wrap--readonly
  .vs-con-input.kriter-input
  .vs-input--input {
  padding-right: 9px !important;
}

#sevk-emirleri-page .kriter-input--m3 .vs-input--input,
.sevk-emirleri-detay-popup .kriter-input--m3 .vs-input--input,
.sevk-emirleri-detay-popup #inputM3Toplam .vs-input--input,
.sevk-emirleri-kriter-scope .kriter-input--m3 .vs-input--input,
.sevk-emirleri-kriter-scope #inputM3Toplam .vs-input--input {
  color: red !important;
  border-color: red !important;
}

.kriter-input-wrap .kriter-clear-btn {
  position: absolute;
  right: 8px;
  top: 50%;
  transform: translateY(-50%);
  border: none;
  background: transparent;
  color: #b0b0b0;
  font-size: 18px;
  line-height: 1;
  padding: 0 4px;
  cursor: pointer;
  z-index: 2;
}

.kriter-input-wrap .kriter-clear-btn:hover {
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
.dinamic-table-listele-button.dx-button-mode-contained.dx-state-hover {
  background-color: rgba(var(--vs-primary), 0.85) !important;
  border-color: rgba(var(--vs-primary), 0.85) !important;
}

.sevk-detay-grid-wrapper {
  position: relative;
}

.sevk-detay-grid-wrapper .dx-datagrid-filter-panel {
  min-height: 40px !important;
  box-sizing: border-box;
}

.sevk-detay-footer-overlay {
  position: absolute;
  left: 168px;
  right: 8px;
  bottom: 0;
  z-index: 15;
  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: 12px;
  height: 40px;
  min-height: 40px;
  max-height: 40px;
  padding: 0;
  overflow: hidden;
  box-sizing: border-box;
  pointer-events: none;
}

.sevk-detay-footer-overlay > * {
  pointer-events: auto;
}

.sevk-detay-footer-fields {
  display: flex;
  align-items: center;
  gap: 12px;
  height: 36px;
  flex-shrink: 0;
}

.sevk-detay-footer-field {
  display: flex;
  align-items: center;
  height: 36px;
}

.sevk-detay-footer-field .kriter-input-wrap {
  height: 36px;
  width: 100%;
}

.sevk-detay-footer-field .kriter-input-wrap .vs-con-input,
.sevk-detay-footer-field .kriter-input-wrap .vs-con-input-label {
  height: 36px !important;
  min-height: 36px !important;
  max-height: 36px !important;
  margin: 0 !important;
  padding: 0 !important;
}

.sevk-detay-footer-field--m3 {
  width: 110px;
  flex-shrink: 0;
}

.sevk-detay-footer-field--aciklama {
  width: min(360px, 32vw);
  min-width: 200px;
  flex-shrink: 0;
}

.sevk-detay-footer-actions {
  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: 8px;
  flex-shrink: 0;
  height: 36px;
}

.sevk-detay-footer-actions .sevk-detay-footer-vsx-btn {
  height: 36px !important;
  min-height: 36px !important;
  max-height: 36px !important;
  padding: 0 12px !important;
  margin: 0 !important;
  white-space: nowrap;
}

.sevk-detay-footer-actions .sevk-detay-footer-vsx-btn .vs-button--text {
  font-size: 11px !important;
  line-height: 1 !important;
  padding: 0 !important;
}

.sevk-detay-footer-vsx-btn--tumune {
  background-color: rgba(var(--vs-primary), 1) !important;
  color: #fff !important;
}

.sevk-detay-footer-vsx-btn--tumune:hover {
  background-color: rgba(var(--vs-primary), 0.85) !important;
}
</style>
