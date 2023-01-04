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
          <DxPaging :enabled="false" />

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
            mode="cell"
          />
          <DxColumn
            :width="120"
            data-field="SEVKEMRINO"
            caption="Sevk Emri No"
            :allow-editing="false"
          />
          <DxColumn
            :width="120"
            data-field="EVRAKNO"
            caption="Sipariş No"
            :allow-editing="false"
          />
          <DxColumn
            :width="120"
            data-field="CARIKODU"
            caption="Müşteri Kodu"
            :allow-editing="false"
          />
          <DxColumn
            data-field="CARIKODU_AD"
            caption="Müşteri Adı"
            :allow-editing="false"
          />

          <DxColumn
            :width="100"
            data-field="ARTNO"
            caption="Art No"
            :allow-editing="false"
            :visible="false"
          >
          </DxColumn>
          <DxColumn
            :width="90"
            data-field="TARIH"
            caption="Sipariş Tarih"
            :allow-editing="false"
            data-type="date"
          >
          </DxColumn>

          <DxColumn
            data-field="SEVKADRESI"
            caption="Lokasyon"
            :allow-editing="false"
          />
          <DxColumn
            :width="100"
            :fixed="true"
            caption="İşlemler"
            fixedPosition="right"
            cellTemplate="cariKartTemplate"
          ></DxColumn>

          <template #cariKartTemplate="{ data }">
            <div class="row">
              <vs-button
                style="
                  padding: 0.15rem 2rem !important;
                  padding-left: 0px !important;
                  background-color: #6c7b8b !important;
                  width: 40px;
                "
                @click="detayGetir(data)"
              >
                <vx-tooltip
                  text="Detay"
                  style="text-align: center; margin: auto"
                >
                  <vs-avatar
                    style="height: 100%"
                    icon-pack="feather"
                    icon="icon-search"
                  />
                </vx-tooltip>
              </vs-button>
            </div>
          </template>
        </DxDataGrid>
      </div>
    </div>
    <vs-popup
      class="holamundo"
      title="Uyarı"
      height="auto"
      :active.sync="seciliPopup"
      ><div class="text" style="margin: 5% !important">
        <p style="text-align: center !important">
          <b>
            Sevk Emrinin Tüm Bakiyesini Göndermek İstediğinize Eminmisiniz ?</b
          >
        </p>
      </div>

      <div class="vx-row" style="margin: 5% !important">
        <div class="vx-col sm:w-1/2 w-full">
          <vs-button
            color="success"
            type="border"
            class="w-full"
            @click="tumunuGonder()"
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
      fullscreen
      class="holamundo"
      title="Detay"
      height="auto"
      style="z-index: 9 !important"
      :active.sync="detayPopup"
      ><div class="vx-row" style="margin: 1% !important">
        <div class="vx-col w-full lg:w-10/12" style="float: right"></div>
        <div class="vx-col w-full lg:w-2/12" style="float: right">
          <vs-button
            :style="`display: ${cevapVer}`"
            class="w-full"
            @click="irsaliyeOlustur()"
            >İrsaliye Oluştur</vs-button
          >
        </div>
      </div>
      <div class="vx-row" style="margin: 1% !important">
        <div class="vx-col w-full">
          <DxDataGrid
            :data-source="detaySource"
            height="650px"
            :word-wrap-enabled="true"
            :show-borders="true"
            :show-row-lines="true"
            :row-alternation-enabled="false"
            :allow-column-reordering="true"
            :allow-column-resizing="true"
            :column-auto-width="true"
            :remote-operations="false"
            column-resizing-mode="widget"
            :column-min-width="50"
            @row-updated="sevkMikKontrol"
          >
            <DxPaging :enabled="false" />
            <DxFilterPanel :visible="true" style="z-index: 10 !important" />
            <DxPager
              :show-page-size-selector="true"
              :allowed-page-sizes="pageSizes"
              :show-info="true"
            />
            <DxColumnFixing :enabled="true" />
            <DxColumnChooser :enabled="true" />
            <DxGroupPanel :visible="true" />

            <DxGrouping :auto-expand-all="true" />
            <DxExport :enabled="true" :allow-export-selected-data="true" />
            <DxEditing
              :allow-updating="true"
              :allow-adding="false"
              :allow-deleting="false"
              mode="cell"
            />
            <DxColumn
              :width="120"
              data-field="SEVKEMRINO"
              caption="Sevk Emri No"
              :allow-editing="false"
            />
            <DxColumn
              :width="120"
              data-field="EVRAKNO"
              caption="Sipariş No"
              :allow-editing="false"
            />

            <DxColumn
              :width="100"
              data-field="ARTNO"
              caption="Art No"
              :allow-editing="false"
              :visible="false"
            >
            </DxColumn>

            <DxColumn
              :width="100"
              data-field="KOD"
              caption="Stok Kodu"
              :allow-editing="false"
            />
            <DxColumn
              data-field="AD"
              caption="Stok Adı"
              :allow-editing="false"
            />
            <DxColumn
              :width="130"
              data-field="SF_MIKTAR"
              caption="Sevk Emri Miktarı"
              cssClass="ColumnsColor"
              alignment="right"
              format="#,##0.###"
              dataType="number"
              :allow-editing="false"
            >
            </DxColumn>

            <DxColumn
              :width="90"
              data-field="SF_SF_UNIT"
              caption="Birim"
              :allow-editing="false"
            />

            <DxColumn
              :width="120"
              data-field="KP_MIKTAR"
              caption="Kapanan Miktar"
              alignment="right"
              format="#,##0.###"
              dataType="number"
              :allow-editing="false"
            >
            </DxColumn>

            <DxColumn
              :width="100"
              data-field="EDIT_SEVK_MIKTAR"
              caption="Sevk Miktarı"
              cssClass="ColumnsAutomatic"
              alignment="right"
              format="#,##0.###"
              dataType="number"
              :allow-editing="true"
            >
            </DxColumn>
          </DxDataGrid>
        </div>
      </div>
      <div class="vx-row" style="margin: 1% !important">
        <div class="vx-col w-full lg:w-9/12" style="float: right"></div>
        <div class="vx-col w-full lg:w-3/12" style="float: right">
          <vs-button
            class="w-full"
            :style="`display: ${cevapVer}`"
            @click="
              () => {
                seciliPopup = true;
              }
            "
            >TÜMÜNE SEVK EMRİ VER VE GÖNDER</vs-button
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
import DxDateBox from "devextreme-vue/date-box";
import { DxPopup } from "devextreme-vue/popup";
import { DxScrollView } from "devextreme-vue/scroll-view";
import * as lang from "vuejs-datepicker/src/locale";

