<template>
  <div id="profile-page">
    <div class="vx-row">
      <div class="vx-col w-full">
        <div
          class="vx-col w-full lg:w-2/12"
          style="padding-left: 3px; padding-right: 3px; float: right !important"
        >
          <vs-button
            color="success"
            icon="icon-print"
            icon-pack="feather"
            class="w-full"
            style="height: 100%; float: right !important"
            @click="detayEkle"
          >İşlem Tipi Tanımla</vs-button>
        </div>
      </div>
    </div>
    <div class="vx-row" style="margin-top: 1%">
      <div class="vx-col w-full">
        <DxDataGrid
          :data-source="dataSource"
          width="100%"
          :word-wrap-enabled="false"
          key-expr="id"
          :remote-operations="false"
          column-resizing-mode="widget"
          :column-min-width="50"
          :show-borders="true"
          :show-row-lines="true"
          :row-alternation-enabled="true"
          :allow-column-reordering="true"
          @row-inserted="newRecord"
          @row-updated="editRecord"
          @row-removed="removeRecord"
          :allow-column-resizing="true"
          :column-auto-width="true"
        >
          <DxEditing
            :allow-updating="true"
            :allow-adding="true"
            :allow-deleting="true"
            mode="popup"
          >
            <DxPopup :show-title="true" :width="800" :height="600" title="Gelir/Gider Ekle" />
            <DxForm>
              <DxItem :col-count="2" :col-span="2" item-type="group">
                <DxItem data-field="islemturu">
                  <DxRequiredRule />
                </DxItem>
                <DxItem data-field="detay">
                  <DxRequiredRule />
                </DxItem>

                <DxItem data-field="tutar">
                  <DxRequiredRule />
                </DxItem>
                <DxItem data-field="parabirimi">
                  <DxRequiredRule />
                </DxItem>
                <DxItem data-field="vadetarihi">
                  <DxRequiredRule />
                </DxItem>
                <DxItem data-field="durum">
                  <DxRequiredRule />
                </DxItem>
                <DxItem
                  data-field="aciklama"
                  :col-span="2"
                  :editor-options="{ height: 100 }"
                  editor-type="dxTextArea"
                >
                  <DxRequiredRule />
                </DxItem>
              </DxItem>
            </DxForm>
          </DxEditing>
          <DxColumn data-field="islemturu" caption="İşlem Türü">
            <DxLookup :data-source="islemturleri" display-expr="Name" value-expr="Name" />
          </DxColumn>
          <DxColumn data-field="detay" caption="İşlem Tipi">
            <DxLookup :data-source="Statutes" display-expr="REFTEXT02" value-expr="REFTEXT02" />
          </DxColumn>

          <DxColumn data-field="aciklama" caption="Açıklama" />
          <DxColumn data-field="tutar" caption="Tutar" data-type="number" format="#,##0" />
          <DxColumn data-field="parabirimi" caption="Para birimi">
            <DxLookup :data-source="parabirimleri" display-expr="Name" value-expr="ID" />
          </DxColumn>
          <DxColumn
            :width="125"
            caption="Vade Tarihi"
            data-field="vadetarihi"
            data-type="date"
            format="dd/MM/yyyy"
          />
          <DxColumn data-field="durum" caption="Durumu">
            <DxLookup :data-source="durumlar" display-expr="Name" value-expr="ID" />
          </DxColumn>

          <DxFilterRow :visible="true" />
          <DxFilterPanel :visible="true" />
          <DxFilterBuilderPopup :position="filterBuilderPopupPosition" />
          <DxHeaderFilter :visible="true" />

          <DxPaging :page-size="20" />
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

          <DxGroupPanel :visible="true" />
          <DxSearchPanel :visible="true" :highlight-case-sensitive="true" />
          <DxGrouping :auto-expand-all="true" />
          <DxPager :allowed-page-sizes="pageSizes" :show-page-size-selector="true" />
          <DxPaging :page-size="100" />
        </DxDataGrid>
      </div>
    </div>
    <vs-popup class="holamundo" title="İşlem Tipi Ekle" :active.sync="showStatusPopup">
      <div id="data-list-list-view" class="data-list-container">
        <div class="vx-row mb-6">
          <div class="vx-col sm:w-2/3 w-full">
            <vs-input class="w-full" placeholder="İşlem Tipi" v-model="requestTip.reftexT02" />
          </div>
          <div class="vx-col sm:w-1/3 w-full">
            <vs-button class="mr-3 mb-2" width="100%" @click="saveStatus()">Kaydet</vs-button>
          </div>
        </div>
        <vs-table
          ref="table"
          width="100%"
          height="80%"
          single
          v-model="selected"
          max-items="6"
          pagination
          :data="Statutes"
        >
          <template slot="thead">
            <vs-th sort-key="id">Kod</vs-th>
            <vs-th sort-key="name">Ad</vs-th>
            <vs-th sort-key="id">İşlem</vs-th>
          </template>

          <template slot-scope="{ data }">
            <tbody>
              <vs-tr :data="tr" :key="indextr" v-for="(tr, indextr) in data">
                <vs-td>
                  <p class="product-name font-medium truncate">{{ tr.Id }}</p>
                </vs-td>

                <vs-td>
                  <p class="product-category">{{ tr.REFTEXT02 }}</p>
                </vs-td>
                <vs-td>
                  <vx-tooltip text="Durum Sil">
                    <vs-button
                      style="margin-left: 5px"
                      radius
                      color="danger"
                      type="filled"
                      icon-pack="feather"
                      icon="icon-trash"
                      @click="removeTip(tr.Id)"
                    ></vs-button>
                  </vx-tooltip>
                </vs-td>
              </vs-tr>
            </tbody>
          </template>
        </vs-table>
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
  DxAsyncRule
} from "devextreme-vue/data-grid";
import { DxScrollView } from "devextreme-vue/scroll-view";
import { exportDataGrid } from "devextreme/excel_exporter";
import DataSource from "devextreme/data/data_source";
import ArrayStore from "devextreme/data/array_store";
import ExcelJS from "exceljs";
import saveAs from "file-saver";
import DxButton from "devextreme-vue/button";
import { DxItem } from "devextreme-vue/form";

