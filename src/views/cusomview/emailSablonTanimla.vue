<template>
  <div>
    <div class="vx-row">
      <div class="vx-col w-full">
        <vs-button
          style="margin-bottom: 5px; float: right"
          color="success"
          type="filled"
          icon-pack="feather"
          icon="icon-plus"
          @click="yeniSablonPopup"
          >Yeni Şablon Ekle</vs-button
        >
      </div>
    </div>
    <div class="vx-row">
      <div class="vx-col w-full">
        <DxDataGrid
          :data-source="dataSource"
          :remote-operations="false"
          :allow-column-resizing="true"
          :allow-column-reordering="true"
          column-resizing-mode="widget"
          :row-alternation-enabled="true"
          :column-min-width="50"
          :show-borders="true"
        >
          <DxEditing
            :allow-updating="false"
            :allow-adding="false"
            :allow-deleting="false"
            mode="popup"
          >
          </DxEditing>
          <DxFilterRow :visible="true" />
          <DxFilterPanel :visible="true" />
          <DxFilterBuilderPopup :position="filterBuilderPopupPosition" />
          <DxHeaderFilter :visible="true" />

          <DxColumn data-field="baslik" caption="Başlık" />
          <DxColumn data-field="konu" caption="Konu" />

          <DxColumn data-field="htmltext" caption="Şablon" align="center" />
          <DxColumn
            data-field="activite"
            caption="Aktivite Durumu"
            align="center"
          />
          <DxColumn
            data-field="desc"
            caption="Activite Bilgisi"
            align="center"
          />

          <DxColumnFixing :enabled="true" />
          <DxColumn
            caption="İşlem"
            :fixed="true"
            fixedPosition="right"
            cell-template="settingTemplate"
            :width="120"
          />
          <DxColumnFixing :enabled="true" />

          <template #settingTemplate="{ data }">
            <div class="flex flex-wrap">
              <vx-tooltip text="Düzenle">
                <vs-button
                  style="margin-left: 5px"
                  radius
                  color="warning"
                  type="filled"
                  icon-pack="feather"
                  icon="icon-edit"
                  @click="queryEdit(data.data)"
                ></vs-button>
              </vx-tooltip>

              <vx-tooltip text="Şablon Sil">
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
                      selectedSablon = data.data;
                    }
                  "
                ></vs-button>
              </vx-tooltip>
            </div>
          </template>

          <DxGroupPanel :visible="true" />
          <DxSearchPanel :visible="true" :highlight-case-sensitive="true" />
          <DxGrouping :auto-expand-all="true" />
          <DxPager
            :allowed-page-sizes="pageSizes"
            :show-page-size-selector="true"
          />
          <DxPaging :page-size="100" />
        </DxDataGrid>
      </div>
    </div>
    <vs-popup
      class="holamundo"
      title="Uyarı"
      height="auto"
      :active.sync="popupDelete"
      ><div class="text" style="margin: 5% !important">
        <p style="text-align: center !important">
          <b> Silme İşlemi Yapmak İstediğinize Emin Misiniz?</b>
        </p>
      </div>

      <div class="vx-row" style="margin: 5% !important">
        <div class="vx-col sm:w-1/2 w-full">
          <vs-button
            color="success"
            type="border"
            class="w-full"
            @click="removeRecord()"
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
      title="Yeni Şablon Ekle"
      :active.sync="addSablonPopup"
    >
      <div class="vx-row w-full">
        <div class="vx-col lg:w-6/12">
          <vs-input
            label="Başlık"
            placeholder="Başlık"
            icon-no-border
            v-model="sablonRequest.baslik"
            class="w-full"
            icon="icon icon-mail"
            icon-pack="feather"
          />
        </div>
        <div class="vx-col lg:w-6/12">
          <vs-input
            label="Konu"
            placeholder="Konu"
            v-model="sablonRequest.konu"
            icon-no-border
            class="w-full"
            icon="icon icon-mail"
            icon-pack="feather"
          />
        </div>
      </div>
      <div class="vx-row" style="margin-top: 10px">
        <div class="vx-col w-full lg:w-6/12">
          <label>Aktivite Olacak mı ?</label>
          <vs-checkbox
            label="Aktivite Olacak"
            v-model="sablonRequest.activite"
            style="width: 100% !important; margin-top: 10px"
            >Aktivite Olacak</vs-checkbox
          >
        </div>
        <div class="vx-col w-full lg:w-6/12">
          <vs-select
            autocomplete
            class="w-full"
            label="Aktivite Bilgisi"
            style="margin-left: -12px"
          >
            <vs-select-item :value="0" text="GENEL" />
            <vs-select-item :value="1" text="MÜŞTERİ" />
            <vs-select-item :value="2" text="FİRMA" />
            <vs-select-item :value="3" text="KULLANICI" />
          </vs-select>
        </div>
      </div>
      <vs-divider />
      <div class="vx-row" margin-top="2%">
        <div class="vx-col w-full">
          <label>HTML Template</label>
          <AceEditor
            style="margin-left: 10px; margin-top: 1%; font-size: 15px"
            v-model="sablonRequest.htmltext"
            height="350px"
            width="98%"
            lang="html"
            :theme="themeSelect"
            :options="{
              tabSize: 4,
              showPrintMargin: false,
            }"
          />
        </div>
      </div>

      <!-- <div class="vx-row" style="margin-top: 20px">
        <div class="vx-col w-full lg:w-6/12">
          <vs-textarea
            label="Açıklama Alanı"
            v-model="sablonRequest.desc"
            height="100px"
          />
        </div>
      </div> -->

      <div class="vx-row">
        <div class="vx-col w-full">
          <vs-button
            style="width: 100%; margin-top: 10px"
            color="success"
            type="border"
            @click="yeniSablonEkle()"
            >Ekle</vs-button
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
} from "devextreme-vue/data-grid";
import { DxScrollView } from "devextreme-vue/scroll-view";
import { exportDataGrid } from "devextreme/excel_exporter";
import AceEditor from "vue2-ace-editor";
import ExcelJS from "exceljs";
import saveAs from "file-saver";
import DxButton from "devextreme-vue/button";
import { DxItem } from "devextreme-vue/form";
import DataSource from "devextreme/data/data_source";
import ArrayStore from "devextreme/data/array_store";
import "brace/mode/html";
import DxCheckBox from "devextreme-vue/check-box";
import { VueContext } from "vue-context";
import "brace/theme/xcode";
import "brace/theme/monokai";
import GrupPopup from "../grupPopup.vue"; //gruplar için ekleniyor.

