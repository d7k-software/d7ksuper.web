<template>
  <div id="license-page">
    <!-- HEADER -->
    <div class="vx-row mb-6">
      <div class="vx-col w-full">
        <div class="flex items-center justify-between flex-wrap">
          <div>
            <h2 class="text-2xl font-semibold">Lisans Yönetimi</h2>
            <p class="text-grey mt-2">Müşteri lisanslarını yönetin</p>
          </div>

          <div class="flex gap-2">
            <vs-button
              color="primary"
              type="filled"
              icon-pack="feather"
              icon="icon-refresh-cw"
              @click="getData()"
            >
              Yenile
            </vs-button>

            <vs-button
              color="success"
              type="filled"
              icon-pack="feather"
              icon="icon-plus"
              @click="addNew()"
            >
              Yeni Lisans Ekle
            </vs-button>
          </div>
        </div>
      </div>
    </div>

    <!-- LİSANS LİSTESİ -->
    <div class="vx-row">
      <div class="vx-col w-full">
        <vs-card>
          <div slot="header">
            <h4 class="text-lg font-semibold">Lisans Listesi</h4>
          </div>

          <div class="p-4">
            <!-- FİLTRELEME -->
            <div class="vx-row mb-4">
              <div class="vx-col w-full md:w-1/5">
                <vs-input
                  v-model="searchQuery"
                  placeholder="Müşteri adı ile ara..."
                  icon-pack="feather"
                  icon="icon-search"
                  @input="applyFilters()"
                />
              </div>
              <div class="vx-col w-full md:w-1/5">
                <vs-select
                  v-model="statusFilter"
                  placeholder="Durum Filtresi"
                  class="w-full"
                  autocomplete
                  @input="applyFilters()"
                >
                  <vs-select-item value="" text="Tümü" />
                  <vs-select-item value="active" text="Aktif" />
                  <vs-select-item value="expired" text="Süresi Dolmuş" />
                  <vs-select-item value="stopped" text="Durdurulmuş" />
                  <vs-select-item value="archived" text="Arşiv" />
                </vs-select>
              </div>
              <div class="vx-col w-full md:w-1/5">
                <vs-select
                  v-model="platformFilter"
                  placeholder="Platform"
                  class="w-full"
                  autocomplete
                  @input="applyFilters()"
                >
                  <vs-select-item value="" text="Tümü" />
                  <vs-select-item value="D7K" text="D7K" />
                  <vs-select-item value="Diji" text="Diji" />
                  <vs-select-item value="D7KTR" text="D7KTR" />
                </vs-select>
              </div>
              <div class="vx-col w-full md:w-1/5">
                <vs-select
                  v-model="odemeDurumFilter"
                  placeholder="Ödeme Durumu"
                  class="w-full"
                  autocomplete
                  @input="applyFilters()"
                >
                  <vs-select-item value="" text="Tümü" />
                  <vs-select-item value="paid" text="Ödendi" />
                  <vs-select-item value="unpaid" text="Ödenmedi" />
                </vs-select>
              </div>
              <div class="vx-col w-full md:w-1/5">
                <vs-button
                  color="primary"
                  type="filled"
                  @click="applyFilters()"
                  class="w-full"
                >
                  Filtrele
                </vs-button>
              </div>
            </div>

            <!-- TABLO -->
            <div class="table-responsive license-table-container">
              <table class="table table-striped">
                <thead>
                  <tr>
                    <th class="text-lg font-semibold">Platform</th>
                    <th class="text-lg font-semibold">Müşteri</th>
                    <th class="text-lg font-semibold">Lisans Paketi</th>
                    <th class="text-lg font-semibold">Başlangıç</th>
                    <th class="text-lg font-semibold">Bitiş</th>
                    <th class="text-lg font-semibold">Fiyat</th>
                    <th class="text-lg font-semibold">Kullanıcı</th>
                    <th class="text-lg font-semibold">Durum</th>
                    <th class="text-lg font-semibold">Ödeme</th>
                    <th class="text-lg font-semibold">Arşiv</th>
                    <th class="text-lg font-semibold">İşlemler</th>
                  </tr>
                </thead>
                <tbody>
                  <tr
                    v-for="license in filteredLicenses"
                    :key="license.id"
                    :class="getRowClass(license)"
                  >
                    <td>
                      <div class="flex items-center">
                        <img
                          v-if="getPlatformLogo(resolvePlatform(license))"
                          :src="getPlatformLogo(resolvePlatform(license))"
                          :alt="getPlatformText(resolvePlatform(license))"
                          style="
                            width: 100px;
                            height: 25px;
                            object-fit: contain;
                          "
                        />
                        <span v-else class="text-sm text-grey">{{
                          resolvePlatform(license)
                        }}</span>
                      </div>
                    </td>
                    <td>
                      <div class="flex items-center">
                        <div>
                          <h6 class="mb-1 text-lg font-semibold">
                            {{
                              (license.customer && license.customer.caption) ||
                              "N/A"
                            }}
                          </h6>
                          <p class="text-sm text-grey mb-0">
                            {{
                              (license.customer &&
                                license.customer.description) ||
                              "N/A"
                            }}
                          </p>
                        </div>
                      </div>
                    </td>
                    <td>
                      <span class="badge badge-primary">{{
                        (license.lisansPaket && license.lisansPaket.paketAdi) ||
                        "N/A"
                      }}</span>
                    </td>
                    <td>{{ formatDate(license.baslangicTarihi) }}</td>
                    <td>{{ formatDate(license.bitisTarihi) }}</td>
                    <td>
                      <div>
                        <strong
                          >{{ formatPrice(license.netFiyat) }}
                          {{ license.paraBirimi }}</strong
                        >
                        <br />
                        <small class="text-grey"
                          >Orijinal: {{ formatPrice(license.orFiyat) }}</small
                        >
                      </div>
                    </td>
                    <td>
                      <span class="badge badge-info"
                        >{{ license.kullaniciSayisi || 0 }} Kullanıcı</span
                      >
                    </td>
                    <td>
                      <span
                        :class="getStatusClass(license)"
                        class="badge text-sm font-semibold"
                      >
                        {{ getStatusText(license) }}
                      </span>
                    </td>
                    <td>
                      <span
                        :class="getOdemeDurumClass(license)"
                        class="badge text-sm font-semibold"
                      >
                        {{ getOdemeDurumText(license) }}
                      </span>
                    </td>
                    <td>
                      <span
                        :class="license.arsiv ? 'badge-dark' : 'badge-success'"
                        class="badge text-sm font-semibold"
                      >
                        {{ license.arsiv ? "Evet" : "Hayır" }}
                      </span>
                    </td>
                    <td>
                      <div class="flex gap-1">
                        <vs-button
                          color="primary"
                          type="filled"
                          icon-pack="feather"
                          icon="icon-copy"
                          size="small"
                          @click="copyLicense(license)"
                        />
                        <vs-button
                          color="warning"
                          type="filled"
                          icon-pack="feather"
                          icon="icon-edit"
                          size="small"
                          @click="editLicense(license)"
                        />
                        <vs-button
                          color="danger"
                          type="filled"
                          icon-pack="feather"
                          icon="icon-trash"
                          size="small"
                          @click="deleteLicense(license)"
                        />
                      </div>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>

            <!-- EMPTY STATE -->
            <div v-if="filteredLicenses.length === 0" class="text-center py-8">
              <feather-icon
                icon="FileTextIcon"
                size="64"
                class="text-grey mb-4"
              />
              <h3 class="text-xl font-semibold mb-3">Henüz lisans yok</h3>
              <p class="text-grey mb-6">İlk lisansı oluşturun</p>
              <vs-button color="primary" type="filled" @click="addNew()">
                Lisans Ekle
              </vs-button>
            </div>
          </div>
        </vs-card>
      </div>
    </div>

    <!-- LİSANS EKLEME POPUP -->
    <vs-popup
      fullscreen
      class="holamundo"
      title="Yeni Lisans Ekle"
      height="90vh"
      :active.sync="popupAdd"
    >
      <!-- Paket Seçimi - Full Width -->
      <div class="vx-row mb-6">
        <div class="vx-col w-full">
          <div class="package-selector-container">
            <div class="selector-header">
              <h4>📦 Lisans Paketi Seçin</h4>
              <p class="selector-subtitle">İhtiyacınıza uygun paketi seçin</p>
            </div>

            <div class="package-cards-container-full">
              <div
                v-for="(pkg, index) in packages"
                :key="pkg.id"
                class="package-card-full"
                :class="{
                  selected: requestLicense.lisansPaketId === pkg.id,
                  disabled: !pkg.satilabilir,
                }"
                @click="selectPackage(pkg)"
              >
                <div class="package-icon">
                  <div
                    class="icon-wrapper"
                    :class="'icon-' + ((index % 4) + 1)"
                  >
                    <feather-icon :icon="getPackageIcon(index)" size="20" />
                  </div>
                </div>

                <div class="package-name-wrapper">
                  <div class="package-name">{{ pkg.paketAdi }}</div>
                  <vs-chip
                    :color="pkg.satilabilir ? 'success' : 'dark'"
                    size="small"
                    class="ml-2"
                  >
                    <feather-icon
                      icon="ShoppingCartIcon"
                      size="12"
                      class="mr-1"
                    ></feather-icon>
                    {{ pkg.satilabilir ? "Satılabilir" : "Satılamaz" }}
                  </vs-chip>
                </div>

                <div class="price-section">
                  <div class="main-price">
                    <span class="currency">{{ pkg.paraBirimi }}</span>
                    <span class="amount">{{
                      formatPrice(pkg.aylikFiyat)
                    }}</span>
                    <span class="period">/ay</span>
                  </div>
                  <div class="yearly-price">
                    Yıllık: {{ formatPrice(pkg.yillikFiyat) }}
                    {{ pkg.paraBirimi }}
                  </div>
                </div>

                <div class="package-features">
                  <div class="feature-row">
                    <feather-icon icon="UsersIcon" size="14" />
                    <span>{{ pkg.kullaniciSayisi }} Kullanıcı</span>
                  </div>
                  <div class="feature-row">
                    <feather-icon
                      icon="HeadphonesIcon"
                      size="14"
                      :class="pkg.destekVarMi ? 'success-icon' : 'danger-icon'"
                    />
                    <span
                      >Teknik Destek:
                      {{ pkg.destekVarMi ? "Var" : "Yok" }}</span
                    >
                  </div>
                  <div class="feature-row">
                    <feather-icon
                      icon="ShieldIcon"
                      size="14"
                      :class="pkg.oturumSiniri ? 'warning-icon' : 'danger-icon'"
                    />
                    <span
                      >Oturum Sınırı:
                      {{ pkg.oturumSiniri ? "Var" : "Yok" }}</span
                    >
                  </div>
                  <div class="feature-row">
                    <feather-icon icon="MailIcon" size="14" class="info-icon" />
                    <span>{{ (pkg.user && pkg.user.email) || "Yok" }}</span>
                  </div>
                </div>

                <div class="select-indicator">
                  <div
                    class="check-circle"
                    v-if="requestLicense.lisansPaketId === pkg.id"
                  >
                    <feather-icon icon="CheckIcon" size="14" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Müşteri Seçimi ve Tarihler -->
      <div class="vx-row mb-4">
        <div class="vx-col w-full lg:w-6/12 pr-3">
          <label>Müşteri Seçin</label>
          <vs-select
            v-model="requestLicense.customerId"
            placeholder="Müşteri seçin..."
            class="w-full"
            autocomplete
            @change="onCustomerChange"
          >
            <vs-select-item
              v-for="customer in customers"
              :key="customer.id"
              :value="customer.id"
              :text="customer.caption + ' - ' + customer.description"
            />
          </vs-select>
          <small class="text-grey" v-if="requestLicense.customerId">
            Seçilen: {{ getSelectedCustomerName() }}
          </small>
        </div>
        <div class="vx-col w-full lg:w-3/12 pr-3 pl-3">
          <vs-input
            v-model="requestLicense.baslangicTarihi"
            label="Başlangıç Tarihi"
            type="date"
            class="w-full"
          />
        </div>
        <div class="vx-col w-full lg:w-3/12 pl-3">
          <vs-input
            v-model="requestLicense.bitisTarihi"
            label="Bitiş Tarihi"
            type="date"
            class="w-full"
          />
        </div>
      </div>

      <div class="vx-row mb-4">
        <div class="vx-col w-full lg:w-4/12 pr-3">
          <vs-input
            v-model="requestLicense.orFiyat"
            label="Orijinal Fiyat"
            type="number"
            step="0.01"
            class="w-full"
            @input="calculateNetPrice"
          />
        </div>
        <div class="vx-col w-full lg:w-4/12 pr-3">
          <vs-input
            v-model="requestLicense.iskontoTutar"
            label="İskonto Tutarı"
            type="number"
            step="0.01"
            class="w-full"
            @input="calculateNetPrice"
          />
        </div>
        <div class="vx-col w-full lg:w-4/12 pl-3">
          <vs-input
            v-model="requestLicense.netFiyat"
            label="Net Fiyat"
            type="number"
            step="0.01"
            class="w-full"
            readonly
          />
        </div>
      </div>

      <div class="vx-row mb-4">
        <div class="vx-col w-full lg:w-4/12 pr-3">
          <vs-select
            autocomplete
            class="selectExample w-full"
            label="Para Birimi"
            v-model="requestLicense.paraBirimi"
          >
            <vs-select-item value="USD" text="USD" />
            <vs-select-item value="TL" text="TL" />
            <vs-select-item value="EURO" text="EURO" />
          </vs-select>
        </div>
        <div class="vx-col w-full lg:w-4/12 pr-3">
          <vs-select
            v-model="requestLicense.odemePeriodu"
            label="Ödeme Periyodu"
            class="w-full"
            autocomplete
            @change="onPaymentPeriodChange"
          >
            <vs-select-item value="Aylık" text="Aylık" />
            <vs-select-item value="Yıllık" text="Yıllık" />
          </vs-select>
        </div>
        <div class="vx-col w-full lg:w-4/12 pl-3">
          <vs-input
            v-model="requestLicense.kullaniciSayisi"
            label="Kullanıcı Sayısı"
            type="number"
            class="w-full"
          />
        </div>
      </div>

      <div class="vx-row mb-4">
        <div class="vx-col w-full lg:w-6/12 pr-3">
          <vs-select
            autocomplete
            class="selectExample w-full"
            label="Taslak Kullanıcı"
            v-model="requestLicense.taslakUserId"
          >
            <vs-select-item
              v-for="user in demoUsers"
              :key="user.id"
              :value="user.id"
              :text="`${user.email} - ID: ${user.id}`"
            />
          </vs-select>
        </div>
        <div class="vx-col w-full lg:w-6/12 pl-3">
          <vs-input
            v-model="requestLicense.kullaniciSayisi"
            label="Kullanıcı Sayısı"
            type="number"
            class="w-full"
          />
        </div>
      </div>

      <div class="vx-row mb-6">
        <div class="vx-col w-full lg:w-3/12 pr-3">
          <label class="vs-label">Oturum Sınırı</label>
          <vs-switch v-model="requestLicense.oturumSiniri" />
        </div>
        <div class="vx-col w-full lg:w-3/12 pr-3">
          <label class="vs-label">Teknik Destek</label>
          <vs-switch v-model="requestLicense.destekVarMi" />
        </div>
        <div class="vx-col w-full lg:w-3/12 pr-3">
          <label class="vs-label">Ödeme Durumu</label>
          <vs-switch v-model="requestLicense.odemeDurum" />
        </div>
        <div class="vx-col w-full lg:w-3/12 pl-3">
          <label class="vs-label">Lisans Kontrolü</label>
          <vs-switch v-model="requestLicense.lisansKontrolVar" />
        </div>
      </div>

      <!-- Yeni Alanlar: DemoMu, Platform, OdemeKanali, Token -->
      <div class="vx-row mb-6">
        <div class="vx-col w-full lg:w-3/12 pr-3">
          <label class="vs-label">Demo mu?</label>
          <vs-switch v-model="requestLicense.demoMu" />
        </div>
        <div class="vx-col w-full lg:w-3/12 pr-3">
          <vs-select
            autocomplete
            class="selectExample w-full"
            label="Platform"
            v-model="requestLicense.platform"
          >
            <vs-select-item value="" text="Seçiniz" />
            <vs-select-item value="D7K" text="D7K" />
            <vs-select-item value="Diji" text="Diji" />
            <vs-select-item value="D7KTR" text="D7KTR" />
          </vs-select>
        </div>
        <div class="vx-col w-full lg:w-3/12 pr-3">
          <vs-input
            v-model="requestLicense.odemeKanali"
            label="Ödeme Kanalı"
            type="text"
            class="w-full"
          />
        </div>
        <div class="vx-col w-full lg:w-3/12 pl-3">
          <vs-input
            v-model="requestLicense.token"
            label="Token/Referans"
            type="text"
            class="w-full"
          />
        </div>
      </div>

      <div class="vx-row">
        <div class="vx-col w-full">
          <vs-button
            color="info"
            type="filled"
            icon-pack="feather"
            icon="icon-eye"
            @click="previewLicense()"
            class="mr-2"
          >
            Önizle
          </vs-button>
          <vs-button
            color="success"
            type="filled"
            @click="addLicense()"
            class="w-full"
          >
            Lisansı Kaydet
          </vs-button>
        </div>
      </div>
    </vs-popup>

    <!-- LİSANS DÜZENLEME POPUP -->
    <vs-popup
      fullscreen
      class="holamundo"
      title="Lisans Düzenle"
      height="90vh"
      :active.sync="popupEdit"
    >
      <div class="vx-row mb-4">
        <div class="vx-col w-full">
          <div class="bg-grey-light p-4 rounded-lg">
            <h4 class="text-lg font-semibold mb-1 text-primary">
              Müşteri:
              {{
                (selectedLicense &&
                  selectedLicense.customer &&
                  selectedLicense.customer.caption) ||
                "N/A"
              }}
            </h4>
            <p class="text-sm text-grey mb-2">
              {{
                (selectedLicense &&
                  selectedLicense.customer &&
                  selectedLicense.customer.description) ||
                ""
              }}
            </p>
            <h5 class="text-md font-semibold text-success">
              Paket:
              {{
                (selectedLicense &&
                  selectedLicense.lisansPaket &&
                  selectedLicense.lisansPaket.paketAdi) ||
                "N/A"
              }}
            </h5>
          </div>
        </div>
      </div>

      <div class="vx-row mb-4">
        <div class="vx-col w-full lg:w-6/12 pr-3">
          <vs-input
            v-model="selectedLicense.baslangicTarihi"
            label="Başlangıç Tarihi"
            type="date"
            class="w-full"
            v-if="selectedLicense"
            disabled
          />
        </div>
        <div class="vx-col w-full lg:w-6/12 pl-3">
          <vs-input
            v-model="selectedLicense.bitisTarihi"
            label="Bitiş Tarihi"
            type="date"
            class="w-full"
            v-if="selectedLicense"
            disabled
          />
        </div>
      </div>

      <div class="vx-row mb-4">
        <div class="vx-col w-full lg:w-4/12 pr-3">
          <vs-input
            v-model="selectedLicense.orFiyat"
            label="Orijinal Fiyat"
            type="number"
            step="0.01"
            class="w-full"
            @input="calculateNetPriceEdit"
            v-if="selectedLicense"
          />
        </div>
        <div class="vx-col w-full lg:w-4/12 pr-3">
          <vs-input
            v-model="selectedLicense.iskontoTutar"
            label="İskonto Tutarı"
            type="number"
            step="0.01"
            class="w-full"
            @input="calculateNetPriceEdit"
            v-if="selectedLicense"
          />
        </div>
        <div class="vx-col w-full lg:w-4/12 pl-3">
          <vs-input
            v-model="selectedLicense.netFiyat"
            label="Net Fiyat"
            type="number"
            step="0.01"
            class="w-full"
            readonly
            v-if="selectedLicense"
          />
        </div>
      </div>

      <div class="vx-row mb-4">
        <div class="vx-col w-full lg:w-6/12 pr-3">
          <vs-select
            autocomplete
            class="selectExample w-full"
            label="Para Birimi"
            v-model="selectedLicense.paraBirimi"
            v-if="selectedLicense"
          >
            <vs-select-item value="USD" text="USD" />
            <vs-select-item value="TL" text="TL" />
            <vs-select-item value="EURO" text="EURO" />
          </vs-select>
        </div>
        <div class="vx-col w-full lg:w-6/12 pl-3">
          <vs-input
            v-model="selectedLicense.kullaniciSayisi"
            label="Kullanıcı Sayısı"
            type="number"
            class="w-full"
            v-if="selectedLicense"
          />
        </div>
      </div>

      <div class="vx-row mb-4">
        <div class="vx-col w-full lg:w-6/12 pr-3">
          <vs-select
            autocomplete
            class="selectExample w-full"
            label="Taslak Kullanıcı"
            v-model="selectedLicense.taslakUserId"
            v-if="selectedLicense"
          >
            <vs-select-item
              v-for="user in demoUsers"
              :key="user.id"
              :value="user.id"
              :text="`${user.email} - ID: ${user.id}`"
            />
          </vs-select>
        </div>
        <div class="vx-col w-full lg:w-6/12 pl-3">
          <vs-input
            v-model="selectedLicense.kullaniciSayisi"
            label="Kullanıcı Sayısı"
            type="number"
            class="w-full"
            v-if="selectedLicense"
          />
        </div>
      </div>

      <div class="vx-row mb-6">
        <div class="vx-col w-full lg:w-3/12 pr-3">
          <label class="vs-label">Oturum Sınırı</label>
          <vs-switch
            v-model="selectedLicense.oturumSiniri"
            v-if="selectedLicense"
          />
        </div>
        <div class="vx-col w-full lg:w-3/12 pr-3">
          <label class="vs-label">Teknik Destek</label>
          <vs-switch
            v-model="selectedLicense.destekVarMi"
            v-if="selectedLicense"
          />
        </div>
        <div class="vx-col w-full lg:w-3/12 pr-3">
          <label class="vs-label">Ödeme Durumu</label>
          <vs-switch
            v-model="selectedLicense.odemeDurum"
            v-if="selectedLicense"
          />
        </div>
        <div class="vx-col w-full lg:w-3/12 pl-3">
          <label class="vs-label">Lisans Kontrolü</label>
          <vs-switch
            v-model="selectedLicense.lisansKontrolVar"
            v-if="selectedLicense"
          />
        </div>
      </div>

      <!-- Yeni Alanlar (Güncelleme): DemoMu, Platform, OdemeKanali, Token -->
      <div class="vx-row mb-6">
        <div class="vx-col w-full lg:w-3/12 pr-3">
          <label class="vs-label">Demo mu?</label>
          <vs-switch v-model="selectedLicense.demoMu" v-if="selectedLicense" />
        </div>
        <div class="vx-col w-full lg:w-3/12 pr-3">
          <vs-select
            autocomplete
            class="selectExample w-full"
            label="Platform"
            v-model="selectedLicense.platform"
            v-if="selectedLicense"
          >
            <vs-select-item value="" text="Seçiniz" />
            <vs-select-item value="D7K" text="D7K" />
            <vs-select-item value="Diji" text="Diji" />
            <vs-select-item value="D7KTR" text="D7KTR" />
          </vs-select>
        </div>
        <div class="vx-col w-full lg:w-3/12 pr-3">
          <vs-input
            v-model="selectedLicense.odemeKanali"
            label="Ödeme Kanalı"
            type="text"
            class="w-full"
            v-if="selectedLicense"
          />
        </div>
        <div class="vx-col w-full lg:w-3/12 pl-3">
          <vs-input
            v-model="selectedLicense.token"
            label="Token/Referans"
            type="text"
            class="w-full"
            v-if="selectedLicense"
          />
        </div>
      </div>

      <div class="vx-row mb-6">
        <div class="vx-col w-full lg:w-6/12 pr-3">
          <label class="vs-label">Lisans Durdur</label>
          <vs-switch
            v-model="selectedLicense.lisansDurdur"
            v-if="selectedLicense"
          />
        </div>
        <div class="vx-col w-full lg:w-6/12 pl-3">
          <label class="vs-label">Arşiv</label>
          <vs-switch v-model="selectedLicense.arsiv" v-if="selectedLicense" />
        </div>
      </div>

      <div class="vx-row">
        <div class="vx-col w-full">
          <vs-button
            color="success"
            type="filled"
            @click="updateLicense()"
            class="w-full"
          >
            Güncelle
          </vs-button>
        </div>
      </div>
    </vs-popup>

    <!-- ÖNİZLEME POPUP -->
    <vs-popup title="Lisans Önizleme" :active.sync="popupPreview">
      <div class="p-4">
        <h4 class="text-lg font-semibold mb-4">Lisans Detayları</h4>

        <div class="vx-row mb-3">
          <div class="vx-col w-6/12">
            <strong>Müşteri:</strong> {{ previewData.customerName }}
          </div>
          <div class="vx-col w-6/12">
            <strong>Paket:</strong> {{ previewData.packageName }}
          </div>
        </div>

        <div class="vx-row mb-3">
          <div class="vx-col w-6/12">
            <strong>Başlangıç:</strong> {{ previewData.baslangicTarihi }}
          </div>
          <div class="vx-col w-6/12">
            <strong>Bitiş:</strong> {{ previewData.bitisTarihi }}
          </div>
        </div>

        <div class="vx-row mb-3">
          <div class="vx-col w-6/12">
            <strong>Orijinal Fiyat:</strong>
            {{ formatPrice(previewData.orFiyat) }} {{ previewData.paraBirimi }}
          </div>
          <div class="vx-col w-6/12">
            <strong>İskonto:</strong>
            {{ formatPrice(previewData.iskontoTutar) }}
            {{ previewData.paraBirimi }}
          </div>
        </div>

        <div class="vx-row mb-3">
          <div class="vx-col w-6/12">
            <strong>Net Fiyat:</strong> {{ formatPrice(previewData.netFiyat) }}
            {{ previewData.paraBirimi }}
          </div>
          <div class="vx-col w-6/12">
            <strong>Kullanıcı Sayısı:</strong> {{ previewData.kullaniciSayisi }}
          </div>
        </div>

        <div class="vx-row mb-3">
          <div class="vx-col w-6/12">
            <strong>Oturum Sınırı:</strong>
            {{ previewData.oturumSiniri ? "Var" : "Yok" }}
          </div>
          <div class="vx-col w-6/12">
            <strong>Teknik Destek:</strong>
            {{ previewData.destekVarMi ? "Var" : "Yok" }}
          </div>
        </div>

        <div class="text-center mt-4">
          <vs-button color="success" type="filled" @click="confirmAddLicense()">
            Onayla ve Kaydet
          </vs-button>
        </div>
      </div>
    </vs-popup>
  </div>
