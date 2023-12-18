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
          :disabled="butonyetkiBilgisi=='yok'"
        >Yeni Ziyaretçi</vs-button>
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
          <DxColumn width="160px" data-field="EVRAKNO" caption="EVRAKNO" alignment="left" />
          <DxColumn
            width="170px"
            data-field="G_ISLEM_TARIHI"
            caption="Ziyaret Tarihi"
            alignment="left"
            data-type="date"
            format="yyyy/MM/dd"
          />
          <DxColumn
            width="170px"
            data-field="G_ISLEM_SAATI"
            caption="Ziyaretçi Giriş Saati"
            data-type="time"
            format="HH:mm"
            alignment="left"
          />

          <DxColumn width="180px" data-field="GK_1" caption="Kategori" alignment="left" />
          <DxColumn width="200px" data-field="GK_2" caption="Kargo Türü" alignment="left" />
          <DxColumn
            width="200px"
            data-field="AD"
            caption="Ziyaretçi Ad"
            alignment="left"
            maxlength="50"
          />
          <DxColumn
            width="200px"
            data-field="SOYAD"
            caption="Ziyaretçi Soyad"
            alignment="left"
            :allow-editing="false"
            maxlength="50"
          />
          <DxColumn
            width="200px"
            data-field="FIRMA_UNVANI"
            caption="Geldiği Firma"
            alignment="left"
            :allow-editing="false"
            maxlength="50"
          />
          <DxColumn
            width="200px"
            data-field="ACIKLAMA"
            caption="Açıklama"
            alignment="left"
            :allow-editing="false"
            maxlength="50"
          />
          <DxColumn
            width="200px"
            data-field="KARTNO"
            caption=" Araç Plaka No"
            alignment="left"
            :allow-editing="false"
            maxlength="30"
          />
          <DxColumn
            width="200px"
            data-field="ZYRET_AD_SOYAD"
            caption="Kime Geldi "
            alignment="left"
            :allow-editing="false"
            maxlength="50"
          />
          <DxColumn
            width="180px"
            data-field="C_ISLEM_SAATI"
            caption="Ziyaretçi Çıkış Saati"
            data-type="date"
            format="HH:mm"
            alignment="left"
            maxlength="50"
          />
          <DxColumn
            width="180px"
            data-field="G_KILOMETRE_SAYACI"
            caption="Araç Giriş KM"
            alignment="left"
            data-type="number"
          />
          <DxColumn
            width="180px"
            data-field="C_KILOMETRE_SAYACI"
            caption="Araç Çıkış KM"
            alignment="left"
            data-type="number"
          />

          <DxColumn
            :fixed="true"
            fixedPosition="right"
            caption="ACTIONS"
            alignment="left"
            cell-template="duzenleSatir"
          />
          <template #duzenleSatir="{ data }">
            <div
              class="vx-row"
              style="margin: auto; width: 120px; float: left"
              v-if="butonyetkiBilgisi=='var'"
            >
              <vx-tooltip text="Düzenle" style="margin-left: 5px; margin-right: 5px">
                <vs-button
                  radius
                  size="small"
                  alignment="center"
                  color="warning"
                  @click="
                    () => {
                      satirDuzenle(data);
                      popupAdd = true;
                    }
                  "
                  type="filled"
                  icon-pack="feather"
                  icon="icon-settings"
                ></vs-button>
              </vx-tooltip>
              <!-- SATİR İPTAL -->
              <vx-tooltip text="Sil" style="margin-left: 5px; margin-right: 5px">
                <vs-button
                  radius
                  size="small"
                  alignment="cener"
                  color="danger"
                  @click="satirİptal(data.data)"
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
    <grup-popup
      class="holamundo"
      :title="aktifPopupBaslik"
      :tabloAdi="aktifPopupTablo"
      :kosul="aktifPopupEvrakNo"
      :veriler="aktifPopupVeriler"
      :active.sync="aktifPopupAc"
      @veridegisimiemit="veridegisimi"
    />
    <vs-popup
      class="holamundo"
      title="Ziyaretçi Kayıt Ekranı"
      :active.sync="popupAdd"
      style="z-index: 10"
    >
      <div class="vx-row">
        <div class="vx-col w-full lg:w-3/12">
          <div class="w-full">
            <label style="color: red; margin-left: 5px; font-size: 13px">ZIYARET TARIHI</label>
            <DxDateBox
              style="z-index: 50"
              :value="bugun"
              type="date"
              v-model="FZYRTGE.G_ISLEM_TARIHI"
              :format="kriterDateFormat"
              cssClass="dateBoxClasses"
            />
          </div>
        </div>
        <div class="vx-col w-full lg:w-3/12">
          <div class="w-full" id="myClass">
            <vs-input
              :value="bugun2"
              style="z-index: 50"
              label="IŞLEM SAATI"
              type="time"
              v-model="FZYRTGE.G_ISLEM_SAATI"
              :format="kriterDateFormat2"
              class="w-full"
            />
          </div>
        </div>
        <div class="vx-col w-full lg:w-3/12">
          <!-- -->
          <div class="w-full">
            <span style="font-size: 12px; margin-left: 3px" class="text-danger">KAYIT TIPI</span>
          </div>
          <div class="w-full">
            <vx-input-group
              class="mb-base"
              prependClasses="border border-solid border-grey border-r-0"
            >
              <template slot="prepend">
                <div class="prepend-text">
                  <a
                    href="#"
                    @click="
                      popupAc(
                        'GRUP KODLARI 1',
                        'GECOUST',
                        'ZYRTGRGK1',
                        grup1ler
                      )
                    "
                    class="flex items-center text-sm"
                  >
                    <feather-icon icon="EditIcon" svgClasses="w-5 h-5" />
                  </a>
                </div>
              </template>
              <vs-select
                :options="grup1ler"
                autocomplete
                class="selectExample"
                label
                v-model="FZYRTGE.GK_1"
                width="100%"
              >
                <vs-select-item
                  :key="index"
                  :value="item.KOD"
                  :text="item.KOD"
                  v-for="(item, index) in grup1ler"
                />
              </vs-select>
            </vx-input-group>
          </div>

          <!--  -->
        </div>
        <div class="vx-col w-full lg:w-3/12">
          <!-- -->
          <div class="w-full">
            <span style="font-size: 12px; margin-left: 3px" class="text-danger">KARGO TIPI</span>
          </div>
          <div class="w-full">
            <vx-input-group
              class="mb-base"
              prependClasses="border border-solid border-grey border-r-0"
            >
              <template slot="prepend">
                <div class="prepend-text">
                  <a
                    href="#"
                    @click="
                      popupAc(
                        'GRUP KODLARI 2',
                        'GECOUST',
                        'ZYRTGRGK2',
                        grup2ler
                      )
                    "
                    class="flex items-center text-sm"
                  >
                    <feather-icon icon="EditIcon" svgClasses="w-5 h-5" />
                  </a>
                </div>
              </template>
              <vs-select
                :options="grup2ler"
                autocomplete
                class="selectExample"
                label
                v-model="FZYRTGE.GK_2"
                width="100%"
              >
                <vs-select-item
                  :key="index"
                  :value="item.KOD"
                  :text="item.KOD"
                  v-for="(item, index) in grup2ler"
                />
              </vs-select>
            </vx-input-group>
          </div>

          <!--  -->
        </div>
      </div>
      <!-- 2 satır alanı  -->
      <div class="vx-row" style="margin-top: -6px">
        <div class="vx-col w-full lg:w-3/12">
          <vs-input label="AD" class="w-full" v-model="FZYRTGE.AD" />
        </div>
        <div class="vx-col w-full lg:w-3/12">
          <vs-input label="SOYAD" class="w-full" v-model="FZYRTGE.SOYAD" />
        </div>

        <div class="vx-col w-full lg:w-6/12">
          <vs-input label="ACIKLAMA" class="w-full" v-model="FZYRTGE.ACIKLAMA" />
        </div>
      </div>

      <!-- 3 satır alanı  -->
      <div class="vx-row" style="margin-top: 20px">
        <div class="vx-col w-full lg:w-3/12">
          <vs-input label="ARAC PLAKA NO" class="w-full" v-model="FZYRTGE.KARTNO" />
        </div>
        <div class="vx-col w-full lg:w-3/12">
          <vs-input label="ZIYARET EDILEN KISI" class="w-full" v-model="FZYRTGE.ZYRET_AD_SOYAD" />
        </div>
        <div class="vx-col w-full lg:w-3/12">
          <vs-input label="FIRMA UNVANI" class="w-full" v-model="FZYRTGE.FIRMA_UNVANI" />
        </div>
        <div class="vx-col w-full lg:w-3/12">
          <div class="w-full" id="myClass">
            <vs-input
              :value="bugun2"
              style="z-index: 50"
              label="CIKIS SAATI"
              type="time"
              v-model="FZYRTGE.C_ISLEM_SAATI"
              :format="kriterDateFormat2"
              class="w-full"
            />
          </div>
        </div>
      </div>

      <!-- source alanı -->

      <!-- ekleme alanı  -->
      <div class="vx-row" style="margin-top: 25px">
        <div class="vx-col w-full lg:w-3/12">
          <vs-input
            label="Araç Giriş Km"
            class="w-full"
            v-model="FZYRTGE.G_KILOMETRE_SAYACI"
            type="number"
          />
        </div>
        <div class="vx-col w-full lg:w-3/12">
          <vs-input
            label="Araç Çıkış Km"
            class="w-full"
            v-model="FZYRTGE.C_KILOMETRE_SAYACI"
            type="number"
          />
        </div>
        <div class="vx-col lg:w-6/12"></div>
      </div>
      <div class="vx-row" style="margin-top: 25px">
        <div class="vx-col w-full lg:w-4/12"></div>
        <div class="vx-col w-full lg:w-4/12"></div>
        <div class="vx-col lg:w-4/12">
          <vs-button
            color="success"
            style="margin-top: 20px;float right !important"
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
import DxDateBox from "devextreme-vue/date-box";
import moment from "moment";

