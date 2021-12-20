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
        <div class="vx-row">
          <div class="vx-col sm:w-1/3 w-full mb-3">
            <vs-input
              v-validate="'required'"
              disabled
              class="w-full"
              name="urunKodu"
              label="Ürün Kodu"
              placeholder="Ürün Kodu"
              v-model="iplikIcinUrunKodu"
            />
            <span class="text-danger text-sm" v-show="errors.has('urunKodu')"
              >Doldurması zorunlu alan.</span
            >
          </div>
          <div class="vx-col sm:w-1/3 w-full mb-3">
            <vs-input
              disabled
              label="Ürün Adı"
              class="w-full"
              placeholder="Ürün Tanımı"
              v-model="iplikRequestData.urunAdi"
            />
          </div>
          <div class="vx-col sm:w-1/3 w-full mb-3">
            <label for="" class="vs-select--label">Birimler</label>
            <vx-input-group
              class="mb-base"
              prependClasses="border border-solid border-grey border-r-0"
            >
              <v-select
                label="AD"
                placeholder="Birim Seçiniz"
                :options="birimler"
                :filterable="false"
                class="w-full"
                v-model="iplikRequestData.birim"
              >
              </v-select>
              <template slot="prepend">
                <div class="prepend-text">
                  <a
                    href="#"
                    @click="popupAc('Birimler', 'GECOUST', '!GRUP04', birimler)"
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
            <label for="" class="vs-select--label">İplik Numaraları</label>
            <vx-input-group
              class="mb-base"
              prependClasses="border border-solid border-grey border-r-0"
            >
              <v-select
                label="AD"
                placeholder="İplik Numarası Seçiniz"
                :options="iplikNumaralari"
                :filterable="false"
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
          </div>
          <div class="vx-col sm:w-1/6 w-full mb-6">
            <!-- Buradaki validasyonlar örnek amaçlı bırakılmıştır. -->
            <vs-input
              description-text="Zorunlu alan"
              v-validate="'numeric'"
              label="Flaman Sayısı"
              name="numeric"
              class="w-full"
              placeholder="Sayı Giriniz"
              v-model="iplikRequestData.FLAMANSAYI"
            />
            <span class="text-danger text-sm" v-show="errors.has('numeric')"
              >Bu alan sadece rakam kabul eder.</span
            >
          </div>
          <div class="vx-col sm:w-1/6 w-full mb-6">
            <label for="" class="vs-select--label">Tur Sayıları</label>
            <vx-input-group
              class="mb-base"
              prependClasses="border border-solid border-grey border-r-0"
            >
              <v-select
                label="AD"
                placeholder="Tur Sayısı Seçiniz"
                :options="turSayilari"
                :filterable="false"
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
          </div>
          <div class="vx-col sm:w-1/6 w-full mb-6">
            <label for="" class="vs-select--label">Puntalar</label>
            <vx-input-group
              class="mb-base"
              prependClasses="border border-solid border-grey border-r-0"
            >
              <v-select
                label="AD"
                placeholder="Punta Seçiniz"
                :options="puntalar"
                :filterable="false"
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
          </div>
          <div class="vx-col sm:w-1/6 w-full mb-6">
            <label for="" class="vs-select--label">Çekim Şekilleri</label>
            <vx-input-group
              class="mb-base"
              prependClasses="border border-solid border-grey border-r-0"
            >
              <v-select
                label="AD"
                placeholder="Çekim Şekli Seçiniz"
                :options="cekimSekilleri"
                :filterable="false"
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
          </div>
          <div class="vx-col sm:w-1/6 w-full mb-6">
            <label for="" class="vs-select--label">Kompozisyonlar</label>
            <vx-input-group
              class="mb-base"
              prependClasses="border border-solid border-grey border-r-0"
            >
              <v-select
                label="AD"
                placeholder="Kompozisyon Seçiniz"
                :options="kompozisyonlar"
                :filterable="false"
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
          </div>
        </div>
        <div class="vx-row">
          <div class="vx-col sm:w-1/3 w-full mb-3">
            <label for="" class="vs-select--label">Parlaklıklar</label>
            <vx-input-group
              class="mb-base"
              prependClasses="border border-solid border-grey border-r-0"
            >
              <v-select
                label="AD"
                placeholder="Parlaklık Seçiniz"
                :options="parlakliklar"
                :filterable="false"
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
                :filterable="false"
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
          </div>
          <div class="vx-col sm:w-1/3 w-full mb-3" style="margin-top: 20px">
            <div class="vx-col w-full">
              <div style="float: right">
                <vs-button class="mr-3 mb-2" @click="iplikKaydet"
                  >Kaydet</vs-button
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
        <DxToast
          style="z-index: 999"
          :visible="isVisible"
          :message="message"
          :type="type"
        />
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
        <div class="vx-row">
          <div class="vx-col sm:w-1/3 w-full mb-3">
            <vs-input
              v-validate="'required'"
              disabled
              class="w-full"
              name="cozguKodu"
              label="Çözgü Kodu"
              placeholder="Çözgü Kodu"
              v-model="cozguIcinUrunKodu"
            />
            <span class="text-danger text-sm" v-show="errors.has('cozguKodu')"
              >Doldurması zorunlu alan.</span
            >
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
            <vs-input
              label="Ürün Desen Kodu"
              class="w-full"
              placeholder="Ürün Desen Kodu"
              v-model="cozguRequestData.DESEN"
            />
          </div>
          <div class="vx-col sm:w-1/3 w-full mb-3">
            <label for="" class="vs-select--label">Birimler</label>
            <vx-input-group
              class="mb-base"
              prependClasses="border border-solid border-grey border-r-0"
            >
              <v-select
                label="AD"
                placeholder="Birim Seçiniz"
                :options="birimler"
                :filterable="false"
                class="w-full"
                v-model="cozguRequestData.birim"
              >
              </v-select>
              <template slot="prepend">
                <div class="prepend-text">
                  <a
                    href="#"
                    @click="popupAc('Birimler', 'GECOUST', '!GRUP04', birimler)"
                    class="flex items-center text-sm"
                  >
                    <feather-icon icon="EditIcon" svgClasses="w-5 h-5" />
                  </a>
                </div>
              </template>
            </vx-input-group>
          </div>
          <div class="vx-col sm:w-1/3 w-full mb-3" style="margin-top: 20px">
            <div class="vx-col w-full">
              <div style="float: right">
                <vs-button class="mr-3 mb-2" @click="cozguKaydet"
                  >Kaydet</vs-button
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
        <div class="vx-row"></div>
        <div class="vx-row"></div>
        <DxToast
          style="z-index: 999"
          :visible="isVisible"
          :message="message"
          :type="type"
        />
      </vs-popup>
    </div>
    <!-- COZGU OZEL POPUP -->

    <!-- GENEL KULLANIM İÇİN GRİD -->
    <DxDataGrid
      :data-source="dataSource"
      style="width: 100%; padding: 5px"
      :word-wrap-enabled="true"
      :columns="columns"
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
        <div class="vx-row" style="margin: auto">
          <vs-button
            radius
            style="margin: auto"
            size="small"
            color="warning"
            @click="satirYukle(data.data)"
            type="filled"
            icon-pack="feather"
            icon="icon-edit"
          ></vs-button>
          <vs-button
            radius
            size="small"
            style="margin: auto"
            color="danger"
            @click="satirSil(data.data)"
            type="filled"
            icon-pack="feather"
            icon="icon-trash"
          ></vs-button>
        </div>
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
import { exportDataGrid } from "devextreme/excel_exporter";
import vSelect from "vue-select";
import GrupPopup from "../grupPopup.vue";

