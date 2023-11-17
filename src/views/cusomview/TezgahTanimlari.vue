<template>
  <div class>
    <div class="vx-row" style="margin: 0">
      <div class="vx-col w-full sm:w-2/12">
        <div class="vx-row">
          <div class="vx-col w-full sm:w-6/12">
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
            class="vx-col w-full sm:w-6/12"
            style="padding-left: 3px; padding-right: 3px"
          >
            <vs-button
              color="success"
              class="w-full"
              size="small"
              style="height: 83px; padding: 0"
              @click="temizleTezgah"
            >
              <feather-icon icon="MinusCircleIcon"></feather-icon>
              <br />Tezgahı Temizle
            </vs-button>
          </div>
        </div>
      </div>

      <div class="vx-col w-full sm:w-2/12">
        <div class="vx-row" style>
          <div
            class="vx-col w-full lg:w-6/12"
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
            class="vx-col w-full lg:w-6/12"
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
        <div class="vx-row" style="margin: 0 !important">
          <div class="vx-col w-full lg:w-2/12">
            <vs-input label="Tezgah No" v-model="IMLT00.KOD" class="w-full" />
          </div>
          <div class="vx-col w-full lg:w-5/12">
            <div class="w-full">
              <vs-input
                v-model="IMLT00.AD"
                label="Tezgah Adı"
                class="w-full"
                autocomplete="nope"
              />
            </div>
          </div>
          <div class="vx-col w-full lg:w-5/12">
            <div class="w-full">
              <span
                style="font-size: 12px; margin-left: 3px"
                class="text-danger"
                >GK_1</span
              >
            </div>
            <div class="w-full">
              <vx-input-group
                class="mb-base"
                prependClasses="border border-solid border-grey border-r-0"
              >
                <template slot="prepend">
                  <div class="prepend-text">
                    <a
                      href="#"
                      @click="
                        popupAc('GRUP KODLARI 1', 'GECOUST', 'I00GK1', grup1ler)
                      "
                      class="flex items-center text-sm"
                    >
                      <feather-icon icon="EditIcon" svgClasses="w-5 h-5" />
                    </a>
                  </div>
                </template>
                <vs-select
                  :options="grup1ler"
                  autocomplete
                  class="selectExample"
                  label=""
                  v-model="grupKOD.GK_1"
                  width="100%"
                >
                  <vs-select-item
                    :key="index"
                    :value="item.KOD"
                    :text="item.KOD"
                    v-for="(item, index) in grup1ler"
                  />
                </vs-select>
              </vx-input-group>
            </div>
          </div>
        </div>
      </div>
    </div>

    <div class="vx-row">
      <div class="vx-col w-full lg:w-10/12"></div>
      <div class="vx-col w-full lg:w-2/12" style="float: right !important">
        <vs-button
          style="margin-top: 20px"
          color="success"
          class="w-full"
          icon-pack="feather"
          icon="icon-refresh-ccw"
          @click="listele()"
          >Listele</vs-button
        >
      </div>
    </div>

    <div
      class="vx-row w-full"
      style="width: 100%; margin: 0px; margin-top: 15px !important"
    >
      <div class="vx-col w-full" style="width: 100%; padding-left: 5px">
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
            :allow-adding="true"
            mode="cell"
            :allow-deleting="false"
            :use-icons="true"
          />
          <DxGroupPanel :visible="true" />
          <DxGrouping :auto-expand-all="false" />
          <DxColumn data-field="ID" caption="ID" :visible="false" />
          <DxColumn
            data-field="KOD"
            caption="Tezgah No"
            alignment="left"
            :allow-editing="false"
          />
          <DxColumn
            data-field="AD"
            caption="Tezgah Adı"
            alignment="left"
            :allow-editing="false"
          />

          <DxColumn
            data-field="GK_1"
            caption="Grup Kodu GK_1"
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
                text="Tezgah Bilgileri"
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
    <grup-popup
      class="holamundo"
      :title="aktifPopupBaslik"
      :tabloAdi="aktifPopupTablo"
      :kosul="aktifPopupEvrakNo"
      :veriler="aktifPopupVeriler"
      :active.sync="aktifPopupAc"
      @veridegisimiemit="veridegisimi"
    />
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
  DxSelection,
  DxColumnChooser,
  DxPager,
  DxPaging,
  DxEditing,
} from "devextreme-vue/data-grid";
import "vue-form-wizard/dist/vue-form-wizard.min.css";
import "flatpickr/dist/flatpickr.css";
import "vue2-datepicker/index.css";
import notify from "devextreme/ui/notify";
import DataSource from "devextreme/data/data_source";
import ArrayStore from "devextreme/data/array_store";
import yaziciServisi from "../../yaziciServisi";
import GrupPopup from "../grupPopup.vue"; //gruplar için ekleniyor.
export default {
  props: ["url", "comp"],
  components: {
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
    DxSelection,
    GrupPopup,
    DxPager,
    DxPaging,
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

      gruplar: [],
      secilenGrup: null,
      /* GK1 */
      grup1ler: null,
      grupKOD: {
        GK_1: "",
      },
      aktifPopupBaslik: "",
      aktifPopupTablo: "",
      aktifPopupEvrakNo: "",
      aktifPopupVeriler: [],
      aktifPopupAc: false,
      kriterler1: {},
      option: [],
      IMLT00: {
        KOD: "",
        AD: "",
        GK_1: "",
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
        queryKey: "TumTezgahBilgileriGetir",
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
      if (this.IMLT00.KOD == "") {
        notify(
          "Silmek İstediğiniz Tezgah Değerlerini  Seçiniz ",
          "error",
          2000
        );
        return;
      }
      this.oncekievrakno = this.IMLT00.KOD;
      var kriterler2 = {
        ModulName: "IMLT00",
        DocNo: this.IMLT00.KOD,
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
      if (this.IMLT00.AD == "") {
        notify("Tezgah Adı Boş Olamaz!", "error", 2222);
        return;
      }
      if (this.IMLT00.KOD == "") {
        notify("Tezgah No Boş Olamaz!", "error", 2222);
        return;
      }

      var jsonmodel = {
        KOD: this.IMLT00.KOD,
        AD: this.IMLT00.AD,

        GK_1: this.IMLT00.GK_1 == "" ? " " : this.IMLT00.GK_1,
      };
      var jsonconvert = JSON.stringify(jsonmodel);

      var request = {
        FunctionName: "d7kRun",
        MacroName: "D7KSUP007",
        JsonParams: jsonconvert,
        MacroKey: "IMLT00Olustur",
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
          text: "Tezgah İşlenirken Hata Oluştu.!",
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
      this.IMLT00.AD = "";
      this.IMLT00.KOD = "";
      this.grupKOD.GK_1 = "";
    },

    async ilkEvrakaGit() {
      this.evrakYukle("", "ilkevrak");
    },
    async sonEvrakaGit() {
      this.evrakYukle("", "sonevrak");
    },
    async birOncekiEvrakaGit() {
      var evrakno = this.IMLT00.KOD;
      if (this.IMLT00.KOD == "") {
        evrakno = this.oncekievrakno;
      }
      this.evrakYukle(evrakno, "bironceki");
    },
    async birSonrakiEvrakaGit() {
      var evrakno = this.IMLT00.KOD;
      if (this.IMLT00.KOD == "") {
        evrakno = this.oncekievrakno;
      }
      this.evrakYukle(evrakno, "birsonraki");
    },
    async evrakYukle(evrakno, islem) {
      // this.ekranTemizle();
      /*
      this.dataSource = new DataSource({
        store: new ArrayStore({
          data: null,
          key: "ID",
        }),
      });
*/
      if (islem == "sonevrak") {
        this.kriterler1 = {
          metin1: "IMLT00",
          queryKey: "SonKodGetir" /* son evrak için */,
        };
        var response = await this.$http.post(
          "v1/Dynamic/GetQueryReplaceData",
          this.kriterler1
        );
        var deger = JSON.parse(response.data.data.dataJson);
        if (deger.length > 0) {
          this.IMLT00.KOD = deger[0].KOD;
        }
      } else if (islem == "ilkevrak") {
        this.kriterler1 = {
          metin1: "IMLT00",
          queryKey: "IlkKodGetir",
        };
        var response = await this.$http.post(
          "v1/Dynamic/GetQueryReplaceData",
          this.kriterler1
        );

        var deger = JSON.parse(response.data.data.dataJson);
        if (deger.length > 0) {
          this.IMLT00.KOD = deger[0].KOD;
        }
      } else if (islem == "bironceki") {
        this.kriterler1 = {
          metin1: "IMLT00",
          metin2: evrakno,
          queryKey: "BirOncekiKodGetir",
        };
        var response = await this.$http.post(
          "v1/Dynamic/GetQueryReplaceData",
          this.kriterler1
        );
        var deger = JSON.parse(response.data.data.dataJson);
        if (deger.length > 0) {
          this.IMLT00.KOD = deger[0].KOD;
        }
      } else if (islem == "birsonraki") {
        this.kriterler1 = {
          metin1: "IMLT00",
          metin2: evrakno,
          queryKey: "BirSonrakiKodGetir",
        };
        var response = await this.$http.post(
          "v1/Dynamic/GetQueryReplaceData",
          this.kriterler1
        );
        var deger = JSON.parse(response.data.data.dataJson);
        if (deger.length > 0) {
          this.IMLT00.KOD = deger[0].KOD;
        }
      } else if (islem == "") {
        this.IMLT00.KOD = evrakno;
      }

      if (evrakno != "" && this.IMLT00.KOD == "") {
        this.IMLT00.KOD = evrakno;
      }

      if (this.IMLT00.KOD != "") {
        this.kriterler1 = {
          metin1: this.IMLT00.KOD,
          queryKey: "TezgahBilgileriGetir",
        };

        await this.$http
          .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
          .then(async (response) => {
            this.$vs.loading.close();
            if (response.status == 200) {
              var evrak = JSON.parse(response.data.data.dataJson);
              this.secilenGrup = {
                AD: evrak[0].GK_1,
                KOD: evrak[0].GK_1,
                GK_1: evrak[0].GK_1,
              };

              this.IMLT00.AD = evrak[0].AD;
              this.grupKOD.GK_1 = evrak[0].GK_1;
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

      yaziciServisi.evrakSec(this.IMLT00.KOD, this.comp.key, this.$http);
    },

    gruponSearch(search, loading) {
      if (search.length >= 4) {
        loading(true);
        this.grupsearch(loading, search, this);
      }
    },
    grupsearch(loading, search, vm) {
      this.kriterler1 = {
        metin1: search,
        queryKey: "TezgahkodAdSource",
      };
      this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then((res) => {
          vm.gruplar = JSON.parse(res.data.data.dataJson);
          loading(false);
        });
    },

    popupAc(popupBaslik, popupTablo, popupEvrakNo, popupVeriler) {
      this.aktifPopupBaslik = popupBaslik;
      this.aktifPopupTablo = popupTablo;
      this.aktifPopupEvrakNo = popupEvrakNo;
      this.aktifPopupVeriler = JSON.parse(JSON.stringify(popupVeriler));
      this.aktifPopupAc = true;
    },

    veridegisimi(tablonunAdi, kosulu, verileri, basariDurumu) {
      //grup popupdan sana gelen cevap
      if (basariDurumu == true) {
        if (kosulu == "I00GK1") {
          this.grup1ler = verileri;
        }
      }
    },
    /* grup1 kodları */
    async getGrupkod1(x) {
      if (this.grup1ler == null) {
        this.kriterler1 = {
          metin1: "GECOUST",
          metin2: "I00GK1",
          queryKey: "DinamikGrupDataGetir",
        };

        var response = await this.$http.post(
          "v1/Dynamic/GetQueryReplaceData",
          this.kriterler1
        );
        this.grup1ler = JSON.parse(response.data.data.dataJson);
      }
      if (x !== null) {
        this.grupKOD.GK_1 = this.grup1ler.filter((s) => s.KOD == x)[0].KOD;
      }
    },
  },
  created() {
    this.getGrupkod1(null);
  },
};
</script>
