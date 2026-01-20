<template>
  <div class="p-4">
    <!-- Tab Navigation -->
    <div
      class="vx-row"
      style="height: 75vh; overflow-y: auto; margin: 0; padding: 0"
    >
      <div class="vx-col w-full">
        <b-tabs content-class="mt-3">
          <b-tab title="Satış Siparişi Oluştur" active>
            <template #title>
              <feather-icon icon="PlusCircleIcon" size="16"></feather-icon>
              Satış Siparişi Oluştur
            </template>
            <!-- Müşteri Seçim ve İşlem Butonları -->
            <div class="vx-row mb-4">
              <div class="vx-col w-full lg:w-6/12">
                <vs-card>
                  <div class="mb-3">
                    <label class="d-flex align-items-center mb-2">
                      <feather-icon icon="UserIcon" class="mr-1"></feather-icon>
                      Müşteri Seçiniz <span class="text-danger">*</span>
                    </label>
                    <v-select
                      @input="musteriSelected"
                      :filterable="true"
                      :options="musteriler"
                      v-model="selectedMusteri"
                      :getOptionLabel="
                        (musteriler) => `${musteriler.KOD} - ${musteriler.AD}`
                      "
                      placeholder="Müşteri seçin veya arayın..."
                    >
                      <template slot="no-options">
                        <div class="text-center p-2">Müşteri bulunamadı</div>
                      </template>
                      <template slot="option" slot-scope="option">
                        <div class="d-flex align-items-center">
                          <strong>{{ option["KOD"] }}</strong> -
                          {{ option["AD"] }}
                        </div>
                      </template>
                      <template slot="selected-option" slot-scope="option">
                        <div class="d-flex align-items-center">
                          <strong>{{ option["KOD"] }}</strong> -
                          {{ option["AD"] }}
                        </div>
                      </template>
                    </v-select>
                  </div>
                </vs-card>
              </div>
              <div class="vx-col w-full lg:w-6/12">
                <vs-card>
                  <div class="d-flex flex-wrap gap-2 mt-6">
                    <vs-button
                      color="success"
                      class="flex-1 d-flex align-items-center justify-content-center"
                      @click="siparisEkle"
                      :disabled="!selectedMusteri"
                      size="large"
                    >
                      <feather-icon
                        icon="PlusCircleIcon"
                        class="mr-2"
                        style="vertical-align: middle"
                      ></feather-icon>
                      Ürün Ekle
                    </vs-button>
                    <vs-button
                      color="primary"
                      class="flex-1 d-flex align-items-center justify-content-center"
                      @click="siparisOlustur"
                      :disabled="
                        eklenmisUrunler.length === 0 || !selectedMusteri
                      "
                      size="large"
                    >
                      <feather-icon
                        icon="SaveIcon"
                        class="mr-2"
                        style="vertical-align: middle"
                      ></feather-icon>
                      {{ siparisOlusturButtonText }}
                    </vs-button>
                    <vs-button
                      color="warning"
                      class="flex-1 d-flex align-items-center justify-content-center"
                      @click="temizle"
                      size="large"
                    >
                      <feather-icon
                        icon="RefreshCwIcon"
                        class="mr-2"
                        style="vertical-align: middle"
                      ></feather-icon>
                      Temizle
                    </vs-button>
                  </div>
                </vs-card>
              </div>
            </div>

            <!-- Müşteri Limit Bilgileri -->
            <div class="vx-row mb-4" v-show="selectedMusteri && limit">
              <div class="vx-col w-full lg:w-3/12 mb-4 lg:mb-0">
                <vs-card class="stat-card border-left-primary">
                  <div class="d-flex align-items-center">
                    <div
                      class="stat-icon bg-primary text-white rounded p-3 mr-3"
                    >
                      <feather-icon
                        icon="CreditCardIcon"
                        size="24"
                      ></feather-icon>
                    </div>
                    <div>
                      <h6 class="mb-1 text-muted small">Açık Hesap Limiti</h6>
                      <p class="mb-0 font-weight-bold h5">
                        {{ formatNumber(acikHesapLimiti) }} {{ priceUnit }}
                      </p>
                    </div>
                  </div>
                </vs-card>
              </div>
              <div class="vx-col w-full lg:w-3/12 mb-4 lg:mb-0">
                <vs-card class="stat-card border-left-warning">
                  <div class="d-flex align-items-center">
                    <div
                      class="stat-icon bg-warning text-white rounded p-3 mr-3"
                    >
                      <feather-icon
                        icon="FileTextIcon"
                        size="24"
                      ></feather-icon>
                    </div>
                    <div>
                      <h6 class="mb-1 text-muted small">Açık Sipariş Tutarı</h6>
                      <p class="mb-0 font-weight-bold h5">
                        {{ formatNumber(acikSiparisTutari) }} {{ priceUnit }}
                      </p>
                    </div>
                  </div>
                </vs-card>
              </div>
              <div class="vx-col w-full lg:w-3/12 mb-4 lg:mb-0">
                <vs-card
                  class="stat-card"
                  :class="
                    cariHesapBakiye < 0
                      ? 'border-left-danger'
                      : 'border-left-info'
                  "
                >
                  <div class="d-flex align-items-center">
                    <div
                      class="stat-icon rounded p-3 mr-3"
                      :class="cariHesapBakiye < 0 ? 'bg-danger' : 'bg-info'"
                    >
                      <feather-icon
                        icon="DollarSignIcon"
                        size="24"
                        class="text-white"
                      ></feather-icon>
                    </div>
                    <div>
                      <h6 class="mb-1 text-muted small">Cari Hesap Bakiyesi</h6>
                      <p
                        class="mb-0 font-weight-bold h5"
                        :class="cariHesapBakiye < 0 ? 'text-danger' : ''"
                      >
                        {{ formatNumber(cariHesapBakiye) }} {{ priceUnit }}
                      </p>
                    </div>
                  </div>
                </vs-card>
              </div>
              <div class="vx-col w-full lg:w-3/12 mb-4 lg:mb-0">
                <vs-card class="stat-card border-left-success">
                  <div class="d-flex align-items-center">
                    <div
                      class="stat-icon bg-success text-white rounded p-3 mr-3"
                    >
                      <feather-icon
                        icon="ShoppingBagIcon"
                        size="24"
                      ></feather-icon>
                    </div>
                    <div>
                      <h6 class="mb-1 text-muted small">Toplam Tutar</h6>
                      <p class="mb-0 font-weight-bold h5">
                        {{ formatNumber(tutar) }} {{ priceUnit }}
                      </p>
                    </div>
                  </div>
                </vs-card>
              </div>
            </div>

            <!-- Eklenen Ürünler Listesi -->
            <div class="vx-row" v-show="eklenmisUrunler.length > 0">
              <div class="vx-col w-full">
                <vs-card class="urunler-list-card">
                  <div slot="header" class="p-3 border-bottom">
                    <h5 class="mb-0 d-flex align-items-center">
                      <feather-icon
                        icon="PackageIcon"
                        class="mr-2"
                      ></feather-icon>
                      Eklenen Ürünler ({{ eklenmisUrunler.length }})
                    </h5>
                  </div>
                  <div class="table-responsive urunler-table-container">
                    <table class="table table-striped table-hover mb-0">
                      <thead class="thead-light">
                        <tr>
                          <th>Stok Kodu</th>
                          <th>Stok Adı</th>
                          <th class="text-right">Miktar</th>
                          <th class="text-right">Mal Fazlası</th>
                          <th>Birim</th>
                          <th class="text-right">Birim Fiyat</th>
                          <th class="text-center">Talep Birim Fiyat</th>
                          <th class="text-right">Tutar</th>
                          <th>Para Birimi</th>
                          <th>Teslim Tarihi</th>
                          <th class="text-center">Bedelsiz</th>
                          <th class="text-center">İşlemler</th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr
                          v-for="urun in eklenmisUrunler"
                          :key="urun.ID"
                          :class="{ 'bedelsiz-row': urun.BEDELSIZ }"
                        >
                          <td>
                            <strong>{{ urun.KOD }}</strong>
                          </td>
                          <td>{{ urun.AD }}</td>
                          <td class="text-right">
                            {{ formatStok(urun.SF_MIKTAR) }}
                          </td>
                          <td class="text-right">
                            <span
                              v-if="urun.MF_MIKTAR > 0"
                              class="badge badge-info"
                            >
                              {{ formatStok(urun.MF_MIKTAR) }}
                              {{ urun.IUNIT }}
                            </span>
                            <span v-else class="text-muted">-</span>
                          </td>
                          <td>
                            <span class="badge badge-secondary">{{
                              urun.IUNIT
                            }}</span>
                          </td>
                          <td class="text-right">
                            {{ formatNumber(urun.OR_FIYAT, 2) }}
                          </td>
                          <td class="text-center">
                            <span
                              v-if="
                                urun.REFNUM03 === 1 || urun.TALEP_BIRIM_FIYAT
                              "
                              class="badge badge-warning"
                            >
                              Evet
                            </span>
                            <span v-else class="text-muted">Hayır</span>
                          </td>
                          <td class="text-right">
                            <strong>{{
                              formatNumber(urun.OR_TUTAR, 2)
                            }}</strong>
                          </td>
                          <td>
                            <span class="badge badge-primary">{{
                              urun.PRICEUNIT
                            }}</span>
                          </td>
                          <td>{{ formatDate(urun.DELIVERY_DATE) }}</td>
                          <td class="text-center">
                            <span
                              v-if="urun.BEDELSIZ"
                              class="badge badge-success"
                              >Evet</span
                            >
                            <span v-else class="text-muted">Hayır</span>
                          </td>
                          <td class="text-center">
                            <vs-button
                              color="warning"
                              @click="duzenle(urun)"
                              size="small"
                              icon-pack="feather"
                              icon="icon-edit"
                              class="mr-1 d-inline-flex align-items-center justify-content-center"
                            ></vs-button>
                            <vs-button
                              color="danger"
                              @click="urunSil(urun)"
                              size="small"
                              icon-pack="feather"
                              icon="icon-trash-2"
                              class="d-inline-flex align-items-center justify-content-center"
                            ></vs-button>
                          </td>
                        </tr>
                      </tbody>
                      <tfoot class="bg-light">
                        <tr>
                          <td colspan="2" class="text-right font-weight-bold">
                            TOPLAM:
                          </td>
                          <td class="text-right font-weight-bold">
                            {{ formatStok(toplamMiktar) }}
                          </td>
                          <td></td>
                          <td></td>
                          <td></td>
                          <td></td>
                          <td class="text-right font-weight-bold text-success">
                            {{ formatNumber(tutar, 2) }} {{ priceUnit }}
                          </td>
                          <td colspan="4"></td>
                        </tr>
                      </tfoot>
                    </table>
                  </div>
                </vs-card>
              </div>
            </div>

            <!-- Boş Durum -->
            <div
              class="vx-row"
              v-show="selectedMusteri && eklenmisUrunler.length === 0"
            >
              <div class="vx-col w-full">
                <vs-card>
                  <div class="text-center p-5">
                    <feather-icon
                      icon="PackageIcon"
                      size="64"
                      class="text-muted mb-3"
                    ></feather-icon>
                    <h5 class="text-muted">Henüz ürün eklenmedi</h5>
                    <p class="text-muted">
                      Ürün eklemek için yukarıdaki "Ürün Ekle" butonuna
                      tıklayın.
                    </p>
                  </div>
                </vs-card>
              </div>
            </div>
          </b-tab>

          <b-tab title="Önceki Evraklar">
            <template #title>
              <feather-icon icon="FileTextIcon" size="16"></feather-icon>
              Önceki Evraklar
            </template>
            <div class="vx-row mb-4">
              <div class="vx-col w-full">
                <div class="p-3">
                  <div class="vx-row mb-3">
                    <div class="vx-col w-full lg:w-3/12">
                      <vs-button
                        color="primary"
                        @click="oncekiEvraklariGetir"
                        class="d-flex align-items-center justify-content-center w-full"
                        :disabled="oncekiEvraklarYukleniyor"
                      >
                        <feather-icon
                          icon="RefreshCwIcon"
                          class="mr-2"
                          style="vertical-align: middle"
                        ></feather-icon>
                        {{
                          oncekiEvraklarYukleniyor
                            ? "Yükleniyor..."
                            : "Evrakları Getir"
                        }}
                      </vs-button>
                    </div>
                    <div class="vx-col w-full lg:w-3/12">
                      <v-select
                        v-model="statuFiltresi"
                        :options="statuFiltreOptions"
                        :reduce="(option) => option.value"
                        label="label"
                        placeholder="Durum Filtresi"
                        class="w-full"
                      >
                        <template slot="no-options">
                          <div class="text-center p-2">Seçenek bulunamadı</div>
                        </template>
                      </v-select>
                    </div>
                    <div class="vx-col w-full lg:w-3/12">
                      <vs-input
                        v-model="evrakAramaEvrakNo"
                        placeholder="Evrak No ile ara..."
                        class="w-full"
                        @input="evrakArama"
                      >
                        <template slot="icon">
                          <feather-icon icon="FileTextIcon"></feather-icon>
                        </template>
                      </vs-input>
                    </div>
                    <div class="vx-col w-full lg:w-3/12">
                      <vs-input
                        v-model="evrakAramaMusteri"
                        placeholder="Müşteri adı ile ara..."
                        class="w-full"
                        @input="evrakArama"
                      >
                        <template slot="icon">
                          <feather-icon icon="UserIcon"></feather-icon>
                        </template>
                      </vs-input>
                    </div>
                  </div>
                </div>

                <!-- Önceki Evraklar Tablosu -->
                <div
                  class="table-responsive onceki-evraklar-table-container"
                  v-if="oncekiEvraklar.length > 0"
                  style="height: 58vh; overflow-y: auto"
                >
                  <table class="table table-striped table-hover mb-0">
                    <thead class="thead-light">
                      <tr>
                        <th>Evrak No</th>
                        <th>Tarih</th>
                        <th>Müşteri</th>
                        <th class="text-right">Tutar</th>
                        <th>Durum</th>
                        <th class="text-center">İşlemler</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr
                        v-for="evrak in filtrelenmisOncekiEvraklar"
                        :key="evrak.EVRAKNO"
                      >
                        <td>
                          <strong>{{ evrak.EVRAKNO }}</strong>
                        </td>
                        <td>{{ formatDate(evrak.TARIH) }}</td>
                        <td>{{ evrak.MUSTERI }}</td>
                        <td class="text-right">
                          {{ formatNumber(evrak.OR_ISKONTOLUTOPLAM, 2) }}
                          {{ evrak.PRICEUNIT }}
                        </td>
                        <td>
                          <span
                            :class="
                              evrak.STATU === 'Onay Bekliyor'
                                ? 'badge badge-warning'
                                : 'badge badge-info'
                            "
                            >{{ evrak.STATU || "Aktif" }}</span
                          >
                        </td>
                        <td class="text-center">
                          <vs-button
                            color="primary"
                            size="small"
                            @click="satirSiparisDetayGoster(evrak)"
                            class="d-inline-flex align-items-center justify-content-center mr-1"
                            style="
                              padding: 4px 8px;
                              min-width: 28px;
                              height: 28px;
                            "
                            title="Evrak Detayı"
                          >
                            <feather-icon
                              icon="EyeIcon"
                              size="10"
                            ></feather-icon>
                          </vs-button>
                          <vs-button
                            v-if="
                              evrak.STATU === 'Onay Bekliyor' &&
                              evrakKullaniciyaAit(evrak)
                            "
                            color="danger"
                            size="small"
                            @click="siparisIptal(evrak)"
                            class="d-inline-flex align-items-center justify-content-center"
                            style="
                              padding: 4px 8px;
                              min-width: 28px;
                              height: 28px;
                            "
                            title="Sipariş İptal"
                          >
                            <feather-icon
                              icon="XCircleIcon"
                              size="10"
                            ></feather-icon>
                          </vs-button>
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <!-- Boş Durum -->
                <div
                  v-else-if="!oncekiEvraklarYukleniyor"
                  class="text-center p-5"
                >
                  <feather-icon
                    icon="FileTextIcon"
                    size="64"
                    class="text-muted mb-3"
                  ></feather-icon>
                  <h5 class="text-muted">Henüz evrak bulunamadı</h5>
                  <p class="text-muted">
                    Evrakları getirmek için yukarıdaki butona tıklayın.
                  </p>
                </div>
              </div>
            </div>
          </b-tab>
        </b-tabs>
      </div>
    </div>

    <!-- Evrak Detay Popup -->
    <vs-popup
      :title="evrakDetayBaslik"
      :active.sync="evrakDetayPopup"
      fullscreen
      style="z-index: 99999 !important"
    >
      <div class="vx-col w-full">
        <div v-if="evrakDetayYukleniyor" class="text-center p-5">
          <div class="d-flex justify-content-center align-items-center mb-3">
            <div class="spinner-border text-primary" role="status">
              <span class="sr-only">Yükleniyor...</span>
            </div>
          </div>
          <p class="text-muted">Detaylar yükleniyor...</p>
        </div>

        <div v-else-if="evrakDetayVerileri.length > 0">
          <!-- Evrak Bilgileri -->
          <div class="mb-4 p-3 bg-light rounded" v-if="secilenEvrak">
            <div class="vx-row">
              <div class="vx-col w-full lg:w-3/12">
                <h6 class="mb-1 text-muted small">Evrak No</h6>
                <p class="mb-0 font-weight-bold">{{ secilenEvrak.EVRAKNO }}</p>
              </div>
              <div class="vx-col w-full lg:w-3/12">
                <h6 class="mb-1 text-muted small">Tarih</h6>
                <p class="mb-0 font-weight-bold">
                  {{ formatDate(secilenEvrak.TARIH) }}
                </p>
              </div>
              <div class="vx-col w-full lg:w-3/12">
                <h6 class="mb-1 text-muted small">Müşteri Kodu</h6>
                <p class="mb-0 font-weight-bold">
                  {{ secilenEvrak.MUSTERIKODU }}
                </p>
              </div>
              <div class="vx-col w-full lg:w-3/12">
                <h6 class="mb-1 text-muted small">Özel Kod</h6>
                <p class="mb-0 font-weight-bold">{{ secilenEvrak.SPECODE }}</p>
              </div>
            </div>
            <div class="vx-row mt-3">
              <div class="vx-col w-full">
                <h6 class="mb-1 text-muted small">Müşteri</h6>
                <p class="mb-0 font-weight-bold">{{ secilenEvrak.MUSTERI }}</p>
              </div>
            </div>
          </div>

          <!-- Detay Tablosu -->
          <div class="table-responsive" style="height: 55vh; overflow-y: auto">
            <table class="table table-striped table-hover mb-0">
              <thead
                class="thead-light"
                style="
                  position: sticky;
                  top: 0;
                  z-index: 10;
                  background-color: #f8f9fa;
                "
              >
                <tr>
                  <th>Stok Kodu</th>
                  <th>Stok Adı</th>
                  <th class="text-right">Miktar</th>
                  <th>Birim</th>
                  <th class="text-right">Birim Fiyat</th>
                  <th class="text-right">Tutar</th>
                  <th class="text-right">İndirim</th>
                  <th class="text-right">İskontolu Tutar</th>
                  <th class="text-right">KDV Dahil Tutar</th>
                  <th>Tarih</th>
                </tr>
              </thead>
              <tbody>
                <tr
                  v-for="detay in filtrelenmisDetaylar"
                  :key="detay.TRNUM || detay.SRNUM"
                >
                  <td>
                    <strong v-if="detay.KOD">{{ detay.KOD }}</strong>
                    <span v-else class="text-muted">-</span>
                  </td>
                  <td>
                    <span v-if="detay.AD">{{ detay.AD }}</span>
                    <span v-else class="text-muted">-</span>
                  </td>
                  <td class="text-right">
                    <span>{{ formatStok(detay.SF_MIKTAR) }}</span>
                  </td>
                  <td>
                    <span v-if="detay.SF_SF_UNIT" class="badge badge-secondary"
                      >{{ detay.SF_SF_UNIT }}
                    </span>
                    <span v-else class="text-muted">-</span>
                  </td>
                  <td class="text-right">
                    <span v-if="detay.OR_FIYAT > 0"
                      >{{ formatNumber(detay.OR_FIYAT, 2) }}
                      {{ detay.PRICEUNIT }}
                    </span>
                    <span v-else class="text-muted">0,00</span>
                  </td>
                  <td class="text-right">
                    <strong v-if="detay.OR_TUTAR > 0">
                      {{ formatNumber(detay.OR_TUTAR, 2) }}
                      {{ detay.PRICEUNIT }}
                    </strong>
                    <span v-else class="text-muted">0,00</span>
                  </td>
                  <td class="text-right">
                    <span v-if="detay.INDIRIM" class="badge badge-warning">
                      %{{ detay.INDIRIM }}
                    </span>
                    <span v-else class="text-muted">-</span>
                  </td>
                  <td class="text-right">
                    <strong
                      v-if="detay.OR_ISKONTOLU_TUTAR > 0"
                      class="text-success"
                      >{{ formatNumber(detay.OR_ISKONTOLU_TUTAR, 2) }}
                      {{ detay.PRICEUNIT }}
                    </strong>
                    <span v-else class="text-muted">0,00</span>
                  </td>
                  <td class="text-right">
                    <strong
                      v-if="detay.OR_KDVDAHILTUTAR > 0"
                      class="text-primary"
                      >{{ formatNumber(detay.OR_KDVDAHILTUTAR, 2) }}
                      {{ detay.PRICEUNIT }}
                    </strong>
                    <span v-else class="text-muted">0,00</span>
                  </td>
                  <td>{{ formatDate(detay.RTESTARIH) }}</td>
                </tr>
              </tbody>
              <tfoot class="bg-light">
                <tr>
                  <td colspan="2" class="text-right font-weight-bold">
                    TOPLAM:
                  </td>
                  <td class="text-right font-weight-bold">
                    {{ formatStok(toplamDetayMiktar) }}
                  </td>
                  <td></td>
                  <td></td>
                  <td class="text-right font-weight-bold text-success">
                    {{ formatNumber(toplamDetayTutar, 2) }}
                  </td>
                  <td></td>
                  <td class="text-right font-weight-bold text-success">
                    {{ formatNumber(toplamDetayIskontoluTutar, 2) }}
                  </td>
                  <td class="text-right font-weight-bold text-primary">
                    {{ formatNumber(toplamDetayKdvDahilTutar, 2) }}
                  </td>
                  <td class="text-right font-weight-bold">
                    {{
                      evrakDetayVerileri[0] && evrakDetayVerileri[0].PRICEUNIT
                    }}
                  </td>
                </tr>
              </tfoot>
            </table>
          </div>
        </div>

        <div v-else class="text-center p-5">
          <feather-icon
            icon="FileTextIcon"
            size="64"
            class="text-muted mb-3"
          ></feather-icon>
          <h5 class="text-muted">Detay bulunamadı</h5>
          <p class="text-muted">Bu evrak için detay bilgisi mevcut değil.</p>
        </div>

        <div class="vx-row mt-4">
          <div class="vx-col w-full">
            <vs-button
              color="danger"
              class="w-full d-flex align-items-center justify-content-center"
              type="border"
              @click="evrakDetayPopup = false"
              size="large"
            >
              <feather-icon
                icon="XIcon"
                class="mr-2"
                style="vertical-align: middle"
              ></feather-icon>
              Kapat
            </vs-button>
          </div>
        </div>
      </div>
    </vs-popup>

    <!-- Ürün Ekleme Popup -->
    <vs-popup title="Ürün Seçimi" :active.sync="urunEklePopup" fullscreen>
      <div class="vx-col w-full">
        <div class="vx-row mb-3">
          <div class="vx-col w-full">
            <vs-input
              v-model="searchText"
              placeholder="Ürün ara (Kod veya Ad)..."
              class="w-full"
              @input="search"
            >
              <template slot="icon">
                <feather-icon icon="SearchIcon"></feather-icon>
              </template>
            </vs-input>
          </div>
        </div>
        <div
          class="d-flex align-items-center justify-content-center mb-3 p-2 bg-light rounded"
        >
          <feather-icon icon="InfoIcon" size="16" class="mr-2"></feather-icon>
          <span class="text-muted small">Ürün seçmek için çift tıklayın</span>
        </div>
        <div class="vx-row urun-secim-table-container">
          <div class="vx-col w-full">
            <div class="table-responsive">
              <table class="table table-striped table-hover">
                <thead class="thead-light">
                  <tr>
                    <th>Kod</th>
                    <th>Ad</th>
                    <th>Birim</th>
                    <th class="text-right">Stok</th>
                    <th class="text-right">Bekleyen</th>
                    <th class="text-right">Birim Fiyat</th>
                    <th>Para Birimi</th>
                  </tr>
                </thead>
                <tbody>
                  <tr
                    v-for="urun in filtrelenmisUrunler"
                    :key="urun.KOD"
                    @dblclick="urunSec({ data: urun })"
                    class="selectable-row"
                  >
                    <td>
                      <strong>{{ urun.KOD }}</strong>
                    </td>
                    <td>{{ urun.AD }}</td>
                    <td>
                      <span class="badge badge-secondary">{{
                        urun.IUNIT
                      }}</span>
                    </td>
                    <td class="text-right">
                      {{ formatStok(urun.STOKMIKTAR) }}
                    </td>
                    <td class="text-right">
                      {{ formatStok(urun.ACIKSIPARISMIKTARI || 0) }}
                    </td>
                    <td class="text-right">
                      {{ formatNumber(urun.OR_FIYAT || 0, 2) }}
                    </td>
                    <td>
                      <span class="badge badge-primary">{{
                        urun.PRICEUNIT || priceUnit
                      }}</span>
                    </td>
                  </tr>
                  <tr
                    v-if="
                      filtrelenmisOncekiEvraklar.length === 0 &&
                      oncekiEvraklar.length > 0
                    "
                  >
                    <td colspan="6" class="text-center p-4">
                      <p class="text-muted mb-0">
                        Arama kriterlerine uygun evrak bulunamadı
                      </p>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </vs-popup>

    <!-- Miktar Fiyat Popup -->
    <vs-popup
      :title="duzenlenecekUrun ? 'Ürün Düzenle' : 'Ürün Bilgileri'"
      :active.sync="miktarFiyatPopup"
      style="z-index: 20001"
    >
      <div class="vx-col w-full">
        <div class="vx-row mb-4">
          <div class="vx-col w-full">
            <div class="p-3 bg-light rounded mb-3">
              <h6 class="mb-2 d-flex align-items-center">
                <feather-icon icon="PackageIcon" class="mr-2"></feather-icon>
                {{ secilenUrunPopup.KOD }} - {{ secilenUrunPopup.AD }}
              </h6>
              <p
                class="mb-0 text-muted small"
                v-if="secilenUrunPopup.STOKMIKTAR !== undefined"
              >
                Mevcut Stok:
                <strong
                  >{{ formatStok(secilenUrunPopup.STOKMIKTAR) }}
                  {{ secilenUrunPopup.IUNIT }}</strong
                >
              </p>
              <p
                class="mb-0 small"
                v-if="
                  secilenUrunPopup.BEKLEYENMIKTAR !== undefined &&
                  secilenUrunPopup.BEKLEYENMIKTAR > 0
                "
                style="color: #dc3545; margin-top: 8px"
              >
                Mevcut Bekleyen Miktar:
                <strong
                  >{{ formatStok(secilenUrunPopup.BEKLEYENMIKTAR) }}
                  {{ secilenUrunPopup.IUNIT }}</strong
                >
              </p>
            </div>
          </div>
        </div>
        <div class="vx-row mb-3">
          <div class="vx-col w-full lg:w-6/12">
            <label class="d-flex align-items-center mb-2">
              <feather-icon
                icon="HashIcon"
                size="14"
                class="mr-1"
              ></feather-icon>
              Miktar <span class="text-danger">*</span>
            </label>
            <vs-input
              v-model="miktarFiyatForm.MIKTAR"
              type="number"
              class="w-full"
              min="0"
              step="0.001"
            />
          </div>
          <div class="vx-col w-full lg:w-6/12">
            <label class="d-flex align-items-center mb-2">
              <feather-icon
                icon="LayersIcon"
                size="14"
                class="mr-1"
              ></feather-icon>
              Birim
            </label>
            <vs-input v-model="miktarFiyatForm.IUNIT" disabled class="w-full" />
          </div>
        </div>
        <div class="vx-row mb-3">
          <div class="vx-col w-full lg:w-6/12">
            <label class="d-flex align-items-center mb-2">
              <feather-icon
                icon="DollarSignIcon"
                size="14"
                class="mr-1"
              ></feather-icon>
              Birim Fiyat
            </label>
            <vs-input
              v-model="miktarFiyatForm.FIYAT"
              type="number"
              class="w-full"
              min="0"
              step="0.0001"
              disabled
            />
            <div class="mt-4">
              <vs-checkbox v-model="miktarFiyatForm.TALEP_BIRIM_FIYAT">
                <span class="d-flex align-items-center">
                  <feather-icon
                    icon="EditIcon"
                    size="14"
                    class="mr-1"
                  ></feather-icon>
                  Talep Edilen Birim Fiyat Kullan
                </span>
              </vs-checkbox>
            </div>
            <div v-if="miktarFiyatForm.TALEP_BIRIM_FIYAT" class="mt-4">
              <label class="d-flex align-items-center mb-2">
                <feather-icon
                  icon="DollarSignIcon"
                  size="14"
                  class="mr-1"
                ></feather-icon>
                Talep Edilen Birim Fiyat <span class="text-danger">*</span>
              </label>
              <vs-input
                v-model="miktarFiyatForm.TALEP_EDILEN_BIRIM_FIYAT"
                type="number"
                class="w-full"
                min="0"
                step="0.0001"
              />
            </div>
          </div>
          <div class="vx-col w-full lg:w-6/12">
            <label class="d-flex align-items-center mb-2">
              <feather-icon
                icon="CreditCardIcon"
                size="14"
                class="mr-1"
              ></feather-icon>
              Para Birimi
            </label>
            <vs-input
              v-model="miktarFiyatForm.PRICEUNIT"
              disabled
              class="w-full"
            />
          </div>
        </div>
        <div class="vx-row mb-3">
          <div class="vx-col w-full lg:w-6/12">
            <label class="d-flex align-items-center mb-2">
              <feather-icon
                icon="PlusCircleIcon"
                size="14"
                class="mr-1"
              ></feather-icon>
              Mal Fazlası Miktarı
            </label>
            <vs-input
              v-model="miktarFiyatForm.MF_MIKTAR"
              type="number"
              class="w-full"
              min="0"
              step="0.001"
            />
          </div>
        </div>
        <div class="vx-row mb-3">
          <div class="vx-col w-full lg:w-6/12">
            <label class="d-flex align-items-center mb-2">
              <feather-icon
                icon="CalendarIcon"
                size="14"
                class="mr-1"
              ></feather-icon>
              Teslim Tarihi
            </label>
            <vs-input
              v-model="miktarFiyatForm.DELIVERY_DATE_STRING"
              type="date"
              class="w-full"
            />
          </div>
          <div class="vx-col w-full lg:w-6/12 d-flex align-items-end">
            <vs-checkbox
              v-model="miktarFiyatForm.BEDELSIZ"
              :disabled="miktarFiyatForm.TALEP_BIRIM_FIYAT"
            >
              <span class="d-flex align-items-center">
                <feather-icon
                  icon="GiftIcon"
                  size="14"
                  class="mr-1"
                ></feather-icon>
                Bedelsiz
              </span>
            </vs-checkbox>
          </div>
        </div>
        <div
          class="vx-row mb-3"
          v-if="
            miktarFiyatForm.MIKTAR > 0 &&
            ((miktarFiyatForm.TALEP_BIRIM_FIYAT &&
              miktarFiyatForm.TALEP_EDILEN_BIRIM_FIYAT > 0) ||
              (!miktarFiyatForm.TALEP_BIRIM_FIYAT && miktarFiyatForm.FIYAT > 0))
          "
        >
          <div class="vx-col w-full">
            <vs-alert color="info">
              <strong>Toplam Tutar:</strong>
              {{
                formatNumber(
                  miktarFiyatForm.MIKTAR *
                    (miktarFiyatForm.TALEP_BIRIM_FIYAT &&
                    miktarFiyatForm.TALEP_EDILEN_BIRIM_FIYAT > 0
                      ? miktarFiyatForm.TALEP_EDILEN_BIRIM_FIYAT
                      : miktarFiyatForm.FIYAT),
                  2
                )
              }}
              {{ miktarFiyatForm.PRICEUNIT }}
            </vs-alert>
          </div>
        </div>
        <div class="vx-row">
          <div class="vx-col w-full lg:w-6/12">
            <vs-button
              color="success"
              class="w-full d-flex align-items-center justify-content-center"
              @click="miktarFiyatKaydet"
              size="large"
            >
              <feather-icon
                icon="CheckIcon"
                class="mr-2"
                style="vertical-align: middle"
              ></feather-icon>
              Kaydet
            </vs-button>
          </div>
          <div class="vx-col w-full lg:w-6/12">
            <vs-button
              color="danger"
              class="w-full d-flex align-items-center justify-content-center"
              type="border"
              @click="miktarFiyatPopup = false"
              size="large"
            >
              <feather-icon
                icon="XIcon"
                class="mr-2"
                style="vertical-align: middle"
              ></feather-icon>
              İptal
            </vs-button>
          </div>
        </div>
      </div>
    </vs-popup>

    <!-- Sipariş Notu Popup -->
    <vs-popup
      title="Sipariş Notu"
      :active.sync="siparisNotuPopup"
      style="z-index: 20002"
    >
      <div class="vx-col w-full">
        <div class="vx-row mb-4">
          <div class="vx-col w-full">
            <vs-textarea
              v-model="siparisNotu"
              label="Sipariş Notu"
              rows="5"
              class="w-full"
            />
          </div>
        </div>
        <div class="vx-row">
          <div class="vx-col w-full lg:w-6/12">
            <vs-button
              color="success"
              class="w-full d-flex align-items-center justify-content-center"
              @click="siparisNotuKaydet"
              size="large"
            >
              <feather-icon
                icon="CheckIcon"
                class="mr-2"
                style="vertical-align: middle"
              ></feather-icon>
              Devam Et
            </vs-button>
          </div>
          <div class="vx-col w-full lg:w-6/12">
            <vs-button
              color="danger"
              class="w-full d-flex align-items-center justify-content-center"
              type="border"
              @click="siparisNotuPopup = false"
              size="large"
            >
              <feather-icon
                icon="XIcon"
                class="mr-2"
                style="vertical-align: middle"
              ></feather-icon>
              İptal
            </vs-button>
          </div>
        </div>
      </div>
    </vs-popup>

    <!-- Sevk Adresi Seçim Popup -->
    <vs-popup
      title="Sevk Adresi Seçiniz"
      :active.sync="sevkAdresiPopup"
      style="z-index: 20003"
    >
      <div class="vx-col w-full">
        <div class="vx-row mb-4" style="height: 200px">
          <div class="vx-col w-full">
            <v-select
              label="Sevk Adresi"
              :options="sevkAdresleri"
              v-model="secilenSevkAdresi"
              :getOptionLabel="(option) => option.AD || ''"
              placeholder="Sevk adresi seçiniz"
            >
              <template slot="no-options">Sevk adresi bulunamadı</template>
              <template slot="option" slot-scope="option">
                <div class="d-center">{{ option.AD }}</div>
              </template>
              <template slot="selected-option" slot-scope="option">
                <div class="selected d-center">{{ option.AD }}</div>
              </template>
            </v-select>
          </div>
        </div>
        <div class="vx-row">
          <div class="vx-col w-full lg:w-6/12">
            <vs-button
              color="success"
              class="w-full d-flex align-items-center justify-content-center"
              @click="sevkAdresiSecildi"
              size="large"
            >
              <feather-icon
                icon="CheckIcon"
                class="mr-2"
                style="vertical-align: middle"
              ></feather-icon>
              Devam Et
            </vs-button>
          </div>
          <div class="vx-col w-full lg:w-6/12">
            <vs-button
              color="danger"
              class="w-full d-flex align-items-center justify-content-center"
              type="border"
              @click="sevkAdresiPopup = false"
              size="large"
            >
              <feather-icon
                icon="XIcon"
                class="mr-2"
                style="vertical-align: middle"
              ></feather-icon>
              İptal
            </vs-button>
          </div>
        </div>
      </div>
    </vs-popup>

    <!-- Logo Özel Kod Uyarı Dialog -->
    <vs-popup
      class="holamundo"
      title="Uyarı"
      height="auto"
      :active.sync="ozelKodDialogPopup"
    >
      <div class="text" style="margin: 5% !important">
        <p style="text-align: center !important">
          <b>Lütfen d7k yöneticinize Logo özel kodunuzu tanımlatın.</b>
        </p>
      </div>

      <div class="vx-row" style="margin: 5% !important">
        <div class="vx-col w-full">
          <vs-button
            color="primary"
            type="filled"
            class="w-full"
            @click="ozelKodDialogPopup = false"
          >
            TAMAM
          </vs-button>
        </div>
      </div>
    </vs-popup>
  </div>
