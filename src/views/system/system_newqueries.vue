<template>
  <vx-card>
    <div class="vx-row w-full">
      <div class="vx-col lg:w-6/12">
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
      </div>
      <div class="vx-col lg:w-6/12">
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
      </div>
    </div>
    <div class="vx-row" margin-top="2%">
      <div class="vx-col w-full">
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
      </div>
    </div>
    <div class="vx-row" style="margin-top: 10px">
      <div class="vx-col w-full lg:w-8/12">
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
      </div>
      <div class="vx-col w-full lg:w-2/12">
        <vs-button
          color="primary"
          icon="icon-print"
          icon-pack="feather"
          style="margin-top: 22px; width: 90%"
          @click="addComKey"
        >
          Şirket
        </vs-button>
      </div>
      <div
        class="vx-col w-full lg:w-2/12"
        style="height: 100%; padding-left: 3px; padding-right: 3px"
      >
        <vs-button
          color="success"
          icon="icon-print"
          icon-pack="feather"
          @click="addComYear"
          style="margin-top: 22px; width: 90%"
        >
          Şirket Yılı
        </vs-button>
      </div>
    </div>
    <!-- Sorgu satırı -->
    <div class="vx-row" style="margin-top: 10px">
      <div class="vx-col w-full lg:w-6/12">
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
      </div>
      <div class="vx-col w-full lg:w-6/12">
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
      </div>
    </div>
    <div class="vx-row">
      <div class="vx-col w-full lg:w-6/12">
        <vs-select
          autocomplete
          class="selectExample w-full"
          label="ERP Tipi"
          v-model="requestQueryAdd.erpType"
        >
          <vs-select-item :value="0" text="DİNAMO ERP" />
          <vs-select-item :value="1" text="FREEDOM ERP" />
          <vs-select-item :value="2" text="LOGO ERP" />
        </vs-select>
      </div>
      <div class="vx-col w-full lg:w-6/12">
        <vs-select
          autocomplete
          class="selectExample w-full"
          label="Veritabanı Tipi"
          v-model="requestQueryAdd.erpDbType"
        >
          <vs-select-item :value="0" text="MSSQL" />
          <vs-select-item :value="1" text="ORACLE" />
          <vs-select-item :value="2" text="IBMDB2" />
        </vs-select>
      </div>
    </div>
    <div class="vx-row" style="margin-top: 20px">
      <div class="vx-col w-full lg:w-6/12">
        <vs-textarea
          v-model="requestQueryAdd.reftext01"
          label="Açıklama Alanı"
          height="100px"
        />
      </div>
      <div class="vx-col w-full lg:w-6/12">
        <vs-textarea
          v-model="requestQueryAdd.reftext02"
          label="Yedek Alanı"
          height="100px"
        />
      </div>
    </div>

    <div class="vx-row">
      <div class="vx-col w-full">
        <vs-button
          style="width: 100%; margin-top: 10px"
          color="success"
          type="border"
          @click="addQuery()"
          >Ekle</vs-button
        >
      </div>
    </div>
  </vx-card>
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
import AceEditor from "vue2-ace-editor";
import "brace/theme/monokai";
import "brace/snippets/sql";
import "brace/mode/sql";
import "brace/theme/dracula";

export default {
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
    AceEditor,
  },

  name: "auto-complete",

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

      filterBuilderPopupPosition: {
        of: window,
        at: "top",
        my: "top",
        offset: { y: 10 },
      },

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
        reftext01: "",
        reftext02: "",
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
    addComKey() {
      this.requestQueryAdd.queryText += "{Company_Name}";
    },
    addComYear() {
      this.requestQueryAdd.queryText += "{Company_Year}";
    },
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
  },
  beforeDestroy() {
    if (!this.wasSidebarOpen) this.$store.commit("TOGGLE_REDUCE_BUTTON", false);
  },
};
</script>
 
<style lang="css" scoped>
.auto-complete {
}
</style>