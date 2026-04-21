<template>
  <div :class="['pos-page', screenClass]">
    <div class="pos-layout">
      <!-- SOL ALAN -->
      <div class="pos-col pos-left">
        <vx-card class="mb-base h-full w-full pos-main-card pos-left-card">
          <div class="w-full h-full pos-left-grid">
            <!-- Barkod -->
            <div class="pos-barcode-section">
              <div
                class="w-full flex items-center"
                :style="
                  activeInput === 'barcode'
                    ? 'border-radius:12px; padding:6px; background:#f8fafc; box-shadow:0 0 0 2px rgba(37,99,235,0.08);'
                    : 'border-radius:12px; padding:6px;'
                "
              >
                <div class="pos-input-icon">
                  <vs-icon
                    icon-pack="feather"
                    icon="icon-hash"
                    style="color: #111"
                  />
                </div>

                <vs-input
                  :value="barcodeText"
                  placeholder="Barkod okutun veya yazın... (Enter)"
                  class="w-full pos-text-input keyboard-input"
                  autocomplete="nope"
                  @focus.native="openKeyboardFor('barcode')"
                  @click.native.stop="openKeyboardFor('barcode')"
                  @input="onNativeInputChange('barcode', $event)"
                  @keyup.enter.native="barkodEnter"
                />

                <div class="pos-status-pill" :class="barcodeStatusClass">
                  {{ barcodeStatusText }}
                </div>
              </div>

              <div
                v-if="lastScannedProduct && lastScannedProduct.AD"
                class="pos-last-scanned-card"
              >
                <div class="pos-last-scanned-left">
                  <div class="pos-last-scanned-title">Son Okutulan</div>
                  <div class="pos-last-scanned-name">
                    {{ lastScannedProduct.AD }}
                  </div>
                  <div class="pos-last-scanned-meta">
                    {{ lastScannedProduct.KOD }} •
                    {{ formatMoney(lastScannedProduct.SATISFIYAT || 0) }}
                    {{ lastScannedProduct.SATISPARABIRIMI || paraBirmi }}
                  </div>
                </div>

                <div class="pos-last-scanned-right">
                  <div class="pos-last-scanned-qty">
                    x{{ lastScannedProduct.YENIMIKTAR || 1 }}
                  </div>
                </div>
              </div>
            </div>

            <!-- Sepet üst aksiyon -->
            <div class="pos-cart-toolbar">
              <div class="pos-cart-toolbar-left">
                <div class="pos-toolbar-chip">
                  {{ totalCartLineCount }} Kalem
                </div>
                <div class="pos-toolbar-chip">{{ totalCartQty }} Ürün</div>
              </div>

              <div class="pos-cart-toolbar-right">
                <vs-button
                  type="line"
                  size="small"
                  class="pos-btn-neutral-line"
                  :disabled="selectedStokList.length === 0"
                  @click="sepetiTemizle()"
                >
                  Sepeti Temizle
                </vs-button>
              </div>
            </div>

            <!-- Sepet -->
            <div class="pos-cart-area">
              <div class="pos-cart-table-wrap">
                <vs-table :data="selectedStokList">
                  <template slot="thead">
                    <vs-th style="text-align: left">#</vs-th>
                    <vs-th style="text-align: left">Ürün</vs-th>
                    <vs-th style="text-align: left">Miktar</vs-th>
                    <vs-th style="text-align: left">Birim Fiyat</vs-th>
                    <vs-th style="text-align: left">Stok</vs-th>
                    <vs-th style="text-align: left">Toplam</vs-th>
                    <vs-th style="text-align: left; width: 100px"
                      >İşlemler</vs-th
                    >
                  </template>

                  <template slot-scope="{ data }">
                    <vs-tr :key="indextr" v-for="(tr, indextr) in data">
                      <vs-td
                        :data="data[indextr].ID"
                        style="text-align: left; vertical-align: middle"
                      >
                        {{ data[indextr].ID }}
                      </vs-td>

                      <vs-td
                        :data="data[indextr].AD"
                        style="text-align: left; vertical-align: middle"
                      >
                        <div class="flex items-center">
                          <vs-avatar
                            :src="data[indextr].IMAGEURL"
                            size="32px"
                            class="mr-3"
                          />
                          <div class="flex flex-col">
                            <span class="pos-cart-item-code">
                              {{ data[indextr].KOD }}
                            </span>
                            <span class="font-bold pos-cart-item-name">
                              {{ data[indextr].AD }}
                            </span>
                          </div>
                        </div>
                      </vs-td>

                      <vs-td :data="data[indextr].YENIMIKTAR">
                        <div class="flex items-center">
                          <vs-button
                            type="filled"
                            size="small"
                            icon-pack="feather"
                            icon="icon-minus"
                            class="qty-btn pos-btn-danger"
                            @click="miktarAzalt(indextr)"
                          />

                          <div class="qty-text">
                            {{ data[indextr].YENIMIKTAR }}
                          </div>

                          <vs-button
                            type="filled"
                            size="small"
                            icon-pack="feather"
                            icon="icon-plus"
                            class="qty-btn pos-btn-success"
                            @click="miktarArtir(indextr)"
                          />
                        </div>
                      </vs-td>

                      <vs-td
                        :data="data[indextr].price"
                        style="text-align: left; vertical-align: middle"
                      >
                        {{ formatMoney(data[indextr].SATISFIYAT) }}
                        {{ data[indextr].SATISPARABIRIMI || paraBirmi }}
                      </vs-td>

                      <vs-td
                        :data="data[indextr].stockQty"
                        style="text-align: left; vertical-align: middle"
                      >
                        <span class="pos-stock-badge">
                          {{ data[indextr].STOKMIKTAR }}
                          {{ data[indextr].BIRIM }}
                        </span>
                      </vs-td>

                      <vs-td
                        :data="data[indextr].total"
                        style="text-align: left; vertical-align: middle"
                      >
                        <div class="flex flex-col">
                          <span class="font-semibold pos-cart-total-text">
                            {{ formatMoney(data[indextr].TOPLAMTUTAR) }}
                            {{ data[indextr].SATISPARABIRIMI || paraBirmi }}
                          </span>
                        </div>
                      </vs-td>

                      <vs-td>
                        <vs-button
                          type="filled"
                          size="small"
                          icon-pack="feather"
                          icon="icon-trash"
                          class="qty-btn pos-btn-danger"
                          @click="satirSil(indextr)"
                        />
                      </vs-td>
                    </vs-tr>
                  </template>
                </vs-table>
              </div>
            </div>

            <!-- Tutar özeti -->
            <div class="pos-summary-area">
              <div class="flex justify-between mb-2">
                <span class="text-grey">Ara Toplam</span>
                <span class="font-semibold">
                  {{ formatMoney(araToplamTutar) }} {{ paraBirmi }}
                </span>
              </div>

              <div class="flex justify-between mb-2">
                <span class="text-grey">İndirim</span>
                <span class="font-semibold text-warning">
                  {{ formatMoney(indirimTutar) }} {{ paraBirmi }}
                </span>
              </div>

              <div class="flex justify-between mb-2">
                <span class="text-grey">KDV (%1)</span>
                <span class="font-semibold">
                  {{ formatMoney(kdvTutar) }} {{ paraBirmi }}
                </span>
              </div>

              <div class="mt-4 mb-3 pos-benefits">
                <div class="font-semibold mb-2">Kupon / İndirimler</div>

                <div
                  v-if="appliedBenefits.length === 0"
                  style="font-size: 13px; color: #64748b"
                >
                  Henüz indirim veya kupon uygulanmadı.
                </div>

                <div
                  v-for="(benefit, index) in appliedBenefits"
                  :key="'benefit-' + index"
                  class="flex justify-between items-center mb-2 pos-benefit-item"
                >
                  <div class="flex flex-col">
                    <span class="font-semibold">
                      {{ benefit.type === "coupon" ? "Kupon" : "İndirim" }}
                    </span>
                    <span style="font-size: 12px; color: #64748b">
                      {{ benefit.label }}
                    </span>
                  </div>

                  <div class="flex items-center">
                    <span class="mr-3 text-warning font-semibold">
                      - {{ formatMoney(benefit.amount) }} {{ paraBirmi }}
                    </span>

                    <vs-button
                      type="line"
                      size="small"
                      icon-pack="feather"
                      icon="icon-trash"
                      class="pos-btn-danger-line"
                      @click="uygulananAvantajSil(index)"
                    />
                  </div>
                </div>
              </div>

              <vs-divider />

              <div class="flex justify-between">
                <span class="font-semibold">GENEL TOPLAM</span>
                <span class="font-semibold text-primary pos-grand-total">
                  {{ formatMoney(genelToplamTutar) }} {{ paraBirmi }}
                </span>
              </div>
            </div>
          </div>
        </vx-card>
      </div>

      <!-- ORTA ALAN -->
      <div class="pos-col pos-center">
        <vx-card class="mb-base h-full w-full pos-main-card pos-center-card">
          <!-- Cari -->
          <div class="pos-section-block">
            <div class="pos-section-title">Cari ve Ödeme</div>

            <div class="vx-col w-full mt-3">
              <div class="pos-cari-row">
                <div class="pos-cari-input-wrap">
                  <vs-input
                    :value="selectedCari.AD || ''"
                    class="w-full pos-text-input"
                    placeholder="Cari seçiniz"
                    readonly
                  />
                </div>

                <vs-button
                  type="filled"
                  class="pos-cari-clear-btn pos-btn-danger"
                  icon-pack="feather"
                  icon="icon-x"
                  @click="cariTemizle"
                />

                <vs-button
                  type="filled"
                  class="pos-cari-add-btn pos-btn-info"
                  icon-pack="feather"
                  icon="icon-plus"
                  @click="openCariPopup"
                />
              </div>
            </div>

            <vs-divider class="my-4" />

            <div class="w-full pos-payment-row">
              <div
                class="pos-payment-input-wrap"
                :style="
                  activeInput === 'payment'
                    ? 'border-radius:12px; padding:6px; background:#f5f3ff; box-shadow:0 0 0 2px rgba(37,99,235,0.08);'
                    : 'border-radius:12px; padding:6px;'
                "
              >
                <vs-input
                  :value="currentPaymentValue"
                  class="w-full pos-text-input keyboard-input"
                  :placeholder="paymentInputPlaceholder"
                  @focus.native="openKeyboardFor('payment')"
                  @click.native.stop="openKeyboardFor('payment')"
                  @input="onNativeInputChange('payment', $event)"
                />
              </div>

              <div class="pos-payment-btn-wrap">
                <vs-button
                  type="filled"
                  size="small"
                  class="kalan-btn pos-btn-warning"
                  :disabled="genelToplamTutar <= 0 || kalanOdemeTutar <= 0"
                  @click="kalanTutariInputaYaz()"
                >
                  Kalan
                </vs-button>
              </div>
            </div>

            <div class="mt-2">
              <div class="vx-row">
                <div class="vx-col w-full mb-2">
                  <div class="pos-mixed-info">
                    Tutar girip ödeme türüne basın. Kalan tutar 0 olunca sipariş
                    tamamlanabilir.
                  </div>
                </div>

                <div class="vx-col w-4/12">
                  <vs-button
                    class="w-full responsive-btn pos-btn-success"
                    type="filled"
                    :disabled="genelToplamTutar <= 0 || kalanOdemeTutar <= 0"
                    @click="odemeEkle('cash')"
                  >
                    Nakit
                  </vs-button>
                </div>

                <div class="vx-col w-4/12">
                  <vs-button
                    class="w-full responsive-btn pos-btn-primary"
                    type="filled"
                    :disabled="genelToplamTutar <= 0 || kalanOdemeTutar <= 0"
                    @click="odemeEkle('card')"
                  >
                    Kart
                  </vs-button>
                </div>

                <div class="vx-col w-4/12">
                  <vs-button
                    class="w-full responsive-btn pos-btn-info"
                    type="filled"
                    :disabled="genelToplamTutar <= 0 || kalanOdemeTutar <= 0"
                    @click="odemeEkle('transfer')"
                  >
                    Havale
                  </vs-button>
                </div>
              </div>
            </div>

            <!-- Ödeme özeti -->
            <div class="pos-payment-summary-box">
              <div class="pos-payment-summary-row">
                <span>Ödenen</span>
                <strong>
                  {{ formatMoney(toplamOdenenTutar) }} {{ paraBirmi }}
                </strong>
              </div>

              <div
                class="pos-payment-summary-row pos-payment-summary-row-highlight"
                :class="kalanOdemeTutar === 0 ? 'is-paid' : 'is-open'"
              >
                <span>Kalan</span>
                <strong>
                  {{ formatMoney(kalanOdemeTutar) }} {{ paraBirmi }}
                </strong>
              </div>
            </div>
          </div>

          <vs-divider class="my-4" />

          <!-- Ödeme geçmişi -->
          <div class="pos-section-block">
            <div class="pos-section-title">Ödeme Geçmişi</div>

            <div class="payment-history mt-3">
              <div v-if="paymentHistory.length === 0">
                Henüz ödeme eklenmedi.
              </div>

              <div v-else class="pos-payment-history-list">
                <div
                  v-for="(p, index) in paymentHistory"
                  :key="index"
                  class="pos-payment-history-row"
                  :class="paymentChipClass(p.method)"
                >
                  <div class="pos-payment-history-text">
                    <span class="pos-payment-history-method">
                      {{ p.method.toUpperCase() }}
                    </span>
                    <span class="pos-payment-history-amount">
                      {{ formatMoney(p.amount) }} {{ paraBirmi }}
                    </span>
                  </div>

                  <vs-button
                    type="line"
                    size="small"
                    icon-pack="feather"
                    icon="icon-trash"
                    class="pos-btn-danger-line"
                    @click="odemeGecmisiSatirSil(index)"
                  />
                </div>
              </div>
            </div>
          </div>

          <vs-divider class="my-4" />

          <!-- Ana aksiyonlar -->
          <div class="pos-main-actions">
            <vs-button
              type="filled"
              class="w-full responsive-btn pos-btn-complete"
              icon-pack="feather"
              icon="icon-check"
              :disabled="!siparisiTamamlaAktifMi"
              @click="siparisiTamamla()"
            >
              Siparişi Tamamla
            </vs-button>

            <div class="pos-secondary-actions-row mt-3">
              <vs-button
                type="filled"
                class="responsive-btn pos-btn-danger pos-cancel-action-btn"
                icon-pack="feather"
                icon="icon-x"
                @click="odemeIptal()"
              >
                İptal
              </vs-button>

              <vs-button
                type="filled"
                class="pos-more-actions-btn"
                icon-pack="feather"
                icon="icon-more-vertical"
                @click="showQuickActionsPopup = true"
              />
            </div>
          </div>
        </vx-card>
      </div>

      <!-- SAĞ ALAN -->
      <div class="pos-col pos-right">
        <vx-card class="mb-base h-full w-full pos-main-card">
          <div class="pos-product-header">
            <div class="pos-product-header-top">
              <div>
                <div class="pos-section-title">Stok Listesi</div>
                <div class="pos-product-subtitle">
                  Toplam {{ filteredStokList.length }} ürün
                </div>
              </div>
            </div>

            <div class="vx-row w-full">
              <div class="vx-col w-full">
                <vs-input
                  :value="stokSearchText"
                  placeholder="Ürün ara..."
                  class="w-full pos-text-input keyboard-input"
                  icon-pack="feather"
                  icon="icon-search"
                  icon-no-border
                  @focus.native="openKeyboardFor('stokSearchText')"
                  @click.native.stop="openKeyboardFor('stokSearchText')"
                  @input="onNativeInputChange('stokSearchText', $event)"
                />
              </div>
            </div>
          </div>

          <!-- hızlı filtre -->
          <div class="pos-product-filters">
            <vs-button
              size="small"
              :type="productQuickFilter === 'all' ? 'filled' : 'line'"
              class="pos-filter-btn"
              @click="productQuickFilter = 'all'"
            >
              Tümü
            </vs-button>

            <vs-button
              size="small"
              :type="productQuickFilter === 'stock' ? 'filled' : 'line'"
              class="pos-filter-btn"
              @click="productQuickFilter = 'stock'"
            >
              Stokta Olanlar
            </vs-button>

            <vs-button
              size="small"
              :type="productQuickFilter === 'favorite' ? 'filled' : 'line'"
              class="pos-filter-btn"
              @click="productQuickFilter = 'favorite'"
            >
              Favoriler
            </vs-button>

            <vs-button
              size="small"
              :type="productQuickFilter === 'popular' ? 'filled' : 'line'"
              class="pos-filter-btn"
              @click="productQuickFilter = 'popular'"
            >
              Sık Satılanlar
            </vs-button>
          </div>

          <vs-divider class="my-4" />

          <div class="pos-product-list">
            <div
              class="pos-product-row card-click"
              v-for="p in filteredStokList"
              :key="p.KOD"
              @click="sepeteUrunEkle(p)"
            >
              <div
                class="pos-product-line"
                :class="p.KALANSTOK > 0 ? 'is-in-stock' : 'is-out-stock'"
              ></div>

              <div class="pos-product-thumb-wrap">
                <img
                  :src="p.IMAGEURL"
                  :alt="p.AD"
                  @error="
                    (e) =>
                      (e.target.src =
                        'https://link.d7ksuper.com/linkal/noimage.png')
                  "
                  class="pos-product-thumb"
                />
              </div>

              <div class="pos-product-main">
                <div class="pos-product-code-row">
                  <span class="pos-product-code">{{ p.KOD }}</span>
                  <span
                    class="pos-product-stock-dot"
                    :class="p.KALANSTOK > 0 ? 'is-in-stock' : 'is-out-stock'"
                  ></span>
                </div>
                <div class="pos-product-name pos-product-name-row">
                  {{ p.AD }}
                </div>
              </div>

              <div class="pos-product-info-col pos-product-price-col">
                <div class="pos-product-info-label">Birim Fiyat</div>
                <div class="pos-product-info-value pos-price-text">
                  {{ formatMoney(p.SATISFIYAT) }}
                  {{ p.SATISPARABIRIMI || paraBirmi }}
                </div>
              </div>

              <div class="pos-product-info-col pos-product-stock-col">
                <div class="pos-product-info-label">Stok Miktarı</div>
                <div
                  class="pos-product-info-value"
                  :class="
                    p.KALANSTOK > 0 ? 'pos-stock-text' : 'pos-out-stock-text'
                  "
                >
                  {{ p.KALANSTOK }} {{ p.BIRIM }}
                </div>
              </div>

              <div class="pos-product-info-col pos-product-status-col">
                <div class="pos-product-info-label">Stok Durumu</div>
                <div
                  class="pos-product-status-badge"
                  :class="p.KALANSTOK > 0 ? 'is-in-stock' : 'is-out-stock'"
                >
                  {{ p.KALANSTOK > 0 ? "Stokta" : "Tükendi" }}
                </div>
              </div>

              <div class="pos-product-action-col">
                <vs-button
                  type="filled"
                  class="pos-btn-primary pos-product-add-btn"
                  icon-pack="feather"
                  icon="icon-shopping-cart"
                  :disabled="p.KALANSTOK <= 0"
                  @click.stop="sepeteUrunEkle(p)"
                >
                  Sepete Ekle
                </vs-button>
              </div>
            </div>
          </div>
        </vx-card>
      </div>
    </div>

    <!-- Cari Popup -->
    <vs-popup title="Cari Seçimi" :active.sync="showCariPopup">
      <div class="vx-row">
        <div class="vx-col w-full mb-3">
          <vs-input
            :value="cariSearchText"
            class="w-full keyboard-input"
            placeholder="Cari ara... (en az 4 karakter)"
            icon-pack="feather"
            icon="icon-search"
            icon-no-border
            @focus.native="openKeyboardFor('cariSearchText')"
            @click.native.stop="openKeyboardFor('cariSearchText')"
            @input="onNativeInputChange('cariSearchText', $event)"
          />
        </div>

        <div class="vx-col w-full">
          <div v-if="cariLoading" class="pos-empty-cari">Cari aranıyor...</div>

          <div v-else-if="!cariMinCharReached" class="pos-empty-cari">
            Arama yapmak için en az 4 karakter giriniz.
          </div>

          <div v-else-if="filteredCariList.length === 0" class="pos-empty-cari">
            Kayıt bulunamadı.
          </div>

          <div v-else class="pos-cari-popup-list">
            <div
              v-for="(cari, index) in filteredCariList"
              :key="cari.KOD || index"
              class="pos-cari-popup-item"
              @click="cariSec(cari)"
            >
              <div class="flex flex-col">
                <span class="font-semibold">{{ cari.AD }}</span>
                <span style="font-size: 12px; color: #64748b">
                  {{ cari.KOD }}
                </span>
              </div>

              <vs-button
                type="filled"
                size="small"
                class="pos-btn-success"
                @click.stop="cariSec(cari)"
              >
                Seç
              </vs-button>
            </div>
          </div>
        </div>
      </div>
    </vs-popup>

    <vs-popup
      title="İndirim / Kupon Ekle"
      :active.sync="showDiscountCouponPopup"
    >
      <div class="vx-row">
        <div class="vx-col w-full">
          <div class="vx-row">
            <div class="vx-col w-6/12">
              <vs-button
                class="w-full pos-btn-discount-mode"
                :class="{
                  'pos-btn-discount-mode-active':
                    discountPopup.mode === 'discount',
                }"
                :type="discountPopup.mode === 'discount' ? 'filled' : 'line'"
                @click="discountPopup.mode = 'discount'"
              >
                İndirim
              </vs-button>
            </div>

            <div class="vx-col w-6/12">
              <vs-button
                class="w-full pos-btn-discount-mode"
                :class="{
                  'pos-btn-discount-mode-active':
                    discountPopup.mode === 'coupon',
                }"
                :type="discountPopup.mode === 'coupon' ? 'filled' : 'line'"
                @click="discountPopup.mode = 'coupon'"
              >
                Kupon
              </vs-button>
            </div>
          </div>
        </div>

        <div
          class="vx-col w-full mt-4"
          v-if="discountPopup.mode === 'discount'"
        >
          <div class="vx-row">
            <div class="vx-col w-6/12">
              <vs-button
                class="w-full pos-btn-discount-type"
                :class="{
                  'pos-btn-discount-type-active':
                    discountPopup.discountType === 'percent',
                }"
                :type="
                  discountPopup.discountType === 'percent' ? 'filled' : 'line'
                "
                @click="discountPopup.discountType = 'percent'"
              >
                Yüzde
              </vs-button>
            </div>

            <div class="vx-col w-6/12">
              <vs-button
                class="w-full pos-btn-discount-type"
                :class="{
                  'pos-btn-discount-type-active':
                    discountPopup.discountType === 'amount',
                }"
                :type="
                  discountPopup.discountType === 'amount' ? 'filled' : 'line'
                "
                @click="discountPopup.discountType = 'amount'"
              >
                Tutar
              </vs-button>
            </div>
          </div>

          <div class="mt-4">
            <vs-input
              :value="discountPopup.value"
              class="w-full keyboard-input"
              :placeholder="
                discountPopup.discountType === 'percent'
                  ? 'İndirim yüzdesi girin'
                  : 'İndirim tutarı girin'
              "
              @focus.native="openKeyboardFor('discountValue')"
              @click.native.stop="openKeyboardFor('discountValue')"
              @input="onNativeInputChange('discountValue', $event)"
            />
          </div>
        </div>

        <div class="vx-col w-full mt-4" v-if="discountPopup.mode === 'coupon'">
          <vs-input
            :value="discountPopup.couponCode"
            class="w-full keyboard-input"
            placeholder="Kupon kodunu girin"
            @focus.native="openKeyboardFor('couponCode')"
            @click.native.stop="openKeyboardFor('couponCode')"
            @input="onNativeInputChange('couponCode', $event)"
          />
          <div class="mt-2" style="font-size: 12px; color: #64748b">
            Test kuponu: KUPON10TEST
          </div>
        </div>

        <div class="vx-col w-full mt-4">
          <vs-button
            type="filled"
            class="w-full pos-btn-success"
            @click="indirimVeyaKuponUygula()"
          >
            Uygula
          </vs-button>
        </div>
      </div>
    </vs-popup>

    <vs-popup title="Bekleyen Siparişler" :active.sync="showHoldOrdersPopup">
      <div v-if="heldOrders.length === 0" style="color: #64748b">
        Bekleyen sipariş bulunamadı.
      </div>

      <div v-else>
        <div
          v-for="order in heldOrders"
          :key="order.id"
          class="mb-3"
          style="border: 1px solid #ececec; border-radius: 10px; padding: 12px"
        >
          <div class="flex justify-between items-start">
            <div>
              <div class="font-semibold">{{ order.name }}</div>
              <div style="font-size: 12px; color: #64748b">
                {{ order.createdAtText }}
              </div>
              <div style="font-size: 12px; color: #64748b" class="mt-1">
                Ürün: {{ order.selectedStokList.length }} | Toplam:
                {{ formatMoney(order.genelToplamTutar) }} {{ paraBirmi }}
              </div>
            </div>

            <div class="flex">
              <vs-button
                type="filled"
                size="small"
                class="mr-2 pos-btn-success"
                @click="bekleyenSiparisYukle(order.id)"
              >
                Yükle
              </vs-button>

              <vs-button
                type="line"
                size="small"
                class="pos-btn-danger-line"
                @click="bekleyenSiparisSil(order.id)"
              >
                Sil
              </vs-button>
            </div>
          </div>
        </div>
      </div>
    </vs-popup>

    <vs-popup title="Geçmiş Siparişler" :active.sync="showPastOrdersPopup">
      <DxDataGrid
        style="min-height: 70vh"
        :data-source="gecmisSiparislerListesi"
        :remote-operations="false"
        :allow-column-resizing="true"
        :allow-column-reordering="true"
        column-resizing-mode="widget"
        :column-min-width="100"
        :row-alternation-enabled="false"
        :show-borders="true"
        :show-row-lines="true"
        :show-column-headers="true"
        :word-wrap-enabled="true"
        key-expr="ID"
      >
        <DxEditing
          :allow-updating="false"
          :allow-adding="false"
          :allow-deleting="false"
          :allow-editing="false"
          mode="cell"
        />

        <DxFilterRow :visible="true" />
        <DxFilterPanel :visible="true" />
        <DxFilterBuilderPopup :position="filterBuilderPopupPosition" />
        <DxHeaderFilter :visible="true" />
        <DxColumnFixing :enabled="true" />

        <DxMasterDetail :enabled="true" template="masterDetailTemplate" />

        <DxColumn
          :width="140"
          data-field="EVRAKNO"
          caption="Evrak No"
          :allow-editing="false"
        />
        <DxColumn
          :width="110"
          data-field="TARIH"
          format="dd/MM/yyyy"
          alignment="right"
          data-type="date"
          caption="Tarih"
          :allow-editing="false"
        />
        <DxColumn
          :width="120"
          data-field="CARIKODU"
          caption="Cari Kod"
          :allow-editing="false"
        />
        <DxColumn
          data-field="CARIAD"
          caption="Cari Ad"
          :allow-editing="false"
        />
        <DxColumn
          :width="140"
          data-field="TOPLAMTUTAR"
          caption="Toplam Tutar"
          format="#,##0.00"
          alignment="right"
          :allow-editing="false"
        />
        <DxColumn
          :width="150"
          data-field="TOPLAMKDVTUTAR"
          caption="KDV Toplam Tutar"
          format="#,##0.00"
          alignment="right"
          :allow-editing="false"
        />
        <DxColumn
          :width="170"
          data-field="TOPLAMKDVDAHILTUTAR"
          caption="KDV Dahil Toplam"
          format="#,##0.00"
          alignment="right"
          :allow-editing="false"
        />
        <DxColumn
          :width="110"
          data-field="PARABIRIMI"
          caption="Para Birimi"
          :allow-editing="false"
        />

        <template #masterDetailTemplate="{ data }">
          <div class="past-order-detail-wrap">
            <DxDataGrid
              :data-source="
                data && data.data && Array.isArray(data.data.SATIRLAR)
                  ? data.data.SATIRLAR
                  : []
              "
              :remote-operations="false"
              :show-borders="true"
              :show-row-lines="true"
              :show-column-headers="true"
              :word-wrap-enabled="true"
              :column-auto-width="true"
            >
              <DxEditing
                :allow-updating="false"
                :allow-adding="false"
                :allow-deleting="false"
                :allow-editing="false"
                mode="cell"
              />

              <DxColumn data-field="KOD" caption="Kod" :allow-editing="false" />
              <DxColumn data-field="AD" caption="Ad" :allow-editing="false" />
              <DxColumn
                data-field="SF_MIKTAR"
                caption="Miktar"
                format="#,##0.00"
                :allow-editing="false"
              />
              <DxColumn
                data-field="SF_SF_UNIT"
                caption="Birim"
                :allow-editing="false"
              />
              <DxColumn
                data-field="OR_FIYAT"
                caption="Birim Fiyat"
                format="#,##0.00"
                :allow-editing="false"
              />
              <DxColumn
                data-field="OR_TUTAR"
                caption="Tutar"
                format="#,##0.00"
                :allow-editing="false"
              />
              <DxColumn
                data-field="PRICEUNIT"
                caption="Para Birimi"
                :allow-editing="false"
              />
              <DxColumn
                data-field="KDV_ORANI"
                caption="KDV %"
                format="#,##0.00"
                :allow-editing="false"
              />
              <DxColumn
                data-field="KDVTUTAR"
                caption="KDV Tutar"
                format="#,##0.00"
                :allow-editing="false"
              />
              <DxColumn
                data-field="KDVDAHILTUTAR"
                caption="KDV Dahil"
                format="#,##0.00"
                :allow-editing="false"
              />
            </DxDataGrid>

            <div class="past-order-summary-box">
              <div class="past-order-summary-row">
                <span>Toplam Tutar:</span>
                <strong>
                  {{ formatMoney(data.data.TOPLAMTUTAR || 0) }}
                  {{ data.data.PARABIRIMI || "" }}
                </strong>
              </div>

              <div class="past-order-summary-row">
                <span>KDV Toplam Tutar:</span>
                <strong>
                  {{ formatMoney(data.data.TOPLAMKDVTUTAR || 0) }}
                  {{ data.data.PARABIRIMI || "" }}
                </strong>
              </div>

              <div class="past-order-summary-row">
                <span>KDV Dahil Toplam Tutar:</span>
                <strong>
                  {{ formatMoney(data.data.TOPLAMKDVDAHILTUTAR || 0) }}
                  {{ data.data.PARABIRIMI || "" }}
                </strong>
              </div>
            </div>
          </div>
        </template>

        <DxGroupPanel :visible="false" />
        <DxSearchPanel :visible="false" :highlight-case-sensitive="true" />
        <DxGrouping :auto-expand-all="false" />
        <DxPager
          :allowed-page-sizes="pageSizes"
          :show-page-size-selector="true"
        />
        <DxPaging :page-size="20" />
      </DxDataGrid>
    </vs-popup>

    <vs-popup title="Diğer İşlemler" :active.sync="showQuickActionsPopup">
      <div class="pos-quick-actions-popup">
        <vs-button
          type="filled"
          class="w-full responsive-btn pos-btn-secondary"
          icon-pack="feather"
          icon="icon-pause-circle"
          :disabled="selectedStokList.length === 0"
          @click="quickActionClick('hold')"
        >
          Siparişi Beklet
        </vs-button>

        <vs-button
          type="filled"
          class="w-full responsive-btn pos-btn-info"
          icon-pack="feather"
          icon="icon-printer"
          @click="quickActionClick('print')"
        >
          Fiş Yazdır
        </vs-button>

        <vs-button
          type="filled"
          class="w-full responsive-btn pos-btn-warning"
          icon-pack="feather"
          icon="icon-percent"
          :disabled="selectedStokList.length === 0"
          @click="quickActionClick('discount')"
        >
          İndirim / Kupon Ekle
        </vs-button>

        <vs-button
          type="filled"
          class="w-full responsive-btn pos-btn-neutral"
          icon-pack="feather"
          icon="icon-folder"
          @click="quickActionClick('heldOrders')"
        >
          Bekleyen Siparişler
        </vs-button>

        <vs-button
          type="filled"
          class="w-full responsive-btn pos-btn-neutral"
          icon-pack="feather"
          icon="icon-clock"
          @click="quickActionClick('pastOrders')"
        >
          Geçmiş Siparişler
        </vs-button>

        <vs-button
          type="filled"
          class="w-full responsive-btn pos-btn-secondary"
          icon-pack="feather"
          icon="icon-refresh-ccw"
          @click="quickActionClick('refund')"
        >
          İade Al
        </vs-button>
      </div>
    </vs-popup>

    <!-- SANAL KLAVYE -->
    <div
      v-show="keyboardVisible"
      class="virtual-keyboard-wrapper keyboard-root"
      @click.stop
    >
      <div class="virtual-keyboard-card" @click.stop>
        <div class="virtual-keyboard-header">
          <div class="virtual-keyboard-title">
            {{ keyboardTitle }}
          </div>

          <div class="virtual-keyboard-actions">
            <vs-button
              v-if="keyboardMode === 'full'"
              size="small"
              type="line"
              class="pos-btn-neutral-line"
              @click="toggleKeyboardLayout"
            >
              {{
                keyboardLayoutName === "default" ? "Büyük Harf" : "Küçük Harf"
              }}
            </vs-button>

            <vs-button
              size="small"
              type="filled"
              class="pos-btn-danger"
              @click="closeKeyboard"
            >
              Kapat
            </vs-button>
          </div>
        </div>

        <div ref="simpleKeyboard" class="simple-keyboard-host"></div>
      </div>
    </div>
  </div>
