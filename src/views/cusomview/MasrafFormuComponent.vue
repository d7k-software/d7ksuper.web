<template>
  <div>
    <div class="vx-row w-full">
      <div class="vx-col w-full lg:w-11/12"></div>
      <div class="vx-col w-full lg:w-1/12">
        <vs-button class="w-full" color="success" @click="ListeleClick()">YENİLE</vs-button>
      </div>
    </div>

    <div class="vx-row" style="margin-top: 10px">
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
          <vs-card
            class="vx-col w-full"
            style="height:600px;overflow: auto;background-color:#dfdfdf"
          >
            <div class="vx-row">
              <div class="vx-col w-full" style="height:510px;overflow: auto;">
                <table style="width:100%">
                  <tr @click="masrafSec(form)" class="w-full" v-for="form in formlar">
                    <vs-card
                      class="w-full"
                      style="height:100px"
                      id="masraf"
                      v-bind:style="`background-color:${(selectedMasraf &&  selectedMasraf.EVRAKNO == form.EVRAKNO) ? '#c1ffd1': 'white'}`"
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
                          <h6 style="float:right">{{form.DURUM_AD }}</h6>
                        </div>
                      </div>
                    </vs-card>
                  </tr>
                </table>
              </div>
            </div>
            <div class="vx-row" style="margin-top:10px;" v-if="formDetaylari.length>0">
              <div class="vx-col w-full lg:w-6/12">
                <vs-button
                  color="warning"
                  class="w-full"
                  @click="()=>{duzeltPopup=true}"
                >Düzeltme İste</vs-button>
              </div>
              <div class="vx-col w-full lg:w-6/12">
                <vs-button color="success" class="w-full" @click="()=>{onayPopup=true}">Onayla</vs-button>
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
          <vs-card
            class="vx-col w-full"
            style="height:600px;overflow: auto;background-color:#dfdfdf"
          >
            <table style="width:100%">
              <tr @click="detaygor(detay)" v-for="detay in formDetaylari">
                <vs-card
                  style="height:130px"
                  id="masrafdetay"
                  v-bind:style="`background-color:${(selectedDetay &&  selectedDetay.SRNUM == detay.SRNUM) ? '#6BD089': 'white'}`"
                >
                  <div class="vx-row" style="margin-top:5px">
                    <div class="vx-col w-full lg:w-6/12">
                      <h6 maxlength="3">{{detay.ACIKLAMA}}</h6>
                    </div>
                    <div class="vx-col w-full lg:w-6/12" style="float:right">
                      <h6 style="float:right">Detay</h6>
                    </div>
                  </div>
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
                </vs-card>
              </tr>
            </table>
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
          <vs-card
            class="vx-col w-full"
            style="height:600px;overflow: auto;background-color:#dfdfdf;color:black"
          >
            <div
              class="vx-row"
              v-bind:style="`display:${(selectedDetay &&  selectedDetay.TUTAR == masrafDetay.TUTAR) ? 'block': 'none'}`"
            >
              <div class="vx-col w-full">
                <div class="vx-row" style="margin-top:10px">
                  <div class="vx-col w-full">
                    <h6>
                      <b>Tarih</b>
                    </h6>
                    <vs-input
                      v-model="masrafDetay.TARIH"
                      disabled
                      class="w-full"
                      style="background-color:white;color:black !important"
                    ></vs-input>
                  </div>
                </div>
                <div class="vx-row" style="margin-top:10px">
                  <div class="vx-col w-full">
                    <h6>
                      <b>Masraf Kodu</b>
                    </h6>
                    <vs-input
                      v-model="masrafDetay.MASRAFKODAD"
                      style="background-color:white;color:black !important"
                      class="w-full"
                      disabled
                    ></vs-input>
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
                      disabled
                    ></vs-textarea>
                  </div>
                </div>
                <div class="vx-row">
                  <div class="vx-col w-full lg:w-6/12">
                    <h6>
                      <b>Fatura Fiş</b>
                    </h6>
                    <vs-input
                      v-model="masrafDetay.FATURANO"
                      disabled
                      class="w-full"
                      style="background-color:white;color:black !important"
                    ></vs-input>
                  </div>
                  <div class="vx-col w-full lg:w-6/12">
                    <vs-checkbox
                      disabled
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
                    <vs-input
                      v-model="masrafDetay.CARIKODAD"
                      style="background-color:white;color:black !important"
                      class="w-full"
                      disabled
                    ></vs-input>
                  </div>
                </div>
                <div class="vx-row" style="margin-top:10px">
                  <div class="vx-col w-full">
                    <h6>
                      <b>Firma Açıklama</b>
                    </h6>
                    <vs-input
                      v-model="masrafDetay.CARIACIKLAMA"
                      style="background-color:white;color:black !important"
                      class="w-full"
                      disabled
                    ></vs-input>
                  </div>
                </div>

                <div class="vx-row" style="margin-top:10px">
                  <div class="vx-col w-full">
                    <h6>
                      <b>Ödeme Türü</b>
                    </h6>
                    <vs-input
                      v-model="masrafDetay.ODEMETURU"
                      style="background-color:white;color:black !important"
                      class="w-full"
                      disabled
                    ></vs-input>
                  </div>
                </div>
                <div class="vx-row" style="margin-top:10px">
                  <div class="vx-col w-full lg:w-6/12">
                    <h6>
                      <b>Para Birimi</b>
                    </h6>
                    <vs-input
                      v-model="masrafDetay.TUTAR"
                      style="background-color:white;color:black !important"
                      class="w-full"
                      disabled
                    ></vs-input>
                  </div>
                  <div class="vx-col w-full lg:w-6/12">
                    <h6>
                      <b>Para Birimi</b>
                    </h6>
                    <vs-input
                      v-model="masrafDetay.PBR"
                      style="background-color:white;color:black !important"
                      class="w-full"
                      disabled
                    ></vs-input>
                  </div>
                </div>
                <div class="vx-row" style="margin-top:10px">
                  <div class="vx-col w-full">
                    <h6>
                      <b>Proje</b>
                    </h6>
                    <vs-input
                      v-model="masrafDetay.PROJEKODAD"
                      style="background-color:white;color:black !important"
                      class="w-full"
                      disabled
                    ></vs-input>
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
                          <img
                            :src="document"
                            width="100"
                            height="100px"
                            @click="resimAc(document)"
                          />
                        </div>
                      </div>
                    </vs-card>
                  </div>
                </div>
              </div>
            </div>
          </vs-card>
        </div>
      </div>
    </div>
    <vs-popup class="holamundo" title="Uyarı" height="auto" :active.sync="onayPopup">
      <div class="text" style="margin: 5% !important">
        <p style="text-align: center !important">
          <b>Masraf Formunu Onaylamak İstediğinize Eminmisiniz ?</b>
        </p>
      </div>

      <div class="vx-row" style="margin: 5% !important">
        <div class="vx-col sm:w-1/2 w-full">
          <vs-button color="success" type="border" class="w-full" @click="okSend()">Evet</vs-button>
        </div>
        <div class="vx-col sm:w-1/2 w-full">
          <vs-button class="w-full" color="danger" type="border" @click="closePopup()">Hayır</vs-button>
        </div>
      </div>
    </vs-popup>
    <vs-popup class="holamundo" title="Uyarı" height="auto" :active.sync="duzeltPopup">
      <div class="text" style="margin: 5% !important">
        <p style="text-align: center !important">
          <b>Masraf Formuna Düzeltme Talebinde Bulunmak İstediğinize Eminmisiniz ?</b>
        </p>
      </div>

      <div class="vx-row" style="margin: 5% !important">
        <div class="vx-col sm:w-1/2 w-full">
          <vs-button color="success" type="border" class="w-full" @click="editSend()">Evet</vs-button>
        </div>
        <div class="vx-col sm:w-1/2 w-full">
          <vs-button class="w-full" color="danger" type="border" @click="closePopup()">Hayır</vs-button>
        </div>
      </div>
    </vs-popup>
    <vs-popup class="holamundo" title="Resim" :active.sync="resimPopup">
      <div class="vx-row" style="margin-top:10px">
        <div class="vx-col w-full">
          <img :src="seciliResim" width="960" height="640" />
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
import vSelect from "vue-select";

