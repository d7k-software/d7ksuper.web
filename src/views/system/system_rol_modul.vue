<template>
  <div id="profile-page">
    <!-- COL AREA -->
    <page-view
      :isSidebarActive="pageDraw"
      @closeSidebar="tooglePage"
      :moduleId="selectedModule"
    />
    <permisson-view
      :isSidebarActive="permissionDraw"
      @closeSidebar="tooglePage"
      :roleId="selectedRole"
    />
    <vs-collapse type="margin">
      <vs-collapse-item>
        <div slot="header">
          <b>Roller</b>
        </div>
        <div class="vx-row justify-end" style="margin-right: 5px">
          <vs-input
            icon-pack="feather"
            icon="icon-search"
            placeholder="Search"
            v-model="searchRole"
            class="is-label-placeholder"
            @input="searchResultRole"
          />
        </div>
        <br />
        <div class="vx-row">
          <div class="vx-col w-full lg:w-1/4">
            <statistics-card-line
              hideChart
              class="mb-base"
              color="success"
              icon="PlusIcon"
              icon-right
              statistic="Yeni Rol Ekle"
              statisticTitle="Yeni Rol Oluşturma"
              @click="addRolePopup = true"
            />
          </div>
          <div
            class="vx-col w-full lg:w-1/4"
            v-for="(role, index) in roles"
            :key="index"
          >
            <statistics-card-line
              hideChart
              class="mb-base"
              :icon="role.roleAccessType == 0 ? 'GlobeIcon' : 'UserIcon'"
              icon-right
              :statistic="role.caption"
              :statisticTitle="
                role.customer != null ? role.customer.caption : 'GENEL ROL'
              "
              @click="selectRoleWithPermission(role.id)"
            />
          </div>
        </div>
      </vs-collapse-item>
      <vs-collapse-item>
        <div slot="header">
          <b>Modüller</b>
        </div>
        <div class="vx-row justify-end" style="margin-right: 5px">
          <vs-input
            icon-pack="feather"
            icon="icon-search"
            placeholder="Search"
            v-model="search"
            class="is-label-placeholder"
            @input="searchResultModule"
          />
        </div>
        <br />
        <div class="vx-row">
          <div class="vx-col w-full lg:w-1/4">
            <statistics-card-line
              hideChart
              class="mb-base"
              color="success"
              icon="PlusIcon"
              icon-right
              statistic="Yeni Modül Ekle"
              statisticTitle="Yeni Modül Oluşturma"
              @click="addModulePopup = true"
            />
          </div>
          <div
            class="vx-col w-full lg:w-1/4"
            v-for="(modul, index) in modules"
            :key="index"
          >
            <statistics-card-line
              hideChart
              class="mb-base"
              :icon="modul.icon"
              icon-right
              :statistic="modul.caption"
              :statisticTitle="modul.moduleKey"
              @click="selectModuleWithPage(modul.id)"
            />
          </div>
        </div>
      </vs-collapse-item>
      <!-- <vs-collapse-item>
        <div slot="header">
          <b>İzinler</b>
        </div>

        <div class="vx-row">
          <div class="vx-col w-full lg:w-1/4">
                    <statistics-card-line hideChart class="mb-base" color="success" icon="PlusIcon" icon-right statistic="Yeni İzin Ekle" statisticTitle="Yeni İzin Oluşturma" @click="addPermissionPopup=true" />
                </div>//burası bu div kapanacak
          <div
            class="vx-col w-full lg:w-1/4"
            v-for="(permission, index) in permissions"
            :key="index"
          >
            <statistics-card-line
              hideChart
              class="mb-base"
              icon="ShieldIcon"
              icon-right
              :statistic="permission.caption"
              :statisticTitle="permission.permissionKey"
              @click="selectPermission(permission)"
            />
          </div>
        </div>
      </vs-collapse-item>-->
      <vs-collapse-item>
        <div slot="header">
          <b>Sorgular</b>
        </div>
        <div class="vx-row justify-end" style="margin-right: 5px">
          <vs-input
            icon-pack="feather"
            icon="icon-search"
            placeholder="Search"
            v-model="searchQuerys"
            class="is-label-placeholder"
            @input="searchResultQuerys"
          />
        </div>
        <br />
        <div class="vx-row">
          <div class="vx-col w-full lg:w-1/3">
            <statistics-card-line
              hideChart
              class="mb-base"
              color="success"
              icon="PlusIcon"
              icon-right
              statistic="Yeni Sorgu Ekle"
              statisticTitle="Yeni Sorgu Oluşturma"
              @click="addQueryPopup = true"
            />
          </div>
          <div
            class="vx-col w-full lg:w-1/3"
            v-for="(query, index) in querys"
            :key="index"
          >
            <statistics-card-line
              hideChart
              class="mb-base"
              :icon="
                query.queryAccessType == 0
                  ? 'RadioIcon'
                  : query.queryAccessType == 1
                  ? 'UsersIcon'
                  : query.queryAccessType == 2
                  ? 'HomeIcon'
                  : 'UserIcon'
              "
              icon-right
              :statistic="query.caption"
              :statisticTitle="ToString(query)"
              @click="openQuery(query)"
            />
          </div>
        </div>
      </vs-collapse-item>
    </vs-collapse>

    <!--PERMISSION START-->
    <vs-popup
      class="holamundo"
      title="Yeni Rol Ekle"
      :active.sync="addPermissionPopup"
    >
      <vs-input
        icon-no-border
        icon="icon icon-user"
        icon-pack="feather"
        label-placeholder="Başlık"
        v-model="requestPermission.caption"
        class="w-full"
      />
      <vs-input
        icon-no-border
        icon="icon icon-user"
        icon-pack="feather"
        label-placeholder="Key"
        v-model="requestPermission.permissionKey"
        class="w-full"
      />
      <vs-select
        autocomplete
        class="selectExample w-full"
        label="Rol Tipi"
        v-model="requestPermission.permissionType"
      >
        <vs-select-item :value="0" text="MENÜ" />
        <vs-select-item :value="1" text="APİ" />
      </vs-select>
      <vs-select
        autocomplete
        class="selectExample w-full"
        label="Alt İzin"
        v-model="requestPermission.subPermissionId"
      >
        <vs-select-item
          :value="permi.id"
          :text="permi.caption"
          v-for="permi in permissions"
          :key="permi.id"
        />
      </vs-select>
      <vs-select
        autocomplete
        class="selectExample w-full"
        label="Sorgu"
        v-model="requestPermission.queryId"
      >
        <vs-select-item
          :value="query.id"
          :text="query.caption"
          v-for="query in querys"
          :key="query.id"
        />
      </vs-select>
      <vs-button
        style="width: 100%; margin-top: 10px"
        color="success"
        type="border"
        @click="addPermission()"
        >Ekle</vs-button
      >
    </vs-popup>
    <vs-popup
      class="holamundo"
      title="Rol Düzenle"
      :active.sync="detailPermissionPopup"
    >
      <vs-input
        icon-no-border
        icon="icon icon-user"
        icon-pack="feather"
        label-placeholder="Başlık"
        v-model="selectedPermission.caption"
        class="w-full"
      />
      <vs-input
        icon-no-border
        icon="icon icon-user"
        icon-pack="feather"
        label-placeholder="Key"
        v-model="selectedPermission.permissionKey"
        class="w-full"
      />
      <vs-select
        autocomplete
        class="selectExample w-full"
        label="Rol Tipi"
        v-model="selectedPermission.permissionType"
      >
        <vs-select-item :value="0" text="MENÜ" />
        <vs-select-item :value="1" text="APİ" />
      </vs-select>
      <vs-select
        autocomplete
        class="selectExample w-full"
        label="Alt İzin"
        v-model="selectedPermission.subPermissionId"
      >
        <vs-select-item
          :value="permi.id"
          :text="permi.caption"
          v-for="permi in permissions"
          :key="permi.id"
        />
      </vs-select>
      <vs-select
        autocomplete
        class="selectExample w-full"
        label="Sorgu"
        v-model="selectedPermission.queryId"
      >
        <vs-select-item
          :value="query.id"
          :text="query.caption"
          v-for="query in querys"
          :key="query.id"
        />
      </vs-select>
      <vs-button
        style="width: 100%; margin-top: 10px"
        color="success"
        type="border"
        @click="updatePermission()"
        >Ekle</vs-button
      >
    </vs-popup>
    <!--PERMISSION END-->

    <!--MODULE START-->
    <vs-popup
      class="holamundo"
      title="Yeni Modül Ekle"
      :active.sync="addModulePopup"
    >
      <vs-input
        label="Başlık"
        placeholder="Başlık"
        v-model="requestModule.caption"
        name="email"
        icon-no-border
        class="w-full"
        icon="icon icon-user"
        icon-pack="feather"
      />
      <vs-input
        label="Key"
        placeholder="Key"
        v-model="requestModule.moduleKey"
        name="email"
        icon-no-border
        class="w-full"
        icon="icon icon-user"
        icon-pack="feather"
      />
      <!-- <vs-input
        label="Simge"
        placeholder="Simge"
        v-model="requestModule.icon"
        name="email"
        icon-no-border
        class="w-full"
        icon="icon icon-user"
        icon-pack="feather"
      />-->
      <br />
      <vx-input-group class="mb-base">
        <vs-input
          title="Simge"
          v-model="requestModule.icon"
          placeholder="Simge"
        />

        <template slot="append">
          <div
            class="append-text bg-primary"
            @click="
              addIcon(
                'https://pixinvent.com/demo/vuexy-vuejs-admin-dashboard-template/demo-1/ui/feather'
              )
            "
          >
            <span>Simge</span>
          </div>
        </template>
      </vx-input-group>
      <vs-button
        style="width: 100%; margin-top: 10px"
        color="success"
        type="border"
        @click="addModule()"
        >Ekle</vs-button
      >
    </vs-popup>
    <!--MODULE END-->

    <!--ROLE START-->
    <vs-popup
      class="holamundo"
      title="Yeni Rol Ekle"
      :active.sync="addRolePopup"
    >
      <vs-input
        label="Başlık"
        placeholder="Başlık"
        v-model="requestRoleAdd.caption"
        name="email"
        icon-no-border
        class="w-full"
        icon="icon icon-user"
        icon-pack="feather"
      />
      <vs-select
        autocomplete
        class="selectExample w-full"
        label="Rol Tipi"
        v-model="requestRoleAdd.roleAccessType"
      >
        <vs-select-item :value="0" text="GENEL" />
        <vs-select-item :value="1" text="MÜŞTERİ ÖZEL" />
      </vs-select>
      <vs-select
        autocomplete
        class="selectExample w-full"
        label="Müşteri"
        v-model="requestRoleAdd.customerId"
        v-if="requestRoleAdd.roleAccessType == 1"
      >
        <vs-select-item
          :value="customer.id"
          :text="customer.caption"
          v-for="customer in customers"
          :key="customer.id"
        />
      </vs-select>
      <vs-button
        style="width: 100%; margin-top: 10px"
        color="success"
        type="border"
        @click="addRole()"
        >Ekle</vs-button
      >
    </vs-popup>
    <!--ROLE END-->

    <!--QUERY START-->
    <vs-popup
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

      <AceEditor
        style="margin-left: 10px; margin-top: 1%; font-size: 15px"
        v-model="selectedQuery.queryText"
        height="350px"
        width="97%"
        lang="sql"
        theme="monokai"
        :options="{
          tabSize: 4,
          showPrintMargin: false,
        }"
      />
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
        <vs-select-item :value="41" text="POSTGRE" />
        <vs-select-item :value="5" text="ALTERNATİF MSSQL2" />
        <vs-select-item :value="6" text="EXCEL" />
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

      <AceEditor
        style="margin-left: 10px; margin-top: 1%; font-size: 15px"
        v-model="requestQueryAdd.queryText"
        height="350px"
        width="97%"
        lang="sql"
        theme="monokai"
        :options="{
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
          class="vs-component vs-button mr-4 vs-button-primary vs-button-filled includeIcon"
        >
          <span class="vs-button-text vs-button--text">Şirket</span>
        </button>
        <button
          type="button"
          name="button"
          class="vs-component vs-button mr-4 vs-button-primary vs-button-filled includeIcon"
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
      </vs-select>-->
      <span>ERP Tipi</span>
      <v-select
        autocomplete
        label="erpTypeValue"
        :value="id"
        :options="erpTypes"
        v-model="requestQueryAdd.erpType"
      />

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
    <!--QUERY END-->
  </div>
