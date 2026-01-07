<template>
  <div style="padding: 1rem">
    <!-- Cari Seçimi -->
    <div class="vx-row mb-3">
      <div class="vx-col w-full sm:w-6/12">
        <label>Cari Hesap Seçiniz</label>
        <v-select
          label="AD"
          :filterable="false"
          :options="cariler"
          v-model="selectedCari"
          :getOptionLabel="(cariler) => `${cariler.KOD || ''} - ${cariler.AD || ''}`"
          @search="cariSearch"
        >
          <template slot="no-options">Cari hesap ara..</template>
          <template slot="option" slot-scope="option">
            <div class="d-center">{{ option.KOD }} - {{ option.AD }}</div>
          </template>
          <template slot="selected-option" slot-scope="option">
            <div class="selected d-center">{{ option.KOD }} - {{ option.AD }}</div>
          </template>
        </v-select>
      </div>
      <div class="vx-col w-full sm:w-2/12 mt-5" >
        <vs-button
          color="primary"
          icon-pack="feather"
          icon="icon-search"
          @click="listele"
           class="w-full mt-2"
          :disabled="!selectedCari || listeleYukleniyor"
       
        >
          Listele
        </vs-button>
       
      </div>
      <div class="vx-col w-full sm:w-2/12" >
    </div>
      <div class="vx-col w-full sm:w-2/12 mt-5" >
        <vs-button
          color="danger"
          icon-pack="feather"
          icon="icon-x"
          @click="ekraniTemizle"
          class="w-full mt-2"
       
        >
          Ekranı Temizle
        </vs-button>
      </div>
     
    </div>

    <!-- Cari Bilgileri Kartı -->
    <div class="vx-row mb-3" v-if="selectedCari && extreData && extreData.length > 0">
      <div class="vx-col w-full">
        <div style="background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); padding: 1rem; border-radius: 0.5rem; margin-bottom: 1rem">
          <div style="display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 1rem">
            <div>
              <div style="color: white; font-size: 0.85rem; margin-bottom: 0.25rem; opacity: 0.9">Cari Kodu</div>
              <div style="color: white; font-size: 1.2rem; font-weight: 600">{{ selectedCari.KOD }}</div>
            </div>
            <div style="flex: 1; min-width: 200px">
              <div style="color: white; font-size: 0.85rem; margin-bottom: 0.25rem; opacity: 0.9">Cari Adı</div>
              <div style="color: white; font-size: 1.2rem; font-weight: 600">{{ selectedCari.AD }}</div>
            </div>
            <div>
              <div style="color: white; font-size: 0.85rem; margin-bottom: 0.25rem; opacity: 0.9">Son Bakiye</div>
              <div :style="{
                color: 'white',
                fontSize: '1.3rem',
                fontWeight: 700
              }">
                {{ formatNumber(sonBakiye) }} {{ (extreData && extreData[0] && extreData[0].CH_KUR) || 'TL' }}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- DevExtreme Tablo -->
    <div class="vx-row" style="margin-top: 1rem">
      <div class="vx-col w-full">
        <DxDataGrid
          :data-source="dataSource"
          :show-borders="true"
          :show-row-lines="true"
          :row-alternation-enabled="true"
          :allow-column-reordering="true"
          :allow-column-resizing="true"
          :column-auto-width="true"
          :remote-operations="false"
          :column-min-width="50"
          height="65vh"
        >
          <DxPaging :page-size="50" />
          <DxPager
            :show-page-size-selector="true"
            :allowed-page-sizes="pageSizes"
            :show-info="true"
          />
          <DxScrolling column-rendering-mode="virtual" />
          <DxColumnFixing :enabled="true" />
          <DxColumnChooser :enabled="true" />
          <DxGroupPanel :visible="true" />
          <DxHeaderFilter :visible="true" />
          <DxFilterRow :visible="true" />
          <DxFilterPanel :visible="true" />
          <DxGrouping :auto-expand-all="false" />
          <DxExport :enabled="true" :allow-export-selected-data="true" />
          <DxSelection mode="single" />

          <DxColumn
            data-field="TARIH"
            caption="Tarih"
            :width="120"
            data-type="date"
            format="dd/MM/yyyy"
            :allow-sorting="true" 
          />

          <DxColumn
            data-field="EVRAKNO"
            caption="Evrak No"
            :width="150"
            :allow-sorting="true" 
          />

          <DxColumn
            data-field="EVRAKTYPE"
            caption="Evrak Tipi"
           
            :allow-sorting="true"
          />

          <DxColumn
            data-field="ACIKLAMA"
            caption="Açıklama"
           
            :allow-sorting="true"
          />

          <DxColumn
            data-field="BORCFIYAT"
            caption="Borç"
            :width="120"
            data-type="number"
            format="#,##0.00"
            :allow-sorting="true"
            alignment="right"
          >
            <DxSummary>
              <DxTotalItem
                column="BORCFIYAT"
                summary-type="sum"
                value-format="#,##0.00"
                display-format="Toplam: {0}"
              />
            </DxSummary>
          </DxColumn>

          <DxColumn
            data-field="ALACAKFIYAT"
            caption="Alacak"
            :width="120"
            data-type="number"
            format="#,##0.00"
            :allow-sorting="true"
            alignment="right"
          >
            <DxSummary>
              <DxTotalItem
                column="ALACAKFIYAT"
                summary-type="sum"
                value-format="#,##0.00"
                display-format="Toplam: {0}"
              />
            </DxSummary>
          </DxColumn>

          <DxColumn
            data-field="GUNSONUBAKIYE"
            caption="Gün Sonu Bakiyesi"
            :width="150"
            data-type="number"
            format="#,##0.00"
            :allow-sorting="true"
            alignment="right"
            cell-template="bakiyeTemplate"
          >
            <DxSummary>
              <DxTotalItem
                column="GUNSONUBAKIYE"
                summary-type="sum"
                value-format="#,##0.00"
                display-format="Son Bakiye: {0}"
              />
            </DxSummary>
          </DxColumn>

          <DxColumn
            data-field="CH_KUR"
            caption="Para Birimi"
            :width="100"
            :allow-sorting="true"
          />

          <DxColumn
            data-field="ISLEMDOVIZTUTAR"
            caption="İşlem Döviz Tutarı"
            :width="150"
            data-type="number"
            format="#,##0.00"
            :allow-sorting="true"
            alignment="right"
          />

          

          <template #bakiyeTemplate="{ data }">
            <span :style="{
              color: data.value < 0 ? '#dc3545' : (data.value > 0 ? '#28a745' : '#6c757d'),
              fontWeight: 600
            }">
              {{ formatNumber(data.value) }}
            </span>
          </template>
        </DxDataGrid>
      </div>
    </div>
  </div>
