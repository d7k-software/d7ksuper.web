<template>
  <div id="profile-page">
    <div class="vx-row">
      <div class="vx-col w-full lg:w-1/12">
        <vs-select
          autocomplete
          class="selectExample w-full"
          label="Yıl Seçimi"
          v-model="selectedYear"
          @input="Listele()"
        >
          <vs-select-item value="2022" text="2022" />
          <vs-select-item value="2023" text="2023" />
          <vs-select-item value="2024" text="2024" />
          <vs-select-item value="2025" text="2025" />
          <vs-select-item value="2026" text="2026" />
          <vs-select-item value="2027" text="2027" />
          <vs-select-item value="2028" text="2028" />
          <vs-select-item value="2029" text="2029" />
          <vs-select-item value="2030" text="2030" />
        </vs-select>
      </div>
      <div class="vx-col w-full lg:w-1/12 mt-5"  >
        <vs-button color="success" class="lg:w-full mt-2" @click="Listele()">Listele</vs-button>
      </div>
      <div class="vx-col w-full lg:w-6/12"></div>
      <div class="vx-col w-full lg:w-2/12" style="margin-top:20px"></div>
      <div class="vx-col w-full lg:w-2/12" style="margin-top:20px">
        <vs-button
          color="danger"
          icon="icon-plus"
          icon-pack="feather"
          class="lg:w-full"
          @click="openPop()"
        >Hedef Ekle</vs-button>
      </div>
      <!--<div class="vx-col w-full lg:w-2/12" style="margin-top:20px">
        <vs-button
          color="primary"
          icon="icon-upload"
          icon-pack="feather"
          class="lg:w-full"
          @click="openExcelImport()"
        >Excel İçe Aktar</vs-button>
      </div>-->
    </div>
    <div class="vx-row" style="margin-top: 20px">
      <div class="vx-col w-full">
        <DxDataGrid
          :data-source="dataSource"
          width="100%"
          :word-wrap-enabled="false"
          key-expr="id"
          :remote-operations="false"
          column-resizing-mode="widget"
          :column-min-width="50"
          :show-borders="true"
          :show-row-lines="true"
          :row-alternation-enabled="true"
          :allow-column-reordering="true"
          :allow-column-resizing="true"
          :column-auto-width="true"
          @row-updated="editRecord"
        >
          <DxEditing
            :allow-updating="true"
            :allow-adding="false"
            :allow-deleting="false"
            mode="cell"
          ></DxEditing>
          <DxColumn data-field="id" caption="id" :visible="false" sort-order="desc" />
          <DxColumn data-field="yil" caption="Yıl" :allow-editing="false" />
          <DxColumn data-field="kanal" caption="Kanal" :allow-editing="false" :group-index="0" />
          <DxColumn data-field="musterikod" caption="Müşteri Kod" :allow-editing="false" />
          <DxColumn data-field="musteriad" caption="Müşteri Ad" :allow-editing="false" />
          <DxColumn data-field="ocak" caption="Ocak" format="#,##0.###" data-type="number" />
          <DxColumn data-field="subat" caption="Şubat" format="#,##0.###" data-type="number" />
          <DxColumn data-field="mart" caption="Mart" format="#,##0.###" data-type="number" />
          <DxColumn data-field="nisan" caption="Nisan" format="#,##0.###" data-type="number" />
          <DxColumn data-field="mayis" caption="Mayıs" format="#,##0.###" data-type="number" />
          <DxColumn data-field="haziran" caption="Haziran" format="#,##0.###" data-type="number" />
          <DxColumn data-field="temmuz" caption="Temmuz" format="#,##0.###" data-type="number" />
          <DxColumn data-field="agustos" caption="Ağustos" format="#,##0.###" data-type="number" />
          <DxColumn data-field="eylul" caption="Eylül" format="#,##0.###" data-type="number" />
          <DxColumn data-field="ekim" caption="Ekim" format="#,##0.###" data-type="number" />
          <DxColumn data-field="kasim" caption="Kasım" format="#,##0.###" data-type="number" />
          <DxColumn data-field="aralik" caption="Aralık" format="#,##0.###" data-type="number" />

          <DxColumn
            width="120px"
            caption="işlemler"
            :allow-editing="false"
            cell-template="islem"
            fixedPosition="right"
          />

          <template #islem="{ data }">
            <div class="vx-row" style="margin: auto; width: 120px; float: left">
              <vx-tooltip text="Sil" style="margin-left: 5px; margin-right: 5px">
                <vs-button
                  radius
                  size="small"
                  color="danger"
                  @click="deleteRow(data.data)"
                  type="filled"
                  icon-pack="feather"
                  icon="icon-trash"
                ></vs-button>
              </vx-tooltip>
            </div>
          </template>

          <DxFilterRow :visible="true" />
          <DxFilterPanel :visible="true" />
          <DxFilterBuilderPopup :position="filterBuilderPopupPosition" />
          <DxHeaderFilter :visible="true" />

          <DxPaging :page-size="20" />

          <DxColumnFixing :enabled="true" />

          <DxColumnChooser :enabled="true" />
          <DxGroupPanel :visible="true" />
          <DxGrouping :auto-expand-all="true" />
          <DxExport :enabled="true" :allow-export-selected-data="true" />

          <DxGroupPanel :visible="true" />
          <DxSearchPanel :visible="true" :highlight-case-sensitive="true" />
          <DxGrouping :auto-expand-all="true" />
          <DxPager :allowed-page-sizes="pageSizes" :show-page-size-selector="true" />
          <DxPaging :page-size="100" />
        </DxDataGrid>
      </div>
    </div>
    <vs-popup class="holamundo" title="Satır Ekle" :active.sync="addPopup">
      <div class="vx-row" style="height: 300px;">
        <div class="vx-col w-full lg:w-6/12">
          <vs-select
            autocomplete
            class="selectExample w-full"
            label="Eklenecek Kanal"
            v-model="selectedChannel"
          >
          <vs-select-item
              :key="index"
              :value="item.KANAL"
              :text="item.KANAL"
              v-for="(item, index) in kanallar"
            />
          </vs-select>
        </div>
        <div class="vx-col w-full lg:w-6/12">
          <label>Müşteri Seç</label>
          <v-select
            label="AD"
            :filterable="false"
            :options="cariler"
            v-model="seciliCari"
            :getOptionLabel="(cariler) => cariler.AD"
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
      <div class="vx-row" style="margin-top:60px">
        <div class="vx-col w-full lg:w-10/12"></div>
        <div class="vx-col w-full lg:w-2/12">
          <vs-button
            color="success"
            icon="icon-plus"
            icon-pack="feather"
            class="lg:w-full"
            @click="addRow()"
          >Ekle</vs-button>
        </div>
      </div>
    </vs-popup>
    <vs-popup class="holamundo" title="Excel İçe Aktar" :active.sync="excelImportPopup">
      <div class="vx-row" style="margin-bottom: 20px;">
        <div class="vx-col w-full">
          <input
            type="file"
            ref="excelFileInput"
            class="hidden"
            accept=".xlsx, .xls"
            @change="handleExcelFileSelect"
          />
          <vs-button
            color="primary"
            icon="icon-folder"
            icon-pack="feather"
            @click="$refs.excelFileInput.click()"
          >Excel Dosyası Seç</vs-button>
          <span v-if="selectedExcelFile" style="margin-left: 10px;">{{ selectedExcelFile.name }}</span>
        </div>
      </div>
      <div class="vx-row" style="margin-top:20px">
        <div class="vx-col w-full lg:w-10/12"></div>
        <div class="vx-col w-full lg:w-2/12">
          <vs-button
            color="success"
            icon="icon-upload"
            icon-pack="feather"
            class="lg:w-full"
            @click="importExcelData()"
            :disabled="!selectedExcelFile"
          >İçe Aktar</vs-button>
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
  DxAsyncRule
} from "devextreme-vue/data-grid";
import { DxScrollView } from "devextreme-vue/scroll-view"; 
import DxButton from "devextreme-vue/button";
import { DxItem } from "devextreme-vue/form";

