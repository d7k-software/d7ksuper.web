<template>
  <div class="hello">
    <div class="vx-row w-full">
      <div class="vx-col w-full lg:w-5/12">
        <h4 style="margin-top:30px">
          <b style="color:red !important">ÖNEMLİ:</b> Bu alanda Farklı Operasyonlara Aynı Anda Bildirim Yapamazsınız..!
        </h4>
      </div>
      <div class="vx-col w-full lg:w-2/12" style="float: right; margin-top: 19px">
        <!-- <vs-button class="w-full" @click="depolariGetir()">Depoları Yenile</vs-button> -->
      </div>
      <div class="vx-col w-full lg:w-3/12">
        <vs-select
          autocomplete
          class="selectExample"
          label="Depolar"
          v-model="selectedDepo"
          width="100%"
          @change="isemriGetir()"
        >
          <vs-select-item
            :key="index"
            :value="item"
            :text="item.DEPO + ' - ' + item.AD"
            v-for="(item, index) in depolar"
          />
        </vs-select>
      </div>
      <div class="vx-col w-full lg:w-1/12" style="float: right; margin-top: 19px">
        <vs-button class="w-full" @click="listele()">LİSTELE</vs-button>
      </div>
      <div class="vx-col w-full lg:w-1/12" style="float: right; margin-top: 19px">
        <vs-button class="w-full" color="success" @click="kaydet()">KAYDET</vs-button>
      </div>
    </div>
    <div class="vx-row w-full" style="margin-top: 10px">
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
          @row-updated="fireSatirKontrol"
        >
          <DxPaging :enabled="true" />

          <DxPager
            :show-page-size-selector="true"
            :allowed-page-sizes="pageSizes"
            :show-info="true"
          />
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
            :allow-editing="true"
            mode="cell"
          />
          <DxColumn data-field="KOD" caption="Stok Kod" :allow-editing="false" />
          <DxColumn data-field="AD" caption="Stok Ad" :allow-editing="false" />
          <DxColumn data-field="SERINO" caption="Seri No" :allow-editing="false" />

          <DxColumn data-field="LOTNUMBER" caption="Lot No" :allow-editing="false" />

          <DxColumn
            data-field="VRI_VR_R3"
            :group-index="0"
            caption="Tezgah Operasyon"
            :allow-editing="false"
          />

          <DxColumn
            data-field="SF_MIKTAR"
            caption="Stok Miktar"
            format="#,##0.###"
            data-type="number"
            :allow-editing="false"
          />
          <DxColumn
            data-field="FIREMIKTAR"
            caption="Fire Miktarı"
            format="#,##0.###"
            data-type="number"
            :allow-editing="true"
            cssClass="ColumnsAutomatic"
          />
          <DxColumn data-field="SF_UNIT" caption="Birim" :allow-editing="false" />
        </DxDataGrid>
      </div>
    </div>
    <vs-popup class="holamundo" title="Uyarı" height="auto" :active.sync="popupDetail">
      <div class="vx-row w-full">
        <div class="vx-col w-full">
          <vs-select
            autocomplete
            class="selectExample"
            label="İş Emri Seçimi"
            v-model="selectedJob"
            width="100%"
            @change="selectJobItem()"
          >
            <vs-select-item
              :key="index"
              :value="item.ISEMRI_NO"
              :text="item.ISEMRI_NO + ' / '+item.ANA_URUN_KODU+ ' - '+item.ANA_URUN_ACIK+ ' - '+item.UE_PLN_MIKTAR+ ' - '+item.BIRIM"
              v-for="(item, index) in jobs"
            />
          </vs-select>
        </div>
      </div>
      <div class="vx-row w-full">
        <div class="vx-col w-full">
          <vs-select
            autocomplete
            class="selectExample"
            label="Fire Sebebi Seçimi"
            v-model="selectedFire"
            width="100%"
          >
            <vs-select-item
              :key="index"
              :value="item.KOD"
              :text="item.KOD + ' - '+item.AD"
              v-for="(item, index) in fireSebepleri"
            />
          </vs-select>
        </div>
      </div>
      <div class="vx-row w-full" style="margin-top:15px">
        <div class="vx-col w-full lg:w-3/12"></div>
        <div class="vx-col w-full lg:w-6/12">
          <vs-textarea
            label="Açıklama"
            class="vs-textarea"
            style="width: %100; color: black"
            v-model="aciklama"
          ></vs-textarea>
        </div>
        <div class="vx-col w-full lg:w-3/12"></div>
      </div>
      <div class="vx-row w-full">
        <div class="vx-col w-full lg:w-3/12"></div>
        <div class="vx-col w-full lg:w-6/12"></div>
        <div class="vx-col w-full lg:w-3/12">
          <vs-button class="w-full" color="success" @click="sendData()">GÖNDER</vs-button>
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
  DxGroupItem
} from "devextreme-vue/data-grid";
import moment from "moment";
import notify from "devextreme/ui/notify";
import { BTabs, BTab } from "bootstrap-vue";
import DxButton from "devextreme-vue/button";
import DxCheckBox from "devextreme-vue/check-box";
import { DxItem } from "devextreme-vue/form";
import DataSource from "devextreme/data/data_source";
import ArrayStore from "devextreme/data/array_store";
import DatePicker from "vue2-datepicker";
import DxDateBox from "devextreme-vue/date-box";
import { DxPopup } from "devextreme-vue/popup";
import { DxScrollView } from "devextreme-vue/scroll-view";
import * as lang from "vuejs-datepicker/src/locale";

