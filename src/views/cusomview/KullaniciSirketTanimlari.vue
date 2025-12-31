<template>
  <div class="p-4">
    <!-- HEADER -->
    <div class="vx-row mb-6">
      <div class="vx-col w-full">
        <div class="flex items-center justify-between flex-wrap">
  <div>
            <h2 class="text-2xl font-semibold">Kullanıcı Şirket Tanımları</h2>
            <p class="text-grey mt-2">
              Kullanıcıya şirket yetkisi verirseniz sadece verilen şirketlerin yetkisini tanımlamış olursunuz. 
              Eğer kullanıcıya hiç şirket tanımlamazsanız bütün şirketleri görebilir.
            </p>
          </div>
          <vs-button
            color="primary"
            type="filled"
            icon-pack="feather"
            icon="icon-refresh-cw"
            @click="loadInitialData()"
          >
            Yenile
          </vs-button>
        </div>
      </div>
    </div>

    <!-- KULLANICI SEÇİMİ -->
    <div class="vx-row mb-4">
      <div class="vx-col w-full">
        <vs-card>
          <div slot="header">
            <h4 class="text-lg font-semibold">Kullanıcı Seçiniz</h4>
          </div>
          <div class="p-4">
            <vs-select
              v-model="selectedUser"
              placeholder="Kullanıcı seçiniz..."
              class="w-full"
              autocomplete
              @input="onUserSelected"
            >
              <vs-select-item
                v-for="user in users"
                :key="user.id"
                :value="user.id"
                :text="`${user.firstName} ${user.lastName} (${user.email})`"
              />
            </vs-select>
          </div>
        </vs-card>
      </div>
    </div>

    <!-- KULLANICI DURUM BİLGİSİ -->
    <div class="vx-row mb-4" v-if="selectedUser">
      <div class="vx-col w-full">
        <vs-alert
          :color="deleteActive ? 'warning' : 'primary'"
          icon-pack="feather"
          :icon="deleteActive ? 'icon-alert-circle' : 'icon-info'"
          class="mb-0"
        >
          <span v-if="deleteActive">
            <strong>Kullanıcıya özel yetki tanımlanmış:</strong> Bu kullanıcı sadece tanımlanan şirketlerin yetkisine sahiptir.
          </span>
          <span v-else>
            <strong>Tüm firmaları görebilir, özel tanım yok:</strong> Bu kullanıcıya özel şirket yetkisi tanımlanmamıştır. Tüm şirketleri görebilir.
          </span>
        </vs-alert>
      </div>
    </div>

    <!-- KULLANICI ŞİRKET YETKİLERİ -->
    <div class="vx-row">
      <div class="vx-col w-full">
        <vs-card>
          <div slot="header" class="flex items-center justify-between">
            <h4 class="text-lg font-semibold">Kullanıcı Şirket Yetkileri</h4>
            <vs-button
              v-if="selectedUser"
              color="success"
              type="filled"
              icon-pack="feather"
              icon="icon-plus"
              @click="openAddPopup()"
            >
              Yeni Yetki Ekle
            </vs-button>
            <span v-else class="text-grey text-sm">Lütfen önce bir kullanıcı seçiniz</span>
          </div>
          <div class="p-4">
            <div v-if="!selectedUser" class="text-center p-4">
              <p class="text-grey">Kullanıcı seçmek için yukarıdaki dropdown'dan bir kullanıcı seçiniz.</p>
            </div>
            <table v-else class="table table-striped">
              <thead>
                <tr>
                  <th>Şirket</th>
                  <th>Rol</th>
                  <th>İşlemler</th>
                </tr>
              </thead>
              <tbody>
                <tr v-if="userCompanies.length === 0">
                  <td colspan="3" class="text-center p-4">
                    <p class="text-grey mb-0">Bu kullanıcının henüz şirket yetkisi bulunmamaktadır.</p>
                  </td>
                </tr>
                <tr v-for="userComp in userCompanies" :key="userComp.id || userComp.companyId">
                  <td>
                    {{ getCompanyName(userComp.companyId) }}
                  </td>
                  <td>
                    {{ getRoleName(userComp.roleId) }}
                  </td>
                  <td>
                    <vs-button
                      color="danger"
                      type="filled"
                      icon-pack="feather"
                      icon="icon-trash"
                      size="small"
                      :disabled="!deleteActive"
                      @click="deleteUserComp(userComp)"
                    >
                      Sil
                    </vs-button>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </vs-card>
      </div>
    </div>

    <!-- YENİ YETKİ EKLEME POPUP -->
    <vs-popup
      title="Yeni Yetki Ekle"
      :active.sync="popupAdd"
      class="holamundo"
    >
      <div class="p-4">
        <div class="mb-4">
          <label class="vs-input--label">Şirket Seçiniz <span class="text-danger">*</span></label>
          <vs-select
            v-model="newUserComp.companyId"
            placeholder="Şirket seçiniz..."
            class="w-full mt-2"
            autocomplete
          >
            <vs-select-item
              v-for="company in companies"
              :key="company.id"
              :value="company.id"
              :text="company.caption || `Şirket ${company.id}`"
            />
          </vs-select>
        </div>

        <div class="mb-4">
          <label class="vs-input--label">Rol Seçiniz</label>
          <vs-select
            v-model="newUserComp.roleId"
            placeholder="Rol seçiniz (Opsiyonel)..."
            class="w-full mt-2"
            autocomplete
          >
            <vs-select-item :value="null" text="Rol Seçilmedi" />
            <vs-select-item
              v-for="role in roles"
              :key="role.id"
              :value="role.id"
              :text="role.name || role.caption || `Rol ${role.id}`"
            />
          </vs-select>
        </div>

        <div class="text-center mt-4">
          <vs-button
            color="success"
            type="filled"
            @click="addUserComp()"
            :disabled="!newUserComp.companyId"
          >
            Kaydet
          </vs-button>
          <vs-button
            color="warning"
            type="filled"
            @click="closeAddPopup()"
            class="ml-2"
          >
            İptal
          </vs-button>
        </div>
      </div>
    </vs-popup>
  </div>
