<template>
  <div>
    <div class="vx-row">
      <div class="vx-col w-full">
        <vx-card class="mt-base">
          <DxDataGrid
            :data-source="users"
            width="100%"
            :word-wrap-enabled="false"
            :columns="columns"
            :remote-operations="false"
            column-resizing-mode="widget"
            :column-min-width="50"
            :show-borders="true"
            :show-row-lines="true"
            :row-alternation-enabled="true"
            :allow-column-reordering="true"
            :allow-column-resizing="true"
            :column-auto-width="true"
          >
            <DxFilterRow :visible="true" />
            <DxFilterPanel :visible="true" />
            <DxFilterBuilderPopup :position="filterBuilderPopupPosition" />
            <DxHeaderFilter :visible="true" />

            <DxPaging :page-size="20" />
            <DxPager
              :show-page-size-selector="true"
              :allowed-page-sizes="pageSizes"
              :show-info="true"
            />
            <DxColumnFixing :enabled="true" />

            <DxColumnChooser :enabled="true" />
            <DxGroupPanel :visible="true" />
            <DxGrouping :auto-expand-all="true" />
            <DxExport :enabled="true" :allow-export-selected-data="true" />

            <template #smsVerificationType="{ data }">
              <div>
                <span v-if="data.data.smsVerification == true">Aktif</span>
                <span v-if="data.data.smsVerification == false">Pasif</span>
              </div>
            </template>

            <template #isActiveType="{ data }">
              <div>
                <span v-if="data.data.isActive == true">Aktif</span>
                <span v-if="data.data.isActive == false">Pasif</span>
              </div>
            </template>

            <template #settingTemplate="{ data }">
              <div class="flex flex-wrap">
                <vx-tooltip text="Şifre Değiştir">
                  <vs-button
                    style="margin-left: 5px"
                    radius
                    color="primary"
                    type="filled"
                    icon-pack="feather"
                    icon="icon-edit"
                    @click="
                      () => {
                        popupActivo = true;
                        selectedUser = data.data;
                      }
                    "
                  ></vs-button>
                </vx-tooltip>
              </div>
            </template>

            <DxGroupPanel :visible="true" />
            <DxSearchPanel :visible="true" :highlight-case-sensitive="true" />
            <DxGrouping :auto-expand-all="true" />
            <DxPager :allowed-page-sizes="pageSizes" :show-page-size-selector="true" />
            <DxPaging :page-size="100" />
          </DxDataGrid>
        </vx-card>
      </div>
    </div>
    <vs-popup
      class="holamundo"
      title="Kullanıcı Şifresini Değiştir"
      height="auto"
      :active.sync="popupActivo"
    >
      <vs-input style="width: 100%" label="Şifre" v-model="selectedUser.password" />
      <vs-button
        style="width: 100%; margin-top: 10px"
        color="success"
        type="border"
        @click="updatePassword()"
      >Kaydet</vs-button>
    </vs-popup>
  </div>
</template>

<script>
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
  DxPaging,
  DxSearchPanel,
  DxFilterBuilderPopup,
  DxScrolling
} from "devextreme-vue/data-grid";
import notify from "devextreme/ui/notify";
import { DxPopup } from "devextreme-vue/popup";
import { DxScrollView } from "devextreme-vue/scroll-view";
import DxButton from "devextreme-vue/button";
import DxCheckBox from "devextreme-vue/check-box";
import { VueContext } from "vue-context";
import services from "../../adminServices";
import GrupPopup from "../grupPopup.vue"; //gruplar için ekleniyor.

export default {
  components: {
    DxCheckBox,
    DxPopup,
    DxScrollView,
    DxButton,
    DxDataGrid,
    VueContext,
    GrupPopup,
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
    DxPaging,
    DxSearchPanel,
    DxFilterBuilderPopup,
    DxScrolling
  },
  data() {
    return {
      columns: [
        {
          caption: "id",
          dataField: "id",
          dataType: "string"
        },
        {
          caption: "Ad",
          dataField: "firstName"
        },
        {
          caption: "Soyad",
          dataField: "lastName"
        },

        {
          caption: "Eposta",
          dataField: "email"
        },
        {
          caption: "Şifre",
          dataField: "password"
        },
        {
          caption: "Müşteri Adı",
          dataField: "customer.caption"
        },
        {
          caption: "Rol",
          dataField: "role.caption"
        },
        {
          caption: "Unvan",
          dataField: "title"
        },

        {
          caption: "Telefon",
          dataField: "phoneNumber"
        },

        {
          dataField: "smsVerification",
          caption: "Sms Doğrulama"
        },
        {
          dataField: "isActive",
          caption: "Aktiflik"
        },
        {
          caption: "İşlem",
          fixed: true,
          fixedPosition: "right",
          cellTemplate: "settingTemplate"
        }
      ],
      selectedCustomer: [],
      customers: [],
      users: [],
      isNavOpen: false,
      newsData: [],
      wasSidebarOpen: null,
      pageSizes: [50, 100, 200, 500],
      filterBuilderPopupPosition: {
        of: window,
        at: "top",
        my: "top",
        offset: { y: 10 }
      },
      requestCustomer: {
        caption: "",
        customerCode: ""
      },
      popupActivo: false,
      popupAdd: false,
      selectedUser: []
    };
  },
  metaInfo() {
    return {
      title: "Kullanıcılar"
    };
  },
  created() {},
  methods: {
    async getData() {
      this.$vs.loading();
      var response = await this.$http.get("v1/User/GetAllB2BUsers", this);
      this.users = response.data.data;
      this.$vs.loading.close();
    },
    async getCompany() {
      this.$router.push({
        name: "system_company",
        params: {
          customerId: this.selectedCustomer.id
        }
      });
    },
    async getSettings() {
      this.$router.push({
        name: "system_componentSettings",
        params: {
          customerId: this.selectedCustomer.id
        }
      });
    },
    async updateCustomer() {
      await services.post(
        "Customer/UpdateCustomer",
        this.selectedCustomer,
        this
      );
      notify("Müşteri Güncellendi", "success", 1500);
      this.popupActivo = false;
    },
    async addCustomer() {
      await services.post("Customer/AddCustomer", this.requestCustomer, this);
      notify("Müşteri Eklendi", "success", 1500);
      this.popupAdd = false;
      this.requestCustomer.customerCode = "";
      this.requestCustomer.caption = "";
      this.getData();
    },
    async deleteCustomer() {
      await services.get(
        "Customer/DeleteCustomer/" + this.selectedCustomer.id,
        this
      );
      notify("Müşteri Silindi", "success", 1500);
      this.getData();
    },
    async updatePassword() {
      await services.post("User/UpdateUserPassword", this.selectedUser, this);
      notify("Şifre Güncellendi", "success", 1500);
      this.popupActivo = false;
    }
  },

  mounted() {
    this.getData();
  }
};
</script>

 