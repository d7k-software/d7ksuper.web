<template>
  <div>
    <div class="vx-row w-full">
      <div class="vx-col w-full lg:w-2/12">
        <vs-input
          class="w-full"
          label="Evrak No"
          disabled
          v-model="seciliSevkEmri.EVRAKNO"
        />
      </div>
      <div class="vx-col w-full lg:w-2/12">
        <vs-input
          class="w-full"
          label="Tarih"
          disabled
          v-model="seciliSevkEmri.TARIH"
        />
      </div>

      <div class="vx-col w-full lg:w-4/12"></div>
      <div class="vx-col w-full lg:w-2/12 mt-6">
        <vs-button
          class="w-full"
          color="danger"
          @click="temizle()"
          icon-pack="feather"
          icon="icon-trash"
          >Temizle
        </vs-button>
      </div>
      <div class="vx-col w-full lg:w-2/12 mt-6">
        <vs-button
          class="w-full"
          @click="selectList()"
          icon-pack="feather"
          icon="icon-list"
          >Sevk Emirleri
        </vs-button>
      </div>
    </div>
    <div class="vx-row w-full">
      <div class="vx-col w-full lg:w-9/12">
        <vs-input
          class="w-full"
          label="Açıklama"
          disabled
          v-model="seciliSevkEmri.ACIKLAMA"
        />
      </div>
      <div class="vx-col w-full lg:w-3/12">
        <vs-input
          class="w-full"
          label="Oluşturan"
          disabled
          v-model="seciliSevkEmri.OLUSTURAN"
        />
      </div>
    </div>
    <div class="vx-row w-full mt-6">
      <div class="vx-col w-full">
        <DxDataGrid
          :data-source="dataSourceRows"
          height="67vh"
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
          <DxFilterRow :visible="true" />
          <DxColumnFixing :enabled="false" />
          <DxGroupPanel :visible="false" />
          <DxHeaderFilter :visible="true" />
          <DxGrouping :auto-expand-all="false" />

          <DxEditing :allow-adding="false" mode="widget" />
          <DxColumn
            :width="180"
            data-field="KOD"
            caption="Kod"
            :allow-editing="false"
          />
          <DxColumn data-field="AD" caption="Ad" :allow-editing="false" />
          <DxColumn
            :width="140"
            data-field="SF_MIKTAR"
            caption="Miktar"
            alignment="right"
            format="#,##0.###"
            dataType="number"
          />
          <DxColumn
            :width="180"
            data-field="BIRIM"
            caption="Birim"
            :allow-editing="false"
          />

          <DxColumn
            width="120px"
            caption="işlemler"
            :allow-editing="false"
            cell-template="islem"
            fixedPosition="right"
          />

          <template #islem="{ data }">
            <div class="vx-row">
              <div class="vx-col w-full lg:w-6/12"></div>
              <div class="vx-col w-full lg:w-6/12">
                <vx-tooltip text="Satır Sil">
                  <vs-button
                    radius
                    size="small"
                    color="danger"
                    type="filled"
                    icon-pack="feather"
                    icon="icon-trash"
                  ></vs-button>
                </vx-tooltip>
              </div>
            </div>
          </template>
        </DxDataGrid>
      </div>
    </div>

    <vs-popup
      fullscreen
      class="holamundo"
      title="Sevk Emirleri"
      :active.sync="sevkPopup"
      style="z-index: 9 !important"
    >
      <div class="vx-row w-full mt-6">
        <div class="vx-col w-full">
          <DxDataGrid
            :data-source="dataSource"
            height="67vh"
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
            z-index="20 !important"
          >
            <DxPaging :page-size="20" />
            <DxPager
              :visible="true"
              :allowed-page-sizes="pageSizes"
              display-mode="full"
              :show-page-size-selector="true"
              :show-info="true"
              :show-navigation-buttons="true"
            />
            <DxFilterRow :visible="true" />
            <DxColumnFixing :enabled="false" />
            <DxGroupPanel :visible="false" />
            <DxHeaderFilter :visible="true" />
            <DxGrouping :auto-expand-all="false" />

            <DxEditing :allow-adding="false" mode="widget" />

            <DxColumn
              data-field="EVRAKNO"
              caption="Evrak No"
              :allow-editing="false"
            />
            <DxColumn
              data-field="TARIH"
              caption="Tarih"
              :allow-editing="false"
            />
            <DxColumn
              data-field="ACIKLAMA"
              caption="Açıklama"
              :allow-editing="false"
            />
            <DxColumn
              data-field="OLUSTURAN"
              caption="Oluşturan"
              :allow-editing="false"
            />

            <DxColumn
              width="120px"
              caption="işlemler"
              :allow-editing="false"
              cell-template="islem"
              fixedPosition="right"
            />

            <template #islem="{ data }">
              <div class="vx-row">
                <div class="vx-col w-full lg:w-6/12"></div>
                <div class="vx-col w-full lg:w-6/12">
                  <vx-tooltip text="Evrak Aç">
                    <vs-button
                      radius
                      size="small"
                      color="success"
                      type="filled"
                      icon-pack="feather"
                      icon="icon-send"
                      @click="selectedSevk(data.data)"
                    ></vs-button>
                  </vx-tooltip>
                </div>
              </div>
            </template>
          </DxDataGrid>
        </div>
      </div>
    </vs-popup>
  </div>
