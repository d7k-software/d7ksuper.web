<template>
  <div>
    <div class="vx-row w-full">
      <div class="vx-col w-full lg:w-1/12">
        <vs-input
          class="w-full"
          label="Evrak No"
          style="color: red"
          disabled
          v-model="seciliSevkEmri.EVRAKNO"
        />
      </div>
      <div class="vx-col w-full lg:w-1/12">
        <vs-input
          class="w-full"
          label="Tarih"
          style="color: red"
          disabled
          v-model="seciliSevkEmri.TARIH"
        />
      </div>
      <div class="vx-col w-full lg:w-1/12 mt-6">
        <vs-button
          :disabled="seciliSevkEmri.EVRAKNO == ''"
          class="w-full mt-2"
          color="danger"
          @click="evrakSil()"
          icon-pack="feather"
          icon="icon-trash"
          >Evrak Sil
        </vs-button>
      </div>
      <div class="vx-col w-full lg:w-1/12 mt-6">
        <vs-button
          :disabled="seciliSevkEmri.EVRAKNO == ''"
          class="w-full mt-2"
          color="success"
          @click="kaydet()"
          icon-pack="feather"
          icon="icon-save"
          >Kaydet
        </vs-button>
      </div>
      <div class="vx-col w-full lg:w-2/12 mt-6">
        <vs-button
          :disabled="seciliSevkEmri.EVRAKNO == ''"
          class="w-full mt-2"
          color="warning"
          @click="yeniSatirListele()"
          icon-pack="feather"
          icon="icon-plus"
          >Satır Ekle
        </vs-button>
      </div>
      <div class="vx-col w-full lg:w-3/12"></div>
      <div class="vx-col w-full lg:w-1/12 mt-6">
        <vs-button
          class="w-full"
          color="danger"
          @click="temizle()"
          icon-pack="feather"
          icon="icon-trash"
          >Temizle
        </vs-button>
      </div>
      <div class="vx-col w-full lg:w-2/12 mt-6">
        <vs-button
          class="w-full"
          @click="selectList()"
          icon-pack="feather"
          icon="icon-list"
          >Sevk Emirleri
        </vs-button>
      </div>
    </div>
    <div class="vx-row w-full mt-2">
      <div class="vx-col w-full lg:w-3/12">
        <vs-input
          class="w-full"
          label="Müşteri Adı"
          style="color: red"
          disabled
          v-model="seciliSevkEmri.CARI_AD"
        />
      </div>

      <div class="vx-col w-full lg:w-7/12">
        <vs-input
          class="w-full"
          label="Açıklama"
          style="color: red"
          v-model="seciliSevkEmri.ACIKLAMA"
        />
      </div>
      <div class="vx-col w-full lg:w-2/12">
        <vs-input
          class="w-full"
          label="Oluşturan"
          style="color: red"
          disabled
          v-model="seciliSevkEmri.OLUSTURAN"
        />
      </div>
    </div>
    <div class="vx-row w-full mt-6">
      <div class="vx-col w-full">
        <DxDataGrid
          :data-source="dataSourceRows"
          height="67vh"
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
          @row-updated="editMiktar"
        >
          <DxPaging :enabled="false" />
          <DxFilterRow :visible="true" />
          <DxColumnFixing :enabled="false" />
          <DxGroupPanel :visible="false" />
          <DxHeaderFilter :visible="true" />
          <DxGrouping :auto-expand-all="false" />

          <DxEditing
            :allow-updating="true"
            :allow-adding="false"
            :allow-deleting="false"
            mode="cell"
          />
          <DxColumn
            :width="180"
            data-field="KOD"
            caption="Kod"
            :allow-editing="false"
          />
          <DxColumn data-field="AD" caption="Ad" :allow-editing="false" />
          <DxColumn
            :width="140"
            data-field="SF_MIKTAR"
            caption="Miktar"
            alignment="right"
            format="#,##0.###"
            dataType="number"
            :allow-editing="false"
            cssClass="ColumnsAutomatic2"
          />
          <DxColumn
            :width="140"
            data-field="EDIT_MIKTAR"
            caption="Yeni Miktar"
            alignment="right"
            format="#,##0.###"
            dataType="number"
            :allow-editing="true"
            cssClass="ColumnsAutomatic"
          />
          <DxColumn
            :width="180"
            data-field="BIRIM"
            caption="Birim"
            :allow-editing="false"
          />

          <DxColumn
            width="120px"
            caption="işlemler"
            :allow-editing="false"
            cell-template="islem"
            fixedPosition="right"
          />

          <template #islem="{ data }">
            <div class="vx-row">
              <div class="vx-col w-full lg:w-6/12"></div>
              <div class="vx-col w-full lg:w-6/12">
                <vx-tooltip text="Satır Sil">
                  <vs-button
                    radius
                    size="small"
                    color="danger"
                    type="filled"
                    icon-pack="feather"
                    icon="icon-trash"
                    @click="satirSil(data.data)"
                  ></vs-button>
                </vx-tooltip>
              </div>
            </div>
          </template>
        </DxDataGrid>
      </div>
    </div>

    <vs-popup
      fullscreen
      class="holamundo"
      title="Sevk Emirleri"
      :active.sync="sevkPopup"
      style="z-index: 9 !important"
    >
      <div class="vx-row w-full mt-6">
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
            z-index="20 !important"
          >
            <DxPaging :page-size="20" />
            <DxPager
              :visible="true"
              :allowed-page-sizes="pageSizes"
              display-mode="full"
              :show-page-size-selector="true"
              :show-info="true"
              :show-navigation-buttons="true"
            />
            <DxFilterRow :visible="true" />
            <DxColumnFixing :enabled="false" />
            <DxGroupPanel :visible="false" />
            <DxHeaderFilter :visible="true" />
            <DxGrouping :auto-expand-all="false" />

            <DxEditing :allow-adding="false" mode="widget" />

            <DxColumn
              data-field="EVRAKNO"
              caption="Evrak No"
              :allow-editing="false"
            />
            <DxColumn
              data-field="TARIH"
              caption="Tarih"
              :allow-editing="false"
            />
            <DxColumn
              data-field="CARI_KOD"
              caption="Müşteri Kod"
              :allow-editing="false"
            />
            <DxColumn
              data-field="CARI_AD"
              caption="Müşteri Ad"
              :allow-editing="false"
            />
            <DxColumn
              data-field="ACIKLAMA"
              caption="Açıklama"
              :allow-editing="false"
            />
            <DxColumn
              data-field="OLUSTURAN"
              caption="Oluşturan"
              :allow-editing="false"
            />

            <DxColumn
              width="120px"
              caption="işlemler"
              :allow-editing="false"
              cell-template="islem"
              fixedPosition="right"
            />

            <template #islem="{ data }">
              <div class="vx-row">
                <div class="vx-col w-full lg:w-6/12"></div>
                <div class="vx-col w-full lg:w-6/12">
                  <vx-tooltip text="Evrak Aç">
                    <vs-button
                      radius
                      size="small"
                      color="success"
                      type="filled"
                      icon-pack="feather"
                      icon="icon-send"
                      @click="selectedSevk(data.data)"
                    ></vs-button>
                  </vx-tooltip>
                </div>
              </div>
            </template>
          </DxDataGrid>
        </div>
      </div>
    </vs-popup>
    <vs-popup
      fullscreen
      class="holamundo"
      title="Eklenebilecek Siparişler"
      :active.sync="eklePopup"
      style="z-index: 9 !important"
    >
      <div class="vx-row w-full mt-6">
        <div class="vx-col w-full lg:w-9/12"></div>
        <div class="vx-col w-full lg:w-3/12">
          <vs-button
            class="w-full"
            color="danger"
            @click="satirEkle()"
            icon-pack="feather"
            icon="icon-plus"
            >Seçili Satırları Ekle
          </vs-button>
        </div>
      </div>
      <div class="vx-row w-full mt-6">
        <div class="vx-col w-full">
          <DxDataGrid
            :data-source="dataSourceAdd"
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
            @row-updated="rowAdd"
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
    </vs-popup>
  </div>
