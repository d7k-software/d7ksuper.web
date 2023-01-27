<template>
  <div class="hello">
    <div class="vx-row w-full">
      <div class="vx-col w-full lg:w-11/12" style="float: right">
        <div class="vx-col w-full">
          <Datepicker v-model="selectedDate" />
        </div>
      </div>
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
        >
          <DxPaging :enabled="true" />

          <DxPager
            :allowed-page-sizes="pageSizes"
            :show-page-size-selector="true"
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
            :allow-updating="false"
            :allow-adding="false"
            :allow-deleting="false"
          />

          <DxColumn
            :width="80"
            data-field="EVRAKNO"
            caption="Evrak No"
            :allow-editing="true"
            sort-order="desc"
          />
          <DxColumn
            data-field="MPSNO"
            alignment="right"
            dataType="number"
            caption="MPS No"
            :allow-editing="false"
          />

          <DxColumn
            data-field="LOTNUMBER"
            alignment="right"
            dataType="number"
            caption="Lot No"
            :allow-editing="false"
          />
          <DxColumn
            :width="100"
            data-field="TARIH"
            caption="Tarih"
            :allow-editing="false"
            data-type="date"
          >
          </DxColumn>
          <DxColumn
            data-field="SERINO"
            alignment="right"
            dataType="number"
            caption="Seri No"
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
            data-field="MIKTAR"
            caption="Üretim Miktarı"
            alignment="right"
            format="#,##0.###"
            dataType="number"
            :allow-editing="false"
          >
          </DxColumn>
          <DxColumn data-field="BIRIM" caption="Birim" :allow-editing="false">
          </DxColumn>

          <DxColumn
            data-field="TEZGAH"
            caption="Tezgah"
            :allow-editing="true"
          />
          <DxColumn
            data-field="TEZGAHADI"
            caption="Tezgah Ad"
            :allow-editing="true"
          />
          <DxColumn
            data-field="OPERSYON"
            caption="Operasyon"
            :allow-editing="true"
          />
          <DxColumn
            data-field="OPERASYONADI"
            caption="Operasyon Ad"
            :allow-editing="true"
          />

          <DxColumn
            :width="100"
            :fixed="true"
            caption="İşlemler"
            fixedPosition="right"
            cellTemplate="cariKartTemplate"
          ></DxColumn>

          <template #cariKartTemplate="{ data }">
            <div class="row">
              <vs-button
                style="
                  padding: 0.15rem 2rem !important;
                  padding-left: 0px !important;
                  background-color: #6c7b8b !important;
                  width: 40px;
                "
                @click="
                  () => {
                    yazdirPopup = true;
                    selectedRow = data.data;
                  }
                "
              >
                <vx-tooltip
                  text="Yazdır"
                  style="text-align: center; margin: auto"
                >
                  <vs-avatar
                    style="height: 100%"
                    icon-pack="feather"
                    icon="icon-printer"
                  />
                </vx-tooltip>
              </vs-button>
            </div>
          </template>
        </DxDataGrid>
      </div>
    </div>
    <vs-popup
      class="holamundo"
      title="Uyarı"
      height="auto"
      :active.sync="yazdirPopup"
    >
      <div class="vx-row" style="margin: 5% !important">
        <div class="vx-col w-full">
          <vs-table width="100%" height="100%" :data="[1, 2, 3]">
            <template slot="thead">
              <vs-th sort-key="name">Etiket Adı</vs-th>
              <vs-th sort-key="category">İşlem</vs-th>
            </template>

            <template>
              <tbody>
                <vs-tr>
                  <vs-td>
                    <h4>Üretim Etiketi</h4>
                  </vs-td>

                  <vs-td>
                    <vs-button
                      color="success"
                      width="120px"
                      @click="
                        () => {
                          selectedEtiket = 'WegerStandartEtiket';
                          yazdir(selectedRow);
                        }
                      "
                      >Yazdır</vs-button
                    >
                  </vs-td>
                </vs-tr>
              </tbody>
            </template>
          </vs-table>
        </div>
      </div>
    </vs-popup>
    <div class="vx-row" style="display: none">
      <div class="vx-col w-full">
        <qr-code
          style="display: none"
          :text="serinoQr"
          color="#ffffff"
          bg-color="#000000"
          error-level="L"
          ref="serinoqrGenerator"
        ></qr-code>

        <barcode
          style="display: none"
          ref="barcodeGenerator"
          :value="barcode"
          tag="img"
          :options="{ format: 'CODE128' }"
        />
      </div>
    </div>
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
import VueDatepickerUi from "vue-datepicker-ui";
import _etiket from "../../components/etiket";
import VueBarcode from "@chenfengyuan/vue-barcode";
export default {
  components: {
    Datepicker: VueDatepickerUi,
    barcode: VueBarcode,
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

      languages: lang,
      selectedRow: [],
      selectedEtiketRow: [],
      selectedEtiket: "",
      yazdirPopup: false,
      selectedDate: new Date(),
      serinoQr: "",
      barcode: "bos",
    };
  },

  methods: {
    async listele() {
      this.dataSource = new DataSource({
        store: new ArrayStore({
          data: null,
          key: "ID",
        }),
      });

      this.kriterler1 = {
        metin1: moment(this.selectedDate).format("YYYY/MM/DD"),
        queryKey: "CalismaBildirimKayitlariGetir",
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
            console.log(satirlar);
            satirlar.forEach((or) => {
              this.dataSource
                .store()
                .insert(or)
                .then(() => this.dataSource.reload());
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
    },
    async yazdir(selectedRow) {
      this.barcode = selectedRow.SERINO;

      this.yazdirPopup = false;

      var etiket = await this.etiketGetir(this.selectedEtiket);
      var printContent = await this.standartetiketeGonder(etiket, selectedRow);
      this.yazdirPopup = false;
      var disp_setting =
        "toolbar=no,location=no,directories=no,menubar=no, scrollbars=no,width=1000, height=1000";
      var myWindow = window.open("", "", disp_setting);
      myWindow.document.open();
      myWindow.document.write(printContent);
      myWindow.document.close();
      myWindow.focus();
    },
    standartetiketeGonder(etiket, data) {
      if (this.barcode != "") {
        etiket = etiket.replaceAll(
          "@PARCAKOD",
          this.$refs.barcodeGenerator.$el.src
        );
      }

      etiket = etiket.replaceAll("@PARCAADI", data.AD);
      etiket = etiket.replaceAll("@PARCANO", data.KOD);
      etiket = etiket.replaceAll(
        "@TARIH",
        moment(data.TARIH).format("DD/MM/YYYY")
      );
      etiket = etiket.replaceAll(
        "@LOTNUMBER",
        data.LOTNUMBER == null ? "" : data.LOTNUMBER
      );
      etiket = etiket.replaceAll(
        "@MIKTAR",
        data.MIKTAR == null ? "" : data.MIKTAR
      );
      etiket = etiket.replaceAll(
        "@BIRIM",
        data.BIRIM == null ? "" : data.BIRIM
      );
      etiket = etiket.replaceAll(
        "@MPSNO",
        data.MPSNO == null ? "" : data.MPSNO
      );
      etiket = etiket.replaceAll(
        "@TEZGAH",
        data.TEZGAH == null ? "" : data.TEZGAH
      );
      etiket = etiket.replaceAll(
        "@TZGHADI",
        data.TEZGAHADI == null ? "" : data.TEZGAHADI
      );
      etiket = etiket.replaceAll(
        "@OPERASYON",
        data.OPERSYON == null ? "" : data.OPERSYON
      );
      etiket = etiket.replaceAll(
        "@OPERANAD",
        data.OPERASYONADI == null ? "" : data.OPERASYONADI
      );
      return etiket;
    },
    async etiketGetir(selectedEtiket) {
      var etiketAdi = selectedEtiket;
      var response = await this.$http.get("v1/User/GetLabel?key=" + etiketAdi);
      if (response.status == 200) {
        var etiketMetni = response.data.data.labelData;

        return etiketMetni;
      } else {
        return "HATA";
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
</style>
