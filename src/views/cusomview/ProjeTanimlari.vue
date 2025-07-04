<template>
  <div class>
    <div class="vx-row" style="margin: 0">
      <div class="vx-col w-full sm:w-2/12">
        <div class="vx-row">
          <div class="vx-col w-full sm:w-9/12">
            <div class="vx-row">
              <div
                class="vx-col w-full sm:w-6/12"
                style="padding-left: 3px; padding-right: 3px"
              >
                <vs-button
                  color="orange"
                  icon="icon-chevrons-left"
                  icon-pack="feather"
                  class="w-full"
                  @click="ilkEvrakaGit"
                ></vs-button>
              </div>
              <div
                class="vx-col w-full lg:w-6/12"
                style="padding-left: 3px; padding-right: 3px"
              >
                <vs-button
                  color="orange"
                  icon="icon-chevrons-right"
                  icon-pack="feather"
                  class="w-full"
                  @click="sonEvrakaGit"
                ></vs-button>
              </div>
            </div>
            <div class="vx-row" style="margin-top: 5px !important">
              <div
                class="vx-col w-full lg:w-6/12"
                style="padding-left: 3px; padding-right: 3px"
              >
                <vs-button
                  color="#ff7c00"
                  icon="icon-chevron-left"
                  icon-pack="feather"
                  class="w-full"
                  @click="birOncekiEvrakaGit"
                ></vs-button>
              </div>
              <div
                class="vx-col w-full lg:w-6/12"
                style="padding-left: 3px; padding-right: 3px"
              >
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
          <div
            class="vx-col w-full sm:w-3/12"
            style="padding-left: 3px; padding-right: 3px"
          >
            <vs-button
              color="danger"
              class="w-full"
              size="small"
              style="height: 83px; padding: 0"
              @click="temizleTezgah"
            >
              <feather-icon icon="MinusCircleIcon"></feather-icon>
              <br />Temizle
            </vs-button>
          </div>
        </div>
      </div>
      <div class="vx-col w-full sm:w-2/12">
        <div class="vx-row">
          <div
            class="vx-col w-full lg:w-4/12"
            style="padding-left: 3px; padding-right: 3px"
          >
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

          <div
            class="vx-col w-full lg:w-4/12"
            style="padding-left: 3px; padding-right: 3px"
          >
            <vs-button
              color="warning"
              class="w-full"
              size="small"
              style="height: 83px !important; padding: 0"
              @click="listele()"
            >
              <feather-icon icon="ListIcon"></feather-icon>
              <br />Listele
            </vs-button>
          </div>

          <div
            class="vx-col w-full lg:w-4/12"
            style="padding-left: 3px; padding-right: 3px"
          >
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
        </div>
      </div>
      <div class="vx-col w-full sm:w-8/12">
        <div class="vx-row">
          <div class="vx-col w-full lg:w-2/12">
            <vs-input
              label="Proje No"
              v-model="PRJ00.EVRAKNO"
              class="w-full"
              disabled
            />
          </div>
          <div class="vx-col w-full lg:w-6/12">
            <div class="w-full">
              <vs-input
                v-model="PRJ00.ACIKLAMA"
                label="Proje Adı"
                class="w-full"
                autocomplete="nope"
              />
            </div>
          </div>
          <div class="vx-col w-full lg:w-2/12">
            <div class="w-full">
              <label> Tarih</label>
              <DxDateBox
                type="date"
                v-model="PRJ00.TARIH"
                style="height: 41px"
              />
            </div>
          </div>
          <div class="vx-col w-full lg:w-2/12">
            <div class="w-full">
              <label> Durum</label>
              <vs-select class="w-full" v-model="PRJ00.DURUM" autocomplete>
                <vs-select-item value="1" text="Aktif" />
                <vs-select-item value="0" text="Pasif" />
              </vs-select>
            </div>
          </div>
        </div>
      </div>
    </div>
    <div class="vx-row">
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
          height="67vh"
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
            data-field="EVRAKNO"
            caption="Proje No"
            alignment="left"
            :allow-editing="false"
          />
          <DxColumn
            data-field="TARIH"
            caption="Tarih"
            data-type="date"
            format="yyyy/MM/dd"
            :allow-editing="false"
          />
          <DxColumn
            data-field="ACIKLAMA"
            caption="Proje Açıklama"
            alignment="left"
            :allow-editing="false"
          />
          <DxColumn
            data-field="DURUM"
            caption="Proje Durumu"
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
                text="Evrak Seç"
                style="margin-left: 5px; margin-right: 5px"
              >
                <vs-button
                  radius
                  size="small"
                  color="warning"
                  @click="evrakYukle(data.data.EVRAKNO, '')"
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
            >Evet
          </vs-button>
        </div>
        <div class="vx-col sm:w-1/2 w-full">
          <vs-button
            class="w-full"
            color="danger"
            type="border"
            @click="closePopup()"
            >Hayır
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
import DxDateBox from "devextreme-vue/date-box";
import moment from "moment";
var emitter = require("tiny-emitter/instance");
export default {
  props: ["url", "comp"],
  components: {
    moment,
    DxDateBox,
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
      PRJ00: {
        EVRAKNO: "",
        ACIKLAMA: "",
        TARIH: new Date(),
        DURUM: 1,
      },
      silPopup: false,
      oncekievrakno: "",
    };
  },

  methods: {
    async listele() {
      this.dataSource = new DataSource({
        store: new ArrayStore({
          data: null,
          key: "ID",
        }),
      });
      this.$vs.loading();
      this.kriterler1 = {
        queryKey: "ProjeBilgileriListele",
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
      if (this.PRJ00.EVRAKNO == "") {
        notify("Silmek İstediğiniz Proje Değerlerini  Seçiniz ", "error", 2000);
        return;
      }
      this.oncekievrakno = this.PRJ00.EVRAKNO;
      var kriterler2 = {
        ModulName: "PRJ00",
        DocNo: this.PRJ00.EVRAKNO,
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
      if (this.PRJ00.ACIKLAMA == "") {
        notify("Açıklama Boş Olamaz!", "error", 2222);
        return;
      }
      if (this.PRJ00.TARIH == "") {
        notify("Tarih Boş Olamaz!", "error", 2222);
        return;
      }
      console.log(this.PRJ00);
      if (this.PRJ00.DURUM == "" || this.PRJ00.DURUM == null) {
        notify("Durum Boş Olamaz!", "error", 2222);
        return;
      }
      var jsonmodel = {
        EVRAKNO: this.PRJ00.EVRAKNO,
        ACIKLAMA: this.PRJ00.ACIKLAMA,
        DURUM: this.PRJ00.DURUM,
        TARIH: moment(this.PRJ00.TARIH).format("DD/MM/YYYY"),
      };
      var jsonconvert = JSON.stringify(jsonmodel);
      var request = {
        FunctionName: "d7kRun",
        MacroName: "D7KSUP007",
        JsonParams: jsonconvert,
        MacroKey: "PRJ00Olustur",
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
          text: "Proje İşlenirken Hata Oluştu.!",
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
      this.PRJ00.ACIKLAMA = "";
      this.PRJ00.EVRAKNO = "";
      this.PRJ00.TARIH = new Date();
      this.PRJ00.DURUM = 1;
      emitter.emit("EvrakDocumentNo", this.PRJ00.EVRAKNO);
    },

    async ilkEvrakaGit() {
      this.evrakYukle("", "ilkevrak");
    },
    async sonEvrakaGit() {
      this.evrakYukle("", "sonevrak");
    },
    async birOncekiEvrakaGit() {
      var evrakno = this.PRJ00.EVRAKNO;
      if (this.PRJ00.EVRAKNO == "") {
        evrakno = this.oncekievrakno;
      }
      this.evrakYukle(evrakno, "bironceki");
    },
    async birSonrakiEvrakaGit() {
      var evrakno = this.PRJ00.EVRAKNO;
      if (this.PRJ00.EVRAKNO == "") {
        evrakno = this.oncekievrakno;
      }
      this.evrakYukle(evrakno, "birsonraki");
    },
    async evrakYukle(evrakno, islem) {
      this.$vs.loading();
      if (islem == "sonevrak") {
        this.kriterler1 = {
          metin1: "PRJ00",
          queryKey: "SonProjeGetir" /* son evrak için */,
        };
        var response = await this.$http.post(
          "v1/Dynamic/GetQueryReplaceData",
          this.kriterler1
        );
        var deger = JSON.parse(response.data.data.dataJson);
        if (deger.length > 0) {
          this.PRJ00.EVRAKNO = deger[0].EVRAKNO;
        }
      } else if (islem == "ilkevrak") {
        this.kriterler1 = {
          metin1: "PRJ00",
          queryKey: "IlkProjeGetir",
        };
        var response = await this.$http.post(
          "v1/Dynamic/GetQueryReplaceData",
          this.kriterler1
        );

        var deger = JSON.parse(response.data.data.dataJson);
        if (deger.length > 0) {
          this.PRJ00.EVRAKNO = deger[0].EVRAKNO;
        }
      } else if (islem == "bironceki") {
        this.kriterler1 = {
          metin1: "PRJ00",
          metin2: evrakno,
          queryKey: "BirOncekiProjeGetir",
        };
        var response = await this.$http.post(
          "v1/Dynamic/GetQueryReplaceData",
          this.kriterler1
        );
        var deger = JSON.parse(response.data.data.dataJson);
        if (deger.length > 0) {
          this.PRJ00.EVRAKNO = deger[0].EVRAKNO;
        }
      } else if (islem == "birsonraki") {
        this.kriterler1 = {
          metin1: "PRJ00",
          metin2: evrakno,
          queryKey: "BirSonrakiProjeGetir",
        };
        var response = await this.$http.post(
          "v1/Dynamic/GetQueryReplaceData",
          this.kriterler1
        );
        var deger = JSON.parse(response.data.data.dataJson);
        if (deger.length > 0) {
          this.PRJ00.EVRAKNO = deger[0].EVRAKNO;
        }
      } else if (islem == "") {
        this.PRJ00.EVRAKNO = evrakno;
      }

      if (evrakno != "" && this.PRJ00.EVRAKNO == "") {
        this.PRJ00.EVRAKNO = evrakno;
      }

      if (this.PRJ00.EVRAKNO != "") {
        this.kriterler1 = {
          metin1: this.PRJ00.EVRAKNO,
          queryKey: "ProjeBilgileriGetir",
        };

        await this.$http
          .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
          .then(async (response) => {
            this.$vs.loading.close();
            if (response.status == 200) {
              var evrak = JSON.parse(response.data.data.dataJson);

              this.PRJ00.ACIKLAMA = evrak[0].ACIKLAMA;
              this.PRJ00.TARIH = evrak[0].TARIH;
              this.PRJ00.DURUM = evrak[0].DURUM;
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
      emitter.emit("EvrakDocumentNo", this.PRJ00.EVRAKNO);
    },
  },
  created() {},
};
</script>
