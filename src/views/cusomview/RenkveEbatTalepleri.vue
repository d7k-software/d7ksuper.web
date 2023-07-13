<template>
  <div>
    <div class="vx-row">
      <div class="vx-col w-full lg:w-10/12"></div>
      <div class="vx-col w-full lg:w-2/12">
        <vs-button
          color="success"
          icon="icon-print"
          icon-pack="feather"
          class="w-full"
          style="height: 100%; float: right !important"
          @click="listele()"
        >LİSTELE</vs-button>
      </div>
    </div>
    <div class="vx-row" style="margin-top:10px">
      <div class="vx-col w-full">
        <DxDataGrid
          :data-source="dataSource"
          height="650px"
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
        >
          <DxPager :allowed-page-sizes="pageSizes" :show-page-size-selector="true" />
          <DxPaging :page-size="50" />
          <DxColumnFixing :enabled="true" />
          <DxColumnChooser :enabled="true" />
          <DxGroupPanel :visible="true" />
          <DxHeaderFilter :visible="true" />
          <DxFilterRow :visible="true" />
          <DxFilterPanel :visible="true" />
          <DxGrouping :auto-expand-all="true" />
          <DxExport :enabled="true" :allow-export-selected-data="true" />
          <DxEditing
            :allow-updating="true"
            :allow-adding="false"
            :allow-deleting="false"
            mode="cell"
          />
          <DxSelection mode="single" :allowSelectAll="false" :width="40" />
          <DxColumn
            data-field="TARIH"
            caption="Tarih"
            data-type="date"
            format="dd/MM/yyyy"
            :width="120"
            :allow-editing="false"
          />
          <DxColumn data-field="EVRAKNO" caption="Evrak No" :width="120" :allow-editing="false" />
          <DxColumn data-field="OLUSTURAN" caption="Oluşturan" :width="140" :allow-editing="false" />

          <DxColumn data-field="CH_KODU_AD" caption="Cari" :width="140" :allow-editing="false" />
          <DxColumn
            data-field="URUN_ACIKLAMA"
            caption="Açıklama"
            :width="350"
            :allow-editing="false"
          />
          <DxColumn data-field="EN" caption="En" :width="80" :allow-editing="false" />
          <DxColumn data-field="BOY" caption="Boy" :width="80" :allow-editing="false" />

          <DxColumn cellTemplate="CTemplate" caption="C" :width="80" :allow-editing="false" />
          <template #CTemplate="{ data }">
            <div class="vx-row">
              <div class="vx-col w-full">
                <vx-tooltip text="Aktif" v-if="data.data.RENK_C == '1'">
                  <vs-button
                    color="success"
                    style="width:30px;margin-left:20px "
                    icon="icon-check"
                    radius
                    type="filled"
                    icon-pack="feather"
                    @click="satirUpdate(data.data,'RENK_C','0')"
                  ></vs-button>
                </vx-tooltip>
                <vx-tooltip text="Pasif" v-else>
                  <vs-button
                    color="dark"
                    style="width:30px;margin-left:20px "
                    icon="icon-x"
                    radius
                    type="filled"
                    icon-pack="feather"
                    @click="satirUpdate(data.data,'RENK_C','1')"
                  ></vs-button>
                </vx-tooltip>
              </div>
            </div>
          </template>
          <DxColumn cellTemplate="MTemplate" caption="M" :width="80" :allow-editing="false" />
          <template #MTemplate="{ data }">
            <div class="vx-row">
              <div class="vx-col w-full">
                <vx-tooltip text="Aktif" v-if="data.data.RENK_M == '1'">
                  <vs-button
                    color="success"
                    style="width:30px;margin-left:20px "
                    icon="icon-check"
                    radius
                    type="filled"
                    icon-pack="feather"
                    @click="satirUpdate(data.data,'RENK_M','0')"
                  ></vs-button>
                </vx-tooltip>
                <vx-tooltip text="Pasif" v-else>
                  <vs-button
                    color="dark"
                    style="width:30px;margin-left:20px "
                    icon="icon-x"
                    radius
                    type="filled"
                    icon-pack="feather"
                    @click="satirUpdate(data.data,'RENK_M','1')"
                  ></vs-button>
                </vx-tooltip>
              </div>
            </div>
          </template>
          <DxColumn cellTemplate="YTemplate" caption="Y" :width="80" :allow-editing="false" />
          <template #YTemplate="{ data }">
            <div class="vx-row">
              <div class="vx-col w-full">
                <vx-tooltip text="Aktif" v-if="data.data.RENK_Y == '1'">
                  <vs-button
                    color="success"
                    style="width:30px;margin-left:20px "
                    icon="icon-check"
                    radius
                    type="filled"
                    icon-pack="feather"
                    @click="satirUpdate(data.data,'RENK_Y','0')"
                  ></vs-button>
                </vx-tooltip>
                <vx-tooltip text="Pasif" v-else>
                  <vs-button
                    color="dark"
                    style="width:30px;margin-left:20px "
                    icon="icon-x"
                    radius
                    type="filled"
                    icon-pack="feather"
                    @click="satirUpdate(data.data,'RENK_Y','1')"
                  ></vs-button>
                </vx-tooltip>
              </div>
            </div>
          </template>
          <DxColumn cellTemplate="KTemplate" caption="K" :width="80" :allow-editing="false" />
          <template #KTemplate="{ data }">
            <div class="vx-row">
              <div class="vx-col w-full">
                <vx-tooltip text="Aktif" v-if="data.data.RENK_K == '1'">
                  <vs-button
                    color="success"
                    style="width:30px;margin-left:20px "
                    icon="icon-check"
                    radius
                    type="filled"
                    icon-pack="feather"
                    @click="satirUpdate(data.data,'RENK_K','0')"
                  ></vs-button>
                </vx-tooltip>
                <vx-tooltip text="Pasif" v-else>
                  <vs-button
                    color="dark"
                    style="width:30px;margin-left:20px "
                    icon="icon-x"
                    radius
                    type="filled"
                    icon-pack="feather"
                    @click="satirUpdate(data.data,'RENK_K','1')"
                  ></vs-button>
                </vx-tooltip>
              </div>
            </div>
          </template>

          <DxColumn
            data-field="RENK_DETAY"
            caption="Renk Detay"
            :width="120"
            :allow-editing="false"
          />
          <DxColumn data-field="GRAFIK_NOT" caption="Grafik Not" :allow-editing="false" />
          <DxColumn data-field="GRAFIK_IS_KIMDE_AD" caption="İş Kimde" :allow-editing="false" />
          <DxColumn data-field="NOTE" caption="Not" :width="350" :allow-editing="false" />

          <DxColumn data-field="STATU" caption="Durum" :width="350" :allow-editing="false" />
          <DxColumn
            :width="180"
            :fixed="true"
            caption="İşlemler"
            fixedPosition="right"
            cellTemplate="cariKartTemplate"
          ></DxColumn>

          <template #cariKartTemplate="{ data }">
            <div class="vx-row">
              <div class="vx-col w-full sm:w-1/3">
                <vx-tooltip text="Personel Seç">
                  <vs-button
                    v-if="yetkiBilgisi == 'var'"
                    color="warning"
                    icon="icon-user"
                    icon-pack="feather"
                    style="width:30px; "
                    @click="personelSec(data)"
                  ></vs-button>
                </vx-tooltip>
              </div>
              <div class="vx-col w-full sm:w-1/3">
                <vx-tooltip text="Grafik Seç">
                  <vs-button
                    color="success"
                    icon="icon-edit"
                    icon-pack="feather"
                    style="width:30px "
                    @click="grafikSec(data)"
                  ></vs-button>
                </vx-tooltip>
              </div>
              <div class="vx-col w-full sm:w-1/3">
                <vx-tooltip text="Gönder">
                  <vs-button
                    color="danger"
                    style="width:30px; "
                    icon="icon-send"
                    icon-pack="feather"
                    @click="()=>{
                      selectedRow=data.data;
                  evrakNo=data.data.EVRAKNO;
                  trnum=data.data.TRNUM;
                  popupUpdate=true;
                  }"
                  ></vs-button>
                </vx-tooltip>
              </div>
            </div>
          </template>
        </DxDataGrid>
      </div>
    </div>
    <vs-popup class="holamundo" title="Uyarı" height="auto" :active.sync="popupUpdate">
      <div class="text" style="margin: 5% !important">
        <p style="text-align: center !important">
          <b>Grafik Bilgilerini Göndermek İstediğinize Emin misiniz ?</b>
        </p>
      </div>

      <div class="vx-row" style="margin: 5% !important">
        <div class="vx-col sm:w-1/2 w-full">
          <vs-button color="success" type="border" class="w-full" @click="statuUpdate()">Evet</vs-button>
        </div>
        <div class="vx-col sm:w-1/2 w-full">
          <vs-button class="w-full" color="danger" type="border" @click="closePopup()">Hayır</vs-button>
        </div>
      </div>
    </vs-popup>
    <vs-popup class="holamundo" title="Uyarı" height="auto" :active.sync="popupSelect">
      <div class="text" style="margin: 5% !important">
        <p style="text-align: center !important">
          <b>Lütfen Personel Seçimi Yapınız..</b>
        </p>
      </div>

      <div class="vx-row" style="margin: 5% !important">
        <div class="vx-col w-full">
          <vs-select
            autocomplete
            class="selectExample"
            label="Personel Seç"
            v-model="selectedType"
            width="100%"
          >
            <vs-select-item
              :key="index"
              :value="item"
              :text="item.AD"
              v-for="(item, index) in personeller"
            />
          </vs-select>
        </div>
      </div>

      <div class="vx-row" style="margin: 5% !important">
        <div class="vx-col sm:w-1/2 w-full">
          <vs-button color="success" type="border" class="w-full" @click="personelUpdate()">Tamam</vs-button>
        </div>
        <div class="vx-col sm:w-1/2 w-full">
          <vs-button class="w-full" color="danger" type="border" @click="closePopup()">İptal</vs-button>
        </div>
      </div>
    </vs-popup>
    <vs-popup class="holamundo" title="Uyarı" height="auto" :active.sync="popupGrafik">
      <div class="text" style="margin: 5% !important">
        <p style="text-align: center !important">
          <b>Lütfen Bilgileri Doldurunuz..</b>
        </p>
      </div>

      <div class="vx-row" style="margin: 5% !important">
        <div class="vx-col w-full sm:w-1/2">
          <vs-input label="En" type="number" v-model="selectedRow.EN" class="w-full" />
        </div>

        <div class="vx-col w-full sm:w-1/2">
          <vs-input label="Boy" type="number" v-model="selectedRow.BOY" class="w-full" />
        </div>
      </div>
      <div class="vx-row" style="margin: 5% !important">
        <div class="vx-col w-full sm:w-1/2">
          <vs-textarea label="Renk Detay" v-model="selectedRow.RENK_DETAY" class="w-full" />
        </div>

        <div class="vx-col w-full sm:w-1/2">
          <vs-textarea label="Grafik Not" v-model="selectedRow.GRAFIK_NOT" class="w-full" />
        </div>
      </div>

      <div class="vx-row" style="margin: 5% !important">
        <div class="vx-col sm:w-1/2 w-full">
          <vs-button color="success" type="border" class="w-full" @click="ozellikUpdate()">Tamam</vs-button>
        </div>
        <div class="vx-col sm:w-1/2 w-full">
          <vs-button class="w-full" color="danger" type="border" @click="closePopup()">İptal</vs-button>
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
  DxSummary,
  DxSorting,
  DxRowDragging
} from "devextreme-vue/data-grid";
import moment from "moment";
import DataSource from "devextreme/data/data_source";
import ArrayStore from "devextreme/data/array_store";
import DxDateBox from "devextreme-vue/date-box";
import vSelect from "vue-select";
import notify from "devextreme/ui/notify";

