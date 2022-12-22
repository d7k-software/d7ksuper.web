<template>
  <div class="hello">
    <div class="vx-row w-full">
      <div class="vx-col w-full lg:w-11/12" style="float: right"></div>
      <div class="vx-col w-full lg:w-1/12" style="float: right">
        <vs-button class="w-full" @click="listele()">LİSTELE</vs-button>
      </div>
    </div>
    <div class="vx-row w-full" style="margin-top: 10px">
      <div class="vx-col w-full">
        <DxDataGrid
          :data-source="dataSource"
          height="650px"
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
          @row-updated="sevkEmriOlustur"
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
            :group-index="0"
            group-cell-template="groupCellTemplate"
          />

          <template #groupCellTemplate="{ data }">
            <div class="vx-row">
              <div class="vx-col">Sipariş No: {{ data.value }}</div>
              <div class="vx-col">
                <vs-button
                  color="success"
                  icon="icon-print"
                  icon-pack="feather"
                  class="w-full"
                  style="float: right !important; padding: 5px"
                  @click="
                    () => {
                      seciliPopup = true;
                      selectedRow = data.data.items;
                    }
                  "
                >
                  Siparişin tamamına sevk emri oluştur
                </vs-button>
              </div>
            </div>
          </template>
          <DxColumn
            :width="100"
            data-field="ARTNO"
            caption="Art No"
            :allow-editing="false"
            :visible="false"
          >
          </DxColumn>
          <DxColumn
            :width="90"
            data-field="TARIH"
            caption="Tarih"
            :allow-editing="false"
            data-type="date"
          >
          </DxColumn>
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
          <DxColumn data-field="AD" caption="Stok Adı" :allow-editing="false" />
          <DxColumn
            :width="90"
            data-field="SF_MIKTAR"
            caption="Sipariş Miktarı"
            alignment="right"
            format="#,##0.###"
            dataType="number"
            :allow-editing="false"
          >
          </DxColumn>
          <DxColumn data-field="SF_UNIT" caption="Birim" :allow-editing="false">
          </DxColumn>
          <DxColumn
            :width="90"
            data-field="SF_NETKAPANANMIK"
            caption="Sevk Miktarı"
            alignment="right"
            format="#,##0.###"
            dataType="number"
            :allow-editing="false"
          >
          </DxColumn>
          <DxColumn
            :width="90"
            data-field="SF_SEVKEMRIMIK"
            caption="Sevk Emri Miktarı"
            alignment="right"
            format="#,##0.###"
            dataType="number"
            :allow-editing="false"
          >
          </DxColumn>
          <DxColumn
            :width="120"
            data-field="BAKIYE_MIKTAR"
            caption="Bakiye Miktar"
            alignment="right"
            format="#,##0.###"
            dataType="number"
            :allow-editing="false"
          >
          </DxColumn>
          <DxColumn
            :width="170"
            data-field="SEVK_EMRI_BAKIYE_MIKTAR"
            caption="Sevk Emri Bakiye Miktarı"
            alignment="right"
            format="#,##0.###"
            dataType="number"
            :allow-editing="false"
          >
          </DxColumn>
          <DxColumn
            :width="170"
            data-field="EDIT_SEVK_MIKTAR"
            caption="Sevk Düzenle"
            alignment="right"
            format="#,##0.###"
            dataType="number"
            :allow-editing="true"
          >
          </DxColumn>
          <DxColumn
            :width="120"
            data-field="RTESTARIH"
            caption="Termin Tarihi"
            :allow-editing="false"
            data-type="date"
          >
          </DxColumn>
          <DxColumn
            :width="120"
            data-field="STOK_MIKTAR"
            caption="Stok Miktarı"
            alignment="right"
            format="#,##0.###"
            dataType="number"
            :allow-editing="false"
          >
          </DxColumn>
          <DxColumn
            data-field="ACIKKAPALI"
            caption="Açık Kapalı"
            :allow-editing="false"
          >
          </DxColumn>
        </DxDataGrid>
      </div>
    </div>
    <vs-popup
      class="holamundo"
      title="Uyarı"
      height="auto"
      :active.sync="seciliPopup"
      ><div class="text" style="margin: 5% !important">
        <p style="text-align: center !important">
          <b> Siparişin Tüm Bakiyesini Göndermek İstediğinize Eminmisiniz ?</b>
        </p>
      </div>

      <div class="vx-row" style="margin: 5% !important">
        <div class="vx-col sm:w-1/2 w-full">
          <vs-button
            color="success"
            type="border"
            class="w-full"
            @click="tumunuGonder()"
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
import DatePicker from "vue2-datepicker";
import DxDateBox from "devextreme-vue/date-box";
import { DxPopup } from "devextreme-vue/popup";
import { DxScrollView } from "devextreme-vue/scroll-view";
import * as lang from "vuejs-datepicker/src/locale";

