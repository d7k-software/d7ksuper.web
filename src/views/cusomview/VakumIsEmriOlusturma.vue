<template>
  <div class="vx-row">
    <div class="vx-col w-full">
      <div class="vx-row">
        <div class="vx-col w-full lg:w-6/12">
          <div class="vx-row mt-2">
            <div class="vx-col w-full">
              <h6 style="color: red">
                1 PLAKADAN ÇIKACAK ÜRÜNLERİ VE MİKTARLARINI SEÇİNİZ
              </h6>
            </div>
          </div>
          <div class="vx-row mt-1">
            <div class="vx-col w-full lg:w-6/12">
              <div class="vx-row mt-1">
                <div class="vx-col w-full lg:w-3/12">
                  <label style="color: red" class="mt-1"> Vakum </label>
                </div>
                <div class="vx-col w-full lg:w-9/12">
                  <vx-input-group
                    prependClasses="border border-solid border-grey border-r-0"
                    style="border-radius: 0 !important"
                  >
                    <template slot="prepend">
                      <div
                        class="prepend-text flex items-end justify-center w-10"
                      >
                        <a
                          href="#"
                          @click="tezgahCikis"
                          class="flex items-center text-sm"
                          style="padding-bottom: 2.5px"
                        >
                          <feather-icon
                            icon="SearchIcon"
                            svgClasses="w-6 h-6"
                          />
                        </a>
                      </div>
                    </template>
                    <vs-input
                      placeholder=""
                      v-model="vakumSearch"
                      class="w-full"
                      size="small"
                      @keyup.enter="tezgahCikis()"
                    />
                  </vx-input-group>
                </div>
              </div>
              <div class="vx-row mt-2">
                <div class="vx-col w-full lg:w-3/12">
                  <label style="color: red" class="mt-1"> Miktar </label>
                </div>
                <div class="vx-col w-full lg:w-9/12">
                  <vs-input
                    class="w-full"
                    v-model="miktar"
                    type="number"
                    size="small"
                  />
                </div>
              </div>
            </div>
            <div class="vx-col w-full lg:w-6/12">
              <div class="vx-row">
                <div class="vx-col w-full">
                  <vs-card class="w-full" style="background-color: greenyellow">
                    <div class="vx-row">
                      <div class="vx-col w-full">
                        <h6
                          style="color: red"
                          v-if="selectedVakum != undefined"
                        >
                          {{ selectedVakum.KOD }}
                        </h6>
                      </div>
                    </div>
                    <div class="vx-row mt-1">
                      <div class="vx-col w-full">
                        <h6
                          style="color: red"
                          v-if="selectedVakum != undefined"
                        >
                          {{ selectedVakum.AD }}
                        </h6>
                      </div>
                    </div>
                  </vs-card>
                </div>
              </div>
              <div class="vx-row">
                <div class="vx-col w-full lg:w-6/12">
                  <vs-button
                    class="w-full"
                    color="danger"
                    @click="clearPage()"
                    size="small"
                  >
                    Temizle
                  </vs-button>
                </div>
                <div class="vx-col w-full lg:w-6/12">
                  <vs-button
                    class="w-full"
                    color="success"
                    @click="addCode()"
                    size="small"
                  >
                    Kod Ekle
                  </vs-button>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div class="vx-col w-full lg:w-6/12">
          <div class="vx-row">
            <div class="vx-col w-full lg:w-6/12">
              <div class="vx-row mt-1">
                <div class="vx-col w-full">
                  <h5 style="color: red">PLAKA SEÇİMİ</h5>
                </div>
              </div>
              <div class="vx-row mt-2">
                <div class="vx-col w-full lg:w-4/12">
                  <label style="color: red" class="mt-1"> Plaka Seç </label>
                </div>
                <div class="vx-col w-full lg:w-8/12">
                  <vx-input-group
                    prependClasses="border border-solid border-grey border-r-0"
                    style="border-radius: 0 !important"
                  >
                    <template slot="prepend">
                      <div
                        class="prepend-text flex items-end justify-center w-10"
                      >
                        <a
                          href="#"
                          @click="plakaCikis"
                          class="flex items-center text-sm"
                          style="padding-bottom: 2.5px"
                        >
                          <feather-icon
                            icon="SearchIcon"
                            svgClasses="w-6 h-6"
                          />
                        </a>
                      </div>
                    </template>
                    <vs-input
                      placeholder=""
                      v-model="plakaSearch"
                      class="w-full"
                      size="small"
                      @keyup.enter="plakaCikis()"
                    />
                  </vx-input-group>
                </div>
              </div>
              <div class="vx-row mt-2">
                <div class="vx-col w-full lg:w-4/12">
                  <label style="color: red" class="mt-2">
                    Pvc'ler İçin Baskı Başına M2
                  </label>
                </div>
                <div class="vx-col w-full lg:w-8/12">
                  <vs-input
                    class="w-full"
                    v-model="plakaM2"
                    type="number"
                    size="small"
                  />
                </div>
              </div>
            </div>
            <div class="vx-col w-full lg:w-6/12">
              <div class="vx-row">
                <div class="vx-col w-full">
                  <vs-card style="background-color: greenyellow" class="w-full">
                    <div class="vx-row">
                      <div class="vx-col w-full">
                        <h6
                          style="color: red"
                          v-if="selectedPlaka != undefined"
                        >
                          {{ selectedPlaka.KOD }}
                        </h6>
                      </div>
                    </div>
                    <div class="vx-row mt-1">
                      <div class="vx-col w-full">
                        <h6
                          style="color: red"
                          v-if="selectedPlaka != undefined"
                        >
                          {{ selectedPlaka.AD }}
                        </h6>
                      </div>
                    </div>
                    <div class="vx-row mt-1">
                      <div class="vx-col w-full">
                        <h6
                          style="color: red"
                          v-if="selectedPlaka != undefined"
                        >
                          Ağırlık: {{ selectedPlaka.AGIRLIK }}
                        </h6>
                      </div>
                    </div>
                    <div class="vx-row mt-1">
                      <div class="vx-col w-full">
                        <h6
                          style="color: red"
                          v-if="selectedPlaka != undefined"
                        >
                          Birim: {{ selectedPlaka.BIRIM }}
                        </h6>
                      </div>
                    </div>
                  </vs-card>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div class="vx-row mt-1">
        <div class="vx-col w-full">
          <DxDataGrid
            :data-source="dataSource"
            :show-borders="true"
            :remote-operations="false"
            :column-min-width="50"
            :show-row-lines="true"
            :word-wrap-enabled="false"
            :row-alternation-enabled="false"
            :allow-column-reordering="false"
            :allow-column-resizing="false"
            :column-auto-width="true"
            column-resizing-mode="widget"
            height="50vh"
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
            <DxColumnFixing :enabled="true" />
            <DxColumnChooser :enabled="false" />
            <DxGroupPanel :visible="false" />
            <DxHeaderFilter :visible="false" />
            <DxFilterRow :visible="false" />
            <DxFilterPanel :visible="false" />
            <DxGrouping :auto-expand-all="false" />

            <DxColumn
              :width="120"
              data-field="KOD"
              caption="Kod"
              :allow-editing="false"
              :visible="true"
            />
            <DxColumn
              data-field="AD"
              caption="Ad"
              :allow-editing="false"
              :visible="true"
            />
            <DxColumn
              :width="120"
              data-field="MIKTAR"
              caption="Miktar"
              alignment="right"
              format="#,##0.###"
              data-type="number"
              :allow-editing="true"
            ></DxColumn>
            <DxColumn
              :width="120"
              data-field="BIRIM"
              caption="Birim"
              :allow-editing="false"
              :visible="true"
            />
            <DxColumn
              :width="120"
              data-field="AGIRLIK"
              caption="Ağırlık"
              alignment="right"
              format="#,##0.###"
              data-type="number"
              :allow-editing="true"
            ></DxColumn>
            <DxColumn
              :width="120"
              :fixed="true"
              caption="İşlemler"
              fixedPosition="right"
              cellTemplate="KartTemplate"
            ></DxColumn>

            <template #KartTemplate="{ data }">
              <div class="flex flex-wrap">
                <vs-button
                  class="w-full"
                  size="small"
                  color="danger"
                  @click="deleteRow(data.data)"
                >
                  Çıkar
                </vs-button>
              </div>
            </template>
          </DxDataGrid>
        </div>
      </div>
      <div class="vx-row mt-2 mb-6">
        <div class="vx-col w-full lg:w-6/12">
          <div class="vx-row">
            <div class="vx-col w-full lg:w-3/12">
              <label style="color: red" class="mt-1"> Tezgah Seç </label>
            </div>
            <div class="vx-col w-full lg:w-9/12">
              <vs-select
                style="padding: 0px; margin: 0px; z-index: 1000 !important"
                autocomplete
                class="w-full"
                v-model="selectedTezgah"
              >
                <vs-select-item
                  :key="index"
                  :value="item.KOD"
                  :text="item.KOD + ' - ' + item.AD"
                  v-for="(item, index) in tezgahlar"
                />
              </vs-select>
            </div>
          </div>
          <div class="vx-row mt-3">
            <div class="vx-col w-full lg:w-3/12">
              <label style="color: red" class="mt-1"> Vakum Baskı Say </label>
            </div>
            <div class="vx-col w-full lg:w-9/12">
              <vs-input
                class="w-full"
                v-model="vakumBaski"
                type="number"
                size="small"
              />
            </div>
          </div>
        </div>
        <div class="vx-col w-full lg:w-4/12">
          <div class="vx-row">
            <div class="vx-col w-full">
              <vs-textarea
                label="İş Emri Notu"
                v-model="aciklama"
              ></vs-textarea>
            </div>
          </div>
        </div>
        <div class="vx-col w-full lg:w-2/12">
          <div class="vx-row">
            <div class="vx-col w-full">
              <vs-button class="w-full" color="success" @click="createJob()">
                İş Emri Oluştur
              </vs-button>
            </div>
          </div>
        </div>
      </div>
      <div class="vx-row mt-6 mb-6" style="height: 7vh"></div>
    </div>
    <vs-popup
      style="z-index: 60 !important; background-color: #2c2c2c"
      class="holamundo"
      title="Vakum Kodları"
      :active.sync="vakumPop"
    >
      <div class="vx-row mb-2">
        <div
          class="vx-col w-full"
          style="
            text-align: center;
            height: 50vh;
            display: flex;
            flex-direction: column;
          "
        >
          <DxDataGrid
            :data-source="vakumKodlar"
            :show-borders="true"
            :remote-operations="false"
            :column-min-width="50"
            :show-row-lines="true"
            :word-wrap-enabled="false"
            :row-alternation-enabled="false"
            :allow-column-reordering="false"
            :allow-column-resizing="false"
            :column-auto-width="true"
            column-resizing-mode="widget"
            height="50vh"
          >
            <DxEditing
              :allow-updating="false"
              :allow-adding="false"
              mode="cell"
              :allow-deleting="false"
              :use-icons="true"
            />

            <DxPaging :enabled="true" />
            <DxPager
              :show-page-size-selector="true"
              :allowed-page-sizes="pageSizes"
              :show-info="true"
            />
            <DxExport :enabled="false" :allow-export-selected-data="false" />
            <DxColumnFixing :enabled="true" />
            <DxColumnChooser :enabled="false" />
            <DxGroupPanel :visible="false" />
            <DxHeaderFilter :visible="false" />
            <DxFilterRow :visible="true" />
            <DxFilterPanel :visible="false" />
            <DxGrouping :auto-expand-all="false" />

            <DxColumn
              :width="120"
              data-field="KOD"
              caption="Kod"
              :allow-editing="false"
              :visible="true"
            />
            <DxColumn
              data-field="AD"
              caption="Ad"
              :allow-editing="false"
              :visible="true"
            />
            <DxColumn
              :width="100"
              data-field="AGIRLIK"
              caption="Ağırlık"
              alignment="right"
              cssClass="ColumnsColor"
            ></DxColumn>

            <DxColumn
              :width="120"
              :fixed="true"
              caption="İşlemler"
              fixedPosition="right"
              cellTemplate="KartTemplate"
            ></DxColumn>

            <template #KartTemplate="{ data }">
              <div class="flex flex-wrap">
                <vs-button
                  class="w-full"
                  color="success"
                  size="small"
                  @click="controlKod(data.data)"
                >
                  Seç
                </vs-button>
              </div>
            </template>
          </DxDataGrid>
        </div>
      </div>
      <div class="vx-row mt-5">
        <div class="vx-col w-full lg:w-3/12"></div>
        <div class="vx-col w-full lg:w-6/12"></div>
        <div class="vx-col w-full lg:w-3/12"></div>
      </div>
    </vs-popup>
    <vs-popup
      style="z-index: 60 !important; background-color: #2c2c2c"
      class="holamundo"
      title="Plakar"
      :active.sync="plakaPop"
    >
      <div class="vx-row mb-2">
        <div
          class="vx-col w-full"
          style="
            text-align: center;
            height: 50vh;
            display: flex;
            flex-direction: column;
          "
        >
          <DxDataGrid
            :data-source="plakalar"
            :show-borders="true"
            :remote-operations="false"
            :column-min-width="50"
            :show-row-lines="true"
            :word-wrap-enabled="false"
            :row-alternation-enabled="false"
            :allow-column-reordering="false"
            :allow-column-resizing="false"
            :column-auto-width="true"
            column-resizing-mode="widget"
            height="50vh"
          >
            <DxEditing
              :allow-updating="false"
              :allow-adding="false"
              mode="cell"
              :allow-deleting="false"
              :use-icons="true"
            />

            <DxPaging :enabled="true" />
            <DxPager
              :show-page-size-selector="true"
              :allowed-page-sizes="pageSizes"
              :show-info="true"
            />
            <DxExport :enabled="false" :allow-export-selected-data="false" />
            <DxColumnFixing :enabled="true" />
            <DxColumnChooser :enabled="false" />
            <DxGroupPanel :visible="false" />
            <DxHeaderFilter :visible="false" />
            <DxFilterRow :visible="true" />
            <DxFilterPanel :visible="false" />
            <DxGrouping :auto-expand-all="false" />

            <DxColumn
              :width="120"
              data-field="KOD"
              caption="Kod"
              :allow-editing="false"
              :visible="true"
            />
            <DxColumn
              data-field="AD"
              caption="Ad"
              :allow-editing="false"
              :visible="true"
            />
            <DxColumn
              :width="100"
              data-field="AGIRLIK"
              caption="Ağırlık"
              alignment="right"
              cssClass="ColumnsColor"
            ></DxColumn>

            <DxColumn
              :width="120"
              :fixed="true"
              caption="İşlemler"
              fixedPosition="right"
              cellTemplate="KartTemplate"
            ></DxColumn>

            <template #KartTemplate="{ data }">
              <div class="flex flex-wrap">
                <vs-button
                  class="w-full"
                  color="success"
                  size="small"
                  @click="controlPlaka(data.data)"
                >
                  Seç
                </vs-button>
              </div>
            </template>
          </DxDataGrid>
        </div>
      </div>
      <div class="vx-row mt-5">
        <div class="vx-col w-full lg:w-3/12"></div>
        <div class="vx-col w-full lg:w-6/12"></div>
        <div class="vx-col w-full lg:w-3/12"></div>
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
} from "devextreme-vue/data-grid";
import moment from "moment";
import notify from "devextreme/ui/notify";
import { BTabs, BTab } from "bootstrap-vue";
import DxButton from "devextreme-vue/button";
import { DxItem } from "devextreme-vue/form";
import DataSource from "devextreme/data/data_source";
import ArrayStore from "devextreme/data/array_store";
import vSelect from "vue-select";
import DxDateBox from "devextreme-vue/date-box";
export default {
  components: {
    DxDateBox,
    vSelect,
    BTabs,
    BTab,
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
    ArrayStore,
    DataSource,
    DxItem,
    DxButton,
    notify,
    moment,
  },
  data() {
    return {
      dataSource: new DataSource({
        store: new ArrayStore({
          data: null,
        }),
      }),
      pageSizes: [10, 20, 40, 50],
      miktar: 1,
      vakumKodlar: [],
      vakumSearch: "",
      selectedVakum: null,
      plakalar: [],
      plakaSearch: "",
      selectedPlaka: null,
      plakaM2: 0,
      vakumPop: false,
      plakaPop: false,
      aciklama: "",
      vakumBaski: 0,
      tezgahlar: [],
      selectedTezgah: null,
    };
  },
  created() {
    this.tezgahSearch();
  },
  methods: {
    // Sadece insert kaldı...
    async createJob() {
      var satirlar = this.dataSource.store()._array;
      let toplamAgirlik = 0;
      let plakaAgirligi = 0;
      // Ürünlerin toplam ağırlığını hesapla
      for (let i = 0; i < satirlar.length; i++) {
        const satir = satirlar[i];
        toplamAgirlik += (satir.MIKTAR || 0) * (satir.AGIRLIK || 0);
      }
      // Eğer plaka kodu "YM 01" ile başlıyorsa kontrol et
      if (
        this.selectedPlaka.KOD &&
        this.selectedPlaka.KOD.startsWith("YM 01")
      ) {
        plakaAgirligi = parseFloat(this.selectedPlaka.AGIRLIK);

        if (toplamAgirlik > plakaAgirligi) {
          this.$vs.notify({
            title: "Ağırlık Hatası",
            text: "Toplam ürün ağırlığı, plaka ağırlığını geçemez.",
            color: "danger",
            position: "top-center",
          });
          return;
        }
      }
      if (satirlar.length == 0) {
        this.$vs.notify({
          title: "Uyarı",
          text: "Liste boş olamaz..!",
          color: "danger",
          position: "top-center",
        });
        return;
      }
      if (this.vakumBaski == 0 || this.vakumBaski == null) {
        this.$vs.notify({
          title: "Uyarı",
          text: "Baskı sayısı boş olamaz..!",
          color: "danger",
          position: "top-center",
        });
        return;
      }
      if (
        this.selectedPlaka == 0 ||
        this.selectedPlaka == null ||
        this.selectedPlaka == ""
      ) {
        this.$vs.notify({
          title: "Uyarı",
          text: "Plaka seçim boş olamaz..!",
          color: "danger",
          position: "top-center",
        });
        return;
      }
      if (this.selectedTezgah == "" || this.selectedTezgah == null) {
        this.$vs.notify({
          title: "Uyarı",
          text: "Tezgah seçim boş olamaz..!",
          color: "danger",
          position: "top-center",
        });
        return;
      }

      var ttable = [];

      var satir1 = {
        TRNUM: "000001",
        KAYNAKTYPE: "I",
        KOD: this.selectedTezgah,
        OPERASYON: "",
        MIKTAR: 0,
        BIRIM: "SAAT",
      };
      var satir2 = {
        TRNUM: "000002",
        KAYNAKTYPE: "H",
        KOD: this.selectedPlaka.KOD,
        OPERASYON: "",
        MIKTAR: 0,
        BIRIM: this.selectedPlaka.BIRIM,
      };

      if ((this.selectedPlaka.KOD || "").substring(0, 5) === "HM 09") {
        if (!this.plakaM2 || this.plakaM2 === 0) {
          this.$vs.notify({
            title: "Uyarı",
            text: "HM 09 plaka için plakaM2 değeri girilmelidir.",
            color: "warning",
            position: "top-center",
          });
          return; // işlemi durdur
        }
        satir2.MIKTAR = (this.vakumBaski || 0) * this.plakaM2;
      } else {
        satir2.MIKTAR = this.vakumBaski || 0;
      }

      ttable.push(satir1);
      ttable.push(satir2);

      var yuzdeToplam = toplamAgirlik * this.vakumBaski;
      var reqItem = [];
      for (var i = 0; i < satirlar.length; i++) {
        var satir = satirlar[i];
        var dagitim =
          (satir.MIKTAR || 0) * (satir.AGIRLIK || 0) * (this.vakumBaski || 0);
        var dagitimYuzde =
          yuzdeToplam > 0 ? ((dagitim / yuzdeToplam) * 100).toFixed(2) : "0.00";
        var row = {
          TRNUM: String(i + 1).padStart(6, "0"),
          KOD: satir.KOD,
          MIKTAR: satir.MIKTAR * this.vakumBaski,
          BIRIM: satir.BIRIM,
          DAGITIM: dagitim.toFixed(2),
          DAGITIM_YUZDE: dagitimYuzde,
        };
        reqItem.push(row);
      }

      var EVRAK = {
        MAMULKOD: reqItem[0].KOD, //ilk kod
        MIKTAR: this.vakumBaski,
        BIRIM: reqItem[0].BIRIM, //ilk kod birim
        ACK: this.aciklama,
        TTABLE: ttable,
        TMTABLE: reqItem, //satırlar tablodaki
      };

      this.$vs.dialog({
        type: "confirm",
        color: "success",
        title: `Vakum`,
        text: "Vakum İş Emri Oluşturmak İstediğinizden Eminmisiniz ?",
        acceptText: "Evet",
        cancelText: "Vazgeç",
        accept: async () => {
          this.$vs.loading();
          this.kriterler1 = {
            metin1: JSON.stringify(EVRAK),
            queryKey: "VakumIsemriKaydet",
          };
          this.$http
            .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
            .then((response) => {
              this.$vs.loading.close();
              if (response.status == 200) {
                var satirlar = JSON.parse(response.data.data.dataJson);

                if (satirlar.length > 0) {
                  if (satirlar[0].Result == 0) {
                    this.$vs.dialog({
                      title: "Hata",
                      text: satirlar[0].ErrorMessage,
                      color: "danger",
                      acceptText: "Tamam",
                    });
                    return;
                  } else {
                    this.$vs.notify({
                      title: "Başarılı",
                      text: "İşlem Başarılı..!",
                      color: "success",
                      position: "top-center",
                    });
                    this.clearPage();
                  }
                }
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
      });
    },

    //
    async tezgahCikis() {
      if (this.vakumSearch == "" || this.vakumSearch == null) {
        this.$vs.notify({
          title: "Uyarı",
          text: "Arama Boş Olamaz..!",
          color: "warning",
          position: "top-center",
        });
        return;
      }
      this.$vs.loading();
      this.kriterler1 = {
        metin1: this.vakumSearch.toUpperCase(),
        queryKey: "VakumIsEmriKodBul",
      };
      this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then((response) => {
          this.$vs.loading.close();
          var satirlar = JSON.parse(response.data.data.dataJson);
          if (satirlar.length > 0) {
            this.vakumKodlar = satirlar;
            this.vakumPop = true;
            this.vakumSearch = "";
            this.selectedVakum = null;
          } else {
            this.$vs.notify({
              title: "Uyarı",
              text: "Kod Bulunamadı..!",
              color: "warning",
              position: "top-center",
            });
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
    async controlKod(row) {
      this.$vs.loading();
      this.selectedVakum = null;
      this.kriterler1 = {
        metin1: row.KOD,
        queryKey: "VakumIsEmriKodKontrol",
      };
      this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then((response) => {
          this.$vs.loading.close();
          var satirlar = JSON.parse(response.data.data.dataJson);
          this.selectedVakum = null;
          if (satirlar.length > 0) {
            var satir = satirlar[0];
            if (satir.SONUC == 0) {
              this.$vs.notify({
                title: "Hata",
                text: satir.ACK,
                color: "danger",
                position: "top-center",
              });
              return;
            } else {
              this.selectedVakum = row;
              this.vakumPop = false;
              this.$vs.notify({
                title: "Başarılı",
                text: "Seçim Başarılı..",
                color: "success",
                position: "top-center",
              });
            }
          } else {
            this.$vs.notify({
              title: "Uyarı",
              text: "Kod Uyumlu Değil...",
              color: "warning",
              position: "top-center",
            });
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
    async plakaCikis() {
      if (this.plakaSearch == "" || this.plakaSearch == null) {
        this.$vs.notify({
          title: "Uyarı",
          text: "Arama Boş Olamaz..!",
          color: "warning",
          position: "top-center",
        });
        return;
      }
      this.$vs.loading();
      this.kriterler1 = {
        metin1: this.plakaSearch.toUpperCase(),
        metin2: "",
        queryKey: "VakumIsEmriPlakaBul",
      };
      this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then((response) => {
          this.$vs.loading.close();
          var satirlar = JSON.parse(response.data.data.dataJson);
          if (satirlar.length > 0) {
            this.plakalar = satirlar;
            this.plakaPop = true;
            this.plakaSearch = "";
            this.selectedPlaka = null;
          } else {
            this.$vs.notify({
              title: "Uyarı",
              text: "Plaka Bulunamadı..!",
              color: "warning",
              position: "top-center",
            });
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
    async controlPlaka(row) {
      this.$vs.loading();
      this.selectedPlaka = null;
      this.kriterler1 = {
        metin1: row.KOD,
        queryKey: "VakumIsEmriPlakaKontrol",
      };
      this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then((response) => {
          this.$vs.loading.close();
          var satirlar = JSON.parse(response.data.data.dataJson);
          this.selectedPlaka = null;
          if (satirlar.length > 0) {
            var satir = satirlar[0];
            if (satir.SONUC == 0) {
              this.$vs.notify({
                title: "Hata",
                text: satir.ACK,
                color: "danger",
                position: "top-center",
              });
              return;
            } else {
              this.selectedPlaka = row;
              this.plakaPop = false;
              this.$vs.notify({
                title: "Başarılı",
                text: "Seçim Başarılı..",
                color: "success",
                position: "top-center",
              });
            }
          } else {
            this.$vs.notify({
              title: "Uyarı",
              text: "Plaka Uyumlu Değil...",
              color: "warning",
              position: "top-center",
            });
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
    async addCode() {
      if (this.miktar == 0) {
        this.$vs.notify({
          title: "Uyarı",
          text: "Miktar boş olamaz..!",
          color: "danger",
          position: "top-center",
        });
        return;
      }
      if (this.selectedVakum == null) {
        this.$vs.notify({
          title: "Uyarı",
          text: "Vakum Kod boş olamaz..!",
          color: "danger",
          position: "top-center",
        });
        return;
      }
      const kod = this.selectedVakum.KOD;
      // Aynı KOD var mı kontrol et
      const existing = this.dataSource
        .store()
        ._array.find((item) => item.KOD === kod);

      if (existing) {
        this.$vs.notify({
          title: "Uyarı",
          text: "Bu kod zaten eklenmiş!",
          color: "danger",
          position: "top-center",
        });
        return;
      }

      // Yeni satır ekle
      var satir = {
        KOD: this.selectedVakum.KOD,
        AD: this.selectedVakum.AD,
        BIRIM: this.selectedVakum.BIRIM,
        MIKTAR: this.miktar,
        AGIRLIK: this.selectedVakum.AGIRLIK,
      };
      this.dataSource
        .store()
        .insert(satir)
        .then(() => this.dataSource.reload());

      this.selectedVakum = null;
      this.miktar = 1;
    },
    async deleteRow(data) {
      this.dataSource.store().remove(data);
      this.dataSource.reload();
    },
    async clearPage() {
      this.selectedVakum = null;
      this.selectedPlaka = null;
      this.selectedTezgah = null;
      this.aciklama = "";
      this.miktar = 1;
      this.vakumBaski = 0;
      this.plakaM2 = 0;
      this.dataSource = new DataSource({
        store: new ArrayStore({
          data: null,
        }),
      });
    },

    async tezgahSearch() {
      this.kriterler1 = {
        queryKey: "VakumIsemriTezgahList",
      };
      this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then((res) => {
          this.tezgahlar = JSON.parse(res.data.data.dataJson);
        });
    },
  },
};
</script>

<style></style>
