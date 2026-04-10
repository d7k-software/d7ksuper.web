<template>
  <div class="mt-3">
    <div class="vx-row mb-3">
      <div class="vx-col w-full lg:w-9/12">
        <div class="vx-row">
          <!-- 1. SÜTUN -->
          <div class="vx-col w-full lg:w-4/12">
            <div class="vx-row mb-3 items-center">
              <div class="vx-col w-full lg:w-3/12">
                <div class="field-label">Talep No</div>
              </div>
              <div class="vx-col w-full lg:w-9/12">
                <vs-input disabled class="w-full" v-model="talepNo" />
              </div>
            </div>

            <div class="vx-row mb-3 items-center">
              <div class="vx-col w-full lg:w-3/12">
                <span class="field-label text-danger">İşyeri</span>
              </div>
              <div class="vx-col w-full lg:w-9/12">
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
            </div>

            <div class="vx-row mb-3 items-center">
              <div class="vx-col w-full lg:w-3/12">
                <span class="field-label text-danger">Bölüm</span>
              </div>
              <div class="vx-col w-full lg:w-9/12">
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
            </div>
          </div>

          <!-- 2. SÜTUN -->
          <div class="vx-col w-full lg:w-4/12">
            <div class="vx-row mb-3 items-center">
              <div class="vx-col w-full lg:w-3/12">
                <span class="field-label text-danger">Fabrika</span>
              </div>
              <div class="vx-col w-full lg:w-9/12">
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
            </div>

            <div class="vx-row mb-3 items-center">
              <div class="vx-col w-full lg:w-3/12">
                <span class="field-label text-danger">Ambar</span>
              </div>
              <div class="vx-col w-full lg:w-9/12">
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
            </div>

            <div class="vx-row mb-3 items-center">
              <div class="vx-col w-full lg:w-3/12">
                <div class="field-label">Özel Kod</div>
              </div>
              <div class="vx-col w-full lg:w-9/12">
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
            </div>
          </div>

          <!-- 3. SÜTUN -->
          <div class="vx-col w-full lg:w-4/12">
            <div class="vx-row mb-3 items-center">
              <div class="vx-col w-full lg:w-3/12">
                <span class="field-label text-danger">Personel</span>
              </div>
              <div class="vx-col w-full lg:w-9/12">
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
            </div>

            <div class="vx-row mb-3 items-center">
              <div class="vx-col w-full lg:w-3/12">
                <div class="field-label">Açıklama</div>
              </div>
              <div class="vx-col w-full lg:w-9/12">
                <vs-input class="w-full" v-model="aciklama" />
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- SAĞ TARAF BUTONLAR AYNI -->
      <div
        class="vx-col w-full lg:w-3/12 flex flex-col justify-center mt-4 lg:mt-0"
      >
        <div class="vx-row">
          <div class="vx-col w-6/12 mb-2">
            <vs-button
              color="warning"
              class="w-full flex items-center justify-center"
              @click="TalepSec"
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
              color="success"
              class="w-full flex items-center justify-center"
              @click="Kaydet"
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

          <div class="vx-col w-6/12">
            <vs-button
              color="success"
              class="w-full flex items-center justify-center"
              @click="SatirEkle"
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

          <div class="vx-col w-6/12 mb-2">
            <vs-button
              color="danger"
              class="w-full flex items-center justify-center"
              @click="Sil"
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
          <div class="vx-col w-6/12 mb-2">
            <vs-button
              color="danger"
              class="w-full flex items-center justify-center"
              @click="EkraniTemizle"
            >
              <div class="flex items-center justify-center w-full">
                <feather-icon
                  icon="XCircleIcon"
                  size="12"
                  class="mr-2"
                  svgClasses="w-6 h-6"
                />
                <span>Temizle</span>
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
          />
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
                <vs-select
                  class="w-full"
                  autocomplete
                  v-model="data.data.PRODUCT"
                  @input="urunSecildi($event, data.data)"
                  @input-change="(e) => UrunAra(e, data.data)"
                >
                  <vs-select-item
                    v-for="(item, index) in ortakSearch"
                    :key="index"
                    :value="item"
                    :text="item.KOD + ' - ' + item.AD"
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

          <DxColumn caption="İşlemler" :width="80" cell-template="activity" />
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
                  />
                </vx-tooltip>
              </div>
            </div>
          </template>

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
            />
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

            <DxColumn caption="İşlemler" :width="80" cell-template="activity" />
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
                    />
                  </vx-tooltip>
                </div>
              </div>
            </template>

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
  DxGroupPanel,
  DxGrouping,
  DxFilterRow,
  DxColumnFixing,
  DxHeaderFilter,
  DxFilterPanel,
  DxPager,
  DxEditing,
  DxLookup,
  DxPaging,
  DxSearchPanel,
  DxFilterBuilderPopup,
} from "devextreme-vue/data-grid";
import DataSource from "devextreme/data/data_source";
import ArrayStore from "devextreme/data/array_store";
import moment from "moment";
import vSelect from "vue-select";

