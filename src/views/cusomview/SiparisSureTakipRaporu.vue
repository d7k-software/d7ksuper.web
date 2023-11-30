<template>
  <div>
    <div class="vx-row">
      <div class="vx-col w-full lg:w-10/12"></div>
      <div class="vx-col w-full lg:w-2/12">
        <vs-button
          color="success"
          icon="icon-refresh-cw"
          icon-pack="feather"
          class="w-full"
          style="float: right !important;"
          @click="listele()"
        >Listele</vs-button>
      </div>
    </div>
    <div class="vx-row" style="margin-top:15px">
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
          <DxSelection mode="single" :allowSelectAll="true" :width="40" />
          <DxColumn
            data-field="EVRAKNO"
            caption="Evrak No"
            :allow-editing="false"
            :group-index="0"
            group-cell-template="groupCellTemplate"
          />
          <template #groupCellTemplate="{ data }">
            <div class="vx-row">
              <div class="vx-col lg:w-2/12">
                <b style="color:red">EvrakNo:{{ data.value }}</b>
              </div>
              <div class="vx-col w-full lg:w-2/12">
                <vs-button
                  color="success"
                  class="w-full"
                  style="float: right !important; padding: 3px;"
                  @click="bildirimSureleri(data.data)"
                >Personel Bildirim Süreler</vs-button>
              </div>
              <div class="vx-col w-full lg:w-2/12">
                <vs-button
                  color="danger"
                  class="w-full"
                  style="float: right !important; padding: 3px;"
                  @click="fireBildirimleri(data.data)"
                >Fire Bildirimleri</vs-button>
              </div>
            </div>
          </template>
          <!-- <DxColumn data-field="STATU" caption="Durum" :allow-editing="false" /> -->
          <DxColumn data-field="AD" caption="Ad" :allow-editing="false" />
          <DxColumn data-field="OPERATORKOD" caption="Operatör Kod" :allow-editing="false" />
          <DxColumn data-field="VAD" caption="Vardiya" :allow-editing="false" />
          <DxColumn data-field="DURSEBEPAD" caption="Duruş Adı" :allow-editing="false" />

          <DxColumn
            data-field="BASLANGICTARIH"
            caption="Başlangıç Zamanı"
            data-type="date"
            format="dd/MM/yyyy"
            :allow-editing="false"
          />
          <DxColumn
            data-field="BASLANGICSAAT"
            caption="Başlangıç Saati"
            data-type="time"
            format="HH:mm"
            :allow-editing="false"
          />
          <DxColumn
            data-field="BITISTARIH"
            caption="Bitiş Zamanı"
            data-type="date"
            format="dd/MM/yyyy"
            :allow-editing="false"
          />
          <DxColumn
            data-field="BITISSAAT"
            caption="Bitiş Saati"
            data-type="time"
            format="HH:mm"
            :allow-editing="false"
          />
          <DxColumn data-field="SURE" caption="Süre(dakika)" :allow-editing="false" />
          <DxColumn data-field="D7KUSER" caption="Bildirim Yapan kullanıcı" :allow-editing="false" />
        </DxDataGrid>
      </div>
    </div>
    <vs-popup
      class="fullscreen"
      title="Personel Bildirimleri"
      :active.sync="popupDetay"
      style="z-index:10 !important"
    >
      <!-- source alanı -->
      <div class="vx-row" style="margin-top: 15px !important;">
        <div class="vx-col w-full">
          <DxDataGrid
            :data-source="detaySource"
            :show-row-lines="true"
            :show-borders="true"
            :column-auto-width="true"
            height="600px"
          >
            <DxPager
              :show-page-size-selector="true"
              :allowed-page-sizes="pageSizes"
              :show-info="true"
            />

            <DxPaging :enabled="true" />
            <DxHeaderFilter :visible="true" />
            <DxFilterRow :visible="true" />
            <DxFilterPanel :visible="false" />
            <DxEditing
              :allow-updating="false"
              :allow-adding="false"
              mode="cell"
              :allow-deleting="false"
              :use-icons="true"
            />
            <DxExport
              :enabled="true"
              :allow-export-selected-data="true"
              style="z-index:15 !important"
            />
            <DxGroupPanel :visible="true" />
            <DxGrouping :auto-expand-all="true" />
            <DxColumn data-field="PERSAD" caption="Personel" :allow-editing="false" />

            <DxColumn data-field="OPERATORKOD" caption="Bölüm" :allow-editing="false" />
            <DxColumn data-field="AD" caption="Sebep Adı" :allow-editing="false" />

            <DxColumn
              data-field="BASLANGICTARIH"
              caption="Başlangıç Zamanı"
              data-type="datetime"
              format="dd/MM/yyyy HH:mm"
              :allow-editing="false"
            />
            <DxColumn
              data-field="BITISTARIH"
              caption="Bitiş Zamanı"
              data-type="datetime"
              format="dd/MM/yyyy HH:mm"
              :allow-editing="false"
            />
            <DxColumn data-field="SURE" caption="Süre(dakika)" :allow-editing="false" />
            <DxColumn
              data-field="D7KUSER"
              caption="Bildirim Yapan kullanıcı"
              :allow-editing="false"
            />
          </DxDataGrid>
        </div>
      </div>
    </vs-popup>

    <vs-popup
      class="fullscreen"
      title="Fire Bildirimleri"
      :active.sync="popupFire"
      style="z-index:10 !important"
    >
      <!-- source alanı -->
      <div class="vx-row" style="margin-top: 15px !important;">
        <div class="vx-col w-full">
          <DxDataGrid
            :data-source="fireSource"
            :show-row-lines="true"
            :show-borders="true"
            :column-auto-width="true"
            height="600px"
          >
            <DxPager
              :show-page-size-selector="true"
              :allowed-page-sizes="pageSizes"
              :show-info="true"
            />

            <DxPaging :enabled="true" />
            <DxHeaderFilter :visible="true" />
            <DxFilterRow :visible="true" />
            <DxFilterPanel :visible="false" />
            <DxEditing
              :allow-updating="false"
              :allow-adding="false"
              mode="cell"
              :allow-deleting="false"
              :use-icons="true"
            />
            <DxExport
              :enabled="true"
              :allow-export-selected-data="true"
              style="z-index:15 !important"
            />
            <DxGroupPanel :visible="true" />
            <DxGrouping :auto-expand-all="true" />
            <DxColumn data-field="AD" caption="Adı" :allow-editing="false" />

            <DxColumn data-field="MALZEMEKODU" caption="Malzeme Kodu" :allow-editing="false" />
            <DxColumn data-field="MALZEMENOTU" caption="Malzeme Notu" :allow-editing="false" />

            <DxColumn
              data-field="TARIH"
              caption="Bildirim Tarihi"
              data-type="datetime"
              format="dd/MM/yyyy HH:mm"
              :allow-editing="false"
            />

            <DxColumn
              data-field="D7KUSER"
              caption="Bildirim Yapan kullanıcı"
              :allow-editing="false"
            />
          </DxDataGrid>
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
      pageSizes: [50, 100, 200, 500],
      popupDetay: false,
      popupFire: false,
      dataSource: new DataSource({
        store: new ArrayStore({
          data: null
        })
      }),
      detaySource: new DataSource({
        store: new ArrayStore({
          data: null
        })
      }),
      fireSource: new DataSource({
        store: new ArrayStore({
          data: null
        })
      })
    };
  },
  methods: {
    async listele() {
      this.$vs.loading();
      this.dataSource = new DataSource({
        store: new ArrayStore({
          data: null
        })
      });

      this.kriterler1 = {
        queryKey: "SiparisSureTakipRaporu"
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
            var Utoplam = 0;
            var Durtoplam = 0;
            var Ayartoplam = 0;
            satirlar.forEach(or => {
              if (or.STATU == "U") {
                Utoplam = Utoplam + or.STATU;
              }
              if (or.STATU == "D") {
                Durtoplam = Durtoplam + or.STATU;
              }
              if (or.STATU == "A") {
                Ayartoplam = Ayartoplam + or.STATU;
              }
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
    async bildirimSureleri(data) {
      this.$vs.loading();
      this.detaySource = new DataSource({
        store: new ArrayStore({
          data: null
        })
      });
      console.log(data);
      this.kriterler1 = {
        metin1: data.key,
        queryKey: "SiparisCalismaSureTakipRaporu"
      };
      await this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then(response => {
          this.$vs.loading.close();
          if (response.status == 200) {
            var satirlar = JSON.parse(response.data.data.dataJson);
            satirlar.forEach(or => {
              this.detaySource
                .store()
                .insert(or)
                .then(() => this.detaySource.reload());
            });
            this.popupDetay = true;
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
    async fireBildirimleri(data) {
      this.$vs.loading();
      this.fireSource = new DataSource({
        store: new ArrayStore({
          data: null
        })
      });

      this.kriterler1 = {
        metin1: data.key,
        queryKey: "SiparisMalzemeFireRaporu"
      };
      await this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then(response => {
          this.$vs.loading.close();
          if (response.status == 200) {
            var satirlar = JSON.parse(response.data.data.dataJson);
            satirlar.forEach(or => {
              this.fireSource
                .store()
                .insert(or)
                .then(() => this.fireSource.reload());
            });
            this.popupFire = true;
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
  }
};
</script>

 