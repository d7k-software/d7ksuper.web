<template>
  <div class>
    <div class="vx-row" style="margin: 0">
      <div class="vx-col w-full lg:w-8/12"></div>

      <div class="vx-col w-full lg:w-2/12">
        <vs-button
          style="margin-top: 20px"
          color="orange"
          icon="icon-plus"
          icon-pack="feather"
          class="w-full"
          @click="satirEkle()"
        >Üretim Bildirimi</vs-button>
      </div>

      <div class="vx-col w-full lg:w-2/12" style="float: right !important">
        <vs-button
          style="margin-left: 5px; margin-top: 20px"
          color="success"
          class="w-full"
          icon-pack="feather"
          icon="icon-refresh-ccw"
          @click="listele()"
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
          <DxColumn width="280px" data-field="EVRAKNO" caption="EVRAKNO" alignment="left" />
          <DxColumn
            width="250px"
            data-field="TARIH"
            caption="TARIH"
            alignment="left"
            data-type="date"
            format="yyyy/MM/dd"
          />
          <DxColumn
            width="250px"
            data-field="SAAT"
            caption="SAAT"
            data-type="date"
            format="HH:mm"
            alignment="left"
          />
          <DxColumn width="290px" data-field="KOD" caption="Stok Kodu" alignment="left" />
          <DxColumn data-field="AD" caption="AD" alignment="left" :allow-editing="false" />
          <DxColumn
            width="200px"
            data-field="SF_MIKTAR"
            caption="MIKTAR"
            alignment="right"
            format="#,##0.00"
            :allow-editing="false"
          />
          <DxColumn
            width="200px"
            data-field="SF_SF_UNIT"
            caption="BİRİM"
            alignment="left"
            :allow-editing="false"
          />

          <DxColumn caption="ACTIONS" alignment="left" cell-template="duzenleSatir" />
          <template #duzenleSatir="{ data }">
            <div class="vx-row" style="margin: auto; width: 120px; float: left">
              <vx-tooltip text="yazdır" style="margin-left: 5px; margin-right: 5px">
                <vs-button
                  radius
                  size="small"
                  alignment="center"
                  color="success"
                  @click="evrakAuto(data.data.EVRAKNO)"
                  type="filled"
                  icon-pack="feather"
                  icon="icon-check"
                ></vs-button>
              </vx-tooltip>
              <vx-tooltip text="Tekrar Üret" style="margin-left: 5px; margin-right: 5px">
                <vs-button
                  radius
                  size="small"
                  alignment="center"
                  color="#007AAE"
                  @click="tekrarUret(data.data.KOD,data.data.AD,data.data.SF_SF_UNIT)"
                  type="filled"
                  icon-pack="feather"
                  icon="icon-plus"
                ></vs-button>
              </vx-tooltip>
              <vx-tooltip text="Satır Sil" style="margin-left: 5px; margin-right: 5px">
                <vs-button
                  radius
                  size="small"
                  alignment="cener"
                  color="danger"
                  @click="satirSil(data.data)"
                  type="filled"
                  icon-pack="feather"
                  icon="icon-trash"
                ></vs-button>
              </vx-tooltip>
            </div>
          </template>
        </DxDataGrid>
      </div>
    </div>

    <!-- popup area -->
    <vs-popup class="holamundo" title="Üretim Bildirim Ekranı" :active.sync="popupAdd">
      <div class="vx-row">
        <div class="vx-col w-full lg:w-6/12">
          <label>Ürün Deposu</label>
          <vs-select autocomplete class="selectExample" v-model="urunDepo" width="100%">
            <vs-select-item
              :key="index"
              :value="item"
              :text="item.KOD + ' - ' + item.AD"
              v-for="(item, index) in urundepolar"
            />
          </vs-select>
        </div>
        <div class="vx-col w-full lg:w-6/12">
          <label>İmalat Depolar</label>
          <vs-select autocomplete class="selectExample" v-model="imalatDepo" width="100%">
            <vs-select-item
              :key="index"
              :value="item"
              :text="item.KOD + ' - ' + item.AD"
              v-for="(item, index) in imalatdepolar"
            />
          </vs-select>
        </div>
      </div>
      <div class="vx-row" style="margin-top:10px">
        <div class="vx-col w-full lg:w-9/12">
          <label style="color: red; margin-left: 3px">Ürün Seçiniz</label>
          <v-select
            label="AD"
            :filterable="false"
            :options="urunler"
            v-model="secilenUrun"
            :getOptionLabel="(urunler) => urunler.AD"
            @search="urunonSearch"
          >
            <!-- @input search den gelen veriler olacak yukarı alan -->
            <template slot="no-options">Ürün ara..</template>
            <template slot="option" slot-scope="option">
              <div class="d-center">{{ option["AD"] }} - {{ option["KOD"] }}</div>
            </template>
            <template slot="selected-option" slot-scope="option">
              <div class="selected d-center">{{ option["AD"] }} - {{ option["KOD"] }}</div>
            </template>
          </v-select>
        </div>
        <div class="vx-col w-full lg:w-3/12">
          <vs-button
            color="success"
            style="margin-top:18px"
            icon-pack="feather"
            icon="icon-plus"
            class="lg:w-full"
            @click="urunDeger(secilenUrun)"
          >Listele</vs-button>
        </div>
      </div>

      <div class="vx-row" style="margin-top: 10px">
        <div class="vx-col w-full lg:w-3/12">
          <vs-input type="number" v-model="STOK20T.PAKETMIKTAR" label="Paket Miktarı" />
        </div>
        <div class="vx-col lg:w-3/12">
          <vs-input type="number" v-model="STOK20T.PAKETICERIKMIKTAR" label="Paket İçerik Miktarı" />
        </div>
        <div class="vx-col lg:w-3/12">
          <vs-input type="number" v-model="toplamMik" disabled label="Toplam Miktar" />
        </div>
        <div class="vx-col lg:w-3/12">
          <vs-input v-model="STOK20T.IUNIT" disabled label="Birim" />
        </div>
      </div>

      <!-- source alanı -->
      <div class="vx-row" style="margin-top: 15px !important">
        <div class="vx-col w-full">
          <DxDataGrid
            :data-source="uretimSource"
            :show-row-lines="true"
            :show-borders="true"
            :column-auto-width="true"
            height="400px"
          >
            <DxPager
              :show-page-size-selector="true"
              :allowed-page-sizes="pageSizes"
              :show-info="true"
            />
            <DxExport :enabled="false" :allow-export-selected-data="true" />
            <DxPaging :enabled="true" />
            <DxHeaderFilter :visible="false" />
            <DxFilterRow :visible="false" />
            <DxFilterPanel :visible="false" />
            <DxEditing
              :allow-updating="false"
              :allow-adding="false"
              mode="cell"
              :allow-deleting="false"
              :use-icons="true"
            />
            <DxGroupPanel :visible="false" />
            <DxGrouping :auto-expand-all="false" />

            <DxColumn data-field="ID" caption="ID" :visible="false" />
            <DxColumn data-field="BOMREC_KAYNAKCODE" caption="Hammadde Kod" alignment="left" />

            <DxColumn data-field="AD" caption="Hammadde Adı" alignment="left" />
            <DxColumn
              data-field="KAYNAK0"
              caption="Hammadde Miktarı"
              alignment="right"
              :allow-editing="false"
              format="#,##0.00"
            />
            <DxColumn
              data-field="MAMULMIKTAR"
              caption="İhtiyaç Miktarı"
              alignment="right"
              :allow-editing="false"
            />
            <DxColumn
              data-field="SF_MIKTAR"
              caption="Stok Miktarı"
              alignment="right"
              :allow-editing="false"
              format="#,##0.00"
            />
            <DxColumn data-field="IUNIT" caption="BİRİM" alignment="left" :allow-editing="false" />
          </DxDataGrid>
        </div>
      </div>
      <!-- ekleme alanı  -->
      <div class="vx-row" style="margin-top: 13px">
        <div class="vx-col lg:w-4/12"></div>
        <div class="vx-col lg:w-4/12"></div>
        <div class="vx-col lg:w-4/12">
          <vs-button
            color="success"
            style="margin-bottom: 10px;float right !important"
            icon-pack="feather"
            icon="icon-plus"
            class="lg:w-full"
            @click="kaydet()"
          >Kaydet</vs-button>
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
  DxGroupPanel,
  DxGrouping,
  DxFilterRow,
  DxColumnFixing,
  DxHeaderFilter,
  DxFilterPanel,
  DxSelection,
  DxColumnChooser,
  DxPager,
  DxPaging,
  DxEditing
} from "devextreme-vue/data-grid";
import "vue-form-wizard/dist/vue-form-wizard.min.css";
import "flatpickr/dist/flatpickr.css";
import "vue2-datepicker/index.css";
import notify from "devextreme/ui/notify";
import DataSource from "devextreme/data/data_source";
import ArrayStore from "devextreme/data/array_store";
import GrupPopup from "../grupPopup.vue"; //gruplar için ekleniyor.
import vSelect from "vue-select";
import etiketServisi from "../../etiketServisi.js";

