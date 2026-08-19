<template>
  <div>
    <div class="container-fluid">
      <vs-card class="w-full">
        <div slot="header">
          <div class="vx-row align-items-center w-full">
            <div class="vx-col w-full md:w-2/12">
              <h5 class="mb-0">Müşteri Listesi</h5>
            </div>
            <div class="vx-col w-full md:w-2/12">
              <vs-select
                v-model="selectedBrandType"
                class="w-full"
                placeholder="Marka Seç"
                autocomplete 
              >
                <vs-select-item :value="null" text="Tüm Markalar" />
                <vs-select-item :value="0" text="D7K" />
                <vs-select-item :value="1" text="Diji" />
                <vs-select-item :value="2" text="D7KTR" />
              </vs-select>
            </div>
            <div class="vx-col w-full md:w-5/12 d-flex justify-content-center">
              <input
                v-model="searchText"
                type="text"
                class="form-control"
                placeholder="Ara: Müşteri adı, kodu, email"
              />
            </div>
            <div class="vx-col w-full md:w-3/12 d-flex justify-content-end">
              <div class="d-flex" style="gap: 8px">
                <button
                  class="btn btn-outline-primary"
                  style="min-width: 140px"
                  @click="getData()"
                >
                  <i class="fas fa-list me-1"></i>
                  Listele
                </button>
                <button
                  class="btn btn-success"
                  style="min-width: 140px"
                  @click="openCreate()"
                >
                  <i class="fas fa-plus me-1"></i>
                  Yeni Müşteri
                </button>
              </div>
            </div>
          </div>
        </div>

        <div class="p-0">
          <div style="height: 70vh; overflow-y: auto">
            <table
              class="table table-striped table-hover table-bordered table-sm align-middle mb-0"
            >
              <thead
                class="table-light position-sticky"
                style="top: 0; z-index: 1"
              >
                <tr>
                  <th style="width: 60px">Id</th>
                  <th style="width: 100px">Marka</th>
                  <th style="width: 120px">Logo</th>
                  <th style="width: 130px">Müşteri Kodu</th>
                  <th style="width: 150px">Müşteri Adı</th>
                  <th>Partner Adı</th>
                  <th>Email</th>
                  <th>Açıklama</th>
                  <th style="width: 100px">Aktif</th>
                  <th style="width: 135px">Oturum Sınırı</th>
                  <th style="width: 100px">İşlemler</th>
                </tr>
              </thead>
              <tbody>
                <tr v-for="(row, idx) in filteredCustomers" :key="idx">
                  <td>{{ row.id }}</td>
                  <td>
                    <span v-if="row.brandType === 1" class="badge bg-primary text-white" style="font-size: 14px; padding: 6px 12px;">Diji</span>
                    <span v-else-if="row.brandType === 2" class="badge bg-dark text-white" style="font-size: 14px; padding: 6px 12px; background-color: #343a40;">D7KTR</span>
                    <span v-else class="badge bg-danger text-white" style="font-size: 14px; padding: 6px 12px;">D7K</span>
                  </td>
                  <td>
                    <img
                      :src="row.logoUrl"
                      alt="Logo"
                      style="width: 100px; height: 25px; object-fit: contain"
                    />
                  </td>
                  <td>{{ row.customerCode }}</td>
                  <td>{{ row.caption }}</td>
                  <td>{{ row.partnerName }}</td>
                  <td>{{ row.email }}</td>
                  <td>{{ row.description }}</td>
                  <td>
                    <span v-if="row.isActive" class="text-success"
                      >✓ Aktif</span
                    >
                    <span v-else class="text-danger">✗ Pasif</span>
                  </td>
                  <td>
                    <span v-if="row.oturumSiniri" class="text-success"
                      >✓ Açık</span
                    >
                    <span v-else class="text-danger">✗ Kapalı</span>
                  </td>
                  <td>
                    <button
                      v-if="row.brandType === 1"
                      class="btn btn-danger btn-sm"
                      @click="deleteCustomer(row)"
                      title="Sil"
                    >
                      <i class="fas fa-trash"></i> Sil
                    </button>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </vs-card>

      <vs-popup
        :active.sync="showCreateModal"
        title="Yeni Müşteri Oluştur"
        class="holamundo"
        :fullscreen="true"
      >
        <div class="vx-row">
          <div class="vx-col w-full">
            <!-- Paket Seçimi (system_lisans benzeri kart görünümü) -->
            <div class="row g-3 mb-3">
              <div class="col-12">
                <h5 class="mb-2">Paket Seçin</h5>
              </div>
              <div
                class="col-12 col-sm-6 col-md-4 col-lg-3"
                v-for="(pkg, index) in packages"
                :key="pkg.id"
              >
                <div
                  class="card h-100 position-relative"
                  :class="{ 'border-primary': newCustomer.PacketId === pkg.id }"
                  role="button"
                  @click="selectPackage(pkg)"
                >
                  <div
                    v-if="newCustomer.PacketId === pkg.id"
                    class="badge bg-primary position-absolute"
                    style="top: 8px; right: 8px"
                  >
                    Seçildi
                  </div>
                  <div
                    class="card-body d-flex flex-column align-items-center text-center"
                  >
                    <div
                      class="rounded-circle bg-light d-flex align-items-center justify-content-center mb-2"
                      style="width: 42px; height: 42px"
                    >
                      <i :class="getPackageIcon(index)"></i>
                    </div>
                    <div class="fw-semibold mb-2">
                      {{ pkg.paketAdi || pkg.caption || "Paket" }}
                    </div>

                    <div
                      class="bg-light rounded px-3 py-2 mb-2 w-100"
                      style="max-width: 220px"
                    >
                      <div class="h6 mb-0" v-if="pkg.aylikFiyat">
                        {{
                          (pkg.paraBirimi || "") +
                          " " +
                          formatPrice(pkg.aylikFiyat)
                        }}
                        <small class="text-muted">/ay</small>
                      </div>
                      <div class="text-muted small" v-if="pkg.yillikFiyat">
                        Yıllık: {{ formatPrice(pkg.yillikFiyat) }}
                        {{ pkg.paraBirimi }}
                      </div>
                    </div>

                    <ul
                      class="list-unstyled mb-0 small text-start w-100"
                      style="max-width: 240px"
                    >
                      <li class="mb-1" v-if="pkg.kullaniciSayisi">
                        <i class="fas fa-users me-1"></i>
                        {{ pkg.kullaniciSayisi }} Kullanıcı
                      </li>
                      <li class="mb-1">
                        <i
                          :class="
                            pkg.destekVarMi
                              ? 'fas fa-headset text-success me-1'
                              : 'fas fa-headset text-danger me-1'
                          "
                        ></i>
                        Teknik Destek: {{ pkg.destekVarMi ? "Var" : "Yok" }}
                      </li>
                      <li class="mb-1">
                        <i class="fas fa-shield-alt me-1"></i> Oturum Sınırı:
                        {{ pkg.oturumSiniri ? "Var" : "Yok" }}
                      </li>
                      <li class="mb-1" v-if="pkg.user && pkg.user.email">
                        <i class="fas fa-envelope me-1"></i>
                        {{ pkg.user.email }}
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
            <!-- 1. Grup -->
            <div class="vx-row mt-2">
              <div class="vx-col w-full">
                <vs-card>
                  <h5>
                    <b>Not:</b> Firmanın doğrudan taslak firma seçiminden
                    oluşumu buradan gerçekleştiriliyor.
                  </h5>
                  <h5>
                    <b>Not:</b> Rol bilgisi seçilmediği taktirde taslak firmanın
                    demo kullanıcısının rolü kopyalanır. Eğer rol seçilirse o
                    rol kopyalanır yeni firma için.
                  </h5>
                  <h5>
                    <b>Not:</b> Yeni Db alanı boş geçilirse sıradaki M000xx
                    firma adı olarak oluşturulur..
                  </h5>
                </vs-card>
              </div>
            </div>
            <div class="vx-row mt-2">
              <div class="vx-col w-full md:w-1/5">
                <label class="form-label"
                  >Taslak Firma <span class="text-danger">*Zorunlu</span></label
                >
                <vs-select
                  v-model="newCustomer.FamilyCustomerId"
                  class="w-full"
                  placeholder="Seçiniz"
                  autocomplete
                >
                  <vs-select-item
                    v-for="d in drafts"
                    :key="d.familyCustomerId || d.id"
                    :value="d.familyCustomerId || d.id"
                    :text="d.caption || d.name"
                  />
                </vs-select>
              </div>
              <div class="vx-col w-full md:w-1/5">
                <label class="form-label">Rol Seçim </label>
                <vs-select
                  v-model="newCustomer.RoleId"
                  class="w-full"
                  placeholder="Seçiniz"
                  autocomplete
                >
                  <vs-select-item
                    v-for="d in roller"
                    :key="d.id"
                    :value="d.id"
                    :text="d.caption"
                  />
                </vs-select>
              </div>
              <div class="vx-col w-full md:w-1/5">
                <label class="form-label"
                  >Marka <span class="text-danger">*Zorunlu</span></label
                >
                <vs-select
                  v-model="newCustomer.BrandType"
                  class="w-full"
                  placeholder="Seçiniz"
                  autocomplete
                >
                  <vs-select-item :value="0" text="D7K" />
                  <vs-select-item :value="1" text="Diji" />
                  <vs-select-item :value="2" text="D7KTR" />
                </vs-select>
              </div>
              <div class="vx-col w-full md:w-1/5">
                <label class="form-label">Yeni DB Adı</label>
                <input
                  v-model="newCustomer.NewDbName"
                  class="form-control"
                  placeholder="Marifet"
                />
              </div>
              <div class="vx-col w-full md:w-1/5">
                <label class="form-label"
                  >Kurumsal mı? <span class="text-danger">*Zorunlu</span></label
                >
                <vs-select
                  v-model="newCustomer.Corporate"
                  class="w-full"
                  placeholder="Seçiniz"
                  autocomplete
                >
                  <vs-select-item :value="true" text="Evet" />
                  <vs-select-item :value="false" text="Hayır" />
                </vs-select>
              </div>
            </div>
            <!-- 2. Grup -->
            <div class="vx-row mt-2">
              <div class="vx-col w-full md:w-1/4">
                <label class="form-label"
                  >Kısa Ad (Caption)
                  <span class="text-danger">*Zorunlu</span></label
                >
                <input v-model="newCustomer.Caption" class="form-control" />
              </div>
              <div class="vx-col w-full md:w-1/4">
                <label class="form-label"
                  >Uzun Ad (Description)
                  <span class="text-danger">*Zorunlu</span></label
                >
                <input v-model="newCustomer.Description" class="form-control" />
              </div>
              <div class="vx-col w-full md:w-1/4">
                <label class="form-label"
                  >Demo mu? <span class="text-danger">*Zorunlu</span></label
                >
                <vs-select
                  v-model="newCustomer.Demomu"
                  class="w-full"
                  placeholder="Seçiniz"
                  autocomplete
                >
                  <vs-select-item :value="true" text="Evet" />
                  <vs-select-item :value="false" text="Hayır" />
                </vs-select>
              </div>
              <div class="vx-col w-full md:w-1/4">
                <label class="form-label"
                  >Ödeme Durumu <span class="text-danger">*Zorunlu</span></label
                >
                <vs-select
                  v-model="newCustomer.OdemeDurum"
                  class="w-full"
                  placeholder="Seçiniz"
                  autocomplete
                >
                  <vs-select-item :value="true" text="Ödendi" />
                  <vs-select-item :value="false" text="Ödenmedi" />
                </vs-select>
              </div>
            </div>
            <!-- 3. Grup -->
            <div class="vx-row mt-2">
              <div class="vx-col w-full md:w-1/4">
                <label class="form-label"
                  >Ad <span class="text-danger">*Zorunlu</span></label
                >
                <input v-model="newCustomer.FirstName" class="form-control" />
              </div>
              <div class="vx-col w-full md:w-1/4">
                <label class="form-label"
                  >Soyad <span class="text-danger">*Zorunlu</span></label
                >
                <input v-model="newCustomer.LastName" class="form-control" />
              </div>
              <div class="vx-col w-full md:w-1/4">
                <label class="form-label"
                  >Email <span class="text-danger">*Zorunlu</span></label
                >
                <input v-model="newCustomer.Email" class="form-control" />
              </div>
              <div class="vx-col w-full md:w-1/4">
                <label class="form-label"
                  >Telefon <span class="text-danger">*Zorunlu</span></label
                >
                <input v-model="newCustomer.Phone" class="form-control" />
              </div>
            </div>
            <!-- 5. Grup: Konum, Tarih, Ödeme ve Fiyat -->
            <div class="vx-row mt-4">
              <div class="vx-col w-full md:w-1/4">
                <label class="form-label"
                  >Başlangıç Tarihi
                  <span class="text-danger">*Zorunlu</span></label
                >
                <input
                  type="date"
                  v-model="newCustomer.BaslangicTarihi"
                  class="form-control"
                />
              </div>
              <div class="vx-col w-full md:w-1/4">
                <label class="form-label"
                  >Bitiş Tarihi <span class="text-danger">*Zorunlu</span></label
                >
                <input
                  type="date"
                  v-model="newCustomer.BitisTarihi"
                  class="form-control"
                />
              </div>
               <div class="vx-col w-full md:w-1/4">
                <label class="form-label">Ödeme Periyodu <span class="text-danger">*Zorunlu</span></label>
                <vs-select
                  v-model="newCustomer.PaymentPeriodType"
                  class="w-full"
                  placeholder="Seçiniz"
                  autocomplete
                >
                  <vs-select-item :value="0" text="Aylık" />
                  <vs-select-item :value="1" text="Yıllık" />
                </vs-select>
              </div>
              <div class="vx-col w-full md:w-1/4">
                <label class="form-label">Ödeme Kanalı</label>
                <input v-model="newCustomer.OdemeKanali" class="form-control" />
              </div>
            </div>
            <!-- 4. Grup: Vergi ve Adres Bilgileri -->
            <div class="vx-row mt-4">
          
          <div class="vx-col w-full md:w-1/4">
            <label class="form-label">Şehir</label>
            <input v-model="newCustomer.City" class="form-control" />
          </div>
          <div class="vx-col w-full md:w-1/4">
            <label class="form-label">Ülke</label>
            <input v-model="newCustomer.Country" class="form-control" />
          </div>       
          <div class="vx-col w-full md:w-1/4">
            <label class="form-label">Adres</label>
            <input v-model="newCustomer.Address" class="form-control" />
          </div>      
        
          <div class="vx-col w-full md:w-1/4">
            <label class="form-label">Token</label>
            <input v-model="newCustomer.Token" class="form-control" />
          </div>
        </div>
            <div class="vx-row mt-4">
              <div class="vx-col w-full md:w-1/4">
                <label class="form-label">Vergi No / TC</label>
                <input v-model="newCustomer.TaxNumber" class="form-control" />
              </div>
              <div class="vx-col w-full md:w-1/4">
                <label class="form-label">Vergi Dairesi</label>
                <input v-model="newCustomer.TaxOffice" class="form-control" />
              </div>
              <div class="vx-col w-full md:w-1/4">
                <label class="form-label">Web Sitesi</label>
                <input
                  v-model="newCustomer.WebSiteAddress"
                  class="form-control"
                />
              </div>
              
            </div>
       
            <div class="vx-row mt-4 mb-5">
              <div class="vx-col w-full md:w-1/4">
                <label class="form-label">
                  Para Birimi
                  <span class="badge bg-info ms-2" v-if="newCustomer.PacketId">
                    <i class="fas fa-info-circle me-1"></i>Paket'ten
                  </span>
                </label>
                <div class="input-group">
                  <input
                    v-model="newCustomer.ParaBirimi"
                    class="form-control"
                    :readonly="!!newCustomer.PacketId"
                    :placeholder="newCustomer.PacketId ? 'Paket seçiminden gelir' : 'Paket seçiniz'"
                  />
                  <span class="input-group-text" v-if="newCustomer.PacketId">
                    <i class="fas fa-lock text-muted"></i>
                  </span>
                </div>
                <small class="text-muted" v-if="newCustomer.PacketId">
                  Paket seçiminden otomatik gelir
                </small>
              </div>
              <div class="vx-col w-full md:w-1/4">
                <label class="form-label">Fiyat</label>
                <input
                  type="number"
                  step="0.01"
                  v-model.number="newCustomer.OrFiyat"
                  class="form-control"
                />
              </div>
              <div class="vx-col w-full md:w-1/4">
                <label class="form-label">İskonto</label>
                <input
                  type="number"
                  step="0.01"
                  v-model.number="newCustomer.IskontoTutar"
                  class="form-control"
                />
              </div>
              <div class="vx-col w-full md:w-1/4">
                <label class="form-label">Net Fiyat</label>
                <input
                  type="number"
                  step="0.01"
                  v-model.number="newCustomer.NetFiyat"
                  class="form-control"
                />
              </div>
            </div>
            <!-- Alt butonlar: aynı boyutta -->
            <div class="vx-row mt-5">
              <div class="vx-col w-full d-flex justify-content-end">
                <button
                  class="btn btn-secondary"
                  style="min-width: 140px"
                  @click="showCreateModal = false"
                >
                  İptal
                </button>
                <button
                  class="btn btn-success ml-2"
                  style="min-width: 140px"
                  @click="createCustomer()"
                  :disabled="!isFormValid"
                >
                  Kaydet
                </button>
              </div>
            </div>
          </div>
        </div>
      </vs-popup>

      <!-- Silme Popup -->
      <vs-popup
        :active.sync="showDeleteModal"
        title="Müşteri Silme Onayı"
        class="holamundo"
      >
        <div class="vx-row">
          <div class="vx-col w-full">
            <div class="mb-4">
              <h5 class="mb-3">Firma Bilgileri</h5>
              <div class="card p-3">
                <table class="table table-sm table-borderless mb-0">
                  <tr>
                    <td class="fw-bold" style="width: 120px">ID:</td>
                    <td>{{ selectedCustomerForDelete && selectedCustomerForDelete.id }}</td>
                  </tr>
                  <tr>
                    <td class="fw-bold">Müşteri Kodu:</td>
                    <td>{{ selectedCustomerForDelete && selectedCustomerForDelete.customerCode }}</td>
                  </tr>
                  <tr>
                    <td class="fw-bold">Müşteri Adı:</td>
                    <td>{{ selectedCustomerForDelete && selectedCustomerForDelete.caption }}</td>
                  </tr>
                  <tr>
                    <td class="fw-bold">Email:</td>
                    <td>{{ selectedCustomerForDelete && selectedCustomerForDelete.email }}</td>
                  </tr>
                  <tr>
                    <td class="fw-bold">Partner:</td>
                    <td>{{ selectedCustomerForDelete && selectedCustomerForDelete.partnerName }}</td>
                  </tr>
                  <tr>
                    <td class="fw-bold">Açıklama:</td>
                    <td>{{ selectedCustomerForDelete && selectedCustomerForDelete.description }}</td>
                  </tr>
                </table>
              </div>
            </div>

            <div class="mb-3">
              <p class="text-danger fw-bold">
                Bu firmayı silmek istediğinizden emin misiniz?
              </p>
            </div>

            <div class="mb-3">
              <label class="form-label fw-bold">Şifre:</label>
              <input
                type="password"
                v-model="deletePassword"
                class="form-control"
                placeholder="Şifreyi giriniz"
                autocomplete="off"
                @keyup.enter="validatePasswordAndDelete"
              />
            </div>

            <div class="d-flex justify-content-end" style="gap: 8px">
              <button
                class="btn btn-secondary"
                @click="closeDeleteModal"
              >
                İptal
              </button>
              <button
                class="btn btn-danger"
                @click="validatePasswordAndDelete"
                :disabled="!deletePassword || deletePassword.trim() === ''"
              >
                Şifreyi Doğrula ve Sil
              </button>
            </div>
          </div>
        </div>
      </vs-popup>
    </div>
  </div>
