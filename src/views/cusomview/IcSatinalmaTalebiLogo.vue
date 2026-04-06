<template>
  <div style="margin-top: 15px">
    <div class="vx-row mb-3">
      <div class="vx-col w-full lg:w-8/12">
        <div class="vx-row items-end">
          <!-- Talep No (Entry) -->
          <div class="vx-col w-full lg:w-4/12">
            <div class="field-label">Talep No</div>
            <vs-input disabled class="w-full" v-model="talepNo" />
          </div>

          <!-- İşyeri (Picker - iconsuz) -->
          <div class="vx-col w-full lg:w-4/12">
            <div class="field-label text-danger">İşyeri</div>
            <v-select
              :getOptionLabel="(x) => x.AD"
              :options="isyeriList"
              v-model="selectedIsyeri"
              autocomplete
              class="selectExample w-full"
              width="100%"
            >
              <template slot="no-options">İşyeri ara..</template>
              <template slot="option" slot-scope="option">
                <div class="d-center m-0">
                  {{ option["KOD"] + " - " + option["AD"] }}
                </div>
              </template>
              <template slot="selected-option" slot-scope="option">
                <div class="selected d-center m-0">
                  {{ option["KOD"] + " - " + option["AD"] }}
                </div>
              </template>
            </v-select>
          </div>

          <!-- Bölüm (Picker - iconsuz) -->
          <div class="vx-col w-full lg:w-4/12">
            <div class="field-label text-danger">Bölüm</div>
            <v-select
              :getOptionLabel="(x) => x.AD"
              :options="bolumList"
              v-model="selectedBolum"
              autocomplete
              class="selectExample w-full"
              width="100%"
            >
              <template slot="no-options">Bölüm ara..</template>
              <template slot="option" slot-scope="option">
                <div class="d-center m-0">
                  {{ option["KOD"] + " - " + option["AD"] }}
                </div>
              </template>
              <template slot="selected-option" slot-scope="option">
                <div class="selected d-center m-0">
                  {{ option["KOD"] + " - " + option["AD"] }}
                </div>
              </template>
            </v-select>
          </div>

          <!-- Fabrika (Picker) -->
          <div class="vx-col w-full lg:w-4/12 mt-2">
            <div class="field-label text-danger">Fabrika</div>
            <v-select
              :getOptionLabel="(x) => x.AD"
              :options="fabrikaList"
              v-model="selectedFabrika"
              autocomplete
              class="selectExample w-full"
              width="100%"
            >
              <template slot="no-options">Fabrika ara..</template>
              <template slot="option" slot-scope="option">
                <div class="d-center m-0">
                  {{ option["KOD"] + " - " + option["AD"] }}
                </div>
              </template>
              <template slot="selected-option" slot-scope="option">
                <div class="selected d-center m-0">
                  {{ option["KOD"] + " - " + option["AD"] }}
                </div>
              </template>
            </v-select>
          </div>

          <!-- Ambar (Picker) -->
          <div class="vx-col w-full lg:w-4/12 mt-2">
            <div class="field-label text-danger">Ambar</div>
            <v-select
              :getOptionLabel="(x) => x.AD"
              :options="ambarList"
              v-model="selectedAmbar"
              autocomplete
              class="selectExample w-full"
              width="100%"
            >
              <template slot="no-options">Ambar ara..</template>
              <template slot="option" slot-scope="option">
                <div class="d-center m-0">
                  {{ option["KOD"] + " - " + option["AD"] }}
                </div>
              </template>
              <template slot="selected-option" slot-scope="option">
                <div class="selected d-center m-0">
                  {{ option["KOD"] + " - " + option["AD"] }}
                </div>
              </template>
            </v-select>
          </div>

          <!-- Özel Kod (Picker) -->
          <div class="vx-col w-full lg:w-4/12 mt-2">
            <div class="field-label">Özel Kod</div>
            <v-select
              :getOptionLabel="(x) => x.AD"
              :options="ozelKodList"
              v-model="selectedOzelKod"
              autocomplete
              class="selectExample w-full"
              width="100%"
            >
              <template slot="no-options">Özel kod ara..</template>
              <template slot="option" slot-scope="option">
                <div class="d-center m-0">
                  {{ option["KOD"] + " - " + option["AD"] }}
                </div>
              </template>
              <template slot="selected-option" slot-scope="option">
                <div class="selected d-center m-0">
                  {{ option["KOD"] + " - " + option["AD"] }}
                </div>
              </template>
            </v-select>
          </div>

          <!-- Talep Eden (Picker) -->
          <div class="vx-col w-full lg:w-4/12 mt-2">
            <div class="field-label text-danger">Personel</div>
            <v-select
              :getOptionLabel="(x) => x.AD"
              :options="personelList"
              v-model="selectedPersonel"
              autocomplete
              class="selectExample w-full"
              width="100%"
            >
              <template slot="no-options">Personel ara..</template>
              <template slot="option" slot-scope="option">
                <div class="d-center m-0">
                  {{ option["KOD"] + " - " + option["AD"] }}
                </div>
              </template>
              <template slot="selected-option" slot-scope="option">
                <div class="selected d-center m-0">
                  {{ option["KOD"] + " - " + option["AD"] }}
                </div>
              </template>
            </v-select>
          </div>

          <!-- Acıklama (Entry) -->
          <div class="vx-col w-full lg:w-8/12">
            <div class="field-label">Açıklama</div>
            <vs-input class="w-full" v-model="aciklama" />
          </div>
        </div>
      </div>

      <div
        class="vx-col w-full lg:w-4/12 flex flex-col justify-center mt-4 lg:mt-0"
      >
        <div class="vx-row">
          <!-- SATIR 1 -->
          <div class="vx-col w-6/12 mb-2">
            <vs-button
              color="warning"
              class="w-full flex items-center justify-center"
              @click="TalepSec()"
            >
              <div class="flex items-center justify-center w-full">
                <feather-icon
                  icon="SearchIcon"
                  size="12"
                  class="mr-2"
                  svgClasses="w-6 h-6"
                />
                <span>Talep Seç</span>
              </div>
            </vs-button>
          </div>

          <div class="vx-col w-6/12 mb-2">
            <vs-button
              color="danger"
              class="w-full flex items-center justify-center"
              @click="Sil()"
            >
              <div class="flex items-center justify-center w-full">
                <feather-icon
                  icon="Trash2Icon"
                  size="12"
                  class="mr-2"
                  svgClasses="w-6 h-6"
                />
                <span>Sil</span>
              </div>
            </vs-button>
          </div>

          <!-- SATIR 2 -->
          <div class="vx-col w-6/12 mb-2">
            <vs-button
              color="success"
              class="w-full flex items-center justify-center"
              @click="YeniTalep()"
            >
              <div class="flex items-center justify-center w-full">
                <feather-icon
                  icon="PlusCircleIcon"
                  size="12"
                  class="mr-2"
                  svgClasses="w-6 h-6"
                />
                <span>Yeni Talep</span>
              </div>
            </vs-button>
          </div>

          <div class="vx-col w-6/12 mb-2">
            <vs-button
              color="success"
              class="w-full flex items-center justify-center"
              @click="Kaydet()"
            >
              <div class="flex items-center justify-center w-full">
                <feather-icon
                  icon="SaveIcon"
                  size="12"
                  class="mr-2"
                  svgClasses="w-6 h-6"
                />
                <span>Kaydet</span>
              </div>
            </vs-button>
          </div>

          <!-- SATIR 3 -->
          <div class="vx-col w-6/12">
            <vs-button
              color="primary"
              class="w-full flex items-center justify-center"
              @click="SatirEkle()"
            >
              <div class="flex items-center justify-center w-full">
                <feather-icon
                  icon="PlusIcon"
                  size="12"
                  class="mr-2"
                  svgClasses="w-6 h-6"
                />
                <span>Satır Ekle</span>
              </div>
            </vs-button>
          </div>
        </div>
      </div>
    </div>
    <div class="vx-row">
      <div class="vx-col w-full">
        <DxDataGrid
          :data-source="talepSatirlariSource"
          :remote-operations="false"
          :allow-column-resizing="true"
          :allow-column-reordering="true"
          column-resizing-mode="widget"
          :column-min-width="100"
          @row-updated="editRow"
          :row-alternation-enabled="false"
          :show-borders="true"
          :show-row-lines="true"
          :show-column-headers="true"
          :word-wrap-enabled="true"
          height="52vh"
        >
          <DxEditing
            :allow-updating="true"
            :allow-adding="false"
            :allow-deleting="false"
            :allow-editing="false"
            mode="cell"
          ></DxEditing>
          <DxFilterRow :visible="true" />
          <DxFilterPanel :visible="true" />
          <DxFilterBuilderPopup :position="filterBuilderPopupPosition" />
          <DxHeaderFilter :visible="true" />

          <DxColumnFixing :enabled="true" />
          <DxColumn
            data-field="TUR"
            caption="Türü"
            :width="120"
            cssClass="ColumnsAutomatic"
          >
            <DxLookup
              :data-source="satirTurler"
              value-expr="KOD"
              display-expr="AD"
            />
          </DxColumn>

          <DxColumn
            caption="Kod - Ad"
            :allow-editing="false"
            cell-template="kodgirX"
          />

          <template #kodgirX="{ data }">
            <div class="vx-row">
              <div class="vx-col w-full">
                <!-- @change="aramaCikis" -->
                <vs-select
                  class="w-full"
                  autocomplete
                  v-model="data.data.PRODUCT"
                  @input="urunSecildi($event, data.data)"
                  @input-change="(e) => UrunAra(e, data.data)"
                >
                  <vs-select-item
                    :key="index"
                    :value="item"
                    :text="item.KOD + ' - ' + item.AD"
                    v-for="(item, index) in ortakSearch"
                  />
                </vs-select>
              </div>
            </div>
          </template>
          <DxColumn
            data-field="ACIKLAMA"
            caption="Açıklama"
            :visible="true"
            :allow-editing="true"
            cssClass="ColumnsAutomatic"
          />

          <DxColumn
            :width="120"
            data-field="MIKTAR"
            caption="Miktar"
            alignment="right"
            format="#,##0.###"
            data-type="number"
            cssClass="ColumnsAutomatic"
          />

          <DxColumn
            :visible="true"
            :width="160"
            data-field="BIRIM"
            caption="Birim"
            :allow-editing="true"
            cssClass="ColumnsAutomatic"
          >
            <DxLookup
              style="z-index: 35"
              :data-source="birimListesi"
              value-expr="KOD"
              display-expr="AD"
              :drop-down-options="{ container: 'body' }"
            />
          </DxColumn>

          <DxColumn
            :width="160"
            data-field="TESLIMTARIHI"
            caption="Teslim Tarihi"
            data-type="date"
            alignment="right"
            format="dd/MM/yyyy"
            :allow-editing="true"
            :visible="true"
            cssClass="ColumnsAutomatic"
          />

          <DxColumn
            caption="İşlemler"
            :width="80"
            cell-template="activity"
          ></DxColumn>
          <template #activity="{ data }">
            <div class="vx-row">
              <div class="vx-col mx-auto text-center">
                <vx-tooltip text="Sil">
                  <vs-button
                    radius
                    size="medium"
                    color="danger"
                    @click="TalepSatirSil(data.data)"
                    type="filled"
                    icon-pack="feather"
                    icon="icon-trash"
                  ></vs-button>
                </vx-tooltip>
              </div>
            </div>
          </template>

          <DxColumnFixing :enabled="true" />

          <DxGroupPanel :visible="false" />
          <DxSearchPanel :visible="false" :highlight-case-sensitive="true" />
          <DxGrouping :auto-expand-all="false" />
          <DxPager
            :allowed-page-sizes="pageSizes"
            :show-page-size-selector="true"
          />
          <DxPaging :page-size="20" />
        </DxDataGrid>
      </div>
    </div>

    <vs-popup
      class="holamundo"
      title="Talepler"
      :active.sync="taleplerimiGoruntulePopupVisible"
    >
      <div class="vx-row">
        <div class="vx-col w-full">
          <DxDataGrid
            :data-source="talepSource"
            :remote-operations="false"
            :allow-column-resizing="true"
            :allow-column-reordering="true"
            column-resizing-mode="widget"
            :column-min-width="100"
            :row-alternation-enabled="false"
            :show-borders="true"
            :show-row-lines="true"
            :show-column-headers="true"
            :word-wrap-enabled="true"
            height="60vh"
          >
            <DxEditing
              :allow-updating="false"
              :allow-adding="false"
              :allow-deleting="false"
              :allow-editing="false"
              mode="cell"
            ></DxEditing>
            <DxFilterRow :visible="true" />
            <DxFilterPanel :visible="true" />
            <DxFilterBuilderPopup :position="filterBuilderPopupPosition" />
            <DxHeaderFilter :visible="true" />

            <DxColumnFixing :enabled="true" />
            <DxColumn
              data-field="FICHENO"
              :width="120"
              caption="Fişno"
              :visible="true"
            />
            <DxColumn
              data-field="TARIH"
              :width="160"
              caption="Tarih"
              :allow-editing="false"
              data-type="datetime"
              sort-order="desc"
            />

            <DxColumn
              :width="160"
              data-field="STATUS"
              caption="Durum"
              :allow-editing="false"
              cell-template="statusTemplate"
            />

            <template #statusTemplate="{ data }">
              <span
                :class="{
                  'badge badge-warning': data.data.STATUS == 0,
                  'badge badge-info':
                    data.data.STATUS == 1 || data.data.STATUS == 2,
                  'badge badge-success': data.data.STATUS == 3,
                }"
              >
                {{ statusDisplay(data.data) }}
              </span>
            </template>
            <DxColumn
              :width="160"
              data-field="OLUSTURAN_AD"
              caption="Oluşturan Kullanıcı"
              :allow-editing="false"
            />
            <DxColumn
              data-field="ACIKLAMA"
              caption="Açıklama"
              cssClass="ColumnsColor"
              :allow-editing="true"
            />

            <DxColumn
              caption="İşlemler"
              :width="80"
              cell-template="activity"
            ></DxColumn>
            <template #activity="{ data }">
              <div class="vx-row">
                <div class="vx-col mx-auto text-center">
                  <vx-tooltip text="Detayı Gör">
                    <vs-button
                      radius
                      size="medium"
                      color="success"
                      @click="TalepDetayiGoruntule(data.data)"
                      type="filled"
                      icon-pack="feather"
                      icon="icon-eye"
                    ></vs-button>
                  </vx-tooltip>
                </div>
              </div>
            </template>

            <DxColumnFixing :enabled="true" />
            <DxGroupPanel :visible="false" />
            <DxSearchPanel :visible="false" :highlight-case-sensitive="true" />
            <DxGrouping :auto-expand-all="false" />
            <DxPager
              :allowed-page-sizes="pageSizes"
              :show-page-size-selector="true"
            />
            <DxPaging :page-size="20" />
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
  DxSummary,
  DxTotalItem,
  DxKeyboardNavigation,
} from "devextreme-vue/data-grid";
import DataSource from "devextreme/data/data_source";
import ArrayStore from "devextreme/data/array_store";
import * as lang from "vuejs-datepicker/src/locale";
import moment from "moment";
import vSelect from "vue-select";
import notify from "devextreme/ui/notify";
import DxSelectBox from "devextreme-vue/select-box";
export default {
  props: ["comp"],
  components: {
    DxSelectBox,
    moment,
    vSelect,
    lang,
    ArrayStore,
    DataSource,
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
    DxSummary,
    DxTotalItem,
    DxKeyboardNavigation,
  },
  data() {
    return {
      talepSource: new DataSource({
        store: new ArrayStore({
          data: null,
          key: "ID",
        }),
      }),
      talepSatirlariSource: new DataSource({
        store: new ArrayStore({
          data: null,
          key: "ID",
        }),
      }),
      urunler: new DataSource({
        store: new ArrayStore({
          data: null,
          key: "ID",
        }),
      }),

      talepNo: "",
      talepStatus: "0",
      aciklama: "",
      isyeriList: [],
      bolumList: [],
      fabrikaList: [],
      ambarList: [],
      ozelKodList: [],
      personelList: [],
      birimListesi: [],
      satirTurler: [
        { KOD: 0, AD: "Malzeme" },
        { KOD: 4, AD: "Hizmet" },
      ],
      ortakSearch: [],

      selectedIsyeri: "",
      selectedBolum: "",
      selectedFabrika: "",
      selectedAmbar: "",
      selectedOzelKod: "",
      selectedPersonel: "",

      taleplerimiGoruntulePopupVisible: false,
      satirEklePopupVisible: false,

      seciliTalep: "",
      selectedRows: [],
      Image: "",
      pageSizes: [20, 50, 100, 500],
      filterBuilderPopupPosition: {
        of: window,
        at: "top",
        my: "top",
        offset: { y: 10 },
      },
    };
  },
  methods: {
    async YeniTalep() {
      this.talepSource = new DataSource({
        store: new ArrayStore({
          data: null,
          key: "ID",
        }),
      });
      this.talepSatirlariSource = new DataSource({
        store: new ArrayStore({
          data: null,
          key: "ID",
        }),
      });
      this.urunler = new DataSource({
        store: new ArrayStore({
          data: null,
          key: "ID",
        }),
      });
      this.talepNo = "";
      this.aciklama = "";
      this.talepStatus = "0";
      this.selectedIsyeri = "";
      this.selectedFabrika = "";
      this.selectedAmbar = "";
      this.selectedOzelKod = "";
      this.selectedPersonel = "";
      this.seciliTalep = "";
      this.selectedBolum = "";
      this.ortakSearch = [];
    },
    async TalepSec() {
      this.talepSource = new DataSource({
        store: new ArrayStore({
          data: null,
          key: "ID",
        }),
      });
      this.kriterler1 = {
        queryKey: "LogoIcSatinalmaTalepleriniGetir",
      };
      await this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then((response) => {
          var evraklar = JSON.parse(response.data.data.dataJson);
          if (evraklar.length > 0) {
            this.taleplerimiGoruntulePopupVisible = true;
          } else {
            this.$vs.notify({
              title: "Hata",
              text: "Talep Bulunamadı..",
              color: "danger",
              position: "bottom-right",
            });
            return;
          }
          evraklar.forEach((or) => {
            this.talepSource
              .store()
              .insert(or)
              .then(() => this.talepSource.reload());
          });
        });
    },
    async TalepDetayiGoruntule(data) {
      this.seciliTalep = data;
      this.talepSatirlariSource = new DataSource({
        store: new ArrayStore({
          data: null,
          key: "ID",
        }),
      });

      this.kriterler1 = {
        metin1: data.LOGICALREF.toString(),
        queryKey: "LogoIcSatinalmaTalepSatirlariGetir",
      };
      await this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then((response) => {
          var satirlar = JSON.parse(response.data.data.dataJson);
          satirlar.forEach((or) => {
            var newProduct = {
              KOD: or.KOD,
              AD: or.AD,
            };
            this.ortakSearch.push(newProduct);
            var newRow = {
              PRODUCT: newProduct,
              TUR: or.TUR,
              BIRIM: or.BIRIM,
              MIKTAR: or.MIKTAR,
              ACIKLAMA: or.ACIKLAMA,
              TESLIMTARIHI: or.TESLIMTARIHI,
            };
            this.talepSatirlariSource
              .store()
              .insert(newRow)
              .then(() => this.talepSatirlariSource.reload());
          });
          console.log(satirlar);
          this.taleplerimiGoruntulePopupVisible = false;
        });
      this.talepNo = data.FICHENO;
      this.aciklama = data.ACIKLAMA;
      this.talepStatus = data.STATUS;
      const validValue = (v) => v !== null && v !== undefined && v !== "";

      if (data && validValue(data.OLUSTURAN_KOD)) {
        this.selectedPersonel = {
          KOD: data.PERSONEL_KOD,
          AD: data.PERSONEL_AD,
        };
      }

      if (data && validValue(data.ISYERI_KOD)) {
        this.selectedIsyeri = { KOD: data.ISYERI_KOD, AD: data.ISYERI_AD };
      }

      if (data && validValue(data.BOLUM_KOD)) {
        this.selectedBolum = { KOD: data.BOLUM_KOD, AD: data.BOLUM_AD };
      }

      if (data && validValue(data.FABRIKA_KOD)) {
        this.selectedFabrika = { KOD: data.FABRIKA_KOD, AD: data.FABRIKA_AD };
      }

      if (data && validValue(data.DEPO_KOD)) {
        this.selectedAmbar = { KOD: data.DEPO_KOD, AD: data.DEPO_AD };
      }

      if (data && validValue(data.OZELKOD_KOD)) {
        this.selectedOzelKod = { KOD: data.OZELKOD_KOD, AD: data.OZELKOD_AD };
      }
    },
    async TalepSatirSil(data) {
      this.$vs.dialog({
        type: "confirm",
        color: "danger",
        title: `Satır Sil`,
        text: "Seçili satırı silmek istediğinizden eminmisiniz.?",
        acceptText: "Evet",
        cancelText: "Vazgeç",
        accept: async () => {
          this.talepSatirlariSource.store().remove(data.ID);
          this.talepSatirlariSource.reload();
        },
      });
    },
    async SatirEkle() {
      var newRow = {
        TUR: 0,
        PRODUCT: { KOD: "", AD: "", BIRIM: "" },
        ACIKLAMA: "",
        MIKTAR: 0,
        TOPLAMTUTAR: 0,
        TESLIMTARIHI: new Date(),
      };

      this.talepSatirlariSource
        .store()
        .insert(newRow)
        .then(() => this.talepSatirlariSource.reload());
    },
    async urunSecildi(seciliUrun, row) {
      var urunBirim = seciliUrun && seciliUrun.BIRIM ? seciliUrun.BIRIM : "";
      var birim = this.birimListesi.find(function (b) {
        return b.KOD === urunBirim;
      });
      console.log("Seçilen ürünün birimi:", urunBirim);
      console.log("Birim listesinde bulunan birim:", birim);
      row.BIRIM = birim ? birim.KOD : "";
      this.talepSatirlariSource.reload();
    },
    async editRow(e) {
      var satir = e.data;
    },
    async UrunAra(e, row) {
      var tur = row.TUR;
      var satirlar = this.talepSatirlariSource.store()._array;
      this.ortakSearch = [];
      for (var a = 0; a < satirlar.length; a++) {
        if (satirlar[a].PRODUCT != null && satirlar[a].PRODUCT != undefined) {
          if (satirlar[a].PRODUCT.KOD != "" && satirlar[a].PRODUCT.AD != "") {
            this.ortakSearch.push(satirlar[a].PRODUCT);
          }
        }
      }

      if (tur == 4) {
        if (e.srcElement.value.length > 3) {
          this.kriterler1 = {
            metin1: e.srcElement.value,
            queryKey: "LogoHizmetkodAdSource",
          };
          this.$http
            .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
            .then((res) => {
              var tumSatirlar = JSON.parse(res.data.data.dataJson);
              if (tumSatirlar != null) {
                for (var i = 0; i < tumSatirlar.length; i++) {
                  this.ortakSearch.push(tumSatirlar[i]);
                }
              }
            });
        }
      } else if (tur == 0) {
        if (e.srcElement.value.length > 3) {
          this.kriterler1 = {
            metin1: e.srcElement.value,
            queryKey: "LogoMalzemeKodAdSearch",
          };
          this.$http
            .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
            .then((res) => {
              var tumSatirlar = JSON.parse(res.data.data.dataJson);
              if (tumSatirlar != null) {
                for (var i = 0; i < tumSatirlar.length; i++) {
                  this.ortakSearch.push(tumSatirlar[i]);
                }
              }
            });
        }
      }
    },
    async evrakSil(data) {
      this.$vs.dialog({
        type: "confirm",
        color: "danger",
        title: `Satınalma`,
        text:
          data.EVRAKNO +
          " 'lu Satınalma Siparişini silmek istediğinizden eminmisiniz.",
        acceptText: "Sil",
        cancelText: "Vazgeç",
        accept: async () => {
          this.seciliSatir = data;
          var kriterler2 = {
            ModulName: "",
            DocNo: data.EVRAKNO,
          };
          var request = {
            FunctionName: "d7kRun",
            MacroName: "D7KSUP007",
            JsonParams: JSON.stringify(kriterler2),
            MacroKey: "EvrakSil",
          };
          this.$vs.loading();
          var response0 = await this.$http.post(
            "Com/RunMacroWithAuth",
            request
          );
          var response = JSON.parse(response0.data.data);
          this.olusturulmusSatinAlmaSource.store().remove(data.ID);
          this.$vs.loading.close();

          if (response.result == false) {
            this.$vs.dialog({
              color: "danger",
              title: "Hata",
              text: response.message,
              acceptText: "Kapat",
              accept: null,
            });
          }
          this.olusturulmusSatinAlmaSource.reload();
        },
      });
    },
    formatDate(newDate) {
      return moment(newDate).format("YYYY-MM-DD");
    },
    addDays(date, days) {
      const result = new Date(date);
      result.setDate(result.getDate() + days);
      return result;
    },
    statusDisplay(rowData) {
      switch (rowData.STATUS) {
        case 0:
          return "Öneri";
        case 1:
        case 2:
          return "Karşılanıyor";
        case 3:
          return "Karşılandı";
        default:
          return "";
      }
    },
    PersonelGetir() {
      var kriterler = {
        queryKey: "LogoPersonelGetir" /* personel sorgu getir sorgusu */,
      };
      this.$http
        .post("v1/Dynamic/GetQueryReplaceData", kriterler)
        .then((res) => {
          this.personelList = JSON.parse(res.data.data.dataJson);
        });
    },
    FabrikaGetir() {
      var kriterler = {
        queryKey: "LogoFabrikaGetir" /* fabrika sorgu getir sorgusu */,
      };
      this.$http
        .post("v1/Dynamic/GetQueryReplaceData", kriterler)
        .then((res) => {
          this.fabrikaList = JSON.parse(res.data.data.dataJson);
          this.selectedFabrika = this.fabrikaList[0];
        });
    },
    AmbarGetir() {
      var kriterler = {
        queryKey: "LogoAmbarGetir" /* ambar sorgu getir sorgusu */,
      };
      this.$http
        .post("v1/Dynamic/GetQueryReplaceData", kriterler)
        .then((res) => {
          this.ambarList = JSON.parse(res.data.data.dataJson);
          this.selectedAmbar = this.ambarList[0];
        });
    },
    OzelKodGetir() {
      var kriterler = {
        queryKey: "LogoOzelKodGetir" /* özel kod sorgu getir sorgusu */,
      };
      this.$http
        .post("v1/Dynamic/GetQueryReplaceData", kriterler)
        .then((res) => {
          this.ozelKodList = JSON.parse(res.data.data.dataJson);
        });
    },
    BolumGetir() {
      var kriterler = {
        queryKey: "LogoBolumGetir" /* bölüm sorgu getir sorgusu */,
      };
      this.$http
        .post("v1/Dynamic/GetQueryReplaceData", kriterler)
        .then((res) => {
          this.bolumList = JSON.parse(res.data.data.dataJson);
          this.selectedBolum = this.bolumList[0];
        });
    },
    IsyeriGetir() {
      var kriterler = {
        queryKey: "LogoIsyeriGetir",
      };
      this.$http
        .post("v1/Dynamic/GetQueryReplaceData", kriterler)
        .then((res) => {
          this.isyeriList = JSON.parse(res.data.data.dataJson);
          this.selectedIsyeri = this.isyeriList[0];
        });
    },
    BirimleriGetir() {
      var kriterler = {
        queryKey: "LogoBirimlerGetir",
      };

      this.$http
        .post("v1/Dynamic/GetQueryReplaceData", kriterler)
        .then((res) => {
          this.birimListesi = JSON.parse(res.data.data.dataJson) || [];
        });
    },
    async Kaydet() {
      var satirdata = this.talepSatirlariSource.store()._array;
      const newList = [];
      satirdata.forEach((or) => {
        const product = or.PRODUCT || {};

        const reqItem = {
          ID: or.ID,
          KOD: or.KOD || product.KOD || "",
          AD: or.AD || product.AD || "",
          ACIKLAMA: or.ACIKLAMA,
          MIKTAR: or.MIKTAR,
          BIRIM: or.BIRIM,
          TUR: or.TUR == "Hizmet" ? "4" : "0",
          TESLIMTARIHI: this.formatDate(or.TESLIMTARIHI),
        };
        newList.push(reqItem);
      });

      if (newList.length == 0 || newList == null) {
        this.$vs.notify({
          title: "Hata",
          text: "Devam etmek için satır eklemesi yapınız.",
          color: "danger",
          position: "top-center",
        });
        return;
      }
      if (this.talepStatus != "0") {
        this.$vs.notify({
          title: "Hata",
          text: "Öneri dışındaki asamalarda evrak düzenlemesi yapılamaz.",
          color: "danger",
          position: "top-center",
        });
        return;
      }
      if (this.selectedPersonel == null) {
        this.$vs.notify({
          title: "Hata",
          text: "Lütfen Personel Seçiniz",
          color: "danger",
          position: "top-center",
        });
        return;
      }
      if (this.selectedIsyeri == null) {
        this.$vs.notify({
          title: "Hata",
          text: "Lütfen İşyeri Seçiniz",
          color: "danger",
          position: "top-center",
        });
        return;
      }
      if (this.selectedBolum == null) {
        this.$vs.notify({
          title: "Hata",
          text: "Lütfen Bölüm Seçiniz",
          color: "danger",
          position: "top-center",
        });
        return;
      }
      if (this.selectedFabrika == null) {
        this.$vs.notify({
          title: "Hata",
          text: "Lütfen Fabrika Seçiniz",
          color: "danger",
          position: "top-center",
        });
        return;
      }
      if (this.selectedAmbar == null) {
        this.$vs.notify({
          title: "Hata",
          text: "Lütfen Ambar Seçiniz",
          color: "danger",
          position: "top-center",
        });
        return;
      }

      this.$vs.loading();
      var json = {
        LOGICALREF: this.seciliTalep ? this.seciliTalep.LOGICALREF : "0",
        TALEPNO: this.talepNo,
        STATUS: this.talepStatus,
        PERSONEL: this.selectedPersonel,
        ISYERI: this.selectedIsyeri,
        BOLUM: this.selectedBolum,
        FABRIKA: this.selectedFabrika,
        AMBAR: this.selectedAmbar,
        OZELKOD: this.selectedOzelKod,
        ACIKLAMA: this.aciklama,
        Items: newList,
      };
      var jsonconvert = JSON.stringify(json);
      var request = {
        FunctionName: "d7kRun",
        MacroName: "D7KSUP007",
        JsonParams: jsonconvert,
        MacroKey: "LogoIcMalzemeTalebiOlustur",
      };
      await this.$http
        .post("Com/RunMacroWithAuth", request)
        .then(async (response0) => {
          var response = JSON.parse(response0.data.data);
          console.log("Response", response);
          if (response.result == true) {
            this.$vs.notify({
              title: "Başarılı",
              text: "İşlem Başarılı.",
              color: "success",
              position: "top-center",
            });
            await this.SonTalepGetir(response.data);
            this.$vs.loading.close();
          } else {
            this.$vs.loading.close();
            this.$vs.notify({
              title: "Hata",
              text:
                "İşlem Hatalı Lütfen Tekrar Deneyiniz !! " + response.message,
              color: "danger",
              position: "top-center",
            });
            return;
          }
        })
        .catch((response) => {
          this.$vs.loading.close();
          this.$vs.notify({
            title: "Hata",
            text: "İşlem Hatalı Lütfen Tekrar Deneyiniz ! " + response.message,
            color: "danger",
            position: "top-center",
          });
        });
    },
    async SonTalepGetir(data) {
      this.kriterler1 = {
        queryKey: "LogoIcSatinalmaSonTalepGetir",
        metin1: data.toString(),
      };
      await this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then(async (response) => {
          var evraklar = JSON.parse(response.data.data.dataJson);
          if (evraklar.length === 1) {
            this.seciliTalep = evraklar[0];
            this.talepNo = evraklar[0].FICHENO;
            await this.TalepDetayiGoruntule(evraklar[0]);
          }
        });
    },
  },
  created() {
    this.PersonelGetir();
    this.FabrikaGetir();
    this.AmbarGetir();
    this.OzelKodGetir();
    this.BolumGetir();
    this.IsyeriGetir();
    this.BirimleriGetir();
  },
};
</script>
<style scoped>
[dir] .vs-input input,
[dir] .vs-input__input,
[dir] .vs-input--input {
  font-size: 14px !important;
  padding: 9px !important;
}
</style>

<style type="text/css">
.ColumnsAutomatic {
  background-color: aliceblue;
}

.ColumnsAutomatic2 {
  color: #303030;
}
</style>
