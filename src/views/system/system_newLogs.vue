<template>
  <div id="profile-page">
    <vx-card class="mt-base">
      <div class="vx-row">
        <div class="vx-col lg:w-1/12">
          <datepicker
            v-model="Tarihi"
            :format="format"
            monday-first
            weekStart="0"
          ></datepicker>
        </div>
        <div class="vx-col lg:w-2/12">
          <vs-button class="w-full" color="danger" @click="getMenuCompany()"
            >Firma Bazlı Menü Kullanım</vs-button
          >
        </div>
        <div class="vx-col lg:w-2/12">
          <vs-button class="w-full" color="warning" @click="getMenu()"
            >Menü Bazlı Kullanım</vs-button
          >
        </div>
        <div class="vx-col lg:w-2/12"></div>

        <div class="vx-col lg:w-1/12">
          <datepicker
            v-model="baslangicTarihi"
            :format="format"
            monday-first
            weekStart="0"
          ></datepicker>
        </div>
        <div class="vx-col lg:w-2/12">
          <vs-button class="w-full" color="success" @click="getData()"
            >Tarih Bazlı Listele</vs-button
          >
        </div>
        <div class="vx-col lg:w-2/12">
          <vs-button class="w-full" @click="getList()">Tümünü Getir</vs-button>
        </div>
      </div>
      <div class="vx-row" style="margin-top: 10px">
        <div class="vx-col w-full">
          <DxDataGrid
            :data-source="dataSource"
            :remote-operations="false"
            :allow-column-resizing="true"
            :allow-column-reordering="true"
            column-resizing-mode="widget"
            :row-alternation-enabled="true"
            :column-min-width="50"
            :show-borders="true"
            height="700px"
          >
            <DxExport :enabled="true" :allow-export-selected-data="true" />
            <DxFilterRow :visible="true" />
            <DxFilterPanel :visible="true" />
            <DxFilterBuilderPopup :position="filterBuilderPopupPosition" />
            <DxHeaderFilter :visible="true" />
            <DxColumn
              data-field="id"
              caption="Id"
              align="center"
              :width="50"
              :visible="false"
            />
            <DxColumn data-field="musteri" caption="Müşteri" :width="200" />
            <DxColumn data-field="firma" caption="Firma" :width="200" />

            <DxColumn data-field="platform" caption="Platform" :width="200" />
            <DxColumn data-field="menu" caption="Menü" :width="200" />
            <DxColumn data-field="miktar" caption="Miktar" :width="200" />
            <DxColumn data-field="ipAdres" caption="Ip Adres" :width="120" />
            <DxColumn data-field="kullanıcı" caption="Kullanıcı" :width="200" />

            <DxColumn data-field="email" caption="Email" />
            <DxColumn
              data-field="zaman"
              caption="Zaman"
              :width="200"
              format="dd/MM/yyyy - hh:mm"
              data-type="date"
            />

            <DxGroupPanel :visible="true" />
            <DxSearchPanel :visible="true" :highlight-case-sensitive="true" />
            <DxGrouping :auto-expand-all="true" />
            <DxPager
              :allowed-page-sizes="pageSizes"
              :show-page-size-selector="true"
            />
            <DxPaging :page-size="100" />
          </DxDataGrid>
        </div>
      </div>
    </vx-card>
  </div>
</template>

