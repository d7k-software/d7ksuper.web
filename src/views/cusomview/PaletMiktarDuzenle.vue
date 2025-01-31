<template>
  <div>
    <div class="vx-row">
      <div class="vx-col w-full lg:w-4/12">
        <div class="vx-row">
          <div class="vx-col w-full lg:w-8/12 mt-6"></div>
          <div class="vx-col w-full lg:w-4/12 mt-6">
            <vs-button
              class="w-full"
              @click="selectList()"
              icon-pack="feather"
              icon="icon-list"
              >Sevk Emirleri
            </vs-button>
          </div>
        </div>
        <div class="vx-row mt-4">
          <div class="vx-col w-full">
            <vs-card> </vs-card>
          </div>
        </div>
      </div>
      <div class="vx-col w-full lg:w-8/12">
        <div class="vx-row">
          <div class="vx-col w-full lg:w-2/12">
            <vs-input
              disabled
              style="color: red"
              class="w-full"
              label="Evrak No"
              v-model="selectedPalet.EVRAKNO"
            />
          </div>
          <div class="vx-col w-full lg:w-2/12">
            <vs-input
              style="color: red"
              class="w-full"
              label="Tarih"
              v-model="selectedPalet.TARIH"
            />
          </div>
          <div class="vx-col w-full lg:w-1/12 mt-2">
            <vs-button
              class="w-full mt-6"
              @click="getPalets()"
              icon-pack="feather"
              icon="icon-list"
              >Paletler
            </vs-button>
          </div>
          <div class="vx-col w-full lg:w-5/12"></div>
          <div class="vx-col w-full lg:w-2/12 mt-2">
            <vs-button
              class="w-full mt-6"
              @click="paletKaydet()"
              icon-pack="feather"
              icon="icon-save"
              >Kaydet
            </vs-button>
          </div>
        </div>
        <div class="vx-row mt-3">
          <div class="vx-col w-full">
            <vs-input
              style="color: red"
              class="w-full"
              label="Açıklama"
              v-model="selectedPalet.ACIKLAMA"
            />
          </div>
        </div>
        <div class="vx-row mt-3">
          <div class="vx-col w-full">
            <b-card style="height: 60vh"> </b-card>
          </div>
        </div>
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
      title="Oluşturulmuş Paletler"
      :active.sync="paletlerPopup"
      style="z-index: 9 !important"
    >
      <div class="vx-row w-full mt-6">
        <div class="vx-col w-full">
          <DxDataGrid
            :data-source="detaySource"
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
              data-field="ACIKLAMA"
              caption="Açıklama"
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
                      @click="selectingPalet(data.data)"
                    ></vs-button>
                  </vx-tooltip>
                </div>
              </div>
            </template>
          </DxDataGrid>
        </div>
      </div>
    </vs-popup>
  </div>
</template>

<script>
import draggable from "vuedraggable";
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
    draggable,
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
      detaySource: new DataSource({
        store: new ArrayStore({
          data: null,
          key: "ID",
        }),
      }),
      sevkPopup: false,
      paletlerPopup: false,
      stickyHeader: true,
      selectMode: "single",
      sevkSatirlar: [],
      Columns: [
        {
          key: "KOD",
          label: "Kod",
          sortable: true,
        },
        {
          key: "AD",
          label: "Ad",
          sortable: false,
        },
        {
          key: "SF_MIKTAR",
          label: "Miktar",
          sortable: false,
        },
        {
          key: "BIRIM",
          label: "Birim",
          sortable: false,
        },
      ],

      isBusy: false,
      pallets: [],
      selectedPalet: {
        EVRAKNO: "",
        TARIH: "",
        ACIKLAMA: "",
      },
    };
  },
  methods: {
    async paletKaydet() {
      console.log(this.selectedPalet);
      console.log(this.pallets);
    },
    async selectedSevk(satir) {
      this.sevkSatirlar = [];
      this.kriterler1 = {
        metin1: satir.EVRAKNO,
        queryKey: "OlusturulmusSevkEmirleriniSatirlariniGetir2",
      };
      await this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then((response) => {
          if (response.status == 200) {
            var satirlar = JSON.parse(response.data.data.dataJson);
            this.sevkSatirlar = satirlar;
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
    async selectingPalet(item) {
      console.log(item);
    },
    async getPalets() {
      this.detaySource = new DataSource({
        store: new ArrayStore({
          data: null,
          key: "ID",
        }),
      });
      this.kriterler1 = {
        queryKey: "OlusturulmusPaletDagitimlariGetir",
      };
      await this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then((response) => {
          if (response.status == 200) {
            var satirlar = JSON.parse(response.data.data.dataJson);
            satirlar.forEach((or) => {
              this.detaySource
                .store()
                .insert(or)
                .then(() => this.detaySource.reload());
            });
            this.paletlerPopup = true;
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
  },
};
</script>

<style></style>
