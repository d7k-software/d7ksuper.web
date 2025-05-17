<template>
  <div>
    <div class="vx-row">
      <div class="vx-col w-full lg:w-2/12">
        <vs-input class="w-full" label="Kod" v-model="jobModel.KOD" disabled />
      </div>
      <div class="vx-col w-full lg:w-4/12">
        <vs-input class="w-full" label="Ad" v-model="jobModel.AD" disabled />
      </div>
      <div class="vx-col w-full lg:w-2/12">
        <vs-input
          class="w-full"
          label="Pln. Mik."
          v-model="jobModel.PLANLANAN_MIKTAR"
          disabled
        />
      </div>
      <div class="vx-col w-full lg:w-2/12">
        <vs-input
          class="w-full"
          label="Urt. Mik."
          v-model="jobModel.URETILEN_MIKTAR"
          disabled
        />
      </div>
      <div class="vx-col w-full lg:w-2/12">
        <vs-input
          class="w-full"
          label="Birim"
          v-model="jobModel.BIRIM"
          disabled
        />
      </div>
    </div>
    <div class="vx-row mt-1">
      <div class="vx-col w-full lg:w-2/12 mt-3">
        <vs-button
          color="danger"
          class="w-full mt-4"
          icon-pack="feather"
          icon="icon-trash"
          @click="temizle()"
          >Temizle
        </vs-button>
      </div>
      <div class="vx-col w-full lg:w-2/12"></div>
      <div class="vx-col w-full lg:w-2/12"></div>
      <div class="vx-col w-full lg:w-4/12">
        <vs-input class="w-full" label="İş Emri Seçimi" v-model="selectedJob" />
      </div>
      <div class="vx-col w-full lg:w-2/12 mt-3" style="float: right !important">
        <vs-button
          color="success"
          class="w-full mt-4"
          icon-pack="feather"
          icon="icon-refresh-ccw"
          @click="jobDetay()"
          >Getir
        </vs-button>
      </div>
    </div>

    <div class="vx-row mt-2">
      <div class="vx-col w-full">
        <DxDataGrid
          :data-source="dataSource"
          height="65vh"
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
          <DxColumnFixing :enabled="true" />
          <DxColumnChooser :enabled="true" />
          <DxGroupPanel :visible="false" />
          <DxHeaderFilter :visible="true" />
          <DxFilterRow :visible="true" />
          <DxFilterPanel :visible="true" />
          <DxGrouping :auto-expand-all="false" />
          <DxExport :enabled="true" :allow-export-selected-data="true" />
          <DxEditing
            :allow-updating="false"
            :allow-adding="false"
            :allow-deleting="false"
            mode="cell"
          />

          <DxColumn
            data-field="KOD"
            caption="Stok Kodu"
            :allow-editing="false"
          />
          <DxColumn data-field="AD" caption="Stok Adı" :allow-editing="false" />

          <DxColumn
            data-field="IHTIYAC_MIKTAR"
            caption="İht. Mik."
            data-type="number"
            format="#,##0.###"
            :allow-editing="false"
          />
          <DxColumn
            data-field="GERCEKLESEN_URETIME_IHTIYAC_MIKTAR"
            caption="Ger. iht. Mik."
            data-type="number"
            format="#,##0.###"
            :allow-editing="false"
          />
          <DxColumn
            data-field="TUKETILEN_MIKTAR"
            caption="Tük. Mik."
            data-type="number"
            format="#,##0.###"
            :allow-editing="false"
          />
          <DxColumn data-field="BIRIM" caption="Birim" :allow-editing="false" />
          <DxColumn data-field="DURUM" caption="Durum" :allow-editing="false" />
          <DxColumn
            data-field="ACIKLAMA"
            caption="Açıklama"
            :allow-editing="false"
          />
          <DxColumn
            :width="120"
            :fixed="true"
            fixedPosition="right"
            caption="İşlemler"
            alignment="right"
            cell-template="duzenleSatir"
          />
          <template #duzenleSatir="{ data }">
            <div class="vx-row" style="margin: auto; width: 120px; float: left">
              <vx-tooltip
                text="Detay"
                style="margin-left: 5px; margin-right: 5px"
              >
                <vs-button
                  size="small"
                  color="danger"
                  @click="detay(data.data)"
                  icon-pack="feather"
                  icon="icon-search"
                ></vs-button>
              </vx-tooltip>
            </div>
          </template>
        </DxDataGrid>
      </div>
    </div>
    <vs-popup fullscreen title="Detay" :active.sync="detayPopup">
      <div class="vx-row">
        <div class="vx-col w-full">
          <DxDataGrid
            :data-source="detaySource"
            height="50vh"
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
            <DxColumnFixing :enabled="true" />
            <DxColumnChooser :enabled="true" />
            <DxGroupPanel :visible="false" />
            <DxHeaderFilter :visible="true" />
            <DxFilterRow :visible="true" />
            <DxFilterPanel :visible="true" />
            <DxGrouping :auto-expand-all="false" />
            <DxExport :enabled="true" :allow-export-selected-data="true" />
            <DxEditing
              :allow-updating="false"
              :allow-adding="false"
              :allow-deleting="false"
              mode="cell"
            />
            <DxColumn
              data-field="SARFFISI"
              caption="DocNo"
              :allow-editing="false"
            />
            <DxColumn
              data-field="LOTNUMBER"
              caption="Lot No"
              :allow-editing="false"
            />
            <DxColumn
              data-field="SERINO"
              caption="Seri No"
              :allow-editing="false"
            />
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
              data-field="SF_MIKTAR"
              caption="Miktar"
              data-type="number"
              format="#,##0.###"
              :allow-editing="false"
            />

            <DxColumn
              data-field="BIRIM"
              caption="Birim"
              :allow-editing="false"
            />

            <DxColumn
              data-field="ACIKLAMA"
              caption="Açıklama"
              :allow-editing="false"
            />
            <DxSummary>
              <DxTotalItem
                column="SF_MIKTAR"
                value-format="#,##0.###"
                summary-type="sum"
                display-format="Toplam: {0}"
                alignment="right"
              />
            </DxSummary>
          </DxDataGrid>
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
import DataSource from "devextreme/data/data_source";
import ArrayStore from "devextreme/data/array_store";
import vSelect from "vue-select";

