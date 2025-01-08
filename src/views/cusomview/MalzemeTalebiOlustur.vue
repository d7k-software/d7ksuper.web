<template>
  <div>
    <div class="vx-row">
      <div class="vx-col w-full lg:w-1/12">
        <div class="vx-col w-full" style="margin-left: 3%">
          <span>Evrak No</span>
        </div>
        <vs-input
          disabled
          class="w-full"
          style="width: 100% !important; margin-left: 3%"
          placeholder="Evrak No"
          v-model="evrakNo"
        />
      </div>
      <div class="vx-col w-full lg:w-3/12">
        <div class="vx-col w-full" style="margin-left: 3%">
          <span>Açıklama</span>
        </div>
        <vs-input
          class="w-full"
          style="width: 100% !important; margin-left: 3%"
          placeholder="Açıklama"
          v-model="evrakAciklama"
        />
      </div>
      <div class="vx-col w-full lg:w-2/12">
        <div class="vx-col w-full" style="margin-left: 3%">
          <span>Talep Eden Bölüm</span>
        </div>
        <vs-select
          autocomplete
          class="selectExample"
          label=""
          v-model="talepBolumu"
          width="100%"
        >
          <vs-select-item
            :key="index"
            :value="item.BOLUMKOD"
            :text="item.BOLUMAD"
            v-for="(item, index) in talepBolumleri"
          />
        </vs-select>
      </div>
      <div class="vx-col w-full lg:w-2/12">
        <div class="vx-col w-full" style="margin-left: 3%">
          <span>Veren Depo</span>
        </div>
        <vs-select
          autocomplete
          class="selectExample"
          label=""
          v-model="verenDepoKod"
          width="100%"
          :disabled="aktifKontrol"
        >
          <vs-select-item
            :key="index"
            :value="item.Code"
            :text="item.Code + ' - ' + item.Name"
            v-for="(item, index) in verenDepolar"
          />
        </vs-select>
      </div>
      <div class="vx-col w-full lg:w-2/12">
        <div class="vx-col w-full" style="margin-left: 3%">
          <span>Alan Depo</span>
        </div>
        <vs-select
          autocomplete
          class="selectExample"
          label=""
          v-model="alanDepoKod"
          width="100%"
        >
          <vs-select-item
            :key="index"
            :value="item.Code"
            :text="item.Code + ' - ' + item.Name"
            v-for="(item, index) in alanDepolar"
          />
        </vs-select>
      </div>
      <div class="vx-col lg:w-2/12">
        <vs-button
          style="
            float: right !important;
            margin-top: 6% !important;
            padding: 10px;
          "
          color="warning"
          class="lg:w-full"
          @click="temizleEvrak()"
          >Ekranı Temizle</vs-button
        >
      </div>
    </div>
    <div class="vx-row" style="margin-top: 10px">
      <div class="vx-col w-full lg:w-5/12">
        <label>Ürün Seç</label>
        <v-select
          label="AD"
          @input="kodAdSourceCikis"
          :filterable="false"
          :options="options"
          :getOptionLabel="(options) => options.AD"
          @search="onSearch"
          v-model="kriterler.kodAdSource"
          style="width: 100%; height: 30px"
        >
          <template slot="no-options"> Ürün ara.. </template>
          <template slot="option" slot-scope="option">
            <div class="d-center">
              <b> {{ option["KOD"] }} </b> -
              {{ option["AD"] }}
            </div>
          </template>
          <template slot="selected-option" slot-scope="option">
            <div class="selected d-center">
              {{ option["AD"] }}
            </div>
          </template>
        </v-select>
      </div>
      <div class="vx-col w-full lg:w-5/12" style="margin-top: 10px">
        <label>Barkod Okuma</label>
        <vx-input-group
          class="mb-base"
          prependClasses="border border-solid border-grey border-r-0"
        >
          <template slot="prepend">
            <div class="prepend-text" @click="BarcodeRead()">
              <a class="flex items-center text-sm">
                <feather-icon icon="CameraIcon" svgClasses="w-5 h-5" />
              </a>
            </div>
          </template>
          <vs-input
            placeholder="Barkod"
            v-model="barcodeCode"
            @input="barcodeCikis()"
            icon-no-border
            class="w-full"
          />
        </vx-input-group>
      </div>
      <div class="vx-col w-full lg:w-2/12" style="margin-top: 20px">
        <vs-button
          color="success"
          class="w-full"
          style="float: center"
          @click="evrakYukle()"
          >Evrak Yükle
        </vs-button>
      </div>
    </div>
    <div class="vx-row" style="margin-top: 10px">
      <div class="vx-col lg:w-10/12" style="overflow: auto">
        <DxDataGrid
          id="gridContainer"
          ref="Detay1Gridi"
          :data-source="dataSource"
          :show-borders="true"
          :remote-operations="false"
          column-resizing-mode="widget"
          :column-min-width="100"
        >
          <DxEditing
            :allow-updating="true"
            :allow-adding="false"
            :allow-deleting="false"
            mode="cell"
          />

          <DxPaging :enabled="false" />
          <DxColumn data-field="ID" caption="ID" :visible="false" />
          <DxColumn
            :width="180"
            data-field="KOD"
            caption="Stok Kodu"
            :allow-editing="false"
          />

          <DxColumn data-field="AD" caption="Stok Adı" :allow-editing="false" />

          <DxColumn
            :width="105"
            cellTemplate="acikkapaliTemp"
            caption="Açık / Kapalı"
          ></DxColumn>
          <template #acikkapaliTemp="{ data }">
            <div class="vx-row">
              <div class="vx-col w-full">
                <vx-tooltip text="Kapalı" v-if="data.data.ACIKKAPALI === '1'">
                  <vs-button
                    style="margin-left: 5px"
                    radius
                    color="dark"
                    type="filled"
                    icon-pack="feather"
                    icon="icon-activity"
                    @click="acikKapaliClick(data)"
                  ></vs-button>
                </vx-tooltip>
                <vx-tooltip text="Açık" v-else>
                  <vs-button
                    style="margin-left: 5px"
                    radius
                    color="success"
                    type="filled"
                    icon-pack="feather"
                    icon="icon-activity"
                    @click="acikKapaliClick(data)"
                  ></vs-button>
                </vx-tooltip>
              </div>
            </div>
          </template>
          <DxColumn
            :width="150"
            data-field="STOK"
            caption="Cep Depo Stok M."
            alignment="right"
            format="#,##0.###"
            dataType="number"
            :allow-editing="false"
          >
          </DxColumn>
          <DxColumn
            :width="150"
            data-field="STOKVEREN"
            caption="V.D. Stok M."
            alignment="right"
            format="#,##0.###"
            dataType="number"
            :allow-editing="false"
          >
          </DxColumn>
          <DxColumn
            :width="150"
            data-field="MIKTAR"
            caption="Miktar"
            alignment="right"
            format="#,##0.###"
            dataType="number"
          >
          </DxColumn>
          <DxColumn
            :width="150"
            data-field="BAKIYE"
            caption="Bakiye"
            alignment="right"
            format="#,##0.###"
            dataType="number"
            :allow-editing="false"
          >
          </DxColumn>
          <DxColumn
            :width="150"
            data-field="KAPANAN"
            caption="Kapanan"
            alignment="right"
            format="#,##0.###"
            dataType="number"
            :allow-editing="false"
          >
          </DxColumn>
          <DxColumn
            data-field="ACIKLAMA"
            caption="Açıklama"
            :allow-editing="false"
          />
          <DxColumn
            caption="İşlemler"
            cell-template="settingTemplate"
            :width="110"
          />
          <template #settingTemplate="{ data }">
            <div class="flex flex-wrap">
              <vx-tooltip text="Açıklama">
                <vs-button
                  color="success"
                  radius
                  style="margin-left: 5px"
                  @click="onay(data)"
                  icon-pack="feather"
                  icon="icon-edit"
                >
                </vs-button>
              </vx-tooltip>
              <vx-tooltip text="Sil">
                <vs-button
                  style="margin-left: 5px"
                  radius
                  color="danger"
                  type="filled"
                  icon-pack="feather"
                  icon="icon-delete"
                  @click="
                    () => {
                      popupDeleteQuestion = true;
                      selectedQuestion = data.data;
                    }
                  "
                ></vs-button>
              </vx-tooltip>
            </div>
          </template>
        </DxDataGrid>
      </div>
      <div class="vx-col lg:w-2/12">
        <div class="vx-row" style="margin-top: 10px">
          <div class="vx-col w-full">
            <vs-button
              :disabled="evrakNo != ''"
              style="float: right !important; margin-top: 6% !important"
              color="danger"
              class="lg:w-full"
              @click="evrakOlustur()"
              >Evrak Oluştur</vs-button
            >
          </div>
          <div class="vx-col w-full">
            <!-- :disabled="evrakNo == ''" -->
            <vs-button
              :disabled="evrakNo == ''"
              style="float: right !important; margin-top: 6% !important"
              color="success"
              class="lg:w-full"
              @click="evrakGuncelle()"
              >Evrak Kaydet</vs-button
            >
          </div>
          <div class="vx-col w-full">
            <!-- :disabled="evrakNo == ''" -->
            <vs-button
              :disabled="evrakNo == ''"
              style="float: right !important; margin-top: 6% !important"
              color="grey"
              class="lg:w-full"
              @click="evrakYazdir()"
              >Evrak Yazdır</vs-button
            >
          </div>
        </div>
      </div>
    </div>
    <vs-popup
      class="holamundo"
      title="Barkod Okutma"
      :active.sync="popupCamera"
    >
      <div class="vx-row">
        <div class="vx-col w-full">
          <BarcodeCamera @listener="listener" v-if="this.popupCamera == true" />
        </div>
      </div>
      <div class="vx-row" style="margin-top: 10px">
        <div class="vx-col w-full">
          <vs-button
            color="orange"
            class="w-full"
            style="float: center"
            @click="CamClose()"
            >Kapat
          </vs-button>
        </div>
      </div>
    </vs-popup>
    <vs-popup
      class="holamundo"
      title="Uyarı"
      height="auto"
      :active.sync="popupDeleteQuestion"
      ><div class="text" style="margin: 5% !important">
        <p style="text-align: center !important">
          <b> Silme İşlemi Yapmak İstediğinize Emin Misiniz?</b>
        </p>
      </div>

      <div class="vx-row" style="margin: 5% !important">
        <div class="vx-col sm:w-1/2 w-full">
          <vs-button
            color="success"
            type="border"
            class="w-full"
            @click="deleteQuestion()"
            >Evet</vs-button
          >
        </div>
        <div class="vx-col sm:w-1/2 w-full">
          <vs-button
            class="w-full"
            color="danger"
            type="border"
            @click="closePopup()"
            >Hayır</vs-button
          >
        </div>
      </div>
    </vs-popup>
    <vs-popup
      class="holamundo"
      title="Evrak Yükle"
      fullscreen
      :active.sync="popupEvrakYukle"
    >
      <div class="vx-row w-full">
        <div class="vx-col w-full lg:w-7/12" style="float: right"></div>
        <div class="vx-col w-full lg:w-2/12" style="float: right">
          <vs-switch v-model="oneriStatu" style="width: 80%; margin-top: 3%">
            <span slot="on">Açık</span>
            <span slot="off">Kapalı</span>
          </vs-switch>
        </div>
        <div class="vx-col w-full lg:w-3/12" style="float: right">
          <vs-button class="w-full" @click="evraklariGetir()"
            >LİSTELE</vs-button
          >
        </div>
      </div>
      <div class="vx-row w-full" style="margin-top: 10px">
        <div class="vx-col w-full">
          <DxDataGrid
            id="gridContainer"
            :data-source="evrakdataSource"
            :remote-operations="false"
            :column-min-width="50"
            :allow-column-reordering="true"
            :allow-column-resizing="true"
            :column-auto-width="true"
            :show-row-lines="true"
            :show-column-lines="true"
            :show-borders="true"
          >
            <DxHeaderFilter :visible="true" />
            <DxFilterRow :visible="true" />
            <DxFilterPanel :visible="true" />
            <DxEditing
              :allow-updating="false"
              :allow-adding="false"
              :allow-deleting="false"
              mode="popup"
            />
            <DxPaging :enabled="false" />
            <DxColumn data-field="ID" caption="ID" />
            <DxColumn
              data-field="TALEPEDENBOLUM"
              caption="Talep Eden Bölüm"
              :allow-editing="false"
              :width="50"
            />
            <DxColumn
              data-field="TALEPEDENUSER"
              caption="Talep Eden Kullanıcı"
              :allow-editing="false"
              :width="150"
            />
            <DxColumn
              data-field="CREATEDATETIME"
              caption="Olusturma Tarihi"
              format="dd/MM/yyyy - hh:mm"
              :allow-editing="false"
              data-type="date"
              :width="80"
            />
            <DxColumn
              data-field="VERENDEPOAD"
              caption="Veren Depo"
              :allow-editing="false"
              :width="150"
            />
            <DxColumn
              data-field="ALANDEPOAD"
              caption="Alan Depo"
              :allow-editing="false"
              :width="150"
            />

            <DxColumn
              data-field="ACIKLAMA"
              caption="Açıklama"
              :allow-editing="false"
              :width="150"
            />

            <DxColumn
              caption="İşlemler"
              cell-template="settingTemplate"
              :width="50"
            />
            <template #settingTemplate="{ data }">
              <div class="flex flex-wrap">
                <vx-tooltip text="Yükle">
                  <vs-button
                    style="margin-left: 5px"
                    radius
                    color="success"
                    type="filled"
                    icon-pack="feather"
                    icon="icon-send"
                    @click="seciliEvrakYukle(data.data)"
                  ></vs-button>
                </vx-tooltip>
              </div>
            </template>
          </DxDataGrid>
        </div>
      </div>
    </vs-popup>
    <vs-prompt
      @cancel="clearValMultiple"
      @accept="acceptAlert"
      is-valid="true"
      accept-text="Tamam"
      cancel-text="Vazgeç"
      title="Açıklama"
      :active.sync="activePrompt"
    >
      <div class="con-exemple-prompt">
        Satır Açıklaması
        <vs-textarea v-model="satirAciklama" class="mt-4 mb-2 w-full" />
      </div>
    </vs-prompt>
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
import DataSource from "devextreme/data/data_source";
import ArrayStore from "devextreme/data/array_store";
import Field from "./customSelect/Field";
import Item from "./customSelect/Item";
import DxSelectBox from "devextreme-vue/select-box";
import DxTextArea from "devextreme-vue/text-area";
import DxTextBox from "devextreme-vue/text-box";
import BarcodeCamera from "./camera/cameraComponent.vue";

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

