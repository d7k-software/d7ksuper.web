<template>
  <div>
    <div class="vx-row">
      <div class="vx-col w-full lg:w-8/12"></div>
      <div class="vx-col w-full lg:w-2/12">
        <vs-input class="w-full" type="number" v-model="doviz.kur" label="Kur Bilgisi TL"></vs-input>
      </div>
      <div class="vx-col w-full lg:w-2/12">
        <vs-select autocomplete class="w-full" v-model="doviz.tip" label="Kur Tip">
          <vs-select-item value="USD" text="USD" />
          <vs-select-item value="EUR" text="EUR" />
        </vs-select>
      </div>
    </div>
    <hr class="mt-3" />
    <div class="vx-row mt-2">
      <!-- Maliyet Hesaplama -->
      <div class="vx-col w-full lg:w-2/12">
        <div class="vx-row mt-2">
          <div class="vx-col w-full" style="text-align:center">
            <h6>Maliyet Hesabı</h6>
          </div>
        </div>
        <hr class="mt-2" />
        <div class="vx-row mt-2">
          <div class="vx-col w-full">
            <vs-select
              autocomplete
              class="w-full"
              v-model="giris.konteynir"
              label="Konteynır Seçimi"
            >
              <vs-select-item :value="20" text="20" />
              <vs-select-item :value="28" text="28" />
              <vs-select-item :value="68" text="68" />
            </vs-select>
          </div>
        </div>

        <div class="vx-row mt-2">
          <div class="vx-col w-full">
            <vs-input class="w-full" type="number" v-model="giris.kilogw" label="Kilo G.W."></vs-input>
          </div>
        </div>

        <div class="vx-row mt-2">
          <div class="vx-col w-full">
            <vs-input
              class="w-full"
              type="number"
              v-model="giris.urunBirimKiymeti"
              label="Ürün Birim Kıymeti"
            ></vs-input>
          </div>
        </div>
        <div class="vx-row mt-2">
          <div class="vx-col w-full">
            <vs-input
              class="w-full"
              type="number"
              v-model="giris.koliIcAdet"
              label="Ürün Koli İçi Adet"
            ></vs-input>
          </div>
        </div>
        <div class="vx-row mt-2">
          <div class="vx-col w-full">
            <vs-input class="w-full" type="number" v-model="giris.koliCbm" label="Koli CBM"></vs-input>
          </div>
        </div>
        <div class="vx-row mt-2">
          <div class="vx-col w-full">
            <vs-input
              class="w-full"
              type="number"
              v-model="koliAdeti"
              disabled
              style="color:red"
              label="Koli Adeti"
            ></vs-input>
          </div>
        </div>
        <div class="vx-row mt-2">
          <div class="vx-col w-full">
            <vs-input
              class="w-full"
              type="number"
              disabled
              v-model="urunAdeti"
              style="color:red"
              label="Ürün Adeti"
            ></vs-input>
          </div>
        </div>
        <div class="vx-row mt-2">
          <div class="vx-col w-full">
            <vs-input
              class="w-full"
              type="number"
              v-model="urunKilosu"
              disabled
              style="color:red"
              label="Ürün Kilosu"
            ></vs-input>
          </div>
        </div>
        <div class="vx-row mt-2">
          <div class="vx-col w-full">
            <vs-input
              class="w-full"
              disabled
              v-model="faturaBedeli"
              style="color:red"
              :label="`Fatura Bedeli (${doviz.tip})`"
            ></vs-input>
          </div>
        </div>
        <div class="vx-row mt-2">
          <div class="vx-col w-full">
            <vs-input
              class="w-full"
              disabled
              v-model="cifDeger"
              style="color:red"
              :label="`CIF Değer (${doviz.tip})`"
            ></vs-input>
          </div>
        </div>
        <div class="vx-row mt-2">
          <div class="vx-col w-full">
            <vs-input
              class="w-full"
              disabled
              v-model="gozetimKıymeti"
              style="color:red"
              :label="`Gözetim Kıymeti (${doviz.tip})`"
            ></vs-input>
          </div>
        </div>

        <div class="vx-row mt-2">
          <div class="vx-col w-full">
            <vs-input
              class="w-full"
              disabled
              v-model="secilecekKıymet"
              style="color:red"
              label="Seçilecek Kıymet TL"
            ></vs-input>
          </div>
        </div>

        <div class="vx-row mt-4">
          <div class="vx-col w-full lg:w-6/12"></div>
          <div class="vx-col w-full lg:w-6/12"></div>
        </div>
      </div>
      <!-- Vergi Hesaplama -->
      <div class="vx-col w-full lg:w-2/12">
        <div class="vx-row mt-2">
          <div class="vx-col w-full" style="text-align:center">
            <h6>Vergi Hesabı</h6>
          </div>
        </div>
        <hr class="mt-2" />

        <div class="vx-row mt-2">
          <div class="vx-col w-full">
            <vs-input
              class="w-full"
              v-model="gumrukVergisi"
              label="Gümrük Vergisi TL"
              disabled
              style="color:red"
            ></vs-input>
          </div>
        </div>
        <div class="vx-row mt-2">
          <div class="vx-col w-full">
            <vs-input
              class="w-full"
              v-model="ilaveGumrukVergisi"
              label="İlave Gümrük Vergisi TL"
              disabled
              style="color:red"
            ></vs-input>
          </div>
        </div>
        <div class="vx-row mt-2">
          <div class="vx-col w-full">
            <vs-input class="w-full" v-model="kdvHesabi" label="KDV TL" disabled style="color:red"></vs-input>
          </div>
        </div>
        <div class="vx-row mt-2">
          <div class="vx-col w-full">
            <vs-input
              class="w-full"
              v-model="vergiToplam"
              label="Vergiler Toplamı TL"
              disabled
              style="color:red"
            ></vs-input>
          </div>
        </div>
      </div>
      <!-- Hesap Sonucu -->
      <div class="vx-col w-full lg:w-2/12">
        <div class="vx-row mt-2">
          <div class="vx-col w-full" style="text-align:center">
            <h6>Sonuç Alanı</h6>
          </div>
        </div>
        <hr class="mt-2" />

        <div class="vx-row mt-2">
          <div class="vx-col w-full">
            <vs-input
              class="w-full"
              v-model="giderlerToplami"
              label="Giderler Toplamı TL"
              disabled
              style="color:red"
            ></vs-input>
          </div>
        </div>
        <div class="vx-row mt-2">
          <div class="vx-col w-full">
            <vs-input class="w-full" v-model="katsayi" label="Katsayi %" disabled style="color:red"></vs-input>
          </div>
        </div>
        <div class="vx-row mt-2">
          <div class="vx-col w-full">
            <vs-input
              class="w-full"
              v-model="turkiyeMaliyeti"
              label="Türkiye Maliyeti TL"
              disabled
              style="color:red"
            ></vs-input>
          </div>
        </div>
      </div>
      <!-- Mevzuat Vergiler -->
      <div class="vx-col w-full lg:w-2/12">
        <div class="vx-row mt-2">
          <div class="vx-col w-full lg:w-6/12" style="text-align:center">
            <h6>Mevzuat</h6>
          </div>
          <div class="vx-col w-full lg:w-6/12">
            <vs-button
              color="warning"
              size="small"
              class="w-full"
              style="float: right !important"
              @click="vergileriGuncelle()"
            >Güncelle</vs-button>
          </div>
        </div>
        <hr class="mt-2" />
        <div class="vx-row">
          <div class="vx-col w-full">
            <div class="vx-row">
              <div class="vx-col w-full">
                <vs-input
                  class="w-full"
                  type="number"
                  v-model="vergi.gumruk"
                  label="Gümrük Vergisi %"
                  disabled
                ></vs-input>
              </div>
            </div>
          </div>
        </div>
        <div class="vx-row mt-2">
          <div class="vx-col w-full">
            <div class="vx-row">
              <div class="vx-col w-full">
                <vs-input
                  class="w-full"
                  type="number"
                  v-model="vergi.ekVergi"
                  label="Ek Vergi %"
                  disabled
                ></vs-input>
              </div>
            </div>
          </div>
        </div>
        <div class="vx-row mt-2">
          <div class="vx-col w-full">
            <div class="vx-row">
              <div class="vx-col w-full">
                <vs-input
                  class="w-full"
                  type="number"
                  v-model="vergi.kdvOrani"
                  label="KDV Oranı %"
                  disabled
                ></vs-input>
              </div>
            </div>
          </div>
        </div>
        <div class="vx-row mt-2">
          <div class="vx-col w-full">
            <div class="vx-row">
              <div class="vx-col w-full">
                <vs-input
                  class="w-full"
                  type="number"
                  v-model="vergi.kgBasinaGozetim"
                  label="KG Başına Gözetim"
                  disabled
                ></vs-input>
              </div>
            </div>
          </div>
        </div>
        <div class="vx-row mt-2">
          <div class="vx-col w-full">
            <vs-input class="w-full" v-model="vergi.damgaVergisi" label="Damga Vergisi" disabled></vs-input>
          </div>
        </div>
      </div>
      <!-- Yurtici Giderler -->
      <div class="vx-col w-full lg:w-2/12">
        <div class="vx-row mt-2">
          <div class="vx-col w-full lg:w-6/12" style="text-align:center">
            <h6>Yurtiçi Giderleri</h6>
          </div>
          <div class="vx-col w-full lg:w-6/12" style="text-align:center">
            <vs-button
              color="warning"
              class="w-full"
              style="float: right !important"
              size="small"
              @click="yurticiGiderleriGuncelle()"
            >Güncelle</vs-button>
          </div>
        </div>
        <hr class="mt-2" />
        <div class="vx-row">
          <div class="vx-col w-full">
            <vs-input
              class="w-full"
              v-model="yurticiGiderler.depolamaGideri"
              label="Depolama Giderleri TL"
              disabled
              style="color:red"
            ></vs-input>
          </div>
        </div>
        <div class="vx-row mt-2">
          <div class="vx-col w-full">
            <vs-input
              class="w-full"
              v-model="yurticiGiderler.tahmilTahliye"
              label="Tahmil Tahliye TL"
              disabled
              style="color:red"
            ></vs-input>
          </div>
        </div>
        <div class="vx-row mt-2">
          <div class="vx-col w-full">
            <vs-input
              class="w-full"
              v-model="yurticiGiderler.diger"
              label="Diğer TL"
              disabled
              style="color:red"
            ></vs-input>
          </div>
        </div>
      </div>
      <!-- Genel Giderler -->
      <div class="vx-col w-full lg:w-2/12">
        <div class="vx-row mt-2">
          <div class="vx-col w-full lg:w-6/12" style="text-align:center">
            <h6>Genel Giderleri</h6>
          </div>
          <div class="vx-col w-full lg:w-6/12" style="text-align:center">
            <vs-button
              color="warning"
              class="w-full"
              style="float: right !important"
              size="small"
              @click="genelGiderlerGuncelle()"
            >Güncelle</vs-button>
          </div>
        </div>
        <hr class="mt-2" />
        <div class="vx-row">
          <div class="vx-col w-full">
            <vs-input
              class="w-full"
              v-model="genelGiderToplam"
              label="Genel Giderler Toplamı TL"
              disabled
              style="color:red"
            ></vs-input>
          </div>
        </div>
      </div>
    </div>
    <vs-popup class="holamundo" title="Genel Giderleri Güncelle" :active.sync="genelGiderPopup">
      <div class="vx-row mt-2">
        <div class="vx-col w-full lg:w-6/12">
          <div class="vx-row mt-2">
            <div class="vx-col w-full">
              <vs-input class="w-full" type="number" v-model="genelGiderler.navlun" label="Navlun"></vs-input>
            </div>
          </div>
          <div class="vx-row mt-2">
            <div class="vx-col w-full">
              <vs-input
                class="w-full"
                type="number"
                v-model="genelGiderler.sigorta"
                label="Sigorta"
              ></vs-input>
            </div>
          </div>
          <div class="vx-row mt-2">
            <div class="vx-col w-full">
              <vs-input
                class="w-full"
                type="number"
                v-model="genelGiderler.nakliye"
                label="Nakliye"
              ></vs-input>
            </div>
          </div>
          <div class="vx-row mt-2">
            <div class="vx-col w-full">
              <vs-input
                class="w-full"
                type="number"
                v-model="genelGiderler.komisyon"
                label="Komisyon"
              ></vs-input>
            </div>
          </div>
          <div class="vx-row mt-2">
            <div class="vx-col w-full">
              <vs-input
                class="w-full"
                type="number"
                v-model="genelGiderler.terminalTart"
                label="Terminal Tartı"
              ></vs-input>
            </div>
          </div>
        </div>
        <div class="vx-col w-full lg:w-6/12">
          <div class="vx-row mt-2">
            <div class="vx-col w-full">
              <vs-input
                class="w-full"
                type="number"
                v-model="genelGiderler.ardiyeAktarma"
                label="Ardiye Liman içi aktarma"
              ></vs-input>
            </div>
          </div>
          <div class="vx-row mt-2">
            <div class="vx-col w-full">
              <vs-input
                class="w-full"
                type="number"
                v-model="genelGiderler.tamTespit"
                label="Tam Tespit"
              ></vs-input>
            </div>
          </div>
          <div class="vx-row mt-2">
            <div class="vx-col w-full">
              <vs-input
                class="w-full"
                type="number"
                v-model="genelGiderler.gozetimDenetim"
                label="Gözetim Denetim"
              ></vs-input>
            </div>
          </div>
          <div class="vx-row mt-2">
            <div class="vx-col w-full">
              <vs-input
                class="w-full"
                type="number"
                v-model="genelGiderler.dtsMakbuzu"
                label="DTS Makbuzu"
              ></vs-input>
            </div>
          </div>
          <div class="vx-row mt-2">
            <div class="vx-col w-full">
              <vs-input
                class="w-full"
                type="number"
                v-model="genelGiderler.geciciGuvenlik"
                label="Geçici Kabul Güvenlik Bedeli"
              ></vs-input>
            </div>
          </div>
        </div>
      </div>
      <div class="vx-row mt-5">
        <div class="vx-col w-full lg:w-3/12"></div>
        <div class="vx-col w-full lg:w-6/12">
          <vs-button
            color="success"
            class="w-full"
            style="float: right !important"
            @click="genelGiderlerKaydet()"
          >Kaydet</vs-button>
        </div>
        <div class="vx-col w-full lg:w-3/12"></div>
      </div>
    </vs-popup>
    <vs-popup class="holamundo" title="Vergileri Güncelle" :active.sync="vergilerPopup">
      <div class="vx-row">
        <div class="vx-col w-full lg:w-6/12">
          <div class="vx-row">
            <div class="vx-col w-full">
              <div class="vx-row">
                <div class="vx-col w-full">
                  <vs-input
                    class="w-full"
                    type="number"
                    v-model="vergi.gumruk"
                    label="Gümrük Vergisi %"
                  ></vs-input>
                </div>
              </div>
            </div>
          </div>
          <div class="vx-row mt-2">
            <div class="vx-col w-full">
              <div class="vx-row">
                <div class="vx-col w-full">
                  <vs-input class="w-full" type="number" v-model="vergi.ekVergi" label="Ek Vergi %"></vs-input>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div class="vx-col w-full lg:w-6/12">
          <div class="vx-row">
            <div class="vx-col w-full">
              <div class="vx-row">
                <div class="vx-col w-full">
                  <vs-input
                    class="w-full"
                    type="number"
                    v-model="vergi.kdvOrani"
                    label="KDV Oranı %"
                  ></vs-input>
                </div>
              </div>
            </div>
          </div>
          <div class="vx-row mt-2">
            <div class="vx-col w-full">
              <div class="vx-row">
                <div class="vx-col w-full">
                  <vs-input
                    class="w-full"
                    type="number"
                    v-model="vergi.kgBasinaGozetim"
                    label="KG Başına Gözetim"
                  ></vs-input>
                </div>
              </div>
              <div class="vx-row mt-2">
                <div class="vx-col w-full">
                  <vs-input class="w-full" v-model="vergi.damgaVergisi" label="Damga Vergisi TL"></vs-input>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div class="vx-row mt-5">
        <div class="vx-col w-full lg:w-3/12"></div>
        <div class="vx-col w-full lg:w-6/12">
          <vs-button
            color="success"
            class="w-full"
            style="float: right !important"
            @click="vergileriKaydet()"
          >Kaydet</vs-button>
        </div>
        <div class="vx-col w-full lg:w-3/12"></div>
      </div>
    </vs-popup>
    <vs-popup
      class="holamundo"
      title="Yurtiçi Giderleri Güncelle"
      :active.sync="yurticiGiderlerPopup"
    >
      <div class="vx-row">
        <div class="vx-col w-full lg:w-6/12">
          <div class="vx-row">
            <div class="vx-col w-full">
              <div class="vx-row">
                <div class="vx-col w-full">
                  <vs-input
                    class="w-full"
                    type="number"
                    v-model="yurticiGiderler.depolamaGideri"
                    label="Depolama Giderleri TL"
                  ></vs-input>
                </div>
              </div>
            </div>
          </div>
          <div class="vx-row mt-2">
            <div class="vx-col w-full">
              <div class="vx-row">
                <div class="vx-col w-full">
                  <vs-input
                    class="w-full"
                    type="number"
                    v-model="yurticiGiderler.tahmilTahliye"
                    label="Tahmil Tahliye TL"
                  ></vs-input>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div class="vx-col w-full lg:w-6/12">
          <div class="vx-row">
            <div class="vx-col w-full">
              <div class="vx-row">
                <div class="vx-col w-full">
                  <vs-input class="w-full" v-model="yurticiGiderler.diger" label="Diğer TL"></vs-input>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div class="vx-row mt-5">
        <div class="vx-col w-full lg:w-3/12"></div>
        <div class="vx-col w-full lg:w-6/12">
          <vs-button
            color="success"
            class="w-full"
            style="float: right !important"
            @click="yurticiGiderleriKaydet()"
          >Kaydet</vs-button>
        </div>
        <div class="vx-col w-full lg:w-3/12"></div>
      </div>
    </vs-popup>
  </div>