</template>

<script>
import {
  DxDataGrid,
  DxColumn,
  DxEditing,
  DxFilterRow,
  DxFilterPanel,
  DxFilterBuilderPopup,
  DxHeaderFilter,
  DxColumnFixing,
  DxGroupPanel,
  DxSearchPanel,
  DxGrouping,
  DxPager,
  DxPaging,
  DxMasterDetail,
} from "devextreme-vue/data-grid";
import Keyboard from "simple-keyboard";
import "simple-keyboard/build/css/index.css";

export default {
  name: "MagazaSatis2",
  components: {
    DxDataGrid,
    DxColumn,
    DxEditing,
    DxFilterRow,
    DxFilterPanel,
    DxFilterBuilderPopup,
    DxHeaderFilter,
    DxColumnFixing,
    DxGroupPanel,
    DxSearchPanel,
    DxGrouping,
    DxPager,
    DxPaging,
    DxMasterDetail,
  },

  data() {
    return {
      activeInput: "barcode",
      barcodeText: "",
      stokSearchText: "",
      cariSearchText: "",
      cariSearchTimeout: null,
      cariLoading: false,
      araToplamTutar: 0,
      kdvTutar: 0,
      indirimTutar: 0,
      genelToplamTutar: 0,
      paraBirmi: "₺",
      screenClass: "screen-md",
      userKasaVarMi: "",
      userDepoVarMi: "",
      depoList: [],
      kasaList: [],
      payment: {
        amountText: "",
      },

      stokList: [],
      cariList: [],
      selectedCari: {
        KOD: "",
        AD: "",
      },
      selectedStokList: [],
      paymentHistory: [],

      showCariPopup: false,
      showDiscountCouponPopup: false,
      showHoldOrdersPopup: false,
      showQuickActionsPopup: false,
      heldOrders: [],
      appliedBenefits: [],
      showPastOrdersPopup: false,
      gecmisSiparislerListesi: [],
      heldOrderStorageKey: "magaza-satis-bekleyen-siparisler",

      discountPopup: {
        mode: "discount",
        discountType: "percent",
        value: "",
        couponCode: "",
      },

      pageSizes: [10, 20, 50, 100],
      filterBuilderPopupPosition: {
        of: window,
        at: "top",
        my: "top",
        offset: { y: 10 },
      },

      productQuickFilter: "all",
      barcodeStatusText: "Hazır",
      lastScannedProduct: null,

      keyboard: null,
      keyboardVisible: false,
      keyboardInputKey: "",
      keyboardMode: "full",
      keyboardLayoutName: "default",
      keyboardLayouts: {
        full: {
          default: [
            "1 2 3 4 5 6 7 8 9 0",
            "q w e r t y u ı o p ğ ü",
            "a s d f g h j k l ş i",
            "{shift} z x c v b n m ö ç , . {bksp}",
            "{space} {enter}",
          ],
          shift: [
            "1 2 3 4 5 6 7 8 9 0",
            "Q W E R T Y U I O P Ğ Ü",
            "A S D F G H J K L Ş İ",
            "{shift} Z X C V B N M Ö Ç ; : {bksp}",
            "{space} {enter}",
          ],
        },
        numeric: {
          default: ["1 2 3", "4 5 6", "7 8 9", ", 0 {bksp}", "{enter}"],
        },
      },
    };
  },

  async created() {
    await this.sayfaAcilisKontrolleri();
    await this.bekleyenSiparisleriGetir();
    await this.stoklariGetir();
  },

  mounted() {
    this.updateScreenClass();
    window.addEventListener("resize", this.updateScreenClass);
    document.addEventListener("click", this.handleOutsideKeyboardClick, true);
  },

  beforeDestroy() {
    window.removeEventListener("resize", this.updateScreenClass);
    document.removeEventListener(
      "click",
      this.handleOutsideKeyboardClick,
      true
    );

    if (this.cariSearchTimeout) {
      clearTimeout(this.cariSearchTimeout);
      this.cariSearchTimeout = null;
    }

    if (this.keyboard && typeof this.keyboard.destroy === "function") {
      this.keyboard.destroy();
      this.keyboard = null;
    }
  },

  watch: {
    cariSearchText(val) {
      this.handleCariSearch(val);
    },

    showCariPopup(val) {
      if (!val) {
        this.cariSearchText = "";
        this.cariList = [];
        this.cariLoading = false;

        if (this.cariSearchTimeout) {
          clearTimeout(this.cariSearchTimeout);
          this.cariSearchTimeout = null;
        }
      }
    },

    showDiscountCouponPopup(val) {
      if (!val) {
        if (
          this.keyboardInputKey === "discountValue" ||
          this.keyboardInputKey === "couponCode"
        ) {
          this.closeKeyboard();
        }
      }
    },
  },

  computed: {
    currentPaymentValue() {
      return this.payment.amountText || "";
    },

    filteredStokList() {
      const text = (this.stokSearchText || "").toLowerCase().trim();

      let list = Array.isArray(this.stokList) ? [...this.stokList] : [];

      if (this.productQuickFilter === "stock") {
        list = list.filter((x) => Number(this.getAvailableStock(x) || 0) > 0);
      } else if (this.productQuickFilter === "favorite") {
        list = list.filter(
          (x) =>
            x.FAVORI === 1 ||
            x.FAVORI === true ||
            x.ISFAVORITE === 1 ||
            x.ISFAVORITE === true
        );
      } else if (this.productQuickFilter === "popular") {
        list = list.filter(
          (x) =>
            Number(x.SATIS_ADEDI || 0) > 0 ||
            Number(x.POPULARITY || 0) > 0 ||
            x.COKSATILAN === 1 ||
            x.COKSATILAN === true
        );
      }

      if (text) {
        list = list.filter((x) => {
          const ad = (x.AD || "").toLowerCase();
          const serino = (x.SERINO || "").toLowerCase();
          const kod = (x.KOD || "").toLowerCase();
          return (
            ad.includes(text) || serino.includes(text) || kod.includes(text)
          );
        });
      }

      return list.map((x) => ({
        ...x,
        KALANSTOK: this.getAvailableStock(x),
      }));
    },

    filteredCariList() {
      return this.cariList;
    },

    cariMinCharReached() {
      return (this.cariSearchText || "").trim().length > 3;
    },

    toplamOdenenTutar() {
      return this.paymentHistory.reduce(
        (sum, p) => sum + Number(p.amount || 0),
        0
      );
    },

    kalanOdemeTutar() {
      return Math.max(
        this.roundMoney(this.genelToplamTutar - this.toplamOdenenTutar),
        0
      );
    },

    siparisiTamamlaAktifMi() {
      if (this.genelToplamTutar <= 0) return false;
      return (
        this.roundMoney(this.kalanOdemeTutar) === 0 &&
        this.paymentHistory.length > 0
      );
    },

    paymentInputPlaceholder() {
      return "Tutar girin";
    },

    totalCartLineCount() {
      return this.selectedStokList.length;
    },

    totalCartQty() {
      return this.selectedStokList.reduce(
        (sum, item) => sum + Number(item.YENIMIKTAR || 0),
        0
      );
    },

    barcodeStatusClass() {
      if (this.barcodeStatusText === "Hazır") return "is-ready";
      if (this.barcodeStatusText === "Bulunamadı") return "is-error";
      if (this.barcodeStatusText === "Eklendi") return "is-success";
      return "is-ready";
    },

    keyboardTitle() {
      const map = {
        barcode: "Barkod Girişi",
        payment: "Ödeme Tutarı",
        stokSearchText: "Ürün Arama",
        cariSearchText: "Cari Arama",
        discountValue: "İndirim Tutarı",
        couponCode: "Kupon Kodu",
      };

      return map[this.keyboardInputKey] || "Klavye";
    },
  },

  methods: {
    updateScreenClass() {
      const w = window.innerWidth;
      const h = window.innerHeight;

      if (w <= 1100 || h <= 800) {
        this.screenClass = "screen-sm";
      } else if (w >= 1920 || h >= 1080) {
        this.screenClass = "screen-xl";
      } else {
        this.screenClass = "screen-md";
      }
    },

    aktifInputDegistir(value) {
      this.activeInput = value;
    },

    handleOutsideKeyboardClick(e) {
      if (!this.keyboardVisible) return;

      const target = e.target;
      if (!target) return;

      const clickedInsideKeyboard =
        target.closest && target.closest(".keyboard-root");
      const clickedKeyboardInput =
        target.closest && target.closest(".keyboard-input");
      const clickedSimpleKeyboardButton =
        target.closest && target.closest(".hg-button");

      if (
        clickedInsideKeyboard ||
        clickedKeyboardInput ||
        clickedSimpleKeyboardButton
      ) {
        return;
      }

      this.closeKeyboard();
    },

    getKeyboardModeByInput(inputKey) {
      const numericInputs = ["payment", "discountValue"];
      return numericInputs.includes(inputKey) ? "numeric" : "full";
    },

    getInputValueByKey(inputKey) {
      if (inputKey === "barcode") return this.barcodeText || "";
      if (inputKey === "payment") return this.payment.amountText || "";
      if (inputKey === "stokSearchText") return this.stokSearchText || "";
      if (inputKey === "cariSearchText") return this.cariSearchText || "";
      if (inputKey === "discountValue") return this.discountPopup.value || "";
      if (inputKey === "couponCode") return this.discountPopup.couponCode || "";
      return "";
    },

    setInputValueByKey(inputKey, value) {
      if (inputKey === "barcode") {
        this.barcodeText = value;
        return;
      }

      if (inputKey === "payment") {
        this.odemeInputTextChange(value);
        return;
      }

      if (inputKey === "stokSearchText") {
        this.stokSearchText = value;
        return;
      }

      if (inputKey === "cariSearchText") {
        this.cariSearchText = value;
        return;
      }

      if (inputKey === "discountValue") {
        this.discountPopup.value = this.numericInputNormalize(value);
        return;
      }

      if (inputKey === "couponCode") {
        this.discountPopup.couponCode = value;
      }
    },

    numericInputNormalize(value) {
      let text = value == null ? "" : String(value);
      text = text.replace(/[^0-9,]/g, "");

      const commaCount = (text.match(/,/g) || []).length;
      if (commaCount > 1) {
        const firstCommaIndex = text.indexOf(",");
        text =
          text.substring(0, firstCommaIndex + 1) +
          text.substring(firstCommaIndex + 1).replace(/,/g, "");
      }

      return text;
    },

    onNativeInputChange(inputKey, val) {
      let value = val == null ? "" : String(val);

      if (this.getKeyboardModeByInput(inputKey) === "numeric") {
        value = this.numericInputNormalize(value);
      }

      this.setInputValueByKey(inputKey, value);

      if (this.keyboard) {
        this.keyboard.setInput(this.getInputValueByKey(inputKey));
      }
    },

    openKeyboardFor(inputKey) {
      this.keyboardInputKey = inputKey;
      this.keyboardMode = this.getKeyboardModeByInput(inputKey);
      this.keyboardLayoutName = "default";
      this.keyboardVisible = true;

      if (inputKey === "barcode") {
        this.aktifInputDegistir("barcode");
      } else if (inputKey === "payment") {
        this.aktifInputDegistir("payment");
      }

      this.initKeyboard();
    },

    closeKeyboard() {
      this.keyboardVisible = false;
      this.keyboardInputKey = "";
      this.keyboardMode = "full";
      this.keyboardLayoutName = "default";

      if (this.keyboard && typeof this.keyboard.destroy === "function") {
        this.keyboard.destroy();
      }

      this.keyboard = null;
    },

    toggleKeyboardLayout() {
      if (this.keyboardMode !== "full" || !this.keyboard) return;

      this.keyboardLayoutName =
        this.keyboardLayoutName === "default" ? "shift" : "default";

      this.keyboard.setOptions({
        layoutName: this.keyboardLayoutName,
      });
    },

    initKeyboard() {
      const currentLayout =
        this.keyboardMode === "numeric"
          ? this.keyboardLayouts.numeric
          : this.keyboardLayouts.full;

      if (this.keyboard && typeof this.keyboard.destroy === "function") {
        this.keyboard.destroy();
        this.keyboard = null;
      }

      this.$nextTick(() => {
        if (!this.$refs.simpleKeyboard) return;

        this.keyboard = new Keyboard(this.$refs.simpleKeyboard, {
          layout: currentLayout,
          layoutName: this.keyboardLayoutName,
          display: {
            "{bksp}": "Sil",
            "{enter}": "Tamam",
            "{shift}": "⇧",
            "{space}": "Boşluk",
          },
          buttonTheme: [
            {
              class: "hg-special-btn",
              buttons: "{bksp} {enter} {shift}",
            },
          ],
          onChange: this.onKeyboardChange,
          onKeyPress: this.onKeyboardKeyPress,
        });

        this.keyboard.setInput(this.getInputValueByKey(this.keyboardInputKey));
      });
    },

    onKeyboardChange(input) {
      if (!this.keyboardInputKey) return;

      const value =
        this.keyboardMode === "numeric"
          ? this.numericInputNormalize(input)
          : input;

      this.setInputValueByKey(this.keyboardInputKey, value);

      if (
        this.keyboard &&
        this.keyboard.getInput() !==
          this.getInputValueByKey(this.keyboardInputKey)
      ) {
        this.keyboard.setInput(this.getInputValueByKey(this.keyboardInputKey));
      }
    },

    onKeyboardKeyPress(button) {
      if (button === "{enter}") {
        if (this.keyboardInputKey === "barcode") {
          this.barkodEnter();
        } else {
          this.closeKeyboard();
        }
      }

      if (button === "{shift}" && this.keyboardMode === "full") {
        this.toggleKeyboardLayout();
      }
    },

    openCariPopup() {
      this.showCariPopup = true;
      this.cariSearchText = "";
      this.cariList = [];
      this.cariLoading = false;
    },

    cariTemizle() {
      this.selectedCari = {
        KOD: "",
        AD: "",
      };
    },

    handleCariSearch(val) {
      const text = (val || "").trim();

      if (this.cariSearchTimeout) {
        clearTimeout(this.cariSearchTimeout);
        this.cariSearchTimeout = null;
      }

      if (text.length <= 3) {
        this.cariList = [];
        this.cariLoading = false;
        return;
      }

      this.cariSearchTimeout = setTimeout(() => {
        this.carileriGetir(text);
      }, 400);
    },

    cariSec(cari) {
      this.selectedCari = {
        KOD: cari.KOD || "",
        AD: cari.AD || "",
      };

      this.showCariPopup = false;
      this.cariSearchText = "";
      this.cariList = [];
      this.closeKeyboard();
    },

    roundMoney(value) {
      return Number(Number(value || 0).toFixed(2));
    },

    normalizeMoney(value) {
      if (value == null || value === "") return 0;
      return this.roundMoney(
        Number(String(value).replace(/\./g, "").replace(",", "."))
      );
    },

    formatMoney(value) {
      return this.roundMoney(value).toFixed(2);
    },

    formatInputMoney(value) {
      return this.formatMoney(value).replace(".", ",");
    },

    getCartQtyByProductCode(productCode) {
      return this.selectedStokList
        .filter((x) => x.KOD === productCode)
        .reduce((sum, item) => sum + Number(item.YENIMIKTAR || 0), 0);
    },

    getAvailableStock(stockItem) {
      const originalStock = Number(
        stockItem.ORIGINALSTOK != null
          ? stockItem.ORIGINALSTOK
          : stockItem.STOKMIKTAR || 0
      );
      const cartQty = this.getCartQtyByProductCode(stockItem.KOD);
      return Math.max(this.roundMoney(originalStock - cartQty), 0);
    },

    getHedefOdemeTuru() {
      if (
        !Array.isArray(this.paymentHistory) ||
        this.paymentHistory.length === 0
      ) {
        return "";
      }

      if (this.paymentHistory.length === 1) {
        const firstMethod = (this.paymentHistory[0].method || "").toLowerCase();
        return firstMethod.includes("nakit") ? "N" : "D";
      }

      return "D";
    },

    resetPaymentArea() {
      this.payment.amountText = "";
      this.paymentHistory = [];
      this.activeInput = "barcode";
    },

    resetDiscountPopup() {
      this.discountPopup = {
        mode: "discount",
        discountType: "percent",
        value: "",
        couponCode: "",
      };
    },

    resetAllPage() {
      this.barcodeText = "";
      this.stokSearchText = "";
      this.cariSearchText = "";
      this.cariList = [];
      this.selectedCari = {
        KOD: "",
        AD: "",
      };
      this.araToplamTutar = 0;
      this.kdvTutar = 0;
      this.indirimTutar = 0;
      this.genelToplamTutar = 0;
      this.selectedStokList = [];
      this.appliedBenefits = [];
      this.lastScannedProduct = null;
      this.barcodeStatusText = "Hazır";
      this.resetPaymentArea();
      this.resetDiscountPopup();
      this.closeKeyboard();
    },

    kalanTutariInputaYaz() {
      this.payment.amountText = this.formatInputMoney(this.kalanOdemeTutar);
      this.openKeyboardFor("payment");
    },

    odemeInputTextChange(val) {
      this.payment.amountText = this.numericInputNormalize(val);
    },

    async barkodEnter() {
      const barkod = (this.barcodeText || "").trim();

      if (!barkod) {
        this.$vs.notify({
          title: "Uyarı",
          text: "Lütfen barkod giriniz.",
          color: "warning",
          position: "top-center",
        });
        return;
      }

      const kriterler = {
        queryKey: "MagazaSatis2BarkodCikis",
        metin1: barkod,
        metin2: this.depoList[0] ? this.depoList[0].AMBARKODU || "" : "",
      };

      try {
        const response = await this.$http.post(
          "v1/Dynamic/GetQueryReplaceData",
          kriterler
        );

        const satirlar = JSON.parse(response.data.data.dataJson || "[]");

        if (!Array.isArray(satirlar) || satirlar.length === 0) {
          this.barcodeStatusText = "Bulunamadı";
          this.$vs.notify({
            title: "Uyarı",
            text: "Barkoda ait ürün bulunamadı.",
            color: "warning",
            position: "top-center",
          });
          return;
        }

        satirlar.forEach((stok) => {
          this.sepeteUrunEkle(stok, true);
        });

        this.barcodeText = "";
        this.barcodeStatusText = "Eklendi";

        if (this.keyboard) {
          this.keyboard.setInput("");
        }
      } catch (error) {
        this.barcodeStatusText = "Bulunamadı";
        this.$vs.notify({
          title: "Hata",
          text: "Ürün bilgisi alınamadı.",
          color: "danger",
          position: "top-center",
        });
      }
    },

    odemeEkle(method) {
      const amount = this.normalizeMoney(this.payment.amountText);

      if (!amount || amount <= 0) {
        this.$vs.notify({
          title: "Hata",
          text: "Geçerli bir tutar giriniz.",
          color: "danger",
          position: "top-center",
        });
        return;
      }

      if (amount > this.roundMoney(this.kalanOdemeTutar)) {
        this.$vs.notify({
          title: "Uyarı",
          text: "Kalan tutardan fazla ödeme ekleyemezsiniz.",
          color: "warning",
          position: "top-center",
        });
        return;
      }

      let methodLabel = "";
      if (method === "cash") methodLabel = "Nakit";
      if (method === "card") methodLabel = "Kart";
      if (method === "transfer") methodLabel = "Havale/EFT";

      if (!methodLabel) return;

      this.paymentHistory.push({
        method: methodLabel,
        amount: this.roundMoney(amount),
      });

      this.payment.amountText = "";

      if (this.keyboard && this.keyboardInputKey === "payment") {
        this.keyboard.setInput("");
      }

      if (this.roundMoney(this.kalanOdemeTutar) === 0) {
        this.$vs.notify({
          title: "Bilgi",
          text: "Tüm ödeme alındı. Sipariş tamamlanabilir.",
          color: "success",
          position: "top-center",
        });
      } else {
        this.$vs.notify({
          title: "Başarılı",
          text: `${methodLabel} ödemesi eklendi.`,
          color: "success",
          position: "top-center",
        });
      }
    },

    sepeteUrunEkle(stockItem, isBarcodeFlow = false) {
      if (!this.kontrollerSepeteEklemeIcinUygunMu()) {
        var mesaj = "";

        if (!this.userKasaVarMi && !this.userDepoVarMi) {
          mesaj =
            "Kullanıcıya kasa ve depo tanımı yapılmadığı için sepete ekleme yapılamaz.";
        } else if (!this.userKasaVarMi) {
          mesaj =
            "Kullanıcıya kasa tanımı yapılmadığı için sepete ekleme yapılamaz.";
        } else if (!this.userDepoVarMi) {
          mesaj =
            "Kullanıcıya depo tanımı yapılmadığı için sepete ekleme yapılamaz.";
        }

        this.$vs.notify({
          title: "Uyarı",
          text: mesaj,
          color: "warning",
          position: "top-center",
        });
        return;
      }

      if (!stockItem || Number(this.getAvailableStock(stockItem) || 0) <= 0) {
        this.$vs.notify({
          title: "Uyarı",
          text: "Ürün stokta yok.",
          color: "danger",
          position: "top-center",
        });
        return;
      }

      const existingIndex = this.selectedStokList.findIndex(
        (x) => x.KOD === stockItem.KOD
      );

      if (existingIndex > -1) {
        const existing = this.selectedStokList[existingIndex];
        const currentQty = Number(existing.YENIMIKTAR || 0);
        const maxQty = Number(
          existing.ORIGINALSTOK || existing.STOKMIKTAR || 0
        );

        if (currentQty + 1 > maxQty) {
          this.$vs.notify({
            title: "Uyarı",
            text: "Stok miktarından fazla ekleyemezsiniz",
            color: "warning",
            position: "top-center",
          });
          return;
        }

        existing.YENIMIKTAR = currentQty + 1;
        existing.TOPLAMTUTAR =
          existing.YENIMIKTAR * Number(existing.SATISFIYAT || 0);

        this.selectedStokList.splice(existingIndex, 1);
        this.selectedStokList.unshift(existing);

        this.lastScannedProduct = {
          ...existing,
        };
      } else {
        const newItem = {
          ...stockItem,
          ORIGINALSTOK: Number(
            stockItem.ORIGINALSTOK != null
              ? stockItem.ORIGINALSTOK
              : stockItem.STOKMIKTAR || 0
          ),
          YENIMIKTAR: 1,
          ID: 1,
          TOPLAMTUTAR: 1 * Number(stockItem.SATISFIYAT || 0),
        };

        this.selectedStokList.unshift(newItem);
        this.lastScannedProduct = {
          ...newItem,
        };
      }

      this.listeyiSirala();

      if (isBarcodeFlow) {
        this.barcodeStatusText = "Eklendi";
      }

      this.hesaplaTutarlar();
    },

    miktarArtir(index) {
      const item = this.selectedStokList[index];
      if (!item) return;

      const mevcutMiktar = Number(item.YENIMIKTAR || 0);
      const stokMiktar = Number(item.ORIGINALSTOK || item.STOKMIKTAR || 0);

      if (mevcutMiktar >= stokMiktar) {
        this.$vs.notify({
          title: "Hata",
          text: "Stok miktarından fazla ürün eklemesi yapamazsınız.",
          color: "danger",
          position: "top-center",
        });
        return;
      }

      item.YENIMIKTAR = mevcutMiktar + 1;
      item.TOPLAMTUTAR = item.YENIMIKTAR * Number(item.SATISFIYAT || 0);
      this.lastScannedProduct = { ...item };
      this.hesaplaTutarlar();
    },

    miktarAzalt(index) {
      const item = this.selectedStokList[index];
      if (!item) return;

      const yeniMiktar = Number(item.YENIMIKTAR || 0);

      if (yeniMiktar <= 1) {
        this.satirSil(index);
        return;
      }

      item.YENIMIKTAR = yeniMiktar - 1;
      item.TOPLAMTUTAR = item.YENIMIKTAR * Number(item.SATISFIYAT || 0);
      this.hesaplaTutarlar();
    },

    satirSil(index) {
      this.selectedStokList.splice(index, 1);
      this.listeyiSirala();
      this.hesaplaTutarlar();
    },

    sepetiTemizle() {
      if (this.selectedStokList.length === 0) return;

      this.resetAllPage();

      this.$vs.notify({
        title: "Bilgi",
        text: "Sepet temizlendi.",
        color: "primary",
        position: "top-center",
      });
    },

    listeyiSirala() {
      this.selectedStokList = this.selectedStokList.map((item, index) => ({
        ...item,
        ID: index + 1,
      }));
    },

    faydalariToplamla() {
      return this.roundMoney(
        this.appliedBenefits.reduce(
          (sum, item) => sum + Number(item.amount || 0),
          0
        )
      );
    },

    hesaplaTutarlar() {
      let araToplam = 0;

      this.selectedStokList.forEach((item) => {
        const miktar = Number(item.YENIMIKTAR || 0);
        const fiyat = Number(item.SATISFIYAT || 0);
        const toplam = miktar * fiyat;

        item.TOPLAMTUTAR = toplam;
        araToplam += toplam;
      });

      this.araToplamTutar = this.roundMoney(araToplam);

      const maxDiscountBase = this.araToplamTutar;
      let totalBenefit = this.faydalariToplamla();

      if (totalBenefit > maxDiscountBase) {
        totalBenefit = maxDiscountBase;
      }

      this.indirimTutar = this.roundMoney(totalBenefit);

      const netAraToplam = Math.max(
        this.roundMoney(this.araToplamTutar - this.indirimTutar),
        0
      );

      this.kdvTutar = this.roundMoney(netAraToplam * 0.01);
      this.genelToplamTutar = this.roundMoney(netAraToplam + this.kdvTutar);

      this.resetPaymentArea();

      if (this.genelToplamTutar <= 0) {
        this.resetPaymentArea();
      }
    },

    paymentChipClass(method) {
      const m = (method || "").toLowerCase();

      if (m.includes("nakit")) return "is-cash";
      if (m.includes("kart")) return "is-card";
      if (m.includes("havale")) return "is-transfer";
      return "is-default";
    },

    odemeGecmisiSatirSil(index) {
      this.paymentHistory.splice(index, 1);

      this.$vs.notify({
        title: "Bilgi",
        text: "Ödeme satırı kaldırıldı.",
        color: "primary",
        position: "top-center",
      });
    },

    uygulananAvantajSil(index) {
      this.appliedBenefits.splice(index, 1);
      this.hesaplaTutarlar();

      this.$vs.notify({
        title: "Bilgi",
        text: "İndirim/kupon kaldırıldı.",
        color: "primary",
        position: "top-center",
      });
    },

    indirimVeyaKuponUygula() {
      if (this.selectedStokList.length === 0) {
        this.$vs.notify({
          title: "Uyarı",
          text: "Önce sepete ürün eklemelisiniz.",
          color: "warning",
          position: "top-center",
        });
        return;
      }

      if (this.discountPopup.mode === "discount") {
        const rawValue = this.normalizeMoney(this.discountPopup.value);

        if (!rawValue || rawValue <= 0) {
          this.$vs.notify({
            title: "Hata",
            text: "Geçerli bir indirim değeri giriniz.",
            color: "danger",
            position: "top-center",
          });
          return;
        }

        let discountAmount = 0;
        let label = "";

        if (this.discountPopup.discountType === "percent") {
          if (rawValue > 100) {
            this.$vs.notify({
              title: "Uyarı",
              text: "Yüzde indirim 100'den büyük olamaz.",
              color: "warning",
              position: "top-center",
            });
            return;
          }

          discountAmount = this.roundMoney(
            this.araToplamTutar * (rawValue / 100)
          );
          label = `%${rawValue} indirim`;
        } else {
          if (rawValue > this.araToplamTutar) {
            this.$vs.notify({
              title: "Uyarı",
              text: "İndirim tutarı ara toplamdan büyük olamaz.",
              color: "warning",
              position: "top-center",
            });
            return;
          }

          discountAmount = this.roundMoney(rawValue);
          label = `${this.formatMoney(rawValue)} ${this.paraBirmi} indirim`;
        }

        this.appliedBenefits.push({
          type: "discount",
          label,
          amount: discountAmount,
          meta: {
            discountType: this.discountPopup.discountType,
            value: rawValue,
          },
        });

        this.hesaplaTutarlar();
        this.showDiscountCouponPopup = false;
        this.resetDiscountPopup();
        this.closeKeyboard();

        this.$vs.notify({
          title: "Başarılı",
          text: "İndirim uygulandı.",
          color: "success",
          position: "top-center",
        });
        return;
      }

      if (this.discountPopup.mode === "coupon") {
        const code = (this.discountPopup.couponCode || "").trim().toUpperCase();

        if (!code) {
          this.$vs.notify({
            title: "Hata",
            text: "Kupon kodu giriniz.",
            color: "danger",
            position: "top-center",
          });
          return;
        }

        if (code !== "KUPON10TEST") {
          this.$vs.notify({
            title: "Hata",
            text: "Kupon kodu geçersiz.",
            color: "danger",
            position: "top-center",
          });
          return;
        }

        const alreadyExists = this.appliedBenefits.some(
          (x) => x.type === "coupon" && x.meta && x.meta.code === code
        );

        if (alreadyExists) {
          this.$vs.notify({
            title: "Uyarı",
            text: "Bu kupon zaten uygulandı.",
            color: "warning",
            position: "top-center",
          });
          return;
        }

        const discountAmount = this.roundMoney(this.araToplamTutar * 0.1);

        this.appliedBenefits.push({
          type: "coupon",
          label: `${code} - %10 kupon`,
          amount: discountAmount,
          meta: {
            code,
            couponType: "percent",
            couponValue: 10,
          },
        });

        this.hesaplaTutarlar();
        this.showDiscountCouponPopup = false;
        this.resetDiscountPopup();
        this.closeKeyboard();

        this.$vs.notify({
          title: "Başarılı",
          text: "Kupon uygulandı.",
          color: "success",
          position: "top-center",
        });
      }
    },

    quickActionClick(action) {
      this.showQuickActionsPopup = false;

      if (action === "hold") {
        this.siparisiBeklet();
        return;
      }

      if (action === "print") {
        this.odemeFisYazdir();
        return;
      }

      if (action === "discount") {
        this.showDiscountCouponPopup = true;
        return;
      }

      if (action === "heldOrders") {
        this.bekleyenSiparisleriAc();
        return;
      }

      if (action === "pastOrders") {
        this.gecmisSiparisleriAc();
        return;
      }

      if (action === "refund") {
        this.odemeIade();
      }
    },

    siparisBaslikOlustur(listLength, now) {
      const saat = `${String(now.getHours()).padStart(2, "0")}:${String(
        now.getMinutes()
      ).padStart(2, "0")}`;

      if (this.selectedCari && this.selectedCari.AD) {
        return `${this.selectedCari.AD} - ${this.selectedStokList.length} Kalem`;
      }

      return `Perakende Satış - ${saat}`;
    },

    siparisiBeklet() {
      if (this.selectedStokList.length === 0) {
        this.$vs.notify({
          title: "Uyarı",
          text: "Bekletmek için sepette ürün olmalıdır.",
          color: "warning",
          position: "top-center",
        });
        return;
      }

      const list = this.getHeldOrdersFromStorage();
      const now = new Date();

      const newOrder = {
        id: "HOLD_" + now.getTime(),
        name: this.siparisBaslikOlustur(list.length, now),
        createdAt: now.toISOString(),
        createdAtText: this.formatDateTime(now),
        barcodeText: this.barcodeText,
        stokSearchText: this.stokSearchText,
        selectedCari: JSON.parse(JSON.stringify(this.selectedCari)),
        araToplamTutar: this.araToplamTutar,
        kdvTutar: this.kdvTutar,
        indirimTutar: this.indirimTutar,
        genelToplamTutar: this.genelToplamTutar,
        paraBirmi: this.paraBirmi,
        payment: JSON.parse(JSON.stringify(this.payment)),
        selectedStokList: JSON.parse(JSON.stringify(this.selectedStokList)),
        paymentHistory: JSON.parse(JSON.stringify(this.paymentHistory)),
        appliedBenefits: JSON.parse(JSON.stringify(this.appliedBenefits)),
      };

      list.unshift(newOrder);
      localStorage.setItem(this.heldOrderStorageKey, JSON.stringify(list));
      this.bekleyenSiparisleriGetir();
      this.resetAllPage();

      this.$vs.notify({
        title: "Başarılı",
        text: "Sipariş beklemeye alındı.",
        color: "success",
        position: "top-center",
      });
    },

    bekleyenSiparisleriAc() {
      this.bekleyenSiparisleriGetir();
      this.showHoldOrdersPopup = true;
    },

    bekleyenSiparisleriGetir() {
      this.heldOrders = this.getHeldOrdersFromStorage();
    },

    getHeldOrdersFromStorage() {
      try {
        const raw = localStorage.getItem(this.heldOrderStorageKey);
        const parsed = raw ? JSON.parse(raw) : [];
        return Array.isArray(parsed) ? parsed : [];
      } catch (error) {
        return [];
      }
    },

    bekleyenSiparisYukle(orderId) {
      const list = this.getHeldOrdersFromStorage();
      const selectedOrder = list.find((x) => x.id === orderId);

      if (!selectedOrder) {
        this.$vs.notify({
          title: "Hata",
          text: "Bekleyen sipariş bulunamadı.",
          color: "danger",
          position: "top-center",
        });
        return;
      }

      this.barcodeText = selectedOrder.barcodeText || "";
      this.stokSearchText = selectedOrder.stokSearchText || "";
      this.selectedCari = JSON.parse(
        JSON.stringify(
          selectedOrder.selectedCari || {
            KOD: "",
            AD: "",
          }
        )
      );
      this.araToplamTutar = Number(selectedOrder.araToplamTutar || 0);
      this.kdvTutar = Number(selectedOrder.kdvTutar || 0);
      this.indirimTutar = Number(selectedOrder.indirimTutar || 0);
      this.genelToplamTutar = Number(selectedOrder.genelToplamTutar || 0);
      this.paraBirmi = selectedOrder.paraBirmi || "₺";

      this.payment = JSON.parse(
        JSON.stringify(
          selectedOrder.payment || {
            amountText: "",
          }
        )
      );

      this.selectedStokList = JSON.parse(
        JSON.stringify(selectedOrder.selectedStokList || [])
      );

      this.paymentHistory = JSON.parse(
        JSON.stringify(selectedOrder.paymentHistory || [])
      );

      this.appliedBenefits = JSON.parse(
        JSON.stringify(selectedOrder.appliedBenefits || [])
      );

      this.listeyiSirala();
      this.showHoldOrdersPopup = false;
      this.closeKeyboard();

      this.$vs.notify({
        title: "Başarılı",
        text: "Bekleyen sipariş yüklendi.",
        color: "success",
        position: "top-center",
      });
    },

    bekleyenSiparisSil(orderId) {
      let list = this.getHeldOrdersFromStorage();
      list = list.filter((x) => x.id !== orderId);

      localStorage.setItem(this.heldOrderStorageKey, JSON.stringify(list));
      this.bekleyenSiparisleriGetir();

      this.$vs.notify({
        title: "Bilgi",
        text: "Bekleyen sipariş silindi.",
        color: "primary",
        position: "top-center",
      });
    },

    formatDateTime(date) {
      const d = new Date(date);
      const day = String(d.getDate()).padStart(2, "0");
      const month = String(d.getMonth() + 1).padStart(2, "0");
      const year = d.getFullYear();
      const hour = String(d.getHours()).padStart(2, "0");
      const minute = String(d.getMinutes()).padStart(2, "0");

      return `${day}.${month}.${year} ${hour}:${minute}`;
    },

    async stoklariGetir() {
      const kriterler = {
        queryKey: "MagazaSatis2Stoklar",
        metin1: this.depoList[0] ? this.depoList[0].AMBARKODU || "" : "",
      };

      await this.$http
        .post("v1/Dynamic/GetQueryReplaceData", kriterler)
        .then((response) => {
          const satirlar = JSON.parse(response.data.data.dataJson || "[]");
          this.stokList = satirlar;
        });
    },

    async carileriGetir(searchText) {
      const aramaMetni = (searchText || "").trim();

      if (aramaMetni.length <= 3) {
        this.cariList = [];
        return;
      }

      this.cariLoading = true;

      try {
        const kriterler = {
          queryKey: "MagazaSatis2Cariler",
          search: aramaMetni,
        };

        const response = await this.$http.post(
          "v1/Dynamic/GetQueryReplaceData",
          kriterler
        );

        const satirlar = JSON.parse(response.data.data.dataJson || "[]");
        this.cariList = Array.isArray(satirlar) ? satirlar : [];
      } catch (error) {
        this.cariList = [];
        this.$vs.notify({
          title: "Hata",
          text: "Cari listesi alınamadı.",
          color: "danger",
          position: "top-center",
        });
      } finally {
        this.cariLoading = false;
      }
    },

    async siparisiTamamla() {
      if (!this.siparisiTamamlaAktifMi) {
        this.$vs.notify({
          title: "Uyarı",
          text: "Sipariş tamamlanmadan önce ödeme işlemlerini bitirmelisiniz.",
          color: "warning",
          position: "top-center",
        });
        return;
      }

      const hedefOdemeTuru = this.getHedefOdemeTuru();

      if (!hedefOdemeTuru) {
        this.$vs.notify({
          title: "Uyarı",
          text: "Lütfen en az bir ödeme satırı ekleyiniz.",
          color: "warning",
          position: "top-center",
        });
        return;
      }

      const uygunKasa = (this.kasaList || []).find(
        (k) => (k.ODEMETURU || "").toString().trim() === hedefOdemeTuru
      );

      if (!uygunKasa) {
        this.$vs.notify({
          title: "Uyarı",
          text:
            hedefOdemeTuru === "N"
              ? "Seçilen ödeme türü için nakit kasa tanımlı değil."
              : "Seçilen ödeme türü için döviz/kart kasası tanımlı değil.",
          color: "warning",
          position: "top-center",
        });
        return;
      }

      var sendModel = {
        EVRAKNO: "",
        CARIKODU: (this.selectedCari && this.selectedCari.KOD) || "",
        DEPOKODU: (this.depoList[0] && this.depoList[0].AMBARKODU) || "",
        KASAKODU: uygunKasa.KOD || "",
        DATA: this.selectedStokList || [],
      };

      this.$vs.loading();

      var jsonconvert = JSON.stringify(sendModel);
      var request = {
        FunctionName: "d7kRun",
        MacroName: "D7KSUP007",
        JsonParams: jsonconvert,
        MacroKey: "MagazaSatis2SatisSiparisOlustur",
      };

      await this.$http
        .post("Com/RunMacroWithAuth", request)
        .then(async (response0) => {
          var response = JSON.parse(response0.data.data);

          if (response.result == true) {
            this.$vs.notify({
              title: "Başarılı",
              text: "İşlem Başarılı.",
              color: "success",
              position: "top-center",
            });

            this.resetAllPage();
            await this.stoklariGetir();
            this.$vs.loading.close();
          } else {
            this.$vs.loading.close();
            this.$vs.notify({
              title: "Hata",
              text:
                "İşlem Hatalı Lütfen Tekrar Deneyiniz !! " + response.message,
              color: "danger",
              position: "top-center",
            });
            return;
          }
        })
        .catch((response) => {
          this.$vs.loading.close();
          this.$vs.notify({
            title: "Hata",
            text: "İşlem Hatalı Lütfen Tekrar Deneyiniz ! " + response.message,
            color: "danger",
            position: "top-center",
          });
        });
    },

    async odemeIptal() {
      this.resetAllPage();

      this.$vs.notify({
        title: "Bilgi",
        text: "Tüm sayfa temizlendi.",
        color: "primary",
        position: "top-center",
      });
    },

    async odemeIade() {
      this.$vs.notify({
        title: "Bilgi",
        text: "İade Al metodu çalıştı. (Simülasyon)",
        color: "warning",
        position: "top-center",
      });
    },

    async odemeFisYazdir() {
      this.$vs.notify({
        title: "Bilgi",
        text: "Fiş Yazdır metodu çalıştı. (Simülasyon)",
        color: "primary",
        position: "top-center",
      });
    },

    async sayfaAcilisKontrolleri() {
      await Promise.all([this.depoTanimlimiKontrol(), this.kasaVarmiKontrol()]);
    },

    async kasaVarmiKontrol() {
      try {
        var userData = JSON.parse(localStorage.getItem("UserData"));

        const kriterler = {
          queryKey: "KasaTanimlimiKontrol",
          metin1: userData ? userData.email || "" : "",
        };

        const response = await this.$http.post(
          "v1/Dynamic/GetQueryReplaceData",
          kriterler
        );

        const satirlar = JSON.parse(response.data.data.dataJson || "[]");

        if (Array.isArray(satirlar) && satirlar.length > 0) {
          this.userKasaVarMi = true;
          this.kasaList = satirlar;
        } else {
          this.userKasaVarMi = false;
          this.kasaList = [];
        }
      } catch (error) {
        this.userKasaVarMi = false;
        this.kasaList = [];
      }
    },

    async depoTanimlimiKontrol() {
      try {
        var userData = JSON.parse(localStorage.getItem("UserData"));

        const kriterler = {
          queryKey: "DepoTanimlimiKontrol",
          metin1: userData ? userData.email || "" : "",
        };

        const response = await this.$http.post(
          "v1/Dynamic/GetQueryReplaceData",
          kriterler
        );

        const satirlar = JSON.parse(response.data.data.dataJson || "[]");

        if (Array.isArray(satirlar) && satirlar.length > 0) {
          this.userDepoVarMi = true;
          this.depoList = satirlar;
        } else {
          this.userDepoVarMi = false;
          this.depoList = [];
        }
      } catch (error) {
        this.userDepoVarMi = false;
        this.depoList = [];
      }
    },

    kontrollerSepeteEklemeIcinUygunMu() {
      return this.userKasaVarMi && this.userDepoVarMi;
    },

    async gecmisSiparisleriAc() {
      this.showPastOrdersPopup = true;
      this.gecmisSiparislerListesi = [];

      try {
        this.$vs.loading();

        const kriterler = {
          queryKey: "MagazaSatis2GecmisSiparisler",
        };

        const response = await this.$http.post(
          "v1/Dynamic/GetQueryReplaceData",
          kriterler
        );

        const satirlar = JSON.parse(response.data.data.dataJson || "[]");

        this.gecmisSiparislerListesi = Array.isArray(satirlar)
          ? satirlar.map((item, index) => {
              let parsedSatirlar = [];

              try {
                parsedSatirlar = JSON.parse(item.SATIRLAR || "[]");
              } catch (e) {
                parsedSatirlar = [];
              }

              return {
                ...item,
                ID: index + 1,
                SATIRLAR: parsedSatirlar,
              };
            })
          : [];
      } catch (error) {
        this.gecmisSiparislerListesi = [];

        this.$vs.notify({
          title: "Hata",
          text: "Geçmiş siparişler alınamadı.",
          color: "danger",
          position: "top-center",
        });
      } finally {
        this.$vs.loading.close();
      }
    },
  },
};
</script>