</template>

<script>
import vSelect from "vue-select";
import moment from "moment";

export default {
  components: {
    vSelect,
  },
  data() {
    return {
      // TAB 1 - Satış Siparişi Oluştur
      musteriler: [],
      selectedMusteri: null,
      limit: null,
      cariHesapBakiye: 0,
      tutar: 0,
      priceUnit: "",
      eklenmisUrunler: [],
      siparisOlusturButtonText: "Sipariş Oluştur",
      evrakData: null,
      malFazlasiAlanGosterilsin: false,
      urunEklePopup: false,
      searchText: "",
      urunler: [],
      miktarFiyatPopup: false,
      secilenUrunPopup: {
        KOD: "",
        AD: "",
        IUNIT: "",
        PRICEUNIT: "",
        OR_FIYAT: 0,
        MF_MIKTAR_YUZDE: 0,
        MF_MIKTAR: 0,
        STOKMIKTAR: 0,
        BEKLEYENMIKTAR: 0,
      },
      miktarFiyatForm: {
        MIKTAR: 0,
        FIYAT: 0,
        IUNIT: "",
        PRICEUNIT: "",
        DELIVERY_DATE: new Date(),
        DELIVERY_DATE_STRING: moment(new Date()).format("YYYY-MM-DD"),
        MF_MIKTAR: 0,
        BEDELSIZ: false,
        TALEP_BIRIM_FIYAT: false,
        TALEP_EDILEN_BIRIM_FIYAT: 0,
      },
      duzenlenecekUrun: null,
      siparisNotuPopup: false,
      siparisNotu: "",
      sevkAdresiPopup: false,
      sevkAdresleri: [],
      secilenSevkAdresi: null,
      shipLocCode: "",

      // TAB 2 - Önceki Evraklar
      oncekiEvraklar: [],
      oncekiEvraklarYukleniyor: false,
      secilenEvrak: null,
      evrakAramaEvrakNo: "",
      evrakAramaMusteri: "",
      statuFiltresi: "onayBekliyor", // "all", "onayBekliyor", "diger"

      // Evrak Detay Popup'ları
      evrakDetayPopup: false,
      evrakDetayYukleniyor: false,
      evrakDetayVerileri: [],
      evrakDetayBaslik: "",

      // Logo Özel Kod
      logoOzelKodModel: null,
      ozelKodDialogPopup: false,
    };
  },
  computed: {
    kullaniciEmail() {
      const userData = JSON.parse(localStorage.getItem("UserData") || "{}");
      return (userData && userData.email) || "";
    },
    statuFiltreOptions() {
      return [
        { value: "all", label: "Tümü" },
        { value: "onayBekliyor", label: "Onay Bekliyor" },
        { value: "diger", label: "Diğerleri" },
      ];
    },
    filtrelenmisUrunler() {
      if (!this.searchText || this.searchText.length === 0) {
        return this.urunler;
      }
      const searchLower = this.searchText.toLowerCase();
      return this.urunler.filter(
        (u) =>
          u.KOD.toLowerCase().includes(searchLower) ||
          u.AD.toLowerCase().includes(searchLower)
      );
    },
    toplamMiktar() {
      return this.eklenmisUrunler.reduce(
        (sum, u) =>
          sum + parseFloat(u.SF_MIKTAR || 0) + parseFloat(u.MF_MIKTAR || 0),
        0
      );
    },
    acikHesapLimiti() {
      return (this.limit && this.limit.ACIK_HESAP_LIMITI) || 0;
    },
    acikSiparisTutari() {
      return (this.limit && this.limit.ACIK_SIPARIS_TUTARI) || 0;
    },
    filtrelenmisOncekiEvraklar() {
      let filtrelenmis = this.oncekiEvraklar;

      // Statu filtresi - v-select obje döndürebilir, bu yüzden kontrol ediyoruz
      const statuFiltreDegeri =
        typeof this.statuFiltresi === "object" && this.statuFiltresi !== null
          ? this.statuFiltresi.value
          : this.statuFiltresi;

      if (statuFiltreDegeri === "onayBekliyor") {
        filtrelenmis = filtrelenmis.filter(
          (evrak) => evrak.STATU && evrak.STATU === "Onay Bekliyor"
        );
      } else if (statuFiltreDegeri === "diger") {
        filtrelenmis = filtrelenmis.filter(
          (evrak) =>
            !evrak.STATU ||
            evrak.STATU === "" ||
            evrak.STATU !== "Onay Bekliyor"
        );
      }

      // Evrak no ve müşteri arama filtresi
      if (this.evrakAramaEvrakNo || this.evrakAramaMusteri) {
        filtrelenmis = filtrelenmis.filter((evrak) => {
          const evrakNoMatch =
            !this.evrakAramaEvrakNo ||
            (evrak.EVRAKNO &&
              evrak.EVRAKNO.toLowerCase().includes(
                this.evrakAramaEvrakNo.toLowerCase()
              ));

          const musteriMatch =
            !this.evrakAramaMusteri ||
            (evrak.MUSTERI &&
              evrak.MUSTERI.toLowerCase().includes(
                this.evrakAramaMusteri.toLowerCase()
              ));

          return evrakNoMatch && musteriMatch;
        });
      }

      return filtrelenmis;
    },
    toplamDetayTutar() {
      return this.filtrelenmisDetaylar.reduce(
        (sum, detay) => sum + parseFloat(detay.OR_TUTAR || 0),
        0
      );
    },
    filtrelenmisDetaylar() {
      // Tüm satırları göster
      return this.evrakDetayVerileri;
    },
    toplamDetayMiktar() {
      return this.filtrelenmisDetaylar.reduce(
        (sum, detay) => sum + parseFloat(detay.SF_MIKTAR || 0),
        0
      );
    },
    toplamDetayIskontoluTutar() {
      return this.filtrelenmisDetaylar.reduce(
        (sum, detay) => sum + parseFloat(detay.OR_ISKONTOLU_TUTAR || 0),
        0
      );
    },
    toplamDetayKdvDahilTutar() {
      return this.filtrelenmisDetaylar.reduce(
        (sum, detay) => sum + parseFloat(detay.OR_KDVDAHILTUTAR || 0),
        0
      );
    },
    toplamTutar() {
      return this.filtrelenmisDetaylar.reduce(
        (sum, detay) => sum + parseFloat(detay.OR_TUTAR || 0),
        0
      );
    },
    toplamIskontoluTutar() {
      return this.filtrelenmisDetaylar.reduce(
        (sum, detay) => sum + parseFloat(detay.OR_ISKONTOLU_TUTAR || 0),
        0
      );
    },
    toplamKdvDahilTutar() {
      return this.filtrelenmisDetaylar.reduce(
        (sum, detay) => sum + parseFloat(detay.OR_KDVDAHILTUTAR || 0),
        0
      );
    },
  },
  watch: {
    "miktarFiyatForm.TALEP_BIRIM_FIYAT"(newVal) {
      if (newVal) {
        // Talep edilen birim fiyat true olduğunda
        this.miktarFiyatForm.BEDELSIZ = false;
      }
    },
    statuFiltresi(newVal) {
      // Debug için - v-select'in value'sunu kontrol et
      console.log("Statu filtresi değişti:", newVal, typeof newVal);
    },
  },
  created() {
    this.initialize();
  },
  methods: {
    async initialize() {
      this.$vs.loading();
      try {
        await this.checkLogoOzelKod();
        await this.musterileriGetir();
      } catch (error) {
        console.error("Initialize error:", error);
        this.$vs.notify({
          title: "Hata",
          text: "Sayfa yüklenirken bir hata oluştu.",
          color: "danger",
          position: "top-center",
        });
      } finally {
        this.$vs.loading.close();
      }
    },
    musterileriGetir() {
      const kriterler = {
        metin1: this.logoOzelKodModel || "",
        queryKey: "SatisSiparisleriMusteriGetir",
      };
      return this.$http
        .post("v1/Dynamic/GetQueryReplaceData", kriterler)
        .then((response) => {
          if (response.status === 200) {
            this.musteriler = JSON.parse(response.data.data.dataJson);
          }
        })
        .catch((error) => {
          console.error("Müşteri getirme hatası:", error);
          this.$vs.notify({
            title: "Hata",
            text: "Müşteriler yüklenirken bir hata oluştu.",
            color: "danger",
            position: "top-center",
          });
        });
    },
    async musteriSelected() {
      if (this.selectedMusteri) {
        this.$vs.loading();
        try {
          await this.musteriLimitGetir(this.selectedMusteri.KOD);
          if (!this.evrakData) {
            this.eklenmisUrunler = [];
            this.tutar = 0;
          }
        } catch (error) {
          console.error("Müşteri seçim hatası:", error);
          this.$vs.notify({
            title: "Hata",
            text: "Müşteri limit bilgileri yüklenirken bir hata oluştu.",
            color: "danger",
            position: "top-center",
          });
        } finally {
          this.$vs.loading.close();
        }
      }
    },
    musteriLimitGetir(musteriKod) {
      const kriterler = {
        metin1: musteriKod,
        queryKey: "SatisSiparisleriMusteriLimitGetir",
      };
      const kriterlerLocal = {
        metin1: musteriKod,
        queryKey: "SatisSiparisleriMusteriLimitLokalGetir",
      };
      return Promise.all([
        this.$http.post("v1/Dynamic/GetQueryReplaceData", kriterler),
        this.$http.post("v1/Dynamic/GetQueryReplaceData", kriterlerLocal),
      ])
        .then(([response, responseLocal]) => {
          let limitData = null;
          let limitLocal = null;
          if (response.status === 200) {
            const data = JSON.parse(response.data.data.dataJson);
            limitData = data.length > 0 ? data[0] : null;
          }
          if (responseLocal.status === 200) {
            const dataLocal = JSON.parse(responseLocal.data.data.dataJson);
            limitLocal = dataLocal.length > 0 ? dataLocal[0] : null;
          }
          this.limit = {
            ACIK_SIPARIS_TUTARI:
              ((limitData && limitData.ACIK_SIPARIS_TUTARI) || 0) +
              ((limitLocal && limitLocal.ACIK_SIPARIS_TUTARI) || 0),
            ACIK_HESAP_LIMITI:
              ((limitData && limitData.ACIK_HESAP_LIMITI) || 0) +
              ((limitLocal && limitLocal.ACIK_HESAP_LIMITI) || 0),
          };
          this.priceUnit = (limitData && limitData.PRICEUNIT) || "";
          this.cariHesapBakiye = (limitData && limitData.BAKIYE) || 0;
        })
        .catch((error) => {
          console.error("Limit getirme hatası:", error);
          throw error;
        });
    },
    siparisEkle() {
      if (!this.selectedMusteri) {
        this.$vs.notify({
          title: "Uyarı",
          text: "Lütfen önce müşteri seçiniz.",
          color: "warning",
          position: "top-center",
        });
        return;
      }
      this.$vs.loading();
      const kriterler = {
        metin1: this.selectedMusteri.KOD,
        queryKey: "SatisSiparisleriUrunGetir",
      };
      this.$http
        .post("v1/Dynamic/GetQueryReplaceData", kriterler)
        .then((response) => {
          if (response.status === 200) {
            this.urunler = JSON.parse(response.data.data.dataJson);
            this.urunEklePopup = true;
          }
        })
        .catch((error) => {
          console.error("Ürün getirme hatası:", error);
          this.$vs.notify({
            title: "Hata",
            text: "Ürünler yüklenirken bir hata oluştu.",
            color: "danger",
            position: "top-center",
          });
        })
        .finally(() => {
          this.$vs.loading.close();
        });
    },
    search() {
      // Arama işlemi filtrelenmisUrunler computed property'sinde yapılıyor
    },
    async urunSec(e) {
      const urun = e.data;
      this.secilenUrunPopup = {
        KOD: urun.KOD,
        AD: urun.AD,
        IUNIT: urun.IUNIT,
        PRICEUNIT: this.priceUnit,
        OR_FIYAT: urun.OR_FIYAT || 0,
        MF_MIKTAR_YUZDE: urun.MF_MIKTAR_YUZDE || 0,
        MF_MIKTAR: 0,
        STOKMIKTAR: urun.STOKMIKTAR || 0,
        BEKLEYENMIKTAR: 0,
      };
      this.miktarFiyatForm = {
        MIKTAR: 0,
        FIYAT: urun.OR_FIYAT || 0,
        IUNIT: urun.IUNIT,
        PRICEUNIT: this.priceUnit,
        DELIVERY_DATE: new Date(),
        DELIVERY_DATE_STRING: moment(new Date()).format("YYYY-MM-DD"),
        MF_MIKTAR: 0,
        BEDELSIZ: false,
        TALEP_BIRIM_FIYAT: false,
        TALEP_EDILEN_BIRIM_FIYAT: 0,
      };
      this.duzenlenecekUrun = null;
      this.urunEklePopup = false;
      this.miktarFiyatPopup = true;

      // Bekleyen miktarı getir
      try {
        const kriterler = {
          metin1: urun.KOD,
          metin2: this.selectedMusteri ? this.selectedMusteri.KOD : "",
          queryKey: "LogoStokKodBekleyenMiktar",
        };
        const response = await this.$http.post(
          "v1/Dynamic/GetQueryReplaceData",
          kriterler
        );
        if (response.status === 200) {
          const data = JSON.parse(response.data.data.dataJson);
          if (data && data.length > 0 && data[0].BEKLEYENMIKTAR !== undefined) {
            this.secilenUrunPopup.BEKLEYENMIKTAR = parseFloat(
              data[0].BEKLEYENMIKTAR || 0
            );
          }
        }
      } catch (error) {
        console.error("Bekleyen miktar getirme hatası:", error);
        // Hata durumunda sessizce devam et, bekleyen miktar 0 kalır
      }
    },
    async miktarFiyatKaydet() {
      if (this.miktarFiyatForm.MIKTAR <= 0) {
        this.$vs.notify({
          title: "Uyarı",
          text: "Lütfen miktar giriniz.",
          color: "warning",
          position: "top-center",
        });
        return;
      }
      if (
        this.miktarFiyatForm.TALEP_BIRIM_FIYAT &&
        (!this.miktarFiyatForm.TALEP_EDILEN_BIRIM_FIYAT ||
          this.miktarFiyatForm.TALEP_EDILEN_BIRIM_FIYAT <= 0)
      ) {
        this.$vs.notify({
          title: "Uyarı",
          text: "Lütfen talep edilen birim fiyat giriniz.",
          color: "warning",
          position: "top-center",
        });
        return;
      }
      const defaultMfAmount =
        (this.secilenUrunPopup.MF_MIKTAR_YUZDE * this.miktarFiyatForm.MIKTAR) /
        100;
      if (this.miktarFiyatForm.MF_MIKTAR > defaultMfAmount) {
        const fark = this.miktarFiyatForm.MF_MIKTAR - defaultMfAmount;
        // Dialog'u promise olarak kullan
        const dialogPromise = new Promise((resolve) => {
          this.$vs.dialog({
            color: "warning",
            title: "Mal Fazlası Onay",
            text: `Girmiş olduğunuz mal fazlası miktarı maksimum değerden ${fark} ${this.miktarFiyatForm.IUNIT} fazladır. Devam etmek istiyor musunuz?`,
            acceptText: "Evet",
            cancelText: "Hayır",
            accept: () => {
              resolve(true);
            },
            cancel: () => {
              resolve(false);
            },
          });
        });

        const confirmed = await dialogPromise;
        if (!confirmed) {
          return;
        }
      }
      // Talep edilen birim fiyat varsa onu kullan, yoksa normal fiyatı kullan
      const kullanilacakFiyat =
        this.miktarFiyatForm.TALEP_BIRIM_FIYAT &&
        this.miktarFiyatForm.TALEP_EDILEN_BIRIM_FIYAT > 0
          ? parseFloat(this.miktarFiyatForm.TALEP_EDILEN_BIRIM_FIYAT)
          : parseFloat(this.miktarFiyatForm.FIYAT);
      const tutar = parseFloat(this.miktarFiyatForm.MIKTAR) * kullanilacakFiyat;
      if (this.duzenlenecekUrun) {
        const index = this.eklenmisUrunler.findIndex(
          (u) => u.ID === this.duzenlenecekUrun.ID
        );
        if (index !== -1) {
          this.eklenmisUrunler[index] = {
            ...this.duzenlenecekUrun,
            SF_MIKTAR: parseFloat(this.miktarFiyatForm.MIKTAR),
            OR_FIYAT: kullanilacakFiyat,
            OR_TUTAR: tutar,
            DELIVERY_DATE: this.miktarFiyatForm.DELIVERY_DATE_STRING,
            MF_MIKTAR: parseFloat(this.miktarFiyatForm.MF_MIKTAR || 0),
            BEDELSIZ: this.miktarFiyatForm.BEDELSIZ || false,
            TALEP_BIRIM_FIYAT: this.miktarFiyatForm.TALEP_BIRIM_FIYAT || false,
            TALEP_EDILEN_BIRIM_FIYAT: parseFloat(
              this.miktarFiyatForm.TALEP_EDILEN_BIRIM_FIYAT || 0
            ),
            REFNUM02: parseFloat(this.miktarFiyatForm.FIYAT), // Orijinal birim fiyat
            REFNUM03: this.miktarFiyatForm.TALEP_BIRIM_FIYAT ? 1 : 0,
          };
        }
      } else {
        const yeniUrun = {
          ID: Date.now(),
          MUSTERI_KOD: this.selectedMusteri.KOD,
          KOD: this.secilenUrunPopup.KOD,
          AD: this.secilenUrunPopup.AD,
          IUNIT: this.miktarFiyatForm.IUNIT,
          SF_MIKTAR: parseFloat(this.miktarFiyatForm.MIKTAR),
          OR_FIYAT: kullanilacakFiyat,
          OR_TUTAR: tutar,
          PRICEUNIT: this.miktarFiyatForm.PRICEUNIT,
          DELIVERY_DATE: this.miktarFiyatForm.DELIVERY_DATE_STRING,
          MF_MIKTAR: parseFloat(this.miktarFiyatForm.MF_MIKTAR || 0),
          MF_MIKTAR_YUZDE: parseFloat(
            this.secilenUrunPopup.MF_MIKTAR_YUZDE || 0
          ),
          STOKMIKTAR: parseFloat(this.secilenUrunPopup.STOKMIKTAR || 0),
          IMAGE_URL: this.secilenUrunPopup.IMAGE_URL || "",
          BEDELSIZ: this.miktarFiyatForm.BEDELSIZ || false,
          TALEP_BIRIM_FIYAT: this.miktarFiyatForm.TALEP_BIRIM_FIYAT || false,
          TALEP_EDILEN_BIRIM_FIYAT: parseFloat(
            this.miktarFiyatForm.TALEP_EDILEN_BIRIM_FIYAT || 0
          ),
          REFNUM02: parseFloat(this.miktarFiyatForm.FIYAT), // Orijinal birim fiyat
          REFNUM03: this.miktarFiyatForm.TALEP_BIRIM_FIYAT ? 1 : 0,
        };
        this.eklenmisUrunler.push(yeniUrun);
      }
      this.tutarHesapla();
      this.miktarFiyatPopup = false;
    },
    tutarHesapla() {
      // Bedelsiz olmayan ürünlerin tutarını topla
      this.tutar = this.eklenmisUrunler.reduce(
        (sum, u) => sum + (u.BEDELSIZ ? 0 : parseFloat(u.OR_TUTAR || 0)),
        0
      );
    },
    async duzenle(urun) {
      this.secilenUrunPopup = {
        KOD: urun.KOD,
        AD: urun.AD,
        IUNIT: urun.IUNIT,
        PRICEUNIT: urun.PRICEUNIT,
        OR_FIYAT: urun.OR_FIYAT,
        MF_MIKTAR_YUZDE: urun.MF_MIKTAR_YUZDE || 0,
        MF_MIKTAR: urun.MF_MIKTAR || 0,
        STOKMIKTAR: urun.STOKMIKTAR || 0,
        BEKLEYENMIKTAR: 0,
      };
      // Eğer REFNUM03 = 1 ise, talep edilen fiyat kullanılmış demektir
      // Bu durumda: OR_FIYAT = talep edilen fiyat, REFNUM02 = orijinal fiyat
      // Eğer REFNUM03 = 0 ise, normal fiyat kullanılmış demektir
      const talepFiyatKullanildi =
        urun.REFNUM03 === 1 || urun.TALEP_BIRIM_FIYAT;
      const orijinalFiyat = talepFiyatKullanildi
        ? urun.REFNUM02 || urun.OR_FIYAT
        : urun.OR_FIYAT;
      const talepEdilenFiyat = talepFiyatKullanildi
        ? urun.OR_FIYAT
        : urun.TALEP_EDILEN_BIRIM_FIYAT || 0;

      this.miktarFiyatForm = {
        MIKTAR: urun.SF_MIKTAR,
        FIYAT: orijinalFiyat,
        IUNIT: urun.IUNIT,
        PRICEUNIT: urun.PRICEUNIT,
        DELIVERY_DATE:
          urun.DELIVERY_DATE || moment(new Date()).format("YYYY-MM-DD"),
        DELIVERY_DATE_STRING:
          urun.DELIVERY_DATE || moment(new Date()).format("YYYY-MM-DD"),
        MF_MIKTAR: urun.MF_MIKTAR || 0,
        BEDELSIZ: urun.BEDELSIZ || false,
        TALEP_BIRIM_FIYAT: talepFiyatKullanildi,
        TALEP_EDILEN_BIRIM_FIYAT: talepEdilenFiyat,
      };
      this.duzenlenecekUrun = urun;
      this.miktarFiyatPopup = true;

      // Bekleyen miktarı getir
      try {
        const kriterler = {
          metin1: urun.KOD,
          metin2: this.selectedMusteri ? this.selectedMusteri.KOD : "",
          queryKey: "LogoStokKodBekleyenMiktar",
        };
        const response = await this.$http.post(
          "v1/Dynamic/GetQueryReplaceData",
          kriterler
        );
        if (response.status === 200) {
          const data = JSON.parse(response.data.data.dataJson);
          if (data && data.length > 0 && data[0].BEKLEYENMIKTAR !== undefined) {
            this.secilenUrunPopup.BEKLEYENMIKTAR = parseFloat(
              data[0].BEKLEYENMIKTAR || 0
            );
          }
        }
      } catch (error) {
        console.error("Bekleyen miktar getirme hatası:", error);
        // Hata durumunda sessizce devam et, bekleyen miktar 0 kalır
      }
    },
    urunSil(urun) {
      this.$vs.dialog({
        color: "danger",
        title: "Onay",
        text: "Bu ürünü silmek istediğinize emin misiniz?",
        acceptText: "Evet",
        cancelText: "Hayır",
        accept: () => {
          const index = this.eklenmisUrunler.findIndex((u) => u.ID === urun.ID);
          if (index !== -1) {
            this.eklenmisUrunler.splice(index, 1);
            this.tutarHesapla();
          }
        },
      });
    },
    formatDate(dateString) {
      if (!dateString) return "";
      return moment(dateString).format("DD/MM/YYYY");
    },
    siparisOlustur() {
      if (this.eklenmisUrunler.length === 0) {
        this.$vs.notify({
          title: "Uyarı",
          text: "Sipariş oluşturmak için lütfen önce ürün ekleyiniz.",
          color: "warning",
          position: "top-center",
        });
        return;
      }

      // Sipariş onay sorusu
      this.$vs.dialog({
        type: "confirm",
        color: "success",
        title: "Sipariş Onayı",
        text: "Siparişi onaylıyor musunuz?",
        acceptText: "Evet, Onayla",
        cancelText: "Hayır, İptal",
        accept: async () => {
          if (this.limit && this.limit.ACIK_HESAP_LIMITI > 0) {
            const toplamBakiye =
              this.limit.ACIK_SIPARIS_TUTARI +
              this.cariHesapBakiye +
              this.tutar;
            if (toplamBakiye > this.limit.ACIK_HESAP_LIMITI) {
              const fark = toplamBakiye - this.limit.ACIK_HESAP_LIMITI;
              this.$vs.dialog({
                type: "confirm",
                color: "warning",
                title: "Uyarı",
                text: `Müşterinin açık hesap limiti ${this.formatNumber(
                  this.limit.ACIK_HESAP_LIMITI
                )} ${this.priceUnit} dir. ${this.formatNumber(fark)} ${
                  this.priceUnit
                } limiti aştınız. Devam etmek istiyor musunuz?`,
                acceptText: "Evet",
                cancelText: "Hayır",
                accept: () => {
                  this.siparisNotuPopup = true;
                },
              });
            } else {
              this.siparisNotuPopup = true;
            }
          } else {
            this.siparisNotuPopup = true;
          }
        },
      });
    },
    temizle() {
      this.$vs.dialog({
        color: "warning",
        title: "Onay",
        text: "Ekrandaki tüm verileri temizlemek istediğinize emin misiniz?",
        acceptText: "Evet, Temizle",
        cancelText: "Hayır",
        accept: () => {
          this.selectedMusteri = null;
          this.limit = null;
          this.cariHesapBakiye = 0;
          this.tutar = 0;
          this.priceUnit = "";
          this.eklenmisUrunler = [];
          this.siparisNotu = "";
          this.evrakData = null;
          this.sevkAdresleri = [];
          this.secilenSevkAdresi = null;
          this.shipLocCode = "";
          this.$vs.notify({
            title: "Başarılı",
            text: "Ekran temizlendi.",
            color: "success",
            position: "top-center",
          });
        },
      });
    },
    siparisNotuKaydet() {
      this.siparisNotuPopup = false;
      // Sevk adreslerini getir
      this.sevkAdresleriGetir();
    },
    sevkAdresleriGetir() {
      if (!this.selectedMusteri || !this.selectedMusteri.KOD) {
        this.$vs.notify({
          title: "Uyarı",
          text: "Müşteri seçilmedi.",
          color: "warning",
          position: "top-center",
        });
        return;
      }

      this.$vs.loading();
      const kriterler = {
        metin1: this.selectedMusteri.KOD,
        queryKey: "CariSevkAdresleri",
      };

      this.$http
        .post("v1/Dynamic/GetQueryReplaceData", kriterler)
        .then((response) => {
          this.$vs.loading.close();
          if (response.status === 200) {
            const data = JSON.parse(response.data.data.dataJson);
            this.sevkAdresleri = data || [];
            if (this.sevkAdresleri.length > 0) {
              this.sevkAdresiPopup = true;
            } else {
              this.$vs.notify({
                title: "Uyarı",
                text: "Bu müşteri için sevk adresi bulunamadı.",
                color: "warning",
                position: "top-center",
              });
              // Sevk adresi yoksa direkt sipariş oluştur
              this.siparisiOlustur();
            }
          }
        })
        .catch((error) => {
          this.$vs.loading.close();
          console.error("Sevk adresleri getirme hatası:", error);
          this.$vs.notify({
            title: "Hata",
            text: "Sevk adresleri getirilirken bir hata oluştu.",
            color: "danger",
            position: "top-center",
          });
        });
    },
    sevkAdresiSecildi() {
      if (!this.secilenSevkAdresi) {
        this.$vs.notify({
          title: "Uyarı",
          text: "Lütfen bir sevk adresi seçiniz.",
          color: "warning",
          position: "top-center",
        });
        return;
      }
      this.shipLocCode = this.secilenSevkAdresi.KOD || "";
      this.sevkAdresiPopup = false;
      // Sevk adresi seçildikten sonra sipariş oluştur
      this.siparisiOlustur();
    },
    siparisiOlustur() {
      this.$vs.loading();
      const userData = JSON.parse(localStorage.getItem("UserData") || "{}");
      const reqModel = {
        EVRAKNO: this.evrakData ? this.evrakData.EVRAKNO : "",
        MUSTERIKOD: this.selectedMusteri.KOD,
        MUSTERIAD: this.selectedMusteri.AD,
        DATA: this.eklenmisUrunler.map((u) => {
          // Talep edilen birim fiyat varsa onu kullan, yoksa normal fiyatı kullan
          const kullanilacakFiyat =
            u.TALEP_BIRIM_FIYAT && u.TALEP_EDILEN_BIRIM_FIYAT > 0
              ? parseFloat(u.TALEP_EDILEN_BIRIM_FIYAT)
              : parseFloat(u.OR_FIYAT);
          // REFNUM02: Talep edilen fiyat kullanıldıysa orijinal fiyat, yoksa 0
          const refnum02 =
            u.TALEP_BIRIM_FIYAT && u.TALEP_EDILEN_BIRIM_FIYAT > 0
              ? parseFloat(u.REFNUM02 || u.OR_FIYAT)
              : 0;
          // REFNUM03: Talep edilen fiyat kullanıldıysa 1, yoksa 0
          const refnum03 = u.TALEP_BIRIM_FIYAT ? 1 : 0;

          return {
            KOD: u.KOD,
            AD: u.AD,
            SF_MIKTAR: parseFloat(u.SF_MIKTAR || 0),
            IUNIT: u.IUNIT,
            OR_FIYAT: kullanilacakFiyat,
            PRICEUNIT: u.PRICEUNIT,
            STOKMIKTAR: parseFloat(u.STOKMIKTAR || 0),
            IMAGE_URL: u.IMAGE_URL,
            MF_MIKTAR: parseFloat(u.MF_MIKTAR || 0),
            MF_MIKTAR_YUZDE: parseFloat(u.MF_MIKTAR_YUZDE || 0),
            BEDELSIZ: u.BEDELSIZ ? 1 : 0,
            REFNUM02: refnum02,
            REFNUM03: refnum03,
          };
        }),
        SIPLEILGILINOTLAR_1: this.siparisNotu || "",
        D7KUser: (userData && userData.email) || "",
        ACIK_HESAP_LIMITI: (this.limit && this.limit.ACIK_HESAP_LIMITI) || 0,
        ACIK_SIPARIS_TUTARI:
          (this.limit && this.limit.ACIK_SIPARIS_TUTARI) || 0,
        CARI_HESAP_BAKIYE: this.cariHesapBakiye,
        TOPLAM_TUTAR: this.tutar,
        SHIPLOC_CODE: this.shipLocCode || "",
      };

      const request = {
        FunctionName: "d7kRun",
        MacroName: "D7KSUP007",
        JsonParams: JSON.stringify(reqModel),
        MacroKey: "WebSatisSiparisiOlustur",
      };
      this.$http
        .post("Com/RunMacroWithAuth", request)
        .then((response) => {
          if (response.status === 200) {
            if (response.data.succeeded === false) {
              this.$vs.loading.close();
              this.$vs.dialog({
                color: "danger",
                title: "Hata",
                text: "İşlem başarısız. " + response.data.message,
                acceptText: "Kapat",
                accept: null,
              });
            } else {
              this.$vs.loading.close();
              this.$vs.dialog({
                color: "success",
                title: "Başarılı",
                text: "İşlem başarılı bir şekilde gerçekleştirildi.",
                acceptText: "Kapat",
                accept: () => {
                  this.eklenmisUrunler = [];
                  this.tutar = 0;
                  this.siparisNotu = "";
                  this.sevkAdresleri = [];
                  this.secilenSevkAdresi = null;
                  this.shipLocCode = "";
                },
              });
            }
          }
        })
        .catch((error) => {
          this.$vs.loading.close();
          console.error("Sipariş oluşturma hatası:", error);
          this.$vs.dialog({
            color: "danger",
            title: "Hata",
            text: "Sipariş oluşturulurken bir hata oluştu.",
            acceptText: "Kapat",
            accept: null,
          });
        });
    },
    formatNumber(value, decimals = 2) {
      if (!value && value !== 0) return "0,00";
      // Para birimi formatı: binlik ayırıcı nokta, ondalık ayırıcı virgül (1.234,56)
      const num = parseFloat(value);
      if (isNaN(num)) return "0,00";
      // Yuvarlama yapmadan göster (truncate)
      const multiplier = Math.pow(10, decimals);
      const truncated = Math.floor(num * multiplier) / multiplier;
      const parts = truncated.toFixed(decimals).split(".");
      const integerPart = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, ".");
      const decimalPart = parts[1] || "00";
      return integerPart + "," + decimalPart;
    },
    formatStok(value) {
      if (value === null || value === undefined || value === "") return "0";
      const num = parseFloat(value);
      if (isNaN(num)) return "0";
      if (num === 0) return "0";
      // Küsürat varsa göster, yoksa tam sayı (Türkçe format: binlik nokta, ondalık virgül)
      const isInteger = num % 1 === 0;
      if (isInteger) {
        // Tam sayı - sadece binlik ayırıcı
        return Math.floor(num)
          .toString()
          .replace(/\B(?=(\d{3})+(?!\d))/g, ".");
      } else {
        // Küsüratlı - virgülden sonra gereksiz sıfırları kaldır
        const parts = num.toString().split(".");
        const integerPart = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, ".");
        const decimalPart = parts[1] ? parts[1].replace(/0+$/, "") : "";
        return decimalPart ? integerPart + "," + decimalPart : integerPart;
      }
    },

    // ==========================================
    // TAB 2 - ÖNCEKİ EVRAKLAR METHODS
    // ==========================================

    oncekiEvraklariGetir() {
      this.oncekiEvraklarYukleniyor = true;
      this.oncekiEvraklar = [];

      // Kullanıcı email'ini al
      const userData = JSON.parse(localStorage.getItem("UserData") || "{}");
      const userEmail = (userData && userData.email) || "";

      // İki sorguyu paralel olarak çalıştır
      const sorgu1 = {
        metin1: "A",
        metin2: "",
        metin3: this.logoOzelKodModel || "",
        queryKey: "SatisSiparisleriGetir",
      };

      const sorgu2 = {
        metin1: "A",
        metin2: "",
        queryKey: "OnSatisSiparisleriGetir",
      };

      Promise.all([
        this.$http.post("v1/Dynamic/GetQueryReplaceData", sorgu1),
        this.$http.post("v1/Dynamic/GetQueryReplaceData", sorgu2),
      ])
        .then(([response1, response2]) => {
          // İki sorgudan gelen verileri birleştir
          let birlesikVeriler = [];

          if (response1.status === 200) {
            const veri1 = JSON.parse(response1.data.data.dataJson);
            birlesikVeriler = birlesikVeriler.concat(veri1 || []);
          }

          if (response2.status === 200) {
            const veri2 = JSON.parse(response2.data.data.dataJson);
            // logoOzelKodModel "FULL" ise tüm verileri göster, değilse email'e göre filtrele
            if (this.logoOzelKodModel === "FULL") {
              // FULL yetkisi varsa tüm ön sipariş evraklarını göster
              birlesikVeriler = birlesikVeriler.concat(veri2 || []);
            } else {
              // OnSatisSiparisleriGetir sorgusundan gelen verileri email'e göre filtrele
              if (userEmail) {
                const filtrelenmisVeri2 = (veri2 || []).filter((evrak) => {
                  const evrakEmail = (evrak.EMAIL || "").trim().toLowerCase();
                  const kullaniciEmail = userEmail.trim().toLowerCase();
                  return evrakEmail === kullaniciEmail;
                });
                birlesikVeriler = birlesikVeriler.concat(filtrelenmisVeri2);
              } else {
                // Email yoksa OnSatisSiparisleriGetir verilerini ekleme
                // (güvenlik için - email yoksa hiçbir ön sipariş gösterilmez)
              }
            }
          }

          this.oncekiEvraklar = birlesikVeriler;
        })
        .catch((error) => {
          console.error("Önceki evraklar getirme hatası:", error);
          this.$vs.notify({
            title: "Hata",
            text: "Önceki evraklar yüklenirken bir hata oluştu.",
            color: "danger",
            position: "top-center",
          });
        })
        .finally(() => {
          this.oncekiEvraklarYukleniyor = false;
        });
    },

    evrakDetayGoster(evrak) {
      this.secilenEvrak = evrak;
      this.$vs.notify({
        title: "Evrak Detayı",
        text: `Evrak No: ${evrak.EVRAKNO}`,
        color: "info",
        position: "top-center",
      });
    },

    evrakDetayButon(evrak) {
      this.secilenEvrak = evrak;

      // Evrak detay bilgilerini göster
      const detayMesaj = `
        Evrak No: ${evrak.EVRAKNO}
        Tarih: ${this.formatDate(evrak.TARIH)}
        Müşteri: ${evrak.MUSTERI}
        Müşteri Kodu: ${evrak.MUSTERIKODU}
        Tutar: ${this.formatNumber(evrak.OR_ISKONTOLUTOPLAM, 2)} ${
        evrak.PRICEUNIT
      }
        Ödeme Şekli: ${evrak.ODEMESEKLI || "Belirtilmemiş"}
      `;

      this.$vs.dialog({
        color: "primary",
        title: "Evrak Detay Bilgileri",
        text: detayMesaj,
        acceptText: "Kapat",
        accept: () => {
          // Buraya detay sayfasına yönlendirme veya başka işlemler eklenebilir
        },
      });
    },

    evrakArama() {
      // Arama işlemi filtrelenmisOncekiEvraklar computed property'sinde yapılıyor
    },

    evrakKullaniciyaAit(evrak) {
      // Evrakın EMAIL bilgisi ile kullanıcının email'ini karşılaştır
      if (!evrak.EMAIL || !this.kullaniciEmail) {
        return false;
      }
      const evrakEmail = (evrak.EMAIL || "").trim().toLowerCase();
      const kullaniciEmail = this.kullaniciEmail.trim().toLowerCase();
      return evrakEmail === kullaniciEmail;
    },

    async siparisIptal(evrak) {
      // Güvenlik kontrolü: Sadece kullanıcının kendi evrağını iptal edebilir
      if (!this.evrakKullaniciyaAit(evrak)) {
        this.$vs.notify({
          title: "Uyarı",
          text: "Sadece kendi oluşturduğunuz siparişleri iptal edebilirsiniz.",
          color: "warning",
          position: "top-center",
        });
        return;
      }

      this.$vs.dialog({
        type: "confirm",
        color: "danger",
        title: "Sipariş İptal",
        text: `Evrakı silmek istediğinizden eminmisiniz? (Evrak No: ${evrak.EVRAKNO})`,
        acceptText: "Evet, İptal Et",
        cancelText: "Hayır, İptal",
        accept: async () => {
          this.$vs.loading();
          try {
            var kriterler2 = {
              ModulName: "STOK40",
              DocNo: evrak.EVRAKNO,
            };
            var request = {
              FunctionName: "d7kRun",
              MacroName: "D7KSUP007",
              JsonParams: JSON.stringify(kriterler2),
              MacroKey: "EvrakSil",
            };
            var response0 = await this.$http.post(
              "Com/RunMacroWithAuth",
              request
            );
            var response = JSON.parse(response0.data.data);

            if (response.result == false) {
              this.$vs.dialog({
                color: "danger",
                title: "Hata",
                text: response.message,
                acceptText: "Kapat",
                accept: null,
              });
            } else {
              // Başarılı - listeyi güncelle
              this.$vs.notify({
                title: "Başarılı",
                text: "Sipariş başarıyla iptal edildi.",
                color: "success",
                position: "top-center",
              });
              // Listeyi yeniden getir
              await this.oncekiEvraklariGetir();
            }
          } catch (error) {
            console.error("Sipariş iptal hatası:", error);
            this.$vs.dialog({
              color: "danger",
              title: "Hata",
              text: "Sipariş iptal edilirken bir hata oluştu.",
              acceptText: "Kapat",
              accept: null,
            });
          } finally {
            this.$vs.loading.close();
          }
        },
      });
    },

    satirSiparisDetayGoster(evrak) {
      this.secilenEvrak = evrak;
      this.evrakDetayYukleniyor = true;
      this.evrakDetayVerileri = [];
      this.evrakDetayPopup = true;

      // STATU'ya göre sorgu belirleme
      let queryKey, baslik;
      if (evrak.STATU && evrak.STATU !== "") {
        queryKey = "OnSatisSiparisleriDetayGetir";
        baslik = `Ön Sipariş Detayı - ${evrak.EVRAKNO}`;
      } else {
        queryKey = "SatisSiparisleriDetayGetir";
        baslik = `Satış Siparişi Detayı - ${evrak.EVRAKNO}`;
      }

      this.evrakDetayBaslik = baslik;

      const kriterler = {
        metin1: evrak.EVRAKNO,
        queryKey: queryKey,
      };

      this.$http
        .post("v1/Dynamic/GetQueryReplaceData", kriterler)
        .then((response) => {
          if (response.status === 200) {
            const data = JSON.parse(response.data.data.dataJson);
            this.evrakDetayVerileri = data || [];
          }
        })
        .catch((error) => {
          console.error(`${queryKey} detayları getirme hatası:`, error);
          this.$vs.notify({
            title: "Hata",
            text: "Evrak detayları yüklenirken bir hata oluştu.",
            color: "danger",
            position: "top-center",
          });
        })
        .finally(() => {
          this.evrakDetayYukleniyor = false;
        });
    },

    async checkLogoOzelKod() {
      try {
        // localStorage'dan kullanıcı email'ini al
        const userData = localStorage.getItem("UserData");
        if (!userData) {
          return;
        }

        const user = JSON.parse(userData);
        const userEmail = user.email;

        if (!userEmail) {
          return;
        }

        // LogoEmailOzelKodGetir sorgusuna email'i metin1 olarak gönder
        const kriterler = {
          metin1: userEmail,
          queryKey: "LogoEmailOzelKodGetir",
        };

        const response = await this.$http.post(
          "v1/Dynamic/GetQueryReplaceData",
          kriterler
        );

        if (response.status === 200) {
          const sonuc = JSON.parse(response.data.data.dataJson);

          // Eğer cevap gelmediyse, boşsa veya OZELKOD yoksa/boşsa dialog göster
          if (
            !sonuc ||
            sonuc.length === 0 ||
            !sonuc[0] ||
            !sonuc[0].OZELKOD ||
            sonuc[0].OZELKOD.trim() === ""
          ) {
            this.ozelKodDialogPopup = true;
          } else {
            // Sadece OZELKOD değerini kaydet
            this.logoOzelKodModel = sonuc[0].OZELKOD;
          }
        }
      } catch (error) {
        console.error("Logo özel kod kontrolü hatası:", error);
        // Hata durumunda da dialog göster
        this.ozelKodDialogPopup = true;
      }
    },
  },
};
</script>

