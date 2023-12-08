<template>
  <div class>
    <div class="vx-row" style="margin: 0">
      <div class="vx-col w-full lg:w-10/12"></div>

      <div class="vx-col w-full lg:w-2/12" style="float: right !important">
        <vs-button
          style="margin-left: 5px; margin-top: 20px"
          color="success"
          class="w-full"
          icon-pack="feather"
          icon="icon-refresh-ccw"
          @click="listele()"
        >Listele</vs-button>
      </div>
    </div>

    <div class="vx-row" style="margin-top: 15px !important">
      <div class="vx-col w-full">
        <DxDataGrid
          :data-source="dataSource"
          :show-row-lines="true"
          :show-borders="true"
          :column-auto-width="true"
        >
          <DxPager
            :show-page-size-selector="true"
            :allowed-page-sizes="pageSizes"
            :show-info="true"
          />
          <DxExport :enabled="true" :allow-export-selected-data="true" />
          <DxPaging :enabled="true" />
          <DxHeaderFilter :visible="true" />
          <DxFilterRow :visible="true" />
          <DxFilterPanel :visible="true" />
          <DxEditing
            :allow-updating="false"
            :allow-adding="false"
            mode="cell"
            :allow-deleting="false"
            :use-icons="true"
          />
          <DxGroupPanel :visible="true" />
          <DxGrouping :auto-expand-all="false" />

          <DxColumn data-field="ID" caption="ID" :visible="false" />
          <DxColumn width="280px" data-field="EVRAKNO" caption="EVRAKNO" alignment="left" />
          <DxColumn
            width="250px"
            data-field="TARIH"
            caption="TARIH"
            alignment="left"
            data-type="date"
            format="yyyy/MM/dd HH:mm"
          />

          <DxColumn width="290px" data-field="KOD" caption="Stok Kodu" alignment="left" />
          <DxColumn data-field="AD" caption="AD" alignment="left" :allow-editing="false" />
          <DxColumn
            width="200px"
            data-field="SF_MIKTAR"
            caption="MIKTAR"
            alignment="right"
            format="#,##0.00"
            :allow-editing="false"
          />
          <DxColumn
            width="200px"
            data-field="SF_SF_UNIT"
            caption="BİRİM"
            alignment="left"
            :allow-editing="false"
          />

          <DxColumn caption="ACTIONS" width="120px" alignment="left" cell-template="duzenleSatir" />
          <template #duzenleSatir="{ data }">
            <div class="vx-row" style="margin: auto; width: 120px; float: left">
              <vx-tooltip text="yazdır" style="margin-left: 5px; margin-right: 5px">
                <vs-button
                  radius
                  size="small"
                  alignment="center"
                  color="success"
                  @click="evrakAuto(data.data.EVRAKNO)"
                  type="filled"
                  icon-pack="feather"
                  icon="icon-check"
                ></vs-button>
              </vx-tooltip>
            </div>
          </template>
        </DxDataGrid>
      </div>
    </div>
  </div>
</template>
<script>
import {
  DxDataGrid,
  DxColumn,
  DxExport,
  DxGroupPanel,
  DxGrouping,
  DxFilterRow,
  DxColumnFixing,
  DxHeaderFilter,
  DxFilterPanel,
  DxSelection,
  DxColumnChooser,
  DxPager,
  DxPaging,
  DxEditing
} from "devextreme-vue/data-grid";
import "vue-form-wizard/dist/vue-form-wizard.min.css";
import "flatpickr/dist/flatpickr.css";
import "vue2-datepicker/index.css";
import notify from "devextreme/ui/notify";
import DataSource from "devextreme/data/data_source";
import ArrayStore from "devextreme/data/array_store";
import GrupPopup from "../grupPopup.vue"; //gruplar için ekleniyor.
import vSelect from "vue-select";
import etiketServisi from "../../etiketServisi.js";

var emitter = require("tiny-emitter/instance");
export default {
  props: ["url", "comp"],
  components: {
    DxDataGrid,
    DxColumn,
    DxExport,
    vSelect,
    DxGroupPanel,
    DxGrouping,
    DxFilterRow,
    DxColumnFixing,
    DxHeaderFilter,
    DxFilterPanel,
    DxColumnChooser,
    DxSelection,
    GrupPopup,
    DxPager,
    DxPaging,
    DxEditing
  },
  data() {
    return {
      pageSizes: [50, 100, 200, 500],

      dataSource: new DataSource({
        store: new ArrayStore({
          data: null,
          key: "ID"
        })
      })
    };
  },
  /* değer girilince içerik değişen alan */
  computed: {},
  mounted() {},
  methods: {
    async listelex() {
      this.dataSource = new DataSource({
        store: new ArrayStore({
          data: null,
          key: "ID"
        })
      });

      this.$vs.loading();
      this.kriterler1 = {
        queryKey: "UretimFisiGetir" /* BU ALAN DEĞİŞECEK */
      };

      await this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then(async response => {
          if (response.status == 200) {
            this.$vs.notify({
              color: "success",
              title: "Başarılı",
              text: "İşlem Başarılı"
            });

            var satirlar = JSON.parse(response.data.data.dataJson);

            satirlar.forEach(or => {
              this.dataSource
                .store()
                .insert(or)
                .then(() => this.dataSource.reload());
            });
            // evrakNo, evrakSorgu, satirSorgu, evrakEtiket, satirEtiket, kontrol
            // ilk Sıra Evrak No, İkinci EvrakSorgusu, 3. Satırlar Sorgusu, 4.Evrak Etiket,5.Satır Etiket, 6. auto (aktif/pasif)
            etiketServisi.evrakSec(
              "",
              "GetStok20E",
              "GetStok20T",
              "",
              "GetStok20T",
              "pasif"
            );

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

    async evrakAuto(evrakno) {
      if (evrakno != "") {
        etiketServisi.evrakSec(
          evrakno,
          "GetStok20E",
          "GetStok20T",
          "",
          "GetStok20T",
          "aktif"
        );
        emitter.emit("EvrakGoruntuleAc", evrakno.trim());
      } else {
        notify("Evrak Boş Olamaz..!", "error", 2500);
        return;
      }
    }
  }
};
</script>
