<template>
  <div>
    <div class="vx-row mb-5">
      <div class="vx-col w-full lg:w-2/12">
        <vs-input
          class="w-full"
          disabled
          v-model="uretimKod"
          style="color: red"
          label="Ürün Kod"
        />
      </div>
  
      <div class="vx-col w-full lg:w-2/12">
        <vs-input
          class="w-full"
          disabled
          v-model="tezgah"
          style="color: red"
          label="Tezgah"
        />
      </div>
      <div class="vx-col w-full lg:w-2/12"></div>
      <div class="vx-col w-full lg:w-4/12">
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
      <div class="vx-col w-full lg:w-4/12">
        <vs-input
          class="w-full"
          disabled
          v-model="uretimAd"
          style="color: red"
          label="Ürün Ad"
        />
      </div>
      <div class="vx-col w-full lg:w-6/12"></div>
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
          <!-- Arama Alanı -->
          <div class="mb-3">
            <b-form-group label="Ad ile Ara:" label-for="search-input">
              <b-form-input
                id="search-input"
                v-model="searchText"
                placeholder="Kalite parametresi adı ile arama yapın..."
                type="text"
                size="sm"
              ></b-form-input>
            </b-form-group>
          </div>
          <div class="table-container">
            <table class="fixed-height-table custom-table">
              <thead>
                <tr>
                  <th
                    v-for="column in kaliteColumns"
                    :key="column.key"
                    :class="{ 'is-sortable': column.sortable }"
                  >
                    {{ column.label }}
                  </th>
                </tr>
              </thead>
              <tbody>
                <tr v-if="isBusy">
                  <td :colspan="kaliteColumns.length" class="text-center text-danger">
                    Loading...
                  </td>
                </tr>
                <tr
                  v-for="item in filteredKaliteParameters"
                  :key="item.LINEREF || item.KOD"
                  :class="{
                    'table-row-selected':
                      selectedQuality && selectedQuality.LINEREF === item.LINEREF
                  }"
                  @click="onRowClick(item)"
                >
                  <td>{{ item.KOD }}</td>
                  <td>{{ item.AD }}</td>
                </tr>
                <tr v-if="!isBusy && filteredKaliteParameters.length === 0">
                  <td :colspan="kaliteColumns.length" class="empty-table-message">
                    Kayıt bulunamadı.
                  </td>
                </tr>
              </tbody>
            </table>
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
              width="180px"
              data-field="QTYPE"
              caption="Type"
              :allow-editing="false"
              :visible="false"
            />

            <DxColumn
              data-field="DEGER"
              caption="Değer"
              :allow-editing="false"
              cell-template="degerTemplate"
            />

            <template #degerTemplate="{ data }">
              <span v-if="data.data.QTYPE !== 1">
                {{ data.data.DEGER }}
              </span>
              <span v-else>
                {{ getFilter(data.data.QCVALREF) }}
              </span>
            </template>

            <DxColumn
              width="180px"
              data-field="BIRIM"
              caption="Birim"
              :allow-editing="false"
              cell-template="birimTemplate"
            />

            <template #birimTemplate="{ data }">
              <span v-if="data.data.QTYPE !== 1">
                {{ data.data.BIRIM }}
              </span>
            </template>

            <DxColumn
              width="160px"
              data-field="TARIH"
              caption="Tarih"
              data-type="datetime"
              format="dd/MM/yyyy HH:mm"
              sort-order="asc"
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
                  <!-- <vx-tooltip text="Güncelle">
                    <vs-button
                      radius
                      size="small"
                      color="warning"
                      type="filled"
                      icon-pack="feather"
                      icon="icon-edit"
                    ></vs-button>
                  </vx-tooltip> -->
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
                      @click="QualitySil(data.data)"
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
      style="z-index: 50 !important"
      class="holamundo"
      title="Kalite Değer Girişi"
      :active.sync="QtypeModal0"
    >
      <div class="vx-row mb-5">
        <div class="vx-col w-full lg:w-4/12">
          <b-card>
            <h5>
              Asgari Değer:
              <b style="color: red">
                {{
                  selectedQuality && selectedQuality.MINVAL
                    ? selectedQuality.MINVAL
                    : "-"
                }}

                {{
                  selectedQuality && selectedQuality.QUNIT
                    ? selectedQuality.QUNIT
                    : ""
                }}
              </b>
            </h5>
          </b-card>
        </div>
        <div class="vx-col w-full lg:w-4/12">
          <b-card>
            <h5>
              Nominal Değer:
              <b style="color: green">
                {{
                  selectedQuality && selectedQuality.NOMVAL
                    ? selectedQuality.NOMVAL
                    : "-"
                }}
                {{
                  selectedQuality && selectedQuality.QUNIT
                    ? selectedQuality.QUNIT
                    : ""
                }}
              </b>
            </h5>
          </b-card>
        </div>
        <div class="vx-col w-full lg:w-4/12">
          <b-card>
            <h5>
              Azami Değer:
              <b style="color: red">
                {{
                  selectedQuality && selectedQuality.MAXVAL
                    ? selectedQuality.MAXVAL
                    : "-"
                }}
                {{
                  selectedQuality && selectedQuality.QUNIT
                    ? selectedQuality.QUNIT
                    : ""
                }}
              </b>
            </h5>
          </b-card>
        </div>
      </div>
      <div class="vx-row mb-6">
        <div class="vx-col w-full lg:w-2/12">
          <vs-input
            label="Değer"
            type="number"
            v-model="QType0.qValue"
            class="w-full"
          />
        </div>

        <div class="vx-col w-full lg:w-5/12">
          <vs-input label="Açıklama" v-model="QType0.lineXP" class="w-full" />
        </div>
        <div class="vx-col w-full lg:w-3/12">
          <label for="">Tarih</label>
          <DxDateBox
            style="z-index: 100 !important"
            placeholder="Tarih"
            :value="new Date()"
            type="datetime"
            v-model="QType0.qDate"
          />
        </div>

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
    <vs-popup
      style="z-index: 50 !important"
      class="holamundo"
      title="Kalite Değer Girişi"
      :active.sync="QtypeModal1"
    >
      <div class="vx-row mb-5">
        <div class="vx-col w-full lg:w-8/12">
          <b-card>
            <h5>
              Olması Gereken Değer:
              <b style="color: green">
                {{
                  selectedQuality && selectedQuality.QCLNAME
                    ? selectedQuality.QCLNAME
                    : ""
                }}
              </b>
            </h5>
          </b-card>
        </div>
        <div class="vx-col w-full lg:w-4/12">
          <label for="">Tarih</label>
          <DxDateBox
            style="z-index: 100 !important"
            placeholder="Tarih"
            :value="new Date()"
            type="datetime"
            v-model="QType1.qDate"
          />
        </div>
      </div>
      <div class="vx-row mb-6">
        <div class="vx-col w-full lg:w-5/12">
          <vs-select
            class="w-full"
            autocomplete
            label="Değer"
            v-model="QType1.qcvalref"
            :options="QtypeRequestList"
          >
            <vs-select-item
              :key="index"
              :value="item.LOGICALREF"
              :text="item.QCLVALAD"
              v-for="(item, index) in QtypeRequestList"
            />
          </vs-select>
        </div>

        <div class="vx-col w-full lg:w-5/12">
          <vs-input label="Açıklama" v-model="QType1.lineXP" class="w-full" />
        </div>

        <div class="vx-col w-full lg:w-2/12">
          <vs-button
            color="danger"
            icon="icon-print"
            icon-pack="feather"
            class="w-full mt-6"
            @click="Qtype1Send()"
            >Kaydet
          </vs-button>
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
      uretimKod: "",
      uretimAd: "",
      tezgah: "",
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
      QType1: {
        itemRef: 0,
        ficheRef: 0,
        sttransRef: 0,
        qcsetRef: 0,
        qccodeRef: 0,
        qcvalref: 0, // kalite seçimi logical ref
        qcasgnlogicalRef: 0,
        qcRevno: 0,
        confirmed: 0,
        qDate: new Date(),
        lineXP: "",
      },
      QtypeModal1: false,
      QtypeRequestList: [],
      //
      uretimEmriList: [],
      kaliteParameters: [],
      searchText: "", // Arama metni için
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

  computed: {
    filteredKaliteParameters() {
      if (!this.searchText) {
        return this.kaliteParameters;
      }
      return this.kaliteParameters.filter(item => 
        item.AD && item.AD.toLowerCase().includes(this.searchText.toLowerCase())
      );
    }
  },

  methods: {
    onRowClick(item) {
      this.onRowSelected([item]);
    },
    getFilter(deger) {
      const item = this.QtypeRequestList.find(
        (element) => element.LOGICALREF === deger
      );
      return item ? item.QCLVALAD : "Yükleniyor";
    },
    // Kalite giriş 1
    async Qtype1Send() {
      if (
        this.QType1.qcvalref == "" ||
        this.QType1.qcvalref == null ||
        this.QType1.qcvalref < 0
      ) {
        this.$vs.notify({
          title: "Hata",
          text: "Değer Girişi Boş olamaz..!",
          color: "red",
          position: "top-center",
        });
        return;
      }
      var statu = this.QtypeRequestList.filter(
        (s) => s.LOGICALREF == this.QType1.qcvalref
      );
      if (statu != null) {
        if (statu[0].QCLVALKOD == "RED") {
          this.QType1.confirmed = 0;
        } else {
          this.QType1.confirmed = 1;
        }
      }

      var request = {
        queryKey: "UretimEmriKaliteGirişQtype1",
        args: [
          {
            key: "@ITEMREF",
            value: this.QType1.itemRef.toString(),
          },
          {
            key: "@FICHEREF",
            value: this.QType1.ficheRef.toString(),
          },
          {
            key: "@STTRANSREF",
            value: this.QType1.sttransRef.toString(),
          },
          {
            key: "@QCSETREF",
            value: this.QType1.qcsetRef.toString(),
          },
          {
            key: "@QCCODEREF",
            value: this.QType1.qccodeRef.toString(),
          },
          {
            key: "@QCVALREF",
            value: this.QType1.qcvalref.toString(),
          },
          {
            key: "@QCASGNLOGICREF",
            value: this.QType1.qcasgnlogicalRef.toString(),
          },
          {
            key: "@QCREVNO",
            value: this.QType1.qcRevno.toString(),
          },
          {
            key: "@CONFIRMED",
            value: this.QType1.confirmed.toString(),
          },
          {
            key: "@QDATE",
            value: moment(this.QType1.qDate).format("YYYY-MM-DD HH:mm:ss"), //moment(this.QType0.qDate, "DD/MM/YYYY - HH:mm:ss").format("YYYY-MM-DD HH:mm:ss")
          },
          {
            key: "@LINEEXP",
            value: this.QType1.lineXP,
          },
        ],
      };
      this.$vs.loading();
      this.$http
        .post("v1/Dynamic/GetAllWithParams", request)
        .then((response) => {
          if (response.status == 200) {
            this.$vs.loading.close();
            var cevap = JSON.parse(response.data.data.dataJson);
            var id = cevap[0].ID;
            this.dataSource
              .store()
              .insert({
                TARIH: moment(this.QType1.qDate).format("YYYY-MM-DD HH:mm:ss"),
                ACIKLAMA: this.QType1.lineXP,
                BIRIM: "",
                DEGER: this.QType1.qcvalref,
                QCVALREF: this.selectedQuality.QCVALREF,
                QTYPE: 0,
                ID: id,
              })
              .then(() => this.dataSource.reload());
            this.QtypeModal1 = false;
          }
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
    // Kalite giriş 0
    async Qtype0Send() {
      if (
        this.QType0.qValue == "" ||
        this.QType0.qValue == null ||
        this.QType0.qValue < 0
      ) {
        this.$vs.notify({
          title: "Hata",
          text: "Değer Girişi Boş olamaz..!",
          color: "red",
          position: "top-center",
        });
        return;
      }

      if (
        this.QType0.qValue >= this.selectedQuality.MINVAL &&
        this.QType0.qValue <= this.selectedQuality.MAXVAL
      ) {
        this.QType0.confirmed = 1; // Aralıktaysa 1
      } else {
        this.QType0.confirmed = 0; // Aralıkta değilse 0
      }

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
            value: moment(this.QType0.qDate).format("YYYY-MM-DD HH:mm:ss"), //moment(this.QType0.qDate, "DD/MM/YYYY - HH:mm:ss").format("YYYY-MM-DD HH:mm:ss")
          },
          {
            key: "@LINEEXP",
            value: this.QType0.lineXP,
          },
        ],
      };
      this.$vs.loading();
      this.$http
        .post("v1/Dynamic/GetAllWithParams", request)
        .then((response) => {
          if (response.status == 200) {
            this.$vs.loading.close();
            var cevap = JSON.parse(response.data.data.dataJson);
            var id = cevap[0].ID;
            this.dataSource
              .store()
              .insert({
                TARIH: moment(this.QType0.qDate).format("YYYY-MM-DD HH:mm:ss"),
                ACIKLAMA: this.QType0.lineXP,
                BIRIM: this.selectedQuality.QUNIT,
                DEGER: this.QType0.qValue,
                QCVALREF: this.selectedQuality.QCVALREF,
                QTYPE: this.selectedQuality.QTYPE,
                BIRIM: this.selectedQuality.QUNIT,
                ID: id,
              })
              .then(() => this.dataSource.reload());
            this.QtypeModal0 = false;
          }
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

    async QualitySil(satir) {
      //console.log(satir);
      this.$vs.dialog({
        type: "confirm",
        color: "danger",
        title: `Satır Sil`,
        text: "Kalite Değerini Silmek İstediğinizden Emin misiniz ?",
        acceptText: "Sil",
        cancelText: "Vazgeç",
        accept: async () => {
          this.$vs.loading();
          this.kriterler1 = {
            metin1: satir.ID.toString(),
            queryKey: "UretimEmriKaliteGirişDegerSil",
          };
          await this.$http
            .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
            .then((response) => {
              this.$vs.loading.close();
              if (response.status == 200) {
                this.dataSource.store().remove(satir.ID);
                this.dataSource.reload();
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
    async satirEkle() {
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
        // console.log(this.QType0);
        this.QtypeModal0 = true;
      } else if (this.selectedQuality.QTYPE == 1) {
        this.QType1 = {
          itemRef: this.uretimDetay.OPERTIONREF,
          ficheRef: this.uretimDetay.PRODORFREF,
          sttransRef: this.uretimDetay.DISPLINEREF,
          qcsetRef: this.uretimDetay.QCCSETREF,
          qccodeRef: this.selectedQuality.LINEREF,
          qcasgnlogicalRef: this.selectedQuality.QCASGNLOGICALREF,
          qcRevno: this.selectedQuality.REVISIONNO,
          qcvalref: this.selectedQuality.QCVALREF,
          confirmed: 1,
          qDate: moment(new Date()).format("YYYY-MM-DD HH:mm:ss"),
          lineXP: "",
        };
        //  console.log(this.QType1);
        this.QtypeModal1 = true;
      }
    },
    async QtypeDegerleriGetir() {
      this.QtypeRequestList = [];
      this.kriterler1 = {
        metin1: this.uretimDetay.QCCSETREF.toString(),
        metin2: this.selectedQuality.LINEREF.toString(),
        queryKey: "UretimEmriKaliteGirişDegerSelectGetirQTYPE1",
      };
      await this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then(async (response) => {
          if (response.status == 200) {
            var satirlar = JSON.parse(response.data.data.dataJson);
            // console.log("Kalite Giriş ()=>", satirlar);

            this.QtypeRequestList = satirlar;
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
    },
    async onRowSelected(items) {
      this.selectedQuality = items[0];
      // console.log("selectedQuality ()=>", this.selectedQuality);
      //console.log("uretimDetay ()=>", this.uretimDetay);

      this.dataSource = new DataSource({
        store: new ArrayStore({
          data: null,
          key: "ID",
        }),
      });
      this.QtypeRequestList = [];
      if (items.length > 0) {
        this.$vs.loading();
        this.kriterler1 = {
          metin1: this.uretimDetay.PRODORFREF.toString(),
          metin2: this.selectedQuality.LINEREF.toString(),
          queryKey: "UretimEmriKaliteParametreGirisleriGetir",
        };
        await this.$http
          .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
          .then(async (response) => {
            if (response.status == 200) {
              var satirlar = JSON.parse(response.data.data.dataJson);
              // console.log("satirlar ()=>", satirlar);
              satirlar.forEach((or) => {
                this.dataSource
                  .store()
                  .insert(or)
                  .then(() => this.dataSource.reload());
              });

              if (this.selectedQuality.QTYPE == 1) {
                await this.QtypeDegerleriGetir();
              }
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
      this.uretimKod = this.uretimDetay.KOD;
      this.uretimAd = this.uretimDetay.AD || "";
      this.tezgah = this.uretimDetay.TEZGAH;
      this.isBusy = true;
      this.kriterler1 = {
        metin1: this.uretimDetay.QCCSETREF.toString(),
        metin2: this.uretimDetay.OPERTIONREF.toString(),
        queryKey: "UretimEmriKaliteParametreleriniGetir",
      };
      await this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then((response) => {
          if (response.status == 200) {
            var satirlar = JSON.parse(response.data.data.dataJson);
            this.kaliteParameters = satirlar;
            this.isBusy = false;
            // console.log("kaliteParameters ()=>", this.kaliteParameters);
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
      this.QtypeRequestList = [];
      this.uretimKod = "";
      this.uretimAd = "";
      this.tezgah = "";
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

.custom-table {
  width: 100%;
  border-collapse: collapse;
}

.custom-table thead tr {
  background-color: #f8f9fa;
  position: sticky;
  top: 0;
  z-index: 1;
}

.custom-table th,
.custom-table td {
  padding: 0.5rem;
  border-bottom: 1px solid #dee2e6;
}

.custom-table tbody tr:hover {
  background-color: #f1f3f5;
  cursor: pointer;
}

.table-row-selected {
  background-color: rgba(0, 123, 255, 0.15) !important;
}

.empty-table-message {
  text-align: center;
  padding: 20px;
  color: #888;
  font-style: italic;
}
</style>
