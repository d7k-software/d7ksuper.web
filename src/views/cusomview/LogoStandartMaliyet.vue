 <template>
  <div>
    <div class="vx-row">
      <div class="vx-col w-full lg:w-3/12">
        <label style="color: red">Ürün Seçiniz</label>
        <v-select
          label="AD"
          :filterable="false"
          :options="urunler"
          v-model="secilenUrun"
          :getOptionLabel="(urunler) => urunler.AD"
          @search="urunonSearch"
        >
          <template slot="no-options">Ürün ara..</template>
          <template slot="option" slot-scope="option">
            <div class="d-center">{{ option["AD"] }} - {{ option["KOD"] }}</div>
          </template>
          <template slot="selected-option" slot-scope="option">
            <div class="selected d-center">{{ option["AD"]}} - {{ option["KOD"] }}</div>
          </template>
        </v-select>
      </div>
      <div class="vx-col w-full lg:w-1/12">
        <vs-select
          autocomplete
          class="selectExample w-full"
          label="Ay Seçiniz"
          v-model="selectedMoon"
        >
          <vs-select-item :value="1" text="Ocak" />
          <vs-select-item :value="2" text="Şubat" />
          <vs-select-item :value="3" text="Mart" />
          <vs-select-item :value="4" text="Nisan" />
          <vs-select-item :value="5" text="Mayıs" />
          <vs-select-item :value="6" text="Haziran" />
          <vs-select-item :value="7" text="Temmuz" />
          <vs-select-item :value="8" text="Ağustos" />
          <vs-select-item :value="9" text="Eylül" />
          <vs-select-item :value="10" text="Ekim" />
          <vs-select-item :value="11" text="Kasım" />
          <vs-select-item :value="12" text="Aralık" />
        </vs-select>
      </div>
      <div class="vx-col w-full lg:w-7/12">
        <div class="vx-row options">
          <div
            class="vx-col w-full lg:w-3/12"
            style="text-align:center;background-color:white;padding:5px"
          >
            <label>İhracat ({{degerler.v1}})</label>
            <hr style="margin-left:25px;margin-right:25px" />
            <h4 style="margin-top:5px">{{degerler.v1sonuc}} ₺</h4>
          </div>
          <div
            class="vx-col w-full lg:w-3/12"
            style="text-align:center;background-color:white;padding:5px"
          >
            <label>Özel Kanal ({{degerler.v2}})</label>
            <hr style="margin-left:25px;margin-right:25px" />
            <h4 style="margin-top:5px">{{degerler.v2sonuc}} ₺</h4>
          </div>
          <div
            class="vx-col w-full lg:w-3/12"
            style="text-align:center;background-color:white;padding:5px"
          >
            <label>Sistem Pazarlama ({{degerler.v3}})</label>
            <hr style="margin-left:25px;margin-right:25px" />
            <h4 style="margin-top:5px">{{degerler.v3sonuc}} ₺</h4>
          </div>
          <div
            class="vx-col w-full lg:w-3/12"
            style="text-align:center;background-color:white;padding:5px"
          >
            <label>Dİscount ({{degerler.v4}})</label>
            <hr style="margin-left:25px;margin-right:25px" />
            <h4 style="margin-top:5px">{{degerler.v4sonuc}} ₺</h4>
          </div>
        </div>
      </div>
      <div class="vx-col w-full lg:w-1/12" style="margin-top:19px">
        <vs-button color="success" class="w-full" @click="listele()">LİSTELE</vs-button>
      </div>
    </div>

    <div class="vx-row" style="margin-top:0px">
      <div class="vx-col w-full">
        <DxDataGrid
          :data-source="gelenData"
          :show-borders="true"
          :remote-operations="false"
          :column-min-width="50"
          :show-row-lines="true"
          :word-wrap-enabled="true"
          :row-alternation-enabled="true"
          :allow-column-reordering="true"
          :allow-column-resizing="true"
          :column-auto-width="true"
          column-resizing-mode="widget"
          height="650px"
        >
          <DxEditing
            :allow-updating="false"
            :allow-adding="false"
            mode="cell"
            :allow-deleting="false"
            :use-icons="true"
          />

          <DxPaging :enabled="false" />
          <DxPager
            :show-page-size-selector="true"
            allowed-page-sizes="20"
            :show-info="true"
            :enabled="false"
          />
          <DxExport :enabled="true" :allow-export-selected-data="true" />
          <DxColumnFixing :enabled="true" />
          <DxColumnChooser :enabled="true" />
          <DxGroupPanel :visible="false" />
          <DxHeaderFilter :visible="true" />
          <DxFilterRow :visible="true" />
          <DxFilterPanel :visible="true" />
          <DxGrouping :auto-expand-all="false" />
          <DxColumn
            data-field="SIRANO"
            caption="Sıra No"
            :allow-editing="false"
            :allow-filtering="false"
            :visible="true"
            :width="45"
            alignment="center"
          />
          <DxColumn data-field="TIP" caption="Tip" :allow-editing="false" :width="80" />
          <DxColumn
            data-field="SEVIYE"
            caption="Seviye"
            format="#,##0.###"
            data-type="number"
            :allow-editing="false"
            :visible="true"
            cellTemplate="template"
          />
          <template #template="{ data }">
            <div class="vx-row">
              <div
                class="vx-col w-full lg:w-1/12"
                style="background-color:#FE9A00"
                :data="tr"
                :key="indextr"
                v-for="(tr, indextr) in data.data.SEVIYE"
              >|</div>
              <div class="vx-col w-full lg:w-1/12">{{data.data.SEVIYE}}</div>
            </div>
          </template>

          <DxColumn
            data-field="ALTKOD"
            caption="Stok Kodu"
            :allow-editing="false"
            :visible="true"
            :width="110"
          />
          <DxColumn
            data-field="NAME"
            caption="Stok Adı"
            :allow-editing="false"
            :visible="true"
            :width="400"
          />
          <DxColumn data-field="OPERASYON" caption="Operasyon" :allow-editing="false" :width="110" />

          <DxColumn data-field="ANAKOD" caption="Ana Kod" :allow-editing="false" :visible="false" />

          <DxColumn
            data-field="MIKTAR"
            caption="Miktar"
            format="#,##0.###"
            data-type="number"
            :allow-editing="false"
            :visible="true"
            :width="85"
          />
          <DxColumn data-field="BIRIM" caption="Birim" :allow-editing="false" :width="75" />

          <DxColumn
            data-field="TOPLAM"
            caption="Toplam"
            format="#,##0.###"
            data-type="number"
            :allow-editing="false"
            :visible="false"
          />
          <DxColumn
            data-field="EKBILGI1"
            caption="Ekbilgi 1"
            :allow-editing="false"
            :visible="false"
          />
          <DxColumn
            data-field="EKBILGI2"
            caption="Ekbilgi 2"
            :allow-editing="false"
            :visible="false"
          />

          <DxColumn
            data-field="SONALIMCOST"
            caption="Son Alım Cost"
            format="#,##0.00"
            data-type="number"
            :allow-editing="false"
            :visible="true"
            :width="100"
          />
          <DxColumn
            data-field="SONALIMCOST_TOPLAM"
            caption="Son Alım Cost Toplam"
            format="#,##0.00"
            data-type="number"
            :allow-editing="false"
            :visible="true"
            :width="100"
          />

          <DxColumn
            data-field="STDCOSTDIBB"
            caption="Std Cost Dibb"
            format="#,##0.00"
            data-type="number"
            :allow-editing="false"
            :visible="false"
          />
          <DxColumn
            data-field="STDCOSTDIBB_TOPLAM"
            caption="Std Cost Dibb Toplam"
            format="#,##0.00"
            data-type="number"
            :allow-editing="false"
            :visible="false"
          />
          <DxColumn
            data-field="STDUNITCOST"
            caption="Std Unit Cost"
            format="#,##0.###"
            data-type="number"
            :allow-editing="false"
            :visible="false"
          />
          <DxColumn
            data-field="STDUNITCOST_TOPLAM"
            caption="Std Unit Cost Toplam"
            format="#,##0.###"
            data-type="number"
            :allow-editing="false"
            :visible="false"
          />
          <DxColumn
            data-field="G1"
            caption="G1"
            format="#,##0.##"
            data-type="number"
            :allow-editing="false"
            :visible="true"
            :width="30"
          />
          <DxColumn
            data-field="G2"
            caption="G2"
            format="#,##0.##"
            data-type="number"
            :allow-editing="false"
            :visible="true"
            :width="30"
          />
          <DxColumn
            data-field="G3"
            caption="G3"
            format="#,##0.##"
            data-type="number"
            :allow-editing="false"
            :visible="true"
            :width="30"
          />
          <DxColumn
            data-field="G4"
            caption="G4"
            format="#,##0.##"
            data-type="number"
            :allow-editing="false"
            :visible="true"
            :width="30"
          />
          <DxColumn
            data-field="G5"
            caption="G5"
            format="#,##0.##"
            data-type="number"
            :allow-editing="false"
            :visible="true"
            :width="30"
          />
          <DxColumn
            data-field="G6"
            caption="G6"
            format="#,##0.##"
            data-type="number"
            :allow-editing="false"
            :visible="true"
            :width="30"
          />
          <DxColumn
            data-field="G7"
            caption="G7"
            format="#,##0.##"
            data-type="number"
            :allow-editing="false"
            :visible="true"
            :width="30"
          />
          <DxColumn
            data-field="G8"
            caption="G8"
            format="#,##0.##"
            data-type="number"
            :allow-editing="false"
            :visible="true"
            :width="30"
          />
          <DxColumn
            data-field="G9"
            caption="G9"
            format="#,##0.##"
            data-type="number"
            :allow-editing="false"
            :visible="true"
            :width="30"
          />
          <DxColumn
            data-field="G10"
            caption="G10"
            format="#,##0.##"
            data-type="number"
            :allow-editing="false"
            :visible="true"
            :width="60"
          />
          <DxColumn
            data-field="GTOPLAM"
            caption="GToplam"
            format="#,##0.##"
            data-type="number"
            :allow-editing="false"
            :visible="true"
            :width="90"
          />
        </DxDataGrid>
      </div>
    </div>
  </div>