export default {
  props: ["url", "comp"],
  components: {
    DxCheckBox,
    DxPopup,
    DxScrollView,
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
    BarcodeCamera,
    ArrayStore,
    DataSource,
  },
  data() {
    return {
      dataSource: new DataSource({
        store: new ArrayStore({
          data: null,
        }),
        onLoadingChanged: (isLoading) => {
          if (isLoading) {
            this.checkControl();
          }
        },
      }),
      evrakdataSource: new DataSource({
        store: new ArrayStore({
          data: null,
        }),
      }),
      popupEvrakYukle: false,
      popupDeleteQuestion: false,
      talepedenEmail: "",
      talepBolumleri: [],
      verenDepolar: [],
      alanDepolar: [],
      selectedQuestion: [],
      selectedEvrak: [],
      talepBolumu: "",
      verenDepoKod: null,
      verenDepoAd: "",
      verenDepoMail: "",
      alanDepoKod: null,
      alanDepoAd: "",
      alanDepoMail: "",
      evrakNo: "",
      evrakNoSend: "",
      evrakAciklama: "",
      evrakKayitTarihi: "",
      //barcode
      barcodeCode: "",
      popupCamera: false,
      oneriStatu: true,
      //kodadsource
      kriterler: {
        barkod: "",
        kodAdSource: {},
      },
      activePrompt: false,
      options: [],
      kriterler1: {},
      pageSizes: [20, 50, 100, 200, 500],
      satirAciklama: "",
      seciliSatir: [],
      aktifKontrol: false,
      arrayCont: "",
      verenBuyukSatirlar: [],
    };
  },
  methods: {
    checkControl() {
      if (this.dataSource.store()._array.length > 0) {
        this.aktifKontrol = true;
      } else {
        this.aktifKontrol = false;
      }
    },
    acceptAlert() {
      this.dataSource.store()._array.forEach((or) => {
        if (or.KOD == this.seciliSatir.KOD) {
          or.ACIKLAMA = this.satirAciklama;
          this.dataSource.reload();
        }
      });
    },
    clearValMultiple() {
      this.satirAciklama = "";
    },
    onay(data) {
      this.seciliSatir = data.data;
      this.activePrompt = true;
      this.satirAciklama = "";
      this.satirAciklama = data.data.ACIKLAMA.trim();
    },

    async seciliEvrakYukle(data) {
      this.popupEvrakYukle = false;
      this.talepBolumu = data.TALEPEDENBOLUM;
      this.verenDepoAd = data.VERENDEPOAD;
      this.verenDepoKod = data.VERENDEPOKOD;
      this.alanDepoAd = data.ALANDEPOAD;
      this.alanDepoKod = data.ALANDEPOKOD;
      this.evrakNo = data.TALEPEDENBOLUM.trim() + " - " + data.ID;
      this.evrakNoSend = data.ID;
      this.evrakAciklama = data.ACIKLAMA;
      this.evrakKayitTarihi = data.CREATEDATETIME;

      this.dataSource = new DataSource({
        store: new ArrayStore({
          data: null,
        }),
        onLoadingChanged: (isLoading) => {
          if (isLoading) {
            this.checkControl();
          }
        },
      });
      var request = {
        queryKey: "MalzemeTalebiOlusturEvrakListesiGetir",
        args: [
          {
            key: "@EVRAKID",
            value: data.ID.toString(),
          },
        ],
      };
      this.$http
        .post("v1/Dynamic/GetAllWithParams", request)
        .then((response) => {
          if (response.status == 200) {
            var satirlar = JSON.parse(response.data.data.dataJson);
            satirlar.forEach((or) => {
              this.dataSource
                .store()
                .insert(or)
                .then(() => this.dataSource.reload());
            });
          }
        })
        .catch((error) => {
          this.$vs.notify({
            title: "Hata",
            text: error.response.data,
            color: "danger",
            position: "top-center",
          });
        });
    },
    async evrakYukle() {
      this.popupEvrakYukle = true;
    },
    async evraklariGetir() {
      this.evrakdataSource = new DataSource({
        store: new ArrayStore({
          data: null,
        }),
      });
      this.kriterler1 = {
        metin1: this.oneriStatu == true ? "A" : "K",
        queryKey: "MalzemeTalebiOlusturEvrakGetir",
      };
      var response = await this.$http.post(
        "v1/Dynamic/GetQueryReplaceData",
        this.kriterler1
      );

      var satirlar = JSON.parse(response.data.data.dataJson);

      satirlar.forEach((or) => {
        this.evrakdataSource
          .store()
          .insert(or)
          .then(() => this.evrakdataSource.reload());
      });
    },
    async temizleEvrak() {
      this.talepBolumu = "";
      this.verenDepoAd = "";
      this.verenDepoMail = "";
      this.alanDepoMail = "";
      this.verenDepoKod = null;
      this.alanDepoAd = "";
      this.alanDepoKod = null;
      this.evrakNo = "";
      this.evrakNoSend = "";
      this.evrakAciklama = "";
      this.dataSource = new DataSource({
        store: new ArrayStore({
          data: null,
        }),
        onLoadingChanged: (isLoading) => {
          if (isLoading) {
            this.checkControl();
          }
        },
      });
    },
    async evrakKaydet() {
      if (this.evrakNo == null || this.evrakNo == "") {
        notify("Evrak No Boş Olamaz.", "error", 1000);
        return;
      }
      if (this.evrakNoSend == null || this.evrakNoSend == "") {
        notify("Evrak No Boş Olamaz.", "error", 1000);
        return;
      }
      if (this.talepBolumu == null || this.talepBolumu == "") {
        notify("Bölüm Boş Olamaz.", "error", 1000);
        return;
      }
      if (this.verenDepoKod == null || this.verenDepoKod == "") {
        notify("Önce Veren Depoyu seçiniz.", "error", 1000);
        return;
      }
      if (this.alanDepoKod == null || this.alanDepoKod == "") {
        notify("Önce Alan Depoyu seçiniz.", "error", 1000);
        return;
      }
      // MalzemeTalebiOlusturEvrakListeGuncelle
      this.verenBuyukSatirlar = [];
      this.dataSource.store()._array.forEach((x) => {
        if (x.ID == null) {
          if (x.STOKVEREN != null) {
            if (x.MIKTAR > x.STOKVEREN) {
              this.verenBuyukSatirlar.push(x);
            }
          }
          var request = {
            queryKey: "MalzemeTalebiOlusturEvrakListeOlustur",
            args: [
              {
                key: "@EVRAKID",
                value: this.evrakNoSend.toString(),
              },
              {
                key: "@KOD",
                value: x.KOD.toString(),
              },
              {
                key: "@AD",
                value: x.AD.replace("'", ""),
              },
              {
                key: "@MIKTAR",
                value: x.MIKTAR.toString(),
              },
              {
                key: "@ACIKKAPALI",
                value: x.ACIKKAPALI.toString(),
              },
              {
                key: "@ACIKLAMA",
                value: x.ACIKLAMA == null ? "" : x.ACIKLAMA,
              },
            ],
          };
          this.$http
            .post("v1/Dynamic/GetAllWithParams", request)
            .then((response) => {
              if (response.status == 200) {
                var cevap = JSON.parse(response.data.data.dataJson);
                this.dataSource.store()._array.forEach((s) => {
                  if (s.KOD == x.KOD) {
                    s.ID = cevap[0].ID;
                  }
                });
              }
            })
            .catch((error) => {
              this.$vs.notify({
                title: "Hata",
                text: error.response.data,
                color: "danger",
                position: "top-center",
              });
            });
        } else {
          var request = {
            queryKey: "MalzemeTalebiOlusturEvrakListeGuncelle",
            args: [
              {
                key: "@ID",
                value: x.ID.toString(),
              },
              {
                key: "@MIKTAR",
                value: x.MIKTAR.toString(),
              },
              {
                key: "@ACIKKAPALI",
                value: x.ACIKKAPALI.toString(),
              },
              {
                key: "@ACIKLAMA",
                value: x.ACIKLAMA == null ? "" : x.ACIKLAMA,
              },
            ],
          };
          this.$http
            .post("v1/Dynamic/GetAllWithParams", request)
            .then((response) => {
              if (response.status == 200) {
                var cevap = JSON.parse(response.data.data.dataJson);
              }
            })
            .catch((error) => {
              this.$vs.notify({
                title: "Hata",
                text: error.response.data,
                color: "danger",
                position: "top-center",
              });
            });
        }
      });
      // Malzeme talebinde veren depo yetersiz kalırsa yetersiz kaldığı satırları mail olarak atıyorum.
      if (this.verenBuyukSatirlar.length > 0) {
        var email = "seldakarakoc@ucantay.com";
        var etiket = await this.etiketGetir("UcantayMalzemeTalepEksikFormu");
        var printContent = await this.mailformat(etiket.labelData);
        const reqItem = {
          To: email,
          IsBcc: false,
          Bcc: "",
          Tos: [
            "emelakca@ucantay.com",
            "ismailyasin@ucantay.com",
            "seracettinkorsu@ucantay.com",
            "omerturker@ucantay.com",
            "bulutcelik@ucantay.com",
            "yelizkaradas@ucantay.com",
            "aylakurt@ucantay.com",
            "bernasungur@ucantay.com",
            "mervekorkmaz@ucantay.com",
            "zeynepgul@ucantay.com",
          ],
          Subject: this.evrakNo + " Nolu Evrakta Stok Yetersiz",
          Body: printContent,
          From: "",
          Attrs: [],
        };

        await this.$http
          .post("TopluEmail/MailSend", reqItem)
          .then((response) => {
            this.$vs.notify({
              color: "success",
              title: "Eksik Ürünler Planlamaya Mail İletildi",
            });
            this.temizleEvrak();
          })
          .catch((error) => {
            this.$vs.notify({
              title: "Hata",
              text: error.response.data,
              color: "danger",
              position: "top-center",
            });
            this.$vs.loading.close();
          });
      } else {
        this.temizleEvrak();
      }
    },
    async evrakOlustur() {
      if (this.talepBolumu == null || this.talepBolumu == "") {
        notify("Önce Bölüm seçiniz.", "error", 1000);
        return;
      }
      if (this.verenDepoKod == null || this.verenDepoKod == "") {
        notify("Önce Veren Depoyu seçiniz.", "error", 1000);
        return;
      }
      if (this.alanDepoKod == null || this.alanDepoKod == "") {
        notify("Önce Alan Depoyu seçiniz.", "error", 1000);
        return;
      }
      this.verenDepolar.forEach((s) => {
        if (s.Code == this.verenDepoKod) {
          this.verenDepoAd = s.Name;
          this.verenDepoMail = s.Mail;
        }
      });
      this.alanDepolar.forEach((s) => {
        if (s.Code == this.alanDepoKod) {
          this.alanDepoAd = s.Name;
          this.alanDepoMail = s.Mail;
        }
      });

      this.$vs.loading();
      var request = {
        queryKey: "MalzemeTalebiOlusturEvrakOlustur",
        args: [
          {
            key: "@TALEPEDENBOLUM",
            value: this.talepBolumu,
          },
          {
            key: "@TALEPEDENUSER",
            value: this.talepedenEmail,
          },
          {
            key: "@VERENDEPOKOD",
            value: this.verenDepoKod.toString(),
          },
          {
            key: "@VERENDEPOAD",
            value: this.verenDepoAd,
          },
          {
            key: "@ALANDEPOKOD",
            value: this.alanDepoKod.toString(),
          },
          {
            key: "@ALANDEPOAD",
            value: this.alanDepoAd,
          },
          {
            key: "@CREATEDATETIME",
            value: moment(new Date()).format("DD/MM/YYYY - HH:mm:ss"),
          },
          {
            key: "@ACIKLAMA",
            value: this.evrakAciklama,
          },
        ],
      };
      this.$http
        .post("v1/Dynamic/GetAllWithParams", request)
        .then((response) => {
          this.evraklariGetir();
          this.$vs.loading.close();

          if (response.status == 200) {
            this.$vs.notify({
              title: "Başarılı",
              text: "İşlem Başarılı.",
              color: "success",
              position: "top-center",
            });
            var cevap = JSON.parse(response.data.data.dataJson);

            this.evrakNo = cevap[0].ID + " - " + this.talepBolumu;
            this.evrakNoSend = cevap[0].ID;
          }
        })
        .catch((error) => {
          this.$vs.notify({
            title: "Hata",
            text: error.response.data,
            color: "danger",
            position: "top-center",
          });
          this.$vs.loading.close();
        });
    },
    async evrakGuncelle() {
      if (this.talepBolumu == null || this.talepBolumu == "") {
        notify("Önce Bölüm seçiniz.", "error", 1000);
        return;
      }
      if (this.verenDepoKod == null || this.verenDepoKod == "") {
        notify("Önce Veren Depoyu seçiniz.", "error", 1000);
        return;
      }
      if (this.alanDepoKod == null || this.alanDepoKod == "") {
        notify("Önce Alan Depoyu seçiniz.", "error", 1000);
        return;
      }
      if (this.evrakNoSend == null || this.evrakNoSend == "") {
        notify("Güncellenecek Evrak Bulunamadı.", "error", 1000);
        return;
      }
      this.verenDepolar.forEach((s) => {
        if (s.Code == this.verenDepoKod) {
          this.verenDepoAd = s.Name;
          this.verenDepoMail = s.Mail.split(";");
        }
      });
      this.alanDepolar.forEach((s) => {
        if (s.Code == this.alanDepoKod) {
          this.alanDepoAd = s.Name;
          this.alanDepoMail = s.Mail.split(";");
        }
      });

      var emailList = [];
      emailList.push(...this.verenDepoMail);
      // emailList.push(...this.alanDepoMail);

      this.$vs.loading();
      var request = {
        queryKey: "MalzemeTalebiOlusturEvrakGuncelle",
        args: [
          {
            key: "@ID",
            value: this.evrakNoSend.toString(),
          },
          {
            key: "@TALEPEDENUSER",
            value: this.talepedenEmail,
          },
          {
            key: "@TALEPEDENBOLUM",
            value: this.talepBolumu,
          },
          {
            key: "@VERENDEPOKOD",
            value: this.verenDepoKod.toString(),
          },
          {
            key: "@VERENDEPOAD",
            value: this.verenDepoAd,
          },
          {
            key: "@ALANDEPOKOD",
            value: this.alanDepoKod.toString(),
          },
          {
            key: "@ALANDEPOAD",
            value: this.alanDepoAd,
          },

          {
            key: "@ACIKLAMA",
            value: this.evrakAciklama,
          },
        ],
      };
      this.$http
        .post("v1/Dynamic/GetAllWithParams", request)
        .then(async (response) => {
          this.evraklariGetir();
          this.$vs.loading.close();
          if (response.status == 200) {
            this.$vs.notify({
              title: "Başarılı",
              text: "İşlem Başarılı.",
              color: "success",
              position: "top-center",
            });
            var mailAt = true;

            if (this.verenDepoMail.length == 1) {
              if (this.verenDepoMail[0] == "") {
                this.$vs.dialog({
                  color: "warning",
                  title: "Bildirim",
                  text: "Talep Oluşturma Başarılı. Fakat Veren Depo Mail Adresi Tanımlı Olmadığı için Mail Gönderilemedi",
                  acceptText: "Kapat",
                  accept: null,
                });

                mailAt = false;
              }
            }

            if (mailAt == true) {
              const reqItem = {
                To: this.talepedenEmail,
                IsBcc: false,
                Bcc: "",
                Tos: emailList,
                Subject:
                  this.talepBolumu.trim() +
                  " - " +
                  this.evrakNoSend +
                  " 'Nolu Malzeme Talebi Oluşturuldu",
                Body:
                  this.talepBolumu +
                  " - " +
                  this.evrakNoSend +
                  "' Nolu malzeme talebi oluşturulmuştur. Veren depo: " +
                  this.verenDepoKod +
                  " - " +
                  this.verenDepoAd +
                  " . Alan depo: " +
                  this.alanDepoKod +
                  " - " +
                  this.alanDepoAd,
                From: "",
                Attrs: [],
              };
              await this.$http
                .post("TopluEmail/MailSend", reqItem)
                .then((response) => {
                  this.$vs.dialog({
                    color: "success",
                    title: "Bildirim",
                    text: response.data,
                    acceptText: "Kapat",
                    accept: null,
                  });
                })
                .catch((error) => {
                  this.$vs.notify({
                    title: "Hata",
                    text: error.response.data,
                    color: "danger",
                    position: "top-center",
                  });
                  this.$vs.loading.close();
                });
            }

            this.evrakKaydet();
          }
        })
        .catch((error) => {
          this.$vs.notify({
            title: "Hata",
            text: error.response.data,
            color: "danger",
            position: "top-center",
          });
          this.$vs.loading.close();
        });
    },
    async deleteQuestion() {
      if (
        this.selectedQuestion.ID == null ||
        this.selectedQuestion.ID == undefined
      ) {
        this.dataSource.store()._array.forEach((x) => {
          if (x.KOD == this.selectedQuestion.KOD) {
            this.dataSource.store().remove(x);
            this.dataSource.reload();
            this.popupDeleteQuestion = false;
            notify("İşlem Başarılı.", "success", 1000);
          }
        });
      } else {
        var request = {
          queryKey: "MalzemeTalebiOlusturEvrakSatirSil",
          args: [
            {
              key: "@ID",
              value: this.selectedQuestion.ID.toString(),
            },
          ],
        };
        this.$http
          .post("v1/Dynamic/GetAllWithParams", request)
          .then((response) => {
            if (response.status == 200) {
              var cevap = JSON.parse(response.data.data.dataJson);
              if (cevap[0].SONUC == "true") {
                this.dataSource.store()._array.forEach((x) => {
                  if (x.ID == this.selectedQuestion.ID) {
                    this.dataSource.store().remove(x);
                    this.dataSource.reload();
                    this.popupDeleteQuestion = false;
                    notify("İşlem Başarılı.", "success", 1000);
                  }
                });
              }
            }
          })
          .catch((error) => {
            this.$vs.notify({
              title: "Hata",
              text: error.response.data,
              color: "danger",
              position: "top-center",
            });
          });
      }
    },
    closePopup() {
      this.popupDeleteQuestion = false;
    },
    async acikKapaliClick(data) {
      if (data.data.ACIKKAPALI == "0") {
        data.data.ACIKKAPALI = "1";
      } else if (data.data.ACIKKAPALI == "1") {
        data.data.ACIKKAPALI = "0";
      }
    },
    async kodAdSourceCikis() {
      var list = this.dataSource.store()._array;

      var sonuc = list.filter((q) => q.KOD == this.kriterler.kodAdSource.KOD);
      if (sonuc.length > 0) {
        this.$vs.notify({
          title: "Hata",
          text: "Ürün Listede Mevcut !",
          color: "danger",
          position: "top-center",
        });
      } else {
        this.dataSource
          .store()
          .insert(this.kriterler.kodAdSource)
          .then(() => this.dataSource.reload());
      }
      this.kriterler.kodAdSource = {};
      this.options = [];
    },
    onSearch(search, loading) {
      if (search.length >= 4) {
        loading(true);
        this.search(loading, search, this);
      }
    },
    search(loading, search, vm) {
      if (this.talepBolumu == null || this.talepBolumu == "") {
        notify("Önce Talep Eden Bölümü seçiniz.", "error", 1000);
        return;
      }
      if (this.verenDepoKod == null || this.verenDepoKod == "") {
        notify("Önce Veren Depoyu seçiniz.", "error", 1000);
        return;
      }

      var talepBol = "";
      this.talepBolumleri.forEach((s) => {
        if (this.talepBolumu.trim() == s.BOLUMKOD) {
          talepBol = s.DEPOKOD;
        }
      });

      this.kriterler1 = {
        metin1: search,
        metin2: talepBol.toString(),
        metin3: this.verenDepoKod.toString(),
        queryKey: "MalzemeTalebiOlusturKodAdSource",
      };
      this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then((res) => {
          vm.options = JSON.parse(res.data.data.dataJson);
          loading(false);
        });
    },
    listener(listener) {
      this.barcodeCode = listener;
      this.popupCamera = false;
      this.barcodeCikis();
    },
    BarcodeRead() {
      this.popupCamera = true;
    },
    async barcodeCikis() {
      if (this.talepBolumu == null || this.talepBolumu == "") {
        notify("Önce Talep Eden Bölümü seçiniz.", "error", 1000);
        return;
      }
      if (this.verenDepoKod == null || this.verenDepoKod == "") {
        notify("Önce Veren Depoyu seçiniz.", "error", 1000);
        return;
      }
      var talepBol = "";
      this.talepBolumleri.forEach((s) => {
        if (this.talepBolumu.trim() == s.BOLUMKOD) {
          talepBol = s.DEPOKOD;
        }
      });
      this.$vs.loading();
      this.kriterler1 = {
        metin1: this.barcodeCode,
        metin2: talepBol.toString(),
        metin3: this.verenDepoKod.toString(),
        queryKey: "MalzemeTalebiBarkodCikis",
      };
      await this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then((response) => {
          if (response.status == 200) {
            this.$vs.notify({
              title: "Başarılı",
              text: "İşlem Başarılı.",
              color: "success",
              position: "top-center",
            });
            var satirlar = JSON.parse(response.data.data.dataJson);
            var list = this.dataSource.store()._array;

            if (list.length > 0) {
              satirlar.forEach(async (s) => {
                var sonuc = list.filter((q) => q.KOD.trim() == s.KOD.trim());

                if (sonuc.length > 0) {
                  this.$vs.notify({
                    title: "Başarılı",
                    text: "Ürün Miktarları Güncellendi",
                    color: "success",
                    position: "top-center",
                  });

                  sonuc[0].MIKTAR = Number(sonuc[0].MIKTAR);
                  s.MIKTAR = Number(s.MIKTAR);

                  sonuc[0].MIKTAR = sonuc[0].MIKTAR + s.MIKTAR;
                } else {
                  this.dataSource
                    .store()
                    .insert(s)
                    .then(() => this.dataSource.reload());
                }
              });
            } else {
              satirlar.forEach((satir) => {
                this.dataSource
                  .store()
                  .insert(satir)
                  .then(() => this.dataSource.reload());
              });
            }
            this.dataSource.reload();

            this.barcodeCode = "";
            this.$vs.loading.close();
          }
        })
        .catch((error) => {
          this.$vs.notify({
            title: "Hata",
            text: error.message,
            color: "danger",
            position: "top-center",
          });
          this.$vs.loading.close();
        });
    },
    closePopup() {
      this.popupAyar = false;
    },
    CamClose() {
      this.popupCamera = false;
    },
    async bolumGetir() {
      this.$vs.loading();

      this.kriterler1 = {
        queryKey: "MalzemeTalebiOlusturBolumler",
      };

      await this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then((response) => {
          this.talepBolumleri = JSON.parse(response.data.data.dataJson);
          //
          this.$vs.loading.close();
        })
        .catch((error) => {
          this.$vs.notify({
            title: "Hata",
            text: error.response.data,
            color: "danger",
            position: "top-center",
          });
          this.$vs.loading.close();
        });
    },
    async verenDepoGetir() {
      this.$vs.loading();

      this.kriterler1 = {
        queryKey: "MalzemeTalebiOlusturVerenDepoGetir",
      };

      await this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then((response) => {
          this.verenDepolar = JSON.parse(response.data.data.dataJson);

          this.$vs.loading.close();
        })
        .catch((error) => {
          this.$vs.notify({
            title: "Hata",
            text: error.response.data,
            color: "danger",
            position: "top-center",
          });
          this.$vs.loading.close();
        });
    },
    async alanDepoGetir() {
      this.$vs.loading();

      this.kriterler1 = {
        queryKey: "MalzemeTalebiOlusturAlanDepoGetir",
      };

      await this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then((response) => {
          this.alanDepolar = JSON.parse(response.data.data.dataJson);

          this.$vs.loading.close();
        })
        .catch((error) => {
          this.$vs.notify({
            title: "Hata",
            text: error.response.data,
            color: "danger",
            position: "top-center",
          });
          this.$vs.loading.close();
        });
    },
    async sendMail() {
      this.verenDepolar.forEach((s) => {
        if (s.Code == this.verenDepoKod) {
          this.verenDepoAd = s.Name;
          this.verenDepoMail = s.Mail.split(";");
        }
      });
      this.alanDepolar.forEach((s) => {
        if (s.Code == this.alanDepoKod) {
          this.alanDepoAd = s.Name;
          this.alanDepoMail = s.Mail.split(";");
        }
      });
      var emailList = [];
      emailList.push(...this.verenDepoMail);
      emailList.push(...this.alanDepoMail);

      if (this.alanDepoMail.length == 1) {
        if (this.alanDepoMail[0] == "") {
          notify("Alan Depo Mail Adresi Tanımlı Değil", "error", 2000);
          return;
        }
      }
      if (this.verenDepoMail.length == 1) {
        if (this.verenDepoMail[0] == "") {
          notify("Veren Depo Mail Adresi Tanımlı Değil", "error", 2000);
          return;
        }
      }

      //this.evrakNoSend = 15;
      const reqItem = {
        To: this.verenDepoMail[0],
        IsBcc: false,
        Bcc: "",
        Tos: emailList,
        Subject: "Malzeme Talebi Oluşturuldu",
        Body:
          this.talepBolumu +
          " bölümü tarafından " +
          this.evrakNoSend +
          "' Nolu malzeme talebi oluşturulmuştur. Veren depo: " +
          this.verenDepoKod +
          " - " +
          this.verenDepoAd +
          " . Alan depo: " +
          this.alanDepoKod +
          " - " +
          this.alanDepoAd,
        From: "",
        Attrs: [],
      };
      await this.$http
        .post("TopluEmail/MailSend", reqItem)
        .then((response) => {
          this.$vs.dialog({
            color: "danger",
            title: "Bildirim",
            text: response.data,
            acceptText: "Kapat",
            accept: null,
          });
        })
        .catch((error) => {
          this.$vs.notify({
            title: "Hata",
            text: error.response.data,
            color: "danger",
            position: "top-center",
          });
          this.$vs.loading.close();
        });
    },

    async evrakYazdir() {
      var etiket = await this.etiketGetir("UcantayMalzemeTalepFormu");
      var printContent = await this.icyazdir(etiket.labelData);

      var disp_setting =
        "toolbar=no,location=no,directories=no,menubar=no, scrollbars=no,width=1000, height=1000";
      var myWindow = window.open("", "", disp_setting);
      myWindow.document.open();
      myWindow.document.write(printContent);
      myWindow.document.close();
      myWindow.focus();
    },

    icyazdir(etiket) {
      var satirlar = this.dataSource.store()._array;
      var yenisatir = "";
      var formSatir = [];
      satirlar.forEach((s) => {
        yenisatir =
          "<tr><th>@REF01</th><th>@REF02</th><th>@REF03</th><th>@REF04</th></tr>";
        yenisatir = yenisatir.replaceAll("@REF01", s.KOD);
        yenisatir = yenisatir.replaceAll("@REF02", s.AD);
        yenisatir = yenisatir.replaceAll("@REF03", s.MIKTAR);
        yenisatir = yenisatir.replaceAll(
          "@REF04",
          s.ACIKLAMA == null ? "" : s.ACIKLAMA
        );
        formSatir.push(yenisatir);
      });

      formSatir = formSatir.toString().replaceAll(",", "");
      etiket = etiket.replaceAll("@YeniSatir", formSatir);
      etiket = etiket.replaceAll("@TALEPEDEN", this.talepBolumu);
      etiket = etiket.replaceAll("@EVRAKNO", this.evrakNoSend);
      etiket = etiket.replaceAll("@ACIKLAMA", this.evrakAciklama);
      etiket = etiket.replaceAll("@TARIH", this.evrakKayitTarihi.trim());

      etiket = etiket.replaceAll(
        "@VERENDEPO",
        this.verenDepoKod + " - " + this.verenDepoAd
      );
      etiket = etiket.replaceAll(
        "@ALANDEPO",
        this.alanDepoKod + " - " + this.alanDepoAd
      );

      return etiket;
    },
    mailformat(etiket) {
      var yenisatir = "";
      var formSatir = [];
      this.verenBuyukSatirlar.forEach((s) => {
        yenisatir =
          "<tr><th>@REF01</th><th>@REF02</th><th style='text-align: right !important;'>@REF03</th><th style='text-align: right !important;'>@REF04</th><th>@REF05</th></tr>";
        yenisatir = yenisatir.replaceAll("@REF01", s.KOD);
        yenisatir = yenisatir.replaceAll("@REF02", s.AD);
        yenisatir = yenisatir.replaceAll(
          "@REF03",
          isNaN(parseFloat(s.STOKVEREN))
            ? "0.00"
            : parseFloat(s.STOKVEREN).toFixed(2)
        );
        yenisatir = yenisatir.replaceAll(
          "@REF04",
          isNaN(parseFloat(s.MIKTAR)) ? "0.00" : parseFloat(s.MIKTAR).toFixed(2)
        );

        // yenisatir = yenisatir.replaceAll("@REF03", s.STOKVEREN);
        // yenisatir = yenisatir.replaceAll("@REF04", s.MIKTAR);
        yenisatir = yenisatir.replaceAll(
          "@REF05",
          s.ACIKLAMA == null ? "" : s.ACIKLAMA
        );
        formSatir.push(yenisatir);
      });

      formSatir = formSatir.toString().replaceAll(",", "");
      etiket = etiket.replaceAll("@YeniSatir", formSatir);
      etiket = etiket.replaceAll("@TALEPEDEN", this.talepBolumu);
      etiket = etiket.replaceAll("@EVRAKNO", this.evrakNoSend);
      etiket = etiket.replaceAll("@ACIKLAMA", this.evrakAciklama);
      etiket = etiket.replaceAll(
        "@TARIH",
        moment(new Date()).format("DD/MM/YYYY - HH:mm")
      );

      etiket = etiket.replaceAll(
        "@VERENDEPO",
        this.verenDepoKod + " - " + this.verenDepoAd
      );
      etiket = etiket.replaceAll(
        "@ALANDEPO",
        this.alanDepoKod + " - " + this.alanDepoAd
      );

      return etiket;
    },
    async etiketGetir(selectedEtiket) {
      var response = await this.$http.get(
        "v1/User/GetLabel?key=" + selectedEtiket
      );
      if (response.status == 200) {
        var etiketMetni = response.data.data;
        return etiketMetni;
      } else {
        return "HATA";
      }
    },
  },

  mounted() {
    this.bolumGetir();
    this.verenDepoGetir();
    this.alanDepoGetir();
    this.evraklariGetir();
  },
  created() {
    var user = JSON.parse(localStorage.getItem("UserData"));
    this.talepedenEmail = user.email;
  },
};
</script>
<style lang="scss">
@import "@/assets/scss/vuexy/pages/profile.scss";
</style>
