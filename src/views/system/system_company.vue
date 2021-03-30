<template>
  <div id="profile-page">
    <!-- COL AREA -->
    <div class="vx-row">
      <!-- COL 2 -->
      <div class="vx-col w-full">
        <vs-button
          style="margin-left: 5px; float: right"
          color="primary"
          type="filled"
          icon-pack="feather"
          icon="icon-plus"
          @click="popupAdd = true"
          >Yeni Firma Ekle</vs-button
        >
        <vx-card class="mt-base">
          <DxDataGrid
            :data-source="customers"
            :remote-operations="false"
            :allow-column-reordering="true"
            :row-alternation-enabled="true"
            :show-borders="true"
          >
            <DxFilterRow :visible="true" />
            <DxFilterPanel :visible="true" />
            <DxFilterBuilderPopup :position="filterBuilderPopupPosition" />
            <DxHeaderFilter :visible="true" />
            <DxColumn
              data-field="id"
              caption="Referans Numarası"
              :width="120"
            />
            <DxColumn
              data-field="companyKey"
              caption="Firma Kodu"
              :width="130"
            />
            <DxColumn data-field="caption" caption="Firma Başlığı" />
            <DxColumn data-field="name" caption="Firma Adı" />
            <DxColumn data-field="company_Year" caption="Firma Yılı" />
            <DxColumn data-field="dbName" caption="Firma Database Adı" />
            <DxColumn
              data-field="erpDbType"
              cell-template="erpDbType"
              caption="Firma Database Tipi"
            />
            <DxColumn
              data-field="erpType"
              cell-template="erpType"
              caption="Firma Erp Tipi"
            />
            <DxColumn data-field="folderName" caption="Firma dosya Yolu" />
            <DxColumn data-field="apiUrl" caption="Api Url" />
            <DxColumn data-field="mediationApiUrl" caption="Mediatör Api Url" />
            <DxColumn
              caption="İşlem"
              cell-template="settingTemplate"
              :width="60"
            />
            <template #erpType="{ data }">
              <div>
                <span v-if="data.data.erpType == 0">DİNAMO ERP</span>
                <span v-if="data.data.erpType == 1">FREEDOM ERP</span>
                <span v-if="data.data.erpType == -1">BELİRTİLMEMİŞ</span>
              </div>
            </template>

            <template #erpDbType="{ data }">
              <div>
                <span v-if="data.data.erpDbType == 0">MSSQL</span>
                <span v-if="data.data.erpDbType == 1">ORACLE</span>
                <span v-if="data.data.erpType == -1">BELİRTİLMEMİŞ</span>
              </div>
            </template>

            <template #settingTemplate="{ data }">
              <div class="flex flex-wrap">
                <vx-tooltip text="Düzenle">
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
                        selectedCustomer = data.data;
                      }
                    "
                  ></vs-button>
                </vx-tooltip>
              </div>
            </template>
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
    <vs-popup
      class="holamundo"
      title="Firma Düzenle"
      height="auto"
      :active.sync="popupActivo"
    >
      <vs-input
        style="width: 100%"
        label="Başlık"
        v-model="selectedCustomer.caption"
      />
      <vs-input
        style="width: 100%"
        label="Firma Kodu"
        disabled
        v-model="selectedCustomer.companyKey"
      />
      <vs-input
        style="width: 100%"
        label="Firma Adı"
        v-model="selectedCustomer.name"
      />
      <vs-input
        style="width: 100%"
        label="Firma Yılı"
        v-model="selectedCustomer.company_Year"
      />
      <vs-input
        style="width: 100%"
        label="Api Url"
        v-model="selectedCustomer.apiUrl"
      />
      <vs-input
        style="width: 100%"
        label="Klasör Yolu"
        v-model="selectedCustomer.folderName"
      />
      <vs-input
        style="width: 100%"
        label="Anahtar"
        v-model="selectedCustomer.key"
      />
      <vs-input
        style="width: 100%"
        label="Database Adı"
        v-model="selectedCustomer.dbName"
      />
      <vs-input
        style="width: 100%"
        label="Yıl"
        v-model="selectedCustomer.year"
      />
      <vs-select
        class="selectExample w-full"
        label="ERP Tipi"
        v-model="selectedCustomer.erpType"
      >
        <vs-select-item :value="0" text="DİNAMO ERP" />
        <vs-select-item :value="1" text="FREEDOM ERP" />
      </vs-select>
      <vs-select
        class="selectExample w-full"
        label="Veritabanı Tipi"
        v-model="selectedCustomer.erpDbType"
      >
        <vs-select-item :value="0" text="MSSQL" />
        <vs-select-item :value="1" text="ORACLE" />
      </vs-select>
       <vs-input
        style="width: 100%"
        label="Mediation Api Url"
        v-model="selectedCustomer.mediationApiUrl"
      />
      <vs-input
        style="width: 100%"
        label="Mediation Url"
        v-model="selectedCustomer.mediationUrl"
      />
      <vs-select
        class="selectExample w-full"
        label="Müşteri"
        v-model="selectedCustomer.customerId"
      >
        <vs-select-item
          :value="allCustomers.id"
          :text="allCustomers.caption"
          v-for="(allCustomers, index) in allCustomers"
          :key="index"
        />
      </vs-select>
      <vs-button
        style="width: 100%; margin-top: 10px"
        color="success"
        type="border"
        @click="updateCustomer()"
        >Güncelle</vs-button
      >
    </vs-popup>
    <vs-popup
      class="holamundo"
      fullscreen
      title="Yeni Firma Ekle"
      height="auto"
      :active.sync="popupAdd"
    >
      <vs-input
        style="width: 100%"
        label="Başlık"
        v-model="addCustomerReq.caption"
      />
      
      <vs-input
        style="width: 100%"
        label="Firma Kodu"
        v-model="addCustomerReq.companyKey"
      />
      <vs-input
        style="width: 100%"
        label="Firma Adı"
        v-model="addCustomerReq.name"
      />
      <vs-input
        style="width: 100%"
        label="Firma Yılı"
        v-model="addCustomerReq.company_Year"
      />
       <vs-input
            label="Api Url"
            placeholder="http://ornekapi.d7ksuper.com:portnumarası/api/"
            v-model="addCustomerReq.apiUrl"
            name="email"
            icon-no-border
            class="w-full"
            icon="icon icon-user"
            icon-pack="feather"
          />
      <!-- <vs-input
        style="width: 100%"
        label="Api Url"
        v-model="addCustomerReq.apiUrl"
      /> -->
      <vs-input
        style="width: 100%"
        label="Klasör Yolu"
        v-model="addCustomerReq.folderName"
      />
      <vs-input
        style="width: 100%"
        label="Anahtar"
        v-model="addCustomerReq.key"
      />
      <vs-input
        style="width: 100%"
        label="Database Adı"
        v-model="addCustomerReq.dbName"
      />
      
      <vs-input
        style="width: 100%"
        label="Yıl"
        v-model="addCustomerReq.year"
      />
     <vs-select
        class="selectExample w-full"
        label="ERP Tipi"
        v-model="addCustomerReq.erpType"
      >
        <vs-select-item :value="0" text="DİNAMO ERP" />
        <vs-select-item :value="1" text="FREEDOM ERP" />
      </vs-select>
      <vs-select
        class="selectExample w-full"
        label="Veritabanı Tipi"
        v-model="addCustomerReq.erpDbType"
      >
        <vs-select-item :value="0" text="MSSQL" />
        <vs-select-item :value="1" text="ORACLE" />
      </vs-select>
      <vs-input
            label="Mediation Api Url"
            placeholder="http://ornekapi.d7ksuper.com:portnumarası/api/"
            v-model="addCustomerReq.mediationApiUrl"
            name="email"
            icon-no-border
            class="w-full"
            icon="icon icon-user"
            icon-pack="feather"
          />
       <!-- <vs-input
        style="width: 100%"
        label="Mediation Api Url"
        v-model="addCustomerReq.mediationApiUrl"
      /> -->
       <vs-input
            label="Mediation Url"
            placeholder="http://ornekapi.d7ksuper.com:portnumarası/api/"
            v-model="addCustomerReq.mediationUrl"
            name="email"
            icon-no-border
            class="w-full"
            icon="icon icon-user"
            icon-pack="feather"
          />
      <!-- <vs-input
        style="width: 100%"
        label="Mediation Url"
        v-model="addCustomerReq.mediationUrl"
      /> -->
      <vs-select
        class="selectExample w-full"
        label="Müşteri"
        v-model="addCustomerReq.customerId"
      >
        <vs-select-item
          :value="allCustomers.id"
          :text="allCustomers.caption"
          v-for="(allCustomers, index) in allCustomers"
          :key="index"
        />
      </vs-select>
      <vs-button
        style="width: 100%; margin-top: 10px"
        color="success"
        type="border"
        @click="addCustomer()"
        >Ekle</vs-button
      >
    </vs-popup>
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
import notify from "devextreme/ui/notify";
import services from "../../adminServices";
export default {
  data() {
    return {
      selectedCustomer: [],
      addCustomerReq: {
        caption: "",
        companyKey: "",
        componentType: "",
        erpType: 0,
        erpDbType: 0,
        customerId: "",
        company_Year: 0,
        apiUrl: "",
        folderName: "",
        mediationApiUrl: "",
        name: "",
        key: "",
        dbName: "",
        mediationUrl: "",
        year: "",
      },
      customers: [],
      allCustomers: [],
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
      popupActivo: false,
      popupAdd: false,
    };
  },
  metaInfo() {
    return {
      title: "Home",
    };
  },
  methods: {
    async getData() {
      this.customers = await services.get(
        "Company/GetCompanyByCustomerId/" + this.$route.params.customerId,
        this
      );
    },
    async getCustomers() {
      this.allCustomers = await services.get(
        "Customer/GetCustomers",
        this
      );
    },
    async updateCustomer() {
        if ('null' != this.addCustomerReq.company_Year)
    {
        this.addCustomerReq.company_Year=parseInt(this.addCustomerReq.company_Year);
    }
      await services.post("Company/UpdateCompany", this.selectedCustomer, this);
      notify("Firma Güncellendi", "success", 1500);
      this.popupActivo = false;
    },
    async addCustomer() {
    if ('null' != this.addCustomerReq.company_Year)
    {
        this.addCustomerReq.company_Year=parseInt(this.addCustomerReq.company_Year);
    }
      await services.post("Company/AddCompany", this.addCustomerReq, this);
      notify("Firma Eklendi", "success", 1500);
      this.popupAdd = false;
    },
    async deleteCustomer() {
      await services.get(
        "Customer/DeleteCustomer/" + this.selectedCustomer.id,
        this
      );
      notify("Firma Silindi", "success", 1500);
      this.getData();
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
    this.wasSidebarOpen = this.$store.state.reduceButton;
    this.$store.commit("TOGGLE_REDUCE_BUTTON", true);
    this.getData();
    this.getCustomers();
  },
  beforeDestroy() {
    if (!this.wasSidebarOpen) this.$store.commit("TOGGLE_REDUCE_BUTTON", false);
  },
};
</script>

<style lang="scss">
@import "@/assets/scss/vuexy/pages/profile.scss";
</style>