export default {
  props: ["comp"],
  components: {
    vSelect,
    DxDataGrid,
    DxColumn,
    DxGroupPanel,
    DxGrouping,
    DxFilterRow,
    DxColumnFixing,
    DxHeaderFilter,
    DxFilterPanel,
    DxPager,
    DxEditing,
    DxLookup,
    DxPaging,
    DxSearchPanel,
    DxFilterBuilderPopup,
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
      seciliTalep: "",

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
    async EkraniTemizle() {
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

      this.talepNo = "";
      this.aciklama = "";
      this.talepStatus = "0";
      this.selectedIsyeri =
        this.isyeriList.length == 1 ? this.isyeriList[0] : "";
      this.selectedBolum = this.bolumList.length == 1 ? this.bolumList[0] : "";
      this.selectedFabrika =
        this.fabrikaList.length == 1 ? this.fabrikaList[0] : "";
      this.selectedAmbar = this.ambarList.length == 1 ? this.ambarList[0] : "";
      this.selectedOzelKod = "";
      this.selectedPersonel = "";
      this.seciliTalep = "";
      this.ortakSearch = [];
    },

    async TalepSec() {
      this.talepSource = new DataSource({
        store: new ArrayStore({
          data: null,
          key: "ID",
        }),
      });

      const kriterler = {
        queryKey: "LogoIcSatinalmaTalepleriniGetir",
      };

      await this.$http
        .post("v1/Dynamic/GetQueryReplaceData", kriterler)
        .then((response) => {
          const evraklar = JSON.parse(response.data.data.dataJson);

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
      this.ortakSearch = [];

      this.talepSatirlariSource = new DataSource({
        store: new ArrayStore({
          data: null,
          key: "ID",
        }),
      });

      const kriterler = {
        metin1: data.LOGICALREF.toString(),
        queryKey: "LogoIcSatinalmaTalepSatirlariGetir",
      };

      await this.$http
        .post("v1/Dynamic/GetQueryReplaceData", kriterler)
        .then((response) => {
          const satirlar = JSON.parse(response.data.data.dataJson);

          satirlar.forEach((or) => {
            const newProduct = {
              KOD: or.KOD,
              AD: or.AD,
            };

            this.ortakSearch.push(newProduct);

            const newRow = {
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

          this.taleplerimiGoruntulePopupVisible = false;
        });

      this.talepNo = data.FICHENO;
      this.aciklama = data.ACIKLAMA;
      this.talepStatus = data.STATUS;

      const validValue = (v) => v !== null && v !== undefined && v !== "";

      if (data && validValue(data.PERSONEL_KOD)) {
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
        title: "Satır Sil",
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
      const newRow = {
        TUR: 0,
        PRODUCT: { KOD: "", AD: "", BIRIM: "" },
        ACIKLAMA: "",
        MIKTAR: 0,
        TESLIMTARIHI: new Date(),
      };

      this.talepSatirlariSource
        .store()
        .insert(newRow)
        .then(() => this.talepSatirlariSource.reload());
    },

    async urunSecildi(seciliUrun, row) {
      const urunBirim = seciliUrun && seciliUrun.BIRIM ? seciliUrun.BIRIM : "";

      const birim = this.birimListesi.find((b) => b.KOD === urunBirim);

      row.BIRIM = birim ? birim.KOD : "";
      this.talepSatirlariSource.reload();
    },

    async UrunAra(e, row) {
      const tur = row.TUR;
      const satirlar = this.talepSatirlariSource.store()._array || [];

      this.ortakSearch = [];

      for (let a = 0; a < satirlar.length; a++) {
        if (
          satirlar[a].PRODUCT &&
          satirlar[a].PRODUCT.KOD !== "" &&
          satirlar[a].PRODUCT.AD !== ""
        ) {
          this.ortakSearch.push(satirlar[a].PRODUCT);
        }
      }

      const searchText =
        e && e.srcElement && e.srcElement.value ? e.srcElement.value : "";

      if (searchText.length <= 3) return;

      const kriterler = {
        metin1: searchText,
        queryKey: tur == 4 ? "LogoHizmetkodAdSource" : "LogoMalzemeKodAdSearch",
      };

      this.$http
        .post("v1/Dynamic/GetQueryReplaceData", kriterler)
        .then((res) => {
          const tumSatirlar = JSON.parse(res.data.data.dataJson);

          if (tumSatirlar != null) {
            for (let i = 0; i < tumSatirlar.length; i++) {
              this.ortakSearch.push(tumSatirlar[i]);
            }
          }
        });
    },

    formatDate(newDate) {
      return moment(newDate).format("YYYY-MM-DD");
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
      const kriterler = {
        queryKey: "LogoPersonelGetir",
      };

      this.$http
        .post("v1/Dynamic/GetQueryReplaceData", kriterler)
        .then((res) => {
          this.personelList = JSON.parse(res.data.data.dataJson);
        });
    },

    FabrikaGetir() {
      const kriterler = {
        queryKey: "LogoFabrikaGetir",
      };

      this.$http
        .post("v1/Dynamic/GetQueryReplaceData", kriterler)
        .then((res) => {
          this.fabrikaList = JSON.parse(res.data.data.dataJson);
          this.selectedFabrika = this.fabrikaList[0] || "";
        });
    },

    AmbarGetir() {
      const kriterler = {
        queryKey: "LogoAmbarGetir",
      };

      this.$http
        .post("v1/Dynamic/GetQueryReplaceData", kriterler)
        .then((res) => {
          this.ambarList = JSON.parse(res.data.data.dataJson);
          this.selectedAmbar = this.ambarList[0] || "";
        });
    },

    OzelKodGetir() {
      const kriterler = {
        queryKey: "LogoOzelKodGetir",
        metin1: "115",
      };

      this.$http
        .post("v1/Dynamic/GetQueryReplaceData", kriterler)
        .then((res) => {
          this.ozelKodList = JSON.parse(res.data.data.dataJson);
        });
    },

    BolumGetir() {
      const kriterler = {
        queryKey: "LogoBolumGetir",
      };

      this.$http
        .post("v1/Dynamic/GetQueryReplaceData", kriterler)
        .then((res) => {
          this.bolumList = JSON.parse(res.data.data.dataJson);
          this.selectedBolum = this.bolumList[0] || "";
        });
    },

    IsyeriGetir() {
      const kriterler = {
        queryKey: "LogoIsyeriGetir",
      };

      this.$http
        .post("v1/Dynamic/GetQueryReplaceData", kriterler)
        .then((res) => {
          this.isyeriList = JSON.parse(res.data.data.dataJson);
          this.selectedIsyeri = this.isyeriList[0] || "";
        });
    },

    BirimleriGetir() {
      const kriterler = {
        queryKey: "LogoBirimlerGetir",
      };

      this.$http
        .post("v1/Dynamic/GetQueryReplaceData", kriterler)
        .then((res) => {
          this.birimListesi = JSON.parse(res.data.data.dataJson) || [];
        });
    },

    async Kaydet() {
      const satirdata = this.talepSatirlariSource.store()._array || [];
      const newList = [];

      satirdata.forEach((or) => {
        const product = or.PRODUCT || {};

        newList.push({
          ID: or.ID,
          KOD: or.KOD || product.KOD || "",
          AD: or.AD || product.AD || "",
          ACIKLAMA: or.ACIKLAMA,
          MIKTAR: or.MIKTAR,
          BIRIM: or.BIRIM,
          TUR: or.TUR == "Hizmet" ? "4" : "0",
          TESLIMTARIHI: this.formatDate(or.TESLIMTARIHI),
        });
      });
      if (!newList.length) {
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

      console.log(this.selectedIsyeri);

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

      const json = {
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

      const request = {
        FunctionName: "d7kRun",
        MacroName: "D7KSUP007",
        JsonParams: JSON.stringify(json),
        MacroKey: "LogoIcMalzemeTalebiOlustur",
      };

      await this.$http
        .post("Com/RunMacroWithAuth", request)
        .then(async (response0) => {
          const response = JSON.parse(response0.data.data);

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
      const kriterler = {
        queryKey: "LogoIcSatinalmaSonTalepGetir",
        metin1: data.toString(),
      };

      await this.$http
        .post("v1/Dynamic/GetQueryReplaceData", kriterler)
        .then(async (response) => {
          const evraklar = JSON.parse(response.data.data.dataJson);

          if (evraklar.length === 1) {
            this.seciliTalep = evraklar[0];
            this.talepNo = evraklar[0].FICHENO;
            await this.TalepDetayiGoruntule(evraklar[0]);
          }
        });
    },
    async Sil() {
      if (
        !this.seciliTalep ||
        (!this.seciliTalep.FICHENO && !this.seciliTalep.LOGICALREF)
      ) {
        this.$vs.notify({
          title: "Hata",
          text: "Silinecek evrak seçilmedi.",
          color: "danger",
          position: "top-center",
        });
        return;
      }

      this.$vs.dialog({
        type: "confirm",
        color: "danger",
        title: "Talep Sil",
        text:
          (this.seciliTalep.FICHENO || "") +
          " numaralı talebi silmek istediğinizden emin misiniz?",
        acceptText: "Sil",
        cancelText: "Vazgeç",
        accept: async () => {
          const kriterler = {
            EvrakTuru: "IcSatinAlmaTalebiLogo",
            DocNo: this.seciliTalep.FICHENO || "",
            LogicalRef: this.seciliTalep.LOGICALREF || 0,
          };

          const request = {
            FunctionName: "d7kRun",
            MacroName: "D7KSUP007",
            JsonParams: JSON.stringify(kriterler),
            MacroKey: "LogoEvrakSil",
          };

          this.$vs.loading();

          await this.$http
            .post("Com/RunMacroWithAuth", request)
            .then(async (response0) => {
              console.log("Silme işlemi response:", response0);

              const response = JSON.parse(response0.data.data);

              if (response.result == true) {
                this.$vs.notify({
                  title: "Başarılı",
                  text: "Talep başarıyla silindi.",
                  color: "success",
                  position: "top-center",
                });

                if (this.talepleriGetir) {
                  await this.talepleriGetir();
                }

                await this.EkraniTemizle();
                this.$vs.loading.close();
              } else {
                this.$vs.loading.close();
                this.$vs.notify({
                  title: "Hata",
                  text:
                    "Silme işlemi başarısız. " +
                    (response.message || "Lütfen tekrar deneyiniz."),
                  color: "danger",
                  position: "top-center",
                });
              }
            })
            .catch((error) => {
              this.$vs.loading.close();
              this.$vs.notify({
                title: "Hata",
                text:
                  "Silme işlemi sırasında hata oluştu. " +
                  ((error &&
                    error.response &&
                    error.response.data &&
                    error.response.data.message) ||
                    error.message ||
                    ""),
                color: "danger",
                position: "top-center",
              });
            });
        },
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