</template>

<script>
import axios from "axios";

export default {
  name: "KullaniciSirketTanimlari",
  data() {
    return {
      // Data lists
      companies: [],
      roles: [],
      users: [],
      userCompanies: [],
      deleteActive: false,
      
      // Selected values
      selectedUser: null,
      
      // Popup state
      popupAdd: false,
      
      // New user comp form
      newUserComp: {
        userId: null,
        companyId: null,
        roleId: null,
      },
      
      // Customer ID
      customerId: null,
    };
  },
  async mounted() {
    // Get customerId from localStorage
    const userData = JSON.parse(localStorage.getItem("UserData"));
    if (userData && userData.companies && userData.companies.length > 0) {
      this.customerId = userData.companies[0].customerId;
    }
    
    if (!this.customerId) {
      this.$vs.notify({
        title: "Hata",
        text: "CustomerId bulunamadı",
        color: "danger",
        position: "top-center",
      });
      return;
    }
    
    await this.loadInitialData();
  },
  methods: {
    async loadInitialData() {
      this.$vs.loading();
      
      try {
        // Load all three APIs in parallel
        await Promise.all([
          this.getUserComps(),
          this.getRoles(),
          this.getCustUsers(),
        ]);
      } catch (error) {
        console.error("Error loading initial data:", error);
      } finally {
        this.$vs.loading.close();
      }
    },
    
    async getUserComps() {
      const token = localStorage.getItem("UserToken");
      
      try {
        const response = await axios.get(
          "https://adminapi.d7ksuper.com/api/Usercomp/GetUserComps",
          {
            params: {
              customerId: this.customerId,
            },
            headers: {
              Authorization: `Bearer ${token}`,
              ApiKey: "2120C63E-E82C-42C6-B222-820601C50647",
            },
          }
        );
        
        if (response.data && Array.isArray(response.data)) {
          this.companies = response.data;
        } else if (response.data.succeeded === true) {
          this.companies = response.data.data || [];
        } else {
          this.$vs.notify({
            title: "Hata",
            text: response.data.message || "Şirketler alınırken hata oluştu",
            color: "danger",
            position: "top-center",
          });
        }
      } catch (error) {
        this.$vs.notify({
          title: "Hata",
          text: (error.response && error.response.data && error.response.data.Message) || "Şirketler alınırken hata oluştu",
          color: "danger",
          position: "top-center",
        });
      }
    },
    
    async getRoles() {
      const token = localStorage.getItem("UserToken");
      
      try {
        const response = await axios.get(
          "https://adminapi.d7ksuper.com/api/Usercomp/GetRoles",
          {
            params: {
              customerId: this.customerId,
            },
            headers: {
              Authorization: `Bearer ${token}`,
              ApiKey: "2120C63E-E82C-42C6-B222-820601C50647",
            },
          }
        );
        
        if (response.data && Array.isArray(response.data)) {
          this.roles = response.data;
        } else if (response.data.succeeded === true) {
          this.roles = response.data.data || [];
        } else {
          this.$vs.notify({
            title: "Hata",
            text: response.data.message || "Roller alınırken hata oluştu",
            color: "danger",
            position: "top-center",
          });
        }
      } catch (error) {
        this.$vs.notify({
          title: "Hata",
          text: (error.response && error.response.data && error.response.data.Message) || "Roller alınırken hata oluştu",
          color: "danger",
          position: "top-center",
        });
      }
    },
    
    async getCustUsers() {
      const token = localStorage.getItem("UserToken");
      
      try {
        const response = await axios.get(
          "https://adminapi.d7ksuper.com/api/Usercomp/GetCustUsers",
          {
            params: {
              customerId: this.customerId,
            },
            headers: {
              Authorization: `Bearer ${token}`,
              ApiKey: "2120C63E-E82C-42C6-B222-820601C50647",
            },
          }
        );
        
        if (response.data && Array.isArray(response.data)) {
          this.users = response.data;
        } else if (response.data.succeeded === true) {
          this.users = response.data.data || [];
        } else {
          this.$vs.notify({
            title: "Hata",
            text: response.data.message || "Kullanıcılar alınırken hata oluştu",
            color: "danger",
            position: "top-center",
          });
        }
      } catch (error) {
        this.$vs.notify({
          title: "Hata",
          text: (error.response && error.response.data && error.response.data.Message) || "Kullanıcılar alınırken hata oluştu",
          color: "danger",
          position: "top-center",
        });
      }
    },
    
    async onUserSelected() {
      if (!this.selectedUser) {
        this.userCompanies = [];
        this.deleteActive = false;
        return;
      }
      
      this.$vs.loading();
      
      try {
        await this.getCompByUserId();
      } catch (error) {
        console.error("Error loading user companies:", error);
      } finally {
        this.$vs.loading.close();
      }
    },
    
    async getCompByUserId() {
      const token = localStorage.getItem("UserToken");
      
      try {
        const response = await axios.get(
          "https://adminapi.d7ksuper.com/api/Usercomp/GetCompByUserId",
          {
            params: {
              userId: this.selectedUser,
            },
            headers: {
              Authorization: `Bearer ${token}`,
              ApiKey: "2120C63E-E82C-42C6-B222-820601C50647",
            },
          }
        );
        
        // Response structure: { userCompanies: [...], deleteActive: boolean }
        if (response.data && response.data.userCompanies && Array.isArray(response.data.userCompanies)) {
          // New response structure with userCompanies array and deleteActive flag
          this.userCompanies = response.data.userCompanies.map(company => ({
            id: company.id,
            userId: this.selectedUser,
            companyId: company.id,
            roleId: company.roleId || null,
            Company: company,
          }));
          this.deleteActive = response.data.deleteActive === true;
        } else if (response.data && Array.isArray(response.data)) {
          // Fallback: if response is directly an array (old structure)
          this.userCompanies = response.data.map(company => ({
            id: company.id,
            userId: this.selectedUser,
            companyId: company.id,
            roleId: company.roleId || null,
            Company: company,
          }));
          this.deleteActive = false; // Default to false if not provided
        } else if (response.data && response.data.succeeded === true) {
          // Response with succeeded flag
          const companies = response.data.data || [];
          this.userCompanies = companies.map(company => ({
            id: company.id,
            userId: this.selectedUser,
            companyId: company.id,
            roleId: company.roleId || null,
            Company: company,
          }));
          this.deleteActive = response.data.deleteActive === true || false;
        } else {
          this.$vs.notify({
            title: "Hata",
            text: (response.data && response.data.message) || "Kullanıcı şirketleri alınırken hata oluştu",
            color: "danger",
            position: "top-center",
          });
          this.userCompanies = [];
          this.deleteActive = false;
          return;
        }
      } catch (error) {
        this.$vs.notify({
          title: "Hata",
          text: (error.response && error.response.data && error.response.data.Message) || "Kullanıcı şirketleri alınırken hata oluştu",
          color: "danger",
          position: "top-center",
        });
      }
    },
    
    
    openAddPopup() {
      if (!this.selectedUser) {
        this.$vs.notify({
          title: "Uyarı",
          text: "Lütfen önce bir kullanıcı seçiniz",
          color: "warning",
          position: "top-center",
        });
        return;
      }
      
      this.newUserComp = {
        userId: this.selectedUser,
        companyId: null,
        roleId: null,
      };
      this.popupAdd = true;
    },
    
    closeAddPopup() {
      this.popupAdd = false;
      this.newUserComp = {
        userId: null,
        companyId: null,
        roleId: null,
      };
    },
    
    async addUserComp() {
      if (!this.newUserComp.companyId) {
        this.$vs.notify({
          title: "Uyarı",
          text: "Lütfen bir şirket seçiniz",
          color: "warning",
          position: "top-center",
        });
        return;
      }
      
      this.$vs.loading();
      const token = localStorage.getItem("UserToken");
      
      try {
        const response = await axios.post(
          "https://adminapi.d7ksuper.com/api/Usercomp/AddUserComp",
          {
            userId: this.newUserComp.userId,
            companyId: this.newUserComp.companyId,
            roleId: this.newUserComp.roleId,
          },
          {
            headers: {
              Authorization: `Bearer ${token}`,
              ApiKey: "2120C63E-E82C-42C6-B222-820601C50647",
            },
          }
        );
        
        this.$vs.loading.close();
        
        if (response.data) {
          this.$vs.notify({
            title: "Başarılı",
            text: "Yetki başarıyla eklendi",
            color: "success",
            position: "top-center",
          });
          
          this.closeAddPopup();
          await this.getCompByUserId();
        }
      } catch (error) {
        this.$vs.loading.close();
        this.$vs.notify({
          title: "Hata",
          text: (error.response && error.response.data && error.response.data.Message) || "Yetki eklenirken hata oluştu",
          color: "danger",
          position: "top-center",
        });
      }
    },
    
    async deleteUserComp(userComp) {
      // Check if deletion is allowed
      if (!this.deleteActive) {
        this.$vs.notify({
          title: "Uyarı",
          text: "Silme işlemi bu kullanıcı için aktif değildir",
          color: "warning",
          position: "top-center",
        });
        return;
      }
      
      // Confirm deletion
      this.$vs.dialog({
        type: "confirm",
        color: "danger",
        title: "Yetki Sil",
          text: `Bu kullanıcının "${this.getCompanyName(userComp.companyId)}" şirketi yetkisini silmek istediğinize emin misiniz?`,
        acceptText: "Evet",
        cancelText: "Hayır",
        accept: async () => {
          await this.performDelete(userComp);
        },
      });
    },
    
    async performDelete(userComp) {
      // Double check deleteActive flag
      if (!this.deleteActive) {
        this.$vs.notify({
          title: "Uyarı",
          text: "Silme işlemi bu kullanıcı için aktif değildir",
          color: "warning",
          position: "top-center",
        });
        return;
      }
      
      if (!this.selectedUser || !userComp.companyId) {
        this.$vs.notify({
          title: "Uyarı",
          text: "Kullanıcı veya şirket bilgisi bulunamadı",
          color: "warning",
          position: "top-center",
        });
        return;
      }
      
      this.$vs.loading();
      const token = localStorage.getItem("UserToken");
      
      try {
        await axios.delete(
          `https://adminapi.d7ksuper.com/api/Usercomp/DeleteUserComp`,
          {
            params: {
              userId: this.selectedUser,
              companyId: userComp.companyId,
            },
            headers: {
              Authorization: `Bearer ${token}`,
              ApiKey: "2120C63E-E82C-42C6-B222-820601C50647",
            },
          }
        );
        
        this.$vs.loading.close();
        
        this.$vs.notify({
          title: "Başarılı",
          text: "Yetki başarıyla silindi",
          color: "success",
          position: "top-center",
        });
        
        await this.getCompByUserId();
      } catch (error) {
        this.$vs.loading.close();
        this.$vs.notify({
          title: "Hata",
          text: (error.response && error.response.data && error.response.data.Message) || "Yetki silinirken hata oluştu",
          color: "danger",
          position: "top-center",
        });
      }
    },
    
    getCompanyName(companyId) {
      const company = this.companies.find(c => c.id === companyId);
      return company ? (company.caption || `Şirket ${company.id}`) : `Şirket ${companyId}`;
    },
    
    getRoleName(roleId) {
      if (!roleId) return "Rol Seçilmedi";
      const role = this.roles.find(r => r.id === roleId);
      return role ? (role.name || role.caption || `Rol ${role.id}`) : `Rol ${roleId}`;
    },
  },
};
</script>

<style scoped>
.table {
  width: 100%;
  border-collapse: collapse;
}

.table th,
.table td {
  padding: 12px;
  text-align: left;
  border-bottom: 1px solid #e0e0e0;
}

.table th {
  background-color: #f5f5f5;
  font-weight: 600;
}

.table-striped tbody tr:nth-of-type(odd) {
  background-color: #fafafa;
}
</style>
