<template>
  <div>
    <div class="vx-row w-full">
      <div class="vx-col w-full lg:w-2/12" style="float: right">
        <vs-button
          color="warning"
          class="w-full"
          style="margin-top:20px;float: right !important"
          @click="revizyonlar()"
        >Revizyonlar</vs-button>
      </div>
      <div class="vx-col w-full lg:w-4/12" style="float: right"></div>
      <div class="vx-col w-full lg:w-4/12">
        <label>Ürün Ekle</label>
        <v-select
          @input="kodAdSourceCikis"
          :filterable="false"
          :options="options"
          :getOptionLabel="(options) => options.AD"
          @search="onSearch"
          v-model="kriterler.kodAdSource"
          style="width: 100%; height: 30px"
        >
          <template slot="no-options">Ürün ara..</template>
          <template slot="option" slot-scope="option">
            <div class="d-center">{{ option["AD"] }}</div>
          </template>
          <template slot="selected-option" slot-scope="option">
            <div class="selected d-center">{{ option["AD"] }}</div>
          </template>
        </v-select>
      </div>
      <div class="vx-col w-full lg:w-2/12">
        <vs-button
          color="success"
          class="w-full"
          style="margin-top:20px;float: right !important"
          @click="kaydet()"
        >Kaydet</vs-button>
      </div>
    </div>
    <div class="vx-row w-full" style="margin-top: 10px">
      <div class="vx-col w-full">
        <DxDataGrid
          key-expr="ID"
          :data-source="dataSource"
          :show-row-lines="true"
          :show-borders="true"
          :column-auto-width="true"
          :word-wrap-enabled="true"
          height="600px"
        >
          <DxPaging :enabled="false" />
          <DxScrolling column-rendering-mode="virtual" />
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
            :allow-updating="true"
            :allow-adding="false"
            mode="cell"
            :allow-deleting="false"
            :use-icons="true"
          />
          <DxGroupPanel :visible="true" />
          <DxGrouping :auto-expand-all="false" />
          <DxColumn data-field="ID" caption="Revizyon Sırası" :allow-editing="false" />
          <DxColumn data-field="SAYAC_KOD" caption="Revizyon Takip Kod" :allow-editing="false" />
          <DxColumn
            data-field="REVIZYONTALEPEDEN"
            caption="Revizyon Talep Eden"
            :allow-editing="false"
          />
          <DxColumn
            width="400px"
            data-field="REVIZYONTALEBI"
            caption="Revizyon Talebi"
            :allow-editing="true"
          />
          <DxColumn data-field="KOD" caption="Kod" :allow-editing="false" />
          <DxColumn data-field="AD" caption="Ad" :allow-editing="false" />
          <DxColumn data-field="SACKALINLIGI" caption="Saç Kalınlığı" :allow-editing="false" />
          <DxColumn
            data-field="REVIZYONONAYLAYAN"
            caption="Talebi Onaylayan"
            :allow-editing="false"
          />
          <DxColumn
            data-field="REVIZYONYAPAN"
            caption="Revizyonu Yapan"
            :visible="false"
            :allow-editing="false"
          />

          <DxColumn data-field="REVIZYONNO" caption="Revizyon No" :allow-editing="false" />

          <DxColumn
            :width="130"
            :fixed="true"
            caption="Onay Durumu"
            fixedPosition="right"
            cellTemplate="onayTemplate"
          ></DxColumn>

          <template #onayTemplate="{ data }">
            <div
              class="flex flex-wrap"
              v-if="data.data.REVIZYON=='O'&&data.data.TEKNIKRESIM=='O'&&data.data.METALIX=='O'"
            >
              <vx-tooltip text="ONAYLI">
                <vs-button
                  style="margin-left: 25px"
                  radius
                  color="success"
                  type="filled"
                  icon-pack="feather"
                  icon="icon-check"
                  disabled
                ></vs-button>
              </vx-tooltip>
            </div>
            <div class="flex flex-wrap" v-else>
              <vx-tooltip text="ONAYLA" v-if="data.data.ONAY == 'B'||data.data.ONAY=='R'">
                <vs-button
                  style="margin-left: 5px"
                  radius
                  color="dark"
                  type="filled"
                  icon-pack="feather"
                  icon="icon-check"
                  @click="onayla(data.data)"
                ></vs-button>
              </vx-tooltip>
              <vx-tooltip text="REDDET" v-if="data.data.ONAY == 'O'">
                <vs-button
                  style="margin-left: 5px"
                  radius
                  color="success"
                  type="filled"
                  icon-pack="feather"
                  icon="icon-check"
                  @click="reddet(data.data)"
                ></vs-button>
              </vx-tooltip>
            </div>
          </template>

          <DxColumn
            data-field="TEKNIKRESIM"
            caption="Teknik Resim"
            :visible="false"
            :allow-editing="false"
          />
          <DxColumn data-field="METALIX" caption="Metalix" :visible="false" :allow-editing="false" />
        </DxDataGrid>
      </div>
    </div>
    <vs-popup class="holamundo" title="Evrak Seç" height="auto" :active.sync="revizyonPopup">
      <DxDataGrid
        id="gridContainer"
        :data-source="evraklar"
        :show-borders="true"
        :remote-operations="false"
        :column-min-width="100"
        :show-row-lines="true"
        :word-wrap-enabled="true"
      >
        <DxEditing :allow-adding="false" mode="cell" :use-icons="true" />

        <DxPager :show-page-size-selector="true" allowed-page-sizes="20" :show-info="true" />
        <DxHeaderFilter :visible="true" />
        <DxFilterRow :visible="true" />
        <DxFilterPanel :visible="true" />
        <DxColumn :width="60" data-field="ID" caption="ID" :visible="true" sort-order="desc" />

        <DxColumn
          data-field="SAYAC_KOD"
          caption="Revizyon Takip Kod"
          :allow-editing="false"
          :visible="true"
        />
        <DxColumn data-field="KOD" caption="Ürün Kodu" :allow-editing="false" :visible="true" />

        <DxColumn :width="60" :fixed="true" fixedPosition="right" cellTemplate="template"></DxColumn>

        <template #template="{ data }">
          <div class="row">
            <vs-button
              style="
                  padding: 0.15rem 2rem !important;
                  padding-left: 0px !important;
                  width: 40px;
                "
              color="success"
              @click="evrakAc(data)"
            >
              <vx-tooltip text="Sipariş Aç" style="text-align: center; margin: auto">
                <vs-avatar style="height: 100%" icon-pack="feather" icon="icon-send" />
              </vx-tooltip>
            </vs-button>
          </div>
        </template>
      </DxDataGrid>
    </vs-popup>
    <vs-popup class="holamundo" title="Evrak Seç" height="auto" :active.sync="revizyonGor">
      <div class="vx-row">
        <div class="vx-col w-full">
          <div class="vx-row w-full">
            <div class="vx-col w-full lg:w-8/12" style="float: right"></div>
            <div class="vx-col w-full lg:w-2/12" style="float: right">
              <vs-input
                class="w-full"
                maxlength="2"
                label="Revizyon Numarası"
                v-model="revizyonNo"
              />
            </div>
            <div class="vx-col w-full lg:w-2/12" style="float: right">
              <vs-button
                color="success"
                class="w-full"
                style="margin-top:20px;float: right !important"
                @click="onaylaSend()"
              >Onayla</vs-button>
            </div>
          </div>
          <div class="vx-row w-full" style="margin-top:10px">
            <div class="vx-col w-full">
              <DxDataGrid
                id="gridContainer"
                :data-source="revizyonDatalar"
                :show-borders="true"
                :remote-operations="false"
                :column-min-width="100"
                :show-row-lines="true"
                :word-wrap-enabled="true"
              >
                <DxEditing :allow-adding="false" mode="cell" :use-icons="true" />
                <DxHeaderFilter :visible="true" />
                <DxFilterRow :visible="true" />
                <DxFilterPanel :visible="true" />
                <DxColumn data-field="ID" caption="ID" :visible="false" />

                <DxColumn
                  data-field="KOD"
                  caption="Ürün Kodu"
                  :allow-editing="false"
                  :visible="true"
                />

                <DxColumn
                  data-field="REVIZYONNO"
                  caption="Revizyon Numarası"
                  :allow-editing="false"
                  :visible="true"
                />
              </DxDataGrid>
            </div>
          </div>
        </div>
      </div>
    </vs-popup>
    <vs-popup class="holamundo" title="Uyarı" height="auto" :active.sync="redPopup">
      <div class="text" style="margin: 5% !important">
        <p style="text-align: center !important">
          <b>Revizyonu Reddetmek istediğinize eminmisiniz ?</b>
        </p>
      </div>

      <div class="vx-row" style="margin: 5% !important">
        <div class="vx-col sm:w-1/2 w-full">
          <vs-button color="success" type="border" class="w-full" @click="reddetSend()">Evet</vs-button>
        </div>
        <div class="vx-col sm:w-1/2 w-full">
          <vs-button class="w-full" color="danger" type="border" @click="closePopup()">Hayır</vs-button>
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
  DxSummary
} from "devextreme-vue/data-grid";
import moment from "moment";
import notify from "devextreme/ui/notify";
import DataSource from "devextreme/data/data_source";
import ArrayStore from "devextreme/data/array_store";
import vSelect from "vue-select";
export default {
  components: {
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
    vSelect
  },
  data() {
    return {
      dataSource: new DataSource({
        store: new ArrayStore({
          data: null,
          key: "ID"
        })
      }),
      pageSizes: [50, 100, 200, 500],
      kriterler: {
        barkod: "",
        kodAdSource: {}
      },
      options: [],
      evraklar: null,
      revizyonDatalar: null,
      revizyonPopup: false,
      revizyonGor: false,
      redPopup: false,
      oturumSahibi: "",
      revizyonNo: ""
    };
  },
  created() {
    this.evraklariGetir();
    var uData = JSON.parse(localStorage.getItem("UserData"));
    this.oturumSahibi = uData.email;
    // this.kodGetir();
  },

  methods: {
    async kaydet() {
      this.$vs.loading();
      var satir = this.dataSource.store()._array[0];
      if (satir.SAYAC_KOD == "") {
        // insert işlemi için
        var syc = await this.sayac(satir.KOD);
        satir.SAYAC_KOD = "RE" + syc;
        // Onay bekliyor gönderdim ilk kayıtta
        if (satir.ONAY == "") {
          satir.ONAY = "B";
        }
        this.kriterler1 = {
          metin1: satir.KOD,
          metin2: satir.AD,
          metin3: satir.REVIZYONTALEPEDEN,
          metin4: satir.REVIZYONTALEBI,
          metin5: satir.SACKALINLIGI,
          metin6: satir.SAYAC_KOD,
          metin7: satir.ONAY,
          queryKey: "RevizyonTalebiOlustur"
        };
        await this.$http
          .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
          .then(response => {
            if (response.status == 200) {
              var satirlar = JSON.parse(response.data.data.dataJson);
              console.log(satirlar);
              satir.ID = satirlar[0].ID;

              this.sendMail(satir);
              this.dataSource = new DataSource({
                store: new ArrayStore({
                  data: null,
                  key: "ID"
                })
              });
              notify("Revizyon Kaydedildi.", "success", 3000);
              this.$vs.loading.close();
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
      } else {
        // AynıRevizyon Kaydet İşlemi için
        if (satir.ONAY == "") {
          satir.ONAY = "B";
        }
        this.kriterler1 = {
          metin1: satir.KOD,
          metin2: satir.AD,
          metin3: satir.REVIZYONTALEPEDEN,
          metin4: satir.REVIZYONTALEBI,
          metin5: satir.SACKALINLIGI,
          metin6: satir.SAYAC_KOD,
          metin7: satir.ONAY,
          metin8: satir.ID.toString(),
          queryKey: "RevizyonTalebiGuncelle"
        };
        await this.$http
          .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
          .then(response => {
            if (response.status == 200) {
              var satirlar = JSON.parse(response.data.data.dataJson);
              this.sendMail(satir);
              this.dataSource = new DataSource({
                store: new ArrayStore({
                  data: null,
                  key: "ID"
                })
              });
              notify("Revizyon Kaydedildi.", "success", 3000);
              this.$vs.loading.close();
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
    },
    async kodAdSourceCikis() {
      this.dataSource = new DataSource({
        store: new ArrayStore({
          data: null,
          key: "ID"
        })
      });

      var dataModel = {
        SAYAC_KOD: "",
        REVIZYONTALEPEDEN: this.oturumSahibi,
        REVIZYONTALEBI: "",
        KOD: this.kriterler.kodAdSource.KOD,
        AD: this.kriterler.kodAdSource.AD,
        SACKALINLIGI: this.kriterler.kodAdSource.SACKALINLIGI,
        REVIZYONONAYLAYAN: "",
        REVIZYONNO: "",
        ONAY: ""
      };

      this.dataSource
        .store()
        .insert(dataModel)
        .then(() => this.dataSource.reload());

      this.kriterler.kodAdSource = {};
      this.options = [];
    },
    onSearch(search, loading) {
      if (search.length >= 4) {
        loading(true);
        this.search(loading, search, this);
      }
    },
    search(loading, search, vm) {
      this.kriterler1 = {
        metin1: search,
        queryKey: "RevizyonTalepKodBilgileri"
      };
      this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then(res => {
          vm.options = JSON.parse(res.data.data.dataJson);

          loading(false);
        });
    },

    async sayac(kod) {
      var response = await this.$http.get("Sayac/Generate?count=1&name=" + kod);
      return response.data[0];
    },
    async revizyonlar() {
      this.evraklariGetir();
      this.revizyonPopup = true;
    },

    // Onayla Ve Red Fonksiyonları
    async onayla(data) {
      this.revizyonNo = "";
      this.kriterler1 = {
        metin1: data.KOD,
        queryKey: "RevizyonKoduTalepleriGetir"
      };
      await this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then(response => {
          if (response.status == 200) {
            var satirlar = JSON.parse(response.data.data.dataJson);

            this.revizyonDatalar = satirlar;
            this.revizyonGor = true;
            this.$vs.loading.close();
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
    async onaylaSend() {
      if (this.revizyonNo == "" || this.revizyonNo == null) {
        notify("Revizyon Numarası Boş Olamaz !", "error", 2000);
        return;
      }
      var satir = this.dataSource.store()._array[0];
      this.kriterler1 = {
        metin1: satir.ID.toString(),
        metin2: "O",
        metin3: this.revizyonNo,
        metin4: this.oturumSahibi,
        queryKey: "RevizyonTalebiOnayla"
      };
      await this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then(response => {
          if (response.status == 200) {
            var satirlar = JSON.parse(response.data.data.dataJson);
            this.dataSource = new DataSource({
              store: new ArrayStore({
                data: null,
                key: "ID"
              })
            });
            this.revizyonGor = false;
            notify(
              "Revizyon Talebi Başarılı Şekilde Onaylandı !",
              "success",
              2000
            );
            this.$vs.loading.close();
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
    async reddet() {
      this.redPopup = true;
    },
    async reddetSend() {
      var satir = this.dataSource.store()._array[0];
      this.kriterler1 = {
        metin1: satir.ID.toString(),
        metin2: "R",
        metin3: "",
        metin4: this.oturumSahibi,
        queryKey: "RevizyonTalebiOnayla"
      };
      await this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then(response => {
          if (response.status == 200) {
            var satirlar = JSON.parse(response.data.data.dataJson);
            this.dataSource = new DataSource({
              store: new ArrayStore({
                data: null,
                key: "ID"
              })
            });
            this.redPopup = false;
            notify(
              "Revizyon Talebi Başarılı Şekilde Reddedildi !",
              "success",
              2000
            );
            this.$vs.loading.close();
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
    // Mail Gönderme Çoklu
    async sendMail(sendMailData) {
      const reqItem = {
        To: "arge@alaskasogutma.com",
        IsBcc: false,
        Bcc: "",
        Tos: [], //mail adresleri
        Subject: sendMailData.ID + " 'Nolu Revizyon Talebi",
        Body:
          "Revizyon Sırası :" +
          sendMailData.ID +
          " olan " +
          "Bu ürün Koduna : " +
          sendMailData.KOD +
          " Revizyon Talebinde bulunuldu. Talep Eden Kişi: " +
          sendMailData.REVIZYONTALEPEDEN +
          " Revizyon Talebi Açıklaması: " +
          sendMailData.REVIZYONTALEBI,
        From: "",
        Attrs: []
      };
      await this.$http
        .post("TopluEmail/MailSend", reqItem)
        .then(response => {
          this.$vs.loading.close();
        })
        .catch(error => {
          this.$vs.loading.close();
          this.$vs.notify({
            title: "Hata",
            text: error.response.data,
            color: "danger",
            position: "top-center"
          });
        });
    },
    async evrakAc(data) {
      this.dataSource = new DataSource({
        store: new ArrayStore({
          data: null,
          key: "ID"
        })
      });

      var sayacKod = data.data.SAYAC_KOD;

      this.kriterler1 = {
        metin1: sayacKod,
        metin2: data.data.KOD,
        queryKey: "RevizyonTalebiEvrakGetir"
      };
      await this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then(response => {
          if (response.status == 200) {
            var satirlar = JSON.parse(response.data.data.dataJson);
            satirlar.forEach(or => {
              this.dataSource
                .store()
                .insert(or)
                .then(() => this.dataSource.reload());
            });
            this.revizyonPopup = false;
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

    async evraklariGetir() {
      this.kriterler1 = {
        queryKey: "RevizyonTalepEvrakTakip"
      };
      var response = await this.$http.post(
        "v1/Dynamic/GetQueryReplaceData",
        this.kriterler1
      );
      this.evraklar = JSON.parse(response.data.data.dataJson);
    },
    async kodGetir() {
      this.kriterler1 = {
        queryKey: "RevizyonTalepKodBilgileri"
      };
      var response = await this.$http.post(
        "v1/Dynamic/GetQueryReplaceData",
        this.kriterler1
      );
      var kodlar = JSON.parse(response.data.data.dataJson);
    },
    closePopup() {
      this.redPopup = false;
    }
  }
};
</script>

<style>
</style>