</template>

<script>
function parseCurrency(value) {
  if (value == "NaN") {
    value = "0,00";
  }
  if (value == 0) {
    value = "0,00";
  }
  let result = value.replace(/\./g, "").replace(",", ".");
  return parseFloat(result);
}
export default {
  props: ["url", "comp"],
  data() {
    return {
      genelGiderPopup: false,
      vergilerPopup: false,
      yurticiGiderlerPopup: false,

      giris: {
        kilogw: 0,
        urunBirimKiymeti: 0,
        koliIcAdet: 0,
        koliCbm: 0,
        konteynir: 0
      },

      doviz: {
        kur: 0,
        tip: "USD"
      },
      vergi: {
        gumruk: 0,
        ekVergi: 0,
        kdvOrani: 0,
        kgBasinaGozetim: 0,
        damgaVergisi: 0
      },
      genelGiderler: {
        navlun: 0,
        sigorta: 0,
        nakliye: 0,
        komisyon: 0,
        terminalTart: 0,
        ardiyeAktarma: 0,
        tamTespit: 0,
        gozetimDenetim: 0,
        dtsMakbuzu: 0,
        geciciGuvenlik: 0
      },
      yurticiGiderler: {
        depolamaGideri: 0,
        tahmilTahliye: 0,
        diger: 0
      }
    };
  },

  computed: {
    turkiyeMaliyeti() {
      var total = 0;

      let birimKiymati = this.giris.urunBirimKiymeti;
      let kur = this.doviz.kur;
      let katsayi = parseCurrency(this.katsayi);
      katsayi = Number(katsayi) / 100;
      katsayi = Number(katsayi) + 1;

      total = Number(birimKiymati) * Number(kur);
      total = Number(total) * Number(katsayi);

      var formatter = new Intl.NumberFormat("tr-TR", {
        style: "decimal",
        minimumFractionDigits: 2,
        maximumFractionDigits: 2
      });

      var formattedTotal = formatter.format(total);

      if (formattedTotal == "NaN") {
        formattedTotal = 0;
      }
      return formattedTotal;
    },
    katsayi() {
      var total = 0;

      let ggt = parseCurrency(this.giderlerToplami);
      let fatura = parseCurrency(this.faturaBedeli);
      total = Number(fatura) * Number(this.doviz.kur);
      total = Number(ggt) / Number(total);
      total = Number(total) * 100;

      var formatter = new Intl.NumberFormat("tr-TR", {
        style: "decimal",
        minimumFractionDigits: 2,
        maximumFractionDigits: 2
      });

      var formattedTotal = formatter.format(total);

      if (formattedTotal == "NaN") {
        formattedTotal = 0;
      }
      return formattedTotal;
    },
    giderlerToplami() {
      var total = 0;

      let ggt = parseCurrency(this.genelGiderToplam);
      let ilavegumruk = parseCurrency(this.ilaveGumrukVergisi);
      let gumruk = parseCurrency(this.gumrukVergisi);

      total = Math.ceil(Number(gumruk) + Number(ilavegumruk) + Number(ggt));

      var formatter = new Intl.NumberFormat("tr-TR", {
        style: "decimal",
        minimumFractionDigits: 2,
        maximumFractionDigits: 2
      });

      var formattedTotal = formatter.format(total);

      if (formattedTotal == "NaN") {
        formattedTotal = 0;
      }
      return formattedTotal;
    },
    vergiToplam() {
      var total = 0;

      let gumruk = parseCurrency(this.gumrukVergisi);
      let ilavegumruk = parseCurrency(this.ilaveGumrukVergisi);
      let damga = parseCurrency(this.vergi.damgaVergisi);
      let kdv = parseCurrency(this.kdvHesabi);

      total = Math.ceil(
        Number(gumruk) + Number(ilavegumruk) + Number(damga) + Number(kdv)
      );
      var formatter = new Intl.NumberFormat("tr-TR", {
        style: "decimal",
        minimumFractionDigits: 2,
        maximumFractionDigits: 2
      });

      var formattedTotal = formatter.format(total);
      if (formattedTotal == "NaN") {
        formattedTotal = 0;
      }
      return formattedTotal;
    },
    kdvHesabi() {
      var total = 0;
      let secilecek = parseCurrency(this.secilecekKıymet);
      let gumruk = parseCurrency(this.gumrukVergisi);
      let ilavegumruk = parseCurrency(this.ilaveGumrukVergisi);
      total = Math.ceil(
        (Number(secilecek) +
          Number(gumruk) +
          Number(ilavegumruk) +
          Number(this.yurticiGiderler.depolamaGideri) +
          Number(this.yurticiGiderler.tahmilTahliye) +
          Number(this.yurticiGiderler.diger) +
          Number(this.vergi.damgaVergisi)) *
          (Number(this.vergi.kdvOrani) / 100)
      );
      var formatter = new Intl.NumberFormat("tr-TR", {
        style: "decimal",
        minimumFractionDigits: 2,
        maximumFractionDigits: 2
      });

      var formattedTotal = formatter.format(total);
      if (formattedTotal == "NaN") {
        formattedTotal = 0;
      }
      return formattedTotal;
    },
    ilaveGumrukVergisi() {
      var total = 0;
      let secilecek = parseCurrency(this.secilecekKıymet);
      total = Math.ceil((Number(this.vergi.ekVergi) / 100) * Number(secilecek));
      var formatter = new Intl.NumberFormat("tr-TR", {
        style: "decimal",
        minimumFractionDigits: 2,
        maximumFractionDigits: 2
      });

      var formattedTotal = formatter.format(total);
      if (formattedTotal == "NaN") {
        formattedTotal = 0;
      }
      return formattedTotal;
    },
    gumrukVergisi() {
      var total = 0;
      let secilecek = parseCurrency(this.secilecekKıymet);

      total = Math.ceil((Number(this.vergi.gumruk) / 100) * Number(secilecek));

      var formatter = new Intl.NumberFormat("tr-TR", {
        style: "decimal",
        minimumFractionDigits: 2,
        maximumFractionDigits: 2
      });

      var formattedTotal = formatter.format(total);
      if (formattedTotal == "NaN") {
        formattedTotal = 0;
      }
      return formattedTotal;
    },
    genelGiderToplam() {
      var total = 0;
      total =
        Number(this.genelGiderler.navlun) +
        Number(this.genelGiderler.sigorta) +
        Number(this.genelGiderler.nakliye) +
        Number(this.vergi.damgaVergisi) +
        Number(this.genelGiderler.komisyon) +
        Number(this.genelGiderler.terminalTart) +
        Number(this.genelGiderler.ardiyeAktarma) +
        Number(this.genelGiderler.tamTespit) +
        Number(this.genelGiderler.gozetimDenetim) +
        Number(this.genelGiderler.dtsMakbuzu) +
        Number(this.genelGiderler.geciciGuvenlik);

      var formatter = new Intl.NumberFormat("tr-TR", {
        style: "decimal",
        minimumFractionDigits: 2,
        maximumFractionDigits: 2
      });

      var formattedTotal = formatter.format(total);
      if (formattedTotal == "NaN") {
        formattedTotal = 0;
      }

      return formattedTotal;
    },
    cifDeger() {
      var total = 0;

      let numberValue = parseCurrency(this.faturaBedeli);

      total = Math.ceil(
        Number(numberValue) +
          Number(this.genelGiderler.navlun) / Number(this.doviz.kur) +
          Number(this.genelGiderler.sigorta) / Number(this.doviz.kur)
      );

      var formatter = new Intl.NumberFormat("tr-TR", {
        style: "decimal",
        minimumFractionDigits: 2,
        maximumFractionDigits: 2
      });

      var formattedTotal = formatter.format(total);
      if (formattedTotal == "NaN") {
        formattedTotal = 0;
      }
      return formattedTotal;
    },
    secilecekKıymet() {
      var total = 0;
      let gozetim = parseCurrency(this.gozetimKıymeti);
      let cif = parseCurrency(this.cifDeger);

      if (Number(gozetim) > Number(cif)) {
        total = Number(this.doviz.kur) * Number(gozetim);
      } else {
        total = Number(this.doviz.kur) * Number(cif);
      }

      var formatter = new Intl.NumberFormat("tr-TR", {
        style: "decimal",
        minimumFractionDigits: 2,
        maximumFractionDigits: 2
      });

      var formattedTotal = formatter.format(total);
      if (formattedTotal == "NaN") {
        formattedTotal = 0;
      }
      return formattedTotal;
    },
    gozetimKıymeti() {
      var total = Number(this.urunKilosu) * Number(this.vergi.kgBasinaGozetim);
      var formatter = new Intl.NumberFormat("tr-TR", {
        style: "decimal",
        minimumFractionDigits: 2,
        maximumFractionDigits: 2
      });

      var formattedTotal = formatter.format(total);
      if (formattedTotal == "NaN") {
        formattedTotal = 0;
      }
      return formattedTotal;
    },
    faturaBedeli() {
      var total = Number(this.giris.urunBirimKiymeti) * Number(this.urunAdeti);
      var formatter = new Intl.NumberFormat("tr-TR", {
        style: "decimal",
        minimumFractionDigits: 2,
        maximumFractionDigits: 2
      });
      var formattedTotal = formatter.format(total);
      if (formattedTotal == "NaN") {
        formattedTotal = 0;
      }
      return formattedTotal;
    },
    urunAdeti() {
      var total = Math.ceil(
        Number(this.giris.koliIcAdet) * Number(this.koliAdeti)
      );

      if (total == "NaN") {
        total = 0;
      }
      return total;
    },
    urunKilosu() {
      var total = Math.ceil(Number(this.giris.kilogw) * Number(this.koliAdeti));
      if (total == "NaN") {
        total = 0;
      }
      return total;
    },
    koliAdeti() {
      var total = Math.ceil(
        Number(this.giris.konteynir) / Number(this.giris.koliCbm)
      );
      if (total == "Infinity") {
        total = 0;
      }
      return total;
    }
  },
  methods: {
    formatCurrency(value) {
      const formatter = new Intl.NumberFormat("tr-TR", {
        style: "decimal",
        minimumFractionDigits: 2,
        maximumFractionDigits: 2
      });
      return formatter.format(value);
    },
    async hesapla() {
      console.log(this.giris);
      console.log(this.doviz);
      console.log(this.koliAdeti);
      console.log(this.urunAdeti);
      console.log(this.urunKilosu);
    },
    async vergileriKaydet() {
      console.log(this.vergi);
    },
    async genelGiderlerGuncelle() {
      this.genelGiderPopup = true;
    },
    async genelGiderlerKaydet() {
      this.genelGiderPopup = false;
    },
    async vergileriGetir() {
      this.vergi.gumruk = 0;
      this.vergi.ekVergi = 0;
      this.vergi.kdvOrani = 0;
      this.vergi.kgBasinaGozetim = 0;
      this.vergi.damgaVergisi = 0;

      this.$vs.loading();
      this.kriterler1 = {
        metin1: this.seciliSatir.JOBNO,
        queryKey: "OperasyonPersonelSayisiVarmi"
      };

      await this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then(response => {
          if (response.status == 200) {
            this.$vs.loading.close();
            var cevap = JSON.parse(response.data.data.dataJson);

            if (cevap != null) {
              if (cevap.length == 0) {
                this.personelSay = 0;
                this.personelSayisiPopup = true;
                return;
              } else {
                this.personelSay = cevap[0].PERSONEL_SAYISI;
                this.personelSayisiGuncellePopup = true;
              }
            }
          }
        })
        .catch(error => {
          this.$vs.notify({
            title: "Hata",
            text: error.message,
            color: "danger",
            position: "top-center"
          });
          this.$vs.loading.close();
        });
    },
    async vergileriGuncelle() {
      this.vergilerPopup = true;
    },
    async vergileriKaydet() {
      this.vergilerPopup = false;
    },
    async yurticiGiderleriGuncelle() {
      this.yurticiGiderlerPopup = true;
    },
    async yurticiGiderleriKaydet() {
      this.yurticiGiderlerPopup = false;
    }
  },
  created() {
    this.giris.konteynir = 68;
  }
};
</script>

<style>
</style>