import DxCheckBox from "devextreme-vue/check-box";
import { VueContext } from "vue-context";
import GrupPopup from "../grupPopup.vue"; //gruplar için ekleniyor.
import notify from "devextreme/ui/notify";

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
    notify
  },
  data() {
    return {
      dataSource: new DataSource({
        store: new ArrayStore({
          data: null,
          key: "ID"
        })
      }),
      showStatusPopup: false,
      Statutes: [],
      role: "ISLEMTIPI",
      odemeRequest: {
        aciklama: "",
        islemturu: "",
        vadetarihi: "",
        parabirimi: "",
        durum: "",
        detay: "",
        tutar: 0,
        reftexT05: ""
      },
      requestTip: {
        reftexT01: "ISLEMTIPI",
        reftexT02: ""
      },
      statuName: "",
      selected: "",
      islemturleri: [
        {
          ID: 1,
          Name: "Gelir"
        },
        {
          ID: 2,
          Name: "Gider"
        }
      ],
      durumlar: [
        {
          ID: "A",
          Name: "Açık"
        },
        {
          ID: "K",
          Name: "Kapalı"
        }
      ],
      parabirimleri: [
        {
          ID: "TL",
          Name: "TL"
        },
        {
          ID: "EUR",
          Name: "EURO"
        },
        {
          ID: "$",
          Name: "DOLAR"
        },
        {
          ID: "GBP",
          Name: "GBP"
        }
      ],

      pageSizes: [5, 10, "all"],
      filterBuilderPopupPosition: {
        of: window,
        at: "top",
        my: "top",
        offset: { y: 10 }
      }
    };
  },

  async created() {},
  methods: {
    async getData() {
      this.$vs.loading();
      try {
        // bu kısımda 2 li denetim mevcut GetByRef02 içeri 2 parametre alıyr ref01 ve ref02 kontrolü var
        var response = await this.$http.get("GelirGider/GetAll");
        if (response.status == 200) {
          this.dataSource = new DataSource({
            store: new ArrayStore({
              data: response.data,
              key: ""
            })
          });
        } else {
          this.$vs.notify({
            title: "Hata",
            text: response.data,
            color: "danger",
            position: "top-center"
          });
        }
        this.$vs.loading.close();
      } catch (e) {
        this.$vs.loading.close();
        this.$vs.notify({
          title: "Hata",
          text: "Bir sorun oluştu lütfen daha sonra tekrar deneyiniz.",
          color: "danger",
          position: "top-center"
        });
      }
    },
    async newRecord(e) {
      if (e.data.reftexT05 == "dolu") {
        return;
      }
      if (e.data.aciklama == null || e.data.aciklama == "") {
        notify("Lütfen Açıklama Giriniz", "error", 1000);
        return;
      }
      if (e.data.islemturu == null || e.data.islemturu == "") {
        notify("Lütfen İşlem Türünü Seçiniz", "error", 1000);
        return;
      }
      if (e.data.durum == null || e.data.durum == "") {
        notify("Lütfen Durum Seçiniz", "error", 1000);
        return;
      }
      if (e.data.vadetarihi == null || e.data.vadetarihi == "") {
        notify("Lütfen Vade Tarihi Giriniz", "error", 1000);
        return;
      }
      if (e.data.tutar == null || e.data.tutar == "") {
        notify("Lütfen Tutar Giriniz", "error", 1000);
        return;
      }
      if (e.data.detay == null || e.data.detay == "") {
        notify("Lütfen Ödemeyi Detaylandırınız", "error", 1000);
        return;
      }

      this.odemeRequest.aciklama = e.data.aciklama;
      this.odemeRequest.islemturu = e.data.islemturu;
      this.odemeRequest.durum = e.data.durum;
      this.odemeRequest.vadetarihi = e.data.vadetarihi;
      this.odemeRequest.tutar = e.data.tutar;
      this.odemeRequest.parabirimi = e.data.parabirimi;
      this.odemeRequest.detay = e.data.detay;
      this.odemeRequest.reftexT05 = "dolu";

      this.$http.post("GelirGider/Create", this.odemeRequest).then(response => {
        this.$vs.notify({
          title: "Başarılı",
          text: "Kayıt başarılı.",
          color: "success",
          position: "top-center"
        });

        this.getData();
      });
    },

    async editRecord(e) {
      if (e.data.reftexT05 == "") {
        return;
      }
      let newRecordRequest = {
        id: e.data.id,
        aciklama: e.data.aciklama,
        islemturu: e.data.islemturu,
        vadetarihi: e.data.vadetarihi,
        parabirimi: e.data.parabirimi,
        durum: e.data.durum,
        detay: e.data.detay,
        tutar: e.data.tutar,
        reftexT05: "dolu"
      };

      this.$http
        .put("GelirGider/Update", newRecordRequest)
        .then(response => {
          this.$vs.notify({
            title: "Başarılı",
            text: "Güncellendi.",
            color: "success",
            position: "top-center"
          });
        })
        .catch(error => {
          window.setTimeout(function() {
            e.component.cancelEditData();
          }, 0);
          this.$vs.notify({
            title: "Hata",
            text: error.response.data,
            color: "danger",
            position: "top-center"
          });
        });
    },

    async removeRecord(e) {
      this.$vs.loading();
      this.$http
        .delete("GelirGider/Delete?id=" + e.data.id)
        .then(response => {
          this.$vs.notify({
            title: "Başarılı",
            text: "Başarıyla silindi.",
            color: "success",
            position: "top-center"
          });
          this.getData();
        })
        .catch(error => {
          this.$vs.notify({
            title: "Hata",
            text: error.response.data,
            color: "danger",
            position: "top-center"
          });
          this.getData();
        });
    },
    detayEkle() {
      this.showStatusPopup = true;
    },
    async islemTipi() {
      this.kriterler1 = {
        queryKey: "OnGorulenGelirGiderIslemTipleri"
      };

      await this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then(async response => {
          var cevap = JSON.parse(response.data.data.dataJson);
          if (cevap.length > 0) {
            this.Statutes = cevap;
          }
        })
        .catch(error => {
          this.$vs.notify({
            title: "Hata",
            text: error.response.data,
            color: "danger",
            position: "top-center"
          });
          this.$vs.loading.close();
        });
      // try {
      //   var response = await this.$http.get(
      //     "GenelAmacli/GetByRef01?ref01=" + this.role
      //   );
      //   if (response.status == 200) {
      //     this.Statutes = response.data;
      //     console.log(this.Statutes);
      //   } else {
      //     this.$vs.notify({
      //       title: "Hata",
      //       text: response.data,
      //       color: "danger",
      //       position: "top-center"
      //     });
      //   }
      // } catch (e) {
      //   this.$vs.notify({
      //     title: "Hata",
      //     text: "Bir sorun oluştu lütfen daha sonra tekrar deneyiniz.",
      //     color: "danger",
      //     position: "top-center"
      //   });
      // }
    },

    async saveStatus() {
      this.$vs.loading();
      this.showStatusPopup = false;
      this.$http
        .post("GenelAmacli/Create", this.requestTip)
        .then(response => {
          this.$vs.notify({
            title: "Başarılı",
            text: "İşlem Tipi kaydı başarılı.",
            color: "success",
            position: "top-center"
          });
          this.islemTipi();
          this.$vs.loading.close();
        })
        .catch(error => {
          this.$vs.notify({
            title: "Hata",
            text: error.response.data,
            color: "danger",
            position: "top-center"
          });
          this.$vs.loading.close();
        });
      this.requestTip.reftexT02 = "";
    },
    async removeTip(e) {
      this.showStatusPopup = false;
      this.$http
        .delete("GenelAmacli/Delete?id=" + e)
        .then(response => {
          this.$vs.notify({
            title: "Başarılı",
            text: "İşlem Tipi silindi.",
            color: "success",
            position: "top-center"
          });
          this.islemTipi();
        })
        .catch(error => {
          this.$vs.notify({
            title: "Hata",
            text: error.response.data,
            color: "danger",
            position: "top-center"
          });
          this.islemTipi();
        });
    }
  },
  created() {
    this.getData();
    this.islemTipi();
  },
  mounted() {}
};
</script>

<style lang="scss">
@import "@/assets/scss/vuexy/pages/profile.scss";
</style>
