<template>
  <div class="hello">
    <div class="vx-row w-full">
      <div class="vx-col w-full lg:w-11/12" style="float: right"></div>
      <div class="vx-col w-full lg:w-1/12" style="float: right">
        <vs-button class="w-full" @click="listele()">LİSTELE</vs-button>
      </div>
    </div>
    <div class="vx-row w-full" style="margin-top: 10px">
      <div class="vx-col w-full">
        <DxDataGrid
          :data-source="dataSource"
          height="67vh"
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
            :allow-updating="false"
            :allow-adding="false"
            :allow-deleting="false"
          />
          <DxColumn
            :width="130"
            data-field="XIRSALIYENO"
            caption="İrsaliye No"
            :allow-editing="false"
          />
          <DxColumn
            :width="110"
            data-field="EVRAKNO"
            caption="Evrak No"
            :allow-editing="false"
            sort-order="desc"
          />
          <DxColumn
            :width="70"
            data-field="DEPO"
            caption="Depo"
            :allow-editing="false"
          />
          <DxColumn
            :width="110"
            data-field="KOD"
            caption="Stok Kodu"
            :allow-editing="false"
          />
          <DxColumn data-field="AD" caption="Stok Adı" :allow-editing="false" />

          <DxColumn
            data-field="MIKTAR"
            alignment="right"
            data-type="number"
            format="#,##0.00"
            caption="Miktar"
            :allow-editing="false"
          />
          <DxColumn
            data-field="STOK"
            alignment="right"
            data-type="number"
            format="#,##0.00"
            caption="Stok"
            :allow-editing="false"
          />

          <DxColumn
            data-field="LOTNUMBER"
            caption="Lot No"
            :allow-editing="false"
          />

          <DxColumn
            data-field="SERINO"
            caption="Seri No"
            :allow-editing="false"
          />
          <DxColumn
            data-field="TEDARIKCI"
            caption="Tedarikçi"
            :allow-editing="false"
          />
          <DxColumn
            data-field="IHRACAT_NO"
            caption="İhracat No"
            :allow-editing="false"
          />
          <DxColumn
            data-field="TED_LOTNUMBER"
            caption="Ted. Lot No"
            :allow-editing="false"
          />

          <DxColumn
            :width="90"
            data-field="URT_TARIH"
            caption="URT Tarih"
            :allow-editing="false"
            data-type="date"
          />
          <DxColumn
            :width="90"
            data-field="SKT_TARIH"
            caption="SKT Tarih"
            :allow-editing="false"
            data-type="date"
          />
          <DxColumn
           :width="250"
            data-field="ACIKLAMA"
            caption="Açıklama"
            :allow-editing="false"
          />

          <DxColumn
            :width="160"
            :fixed="true"
            caption="İşlemler"
            fixedPosition="right"
            cellTemplate="cariKartTemplate"
          ></DxColumn>

          <template #cariKartTemplate="{ data }">
            <div class="row">
              <div class="vx-col lg:w-4/12">
                <vs-button
                  style="
                    padding: 0.1rem 1rem !important;
                    padding-left: 0px !important;
                    background-color: #6c7b8b !important;
                    width: 40px;
                  "
                  class="ml-3"
                  @click="editSatir(data)"
                >
                  <vx-tooltip
                    text="Düzenle"
                    style="text-align: center; margin: auto"
                  >
                    <vs-avatar
                      style="height: 100%"
                      icon-pack="feather"
                      icon="icon-edit"
                    />
                  </vx-tooltip>
                </vs-button>
              </div>
              <div class="vx-col lg:w-4/12">
                <vs-button
                  style="
                    padding: 0.15rem 2rem !important;
                    padding-left: 0px !important;
                    width: 40px;
                    margin-left: 10px;
                  "
                  color="danger"
                  @click="editReftext(data)"
                >
                  <vx-tooltip
                    text="İhracat No Düzenle"
                    style="text-align: center; margin: auto"
                  >
                    <vs-avatar
                      style="height: 100%"
                      icon-pack="feather"
                      icon="icon-edit"
                    />
                  </vx-tooltip>
                </vs-button>
              </div>
              <div class="vx-col lg:w-4/12">
                <vs-button
                  style="
                    padding: 0.15rem 2rem !important;
                    padding-left: 0px !important;
                    background-color: #6c7b8b !important;
                    width: 40px;
                    margin-left: 10px;
                  "
                  @click="
                    () => {
                      yazdirPopup = true;
                      selectedRow = data.data;
                    }
                  "
                >
                  <vx-tooltip
                    text="Yazdır"
                    style="text-align: center; margin: auto"
                  >
                    <vs-avatar
                      style="height: 100%"
                      icon-pack="feather"
                      icon="icon-printer"
                    />
                  </vx-tooltip>
                </vs-button>
              </div>
            </div>
          </template>
        </DxDataGrid>
      </div>
    </div>
    <vs-popup
      class="holamundo"
      title="Düzenleme"
      :active.sync="editPopup"
      style="z-index: 9 !important"
    >
      <div class="vx-row">
        <div class="vx-col sm:w-3/12 w-full"></div>
        <div class="vx-col lg:w-3/12">
          <label>Üretim Tarihi</label>
          <datepicker
            v-model="urtTarih"
            :format="format"
            monday-first
            weekStart="0"
          ></datepicker>
        </div>
        <div class="vx-col lg:w-3/12">
          <label>SKT Tarihi</label>
          <datepicker
            v-model="sktTarih"
            :format="format"
            monday-first
            weekStart="0"
          ></datepicker>
        </div>
      </div>
      <div class="vx-row" style="margin-top: 20px">
        <div class="vx-col sm:w-3/12 w-full"></div>
        <div class="vx-col sm:w-6/12 w-full">
          <label>Tedarikçi Lot No</label>
          <vs-input class="w-full" v-model="lotno" />
        </div>
        <div class="vx-col sm:w-3/12 w-full" style="margin-top: 18px"></div>
      </div>
      <div class="vx-row mt-1">
        <div class="vx-col sm:w-3/12 w-full"></div>
        <div class="vx-col sm:w-6/12 w-full">
          <label>Kalite Onay Durumu</label>
          <vs-select autocomplete class="w-full" v-model="selectedRow.QCONAY">
            <vs-select-item
              :key="index"
              :value="item.KOD"
              :text="item.KOD + ' - ' + item.AD"
              v-for="(item, index) in qcOnayArr"
            />
          </vs-select>
        </div>
        <div class="vx-col sm:w-3/12 w-full" style="margin-top: 18px"></div>
      </div>
        <div class="vx-row" style="margin-top: 20px"> 
          <div class="vx-col sm:w-3/12 w-full"></div>
          <div class="vx-col sm:w-6/12 w-full">
            <label>Açıklama</label>
            <vs-textarea class="w-full" v-model="selectedRow.ACIKLAMA" maxlength="250" />
          </div>
          <div class="vx-col sm:w-3/12 w-full" style="margin-top: 18px"></div>
        </div>
      <div class="vx-row mt-5">
        <div class="vx-col sm:w-3/12 w-full"></div>
        <div class="vx-col sm:w-6/12 w-full">
          <vs-button class="w-full" @click="saveLoad()">Kaydet</vs-button>
        </div>
        <div class="vx-col sm:w-3/12 w-full" style="margin-top: 18px"></div>
      </div>
    </vs-popup>

    <vs-popup
      class="holamundo"
      title="İhracat No Düzenle"
      :active.sync="ihracatPopup"
      style="z-index: 9 !important"
    >
      <div class="vx-row" style="margin-top: 20px">
        <div class="vx-col sm:w-3/12 w-full"></div>
        <div class="vx-col sm:w-6/12 w-full">
          <label>İhracat No</label>
          <vs-textarea class="w-full" v-model="reftext02" maxlength="250" />
        </div>
        <div class="vx-col sm:w-3/12 w-full" style="margin-top: 18px"></div>
      </div>
      <div class="vx-row" style="margin-top: 20px; height: 200px">
        <div class="vx-col sm:w-3/12 w-full"></div>
        <div class="vx-col sm:w-6/12 w-full">
          <vs-button class="w-full" @click="ihracatUpdate()">Kaydet</vs-button>
        </div>
        <div class="vx-col sm:w-3/12 w-full" style="margin-top: 18px"></div>
      </div>
    </vs-popup>
    <vs-popup
      class="holamundo"
      title="Etiket Çıkar"
      height="auto"
      :active.sync="yazdirPopup"
    >
      <div class="vx-row" style="margin: 5% !important">
        <div class="vx-col w-full">
          <vs-table width="100%" height="100%" :data="[1]">
            <template slot="thead">
              <vs-th sort-key="name">Etiket Adı</vs-th>
              <vs-th sort-key="category">İşlem</vs-th>
            </template>

            <template>
              <tbody>
                <vs-tr>
                  <vs-td>
                    <h4>Kalite Etiketi</h4>
                  </vs-td>

                  <vs-td>
                    <vs-button
                      color="success"
                      width="120px"
                      @click="
                        () => {
                          selectedEtiket = 'UcantayKaliteEtiketi';
                          yazdir(selectedRow);
                        }
                      "
                      >Yazdır</vs-button
                    >
                  </vs-td>
                </vs-tr>
              </tbody>
            </template>
          </vs-table>
        </div>
      </div>
    </vs-popup>
    <div class="vx-row" style="display: none">
      <div class="vx-col w-full">
        <qr-code
          style="display: none"
          :text="serinoQr"
          color="#ffffff"
          bg-color="#000000"
          error-level="L"
          ref="serinoqrGenerator"
        ></qr-code>

        <barcode
          style="display: none"
          ref="barcodeGenerator"
          :value="barcode"
          tag="img"
          :options="{ format: 'CODE128' }"
        />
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
  DxSummary,
} from "devextreme-vue/data-grid";
import moment from "moment";
import notify from "devextreme/ui/notify";
import { BTabs, BTab } from "bootstrap-vue";
import DxButton from "devextreme-vue/button";
import DxCheckBox from "devextreme-vue/check-box";
import { DxItem } from "devextreme-vue/form";
import DataSource from "devextreme/data/data_source";
import ArrayStore from "devextreme/data/array_store";
import DatePicker from "vue2-datepicker";
import Datepicker from "vuejs-datepicker";
import DxDateBox from "devextreme-vue/date-box";