export default {
  components: {
    vSelect,
    DxDateBox,
    DxRowDragging,
    DataSource,
    ArrayStore,
    moment,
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
    DxSorting,
    notify
  },
  data() {
    return {
      tabIndex: 0,
      pageSizes: [50, 100, 200, 500],
      dataSource: new DataSource({
        store: new ArrayStore({
          data: null,
          key: "ID"
        })
      }),
      evrakNo: "",
      yetkiBilgisi: "yok",
      trnum: "",
      popupUpdate: false,
      popupGrafik: false,
      popupSelect: false,
      selectedRow: "",
      personeller: [],
      selectedType: null,
      musteriler: [],
      secilenMusteri: "",
      bicakAd: "",
      req: {
        en: 0,
        boy: 0,
        yanadet: 0,
        yanaralik: 0,
        altadet: 0,
        altaralik: 0
      }
    };
  },
  mounted() {
    this.silmeYetkisi();
  },

  methods: {
    async listele() {
      this.getJobs();
      this.personelleriGetir();
    },
    async getJobs() {
      this.$vs.loading();
      this.dataSource = new DataSource({
        store: new ArrayStore({
          data: null,
          key: "ID"
        })
      });
      this.detaySource = [];
      this.kriterler1 = {
        queryKey: "GMFTM_RenkveEbatTalepleri"
      };
      await this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then(response => {
          if (response.status == 200) {
            this.$vs.notify({
              title: "Başarılı",
              text: "İşlem Başarılıdır.",
              color: "success",
              position: "top-center"
            });
            var satirlar = JSON.parse(response.data.data.dataJson);
            //console.log(satirlar);
            satirlar.forEach(or => {
              this.dataSource
                .store()
                .insert(or)
                .then(() => this.dataSource.reload());
            });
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
    async personelleriGetir() {
      this.personeller = [];
      this.kriterler1 = {
        queryKey: "GMFTM_PersonelListesi"
      };
      await this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then(response => {
          if (response.status == 200) {
            this.$vs.notify({
              title: "Başarılı",
              text: "İşlem Başarılıdır.",
              color: "success",
              position: "top-center"
            });
            var satirlar = JSON.parse(response.data.data.dataJson);

            this.personeller = satirlar;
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
    async statuUpdate() {
      this.$vs.loading();
      this.kriterler1 = {
        metin1: this.evrakNo,
        metin2: this.trnum,
        queryKey: "GMFTM_RenkveEbatTalepleri_StatuUpdate"
      };

      await this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then(response => {
          if (response.status == 200) {
            this.$vs.notify({
              color: "success",
              title: "Başarılı",
              text: "Güncelleme Başarılı Şekilde Tamamlandı"
            });
            this.popupUpdate = false;
            this.dataSource.store().remove(this.selectedRow.ID);
            this.dataSource.reload();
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
    async satirUpdate(data, tip, deger) {
      this.selectedRow = data;
      this.$vs.loading();
      this.kriterler1 = {
        metin1: this.selectedRow.EVRAKNO,
        metin2: this.selectedRow.TRNUM,
        metin3: tip,
        metin4: deger,
        queryKey: "GMFTM_TipDurumUpdate"
      };

      await this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then(response => {
          if (response.status == 200) {
            this.$vs.loading.close();
            this.$vs.notify({
              color: "success",
              title: "Başarılı",
              text: "Güncelleme Başarılı Şekilde Tamamlandı"
            });
            if (tip == "RENK_C") {
              this.selectedRow.RENK_C = deger;
            } else if (tip == "RENK_M") {
              this.selectedRow.RENK_M = deger;
            } else if (tip == "RENK_Y") {
              this.selectedRow.RENK_Y = deger;
            } else if (tip == "RENK_K") {
              this.selectedRow.RENK_K = deger;
            }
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
    async closePopup() {
      this.popupUpdate = false;
      this.popupSelect = false;

      this.popupGrafik = false;
    },
    async personelSec(data) {
      this.popupSelect = true;
      this.selectedRow = data.data;
      this.selectedType = null;
    },
    async grafikSec(data) {
      this.popupGrafik = true;
      this.selectedRow = data.data;
    },

    async personelUpdate() {
      if (this.selectedType == "" || this.selectedType == null) {
        this.$vs.dialog({
          color: "danger",
          title: "Hata",
          text: "Personel Seçimi Boş Olamaz!",
          acceptText: "Kapat",
          accept: null
        });
        return;
      }
      this.$vs.loading();

      this.kriterler1 = {
        metin1: this.selectedRow.EVRAKNO,
        metin2: this.selectedRow.TRNUM,
        metin3: this.selectedType.KOD,
        metin4: this.selectedType.AD,
        queryKey: "GMFTM_RenkveEbatTalepleri_PersonelUpdate"
      };

      await this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then(response => {
          if (response.status == 200) {
            this.$vs.loading.close();
            this.$vs.notify({
              color: "success",
              title: "Başarılı",
              text: "Güncelleme Başarılı Şekilde Tamamlandı"
            });
            this.selectedRow.GRAFIK_IS_KIMDE_AD = this.selectedType.AD;
            this.selectedRow.GRAFIK_IS_KIMDE = this.selectedType.KOD;
            this.popupSelect = false;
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
    async ozellikUpdate() {
      this.$vs.loading();

      var request = {
        queryKey: "GMFTM_RenkveEbatTalepleri_DataUpdate",
        args: [
          {
            key: "@KRITER1",
            value: this.selectedRow.EVRAKNO
          },
          {
            key: "@KRITER2",
            value: this.selectedRow.TRNUM
          },
          {
            key: "@KRITER3",
            value: this.selectedRow.EN.toString()
          },
          {
            key: "@KRITER4",
            value: this.selectedRow.BOY.toString()
          },
          {
            key: "@KRITER5",
            value: this.selectedRow.RENK_DETAY
          },
          {
            key: "@GRAFIK",
            value: this.selectedRow.GRAFIK_NOT
          }
        ]
      };
      this.$http
        .post("v1/Dynamic/GetAllWithParams", request)
        .then(async response => {
          this.$vs.loading.close();
          if (response.status == 200) {
            this.$vs.notify({
              color: "success",
              title: "Başarılı",
              text: "Güncelleme Başarılı Şekilde Tamamlandı"
            });
            this.popupGrafik = false;
          }
        })
        .catch(error => {
          this.$vs.notify({
            title: "Hata",
            text: error.response.data,
            color: "danger",
            position: "top-center"
          });
          this.$vs.loading.close();
        });
    },
    async silmeYetkisi() {
      var userData = JSON.parse(localStorage.getItem("UserData"));
      var customerIdCode = userData.companies[0].customerId;

      this.$http
        .get("v1/User/GetComponentSettings?Id=" + customerIdCode)
        .then(cevapYetkisi => {
          var yetkiKontrol = cevapYetkisi.data.data;
          var yetkili = yetkiKontrol.filter(
            x => x.key == "PersonelSecmeYetkisi"
          );
          var yetkililer = yetkili[0].value.split("|");
          var say = yetkililer.filter(s => s == userData.email);
          if (say.length > 0) {
            this.yetkiBilgisi = "var";
          }
        });

      return;
    }
  }
};
</script>