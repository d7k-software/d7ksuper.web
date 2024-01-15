<template>
  <div>
    <div class="vx-row">
      <div class="vx-col w-full">
        <vs-tabs vs-alignment="fixed" alignment="fixed">
          <vs-tab vs-label="Profile" label="Masraf Formları" vs-icon="account_circle">
            <div class="vx-row w-full">
              <div class="vx-col w-full lg:w-1/12">
                <vs-button class="w-full" color="success" @click="ListeleClick()">YENİLE</vs-button>
              </div>
              <div class="vx-col w-full lg:w-2/12" style="float: right;margin-top:15px">
                <vs-radio
                  color="success"
                  v-model="sorguKriter"
                  vs-value="A"
                  style="width: 70px"
                >Açık</vs-radio>
                <vs-radio color="dark" v-model="sorguKriter" vs-value="T" style="width: 70px">Tümü</vs-radio>
              </div>
              <div class="vx-col w-full lg:w-9/12"></div>
            </div>

            <div class="vx-row" style="margin: 0">
              <!-- masraf formları sekmesi -->
              <div class="vx-col w-full lg:w-3/12">
                <div class="vx-row">
                  <div class="vx-col w-full" style="float:center">
                    <h4 style="text-align:center;margin-top:5px">
                      <b>Masraf Formları</b>
                    </h4>
                  </div>
                </div>
                <div class="vx-row" style="margin-top:15px">
                  <vs-card class="vx-col w-full" style="background-color:#dfdfdf">
                    <div class="vx-row" style="height:510px;overflow: auto;">
                      <div class="vx-col w-full">
                        <table style="width:100%">
                          <tr @click="masrafSec(form)" class="w-full" v-for="form in formlar">
                            <vs-card
                              class="w-full"
                              style="height:110px"
                              id="masraf"
                              v-bind:style="`background-color:${(selectedMasraf &&  selectedMasraf.ID == form.ID) ? '#c1ffd1': 'white'}`"
                            >
                              <div class="vx-row" style="margin-top:5px">
                                <div class="vx-col w-full lg:w-6/12">
                                  <h6>{{form.EVRAKNO}}</h6>
                                </div>
                                <div class="vx-col w-full lg:w-6/12" style="float:right">
                                  <h6 style="float:right">Detay</h6>
                                </div>
                              </div>
                              <div class="vx-row" style="margin-top:15px">
                                <div class="vx-col w-full lg:w-6/12">
                                  <h6>
                                    Oluşturan:
                                    <b>{{form.OLUSTURAN}}</b>
                                  </h6>
                                </div>
                                <div class="vx-col w-full lg:w-6/12" style="float:right">
                                  <h6
                                    :style="` float:right;color: ${getRenkGorun(form.DURUM)};`"
                                  >{{form.DURUM_AD }}</h6>
                                </div>
                              </div>
                              <div class="vx-row" style="margin-top:5px">
                                <div class="vx-col w-full lg:w-2/12">
                                  <vs-button
                                    color="danger"
                                    @click="masrafFormSil(form)"
                                    icon-pack="feather"
                                    style="width:50px"
                                    :disabled="form.DURUM=='04'"
                                    icon="icon-trash"
                                  >Sil</vs-button>
                                </div>
                                <div class="vx-col w-full lg:w-10/12"></div>
                              </div>
                            </vs-card>
                          </tr>
                        </table>
                      </div>
                    </div>
                    <div class="vx-row">
                      <div class="vx-col w-full lg:w-4/12"></div>
                      <div class="vx-col w-full lg:w-4/12"></div>
                      <div class="vx-col w-full lg:w-4/12">
                        <vs-button class="w-full" color="success" @click="masrafEkle()">Yeni Masraf</vs-button>
                      </div>
                    </div>
                  </vs-card>
                </div>
              </div>
              <div class="vx-col w-full lg:w-1/12"></div>
              <!-- masraf form detaylari sekmesi -->
              <div class="vx-col w-full lg:w-3/12">
                <div class="vx-row">
                  <div class="vx-col w-full" style="float:center">
                    <h4 style="text-align:center;margin-top:5px">
                      <b>Form Detayları</b>
                    </h4>
                  </div>
                </div>
                <div class="vx-row" style="margin-top:10px">
                  <vs-card class="vx-col w-full" style="background-color:#dfdfdf">
                    <div class="vx-row" style="margin-top:10px;height:510px;overflow: auto;">
                      <div class="vx-col w-full">
                        <table style="width:100%">
                          <tr @click="detaygor(detay)" v-for="detay in formDetaylari">
                            <vs-card
                              style="height:130px"
                              id="masrafdetay"
                              v-bind:style="`background-color:${(selectedDetay &&  selectedDetay.ID == detay.ID) ? '#6BD089': 'white'}`"
                            >
                              <div class="vx-row" style="margin-top:5px">
                                <div class="vx-col w-full lg:w-6/12">
                                  <h6 maxlength="3">{{detay.ACIKLAMA}}</h6>
                                </div>
                                <div class="vx-col w-full lg:w-6/12" style="float:right">
                                  <h6 style="float:right">Detay</h6>
                                </div>
                              </div>
                              <div class="vx-row" style="margin-top:5px">
                                <div class="vx-col w-full lg:w-10/12">
                                  <div class="vx-row" style="margin-top:10px">
                                    <div class="vx-col w-full">
                                      <h6>{{detay.MASRAFADI}}</h6>
                                    </div>
                                  </div>
                                  <div class="vx-row" style="margin-top:10px">
                                    <div class="vx-col w-full">
                                      <h6>
                                        <b>{{detay.TUTAR +" "+ detay.PBR}} - {{detay.ODEMETURU}}</b>
                                      </h6>
                                    </div>
                                  </div>
                                  <div class="vx-row" style="margin-top:10px">
                                    <div class="vx-col w-full">
                                      <h6>{{detay.PROJEADI}}</h6>
                                    </div>
                                  </div>
                                </div>
                                <div class="vx-col w-full lg:w-2/12">
                                  <vs-button
                                    color="danger"
                                    @click="satirSil(detay)"
                                    icon-pack="feather"
                                    icon="icon-trash"
                                    style="width:50px"
                                    :disabled="selectedMasraf.DURUM=='04'"
                                  >Sil</vs-button>
                                </div>
                              </div>
                            </vs-card>
                          </tr>
                        </table>
                      </div>
                    </div>
                    <div class="vx-row" v-if="selectedMasraf !=''">
                      <div class="vx-col w-full">
                        <div class="vx-row">
                          <div
                            class="vx-col w-full"
                            v-if="selectedMasraf.DURUM !='02'&&selectedMasraf.EVRAKNO!=''"
                          >
                            <vs-button
                              class="w-full"
                              color="warning"
                              @click="onaySend()"
                              :disabled="selectedMasraf.DURUM=='04'"
                            >Onaya Gönder</vs-button>
                          </div>
                        </div>
                        <div class="vx-row" style="margin-top:10px">
                          <div class="vx-col w-full lg:w-4/12">
                            <vs-button
                              class="w-full"
                              @click="masrafFormKaydet()"
                              :disabled="selectedMasraf.DURUM=='04'"
                            >Kaydet</vs-button>
                          </div>
                          <div class="vx-col w-full lg:w-4/12">
                            <vs-button class="w-full" color="black" @click="evrakYazdir()">Yazdır</vs-button>
                          </div>

                          <div class="vx-col w-full lg:w-4/12">
                            <vs-button
                              class="w-full"
                              color="success"
                              @click="satirEkle()"
                              :disabled="selectedMasraf.DURUM=='04'"
                            >Masraf Ekle</vs-button>
                          </div>
                        </div>
                      </div>
                    </div>
                  </vs-card>
                </div>
              </div>
              <div class="vx-col w-full lg:w-1/12"></div>
              <!-- masraf form detaylari sekmesi -->
              <div class="vx-col w-full lg:w-4/12">
                <div class="vx-row">
                  <div class="vx-col w-full" style="float:center">
                    <h4 style="text-align:center;margin-top:5px">
                      <b>Masraf Detayı</b>
                    </h4>
                  </div>
                </div>
                <div class="vx-row" style="margin-top:10px">
                  <vs-card class="vx-col w-full" style="background-color:#dfdfdf">
                    <div class="vx-row">
                      <div class="vx-col w-full">
                        <div class="vx-row" style="height:520px;overflow: auto;">
                          <div class="vx-col w-full" v-if="acikKontrol==1">
                            <div class="vx-row" style="margin-top:10px">
                              <div class="vx-col w-full">
                                <h6>
                                  <b>Tarih</b>
                                </h6>
                                <datepicker
                                  v-model="masrafDetay.TARIH"
                                  @input="dateChange()"
                                  :language="languages.tr"
                                  :format="format"
                                  monday-first
                                  weekStart="0"
                                />
                              </div>
                            </div>
                            <div class="vx-row" style="margin-top:10px">
                              <div class="vx-col w-full">
                                <h6>
                                  <b>Masraf Kodu</b>
                                </h6>
                                <vs-select
                                  autocomplete
                                  class="selectExample"
                                  v-model="masrafDetay.MASRAFKODU"
                                  width="100%"
                                >
                                  <vs-select-item
                                    :key="index"
                                    :value="item.KOD"
                                    :text="item.KOD + ' - '+item.AD"
                                    v-for="(item, index) in masrafKodlari"
                                  />
                                </vs-select>
                              </div>
                            </div>
                            <div class="vx-row" style="margin-top:10px">
                              <div class="vx-col w-full">
                                <h6>
                                  <b>Açıklama</b>
                                </h6>
                                <vs-textarea
                                  v-model="masrafDetay.ACIKLAMA"
                                  class="w-full"
                                  style="background-color:white"
                                ></vs-textarea>
                              </div>
                            </div>
                            <div class="vx-row">
                              <div class="vx-col w-full lg:w-6/12">
                                <h6>
                                  <b>Fatura Fiş No</b>
                                </h6>
                                <vs-input v-model="masrafDetay.FATURANO" class="w-full"></vs-input>
                              </div>
                              <div class="vx-col w-full lg:w-6/12">
                                <vs-checkbox
                                  v-model="masrafDetay.EFATURAMI"
                                  style="width: 100% !important; margin-top: 25px;background-color:white"
                                >
                                  <h6>E-Fatura mı ?</h6>
                                </vs-checkbox>
                              </div>
                            </div>
                            <div class="vx-row" style="margin-top:10px">
                              <div class="vx-col w-full">
                                <h6>
                                  <b>Firma</b>
                                </h6>
                                <v-select
                                  label="AD"
                                  :filterable="false"
                                  :options="firmaBilgileri"
                                  v-model="masrafDetay.CARI"
                                  :getOptionLabel="(firmaBilgileri) => firmaBilgileri.KOD"
                                  @search="musterionSearch"
                                >
                                  <template slot="no-options">Firma ara..</template>
                                  <template slot="option" slot-scope="option">
                                    <div class="d-center">{{option["KOD"]+" - " +option["AD"] }}</div>
                                  </template>
                                  <template slot="selected-option" slot-scope="option">
                                    <div
                                      class="selected d-center"
                                    >{{ option["KOD"]+" - " +option["AD"] }}</div>
                                  </template>
                                </v-select>
                              </div>
                            </div>
                            <div class="vx-row" style="margin-top:10px">
                              <div class="vx-col w-full">
                                <h6>
                                  <b>Firma Açıklama</b>
                                </h6>
                                <vs-input v-model="masrafDetay.CARIACIKLAMA" class="w-full"></vs-input>
                              </div>
                            </div>
                            <div class="vx-row" style="margin-top:10px">
                              <div class="vx-col w-full">
                                <h6>
                                  <b>Ödeme Türü</b>
                                </h6>
                                <vs-select
                                  autocomplete
                                  class="selectExample"
                                  v-model="masrafDetay.ODEMETURU"
                                  width="100%"
                                >
                                  <vs-select-item
                                    :key="index"
                                    :value="item.KOD"
                                    :text="item.KOD"
                                    v-for="(item, index) in odemeYontemleri"
                                  />
                                </vs-select>
                              </div>
                            </div>
                            <div class="vx-row" style="margin-top:10px">
                              <div class="vx-col w-full lg:w-6/12">
                                <h6>
                                  <b>Tutar</b>
                                </h6>
                                <vs-input v-model="masrafDetay.TUTAR" class="w-full" type="number"></vs-input>
                              </div>
                              <div class="vx-col w-full lg:w-6/12">
                                <h6>
                                  <b>Para Birimi</b>
                                </h6>
                                <vs-select
                                  autocomplete
                                  class="selectExample"
                                  v-model="masrafDetay.PBR"
                                  width="100%"
                                >
                                  <vs-select-item
                                    :key="index"
                                    :value="item.KOD"
                                    :text="item.KOD"
                                    v-for="(item, index) in paraBirimleri"
                                  />
                                </vs-select>
                              </div>
                            </div>
                            <div class="vx-row" style="margin-top:10px">
                              <div class="vx-col w-full">
                                <h6>
                                  <b>Proje</b>
                                </h6>
                                <v-select
                                  label="AD"
                                  :filterable="false"
                                  :options="projeBilgileri"
                                  v-model="masrafDetay.PROJE"
                                  :getOptionLabel="(firmaBilgileri) => projeBilgileri.KOD"
                                  @search="projeonSearch"
                                >
                                  <template slot="no-options">Proje ara..</template>
                                  <template slot="option" slot-scope="option">
                                    <div class="d-center">{{ option["KOD"] +" - "+ option["AD"] }}</div>
                                  </template>
                                  <template slot="selected-option" slot-scope="option">
                                    <div
                                      class="selected d-center"
                                    >{{ option["KOD"] +" - "+ option["AD"] }}</div>
                                  </template>
                                </v-select>
                              </div>
                            </div>
                            <div class="vx-row" style="margin-top:10px">
                              <div class="vx-col w-full">
                                <vs-card class="w-full">
                                  <div class="vx-row" style="overflow: auto;">
                                    <div
                                      class="vx-col w-full lg:w-2/12"
                                      v-for="document in masrafDetay.Documents"
                                    >
                                      <div class="image-area">
                                        <img
                                          :src="document"
                                          width="100"
                                          height="100px"
                                          @click="resimAc(document)"
                                        />
                                        <vs-button
                                          id="img-button"
                                          class="remove-image"
                                          style="display: inline;"
                                          @click="resimSil(document)"
                                        >&#215;</vs-button>
                                      </div>
                                    </div>
                                  </div>
                                </vs-card>
                              </div>
                            </div>
                            <div class="vx-row">
                              <div class="vx-col w-full">
                                <vs-upload
                                  ref="upload"
                                  :action="urlRequest"
                                  :show-upload-button="false"
                                  @change="handleFileChange()"
                                  text="Resim Ekle"
                                  fileName="img"
                                  style="height:15px !important"
                                />
                              </div>
                            </div>
                          </div>
                        </div>
                        <div class="vx-row" style="margin-top:20px">
                          <div class="vx-col w-full lg:w-8/12"></div>
                          <div class="vx-col w-full lg:w-4/12" v-if="acikKontrol==1">
                            <vs-button
                              class="w-full"
                              @click="resimYukle()"
                              :disabled="selectedMasraf.DURUM=='04'"
                            >Kaydet</vs-button>
                          </div>
                        </div>
                      </div>
                    </div>
                  </vs-card>
                </div>
              </div>
            </div>
          </vs-tab>
          <vs-tab vs-label="Messages" label="Onay Bekleyenler" vs-icon="message">
            <div class="vx-row" style="margin: 0">
              <div class="vx-col w-full">
                <!-- onay Bekleyenler tarafı komponent -->
                <MasrafFormuComponent :onayBekleyenler="formlar" />
              </div>
            </div>
          </vs-tab>
        </vs-tabs>
      </div>
    </div>
    <vs-popup class="holamundo" title="Resim" :active.sync="resimPopup">
      <div class="vx-row" style="margin-top:10px">
        <div class="vx-col w-full">
          <img :src="seciliResim" width="960" height="640" />
        </div>
      </div>
    </vs-popup>
    <vs-popup class="holamundo" title="Uyarı" height="auto" :active.sync="masrafSilPopup">
      <div class="text" style="margin: 5% !important">
        <p style="text-align: center !important">
          <b>Masraf Formunu Silmek İstediğinize Eminmisiniz ?</b>
        </p>
      </div>

      <div class="vx-row" style="margin: 5% !important">
        <div class="vx-col sm:w-1/2 w-full">
          <vs-button color="success" type="border" class="w-full" @click="masrafSilSend()">Evet</vs-button>
        </div>
        <div class="vx-col sm:w-1/2 w-full">
          <vs-button class="w-full" color="danger" type="border" @click="closePopup()">Hayır</vs-button>
        </div>
      </div>
    </vs-popup>
  </div>
