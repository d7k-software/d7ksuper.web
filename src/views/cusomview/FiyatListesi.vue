<template>
  <div class>
    <div class="vx-row" style="margin: 0">
      <div class="vx-col w-full lg:w-2/12 .custom-select">
        <label style="color: red; font-size: 12px">Durum Bilgisi</label>
        <!-- klavyeden select -->
        <vs-select
          :options="statusler"
          autocomplete
          class="selectExample"
          style="margin-top: 1px"
          v-model="krtstatus"
          width="100%"
        >
          <vs-select-item
            :key="index"
            :value="item.KOD"
            :text="item.AD"
            v-for="(item, index) in statusler"
          />
        </vs-select>
      </div>
      <div class="vx-col w-full lg:w-3/12"></div>

      <div class="vx-col w-full lg:w-3/12"></div>

      <div class="vx-col w-full lg:w-2/12">
        <vs-button
          style="margin-top: 20px"
          color="orange"
          class="w-full"
          @click="satirEkle()"
        >Yeni Fiyat Bilgisi Ekle</vs-button>
      </div>

      <div class="vx-col w-full lg:w-2/12" style="float: right !important">
        <vs-button
          style="margin-left: 5px; margin-top: 20px"
          color="success"
          class="w-full"
          icon-pack="feather"
          icon="icon-refresh-ccw"
          @click="Listele()"
        >Listele</vs-button>
      </div>
    </div>

    <div class="vx-row" style="margin-top: 15px !important">
      <div class="vx-col w-full">
        <DxDataGrid
          :data-source="dataSource"
          :show-row-lines="true"
          :show-borders="true"
          :column-auto-width="true"
        >
          <DxPager
            :show-page-size-selector="true"
            :allowed-page-sizes="pageSizes"
            :show-info="true"
          />
          <DxExport :enabled="true" :allow-export-selected-data="true" />
          <DxPaging :enabled="true" />
          <DxHeaderFilter :visible="true" />
          <DxFilterRow :visible="true" />
          <DxFilterPanel :visible="true" />
          <DxEditing
            :allow-updating="false"
            :allow-adding="false"
            mode="cell"
            :allow-deleting="false"
            :use-icons="true"
          />
          <DxGroupPanel :visible="true" />
          <DxGrouping :auto-expand-all="false" />

          <DxColumn data-field="ID" caption="ID" :visible="false" />
          <DxColumn
            width="220px"
            data-field="DURUM"
            caption="DURUM"
            alignment="left"
            cell-template="durumStatus"
          />
          <DxColumn data-field="KANAL" caption="Kanal" :allow-editing="false" />
          <DxColumn data-field="MUSTERIADI" caption="Müşteri" :allow-editing="false" />
          <DxColumn width="150px" data-field="KOD" caption="Stok Kodu" alignment="left" />

          <DxColumn data-field="AD" caption="Stok Adı" :allow-editing="false" />
          <DxColumn
            data-field="PREPRICE"
            caption="Önceki Fiyat"
            format="#,##0.00"
            data-type="number"
          />
          <DxColumn
            width="120px"
            data-field="PRICE"
            caption="Yeni Fiyat"
            format="#,##0.00"
            data-type="number"
          />
          <DxColumn data-field="PRICEUNIT" caption="Para Birimi" alignment="left" />
          <DxColumn
            width="150px"
            data-field="KRI_TARIH_1"
            caption="Baş. Tarih"
            alignment="left"
            data-type="date"
            format="dd/MM/yyyy"
          />
          <DxColumn
            width="150px"
            data-field="KRI_TARIH_2"
            caption="Bit. Tarih"
            alignment="left"
            data-type="date"
            format="dd/MM/yyyy"
          />
          <DxColumn
            width="150px"
            data-field="OLUSTURMA_TARIH"
            caption="Oluşturma Tarihi"
            alignment="left"
            data-type="date"
            format="dd/MM/yyyy HH:mm"
          />
          <DxColumn width="150px" caption="ACTIONS" alignment="left" cell-template="duzenleFiyat" />

          <template #duzenleFiyat="{ data }">
            <div class="vx-row" style="margin: auto; width: 120px; float: left">
              <!-- onay bekliyor  -->
              <div class="vx-col w-full lg:w-6/12">
                <vx-tooltip text="İptal" style="margin-left: 5px; margin-right: 5px">
                  <vs-button
                    radius
                    size="small"
                    color="danger"
                    @click="fiyatIptal(data.data)"
                    type="filled"
                    icon-pack="feather"
                    icon="icon-trash"
                  ></vs-button>
                </vx-tooltip>
              </div>
              <div class="vx-col w-full lg:w-6/12">
                <vx-tooltip
                  text="Fiyat Ver"
                  style="margin-left: 5px; margin-right: 5px"
                  v-if="data.data.DURUM == 4"
                >
                  <vs-button
                    radius
                    size="small"
                    color="success"
                    @click="fiyatver(data.data)"
                    type="filled"
                    icon-pack="feather"
                    icon="icon-dollar-sign"
                  ></vs-button>
                </vx-tooltip>
              </div>
            </div>
          </template>

          <template #durumStatus="{ data }">
            <div>
              <span v-if="data.data.DURUM == 0" class="flex items-center px-2 py-1 rounded">
                <div class="h-3 w-3 rounded-full mr-2 bg-warning"></div>Onay Bekliyor
              </span>
              <span v-if="data.data.DURUM == 1" class="flex items-center px-2 py-1 rounded">
                <div class="h-3 w-3 rounded-full mr-2 bg-success"></div>Onaylı
              </span>

              <span v-if="data.data.DURUM == 5" class="flex items-center px-2 py-1 rounded">
                <div class="h-3 w-3 rounded-full mr-2 bg-danger"></div>İptal
              </span>
              <span v-if="data.data.DURUM == 4" class="flex items-center px-2 py-1 rounded">
                <div class="h-3 w-3 rounded-full mr-2 bg-warning"></div>Fiyat Bekliyor
              </span>
              <span v-if="data.data.DURUM == 3" class="flex items-center px-2 py-1 rounded">
                <div class="h-3 w-3 rounded-full mr-2 bg-warning"></div>Onay Bekliyor
              </span>
            </div>
          </template>
        </DxDataGrid>
      </div>
    </div>

    <!-- popup area -->

    <vs-popup
      class="holamundo"
      title="Fiyat Listesi Seçim Ekranı"
      :active.sync="popupAdd"
      height="auto"
      style="w-full"
    >
      <div class="vx-row">
        <div class="vx-col w-full lg:w-8/12">
          <label style="color: red">Müşteri Seçiniz</label>

          <v-select
            label="AD"
            :filterable="false"
            :options="musteriler"
            v-model="secilenMusteri"
            :getOptionLabel="(musteriler) => musteriler.AD"
            @search="musterionSearch"
            @input="urunsearchClear"
          >
            <template slot="no-options">Tedarikçi ara..</template>
            <template slot="option" slot-scope="option">
              <div class="d-center">{{ option["AD"] }}</div>
            </template>
            <template slot="selected-option" slot-scope="option">
              <div class="selected d-center">{{ option["AD"] }}</div>
            </template>
          </v-select>
        </div>
        <div class="vx-col w-full lg:w-4/12">
          <vs-select
            autocomplete
            class="selectExample w-full"
            label="Eklenecek Kanal"
            v-model="selectedChannel"
          >
            <vs-select-item value="Özel Kanal" text="Özel Kanal" />
            <vs-select-item value="İhracat" text="İhracat" />
            <vs-select-item value="Discount" text="Discount" />
            <vs-select-item value="Sistem Pazarlama" text="Sistem Pazarlama" />
          </vs-select>
        </div>
      </div>
      <div class="vx-row" style="margin-top:10px" v-if="selectedChannel=='İhracat'">
        <div class="vx-col w-full lg:w-6/12">
          <label style="color: red">Sevkiyat Hesabı *Zorunlu</label>
          <vs-select autocomplete class="selectExample" v-model="seciliSevkAdresi" width="100%">
            <vs-select-item
              :key="index"
              :value="item.KOD"
              :text="item.KOD + ' - ' + item.AD"
              v-for="(item, index) in cariSevkHesaplari"
            />
          </vs-select>
        </div>
      </div>
      <div class="vx-row" style="margin-top:10px">
        <div class="vx-col w-full">
          <label style="color: red">Ürün Seçiniz</label>
          <v-select
            label="AD"
            :filterable="false"
            :options="urunler"
            v-model="secilenUrun"
            :getOptionLabel="(urunler) => urunler.AD"
            @search="urunonSearch"
            :disabled="secilenMusteri==null"
          >
            <template slot="no-options">Ürün ara..</template>
            <template slot="option" slot-scope="option">
              <div class="d-center">{{ option["AD"] }} - {{ option["KOD"] }}</div>
            </template>
            <template slot="selected-option" slot-scope="option">
              <div class="selected d-center">{{ option["AD"] }} - {{ option["KOD"] }}</div>
            </template>
          </v-select>
        </div>
      </div>
      <div class="vx-row" style="margin-top: 10px">
        <div class="vx-col w-full lg:w-6/12">
          <vs-input
            class="w-full"
            placeholder="KOD"
            label="Kod"
            disabled
            v-model="secilenUrun.KOD"
          />
        </div>
        <div class="vx-col w-full lg:w-6/12">
          <vs-input class="w-full" placeholder="AD" label="Ad" disabled v-model="secilenUrun.AD" />
        </div>
      </div>
      <div class="vx-row" style="margin-top: 10px">
        <div class="vx-col w-full lg:w-2/12">
          <vs-input
            class="w-full"
            type="number"
            label="Önceki Fiyat"
            v-model="fiyatGiris.PREPRICE"
            :disabled="fiyatGiris.isVisible==true"
          />
        </div>
        <div class="vx-col w-full lg:w-2/12">
          <vs-checkbox v-model="fiyatGiris.isVisible" style="margin-top: 15px">Önceki Fiyat Yok</vs-checkbox>
        </div>
        <div class="vx-col w-full lg:w-2/12">
          <vs-input class="w-full" type="number" label="Fiyat" v-model="fiyatGiris.PRICE" />
        </div>

        <div class="vx-col w-full lg:w-2/12">
          <vs-select autocomplete label="Para Birimi" class="w-full" v-model="fiyatGiris.PRICEUNIT">
            <vs-select-item
              :key="index"
              :value="item.KOD"
              :text="item.KOD"
              v-for="(item, index) in parabirimleri"
            />
          </vs-select>
        </div>

        <div class="vx-col w-full lg:w-2/12">
          <vs-input
            class="w-full"
            type="date"
            format="dd/MM/yyyy"
            label="Baş.Tarihi"
            v-model="fiyatGiris.KRI_TARIH_1"
          />
        </div>

        <div class="vx-col w-full lg:w-2/12">
          <vs-input
            class="w-full"
            type="date"
            format="dd/MM/yyyy"
            label="Bit. Tarihi"
            v-model="fiyatGiris.KRI_TARIH_2"
          />
        </div>
      </div>
      <div class="vx-row" style="margin-top: 13px">
        <div class="vx-col lg:w-4/12"></div>
        <div class="vx-col lg:w-4/12"></div>
        <div class="vx-col lg:w-4/12">
          <vs-button
            color="success"
            style="margin-bottom: 10px;float right !important"
            icon-pack="feather"
            class="lg:w-full"
            @click="ekle()"
          >Ekle</vs-button>
        </div>
      </div>
    </vs-popup>
    <vs-popup
      class="holamundo"
      title="Fiyatı Düzenle"
      :active.sync="popupRev"
      height="auto"
      style="w-full"
    >
      <div class="vx-row">
        <div class="vx-col w-full lg:w-3/12">
          <vs-input
            class="w-full"
            placeholder="Kod"
            label="Kod"
            disabled
            v-model="seciliFiyat.KOD"
          />
        </div>
        <div class="vx-col w-full lg:w-9/12">
          <vs-input class="w-full" placeholder="Ad" label="Ad" disabled v-model="seciliFiyat.AD" />
        </div>
      </div>
      <div class="vx-row" style="margin-top:20px">
        <div class="vx-col w-full lg:w-8/12">
          <vs-select
            autocomplete
            class="selectExample"
            label="Firma Ürün Kodu"
            v-model="firmaUrunKodu"
            width="100%"
          >
            <vs-select-item
              :key="index"
              :value="item"
              :text="item.KOD + ' - '+ item.AD"
              v-for="(item, index) in firmaKodlari"
            />
          </vs-select>
        </div>
        <div class="vx-col w-full lg:w-4/12">
          <vs-select
            autocomplete
            class="selectExample w-full"
            label="Eklenecek Kanal"
            v-model="selectedChannel"
          >
            <vs-select-item value="Özel Kanal" text="Özel Kanal" />
            <vs-select-item value="İhracat" text="İhracat" />
            <vs-select-item value="Discount" text="Discount" />
            <vs-select-item value="Sistem Pazarlama" text="Sistem Pazarlama" />
          </vs-select>
        </div>
      </div>
      <div class="vx-row" style="margin-top:10px" v-if="selectedChannel=='İhracat'">
        <div class="vx-col w-full lg:w-6/12">
          <label style="color: red">Sevkiyat Hesabı *Zorunlu</label>
          <vs-select autocomplete class="selectExample" v-model="seciliSevkAdresi" width="100%">
            <vs-select-item
              :key="index"
              :value="item.KOD"
              :text="item.KOD + ' - ' + item.AD"
              v-for="(item, index) in cariSevkHesaplari"
            />
          </vs-select>
        </div>
      </div>
      <div class="vx-row" style="margin-top:20px">
        <div class="vx-col w-full lg:w-2/12">
          <vs-input
            class="w-full"
            disabled
            type="number"
            label="Önceki Fiyat"
            v-model="seciliFiyat.PREPRICE"
          />
        </div>
        <div class="vx-col w-full lg:w-2/12">
          <vs-input class="w-full" type="number" label="Fiyat" v-model="seciliFiyat.PRICE" />
        </div>
        <div class="vx-col w-full lg:w-2/12">
          <vs-select
            autocomplete
            label="Para Birimi"
            class="w-full"
            v-model="seciliFiyat.PRICEUNIT"
          >
            <vs-select-item
              :key="index"
              :value="item.KOD"
              :text="item.KOD"
              v-for="(item, index) in parabirimleri"
            />
          </vs-select>
        </div>
        <div class="vx-col w-full lg:w-3/12">
          <vs-input
            class="w-full"
            type="date"
            format="yyyy/MM/dd"
            label="Baş.Tarihi"
            v-model="seciliFiyat.KRI_TARIH_1"
          />
        </div>

        <div class="vx-col w-full lg:w-3/12">
          <vs-input
            class="w-full"
            type="date"
            format="yyyy/MM/dd"
            label="Bit. Tarihi"
            v-model="seciliFiyat.KRI_TARIH_2"
          />
        </div>
      </div>
      <div class="vx-row" style="margin-top: 30px">
        <div class="vx-col lg:w-4/12"></div>
        <div class="vx-col lg:w-4/12">
          <vs-button
            color="danger"
            style="margin-bottom: 10px;float right !important"
            icon-pack="feather"
            class="w-full"
            @click="close()"
          >İptal</vs-button>
        </div>
        <div class="vx-col lg:w-4/12">
          <vs-button
            color="success"
            style="margin-bottom: 10px;float right !important"
            icon-pack="feather"
            class="w-full"
            @click="fiyatDuzelt()"
          >Gönder</vs-button>
        </div>
      </div>
    </vs-popup>
  </div>
