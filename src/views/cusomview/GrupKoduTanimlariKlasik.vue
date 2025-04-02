<template>
  <div>
    <div class="vx-row">
      <div class="vx-col w-full lg:w-3/12">
        <div class="vx-row">
          <div class="vx-col w-full">
            <div class="vx-row">
              <div class="vx-col w-full lg:w-4/12">
                <vs-button
                  color="success"
                  class="w-full"
                  size="small"
                  style="height: 83px; padding: 3px"
                  @click="ekranTemizle()"
                >
                  <feather-icon icon="PlusCircleIcon"></feather-icon>
                  <br />Yeni Evrak
                </vs-button>
              </div>
              <div class="vx-col w-full lg:w-4/12">
                <vs-button
                  color="warning"
                  class="w-full"
                  size="small"
                  style="height: 83px; padding: 3px"
                  @click="addProduct()"
                >
                  <feather-icon icon="PlusIcon"></feather-icon>
                  <br />Satır Ekle
                </vs-button>
              </div>
              <div class="vx-col w-full lg:w-4/12">
                <vs-button
                  color="danger"
                  class="w-full"
                  size="small"
                  style="height: 83px; padding: 3px"
                  @click="evrakOlustur()"
                >
                  <feather-icon icon="SaveIcon"></feather-icon>
                  <br />Kaydet
                </vs-button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div class="vx-col w-full lg:w-8/12">
        <div class="vx-row">
          <div class="vx-col w-full lg:w-3/12">
            <evraklari-Ac
              :evrakNo="GECOUSE.EVRAKNO"
              :module="'GECOUSE'"
            ></evraklari-Ac>
          </div>

          <div class="vx-col w-full lg:w-9/12">
            <vs-input
              label="Açıklama"
              v-model="GECOUSE.ACIKLAMA"
              class="w-full"
              autocomplete="nope"
            />
          </div>
        </div>
        <div class="vx-row" style="margin-top: -25px"></div>
      </div>
      <div class="vx-col w-full lg:w-1/12">
        <div class="vx-row">
          <div class="vx-col w-full lg:w-3/12"></div>
          <div class="vx-col w-full lg:w-9/12">
            <vs-button
              :disabled="GECOUSE.EVRAKNO == ''"
              color="danger"
              class="w-full"
              size="small"
              style="height: 83px; padding: 3px"
              @click="evrakSil()"
            >
              <feather-icon icon="TrashIcon"></feather-icon>
              <br />Sil
            </vs-button>
          </div>
        </div>
      </div>
    </div>

    <div class="vx-row mt-4">
      <div class="vx-col w-full">
        <DxDataGrid
          :data-source="dataSource"
          :show-row-lines="true"
          :show-borders="true"
          :column-auto-width="true"
          :word-wrap-enabled="false"
          :row-alternation-enabled="true"
          :allow-column-reordering="true"
          :allow-column-resizing="true"
          :remote-operations="false"
          :columns="columns"
          height="65vh"
          @row-updated="editRecord"
        >
          <DxStateStoring
            :enabled="true"
            type="custom"
            storage-key="storage"
            :customSave="saveLayout"
          />
          <DxPager
            :show-page-size-selector="true"
            :allowed-page-sizes="pageSizes"
            :show-info="true"
          />
          <DxExport :enabled="false" :allow-export-selected-data="true" />
          <DxPaging :enabled="true" />
          <DxColumnFixing :enabled="false" />
          <DxColumnChooser :enabled="false" />
          <DxHeaderFilter :visible="false" />
          <DxFilterRow :visible="false" />
          <DxFilterPanel :visible="false" />
          <DxEditing
            :allow-updating="true"
            :allow-adding="false"
            mode="cell"
            :allow-deleting="false"
            :use-icons="true"
          />
          <DxGroupPanel :visible="false" />
          <DxGrouping :auto-expand-all="false" />

          <template #duzenleSatir="{ data }">
            <div class="vx-row" style="margin: auto; width: 120px; float: left">
              <vx-tooltip
                text="Satır Sil"
                style="margin-left: 5px; margin-right: 5px"
              >
                <vs-button
                  radius
                  size="small"
                  alignment="cener"
                  color="danger"
                  @click="satirİptal(data.data)"
                  type="filled"
                  icon-pack="feather"
                  icon="icon-trash"
                ></vs-button>
              </vx-tooltip>
            </div>
          </template>
        </DxDataGrid>
      </div>
    </div>
    <vs-popup
      class="holamundo"
      title="Ürün Ekle"
      height="auto"
      :active.sync="addPopup"
    >
      <div class="vx-row" style="height: 300px">
        <div class="vx-col w-full"></div>
      </div>
      <div class="vx-row">
        <div class="vx-col sm:w-1/2 w-full"></div>
        <div class="vx-col sm:w-1/2 w-full">
          <vs-button
            class="w-full"
            color="danger"
            type="border"
            @click="addProductSend()"
            >Ekle</vs-button
          >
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
  DxGroupPanel,
  DxGrouping,
  DxFilterRow,
  DxColumnFixing,
  DxHeaderFilter,
  DxFilterPanel,
  DxColumnChooser,
  DxPager,
  DxPaging,
  DxEditing,
  DxStateStoring,
} from "devextreme-vue/data-grid";
import DxDateBox from "devextreme-vue/date-box";
import "vue-form-wizard/dist/vue-form-wizard.min.css";
import "flatpickr/dist/flatpickr.css";
import DatePicker from "vue2-datepicker";
import "vue2-datepicker/index.css";
import notify from "devextreme/ui/notify";
import DataSource from "devextreme/data/data_source";
import ArrayStore from "devextreme/data/array_store";
import Item from "./customSelect/Item";
import yaziciServisi from "../../yaziciServisi";
var emitter = require("tiny-emitter/instance");
import vSelect from "vue-select";
import contextMenu from "../ui-elements/MixingMenu";
import evraklariAc from "../cusomview/customSelect/EvraklariAc.vue";
import GrupPopup from "../grupPopup.vue"; //gruplar için ekleniyor.
export default {
  props: ["url", "comp"],
  mixins: [contextMenu],
  components: {
    GrupPopup,
    DxDateBox,
    Item,
    DxDataGrid,
    DxColumn,
    DxExport,
    vSelect,
    DxGroupPanel,
    DxGrouping,
    DxFilterRow,
    DxColumnFixing,
    DxHeaderFilter,
    DxFilterPanel,
    DxColumnChooser,
    DxPager,
    DxPaging,
    DatePicker,
    DxEditing,
    DxStateStoring,
    evraklariAc,
  },
  data() {
    return {
      kriterDateFormat: { year: "4-digit", month: "narrow", day: "2-digit" },
      bugun: {
        year: new Date().getFullYear(),
        month: new Date().getMonth(),
        day: new Date().getDay(),
      },
      pageSizes: [50, 100, 200, 500],
      dataSource: new DataSource({
        store: new ArrayStore({
          data: null,
          key: "ID",
        }),
      }),
      grup3ler: null,
      aktifPopupBaslik: "",
      aktifPopupTablo: "",
      aktifPopupEvrakNo: "",
      aktifPopupVeriler: [],
      aktifPopupAc: false,
      parametreler: [],
      codeKriterler: [],
      urunler: [],
      musteriler: [],
      secilenUrun: null,
      addPopup: false,
      //

      GECOUSE: {
        EVRAKNO: "",
        ACIKLAMA: "",
        XLEN: 30, // Max 30 satırlarda kodda 30 karakteri aştırma
      },

      GECOUST: {
        KOD: "",
        AD: "",
        AD_L2: "",
      },
      oncekievrakno: "",
      columns: [
        {
          dataField: "ID",
          caption: "ID",
          visible: false,
        },
        {
          dataField: "KOD",
          caption: "Kod",
          alignment: "left",
          allowEditing: true,
          width: 200,
        },
        {
          dataField: "AD",
          caption: "Açıklama",
          allowEditing: true,
        },
        {
          dataField: "AD_L2",
          caption: "Açıklama 2",
          allowEditing: true,
        },
        {
          caption: "İşlemler",
          alignment: "left",
          allowEditing: false,
          cellTemplate: "duzenleSatir",
          width: 160,
        },
      ],
    };
  },
  created() {
    this.initTable();
    var self = this;
    emitter.on("EvragiYukleGECOUSE", function (evrakno) {
      self.evrakYukle(evrakno);
    });
  },

  methods: {
    async editRecord(e) {
      var satir = e.data;
      if (satir.KOD.length > 30) {
        satir.KOD = satir.KOD.substring(0, 30);
        notify("Kod En Fazla 30 Karakter Olabilir", "error", 2000);
      }
    },
    async initTable() {
      try {
        var settings = await this.$http.get(
          "v1/UserSetting/GetSettingByComponentKey?componentKey=" +
            this.comp.key
        );
        var columsData = settings.data.data.settingText;
        if (columsData != "") {
          this.columns = eval(columsData);
        }
      } catch (error) {}
    },
    async saveLayout(state) {
      state.columns.forEach((element) => {
        var column_custom_ref = this.columns.filter(
          (x) => x.dataField == element.dataField
        )[0];
        if (column_custom_ref.cellTemplate != null)
          element.cellTemplate = column_custom_ref.cellTemplate;
        if (column_custom_ref.format != null)
          element.format = column_custom_ref.format;
        if (column_custom_ref.minWidth != null)
          element.minWidth = column_custom_ref.minWidth;
        if (column_custom_ref.maxWidth != null)
          element.maxWidth = column_custom_ref.maxWidth;
        if (column_custom_ref.caption != null)
          element.caption = column_custom_ref.caption;
      });
      for (var i = 0; i < this.columns.length; i++) {
        if (this.columns[i].allowEditing != undefined) {
          var satir = state.columns.filter(
            (s) => s.dataField == this.columns[i].dataField
          );

          if (satir != null) {
            satir[0].allowEditing = this.columns[i].allowEditing;
          }
        }
        if (this.columns[i].cssClass != undefined) {
          var satircss = state.columns.filter(
            (s) => s.dataField == this.columns[i].dataField
          );

          if (satircss != null) {
            satircss[0].cssClass = this.columns[i].cssClass;
          }
        }
        if (this.columns[i].alignment != undefined) {
          var satiraling = state.columns.filter(
            (s) => s.dataField == this.columns[i].dataField
          );

          if (satiraling != null) {
            satiraling[0].alignment = this.columns[i].alignment;
          }
        }
      }
      var compKey = this.comp.key;
      var user = JSON.parse(localStorage.getItem("UserData"));
      var userId = user.id;
      var request = {
        userId: userId,
        componentKey: compKey,
        settingText: JSON.stringify(state.columns),
      };
      var response = await this.$http.post(
        "v1/UserSetting/AddSettingByComponent",
        request
      );
    },

    async evrakYukle(evrakno) {
      this.ekranTemizle();
      this.dataSource = new DataSource({
        store: new ArrayStore({
          data: null,
          key: "ID",
        }),
      });

      this.kriterler1 = {
        metin1: evrakno,
        queryKey: "GECOUSEEvrakGetir",
      };

      await this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then(async (response) => {
          this.$vs.loading.close();
          if (response.status == 200) {
            var evrak = JSON.parse(response.data.data.dataJson);
            evrak = evrak[0];

            this.GECOUSE.ACIKLAMA = evrak.ACIKLAMA;
            this.GECOUSE.EVRAKNO = evrak.EVRAKNO;

            var kriterler1 = {
              metin1: evrak.EVRAKNO,
              queryKey: "GECOUSTSatirlariGetir",
            };
            await this.$http
              .post("v1/Dynamic/GetQueryReplaceData", kriterler1)
              .then((resX) => {
                var degerT = JSON.parse(resX.data.data.dataJson);

                degerT.forEach((or) => {
                  this.dataSource
                    .store()
                    .insert(or)
                    .then(() => this.dataSource.reload());
                });
              })
              .catch((er) => {
                this.$vs.loading.close();
                this.$vs.notify({
                  title: "Hata",
                  text: er.response.data.Message,
                  color: "red",
                  position: "top-center",
                });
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
    // Yeni Evrak
    async ekranTemizle() {
      this.secilenUrun = null;
      this.dataSource = new DataSource({
        store: new ArrayStore({
          data: null,
          key: "ID",
        }),
      });

      this.GECOUSE.EVRAKNO = "";
      this.GECOUSE.ACIKLAMA = "";
      this.GECOUSE.XLEN = 30;
    },

    // satır ekle
    async addProduct() {
      this.dataSource
        .store()
        .insert({
          KOD: "",
          AD: "",
          AD_L2: "",
        })
        .then(() => this.dataSource.reload());
    },

    // Evrak Sil
    async evrakSil() {
      this.$vs.dialog({
        type: "confirm",
        color: "danger",
        title: `Evrak Sil`,
        text: "Silmek istediğinizden eminmisiniz.",
        acceptText: "Sil",
        cancelText: "Vazgeç",
        accept: async () => {
          var JsonParams = {
            ModulName: "GECO10",
            DocNo: this.GECOUSE.EVRAKNO,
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
            .then((response0) => {
              var response = JSON.parse(response0.data.data);
              if (response.result == true) {
                this.$vs.notify({
                  title: "Başarılı",
                  text: "İşlem Başarılı.",
                  color: "success",
                  position: "top-center",
                });
                this.ekranTemizle();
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
    //Satır Sil
    async satirİptal(data) {
      var satir = data;

      this.$vs.dialog({
        type: "confirm",
        color: "danger",
        title: `Satır Sil`,
        text: "Silmek istediğinizden eminmisiniz.",
        acceptText: "Sil",
        cancelText: "Vazgeç",
        accept: async () => {
          this.$vs.notify({
            color: "success",
            title: "Başarılı",
            text: "Silme İşlemi Başarılı",
          });
          this.$vs.loading.close();
          this.dataSource.store().remove(satir.ID);
          this.dataSource.reload();
        },
      });
    },
    //Kaydet
    async evrakOlustur() {
      if (this.GECOUSE.ACIKLAMA == null || this.GECOUSE.ACIKLAMA == "") {
        notify("Grup Kodu Genel Açıklaması Boş Olamaz..!", "error", 2000);
        return;
      }

      var satirlar = this.dataSource.store()._array;
      if (satirlar.length == 0) {
        notify("Satırlar Boş Olamaz..!", "error", 2000);
        return;
      }
      for (var i = 0; i < satirlar.length; i++) {
        if (satirlar[i].KOD == "" || satirlar[i].KOD == null) {
          notify("Kod Boş Olamaz..!", "error", 2000);
          return;
        }
        if (satirlar[i].AD == "" || satirlar[i].AD == null) {
          notify("Açıklama Kısmı Boş Olamaz..!", "error", 2000);
          return;
        }
      }
      this.$vs.loading();
      var json = {
        EVRAKNO: this.GECOUSE.EVRAKNO,
        ACIKLAMA: this.GECOUSE.ACIKLAMA,
        SATIRLAR: satirlar,
      };

      var jsonconvert = JSON.stringify(json);
      var request = {
        FunctionName: "d7kRun",
        MacroName: "D7KSUP007",
        JsonParams: jsonconvert,
        MacroKey: "GrupKoduTanimlariKlasik",
      };

      try {
        await this.$http
          .post("Com/RunMacroWithAuth", request)
          .then((response) => {
            if (response.status == 200) {
              if (response.data.succeeded == false) {
                this.$vs.loading.close();
                this.$vs.dialog({
                  color: "danger",
                  title: "Makro Hatası",
                  text: response.data.message,
                  acceptText: "Kapat",
                  accept: null,
                });
                return;
              } else {
                this.$vs.loading.close();
                this.$vs.notify({
                  color: "success",
                  title: "Başarılı",
                  text: "İşlem Başarılı",
                });

                var cevap = JSON.parse(response.data.data);
                this.ekranTemizle();
                this.evrakYukle(cevap.data);
              }
            } else {
              // console.log(response);
              // Api dönüş hatasına bakıcam
              this.$vs.loading.close();
              this.$vs.dialog({
                color: "danger",
                title: "Api Hatası",
                text: response.data.message,
                position: "top-center",
              });
            }
          });
      } catch {
        this.$vs.loading.close();
        this.$vs.dialog({
          color: "danger",
          title: "Web Hatası",
          text: "Web tarafın bir sorun oluştu sistem yöneticiniz ile görüşünüz.!",
          acceptText: "Kapat",
          accept: null,
        });
      }
    },

    async parametreGetir() {
      this.kriterler1 = {
        queryKey: "QVALSCParametreleriGetir",
      };
      var response = await this.$http.post(
        "v1/Dynamic/GetQueryReplaceData",
        this.kriterler1
      );

      this.parametreler = JSON.parse(response.data.data.dataJson);
    },
    popupAc(popupBaslik, popupTablo, popupEvrakNo, popupVeriler) {
      this.aktifPopupBaslik = popupBaslik;
      this.aktifPopupTablo = popupTablo;
      this.aktifPopupEvrakNo = popupEvrakNo;
      this.aktifPopupVeriler = JSON.parse(JSON.stringify(popupVeriler));
      this.aktifPopupAc = true;
    },
    veridegisimi(tablonunAdi, kosulu, verileri, basariDurumu) {
      if (basariDurumu == true) {
        if (kosulu == "STKGK3") {
          this.grup3ler = verileri;
        }
      }
    },

    urunonSearch(search, loading) {
      if (search.length >= 4) {
        loading(true);
        search = search.toUpperCase();
        this.urunsearch(loading, search, this);
      }
    },
    urunsearch(loading, search, vm) {
      this.kriterler1 = {
        metin1: search,
        queryKey: "UrunkodAdSource",
      };
      this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then((res) => {
          vm.urunler = JSON.parse(res.data.data.dataJson);
          loading(false);
        });
    },
    musterionSearch(search, loading) {
      if (search.length >= 4) {
        loading(true);
        this.musterisearch(loading, search, this);
      }
    },
    musterisearch(loading, search, vm) {
      this.kriterler1 = {
        metin1: search,
        queryKey: "CarikodAdSource",
      };
      this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then((res) => {
          vm.musteriler = JSON.parse(res.data.data.dataJson);
          loading(false);
        });
    },
  },
};
</script>

<style>
.ColumnsAutomatic {
  background-color: #ecf2ff !important;
}
.preserve-whitespace {
  white-space: pre;
}
</style>
