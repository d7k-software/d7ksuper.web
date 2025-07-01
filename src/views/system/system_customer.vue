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
          @click="addNew()"
          >Yeni Müşteri Ekle
        </vs-button>
        <vs-button
          style="margin-left: 5px; float: right"
          color="success"
          type="filled"
          icon-pack="feather"
          icon="icon-list"
          @click="getData()"
          >Listele
        </vs-button>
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
                    @click="getUsers(data.data)"
                  ></vs-button>
                </vx-tooltip>
                <vx-tooltip text="Firmalar">
                  <vs-button
                    style="margin-left: 5px"
                    radius
                    color="blue"
                    type="filled"
                    icon-pack="feather"
                    icon="icon-list"
                    @click="getCompany(data.data)"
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
                    @click="getSettings(data.data)"
                  ></vs-button>
                </vx-tooltip>
                <vx-tooltip text="Düzenle">
                  <vs-button
                    style="margin-left: 5px"
                    radius
                    color="success"
                    type="filled"
                    icon-pack="feather"
                    icon="icon-edit"
                    @click="duzenle(data.data)"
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
                    @click="deleteCustomer(data.data)"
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
      title="Müşteri Düzenle"
      height="80vh"
      :active.sync="popupActivo"
    >
      <div class="vx-row mb-6">
        <div class="vx-col w-full lg:w-6/12">
          <label>Başlangıç Tarihi</label>

          <datepicker
            v-if="selectedCustomer"
            v-model="selectedCustomer.baslangicTarihi"
            :format="format"
            :language="languages.tr"
            monday-first
            weekStart="0"
          ></datepicker>
        </div>
        <div class="vx-col w-full lg:w-6/12">
          <label>Bakım Tarihi</label>
          <datepicker
            v-if="selectedCustomer"
            v-model="selectedCustomer.bakimTarihi"
            :format="format"
            :language="languages.tr"
            monday-first
            weekStart="0"
          ></datepicker>
        </div>
      </div>
      <div class="vx-row">
        <div class="vx-col w-full">
          <vs-input
            style="width: 100%"
            label="Müşteri Kodu"
            v-if="selectedCustomer"
            v-model="selectedCustomer.customerCode"
          />
        </div>
      </div>
      <div class="vx-row">
        <div class="vx-col w-full">
          <vs-input
            style="width: 100%"
            label="Müşteri Adı"
            v-if="selectedCustomer"
            v-model="selectedCustomer.caption"
          />
        </div>
      </div>
      <div class="vx-row">
        <div class="vx-col w-full">
          <vs-input
            style="width: 100%"
            label="Bakım Ücreti"
            type="number"
            v-if="selectedCustomer"
            v-model="selectedCustomer.bakimUcreti"
          />
        </div>
      </div>
      <div class="vx-row mt-5">
        <div class="vx-col w-full">
          <vs-button class="w-full" color="success" @click="updateCustomer()">
            Güncelle
          </vs-button>
        </div>
      </div>
    </vs-popup>
    <vs-popup
      fullscreen
      class="holamundo"
      title="Yeni Müşteri Ekle"
      height="80vh"
      :active.sync="popupAdd"
    >
      <div class="vx-row mb-6">
        <div class="vx-col w-full lg:w-6/12">
          <label>Başlangıç Tarihi</label>
          <datepicker
            monday-first
            v-model="requestCustomer.baslangicTarihi"
            :language="languages.tr"
            :format="format"
          ></datepicker>
        </div>
        <div class="vx-col w-full lg:w-6/12">
          <label>Bakım Tarihi</label>
          <datepicker
            monday-first
            v-model="requestCustomer.bakimTarihi"
            :language="languages.tr"
            :format="format"
          ></datepicker>
        </div>
      </div>
      <div class="vx-row">
        <div class="vx-col w-full">
          <vs-input
            class="w-full"
            label="Müşteri Kodu"
            v-model="requestCustomer.customerCode"
          />
        </div>
      </div>
      <div class="vx-row">
        <div class="vx-col w-full">
          <vs-input
            class="w-full"
            label="Müşteri Adı"
            v-model="requestCustomer.caption"
          />
        </div>
      </div>
      <div class="vx-row">
        <div class="vx-col w-full">
          <vs-input
            label="Bakım Ücreti"
            class="w-full"
            type="number"
            v-model="requestCustomer.bakimUcreti"
          />
        </div>
      </div>

      <div class="vx-row mt-6">
        <div class="vx-col w-full">
          <vs-button class="w-full" color="success" @click="addCustomer()">
            Kaydet
          </vs-button>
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
      selectedCustomer: null,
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
    DxToolbar,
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
    async addNew() {
      this.requestCustomer = {
        caption: "",
        customerCode: "",
        bakimTarihi: "",
        baslangicTarihi: "",
        bakimUcreti: "",
      };
      this.popupAdd = true;
    },
    duzenle(satir) {
      this.selectedCustomer = null;
      this.popupActivo = true;
      this.selectedCustomer = satir;
    },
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
      this.$vs.loading();

      try {
        this.customers = await services.get("Customer/GetCustomers", this);

        if (this.customers.length > 0 && this.customers[0].bakimTarihi) {
          const dt = new Date(this.customers[0].bakimTarihi);
          const today = new Date();
          const fark = Math.abs(dt - today);
          this.sonuc = Math.ceil(fark / (1000 * 60 * 60 * 24));
        } else {
          this.sonuc = null; // veya 0 ya da ""
        }
      } catch (err) {
        this.$vs.notify({
          title: "Hata",
          text: "Veri alınırken hata oluştu",
          color: "danger",
        });
        console.error("getData error:", err);
      } finally {
        this.$vs.loading.close();
      }
    },
    async getCompany(satir) {
      this.$router.push({
        name: "system_company",
        params: {
          customerId: satir.id,
        },
      });
    },
    async getSettings(satir) {
      this.$router.push({
        name: "system_componentSettings",
        params: {
          customerId: satir.id,
        },
      });
    },
    async getUsers(satir) {
      this.$router.push({
        name: "system_users",
        params: {
          customerId: satir.id,
        },
      });
    },

    async updateCustomer() {
      this.$vs.loading();
      await services.post(
        "Customer/UpdateCustomer",
        this.selectedCustomer,
        this
      );
      notify("Müşteri Güncellendi", "success", 1500);
      this.popupActivo = false;
      this.getData();
      this.$vs.loading.close();
    },
    async addCustomer() {
      this.$vs.loading();
      await services.post("Customer/AddCustomer", this.requestCustomer, this);
      notify("Müşteri Eklendi", "success", 1500);
      this.popupAdd = false;
      this.requestCustomer.customerCode = "";
      this.requestCustomer.caption = "";
      this.requestCustomer.bakimTarihi = "";
      this.requestCustomer.baslangicTarihi = "";
      this.requestCustomer.bakimUcreti = "";
      this.getData();
      this.$vs.loading.close();
    },
    async deleteCustomer(satir) {
      await services.get("Customer/DeleteCustomer/" + satir.id, this);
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