</template>

<script>
import vSelect from "vue-select";
import {
  DxDataGrid,
  DxColumn,
  DxExport,
  DxSelection,
  DxGroupPanel,
  DxGrouping,
  DxFilterRow,
  DxColumnFixing,
  DxHeaderFilter,
  DxFilterPanel,
  DxColumnChooser,
  DxPager,
  DxPaging,
  DxScrolling,
  DxSummary,
  DxTotalItem,
} from "devextreme-vue/data-grid";
import DataSource from "devextreme/data/data_source";
import ArrayStore from "devextreme/data/array_store";
import moment from "moment";

export default {
  name: "CariHesapExtresi",
  components: {
    vSelect,
    DxDataGrid,
    DxColumn,
    DxExport,
    DxSelection,
    DxGroupPanel,
    DxGrouping,
    DxFilterRow,
    DxColumnFixing,
    DxHeaderFilter,
    DxFilterPanel,
    DxColumnChooser,
    DxPager,
    DxPaging,
    DxScrolling,
    DxSummary,
    DxTotalItem,
  },
  data() {
    return {
      selectedCari: null,
      cariler: [],
      logoOzelKodModel: "",
      listeleYukleniyor: false,
      extreData: null,
      listeleYapildi: false,
      pageSizes: [25, 50, 100, 200],
      dataSource: new DataSource({
        store: new ArrayStore({
          data: [],
          key: "EVRAKNO",
        }),
      }),
    };
  },
  computed: {
    sonBakiye() {
      if (!this.extreData || this.extreData.length === 0) return 0;
      return this.extreData[this.extreData.length - 1].GUNSONUBAKIYE || 0;
    },
  },
  mounted() {
    this.checkLogoOzelKod();
  },
  methods: {
    async checkLogoOzelKod() {
      try {
        // localStorage'dan kullanıcı email'ini al
        const userData = localStorage.getItem("UserData");
        if (!userData) {
          return;
        }

        const user = JSON.parse(userData);
        const userEmail = user.email;

        if (!userEmail) {
          return;
        }

        // LogoEmailOzelKodGetir sorgusuna email'i metin1 olarak gönder
        const kriterler = {
          metin1: userEmail,
          queryKey: "LogoEmailOzelKodGetir",
        };

        const response = await this.$http.post(
          "v1/Dynamic/GetQueryReplaceData",
          kriterler
        );

        if (response.status === 200) {
          const sonuc = JSON.parse(response.data.data.dataJson);
          
          // Eğer cevap gelmediyse, boşsa veya OZELKOD yoksa/boşsa
          if (!sonuc || sonuc.length === 0 || !sonuc[0] || !sonuc[0].OZELKOD || sonuc[0].OZELKOD.trim() === '') {
            // Logo özel kod bulunamadı
          } else {
            // Sadece OZELKOD değerini kaydet
            this.logoOzelKodModel = sonuc[0].OZELKOD;
          }
        }
      } catch (error) {
        // Logo özel kod kontrolü hatası
      }
    },
    cariSearch(search, loading) {
      if (search.length >= 4) {
        loading(true);
        search = search.toUpperCase();
        this.cariSearchRequest(loading, search, this);
      }
    },
    cariSearchRequest(loading, search, vm) {
      const kriterler = {
        metin1: search.toUpperCase(),
        metin2: this.logoOzelKodModel || "",
        queryKey: "CariHesaplariSpecodeKriterli",
      };
      this.$http
        .post("v1/Dynamic/GetQueryReplaceData", kriterler)
        .then((res) => {
          vm.cariler = JSON.parse(res.data.data.dataJson);
          loading(false);
        })
        .catch((error) => {
          loading(false);
          this.$vs.notify({
            title: "Hata",
            text: "Cari hesapları aranırken bir hata oluştu.",
            color: "danger",
            position: "top-center",
          });
        });
    },
    async listele() {
      if (!this.selectedCari || !this.selectedCari.KOD) {
        this.$vs.notify({
          title: "Uyarı",
          text: "Lütfen bir cari hesap seçiniz.",
          color: "warning",
          position: "top-center",
        });
        return;
      }

      try {
        this.listeleYukleniyor = true;
        this.$vs.loading();

        const kriterler = {
          metin1: this.selectedCari.KOD,
          queryKey: "CariHesapExtre",
        };

        const response = await this.$http.post(
          "v1/Dynamic/GetQueryReplaceData",
          kriterler
        );

        if (response.status === 200) {
          const data = JSON.parse(response.data.data.dataJson);

          this.extreData = data;
          this.listeleYapildi = true;

          // DataSource'u güncelle
          this.dataSource = new DataSource({
            store: new ArrayStore({
              data: data,
              key: "EVRAKNO",
            }),
          });
        }

        this.$vs.loading.close();
        this.listeleYukleniyor = false;
      } catch (error) {
        this.$vs.loading.close();
        this.listeleYukleniyor = false;
        const errorMessage =
          (error.response &&
            error.response.data &&
            error.response.data.Message) ||
          "Cari hesap extresi getirilirken bir hata oluştu.";
        this.$vs.notify({
          title: "Hata",
          text: errorMessage,
          color: "danger",
          position: "top-center",
        });
      }
    },
    formatNumber(value) {
      if (!value && value !== 0) return "0.00";
      return new Intl.NumberFormat("tr-TR", {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
      }).format(value);
    },
    ekraniTemizle() {
      this.selectedCari = null;
      this.extreData = null;
      this.listeleYapildi = false;
      this.dataSource = new DataSource({
        store: new ArrayStore({
          data: [],
          key: "EVRAKNO",
        }),
      });
    },
  },
};
</script>