</template>

<script>
import {
  DxDataGrid,
  DxColumn,
  DxSummary,
  DxTotalItem,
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
  DxForm,
  DxPaging,
  DxScrolling,
  DxEditing,
  DxFormat,
  DxLookup,
  DxToolbar,
  DxItem
} from "devextreme-vue/data-grid";
import flatPickr from "vue-flatpickr-component";
import { FormWizard, TabContent } from "vue-form-wizard";
import "vue-form-wizard/dist/vue-form-wizard.min.css";
import { DxPopup } from "devextreme-vue/popup";
import { DxScrollView } from "devextreme-vue/scroll-view";
import DxButton from "devextreme-vue/button";
import DxCheckBox from "devextreme-vue/check-box";
import "flatpickr/dist/flatpickr.css";
import DxDateBox from "devextreme-vue/date-box";
import Datepicker from "vue2-datepicker";
import "vue2-datepicker/index.css";
import DateBox from "devextreme/ui/date_box";
import notify from "devextreme/ui/notify";
import DataSource from "devextreme/data/data_source";
import ArrayStore from "devextreme/data/array_store";
import Field from "./customSelect/Field";
import Item from "./customSelect/Item";
import DxSelectBox from "devextreme-vue/select-box";
import DxTextArea from "devextreme-vue/text-area";
import DxTextBox from "devextreme-vue/text-box";
import {
  DxValidator,
  DxRequiredRule,
  DxCompareRule,
  DxEmailRule,
  DxPatternRule,
  DxStringLengthRule,
  DxRangeRule,
  DxAsyncRule
} from "devextreme-vue/validator";
import vSelect from "vue-select";

