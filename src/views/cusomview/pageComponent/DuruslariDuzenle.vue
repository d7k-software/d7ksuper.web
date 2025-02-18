<template>
  <div>
    <div class="vx-row" style="margin-top: -1%">
      <div class="vx-col w-full sm:w-2/12">
        <DxButton
          text="Duruş Bildir"
          type="danger"
          @click="durusBildirPopup"
          class="w-full"
        />
      </div>
      <div class="vx-col w-full sm:w-10/12">
        <div class="vx-row">
          <div class="vx-col w-full sm:w-10/12" style="text-align: center">
            <vs-radio v-model="queryType" vs-value="1">
              Tezgahın Tüm Duruşlarını Getir
            </vs-radio>
            <vs-radio class="pl-6" v-model="queryType" vs-value="2">
              Çalışan İş Emrinin Duruşlarını Getir
            </vs-radio>
            <vs-radio class="pl-6" v-model="queryType" vs-value="3">
              Çalışan Vardiyanın Duruşlarını Getir
            </vs-radio>
          </div>
          <div class="vx-col w-full sm:w-2/12">
            <DxButton
              text="Duruşları Getir"
              type="success"
              @click="tezgahKodListele"
              class="w-full"
            />
          </div>
        </div>
        <vs-divider />
        <div class="vx-row">
          <div class="vx-col sm:w-1/6 w-full">
            <DxDateBox
              placeholder="Başlangıç Tarihi Seç"
              type="date"
              show-clear-button
              v-model="searcKriter.basTarih"
              :format="kriterDateFormat"
              display-format="yyyy-MM-dd"
            />
          </div>
          <div class="vx-col sm:w-1/6 w-full">
            <DxSelectBox
              show-clear-button
              v-model="searcKriter.basVardiya"
              :items="basVardiyalar"
              display-expr="AD"
              :value="searcKriter.basVardiya"
              :search-enabled="true"
              placeholder="Vardiya Seçiniz"
              class="w-full"
            />
          </div>

          <div class="vx-col sm:w-1/6 w-full">
            <DxDateBox
              placeholder="Tarih"
              type="date"
              show-clear-button
              v-model="searcKriter.bitTarih"
              :format="kriterDateFormat"
              display-format="yyyy-MM-dd"
            />
          </div>
          <div class="vx-col sm:w-1/6 w-full">
            <DxSelectBox
              show-clear-button
              v-model="searcKriter.bitVardiya"
              :items="bitVardiyalar"
              display-expr="AD"
              :value="searcKriter.bitVardiya"
              :search-enabled="true"
              placeholder="Vardiya Seçiniz"
              class="w-full"
            />
          </div>
          <div class="vx-col sm:w-1/6 w-full">
            <DxButton
              text="Temizle"
              type="danger"
              @click="clearKriter"
              class="w-full"
            />
          </div>
          <div class="vx-col sm:w-1/6 w-full">
            <DxButton
              text="Kriterli Getir"
              type="success"
              @click="kriterliAra"
              class="w-full"
            />
          </div>
        </div>
      </div>
    </div>

    <div class="vx-row">
      <div class="vx-col w-full mt-4">
        <DxDataGrid
          id="gridContainer"
          :data-source="dataSource"
          :show-borders="true"
          :show-row-lines="true"
          :remote-operations="false"
          :column-min-width="50"
          :row-alternation-enabled="true"
          :allow-column-reordering="true"
          :allow-column-resizing="false"
          @selection-changed="onSelectionChanged"
          height="60vh"
        >
          <DxEditing
            :allow-updating="false"
            :allow-adding="false"
            mode="cell"
            :allow-deleting="false"
          />
          <DxSelection mode="multiple" :allowSelectAll="true" :width="40" />
          <DxExport :enabled="false" :allow-export-selected-data="false" />
          <DxPaging :enabled="true" />
          <DxHeaderFilter :visible="true" />
          <DxFilterRow :visible="true" />
          <DxPager
            :show-page-size-selector="true"
            :allowed-page-sizes="pageSizes"
            :show-info="true"
          />
          <DxColumn :width="80" data-field="ID" caption="ID" :visible="true" />
          <DxGroupPanel :visible="false" />
          <DxColumnFixing :enabled="true" />

          <DxColumn
            data-field="TEZGAH"
            caption="Tezgah"
            :allow-editing="false"
          />
          <DxColumn
            data-field="IS_EMRI_NO"
            caption="İş Emri"
            :allow-editing="false"
          />
          <DxColumn
            data-field="VARDIYA"
            caption="Vardiya"
            :allow-editing="false"
          />

          <DxColumn
            :width="120"
            data-field="STATU"
            caption="Durum"
            :allow-editing="false"
          />
          <DxColumn
            :width="180"
            data-field="ZAMAN"
            caption="Zaman"
            :allow-editing="false"
            data-type="date"
            format="dd/MM/yyyy HH:mm:ss"
          ></DxColumn>
          <!-- <DxColumn :width="180" data-field="SURE" caption="Süre (sn)" :allow-editing="false" format="#,##0.##"
            data-type="number"></DxColumn> -->
          <DxColumn
            :width="180"
            data-field="DAKIKA"
            caption="Süre (dk)"
            :allow-editing="false"
            format="#,##0.##"
            data-type="number"
          ></DxColumn>
          <DxColumn
            :width="180"
            data-field="DURSEBEPKOD"
            caption="Duruş Kod"
            :allow-editing="false"
          />
          <DxColumn
            :width="220"
            data-field="DURSEBEPAD"
            caption="Duruş Ad"
            :allow-editing="false"
          />
          <DxColumn
            :width="70"
            caption="işlemler"
            :allow-editing="false"
            cell-template="islem"
            fixedPosition="right"
          />

          <template #islem="{ data }">
            <div class="vx-row">
              <div class="vx-col w-full">
                <vx-tooltip text="Duruş Böl">
                  <vs-button
                    size="small"
                    color="danger"
                    type="filled"
                    icon-pack="feather"
                    icon="icon-scissors"
                    @click="sureBol(data.data)"
                  ></vs-button>
                </vx-tooltip>
              </div>
            </div>
          </template>
        </DxDataGrid>
      </div>
    </div>
    <vs-popup
      class="holamundo"
      title="Duruş Seç"
      height="auto"
      :active.sync="durusPopup"
    >
      <div class="text" style="margin: 5% !important">
        <p style="text-align: center !important">
          <b>Duruş Seçiniz</b>
        </p>
      </div>

      <div class="vx-row" style="margin: 5% !important">
        <div class="vx-col sm:w-1/2 w-full">
          <vs-select
            label="Duruş Tipi"
            autocomplete
            class="selectExample w-full"
            v-model="seciliDurusTip"
            @change="durusTipSec()"
          >
            <vs-select-item
              :value="durustip"
              :text="durustip"
              v-for="durustip in durusTipleri"
              :key="durustip"
            />
          </vs-select>
        </div>
        <div class="vx-col sm:w-1/2 w-full">
          <vs-select
            :disabled="durusAdimlar.length == 0"
            label="Duruş Nedeni"
            autocomplete
            class="selectExample w-full"
            v-model="secilidurus"
          >
            <vs-select-item
              :value="adimlar"
              :text="adimlar.DURSEBEPAD"
              v-for="adimlar in durusAdimlar"
              :key="adimlar.DURSEBEPKOD"
            />
          </vs-select>
        </div>
      </div>
      <div class="vx-row mt-6">
        <div class="vx-col w-full sm:w-1/3"></div>
        <div class="vx-col w-full sm:w-1/3">
          <vs-button
            color="danger"
            class="w-full mt-5"
            @click="durusSecGonder()"
          >
            Seçili Duruşları Kaydet
          </vs-button>
        </div>
        <div class="vx-col w-full sm:w-1/3"></div>
      </div>
    </vs-popup>

    <vs-popup
      class="holamundo"
      title="Duruş Böl"
      height="auto"
      :active.sync="surePopup"
      fullscreen
    >
      <div class="vx-row mt-3">
        <div class="vx-col w-full sm:w-1/6">
          <vs-input
            label="Bölünecek Süre(dk)"
            class="w-full"
            type="number"
            v-model="sureHesapla.sure"
          />
        </div>
        <div class="vx-col w-full sm:w-1/6 mt-3">
          <vs-button color="danger" class="w-full mt-5" @click="hesapla">
            Hesapla
          </vs-button>
        </div>
        <div class="vx-col w-full sm:w-1/6"></div>
      </div>
      <div class="vx-row mt-5">
        <div class="vx-col w-full">
          <b-table
            class="fixed-height-table"
            :striped="false"
            :bordered="true"
            :items="selectedRowOld"
            :fields="null"
            responsive
            selectable
            outlined
          >
          </b-table>
        </div>
      </div>
      <div class="vx-row mt-5">
        <div class="vx-col w-full">
          <b-table
            class="fixed-height-table"
            :striped="false"
            :bordered="true"
            :items="selectedRow"
            :fields="null"
            responsive
            selectable
            outlined
          >
          </b-table>
        </div>
      </div>

      <div class="vx-row mt-6">
        <div class="vx-col w-full sm:w-1/3"></div>
        <div class="vx-col w-full sm:w-1/3"></div>
        <div class="vx-col w-full sm:w-1/3">
          <vs-button
            color="success"
            class="w-full mt-5"
            @click="sureBolGonder()"
          >
            Kaydet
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
  DxExport,
  DxGroupPanel,
  DxGrouping,
  DxFilterRow,
  DxColumnFixing,
  DxHeaderFilter,
  DxFilterPanel,
  DxColumnChooser,
  DxPager,
  DxPaging,
  DxEditing,
  DxSelection,
} from "devextreme-vue/data-grid";
import DxSelectBox from "devextreme-vue/select-box";
import DataSource from "devextreme/data/data_source";
import ArrayStore from "devextreme/data/array_store";
import notify from "devextreme/ui/notify";
import { mapGetters } from "vuex";
import DxDateBox from "devextreme-vue/date-box";
import DxButton from "devextreme-vue/button";

