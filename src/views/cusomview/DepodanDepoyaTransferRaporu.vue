<template>
  <div>
    <div class="vx-row">
      <div class="vx-col w-full">
        <div class="vx-row">
          <div class="vx-col w-full lg:w-10/12"></div>
          <div class="vx-col w-full lg:w-2/12">
            <vs-button
              color="success"
              icon="icon-refresh-cw"
              icon-pack="feather"
              class="w-full"
              style="float: right !important;"
              @click="getJobs()"
            >Listele</vs-button>
          </div>
        </div>
        <div class="vx-row" style="margin-top:10px">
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
              <DxPager :allowed-page-sizes="pageSizes" :show-page-size-selector="true" />
              <DxPaging :page-size="50" />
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
              <DxSelection mode="single" :allowSelectAll="true" :width="40" />
              <DxColumn
                data-field="EVRAKNO"
                caption="Evrak No"
                :allow-editing="false"
                :group-index="0"
                group-cell-template="groupCellTemplate"
              />
              <template #groupCellTemplate="{ data }">
                <div class="vx-row">
                  <div class="vx-col">EvrakNo:{{ data.value }}</div>
                  <div class="vx-col w-full lg:w-1/12">
                    <vs-button
                      color="success"
                      icon="icon-printer"
                      icon-pack="feather"
                      class="w-full"
                      style="float: right !important; padding: 3px;"
                      @click="evrakYazdir(data)"
                    >Yazdir</vs-button>
                  </div>
                </div>
              </template>
              <DxColumn
                data-field="TARIH"
                caption="Tarih"
                data-type="date"
                format="dd/MM/yyyy"
                :allow-editing="false"
              />
              <DxColumn data-field="KOD" caption="Stok Kodu" :allow-editing="false" />
              <DxColumn data-field="AD" caption="Stok Adı" :allow-editing="false" />
              <DxColumn data-field="LOTNUMBER" caption="LotNo" :allow-editing="false" />
              <DxColumn data-field="SERINO" caption="SeriNo" :allow-editing="false" />
              <DxColumn
                data-field="MIKTAR"
                caption="Stok Miktar"
                data-type="number"
                format="#,###"
                :allow-editing="false"
              />
              <DxColumn data-field="L1" caption="L1" :allow-editing="false" />
              <DxColumn data-field="L2" caption="L2" :allow-editing="false" />
              <DxColumn data-field="L3" caption="L3" :allow-editing="false" />
              <DxColumn data-field="L4" caption="L4" :allow-editing="false" />
              <DxColumn data-field="BIRIM" caption="Birim" :allow-editing="false" />
              <DxColumn data-field="GONDEPO" caption="Gönderen Depo" :allow-editing="false" />
              <DxColumn data-field="ALDEPO" caption="Alan.Depo" :allow-editing="false" />
              <DxColumn data-field="URT" caption="Üretim Tarihi" :allow-editing="false" />
              <DxColumn data-field="SKT" caption="SKT Tarihi" :allow-editing="false" />
              <DxColumn data-field="DIIB" caption="İhraacat" :allow-editing="false" />
              <DxColumn data-field="ACIKLAMA" caption="Açıklama" :allow-editing="false" />
              <DxColumn
                data-field="ADSOYAD"
                width="250"
                caption="İşlemi Yapan"
                :allow-editing="false"
              />
            </DxDataGrid>
          </div>
        </div>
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
  DxSorting,
  DxRowDragging
} from "devextreme-vue/data-grid";
import moment from "moment";
import DataSource from "devextreme/data/data_source";
import ArrayStore from "devextreme/data/array_store";
import DxDateBox from "devextreme-vue/date-box";
import vSelect from "vue-select";
import notify from "devextreme/ui/notify";

export default {
  components: {
    vSelect,
    DxDateBox,
    DxRowDragging,
    DataSource,
    ArrayStore,
    moment,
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
    DxSorting,
    notify
  },
  data() {
    return {
      tabIndex: 0,
      pageSizes: [50, 100, 200, 500],

      dataSource: new DataSource({
        store: new ArrayStore({
          data: null
        })
      })
    };
  },
  created() {
    this.getJobs();
  },
  methods: {
    async getJobs() {
      this.$vs.loading();
      this.dataSource = new DataSource({
        store: new ArrayStore({
          data: null
        })
      });

      this.kriterler1 = {
        queryKey: "DepodanDepoyaTransferRaporu"
      };
      await this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then(response => {
          this.$vs.loading.close();
          if (response.status == 200) {
            this.$vs.notify({
              title: "Başarılı",
              text: "İşlem Başarılıdır.",
              color: "success",
              position: "top-center"
            });
            var satirlar = JSON.parse(response.data.data.dataJson);

            satirlar.forEach(or => {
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

    async evrakYazdir(data) {
      var etiket = await this.etiketGetir("DepodanDepoyaTransferFormu");
      //console.log(etiket);

      var satirlar = data.data.items;
      var printContent = await this.icyazdir(etiket.labelData, satirlar);

      var disp_setting =
        "toolbar=no,location=no,directories=no,menubar=no, scrollbars=no,width=1000, height=1000";
      var myWindow = window.open("", "", disp_setting);
      myWindow.document.open();
      myWindow.document.write(printContent);
      myWindow.document.close();
      myWindow.focus();
    },
    icyazdir(etiket, satirlar) {
      var yenisatir = "";
      var formSatir = [];
      satirlar.forEach(s => {
        yenisatir =
          "<tr><th style='text-align: left;'>@SERINO</th><th style='text-align: left;'>@KOD</th><th style='text-align: left;'>@AD</th><th style='text-align: right;'>@MIKTAR</th><th style='text-align: center;'>@BIRIM</th><th style='text-align: left;'>@ACIKLAMA</th></tr>";
        yenisatir = yenisatir.replaceAll("@SERINO", s.SERINO);
        yenisatir = yenisatir.replaceAll("@KOD", s.KOD);
        yenisatir = yenisatir.replaceAll("@AD", s.AD);

        yenisatir = yenisatir.replaceAll("@MIKTAR", s.MIKTAR);
        yenisatir = yenisatir.replaceAll("@BIRIM", s.BIRIM);
        yenisatir = yenisatir.replaceAll("@ACIKLAMA", s.ACIKLAMA);

        formSatir.push(yenisatir);
      });

      formSatir = formSatir.toString().replaceAll(",", "");
      etiket = etiket.replaceAll("@SATIR", formSatir);
      etiket = etiket.replaceAll(
        "@TARIH",
        moment(new Date()).format("DD/MM/YYYY")
      );

      return etiket;
    },
    async etiketGetir(selectedEtiket) {
      var response = await this.$http.get(
        "v1/User/GetLabel?key=" + selectedEtiket
      );
      if (response.status == 200) {
        var etiketMetni = response.data.data;
        return etiketMetni;
      } else {
        return "HATA";
      }
    }
  }
};
</script>