<style scoped>
.pos-page {
  width: 100%;
  height: 100%;
}

.pos-layout {
  display: flex;
  flex-wrap: nowrap;
  gap: 10px;
  width: 100%;
  align-items: stretch;
}

.pos-col {
  min-width: 0;
  height: 80vh;
  min-height: 80vh;
}

.pos-left {
  flex: 0 0 47%;
  max-width: 47%;
}

.pos-center {
  flex: 0 0 21%;
  max-width: 21%;
}

.pos-right {
  flex: 0 0 32%;
  max-width: 32%;
}

.pos-main-card {
  height: 100%;
  max-height: 100%;
  overflow: hidden;
}

.pos-left-card {
  overflow: hidden;
}

.pos-left-card >>> .vx-card__collapsible-content,
.pos-left-card >>> .vx-card__body,
.pos-left-card >>> .vx-card-content {
  height: 100%;
}

.pos-left-grid {
  display: flex;
  flex-direction: column;
  gap: 8px;
  height: 100%;
  min-height: 0;
}

.pos-barcode-section {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.pos-status-pill {
  min-width: 74px;
  padding: 0 10px;
  height: 34px;
  border-radius: 999px;
  font-size: 12px;
  font-weight: 700;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-left: 6px;
  white-space: nowrap;
}

.pos-status-pill.is-ready {
  background: #e2e8f0;
  color: #334155;
}

.pos-status-pill.is-success {
  background: #dcfce7;
  color: #166534;
}

.pos-status-pill.is-error {
  background: #fee2e2;
  color: #991b1b;
}

.pos-last-scanned-card {
  display: flex;
  align-items: center;
  justify-content: space-between;
  border: 1px solid #e2e8f0;
  background: #f8fafc;
  border-radius: 12px;
  padding: 10px 12px;
}

.pos-last-scanned-title {
  font-size: 11px;
  color: #64748b;
  margin-bottom: 2px;
}

.pos-last-scanned-name {
  font-weight: 700;
  color: #0f172a;
}

.pos-last-scanned-meta {
  font-size: 12px;
  color: #64748b;
}

.pos-last-scanned-qty {
  min-width: 42px;
  height: 42px;
  border-radius: 12px;
  background: #dbeafe;
  color: #1d4ed8;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 700;
}

.pos-cart-toolbar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 8px;
  border: 1px solid #e5e7eb;
  background: #fff;
  border-radius: 12px;
  padding: 8px 10px;
}

