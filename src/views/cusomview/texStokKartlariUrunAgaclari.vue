<template>
  <div class="vx-row">
    <!-- GENEL KULLANIM İÇİN Ekle  Kaydet -->
    <div class="vx-col w-full">
      <div
        style="float: left"
        v-if="comp.key != 'TexStokKartiUrunAgaciTanimlariEkstratorUretim'"
      >
        <div v-if="comp.key != 'TexStokKartiUrunAgaciTanimlariSacakUretim'">
          <div
            v-if="
              comp.key != 'TexStokKartiUrunAgaciTanimlariEkstratorPaketleme'
            "
          >
            <div
              v-if="comp.key != 'TexStokKartiUrunAgaciTanimlariSacakPaketleme'"
            >
            <div
              v-if="comp.key != 'TexStokKartiUrunAgaciTanimlariKordonPaketleme'"
            >
            <div
              v-if="comp.key != 'TexStokKartiUrunAgaciTanimlariKordonUretim'"
            >
              <vs-button
                color="primary"
                type="border"
                class="mb-2"
                @click="satirEkle"
                >Satır Ekle</vs-button
              >
            </div>
            </div>
            </div>
          </div>
        </div>
      </div>
      <div
        style="float: left"
        v-if="
          comp.key == 'TexStokKartiUrunAgaciTanimlariEkstratorUretim' ||
          comp.key == 'TexStokKartiUrunAgaciTanimlariSacakUretim'||
          comp.key == 'TexStokKartiUrunAgaciTanimlariKordonUretim'
        "
      >
        <vs-button
          color="primary"
          type="border"
          class="mb-2"
          @click="paketlemeGec"
          >Paketleme Ağacına Geç</vs-button
        >
      </div>

      <div
        style="float: left"
        v-if="
          comp.key == 'TexStokKartiUrunAgaciTanimlariEkstratorPaketleme' ||
          comp.key == 'TexStokKartiUrunAgaciTanimlariSacakPaketleme' ||
          comp.key == 'TexStokKartiUrunAgaciTanimlariKordonPaketleme'
        "
      >
        <vs-button color="primary" type="border" class="mb-2" @click="uretimGec"
          >Üretim Ağacına Geç</vs-button
        >
      </div>

      <div style="float: right">
        <vs-button class="mr-3 mb-2" @click="agaciKaydet"
          >Ağacı Kaydet</vs-button
        >
      </div>
    </div>
    <div class="vx-col w-full" style="text-align: center">
      <div
        style="border-radius: 10px; border: 0px black solid; overflow: hidden"
      >
        <label
          style="background-color: #eeeeee; padding: 5px; font-size: medium"
          ><b>{{ aktifSatir.KOD + " / " + aktifSatir.AD }}</b></label
        >
      </div>
    </div>
    <!-- GENEL KULLANIM İÇİN Ekle Kaydet -->

    <!-- COZGU AGACI -->
    <div
      v-if="comp.key == 'TexStokKartiUrunAgaciTanimlariCozgu'"
      class="vx-col w-full"
      style="margin-top: 15px"
    >
      <div class="flex mb-8" style="margin: auto; text-align: center">
        <div class="w-2/5" style="padding-right: 15px; margin: auto">
          <label><b>Kullanım Yeri</b></label>
        </div>
        <div class="w-3/5" style="padding-right: 15px; margin: auto">
          <label><b>Kullanılan İplik</b></label>
        </div>
        <div class="w-1/5" style="padding-right: 15px; margin: auto">
          <label><b>Tel Sayısı</b></label>
        </div>
        <div class="w-1/5" style="padding-right: 15px; margin: auto">
          <label><b>gr/metre</b></label>
        </div>
        <div class="w-1/5" style="margin: auto"></div>
      </div>
      <div
        class="flex mb-8"
        v-for="(satir, index) in cozguUrunAgaciRequest.satirlar"
        :key="'Serdar' + index"
      >
        <div class="w-2/5" style="padding-right: 15px">
          <vx-input-group
            class="mb-base ozel"
            prependClasses="border border-solid border-grey border-r-0"
          >
            <v-select
              label="AD"
              placeholder="Kullanım Yeri Seçiniz"
              :options="kullanimYerleri"
              v-validate="'required'"
              :name="satir.id + 'kullanimYeri'"
              :filterable="true"
              class="w-full"
              v-model="satir.kullanimYeri"
            >
            </v-select>
          </vx-input-group>
          <span
            class="text-danger text-sm"
            v-show="errors.has(satir.id + 'kullanimYeri')"
            >Seçilmesi zorunlu alan.</span
          >
        </div>
        <div class="w-3/5" style="padding-right: 15px">
          <vx-input-group
            class="mb-base ozel"
            prependClasses="border border-solid border-grey border-r-0"
          >
            <v-select
              label="AD"
              placeholder="İplik Seçiniz"
              :options="iplikStokKartlari"
              v-validate="'required'"
              :name="satir.id + 'iplik'"
              :filterable="true"
              class="w-full"
              v-model="satir.kullanilanIplik"
            >
            </v-select>
          </vx-input-group>
          <span
            class="text-danger text-sm"
            v-show="errors.has(satir.id + 'iplik')"
            >Seçilmesi zorunlu alan.</span
          >
        </div>
        <div class="w-1/5" style="padding-right: 15px">
          <vs-input
            class="w-full"
            v-validate="'required'"
            :name="satir.id + 'telSayisi'"
            @keypress="isNumber($event)"
            placeholder="Tel Sayısı Giriniz"
            v-model="satir.telSayisi"
          />
          <span
            class="text-danger text-sm"
            v-show="errors.has(satir.id + 'telSayisi')"
            >Doldurulması zorunlu alan.</span
          >
        </div>
        <div class="w-1/5" style="padding-right: 15px">
          <vs-input
            class="w-full"
            v-validate="'required'"
            :name="satir.id + 'olcu'"
            @keypress="isNumber($event)"
            placeholder="Ölçü Giriniz"
            v-model="satir.olcu"
          />
          <span
            class="text-danger text-sm"
            v-show="errors.has(satir.id + 'olcu')"
            >Doldurulması zorunlu alan.</span
          >
        </div>
        <div class="w-1/5" style="margin: auto">
          <vx-tooltip text="Satır Sil" style="text-align: center; margin: auto">
            <feather-icon
              icon="TrashIcon"
              svgClasses="w-5 h-5 hover:text-danger stroke-current"
              class="ml-2"
              @click.stop="satirSil(index)"
            />
          </vx-tooltip>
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
      <br />
    </div>
    <!-- COZGU AGACI -->

    <!-- APRETAN AGACI -->
    <div
      v-if="comp.key == 'TexStokKartiUrunAgaciTanimlariApretan'"
      class="vx-col w-full"
      style="margin-top: 15px"
    >
      <div class="flex mb-8" style="margin: auto; text-align: center">
        <div class="w-2/5" style="padding-right: 15px">
          <label><b>Bileşen Türleri</b></label>
        </div>
        <div class="w-3/5" style="padding-right: 15px" id="app">
          <label><b>Boya/Kimyasal</b></label>
        </div>
        <div class="w-1/5" style="padding-right: 15px">
          <label><b>gr / 1000gr</b></label>
        </div>
        <div class="w-1/5" style="margin: auto"></div>
      </div>
      <div
        class="flex mb-8"
        v-for="(satir, index) in apretanUrunAgaciRequest.satirlar"
        :key="'Serdar' + index"
      >
        <div class="w-2/5" style="padding-right: 15px">
          <vx-input-group
            class="mb-base ozel"
            prependClasses="border border-solid border-grey border-r-0"
          >
            <v-select
              label="AD"
              placeholder="Bileşen Türü Seçiniz"
              :options="bilesenTurleri"
              @input="turuDegistirdi"
              v-validate="'required'"
              :name="satir.id + 'bilesenTuru'"
              :filterable="true"
              class="w-full"
              v-model="satir.bilesenTuru"
            >
            </v-select>
          </vx-input-group>
          <span
            class="text-danger text-sm"
            v-show="errors.has(satir.id + 'bilesenTuru')"
            >Seçilmesi zorunlu alan.</span
          >
        </div>
        <div class="w-3/5" style="padding-right: 15px" id="app">
          <vx-input-group
            class="mb-base ozel"
            prependClasses="border border-solid border-grey border-r-0"
          >
            <v-select
              label="AD"
              placeholder="Boya/Kimyasal Seçiniz"
              :options="satir.boyaKimyasalListesi"
              v-validate="'required'"
              :disabled="satir.ac"
              :name="satir.id + 'boyaKimyasal'"
              :filterable="true"
              class="w-full"
              v-model="satir.boyaKimyasal"
            >
              <template v-slot:option="option">
                <b>{{ option.KOD }}</b> <b>|</b> {{ option.AD }}
              </template>
            </v-select>
          </vx-input-group>
          <span
            class="text-danger text-sm"
            v-show="errors.has(satir.id + 'boyaKimyasal')"
            >Seçilmesi zorunlu alan.</span
          >
        </div>
        <div class="w-1/5" style="padding-right: 15px">
          <vs-input
            class="w-full"
            v-validate="'required'"
            :name="satir.id + 'olcu'"
            @keypress="isNumber($event)"
            placeholder="Ölçü Giriniz"
            v-model="satir.olcu"
          />
          <span
            class="text-danger text-sm"
            v-show="errors.has(satir.id + 'olcu')"
            >Doldurulması zorunlu alan.</span
          >
        </div>
        <div class="w-1/5" style="margin: auto">
          <vx-tooltip text="Satır Sil" style="text-align: center; margin: auto">
            <feather-icon
              icon="TrashIcon"
              svgClasses="w-5 h-5 hover:text-danger stroke-current"
              class="ml-2"
              @click.stop="satirSil(index)"
            />
          </vx-tooltip>
        </div>
      </div>
    </div>
    <!-- APRETAN AGACI -->

    <!-- ÜRETİM AGACI -->
    <div
      v-if="comp.key == 'TexStokKartiUrunAgaciTanimlariEkstratorUretim'"
      class="vx-col w-full"
      style="margin-top: 15px"
    >
      <div class="vx-row">
        <div class="vx-col sm:w-6/12 w-full mb-5">
          <label for="" class="vs-select--label"
            ><span class="kırmızı-center-label">*</span> <b>Çözgüler</b></label
          >
          <vx-input-group
            class="mb-base ozel"
            prependClasses="border border-solid border-grey border-r-0"
          >
            <v-select
              label="AD"
              placeholder="Çözgü Seçiniz"
              :options="cozguler"
              v-validate="'required'"
              :name="'cozgu'"
              :filterable="true"
              class="w-full"
              v-model="uretimAgaciRequest.cozgu"
            >
              <template v-slot:option="option">
                <b>{{ option.KOD }}</b> <b>|</b> {{ option.AD }}
              </template>
            </v-select>
          </vx-input-group>
          <span class="text-danger text-sm" v-show="errors.has('cozgu')"
            >Seçilmesi zorunlu alan.</span
          >
        </div>
        <div class="vx-col sm:w-4/12 w-full mb-5">
          <label for="" class="vs-select--label"
            ><span class="kırmızı-center-label">*</span><b>Apreler</b></label
          >
          <vx-input-group
            class="mb-base ozel"
            prependClasses="border border-solid border-grey border-r-0"
          >
            <v-select
              label="AD"
              placeholder="Apre Seçiniz"
              :options="apreler"
              v-validate="'required'"
              :name="'apre'"
              :filterable="true"
              class="w-full"
              v-model="uretimAgaciRequest.apre"
            >
              <template v-slot:option="option">
                <b>{{ option.KOD }}</b> <b>|</b> {{ option.AD }}
              </template>
            </v-select>
          </vx-input-group>
          <span class="text-danger text-sm" v-show="errors.has('apre')"
            >Seçilmesi zorunlu alan.</span
          >
        </div>
        <div class="vx-col sm:w-2/12 w-full mb-5">
          <label for="" class="vs-select--label"
            ><span class="kırmızı-center-label">*</span><b>Apre Sarf</b></label
          >
          <vs-input
            class="w-full"
            v-validate="'required'"
            :name="'apreOlcu'"
            @keypress="isNumber($event)"
            placeholder="Sarf Giriniz"
            v-model="uretimAgaciRequest.apreSarf"
          />
          <span class="text-danger text-sm" v-show="errors.has('apreSarf')"
            >Doldurulması zorunlu alan.</span
          >
        </div>
      </div>

      <div class="vx-row">
        <div class="vx-col sm:w-1/4 w-full mb-4"></div>
        <div class="vx-col sm:w-1/4 w-full mb-4"></div>
        <div class="vx-col sm:w-1/4 w-full mb-4"></div>
      </div>

      <div class="vx-row">
        <div class="vx-col sm:w-2/12 w-full mb-5"></div>
        <div class="vx-col sm:w-7/12 w-full mb-5"><b> İPLİK ADI</b></div>
        <div class="vx-col sm:w-3/12 w-full mb-5">
          <b> İplik Sarf (gr/metre)</b>
        </div>
      </div>

      <div class="vx-row">
        <div class="vx-col sm:w-2/12 w-full mb-1">
          <label for="" class="label"
            ><span class="kırmızı-center-label">*</span
            ><b> 1. Atkı İplik</b></label
          >
        </div>
        <div class="vx-col sm:w-7/12 w-full mb-1">
          <vx-input-group
            class="mb-base ozel"
            prependClasses="border border-solid border-grey border-r-0"
          >
            <v-select
              label="AD"
              placeholder="İplik Seçiniz"
              :options="iplikler"
              v-validate="'required'"
              :name="'iplik1'"
              :filterable="true"
              class="w-full"
              v-model="uretimAgaciRequest.iplikler[0].iplik"
            >
              <template v-slot:option="option">
                <b>{{ option.KOD }}</b> <b>|</b> {{ option.AD }}
              </template>
            </v-select>
          </vx-input-group>
          <span class="text-danger text-sm" v-show="errors.has('iplik1')"
            >Seçilmesi zorunlu alan.</span
          >
        </div>
        <div class="vx-col sm:w-3/12 w-full mb-1">
          <vs-input
            class="w-full"
            v-validate="'required'"
            :name="'iplik1Sarf'"
            @keypress="isNumber($event)"
            placeholder="Sarf Giriniz"
            v-model="uretimAgaciRequest.iplikler[0].sarf"
          />
          <span class="text-danger text-sm" v-show="errors.has('iplik1Sarf')"
            >Doldurulması zorunlu alan.</span
          >
        </div>
      </div>
      <br />
      <div class="vx-row">
        <div class="vx-col sm:w-2/12 w-full mb-1">
          <label for="" class="label"
            ><span class="kırmızı-center-label">*</span
            ><b>2. Atkı İplik</b></label
          >
        </div>
        <div class="vx-col sm:w-7/12 w-full mb-1">
          <vx-input-group
            class="mb-base ozel"
            prependClasses="border border-solid border-grey border-r-0"
          >
            <v-select
              label="AD"
              placeholder="İplik Seçiniz"
              :options="iplikler"
              :filterable="true"
              class="w-full"
              v-model="uretimAgaciRequest.iplikler[1].iplik"
            >
              <template v-slot:option="option">
                <b>{{ option.KOD }}</b> <b>|</b> {{ option.AD }}
              </template>
            </v-select>
          </vx-input-group>
        </div>
        <div class="vx-col sm:w-3/12 w-full mb-1">
          <vs-input
            class="w-full"
            @keypress="isNumber($event)"
            placeholder="Sarf Giriniz"
            v-model="uretimAgaciRequest.iplikler[1].sarf"
          />
        </div>
      </div>
      <br />
      <div class="vx-row">
        <div class="vx-col sm:w-2/12 w-full mb-1">
          <label for="" class="label"
            ><span class="kırmızı-center-label">*</span
            ><b>3. Atkı İplik</b></label
          >
        </div>
        <div class="vx-col sm:w-7/12 w-full mb-1">
          <vx-input-group
            class="mb-base ozel"
            prependClasses="border border-solid border-grey border-r-0"
          >
            <v-select
              label="AD"
              placeholder="İplik Seçiniz"
              :options="iplikler"
              :filterable="true"
              class="w-full"
              v-model="uretimAgaciRequest.iplikler[2].iplik"
            >
              <template v-slot:option="option">
                <b>{{ option.KOD }}</b> <b>|</b> {{ option.AD }}
              </template>
            </v-select>
          </vx-input-group>
        </div>
        <div class="vx-col sm:w-3/12 w-full mb-1">
          <vs-input
            class="w-full"
            @keypress="isNumber($event)"
            placeholder="Sarf Giriniz"
            v-model="uretimAgaciRequest.iplikler[2].sarf"
          />
        </div>
      </div>
      <br />
      <div class="vx-row">
        <div class="vx-col sm:w-2/12 w-full mb-1">
          <label for="" class="label"
            ><span class="kırmızı-center-label">*</span><b>Çekme İpi</b></label
          >
        </div>
        <div class="vx-col sm:w-7/12 w-full mb-1">
          <vx-input-group
            class="mb-base ozel"
            prependClasses="border border-solid border-grey border-r-0"
          >
            <v-select
              label="AD"
              placeholder="İplik Seçiniz"
              :options="iplikler"
              :filterable="true"
              class="w-full"
              v-model="uretimAgaciRequest.iplikler[3].iplik"
            >
              <template v-slot:option="option">
                <b>{{ option.KOD }}</b> <b>|</b> {{ option.AD }}
              </template>
            </v-select>
          </vx-input-group>
        </div>
        <div class="vx-col sm:w-3/12 w-full mb-1">
          <vs-input
            class="w-full"
            @keypress="isNumber($event)"
            placeholder="Sarf Giriniz"
            v-model="uretimAgaciRequest.iplikler[3].sarf"
          />
        </div>
      </div>
      <br />
      <div class="vx-row">
        <div class="vx-col sm:w-2/12 w-full mb-1">
          <label for="" class="label"
            ><span class="kırmızı-center-label">*</span><b>Cep İpliği</b></label
          >
        </div>
        <div class="vx-col sm:w-7/12 w-full mb-1">
          <vx-input-group
            class="mb-base ozel"
            prependClasses="border border-solid border-grey border-r-0"
          >
            <v-select
              label="AD"
              placeholder="İplik Seçiniz"
              :options="iplikler"
              :filterable="true"
              class="w-full"
              v-model="uretimAgaciRequest.iplikler[4].iplik"
            >
              <template v-slot:option="option">
                <b>{{ option.KOD }}</b> <b>|</b> {{ option.AD }}
              </template>
            </v-select>
          </vx-input-group>
        </div>
        <div class="vx-col sm:w-3/12 w-full mb-1">
          <vs-input
            class="w-full"
            @keypress="isNumber($event)"
            placeholder="Sarf Giriniz"
            v-model="uretimAgaciRequest.iplikler[4].sarf"
          />
        </div>
      </div>
      <br />
      <div class="vx-row">
        <div class="vx-col sm:w-2/12 w-full mb-1">
          <label for="" class="label"
            ><span class="kırmızı-center-label">*</span><b>Hortum İpi</b></label
          >
        </div>
        <div class="vx-col sm:w-7/12 w-full mb-1">
          <vx-input-group
            class="mb-base ozel"
            prependClasses="border border-solid border-grey border-r-0"
          >
            <v-select
              label="AD"
              placeholder="İplik Seçiniz"
              :options="iplikler"
              :filterable="true"
              class="w-full"
              v-model="uretimAgaciRequest.iplikler[5].iplik"
            >
              <template v-slot:option="option">
                <b>{{ option.KOD }}</b> <b>|</b> {{ option.AD }}
              </template>
            </v-select>
          </vx-input-group>
        </div>
        <div class="vx-col sm:w-3/12 w-full mb-1">
          <vs-input
            class="w-full"
            @keypress="isNumber($event)"
            placeholder="Sarf Giriniz"
            v-model="uretimAgaciRequest.iplikler[5].sarf"
          />
        </div>
      </div>
    </div>

    <!--ÜRETİM AGACI -->

    <!-- ÜRETİM AGACI -->
    <div
      v-if="
        comp.key == 'TexStokKartiUrunAgaciTanimlariEkstratorPaketleme' ||
        comp.key == 'TexStokKartiUrunAgaciTanimlariSacakPaketleme'||
        comp.key == 'TexStokKartiUrunAgaciTanimlariKordonPaketleme'
      "
      class="vx-col w-full"
      style="margin-top: 15px"
    >
      <div class="vx-row">
        <div class="vx-col sm:w-3/12 w-full mb-4">
          <label for="" class="label"
            ><span class="kırmızı-center-label">*</span
            ><b>1 Paket içine giren ürün metresi</b></label
          >
        </div>
        <div class="vx-col sm:w-3/12 w-full mb-4">
          <vs-input
            class="w-full"
            v-validate="'required'"
            :name="'metre'"
            @keypress="isNumber($event)"
            placeholder="Sarf Giriniz"
            v-model="paketlemeAgaciRequest.metre"
          />
          <span class="text-danger text-sm" v-show="errors.has('metre')"
            >Doldurulması zorunlu alan.</span
          >
        </div>
        <div class="vx-col sm:w-4/12 w-full mb-4"></div>
        <div class="vx-col sm:w-4/12 w-full mb-4"></div>
      </div>
      <div class="vx-row">
        <div class="vx-col sm:w-3/12 w-full mb-4">
          <label for="" class="label"
            ><span class="kırmızı-center-label">*</span
            ><b>1 Koli içine giren paket adedi</b></label
          >
        </div>
        <div class="vx-col sm:w-3/12 w-full mb-4">
          <vs-input
            class="w-full"
            v-validate="'required'"
            :name="'adet'"
            @keypress="isNumber($event)"
            placeholder="Sarf Giriniz"
            v-model="paketlemeAgaciRequest.adet"
          />
          <span class="text-danger text-sm" v-show="errors.has('adet')"
            >Doldurulması zorunlu alan.</span
          >
        </div>
        <div class="vx-col sm:w-4/12 w-full mb-4"></div>
        <div class="vx-col sm:w-4/12 w-full mb-4"></div>
      </div>
      <div class="vx-row">
        <div class="vx-col sm:w-2/12 w-full mb-4">
          <vs-button
            color="primary"
            type="border"
            class="mb-2"
            @click="satirEkle"
            >Satır Ekle</vs-button
          >
        </div>
      </div>
      <div class="vx-row">
        <div class="vx-col sm:w-3/12 w-full mb-4"><b>Malzeme Gurubu</b></div>
        <div class="vx-col sm:w-5/12 w-full mb-4"><b>Malzeme Adı</b></div>
        <div class="vx-col sm:w-1/12 w-full mb-4"><b>Sarf Birimi</b></div>
        <div class="vx-col sm:w-1/12 w-full mb-4"><b>Sarf Miktarı</b></div>
        <div class="vx-col sm:w-1/12 w-full mb-4">
          <b>Sarf yeri paket/koli</b>
        </div>
        <div class="vx-col sm:w-1/12 w-full mb-4">
          <b>İşlem</b>
        </div>
      </div>

      <div
        v-for="(satir, index) in paketlemeAgaciRequest.satirlar"
        :key="'Serdar' + index"
      >
        <div class="vx-row">
          <div class="vx-col sm:w-3/12 w-full mb-4">
            <vx-input-group
              class="mb-base ozel"
              prependClasses="border border-solid border-grey border-r-0"
            >
              <v-select
                label="AD"
                placeholder="Malzeme Gurubu Seçiniz"
                :options="malzemeGruplari"
                v-validate="'required'"
                @input="grubuDegistirdi(satir)"
                :name="satir.id + 'malzemeGrubu'"
                :filterable="true"
                class="w-full"
                v-model="satir.malzemeGrubu"
              >
                <template v-slot:option="option">
                  <b>{{ option.KOD }}</b> <b>|</b> {{ option.AD }}
                </template>
              </v-select>
            </vx-input-group>
            <span
              class="text-danger text-sm"
              v-show="errors.has(satir.id + 'malzemeGrubu')"
              >Seçilmesi zorunlu alan.</span
            >
          </div>
          <div class="vx-col sm:w-5/12 w-full mb-4">
            <vx-input-group
              class="mb-base ozel"
              prependClasses="border border-solid border-grey border-r-0"
            >
              <v-select
                label="AD"
                placeholder="Malzeme Seçiniz"
                :options="satir.malzemeler"
                v-validate="'required'"
                @input="malzemeDegisti(satir)"
                :name="satir.id + 'malzeme'"
                :filterable="true"
                class="w-full"
                v-model="satir.malzeme"
              >
                <template v-slot:option="option">
                  <b>{{ option.KOD }}</b> <b>|</b> {{ option.AD }}
                </template>
              </v-select>
            </vx-input-group>
            <span
              class="text-danger text-sm"
              v-show="errors.has(satir.id + 'malzeme')"
              >Seçilmesi zorunlu alan.</span
            >
          </div>
          <div class="vx-col sm:w-1/12 w-full mb-4">
            <vs-input
              class="w-full"
              v-validate="'required'"
              :name="satir.id + 'birim'"
              @keypress="isNumber($event)"
              disabled
              placeholder="Birim"
              v-model="satir.birim"
            />
            <span
              class="text-danger text-sm"
              v-show="errors.has(satir.id + 'birim')"
              >Doldurulması zorunlu alan.</span
            >
          </div>
          <div class="vx-col sm:w-1/12 w-full mb-4">
            <vs-input
              class="w-full"
              v-validate="'required'"
              :name="satir.id + 'miktar'"
              @keypress="isNumber($event)"
              placeholder="Miktar"
              v-model="satir.miktar"
            />
            <span
              class="text-danger text-sm"
              v-show="errors.has(satir.id + 'miktar')"
              >Doldurulması zorunlu alan.</span
            >
          </div>
          <div class="vx-col sm:w-1/12 w-full mb-4">
            <vx-input-group
              class="mb-base ozel"
              prependClasses="border border-solid border-grey border-r-0"
            >
              <v-select
                label="AD"
                placeholder="Seçiniz"
                :options="paketkoliler"
                v-validate="'required'"
                :name="satir.id + 'yer'"
                :filterable="true"
                class="w-full"
                v-model="satir.yer"
              >
                <template v-slot:option="option">
                  {{ option.AD }}
                </template>
              </v-select>
            </vx-input-group>
            <span
              class="text-danger text-sm"
              v-show="errors.has(satir.id + 'yer')"
              >Seçilmesi zorunlu alan.</span
            >
          </div>
          <div class="vx-col sm:w-1/12 w-full mb-4">
            <vx-tooltip
              text="Satır Sil"
              style="text-align: center; margin: auto"
            >
              <feather-icon
                icon="TrashIcon"
                svgClasses="w-5 h-5 hover:text-danger stroke-current"
                class="ml-2"
                @click.stop="satirSil(index)"
              />
            </vx-tooltip>
          </div>
        </div>
      </div>
    </div>

    <!--ÜRETİM AGACI -->

    <!--SAÇAK ÜRETİM AGACI -->
    <div
      v-if="comp.key == 'TexStokKartiUrunAgaciTanimlariSacakUretim'"
      class="vx-col w-full"
      style="margin-top: 15px"
    >
      <div class="vx-row">
        <div class="vx-col sm:w-2/12 w-full mb-4"><b></b></div>
        <div class="vx-col sm:w-6/12 w-full mb-4"><b>İplik Adı</b></div>
        <div class="vx-col sm:w-4/12 w-full mb-4">
          <b>İplik Sarf (gr/metre)</b>
        </div>
      </div>
      <div class="vx-row">
        <div class="vx-col sm:w-2/12 w-full mb-4">
          <b style="color: red">1. Bileşen İpi</b>
        </div>
        <div class="vx-col sm:w-6/12 w-full mb-4">
          <vx-input-group
            class="mb-base ozel"
            prependClasses="border border-solid border-grey border-r-0"
          >
            <v-select
              label="AD"
              placeholder="İplik Seçiniz"
              :options="iplikler"
              v-validate="'required'"
              name="1iplik"
              :filterable="true"
              class="w-full"
              v-model="sacakUretimAgaciRequest.bilesenler[0]"
            >
            </v-select>
          </vx-input-group>
          <span class="text-danger text-sm" v-show="errors.has('1iplik')"
            >Seçilmesi zorunlu alan.</span
          >
        </div>
        <div class="vx-col sm:w-4/12 w-full mb-4">
          <vs-input
            class="w-full"
            v-validate="'required'"
            name="birim"
            @keypress="isNumber($event)"
            placeholder="Birim"
            v-model="sacakUretimAgaciRequest.birimler[0]"
          />
          <span class="text-danger text-sm" v-show="errors.has('birim')"
            >Doldurulması zorunlu alan.</span
          >
        </div>
      </div>
      <div class="vx-row">
        <div class="vx-col sm:w-2/12 w-full mb-4"><b>2. Bileşen İpi</b></div>
        <div class="vx-col sm:w-6/12 w-full mb-4">
          <vx-input-group
            class="mb-base ozel"
            prependClasses="border border-solid border-grey border-r-0"
          >
            <v-select
              label="AD"
              placeholder="İplik Seçiniz"
              :options="iplikler"
              name="1iplik"
              :filterable="true"
              class="w-full"
              v-model="sacakUretimAgaciRequest.bilesenler[1]"
            >
            </v-select>
          </vx-input-group>
          <span class="text-danger text-sm" v-show="errors.has('1iplik')"
            >Seçilmesi zorunlu alan.</span
          >
        </div>
        <div class="vx-col sm:w-4/12 w-full mb-4">
          <vs-input
            class="w-full"
            name="birim"
            @keypress="isNumber($event)"
            placeholder="Birim"
            v-model="sacakUretimAgaciRequest.birimler[1]"
          />
          <span class="text-danger text-sm" v-show="errors.has('birim')"
            >Doldurulması zorunlu alan.</span
          >
        </div>
      </div>
      <div class="vx-row">
        <div class="vx-col sm:w-2/12 w-full mb-4"><b>3. Bileşen İpi</b></div>
        <div class="vx-col sm:w-6/12 w-full mb-4">
          <vx-input-group
            class="mb-base ozel"
            prependClasses="border border-solid border-grey border-r-0"
          >
            <v-select
              label="AD"
              placeholder="İplik Seçiniz"
              :options="iplikler"
              name="1iplik"
              :filterable="true"
              class="w-full"
              v-model="sacakUretimAgaciRequest.bilesenler[2]"
            >
            </v-select>
          </vx-input-group>
          <span class="text-danger text-sm" v-show="errors.has('1iplik')"
            >Seçilmesi zorunlu alan.</span
          >
        </div>
        <div class="vx-col sm:w-4/12 w-full mb-4">
          <vs-input
            class="w-full"
            name="birim"
            @keypress="isNumber($event)"
            placeholder="Birim"
            v-model="sacakUretimAgaciRequest.birimler[2]"
          />
          <span class="text-danger text-sm" v-show="errors.has('birim')"
            >Doldurulması zorunlu alan.</span
          >
        </div>
      </div>
      <div class="vx-row">
        <div class="vx-col sm:w-2/12 w-full mb-4"><b>4. Bileşen İpi</b></div>
        <div class="vx-col sm:w-6/12 w-full mb-4">
          <vx-input-group
            class="mb-base ozel"
            prependClasses="border border-solid border-grey border-r-0"
          >
            <v-select
              label="AD"
              placeholder="İplik Seçiniz"
              :options="iplikler"
              name="1iplik"
              :filterable="true"
              class="w-full"
              v-model="sacakUretimAgaciRequest.bilesenler[3]"
            >
            </v-select>
          </vx-input-group>
          <span class="text-danger text-sm" v-show="errors.has('1iplik')"
            >Seçilmesi zorunlu alan.</span
          >
        </div>
        <div class="vx-col sm:w-4/12 w-full mb-4">
          <vs-input
            class="w-full"
            name="birim"
            @keypress="isNumber($event)"
            placeholder="Birim"
            v-model="sacakUretimAgaciRequest.birimler[3]"
          />
          <span class="text-danger text-sm" v-show="errors.has('birim')"
            >Doldurulması zorunlu alan.</span
          >
        </div>
      </div>
      <div class="vx-row">
        <div class="vx-col sm:w-2/12 w-full mb-4"><b>5. Bileşen İpi</b></div>
        <div class="vx-col sm:w-6/12 w-full mb-4">
          <vx-input-group
            class="mb-base ozel"
            prependClasses="border border-solid border-grey border-r-0"
          >
            <v-select
              label="AD"
              placeholder="İplik Seçiniz"
              :options="iplikler"
              name="1iplik"
              :filterable="true"
              class="w-full"
              v-model="sacakUretimAgaciRequest.bilesenler[4]"
            >
            </v-select>
          </vx-input-group>
          <span class="text-danger text-sm" v-show="errors.has('1iplik')"
            >Seçilmesi zorunlu alan.</span
          >
        </div>
        <div class="vx-col sm:w-4/12 w-full mb-4">
          <vs-input
            class="w-full"
            name="birim"
            @keypress="isNumber($event)"
            placeholder="Birim"
            v-model="sacakUretimAgaciRequest.birimler[4]"
          />
          <span class="text-danger text-sm" v-show="errors.has('birim')"
            >Doldurulması zorunlu alan.</span
          >
        </div>
      </div>
    </div>

    <!--ÜRETİM AGACI -->

     <!--Kordon ÜRETİM AGACI -->
    <div
      v-if="comp.key == 'TexStokKartiUrunAgaciTanimlariKordonUretim'"
      class="vx-col w-full"
      style="margin-top: 15px"
    >
      <div class="vx-row">
        <div class="vx-col sm:w-2/12 w-full mb-4"><b></b></div>
        <div class="vx-col sm:w-6/12 w-full mb-4"><b>İplik Adı</b></div>
        <div class="vx-col sm:w-4/12 w-full mb-4">
          <b>İplik Sarf (gr/metre)</b>
        </div>
      </div>
      <div class="vx-row">
        <div class="vx-col sm:w-2/12 w-full mb-4">
          <b style="color: red">1. Zemin İpi</b>
        </div>
        <div class="vx-col sm:w-6/12 w-full mb-4">
          <vx-input-group
            class="mb-base ozel"
            prependClasses="border border-solid border-grey border-r-0"
          >
            <v-select
              label="AD"
              placeholder="İplik Seçiniz"
              :options="iplikler"
              v-validate="'required'"
              name="1iplik"
              :filterable="true"
              class="w-full"
              v-model="kordonUretimAgaciRequest.bilesenler[0]"
            >
            </v-select>
          </vx-input-group>
          <span class="text-danger text-sm" v-show="errors.has('1iplik')"
            >Seçilmesi zorunlu alan.</span
          >
        </div>
        <div class="vx-col sm:w-4/12 w-full mb-4">
          <vs-input
            class="w-full"
            v-validate="'required'"
            name="birim"
            @keypress="isNumber($event)"
            placeholder="Birim"
            v-model="kordonUretimAgaciRequest.birimler[0]"
          />
          <span class="text-danger text-sm" v-show="errors.has('birim')"
            >Doldurulması zorunlu alan.</span
          >
        </div>
      </div>
      <div class="vx-row">
        <div class="vx-col sm:w-2/12 w-full mb-4"><b>2. Zemin İpi</b></div>
        <div class="vx-col sm:w-6/12 w-full mb-4">
          <vx-input-group
            class="mb-base ozel"
            prependClasses="border border-solid border-grey border-r-0"
          >
            <v-select
              label="AD"
              placeholder="İplik Seçiniz"
              :options="iplikler"
              name="1iplik"
              :filterable="true"
              class="w-full"
              v-model="kordonUretimAgaciRequest.bilesenler[1]"
            >
            </v-select>
          </vx-input-group>
          <span class="text-danger text-sm" v-show="errors.has('1iplik')"
            >Seçilmesi zorunlu alan.</span
          >
        </div>
        <div class="vx-col sm:w-4/12 w-full mb-4">
          <vs-input
            class="w-full"
            name="birim"
            @keypress="isNumber($event)"
            placeholder="Birim"
            v-model="kordonUretimAgaciRequest.birimler[1]"
          />
          <span class="text-danger text-sm" v-show="errors.has('birim')"
            >Doldurulması zorunlu alan.</span
          >
        </div>
      </div>
      <div class="vx-row">
        <div class="vx-col sm:w-2/12 w-full mb-4"><b>3. Zemin İpi</b></div>
        <div class="vx-col sm:w-6/12 w-full mb-4">
          <vx-input-group
            class="mb-base ozel"
            prependClasses="border border-solid border-grey border-r-0"
          >
            <v-select
              label="AD"
              placeholder="İplik Seçiniz"
              :options="iplikler"
              name="1iplik"
              :filterable="true"
              class="w-full"
              v-model="kordonUretimAgaciRequest.bilesenler[2]"
            >
            </v-select>
          </vx-input-group>
          <span class="text-danger text-sm" v-show="errors.has('1iplik')"
            >Seçilmesi zorunlu alan.</span
          >
        </div>
        <div class="vx-col sm:w-4/12 w-full mb-4">
          <vs-input
            class="w-full"
            name="birim"
            @keypress="isNumber($event)"
            placeholder="Birim"
            v-model="kordonUretimAgaciRequest.birimler[2]"
          />
          <span class="text-danger text-sm" v-show="errors.has('birim')"
            >Doldurulması zorunlu alan.</span
          >
        </div>
      </div>
      <div class="vx-row">
        <div class="vx-col sm:w-2/12 w-full mb-4"><b>4. Zemin İpi</b></div>
        <div class="vx-col sm:w-6/12 w-full mb-4">
          <vx-input-group
            class="mb-base ozel"
            prependClasses="border border-solid border-grey border-r-0"
          >
            <v-select
              label="AD"
              placeholder="İplik Seçiniz"
              :options="iplikler"
              name="1iplik"
              :filterable="true"
              class="w-full"
              v-model="kordonUretimAgaciRequest.bilesenler[3]"
            >
            </v-select>
          </vx-input-group>
          <span class="text-danger text-sm" v-show="errors.has('1iplik')"
            >Seçilmesi zorunlu alan.</span
          >
        </div>
        <div class="vx-col sm:w-4/12 w-full mb-4">
          <vs-input
            class="w-full"
            name="birim"
            @keypress="isNumber($event)"
            placeholder="Birim"
            v-model="kordonUretimAgaciRequest.birimler[3]"
          />
          <span class="text-danger text-sm" v-show="errors.has('birim')"
            >Doldurulması zorunlu alan.</span
          >
        </div>
      </div>
      <div class="vx-row">
        <div class="vx-col sm:w-2/12 w-full mb-4"><b>1. Efekt İpi</b></div>
        <div class="vx-col sm:w-6/12 w-full mb-4">
          <vx-input-group
            class="mb-base ozel"
            prependClasses="border border-solid border-grey border-r-0"
          >
            <v-select
              label="AD"
              placeholder="İplik Seçiniz"
              :options="iplikler"
              name="1iplik"
              :filterable="true"
              class="w-full"
              v-model="kordonUretimAgaciRequest.bilesenler[4]"
            >
            </v-select>
          </vx-input-group>
          <span class="text-danger text-sm" v-show="errors.has('1iplik')"
            >Seçilmesi zorunlu alan.</span
          >
        </div>
        <div class="vx-col sm:w-4/12 w-full mb-4">
          <vs-input
            class="w-full"
            name="birim"
            @keypress="isNumber($event)"
            placeholder="Birim"
            v-model="kordonUretimAgaciRequest.birimler[4]"
          />
          <span class="text-danger text-sm" v-show="errors.has('birim')"
            >Doldurulması zorunlu alan.</span
          >
        </div>
      </div>
        <div class="vx-row">
        <div class="vx-col sm:w-2/12 w-full mb-4"><b>2. Efekt İpi</b></div>
        <div class="vx-col sm:w-6/12 w-full mb-4">
          <vx-input-group
            class="mb-base ozel"
            prependClasses="border border-solid border-grey border-r-0"
          >
            <v-select
              label="AD"
              placeholder="İplik Seçiniz"
              :options="iplikler"
              name="1iplik"
              :filterable="true"
              class="w-full"
              v-model="kordonUretimAgaciRequest.bilesenler[5]"
            >
            </v-select>
          </vx-input-group>
          <span class="text-danger text-sm" v-show="errors.has('1iplik')"
            >Seçilmesi zorunlu alan.</span
          >
        </div>
        <div class="vx-col sm:w-4/12 w-full mb-4">
          <vs-input
            class="w-full"
            name="birim"
            @keypress="isNumber($event)"
            placeholder="Birim"
            v-model="kordonUretimAgaciRequest.birimler[5]"
          />
          <span class="text-danger text-sm" v-show="errors.has('birim')"
            >Doldurulması zorunlu alan.</span
          >
        </div>
      </div>
        <div class="vx-row">
        <div class="vx-col sm:w-2/12 w-full mb-4"><b>3. Efekt İpi</b></div>
        <div class="vx-col sm:w-6/12 w-full mb-4">
          <vx-input-group
            class="mb-base ozel"
            prependClasses="border border-solid border-grey border-r-0"
          >
            <v-select
              label="AD"
              placeholder="İplik Seçiniz"
              :options="iplikler"
              name="1iplik"
              :filterable="true"
              class="w-full"
              v-model="kordonUretimAgaciRequest.bilesenler[6]"
            >
            </v-select>
          </vx-input-group>
          <span class="text-danger text-sm" v-show="errors.has('1iplik')"
            >Seçilmesi zorunlu alan.</span
          >
        </div>
        <div class="vx-col sm:w-4/12 w-full mb-4">
          <vs-input
            class="w-full"
            name="birim"
            @keypress="isNumber($event)"
            placeholder="Birim"
            v-model="kordonUretimAgaciRequest.birimler[6]"
          />
          <span class="text-danger text-sm" v-show="errors.has('birim')"
            >Doldurulması zorunlu alan.</span
          >
        </div>
      </div>
        <div class="vx-row">
        <div class="vx-col sm:w-2/12 w-full mb-4"><b>4. Efekt İpi</b></div>
        <div class="vx-col sm:w-6/12 w-full mb-4">
          <vx-input-group
            class="mb-base ozel"
            prependClasses="border border-solid border-grey border-r-0"
          >
            <v-select
              label="AD"
              placeholder="İplik Seçiniz"
              :options="iplikler"
              name="1iplik"
              :filterable="true"
              class="w-full"
              v-model="kordonUretimAgaciRequest.bilesenler[7]"
            >
            </v-select>
          </vx-input-group>
          <span class="text-danger text-sm" v-show="errors.has('1iplik')"
            >Seçilmesi zorunlu alan.</span
          >
        </div>
        <div class="vx-col sm:w-4/12 w-full mb-4">
          <vs-input
            class="w-full"
            name="birim"
            @keypress="isNumber($event)"
            placeholder="Birim"
            v-model="kordonUretimAgaciRequest.birimler[7]"
          />
          <span class="text-danger text-sm" v-show="errors.has('birim')"
            >Doldurulması zorunlu alan.</span
          >
        </div>
      </div>
    </div>

    <!--ÜRETİM AGACI -->

    <!-- BOSLUK -->
    <div class="vx-col w-full">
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
      <br />
      <br />
      <br />
    </div>
    <!-- BOSLUK -->
  </div>
