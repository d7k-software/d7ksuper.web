 <template>
  <div id="sayim-envanter-listesi-page">
    <div class="vx-row" style="margin: 0">
      <div class="vx-col w-full sm:w-2/12">
        <div class="vx-row">
          <div class="vx-col w-full sm:w-6/12">
            <div class="vx-row">
              <div class="vx-col w-full sm:w-6/12" style="padding-left: 3px; padding-right: 3px">
                <vs-button
                  color="orange"
                  icon="icon-chevrons-left"
                  icon-pack="feather"
                  class="w-full"
                  @click="ilkEvrakaGit"
                ></vs-button>
              </div>
              <div class="vx-col w-full lg:w-6/12" style="padding-left: 3px; padding-right: 3px">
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
              <div class="vx-col w-full lg:w-6/12" style="padding-left: 3px; padding-right: 3px">
                <vs-button
                  color="#ff7c00"
                  icon="icon-chevron-left"
                  icon-pack="feather"
                  class="w-full"
                  @click="birOncekiEvrakaGit"
                ></vs-button>
              </div>
              <div class="vx-col w-full lg:w-6/12" style="padding-left: 3px; padding-right: 3px">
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

          <div class="vx-col w-full sm:w-6/12" style="padding-left: 3px; padding-right: 3px">
            <vs-button
              color="success"
              class="w-full"
              size="small"
              style="height: 83px; padding: 0"
              @click="yeniSiparis"
            >
              <feather-icon icon="PlusCircleIcon"></feather-icon>
              <br />Yeni Evrak
            </vs-button>
          </div>
        </div>
      </div>

      <div class="vx-col w-full sm:w-2/12">
        <div class="vx-row" style>
          <div class="vx-col w-full lg:w-4/12" style="padding-left: 3px; padding-right: 3px">
            <vs-button
              color="warning"
              class="w-full"
              size="small"
              style="height: 83px; padding: 0"
              @click="stokEkle(''), (popupAdd = true)"
            >
              <feather-icon icon="PlusCircleIcon"></feather-icon>
              <br />Stok Ekle
            </vs-button>
          </div>

          <div class="vx-col w-full lg:w-4/12" style="padding-left: 3px; padding-right: 3px">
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

          <div class="vx-col w-full lg:w-4/12" style="padding-left: 3px; padding-right: 3px">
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

      <div class="vx-col w-full sm:w-8/12 sayim-envanter-form-col">
        <div class="sayim-envanter-kriter-row">
          <div class="sayim-envanter-kriter-field sayim-envanter-kriter-field--evrak">
            <label class="kriter-label">Evrak No</label>
            <div class="kriter-input-wrap kriter-input-wrap--readonly">
              <vs-input
                disabled
                class="w-full kriter-input"
                v-model="SAYM01E.EVRAKNO"
              />
            </div>
          </div>
          <div class="sayim-envanter-kriter-field sayim-envanter-kriter-field--notes">
            <label class="kriter-label">Açıklama</label>
            <div class="kriter-input-wrap">
              <vs-input
                v-model="SAYM01E.NOTES"
                class="w-full kriter-input"
                autocomplete="nope"
              />
              <button
                v-if="hasTextKriter(SAYM01E.NOTES)"
                type="button"
                class="kriter-clear-btn"
                title="Temizle"
                @click="clearKriter('NOTES')"
              >
                ×
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>

    <div class="vx-row w-full mb-0" style="width: 100%; margin: 0px; margin-top: 8px !important">
      <div class="vx-col w-full" style="width: 100%; padding-left: 0">
        <div ref="gridWrapper" class="w-full">
        <DxDataGrid
          :data-source="dataSource"
          width="100%"
          :height="gridHeight"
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
          <DxColumn data-field="KOD" caption="Stok Kodu" alignment="left" :allow-editing="false" />
          <DxColumn data-field="AD" caption="Stok Adı" alignment="left" :allow-editing="false" />

          <DxColumn data-field="LOTNUMBER" caption="Lot No" :allow-editing="false" />

          <DxColumn
            width="160px"
            data-field="SERINO"
            caption="Seri No"
            alignment="left"
            :allow-editing="false"
          />
          <DxColumn data-field="AMBCODE" caption="Depo" alignment="left" :allow-editing="false" />
          <DxColumn
            data-field="SF_MIKTAR"
            caption="İşlem Miktarı"
            alignment="right"
            data-type="number"
            :allow-editing="false"
          />
          <DxColumn
            data-field="SF_SF_UNIT"
            caption="Birim"
            alignment="right"
            :allow-editing="false"
          />
          <DxColumn
            data-field="LOCATION1"
            caption="Lokasyon 1"
            alignment="right"
            :allow-editing="false"
          />
          <DxColumn
            data-field="LOCATION2"
            caption="Lokasyon 2"
            alignment="right"
            :allow-editing="false"
          />
          <DxColumn
            data-field="LOCATION3"
            caption="Lokasyon 3"
            alignment="right"
            :allow-editing="false"
          />
          <DxColumn
            data-field="LOCATION4"
            caption="Lokasyon 4"
            alignment="right"
            :allow-editing="false"
          />

          <DxColumn
            width="110px"
            caption="İşlemler"
            alignment="left"
            :allow-editing="false"
            cell-template="duzenleSatir"
          />
          <template #duzenleSatir="{ data }">
            <div class="vx-row" style="margin: auto; width: 120px; float: left">
              <vx-tooltip text="Sil" style="margin-left: 5px; margin-right: 5px">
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
    </div>

    <!-- hammadde popup -->
    <vs-popup class="holamundo" title="Stok Seçim Ekranı" :active.sync="popupAdd">
      <div class="vx-col w-full">
        <!-- depo seçimi için select  -->
        <label style="margin-left: 2px"></label>
        <vs-select
          autocomplete
          class="selectExample"
          label="Depo Seçimi"
          v-model="depolar.KOD"
          :options="Depo"
          width="100%"
        >
          <vs-select-item
            :key="index"
            :value="item.KOD"
            :text="item.KODAD"
            v-for="(item, index) in Depo"
          />
        </vs-select>
        <label style="color: #ea5455; margin-left: 2px; font-size: 12px">Ürün Seçiniz</label>
        <v-select
          label="Ürün Seçiniz"
          :filterable="false"
          :options="urunler"
          v-model="secilenUrun"
          :getOptionLabel="(urunler) => urunler.AD"
          @search="urunonSearch"
        >
          <template slot="no-options">Ürün ara..</template>
          <template slot="option" slot-scope="option">
            <div class="d-center">{{ option["KOD"] }} - {{ option["AD"] }}</div>
          </template>
          <template slot="selected-option" slot-scope="option">
            <div class="selected d-center">{{ option["KOD"] }} - {{ option["AD"] }}</div>
          </template>
        </v-select>
        <div class="wx-row" style="height: 10px"></div>

        <div class="vx-col w-full" style="margin-top: 13px">
          <div class="vx-row full">
            <div class="vx-col lg:w-5/12"></div>
            <div class="vx-col lg:w-7/12">
              <vs-button
                color="success"
                style="margin-bottom: 10px"
                icon-pack="feather"
                class="lg:w-full"
                @click="popupEnvanterGoster"
              >Ekle</vs-button>
            </div>
          </div>
        </div>
      </div>
      <div class="wx-row" style="height: 250px"></div>
    </vs-popup>

    <!-- SİL POPUP -->
    <vs-popup class="holamundo" title="Uyarı" height="auto" :active.sync="silPopup">
      <div class="text" style="margin: 5% !important">
        <p style="text-align: center !important">
          <b>Evrakı Silmek İstediğinize Eminmisiniz ?</b>
        </p>
      </div>

      <div class="vx-row" style="margin: 5% !important">
        <div class="vx-col sm:w-1/2 w-full">
          <vs-button color="success" type="border" class="w-full" @click="evrakSil()">Evet</vs-button>
        </div>
        <div class="vx-col sm:w-1/2 w-full">
          <vs-button class="w-full" color="danger" type="border" @click="closePopup()">Hayır</vs-button>
        </div>
      </div>
    </vs-popup>
  </div>
