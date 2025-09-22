<template>
  <div>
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
            :show-row-lines="true"
            :show-borders="true"
            :export="{
              enabled: true,
              allowExportSelectedData: true,
              fileName: 'MusteriListesi',
            }"
            height="72vh"
          >
            <DxFilterRow :visible="true" />
            <DxFilterPanel :visible="true" />
            <DxFilterBuilderPopup :position="filterBuilderPopupPosition" />
            <DxHeaderFilter :visible="true" />
            <DxGroupPanel :visible="true" />
            <DxSearchPanel :visible="true" :highlight-case-sensitive="true" />
            <DxGrouping :auto-expand-all="true" />
            <DxPager
              :allowed-page-sizes="pageSizes"
              :show-page-size-selector="true"
            />
            <DxPaging :page-size="100" />

            <DxColumn data-field="id" caption="Id" :width="60" />
            <DxColumn
              :width="120"
              data-field="logoUrl"
              caption="Logo URL"
              cell-template="urlTemp"
            />

            <template #urlTemp="{ data }">
              <div class="text-center">
                <img :src="data.data.logoUrl" alt="Logo" class="h-8" />
              </div>
            </template>
            <DxColumn
              data-field="customerCode"
              caption="Müşteri Kodu"
              :width="130"
            />
            <DxColumn data-field="caption" caption="Müşteri Adı" :width="150" />
            <DxColumn data-field="partnerName" caption="Partner Adı" />
            <DxColumn data-field="email" caption="Email" />
            <DxColumn data-field="description" caption="Açıklama" />

            <DxColumn
              data-field="isActive"
              caption="Aktif"
              cell-template="activeTemplate"
              :width="100"
            />

            <template #activeTemplate="{ data }">
              <div>
                <span v-if="data.data.isActive" class="text-success">
                  ✓ Aktif
                </span>
                <span v-else class="text-danger">✗ Pasif</span>
              </div>
            </template>
            <DxColumn
              data-field="oturumSiniri"
              caption="Oturum Sınırı"
              cell-template="sinirTemplate"
              :width="135"
            />
            <template #sinirTemplate="{ data }">
              <div>
                <span v-if="data.data.oturumSiniri" class="text-success">
                  ✓ Açık
                </span>
                <span v-else class="text-danger">✗ Kapalı</span>
              </div>
            </template>

            <DxColumn
              caption="İşlem"
              :fixed="true"
              fixedPosition="right"
              cell-template="settingTemplate"
              :width="280"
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
                <vx-tooltip text="Partner">
                  <vs-button
                    style="margin-left: 5px"
                    radius
                    color="dark"
                    type="filled"
                    icon-pack="feather"
                    icon="icon-share-2"
                    @click="getCustPartner(data.data)"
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
          </DxDataGrid>
        </vx-card>
      </div>
    </div>
    <vs-popup
      class="holamundo"
      title="Müşteri Düzenle"
      :active.sync="popupActivo"
    >
      <div class="vx-row mt-6">
        <div class="vx-col w-full">
          <vs-select
            autocomplete
            class="selectExample w-full"
            label="Durum"
            v-if="selectedCustomer"
            v-model="selectedCustomer.isActive"
          >
            <vs-select-item :value="true" text="Aktif" />
            <vs-select-item :value="false" text="Pasif" />
          </vs-select>
        </div>
      </div>
      <div class="vx-row mt-6">
        <div class="vx-col w-full">
          <vs-select
            autocomplete
            class="selectExample w-full"
            label="Oturum Sınırı"
            v-if="selectedCustomer"
            v-model="selectedCustomer.oturumSiniri"
          >
            <vs-select-item :value="true" text="Açık" />
            <vs-select-item :value="false" text="Kapalı" />
          </vs-select>
        </div>
      </div>
      <div class="vx-row mt-6">
        <div class="vx-col w-full">
          <vs-input
            class="w-full"
            label="Müşteri Kodu"
            disabled
            v-if="selectedCustomer"
            v-model="selectedCustomer.customerCode"
          />
        </div>
      </div>
      <div class="vx-row mt-6">
        <div class="vx-col w-full">
          <vs-input
            class="w-full"
            label="Müşteri Adı"
            disabled
            v-if="selectedCustomer"
            v-model="selectedCustomer.caption"
          />
        </div>
      </div>
      <div class="vx-row mt-6">
        <div class="vx-col w-full">
          <vs-input
            class="w-full"
            label="Müşteri Tam Adı"
            v-if="selectedCustomer"
            v-model="selectedCustomer.description"
          />
        </div>
      </div>
      <div class="vx-row mt-6">
        <div class="vx-col w-full">
          <vs-input
            class="w-full"
            label="Email"
            v-if="selectedCustomer"
            v-model="selectedCustomer.email"
          />
        </div>
      </div>
      <div class="vx-row mt-6">
        <div class="vx-col w-full">
          <vs-input
            class="w-full"
            label="Müşteri Logo"
            v-if="selectedCustomer"
            v-model="selectedCustomer.logoUrl"
          />
        </div>
      </div>

      <div class="vx-row mt-6">
        <div class="vx-col w-full">
          <vs-button class="w-full" color="success" @click="updateCustomer()">
            Güncelle
          </vs-button>
        </div>
      </div>
    </vs-popup>
    <vs-popup
      class="holamundo"
      title="Yeni Müşteri Ekle"
      :active.sync="popupAdd"
    >
      <div class="vx-row mt-6">
        <div class="vx-col w-full">
          <vs-select
            autocomplete
            class="selectExample w-full"
            label="Durum"
            v-model="requestCustomer.isActive"
          >
            <vs-select-item :value="true" text="Aktif" />
            <vs-select-item :value="false" text="Pasif" />
          </vs-select>
        </div>
      </div>
      <div class="vx-row mt-6">
        <div class="vx-col w-full">
          <vs-select
            autocomplete
            class="selectExample w-full"
            label="Oturum Sınırı"
            v-model="requestCustomer.oturumSiniri"
          >
            <vs-select-item :value="true" text="Açık" />
            <vs-select-item :value="false" text="Kapalı" />
          </vs-select>
        </div>
      </div>
      <div class="vx-row mt-6">
        <div class="vx-col w-full">
          <vs-input
            class="w-full"
            label="Müşteri Kodu"
            v-model="requestCustomer.customerCode"
          />
        </div>
      </div>
      <div class="vx-row mt-6">
        <div class="vx-col w-full">
          <vs-input
            class="w-full"
            label="Müşteri Adı ENG karakter"
            v-model="requestCustomer.caption"
          />
        </div>
      </div>
      <div class="vx-row mt-6">
        <div class="vx-col w-full">
          <vs-input
            class="w-full"
            label="Müşteri Tam Adı"
            v-model="requestCustomer.description"
          />
        </div>
      </div>
      <div class="vx-row mt-6">
        <div class="vx-col w-full">
          <vs-input
            class="w-full"
            label="Email"
            v-model="requestCustomer.email"
          />
        </div>
      </div>
      <div class="vx-row mt-6">
        <div class="vx-col w-full">
          <vs-input
            class="w-full"
            label="Müşteri Logo"
            v-model="requestCustomer.logoUrl"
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
    <vs-popup
      class="holamundo"
      title="Müşteri Partner Ekle"
      :active.sync="popupPartner"
    >
      <div class="vx-row mt-6">
        <div class="vx-col w-full">
          <vs-input
            class="w-full"
            label="Müşteri Partner Adı"
            v-model="partnerModel.name"
          />
        </div>
      </div>
      <div class="vx-row mt-6">
        <div class="vx-col w-full">
          <vs-textarea
            class="w-full"
            label="Partner Açıklama"
            v-model="partnerModel.description"
          />
        </div>
      </div>
      <div class="vx-row mt-6">
        <div class="vx-col w-full">
          <vs-button
            class="w-full"
            color="success"
            @click="addUpdateCustPartner()"
          >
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
import axios from "axios";
import moment from "moment";
export default {
  components: {
    axios,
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
    moment,
  },
  data() {
    return {
      selectedCustomer: null,
      today: new Date(),
      format: "dd/MM/yyyy",
      customers: null,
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
        description: "",
        logoUrl: "",
        email: "",
        isActive: true,
        oturumSiniri: false,
      },
      popupActivo: false,
      popupAdd: false,
      sonuc: [],
      popupPartner: false,
      partnerModel: {
        id: null,
        customerId: null,
        name: "",
        description: "",
      },
    };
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
        description: "",
        logoUrl: "",
        email: "",
        isActive: true,
        oturumSiniri: false,
      };
      this.popupAdd = true;
    },
    duzenle(satir) {
      this.selectedCustomer = satir;
      this.popupActivo = true;
    },
    async updateCustomer() {
      if (
        this.selectedCustomer.description == "" ||
        this.selectedCustomer.description == null
      ) {
        this.$vs.notify({
          title: "Uyarı",
          text: "Müşteri Tam Adı Boş olamaz..",
          color: "warning",
          position: "top-center",
        });
        return;
      }
      if (
        this.selectedCustomer.logoUrl == "" ||
        this.selectedCustomer.logoUrl == null
      ) {
        this.$vs.notify({
          title: "Uyarı",
          text: "Müşteri Logo Boş olamaz..",
          color: "warning",
          position: "top-center",
        });
        return;
      }
      this.$vs.loading();
      var token = localStorage.getItem("UserToken");
      await axios
        .post(
          "https://adminapi.d7ksuper.com/api/Customer/UpdateCustomer",
          this.selectedCustomer,
          {
            headers: {
              Authorization: `Bearer ${token}`,
              ApiKey: "2120C63E-E82C-42C6-B222-820601C50647",
            },
          }
        )
        .then((response) => {
          this.$vs.loading.close();
          if (response.status == 200) {
            this.$vs.notify({
              color: "success",
              title: "Başarılı",
              text: "Müşteri Güncellendi..",
              position: "top-right",
            });
            this.popupActivo = false;
            this.getData();
          }
        })
        .catch((error) => {
          this.$vs.loading.close();
          this.$vs.notify({
            title: "Hata",
            text: error.response.data.Message,
            color: "red",
            position: "top-center",
          });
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
    async getData() {
      this.$vs.loading();

      var token = localStorage.getItem("UserToken");

      this.$vs.loading();
      await this.$http
        .get("https://adminapi.d7ksuper.com/api/Customer/GetCustomers", {
          headers: {
            Authorization: `Bearer ${token}`,
            ApiKey: "2120C63E-E82C-42C6-B222-820601C50647",
          },
        })
        .then((response) => {
          this.$vs.loading.close();
          if (response.status == 200) {
            var satirlar = response.data.data;
            this.customers = satirlar;
          }
        })
        .catch((error) => {
          this.$vs.loading.close();
          this.$vs.notify({
            title: "Hata",
            text: error.response.data.Message,
            color: "red",
            position: "top-center",
          });
        });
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
    async addCustomer() {
      if (
        this.requestCustomer.caption == "" ||
        this.requestCustomer.caption == null
      ) {
        this.$vs.notify({
          title: "Uyarı",
          text: "Müşteri Adı Boş olamaz..",
          color: "warning",
          position: "top-center",
        });
        return;
      }
      if (
        this.requestCustomer.customerCode == "" ||
        this.requestCustomer.customerCode == null
      ) {
        this.$vs.notify({
          title: "Uyarı",
          text: "Müşteri Kodu Boş olamaz..",
          color: "warning",
          position: "top-center",
        });
        return;
      }
      if (
        this.requestCustomer.description == "" ||
        this.requestCustomer.description == null
      ) {
        this.$vs.notify({
          title: "Uyarı",
          text: "Müşteri Tam Adı Boş olamaz..",
          color: "warning",
          position: "top-center",
        });
        return;
      }
      if (
        this.requestCustomer.logoUrl == "" ||
        this.requestCustomer.logoUrl == null
      ) {
        this.$vs.notify({
          title: "Uyarı",
          text: "Müşteri Logo Boş olamaz..",
          color: "warning",
          position: "top-center",
        });
        return;
      }
      this.$vs.loading();
      var token = localStorage.getItem("UserToken");
      await axios
        .post(
          "https://adminapi.d7ksuper.com/api/" + "Customer/AddCustomer",
          this.requestCustomer,
          {
            headers: {
              Authorization: `Bearer ${token}`,
              ApiKey: "2120C63E-E82C-42C6-B222-820601C50647",
            },
          }
        )
        .then((response) => {
          this.$vs.loading.close();
          if (response.data.succeeded == true) {
            this.$vs.notify({
              color: "success",
              title: "Başarılı",
              text: "Müşteri Eklendi..",
              position: "top-right",
            });
            this.popupAdd = false;
            this.requestCustomer = {
              caption: "",
              customerCode: "",
              description: "",
              logoUrl: "",
              email: "",
              isActive: true,
              oturumSiniri: false,
            };
            this.getData();
          } else {
            this.$vs.notify({
              title: "Hata",
              text: response.data.message,
              color: "red",
              position: "top-center",
            });
          }
        })
        .catch((error) => {
          this.$vs.loading.close();
          this.$vs.notify({
            title: "Hata",
            text: error.response.data.Message,
            color: "red",
            position: "top-center",
          });
        });
    },
    async deleteCustomer(satir) {
      var token = localStorage.getItem("UserToken");
      this.$vs.dialog({
        type: "confirm",
        color: "danger",
        title: `Müşteri Silme`,
        text: "Müşteri silmek istediğinize emin misiniz?",
        acceptText: "Sil",
        cancelText: "Vazgeç",
        accept: async () => {
          this.$vs.loading();
          await this.$http
            .get(
              "https://adminapi.d7ksuper.com/api/Customer/DeleteCustomer/" +
                satir.id,
              {
                headers: {
                  Authorization: `Bearer ${token}`,
                  ApiKey: "2120C63E-E82C-42C6-B222-820601C50647",
                },
              }
            )
            .then(async (response) => {
              this.$vs.loading.close();
              if (response.status == 200) {
                this.$vs.notify({
                  color: "success",
                  title: "Başarılı",
                  text: "Müşteri Silindi..",
                  position: "top-right",
                });
                this.getData();
              }
            })
            .catch((error) => {
              this.$vs.loading.close();
              this.$vs.notify({
                title: "Hata",
                text: error.response.data.Message,
                color: "red",
                position: "top-center",
              });
            });
        },
      });
    },
    async getCustPartner(satir) {
      var token = localStorage.getItem("UserToken");

      this.$vs.loading();
      await this.$http
        .get(
          `https://adminapi.d7ksuper.com/api/Customer/GetCustomerPartner?Id=${satir.id}`,
          {
            headers: {
              Authorization: `Bearer ${token}`,
              ApiKey: "2120C63E-E82C-42C6-B222-820601C50647",
            },
          }
        )
        .then(async (response) => {
          this.$vs.loading.close();
          if (response.status == 200) {
            this.partnerModel.customerId = satir.id;
            this.partnerModel.id = response.data.data.id;
            this.partnerModel.name = response.data.data.name;
            this.partnerModel.description = response.data.data.description;
            this.popupPartner = true;
          }
        })
        .catch((error) => {
          this.$vs.loading.close();
          this.$vs.notify({
            title: "Hata",
            text: error.response.data.Message,
            color: "red",
            position: "top-center",
          });
        });
    },
    async addUpdateCustPartner() {
      if (
        this.partnerModel.description == "" ||
        this.partnerModel.description == null
      ) {
        this.$vs.notify({
          title: "Uyarı",
          text: "Açıklama Boş olamaz..",
          color: "warning",
          position: "top-center",
        });
        return;
      }
      if (this.partnerModel.name == "" || this.partnerModel.name == null) {
        this.$vs.notify({
          title: "Uyarı",
          text: "Partner Adı Boş olamaz..",
          color: "warning",
          position: "top-center",
        });
        return;
      }
      if (
        this.partnerModel.customerId == "" ||
        this.partnerModel.customerId == null
      ) {
        this.$vs.notify({
          title: "Uyarı",
          text: "Müşteri Bilgisi Boş olamaz..",
          color: "warning",
          position: "top-center",
        });
        return;
      }
      this.$vs.loading();
      var token = localStorage.getItem("UserToken");
      await axios
        .post(
          "https://adminapi.d7ksuper.com/api/" +
            "Customer/AddUpdateCustomerPartner",
          this.partnerModel,
          {
            headers: {
              Authorization: `Bearer ${token}`,
              ApiKey: "2120C63E-E82C-42C6-B222-820601C50647",
            },
          }
        )
        .then((response) => {
          this.$vs.loading.close();
          if (response.data.succeeded == true) {
            this.$vs.notify({
              color: "success",
              title: "Başarılı",
              text: "Müşteri Partneri Eklendi..",
              position: "top-right",
            });
            this.getData();
            this.popupPartner = false;
            this.partnerModel = {
              id: null,
              customerId: null,
              name: "",
              description: "",
            };
          } else {
            this.$vs.notify({
              title: "Hata",
              text: response.data.message,
              color: "red",
              position: "top-center",
            });
          }
        })
        .catch((error) => {
          this.$vs.loading.close();
          this.$vs.notify({
            title: "Hata",
            text: error.response.data.Message,
            color: "red",
            position: "top-center",
          });
        });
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
    //this.wasSidebarOpen = this.$store.state.reduceButton;
    //this.$store.commit("TOGGLE_REDUCE_BUTTON", true);
    this.getData();
  },
  // beforeDestroy() {
  //   if (!this.wasSidebarOpen) this.$store.commit("TOGGLE_REDUCE_BUTTON", false);
  // },
};
</script>
