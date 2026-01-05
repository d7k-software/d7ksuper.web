<template>
  <div id="profile-page">
    <div class="vx-row">
      <div class="vx-col w-full lg:w-1/12">
        <vs-select
          autocomplete
          class="selectExample w-full"
          label="Yıl Seçimi"
          v-model="selectedYear"
          @input="Listele()"
        >
          <vs-select-item value="2022" text="2022" />
          <vs-select-item value="2023" text="2023" />
          <vs-select-item value="2024" text="2024" />
          <vs-select-item value="2025" text="2025" />
          <vs-select-item value="2026" text="2026" />
          <vs-select-item value="2027" text="2027" />
          <vs-select-item value="2028" text="2028" />
          <vs-select-item value="2029" text="2029" />
          <vs-select-item value="2030" text="2030" />
        </vs-select>
      </div>
      <div class="vx-col w-full lg:w-1/12 mt-5"  >
        <vs-button color="success" class="lg:w-full mt-2" @click="Listele()">Listele</vs-button>
      </div>
      <div class="vx-col w-full lg:w-6/12"></div>
      <div class="vx-col w-full lg:w-2/12" style="margin-top:20px"></div>
      <div class="vx-col w-full lg:w-2/12" style="margin-top:20px">
        <vs-button
          color="danger"
          icon="icon-plus"
          icon-pack="feather"
          class="lg:w-full"
          @click="openPop()"
        >Hedef Ekle</vs-button>
      </div>
    </div>
    <div class="vx-row" style="margin-top: 20px">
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
          :allow-column-resizing="true"
          :column-auto-width="true"
          @row-updated="editRecord"
        >
          <DxEditing
            :allow-updating="true"
            :allow-adding="false"
            :allow-deleting="false"
            mode="cell"
          ></DxEditing>
          <DxColumn data-field="id" caption="id" :visible="false" sort-order="desc" />
          <DxColumn data-field="yil" caption="Yıl" :allow-editing="false" />
          <DxColumn data-field="kanal" caption="Kanal" :allow-editing="false" :group-index="0" />
          <DxColumn data-field="musterikod" caption="Müşteri Kod" :allow-editing="false" />
          <DxColumn data-field="musteriad" caption="Müşteri Ad" :allow-editing="false" />
          <DxColumn data-field="ocak" caption="Ocak" format="#,##0.###" data-type="number" />
          <DxColumn data-field="subat" caption="Şubat" format="#,##0.###" data-type="number" />
          <DxColumn data-field="mart" caption="Mart" format="#,##0.###" data-type="number" />
          <DxColumn data-field="nisan" caption="Nisan" format="#,##0.###" data-type="number" />
          <DxColumn data-field="mayis" caption="Mayıs" format="#,##0.###" data-type="number" />
          <DxColumn data-field="haziran" caption="Haziran" format="#,##0.###" data-type="number" />
          <DxColumn data-field="temmuz" caption="Temmuz" format="#,##0.###" data-type="number" />
          <DxColumn data-field="agustos" caption="Ağustos" format="#,##0.###" data-type="number" />
          <DxColumn data-field="eylul" caption="Eylül" format="#,##0.###" data-type="number" />
          <DxColumn data-field="ekim" caption="Ekim" format="#,##0.###" data-type="number" />
          <DxColumn data-field="kasim" caption="Kasım" format="#,##0.###" data-type="number" />
          <DxColumn data-field="aralik" caption="Aralık" format="#,##0.###" data-type="number" />

          <DxColumn
            width="120px"
            caption="işlemler"
            :allow-editing="false"
            cell-template="islem"
            fixedPosition="right"
          />

          <template #islem="{ data }">
            <div class="vx-row" style="margin: auto; width: 120px; float: left">
              <vx-tooltip text="Sil" style="margin-left: 5px; margin-right: 5px">
                <vs-button
                  radius
                  size="small"
                  color="danger"
                  @click="deleteRow(data.data)"
                  type="filled"
                  icon-pack="feather"
                  icon="icon-trash"
                ></vs-button>
              </vx-tooltip>
            </div>
          </template>

          <DxFilterRow :visible="true" />
          <DxFilterPanel :visible="true" />
          <DxFilterBuilderPopup :position="filterBuilderPopupPosition" />
          <DxHeaderFilter :visible="true" />

          <DxPaging :page-size="20" />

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
    <vs-popup class="holamundo" title="Satır Ekle" :active.sync="addPopup">
      <div class="vx-row" style="height: 300px;">
        <div class="vx-col w-full lg:w-6/12">
          <vs-select
            autocomplete
            class="selectExample w-full"
            label="Eklenecek Kanal"
            v-model="selectedChannel"
          >
          <vs-select-item
              :key="index"
              :value="item.KANAL"
              :text="item.KANAL"
              v-for="(item, index) in kanallar"
            />
          </vs-select>
        </div>
        <div class="vx-col w-full lg:w-6/12">
          <label>Müşteri Seç</label>
          <v-select
            label="AD"
            :filterable="false"
            :options="cariler"
            v-model="seciliCari"
            :getOptionLabel="(cariler) => cariler.AD"
            @search="musterionSearch"
          >
            <template slot="no-options">Müşteri ara..</template>
            <template slot="option" slot-scope="option">
              <div class="d-center">{{ option["AD"] }}</div>
            </template>
            <template slot="selected-option" slot-scope="option">
              <div class="selected d-center">{{ option["AD"] }}</div>
            </template>
          </v-select>
        </div>
      </div>
      <div class="vx-row" style="margin-top:60px">
        <div class="vx-col w-full lg:w-10/12"></div>
        <div class="vx-col w-full lg:w-2/12">
          <vs-button
            color="success"
            icon="icon-plus"
            icon-pack="feather"
            class="lg:w-full"
            @click="addRow()"
          >Ekle</vs-button>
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
  DxAsyncRule
} from "devextreme-vue/data-grid";
import { DxScrollView } from "devextreme-vue/scroll-view"; 
import DxButton from "devextreme-vue/button";
import { DxItem } from "devextreme-vue/form";