.pos-cart-toolbar-left,
.pos-cart-toolbar-right {
  display: flex;
  gap: 8px;
  align-items: center;
  flex-wrap: wrap;
}

.pos-toolbar-chip {
  background: #eff6ff;
  color: #1d4ed8;
  border: 1px solid #bfdbfe;
  padding: 5px 10px;
  border-radius: 999px;
  font-size: 12px;
  font-weight: 700;
}

.pos-cart-area {
  flex: 1 1 auto;
  min-height: 0;
  overflow: hidden;
  display: flex;
  flex-direction: column;
}

.pos-cart-table-wrap {
  flex: 1 1 auto;
  min-height: 0;
  overflow-y: auto;
  overflow-x: hidden;
}

.pos-summary-area {
  flex-shrink: 0;
  margin-top: auto;
  border-top: 1px solid #ececec;
  padding-top: 8px;
  display: flex;
  flex-direction: column;
  justify-content: center;
  background: #fff;
}

.pos-benefits {
  border-top: 1px dashed #dcdcdc;
  padding-top: 5px;
}

.pos-benefit-item {
  background: #f8fafc;
  border-radius: 8px;
  padding: 6px 8px;
}

.pos-grand-total {
  font-size: 16px;
}

.pos-input-icon {
  display: flex;
  align-items: center;
  justify-content: center;
  margin-right: 5px;
  border-radius: 5px;
  background: #f4f4f5;
}

