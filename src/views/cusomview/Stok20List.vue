<template>
  <div id="stok20-list-page">
    <div class="vx-row mb-2">
      <div class="vx-col w-full flex items-center stok20-list-kriter-row">
        <div class="mr-4">
          <label class="text-sm font-semibold mb-1 block">Başlangıç Tarihi</label>
          <DxDateBox
            v-model="tarih1"
            type="date"
            display-format="yyyy/MM/dd"
            :show-clear-button="true"
          />
        </div>
        <div>
          <label class="text-sm font-semibold mb-1 block">Bitiş Tarihi</label>
          <DxDateBox
            v-model="tarih2"
            type="date"
            display-format="yyyy/MM/dd"
            :show-clear-button="true"
          />
        </div>
      </div>
    </div>

    <div class="vx-row mb-0">
      <div class="vx-col w-full">
        <div ref="gridWrapper" class="w-full">
        <DxDataGrid
          id="gridUretimEvrakSatirlariList"
          :data-source="uretimEvrakSatirlariSource"
          width="100%"
          :height="gridHeight"
          :show-borders="true"
          :remote-operations="false"
          column-resizing-mode="widget"
          :column-min-width="50"
          :row-alternation-enabled="false"
          :allow-column-resizing="true"
          :allow-column-reordering="true"
          :word-wrap-enabled="false"
          :show-row-lines="true"
          :column-auto-width="true"
          @toolbar-preparing="onToolbarPreparing"
        >
          <DxEditing
            :allow-updating="false"
            :allow-adding="false"
            :allow-deleting="false"
            mode="cell"
          />
          <DxPaging :page-size="50" />
        
          <DxPager
            :allowed-page-sizes="pageSizes"
            :show-page-size-selector="true"
            :show-info="true"
          />

          <DxExport :enabled="true" :allow-export-selected-data="true" />
          <DxGroupPanel :visible="true" />
          <DxGrouping :auto-expand-all="false" />
          <DxHeaderFilter :visible="true" />
        
          <DxFilterRow :visible="true" />
          <DxFilterPanel :visible="true" />

          <DxColumn :width="120" data-field="SIPNO" caption="Sipariş No" :allow-editing="false"></DxColumn>
          <DxColumn :width="120" data-field="EVRAKNO" caption="Evrak No" :allow-editing="false"></DxColumn>
          <DxColumn :width="180" data-field="KOD" caption="Stok Kodu" :allow-editing="false"></DxColumn>
          <DxColumn data-field="AD" caption="Stok Adı" :allow-editing="false" />
          <DxColumn data-field="SERINO" caption="Seri No" :allow-editing="false" :width="180" />
          <DxColumn data-field="LOTNUMBER" caption="Lot No" :allow-editing="false" :width="180" />
          <DxColumn
            :width="120"
            data-field="TARIH"
            caption="Tarih"
            data-type="date"
            :allow-editing="false"
          ></DxColumn>
          <DxColumn :width="120" data-field="AMBCODE" caption="Depo Kodu" :allow-editing="false"></DxColumn>
          <DxColumn
            :width="120"
            data-field="MIKTAR"
            caption="Miktar"
            alignment="right"
            format="#,##0.###"
            data-type="number"
            :allow-editing="false"
          ></DxColumn>
          <DxColumn :width="60" data-field="BIRIM" caption="Birim" :allow-editing="false"></DxColumn>
          <DxColumn
            :width="100"
            :fixed="true"
            fixed-position="right"
            caption="İşlemler"
            cell-template="evrakAcTemplate"
          ></DxColumn>

          <template #evrakAcTemplate="{ data }">
            <div class="flex flex-wrap">
              <vs-button
                color="warning"
                style="padding: 0.15rem 0.5rem !important; width: 80px;"
                @click="EvragiYukle(data)"
              >
                Evrak Aç
              </vs-button>
            </div>
          </template>
        </DxDataGrid>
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
  DxGroupPanel,
  DxGrouping,
  DxFilterRow,
  DxHeaderFilter,
  DxFilterPanel,
  DxPager,
  DxPaging,
  DxEditing
} from "devextreme-vue/data-grid";
import DxDateBox from "devextreme-vue/date-box";
import DataSource from "devextreme/data/data_source";
import ArrayStore from "devextreme/data/array_store";
import {
  setupContentAreaHeight,
  teardownContentAreaHeight,
  updateContentHeight,
} from "../dinamicviewer/dinamicContentHeight";
var emitter = require("tiny-emitter/instance");

