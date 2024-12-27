<template>
  <div>
    <div class="vx-row mb-5">
      <div class="vx-col w-full lg:w-7/12"></div>
      <div class="vx-col w-full lg:w-3/12">
        <label>İş Emri Ara</label>
        <v-select
          @input="kodAdSourceCikis"
          :filterable="false"
          :options="uretimEmriList"
          :getOptionLabel="(uretimEmriList) => uretimEmriList.KOD"
          @search="onSearch"
          v-model="uretimDetay"
        >
          <template slot="no-options">Üretim Ara</template>
          <template slot="option" slot-scope="option">
            <div class="d-center">
              <b>{{ option["ISEMRI"] }}</b>
            </div>
          </template>
          <template slot="selected-option" slot-scope="option">
            <div class="selected d-center">{{ option["ISEMRI"] }}</div>
          </template>
        </v-select>
      </div>
      <div class="vx-col w-full lg:w-2/12 mt-1">
        <vs-button
          color="danger"
          icon="icon-trash"
          icon-pack="feather"
          class="w-full mt-6"
          @click="temizle()"
          >Temizle
        </vs-button>
      </div>
    </div>
    <div class="vx-row">
      <div class="vx-col w-full lg:w-10/12"></div>
      <div class="vx-col w-full lg:w-2/12">
        <vs-button
          color="success"
          icon="icon-plus"
          icon-pack="feather"
          class="w-full mt-6"
          @click="satirEkle()"
          :disabled="selectedQuality == null"
          >Satır Ekle
        </vs-button>
      </div>
    </div>
    <div class="vx-row mt-3">
      <div class="vx-col w-full lg:w-3/12">
        <b-card>
          <div class="table-container">
            <b-table
              :busy="isBusy"
              class="fixed-height-table"
              :striped="false"
              :bordered="true"
              :items="kaliteParameters"
              :fields="kaliteColumns"
              responsive
              :sticky-header="stickyHeader"
              :select-mode="selectMode"
              selectable
              @row-selected="onRowSelected"
              outlined
              ><template #table-busy>
                <div class="text-center text-danger my-2">
                  <b-spinner class="align-middle"></b-spinner>
                  <strong>Loading...</strong>
                </div>
              </template>
            </b-table>
          </div>
        </b-card>
      </div>
      <div class="vx-col w-full lg:w-9/12">
        <b-card>
          <DxDataGrid
            :data-source="dataSource"
            height="45vh"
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
            @row-inserted="newRecord"
          >
            <DxPaging :enabled="false" />
            <DxFilterRow :visible="true" />
            <DxColumnFixing :enabled="false" />
            <DxGroupPanel :visible="false" />
            <DxHeaderFilter :visible="true" />
            <DxGrouping :auto-expand-all="false" />

            <DxEditing :allow-adding="false" mode="widget" />
            <DxPopup
              :show-title="true"
              :width="640"
              :height="480"
              title="Kalite Giriş"
            />
            <DxColumn
              data-field="DEGER"
              caption="Değer"
              format="#,##0.###"
              data-type="number"
              :allow-editing="false"
            />
            <DxColumn
              width="180px"
              data-field="BIRIM"
              caption="Birim"
              :allow-editing="false"
            />
            <DxColumn
              width="160px"
              data-field="TARIH"
              caption="Tarih"
              data-type="datetime"
              format="dd/MM/yyyy HH:mm"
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
                <div class="vx-col w-full lg:w-6/12">
                  <vx-tooltip text="Güncelle">
                    <vs-button
                      radius
                      size="small"
                      color="warning"
                      type="filled"
                      icon-pack="feather"
                      icon="icon-edit"
                    ></vs-button>
                  </vx-tooltip>
                </div>
                <div class="vx-col w-full lg:w-6/12">
                  <vx-tooltip text="Sil">
                    <vs-button
                      radius
                      size="small"
                      color="danger"
                      type="filled"
                      icon-pack="feather"
                      icon="icon-trash"
                    ></vs-button>
                  </vx-tooltip>
                </div>
              </div>
            </template>
          </DxDataGrid>
        </b-card>
      </div>
    </div>
    <vs-popup
      class="holamundo"
      title="Kalite Değer Girişi"
      :active.sync="QtypeModal0"
    >
      <div class="vx-row mb-5">
        <div class="vx-col w-full lg:w-10/12"></div>
        <div class="vx-col w-full lg:w-2/12">
          <vs-button
            color="danger"
            icon="icon-print"
            icon-pack="feather"
            class="w-full mt-6"
            @click="Qtype0Send()"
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
      dataSource: new DataSource({
        store: new ArrayStore({
          data: null,
          key: "ID",
        }),
      }),
      isBusy: false,
      modes: ["multi", "single", "range"],
      selectMode: "single",
      stickyHeader: true,
      selectedQuality: null,
      uretimDetay: "",
      //
      QtypeModal0: false,
      QType0: {
        itemRef: 0,
        ficheRef: 0,
        sttransRef: 0,
        qcsetRef: 0,
        qccodeRef: 0,
        qcasgnlogicalRef: 0,
        qcRevno: 0,
        qValue: 0,
        confirmed: 0,
        qDate: new Date(),
        lineXP: "",
      },
      QtypeModal1: false,
      //
      uretimEmriList: [],
      kaliteParameters: [],
      kaliteColumns: [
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
      ],
    };
  },
  methods: {
    // Kalite giriş 1
    async Qtype1Send() {},
    // Kalite giriş 0
    async Qtype0Send() {
      var request = {
        queryKey: "UretimEmriKaliteGirişQtype0",
        args: [
          {
            key: "@ITEMREF",
            value: this.QType0.itemRef.toString(),
          },
          {
            key: "@FICHEREF",
            value: this.QType0.ficheRef.toString(),
          },
          {
            key: "@STTRANSREF",
            value: this.QType0.sttransRef.toString(),
          },
          {
            key: "@QCSETREF",
            value: this.QType0.qcsetRef.toString(),
          },
          {
            key: "@QCCODEREF",
            value: this.QType0.qccodeRef.toString(),
          },
          {
            key: "@QCASGNLOGICREF",
            value: this.QType0.qcasgnlogicalRef.toString(),
          },
          {
            key: "@QCREVNO",
            value: this.QType0.qcRevno.toString(),
          },
          {
            key: "@QVALUE",
            value: this.QType0.qValue.toString(),
          },
          {
            key: "@CONFIRMED",
            value: this.QType0.confirmed.toString(),
          },
          {
            key: "@QDATE",
            value: this.QType0.qDate, //moment(this.QType0.qDate, "DD/MM/YYYY - HH:mm:ss").format("YYYY-MM-DD HH:mm:ss")
          },
          {
            key: "@LINEEXP",
            value: this.QType0.lineXP,
          },
        ],
      };
      console.log(request);
    },

    async satirEkle() {
      // moment(new Date()).format("YYYY-MM-DD HH:mm:ss");

      console.log("selectedQuality ()=>", this.selectedQuality);
      if (this.selectedQuality.QTYPE == 0) {
        this.QType0 = {
          itemRef: this.uretimDetay.OPERTIONREF,
          ficheRef: this.uretimDetay.PRODORFREF,
          sttransRef: this.uretimDetay.DISPLINEREF,
          qcsetRef: this.uretimDetay.QCCSETREF,
          qccodeRef: this.selectedQuality.LINEREF,
          qcasgnlogicalRef: this.selectedQuality.QCASGNLOGICALREF,
          qcRevno: this.selectedQuality.REVISIONNO,
          qValue: 0,
          confirmed: 1,
          qDate: moment(new Date()).format("YYYY-MM-DD HH:mm:ss"),
          lineXP: "",
        };
        console.log(this.QType0);
        this.QtypeModal0 = true;
      } else if (this.selectedQuality.QTYPE == 1) {
        this.QtypeModal1 = true;
      }
    },

    async onRowSelected(items) {
      console.log("items ()=>", items);
      this.selectedQuality = items[0];
      console.log("selectedQuality ()=>", this.selectedQuality);
      console.log("uretimDetay ()=>", this.uretimDetay);

      this.dataSource = new DataSource({
        store: new ArrayStore({
          data: null,
          key: "ID",
        }),
      });
      if (items.length > 0) {
        this.$vs.loading();
        this.kriterler1 = {
          metin1: this.uretimDetay.PRODORFREF.toString(),
          metin2: this.selectedQuality.LINEREF.toString(),
          queryKey: "UretimEmriKaliteParametreGirisleriGetir",
        };
        await this.$http
          .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
          .then((response) => {
            if (response.status == 200) {
              var satirlar = JSON.parse(response.data.data.dataJson);
              console.log("satirlar ()=>", satirlar);
              satirlar.forEach((or) => {
                this.dataSource
                  .store()
                  .insert(or)
                  .then(() => this.dataSource.reload());
              });
            }
            this.$vs.loading.close();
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
    },
    // Tezgah Süreleri
    async tezgahlariGetir(urtKod) {
      this.kriterler1 = {
        metin1: urtKod,
        queryKey: "xx",
      };
      await this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then((response) => {
          if (response.status == 200) {
            var satirlar = JSON.parse(response.data.data.dataJson);
            console.log(satirlar);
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
    async tezgahSil(satir) {
      this.$vs.dialog({
        type: "confirm",
        color: "danger",
        title: `Satır Sil`,
        text: "Silmek istediğinizden eminmisiniz.",
        acceptText: "Sil",
        cancelText: "Vazgeç",
        accept: async () => {
          this.$vs.loading();
          this.kriterler1 = {
            metin1: xx,
            metin2: xx,
            queryKey: "xx",
          };
          await this.$http
            .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
            .then((response) => {})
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
    onSearch(search, loading) {
      if (search.trim().length >= 6) {
        loading(true);
        this.search(loading, search, this);
      }
    },
    search(loading, search) {
      this.kriterler1 = {
        metin1: search,
        queryKey: "KaliteUretimEmriDetayGetir",
      };
      this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then((res) => {
          this.uretimEmriList = JSON.parse(res.data.data.dataJson);
          loading(false);
        });
    },
    async kodAdSourceCikis() {
      if (this.uretimDetay == null) {
        this.$vs.notify({
          title: "Hata",
          text: "İş Emri Seçimi Yapılı Değil..!",
          color: "red",
          position: "top-center",
        });
        return;
      }
      this.isBusy = true;
      this.kriterler1 = {
        metin1: this.uretimDetay.QCCSETREF.toString(),
        queryKey: "UretimEmriKaliteParametreleriniGetir",
      };
      await this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then((response) => {
          if (response.status == 200) {
            var satirlar = JSON.parse(response.data.data.dataJson);
            this.kaliteParameters = satirlar;
            this.isBusy = false;
            console.log("kaliteParameters ()=>", this.kaliteParameters);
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
      this.uretimDetay = null;
      this.uretimEmriList = [];
      this.kaliteParameters = [];
      this.selectedQuality = null;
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

<style>
.table-container {
  height: 45vh; /* Sabit yükseklik */
  overflow: auto; /* İçerik taşarsa kaydırma */
  border: 1px solid #ccc; /* Kenarlık ekledik */
  border-radius: 4px;
}

.fixed-height-table {
  min-height: 100%;
  margin: 0;
}

.empty-table-message {
  text-align: center;
  padding: 20px;
  color: #888;
  font-style: italic;
}
</style>