</template>
<script>
/* değişecek */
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
  DxEditing
} from "devextreme-vue/data-grid";
import "vue-form-wizard/dist/vue-form-wizard.min.css";
import "flatpickr/dist/flatpickr.css";
import DatePicker from "vue2-datepicker";
import "vue2-datepicker/index.css";
import notify from "devextreme/ui/notify";
import DataSource from "devextreme/data/data_source";
import ArrayStore from "devextreme/data/array_store";
import Item from "./customSelect/Item";
import yaziciServisi from "../../yaziciServisi";
import {} from "devextreme-vue/validator";
import vSelect from "vue-select";
import {
  setupContentAreaHeight,
  teardownContentAreaHeight,
  updateContentHeight,
} from "../dinamicviewer/dinamicContentHeight";
export default {
  props: ["url", "comp"],
  components: {
    Item,
    DxDataGrid,
    DxColumn,
    DxExport,
    DxGroupPanel,
    DxGrouping,
    DxFilterRow,
    vSelect,
    DxColumnFixing,
    DxHeaderFilter,
    DxFilterPanel,
    DxColumnChooser,
    DxPager,
    DxPaging,
    DatePicker,
    DxEditing
  },
  data() {
    return {
      pageSizes: [50, 100, 200, 500],

      dataSource: new DataSource({
        store: new ArrayStore({
          data: null,
          key: "ID"
        })
      }),

      urunler: [],
      secilenUrun: null,

      secilenUrun: {
        KOD: "",
        AD: "",
        IUNIT: ""
      },

      SAYM01E: {
        EVRAKNO: "",
        NOTES: ""
      },
      SAYM01T: {
        EVRAKNO: "",
        KOD: "",
        AD: "",
        SERINO: "",
        LOTNUMBER: "",
        AMBCODE: "",
        SF_MIKTAR: "",
        SF_SF_UNIT: "",
        LOCATION1: "",
        LOCATION2: "",
        LOCATION3: "",
        LOCATION4: "",
        /* */
        SF_VRI_NUM1: "",
        SF_VRI_NUM2: "",
        SF_VRI_VR_R1: "",
        SF_VRI_VR_R2: "",
        SF_VRI_VR_R3: "",
        FOKOD: "",
        SF_VRI_VR_C: "",
        SF_VRI_RECETE: ""
      },
      oncekievrakno: "",
      popupAdd: false,
      silPopup: false,

      /*  */
      Depo: null,

      depolar: {
        KOD: "",
        AD: ""
      },
      gridHeight: 400,
    };
  },

  mounted() {
    setupContentAreaHeight(this, "gridWrapper", "gridHeight");
    this.$nextTick(() => this.updateGridHeight());
  },
  beforeDestroy() {
    teardownContentAreaHeight(this);
  },

  methods: {
    updateGridHeight() {
      updateContentHeight(this, "gridWrapper", "gridHeight");
    },
    hasTextKriter(value) {
      return value != null && String(value).trim() !== "";
    },
    clearKriter(field) {
      if (field === "NOTES") {
        this.SAYM01E.NOTES = "";
      }
    },
    closePopup() {
      this.silPopup = false;
    },
    async popupEnvanterGoster() {
      if (this.secilenUrun.AD == "") {
        notify("Ürün Seçimi Yapınız!", "error", 2000);
        return;
      }
      if (this.depolar.KOD == "") {
        notify("Depo Seçimi Yapınız!", "error", 2000);
        return;
      }

      this.kriterler1 = {
        queryKey: "Sayim01EnvanterListesiStokGetir",
        metin1: this.depolar.KOD /* DEPO GETİRDEN*/,
        metin2: this.secilenUrun.KOD /* ÜRÜN KODDAN GELECEK */
      };
      var response = await this.$http.post(
        "v1/Dynamic/GetQueryReplaceData",
        this.kriterler1
      );

      var degerler = JSON.parse(response.data.data.dataJson);

      if (
        degerler.length == 0 ||
        degerler.length == "" ||
        degerler.length == undefined
      ) {
        notify("İlgili Üründen Stok Yoktur.", "error", 2000);
        return;
      }

      for (var i = 0; i < degerler.length; i++) {
        this.dataSource
          .store()
          .insert({
            EVRAKNO: this.SAYM01E.EVRAKNO,
            KOD: this.secilenUrun.KOD,
            AD: this.secilenUrun.AD,
            SERINO: degerler[i].SERINO,
            LOTNUMBER: degerler[i].LOTNUMBER,
            AMBCODE: degerler[i].AMBCODE,
            SF_MIKTAR: degerler[i].SF_MIKTAR,
            SF_SF_UNIT: this.secilenUrun.IUNIT,
            LOCATION1: degerler[i].LOCATION1,
            LOCATION2: degerler[i].LOCATION2,
            LOCATION3: degerler[i].LOCATION3,
            LOCATION4: degerler[i].LOCATION4,
            SF_VRI_NUM1: degerler[i].VRI_NUM1,
            SF_VRI_NUM2: degerler[i].VRI_NUM2,
            SF_VRI_VR_R1: degerler[i].VRI_VR_R1,
            SF_VRI_VR_R2: degerler[i].VRI_VR_R2,
            SF_VRI_VR_R3: degerler[i].VRI_VR_R3,
            SF_VRI_VR_C: degerler[i].VRI_VR_C,
            FOKOD: degerler[i].FOKOD,
            SF_VRI_RECETE: degerler[i].VRI_RECETE
          })
          .then(() => {
            this.dataSource.reload();
            this.$nextTick(() => this.updateGridHeight());
          });
      }
      this.popupAdd = false;
    },

    async stokEkle() {
      this.popupAdd = true;
      this.depolar.KOD = "";
    },

    async yeniSiparis() {
      this.ekranTemizle();
    },
    async ekranTemizle() {
      (this.SAYM01E.EVRAKNO = ""),
        (this.SAYM01E.NOTES = ""),
        (this.secilenUrun = {
          KOD: "",
          AD: ""
        }),
        (this.dataSource = new DataSource({
          store: new ArrayStore({
            data: null,
            key: "ID"
          })
        }));
      this.$nextTick(() => this.updateGridHeight());
    },
    async ilkEvrakaGit() {
      this.evrakYukle("", "ilkevrak");
    },
    async sonEvrakaGit() {
      this.evrakYukle("", "sonevrak");
    },
    async birOncekiEvrakaGit() {
      var evrakno = this.SAYM01E.EVRAKNO;
      if (this.SAYM01E.EVRAKNO == "") {
        evrakno = this.oncekievrakno;
      }
      this.evrakYukle(evrakno, "bironceki");
    },
    async birSonrakiEvrakaGit() {
      var evrakno = this.SAYM01E.EVRAKNO;
      if (this.SAYM01E.EVRAKNO == "") {
        evrakno = this.oncekievrakno;
      }
      this.evrakYukle(evrakno, "birsonraki");
    },
    async evrakYukle(evrakno, islem) {
      this.$vs.loading();
      this.ekranTemizle();
      this.dataSource = new DataSource({
        store: new ArrayStore({
          data: null,
          key: "ID"
        })
      });

      if (islem == "sonevrak") {
        this.kriterler1 = {
          metin1: "SAYM01E",
          queryKey: "SonEvrakNoGetir" /* son evrak için */
        };
        var response = await this.$http.post(
          "v1/Dynamic/GetQueryReplaceData",
          this.kriterler1
        );
        var deger = JSON.parse(response.data.data.dataJson);
        if (deger.length > 0) {
          this.SAYM01E.EVRAKNO = (
            "          " + deger[0].EVRAKNO.trim()
          ).substr(-10);
        }
      } else if (islem == "ilkevrak") {
        this.kriterler1 = {
          metin1: "SAYM01E",
          queryKey: "IlkEvrakNoGetir"
        };
        var response = await this.$http.post(
          "v1/Dynamic/GetQueryReplaceData",
          this.kriterler1
        );

        var deger = JSON.parse(response.data.data.dataJson);
        if (deger.length > 0) {
          this.SAYM01E.EVRAKNO = (
            "          " + deger[0].EVRAKNO.trim()
          ).substr(-10);
        }
      } else if (islem == "bironceki") {
        this.kriterler1 = {
          metin1: "SAYM01E WHERE",
          metin2: evrakno,
          queryKey: "BirOncekiEvrakNoGetir"
        };
        var response = await this.$http.post(
          "v1/Dynamic/GetQueryReplaceData",
          this.kriterler1
        );
        var deger = JSON.parse(response.data.data.dataJson);
        if (deger.length > 0) {
          this.SAYM01E.EVRAKNO = (
            "          " + deger[0].EVRAKNO.trim()
          ).substr(-10);
        }
      } else if (islem == "birsonraki") {
        this.kriterler1 = {
          metin1: "SAYM01E WHERE",
          metin2: evrakno,
          queryKey: "BirSonrakiEvrakNoGetir"
        };
        var response = await this.$http.post(
          "v1/Dynamic/GetQueryReplaceData",
          this.kriterler1
        );
        var deger = JSON.parse(response.data.data.dataJson);
        if (deger.length > 0) {
          this.SAYM01E.EVRAKNO = (
            "          " + deger[0].EVRAKNO.trim()
          ).substr(-10);
        }
      } else if (islem == "") {
        this.SAYM01E.EVRAKNO = ("          " + evrakno).substr(-10);
      }

      if (evrakno != "" && this.SAYM01E.EVRAKNO == "") {
        this.SAYM01E.EVRAKNO = evrakno;
      }

      if (this.SAYM01E.EVRAKNO != "") {
        this.kriterler1 = {
          metin1: this.SAYM01E.EVRAKNO,
          queryKey: "SayimEnvanterListesiEvrakBilgileriGetir"
        };

        await this.$http
          .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
          .then(async response => {
            this.$vs.loading.close();
            if (response.status == 200) {
              var evrak = JSON.parse(response.data.data.dataJson);
              this.secilenUrun = {
                AD: evrak[0].AD,
                KOD: evrak[0].MAMULCODE
              };

              this.SAYM01E.NOTES = evrak[0].NOTES;

              var kriterler1 = {
                metin1: this.SAYM01E.EVRAKNO,
                queryKey:
                  "SayimEnvanterListesiSatirBilgileriGetir" /* SAYM01T SATIRLARI GETİR YENİ SORGU */
              };
              await this.$http
                .post("v1/Dynamic/GetQueryReplaceData", kriterler1)
                .then(resX => {
                  var degerT = JSON.parse(resX.data.data.dataJson);

                  degerT.forEach(or => {
                    this.dataSource
                      .store()
                      .insert(or)
                      .then(() => {
            this.dataSource.reload();
            this.$nextTick(() => this.updateGridHeight());
          });
                  });
                })
                .catch(er => {
                  this.$vs.loading.close();
                  this.$vs.notify({
                    title: "Hata",
                    text: er.response.data.Message,
                    color: "red",
                    position: "top-center"
                  });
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
      }
      this.$vs.loading.close();
    },
    async evrakSil() {
      this.oncekievrakno = this.SAYM01E.EVRAKNO;
      var kriterler2 = {
        ModulName: "SAYM01",
        DocNo: this.SAYM01E.EVRAKNO
      };

      var request = {
        FunctionName: "d7kRun",
        MacroName: "D7KSUP007",
        JsonParams: JSON.stringify(kriterler2),
        MacroKey: "EvrakSil"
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
          accept: null
        });
      } else {
        this.ekranTemizle();
        this.closePopup();
      }
    },

    async satirİptal(data) {
      this.$vs.dialog({
        type: "confirm",
        color: "danger",
        title: `Satır Sil`,
        text: "Silmek istediğinizden eminmisiniz.",
        cancelText: "Vazgeç",
        acceptText: "Sil",
        accept: async () => {
          this.dataSource.store().remove(data.ID);
          this.dataSource.reload();
          this.$nextTick(() => this.updateGridHeight());
        }
      });
    },
    async kaydet() {
      var satirdata = this.dataSource.store()._array;

      const req = [];
      satirdata.forEach(or => {
        const reqItem = {
          ID: or.ID,
          KOD: or.KOD,
          AD: or.AD,
          SERINO: or.SERINO,
          LOTNUMBER: or.LOTNUMBER,
          AMBCODE: or.AMBCODE,
          SF_MIKTAR: or.SF_MIKTAR,
          SF_SF_UNIT: or.SF_SF_UNIT,
          LOCATION1: or.LOCATION1 == undefined ? "" : or.LOCATION1,
          LOCATION2: or.LOCATION2 == undefined ? "" : or.LOCATION2,
          LOCATION3: or.LOCATION3 == undefined ? "" : or.LOCATION3,
          LOCATION4: or.LOCATION4 == undefined ? "" : or.LOCATION4,
          SF_VRI_NUM1: or.SF_VRI_NUM1 == undefined ? "" : or.SF_VRI_NUM1,
          SF_VRI_NUM2: or.SF_VRI_NUM2 == undefined ? "" : or.SF_VRI_NUM2,
          SF_VRI_VR_R1: or.SF_VRI_VR_R1 == undefined ? "" : or.SF_VRI_VR_R1,
          SF_VRI_VR_R2: or.SF_VRI_VR_R2 == undefined ? "" : or.SF_VRI_VR_R2,
          SF_VRI_VR_R3: or.SF_VRI_VR_R3 == undefined ? "" : or.SF_VRI_VR_R3,
          SF_VRI_VR_C: or.SF_VRI_VR_C == undefined ? "" : or.SF_VRI_VR_C,
          FOKOD: or.FOKOD == undefined ? "" : or.FOKOD,
          SF_VRI_RECETE: or.SF_VRI_RECETE == undefined ? "" : or.SF_VRI_RECETE
        };
        req.push(reqItem);
      });

      if (this.SAYM01E.NOTES == undefined) {
        this.SAYM01E.NOTES = " ";
      }

      var jsonmodel = {
        EVRAKNO: this.SAYM01E.EVRAKNO,
        NOTES: this.SAYM01E.NOTES == "" ? " " : this.SAYM01E.NOTES,
        data: req
      };
      var jsonconvert = JSON.stringify(jsonmodel);
      var request = {
        FunctionName: "d7kRun",
        MacroName: "D7KSUP007",
        JsonParams: jsonconvert,
        MacroKey: "SayimEnvanterListesiOlustur"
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
          text: "Evrak İşlenirken Hata Oluştu.!",
          acceptText: "Kapat",
          accept: null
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
          accept: null
        });
      } else {
        this.$vs.loading.close();
        this.$vs.dialog({
          color: "success",
          title: "Başarılı",
          text: "İşlem Başarılı Bir Şekilde Gerçekleştirildi",
          acceptText: "Kapat",
          accept: null
        });

        this.evrakYukle(response.data, "");
      }
    },

    urunonSearch(search, loading) {
      if (search.length >= 4) {
        loading(true);
        search = search.toUpperCase();
        this.urunSearch(loading, search, this);
      }
    },
    urunSearch(loading, search, vm) {
      this.kriterler1 = {
        metin1: search,
        queryKey: "Bomu01UrunkodAdSource"
      };
      this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then(res => {
          vm.urunler = JSON.parse(res.data.data.dataJson);
          loading(false);
        });
    },

    async depolariGetir(deger) {
      if (this.Depo == null) {
        this.kriterler1 = {
          queryKey: "DEF00DepokodAdSource"
        };
        var response = await this.$http.post(
          "v1/Dynamic/GetQueryReplaceData",
          this.kriterler1
        );

        if (response !== null) {
          this.Depo = JSON.parse(response.data.data.dataJson);
        }

        if (deger !== null) {
          this.depolar.KOD = this.Depo.filter(s => s.KOD == deger)[0].KOD;
        }
      }
    }
  },
  created() {
    this.depolariGetir(null);
  }
};
</script>

<style>
#sayim-envanter-listesi-page {
  --kriter-field-height: 36px;
}