export default {
  props: ["url", "comp"],
  name: "Stok20List",
  components: {
    DxDataGrid,
    DxColumn,
    DxExport,
    DxGroupPanel,
    DxGrouping,
    DxFilterRow,
    DxHeaderFilter,
    DxFilterPanel,
    DxPager,
    DxPaging,
    DxEditing,
    DxDateBox
  },
  data() {
    const today = new Date();
    const baslangic = new Date();
    baslangic.setDate(today.getDate() - 15);
    const bitis = new Date();
    bitis.setDate(today.getDate() + 1);

    return {
      tarih1: baslangic,
      tarih2: bitis,
      pageSizes: [50, 100, 200, 500],
      uretimEvrakSatirlariSource: new DataSource({
        store: new ArrayStore({
          data: null
        })
      }),
      gridHeight: 400,
    };
  },
  methods: {
    updateGridHeight() {
      updateContentHeight(this, "gridWrapper", "gridHeight");
    },
    onToolbarPreparing(e) {
      if (e.toolbarOptions.items.some((item) => item.name === "listeleButton")) {
        return;
      }

      const exportIndex = e.toolbarOptions.items.findIndex(
        (item) => item.name === "exportButton"
      );
      const insertIndex =
        exportIndex >= 0 ? exportIndex : e.toolbarOptions.items.length;

      e.toolbarOptions.items.splice(insertIndex, 0, {
        location: "after",
        locateInMenu: "never",
        widget: "dxButton",
        name: "listeleButton",
        options: {
          text: "Listele",
          hint: "Listele",
          icon: "bulletlist",
          stylingMode: "contained",
          elementAttr: {
            class: "dinamic-table-listele-button",
          },
          onClick: () => this.listele(),
        },
      });
    },
    formatDateForQuery(date) {
      if (!date) return "";
      const d = date instanceof Date ? date : new Date(date);
      const year = d.getFullYear();
      const month = ("0" + (d.getMonth() + 1)).slice(-2);
      const day = ("0" + d.getDate()).slice(-2);
      return `${year}/${month}/${day}`;
    },
    async listele() {
      if (!this.tarih1 || !this.tarih2) {
        this.$vs.notify({
          title: "Uyarı",
          text: "Lütfen başlangıç ve bitiş tarihlerini seçiniz.",
          color: "warning",
          position: "top-center"
        });
        return;
      }

      this.$vs.loading();

      this.uretimEvrakSatirlariSource = new DataSource({
        store: new ArrayStore({
          data: null
        })
      });

      const baslangic = this.formatDateForQuery(this.tarih1);
      const bitis = this.formatDateForQuery(this.tarih2);

      const kriterler = {
        metin1: baslangic,
        metin2: bitis,
        queryKey: "UretimEvrakSatirlariniGetirTarihli"
      };

      await this.$http
        .post("v1/Dynamic/GetQueryReplaceData", kriterler)
        .then(response => {
          this.$vs.loading.close();
          if (response.status === 200) {
            const satirlar = JSON.parse(response.data.data.dataJson);
            if (satirlar && satirlar.length > 0) {
              this.uretimEvrakSatirlariSource = new DataSource({
                store: new ArrayStore({
                  data: satirlar
                })
              });
              this.uretimEvrakSatirlariSource.reload();
              this.$nextTick(() => this.updateGridHeight());
            } else {
              this.$vs.notify({
                title: "Uyarı",
                text: "Veri bulunamadı.",
                color: "orange",
                position: "top-center"
              });
            }
          }
        })
        .catch(error => {
          this.$vs.loading.close();
          this.$vs.notify({
            title: "Hata",
            text: error.response && error.response.data && error.response.data.Message
              ? error.response.data.Message
              : "Bir hata oluştu.",
            color: "red",
            position: "top-center"
          });
        });
    },
    async EvragiYukle(data) {
      const evrakno = data.data.EVRAKNO;
      if (!evrakno) {
        this.$vs.notify({
          title: "Uyarı",
          text: "Evrak numarası bulunamadı.",
          color: "orange",
          position: "top-center"
        });
        return;
        } 
        const tabs = this.$store.getters["platformSettingsStore/getTabs"];
        console.log("tabs", tabs);
        this.$store
        .dispatch("platformSettingsStore/tabFind", "ÜretimFişi")
        .then((tabIndex) => {
          emitter.emit("EvragiYukleSTOK20", evrakno);
          emitter.emit("SayfaDegis", tabIndex);
        });
    }
  },
  mounted() {
    setupContentAreaHeight(this, "gridWrapper", "gridHeight");
    this.$nextTick(() => this.updateGridHeight());
  },
  beforeDestroy() {
    teardownContentAreaHeight(this);
  },
};
</script>

<style>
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
</style>