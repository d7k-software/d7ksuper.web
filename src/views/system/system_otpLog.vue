<template>
  <div id="profile-page">
    <!-- COL AREA -->
    <div class="vx-row">
      <!-- COL 2 -->
      <div class="vx-col w-full">
        <vx-card class="mt-base">
          <div class="mb-4 flex justify-end">
            <vs-button
              @click="getData"
              icon-pack="feather"
              icon="icon-refresh-cw"
              class="ml-2"
            >
              Listele
            </vs-button>
          </div>
          <DxDataGrid
            :data-source="logs"
            :remote-operations="false"
            :allow-column-reordering="true"
            column-resizing-mode="widget"
            :column-min-width="50"
            :allow-column-resizing="true"
            :row-alternation-enabled="true"
            :show-borders="true"
            height="67vh"
          >

            <DxFilterRow :visible="true" />
            <DxFilterPanel :visible="true" />
            <DxFilterBuilderPopup :position="filterBuilderPopupPosition" />
            <DxHeaderFilter :visible="true" />
            <DxColumn
              data-field="createdDate"
              caption="Oluşturma Tarihi"
              sort-order="desc"
              data-type="datetime"
            />
            <DxColumn data-field="userName" caption="Firma Adı" />
            <DxColumn data-field="customerName" caption="Kullanıcı Adı" />
            <DxColumn data-field="type" caption="Mail Adresi" />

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
import { baseURL } from "../../productionStatus";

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
        .get(`${baseURL}v1/Account/GetOtpLogs`, {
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
          //  console.log(error);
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
        break;
      case "d7ksuper@shaesk.com":
        break;
      default:
        window.location.href = "/";
        this.$vs.loading.close();
        return;
    }
    this.wasSidebarOpen = this.$store.state.reduceButton;
    this.$store.commit("TOGGLE_REDUCE_BUTTON", true);
    // Veriler artık Listele butonu ile yüklenecek
  },
  beforeDestroy() {
    if (!this.wasSidebarOpen) this.$store.commit("TOGGLE_REDUCE_BUTTON", false);
  },
};
</script>

 