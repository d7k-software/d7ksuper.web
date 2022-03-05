<template>
  <div id="profile-page">
    <!-- COL AREA -->
    <div class="vx-row">
      <!-- COL 2 -->
      <div class="vx-col w-full">
        <vx-card class="mt-base">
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
            <DxColumn
              data-field="createdDate"
              caption="Oluşturma Tarihi"
              data-type="datetime"
              sort-order="desc"
              :width="120"
            />
            <DxColumn
              data-field="companyName"
              caption="Firma Adı"
              :width="130"
            />
            <DxColumn
              data-field="fullName"
              caption="Kullanıcı Adı"
              :width="250"
            />
            <DxColumn data-field="mail" caption="Mail Adresi" :width="250" />
            <DxColumn data-field="platform" caption="Platform" :width="90" />
            <DxColumn data-field="description" caption="Açıklama" />
            <DxColumn data-field="env" caption="Ortam" :width="100" />
            <DxColumn data-field="event" caption="İşlem" />

            <DxGroupPanel :visible="true" />
            <DxSearchPanel :visible="true" :highlight-case-sensitive="true" />
            <DxGrouping :auto-expand-all="true" />
            <DxPager
              :allowed-page-sizes="pageSizes"
              :show-page-size-selector="true"
            />
            <DxPaging :page-size="100" />
          </DxDataGrid>
        </vx-card>
      </div>
    </div>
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
import axios from "axios";

export default {
  data() {
    return {
      logs: [],
      isNavOpen: false,
      newsData: [],
      wasSidebarOpen: null,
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
      title: "Home",
    };
  },
  methods: {
    async getData() {
      this.$vs.loading();
      var token = localStorage.getItem("UserToken");
      axios
        .get("https://admin.api.d7ksuper.com/api/Log/GetLogs", {
          headers: {
            Authorization: `Bearer ${token}`,
            ApiKey: "2120C63E-E82C-42C6-B222-820601C50647",
          },
        })
        .then((response) => {
          this.logs = response.data;
          this.$vs.loading.close();
        })
        .catch((error) => {
          console.log(error);
        });
    },
  },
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
  mounted() {
    const uData = JSON.parse(localStorage.getItem("UserData"));
    switch (uData.email) {
      case "becoca_25@hotmail.com":
        console.log("bec");
        break;
      case "d7ksuper@shaesk.com":
        console.log("sha");
        break;
      default:
        window.location.href = "/";
        $this.$vs.loading.close();
        return;
    }
    this.wasSidebarOpen = this.$store.state.reduceButton;
    this.$store.commit("TOGGLE_REDUCE_BUTTON", true);
    this.getData();
  },
  beforeDestroy() {
    if (!this.wasSidebarOpen) this.$store.commit("TOGGLE_REDUCE_BUTTON", false);
  },
};
</script>

<style lang="scss">
@import "@/assets/scss/vuexy/pages/profile.scss";
</style>
