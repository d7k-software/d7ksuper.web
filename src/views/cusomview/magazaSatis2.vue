<template>
  <div :class="['pos-page', screenClass]">
    <div class="pos-layout">
      <!-- SOL ALAN -->
      <div class="pos-col pos-left">
        <vx-card class="mb-base h-full w-full pos-main-card">
          <div class="w-full h-full pos-left-grid">
            <!-- Barkod -->
            <div
              class="w-full flex items-center"
              :style="
                activeInput === 'barcode'
                  ? 'border-radius:12px; padding:6px; background:#f8fafc; box-shadow:0 0 0 2px rgba(115,103,240,0.08);'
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
                v-model="barcodeText"
                placeholder="Barkod okutun veya yazın... (Enter)"
                class="w-full pos-text-input"
                autocomplete="nope"
                @focus="aktifInputDegistir('barcode')"
                @click.native="aktifInputDegistir('barcode')"
                @keyup.enter.native="keypadEnter"
              />
            </div>

            <!-- Sepet -->
            <div class="pos-cart-area">
              <vs-table :data="selectedStokList">
                <template slot="thead">
                  <vs-th style="text-align: left">#</vs-th>
                  <vs-th style="text-align: left">Ürün</vs-th>
                  <vs-th style="text-align: left">Miktar</vs-th>
                  <vs-th style="text-align: left">Birim Fiyat</vs-th>
                  <vs-th style="text-align: left">Stok</vs-th>
                  <vs-th style="text-align: left">Toplam</vs-th>
                  <vs-th style="text-align: left; width: 100px">İşlemler</vs-th>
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
                          <span>{{ data[indextr].KOD }}</span>
                          <span class="font-bold">{{ data[indextr].AD }}</span>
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
                      {{ data[indextr].STOKMIKTAR }}
                      {{ data[indextr].BIRIM }}
                    </vs-td>

                    <vs-td
                      :data="data[indextr].total"
                      style="text-align: left; vertical-align: middle"
                    >
                      <div class="flex flex-col">
                        <span class="font-semibold">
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
                <span class="font-semibold text-primary">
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
          <!-- Cari Seçim -->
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

          <div class="vx-row w-full">
            <div class="vx-col w-full mt-3">
              <div class="vx-row">
                <div class="vx-col w-6/12 mb-2">
                  <vs-button
                    class="w-full responsive-btn pos-method-btn pos-method-cash"
                    :class="{ 'pos-method-active': payment.method === 'cash' }"
                    :type="payment.method === 'cash' ? 'filled' : 'line'"
                    @click="selectPaymentMethod('cash')"
                  >
                    Nakit
                  </vs-button>
                </div>

                <div class="vx-col w-6/12 mb-2">
                  <vs-button
                    class="w-full responsive-btn pos-method-btn pos-method-card"
                    :class="{ 'pos-method-active': payment.method === 'card' }"
                    :type="payment.method === 'card' ? 'filled' : 'line'"
                    @click="selectPaymentMethod('card')"
                  >
                    Kart
                  </vs-button>
                </div>

                <div class="vx-col w-6/12">
                  <vs-button
                    class="w-full responsive-btn pos-method-btn pos-method-transfer"
                    :class="{
                      'pos-method-active': payment.method === 'transfer',
                    }"
                    :type="payment.method === 'transfer' ? 'filled' : 'line'"
                    @click="selectPaymentMethod('transfer')"
                  >
                    Havale
                  </vs-button>
                </div>

                <div class="vx-col w-6/12">
                  <vs-button
                    class="w-full responsive-btn pos-method-btn pos-method-mixed"
                    :class="{ 'pos-method-active': payment.method === 'mixed' }"
                    :type="payment.method === 'mixed' ? 'filled' : 'line'"
                    @click="selectPaymentMethod('mixed')"
                  >
                    Çoklu Ödeme
                  </vs-button>
                </div>
              </div>
            </div>
          </div>

          <vs-divider class="my-4" />

          <div class="w-full pos-payment-row">
            <div
              class="pos-payment-input-wrap"
              :style="
                activeInput === 'payment'
                  ? 'border-radius:12px; padding:6px; background:#f5f3ff; box-shadow:0 0 0 2px rgba(115,103,240,0.08);'
                  : 'border-radius:12px; padding:6px;'
              "
            >
              <vs-input
                :value="currentPaymentValue"
                class="w-full pos-text-input"
                :placeholder="paymentInputPlaceholder"
                @focus="aktifInputDegistir('payment')"
                @click.native="aktifInputDegistir('payment')"
                @input="odemeInputTextChange"
              />
            </div>

            <div class="pos-payment-btn-wrap">
              <vs-button
                type="filled"
                size="small"
                class="kalan-btn pos-btn-warning"
                :disabled="
                  !payment.method ||
                  genelToplamTutar <= 0 ||
                  kalanOdemeTutar <= 0
                "
                @click="kalanTutariInputaYaz()"
              >
                Kalan
              </vs-button>
            </div>
          </div>

          <div
            v-if="payment.method && payment.method !== 'mixed'"
            class="mt-2 w-full"
          >
            <vs-button
              v-if="payment.method === 'card'"
              type="filled"
              class="w-full responsive-btn pos-btn-card-action"
              :disabled="genelToplamTutar <= 0 || singlePaymentConfirmed"
              @click="tekKartOdemeYap()"
            >
              Ödemeye Yönlendir
            </vs-button>

            <vs-button
              v-else
              type="filled"
              class="w-full responsive-btn pos-btn-success"
              :disabled="genelToplamTutar <= 0 || singlePaymentConfirmed"
              @click="tekOdemeEkle(payment.method)"
            >
              Ödemeyi Ekle
            </vs-button>
          </div>

          <div v-if="payment.method === 'mixed'" class="mt-2">
            <div class="vx-row">
              <div class="vx-col w-full mb-2">
                <div class="pos-mixed-info">
                  Parçalı ödeme ekleyin. Kalan tutar 0 olunca sipariş
                  tamamlanabilir.
                </div>
              </div>

              <div class="vx-col w-4/12">
                <vs-button
                  class="w-full responsive-btn pos-method-cash"
                  type="filled"
                  :disabled="kalanOdemeTutar <= 0"
                  @click="cokluOdemeEkle('cash')"
                >
                  Nakit
                </vs-button>
              </div>

              <div class="vx-col w-4/12">
                <vs-button
                  class="w-full responsive-btn pos-method-card"
                  type="filled"
                  :disabled="kalanOdemeTutar <= 0"
                  @click="cokluOdemeEkle('card')"
                >
                  Kart
                </vs-button>
              </div>

              <div class="vx-col w-4/12">
                <vs-button
                  class="w-full responsive-btn pos-method-transfer"
                  type="filled"
                  :disabled="kalanOdemeTutar <= 0"
                  @click="cokluOdemeEkle('transfer')"
                >
                  Havale
                </vs-button>
              </div>
            </div>
          </div>

          <vs-divider class="my-4" />

          <div class="payment-history mt-3">
            <div v-if="paymentHistory.length === 0">Henüz ödeme eklenmedi.</div>

            <div
              v-for="(p, index) in paymentHistory"
              :key="index"
              class="flex justify-between mb-1 pos-history-item"
            >
              <span>{{ p.method.toUpperCase() }}</span>
              <span>{{ formatMoney(p.amount) }} {{ paraBirmi }}</span>
            </div>

            <div class="flex justify-between font-semibold mt-2">
              <span>Toplam Ödenen</span>
              <span>{{ formatMoney(toplamOdenenTutar) }} {{ paraBirmi }}</span>
            </div>

            <div class="flex justify-between font-semibold mt-2">
              <span>Kalan</span>
              <span>{{ formatMoney(kalanOdemeTutar) }} {{ paraBirmi }}</span>
            </div>
          </div>

          <vs-divider class="my-4" />

          <!-- keypad -->
          <div class="vx-row w-full">
            <div class="vx-col w-full mt-3">
              <div class="keypad-wrap">
                <div>
                  <div class="keypad-grid">
                    <div v-for="n in 9" :key="n">
                      <vs-button
                        class="w-full keypad-btn pos-btn-keypad"
                        type="filled"
                        @click="keypadButtonPress(String(n))"
                      >
                        {{ n }}
                      </vs-button>
                    </div>

                    <div>
                      <vs-button
                        class="w-full keypad-btn pos-btn-keypad"
                        type="filled"
                        @click="keypadButtonPress(',')"
                        :disabled="activeInput === 'barcode'"
                      >
                        ,
                      </vs-button>
                    </div>

                    <div>
                      <vs-button
                        class="w-full keypad-btn pos-btn-keypad"
                        type="filled"
                        @click="keypadButtonPress('0')"
                      >
                        0
                      </vs-button>
                    </div>
                  </div>
                </div>

                <div class="keypad-actions">
                  <div class="pos-keypad-side">
                    <vs-button
                      class="w-full side-key-btn pos-btn-danger"
                      type="filled"
                      @click="keypadTemizle()"
                    >
                      Sil
                    </vs-button>

                    <vs-button
                      class="w-full side-key-btn pos-btn-dark"
                      type="filled"
                      @click="keypadSil()"
                    >
                      C
                    </vs-button>

                    <vs-button
                      class="w-full enter-btn pos-btn-success"
                      type="filled"
                      @click="keypadEnter()"
                    >
                      Enter
                    </vs-button>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <vs-divider class="my-4" />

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

          <vs-button
            type="filled"
            class="w-full mt-3 responsive-btn pos-btn-danger"
            icon-pack="feather"
            icon="icon-x"
            @click="odemeIptal()"
          >
            İptal
          </vs-button>

          <vs-button
            type="filled"
            class="w-full mt-3 responsive-btn pos-btn-refund"
            icon-pack="feather"
            icon="icon-refresh-ccw"
            @click="odemeIade()"
          >
            İade Al
          </vs-button>

          <vs-button
            type="filled"
            class="w-full mt-3 responsive-btn pos-btn-info"
            icon-pack="feather"
            icon="icon-printer"
            @click="odemeFisYazdir()"
          >
            Fiş Yazdır
          </vs-button>

          <div class="vx-row mt-3">
            <div class="vx-col w-6/12">
              <vs-button
                type="filled"
                class="w-full responsive-btn pos-btn-hold"
                icon-pack="feather"
                icon="icon-pause-circle"
                :disabled="selectedStokList.length === 0"
                @click="siparisiBeklet()"
              >
                Siparişi Beklet
              </vs-button>
            </div>

            <div class="vx-col w-6/12">
              <vs-button
                type="filled"
                class="w-full responsive-btn pos-btn-info"
                icon-pack="feather"
                icon="icon-folder"
                @click="bekleyenSiparisleriAc()"
              >
                Bekleyen Siparişler
              </vs-button>
            </div>
          </div>

          <vs-button
            type="filled"
            class="w-full mt-3 responsive-btn pos-btn-discount"
            icon-pack="feather"
            icon="icon-percent"
            :disabled="selectedStokList.length === 0"
            @click="showDiscountCouponPopup = true"
          >
            İndirim / Kupon Ekle
          </vs-button>

          <vs-button
            type="filled"
            class="w-full mt-3 responsive-btn pos-btn-history"
            icon-pack="feather"
            icon="icon-clock"
            @click="gecmisSiparisleriAc()"
          >
            Geçmiş Siparişler
          </vs-button>
        </vx-card>
      </div>

      <!-- SAĞ ALAN -->
      <div class="pos-col pos-right">
        <vx-card class="mb-base h-full w-full pos-main-card">
          <div class="vx-row w-full">
            <div class="vx-col w-full">
              <vs-input
                v-model="stokSearchText"
                placeholder="Ürün ara..."
                class="w-full pos-text-input"
                icon-pack="feather"
                icon="icon-search"
                icon-no-border
              />
            </div>
          </div>

          <vs-divider class="my-4" />

          <div class="pos-product-list">
            <div
              class="pos-product-item"
              v-for="p in filteredStokList"
              :key="p.KOD"
            >
              <vx-card
                class="mb-3 card-click pos-product-card"
                @click.native="sepeteUrunEkle(p)"
              >
                <div class="vx-row pos-product-row">
                  <div class="pos-product-image-col">
                    <img
                      :src="p.IMAGEURL"
                      :alt="p.AD"
                      @error="
                        (e) =>
                          (e.target.src =
                            'https://link.d7ksuper.com/linkal/noimage.png')
                      "
                      class="pos-product-image"
                    />
                  </div>

                  <div class="pos-product-info-col">
                    <div>
                      <div class="pos-product-code">
                        {{ p.KOD }}
                      </div>

                      <div class="pos-product-name">
                        {{ p.AD }}
                      </div>

                      <vs-divider class="my-3" />
                    </div>

                    <div class="vx-row pos-product-bottom">
                      <div class="vx-col">
                        <div class="pos-mini-label">Birim Fiyat</div>
                        <div class="pos-price-text">
                          {{ formatMoney(p.SATISFIYAT) }}
                          {{ p.SATISPARABIRIMI }}
                        </div>
                      </div>

                      <div class="vx-col">
                        <div class="pos-mini-label">Miktar</div>
                        <div class="pos-stock-text">
                          {{ p.STOKMIKTAR > 0 ? p.STOKMIKTAR : "0" }}
                          {{ p.BIRIM }}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <div class="pos-add-cart-bar">
                  <vs-icon
                    class="mr-2"
                    icon-pack="feather"
                    icon="icon-shopping-cart"
                    style="color: white"
                  />
                  <span style="color: white">Sepete Ekle</span>
                </div>
              </vx-card>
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
            v-model="cariSearchText"
            class="w-full"
            placeholder="Cari ara... (en az 4 karakter)"
            icon-pack="feather"
            icon="icon-search"
            icon-no-border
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
              v-model="discountPopup.value"
              class="w-full"
              :placeholder="
                discountPopup.discountType === 'percent'
                  ? 'İndirim yüzdesi girin'
                  : 'İndirim tutarı girin'
              "
            />
          </div>
        </div>

        <div class="vx-col w-full mt-4" v-if="discountPopup.mode === 'coupon'">
          <vs-input
            v-model="discountPopup.couponCode"
            class="w-full"
            placeholder="Kupon kodunu girin"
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
  DxSummary,
  DxTotalItem,
} from "devextreme-vue/data-grid";
import vSelect from "vue-select";

