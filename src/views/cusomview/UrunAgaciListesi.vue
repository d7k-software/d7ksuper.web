<template>
  <div id="urun-agaci-listesi-page">
    <div class="vx-row mb-0">
      <div class="vx-col w-full">
        <div ref="gridWrapper" class="w-full">
        <DxDataGrid
          :data-source="dataSource"
          :show-row-lines="true"
          :show-borders="true"
          :column-auto-width="true"
          :word-wrap-enabled="true"
          :row-alternation-enabled="true"
          :allow-column-reordering="true"
          :allow-column-resizing="true"
          :remote-operations="false"
          :columns="columns"
          :height="gridHeight"
          @selection-changed="onSelectionChanged"
          @row-updated="editRecord"
          @context-menu-preparing="onContextMenuPreparing"
          @toolbar-preparing="onToolbarPreparing"
          ref="dataGrid"
        >
          <DxSelection mode="multiple" :fixed="true" fixedPosition="right" />
          <DxPager
            :show-page-size-selector="true"
            :allowed-page-sizes="pageSizes"
            :show-info="true"
          />
          <DxStateStoring
            :enabled="true"
            type="custom"
            storage-key="storage"
            :customSave="saveLayout"
          />
          <DxExport :enabled="true" :allow-export-selected-data="true" />
          <DxPaging :enabled="true" />
          <DxColumnFixing :enabled="true" />
          <DxColumnChooser :enabled="true" />
          <DxHeaderFilter :visible="true" />
          <DxFilterRow :visible="true" />
          <DxFilterPanel :visible="true" />
          <DxEditing
            :allow-updating="true"
            :allow-adding="false"
            mode="cell"
            :allow-deleting="false"
            :use-icons="true"
          />
          <DxGroupPanel :visible="true" />
          <DxGrouping :auto-expand-all="false" />

          <template #islem="{ data }">
            <div class="vx-row" style="margin: auto; width: 120px; float: left">
              <div class="vx-col w-full lg:w-6/12">
                <vx-tooltip
                  text="Ürün Bilgileri"
                  style="margin-left: 5px; margin-right: 5px"
                >
                  <vs-button
                    radius
                    size="small"
                    color="warning"
                    @click="evrakiAc(data)"
                    type="filled"
                    icon-pack="feather"
                    icon="icon-arrow-up"
                  ></vs-button>
                </vx-tooltip>
              </div>
              <div class="vx-col w-full lg:w-6/12">
                <vx-tooltip
                  text="Ürün Sil"
                  style="margin-right: 5px"
                  v-if="guncellemeyetkiBilgisi == 'var'"
                >
                  <vs-button
                    radius
                    size="small"
                    color="danger"
                    @click="satirSil(data)"
                    type="filled"
                    icon-pack="feather"
                    icon="icon-trash"
                  ></vs-button>
                </vx-tooltip>
              </div>
            </div>
          </template>
        </DxDataGrid>
        </div>
      </div>
    </div>
    <vs-popup
      class="holamundo"
      title="Hammadde Seçme Ekranı"
      :active.sync="popupAdd"
    >
      <div class="vx-row mt-1 mb-5" style="height: 300px">
        <div class="vx-col w-full lg:w-9/12">
          <label>Hammadde Seçimi</label>
          <v-select
            :filterable="false"
            :options="hammaddeler"
            v-model="secilenHammadde"
            :getOptionLabel="(hammaddeler) => hammaddeler.AD"
            @search="urunonSearch"
          >
            <template slot="no-options">Ürün ara..</template>
            <template slot="option" slot-scope="option">
              <div class="d-center">
                {{ option["KOD"] }} - {{ option["AD"] }}
              </div>
            </template>
            <template slot="selected-option" slot-scope="option">
              <div class="selected d-center">
                {{ option["KOD"] }} - {{ option["AD"] }}
              </div>
            </template>
          </v-select>
        </div>
        <div class="vx-col w-full lg:w-3/12">
          <label>Miktar</label>
          <vs-input
            v-model="hammaddeMiktari"
            type="number"
            class="w-full"
          ></vs-input>
        </div>
      </div>

      <div class="vx-row mt-3">
        <div class="vx-col lg:w-8/12"></div>
        <div class="vx-col lg:w-4/12">
          <vs-button
            color="success"
            icon-pack="feather"
            class="w-full"
            @click="hammaddeDegistirSend()"
            >Seçili Hammaddeleri Değiştir</vs-button
          >
        </div>
      </div>
    </vs-popup>
    <vs-popup
      class="holamundo"
      title="Tezgah Seçme Ekranı"
      :active.sync="popup2Add"
    >
      <div class="vx-row mt-1 mb-5">
        <div class="vx-col w-full">
          <label>Tezgah Seçiniz</label>
          <v-select
            label="AD"
            id="1"
            :filterable="false"
            :options="tezgahlar"
            v-model="secilenTezgah"
            :getOptionLabel="(tezgahlar) => tezgahlar.AD"
            @search="tezgahonSearch"
          >
            <template slot="no-options">Tezgah ara..</template>
            <template slot="option" slot-scope="option">
              <div class="d-center">
                <b>{{ option["KOD"] }}</b>
                - {{ option["AD"] }}
              </div>
            </template>
            <template slot="selected-option" slot-scope="option">
              <div class="selected d-center">
                <b>{{ option["KOD"] }}</b>
                - {{ option["AD"] }}
              </div>
            </template>
          </v-select>
        </div>
      </div>
      <div class="vx-row mt-2 mb-5">
        <div class="vx-col w-full">
          <label>Operasyon Seçiniz</label>
          <v-select
            label="AD"
            id="2"
            :filterable="false"
            :options="operasyonlar"
            v-model="secilenOperasyon"
            :getOptionLabel="(operasyonlar) => operasyonlar.AD"
            @search="operasyononSearch"
          >
            <template slot="no-options">Operasyon ara..</template>
            <template slot="option" slot-scope="option">
              <div class="d-center">
                <b>{{ option["KOD"] }}</b>
                - {{ option["AD"] }}
              </div>
            </template>
            <template slot="selected-option" slot-scope="option">
              <div class="selected d-center">
                <b>{{ option["KOD"] }}</b>
                - {{ option["AD"] }}
              </div>
            </template>
          </v-select>
        </div>
      </div>
      <div class="vx-row full" style="height: 300px">
        <div class="vx-col w-full lg:w-3/12">
          <label>Süre (Saat)</label>
          <vs-input
            v-model="operasyonSaat"
            type="number"
            class="w-full"
          ></vs-input>
        </div>
      </div>
      <div class="vx-row full">
        <div class="vx-col lg:w-5/12"></div>
        <div class="vx-col lg:w-7/12">
          <vs-button
            color="success"
            style="margin-bottom: 10px"
            icon-pack="feather"
            class="lg:w-full"
            @click="tezgahOperasyonDegistirSend()"
            >Seçili Operasyon ve Tezgah Değiştir</vs-button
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
  DxStateStoring,
  DxSelection,
} from "devextreme-vue/data-grid";
import "vue-form-wizard/dist/vue-form-wizard.min.css";
import "flatpickr/dist/flatpickr.css";
import "vue2-datepicker/index.css";
import DataSource from "devextreme/data/data_source";
import ArrayStore from "devextreme/data/array_store";
import vSelect from "vue-select";
import notify from "devextreme/ui/notify";
import contextMenu from "../ui-elements/MixingMenu";
import {
  setupContentAreaHeight,
  teardownContentAreaHeight,
  updateContentHeight,
} from "../dinamicviewer/dinamicContentHeight";
var emitter = require("tiny-emitter/instance");
export default {
  props: ["url", "comp"],
  mixins: [contextMenu],
  components: {
    vSelect,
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
    DxStateStoring,
    DxSelection,
  },
  data() {
    return {
      pageSizes: [50, 100, 200, 500],

      dataSource: new DataSource({
        store: new ArrayStore({
          data: null,
          key: "ID",
        }),
      }),
      BOMU01ET: {
        EVRAKNO: "",
        MAMULCODE: "" /* ÜRÜN KODU OLARAK ANLIYORUM */,
        SAD: "",
        ACIKLAMA: "",
        MAMULMIKTAR: "",
        AKTIF_PASIF: "",
        BOMREC_INPUTTYPE: "",
        BOMREC_KAYNAKCODE: "",
        AD: "",
        BOMREC_OPERASYON: "",
        IMLAD: "",
        BOMREC_KAYNAK0: "",
        IUNIT: "",
      },
      kriterler1: {},
      oncekievrakno: "",
      selectedRowsHammadde: [],
      selectedRowsOperasyon: [],
      hammaddeler: [],
      rowCountOperasyon: 0,
      rowCountHammadde: 0,
      hammaddeMiktari: 0,
      operasyonSaat: 0,
      secilenHammadde: null,
      popupAdd: false,
      popup2Add: false,
      tezgahlar: [],
      secilenTezgah: null,
      operasyonlar: [],
      secilenOperasyon: null,
      guncellemeyetkiBilgisi: "yok",
      gridHeight: 400,
      columns: [
        {
          visibleIndex: 0,
          caption: "ID",
          dataField: "ID",
          dataType: "string",
          visible: false,
        },
        {
          visibleIndex: 1,
          caption: "Evrak No",
          dataField: "EVRAKNO",
          dataType: "string",
          visible: true,
          allowEditing: false,
          alignment: "left",
        },
        {
          visibleIndex: 2,
          caption: "Ürün Kodu",
          dataField: "MAMULCODE",
          dataType: "string",
          visible: true,
          allowEditing: false,
          alignment: "left",
        },
        {
          visibleIndex: 3,
          caption: "Ürün Adı",
          dataField: "SAD",
          dataType: "string",
          visible: true,
          allowEditing: false,
          alignment: "left",
        },
        {
          visibleIndex: 4,
          caption: "Açıklama",
          dataField: "ACIKLAMA",
          dataType: "string",
          visible: true,
          allowEditing: false,
          alignment: "left",
        },
        {
          visibleIndex: 5,
          caption: "Mamul Miktar",
          dataField: "MAMULMIKTAR",
          dataType: "string",
          visible: true,
          allowEditing: false,
          alignment: "left",
        },
        {
          visibleIndex: 6,
          caption: "Aktif/Pasif",
          dataField: "AKTIF_PASIF",
          dataType: "string",
          visible: true,
          allowEditing: false,
          alignment: "left",
        },
        {
          visibleIndex: 7,
          caption: "Hammadde/ Operasyon",
          dataField: "BOMREC_INPUTTYPE",
          dataType: "string",
          visible: true,
          allowEditing: false,
          alignment: "left",
        },
        {
          visibleIndex: 8,
          caption: "Hammadde/ Tezgah Kodu",
          dataField: "BOMREC_KAYNAKCODE",
          dataType: "string",
          visible: true,
          allowEditing: false,
          alignment: "left",
        },
        {
          visibleIndex: 9,
          caption: "Kaynak Adı",
          dataField: "AD",
          dataType: "string",
          visible: true,
          allowEditing: false,
          alignment: "left",
        },
        {
          visibleIndex: 10,
          caption: "Operasyon Kodu",
          dataField: "BOMREC_OPERASYON",
          dataType: "string",
          visible: true,
          allowEditing: false,
          alignment: "left",
          width: "110px",
        },
        {
          visibleIndex: 11,
          caption: "Operasyon Adı",
          dataField: "IMLAD",
          dataType: "string",
          visible: true,
          allowEditing: false,
          alignment: "left",
        },
        {
          visibleIndex: 12,
          caption: "Hammadde Miktarı/ Zaman",
          dataField: "BOMREC_KAYNAK0",
          dataType: "string",
          visible: true,
          allowEditing: true,
          format: "#,##0.###",
          width: "130px",
          alignment: "right",
        },
        {
          visibleIndex: 13,
          caption: "Birim",
          dataField: "IUNIT",
          visible: true,
          allowEditing: false,
          alignment: "right",
        },
        {
          visibleIndex: 14,
          width: "120px",
          caption: "İşlemler",
          allowEditing: false,
          cellTemplate: "islem",
          fixedPosition: "right",
          fixed: "true",
        },
      ],
    };
  },

  methods: {
    updateGridHeight() {
      updateContentHeight(this, "gridWrapper", "gridHeight");
    },
    onToolbarPreparing(e) {
      if (
        e.toolbarOptions.items.some(
          (item) =>
            item.name === "listeleButton" ||
            item.name === "urunAgaciListesiActions"
        )
      ) {
        return;
      }

      const exportIndex = e.toolbarOptions.items.findIndex(
        (item) => item.name === "exportButton"
      );
      const insertIndex =
        exportIndex >= 0 ? exportIndex : e.toolbarOptions.items.length;

      const actionsItem = {
        location: "after",
        locateInMenu: "never",
        sortIndex: 24,
        name: "urunAgaciListesiActions",
        template: (_, __, container) => {
          this.renderToolbarActions(container);
        },
      };

      const listeleItem = {
        location: "after",
        locateInMenu: "never",
        sortIndex: 25,
        widget: "dxButton",
        name: "listeleButton",
        options: {
          text: "Listele",
          hint: "Listele",
          icon: "bulletlist",
          stylingMode: "contained",
          type: "normal",
          elementAttr: {
            class: "dinamic-table-listele-button",
          },
          onClick: () => this.listele(),
        },
      };

      e.toolbarOptions.items.splice(insertIndex, 0, actionsItem, listeleItem);
    },
    renderToolbarActions(container) {
      container.innerHTML = "";
      this._toolbarActionsContainer = container;

      const wrap = document.createElement("div");
      wrap.className = "urun-agaci-listesi-toolbar-actions";

      if (this.guncellemeyetkiBilgisi === "var") {
        wrap.appendChild(
          this.createToolbarActionButton(
            `Seçilen Hammaddeleri Değiştir - ${this.rowCountHammadde}`,
            "urun-agaci-listesi-toolbar-btn urun-agaci-listesi-toolbar-btn--warning",
            () => this.hammaddeDegistir()
          )
        );
        wrap.appendChild(
          this.createToolbarActionButton(
            `Seçilen Operasyonları Değiştir - ${this.rowCountOperasyon}`,
            "urun-agaci-listesi-toolbar-btn urun-agaci-listesi-toolbar-btn--danger",
            () => this.tezgahOperasyonDegistir()
          )
        );
        wrap.appendChild(
          this.createToolbarActionButton(
            "Seçilenleri Temizle",
            "urun-agaci-listesi-toolbar-btn urun-agaci-listesi-toolbar-btn--success",
            () => this.clearSelection()
          )
        );
      }

      container.appendChild(wrap);
    },
    createToolbarActionButton(text, className, onClick) {
      const button = document.createElement("button");
      button.type = "button";
      button.className = className;
      button.textContent = text;
      button.addEventListener("click", onClick);
      return button;
    },
    syncToolbarActions() {
      if (this._toolbarActionsContainer) {
        this.renderToolbarActions(this._toolbarActionsContainer);
      }
    },
    async tezgahOperasyonDegistirSend() {
      if (
        this.operasyonSaat == 0 ||
        this.operasyonSaat == null ||
        this.operasyonSaat == ""
      ) {
        notify("Süre Boş Olamaz...!", "error", 2000);
        return;
      }
      if (this.secilenTezgah == null || this.secilenTezgah == "") {
        notify("Tezgah Seçimi Boş Olamaz...!", "error", 2000);
        return;
      }
      if (this.secilenOperasyon == null || this.secilenOperasyon == "") {
        notify("Operasyon Seçimi Boş Olamaz...!", "error", 2000);
        return;
      }
      var satirlar = this.selectedRowsOperasyon;

      for (var i = 0; i < satirlar.length; i++) {
        this.kriterler1 = {
          metin1: this.operasyonSaat,
          metin2: this.secilenTezgah.KOD.trim(),
          metin3: this.secilenOperasyon.KOD.trim(),
          metin4: satirlar[i].EVRAKNO.trim(),
          metin5: satirlar[i].TRNUM.trim(),
          queryKey: "Bomu01TTezgahOperasyonGuncelle",
        };

        await this.$http
          .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
          .then((response) => {
            if (response.status == 200) {
              satirlar[i].BOMREC_KAYNAK0 = this.operasyonSaat;
              satirlar[i].IMLAD = this.secilenOperasyon.AD;
              satirlar[i].BOMREC_OPERASYON = this.secilenOperasyon.KOD;
              satirlar[i].BOMREC_KAYNAKCODE = this.secilenTezgah.KOD;
              satirlar[i].AD = this.secilenTezgah.AD;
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
      }
      this.$vs.notify({
        color: "success",
        title: "Başarılı",
        text: "Toplu Operasyon ve Tezgah Değişikliği Başarılı",
      });
      this.$vs.loading.close();
      this.popup2Add = false;
      this.clearSelection();
    },
    async tezgahOperasyonDegistir() {
      if (
        this.selectedRowsOperasyon != null &&
        this.selectedRowsOperasyon.length > 0
      ) {
        this.operasyonSaat = 0;
        this.popup2Add = true;
        this.secilenTezgah = null;
        this.secilenOperasyon = null;
      } else {
        notify("Seçili Tezgah bulunamadı.!", "error", 2000);
        return;
      }
    },
    clearSelection() {
      this.$refs.dataGrid.instance.clearSelection();
      this.selectedRowsHammadde = [];
      this.selectedRowsOperasyon = [];
      this.rowCountHammadde = this.selectedRowsHammadde.length;
      this.rowCountOperasyon = this.selectedRowsOperasyon.length;
      this.syncToolbarActions();
    },
    // burada sepet mantıgı kullanıcam
    async onSelectionChanged(e) {
      var satirlar = e.selectedRowsData;
      this.selectedRowsHammadde = [];
      this.selectedRowsOperasyon = [];
      for (var i = 0; i < satirlar.length; i++) {
        if (satirlar[i].BOMREC_INPUTTYPE.trim() == "H") {
          this.selectedRowsHammadde.push(satirlar[i]);
        }
        if (satirlar[i].BOMREC_INPUTTYPE.trim() == "I") {
          this.selectedRowsOperasyon.push(satirlar[i]);
        }
      }

      this.rowCountHammadde = this.selectedRowsHammadde.length;
      this.rowCountOperasyon = this.selectedRowsOperasyon.length;
      this.syncToolbarActions();
    },
    async hammaddeDegistirSend() {
      if (
        this.hammaddeMiktari == 0 ||
        this.hammaddeMiktari == null ||
        this.hammaddeMiktari == ""
      ) {
        notify("Miktar Boş Olamaz...!", "error", 2000);
        return;
      }
      if (this.secilenHammadde == null || this.secilenHammadde == "") {
        notify("Hammadde Seçimi Boş Olamaz...!", "error", 2000);
        return;
      }
      for (var i = 0; i < this.selectedRowsHammadde.length; i++) {
        this.kriterler1 = {
          metin1: this.hammaddeMiktari,
          metin2: this.secilenHammadde.KOD.trim(),
          metin3: this.selectedRowsHammadde[i].EVRAKNO.trim(),
          metin4: this.selectedRowsHammadde[i].TRNUM.trim(),
          queryKey: "Bomu01THammaddeGuncelle",
        };
        await this.$http
          .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
          .then((response) => {
            if (response.status == 200) {
              this.selectedRowsHammadde[i].BOMREC_KAYNAKCODE =
                this.secilenHammadde.KOD;
              this.selectedRowsHammadde[i].AD = this.secilenHammadde.AD;
              this.selectedRowsHammadde[i].BOMREC_KAYNAK0 =
                this.hammaddeMiktari;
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
      }
      this.$vs.notify({
        color: "success",
        title: "Başarılı",
        text: "Toplu Hammadde Değişikliği Başarılı",
      });
      this.$vs.loading.close();
      this.popupAdd = false;
      this.clearSelection();
    },
    async hammaddeDegistir() {
      if (
        this.selectedRowsHammadde != null &&
        this.selectedRowsHammadde.length > 0
      ) {
        this.hammaddeMiktari = 0;
        this.popupAdd = true;
        this.secilenHammadde = null;
      } else {
        notify("Seçili hammadde bulunamadı.!", "error", 2000);
        return;
      }
    },
    async satirSil(data) {
      var satir = data.data;
      this.$vs.dialog({
        type: "confirm",
        color: "danger",
        title: `Silme`,
        text: "Silmek istediğinizden eminmisiniz.",
        acceptText: "Sil",
        cancelText: "Vazgeç",
        accept: async () => {
          this.$vs.loading();
          this.kriterler1 = {
            metin1: satir.EVRAKNO.trim(),
            metin2: satir.TRNUM.trim(),
            queryKey: "Bomu01TSatirSil",
          };
          await this.$http
            .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
            .then(async (response) => {
              if (response.status == 200) {
                this.$vs.notify({
                  color: "success",
                  title: "Başarılı",
                  text: "Silme İşlemi Başarılı",
                });
                this.$vs.loading.close();
                this.dataSource.store().remove(satir.ID);
                this.dataSource.reload();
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
      });
    },
    async editRecord(e) {
      if (this.guncellemeyetkiBilgisi == "var") {
        this.$vs.loading();
        var miktar = e.data.BOMREC_KAYNAK0;
        if (miktar > 0 && miktar != null) {
          this.kriterler1 = {
            metin1: miktar.toString(),
            metin2: e.data.EVRAKNO.trim(),
            metin3: e.data.TRNUM.trim(),
            queryKey: "Bomu01TMiktarGuncelle",
          };
          await this.$http
            .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
            .then(async (response) => {
              if (response.status == 200) {
                this.$vs.notify({
                  color: "success",
                  title: "Başarılı",
                  text: "Miktar Güncelleme Başarılı",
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
        }
      }
    },

    async initTable() {
      try {
        var settings = await this.$http.get(
          "v1/UserSetting/GetSettingByComponentKey?componentKey=" +
            "UrunAgaciListesi"
          //this.comp.key
        );
        var columsData = settings.data.data.settingText;
        if (columsData != "") {
          this.columns = eval(columsData);
        }
      } catch (error) {}
    },

    async saveLayout(state) {
      state.columns.forEach((element) => {
        var column_custom_ref = this.columns.filter(
          (x) => x.dataField == element.dataField
        )[0];
        if (column_custom_ref.cellTemplate != null)
          element.cellTemplate = column_custom_ref.cellTemplate;
        if (column_custom_ref.format != null)
          element.format = column_custom_ref.format;
        if (column_custom_ref.minWidth != null)
          element.minWidth = column_custom_ref.minWidth;
        if (column_custom_ref.maxWidth != null)
          element.maxWidth = column_custom_ref.maxWidth;
        if (column_custom_ref.caption != null)
          element.caption = column_custom_ref.caption;
      });
      for (var i = 0; i < this.columns.length; i++) {
        if (this.columns[i].allowEditing != undefined) {
          var satir = state.columns.filter(
            (s) => s.dataField == this.columns[i].dataField
          );

          if (satir != null) {
            satir[0].allowEditing = this.columns[i].allowEditing;
          }
        }
      }
      var compKey = this.comp.key;
      var user = JSON.parse(localStorage.getItem("UserData"));
      var userId = user.id;
      var request = {
        userId: userId,
        componentKey: compKey,
        settingText: JSON.stringify(state.columns),
      };
      var response = await this.$http.post(
        "v1/UserSetting/AddSettingByComponent",
        request
      );
    },
    async listele() {
      this.dataSource = new DataSource({
        store: new ArrayStore({
          data: null,
          key: "ID",
        }),
      });
      this.$vs.loading();
      this.kriterler1 = {
        queryKey:
          "Bomu01ETSatirlariGetir" /* ÜRÜN AĞACI LİSTELE EVRAK SATIR TOPLU GETİRME */,
      };
      await this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then(async (response) => {
          if (response.status == 200) {
            this.$vs.notify({
              color: "success",
              title: "Başarılı",
              text: "İşlem Başarılı",
            });

            var satirlar = JSON.parse(response.data.data.dataJson);
            satirlar.forEach((or) => {
              this.dataSource
                .store()
                .insert(or)
                .then(() => this.dataSource.reload());
            });

            this.$vs.loading.close();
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

    /* emitter kullanımı için */
    async evrakiAc(data) {
      var evrakno = data.data.EVRAKNO;
      emitter.emit("EvragiYukleBomu01", evrakno);
      emitter.emit("SayfaDegis", 0);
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
        queryKey: "Bomu01UrunkodAdSource",
      };
      this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then((res) => {
          vm.hammaddeler = JSON.parse(res.data.data.dataJson);
          loading(false);
        });
    },
    tezgahonSearch(search, loading) {
      if (search.length >= 2) {
        loading(true);
        search = search.toUpperCase();
        this.tezgahsearch(loading, search, this);
      }
    },
    tezgahsearch(loading, search, vm) {
      this.kriterler1 = {
        metin1: search,
        queryKey: "TezgahkodAdSource",
      };
      this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then((res) => {
          vm.tezgahlar = JSON.parse(res.data.data.dataJson);
          loading(false);
        });
    },
    operasyononSearch(search, loading) {
      if (search.length >= 3) {
        loading(true);
        search = search.toUpperCase();
        this.operasyonsearch(loading, search, this);
      }
    },
    operasyonsearch(loading, search, vm) {
      this.kriterler1 = {
        metin1: search,
        queryKey: "OperasyonkodAdSource" /* değişecek */,
      };
      this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then((res) => {
          vm.operasyonlar = JSON.parse(res.data.data.dataJson);
          loading(false);
        });
    },
    async butonbasmaYetkisi() {
      var userData = JSON.parse(localStorage.getItem("UserData"));
      var customerIdCode = userData.companies[0].customerId;
      this.$http
        .get("v1/User/GetComponentSettings?Id=" + customerIdCode)
        .then((cevapYetkisi) => {
          var yetkiKontrol = cevapYetkisi.data.data;
          yetkiKontrol.forEach((or) => {
            if (or.key == "UrunAgaciGuncellemeYetkisiVarmi") {
              if (or.value.includes(userData.email)) {
                this.guncellemeyetkiBilgisi = "var";
              }
              if (or.value == userData.email) {
                this.guncellemeyetkiBilgisi = "var";
              }
            }
          });
          this.syncToolbarActions();
        });

      return;
    },
  },
  created() {
    this.initTable();
    this.butonbasmaYetkisi();
  },
  mounted() {
    setupContentAreaHeight(this, "gridWrapper", "gridHeight");
    this.$nextTick(() => this.updateGridHeight());
  },
  beforeDestroy() {
    teardownContentAreaHeight(this);
  },
};
</script>

<style>
#urun-agaci-listesi-page .dinamic-table-listele-button.dx-button-mode-contained {
  background-color: #7367f0;
  border-color: #7367f0;
}

#urun-agaci-listesi-page
  .dinamic-table-listele-button.dx-button-mode-contained
  .dx-button-text,
#urun-agaci-listesi-page
  .dinamic-table-listele-button.dx-button-mode-contained
  .dx-icon {
  color: #fff;
}

#urun-agaci-listesi-page
  .dinamic-table-listele-button.dx-button-mode-contained.dx-state-hover {
  background-color: #6258cc;
  border-color: #6258cc;
}

#urun-agaci-listesi-page .urun-agaci-listesi-toolbar-actions {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  margin-right: 8px;
  height: 36px;
  white-space: nowrap;
}

#urun-agaci-listesi-page .urun-agaci-listesi-toolbar-btn {
  height: 36px;
  padding: 0 12px;
  border: none;
  border-radius: 4px;
  font-size: 13px;
  line-height: 1;
  cursor: pointer;
  color: #fff;
  white-space: nowrap;
}

#urun-agaci-listesi-page .urun-agaci-listesi-toolbar-btn--warning {
  background-color: #ff9f43;
}

#urun-agaci-listesi-page .urun-agaci-listesi-toolbar-btn--warning:hover {
  background-color: #f08c2a;
}

#urun-agaci-listesi-page .urun-agaci-listesi-toolbar-btn--danger {
  background-color: #ea5455;
}

#urun-agaci-listesi-page .urun-agaci-listesi-toolbar-btn--danger:hover {
  background-color: #d84a4b;
}

#urun-agaci-listesi-page .urun-agaci-listesi-toolbar-btn--success {
  background-color: #28c76f;
}

#urun-agaci-listesi-page .urun-agaci-listesi-toolbar-btn--success:hover {
  background-color: #20b365;
}
</style>
