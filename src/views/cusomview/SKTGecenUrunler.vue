<template>
  <div class="hello">
    <div class="vx-row w-full">
      <div class="vx-col w-full lg:w-4/12" style="float: right"></div>
      <div class="vx-col w-full lg:w-4/12" style="float: right"></div>
      <div class="vx-col w-full lg:w-2/12"></div>
      <div class="vx-col w-full lg:w-1/12" style="float: right; margin-top: 19px">
        <vs-button color="success" class="w-full" @click="kaydet()">KAYDET</vs-button>
      </div>
      <div class="vx-col w-full lg:w-1/12" style="float: right; margin-top: 19px">
        <vs-button class="w-full" @click="listele()">LİSTELE</vs-button>
      </div>
    </div>
    <div class="vx-row w-full" style="margin-top: 10px">
      <div class="vx-col w-full">
        <DxDataGrid
          :data-source="dataSource"
          height="650px"
          :word-wrap-enabled="false"
          :show-borders="true"
          :show-row-lines="true"
          :row-alternation-enabled="true"
          :allow-column-reordering="true"
          :allow-column-resizing="true"
          :column-auto-width="true"
          :remote-operations="false"
          :column-min-width="50"
          @row-updated="editRecord"
        >
          <DxEditing
            :allow-updating="true"
            :allow-adding="false"
            mode="cell"
            :allow-deleting="false"
            :use-icons="true"
          />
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

          <DxColumn data-field="AMBCODE" caption="Depo Kod" :allow-editing="false" />
          <DxColumn data-field="KOD" caption="Stok Kod" :allow-editing="false" />
          <DxColumn data-field="AD" caption="Stok Ad" :allow-editing="false" />

          <DxColumn
            data-field="SF_MIKTAR"
            caption="Stok Miktar"
            format="#,##0.000"
            data-type="number"
          />
          <DxColumn data-field="SF_UNIT" caption="Birim" :allow-editing="false" />
          <DxColumn data-field="LOTNUMBER" caption="LotNo" :allow-editing="false" />
          <DxColumn data-field="SERINO" caption="SeriNo" :allow-editing="false" />
          <DxColumn data-field="LOCATION1" caption="L1" :allow-editing="false" />
          <DxColumn data-field="LOCATION2" caption="L2" :allow-editing="false" />
          <DxColumn data-field="LOCATION3" caption="L3" :allow-editing="false" />
          <DxColumn data-field="LOCATION4" caption="L4" :allow-editing="false" />
          <DxColumn :width="150" data-field="VRI_NUM1" caption="Urt.Tarih" :allow-editing="false"></DxColumn>
          <DxColumn
            :width="150"
            data-field="VRI_NUM2"
            caption="Skt.Tarih"
            :allow-editing="true"
            data-type="date"
          ></DxColumn>

          <DxColumn
            data-field="EVRAKNO"
            caption="EvrakNo"
            sort-order="asc"
            :allow-editing="false"
            :visible="false"
          />
          <DxColumn data-field="VRI_VR_R1" caption="Eski LotNo" :allow-editing="false" />
          <DxColumn data-field="VRI_VR_R2" caption="Sipariş No" :allow-editing="false" />
        </DxDataGrid>
      </div>
    </div>
    <vs-popup class="holamundo" title="Uyarı" height="auto" :active.sync="popupUpdate">
      <div class="text" style="margin: 5% !important">
        <p style="text-align: center !important">
          <b>Tarih Güncelleme Yapmak İstediğinize Emin Misiniz?</b>
        </p>
      </div>

      <div class="vx-row" style="margin: 5% !important">
        <div class="vx-col sm:w-1/2 w-full">
          <vs-button color="success" type="border" class="w-full">Evet</vs-button>
        </div>
        <div class="vx-col sm:w-1/2 w-full">
          <vs-button class="w-full" color="danger" type="border" @click="closePopup()">Hayır</vs-button>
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
  DxGroupItem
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

import * as lang from "vuejs-datepicker/src/locale";
import Datepicker from "vuejs-datepicker";
export default {
  components: {
    DxGroupItem,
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
    Datepicker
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
      workDate: "",
      format: "dd/MM/yyyy",
      languages: lang,
      barcodeCode: "",
      sayimlar: [],
      selectedSayim: "",
      yetkiBilgisi: "yok",
      popupUpdate: false,
      selectedRow: []
    };
  },
  mounted() {},

  methods: {
    async listele() {
      this.$vs.loading();
      this.dataSource = new DataSource({
        store: new ArrayStore({
          data: null,
          key: "ID"
        })
      });

      this.kriterler1 = {
        queryKey: "SKTGecenUrunler"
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

            var birGunOnce = new Date(
              new Date().getTime() - 24 * 60 * 60 * 1000
            );
            satirlar.forEach(or => {
              if (or.VRI_NUM2.length > 0) {
                if (or.VRI_NUM2.trim() == "") {
                  or.VRI_NUM2 = moment(birGunOnce).format("YYYY/MM/DD");
                }
              } else {
                or.VRI_NUM2 = moment(birGunOnce).format("YYYY/MM/DD");
              }
              or.OTARIH = or.VRI_NUM2;
              this.dataSource
                .store()
                .insert(or)
                .then(() => this.dataSource.reload());
            });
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
    async kaydet() {
      var satirdata = this.dataSource.store()._array;
      const req = [];
      satirdata.forEach(or => {
        if (or.OTARIH != or.VRI_NUM2) {
          const reqItem = {
            EVRAKNO: or.EVRAKNO,
            SRNUM: or.SRNUM,
            VRI_NUM2: or.VRI_NUM2
          };
          req.push(reqItem);
        }
      });

      this.$vs.loading();
      var jsonmodel = {
        items: req
      };
      var jsonconvert = JSON.stringify(jsonmodel);

      var request = {
        FunctionName: "SKTGecenUrunler",
        MacroName: "D7KSUP010",
        JsonParams: jsonconvert
      };

      await this.$http
        .post("Com/MacroRunnerWithAuth", request)
        .then(response0 => {
          var response = JSON.parse(response0.data.data);

          if (response.result == true) {
            notify("Bildirim Başarıyla Tamamlandı", "success", 2000);
            this.listele();
            this.$vs.loading.close();
          } else {
            this.$vs.loading.close();

            notify(
              "İşlem Hatalı Lütfen Tekrar Deneyiniz !" + response.message,
              "error",
              2000
            );
            return;
          }
        })
        .catch(response => {
          this.$vs.loading.close();
          notify(
            "İşlem Hatalı Lütfen Tekrar Deneyiniz !" + response.message,
            "error",
            2000
          );
        });
    },
    async editRecord(e) {
      var yeni = new Date(e.data.VRI_NUM2);
      var eski = new Date(e.data.OTARIH);
      if (yeni < eski) {
        notify("Lütfen ileri bir tarhi seçiniz!", "error", 2000);
        e.data.VRI_NUM2 = e.data.OTARIH;
        return;
      }
    },
    closePupop() {
      this.popupUpdate = true;
    }
  }
};
</script> 
<style type="text/css">
</style>
