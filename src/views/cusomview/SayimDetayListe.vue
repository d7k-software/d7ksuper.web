<template>
  <div id="sayim-detay-liste-page">
    <div class="vx-row w-full mb-0">
      <div class="vx-col w-full sayim-detay-kriter-col">
        <div class="sayim-detay-kriter-flex">
          <div class="sayim-detay-actions">
            <vx-tooltip text="Sayım Oluştur">
              <vs-button
                icon-pack="feather"
                icon="icon-edit"
                size="small"
                color="primary"
                type="filled"
                class="sayim-detay-action-btn"
                @click="sayimOlusturPopupAc()"
              ></vs-button>
            </vx-tooltip>
            <vx-tooltip :text="sayimStatus ? 'Sayımı Durdur' : 'Sayımı Başlat'">
              <vs-button
                icon-pack="feather"
                :icon="sayimStatus ? 'icon-stop-circle' : 'icon-play-circle'"
                size="small"
                :color="sayimStatus ? 'danger' : 'success'"
                type="filled"
                class="sayim-detay-action-btn"
                @click="sayimStatuDegistir()"
              >
              </vs-button>
            </vx-tooltip>
          </div>
          <div class="sayim-detay-kriter-field">
            <label
              class="kriter-label"
              :class="{ 'kriter-label-error': isKriterLabelError('selectedSayim') }"
              >Sayım</label
            >
            <div class="kriter-input-wrap kriter-select-wrap">
              <vs-select
                autocomplete
                class="w-full kriter-select"
                v-model="selectedSayim"
                width="100%"
                @input="sayimSecildi"
              >
                <vs-select-item
                  v-for="item in sayimlar"
                  :key="item.ID"
                  :value="item.ID"
                  :text="
                    item.ID.trim() +
                    ' - ' +
                    item.AD.trim() +
                    ' (' +
                    (item.Baslamis == 1 ? 'Başlamış 🟢' : 'Başlamamış 🔴') +
                    ')'
                  "
                />
              </vs-select>
              <button
                v-if="hasDepoKriter(selectedSayim)"
                type="button"
                class="kriter-clear-btn"
                title="Temizle"
                @click="clearKriter('selectedSayim')"
              >
                ×
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
    <div class="vx-row w-full mb-0">
      <div class="vx-col w-full">
        <div ref="gridWrapper" class="w-full">
        <DxDataGrid
          :data-source="dataSource"
          width="100%"
          :height="gridHeight"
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
          @toolbar-preparing="onToolbarPreparing"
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
          <DxColumn data-field="SAYAN" caption="Sayan" :allow-editing="false" />

          <DxColumn
            :width="130"
            data-field="EVRAKNO"
            caption="Evrak No"
            :allow-editing="false"
          />
          <DxColumn data-field="DEPO" caption="Depo" :allow-editing="false" />
          <DxColumn
            data-field="KOD"
            caption="Stok Kod"
            :allow-editing="false"
          />
          <DxColumn data-field="AD" caption="Stok Ad" :allow-editing="false" />
          <DxColumn
            data-field="LOTNUMBER"
            caption="Lot No"
            :allow-editing="false"
          />
          <DxColumn
            data-field="ESKI_LOTNUMBER"
            caption="Eski Lot"
            :allow-editing="false"
          />

          <DxColumn
            data-field="SERINO"
            caption="Seri No"
            :allow-editing="false"
          />
          <DxColumn
            data-field="LOCATION1"
            caption="L1"
            :allow-editing="false"
          />
          <DxColumn
            data-field="LOCATION2"
            caption="L2"
            :allow-editing="false"
          />
          <DxColumn
            data-field="LOCATION3"
            caption="L3"
            :allow-editing="false"
          />
          <DxColumn
            data-field="LOCATION4"
            caption="L4"
            :allow-editing="false"
          />
          <DxColumn
            data-field="STOK_MIKTAR"
            caption="Stok Miktar"
            format="#,##0.###"
            data-type="number"
          />
          <DxColumn
            data-field="SF_UNIT"
            caption="Birim"
            :allow-editing="false"
          />

          <DxColumn
            :width="90"
            data-field="SKT_TARIH"
            caption="SKT Tarih"
            :allow-editing="false"
            data-type="date"
          />
          <DxColumn
            :width="90"
            data-field="URT_TARIH"
            caption="URT Tarih"
            :allow-editing="false"
            data-type="date"
          />
          <DxColumn
            caption="İşlem"
            :fixed="true"
            fixedPosition="right"
            cell-template="settingTemplate"
            :width="60"
          />
          <DxColumnFixing :enabled="true" />

          <template #settingTemplate="{ data }">
            <div class="flex flex-wrap" v-if="yetkiBilgisi == 'var'">
              <vx-tooltip text="Sil">
                <vs-button
                  style="margin-left: 5px"
                  radius
                  color="danger"
                  type="filled"
                  icon-pack="feather"
                  icon="icon-trash"
                  @click="
                    () => {
                      popupDelete = true;
                      selectedRow = data.data;
                    }
                  "
                ></vs-button>
              </vx-tooltip>
            </div>
          </template>
        </DxDataGrid>
        </div>
      </div>
    </div>
    <vs-popup
      class="holamundo"
      title="Uyarı"
      height="auto"
      :active.sync="popupDelete"
    >
      <div class="text" style="margin: 5% !important">
        <p style="text-align: center !important">
          <b>Silme İşlemi Yapmak İstediğinize Emin Misiniz?</b>
        </p>
      </div>

      <div class="vx-row" style="margin: 5% !important">
        <div class="vx-col sm:w-1/2 w-full">
          <vs-button
            color="success"
            type="border"
            class="w-full"
            @click="sayimSil()"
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

    <b-modal
      v-model="sayimOlusturPopupVisible"
      title="Sayım Oluştur"
      centered
      hide-footer
      dialog-class="w-40"
    >
      <div>
        <!-- Sayım Kod -->
        <div class="mb-3">
          <div class="field-label">Sayım Kod</div>
          <b-form-input v-model="yeniSayimKod" disabled></b-form-input>
        </div>

        <!-- Sayım Ad -->
        <div class="mb-3">
          <div class="field-label">Sayım Ad</div>
          <b-form-input v-model="yeniSayimAd"></b-form-input>
        </div>

        <!-- Kaydet -->
        <b-button variant="success" class="w-100" @click="sayimOlustur()">
          Kaydet
        </b-button>
      </div>
    </b-modal>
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
import { BTabs, BTab, BModal } from "bootstrap-vue";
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
import {
  setupContentAreaHeight,
  teardownContentAreaHeight,
  updateContentHeight,
} from "../dinamicviewer/dinamicContentHeight";
export default {
  components: {
    DxGroupItem,
    BTabs,
    BTab,
    BModal,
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

      languages: lang,
      barcodeCode: "",
      sayimlar: [],
      selectedSayim: "",
      yetkiBilgisi: "yok",
      yeniSayimKod: "",
      yeniSayimAd: "",
      popupDelete: false,
      selectedRow: [],
      sayimOlusturPopupVisible: false,
      sayimStatus: false,
      gridHeight: 400,
      kriterShowErrors: false,
      kriterInvalidFields: [],
    };
  },
  mounted() {
    this.sayimlariGetir();
    this.silmeYetkisi();
    setupContentAreaHeight(this, "gridWrapper", "gridHeight");
    this.$nextTick(() => this.updateGridHeight());
  },
  beforeDestroy() {
    teardownContentAreaHeight(this);
  },

  methods: {
    updateGridHeight() {
      updateContentHeight(this, "gridWrapper", "gridHeight");
    },
    onToolbarPreparing(e) {
      if (e.toolbarOptions.items.some((item) => item.name === "listeleButton")) {
        return;
      }
      const exportIndex = e.toolbarOptions.items.findIndex(
        (item) => item.name === "exportButton"
      );
      const insertIndex =
        exportIndex >= 0 ? exportIndex : e.toolbarOptions.items.length;
      e.toolbarOptions.items.splice(insertIndex, 0, {
        location: "after",
        locateInMenu: "never",
        widget: "dxButton",
        name: "listeleButton",
        options: {
          text: "Listele",
          hint: "Listele",
          icon: "bulletlist",
          stylingMode: "contained",
          elementAttr: { class: "dinamic-table-listele-button" },
          onClick: () => this.listele(),
        },
      });
    },
    hasDepoKriter(value) {
      return value != null && value !== "";
    },
    clearKriter(field) {
      if (field === "selectedSayim") {
        this.selectedSayim = "";
        this.sayimStatus = false;
      }
    },
    isKriterEmpty(field) {
      if (field === "selectedSayim") {
        return !this.hasDepoKriter(this.selectedSayim);
      }
      return false;
    },
    isKriterLabelError(field) {
      if (!this.kriterShowErrors || !this.kriterInvalidFields.includes(field)) {
        return false;
      }
      return this.isKriterEmpty(field);
    },
    getListeleRequiredKriterler() {
      return ["selectedSayim"];
    },
    validateListeleKriterler() {
      this.kriterShowErrors = true;
      this.kriterInvalidFields = this.getListeleRequiredKriterler().filter(
        (field) => this.isKriterEmpty(field)
      );
      return this.kriterInvalidFields.length === 0;
    },
    closePopup() {
      this.popupDelete = false;
    },
    async listele() {
      if (!this.validateListeleKriterler()) {
        notify("Sayım Boş Olamaz", "error", 1000);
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
        metin1: this.selectedSayim,
        queryKey: "Saym11DetaySonucRaporu",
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
            this.$nextTick(() => this.updateGridHeight());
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
    async sayimlariGetir() {
      this.kriterler1 = {
        queryKey: "Saym11SayimListesi",
      };
      var response = await this.$http.post(
        "v1/Dynamic/GetQueryReplaceData",
        this.kriterler1
      );
      this.sayimlar = JSON.parse(response.data.data.dataJson);
      // console.log(response);
    },
    async sayimSil() {
      this.$vs.loading();
      this.kriterler1 = {
        metin1: this.selectedRow.EVRAKNO,
        metin2: this.selectedRow.TRNUM,
        queryKey: "Saym11DetaySonucRaporuSatirSil",
      };
      await this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then(async (response) => {
          this.$vs.loading.close();
          if (response.status == 200) {
            this.dataSource.store().remove(this.selectedRow.ID);
            this.dataSource.reload();
            this.$nextTick(() => this.updateGridHeight());
            this.popupDelete = false;
            this.$vs.dialog({
              color: "success",
              title: "Başarılı",
              text: "Silme İşlemi Tamamlandı.",
              acceptText: "Kapat",
              accept: null,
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
    async silmeYetkisi() {
      var userData = JSON.parse(localStorage.getItem("UserData"));
      var customerIdCode = userData.companies[0].customerId;

      this.$http
        .get("v1/User/GetComponentSettings?Id=" + customerIdCode)
        .then((cevapYetkisi) => {
          var yetkiKontrol = cevapYetkisi.data.data;
          var yetkili = yetkiKontrol.filter(
            (x) => x.key == "SayimSilmeYetkisi"
          );
          var yetkililer = yetkili[0].value.split("|");
          var say = yetkililer.filter((s) => s == userData.email);
          if (say.length > 0) {
            this.yetkiBilgisi = "var";
          }
        });

      return;
    },
    async sayimOlusturPopupAc() {
      this.$vs.loading();
      this.kriterler1 = {
        queryKey: "SayimSonKodVer",
      };
      await this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then((response) => {
          this.$vs.loading.close();
          if (response.status == 200) {
            this.sayimOlusturPopupVisible = true;
            var newData = JSON.parse(response.data.data.dataJson);
            if (newData.length > 0) {
              this.yeniSayimKod = newData[0].KOD + 1;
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

      this.$vs.loading.close();
    },
    async sayimOlustur() {
      this.$vs.loading();

      if (this.yeniSayimKod == null || this.yeniSayimKod == "") {
        this.$vs.loading.close();

        this.$vs.notify({
          title: "Hata",
          text: "Sayım Kod Boş Olamaz !!",
          color: "danger",
          position: "top-center",
        });
      }

      if (this.yeniSayimAd == null || this.yeniSayimAd == "") {
        this.$vs.loading.close();

        this.$vs.notify({
          title: "Hata",
          text: "Sayım Adı Boş Olamaz !!",
          color: "danger",
          position: "top-center",
        });
      }

      var jsonmodel = {
        EVRAKNO: "!SAYIM1001",
        SATIRLAR: [
          {
            KOD: this.yeniSayimKod,
            AD: this.yeniSayimAd,
            AD_L2: "0",
          },
        ],
      };

      var jsonconvert = JSON.stringify(jsonmodel);
      console.log(jsonconvert);
      var request = {
        FunctionName: "d7kRun",
        MacroName: "D7KSUP007",
        JsonParams: jsonconvert,
        MacroKey: "SayimOlustur",
      };

      await this.$http
        .post("Com/RunMacroWithAuth", request)
        .then(async (response0) => {
          this.$vs.loading.close();
          var response = JSON.parse(response0.data.data);
          console.log(response0);
          if (response.result == true) {
            this.$vs.notify({
              title: "Başarılı",
              text: "İşlem Başarılı",
              color: "success",
              position: "top-center",
            });
          } else {
            this.$vs.loading.close();
            this.$vs.notify({
              title: "Hata",
              text:
                "İşlem Hatalı Lütfen Tekrar Deneyiniz !!" + response.message,
              color: "danger",
              position: "top-center",
              time: 6000,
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
      this.sayimOlusturPopupVisible = false;
      this.yeniSayimKod = "";
      this.yeniSayimAd = "";
      this.sayimlariGetir();
      this.$vs.loading.close();
    },
    sayimSecildi(val) {
      console.log(val);
      const secilenSayim = this.sayimlar.find((x) => x.ID === val);
      console.log(secilenSayim);

      if (!secilenSayim) return;

      if (secilenSayim.Baslamis === 1) {
        this.sayimStatus = true;
      } else {
        this.sayimStatus = false;
      }
    },
    async sayimStatuDegistir() {
      if (this.selectedSayim == null || this.selectedSayim == "") {
        this.$vs.notify({
          title: "Hata",
          text: "Sayım Seçilmemiş",
          color: "red",
          position: "top-center",
        });

        return;
      }
      this.$vs.loading();

      console.log(this.selectedSayim);
      this.kriterler1 = {
        metin1: this.selectedSayim,
        metin2: this.sayimStatus ? "0" : "1",
        queryKey: "SayimDurumDegistir",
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
            this.sayimStatus = false;
            this.selectedSayim = "";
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

      this.sayimlariGetir();
      this.$vs.loading.close();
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
<style>
#sayim-detay-liste-page {
  --kriter-field-height: 36px;
}

#sayim-detay-liste-page .sayim-detay-kriter-col {
  min-width: 0;
}

#sayim-detay-liste-page .sayim-detay-kriter-flex {
  display: flex;
  align-items: flex-end;
  gap: 8px;
  max-width: 640px;
}

#sayim-detay-liste-page .sayim-detay-actions {
  display: flex;
  gap: 4px;
  flex-shrink: 0;
  padding-bottom: 0;
}

#sayim-detay-liste-page .sayim-detay-action-btn {
  width: var(--kriter-field-height) !important;
  height: var(--kriter-field-height) !important;
  min-width: var(--kriter-field-height) !important;
  padding: 0 !important;
}

#sayim-detay-liste-page .sayim-detay-kriter-field {
  flex: 1 1 0;
  min-width: 0;
}

#sayim-detay-liste-page .kriter-label {
  display: block;
  margin: 0 0 2px 0;
  padding: 0;
  line-height: 1.2;
  font-size: 0.85rem;
}

#sayim-detay-liste-page .kriter-label-error {
  color: #ea5455 !important;
}

#sayim-detay-liste-page .kriter-input-wrap {
  position: relative;
  min-height: var(--kriter-field-height);
}

#sayim-detay-liste-page .kriter-select-wrap .con-select {
  width: 100%;
  height: var(--kriter-field-height);
  min-height: var(--kriter-field-height);
  margin-bottom: 0 !important;
}

#sayim-detay-liste-page .kriter-select-wrap .vs-select--input,
#sayim-detay-liste-page .kriter-select-wrap input.vs-select--input {
  height: var(--kriter-field-height) !important;
  min-height: var(--kriter-field-height) !important;
  padding-right: 52px !important;
  font-size: 14px !important;
  box-sizing: border-box;
}

#sayim-detay-liste-page .kriter-input-wrap.kriter-select-wrap .kriter-clear-btn {
  position: absolute;
  right: 28px;
  top: 50%;
  transform: translateY(-50%);
  border: none;
  background: transparent;
  color: #b0b0b0;
  font-size: 12px;
  cursor: pointer;
  z-index: 2;
}

#sayim-detay-liste-page .kriter-input-wrap .kriter-clear-btn:hover {
  color: #ea5455;
}
</style>