</template>

<script>
import axios from "axios";
import moment from "moment";

export default {
  data() {
    return {
      licenses: [],
      customers: [],
      packages: [],
      demoUsers: [],
      filteredLicenses: [],
      searchQuery: "",
      statusFilter: "active",
      platformFilter: "",
      odemeDurumFilter: "",

      // Popup states
      popupAdd: false,
      popupEdit: false,
      popupPreview: false,

      // Form data
      requestLicense: {
        customerId: null,
        lisansPaketId: null,
        baslangicTarihi: "",
        bitisTarihi: "",
        orFiyat: 0,
        iskontoTutar: 0,
        netFiyat: 0,
        paraBirimi: "TL",
        odemePeriodu: "Aylık",
        kullaniciSayisi: 1,
        oturumSiniri: false,
        destekVarMi: false,
        lisansDurdur: false,
        lisansKontrolVar: true,
        taslakUserId: null,
        odemeDurum: false,
        demoMu: false,
        platform: "",
        odemeKanali: "",
        token: "",
      },

      selectedLicense: null,
      previewData: {},
    };
  },

  metaInfo() {
    return {
      title: "Lisans Yönetimi",
    };
  },

  methods: {
    formatPrice(price) {
      return new Intl.NumberFormat("tr-TR", {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
      }).format(price);
    },
    /**
     * API çoğu kayıtta `platform` göndermiyor; brandType ile türetilir
     * (0 → D7K, 1 → Diji, 2 → D7KTR).
     */
    resolvePlatform(license) {
      if (!license) return "D7K";
      const raw = license.platform != null && String(license.platform).trim();
      if (raw) {
        const lower = raw.toLowerCase();
        if (lower === "diji") return "Diji";
        if (lower === "d7ktr") return "D7KTR";
        if (lower === "d7k") return "D7K";
      }
      const bt =
        license.brandType != null && license.brandType !== ""
          ? Number(license.brandType)
          : license.customer != null &&
            license.customer.brandType != null &&
            license.customer.brandType !== ""
          ? Number(license.customer.brandType)
          : null;
      if (bt === 1) return "Diji";
      if (bt === 2) return "D7KTR";
      return "D7K";
    },
    getPlatformText(platform) {
      const value = (platform || "").toString();
      if (!value) return "N/A";
      const lower = value.toLowerCase();
      if (lower === "diji") return "Diji";
      if (lower === "d7ktr") return "D7KTR";
      if (lower === "d7k") return "D7K";
      return value;
    },
    getPlatformLogo(platform) {
      const value = (platform || "").toString().toLowerCase();
      if (value === "d7k" || value === "d7ktr")
        return "https://link.d7ksuper.com/logo/d7k.png";
      if (value === "diji") return "https://link.d7ksuper.com/logo/diji.png";
      return "";
    },

    formatDate(date) {
      return new Date(date).toLocaleDateString("tr-TR");
    },

    getTaslakUserDisplay(license) {
      if (!license || !license.taslakUserId) {
        return "Taslak kullanıcı seçilmemiş";
      }

      // demoUsers listesinden ID ile eşleştir
      const user = this.demoUsers.find((u) => u.id === license.taslakUserId);

      if (user) {
        return user.email;
      }

      // Bulunamazsa ID göster
      return `ID: ${license.taslakUserId}`;
    },

    async getDemoUsers() {
      this.$vs.loading();
      var token = localStorage.getItem("UserToken");

      try {
        await axios
          .get("https://adminapi.d7ksuper.com/api/Packet/DemoUsers", {
            headers: {
              Authorization: `Bearer ${token}`,
              ApiKey: "2120C63E-E82C-42C6-B222-820601C50647",
            },
          })
          .then((response) => {
            this.$vs.loading.close();
            if (response.data.succeeded == true) {
              this.demoUsers = response.data.data;
            } else {
              this.$vs.notify({
                title: "Hata",
                text: response.data.message,
                color: "danger",
                position: "top-center",
              });
            }
          })
          .catch((error) => {
            this.$vs.loading.close();
            this.$vs.notify({
              title: "Hata",
              text:
                error.response.data.Message ||
                "Demo kullanıcılar alınırken hata oluştu",
              color: "danger",
              position: "top-center",
            });
          });
      } catch (err) {
        this.$vs.loading.close();
        console.error("getDemoUsers error:", err);
      }
    },

    getStatusClass(license) {
      const now = new Date();
      const endDate = new Date(license.bitisTarihi);

      if (license.lisansDurdur) return "badge-dark"; // Durdurulmuş - siyah
      if (endDate < now) return "badge-warning";

      // Aktif lisanslar için kalan gün sayısına göre renk
      const diffTime = endDate - now;
      const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

      if (diffDays <= 0) return "badge-warning";
      if (diffDays <= 7) return "badge-danger"; // Kritik - kırmızı
      if (diffDays <= 15) return "badge-warning"; // Yakın - sarı
      return "badge-success"; // Normal - yeşil
    },

    getRowClass(license) {
      const now = new Date();
      const endDate = new Date(license.bitisTarihi);

      if (license.lisansDurdur) return "table-danger"; // Durdurulmuş - kırmızı
      if (endDate < now) return "table-secondary"; // Süresi dolmuş - gri

      // Aktif lisanslar için kalan gün sayısına göre renk
      const diffTime = endDate - now;
      const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

      if (diffDays <= 0) return "table-secondary"; // Süresi dolmuş - gri
      if (diffDays <= 7) return "table-warning"; // Kritik - turuncu
      return "table-light"; // Aktif - beyaz
    },

    getOdemeDurumClass(license) {
      return license.odemeDurum ? "badge-success" : "badge-warning";
    },

    getOdemeDurumText(license) {
      return license.odemeDurum ? "Ödendi" : "Ödenmedi";
    },

    getStatusText(license) {
      const now = new Date();
      const endDate = new Date(license.bitisTarihi);

      if (license.lisansDurdur) return "Durdurulmuş";
      if (endDate < now) return "Süresi Dolmuş";

      // Aktif lisanslar için kalan gün sayısını hesapla
      const diffTime = endDate - now;
      const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

      if (diffDays <= 0) return "Süresi Dolmuş";
      if (diffDays <= 7) return `Aktif / ${diffDays} (Kritik)`;
      if (diffDays <= 15) return `Aktif / ${diffDays} (Yakın)`;
      return `Aktif / ${diffDays}`;
    },

    async getData() {
      this.$vs.loading();
      var token = localStorage.getItem("UserToken");

      try {
        // Lisansları getir
        await axios
          .get("https://adminapi.d7ksuper.com/api/LisansMap/GetAll", {
            headers: {
              Authorization: `Bearer ${token}`,
              ApiKey: "2120C63E-E82C-42C6-B222-820601C50647",
            },
          })
          .then((response) => {
            if (response.data.succeeded) {
              this.licenses = response.data.data;
              this.applyFilters();
            }
          });

        // Müşterileri getir
        await axios
          .get("https://adminapi.d7ksuper.com/api/Customer/GetCustomers", {
            headers: {
              Authorization: `Bearer ${token}`,
              ApiKey: "2120C63E-E82C-42C6-B222-820601C50647",
            },
          })
          .then((response) => {
            if (response.data.succeeded) {
              this.customers = response.data.data;
            }
          });

        // Paketleri getir
        await axios
          .get("https://adminapi.d7ksuper.com/api/Packet", {
            headers: {
              Authorization: `Bearer ${token}`,
              ApiKey: "2120C63E-E82C-42C6-B222-820601C50647",
            },
          })
          .then((response) => {
            if (response.data.succeeded) {
              this.packages = response.data.data;
            }
          });

        this.$vs.loading.close();
        this.$vs.notify({
          title: "Başarılı",
          text: "Veriler yüklendi",
          color: "success",
          position: "top-right",
        });
      } catch (error) {
        this.$vs.loading.close();
        this.$vs.notify({
          title: "Hata",
          text: "Veri alınırken hata oluştu",
          color: "danger",
          position: "top-center",
        });
      }
    },

    async addNew() {
      await this.getDemoUsers();
      this.requestLicense = {
        customerId: null,
        lisansPaketId: null,
        baslangicTarihi: "",
        bitisTarihi: "",
        orFiyat: 0,
        iskontoTutar: 0,
        netFiyat: 0,
        paraBirimi: "TL",
        odemePeriodu: "Aylık",
        kullaniciSayisi: 1,
        oturumSiniri: false,
        destekVarMi: false,
        lisansDurdur: false,
        lisansKontrolVar: true,
        taslakUserId: null,
        odemeDurum: false,
        demoMu: false,
        platform: "",
        odemeKanali: "",
        token: "",
      };
      this.popupAdd = true;
    },

    async editLicense(license) {
      await this.getDemoUsers();
      this.selectedLicense = { ...license };

      // Tarih formatını düzenle (YYYY-MM-DD formatına çevir) - Moment.js ile
      if (this.selectedLicense.baslangicTarihi) {
        this.selectedLicense.baslangicTarihi = moment(
          this.selectedLicense.baslangicTarihi
        ).format("YYYY-MM-DD");
      }

      if (this.selectedLicense.bitisTarihi) {
        this.selectedLicense.bitisTarihi = moment(
          this.selectedLicense.bitisTarihi
        ).format("YYYY-MM-DD");
      }

      // Taslak User ID'yi number'a çevir
      if (this.selectedLicense.taslakUserId) {
        this.selectedLicense.taslakUserId = parseInt(
          this.selectedLicense.taslakUserId
        );

        // Eğer demoUsers listesinde bu kullanıcı yoksa, lisans verisindeki user'ı ekle
        const existingUser = this.demoUsers.find(
          (u) => u.id === this.selectedLicense.taslakUserId
        );
        if (!existingUser && this.selectedLicense.user) {
          this.demoUsers.push({
            id: this.selectedLicense.user.id,
            email: this.selectedLicense.user.email,
            firstName: this.selectedLicense.user.firstName,
            lastName: this.selectedLicense.user.lastName,
          });
        }
      }

      // Yeni alanlarda boş değerleri varsayılanla doldur
      if (
        typeof this.selectedLicense.demoMu === "undefined" ||
        this.selectedLicense.demoMu === null
      ) {
        this.selectedLicense.demoMu = false;
      }
      if (
        typeof this.selectedLicense.platform === "undefined" ||
        this.selectedLicense.platform === null
      ) {
        this.selectedLicense.platform = "";
      }
      if (
        typeof this.selectedLicense.odemeKanali === "undefined" ||
        this.selectedLicense.odemeKanali === null
      ) {
        this.selectedLicense.odemeKanali = "";
      }
      if (
        typeof this.selectedLicense.token === "undefined" ||
        this.selectedLicense.token === null
      ) {
        this.selectedLicense.token = "";
      }
      if (
        typeof this.selectedLicense.arsiv === "undefined" ||
        this.selectedLicense.arsiv === null
      ) {
        this.selectedLicense.arsiv = false;
      }

      this.popupEdit = true;
    },

    onCustomerChange() {
      // Müşteri seçildiğinde ek işlemler
    },

    getSelectedCustomerName() {
      const customer = this.customers.find(
        (c) => c.id === this.requestLicense.customerId
      );
      return customer ? customer.caption + " - " + customer.description : "";
    },

    selectPackage(pkg) {
      if (!pkg.satilabilir) {
        this.$vs.notify({
          title: "Uyarı",
          text: "Bu paket satılabilir değil, seçilemez.",
          color: "warning",
          position: "top-center",
        });
        return;
      }
      this.requestLicense.lisansPaketId = pkg.id;
      this.onPackageChange();
    },

    getPackageIcon(index) {
      const icons = ["PackageIcon", "StarIcon", "ZapIcon", "AwardIcon"];
      return icons[index % icons.length];
    },

    onPackageChange() {
      // Paket seçildiğinde fiyat bilgilerini otomatik doldur
      const selectedPackage = this.packages.find(
        (p) => p.id === this.requestLicense.lisansPaketId
      );
      if (selectedPackage) {
        this.requestLicense.orFiyat = selectedPackage.aylikFiyat;
        this.requestLicense.paraBirimi = selectedPackage.paraBirimi;
        this.requestLicense.kullaniciSayisi = selectedPackage.kullaniciSayisi;
        this.requestLicense.oturumSiniri = selectedPackage.oturumSiniri;
        this.requestLicense.destekVarMi = selectedPackage.destekVarMi;
        this.requestLicense.taslakUserId = selectedPackage.taslakUserId;

        // Eğer demoUsers listesinde bu kullanıcı yoksa, paket verisindeki user'ı ekle
        if (selectedPackage.taslakUserId && selectedPackage.user) {
          const existingUser = this.demoUsers.find(
            (u) => u.id === selectedPackage.taslakUserId
          );
          if (!existingUser) {
            this.demoUsers.push({
              id: selectedPackage.user.id,
              email: selectedPackage.user.email,
              firstName: selectedPackage.user.firstName,
              lastName: selectedPackage.user.lastName,
            });
          }
        }

        this.calculateNetPrice();
        this.setDefaultDates();
      }
    },

    setDefaultDates() {
      const today = new Date();
      const startDate = today.toISOString().split("T")[0];

      let endDate;
      if (this.requestLicense.odemePeriodu === "Aylık") {
        // 1 ay ekle
        const endDateObj = new Date(today);
        endDateObj.setMonth(endDateObj.getMonth() + 1);
        endDate = endDateObj.toISOString().split("T")[0];
      } else if (this.requestLicense.odemePeriodu === "Yıllık") {
        // 1 yıl ekle
        const endDateObj = new Date(today);
        endDateObj.setFullYear(endDateObj.getFullYear() + 1);
        endDate = endDateObj.toISOString().split("T")[0];
      } else {
        // Varsayılan olarak 1 ay
        const endDateObj = new Date(today);
        endDateObj.setMonth(endDateObj.getMonth() + 1);
        endDate = endDateObj.toISOString().split("T")[0];
      }

      this.requestLicense.baslangicTarihi = startDate;
      this.requestLicense.bitisTarihi = endDate;
    },

    onPaymentPeriodChange() {
      // Ödeme periyodu değiştiğinde bitiş tarihini güncelle
      if (this.requestLicense.baslangicTarihi) {
        const startDate = new Date(this.requestLicense.baslangicTarihi);
        let endDate;

        if (this.requestLicense.odemePeriodu === "Aylık") {
          // 1 ay ekle
          const endDateObj = new Date(startDate);
          endDateObj.setMonth(endDateObj.getMonth() + 1);
          endDate = endDateObj.toISOString().split("T")[0];
        } else if (this.requestLicense.odemePeriodu === "Yıllık") {
          // 1 yıl ekle
          const endDateObj = new Date(startDate);
          endDateObj.setFullYear(endDateObj.getFullYear() + 1);
          endDate = endDateObj.toISOString().split("T")[0];
        }

        this.requestLicense.bitisTarihi = endDate;
      } else {
        // Başlangıç tarihi yoksa bugünden başla
        this.setDefaultDates();
      }
    },

    calculateNetPrice() {
      this.requestLicense.netFiyat =
        this.requestLicense.orFiyat - this.requestLicense.iskontoTutar;
    },

    calculateNetPriceEdit() {
      if (this.selectedLicense) {
        this.selectedLicense.netFiyat =
          this.selectedLicense.orFiyat - this.selectedLicense.iskontoTutar;
      }
    },

    previewLicense() {
      const customer = this.customers.find(
        (c) => c.id === this.requestLicense.customerId
      );
      const package_ = this.packages.find(
        (p) => p.id === this.requestLicense.lisansPaketId
      );

      this.previewData = {
        customerName: (customer && customer.name) || "N/A",
        packageName: (package_ && package_.paketAdi) || "N/A",
        baslangicTarihi: this.requestLicense.baslangicTarihi,
        bitisTarihi: this.requestLicense.bitisTarihi,
        orFiyat: this.requestLicense.orFiyat,
        iskontoTutar: this.requestLicense.iskontoTutar,
        netFiyat: this.requestLicense.netFiyat,
        paraBirimi: this.requestLicense.paraBirimi,
        kullaniciSayisi: this.requestLicense.kullaniciSayisi,
        oturumSiniri: this.requestLicense.oturumSiniri,
        destekVarMi: this.requestLicense.destekVarMi,
      };

      this.popupPreview = true;
    },

    async confirmAddLicense() {
      this.popupPreview = false;
      await this.addLicense();
    },

    async addLicense() {
      if (
        !this.requestLicense.customerId ||
        !this.requestLicense.lisansPaketId
      ) {
        this.$vs.notify({
          title: "Uyarı",
          text: "Müşteri ve paket seçilmelidir",
          color: "warning",
          position: "top-center",
        });
        return;
      }

      this.$vs.loading();
      var token = localStorage.getItem("UserToken");

      try {
        await axios
          .post(
            "https://adminapi.d7ksuper.com/api/LisansMap/CreateLisans",
            this.requestLicense,
            {
              headers: {
                Authorization: `Bearer ${token}`,
                ApiKey: "2120C63E-E82C-42C6-B222-820601C50647",
              },
            }
          )
          .then((response) => {
            this.$vs.loading.close();
            if (response.data.succeeded) {
              this.$vs.notify({
                color: "success",
                title: "Başarılı",
                text: "Lisans eklendi",
                position: "top-right",
              });
              this.popupAdd = false;
              this.getData();
            } else {
              this.$vs.notify({
                title: "Hata",
                text: response.data.message,
                color: "danger",
                position: "top-center",
              });
            }
          });
      } catch (error) {
        this.$vs.loading.close();
        this.$vs.notify({
          title: "Hata",
          text: "Lisans eklenirken hata oluştu",
          color: "danger",
          position: "top-center",
        });
      }
    },
    async copyLicense(license) {
      await this.getDemoUsers();
      const customerId =
        license.customerId || (license.customer && license.customer.id) || null;
      const lisansPaketId =
        license.lisansPaketId ||
        (license.lisansPaket && license.lisansPaket.id) ||
        null;

      // input type=date alanları için YYYY-MM-DD formatı
      const baslangic = license.baslangicTarihi
        ? moment(license.baslangicTarihi).format("YYYY-MM-DD")
        : "";
      const bitis = license.bitisTarihi
        ? moment(license.bitisTarihi).format("YYYY-MM-DD")
        : "";

      this.requestLicense = {
        customerId: customerId,
        lisansPaketId: lisansPaketId,
        baslangicTarihi: baslangic,
        bitisTarihi: bitis,
        orFiyat: license.orFiyat || 0,
        iskontoTutar: license.iskontoTutar || 0,
        netFiyat: (license.orFiyat || 0) - (license.iskontoTutar || 0),
        paraBirimi: license.paraBirimi || "TL",
        odemePeriodu: license.odemePeriodu || "Aylık",
        kullaniciSayisi: license.kullaniciSayisi || 1,
        oturumSiniri: !!license.oturumSiniri,
        destekVarMi: !!license.destekVarMi,
        lisansDurdur: false,
        lisansKontrolVar: !!license.lisansKontrolVar,
        taslakUserId:
          license.taslakUserId || (license.user && license.user.id) || null,
        odemeDurum: false,
        demoMu: !!license.demoMu,
        platform: license.platform || "",
        odemeKanali: license.odemeKanali || "",
        token: license.token || "",
      };

      // Eğer seçili taslak kullanıcı listede yoksa ekle
      if (this.requestLicense.taslakUserId && license.user) {
        const exists = this.demoUsers.find(
          (u) => u.id === this.requestLicense.taslakUserId
        );
        if (!exists) {
          this.demoUsers.push({
            id: license.user.id,
            email: license.user.email,
            firstName: license.user.firstName,
            lastName: license.user.lastName,
          });
        }
      }

      // Create popup'unu aç
      this.popupAdd = true;
    },

    async updateLicense() {
      if (!this.selectedLicense) {
        this.$vs.notify({
          title: "Uyarı",
          text: "Düzenlenecek lisans bulunamadı",
          color: "warning",
          position: "top-center",
        });
        return;
      }

      this.$vs.loading();
      var token = localStorage.getItem("UserToken");

      // Tarih formatını düzenle
      const updateData = { ...this.selectedLicense };
      if (updateData.baslangicTarihi) {
        updateData.baslangicTarihi = new Date(
          updateData.baslangicTarihi
        ).toISOString();
      }
      if (updateData.bitisTarihi) {
        updateData.bitisTarihi = new Date(updateData.bitisTarihi).toISOString();
      }

      try {
        await axios
          .put(
            "https://adminapi.d7ksuper.com/api/LisansMap/UpdateLisans",
            updateData,
            {
              headers: {
                Authorization: `Bearer ${token}`,
                ApiKey: "2120C63E-E82C-42C6-B222-820601C50647",
              },
            }
          )
          .then((response) => {
            this.$vs.loading.close();
            if (response.data.succeeded) {
              this.$vs.notify({
                color: "success",
                title: "Başarılı",
                text: "Lisans güncellendi",
                position: "top-right",
              });
              this.popupEdit = false;
              this.getData();
            } else {
              this.$vs.notify({
                title: "Hata",
                text: response.data.message,
                color: "danger",
                position: "top-center",
              });
            }
          });
      } catch (error) {
        this.$vs.loading.close();
        this.$vs.notify({
          title: "Hata",
          text: "Lisans güncellenirken hata oluştu",
          color: "danger",
          position: "top-center",
        });
      }
    },

    async deleteLicense(license) {
      const customerName =
        (license.customer && license.customer.caption) || "N/A";
      const packageName =
        (license.lisansPaket && license.lisansPaket.paketAdi) || "N/A";

      this.$vs.dialog({
        type: "confirm",
        color: "danger",
        title: "Lisansı Sil",
        text: `${customerName} - ${packageName} lisansını silmek istediğinizden emin misiniz?`,
        acceptText: "Evet, Sil",
        cancelText: "Hayır, İptal",
        accept: async () => {
          this.$vs.loading();
          var token = localStorage.getItem("UserToken");

          try {
            await axios
              .delete(
                `https://adminapi.d7ksuper.com/api/LisansMap/DeleteLisans/${license.id}`,
                {
                  headers: {
                    Authorization: `Bearer ${token}`,
                    ApiKey: "2120C63E-E82C-42C6-B222-820601C50647",
                  },
                }
              )
              .then((response) => {
                this.$vs.loading.close();
                if (response.data.succeeded) {
                  this.$vs.notify({
                    color: "success",
                    title: "Başarılı",
                    text: "Lisans silindi",
                    position: "top-right",
                  });
                  this.getData();
                } else {
                  this.$vs.notify({
                    title: "Hata",
                    text: response.data.message,
                    color: "danger",
                    position: "top-center",
                  });
                }
              });
          } catch (error) {
            this.$vs.loading.close();
            this.$vs.notify({
              title: "Hata",
              text: "Lisans silinirken hata oluştu",
              color: "danger",
              position: "top-center",
            });
          }
        },
      });
    },

    applyFilters() {
      let filtered = [...this.licenses];

      // Arşiv filtresi: Sadece 'archived' seçildiğinde arşivlenmiş kayıtları göster
      // Diğer durumlarda arşivlenmiş kayıtları gizle
      if (this.statusFilter === "archived") {
        // Sadece arşivlenmiş kayıtları göster
        filtered = filtered.filter((license) => license.arsiv);
      } else {
        // Arşivlenmiş kayıtları gizle
        filtered = filtered.filter((license) => !license.arsiv);
      }

      // Arama filtresi
      if (this.searchQuery) {
        filtered = filtered.filter(
          (license) =>
            (license.customer &&
              license.customer.description &&
              license.customer.caption
                .toLowerCase()
                .includes(this.searchQuery.toLowerCase())) ||
            (license.customer &&
              license.customer.email &&
              license.customer.email
                .toLowerCase()
                .includes(this.searchQuery.toLowerCase()))
        );
      }

      // Durum filtresi (archived hariç)
      if (this.statusFilter && this.statusFilter !== "archived") {
        const now = new Date();
        filtered = filtered.filter((license) => {
          const endDate = new Date(license.bitisTarihi);

          switch (this.statusFilter) {
            case "active":
              return !license.lisansDurdur && endDate >= now;
            case "expired":
              return endDate < now;
            case "stopped":
              return license.lisansDurdur;
            default:
              return true;
          }
        });
      }

      // Platform filtresi (API'de platform boş olabilir → resolvePlatform / brandType)
      if (this.platformFilter) {
        filtered = filtered.filter(
          (license) => this.resolvePlatform(license) === this.platformFilter
        );
      }

      // Ödeme Durumu filtresi
      if (this.odemeDurumFilter) {
        if (this.odemeDurumFilter === "paid") {
          filtered = filtered.filter((license) => !!license.odemeDurum);
        } else if (this.odemeDurumFilter === "unpaid") {
          filtered = filtered.filter((license) => !license.odemeDurum);
        }
      }

      this.filteredLicenses = filtered;
    },
  },

  async mounted() {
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
    await this.getDemoUsers();
    this.getData();
  },
};
</script>

