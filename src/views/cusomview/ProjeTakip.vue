<template>
  <div>
    <div class="vx-row">
      <div class="vx-col w-full lg:w-9/12"></div>
      <div class="vx-col w-full lg:w-1/12">
        <div class="vx-row">
          <vs-radio color="danger" v-model="projeKriter" vs-value="A">Açıklar</vs-radio>
        </div>
        <div class="vx-row mt-2">
          <vs-radio color="danger" v-model="projeKriter" vs-value="K">Kapalılar</vs-radio>
        </div>
      </div>

      <div class="vx-col w-full lg:w-2/12">
        <vs-button
          style="margin-left: 5px"
          color="success"
          class="w-full"
          icon-pack="feather"
          icon="icon-refresh-ccw"
          @click="Listele()"
        >Listele</vs-button>
      </div>
    </div>
    <div class="vx-row mt-2">
      <div class="vx-col w-full">
        <DxDataGrid
          :data-source="dataSource"
          height="650px"
          :word-wrap-enabled="true"
          :show-borders="true"
          :show-row-lines="true"
          :allow-column-reordering="true"
          :allow-column-resizing="true"
          :column-auto-width="true"
          :remote-operations="false"
          column-resizing-mode="widget"
          :column-min-width="50"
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
          <DxGrouping :auto-expand-all="false" />
          <DxColumn
            data-field="PROJE_ADI"
            :allow-editing="false"
            :group-index="0"
            group-cell-template="projectTemplate"
          />
          <template #projectTemplate="{ data }">
            <div class="vx-row mt-4" style="background-color:#999999 !important">
              <div class="vx-col w-full mt-4">
                <div class="vx-row">
                  <div class="vx-col w-full lg:w-4/12">
                    <vs-input
                      class="w-full"
                      disabled
                      style="color:black;background-color:white;"
                      label="Proje Adı"
                      v-model="data.value"
                    ></vs-input>
                  </div>
                  <div class="vx-col w-full lg:w-2/12">
                    <vs-input
                      class="w-full"
                      disabled
                      style="background-color:white;color:blue"
                      label="Proje Durumu"
                      v-model="data.data.collapsedItems ==null ? data.data.items[0].PROJE_DURUMU: data.data.collapsedItems[0].PROJE_DURUMU"
                    ></vs-input>
                  </div>
                  <div class="vx-col w-full lg:w-2/12">
                    <vs-input
                      class="w-full"
                      disabled
                      style="background-color:white;color:black"
                      label="Proje Sorumlusu"
                      v-model="data.data.collapsedItems ==null ? data.data.items[0].PROJE_SORUMLUSU: data.data.collapsedItems[0].PROJE_SORUMLUSU"
                    ></vs-input>
                  </div>
                  <div class="vx-col w-full lg:w-2/12">
                    <vs-input
                      class="w-full"
                      disabled
                      style="background-color:white;color:red"
                      label="Müşteri"
                      v-model="data.data.collapsedItems ==null ? data.data.items[0].MUSTERIKODU_AD: data.data.collapsedItems[0].MUSTERIKODU_AD"
                    ></vs-input>
                  </div>
                  <div class="vx-col w-full lg:w-2/12">
                    <vs-input
                      class="w-full"
                      disabled
                      style="background-color:white;color:red"
                      label="Talep Eden"
                      v-model="data.data.collapsedItems ==null ? data.data.items[0].TALEP_EDEN_KISI: data.data.collapsedItems[0].TALEP_EDEN_KISI"
                    ></vs-input>
                  </div>
                </div>
                <div class="vx-row mt-4">
                  <div class="vx-col w-full lg:w-11/12">
                    <vs-textarea
                      class="w-full"
                      disabled
                      style="width:74%;color: red; background-color: white;"
                      rows="5"
                      v-model="data.data.collapsedItems == null ? data.data.items[0].PROJE_ACIKLAMASI : data.data.collapsedItems[0].PROJE_ACIKLAMASI"
                    ></vs-textarea>
                  </div>
                </div>
              </div>
            </div>
          </template>

          <DxColumn
            :width="140"
            data-field="ASAMA_DURUMU"
            caption="Aşama Durumu"
            :allow-editing="false"
            cell-template="statuTemplate"
          />
          <template #statuTemplate="{ data }" style="margin-bottom: 0px !important">
            <div class="vx-row">
              <div class="vx-col w-full">
                <vs-chip
                  transparent
                  color="success"
                  v-if="data.data.ASAMA_DURUMU.trim() == 'TAMAMLANDI'"
                >TAMAMLANDI</vs-chip>

                <vs-chip
                  transparent
                  color="warning"
                  v-if="data.data.ASAMA_DURUMU.trim() == 'PLANLANDI'"
                >PLANLANDI</vs-chip>

                <vs-chip
                  transparent
                  color="secondary"
                  v-if="data.data.ASAMA_DURUMU.trim() == 'BASLANDI'"
                >BASLANDI</vs-chip>
                <vs-chip
                  transparent
                  color="secondary"
                  v-if="data.data.ASAMA_DURUMU.trim() == 'ERTELENDI'"
                >ERTELENDI</vs-chip>
                <vs-chip
                  transparent
                  color="danger"
                  v-if="data.data.ASAMA_DURUMU.trim() == 'IPTAL EDILDI'"
                >IPTAL EDILDI</vs-chip>
              </div>
            </div>
          </template>
          <DxColumn :width="90" data-field="ONCELIK" caption="Öncelik" :allow-editing="false" />
          <DxColumn
            data-field="PROJE_ACIKLAMASI"
            caption="Proje Açıklama"
            :allow-editing="false"
            :visible="false"
          />
          <DxColumn
            data-field="MUSTERIKODU_AD"
            caption="Müş. Ad"
            :allow-editing="false"
            :visible="false"
          />

          <DxColumn
            data-field="TALEP_EDEN_KISI"
            caption="Talep Eden"
            :allow-editing="false"
            :visible="false"
          />

          <DxColumn data-field="ORTAM" caption="Ortam" :width="100" :allow-editing="false" />

          <DxColumn
            data-field="BASTARIH"
            caption="Baş Tarih"
            data-type="date"
            :width="110"
            format="yyyy/MM/dd"
          />
          <DxColumn
            data-field="BITTARIH"
            caption="Bit Tarih"
            data-type="date"
            :width="110"
            format="yyyy/MM/dd"
          />
          <DxColumn
            data-field="PROJE_TERMIN"
            caption="Termin"
            data-type="date"
            format="yyyy/MM/dd"
            :width="110"
          />
          <DxColumn
            data-field="TAMAMLANMA_TARIHI"
            caption="Tamamlanma Tarihi"
            data-type="date"
            format="yyyy/MM/dd"
            :width="130"
          />

          <DxColumn
            data-field="PROJE_SORUMLUSU"
            caption="Proje Sorumlusu"
            :allow-editing="false"
            :visible="false"
          />
          <DxColumn
            data-field="PROJE_DURUMU"
            caption="Proje Durumu"
            :allow-editing="false"
            :visible="false"
          />

          <DxColumn
            data-field="ATANAN_KISI"
            caption="Atanan Kişi"
            :allow-editing="false"
            :visible="true"
          />
          <DxColumn data-field="ASAMA_TANIMI" caption="Aşama Tanımı" :allow-editing="false" />
          <DxColumn data-field="ACIKLAMA" caption="Aşama Açıklaması" :allow-editing="false" />

          <DxColumn
            caption="İşlem"
            alignment="right"
            :fixed="true"
            :width="105"
            fixedPosition="right"
            cell-template="settingTemplate"
          />
          <template #settingTemplate="{ data }" style="margin-bottom: 0px !important">
            <div class="vx-row">
              <div class="vx-col w-full">
                <vs-button
                  :disabled="data.data.ATANAN_D7K_USER!=userEmail"
                  style="width:90px;padding:4px"
                  color="danger"
                  icon-pack="feather"
                  icon="icon-edit"
                  @click="detayGit(data.data)"
                >Güncelle</vs-button>
              </div>
            </div>
          </template>
        </DxDataGrid>
      </div>
    </div>
    <vs-popup class="holamundo" title="Uyarı" height="auto" :active.sync="popupUpdate">
      <div class="vx-row">
        <div class="vx-col sm:w-1/2 w-full">
          <vs-select
            autocomplete
            class="selectExample w-full"
            label="Aşama Durumu Seç"
            v-model="seciliSatir.ASAMA_DURUMU"
          >
            <vs-select-item value="PLANLANDI" text="PLANLANDI" />
            <vs-select-item value="BASLANDI" text="BASLANDI" />
            <vs-select-item value="IPTAL EDILDI" text="IPTAL EDILDI" />
            <vs-select-item value="TEST EDILIYOR" text="TEST EDILIYOR" />
            <vs-select-item value="ERTELENDI" text="ERTELENDI" />
            <vs-select-item value="TAMAMLANDI" text="TAMAMLANDI" />
          </vs-select>
        </div>
        <div class="vx-col sm:w-1/2 w-full">
          <vs-textarea
            label="Açıklama"
            class="vs-textarea"
            style="width: %100; color: black"
            v-model="seciliSatir.ACIKLAMA"
          ></vs-textarea>
        </div>
      </div>

      <div class="vx-row mt-8">
        <div class="vx-col sm:w-1/2 w-full"></div>
        <div class="vx-col sm:w-1/2 w-full">
          <vs-button color="success" class="w-full" @click="updateRow()">Gönder</vs-button>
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
    DxGroupItem,
    moment,
    notify,
    DataSource,
    ArrayStore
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
      format: "dd/MM/yyyy",
      popupUpdate: false,
      seciliSatir: "",
      userEmail: "",
      projeKriter: "A"
    };
  },
  created() {
    this.Listele();
    const uData = JSON.parse(localStorage.getItem("UserData"));
    this.userEmail = uData.email;
  },
  methods: {
    async updateRow(data) {
      this.$vs.loading();

      this.kriterler1 = {
        metin1: this.seciliSatir.EVRAKNO,
        metin2: this.seciliSatir.TRNUM,
        metin3: this.seciliSatir.SRNUM,
        metin4: this.seciliSatir.ACIKLAMA,
        metin5: this.seciliSatir.ASAMA_DURUMU,
        queryKey: "ProjeTakipEvrakSatirlariUpdate"
      };

      await this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then(async response => {
          if (response.status == 200) {
            this.$vs.notify({
              color: "success",
              title: "Başarılı",
              text: "İşlem Başarılı"
            });
            this.popupUpdate = false;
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
    async Listele() {
      this.dataSource = new DataSource({
        store: new ArrayStore({
          data: null,
          key: "ID"
        })
      });

      this.$vs.loading();

      this.kriterler1 = {
        metin1: this.projeKriter,
        queryKey: "ProjeTakipEvrakSatirlari"
      };

      await this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then(async response => {
          if (response.status == 200) {
            this.$vs.notify({
              color: "success",
              title: "Başarılı",
              text: "İşlem Başarılı"
            });

            var satirlar = JSON.parse(response.data.data.dataJson);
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
    async detayGit(data) {
      console.log(data);
      this.seciliSatir = data;
      this.popupUpdate = true;
    }
  }
};
</script>
 