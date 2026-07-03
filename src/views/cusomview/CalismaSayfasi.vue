<template>
  <div class="calisma-sayfasi">
    <div class="vx-row w-full">
      <div class="vx-col w-full lg:w-10/12">
        <h3 class="page-title">{{ pageTitle }}</h3>
      </div>
      <div class="vx-col w-full lg:w-2/12" style="margin-top: 8px">
        <vs-button class="w-full" color="primary" @click="runQuery">
          Sorguyu Çalıştır
        </vs-button>
      </div>
    </div>

    <div class="vx-row w-full" style="margin-top: 10px">
      <div class="vx-col w-full">
        <DxDataGrid
          :data-source="rows"
          height="65vh"
          :show-borders="true"
          :show-row-lines="true"
          :row-alternation-enabled="true"
          :allow-column-reordering="true"
          :allow-column-resizing="true"
          :column-auto-width="true"
          :remote-operations="false"
          :column-min-width="80"
        >
          <DxFilterRow :visible="true" />
          <DxSearchPanel :visible="true" />
          <DxPaging :enabled="true" />
          <DxPager
            :show-page-size-selector="true"
            :allowed-page-sizes="pageSizes"
            :show-info="true"
          />
          <DxColumn
            v-for="col in columns"
            :key="col"
            :data-field="col"
            :caption="col"
          />
        </DxDataGrid>
      </div>
    </div>

    <div class="vx-row w-full" style="margin-top: 16px" v-if="rawResponse">
      <div class="vx-col w-full">
        <vx-card title="Ham Response">
          <pre class="raw-response">{{ rawResponse }}</pre>
        </vx-card>
      </div>
    </div>
  </div>
</template>

<script>
import {
  DxDataGrid,
  DxColumn,
  DxPager,
  DxPaging,
  DxSearchPanel,
  DxFilterRow,
} from "devextreme-vue/data-grid";

export default {
  name: "CalismaSayfasi",
  props: {
    comp: {
      type: Object,
      default: null,
    },
  },
  components: {
    DxDataGrid,
    DxColumn,
    DxPager,
    DxPaging,
    DxSearchPanel,
    DxFilterRow,
  },
  data() {
    return {
      rows: [],
      columns: [],
      rawResponse: "",
      pageSizes: [50, 100, 200, 500],
      queryKey: "TestWarehouseGet",
    };
  },
  computed: {
    pageTitle() {
      return (this.comp && this.comp.name) || "Test Warehouse Get";
    },
  },
  mounted() {
    this.runQuery();
  },
  methods: {
    async runQuery() {
      this.$vs.loading();

      try {
        const response = await this.$http.post(
          "v1/Dynamic/GetQueryReplaceData",
          { queryKey: this.queryKey }
        );

        this.rawResponse = JSON.stringify(response.data, null, 2);

        if (response.status !== 200) {
          throw new Error("Sorgu çalıştırılamadı.");
        }

        if (response.data && response.data.succeeded === false) {
          throw new Error(
            (response.data && response.data.message) || "Sorgu başarısız."
          );
        }

        const payload = response.data && response.data.data;
        const dataJson = payload ? payload.dataJson : null;

        if (dataJson === null || dataJson === undefined || dataJson === "") {
          throw new Error("Sorgudan veri dönmedi.");
        }

        const parsed = JSON.parse(dataJson);
        const list = Array.isArray(parsed) ? parsed : [parsed];

        this.rows = list;
        this.columns = list.length > 0 ? Object.keys(list[0]) : [];

        this.$vs.notify({
          title: "Başarılı",
          text: list.length + " kayıt getirildi.",
          color: "success",
          position: "top-center",
        });
      } catch (error) {
        const errData =
          error && error.response && error.response.data
            ? error.response.data
            : null;
        const message =
          (errData && (errData.Message || errData.message)) ||
          (error && error.message) ||
          "Sorgu çalıştırılırken hata oluştu.";

        this.rows = [];
        this.columns = [];
        this.rawResponse = JSON.stringify(errData || { message: message }, null, 2);

        this.$vs.notify({
          title: "Hata",
          text: message,
          color: "danger",
          position: "top-center",
        });
      } finally {
        this.$vs.loading.close();
      }
    },
  },
};
</script>

<style scoped>
.calisma-sayfasi {
  padding: 12px;
}

.page-title {
  margin: 0;
  color: #1e293b;
}

.raw-response {
  margin: 0;
  padding: 12px;
  background: #f8fafc;
  border-radius: 8px;
  font-size: 12px;
  line-height: 1.5;
  max-height: 240px;
  overflow: auto;
  white-space: pre-wrap;
  word-break: break-word;
}
</style>