export default {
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
    DatePicker,
  },
  data() {
    return {
      filterBuilderPopupPosition: {
        of: window,
        at: "top",
        my: "top",
        offset: { y: 10 },
      },
      pageSizes: [50, 100, 200, 500],
      dataSource: new DataSource({
        store: new ArrayStore({
          data: null,
          key: "ID",
        }),
      }),
      selectedRow: [],
      seciliPopup: false,
      url: "",
      now: null,
      kriterDateFormat: { year: "4-digit", month: "narrow", day: "2-digit" },
      columns: null,
      selected: "",
      taskEndPopup: false,
      selectedEndTask: [],
      openPopup: false,
      isShowType: false,
      isNavOpen: false,
      newsData: [],
      details: [],
      wasSidebarOpen: null,
      musteriadi: "",
      stokadi: "",
      tarih1: null,
      tarih2: null,
      acikkapali2: "A",
      popupActivo: false,
      popupAdd: false,
      languages: lang,
    };
  },

  mounted() {},

  methods: {
    closePopup() {
      this.seciliPopup = false;
    },
    async tumunuGonder() {
      this.selectedRow.forEach((s) => {
        if (s.BAKIYE_MIKTAR == 0 || s.BAKIYE_MIKTAR < 0) {
          this.$vs.loading.close();
          this.seciliPopup = false;
          this.$vs.notify({
            title: "Hata",
            text: "Bakiye Miktarı 0 dan küçük olamaz.",
            color: "danger",
            position: "top-center",
          });
          this.$vs.loading.close();
          return;
        }
        if (s.SF_SEVKEMRIMIK == s.BAKIYE_MIKTAR) {
          this.$vs.loading.close();
          this.seciliPopup = false;
          this.$vs.notify({
            title: "Hata",
            text: "Sevk Emri, Sipariş Miktarından Büyük Olamaz",
            color: "danger",
            position: "top-center",
          });
          this.$vs.loading.close();
          return;
        }
        var KalanMik = s.BAKIYE_MIKTAR - s.SF_SEVKEMRIMIK;

        var request = {
          queryKey: "SevkEmriSiparisGir",
          args: [
            {
              key: "@ARTNO",
              value: s.ARTNO.toString(),
            },
            {
              key: "@MIKTAR",
              value: KalanMik.toString(),
            },
          ],
        };

        this.$http
          .post("v1/Dynamic/GetAllWithParams", request)
          .then((response) => {
            this.$vs.loading.close();
            this.seciliPopup = false;
            if (response.status == 200) {
              this.dataSource.store()._array.forEach((a) => {
                if (a.ARTNO == s.ARTNO) {
                  a.SF_SEVKEMRIMIK = a.SF_SEVKEMRIMIK + KalanMik;
                  a.SEVK_EMRI_BAKIYE_MIKTAR =
                    a.SEVK_EMRI_BAKIYE_MIKTAR - KalanMik;
                }
              });
              this.$vs.notify({
                title: "Başarılı",
                text: "İşlem Başarılı.",
                color: "success",
                position: "top-center",
              });
            }
          })
          .catch((error) => {
            this.$vs.notify({
              title: "Hata",
              text: error.response.data,
              color: "danger",
              position: "top-center",
            });
            this.$vs.loading.close();
            this.seciliPopup = false;
          });
      });
      this.seciliPopup = false;
    },
    async sevkEmriOlustur(e) {
      var satir = e.data;
      if (satir.EDIT_SEVK_MIKTAR < 0) {
        this.$vs.notify({
          title: "Hata",
          text: "Bakiye Miktarı 0 dan Küçük Olamaz",
          color: "danger",
          position: "top-center",
        });
        this.dataSource.store()._array.forEach((a) => {
          if (a.ARTNO == satir.ARTNO) {
            a.EDIT_SEVK_MIKTAR = 0;
          }
        });
      }
      if (satir.EDIT_SEVK_MIKTAR > satir.BAKIYE_MIKTAR) {
        this.$vs.notify({
          title: "Hata",
          text: "Sevk Emri, Sipariş Miktarından Büyük Olamaz",
          color: "danger",
          position: "top-center",
        });
        this.dataSource.store()._array.forEach((a) => {
          if (a.ARTNO == satir.ARTNO) {
            a.EDIT_SEVK_MIKTAR = 0;
          }
        });
      }
      if (satir.SF_SEVKEMRIMIK + satir.EDIT_SEVK_MIKTAR > satir.BAKIYE_MIKTAR) {
        this.$vs.notify({
          title: "Hata",
          text: "Sevk Emri, Sipariş Miktarından Büyük Olamaz",
          color: "danger",
          position: "top-center",
        });
        this.dataSource.store()._array.forEach((a) => {
          if (a.ARTNO == satir.ARTNO) {
            a.EDIT_SEVK_MIKTAR = 0;
          }
        });
      }
      if (satir.EDIT_SEVK_MIKTAR == 0) {
        satir.EDIT_SEVK_MIKTAR = 0;
        return;
      }
      this.$vs.loading();
      var request = {
        queryKey: "SevkEmriSiparisGir",
        args: [
          {
            key: "@ARTNO",
            value: satir.ARTNO.toString(),
          },
          {
            key: "@MIKTAR",
            value: satir.EDIT_SEVK_MIKTAR.toString(),
          },
        ],
      };

      this.$http
        .post("v1/Dynamic/GetAllWithParams", request)
        .then((response) => {
          this.$vs.loading.close();

          if (response.status == 200) {
            this.dataSource.store()._array.forEach((a) => {
              if (a.ARTNO == satir.ARTNO) {
                a.SF_SEVKEMRIMIK = a.SF_SEVKEMRIMIK + satir.EDIT_SEVK_MIKTAR;
                a.SEVK_EMRI_BAKIYE_MIKTAR =
                  a.SEVK_EMRI_BAKIYE_MIKTAR - satir.EDIT_SEVK_MIKTAR;
                a.EDIT_SEVK_MIKTAR = 0;
              }
            });
          }
        })
        .catch((error) => {
          this.$vs.notify({
            title: "Hata",
            text: error.response.data,
            color: "danger",
            position: "top-center",
          });
          this.$vs.loading.close();
        });
    },

    async listele() {
      this.dataSource = new DataSource({
        store: new ArrayStore({
          data: null,
          key: "ID",
        }),
      });

      var orgu = "1 = 1 ";
      if (this.musteriadi != "") {
        orgu = orgu + " and CARI00.AD like '%" + this.musteriadi.trim() + "%' ";
      }
      if (this.tarih1 != "" && this.tarih1 != null) {
        orgu = orgu + " and TARIH >= '" + dateConvert(this.tarih1) + "' ";
      }
      if (this.tarih2 != "" && this.tarih2 != null) {
        orgu = orgu + " and TARIH <= '" + dateConvert(this.tarih2) + "' ";
      }
      if (this.stokadi != "") {
        orgu = orgu + " and STOK00.AD like '%" + this.stokadi.trim() + "%' ";
      }
      if (this.acikkapali2 == "A") {
        orgu = orgu + " and STOK40T.ACIKKAPALI <> 'K' ";
      }

      if (this.acikkapali2 == "K") {
        orgu = orgu + " and STOK40T.ACIKKAPALI = 'K' ";
      }
      this.kriterler1 = {
        metin1: orgu,
        queryKey: "SevkEmriSiparisListele",
      };
      await this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then((response) => {
          this.$vs.loading.close();
          if (response.status == 200) {
            this.$vs.notify({
              title: "Başarılı",
              text: "İşlem Başarılı.",
              color: "success",
              position: "top-center",
            });
            var satirlar = JSON.parse(response.data.data.dataJson);

            satirlar.forEach((or) => {
              this.dataSource
                .store()
                .insert(or)
                .then(() => this.dataSource.reload());
            });
          }
        });
    },
  },
};
</script> 
