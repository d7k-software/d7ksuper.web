<template>
  <div class="vx-row">
    <!-- GENEL KULLANIM İÇİN Listele Kaydet -->
    <div class="vx-col w-full">
      <div style="float: right">
        <vs-button class="mr-3 mb-2" @click="listele">Listele</vs-button>
        <vs-button color="primary" type="border" class="mb-2" @click="ekle"
          >Yeni Ekle</vs-button
        >
      </div>
    </div>
    <!-- GENEL KULLANIM İÇİN Listele Kaydet -->

    <!-- GENEL KULLANIM İÇİN GRUP POPUP -->
    <grup-popup
      class="holamundo"
      :title="aktifPopupBaslik"
      :tabloAdi="aktifPopupTablo"
      :kosul="aktifPopupEvrakNo"
      :veriler="aktifPopupVeriler"
      :active.sync="aktifPopupAc"
      @veridegisimiemit="veridegisimi"
    />
    <DxToast
      style="z-index: 999"
      :visible="isVisible"
      :message="message"
      :type="type"
    />
    <!-- GENEL KULLANIM İÇİN GRUP POPUP -->

    <!-- İPLİK ÖZEL POPUP -->
    <div v-if="comp.key == 'TexStokKartTanimlariIplik'" class="vx-row">
      <vs-popup
        fullscreen
        class="holamundo"
        title="İplik Tanımlama"
        :active.sync="iplikEditPopup"
      >
        <form ref="iplikForm">
          <!-- <div class="vx-row">
            <div class="vx-col sm:w-1/3 w-full mb-3"></div>
            <div class="vx-col sm:w-1/3 w-full mb-3"></div>
            <div class="vx-col sm:w-1/3 w-full mb-3">
              <label for="" class="vs-select--label"
                ><span class="kırmızı-center-label"
                  >* ile belirtilenler zorunlu alanlar.</span
                ></label
              >
            </div>
          </div> -->
          <div class="vx-row">
            <div class="vx-col sm:w-1/3 w-full mb-3">
              <label for="" class="vs-select--label">Ürün Kodu</label>
              <vs-input
                disabled
                class="w-full"
                placeholder="Ürün Kodu"
                v-model="iplikIcinUrunKodu"
              />
            </div>
            <div class="vx-col sm:w-1/3 w-full mb-3">
              <label for="" class="vs-select--label"> Ürün Adı</label>
              <vs-input
                disabled
                class="w-full"
                placeholder="Ürün Tanımı"
                v-model="iplikRequestData.urunAdi"
              />
            </div>
            <div class="vx-col sm:w-1/3 w-full mb-3">
              <label for="" class="vs-select--label"
                ><span class="kırmızı-center-label">*</span> Birimler</label
              >
              <vx-input-group
                class="mb-base ozel"
                prependClasses="border border-solid border-grey border-r-0"
              >
                <v-select
                  label="AD"
                  v-validate="'required'"
                  name="iplikBirimi"
                  placeholder="Birim Seçiniz"
                  :options="birimler"
                  :filterable="true"
                  class="w-full"
                  v-model="iplikRequestData.birim"
                >
                </v-select>

                <template slot="prepend">
                  <div class="prepend-text">
                    <a
                      href="#"
                      @click="
                        popupAc('Birimler', 'GECOUST', 'STUNIT', birimler)
                      "
                      class="flex items-center text-sm"
                    >
                      <feather-icon icon="EditIcon" svgClasses="w-5 h-5" />
                    </a>
                  </div>
                </template>
              </vx-input-group>
              <span
                class="text-danger text-sm"
                v-show="errors.has('iplikBirimi')"
                >Seçilmesi zorunlu alan.</span
              >
            </div>
          </div>
          <div class="vx-row">
            <div class="vx-col sm:w-1/6 w-full mb-6">
              <label for="" class="vs-select--label"
                ><span class="kırmızı-center-label">*</span> İplik
                Numaraları</label
              >
              <vx-input-group
                class="mb-base ozel"
                prependClasses="border border-solid border-grey border-r-0"
              >
                <v-select
                  label="AD"
                  placeholder="İplik Numarası Seçiniz"
                  :options="iplikNumaralari"
                  :filterable="true"
                  v-validate="'required'"
                  name="iplikNo"
                  class="w-full"
                  v-model="iplikRequestData.IPLIKNO"
                >
                </v-select>

                <template slot="prepend">
                  <div class="prepend-text">
                    <a
                      href="#"
                      @click="
                        popupAc(
                          'İplik Numaraları',
                          'GECOUST',
                          '!GRUP04',
                          iplikNumaralari
                        )
                      "
                      class="flex items-center text-sm"
                    >
                      <feather-icon icon="EditIcon" svgClasses="w-5 h-5" />
                    </a>
                  </div>
                </template>
              </vx-input-group>
              <span class="text-danger text-sm" v-show="errors.has('iplikNo')"
                >Seçilmesi zorunlu alan.</span
              >
            </div>
            <div class="vx-col sm:w-1/6 w-full mb-6">
              <!-- Buradaki validasyonlar örnek amaçlı bırakılmıştır. -->

              <label for="" class="vs-select--label">
                <span class="kırmızı-center-label">*</span> Flaman Sayısı</label
              >
              <vs-input
                v-validate="'required'"
                name="flamanS"
                class="w-full"
                @keypress="isNumber($event)"
                placeholder="Sayı Giriniz"
                v-model="iplikRequestData.FLAMANSAYI"
              />
              <span class="text-danger text-sm" v-show="errors.has('flamanS')"
                >Doldurulması zorunlu alan.</span
              >
            </div>
            <div class="vx-col sm:w-1/6 w-full mb-6">
              <label for="" class="vs-select--label">
                <span class="kırmızı-center-label">*</span> Tur Sayıları</label
              >
              <vx-input-group
                class="mb-base ozel"
                prependClasses="border border-solid border-grey border-r-0"
              >
                <v-select
                  label="AD"
                  v-validate="'required'"
                  name="turSayi"
                  placeholder="Tur Sayısı Seçiniz"
                  :options="turSayilari"
                  :filterable="true"
                  class="w-full"
                  v-model="iplikRequestData.TURSAYI"
                >
                </v-select>

                <template slot="prepend">
                  <div class="prepend-text">
                    <a
                      href="#"
                      @click="
                        popupAc(
                          'Tur Sayısı Seçiniz',
                          'GECOUST',
                          '!GRUP05',
                          turSayilari
                        )
                      "
                      class="flex items-center text-sm"
                    >
                      <feather-icon icon="EditIcon" svgClasses="w-5 h-5" />
                    </a>
                  </div>
                </template>
              </vx-input-group>
              <span class="text-danger text-sm" v-show="errors.has('turSayi')"
                >Seçilmesi zorunlu alan.</span
              >
            </div>
            <div class="vx-col sm:w-1/6 w-full mb-6">
              <label for="" class="vs-select--label">
                <span class="kırmızı-center-label">*</span> Puntalar</label
              >
              <vx-input-group
                class="mb-base ozel"
                prependClasses="border border-solid border-grey border-r-0"
              >
                <v-select
                  label="AD"
                  placeholder="Punta Seçiniz"
                  :options="puntalar"
                  v-validate="'required'"
                  name="punta"
                  :filterable="true"
                  class="w-full"
                  v-model="iplikRequestData.PUNTA"
                >
                </v-select>

                <template slot="prepend">
                  <div class="prepend-text">
                    <a
                      href="#"
                      @click="
                        popupAc('Punta Seçiniz', 'GECOUST', '!GRUP06', puntalar)
                      "
                      class="flex items-center text-sm"
                    >
                      <feather-icon icon="EditIcon" svgClasses="w-5 h-5" />
                    </a>
                  </div>
                </template>
              </vx-input-group>
              <span class="text-danger text-sm" v-show="errors.has('punta')"
                >Seçilmesi zorunlu alan.</span
              >
            </div>
            <div class="vx-col sm:w-1/6 w-full mb-6">
              <label for="" class="vs-select--label">
                <span class="kırmızı-center-label">*</span> Çekim
                Şekilleri</label
              >
              <vx-input-group
                class="mb-base ozel"
                prependClasses="border border-solid border-grey border-r-0"
              >
                <v-select
                  label="AD"
                  v-validate="'required'"
                  name="cekimSekli"
                  placeholder="Çekim Şekli Seçiniz"
                  :options="cekimSekilleri"
                  :filterable="true"
                  class="w-full"
                  v-model="iplikRequestData.CEKIMSEKLI"
                >
                </v-select>

                <template slot="prepend">
                  <div class="prepend-text">
                    <a
                      href="#"
                      @click="
                        popupAc(
                          'Çekim Şekli Seçiniz',
                          'GECOUST',
                          '!GRUP07',
                          cekimSekilleri
                        )
                      "
                      class="flex items-center text-sm"
                    >
                      <feather-icon icon="EditIcon" svgClasses="w-5 h-5" />
                    </a>
                  </div>
                </template>
              </vx-input-group>
              <span
                class="text-danger text-sm"
                v-show="errors.has('cekimSekli')"
                >Seçilmesi zorunlu alan.</span
              >
            </div>
            <div class="vx-col sm:w-1/6 w-full mb-6">
              <label for="" class="vs-select--label">
                <span class="kırmızı-center-label">*</span>
                Kompozisyonlar</label
              >
              <vx-input-group
                class="mb-base ozel"
                prependClasses="border border-solid border-grey border-r-0"
              >
                <v-select
                  label="AD"
                  placeholder="Kompozisyon Seçiniz"
                  :options="kompozisyonlar"
                  v-validate="'required'"
                  name="komp"
                  :filterable="true"
                  class="w-full"
                  v-model="iplikRequestData.KOMP"
                >
                </v-select>

                <template slot="prepend">
                  <div class="prepend-text">
                    <a
                      href="#"
                      @click="
                        popupAc(
                          'Kompozisyon Seçiniz',
                          'GECOUST',
                          '!GRUP08',
                          kompozisyonlar
                        )
                      "
                      class="flex items-center text-sm"
                    >
                      <feather-icon icon="EditIcon" svgClasses="w-5 h-5" />
                    </a>
                  </div>
                </template>
              </vx-input-group>
              <span class="text-danger text-sm" v-show="errors.has('komp')"
                >Seçilmesi zorunlu alan.</span
              >
            </div>
          </div>
          <div class="vx-row">
            <div class="vx-col sm:w-1/3 w-full mb-3">
              <label for="" class="vs-select--label">
                <span class="kırmızı-center-label">*</span> Parlaklıklar</label
              >
              <vx-input-group
                class="mb-base ozel"
                prependClasses="border border-solid border-grey border-r-0"
              >
                <v-select
                  label="AD"
                  placeholder="Parlaklık Seçiniz"
                  :options="parlakliklar"
                  v-validate="'required'"
                  :filterable="true"
                  name="parlaklik"
                  class="w-full"
                  v-model="iplikRequestData.PARLAKLIK"
                >
                </v-select>

                <template slot="prepend">
                  <div class="prepend-text">
                    <a
                      href="#"
                      @click="
                        popupAc(
                          'Parlaklık Seçiniz',
                          'GECOUST',
                          '!GRUP09',
                          parlakliklar
                        )
                      "
                      class="flex items-center text-sm"
                    >
                      <feather-icon icon="EditIcon" svgClasses="w-5 h-5" />
                    </a>
                  </div>
                </template>
              </vx-input-group>
              <span class="text-danger text-sm" v-show="errors.has('parlaklik')"
                >Seçilmesi zorunlu alan.</span
              >
            </div>
            <div class="vx-col sm:w-1/3 w-full mb-3">
              <label for="" class="vs-select--label">
                <span class="kırmızı-center-label">*</span> Renkler</label
              >
              <vx-input-group
                class="mb-base ozel"
                prependClasses="border border-solid border-grey border-r-0"
              >
                <v-select
                  label="AD"
                  v-validate="'required'"
                  name="renk"
                  placeholder="Renk Seçiniz"
                  :options="renkler"
                  :filterable="true"
                  class="w-full"
                  v-model="iplikRequestData.RENK"
                >
                </v-select>

                <template slot="prepend">
                  <div class="prepend-text">
                    <a
                      href="#"
                      @click="
                        popupAc('Renk Seçiniz', 'GECOUST', '!GRUP10', renkler)
                      "
                      class="flex items-center text-sm"
                    >
                      <feather-icon icon="EditIcon" svgClasses="w-5 h-5" />
                    </a>
                  </div>
                </template>
              </vx-input-group>
              <span class="text-danger text-sm" v-show="errors.has('renk')"
                >Seçilmesi zorunlu alan.</span
              >
            </div>
            <div class="vx-col sm:w-1/3 w-full mb-3" style="margin-top: 20px">
              <div class="vx-col w-full">
                <div style="float: right">
                  <vs-button
                    :disabled="kaydedildi"
                    class="mr-3 mb-2"
                    @click="iplikKaydet"
                    >Kaydet</vs-button
                  >
                  <vs-button
                    :disabled="kaydedildi"
                    class="mr-3 mb-2"
                    @click="iplikKaydetKapat"
                    >Kaydet & Kapat</vs-button
                  >
                  <vs-button
                    color="warning"
                    type="border"
                    class="mb-2"
                    @click="iplikRequestTemizle"
                    >Temizle</vs-button
                  >
                </div>
              </div>
            </div>
          </div>
          <div class="vx-row"></div>
          <br />
          <br />
          <br />
          <br />
          <br />
          <br />
          <br />
          <br />
          <br />
          <br />
        </form>
      </vs-popup>
    </div>
    <!-- İPLİK ÖZEL POPUP -->

    <!-- COZGU OZEL POPUP -->
    <div v-if="comp.key == 'TexStokKartTanimlariCozgu'" class="vx-row">
      <vs-popup
        fullscreen
        class="holamundo"
        title="Çözgü Tanımlama"
        :active.sync="cozguEditPopup"
      >
        <form ref="cozguForm">
          <div class="vx-row">
            <div class="vx-col sm:w-1/3 w-full mb-3">
              <vs-input
                disabled
                class="w-full"
                label="Çözgü Kodu"
                placeholder="Çözgü Kodu"
                v-model="cozguRequestData.KOD"
              />
            </div>

            <div class="vx-col sm:w-1/3 w-full mb-3">
              <vs-input
                label="Çözgü Tanımı"
                class="w-full"
                placeholder="Çözgü Tanımı"
                v-model="cozguRequestData.AD"
              />
            </div>
            <div class="vx-col sm:w-1/3 w-full mb-3"></div>
          </div>

          <div class="vx-row">
            <div class="vx-col sm:w-1/3 w-full mb-3">
              <label for="" class="vs-select--label">
                <span class="kırmızı-center-label">*</span> Ürün Desen
                Kodu</label
              >
              <vs-input
                class="w-full"
                v-validate="'required'"
                name="cozguDesen"
                placeholder="Ürün Desen Kodu"
                v-model="cozguRequestData.DESEN"
              />
              <span
                class="text-danger text-sm"
                v-show="errors.has('cozguDesen')"
                >Doldurulması zorunlu alan.</span
              >
              <span class="text-danger text-sm" v-show="cozguDesenKontrol"
                >Girilen desen kodu için daha önce çözgü kodu
                oluşturulmuş.</span
              >
            </div>
            <div class="vx-col sm:w-1/3 w-full mb-3">
              <label><span class="kırmızı-center-label">*</span>Birimler</label>
              <vx-input-group
                class="mb-base ozel"
                prependClasses="border border-solid border-grey border-r-0"
              >
                <v-select
                  label="AD"
                  placeholder="Birim Seçiniz"
                  :options="birimler"
                  v-validate="'required'"
                  name="cozguDesen"
                  :filterable="true"
                  class="w-full"
                  v-model="cozguRequestData.birim"
                >
                </v-select>
                <template slot="prepend">
                  <div class="prepend-text">
                    <a
                      href="#"
                      @click="
                        popupAc('Birimler', 'GECOUST', 'STUNIT', birimler)
                      "
                      class="flex items-center text-sm"
                    >
                      <feather-icon icon="EditIcon" svgClasses="w-5 h-5" />
                    </a>
                  </div>
                </template>
              </vx-input-group>
              <span
                class="text-danger text-sm"
                v-show="errors.has('cozguDesen')"
                >Seçilmesi zorunlu alan.</span
              >
            </div>
            <div class="vx-col sm:w-1/3 w-full mb-3" style="margin-top: 20px">
              <div class="vx-col w-full">
                <div style="float: right">
                  <vs-button
                    :disabled="kaydedildi"
                    class="mr-3 mb-2"
                    @click="cozguKaydet"
                    >Kaydet</vs-button
                  >
                  <vs-button
                    :disabled="kaydedildi"
                    class="mr-3 mb-2"
                    @click="cozguKaydetKapat"
                    >Kaydet & Kapat</vs-button
                  >
                  <vs-button
                    color="warning"
                    type="border"
                    class="mb-2"
                    @click="cozguRequestTemizle"
                    >Temizle</vs-button
                  >
                </div>
              </div>
            </div>
          </div>
          <br />
          <br />
          <br />
          <br />
          <br />
          <br />
          <br />
          <br />
          <br />
          <br />
        </form>
      </vs-popup>
    </div>
    <!-- COZGU OZEL POPUP -->

    <!-- BOYA KİMYASAL OZEL POPUP -->
    <div v-if="comp.key == 'TexStokKartTanimlariBoyaKimyasal'" class="vx-row">
      <vs-popup
        fullscreen
        class="holamundo"
        title="Boya Kimyasal Tanımlama"
        :active.sync="boyaKimyasalEditPopup"
      >
        <div class="vx-row">
          <div class="vx-col sm:w-1/3 w-full mb-3">
            <vs-input
              disabled
              class="w-full"
              label="Ürün Kodu"
              placeholder="Ürün Kodu"
              v-model="boyaKimyasalRequestData.KOD"
            />
          </div>

          <div class="vx-col sm:w-1/3 w-full mb-3">
            <label for="" class="vs-select--label">
              <span class="kırmızı-center-label">*</span>Ürün Tanımı</label
            >
            <vs-input
              v-validate="'required'"
              name="boyaKimyasalTanimi"
              class="w-full"
              placeholder="Ürün Tanımı"
              v-model="boyaKimyasalRequestData.AD"
            />
            <span
              class="text-danger text-sm"
              v-show="errors.has('boyaKimyasalTanimi')"
              >Doldurması zorunlu alan.</span
            >
          </div>
          <div class="vx-col sm:w-1/3 w-full mb-3">
            <label for="" class="vs-select--label">
              <span class="kırmızı-center-label">*</span>Birimler</label
            >
            <vx-input-group
              class="mb-base"
              prependClasses="border border-solid border-grey border-r-0"
            >
              <v-select
                label="AD"
                v-validate="'required'"
                name="boyaKimyasalTanimi"
                placeholder="Birim Seçiniz"
                :options="birimler"
                :filterable="true"
                class="w-full"
                v-model="boyaKimyasalRequestData.birim"
              >
              </v-select>
              <template slot="prepend">
                <div class="prepend-text">
                  <a
                    href="#"
                    @click="popupAc('Birimler', 'GECOUST', 'STUNIT', birimler)"
                    class="flex items-center text-sm"
                  >
                    <feather-icon icon="EditIcon" svgClasses="w-5 h-5" />
                  </a>
                </div>
              </template>
            </vx-input-group>
          </div>
        </div>

        <div class="vx-row">
          <div class="vx-col sm:w-1/3 w-full mb-3">
            <label for="" class="vs-select--label">Türler</label>
            <vx-input-group
              class="mb-base ozel"
              prependClasses="border border-solid border-grey border-r-0"
            >
              <v-select
                label="Türü"
                placeholder="Türü Seçiniz"
                :options="turler"
                :filterable="true"
                class="w-full"
                v-validate="'required'"
                name="boyaKimyasalTuru"
                v-model="boyaKimyasalRequestData.TURU"
              >
              </v-select>
            </vx-input-group>
            <span
              class="text-danger text-sm"
              v-show="errors.has('boyaKimyasalTuru')"
              >Seçilmesi zorunlu alan.</span
            >
          </div>
          <div class="vx-col sm:w-1/3 w-full mb-3">
            <label for="" class="vs-select--label"
              ><span class="kırmızı-center-label">*</span>Boya Türü</label
            >
            <vx-input-group
              class="mb-base ozel"
              prependClasses="border border-solid border-grey border-r-0"
            >
              <v-select
                label="AD"
                placeholder="Boya Türü Seçiniz"
                :options="boyalar"
                :disabled="turuKonrolEtBoya"
                :filterable="true"
                class="w-full"
                v-model="boyaKimyasalRequestData.BOYATURU"
              >
              </v-select>
              <template slot="prepend">
                <div class="prepend-text">
                  <a
                    href="#"
                    @click="
                      popupAc('Boya Türleri', 'GECOUST', '!GRUP11', boyalar)
                    "
                    class="flex items-center text-sm"
                  >
                    <feather-icon icon="EditIcon" svgClasses="w-5 h-5" />
                  </a>
                </div>
              </template>
            </vx-input-group>
          </div>
          <div class="vx-col sm:w-1/3 w-full mb-3">
            <label for="" class="vs-select--label">Kimyasal Türü</label>
            <vx-input-group
              class="mb-base"
              prependClasses="border border-solid border-grey border-r-0"
            >
              <v-select
                label="AD"
                :disabled="turuKontrolEtKimyasal"
                placeholder="Kimyasal Türü Seçiniz"
                :options="kimyasallar"
                :filterable="true"
                class="w-full"
                v-model="boyaKimyasalRequestData.KIMYATURU"
              >
              </v-select>
              <template slot="prepend">
                <div class="prepend-text">
                  <a
                    href="#"
                    @click="
                      popupAc(
                        'Kimyasal Türleri',
                        'GECOUST',
                        '!GRUP12',
                        kimyasallar
                      )
                    "
                    class="flex items-center text-sm"
                  >
                    <feather-icon icon="EditIcon" svgClasses="w-5 h-5" />
                  </a>
                </div>
              </template>
            </vx-input-group>
          </div>
        </div>
        <div class="vx-row">
          <div class="vx-col sm:w-1/3 w-full mb-3"></div>
          <div class="vx-col sm:w-1/3 w-full mb-3"></div>
          <div class="vx-col sm:w-1/3 w-full mb-3" style="margin-top: 20px">
            <div class="vx-col w-full">
              <div style="float: right">
                <vs-button
                  :disabled="kaydedildi"
                  class="mr-3 mb-2"
                  @click="boyaKimyasalKaydet"
                  >Kaydet</vs-button
                >
                <vs-button
                  :disabled="kaydedildi"
                  class="mr-3 mb-2"
                  @click="boyaKimyasalKaydetKapat"
                  >Kaydet & Kapat</vs-button
                >

                <vs-button
                  color="warning"
                  type="border"
                  class="mb-2"
                  @click="boyaKimyasalRequestTemizle"
                  >Temizle</vs-button
                >
              </div>
            </div>
          </div>
        </div>
        <br />
        <br />
        <br />
        <br />
        <br />
        <br />
        <br />
        <br />
        <br />
        <br />
      </vs-popup>
    </div>
    <!-- BOYA KİMYASAL OZEL POPUP -->

    <!-- APRETAN OZEL POPUP -->
    <div v-if="comp.key == 'TexStokKartTanimlariApretan'" class="vx-row">
      <vs-popup
        fullscreen
        class="holamundo"
        title="Apretan Tanımlama"
        :active.sync="apretanEditPopup"
      >
        <div class="vx-row">
          <div class="vx-col sm:w-1/3 w-full mb-3">
            <vs-input
              disabled
              class="w-full"
              label="Ürün Kodu"
              placeholder="Ürün Kodu"
              v-model="apretanRequestData.KOD"
            />
          </div>

          <div class="vx-col sm:w-1/3 w-full mb-3">
            <label for="" class="vs-select--label">
              <span class="kırmızı-center-label">*</span>Ürün Tanımı</label
            >
            <vs-input
              class="w-full"
              v-validate="'required'"
              name="apretanTanimi"
              placeholder="Ürün Tanımı"
              v-model="apretanRequestData.AD"
            />
            <span
              class="text-danger text-sm"
              v-show="errors.has('apretanTanimi')"
              >Doldurması zorunlu alan.</span
            >
          </div>
          <div class="vx-col sm:w-1/3 w-full mb-3">
            <label for="" class="vs-select--label">
              <span class="kırmızı-center-label">*</span>Birimler</label
            >
            <vx-input-group
              class="mb-base ozel"
              prependClasses="border border-solid border-grey border-r-0"
            >
              <v-select
                label="AD"
                placeholder="Birim Seçiniz"
                :options="birimler"
                v-validate="'required'"
                name="apretanBirimi"
                :filterable="true"
                class="w-full"
                v-model="apretanRequestData.birim"
              >
              </v-select>
              <template slot="prepend">
                <div class="prepend-text">
                  <a
                    href="#"
                    @click="popupAc('Birimler', 'GECOUST', 'STUNIT', birimler)"
                    class="flex items-center text-sm"
                  >
                    <feather-icon icon="EditIcon" svgClasses="w-5 h-5" />
                  </a>
                </div>
              </template>
            </vx-input-group>
            <span
              class="text-danger text-sm"
              v-show="errors.has('apretanBirimi')"
              >Seçilmesi zorunlu alan.</span
            >
          </div>
        </div>

        <div class="vx-row">
          <div class="vx-col sm:w-1/3 w-full mb-3"></div>
          <div class="vx-col sm:w-1/3 w-full mb-3"></div>
          <div class="vx-col sm:w-1/3 w-full mb-3" style="margin-top: 20px">
            <div class="vx-col w-full">
              <div style="float: right">
                <vs-button
                  :disabled="kaydedildi"
                  class="mr-3 mb-2"
                  @click="apretanKaydet"
                  >Kaydet</vs-button
                >
                <vs-button
                  :disabled="kaydedildi"
                  class="mr-3 mb-2"
                  @click="apretanKaydetKapat"
                  >Kaydet & Kapat</vs-button
                >
                <vs-button
                  color="warning"
                  type="border"
                  class="mb-2"
                  @click="apretanRequestTemizle"
                  >Temizle</vs-button
                >
              </div>
            </div>
          </div>
        </div>
        <br />
        <br />
        <br />
        <br />
        <br />
        <br />
        <br />
        <br />
        <br />
        <br />
      </vs-popup>
    </div>
    <!-- APRETAN OZEL POPUP -->

    <!-- YARDIMCI MALZEME OZEL POPUP -->
    <div
      v-if="comp.key == 'TexStokKartTanimlariYardimciMalzeme'"
      class="vx-row"
    >
      <vs-popup
        fullscreen
        class="holamundo"
        title="Yardımcı Malzeme Tanımlama"
        :active.sync="yardimciMalzemeEditPopup"
      >
        <div class="vx-row">
          <div class="vx-col sm:w-1/3 w-full mb-3">
            <vs-input
              disabled
              class="w-full"
              name="yardimciMalzemeKodu"
              label="Yardımcı Malzeme Kodu"
              placeholder="Yardımcı Malzeme Kodu"
              v-model="yardimciMalzemeRequestData.KOD"
            />
          </div>
          <div class="vx-col sm:w-1/3 w-full mb-3">
            <label for="" class="vs-select--label">
              <span class="kırmızı-center-label">*</span>Malzeme Grupları</label
            >
            <vx-input-group
              class="mb-base ozel"
              prependClasses="border border-solid border-grey border-r-0"
            >
              <v-select
                label="AD"
                placeholder="Malzeme Grubu Seçiniz"
                :options="malzemeGruplari"
                :filterable="true"
                class="w-full"
                v-validate="'required'"
                name="malzemeGrubu"
                v-model="yardimciMalzemeRequestData.MALZGRUBU"
              >
              </v-select>
              <template slot="prepend">
                <div class="prepend-text">
                  <a
                    href="#"
                    @click="
                      popupAc(
                        'Malzeme Grupları',
                        'GECOUST',
                        '!GRUP13',
                        malzemeGruplari
                      )
                    "
                    class="flex items-center text-sm"
                  >
                    <feather-icon icon="EditIcon" svgClasses="w-5 h-5" />
                  </a>
                </div>
              </template>
            </vx-input-group>
            <span
              class="text-danger text-sm"
              v-show="errors.has('malzemeGrubu')"
              >Seçilmesi zorunlu alan.</span
            >
          </div>
          <div class="vx-col sm:w-1/3 w-full mb-3">
            <vs-input
              label="Malzeme Tanımı"
              v-validate="'required'"
              name="malzemeTanimi"
              class="w-full"
              placeholder="Malzeme Tanımı"
              v-model="yardimciMalzemeRequestData.AD"
            />
            <span
              class="text-danger text-sm"
              v-show="errors.has('malzemeTanimi')"
              >Doldurması zorunlu alan.</span
            >
          </div>
        </div>

        <div class="vx-row">
          <div class="vx-col sm:w-1/3 w-full mb-3">
            <label for="" class="vs-select--label"
              ><span class="kırmızı-center-label">*</span>Satın Alma
              Birimleri</label
            >
            <vx-input-group
              class="mb-base ozel"
              prependClasses="border border-solid border-grey border-r-0"
            >
              <v-select
                label="AD"
                placeholder="Satın Alma Birimi Seçiniz"
                :options="birimler"
                :filterable="true"
                v-validate="'required'"
                name="satinAlmaBirimi"
                class="w-full"
                v-model="yardimciMalzemeRequestData.STNALMA"
              >
              </v-select>
              <template slot="prepend">
                <div class="prepend-text">
                  <a
                    href="#"
                    @click="
                      popupAc(
                        'Satın Alma Birimleri',
                        'GECOUST',
                        'STUNIT',
                        birimler
                      )
                    "
                    class="flex items-center text-sm"
                  >
                    <feather-icon icon="EditIcon" svgClasses="w-5 h-5" />
                  </a>
                </div>
              </template>
            </vx-input-group>
            <span
              class="text-danger text-sm"
              v-show="errors.has('satinAlmaBirimi')"
              >Seçilmesi zorunlu alan.</span
            >
          </div>
          <div class="vx-col sm:w-1/3 w-full mb-3">
            <label for="" class="vs-select--label">
              <span class="kırmızı-center-label">*</span>Sarf Birimleri</label
            >
            <vx-input-group
              class="mb-base ozel"
              prependClasses="border border-solid border-grey border-r-0"
            >
              <v-select
                label="AD"
                placeholder="Sarf Birimi Seçiniz"
                :options="birimler"
                :filterable="true"
                class="w-full"
                v-validate="'required'"
                name="sarfMalz"
                v-model="yardimciMalzemeRequestData.SARF"
              >
              </v-select>
              <template slot="prepend">
                <div class="prepend-text">
                  <a
                    href="#"
                    @click="
                      popupAc('Sarf Birimleri', 'GECOUST', 'STUNIT', birimler)
                    "
                    class="flex items-center text-sm"
                  >
                    <feather-icon icon="EditIcon" svgClasses="w-5 h-5" />
                  </a>
                </div>
              </template>
            </vx-input-group>
            <span class="text-danger text-sm" v-show="errors.has('sarfMalz')"
              >Seçilmesi zorunlu alan.</span
            >
          </div>
          <div class="vx-col sm:w-1/3 w-full mb-3">
            <vs-input
              name="do"
              v-validate="'required'"
              label="Dönüşüm Oranı"
              :disabled="donusumKontrolEt"
              class="w-full"
              @keypress="isNumber($event)"
              placeholder="Dönüşüm Oranı"
              v-model="yardimciMalzemeRequestData.DO"
            />
            <span class="text-danger text-sm" v-show="errors.has('do')"
              >Bu alan sadece rakam kabul eder.</span
            >
          </div>
        </div>

        <div class="vx-row">
          <div class="vx-col sm:w-1/3 w-full mb-3">
            <label for="" class="vs-select--label">Malzeme Cinsleri</label>
            <vx-input-group
              class="mb-base"
              prependClasses="border border-solid border-grey border-r-0"
            >
              <v-select
                label="AD"
                placeholder="Malzeme Cinsi Seçiniz"
                :options="malzemeCinsleri"
                :filterable="true"
                class="w-full"
                v-model="yardimciMalzemeRequestData.MALZCINSI"
              >
              </v-select>
              <template slot="prepend">
                <div class="prepend-text">
                  <a
                    href="#"
                    @click="
                      popupAc(
                        'Malzeme Cinsleri',
                        'GECOUST',
                        '!GRUP14',
                        malzemeCinsleri
                      )
                    "
                    class="flex items-center text-sm"
                  >
                    <feather-icon icon="EditIcon" svgClasses="w-5 h-5" />
                  </a>
                </div>
              </template>
            </vx-input-group>
          </div>

          <div class="vx-col sm:w-1/3 w-full mb-3">
            <vs-input
              label="Ölçüler"
              class="w-full"
              placeholder="Ölçüler"
              v-model="yardimciMalzemeRequestData.OLCU"
            />
          </div>

          <div class="vx-col sm:w-1/3 w-full mb-3">
            <label for="" class="vs-select--label">Baskı Türleri</label>
            <vx-input-group
              class="mb-base"
              prependClasses="border border-solid border-grey border-r-0"
            >
              <v-select
                label="AD"
                placeholder="Baskı Türü Seçiniz"
                :options="baskiTurleri"
                :filterable="true"
                class="w-full"
                v-model="yardimciMalzemeRequestData.BASKITURU"
              >
              </v-select>
              <template slot="prepend">
                <div class="prepend-text">
                  <a
                    href="#"
                    @click="
                      popupAc(
                        'Baskı Türleri',
                        'GECOUST',
                        '!GRUP15',
                        baskiTurleri
                      )
                    "
                    class="flex items-center text-sm"
                  >
                    <feather-icon icon="EditIcon" svgClasses="w-5 h-5" />
                  </a>
                </div>
              </template>
            </vx-input-group>
          </div>
        </div>

        <div class="vx-row">
          <div class="vx-col sm:w-1/3 w-full mb-3">
            <vs-input
              label="Kalite"
              class="w-full"
              placeholder="Kalite"
              v-model="yardimciMalzemeRequestData.KALITE"
            />
          </div>

          <div class="vx-col sm:w-1/3 w-full mb-3">
            <vs-input
              label="Kalınlık"
              class="w-full"
              placeholder="Kalınlık"
              v-model="yardimciMalzemeRequestData.KALINLIK"
            />
          </div>

          <div class="vx-col sm:w-1/3 w-full mb-3">
            <label for="" class="vs-select--label">Renkler</label>
            <vx-input-group
              class="mb-base"
              prependClasses="border border-solid border-grey border-r-0"
            >
              <v-select
                label="AD"
                placeholder="Renk Seçiniz"
                :options="renkler"
                :filterable="true"
                class="w-full"
                v-model="yardimciMalzemeRequestData.RENK"
              >
              </v-select>
              <template slot="prepend">
                <div class="prepend-text">
                  <a
                    href="#"
                    @click="popupAc('Renkler', 'GECOUST', '!GRUP16', renkler)"
                    class="flex items-center text-sm"
                  >
                    <feather-icon icon="EditIcon" svgClasses="w-5 h-5" />
                  </a>
                </div>
              </template>
            </vx-input-group>
          </div>
        </div>

        <div class="vx-row">
          <div class="vx-col sm:w-1/6 w-full mb-6">
            <vs-input
              label="İç ÇAP (cm)"
              class="w-full"
              v-validate="'min_value:0'"
              name="iccap"
              placeholder="İç ÇAP"
              v-model="yardimciMalzemeRequestData.ICCAP"
            />
            <span class="text-danger text-sm" v-show="errors.has('iccap')"
              >Bu alan sadece rakam kabul eder.</span
            >
          </div>
          <div class="vx-col sm:w-1/6 w-full mb-6">
            <vs-input
              label="Dış ÇAP (cm)"
              class="w-full"
              placeholder="Dış ÇAP"
              name="discap"
              v-validate="'min_value:0'"
              v-model="yardimciMalzemeRequestData.DISCAP"
            />
            <span class="text-danger text-sm" v-show="errors.has('discap')"
              >Bu alan sadece rakam kabul eder.</span
            >
          </div>
          <div class="vx-col sm:w-1/6 w-full mb-6">
            <vs-input
              label="Et Kalınlığı (mm)"
              class="w-full"
              name="etkalinligi"
              v-validate="'min_value:0'"
              placeholder="Et Kalınlığı"
              v-model="yardimciMalzemeRequestData.ETKALINLIGI"
            />
            <span class="text-danger text-sm" v-show="errors.has('etkalinligi')"
              >Bu alan sadece rakam kabul eder.</span
            >
          </div>
          <div class="vx-col sm:w-1/6 w-full mb-6">
            <vs-input
              label="Min. Stok Seviyesi (Birim)"
              class="w-full"
              name="minstokseviyesi"
              v-validate="'min_value:0'"
              placeholder="Min. Stok Seviyesi"
              v-model="yardimciMalzemeRequestData.MIN_STOK"
            />
            <span
              class="text-danger text-sm"
              v-show="errors.has('minstokseviyesi')"
              >Bu alan sadece rakam kabul eder.</span
            >
          </div>
          <div class="vx-col sm:w-1/6 w-full mb-6">
            <vs-input
              label="Min. Tedarik Miktarı (Birim)"
              class="w-full"
              name="mintedarikmik"
              v-validate="'min_value:0'"
              placeholder="Min. Tedarik Miktarı"
              v-model="yardimciMalzemeRequestData.MIN_TEDARIK_MIK"
            />
            <span
              class="text-danger text-sm"
              v-show="errors.has('mintedarikmik')"
              >Bu alan sadece rakam kabul eder.</span
            >
          </div>
          <div class="vx-col sm:w-1/6 w-full mb-6">
            <vs-input
              label="Min. Tedarik Süresi (Gün)"
              class="w-full"
              name="mintedariksure"
              v-validate="'min_value:0'"
              placeholder="Min. Tedarik Süresi (Gün)"
              v-model="yardimciMalzemeRequestData.MIN_TEDARIK_SURESI"
            />
            <span
              class="text-danger text-sm"
              v-show="errors.has('mintedariksure')"
              >Bu alan sadece rakam kabul eder.</span
            >
          </div>
        </div>
        <div class="vx-row">
          <div class="vx-col sm:w-6/6 w-full mb-6">
            <ozel-yukleyici
              ref="upload"
              :action="urlRequest"
              :show-upload-button="false"
              text="Belge Ekle"
              fileName="file"
            />
          </div>
        </div>

        <div class="vx-row">
          <div class="vx-col sm:w-1/3 w-full mb-3"></div>
          <div class="vx-col sm:w-1/3 w-full mb-3"></div>
          <div class="vx-col sm:w-1/3 w-full mb-3" style="margin-top: 20px">
            <div class="vx-col w-full">
              <div style="float: right">
                <vs-button
                  :disabled="kaydedildi"
                  class="mr-3 mb-2"
                  @click="yardimciMalzemeKaydet"
                  >Kaydet</vs-button
                >
                <vs-button
                  :disabled="kaydedildi"
                  class="mr-3 mb-2"
                  @click="yardimciMalzemeKaydetKapat"
                  >Kaydet & Kapat</vs-button
                >
                <vs-button
                  color="warning"
                  type="border"
                  class="mb-2"
                  @click="yardimciMalzemeRequestTemizle"
                  >Temizle</vs-button
                >
              </div>
            </div>
          </div>
        </div>

        <br />
        <br />
        <br />
        <br />
        <br />
        <br />
        <br />
        <br />
        <br />
        <br />
      </vs-popup>
    </div>
    <!-- YARDIMCI MALZEME OZEL POPUP -->

    <!-- SACAK -->
    <div v-if="comp.key == 'TexStokKartTanimlariSacak'" class="vx-row">
      <vs-popup
        fullscreen
        class="holamundo"
        title="Saçak Tanımlama"
        :active.sync="sacakEditPopup"
      >
        <div class="vx-row">
          <div class="vx-col sm:w-1/3 w-full mb-3">
            <vs-input
              disabled
              class="w-full"
              name="sacakKodu"
              label="Saçak Kodu"
              placeholder="Saçak Kodu"
              v-model="sacakRequestData.KOD"
            />
          </div>
          <div class="vx-col sm:w-1/3 w-full mb-3">
            <label for="" class="vs-select--label">
              <span class="kırmızı-center-label">*</span>Saçak Tanımı</label
            >
            <vs-input
              class="w-full"
              v-validate="'required'"
              name="sacakTanimi"
              placeholder="Saçak Tanımı"
              v-model="sacakRequestData.AD"
            />
            <span class="text-danger text-sm" v-show="errors.has('sacakTanimi')"
              >Doldurması zorunlu alan.</span
            >
          </div>
          <div class="vx-col sm:w-1/3 w-full mb-3">
            <label for="" class="vs-select--label">
              <span class="kırmızı-center-label">*</span>Kategori</label
            >
            <vx-input-group
              class="mb-base ozel"
              prependClasses="border border-solid border-grey border-r-0"
            >
              <v-select
                label="AD"
                placeholder="Kategori Seçiniz"
                :options="kategoriler"
                v-validate="'required'"
                name="kategori"
                :filterable="true"
                class="w-full"
                v-model="sacakRequestData.KATEGORI"
              >
              </v-select>
              <template slot="prepend">
                <div class="prepend-text">
                  <a
                    href="#"
                    @click="
                      popupAc('Kategoriler', 'GECOUST', '!GRUP17', kategoriler)
                    "
                    class="flex items-center text-sm"
                  >
                    <feather-icon icon="EditIcon" svgClasses="w-5 h-5" />
                  </a>
                </div>
              </template>
            </vx-input-group>
            <span class="text-danger text-sm" v-show="errors.has('kategori')"
              >Seçilmesi zorunlu alan.</span
            >
          </div>
        </div>

        <div class="vx-row">
          <div class="vx-col sm:w-1/3 w-full mb-3">
            <label for="" class="vs-select--label">
              <span class="kırmızı-center-label">*</span> Genişlik (ürün çapı)
              cm</label
            >
            <vs-input
              v-validate="'required'"
              name="genislik"
              class="w-full"
              @keypress="isNumber($event)"
              placeholder="Genişlik Giriniz"
              v-model="sacakRequestData.GENISLIK"
            />
            <span class="text-danger text-sm" v-show="errors.has('genislik')"
              >Doldurulması zorunlu alan.</span
            >
          </div>
          <div class="vx-col sm:w-1/3 w-full mb-3">
            <label for="" class="vs-select--label"
              ><span class="kırmızı-center-label">*</span> Birimler</label
            >
            <vx-input-group
              class="mb-base ozel"
              prependClasses="border border-solid border-grey border-r-0"
            >
              <v-select
                label="AD"
                v-validate="'required'"
                name="sacakBirimi"
                placeholder="Birim Seçiniz"
                :options="birimler"
                :filterable="true"
                class="w-full"
                v-model="sacakRequestData.birim"
              >
              </v-select>

              <template slot="prepend">
                <div class="prepend-text">
                  <a
                    href="#"
                    @click="popupAc('Birimler', 'GECOUST', 'STUNIT', birimler)"
                    class="flex items-center text-sm"
                  >
                    <feather-icon icon="EditIcon" svgClasses="w-5 h-5" />
                  </a>
                </div>
              </template>
            </vx-input-group>
            <span class="text-danger text-sm" v-show="errors.has('sacakBirimi')"
              >Seçilmesi zorunlu alan.</span
            >
          </div>
          <div class="vx-col sm:w-1/3 w-full mb-3">
            <label for="" class="vs-select--label"
              ><span class="kırmızı-center-label"></span> Numuneyi Talep Eden
              Müşteri</label
            >
            <vx-input-group
              class="mb-base ozel"
              prependClasses="border border-solid border-grey border-r-0"
            >
              <v-select
                label="AD"
                name="musteri"
                placeholder="Müşteri Seçiniz"
                :options="musteriler"
                :filterable="false"
                class="w-full"
                :getOptionLabel="(musteriler) => musteriler.AD"
                v-model="sacakRequestData.MUSTERI"
                @search="musteriAra"
              >
                <template slot="no-options"> Müşteri Ara.. </template>
                <template slot="option" slot-scope="option">
                  <div class="d-center">
                    {{ option["AD"] }}
                  </div>
                </template>
                <template slot="selected-option" slot-scope="option">
                  <div class="selected d-center">
                    {{ option["AD"] }}
                  </div>
                </template>
              </v-select>
            </vx-input-group>
            <span class="text-danger text-sm" v-show="errors.has('musteri')"
              >Seçilmesi zorunlu alan.</span
            >
          </div>
        </div>

        <div class="vx-row">
          <div class="vx-col sm:w-3/3 w-full mb-3">
            <label for="" class="vs-select--label">
              <span class="kırmızı-center-label">*</span> Açıklama</label
            >
            <vs-textarea v-model="sacakRequestData.ACIKLAMA" height="200px" />
          </div>
        </div>

        <div class="vx-row">
          <div class="vx-col sm:w-6/6 w-full mb-6">
            <ozel-yukleyici
              ref="upload"
              :action="urlRequest"
              :show-upload-button="false"
              text="Belge Ekle"
              fileName="file"
            />
          </div>
        </div>

        <div class="vx-row">
          <div class="vx-col sm:w-1/3 w-full mb-3"></div>
          <div class="vx-col sm:w-1/3 w-full mb-3"></div>
          <div class="vx-col sm:w-1/3 w-full mb-3" style="margin-top: 20px">
            <div class="vx-col w-full">
              <div style="float: right">
                <vs-button
                  :disabled="kaydedildi"
                  class="mr-3 mb-2"
                  @click="sacakKaydet"
                  >Kaydet</vs-button
                >
                <vs-button
                  :disabled="kaydedildi"
                  class="mr-3 mb-2"
                  @click="sacakKaydetKapat"
                  >Kaydet & Kapat</vs-button
                >
                <vs-button
                  color="warning"
                  type="border"
                  class="mb-2"
                  @click="sacakRequestTemizle"
                  >Temizle</vs-button
                >
              </div>
            </div>
          </div>
        </div>

        <br />
        <br />
        <br />
        <br />
        <br />
        <br />
        <br />
        <br />
        <br />
        <br />
      </vs-popup>
    </div>
    <!-- SACAK -->

    <!-- SACAK -->
    <div v-if="comp.key == 'TexStokKartTanimlariKordon'" class="vx-row">
      <vs-popup
        fullscreen
        class="holamundo"
        title="Kordon Tanımlama"
        :active.sync="kordonEditPopup"
      >
        <div class="vx-row">
          <div class="vx-col sm:w-1/3 w-full mb-3">
            <vs-input
              disabled
              class="w-full"
              name="kordonKodu"
              label="Kordon Kodu"
              placeholder="Kordon Kodu"
              v-model="kordonRequestData.KOD"
            />
          </div>
          <div class="vx-col sm:w-1/3 w-full mb-3">
            <label for="" class="vs-select--label">
              <span class="kırmızı-center-label">*</span>Kordon Tanımı</label
            >
            <vs-input
              class="w-full"
              v-validate="'required'"
              name="kordonTanimi"
              placeholder="Kordon Tanımı"
              v-model="kordonRequestData.AD"
            />
            <span
              class="text-danger text-sm"
              v-show="errors.has('kordonTanimi')"
              >Doldurması zorunlu alan.</span
            >
          </div>
          <div class="vx-col sm:w-1/3 w-full mb-3">
            <label for="" class="vs-select--label">
              <span class="kırmızı-center-label">*</span>Kategori</label
            >
            <vx-input-group
              class="mb-base ozel"
              prependClasses="border border-solid border-grey border-r-0"
            >
              <v-select
                label="AD"
                placeholder="Kategori Seçiniz"
                :options="kategoriler"
                v-validate="'required'"
                name="kordonkategori"
                :filterable="true"
                class="w-full"
                v-model="kordonRequestData.KATEGORI"
              >
              </v-select>
              <template slot="prepend">
                <div class="prepend-text">
                  <a
                    href="#"
                    @click="
                      popupAc(
                        'Kategoriler',
                        'GECOUST',
                        '!GRUP18',
                        kategoriler
                      )
                    "
                    class="flex items-center text-sm"
                  >
                    <feather-icon icon="EditIcon" svgClasses="w-5 h-5" />
                  </a>
                </div>
              </template>
            </vx-input-group>
            <span
              class="text-danger text-sm"
              v-show="errors.has('kordonkategori')"
              >Seçilmesi zorunlu alan.</span
            >
          </div>
        </div>

        <div class="vx-row">
          <div class="vx-col sm:w-1/3 w-full mb-3">
            <label for="" class="vs-select--label">
              <span class="kırmızı-center-label">*</span> Genişlik (ürün çapı)
              cm</label
            >
            <vs-input
              v-validate="'required'"
              name="genislikKordon"
              class="w-full"
              @keypress="isNumber($event)"
              placeholder="Genişlik Giriniz"
              v-model="kordonRequestData.GENISLIK"
            />
            <span
              class="text-danger text-sm"
              v-show="errors.has('genislikKordon')"
              >Doldurulması zorunlu alan.</span
            >
          </div>
          <div class="vx-col sm:w-1/3 w-full mb-3">
            <label for="" class="vs-select--label"
              ><span class="kırmızı-center-label">*</span> Birimler</label
            >
            <vx-input-group
              class="mb-base ozel"
              prependClasses="border border-solid border-grey border-r-0"
            >
              <v-select
                label="AD"
                v-validate="'required'"
                name="kordonBirimi"
                placeholder="Birim Seçiniz"
                :options="birimler"
                :filterable="true"
                class="w-full"
                v-model="kordonRequestData.birim"
              >
              </v-select>

              <template slot="prepend">
                <div class="prepend-text">
                  <a
                    href="#"
                    @click="popupAc('Birimler', 'GECOUST', 'STUNIT', birimler)"
                    class="flex items-center text-sm"
                  >
                    <feather-icon icon="EditIcon" svgClasses="w-5 h-5" />
                  </a>
                </div>
              </template>
            </vx-input-group>
            <span
              class="text-danger text-sm"
              v-show="errors.has('kordonBirimi')"
              >Seçilmesi zorunlu alan.</span
            >
          </div>
          <div class="vx-col sm:w-1/3 w-full mb-3">
            <label for="" class="vs-select--label"
              ><span class="kırmızı-center-label"></span> Numuneyi Talep Eden
              Müşteri</label
            >
            <vx-input-group
              class="mb-base ozel"
              prependClasses="border border-solid border-grey border-r-0"
            >
              <v-select
                label="AD"
                name="musteriX"
                placeholder="Müşteri Seçiniz"
                :options="musteriler"
                :filterable="false"
                class="w-full"
                :getOptionLabel="(musteriler) => musteriler.AD"
                v-model="kordonRequestData.MUSTERI"
                @search="musteriAra"
              >
                <template slot="no-options"> Müşteri Ara.. </template>
                <template slot="option" slot-scope="option">
                  <div class="d-center">
                    {{ option["AD"] }}
                  </div>
                </template>
                <template slot="selected-option" slot-scope="option">
                  <div class="selected d-center">
                    {{ option["AD"] }}
                  </div>
                </template>
              </v-select>
            </vx-input-group>
            <span class="text-danger text-sm" v-show="errors.has('musteri')"
              >Seçilmesi zorunlu alan.</span
            >
          </div>
        </div>

        <div class="vx-row">
          <div class="vx-col sm:w-3/3 w-full mb-3">
            <label for="" class="vs-select--label">
              <span class="kırmızı-center-label">*</span> Açıklama</label
            >
            <vs-textarea v-model="kordonRequestData.ACIKLAMA" height="200px" />
          </div>
        </div>

        <div class="vx-row">
          <div class="vx-col sm:w-6/6 w-full mb-6">
            <ozel-yukleyici
              ref="upload"
              :action="urlRequest"
              :show-upload-button="false"
              text="Belge Ekle"
              fileName="file"
            />
          </div>
        </div>

        <div class="vx-row">
          <div class="vx-col sm:w-1/3 w-full mb-3"></div>
          <div class="vx-col sm:w-1/3 w-full mb-3"></div>
          <div class="vx-col sm:w-1/3 w-full mb-3" style="margin-top: 20px">
            <div class="vx-col w-full">
              <div style="float: right">
                <vs-button
                  :disabled="kaydedildi"
                  class="mr-3 mb-2"
                  @click="kordonKaydet"
                  >Kaydet</vs-button
                >
                <vs-button
                  :disabled="kaydedildi"
                  class="mr-3 mb-2"
                  @click="kordonKaydetKapat"
                  >Kaydet & Kapat</vs-button
                >
                <vs-button
                  color="warning"
                  type="border"
                  class="mb-2"
                  @click="kordonRequestTemizle"
                  >Temizle</vs-button
                >
              </div>
            </div>
          </div>
        </div>

        <br />
        <br />
        <br />
        <br />
        <br />
        <br />
        <br />
        <br />
        <br />
        <br />
      </vs-popup>
    </div>
    <!-- SACAK -->

    <!-- GENEL KULLANIM İÇİN GRİD -->
    <DxDataGrid
      :data-source="dataSource"
      style="width: 100%; padding: 5px"
      :word-wrap-enabled="true"
      :columns="columns"
      :remote-operations="false"
      column-resizing-mode="widget"
      :column-min-width="50"
      :show-borders="true"
      :show-row-lines="true"
      :row-alternation-enabled="true"
      :allow-column-reordering="true"
      :allow-column-resizing="true"
      :column-auto-width="true"
      @exporting="onExporting"
    >
      <DxPaging :page-size="20" />
      <DxPager
        :show-page-size-selector="true"
        :allowed-page-sizes="pageSizes"
        :show-info="true"
      />
      <DxColumnFixing :enabled="true" />
      <DxStateStoring
        :enabled="true"
        type="custom"
        storage-key="storage"
        :customSave="gridAyarlariKaydet"
      />
      <DxColumnChooser :enabled="true" />
      <DxGroupPanel :visible="true" />
      <DxHeaderFilter :visible="true" />
      <DxFilterRow :visible="true" />
      <DxFilterPanel :visible="true" />
      <DxGrouping :auto-expand-all="true" />
      <DxExport :enabled="true" :allow-export-selected-data="true" />

      <template #iplik-cell-template="{ data }">
        <div class="vx-row" style="margin: auto; width: 120px">
          <vx-tooltip
            text="Evrak Düzenle"
            style="margin-left: 5px; margin-right: 5px"
          >
            <vs-button
              radius
              size="small"
              color="warning"
              @click="satirYukle(data.data)"
              type="filled"
              icon-pack="feather"
              icon="icon-edit"
            ></vs-button>
          </vx-tooltip>
          <vx-tooltip
            text="Evrak Kopyala"
            style="margin-left: 5px; margin-right: 5px"
          >
            <vs-button
              radius
              size="small"
              color="warning"
              @click="satirKopyala(data.data)"
              type="filled"
              icon-pack="feather"
              icon="icon-copy"
            ></vs-button>
          </vx-tooltip>
          <vx-tooltip
            text="Evrak Sil"
            style="margin-left: 5px; margin-right: 5px"
          >
            <vs-button
              radius
              size="small"
              color="danger"
              @click="satirSil(data.data)"
              type="filled"
              icon-pack="feather"
              icon="icon-trash"
            ></vs-button>
          </vx-tooltip>
        </div>
      </template>
      <template #cozgu-cell-template="{ data }">
        <div class="vx-row" style="margin: auto; width: 160px">
          <vx-tooltip
            text="Evrak Düzenle"
            style="margin-left: 5px; margin-right: 5px"
          >
            <vs-button
              radius
              size="small"
              color="warning"
              @click="satirYukle(data.data)"
              type="filled"
              icon-pack="feather"
              icon="icon-edit"
            ></vs-button>
          </vx-tooltip>
          <vx-tooltip
            text="Evrak Kopyala"
            style="margin-left: 5px; margin-right: 5px"
          >
            <vs-button
              radius
              size="small"
              color="warning"
              @click="satirKopyala(data.data)"
              type="filled"
              icon-pack="feather"
              icon="icon-copy"
            ></vs-button>
          </vx-tooltip>
          <vx-tooltip
            text="Ürün Ağacı"
            style="margin-left: 5px; margin-right: 5px"
          >
            <vs-button
              radius
              size="small"
              color="warning"
              @click="urunAgacinaGec(data.data)"
              type="filled"
              icon-pack="feather"
              icon="icon-git-merge"
            ></vs-button>
          </vx-tooltip>
          <vx-tooltip
            text="Evrak Sil"
            style="margin-left: 5px; margin-right: 5px"
          >
            <vs-button
              radius
              size="small"
              color="danger"
              @click="satirSil(data.data)"
              type="filled"
              icon-pack="feather"
              icon="icon-trash"
            ></vs-button>
          </vx-tooltip>
        </div>
      </template>
      <template #boya-kimyasal-cell-template="{ data }">
        <div class="vx-row" style="margin: auto; width: 120px">
          <vx-tooltip
            text="Evrak Düzenle"
            style="margin-left: 5px; margin-right: 5px"
          >
            <vs-button
              radius
              size="small"
              color="warning"
              @click="satirYukle(data.data)"
              type="filled"
              icon-pack="feather"
              icon="icon-edit"
            ></vs-button>
          </vx-tooltip>
          <vx-tooltip
            text="Evrak Kopyala"
            style="margin-left: 5px; margin-right: 5px"
          >
            <vs-button
              radius
              size="small"
              color="warning"
              @click="satirKopyala(data.data)"
              type="filled"
              icon-pack="feather"
              icon="icon-copy"
            ></vs-button>
          </vx-tooltip>
          <vx-tooltip
            text="Evrak Sil"
            style="margin-left: 5px; margin-right: 5px"
          >
            <vs-button
              radius
              size="small"
              color="danger"
              @click="satirSil(data.data)"
              type="filled"
              icon-pack="feather"
              icon="icon-trash"
            ></vs-button>
          </vx-tooltip>
        </div>
      </template>
      <template #apretan-cell-template="{ data }">
        <div class="vx-row" style="margin: auto; width: 160px">
          <vx-tooltip
            text="Evrak Düzenle"
            style="margin-left: 5px; margin-right: 5px"
          >
            <vs-button
              radius
              size="small"
              color="warning"
              @click="satirYukle(data.data)"
              type="filled"
              icon-pack="feather"
              icon="icon-edit"
            ></vs-button>
          </vx-tooltip>
          <vx-tooltip
            text="Evrak Kopyala"
            style="margin-left: 5px; margin-right: 5px"
          >
            <vs-button
              radius
              size="small"
              color="warning"
              @click="satirKopyala(data.data)"
              type="filled"
              icon-pack="feather"
              icon="icon-copy"
            ></vs-button>
          </vx-tooltip>
          <vx-tooltip
            text="Ürün Ağacı"
            style="margin-left: 5px; margin-right: 5px"
          >
            <vs-button
              radius
              size="small"
              color="warning"
              @click="urunAgacinaGec(data.data)"
              type="filled"
              icon-pack="feather"
              icon="icon-git-merge"
            ></vs-button>
          </vx-tooltip>
          <vx-tooltip
            text="Evrak Sil"
            style="margin-left: 5px; margin-right: 5px"
          >
            <vs-button
              radius
              size="small"
              color="danger"
              @click="satirSil(data.data)"
              type="filled"
              icon-pack="feather"
              icon="icon-trash"
            ></vs-button>
          </vx-tooltip>
        </div>
      </template>
      <template #yardimci-cell-template="{ data }">
        <div class="vx-row" style="margin: auto; width: 120px">
          <vx-tooltip
            text="Evrak Düzenle"
            style="margin-left: 5px; margin-right: 5px"
          >
            <vs-button
              radius
              size="small"
              color="warning"
              @click="satirYukle(data.data)"
              type="filled"
              icon-pack="feather"
              icon="icon-edit"
            ></vs-button>
          </vx-tooltip>
          <vx-tooltip
            text="Evrak Kopyala"
            style="margin-left: 5px; margin-right: 5px"
          >
            <vs-button
              radius
              size="small"
              color="warning"
              @click="satirKopyala(data.data)"
              type="filled"
              icon-pack="feather"
              icon="icon-copy"
            ></vs-button>
          </vx-tooltip>
          <vx-tooltip
            text="Evrak Sil"
            style="margin-left: 5px; margin-right: 5px"
          >
            <vs-button
              radius
              size="small"
              color="danger"
              @click="satirSil(data.data)"
              type="filled"
              icon-pack="feather"
              icon="icon-trash"
            ></vs-button>
          </vx-tooltip>
        </div>
      </template>
      <template #sacak-cell-template="{ data }">
        <div class="vx-row" style="margin: auto; width: 160px">
          <vx-tooltip
            text="Evrak Düzenle"
            style="margin-left: 5px; margin-right: 5px"
          >
            <vs-button
              radius
              size="small"
              color="warning"
              @click="satirYukle(data.data)"
              type="filled"
              icon-pack="feather"
              icon="icon-edit"
            ></vs-button>
          </vx-tooltip>
          <vx-tooltip
            text="Evrak Kopyala"
            style="margin-left: 5px; margin-right: 5px"
          >
            <vs-button
              radius
              size="small"
              color="warning"
              @click="satirKopyala(data.data)"
              type="filled"
              icon-pack="feather"
              icon="icon-copy"
            ></vs-button>
          </vx-tooltip>
          <vx-tooltip
            text="Ürün Ağacı"
            style="margin-left: 5px; margin-right: 5px"
          >
            <vs-dropdown vs-trigger-click style="height: 20px">
              <div class="flex flex-wrap">
                <vs-button
                  radius
                  size="small"
                  color="warning"
                  type="filled"
                  icon-pack="feather"
                  icon="icon-git-merge"
                >
                </vs-button>
              </div>
              <vs-dropdown-menu>
                <vs-dropdown-item
                  divider
                  style="width: 200px"
                  @click="urunAgacinaGec(data.data)"
                >
                  Ürün Üretim Ağacı
                </vs-dropdown-item>
                <vs-dropdown-item
                  divider
                  style="width: 200px"
                  @click="urunPaketAgacinaGec(data.data)"
                >
                  Ürün Paketleme Ağacı
                </vs-dropdown-item>
              </vs-dropdown-menu>
            </vs-dropdown>
          </vx-tooltip>
          <vx-tooltip
            text="Evrak Sil"
            style="margin-left: 5px; margin-right: 5px"
          >
            <vs-button
              radius
              size="small"
              color="danger"
              @click="satirSil(data.data)"
              type="filled"
              icon-pack="feather"
              icon="icon-trash"
            ></vs-button>
          </vx-tooltip>
        </div>
      </template>

      <template #iccap-cell-template="{ data }">
        {{ data.data.ICCAP }} cm
      </template>
      <template #discap-cell-template="{ data }">
        {{ data.data.DISCAP }} cm
      </template>
      <template #etKalinligi-cell-template="{ data }">
        {{ data.data.ETKALINLIGI }} mm
      </template>
    </DxDataGrid>
    <!-- GENEL KULLANIM İÇİN GRİD -->
  </div>
