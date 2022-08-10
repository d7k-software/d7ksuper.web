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
          @click="addQueryPopup = true"
          >Yeni Sorgu Ekle</vs-button
        >
        <vx-card class="mt-base">
          <DxDataGrid
            :data-source="tempQuerys"
            :remote-operations="false"
            :allow-column-resizing="true"
            :allow-column-reordering="true"
            column-resizing-mode="widget"
            :row-alternation-enabled="true"
            :column-min-width="50"
            :show-borders="true"
          >
            <DxFilterRow :visible="true" />
            <DxFilterPanel :visible="true" />
            <DxFilterBuilderPopup :position="filterBuilderPopupPosition" />
            <DxHeaderFilter :visible="true" />
            <DxColumn data-field="id" caption="Id" align="center" :width="75" />

            <DxColumn data-field="caption" caption="Sorgu Adı" :width="300" />
            <DxColumn data-field="queryKey" caption="Sorgu Anahtarı" />
            <DxColumn data-field="component.caption" caption="Bağlı Modül" />

            <DxColumn
              data-field="customer.caption"
              cell-template="caption"
              caption="Müşteri"
            />
            <template #caption="{ data }">
              <div>
                <span v-if="data.data.customer == null">Genel</span>
                <span v-if="data.data.customer != null">{{
                  data.data.customer.caption
                }}</span>
              </div>
            </template>

            <DxColumn
              data-field="user.firstName"
              cell-template="userName"
              caption="Kullanıcı Adı"
            />
            <template #userName="{ data }">
              <div>
                <span v-if="data.data.user == null"> </span>
                <span v-if="data.data.user != null">{{
                  data.data.user.firstName + " " + data.data.user.lastName
                }}</span>
              </div>
            </template>
            <DxColumn
              data-field="user.email"
              cell-template="userEmail"
              caption="Email"
            />
            <template #userEmail="{ data }">
              <div>
                <span v-if="data.data.user == null"> </span>
                <span v-if="data.data.user != null">{{
                  data.data.user.email
                }}</span>
              </div>
            </template>
            <DxColumn
              data-field="erpType"
              caption="Erp Tipi"
              cell-template="type"
            />
            <template #type="{ data }">
              <div>
                <span v-if="data.data.erpType == 0">Dinamo ERP</span>
                <span v-if="data.data.erpType == 1">Freedom ERP</span>
              </div>
            </template>

            <DxColumn
              data-field="erpDbType"
              caption="Erp DB Tipi"
              cell-template="dbType"
            />
            <template #dbType="{ data }">
              <div>
                <span v-if="data.data.erpDbType == 0">MSSQL</span>
                <span v-if="data.data.erpDbType == 1">ORACLE</span>
                <span v-if="data.data.erpDbType == 2">IBMDB2</span>
                <span v-if="data.data.erpDbType == 41">MUSTERI POSTGRE</span>
              </div>
            </template>

            <DxColumn data-field="queryText" caption="Sorgu" />

            <DxColumn
              caption="İşlem"
              :fixed="true"
              fixedPosition="right"
              cell-template="settingTemplate"
              :width="160"
            />
            <DxColumnFixing :enabled="true" />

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
                        detailsQueryPopup = true;
                        selectedQuery = data.data;
                      }
                    "
                  ></vs-button>
                </vx-tooltip>
                <vx-tooltip text="Sorgu Kopyala">
                  <vs-button
                    style="margin-left: 5px"
                    radius
                    color="warning"
                    type="filled"
                    icon-pack="feather"
                    icon="icon-copy"
                    @click="kopyala(data.data)"
                  ></vs-button>
                </vx-tooltip>
                <vx-tooltip text="Sorgu Sil">
                  <vs-button
                    style="margin-left: 5px"
                    radius
                    color="danger"
                    type="filled"
                    icon-pack="feather"
                    icon="icon-trash"
                    @click="
                      () => {
                        popupDeleteQueries = true;
                        selectedQuery = data.data;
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
      fullscreen
      class="holamundo"
      title="Sorgu Düzenle"
      :active.sync="detailsQueryPopup"
    >
      <vs-input
        label="Başlık"
        placeholder="Başlık"
        v-model="selectedQuery.caption"
        name="email"
        icon-no-border
        class="w-full"
        icon="icon icon-user"
        icon-pack="feather"
      />
      <vs-input
        label="Key"
        placeholder="Key"
        v-model="selectedQuery.queryKey"
        name="email"
        icon-no-border
        class="w-full"
        icon="icon icon-user"
        icon-pack="feather"
      />

      <!-- <codemirror
        v-model="selectedQuery.queryText"
        :options="cmOptions"
        class="w-full"
        style="margin-top: 10px"
      /> -->
      <AceEditor
        style="margin-left: 10px; margin-top: 1%; font-size: 14px"
        :value="selectedQuery.queryText"
        height="350px"
        width="97%"
        lang="sql"
        theme="monokai"
        :options="{
          enableBasicAutocompletion: true,
          enableSnippets: true,
          tabSize: 4,
          showPrintMargin: false,
        }"
      />

      <vs-select
        autocomplete
        class="selectExample w-full"
        label="Bağlı Komponent"
        v-model="selectedQuery.componentId"
      >
        <vs-select-item
          :value="compo.id"
          :text="compo.caption"
          v-for="compo in components"
          :key="compo.id"
        />
      </vs-select>

      <vs-select
        autocomplete
        class="selectExample w-full"
        label="Sorgu Erişim Tipi"
        v-model="selectedQuery.queryAccessType"
      >
        <vs-select-item :value="0" text="GENEL" />
        <vs-select-item :value="1" text="MÜŞTERİ" />
        <vs-select-item :value="2" text="FİRMA" />
        <vs-select-item :value="3" text="KULLANICI" />
      </vs-select>
      <vs-select
        autocomplete
        class="selectExample w-full"
        label="Müşteri"
        v-model="selectedQuery.customerId"
        v-if="selectedQuery.queryAccessType == 1"
      >
        <vs-select-item
          :value="customer.id"
          :text="customer.caption"
          v-for="(customer, index) in customers"
          :key="index"
        />
      </vs-select>
      <vs-select
        autocomplete
        class="selectExample w-full"
        label="Firma"
        v-model="selectedQuery.companyId"
        v-if="selectedQuery.queryAccessType == 2"
      >
        <vs-select-item
          :value="company.id"
          :text="company.caption"
          v-for="(company, index) in companys"
          :key="index"
        />
      </vs-select>
      <vs-select
        autocomplete
        class="selectExample w-full"
        label="Kullanıcı"
        v-model="selectedQuery.userId"
        v-if="selectedQuery.queryAccessType == 3"
      >
        <vs-select-item
          :value="user.id"
          :text="user.firstName + ' ' + user.lastName"
          v-for="(user, index) in users"
          :key="index"
        />
      </vs-select>
      <vs-select
        autocomplete
        class="selectExample w-full"
        label="ERP Tipi"
        v-model="selectedQuery.erpType"
      >
        <vs-select-item :value="0" text="DİNAMO ERP" />
        <vs-select-item :value="1" text="FREEDOM ERP" />
      </vs-select>
      <vs-select
        autocomplete
        class="selectExample w-full"
        label="Veritabanı Tipi"
        v-model="selectedQuery.erpDbType"
      >
        <vs-select-item :value="0" text="MSSQL" />
        <vs-select-item :value="1" text="ORACLE" />
        <vs-select-item :value="2" text="IBMDB2" />
      </vs-select>
      <vs-button
        style="width: 100%; margin-top: 10px"
        color="success"
        type="border"
        @click="updateQuery()"
        >Güncelle</vs-button
      >
    </vs-popup>

    <vs-popup
      fullscreen
      class="holamundo"
      title="Yeni Sorgu Ekle"
      :active.sync="addQueryPopup"
    >
      <vs-input
        label="Başlık"
        placeholder="Başlık"
        v-model="requestQueryAdd.caption"
        name="email"
        icon-no-border
        class="w-full"
        icon="icon icon-user"
        icon-pack="feather"
      />
      <vs-input
        label="Key"
        placeholder="Key"
        v-model="requestQueryAdd.queryKey"
        name="email"
        icon-no-border
        class="w-full"
        icon="icon icon-user"
        icon-pack="feather"
      />

      <!-- <codemirror
        v-model="requestQueryAdd.queryText"
        :options="cmOptions"
        class="w-full"
        style="margin-top: 10px"
      /> -->
      <AceEditor
        style="margin-left: 10px; margin-top: 1%; font-size: 14px"
        :value="requestQueryAdd.queryText"
        height="350px"
        width="97%"
        lang="sql"
        theme="monokai"
        :options="{
          enableBasicAutocompletion: true,
          enableSnippets: true,
          tabSize: 4,
          showPrintMargin: false,
        }"
      />

      <br />
      <div id="account-manage-buttons" class="vx-col w-full flex">
        <button
          type="button"
          name="button"
          @click="addComKey"
          class="
            vs-component vs-button
            mr-4
            vs-button-primary vs-button-filled
            includeIcon
          "
        >
          <span class="vs-button-text vs-button--text">Şirket </span></button
        ><button
          type="button"
          name="button"
          class="
            vs-component vs-button
            mr-4
            vs-button-primary vs-button-filled
            includeIcon
          "
          style="background: transparent"
          @click="addComYear"
        >
          <span class="vs-button-text vs-button--text">Şirket Yılı</span>
        </button>
      </div>
      <br />
      <vs-select
        autocomplete
        class="selectExample w-full"
        label="Bağlı Komponent"
        v-model="requestQueryAdd.componentId"
      >
        <vs-select-item
          :value="compo.id"
          :text="compo.caption"
          v-for="compo in components"
          :key="compo.id"
        />
      </vs-select>
      <vs-select
        autocomplete
        class="selectExample w-full"
        label="Sorgu Erişim Tipi"
        v-model="requestQueryAdd.queryAccessType"
      >
        <vs-select-item :value="0" text="GENEL" />
        <vs-select-item :value="1" text="MÜŞTERİ" />
        <vs-select-item :value="2" text="FİRMA" />
        <vs-select-item :value="3" text="KULLANICI" />
      </vs-select>
      <vs-select
        autocomplete
        class="selectExample w-full"
        label="Müşteri"
        v-model="requestQueryAdd.customerId"
        v-if="requestQueryAdd.queryAccessType == 1"
      >
        <vs-select-item
          :value="customer.id"
          :text="customer.caption"
          v-for="(customer, index) in customers"
          :key="index"
        />
      </vs-select>
      <vs-select
        autocomplete
        class="selectExample w-full"
        label="Firma"
        v-model="requestQueryAdd.companyId"
        v-if="requestQueryAdd.queryAccessType == 2"
      >
        <vs-select-item
          :value="company.id"
          :text="company.caption"
          v-for="(company, index) in companys"
          :key="index"
        />
      </vs-select>
      <vs-select
        autocomplete
        class="selectExample w-full"
        label="Kullanıcı"
        v-model="requestQueryAdd.userId"
        v-if="requestQueryAdd.queryAccessType == 3"
      >
        <vs-select-item
          :value="user.id"
          :text="user.firstName + ' ' + user.lastName"
          v-for="(user, index) in users"
          :key="index"
        />
      </vs-select>
      <!-- <vs-select
        class="selectExample w-full"
        label="Erp Tipi"
        v-model="requestQueryAdd.erpType"
      >
        <vs-select-item :value="0" text="DİNAMO ERP" />
        <vs-select-item :value="1" text="FREEDOM ERP" />
      </vs-select> -->
      <span>ERP Tipi</span>
      <v-select
        autocomplete
        label="erpTypeValue"
        :value="id"
        :options="erpTypes"
        v-model="requestQueryAdd.erpType"
      />
      <!-- <vs-select
        class="selectExample w-full"
        label="Veritabanı Tipi"
        v-model="requestQueryAdd.erpDbType"
      >
        <vs-select-item :value="0" text="MSSQL" />
        <vs-select-item :value="1" text="ORACLE" />
      </vs-select> -->
      <span>Veritabanı Tipi</span>
      <v-select
        autocomplete
        label="dbTypeValue"
        :value="id"
        :options="dbTypes"
        v-model="requestQueryAdd.erpDbType"
      />
      <vs-button
        style="width: 100%; margin-top: 10px"
        color="success"
        type="border"
        @click="addQuery()"
        >Ekle</vs-button
      >
    </vs-popup>

    <vs-popup
      class="holamundo"
      title="Uyarı"
      height="auto"
      :active.sync="popupDeleteQueries"
      ><div class="text" style="margin: 5% !important">
        <p style="text-align: center !important">
          <b> Silme İşlemi Yapmak İstediğinize Emin Misiniz?</b>
        </p>
      </div>

      <div class="vx-row" style="margin: 5% !important">
        <div class="vx-col sm:w-1/2 w-full">
          <vs-button
            color="success"
            type="border"
            class="w-full"
            @click="deleteQuery()"
            >Evet</vs-button
          >
        </div>
        <div class="vx-col sm:w-1/2 w-full">
          <vs-button
            class="w-full"
            color="danger"
            type="border"
            @click="closePopup()"
            >Hayır</vs-button
          >
        </div>
      </div>
    </vs-popup>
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
} from "devextreme-vue/data-grid";
import notify from "devextreme/ui/notify";
import services from "../../adminServices";
import { codemirror } from "vue-codemirror";

