<template>
  <div>
    <div class="vx-row">
      <div class="vx-col w-full lg:w-3/12">
        <vs-select
          autocomplete
          class="selectExample"
          label="Depolar"
          v-model="selectedDepo"
          width="100%"
        >
          <vs-select-item
            :key="index"
            :value="item"
            :text="item.KOD + ' - ' + item.AD"
            v-for="(item, index) in depolar"
          />
        </vs-select>
      </div>
      <div
        class="vx-col w-full lg:w-5/12"
        style="float: right; margin-top: 19px"
      ></div>
      <div class="vx-col w-full lg:w-2/12">
        <label>Barkod Okutma ( Depo Seçimi Zorunlu )</label>
        <vs-input
          placeholder="Barkod"
          v-model="barcodeCode"
          icon="menu"
          class="w-full"
          @input="listele('BARKOD')"
        />
      </div>

      <div
        class="vx-col w-full lg:w-2/12"
        style="float: right; margin-top: 19px"
      >
        <vs-button
          class="w-full mt-3"
          @click="listele('TUMU')"
          :disabled="butonyetkiBilgisi == 'yok'"
          >LİSTELE</vs-button
        >
      </div>
    </div>
    <div class="vx-row" style="margin-top: 10px">
      <div class="vx-col w-full">
        <DxDataGrid
          :data-source="dataSource"
          height="650px"
          :word-wrap-enabled="true"
          :show-borders="true"
          :show-row-lines="true"
          :row-alternation-enabled="true"
          :allow-column-reordering="true"
          :allow-column-resizing="true"
          :column-auto-width="true"
          :remote-operations="false"
          column-resizing-mode="widget"
          :column-min-width="50"
        >
          <DxPaging :enabled="true" />

          <DxPager
            :show-page-size-selector="true"
            :allowed-page-sizes="pageSizes"
            :show-info="true"
          />
          <DxColumnFixing :enabled="true" />
          <DxColumnChooser :enabled="true" />
          <DxGroupPanel :visible="true" />
          <DxHeaderFilter :visible="true" />
          <DxFilterRow :visible="true" />
          <DxFilterPanel :visible="true" />
          <DxGrouping :auto-expand-all="true" />
          <DxExport :enabled="true" :allow-export-selected-data="true" />
          <DxEditing
            :allow-updating="true"
            :allow-adding="false"
            :allow-deleting="false"
            :allow-editing="true"
            mode="cell"
          />
          <DxColumn
            data-field="KOD"
            caption="Stok Kod"
            :allow-editing="false"
          />
          <DxColumn data-field="AD" caption="Stok Ad" :allow-editing="false" />
          <DxColumn
            data-field="SERINO"
            caption="Seri No"
            :allow-editing="false"
          />

          <DxColumn
            data-field="LOTNUMBER"
            caption="Lot No"
            :allow-editing="false"
          />
          <DxColumn
            :width="110"
            data-field="VRI_NUM1"
            caption="URT"
            :allow-editing="false"
          />
          <DxColumn
            :width="110"
            data-field="VRI_NUM2"
            caption="SKT"
            :allow-editing="false"
          />
          <DxColumn
            :width="40"
            data-field="LOCATION1"
            caption="L1"
            :allow-editing="false"
          />
          <DxColumn
            :width="40"
            data-field="LOCATION2"
            caption="L2"
            :allow-editing="false"
          />
          <DxColumn
            :width="40"
            data-field="LOCATION3"
            caption="L3"
            :allow-editing="false"
          />
          <DxColumn
            :width="40"
            data-field="LOCATION4"
            caption="L4"
            :allow-editing="false"
          />

          <DxColumn
            data-field="SF_MIKTAR"
            caption="Stok Miktar"
            format="#,##0.###"
            data-type="number"
            :allow-editing="false"
          />

          <DxColumn
            data-field="SF_UNIT"
            caption="Birim"
            :allow-editing="false"
          />

          <DxColumn
            caption="İşlem"
            alignment="right"
            :fixed="true"
            :width="200"
            fixedPosition="right"
            cell-template="settingTemplate"
          />
          <template
            #settingTemplate="{ data }"
            style="margin-bottom: 0px !important"
          >
            <div class="vx-row">
              <div class="vx-col w-full lg:w-4/12">
                <vs-button
                  style="padding: 4px"
                  class="w-full"
                  color="danger"
                  @click="detayGit(data.data)"
                  >Böl</vs-button
                >
              </div>
              <div
                class="vx-col w-full lg:w-4/12"
                v-if="lotGirmeYetkisi == 'var'"
              >
                <vs-button
                  style="padding: 4px"
                  class="w-full"
                  color="warning"
                  @click="lotDegistir(data.data)"
                  >Lot</vs-button
                >
              </div>
              <div class="vx-col w-full lg:w-4/12"  v-if="lotGirmeYetkisi == 'var'">
                <vs-button
                  style="padding: 4px"
                  class="w-full"
                  color="dark"
                  icon-pack="feather"
                  icon="icon-calendar"
                  @click="tarihDegistir(data.data)"
                  >T</vs-button
                >
              </div>
            </div>
          </template>
        </DxDataGrid>
      </div>
    </div>
    <vs-popup
      class="holamundo"
      title="Bölme Etiketleme"
      height="auto"
      :active.sync="popupDetail"
    >
      <div class="vx-row">
        <div class="vx-col w-full lg:w-3/12">
          <vs-input
            class="w-full"
            style="color: red"
            v-model="seciliSatir.KOD"
            disabled
            label="Stok Kod"
          />
        </div>
        <div class="vx-col w-full lg:w-5/12">
          <vs-input
            class="w-full"
            style="color: red"
            v-model="seciliSatir.AD"
            disabled
            label="Stok Kod"
          />
        </div>
        <div class="vx-col w-full lg:w-3/12">
          <vs-input
            class="w-full"
            style="color: red"
            type="number"
            v-model="seciliSatir.SF_MIKTAR"
            label="Stok Miktarı"
            disabled
          />
        </div>
      </div>
      <div class="vx-row" style="margin-top: 20px">
        <div class="vx-col w-full">
          <vs-input
            class="w-full"
            disabled
            v-model="newLotNo"
            label="Yeni Lot Numarası (max 12 karakter)"
            maxlength="12"
          />
        </div>

        <div class="vx-col lg:w-6/12"></div>
      </div>
      <div class="vx-row" style="margin-top: 20px">
        <div class="vx-col w-full lg:w-3/12">
          <vs-input
            class="w-full"
            type="number"
            v-model="paketMiktari"
            label="Paket Miktarı"
          />
        </div>
        <div class="vx-col w-full lg:w-3/12">
          <vs-input
            class="w-full"
            type="number"
            v-model="paketIcerik"
            label="İçerik Miktarı"
          />
        </div>
        <div class="vx-col lg:w-3/12">
          <vs-input
            type="number"
            v-model="toplamMik"
            disabled
            label="Toplam Miktar"
          />
        </div>
      </div>
      <div class="vx-row" style="margin-top: 20px">
        <div class="vx-col w-full lg:w-8/12"></div>
        <div class="vx-col w-full lg:w-4/12">
          <vs-button
            class="w-full"
            style="float: right"
            color="danger"
            icon-pack="feather"
            icon="icon-scissors"
            @click="sendData()"
            >Böl ve Etiketle</vs-button
          >
        </div>
      </div>
    </vs-popup>
    <vs-popup
      class="holamundo"
      title="Bölme Etiketleme"
      height="auto"
      :active.sync="popupLotnumber"
    >
      <div class="vx-row" style="margin-top: 20px">
        <div class="vx-col w-full">
          <vs-select
            autocomplete
            label="Yeni Lot Numarası"
            class="w-full mt-3 mb-5"
            v-model="newLotNo"
          >
            <vs-select-item
              :key="index"
              :value="item.LOTNUMBER"
              :text="
                item.LOTNUMBER + ' - ' + item.TARIH + ' - ' + item.MUSTERIAD
              "
              v-for="(item, index) in lotnumaralari"
            />
          </vs-select>
        </div>
      </div>

      <div class="vx-row" style="height: 100px">
        <div class="vx-col w-full"></div>
      </div>
      <div class="vx-row" style="margin-top: 20px">
        <div class="vx-col w-full lg:w-8/12"></div>
        <div class="vx-col w-full lg:w-4/12">
          <vs-button
            class="w-full mt-5"
            style="float: right"
            color="danger"
            icon-pack="feather"
            icon="icon-scissors"
            @click="lotDegisData()"
            >Lot Numarası Değiştir</vs-button
          >
        </div>
      </div>
    </vs-popup>
    <vs-popup
      class="holamundo"
      title="Tarih Güncelle (URT / SKT)"
      height="auto"
      :active.sync="popupTarih"
      style="z-index: 1000 !important"
    >
      <div class="vx-row" style="height: 400px">
        <div class="vx-col w-full">
          <div class="vx-row mt-5 mb-5">
            <div class="vx-col w-full lg:w-4/12"></div>
            <div class="vx-col w-full lg:w-4/12">
              <label>URT</label>
              <date-picker
                style="z-index: 1000 !important"
                class="w-full"
                format="YYYY/MM/DD"
                valueType="format"
                v-model="editVRI_NUM1"
                lang="tr"
              ></date-picker>
            </div>

            <div class="vx-col w-full lg:w-4/12"></div>
          </div>
          <div class="vx-row mt-5 mb-5">
            <div class="vx-col w-full lg:w-4/12"></div>
            <div class="vx-col w-full lg:w-4/12">
              <label>SKT</label>
              <date-picker
                style="z-index: 1000 !important"
                class="w-full"
                format="YYYY/MM/DD"
                valueType="format"
                v-model="editVRI_NUM2"
                lang="tr"
              ></date-picker>
            </div>
            <div class="vx-col w-full lg:w-4/12"></div>
          </div>
          
        </div>
      </div>

      <div class="vx-row" style="margin-top: 20px">
        <div class="vx-col w-full lg:w-8/12"></div>
        <div class="vx-col w-full lg:w-4/12">
          <vs-button
            class="w-full"
            style="float: right"
            color="primary"
            @click="tarihGuncelleGonder()"
            >Gönder</vs-button
          >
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
  DxSummary,
  DxGroupItem,
} from "devextreme-vue/data-grid";
import moment from "moment";
import notify from "devextreme/ui/notify";
import { BTabs, BTab } from "bootstrap-vue";
import DxButton from "devextreme-vue/button";
import DxCheckBox from "devextreme-vue/check-box";
import { DxItem } from "devextreme-vue/form";
import DataSource from "devextreme/data/data_source";
import ArrayStore from "devextreme/data/array_store";
import DxDateBox from "devextreme-vue/date-box";
import { DxPopup } from "devextreme-vue/popup";
import { DxScrollView } from "devextreme-vue/scroll-view";
import * as lang from "vuejs-datepicker/src/locale";
import etiketServisi from "../../etiketServisi.js";
import DatePicker from "vue2-datepicker";
import "vue2-datepicker/index.css";
import "vue2-datepicker/locale/tr";
var emitter = require("tiny-emitter/instance");
export default {
  components: {
    DxGroupItem,
    BTabs,
    BTab,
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
    DxPopup,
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
    ArrayStore,
    DataSource,
    DxItem,
    DxButton,
    notify,
    moment,
    DxCheckBox,
    DxScrollView,
    DxDateBox,
    DxSummary,
    DxTotalItem,
    DatePicker,
  },
  data() {
    return {
      filterBuilderPopupPosition: {
        of: window,
        at: "top",
        my: "top",
        offset: { y: 10 },
      },
      pageSizes: [50, 100, 200, 500],
      dataSource: new DataSource({
        store: new ArrayStore({
          data: null,
          key: "ID",
        }),
      }),
      popupDetail: false,
      languages: lang,
      barcodeCode: "",
      depolar: [],
      selectedDepo: "",
      seciliSatir: "",
      paketMiktari: 0,
      paketIcerik: 0,
      toplamMiktar: 0,
      butonyetkiBilgisi: "yok",
      lotGirmeYetkisi: "yok",
      newLotNo: "",
      lotnumaralari: [],
      popupLotnumber: false,
      popupTarih: false,
      editVRI_NUM1: "",
      editVRI_NUM2: "",
    };
  },
  computed: {
    toplamMik() {
      this.toplamMiktar = this.paketIcerik * this.paketMiktari;
      if (this.toplamMiktar > this.seciliSatir.SF_MIKTAR) {
        notify("Toplam Miktardan Fazla Talepte Bulunamazsınız..!", "error");
        this.paketIcerik = 0;
        this.paketMiktari = 0;
        return 0;
      }
      return this.toplamMiktar;
    },
  },
  created() {
    this.depolariGetir();
    this.butonbasmaYetkisi();
    this.lotGirmevarmi();
    etiketServisi.evrakSec(
      "",
      "GetStok25E",
      "GetStok25T",
      "",
      "GetStok25T",
      "pasif",
      ""
    );
  },

  methods: {
    async tarihDegistir(data) {
      this.seciliSatir = data;
      this.editVRI_NUM1 = data.VRI_NUM1 || "";
      this.editVRI_NUM2 = data.VRI_NUM2 || "";
      this.popupTarih = true;
    },

    async tarihGuncelleGonder() {
      if (this.editVRI_NUM1 == "" || this.editVRI_NUM2 == "") {
        notify("URT ve SKT Boş Olamaz..", "error", 1000);
        return;
      }
      if (this.editVRI_NUM1 > this.editVRI_NUM2) {
        notify("URT SKT'den Büyük Olamaz..", "error", 1000);
        return;
      }
      if (this.editVRI_NUM1 == null || this.editVRI_NUM1 == undefined) {
        notify("URT Boş Olamaz..", "error", 1000);
        return;
      }
      if (this.editVRI_NUM2 == null || this.editVRI_NUM2 == undefined) {
        notify("SKT Boş Olamaz..", "error", 1000);
        return;
      }

      var jsonmodel = {
        AD: this.seciliSatir.AD,
        AMBCODE: this.seciliSatir.AMBCODE,
        FOKOD: this.seciliSatir.FOKOD,
        KOD: this.seciliSatir.KOD,
        LOCATION1: this.seciliSatir.LOCATION1,
        LOCATION2: this.seciliSatir.LOCATION2,
        LOCATION3: this.seciliSatir.LOCATION3,
        LOCATION4: this.seciliSatir.LOCATION4,
        LOTNUMBER: this.seciliSatir.LOTNUMBER,
        SERINO: this.seciliSatir.SERINO,
        SF_MIKTAR: this.seciliSatir.SF_MIKTAR,
        SF_UNIT: this.seciliSatir.SF_UNIT,
        VRI_NUM1: this.seciliSatir.VRI_NUM1,
        VRI_NUM2: this.seciliSatir.VRI_NUM2,
        PN_VRI_NUM1: this.editVRI_NUM1,
        PN_VRI_NUM2: this.editVRI_NUM2,
        VRI_RECETE: this.seciliSatir.VRI_RECETE,
        VRI_VR_C: this.seciliSatir.VRI_VR_C,
        VRI_VR_R1: this.seciliSatir.VRI_VR_R1,
        VRI_VR_R2: this.seciliSatir.VRI_VR_R2,
        VRI_VR_R3: this.seciliSatir.VRI_VR_R3,
        PAKET_MIKTAR: 1,
        PAKET_ICERIKIKTAR: this.seciliSatir.SF_MIKTAR,
        NEWLOTNUMBER:
          this.seciliSatir.NEWLOTNUMBER || this.seciliSatir.LOTNUMBER,
        NEWSERINO: this.seciliSatir.SERINO,
      };

      console.log("tarihGuncelleGonder jsonmodel:", jsonmodel);

      this.$vs.loading();
      try {
        var request = {
          FunctionName: "d7kRun",
          MacroName: "D7KSUP007",
          JsonParams: JSON.stringify(jsonmodel),
          MacroKey: "BolmeEtiketlemeWebOlustur",
        };

        await this.$http
          .post("Com/RunMacroWithAuth", request)
          .then(async (response) => {
            if (response.data.succeeded == false) {
              this.$vs.dialog({
                color: "danger",
                title: "Hata",
                text: response.data.message,
                acceptText: "Kapat",
                accept: null,
              });
              this.$vs.loading.close();
              return;
            }
            var cevap = JSON.parse(response.data.data);
            this.popupTarih = false;

            this.listele("TUMU");

            this.$vs.loading.close();

            this.$vs.dialog({
              color: "success",
              title: "Başarılı..",
              text:
                "Oluşturulan Evrak No:" +
                cevap.data +
                " Oluşturulan Evrakı Yazdırmak İstermisiniz ?",
              acceptText: "Yazdır",
              accept: async () => {
                this.evrakManuel(cevap.data);
              },
            });
          });
      } catch {
        this.$vs.loading.close();
        this.$vs.dialog({
          color: "danger",
          title: "Hata",
          text: "bir sorun oluştu lütfen tekrar deneyin.!",
          acceptText: "Kapat",
          accept: null,
        });
      }

      //this.$vs.loading();
    },
    async detayGit(data) {
      this.seciliSatir = data;
      this.paketIcerik = 0;
      this.paketMiktari = 0;
      this.popupDetail = true;
      this.newLotNo = data.NEWLOTNUMBER;
    },
    async lotDegistir(data) {
      this.seciliSatir = data;
      this.lotnumaralari = [];
      this.kriterler1 = {
        metin1: data.KOD,
        queryKey: "BolmeEtiketlemeWebLotlariGetir",
      };
      await this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then((response) => {
          this.$vs.loading.close();
          if (response.status == 200) {
            this.lotnumaralari = JSON.parse(response.data.data.dataJson);
            if (this.lotnumaralari.length == 0) {
              this.$vs.notify({
                title: "Hata",
                text: "D7K danışmanınız ile görüşünüz..! Lot Numarası Bulunamadı..",
                color: "red",
                position: "top-center",
              });
              return;
            }
            this.popupLotnumber = true;
            this.newLotNo = data.NEWLOTNUMBER;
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
    async lotDegisData() {
      var jsonmodel = {
        AD: this.seciliSatir.AD,
        AMBCODE: this.seciliSatir.AMBCODE,
        FOKOD: this.seciliSatir.FOKOD,
        KOD: this.seciliSatir.KOD,
        LOCATION1: this.seciliSatir.LOCATION1,
        LOCATION2: this.seciliSatir.LOCATION2,
        LOCATION3: this.seciliSatir.LOCATION3,
        LOCATION4: this.seciliSatir.LOCATION4,
        LOTNUMBER: this.seciliSatir.LOTNUMBER,
        SERINO: this.seciliSatir.SERINO,
        SF_MIKTAR: this.seciliSatir.SF_MIKTAR,
        SF_UNIT: this.seciliSatir.SF_UNIT,
        VRI_NUM1: this.seciliSatir.VRI_NUM1,
        VRI_NUM2: this.seciliSatir.VRI_NUM2,
        VRI_RECETE: this.seciliSatir.VRI_RECETE,
        VRI_VR_C: this.seciliSatir.VRI_VR_C,
        VRI_VR_R1: this.seciliSatir.VRI_VR_R1,
        VRI_VR_R2: this.seciliSatir.VRI_VR_R2,
        VRI_VR_R3: this.seciliSatir.VRI_VR_R3,
        PAKET_MIKTAR: 1,
        PAKET_ICERIKIKTAR: this.seciliSatir.SF_MIKTAR,
        NEWLOTNUMBER: this.newLotNo,
        NEWSERINO: this.seciliSatir.SERINO,
      };

      this.$vs.loading();
      try {
        var request = {
          FunctionName: "d7kRun",
          MacroName: "D7KSUP007",
          JsonParams: JSON.stringify(jsonmodel),
          MacroKey: "BolmeEtiketlemeWebOlustur",
        };

        await this.$http
          .post("Com/RunMacroWithAuth", request)
          .then(async (response) => {
            if (response.data.succeeded == false) {
              this.$vs.dialog({
                color: "danger",
                title: "Hata",
                text: response.data.message,
                acceptText: "Kapat",
                accept: null,
              });
              this.$vs.loading.close();
              return;
            }
            var cevap = JSON.parse(response.data.data);
            this.popupLotnumber = false;
            this.dataSource.store().remove(this.seciliSatir.ID);
            this.dataSource.reload();
            this.$vs.loading.close();

            this.$vs.dialog({
              color: "success",
              title: "Başarılı..",
              text:
                "Oluşturulan Evrak No:" +
                cevap.data +
                " Oluşturulan Evrakı Yazdırmak İstermisiniz ?",
              acceptText: "Yazdır",
              accept: async () => {
                this.evrakManuel(cevap.data);
              },
            });
          });
      } catch {
        this.$vs.loading.close();
        this.$vs.dialog({
          color: "danger",
          title: "Hata",
          text: "bir sorun oluştu lütfen tekrar deneyin.!",
          acceptText: "Kapat",
          accept: null,
        });
      }
    },
    // Auto Önceki Evrak Görüntüleme
    async evrakManuel(evrakNo) {
      etiketServisi.evrakSec(
        evrakNo,
        "GetStok25E",
        "GetStok25T",
        "",
        "GetStok25T",
        "pasif",
        ""
      );
      emitter.emit("EvrakGoruntuleAc", evrakNo.trim());
    },
    async sendData() {
      if (this.paketMiktari == 0 || this.paketMiktari == "") {
        notify("Paket Miktarı Boş Olamaz..", "error", 1000);
        return;
      }
      if (this.paketIcerik == 0 || this.paketIcerik == "") {
        notify("Paket İçerik Miktarı Boş Olamaz..", "error", 1000);
        return;
      }
      var jsonmodel = {
        AD: this.seciliSatir.AD,
        AMBCODE: this.seciliSatir.AMBCODE,
        FOKOD: this.seciliSatir.FOKOD,
        KOD: this.seciliSatir.KOD,
        LOCATION1: this.seciliSatir.LOCATION1,
        LOCATION2: this.seciliSatir.LOCATION2,
        LOCATION3: this.seciliSatir.LOCATION3,
        LOCATION4: this.seciliSatir.LOCATION4,
        LOTNUMBER: this.seciliSatir.LOTNUMBER,
        SERINO: this.seciliSatir.SERINO,
        SF_MIKTAR: this.seciliSatir.SF_MIKTAR,
        SF_UNIT: this.seciliSatir.SF_UNIT,
        VRI_NUM1: this.seciliSatir.VRI_NUM1,
        VRI_NUM2: this.seciliSatir.VRI_NUM2,
        VRI_RECETE: this.seciliSatir.VRI_RECETE,
        VRI_VR_C: this.seciliSatir.VRI_VR_C,
        VRI_VR_R1: this.seciliSatir.VRI_VR_R1,
        VRI_VR_R2: this.seciliSatir.VRI_VR_R2,
        VRI_VR_R3: this.seciliSatir.VRI_VR_R3,
        PAKET_MIKTAR: this.paketMiktari,
        PAKET_ICERIKIKTAR: this.paketIcerik,
        NEWLOTNUMBER: this.newLotNo,
        NEWSERINO: "",
      };

      this.$vs.loading();
      try {
        var request = {
          FunctionName: "d7kRun",
          MacroName: "D7KSUP007",
          JsonParams: JSON.stringify(jsonmodel),
          MacroKey: "BolmeEtiketlemeWebOlustur",
        };

        await this.$http
          .post("Com/RunMacroWithAuth", request)
          .then(async (response) => {
            if (response.data.succeeded == false) {
              this.$vs.dialog({
                color: "danger",
                title: "Hata",
                text: response.data.message,
                acceptText: "Kapat",
                accept: null,
              });
              this.$vs.loading.close();
              return;
            }
            var cevap = JSON.parse(response.data.data);
            this.popupDetail = false;
            this.dataSource.store().remove(this.seciliSatir.ID);
            this.dataSource.reload();
            this.$vs.loading.close();

            this.$vs.dialog({
              color: "success",
              title: "Başarılı..",
              text:
                "Oluşturulan Evrak No:" +
                cevap.data +
                " Oluşturulan Evrakı Yazdırmak İstermisiniz ?",
              acceptText: "Yazdır",
              accept: async () => {
                this.evrakManuel(cevap.data);
              },
            });
          });
      } catch {
        this.$vs.loading.close();
        this.$vs.dialog({
          color: "danger",
          title: "Hata",
          text: "bir sorun oluştu lütfen tekrar deneyin.!",
          acceptText: "Kapat",
          accept: null,
        });
      }
    },
    closePopup() {
      this.popupDetail = false;
    },
    async listele(tip) {
      var seriNo = "";
      var seriNo = this.barcodeCode.trim();
      this.barcodeCode = "";

      if (this.selectedDepo == null || this.selectedDepo == "") {
        notify("Depo Seçim Boş Olamaz", "error", 1000);
        return;
      }
      this.$vs.loading();
      this.dataSource = new DataSource({
        store: new ArrayStore({
          data: null,
          key: "ID",
        }),
      });

      this.kriterler1 = {
        metin1: this.selectedDepo.KOD,
        metin2: seriNo,
        metin3: tip,
        queryKey: "BolmeEtiketlemeWebStokGetir",
      };
      await this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then((response) => {
          this.$vs.loading.close();
          if (response.status == 200) {
            this.$vs.notify({
              title: "Başarılı",
              text: "İşlem Başarılı.",
              color: "success",
              position: "top-center",
            });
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
          this.$vs.loading.close();
          this.$vs.notify({
            title: "Hata",
            text: error.response.data.Message,
            color: "red",
            position: "top-center",
          });
        });
    },
    async depolariGetir() {
      this.kriterler1 = {
        queryKey: "BolmeEtiketlemeWebVerenDepoGetir",
      };
      var response = await this.$http.post(
        "v1/Dynamic/GetQueryReplaceData",
        this.kriterler1
      );
      this.depolar = JSON.parse(response.data.data.dataJson);
    },
    async butonbasmaYetkisi() {
      var userData = JSON.parse(localStorage.getItem("UserData"));
      var customerIdCode = userData.companies[0].customerId;
      this.$http
        .get("v1/User/GetComponentSettings?Id=" + customerIdCode)
        .then((cevapYetkisi) => {
          var yetkiKontrol = cevapYetkisi.data.data;
          yetkiKontrol.forEach((or) => {
            if (or.key == "BolmeEtiketlemeListelemeYapabilirmi") {
              if (or.value.includes(userData.email)) {
                this.butonyetkiBilgisi = "var";
              }
              if (or.value == userData.email) {
                this.butonyetkiBilgisi = "var";
              }
            }
          });
        });

      return;
    },
    async lotGirmevarmi() {
      var userData = JSON.parse(localStorage.getItem("UserData"));
      var customerIdCode = userData.companies[0].customerId;
      this.$http
        .get("v1/User/GetComponentSettings?Id=" + customerIdCode)
        .then((cevapYetkisi) => {
          var yetkiKontrol = cevapYetkisi.data.data;
          yetkiKontrol.forEach((or) => {
            if (or.key == "LotDegistirmeYetkisi") {
              if (or.value.includes(userData.email)) {
                this.lotGirmeYetkisi = "var";
              }
              if (or.value == userData.email) {
                this.lotGirmeYetkisi = "var";
              }
            }
          });
        });

      return;
    },
  },
};
</script>
<style type="text/css">
.ColumnsAutomatic {
  background-color: #f5f5f5;
}
</style>
