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
          @click="getJobs()"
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
          <DxColumn data-field="EVRAKNO" caption="Evrak No" :width="120" :allow-editing="false" />
          <DxColumn data-field="OLUSTURAN" caption="Oluşturan" :width="140" :allow-editing="false" />

          <DxColumn data-field="CH_KODU_AD" caption="Cari" :allow-editing="false" />
          <DxColumn data-field="URUN_ACIKLAMA" caption="Açıklama" :allow-editing="false" />
          <DxColumn data-field="EN" caption="En" :width="80" :allow-editing="false" />
          <DxColumn data-field="BOY" caption="Boy" :width="80" :allow-editing="false" />
          <DxColumn data-field="NOTE" caption="Note" :allow-editing="false" />
          <DxColumn
            data-field="TARIH"
            caption="Tarih"
            data-type="date"
            format="dd/MM/yyyy"
            :width="120"
            :allow-editing="false"
          />
          <DxColumn data-field="STATU" caption="Durum" :width="350" :allow-editing="false" />
          <DxColumn
            :width="280"
            :fixed="true"
            caption="İşlemler"
            fixedPosition="right"
            cellTemplate="cariKartTemplate"
          ></DxColumn>

          <template #cariKartTemplate="{ data }">
            <div class="vx-row">
              <div class="vx-col sm:w-1/2 w-full">
                <vs-button
                  :disabled="data.data.STATU!='06/10 - Grafik Çizimi Bek.'"
                  color="success"
                  style="padding: 0.2rem 1rem !important;width: 120px;"
                  @click="()=>{
                  evrakNo=data.data.EVRAKNO;
                  trnum=data.data.TRNUM;
                  popupUpdate=true;
                  }"
                >Tamamlandı</vs-button>
              </div>
              <div class="vx-col sm:w-1/2 w-full">
                <vs-button
                  :disabled="data.data.BICAK_DURUM!=2"
                  color="warning"
                  style="padding: 0.2rem 1rem !important;width: 120px;"
                  @click="bicakSec(data)"
                >Bıçak Seç</vs-button>
              </div>
            </div>
          </template>
        </DxDataGrid>
      </div>
    </div>
    <vs-popup class="holamundo" title="Uyarı" height="auto" :active.sync="popupUpdate">
      <div class="text" style="margin: 5% !important">
        <p style="text-align: center !important">
          <b>Grafik Çizimi Durumunu Tamamlandı Olarak Değiştirmek İstediğinize Emin misiniz ?</b>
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
          <b>Lütfen Bıçak Seçimi ve Tedarikçi Seçimi Yapınız..</b>
        </p>
      </div>

      <div class="vx-row" style="margin: 5% !important">
        <div class="vx-col w-full sm:w-1/2">
          <vs-select
            autocomplete
            class="selectExample"
            label="Bıçak Tipi"
            v-model="selectedType"
            width="100%"
          >
            <vs-select-item
              :key="index"
              :value="item.KOD"
              :text="item.AD"
              v-for="(item, index) in bicaklar"
            />
          </vs-select>
        </div>

        <div class="vx-col w-full sm:w-1/2">
          <vs-input label="Ürün Adı" v-model="bicakAd" class="w-full" />
        </div>
      </div>
      <div class="vx-row" style="margin: 5% !important">
        <div class="vx-col w-full sm:w-1/6">
          <vs-input label="En" type="number" v-model="req.en" class="w-full" />
        </div>

        <div class="vx-col w-full sm:w-1/6">
          <vs-input label="Boy" type="number" v-model="req.boy" class="w-full" />
        </div>
        <div class="vx-col w-full sm:w-1/6">
          <vs-input label="Yan Yana Adet" type="number" v-model="req.yanadet" class="w-full" />
        </div>
        <div class="vx-col w-full sm:w-1/6">
          <vs-input label="Yan Yana Aralık" type="number" v-model="req.yanaralik" class="w-full" />
        </div>
        <div class="vx-col w-full sm:w-1/6">
          <vs-input label="Alt Alta Aralık" type="number" v-model="req.altaralik" class="w-full" />
        </div>
        <div class="vx-col w-full sm:w-1/6">
          <vs-input label="Alt Alta Adet" type="number" v-model="req.altadet" class="w-full" />
        </div>
      </div>

      <div class="vx-row" style="margin: 5% !important">
        <div class="vx-col w-full">
          <span>Tedarikçi Seçiniz</span>
          <v-select
            @input="musteriSecimCikis"
            :filterable="false"
            :options="musteriler"
            v-model="secilenMusteri"
            style="width: 100% !important"
            :getOptionLabel="(musteriler) => musteriler.AD"
            @search="musterionSearch"
          >
            <template slot="no-options">Müşteri ara..</template>
            <template slot="option" slot-scope="option">
              <div class="d-center">{{ option["AD"] }}</div>
            </template>
            <template slot="selected-option" slot-scope="option">
              <div class="selected d-center">{{ option["AD"] }}</div>
            </template>
          </v-select>
        </div>
      </div>
      <div class="vx-row" style="margin: 5% !important">
        <div class="vx-col sm:w-1/2 w-full">
          <vs-button color="success" type="border" class="w-full" @click="bicakUpdate()">Tamam</vs-button>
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
          data: null
        })
      }),
      evrakNo: "",
      trnum: "",
      popupUpdate: false,
      popupSelect: false,
      selectedRow: "",
      bicaklar: [],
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
    this.getJobs();
    this.tipleriGetir();
  },

  methods: {
    async getJobs() {
      this.dataSource = new DataSource({
        store: new ArrayStore({
          data: null
        })
      });
      this.detaySource = [];
      this.kriterler1 = {
        queryKey: "GrafikMatbaaFiyatTeklifModuluEvrakListele"
      };
      await this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then(response => {
          this.$vs.loading.close();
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
    async tipleriGetir() {
      this.bicaklar = [];
      this.kriterler1 = {
        queryKey: "GrafikMatbaaFiyatTeklifModuluBicakTipi"
      };
      await this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then(response => {
          this.$vs.loading.close();
          if (response.status == 200) {
            this.$vs.notify({
              title: "Başarılı",
              text: "İşlem Başarılıdır.",
              color: "success",
              position: "top-center"
            });
            var satirlar = JSON.parse(response.data.data.dataJson);

            this.bicaklar = satirlar;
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
      this.kriterler1 = {
        metin1: this.evrakNo,
        metin2: this.trnum,
        queryKey: "GrafikMatbaaFiyatTeklifModuluStatuUpdate"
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
            this.getJobs();
            this.popupUpdate = false;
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
    },
    async bicakSec(data) {
      this.popupSelect = true;
      this.selectedRow = data.data;
      this.selectedType = null;
      this.secilenMusteri = null;
      this.bicakAd = "";
      this.req.altadet = 0;
      this.req.altaralik = 0;
      this.req.boy = 0;
      this.req.en = 0;
      this.req.yanadet = 0;
      this.req.yanaralik = 0;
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
        queryKey: "GrafikMatbaaFiyatTeklifModuluBicakTedarikciSecim"
      };
      this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then(res => {
          vm.musteriler = JSON.parse(res.data.data.dataJson);

          loading(false);
        });
    },
    async musteriSecimCikis() {
      this.secilenMusteri;
    },
    async bicakUpdate() {
      if (this.bicakAd == "" || this.bicakAd == null) {
        this.$vs.dialog({
          color: "danger",
          title: "Hata",
          text: "Ürün Adı Boş Olamaz!",
          acceptText: "Kapat",
          accept: null
        });
        return;
      }
      if (this.selectedType == "" || this.selectedType == null) {
        this.$vs.dialog({
          color: "danger",
          title: "Hata",
          text: "Bıçak Tipi Boş Olamaz!",
          acceptText: "Kapat",
          accept: null
        });
        return;
      }
      if (this.secilenMusteri == "" || this.secilenMusteri == null) {
        this.$vs.dialog({
          color: "danger",
          title: "Hata",
          text: "Tedarikçi Boş Olamaz!",
          acceptText: "Kapat",
          accept: null
        });
        return;
      }

      this.$vs.loading();
      var jsonmodel = {
        TEDARIKCIKOD: this.secilenMusteri.KOD,
        BICAKTIP: this.selectedType,
        EVRAKNO: this.selectedRow.EVRAKNO,
        URUNAD: this.bicakAd,
        TRNUM: this.selectedRow.TRNUM,
        EN: this.req.en == "" ? 0 : this.req.en,
        BOY: this.req.boy == "" ? 0 : this.req.boy,
        YANYANAADET: this.req.yanadet == "" ? 0 : this.req.yanadet,
        YANYANAARALIK: this.req.yanaralik == "" ? 0 : this.req.yanaralik,
        ALTALTAARALIK: this.req.altaralik == "" ? 0 : this.req.altaralik,
        ALTALTAADET: this.req.altadet == "" ? 0 : this.req.altadet
      };
      this.$vs.loading();
      try {
        var request = {
          FunctionName: "BicakStokKartOlustur",
          MacroName: "D7KSUP010",
          JsonParams: JSON.stringify(jsonmodel)
        };
        await this.$http
          .post("Com/MacroRunnerWithAuth", request)
          .then(response => {
            if (response.data.succeeded == false) {
              this.$vs.dialog({
                color: "danger",
                title: "Hata",
                text: response.data.message,
                acceptText: "Kapat",
                accept: null
              });
              this.$vs.loading.close();
              return;
            }
            this.getJobs();
            this.closePopup();
            this.$vs.notify({
              title: "Başarılı",
              text: "İşlem Başarılı.",
              color: "success",
              position: "top-center"
            });
            this.$vs.loading.close();
          });
      } catch {
        this.$vs.loading.close();
        this.$vs.dialog({
          color: "danger",
          title: "Hata",
          text: "bir sorun oluştu lütfen tekrar deneyin.!",
          acceptText: "Kapat",
          accept: null
        });
      }
    }
  }
};
</script>