<template>
  <div>
    <div
      class="vx-row"
      style="display: flex; flex-wrap: wrap; align-items: stretch"
    >
      <div class="vx-col w-full lg:w-6/12">
        <vx-card style="height: 90vh !important" class="mb-base h-full w-full">
          <div
            class="w-full h-full"
            style="display: grid; grid-template-rows: auto 1fr auto; gap: 16px"
          >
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
                <vs-icon
                  icon-pack="feather"
                  icon="icon-hash"
                  style="color: #111"
                />
              </div>

              <vs-input
                v-model="barcodeText"
                placeholder="Barkod okutun veya yazın... (Enter)"
                class="w-full"
                autocomplete="nope"
                @focus="aktifInputDegistir('barcode')"
                @click.native="aktifInputDegistir('barcode')"
                @keyup.enter.native="keypadEnter"
              />
            </div>

            <div style="overflow: auto">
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
                          <span>
                            {{ data[indextr].KOD }}
                          </span>
                          <span class="font-bold">
                            {{ data[indextr].AD }}
                          </span>
                        </div>
                      </div>
                    </vs-td>

                    <vs-td :data="data[indextr].YENIMIKTAR">
                      <div class="flex items-center">
                        <vs-button
                          color="danger"
                          type="filled"
                          size="small"
                          icon-pack="feather"
                          icon="icon-minus"
                          style="
                            min-width: 30px;
                            width: 30px;
                            height: 30px;
                            padding: 0;
                            border-radius: 9px;
                          "
                          @click="miktarAzalt(indextr)"
                        />

                        <div
                          style="
                            min-width: 30px;
                            text-align: center;
                            font-weight: 600;
                            font-size: 13px;
                          "
                        >
                          {{ data[indextr].YENIMIKTAR }}
                        </div>
                        <vs-button
                          color="primary"
                          type="filled"
                          size="small"
                          icon-pack="feather"
                          icon="icon-plus"
                          style="
                            min-width: 30px;
                            width: 30px;
                            height: 30px;
                            padding: 0;
                            border-radius: 9px;
                          "
                          @click="miktarArtir(indextr)"
                        />
                      </div>
                    </vs-td>

                    <vs-td
                      :data="data[indextr].price"
                      style="text-align: left; vertical-align: middle"
                    >
                      {{ data[indextr].SATISFIYAT }}
                      {{ data[indextr].SATISPARABIRIMI }}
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
                          {{ data[indextr].TOPLAMTUTAR }}
                          {{ data[indextr].SATISPARABIRIMI }}
                        </span>
                      </div>
                    </vs-td>

                    <vs-td>
                      <vs-button
                        color="danger"
                        type="filled"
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
                        @click="satirSil(indextr)"
                      />
                    </vs-td>
                  </vs-tr>
                </template>
              </vs-table>
            </div>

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
                <span class="font-semibold">
                  {{ Number(araToplamTutar).toFixed(2) }} {{ paraBirmi }}
                </span>
              </div>

              <div class="flex justify-between mb-2">
                <span class="text-grey">İndirim</span>
                <span class="font-semibold text-warning">
                  {{ Number(indirimTutar).toFixed(2) }} {{ paraBirmi }}
                </span>
              </div>

              <div class="flex justify-between mb-2">
                <span class="text-grey">KDV (%8)</span>
                <span class="font-semibold">
                  {{ Number(kdvTutar).toFixed(2) }} {{ paraBirmi }}
                </span>
              </div>

              <vs-divider />

              <div class="flex justify-between">
                <span class="font-semibold">GENEL TOPLAM</span>
                <span class="font-semibold text-primary">
                  {{ Number(genelToplamTutar).toFixed(2) }} {{ paraBirmi }}
                </span>
              </div>
            </div>
          </div>
        </vx-card>
      </div>

      <div class="vx-col w-full lg:w-2/12">
        <vx-card class="mb-base h-full w-full">
          <div class="vx-row w-full">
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
                    @click="odemeYontemiSec(item.key)"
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
              <div
                :style="
                  activeInput === 'payment'
                    ? 'border-radius:12px; padding:6px; background:#f5f3ff; box-shadow:0 0 0 2px rgba(115,103,240,0.08);'
                    : 'border-radius:12px; padding:6px;'
                "
              >
                <vs-input
                  :value="currentPaymentValue"
                  class="w-full"
                  @focus="aktifInputDegistir('payment')"
                  @click.native="aktifInputDegistir('payment')"
                  @input="odemeInputTextChange"
                />
              </div>
            </div>
          </div>
          <div v-if="payment.method === 'mixed'" class="mt-2 flex gap-2">
            <vs-button color="success" @click="odemeEkle('Nakit')">
              Nakit
            </vs-button>
            <vs-button color="primary" @click="odemeEkle('Kart')">
              Kart
            </vs-button>
          </div>
          <vs-divider class="my-4" />

          <div
            class="payment-history mt-3"
            style="max-height: 120px; overflow-y: auto"
          >
            <div
              v-for="(p, index) in paymentHistory"
              :key="index"
              class="flex justify-between mb-1"
            >
              <span>{{ p.method.toUpperCase() }}</span>
              <span>{{ p.amount.toFixed(2) }} {{ paraBirmi }}</span>
            </div>

            <div class="flex justify-between font-semibold mt-2">
              <span>Kalan</span>
              <span>{{ kalanOdemeTutar.toFixed(2) }} {{ paraBirmi }}</span>
            </div>
          </div>

          <vs-divider class="my-4" />

          <div class="vx-row w-full">
            <div class="vx-col w-full mt-3">
              <div class="vx-row">
                <div class="vx-col w-8/12">
                  <div class="vx-row">
                    <div class="vx-col w-4/12 mb-2">
                      <vs-button
                        class="w-full"
                        type="filled"
                        style="height: 54px; font-size: 18px; font-weight: 600"
                        @click="keypadButtonPress('1')"
                      >
                        1
                      </vs-button>
                    </div>
                    <div class="vx-col w-4/12 mb-2">
                      <vs-button
                        class="w-full"
                        type="filled"
                        style="height: 54px; font-size: 18px; font-weight: 600"
                        @click="keypadButtonPress('2')"
                      >
                        2
                      </vs-button>
                    </div>
                    <div class="vx-col w-4/12 mb-2">
                      <vs-button
                        class="w-full"
                        type="filled"
                        style="height: 54px; font-size: 18px; font-weight: 600"
                        @click="keypadButtonPress('3')"
                      >
                        3
                      </vs-button>
                    </div>

                    <div class="vx-col w-4/12 mb-2">
                      <vs-button
                        class="w-full"
                        type="filled"
                        style="height: 54px; font-size: 18px; font-weight: 600"
                        @click="keypadButtonPress('4')"
                      >
                        4
                      </vs-button>
                    </div>
                    <div class="vx-col w-4/12 mb-2">
                      <vs-button
                        class="w-full"
                        type="filled"
                        style="height: 54px; font-size: 18px; font-weight: 600"
                        @click="keypadButtonPress('5')"
                      >
                        5
                      </vs-button>
                    </div>
                    <div class="vx-col w-4/12 mb-2">
                      <vs-button
                        class="w-full"
                        type="filled"
                        style="height: 54px; font-size: 18px; font-weight: 600"
                        @click="keypadButtonPress('6')"
                      >
                        6
                      </vs-button>
                    </div>

                    <div class="vx-col w-4/12 mb-2">
                      <vs-button
                        class="w-full"
                        type="filled"
                        style="height: 54px; font-size: 18px; font-weight: 600"
                        @click="keypadButtonPress('7')"
                      >
                        7
                      </vs-button>
                    </div>
                    <div class="vx-col w-4/12 mb-2">
                      <vs-button
                        class="w-full"
                        type="filled"
                        style="height: 54px; font-size: 18px; font-weight: 600"
                        @click="keypadButtonPress('8')"
                      >
                        8
                      </vs-button>
                    </div>
                    <div class="vx-col w-4/12 mb-2">
                      <vs-button
                        class="w-full"
                        type="filled"
                        style="height: 54px; font-size: 18px; font-weight: 600"
                        @click="keypadButtonPress('9')"
                      >
                        9
                      </vs-button>
                    </div>

                    <div class="vx-col w-4/12 mb-2">
                      <vs-button
                        class="w-full"
                        type="filled"
                        style="height: 54px; font-size: 20px; font-weight: 700"
                        @click="keypadButtonPress(',')"
                        :disabled="activeInput === 'barcode'"
                      >
                        ,
                      </vs-button>
                    </div>

                    <div class="vx-col w-4/12 mb-2">
                      <vs-button
                        class="w-full"
                        type="filled"
                        style="height: 54px; font-size: 20px; font-weight: 700"
                        @click="keypadButtonPress('0')"
                      >
                        0
                      </vs-button>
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
                      color="danger"
                      type="filled"
                      style="height: 54px; font-weight: 600"
                      @click="keypadTemizle()"
                    >
                      Sil
                    </vs-button>

                    <vs-button
                      class="w-full"
                      color="danger"
                      type="filled"
                      style="height: 54px; font-weight: 600"
                      @click="keypadSil()"
                    >
                      C
                    </vs-button>

                    <vs-button
                      class="w-full"
                      color="success"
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

          <vs-button
            color="success"
            type="filled"
            class="w-full"
            icon-pack="feather"
            icon="icon-check"
            @click="odemeyiTamamla()"
          >
            Ödemeyi Tamamla
          </vs-button>
          <vs-button
            color="danger"
            type="filled"
            class="w-full mt-3"
            icon-pack="feather"
            icon="icon-x"
            @click="odemeIptal()"
          >
            İptal
          </vs-button>
          <vs-button
            color="warning"
            type="filled"
            class="w-full mt-3"
            icon-pack="feather"
            icon="icon-refresh-ccw"
            @click="odemeIade()"
          >
            İade Al
          </vs-button>

          <vs-button
            color="primary"
            type="filled"
            class="w-full mt-3"
            icon-pack="feather"
            icon="icon-printer"
            @click="odemeFisYazdir()"
          >
            Fiş Yazdır
          </vs-button>
        </vx-card>
      </div>

      <div class="vx-col w-full lg:w-4/12">
        <vx-card class="mb-base h-full w-full">
          <div class="vx-row w-full">
            <div class="vx-col w-full">
              <vs-input
                v-model="stokSearchText"
                placeholder="Ürün ara..."
                class="w-full"
                icon-pack="feather"
                icon="icon-search"
                icon-no-border
              />
            </div>
          </div>

          <vs-divider class="my-4" />

          <div class="vx-row w-full">
            <div
              class="vx-col w-full sm:w-1/3"
              v-for="p in filteredStokList"
              :key="p.KOD"
              style="padding: 0 6px"
            >
              <vx-card
                class="mb-3 card-click"
                @click.native="sepeteUrunEkle(p)"
              >
                <div class="vx-row" style="justify-content: space-between">
                  <!-- Resim -->
                  <div class="vx-col w-full lg:w-4/12">
                    <img
                      :src="p.IMAGEURL"
                      :alt="p.name"
                      @error="
                        (e) =>
                          (e.target.src =
                            'https://link.d7ksuper.com/linkal/noimage.png')
                      "
                      style="width: 100%; height: 100%; object-fit: contain"
                    />
                  </div>

                  <!-- Sağ alan -->
                  <div class="vx-col w-full lg:w-8/12">
                    <!-- Üst bilgi -->
                    <div>
                      <div
                        style="
                          font-size: 12px;
                          color: #666;
                          margin-top: 6px;
                          max-lines: 1;
                        "
                      >
                        {{ p.KOD }}
                      </div>
                      <div
                        style="
                          color: #222;
                          font-size: 15px;
                          word-break: break-word;
                          max-lines: 2;
                        "
                      >
                        {{ p.AD }}
                      </div>
                      <vs-divider class="my-4" />
                    </div>

                    <!-- Alt bilgi -->
                    <div
                      class="vx-row"
                      style="justify-content: start; align-items: center"
                    >
                      <div class="vx-col">
                        <div style="color: #666">Birim Fiyat</div>
                        <div style="color: #f28c28; justify-content: start">
                          {{ p.SATISFIYAT }} {{ p.SATISPARABIRIMI }}
                        </div>
                      </div>

                      <div class="vx-col">
                        <div style="color: #666">Miktar</div>
                        <div style="color: #28c76f; justify-content: flex-end">
                          {{ p.STOKMIKTAR > 0 ? p.STOKMIKTAR : "0" }}
                          {{ p.BIRIM }}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <div
                  class="vx-row mt-2"
                  style="
                    background-color: #0277bd;
                    padding: 7px;
                    align-items: center;
                    justify-content: end;
                  "
                >
                  <vs-icon
                    class="mr-2"
                    icon-pack="feather"
                    icon="icon-shopping-cart"
                    style="color: white; font-size: 14px"
                  />
                  <span style="color: white">Sepete Ekle</span>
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
      barcodeText: "",
      stokSearchText: "",
      araToplamTutar: 0,
      kdvTutar: 0,
      indirimTutar: 0,
      genelToplamTutar: 0,
      paraBirmi: "₺",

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

      stokList: [],
      selectedStokList: [],
      paymentHistory: [],
    };
  },
  created() {
    this.stoklariGetir();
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
    kalanOdemeTutar() {
      const paid = this.paymentHistory.reduce((sum, p) => sum + p.amount, 0);
      return Math.max(this.genelToplamTutar - paid, 0);
    },
  },
  methods: {
    aktifInputDegistir(value) {
      this.activeInput = value;
    },
    odemeYontemiSec(method) {
      this.payment.method = method;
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
    keypadEnter() {
      if (this.activeInput === "barcode") {
        return;
      }

      if (this.activeInput === "payment") {
      }
    },
    sepeteUrunEkle(stockItem) {
      if (!stockItem || Number(stockItem.STOKMIKTAR || 0) <= 0) {
        this.$vs.notify({
          title: "Uyarı",
          text: "Ürün stokta yok.",
          color: "danger",
          position: "top-center",
        });
        return;
      }

      const existing = this.selectedStokList.find(
        (x) => x.KOD === stockItem.KOD
      );

      if (existing) {
        const currentQty = Number(existing.YENIMIKTAR || 0);
        const maxQty = Number(existing.STOKMIKTAR || 0);

        if (currentQty + 1 > maxQty) {
          // İstersen burada uyarı ver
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

      const YENIMIKTAR = Number(item.YENIMIKTAR || 0);
      if (YENIMIKTAR <= 1) {
        this.satirSil(index);
        return;
      }

      item.YENIMIKTAR = YENIMIKTAR - 1;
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
    hesaplaTutarlar() {
      let araToplam = 0;

      this.selectedStokList.forEach((item) => {
        const miktar = Number(item.YENIMIKTAR || 0);
        const fiyat = Number(item.SATISFIYAT || 0);

        const toplam = miktar * fiyat;

        // item içine de yaz (opsiyonel ama iyi olur)
        item.TOPLAMTUTAR = toplam;

        araToplam += toplam;
      });

      this.araToplamTutar = araToplam;

      // %1 KDV
      this.kdvTutar = araToplam * 0.08;

      // indirim (şimdilik 0)
      this.indirimTutar = 0;

      // genel toplam
      this.genelToplamTutar =
        this.araToplamTutar + this.kdvTutar - this.indirimTutar;
    },
    async stoklariGetir() {
      const kriterler = {
        queryKey: "MagazaSatis2Stoklar",
      };
      await this.$http
        .post("v1/Dynamic/GetQueryReplaceData", kriterler)
        .then((response) => {
          var satirlar = JSON.parse(response.data.data.dataJson);
          this.stokList = satirlar;
        });
    },
    odemeEkle(method) {
      const amount = Number(this.payment[this.currentPaymentKey] || 0);
      if (!amount || amount <= 0) {
        this.$vs.notify({
          title: "Hata",
          text: "Lütfen geçerli bir tutar girin!",
          color: "danger",
          position: "top-center",
        });
        return;
      }

      this.paymentHistory.push({
        method: method,
        amount: amount,
      });
      this.payment[this.currentPaymentKey] = "";
    },
    async odemeyiTamamla() {},
    async odemeIptal() {},
    async odemeIade() {},
    async odemeFisYazdir() {},
  },
};
</script>
<style scoped>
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
</style>
