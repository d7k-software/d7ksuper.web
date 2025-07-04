<template>
  <div>
    <div class="vx-row">
      <div class="vx-col w-full sm:w-1/12">
        <div class="vx-row">
          <div class="vx-col w-full">
            <div class="vx-row">
              <div class="vx-col w-full sm:w-6/12 pr-2">
                <vs-button
                  color="orange"
                  icon="icon-chevrons-left"
                  icon-pack="feather"
                  class="w-full"
                  @click="ilkEvrakaGit"
                ></vs-button>
              </div>
              <div class="vx-col w-full lg:w-6/12 pl-2">
                <vs-button
                  color="orange"
                  icon="icon-chevrons-right"
                  icon-pack="feather"
                  class="w-full"
                  @click="sonEvrakaGit"
                ></vs-button>
              </div>
            </div>
            <div class="vx-row mt-2">
              <div class="vx-col w-full lg:w-6/12 pr-2">
                <vs-button
                  color="#ff7c00"
                  icon="icon-chevron-left"
                  icon-pack="feather"
                  class="w-full"
                  @click="birOncekiEvrakaGit"
                ></vs-button>
              </div>
              <div class="vx-col w-full lg:w-6/12 pl-2">
                <vs-button
                  color="#ff7c00"
                  icon="icon-chevron-right"
                  icon-pack="feather"
                  class="w-full"
                  @click="birSonrakiEvrakaGit"
                ></vs-button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div class="vx-col w-full sm:w-2/12">
        <div class="vx-row">
          <div class="vx-col w-full sm:w-3/12 pr-2 pl-2">
            <vs-button
              color="warning"
              class="w-full"
              size="small"
              style="height: 83px; padding: 0"
              @click="temizleTezgah"
            >
              <feather-icon icon="MinusCircleIcon"></feather-icon>
              <br />Depo Temizle
            </vs-button>
          </div>
          <div class="vx-col w-full lg:w-3/12 pr-2 pl-2">
            <vs-button
              color="success"
              class="w-full"
              size="small"
              style="height: 83px; padding: 0"
              @click="kaydet()"
            >
              <feather-icon icon="SaveIcon"></feather-icon>
              <br />Kaydet
            </vs-button>
          </div>

          <div class="vx-col w-full lg:w-3/12 pr-2 pl-2">
            <vs-button
              color="danger"
              class="w-full"
              size="small"
              style="height: 83px !important; padding: 0"
              @click="
                () => {
                  silPopup = true;
                }
              "
            >
              <feather-icon icon="Trash2Icon"></feather-icon>
              <br />Sil
            </vs-button>
          </div>
          <div class="vx-col w-full lg:w-3/12 pr-2 pl-2">
            <vs-button
              color="success"
              class="w-full"
              size="small"
              style="height: 83px !important; padding: 0"
              @click="listele()"
            >
              <feather-icon icon="ListIcon"></feather-icon>
              <br />Listele
            </vs-button>
          </div>
        </div>
      </div>

      <div class="vx-col w-full lg:w-9/12">
        <div class="vx-row">
          <div class="vx-col w-full lg:w-2/12">
            <vs-input label="Depo No" v-model="IMLT01.KOD" class="w-full" />
          </div>
          <div class="vx-col w-full lg:w-5/12">
            <vs-input
              v-model="IMLT01.AD"
              label="Depo Adı"
              class="w-full"
              autocomplete="nope"
            />
          </div>
          <div class="vx-col w-full lg:w-2/12">
            <vs-select
              class="w-full"
              :options="evrakTipleri"
              autocomplete
              label="Tip"
              v-model="IMLT01.TIP"
            >
              <vs-select-item
                :key="index"
                :value="item.TIP"
                :text="item.TIP"
                v-for="(item, index) in evrakTipleri"
              />
            </vs-select>
          </div>
          <div class="vx-col w-full lg:w-3/12">
            <vs-select
              class="w-full"
              :options="personeller"
              autocomplete
              label="Personel Seç"
              v-model="IMLT01.KULLANICI"
            >
              <vs-select-item
                :key="index"
                :value="item.KOD"
                :text="item.AD"
                v-for="(item, index) in personeller"
              />
            </vs-select>
          </div>
        </div>
      </div>
    </div>

    <div class="vx-row mt-2">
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
        >
          <DxPager
            :show-page-size-selector="true"
            :allowed-page-sizes="pageSizes"
            :show-info="true"
          />
          <DxExport :enabled="true" :allow-export-selected-data="true" />
          <DxPaging :enabled="true" />
          <DxColumnFixing :enabled="true" />
          <DxColumnChooser :enabled="true" />
          <DxHeaderFilter :visible="true" />
          <DxFilterRow :visible="true" />
          <DxFilterPanel :visible="true" />
          <DxEditing
            :allow-updating="true"
            :allow-adding="false"
            mode="cell"
            :allow-deleting="false"
            :use-icons="true"
          />
          <DxGroupPanel :visible="true" />
          <DxGrouping :auto-expand-all="false" />
          <DxColumn data-field="ID" caption="ID" :visible="false" />
          <DxColumn
            data-field="KOD"
            caption="Depo No"
            alignment="left"
            :allow-editing="false"
          />
          <DxColumn
            data-field="AD"
            caption="Depo Adı"
            alignment="left"
            :allow-editing="false"
          />

          <DxColumn
            width="180px"
            caption="işlemler"
            :allow-editing="false"
            cell-template="istem"
          />

          <template #istem="{ data }">
            <div class="vx-row" style="margin: auto; width: 120px; float: left">
              <!-- Stok Düzenle -->
              <vx-tooltip
                text="Düzenle Bilgileri"
                style="margin-left: 5px; margin-right: 5px"
              >
                <vs-button
                  radius
                  size="small"
                  color="warning"
                  @click="evrakYukle(data.data.KOD, '')"
                  type="filled"
                  icon-pack="feather"
                  icon="icon-arrow-up"
                ></vs-button>
              </vx-tooltip>
            </div>
          </template>
        </DxDataGrid>
      </div>
    </div>

    <!-- SİL POPUP -->
    <vs-popup
      class="holamundo"
      title="Uyarı"
      height="auto"
      :active.sync="silPopup"
    >
      <div class="text" style="margin: 5% !important">
        <p style="text-align: center !important">
          <b>Evrakı Silmek İstediğinize Eminmisiniz ?</b>
        </p>
      </div>

      <div class="vx-row" style="margin: 5% !important">
        <div class="vx-col sm:w-1/2 w-full">
          <vs-button
            color="success"
            type="border"
            class="w-full"
            @click="tezgahSil()"
            >Evet</vs-button
          >
        </div>
        <div class="vx-col sm:w-1/2 w-full">
          <vs-button
            class="w-full"
            color="danger"
            type="border"
            @click="closePopup()"
            >Hayır</vs-button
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
} from "devextreme-vue/data-grid";
import "vue-form-wizard/dist/vue-form-wizard.min.css";
import "flatpickr/dist/flatpickr.css";
import DatePicker from "vue2-datepicker";
import "vue2-datepicker/index.css";
import notify from "devextreme/ui/notify";
import DataSource from "devextreme/data/data_source";
import ArrayStore from "devextreme/data/array_store";
import yaziciServisi from "../../yaziciServisi";
import vSelect from "vue-select";
export default {
  props: ["url", "comp"],
  components: {
    vSelect,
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
    DatePicker,
    DxEditing,
  },
  data() {
    return {
      pageSizes: [50, 100, 200, 500],

      dataSource: new DataSource({
        store: new ArrayStore({
          data: null,
          key: "ID",
        }),
      }),
      kriterler1: {},
      option: [],
      IMLT01: {
        KOD: "",
        AD: "",
        TIP: "",
        KULLANICI: "",
      },
      silPopup: false,
      oncekievrakno: "",
      evrakTipleri: [],
      personeller: [],
    };
  },
  created() {
    this.getTypes();
    this.getPersonel();
  },
  methods: {
    async getPersonel() {
      this.kriterler1 = {
        queryKey: "DepoTanimlariSahipler" /* Proje sorgu getir sorgusu */,
      };
      this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then((res) => {
          this.personeller = JSON.parse(res.data.data.dataJson);
        });
    },
    async getTypes() {
      this.kriterler1 = {
        queryKey: "DepoTanimlariTipGetir" /* Proje sorgu getir sorgusu */,
      };
      this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then((res) => {
          this.evrakTipleri = JSON.parse(res.data.data.dataJson);
        });
    },
    async listele() {
      this.dataSource = new DataSource({
        store: new ArrayStore({
          data: null,
          key: "ID",
        }),
      });

      this.$vs.loading();
      this.kriterler1 = {
        queryKey: "DepoBilgileriListele",
      };

      await this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then(async (response) => {
          if (response.status == 200) {
            this.$vs.notify({
              color: "success",
              title: "Başarılı",
              text: "İşlem Başarılı",
            });

            var satirlar = JSON.parse(response.data.data.dataJson);
            satirlar.forEach((or) => {
              this.dataSource
                .store()
                .insert(or)
                .then(() => this.dataSource.reload());
            });

            this.$vs.loading.close();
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

    closePopup() {
      this.silPopup = false;
    },
    async tezgahSil() {
      if (this.IMLT01.KOD == "") {
        notify(
          "Silmek İstediğiniz Operator Değerlerini  Seçiniz ",
          "error",
          2000
        );
        return;
      }
      this.oncekievrakno = this.IMLT01.KOD;
      var kriterler2 = {
        ModulName: "IMLT01",
        DocNo: this.IMLT01.KOD,
      };

      var request = {
        FunctionName: "d7kRun",
        MacroName: "D7KSUP007",
        JsonParams: JSON.stringify(kriterler2),
        MacroKey: "EvrakSil",
      };
      this.$vs.loading();
      var response0 = await this.$http.post("Com/RunMacroWithAuth", request);
      var response = JSON.parse(response0.data.data);
      this.$vs.loading.close();
      if (response.result == false) {
        this.$vs.dialog({
          color: "danger",
          title: "Hata",
          text: response.message,
          acceptText: "Kapat",
          accept: null,
        });
      } else {
        this.ekranTemizle();
        this.closePopup();
      }
    },
    async kaydet() {
      if (this.IMLT01.AD == "") {
        notify("Operator Adı Boş Olamaz!", "error", 2222);
        return;
      }
      if (this.IMLT01.KOD == "") {
        notify("Operator No Boş Olamaz!", "error", 2222);
        return;
      }

      var jsonmodel = {
        KOD: this.IMLT01.KOD,
        AD: this.IMLT01.AD,
        KULLANICI: this.IMLT01.KULLANICI,
        TIP: this.IMLT01.TIP,
      };
      var jsonconvert = JSON.stringify(jsonmodel);

      var request = {
        FunctionName: "d7kRun",
        MacroName: "D7KSUP007",
        JsonParams: jsonconvert,
        MacroKey: "GDEF00OlusturWeb",
      };

      this.$vs.loading();
      var response0 = await this.$http.post("Com/RunMacroWithAuth", request);
      this.$vs.loading.close();
      var response = JSON.parse(response0.data.data);
      this.$vs.loading.close();
      if (response == null) {
        this.$vs.loading.close();
        this.$vs.dialog({
          color: "danger",
          title: "Hata",
          text: "Operator İşlenirken Hata Oluştu.!",
          acceptText: "Kapat",
          accept: null,
        });
        return;
      }

      if (response.result == false) {
        this.$vs.loading.close();
        this.$vs.dialog({
          color: "danger",
          title: "Hata",
          text: response.message,
          acceptText: "Kapat",
          accept: null,
        });
      } else {
        this.$vs.loading.close();
        this.$vs.dialog({
          color: "success",
          title: "Başarılı",
          text: "İşlem Başarılı Bir Şekilde Gerçekleştirildi",
          acceptText: "Kapat",
          accept: null,
        });
        this.evrakYukle(response.data, "");
      }
    },
    async temizleTezgah() {
      this.ekranTemizle();
    },
    async ekranTemizle() {
      this.dataSource = new DataSource({
        store: new ArrayStore({
          data: null,
          key: "ID",
        }),
      });
      this.IMLT01.AD = "";
      this.IMLT01.KOD = "";
      this.IMLT01.KULLANICI = "";
      this.IMLT01.TIP = "";
    },

    async ilkEvrakaGit() {
      this.evrakYukle("", "ilkevrak");
    },
    async sonEvrakaGit() {
      this.evrakYukle("", "sonevrak");
    },
    async birOncekiEvrakaGit() {
      var evrakno = this.IMLT01.KOD;
      if (this.IMLT01.KOD == "") {
        evrakno = this.oncekievrakno;
      }
      this.evrakYukle(evrakno, "bironceki");
    },
    async birSonrakiEvrakaGit() {
      var evrakno = this.IMLT01.KOD;
      if (this.IMLT01.KOD == "") {
        evrakno = this.oncekievrakno;
      }
      this.evrakYukle(evrakno, "birsonraki");
    },
    async evrakYukle(evrakno, islem) {
      this.$vs.loading();
      if (islem == "sonevrak") {
        this.kriterler1 = {
          metin1: "GDEF00",
          queryKey: "SonKodGetir" /* son evrak için */,
        };
        var response = await this.$http.post(
          "v1/Dynamic/GetQueryReplaceData",
          this.kriterler1
        );
        var deger = JSON.parse(response.data.data.dataJson);
        if (deger.length > 0) {
          this.IMLT01.KOD = deger[0].KOD;
        }
      } else if (islem == "ilkevrak") {
        this.kriterler1 = {
          metin1: "GDEF00",
          queryKey: "IlkKodGetir",
        };
        var response = await this.$http.post(
          "v1/Dynamic/GetQueryReplaceData",
          this.kriterler1
        );

        var deger = JSON.parse(response.data.data.dataJson);
        if (deger.length > 0) {
          this.IMLT01.KOD = deger[0].KOD;
        }
      } else if (islem == "bironceki") {
        this.kriterler1 = {
          metin1: "GDEF00",
          metin2: evrakno,
          queryKey: "BirOncekiKodGetir",
        };
        var response = await this.$http.post(
          "v1/Dynamic/GetQueryReplaceData",
          this.kriterler1
        );
        var deger = JSON.parse(response.data.data.dataJson);
        if (deger.length > 0) {
          this.IMLT01.KOD = deger[0].KOD;
        }
      } else if (islem == "birsonraki") {
        this.kriterler1 = {
          metin1: "GDEF00",
          metin2: evrakno,
          queryKey: "BirSonrakiKodGetir",
        };
        var response = await this.$http.post(
          "v1/Dynamic/GetQueryReplaceData",
          this.kriterler1
        );
        var deger = JSON.parse(response.data.data.dataJson);
        if (deger.length > 0) {
          this.IMLT01.KOD = deger[0].KOD;
        }
      } else if (islem == "") {
        this.IMLT01.KOD = evrakno;
      }

      if (evrakno != "" && this.IMLT01.KOD == "") {
        this.IMLT01.KOD = evrakno;
      }

      if (this.IMLT01.KOD != "") {
        this.kriterler1 = {
          metin1: this.IMLT01.KOD,
          queryKey: "DepoBilgileriGetir",
        };

        await this.$http
          .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
          .then(async (response) => {
            this.$vs.loading.close();
            if (response.status == 200) {
              var evrak = JSON.parse(response.data.data.dataJson);

              this.IMLT01.AD = evrak[0].AD;
              this.IMLT01.KULLANICI = evrak[0].KULLANICI;
              this.IMLT01.TIP = evrak[0].TIP;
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
      }

      yaziciServisi.evrakSec(this.IMLT01.KOD, this.comp.key, this.$http);
    },
  },
};
</script>
