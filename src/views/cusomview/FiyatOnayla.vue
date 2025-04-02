<template>
  <div class>
    <div class="vx-row" style="margin: 0">
      <div class="vx-col w-full lg:w-2/12" style="float: right !important">
        <vs-button
          style="margin-left: 5px; margin-top: 20px"
          v-if="butonyetkiBilgisi == 'var'"
          color="danger"
          class="w-full"
          icon-pack="feather"
          icon="icon-refresh-ccw"
          @click="SenkronizeEt()"
          >Senkronize Et</vs-button
        >
      </div>
      <div
        class="vx-col w-full lg:w-8/12"
        style="float: right !important"
      ></div>
      <div class="vx-col w-full lg:w-2/12" style="float: right !important">
        <vs-button
          style="margin-left: 5px; margin-top: 20px"
          color="success"
          class="w-full"
          icon-pack="feather"
          icon="icon-refresh-ccw"
          @click="Listele()"
          >Listele</vs-button
        >
      </div>
    </div>

    <div
      class="vx-row w-full"
      style="width: 100%; margin: 0px; margin-top: 15px !important"
    >
      <div class="vx-col w-full">
        <DxDataGrid
          :data-source="dataSource"
          :show-row-lines="true"
          :show-borders="true"
          :column-auto-width="true"
          :allow-column-resizing="true"
          height="650px"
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

          <DxColumn data-field="EVRAKNO" caption="Evrak No" :visible="true" />
          <DxColumn data-field="NOTES" caption="Bölüm" :allow-editing="false" />

          <DxColumn
            data-field="MUSTERIADI"
            caption="Müşteri Adı"
            :allow-editing="false"
          />
          <DxColumn
            width="120px"
            data-field="KOD"
            caption="Stok Kodu"
            alignment="left"
          />

          <DxColumn
            width="250px"
            data-field="AD"
            caption=" Stok Adı"
            :allow-editing="false"
          />
          <DxColumn
            width="150px"
            data-field="KATEGORI"
            caption="Kategori"
            alignment="left"
          />
          <DxColumn
            width="120px"
            data-field="PREPRICE"
            caption="Eski Fiyat"
            alignment="left"
            data-type="number"
          />
          <DxColumn
            width="120px"
            data-field="PRICE"
            caption="Yeni Fiyat"
            alignment="left"
            data-type="number"
          />
          <DxColumn
            width="120px"
            data-field="APRICE"
            caption="Adet Fiyat"
            alignment="left"
            data-type="number"
            format="#,##0.###"
          />
          <DxColumn
            width="120px"
            data-field="MALIYET"
            caption="Maliyet"
            alignment="left"
            data-type="number"
            :visible="maliyetBool"
          />
          <DxColumn
            width="80px"
            data-field="PRICEUNIT"
            caption="Para Birimi"
            alignment="left"
          />
          <DxColumn
            width="120px"
            data-field="KRI_TARIH_1"
            caption="Baş. Tarih"
            alignment="left"
            data-type="date"
            format="dd/MM/yyyy"
          />
          <DxColumn
            width="120px"
            data-field="KRI_TARIH_2"
            caption="Bit. Tarihi"
            alignment="left"
            data-type="date"
            format="dd/MM/yyyy"
          />
          <DxColumn
            width="210px"
            data-field="ONAYSAYISI"
            caption="DURUM"
            alignment="left"
            cell-template="durumStatus"
          />

          <template #durumStatus="{ data }">
            <div>
              <span
                class="flex items-center px-2 py-1 rounded"
                v-if="
                  data.data.AKTARMABEKLIYORMU == 1 &&
                  data.data.AKTARILMISMI == 0
                "
              >
                <div class="h-3 w-3 rounded-full mr-2 bg-warning"></div>
                {{ data.data.ONAYSAYISI }}. Onay Aktarım Bekliyor
              </span>
              <span class="flex items-center px-2 py-1 rounded" v-else>
                <div class="h-3 w-3 rounded-full mr-2 bg-warning"></div>
                {{ data.data.ONAYSAYISI }}. Onay Bekliyor
              </span>
            </div>
          </template>
          <DxColumn
            width="280px"
            caption="İşlemler"
            :allow-editing="false"
            cell-template="duzenleSatir"
            :fixed="true"
            fixedPosition="right"
          />
          <template #duzenleSatir="{ data }">
            <div class="vx-row">
              <div class="vx-col w-full lg:w-3/12" v-if="data.data.DURUM == 0">
                <vs-button
                  v-if="
                    data.data.AKTARMABEKLIYORMU == 1 &&
                    data.data.AKTARILMISMI == 0
                  "
                  size="small"
                  color="warning"
                  class="w-full"
                  style="padding: 5px"
                  @click="aktarBaslat(data.data)"
                  >Aktar</vs-button
                >
                <vs-button
                  v-else
                  size="small"
                  color="success"
                  class="w-full"
                  style="padding: 5px"
                  @click="detay(data.data)"
                  >Onayla</vs-button
                >
              </div>
              <div class="vx-col w-full lg:w-3/12">
                <vs-button
                  v-if="data.data.EKSIKKONTROL == 1"
                  size="small"
                  color="warning"
                  class="w-full"
                  style="padding: 5px"
                  @click="kategoriSec(data.data)"
                  >Kategori Seç</vs-button
                >
              </div>

              <div class="vx-col w-full lg:w-3/12">
                <vs-button
                  size="small"
                  color="danger"
                  class="w-full"
                  style="padding: 5px"
                  @click="iptalSec(data.data)"
                  >İptal</vs-button
                >
              </div>
              <div class="vx-col w-full lg:w-3/12">
                <vs-button
                  v-if="
                    data.data.EKSIKKONTROL == 1 && maliyetyetkiBilgisi == 'var'
                  "
                  size="small"
                  color="black"
                  class="w-full"
                  style="padding: 5px"
                  @click="maliyetGir(data.data)"
                  >Maliyet</vs-button
                >
              </div>
            </div>
          </template>
        </DxDataGrid>
      </div>
    </div>
    <vs-popup
      class="holamundo"
      title="Detay"
      height="auto"
      :active.sync="popupDetay"
    >
      <div class="vx-row">
        <div class="vx-col w-full lg:w-4/12">
          <img :src="seciliSatir.LINK" style="max-height: 400px" />
        </div>
        <div class="vx-col w-full lg:w-2/12"></div>
        <div class="vx-col w-full lg:w-6/12">
          <div class="vx-row">
            <div class="vx-col w-full">
              <vs-card>
                <div class="vx-row">
                  <div class="vx-col w-full">
                    <h5>
                      <b>Ürün Adı:</b>
                      {{ seciliSatir.AD }}
                    </h5>
                  </div>
                </div>
                <div class="vx-row" style="margin-top: 10px">
                  <div class="vx-col w-full">
                    <h5>
                      <b>Ürün Kod:</b>
                      {{ seciliSatir.KOD }}
                    </h5>
                  </div>
                </div>
                <div class="vx-row" style="margin-top: 10px">
                  <div class="vx-col w-full">
                    <h5>
                      <b>Eski Fiyat:</b>
                      {{ seciliSatir.PREPRICE }}
                    </h5>
                  </div>
                </div>
                <div class="vx-row" style="margin-top: 10px">
                  <div class="vx-col w-full">
                    <h5>
                      <b>Yeni Fiyat:</b>
                      {{ seciliSatir.PRICE }}
                    </h5>
                  </div>
                </div>
                <div class="vx-row" style="margin-top: 10px">
                  <div class="vx-col w-full">
                    <h5>
                      <b>Para Birimi:</b>
                      {{ seciliSatir.PRICEUNIT }}
                    </h5>
                  </div>
                </div>
                <div class="vx-row" style="margin-top: 10px">
                  <div class="vx-col w-full">
                    <h5>
                      <b>Başlangıç Tarihi:</b>
                      {{ seciliSatir.KRI_TARIH_1 }}
                    </h5>
                  </div>
                </div>
                <div class="vx-row" style="margin-top: 10px">
                  <div class="vx-col w-full">
                    <h5>
                      <b>Bitiş Tarihi:</b>
                      {{ seciliSatir.KRI_TARIH_2 }}
                    </h5>
                  </div>
                </div>
              </vs-card>
            </div>
          </div>
        </div>
      </div>
      <div class="vx-row">
        <div class="vx-col w-full lg:w-8/12"></div>
        <div class="vx-col w-full lg:w-4/12">
          <vs-button class="w-full" color="success" @click="fiyatOnayla()"
            >Onayla
          </vs-button>
        </div>
      </div>
    </vs-popup>
    <vs-popup
      class="holamundo"
      title="Detay"
      height="auto"
      :active.sync="popupKategori"
    >
      <div class="vx-row">
        <div class="vx-col w-full lg:w-3/12"></div>
        <div class="vx-col w-full lg:w-6/12">
          <vs-select
            autocomplete
            label="Kategori Seç"
            class="w-full"
            v-model="selectedKategori"
          >
            <vs-select-item
              :key="index"
              :value="item"
              :text="item.AD"
              v-for="(item, index) in kategoriler"
            />
          </vs-select>
        </div>
        <div class="vx-col w-full lg:w-3/12"></div>
      </div>
      <div class="vx-row">
        <div class="vx-col w-full lg:w-9/12"></div>
        <div class="vx-col w-full lg:w-3/12">
          <vs-button class="w-full" color="success" @click="kategoriOnayla()"
            >Kategori Seç</vs-button
          >
        </div>
      </div>
    </vs-popup>
    <vs-popup
      class="holamundo"
      title="Eksik Listesi"
      height="auto"
      :active.sync="eksiklerPopup"
    >
      <div class="vx-row">
        <div class="vx-col w-full" style="text-align: center">
          <h4 style="color: red">
            Logo Üzerinden Malzeme Kartındaki Eksiklerin Giderilmesi
            Gereklidir..
          </h4>
          <h4>Eksikler Alttaki Gibidir..</h4>
        </div>
      </div>
      <div class="vx-row" style="margin: 20px">
        <div class="vx-col w-full">
          <hr />
        </div>
      </div>
      <div class="vx-row" v-if="kontrolModel.MIKTAR == 0" style="margin: 20px">
        <div class="vx-col w-full lg:w-3/12"></div>
        <div class="vx-col w-full lg:w-6/12">
          <h4>MIKTAR : YOK ({{ kontrolModel.MIKTAR }})</h4>
          <hr />
        </div>
        <div class="vx-col w-full lg:w-3/12"></div>
      </div>
      <div class="vx-row" v-if="kontrolModel.BRUT == 0" style="margin: 20px">
        <div class="vx-col w-full lg:w-3/12"></div>
        <div class="vx-col w-full lg:w-6/12">
          <h4>BRUT : YOK ({{ kontrolModel.BRUT }})</h4>
          <hr />
        </div>
        <div class="vx-col w-full lg:w-3/12"></div>
      </div>
      <div class="vx-row" v-if="kontrolModel.NET == 0" style="margin: 20px">
        <div class="vx-col w-full lg:w-3/12"></div>
        <div class="vx-col w-full lg:w-6/12">
          <h4>NET : YOK ({{ kontrolModel.NET }})</h4>
          <hr />
        </div>
        <div class="vx-col w-full lg:w-3/12"></div>
      </div>
      <div class="vx-row" v-if="kontrolModel.M3 == 0" style="margin: 20px">
        <div class="vx-col w-full lg:w-3/12"></div>
        <div class="vx-col w-full lg:w-6/12">
          <h4>M3 : YOK ({{ kontrolModel.M3 }})</h4>
          <hr />
        </div>
        <div class="vx-col w-full lg:w-3/12"></div>
      </div>
      <div class="vx-row" v-if="kontrolModel.EN == 0" style="margin: 20px">
        <div class="vx-col w-full lg:w-3/12"></div>
        <div class="vx-col w-full lg:w-6/12">
          <h4>EN : YOK ({{ kontrolModel.EN }})</h4>
          <hr />
        </div>
        <div class="vx-col w-full lg:w-3/12"></div>
      </div>
      <div class="vx-row" v-if="kontrolModel.BOY == 0" style="margin: 20px">
        <div class="vx-col w-full lg:w-3/12"></div>
        <div class="vx-col w-full lg:w-6/12">
          <h4>BOY : YOK ({{ kontrolModel.BOY }})</h4>
          <hr />
        </div>
        <div class="vx-col w-full lg:w-3/12"></div>
      </div>
      <div
        class="vx-row"
        v-if="kontrolModel.YUKSEKLIK == 0"
        style="margin: 20px"
      >
        <div class="vx-col w-full lg:w-3/12"></div>
        <div class="vx-col w-full lg:w-6/12">
          <h4>YUKSEKLIK : YOK ({{ kontrolModel.YUKSEKLIK }})</h4>
          <hr />
        </div>
        <div class="vx-col w-full lg:w-3/12"></div>
      </div>
      <div class="vx-row" v-if="kontrolModel.PALET20 == 0" style="margin: 20px">
        <div class="vx-col w-full lg:w-3/12"></div>
        <div class="vx-col w-full lg:w-6/12">
          <h4>PALET20 : YOK ({{ kontrolModel.PALET20 }})</h4>
          <hr />
        </div>
        <div class="vx-col w-full lg:w-3/12"></div>
      </div>
      <div class="vx-row" v-if="kontrolModel.PALET40 == 0" style="margin: 20px">
        <div class="vx-col w-full lg:w-3/12"></div>
        <div class="vx-col w-full lg:w-6/12">
          <h4>PALET40 : YOK ({{ kontrolModel.PALET40 }})</h4>
          <hr />
        </div>
        <div class="vx-col w-full lg:w-3/12"></div>
      </div>
      <div class="vx-row" v-if="kontrolModel.RESIM == 0" style="margin: 20px">
        <div class="vx-col w-full lg:w-3/12"></div>
        <div class="vx-col w-full lg:w-6/12">
          <h4>RESİM : YOK</h4>
          <hr />
        </div>
        <div class="vx-col w-full lg:w-3/12"></div>
      </div>
      <div class="vx-row" v-if="kontrolModel.AD == ''" style="margin: 20px">
        <div class="vx-col w-full lg:w-3/12"></div>
        <div class="vx-col w-full lg:w-6/12">
          <h4>İNGİLİZCE AD : YOK</h4>
          <hr />
        </div>
        <div class="vx-col w-full lg:w-3/12"></div>
      </div>
    </vs-popup>
    <vs-popup
      class="holamundo"
      title="Aktarılabilecek Kişilerin Listesi"
      height="auto"
      :active.sync="aktarimPopup"
    >
      <div class="vx-row">
        <div class="vx-col sm:w-1/3 w-full"></div>
        <div class="vx-col sm:w-1/3 w-full">
          <div
            class="vx-row"
            v-for="kisi in aktarilabilirKisiler"
            style="margin-top: 15px"
          >
            <vs-button class="w-full" @click="kisiyeAktar(kisi)">{{
              kisi.AD
            }}</vs-button>
          </div>
        </div>
        <div class="vx-col sm:w-1/3 w-full"></div>
      </div>
    </vs-popup>
    <vs-popup title="İptal Nedeni" :active.sync="popupIptal" height="auto">
      <div class="vx-row">
        <div class="vx-col lg:w-8/12">
          <vs-select
            autocomplete
            label="İptal Nedeni Seç *Zorunlu"
            class="w-full"
            v-model="seciliIptalNedeni"
          >
            <vs-select-item
              :key="index"
              :value="item.IPTALNEDENI"
              :text="item.IPTALNEDENI"
              v-for="(item, index) in iptalNedenleri"
            />
          </vs-select>
        </div>

        <div class="vx-col lg:w-4/12">
          <vs-button
            color="success"
            style="margin-top:19px;float right !important"
            icon-pack="feather"
            class="w-full"
            @click="fiyatIptal(seciliFiyat)"
            >Devam</vs-button
          >
        </div>
      </div>
    </vs-popup>

    <vs-popup title="Maliyet Gir" :active.sync="maliyetPopup" height="auto">
      <div class="vx-row">
        <div class="vx-col lg:w-4/12">
          <vs-input
            class="w-full"
            type="number"
            label-placeholder="Maliyet Fiyatı"
            v-model="logoMaliyet"
            disabled
          />
        </div>
        <div class="vx-col lg:w-4/12">
          <vs-button
            color="warning"
            style="margin-top:19px;float right !important"
            icon-pack="feather"
            class="w-full"
            @click="maliyetDoldur()"
            >Maliyeti Gir
          </vs-button>
        </div>

        <div class="vx-col lg:w-4/12">
          <vs-button
            color="danger"
            style="margin-top:19px;float right !important"
            icon-pack="feather"
            class="w-full"
            @click="maliyetGetir()"
            >Logodan Maliyet Getir
          </vs-button>
        </div>
      </div>
      <div class="vx-row mt-2">
        <div class="vx-col lg:w-8/12">
          <vs-input
            class="w-full"
            type="number"
            label-placeholder="Maliyet Fiyatı"
            v-model="seciliSatir.MALIYET"
          />
        </div>

        <div class="vx-col lg:w-4/12">
          <vs-button
            color="success"
            style="margin-top:19px;float right !important"
            icon-pack="feather"
            class="w-full"
            @click="maliyetVer()"
            >Tamam
          </vs-button>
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
  DxItem,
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
import yaziciServisi from "../../yaziciServisi";
var emitter = require("tiny-emitter/instance");
import {
  DxValidator,
  DxRequiredRule,
  DxCompareRule,
  DxEmailRule,
  DxPatternRule,
  DxStringLengthRule,
  DxRangeRule,
  DxAsyncRule,
} from "devextreme-vue/validator";
import vSelect from "vue-select";