</template>
  
<script>
import {
  DxDataGrid,
  DxColumn,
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
  DxEditing,
  DxLookup,
  DxForm,
  DxPaging,
  DxSearchPanel,
  DxFilterBuilderPopup,
  DxScrolling,
  DxRequiredRule,
  DxEmailRule,
  DxPatternRule,
  DxAsyncRule,
  DxTotalItem,
  DxSummary
} from "devextreme-vue/data-grid";
import moment from "moment";
import notify from "devextreme/ui/notify";
import DataSource from "devextreme/data/data_source";
import ArrayStore from "devextreme/data/array_store";
import axios from "axios";
import vSelect from "vue-select";
import MasrafFormuComponent from "./MasrafFormuComponent.vue";
import * as lang from "vuejs-datepicker/src/locale";
import Datepicker from "vuejs-datepicker";

function formatAsCurrency(amount) {
  var hesap = new Intl.NumberFormat("tr-TR", {
    style: "currency",
    currency: "TRY",
    currencyDisplay: "narrowSymbol"
  }).format(amount);

  hesap = hesap.replaceAll("₺", "");
  return hesap;
}
export default {
  props: ["url", "comp"],
  components: {
    Datepicker,
    DxDataGrid,
    DxColumn,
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
    DxEditing,
    DxLookup,
    DxForm,
    DxPaging,
    DxSearchPanel,
    DxFilterBuilderPopup,
    DxScrolling,
    DxRequiredRule,
    DxEmailRule,
    DxPatternRule,
    DxAsyncRule,
    DxTotalItem,
    DxSummary,
    moment,
    notify,
    DataSource,
    ArrayStore,
    vSelect,
    MasrafFormuComponent
  },
  data() {
    return {
      selectedMasraf: [], // masraf renk değişimi için
      selectedDetay: [], //detay renk değişimi için
      dataSource: new DataSource({
        store: new ArrayStore({
          data: null,
          key: "ID"
        })
      }),
      languages: lang,
      format: "yyyy/MM/dd",
      formlar: [], //Masraf Formları
      formDetaylari: [], //Masraf Formu Satırları
      urlRequest: "",
      imageRows: [],
      odemeYontemleri: [],
      masrafKodlari: [],
      paraBirimleri: [],
      firmaBilgileri: [],
      projeBilgileri: [],
      masrafDetay: {
        ID: 0,
        EVRAKNO: "",
        SRNUM: "",
        TRNUM: "",
        MASRAFKODU: "",
        MASRAFADI: "",
        CARI: [],
        CARIKOD: "",
        CARIAD: "",
        ODEMETURU: "",
        ACIKLAMA: "",
        PROJE: [],
        PROJEKODU: "",
        PROJEADI: "",
        TUTAR: 0,
        PBR: "",
        EFATURAMI: false,
        FATURANO: "",
        CARIACIKLAMA: "",
        Documents: [],
        TARIH: ""
      },
      resimPopup: false,
      seciliResim: "",
      acikKontrol: 0,
      olusturan: "",
      masrafSilPopup: false,
      masrafSil: "",
      sorguKriter: "A"
    };
  },
  watch: {},
  created() {
    this.ListeleClick();
    this.getOdemeYontem();
    this.getMasrafKodlari();
    this.getParaBirimleri();
    var user = JSON.parse(localStorage.getItem("UserData"));
    this.olusturan = user.erpUserName;
  },
  methods: {
    async resimSil(document) {
      //console.log(document);
      //console.log(this.masrafDetay.Documents);

      var satirlar = [];
      this.masrafDetay.Documents.forEach(s => {
        if (s != document) {
          satirlar.push(s);
          //console.log(s);
        }
      });
      this.masrafDetay.Documents = [];
      this.masrafDetay.Documents = satirlar;
    },
    async satirSil(detay) {
      //console.log(detay);
      //console.log(this.formDetaylari);
      var satirlar = [];
      this.formDetaylari.forEach(s => {
        if (s.ID != detay.ID) {
          satirlar.push(s);
        }
      });
      this.formDetaylari = [];
      this.formDetaylari = satirlar;
    },
    async masrafFormSil(form) {
      if (form.DURUM == "03") {
        notify("Düzeltme Durumundayken Silinemez !", "error", 2000);
        return;
      }
      this.masrafSil = "";
      this.masrafSil = form;
      this.masrafSilPopup = true;
    },
    async masrafSilSend() {
      if (this.masrafSil.EVRAKNO == "") {
        this.masrafSilPopup = false;
        this.ListeleClick();
        notify("İşlem Başarılı", "success", 2000);
        return;
      }
      this.$vs.loading();
      var jsonmodel = {
        DocNo: this.masrafSil.EVRAKNO,
        ModulName: "LSTEXP1",
        Firma: ""
      };
      try {
        var request = {
          FunctionName: "EvrakSil",
          MacroName: "D7KSUP010",
          JsonParams: JSON.stringify(jsonmodel)
        };
        await this.$http
          .post("Com/MacroRunnerWithAuth", request)
          .then(response => {
            var cevap = JSON.parse(response.data.data);
            if (cevap.result == false) {
              this.$vs.dialog({
                color: "danger",
                title: "Hata",
                text: response.data.message,
                acceptText: "Kapat",
                accept: null
              });
              this.$vs.loading.close();
              return;
            }
            this.$vs.loading.close();
            this.masrafSilPopup = false;
            notify("İşlem Başarılı", "success", 2000);
            var cevap = JSON.parse(response.data.data);
            this.ListeleClick();
          });

        this.$vs.loading.close();
      } catch {
        this.$vs.loading.close();
        this.$vs.dialog({
          color: "danger",
          title: "Hata",
          text: "bir sorun oluştu lütfen tekrar deneyin.!",
          acceptText: "Kapat",
          accept: null
        });
      }
    },
    async satirEkle() {
      await this.modelTemizle();
      var i = this.formDetaylari.length + 1;
      const reqItem = {
        ID: i,
        Documents: [],
        EVRAKNO: this.selectedMasraf.EVRAKNO.trim(),
        SRNUM: "",
        TRNUM: "",
        MASRAFKODU: "",
        MASRAFADI: "",
        CARIKOD: "",
        CARIAD: "",
        ODEMETURU: "",
        ACIKLAMA: "",
        PROJEKODU: "",
        PROJEADI: "",
        TUTAR: "",
        PBR: "",
        EFATURAMI: false,
        FATURANO: "",
        CARIACIKLAMA: "",
        TARIH: moment(new Date()).format("YYYY/MM/DD")
      };
      this.formDetaylari.push(reqItem);
    },
    async masrafEkle() {
      await this.modelTemizle();
      var i = this.formlar.length + 1;
      const reqItem = {
        ID: i,
        EVRAKNO: "",
        DURUM: "01",
        DURUM_AD: "TASLAK",
        OLUSTURAN: this.olusturan,
        ONAYLAYAN: "",
        TARIH: moment(new Date()).format("DD/MM/YYYY")
      };
      this.formlar.push(reqItem);
    },
    async onaySend() {
      if (this.formDetaylari.length == 0) {
        notify("Onaya Gönderilecek Masraf Yok !", "error", 2000);
        return;
      }

      var jsonmodel = {
        VOUCHERNO: this.selectedMasraf.EVRAKNO,
        GROUP_CODE_01: "02"
      };
      this.$vs.loading();

      try {
        var request = {
          FunctionName: "MasrafFormuStatuDegistir",
          MacroName: "D7KSUP010",
          JsonParams: JSON.stringify(jsonmodel)
        };
        await this.$http
          .post("Com/MacroRunnerWithAuth", request)
          .then(response => {
            var cevap = JSON.parse(response.data.data);

            if (cevap.result == "false") {
              this.$vs.dialog({
                color: "danger",
                title: "Hata",
                text: response.data.message,
                acceptText: "Kapat",
                accept: null
              });
              this.$vs.loading.close();
              return;
            }
            this.$vs.loading.close();
            notify("İşlem Başarılı", "success", 2000);
            var cevap = JSON.parse(response.data.data);
            this.ListeleClick();
          });

        this.$vs.loading.close();
      } catch {
        this.$vs.loading.close();
        this.$vs.dialog({
          color: "danger",
          title: "Hata",
          text: "bir sorun oluştu lütfen tekrar deneyin.!",
          acceptText: "Kapat",
          accept: null
        });
      }

      // this.kriterler1 = {
      //   metin1: this.selectedMasraf.EVRAKNO.trim(),
      //   metin2: "02",
      //   queryKey: "MasrafFormuStatuDegistir"
      // };
      // await this.$http
      //   .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
      //   .then(response => {
      //     if (response.status == 200) {
      //       var cevap = JSON.parse(response.data.data.dataJson);
      //       this.ListeleClick();
      //       notify("İşlem Başarılı", "success", 2000);
      //     }
      //   })
      //   .catch(error => {
      //     this.$vs.loading.close();
      //     this.$vs.notify({
      //       title: "Hata",
      //       text: error.response.data.Message,
      //       color: "red",
      //       position: "top-center"
      //     });
      //   });
    },
    async dateChange() {
      var tarih = moment(new Date(this.masrafDetay.TARIH)).format("YYYY/MM/DD");
      this.masrafDetay.TARIH = tarih;
    },
    //Masraf detay ekranındaki kaydet Resim yükleme alanı
    // MASRAF kaydet sonra çalışıyor
    async resimYukle() {
      var files = [];
      this.imageRows.forEach(s => {
        if (!s.remove) {
          files.push(s);
        }
      });
      this.$refs.upload.filesx = [];
      this.$refs.upload.srcs = [];
      this.imageRows = [];
      if (files.length == 0) {
        await this.masrafKaydet();
        return;
      }
      this.$vs.loading();
      var user = JSON.parse(localStorage.getItem("UserData"));
      var compKey = localStorage.getItem("secilenFirmaKeyi");
      this.urlRequest = `https://document.d7ksuper.com/api/ApiDocument/ekle?id=0&uygulamaAdi=MasrafFormu&firmaAdi=${compKey}&UserId=${user.id}&&documentName=aekurt`;

      var request = new FormData();
      var index = 0;
      files.forEach(element => {
        request.append("file[" + index + "]", element);
        index++;
      });
      await axios
        .post(this.urlRequest, request)
        .then(async response => {
          if (response.status == 200) {
            this.$vs.loading.close();
            var satirlar = response.data.Data;
            satirlar.forEach(or => {
              this.masrafDetay.Documents.push(or.DocumentName);
            });

            await this.masrafKaydet();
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
    async masrafKaydet() {
      if (this.masrafDetay.MASRAFKODU == "") {
        notify("Masraf Kodu Boş Olamaz!", "error", 2000);
        return;
      }
      if (this.masrafDetay.ACIKLAMA == "") {
        notify("Açıklama Boş Olamaz!", "error", 2000);
        return;
      }
      if (this.masrafDetay.TUTAR == "" || this.masrafDetay.TUTAR == 0) {
        notify("Tutar Boş Olamaz!", "error", 2000);
        return;
      }
      if (this.masrafDetay.PBR == "") {
        notify("Para Birimi Boş Olamaz!", "error", 2000);
        return;
      }

      if (this.masrafDetay.FATURANO == "") {
        notify("Fiş Numarası Boş Olamaz!", "error", 2000);
        return;
      }
      if (
        this.masrafDetay.EFATURAMI == false ||
        this.masrafDetay.EFATURAMI == 0
      ) {
        this.masrafDetay.EFATURAMI = false;
      } else if (
        this.masrafDetay.EFATURAMI == true ||
        this.masrafDetay.EFATURAMI == 1
      ) {
        this.masrafDetay.EFATURAMI = true;
      }
      this.masrafKodlari.forEach(x => {
        if (x.KOD == this.masrafDetay.MASRAFKODU) {
          this.masrafDetay.MASRAFADI = x.AD;
        }
      });
      this.formDetaylari.forEach(s => {
        if (s.ID == this.masrafDetay.ID) {
          s.Documents = this.masrafDetay.Documents;
          s.TUTAR = this.masrafDetay.TUTAR;
          s.PBR = this.masrafDetay.PBR;
          s.EFATURAMI = this.masrafDetay.EFATURAMI;
          s.FATURANO = this.masrafDetay.FATURANO;
          s.ACIKLAMA = this.masrafDetay.ACIKLAMA;
          s.TARIH = this.masrafDetay.TARIH;
          s.ODEMETURU = this.masrafDetay.ODEMETURU;
          s.CARIAD = this.masrafDetay.CARI.AD;
          s.CARIKOD = this.masrafDetay.CARI.KOD;
          s.CARIACIKLAMA = this.masrafDetay.CARIACIKLAMA;
          s.MASRAFADI = this.masrafDetay.MASRAFADI;
          s.MASRAFKODU = this.masrafDetay.MASRAFKODU;
          s.PROJEADI = this.masrafDetay.PROJE.AD;
          s.PROJEKODU = this.masrafDetay.PROJE.KOD;
        }
      });
      this.modelTemizle();
    },
    async masrafFormKaydet() {
      this.$vs.loading();
      this.formDetaylari.forEach(s => {
        if (s.EFATURAMI == 0 || s.EFATURAMI == false) {
          s.EFATURAMI = 0;
        }
        if (s.EFATURAMI == 1 || s.EFATURAMI == true) {
          s.EFATURAMI = true;
        }
      });
      var jsonmodel = {
        items: this.formDetaylari
      };
      try {
        var request = {
          FunctionName: "MasrafFormuOlustur",
          MacroName: "D7KSUP010",
          JsonParams: JSON.stringify(jsonmodel)
        };
        await this.$http
          .post("Com/MacroRunnerWithAuth", request)
          .then(response => {
            var cevap = JSON.parse(response.data.data);
            if (cevap.result == false) {
              this.$vs.dialog({
                color: "danger",
                title: "Hata",
                text: response.data.message,
                acceptText: "Kapat",
                accept: null
              });
              this.$vs.loading.close();
              return;
            }
            this.$vs.loading.close();
            var cevap = JSON.parse(response.data.data);
            this.ListeleClick();
          });

        this.$vs.loading.close();
      } catch {
        this.$vs.loading.close();
        this.$vs.dialog({
          color: "danger",
          title: "Hata",
          text: "bir sorun oluştu lütfen tekrar deneyin.!",
          acceptText: "Kapat",
          accept: null
        });
      }
    },
    async handleFileChange() {
      this.imageRows = this.$refs.upload.filesx;
      var sil = 0;
      this.imageRows.forEach(s => {
        if (
          s.name.includes(".png") ||
          s.name.includes(".jpg") ||
          s.name.includes(".jpeg")
        ) {
          sil = 1;
        }
        if (sil == 0) {
          this.$refs.upload.filesx.forEach(x => {
            if (x.name == s.name) {
              this.$refs.upload.filesx.splice(x);
              this.$refs.upload.srcs.splice(x);
            }
          });
          notify(
            "Eklediğiniz Dosya Resim Formatında Değildir ! Örn(.jpg, .png, .jpeg)",
            "error",
            2500
          );
        }
        sil = 0;
      });
    },
    //3.secme alanı satırı direk doldurma
    async detaygor(detay) {
      this.modelTemizle();

      this.acikKontrol = 1;
      this.selectedDetay = []; // detay renk değişimi
      this.selectedDetay = detay; // detay renk değişimi
      this.masrafDetay.ID = detay.ID;
      this.masrafDetay.ODEMETURU = detay.ODEMETURU;
      this.masrafDetay.MASRAFKODU = detay.MASRAFKODU;
      this.masrafDetay.TUTAR = detay.TUTAR;
      if (detay.PBR == "") {
        this.masrafDetay.PBR = detay.PBR;
      } else {
        this.masrafDetay.PBR = detay.PBR.trim();
      }

      this.masrafDetay.ACIKLAMA = detay.ACIKLAMA;
      if (detay.EFATURAMI == false || detay.EFATURAMI == 0) {
        this.masrafDetay.EFATURAMI = false;
      } else if (detay.EFATURAMI == true || detay.EFATURAMI == 1) {
        this.masrafDetay.EFATURAMI = true;
      }
      this.masrafDetay.CARIACIKLAMA = detay.CARIACIKLAMA;
      this.masrafDetay.FATURANO = detay.FATURANO;
      this.masrafDetay.EVRAKNO = detay.EVRAKNO;
      this.masrafDetay.Documents = detay.Documents;
      const cariItem = {
        KOD: detay.CARIKOD,
        AD: detay.CARIAD
      };
      this.masrafDetay.CARI = cariItem;
      const projeItem = {
        KOD: detay.PROJEKODU,
        AD: detay.PROJEADI
      };
      this.masrafDetay.PROJE = projeItem;
      this.masrafDetay.TARIH = detay.TARIH;
    },
    //2.Seçme alanı bu kısımda seçilen evrak satır bilgileri cagırılıp ve dokumanlar cagırılıp listedeki srnumlar ile eşleştirilip detaylara dağıtılıyor.
    async masrafSec(form) {
      this.selectedMasraf = [];
      this.selectedDetay = [];
      this.formDetaylari = [];
      this.selectedMasraf = form;
      this.modelTemizle();

      this.$vs.loading();

      this.kriterler1 = {
        metin1: form.EVRAKNO.trim(),
        queryKey: "MasrafFormuSatirBilgileri"
      };
      await this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then(async response => {
          if (response.status == 200) {
            var satirlar = JSON.parse(response.data.data.dataJson);
            var i = 1;
            satirlar.forEach(or => {
              const reqItem = {
                ID: i, // bu id kendim olusturdum ve yeni satır eklediğimde takip etmek için
                Documents: [],
                EVRAKNO: or.EVRAKNO,
                SRNUM: or.SRNUM,
                TRNUM: or.TRNUM,
                MASRAFKODU: or.MASRAFKODU,
                MASRAFADI: or.MASRAFADI,
                CARIKOD: or.CARIKOD,
                CARIAD: or.CARIAD,
                ODEMETURU: or.ODEMETURU,
                ACIKLAMA: or.ACIKLAMA,
                PROJEKODU: or.PROJEKODU,
                PROJEADI: or.PROJEADI,
                TUTAR: or.TUTAR,
                PBR: or.PBR,
                EFATURAMI: or.EFATURAMI,
                FATURANO: or.FATURANO,
                CARIACIKLAMA: or.CARIACIKLAMA,
                TARIH: or.TARIH
              };
              i = i + 1;
              this.formDetaylari.push(reqItem);
              // console.log(this.formDetaylari);
            });
            // bu kısımda document cagirip dagitim yapıcam.
            this.kriterler1 = {
              metin1: form.EVRAKNO.trim(),
              queryKey: "MasrafFormuDokumanBilgileri"
            };
            await this.$http
              .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
              .then(response => {
                if (response.status == 200) {
                  this.$vs.loading.close();
                  var detaysatir = JSON.parse(response.data.data.dataJson);
                  this.formDetaylari.forEach(s => {
                    detaysatir.forEach(x => {
                      if (x.SRNUM == s.SRNUM) {
                        s.Documents.push(x.LINK);
                      }
                    });
                  });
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

      this.$vs.loading.close();
    },
    //ilk evrak yükleme
    async ListeleClick() {
      this.modelTemizle();
      this.selectedMasraf = [];
      this.selectedDetay = [];
      this.formDetaylari = [];

      //üst alan temizlemek için
      this.$vs.loading();
      this.dataSource = new DataSource({
        store: new ArrayStore({
          data: null,
          key: "ID"
        })
      });
      if (this.sorguKriter == "A") {
        this.kriterler1 = {
          queryKey: "MasrafFormuEvrakBilgileri"
        };
      } else if (this.sorguKriter == "T") {
        this.kriterler1 = {
          queryKey: "MasrafFormuEvrakBilgileriKapalilar"
        };
      }

      await this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then(response => {
          if (response.status == 200) {
            var satirlar = JSON.parse(response.data.data.dataJson);
            var i = 1;
            this.formlar = [];
            // console.log(satirlar);
            satirlar.forEach(or => {
              if (or.OLUSTURAN.trim() == this.olusturan.trim()) {
                const reqItem = {
                  ID: i, // bu id kendim olusturdum ve yeni satır eklediğimde takip etmek için
                  EVRAKNO: or.EVRAKNO,
                  DURUM: or.DURUM,
                  DURUM_AD: or.DURUM_AD,
                  OLUSTURAN: or.OLUSTURAN,
                  ONAYLAYAN: or.ONAYLAYAN,
                  TARIH: or.TARIH,
                  DIPTOPLAM: or.AMOUNT_OC,
                  DEPARTMAN: or.DEPARTMAN
                };
                i = i + 1;
                this.formlar.push(reqItem);
              }
            });
            // console.log(this.formlar);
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

      this.$vs.loading.close();
    },
    getRenkGorun(DURUM) {
      switch (DURUM) {
        case "01":
          return "#585858";
        case "02":
          return "#0077F0";
        case "03":
          return "#DB4747";
        case "04":
          return "#00D13E";
        case null:
          return "#dfdfdf";
        case "":
          return "#dfdfdf";
      }
    },
    projeonSearch(search, loading) {
      if (search.length >= 4) {
        loading(true);
        this.projesearch(loading, search, this);
      }
    },
    projesearch(loading, search, vm) {
      this.kriterler1 = {
        metin1: search,
        queryKey: "ProjeAramaLIKEMasrafFormu"
      };
      this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then(res => {
          this.projeBilgileri = JSON.parse(res.data.data.dataJson);
          loading(false);
        });
    },
    musterionSearch(search, loading) {
      if (search.length >= 4) {
        loading(true);
        this.musterisearch(loading, search, this);
      }
    },
    musterisearch(loading, search, vm) {
      this.kriterler1 = {
        metin1: search,
        queryKey: "MusteriAramaLIKEMasrafFormu"
      };
      this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then(res => {
          this.firmaBilgileri = JSON.parse(res.data.data.dataJson);
          loading(false);
        });
    },
    resimAc(document) {
      this.seciliResim = "";
      this.resimPopup = true;
      this.seciliResim = document;
    },
    closePopup() {
      this.masrafSilPopup = false;
    },
    async evrakYazdir() {
      var etiket = await this.etiketGetir("MasrafFormuYazdir");
      //console.log(etiket);
      var printContent = await this.icyazdir(etiket);

      var disp_setting =
        "toolbar=no,location=no,directories=no,menubar=no, scrollbars=no,width=1000, height=1000";
      var myWindow = window.open("", "", disp_setting);
      myWindow.document.open();
      myWindow.document.write(printContent);
      myWindow.document.close();
      myWindow.focus();
    },
    icyazdir(etiket) {
      var satirlar = this.formDetaylari;

      //console.log(satirlar);
      //console.log(this.selectedMasraf);

      var yenisatir = "";
      var formSatir = [];
      var parabirimi = "";

      var etiketAna = etiket.labelData;
      var etiketKapat = etiket.rowLabelData;

      var satirlarArray = [];
      var openEtiket = "";
      var satirTexts = "";
      var say = 0;
      for (let i = 0; i < satirlar.length; i++) {
        say = say + 1;
        yenisatir =
          "<tr><th style='text-align: left;'>@MASRAF</th><th style='text-align: left;'>@ACIKLAMA</th><th style='text-align: left;'>@ODEMETURU</th><th style='text-align: left;'>@FIRMA</th><th style='text-align: left;'>@TARIH</th><th style='text-align: right;'>@TUTAR</th><th style='text-align: left;'>@PBR</th></tr>";
        yenisatir = yenisatir.replaceAll(
          "@MASRAF",
          satirlar[i].MASRAFKODU + " - " + satirlar[i].MASRAFADI
        );
        yenisatir = yenisatir.replaceAll("@ACIKLAMA", satirlar[i].ACIKLAMA);

        yenisatir = yenisatir.replaceAll("@ODEMETURU", satirlar[i].ODEMETURU);
        yenisatir = yenisatir.replaceAll(
          "@FIRMA",
          satirlar[i].CARIAD == ""
            ? satirlar[i].CARIACIKLAMA
            : satirlar[i].CARIAD
        );
        yenisatir = yenisatir.replaceAll("@TARIH", satirlar[i].TARIH);
        yenisatir = yenisatir.replaceAll(
          "@TUTAR",
          formatAsCurrency(satirlar[i].TUTAR)
        );
        yenisatir = yenisatir.replaceAll("@PBR", satirlar[i].PBR);
        parabirimi = satirlar[i].PBR;

        satirTexts = satirTexts + yenisatir;

        if (say == 20 || i == satirlar.length - 1) {
          satirlarArray.push(satirTexts);
          satirTexts = "";
          say = 0;
        }
      }

      var diptoplam =
        "<tr><th style='text-align: left;'></th><th style='text-align: left;'></th><th style='text-align: left;'></th><th style='text-align: left;'></th><th style='text-align:right;'>TOPLAM</th><th style='text-align: right;'>" +
        formatAsCurrency(this.selectedMasraf.DIPTOPLAM) +
        "</th><th style='text-align: left;'>" +
        parabirimi +
        "</th></tr>";

      etiketKapat = etiketKapat.replaceAll(
        "@FORMNO",
        this.selectedMasraf.EVRAKNO
      );
      etiketKapat = etiketKapat.replaceAll(
        "@DEPARTMAN",
        this.selectedMasraf.DEPARTMAN
      );
      etiketKapat = etiketKapat.replaceAll(
        "@OLUSTURAN",
        this.selectedMasraf.OLUSTURAN
      );
      etiketKapat = etiketKapat.replaceAll(
        "@ONAYLAYAN",
        this.selectedMasraf.ONAYLAYAN
      );
      etiketKapat = etiketKapat.replaceAll(
        "@DURUMU",
        this.selectedMasraf.DURUM_AD
      );

      etiketKapat = etiketKapat.replaceAll("@TARIH", this.selectedMasraf.TARIH);

      for (let a = 0; a < satirlarArray.length; a++) {
        var form = etiket.labelData;
        form = form.replaceAll("@YeniSatir", satirlarArray[a]);

        if (a == satirlarArray.length - 1) {
          form = form.replaceAll("@AltKısım", etiketKapat);
          form = form.replaceAll("@SonSatir", diptoplam);
        } else {
          form = form.replaceAll(
            "@AltKısım",
            "<h5 style='text-align:center !important'>Next Page</h5>"
          );
        }
        form = form.replaceAll("@SonSatir", "");
        openEtiket = openEtiket + form;
      }

      return openEtiket;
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
    async getOdemeYontem() {
      this.kriterler1 = {
        queryKey: "MasrafFormuOdemeTurleri"
      };
      var response = await this.$http.post(
        "v1/Dynamic/GetQueryReplaceData",
        this.kriterler1
      );
      this.odemeYontemleri = JSON.parse(response.data.data.dataJson);
    },
    async getMasrafKodlari() {
      this.kriterler1 = {
        queryKey: "MasrafKodlariMasrafFormu"
      };
      var response = await this.$http.post(
        "v1/Dynamic/GetQueryReplaceData",
        this.kriterler1
      );
      this.masrafKodlari = JSON.parse(response.data.data.dataJson);
    },
    async getParaBirimleri() {
      this.kriterler1 = {
        queryKey: "ParaBirimiMasrafFormu"
      };
      var response = await this.$http.post(
        "v1/Dynamic/GetQueryReplaceData",
        this.kriterler1
      );
      this.paraBirimleri = JSON.parse(response.data.data.dataJson);
    },
    async modelTemizle() {
      this.acikKontrol = 0;
      this.masrafDetay.EVRAKNO = "";
      this.masrafDetay.SRNUM = "";
      this.masrafDetay.TRNUM = "";
      this.masrafDetay.MASRAFKODU = "";
      this.masrafDetay.MASRAFADI = "";
      this.masrafDetay.CARIKOD = "";
      this.masrafDetay.CARIAD = "";
      this.masrafDetay.ODEMETURU = "";
      this.masrafDetay.ACIKLAMA = "";
      this.masrafDetay.PROJEKODU = "";
      this.masrafDetay.PROJEADI = "";
      this.masrafDetay.TUTAR = 0;
      this.masrafDetay.PBR = "";
      this.masrafDetay.EFATURAMI = false;
      this.masrafDetay.FATURANO = "";
      this.masrafDetay.CARIACIKLAMA = "";
      this.masrafDetay.Documents = [];
      this.masrafDetay.CARI = [];
      this.masrafDetay.PROJE = [];

      // this.$refs.upload.filesx = [];
      // this.$refs.upload.srcs = [];
      // this.imageRows = [];
    }
  }
};
</script>

<style>
#masraf:hover {
  outline: 1px solid #c1ffd1;
}
#masraf:active {
  background-color: #c1ffd1;
}
#masrafdetay:hover {
  outline: 1px solid #c1ffd1;
}
#masrafdetay:active {
  background-color: #c1ffd1;
}
.vuesax-app-is-ltr .con-input-upload {
  height: 80px;
  width: 80px;
}
.vx-card .vx-card__collapsible-content img {
  height: 80px;
  width: 80px;
}
.vuesax-app-is-ltr .con-img-upload .img-upload {
  height: 80px;
  width: 80px;
}

.image-area {
  position: relative;
  width: 100%;
  background: #333;
  padding: 0;
  margin: 0;
}
.image-area img {
  max-width: 100%;
  height: auto;
  padding: 0;
  margin: 0;
}
.remove-image {
  display: none;
  position: absolute;
  top: -5px;
  right: -10px;
  border-radius: 5em;
  padding: 0;
  margin: 0;
  text-decoration: none;
  font: 900 21px/20px sans-serif;
  background: #555;
  color: #fff;
}
#img-button {
  padding: 5px;
}
.remove-image:hover {
  background: #e54e4e;
  padding: 3px 7px 5px;
  top: -11px;
  right: -11px;
}
.remove-image:active {
  background: #e54e4e;
  top: -10px;
  right: -11px;
  padding: 0;
  margin: 0;
}
</style>