<style scoped>
.urunler-list-card {
  height: 70vh;
  display: flex;
  flex-direction: column;
  min-height: 500px;
}

.urunler-list-card .vs-card__body {
  flex: 1;
  overflow: hidden;
  display: flex;
  flex-direction: column;
  min-height: 0;
}

.urunler-table-container {
  flex: 1 1 auto;
  overflow-y: auto;
  overflow-x: auto;
  min-height: 0;
}

.urunler-table-container .table thead {
  position: sticky;
  top: 0;
  z-index: 10;
}

.urunler-table-container .table tbody td {
  font-size: 1rem;
  padding: 14px 10px;
  line-height: 1.5;
}

.urunler-table-container .table thead th {
  font-size: 0.95rem;
  padding: 14px 10px;
  font-weight: 600;
}

.urunler-table-container .table tbody td strong {
  font-size: 1.05rem;
}

.urunler-table-container .table tfoot td {
  font-size: 1rem;
  padding: 14px 10px;
}

.stat-card {
  transition: transform 0.2s, box-shadow 0.2s;
}

.stat-card:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
}

.border-left-primary {
  border-left: 4px solid #007bff;
}

.border-left-success {
  border-left: 4px solid #28a745;
}

.border-left-warning {
  border-left: 4px solid #ffc107;
}