</template>

<script>
import DxDateBox from "devextreme-vue/date-box";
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
  DxPopup,
} from "devextreme-vue/data-grid";
import moment from "moment";
import notify from "devextreme/ui/notify";
import DataSource from "devextreme/data/data_source";
import ArrayStore from "devextreme/data/array_store";
import vSelect from "vue-select";
export default {
  components: {
    DxDateBox,
    DxPopup,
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
    moment,
    notify,
    DataSource,
    ArrayStore,
    vSelect,
  },
  data() {
    return {
      pageSizes: [20, 40, 100, 200],
      dataSource: new DataSource({
        store: new ArrayStore({
          data: null,
          key: "ID",
        }),
      }),
      dataSourceRows: new DataSource({
        store: new ArrayStore({
          data: null,
          key: "ID",
        }),
      }),
      sevkPopup: false,
      seciliSevkEmri: {
        ACIKLAMA: "",
        EVRAKNO: "",
        OLUSTURAN: "",
        TARIH: "",
      },
    };
  },
  created() {
    //this.selectList();
  },
  methods: {
    async selectedSevk(satir) {
      this.dataSourceRows = new DataSource({
        store: new ArrayStore({
          data: null,
          key: "ID",
        }),
      });

      this.kriterler1 = {
        metin1: satir.EVRAKNO,
        queryKey: "OlusturulmusSevkEmirleriniSatirlariniGetir2",
      };
      await this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then((response) => {
          if (response.status == 200) {
            var satirlar = JSON.parse(response.data.data.dataJson);
            this.seciliSevkEmri = {
              ACIKLAMA: satir.ACIKLAMA,
              EVRAKNO: satir.EVRAKNO,
              OLUSTURAN: satir.OLUSTURAN,
              TARIH: satir.TARIH,
            };
            console.log(satir);
            satirlar.forEach((or) => {
              this.dataSourceRows
                .store()
                .insert(or)
                .then(() => this.dataSourceRows.reload());
            });
            this.sevkPopup = false;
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
    async selectList() {
      this.dataSource = new DataSource({
        store: new ArrayStore({
          data: null,
          key: "ID",
        }),
      });
      this.kriterler1 = {
        queryKey: "OlusturulmusSevkEmirleriniGetir2",
      };
      await this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then((response) => {
          if (response.status == 200) {
            var satirlar = JSON.parse(response.data.data.dataJson);
            satirlar.forEach((or) => {
              this.dataSource
                .store()
                .insert(or)
                .then(() => this.dataSource.reload());
            });
            this.sevkPopup = true;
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
    temizle() {
      this.seciliSevkEmri = {
        ACIKLAMA: "",
        EVRAKNO: "",
        OLUSTURAN: "",
        TARIH: "",
      };
      this.dataSource = new DataSource({
        store: new ArrayStore({
          data: null,
          key: "ID",
        }),
      });
      this.dataSourceRows = new DataSource({
        store: new ArrayStore({
          data: null,
          key: "ID",
        }),
      });
    },
  },
};
</script>

<style></style>
