<template>
  <div id="profile-page">
    <vx-card class="mt-base">
      <div class="vx-row">
        <div class="vx-col lg:w-1/12" style="margin-top: 19px">
          <vs-button color="danger" class="w-full" @click="temizle">
            Temizle
          </vs-button>
        </div>
        <div class="vx-col lg:w-4/12"></div>
        <div class="vx-col lg:w-3/12">
          <vs-select
            label="Firma"
            autocomplete
            class="w-full"
            v-model="selectedCustomer"
          >
            <vs-select-item
              :value="customer.companyKey"
              :text="
                customer.customer.caption +
                ' - ' +
                customer.caption +
                ' - DB: ' +
                customer.companyKey
              "
              v-for="(customer, index) in customers"
              :key="index"
            />
          </vs-select>
        </div>
        <div class="vx-col lg:w-3/12">
          <vs-input
            label="Arama"
            class="w-full"
            v-model="searchInput"
          ></vs-input>
        </div>
        <div class="vx-col lg:w-1/12 mt-6">
          <vs-button color="success" class="w-full mt-2" @click="listele">
            Listele
          </vs-button>
        </div>
      </div>
      <!-- COL AREA -->
      <div class="vx-row mt-3">
        <!-- COL 2 -->
        <div class="vx-col w-full"></div>
      </div>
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
import services from "../../adminServices";
import notify from "devextreme/ui/notify";

export default {
  data() {
    return {
      logs: [],
      isNavOpen: false,
      newsData: [],
      customers: [],
      selectedCustomer: "",
      wasSidebarOpen: null,
      pageSizes: [50, 100, 200, 500],
      filterBuilderPopupPosition: {
        of: window,
        at: "top",
        my: "top",
        offset: { y: 10 },
      },
      kopyaText: "",
      searchInput: "",
    };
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
    notify,
  },
  created() {
    this.getCustomers();
  },
  methods: {
    async listele() {},
    async temizle() {
      this.logs = [];
      this.searchInput = "";
      this.selectedCustomer = "";
    },
    async getCustomers() {
      this.customers = await services.get("Company/GetCompany", this);
      //console.log(this.customers);
    },
  },
};
</script>
