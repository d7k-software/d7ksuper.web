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
          <DxEditing :allow-updating="false" :allow-adding="false" :allow-deleting="false" />

          <DxColumn
            :width="120"
            caption="Kalite Onay"
            :allow-editing="false"
            cellTemplate="karttipiTemplate"
            data-field="KALITEONAY"
          />
          <template #karttipiTemplate="{ data }">
            <div class="vx-row">
              <div class="vx-col" v-if="data.data.KALITEONAY=='E'">
                <vx-tooltip text="KABUL" style="margin-left: 5px; margin-right: 5px">
                  <img
                    src="https://document.d7ksuper.com\Dokuman\icon\malkabulicon\E.png"
                    style="witdh:25px;height:25px"
                  />
                </vx-tooltip>
              </div>
              <div class="vx-col" v-if="data.data.KALITEONAY=='R'">
                <vx-tooltip text="RED" style="margin-left: 5px; margin-right: 5px">
                  <img
                    src="https://document.d7ksuper.com\Dokuman\icon\malkabulicon\R.png"
                    style="witdh:25px;height:25px"
                  />
                </vx-tooltip>
              </div>
              <div class="vx-col" v-if="data.data.KALITEONAY=='I'">
                <vx-tooltip
                  text="RED Stok Hareket Edebilir"
                  style="margin-left: 5px; margin-right: 5px"
                >
                  <img
                    src="https://document.d7ksuper.com\Dokuman\icon\malkabulicon\I.png"
                    style="witdh:25px;height:25px"
                  />
                </vx-tooltip>
              </div>
              <div class="vx-col" v-if="data.data.KALITEONAY=='H'">
                <vx-tooltip text="HAYIR Stok Rezerve" style="margin-left: 5px; margin-right: 5px">
                  <img
                    src="https://document.d7ksuper.com\Dokuman\icon\malkabulicon\H.png"
                    style="witdh:25px;height:25px"
                  />
                </vx-tooltip>
              </div>
              <div class="vx-col" v-if="data.data.KALITEONAY=='S'">
                <vx-tooltip text="ŞARTLI KABUL" style="margin-left: 5px; margin-right: 5px">
                  <img
                    src="https://document.d7ksuper.com\Dokuman\icon\malkabulicon\S.png"
                    style="witdh:25px;height:25px"
                  />
                </vx-tooltip>
              </div>
            </div>
          </template>

          <DxColumn
            data-field="IRSSERI"
            alignment="right"
            data-type="number"
            caption="İrsaliye Seri No"
            :allow-editing="false"
          />
          <DxColumn
            data-field="TEDARIKCIIRSALIYENO"
            alignment="right"
            data-type="number"
            caption="Ted. İrs No"
            :allow-editing="false"
          />

          <DxColumn
            :width="90"
            data-field="IRSALIYETARIHI"
            caption="İrsaliye Tarihi"
            :allow-editing="false"
            data-type="date"
            sort-order="desc"
          ></DxColumn>

          <DxColumn :width="130" data-field="STOK_KODU" caption="Stok Kodu" :allow-editing="false" />
          <DxColumn data-field="STOK_ADI" caption="Stok Adı" :allow-editing="false" />

          <DxColumn data-field="DEPO" caption="Depo" :allow-editing="false" />
          <DxColumn
            data-field="MIKTAR"
            alignment="right"
            data-type="number"
            caption="Miktar"
            :allow-editing="false"
          />
          <DxColumn data-field="BIRIM" caption="Birim" :allow-editing="false" />

          <DxColumn
            :width="90"
            data-field="EVRAKTARIHI"
            caption="Evrak Tarihi"
            :allow-editing="false"
            data-type="date"
          ></DxColumn>

          <DxColumn data-field="TEDARIKLOT" caption="T. Lot No" :allow-editing="false" />
          <DxColumn data-field="CARI_AD" caption="Tedarikçi Adı" :allow-editing="false" />

          <DxColumn data-field="UCTLOTNUMARASI" caption="Firma Lot No" :allow-editing="false" />

          <DxColumn data-field="SERINO" caption="Seri No" :allow-editing="false" />
          <DxColumn
            :width="90"
            data-field="URT_TARIH"
            caption="Uretim Tarihi"
            :allow-editing="false"
            data-type="date"
          />
          <DxColumn
            :width="90"
            data-field="SKT_TARIH"
            caption="SKT Tarih"
            :allow-editing="false"
            data-type="date"
          />
          <DxColumn data-field="EVRAK_NO" caption="Evrak No" :allow-editing="false" />
          <DxColumn data-field="KARAR" caption="Karar" :allow-editing="false" />
          <DxColumn
            :width="100"
            :fixed="true"
            caption="İşlemler"
            fixedPosition="right"
            cellTemplate="cariKartTemplate"
          ></DxColumn>

          <template #cariKartTemplate="{ data }">
            <div class="row" v-if="data.data.KALITEONAY != 'H'">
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
                <vx-tooltip text="Yazdır" style="text-align: center; margin: auto">
                  <vs-avatar style="height: 100%" icon-pack="feather" icon="icon-printer" />
                </vx-tooltip>
              </vs-button>
            </div>
          </template>
        </DxDataGrid>
      </div>
    </div>

    <vs-popup class="holamundo" title="Etiket Çıkar" height="auto" :active.sync="yazdirPopup">
      <div class="vx-row" style="margin: 5% !important">
        <div class="vx-col w-full">
          <vs-table width="100%" height="100%" :data="[1]">
            <template slot="thead">
              <vs-th sort-key="name">Etiket Adı</vs-th>
              <vs-th sort-key="category">İşlem</vs-th>
            </template>

            <template>
              <tbody>
                <vs-tr>
                  <vs-td>
                    <h4>Kalite Etiketi</h4>
                  </vs-td>

                  <vs-td>
                    <vs-button
                      color="success"
                      width="120px"
                      @click="
                        () => {
                          selectedEtiket = 'KaliteEtiketi';
                          yazdir(selectedRow);
                        }
                      "
                    >Yazdır</vs-button>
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
  DxSummary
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
import _etiket from "../../components/etiket";
import VueBarcode from "@chenfengyuan/vue-barcode";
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
    barcode: VueBarcode
  },
  data() {
    return {
      filterBuilderPopupPosition: {
        of: window,
        at: "top",
        my: "top",
        offset: { y: 10 }
      },
      pageSizes: [50, 100, 200, 500],
      dataSource: new DataSource({
        store: new ArrayStore({
          data: null,
          key: "ID"
        })
      }),
      gridGoster: true,
      languages: lang,
      selectedRow: [],
      selectedEtiketRow: [],
      selectedEtiket: "",
      yazdirPopup: false,
      selectedDate: new Date(),
      serinoQr: "",
      barcode: "bos"
    };
  },
  created() {
    var uData = JSON.parse(localStorage.getItem("UserData"));
    if (uData.companies[0].customerId == 1029) {
      this.gridGoster = false;
    }
  },

  methods: {
    async listele() {
      this.dataSource = new DataSource({
        store: new ArrayStore({
          data: null,
          key: "ID"
        })
      });
      this.$vs.loading();
      this.kriterler1 = {
        queryKey: "MalKabulKaliteRaporu"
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
            // console.log(satirlar);
            satirlar.forEach(or => {
              this.dataSource
                .store()
                .insert(or)
                .then(() => this.dataSource.reload());
            });
            this.$vs.loading.close();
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
    async yazdir(selectedRow) {
      this.serinoQr = selectedRow.SERINO;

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
      etiket = etiket.replaceAll(
        "@STOKQR",
        this.$refs.serinoqrGenerator.$el.children[1].src
      );

      etiket = etiket.replaceAll("@AD", data.STOK_ADI);
      etiket = etiket.replaceAll("@KOD", data.STOK_KODU);
      etiket = etiket.replaceAll(
        "@GELIS_TARIH",
        moment(data.EVRAKTARIHI).format("DD/MM/YYYY")
      );
      etiket = etiket.replaceAll(
        "@SKT_TARIH",
        moment(data.SKT_TARIH).format("DD/MM/YYYY")
      );
      etiket = etiket.replaceAll(
        "@ANALIZTARIH",
        moment(data.URT_TARIH).format("DD/MM/YYYY")
      );
      etiket = etiket.replaceAll(
        "@TEDARIKCILOTNO",
        data.TEDARIKLOT == null ? "" : data.TEDARIKLOT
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
        "@TEDARIKCIAD",
        data.CARI_AD == null ? "" : data.CARI_AD
      );
      etiket = etiket.replaceAll(
        "@KALITECI",
        data.KALITECI == null ? "" : data.KALITECI
      );
      var irsseriTedarik = data.IRSSERI + data.TEDARIKCIIRSALIYENO;
      etiket = etiket.replaceAll("@IRSSERITEDARIK", irsseriTedarik);
      etiket = etiket.replaceAll(
        "@ANALIZNO",
        data.UCTLOTNUMARASI == null ? "" : data.UCTLOTNUMARASI
      );
      etiket = etiket.replaceAll("@DEPO", data.DEPO == null ? "" : data.DEPO);
      console.log(data);

      etiket = etiket.replaceAll("@ACIKLAMA", "");

      etiket = etiket.replaceAll(
        "@IADEKARAR",
        data.KARAR == null ? "" : data.KARAR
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
    }
  }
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
