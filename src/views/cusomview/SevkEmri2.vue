<template>
  <div>
    <div class="vx-row">
      <div class="vx-col w-full lg:w-2/12" style="float: right">
        <vs-button class="w-full" color="danger" @click="okutulanlarAc()">
          Okutulanlar - {{ rowCount || 0 }}
        </vs-button>
      </div>
      <div class="vx-col w-full lg:w-8/12" style="float: right"></div>

      <div class="vx-col w-full lg:w-2/12" style="float: right">
        <vs-button class="w-full" @click="listele()">
          Siparişleri Getir
        </vs-button>
      </div>
    </div>
    <div class="vx-row mt-5">
      <div class="vx-col w-full">
        <DxDataGrid
          :data-source="dataSource"
          height="67vh"
          :word-wrap-enabled="true"
          :show-borders="true"
          :show-row-lines="true"
          :row-alternation-enabled="false"
          :allow-column-reordering="true"
          :allow-column-resizing="true"
          :column-auto-width="true"
          :remote-operations="false"
          :column-min-width="50"
          @row-updated="sevkSelect"
        >
          <DxPaging :enabled="true" />

          <DxPager
            :show-page-size-selector="true"
            :allowed-page-sizes="pageSizes"
            :show-info="true"
          />
          <DxColumnFixing :enabled="true" />
          <DxColumnChooser :enabled="true" />
          <DxFilterPanel :visible="true" />
          <DxHeaderFilter :visible="true" />
          <DxGroupPanel :visible="false" />
          <DxGrouping :auto-expand-all="false" />

          <DxFilterRow :visible="true" />

          <DxExport :enabled="true" :allow-export-selected-data="true" />
          <DxEditing
            :allow-updating="true"
            :allow-adding="false"
            :allow-deleting="false"
            mode="cell"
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
          ></DxColumn>
          <DxColumn
            :width="90"
            data-field="TARIH"
            caption="Tarih"
            :allow-editing="false"
            data-type="date"
          ></DxColumn>
          <DxColumn
            data-field="CARI_KOD"
            caption="Müşteri Kodu"
            :allow-editing="false"
            :visible="false"
          />
          <DxColumn
            data-field="CARI_AD"
            caption="Müşteri Adı"
            :allow-editing="false"
          />
          <DxColumn
            data-field="SEVK_ADRESI"
            caption="Sevk Adresi"
            :allow-editing="false"
          />

          <DxColumn
            data-field="KOD"
            caption="Stok Kodu"
            :allow-editing="false"
          />
          <DxColumn
            :width="250"
            data-field="AD"
            caption="Stok Adı"
            :allow-editing="false"
          />
          <DxColumn
            :width="100"
            data-field="SF_MIKTAR"
            caption="Sipariş Miktarı"
            cssClass="ColumnsColor"
            alignment="right"
            format="#,##0.###"
            data-type="number"
            :allow-editing="false"
          ></DxColumn>

          <DxColumn
            :width="100"
            data-field="BAKIYE_MIKTAR"
            caption="Sipariş Bakiye Miktar"
            cssClass="ColumnsColor"
            alignment="right"
            format="#,##0.###"
            data-type="number"
            :allow-editing="false"
          ></DxColumn>
          <DxColumn
            :width="100"
            data-field="SF_SEVKEMRIMIK"
            caption="Sevk Emri Miktarı"
            alignment="right"
            format="#,##0.###"
            data-type="number"
            :allow-editing="false"
          ></DxColumn>

          <DxColumn
            :width="100"
            data-field="SEVK_EMRI_BAKIYE_MIKTAR"
            caption="Sevk Emri Bakiye Miktarı"
            alignment="right"
            format="#,##0.###"
            data-type="number"
            :allow-editing="false"
          ></DxColumn>

          <DxColumn
            :width="100"
            data-field="EDIT_SEVK_MIKTAR"
            caption="Sevk Düzenle"
            cssClass="ColumnsAutomatic"
            alignment="right"
            format="#,##0.###"
            data-type="number"
            :allow-editing="true"
          ></DxColumn>
          <DxColumn
            data-field="BIRIM"
            caption="Birim"
            :allow-editing="false"
          ></DxColumn>
          <DxColumn
            :width="120"
            data-field="RTESTARIH"
            caption="Teslim Tarihi"
            :allow-editing="false"
            data-type="date"
          ></DxColumn>
          <DxColumn
            data-field="ACIKLAMA"
            caption="Açıklama"
            :allow-editing="false"
          />
        </DxDataGrid>
      </div>
    </div>

    <vs-popup
      fullscreen
      title="Detay"
      height="auto"
      :active.sync="okutulanlarPopup"
    >
      <div class="vx-row">
        <div class="vx-col w-full">
          <div class="vx-row m-3">
            <div class="vx-col sm:w-10/12">
              <vs-input
                label="Açıklama"
                class="w-full"
                v-model="createSevkEmri.ACIKLAMA"
              />
            </div>
            <div class="vx-col sm:w-2/12 mt-6">
              <vs-button class="w-full mt-2" @click="sevkOlustur()">
                Sevk Emri Oluştur
              </vs-button>
            </div>
          </div>
          <div class="vx-row m-3">
            <div class="vx-col w-full">
              <DxDataGrid
                :data-source="detaySource"
                height="60vh"
                :word-wrap-enabled="true"
                :show-borders="true"
                :show-row-lines="true"
                :row-alternation-enabled="false"
                :allow-column-reordering="true"
                :allow-column-resizing="true"
                :column-auto-width="true"
                :remote-operations="false"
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
                <DxFilterPanel :visible="true" />
                <DxHeaderFilter :visible="true" />
                <DxGroupPanel :visible="false" />
                <DxGrouping :auto-expand-all="false" />

                <DxFilterRow :visible="true" />

                <DxExport :enabled="true" :allow-export-selected-data="true" />
                <DxEditing
                  :allow-updating="false"
                  :allow-adding="false"
                  :allow-deleting="false"
                  mode="cell"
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
                ></DxColumn>

                <DxColumn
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
                  data-field="CARI_AD"
                  caption="Müşteri Adı"
                  :allow-editing="false"
                />
                <DxColumn
                  :width="140"
                  data-field="SF_MIKTAR"
                  caption="Sipariş Miktarı"
                  cssClass="ColumnsColor"
                  alignment="right"
                  format="#,##0.###"
                  data-type="number"
                  :allow-editing="false"
                ></DxColumn>

                <DxColumn
                  :width="140"
                  data-field="BAKIYE_MIKTAR"
                  caption="Sipariş Bakiye Miktar"
                  cssClass="ColumnsColor"
                  alignment="right"
                  format="#,##0.###"
                  data-type="number"
                  :allow-editing="false"
                ></DxColumn>

                <DxColumn
                  :width="140"
                  data-field="EDIT_SEVK_MIKTAR"
                  caption="Düzenlenen Sevk Miktarı"
                  cssClass="ColumnsAutomatic"
                  alignment="right"
                  format="#,##0.###"
                  data-type="number"
                  :allow-editing="true"
                ></DxColumn>
                <DxColumn
                  data-field="BIRIM"
                  caption="Birim"
                  :allow-editing="false"
                ></DxColumn>
              </DxDataGrid>
            </div>
          </div>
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
      filterBuilderPopupPosition: {
        of: window,
        at: "top",
        my: "top",
        offset: { y: 10 },
      },
      sevkStatu: true,
      olusturanEmail: "",
      pageSizes: [20, 50, 100, 200],
      detaySource: new DataSource({
        store: new ArrayStore({
          data: null,
          key: "ID",
        }),
      }),
      dataSource: new DataSource({
        store: new ArrayStore({
          data: null,
          key: "ID",
        }),
      }),
      rowCount: 0,
      selectedRows: [],
      createSevkEmri: {
        CARI_KOD: "",
        ACIKLAMA: "",
        OLUSTURAN: "",
        TARIH: "",
      },
      okutulanlarPopup: false,
    };
  },

  mounted() {
    var userData = JSON.parse(localStorage.getItem("UserData"));
    this.olusturanEmail = userData.email;
  },

  methods: {
    async okutulanlarAc() {
      this.detaySource = new DataSource({
        store: new ArrayStore({
          data: null,
          key: "ID",
        }),
      });
      this.okutulanlarPopup = true;
      this.createSevkEmri = {
        ACIKLAMA: "",
        OLUSTURAN: this.olusturanEmail,
        TARIH: moment(new Date()).format("YYYY/MM/DD"),
        CARI_KOD: "",
      };

      for (var i = 0; i < this.selectedRows.length; i++) {
        if (this.selectedRows[i].EDIT_SEVK_MIKTAR > 0) {
          this.detaySource
            .store()
            .insert(this.selectedRows[i])
            .then(() => this.detaySource.reload());
        } else {
          this.$vs.notify({
            title: "Uyarı..",
            text: this.selectedRows[i].KOD + " Sevk Miktarı Girilmemiş..!",
            color: "warning",
            position: "top-center",
          });
        }
      }
    },
    async sevkSelect(e) {
      var satir = e.data;
      var satirlar = this.selectedRows;
      if (satirlar.length > 0) {
        // satırlardan herhangi birinde CARI_KOD yeni satırınkine eşit değilse
        const farkliCariVarMi = satirlar.some(
          (s) => s.CARI_KOD !== satir.CARI_KOD
        );

        if (farkliCariVarMi) {
          satir.EDIT_SEVK_MIKTAR = 0;
          this.$vs.notify({
            title: "Uyarı",
            text: "Aynı Sevk Emrinde Farklı Müşteriler Olamaz...!",
            color: "warning",
            position: "top-center",
          });
          return;
        }
      }

      // Eğer bakiye miktarı 0'dan büyükse işlemi yap
      if (satir.SEVK_EMRI_BAKIYE_MIKTAR > 0) {
        if (satir.EDIT_SEVK_MIKTAR > satir.SEVK_EMRI_BAKIYE_MIKTAR) {
          satir.EDIT_SEVK_MIKTAR = 0;
          this.$vs.notify({
            title: "Hata",
            text: "Girilen Miktar, Sevk Edilebilir Bakiye Miktardan Büyük Olamaz..!",
            color: "danger",
            position: "top-center",
          });
          return;
        }

        // Aynı satırın iki kez eklenmesini önle
        // Aynı satırın iki kez eklenmesini önle
        let isAlreadySelected = this.selectedRows.some(
          (row) => row.ID === satir.ID
        );

        if (satir.EDIT_SEVK_MIKTAR === 0) {
          // Eğer miktar 0 ise, diziden kaldır
          this.selectedRows = this.selectedRows.filter(
            (row) => row.ARTNO !== satir.ARTNO
          );
          this.rowCount = this.selectedRows.length;

          this.$vs.notify({
            title: "Bilgi",
            text: "Sevk miktarı 0 olduğu için satır listeden kaldırıldı.",
            color: "info",
            position: "top-center",
          });
        } else if (isAlreadySelected) {
          this.$vs.notify({
            title: "Uyarı",
            text: "Bu satır zaten seçilmiş..!",
            color: "warning",
            position: "top-center",
          });
        } else {
          this.selectedRows.push(satir);
          this.rowCount = this.selectedRows.length;
        }
      } else {
        this.$vs.notify({
          title: "Uyarı",
          text: "Sevk Emri Bakiye Miktarı 0 olduğu için işlem yapılamaz.",
          color: "warning",
          position: "top-center",
        });
      }
    },

    async sevkOlustur() {
      var satirlar = this.detaySource.store()._array;
      var sendSatirlar = [];
      for (var i = 0; i < satirlar.length; i++) {
        if (satirlar[i].EDIT_SEVK_MIKTAR > 0) {
          sendSatirlar.push(satirlar[i]);
        }
      }
      var req = [];
      if (sendSatirlar.length > 0) {
        sendSatirlar.forEach((or) => {
          if (this.createSevkEmri.CARI_KOD == "") {
            this.createSevkEmri.CARI_KOD = or.CARI_KOD;
          }
          const reqItem = {
            ACIKKAPALI: "A",
            ARTNO: or.ARTNO,
            STOK00_KOD: or.KOD,
            SF_MIKTAR: or.EDIT_SEVK_MIKTAR,
            TRNUM: "",
          };
          req.push(reqItem);
        });
      } else {
        this.$vs.notify({
          title: "Hata",
          text: "Lütfen sevk emri vermek istediğiniz siparişleri seçiniz..!",
          color: "danger",
          position: "top-center",
        });
        return;
      }
      this.$vs.dialog({
        type: "confirm",
        color: "danger",
        title: `Sevk Emri Oluştur`,
        text: "Seçilen Sipariş Satırlarını Sevk Emrini Vermek İstediğinizden Emin misiniz ?",
        acceptText: "Evet",
        cancelText: "Vazgeç",
        accept: async () => {
          this.$vs.loading();

          var jsonmodel = {
            TARIH: moment(new Date()).format("YYYY/MM/DD"),
            ACIKLAMA: this.createSevkEmri.ACIKLAMA,
            OLUSTURAN: this.olusturanEmail,
            EVRAKNO: "",
            CARI_KOD: this.createSevkEmri.CARI_KOD,
            satirlar: req,
          };
          var jsonconvert = JSON.stringify(jsonmodel);

          var request = {
            FunctionName: "d7kRun",
            MacroName: "D7KSUP007",
            JsonParams: jsonconvert,
            MacroKey: "SevkEmri2Olustur",
          };

          await this.$http
            .post("Com/RunMacroWithAuth", request)
            .then(async (response0) => {
              var response = JSON.parse(response0.data.data);
              if (response.result == true) {
                this.$vs.notify({
                  title: "Başarılı",
                  text: "İşlem Başarılı.",
                  color: "success",
                  position: "top-center",
                });
                this.okutulanlarPopup = false;
                await this.listele();
                await this.temizle();

                this.$vs.loading.close();
              } else {
                this.$vs.loading.close();
                this.$vs.notify({
                  title: "Hata",
                  text:
                    "İşlem Hatalı Lütfen Tekrar Deneyiniz !!" +
                    response.message,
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
                text:
                  "İşlem Hatalı Lütfen Tekrar Deneyiniz !" + response.message,
                color: "danger",
                position: "top-center",
              });
            });
        },
      });
    },

    async listele() {
      this.dataSource = new DataSource({
        store: new ArrayStore({
          data: null,
          key: "ID",
        }),
      });
      await this.temizle();
      this.$vs.loading();
      this.kriterler1 = {
        // metin1: this.sevkStatu == true ? "A" : "K",
        queryKey: "SevkEmriSatirlariniGetir2",
      };
      await this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then(async (response) => {
          if (response.status == 200) {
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
    async temizle() {
      this.selectedRows = [];
      this.rowCount = 0;
      this.detaySource = new DataSource({
        store: new ArrayStore({
          data: null,
          key: "ID",
        }),
      });
    },
  },
};
</script>
