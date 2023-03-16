<template>
  <div>
    <div class="vx-row">
      <div class="vx-col w-full">
        <vs-tabs vs-alignment="fixed" alignment="fixed">
          <vs-tab vs-label="Profile" label="Masraf Formları" vs-icon="account_circle">
            <div class="vx-row w-full">
              <div class="vx-col w-full lg:w-4/12"></div>
              <div class="vx-col w-full lg:w-2/12">
                <vs-button
                  style="
            width: 220px;
            margin-left: 5px;
            float: right;
            margin-top: -12px !important;
          "
                  width="100%"
                  @click="ListeleClick()"
                >LİSTELE & YENİLE</vs-button>
              </div>
              <div class="vx-col w-full lg:w-6/12"></div>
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
                  <vs-card
                    class="vx-col w-full"
                    style="height:600px;overflow: auto;background-color:#dfdfdf"
                  >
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
                    style="height:600px;overflow: auto;background-color:#dfdfdf"
                  >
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
                          <b>Fatura Fiş</b>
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
                          v-model="masrafDetay.CARIKOD"
                          :getOptionLabel="(firmaBilgileri) => firmaBilgileri.KOD"
                          @search="musterionSearch"
                        >
                          <template slot="no-options">Firma ara..</template>
                          <template slot="option" slot-scope="option">
                            <div class="d-center">{{ option["KOD"] +" - "+ option["AD"] }}</div>
                          </template>
                          <template slot="selected-option" slot-scope="option">
                            <div class="selected d-center">{{ option["KOD"] +" - "+ option["AD"] }}</div>
                          </template>
                        </v-select>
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
                          <b>Para Birimi</b>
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
                        <vs-card class="w-full">
                          <div class="vx-row" style="overflow: auto;">
                            <div
                              class="vx-col w-full lg:w-2/12"
                              v-for="document in masrafDetay.Documents"
                            >
                              <img :src="document" width="100" height="100px" />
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
                  </vs-card>
                </div>
                <div class="vx-row" style="margin-top:10px">
                  <vs-button @click="upload()">Tes</vs-button>
                  <vs-button @click="resimYukle()">GOnder</vs-button>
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
export default {
  props: ["url", "comp"],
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
        MASRAFKODU: "",
        MASRAFADI: "",
        CARIKOD: "",
        CARIAD: "",
        ODEMETURU: "",
        ACIKLAMA: "",
        PROJEKODU: "",
        PROJEADI: "",
        TUTAR: 0,
        PBR: "",
        EFATURAMI: null,
        FATURANO: "",
        CARIACIKLAMA: "",
        Documents: []
      }
    };
  },
  watch: {},
  created() {
    this.getOdemeYontem();
    this.getMasrafKodlari();
    this.getParaBirimleri();
  },
  methods: {
    async upload() {
      console.log("tes");
      console.log("resi", this.masrafDetay);
      console.log(this.masrafDetay.CARIKOD);
    },
    //Resim yükleme alanı
    async resimYukle() {
      var files = [];
      this.imageRows.forEach(s => {
        if (!s.remove) {
          files.push(s);
        }
      });
      if (files.length == 0) {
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
        .then(response => {
          if (response.status == 200) {
            this.$vs.loading.close();
            var satirlar = response.data.Data;
            satirlar.forEach(or => {
              this.masrafDetay.Documents.push(or.DocumentName);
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
      this.selectedDetay = [];
      this.satirDetaylari = [];
      this.selectedDetay = detay; // detay renk değişimi
      this.satirDetaylari = detay;
      this.masrafDetay.ODEMETURU = this.satirDetaylari.ODEMETURU;
      this.masrafDetay.MASRAFKODU = this.satirDetaylari.MASRAFKODU;
      this.masrafDetay.TUTAR = this.satirDetaylari.TUTAR;
      this.masrafDetay.PBR = this.satirDetaylari.PBR;
      this.masrafDetay.ACIKLAMA = this.satirDetaylari.ACIKLAMA;
      this.masrafDetay.EFATURAMI = this.satirDetaylari.EFATURAMI;
      this.masrafDetay.FATURANO = this.satirDetaylari.FATURANO;
      this.masrafDetay.Documents = this.satirDetaylari.LINK;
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
                CARIACIKLAMA: or.CARIACIKLAMA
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
      this.dataSource = new DataSource({
        store: new ArrayStore({
          data: null,
          key: "ID"
        })
      });

      this.kriterler1 = {
        queryKey: "MasrafFormuEvrakBilgileri"
      };
      await this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then(response => {
          if (response.status == 200) {
            var satirlar = JSON.parse(response.data.data.dataJson);
            this.formlar = satirlar;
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
      this.$refs.upload.filesx = [];
      this.$refs.upload.srcs = [];
      this.imageRows = [];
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