export default {
  components: {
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
    vSelect
  },
  data() {
    return {
      selectedMasraf: [], // masraf renk değişimi için
      selectedDetay: [], //detay renk değişimi için
      formlar: [],
      formDetaylari: [],
      satirDetaylari: [],
      urlRequest: "",
      imageRows: [],
      odemeYontemleri: [],
      masrafKodlari: [],
      paraBirimleri: [],
      firmaBilgileri: [],
      masrafDetay: {
        EVRAKNO: "",
        SRNUM: "",
        TRNUM: "",
        MASRAFKODAD: "",
        CARIKODAD: "",
        ODEMETURU: "",
        ACIKLAMA: "",
        PROJEKODAD: "",
        TUTAR: 0,
        PBR: "",
        EFATURAMI: null,
        FATURANO: "",
        CARIACIKLAMA: "",
        Documents: [],
        TARIH: ""
      },
      resimPopup: false,
      seciliResim: "",
      onayPopup: false,
      duzeltPopup: false,
      olusturan: ""
    };
  },
  watch: {},
  created() {
    this.ListeleClick();
    var user = JSON.parse(localStorage.getItem("UserData"));

    this.olusturan = user.erpUserName;
    //this.getOdemeYontem();
    //this.getMasrafKodlari();
    //this.getParaBirimleri();
  },

  methods: {
    closePopup() {
      this.onayPopup = false;
      this.duzeltPopup = false;
    },
    resimAc(document) {
      this.seciliResim = "";
      this.resimPopup = true;
      this.seciliResim = document;
    },
    async okSend() {
      var jsonmodel = {
        VOUCHERNO: this.selectedMasraf.EVRAKNO,
        GROUP_CODE_01: "04"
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
            this.onayPopup = false;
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
    async editSend() {
      var jsonmodel = {
        VOUCHERNO: this.selectedMasraf.EVRAKNO,
        GROUP_CODE_01: "03"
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
            this.duzeltPopup = false;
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
    //3.secme alanı satırı direk doldurma
    async detaygor(detay) {
      this.modelTemizle();
      this.selectedDetay = [];
      this.satirDetaylari = [];
      this.selectedDetay = detay; // detay renk değişimi
      this.satirDetaylari = detay;
      this.masrafDetay.ODEMETURU = this.satirDetaylari.ODEMETURU;
      this.masrafDetay.MASRAFKODAD =
        this.satirDetaylari.MASRAFKODU + " - " + this.satirDetaylari.MASRAFADI;
      this.masrafDetay.CARIKODAD =
        this.satirDetaylari.CARIKOD + " - " + this.satirDetaylari.CARIAD;
      this.masrafDetay.PROJEKODAD =
        this.satirDetaylari.PROJEKODU + " - " + this.satirDetaylari.PROJEADI;
      this.masrafDetay.TUTAR = this.satirDetaylari.TUTAR;
      this.masrafDetay.PBR = this.satirDetaylari.PBR;
      this.masrafDetay.ACIKLAMA = this.satirDetaylari.ACIKLAMA;
      this.masrafDetay.EFATURAMI = this.satirDetaylari.EFATURAMI;
      this.masrafDetay.FATURANO = this.satirDetaylari.FATURANO;
      this.masrafDetay.CARIACIKLAMA = this.satirDetaylari.CARIACIKLAMA;
      this.masrafDetay.Documents = this.satirDetaylari.LINK;
      this.masrafDetay.TARIH = this.satirDetaylari.TARIH;
    },
    //2.Seçme alanı bu kısımda seçilen evrak satır bilgileri cagırılıp ve dokumanlar cagırılıp listedeki srnumlar ile eşleştirilip detaylara dağıtılıyor.
    async masrafSec(form) {
      this.selectedMasraf = [];
      this.selectedDetay = [];
      this.formDetaylari = [];
      this.satirDetaylari = [];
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

            satirlar.forEach(or => {
              const reqItem = {
                LINK: [],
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
              this.formDetaylari.push(reqItem);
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
                        s.LINK.push(x.LINK);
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
      this.satirDetaylari = [];
      //üst alan temizlemek için
      this.$vs.loading();

      this.kriterler1 = {
        queryKey: "MasrafFormuEvrakBilgileri"
      };
      await this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then(response => {
          if (response.status == 200) {
            var satirlar = JSON.parse(response.data.data.dataJson);
            this.formlar = [];
            satirlar.forEach(s => {
              if (s.DURUM.trim() == "02") {
                if (s.ONAYLAYAN.trim() == this.olusturan.trim()) {
                  this.formlar.push(s);
                }
              }
            });
            //this.formlar = satirlar;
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
      this.masrafDetay.EVRAKNO = "";
      this.masrafDetay.SRNUM = "";
      this.masrafDetay.TRNUM = "";
      this.masrafDetay.MASRAFKODAD = "";
      this.masrafDetay.CARIKOD = "";
      this.masrafDetay.CARIAD = "";
      this.masrafDetay.ODEMETURU = "";
      this.masrafDetay.ACIKLAMA = "";
      this.masrafDetay.PROJEKODU = "";
      this.masrafDetay.PROJEADI = "";
      this.masrafDetay.TUTAR = 0;
      this.masrafDetay.PBR = "";
      this.masrafDetay.EFATURAMI = null;
      this.masrafDetay.FATURANO = "";
      this.masrafDetay.CARIACIKLAMA = "";
      this.masrafDetay.Documents = [];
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
</style>