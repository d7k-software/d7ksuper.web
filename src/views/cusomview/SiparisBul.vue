<template>
  <div class="container-fluid">
    <!-- Filtre Alanı -->
    <div class="card mb-3">
      <div class="card-body">
        <div class="row">
          <!-- Müşteri Kodu -->
          <div class="col-md-3 mb-3">
            <label class="form-label">Müşteri Kodu</label>
            <v-select
              v-model="selectedMusteriKodu"
              :options="musteriListesi"
              :reduce="(option) => option.KOD"
              label="AD"
              placeholder="Müşteri Seçiniz"
              @search="onMusteriSearch"
            >
              <template #option="option">
                <div>{{ option.KOD }} - {{ option.AD }}</div>
              </template>
              <template #selected-option="option">
                <div>{{ option.KOD }} - {{ option.AD }}</div>
              </template>
            </v-select>
          </div>

          <!-- Şase No -->
          <div class="col-md-3 mb-3">
            <label class="form-label">Şase No</label>
            <input
              type="text"
              class="form-control"
              v-model="saseNo"
              placeholder="Şase No"
            />
          </div>

          <!-- Ürün Kodu -->
          <div class="col-md-3 mb-3">
            <label class="form-label">Ürün Kodu</label>
            <input
              type="text"
              class="form-control"
              v-model="urunKodu"
              placeholder="Ürün Kodu"
            />
          </div>

          <!-- Durum Checkboxları ve Listele Butonu -->
          <div class="col-md-3 mb-3">
            <label class="form-label d-block">Durum</label>
            <div class="form-check form-check-inline">
              <input
                class="form-check-input"
                type="radio"
                id="durumAcik"
                value="A"
                v-model="durum"
              />
              <label class="form-check-label" for="durumAcik"> Açık </label>
            </div>
            <div class="form-check form-check-inline">
              <input
                class="form-check-input"
                type="radio"
                id="durumKapali"
                value="K"
                v-model="durum"
              />
              <label class="form-check-label" for="durumKapali"> Kapalı </label>
            </div>
            <div class="form-check form-check-inline">
              <input
                class="form-check-input"
                type="radio"
                id="durumTumu"
                value="T"
                v-model="durum"
              />
              <label class="form-check-label" for="durumTumu"> Tümü </label>
            </div>
            <div class="row mt-2">
              <div class="col-6">
                <vs-button
                  color="primary"
                  type="filled"
                  icon-pack="feather"
                  icon="icon-search"
                  @click="listele"
                  style="width: 100%"
                >
                  Listele
                </vs-button>
              </div>
              <div class="col-6">
                <vs-button
                  color="danger"
                  type="filled"
                  icon-pack="feather"
                  icon="icon-x"
                  @click="temizle"
                  style="width: 100%"
                >
                  Temizle
                </vs-button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Tablo Alanı -->
    <div class="card">
      <div class="card-body">
        <DxDataGrid
          :data-source="dataSource"
          :show-borders="true"
          :column-auto-width="false"
          :allow-column-reordering="true"
          :allow-column-resizing="true"
          height="65vh"
        >
          <DxFilterRow :visible="true" />
          <DxHeaderFilter :visible="true" />
          <DxGroupPanel :visible="true" />
          <DxSearchPanel :visible="true" placeholder="Ara..." />
          <DxColumnChooser :enabled="true" mode="select" />
          <DxColumnFixing :enabled="true" />
          <DxStateStoring
            :enabled="true"
            type="localStorage"
            storage-key="SiparisBulList"
          />
          <DxPaging :page-size="50" />
          <DxPager
            :show-page-size-selector="true"
            :allowed-page-sizes="pageSizes"
            :show-info="true"
            :show-navigation-buttons="true"
          />
          <DxExport :enabled="true" :allow-export-selected-data="true" />
          <DxScrolling mode="virtual" />
          <DxLoadPanel :enabled="true" />

          <!-- Kolonlar -->
          <DxColumn
            :width="140"
            data-field="MUSTERIKODU"
            caption="Müşteri Kodu"
            :allow-editing="false"
            :visible="true"
          />
          <DxColumn
            data-field="MUSTERIADI"
            caption="Müşteri Adı"
            :allow-editing="false"
            :visible="true"
          />
          <DxColumn
            :width="100"
            data-field="SIPNO"
            caption="Sipariş No"
            :allow-editing="false"
            :visible="true"
          />
          <DxColumn
            :width="120"
            data-field="SIPTARIH"
            caption="Sipariş Tarihi"
            data-type="date"
            :allow-editing="false"
            :visible="true"
          />
          <DxColumn
            :width="120"
            data-field="SASENO"
            caption="Şase No"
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
            data-field="AD"
            caption="Ürün Adı"
            :allow-editing="false"
            :visible="true"
          />
          <DxColumn
            :width="140"
            data-field="TESTARIH"
            caption="Termin Tarihi"
            data-type="date"
            :allow-editing="false"
            :visible="true"
          />
          <DxColumn
            :width="140"
            data-field="SIPMIK"
            caption="Sipariş Miktarı"
            data-type="number"
            :allow-editing="false"
            :visible="true"
          />
          <DxColumn
            :width="120"
            data-field="SEVK"
            caption="Sevk"
            data-type="number"
            :allow-editing="false"
            :visible="true"
          />
          <DxColumn
            :width="120"
            data-field="BAKIYE"
            caption="Bakiye"
            data-type="number"
            :allow-editing="false"
            :visible="true"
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
  DxExport,
  DxSelection,
  DxGroupPanel,
  DxGrouping,
  DxFilterRow,
  DxLoadPanel,
  DxColumnFixing,
  DxStateStoring,
  DxHeaderFilter,
  DxFilterPanel,
  DxColumnChooser,
  DxPager,
  DxPaging,
  DxSearchPanel,
  DxScrolling,
} from "devextreme-vue/data-grid";
import DataSource from "devextreme/data/data_source";
import ArrayStore from "devextreme/data/array_store";
import vSelect from "vue-select";
import notify from "devextreme/ui/notify";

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
    DxColumnFixing,
    DxStateStoring,
    DxHeaderFilter,
    DxFilterPanel,
    DxColumnChooser,
    DxPager,
    DxPaging,
    DxSearchPanel,
    DxScrolling,
    vSelect,
  },
  data() {
    return {
      pageSizes: [50, 100, 200, 500],
      selectedMusteriKodu: null,
      saseNo: "",
      urunKodu: "",
      durum: "T",
      musteriListesi: [],
      dataSource: new DataSource({
        store: new ArrayStore({
          data: [],
        }),
      }),
    };
  },
  mounted() {
    this.getMusteriListesi();
  },
  methods: {
    async getMusteriListesi() {
      try {
        this.$vs.loading();
        const request = {
          queryKey: "SiparisBulCariList",
        };
        const response = await this.$http.post(
          "v1/Dynamic/GetQueryReplaceData",
          request
        );

        if (response.data && response.data.data) {
          const dataJson = JSON.parse(response.data.data.dataJson);
          this.musteriListesi = dataJson || [];
        }
      } catch (error) {
        notify(
          "Müşteri listesi yüklenirken hata oluştu: " + error.message,
          "error",
          3000
        );
      } finally {
        this.$vs.loading.close();
      }
    },

    onMusteriSearch(search, loading) {
      // v-select arama işlemi için
      if (search.length) {
        loading(true);
        // Filtreleme işlemi gerekirse buraya eklenebilir
        loading(false);
      }
    },

    async listele() {
      // En az bir kriter kontrolü
      if (!this.selectedMusteriKodu && !this.saseNo && !this.urunKodu) {
        notify(
          "En az bir kriter giriniz! (Müşteri Kodu, Şase No veya Ürün Kodu)",
          "warning",
          3000
        );
        return;
      }

      try {
        this.$vs.loading();

        const request = {
          queryKey: "SiparisBulList",
          metin1: this.selectedMusteriKodu || "",
          metin2: this.saseNo || "",
          metin3: this.urunKodu || "",
          metin4: this.durum || "T",
        };

        const response = await this.$http.post(
          "v1/Dynamic/GetQueryReplaceData",
          request
        );

        if (response.data && response.data.data) {
          const dataJson = JSON.parse(response.data.data.dataJson);

          if (dataJson && dataJson.length > 0) {
            // Veriyi tabloya yükle
            this.dataSource = new DataSource({
              store: new ArrayStore({
                data: dataJson,
              }),
            });

            notify(dataJson.length + " kayıt bulundu.", "success", 2000);
          } else {
            this.dataSource = new DataSource({
              store: new ArrayStore({
                data: [],
              }),
            });
            notify("Kayıt bulunamadı.", "warning", 2000);
          }
        }
      } catch (error) {
        notify("Veri yüklenirken hata oluştu: " + error.message, "error", 3000);
      } finally {
        this.$vs.loading.close();
      }
    },

    temizle() {
      this.selectedMusteriKodu = null;
      this.saseNo = "";
      this.urunKodu = "";
      this.durum = "T";
      this.dataSource = new DataSource({
        store: new ArrayStore({
          data: [],
        }),
      });
      notify("Filtreler temizlendi.", "success", 1500);
    },
  },
};
</script>

<style scoped>
.form-label {
  font-weight: 600;
  margin-bottom: 0.5rem;
}

.card {
  box-shadow: 0 4px 24px 0 rgba(34, 41, 47, 0.1);
  border-radius: 0.5rem;
}
</style>
