<template>
  <div>
    <div
      class="vx-row"
      style="display: flex; flex-wrap: wrap; align-items: stretch"
    >
      <!-- SEPET -->
      <div class="vx-col w-full lg:w-6/12" style="display: flex">
        <vx-card
          style="height: 90vh !important"
          class="mb-base h-full w-full"
          title="Sepet"
        >
          <div
            class="w-full h-full"
            style="display: grid; grid-template-rows: auto 1fr auto; gap: 16px"
          >
            <!-- Barkod alanı -->
            <div
              class="w-full flex items-center"
              :style="
                activeInput === 'barcode'
                  ? 'border-radius:12px; padding:6px; background:#f8fafc; box-shadow:0 0 0 2px rgba(115,103,240,0.08);'
                  : 'border-radius:12px; padding:6px;'
              "
            >
              <div
                class="flex items-center justify-center mr-3"
                style="
                  width: 42px;
                  min-width: 42px;
                  height: 42px;
                  border-radius: 10px;
                  background: #f4f4f5;
                "
              >
                <vs-icon icon-pack="feather" icon="icon-barcode" />
              </div>

              <vs-input
                v-model="form.barcode"
                placeholder="Barkod okutun veya yazın... (Enter)"
                class="w-full"
                autocomplete="nope"
                @focus="setActiveInput('barcode')"
                @click.native="setActiveInput('barcode')"
                @keyup.enter.native="keypadEnter"
              />
            </div>

            <!-- Sepet -->
            <div style="overflow: auto">
              <vs-table :data="cartItems">
                <template slot="thead">
                  <vs-th style="text-align: left">#</vs-th>
                  <vs-th style="text-align: left">Ürün</vs-th>
                  <vs-th style="text-align: left">Seri No</vs-th>
                  <vs-th style="text-align: left">Miktar</vs-th>
                  <vs-th style="text-align: left">Birim Fiyat</vs-th>
                  <vs-th style="text-align: left">Stok</vs-th>
                  <vs-th style="text-align: left">Toplam</vs-th>
                  <vs-th style="text-align: left"></vs-th>
                </template>

                <template slot-scope="{ data }">
                  <vs-tr :key="indextr" v-for="(tr, indextr) in data">
                    <vs-td
                      :data="data[indextr].no"
                      style="text-align: left; vertical-align: middle"
                    >
                      {{ data[indextr].no }}
                    </vs-td>

                    <vs-td
                      :data="data[indextr].name"
                      style="text-align: left; vertical-align: middle"
                    >
                      <div class="flex items-center">
                        <vs-avatar
                          :src="data[indextr].image"
                          size="32px"
                          class="mr-3"
                        />
                        <div class="flex flex-col">
                          <span class="font-semibold">
                            {{ data[indextr].name }}
                          </span>
                          <span class="text-xs text-grey">
                            {{ data[indextr].code }}
                          </span>
                        </div>
                      </div>
                    </vs-td>

                    <vs-td
                      :data="data[indextr].serial"
                      style="text-align: left; vertical-align: middle"
                    >
                      <span class="text-xs">{{ data[indextr].serial }}</span>
                    </vs-td>

                    <vs-td
                      :data="data[indextr].qty"
                      style="text-align: left; vertical-align: middle"
                    >
                      <div
                        class="flex items-center"
                        style="
                          display: inline-flex;
                          align-items: center;
                          background: #f8fafc;
                          border: 1px solid #e2e8f0;
                          border-radius: 12px;
                          padding: 4px;
                          gap: 4px;
                        "
                      >
                        <vs-button
                          color="dark"
                          type="flat"
                          size="small"
                          icon-pack="feather"
                          icon="icon-minus"
                          style="
                            min-width: 30px;
                            width: 30px;
                            height: 30px;
                            padding: 0;
                            border-radius: 9px;
                            background: white;
                          "
                          @click="decreaseQty(indextr)"
                        />

                        <div
                          style="
                            min-width: 30px;
                            text-align: center;
                            font-weight: 600;
                            font-size: 13px;
                          "
                        >
                          {{ data[indextr].qty }}
                        </div>

                        <vs-button
                          color="primary"
                          type="flat"
                          size="small"
                          icon-pack="feather"
                          icon="icon-plus"
                          style="
                            min-width: 30px;
                            width: 30px;
                            height: 30px;
                            padding: 0;
                            border-radius: 9px;
                            background: white;
                          "
                          @click="increaseQty(indextr)"
                        />
                      </div>
                    </vs-td>

                    <vs-td
                      :data="data[indextr].price"
                      style="text-align: left; vertical-align: middle"
                    >
                      {{ data[indextr].price }}
                    </vs-td>

                    <vs-td
                      :data="data[indextr].stockQty"
                      style="text-align: left; vertical-align: middle"
                    >
                      {{ data[indextr].stockQty }}
                    </vs-td>

                    <vs-td
                      :data="data[indextr].total"
                      style="text-align: left; vertical-align: middle"
                    >
                      <div class="flex flex-col">
                        <span class="font-semibold">
                          {{ data[indextr].total }}
                        </span>
                        <span
                          v-if="data[indextr].oldTotal"
                          class="text-xs text-grey line-through"
                        >
                          {{ data[indextr].oldTotal }}
                        </span>
                      </div>
                    </vs-td>

                    <vs-td style="text-align: left; vertical-align: middle">
                      <vs-button
                        color="danger"
                        type="flat"
                        size="small"
                        icon-pack="feather"
                        icon="icon-trash"
                        style="
                          min-width: 30px;
                          width: 30px;
                          height: 30px;
                          padding: 0;
                          border-radius: 9px;
                        "
                        @click="removeCartItem(indextr)"
                      />
                    </vs-td>
                  </vs-tr>
                </template>
              </vs-table>
            </div>

            <!-- Toplam -->
            <div
              style="
                border-top: 1px solid #ececec;
                padding-top: 12px;
                display: flex;
                flex-direction: column;
                justify-content: center;
              "
            >
              <div class="flex justify-between mb-2">
                <span class="text-grey">Ara Toplam</span>
                <span class="font-semibold">{{ totals.subTotal }}</span>
              </div>

              <div class="flex justify-between mb-2">
                <span class="text-grey">İndirim</span>
                <span class="font-semibold text-warning">
                  {{ totals.discount }}
                </span>
              </div>

              <div class="flex justify-between mb-2">
                <span class="text-grey">KDV</span>
                <span class="font-semibold">{{ totals.kdv }}</span>
              </div>

              <vs-divider />

              <div class="flex justify-between">
                <span class="font-semibold">GENEL TOPLAM</span>
                <span class="font-semibold text-primary">
                  {{ totals.netTotal }}
                </span>
              </div>
            </div>
          </div>
        </vx-card>
      </div>

      <!-- ÖDEME -->
      <div class="vx-col w-full lg:w-2/12" style="display: flex">
        <vx-card class="mb-base h-full w-full" title="Ödeme">
          <vs-divider class="my-4" />

          <div class="vx-row w-full">
            <div class="vx-col w-full">
              <span class="text-xs text-grey">Ödeme Yöntemi</span>
            </div>

            <div class="vx-col w-full mt-3">
              <div class="vx-row">
                <div
                  class="vx-col w-1/2 mb-2"
                  v-for="item in paymentOptions"
                  :key="item.key"
                >
                  <vs-button
                    :key="item.key + '-' + payment.method"
                    class="w-full"
                    :color="item.color"
                    :type="payment.method === item.key ? 'filled' : 'border'"
                    @click="selectPaymentMethod(item.key)"
                  >
                    {{ item.label }}
                  </vs-button>
                </div>
              </div>
            </div>
          </div>

          <vs-divider class="my-4" />

          <div class="vx-row w-full">
            <div class="vx-col w-full">
              <span class="text-xs text-grey">Girilen Tutar</span>

              <div
                :style="
                  activeInput === 'payment'
                    ? 'border-radius:12px; padding:6px; background:#f5f3ff; box-shadow:0 0 0 2px rgba(115,103,240,0.08);'
                    : 'border-radius:12px; padding:6px;'
                "
              >
                <vs-input
                  :value="currentPaymentValue"
                  :placeholder="paymentMethodLabel + ' tutarı girin'"
                  class="w-full"
                  @focus="setActiveInput('payment')"
                  @click.native="setActiveInput('payment')"
                  @input="onPaymentInput"
                />
              </div>
            </div>
          </div>

          <vs-divider class="my-4" />

          <div class="vx-row w-full">
            <div class="vx-col w-full">
              <span class="text-xs text-grey">
                Tuş Takımı
                <span v-if="activeInput === 'barcode'"> - Barkod Aktif</span>
                <span v-else> - {{ paymentMethodLabel }} Aktif</span>
              </span>
            </div>

            <div class="vx-col w-full mt-3">
              <div class="vx-row">
                <div class="vx-col w-8/12">
                  <div class="vx-row">
                    <div class="vx-col w-4/12 mb-2">
                      <vs-button
                        class="w-full"
                        type="border"
                        style="height: 54px; font-size: 18px; font-weight: 600"
                        @click="keypadPress('1')"
                      >
                        1
                      </vs-button>
                    </div>
                    <div class="vx-col w-4/12 mb-2">
                      <vs-button
                        class="w-full"
                        type="border"
                        style="height: 54px; font-size: 18px; font-weight: 600"
                        @click="keypadPress('2')"
                      >
                        2
                      </vs-button>
                    </div>
                    <div class="vx-col w-4/12 mb-2">
                      <vs-button
                        class="w-full"
                        type="border"
                        style="height: 54px; font-size: 18px; font-weight: 600"
                        @click="keypadPress('3')"
                      >
                        3
                      </vs-button>
                    </div>

                    <div class="vx-col w-4/12 mb-2">
                      <vs-button
                        class="w-full"
                        type="border"
                        style="height: 54px; font-size: 18px; font-weight: 600"
                        @click="keypadPress('4')"
                      >
                        4
                      </vs-button>
                    </div>
                    <div class="vx-col w-4/12 mb-2">
                      <vs-button
                        class="w-full"
                        type="border"
                        style="height: 54px; font-size: 18px; font-weight: 600"
                        @click="keypadPress('5')"
                      >
                        5
                      </vs-button>
                    </div>
                    <div class="vx-col w-4/12 mb-2">
                      <vs-button
                        class="w-full"
                        type="border"
                        style="height: 54px; font-size: 18px; font-weight: 600"
                        @click="keypadPress('6')"
                      >
                        6
                      </vs-button>
                    </div>

                    <div class="vx-col w-4/12 mb-2">
                      <vs-button
                        class="w-full"
                        type="border"
                        style="height: 54px; font-size: 18px; font-weight: 600"
                        @click="keypadPress('7')"
                      >
                        7
                      </vs-button>
                    </div>
                    <div class="vx-col w-4/12 mb-2">
                      <vs-button
                        class="w-full"
                        type="border"
                        style="height: 54px; font-size: 18px; font-weight: 600"
                        @click="keypadPress('8')"
                      >
                        8
                      </vs-button>
                    </div>
                    <div class="vx-col w-4/12 mb-2">
                      <vs-button
                        class="w-full"
                        type="border"
                        style="height: 54px; font-size: 18px; font-weight: 600"
                        @click="keypadPress('9')"
                      >
                        9
                      </vs-button>
                    </div>

                    <div class="vx-col w-4/12 mb-2">
                      <vs-button
                        class="w-full"
                        type="border"
                        style="height: 54px; font-size: 20px; font-weight: 700"
                        @click="keypadPress(',')"
                        :disabled="activeInput === 'barcode'"
                      >
                        ,
                      </vs-button>
                    </div>

                    <div class="vx-col w-4/12 mb-2">
                      <vs-button
                        class="w-full"
                        type="border"
                        style="height: 54px; font-size: 20px; font-weight: 700"
                        @click="keypadPress('0')"
                      >
                        0
                      </vs-button>
                    </div>

                    <div class="vx-col w-4/12 mb-2">
                      <div
                        style="
                          height: 54px;
                          border: 1px dashed transparent;
                          border-radius: 10px;
                        "
                      ></div>
                    </div>
                  </div>
                </div>

                <div class="vx-col w-4/12">
                  <div
                    style="
                      display: grid;
                      grid-template-rows: 54px 54px 116px;
                      gap: 8px;
                    "
                  >
                    <vs-button
                      class="w-full"
                      color="dark"
                      type="filled"
                      style="height: 54px; font-weight: 600"
                      @click="keypadBackspace()"
                    >
                      Sil
                    </vs-button>

                    <vs-button
                      class="w-full"
                      color="dark"
                      type="filled"
                      style="height: 54px; font-weight: 600"
                      @click="keypadClear()"
                    >
                      C
                    </vs-button>

                    <vs-button
                      class="w-full"
                      color="dark"
                      type="filled"
                      style="height: 116px; font-weight: 700; font-size: 16px"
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

          <div class="vx-row w-full">
            <div class="vx-col w-full">
              <vs-button
                color="success"
                type="filled"
                class="w-full"
                icon-pack="feather"
                icon="icon-check"
              >
                Ödemeyi Tamamla
              </vs-button>
            </div>
          </div>

          <div class="vx-row w-full mt-3">
            <div class="vx-col w-1/2">
              <vs-button
                color="warning"
                type="filled"
                class="w-full"
                icon-pack="feather"
                icon="icon-refresh-ccw"
              >
                İade Al
              </vs-button>
            </div>

            <div class="vx-col w-1/2">
              <vs-button
                color="primary"
                type="filled"
                class="w-full"
                icon-pack="feather"
                icon="icon-printer"
              >
                Fiş Yazdır
              </vs-button>
            </div>
          </div>

          <div class="vx-row w-full mt-3">
            <div class="vx-col w-1/2">
              <vs-button
                color="dark"
                type="filled"
                class="w-full"
                icon-pack="feather"
                icon="icon-pause"
              >
                Beklet
              </vs-button>
            </div>

            <div class="vx-col w-1/2">
              <vs-button
                color="danger"
                type="filled"
                class="w-full"
                icon-pack="feather"
                icon="icon-x"
              >
                İptal
              </vs-button>
            </div>
          </div>
        </vx-card>
      </div>

      <!-- STOK -->
      <div class="vx-col w-full lg:w-4/12" style="display: flex">
        <vx-card class="mb-base h-full w-full" title="Stok">
          <div class="vx-row w-full">
            <div class="vx-col w-full">
              <vs-input
                v-model="stock.search"
                placeholder="Ürün ara..."
                class="w-full"
                icon-pack="feather"
                icon="icon-search"
                icon-no-border
              />
            </div>

            <div class="vx-col w-full mt-4">
              <div class="flex flex-wrap">
                <vs-button
                  size="small"
                  type="border"
                  color="primary"
                  class="mr-2 mb-2"
                >
                  Tümü
                </vs-button>
                <vs-button
                  size="small"
                  type="border"
                  color="success"
                  class="mr-2 mb-2"
                >
                  Gıda
                </vs-button>
                <vs-button
                  size="small"
                  type="border"
                  color="primary"
                  class="mr-2 mb-2"
                >
                  Kıyafet
                </vs-button>
                <vs-button
                  size="small"
                  type="border"
                  color="warning"
                  class="mr-2 mb-2"
                >
                  İçecek
                </vs-button>
                <vs-button
                  size="small"
                  type="border"
                  color="dark"
                  class="mr-2 mb-2"
                >
                  Temizlik
                </vs-button>
              </div>
            </div>
          </div>

          <vs-divider class="my-4" />
          <div class="vx-row w-full">
            <div
              class="vx-col w-full sm:w-1/3"
              v-for="p in filteredStockItems"
              :key="p.id"
            >
              <vx-card
                class="mb-base"
                title=""
                style="cursor: pointer; overflow: hidden"
                @click.native="addStockItemToCart(p)"
              >
                <div
                  style="
                    display: grid;
                    grid-template-rows: auto 48px;
                    min-height: 200px;
                    margin: -1.5rem;
                  "
                >
                  <!-- Üst içerik -->
                  <div style="padding: 18px">
                    <div
                      style="
                        display: grid;
                        grid-template-columns: 90px 1fr;
                        gap: 16px;
                        min-height: 120px;
                      "
                    >
                      <!-- Resim -->
                      <div
                        style="
                          width: 90px;
                          height: 120px;
                          border: 2px solid #111;
                          display: flex;
                          align-items: center;
                          justify-content: center;
                          overflow: hidden;
                          background: #fff;
                        "
                      >
                        <img
                          :src="
                            p.image ||
                            'https://via.placeholder.com/90x120?text=Resim'
                          "
                          :alt="p.name"
                          style="width: 100%; height: 100%; object-fit: cover"
                        />
                      </div>

                      <!-- Sağ alan -->
                      <div
                        style="
                          display: grid;
                          grid-template-rows: 1fr auto;
                          min-width: 0;
                          height: 120px;
                        "
                      >
                        <!-- Üst bilgi -->
                        <div>
                          <div
                            style="
                              font-size: 16px;
                              font-weight: 700;
                              line-height: 20px;
                              color: #222;
                              word-break: break-word;
                            "
                          >
                            {{ p.name }}
                          </div>

                          <div
                            style="
                              font-size: 13px;
                              color: #666;
                              margin-top: 6px;
                            "
                          >
                            {{ p.barcode }}
                          </div>
                        </div>

                        <!-- Alt bilgi -->
                        <div
                          style="
                            display: flex;
                            align-items: flex-end;
                            justify-content: space-between;
                            gap: 12px;
                          "
                        >
                          <div>
                            <div
                              style="
                                font-size: 12px;
                                color: #666;
                                margin-bottom: 4px;
                              "
                            >
                              Birim Fiyat
                            </div>
                            <div
                              style="
                                font-size: 15px;
                                font-weight: 700;
                                color: #f28c28;
                              "
                            >
                              {{ p.price }}
                            </div>
                          </div>

                          <div style="text-align: right">
                            <div
                              style="
                                font-size: 12px;
                                color: #666;
                                margin-bottom: 4px;
                              "
                            >
                              Miktar
                            </div>
                            <div
                              style="
                                font-size: 14px;
                                font-weight: 700;
                                color: #28c76f;
                              "
                            >
                              {{ p.stock > 0 ? p.stock : "0" }}
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  <!-- Alt mor şerit -->
                  <div
                    style="
                      background: #5b5ce2;
                      display: flex;
                      align-items: center;
                      justify-content: flex-end;
                      padding: 0 18px;
                    "
                  >
                    <div
                      style="
                        display: flex;
                        align-items: center;
                        gap: 8px;
                        color: white;
                        font-size: 14px;
                        font-weight: 700;
                      "
                    >
                      <vs-icon
                        icon-pack="feather"
                        icon="icon-shopping-cart"
                        style="color: white; font-size: 14px"
                      />
                      <span style="color: white">Sepete Ekle</span>
                    </div>
                  </div>
                </div>
              </vx-card>
            </div>
          </div>
        </vx-card>
      </div>
    </div>
  </div>
