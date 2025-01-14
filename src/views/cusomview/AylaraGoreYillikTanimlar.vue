<template>
  <div>
    <div class="vx-row">
      <div class="vx-col w-full lg:w-3/12">
        <vs-select
          :disabled="selectedFull"
          class="w-full"
          autocomplete
          label="Başlık Seçimi"
          v-model="selectedHead"
          :options="basliklar"
        >
          <vs-select-item
            :key="index"
            :value="item.KOD"
            :text="item.AD"
            v-for="(item, index) in basliklar"
          />
        </vs-select>
      </div>
      <div class="vx-col w-full lg:w-2/12">
        <vs-select
          autocomplete
          class="selectExample w-full"
          label="Yıl Seçiniz"
          v-model="selectedYears"
        >
          <vs-select-item :value="2023" text="2023" />
          <vs-select-item :value="2024" text="2024" />
          <vs-select-item :value="2025" text="2025" />
          <vs-select-item :value="2026" text="2026" />
          <vs-select-item :value="2027" text="2027" />
          <vs-select-item :value="2028" text="2028" />
        </vs-select>
      </div>
      <div class="vx-col w-full lg:w-4/12"></div>
      <div class="vx-col w-full lg:w-1/12">
        <vs-button
          color="danger"
          icon="icon-trash"
          icon-pack="feather"
          class="lg:w-full mt-6"
          @click="temizle()"
          >Temizle
        </vs-button>
      </div>
      <div class="vx-col w-full lg:w-1/12">
        <vs-button
          color="warning"
          icon="icon-plus"
          icon-pack="feather"
          class="lg:w-full mt-6"
          @click="addPopupMethod()"
          >Ekle
        </vs-button>
      </div>
      <div class="vx-col w-full lg:w-1/12">
        <vs-button
          color="success"
          icon="icon-refresh-ccw"
          icon-pack="feather"
          class="lg:w-full mt-6"
          @click="selectList()"
          >Listele
        </vs-button>
      </div>
    </div>
    <div class="vx-row mt-4">
      <div class="vx-col w-full">
        <DxDataGrid
          :data-source="dataSource"
          :show-borders="true"
          :remote-operations="false"
          :column-min-width="50"
          :show-row-lines="true"
          :word-wrap-enabled="true"
          :row-alternation-enabled="true"
          :allow-column-reordering="true"
          :allow-column-resizing="true"
          :column-auto-width="true"
          column-resizing-mode="widget"
          height="67vh"
          @row-updated="editRecord"
        >
          <DxEditing
            :allow-updating="true"
            :allow-adding="false"
            mode="cell"
            :allow-deleting="false"
            :use-icons="true"
          />

          <DxPaging :enabled="false" />

          <DxExport :enabled="false" :allow-export-selected-data="false" />
          <DxColumnFixing :enabled="false" />
          <DxColumnChooser :enabled="false" />
          <DxGroupPanel :visible="false" />
          <DxHeaderFilter :visible="true" />
          <DxFilterRow :visible="false" />
          <DxFilterPanel :visible="false" />
          <DxGrouping :auto-expand-all="true" />
          <DxColumn
            data-field="yil"
            caption="Yıl"
            data-type="number"
            :allow-editing="false"
            :visible="true"
          />
          <DxColumn
            data-field="reftexT02"
            caption="Açıklama"
            :allow-editing="true"
            :visible="true"
          />

          <DxColumn
            data-field="ocak"
            caption="Ocak"
            data-type="number"
            :allow-editing="true"
            :visible="true"
          />
          <DxColumn
            data-field="subat"
            caption="Şubat"
            data-type="number"
            :allow-editing="true"
            :visible="true"
          />
          <DxColumn
            data-field="mart"
            caption="Mart"
            data-type="number"
            :allow-editing="true"
            :visible="true"
          />
          <DxColumn
            data-field="nisan"
            caption="Nisan"
            data-type="number"
            :allow-editing="true"
            :visible="true"
          />
          <DxColumn
            data-field="mayis"
            caption="Mayıs"
            data-type="number"
            :allow-editing="true"
            :visible="true"
          />
          <DxColumn
            data-field="haziran"
            caption="Haziran"
            data-type="number"
            :allow-editing="true"
            :visible="true"
          />
          <DxColumn
            data-field="temmuz"
            caption="Temmuz"
            data-type="number"
            :allow-editing="true"
            :visible="true"
          />
          <DxColumn
            data-field="agustos"
            caption="Ağustos"
            data-type="number"
            :allow-editing="true"
            :visible="true"
          />
          <DxColumn
            data-field="eylul"
            caption="Eylül"
            data-type="number"
            :allow-editing="true"
            :visible="true"
          />
          <DxColumn
            data-field="ekim"
            caption="Ekim"
            data-type="number"
            :allow-editing="true"
            :visible="true"
          />
          <DxColumn
            data-field="kasim"
            caption="Kasım"
            data-type="number"
            :allow-editing="true"
            :visible="true"
          />
          <DxColumn
            data-field="aralik"
            caption="Aralık"
            data-type="number"
            :allow-editing="true"
            :visible="true"
          />
          <DxColumn
            :width="140"
            :fixed="true"
            caption="İşlemler"
            fixedPosition="right"
            cellTemplate="KartTemplate"
          ></DxColumn>

          <template #KartTemplate="{ data }">
            <div class="flex flex-wrap">
              <vx-tooltip text="Sil">
                <vs-button
                  style="margin-left: 5px"
                  radius
                  color="danger"
                  type="filled"
                  icon-pack="feather"
                  icon="icon-delete"
                  @click="degerSil(data.data)"
                ></vs-button>
              </vx-tooltip>
            </div>
          </template>
        </DxDataGrid>
      </div>
    </div>

    <vs-popup
      style="z-index: 50 !important"
      class="holamundo"
      :title="selectedHead + '- Ekle'"
      :active.sync="addPopup"
    >
      <div class="vx-row mb-5">
        <div class="vx-col w-full lg:w-3/12">
          <vs-select
            autocomplete
            class="selectExample w-full"
            label="Yıl Seçiniz"
            v-model="createModel.YIL"
          >
            <vs-select-item :value="2023" text="2023" />
            <vs-select-item :value="2024" text="2024" />
            <vs-select-item :value="2025" text="2025" />
            <vs-select-item :value="2026" text="2026" />
            <vs-select-item :value="2027" text="2027" />
            <vs-select-item :value="2028" text="2028" />
          </vs-select>
        </div>
        <div class="vx-col w-full lg:w-9/12">
          <vs-input
            class="w-full"
            label="Açıklama"
            v-model="createModel.REFTEXT02"
          />
        </div>
      </div>
      <div class="vx-row mb-5">
        <div class="vx-col w-full lg:w-3/12">
          <vs-input
            class="w-full"
            label="Ocak"
            v-model="createModel.OCAK"
            type="number"
          />
        </div>
        <div class="vx-col w-full lg:w-3/12">
          <vs-input
            class="w-full"
            label="Şubat"
            v-model="createModel.SUBAT"
            type="number"
          />
        </div>
        <div class="vx-col w-full lg:w-3/12">
          <vs-input
            class="w-full"
            label="Mart"
            v-model="createModel.MART"
            type="number"
          />
        </div>
        <div class="vx-col w-full lg:w-3/12">
          <vs-input
            class="w-full"
            label="Nisan"
            v-model="createModel.NISAN"
            type="number"
          />
        </div>
      </div>
      <div class="vx-row mb-5">
        <div class="vx-col w-full lg:w-3/12">
          <vs-input
            class="w-full"
            label="Mayıs"
            v-model="createModel.MAYIS"
            type="number"
          />
        </div>
        <div class="vx-col w-full lg:w-3/12">
          <vs-input
            class="w-full"
            label="Haziran"
            v-model="createModel.HAZIRAN"
            type="number"
          />
        </div>
        <div class="vx-col w-full lg:w-3/12">
          <vs-input
            class="w-full"
            label="Temmuz"
            v-model="createModel.TEMMUZ"
            type="number"
          />
        </div>
        <div class="vx-col w-full lg:w-3/12">
          <vs-input
            class="w-full"
            label="Ağustos"
            v-model="createModel.AGUSTOS"
            type="number"
          />
        </div>
      </div>
      <div class="vx-row mb-5">
        <div class="vx-col w-full lg:w-3/12">
          <vs-input
            class="w-full"
            label="Eylül"
            v-model="createModel.EYLUL"
            type="number"
          />
        </div>
        <div class="vx-col w-full lg:w-3/12">
          <vs-input
            class="w-full"
            label="Ekim"
            v-model="createModel.EKIM"
            type="number"
          />
        </div>
        <div class="vx-col w-full lg:w-3/12">
          <vs-input
            class="w-full"
            label="Kasım"
            v-model="createModel.KASIM"
            type="number"
          />
        </div>
        <div class="vx-col w-full lg:w-3/12">
          <vs-input
            class="w-full"
            label="Aralık"
            v-model="createModel.ARALIK"
            type="number"
          />
        </div>
      </div>
      <div class="vx-row mb-6">
        <div class="vx-col w-full lg:w-10/12"></div>
        <div class="vx-col w-full lg:w-2/12">
          <vs-button
            color="danger"
            icon="icon-print"
            icon-pack="feather"
            class="w-full mt-6"
            @click="newRequest()"
            >Kaydet
          </vs-button>
        </div>
      </div>
    </vs-popup>
  </div>