var emitter = require("tiny-emitter/instance");
export default {
  props: ["url", "comp"],
  components: {
    DxDataGrid,
    DxColumn,
    DxExport,
    vSelect,
    DxGroupPanel,
    DxGrouping,
    DxFilterRow,
    DxColumnFixing,
    DxHeaderFilter,
    DxFilterPanel,
    DxColumnChooser,
    DxSelection,
    GrupPopup,
    DxPager,
    DxPaging,
    DxEditing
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
      uretimSource: new DataSource({
        store: new ArrayStore({
          data: null,
          key: "ID"
        })
      }),

      popupAdd: false,
      secilenUrun: null,
      secilenUrun: {
        KOD: "",
        AD: ""
        //SF_SF_UNIT:"",
      },
      urunler: [],
      yetersizStokUretimizni: false,
      imageRows: [],
      /* İÇERİSİ DOLDURULACAK MODEL */
      STOK20T: {
        EVRAKNO: "",
        BOMREC_KAYNAKCODE: "",
        AD: "",
        IUNIT: "",
        KAYNAK0: "",
        SF_MIKTAR: "",
        KOD: "",
        PAKETMIKTAR: "",
        PAKETICERIKMIKTAR: "",
        TOPLAMMIKTAR: "",
        MAMULMIKTAR: ""
      },
      urunDepo: "",
      urundepolar: [],
      imalatDepo: "",
      imalatdepolar: []
    };
  },
  /* değer girilince içerik değişen alan */
  computed: {
    toplamMik() {
      this.STOK20T.TOPLAMMIKTAR =
        this.STOK20T.PAKETMIKTAR * this.STOK20T.PAKETICERIKMIKTAR;

      if (this.STOK20T.TOPLAMMIKTAR > 0) {
        this.hesapMethod();
      }

      return this.STOK20T.TOPLAMMIKTAR;
    }
  },
  mounted() {
    this.izinKontrol();
    this.imalatdepolariGetir();
    this.urundepolariGetir();
  },
  methods: {
    hesapMethod() {
      for (var i = 0; i < this.uretimSource.store()._array.length; i++) {
        var hesap =
          this.STOK20T.TOPLAMMIKTAR *
          this.uretimSource.store()._array[i].KAYNAK0;

        this.uretimSource.store()._array[i].MAMULMIKTAR = hesap.toFixed(2);
      }
      this.uretimSource.reload();
    },
    async listele() {
      this.dataSource = new DataSource({
        store: new ArrayStore({
          data: null,
          key: "ID"
        })
      });

      this.$vs.loading();
      this.kriterler1 = {
        queryKey: "UretimFisiGetir" /* BU ALAN DEĞİŞECEK */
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

            var satirlar = JSON.parse(response.data.data.dataJson);

            satirlar.forEach(or => {
              this.dataSource
                .store()
                .insert(or)
                .then(() => this.dataSource.reload());
            });
            // evrakNo, evrakSorgu, satirSorgu, evrakEtiket, satirEtiket, kontrol
            // ilk Sıra Evrak No, İkinci EvrakSorgusu, 3. Satırlar Sorgusu, 4.Evrak Etiket,5.Satır Etiket, 6. auto (aktif/pasif)
            etiketServisi.evrakSec(
              "",
              "GetStok20E",
              "GetStok20T",
              "",
              "GetStok20T",
              "pasif",
              ""
            );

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
    async satirEkle() {
      this.popupAdd = true;
      var imalatVarsayilan = this.imalatdepolar.filter(s => {
        return s.VARSAYILAN === 1;
      });
      if (imalatVarsayilan.length > 0) {
        this.imalatDepo = imalatVarsayilan[0];
        console.log(imalatVarsayilan);
      } else {
        this.imalatDepo = "";
      }
      var urunVarsayilan = this.urundepolar.filter(s => {
        return s.VARSAYILAN === 1;
      });
      if (urunVarsayilan.length > 0) {
        this.urunDepo = urunVarsayilan[0];
      } else {
        this.urunDepo = "";
      }

      this.uretimSource = new DataSource({
        store: new ArrayStore({
          data: null,
          key: "ID"
        })
      });
      this.STOK20T.PAKETICERIKMIKTAR = 0;
      this.STOK20T.PAKETMIKTAR = 0;
    },
    async tekrarUret(data, data2, data3) {
      // data degeri stok kodunu tutuyor data2 ad degerini tutuyor
      this.popupAdd = true;
      this.secilenUrun.KOD = data;
      this.secilenUrun.AD = data2;
      this.STOK20T.IUNIT = data3;

      this.uretimSource = new DataSource({
        store: new ArrayStore({
          data: null,
          key: "ID"
        })
      });
      this.STOK20T.PAKETICERIKMIKTAR = 0;
      this.STOK20T.PAKETMIKTAR = 0;
    },
    async urunDeger(secilenUrun) {
      if (secilenUrun.KOD != "" && secilenUrun.KOD != null) {
        this.evrakYukle(secilenUrun.KOD, "");
      }
    },
    async ekranTemizle() {
      /* POPUP EKRAN TEMİZLEMEK İÇİN */
      this.STOK20T.BOMREC_KAYNAKCODE = "";
      this.STOK20T.AD = "";
      this.STOK20T.IUNIT = "";
      this.STOK20T.BOMREC_KAYNAK0 = "";
      this.STOK20T.SF_MIKTAR = "";
    },
    async evrakYukle(KOD, islem) {
      this.uretimSource = new DataSource({
        store: new ArrayStore({
          data: null,
          key: "ID"
        })
      });
      if (islem == "") {
        this.STOK20T.KOD = ("          " + KOD).substr(-10);
      }
      if (this.STOK20T.KOD != "") {
        this.STOK20T.IUNIT = this.secilenUrun.IUNIT;
        this.$vs.loading();
        this.kriterler1 = {
          metin1: this.secilenUrun.KOD,
          queryKey: "UretimFisiKesmeGetir"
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

              var satirlar = JSON.parse(response.data.data.dataJson);

              satirlar.forEach(or => {
                this.uretimSource
                  .store()
                  .insert(or)
                  .then(() => this.uretimSource.reload());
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
      }
    },
    async kaydet() {
      if (this.urunDepo == "" || this.urunDepo == null) {
        notify("Ürün Depo Seçimi Boş Olamaz!", "error", 2222);
        return;
      }
      if (this.imalatDepo == "" || this.imalatDepo == null) {
        notify("İmalat Depo Seçimi Boş Olamaz!", "error", 2222);
        return;
      }
      if (this.secilenUrun == "" || this.secilenUrun == null) {
        notify("Ürün Seçimi Boş Olamaz!", "error", 2222);
        return;
      }
      if (this.STOK20T.PAKETMIKTAR == "" || this.STOK20T.PAKETMIKTAR < "0") {
        notify("Paket Miktarı 0 veya Boş Olamaz!", "error", 2222);
        return;
      }
      if (
        this.STOK20T.PAKETICERIKMIKTAR == "" ||
        this.STOK20T.PAKETICERIKMIKTAR < "0"
      ) {
        notify("Paket İçerik Miktarı 0 veya Boş Olamaz!", "error", 2222);
        return;
      }
      var satirdata = this.uretimSource.store()._array;
      if (satirdata != null) {
        if (satirdata.length == 0) {
          notify("Ürün Ağacı Çağrılmamış !", "error", 2222);
          return;
        }
      }

      for (let i = 0; i < satirdata.length; i++) {
        const satir = satirdata[i];
        if (satir.MAMULMIKTAR == 0 || satir.MAMULMIKTAR < 0) {
          notify("İhtiyaç Miktarı Sıfır Olamaz!", "error", 2000);
          return;
        }
        if (this.yetersizStokUretimizni == false) {
          if (satir.MAMULMIKTAR > satir.SF_MIKTAR) {
            notify(
              "İhtiyaç Miktarı Stok Miktarından Fazla Olamaz!",
              "error",
              2222
            );
            return;
          }
        }
      }

      const req = [];

      satirdata.forEach(or => {
        const reqItem = {
          ID: or.ID,
          EVRAKNO: or.EVRAKNO,
          BOMREC_KAYNAKCODE: or.BOMREC_KAYNAKCODE,
          KAYNAK0: or.KAYNAK0,
          MAMULMIKTAR: or.MAMULMIKTAR,
          SF_MIKTAR: or.SF_MIKTAR,
          IUNIT: or.IUNIT
        };
        req.push(reqItem);
      });

      var jsonmodel = {
        EVRAKNO: this.STOK20T.EVRAKNO,
        AD: this.secilenUrun.AD,
        KOD: this.secilenUrun.KOD,
        PAKETMIKTAR: this.STOK20T.PAKETMIKTAR,
        PAKETICERIKMIKTAR: this.STOK20T.PAKETICERIKMIKTAR,
        TOPLAMMIKTAR: this.toplamMik,
        IUNIT: this.STOK20T.IUNIT,
        data: req,
        AMBCODE: this.urunDepo.KOD,
        IMALATAMBCODE: this.imalatDepo.KOD
      };

      var jsonconvert = JSON.stringify(jsonmodel);

      var request = {
        FunctionName: "d7kRun",
        MacroName: "D7KSUP007",
        JsonParams: jsonconvert,
        MacroKey: "UretimFisiKesmeOlustur"
      };

      this.$vs.loading();
      var response0 = await this.$http.post("Com/RunMacroWithAuth", request);
      this.$vs.loading.close();
      var response = JSON.parse(response0.data.data);
      this.$vs.loading.close();
      if (response == null) {
        this.$vs.loading.close();
        this.$vs.dialog({
          color: "danger",
          title: "Hata",
          text: "Evrak İşlenirken Hata Oluştu.!",
          acceptText: "Kapat",
          accept: null
        });
        return;
      }

      if (response.result == false) {
        this.$vs.loading.close();
        this.$vs.dialog({
          color: "danger",
          title: "Hata",
          text: response.message,
          acceptText: "Kapat",
          accept: null
        });
      } else {
        this.$vs.loading.close();
        this.$vs.dialog({
          color: "success",
          title: "Başarılı",
          text: "İşlem Başarılı Bir Şekilde Gerçekleştirildi",
          acceptText: "Kapat",
          accept: null
        });
        this.popupAdd = false;

        this.evrakAuto(response.data);
      }
    },
    async evrakAuto(evrakno) {
      if (evrakno != "") {
        etiketServisi.evrakSec(
          evrakno,
          "GetStok20E",
          "GetStok20T",
          "",
          "GetStok20T",
          "pasif",
          ""
        );
        console.log(evrakno);
        emitter.emit("EvrakGoruntuleAc", evrakno.trim());
      } else {
        notify("Evrak Boş Olamaz..!", "error", 2500);
        return;
      }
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
        queryKey: "UrunkodAdSource"
      };
      this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then(res => {
          vm.urunler = JSON.parse(res.data.data.dataJson);
          loading(false);
        });
    },
    async izinKontrol() {
      var userData = JSON.parse(localStorage.getItem("UserData"));
      var customerIdCode = userData.companies[0].customerId;
      this.$http
        .get("v1/User/GetComponentSettings?Id=" + customerIdCode)
        .then(cevapYetkisi => {
          var yetkiKontrol = cevapYetkisi.data.data;
          yetkiKontrol.forEach(or => {
            if (or.key == "YetersizStokUretimYapabilirmi") {
              if (or.value == "Evet") {
                this.yetersizStokUretimizni = true;
              }
            }
          });
        });
      return;
    },
    async satirSil(data) {
      this.$vs.dialog({
        type: "confirm",
        color: "danger",
        title: `Evrak Sil`,
        text: "Silmek istediğinizden eminmisiniz.",
        acceptText: "Sil",
        cancelText: "Vazgeç",
        accept: async () => {
          this.seciliSatir = data;
          var kriterler2 = {
            ModulName: "STOK20",
            DocNo: this.seciliSatir.EVRAKNO
          };

          var request = {
            FunctionName: "d7kRun",
            MacroName: "D7KSUP007",
            JsonParams: JSON.stringify(kriterler2),
            MacroKey: "EvrakSil"
          };
          this.$vs.loading();
          var response0 = await this.$http.post(
            "Com/RunMacroWithAuth",
            request
          );
          var response = JSON.parse(response0.data.data);
          this.dataSource.store().remove(data.ID);
          this.$vs.loading.close();

          if (response.result == false) {
            this.$vs.dialog({
              color: "danger",
              title: "Hata",
              text: response.message,
              acceptText: "Kapat",
              accept: null
            });
          }
          this.dataSource.reload();
        }
      });
    },
    async imalatdepolariGetir() {
      this.kriterler1 = {
        queryKey: "UretimFisiKesmeImalatDepoGetir"
      };
      var response = await this.$http.post(
        "v1/Dynamic/GetQueryReplaceData",
        this.kriterler1
      );
      this.imalatdepolar = JSON.parse(response.data.data.dataJson);
    },
    async urundepolariGetir() {
      this.kriterler1 = {
        queryKey: "UretimFisiKesmeUrunDepoGetir"
      };
      var response = await this.$http.post(
        "v1/Dynamic/GetQueryReplaceData",
        this.kriterler1
      );

      this.urundepolar = JSON.parse(response.data.data.dataJson);
    }
  }
};
</script>
