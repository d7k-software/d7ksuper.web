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
          >Yeni Müşteri Ekle</vs-button
        >
        <vx-card class="mt-base">
          <DxDataGrid
            :data-source="customers"
            :remote-operations="false"
            column-resizing-mode="widget"
            :column-min-width="50"
            :allow-column-reordering="true"
            :row-alternation-enabled="false"
            :show-borders="true"
            @row-prepared="onRowPrepared"
            :export="{
              enabled: true,
              allowExportSelectedData: true,
              fileName: 'MusteriListesi',
            }"
          >
            <DxFilterRow :visible="true" />
            <DxSelection mode="multiple" />
            <DxFilterPanel :visible="true" />
            <DxFilterBuilderPopup :position="filterBuilderPopupPosition" />
            <DxHeaderFilter :visible="true" />
            <DxToolbar />
            <DxColumn
              data-field="id"
              caption="Referans Numarası"
              :width="120"
            />
            <DxColumn
              data-field="customerCode"
              caption="Müşteri Kodu"
              :width="130"
            />
            <DxColumn data-field="caption" caption="Müşteri Adı" />

            <DxColumn
              data-field="baslangicTarihi"
              caption="Başlangıç Tarihi"
              dataType="date"
              format="dd/MM/yyyy"
              :allow-editing="false"
              :visible="true"
            />
            <DxColumn
              data-field="bakimTarihi"
              caption="Bakım Tarihi"
              dataType="date"
              cell-template="bakimTarihiTemplate"
              format="dd/MM/yyyy"
              :allow-editing="false"
              :visible="true"
            />
            <DxColumn
              data-field="bakimUcreti"
              caption="Bakım Ücreti"
              :width="130"
              format="#,##0"
            />
            <template #bakimTarihiTemplate="{ data }">
              <div>
                <div
                  v-if="
                    (kalan = Math.round(
                      new Date(data.data.bakimTarihi) - new Date(today)
                    ))
                  "
                >
                  {{ formatDate(data.data.bakimTarihi) }} | Kalan Gün:
                  {{ Math.ceil(kalan / (1000 * 60 * 60 * 24)) }}
                </div>
              </div>
            </template>
            <DxColumn
              caption="İşlem"
              cell-template="settingTemplate"
              :width="230"
            />
            <template #settingTemplate="{ data }">
              <div class="flex flex-wrap">
                <vx-tooltip text="Kullanıcılar">
                  <vs-button
                    style="margin-left: 5px"
                    radius
                    color="dark"
                    type="filled"
                    icon-pack="feather"
                    icon="icon-users"
                    @click="
                      () => {
                        selectedCustomer = data.data;
                        getUsers();
                      }
                    "
                  ></vs-button>
                </vx-tooltip>
                <vx-tooltip text="Firmalar">
                  <vs-button
                    style="margin-left: 5px"
                    radius
                    color="warning"
                    type="filled"
                    icon-pack="feather"
                    icon="icon-list"
                    @click="
                      () => {
                        selectedCustomer = data.data;
                        getCompany();
                      }
                    "
                  ></vs-button>
                </vx-tooltip>
                <vx-tooltip text="Modül Bazlı Ayarlar">
                  <vs-button
                    style="margin-left: 5px"
                    radius
                    color="warning"
                    type="filled"
                    icon-pack="feather"
                    icon="icon-settings"
                    @click="
                      () => {
                        selectedCustomer = data.data;
                        getSettings();
                      }
                    "
                  ></vs-button>
                </vx-tooltip>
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
                        selectedCustomer = data.data;
                        deleteCustomer();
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
      title="Müşteri Düzenle"
      height="500px"
      :active.sync="popupActivo"
    >
      <vs-input
        style="width: 100%"
        label="Müşteri Kodu"
        v-model="selectedCustomer.customerCode"
      />
      <vs-input
        style="width: 100%"
        label="Müşteri Adı"
        v-model="selectedCustomer.caption"
      />
      <vs-input
        style="width: 100%"
        label="Bakım Ücreti"
        type="number"
        v-model="selectedCustomer.bakimUcreti"
      />
      <div class="vx-row w-full" style="margin-top: 2%">
        <div class="vx-col w-full">
          <p>Başlangıç Tarihi</p>

          <datepicker
            style="margin-top: 10px; margin-left: 10px; margin-bottom: 10px"
            v-model="selectedCustomer.baslangicTarihi"
            :format="format"
            :language="languages.tr"
            monday-first
            weekStart="0"
          ></datepicker>
        </div>
      </div>

      <div class="vx-row w-full" style="margin-top: 2%">
        <div class="vx-col w-full">
          <p>Bakım Tarihi</p>
          <datepicker
            style="margin-top: 10px; margin-left: 10px; margin-bottom: 10px"
            v-model="selectedCustomer.bakimTarihi"
            :format="format"
            :language="languages.tr"
            monday-first
            weekStart="0"
          ></datepicker>
        </div>
      </div>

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
      title="Yeni Müşteri Ekle"
      height="500px"
      :active.sync="popupAdd"
    >
      <vs-input
        style="width: 100%"
        label="Müşteri Kodu"
        v-model="requestCustomer.customerCode"
      />
      <vs-input
        style="width: 100%"
        label="Müşteri Adı"
        v-model="requestCustomer.caption"
      />
      <vs-input
        style="width: 100%"
        label="Bakım Ücreti"
        type="number"
        v-model="requestCustomer.bakimUcreti"
      />
      <div class="vx-row w-full" style="margin-top: 2%">
        <div class="vx-col w-full">
          <p>Başlangıç Tarihi</p>
          <datepicker
            monday-first
            style="margin-top: 10px; margin-left: 10px; margin-bottom: 10px"
            v-model="requestCustomer.baslangicTarihi"
            :language="languages.tr"
            :format="format"
          ></datepicker>
        </div>
      </div>

      <div class="vx-row w-full" style="margin-top: 2%">
        <div class="vx-col w-full">
          <p>Bakım Tarihi</p>
          <datepicker
            monday-first
            style="margin-top: 10px; margin-left: 10px; margin-bottom: 10px"
            v-model="requestCustomer.bakimTarihi"
            :language="languages.tr"
            :format="format"
          ></datepicker>
        </div>
      </div>

      <vs-button
        style="width: 100%; margin-top: 10px"
        color="success"
        type="border"
        @click="addCustomer()"
        >Kaydet</vs-button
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
  DxToolbar,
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
import Datepicker from "vuejs-datepicker";

