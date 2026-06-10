<template>
  <div>
    <b-tabs v-model="activeTabIndex">
      <b-tab title="Sipariş Bazlı Sevk Emirleri" active>
        <div class="vx-row mt-3">
          <div class="vx-col w-full lg:w-11/12" style="float: right"></div>

          <div class="vx-col w-full lg:w-1/12 mt-5">
            <vs-button class="w-full" @click="listeleEvrakBazli()"
              >LİSTELE</vs-button
            >
          </div>
        </div>

        <div class="vx-row mt-5">
          <div class="vx-col w-full">
            <DxDataGrid
              :data-source="evrakBazliDataSource"
              height="65vh"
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
      </b-tab>

      <b-tab title="Cari Bazlı Sevk Emirleri">
        <div class="vx-row mt-3">
          <div class="vx-col w-full lg:w-11/12" style="float: right"></div>

          <div class="vx-col w-full lg:w-1/12 mt-5">
            <vs-button class="w-full" @click="listeleCariBazli()"
              >LİSTELE</vs-button
            >
          </div>
        </div>

        <div class="vx-row w-full" style="margin-top: 10px">
          <div class="vx-col w-full">
            <DxDataGrid
              :data-source="cariBazliDataSource"
              height="65vh"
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
      </b-tab>
    </b-tabs>

    <vs-popup
      fullscreen
      class="holamundo"
      title="Detay"
      height="auto"
      style="z-index: 9 !important"
      :active.sync="detayPopup"
    >
      <div class="vx-row" style="margin: 1% !important">
        <div class="vx-col w-full lg:w-1/12" style="float: right">
          <label>M3 Hesabı</label>
          <vs-input
            id="inputM3Toplam"
            class="w-full"
            size="big"
            type="number"
            disabled
            v-model="toplamM3"
          />
        </div>

        <div class="vx-col w-full lg:w-10/12" style="float: right">
          <label>Açıklama Alanı</label>
          <vs-input
            id="inputSevkAciklama"
            class="w-full"
            size="big"
            v-model="sevkaciklama"
          />
        </div>

        <div class="vx-col w-full lg:w-1/12 mt-2" style="float: right">
          <vs-button class="w-full mt-5" @click="kaydet()">KAYDET</vs-button>
        </div>
      </div>

      <div class="vx-row mt-2">
        <div class="vx-col w-full">
          <DxDataGrid
            :data-source="detaySource"
            height="65vh"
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
        </div>
      </div>

      <div class="vx-row" style="margin: 1% !important">
        <div class="vx-col w-full lg:w-9/12" style="float: right"></div>

        <div class="vx-col w-full lg:w-3/12" style="float: right">
          <vs-button class="w-full" @click="tumunukaydet()">
            TÜMÜNE SEVK EMRİ VER VE KAYDET
          </vs-button>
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

      evrakBazliDataSource: this.createEmptyDataSource(),
      cariBazliDataSource: this.createEmptyDataSource(),
      detaySource: this.createEmptyDataSource(),

      uyariPopup: false,
      detayPopup: false,

      sevkizni: null,
      sevkelemani: "",
      olusturanEmail: "",
      toplamM3: 0,
      sevkaciklama: "",
    };
  },

  mounted() {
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

  methods: {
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
      this.toplamM3 = 0;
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

      this.toplamM3 = toplam.toFixed(3);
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

            if (satir.SF_SEVKEMRIMIK == satir.BAKIYE_MIKTAR) {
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

#inputM3Toplam {
  color: red;
  border-color: red;
}
</style>