export default {
  props: ["url", "comp"],

  components: {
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
    vSelect,
    moment,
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
      selectedJob: "",
      detayPopup: false,
      jobModel: {
        PLANLANAN_MIKTAR: 0,
        URETILEN_MIKTAR: 0,
        KOD: "",
        JOBNO: "",
        BIRIM: "",
        AD: "",
      },
    };
  },

  methods: {
    async detay(row) {
      //IsEmriFazlaTuketimDetayGetir
      this.detaySource = new DataSource({
        store: new ArrayStore({
          data: null,
          key: "ID",
        }),
      });

      this.$vs.loading();

      this.kriterler1 = {
        metin1: this.selectedJob.trim(),
        metin2: row.KOD,
        queryKey: "IsEmriFazlaTuketimDetayGetir",
      };

      await this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then(async (response) => {
          if (response.status == 200) {
            var satirlar = JSON.parse(response.data.data.dataJson);
            satirlar.forEach((or) => {
              or.AD = row.AD;
              this.detaySource
                .store()
                .insert(or)
                .then(() => this.detaySource.reload());
            });
            this.detayPopup = true;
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
    async jobDetay() {
      if (this.selectedJob == "" || this.selectedJob == null) {
        this.$vs.notify({
          title: "Hata",
          text: "İş Emri Seçili Değil..!",
          color: "red",
          position: "top-center",
        });
        return;
      }

      this.$vs.loading();

      this.kriterler1 = {
        metin1: this.selectedJob.trim(),
        queryKey: "IsEmriFazlaTuketimEvraklariGetir",
      };

      await this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then(async (response) => {
          if (response.status == 200) {
            var satirlar = JSON.parse(response.data.data.dataJson);
            if (satirlar.length > 0) {
              this.jobModel = {
                PLANLANAN_MIKTAR: satirlar[0].PLANLANAN_MIKTAR,
                URETILEN_MIKTAR: satirlar[0].URETILEN_MIKTAR,
                KOD: satirlar[0].KOD,
                JOBNO: satirlar[0].JOBNO,
                BIRIM: satirlar[0].BIRIM,
                AD: satirlar[0].AD,
              };
              await this.listele();
            } else {
              this.$vs.notify({
                title: "Hata",
                text: "İş Emri Bulunamadı..!",
                color: "red",
                position: "top-center",
              });
            }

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
    async listele() {
      this.dataSource = new DataSource({
        store: new ArrayStore({
          data: null,
          key: "ID",
        }),
      });

      this.$vs.loading();

      this.kriterler1 = {
        metin1: this.selectedJob.trim(),
        queryKey: "IsEmriFazlaTuketimSatirlarGetir",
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
      this.jobModel = {
        PLANLANAN_MIKTAR: 0,
        URETILEN_MIKTAR: 0,
        KOD: "",
        JOBNO: "",
        BIRIM: "",
        AD: "",
      };
      this.detayPopup = false;
      this.selectedJob = "";
      this.dataSource = new DataSource({
        store: new ArrayStore({
          data: null,
          key: "ID",
        }),
      });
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

<style lang="scss">
@import "@/assets/scss/vuexy/pages/profile.scss";
</style>
