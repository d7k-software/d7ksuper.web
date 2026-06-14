<template>
  <div class="m-0 p-0 evraklari-ac-field">
    <label class="kriter-label">Evrak No</label>
    <div class="kriter-input-wrap kriter-input-wrap--append">
      <vx-input-group class="mb-0" lebel="Evrak No">
        <vs-input
          title="URL"
          v-model="evrakNo"
          disabled
          class="w-full kriter-input"
        />

        <template slot="append">
          <div class="append-text bg-primary" @click="handleButtonClick">
            <span>Seç</span>
          </div>
        </template>
      </vx-input-group>
    </div>

    <vs-popup class="holamundo" title="Evraklar" :active.sync="evraklarPopup" style="z-index: 1000 !important" fullscreen>
      <div class="vx-row">
        <div class="vx-col w-full">
          <DxDataGrid
            :data-source="dataSource"
            :show-row-lines="true"
            :show-borders="true"
            :column-auto-width="true"
            :word-wrap-enabled="true"
            :row-alternation-enabled="true"
            :allow-column-reordering="true"
            :allow-column-resizing="true"
            :remote-operations="false"
            height="75vh"
            :column-min-width="100" 
            style="z-index: 10000 !important"
          >
            <DxPager
              :show-page-size-selector="true"
              :allowed-page-sizes="pageSizes"
              :show-info="true"
            />

            <DxExport :enabled="true" :allow-export-selected-data="true" />
            <DxPaging :enabled="true" />
            <DxColumnFixing :enabled="true" />
            <DxFilterPanel :visible="false" style="z-index: 10 !important" />
            <DxColumnChooser :enabled="true" />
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
            <!-- <DxColumn data-field="ID" caption="ID" :visible="false" />
            <DxColumn
              data-field="EVRAKNO"
              caption="Evrak No"
              alignment="left"
              :allow-editing="false"
            />
            <DxColumn data-field="KOD" caption="Ürün Kodu" alignment="left" :allow-editing="false" />
            <DxColumn data-field="AD" caption="Ürün Adı" alignment="left" :allow-editing="false" />
            <DxColumn
              data-field="ACIKLAMA"
              caption="Açıklama"
              alignment="left"
              :allow-editing="false"
            />
            <DxColumn
              :width="120"
              data-field="MIKTAR"
              caption="Miktar"
              alignment="right"
              format="#,##0.###"
              data-type="number"
              :allow-editing="false"
            ></DxColumn>-->
            <DxColumn
              v-for="column in columns"
              :key="column.dataField"
              :dataField="column.dataField"
              :caption="column.caption"
            />
            <DxColumn
              width="120px"
              caption="işlemler"
              :allow-editing="false"
              cell-template="islem"
              :fixed="true"
              fixedPosition="right"
            />

            <template #islem="{ data }">
              <div class="vx-row" style="margin: auto; width: 120px; float: left">
                <vx-tooltip
                  text="Ürün Bilgileri"
                  style="margin-left: 5px; margin-right: 5px;z-index:1000 !important"
                >
                  <vs-button
                    radius
                    size="small"
                    color="success"
                    @click="evrakiAc(data)"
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
    </vs-popup>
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
  DxColumnChooser,
  DxPager,
  DxPaging,
  DxEditing,
  DxStateStoring
} from "devextreme-vue/data-grid";
import "vue-form-wizard/dist/vue-form-wizard.min.css";
import "flatpickr/dist/flatpickr.css";
import "vue2-datepicker/index.css";
import DataSource from "devextreme/data/data_source";
import ArrayStore from "devextreme/data/array_store";
import notify from "devextreme/ui/notify";
var emitter = require("tiny-emitter/instance");
import CustomStore from "devextreme/data/custom_store";
export default {
  props: ["evrakNo", "module", "comp"],
  components: {
    DxDataGrid,
    DxColumn,
    DxExport,
    DxGroupPanel,
    DxGrouping,
    DxFilterRow,
    DxColumnFixing,
    DxHeaderFilter,
    DxFilterPanel,
    DxColumnChooser,
    DxPager,
    DxPaging,
    DxEditing,
    DxStateStoring,
    CustomStore
  },
  data() {
    return {
      pageSizes: [50, 100, 200, 500],
      columns: [],
      dataSource: [],
      evraklarPopup: false
    };
  },
  methods: {
    async handleButtonClick() {
      this.$vs.loading();
      if (this.module == "" || this.module == null) {
        notify("Modül bilgisi boş..!");
        return;
      }

      this.evraklarPopup = true;
      this.dataSource = [];

      this.kriterler1 = {
        queryKey: "GetEvraklar" + this.module
      };
      await this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then(response => {
          this.$vs.loading.close();
          if (response.status == 200) {
            var satirlar = JSON.parse(response.data.data.dataJson);
            // Dinamik kolonları ayarlayın
            if (satirlar.length > 0) {
              const sampleData = satirlar[0];
              this.columns = Object.keys(sampleData).map(key => {
                return { dataField: key, caption: this.formatHeader(key) };
              });
            }

            this.dataSource = satirlar;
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
      // GetEvraklar sorgu
    },
    formatHeader(key) {
      // Kolon başlıklarını formatlamak için burayı kullanabilirsiniz
      return key.charAt(0).toUpperCase() + key.slice(1);
    },
    async evrakiAc(data) {
      var evrakno = data.data.EVRAKNO;
      if (this.module == "BOMU01E") {
        emitter.emit("EvragiYukleBomu01", evrakno);
      }
      if (this.module == "ZU_MALZTAL10E") {
        emitter.emit("EvragiYukleZU_MALZTAL10E", evrakno);
      }
      if (this.module == "QVAL10E") {
        emitter.emit("EvragiYukleQVAL10E", evrakno);
      }
      if (this.module == "GECOUSE") {
        emitter.emit("EvragiYukleGECOUSE", evrakno);
      }
      if (this.module == "MMPS10E") {
        emitter.emit("EvragiYukleMMPS10E", evrakno);
      }

      this.evraklarPopup = false;
    }
  }
};
</script>

<style scoped>
.with-button {
  display: flex;
  align-items: center;
}
.with-button .vs-input__content {
  flex: 1;
}
</style>