import { DxPopup } from "devextreme-vue/popup";
import { DxScrollView } from "devextreme-vue/scroll-view";
import * as lang from "vuejs-datepicker/src/locale";
import _etiket from "../../components/etiket";
import VueBarcode from "@chenfengyuan/vue-barcode";

export default {
  components: {
    barcode: VueBarcode,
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
    Datepicker,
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
      selectedRow: [],
      format: "dd/MM/yyyy",
      languages: lang,
      editPopup: false,
      lotno: "",
      urtTarih: new Date(),
      sktTarih: new Date(),
      ihracatPopup: false,
      reftext02: "",
      selected: "",
      yazdirPopup: false,
      serinoQr: "",
      barcode: "bos",
      qcOnayArr: [ 
        { KOD: "E", AD: "Kabul" }, 
        { KOD: "R", AD: "Red, Hareket Ettirilemez" },
        { KOD: "S", AD: "Şartlı Kabul" },
      ],
    };
  },
  //* 30 * 24 * 60 * 60 * 1000

  methods: {
    async listele() {
      this.$vs.loading();
      this.dataSource = new DataSource({
        store: new ArrayStore({
          data: null,
          key: "ID",
        }),
      });

      this.kriterler1 = {
        queryKey: "MalKabulDuzenleListele",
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
            satirlar.forEach((or) => {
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
    async editSatir(data) {
      this.selectedRow = data.data;
      this.lotno = "";
      this.sktTarih = moment(this.selectedRow.SKT_TARIH.trim()).format(
        "YYYY/MM/DD"
      );
      this.urtTarih = moment(this.selectedRow.URT_TARIH.trim()).format(
        "YYYY/MM/DD"
      );
      if (this.selectedRow.MIKTAR > this.selectedRow.STOK) {
        notify("Stok Hareket Etmiş !", "error", 2000);
        return;
      }
      this.editPopup = true;
    },
    async saveLoad() {
      if (this.selectedRow.QCONAY == 'S') {
        if (this.selectedRow.ACIKLAMA == null || this.selectedRow.ACIKLAMA == "") {
          notify("Lütfen Açıklama Giriniz !", "error", 2000);
          return;
        }
      }
      if (this.lotno == null || this.lotno == "") {
        notify("Lütfen Yeni Lot Numarasını Giriniz !", "error", 2000);
        return;
      }
      if (this.urtTarih == null || this.urtTarih == "") {
        notify("Lütfen Yeni URT Tarihi Giriniz !", "error", 2000);
        return;
      }
      if (this.sktTarih == null || this.sktTarih == "") {
        notify("Lütfen Yeni SKT Tarihi Giriniz !", "error", 2000);
        return;
      }

      var satirmodel = {
        EVRAKNO: this.selectedRow.EVRAKNO.trim(),
        TARIH: this.selectedRow.TARIH.trim(),
        DEPO: this.selectedRow.DEPO.trim(),
        KOD: this.selectedRow.KOD.trim(),
        AD: this.selectedRow.AD.trim(),
        MIKTAR: this.selectedRow.MIKTAR,
        SF_UNIT: this.selectedRow.SF_UNIT.trim(),
        LOTNUMBER: this.selectedRow.LOTNUMBER.trim(),
        SERINO: this.selectedRow.SERINO.trim(),
        URT_TARIH: this.selectedRow.URT_TARIH.trim(),
        SKT_TARIH: this.selectedRow.SKT_TARIH.trim(),
        TED_LOTNUMBER: this.selectedRow.TED_LOTNUMBER.trim(),
        LOCATION1: this.selectedRow.LOCATION1.trim(),
        LOCATION2: this.selectedRow.LOCATION2.trim(),
        LOCATION3: this.selectedRow.LOCATION3.trim(),
        LOCATION4: this.selectedRow.LOCATION4.trim(),
        VRI_VR_C: this.selectedRow.VRI_VR_C.trim(),
        VRI_VR_R1: this.selectedRow.VRI_VR_R1.trim(),
        VRI_VR_R2: this.selectedRow.VRI_VR_R2.trim(),
        VRI_VR_R3: this.selectedRow.VRI_VR_R3.trim(),
        SRNUM: this.selectedRow.SRNUM.trim(),
        TRNUM: this.selectedRow.TRNUM.trim(),
        TEDARIKCI: this.selectedRow.TEDARIKCI.trim(),
        XIRSALIYENO: this.selectedRow.XIRSALIYENO.trim(),
        STOK: this.selectedRow.STOK,
        Y_URT_TARIH: moment(this.urtTarih).format("YYYY/MM/DD"),
        Y_SKT_TARIH: moment(this.sktTarih).format("YYYY/MM/DD"),
        Y_TED_LOTNUMBER: this.lotno,
        QCONAY: this.selectedRow.QCONAY,
        ACIKLAMA: this.selectedRow.ACIKLAMA,
      };

      this.$vs.loading();
      
      try {
        var request = {
          FunctionName: "MalKabulDuzenleme",
          MacroName: "D7KSUP010",
          JsonParams: JSON.stringify(satirmodel),
        };
        await this.$http
          .post("Com/MacroRunnerWithAuth", request)
          .then((response) => {
            if (response.data.succeeded == true) {
              this.selectedRow.URT_TARIH = satirmodel.Y_URT_TARIH;
              this.selectedRow.SKT_TARIH = satirmodel.Y_SKT_TARIH;
              this.selectedRow.TED_LOTNUMBER = satirmodel.Y_TED_LOTNUMBER;
              this.editPopup = false;
              this.$vs.dialog({
                color: "success",
                title: "Başarılı",
                text: "Başarıyla güncellendi",
                acceptText: "Kapat",
                accept: null,
              });
              this.$vs.loading.close();
              return;
            }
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
          });
        this.$vs.loading.close();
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
    async editReftext(data) {
      var satir = data.data;
      this.reftext02 = satir.IHRACAT_NO.trim();
      this.selected = satir;
      this.ihracatPopup = true;
    },
    async ihracatUpdate() {
      if (this.reftext02 == null || this.reftext02 == "") {
        notify("İhracat No Alanı Boş Olamaz!", "error", 2000);
        return;
      }
      this.kriterler1 = {
        metin1: this.reftext02,
        metin2: this.selected.SERINO.trim(),
        metin3: this.selected.EVRAKNO.trim(),
        metin4: this.selected.KOD.trim(),
        queryKey: "MalKabulIhracatNoDuzenle",
      };
      this.$vs.loading();
      await this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then((response) => {
          this.$vs.loading.close();
          if (response.status == 200) {
            notify("Kayıt Başarılı !", "success", 1000);
            this.dataSource.store()._array.forEach((s) => {
              if ((s.ID = this.selected.ID)) {
                s.IHRACAT_NO = this.reftext02;
              }
            });
            this.ihracatPopup = false;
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
    async yazdir(selectedRow) {
      this.serinoQr = selectedRow.SERINO;

      this.yazdirPopup = false;

      var etiket = await this.etiketGetir(this.selectedEtiket);
      var printContent = await this.standartetiketeGonder(etiket, selectedRow);
      this.yazdirPopup = false;
      var disp_setting =
        "toolbar=no,location=no,directories=no,menubar=no, scrollbars=no,width=1000, height=1000";
      var myWindow = window.open("", "", disp_setting);
      myWindow.document.open();
      myWindow.document.write(printContent);
      myWindow.document.close();
      myWindow.focus();
    },
    standartetiketeGonder(etiket, data) {
      etiket = etiket.replaceAll(
        "@STOKQR",
        this.$refs.serinoqrGenerator.$el.children[1].src
      );

      etiket = etiket.replaceAll("@AD", data.AD);
      etiket = etiket.replaceAll("@KOD", data.KOD);
      etiket = etiket.replaceAll(
        "@GELIS_TARIH",
        moment(data.TARIH).format("DD/MM/YYYY")
      );
      etiket = etiket.replaceAll(
        "@SKT_TARIH",
        moment(data.SKT_TARIH).format("DD/MM/YYYY")
      );
      etiket = etiket.replaceAll(
        "@ANALIZTARIH",
        moment(data.URT_TARIH).format("DD/MM/YYYY")
      );
      etiket = etiket.replaceAll(
        "@TEDARIKCILOTNO",
        data.TED_LOTNUMBER == null ? "" : data.TED_LOTNUMBER
      );
      etiket = etiket.replaceAll(
        "@MIKTAR",
        data.MIKTAR == null ? "" : data.MIKTAR
      );
      etiket = etiket.replaceAll(
        "@BIRIM",
        data.SF_UNIT == null ? "" : data.SF_UNIT
      );
      etiket = etiket.replaceAll(
        "@TEDARIKCIAD",
        data.TEDARIKCI == null ? "" : data.TEDARIKCI
      );
      etiket = etiket.replaceAll(
        "@KALITECI",
        data.KALITECI == null ? "" : data.KALITECI
      );
      var irsseriTedarik = data.IRSSERI + data.XIRSALIYENO;
      etiket = etiket.replaceAll("@IRSSERITEDARIK", irsseriTedarik);
      etiket = etiket.replaceAll(
        "@ANALIZNO",
        data.LOTNUMBER == null ? "" : data.LOTNUMBER
      );

      etiket = etiket.replaceAll("@ACIKLAMA", "");

      etiket = etiket.replaceAll(
        "@IADEKARAR",
        data.KARAR == null ? "" : data.KARAR
      );

      return etiket;
    },
    async etiketGetir(selectedEtiket) {
      var etiketAdi = selectedEtiket;
      var response = await this.$http.get("v1/User/GetLabel?key=" + etiketAdi);
      if (response.status == 200) {
        var etiketMetni = response.data.data.labelData;

        return etiketMetni;
      } else {
        return "HATA";
      }
    },
  },
};
</script>
<style type="text/css">
.ColumnsAutomatic {
  background-color: #b9ceff;
}
.ColumnsColor {
  background-color: #f8f8ff;
}
</style>
