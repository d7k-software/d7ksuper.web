<template>
  <div>
    <vs-tabs>
      <vs-tab label="Maliyet Hesabı" alignment="fixed">
        <div class="vx-row">
          <div class="vx-col w-full lg:w-2/12">
            <vs-input class="w-full" v-model="evrakNo" label="Evrak No" disabled></vs-input>
          </div>
          <div class="vx-col w-full lg:w-2/12">
            <vs-button
              color="warning"
              class="w-full mt-6"
              style="float: right !important"
              @click="KayitliEvraklariGetir()"
            >Kaydedilenler</vs-button>
          </div>
          <div class="vx-col w-full lg:w-2/12">
            <vs-button
              color="danger"
              class="w-full mt-6"
              style="float: right !important"
              @click="temizle()"
            >Temizle</vs-button>
          </div>
          <div class="vx-col w-full lg:w-2/12">
            <vs-button
              color="success"
              class="w-full mt-6"
              style="float: right !important"
              @click="() => {aciklamaPopup = true;}"
            >Kaydet</vs-button>
          </div>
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
                <h6>Ekvergili Maliyet Hesabı</h6>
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
                  label="Ürün Birim Kıymeti USD"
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
                <vs-input
                  class="w-full"
                  v-model="kdvHesabi"
                  label="KDV TL"
                  disabled
                  style="color:red"
                ></vs-input>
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
                <vs-input
                  class="w-full"
                  v-model="katsayi"
                  label="Katsayi %"
                  disabled
                  style="color:red"
                ></vs-input>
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
                  v-if="guncellemeyetkiBilgisi=='var'"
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
                <vs-input
                  class="w-full"
                  v-model="vergi.damgaVergisi"
                  label="Damga Vergisi"
                  disabled
                ></vs-input>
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
                  v-if="guncellemeyetkiBilgisi=='var'"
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
                  v-if="guncellemeyetkiBilgisi=='var'"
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
                  <vs-input
                    class="w-full"
                    type="number"
                    v-model="genelGiderler.navlun"
                    label="Navlun TL"
                  ></vs-input>
                </div>
              </div>
              <div class="vx-row mt-2">
                <div class="vx-col w-full">
                  <vs-input
                    class="w-full"
                    type="number"
                    v-model="genelGiderler.sigorta"
                    label="Sigorta TL"
                  ></vs-input>
                </div>
              </div>
              <div class="vx-row mt-2">
                <div class="vx-col w-full">
                  <vs-input
                    class="w-full"
                    type="number"
                    v-model="genelGiderler.nakliye"
                    label="Nakliye TL"
                  ></vs-input>
                </div>
              </div>
              <div class="vx-row mt-2">
                <div class="vx-col w-full">
                  <vs-input
                    class="w-full"
                    type="number"
                    v-model="genelGiderler.komisyon"
                    label="Komisyon TL"
                  ></vs-input>
                </div>
              </div>
              <div class="vx-row mt-2">
                <div class="vx-col w-full">
                  <vs-input
                    class="w-full"
                    type="number"
                    v-model="genelGiderler.terminalTart"
                    label="Terminal Tartı TL"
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
                    label="Ardiye Liman içi aktarma TL"
                  ></vs-input>
                </div>
              </div>
              <div class="vx-row mt-2">
                <div class="vx-col w-full">
                  <vs-input
                    class="w-full"
                    type="number"
                    v-model="genelGiderler.tamTespit"
                    label="Tam Tespit TL"
                  ></vs-input>
                </div>
              </div>
              <div class="vx-row mt-2">
                <div class="vx-col w-full">
                  <vs-input
                    class="w-full"
                    type="number"
                    v-model="genelGiderler.gozetimDenetim"
                    label="Gözetim Denetim TL"
                  ></vs-input>
                </div>
              </div>
              <div class="vx-row mt-2">
                <div class="vx-col w-full">
                  <vs-input
                    class="w-full"
                    type="number"
                    v-model="genelGiderler.geciciGuvenlik"
                    label="Geçici Kabul Güvenlik Bedeli TL"
                  ></vs-input>
                </div>
              </div>
              <div class="vx-row mt-2">
                <div class="vx-col w-full">
                  <vs-input
                    class="w-full"
                    type="number"
                    v-model="genelGiderler.dtsMakbuzu"
                    label="Diğer"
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
                      <vs-input
                        class="w-full"
                        type="number"
                        v-model="vergi.ekVergi"
                        label="Ek Vergi %"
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
                      <vs-input
                        class="w-full"
                        v-model="vergi.damgaVergisi"
                        label="Damga Vergisi TL"
                      ></vs-input>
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
        <vs-popup class="holamundo" title="Hesabı Kaydet" :active.sync="aciklamaPopup">
          <div class="vx-row">
            <div class="vx-col w-full lg:w-3/12"></div>
            <div class="vx-col w-full lg:w-6/12">
              <vs-textarea label="Açıklama" class="vs-textarea" v-model="evrakAciklama"></vs-textarea>
            </div>
            <div class="vx-col w-full lg:w-3/12"></div>
          </div>
          <div class="vx-row mt-5">
            <div class="vx-col w-full lg:w-3/12"></div>
            <div class="vx-col w-full lg:w-6/12">
              <vs-button
                color="success"
                class="w-full"
                style="float: right !important"
                @click="evrakKaydet()"
              >Kaydet</vs-button>
            </div>
            <div class="vx-col w-full lg:w-3/12"></div>
          </div>
        </vs-popup>
        <vs-popup class="holamundo" title="Kayıtlı Hesaplar" :active.sync="evraklarPopup">
          <div class="vx-row" style="z-index: 9 !important">
            <div class="vx-col w-full" style="z-index: 9 !important">
              <DxDataGrid
                id="gridContainer"
                :data-source="ListSource"
                :show-borders="true"
                :remote-operations="false"
                :column-min-width="100"
                :show-row-lines="true"
                :word-wrap-enabled="true"
              >
                <DxEditing :allow-adding="false" mode="cell" :use-icons="true" />

                <DxPager :show-page-size-selector="true" allowed-page-sizes="20" :show-info="true" />
                <DxHeaderFilter :visible="false" style="z-index: 11 !important" />
                <DxFilterRow :visible="true" style="z-index: 11 !important" />
                <DxFilterPanel :visible="false" style="z-index: 11 !important" />
                <DxColumn data-field="ID" caption="ID" :visible="false" />
                <DxColumn
                  :width="120"
                  data-field="TARIH"
                  caption="Tarih"
                  data-type="date"
                  format="dd/MM/yyyy"
                  :allow-editing="false"
                  :visible="true"
                />
                <DxColumn
                  :width="120"
                  data-field="EVRAKNO"
                  caption="Evrak Numarası"
                  :allow-editing="false"
                  :visible="true"
                />
                <DxColumn
                  data-field="ACIKLAMA"
                  caption="Açıklama"
                  :allow-editing="false"
                  :visible="true"
                />
                <DxColumn
                  :width="120"
                  data-field="KUR"
                  caption="Kur Bilgisi"
                  :allow-editing="false"
                  :visible="true"
                  data-type="number"
                />
                <DxColumn
                  :width="120"
                  data-field="TIP"
                  caption="Tip"
                  :allow-editing="false"
                  :visible="true"
                />

                <DxColumn :width="120" :fixed="true" fixedPosition="right" cellTemplate="template"></DxColumn>

                <template #template="{ data }">
                  <div class="vx-row">
                    <div class="vx-col lg:w-6/12">
                      <vs-button
                        style="
                  padding: 0.15rem 2rem !important;
                  padding-left: 0px !important;
                  width: 40px;
                "
                        color="success"
                        @click="evrakAc(data.data)"
                      >
                        <vs-avatar style="height: 100%" icon-pack="feather" icon="icon-check" />
                      </vs-button>
                    </div>
                    <div class="vx-col lg:w-6/12">
                      <vs-button
                        style="
                  padding: 0.15rem 2rem !important;
                  padding-left: 0px !important;
                  width: 40px;
                "
                        color="danger"
                        @click="EvrakSil(data.data)"
                      >
                        <vs-avatar style="height: 100%" icon-pack="feather" icon="icon-trash" />
                      </vs-button>
                    </div>
                  </div>
                </template>
              </DxDataGrid>
            </div>
          </div>
        </vs-popup>
      </vs-tab>
      <vs-tab label="Konteynır Maliyet Hesabı" alignment="fixed">
        <konteynirHesabi />
      </vs-tab>
      <vs-tab label="Diib Maliyet Hesabı" alignment="fixed">
        <diibHesabi />
      </vs-tab>
    </vs-tabs>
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
import {
  DxDataGrid,
  DxColumn,
  DxSummary,
  DxTotalItem,
  DxExport,
  DxSelection,
  DxGroupPanel,
  DxGrouping,
  DxFilterRow,
  DxLoadPanel,
  DxMasterDetail,
  DxColumnFixing,
  DxStateStoring,
  DxHeaderFilter,
  DxFilterPanel,
  DxColumnChooser,
  DxPager,
  DxPaging,
  DxScrolling,
  DxEditing,
  DxFormat,
  DxLookup,
  DxToolbar,
  DxItem
} from "devextreme-vue/data-grid";
import moment from "moment";
import notify from "devextreme/ui/notify";
import DataSource from "devextreme/data/data_source";
import ArrayStore from "devextreme/data/array_store";
import konteynirHesabi from "./IthalatMaliyetHesaplamaKonteynirHesabi.vue";
import diibHesabi from "./IthalatMaliyetDiibHesabi.vue";
export default {
  props: ["url", "comp"],
  components: {
    konteynirHesabi,
    diibHesabi,
    moment,
    notify,
    DxDataGrid,
    DxColumn,
    DxSummary,
    DxTotalItem,
    DxExport,
    DxSelection,
    DxGroupPanel,
    DxGrouping,
    DxFilterRow,
    DxLoadPanel,
    DxMasterDetail,
    DxColumnFixing,
    DxStateStoring,
    DxHeaderFilter,
    DxFilterPanel,
    DxColumnChooser,
    DxPager,
    DxPaging,
    DxScrolling,
    DxEditing,
    DxFormat,
    DxLookup,
    DxToolbar,
    DxItem
  },
  data() {
    return {
      ListSource: new DataSource({
        store: new ArrayStore({
          data: null,
          key: "ID"
        })
      }),
      genelGiderPopup: false,
      vergilerPopup: false,
      yurticiGiderlerPopup: false,
      aciklamaPopup: false,
      evraklarPopup: false,
      evrakNo: "",
      evrakAciklama: "",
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
        dtsMakbuzu: 0, // önceden dts makbuzu diye geçiyordu artık sadece toplam diger giderler
        geciciGuvenlik: 0
      },
      yurticiGiderler: {
        depolamaGideri: 0,
        tahmilTahliye: 0,
        diger: 0
      },
      guncellemeyetkiBilgisi: "yok"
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
      //let damga = parseCurrency(this.vergi.damgaVergisi);
      let damga = this.vergi.damgaVergisi;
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
    async EvrakSil(deger) {
      this.$vs.dialog({
        type: "confirm",
        color: "danger",
        title: `Evrak Sil`,
        text: "Silmek istediğinizden eminmisiniz.",
        acceptText: "Sil",
        cancelText: "Vazgeç",
        accept: async () => {
          var JsonParams = {
            ModulName: "ZU_ITHMAL",
            DocNo: deger.EVRAKNO
          };
          var jsonconvert = JSON.stringify(JsonParams);
          var request = {
            FunctionName: "d7kRun",
            MacroName: "D7KSUP007",
            JsonParams: jsonconvert,
            MacroKey: "EvrakSil"
          };
          this.$vs.loading();
          await this.$http
            .post("Com/RunMacroWithAuth", request)
            .then(response0 => {
              var response = JSON.parse(response0.data.data);
              if (response.result == true) {
                this.$vs.notify({
                  title: "Başarılı",
                  text: "İşlem Başarılı.",
                  color: "success",
                  position: "top-center"
                });
                this.$vs.loading.close();
                this.evraklarPopup = false;
              } else {
                this.$vs.loading.close();
                this.$vs.notify({
                  title: "Hata",
                  text:
                    "İşlem Hatalı Lütfen Tekrar Deneyiniz !!" +
                    response.message,
                  color: "danger",
                  position: "top-center"
                });
                return;
              }
            })
            .catch(response => {
              this.$vs.loading.close();
              this.$vs.notify({
                title: "Hata",
                text:
                  "İşlem Hatalı Lütfen Tekrar Deneyiniz !" + response.message,
                color: "danger",
                position: "top-center"
              });
            });
        }
      });
    },
    async evrakKaydet() {
      if (this.evrakAciklama == null || this.evrakAciklama == "") {
        notify("Açıklama alanı boş olamaz..!", "error", 2000);
        return;
      }
      if (
        this.giris.kilogw == null ||
        this.giris.kilogw == "" ||
        this.giris.kilogw == 0
      ) {
        notify("Kilo giriş alanı boş olamaz..!", "error", 2000);
        return;
      }
      if (
        this.giris.urunBirimKiymeti == null ||
        this.giris.urunBirimKiymeti == "" ||
        this.giris.urunBirimKiymeti == 0
      ) {
        notify("Ürün birim kıymeti alanı boş olamaz..!", "error", 2000);
        return;
      }
      if (
        this.giris.koliIcAdet == null ||
        this.giris.koliIcAdet == "" ||
        this.giris.koliIcAdet == 0
      ) {
        notify("Koli içi adet alanı boş olamaz..!", "error", 2000);
        return;
      }
      if (
        this.giris.koliCbm == null ||
        this.giris.koliCbm == "" ||
        this.giris.koliCbm == 0
      ) {
        notify("Koli CBM alanı boş olamaz..!", "error", 2000);
        return;
      }
      if (
        this.doviz.kur == null ||
        this.doviz.kur == "" ||
        this.doviz.kur == 0
      ) {
        notify("Döviz Kur alanı boş olamaz..!", "error", 2000);
        return;
      }

      var json = {
        ACIKLAMA: this.evrakAciklama,
        KILOGW: parseFloat(this.giris.kilogw),
        URUNBIRIMKIYMETI: parseFloat(this.giris.urunBirimKiymeti),
        KOLIICADET: parseFloat(this.giris.koliIcAdet),
        KOLICBM: parseFloat(this.giris.koliCbm),
        KONTEYNIR: this.giris.konteynir,
        KUR: parseFloat(this.doviz.kur),
        GUMRUK: this.vergi.gumruk,
        EKVERGI: this.vergi.ekVergi,
        KDVORANI: this.vergi.kdvOrani,
        KGBASINAGOZETIM: this.vergi.kgBasinaGozetim,
        DAMGAVERGISI: this.vergi.damgaVergisi,
        NAVLUN: this.genelGiderler.navlun,
        SIGORTA: this.genelGiderler.sigorta,
        NAKLIYE: this.genelGiderler.nakliye,
        KOMISYON: this.genelGiderler.komisyon,
        TERMINALTART: this.genelGiderler.terminalTart,
        ARDIYEAKTARMA: this.genelGiderler.ardiyeAktarma,
        TAMTESPIT: this.genelGiderler.tamTespit,
        GOZETIMDENETIM: this.genelGiderler.gozetimDenetim,
        DTSMAKBUZU: this.genelGiderler.dtsMakbuzu,
        GECICIGUVENLIK: this.genelGiderler.geciciGuvenlik,
        DEPOLAMAGIDERI: this.yurticiGiderler.depolamaGideri,
        TAHMILTAHLIYE: this.yurticiGiderler.tahmilTahliye,
        DIGER: this.yurticiGiderler.diger,
        TIP: this.doviz.tip
      };
      var jsonconvert = JSON.stringify(json);
      var request = {
        FunctionName: "d7kRun",
        MacroName: "D7KSUP007",
        JsonParams: jsonconvert,
        MacroKey: "İthalatMaliyetKayitOlustur"
      };

      try {
        await this.$http
          .post("Com/RunMacroWithAuth", request)
          .then(response => {
            if (response.status == 200) {
              if (response.data.succeeded == false) {
                this.$vs.loading.close();
                this.$vs.dialog({
                  color: "danger",
                  title: "Makro Hatası",
                  text: response.data.message,
                  acceptText: "Kapat",
                  accept: null
                });
                return;
              } else {
                var cevap = JSON.parse(response.data.data);
                this.aciklamaPopup = false;
                this.$vs.loading.close();
                this.$vs.notify({
                  color: "success",
                  title: "Başarılı",
                  text: "İşlem Başarılı"
                });
              }
            } else {
              console.log(response);
              // Api dönüş hatasına bakıcam
              this.$vs.loading.close();
              this.$vs.dialog({
                color: "danger",
                title: "Api Hatası",
                text: response.data.message,
                position: "top-center"
              });
            }
          });
      } catch {
        this.$vs.loading.close();
        this.$vs.dialog({
          color: "danger",
          title: "Web Hatası",
          text:
            "Web tarafın bir sorun oluştu sistem yöneticiniz ile görüşünüz.!",
          acceptText: "Kapat",
          accept: null
        });
      }
    },
    async genelGiderlerGuncelle() {
      this.genelGiderPopup = true;
    },
    async genelGiderlerKaydet() {
      if (
        this.genelGiderler.navlun == null ||
        this.genelGiderler.navlun == ""
      ) {
        notify("Navlun boş olamaz..!", "error", 2000);
        return;
      }
      if (
        this.genelGiderler.sigorta == null ||
        this.genelGiderler.sigorta == ""
      ) {
        notify("Sigorta boş olamaz..!", "error", 2000);
        return;
      }
      if (
        this.genelGiderler.nakliye == null ||
        this.genelGiderler.nakliye == ""
      ) {
        notify("Nakliye boş olamaz..!", "error", 2000);
        return;
      }
      if (
        this.genelGiderler.komisyon == null ||
        this.genelGiderler.komisyon == ""
      ) {
        notify("Komisyon boş olamaz..!", "error", 2000);
        return;
      }
      if (
        this.genelGiderler.terminalTart == null ||
        this.genelGiderler.terminalTart == ""
      ) {
        notify("Terminal Tartı boş olamaz..!", "error", 2000);
        return;
      }
      if (
        this.genelGiderler.ardiyeAktarma == null ||
        this.genelGiderler.ardiyeAktarma == ""
      ) {
        notify("Ardiye Aktarma boş olamaz..!", "error", 2000);
        return;
      }
      if (
        this.genelGiderler.tamTespit == null ||
        this.genelGiderler.tamTespit == ""
      ) {
        notify("Tam Tespit boş olamaz..!", "error", 2000);
        return;
      }
      if (
        this.genelGiderler.gozetimDenetim == null ||
        this.genelGiderler.gozetimDenetim == ""
      ) {
        notify("Gözetim Denetim boş olamaz..!", "error", 2000);
        return;
      }
      if (
        this.genelGiderler.dtsMakbuzu == null ||
        this.genelGiderler.dtsMakbuzu == ""
      ) {
        notify("Dts Makbuzu boş olamaz..!", "error", 2000);
        return;
      }
      if (
        this.genelGiderler.geciciGuvenlik == null ||
        this.genelGiderler.geciciGuvenlik == ""
      ) {
        notify("Geçici Güvenlik boş olamaz..!", "error", 2000);
        return;
      }

      this.kriterler1 = {
        metin1: this.genelGiderler.navlun.toString(),
        metin2: this.genelGiderler.sigorta.toString(),
        metin3: this.genelGiderler.nakliye.toString(),
        metin4: this.genelGiderler.komisyon.toString(),
        metin5: this.genelGiderler.terminalTart.toString(),
        metin6: this.genelGiderler.ardiyeAktarma.toString(),
        metin7: this.genelGiderler.tamTespit.toString(),
        metin8: this.genelGiderler.gozetimDenetim.toString(),
        metin9: this.genelGiderler.dtsMakbuzu.toString(),
        metin10: this.genelGiderler.geciciGuvenlik.toString(),
        queryKey: "IthalatMaliyetGenelGiderleriGuncelle"
      };
      await this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then(response => {
          if (response.status == 200) {
            var satirlar = JSON.parse(response.data.data.dataJson);
            this.genelGiderPopup = false;
            this.$vs.loading.close();
          }
        })
        .catch(error => {
          this.$vs.loading.close();
          this.$vs.notify({
            title: "Hata",
            text: error.response.data.Message,
            color: "red",
            position: "top-center"
          });
        });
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
      if (this.vergi.gumruk == null || this.vergi.gumruk == "") {
        notify("Gümrük Alanı boş olamaz..!", "error", 2000);
        return;
      }
      if (this.vergi.ekVergi == null || this.vergi.ekVergi == "") {
        notify("Ek Vergi Alanı boş olamaz..!", "error", 2000);
        return;
      }
      if (this.vergi.kdvOrani == null || this.vergi.kdvOrani == "") {
        notify("KDV Oranı Alanı boş olamaz..!", "error", 2000);
        return;
      }
      if (
        this.vergi.kgBasinaGozetim == null ||
        this.vergi.kgBasinaGozetim == ""
      ) {
        notify("KG Başına Gözetim Alanı boş olamaz..!", "error", 2000);
        return;
      }
      if (this.vergi.damgaVergisi == null || this.vergi.damgaVergisi == "") {
        notify("Damga Vergisi boş olamaz..!", "error", 2000);
        return;
      }
      this.kriterler1 = {
        metin1: this.vergi.gumruk.toString(),
        metin2: this.vergi.ekVergi.toString(),
        metin3: this.vergi.kdvOrani.toString(),
        metin4: this.vergi.kgBasinaGozetim.toString(),
        metin5: this.vergi.damgaVergisi.toString(),
        queryKey: "IthalatMaliyetMevzuatGuncelle"
      };
      await this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then(response => {
          if (response.status == 200) {
            var satirlar = JSON.parse(response.data.data.dataJson);
            this.vergilerPopup = false;
            this.$vs.loading.close();
          }
        })
        .catch(error => {
          this.$vs.loading.close();
          this.$vs.notify({
            title: "Hata",
            text: error.response.data.Message,
            color: "red",
            position: "top-center"
          });
        });
    },
    async yurticiGiderleriGuncelle() {
      this.yurticiGiderlerPopup = true;
    },
    async yurticiGiderleriKaydet() {
      if (
        this.yurticiGiderler.depolamaGideri == null ||
        this.yurticiGiderler.depolamaGideri == ""
      ) {
        notify("Depolama Gideri boş olamaz..!", "error", 2000);
        return;
      }
      if (
        this.yurticiGiderler.tahmilTahliye == null ||
        this.yurticiGiderler.tahmilTahliye == ""
      ) {
        notify("Tahmil Tahliye boş olamaz..!", "error", 2000);
        return;
      }
      if (
        this.yurticiGiderler.diger == null ||
        this.yurticiGiderler.diger == ""
      ) {
        notify("Diğer Alanı boş olamaz..!", "error", 2000);
        return;
      }

      this.kriterler1 = {
        metin1: this.yurticiGiderler.depolamaGideri.toString(),
        metin2: this.yurticiGiderler.tahmilTahliye.toString(),
        metin3: this.yurticiGiderler.diger.toString(),
        queryKey: "IthalatMaliyetYurticiGiderleriGuncelle"
      };
      await this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then(response => {
          if (response.status == 200) {
            var satirlar = JSON.parse(response.data.data.dataJson);
            this.yurticiGiderlerPopup = false;
            this.$vs.loading.close();
          }
        })
        .catch(error => {
          this.$vs.loading.close();
          this.$vs.notify({
            title: "Hata",
            text: error.response.data.Message,
            color: "red",
            position: "top-center"
          });
        });
    },
    async mevzuatGetir() {
      this.$vs.loading();
      this.kriterler1 = {
        queryKey: "IthalatMaliyetGiderleriGetir"
      };
      await this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then(response => {
          if (response.status == 200) {
            var satirlar = JSON.parse(response.data.data.dataJson);
            if (satirlar != null) {
              if (satirlar.length > 0) {
                var cevap = satirlar[0];
                this.genelGiderler.navlun = cevap.NAVLUN;
                this.genelGiderler.sigorta = cevap.SIGORTA;
                this.genelGiderler.nakliye = cevap.NAKLIYE;
                this.genelGiderler.komisyon = cevap.KOMISYON;
                this.genelGiderler.terminalTart = cevap.TERMINALTART;
                this.genelGiderler.ardiyeAktarma = cevap.ARDIYEAKTARMA;
                this.genelGiderler.tamTespit = cevap.TAMTESPIT;
                this.genelGiderler.gozetimDenetim = cevap.GOZETIMDENETIM;
                this.genelGiderler.dtsMakbuzu = cevap.DTSMAKBUZU;
                this.genelGiderler.geciciGuvenlik = cevap.GECICIGUVENLIK;
                this.vergi.damgaVergisi = cevap.DAMGAVERGISI;
                this.vergi.ekVergi = cevap.EKVERGI;
                this.vergi.gumruk = cevap.GUMRUK;
                this.vergi.kdvOrani = cevap.KDVORANI;
                this.vergi.kgBasinaGozetim = cevap.KGBASINAGOZETIM;
                this.yurticiGiderler.depolamaGideri = cevap.DEPOLAMAGIDERI;
                this.yurticiGiderler.diger = cevap.DIGER;
                this.yurticiGiderler.tahmilTahliye = cevap.TAHMILTAHLIYE;
              }
            }
            this.$vs.loading.close();
          }
        })
        .catch(error => {
          this.$vs.loading.close();
          this.$vs.notify({
            title: "Hata",
            text: error.response.data.Message,
            color: "red",
            position: "top-center"
          });
        });
    },
    async KayitliEvraklariGetir() {
      //IthalatMaliyetKayitlilariGetir
      this.ListSource = new DataSource({
        store: new ArrayStore({
          data: null,
          key: "ID"
        })
      });
      this.kriterler1 = {
        queryKey: "IthalatMaliyetKayitlilariGetir"
      };

      await this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then(resX => {
          var degerT = JSON.parse(resX.data.data.dataJson);

          degerT.forEach(or => {
            this.ListSource.store()
              .insert(or)
              .then(() => this.ListSource.reload());
          });
          this.evraklarPopup = true;
        })
        .catch(er => {
          this.$vs.loading.close();
          this.$vs.notify({
            title: "Hata",
            text: er.response.data.Message,
            color: "red",
            position: "top-center"
          });
        });
    },
    async evrakAc(data) {
      var satir = data;
      this.evrakNo = satir.EVRAKNO;

      this.giris.kilogw = satir.KILOGW;
      this.giris.koliCbm = satir.KOLICBM;
      this.giris.konteynir = satir.KONTEYNIR;
      this.giris.urunBirimKiymeti = satir.URUNBIRIMKIYMETI;
      this.giris.koliIcAdet = satir.KOLIICADET;
      this.vergi.damgaVergisi = satir.DAMGAVERGISI;
      this.vergi.ekVergi = satir.EKVERGI;
      this.vergi.gumruk = satir.GUMRUK;
      this.vergi.kdvOrani = satir.KDVORANI;
      this.vergi.kgBasinaGozetim = satir.KGBASINAGOZETIM;
      this.yurticiGiderler.depolamaGideri = satir.DEPOLAMAGIDERI;
      this.yurticiGiderler.tahmilTahliye = satir.TAHMILTAHLIYE;
      this.yurticiGiderler.diger = satir.DIGER;
      this.genelGiderler.ardiyeAktarma = satir.ARDIYEAKTARMA;
      this.genelGiderler.dtsMakbuzu = satir.DTSMAKBUZU;
      this.genelGiderler.geciciGuvenlik = satir.GECICIGUVENLIK;
      this.genelGiderler.gozetimDenetim = satir.GOZETIMDENETIM;
      this.genelGiderler.komisyon = satir.KOMISYON;
      this.genelGiderler.nakliye = satir.NAKLIYE;
      this.genelGiderler.navlun = satir.NAVLUN;
      this.genelGiderler.sigorta = satir.SIGORTA;
      this.genelGiderler.tamTespit = satir.TAMTESPIT;
      this.genelGiderler.terminalTart = satir.TERMINALTART;
      this.doviz.kur = satir.KUR;
      this.doviz.tip = satir.TIP;

      this.evraklarPopup = false;
    },
    async temizle() {
      await this.mevzuatGetir();
      this.giris.kilogw = 0;
      this.giris.koliCbm = 0;
      this.giris.konteynir = 68;
      this.giris.urunBirimKiymeti = 0;
      this.giris.koliIcAdet = 0;
    },
    async guncellemeYetkisi() {
      var userData = JSON.parse(localStorage.getItem("UserData"));
      var customerIdCode = userData.companies[0].customerId;
      this.$http
        .get("v1/User/GetComponentSettings?Id=" + customerIdCode)
        .then(cevapYetkisi => {
          var yetkiKontrol = cevapYetkisi.data.data;

          yetkiKontrol.forEach(or => {
            if (or.key == "IthalatMaliyetHesabiButonBasmaYetkisi") {
              if (or.value.includes(userData.email)) {
                this.guncellemeyetkiBilgisi = "var";
              }
              if (or.value == userData.email) {
                this.guncellemeyetkiBilgisi = "var";
              }
            }
          });
        });

      return;
    }
  },
  created() {
    this.guncellemeYetkisi();
    this.mevzuatGetir();
    this.giris.konteynir = 68;
  }
};
</script>

<style>
</style>