<template>
  <div>
    <div class="vx-row">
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
      <div class="vx-col w-full lg:w-6/12"></div>
      <div class="vx-col w-full lg:w-2/12">
        <vs-button
          color="warning"
          icon="icon-plus"
          icon-pack="feather"
          class="lg:w-full mt-6"
          @click="addPopupMethod()"
          >Ekle
        </vs-button>
      </div>
      <div class="vx-col w-full lg:w-2/12">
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
          height="550px"
        >
          <DxEditing
            :allow-updating="false"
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
            data-field="refnuM01"
            caption="Yıl"
            data-type="number"
            :allow-editing="false"
            :visible="true"
          />
          <DxColumn
            data-field="reftexT04"
            caption="Hatlar"
            :allow-editing="false"
            :visible="true"
          />

          <DxColumn
            data-field="refnuM02"
            caption="Vardiya Kapasite"
            data-type="number"
            :allow-editing="false"
            :visible="true"
          />
          <DxColumn
            data-field="reftexT03"
            caption="Birim"
            :allow-editing="false"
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
      title="Aylık Kapasite Girişi"
      :active.sync="addPopup"
    >
      <div class="vx-row mb-5">
        <div class="vx-col w-full lg:w-3/12">
          <vs-select
            autocomplete
            class="selectExample w-full"
            label="Yıl Seçiniz"
            v-model="createModel.REFNUM01"
          >
            <vs-select-item :value="2023" text="2023" />
            <vs-select-item :value="2024" text="2024" />
            <vs-select-item :value="2025" text="2025" />
            <vs-select-item :value="2026" text="2026" />
            <vs-select-item :value="2027" text="2027" />
            <vs-select-item :value="2028" text="2028" />
          </vs-select>
        </div>
        <div class="vx-col w-full lg:w-3/12"></div>
      </div>
      <div class="vx-row mb-5">
        <div class="vx-col w-full lg:w-3/12">
          <vs-select
            class="w-full"
            autocomplete
            label="Hat Seçimi"
            v-model="createModel.REFTEXT04"
            :options="hatlar"
          >
            <vs-select-item
              :key="index"
              :value="item.KOD"
              :text="item.AD"
              v-for="(item, index) in hatlar"
            />
          </vs-select>
        </div>
        <div class="vx-col w-full lg:w-3/12">
          <vs-input
            class="w-full"
            label="Kapasite Miktarı"
            v-model="createModel.REFNUM02"
            type="number"
          />
        </div>
        <div class="vx-col w-full lg:w-3/12">
          <vs-select
            class="w-full"
            autocomplete
            label="Birim"
            v-model="createModel.REFTEXT03"
            :options="birimler"
          >
            <vs-select-item
              :key="index"
              :value="item.KOD"
              :text="item.AD"
              v-for="(item, index) in birimler"
            />
          </vs-select>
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
      role: "VARDIYAKAPASITEDEGERI",
      selectedYears: new Date().getFullYear(),

      birimler: [],
      hatlar: [],
      createModel: {
        REFTEXT01: "VARDIYAKAPASITEDEGERI",
        REFTEXT02: "VARDIYAKAPASITEDEGERI",
        REFTEXT03: "", // Birim
        REFTEXT04: "", // Hat
        REFNUM01: new Date().getFullYear(),
        REFNUM02: 0, // Kapasite mik
      },
      addPopup: false,
    };
  },
  async created() {
    this.selectList();
    this.birimleriGetir();
    this.hatlariGetir();
  },
  methods: {
    async addPopupMethod() {
      this.createModel = {
        REFTEXT01: "VARDIYAKAPASITEDEGERI",
        REFTEXT02: "VARDIYAKAPASITEDEGERI",
        REFTEXT03: "",
        REFTEXT04: "",
        REFNUM01: new Date().getFullYear(),
        REFNUM02: 0,
      };
      this.addPopup = true;
    },
    async selectList() {
      this.dataSource = new DataSource({
        store: new ArrayStore({
          data: null,
          key: "ID",
        }),
      });
      this.$vs.loading();
      await this.$http
        .get(
          "GenelAmacli/GetByRef02?ref01=" + this.role + "&ref02=" + this.role
        )
        .then((response) => {
          var satirlar = response.data;
          console.log(satirlar);

          satirlar.forEach((or) => {
            if (or.refnuM01 == this.selectedYears) {
              this.dataSource
                .store()
                .insert(or)
                .then(() => this.dataSource.reload());
            }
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
    async newRequest() {
      if (
        this.createModel.REFNUM01 == null ||
        this.createModel.REFNUM01 == ""
      ) {
        this.$vs.notify({
          title: "Hata",
          text: "Yıl Seçimi Boş Olamaz..!",
          color: "danger",
          position: "top-center",
        });
        return;
      }
      if (
        this.createModel.REFNUM02 == null ||
        this.createModel.REFNUM02 == ""
      ) {
        this.$vs.notify({
          title: "Hata",
          text: "Kapasite Değeri Boş Olamaz..!",
          color: "danger",
          position: "top-center",
        });
        return;
      }
      if (
        this.createModel.REFTEXT04 == null ||
        this.createModel.REFTEXT04 == ""
      ) {
        this.$vs.notify({
          title: "Hata",
          text: "Hat Seçimi Boş Olamaz..!",
          color: "danger",
          position: "top-center",
        });
        return;
      }
      if (
        this.createModel.REFTEXT03 == null ||
        this.createModel.REFTEXT03 == ""
      ) {
        this.$vs.notify({
          title: "Hata",
          text: "Birim Boş Olamaz..!",
          color: "danger",
          position: "top-center",
        });
        return;
      }

      this.$vs.loading();
      this.$http
        .post("GenelAmacli/Create", this.createModel)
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
    async birimleriGetir() {
      this.kriterler1 = {
        queryKey: "BirimSecimleriniGetir",
      };
      await this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then((response) => {
          var satirlar = JSON.parse(response.data.data.dataJson);
          this.birimler = satirlar;
        });
    },
    async hatlariGetir() {
      this.kriterler1 = {
        queryKey: "HatSecimleriniGetir",
      };
      await this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then((response) => {
          var satirlar = JSON.parse(response.data.data.dataJson);
          this.hatlar = satirlar;
        });
    },
    async degerSil(satir) {
      console.log(satir);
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
            .delete("GenelAmacli/Delete?id=" + satir.id)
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
  },
};
</script>

<style></style>