import DataSource from "devextreme/data/data_source";
import ArrayStore from "devextreme/data/array_store";

import DxCheckBox from "devextreme-vue/check-box";
import { VueContext } from "vue-context";
import GrupPopup from "../grupPopup.vue"; //gruplar için ekleniyor.
import moment from "moment";
import notify from "devextreme/ui/notify";
import vSelect from "vue-select";
export default {
  props: ["url", "comp"],
  components: {
    DxRequiredRule,
    DxEmailRule,
    DxPatternRule,
    DxAsyncRule,
    DxCheckBox,
    DxScrollView,
    DxButton,
    DxDataGrid,
    VueContext,
    GrupPopup,
    DxColumn,
    DxExport,
    DxSelection,
    DxSearchPanel,
    DxFilterBuilderPopup,
    DxItem,
    DxScrolling,
    DxGroupPanel,
    DxEditing,
    DxPopup,
    DxLookup,
    DxForm,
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
    DxPaging,
    DataSource,
    ArrayStore,
    moment,
    vSelect
  },
  data() {
    return {
      selectedYear: 2026,
      pageSizes: [50, 100, 200, 500],
      filterBuilderPopupPosition: {
        of: window,
        at: "top",
        my: "top",
        offset: { y: 10 }
      },
      dataSource: new DataSource({
        store: new ArrayStore({
          data: null,
          key: "ID"
        })
      }),
      hatlar: [],
      selectedChannel: "",
      selectedHat: null,
      addPopup: false,
      seciliCari: [],
      cariler: [],
      kanallar:[],
      excelImportPopup: false,
      selectedExcelFile: null,
    };
  },

  methods: {
    async deleteRow(data) {
      this.$vs.dialog({
        type: "confirm",
        color: "danger",
        title: `Silme`,
        text: "Silmek istediğinizden eminmisiniz.",
        acceptText: "Sil",
        cancelText: "Vazgeç",
        accept: async () => {
          this.$vs.loading();
          var response = await this.$http.delete(
            "ButceHedeflerMusteri/Delete?id=" + data.id
          );
          this.dataSource.store().remove(data.id);
          this.dataSource.reload();
          if (response.status == 200) {
            this.$vs.notify({
              color: "success",
              title: "Başarılı",
              text: "Silme başarılı",
              position: "top-center"
            });
          } else {
            this.$vs.notify({
              color: "danger",
              title: "Hata",
              text: "Silme başarısız",
              position: "top-center"
            });
          }
          this.$vs.loading.close();
        }
      });
    },

    async addRow() {
      var satirlar = this.dataSource.store()._array;
      if (this.seciliCari == "" || this.seciliCari == null) {
        notify("Lütfen Cari Seçiniz !", "error", 2500);
        return;
      }
      for (var i = 0; i < satirlar.length; i++) {
        if (
          satirlar[i].yil == this.selectedYear &&
          satirlar[i].musterikod == this.seciliCari.KOD &&
          satirlar[i].kanal == this.selectedChannel
        ) {
          this.$vs.notify({
            title: "Hata",
            text: "Seçtiğiniz Kanalda Müşteri Zaten Mevcut..!",
            color: "danger",
            position: "top-center"
          });

          return;
        }
      }
      var addModel = {
        yil: this.selectedYear,
        kanal: this.selectedChannel,
        musterikod: this.seciliCari.KOD,
        musteriad: this.seciliCari.AD,
        ocak: 0,
        subat: 0,
        mart: 0,
        nisan: 0,
        mayis: 0,
        haziran: 0,
        temmuz: 0,
        agustos: 0,
        eylul: 0,
        ekim: 0,
        kasim: 0,
        aralik: 0
      };
      this.$http
        .post("ButceHedeflerMusteri/Create", addModel)
        .then(response1 => {
          console.log(response1.data);
          this.dataSource
            .store()
            .insert(response1.data)
            .then(() => this.dataSource.reload());
          this.addPopup = false;
          this.$vs.loading.close();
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
    async openPop() {
      this.seciliCari = [];
      this.selectedHat = "";
      this.selectedChannel = "";
      this.addPopup = true;
    },

    async Listele() {
      try {
        this.dataSource = new DataSource({
          store: new ArrayStore({
            data: null,
            key: "id"
          })
        });
        var response = await this.$http.get(
          "ButceHedeflerMusteri/GetByYil?yil=" + this.selectedYear
        );
        if (response.status == 200) {
          this.dataSource = new DataSource({
            store: new ArrayStore({
              data: response.data,
              key: "id"
            })
          });
        }
        //console.log(response);
        this.$vs.loading.close();
      } catch (e) {}
    },
    async editRecord(e) {
      let editRecordRequest = {
        id: e.data.id,
        yil: e.data.yil,
        kanal: e.data.kanal,
        musterikod: e.data.musterikod,
        musteriad: e.data.musteriad,
        ocak: e.data.ocak,
        subat: e.data.subat,
        mart: e.data.mart,
        nisan: e.data.nisan,
        mayis: e.data.mayis,
        haziran: e.data.haziran,
        temmuz: e.data.temmuz,
        agustos: e.data.agustos,
        eylul: e.data.eylul,
        ekim: e.data.ekim,
        kasim: e.data.kasim,
        aralik: e.data.aralik //para ödeme güncellemesi
      };

      this.$http
        .put("ButceHedeflerMusteri/Update", editRecordRequest)
        .then(response => {
          this.$vs.notify({
            title: "Başarılı",
            text: "Güncellendi.",
            color: "success",
            position: "top-center"
          });
        })
        .catch(error => {
          window.setTimeout(function() {
            e.component.cancelEditData();
          }, 0);
          this.$vs.notify({
            title: "Hata",
            text: error.response.data,
            color: "danger",
            position: "top-center"
          });
        });
    },
    musterionSearch(search, loading) {
      if (search.length >= 4) {
        loading(true);
        search = search.toUpperCase();
        this.musterisearch(loading, search, this);
      }
    },
    musterisearch(loading, search, vm) {
      this.kriterler1 = {
        metin1: search.toUpperCase(),
        queryKey: "CarikodAdSourceLogo"
      };
      this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then(res => {
          vm.cariler = JSON.parse(res.data.data.dataJson);
          loading(false);
        });
    },
    async kanallariGetir() {
      this.kriterler1 = {
        queryKey: "OzelKanallariGetir"
      };
      var response = await this.$http.post(
        "v1/Dynamic/GetQueryReplaceData",
        this.kriterler1
      );
      // console.log(JSON.parse(response.data.data.dataJson));
      this.kanallar = JSON.parse(response.data.data.dataJson);
      //console.log(this.kanallar);
    },
    openExcelImport() {
      this.selectedExcelFile = null;
      this.excelImportPopup = true;
    },
    handleExcelFileSelect(event) {
      const file = event.target.files[0];
      if (file) {
        if (!/\.(xlsx|xls)$/.test(file.name)) {
          this.$vs.notify({
            title: "Hata",
            text: "Sadece .xlsx veya .xls dosyaları desteklenmektedir.",
            color: "danger",
            position: "top-center"
          });
          return;
        }
        this.selectedExcelFile = file;
      }
    },
    importExcelData() {
      if (!this.selectedExcelFile) {
        notify("Lütfen bir Excel dosyası seçiniz!", "error", 2500);
        return;
      }

      this.$vs.loading();
      
      try {
        // XLSX modülünü require ile yükle
        const XLSXLib = require("xlsx");
        
        if (!XLSXLib || typeof XLSXLib.read !== "function") {
          this.$vs.notify({
            title: "Hata",
            text: "XLSX modülü yüklenemedi. Lütfen sayfayı yenileyin.",
            color: "danger",
            position: "top-center"
          });
          this.$vs.loading.close();
          return;
        }

        const reader = new FileReader();
        reader.onload = async (e) => {
        try {
          if (!e.target || !e.target.result) {
            throw new Error("Dosya okuma sonucu alınamadı.");
          }
          
          const data = e.target.result;
          let workbook;
          try {
            // XLSX modülünü kullan
            workbook = XLSXLib.read(data, { type: "array" });
            } catch (readError) {
              console.error("Excel okuma hatası:", readError);
              console.error("Hata detayı:", readError.stack);
              console.error("XLSX modülü:", XLSXLib);
              throw new Error("Excel dosyası okunamadı. Dosya formatını kontrol edin. Hata: " + readError.message);
            }
            
            if (!workbook || !workbook.SheetNames || workbook.SheetNames.length === 0) {
              throw new Error("Excel dosyasında sayfa bulunamadı.");
            }
            
            const firstSheetName = workbook.SheetNames[0];
            const worksheet = workbook.Sheets[firstSheetName];
            
            if (!worksheet) {
              throw new Error("Excel dosyasında veri bulunamadı.");
            }
            
            // Excel'den JSON'a çevir
            const jsonData = XLSXLib.utils.sheet_to_json(worksheet, { header: 1, defval: "" });
            
            if (jsonData.length < 2) {
              this.$vs.notify({
                title: "Hata",
                text: "Excel dosyası boş veya yetersiz veri içeriyor.",
                color: "danger",
                position: "top-center"
              });
              this.$vs.loading.close();
              return;
            }

            // Başlık satırını al (1. satır)
            if (!jsonData[0] || !Array.isArray(jsonData[0])) {
              throw new Error("Excel dosyasında başlık satırı bulunamadı.");
            }
            
            const headers = jsonData[0].map(h => {
              if (h === null || h === undefined) return "";
              return h.toString().trim();
            });
            
            // Başlık kontrolü - Excel formatı: Kanal, Firma Kod, Firma Ad, Ocak, Şubat, ...
            const kanalIndex = headers.findIndex(h => h && h.toLowerCase().trim() === "kanal");
            const firmaKodIndex = headers.findIndex(h => h && (h.toLowerCase().includes("firma") && h.toLowerCase().includes("kod")));
            const firmaAdIndex = headers.findIndex(h => h && (h.toLowerCase().includes("firma") && h.toLowerCase().includes("ad")));
            
            if (kanalIndex === -1 || firmaKodIndex === -1) {
              this.$vs.notify({
                title: "Hata",
                text: "Excel dosyasında 'Kanal' ve 'Firma Kod' sütunları bulunamadı.",
                color: "danger",
                position: "top-center"
              });
              this.$vs.loading.close();
              return;
            }

            // Ay sütunlarını bul - tam eşleşme ile
            const ayIsimleri = ["ocak", "şubat", "mart", "nisan", "mayıs", "haziran", 
                               "temmuz", "ağustos", "eylül", "ekim", "kasım", "aralık"];
            const ayIndeksleri = {};
            
            ayIsimleri.forEach((ay) => {
              // Önce tam eşleşme dene
              let ayIndex = headers.findIndex(h => h && h.toLowerCase().trim() === ay);
              // Tam eşleşme yoksa içeriyor mu kontrol et
              if (ayIndex === -1) {
                ayIndex = headers.findIndex(h => h && h.toLowerCase().includes(ay));
              }
              if (ayIndex !== -1) {
                ayIndeksleri[ay] = ayIndex;
              }
            });
            
            console.log("Sütun indeksleri:", {
              kanal: kanalIndex,
              firmaKod: firmaKodIndex,
              firmaAd: firmaAdIndex,
              aylar: ayIndeksleri
            });

            // Veri satırlarını işle (2. satırdan itibaren)
            const satirlar = this.dataSource.store()._array || [];
            let successCount = 0;
            let errorCount = 0;
            const errors = [];

            for (let i = 1; i < jsonData.length; i++) {
              const row = jsonData[i];
              
              // Boş satırları atla
              if (!row || row.length === 0) {
                continue;
              }

              const kanal = row[kanalIndex] ? row[kanalIndex].toString().trim() : "";
              const musterikod = row[firmaKodIndex] ? row[firmaKodIndex].toString().trim() : "";
              const musteriad = (firmaAdIndex !== -1 && row[firmaAdIndex]) ? row[firmaAdIndex].toString().trim() : "";

              // Kanal ve Firma Kod boşsa satırı atla
              if (!kanal && !musterikod) {
                continue;
              }

              if (!kanal || !musterikod) {
                errorCount++;
                errors.push(`Satır ${i + 1}: Kanal veya Firma Kod boş`);
                continue;
              }

              // Aynı kayıt kontrolü
              const mevcutKayit = satirlar.find(
                s => s.yil == 2026 && 
                     s.musterikod == musterikod && 
                     s.kanal == kanal
              );

              if (mevcutKayit) {
                errorCount++;
                errors.push(`Satır ${i + 1}: ${kanal} kanalında ${musterikod} kodlu müşteri zaten mevcut`);
                continue;
              }

              // Ay değerlerini al (boş ise 0)
              // Excel'den gelen değerleri parse et, boş ise 0
              const getAyDegeri = (ayKey) => {
                const index = ayIndeksleri[ayKey];
                if (index === undefined || index === -1) return 0;
                const value = row[index];
                if (value === null || value === undefined || value === "" || value === " ") {
                  return 0;
                }
                return this.parseNumber(value);
              };

              const ayDegerleri = {
                ocak: getAyDegeri("ocak"),
                subat: getAyDegeri("şubat"),
                mart: getAyDegeri("mart"),
                nisan: getAyDegeri("nisan"),
                mayis: getAyDegeri("mayıs"),
                haziran: getAyDegeri("haziran"),
                temmuz: getAyDegeri("temmuz"),
                agustos: getAyDegeri("ağustos"),
                eylul: getAyDegeri("eylül"),
                ekim: getAyDegeri("ekim"),
                kasim: getAyDegeri("kasım"),
                aralik: getAyDegeri("aralık")
              };

              // Müşteri adını Excel'den al, yoksa backend'den bul
              let finalMusteriAd = musteriad;
              if (!finalMusteriAd || finalMusteriAd === "") {
                try {
                  const cariResponse = await this.$http.post("v1/Dynamic/GetQueryReplaceData", {
                    metin1: musterikod,
                    queryKey: "CarikodAdSourceLogo"
                  });
                  const cariler = JSON.parse(cariResponse.data.data.dataJson);
                  if (cariler && cariler.length > 0) {
                    finalMusteriAd = cariler[0].AD || "";
                  }
                } catch (e) {
                  // Müşteri adı bulunamazsa boş bırak, backend doldurur
                }
              }

              const addModel = {
                yil: 2026,
                kanal: kanal,
                musterikod: musterikod,
                musteriad: finalMusteriAd,
                ...ayDegerleri
              };

              try {
                const response = await this.$http.post("ButceHedeflerMusteri/Create", addModel);
                this.dataSource.store().insert(response.data);
                successCount++;
              } catch (error) {
                errorCount++;
                errors.push(`Satır ${i + 1}: ${(error.response && error.response.data) || error.message}`);
              }
            }

            // Sonuçları göster
            this.dataSource.reload();
            this.excelImportPopup = false;
            this.selectedExcelFile = null;
            this.$refs.excelFileInput.value = null;

            if (successCount > 0) {
              this.$vs.notify({
                title: "Başarılı",
                text: `${successCount} kayıt başarıyla eklendi.`,
                color: "success",
                position: "top-center"
              });
            }

            if (errorCount > 0) {
              this.$vs.notify({
                title: "Uyarı",
                text: `${errorCount} kayıt eklenemedi. Detaylar için konsolu kontrol edin.`,
                color: "warning",
                position: "top-center"
              });
              console.log("Excel import hataları:", errors);
            }

            this.$vs.loading.close();
          } catch (error) {
            console.error("Excel import hatası:", error);
            let errorMessage = "Excel dosyası okunurken bir hata oluştu.";
            if (error.message) {
              errorMessage += " " + error.message;
            }
            if (error.stack) {
              console.error("Hata detayı:", error.stack);
            }
            this.$vs.notify({
              title: "Hata",
              text: errorMessage,
              color: "danger",
              position: "top-center"
            });
            this.$vs.loading.close();
          }
        };

        reader.onerror = (error) => {
          console.error("FileReader hatası:", error);
          this.$vs.notify({
            title: "Hata",
            text: "Dosya okunurken bir hata oluştu. Lütfen dosyayı kontrol edin.",
            color: "danger",
            position: "top-center"
          });
          this.$vs.loading.close();
        };

        reader.readAsArrayBuffer(this.selectedExcelFile);
      } catch (error) {
        console.error("Excel import genel hatası:", error);
        this.$vs.notify({
          title: "Hata",
          text: "Excel import işlemi başarısız: " + (error.message || "Bilinmeyen hata"),
          color: "danger",
          position: "top-center"
        });
        this.$vs.loading.close();
      }
    },
    parseNumber(value) {
      if (value === null || value === undefined || value === "") {
        return 0;
      }
      // String ise temizle ve sayıya çevir
      if (typeof value === "string") {
        value = value.replace(/[^\d.,-]/g, "").replace(",", ".");
      }
      const num = parseFloat(value);
      return isNaN(num) ? 0 : num;
    },
  },
  mounted() {
    this.Listele();
    this.kanallariGetir();
  }
};
</script>

<style lang="scss">
@import "@/assets/scss/vuexy/pages/profile.scss";
</style>
