<template>
  <div id="profile-page">
    <div class="vx-row">
      <div class="vx-col w-full lg:w-9/12"></div>
      <div class="vx-col w-full lg:w-2/12">
        <vs-button class="w-full" color="danger" @click="delist()">Delist Ürün Ekle</vs-button>
      </div>
      <div class="vx-col w-full lg:w-1/12">
        <vs-button class="w-full" color="success" @click="listele()">Listele</vs-button>
      </div>
    </div>
    <div class="vx-row" style="margin-top:15px">
      <div class="vx-col w-full">
        <DxDataGrid
          :data-source="dataSource"
          :show-row-lines="true"
          :show-borders="true"
          :column-auto-width="true"
          height="600px"
        >
          <DxPager
            :show-page-size-selector="true"
            :allowed-page-sizes="pageSizes"
            :show-info="true"
          />
          <DxExport :enabled="true" :allow-export-selected-data="true" />
          <DxPaging :enabled="true" />
          <DxHeaderFilter :visible="true" />
          <DxFilterRow :visible="true" />
          <DxFilterPanel :visible="true" />
          <DxEditing
            :allow-updating="false"
            :allow-adding="false"
            mode="cell"
            :allow-deleting="false"
            :use-icons="true"
          />
          <DxGroupPanel :visible="true" />
          <DxGrouping :auto-expand-all="false" />

          <DxColumn data-field="ID" caption="ID" :visible="false" />
          <DxColumn width="140px" data-field="EVRAKNO" caption="Evrak No" :visible="false" />
          <DxColumn
            width="180px"
            cell-template="duzenleList"
            caption="Hangi Listeden"
            alignment="left"
          />
          <template #duzenleList="{ data }">
            <div class="vx-row" style="margin: auto;">
              <!-- onay bekliyor  -->
              <div class="vx-col w-full">
                <span v-if="data.data.HANGILIST == 'L'" class="flex items-center px-2 py-1 rounded">
                  <div class="h-3 w-3 rounded-full mr-2 bg-warning"></div>Ürün Listesi
                </span>
                <span v-if="data.data.HANGILIST == 'T'" class="flex items-center px-2 py-1 rounded">
                  <div class="h-3 w-3 rounded-full mr-2 bg-success"></div>Tüm Ürün Listesi
                </span>
              </div>
            </div>
          </template>

          <DxColumn width="150px" data-field="CH_KODU" caption="Müşteri" :allow-editing="false" />
          <DxColumn width="150px" data-field="STOK00_KOD" caption="Stok Kodu" alignment="left" />
          <DxColumn data-field="ACIKLAMA" caption="Açıklama" :allow-editing="false" />

          <DxColumn
            width="150px"
            data-field="TARIH"
            caption="Tarih"
            alignment="left"
            data-type="date"
            format="dd/MM/yyyy"
          />

          <DxColumn
            width="160px"
            caption="ACTIONS"
            cell-template="duzenleFiyat"
            :fixed="true"
            fixedPosition="right"
          />

          <template #duzenleFiyat="{ data }">
            <div class="vx-row" style="margin: auto;">
              <!-- onay bekliyor  -->
              <div class="vx-col w-full lg:w-4/12">
                <vx-tooltip text="Sil">
                  <vs-button
                    radius
                    size="small"
                    color="danger"
                    @click="delistSil(data.data)"
                    type="filled"
                    icon-pack="feather"
                    icon="icon-trash"
                  ></vs-button>
                </vx-tooltip>
              </div>
            </div>
          </template>
        </DxDataGrid>
      </div>
    </div>
    <vs-popup
      class="holamundo"
      title="Delist Ürün Ekle"
      :active.sync="popupDelist"
      height="auto"
      style="w-full"
    >
      <div class="vx-row">
        <div class="vx-col w-full lg:w-8/12">
          <label style="color: red">Müşteri Seçiniz</label>

          <v-select
            label="AD"
            :filterable="false"
            :options="musteriler"
            v-model="secilenMusteri"
            :getOptionLabel="(musteriler) => musteriler.AD"
            @search="musterionSearch"
          >
            <template slot="no-options">Tedarikçi ara..</template>
            <template slot="option" slot-scope="option">
              <div class="d-center">{{ option["AD"] }}</div>
            </template>
            <template slot="selected-option" slot-scope="option">
              <div class="selected d-center">{{ option["AD"] }}</div>
            </template>
          </v-select>
        </div>
        <div class="vx-col w-full lg:w-4/12">
          <vs-select
            autocomplete
            class="selectExample w-full"
            label="Delist Tipi"
            v-model="selectedDelist"
            @input="urunsearchClear"
          >
            <vs-select-item value="L" text="Ürün Listesi" />
            <vs-select-item value="T" text="Tüm Ürün Listesi" />
          </vs-select>
        </div>
      </div>

      <div class="vx-row" style="margin-top:10px" v-if="selectedDelist!=null">
        <div class="vx-col w-full">
          <label style="color: red">Ürün Seçiniz</label>
          <v-select
            label="AD"
            :filterable="false"
            :options="urunler"
            v-model="secilenUrun"
            :getOptionLabel="(urunler) => urunler.AD"
            @search="urunonSearch"
          >
            <template slot="no-options">Ürün ara..</template>
            <template slot="option" slot-scope="option">
              <div class="d-center">{{ option["AD"] }} - {{ option["KOD"] }}</div>
            </template>
            <template slot="selected-option" slot-scope="option">
              <div class="selected d-center">{{ option["AD"] }} - {{ option["KOD"] }}</div>
            </template>
          </v-select>
        </div>
      </div>
      <div class="vx-row" style="margin-top:10px">
        <div class="vx-col w-full">
          <label style="color: red">Açıklama</label>
          <vs-textarea label="Açıklama Alanı" v-model="delistAciklama" />
        </div>
      </div>

      <div class="vx-row" style="margin-top: 13px">
        <div class="vx-col lg:w-4/12"></div>
        <div class="vx-col lg:w-4/12"></div>
        <div class="vx-col lg:w-4/12">
          <vs-button
            color="success"
            style="margin-bottom: 10px;float right !important"
            icon-pack="feather"
            class="lg:w-full"
            @click="ekle()"
          >Ekle</vs-button>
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
  DxItem
} from "devextreme-vue/data-grid";
import "devextreme-vue/text-area";
import DataSource from "devextreme/data/data_source";
import ArrayStore from "devextreme/data/array_store";
import notify from "devextreme/ui/notify";
import vSelect from "vue-select";
import moment from "moment";
export default {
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
    notify,
    vSelect,
    moment
  },
  data() {
    return {
      dataSource: new DataSource({
        store: new ArrayStore({
          data: null,
          key: "ID"
        })
      }),
      pageSizes: [50, 100, "all"],
      musteriler: [],
      urunler: [],
      popupDelist: false,
      secilenMusteri: {
        KOD: "",
        AD: ""
      },
      secilenUrun: {
        KOD: "",
        AD: "",
        SF_UNIT: ""
      },
      selectedDelist: null,
      delistAciklama: ""
    };
  },
  created() {
    this.listele();
  },
  methods: {
    async delistSil(data) {
      this.$vs.dialog({
        type: "confirm",
        color: "danger",
        title: `Delist Ürün Sil`,
        text: "Delist Ürün Listesinden Silmek İstediğinizden Emin misiniz ?",
        acceptText: "Evet",
        cancelText: "Vazgeç",
        accept: async () => {
          this.$vs.loading();

          var kriterler2 = {
            ModulName: "ZU_DELI",
            DocNo: data.EVRAKNO
          };
          var request = {
            FunctionName: "d7kRun",
            MacroName: "D7KSUP007",
            JsonParams: JSON.stringify(kriterler2),
            MacroKey: "EvrakSil"
          };

          await this.$http
            .post("Com/RunMacroWithAuth", request)
            .then(response0 => {
              var response = JSON.parse(response0.data.data);
              if (response.result == true) {
                this.$vs.notify({
                  title: "Başarılı",
                  text: "Silme İşlemi Başarılı.",
                  color: "success",
                  position: "top-center"
                });
                this.dataSource.store().remove(data.ID);
                this.dataSource.reload();
                this.$vs.loading.close();
              } else {
                this.$vs.loading.close();
                this.$vs.notify({
                  title: "Hata",
                  text:
                    "İşlem Hatalı Lütfen Tekrar Deneyiniz !!" +
                    response.message,
                  color: "danger",
                  position: "top-center"
                });
              }
            })
            .catch(response => {
              this.$vs.loading.close();
              this.$vs.notify({
                title: "Hata",
                text:
                  "İşlem Hatalı Lütfen Tekrar Deneyiniz !" + response.message,
                color: "danger",
                position: "top-center"
              });
            });
        }
      });
    },
    async ekle() {
      if (this.secilenMusteri == null || this.secilenMusteri == undefined) {
        notify("Müşteri Seçimi Yapınız !!", "error", 2000);
        return;
      }
      if (
        this.selectedDelist == null ||
        this.selectedDelist == undefined ||
        this.selectedDelist == ""
      ) {
        notify("Delist Tipi Boş Olamaz !!", "error", 2000);
        return;
      }

      if (this.secilenUrun.KOD == "" || this.secilenUrun.KOD == undefined) {
        notify("Ürün Seçimi Yapmalısınız.!", "error", 2000);
        return;
      }

      this.$vs.loading();

      var jsonmodel = {
        CH_KODU: this.secilenMusteri.KOD,
        STOK00_KOD: this.secilenUrun.KOD,
        HANGILIST: this.selectedDelist,
        ACIKLAMA: this.delistAciklama
      };

      var jsonconvert = JSON.stringify(jsonmodel);
      var request = {
        FunctionName: "d7kRun",
        MacroName: "D7KSUP007",
        JsonParams: jsonconvert,
        MacroKey: "DelistKayitOlustur"
      };

      await this.$http
        .post("Com/RunMacroWithAuth", request)
        .then(response0 => {
          var response = JSON.parse(response0.data.data);

          if (response.result == true) {
            this.$vs.notify({
              title: "Başarılı",
              text: "İşlem Başarılı.",
              color: "success",
              position: "top-center"
            });

            this.popupDelist = false;
            this.$vs.loading.close();
            console.log(response.data);
            this.dataSource
              .store()
              .insert({
                EVRAKNO: response.data,
                CH_KODU: this.secilenMusteri.KOD,
                STOK00_KOD: this.secilenUrun.KOD,
                HANGILIST: this.selectedDelist,
                ACIKLAMA: this.delistAciklama
              })
              .then(() => this.dataSource.reload());
          } else {
            this.$vs.loading.close();
            this.$vs.notify({
              title: "İşlem Hatalı",
              text: response.message,
              color: "danger",
              position: "top-center"
            });

            return;
          }
        })
        .catch(response => {
          this.$vs.loading.close();
          this.$vs.notify({
            title: "Hata",
            text: "İşlem Hatalı Lütfen Tekrar Deneyiniz !" + response.message,
            color: "danger",
            position: "top-center"
          });
        });
    },
    async delist() {
      this.delistAciklama = "";
      this.secilenUrun = { KOD: "", AD: "", SF_UNIT: "" };
      this.secilenMusteri = { KOD: "", AD: "" };
      this.selectedDelist = null;
      this.popupDelist = true;
    },
    async listele() {
      this.dataSource = new DataSource({
        store: new ArrayStore({
          data: null,
          key: "ID"
        })
      });

      this.kriterler1 = {
        queryKey: "DelistUrunlerListesiGetir"
      };
      await this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then(response => {
          this.$vs.loading.close();
          if (response.status == 200) {
            var satirlar = JSON.parse(response.data.data.dataJson);

            satirlar.forEach(or => {
              this.dataSource
                .store()
                .insert(or)
                .then(() => this.dataSource.reload());
            });
          }
        })
        .catch(error => {
          this.$vs.loading.close();
          this.$vs.notify({
            title: "Hata",
            text: error.response.data.Message,
            color: "red",
            position: "top-center"
          });
        });
    },
    async urunsearchClear() {
      this.urunler = [];
      this.secilenUrun = { KOD: "", AD: "", SF_UNIT: "" };
    },
    urunonSearch(search, loading) {
      if (search.length >= 4) {
        loading(true);
        search = search.toUpperCase();
        this.urunsearch(loading, search, this);
      }
    },
    urunsearch(loading, search, vm) {
      if (this.selectedDelist == "T") {
        this.kriterler1 = {
          metin1: search,
          metin2: "320.010.0001",
          queryKey: "UrunkodAdSourceFiyatTeklifi"
        };
      } else if (this.selectedDelist == "L") {
        this.kriterler1 = {
          metin1: search,
          metin2: "",
          queryKey: "UrunkodAdSourceFiyatTeklifi"
        };
      }

      this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then(res => {
          vm.urunler = JSON.parse(res.data.data.dataJson);
          loading(false);
        });
    },
    musterionSearch(search, loading) {
      if (search.length >= 4) {
        loading(true);
        search = search.toUpperCase();
        this.musterisearch(loading, search);
      }
    },
    musterisearch(loading, search, vm) {
      this.kriterler1 = {
        metin1: search,
        queryKey: "FiyatListesiCarikodAdSource"
      };
      this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then(res => {
          this.musteriler = JSON.parse(res.data.data.dataJson);
          loading(false);
        });
    }
  }
};
</script>

<style>
</style>