<style scoped>
/* Modern Package Selector */
.license-table-container {
  max-height: 60vh;
  overflow-y: auto;
}
.package-selector-container {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  border-radius: 20px;
  padding: 24px;
  margin-top: 8px;
  position: relative;
  overflow: hidden;
}

.package-selector-container::before {
  content: "";
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: url('data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><defs><pattern id="grain" width="100" height="100" patternUnits="userSpaceOnUse"><circle cx="25" cy="25" r="1" fill="white" opacity="0.1"/><circle cx="75" cy="75" r="1" fill="white" opacity="0.1"/><circle cx="50" cy="10" r="0.5" fill="white" opacity="0.1"/><circle cx="10" cy="60" r="0.5" fill="white" opacity="0.1"/><circle cx="90" cy="40" r="0.5" fill="white" opacity="0.1"/></pattern></defs><rect width="100" height="100" fill="url(%23grain)"/></svg>');
  pointer-events: none;
}

.selector-header {
  text-align: center;
  margin-bottom: 24px;
  position: relative;
  z-index: 1;
}

.selector-header h4 {
  color: white;
  font-size: 24px;
  font-weight: 700;
  margin: 0 0 8px 0;
  text-shadow: 0 2px 4px rgba(0, 0, 0, 0.3);
}

.selector-subtitle {
  color: rgba(255, 255, 255, 0.9);
  font-size: 14px;
  margin: 0;
  font-weight: 400;
}

