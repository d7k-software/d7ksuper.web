<template>
  <div>
    <vx-card class="mt-base">
      <b-tabs horizontal class="flex-tab-row">
        <b-tab title="Kaydedilen Hatalar" active title-item-class="mytab">
          <div class="vx-row">
            <div class="vx-col w-full lg:w-10/12"></div>
            <div class="vx-col w-full lg:w-2/12">
              <vs-button class="w-full mt-2" color="success" @click="getExps()">
                Listele
              </vs-button>
            </div>
          </div>
          <div class="vx-row mt-2">
            <div class="vx-col w-full">
              <DxDataGrid
                :data-source="hatalar"
                :remote-operations="false"
                column-resizing-mode="widget"
                :column-min-width="50"
                :allow-column-reordering="true"
                :allow-column-resizing="true"
                :row-alternation-enabled="true"
                :show-borders="true"
              >
                <DxFilterRow :visible="true" />
                <DxFilterPanel :visible="true" />
                <DxFilterBuilderPopup :position="filterBuilderPopupPosition" />
                <DxHeaderFilter :visible="true" />

                <DxColumn
                  data-field="id"
                  caption="ID"
                  data-type="number"
                  :width="60"
                />
                <DxColumn
                  data-field="logTime"
                  caption="Log Zamanı"
                  sort-order="desc"
                  data-type="datetime"
                  :width="170"
                />
                <DxColumn data-field="build" caption="Build" :width="90" />
                <DxColumn
                  data-field="versiyon"
                  caption="Versiyon"
                  :width="90"
                />
                <DxColumn
                  data-field="customer.caption"
                  caption="Müşteri"
                  :width="200"
                />
                <DxColumn
                  data-field="customerId"
                  caption="Müşteri ID"
                  data-type="number"
                  :width="100"
                />
                <DxColumn
                  data-field="company.companyKey"
                  caption="Firma Anahtarı"
                  :width="150"
                />
                <DxColumn
                  data-field="user.email"
                  caption="Kullanıcı E-posta"
                  :width="200"
                />
                <DxColumn data-field="page" caption="Sayfa" :width="120" />
                <DxColumn
                  data-field="pageMethod"
                  caption="Sayfa Metodu"
                  :width="150"
                />
                <DxColumn
                  data-field="exception"
                  caption="Hata Mesajı"
                  data-type="string"
                  :width="400"
                />

                <DxColumn
                  data-field="platform.platformKey"
                  caption="Platform"
                  :width="200"
                />

                <DxGroupPanel :visible="true" />
                <DxSearchPanel
                  :visible="true"
                  :highlight-case-sensitive="true"
                />
                <DxGrouping :auto-expand-all="true" />
                <DxPager
                  :allowed-page-sizes="pageSizes"
                  :show-page-size-selector="true"
                />
                <DxPaging :page-size="20" />
              </DxDataGrid>
            </div>
          </div>
        </b-tab>
        <b-tab title="Global Hatalar">
          <div class="vx-row">
            <div class="vx-col w-full lg:w-10/12"></div>
            <div class="vx-col w-full lg:w-2/12">
              <vs-button class="w-full mt-2" color="success" @click="getLogs()">
                Listele
              </vs-button>
            </div>
          </div>
          <div class="vx-row mt-2">
            <div class="vx-col w-full">
              <DxDataGrid
                :data-source="logs"
                :remote-operations="false"
                column-resizing-mode="widget"
                :column-min-width="50"
                :allow-column-reordering="true"
                :allow-column-resizing="true"
                :row-alternation-enabled="true"
                :show-borders="true"
              >
                <DxFilterRow :visible="true" />
                <DxFilterPanel :visible="true" />
                <DxFilterBuilderPopup :position="filterBuilderPopupPosition" />
                <DxHeaderFilter :visible="true" />
                <DxColumn data-field="id" caption="ID" :width="60" />
                <DxColumn
                  data-field="createdAt"
                  caption="Oluşturulma Tarihi"
                  data-type="datetime"
                  sort-order="desc"
                  :width="180"
                />
                <DxColumn
                  data-field="method"
                  caption="HTTP Metodu"
                  :width="100"
                />
                <DxColumn
                  data-field="path"
                  caption="İstek Adresi"
                  :width="300"
                />
                <DxColumn
                  data-field="query"
                  caption="Query Parametreleri"
                  :width="200"
                />
                <DxColumn
                  data-field="body"
                  caption="Body (İçerik)"
                  :width="250"
                />
                <DxColumn
                  data-field="headers"
                  caption="Header Bilgisi"
                  :width="400"
                />
                <DxColumn
                  data-field="user"
                  caption="Kullanıcı Adı"
                  :width="130"
                />
                <DxColumn data-field="ip" caption="IP Adresi" :width="140" />
                <DxColumn
                  data-field="message"
                  caption="Hata Mesajı"
                  :width="400"
                />
                <DxColumn
                  data-field="stackTrace"
                  caption="Hata Detayı"
                  :width="600"
                />

                <DxGroupPanel :visible="true" />
                <DxSearchPanel
                  :visible="true"
                  :highlight-case-sensitive="true"
                />
                <DxGrouping :auto-expand-all="true" />
                <DxPager
                  :allowed-page-sizes="pageSizes"
                  :show-page-size-selector="true"
                />
                <DxPaging :page-size="20" />
              </DxDataGrid>
            </div>
          </div>
        </b-tab>
      </b-tabs>
    </vx-card>
  </div>
</template>

<script>
import {
  DxDataGrid,
  DxColumn,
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
} from "devextreme-vue/data-grid";

export default {
  components: {
    DxDataGrid,
    DxColumn,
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
  },
  data() {
    return {
      logs: [],
      hatalar: [],
      isNavOpen: false,
      newsData: [],
      wasSidebarOpen: null,
      pageSizes: [20, 50, 200, 500],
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
      title: "Home",
    };
  },
  created() {
    this.getExps();
  },
  methods: {
    async getExps() {
      this.$vs.loading();
      this.hatalar = [];
      await this.$http
        .get("v2/HataLog")
        .then((resX) => {
          this.$vs.loading.close();
          this.hatalar = resX.data;
        })
        .catch((er) => {
          this.$vs.loading.close();
          this.$vs.notify({
            title: "Hata",
            text: er.response.data.Message,
            color: "red",
            position: "top-center",
          });
        });
    },
    async getLogs() {
      this.$vs.loading();
      this.logs = [];
      await this.$http
        .get("v2/HataLog/ExLogs")
        .then((resX) => {
          this.$vs.loading.close();
          this.logs = resX.data;
        })
        .catch((er) => {
          this.$vs.loading.close();
          this.$vs.notify({
            title: "Hata",
            text: er.response.data.Message,
            color: "red",
            position: "top-center",
          });
        });
    },
  },
};
</script>