</template>

<script>
import services from "../../adminServices";
export default {
  components: {},
  data() {
    return {
      customers: [],
      drafts: [],
      packages: [],
      showCreateModal: false,
      showDeleteModal: false,
      searchText: "",
      selectedBrandType: null,
      roller: [],
      selectedCustomerForDelete: null,
      deletePassword: "",
      DELETE_PASSWORD: "159263",
      newCustomer: {
        PacketId: 0,
        FamilyCustomerId: 0,
        FirstName: "",
        LastName: "",
        Caption: "",
        Email: "",
        Phone: "",
        Description: "",
        Corporate: false,
        TaxNumber: "",
        TaxOffice: "",
        WebSiteAddress: "",
        Address: "",
        City: "",
        Country: "",
        NewDbName: "",
        BrandType: 0,
        Demomu: true,
        BaslangicTarihi: "",
        BitisTarihi: "",
        PaymentPeriodType: 0,
        OdemeDurum: false,
        ParaBirimi: "",
        OdemeKanali: "",
        Token: "",
        OrFiyat: 0,
        IskontoTutar: 0,
        NetFiyat: 0,
        RoleId: 0,
      },
    };
  },
  methods: {
    getEmptyNewCustomer() {
      return {
        PacketId: 0,
        FamilyCustomerId: 0,
        RoleId: 0,
        FirstName: "",
        LastName: "",
        Caption: "",
        Email: "",
        Phone: "",
        Description: "",
        Corporate: false,
        TaxNumber: "",
        TaxOffice: "",
        WebSiteAddress: "",
        Address: "",
        City: "",
        Country: "",
        NewDbName: "",
        BrandType: 0,
        Demomu: true,
        BaslangicTarihi: "",
        BitisTarihi: "",
        PaymentPeriodType: 0,
        OdemeDurum: false,
        ParaBirimi: "",
        OdemeKanali: "",
        Token: "",
        OrFiyat: 0,
        IskontoTutar: 0,
        NetFiyat: 0,
      };
    },
    getPackageIcon(index) {
      const icons = ["fas fa-cube", "fas fa-star", "fas fa-bolt", "fas fa-gem"];
      const i = Number(index);
      if (isNaN(i)) return icons[0];
      return icons[i % icons.length];
    },
    formatPrice(val) {
      if (val === null || val === undefined) return "0";
      const n = Number(val);
      if (isNaN(n)) return val;
      return n.toLocaleString("tr-TR", { maximumFractionDigits: 2 });
    },
    selectPackage(pkg) {
      this.newCustomer.PacketId = pkg.id;
      // Paket seçildiğinde bazı varsayılan alanları doldur
      if (pkg.aylikFiyat) {
        this.newCustomer.OrFiyat = pkg.aylikFiyat;
        this.newCustomer.NetFiyat = pkg.aylikFiyat;
      }
      if (pkg.paraBirimi) this.newCustomer.ParaBirimi = pkg.paraBirimi;
      // Periyot kullanıcı tarafından değiştirilebilir; dokunmuyoruz
    },
    async initialLoad() {
      this.$vs.loading();
      try {
        // Drafts
        const draftsResp = await this.$http.get("diji/GetDrafts");
        this.drafts = draftsResp.data;

        // Packages (from system_lisans.vue)
        const token = localStorage.getItem("UserToken");
        const pkgResp = await this.$http.get(
          "https://adminapi.d7ksuper.com/api/Packet",
          {
            headers: {
              Authorization: `Bearer ${token}`,
              ApiKey: "2120C63E-E82C-42C6-B222-820601C50647",
            },
          }
        );
        this.packages =
          pkgResp.data && pkgResp.data.data ? pkgResp.data.data : [];
      } catch (error) {
        this.$vs.notify({
          title: "Hata",
          text: "Ön veriler yüklenemedi",
          color: "danger",
          position: "top-center",
        });
      } finally {
        this.$vs.loading.close();
      }
    },
    async getData() {
      this.$vs.loading();
      try {
        const response = await this.$http.get("diji/GetCustomers");
        this.customers = response.data;
      } catch (error) {
        this.$vs.notify({
          title: "Hata",
          text: "Müşteriler yüklenirken bir hata oluştu",
          color: "danger",
          position: "top-center",
        });
        // eslint-disable-next-line no-console
        console.error("GetCustomers error:", error);
      } finally {
        this.$vs.loading.close();
      }
    },
    openCreate() {
      // Reset form every time popup opens
      this.newCustomer = this.getEmptyNewCustomer();
      this.showCreateModal = true;
    },
    validateForm() {
      const errors = [];
      
      if (!this.newCustomer.FamilyCustomerId) {
        errors.push("Taslak Firma seçilmelidir");
      }
      if (
        this.newCustomer.BrandType !== 0 &&
        this.newCustomer.BrandType !== 1 &&
        this.newCustomer.BrandType !== 2
      ) {
        errors.push("Marka seçilmelidir (D7K, Diji veya D7KTR)");
      }
      if (this.newCustomer.Corporate === null || this.newCustomer.Corporate === undefined) {
        errors.push("Kurumsal mı? seçilmelidir");
      }
      if (!this.newCustomer.Caption || this.newCustomer.Caption.trim() === "") {
        errors.push("Kısa Ad (Caption) doldurulmalıdır");
      }
      if (!this.newCustomer.Description || this.newCustomer.Description.trim() === "") {
        errors.push("Uzun Ad (Description) doldurulmalıdır");
      }
      if (this.newCustomer.Demomu === null || this.newCustomer.Demomu === undefined) {
        errors.push("Demo mu? seçilmelidir");
      }
      if (this.newCustomer.OdemeDurum === null || this.newCustomer.OdemeDurum === undefined) {
        errors.push("Ödeme Durumu seçilmelidir");
      }
      if (!this.newCustomer.FirstName || this.newCustomer.FirstName.trim() === "") {
        errors.push("Ad doldurulmalıdır");
      }
      if (!this.newCustomer.LastName || this.newCustomer.LastName.trim() === "") {
        errors.push("Soyad doldurulmalıdır");
      }
      if (!this.newCustomer.Email || this.newCustomer.Email.trim() === "") {
        errors.push("Email doldurulmalıdır");
      } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(this.newCustomer.Email)) {
        errors.push("Geçerli bir email adresi girilmelidir");
      }
      if (!this.newCustomer.Phone || this.newCustomer.Phone.trim() === "") {
        errors.push("Telefon doldurulmalıdır");
      }
      if (!this.newCustomer.BaslangicTarihi) {
        errors.push("Başlangıç Tarihi seçilmelidir");
      }
      if (!this.newCustomer.BitisTarihi) {
        errors.push("Bitiş Tarihi seçilmelidir");
      }
      if (this.newCustomer.BaslangicTarihi && this.newCustomer.BitisTarihi) {
        const baslangic = new Date(this.newCustomer.BaslangicTarihi);
        const bitis = new Date(this.newCustomer.BitisTarihi);
        if (bitis <= baslangic) {
          errors.push("Bitiş Tarihi, Başlangıç Tarihinden sonra olmalıdır");
        }
      }
      
      return errors;
    },
    createCustomer() {
      // Önce validasyon yap
      const validationErrors = this.validateForm();
      
      if (validationErrors.length > 0) {
        this.$vs.notify({
          title: "Form Validasyon Hatası",
          text: validationErrors.join("\n"),
          color: "danger",
          position: "top-center",
          time: 5000,
        });
        return;
      }
      
      // Validasyon başarılı ise onay dialog'u göster
      this.$vs.dialog({
        type: "confirm",
        color: "primary",
        title: "Onay",
        text: "Yeni müşteri oluşturmak istediğinize emin misiniz?",
        acceptText: "Evet",
        cancelText: "İptal",
        accept: this.doCreateCustomer,
      });
    },
    cleanNullValues(obj) {
      // Null değerleri temizle ve default değerlere çevir
      const cleaned = { ...obj };
      
      // Null olan değerleri default değerlere çevir
      if (cleaned.PacketId === null) cleaned.PacketId = 0;
      if (cleaned.FamilyCustomerId === null) cleaned.FamilyCustomerId = 0;
      if (cleaned.RoleId === null) cleaned.RoleId = 0;
      if (cleaned.Corporate === null) cleaned.Corporate = false;
      if (cleaned.BrandType === null) cleaned.BrandType = 0;
      if (cleaned.Demomu === null) cleaned.Demomu = true;
      if (cleaned.PaymentPeriodType === null) cleaned.PaymentPeriodType = 0;
      if (cleaned.OdemeDurum === null) cleaned.OdemeDurum = false;
      if (cleaned.OrFiyat === null) cleaned.OrFiyat = 0;
      if (cleaned.IskontoTutar === null) cleaned.IskontoTutar = 0;
      if (cleaned.NetFiyat === null) cleaned.NetFiyat = 0;
      
      // Boş string olan nullable alanları null yap (eğer API null bekliyorsa)
      // Ama kullanıcı hiçbir alan null gönderilemez dedi, o yüzden boş string bırakıyoruz
      
      return cleaned;
    },
    async doCreateCustomer() {
      this.$vs.loading();
      try {
        // Null değerleri temizle
        const cleanedData = this.cleanNullValues(this.newCustomer);
        await this.$http.post("diji/NewCustomerManuel", cleanedData);
        this.$vs.notify({
          title: "Başarılı",
          text: "Yeni müşteri oluşturuldu",
          color: "success",
        });
        this.showCreateModal = false;
        await this.getData();
      } catch (error) {
        let errorMessage = "Müşteri oluşturulamadı";
        
        // API'den gelen hata mesajını al
        if (error.response && error.response.data) {
          if (error.response.data.message) {
            errorMessage = error.response.data.message;
          } else if (error.response.data.error) {
            errorMessage = error.response.data.error;
          } else if (typeof error.response.data === "string") {
            errorMessage = error.response.data;
          } else if (error.response.data.title) {
            errorMessage = error.response.data.title;
          }
        } else if (error.message) {
          errorMessage = error.message;
        }
        
        this.$vs.notify({
          title: "Hata",
          text: errorMessage,
          color: "danger",
          position: "top-center",
        });
        
        // Console'a da yazdır (debug için)
        console.error("Müşteri oluşturma hatası:", error);
      } finally {
        this.$vs.loading.close();
      }
    },
    async getRoles() {
      this.roller = await services.get("Role/GetRoles", this);
    },
    deleteCustomer(row) {
      this.selectedCustomerForDelete = row;
      this.deletePassword = "";
      this.showDeleteModal = true;
    },
    closeDeleteModal() {
      this.showDeleteModal = false;
      this.selectedCustomerForDelete = null;
      this.deletePassword = "";
    },
    validatePasswordAndDelete() {
      if (!this.deletePassword || this.deletePassword.trim() === "") {
        this.$vs.notify({
          title: "Hata",
          text: "Lütfen şifreyi giriniz",
          color: "danger",
          position: "top-center",
        });
        return;
      }

      if (this.deletePassword.trim() !== this.DELETE_PASSWORD) {
        this.$vs.notify({
          title: "Hata",
          text: "Şifre yanlış!",
          color: "danger",
          position: "top-center",
        });
        this.deletePassword = "";
        return;
      }

      // Şifre doğru, son onay iste
      this.$vs.dialog({
        type: "confirm",
        color: "danger",
        title: "Son Onay",
        text: "Silmek istediğinizden emin misiniz?",
        acceptText: "Evet, Sil",
        cancelText: "İptal",
        accept: () => this.doDeleteCustomer(this.selectedCustomerForDelete.id),
      });
    },
    async doDeleteCustomer(customerId) {
      this.$vs.loading();
      try {
        await this.$http.post("diji/DijiDeleteCustomer", {
          customerId: customerId,
        });
        
        // Başarılı mesaj göster
        this.$vs.notify({
          title: "Başarılı",
          text: "Müşteri başarıyla silindi",
          color: "success",
          position: "top-center",
        });
        
        // Popup'ı kapat
        this.closeDeleteModal();
        
        // Listeden kaldır (API'den tekrar çekmek yerine direkt listeden kaldırıyoruz)
        const index = this.customers.findIndex(c => c.id === customerId);
        if (index !== -1) {
          this.customers.splice(index, 1);
        }
      } catch (error) {
        let errorMessage = "Müşteri silinirken bir hata oluştu";
        
        if (error.response && error.response.data) {
          if (error.response.data.message) {
            errorMessage = error.response.data.message;
          } else if (error.response.data.error) {
            errorMessage = error.response.data.error;
          } else if (typeof error.response.data === "string") {
            errorMessage = error.response.data;
          } else if (error.response.data.title) {
            errorMessage = error.response.data.title;
          }
        } else if (error.message) {
          errorMessage = error.message;
        }
        
        this.$vs.notify({
          title: "Hata",
          text: errorMessage,
          color: "danger",
          position: "top-center",
        });
        
        console.error("Müşteri silme hatası:", error);
      } finally {
        this.$vs.loading.close();
      }
    },
  },
  computed: {
    isFormValid() {
      return (
        this.newCustomer.FamilyCustomerId &&
        this.newCustomer.FamilyCustomerId > 0 &&
        (this.newCustomer.BrandType === 0 ||
          this.newCustomer.BrandType === 1 ||
          this.newCustomer.BrandType === 2) &&
        (this.newCustomer.Corporate === true || this.newCustomer.Corporate === false) &&
        this.newCustomer.Caption &&
        this.newCustomer.Caption.trim() !== "" &&
        this.newCustomer.Description &&
        this.newCustomer.Description.trim() !== "" &&
        (this.newCustomer.Demomu === true || this.newCustomer.Demomu === false) &&
        (this.newCustomer.OdemeDurum === true || this.newCustomer.OdemeDurum === false) &&
        this.newCustomer.FirstName &&
        this.newCustomer.FirstName.trim() !== "" &&
        this.newCustomer.LastName &&
        this.newCustomer.LastName.trim() !== "" &&
        this.newCustomer.Email &&
        this.newCustomer.Email.trim() !== "" &&
        this.newCustomer.Phone &&
        this.newCustomer.Phone.trim() !== "" &&
        this.newCustomer.BaslangicTarihi &&
        this.newCustomer.BitisTarihi
      );
    },
    filteredCustomers() {
      let filtered = this.customers || [];
      
      // Marka filtresi
      if (this.selectedBrandType !== null) {
        filtered = filtered.filter((c) => c.brandType === this.selectedBrandType);
      }
      
      // Arama filtresi
      if (this.searchText && this.searchText.trim() !== "") {
        const q = this.searchText.toLowerCase();
        filtered = filtered.filter((c) => {
          return (
            (c.caption && c.caption.toLowerCase().includes(q)) ||
            (c.customerCode && c.customerCode.toLowerCase().includes(q)) ||
            (c.email && c.email.toLowerCase().includes(q))
          );
        });
      }
      
      return filtered;
    },
  },
  mounted() {
    this.initialLoad();
    this.getData();
    this.getRoles();
  },
};
</script>

<style></style>