</template>

<script>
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
import { FormWizard, TabContent } from "vue-form-wizard";
import "vue-form-wizard/dist/vue-form-wizard.min.css";
import { DxPopup } from "devextreme-vue/popup";
import { DxScrollView } from "devextreme-vue/scroll-view";
import DxButton from "devextreme-vue/button";
import DxCheckBox from "devextreme-vue/check-box";
import * as lang from "vuejs-datepicker/src/locale";
import "flatpickr/dist/flatpickr.css";
import DxDateBox from "devextreme-vue/date-box";
import DatePicker from "vue2-datepicker";
import "vue2-datepicker/index.css";
import DateBox from "devextreme/ui/date_box";
import notify from "devextreme/ui/notify";
import moment from "moment";
import GrupPopup from "../grupPopup.vue";
import DxList from "devextreme-vue/list";
import DataSource from "devextreme/data/data_source";
import ArrayStore from "devextreme/data/array_store";
import Field from "./customSelect/Field";
import Item from "./customSelect/Item";
import DxSelectBox from "devextreme-vue/select-box";
import DxTextArea from "devextreme-vue/text-area";
import DxTextBox from "devextreme-vue/text-box";
import { DxDropDownOptions } from "devextreme-vue/lookup";
import {
  DxValidator,
  DxRequiredRule,
  DxCompareRule,
  DxEmailRule,
  DxPatternRule,
  DxStringLengthRule,
  DxRangeRule,
  DxAsyncRule
} from "devextreme-vue/validator";
import vSelect from "vue-select";
export default {
  props: ["url", "comp"],
  components: {
    DxList,
    DxCheckBox,
    DxPopup,
    GrupPopup,
    DxScrollView,
    DxDropDownOptions,
    vSelect,
    Field,
    Item,
    DxSelectBox,
    DxTextArea,
    DxTextBox,
    DxButton,
    FormWizard,
    TabContent,
    DxDataGrid,
    DxDateBox,
    DateBox,
    DxScrolling,
    DxColumn,
    DxSummary,
    DxTotalItem,
    DxExport,
    DxSelection,
    DxGroupPanel,
    DxGrouping,
    DxFilterRow,
    DxFormat,
    DxLoadPanel,
    DxMasterDetail,
    DxColumnFixing,
    DxStateStoring,
    DxHeaderFilter,
    DxFilterPanel,
    DxColumnChooser,
    DxPager,
    DxPaging,
    DatePicker,
    DxScrolling,
    DxEditing,
    DxLookup,
    DxToolbar,
    DxItem,
    DxValidator,
    DxRequiredRule,
    DxCompareRule,
    DxEmailRule,
    DxPatternRule,
    DxStringLengthRule,
    DxRangeRule,
    DxAsyncRule,
    moment,
    notify
  },
  data() {
    return {
      pageSizes: [50, 100, 200, 500],
      dataSource: new DataSource({
        store: new ArrayStore({
          data: null,
          key: "ID"
        })
      }),
      kriterler1: {},
      musteriler: [],
      kriterler: {
        barkod: "",
        kodAdSource: {}
      },
      parabirimleri: null,
      options: [],
      languages: lang,
      popupAdd: false,
      secilenMusteri: null,
      secilenUrun: {
        KOD: "",
        AD: "",
        SF_UNIT: ""
      },
      statusler: null,
      popupRev: false,
      krtstatus: {},
      selectedChannel: "",
      fiyatGiris: {
        isVisible: true, // checkbox için
        PREPRICE: 0, // ONCEKİ FİYAT OLACAK MODEL
        PRICE: 0,
        PRICEUNIT: "",
        KRI_TARIH_1: "",
        KRI_TARIH_2: "",
        DURUM: ""
      },
      urunler: [],
      seciliFiyat: "",
      oldseciliFiyat: "",
      firmaKodlari: [],
      firmaUrunKodu: null,
      cariSevkHesaplari: null,
      seciliSevkAdresi: ""
    };
  },

  methods: {
    async Listele() {
      this.dataSource = new DataSource({
        store: new ArrayStore({
          data: null,
          key: "ID"
        })
      });

      // if (this.secilenMusteri == null) {
      //   notify("Müşteri Seçimi Yapınız !!", "error", 2000);
      //   return;
      // }

      this.$vs.loading();

      this.kriterler1 = {
        queryKey: "MusterininFiyatListesi",
        metin1: this.krtstatus
      };

      await this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then(async response => {
          if (response.status == 200) {
            this.$vs.notify({
              color: "success",
              title: "Başarılı",
              text: "İşlem Başarılı"
            });
            // SATİRLARA BASMA İÇİN dataSource
            var satirlar = JSON.parse(response.data.data.dataJson);
            satirlar.forEach(or => {
              this.dataSource
                .store()
                .insert(or)
                .then(() => this.dataSource.reload());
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
    // Fiyat ver Methodu
    async fiyatver(data) {
      this.kriterler1 = {
        metin1: data.KOD.substring(0, 8),
        queryKey: "UrunkodAdSource"
      };
      await this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then(response => {
          if (response.status == 200) {
            var satirlar = JSON.parse(response.data.data.dataJson);
            this.firmaKodlari = satirlar;

            if (satirlar.length == 0) {
              notify("Firmaya ait Kod Bilgisi Bulunamadı..!", "error", 3000);
            }
            this.selectedChannel = "";
            this.seciliFiyat = "";
            this.oldseciliFiyat = "";
            this.oldseciliFiyat = data;
            var satir = data;
            this.seciliFiyat = satir;
            this.seciliFiyat.PRICEUNIT = null;
            this.firmaUrunKodu = null;
            this.popupRev = true;
            this.seciliSevkAdresi = "";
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
    async fiyatDuzelt() {
      if (
        this.selectedChannel == null ||
        this.selectedChannel == undefined ||
        this.selectedChannel == ""
      ) {
        notify("Kanal Boş Olamaz !!", "error", 2000);
        return;
      }
      if (this.seciliFiyat.PRICE == 0 || this.seciliFiyat.PRICE == undefined) {
        notify("Fiyat Seçimi Yapmalısınız.!", "error", 2000);
        return;
      }
      if (
        this.seciliFiyat.PRICEUNIT == "" ||
        this.seciliFiyat.PRICEUNIT == null
      ) {
        notify("Para Birimi Seçimi Yapmalısınız.!", "error", 2000);
        return;
      }

      if (
        this.seciliFiyat.KRI_TARIH_1.trim() == "" ||
        this.seciliFiyat.KRI_TARIH_1 == undefined
      ) {
        notify("Baş.Tarih Seçimi Yapmalısınız.!", "error", 2000);
        return;
      }
      if (
        this.seciliFiyat.KRI_TARIH_2.trim() == "" ||
        this.seciliFiyat.KRI_TARIH_2 == undefined
      ) {
        notify("Bit. Tarih Seçimi Yapmalısınız.!", "error", 2000);
        return;
      }

      if (this.firmaUrunKodu == "" || this.firmaUrunKodu == null) {
        notify("Firma İçin Ürün Kodu Seçimi Boş Olamaz..!", "error", 2000);
        return;
      }
      if (this.selectedChannel == "İhracat") {
        if (
          this.seciliSevkAdresi == null ||
          this.seciliSevkAdresi == "" ||
          this.seciliSevkAdresi == undefined
        ) {
          notify("Sevk Adresi Seçimi Boş Olamaz..!", "error", 2000);
          return;
        }
      }

      var sevkAdresi = "";
      if (this.selectedChannel == "İhracat") {
        sevkAdresi = this.seciliSevkAdresi.trim();
      }

      var jsonmodel = {
        MUSTERIADI: this.seciliFiyat.MUSTERIKODU,
        MUSTERIKODU: this.seciliFiyat.MUSTERIADI,
        AD: this.firmaUrunKodu.AD,
        KOD: this.firmaUrunKodu.KOD,
        SF_UNIT: this.seciliFiyat.SF_UNIT,
        PREPRICE: this.seciliFiyat.PREPRICE,
        PRICE: this.seciliFiyat.PRICE,
        PRICEUNIT: this.seciliFiyat.PRICEUNIT,
        KRI_TARIH_1: this.seciliFiyat.KRI_TARIH_1,
        KRI_TARIH_2: this.seciliFiyat.KRI_TARIH_2,
        TRNUM: this.seciliFiyat.TRNUM,
        EVRAKNO: this.seciliFiyat.EVRAKNO,
        DURUM: 0,
        KANAL: this.selectedChannel,
        SEVKIYATHESABI: sevkAdresi
      };

      this.$vs.loading();
      var jsonconvert = JSON.stringify(jsonmodel);
      var request = {
        FunctionName: "d7kRun",
        MacroName: "D7KSUP007",
        JsonParams: jsonconvert,
        MacroKey: "FiyatListesiOlustur"
      };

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

            this.dataSource.store().remove(this.seciliFiyat.ID);
            this.dataSource.reload();
            this.$vs.loading.close();
            this.close();
          } else {
            this.$vs.loading.close();
            this.$vs.notify({
              title: "Hata",
              text:
                "İşlem Hatalı Lütfen Tekrar Deneyiniz !!" + response.message,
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
            text: "İşlem Hatalı Lütfen Tekrar Deneyiniz !" + response.message,
            color: "danger",
            position: "top-center"
          });
        });
    },
    close() {
      this.popupRev = false;
      this.dataSource.reload();
    },

    /* klavyeden select işlemi için metod */
    async getStatus() {
      this.statusler = [
        { KOD: "0", AD: "Onay Bekliyor" },
        { KOD: "1", AD: "Onaylı" },
        { KOD: "4", AD: "Fiyat Bekleyen" },
        { KOD: "5", AD: "İptal" },
        { KOD: "9", AD: "Tümü" }
      ];
      this.krtstatus = this.krtstatus = this.statusler.filter(
        s => s.KOD == "9"
      )[0].KOD;
    },

    musterionSearch(search, loading) {
      if (search.length >= 4) {
        loading(true);
        search = search.toUpperCase();
        this.musterisearch(loading, search);
      }
    },
    musterisearch(loading, search, vm) {
      this.kriterler1 = {
        metin1: search,
        queryKey: "FiyatListesiCarikodAdSource"
      };
      this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then(res => {
          this.musteriler = JSON.parse(res.data.data.dataJson);
          loading(false);
        });
    },
    async urunsearchClear() {
      this.urunler = [];
      this.secilenUrun = { KOD: "", AD: "", SF_UNIT: "" };
    },
    async satirEkle() {
      this.popupAdd = true;
      this.selectedChannel = "";
      this.fiyatGiris.KRI_TARIH_2 = "";
      this.fiyatGiris.KRI_TARIH_1 = "";
      this.fiyatGiris.DURUM = "";
      this.fiyatGiris.PREPRICE = 0;
      this.fiyatGiris.PRICE = 0;
      this.fiyatGiris.PRICEUNIT = "";
      this.fiyatGiris.isVisible = true;
      this.secilenUrun = { KOD: "", AD: "", SF_UNIT: "" };
      this.secilenMusteri = null;
      this.seciliSevkAdresi = "";
    },
    urunonSearch(search, loading) {
      if (search.length >= 4) {
        loading(true);
        search = search.toUpperCase();
        this.urunsearch(loading, search, this);
      }
    },
    urunsearch(loading, search, vm) {
      this.kriterler1 = {
        metin1: search,
        metin2: this.secilenMusteri.KOD,
        queryKey: "UrunkodAdSourceFiyatTeklifi"
      };
      this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then(res => {
          vm.urunler = JSON.parse(res.data.data.dataJson);
          loading(false);
        });
    },
    async fiyatIptal(data) {
      // fiyat iptal alanı

      this.$vs.dialog({
        type: "confirm",
        color: "danger",
        title: `Fiyat İptal`,
        text: "İptal Etmek istediğinizden eminmisiniz.",
        acceptText: "Evet",
        cancelText: "Vazgeç",
        accept: async () => {
          this.$vs.loading();

          this.kriterler1 = {
            queryKey: "MusterininFiyatListesiSil",
            metin1: data.EVRAKNO,
            metin2: data.TRNUM
          };

          await this.$http
            .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
            .then(async response => {
              if (response.status == 200) {
                this.dataSource.store().remove(data.ID);
                this.dataSource.reload();
                this.$vs.loading.close();
                this.$vs.dialog({
                  color: "success",
                  title: "Başarılı",
                  text: "Silme başarılı",
                  acceptText: "Kapat",
                  accept: null
                });
              } else {
                this.$vs.loading.close();
                this.$vs.dialog({
                  color: "danger",
                  title: "Hata",
                  text: "Silme başarısız",
                  acceptText: "Kapat",
                  accept: null
                });
              }
            });
        }
      });
    },
    removeByKey(array, params) {
      array.some(function(item, index) {
        if (array[index][params.key] === params.value) {
          array.splice(index, 1);
          return true;
        }
        return false;
      });

      return array;
    },
    async ekle() {
      // satı ekleme işlemi için

      if (this.secilenMusteri == null || this.secilenMusteri == undefined) {
        notify("Müşteri Seçimi Yapınız !!", "error", 2000);
        return;
      }
      if (
        this.selectedChannel == null ||
        this.selectedChannel == undefined ||
        this.selectedChannel == ""
      ) {
        notify("Kanal Boş Olamaz !!", "error", 2000);
        return;
      }

      if (this.secilenUrun.KOD == "" || this.secilenUrun.KOD == undefined) {
        notify("Ürün Seçimi Yapmalısınız.!", "error", 2000);
        return;
      }

      if (this.fiyatGiris.PRICE == 0 || this.fiyatGiris.PRICE == undefined) {
        notify("Fiyat Seçimi Yapmalısınız.!", "error", 2000);
        return;
      }
      if (this.fiyatGiris.PRICEUNIT == "") {
        notify("Para Birimi Seçimi Yapmalısınız.!", "error", 2000);
        return;
      }
      if (
        this.fiyatGiris.KRI_TARIH_1 == "" ||
        this.fiyatGiris.KRI_TARIH_1 == undefined
      ) {
        notify("Baş.Tarih Seçimi Yapmalısınız.!", "error", 2000);
        return;
      }
      if (
        this.fiyatGiris.KRI_TARIH_2 == "" ||
        this.fiyatGiris.KRI_TARIH_2 == undefined
      ) {
        notify("Bit. Tarih Seçimi Yapmalısınız.!", "error", 2000);
        return;
      }

      if (
        this.fiyatGiris.PREPRICE == "" ||
        this.fiyatGiris.PREPRICE == undefined
      ) {
        if (this.fiyatGiris.isVisible == false) {
          notify("Önceki Fiyat Bilgisini Giriniz.!", "error", 2000);
          return;
        }
        if (this.fiyatGiris.isVisible == true) {
          this.fiyatGiris.PREPRICE = 0;
        }
      }

      if (this.selectedChannel == "İhracat") {
        if (
          this.seciliSevkAdresi == null ||
          this.seciliSevkAdresi == "" ||
          this.seciliSevkAdresi == undefined
        ) {
          notify("Sevk Adresi Seçimi Boş Olamaz..!", "error", 2000);
          return;
        }
      }

      var sevkAdresi = "";
      if (this.selectedChannel == "İhracat") {
        sevkAdresi = this.seciliSevkAdresi.trim();
      }

      this.$vs.loading();

      var jsonmodel = {
        EVRAKNO: "",
        MUSTERIADI: this.secilenMusteri.AD,
        MUSTERIKODU: this.secilenMusteri.KOD,
        AD: this.secilenUrun.AD,
        KOD: this.secilenUrun.KOD,
        SF_UNIT: this.secilenUrun.SF_UNIT,
        PREPRICE: this.fiyatGiris.PREPRICE,
        PRICE: this.fiyatGiris.PRICE,
        PRICEUNIT: this.fiyatGiris.PRICEUNIT.trim(),
        KRI_TARIH_1: this.fiyatGiris.KRI_TARIH_1,
        KRI_TARIH_2: this.fiyatGiris.KRI_TARIH_2,
        KANAL: this.selectedChannel,
        DURUM: 0,
        SEVKIYATHESABI: sevkAdresi
      };

      var jsonconvert = JSON.stringify(jsonmodel);
      var request = {
        FunctionName: "d7kRun",
        MacroName: "D7KSUP007",
        JsonParams: jsonconvert,
        MacroKey: "FiyatListesiOlustur"
      };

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

            this.popupAdd = false;
            this.$vs.loading.close();

            this.dataSource
              .store()
              .insert({
                MUSTERIADI: this.secilenMusteri.AD,
                KOD: this.secilenUrun.KOD,
                AD: this.secilenUrun.AD,
                SF_UNIT: this.secilenUrun.SF_UNIT,
                PREPRICE:
                  this.fiyatGiris.PREPRICE == "" ? 0 : this.fiyatGiris.PREPRICE,
                PRICE: this.fiyatGiris.PRICE,
                PRICEUNIT: this.fiyatGiris.PRICEUNIT,
                KRI_TARIH_1: this.fiyatGiris.KRI_TARIH_1,
                KRI_TARIH_2: this.fiyatGiris.KRI_TARIH_2,
                DURUM: 0
              })
              .then(() => this.dataSource.reload());
          } else {
            this.$vs.loading.close();
            this.$vs.notify({
              title: "Hata",
              text:
                "İşlem Hatalı Lütfen Tekrar Deneyiniz !!" + response.message,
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
            text: "İşlem Hatalı Lütfen Tekrar Deneyiniz !" + response.message,
            color: "danger",
            position: "top-center"
          });
        });
    },
    async getParaBirimleri() {
      if (this.parabirimleri == null) {
        this.kriterler1 = {
          metin1: "GECOUST",
          metin2: "*PUNIT",
          queryKey: "DinamikGrupDataGetir"
        };
        var response = await this.$http.post(
          "v1/Dynamic/GetQueryReplaceData",
          this.kriterler1
        );

        if (response !== null) {
          this.parabirimleri = JSON.parse(response.data.data.dataJson);
        }
      }
    },
    async getCariler() {
      if (this.cariSevkHesaplari == null) {
        this.kriterler1 = {
          queryKey: "CariSevkHesaplari"
        };
        var response = await this.$http.post(
          "v1/Dynamic/GetQueryReplaceData",
          this.kriterler1
        );

        if (response != null) {
          this.cariSevkHesaplari = JSON.parse(response.data.data.dataJson);
        }
      }
    }
  },
  created() {
    this.getParaBirimleri();
    this.getCariler();
    this.getStatus();
  }
};
</script>


<style lang="scss">
@import "@/assets/scss/vuexy/pages/profile.scss";
</style>