.border-left-info {
  border-left: 4px solid #17a2b8;
}

.border-left-danger {
  border-left: 4px solid #dc3545;
}

.selectable-row {
  cursor: pointer;
  transition: background-color 0.2s;
}

.selectable-row:hover {
  background-color: #e3f2fd !important;
}

.urun-secim-table-container {
  height: calc(100vh - 250px);
  min-height: 500px;
  max-height: 700px;
  overflow: hidden;
  display: flex;
  flex-direction: column;
  position: relative;
}

.urun-secim-table-container .vx-col {
  height: 100%;
  display: flex;
  flex-direction: column;
  overflow: hidden;
}

.urun-secim-table-container .table-responsive {
  flex: 1;
  overflow-y: auto;
  overflow-x: auto;
  min-height: 0;
  height: 0;
}

.urun-secim-table-container .table {
  margin-bottom: 0;
  width: 100%;
}

.urun-secim-table-container .table thead {
  position: sticky;
  top: 0;
  z-index: 10;
  background-color: #f8f9fa;
}

.bedelsiz-row {
  background-color: #d4edda !important;
}

.bedelsiz-row:hover {
  background-color: #c3e6cb !important;
}

.vs__dropdown-menu {
  z-index: 99999 !important;
}

/* Icon alignment fixes */
.vs-button {
  display: inline-flex !important;
  align-items: center !important;
  justify-content: center !important;
}

