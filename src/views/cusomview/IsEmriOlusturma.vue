<template>
  <div class="vx-row mt-1">
    <div class="vx-col w-full">
      <div class="vx-row mt-1">
        <div class="vx-col w-full lg:w-4/12">
          <small for="">Ürün Kodu</small>
          <vx-input-group
            class="mb-base"
            prependClasses="border border-solid border-grey border-r-0"
          >
            <template slot="prepend">
              <div class="prepend-text" @click="listele()">
                <a class="flex items-center text-sm">
                  <feather-icon icon="SearchIcon" svgClasses="w-5 h-5" />
                </a>
              </div>
            </template>
            <vs-input
              placeholder="Barkod"
              v-model="barcode"
              icon-no-border
              class="w-full"
              @keyup.enter="listele()"
            />
          </vx-input-group>
        </div>
        <div class="vx-col w-full lg:w-6/12"></div>
        <div class="vx-col w-full lg:w-2/12">
          <vs-button @click="temizle" class="w-full mt-6" color="danger">
            Temizle
          </vs-button>
        </div>
      </div>
      <div class="vx-row mt-1">
        <div class="vx-col w-full lg:w-4/12">
          <small for="">Ürün Kodu</small>
          <vs-input
            v-model="selectedKod"
            style="color: red"
            disabled
            class="w-full"
          ></vs-input>
        </div>
        <div class="vx-col w-full lg:w-4/12">
          <small for="">Ürün Adı</small>
          <vs-input
            v-model="selectedAd"
            style="color: red"
            disabled
            class="w-full"
          ></vs-input>
        </div>
        <div class="vx-col w-full lg:w-2/12">
          <small for="">Miktar</small>
          <vs-input
            v-model="miktar"
            type="number"
            style="color: red"
            class="w-full"
          ></vs-input>
        </div>
        <div class="vx-col w-full lg:w-2/12">
          <vs-button @click="makroSend" class="w-full mt-6" color="success">
            İş Emri Oluştur
          </vs-button>
        </div>
      </div>

      <vs-popup title="Ürünler" :active.sync="prodPopup">
        <div class="vx-row mt-2 mb-6">
          <div class="vx-col w-full">
            <DxDataGrid
              :data-source="productSource"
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
              height="60vh"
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
              <DxHeaderFilter :visible="true" />
              <DxFilterRow :visible="true" />
              <DxFilterPanel :visible="true" />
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
                :fixed="true"
                caption="İşlemler"
                fixedPosition="right"
                cellTemplate="KartTemplate"
              ></DxColumn>

              <template #KartTemplate="{ data }">
                <div class="flex flex-wrap">
                  <vs-button
                    class="w-full"
                    style="padding: 2px"
                    size="sm"
                    color="danger"
                    @click="selectRow(data.data)"
                    >Seç
                  </vs-button>
                </div>
              </template>
            </DxDataGrid>
          </div>
        </div>
      </vs-popup>
    </div>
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
  props: {
    makine: {
      type: Object,
    },
    mps: {
      type: Object,
    },
  },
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
      productSource: new DataSource({
        store: new ArrayStore({
          data: null,
        }),
      }),

      pageSizes: [10, 20, 40, 50],
      selectedKod: "",
      selectedAd: "",
      miktar: 0,
      barcode: "",
      prodPopup: false,
    };
  },
  created() {
    if (this.mps != null) {
      this.selectedKod = this.mps.KOD.trim();
      this.selectedAd = this.mps.AD;
      this.bomGetir();
    }
  },
  computed: {},
  watch: {},
  methods: {
    async temizle() {
      this.miktar = 0;
      this.selectedKod = "";
      this.selectedAd = "";
    },
    async makroSend() {
      if (this.miktar == 0 || this.miktar == "" || this.miktar == null) {
        this.$vs.notify({
          title: "Hata",
          text: "Miktar Boş veya 0 Olamaz...!",
          color: "danger",
          position: "top-center",
        });
        return;
      }
      if (
        this.selectedKod == 0 ||
        this.selectedKod == "" ||
        this.selectedKod == null
      ) {
        this.$vs.notify({
          title: "Hata",
          text: "Kod Seçimi Boş Olamaz...!",
          color: "danger",
          position: "top-center",
        });
        return;
      }

      this.$vs.dialog({
        type: "confirm",
        color: "success",
        title: "İş Emri",
        text: "İş Emrini Oluşturmak istediğinize Eminmisiniz ?",
        acceptText: "Evet",
        cancelText: "Vazgeç",
        accept: async () => {
          this.popupDetail = false;
          var jsonmodel = {
            MIKTAR: this.miktar,
            KOD: this.selectedKod,
          };

          this.$vs.loading();

          try {
            var request = {
              FunctionName: "d7kRun",
              MacroName: "D7KSUP007",
              JsonParams: JSON.stringify(jsonmodel),
              MacroKey: "Uts2IsEmriOlustur",
            };

            await this.$http
              .post("Com/RunMacroWithAuth", request)
              .then(async (response0) => {
                this.$vs.loading.close();

                var response = JSON.parse(response0.data.data);
                if (response.result == true) {
                  this.$vs.dialog({
                    title: "Başarılı",
                    text: response.message,
                    color: "success",
                    acceptText: "Kapat",
                    accept: null,
                  });

                  this.miktar = 0;
                  this.selectedKod = "";
                  this.selectedAd = "";
                } else {
                  this.$vs.loading.close();
                  this.$vs.dialog({
                    title: "Hata",
                    text:
                      "İşlem Hatalı Lütfen Tekrar Deneyiniz !!" +
                      response.message,
                    color: "danger",
                    position: "top-center",
                    time: 6000,
                  });
                  return;
                }
              });
          } catch {
            this.$vs.loading.close();
            this.$vs.dialog({
              color: "danger",
              title: "Hata",
              text: "bir sorun oluştu lütfen tekrar deneyin.!",
              acceptText: "Kapat",
              accept: null,
            });
          }
        },
      });
    },
    async selectRow(satir) {
      this.dataSource = new DataSource({
        store: new ArrayStore({
          data: null,
        }),
      });

      this.selectedKod = satir.KOD;
      this.selectedAd = satir.AD;
      this.prodPopup = false;
    },
    async listele() {
      this.selectedAd = "";
      this.selectedKod = "";
      this.$vs.loading();
      this.kriterler1 = {
        metin1: this.barcode.toUpperCase(),
        queryKey: "Uts2BomKodBul",
      };
      this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then((response) => {
          this.$vs.loading.close();
          if (response.status == 200) {
            var satirlar = JSON.parse(response.data.data.dataJson);
            this.productSource = new DataSource({
              store: new ArrayStore({
                data: satirlar,
              }),
            });
            this.productSource.reload();
            this.prodPopup = true;
            this.barcode = "";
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
    async bomGetir() {
      this.dataSource = new DataSource({
        store: new ArrayStore({
          data: null,
        }),
      });
      this.$vs.loading();
      this.kriterler1 = {
        metin1: this.selectedKod,
        queryKey: "Uts2BomListele",
      };
      this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then((response) => {
          this.$vs.loading.close();
          if (response.status == 200) {
            var satirlar = JSON.parse(response.data.data.dataJson);
            if (satirlar.length > 0) {
              this.dataSource = new DataSource({
                store: new ArrayStore({
                  data: satirlar,
                }),
              });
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
  },
};
</script>
<style></style>