export default {
  name: "MagazaSatis2",
  components: {
    vSelect,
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
    DxSummary,
    DxTotalItem,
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
        method: "cash",
        cashValue: "",
        cardValue: "",
        mixedValue: "",
        transferValue: "",
      },

      stokList: [],
      cariList: [],
      selectedCari: {
        KOD: "",
        AD: "",
      },
      selectedStokList: [],
      paymentHistory: [],
      singlePaymentConfirmed: false,

      showCariPopup: false,
      showDiscountCouponPopup: false,
      showHoldOrdersPopup: false,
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
  },

  beforeDestroy() {
    window.removeEventListener("resize", this.updateScreenClass);

    if (this.cariSearchTimeout) {
      clearTimeout(this.cariSearchTimeout);
      this.cariSearchTimeout = null;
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
  },

  computed: {
    currentPaymentKey() {
      if (this.payment.method === "cash") return "cashValue";
      if (this.payment.method === "card") return "cardValue";
      if (this.payment.method === "mixed") return "mixedValue";
      if (this.payment.method === "transfer") return "transferValue";
      return "cashValue";
    },

    currentPaymentValue() {
      return this.payment[this.currentPaymentKey] || "";
    },

    filteredStokList() {
      const text = (this.stokSearchText || "").toLowerCase().trim();

      if (!text) return this.stokList;

      return this.stokList.filter((x) => {
        const ad = (x.AD || "").toLowerCase();
        const serino = (x.SERINO || "").toLowerCase();
        const kod = (x.KOD || "").toLowerCase();

        return ad.includes(text) || serino.includes(text) || kod.includes(text);
      });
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

      if (this.payment.method === "mixed") {
        return this.roundMoney(this.kalanOdemeTutar) === 0;
      }

      return this.singlePaymentConfirmed && this.paymentHistory.length > 0;
    },

    paymentInputPlaceholder() {
      if (this.payment.method === "cash") return "Nakit tutarı";
      if (this.payment.method === "card") return "Kart tutarı";
      if (this.payment.method === "mixed") return "Ödeme tutarı";
      if (this.payment.method === "transfer") return "Havale/EFT tutarı";
      return "Tutar girin";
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

    selectPaymentMethod(method) {
      this.payment.method = method;
      this.activeInput = "payment";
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

    tumOdemeInputlariniTemizle() {
      this.payment.cashValue = "";
      this.payment.cardValue = "";
      this.payment.mixedValue = "";
      this.payment.transferValue = "";
    },

    resetPaymentArea() {
      this.payment.method = "";
      this.tumOdemeInputlariniTemizle();
      this.paymentHistory = [];
      this.singlePaymentConfirmed = false;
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
      this.resetPaymentArea();
      this.resetDiscountPopup();
    },

    kalanTutariInputaYaz() {
      if (!this.payment.method) return;

      const amount =
        this.payment.method === "mixed"
          ? this.kalanOdemeTutar
          : this.genelToplamTutar;

      this.payment[this.currentPaymentKey] = this.formatInputMoney(amount);
      this.aktifInputDegistir("payment");
    },

    odemeInputTextChange(val) {
      let value = val == null ? "" : String(val);
      value = value.replace(/[^0-9,]/g, "");

      const commaCount = (value.match(/,/g) || []).length;
      if (commaCount > 1) {
        const firstCommaIndex = value.indexOf(",");
        value =
          value.substring(0, firstCommaIndex + 1) +
          value.substring(firstCommaIndex + 1).replace(/,/g, "");
      }

      this.payment[this.currentPaymentKey] = value;
    },

    keypadButtonPress(val) {
      if (this.activeInput === "barcode") {
        this.barcodeText = (this.barcodeText || "") + val;
        return;
      }

      if (this.activeInput === "payment") {
        let currentVal = this.payment[this.currentPaymentKey] || "";

        if (val === ",") {
          if (!currentVal) {
            this.payment[this.currentPaymentKey] = "0,";
            return;
          }

          if (currentVal.includes(",")) return;
        }

        this.payment[this.currentPaymentKey] = currentVal + val;
      }
    },

    keypadTemizle() {
      if (this.activeInput === "barcode") {
        this.barcodeText = "";
        return;
      }

      if (this.activeInput === "payment") {
        this.payment[this.currentPaymentKey] = "";
      }
    },

    keypadSil() {
      if (this.activeInput === "barcode") {
        this.barcodeText = (this.barcodeText || "").slice(0, -1);
        return;
      }

      if (this.activeInput === "payment") {
        this.payment[this.currentPaymentKey] = (
          this.payment[this.currentPaymentKey] || ""
        ).slice(0, -1);
      }
    },

    async keypadEnter() {
      if (this.activeInput === "barcode") {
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
        };

        try {
          const response = await this.$http.post(
            "v1/Dynamic/GetQueryReplaceData",
            kriterler
          );

          const satirlar = JSON.parse(response.data.data.dataJson || "[]");

          if (!Array.isArray(satirlar) || satirlar.length === 0) {
            this.$vs.notify({
              title: "Uyarı",
              text: "Barkoda ait ürün bulunamadı.",
              color: "warning",
              position: "top-center",
            });
            return;
          }

          satirlar.forEach((stok) => {
            this.sepeteUrunEkle(stok);
          });

          this.barcodeText = "";
        } catch (error) {
          this.$vs.notify({
            title: "Hata",
            text: "Ürün bilgisi alınamadı.",
            color: "danger",
            position: "top-center",
          });
        }

        return;
      }

      if (this.activeInput === "payment") {
        if (this.payment.method === "card") {
          this.tekKartOdemeYap();
          return;
        }

        if (
          this.payment.method === "cash" ||
          this.payment.method === "transfer"
        ) {
          this.tekOdemeEkle(this.payment.method);
          return;
        }

        if (this.payment.method === "mixed") {
          this.$vs.notify({
            title: "Bilgi",
            text: "Çoklu ödemede tutarı girdikten sonra alttaki yönteme basarak ekleyin.",
            color: "primary",
            position: "top-center",
          });
        }
      }
    },

    tekOdemeEkle(method) {
      if (!method || method === "mixed" || method === "card") return;

      const amount = this.normalizeMoney(this.payment[this.currentPaymentKey]);

      if (!amount || amount <= 0) {
        this.$vs.notify({
          title: "Hata",
          text: "Geçerli bir tutar giriniz.",
          color: "danger",
          position: "top-center",
        });
        return;
      }

      if (this.roundMoney(amount) !== this.roundMoney(this.genelToplamTutar)) {
        this.$vs.notify({
          title: "Uyarı",
          text: "Tek ödemede tutar genel toplam kadar olmalıdır.",
          color: "warning",
          position: "top-center",
        });
        return;
      }

      const methodLabel = method === "cash" ? "Nakit" : "Havale/EFT";

      this.paymentHistory = [
        {
          method: methodLabel,
          amount: this.roundMoney(amount),
        },
      ];

      this.singlePaymentConfirmed = true;

      this.$vs.notify({
        title: "Başarılı",
        text: `${methodLabel} ödemesi eklendi.`,
        color: "success",
        position: "top-center",
      });
    },

    async tekKartOdemeYap() {
      if (this.payment.method !== "card") return;

      const amount = this.normalizeMoney(this.payment.cardValue);

      if (!amount || amount <= 0) {
        this.$vs.notify({
          title: "Hata",
          text: "Geçerli bir kart tutarı giriniz.",
          color: "danger",
          position: "top-center",
        });
        return;
      }

      if (this.roundMoney(amount) !== this.roundMoney(this.genelToplamTutar)) {
        this.$vs.notify({
          title: "Uyarı",
          text: "Tek kart ödemede tutar genel toplam kadar olmalıdır.",
          color: "warning",
          position: "top-center",
        });
        return;
      }

      try {
        this.paymentHistory = [
          {
            method: "Kart",
            amount: this.roundMoney(amount),
          },
        ];

        this.singlePaymentConfirmed = true;

        this.$vs.notify({
          title: "Başarılı",
          text: `Kart ödemesi alındı.`,
          color: "success",
          position: "top-center",
        });
      } catch (error) {
        this.$vs.notify({
          title: "POS Hatası",
          text: error.message || "Kart ödemesi alınamadı.",
          color: "danger",
          position: "top-center",
        });
      } finally {
      }
    },

    async cokluOdemeEkle(method) {
      if (this.payment.method !== "mixed") return;

      const amount = this.normalizeMoney(this.payment.mixedValue);

      if (!amount || amount <= 0) {
        this.$vs.notify({
          title: "Hata",
          text: "Lütfen geçerli bir tutar girin!",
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

      if (this.roundMoney(this.kalanOdemeTutar) === 0) {
        this.$vs.notify({
          title: "Bilgi",
          text: "Tüm ödeme alındı. Sipariş tamamlanabilir.",
          color: "success",
          position: "top-center",
        });
      }
    },

    sepeteUrunEkle(stockItem) {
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

      if (!stockItem || Number(stockItem.STOKMIKTAR || 0) <= 0) {
        this.$vs.notify({
          title: "Uyarı",
          text: "Ürün stokta yok.",
          color: "danger",
          position: "top-center",
        });
        return;
      }

      const existing = this.selectedStokList.find(function (x) {
        return x.KOD === stockItem.KOD;
      });

      if (existing) {
        const currentQty = Number(existing.YENIMIKTAR || 0);
        const maxQty = Number(existing.STOKMIKTAR || 0);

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
      } else {
        const newItem = {
          ...stockItem,
          YENIMIKTAR: 1,
          ID: this.selectedStokList.length + 1,
          TOPLAMTUTAR: 1 * Number(stockItem.SATISFIYAT || 0),
        };

        this.selectedStokList.push(newItem);
      }

      this.hesaplaTutarlar();
    },

    miktarArtir(index) {
      const item = this.selectedStokList[index];
      if (!item) return;

      const mevcutMiktar = Number(item.YENIMIKTAR || 0);
      const stokMiktar = Number(item.STOKMIKTAR || 0);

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

        this.$vs.notify({
          title: "Başarılı",
          text: "Kupon uygulandı.",
          color: "success",
          position: "top-center",
        });
      }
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
        name: `Bekleyen Sipariş #${list.length + 1}`,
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
        singlePaymentConfirmed: this.singlePaymentConfirmed,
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
            method: "cash",
            cashValue: "",
            cardValue: "",
            mixedValue: "",
            transferValue: "",
          }
        )
      );

      this.selectedStokList = JSON.parse(
        JSON.stringify(selectedOrder.selectedStokList || [])
      );

      this.paymentHistory = JSON.parse(
        JSON.stringify(selectedOrder.paymentHistory || [])
      );

      this.singlePaymentConfirmed = !!selectedOrder.singlePaymentConfirmed;

      this.appliedBenefits = JSON.parse(
        JSON.stringify(selectedOrder.appliedBenefits || [])
      );

      this.listeyiSirala();
      this.showHoldOrdersPopup = false;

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
      console.log(this.depoList);
      const kriterler = {
        queryKey: "MagazaSatis2Stoklar",
        metin1: this.depoList[0].AMBARKODU || "",
      };

      await this.$http
        .post("v1/Dynamic/GetQueryReplaceData", kriterler)
        .then((response) => {
          const satirlar = JSON.parse(response.data.data.dataJson);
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

      const odemeMethodu = this.payment.method || "";

      let hedefOdemeTuru = "";
      if (odemeMethodu === "cash") {
        hedefOdemeTuru = "N";
      } else if (
        odemeMethodu === "card" ||
        odemeMethodu === "transfer" ||
        odemeMethodu === "mixed"
      ) {
        hedefOdemeTuru = "D";
      }

      if (!hedefOdemeTuru) {
        this.$vs.notify({
          title: "Uyarı",
          text: "Lütfen geçerli bir ödeme türü seçiniz.",
          color: "warning",
          position: "top-center",
        });
        return;
      }
      console.log(this.kasaList);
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

      console.log("Gönderilen model:", jsonconvert);

      await this.$http
        .post("Com/RunMacroWithAuth", request)
        .then(async (response0) => {
          console.log(response0);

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
          console.log(this.kasaList);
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
        console.log(userData.email);
        const response = await this.$http.post(
          "v1/Dynamic/GetQueryReplaceData",
          kriterler
        );

        const satirlar = JSON.parse(response.data.data.dataJson || "[]");
        console.log(satirlar);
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
  overflow-y: auto;
}

.pos-left-grid {
  display: grid;
  grid-template-rows: auto 1fr auto;
  gap: 5px;
  height: 100%;
}

.pos-cart-area {
  overflow: auto;
  min-height: 0;
}

.pos-summary-area {
  border-top: 1px solid #ececec;
  padding-top: 5px;
  display: flex;
  flex-direction: column;
  justify-content: center;
}

.pos-benefits {
  border-top: 1px dashed #dcdcdc;
  padding-top: 5px;
}

.pos-benefit-item {
  background: #f8fafc;
  border-radius: 5px;
  padding: 5px 5px;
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

.pos-mixed-info {
  padding: 5px 5px;
  border-radius: 5px;
  background: #f8fafc;
  color: #475569;
}

.pos-history-item {
  padding: 5px 5px;
  border-radius: 5px;
  background: #f8fafc;
}

.keypad-wrap {
  display: grid;
  grid-template-columns: minmax(0, 1fr) 72px;
  gap: 6px;
  width: 100%;
}

.keypad-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 6px;
}

.keypad-actions {
  min-width: 0;
}

.pos-keypad-side {
  display: grid;
  gap: 6px;
  grid-template-rows: 1fr 1fr 2fr;
  height: 100%;
}

.pos-product-list {
  height: calc(90vh - 90px);
  overflow-y: auto;
  overflow-x: hidden;
  padding-right: 4px;
}

.pos-product-item {
  width: 100%;
}

.pos-product-card {
  overflow: hidden;
}

.pos-product-row {
  justify-content: space-between;
}

.pos-product-image-col {
  width: 32%;
  padding-right: 8px;
}

.pos-product-info-col {
  width: 68%;
}

.pos-product-image {
  width: 100%;
  height: 100%;
  object-fit: contain;
}

.pos-product-code {
  color: #666;
  margin-top: 4px;
}

.pos-product-name {
  color: #222;
  word-break: break-word;
  display: -webkit-box;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.pos-product-bottom {
  justify-content: start;
  align-items: center;
}

.pos-mini-label {
  color: #666;
}

.pos-price-text {
  color: #f28c28;
}

.pos-stock-text {
  color: #28c76f;
}

.pos-add-cart-bar {
  background: linear-gradient(135deg, #2563eb, #1d4ed8);
  padding: 6px 8px;
  align-items: center;
  justify-content: flex-end;
  display: flex;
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
  box-shadow: 0 8px 20px rgba(0, 0, 0, 0.1);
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

/* POS BUTTON THEMES */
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
  background: #2563eb !important;
  border-color: #2563eb !important;
  color: #fff !important;
}

.pos-btn-info:hover >>> button,
.pos-btn-info:hover {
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

.pos-btn-refund >>> button,
.pos-btn-refund {
  background: #ea580c !important;
  border-color: #ea580c !important;
  color: #fff !important;
}

.pos-btn-refund:hover >>> button,
.pos-btn-refund:hover {
  background: #c2410c !important;
  border-color: #c2410c !important;
}

.pos-btn-hold >>> button,
.pos-btn-hold {
  background: #f59e0b !important;
  border-color: #f59e0b !important;
  color: #fff !important;
}

.pos-btn-hold:hover >>> button,
.pos-btn-hold:hover {
  background: #d97706 !important;
  border-color: #d97706 !important;
}

.pos-btn-discount >>> button,
.pos-btn-discount {
  background: #f97316 !important;
  border-color: #f97316 !important;
  color: #fff !important;
}

.pos-btn-discount:hover >>> button,
.pos-btn-discount:hover {
  background: #ea580c !important;
  border-color: #ea580c !important;
}

.pos-btn-history >>> button,
.pos-btn-history {
  background: #0f766e !important;
  border-color: #0f766e !important;
  color: #fff !important;
}

.pos-btn-history:hover >>> button,
.pos-btn-history:hover {
  background: #115e59 !important;
  border-color: #115e59 !important;
}

.pos-btn-card-action >>> button,
.pos-btn-card-action {
  background: linear-gradient(135deg, #4f46e5, #4338ca) !important;
  border-color: #4338ca !important;
  color: #fff !important;
  box-shadow: 0 8px 18px rgba(79, 70, 229, 0.18);
}

.pos-btn-card-action:hover >>> button,
.pos-btn-card-action:hover {
  background: linear-gradient(135deg, #4338ca, #3730a3) !important;
  border-color: #3730a3 !important;
}

.pos-btn-keypad >>> button,
.pos-btn-keypad {
  background: #e2e8f0 !important;
  border-color: #cbd5e1 !important;
  color: #0f172a !important;
  font-weight: 700;
}

.pos-btn-keypad:hover >>> button,
.pos-btn-keypad:hover {
  background: #cbd5e1 !important;
  border-color: #94a3b8 !important;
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

/* ödeme yöntemi butonları */
.pos-method-btn {
  transition: all 0.2s ease;
}

.pos-method-cash {
  color: #fff !important;
  border-color: #15803d !important;
}

.pos-method-card {
  color: #fff !important;
  border-color: #0f766e !important;
}

.pos-method-transfer {
  color: #fff !important;
  border-color: #0f766e !important;
}

.pos-method-mixed {
  color: #475569 !important;
  border-color: #64748b !important;
}

.pos-method-active.pos-method-cash,
.pos-method-active.pos-method-cash >>> button {
  background: #16a34a !important;
  border-color: #16a34a !important;
  color: #fff !important;
}

.pos-method-active.pos-method-card,
.pos-method-active.pos-method-card >>> button {
  background: #4f46e5 !important;
  border-color: #4f46e5 !important;
  color: #fff !important;
}

.pos-method-active.pos-method-transfer,
.pos-method-active.pos-method-transfer >>> button {
  background: #0f766e !important;
  border-color: #0f766e !important;
  color: #fff !important;
}

.pos-method-active.pos-method-mixed,
.pos-method-active.pos-method-mixed >>> button {
  background: #334155 !important;
  border-color: #334155 !important;
  color: #fff !important;
}

/* 1024 */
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

.screen-sm .keypad-wrap {
  grid-template-columns: minmax(0, 1fr) 58px;
  gap: 4px;
}

.screen-sm .keypad-grid {
  gap: 4px;
}

.screen-sm .keypad-btn {
  height: 34px;
  font-size: 0.7rem;
  font-weight: 600;
  padding: 0 !important;
}

.screen-sm .side-key-btn {
  height: 34px;
  font-size: 0.7rem;
  font-weight: 600;
  padding: 0 !important;
}

.screen-sm .enter-btn {
  height: 72px;
  font-size: 0.7rem;
  font-weight: 700;
  padding: 0 !important;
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
.screen-sm .pos-history-item,
.screen-sm .pos-benefit-item {
  font-size: 0.7rem;
}

.screen-sm .pos-product-code {
  font-size: 0.7rem;
}

.screen-sm .pos-product-name {
  font-size: 0.7rem;
}

.screen-sm .pos-mini-label,
.screen-sm .pos-price-text,
.screen-sm .pos-stock-text {
  font-size: 0.7rem;
}

.screen-sm .pos-add-cart-bar {
  font-size: 0.7rem;
}

.screen-sm .pos-text-input >>> input {
  font-size: 0.7rem !important;
}

.screen-sm .pos-cart-area >>> table th,
.screen-sm .pos-cart-area >>> table td {
  font-size: 0.7rem !important;
  white-space: nowrap;
}

.screen-sm .pos-product-list {
  display: block;
  height: calc(90vh - 78px);
}

/* 1366 */
.screen-md {
  font-size: 0.75rem;
}

.screen-md .pos-left {
  flex: 0 0 47%;
  max-width: 47%;
}

.screen-md .pos-center {
  flex: 0 0 21%;
  max-width: 21%;
}

.screen-md .pos-right {
  flex: 0 0 32%;
  max-width: 32%;
}

.screen-md .responsive-btn {
  height: 35px;
  font-size: 0.75rem;
  line-height: 1.1;
}

.screen-md .qty-btn {
  height: 26px;
  min-width: 26px;
  width: 26px;
}

.screen-md .qty-text {
  font-size: 0.75rem;
  min-width: 24px;
}

.screen-md .keypad-wrap {
  grid-template-columns: minmax(0, 1fr) 62px;
  gap: 4px;
}

.screen-md .keypad-grid {
  gap: 4px;
}

.screen-md .keypad-btn {
  height: 40px;
  font-size: 0.75rem;
  font-weight: 600;
  padding: 0 !important;
}

.screen-md .side-key-btn {
  height: 40px;
  font-size: 0.75rem;
  font-weight: 600;
  padding: 0 !important;
}

.screen-md .enter-btn {
  height: 84px;
  font-size: 0.75rem;
  font-weight: 700;
  padding: 0 !important;
}

.screen-md .pos-input-icon {
  width: 36px;
  min-width: 36px;
  height: 36px;
}

.screen-md .kalan-btn {
  min-width: 58px;
  height: 34px;
  padding: 0 8px;
  border-radius: 8px;
  font-size: 11px;
  font-weight: 700;
}

.screen-md .pos-cari-add-btn {
  min-width: 36px;
  width: 36px;
  height: 36px;
}

.screen-md .pos-product-code {
  font-size: 0.75rem;
}

.screen-md .pos-product-name {
  font-size: 0.75rem;
}

.screen-md .pos-mini-label,
.screen-md .pos-price-text,
.screen-md .pos-stock-text {
  font-size: 0.75rem;
}

.screen-md .pos-add-cart-bar {
  font-size: 0.75rem;
}

.screen-md .pos-text-input >>> input {
  height: 34px !important;
  font-size: 12px !important;
}

.screen-md .pos-cart-area >>> table th,
.screen-md .pos-cart-area >>> table td {
  font-size: 11px !important;
  white-space: nowrap;
}

.screen-md .pos-product-list {
  display: block;
  height: calc(90vh - 84px);
}

/* 1920 ve üstü */
.screen-xl {
  font-size: 1rem;
}

.screen-xl .pos-left {
  flex: 0 0 46%;
  max-width: 46%;
}

.screen-xl .pos-center {
  flex: 0 0 21%;
  max-width: 21%;
}

.screen-xl .pos-right {
  flex: 0 0 33%;
  max-width: 33%;
}

.screen-xl .responsive-btn {
  height: 42px;
  font-size: 1rem;
}

.screen-xl .qty-btn {
  height: 30px;
  min-width: 30px;
  width: 30px;
}

.screen-xl .qty-text {
  min-width: 30px;
  font-size: 1rem;
}

.screen-xl .keypad-wrap {
  grid-template-columns: minmax(0, 1fr) 125px;
  gap: 6px;
}

.screen-xl .keypad-grid {
  gap: 6px;
}

.screen-xl .keypad-btn {
  height: 52px;
  font-size: 1rem;
  font-weight: 700;
}

.screen-xl .side-key-btn {
  height: 52px;
  font-size: 1rem;
  font-weight: 700;
}

.screen-xl .enter-btn {
  height: 110px;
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
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 10px;
  height: calc(100vh - 92px);
  padding-right: 4px;
}

.screen-xl .pos-text-input >>> input {
  height: 40px !important;
  font-size: 14px !important;
}

.screen-xl .pos-cart-area >>> table th,
.screen-xl .pos-cart-area >>> table td {
  font-size: 13px !important;
  white-space: nowrap;
}

.screen-sm .pos-cari-clear-btn {
  min-width: 32px;
  width: 32px;
  height: 32px;
}

.screen-md .pos-cari-clear-btn {
  min-width: 36px;
  width: 36px;
  height: 36px;
}

.screen-xl .pos-cari-clear-btn {
  min-width: 42px;
  width: 42px;
  height: 42px;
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
</style>