</template>

<script>
import DxDateBox from "devextreme-vue/date-box";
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
  DxPopup,
} from "devextreme-vue/data-grid";
import moment from "moment";
import notify from "devextreme/ui/notify";
import DataSource from "devextreme/data/data_source";
import ArrayStore from "devextreme/data/array_store";
import vSelect from "vue-select";
export default {
  components: {
    DxDateBox,
    DxPopup,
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
  },
  data() {
    return {
      pageSizes: [20, 40, 100, 200],
      dataSource: new DataSource({
        store: new ArrayStore({
          data: null,
          key: "ID",
        }),
      }),
      dataSourceRows: new DataSource({
        store: new ArrayStore({
          data: null,
          key: "ID",
        }),
      }),
      dataSourceAdd: new DataSource({
        store: new ArrayStore({
          data: null,
          key: "ID",
        }),
      }),
      eklePopup: false,
      //
      sevkPopup: false,
      seciliSevkEmri: {
        ACIKLAMA: "",
        EVRAKNO: "",
        OLUSTURAN: "",
        TARIH: "",
        CARI_KOD: "",
        CARI_AD: "",
      },
    };
  },
  created() {
    //this.selectList();
  },
  methods: {
    async satirEkle() {
      var satirlar = this.dataSourceAdd.store()._array;

      // yeni sevk edilecek satırlar...
      const newRows = satirlar.filter((row) => row.EDIT_SEVK_MIKTAR > 0);
      if (newRows == null) {
        this.$vs.notify({
          title: "Uyarı",
          text: "Sevk Emri Verilecek Satır Bulunamadı..!",
          color: "warning",
          position: "top-center",
        });
        this.eklePopup = false;
        return;
      }
      if (newRows.length == 0) {
        this.$vs.notify({
          title: "Uyarı",
          text: "Sevk Emri Verilecek Satır Bulunamadı..!",
          color: "warning",
          position: "top-center",
        });
        this.eklePopup = false;
        return;
      } else {
        // bunlar hali hazırdaki sevk emri satırları
        var sendSatirlar = this.dataSourceRows.store()._array;
        var req = [];

        sendSatirlar.forEach((or) => {
          const reqItem = {
            ACIKKAPALI: or.ACIKKAPALI,
            ARTNO: or.ARTNO,
            STOK00_KOD: or.KOD,
            SF_MIKTAR: or.SF_MIKTAR,
            TRNUM: or.TRNUM,
          };
          req.push(reqItem);
        });
        newRows.forEach((or) => {
          const reqItem = {
            ACIKKAPALI: "A",
            ARTNO: or.ARTNO,
            STOK00_KOD: or.KOD,
            SF_MIKTAR: or.EDIT_SEVK_MIKTAR,
            TRNUM: "",
          };
          req.push(reqItem);
        });
        if (req.length == 0) {
          this.$vs.notify({
            title: "Hata",
            text: "Sevk Emri Boş Kaydedilemez..!",
            color: "danger",
            position: "top-center",
          });
          return;
        }
        var jsonmodel = {
          TARIH: this.seciliSevkEmri.TARIH,
          ACIKLAMA: this.seciliSevkEmri.ACIKLAMA,
          EVRAKNO: this.seciliSevkEmri.EVRAKNO,
          OLUSTURAN: this.seciliSevkEmri.OLUSTURAN,
          CARI_KOD: this.seciliSevkEmri.CARI_KOD,
          satirlar: req,
        };
        var jsonconvert = JSON.stringify(jsonmodel);

        this.$vs.dialog({
          type: "confirm",
          color: "danger",
          title: `Sevk Emri`,
          text: "Miktar girilen siparişlere sevk vermek istediğinize emin misiniz ?",
          acceptText: "Evet",
          cancelText: "Vazgeç",
          accept: async () => {
            this.$vs.loading();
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
                  this.eklePopup = false;

                  this.$vs.notify({
                    title: "Başarılı",
                    text: "İşlem başarılı. Seçili satırlar sevk emrine eklendi.",
                    color: "success",
                    position: "top-center",
                  });

                  await this.selectedSevk(this.seciliSevkEmri);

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
      }
    },
    async rowAdd(e) {
      var satir = e.data;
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
      }
    },
    async yeniSatirListele() {
      this.dataSourceAdd = new DataSource({
        store: new ArrayStore({
          data: null,
          key: "ID",
        }),
      });
      this.$vs.loading();
      this.kriterler1 = {
        metin1: this.seciliSevkEmri.CARI_KOD,
        queryKey: "SevkEmriSatirlariniMusteriBazliGetir",
      };
      await this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then((response) => {
          if (response.status == 200) {
            var satirlar = JSON.parse(response.data.data.dataJson);
            satirlar.forEach((or) => {
              this.dataSourceAdd
                .store()
                .insert(or)
                .then(() => this.dataSourceAdd.reload());
            });
            this.eklePopup = true;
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
    //
    async editMiktar(e) {
      var satir = e.data;
      if (satir.EDIT_MIKTAR > satir.SF_MIKTAR) {
        satir.EDIT_MIKTAR = satir.SF_MIKTAR;
        notify("Yeni miktar verilmiş sevk miktarını aşamaz..!", "error", 2000);
        return;
      }
    },
    async kaydet() {
      var sendSatirlar = this.dataSourceRows.store()._array;
      var req = [];
      if (sendSatirlar.length == 0) {
        this.$vs.notify({
          title: "Hata",
          text: "Sevk Emri Boş Kaydedilemez..!",
          color: "danger",
          position: "top-center",
        });
        return;
      }
      this.$vs.loading();
      sendSatirlar.forEach((or) => {
        const reqItem = {
          ACIKKAPALI: "A",
          ARTNO: or.ARTNO,
          STOK00_KOD: or.KOD,
          SF_MIKTAR: or.EDIT_MIKTAR,
          TRNUM: or.TRNUM,
        };
        req.push(reqItem);
      });

      var jsonmodel = {
        TARIH: this.seciliSevkEmri.TARIH,
        ACIKLAMA: this.seciliSevkEmri.ACIKLAMA,
        EVRAKNO: this.seciliSevkEmri.EVRAKNO,
        OLUSTURAN: this.seciliSevkEmri.OLUSTURAN,
        CARI_KOD: this.seciliSevkEmri.CARI_KOD,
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
            await this.selectedSevk(this.seciliSevkEmri);
            this.$vs.loading.close();
          } else {
            this.$vs.loading.close();
            this.$vs.notify({
              title: "Hata",
              text:
                "İşlem Hatalı Lütfen Tekrar Deneyiniz !!" + response.message,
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
    },
    async evrakSil() {
      this.$vs.dialog({
        type: "confirm",
        color: "danger",
        title: `Evrak Sil`,
        text: "Silmek istediğinizden eminmisiniz.",
        acceptText: "Sil",
        cancelText: "Vazgeç",
        accept: async () => {
          var JsonParams = {
            ModulName: "ZU_SEVK00",
            DocNo: this.seciliSevkEmri.EVRAKNO,
          };
          var jsonconvert = JSON.stringify(JsonParams);
          var request = {
            FunctionName: "d7kRun",
            MacroName: "D7KSUP007",
            JsonParams: jsonconvert,
            MacroKey: "EvrakSil",
          };
          this.$vs.loading();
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
                this.$vs.loading.close();
                await this.temizle();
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
    async satirSil(satir) {
      this.$vs.dialog({
        type: "confirm",
        color: "danger",
        title: `Sevk Satırını`,
        text: "Satırı Silmek İstediğinizden Emin misiniz ?",
        acceptText: "Evet",
        cancelText: "Vazgeç",
        accept: async () => {
          this.dataSourceRows
            .store()
            .remove(satir.ID)
            .then(() => this.dataSourceRows.reload());
        },
      });
    },
    async selectedSevk(satir) {
      this.dataSourceRows = new DataSource({
        store: new ArrayStore({
          data: null,
          key: "ID",
        }),
      });

      this.kriterler1 = {
        metin1: satir.EVRAKNO,
        queryKey: "OlusturulmusSevkEmirleriniSatirlariniGetir2",
      };
      await this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then((response) => {
          if (response.status == 200) {
            var satirlar = JSON.parse(response.data.data.dataJson);
            this.seciliSevkEmri = {
              ACIKLAMA: satir.ACIKLAMA,
              EVRAKNO: satir.EVRAKNO,
              OLUSTURAN: satir.OLUSTURAN,
              TARIH: satir.TARIH,
              CARI_AD: satir.CARI_AD,
              CARI_KOD: satir.CARI_KOD,
            };

            satirlar.forEach((or) => {
              this.dataSourceRows
                .store()
                .insert(or)
                .then(() => this.dataSourceRows.reload());
            });
            this.sevkPopup = false;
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
    async selectList() {
      this.dataSource = new DataSource({
        store: new ArrayStore({
          data: null,
          key: "ID",
        }),
      });
      this.$vs.loading();
      this.kriterler1 = {
        queryKey: "OlusturulmusSevkEmirleriniGetir2",
      };
      await this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then((response) => {
          if (response.status == 200) {
            var satirlar = JSON.parse(response.data.data.dataJson);
            satirlar.forEach((or) => {
              this.dataSource
                .store()
                .insert(or)
                .then(() => this.dataSource.reload());
            });
            this.$vs.loading.close();
            this.sevkPopup = true;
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
    temizle() {
      this.seciliSevkEmri = {
        ACIKLAMA: "",
        EVRAKNO: "",
        OLUSTURAN: "",
        TARIH: "",
        CARI_AD: "",
        CARI_KOD: "",
      };
      this.dataSource = new DataSource({
        store: new ArrayStore({
          data: null,
          key: "ID",
        }),
      });
      this.dataSourceRows = new DataSource({
        store: new ArrayStore({
          data: null,
          key: "ID",
        }),
      });
    },
  },
};
</script>

<style>
.ColumnsAutomatic {
  background-color: #f8f8ff;
}
.ColumnsAutomatic2 {
  background-color: #fff8f8;
}
</style>