import "codemirror/mode/sql/sql.js";

// import base style
import "codemirror/lib/codemirror.css";
import AceEditor from "vue2-ace-editor";
import "brace/theme/monokai";
import "brace/snippets/sql";
import "brace/mode/sql";

import "codemirror/theme/solarized.css";
export default {
  data() {
    return {
      selectedQuery: [],
      customers: [],
      querys: [],
      tempQuerys: [],
      isShowType: false,
      isNavOpen: false,
      newsData: [],
      wasSidebarOpen: null,
      selectedComponent: [],
      components: [],
      pageSizes: [50, 100, 200, 500],
      cmOptions: {
        styleActiveLine: false,
        lineNumbers: true,
        tabSize: 4,
        mode: "text/x-sql",
        lineWrapping: true,
        theme: "solarized light",
        line: true,
      },
      filterBuilderPopupPosition: {
        of: window,
        at: "top",
        my: "top",
        offset: { y: 10 },
      },
      erpTypes: [
        {
          erpTypeValue: "DİNAMO ERP",
          id: 0,
        },
        {
          erpTypeValue: "FREEDOM ERP",
          id: 1,
        },
      ],
      dbTypes: [
        {
          dbTypeValue: "MSSQL",
          id: 0,
        },
        {
          dbTypeValue: "ORACLE",
          id: 1,
        },
        {
          dbTypeValue: "IBMDB2",
          id: 2,
        },
      ],
      customers: [],
      requestQueryAdd: {
        caption: "",
        queryKey: "",
        queryText: "",
        queryAccessType: 0,
        erpType: 0,
        erpDbType: 0,
        customerId: null,
        companyId: null,
        userId: null,
        componentId: null,
      },
      detailsQueryPopup: false,
      addQueryPopup: false,
      popupDeleteQueries: false,
    };
  },
  metaInfo() {
    return {
      title: "Sorgu İşlemleri",
    };
  },
  methods: {
    async getRoles() {
      this.querys = await services.get("Query/GetQueries", this);
      this.tempQuerys = this.querys;
    },
    kopyala(sorgu) {
      this.addQueryPopup = true;
      this.requestQueryAdd.caption = sorgu.caption;
      this.requestQueryAdd.queryKey = sorgu.queryKey;
      this.requestQueryAdd.queryText = sorgu.queryText;
      this.requestQueryAdd.queryAccessType = sorgu.queryAccessType;
    },
    async addQuery() {
      this.requestQueryAdd.erpType = this.requestQueryAdd.erpType.id;
      this.requestQueryAdd.erpDbType = this.requestQueryAdd.erpDbType.id;
      await services
        .post("Query/AddQuery", this.requestQueryAdd, this)
        .then(async (response) => {
          this.addQueryPopup = false;
          await this.getData();
          notify(response.data.message, "success", 1500);
        });
      this.requestQueryAdd.caption = "";
      this.requestQueryAdd.queryKey = "";
      this.requestQueryAdd.queryText = "";
      this.requestQueryAdd.erpDbType = "";
      this.requestQueryAdd.erpType = "";
    },
    async getData() {
      this.modules = await services.get("Module/GetModules", this);
      this.tempModules = this.modules;
      this.components = await services.get("Component/GetComponents", this);
    },
    async getCustomers() {
      this.customers = await services.get("Customer/GetCustomers", this);
    },
    async updateQuery() {
      await services
        .post("Query/UpdateQuery", this.selectedQuery, this)
        .then(async (response) => {
          this.detailsQueryPopup = false;
          await this.getData();
          notify(response.data.message, "success", 1500);
        });
    },
    async gotoPermissionPage(selectedRole) {
      this.$router.push({
        name: "system_pageview",
        params: {
          moduleId: this.selectedModul.id,
        },
      });
    },
    addIcon(url) {
      window.open(url, "_blank");
    },
    addComKey() {
      this.requestQueryAdd.queryText += "{Company_Name}";
    },
    addComYear() {
      this.requestQueryAdd.queryText += "{Company_Year}";
    },
    async getUsers() {
      this.users = await services.get("User/GetUsers", this);
    },
    async getCompany() {
      this.companys = await services.get("Company/GetCompany", this);
    },
    async deleteQuery() {
      this.$vs.loading();
      await services.get("Query/DeleteQuery/" + this.selectedQuery.id, this);
      notify("Sorgu Başarıyla Silindi", "success", 1500);
      this.popupDeleteQueries = false;
      this.getRoles();
      this.$vs.loading.close();
    },
    closePopup() {
      this.popupDeleteQueries = false;
    },
  },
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
    codemirror,
    AceEditor,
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
    this.getRoles();
    this.getData();
    this.getCustomers();
    this.getUsers();
    this.getCompany();
  },
  beforeDestroy() {
    if (!this.wasSidebarOpen) this.$store.commit("TOGGLE_REDUCE_BUTTON", false);
  },
};
</script>

<style lang="scss">
@import "@/assets/scss/vuexy/pages/profile.scss";
</style>