</template>

<script>
import notify from "devextreme/ui/notify";
import services from "../../adminServices";
import StatisticsCardLine from "@/components/statistics-cards/StatisticsCardLine.vue";
import AceEditor from "vue2-ace-editor";
import "brace/theme/monokai";
import "brace/snippets/sql";
import "brace/mode/sql";

import PageView from "./components/pageView";
import PermissonView from "./components/permissonView";

import vSelect from "vue-select";

export default {
  data() {
    return {
      roles: [],
      tempRoles: [],
      modules: [],
      tempModules: [],
      permissions: [],
      querys: [],
      tempQuerys: [],
      wasSidebarOpen: null,
      popupActivo: false,
      addModulePopup: false,
      requestModule: {
        caption: "",
        moduleKey: "",
        icon: "",
      },
      pageDraw: false,
      permissionDraw: false,
      addRolePopup: false,
      selectedModule: 0,
      selectedRole: 0,
      detailsQueryPopup: false,
      selectedQuery: {},
      cmOptions: {
        styleActiveLine: true,
        lineNumbers: true,
        tabSize: 5,
        mode: "text/x-mysql",
        theme: "solarized light",
        line: true,
      },
      requestRoleAdd: {
        caption: "",
        roleAccessType: 0,
        customerId: 0,
      },
      customers: [],
      companys: [],
      addQueryPopup: false,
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
      },
      addPermissionPopup: false,
      requestPermission: {
        caption: "",
        permissionKey: "",
        permissionType: 0,
        permissionAccessType: 0,
        subPermissionId: 0,
        queryId: 0,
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
        {
          erpTypeValue: "AKINSOFT ERP",
          id: 2,
        },
        {
          erpTypeValue: "LOGO ERP",
          id: 3,
        },
        {
          erpTypeValue: "D7KSUPER ERP",
          id: 4,
        },
        {
          erpTypeValue: "DIA ERP",
          id: 5,
        },
        {
          erpTypeValue: "MICRO ERP",
          id: 6,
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
      detailPermissionPopup: false,
      selectedPermission: {},
      search: "",
      searchRole: "",
      searchQuerys: "",
    };
  },
  metaInfo() {
    return {
      title: "Home",
    };
  },
  methods: {
    searchResultQuerys(data) {
      if (data.length > 2) {
        this.querys = this.tempQuerys.filter((item) => {
          return (
            item.caption.toLowerCase().includes(data.toLowerCase()) ||
            item.queryKey.toLowerCase().includes(data.toLowerCase())
          );
        });
      } else {
        this.querys = this.tempQuerys;
      }
      //   return tempRecipes
    },
    searchResultModule(data) {
      if (data.length > 2) {
        this.modules = this.tempModules.filter((item) => {
          return item.caption.toLowerCase().includes(data.toLowerCase());
        });
      } else {
        this.modules = this.tempModules;
      }
      //   return tempRecipes
    },
    addComKey() {
      this.requestQueryAdd.queryText += "{Company_Name}";
    },
    addComYear() {
      this.requestQueryAdd.queryText += "{Company_Year}";
    },
    addIcon(url) {
      window.open(url, "_blank");
    },
    searchResultRole(data) {
      if (data.length > 2) {
        this.roles = this.tempRoles.filter((item) => {
          return item.caption.toLowerCase().includes(data.toLowerCase());
        });
      } else {
        this.roles = this.tempRoles;
      }
    },
    async getUsers() {
      this.users = await services.get("User/GetUsers", this);
    },
    async getCompany() {
      this.companys = await services.get("Company/GetCompany", this);
    },
    async getCustomers() {
      this.customers = await services.get("Customer/GetCustomers", this);
    },
    async getRoles() {
      this.roles = await services.get("Role/GetRoles", this);
      this.tempRoles = this.roles;
    },
    async getModules() {
      this.modules = await services.get("Module/GetModules", this);
      this.tempModules = this.modules;
    },
    async getPermission() {
      this.permissions = await services.get("Permission/GetPermissions", this);
    },
    async getQueries() {
      this.querys = await services.get("Query/GetQueries", this);
      this.tempQuerys = this.querys;
    },
    async updateCustomer() {
      await services.post("Company/UpdateCompany", this.selectedCustomer, this);
      notify("Firma Güncellendi", "success", 1500);
      this.popupActivo = false;
    },
    async deleteCustomer() {
      await services.get(
        "Customer/DeleteCustomer/" + this.selectedCustomer.id,
        this
      );
      notify("Firma Silindi", "success", 1500);
      this.getData();
    },
    async addModule() {
      await services.post("Module/AddModule", this.requestModule, this);
      notify("Modül Eklendi", "success", 1500);
      this.getModules();
      this.requestModule.caption = "";
      this.requestModule.moduleKey = "";
      this.requestModule.icon = "";
      this.addModulePopup = false;
    },
    async addQuery() {
      this.requestQueryAdd.erpType = this.requestQueryAdd.erpType.id;
      this.requestQueryAdd.erpDbType = this.requestQueryAdd.erpDbType.id;
      await services.post("Query/AddQuery", this.requestQueryAdd, this);
      notify("Sorgu Eklendi", "success", 1500);
      this.getQueries();
      this.requestQueryAdd.caption = "";
      this.requestQueryAdd.queryKey = "";
      this.requestQueryAdd.queryText = "";
      this.requestQueryAdd.erpDbType = "";
      this.requestQueryAdd.erpType = "";
      this.addQueryPopup = false;
    },
    async addPermission() {
      await services.post(
        "Permission/AddPermission",
        this.requestPermission,
        this
      );
      notify("Sorgu Eklendi", "success", 1500);
      this.getPermission();
      this.addPermissionPopup = false;
    },
    async updatePermission() {
      await services.post(
        "Permission/UpdatePermission",
        this.selectedPermission,
        this
      );
      notify("Sorgu Eklendi", "success", 1500);
      this.getPermission();
      this.addPermissionPopup = false;
    },
    async updateQuery() {
      await services.post("Query/UpdateQuery", this.selectedQuery, this);
      notify("Sorgu Eklendi", "success", 1500);
      this.getQueries();
      this.detailsQueryPopup = false;
    },
    async addRole() {
      if (this.requestRoleAdd.roleAccessType === 0) {
        this.requestRoleAdd.customerId = null;
      }
      await services.post("Role/AddRole", this.requestRoleAdd, this);
      notify("Rol Eklendi", "success", 1500);
      this.requestRoleAdd.caption = "";
      this.requestRoleAdd.roleAccessType = 0;
      this.getRoles();
      this.addRolePopup = false;
    },
    changeText() {},
    selectModuleWithPage(val) {
      this.selectedModule = val;
      this.pageDraw = true;
    },
    selectRoleWithPermission(val) {
      this.selectedRole = val;
      this.permissionDraw = true;
    },
    selectPermission(val) {
      this.selectedPermission = val;
      this.detailPermissionPopup = true;
    },
    tooglePage(val = false) {
      this.pageDraw = val;
      this.permissionDraw = val;
    },
    openQuery(val) {
      this.selectedQuery = val;
      this.detailsQueryPopup = true;
    },
    ToString(val) {
      var response = "";
      response =
        val.id +
        " - " +
        (val.erpType == 0 ? "DinamoERP" : "FreeDomERP") +
        " - " +
        (val.erpDbType == 0 ? "MSSQL" : "ORACLE") +
        " - " +
        val.queryKey;
      return response;
    },
  },
  components: {
    StatisticsCardLine,
    PageView,
    PermissonView,
    "v-select": vSelect,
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
    this.getCustomers();
    this.getRoles();
    this.getModules();
    this.getPermission();
    this.getQueries();
    this.getCompany();
    this.getUsers();
  },

  beforeDestroy() {
    if (!this.wasSidebarOpen) this.$store.commit("TOGGLE_REDUCE_BUTTON", false);
  },
};
</script>

<style lang="scss">
@import "@/assets/scss/vuexy/pages/profile.scss";

/*
 *  STYLE 3
 */
.style-3::-webkit-scrollbar-track {
  -webkit-box-shadow: inset 0 0 6px rgba(0, 0, 0, 0.3);
  background-color: #f5f5f5;
}

.style-3::-webkit-scrollbar {
  width: 6px;
  background-color: #f5f5f5;
}

.style-3::-webkit-scrollbar-thumb {
  background-color: rgba(var(--vs-primary), 0.7);
}

.vs-select--options {
  z-index: 530014 !important;
}
</style>
