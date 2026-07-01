<template>
  <div>
    <vs-button
      style="margin-left: 5px; float: right"
      color="success"
      type="filled"
      icon-pack="feather"
      icon="icon-plus"
      @click="openAddPopup"
    >
      Yeni Kriter Ekle
    </vs-button>
    <vx-card style="margin-top: -7px; float: right">
      <div class="vx-row">
        <div class="vx-col w-full lg:w-3/12">
          <small>Müşteri</small>
          <vs-select
            autocomplete
            class="selectExample w-full"
            v-model="searchModel.customerId"
            @input="onSearchCustomerChange"
          >
            <vs-select-item :value="null" text="Tümü" />
            <vs-select-item
              :value="customer.id"
              :text="customer.caption"
              v-for="customer in customers"
              :key="customer.id"
            />
          </vs-select>
        </div>
        <div class="vx-col w-full lg:w-3/12">
          <small>Query Key</small>
          <vs-input
            class="w-full"
            placeholder="Query key ara"
            v-model="searchModel.queryKey"
            icon-no-border
          />
        </div>
        <div class="vx-col w-full lg:w-2/12">
          <small>Kullanıcı</small>
          <vs-select
            autocomplete
            class="selectExample w-full"
            v-model="searchModel.userId"
            :disabled="!searchModel.customerId"
          >
            <vs-select-item :value="null" text="Tümü" />
            <vs-select-item
              :value="user.id"
              :text="user.email"
              v-for="user in searchUsers"
              :key="user.id"
            />
          </vs-select>
        </div>
        <div class="vx-col w-full lg:w-1/12">
          <vs-button
            color="blue"
            icon-pack="feather"
            icon="icon-refresh-ccw"
            class="w-full mt-5"
            @click="clearSearch"
          >
            Temizle
          </vs-button>
        </div>
        <div class="vx-col w-full lg:w-1/12">
          <vs-button
            color="primary"
            style="margin-top: 15px; width: 100%; padding: 11px"
            icon-pack="feather"
            icon="icon-search"
            class="w-full"
            @click="searchList"
          >
            Ara Listele
          </vs-button>
        </div>
        <div class="vx-col w-full lg:w-2/12">
          <vs-button
            color="danger"
            icon-pack="feather"
            icon="icon-list"
            class="w-full mt-5"
            @click="loadAll"
          >
            Tümünü Listele
          </vs-button>
        </div>
      </div>

      <div class="vx-row mt-2">
        <div class="vx-col w-full">
          <span style="color: red">
            <b>NOT:</b> Müşteri bazlı kriterler tüm kullanıcılar için
            geçerlidir. Kullanıcı seçilirse sadece o kullanıcıya özel değer
            uygulanır. Aynı müşteri ve query key kombinasyonu tekrar eklenemez.
          </span>
        </div>
      </div>

      <div class="vx-row mt-0">
        <div class="vx-col w-full">
          <DxDataGrid
            :data-source="items"
            :remote-operations="false"
            :allow-column-resizing="true"
            :allow-column-reordering="true"
            column-resizing-mode="widget"
            :row-alternation-enabled="true"
            :column-min-width="50"
            :show-borders="true"
            height="67vh"
          >
            <DxFilterRow :visible="true" />
            <DxFilterPanel :visible="true" />
            <DxFilterBuilderPopup :position="filterBuilderPopupPosition" />
            <DxHeaderFilter :visible="true" />
            <DxSearchPanel :visible="true" :highlight-case-sensitive="true" />
            <DxColumn data-field="id" caption="Id" align="center" :width="70" />
            <DxColumn data-field="customerCaption" caption="Müşteri" />
            <DxColumn data-field="queryKey" caption="Sorgu Anahtarı" />
            <DxColumn data-field="key" caption="Key" :width="220" />
            <DxColumn data-field="value" caption="Value" :width="220" />
            <DxColumn data-field="userLabel" caption="Kullanıcı" :width="250" />
            <DxColumn
              caption="İşlem"
              cell-template="actionTemplate"
              :width="200"
              :allow-filtering="false"
              :allow-sorting="false"
            />
            <template #actionTemplate="{ data }">
              <div class="flex flex-wrap">
                <vx-tooltip text="Kopyala">
                  <vs-button
                    style="margin-left: 5px"
                    radius
                    color="warning"
                    type="filled"
                    icon-pack="feather"
                    icon="icon-copy"
                    @click="copyItem(data.data)"
                  />
                </vx-tooltip>
                <vx-tooltip text="Düzenle">
                  <vs-button
                    style="margin-left: 5px"
                    radius
                    color="primary"
                    type="filled"
                    icon-pack="feather"
                    icon="icon-edit"
                    @click="openEditPopup(data.data)"
                  />
                </vx-tooltip>
                <vx-tooltip text="Sil">
                  <vs-button
                    style="margin-left: 5px"
                    radius
                    color="danger"
                    type="filled"
                    icon-pack="feather"
                    icon="icon-trash"
                    @click="confirmDelete(data.data)"
                  />
                </vx-tooltip>
              </div>
            </template>
            <DxGroupPanel :visible="true" />
            <DxGrouping :auto-expand-all="true" />
            <DxPager
              :allowed-page-sizes="pageSizes"
              :show-page-size-selector="true"
            />
            <DxPaging :page-size="100" />
          </DxDataGrid>
        </div>
      </div>

      <vs-popup
        fullscreen
        class="holamundo kriter-popup"
        title="Yeni Kriter Ekle"
        :active.sync="popupAdd"
      >
        <vs-select
          autocomplete
          class="selectExample w-full"
          label="Müşteri"
          v-model="form.customerId"
          @input="onFormCustomerChange"
        >
          <vs-select-item
            :value="customer.id"
            :text="customer.caption"
            v-for="customer in customers"
            :key="customer.id"
          />
        </vs-select>
        <vs-input
          class="w-full"
          style="margin-top: 10px"
          label="Query Key"
          placeholder="StokListesi"
          v-model="form.queryKey"
        />
        <vs-input
          class="w-full"
          style="margin-top: 10px"
          label="Key"
          placeholder="@DepoKodu"
          v-model="form.key"
        />
        <div style="margin-top: 10px">
          <label class="vs-input--label">Value</label>
          <AceEditor
            style="margin-top: 6px; font-size: 15px"
            v-model="form.value"
            height="55vh"
            width="100%"
            lang="sql"
            :theme="themeSelect"
            :options="{
              tabSize: 4,
              showPrintMargin: false,
            }"
          />
        </div>
        <vs-select
          autocomplete
          class="selectExample w-full"
          style="margin-top: 10px"
          label="Kullanıcı (Opsiyonel)"
          v-model="form.userId"
          :disabled="!form.customerId"
        >
          <vs-select-item :value="null" text="Müşteri Geneli" />
          <vs-select-item
            :value="user.id"
            :text="user.email"
            v-for="user in formUsers"
            :key="user.id"
          />
        </vs-select>
        <vs-button
          style="width: 100%; margin-top: 10px"
          color="success"
          type="border"
          @click="addItem"
        >
          Ekle
        </vs-button>
      </vs-popup>

      <vs-popup
        fullscreen
        class="holamundo kriter-popup"
        title="Kriter Düzenle"
        :active.sync="popupEdit"
      >
        <vs-select
          autocomplete
          class="selectExample w-full"
          label="Müşteri"
          v-model="selectedItem.customerId"
          @input="onEditCustomerChange"
        >
          <vs-select-item
            :value="customer.id"
            :text="customer.caption"
            v-for="customer in customers"
            :key="customer.id"
          />
        </vs-select>
        <vs-input
          class="w-full"
          style="margin-top: 10px"
          label="Query Key"
          v-model="selectedItem.queryKey"
        />
        <vs-input
          class="w-full"
          style="margin-top: 10px"
          label="Key"
          v-model="selectedItem.key"
        />
        <div style="margin-top: 10px">
          <label class="vs-input--label">Value</label>
          <AceEditor
            style="margin-top: 6px; font-size: 15px"
            v-model="selectedItem.value"
            height="55vh"
            width="100%"
            lang="sql"
            :theme="themeSelect"
            :options="{
              tabSize: 4,
              showPrintMargin: false,
            }"
          />
        </div>
        <vs-select
          autocomplete
          class="selectExample w-full"
          style="margin-top: 10px"
          label="Kullanıcı (Opsiyonel)"
          v-model="selectedItem.userId"
          :disabled="!selectedItem.customerId"
        >
          <vs-select-item :value="null" text="Müşteri Geneli" />
          <vs-select-item
            :value="user.id"
            :text="user.email"
            v-for="user in editUsers"
            :key="user.id"
          />
        </vs-select>
        <vs-button
          style="width: 100%; margin-top: 10px"
          color="success"
          type="border"
          @click="updateItem"
        >
          Güncelle
        </vs-button>
      </vs-popup>
    </vx-card>
  </div>