export default {
  props: ["url", "comp"],
  components: {
    DxDataGrid,
    DxColumn,
    DxExport,
    vSelect,
    DxGroupPanel,
    DxDateBox,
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

      popupAdd: false,

      kriterDateFormat: { year: "4-digit", month: "narrow", day: "2-digit" },
      bugun: {
        year: new Date().getFullYear(),
        month: new Date().getMonth(),
        day: new Date().getDay()
      },
      kriterDateFormat2: {
        hour: "2-digit",
        minute: "2-digit"
      },
      bugun2: {
        hour: new Date().getHours(), // 0 - 23
        minute: new Date().getMinutes()
      },

      FZYRTGE: {
        ID: "",
        EVRAKNO: "",
        G_ISLEM_TARIHI: "",
        G_ISLEM_SAATI: "",
        GK_1: "",
        GK_2: "",
        AD: "",
        SOYAD: "",
        FIRMA_UNVANI: "",
        ACIKLAMA: "",
        KARTNO: "",
        KARTNO: "",
        ZYRET_AD_SOYAD: "",
        C_ISLEM_SAATI: "",
        G_KILOMETRE_SAYACI: 0,
        C_KILOMETRE_SAYACI: 0
      },
      aktifPopupBaslik: "",
      aktifPopupTablo: "",
      aktifPopupEvrakNo: "",
      aktifPopupVeriler: [],
      aktifPopupAc: false,
      grup1ler: null,
      grup2ler: null,
      nerden: "",
      butonyetkiBilgisi: "yok"
    };
  },
  /* değer girilince içerik değişen alan */
  computed: {},

  methods: {
    async satirDuzenle(deger) {
      // evrak numarasına göre düzenleme alanı

      this.nerden = "DUZENLE";
      this.FZYRTGE.ID = deger.data.ID;
      this.FZYRTGE.EVRAKNO = deger.data.EVRAKNO;
      this.FZYRTGE.G_ISLEM_TARIHI = deger.data.G_ISLEM_TARIHI;
      this.FZYRTGE.G_ISLEM_SAATI = deger.data.G_ISLEM_SAATI.trim();
      this.FZYRTGE.KOD = deger.data.KOD;
      this.FZYRTGE.AD = deger.data.AD;
      this.FZYRTGE.SOYAD = deger.data.SOYAD;
      this.FZYRTGE.FIRMA_UNVANI = deger.data.FIRMA_UNVANI;
      this.FZYRTGE.ACIKLAMA = deger.data.ACIKLAMA;
      this.FZYRTGE.KARTNO = deger.data.KARTNO;
      this.FZYRTGE.ZYRET_AD_SOYAD = deger.data.ZYRET_AD_SOYAD;
      this.FZYRTGE.C_ISLEM_SAATI = deger.data.C_ISLEM_SAATI.trim();
      this.FZYRTGE.G_KILOMETRE_SAYACI = deger.data.G_KILOMETRE_SAYACI;
      this.FZYRTGE.C_KILOMETRE_SAYACI = deger.data.C_KILOMETRE_SAYACI;
      if (deger.data.GK_1 != "") {
        this.FZYRTGE.GK_1 = deger.data.GK_1.trim();
      }
      if (deger.data.GK_2 != "") {
        this.FZYRTGE.GK_2 = deger.data.GK_2.trim();
      }

      //this.getGrupkod1(deger.data.GK_1 != "" ? deger.data.GK_1 : null);
      //this.getGrupkod2(deger.data.GK_2 != "" ? deger.data.GK_2 : null);
    },
    formatDate(newDate) {
      return moment(newDate).format("YYYY/MM/DD");
    },
    popupAc(popupBaslik, popupTablo, popupEvrakNo, popupVeriler) {
      this.aktifPopupBaslik = popupBaslik;
      this.aktifPopupTablo = popupTablo;
      this.aktifPopupEvrakNo = popupEvrakNo;
      this.aktifPopupVeriler = JSON.parse(JSON.stringify(popupVeriler));
      this.aktifPopupAc = true;
    },

    veridegisimi(tablonunAdi, kosulu, verileri, basariDurumu) {
      //grup popupdan sana gelen cevap
      if (basariDurumu == true) {
        if (kosulu == "ZYRTGRGK1") {
          this.grup1ler = verileri;
        } else if (kosulu == "ZYRTGRGK2") {
          this.grup2ler = verileri;
        }
      }
    },
    /* grup1 kodları */
    async getGrupkod1(x) {
      if (this.grup1ler == null) {
        this.kriterler1 = {
          metin1: "GECOUST",
          metin2: "ZYRTGRGK1",
          queryKey: "DinamikGrupDataGetir"
        };

        var response = await this.$http.post(
          "v1/Dynamic/GetQueryReplaceData",
          this.kriterler1
        );
        this.grup1ler = JSON.parse(response.data.data.dataJson);
      }
      if (x != null) {
        this.FZYRTGE.GK_1 = this.grup1ler.filter(s => s.KOD == x)[0].KOD;
      }
    },
    async getGrupkod2(x) {
      if (this.grup2ler == null) {
        this.kriterler1 = {
          metin1: "GECOUST",
          metin2: "ZYRTGRGK2",
          queryKey: "DinamikGrupDataGetir"
        };

        var response = await this.$http.post(
          "v1/Dynamic/GetQueryReplaceData",
          this.kriterler1
        );
        this.grup2ler = JSON.parse(response.data.data.dataJson);
      }
      if (x !== null) {
        this.FZYRTGE.GK_2 = this.grup2ler.filter(s => s.KOD == x)[0].KOD;
      }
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
        queryKey: "ZiyaretciListesiGetir"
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
      this.nerden = "EKLE";
      this.ekranTemizle();
    },

    async ekranTemizle() {
      this.FZYRTGE.EVRAKNO = "";
      this.FZYRTGE.G_ISLEM_TARIHI = "";
      this.FZYRTGE.G_ISLEM_SAATI = "";
      this.FZYRTGE.GK_1 = "";
      this.FZYRTGE.GK_2 = "";
      this.FZYRTGE.AD = "";
      this.FZYRTGE.SOYAD = "";
      this.FZYRTGE.FIRMA_UNVANI = "";
      this.FZYRTGE.ACIKLAMA = "";
      this.FZYRTGE.KARTNO = "";
      this.FZYRTGE.ZYRET_AD_SOYAD = "";
      this.FZYRTGE.C_ISLEM_SAATI = "";
      this.FZYRTGE.G_KILOMETRE_SAYACI = 0;
      this.FZYRTGE.C_KILOMETRE_SAYACI = 0;
    },

    async satirİptal(data) {
      this.$vs.dialog({
        type: "confirm",
        color: "danger",
        title: `Ziyaret Sil`,
        text: "Silmek istediğinizden eminmisiniz.",
        acceptText: "Sil",
        cancelText: "Vazgeç",
        accept: async () => {
          this.dataSource.store().remove(data.ID);
          this.FZYRTGE.EVRAKNO = data.EVRAKNO;
          var kriterler2 = {
            ModulName: "FZYRTG",
            DocNo: this.FZYRTGE.EVRAKNO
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
    async kaydet() {
      if (this.FZYRTGE.GK_1 == "KARGO ") {
        if (this.FZYRTGE.GK_2 == "") {
          notify("Kargo Türü Boş Olamaz!", "error", 2222);
          return;
        }
      }
      if (this.FZYRTGE.GK_1 == "ARAÇ") {
        if (this.FZYRTGE.KARTNO == "") {
          notify("Araç Plaka No Boş Olamaz!", "error", 2222);
          return;
        }
      }
      if (
        this.FZYRTGE.G_ISLEM_TARIHI == "" ||
        this.FZYRTGE.G_ISLEM_TARIHI == null
      ) {
        notify("Ziyaret Tarihi Boş Olamaz!", "error", 2222);
        return;
      }
      if (
        this.FZYRTGE.G_ISLEM_SAATI == "" ||
        this.FZYRTGE.G_ISLEM_SAATI == null
      ) {
        notify("Ziyaret Giriş Saati Boş Olamaz!", "error", 2222);
        return;
      }
      if (
        this.FZYRTGE.GK_1 == "" ||
        this.FZYRTGE.GK_1 == null ||
        this.FZYRTGE.GK_1 == undefined
      ) {
        notify("Kayıt Tipi Boş Olamaz!", "error", 2222);
        return;
      }

      if (
        this.FZYRTGE.AD == "" ||
        this.FZYRTGE.AD == null ||
        this.FZYRTGE.AD == undefined
      ) {
        notify("Ad Alanı Boş Olamaz!", "error", 2222);
        return;
      }
      if (
        this.FZYRTGE.SOYAD == "" ||
        this.FZYRTGE.SOYAD == null ||
        this.FZYRTGE.SOYAD == undefined
      ) {
        notify("Soyad Alanı Boş Olamaz!", "error", 2222);
        return;
      }
      if (
        this.FZYRTGE.ZYRET_AD_SOYAD == "" ||
        this.FZYRTGE.ZYRET_AD_SOYAD == null ||
        this.FZYRTGE.ZYRET_AD_SOYAD == undefined
      ) {
        notify("Ziyaret Edilen Kişi Boş Olamaz!", "error", 2222);
        return;
      }

      var jsonmodel = {
        EVRAKNO: this.FZYRTGE.EVRAKNO,
        G_ISLEM_TARIHI: this.formatDate(this.FZYRTGE.G_ISLEM_TARIHI),
        G_ISLEM_SAATI: this.FZYRTGE.G_ISLEM_SAATI,
        GK_1: this.FZYRTGE.GK_1,
        GK_2: this.FZYRTGE.GK_2,
        AD: this.FZYRTGE.AD,
        SOYAD: this.FZYRTGE.SOYAD,
        FIRMA_UNVANI: this.FZYRTGE.FIRMA_UNVANI,
        ACIKLAMA: this.FZYRTGE.ACIKLAMA,
        KARTNO: this.FZYRTGE.KARTNO,
        ZYRET_AD_SOYAD: this.FZYRTGE.ZYRET_AD_SOYAD,
        C_ISLEM_SAATI: this.FZYRTGE.C_ISLEM_SAATI,
        G_KILOMETRE_SAYACI: this.FZYRTGE.G_KILOMETRE_SAYACI,
        C_KILOMETRE_SAYACI: this.FZYRTGE.C_KILOMETRE_SAYACI
      };

      var jsonconvert = JSON.stringify(jsonmodel);

      var request = {
        FunctionName: "d7kRun",
        MacroName: "D7KSUP007",
        JsonParams: jsonconvert,
        MacroKey: "ZiyaretciGirisCikisTakip" /*değişecek alan */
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
        if (this.nerden == "EKLE") {
          this.dataSource
            .store()
            .insert({
              EVRAKNO: response.data,
              G_ISLEM_TARIHI: this.formatDate(this.FZYRTGE.G_ISLEM_TARIHI),
              G_ISLEM_SAATI: this.FZYRTGE.G_ISLEM_SAATI,
              GK_1: this.FZYRTGE.GK_1,
              GK_2: this.FZYRTGE.GK_2,
              AD: this.FZYRTGE.AD,
              SOYAD: this.FZYRTGE.SOYAD,
              FIRMA_UNVANI: this.FZYRTGE.FIRMA_UNVANI,
              ACIKLAMA: this.FZYRTGE.ACIKLAMA,
              KARTNO: this.FZYRTGE.KARTNO,
              ZYRET_AD_SOYAD: this.FZYRTGE.ZYRET_AD_SOYAD,
              C_ISLEM_SAATI: this.FZYRTGE.C_ISLEM_SAATI,
              G_KILOMETRE_SAYACI: this.FZYRTGE.G_KILOMETRE_SAYACI,
              C_KILOMETRE_SAYACI: this.FZYRTGE.C_KILOMETRE_SAYACI
            })
            .then(() => this.dataSource.reload());
        }
        if (this.nerden == "DUZENLE") {
          var satirlar = this.dataSource.store()._array;

          var satir = satirlar.filter(s => s.ID == this.FZYRTGE.ID);
          if (satir != null) {
            satir[0].EVRAKNO = this.FZYRTGE.EVRAKNO;
            satir[0].G_ISLEM_TARIHI = this.formatDate(
              this.FZYRTGE.G_ISLEM_TARIHI
            );
            satir[0].G_ISLEM_SAATI = this.FZYRTGE.G_ISLEM_SAATI;
            satir[0].GK_1 = this.FZYRTGE.GK_1;
            satir[0].GK_2 = this.FZYRTGE.GK_2;
            satir[0].AD = this.FZYRTGE.AD;
            satir[0].SOYAD = this.FZYRTGE.SOYAD;
            satir[0].FIRMA_UNVANI = this.FZYRTGE.FIRMA_UNVANI;
            satir[0].ACIKLAMA = this.FZYRTGE.ACIKLAMA;
            satir[0].KARTNO = this.FZYRTGE.KARTNO;
            satir[0].ZYRET_AD_SOYAD = this.FZYRTGE.ZYRET_AD_SOYAD;
            satir[0].C_ISLEM_SAATI = this.FZYRTGE.C_ISLEM_SAATI;
            satir[0].G_KILOMETRE_SAYACI = this.FZYRTGE.G_KILOMETRE_SAYACI;
            satir[0].C_KILOMETRE_SAYACI = this.FZYRTGE.C_KILOMETRE_SAYACI;
            //this.dataSource.store().remove(this.FZYRTGE.ID);
            this.dataSource.reload();
          }
        }
      }
    },
    async butonbasmaYetkisi() {
      var userData = JSON.parse(localStorage.getItem("UserData"));
      var customerIdCode = userData.companies[0].customerId;
      this.$http
        .get("v1/User/GetComponentSettings?Id=" + customerIdCode)
        .then(cevapYetkisi => {
          var yetkiKontrol = cevapYetkisi.data.data;
          //console.log(this.butonyetkiBilgisi);
          yetkiKontrol.forEach(or => {
            if (or.key == "ZiyaretciEklemeDuzeltmeYapabilir") {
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
      // console.log(this.butonyetkiBilgisi);
      return;
    }
  },
  created() {
    this.butonbasmaYetkisi();
    this.getGrupkod1(null);
    this.getGrupkod2(null);
  }
};
</script>
<style>
#myClass .vs-input--label {
  color: red;
}
#myClass .vs-con-input {
  max-height: 38px;
}
/* .dateBoxClasses {
  height: 41px !important;
  min-height: 41px !important;
  max-height: 41px !important;
} */
</style>