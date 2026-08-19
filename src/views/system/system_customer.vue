<template>
  <div>
    <div class="vx-row">
      <!-- COL 2 -->
      <div class="vx-col w-full">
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
            :allow-column-reordering="false"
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
            <DxFilterPanel :visible="false" />
            <DxFilterBuilderPopup :position="filterBuilderPopupPosition" />
            <DxHeaderFilter :visible="true" />
            <DxGroupPanel :visible="false" />
            <DxSearchPanel :visible="true" :highlight-case-sensitive="false" />
            <DxGrouping :auto-expand-all="false" />
            <DxScrolling mode="virtual" />
            <DxPager
              :allowed-page-sizes="pageSizes"
              :show-page-size-selector="true"
            />
            <DxPaging :page-size="100" />

            <DxColumn data-field="id" caption="Id" :width="60" />
            <DxColumn
              data-field="brandType"
              caption="Marka Tipi"
              cell-template="brandTypeTemplate"
              :width="120"
            />
            <template #brandTypeTemplate="{ data }">
              <div>
                <vs-chip
                  v-if="data.data.brandType === 0"
                  color="danger"
                  style="background-color: #db4747; color: white"
                >
                  D7K
                </vs-chip>
                <vs-chip
                  v-else-if="data.data.brandType === 1"
                  color="primary"
                  style="background-color: #007bff; color: white"
                >
                  Diji
                </vs-chip>
                <vs-chip
                  v-else-if="data.data.brandType === 2"
                  color="dark"
                  style="background-color: #343a40; color: white"
                >
                  D7KTR
                </vs-chip>
                <span v-else class="text-muted">-</span>
              </div>
            </template>

            <DxColumn
              data-field="corporate"
              caption="Müşteri Tipi"
              cell-template="corporateTemplate"
              :width="130"
            />
            <template #corporateTemplate="{ data }">
              <div>
                <vs-chip
                  v-if="data.data.corporate"
                  style="
                    background-color: white;
                    color: black;
                    border: 1px solid black;
                  "
                >
                  Kurumsal
                </vs-chip>
                <vs-chip v-else style="background-color: #6c757d; color: white">
                  Bireysel
                </vs-chip>
              </div>
            </template>
            <DxColumn
              :width="120"
              data-field="logoUrl"
              caption="Logo URL"
              cell-template="urlTemp"
            />

            <template #urlTemp="{ data }">
              <div class="text-center">
                <img
                  :src="data.data.logoUrl"
                  alt="Logo"
                  class="h-8"
                  loading="lazy"
                  @error="$event.target.style.display = 'none'"
                />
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
      fullscreen
    >
      <div style="max-width: 1400px; margin: 0 auto; padding: 20px">
        <!-- Temel Bilgiler -->
        <h4 class="mb-4 mt-6">Temel Bilgiler</h4>
        <div class="vx-row">
          <div class="vx-col w-full md:w-1/2">
            <vs-input
              class="w-full"
              label="Müşteri Kodu *"
              disabled
              v-if="selectedCustomer"
              v-model="selectedCustomer.customerCode"
            />
          </div>
          <div class="vx-col w-full md:w-1/2">
            <vs-input
              class="w-full"
              label="Müşteri Adı *"
              disabled
              v-if="selectedCustomer"
              v-model="selectedCustomer.caption"
            />
          </div>
        </div>
        <div class="vx-row mt-4">
          <div class="vx-col w-full md:w-1/2">
            <vs-input
              class="w-full"
              label="Müşteri Tam Adı *"
              v-if="selectedCustomer"
              v-model="selectedCustomer.description"
            />
          </div>
          <div class="vx-col w-full md:w-1/2">
            <vs-input
              class="w-full"
              label="Müşteri Logo *"
              v-if="selectedCustomer"
              v-model="selectedCustomer.logoUrl"
            />
          </div>
        </div>

        <!-- Durum Bilgileri -->
        <h4 class="mb-4 mt-6">Durum Bilgileri</h4>
        <div class="vx-row">
          <div class="vx-col w-full md:w-1/2">
            <vs-select
              autocomplete
              class="selectExample w-full"
              label="Durum *"
              v-if="selectedCustomer"
              v-model="selectedCustomer.isActive"
            >
              <vs-select-item :value="true" text="Aktif" />
              <vs-select-item :value="false" text="Pasif" />
            </vs-select>
          </div>
          <div class="vx-col w-full md:w-1/2">
            <vs-select
              autocomplete
              class="selectExample w-full"
              label="Oturum Sınırı *"
              v-if="selectedCustomer"
              v-model="selectedCustomer.oturumSiniri"
            >
              <vs-select-item :value="true" text="Açık" />
              <vs-select-item :value="false" text="Kapalı" />
            </vs-select>
          </div>
        </div>
        <div class="vx-row mt-4">
          <div class="vx-col w-full md:w-1/2">
            <vs-select
              autocomplete
              class="selectExample w-full"
              label="Kurumsal *"
              v-if="selectedCustomer"
              v-model="selectedCustomer.corporate"
            >
              <vs-select-item :value="true" text="Kurumsal" />
              <vs-select-item :value="false" text="Bireysel" />
            </vs-select>
          </div>
          <div class="vx-col w-full md:w-1/2">
            <vs-select
              autocomplete
              class="selectExample w-full"
              label="Marka Tipi"
              v-if="selectedCustomer"
              v-model="selectedCustomer.brandType"
            >
              <vs-select-item :value="null" text="Seçiniz" />
              <vs-select-item :value="0" text="D7K" />
              <vs-select-item :value="1" text="Diji" />
              <vs-select-item :value="2" text="D7KTR" />
            </vs-select>
          </div>
        </div>

        <!-- İletişim Bilgileri -->
        <h4 class="mb-4 mt-6">İletişim Bilgileri</h4>
        <div class="vx-row">
          <div class="vx-col w-full md:w-1/2">
            <vs-input
              class="w-full"
              label="Email"
              v-if="selectedCustomer"
              v-model="selectedCustomer.email"
            />
          </div>
          <div class="vx-col w-full md:w-1/2">
            <vs-input
              class="w-full"
              label="Web Sitesi Adresi"
              v-if="selectedCustomer"
              v-model="selectedCustomer.webSiteAddress"
            />
          </div>
        </div>

        <!-- Adres Bilgileri -->
        <h4 class="mb-4 mt-6">Adres Bilgileri</h4>
        <div class="vx-row">
          <div class="vx-col w-full">
            <vs-textarea
              class="w-full"
              label="Açık Adres"
              v-if="selectedCustomer"
              v-model="selectedCustomer.address"
            />
          </div>
        </div>
        <div class="vx-row mt-4">
          <div class="vx-col w-full md:w-1/2">
            <vs-input
              class="w-full"
              label="Şehir"
              v-if="selectedCustomer"
              v-model="selectedCustomer.city"
            />
          </div>
          <div class="vx-col w-full md:w-1/2">
            <vs-input
              class="w-full"
              label="Ülke"
              v-if="selectedCustomer"
              v-model="selectedCustomer.country"
            />
          </div>
        </div>

        <!-- Vergi Bilgileri -->
        <h4 class="mb-4 mt-6">Vergi Bilgileri</h4>
        <div class="vx-row">
          <div class="vx-col w-full md:w-1/2">
            <vs-input
              class="w-full"
              label="Vergi Numarası / TC Kimlik"
              v-if="selectedCustomer"
              v-model="selectedCustomer.taxNumber"
            />
          </div>
          <div class="vx-col w-full md:w-1/2">
            <vs-input
              class="w-full"
              label="Vergi Dairesi"
              v-if="selectedCustomer"
              v-model="selectedCustomer.taxOffice"
            />
          </div>
        </div>

        <!-- Diğer Bilgiler -->
        <h4 class="mb-4 mt-6">Diğer Bilgiler</h4>
        <div class="vx-row">
          <div class="vx-col w-full md:w-1/2">
            <vs-select
              autocomplete
              class="selectExample w-full"
              label="Aile Müşterisi"
              v-if="selectedCustomer"
              v-model="selectedCustomer.familyCustemer"
            >
              <vs-select-item :value="null" text="Seçiniz" />
              <vs-select-item :value="true" text="Evet" />
              <vs-select-item :value="false" text="Hayır" />
            </vs-select>
          </div>
          <div
            class="vx-col w-full md:w-1/2"
            v-if="
              selectedCustomer &&
              (selectedCustomer.familyCustemer === true ||
                selectedCustomer.familyCustemer === false)
            "
          >
            <vs-input
              class="w-full"
              label="Aile Müşterisi ID"
              type="number"
              v-if="selectedCustomer"
              v-model="selectedCustomer.familyCustemerId"
            />
          </div>
        </div>

        <!-- Buton -->
        <div class="vx-row mt-8">
          <div class="vx-col w-full">
            <vs-button class="w-full" color="success" @click="updateCustomer()">
              Güncelle
            </vs-button>
          </div>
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
      popupActivo: false,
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
    duzenle(satir) {
      // Yeni alanlar için varsayılan değerler atanıyor
      this.selectedCustomer = {
        ...satir,
        corporate: satir.corporate !== undefined ? satir.corporate : false,
        email: satir.email || null,
        address: satir.address || null,
        city: satir.city || null,
        country: satir.country || null,
        taxNumber: satir.taxNumber || null,
        taxOffice: satir.taxOffice || null,
        webSiteAddress: satir.webSiteAddress || null,
        familyCustemer:
          satir.familyCustemer !== undefined ? satir.familyCustemer : null,
        familyCustemerId: satir.familyCustemerId || null,
        brandType:
          satir.brandType !== undefined && satir.brandType !== null
            ? satir.brandType
            : null,
      };
      this.popupActivo = true;
    },
    async updateCustomer() {
      // Zorunlu alan kontrolleri
      if (
        !this.selectedCustomer.caption ||
        this.selectedCustomer.caption.trim() === ""
      ) {
        this.$vs.notify({
          title: "Uyarı",
          text: "Caption alanı boş geçilemez.",
          color: "warning",
          position: "top-center",
        });
        return;
      }
      if (
        !this.selectedCustomer.customerCode ||
        this.selectedCustomer.customerCode.trim() === ""
      ) {
        this.$vs.notify({
          title: "Uyarı",
          text: "CustomerCode alanı boş geçilemez.",
          color: "warning",
          position: "top-center",
        });
        return;
      }
      if (
        !this.selectedCustomer.description ||
        this.selectedCustomer.description.trim() === ""
      ) {
        this.$vs.notify({
          title: "Uyarı",
          text: "Description alanı boş geçilemez.",
          color: "warning",
          position: "top-center",
        });
        return;
      }
      if (
        !this.selectedCustomer.logoUrl ||
        this.selectedCustomer.logoUrl.trim() === ""
      ) {
        this.$vs.notify({
          title: "Uyarı",
          text: "LogoUrl alanı boş geçilemez.",
          color: "warning",
          position: "top-center",
        });
        return;
      }
      // Boolean alan kontrolleri
      if (typeof this.selectedCustomer.isActive !== "boolean") {
        this.$vs.notify({
          title: "Uyarı",
          text: "IsActive alanı boolean tipinde olmalıdır.",
          color: "warning",
          position: "top-center",
        });
        return;
      }
      if (typeof this.selectedCustomer.oturumSiniri !== "boolean") {
        this.$vs.notify({
          title: "Uyarı",
          text: "OturumSiniri alanı boolean tipinde olmalıdır.",
          color: "warning",
          position: "top-center",
        });
        return;
      }
      if (typeof this.selectedCustomer.corporate !== "boolean") {
        this.$vs.notify({
          title: "Uyarı",
          text: "Corporate alanı boolean tipinde olmalıdır.",
          color: "warning",
          position: "top-center",
        });
        return;
      }
      // BrandType enum kontrolü (0: D7K, 1: Diji, 2: D7KTR)
      const brandTypeValue = this.selectedCustomer.brandType;
      if (
        brandTypeValue !== null &&
        brandTypeValue !== undefined &&
        brandTypeValue !== ""
      ) {
        const brandTypeNum = Number(brandTypeValue);
        if (brandTypeNum !== 0 && brandTypeNum !== 1 && brandTypeNum !== 2) {
          this.$vs.notify({
            title: "Uyarı",
            text: "Geçersiz BrandType değeri.",
            color: "warning",
            position: "top-center",
          });
          return;
        }
      }

      // API request modelini hazırla
      const updateModel = {
        id: this.selectedCustomer.id,
        caption: this.selectedCustomer.caption,
        customerCode: this.selectedCustomer.customerCode,
        description: this.selectedCustomer.description,
        logoUrl: this.selectedCustomer.logoUrl,
        isActive: this.selectedCustomer.isActive,
        oturumSiniri: this.selectedCustomer.oturumSiniri,
        corporate: this.selectedCustomer.corporate,
        email: this.selectedCustomer.email || null,
        address: this.selectedCustomer.address || null,
        city: this.selectedCustomer.city || null,
        country: this.selectedCustomer.country || null,
        taxNumber: this.selectedCustomer.taxNumber || null,
        taxOffice: this.selectedCustomer.taxOffice || null,
        webSiteAddress: this.selectedCustomer.webSiteAddress || null,
        familyCustemer:
          this.selectedCustomer.familyCustemer !== undefined
            ? this.selectedCustomer.familyCustemer
            : null,
        familyCustemerId: this.selectedCustomer.familyCustemerId || null,
        brandType:
          this.selectedCustomer.brandType !== undefined &&
          this.selectedCustomer.brandType !== null &&
          this.selectedCustomer.brandType !== ""
            ? Number(this.selectedCustomer.brandType)
            : null,
      };

      this.$vs.loading();
      var token = localStorage.getItem("UserToken");
      await axios
        .post(
          "https://adminapi.d7ksuper.com/api/Customer/UpdateCustomer",
          updateModel,
          {
            headers: {
              Authorization: `Bearer ${token}`,
              ApiKey: "2120C63E-E82C-42C6-B222-820601C50647",
            },
          }
        )
        .then((response) => {
          this.$vs.loading.close();
          if (response.data && response.data.succeeded !== false) {
            this.$vs.notify({
              color: "success",
              title: "Başarılı",
              text: response.data.message || "Müşteri Güncellendi..",
              position: "top-right",
            });
            this.popupActivo = false;
            this.getData();
          } else {
            this.$vs.notify({
              title: "Hata",
              text:
                (response.data && response.data.message) ||
                "Güncelleme başarısız oldu.",
              color: "red",
              position: "top-center",
            });
          }
        })
        .catch((error) => {
          this.$vs.loading.close();
          let errorMessage = "Bir hata oluştu.";
          if (error.response && error.response.data) {
            errorMessage =
              error.response.data.message ||
              error.response.data.Message ||
              errorMessage;
          }
          this.$vs.notify({
            title: "Hata",
            text: errorMessage,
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