</template>

<script>
import axios from "axios";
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
} from "devextreme-vue/data-grid";
import notify from "devextreme/ui/notify";
import AceEditor from "vue2-ace-editor";
import "brace/theme/monokai";
import "brace/snippets/sql";
import "brace/mode/sql";
import "brace/theme/kuroir";
import "brace/theme/xcode";
import "brace/theme/dreamweaver";
import "brace/ext/searchbox";

const adminBaseUrl = "https://adminapi.d7ksuper.com/api/";

export default {
  name: "SystemQueryDynamicKriter",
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
    AceEditor,
  },
  data() {
    return {
      themeSelect: "xcode",
      items: [],
      customers: [],
      searchUsers: [],
      formUsers: [],
      editUsers: [],
      usersCache: {},
      pageSizes: [50, 100, 200, 500],
      filterBuilderPopupPosition: {
        of: window,
        at: "top",
        my: "top",
        offset: { y: 10 },
      },
      searchModel: {
        customerId: null,
        queryKey: "",
        userId: null,
      },
      form: {
        customerId: null,
        queryKey: "",
        key: "",
        value: "",
        userId: null,
      },
      selectedItem: {},
      popupAdd: false,
      popupEdit: false,
    };
  },
  metaInfo() {
    return {
      title: "Dinamik Sorgu Kriterleri",
    };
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
    this.initPage();
  },
  beforeDestroy() {
    if (!this.wasSidebarOpen) this.$store.commit("TOGGLE_REDUCE_BUTTON", false);
  },
  methods: {
    getHeaders() {
      return {
        Authorization: `Bearer ${localStorage.getItem("UserToken")}`,
        ApiKey: "2120C63E-E82C-42C6-B222-820601C50647",
      };
    },
    mapListItems(list) {
      return (list || []).map((item) => ({
        ...item,
        userLabel: item.userId
          ? item.userFullName || item.userEmail
          : "Müşteri Geneli",
      }));
    },
    isBoolSuccess(response) {
      return response && response.succeeded && response.data !== false;
    },
    async adminGet(url) {
      const response = await axios.get(adminBaseUrl + url, {
        headers: this.getHeaders(),
      });
      return response.data;
    },
    async adminPost(url, body) {
      const response = await axios.post(adminBaseUrl + url, body, {
        headers: this.getHeaders(),
      });
      return response.data;
    },
    async initPage() {
      this.$vs.loading();
      try {
        const [customersRes, listRes] = await Promise.all([
          this.adminGet("Customer/GetCustomers"),
          this.adminGet("QueryDynamicKriter/GetQueryDynamicKriterList"),
        ]);
        this.customers = customersRes.data || [];
        this.items = this.mapListItems(listRes.data);
      } finally {
        this.$vs.loading.close();
      }
    },
    async loadUsersForCustomer(customerId) {
      if (!customerId) return [];
      if (this.usersCache[customerId]) return this.usersCache[customerId];

      const response = await this.adminGet(
        "User/GetUsersByCustomerId/" + customerId
      );
      const users = (response.data || []).map((u) => ({
        id: u.id,
        email: u.email,
        customerId: u.customerId,
      }));
      this.usersCache[customerId] = users;
      return users;
    },
    async onSearchCustomerChange(customerId) {
      this.searchModel.userId = null;
      this.searchUsers = customerId
        ? await this.loadUsersForCustomer(customerId)
        : [];
    },
    async onFormCustomerChange(customerId) {
      this.form.userId = null;
      this.formUsers = customerId
        ? await this.loadUsersForCustomer(customerId)
        : [];
    },
    async onEditCustomerChange(customerId) {
      this.selectedItem.userId = null;
      this.editUsers = customerId
        ? await this.loadUsersForCustomer(customerId)
        : [];
    },
    async loadAll() {
      this.$vs.loading();
      try {
        const response = await this.adminGet(
          "QueryDynamicKriter/GetQueryDynamicKriterList"
        );
        this.items = this.mapListItems(response.data);
      } finally {
        this.$vs.loading.close();
      }
    },
    async searchList() {
      this.$vs.loading();
      try {
        const response = await this.adminPost(
          "QueryDynamicKriter/SearchQueryDynamicKriters",
          {
            customerId: this.searchModel.customerId || null,
            queryKey: this.searchModel.queryKey || null,
            userId: this.searchModel.userId || null,
          }
        );
        this.items = this.mapListItems(response.data);
      } finally {
        this.$vs.loading.close();
      }
    },
    clearSearch() {
      this.searchModel = {
        customerId: null,
        queryKey: "",
        userId: null,
      };
      this.searchUsers = [];
    },
    resetForm() {
      this.form = {
        customerId: null,
        queryKey: "",
        key: "",
        value: "",
        userId: null,
      };
      this.formUsers = [];
    },
    openAddPopup() {
      this.resetForm();
      this.popupAdd = true;
    },
    async copyItem(item) {
      this.form = {
        customerId: item.customerId || null,
        queryKey: item.queryKey || "",
        key: item.key || "",
        value: item.value != null ? item.value : "",
        userId: item.userId || null,
      };
      this.formUsers = item.customerId
        ? await this.loadUsersForCustomer(item.customerId)
        : [];
      this.popupAdd = true;
    },
    async openEditPopup(item) {
      this.selectedItem = {
        ...item,
        value: item.value != null ? item.value : "",
      };
      this.editUsers = item.customerId
        ? await this.loadUsersForCustomer(item.customerId)
        : [];
      this.popupEdit = true;
    },
    validateForm(payload) {
      if (!payload.customerId) {
        notify("Müşteri seçimi zorunludur.", "error", 2000);
        return false;
      }
      if (!payload.queryKey || !payload.queryKey.trim()) {
        notify("Query Key zorunludur.", "error", 2000);
        return false;
      }
      if (!payload.key || !payload.key.trim()) {
        notify("Key zorunludur.", "error", 2000);
        return false;
      }
      if (!payload.value || !payload.value.trim()) {
        notify("Value zorunludur.", "error", 2000);
        return false;
      }
      return true;
    },
    async addItem() {
      if (!this.validateForm(this.form)) return;

      this.$vs.loading();
      try {
        const response = await this.adminPost(
          "QueryDynamicKriter/AddQueryDynamicKriter",
          this.form
        );

        if (!this.isBoolSuccess(response)) {
          notify(response.message || "Kayıt eklenemedi.", "error", 2500);
          return;
        }

        notify(response.message || "Kayıt eklendi.", "success", 1500);
        this.popupAdd = false;
        this.resetForm();
        await this.loadAll();
      } finally {
        this.$vs.loading.close();
      }
    },
    async updateItem() {
      if (!this.validateForm(this.selectedItem)) return;

      this.$vs.loading();
      try {
        const response = await this.adminPost(
          "QueryDynamicKriter/UpdateQueryDynamicKriter",
          this.selectedItem
        );

        if (!this.isBoolSuccess(response)) {
          notify(response.message || "Güncelleme başarısız.", "error", 2500);
          return;
        }

        notify(response.message || "Kayıt güncellendi.", "success", 1500);
        this.popupEdit = false;
        await this.loadAll();
      } finally {
        this.$vs.loading.close();
      }
    },
    confirmDelete(item) {
      this.$vs.dialog({
        type: "confirm",
        color: "danger",
        title: "Silme Onayı",
        text: `${item.queryKey} kaydını silmek istiyor musunuz?`,
        acceptText: "Sil",
        cancelText: "Vazgeç",
        accept: () => this.deleteItem(item.id),
      });
    },
    async deleteItem(id) {
      this.$vs.loading();
      try {
        const response = await this.adminGet(
          "QueryDynamicKriter/DeleteQueryDynamicKriter/" + id
        );

        if (!this.isBoolSuccess(response)) {
          notify(response.message || "Silme başarısız.", "error", 2500);
          return;
        }

        notify(response.message || "Kayıt silindi.", "success", 1500);
        await this.loadAll();
      } finally {
        this.$vs.loading.close();
      }
    },
  },
};
</script>

<style lang="scss" scoped>
::v-deep .kriter-popup.con-vs-popup .vs-popup--content {
  padding: 20px 28px;
  height: calc(100vh - 60px);
  overflow-y: auto;
}
</style>