.pos-cari-row {
  display: flex;
  align-items: center;
  gap: 5px;
  width: 100%;
}

.pos-cari-input-wrap {
  flex: 1;
  min-width: 0;
}

.pos-cari-add-btn {
  min-width: 42px;
  width: 42px;
  height: 42px;
}

.pos-cari-popup-list {
  max-height: 400px;
  overflow-y: auto;
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.pos-cari-popup-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  border: 1px solid #ececec;
  border-radius: 10px;
  padding: 10px 12px;
  cursor: pointer;
  transition: 0.2s ease;
}

.pos-cari-popup-item:hover {
  background: #f8fafc;
}

.pos-empty-cari {
  color: #64748b;
  padding: 12px 4px;
}

.pos-section-block {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.pos-section-title {
  font-size: 13px;
  font-weight: 700;
  color: #334155;
  letter-spacing: 0.2px;
}

.pos-payment-row {
  display: flex;
  align-items: center;
  gap: 5px;
  width: 100%;
}

.pos-payment-input-wrap {
  flex: 1 1 auto;
  min-width: 0;
  width: 100%;
}

.pos-payment-btn-wrap {
  flex: 0 0 auto;
}

.pos-payment-btn-wrap .kalan-btn {
  width: 100%;
}

.pos-payment-summary-box {
  margin-top: 10px;
  border: 1px solid #e2e8f0;
  border-radius: 12px;
  overflow: hidden;
}

.pos-payment-summary-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 10px 12px;
  background: #fff;
  color: #334155;
}

