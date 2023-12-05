<template>
  <div>
    <div class="vx-row w-full">
      <div class="vx-col w-full lg:w-2/12" style="float: right"></div>
      <div class="vx-col w-full lg:w-8/12" style="float: right"></div>
      <div class="vx-col w-full lg:w-2/12">
        <vs-button
          color="warning"
          class="w-full"
          style="float: right !important"
          @click="revizyonlar()"
        >Onaylı Revizyonlar</vs-button>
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
            :allow-updating="false"
            :allow-adding="false"
            mode="cell"
            :allow-deleting="false"
            :use-icons="true"
          />
          <DxGroupPanel :visible="true" />
          <DxGrouping :auto-expand-all="false" />
          <DxColumn data-field="ID" caption="Revizyon Sırası" :allow-editing="false" />
          <DxColumn
            :width="160"
            data-field="SAYAC_KOD"
            caption="Revizyon Takip Kod"
            :allow-editing="false"
          />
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

          <DxColumn :width="120" data-field="KOD" caption="Kod" />
          <DxColumn data-field="AD" caption="Ad" />
          <DxColumn data-field="SACKALINLIGI" caption="Saç Kalınlığı" />

          <DxColumn :width="130" caption="Revizyon Durumu" cellTemplate="revizyonTemplate"></DxColumn>

          <template #revizyonTemplate="{ data }">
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
              <vx-tooltip text="ONAYLA" v-if="data.data.REVIZYON == 'B'||data.data.REVIZYON=='R'">
                <vs-button
                  style="margin-left: 25px"
                  radius
                  color="dark"
                  type="filled"
                  icon-pack="feather"
                  icon="icon-check"
                  @click="revizyonOnayla(data.data)"
                ></vs-button>
              </vx-tooltip>
              <vx-tooltip text="REDDET" v-if="data.data.REVIZYON == 'O'">
                <vs-button
                  style="margin-left: 25px"
                  radius
                  color="success"
                  type="filled"
                  icon-pack="feather"
                  icon="icon-check"
                  @click="revizyonReddet(data.data)"
                ></vs-button>
              </vx-tooltip>
              <vx-tooltip text="ONAYLA" v-if="data.data.REVIZYON == ''||data.data.REVIZYON==null">
                <vs-button
                  style="margin-left:25px"
                  radius
                  color="dark"
                  type="filled"
                  icon-pack="feather"
                  icon="icon-check"
                  @click="revizyonOnayla(data.data)"
                ></vs-button>
              </vx-tooltip>
            </div>
          </template>

          <DxColumn :width="130" caption="Teknik Resim Durumu" cellTemplate="resimTemplate"></DxColumn>

          <template #resimTemplate="{ data }">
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
              <vx-tooltip
                text="ONAYLA"
                v-if="data.data.TEKNIKRESIM == 'B'||data.data.TEKNIKRESIM=='R'"
              >
                <vs-button
                  style="margin-left: 25px"
                  radius
                  color="dark"
                  type="filled"
                  icon-pack="feather"
                  icon="icon-check"
                  @click="resimOnayla(data.data)"
                ></vs-button>
              </vx-tooltip>
              <vx-tooltip text="REDDET" v-if="data.data.TEKNIKRESIM == 'O'">
                <vs-button
                  style="margin-left: 25px"
                  radius
                  color="success"
                  type="filled"
                  icon-pack="feather"
                  icon="icon-check"
                  @click="resimReddet(data.data)"
                ></vs-button>
              </vx-tooltip>
              <vx-tooltip
                text="ONAYLA"
                v-if="data.data.TEKNIKRESIM == ''||data.data.TEKNIKRESIM==null"
              >
                <vs-button
                  style="margin-left:25px"
                  radius
                  color="dark"
                  type="filled"
                  icon-pack="feather"
                  icon="icon-check"
                  @click="resimOnayla(data.data)"
                ></vs-button>
              </vx-tooltip>
            </div>
          </template>

          <DxColumn :width="130" caption="Metalix Durumu" cellTemplate="metalixTemplate"></DxColumn>

          <template #metalixTemplate="{ data }">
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
              <vx-tooltip text="ONAYLA" v-if="data.data.METALIX == 'B'||data.data.METALIX=='R'">
                <vs-button
                  style="margin-left: 25px"
                  radius
                  color="dark"
                  type="filled"
                  icon-pack="feather"
                  icon="icon-check"
                  @click="metalixOnayla(data.data)"
                ></vs-button>
              </vx-tooltip>
              <vx-tooltip text="REDDET" v-if="data.data.METALIX == 'O'">
                <vs-button
                  style="margin-left: 25px"
                  radius
                  color="success"
                  type="filled"
                  icon-pack="feather"
                  icon="icon-check"
                  @click="metalixReddet(data.data)"
                ></vs-button>
              </vx-tooltip>
              <vx-tooltip text="ONAYLA" v-if="data.data.METALIX == ''||data.data.METALIX==null">
                <vs-button
                  style="margin-left:25px"
                  radius
                  color="dark"
                  type="filled"
                  icon-pack="feather"
                  icon="icon-check"
                  @click="metalixOnayla(data.data)"
                ></vs-button>
              </vx-tooltip>
            </div>
          </template>

          <DxColumn
            :width="65"
            :fixed="true"
            fixedPosition="right"
            cellTemplate="mailtemplate"
            caption="MAİL"
          ></DxColumn>

          <template #mailtemplate="{ data }">
            <div class="row">
              <div class="vx-col w-full lg:w-1/12"></div>
              <div class="vx-col w-full lg:w-10/12">
                <vx-tooltip
                  text="Email Gönder"
                  v-if="data.data.REVIZYON=='O'&&data.data.TEKNIKRESIM=='O'&&data.data.METALIX=='O'"
                >
                  <vs-button
                    size="large"
                    @click="mailGonder(data)"
                    icon-pack="feather"
                    icon="icon-mail"
                    color="primary"
                  ></vs-button>
                </vx-tooltip>
                <vx-tooltip text="Email Gönder" v-else>
                  <vs-button
                    size="large"
                    icon-pack="feather"
                    icon="icon-mail"
                    color="primary"
                    disabled
                  ></vs-button>
                </vx-tooltip>
              </div>
              <div class="vx-col w-full lg:w-1/12"></div>
            </div>
          </template>
        </DxDataGrid>
      </div>
    </div>
    <vs-popup
      class="holamundo"
      title="Evrak Seç"
      height="auto"
      :active.sync="revizyonPopup"
      style="z-index: 10 !important"
    >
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
        <DxExport :enabled="true" :allow-export-selected-data="true" />
        <DxColumn
          :width="150"
          data-field="SAYAC_KOD"
          caption="Revizyon Takip Kod"
          :allow-editing="false"
          :visible="true"
        />
        <DxColumn
          :width="120"
          data-field="KOD"
          caption="Ürün Kodu"
          :allow-editing="false"
          :visible="true"
        />
        <DxColumn
          :width="240"
          data-field="AD"
          caption="Ürün Adı"
          :allow-editing="false"
          :visible="true"
        />
        <DxColumn
          data-field="REVIZYONTALEPEDEN"
          caption="Talep Eden"
          :allow-editing="false"
          :visible="true"
        />
        <DxColumn :width="120" data-field="DURUM" caption="Durum"></DxColumn>

        <DxColumn
          data-field="TARIH"
          caption="Tarih"
          data-type="date"
          format="dd/MM/yyyy"
          :width="120"
          :allow-editing="false"
          :visible="true"
        />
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
    ArrayStore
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
      revizyonPopup: false,
      evraklar: null,
      oturumSahibi: ""
    };
  },
  created() {
    var uData = JSON.parse(localStorage.getItem("UserData"));
    this.oturumSahibi = uData.email;
    // this.kodGetir();
  },

  methods: {
    async mailGonder(data) {
      var sendMailData = data.data;
      const reqItem = {
        To: "arge@alaskasogutma.com",
        IsBcc: false,
        Bcc: "",
        Tos: [], //mail adresleri
        Subject: sendMailData.ID + " 'Revizyon işlemi tamamlanmıştır",
        Body:
          "Sayın ilgililer : " +
          sendMailData.ID +
          " Sıralı Revizyonda. " +
          "Parça Kodu: " +
          sendMailData.KOD +
          " Parça Adı : " +
          sendMailData.AD +
          " parçanın revizyon işlemi tamamlanmıştır. Parça üretime alınabilir.",

        From: "",
        Attrs: []
      };
      await this.$http
        .post("TopluEmail/MailSend", reqItem)
        .then(response => {
          this.$vs.loading.close();
          this.$vs.dialog({
            color: "danger",
            title: "Bildirim",
            text: response.data,
            acceptText: "Kapat",
            accept: null
          });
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
    // Metalix Onay İşlemleri
    async metalixOnayla(data) {
      this.$vs.loading();
      var satir = data;
      this.kriterler1 = {
        metin1: satir.ID.toString(),
        metin2: this.oturumSahibi,
        metin3: "O",
        queryKey: "RevizyonTalebiRevizyonMetalixGuncelle"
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

            notify("Metalix Başarılı Şekilde Onaylandı !", "success", 2000);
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
    async metalixReddet(data) {
      this.$vs.loading();
      var satir = data;
      this.kriterler1 = {
        metin1: satir.ID.toString(),
        metin2: this.oturumSahibi,
        metin3: "R",
        queryKey: "RevizyonTalebiRevizyonMetalixGuncelle"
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

            notify("Metalix Başarılı Şekilde Reddedildi !", "success", 2000);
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
    // Teknik Resim Onay İşlemleri
    async resimOnayla(data) {
      this.$vs.loading();
      var satir = data;
      this.kriterler1 = {
        metin1: satir.ID.toString(),
        metin2: this.oturumSahibi,
        metin3: "O",
        queryKey: "RevizyonTalebiRevizyonResimGuncelle"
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

            notify(
              "Teknik Resim Başarılı Şekilde Onaylandı !",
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
    async resimReddet(data) {
      this.$vs.loading();
      var satir = data;
      this.kriterler1 = {
        metin1: satir.ID.toString(),
        metin2: this.oturumSahibi,
        metin3: "R",
        queryKey: "RevizyonTalebiRevizyonResimGuncelle"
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

            notify(
              "Teknik Resim Başarılı Şekilde Reddedildi !",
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
    // Revizyon Onay İşlemleri
    async revizyonOnayla(data) {
      this.$vs.loading();
      var satir = data;
      this.kriterler1 = {
        metin1: satir.ID.toString(),
        metin2: this.oturumSahibi,
        metin3: "O",
        queryKey: "RevizyonTalebiRevizyonDurumuGuncelle"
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

            notify("Revizyon Başarılı Şekilde Yapıldı !", "success", 2000);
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
    async revizyonReddet(data) {
      this.$vs.loading();
      var satir = data;
      this.kriterler1 = {
        metin1: satir.ID.toString(),
        metin2: this.oturumSahibi,
        metin3: "R",
        queryKey: "RevizyonTalebiRevizyonDurumuGuncelle"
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

            notify("Revizyon Başarılı Şekilde Reddedildi !", "success", 2000);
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
            console.log(satirlar);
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
    async revizyonlar() {
      this.evraklariGetir();
      this.revizyonPopup = true;
    },

    async evraklariGetir() {
      this.kriterler1 = {
        queryKey: "RevizyonTalepOnayliEvrakTakip"
      };
      var response = await this.$http.post(
        "v1/Dynamic/GetQueryReplaceData",
        this.kriterler1
      );

      var satirlar = JSON.parse(response.data.data.dataJson);
      for (let i = 0; i < satirlar.length; i++) {
        if (
          satirlar[i].REVIZYON == "O" &&
          satirlar[i].TEKNIKRESIM == "O" &&
          satirlar[i].METALIX == "O"
        ) {
          satirlar[i].DURUM = "Tamamlandı";
        } else {
          satirlar[i].DURUM = "Devam Ediyor";
        }
      }

      this.evraklar = satirlar;
    }
  }
};
</script>

<style>
</style>