</template>

<script>
import vSelect from "vue-select";

export default {
  name: "MagazaSatis2",
  components: {
    vSelect,
  },
  data() {
    return {
      activeInput: "barcode",
      form: {
        barcode: "",
        discountTl: "",
      },
      paymentOptions: [
        { key: "cash", label: "Nakit", color: "success" },
        { key: "card", label: "Kart", color: "primary" },
        { key: "mixed", label: "Nakit + Kart", color: "warning" },
        { key: "transfer", label: "Havale/EFT", color: "dark" },
      ],
      payment: {
        method: "card",
        cashValue: "",
        cardValue: "",
        mixedValue: "",
        transferValue: "",
      },
      cartItems: [
        {
          no: 1,
          code: "8682030183123",
          serial: "SR-0001-001",
          name: "Levi's 501 Jean",
          tag: "KIYAFET",
          qty: 1,
          price: "₺899,00",
          stockQty: "12",
          total: "₺899,00",
          image: "https://via.placeholder.com/40x40?text=LJ",
        },
        {
          no: 2,
          code: "8690632091892",
          serial: "SR-0002-001",
          name: "Danone Aktivia 500g",
          tag: "GIDA",
          qty: 2,
          price: "₺45,50",
          stockQty: "48",
          total: "₺91,00",
          image: "https://via.placeholder.com/40x40?text=DA",
        },
        {
          no: 3,
          code: "8690637000012",
          serial: "SR-0003-001",
          name: "Lipton Çay 100'lü",
          tag: "GIDA",
          qty: 1,
          price: "₺65,00",
          stockQty: "20",
          total: "₺58,50",
          oldTotal: "₺65,00",
          image: "https://via.placeholder.com/40x40?text=LC",
        },
      ],
      totals: {
        subTotal: "₺1.055,00",
        discount: "-₺6,50",
        kdv: "₺189,90",
        netTotal: "₺1.238,40",
      },
      payment: {
        method: "card",
        cashValue: "",
        cardValue: "",
        mixedValue: "",
        transferValue: "",
      },
      stock: {
        search: "",
        items: [
          {
            id: 1,
            name: "Levi's 501 Jean",
            barcode: "8682030183123",
            price: "₺899,00",
            stock: 12,
            image: "https://via.placeholder.com/60x60?text=LJ",
          },
          {
            id: 2,
            name: "Danone Aktivia 500g",
            barcode: "8690632091892",
            price: "₺45,50",
            stock: 48,
            image: "https://via.placeholder.com/60x60?text=DA",
          },
          {
            id: 3,
            name: "Nike Air T-Shirt",
            barcode: "1234500000001",
            price: "₺599,00",
            stock: 8,
            image: "https://via.placeholder.com/60x60?text=NK",
          },
          {
            id: 4,
            name: "Ülker Çikolata 80g",
            barcode: "8690504012381",
            price: "₺29,50",
            stock: 0,
            image: "https://via.placeholder.com/60x60?text=UL",
          },
        ],
      },
    };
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
    paymentMethodLabel() {
      if (this.payment.method === "cash") return "Nakit";
      if (this.payment.method === "card") return "Kart";
      if (this.payment.method === "mixed") return "Nakit + Kart";
      if (this.payment.method === "transfer") return "Havale/EFT";
      return "Ödeme";
    },
    filteredStockItems() {
      const text = (this.stock.search || "").toLowerCase().trim();
      if (!text) return this.stock.items;

      return this.stock.items.filter((x) => {
        const name = (x.name || "").toLowerCase();
        const barcode = (x.barcode || "").toLowerCase();
        return name.includes(text) || barcode.includes(text);
      });
    },
  },
  methods: {
    setActiveInput(value) {
      this.activeInput = value;
    },
    selectPaymentMethod(method) {
      this.payment.method = method;
      this.setActiveInput("payment");
    },

    onPaymentInput(val) {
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

    keypadPress(val) {
      if (this.activeInput === "barcode") {
        this.form.barcode = (this.form.barcode || "") + val;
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

    keypadBackspace() {
      if (this.activeInput === "barcode") {
        this.form.barcode = (this.form.barcode || "").slice(0, -1);
        return;
      }

      if (this.activeInput === "payment") {
        this.payment[this.currentPaymentKey] = (
          this.payment[this.currentPaymentKey] || ""
        ).slice(0, -1);
      }
    },

    keypadClear() {
      if (this.activeInput === "barcode") {
        this.form.barcode = "";
        return;
      }

      if (this.activeInput === "payment") {
        this.payment[this.currentPaymentKey] = "";
      }
    },

    keypadEnter() {
      if (this.activeInput === "barcode") {
        this.barcodeAddProduct();
        return;
      }

      if (this.activeInput === "payment") {
        console.log(
          "Ödeme tutarı onaylandı:",
          this.payment[this.currentPaymentKey]
        );
      }
    },

    barcodeAddProduct() {
      const barcode = (this.form.barcode || "").trim();
      if (!barcode) return;

      const stockItem = this.stock.items.find((x) => x.barcode === barcode);

      if (!stockItem) {
        alert("Barkoda ait ürün bulunamadı.");
        return;
      }

      const existing = this.cartItems.find((x) => x.code === barcode);

      if (existing) {
        existing.qty = Number(existing.qty || 0) + 1;
      } else {
        this.cartItems.push({
          no: this.cartItems.length + 1,
          code: stockItem.barcode,
          serial: "-",
          name: stockItem.name,
          tag: "",
          qty: 1,
          price: stockItem.price,
          stockQty: String(stockItem.stock),
          total: stockItem.price,
          image: "https://via.placeholder.com/40x40?text=PR",
        });
      }

      this.form.barcode = "";
    },

    addStockItemToCart(stockItem) {
      if (!stockItem || Number(stockItem.stock || 0) <= 0) {
        alert("Ürün stokta yok.");
        return;
      }

      const existing = this.cartItems.find((x) => x.code === stockItem.barcode);

      if (existing) {
        existing.qty = Number(existing.qty || 0) + 1;
      } else {
        this.cartItems.push({
          no: this.cartItems.length + 1,
          code: stockItem.barcode,
          serial: "-",
          name: stockItem.name,
          tag: "",
          qty: 1,
          price: stockItem.price,
          stockQty: String(stockItem.stock),
          total: stockItem.price,
          image: "https://via.placeholder.com/40x40?text=PR",
        });
      }
    },

    increaseQty(index) {
      const item = this.cartItems[index];
      if (!item) return;
      item.qty = Number(item.qty || 0) + 1;
    },

    decreaseQty(index) {
      const item = this.cartItems[index];
      if (!item) return;

      const qty = Number(item.qty || 0);
      if (qty <= 1) {
        this.removeCartItem(index);
        return;
      }

      item.qty = qty - 1;
    },

    removeCartItem(index) {
      this.cartItems.splice(index, 1);
      this.reOrderCart();
    },

    reOrderCart() {
      this.cartItems = this.cartItems.map((item, index) => ({
        ...item,
        no: index + 1,
      }));
    },
  },
};
</script>