export default {
  props: ["url", "comp"],
  components: {
    DxCheckBox,
    flatPickr,
    DxPopup,
    Datepicker,
    DxScrollView,
    DxForm,
    vSelect,
    Field,
    Item,
    DxSelectBox,
    DxTextArea,
    DxTextBox,
    DxButton,
    FormWizard,
    TabContent,
    DxDataGrid,
    DxDateBox,
    DateBox,
    notify,
    DxColumn,
    DxSummary,
    DxTotalItem,
    DxExport,
    DxSelection,
    DxGroupPanel,
    DxGrouping,
    DxFilterRow,
    DxFormat,
    DxLoadPanel,
    DxMasterDetail,
    DxColumnFixing,
    DxStateStoring,
    DxHeaderFilter,
    DxFilterPanel,
    DxColumnChooser,
    DxPager,
    DxPaging,
    DxScrolling,
    DxEditing,
    DxLookup,
    DxToolbar,
    DxItem,
    DxValidator,
    DxRequiredRule,
    DxCompareRule,
    DxEmailRule,
    DxPatternRule,
    DxStringLengthRule,
    DxRangeRule,
    DxAsyncRule
  },
  data() {
    return {
      gelenData: new DataSource({
        store: new ArrayStore({
          data: null
        })
      }),
      pageSizes: [50, 100, 200, 500],
      filterBuilderPopupPosition: {
        of: window,
        at: "top",
        my: "top",
        offset: { y: 10 }
      },
      kriterler: {
        barkod: "",
        kodAdSource: {}
      },
      secilenUrun: {
        KOD: "",
        AD: ""
      },
      urunler: [],
      selectedMoon: null,
      degerler: {
        v1: 0,
        v1sonuc: 0,
        v2: 0,
        v2sonuc: 0,
        v3: 0,
        v3sonuc: 0,
        v4: 0,
        v4sonuc: 0
      }
    };
  },

  methods: {
    //Alttaki Tablo doldurma kısmı başlangıçla tetikleniyor
    async listele() {
      this.gelenData = new DataSource({
        store: new ArrayStore({
          data: null
        })
      });
      if (this.secilenUrun.KOD == null || this.secilenUrun.KOD == "") {
        notify("Lütfet Ürün Seçimi Yapınız !!", "error", 2000);
        return;
      }
      if (this.selectedMoon == null || this.selectedMoon == "") {
        notify("Lütfet Tarih Seçimi Yapınız !!", "error", 2000);
        return;
      }

      this.$vs.loading();
      try {
        var response = await this.$http.get(
          "LogoStandartMaliyet/Kriter?kriter=" +
            this.secilenUrun.KOD +
            "&kritersayi=" +
            this.selectedMoon
        );
        if (response.status == 200) {
          var satirlar = response.data;

          satirlar.forEach(or => {
            this.gelenData
              .store()
              .insert(or)
              .then(() => this.gelenData.reload());
          });
          if (satirlar.length > 0) {
            this.degerler.v1 = satirlar[0].V1;
            this.degerler.v1sonuc = satirlar[0].V1SONUC.toFixed(2);
            this.degerler.v2 = satirlar[0].V2;
            this.degerler.v2sonuc = satirlar[0].V2SONUC.toFixed(2);
            this.degerler.v3 = satirlar[0].V3;
            this.degerler.v3sonuc = satirlar[0].V3SONUC.toFixed(2);
            this.degerler.v4 = satirlar[0].V4;
            this.degerler.v4sonuc = satirlar[0].V4SONUC.toFixed(2);
          }
          this.$vs.loading.close();
        } else {
          this.$vs.notify({
            title: "Hata",
            text: response.data,
            color: "danger",
            position: "top-center"
          });
          this.$vs.loading.close();
        }
      } catch (e) {
        this.$vs.loading.close();
        this.$vs.notify({
          title: "Hata",
          text: "Bir sorun oluştu lütfen daha sonra tekrar deneyiniz.",
          color: "danger",
          position: "top-center"
        });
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
        queryKey: "UrunkodAdSource"
      };
      this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then(res => {
          vm.urunler = JSON.parse(res.data.data.dataJson);
          loading(false);
        });
    }
  },
  mounted() {}
};
</script>

<style lang="scss">
@import "@/assets/scss/vuexy/pages/profile.scss";
</style>
<style>
#refinput {
  margin-right: auto;
  margin-left: auto;
  text-align: center;
}
</style>