</template>

<script>
import {
  DxDataGrid,
  DxColumn,
  DxExport,
  DxGroupPanel,
  DxGrouping,
  DxFilterRow,
  DxColumnFixing,
  DxStateStoring,
  DxHeaderFilter,
  DxFilterPanel,
  DxColumnChooser,
  DxPager,
  DxPaging,
} from "devextreme-vue/data-grid";
import DataSource from "devextreme/data/data_source";
import ArrayStore from "devextreme/data/array_store";
import { DxToast } from "devextreme-vue/toast";
import OzelYukleyici from "../../components/ozelYukleyici/ozelYukleyici.vue";
import { exportDataGrid } from "devextreme/excel_exporter";
import vSelect from "vue-select";
import GrupPopup from "../grupPopup.vue";
var emitter = require("tiny-emitter/instance");

export default {
  props: ["url", "comp"],
  components: {
    "v-select": vSelect,
    OzelYukleyici,
    DxDataGrid,
    DxColumn,
    DxExport,
    DxGroupPanel,
    ArrayStore,
    DataSource,
    DxGrouping,
    DxFilterRow,
    DxColumnFixing,
    DxStateStoring,
    DxHeaderFilter,
    DxToast,
    DxFilterPanel,
    DxColumnChooser,
    DxPager,
    DxPaging,
    GrupPopup,
  },
  data() {
    return {
      aktifSatir: null,
      kaydedildi: false,
      aktifDurum: "create",
      iplikEditPopup: false,
      cozguEditPopup: false,
      boyaKimyasalEditPopup: false,
      urlRequest: "",
      apretanEditPopup: false,
      yardimciMalzemeEditPopup: false,
      sacakEditPopup: false,
      kordonEditPopup: false,
      birimler: [],
      kategoriler: [],
      iplikNumaralari: [],
      turSayilari: [],
      puntalar: [],
      cekimSekilleri: [],
      kompozisyonlar: [],
      parlakliklar: [],
      renkler: [],
      turler: ["BOYA", "KİMYASAL"],
      boyalar: [],
      musteriler: [],
      kimyasallar: [],
      malzemeGruplari: [],
      malzemeCinsleri: [],
      baskiTurleri: [],
      dataSource: null,
      columns: null,
      pageSizes: [10, 25, 50, 100, 500],
      aktifPopupBaslik: "",
      aktifPopupTablo: "",
      aktifPopupEvrakNo: "",
      aktifPopupVeriler: [],
      aktifPopupAc: false,
      isVisible: false,
      cozguDesenKontrol: false,
      message: "",
      type: "info",
      iplikRequestData: {
        ID: "",
        birim: null,
        IPLIKNO: null,
        TURSAYI: null,
        PUNTA: null,
        CEKIMSEKLI: null,
        KOMP: null,
        PARLAKLIK: null,
        RENK: null,
        FLAMANSAYI: null,
        urunKodu: "",
        urunAdi: "",
      },
      cozguRequestData: {
        ID: "",
        DESEN: "",
        KOD: "",
        AD: "",
        birim: null,
      },
      boyaKimyasalRequestData: {
        ID: "",
        KOD: "",
        AD: "",
        TURU: null,
        BOYATURU: null,
        KIMYATURU: null,
        birim: null,
      },
      apretanRequestData: {
        ID: "",
        KOD: "",
        AD: "",
        birim: null,
      },
      yardimciMalzemeRequestData: {
        ID: "",
        KOD: "",
        MALZGRUBU: null,
        AD: "",
        STNALMA: null,
        SARF: null,
        DO: null,
        MALZCINSI: null,
        OLCU: "",
        BASKITURU: null,
        KALITE: "",
        KALINLIK: "",
        RENK: null,
        ICCAP: "",
        DISCAP: "",
        ETKALINLIGI: "",
        MIN_STOK: "",
        MIN_TEDARIK_MIK: "",
        MIN_TEDARIK_SURESI: "",
        birim: null,
        medias: [],
      },
      sacakRequestData: {
        ID: "",
        KOD: "",
        AD: "",
        GENISLIK: null,
        birim: null,
        KATEGORI: null,
        MUSTERI: null,
        ACIKLAMA: "",
        medias: [],
      },
      kordonRequestData: {
        ID: "",
        KOD: "",
        AD: "",
        GENISLIK: null,
        birim: null,
        KATEGORI: null,
        MUSTERI: null,
        ACIKLAMA: "",
        medias: [],
      },
    };
  },
  computed: {
    iplikIcinUrunKodu() {
      var urunKodu = "";
      if (this.iplikRequestData.IPLIKNO != null)
        urunKodu += this.iplikRequestData.IPLIKNO.AD;
      if (this.iplikRequestData.FLAMANSAYI != "")
        urunKodu += "-" + this.iplikRequestData.FLAMANSAYI;
      if (this.iplikRequestData.TURSAYI != null)
        urunKodu += "-" + this.iplikRequestData.TURSAYI.AD;
      if (this.iplikRequestData.PUNTA != null)
        urunKodu += "-" + this.iplikRequestData.PUNTA.AD;
      if (this.iplikRequestData.CEKIMSEKLI != null)
        urunKodu += "-" + this.iplikRequestData.CEKIMSEKLI.AD;
      if (this.iplikRequestData.KOMP != null)
        urunKodu += "-" + this.iplikRequestData.KOMP.AD;
      if (this.iplikRequestData.PARLAKLIK != null)
        urunKodu += "-" + this.iplikRequestData.PARLAKLIK.AD;
      if (this.iplikRequestData.RENK != null)
        urunKodu += "-" + this.iplikRequestData.RENK.AD;

      return urunKodu;
    },
    turuKonrolEtBoya() {
      if (
        this.boyaKimyasalRequestData.TURU == null ||
        this.boyaKimyasalRequestData.TURU == ""
      ) {
        return true;
      } else if (this.boyaKimyasalRequestData.TURU == "BOYA") {
        return false;
      } else {
        return true;
      }
    },
    turuKontrolEtKimyasal() {
      if (
        this.boyaKimyasalRequestData.TURU == null ||
        this.boyaKimyasalRequestData.TURU == ""
      ) {
        return true;
      } else if (this.boyaKimyasalRequestData.TURU == "KİMYASAL") {
        return false;
      } else {
        return true;
      }
    },
    donusumKontrolEt() {
      if (
        this.yardimciMalzemeRequestData.STNALMA != null &&
        this.yardimciMalzemeRequestData.SARF != null
      ) {
        if (
          this.yardimciMalzemeRequestData.STNALMA.KOD ==
          this.yardimciMalzemeRequestData.SARF.KOD
        ) {
          this.yardimciMalzemeRequestData.DO = 1;
          return true;
        } else {
          //this.yardimciMalzemeRequestData.DO = null;

          return false;
        }
      }
      //this.yardimciMalzemeRequestData.DO = null;
      return false;
    },
  },
  methods: {
    //#region IPLIK
    iplikRequestTemizle() {
      this.iplikRequestData = {
        birim: null,
        IPLIKNO: null,
        TURSAYI: null,
        PUNTA: null,
        CEKIMSEKLI: null,
        KOMP: null,
        PARLAKLIK: null,
        RENK: null,
        FLAMANSAYI: null,
        urunKodu: "",
        urunAdi: "",
      };
      this.$validator.reset();
    },
    async iplikListele() {
      await this.gridDataGetir("TexStokKartTanimlariIplikListele");
      await this.gridAyarGetir(this.comp.key);
    },
    async iplikKaydetKapat() {
      this.iplikKaydet();
      this.iplikEditPopup = false;
    },
    async iplikKaydet() {
      this.kaydedildi = true;
      const self = this;
      this.iplikRequestData.urunAdi = this.iplikIcinUrunKodu;
      this.iplikRequestData.urunKodu = this.iplikIcinUrunKodu;

      this.$validator.validateAll().then(async (success) => {
        if (!success) {
          return;
        }

        const stokKartiRequest = {
          KOD: this.aktifDurum == "create" ? "" : this.iplikRequestData.ID,
          veritipi: this.aktifDurum,
          STOK_KODU: this.iplikRequestData.urunKodu,
          STOK_ADI: this.iplikRequestData.urunKodu,
          IUNITKOD: this.bosMuKod(this.iplikRequestData.birim).KOD,
          KART_TIPI: "IPLIK",
          KTA_Listesi: [],
          TEXT_Alanlari: null,
          SAYI_Alanlari: null,
          OZEL_Alanlar: null,
          MEDYALAR: null,
        };

        if (this.iplikRequestData.IPLIKNO != null) {
          stokKartiRequest.KTA_Listesi.push({
            Key: "IPLIKNO",
            Value: this.iplikRequestData.IPLIKNO.KOD,
          });
        }
        if (this.iplikRequestData.TURSAYI != null) {
          stokKartiRequest.KTA_Listesi.push({
            Key: "TURSAYI",
            Value: this.iplikRequestData.TURSAYI.KOD,
          });
        }
        if (this.iplikRequestData.PUNTA != null) {
          stokKartiRequest.KTA_Listesi.push({
            Key: "PUNTA",
            Value: this.iplikRequestData.PUNTA.KOD,
          });
        }
        if (this.iplikRequestData.CEKIMSEKLI != null) {
          stokKartiRequest.KTA_Listesi.push({
            Key: "CEKIMSEKLI",
            Value: this.iplikRequestData.CEKIMSEKLI.KOD,
          });
        }
        if (this.iplikRequestData.KOMP != null) {
          stokKartiRequest.KTA_Listesi.push({
            Key: "KOMP",
            Value: this.iplikRequestData.KOMP.KOD,
          });
        }
        if (this.iplikRequestData.PARLAKLIK != null) {
          stokKartiRequest.KTA_Listesi.push({
            Key: "PARLAKLIK",
            Value: this.iplikRequestData.PARLAKLIK.KOD,
          });
        }
        if (this.iplikRequestData.RENK != null) {
          stokKartiRequest.KTA_Listesi.push({
            Key: "RENK",
            Value: this.iplikRequestData.RENK.KOD,
          });
        }
        if (this.iplikRequestData.FLAMANSAYI != null) {
          stokKartiRequest.KTA_Listesi.push({
            Key: "FLAMANSAYI",
            Value: this.iplikRequestData.FLAMANSAYI,
          });
        }

        await this.stokKartiKaydet(stokKartiRequest, "İplik Kartı");
        await this.iplikListele();
      });
      this.kaydedildi = false;
    },
    iplikYukle(satir) {
      this.iplikRequestTemizle();
      this.iplikRequestData = {
        ID: satir.ID,
        birim: { KOD: satir.BIRIM_KOD, AD: satir.BIRIM_AD },
        IPLIKNO: { KOD: satir.KTA_IPLIKNO_KOD, AD: satir.KTA_IPLIKNO_AD },
        TURSAYI: { KOD: satir.KTA_TURSAYI_KOD, AD: satir.KTA_TURSAYI_AD },
        PUNTA: { KOD: satir.KTA_PUNTA_KOD, AD: satir.KTA_PUNTA_AD },
        CEKIMSEKLI: {
          KOD: satir.KTA_CEKIMSEKLI_KOD,
          AD: satir.KTA_CEKIMSEKLI_AD,
        },
        KOMP: { KOD: satir.KTA_KOMP_KOD, AD: satir.KTA_KOMP_AD },
        PARLAKLIK: { KOD: satir.KTA_PARLAKLIK_KOD, AD: satir.KTA_PARLAKLIK_AD },
        RENK: { KOD: satir.KTA_RENK_KOD, AD: satir.KTA_RENK_AD },
        FLAMANSAYI: satir.KTA_FLAMANSAYI.trim(),
        urunKodu: satir.KOD,
        urunAdi: satir.AD,
      };

      this.iplikEditPopup = true;
    },
    //#endregion

    //#region COZGU
    cozguRequestTemizle() {
      this.cozguRequestData = {
        ID: "",
        DESEN: "",
        KOD: "",
        AD: "",
        birim: null,
      };
      this.cozguDesenKontrol = false;
      this.$validator.reset();
    },
    async cozguListele() {
      await this.gridDataGetir("TexStokKartTanimlariCozguListele");
      await this.gridAyarGetir(this.comp.key);
    },
    async cozguKaydetKapat() {
      await this.cozguKaydet();
      this.cozguEditPopup = false;
    },
    async cozguKaydet() {
      this.kaydedildi = true;
      this.$validator.validateAll().then(async (success) => {
        if (!success) {
          return;
        }

        if (this.aktifDurum == "create") {
          if (!(await this.cozguKontrol())) {
            this.showToast(
              false,
              "Girilen desen kodu için daha önce çözgü kodu oluşturulmuş."
            );
            this.cozguDesenKontrol = true;
            return;
          }
        }

        this.cozguDesenKontrol = false;
        const stokKartiRequest = {
          KOD: this.aktifDurum == "create" ? "" : this.cozguRequestData.ID,
          veritipi: this.aktifDurum,
          STOK_KODU: this.cozguRequestData.KOD,
          STOK_ADI: this.cozguRequestData.AD,
          IUNITKOD: this.bosMuKod(this.cozguRequestData.birim).KOD,
          KART_TIPI: "COZGU",
          KTA_Listesi: [],
          TEXT_Alanlari: null,
          SAYI_Alanlari: null,
          OZEL_Alanlar: null,
          MEDYALAR: null,
        };

        if (this.cozguRequestData.DESEN != null) {
          stokKartiRequest.KTA_Listesi.push({
            Key: "COZGUDESEN",
            Value: this.cozguRequestData.DESEN,
          });
        }
        await this.stokKartiKaydet(stokKartiRequest, "Çözgü");
        await this.cozguListele();
      });
      this.kaydedildi = false;
    },
    cozguYukle(satir) {
      this.cozguRequestTemizle();
      this.cozguRequestData = {
        ID: satir.ID,
        birim: { KOD: satir.BIRIM_KOD, AD: satir.BIRIM_AD },
        DESEN: satir.KTA_DESEN,
        KOD: satir.KOD,
        AD: satir.AD,
      };

      this.cozguEditPopup = true;
    },
    async cozguKontrol() {
      const args = {
        metin1: this.cozguRequestData.DESEN,
        queryKey: "CozguIcinDesenKontrolu",
      };
      var response = await this.$http.post(
        "v1/Dynamic/GetQueryReplaceData",
        args
      );
      var data = JSON.parse(response.data.data.dataJson);

      if (data[0].Count > 0) {
        return false;
      } else {
        return true;
      }
    },
    //#endregion

    //#region BOYAKIMYASAL
    boyaKimyasalRequestTemizle() {
      this.boyaKimyasalRequestData = {
        ID: "",
        KOD: "",
        AD: "",
        TURU: null,
        BOYATURU: null,
        KIMYATURU: null,
        birim: null,
      };
      this.$validator.reset();
    },
    async boyaKimyasalListele() {
      await this.gridDataGetir("TexStokKartTanimlariBoyaKimyasalListele");
      await this.gridAyarGetir(this.comp.key);
    },
    async boyaKimyasalKaydetKapat() {
      this.boyaKimyasalKaydet();
      this.boyaKimyasalEditPopup = false;
    },
    async boyaKimyasalKaydet() {
      this.kaydedildi = true;
      this.$validator.validateAll().then(async (success) => {
        if (!success) {
          return;
        }
        const stokKartiRequest = {
          KOD:
            this.aktifDurum == "create" ? "" : this.boyaKimyasalRequestData.ID,
          veritipi: this.aktifDurum,
          STOK_KODU: this.boyaKimyasalRequestData.KOD,
          STOK_ADI: this.boyaKimyasalRequestData.AD,
          IUNITKOD: this.bosMuKod(this.boyaKimyasalRequestData.birim).KOD,
          KART_TIPI: "BOYAKIMYA",
          KTA_Listesi: [],
          TEXT_Alanlari: null,
          SAYI_Alanlari: null,
          OZEL_Alanlar: null,
          MEDYALAR: null,
        };

        if (this.boyaKimyasalRequestData.TURU != null) {
          stokKartiRequest.KTA_Listesi.push({
            Key: "TURU",
            Value: this.boyaKimyasalRequestData.TURU,
          });
        }

        if (this.boyaKimyasalRequestData.TURU == "BOYA") {
          if (this.boyaKimyasalRequestData.BOYATURU != null) {
            stokKartiRequest.KTA_Listesi.push({
              Key: "BOYATURU",
              Value: this.boyaKimyasalRequestData.BOYATURU.KOD,
            });
            stokKartiRequest.KTA_Listesi.push({
              Key: "KIMYATURU",
              Value: "",
            });
          }
        } else if (this.boyaKimyasalRequestData.TURU == "KİMYASAL") {
          if (this.boyaKimyasalRequestData.KIMYATURU != null) {
            stokKartiRequest.KTA_Listesi.push({
              Key: "KIMYATURU",
              Value: this.boyaKimyasalRequestData.KIMYATURU.KOD,
            });
            stokKartiRequest.KTA_Listesi.push({
              Key: "BOYATURU",
              Value: "",
            });
          }
        }

        await this.stokKartiKaydet(stokKartiRequest, "Boya / Kimyasal");
        //this.boyaKimyasalRequestTemizle();
        await this.boyaKimyasalListele();
      });
      this.kaydedildi = false;
    },
    boyaKimyasalYukle(satir) {
      this.boyaKimyasalRequestTemizle();
      this.boyaKimyasalRequestData = {
        ID: satir.ID,
        birim: { KOD: satir.BIRIM_KOD, AD: satir.BIRIM_AD },
        TURU: satir.KTA_TURU,
        KOD: satir.KOD,
        BOYATURU: { KOD: satir.KTA_BOYATURU_KOD, AD: satir.KTA_BOYATURU_AD },
        KIMYATURU: { KOD: satir.KTA_KIMYATURU_KOD, AD: satir.KTA_KIMYATURU_AD },
        AD: satir.AD,
      };

      this.boyaKimyasalEditPopup = true;
    },
    //#endregion

    //#region APRETAN
    apretanRequestTemizle() {
      this.apretanRequestData = {
        ID: "",
        KOD: "",
        AD: "",
        birim: null,
      };
      this.$validator.reset();
    },
    async apretanListele() {
      await this.gridDataGetir("TexStokKartTanimlariApretanListele");
      await this.gridAyarGetir(this.comp.key);
    },
    async apretanKaydetKapat() {
      this.apretanKaydet();
      this.apretanEditPopup = false;
    },
    async apretanKaydet() {
      this.kaydedildi = true;
      this.$validator.validateAll().then(async (success) => {
        if (!success) {
          return;
        }
        const stokKartiRequest = {
          KOD: this.aktifDurum == "create" ? "" : this.apretanRequestData.ID,
          veritipi: this.aktifDurum,
          STOK_KODU: this.apretanRequestData.KOD,
          STOK_ADI: this.apretanRequestData.AD,
          IUNITKOD: this.bosMuKod(this.apretanRequestData.birim).KOD,
          KART_TIPI: "APRETAN",
          KTA_Listesi: [],
          TEXT_Alanlari: null,
          SAYI_Alanlari: null,
          OZEL_Alanlar: null,
          MEDYALAR: null,
        };

        await this.stokKartiKaydet(stokKartiRequest, "Apretan");
        //this.apretanRequestTemizle();
        await this.apretanListele();
      });
      this.kaydedildi = false;
    },
    apretanYukle(satir) {
      this.apretanRequestTemizle();
      this.apretanRequestData = {
        ID: satir.ID,
        birim: { KOD: satir.BIRIM_KOD, AD: satir.BIRIM_AD },
        KOD: satir.KOD,
        AD: satir.AD,
      };

      this.apretanEditPopup = true;
    },
    //#endregion

    //#region YARDIMCI MALZEME
    yardimciMalzemeRequestTemizle() {
      this.yardimciMalzemeRequestData = {
        ID: "",
        KOD: "",
        MALZGRUBU: null,
        AD: "",
        STNALMA: null,
        SARF: null,
        DO: null,
        MALZCINSI: null,
        OLCU: "",
        BASKITURU: null,
        KALITE: "",
        KALINLIK: "",
        RENK: null,
        ICCAP: "",
        DISCAP: "",
        ETKALINLIGI: "",
        MIN_STOK: "",
        MIN_TEDARIK_MIK: "",
        MIN_TEDARIK_SURESI: "",
        birim: null,
        medias: [],
      };
      this.$validator.reset();
    },
    async yardimciMalzemeListele() {
      await this.gridDataGetir("TexStokKartTanimlariYardimciMalzemeListele");
      await this.gridAyarGetir(this.comp.key);
    },
    async yardimciMalzemeKaydetKapat() {
      this.yardimciMalzemeKaydet();
      this.yardimciMalzemeEditPopup = false;
    },
    async yardimciMalzemeKaydet() {
      this.kaydedildi = true;
      this.$validator.validateAll().then(async (success) => {
        if (!success) {
          return;
        }

        var medyaYuklemeSonucu = await this.yardimciMalzemeMedyaKaydet();

        const stokKartiRequest = {
          KOD:
            this.aktifDurum == "create"
              ? ""
              : this.yardimciMalzemeRequestData.ID,
          veritipi: this.aktifDurum,
          STOK_KODU: this.yardimciMalzemeRequestData.KOD,
          STOK_ADI: this.yardimciMalzemeRequestData.AD,
          IUNITKOD: this.bosMuKod(this.yardimciMalzemeRequestData.SARF).KOD,
          KART_TIPI: "YARDIMCI",
          KTA_Listesi: [],
          TEXT_Alanlari: [],
          SAYI_Alanlari: [],
          OZEL_Alanlar: [], //BUNLARI DEĞERLLENDİRERİLİMMİMİ
          MEDYALAR: [],
        };

        stokKartiRequest.MEDYALAR = [];

        if (this.yardimciMalzemeRequestData.medias.length > 0) {
          this.yardimciMalzemeRequestData.medias.forEach((media) => {
            stokKartiRequest.MEDYALAR.push(media);
          });
        }

        if (this.yardimciMalzemeRequestData.MALZGRUBU != null) {
          stokKartiRequest.KTA_Listesi.push({
            Key: "MALZGRUBU",
            Value: this.yardimciMalzemeRequestData.MALZGRUBU.KOD,
          });
        }

        if (this.yardimciMalzemeRequestData.STNALMA != null) {
          stokKartiRequest.KTA_Listesi.push({
            Key: "STNALMA",
            Value: this.yardimciMalzemeRequestData.STNALMA.KOD,
          });
        }

        if (this.yardimciMalzemeRequestData.SARF != null) {
          stokKartiRequest.KTA_Listesi.push({
            Key: "SARF",
            Value: this.yardimciMalzemeRequestData.SARF.KOD,
          });
        }

        if (this.yardimciMalzemeRequestData.DO != null) {
          stokKartiRequest.SAYI_Alanlari.push(
            this.yardimciMalzemeRequestData.DO
          );
        }

        if (this.yardimciMalzemeRequestData.MALZCINSI != null) {
          stokKartiRequest.KTA_Listesi.push({
            Key: "MALZCINSI",
            Value: this.yardimciMalzemeRequestData.MALZCINSI.KOD,
          });
        }

        if (this.yardimciMalzemeRequestData.RENK != null) {
          stokKartiRequest.KTA_Listesi.push({
            Key: "RENK_YRDM",
            Value: this.yardimciMalzemeRequestData.RENK.KOD,
          });
        }

        if (this.yardimciMalzemeRequestData.OLCU != null) {
          stokKartiRequest.TEXT_Alanlari.push(
            this.yardimciMalzemeRequestData.OLCU
          );
        }

        if (this.yardimciMalzemeRequestData.BASKITURU != null) {
          stokKartiRequest.KTA_Listesi.push({
            Key: "BASKITURU",
            Value: this.yardimciMalzemeRequestData.BASKITURU.KOD,
          });
        }

        if (this.yardimciMalzemeRequestData.KALITE != null) {
          stokKartiRequest.TEXT_Alanlari.push(
            this.yardimciMalzemeRequestData.KALITE
          );
        }

        if (this.yardimciMalzemeRequestData.KALINLIK != null) {
          stokKartiRequest.TEXT_Alanlari.push(
            this.yardimciMalzemeRequestData.KALINLIK
          );
        }

        if (this.yardimciMalzemeRequestData.ICCAP != null) {
          stokKartiRequest.OZEL_Alanlar.push({
            Key: "ICCAP",
            Value: this.yardimciMalzemeRequestData.ICCAP,
          });
        }

        if (this.yardimciMalzemeRequestData.DISCAP != null) {
          stokKartiRequest.OZEL_Alanlar.push({
            Key: "DISCAP",
            Value: this.yardimciMalzemeRequestData.DISCAP,
          });
        }

        if (this.yardimciMalzemeRequestData.ETKALINLIGI != null) {
          stokKartiRequest.SAYI_Alanlari.push(
            this.yardimciMalzemeRequestData.ETKALINLIGI
          );
        }

        if (this.yardimciMalzemeRequestData.MIN_STOK != null) {
          stokKartiRequest.OZEL_Alanlar.push({
            Key: "MIN_STOK",
            Value: this.yardimciMalzemeRequestData.MIN_STOK,
          });
        }

        if (this.yardimciMalzemeRequestData.MIN_TEDARIK_MIK != null) {
          stokKartiRequest.OZEL_Alanlar.push({
            Key: "MIN_TEDARIK",
            Value: this.yardimciMalzemeRequestData.MIN_TEDARIK_MIK,
          });
        }

        if (this.yardimciMalzemeRequestData.MIN_TEDARIK_SURESI != null) {
          stokKartiRequest.OZEL_Alanlar.push({
            Key: "TEDARIK_SURE",
            Value: this.yardimciMalzemeRequestData.MIN_TEDARIK_SURESI,
          });
        }

        await this.stokKartiKaydet(stokKartiRequest, "Yardımcı Malzeme");
        //this.apretanRequestTemizle();
        await this.yardimciMalzemeListele();
        await this.yardimciMalzemeMedyaYukle(
          this.yardimciMalzemeRequestData.ID
        );
      });
      this.kaydedildi = false;
    },
    async yardimciMalzemeYukle(satir) {
      this.yardimciMalzemeRequestTemizle();

      this.yardimciMalzemeRequestData = {
        ID: satir.ID,
        birim: { KOD: satir.BIRIM_KOD, AD: satir.BIRIM_AD },
        KOD: satir.KOD,
        AD: satir.AD,
        MALZGRUBU: {
          KOD: satir.KTA_MALZEMEGRUBU_KOD,
          AD: satir.KTA_MALZEMEGRUBU_AD,
        },
        STNALMA: { KOD: satir.KTA_SATINALMA_KOD, AD: satir.KTA_SATINALMA_AD },
        SARF: { KOD: satir.KTA_SARF_KOD, AD: satir.KTA_SARF_AD },
        DO: satir.DO,
        MALZCINSI: {
          KOD: satir.KTA_MALZEMECINSI_KOD,
          AD: satir.KTA_MALZEMECINSI_AD,
        },
        OLCU: satir.OLCU,
        BASKITURU: { KOD: satir.KTA_BASKITURU_KOD, AD: satir.KTA_BASKITURU_AD },
        KALITE: satir.KALITE,
        KALINLIK: satir.KALINLIK,
        RENK: { KOD: satir.KTA_RENK_KOD, AD: satir.KTA_RENK_AD },
        ICCAP: satir.ICCAP,
        DISCAP: satir.DISCAP,
        ETKALINLIGI: satir.ETKALINLIGI,
        MIN_STOK: satir.MIN_STOK,
        MIN_TEDARIK_MIK: satir.MIN_TEDARIK_MIK,
        MIN_TEDARIK_SURESI: satir.MIN_TEDARIK_SURE,
        medias: [],
      };
      await this.yardimciMalzemeMedyaYukle(satir.ID);
      this.yardimciMalzemeEditPopup = true;
    },
    async yardimciMalzemeMedyaYukle(satirId) {
      var medyalar = await this.medyaGetir(satirId);
      this.yardimciMalzemeRequestData.medias = [];
      console.log(medyalar);
      this.$refs.upload.srcs = [];
      this.$refs.upload.filesx = [];
      this.$refs.upload.yukluMedyalar = [];
      this.$refs.upload.itemRemove = [];

      for (const medya of medyalar) {
        var medyaSatir = {
          url: medya.FULLFILENAME1,
          type: medya.FULLFILENAME1.split(".").pop(),
        };

        if (
          medyaSatir.type == "jpg" ||
          medyaSatir.type == "JPG" ||
          medyaSatir.type == "png" ||
          medyaSatir.type == "PNG" ||
          medyaSatir.type == "jpeg" ||
          medyaSatir.type == "JPEG"
        ) {
          medyaSatir.type = "image";
        }

        this.yardimciMalzemeRequestData.medias.push(medyaSatir);
        this.$refs.upload.srcs.push({
          error: false,
          orientation: "h",
          percent: null,
          remove: null,
          src: medyaSatir.url,
          type: medyaSatir.type,
        });
      }
    },
    async yardimciMalzemeMedyaKaydet() {
      this.$vs.loading();
      var yuklenecekMedyalar = this.$refs.upload.filesx;
      var yukluMedyalar = this.$refs.upload.yukluMedyalar;

      this.yardimciMalzemeRequestData.medias = [];

      if (yuklenecekMedyalar.length > 0) {
        var request = new FormData();
        var index = 0;
        for (const medya of yuklenecekMedyalar) {
          var mediaRow = {
            type: "",
            url: "",
          };
          mediaRow.type = medya.type;
          request.append("file[" + index + "]", medya);
          var fileUrl = await this.$http.post(this.urlRequest, request);

          mediaRow.url = fileUrl.data;
          index++;
          request = new FormData();

          this.yardimciMalzemeRequestData.medias.push(mediaRow);
        }
      }
      if (yukluMedyalar.length > 0) {
        for (const medya of yukluMedyalar) {
          var mediaRow = {
            type: medya.type,
            url: medya.src,
          };
          this.yardimciMalzemeRequestData.medias.push(mediaRow);
        }
      }

      console.log(this.yardimciMalzemeRequestData.medias);
      console.log(this.yardimciMalzemeRequestData.medias.length);
      return true;
    },
    //#endregion

    //#region SACAK
    sacakRequestTemizle() {
      this.sacakRequestData = {
        ID: "",
        KOD: "",
        AD: "",
        GENISLIK: null,
        birim: null,
        KATEGORI: null,
        MUSTERI: null,
        ACIKLAMA: "",
        medias: [],
      };
      this.$validator.reset();
    },
    async sacakListele() {
      await this.gridDataGetir("TexStokKartTanimlariSacakListele");
      await this.gridAyarGetir(this.comp.key);
    },
    async sacakKaydetKapat() {
      this.sacakKaydet();
      this.sacakEditPopup = false;
    },
    async sacakKaydet() {
      this.kaydedildi = true;
      this.$validator.validateAll().then(async (success) => {
        if (!success) {
          return;
        }

        var medyaYuklemeSonucu = await this.sacakMedyaKaydet();

        const stokKartiRequest = {
          KOD: this.aktifDurum == "create" ? "" : this.sacakRequestData.ID,
          veritipi: this.aktifDurum,
          STOK_KODU: this.sacakRequestData.KOD,
          STOK_ADI: this.sacakRequestData.AD,
          IUNITKOD: this.bosMuKod(this.sacakRequestData.birim).KOD,
          KART_TIPI: "SACAK",
          KTA_Listesi: [],
          TEXT_Alanlari: [],
          SAYI_Alanlari: [],
          OZEL_Alanlar: [], //BUNLARI DEĞERLLENDİRERİLİMMİMİ
          MEDYALAR: [],
        };

        stokKartiRequest.MEDYALAR = [];

        if (this.sacakRequestData.medias.length > 0) {
          this.sacakRequestData.medias.forEach((media) => {
            stokKartiRequest.MEDYALAR.push(media);
          });
        }

        if (this.sacakRequestData.KATEGORI != null) {
          stokKartiRequest.KTA_Listesi.push({
            Key: "KATEGORI",
            Value: this.sacakRequestData.KATEGORI.KOD,
          });
        }

        if (this.sacakRequestData.GENISLIK != null) {
          stokKartiRequest.SAYI_Alanlari.push(this.sacakRequestData.GENISLIK);
        }

        if (this.sacakRequestData.ACIKLAMA != null) {
          stokKartiRequest.TEXT_Alanlari.push(this.sacakRequestData.ACIKLAMA);
        }

        if (this.sacakRequestData.MUSTERI != null) {
          stokKartiRequest.TEXT_Alanlari.push(
            this.sacakRequestData.MUSTERI.KOD
          );
        }
        if (this.sacakRequestData.MUSTERI != null) {
          stokKartiRequest.TEXT_Alanlari.push(this.sacakRequestData.MUSTERI.AD);
        }

        await this.stokKartiKaydet(stokKartiRequest, "Saçak");
        //this.apretanRequestTemizle();
        await this.sacakListele();
        await this.sacakMedyaYukle(this.sacakRequestData.ID);
      });
      this.kaydedildi = false;
    },
    async sacakYukle(satir) {
      this.sacakRequestTemizle();

      this.sacakRequestData = {
        ID: satir.ID,
        birim: { KOD: satir.BIRIM_KOD, AD: satir.BIRIM_AD },
        KOD: satir.KOD,
        AD: satir.AD,
        KATEGORI: {
          KOD: satir.KTA_KATEGORI_KOD,
          AD: satir.KTA_KATEGORI_AD,
        },
        GENISLIK: satir.GENISLIK,
        MUSTERI: {
          KOD: satir.KTA_MUSTERI_KOD,
          AD: satir.KTA_MUSTERI_AD,
        },
        ACIKLAMA: satir.ACIKLAMA,
        medias: [],
      };
      await this.sacakMedyaYukle(satir.ID);
      this.sacakEditPopup = true;
    },
    async sacakMedyaYukle(satirId) {
      var medyalar = await this.medyaGetir(satirId);
      this.sacakRequestData.medias = [];
      console.log(medyalar);
      this.$refs.upload.srcs = [];
      this.$refs.upload.filesx = [];
      this.$refs.upload.yukluMedyalar = [];
      this.$refs.upload.itemRemove = [];

      for (const medya of medyalar) {
        var medyaSatir = {
          url: medya.FULLFILENAME1,
          type: medya.FULLFILENAME1.split(".").pop(),
        };

        if (
          medyaSatir.type == "jpg" ||
          medyaSatir.type == "JPG" ||
          medyaSatir.type == "png" ||
          medyaSatir.type == "PNG" ||
          medyaSatir.type == "jpeg" ||
          medyaSatir.type == "JPEG"
        ) {
          medyaSatir.type = "image";
        }

        this.sacakRequestData.medias.push(medyaSatir);
        this.$refs.upload.srcs.push({
          error: false,
          orientation: "h",
          percent: null,
          remove: null,
          src: medyaSatir.url,
          type: medyaSatir.type,
        });
      }
    },
    async sacakMedyaKaydet() {
      this.$vs.loading();
      var yuklenecekMedyalar = this.$refs.upload.filesx;
      var yukluMedyalar = this.$refs.upload.yukluMedyalar;

      this.sacakRequestData.medias = [];

      if (yuklenecekMedyalar.length > 0) {
        var request = new FormData();
        var index = 0;
        for (const medya of yuklenecekMedyalar) {
          var mediaRow = {
            type: "",
            url: "",
          };
          mediaRow.type = medya.type;
          request.append("file[" + index + "]", medya);
          var fileUrl = await this.$http.post(this.urlRequest, request);

          mediaRow.url = fileUrl.data;
          index++;
          request = new FormData();

          this.sacakRequestData.medias.push(mediaRow);
        }
      }
      if (yukluMedyalar.length > 0) {
        for (const medya of yukluMedyalar) {
          var mediaRow = {
            type: medya.type,
            url: medya.src,
          };
          this.sacakRequestData.medias.push(mediaRow);
        }
      }

      console.log(this.sacakRequestData.medias);
      console.log(this.sacakRequestData.medias.length);
      return true;
    },
    //#endregion

    //#region KORDON
    kordonRequestTemizle() {
      this.kordonRequestData = {
        ID: "",
        KOD: "",
        AD: "",
        GENISLIK: null,
        birim: null,
        KATEGORI: null,
        MUSTERI: null,
        ACIKLAMA: "",
        medias: [],
      };
      this.$validator.reset();
    },
    async kordonListele() {
      await this.gridDataGetir("TexStokKartTanimlariKordonListele");
      await this.gridAyarGetir(this.comp.key);
    },
    async kordonKaydetKapat() {
      this.kordonKaydet();
      this.kordonEditPopup = false;
    },
    async kordonKaydet() {
      this.kaydedildi = true;
      this.$validator.validateAll().then(async (success) => {
        if (!success) {
          return;
        }

        var medyaYuklemeSonucu = await this.kordonMedyaKaydet();

        const stokKartiRequest = {
          KOD: this.aktifDurum == "create" ? "" : this.kordonRequestData.ID,
          veritipi: this.aktifDurum,
          STOK_KODU: this.kordonRequestData.KOD,
          STOK_ADI: this.kordonRequestData.AD,
          IUNITKOD: this.bosMuKod(this.kordonRequestData.birim).KOD,
          KART_TIPI: "KORDON",
          KTA_Listesi: [],
          TEXT_Alanlari: [],
          SAYI_Alanlari: [],
          OZEL_Alanlar: [], //BUNLARI DEĞERLLENDİRERİLİMMİMİ
          MEDYALAR: [],
        };

        stokKartiRequest.MEDYALAR = [];

        if (this.kordonRequestData.medias.length > 0) {
          this.kordonRequestData.medias.forEach((media) => {
            stokKartiRequest.MEDYALAR.push(media);
          });
        }

        if (this.kordonRequestData.KATEGORI != null) {
          stokKartiRequest.KTA_Listesi.push({
            Key: "KATEGORIK",
            Value: this.kordonRequestData.KATEGORI.KOD,
          });
        }

        if (this.kordonRequestData.GENISLIK != null) {
          stokKartiRequest.SAYI_Alanlari.push(this.kordonRequestData.GENISLIK);
        }

        if (this.kordonRequestData.ACIKLAMA != null) {
          stokKartiRequest.TEXT_Alanlari.push(this.kordonRequestData.ACIKLAMA);
        }

        if (this.kordonRequestData.MUSTERI != null) {
          stokKartiRequest.TEXT_Alanlari.push(
            this.kordonRequestData.MUSTERI.KOD
          );
        }
        if (this.kordonRequestData.MUSTERI != null) {
          stokKartiRequest.TEXT_Alanlari.push(
            this.kordonRequestData.MUSTERI.AD
          );
        }

        await this.stokKartiKaydet(stokKartiRequest, "Kordon");
        //this.apretanRequestTemizle();
        await this.kordonListele();
        await this.kordonMedyaYukle(this.kordonRequestData.ID);
      });
      this.kaydedildi = false;
    },
    async kordonYukle(satir) {
      this.kordonRequestTemizle();

      this.kordonRequestData = {
        ID: satir.ID,
        birim: { KOD: satir.BIRIM_KOD, AD: satir.BIRIM_AD },
        KOD: satir.KOD,
        AD: satir.AD,
        KATEGORI: {
          KOD: satir.KTA_KATEGORI_KOD,
          AD: satir.KTA_KATEGORI_AD,
        },
        GENISLIK: satir.GENISLIK,
        MUSTERI: {
          KOD: satir.KTA_MUSTERI_KOD,
          AD: satir.KTA_MUSTERI_AD,
        },
        ACIKLAMA: satir.ACIKLAMA,
        medias: [],
      };
      await this.kordonMedyaYukle(satir.ID);
      this.kordonEditPopup = true;
    },
    async kordonMedyaYukle(satirId) {
      var medyalar = await this.medyaGetir(satirId);
      this.kordonRequestData.medias = [];

      this.$refs.upload.srcs = [];
      this.$refs.upload.filesx = [];
      this.$refs.upload.yukluMedyalar = [];
      this.$refs.upload.itemRemove = [];

      for (const medya of medyalar) {
        var medyaSatir = {
          url: medya.FULLFILENAME1,
          type: medya.FULLFILENAME1.split(".").pop(),
        };

        if (
          medyaSatir.type == "jpg" ||
          medyaSatir.type == "JPG" ||
          medyaSatir.type == "png" ||
          medyaSatir.type == "PNG" ||
          medyaSatir.type == "jpeg" ||
          medyaSatir.type == "JPEG"
        ) {
          medyaSatir.type = "image";
        }

        this.kordonRequestData.medias.push(medyaSatir);
        this.$refs.upload.srcs.push({
          error: false,
          orientation: "h",
          percent: null,
          remove: null,
          src: medyaSatir.url,
          type: medyaSatir.type,
        });
      }
    },
    async kordonMedyaKaydet() {
      this.$vs.loading();
      var yuklenecekMedyalar = this.$refs.upload.filesx;
      var yukluMedyalar = this.$refs.upload.yukluMedyalar;

      this.kordonRequestData.medias = [];

      if (yuklenecekMedyalar.length > 0) {
        var request = new FormData();
        var index = 0;
        for (const medya of yuklenecekMedyalar) {
          var mediaRow = {
            type: "",
            url: "",
          };
          mediaRow.type = medya.type;
          request.append("file[" + index + "]", medya);
          var fileUrl = await this.$http.post(this.urlRequest, request);

          mediaRow.url = fileUrl.data;
          index++;
          request = new FormData();

          this.kordonRequestData.medias.push(mediaRow);
        }
      }
      if (yukluMedyalar.length > 0) {
        for (const medya of yukluMedyalar) {
          var mediaRow = {
            type: medya.type,
            url: medya.src,
          };
          this.kordonRequestData.medias.push(mediaRow);
        }
      }

      return true;
    },
    //#endregion

    //#region GENEL KODLAR
    async initPage() {
      this.urlRequest = `https://dev-api.d7ksuper.com/api/Upload/Single`;

      if (this.comp.key == "TexStokKartTanimlariIplik") {
        this.$vs.loading();
        this.birimler = await this.grupGetir("GECOUST", "STUNIT");
        this.iplikNumaralari = await this.grupGetir("GECOUST", "!GRUP04");
        this.turSayilari = await this.grupGetir("GECOUST", "!GRUP05");
        this.puntalar = await this.grupGetir("GECOUST", "!GRUP06");
        this.cekimSekilleri = await this.grupGetir("GECOUST", "!GRUP07");
        this.kompozisyonlar = await this.grupGetir("GECOUST", "!GRUP08");
        this.parlakliklar = await this.grupGetir("GECOUST", "!GRUP09");
        this.renkler = await this.grupGetir("GECOUST", "!GRUP10");
        this.$vs.loading.close();
      } else if (this.comp.key == "TexStokKartTanimlariCozgu") {
        this.$vs.loading();
        this.birimler = await this.grupGetir("GECOUST", "STUNIT");
        this.$vs.loading.close();
      } else if (this.comp.key == "TexStokKartTanimlariBoyaKimyasal") {
        this.$vs.loading();
        this.birimler = await this.grupGetir("GECOUST", "STUNIT");
        this.boyalar = await this.grupGetir("GECOUST", "!GRUP11");
        this.kimyasallar = await this.grupGetir("GECOUST", "!GRUP12");
        this.$vs.loading.close();
      } else if (this.comp.key == "TexStokKartTanimlariApretan") {
        this.$vs.loading();
        this.birimler = await this.grupGetir("GECOUST", "STUNIT");
        this.$vs.loading.close();
      } else if (this.comp.key == "TexStokKartTanimlariYardimciMalzeme") {
        this.$vs.loading();
        this.birimler = await this.grupGetir("GECOUST", "STUNIT");
        this.renkler = await this.grupGetir("GECOUST", "!GRUP16");
        this.malzemeGruplari = await this.grupGetir("GECOUST", "!GRUP13");
        this.malzemeCinsleri = await this.grupGetir("GECOUST", "!GRUP14");
        this.baskiTurleri = await this.grupGetir("GECOUST", "!GRUP15");
        this.$vs.loading.close();
      } else if (this.comp.key == "TexStokKartTanimlariSacak") {
        this.$vs.loading();
        this.kategoriler = await this.grupGetir("GECOUST", "!GRUP17");
        this.birimler = await this.grupGetir("GECOUST", "STUNIT");
        this.$vs.loading.close();
      }
      else if (this.comp.key == "TexStokKartTanimlariKordon") {
        this.$vs.loading();
        this.kategoriler = await this.grupGetir("GECOUST", "!GRUP18");
        this.birimler = await this.grupGetir("GECOUST", "STUNIT");
        this.$vs.loading.close();
      }
    },
    async grupGetir(tablo, tip) {
      const args = {
        metin1: tablo,
        metin2: tip,
        queryKey: "DinamikGrupDataGetir",
      };
      var response = await this.$http.post(
        "v1/Dynamic/GetQueryReplaceData",
        args
      );
      return JSON.parse(response.data.data.dataJson);
    },
    async gridAyarlariKaydet(state) {
      state.columns.forEach((element) => {
        var column_custom_ref = this.columns.filter(
          (x) => x.dataField == element.dataField
        )[0];
        if (column_custom_ref.cellTemplate != null)
          element.cellTemplate = column_custom_ref.cellTemplate;
        if (column_custom_ref.format != null)
          element.format = column_custom_ref.format;
        if (column_custom_ref.minWidth != null)
          element.minWidth = column_custom_ref.minWidth;
        if (column_custom_ref.maxWidth != null)
          element.maxWidth = column_custom_ref.maxWidth;
        if (column_custom_ref.caption != null)
          element.caption = column_custom_ref.caption;
      });
      var compId = this.comp.key;
      var request = {
        userId: "0",
        componentKey: compId,
        settingText: JSON.stringify(state.columns),
      };
      await this.$http.post("v1/UserSetting/AddSettingByComponent", request);
    },
    async gridAyarGetir(key) {
      var ayarlar = await this.$http.get(
        "v1/UserSetting/GetSettingByComponentKey?componentKey=" + key
      );
      var columsData = ayarlar.data.data.settingText;
      if (columsData != "") {
        this.columns = eval(columsData);
      }
    },
    async gridDataGetir(key) {
      const kosullar = {
        metin1: "",
        queryKey: key,
      };
      var sonuc = await this.$http.post(
        "v1/Dynamic/GetQueryReplaceData",
        kosullar
      );
      this.dataSource = new DataSource({
        store: new ArrayStore({
          data: JSON.parse(sonuc.data.data.dataJson),
          key: "ID",
        }),
      });
    },
    async dataGetir(key, arg) {
      const kosullar = {
        metin1: arg,
        queryKey: key,
      };
      var sonuc = await this.$http.post(
        "v1/Dynamic/GetQueryReplaceData",
        kosullar
      );
      return JSON.parse(sonuc.data.data.dataJson);
    },
    async medyaGetir(arg) {
      const args = {
        metin1: arg,
        queryKey: "StokKartiDokumanGetir",
      };
      var veri = await this.$http.post("v1/Dynamic/GetQueryReplaceData", args);
      return JSON.parse(veri.data.data.dataJson);
    },
    onExporting(e) {
      const workbook = new ExcelJS.Workbook();
      const worksheet = workbook.addWorksheet("Data");
      exportDataGrid({
        component: e.component,
        worksheet: worksheet,
        autoFilterEnabled: true,
      }).then(function () {
        workbook.xlsx.writeBuffer().then(function (buffer) {
          saveAs(
            new Blob([buffer], {
              type: "application/octet-stream",
            }),
            "DataGrid.xlsx"
          );
        });
      });
      e.cancel = true;
    },
    isNumber(evt) {
      evt = evt ? evt : window.event;
      var charCode = evt.which ? evt.which : evt.keyCode;
      if (
        charCode > 31 &&
        (charCode < 48 || charCode > 57) &&
        charCode !== 46
      ) {
        evt.preventDefault();
      } else {
        return true;
      }
    },
    async ekle() {
      this.aktifDurum = "create";
      if (this.comp.key == "TexStokKartTanimlariIplik") {
        this.iplikRequestTemizle();
        this.iplikEditPopup = true;
      } else if (this.comp.key == "TexStokKartTanimlariCozgu") {
        this.cozguRequestTemizle();
        this.cozguEditPopup = true;
      } else if (this.comp.key == "TexStokKartTanimlariBoyaKimyasal") {
        this.boyaKimyasalRequestTemizle();
        this.boyaKimyasalEditPopup = true;
      } else if (this.comp.key == "TexStokKartTanimlariApretan") {
        this.apretanRequestTemizle();
        this.apretanEditPopup = true;
      } else if (this.comp.key == "TexStokKartTanimlariYardimciMalzeme") {
        this.yardimciMalzemeRequestTemizle();
        this.yardimciMalzemeEditPopup = true;
      } else if (this.comp.key == "TexStokKartTanimlariSacak") {
        this.sacakRequestTemizle();
        this.sacakEditPopup = true;
      }
       else if (this.comp.key == "TexStokKartTanimlariKordon") {
        this.kordonRequestTemizle();
        this.kordonEditPopup = true;
      }
      this.$validator.reset();
    },
    async listele() {
      this.$vs.loading();
      if (this.comp.key == "TexStokKartTanimlariIplik") {
        await this.iplikListele();
      } else if (this.comp.key == "TexStokKartTanimlariCozgu") {
        await this.cozguListele();
      } else if (this.comp.key == "TexStokKartTanimlariBoyaKimyasal") {
        await this.boyaKimyasalListele();
      } else if (this.comp.key == "TexStokKartTanimlariApretan") {
        await this.apretanListele();
      } else if (this.comp.key == "TexStokKartTanimlariYardimciMalzeme") {
        await this.yardimciMalzemeListele();
      } else if (this.comp.key == "TexStokKartTanimlariSacak") {
        await this.sacakListele();
      }
      else if (this.comp.key == "TexStokKartTanimlariKordon") {
        await this.kordonListele();
      }
      this.$vs.loading.close();
    },
    popupAc(popupBaslik, popupTablo, popupEvrakNo, popupVeriler) {
      this.aktifPopupBaslik = popupBaslik;
      this.aktifPopupTablo = popupTablo;
      this.aktifPopupEvrakNo = popupEvrakNo;
      this.aktifPopupVeriler = JSON.parse(JSON.stringify(popupVeriler));
      this.aktifPopupAc = true;
    },
    veridegisimi(tablonunAdi, kosulu, verileri, basariDurumu) {
      if (basariDurumu == true) {
        if (kosulu == "STUNIT") {
          this.birimler = verileri;
        } else if (kosulu == "!GRUP04") {
          this.iplikNumaralari = verileri;
        } else if (kosulu == "!GRUP05") {
          this.turSayilari = verileri;
        } else if (kosulu == "!GRUP06") {
          this.puntalar = verileri;
        } else if (kosulu == "!GRUP07") {
          this.cekimSekilleri = verileri;
        } else if (kosulu == "!GRUP08") {
          this.kompozisyonlar = verileri;
        } else if (kosulu == "!GRUP09") {
          this.parlakliklar = verileri;
        } else if (kosulu == "!GRUP10") {
          this.renkler = verileri;
        } else if (kosulu == "!GRUP11") {
          this.boyalar = verileri;
        } else if (kosulu == "!GRUP12") {
          this.kimyasallar = verileri;
        } else if (kosulu == "!GRUP13") {
          this.malzemeGruplari = verileri;
        } else if (kosulu == "!GRUP14") {
          this.malzemeCinsleri = verileri;
        } else if (kosulu == "!GRUP15") {
          this.baskiTurleri = verileri;
        } else if (kosulu == "!GRUP16") {
          this.renkler = verileri;
        } else if (kosulu == "!GRUP17") {
          this.kategoriler = verileri;
        }
        else if (kosulu == "!GRUP18") {
          this.kategoriler = verileri;
        }
      }
    },
    bosMu(veri) {
      if (veri == null) return "";
      else return veri;
    },
    bosMuKod(veri) {
      if (veri == null) return { KOD: "", AD: "" };
      else return veri;
    },
    async satirSil(satir) {
      const kosullar = {
        ModulName: "STOK00",
        DocNo: satir.ID.trim(),
      };

      var request = {
        FunctionName: "EvrakSil",
        MacroName: "D7KSUP010",
        JsonParams: JSON.stringify(kosullar),
      };
      this.$vs.loading();
      const sonuc = await this.$http.post("Com/MacroRunnerWithAuth", request);

      if (sonuc.data.succeeded == true) {
        this.showToast(true, "Evrak Silindi.");
      } else {
        this.showToast(false, "Evrak Silinemedi.");
      }
      await this.listele();
      this.$vs.loading.close();
    },
    satirYukle(satir) {
      this.aktifDurum = "update";
      if (this.comp.key == "TexStokKartTanimlariIplik") {
        this.iplikYukle(satir);
      } else if (this.comp.key == "TexStokKartTanimlariCozgu") {
        this.cozguYukle(satir);
      } else if (this.comp.key == "TexStokKartTanimlariBoyaKimyasal") {
        this.boyaKimyasalYukle(satir);
      } else if (this.comp.key == "TexStokKartTanimlariApretan") {
        this.apretanYukle(satir);
      } else if (this.comp.key == "TexStokKartTanimlariYardimciMalzeme") {
        this.yardimciMalzemeYukle(satir);
      } else if (this.comp.key == "TexStokKartTanimlariSacak") {
        this.sacakYukle(satir);
      }else if (this.comp.key == "TexStokKartTanimlariKordon") {
        this.kordonYukle(satir);
      }
    },
    satirKopyala(satir) {
      this.aktifDurum = "create";
      var yeniSatir = JSON.parse(JSON.stringify(satir));
      yeniSatir.ID = "";
      yeniSatir.KOD = "";
      yeniSatir.AD = "";
      if (this.comp.key == "TexStokKartTanimlariIplik") {
        this.iplikYukle(yeniSatir);
      } else if (this.comp.key == "TexStokKartTanimlariCozgu") {
        this.cozguYukle(yeniSatir);
      } else if (this.comp.key == "TexStokKartTanimlariBoyaKimyasal") {
        this.boyaKimyasalYukle(yeniSatir);
      } else if (this.comp.key == "TexStokKartTanimlariApretan") {
        this.apretanYukle(yeniSatir);
      } else if (this.comp.key == "TexStokKartTanimlariYardimciMalzeme") {
        this.yardimciMalzemeYukle(yeniSatir);
      } else if (this.comp.key == "TexStokKartTanimlariSacak") {
        this.sacakYukle(yeniSatir);
      }
       else if (this.comp.key == "TexStokKartTanimlariKordon") {
        this.kordonYukle(yeniSatir);
      }
    },
    urunAgacinaGec(satir) {
      emitter.emit("SayfaDegis", 1);
      emitter.emit("HangiSatir", satir);
    },
    urunPaketAgacinaGec(satir) {
      emitter.emit("SayfaDegis", 2);
      emitter.emit("HangiSatir", satir);
    },
    async stokKartiKaydet(reqData, message) {
      var request = {
        FunctionName: "DinamikStokKartiOlustur",
        MacroName: "D7KSUP010",
        JsonParams: JSON.stringify(reqData),
      };
      this.$vs.loading();
      var sonuc = await this.$http.post("Com/MacroRunnerWithAuth", request);

      if (sonuc.data.succeeded == true) {
        this.showToast(true, message + " stok kartı başarıyla tanımlanmıştır.");
      } else {
        this.showToast(
          false,
          message + " stok kartı tanımlaması başarısız oldu."
        );
      }
      this.$vs.loading.close();
    },
    showToast(tip, message) {
      this.$vs.notify({
        title: tip ? "Başarılı" : "Başarısız",
        text: message,
        color: tip ? "success" : "danger",
        position: "top-center",
        iconPack: "feather",
        icon: tip ? "icon-check" : "icon-alert-circle",
      });
    },
    musteriAra(musteriAdi, loading) {
      if (musteriAdi.length >= 4) {
        loading(true);
        this.aramaIcinMusteriGetir(loading, musteriAdi, this);
      }
    },
    aramaIcinMusteriGetir(loading, musteriAdi, vm) {
      const kosullar = {
        metin1: musteriAdi,
        queryKey: "CarikodAdSource",
      };
      this.$http
        .post("v1/Dynamic/GetQueryReplaceData", kosullar)
        .then((res) => {
          vm.musteriler = JSON.parse(res.data.data.dataJson);
          loading(false);
        });
    },
    //#endregion GENEL KODLAR
  },
  created() {
    this.initPage();
  },
};
</script>

<style>
.vs__selected-options {
  flex-wrap: nowrap !important;
  white-space: nowrap;
}
.ozel {
  margin-bottom: 0rem !important;
}
.kırmızı-center-label {
  color: red;
  margin: auto;
  text-align: center;
  vertical-align: sub;
}
</style>
