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
            :allow-updating="false"
            :allow-adding="false"
            :allow-deleting="false"
          />

          <DxColumn
            :width="100"
            data-field="URETIMTARIH"
            caption="Üretim Tarih"
            :allow-editing="false"
            data-type="date"
          >
          </DxColumn>
          <DxColumn
            :width="100"
            data-field="SKTTARIH"
            caption="SKT Tarih"
            :allow-editing="false"
            data-type="date"
          >
          </DxColumn>
          <DxColumn
            data-field="PARTINO"
            caption="Parti No"
            :allow-editing="false"
            :visible="false"
          />
          <DxColumn
            data-field="MUSTERIKODU_AD"
            caption="Müşteri Adı"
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
    <qr-code
      style="display: none"
      :text="anlikQr"
      color="#ffffff"
      bg-color="#000000"
      error-level="L"
      ref="qrGenerator"
    ></qr-code>
    <barcode
      style="display: none"
      ref="barcodeGeneratorparti"
      :value="partiNo"
      tag="img"
      :options="{ format: 'CODE128' }"
    />
    <barcode
      style="display: none"
      ref="barcodeGeneratoruretim"
      :value="uretimTarih"
      tag="img"
      :options="{ format: 'CODE128' }"
    />
    <barcode
      style="display: none"
      ref="barcodeGeneratorskt"
      :value="sktTarih"
      tag="img"
      :options="{ format: 'CODE128' }"
    />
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
                    <h4>Uçantay Standart Palet Etiketi</h4>
                  </vs-td>

                  <vs-td>
                    <vs-button
                      color="success"
                      width="120px"
                      @click="
                        () => {
                          selectedEtiket = 'PaletEtiketi';
                          yazdir(selectedRow);
                        }
                      "
                      >Yazdır</vs-button
                    >
                  </vs-td>
                </vs-tr>
                <vs-tr>
                  <vs-td>
                    <h4>Hedef Lojistik Palet Etiketi</h4>
                  </vs-td>

                  <vs-td>
                    <vs-button
                      color="success"
                      width="120px"
                      @click="
                        () => {
                          selectedEtiket = 'PaletEtiketi';
                          yazdir(selectedRow);
                        }
                      "
                      >Yazdır</vs-button
                    >
                  </vs-td>
                </vs-tr>
                <vs-tr>
                  <vs-td>
                    <h4>Hedef Lojistik Palet Etiketi</h4>
                  </vs-td>

                  <vs-td>
                    <vs-button
                      color="success"
                      width="120px"
                      @click="
                        () => {
                          selectedEtiket = 'PaletEtiketi';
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
import _etiket from "../../components/etiket";
import VueQRCodeComponent from "vue-qr-generator";
import VueBarcode from "@chenfengyuan/vue-barcode";

export default {
  components: {
    VueQRCodeComponent,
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
      anlikQr: "",
      partiNo: "bos",
      uretimTarih: "bos",
      sktTarih: "bos",
      barcodeValue: "",
      yazdirPopup: false,
      selectedRow: [],
      selectedEtiket: "",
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
    };
  },

  mounted() {},

  methods: {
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
    etiketeGonder(etiket, data) {
      etiket = _etiket.etiketbarkodDoldur(
        etiket,
        data,
        this.$refs.qrGenerator.$el.children[1].src,
        this.$refs.barcodeGeneratorparti.$el.src,
        this.$refs.barcodeGeneratoruretim.$el.src,
        this.$refs.barcodeGeneratorskt.$el.src
      );
      return etiket;
    },
    async yazdir(selectedRow) {
      this.anlikQr = selectedRow.AD;
      this.partiNo = selectedRow.PARTINO;
      this.uretimTarih = selectedRow.URETIMTARIH;
      this.sktTarih = selectedRow.SKTTARIH;
      this.barcodeValue = selectedRow.SKTTARIH;
      var etiket = await this.etiketGetir(this.selectedEtiket);
      var printContent = await this.etiketeGonder(etiket, selectedRow);
      this.yazdirPopup = false;
      var disp_setting =
        "toolbar=no,location=no,directories=no,menubar=no, scrollbars=no,width=1000, height=1000";
      var myWindow = window.open("", "", disp_setting);
      myWindow.document.open();
      myWindow.document.write(printContent);
      myWindow.document.close();
      myWindow.focus();
    },
    async listele() {
      this.dataSource = new DataSource({
        store: new ArrayStore({
          data: null,
          key: "ID",
        }),
      });

      this.kriterler1 = {
        queryKey: "UretimEmirleriListele",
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
