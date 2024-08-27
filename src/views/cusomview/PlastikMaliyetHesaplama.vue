<template>
  <div>
    <div class="vx-row mb-2">
      <div class="vx-col w-full lg:w-2/12">
        <vs-button
          color="warning"
          class="w-full"
          style="float: right !important"
          @click="hammaddeGetir()"
        >Hammadde Ekle</vs-button>
      </div>
      <div class="vx-col w-full lg:w-2/12"></div>
      <div class="vx-col w-full lg:w-2/12"></div>
      <div class="vx-col w-full lg:w-2/12"></div>
      <div class="vx-col w-full lg:w-2/12">
        <vs-button
          color="danger"
          class="w-full"
          style="float: right !important"
          @click="KayitliEvraklariGetir()"
        >Kayıtlı Hesaplar</vs-button>
      </div>
      <div class="vx-col w-full lg:w-2/12">
        <vs-button
          color="success"
          class="w-full"
          style="float: right !important"
          @click="hesapKaydet()"
        >Hesabı Kaydet</vs-button>
      </div>
    </div>
    <hr />
    <div class="vx-row mt-2">
      <div class="vx-col w-full lg:w-2/12">
        <div class="vx-row">
          <div class="vx-col w-full">
            <vs-select class="w-full" autocomplete label="Hammadde" v-model="maliyet.hammadde">
              <vs-select-item
                :key="index"
                :value="item.HAMMADDE"
                :text="item.HAMMADDE"
                v-for="(item, index) in hammaddeler"
              />
            </vs-select>
          </div>
        </div>
        <div class="vx-row mt-2">
          <div class="vx-col w-full">
            <vs-input
              class="w-full"
              type="number"
              disabled
              v-model="kdvOrani"
              style="color:black"
              label="KDV Oranı (%)"
            ></vs-input>
          </div>
        </div>
        <div class="vx-row mt-2">
          <div class="vx-col w-full">
            <vs-input
              class="w-full"
              disabled
              v-model="hammaddeFiyatKdvli"
              style="color:black"
              label="Hammadde Fiyatı KDV'li (USD)"
            ></vs-input>
          </div>
        </div>
        <div class="vx-row mt-2">
          <div class="vx-col w-full">
            <vs-input
              class="w-full"
              disabled
              v-model="hammaddeFiyatKdvsiz"
              style="color:black"
              label="Hammadde Fiyatı KDV'siz (USD)"
            ></vs-input>
          </div>
        </div>
      </div>
      <div class="vx-col w-full lg:w-8/12">
        <div class="vx-row mb-2">
          <div class="vx-col w-full lg:w-4/12">
            <div class="vx-row">
              <div class="vx-col w-full" style="text-align:center">
                <label>
                  <b>Giriş Alanları</b>
                </label>
                <hr />
              </div>
            </div>
            <div class="vx-row mt-2">
              <div class="vx-col w-full">
                <vs-input
                  class="w-full"
                  type="number"
                  v-model="tanimlar.kalipGozSayisi"
                  style="color:red"
                  label="Kalıp Göz Sayısı"
                ></vs-input>
              </div>
            </div>
            <div class="vx-row mt-2">
              <div class="vx-col w-full">
                <vs-input
                  class="w-full"
                  type="number"
                  v-model="tanimlar.makineGunlukUcret"
                  style="color:red"
                  label="Makine Günlük Ücreti (TL)"
                ></vs-input>
              </div>
            </div>
            <div class="vx-row mt-2">
              <div class="vx-col w-full">
                <vs-input
                  class="w-full"
                  type="number"
                  v-model="tanimlar.cevrimSaniye"
                  style="color:red"
                  label="Çevrim Süresi (sn)"
                ></vs-input>
              </div>
            </div>
            <div class="vx-row mt-2">
              <div class="vx-col w-full">
                <vs-input
                  class="w-full"
                  type="number"
                  v-model="tanimlar.birimGramaj"
                  style="color:red"
                  label="Birim Gramaj (gr)"
                ></vs-input>
              </div>
            </div>
            <div class="vx-row mt-2">
              <div class="vx-col w-full">
                <vs-input
                  class="w-full"
                  type="number"
                  v-model="tanimlar.boyaFiyati"
                  style="color:red"
                  label="Boya Fiyatı (TL)"
                ></vs-input>
              </div>
            </div>
          </div>
          <div class="vx-col w-full lg:w-4/12">
            <div class="vx-row">
              <div class="vx-col w-full" style="text-align:center">
                <label>
                  <b>Ara Hesaplar</b>
                </label>
                <hr />
              </div>
            </div>
            <div class="vx-row mt-2">
              <div class="vx-col w-full">
                <vs-input
                  class="w-full"
                  v-model="gunlukKapasite"
                  disabled
                  style="color:black"
                  label="Günlük Kapasite (TL)"
                ></vs-input>
              </div>
            </div>
            <div class="vx-row mt-2">
              <div class="vx-col w-full">
                <vs-input
                  class="w-full"
                  v-model="hammaddeGramajFiyati"
                  disabled
                  style="color:black"
                  label="Hammadde Gramaj Fiyatı (TL)"
                ></vs-input>
              </div>
            </div>
            <div class="vx-row mt-2">
              <div class="vx-col w-full">
                <vs-input
                  class="w-full"
                  v-model="baskiUcreti"
                  disabled
                  style="color:black"
                  label="Baskı Ücreti (TL)"
                ></vs-input>
              </div>
            </div>
            <div class="vx-row mt-2">
              <div class="vx-col w-full">
                <vs-input
                  class="w-full"
                  v-model="urunHammaddeMaliyeti"
                  disabled
                  style="color:black"
                  label="Ürün Hammadde Maliyeti (TL)"
                ></vs-input>
              </div>
            </div>
            <div class="vx-row mt-2">
              <div class="vx-col w-full">
                <vs-input
                  class="w-full"
                  v-model="urunBasinaBoyaMaliyeti"
                  disabled
                  style="color:black"
                  label="Ürün Başına Boya Maliyeti (TL)"
                ></vs-input>
              </div>
            </div>
          </div>
          <div class="vx-col w-full lg:w-4/12">
            <div class="vx-row">
              <div class="vx-col w-full" style="text-align:center">
                <label>
                  <b>Sonuç</b>
                </label>
                <hr />
              </div>
            </div>
            <div class="vx-row mt-2">
              <div class="vx-col w-full">
                <vs-input
                  class="w-full"
                  v-model="olmasıGerekenFiyat"
                  disabled
                  style="color:black"
                  label="Olası Güncel Fiyat (TL)"
                ></vs-input>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div class="vx-col w-full lg:w-2/12">
        <div class="vx-row">
          <div class="vx-col w-full">
            <vs-input class="w-full" type="number" v-model="doviz.kur" label="Kur Bilgisi TL"></vs-input>
          </div>
        </div>
        <div class="vx-row mt-2">
          <div class="vx-col w-full">
            <vs-select autocomplete class="w-full" v-model="doviz.tip" label="Kur Tip">
              <vs-select-item value="USD" text="USD" />
            </vs-select>
          </div>
        </div>
      </div>
    </div>
    <vs-popup class="holamundo" title="Hesabı Kaydet" :active.sync="hammaddeAddPopup">
      <div class="vx-row">
        <div class="vx-col w-full lg:w-4/12">
          <vs-input
            class="w-full"
            v-model="maliyet.hammadde"
            style="color:red"
            label="Hammadde Adı"
          ></vs-input>
        </div>
        <div class="vx-col w-full lg:w-4/12">
          <vs-input
            class="w-full"
            type="number"
            v-model="maliyet.hammaddeFiyatKdvli"
            style="color:red"
            label="Hammadde Fiyatı KDV'li (USD)"
          ></vs-input>
        </div>
        <div class="vx-col w-full lg:w-4/12">
          <vs-input
            class="w-full"
            type="number"
            v-model="maliyet.kdvOrani"
            style="color:red"
            label="KDV Oranı (%)"
          ></vs-input>
        </div>
      </div>
      <div class="vx-row mt-4" style="z-index: 9 !important">
        <div class="vx-col w-full" style="z-index: 9 !important">
          <DxDataGrid
            :data-source="ListSource"
            :show-borders="true"
            :remote-operations="false"
            :show-row-lines="true"
            :word-wrap-enabled="true"
            height="60vh"
          >
            <DxPager :show-page-size-selector="true" allowed-page-sizes="20" :show-info="true" />
            <DxHeaderFilter :visible="false" style="z-index: 11 !important" />
            <DxFilterRow :visible="true" style="z-index: 11 !important" />
            <DxFilterPanel :visible="false" style="z-index: 11 !important" />
            <DxColumn data-field="ID" caption="ID" :visible="false" />

            <DxColumn
              data-field="EVRAKNO"
              caption="Evrak Numarası"
              :allow-editing="false"
              :visible="false"
            />
            <DxColumn
              data-field="HAMMADDE"
              caption="Hammadde"
              :allow-editing="false"
              :visible="true"
            />
            <DxColumn
              data-field="HAMMADDEFIYATKDVL"
              caption="Hammadde Fiyatı KDV'li (USD)"
              alignment="right"
              format="#,##0.###"
              data-type="number"
              :allow-editing="false"
              :visible="true"
            />
            <DxColumn
              data-field="KDVORANI"
              caption="KDV Oranı %"
              :allow-editing="false"
              :visible="true"
            />

            <DxColumn :width="100" fixedPosition="right" cellTemplate="template" caption="İşlemler"></DxColumn>

            <template #template="{ data }">
              <div class="vx-row">
                <div class="vx-col w-full">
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
      <div class="vx-row mt-6">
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
            @click="hesapKaydetSend()"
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
            :data-source="KayitSource"
            :show-borders="true"
            :remote-operations="false"
            :column-min-width="50"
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
              data-field="HAMMADDE"
              caption="Hammadde"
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
              data-field="KALIPGOZ"
              caption="Kalıp Göz Sayısı"
              :allow-editing="false"
              :visible="true"
              data-type="number"
            />

            <DxColumn
              :width="90"
              data-field="OLMASIGEREKENFIYAT"
              format="#,##0.###"
              alignment="right"
              data-type="number"
              caption="Olması Gereken Fiyat (TL)"
              :allow-editing="false"
            />
            <DxColumn :width="60" fixedPosition="right" cellTemplate="template" caption="İşlem"></DxColumn>

            <template #template="{ data }">
              <div class="vx-row">
                <div class="vx-col w-full">
                  <vs-button
                    style="
                  padding: 0.15rem 2rem !important;
                  padding-left: 0px !important;
                  width: 40px;
                "
                    color="success"
                    @click="evrakYazdir(data.data)"
                  >
                    <vs-avatar style="height: 100%" icon-pack="feather" icon="icon-printer" />
                  </vs-button>
                </div>
              </div>
            </template>
          </DxDataGrid>
        </div>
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
export default {
  props: ["url", "comp"],
  components: {
    DataSource,
    ArrayStore,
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
      KayitSource: new DataSource({
        store: new ArrayStore({
          data: null,
          key: "ID"
        })
      }),
      hammaddeAddPopup: false,
      aciklamaPopup: false,
      evraklarPopup: false,
      hammaddeler: [],
      evrakAciklama: "",
      maliyet: {
        hammadde: "",
        hammaddeFiyatKdvli: 0,
        kdvOrani: 0
      },
      tanimlar: {
        kalipGozSayisi: 0,
        makineGunlukUcret: 0,
        cevrimSaniye: 0,
        birimGramaj: 0,
        boyaFiyati: 0
      },
      doviz: {
        kur: 0,
        tip: "USD"
      }
    };
  },
  computed: {
    kdvOrani() {
      var satir = this.hammaddeler.filter(
        s => s.HAMMADDE == this.maliyet.hammadde
      );
      if (satir != null) {
        if (satir.length > 0) {
          return satir[0].KDVORANI;
        } else {
          return 0;
        }
      } else {
        return 0;
      }
    },
    hammaddeFiyatKdvli() {
      var total = 0;
      var satir = this.hammaddeler.filter(
        s => s.HAMMADDE == this.maliyet.hammadde
      );
      if (satir != null) {
        if (satir.length > 0) {
          total = satir[0].HAMMADDEFIYATKDVL;

          var formatter = new Intl.NumberFormat("tr-TR", {
            style: "decimal",
            minimumFractionDigits: 6,
            maximumFractionDigits: 6
          });

          var formattedTotal = formatter.format(total);
          if (formattedTotal == "NaN") {
            formattedTotal = 0;
          }
          return formattedTotal;
        } else {
          return total;
        }
      } else {
        return total;
      }
    },
    hammaddeFiyatKdvsiz() {
      var total = 0;
      var satir = this.hammaddeler.filter(
        s => s.HAMMADDE == this.maliyet.hammadde
      );
      if (satir != null) {
        if (satir.length > 0) {
          var kdvHesapla = Number(satir[0].KDVORANI) / 100 + 1;

          total = Number(satir[0].HAMMADDEFIYATKDVL) / Number(kdvHesapla);

          var formatter = new Intl.NumberFormat("tr-TR", {
            style: "decimal",
            minimumFractionDigits: 6,
            maximumFractionDigits: 6
          });

          var formattedTotal = formatter.format(total);
          if (formattedTotal == "NaN") {
            formattedTotal = 0;
          }
          return formattedTotal;
        } else {
          return total;
        }
      } else {
        return total;
      }
    },
    gunlukKapasite() {
      var total = 0;
      total =
        (3600 / Number(this.tanimlar.cevrimSaniye)) *
        (Number(this.tanimlar.kalipGozSayisi) * 22);

      var formatter = new Intl.NumberFormat("tr-TR", {
        style: "decimal",
        minimumFractionDigits: 6,
        maximumFractionDigits: 6
      });

      var formattedTotal = formatter.format(total);

      if (formattedTotal == "NaN") {
        formattedTotal = 0;
      }
      return formattedTotal;
    },
    hammaddeGramajFiyati() {
      var total = 0;
      let kdvsiz = parseCurrency(this.hammaddeFiyatKdvsiz);

      total = (Number(kdvsiz) * Number(this.doviz.kur)) / 1000000;

      var formatter = new Intl.NumberFormat("tr-TR", {
        style: "decimal",
        minimumFractionDigits: 6,
        maximumFractionDigits: 6
      });

      var formattedTotal = formatter.format(total);

      if (formattedTotal == "NaN") {
        formattedTotal = 0;
      }
      return formattedTotal;
    },
    baskiUcreti() {
      var total = 0;
      let kapasite = parseCurrency(this.gunlukKapasite);

      total = Number(this.tanimlar.makineGunlukUcret) / Number(kapasite);

      var formatter = new Intl.NumberFormat("tr-TR", {
        style: "decimal",
        minimumFractionDigits: 6,
        maximumFractionDigits: 6
      });

      var formattedTotal = formatter.format(total);

      if (formattedTotal == "NaN") {
        formattedTotal = 0;
      }
      return formattedTotal;
    },
    urunHammaddeMaliyeti() {
      var total = 0;
      let gramaj = parseCurrency(this.hammaddeGramajFiyati);

      total = Number(this.tanimlar.birimGramaj) * Number(gramaj);

      var formatter = new Intl.NumberFormat("tr-TR", {
        style: "decimal",
        minimumFractionDigits: 6,
        maximumFractionDigits: 6
      });

      var formattedTotal = formatter.format(total);

      if (formattedTotal == "NaN") {
        formattedTotal = 0;
      }
      return formattedTotal;
    },
    urunBasinaBoyaMaliyeti() {
      var total = 0;

      total = Number(this.tanimlar.birimGramaj) * (2 / 100);
      total = Number(total) * (Number(this.tanimlar.boyaFiyati) / 1000);

      var formatter = new Intl.NumberFormat("tr-TR", {
        style: "decimal",
        minimumFractionDigits: 6,
        maximumFractionDigits: 6
      });

      var formattedTotal = formatter.format(total);

      if (formattedTotal == "NaN") {
        formattedTotal = 0;
      }
      return formattedTotal;
    },
    olmasıGerekenFiyat() {
      var total = 0;

      let urunHammadde = parseCurrency(this.urunHammaddeMaliyeti);
      let urunBasinaBoya = parseCurrency(this.urunBasinaBoyaMaliyeti);
      let baskiUcret = parseCurrency(this.baskiUcreti);

      total =
        Number(urunHammadde) + Number(urunBasinaBoya) + Number(baskiUcret);

      var formatter = new Intl.NumberFormat("tr-TR", {
        style: "decimal",
        minimumFractionDigits: 6,
        maximumFractionDigits: 6
      });

      var formattedTotal = formatter.format(total);

      if (formattedTotal == "NaN") {
        formattedTotal = 0;
      }
      return formattedTotal;
    }
  },
  created() {
    this.hammaddeGetirStart();
  },
  methods: {
    async evrakYazdir(satir) {
      console.log(satir);
      this.evraklarPopup = false;
    },
    async hesapKaydet() {
      this.evrakAciklama = "";
      this.aciklamaPopup = true;
    },
    async hesapKaydetSend() {
      if (this.evrakAciklama == null || this.evrakAciklama == "") {
        notify("Açıklama alanı boş olamaz..!", "error", 2000);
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
      this.$vs.loading();
      var json = {
        ACIKLAMA: this.evrakAciklama,
        KALIPGOZ: this.tanimlar.kalipGozSayisi,
        MAKINEGUNLUKUCRET: this.tanimlar.makineGunlukUcret,
        CEVRIMSANIYE: this.tanimlar.cevrimSaniye,
        GUNLUKKAPASITE: this.tanimlar.birimGramaj,
        BOYAFIYAT: this.tanimlar.boyaFiyati,
        KUR: this.doviz.kur,
        PARABIRIMI: this.doviz.tip,
        HAMMADDE: this.maliyet.hammadde,
        KDVORANI: this.kdvOrani,
        HAMMADDEFIYATKDVLI: parseCurrency(this.hammaddeFiyatKdvli),
        HAMMADDEFIYATKDVSIZ: parseCurrency(this.hammaddeFiyatKdvsiz),
        BASKIUCRETI: parseCurrency(this.baskiUcreti),
        BIRIMGRAMAJ: parseCurrency(this.baskiUcreti),
        HAMMADDEGRAMAJFIYAT: parseCurrency(this.hammaddeGramajFiyati),
        URUNHAMMADDEMALIYET: parseCurrency(this.urunHammaddeMaliyeti),
        URUNBASINABOYAMALIYETI: parseCurrency(this.urunBasinaBoyaMaliyeti),
        OLMASIGEREKENFIYAT: parseCurrency(this.olmasıGerekenFiyat)
      };
      var jsonconvert = JSON.stringify(json);
      var request = {
        FunctionName: "d7kRun",
        MacroName: "D7KSUP007",
        JsonParams: jsonconvert,
        MacroKey: "PlastikMaliyetKayitOlustur"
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
    async evrakKaydet() {
      if (this.maliyet.hammadde == null || this.maliyet.hammadde == "") {
        notify("Hammadde alanı boş olamaz..!", "error", 2000);
        return;
      }
      if (
        this.maliyet.hammaddeFiyatKdvli == null ||
        this.maliyet.hammaddeFiyatKdvli == "" ||
        this.maliyet.hammaddeFiyatKdvli == 0
      ) {
        notify("Fiyat alanı boş olamaz..!", "error", 2000);
        return;
      }
      if (
        this.maliyet.kdvOrani == null ||
        this.maliyet.kdvOrani == "" ||
        this.maliyet.kdvOrani == 0
      ) {
        notify("KDV alanı boş olamaz..!", "error", 2000);
        return;
      }
      this.$vs.loading();
      var json = {
        HAMMADDE: this.maliyet.hammadde,
        HAMMADDEFIYATKDVLI: parseFloat(this.maliyet.hammaddeFiyatKdvli),
        KDVORANI: parseFloat(this.maliyet.kdvOrani)
      };
      var jsonconvert = JSON.stringify(json);
      var request = {
        FunctionName: "d7kRun",
        MacroName: "D7KSUP007",
        JsonParams: jsonconvert,
        MacroKey: "PlastikMaliyetHammaddeKayitOlustur"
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
                var satir = {
                  HAMMADDE: this.maliyet.hammadde,
                  HAMMADDEFIYATKDVL: this.maliyet.hammaddeFiyatKdvli,
                  KDVORANI: this.maliyet.kdvOrani,
                  EVRAKNO: cevap.data
                };
                this.hammaddeler.push(satir);
                this.hammaddeAddPopup = false;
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
    async hammaddeGetir() {
      this.$vs.loading();
      this.maliyet.hammadde = "";
      this.maliyet.hammaddeFiyatKdvli = 0;
      this.maliyet.kdvOrani = 0;
      this.hammaddeAddPopup = true;
      this.ListSource = new DataSource({
        store: new ArrayStore({
          data: null,
          key: "ID"
        })
      });
      this.kriterler1 = {
        queryKey: "PlastikMaliyetHammaddeleriGetir"
      };
      await this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then(response => {
          if (response.status == 200) {
            var satirlar = JSON.parse(response.data.data.dataJson);
            this.hammaddeler = satirlar;
            satirlar.forEach(or => {
              this.ListSource.store()
                .insert(or)
                .then(() => this.ListSource.reload());
            });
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
    async hammaddeGetirStart() {
      this.ListSource = new DataSource({
        store: new ArrayStore({
          data: null,
          key: "ID"
        })
      });
      this.kriterler1 = {
        queryKey: "PlastikMaliyetHammaddeleriGetir"
      };
      await this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then(response => {
          if (response.status == 200) {
            var satirlar = JSON.parse(response.data.data.dataJson);
            this.hammaddeler = satirlar;
            satirlar.forEach(or => {
              this.ListSource.store()
                .insert(or)
                .then(() => this.ListSource.reload());
            });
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
            ModulName: "ZU_PLSMAL",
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
            .then(async response0 => {
              var response = JSON.parse(response0.data.data);
              if (response.result == true) {
                this.$vs.notify({
                  title: "Başarılı",
                  text: "İşlem Başarılı.",
                  color: "success",
                  position: "top-center"
                });
                this.$vs.loading.close();
                await this.hammaddeGetirStart();
                this.hammaddeAddPopup = false;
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
    async KayitliEvraklariGetir() {
      this.KayitSource = new DataSource({
        store: new ArrayStore({
          data: null,
          key: "ID"
        })
      });
      this.kriterler1 = {
        queryKey: "PlastikMaliyetKayitlilariGetir"
      };

      await this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then(resX => {
          var degerT = JSON.parse(resX.data.data.dataJson);

          degerT.forEach(or => {
            this.KayitSource.store()
              .insert(or)
              .then(() => this.KayitSource.reload());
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
    formatCurrency(value) {
      const formatter = new Intl.NumberFormat("tr-TR", {
        style: "decimal",
        minimumFractionDigits: 2,
        maximumFractionDigits: 2
      });
      return formatter.format(value);
    }
  }
};
</script>

<style>
</style>