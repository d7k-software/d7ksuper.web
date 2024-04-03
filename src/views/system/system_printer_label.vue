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
        >Yeni Etiket Ekle</vs-button>
        <vx-card class="mt-base">
          <DxDataGrid
            :data-source="labels"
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
            <DxColumn data-field="id" caption="ID" :visible="false" sort-order="desc" />
            <DxColumn data-field="key" caption="Key" :width="250" />
            <DxColumn data-field="customer.caption" caption="Müşteri Adı" :width="160" />
            <DxColumn data-field="company.caption" caption="Firma Adı" :width="160" />
            <DxColumn data-field="bagliComponent" caption="Baglı Komponent" :width="250" />
            <DxColumn data-field="labelData" caption="Etiket" />

            <DxColumn data-field="rowLabelData" caption="Etiket Satırı" />
            <DxColumn data-field="wrapCount" caption="Karakter Sayısı" />
            <DxColumn data-field="etiketBoyut" caption="Etiket Boyutu" />

            <DxColumn caption="İşlem" cell-template="settingTemplate" />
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
                        selectedLabel = data.data;
                      }
                    "
                  ></vs-button>
                </vx-tooltip>
                <vx-tooltip text="Sil">
                  <vs-button
                    style="margin-left: 5px"
                    radius
                    color="danger"
                    type="filled"
                    icon-pack="feather"
                    icon="icon-delete"
                    @click="
                      () => {
                        //popupActivo = true;
                        selectedLabel = data.data;
                        deleteLabel();
                      }
                    "
                  ></vs-button>
                </vx-tooltip>

                <vx-tooltip text="Etiketi Görüntüle">
                  <vs-button
                    style="margin-left: 5px"
                    radius
                    color="danger"
                    type="filled"
                    icon-pack="feather"
                    icon="icon-flag"
                    @click="
                      () => {
                        //popupActivo = true;
                        selectedLabel = data.data;
                        OpenLabel(
                          'http://api.labelary.com/v1/printers/8dpmm/labels/4x6/0/'
                        );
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
    <vs-popup class="holamundo" title="Etiket Düzenle" height="auto" :active.sync="popupActivo">
      <vs-input style="width: 100%" label="Key" v-model="selectedLabel.key" />
      <br />
      <vs-textarea label="Etiket" v-model="selectedLabel.labelData" />

      <vs-textarea label="Etiket Satırı" v-model="selectedLabel.rowLabelData" />

      <vs-select
        autocomplete
        class="selectExample w-full"
        label="Müşteri"
        v-model="selectedLabel.customerId"
        @change="getCompanysel(selectedLabel.customerId)"
      >
        <vs-select-item
          :value="labelCustomers.id"
          :text="labelCustomers.caption"
          v-for="(labelCustomers, index) in labelCustomers"
          :key="index"
        />
      </vs-select>

      <vs-select
        autocomplete
        label="Firma"
        class="selectExample w-full"
        v-model="selectedLabel.companyId"
      >
        <vs-select-item
          :value="company.id"
          :text="company.caption"
          v-for="(company, index) in selcompanies"
          :key="index"
        />
      </vs-select>

      <vs-select
        autocomplete
        class="selectExample w-full"
        label="Komponent"
        v-model="selectedLabel.bagliComponent"
      >
        <vs-select-item
          :value="kopm.componentKey"
          :text="kopm.caption"
          v-for="(kopm, index) in kopms"
          :key="index"
        />
      </vs-select>

      <vs-input
        style="width: 100%"
        label="Karakter Sayısı - HTML ise maximum satır sayısı"
        v-model="selectedLabel.wrapCount"
      />
      <vs-select
        autocomplete
        class="selectExample w-full"
        label="Etiket Boyutu"
        v-model="selectedLabel.etiketBoyut"
      >
        <vs-select-item value="100X70" text="100X70" />
        <vs-select-item value="100X80" text="100X80" />
        <vs-select-item value="100X100" text="100X100" />
      </vs-select>
      <vs-button
        style="width: 100%; margin-top: 10px"
        color="success"
        type="border"
        @click="updateLabel()"
      >Güncelle</vs-button>
    </vs-popup>
    <vs-popup class="holamundo" title="Yeni Etiket Ekle" height="auto" :active.sync="popupAdd">
      <vs-input style="width: 100%" label="Key" v-model="requestLabel.key" />
      <br />
      <vs-textarea label="Etiket" v-model="requestLabel.labelData" />
      <vs-textarea label="Etiket Satırı" v-model="requestLabel.rowLabelData" />

      <span>Müşteri</span>
      <vs-select
        autocomplete
        class="selectExample w-full"
        v-model="requestLabel.customerId"
        @change="getCompany(requestLabel.customerId)"
      >
        <vs-select-item
          :value="labelCustomers.id"
          :text="labelCustomers.caption"
          v-for="(labelCustomers, index) in labelCustomers"
          :key="index"
        />
      </vs-select>

      <span>Firma</span>
      <vs-select autocomplete class="selectExample w-full" v-model="requestLabel.companyId">
        <vs-select-item
          :value="company.id"
          :text="company.caption"
          v-for="(company, index) in companies"
          :key="index"
        />
      </vs-select>

      <span>Komponent</span>

      <vs-select autocomplete class="selectExample w-full" v-model="requestLabel.bagliComponent">
        <vs-select-item
          :value="kopm.componentKey"
          :text="kopm.caption"
          v-for="(kopm, index) in kopms"
          :key="index"
        />
      </vs-select>
      <vs-input
        style="width: 100%"
        label="Karakter Sayısı - HTML ise maximum satır sayısı"
        v-model="requestLabel.wrapCount"
      />
      <vs-select
        autocomplete
        class="selectExample w-full"
        label="Etiket Boyutu"
        v-model="requestLabel.etiketBoyut"
      >
        <vs-select-item value="100X70" text="100X70" />
        <vs-select-item value="100X80" text="100X80" />
        <vs-select-item value="100X100" text="100X100" />
      </vs-select>
      <vs-button
        style="width: 100%; margin-top:30px"
        color="success"
        type="border"
        @click="addLabel()"
      >Kaydet</vs-button>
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
  DxScrolling
} from "devextreme-vue/data-grid";
import notify from "devextreme/ui/notify";
import services from "../../adminServices";
import vSelect from "vue-select";
export default {
  data() {
    return {
      selectedCustomer: [],
      selectedCompany: [],
      selectedLabel: [],
      labels: [],
      companies: [],
      selcompanies: [],
      labelCustomers: [],
      selectedCustomerId: 0,
      isNavOpen: false,
      newsData: [],
      kopms: [],
      wasSidebarOpen: null,
      pageSizes: [50, 100, 200, 500],
      filterBuilderPopupPosition: {
        of: window,
        at: "top",
        my: "top",
        offset: { y: 10 }
      },
      requestLabel: {
        key: "",
        customerId: 0,
        labelData: "",
        bagliComponent: "",
        wrapCount: 0,
        rowLabelData: "",
        companyId: null,
        etikeyBoyut: null
      },
      popupActivo: false,
      popupAdd: false
    };
  },
  metaInfo() {
    return {
      title: "Home"
    };
  },
  methods: {
    async getData() {
      this.labels = await services.get("Printer/GetPrinterLabel", this);
      console.log(this.labels);
      await this.getCustomer();
      await this.getKomps();
    },
    async getCustomer() {
      this.labelCustomers = await services.get(
        "Printer/GetPrinterLabelCustomer",
        this
      );
    },
    async getKomps() {
      this.kopms = await services.get("Component/GetComponents", this);
    },
    async addLabel() {
      // if (
      //   this.requestLabel.etiketBoyut == null ||
      //   this.requestLabel.etiketBoyut == ""
      // ) {
      //   notify("Etiket Boyutu Zorunlu", "error", 1500);
      //   return;
      // }
      this.requestLabel.wrapCount = parseInt(this.requestLabel.wrapCount);

      await services.post("Printer/AddPrinterLabel", this.requestLabel, this);
      this.popupAdd = false;
      this.requestLabel.key = "";
      this.requestLabel.labelData = "";
      this.requestLabel.rowLabelData = "";
      this.requestLabel.customerId = "";
      this.requestLabel.companyId == null;
      this.requestLabel.etiketBoyut == null;

      this.requestLabel.wrapCount = "";
      notify("Etiket Eklendi", "success", 1500);
      this.labels = await services.get("Printer/GetPrinterLabel", this);
    },
    selectLabel(val) {
      this.popupActivo = true;
      this.selectedLabel = val.values;
    },
    async getCompany(customerId) {
      if (customerId != 0) {
        this.companies = [];
        this.requestLabel.companyId = null;

        await services
          .get(
            "Company/GetCompaniesByCustomerId?customerId=" + customerId,
            this
          )
          .then(response => {
            this.companies = response;
          });
      }
    },
    async getCompanysel(customerId) {
      if (customerId != 0) {
        this.selcompanies = [];

        await services
          .get(
            "Company/GetCompaniesByCustomerId?customerId=" + customerId,
            this
          )
          .then(response => {
            this.selcompanies = response;
          });
      }
    },
    async updateLabel() {
      if (
        this.selectedLabel.etiketBoyut == null ||
        this.selectedLabel.etiketBoyut == ""
      ) {
        notify("Etiket Boyutu Zorunlu", "error", 1500);
        return;
      }
      this.selectedLabel.wrapCount = parseInt(this.selectedLabel.wrapCount);

      await services.post(
        "Printer/UpdatePrinterLabel",
        this.selectedLabel,
        this
      );

      this.popupActivo = false;
      this.getData();
      notify("Etiketler Güncellendi", "success", 1500);
    },
    async deleteLabel() {
      await services.get(
        `Printer/DeletePrinterLabel?id=${this.selectedLabel.id}`,
        this
      );
      notify("Etiket Silindi", "success", 1500);
      this.getData();
    },
    OpenLabel(url) {
      var res = url + this.selectedLabel.labelData;
      window.open(res, "_blank");
    }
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
    "v-select": vSelect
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
        return;
    }
    this.wasSidebarOpen = this.$store.state.reduceButton;
    this.$store.commit("TOGGLE_REDUCE_BUTTON", true);
    this.getData();
  },
  beforeDestroy() {
    if (!this.wasSidebarOpen) this.$store.commit("TOGGLE_REDUCE_BUTTON", false);
  }
};
</script>

<style lang="scss">