export default {
  components: {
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
      cevapVer: "none",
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
      detaySource: new DataSource({
        store: new ArrayStore({
          data: null,
          key: "ID",
        }),
      }),
      kriterDateFormat: { year: "4-digit", month: "narrow", day: "2-digit" },
      selectedRow: [],
      aktarimKontrolSatirlari: [],
      detayPopup: false,
      seciliPopup: false,

      languages: lang,
    };
  },

  mounted() {
    this.irsaliyeOlusturYetkisi();
  },

  methods: {
    closePopup() {
      this.seciliPopup = false;
    },
    async sevkMikKontrol(e) {
      var satir = e.data;
      if (satir.SF_MIKTAR - satir.KP_MIKTAR < satir.EDIT_SEVK_MIKTAR) {
        this.$vs.notify({
          title: "Hata",
          text: "Sevk Emri Bakiyesinden Büyük Giremezsiniz !",
          color: "danger",
          position: "top-center",
        });
        satir.EDIT_SEVK_MIKTAR = 0;
        return;
      }
    },
    async detayGetir(data) {
      this.selectedRow = data.data;
      this.detaySource = new DataSource({
        store: new ArrayStore({
          data: null,
          key: "ID",
        }),
      });

      this.kriterler1 = {
        metin1: this.selectedRow.SEVKEMRINO,
        queryKey: "OlusturulmusSevkEmirleriAktarımKontrolu",
      };
      await this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then(async (response) => {
          if (response.status == 200) {
            this.aktarimKontrolSatirlari = JSON.parse(
              response.data.data.dataJson
            );
            if (this.aktarimKontrolSatirlari.length == 0) {
              this.kriterler1 = {
                metin1: this.selectedRow.SEVKEMRINO,
                queryKey: "OlusturulanSevkEmirleriSatirDetay",
              };
              await this.$http
                .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
                .then((response2) => {
                  this.$vs.loading.close();
                  if (response2.status == 200) {
                    var satirlar = JSON.parse(response2.data.data.dataJson);

                    satirlar.forEach((or) => {
                      this.detaySource
                        .store()
                        .insert(or)
                        .then(() => this.detaySource.reload());
                    });
                    this.detayPopup = true;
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
            } else {
              this.aktarimKontrolSatirlari = [];
              notify(
                "Evrak aktarılmayı bekliyor İrsaliye Logoya aktarılmayı bekliyor. !",
                "error",
                2000
              );
              return;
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
    async aktarimKontrol() {
      this.kriterler1 = {
        queryKey: "OlusturulmusSevkEmirleriAktarımKontrolu",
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
            this.aktarimKontrolSatirlari = satirlar;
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
    async listele() {
      this.dataSource = new DataSource({
        store: new ArrayStore({
          data: null,
          key: "ID",
        }),
      });

      this.kriterler1 = {
        queryKey: "OlusturulmusSevkEmirleriniGetir",
      };
      await this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then(async (response) => {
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
              or.SEVKADRESI = or.SEVKADRESI + " " + or.AddressCode;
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
    async irsaliyeOlustur() {
      var satirdata = this.detaySource.store()._array;
      const evraksatirlari = [];
      satirdata.forEach((or) => {
        const reqItem = {
          Code: or.KOD,
          NewUnit: or.EDIT_SEVK_MIKTAR,
          UnitType: or.SF_SF_UNIT,
          ArtNo: or.ARTNO,
          SevkEmriId: or.SEVKEMRIID.toString(),
          SevkEmriNo: or.SEVKEMRINO,
          price: or.PRICEUNIT,
          VatRateDB: or.KDV,
        };
        if (or.EDIT_SEVK_MIKTAR > 0) {
          evraksatirlari.push(reqItem);
        }
      });
      if (evraksatirlari.length > 0) {
        this.$vs.loading();
        var jsonmodel = {
          EvrakBilgileri: {
            CARIKODU: this.selectedRow.CARIKODU,
            CARIKODU_AD: this.selectedRow.CARIKODU_AD,
            AddressCode: this.selectedRow.AddressCode,
            AMBCODE: this.selectedRow.AMBCODE.toString(),
          },
          SatirBilgileri: evraksatirlari,
        };
        var jsonconvert = JSON.stringify(jsonmodel);
        var request = {
          FunctionName: "HedefSevkIrsaliyesiOlustur",
          MacroName: "D7KSUP010",
          JsonParams: jsonconvert,
        };
        await this.$http
          .post("Com/MacroRunnerWithAuth", request)
          .then((response0) => {
            var response = JSON.parse(response0.data.data);
            if (response.result == true) {
              this.$vs.notify({
                title: "Başarılı",
                text: "İşlem Başarılı.",
                color: "success",
                position: "top-center",
              });
              this.detayPopup = false;
              this.$vs.loading.close();
            } else {
              this.$vs.loading.close();
              this.$vs.notify({
                title: "Hata",
                text:
                  "İşlem Hatalı Lütfen Tekrar Deneyiniz !" + response.message,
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
      } else {
        this.$vs.notify({
          title: "Hata",
          text: "Lütfen Sevk Miktarı Girdiğinize Emin Olun !",
          color: "danger",
          position: "top-center",
        });
        return;
      }
    },
    async tumunuGonder() {
      var satirdata = this.detaySource.store()._array;
      const evraksatirlari = [];
      satirdata.forEach((or) => {
        or.EDIT_SEVK_MIKTAR = or.SF_MIKTAR - or.KP_MIKTAR;
      });
      this.seciliPopup = false;
      satirdata.forEach((or) => {
        const reqItem = {
          Code: or.KOD,
          NewUnit: or.EDIT_SEVK_MIKTAR,
          UnitType: or.SF_SF_UNIT,
          ArtNo: or.ARTNO,
          SevkEmriId: or.SEVKEMRIID.toString(),
          SevkEmriNo: or.SEVKEMRINO,
          price: or.PRICEUNIT,
          VatRateDB: or.KDV,
        };
        if (or.EDIT_SEVK_MIKTAR > 0) {
          evraksatirlari.push(reqItem);
        }
      });
      if (evraksatirlari.length > 0) {
        this.$vs.loading();
        var jsonmodel = {
          EvrakBilgileri: {
            CARIKODU: this.selectedRow.CARIKODU,
            CARIKODU_AD: this.selectedRow.CARIKODU_AD,
            AddressCode: this.selectedRow.AddressCode,
            AMBCODE: this.selectedRow.AMBCODE.toString(),
          },
          SatirBilgileri: evraksatirlari,
        };
        var jsonconvert = JSON.stringify(jsonmodel);
        var request = {
          FunctionName: "HedefSevkIrsaliyesiOlustur",
          MacroName: "D7KSUP010",
          JsonParams: jsonconvert,
        };
        await this.$http
          .post("Com/MacroRunnerWithAuth", request)
          .then((response0) => {
            var response = JSON.parse(response0.data.data);
            if (response.result == true) {
              this.$vs.notify({
                title: "Başarılı",
                text: "İşlem Başarılı.",
                color: "success",
                position: "top-center",
              });
              this.detayPopup = false;

              this.$vs.loading.close();
            } else {
              this.$vs.loading.close();
              this.$vs.notify({
                title: "Hata",
                text:
                  "İşlem Hatalı Lütfen Tekrar Deneyiniz !" + response.message,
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
      } else {
        this.$vs.notify({
          title: "Hata",
          text: "Lütfen Sevk Miktarı Girdiğinize Emin Olun !",
          color: "danger",
          position: "top-center",
        });
        return;
      }
    },
    //Yetki kontrolü var
    async irsaliyeOlusturYetkisi() {
      var userData = JSON.parse(localStorage.getItem("UserData"));
      var customerIdCode = userData.companies[0].customerId;
      this.$http
        .get("v1/User/GetComponentSettings?Id=" + customerIdCode)
        .then((cevapYetkisi) => {
          var yetkiKontrol = cevapYetkisi.data.data;
          yetkiKontrol.forEach((or) => {
            if (or.key == "SevkIrsaliyesiOlusturmaYetkisi") {
              if (or.value.includes(userData.email)) {
                this.cevapVer = "block";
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
  background-color: #b9ceff;
}
.ColumnsColor {
  background-color: #f8f8ff;
}
</style>