#sayim-envanter-listesi-page .sayim-envanter-form-col {
  min-width: 0;
}

#sayim-envanter-listesi-page .sayim-envanter-kriter-row {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 2fr);
  gap: 8px;
  align-items: end;
}

#sayim-envanter-listesi-page .sayim-envanter-kriter-field {
  min-width: 0;
}

#sayim-envanter-listesi-page .kriter-label {
  display: block;
  margin: 0 0 2px 0;
  padding: 0;
  line-height: 1.2;
  font-size: 0.85rem;
}

#sayim-envanter-listesi-page .kriter-input-wrap {
  position: relative;
  min-height: var(--kriter-field-height);
}

#sayim-envanter-listesi-page .kriter-input-wrap--readonly .vs-input--input {
  height: var(--kriter-field-height) !important;
  min-height: var(--kriter-field-height) !important;
  line-height: var(--kriter-field-height) !important;
  font-size: 14px !important;
  box-sizing: border-box;
}

#sayim-envanter-listesi-page .kriter-input-wrap .kriter-input .vs-input--input {
  height: var(--kriter-field-height) !important;
  min-height: var(--kriter-field-height) !important;
  padding-right: 28px !important;
  font-size: 14px !important;
  box-sizing: border-box;
}

#sayim-envanter-listesi-page .kriter-input-wrap .kriter-clear-btn {
  position: absolute;
  right: 8px;
  top: 50%;
  transform: translateY(-50%);
  border: none;
  background: transparent;
  color: #b0b0b0;
  font-size: 12px;
  cursor: pointer;
  z-index: 2;
}

#sayim-envanter-listesi-page .kriter-input-wrap .kriter-clear-btn:hover {
  color: #ea5455;
}
</style>

 