<script>
import vSelect from "vue-select";
import {
  DxDataGrid,
  DxColumn,
  DxGrouping,
  DxGroupPanel,
  DxPager,
  DxPaging,
  DxColumnFixing,
  DxSearchPanel,
  DxHeaderFilter,
  DxFilterRow,
  DxFilterPanel,
  DxFilterBuilderPopup,
  DxScrolling,
  DxExport,
} from "devextreme-vue/data-grid";
import notify from "devextreme/ui/notify";
import moment from "moment";
import DataSource from "devextreme/data/data_source";
import ArrayStore from "devextreme/data/array_store";
import Datepicker from "vuejs-datepicker";
import axios from "axios";
import * as lang from "vuejs-datepicker/src/locale";
export default {
  components: {
    DxDataGrid,
    DxColumn,
    DxColumnFixing,
    DxGrouping,
    DxGroupPanel,
    DxPager,
    DxPaging,
    DxSearchPanel,
    DxHeaderFilter,
    DxFilterRow,
    DxFilterPanel,
    DxFilterBuilderPopup,
    DxScrolling,
    "v-select": vSelect,
    DataSource,
    ArrayStore,
    axios,
    moment,
    Datepicker,
    DxExport,
  },
  data() {
    return {
      languages: lang,
      format: "dd/MM/yyyy",
      baslangicTarihi: new Date(),
      Tarihi: new Date(),
      hareketler: [],
      dataSource: new DataSource({
        store: new ArrayStore({
          data: null,
          key: "ID",
        }),
      }),
      pageSizes: [50, 100, 200, 500],
      filterBuilderPopupPosition: {
        of: window,
        at: "top",
        my: "top",
        offset: { y: 10 },
      },
    };
  },
  metaInfo() {
    return {
      title: "Sorgu İşlemleri",
    };
  },
  methods: {
    async getData() {
      this.dataSource = new DataSource({
        store: new ArrayStore({
          data: null,
          key: "ID",
        }),
      });
      var date = moment(this.baslangicTarihi).format("YYYY/MM/DD");

      var datetime = date + "T00:00:00.000Z";
      this.$vs.loading();
      axios
        .post(
          "https://dev-api.d7ksuper.com/api/Hareket/TimeList?oncesi=" + datetime
        )
        .then((response) => {
          var satirlar = response.data;
          // console.log(satirlar);
          satirlar.forEach((or) => {
            this.dataSource
              .store()
              .insert(or)
              .then(() => this.dataSource.reload());
          });

          this.$vs.loading.close();
        })
        .catch((error) => {
          // console.log(error);
        });
    },
    async getList() {
      this.$vs.loading();
      this.dataSource = new DataSource({
        store: new ArrayStore({
          data: null,
          key: "ID",
        }),
      });

      axios
        .get("https://dev-api.d7ksuper.com/api/Hareket")
        .then((response) => {
          var satirlar = response.data;
          satirlar.forEach((or) => {
            this.dataSource
              .store()
              .insert(or)
              .then(() => this.dataSource.reload());
          });

          this.$vs.loading.close();
        })
        .catch((error) => {
          //  console.log(error);
        });
    },
    async getMenu() {
      this.$vs.loading();
      this.dataSource = new DataSource({
        store: new ArrayStore({
          data: null,
          key: "ID",
        }),
      });

      axios
        .get(
          " https://dev-api.d7ksuper.com/api/Hareket/MenuBazliEnCokKullanilan?platform=Hepsi&size=9999"
        )
        .then((response) => {
          var satirlar = response.data;
          satirlar.forEach((or) => {
            this.dataSource
              .store()
              .insert(or)
              .then(() => this.dataSource.reload());
          });

          this.$vs.loading.close();
        })
        .catch((error) => {
          //  console.log(error);
        });
    },
    async getMenuCompany() {
      this.dataSource = new DataSource({
        store: new ArrayStore({
          data: null,
          key: "ID",
        }),
      });
      var date = moment(this.Tarihi).format("YYYY/MM/DD");
      var datetime = date + "T00:00:00.000Z";
      this.$vs.loading();
      axios
        .get(
          " https://dev-api.d7ksuper.com/api/Hareket/FirmaMenuBazliEnCokKullanilan?oncesi=" +
            datetime
        )
        .then((response) => {
          var satirlar = response.data;
          satirlar.forEach((or) => {
            this.dataSource
              .store()
              .insert(or)
              .then(() => this.dataSource.reload());
          });

          this.$vs.loading.close();
        })
        .catch((error) => {
          //  console.log(error);
        });
    },
  },

  mounted() {},
};
</script>
<style lang="scss">
@import "@/assets/scss/vuexy/components/vxTimeline.scss";
</style>