export default {
  props: ["url", "comp"],
  components: {
    "v-select": vSelect,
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
      aktifDurum: "create",
      iplikEditPopup: false,
      cozguEditPopup: false,
      birimler: [],
      iplikNumaralari: [],
      turSayilari: [],
      puntalar: [],
      cekimSekilleri: [],
      kompozisyonlar: [],
      parlakliklar: [],
      renkler: [],
      dataSource: null,
      columns: null,
      pageSizes: [10, 25, 50, 100, 500],
      aktifPopupBaslik: "",
      aktifPopupTablo: "",
      aktifPopupEvrakNo: "",
      aktifPopupVeriler: [],
      aktifPopupAc: false,
      isVisible: false,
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
        BIRIM: null,
      },
    };
  },
  computed: {
    cozguIcinUrunKodu() {
      return "a";
    },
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
  },
  methods: {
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
        FLAMANSAYI: "",
        urunKodu: "",
        urunAdi: "",
      };
    },
    async iplikListele() {
      const kosullar = {
        metin1: "",
        queryKey: "TexStokKartTanimlariIplikListele",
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

      await this.gridAyarGetir(this.comp.key);
    },
    async iplikKaydet() {
      this.iplikRequestData.urunKodu = this.iplikIcinUrunKodu;

      const stokKartiRequest = {
        KOD: this.aktifDurum == "create" ? "" : this.iplikRequestData.ID,
        veritipi: this.aktifDurum,
        STOK_KODU: this.iplikRequestData.urunKodu,
        STOK_ADI: this.iplikRequestData.urunAdi,
        IUNITKOD: this.bosMuKod(this.iplikRequestData.birim).KOD,
        KART_TIPI: "IPLIK",
        KTA_Listesi: [],
        TEXT_Alanlari: [],
        SAYI_Alanlari: [],
      };
      stokKartiRequest.TEXT_Alanlari.push("Yazı Alanı 1");
      stokKartiRequest.TEXT_Alanlari.push("Yazı Alanı 2");
      stokKartiRequest.TEXT_Alanlari.push("Yazı Alanı 3");

      stokKartiRequest.SAYI_Alanlari.push(1);
      stokKartiRequest.SAYI_Alanlari.push(2);
      stokKartiRequest.SAYI_Alanlari.push(3);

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
    cozguRequestTemizle() {
      this.iplikRequestData = {
        birim: null,
        IPLIKNO: null,
        TURSAYI: null,
        PUNTA: null,
        CEKIMSEKLI: null,
        KOMP: null,
        PARLAKLIK: null,
        RENK: null,
        FLAMANSAYI: "",
        urunKodu: "",
        urunAdi: "",
      };
    },
    async cozguListele() {
      const kosullar = {
        metin1: "",
        queryKey: "TexStokKartTanimlariIplikListele",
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

      await this.gridAyarGetir(this.comp.key);
    },
    async cozguKaydet() {
      // const stokKartiRequest = {
      //   KOD: this.aktifDurum == "create" ? "" : this.cozguRequestData.ID,
      //   veritipi: this.aktifDurum,
      //   STOK_KODU: this.cozguRequestData.AD,
      //   STOK_ADI: this.cozguRequestData.AD,
      //   IUNITKOD: this.bosMuKod(this.cozguRequestData.birim).KOD,
      //   KART_TIPI: "COZGU",
      //   MIN_STOK:"15",
      //   MIN_TEDARIK:"1",
      //   TEDARIK_SURE:"10",
      //   KTA_Listesi: [],
      //   TEXT_Alanlari: [],
      //   SAYI_Alanlari: [],
      // };
      const stokKartiRequest = {
        KOD: this.aktifDurum == "create" ? "" : this.cozguRequestData.ID,
        veritipi: this.aktifDurum,
        STOK_KODU: this.cozguRequestData.AD,
        STOK_ADI: this.cozguRequestData.AD,
        IUNITKOD: this.bosMuKod(this.cozguRequestData.birim).KOD,
        KART_TIPI: "COZGU",
        MIN_STOK: null,
        MIN_TEDARIK: null,
        TEDARIK_SURE: null,
        KTA_Listesi: [],
        TEXT_Alanlari: null,
        SAYI_Alanlari: null,
      };

      if (this.iplikRequestData.DESEN != null) {
        stokKartiRequest.KTA_Listesi.push({
          Key: "COZGUDESEN",
          Value: this.iplikRequestData.DESEN,
        });
      }
      await this.stokKartiKaydet(stokKartiRequest, "Çözgü");
      await this.iplikListele();
    },
    cozguYukle(satir) {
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
    //#region GENEL KODLAR
    async initPage() {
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
        this.birimler = await this.grupGetir("GECOUST", "STUNIT");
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
    async ekle() {
      this.aktifDurum = "create";
      this.iplikRequestTemizle();
      if (this.comp.key == "TexStokKartTanimlariIplik") {
        this.iplikEditPopup = true;
      } else if (this.comp.key == "TexStokKartTanimlariCozgu") {
        this.cozguEditPopup = true;
      }
    },
    async listele() {
      this.$vs.loading();
      if (this.comp.key == "TexStokKartTanimlariIplik") {
        await this.iplikListele();
      } else if (this.comp.key == "TexStokKartTanimlariCozgu") {
        await this.cozguListele();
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
          this.iplikNumaralari = verileri;
        } else if (kosulu == "!GRUP06") {
          this.turSayilari = verileri;
        } else if (kosulu == "!GRUP07") {
          this.puntalar = verileri;
        } else if (kosulu == "!GRUP08") {
          this.cekimSekilleri = verileri;
        } else if (kosulu == "!GRUP09") {
          this.kompozisyonlar = verileri;
        } else if (kosulu == "!GRUP10") {
          this.parlakliklar = verileri;
        } else if (kosulu == "!GRUP04") {
          this.renkler = verileri;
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
        DocNo: satir.KOD.trim(),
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
        this.cozguYukle();
      }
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
        this.showToast(true, message + " Oluşturuldu.");
      } else {
        this.showToast(false, message + " Oluşturulamadı.");
      }
      this.$vs.loading.close();
    },
    showToast(tip, message) {
      this.type = tip ? "success" : "error";
      this.message = message;
      this.isVisible = true;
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
</style>