<template>
  <div class>
    <div class="vx-row">
      <div class="vx-col w-full lg:w-4/12"></div>
      <div class="vx-col w-full lg:w-2/12">
        <v-select
          label="AD"
          :filterable="false"
          :options="jobs"
          v-model="selectedJob"
          @search="jobSearch"
        >
          <template slot="no-options">İş Emri Ara</template>
          <template slot="option" slot-scope="option">
            <div class="d-center">{{ option["JOBNO"] }}</div>
          </template>
          <template slot="selected-option" slot-scope="option">
            <div class="selected d-center">{{ option["JOBNO"] }}</div>
          </template>
        </v-select>
      </div>
      <div class="vx-col w-full lg:w-4/12"></div>
      <div class="vx-col w-full lg:w-2/12" style="float: right !important">
        <vs-button
          color="success"
          class="w-full"
          icon-pack="feather"
          icon="icon-refresh-ccw"
          @click="Listele()"
          >Getir
        </vs-button>
      </div>
    </div>

    <div class="vx-row mt-2">
      <div class="vx-col w-full">
        <DxDataGrid
          :data-source="dataSource"
          height="65vh"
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
            mode="cell"
          />

          <DxColumn
            data-field="KOD"
            caption="Stok Kodu"
            :allow-editing="false"
          />
          <DxColumn data-field="AD" caption="Stok Adı" :allow-editing="false" />

          <DxColumn
            data-field="IHTIYAC_MIKTAR"
            caption="İht. Mik."
            data-type="number"
            format="#,##0.##"
            :allow-editing="false"
          />
          <DxColumn
            data-field="GERCEKLESEN_URETIME_IHTIYAC_MIKTAR"
            caption="Ger. iht. Mik."
            data-type="number"
            format="#,##0.##"
            :allow-editing="false"
          />
          <DxColumn data-field="BIRIM" caption="Birim" :allow-editing="false" />
          <DxColumn data-field="DURUM" caption="Durum" :allow-editing="false" />
          <DxColumn
            data-field="ACIKLAMA"
            caption="Açıklama"
            :allow-editing="false"
          />
          <DxColumn
            :width="120"
            :fixed="true"
            fixedPosition="right"
            caption="İşlemler"
            alignment="right"
            cell-template="duzenleSatir"
          />
          <template #duzenleSatir="{ data }">
            <div class="vx-row" style="margin: auto; width: 120px; float: left">
              <vx-tooltip
                text="Detay"
                style="margin-left: 5px; margin-right: 5px"
              >
                <vs-button
                  size="small"
                  color="danger"
                  @click="detay(data.data)"
                  icon-pack="feather"
                  icon="icon-search"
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
  DxSummary,
  DxTotalItem,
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
  DxPaging,
  DxScrolling,
  DxEditing,
  DxFormat,
  DxLookup,
  DxToolbar,
  DxItem,
} from "devextreme-vue/data-grid";
import moment from "moment";
import DataSource from "devextreme/data/data_source";
import ArrayStore from "devextreme/data/array_store";
import vSelect from "vue-select";

export default {
  props: ["url", "comp"],

  components: {
    DxDataGrid,
    DxColumn,
    DxSummary,
    DxTotalItem,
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
    DxPaging,
    DxScrolling,
    DxEditing,
    DxFormat,
    DxLookup,
    DxToolbar,
    DxItem,
    vSelect,
    moment,
  },
  data() {
    return {
      pageSizes: [50, 100, 200, 500],
      dataSource: new DataSource({
        store: new ArrayStore({
          data: null,
          key: "ID",
        }),
      }),

      jobs: [],
      selectedJob: "",
    };
  },

  methods: {
    async detay(row) {
      console.log(row);
    },
    async Listele() {
      this.dataSource = new DataSource({
        store: new ArrayStore({
          data: null,
          key: "ID",
        }),
      });

      this.$vs.loading();

      this.kriterler1 = {
        metin1: "U.50101.025 - 0001",
        queryKey: "IsEmriFazlaTuketimSatirlarGetir",
      };

      await this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then(async (response) => {
          if (response.status == 200) {
            this.$vs.notify({
              color: "success",
              title: "Başarılı",
              text: "İşlem Başarılı",
            });

            var satirlar = JSON.parse(response.data.data.dataJson);

            satirlar.forEach((or) => {
              this.dataSource
                .store()
                .insert(or)
                .then(() => this.dataSource.reload());
            });
            console.log(satirlar);

            this.$vs.loading.close();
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

    jobSearch(search, loading) {
      if (search.length >= 4) {
        loading(true);
        this.filterSearch(loading, search, this);
      }
    },
    filterSearch(loading, search, vm) {
      this.kriterler1 = {
        metin1: search,
        queryKey: "CarikodAdSourceLogo",
      };
      this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then((res) => {
          vm.jobs = JSON.parse(res.data.data.dataJson);
          loading(false);
        });
    },
  },
  created() {},
};
</script>

<style lang="scss">
@import "@/assets/scss/vuexy/pages/profile.scss";
</style>