</template>

<script>
import {
  DxDataGrid,
  DxColumn,
  DxSummary,
  DxTotalItem,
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
  DxPaging,
  DxScrolling,
  DxEditing,
  DxFormat,
  DxLookup,
  DxToolbar,
  DxItem,
} from "devextreme-vue/data-grid";
import moment from "moment";
import notify from "devextreme/ui/notify";
import DataSource from "devextreme/data/data_source";
import ArrayStore from "devextreme/data/array_store";
export default {
  props: ["url", "comp"],
  components: {
    moment,
    notify,
    DxDataGrid,
    DxColumn,
    DxSummary,
    DxTotalItem,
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
    DxPaging,
    DxScrolling,
    DxEditing,
    DxFormat,
    DxLookup,
    DxToolbar,
    DxItem,
  },
  data() {
    return {
      dataSource: new DataSource({
        store: new ArrayStore({
          data: null,
          key: "ID",
        }),
      }),
      pageSizes: [50, 100, 200, 500],
      selectedYears: new Date().getFullYear(),
      selectedHead: null,
      basliklar: [],
      createModel: {
        REFTEXT01: "",
        REFTEXT02: "",
        REFTEXT03: "",
        REFTEXT04: "",
        REFTEXT05: "",
        YIL: new Date().getFullYear(),
        OCAK: 0,
        SUBAT: 0,
        MART: 0,
        NISAN: 0,
        MAYIS: 0,
        HAZIRAN: 0,
        TEMMUZ: 0,
        AGUSTOS: 0,
        EYLUL: 0,
        EKIM: 0,
        KASIM: 0,
        ARALIK: 0,
      },
      addPopup: false,
      selectedFull: false,
    };
  },
  async created() {
    this.basliklariGetir();
  },
  methods: {
    async addPopupMethod() {
      if (this.selectedHead == null || this.selectedHead == "") {
        this.$vs.notify({
          title: "Hata",
          text: "Başlık Seçimi Boş Olamaz..!",
          color: "danger",
          position: "top-center",
        });
        return;
      }
      this.createModel = {
        REFTEXT01: this.selectedHead,
        REFTEXT02: "",
        REFTEXT03: "",
        REFTEXT04: "",
        REFTEXT05: "",
        YIL: new Date().getFullYear(),
        OCAK: 0,
        SUBAT: 0,
        MART: 0,
        NISAN: 0,
        MAYIS: 0,
        HAZIRAN: 0,
        TEMMUZ: 0,
        AGUSTOS: 0,
        EYLUL: 0,
        EKIM: 0,
        KASIM: 0,
        ARALIK: 0,
      };
      this.addPopup = true;
    },
    async selectList() {
      if (this.selectedHead == null || this.selectedHead == "") {
        this.$vs.notify({
          title: "Hata",
          text: "Başlık Seçimi Boş Olamaz..!",
          color: "danger",
          position: "top-center",
        });
        return;
      }
      this.selectedFull = true;
      this.dataSource = new DataSource({
        store: new ArrayStore({
          data: null,
          key: "ID",
        }),
      });
      this.$vs.loading();
      await this.$http
        .get("MountsForYear/GetByRef01?ref01=" + this.selectedHead)
        .then((response) => {
          var satirlar = response.data;

          satirlar.forEach((or) => {
            this.dataSource
              .store()
              .insert(or)
              .then(() => this.dataSource.reload());
          });
          this.$vs.loading.close();
        })
        .catch((er) => {
          this.$vs.loading.close();
          this.$vs.notify({
            title: "Hata",
            text: er.response.data.Message,
            color: "red",
            position: "top-center",
          });
        });
    },
    async editRecord(e) {
      var satir = e.data;

      let newRecordRequest = {
        id: satir.id,
        REFTEXT01: satir.reftexT01,
        REFTEXT02: satir.reftexT02,
        REFTEXT03: satir.reftexT03,
        REFTEXT04: satir.reftexT04,
        REFTEXT05: satir.reftexT05,
        YIL: satir.yil,
        OCAK: satir.ocak,
        SUBAT: satir.subat,
        MART: satir.mart,
        NISAN: satir.nisan,
        MAYIS: satir.mayis,
        HAZIRAN: satir.haziran,
        TEMMUZ: satir.temmuz,
        AGUSTOS: satir.agustos,
        EYLUL: satir.eylul,
        EKIM: satir.ekim,
        KASIM: satir.kasim,
        ARALIK: satir.aralik,
      };

      this.$http
        .put("MountsForYear/Update", newRecordRequest)
        .then((response) => {
          this.$vs.notify({
            title: "Başarılı",
            text: "Güncellendi.",
            color: "success",
            position: "top-center",
          });
          this.$vs.loading.close();
        })
        .catch((error) => {
          this.$vs.loading.close();
          this.$vs.notify({
            title: "Hata",
            text: error.response.data,
            color: "danger",
            position: "top-center",
          });
        });
    },
    async newRequest() {
      this.$vs.loading();
      this.$http
        .post("MountsForYear/Create", this.createModel)
        .then(async (response) => {
          this.$vs.notify({
            title: "Başarılı",
            text: "Kayıt başarılı.",
            color: "success",
            position: "top-center",
          });
          await this.selectList();
          this.addPopup = false;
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

    async basliklariGetir() {
      this.kriterler1 = {
        queryKey: "AylikTabloBaslikSecimleriniGetir",
      };
      await this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then((response) => {
          var satirlar = JSON.parse(response.data.data.dataJson);
          this.basliklar = satirlar;
        });
    },
    async degerSil(satir) {
      this.$vs.dialog({
        type: "confirm",
        color: "danger",
        title: `Satır Sil`,
        text: "Satırı Silmek İstediğinizden Emin misiniz ?",
        acceptText: "Sil",
        cancelText: "Vazgeç",
        accept: async () => {
          this.$vs.loading();
          this.$http
            .delete("MountsForYear/Delete?id=" + satir.id)
            .then((response) => {
              this.$vs.notify({
                title: "Başarılı",
                text: "Satır silindi.",
                color: "success",
                position: "top-center",
              });
              this.dataSource.store().remove(satir.ID);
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
        },
      });
    },
    async temizle() {
      this.selectedFull = false;
      this.dataSource = new DataSource({
        store: new ArrayStore({
          data: null,
          key: "ID",
        }),
      });
    },
  },
};
</script>

<style></style>
