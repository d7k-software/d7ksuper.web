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
          @click="openAddPopup()"
          >Yeni Etiket Ekle</vs-button
        >
        <vs-button
          style="margin-left: 5px; float: right"
          color="warning"
          type="filled"
          icon-pack="feather"
          icon="icon-refresh-ccw"
          @click="getData()"
          >Listele</vs-button
        >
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
            <DxColumn
              data-field="id"
              caption="ID"
              :visible="false"
              sort-order="desc"
            />
            <DxColumn data-field="key" caption="Key" :width="250" />
            <DxColumn
              data-field="customer.caption"
              caption="Müşteri Adı"
              :width="160"
            />
            <DxColumn
              data-field="company.caption"
              caption="Firma Adı"
              :width="160"
            />
            <DxColumn
              data-field="user.email"
              caption="Kullanıcı"
              :width="250"
            />
            <DxColumn
              data-field="bagliComponent"
              caption="Baglı Komponent"
              :width="250"
            />
            <DxColumn data-field="labelData" caption="Etiket" />

            <DxColumn data-field="rowLabelData" caption="Etiket Satırı" />
            <DxColumn data-field="wrapCount" caption="Karakter Sayısı" />
            <DxColumn data-field="etiketBoyut" caption="Etiket Boyutu" />

            <DxColumn
              caption="İşlem"
              cell-template="settingTemplate"
              :width="220"
            />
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
                    @click="openEditPopup(data.data)"
                  ></vs-button>
                </vx-tooltip>
                <vx-tooltip text="Kopyala">
                  <vs-button
                    style="margin-left: 5px"
                    radius
                    color="warning"
                    type="filled"
                    icon-pack="feather"
                    icon="icon-copy"
                    @click="copyLabel(data.data)"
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
                    color="warning"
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
      title="Etiket Düzenle"
      height="auto"
      :active.sync="popupActivo"
    >
      <div class="vx-row mt-3">
        <div class="vx-col w-full">
          <vs-input
            style="width: 100%"
            label="Key"
            v-model="selectedLabel.key"
          />
        </div>
      </div>
      <div class="vx-row mt-3">
        <div class="vx-col w-full">
          <vs-textarea label="Etiket" v-model="selectedLabel.labelData" />
        </div>
      </div>
      <div class="vx-row mt-3">
        <div class="vx-col w-full">
          <vs-textarea
            label="Etiket Satırı"
            v-model="selectedLabel.rowLabelData"
          />
        </div>
      </div>
      <div class="vx-row mt-3">
        <div class="vx-col w-full">
          <vs-select
            autocomplete
            class="w-full"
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
        </div>
      </div>
      <div class="vx-row mt-3">
        <div class="vx-col w-full">
          <vs-select
            autocomplete
            label="Firma"
            class="w-full"
            v-model="selectedLabel.companyId"
          >
            <vs-select-item
              :value="company.id"
              :text="company.caption"
              v-for="(company, index) in selcompanies"
              :key="index"
            />
          </vs-select>
        </div>
      </div>
      <div class="vx-row mt-3">
        <div class="vx-col w-full">
          <vs-select
            autocomplete
            label="Kullanıcı"
            class="w-full"
            v-model="selectedLabel.userId"
          >
            <vs-select-item
              :value="user.id"
              :text="user.email"
              v-for="(user, index) in users"
              :key="index"
            />
          </vs-select>
        </div>
      </div>
      <div class="vx-row mt-3">
        <div class="vx-col w-full">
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
        </div>
      </div>
      <div class="vx-row mt-3">
        <div class="vx-col w-full">
          <vs-input
            class="w-full"
            label="Karakter Sayısı - HTML ise maximum satır sayısı"
            v-model="selectedLabel.wrapCount"
          />
        </div>
      </div>
      <div class="vx-row mt-3">
        <div class="vx-col w-full">
          <vs-select
            autocomplete
            class="w-full"
            label="Etiket Boyutu"
            v-model="selectedLabel.etiketBoyut"
          >
            <vs-select-item value="A4" text="A4" />
            <vs-select-item value="A5" text="A5" />
            <vs-select-item value="65X40" text="65X40" />
            <vs-select-item value="100X40" text="100X40" />
            <vs-select-item value="100X70" text="100X70" />
            <vs-select-item value="100X80" text="100X80" />
            <vs-select-item value="100X100" text="100X100" />
            <vs-select-item value="100X120" text="100X120" />
            <vs-select-item value="170X100" text="170X100" />
          </vs-select>
        </div>
      </div>
      <div class="vx-row mt-8">
        <div class="vx-col w-full">
          <vs-button
            class="w-full"
            color="success"
            type="border"
            @click="updateLabel()"
            >Güncelle</vs-button
          >
        </div>
      </div>
    </vs-popup>
    <vs-popup
      class="holamundo"
      title="Yeni Etiket Ekle"
      height="auto"
      :active.sync="popupAdd"
    >
      <div class="vx-row mt-3">
        <div class="vx-col w-full">
          <vs-input
            style="width: 100%"
            label="Key"
            v-model="requestLabel.key"
          />
        </div>
      </div>
      <div class="vx-row mt-3">
        <div class="vx-col w-full">
          <vs-textarea label="Etiket" v-model="requestLabel.labelData" />
        </div>
      </div>
      <div class="vx-row mt-3">
        <div class="vx-col w-full">
          <vs-textarea
            label="Etiket Satırı"
            v-model="requestLabel.rowLabelData"
          />
        </div>
      </div>
      <div class="vx-row mt-3">
        <div class="vx-col w-full">
          <vs-select
            autocomplete
            label="Müşteri"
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
        </div>
      </div>
      <div class="vx-row mt-3">
        <div class="vx-col w-full">
          <vs-select
            autocomplete
            label="Firma"
            class="selectExample w-full"
            v-model="requestLabel.companyId"
          >
            <vs-select-item
              :value="company.id"
              :text="company.caption"
              v-for="(company, index) in companies"
              :key="index"
            />
          </vs-select>
        </div>
      </div>
      <div class="vx-row mt-3">
        <div class="vx-col w-full">
          <vs-select
            autocomplete
            label="Kullanıcı"
            class="w-full"
            v-model="requestLabel.userId"
          >
            <vs-select-item
              :value="user.id"
              :text="user.email"
              v-for="(user, index) in users"
              :key="index"
            />
          </vs-select>
        </div>
      </div>

      <div class="vx-row mt-3">
        <div class="vx-col w-full">
          <vs-select
            autocomplete
            label="Komponent"
            class="selectExample w-full"
            v-model="requestLabel.bagliComponent"
          >
            <vs-select-item
              :value="kopm.componentKey"
              :text="kopm.caption"
              v-for="(kopm, index) in kopms"
              :key="index"
            />
          </vs-select>
        </div>
      </div>
      <div class="vx-row mt-3">
        <div class="vx-col w-full">
          <vs-input
            style="width: 100%"
            label="Karakter Sayısı - HTML ise maximum satır sayısı"
            v-model="requestLabel.wrapCount"
          />
        </div>
      </div>
      <div class="vx-row mt-3">
        <div class="vx-col w-full">
          <vs-select
            autocomplete
            class="selectExample w-full"
            label="Etiket Boyutu"
            v-model="requestLabel.etiketBoyut"
          >
            <vs-select-item value="A4" text="A4" />
            <vs-select-item value="A5" text="A5" />
            <vs-select-item value="65X40" text="65X40" />
            <vs-select-item value="100X40" text="100X40" />
            <vs-select-item value="100X70" text="100X70" />
            <vs-select-item value="100X80" text="100X80" />
            <vs-select-item value="100X100" text="100X100" />
            <vs-select-item value="100X120" text="100X120" />
            <vs-select-item value="170X100" text="170X100" />
          </vs-select>
        </div>
      </div>
      <div class="vx-row mt-3">
        <div class="vx-col w-full">
          <vs-button
            style="width: 100%; margin-top: 30px"
            color="success"
            type="border"
            @click="addLabel()"
            >Kaydet</vs-button
          >
        </div>
      </div>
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
import vSelect from "vue-select";
export default {
  data() {
    return {
      selectedCustomer: [],
      selectedCompany: [],
      selectedLabel: "",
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
        offset: { y: 10 },
      },
      requestLabel: {
        key: "",
        customerId: null,
        labelData: "",
        bagliComponent: "",
        wrapCount: 0,
        rowLabelData: "",
        companyId: null,
        etikeyBoyut: null,
        userId: null,
      },
      popupActivo: false,
      popupAdd: false,
      users: [],
    };
  },
  metaInfo() {
    return {
      title: "Home",
    };
  },
  methods: {
    normalizePrinterLabelPayload(label) {
      ["customerId", "companyId", "userId"].forEach((key) => {
        if (label[key] === null || label[key] === "" || label[key] === 0) {
          label[key] = null;
        }
      });
      if (label.customerId === null) {
        label.companyId = null;
      }
      return label;
    },
    async openEditPopup(label) {
      this.selectedLabel = label;
      this.popupActivo = true;
      if (label.customerId) {
        await this.getCompanysel(label.customerId);
      } else {
        this.selcompanies = [];
      }
    },
    async openAddPopup() {
      this.requestLabel.key = "";
      this.requestLabel.labelData = "";
      this.requestLabel.rowLabelData = "";
      this.requestLabel.customerId = null;
      this.requestLabel.companyId = null;
      this.requestLabel.etiketBoyut = null;
      this.requestLabel.userId = null;
      this.requestLabel.wrapCount = "";
      this.popupAdd = true;
      this.bagliComponent = null;
    },
    async copyLabel(data) {
      this.requestLabel.wrapCount = parseInt(this.requestLabel.wrapCount);
      this.requestLabel.key = data.key;
      this.requestLabel.labelData = data.labelData;
      this.requestLabel.rowLabelData = data.rowLabelData;
      this.requestLabel.customerId =
        data.customerId || (data.customer && data.customer.id) || null;
      this.requestLabel.companyId =
        data.companyId || (data.company && data.company.id) || null;
      this.requestLabel.etiketBoyut = data.etiketBoyut;
      this.requestLabel.userId = null;
      this.requestLabel.wrapCount = data.wrapCount;
      this.popupAdd = true;
      if (this.requestLabel.customerId) {
        await this.getCompany(this.requestLabel.customerId);
      } else {
        this.companies = [];
      }
    },
    async getData() {
      this.labels = await services.get("Printer/GetPrinterLabel", this);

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
      this.normalizePrinterLabelPayload(this.requestLabel);
      this.requestLabel.wrapCount = parseInt(this.requestLabel.wrapCount);

      await services.post("Printer/AddPrinterLabel", this.requestLabel, this);
      this.popupAdd = false;
      this.requestLabel.key = "";
      this.requestLabel.labelData = "";
      this.requestLabel.rowLabelData = "";
      this.requestLabel.customerId = null;
      this.requestLabel.companyId = null;
      this.requestLabel.etiketBoyut = null;
      this.requestLabel.userId = null;
      this.requestLabel.wrapCount = "";
      notify("Etiket Eklendi", "success", 1500);
      this.labels = await services.get("Printer/GetPrinterLabel", this);
    },
    selectLabel(val) {
      this.popupActivo = true;
      this.selectedLabel = val.values;
    },
    async getCompany(customerId) {
      this.companies = [];
      if (customerId == null || customerId === "" || customerId === 0) {
        this.requestLabel.companyId = null;
        return;
      }
      this.requestLabel.companyId = null;
      await services
        .get("Company/GetCompaniesByCustomerId?customerId=" + customerId, this)
        .then((response) => {
          this.companies = response;
        });
    },
    async getCompanysel(customerId) {
      this.selcompanies = [];
      if (customerId == null || customerId === "" || customerId === 0) {
        this.selectedLabel.companyId = null;
        return;
      }
      await services
        .get("Company/GetCompaniesByCustomerId?customerId=" + customerId, this)
        .then((response) => {
          this.selcompanies = response;
        });
    },
    async updateLabel() {
      if (
        this.selectedLabel.etiketBoyut == null ||
        this.selectedLabel.etiketBoyut == ""
      ) {
        notify("Etiket Boyutu Zorunlu", "error", 1500);
        return;
      }
      this.normalizePrinterLabelPayload(this.selectedLabel);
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
    },
    async getUsers() {
      var response = await this.$http.get("v1/User/GetAllUsers", this);
      this.users = response.data.data;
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
    "v-select": vSelect,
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
    this.getUsers();
  },
  beforeDestroy() {
    if (!this.wasSidebarOpen) this.$store.commit("TOGGLE_REDUCE_BUTTON", false);
  },
};
</script>

<style lang="scss"></style>