.pos-payment-summary-row + .pos-payment-summary-row {
  border-top: 1px solid #e2e8f0;
}

.pos-payment-summary-row-highlight.is-open {
  background: #fff7ed;
  color: #9a3412;
}

.pos-payment-summary-row-highlight.is-paid {
  background: #ecfdf5;
  color: #166534;
}

.pos-mixed-info {
  padding: 8px 10px;
  border-radius: 8px;
  background: #f8fafc;
  color: #475569;
}

.pos-payment-history-list {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.pos-payment-history-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  border-radius: 12px;
  padding: 10px 12px;
  color: #fff;
}

.pos-payment-history-row.is-cash {
  background: linear-gradient(135deg, #16a34a, #15803d);
}

.pos-payment-history-row.is-card {
  background: linear-gradient(135deg, #4f46e5, #4338ca);
}

.pos-payment-history-row.is-transfer {
  background: linear-gradient(135deg, #0f766e, #115e59);
}

.pos-payment-history-row.is-default {
  background: linear-gradient(135deg, #475569, #334155);
}

.pos-payment-history-text {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex: 1;
  gap: 12px;
  min-width: 0;
}

.pos-payment-history-method {
  font-weight: 700;
  white-space: nowrap;
}

.pos-payment-history-amount {
  font-weight: 700;
  white-space: nowrap;
}

.pos-secondary-actions-row {
  display: flex;
  align-items: stretch;
  gap: 10px;
}

.pos-cancel-action-btn {
  flex: 1 1 auto;
}

.pos-more-actions-btn {
  flex: 0 0 46px;
  width: 46px;
  min-width: 46px;
  height: 46px;
  padding: 0 !important;
  display: inline-flex;
  align-items: center;
  justify-content: center;
}

.pos-quick-actions-popup {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

/* SAĞ SÜTUN */
.pos-product-header {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.pos-product-header-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
}

.pos-product-subtitle {
  font-size: 12px;
  color: #64748b;
  margin-top: 2px;
}

.pos-product-filters {
  display: flex;
  gap: 6px;
  flex-wrap: wrap;
  margin-top: 10px;
}

.pos-filter-btn {
  border-radius: 999px !important;
}

.pos-product-list {
  display: flex;
  flex-direction: column;
  gap: 10px;
  height: calc(90vh - 120px);
  overflow-y: auto;
  overflow-x: hidden;
  padding-right: 4px;
}

.pos-product-row {
  display: grid;
  grid-template-columns:
    6px 64px minmax(220px, 1.7fr) minmax(120px, 0.9fr) minmax(120px, 0.8fr)
    minmax(110px, 0.8fr) minmax(150px, 0.9fr);
  grid-template-areas: "line thumb main price stock status action";
  align-items: center;
  gap: 12px;
  border: 1px solid #e5e7eb;
  background: linear-gradient(180deg, #ffffff 0%, #f8fafc 100%);
  border-radius: 14px;
  padding: 10px 12px;
  box-shadow: 0 6px 18px rgba(15, 23, 42, 0.06);
  min-width: 860px;
}

.pos-product-line {
  grid-area: line;
  width: 6px;
  height: 100%;
  min-height: 64px;
  border-radius: 999px;
}

.pos-product-line.is-in-stock {
  background: linear-gradient(180deg, #22c55e, #16a34a);
}

.pos-product-line.is-out-stock {
  background: linear-gradient(180deg, #ef4444, #dc2626);
}

.pos-product-thumb-wrap {
  grid-area: thumb;
  width: 64px;
  height: 64px;
  border-radius: 14px;
  background: #fff;
  border: 1px solid #eef2f7;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 8px;
}

.pos-product-thumb {
  width: 100%;
  height: 100%;
  object-fit: contain;
}

.pos-product-main {
  grid-area: main;
  min-width: 0;
}

.pos-product-code-row {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 4px;
  min-width: 0;
}

.pos-product-stock-dot {
  width: 10px;
  height: 10px;
  border-radius: 999px;
  display: inline-block;
}

.pos-product-stock-dot.is-in-stock {
  background: #16a34a;
  box-shadow: 0 0 0 4px rgba(22, 163, 74, 0.12);
}

.pos-product-stock-dot.is-out-stock {
  background: #dc2626;
  box-shadow: 0 0 0 4px rgba(220, 38, 38, 0.12);
}

.pos-product-name-row {
  min-height: auto;
  -webkit-line-clamp: 1;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.pos-product-code {
  display: block;
  flex: 1 1 auto;
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.pos-product-price-col {
  grid-area: price;
}

.pos-product-stock-col {
  grid-area: stock;
}

.pos-product-status-col {
  grid-area: status;
}

.pos-product-action-col {
  grid-area: action;
}

.pos-product-info-col {
  min-width: 0;
}

.pos-product-main,
.pos-product-price-col,
.pos-product-stock-col,
.pos-product-status-col,
.pos-product-action-col {
  overflow: hidden;
}

.pos-product-info-label {
  color: #64748b;
  font-size: 11px;
  margin-bottom: 4px;
  font-weight: 600;
}

.pos-product-info-value {
  color: #0f172a;
  font-size: 13px;
  font-weight: 700;
  word-break: break-word;
  overflow-wrap: anywhere;
}

.pos-product-status-badge {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-height: 30px;
  padding: 0 10px;
  border-radius: 999px;
  font-size: 12px;
  font-weight: 700;
}

.pos-product-status-badge.is-in-stock {
  background: #dcfce7;
  color: #166534;
  border: 1px solid #bbf7d0;
}

.pos-product-status-badge.is-out-stock {
  background: #fee2e2;
  color: #991b1b;
  border: 1px solid #fecaca;
}

.pos-product-add-btn {
  width: 100%;
  min-height: 40px;
}

.pos-out-stock-text {
  color: #dc2626;
  font-weight: 700;
}

.pos-cart-item-code {
  color: #64748b;
  font-size: 11px;
}

.pos-cart-item-name {
  color: #0f172a;
}

.pos-stock-badge {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  background: #ecfdf5;
  color: #166534;
  border: 1px solid #bbf7d0;
  padding: 4px 8px;
  border-radius: 999px;
  font-weight: 700;
  font-size: 11px;
}

.pos-cart-total-text {
  font-size: 13px;
  color: #0f172a;
}

.qty-btn {
  min-width: 28px;
  width: 28px;
  padding: 0;
  border-radius: 8px;
}

.qty-text {
  min-width: 26px;
  text-align: center;
  font-weight: 600;
}

.card-click {
  cursor: pointer;
  transition: transform 0.2s cubic-bezier(0.4, 0, 0.2, 1), box-shadow 0.2s;
  transform-origin: center;
}

.card-click:hover {
  transform: translateY(-2px);
  box-shadow: 0 10px 22px rgba(0, 0, 0, 0.12);
}

.card-click:active {
  animation: pressRelease 0.2s forwards;
}

@keyframes pressRelease {
  0% {
    transform: scale(1);
    box-shadow: 0 8px 20px rgba(0, 0, 0, 0.1);
  }
  50% {
    transform: scale(0.92);
    box-shadow: 0 2px 6px rgba(0, 0, 0, 0.15);
  }
  100% {
    transform: scale(1);
    box-shadow: 0 8px 20px rgba(0, 0, 0, 0.1);
  }
}

.pos-btn-success >>> button,
.pos-btn-success {
  background: #16a34a !important;
  border-color: #16a34a !important;
  color: #fff !important;
}

.pos-btn-success:hover >>> button,
.pos-btn-success:hover {
  background: #15803d !important;
  border-color: #15803d !important;
}

.pos-btn-danger >>> button,
.pos-btn-danger {
  background: #dc2626 !important;
  border-color: #dc2626 !important;
  color: #fff !important;
}

.pos-btn-danger:hover >>> button,
.pos-btn-danger:hover {
  background: #b91c1c !important;
  border-color: #b91c1c !important;
}

.pos-btn-danger-line >>> button,
.pos-btn-danger-line {
  color: #dc2626 !important;
  border-color: #dc2626 !important;
  background: transparent !important;
}

.pos-btn-danger-line:hover >>> button,
.pos-btn-danger-line:hover {
  color: #b91c1c !important;
  border-color: #b91c1c !important;
  background: rgba(220, 38, 38, 0.05) !important;
}

.pos-btn-warning >>> button,
.pos-btn-warning {
  background: #f59e0b !important;
  border-color: #f59e0b !important;
  color: #fff !important;
}

.pos-btn-warning:hover >>> button,
.pos-btn-warning:hover {
  background: #d97706 !important;
  border-color: #d97706 !important;
}

.pos-btn-info >>> button,
.pos-btn-info {
  background: #0f766e !important;
  border-color: #0f766e !important;
  color: #fff !important;
}

.pos-btn-info:hover >>> button,
.pos-btn-info:hover {
  background: #115e59 !important;
  border-color: #115e59 !important;
}

.pos-btn-primary >>> button,
.pos-btn-primary {
  background: #2563eb !important;
  border-color: #2563eb !important;
  color: #fff !important;
}

.pos-btn-primary:hover >>> button,
.pos-btn-primary:hover {
  background: #1d4ed8 !important;
  border-color: #1d4ed8 !important;
}

.pos-btn-dark >>> button,
.pos-btn-dark {
  background: #334155 !important;
  border-color: #334155 !important;
  color: #fff !important;
}

.pos-btn-dark:hover >>> button,
.pos-btn-dark:hover {
  background: #1e293b !important;
  border-color: #1e293b !important;
}

.pos-btn-neutral >>> button,
.pos-btn-neutral {
  background: #475569 !important;
  border-color: #475569 !important;
  color: #fff !important;
}

.pos-btn-neutral:hover >>> button,
.pos-btn-neutral:hover {
  background: #334155 !important;
  border-color: #334155 !important;
}

.pos-btn-neutral-line >>> button,
.pos-btn-neutral-line {
  color: #475569 !important;
  border-color: #94a3b8 !important;
  background: transparent !important;
}

.pos-btn-neutral-line:hover >>> button,
.pos-btn-neutral-line:hover {
  background: rgba(71, 85, 105, 0.05) !important;
}

.pos-btn-secondary >>> button,
.pos-btn-secondary {
  background: #f59e0b !important;
  border-color: #f59e0b !important;
  color: #fff !important;
}

.pos-btn-secondary:hover >>> button,
.pos-btn-secondary:hover {
  background: #d97706 !important;
  border-color: #d97706 !important;
}

.pos-btn-complete >>> button,
.pos-btn-complete {
  background: linear-gradient(135deg, #16a34a, #15803d) !important;
  border-color: #15803d !important;
  color: #fff !important;
  box-shadow: 0 8px 20px rgba(22, 163, 74, 0.22);
}

.pos-btn-complete:hover >>> button,
.pos-btn-complete:hover {
  background: linear-gradient(135deg, #15803d, #166534) !important;
  border-color: #166534 !important;
}

.pos-btn-discount-mode {
  color: #ea580c !important;
  border-color: #fb923c !important;
}

.pos-btn-discount-mode-active,
.pos-btn-discount-mode-active >>> button {
  background: #f97316 !important;
  border-color: #f97316 !important;
  color: #fff !important;
}

.pos-btn-discount-type {
  color: #15803d !important;
  border-color: #22c55e !important;
}

.pos-btn-discount-type-active,
.pos-btn-discount-type-active >>> button {
  background: #16a34a !important;
  border-color: #16a34a !important;
  color: #fff !important;
}

.screen-sm {
  font-size: 0.7rem;
}

.screen-sm .pos-layout {
  gap: 5px;
}

.screen-sm .pos-left {
  flex: 0 0 40%;
  max-width: 40%;
}

.screen-sm .pos-center {
  flex: 0 0 30%;
  max-width: 30%;
}

.screen-sm .pos-right {
  flex: 0 0 30%;
  max-width: 30%;
}

.screen-sm .pos-main-card {
  padding: 0px;
}

.screen-sm .responsive-btn {
  height: 32px;
  font-size: 0.7rem;
}

.screen-sm .qty-btn {
  height: 24px;
  min-width: 24px;
  width: 24px;
}

.screen-sm .qty-text {
  min-width: 22px;
  font-size: 0.7rem;
}

.screen-sm .pos-input-icon {
  width: 32px;
  min-width: 32px;
  height: 32px;
}

.screen-sm .kalan-btn {
  min-width: 50px;
  height: 30px;
  padding: 0 6px;
  border-radius: 8px;
  font-size: 0.7rem;
  font-weight: 700;
}

.screen-sm .pos-cari-add-btn {
  min-width: 32px;
  width: 32px;
  height: 32px;
}

.screen-sm .pos-cari-popup-item {
  padding: 8px 10px;
  font-size: 0.7rem;
}

.screen-sm .pos-mixed-info,
.screen-sm .pos-benefit-item {
  font-size: 0.7rem;
}

.screen-sm .pos-product-list {
  gap: 6px;
  overflow-x: auto;
  overflow-y: auto;
}

.screen-sm .pos-product-row {
  grid-template-columns:
    5px 48px minmax(220px, 1.7fr) minmax(110px, 0.9fr) minmax(110px, 0.8fr)
    minmax(100px, 0.8fr) minmax(130px, 0.9fr);
  grid-template-areas: "line thumb main price stock status action";
  align-items: center;
  gap: 8px;
  padding: 8px;
  min-width: 760px;
}

.screen-sm .pos-product-main {
  grid-area: main;
}

.screen-sm .pos-product-price-col {
  grid-area: price;
}

.screen-sm .pos-product-stock-col {
  grid-area: stock;
}

.screen-sm .pos-product-status-col {
  grid-area: status;
}

.screen-sm .pos-product-action-col {
  grid-area: action;
}

.screen-sm .pos-product-thumb-wrap {
  width: 48px;
  height: 48px;
  padding: 6px;
}

.screen-sm .pos-product-info-label,
.screen-sm .pos-product-info-value,
.screen-sm .pos-product-code,
.screen-sm .pos-product-name-row,
.screen-sm .pos-product-status-badge {
  font-size: 0.68rem;
}

.screen-sm .pos-product-price-col,
.screen-sm .pos-product-stock-col,
.screen-sm .pos-product-status-col {
  min-width: 0;
}

.screen-sm .pos-product-info-value,
.screen-sm .pos-product-info-label {
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.screen-sm .pos-product-add-btn {
  width: 100%;
}

.screen-sm .pos-product-image-wrap {
  height: 72px;
  padding: 6px;
  margin-bottom: 6px;
}

.screen-sm .pos-product-name {
  font-size: 10px;
  min-height: 26px;
}

.screen-sm .pos-product-code,
.screen-sm .pos-mini-label,
.screen-sm .pos-price-text,
.screen-sm .pos-stock-text,
.screen-sm .pos-add-cart-bar,
.screen-sm .pos-product-subtitle,
.screen-sm .pos-product-count-badge {
  font-size: 0.62rem;
}

.screen-sm .pos-product-meta-box {
  padding: 6px;
}

.screen-sm .pos-product-stock-pill {
  height: 20px;
  min-width: 44px;
  font-size: 9px;
}

.screen-sm .pos-text-input >>> input {
  font-size: 0.7rem !important;
}

.screen-sm .pos-cart-area >>> table th,
.screen-sm .pos-cart-area >>> table td {
  font-size: 0.68rem !important;
  white-space: nowrap;
}

.screen-md .pos-product-list {
  gap: 10px;
}

.screen-md .pos-product-row {
  grid-template-columns: 6px 56px minmax(0, 1fr) minmax(110px, 120px) minmax(
      110px,
      120px
    );
  grid-template-areas:
    "line thumb main price stock"
    "line thumb main status action";
  align-items: start;
  gap: 10px;
}

.screen-md .pos-product-main {
  padding-right: 4px;
}

.screen-md .pos-product-image-wrap {
  height: 110px;
}

.screen-sm .pos-product-add-btn,
.screen-md .pos-product-add-btn {
  min-height: 36px;
}

.screen-xl {
  font-size: 1rem;
}

.screen-xl .responsive-btn {
  height: 40px;
  font-size: 1rem;
  font-weight: 700;
}

.screen-xl .pos-input-icon {
  width: 42px;
  min-width: 42px;
  height: 42px;
}

.screen-xl .kalan-btn {
  min-width: 72px;
  height: 38px;
  padding: 0 12px;
  border-radius: 10px;
  font-size: 1rem;
  font-weight: 700;
}

.screen-xl .pos-cari-add-btn {
  min-width: 42px;
  width: 42px;
  height: 42px;
}

.screen-xl .pos-product-list {
  gap: 12px;
  height: calc(100vh - 120px);
  padding-right: 4px;
}

.screen-xl .pos-product-row {
  grid-template-columns:
    6px 72px minmax(0, 1.8fr) minmax(140px, 0.9fr) minmax(140px, 0.8fr)
    minmax(120px, 0.8fr) minmax(170px, 0.9fr);
}

.screen-xl .pos-product-thumb-wrap {
  width: 72px;
  height: 72px;
}

.screen-xl .pos-product-image-wrap {
  height: 125px;
}

.past-order-detail-wrap {
  padding: 10px;
  background: #fafafa;
  border-top: 1px solid #ececec;
}

.past-order-summary-box {
  width: 360px;
  max-width: 100%;
  margin-left: auto;
  margin-top: 12px;
  padding: 12px 14px;
  border: 1px solid #dfe6e9;
  border-radius: 10px;
  background: #ffffff;
}

.past-order-summary-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 12px;
  padding: 6px 0;
}

.past-order-summary-row + .past-order-summary-row {
  border-top: 1px solid #f1f5f9;
}

/* SANAL KLAVYE */
.virtual-keyboard-wrapper {
  position: fixed;
  left: 0;
  right: 0;
  bottom: 0;
  z-index: 9999;
  display: flex;
  justify-content: center;
  padding: 12px;
  background: rgba(15, 23, 42, 0.2);
}

.virtual-keyboard-card {
  width: min(980px, calc(100vw - 24px));
  background: #ffffff;
  border-radius: 16px 16px 0 0;
  box-shadow: 0 -10px 30px rgba(15, 23, 42, 0.18);
  padding: 12px;
}

.virtual-keyboard-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  margin-bottom: 10px;
  flex-wrap: wrap;
}

.virtual-keyboard-title {
  font-size: 14px;
  font-weight: 700;
  color: #1e293b;
}

.virtual-keyboard-actions {
  display: flex;
  align-items: center;
  gap: 8px;
}

.simple-keyboard-host {
  width: 100%;
}

.simple-keyboard-host >>> .hg-theme-default {
  background: #f8fafc;
  border-radius: 14px;
  padding: 10px;
}

.simple-keyboard-host >>> .hg-button {
  height: 52px;
  font-size: 16px;
  border-radius: 10px;
  box-shadow: none;
}

.simple-keyboard-host >>> .hg-special-btn {
  background: #e2e8f0 !important;
  color: #0f172a !important;
}

.screen-sm .virtual-keyboard-card {
  width: calc(100vw - 10px);
  padding: 8px;
}

.screen-sm .simple-keyboard-host >>> .hg-button {
  height: 42px;
  font-size: 13px;
}
</style>