.package-cards-container {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 20px;
  position: relative;
  z-index: 1;
}

.package-cards-container-full {
  display: grid;
  grid-template-columns: repeat(6, 1fr);
  gap: 16px;
  position: relative;
  z-index: 1;
}

.package-card {
  background: white;
  border-radius: 16px;
  padding: 24px;
  cursor: pointer;
  transition: all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275);
  position: relative;
  border: 2px solid transparent;
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.1);
  overflow: hidden;
}

.package-card-full {
  background: white;
  border-radius: 12px;
  padding: 16px;
  cursor: pointer;
  transition: all 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275);
  position: relative;
  border: 2px solid transparent;
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.08);
  overflow: hidden;
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  min-height: 180px;
}

.package-card::before {
  content: "";
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 4px;
  background: linear-gradient(90deg, #667eea, #764ba2);
  transform: scaleX(0);
  transition: transform 0.3s ease;
}

.package-card:hover {
  transform: translateY(-8px) scale(1.02);
  box-shadow: 0 20px 40px rgba(0, 0, 0, 0.15);
  border-color: #667eea;
}

.package-card:hover::before {
  transform: scaleX(1);
}

.package-card.selected {
  transform: translateY(-4px);
  border-color: #667eea;
  box-shadow: 0 16px 40px rgba(102, 126, 234, 0.3);
  background: linear-gradient(135deg, #f8f9ff 0%, #ffffff 100%);
}

.package-card.selected::before {
  transform: scaleX(1);
}

/* Full Width Card Styles */
.package-card-full::before {
  content: "";
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 3px;
  background: linear-gradient(90deg, #667eea, #764ba2);
  transform: scaleX(0);
  transition: transform 0.3s ease;
}

.package-card-full:hover {
  transform: translateY(-4px) scale(1.02);
  box-shadow: 0 12px 24px rgba(0, 0, 0, 0.12);
  border-color: #667eea;
}

.package-card-full:hover::before {
  transform: scaleX(1);
}

.package-card-full.selected {
  transform: translateY(-2px);
  border-color: #667eea;
  box-shadow: 0 8px 20px rgba(102, 126, 234, 0.25);
  background: linear-gradient(135deg, #f8f9ff 0%, #ffffff 100%);
}

.package-card-full.selected::before {
  transform: scaleX(1);
}

.package-card-full.disabled {
  opacity: 0.6;
  cursor: not-allowed;
  pointer-events: none;
  filter: grayscale(0.3);
}

.package-card-full.disabled:hover {
  transform: none;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);
  border-color: #e2e8f0;
}

.package-card-full.disabled:hover::before {
  transform: scaleX(0);
}

.package-icon {
  text-align: center;
  margin-bottom: 20px;
}

.icon-wrapper {
  width: 60px;
  height: 60px;
  border-radius: 50%;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  margin: 0 auto;
  transition: all 0.3s ease;
}

.icon-1 {
  background: linear-gradient(135deg, #667eea, #764ba2);
  color: white;
}

.icon-2 {
  background: linear-gradient(135deg, #ff6b6b, #ff8e8e);
  color: white;
}

.icon-3 {
  background: linear-gradient(135deg, #4ecdc4, #44a08d);
  color: white;
}

.icon-4 {
  background: linear-gradient(135deg, #f093fb, #f5576c);
  color: white;
}

.package-card:hover .icon-wrapper {
  transform: scale(1.1) rotate(5deg);
}

.package-name {
  font-size: 20px;
  font-weight: 700;
  color: #2d3748;
  text-align: center;
  margin-bottom: 20px;
  line-height: 1.2;
}

/* Full Width Card Specific Styles */
.package-name-wrapper {
  display: flex;
  align-items: center;
  justify-content: center;
  flex-wrap: wrap;
  margin-bottom: 12px;
  gap: 8px;
}

.package-card-full .package-name {
  font-size: 16px;
  line-height: 1.3;
  margin: 0;
}

.package-card-full .package-icon {
  margin-bottom: 12px;
}

.package-card-full .icon-wrapper {
  width: 50px;
  height: 50px;
}

.package-card-full .price-section {
  margin-bottom: 16px;
  padding: 12px;
}

.package-card-full .amount {
  font-size: 24px;
}

.package-card-full .package-features {
  margin-bottom: 12px;
  flex-grow: 1;
}

.package-card-full .feature-row {
  font-size: 12px;
  margin-bottom: 8px;
  justify-content: flex-start;
}

.package-card-full .feature-row svg {
  margin-right: 8px;
}

.package-card-full .check-circle {
  width: 32px;
  height: 32px;
}

.price-section {
  text-align: center;
  margin-bottom: 24px;
  padding: 20px;
  background: linear-gradient(135deg, #f7fafc 0%, #edf2f7 100%);
  border-radius: 12px;
  border: 1px solid #e2e8f0;
}

.main-price {
  display: flex;
  align-items: baseline;
  justify-content: center;
  margin-bottom: 8px;
}

.currency {
  font-size: 16px;
  color: #718096;
  font-weight: 600;
  margin-right: 4px;
}

.amount {
  font-size: 32px;
  font-weight: 800;
  color: #2d3748;
  line-height: 1;
}

.period {
  font-size: 14px;
  color: #718096;
  font-weight: 500;
  margin-left: 4px;
}

.yearly-price {
  font-size: 12px;
  color: #718096;
  font-weight: 500;
}

.package-features {
  margin-bottom: 20px;
}

.feature-row {
  display: flex;
  align-items: center;
  justify-content: flex-start;
  margin-bottom: 12px;
  font-size: 14px;
  color: #4a5568;
  font-weight: 500;
}

.feature-row svg {
  margin-right: 12px;
  flex-shrink: 0;
}

.success-icon {
  color: #48bb78 !important;
}

.warning-icon {
  color: #ed8936 !important;
}

.danger-icon {
  color: #e53e3e !important;
}

.info-icon {
  color: #3182ce !important;
}

.select-indicator {
  text-align: center;
  margin-top: auto;
}

.check-circle {
  width: 40px;
  height: 40px;
  border-radius: 50%;
  background: linear-gradient(135deg, #667eea, #764ba2);
  color: white;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 4px 12px rgba(102, 126, 234, 0.4);
  animation: pulse 2s infinite;
}

@keyframes pulse {
  0% {
    transform: scale(1);
  }
  50% {
    transform: scale(1.05);
  }
  100% {
    transform: scale(1);
  }
}

/* Customer Selection Styles */
.vs-label {
  font-weight: 700;
  color: #2d3748;
  margin-bottom: 12px;
  display: block;
  font-size: 16px;
}

.text-grey {
  color: #718096;
  font-size: 13px;
  margin-top: 6px;
  display: block;
}

/* Responsive Design */
@media (max-width: 1200px) {
  .package-cards-container-full {
    grid-template-columns: repeat(4, 1fr);
  }
}

@media (max-width: 992px) {
  .package-cards-container-full {
    grid-template-columns: repeat(3, 1fr);
  }
}

@media (max-width: 768px) {
  .package-cards-container {
    grid-template-columns: 1fr;
    gap: 16px;
  }

  .package-cards-container-full {
    grid-template-columns: repeat(2, 1fr);
    gap: 12px;
  }

  .package-selector-container {
    padding: 20px;
    border-radius: 16px;
  }

  .selector-header h4 {
    font-size: 20px;
  }

  .package-card {
    padding: 20px;
  }

  .package-card-full {
    padding: 12px;
    min-height: 180px;
  }

  .package-card-full .package-name {
    font-size: 14px;
  }

  .package-card-full .amount {
    font-size: 20px;
  }
}

@media (max-width: 576px) {
  .package-cards-container-full {
    grid-template-columns: 1fr;
  }

  .package-card-full {
    min-height: 160px;
  }
}
</style>