export default {
  components: {
    DxGroupItem,
    BTabs,
    BTab,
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
    DxPopup,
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
    ArrayStore,
    DataSource,
    DxItem,
    DxButton,
    notify,
    moment,
    DxCheckBox,
    DxScrollView,
    DxDateBox,
    DxSummary,
    DxTotalItem,
    DatePicker
  },
  data() {
    return {
      filterBuilderPopupPosition: {
        of: window,
        at: "top",
        my: "top",
        offset: { y: 10 }
      },
      pageSizes: [50, 100, 200, 500],
      dataSource: new DataSource({
        store: new ArrayStore({
          data: null,
          key: "ID"
        })
      }),

      languages: lang,
      barcodeCode: "",
      depolar: [],
      jobs: [],
      fireSebepleri: [],
      selectedFire: "",
      selectedJob: "",
      selectedItem: "",
      selectedDepo: "",
      aciklama: "",
      popupDetail: false,
      selectedRows: []
    };
  },
  mounted() {
    this.depolariGetir();
    this.fireSebepleriGetir();
  },

  methods: {
    async selectJobItem() {
      var satirlar = this.jobs;
      for (var i = 0; i < satirlar.length; i++) {
        if (satirlar[i].ISEMRI_NO == this.selectedJob) {
          this.selectedItem = satirlar[i];
        }
      }
    },
    async sendData() {
      if (this.selectedJob == "" || this.selectedJob == null) {
        notify("İş Emri Seçimi Boş Olamaz..", "error", 1000);
        return;
      }
      if (this.selectedFire == "" || this.selectedFire == null) {
        notify("Fire Seçimi Boş Olamaz..", "error", 1000);
        return;
      }
      if (this.aciklama == "" || this.aciklama == null) {
        notify("Açıklama Boş Olamaz..", "error", 1000);
        return;
      }

      var satirdata = this.selectedRows;
      const req = [];
      for (let i = 0; i < satirdata.length; i++) {
        const or = satirdata[i];
        const reqItem = {
          AD: or.AD,
          KOD: or.KOD,
          STOKMIKTAR: or.SF_MIKTAR,
          STOKMIKTARBIRIM: or.SF_UNIT,
          FIRE_MIKTAR: or.FIREMIKTAR.toFixed(3),
          FOKOD: or.FOKOD,
          LOTNUMBER: or.LOTNUMBER,
          SERINO: or.SERINO,
          VRI_RECETE: or.VRI_RECETE,
          VRI_VR_C: or.VRI_VR_C,
          VRI_VR_R1: or.VRI_VR_R1,
          VRI_VR_R2: or.VRI_VR_R2,
          VRI_VR_R3: or.VRI_VR_R3,
          VRI_NUM1: or.VRI_NUM1,
          VRI_NUM2: or.VRI_NUM2,
          LOCATION1: or.L1,
          LOCATION2: or.L2,
          LOCATION3: or.L3,
          LOCATION4: or.L4,
          AMBCODE: or.AMBCODE,
          SEBEP: this.selectedFire,
          ACIKLAMA: this.aciklama
        };
        req.push(reqItem);
      }
      var jsonmodel = {
        fireler: req,
        UE_NO: this.selectedItem.UE_NO,
        IS_ISTASYONU: this.selectedItem.IS_ISTASYONU,
        ISEMRI_NO: this.selectedItem.ISEMRI_NO,
        ISEMRI_REFNO: this.selectedItem.ISEMRI_REFNO
      };

      this.$vs.loading();
      try {
        var request = {
          FunctionName: "d7kRun",
          MacroName: "D7KSUP007",
          JsonParams: JSON.stringify(jsonmodel),
          MacroKey: "OperasyonFireFisiOlustur"
        };

        await this.$http
          .post("Com/RunMacroWithAuth", request)
          .then(async response => {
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
            this.popupDetail = false;
            await this.listele();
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
    },
    kaydet() {
      var satirlar = this.dataSource.store()._array;
      for (var i = 0; i < satirlar.length; i++) {
        if (satirlar[i].FIREMIKTAR > 0) {
          this.selectedRows.push(satirlar[i]);
        }
      }
      if (this.selectedRows.length > 0) {
        this.popupDetail = true;
        this.selectedJob = "";
        this.aciklama = "";
        this.selectedFire = "";
      } else {
        notify("Fire Bildirimi Yapılacak Satır Bulunamadı..", "error", 1000);
        return;
      }
    },
    async fireSatirKontrol(e) {
      var satir = e.data;
      if (satir.SF_MIKTAR < satir.FIREMIKTAR) {
        notify(
          "Stok Miktarından Büyük Olamaz, Yetersiz Stok Miktarı",
          "error",
          1200
        );
        satir.FIREMIKTAR = 0;
        return;
      }
      if (0 > satir.FIREMIKTAR) {
        notify("Fire Miktarı 0 dan küçük Olamaz", "error", 1200);
        satir.FIREMIKTAR = 0;
        return;
      }
    },
    closePopup() {
      this.popupDetail = false;
    },
    async listele() {
      if (this.selectedDepo == null || this.selectedDepo == "") {
        notify("Depo Seçim Boş Olamaz", "error", 1000);
        return;
      }
      this.$vs.loading();
      this.dataSource = new DataSource({
        store: new ArrayStore({
          data: null,
          key: "ID"
        })
      });

      this.kriterler1 = {
        metin1: this.selectedDepo.DEPO,
        metin2: this.selectedDepo.AD,
        queryKey: "OperasyonFireBildirimStokGetir"
      };
      await this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then(response => {
          this.$vs.loading.close();
          if (response.status == 200) {
            this.$vs.notify({
              title: "Başarılı",
              text: "İşlem Başarılı.",
              color: "success",
              position: "top-center"
            });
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
    async depolariGetir() {
      this.kriterler1 = {
        queryKey: "OperasyonFireBildirimVerenDepo"
      };
      var response = await this.$http.post(
        "v1/Dynamic/GetQueryReplaceData",
        this.kriterler1
      );
      this.depolar = JSON.parse(response.data.data.dataJson);
      //console.log(this.depolar);
    },
    async isemriGetir() {
      var satirlar = this.depolar;
      var satir = this.selectedDepo.AD;
      // for (var i = 0; i < satirlar.length; i++) {
      //   if (satirlar[i].KOD == this.selectedDepo) {
      //     satir = satirlar[i].AD;
      //   }
      // }

      this.kriterler1 = {
        metin1: satir,
        queryKey: "OperasyonFireBİldirimGetJobs"
      };
      var response = await this.$http.post(
        "v1/Dynamic/GetQueryReplaceData",
        this.kriterler1
      );
      this.jobs = JSON.parse(response.data.data.dataJson);
      //console.log(this.depolar);
    },
    async fireSebepleriGetir() {
      //
      this.kriterler1 = {
        queryKey: "OperasyonBildirimFireSebepleri"
      };
      await this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then(response => {
          var satirlar = JSON.parse(response.data.data.dataJson);
          this.fireSebepleri = satirlar;
        });
    }
  }
};
</script> 
<style type="text/css">
.ColumnsAutomatic {
  background-color: #f5f5f5;
}
</style>
