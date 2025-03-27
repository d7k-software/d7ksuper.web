<template>
  <div>
    <div class="vx-row">
      <div class="vx-col w-full lg:w-3/12">
        <div class="vx-row">
          <div class="vx-col w-full lg:w-6/12 mt-6"></div>
          <div class="vx-col w-full lg:w-6/12 mt-6">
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
            <DxDataGrid
              :data-source="paletSource"
              height="60vh"
              :word-wrap-enabled="true"
              :show-borders="true"
              :show-row-lines="true"
              :row-alternation-enabled="false"
              :allow-column-reordering="true"
              :allow-column-resizing="true"
              :column-auto-width="true"
              :remote-operations="false"
              :column-min-width="50"
              @row-updated="editRecord"
            >
              <DxPaging :enabled="true" />

              <DxPager
                :show-page-size-selector="true"
                :allowed-page-sizes="pageSizes"
                :show-info="true"
              />
              <DxColumnFixing :enabled="true" />
              <DxColumnChooser :enabled="false" />
              <DxFilterPanel :visible="true" />
              <DxHeaderFilter :visible="true" />
              <DxGroupPanel :visible="false" />
              <DxGrouping :auto-expand-all="false" />

              <DxFilterRow :visible="true" />

              <DxEditing
                :allow-updating="true"
                :allow-adding="false"
                :allow-deleting="false"
                mode="cell"
              />

              <DxColumn
                data-field="KOD"
                caption="Stok Kodu"
                :allow-editing="false"
              />

              <DxColumn
                :width="140"
                data-field="MIKTAR"
                caption="Sevk Miktarı"
                cssClass="ColumnsColor"
                alignment="right"
                format="#,##0.###"
                data-type="number"
                :allow-editing="false"
              ></DxColumn>
              <DxColumn
                :width="140"
                data-field="PALET_MIKTAR"
                caption="Palete Eklenen Miktar"
                alignment="right"
                format="#,##0.###"
                data-type="number"
                :allow-editing="false"
              ></DxColumn>

              <DxColumn
                data-field="BIRIM"
                caption="Birim"
                :allow-editing="false"
              ></DxColumn>
            </DxDataGrid>
          </div>
        </div>
      </div>
      <div class="vx-col w-full lg:w-9/12">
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
              disabled
              style="color: red"
              class="w-full"
              label="Sevk Emri No"
              v-model="selectedPalet.SEVKEMRINO"
            />
          </div>
          <div class="vx-col w-full lg:w-2/12">
            <vs-input
              style="color: red"
              disabled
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
          <div class="vx-col w-full lg:w-1/12"></div>
          <div class="vx-col w-full lg:w-2/12 mt-2">
            <vs-button
              class="w-full mt-6"
              @click="clearPage()"
              icon-pack="feather"
              icon="icon-trash"
              color="danger"
              >Temizle
            </vs-button>
          </div>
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
          <div class="vx-col lg:w-4/12 w-full">
            <vs-input
              style="color: red"
              class="w-full"
              disabled
              label="Müşteri Adı"
              v-model="selectedPalet.CARI_AD"
            />
          </div>
          <div class="vx-col lg:w-8/12 w-full">
            <vs-input
              style="color: red"
              class="w-full"
              label="Açıklama"
              v-model="selectedPalet.ACIKLAMA"
            />
          </div>
        </div>
        <div class="vx-row mt-3">
          <div class="vx-col w-full lg:w-2/12">
            <vs-button
              class="w-full mt-6"
              @click="paletEkle()"
              icon-pack="feather"
              icon="icon-plus"
              >Palet Ekle
            </vs-button>
          </div>
        </div>
        <div class="vx-row mt-3">
          <div class="vx-col w-full">
            <b-card style="height: 60vh; overflow-y: auto">
              <div class="row">
                <b-col
                  v-for="(palet, index) in pallets"
                  :key="index"
                  md="4"
                  class="mt-3"
                >
                  <div class="vx-row">
                    <div class="vx-col w-full">
                      <b-card>
                        <div class="vx-row">
                          <div class="vx-col w-full lg:w-4/12">
                            <label class="mt-3">
                              <b> {{ palet.PALET }} - Palet</b>
                            </label>
                          </div>

                          <div class="vx-col w-full lg:w-4/12">
                            <div class="vx-row">
                              <div class="vx-col w-full lg:w-4/12">
                                <label class="mt-3">KG</label>
                              </div>
                              <div class="vx-col w-full lg:w-8/12">
                                <vs-input
                                  style="color: red"
                                  class="w-full"
                                  v-model="palet.PALETKG"
                                />
                              </div>
                            </div>
                          </div>
                          <div class="vx-col w-full lg:w-2/12">
                            <vs-button
                              class="w-full"
                              color="success"
                              @click="satirEkle(palet)"
                              icon-pack="feather"
                              icon="icon-plus"
                            >
                            </vs-button>
                          </div>
                          <div class="vx-col w-full lg:w-2/12">
                            <vs-button
                              class="w-full"
                              color="danger"
                              @click="paletSil(palet)"
                              icon-pack="feather"
                              icon="icon-trash"
                            >
                            </vs-button>
                          </div>
                        </div>
                        <div class="vx-row mt-2">
                          <div class="vx-col w-full">
                            <b-table
                              :items="palet.DATA"
                              :fields="palletHead"
                              bordered
                              striped
                              hover
                              small
                              sticky-header
                              style="
                                height: 250px;
                                overflow-y: auto;
                                overflow-x: hidden;
                              "
                            >
                              <template #cell(KARTONS)="data">
                                <div class="vx-row">
                                  <div class="vx-col w-full">
                                    <vs-input
                                      size="small"
                                      class="w-full"
                                      v-model="data.item.KARTONS"
                                    />
                                  </div>
                                </div>
                              </template>
                              <template #cell(ACTION)="data">
                                <div class="vx-row">
                                  <div class="vx-col w-full">
                                    <vs-button
                                      class="w-full"
                                      color="danger"
                                      size="small"
                                      @click="paletSatirSil(data.item)"
                                      icon-pack="feather"
                                      icon="icon-trash"
                                    >
                                    </vs-button>
                                  </div>
                                </div>
                              </template>
                            </b-table>
                          </div>
                        </div>
                      </b-card>
                    </div>
                  </div>
                </b-col>
              </div>
            </b-card>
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
              data-field="CARI_KOD"
              caption="Müşteri Kod"
              :allow-editing="false"
            />
            <DxColumn
              data-field="CARI_AD"
              caption="Müşteri Ad"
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
                <div class="vx-col w-full lg:w-6/12">
                  <vx-tooltip text="Evrak Aç">
                    <vs-button
                      radius
                      size="small"
                      color="success"
                      type="filled"
                      icon-pack="feather"
                      icon="icon-send"
                      @click="selectSevkEmri(data.data)"
                    ></vs-button>
                  </vx-tooltip>
                </div>
                <div class="vx-col w-full lg:w-6/12"></div>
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
              data-field="CARI_KOD"
              caption="Müşteri Kod"
              :allow-editing="false"
            />
            <DxColumn
              data-field="CARI_AD"
              caption="Müşteri Ad"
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
                <div class="vx-col w-full lg:w-6/12">
                  <vx-tooltip text="Evrak Sil">
                    <vs-button
                      radius
                      size="small"
                      color="danger"
                      type="filled"
                      icon-pack="feather"
                      icon="icon-trash"
                      @click="selectPaletSil(data.data)"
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
      class="holamundo"
      title="Palet Dağıtım"
      :active.sync="paletEklePopup"
      style="z-index: 9 !important"
    >
      <div class="vx-row w-full mt-6">
        <div class="vx-col w-full lg:w-9/12"></div>
        <div class="vx-col w-full lg:w-3/12">
          <vs-button
            class="w-full"
            color="success"
            @click="addRowPalet()"
            icon-pack="feather"
            icon="icon-save"
            >Palete Ekle
          </vs-button>
        </div>
      </div>
      <div class="vx-row w-full mt-6">
        <div class="vx-col w-full">
          <DxDataGrid
            :data-source="paletSource"
            height="60vh"
            :word-wrap-enabled="true"
            :show-borders="true"
            :show-row-lines="true"
            :row-alternation-enabled="false"
            :allow-column-reordering="true"
            :allow-column-resizing="true"
            :column-auto-width="true"
            :remote-operations="false"
            :column-min-width="50"
            @row-updated="editRecord"
          >
            <DxPaging :enabled="true" />

            <DxPager
              :show-page-size-selector="true"
              :allowed-page-sizes="pageSizes"
              :show-info="true"
            />
            <DxColumnFixing :enabled="true" />
            <DxColumnChooser :enabled="false" />
            <DxFilterPanel :visible="true" />
            <DxHeaderFilter :visible="true" />
            <DxGroupPanel :visible="false" />
            <DxGrouping :auto-expand-all="false" />

            <DxFilterRow :visible="true" />

            <DxEditing
              :allow-updating="true"
              :allow-adding="false"
              :allow-deleting="false"
              mode="cell"
            />
            <DxColumn
              data-field="ARTNO"
              caption="Artno"
              :allow-editing="false"
            />
            <DxColumn
              data-field="KOD"
              caption="Stok Kodu"
              :allow-editing="false"
            />

            <DxColumn
              :width="140"
              data-field="MIKTAR"
              caption="Sevk Miktarı"
              cssClass="ColumnsColor"
              alignment="right"
              format="#,##0.###"
              data-type="number"
              :allow-editing="false"
            ></DxColumn>
            <DxColumn
              :width="140"
              data-field="PALET_MIKTAR"
              caption="Palete Eklenen Miktar"
              alignment="right"
              format="#,##0.###"
              data-type="number"
              :allow-editing="false"
            ></DxColumn>

            <DxColumn
              :width="140"
              data-field="EDIT_MIKTAR"
              caption="Palete Eklenecek Miktar"
              cssClass="ColumnsAutomatic"
              alignment="right"
              format="#,##0.###"
              data-type="number"
              :allow-editing="true"
            ></DxColumn>
            <DxColumn
              data-field="BIRIM"
              caption="Birim"
              :allow-editing="false"
            ></DxColumn>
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
import yaziciServisi from "../../yaziciServisi";
export default {
  props: ["url", "comp"],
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
      paletSource: new DataSource({
        store: new ArrayStore({
          data: null,
          key: "ID",
        }),
      }),
      sevkPopup: false,
      paletlerPopup: false,
      paletEklePopup: false,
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
          key: "MIKTAR",
          label: "Miktar",
          sortable: false,
        },

        {
          key: "BIRIM",
          label: "Birim",
          sortable: false,
        },
        {
          key: "PALET_MIKTAR",
          label: "Paletteki Miktar",
          sortable: false,
        },
      ],
      palletHead: [
        { key: "KOD", label: "Kod" },
        {
          key: "MIKTAR",
          label: "Miktar",
          thClass: "text-right",
          tdClass: "text-right",
        },
        { key: "KARTONS", label: "Karton" },
        { key: "ACTION", label: "İşlem" },
      ],
      isBusy: false,
      pallets: [],
      selectedPalet: {
        EVRAKNO: "",
        TARIH: "",
        ACIKLAMA: "",
        SEVKEMRINO: "",
        CARI_AD: "",
      },
      selectedRow: "",
    };
  },
  methods: {
    async selectPaletSil(satir) {
      this.paletlerPopup = false;
      this.$vs.dialog({
        type: "confirm",
        color: "danger",
        title: `Evrak Sil`,
        text: "Silmek istediğinizden eminmisiniz.",
        acceptText: "Sil",
        cancelText: "Vazgeç",
        accept: async () => {
          var JsonParams = {
            ModulName: "ZU_PALET00",
            DocNo: satir.EVRAKNO,
          };
          var jsonconvert = JSON.stringify(JsonParams);
          var request = {
            FunctionName: "d7kRun",
            MacroName: "D7KSUP007",
            JsonParams: jsonconvert,
            MacroKey: "EvrakSil",
          };
          this.$vs.loading();
          await this.$http
            .post("Com/RunMacroWithAuth", request)
            .then(async (response0) => {
              var response = JSON.parse(response0.data.data);
              if (response.result == true) {
                this.$vs.notify({
                  title: "Başarılı",
                  text: "İşlem Başarılı.",
                  color: "success",
                  position: "top-center",
                });
                this.$vs.loading.close();
                await this.clearPage();
              } else {
                this.$vs.loading.close();
                this.$vs.notify({
                  title: "Hata",
                  text:
                    "İşlem Hatalı Lütfen Tekrar Deneyiniz !!" +
                    response.message,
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
                text:
                  "İşlem Hatalı Lütfen Tekrar Deneyiniz !" + response.message,
                color: "danger",
                position: "top-center",
              });
            });
        },
      });
    },
    async paletSatirSil(satir) {
      var paletArray = this.pallets.filter((s) => s.PALET == satir.PALETNO);

      paletArray[0].DATA = paletArray[0].DATA.filter(
        (item) => JSON.stringify(item) !== JSON.stringify(satir)
      );

      var select = this.paletSource
        .store()
        ._array.filter((s) => s.ARTNO == satir.ARTNO);
      if (select != null) {
        select[0].PALET_MIKTAR = select[0].PALET_MIKTAR - satir.MIKTAR;
        this.paletSource.reload();
      }
    },
    //
    async editRecord(e) {
      var satir = e.data;
      if (satir.PALET_MIKTAR + satir.EDIT_MIKTAR > satir.MIKTAR) {
        satir.EDIT_MIKTAR = 0;
        this.$vs.notify({
          title: "Hata",
          text: "Sevk Miktarından büyük Olamaz..!",
          color: "red",
          position: "top-center",
        });
        return;
      }
    },
    async addRowPalet() {
      var satirlar = this.paletSource.store()._array;

      var ekleSatir = this.pallets.filter(
        (s) => s.PALET == this.selectedRow.PALET
      );
      if (ekleSatir != null) {
        ekleSatir = ekleSatir[0];
      }

      for (var i = 0; i < satirlar.length; i++) {
        var satir = satirlar[i];
        if (satir.EDIT_MIKTAR > 0) {
          var row = {
            ARTNO: satir.ARTNO,
            MIKTAR: satir.EDIT_MIKTAR,
            KOD: satir.KOD,
            KARTONS: "",
            PALETNO: this.selectedRow.PALET,
          };
          ekleSatir.DATA.push(row);
          satir.PALET_MIKTAR = satir.PALET_MIKTAR + satir.EDIT_MIKTAR;
          satir.EDIT_MIKTAR = 0;
        }
      }
      this.paletEklePopup = false;
    },
    async satirEkle(satir) {
      this.selectedRow = satir;

      if (this.paletSource.store()._array == 0) {
        this.$vs.notify({
          title: "Hata",
          text: "Sevk Emri Satırları Boş Olamaz..!",
          color: "red",
          position: "top-center",
        });
        return;
      }

      this.paletEklePopup = true;

      this.paletSource.reload();
    },
    async paletSil(palet) {
      if (palet.DATA.length > 0) {
        var satirlar = palet.DATA;
        for (var i = 0; i < satirlar.length; i++) {
          var satir = satirlar[i];

          var select = this.paletSource
            .store()
            ._array.filter((s) => s.ARTNO == satir.ARTNO);
          if (select != null) {
            select[0].PALET_MIKTAR = select[0].PALET_MIKTAR - satir.MIKTAR;
            this.paletSource.reload();
          }
        }
      }

      let index = this.pallets.findIndex((p) => p.PALET === palet.PALET);
      if (index !== -1) {
        this.pallets.splice(index, 1);
      }
    },
    async paletEkle() {
      let maxPaletNo =
        this.pallets.length > 0
          ? Math.max(...this.pallets.map((p) => p.PALET)) + 1
          : 1;

      let palet = {
        PALET: maxPaletNo,
        PALETKG: 0,
        DATA: [],
      };
      this.pallets.push(palet);
    },
    // palet evrakı kaydet makrosu
    async paletKaydet() {
      if (this.pallets.length > 0) {
        var req = [];
        for (var i = 0; i < this.pallets.length; i++) {
          if (this.pallets[i].DATA.length == 0) {
            this.$vs.notify({
              title: "Hata",
              text: "Lütfen paletlerin yüklemesini tamamlayınız..!",
              color: "danger",
              position: "top-center",
            });
            return;
          } else {
            this.pallets[i].DATA.forEach((or) => {
              const reqItem = {
                ARTNO: or.ARTNO,
                KOD: or.KOD,
                MIKTAR: or.MIKTAR,
                TRNUM: or.TRNUM !== undefined ? or.TRNUM : "",
                PALETNO: this.pallets[i].PALET,
                PALETKG: this.pallets[i].PALETKG,
                KARTONS: or.KARTONS,
              };

              req.push(reqItem);
            });
          }
        }
      } else {
        this.$vs.notify({
          title: "Hata",
          text: "Lütfen paletlerin yüklemesini tamamlayınız..!",
          color: "danger",
          position: "top-center",
        });
        return;
      }

      this.$vs.dialog({
        type: "confirm",
        color: "danger",
        title: `Palet Dağıtımı Oluştur`,
        text: "Palet Evraki Oluşturmak İstediğinizden Emin misiniz ?",
        acceptText: "Evet",
        cancelText: "Vazgeç",
        accept: async () => {
          this.$vs.loading();
          var jsonmodel = {
            TARIH: moment(new Date()).format("YYYY/MM/DD"),
            ACIKLAMA: this.selectedPalet.ACIKLAMA,
            SEVKEMRINO: this.selectedPalet.SEVKEMRINO,
            EVRAKNO: this.selectedPalet.EVRAKNO,
            satirlar: req,
          };
          var jsonconvert = JSON.stringify(jsonmodel);

          var request = {
            FunctionName: "d7kRun",
            MacroName: "D7KSUP007",
            JsonParams: jsonconvert,
            MacroKey: "PaletDagitimOlustur",
          };

          await this.$http
            .post("Com/RunMacroWithAuth", request)
            .then(async (response0) => {
              var response = JSON.parse(response0.data.data);
              if (response.result == true) {
                this.$vs.notify({
                  title: "Başarılı",
                  text: "İşlem Başarılı.",
                  color: "success",
                  position: "top-center",
                });

                var row = {
                  EVRAKNO: response.data,
                };
                var item = {
                  EVRAKNO: response.data,
                  TARIH: moment(new Date()).format("YYYY/MM/DD"),
                  ACIKLAMA: this.selectedPalet.ACIKLAMA,
                  SEVKEMRINO: this.selectedPalet.SEVKEMRINO,
                  CARI_AD: this.selectedPalet.CARI_AD,
                };
                await this.clearPage();
                await this.selectingPalet(item);

                this.$vs.loading.close();
              } else {
                this.$vs.loading.close();
                this.$vs.notify({
                  title: "Hata",
                  text:
                    "İşlem Hatalı Lütfen Tekrar Deneyiniz !!" +
                    response.message,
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
                text:
                  "İşlem Hatalı Lütfen Tekrar Deneyiniz !" + response.message,
                color: "danger",
                position: "top-center",
              });
            });
        },
      });
    },
    // Seçili sevk emrinden palet evrak satirlarini varsa getir...
    async sevktenPaletSatirlariGetir(satir) {
      this.$vs.loading();
      this.kriterler1 = {
        metin1: satir.EVRAKNO,
        queryKey: "OlusturulmusPaletSatirlariSevkEmrindenGetir",
      };
      await this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then(async (response) => {
          this.$vs.loading.close();
          if (response.status == 200) {
            var satirlar = JSON.parse(response.data.data.dataJson);
            this.pallets = [];

            satirlar.forEach((item) => {
              let existingPallet = this.pallets.find(
                (p) => p.PALET === item.PALETNO
              );

              if (existingPallet) {
                existingPallet.DATA.push(item);
              } else {
                this.pallets.push({
                  PALET: item.PALETNO,
                  PALETKG: item.PALETKG,
                  DATA: [item],
                });
              }
            });

            var rows = this.paletSource.store()._array;
            // satirlar içindeki KOD'lara göre PALET_MIKTAR hesapla ve rows içine yaz
            rows.forEach((row) => {
              row.PALET_MIKTAR = satirlar
                .filter((satir) => satir.KOD === row.KOD) // KOD eşleşenleri al
                .reduce((toplam, satir) => toplam + satir.MIKTAR, 0); // MIKTAR'ları topla
            });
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
    // Seçili sevk emrinden palet evrağı varsa getir...
    async sevktenPaletGetir(satir) {
      this.$vs.loading();

      this.kriterler1 = {
        metin1: satir.EVRAKNO,
        queryKey: "OlusturulmusPaletEvrakiSevkEmrinden",
      };
      await this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then(async (response) => {
          this.$vs.loading.close();
          if (response.status == 200) {
            var satirlar = JSON.parse(response.data.data.dataJson);
            if (satirlar != null && satirlar.length > 0) {
              this.selectedPalet = {
                EVRAKNO: satirlar[0].EVRAKNO,
                TARIH: satirlar[0].TARIH,
                ACIKLAMA: satirlar[0].ACIKLAMA,
                SEVKEMRINO: satirlar[0].SEVKEMRINO,
                CARI_AD: satirlar[0].CARI_AD,
              };
              yaziciServisi.evrakSec(
                this.selectedPalet.EVRAKNO,
                this.comp.key,
                this.$http
              );
              await this.sevktenPaletSatirlariGetir(satir);
            } else {
              this.$vs.notify({
                title: "Uyarı",
                text: "Sevk Emri için herhangi bir dağıtım oluşturulmamış..!!",
                color: "warning",
                position: "top-center",
              });
              this.pallets = [];
              this.selectedPalet = {
                EVRAKNO: "",
                TARIH: "",
                ACIKLAMA: "",
                SEVKEMRINO: satir.EVRAKNO,
                CARI_AD: satir.CARI_AD,
              };
            }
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
    // Sevk emri seçerek evrak aç
    async selectSevkEmri(satir) {
      this.$vs.loading();
      this.selectedPalet.SEVKEMRINO = satir.EVRAKNO;
      this.paletSource = new DataSource({
        store: new ArrayStore({
          data: null,
          key: "ID",
        }),
      });
      this.kriterler1 = {
        metin1: satir.EVRAKNO,
        queryKey: "OlusturulmusSevkEmirleriniSatirlariniGetirPalet",
      };
      await this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then(async (response) => {
          this.$vs.loading.close();
          if (response.status == 200) {
            var satirlar = JSON.parse(response.data.data.dataJson);
            satirlar.forEach((or) => {
              this.paletSource
                .store()
                .insert(or)
                .then(() => this.paletSource.reload());
            });
            this.sevkPopup = false;
            await this.sevktenPaletGetir(satir);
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
    // Seçili sevk emir satırları
    async selectedSevk(satir) {
      this.$vs.loading();
      this.selectedPalet.SEVKEMRINO = satir.EVRAKNO;
      this.paletSource = new DataSource({
        store: new ArrayStore({
          data: null,
          key: "ID",
        }),
      });
      this.kriterler1 = {
        metin1: satir.EVRAKNO,
        queryKey: "OlusturulmusSevkEmirleriniSatirlariniGetirPalet",
      };
      await this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then(async (response) => {
          this.$vs.loading.close();
          if (response.status == 200) {
            var satirlar = JSON.parse(response.data.data.dataJson);
            satirlar.forEach((or) => {
              this.paletSource
                .store()
                .insert(or)
                .then(() => this.paletSource.reload());
            });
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
    //OlusturulmusSevkEmirleriniGetir2
    async selectList() {
      this.$vs.loading();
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
          this.$vs.loading.close();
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
    // Palet Satırlarını getir
    async selectedPaletGetir(satir) {
      this.$vs.loading();

      this.kriterler1 = {
        metin1: satir.EVRAKNO,
        queryKey: "OlusturulmusPaletSatirlariGetir",
      };
      yaziciServisi.evrakSec(satir.EVRAKNO, this.comp.key, this.$http);

      await this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then((response) => {
          this.$vs.loading.close();
          if (response.status == 200) {
            var satirlar = JSON.parse(response.data.data.dataJson);
            this.pallets = [];

            satirlar.forEach((item) => {
              let existingPallet = this.pallets.find(
                (p) => p.PALET === item.PALETNO
              );

              if (existingPallet) {
                existingPallet.DATA.push(item);
              } else {
                this.pallets.push({
                  PALET: item.PALETNO,
                  PALETKG: item.PALETKG,
                  DATA: [item],
                });
              }
            });

            var rows = this.paletSource.store()._array;
            // satirlar içindeki KOD'lara göre PALET_MIKTAR hesapla ve rows içine yaz
            rows.forEach((row) => {
              row.PALET_MIKTAR = satirlar
                .filter(
                  (satir) => satir.KOD === row.KOD && satir.ARTNO === row.ARTNO
                ) // KOD eşleşenleri al
                .reduce((toplam, satir) => toplam + satir.MIKTAR, 0); // MIKTAR'ları topla
            });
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
    // Palet Seçimi
    async selectingPalet(item) {
      this.selectedPalet = {
        EVRAKNO: item.EVRAKNO,
        TARIH: item.TARIH,
        ACIKLAMA: item.ACIKLAMA,
        SEVKEMRINO: item.SEVKEMRINO,
        CARI_AD: item.CARI_AD,
      };
      this.paletlerPopup = false;

      var satir = {
        EVRAKNO: item.SEVKEMRINO,
      };
      await this.selectedSevk(satir);
      await this.selectedPaletGetir(item);
    },
    async getPalets() {
      this.$vs.loading();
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
          this.$vs.loading.close();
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
    async clearPage() {
      this.sevkSatirlar = [];
      this.pallets = [];
      this.selectedRow = "";
      this.paletSource = new DataSource({
        store: new ArrayStore({
          data: null,
          key: "ID",
        }),
      });
      this.selectedPalet = {
        EVRAKNO: "",
        TARIH: "",
        ACIKLAMA: "",
        SEVKEMRINO: "",
        CARI_AD: "",
      };
    },
  },
};
</script>

<style></style>