import moment from "moment";

function addMinutesToIsoString(isoString, minutes) {
  // parseZone: hem tarih hem offset bilgilerini saklayacak
  let m = moment.parseZone(isoString);

  // Dakika ekle
  m = m.add(minutes, "minutes");

  // Offset’i koruyan ISO formatında çıktı almak için .toISOString(true)
  // Milisaniyeler isterseniz "YYYY-MM-DDTHH:mm:ss.SSS" yapabilirsiniz.
  return m.format("YYYY-MM-DDTHH:mm:ss.SSSSSSS");
}
function backMinutesToIsoString(isoString, minutes) {
  // parseZone: hem tarih hem offset bilgilerini saklayacak
  let m = moment.parseZone(isoString);

  // Dakika Çıkar
  m = m.subtract(minutes, "minutes");

  // Offset’i koruyan ISO formatında çıktı almak için .toISOString(true)
  // Milisaniyeler isterseniz "YYYY-MM-DDTHH:mm:ss.SSS" yapabilirsiniz.
  return m.format("YYYY-MM-DDTHH:mm:ss.SSSSSSS");
}

export default {
  components: {
    moment,
    DxSelectBox,
    DxSelection,
    DxDataGrid,
    DxColumn,
    DxExport,
    DxGroupPanel,
    DxGrouping,
    DxFilterRow,
    DxColumnFixing,
    DxHeaderFilter,
    DxFilterPanel,
    DxColumnChooser,
    DxPager,
    DxPaging,
    DxEditing,
    ArrayStore,
    DataSource,
    DxDateBox,
    DxButton,
  },
  props: {
    tezgahKod: {
      type: String,
    },
  },
  data() {
    return {
      pageSizes: [50, 100, 200, 500],
      kriterDateFormat: { year: "numeric", month: "2-digit", day: "2-digit" },
      dataSource: null,
      seciliSatirlar: [],
      queryType: 1,
      durusTipleri: [],
      seciliDurusTip: null,
      durusAdimlar: [],
      secilidurus: null,
      durusPopup: false,

      vardiyaTip: [],

      searcKriter: {
        basTarih: "",
        bitTarih: "",
        basVardiya: null,
        bitVardiya: null,
      },
      basVardiyalar: [],
      bitVardiyalar: [],
      //
      status: [
        { id: 0, name: "Öncesi" },
        { id: 1, name: "Sonrası" },
      ],
      surePopup: false,
      sureHesapla: {
        sure: 0,
      },
      selectedRowOld: [],
      selectedRow: [],
      selected: null,
    };
  },
  created() {
    this.duruslariGetir();
    this.vardiyaTipGetir();
  },
  watch: {
    showDurusDuzenle(val) {
      console.log(val);
    },
    tezgahKod() {
      this.tezgahKodListele();
    },
  },
  computed: {
    ...mapGetters("scadaBildirimStore", ["getSelectedBarcode", "getShiftName"]),
  },

  methods: {
    async sureBolGonder() {
      this.$vs.dialog({
        type: "confirm",
        color: "danger",
        title: `Duruş Bölme`,
        text: "Duruş Bölme İşlemini Yapmak İstediğinizden Eminmisiniz ?",
        acceptText: "Evet",
        cancelText: "Vazgeç",
        accept: async () => {
          if (this.selectedRow != null) {
            if (this.selectedRow.length > 1) {
              var yeniSatir = this.selectedRow.filter((s) => s.ID == null);
              var eskiSatir = this.selectedRow.filter((a) => a.ID != null);
              //
              if (yeniSatir == null || eskiSatir == null) {
                this.$vs.notify({
                  title: "Hata",
                  text: "Bölme işlemi yapılmamış...",
                  color: "danger",
                  position: "top-center",
                });
                return;
              }
              var request = {
                queryKey: "OperasyonScadaDurusBolGuncelle",
                args: [
                  {
                    key: "@TEZGAH",
                    value: this.selected.TEZGAH,
                  },
                  {
                    key: "@IS_EMRI_NO",
                    value: this.selected.IS_EMRI_NO,
                  },
                  {
                    key: "@STATU",
                    value: "D",
                  },
                  {
                    key: "@ZAMANNEW",
                    value: yeniSatir[0].ZAMAN,
                  },
                  {
                    key: "@SURENEW",
                    value: yeniSatir[0].SURE.toString(),
                  },
                  {
                    key: "@KARSIID",
                    value: this.selected.KARSIID.toString(),
                  },
                  {
                    key: "@VARDIYA",
                    value: this.selected.VARDIYA,
                  },
                  {
                    key: "@OPERATOR_NUMBER",
                    value:
                      this.selected.OPERATOR_NUMBER != null
                        ? this.selected.OPERATOR_NUMBER.toString()
                        : "0",
                  },

                  {
                    key: "@ID",
                    value: this.selected.ID.toString(),
                  },
                  {
                    key: "@SURE",
                    value: eskiSatir[0].SURE.toString(),
                  },
                ],
              };
              this.$vs.loading();
              this.surePopup = false;
              this.$http
                .post("v1/Dynamic/GetAllWithParams", request)
                .then(async (response) => {
                  this.$vs.loading.close();
                  if (response.status == 200) {
                    this.$vs.notify({
                      title: "Başarılı",
                      text: "İşlem Başarılı Ekran Temizleniyor..!",
                      color: "success",
                      position: "top-center",
                    });
                    this.dataSource = new DataSource({
                      store: new ArrayStore({
                        data: null,
                        key: "ID",
                      }),
                    });
                    this.selected = null;
                    this.selectedRowOld = [];
                    this.selectedRow = [];
                    this.sureHesapla = {
                      sure: 0,
                    };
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
            } else {
              this.$vs.notify({
                title: "Hata",
                text: "Bölme işlemi yapılmamış...",
                color: "danger",
                position: "top-center",
              });
              return;
            }
          } else {
            this.$vs.notify({
              title: "Hata",
              text: "Bölme işlemi yapılmamış...",
              color: "danger",
              position: "top-center",
            });
            return;
          }
        },
      });
    },
    async hesapla() {
      if (
        this.sureHesapla.sure > this.selected.DAKIKA ||
        this.sureHesapla.sure == this.selected.DAKIKA
      ) {
        this.$vs.notify({
          title: "Hata",
          text: "Bölünmek istenen süreden fazla olamaz..!",
          color: "danger",
          position: "top-center",
        });
        return;
      }
      this.selectedRow = [];
      // Eski ve yeni satırları kopyala (Orijinal nesneyi değiştirmemek için)
      var newRow = { ...this.selected };
      var oldRow = { ...this.selected };

      // Yeni satırın süresini ve dakikasını güncelle
      oldRow.DAKIKA = this.sureHesapla.sure;
      oldRow.SURE = this.sureHesapla.sure * 60; // Dakikayı saniyeye çevir

      oldRow.ZAMAN = this.selected.ZAMAN; // Mevcut zamanı aynen bırak

      // Eski satırın süresini ve dakikasını güncelle
      newRow.DAKIKA = this.selected.DAKIKA - this.sureHesapla.sure;
      newRow.SURE = this.selected.SURE - this.sureHesapla.sure * 60;

      // Eski satırın zamanını gelen süre bazında ileri al
      let oldTime = new Date(this.selected.ZAMAN);

      if (isNaN(oldTime.getTime())) {
        console.error("Geçersiz tarih formatı: ", this.selected.ZAMAN);
        return; // Hata varsa işlemi durdur
      }

      newRow.ZAMAN = addMinutesToIsoString(
        this.selected.ZAMAN,
        this.sureHesapla.sure
      );

      // Güncellenmiş satırları listeye ekle
      if (!Array.isArray(this.selectedRow)) {
        this.selectedRow = []; // Eğer array değilse, array yap
      }
      newRow.ID = null;
      this.selectedRow.push(oldRow);
      this.selectedRow.push(newRow);
    },
    async sureBol(item) {
      this.selected = item;
      this.selectedRowOld = [];
      this.selectedRowOld.push(item);
      this.selectedRow = [];
      this.sureHesapla = {
        sure: 0,
      };
      this.surePopup = true;
    },
    async kriterliAra() {
      if (this.searcKriter.basTarih == "") {
        notify("Başlangıç tarih boş olamaz..!", "error", 3000);
        return;
      }
      if (this.searcKriter.basVardiya == null) {
        notify("Başlangıç vardiya seçimi boş olamaz..!", "error", 3000);
        return;
      }
      if (this.searcKriter.bitTarih == "") {
        notify("Bitiş tarih boş olamaz..!", "error", 3000);
        return;
      }
      if (this.searcKriter.bitVardiya == null) {
        notify("Bitiş vardiya seçimi boş olamaz..!", "error", 3000);
        return;
      }

      var basTarih = "";
      var bitTarih = "";

      basTarih = moment(this.searcKriter.basTarih)
        .add(this.searcKriter.basVardiya.TARIH_E_EKLE, "days")
        .format("YYYY-MM-DD");

      bitTarih = moment(this.searcKriter.bitTarih)
        .add(this.searcKriter.bitVardiya.TARIH_E_EKLE, "days")
        .format("YYYY-MM-DD");

      var sendBastarih = basTarih + " " + this.searcKriter.basVardiya.SAAT;
      var sendBittarih = bitTarih + " " + this.searcKriter.bitVardiya.SAAT;
      this.$vs.loading();
      console.log(this.vardiyaTip);
      console.log(sendBastarih);
      console.log(sendBittarih);
      //TezgahinDuruslariniGetirKriterli
      //{
      //   "queryKey": "OEE_Planli_Duruslar",
      //   "metin1": "CB.BOX.01",
      //   "metin2": "2025-02-12 07:00",
      //   "metin3": "2025-02-14 07:00"
      // }
      this.dataSource = new DataSource({
        store: new ArrayStore({
          data: null,
          key: "ID",
        }),
      });
      if (this.tezgahKod == null || this.tezgahKod == "") {
        notify("Tezgah Kodu Boş Olamaz..!", "error", 3000);
        return;
      }
      this.kriterler1 = {
        metin1: this.tezgahKod,
        metin2: sendBastarih,
        metin3: sendBittarih,
        queryKey: "TezgahinDuruslariniGetirKriterli",
      };
      this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then((response) => {
          this.$vs.loading.close();
          if (response.status == 200) {
            var satirlar = JSON.parse(response.data.data.dataJson);
            if (satirlar.length == 0) {
              notify(
                "İş Emrinde Tanımsız Duruş Mevcut Değil..!",
                "warning",
                3000
              );
            } else {
              this.dataSource = new DataSource({
                store: new ArrayStore({
                  data: satirlar,
                  key: "ID",
                }),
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
          this.$vs.loading.close();
        });
    },
    async clearKriter() {
      this.searcKriter = {
        basTarih: "",
        bitTarih: "",
        basVardiya: null,
        bitVardiya: null,
      };
      this.dataSource = new DataSource({
        store: new ArrayStore({
          data: null,
          key: "ID",
        }),
      });
      this.seciliSatirlar = [];
      this.selected = null;
      this.selectedRowOld = [];

      this.selectedRow = [];
      this.sureHesapla = {
        sure: 0,
      };
    },
    async durusSecGonder() {
      if (this.secilidurus == null || this.secilidurus == "") {
        notify("Duruş Seçimi Boş Olamaz...!!", "error", 3000);
        return;
      }
      this.$vs.loading();
      var satirlar = this.seciliSatirlar;

      var idListesi = satirlar.map((satir) => satir.ID).join(", ");

      this.kriterler1 = {
        metin1: idListesi,
        metin2: this.secilidurus.DURSEBEPKOD,
        metin3: this.secilidurus.DURSEBEPAD,
        queryKey: "TezgahinDuruslariniGuncelle",
      };

      this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then((response) => {
          this.$vs.loading.close();
          if (response.status == 200) {
            for (var i = 0; i < satirlar.length; i++) {
              this.dataSource.store().remove(satirlar[i].ID);
            }
            this.durusPopup = false;
            this.dataSource.reload();
          }
        })
        .catch((error) => {
          console.log(error);
          this.$vs.notify({
            title: "Hata",
            text: error.response.data,
            color: "danger",
            position: "top-center",
          });
          this.$vs.loading.close();
        });

      // this.$vs.loading();
    },
    async durusBildirPopup() {
      if (this.seciliSatirlar.length == 0) {
        notify("Lütfen Duruş Girilecek Satırları Seçiniz...!", "error", 3000);
        return;
      }
      this.seciliDurusTip = null;
      this.secilidurus = null;
      this.durusPopup = true;
    },
    async onSelectionChanged(e) {
      this.seciliSatirlar = e.seciliSatirlarData;
    },

    async tezgahKodListele() {
      this.seciliSatirlar = [];
      this.dataSource = new DataSource({
        store: new ArrayStore({
          data: null,
          key: "ID",
        }),
      });
      if (this.tezgahKod == null || this.tezgahKod == "") {
        notify("Tezgah Kodu Boş Olamaz..!", "error", 3000);
        return;
      }

      this.$vs.loading();
      this.kriterler1 = {
        metin1: this.tezgahKod,
        metin2: this.getSelectedBarcode,
        metin3: this.getShiftName,
        metin4: this.queryType.toString(),
        queryKey: "TezgahinDuruslariniGetirDuzenle",
      };

      this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then((response) => {
          this.$vs.loading.close();
          if (response.status == 200) {
            var satirlar = JSON.parse(response.data.data.dataJson);
            if (satirlar.length == 0) {
              notify(
                "İş Emrinde Tanımsız Duruş Mevcut Değil..!",
                "warning",
                3000
              );
            } else {
              this.dataSource = new DataSource({
                store: new ArrayStore({
                  data: satirlar,
                  key: "ID",
                }),
              });
              // satirlar.forEach(or => {
              //   this.dataSource
              //     .store()
              //     .insert(or)
              //     .then(() => this.dataSource.reload());
              // });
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
          this.$vs.loading.close();
        });
    },
    async duruslariGetir() {
      this.kriterler1 = {
        queryKey: "LogoOperasyonBildirimDuruslarLogodan",
      };
      var response = await this.$http.post(
        "v1/Dynamic/GetQueryReplaceData",
        this.kriterler1
      );
      this.duruslar = JSON.parse(response.data.data.dataJson);

      for (let i = 0; i < this.duruslar.length; i++) {
        if (!this.durusTipleri.includes(this.duruslar[i].SPECODE)) {
          this.durusTipleri.push(this.duruslar[i].SPECODE);
        }
      }
    },
    async durusTipSec() {
      this.durusAdimlar = [];
      this.secilidurus = "";
      this.duruslar.forEach((s) => {
        if (s.SPECODE == this.seciliDurusTip) {
          this.durusAdimlar.push(s);
        }
      });
    },
    async vardiyaTipGetir() {
      this.kriterler1 = {
        queryKey: "ScadaRaporlamaVardiyaSecim",
      };
      var response = await this.$http.post(
        "v1/Dynamic/GetQueryReplaceData",
        this.kriterler1
      );
      this.vardiyaTip = JSON.parse(response.data.data.dataJson);

      this.basVardiyalar = this.vardiyaTip.filter((item) => item.TIP === "BAS");

      this.bitVardiyalar = this.vardiyaTip.filter((item) => item.TIP === "BIT");
    },
  },
};
</script>