.vs-button .feather-icon {
  display: inline-flex !important;
  align-items: center !important;
  vertical-align: middle !important;
}

.stat-icon .feather-icon {
  display: inline-flex !important;
  align-items: center !important;
  justify-content: center !important;
}

.gap-2 {
  gap: 0.5rem;
}

.flex-1 {
  flex: 1;
  min-width: 0;
}

/* Önceki Evraklar Tablosu Stilleri */
.onceki-evraklar-table-container {
  height: 62vh;
  overflow-y: auto;
  overflow-x: auto;
}

.onceki-evraklar-table-container .table thead {
  position: sticky;
  top: 0;
  z-index: 10;
  background-color: #f8f9fa;
}

.onceki-evraklar-table-container .table tbody td {
  font-size: 1rem;
  padding: 12px 8px;
  line-height: 1.4;
}

.onceki-evraklar-table-container .table thead th {
  font-size: 0.95rem;
  padding: 12px 8px;
  font-weight: 600;
}

.onceki-evraklar-table-container .table tbody td strong {
  font-size: 1.05rem;
}

/* Önceki evraklar buton stilleri */
.onceki-evraklar-table-container .vs-button {
  padding: 4px 8px !important;
  min-width: 28px !important;
  height: 28px !important;
  font-size: 0.75rem !important;
}

@media (max-width: 768px) {
  .stat-content {
    flex-direction: column;
    text-align: center;
  }

  .gap-2 {
    flex-direction: column;
  }

  .flex-1 {
    width: 100%;
  }
}
</style>