</template>

<script>
var emitter = require("tiny-emitter/instance");
import vSelect from "vue-select";
export default {
  props: ["url", "comp"],
  components: {
    "v-select": vSelect,
  },
  data() {
    return {
      hangiSatir: null,
      aktifSatir: null,
      kullanimYerleri: ["ZEMİN İPLİĞİ", "CEP İPLİĞİ", "HORTUM İPLİĞİ"],
      bilesenTurleri: ["BOYA", "KİMYASAL"],
      iplikStokKartlari: [],
      boyaKimyasalListesiOrj: [],
      aktifDurum: "create",
      cozguUrunAgaciRequest: {
        KOD: "",
        ANA_URUN_KOD: "",
        ANA_URUN_MIKTAR: 1,
        satirlar: [
          {
            id: new Date().getTime(),
            erpId: "",
            kullanimYeri: null,
            kullanilanIplik: null,
            telSayisi: "",
            olcu: "",
            SAYI_Alanlari: null,
            TEXT_Alanlari: null,
            KOD: "",
            MIKTAR: 0,
          },
        ],
      },
      apretanUrunAgaciRequest: {
        KOD: "",
        ANA_URUN_KOD: "",
        ANA_URUN_MIKTAR: 1,
        satirlar: [
          {
            id: new Date().getTime(),
            erpId: "",
            bilesenTuru: null,
            boyaKimyasal: null,
            olcu: "",
            TURU: "",
            SAYI_Alanlari: null,
            TEXT_Alanlari: null,
            KOD: "",
            MIKTAR: 0,
            ac: true,
            boyaKimyasalListesi: [],
          },
        ],
      },
      uretimAgaciRequest: {
        apre: null,
        cozgu: null,
        apreSarf: "",
        KOD: "",
        ANA_URUN_KOD: "",
        ANA_URUN_MIKTAR: 1,
        iplikler: [
          {
            iplik: null,
            sarf: "",
          },
          {
            iplik: null,
            sarf: "",
          },
          {
            iplik: null,
            sarf: "",
          },
          {
            iplik: null,
            sarf: "",
          },
          {
            iplik: null,
            sarf: "",
          },
          {
            iplik: null,
            sarf: "",
          },
        ],
      },
      cozguler: [],
      apreler: [],
      iplikler: [],
      paketlemeAgaciRequest: {
        adet: "",
        metre: "",
        KOD: "",
        ANA_URUN_KOD: "",
        ANA_URUN_MIKTAR: 1,
        satirlar: [
          {
            id: new Date().getTime(),
            malzemeGrubu: null,
            malzemeler: [],
            malzeme: null,
            birim: "",
            miktar: "",
            yer: "",
          },
        ],
      },
      malzemeGruplari: [],
      malzemeler: [],
      paketkoliler: ["Paket", "Koli"],
      sacakPaketlemeAgaciRequest: {
        KOD: "",
        ANA_URUN_KOD: "",
        ANA_URUN_MIKTAR: 1,
      },
      sacakUretimAgaciRequest: {
        KOD: "",
        ANA_URUN_KOD: "",
        ANA_URUN_MIKTAR: 1,
        bilesenler: [],
        birimler: [],
      },
       kordonUretimAgaciRequest: {
        KOD: "",
        ANA_URUN_KOD: "",
        ANA_URUN_MIKTAR: 1,
        bilesenler: [],
        birimler: [],
      },
    };
  },
  methods: {
    //#region PAKETLEMEAGACI
    uretimGec() {
      emitter.emit("SayfaDegis", 1);
      emitter.emit("HangiSatir", this.hangiSatir);
    },
    async paketlemeAgaciIcinVeriGetir() {
      this.malzemeGruplari = await this.grupGetir("GECOUST", "!GRUP13");
      this.malzemeler = await this.veriGetir(
        "TexStokKartTanimlariYardimciMalzemeListele",
        ""
      );

      var agactakiler = await this.veriGetir(
        "TexStokKartlariUrunAgaciListelePaketleme",
        this.paketlemeAgaciRequest.ANA_URUN_KOD
      );
      var AUK = this.paketlemeAgaciRequest.ANA_URUN_KOD;
      agactakiler = agactakiler.filter((s) => s.TURU.trim() == "PAKET");

      if (agactakiler.length > 0) {
        this.paketlemeAgaciRequest = {
          adet: agactakiler[0].ADET,
          ANA_URUN_KOD: AUK,
          metre: agactakiler[0].METRE,
          KOD: agactakiler[0].ID,
          ANA_URUN_MIKTAR: 1,
          satirlar: [],
        };

        agactakiler.forEach((agactaki) => {
          this.aktifDurum = "update";
          this.paketlemeAgaciRequest.satirlar.push({
            id: agactaki.ERP_KOD,
            malzemeGrubu: this.malzemeGruplari.find(
              (s) => s.KOD == agactaki.TIPI
            ),
            malzemeler: this.malzemeler.filter(
              (s) => s.KTA_MALZEMEGRUBU_KOD == agactaki.TIPI
            ),
            malzeme: this.malzemeler.find((s) => s.KOD == agactaki.KOD),
            birim: this.malzemeler.find((s) => s.KOD == agactaki.KOD).BIRIM_AD,
            miktar: agactaki.OLCU,
            yer: agactaki.YERI,
          });
        });
      }
    },
    paketlemeAgaciSatirEkle() {
      this.paketlemeAgaciRequest.satirlar.push({
        id: new Date().getTime(),
        malzemeGrubu: null,
        malzemeler: [],
        malzeme: null,
        birim: "",
        miktar: "",
        yer: "",
      });
    },
    grubuDegistirdi(secilen) {
      secilen.malzemeler = this.malzemeler.filter(
        (s) => s.KTA_MALZEMEGRUBU_KOD == secilen.malzemeGrubu.KOD
      );
    },
    malzemeDegisti(secilen) {
      secilen.birim = secilen.malzeme.BIRIM_AD;
    },
    paketlemeUrunAgaciSatirSil(index) {
      this.paketlemeAgaciRequest.satirlar.splice(index, 1);
    },
    paketlemeAgaciKaydet() {
      this.$validator.validateAll().then(async (success) => {
        if (!success) {
          return;
        }

        const urunAgaciRequest = {
          veritipi: this.aktifDurum,
          KOD:
            this.aktifDurum == "create" ? "" : this.paketlemeAgaciRequest.KOD,
          ANA_URUN_KOD: this.paketlemeAgaciRequest.ANA_URUN_KOD,
          ANA_URUN_MIKTAR: this.paketlemeAgaciRequest.ANA_URUN_MIKTAR,
          satirlar: [],
          TIP: "PAKET",
        };

        this.paketlemeAgaciRequest.satirlar.forEach((satir) => {
          var yeniSatir = {
            KOD: satir.malzeme.ID,
            MIKTAR: satir.miktar,
            TEXT_Alanlari: ["PAKET", satir.malzemeGrubu.KOD, satir.yer],
            SAYI_Alanlari: [
              this.paketlemeAgaciRequest.adet,
              this.paketlemeAgaciRequest.metre,
            ],
          };

          urunAgaciRequest.satirlar.push(yeniSatir);
        });

        this.urunAgaciMakroCalistir("Paketleme", urunAgaciRequest);
      });
    },
    //#endregion

    //#region URETIMAGACI

    async uretimAgaciIcinVeriGetir() {
      this.cozguler = await this.veriGetir(
        "TexStokKartTanimlariCozguListele",
        ""
      );

      this.apreler = await this.veriGetir(
        "TexStokKartTanimlariApretanListele",
        ""
      );

      this.iplikler = await this.veriGetir(
        "TexStokKartTanimlariIplikListele",
        ""
      );

      var agactakiler = await this.veriGetir(
        "TexStokKartlariUrunAgaciListeleUretim",
        this.uretimAgaciRequest.ANA_URUN_KOD
      );
      var AUK = this.uretimAgaciRequest.ANA_URUN_KOD;
      this.uretimAgaciRequest = {
        apre: null,
        cozgu: null,
        apreSarf: "",
        KOD: "",
        ANA_URUN_KOD: AUK,
        ANA_URUN_MIKTAR: 1,
        iplikler: [
          {
            iplik: null,
            sarf: "",
          },
          {
            iplik: null,
            sarf: "",
          },
          {
            iplik: null,
            sarf: "",
          },
          {
            iplik: null,
            sarf: "",
          },
          {
            iplik: null,
            sarf: "",
          },
          {
            iplik: null,
            sarf: "",
          },
        ],
      };

      agactakiler = agactakiler.filter((s) => s.TURU.trim() == "URETIM");
      if (agactakiler.length > 0) {
        var agactakiApre = agactakiler.find((s) => s.TIPI.trim() == "APRE");
        if (agactakiApre != null) {
          this.uretimAgaciRequest.apre = this.apreler.filter(
            (s) => s.ID == agactakiApre.ERP_KOD
          )[0];
          this.uretimAgaciRequest.apreSarf = agactakiApre.OLCU;
        }

        var agactakiCozgu = agactakiler.find((s) => s.TIPI.trim() == "COZGU");
        if (agactakiCozgu) {
          this.uretimAgaciRequest.cozgu = this.cozguler.filter(
            (s) => s.ID == agactakiCozgu.ERP_KOD
          )[0];
        }
        //this.uretimAgaciRequest.iplikler = [];
        var satirIndex = 1;
        agactakiler
          .filter((s) => s.SIRA != 0)
          .sort((a, b) => a.SIRA - b.SIRA)
          .forEach((agactaki) => {
            this.aktifDurum = "update";
            try {
              this.uretimAgaciRequest.KOD = agactaki.ID;

              if (agactaki.TIPI.trim() == "HORTUM_IPLIGI") {
                console.log("1");
                this.uretimAgaciRequest.iplikler[4] = {
                  iplik: this.iplikler.find((s) => s.ID == agactaki.ERP_KOD),
                  sarf: agactaki.OLCU,
                };
              } else if (agactaki.TIPI.trim() == "CEP_IPLIGI") {
                console.log("2");
                this.uretimAgaciRequest.iplikler[5] = {
                  iplik: this.iplikler.find((s) => s.ID == agactaki.ERP_KOD),
                  sarf: agactaki.OLCU,
                };
              } else if (
                agactaki.TIPI.trim() == "ATKI_IPLIGI" &&
                this.uretimAgaciRequest.iplikler[0].iplik == null
              ) {
                this.uretimAgaciRequest.iplikler[0] = {
                  iplik: this.iplikler.find((s) => s.ID == agactaki.ERP_KOD),
                  sarf: agactaki.OLCU,
                };
                console.log(this.uretimAgaciRequest.iplikler[0]);
              } else if (
                agactaki.TIPI.trim() == "ATKI_IPLIGI" &&
                this.uretimAgaciRequest.iplikler[1].iplik == null
              ) {
                console.log("4");

                this.uretimAgaciRequest.iplikler[1] = {
                  iplik: this.iplikler.find((s) => s.ID == agactaki.ERP_KOD),
                  sarf: agactaki.OLCU,
                };
              } else if (
                agactaki.TIPI.trim() == "ATKI_IPLIGI" &&
                this.uretimAgaciRequest.iplikler[2].iplik == null
              ) {
                console.log("5");

                this.uretimAgaciRequest.iplikler[2] = {
                  iplik: this.iplikler.find((s) => s.ID == agactaki.ERP_KOD),
                  sarf: agactaki.OLCU,
                };
              } else if (
                agactaki.TIPI.trim() == "ATKI_IPLIGI" &&
                this.uretimAgaciRequest.iplikler[3].iplik == null
              ) {
                console.log("6");

                this.uretimAgaciRequest.iplikler[3] = {
                  iplik: this.iplikler.find((s) => s.ID == agactaki.ERP_KOD),
                  sarf: agactaki.OLCU,
                };
              }
            } catch {}
            satirIndex++;
          });
      }

      this.$validator.reset();
    },
    ekstraforUretimAgaciKaydet() {
      this.$validator.validateAll().then(async (success) => {
        if (!success) {
          return;
        }

        const urunAgaciRequest = {
          veritipi: this.aktifDurum,
          KOD: this.aktifDurum == "create" ? "" : this.uretimAgaciRequest.KOD,
          ANA_URUN_KOD: this.uretimAgaciRequest.ANA_URUN_KOD,
          ANA_URUN_MIKTAR: this.uretimAgaciRequest.ANA_URUN_MIKTAR,
          satirlar: [],
          TIP: "URETIM",
        };

        var satirIndex = 1;

        this.uretimAgaciRequest.iplikler.forEach((satir) => {
          console.log();
          try {
            var yeniSatir = {
              KOD: satir.iplik.ID,
              MIKTAR: satir.sarf,
              TEXT_Alanlari: ["URETIM"],
              SAYI_Alanlari: [],
            };
            yeniSatir.SAYI_Alanlari.push(satirIndex);
            if (satirIndex == 5) {
              yeniSatir.TEXT_Alanlari.push("CEP_IPLIGI");
            } else if (satirIndex == 6) {
              yeniSatir.TEXT_Alanlari.push("HORTUM_IPLIGI");
            } else {
              yeniSatir.TEXT_Alanlari.push("ATKI_IPLIGI");
            }
            urunAgaciRequest.satirlar.push(yeniSatir);
          } catch {}
          satirIndex++;
        });
        urunAgaciRequest.satirlar.push({
          KOD: this.uretimAgaciRequest.apre.ID,
          MIKTAR: this.uretimAgaciRequest.apreSarf,
          TEXT_Alanlari: ["URETIM", "APRE"],
          SAYI_Alanlari: [],
        });
        urunAgaciRequest.satirlar.push({
          KOD: this.uretimAgaciRequest.cozgu.ID,
          MIKTAR: 1,
          TEXT_Alanlari: ["URETIM", "COZGU"],
          SAYI_Alanlari: [],
        });

        this.urunAgaciMakroCalistir("Üretim", urunAgaciRequest);
      });
    },
    //#endregion URETIMAGACI

    //#region APRETAN
    async apretanIcinVeriGetir() {
      this.boyaKimyasalListesiOrj = await this.veriGetir(
        "TexStokKartTanimlariBoyaKimyasalListele",
        ""
      );

      var agactakiler = await this.veriGetir(
        "TexStokKartlariUrunAgaciListeleApretan",
        this.apretanUrunAgaciRequest.ANA_URUN_KOD
      );
      this.apretanUrunAgaciRequest.satirlar = [];
      agactakiler.forEach((agactaki) => {
        this.aktifDurum = "update";
        this.apretanUrunAgaciRequest.satirlar.push({
          id: agactaki.ERP_KOD,
          bilesenTuru: agactaki.TURU,
          boyaKimyasal: {
            KOD: agactaki.BOYAKIMYASAL_KOD,
            AD: agactaki.BOYAKIMYASAL_AD,
            ID: agactaki.ERP_KOD,
          },
          olcu: agactaki.OLCU,
        });
        this.turuDegistirdi(agactaki.TURU);
        this.apretanUrunAgaciRequest.KOD = agactaki.ID;
      });
      if (this.apretanUrunAgaciRequest.satirlar.length == 0) {
        this.apretanUrunAgaciSatirEkle();
      }
    },
    apretanUrunAgaciKaydet() {
      this.$validator.validateAll().then(async (success) => {
        if (!success) {
          return;
        }

        const urunAgaciRequest = {
          veritipi: this.aktifDurum,
          KOD:
            this.aktifDurum == "create" ? "" : this.apretanUrunAgaciRequest.KOD,
          ANA_URUN_KOD: this.apretanUrunAgaciRequest.ANA_URUN_KOD,
          ANA_URUN_MIKTAR: this.apretanUrunAgaciRequest.ANA_URUN_MIKTAR,
          satirlar: [],
          TIP: "APRETAN",
        };

        this.apretanUrunAgaciRequest.satirlar.forEach((satir) => {
          var yeniSatir = {
            KOD: satir.boyaKimyasal.ID,
            MIKTAR: satir.olcu,
            TEXT_Alanlari: [],
            SAYI_Alanlari: [],
          };
          yeniSatir.TEXT_Alanlari.push(satir.TURU);
          urunAgaciRequest.satirlar.push(yeniSatir);
        });
        this.urunAgaciMakroCalistir("Apretan", urunAgaciRequest);
      });
    },
    apretanUrunAgaciSatirEkle() {
      this.apretanUrunAgaciRequest.satirlar.push({
        id: new Date().getTime(),
        erpId: "",
        bilesenTuru: null,
        boyaKimyasal: null,
        olcu: "",
        SAYI_Alanlari: null,
        TEXT_Alanlari: null,
        KOD: "",
        MIKTAR: 0,
        ac: true,
        boyaKimyasalListesi: [],
      });
    },
    apretanUrunAgaciSatirSil(index) {
      this.apretanUrunAgaciRequest.satirlar.splice(index, 1);
    },
    turuDegistirdi(secilen) {
      this.apretanUrunAgaciRequest.satirlar.forEach((satir) => {
        if (satir.bilesenTuru == null || satir.bilesenTuru == "") {
          satir.ac = true;
        } else {
          if (satir.bilesenTuru == "KİMYASAL") {
            satir.boyaKimyasalListesi = this.boyaKimyasalListesiOrj.filter(
              (s) => s.KTA_TURU == "KİMYASAL"
            );
            satir.TURU = "KİMYASAL";
          } else if (satir.bilesenTuru == "BOYA") {
            satir.boyaKimyasalListesi = this.boyaKimyasalListesiOrj.filter(
              (s) => s.KTA_TURU == "BOYA"
            );
            satir.TURU = "BOYA";
          }
          satir.ac = false;
        }
      });
    },

    //#endregion COZGU

    //#region COZGU
    async cozguIcinVeriGetir() {
      this.iplikStokKartlari = await this.veriGetir(
        "TexStokKartTanimlariIplikListele",
        ""
      );

      var agactakiler = await this.veriGetir(
        "TexStokKartlariUrunAgaciListeleCozgu",
        this.cozguUrunAgaciRequest.ANA_URUN_KOD
      );

      this.cozguUrunAgaciRequest.satirlar = [];

      agactakiler.forEach((agactaki) => {
        this.aktifDurum = "update";
        this.cozguUrunAgaciRequest.satirlar.push({
          id: agactaki.ERP_KOD,
          kullanimYeri: agactaki.KULLANIM_YERI,
          kullanilanIplik: {
            KOD: agactaki.IPLIK_KOD,
            AD: agactaki.IPLIK_AD,
            ID: agactaki.ERP_KOD,
          },
          telSayisi: agactaki.TEL_SAYISI,
          olcu: agactaki.OLCU,
        });
        this.cozguUrunAgaciRequest.KOD = agactaki.ID;
      });

      if (this.cozguUrunAgaciRequest.satirlar.length == 0) {
        this.cozguUrunAgaciRequest.satirlar.push({
          id: new Date().getTime(),
          erpId: "",
          kullanimYeri: null,
          kullanilanIplik: null,
          telSayisi: "",
          olcu: "",
          SAYI_Alanlari: null,
          TEXT_Alanlari: null,
          KOD: "",
          MIKTAR: 0,
        });
      }
    },
    cozguUrunAgaciKaydet() {
      this.$validator.validateAll().then(async (success) => {
        if (!success) {
          return;
        }

        const urunAgaciRequest = {
          veritipi: this.aktifDurum,
          KOD:
            this.aktifDurum == "create" ? "" : this.cozguUrunAgaciRequest.KOD,
          ANA_URUN_KOD: this.cozguUrunAgaciRequest.ANA_URUN_KOD,
          ANA_URUN_MIKTAR: this.cozguUrunAgaciRequest.ANA_URUN_MIKTAR,
          satirlar: [],
          TIP: "COZGU",
        };

        this.cozguUrunAgaciRequest.satirlar.forEach((satir) => {
          var yeniSatir = {
            KOD: satir.kullanilanIplik.ID,
            MIKTAR: satir.olcu,
            TEXT_Alanlari: [],
            SAYI_Alanlari: [],
          };
          yeniSatir.TEXT_Alanlari.push(satir.kullanimYeri);
          yeniSatir.SAYI_Alanlari.push(satir.telSayisi);
          urunAgaciRequest.satirlar.push(yeniSatir);
        });

        this.urunAgaciMakroCalistir("Çözgü", urunAgaciRequest);
      });
    },
    cozguUrunAgaciSatirEkle() {
      this.cozguUrunAgaciRequest.satirlar.push({
        id: new Date().getTime(),
        kullanimYeri: null,
        kullanilanIplik: null,
        telSayisi: "",
        olcu: "",
      });
    },
    cozguUrunAgaciSatirSil(index) {
      this.cozguUrunAgaciRequest.satirlar.splice(index, 1);
    },
    //#endregion COZGU

    //#region SACAK Paketleme
    async sacakUretimAgaciIcinVeriGetir() {
      this.iplikler = await this.veriGetir(
        "TexStokKartTanimlariIplikListele",
        ""
      );

      var agactakiler = await this.veriGetir(
        "TexStokKartlariUrunAgaciListeleUretim",
        this.sacakUretimAgaciRequest.ANA_URUN_KOD
      );

      console.log(agactakiler);
      var AUK = this.sacakUretimAgaciRequest.ANA_URUN_KOD;

      this.sacakUretimAgaciRequest = {
        bilesenler: [],
        birimler: [],
        KOD: "",
        ANA_URUN_KOD: AUK,
        ANA_URUN_MIKTAR: 1,
      };

      agactakiler = agactakiler.filter((s) => s.TURU.trim() == "URETIM");
      if (agactakiler.length > 0) {
        var satirIndex = 0;
        agactakiler
          .filter((s) => s.SIRA != 0)
          .sort((a, b) => a.SIRA - b.SIRA)
          .forEach((agactaki) => {
            this.aktifDurum = "update";
            try {
              this.sacakUretimAgaciRequest.KOD = agactaki.ID;
              this.sacakUretimAgaciRequest.bilesenler.push(
                this.iplikler.find((s) => s.ID == agactaki.ERP_KOD)
              );
              this.sacakUretimAgaciRequest.birimler.push(agactaki.OLCU);
            } catch {}
            satirIndex++;
          });
      }
    },
    sacakUretimAgaciKaydet() {
      this.$validator.validateAll().then(async (success) => {
        if (!success) {
          return;
        }

        const urunAgaciRequest = {
          veritipi: this.aktifDurum,
          KOD:
            this.aktifDurum == "create" ? "" : this.sacakUretimAgaciRequest.KOD,
          ANA_URUN_KOD: this.sacakUretimAgaciRequest.ANA_URUN_KOD,
          ANA_URUN_MIKTAR: this.sacakUretimAgaciRequest.ANA_URUN_MIKTAR,
          satirlar: [],
          TIP: "URETIM",
        };

        var satirIndex = 0;
        this.sacakUretimAgaciRequest.bilesenler.forEach((satir) => {
          try {
            var yeniSatir = {
              KOD: satir.ID,
              MIKTAR: this.sacakUretimAgaciRequest.birimler[satirIndex],
              TEXT_Alanlari: ["URETIM"],
              SAYI_Alanlari: [],
            };
            yeniSatir.SAYI_Alanlari.push(satirIndex + 1);
            urunAgaciRequest.satirlar.push(yeniSatir);
          } catch {}
          satirIndex++;
        });

        this.urunAgaciMakroCalistir("Saçak Üretim", urunAgaciRequest);
      });
    },
    //#endregion
//#region Kordon Üretime
    async kordonUretimAgaciIcinVeriGetir() {
      this.iplikler = await this.veriGetir(
        "TexStokKartTanimlariIplikListele",
        ""
      );

      var agactakiler = await this.veriGetir(
        "TexStokKartlariUrunAgaciListeleUretim",
        this.kordonUretimAgaciRequest.ANA_URUN_KOD
      );

      console.log(agactakiler);
      var AUK = this.kordonUretimAgaciRequest.ANA_URUN_KOD;

      this.kordonUretimAgaciRequest = {
        bilesenler: [],
        birimler: [],
        KOD: "",
        ANA_URUN_KOD: AUK,
        ANA_URUN_MIKTAR: 1,
      };

      agactakiler = agactakiler.filter((s) => s.TURU.trim() == "URETIM");
      if (agactakiler.length > 0) {
        var satirIndex = 0;
        agactakiler
          .filter((s) => s.SIRA != 0)
          .sort((a, b) => a.SIRA - b.SIRA)
          .forEach((agactaki) => {
            this.aktifDurum = "update";
            try {
              this.kordonUretimAgaciRequest.KOD = agactaki.ID;
              this.kordonUretimAgaciRequest.bilesenler.push(
                this.iplikler.find((s) => s.ID == agactaki.ERP_KOD)
              );
              this.kordonUretimAgaciRequest.birimler.push(agactaki.OLCU);
            } catch {}
            satirIndex++;
          });
      }
    },
    kordonUretimAgaciKaydet() {
      this.$validator.validateAll().then(async (success) => {
        if (!success) {
          return;
        }

        const urunAgaciRequest = {
          veritipi: this.aktifDurum,
          KOD:
            this.aktifDurum == "create" ? "" : this.kordonUretimAgaciRequest.KOD,
          ANA_URUN_KOD: this.kordonUretimAgaciRequest.ANA_URUN_KOD,
          ANA_URUN_MIKTAR: this.kordonUretimAgaciRequest.ANA_URUN_MIKTAR,
          satirlar: [],
          TIP: "URETIM",
        };

        var satirIndex = 0;
        this.kordonUretimAgaciRequest.bilesenler.forEach((satir) => {
          try {
            var yeniSatir = {
              KOD: satir.ID,
              MIKTAR: this.kordonUretimAgaciRequest.birimler[satirIndex],
              TEXT_Alanlari: ["URETIM"],
              SAYI_Alanlari: [],
            };
            yeniSatir.SAYI_Alanlari.push(satirIndex + 1);
            urunAgaciRequest.satirlar.push(yeniSatir);
          } catch {}
          satirIndex++;
        });

        this.urunAgaciMakroCalistir("Kordon Üretim", urunAgaciRequest);
      });
    },
    //#endregion
    //#region SACAK PAKETLEME
    async sacakPaketlemeAgaciIcinVeriGetir() {
      this.malzemeGruplari = await this.grupGetir("GECOUST", "!GRUP13");
      this.malzemeler = await this.veriGetir(
        "TexStokKartTanimlariYardimciMalzemeListele",
        ""
      );
    },
    //#endregion

    //#region GENEL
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
    async veriGetir(key, parametre) {
      const kosullar = {
        metin1: parametre,
        queryKey: key,
      };
      var sonuc = await this.$http.post(
        "v1/Dynamic/GetQueryReplaceData",
        kosullar
      );
      return JSON.parse(sonuc.data.data.dataJson);
    },
    satirEkle() {
      if (this.comp.key == "TexStokKartiUrunAgaciTanimlariCozgu") {
        this.cozguUrunAgaciSatirEkle();
      } else if (this.comp.key == "TexStokKartiUrunAgaciTanimlariApretan") {
        this.apretanUrunAgaciSatirEkle();
      } else if (
        this.comp.key == "TexStokKartiUrunAgaciTanimlariEkstratorPaketleme"
      ) {
        this.paketlemeAgaciSatirEkle();
      } else if (
        this.comp.key == "TexStokKartiUrunAgaciTanimlariSacakPaketleme"
      ) {
        this.paketlemeAgaciSatirEkle();
      }else if (
        this.comp.key == "TexStokKartiUrunAgaciTanimlariKordonPaketleme"
      ) {
        this.paketlemeAgaciSatirEkle();
      }
    },
    satirSil(index) {
      if (this.comp.key == "TexStokKartiUrunAgaciTanimlariCozgu") {
        this.cozguUrunAgaciSatirSil(index);
      } else if (this.comp.key == "TexStokKartiUrunAgaciTanimlariApretan") {
        this.apretanUrunAgaciSatirSil(index);
      } else if (
        this.comp.key == "TexStokKartiUrunAgaciTanimlariEkstratorPaketleme"
      ) {
        this.paketlemeUrunAgaciSatirSil(index);
      } else if (
        this.comp.key == "TexStokKartiUrunAgaciTanimlariSacakPaketleme"
      ) {
        this.paketlemeUrunAgaciSatirSil(index);
      }
      else if (
        this.comp.key == "TexStokKartiUrunAgaciTanimlariKordonPaketleme"
      ) {
        this.paketlemeUrunAgaciSatirSil(index);
      }
    },
    agaciKaydet() {
      if (this.comp.key == "TexStokKartiUrunAgaciTanimlariCozgu") {
        this.cozguUrunAgaciKaydet();
      }
      if (this.comp.key == "TexStokKartiUrunAgaciTanimlariApretan") {
        this.apretanUrunAgaciKaydet();
      } else if (
        this.comp.key == "TexStokKartiUrunAgaciTanimlariEkstratorUretim"
      ) {
        this.ekstraforUretimAgaciKaydet();
      } else if (
        this.comp.key == "TexStokKartiUrunAgaciTanimlariEkstratorPaketleme"
      ) {
        this.paketlemeAgaciKaydet();
      } else if (this.comp.key == "TexStokKartiUrunAgaciTanimlariSacakUretim") {
        this.sacakUretimAgaciKaydet();
      } else if (this.comp.key == "TexStokKartiUrunAgaciTanimlariKordonUretim") {
        this.kordonUretimAgaciKaydet();
      }else if (
        this.comp.key == "TexStokKartiUrunAgaciTanimlariSacakPaketleme"
      ) {
        this.paketlemeAgaciKaydet();
      }
else if (
        this.comp.key == "TexStokKartiUrunAgaciTanimlariKordonPaketleme"
      ) {
        this.paketlemeAgaciKaydet();
      }
      console.log(this.comp.key);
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
    paketlemeGec() {
      emitter.emit("SayfaDegis", 2);
      emitter.emit("HangiSatir", this.hangiSatir);
    },
    async initPage() {
      const self = this;
      emitter.on("HangiSatir", async function (satir) {
        self.hangiSatir = satir;
        self.aktifSatir = satir;
        self.aktifDurum = "create";
        console.clear();
        console.log(satir);
        self.$vs.loading();
        if (self.comp.key == "TexStokKartiUrunAgaciTanimlariCozgu") {
          self.cozguUrunAgaciRequest.ANA_URUN_KOD = satir.ID;
          await self.cozguIcinVeriGetir();
        } else if (self.comp.key == "TexStokKartiUrunAgaciTanimlariApretan") {
          self.apretanUrunAgaciRequest.ANA_URUN_KOD = satir.ID;
          await self.apretanIcinVeriGetir();
        } else if (
          self.comp.key == "TexStokKartiUrunAgaciTanimlariEkstratorUretim"
        ) {
          self.uretimAgaciRequest.ANA_URUN_KOD = satir.ID;
          await self.uretimAgaciIcinVeriGetir();
        } else if (
          self.comp.key == "TexStokKartiUrunAgaciTanimlariEkstratorPaketleme"
        ) {
          self.paketlemeAgaciRequest.ANA_URUN_KOD = satir.ID;
          await self.paketlemeAgaciIcinVeriGetir();
        } else if (
          self.comp.key == "TexStokKartiUrunAgaciTanimlariSacakUretim"
        ) {
          self.sacakUretimAgaciRequest.ANA_URUN_KOD = satir.ID;
          await self.sacakUretimAgaciIcinVeriGetir();
        } 
        else if (
          self.comp.key == "TexStokKartiUrunAgaciTanimlariKordonUretim"
        ) {
          self.kordonUretimAgaciRequest.ANA_URUN_KOD = satir.ID;
          await self.kordonUretimAgaciIcinVeriGetir();
        }
        else if (
          self.comp.key == "TexStokKartiUrunAgaciTanimlariSacakPaketleme"
        ) {
          self.paketlemeAgaciRequest.ANA_URUN_KOD = satir.ID;
          await self.paketlemeAgaciIcinVeriGetir();
        }
         else if (
          self.comp.key == "TexStokKartiUrunAgaciTanimlariKordonPaketleme"
        ) {
          self.paketlemeAgaciRequest.ANA_URUN_KOD = satir.ID;
          await self.paketlemeAgaciIcinVeriGetir();
        }
        self.$vs.loading.close();
      });
    },
    async urunAgaciMakroCalistir(message, reqData) {
      var request = {
        FunctionName: "DinamikAgacOlustur",
        MacroName: "D7KSUP010",
        JsonParams: JSON.stringify(reqData),
      };
      this.$vs.loading();
      var sonuc = await this.$http.post("Com/MacroRunnerWithAuth", request);

      if (sonuc.data.succeeded == true) {
        this.showToast(true, message + " ürün ağacı başarıyla tanımlanmıştır.");
      } else {
        this.showToast(
          false,
          message + " ürün ağacı tanımlaması başarısız oldu."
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
    //#endregion GENEL
  },
  async created() {
    await this.initPage();
  },
};
</script>

<style>
.vs__selected-options {
  flex-wrap: nowrap !important;
  white-space: nowrap;
}
.vs__dropdown-menu {
  z-index: 10030 !important;
}
#vs4__listbox {
  z-index: 10030 !important;
}
.dropdown-menu {
  z-index: 10030 !important;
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