function checkImage(element) {
  return new Promise((resolve, reject) => {
    let img = new Image();
    img.src = element.LINK;

    img.onload = function () {
      // Resim varsa
      resolve(true);
    };

    img.onerror = function () {
      // Resim yoksa
      reject(false);
    };
  });
}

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
  },
  data() {
    return {
      pageSizes: [50, 100, 200, 500],
      dataSource: new DataSource({
        store: new ArrayStore({
          data: null,
          key: "ID",
        }),
      }),
      kriterler1: {},
      musteriler: [],
      kriterler: {
        barkod: "",
        kodAdSource: {},
      },
      options: [],
      secilenMusteri: null,
      popupDetay: false,
      seciliSatir: "",
      popupKategori: false,
      kategoriler: [],
      selectedKategori: null,
      kontrolModel: {
        AD: "",
        CODE: "",
        MIKTAR: 0,
        BRUT: 0,
        NET: 0,
        M3: 0,
        EN: 0,
        BOY: 0,
        YUKSEKLIK: 0,
        PALET20: 0,
        PALET40: 0,
        RESIM: 1,
      },
      eksiklerPopup: false,
      aktarimPopup: false,
      aktarilabilirKisiler: [],
      seciliIptalNedeni: "",
      seciliFiyat: "",
      popupIptal: false,
      iptalNedenleri: [],
      butonyetkiBilgisi: "yok",
      maliyetyetkiBilgisi: "yok",
      maliyetPopup: false,
      maliyetBool: false, // Maliyet Görme Yetkisi

      // default maliyet
      logoMaliyet: 0,
    };
  },
  created() {
    this.maliyetbutonbasmaYetkisi();
    this.butonbasmaYetkisi();
    this.getParaBirimleri();
    this.getStatus();
    this.getiptalNedenleri();
  },
  methods: {
    async maliyetDoldur() {
      if (this.logoMaliyet != null) {
        if (this.logoMaliyet > 0) {
          this.seciliSatir.MALIYET = this.logoMaliyet;
        } else {
          this.$vs.notify({
            title: "Hata",
            text: "Henüz aktarılacak maliyet getirilmemiş..",
            color: "red",
            position: "top-center",
          });
        }
      } else {
        this.$vs.notify({
          title: "Hata",
          text: "Henüz aktarılacak maliyet getirilmemiş..",
          color: "red",
          position: "top-center",
        });
      }
    },
    async maliyetGetir() {
      this.$vs.loading();
      this.kriterler1 = {
        metin1: this.seciliSatir.KOD,
        queryKey: "FiiliMaliyetGetir",
      };
      await this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then(async (response) => {
          if (response.status == 200) {
            this.$vs.loading.close();
            var satirlar = JSON.parse(response.data.data.dataJson);
            var satir = satirlar[0].MALIYET;
            if (satir == null) {
              this.$vs.notify({
                title: "Hata",
                text: "Son Ay da geçerli maliyet bulunamadı...!",
                color: "red",
                position: "top-center",
              });
              return;
            } else {
              this.logoMaliyet = satir;
            }
          }
        })
        .catch((error) => {
          this.$vs.loading.close();
          this.$vs.notify({
            title: "Hata",
            text: error.response.data.Message,
            color: "red",
            position: "top-center",
          });
        });
    },
    async maliyetVer() {
      if (
        this.seciliSatir.MALIYET == 0 ||
        this.seciliSatir.MALIYET == null ||
        this.seciliSatir.MALIYET == undefined
      ) {
        notify("Maliyet Boş Olamaz !!", "error", 3000);
        return;
      }
      this.kriterler1 = {
        metin1: this.seciliSatir.EVRAKNO,
        metin2: this.seciliSatir.MALIYET.toString(),
        queryKey: "FiyatOnayUrunMaliyetUpdate",
      };
      await this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then(async (response) => {
          if (response.status == 200) {
            this.maliyetPopup = false;

            this.$vs.loading.close();
          }
        })
        .catch((error) => {
          this.$vs.loading.close();
          this.$vs.notify({
            title: "Hata",
            text: error.response.data.Message,
            color: "red",
            position: "top-center",
          });
        });
    },
    async maliyetGir(data) {
      this.seciliSatir = data;
      this.logoMaliyet = 0;
      this.maliyetPopup = true;
    },
    async SenkronizeEt() {
      this.$vs.loading();
      this.kriterler1 = {
        name: "OkuYaz_LogoStokKartBilgileri",
        id: 114,
      };
      await this.$http
        .post("ScheduledTask/RunJobModel", this.kriterler1)
        .then(async (response) => {
          if (response.status == 200) {
            this.$vs.dialog({
              color: "success",
              title: "Bilgilendirme",
              text: "Bu işlem birkaç dakika sürebilir. Lütfen biraz bekledikten sonra tekrar listeleme yapıp onay vermeyi deneyiniz.",
              acceptText: "Tamam",
              accept: null,
            });
            var satirlar = JSON.parse(response.data.data.dataJson);
            // console.log(satirlar);
            this.$vs.loading.close();
          }
        })
        .catch((error) => {
          this.$vs.loading.close();
          this.$vs.notify({
            title: "Hata",
            text: error.response.data.Message,
            color: "red",
            position: "top-center",
          });
        });
    },
    async iptalSec(data) {
      this.seciliFiyat = data;
      this.seciliIptalNedeni = "";
      this.popupIptal = true;
    },
    async fiyatIptal(data) {
      // fiyat iptal alanı

      if (this.seciliIptalNedeni == "" || this.seciliIptalNedeni == null) {
        notify("Lütfen İptal Nedeni Seçiniz..!", "error", 3000);
        return;
      } else {
        this.popupIptal = false;
      }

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
            metin2: data.TRNUM,
            metin3: this.seciliIptalNedeni,
          };

          await this.$http
            .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
            .then(async (response) => {
              if (response.status == 200) {
                this.dataSource.store().remove(data.ID);
                this.dataSource.reload();
                this.$vs.loading.close();
                this.$vs.dialog({
                  color: "success",
                  title: "Başarılı",
                  text: "İptal başarılı",
                  acceptText: "Kapat",
                  accept: null,
                });
              } else {
                this.$vs.loading.close();
                this.$vs.dialog({
                  color: "danger",
                  title: "Hata",
                  text: "İptal başarısız",
                  acceptText: "Kapat",
                  accept: null,
                });
              }
            });
        },
      });
    },

    async kisiyeAktar(data) {
      this.$vs.loading();
      var satirmodel = {
        MUSTERIADI: this.seciliSatir.MUSTERIADI,
        MUSTERIKODU: this.seciliSatir.MUSTERIKOD,
        KOD: this.seciliSatir.KOD,
        PREPRICE: this.seciliSatir.PREPRICE,
        PRICE: this.seciliSatir.PRICE,
        PRICEUNIT: this.seciliSatir.PRICEUNIT,
        KRI_TARIH_1: this.seciliSatir.KRI_TARIH_1,
        KRI_TARIH_2: this.seciliSatir.KRI_TARIH_2,
        TRNUM: this.seciliSatir.TRNUM,
        EVRAKNO: this.seciliSatir.EVRAKNO,
        BILGIMAIL: this.seciliSatir.BILGIMAIL,
        FWID: this.seciliSatir.FWID,
        KIME: data.KOD,
      };
      var list = [];
      list.push(satirmodel);
      var jsonmodel = {
        DATA: list,
      };

      var jsonconvert = JSON.stringify(jsonmodel);
      var request = {
        FunctionName: "d7kRun",
        MacroName: "D7KSUP007",
        JsonParams: jsonconvert,
        MacroKey: "WorkFlowOnayYonlendirme",
      };
      await this.$http
        .post("Com/RunMacroWithAuth", request)
        .then((response0) => {
          var response = JSON.parse(response0.data.data);
          if (response.result == true) {
            this.$vs.notify({
              title: "Başarılı",
              text: "İşlem Başarılı.",
              color: "success",
              position: "top-center",
            });

            this.dataSource.store().remove(this.seciliSatir.ID);
            this.dataSource.reload();
            this.$vs.loading.close();
            this.aktarimPopup = false;
          } else {
            this.$vs.loading.close();
            this.$vs.notify({
              title: "Hata",
              text:
                "İşlem Hatalı Lütfen Tekrar Deneyiniz !!" + response.message,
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
            text: "İşlem Hatalı Lütfen Tekrar Deneyiniz !" + response.message,
            color: "danger",
            position: "top-center",
          });
        });
    },
    async aktarBaslat(data) {
      this.$vs.loading();
      this.kriterler1 = {
        metin1: data.NOTES,
        queryKey: "AktarimKullaniciListesi",
      };
      await this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then(async (response) => {
          if (response.status == 200) {
            var satirlar = JSON.parse(response.data.data.dataJson);
            this.seciliSatir = data;
            this.aktarilabilirKisiler = satirlar;
            this.aktarimPopup = true;
            this.$vs.loading.close();
          }
        })
        .catch((error) => {
          this.$vs.loading.close();
          this.$vs.notify({
            title: "Hata",
            text: error.response.data.Message,
            color: "red",
            position: "top-center",
          });
        });
    },
    async kategoriOnayla() {
      if (
        this.selectedKategori.KOD == undefined ||
        this.selectedKategori.KOD == null ||
        this.selectedKategori.KOD == ""
      ) {
        notify("Lütfen Kategori Seçiniz..!", "error", 2000);
        return;
      }
      this.kriterler1 = {
        metin1: this.seciliSatir.KOD.trim(),
        metin2: this.selectedKategori.KOD,
        queryKey: "FiyatOnayUrunKategoriUpdate",
      };
      await this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then(async (response) => {
          if (response.status == 200) {
            this.popupKategori = false;
            this.seciliSatir.KATEGORI = this.selectedKategori.AD;
            this.$vs.loading.close();
          }
        })
        .catch((error) => {
          this.$vs.loading.close();
          this.$vs.notify({
            title: "Hata",
            text: error.response.data.Message,
            color: "red",
            position: "top-center",
          });
        });
    },
    async kategoriSec(element) {
      this.kriterler1 = {
        metin1: "GECOUST",
        metin2: "STKGK4",
        queryKey: "DinamikGrupDataGetir",
      };
      await this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then(async (response) => {
          if (response.status == 200) {
            this.kategoriler = JSON.parse(response.data.data.dataJson);
            this.selectedKategori = element.KATEGORI;
            this.seciliSatir = element;
            this.popupKategori = true;
            this.$vs.loading.close();
          }
        })
        .catch((error) => {
          this.$vs.loading.close();
          this.$vs.notify({
            title: "Hata",
            text: error.response.data.Message,
            color: "red",
            position: "top-center",
          });
        });
    },
    async fiyatOnayla() {
      if (this.seciliSatir.KATEGORI != "DIGER") {
        if (
          this.seciliSatir.KRI_TARIH_1 == "" ||
          this.seciliSatir.KRI_TARIH_1 == null
        ) {
          notify("Fiyat Başlangıç Tarihi Boş Olamaz..!", "error", 3000);
          return;
        }
        if (
          this.seciliSatir.KRI_TARIH_2 == "" ||
          this.seciliSatir.KRI_TARIH_2 == null
        ) {
          notify("Fiyat Bitiş Tarihi Boş Olamaz..!", "error", 3000);
          return;
        }
      }

      this.$vs.loading();
      var satirmodel = {
        MUSTERIADI: this.seciliSatir.MUSTERIADI,
        MUSTERIKODU: this.seciliSatir.MUSTERIKOD,
        KOD: this.seciliSatir.KOD,
        PREPRICE: this.seciliSatir.PREPRICE,
        PRICE: this.seciliSatir.PRICE,
        PRICEUNIT: this.seciliSatir.PRICEUNIT,
        KRI_TARIH_1: this.seciliSatir.KRI_TARIH_1,
        KRI_TARIH_2: this.seciliSatir.KRI_TARIH_2,
        TRNUM: this.seciliSatir.TRNUM,
        EVRAKNO: this.seciliSatir.EVRAKNO,
        BILGIMAIL: this.seciliSatir.BILGIMAIL,
        ONAYBITTIMI: this.seciliSatir.ONAYBITTIMI,
        FWID: this.seciliSatir.FWID,
      };
      var list = [];
      list.push(satirmodel);
      var jsonmodel = {
        DATA: list,
      };

      var jsonconvert = JSON.stringify(jsonmodel);
      var request = {
        FunctionName: "d7kRun",
        MacroName: "D7KSUP007",
        JsonParams: jsonconvert,
        MacroKey: "WorkFlowFiyatOnay",
      };

      await this.$http
        .post("Com/RunMacroWithAuth", request)
        .then((response0) => {
          var response = JSON.parse(response0.data.data);
          if (response.result == true) {
            this.$vs.notify({
              title: "Başarılı",
              text: "İşlem Başarılı.",
              color: "success",
              position: "top-center",
            });

            this.dataSource.store().remove(this.seciliSatir.ID);
            this.dataSource.reload();
            this.$vs.loading.close();
            this.popupDetay = false;
          } else {
            this.$vs.loading.close();
            this.$vs.notify({
              title: "Hata",
              text:
                "İşlem Hatalı Lütfen Tekrar Deneyiniz !!" + response.message,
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
            text: "İşlem Hatalı Lütfen Tekrar Deneyiniz !" + response.message,
            color: "danger",
            position: "top-center",
          });
        });
    },

    // BUrada kontrol pasiff...
    async eksikKontrol(data) {
      this.kontrolModel.AD = data.AD;
      this.kontrolModel.CODE = data.CODE;
      this.kontrolModel.MIKTAR = data.MIKTAR;
      this.kontrolModel.BRUT = data.BRUT;
      this.kontrolModel.NET = data.NET;
      this.kontrolModel.M3 = data.M3;
      this.kontrolModel.EN = data.EN;
      this.kontrolModel.BOY = data.BOY;
      this.kontrolModel.YUKSEKLIK = data.YUKSEKLIK;
      this.kontrolModel.PALET20 = data.PALET20;
      this.kontrolModel.PALET40 = data.PALET40;
      this.kontrolModel.RESIM = 1;

      // Aşamaya göre kontrol dinamik olarak yapılıyor
      if (this.seciliSatir.EKSIKKONTROL == 1) {
        try {
          await checkImage(this.seciliSatir);
        } catch (error) {
          // Resim yoksa Hata alır.
          this.kontrolModel.RESIM = 0;
        }

        if (
          this.kontrolModel.MIKTAR == 0 ||
          this.kontrolModel.BRUT == 0 ||
          this.kontrolModel.NET == 0 ||
          this.kontrolModel.M3 == 0 ||
          this.kontrolModel.EN == 0 ||
          this.kontrolModel.BOY == 0 ||
          this.kontrolModel.YUKSEKLIK == 0 ||
          this.kontrolModel.PALET20 == 0 ||
          this.kontrolModel.PALET40 == 0 ||
          this.kontrolModel.RESIM == 0 ||
          this.kontrolModel.AD == ""
        ) {
          this.eksiklerPopup = true;
        } else {
          this.popupDetay = true;
        }
      } else {
        this.popupDetay = true;
        return;
      }
    },
    async detay(element) {
      if (element.EKSIKKONTROL == 1) {
        if (element.KATEGORI == "" || element.KATEGORI == null) {
          this.$vs.dialog({
            type: "confirm",
            color: "danger",
            title: `Uyarı`,
            text: "Ürünün Kategorisi Yok Önce Kategori Seçmeniz Gerekiyor..!",
            acceptText: "Kategori Seç",
            cancelText: "Vazgeç",
            accept: async () => {
              this.kategoriSec(element);
            },
          });
          return;
        }
        if (
          element.MALIYET == 0 ||
          element.MALIYET == null ||
          element.MALIYET == undefined
        ) {
          notify("Maliyet Boş Olamaz !!", "error", 3000);
          return;
        }
      }

      this.kriterler1 = {
        metin1: element.KOD.trim(),
        queryKey: "FiyatOnayMalzemeKartiKontrolu",
      };
      await this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then(async (response) => {
          if (response.status == 200) {
            this.seciliSatir = element;
            var satirlar = JSON.parse(response.data.data.dataJson);
            var satir = satirlar[0];

            if (element.KATEGORI != "" || element.KATEGORI != null) {
              if (element.KATEGORI.trim() == "DIGER") {
                this.popupDetay = true;
                return;
              }
            }
            this.eksikKontrol(satir);
          }
        })
        .catch((error) => {
          this.$vs.loading.close();
          this.$vs.notify({
            title: "Hata",
            text: error.response.data.Message,
            color: "red",
            position: "top-center",
          });
        });
    },
    async Listele() {
      this.dataSource = new DataSource({
        store: new ArrayStore({
          data: null,
          key: "ID",
        }),
      });
      this.$vs.loading();
      this.kriterler1 = {
        queryKey: "MusterininFiyatListesiSatirlari",
      };
      await this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then(async (response) => {
          if (response.status == 200) {
            this.$vs.notify({
              color: "success",
              title: "Başarılı",
              text: "İşlem Başarılı",
            });
            var satirlar = JSON.parse(response.data.data.dataJson);
            satirlar.forEach((or) => {
              or.LINK =
                "https://document.d7ksuper.com/Dokuman/linkal/ucantay/" +
                or.KOD.substring(0, 8) +
                ".png";
              this.dataSource
                .store()
                .insert(or)
                .then(() => this.dataSource.reload());
            });
            this.$vs.loading.close();
          }
        })
        .catch((error) => {
          this.$vs.loading.close();
          this.$vs.notify({
            title: "Hata",
            text: error.response.data.Message,
            color: "red",
            position: "top-center",
          });
        });
    },
    /* klavyeden select işlemi için metod */
    async getStatus() {
      this.statusler = [
        { KOD: "0", AD: "Onay Bekliyor" },
        { KOD: "1", AD: "Onaylı" },
        { KOD: "5", AD: "İptal" },
        { KOD: "9", AD: "Tümü" },
      ];
      this.krtstatus = this.krtstatus = this.statusler.filter(
        (s) => s.KOD == "9"
      )[0].KOD;
    },
    async getParaBirimleri() {
      if (this.parabirimleri == null) {
        this.kriterler1 = {
          metin1: "GECOUST",
          metin2: "*PUNIT",
          queryKey: "DinamikGrupDataGetir",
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
    async getiptalNedenleri() {
      if (this.parabirimleri == null) {
        this.kriterler1 = {
          queryKey: "FiyatOnayIptalNedenleri",
        };
        var response = await this.$http.post(
          "v1/Dynamic/GetQueryReplaceData",
          this.kriterler1
        );
        var list = JSON.parse(response.data.data.dataJson);
        if (response !== null) {
          for (var i = 0; i < list.length; i++) {
            var req = {
              IPTALNEDENI: list[i].KOD,
            };

            this.iptalNedenleri.push(req);
          }
        }
      }
    },
    async butonbasmaYetkisi() {
      var userData = JSON.parse(localStorage.getItem("UserData"));
      var customerIdCode = userData.companies[0].customerId;
      this.$http
        .get("v1/User/GetComponentSettings?Id=" + customerIdCode)
        .then((cevapYetkisi) => {
          var yetkiKontrol = cevapYetkisi.data.data;
          //console.log(this.butonyetkiBilgisi);
          yetkiKontrol.forEach((or) => {
            if (or.key == "SenkronizasyonButonGormeYetkisi") {
              if (or.value.includes(userData.email)) {
                this.butonyetkiBilgisi = "var";
                // console.log(this.butonyetkiBilgisi);
              }
              if (or.value == userData.email) {
                this.butonyetkiBilgisi = "var";
                //  console.log(this.butonyetkiBilgisi);
              }
            }
          });
        });
      //console.log(this.butonyetkiBilgisi);
      return;
    },
    async maliyetbutonbasmaYetkisi() {
      var userData = JSON.parse(localStorage.getItem("UserData"));
      var customerIdCode = userData.companies[0].customerId;
      this.$http
        .get("v1/User/GetComponentSettings?Id=" + customerIdCode)
        .then((cevapYetkisi) => {
          var yetkiKontrol = cevapYetkisi.data.data;

          yetkiKontrol.forEach((or) => {
            if (or.key == "MaliyetGirmeButonYetkisi") {
              if (or.value.includes(userData.email)) {
                this.maliyetyetkiBilgisi = "var";
                this.maliyetBool = true;
              }
              if (or.value == userData.email) {
                this.maliyetyetkiBilgisi = "var";
                this.maliyetBool = true;
              }
            }
          });
        });

      return;
    },
  },
};
</script>

<style lang="scss">
@import "@/assets/scss/vuexy/pages/profile.scss";
</style>