import moment from "moment";
import { locale, loadMessages } from "devextreme/localization";
import * as lang from "vuejs-datepicker/src/locale";

export default {
  data() {
    return {
      selectedCustomer: [],
      today: new Date(),
      languages: lang,
      format: "dd/MM/yyyy",
      customers: [],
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
      requestCustomer: {
        caption: "",
        customerCode: "",
        bakimTarihi: "",
        baslangicTarihi: "",
        bakimUcreti: "",
      },
      popupActivo: false,
      popupAdd: false,

      sonuc: [],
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
    Datepicker,

    moment,
    lang,
    locale,
    loadMessages,
  },
  metaInfo() {
    return {
      title: "Home",
    };
  },
  methods: {
    onRowPrepared(e) {
      if (e.rowType !== "data") return;

      const bakimUcreti = e.data.bakimUcreti || 0;
      const bakimTarihi = new Date(e.data.bakimTarihi);
      const bugun = new Date();

      const kalanGun = Math.ceil((bakimTarihi - bugun) / (1000 * 60 * 60 * 24));

      // 🔴 KOŞUL: Bakım ücreti > 0 VE kalan gün 30'dan az ise kırmızı
      if (bakimUcreti > 0 && kalanGun <= 30) {
        e.rowElement.style.backgroundColor = "#ffebee"; // açık kırmızı
      }

      // 🟩 KOŞUL: Sadece bakım ücreti > 0 ise yeşil (önce kırmızıya bakıyoruz)
      else if (bakimUcreti > 0) {
        e.rowElement.style.backgroundColor = "#90ee90"; // açık yeşil
      }
    },
    formatDate(bakimTarihi) {
      if (bakimTarihi == null) {
        return (bakimTarihi = "");
      }
      return moment(bakimTarihi).format("DD/MM/YYYY");
    },
    async getData() {
      this.customers = await services.get("Customer/GetCustomers", this);

      var dt = new Date(this.customers[0].bakimTarihi);
      var dt2 = new Date(this.today);
      var fark = Math.abs(dt - dt2);
      this.sonuc = Math.ceil(fark / (1000 * 60 * 60 * 24));
    },
    async getCompany() {
      this.$router.push({
        name: "system_company",
        params: {
          customerId: this.selectedCustomer.id,
        },
      });
    },
    async getSettings() {
      this.$router.push({
        name: "system_componentSettings",
        params: {
          customerId: this.selectedCustomer.id,
        },
      });
    },
    async getUsers() {
      this.$router.push({
        name: "system_users",
        params: {
          customerId: this.selectedCustomer.id,
        },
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
      this.requestCustomer.bakimTarihi = "";
      this.requestCustomer.baslangicTarihi = "";
      this.requestCustomer.bakimUcreti = "";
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
    this.getData();
  },
  beforeDestroy() {
    if (!this.wasSidebarOpen) this.$store.commit("TOGGLE_REDUCE_BUTTON", false);
  },
  created() {
    locale("tr");
  },
};
</script>

<style lang="scss">
@import "@/assets/scss/vuexy/pages/profile.scss";
</style>