export default {
  props: ["url", "comp"],
  components: {
    DxRequiredRule,
    DxEmailRule,
    DxPatternRule,
    DxAsyncRule,
    DxCheckBox,
    DxScrollView,
    DxButton,
    DxDataGrid,
    VueContext,
    GrupPopup,
    DxColumn,
    DxExport,
    DxSelection,
    DxSearchPanel,
    DxFilterBuilderPopup,
    DxItem,
    DxScrolling,
    DxGroupPanel,
    DxEditing,
    DxPopup,
    DxLookup,
    DxForm,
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
    DxPaging,
    DataSource,
    ArrayStore,
    AceEditor,
  },
  data() {
    return {
      selectedSablon: [],
      pageSizes: [50, 100, 200, 500],
      filterBuilderPopupPosition: {
        of: window,
        at: "top",
        my: "top",
        offset: { y: 10 },
      },
      dataSource: new DataSource({
        store: new ArrayStore({
          data: null,
          key: "keyId",
        }),
      }),
      popupDelete: false,
      addSablonPopup: false,
      themeSelect: "monokai",
      //Clear
      sablonRequest: {
        baslik: "",
        konu: "",
        htmltext: "",
        activite: 0,
        desc: "",
      },
    };
  },

  async created() {
    await this.InitData();
    //await this.SelectRole();
  },
  methods: {
    yeniSablonPopup() {
      this.addSablonPopup = true;
    },
    closePopup() {
      this.popupDelete = false;
    },
    async InitData() {
      this.$vs.loading();
      try {
        var response = await this.$http.get("EmailActivite/GetAll");
        if (response.status == 200) {
          this.$vs.notify({
            title: "Başarılı",
            text: "Listeleme Başarılı",
            color: "success",
            position: "top-center",
          });
          var degerT = response.data;

          degerT.forEach((or) => {
            this.dataSource
              .store()
              .insert(or)
              .then(() => {
                this.dataSource.reload();
              });
          });
        } else {
          this.$vs.notify({
            title: "Hata",
            text: response.data,
            color: "danger",
            position: "top-center",
          });
        }
        this.$vs.loading.close();
      } catch (e) {
        this.$vs.loading.close();
        this.$vs.notify({
          title: "Hata",
          text: "Bir sorun oluştu lütfen daha sonra tekrar deneyiniz.",
          color: "danger",
          position: "top-center",
        });
      }
    },
    async removeRecord() {
      this.$vs.loading();
      this.$http
        .delete("EmailActivite/Delete?id=" + this.selectedSablon.id)
        .then((response) => {
          this.$vs.notify({
            title: "Başarılı",
            text: "Şablon Başarıyla silindi.",
            color: "success",
            position: "top-center",
          });
          this.popupDelete = false;
          this.dataSource.store()._array.forEach((keyId) => {
            this.dataSource.store().remove(this.selectedSablon.keyId);
          });
          this.dataSource.reload();
          this.$vs.loading.close();
        })
        .catch((error) => {
          this.$vs.notify({
            title: "Hata",
            text: error.response.data,
            color: "danger",
            position: "top-center",
          });
        });
      this.$vs.loading.close();
    },

    async yeniSablonEkle() {
      //       if (
      //     this.requestGraphic.customerName == null ||
      //     this.requestGraphic.customerName == ""
      //   ) {
      //     notify("Müşteri seçiniz.", "error", 1000);
      //     return;
      //   }
      if (this.sablonRequest.activite == true) {
        this.sablonRequest.activite = 1;
      } else {
        this.sablonRequest.activite = 0;
      }
      //console.log(this.sablonRequest);
      this.$vs.loading();
      this.$http
        .post("EmailActivite/Create", this.sablonRequest)
        .then((response) => {
          this.$vs.notify({
            title: "Başarılı",
            text: "Şablon Kaydı başarılı.",
            color: "success",
            position: "top-center",
          });
          this.addSablonPopup = false;
          this.dataSource.store().insert(this.sablonRequest);
          this.dataSource.reload();
          this.$vs.loading.close();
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
    async editRecord(e) {
      console.log(e);
    },

    async editRecords(e) {
      this.$vs.loading();

      let newRecordRequest = {
        id: e.data.id,
        REFTEXT01: e.data.reftexT01,
        REFTEXT02: e.data.reftexT02,
        REFTEXT03: e.data.reftexT03,
        REFTEXT04: "",
        REFTEXT05: "",
        REFTEXT06: "",
        REFTEXT07: "",
        REFTEXT08: "",
        REFTEXT09: "",
        REFTEXT10: "",
      };

      this.$http
        .put("GenelAmacli/Update", newRecordRequest)
        .then((response) => {
          this.$vs.notify({
            title: "Başarılı",
            text: "Kullanıcı güncellendi.",
            color: "success",
            position: "top-center",
          });
          this.InitUsers();
        })
        .catch((error) => {
          window.setTimeout(function () {
            e.component.cancelEditData();
          }, 0);
          this.$vs.notify({
            title: "Hata",
            text: error.response.data,
            color: "danger",
            position: "top-center",
          });
          this.InitUsers();
        });
    },
  },
  mounted() {},
};
</script>

<style lang="scss">
@import "@/assets/scss/vuexy/pages/profile.scss";
</style>