import DataSource from "devextreme/data/data_source";
import ArrayStore from "devextreme/data/array_store";

import DxCheckBox from "devextreme-vue/check-box";
import { VueContext } from "vue-context";
import GrupPopup from "../grupPopup.vue"; //gruplar için ekleniyor.
import moment from "moment";
import notify from "devextreme/ui/notify";
import vSelect from "vue-select";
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
    moment,
    vSelect
  },
  data() {
    return {
      selectedYear: 2024,
      pageSizes: [50, 100, 200, 500],
      filterBuilderPopupPosition: {
        of: window,
        at: "top",
        my: "top",
        offset: { y: 10 }
      },
      dataSource: new DataSource({
        store: new ArrayStore({
          data: null,
          key: "ID"
        })
      }),
      hatlar: [],
      selectedChannel: "",
      selectedHat: null,
      addPopup: false,
      seciliCari: [],
      cariler: [],
      kanallar:[],
    };
  },

  methods: {
    async deleteRow(data) {
      this.$vs.dialog({
        type: "confirm",
        color: "danger",
        title: `Silme`,
        text: "Silmek istediğinizden eminmisiniz.",
        acceptText: "Sil",
        cancelText: "Vazgeç",
        accept: async () => {
          this.$vs.loading();
          var response = await this.$http.delete(
            "ButceHedeflerMusteri/Delete?id=" + data.id
          );
          this.dataSource.store().remove(data.id);
          this.dataSource.reload();
          if (response.status == 200) {
            this.$vs.notify({
              color: "success",
              title: "Başarılı",
              text: "Silme başarılı",
              position: "top-center"
            });
          } else {
            this.$vs.notify({
              color: "danger",
              title: "Hata",
              text: "Silme başarısız",
              position: "top-center"
            });
          }
          this.$vs.loading.close();
        }
      });
    },

    async addRow() {
      var satirlar = this.dataSource.store()._array;
      if (this.seciliCari == "" || this.seciliCari == null) {
        notify("Lütfen Cari Seçiniz !", "error", 2500);
        return;
      }
      for (var i = 0; i < satirlar.length; i++) {
        if (
          satirlar[i].yil == this.selectedYear &&
          satirlar[i].musterikod == this.seciliCari.KOD &&
          satirlar[i].kanal == this.selectedChannel
        ) {
          this.$vs.notify({
            title: "Hata",
            text: "Seçtiğiniz Kanalda Müşteri Zaten Mevcut..!",
            color: "danger",
            position: "top-center"
          });

          return;
        }
      }
      var addModel = {
        yil: this.selectedYear,
        kanal: this.selectedChannel,
        musterikod: this.seciliCari.KOD,
        musteriad: this.seciliCari.AD,
        ocak: 0,
        subat: 0,
        mart: 0,
        nisan: 0,
        mayis: 0,
        haziran: 0,
        temmuz: 0,
        agustos: 0,
        eylul: 0,
        ekim: 0,
        kasim: 0,
        aralik: 0
      };
      this.$http
        .post("ButceHedeflerMusteri/Create", addModel)
        .then(response1 => {
          console.log(response1.data);
          this.dataSource
            .store()
            .insert(response1.data)
            .then(() => this.dataSource.reload());
          this.addPopup = false;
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
    },
    async openPop() {
      this.seciliCari = [];
      this.selectedHat = "";
      this.selectedChannel = "";
      this.addPopup = true;
    },

    async Listele() {
      try {
        this.dataSource = new DataSource({
          store: new ArrayStore({
            data: null,
            key: "id"
          })
        });
        var response = await this.$http.get(
          "ButceHedeflerMusteri/GetByYil?yil=" + this.selectedYear
        );
        if (response.status == 200) {
          this.dataSource = new DataSource({
            store: new ArrayStore({
              data: response.data,
              key: "id"
            })
          });
        }
        //console.log(response);
        this.$vs.loading.close();
      } catch (e) {}
    },
    async editRecord(e) {
      let editRecordRequest = {
        id: e.data.id,
        yil: e.data.yil,
        kanal: e.data.kanal,
        musterikod: e.data.musterikod,
        musteriad: e.data.musteriad,
        ocak: e.data.ocak,
        subat: e.data.subat,
        mart: e.data.mart,
        nisan: e.data.nisan,
        mayis: e.data.mayis,
        haziran: e.data.haziran,
        temmuz: e.data.temmuz,
        agustos: e.data.agustos,
        eylul: e.data.eylul,
        ekim: e.data.ekim,
        kasim: e.data.kasim,
        aralik: e.data.aralik //para ödeme güncellemesi
      };

      this.$http
        .put("ButceHedeflerMusteri/Update", editRecordRequest)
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
    musterionSearch(search, loading) {
      if (search.length >= 4) {
        loading(true);
        search = search.toUpperCase();
        this.musterisearch(loading, search, this);
      }
    },
    musterisearch(loading, search, vm) {
      this.kriterler1 = {
        metin1: search.toUpperCase(),
        queryKey: "CarikodAdSourceLogo"
      };
      this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then(res => {
          vm.cariler = JSON.parse(res.data.data.dataJson);
          loading(false);
        });
    },
    async kanallariGetir() {
      this.kriterler1 = {
        queryKey: "OzelKanallariGetir"
      };
      var response = await this.$http.post(
        "v1/Dynamic/GetQueryReplaceData",
        this.kriterler1
      );
      // console.log(JSON.parse(response.data.data.dataJson));
      this.kanallar = JSON.parse(response.data.data.dataJson);
      //console.log(this.kanallar);
    },
  },
  mounted() {
    this.Listele();
    this.kanallariGetir();
  }
};
</script>

<style lang="scss">
@import "@/assets/scss/vuexy/pages/profile.scss";
</style>
