<template>
  <div id="profile-page">
    <vx-card class="mt-base">
      <div class="vx-row">
        <div class="vx-col lg:w-5/12"></div>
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
        <div class="vx-col lg:w-1/12" style="margin-top: 19px">
          <vs-button color="success" class="w-full" @click="listele"
            >Listele</vs-button
          >
        </div>
      </div>
      <!-- COL AREA -->
      <div class="vx-row" style="margin-top: 10px">
        <!-- COL 2 -->
        <div class="vx-col w-full">
          <DxDataGrid
            :data-source="logs"
            :word-wrap-enabled="true"
            :remote-operations="false"
            :allow-column-reordering="true"
            :allow-column-resizing="true"
            column-resizing-mode="widget"
            :column-min-width="50"
            :row-alternation-enabled="true"
            :show-borders="true"
          >
            <DxFilterRow :visible="true" />
            <DxFilterPanel :visible="true" />
            <DxFilterBuilderPopup :position="filterBuilderPopupPosition" />
            <DxHeaderFilter :visible="true" />
            <DxColumn
              data-field="createTime"
              caption="Oluşturma Tarihi"
              data-type="datetime"
              sort-order="desc"
              :width="130"
            />
            <DxColumn data-field="requestData" caption="İstek Verisi" />
            <DxColumn data-field="requestUrl" caption="İstek Url" />
            <DxColumn
              :width="60"
              :fixed="true"
              caption="İşlemler"
              fixedPosition="right"
              cellTemplate="template4"
            ></DxColumn>

            <template #template4="{ data }">
              <div class="row">
                <vs-button
                  style="
                    padding: 0.15rem 2rem !important;
                    padding-left: 0px !important;
                    background-color: succcess !important;
                    width: 40px;
                  "
                >
                  <vs-avatar
                    style="height: 100%"
                    icon-pack="feather"
                    icon="icon-copy"
                    @click="selectedCopy(data.data)"
                  />
                </vs-button>
              </div>
            </template>

            <DxGroupPanel :visible="true" />
            <DxSearchPanel :visible="true" :highlight-case-sensitive="true" />
            <DxGrouping :auto-expand-all="true" />
            <DxPager
              :allowed-page-sizes="pageSizes"
              :show-page-size-selector="true"
            />
            <DxPaging :page-size="50" />
          </DxDataGrid>
        </div>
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
import axios from "axios";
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
  metaInfo() {
    return {
      title: "Home",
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
  mounted() {
    const uData = JSON.parse(localStorage.getItem("UserData"));
    switch (uData.email) {
      case "becoca_25@hotmail.com":
        break;
      case "d7ksuper@shaesk.com":
        break;
      default:
        window.location.href = "/";
        $this.$vs.loading.close();
        return;
    }
    this.wasSidebarOpen = this.$store.state.reduceButton;
    this.$store.commit("TOGGLE_REDUCE_BUTTON", true);
    // this.getData();
    this.getCustomers();
  },
  beforeDestroy() {
    if (!this.wasSidebarOpen) this.$store.commit("TOGGLE_REDUCE_BUTTON", false);
  },

  methods: {
    async selectedCopy(data) {
      //console.log(data);
      var varmi = "\\n";
      var varmi2 = '{"QueryText":"';
      var varmi3 = '","DbType":0}';
      var varmi4 = "\\r";
      this.kopyaText = data.requestData;
      // console.log(varmi);
      // console.log(data.requestData.includes(varmi));
      if (this.kopyaText.includes(varmi) == true) {
        this.kopyaText = this.kopyaText.replaceAll(varmi, " ");
      }
      if (this.kopyaText.includes(varmi2) == true) {
        this.kopyaText = this.kopyaText.replaceAll(varmi2, " ");
      }
      if (this.kopyaText.includes(varmi3) == true) {
        this.kopyaText = this.kopyaText.replaceAll(varmi3, " ");
      }
      if (this.kopyaText.includes(varmi4) == true) {
        this.kopyaText = this.kopyaText.replaceAll(varmi4, " ");
      }

      navigator.clipboard.writeText(this.kopyaText);
    },
    async listele() {
      if (this.searchInput == "") {
        if (this.selectedCustomer == null || this.selectedCustomer == "") {
          notify("Lütfen istek Apisi Seçiniz", "error", 1000);
          return;
        }
        this.$vs.loading();
        var token = localStorage.getItem("UserToken");
        axios
          .get(
            "https://admin.api.d7ksuper.com/api/Log/GetFirmRequestLogs?compurl=" +
              this.selectedCustomer,
            {
              headers: {
                Authorization: `Bearer ${token}`,
                ApiKey: "2120C63E-E82C-42C6-B222-820601C50647",
              },
            }
          )
          .then((response) => {
            this.logs = response.data;
            this.$vs.loading.close();
          })
          .catch((error) => {
            //  console.log(error);
          });
      } else {
        this.$vs.loading();
        var token = localStorage.getItem("UserToken");
        axios
          .get(
            "https://admin.api.d7ksuper.com/api/Log/GetSearchRequestLogs?search=" +
              this.searchInput,
            {
              headers: {
                Authorization: `Bearer ${token}`,
                ApiKey: "2120C63E-E82C-42C6-B222-820601C50647",
              },
            }
          )
          .then((response) => {
            this.logs = response.data;
            this.searchInput = "";
            this.$vs.loading.close();
          })
          .catch((error) => {
            //  console.log(error);
          });
      }
    },
    async getCustomers() {
      this.customers = await services.get("Company/GetCompany", this);
      //console.log(this.customers);
    },
  },
};
</script>

<style lang="scss">
@import "@/assets/scss/vuexy/pages/profile.scss";
</style>
