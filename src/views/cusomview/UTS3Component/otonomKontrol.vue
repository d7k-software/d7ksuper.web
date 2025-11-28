<template>
    <div class="vx-row mt-1">
      <!-- Sol Taraf: Liste (3/1 genişlik) -->
      <div class="vx-col w-1/3">
        <!-- EVRAK KAYDET Butonu -->
        <div class="list-header">
          <button class="btn-kaydet-evrak-list" @click="confirmKaydetEvrak">
            EVRAK KAYDET
          </button>
        </div>
        
        <div class="bakim-list-container">
          <div
            v-for="(item, index) in list"
            :key="index"
            class="bakim-list-item"
            :class="{ 'selected': selectedItemIndex === index }"
            @click="selectItem(item)"
          >
            <div class="bakim-item-tanim">{{ item.TANIM }}</div>
            <div class="bakim-item-durum">
              <span class="durum-badge" :class="getDurumClass(item.DURUM)">
                {{ item.DURUM || '-' }}
              </span>
            </div>
          </div>
        </div>
      </div>
  
      <!-- Sağ Taraf: Resim ve Detay (2/3 genişlik) -->
      <div class="vx-col w-2/3">
        <div class="bakim-detail-container">
          
          <h3>
            Bakım Bilgileri: 
            <span class="bakim-zamani-text" v-if="getBakimZamaniText()">
              {{ getBakimZamaniText() }}
            </span>
          </h3>
         
        
          <!-- Üst Kısım: Resim -->
          <div class="bakim-image-container">
            <img
              v-if="selectedItem && selectedItem.RESIMYOL && !imageError"
              :src="selectedItem.RESIMYOL"
              alt="Bakım Resmi"
              class="bakim-image"
              @error="handleImageError"
              @load="imageError = false"
            />
            <div v-else class="bakim-image-placeholder">
              <span>Resim Yok</span>
            </div>
          </div>
  
          <!-- İleri/Geri Butonları -->
          <div class="navigation-buttons-section" v-if="selectedItem">
            <div class="navigation-buttons">
              <button class="btn-nav btn-geri" @click="geriSatir" :disabled="!canGoPrevious">
                ← GERİ
              </button>
              <button class="btn-nav btn-ileri" @click="ileriSatir" :disabled="!canGoNext">
                İLERİ →
              </button>
            </div>
          </div>
  
          <!-- Alt Kısım: Detaylar -->
          <div class="bakim-detail-content" v-if="selectedItem">
            <!-- TANIM -->
            <div class="detail-section">
              <div class="detail-tanim">{{ selectedItem.TANIM }}</div>
            </div>
  
            <!-- OK/NOK Tipi -->
            <div v-if="isOkNokType" class="detail-section">
              <div class="detail-label">Kontrol Durumu:</div>
              <div class="button-group">
                <button
                  class="btn-ok"
                  :class="{ 'active': selectedItemDurum === 'OK' }"
                  @click="selectOkNok('OK')"
                >
                  OK
                </button>
                <button
                  class="btn-nok"
                  :class="{ 'active': selectedItemDurum === 'NOK' }"
                  @click="selectOkNok('NOK')"
                >
                  NOK
                </button>
              </div>
              
              <!-- Açıklama (NOK seçilirse zorunlu) -->
              <div v-if="selectedItemDurum === 'NOK'" class="aciklama-section">
                <label class="detail-label required">Açıklama:</label>
                <textarea
                  v-model="aciklama"
                  class="aciklama-input"
                  :class="{ 'error': showAciklamaError }"
                  placeholder="Lütfen açıklama giriniz..."
                  rows="3"
                  @input="showAciklamaError = false"
                ></textarea>
                <span v-if="showAciklamaError" class="error-text">Açıklama zorunludur!</span>
              </div>
            </div>
  
            <!-- ÖLÇÜM Tipi -->
            <div v-if="isOlcumType" class="detail-section">
              <div class="olcum-header">
                <div class="detail-label">Ölçüm Değerleri:</div>
                <div class="olcum-info">
                  <span class="info-item">Hedef: <strong>{{ selectedItem.HEDEF }}</strong></span>
                  <span class="info-item">Tolerans: <strong>±{{ selectedItem.TOLERANS }}</strong></span>
                  <span class="info-item">Ölçüm Sayısı: <strong>{{ selectedItem.OLCUMSAYISI }}</strong></span>
                </div>
              </div>
              
              <!-- DGR Input Alanları (OLCUMSAYISI kadar aktif) -->
              <div class="dgr-inputs">
                <div
                  v-for="(dgrValue, index) in dgrValues"
                  :key="index"
                  class="dgr-input-item"
                  :class="{ 'disabled': index >= activeDgrCount }"
                >
                  <label class="dgr-label">{{ getDgrLabel(index) }}:</label>
                  <input
                    type="number"
                    v-model.number="dgrValues[index]"
                    :disabled="index >= activeDgrCount"
                    class="dgr-input"
                    :placeholder="`${selectedItem.HEDEF} ± ${selectedItem.TOLERANS}`"
                    step="0.01"
                  />
                </div>
              </div>
  
              <!-- Ölçüm Tipi Bilgisi -->
              <div v-if="selectedItem.OLCDEGER" class="detail-info">
                <span class="info-badge">{{ selectedItem.OLCDEGER }}</span>
              </div>
  
              <!-- Ölçüm Durumu Gösterimi -->
              <div v-if="selectedItem.DURUM" class="detail-status">
                <span class="status-badge" :class="getDurumClass(selectedItem.DURUM)">
                  Durum: {{ selectedItem.DURUM }}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
  
      <!-- Eksikler Dialog -->
      <vs-popup
        classContent="popup-example"
        :title="dialogTitle"
        :active.sync="showDialog"
      >
        <div class="dialog-content">
          <p class="dialog-message">{{ dialogMessage }}</p>
          <ul class="dialog-list">
            <li v-for="(error, index) in dialogErrors" :key="index" class="dialog-error-item">
              {{ error }}
            </li>
          </ul>
          <div class="dialog-buttons">
            <vs-button color="primary" type="filled" @click="showDialog = false">
              TAMAM
            </vs-button>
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
    DxAsyncRule,
  } from "devextreme-vue/data-grid";
  import moment from "moment";
  import notify from "devextreme/ui/notify";
  import { BTabs, BTab } from "bootstrap-vue";
  import DxButton from "devextreme-vue/button";
  import { DxItem } from "devextreme-vue/form";
  import DataSource from "devextreme/data/data_source";
  import ArrayStore from "devextreme/data/array_store";
  import vSelect from "vue-select";
  import DxDateBox from "devextreme-vue/date-box";
  export default {
    props: {
      makine: {
        type: Object,
      },
      mps: {
        type: Object,
      },
      degerler: {
        type: [String, Object],
      },
     
    },
    components: {
      DxDateBox,
      vSelect,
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
    },
    data() {
      return {
        list: [],
        selectedItem: null,
        selectedItemIndex: -1, // Seçili item'ın index'i
        imageError: false,
        selectedItemDurum: null, // OK/NOK seçimi
        aciklama: "", // NOK seçilirse açıklama
        dgrValues: [null, null, null, null, null], // DGR1-5 değerleri
        showAciklamaError: false,
        showDialog: false,
        dialogTitle: "",
        dialogMessage: "",
        dialogErrors: [],
  
        pageSizes: [10, 20, 40, 50],
        selectedKod: "",
        selectedAd: "",
        barcode: "",
        prodPopup: false,
        urunKod: "",
        bakimZamani: "",
        sayacId: null,
          evrakKod: "", 
          lsttur :"",
      };
    },
    created() {
      // degerler prop'unu parse et
      this.parseDegerler();
    },
    computed: {
      isOkNokType() {
        return this.selectedItem && this.selectedItem.KNTTUR === "OK/NOK";
      },
      isOlcumType() {
        return this.selectedItem && this.selectedItem.KNTTUR === "OLCUM";
      },
      activeDgrCount() {
        if (!this.selectedItem || !this.selectedItem.OLCUMSAYISI) return 0;
        return Math.min(parseInt(this.selectedItem.OLCUMSAYISI), 5);
      },
      currentItemIndex() {
        return this.selectedItemIndex;
      },
      canGoPrevious() {
        return this.selectedItemIndex > 0;
      },
      canGoNext() {
        return this.selectedItemIndex >= 0 && this.selectedItemIndex < this.list.length - 1;
      },
    },
    watch: {
      degerler: {
        handler() {
          this.parseDegerler();
        },
        immediate: true,
      },
      selectedItem: {
        handler(newItem) {
          if (newItem) {
            // Seçili item değiştiğinde değerleri sıfırla ve mevcut değerleri yükle
            this.selectedItemDurum = newItem.DURUM || null;
            this.aciklama = newItem.ACIKLAMA || "";
            this.dgrValues = [
              newItem.DGR1 !== null && newItem.DGR1 !== undefined ? newItem.DGR1 : null,
              newItem.DGR2 !== null && newItem.DGR2 !== undefined ? newItem.DGR2 : null,
              newItem.DGR3 !== null && newItem.DGR3 !== undefined ? newItem.DGR3 : null,
              newItem.DGR4 !== null && newItem.DGR4 !== undefined ? newItem.DGR4 : null,
              newItem.DGR5 !== null && newItem.DGR5 !== undefined ? newItem.DGR5 : null,
            ];
            this.showAciklamaError = false;
          }
        },
        immediate: true,
      },
      dgrValues: {
        handler(newValues) {
          // Ölçüm değerleri değiştiğinde item'a kaydet ve tolerans kontrolü yap
          if (this.selectedItem && this.isOlcumType) {
            this.saveDgrValuesToItem(newValues);
            this.checkTolerans();
          }
        },
        deep: true,
      },
      aciklama: {
        handler(newValue) {
          // Açıklama değiştiğinde item'a kaydet
          if (this.selectedItem) {
            this.selectedItem.ACIKLAMA = newValue;
          }
        },
      },
    },
    methods: {
      
      parseDegerler() {
        if (!this.degerler || typeof this.degerler !== "string") {
          return;
        }
  
        // degerler string'ini æ karakteri ile split et
        const degerlerArray = this.degerler.split("æ");
  
        //   Index 2'teki değer urunKod (trimli)
        if (degerlerArray.length > 2) {
          this.urunKod = degerlerArray[1] ? degerlerArray[1].trim() : "";
            }
        if (degerlerArray.length > 3) {
          this.lsttur = degerlerArray[2] ? degerlerArray[2].trim() : "";
        }
  
        // Index 4'teki değer bakimZamani (trimli)
        if (degerlerArray.length > 4) {
          this.bakimZamani = degerlerArray[3] ? degerlerArray[3].trim() : "";
        }
  
        if (degerlerArray.length > 5) {
          this.evrakKod = degerlerArray[4] ? degerlerArray[4].trim() : "";
        }
  
         
  
        // Parse işlemi sonrası bakimList metodunu çağır
        if (this.makine) {
          this.bakimList();
        }
      },
      async bakimList() {
        this.list = [];
        this.$vs.loading();
        this.kriterler1 = {
          metin1: this.makine.TEZGAH,
          metin2: this.lsttur,
          metin3: this.evrakKod,
          queryKey: "Uts3OtonomBakimListeGetir",
        };
        this.$http
          .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
          .then((response) => {
            this.$vs.loading.close();
            if (response.status == 200) {
              var satirlar = JSON.parse(response.data.data.dataJson);
              if (satirlar.length > 0) {
                this.list = satirlar;
                // İlk satırı otomatik seç (liste render olduktan sonra)
                this.$nextTick(() => {
                  if (this.list.length > 0 && this.selectedItemIndex === -1) {
                    // selectItem metodunu kullanarak seçim yap (doğru referans için)
                    this.selectItem(this.list[0], true); // true: ilk yükleme, saveCurrentItemValues çağırma
                  }
                });
              }
            }
          })
          .catch((error) => {
            this.$vs.loading.close();
            this.$vs.notify({
              title: "Hata",
              text: error.response.data,
              color: "danger",
              position: "top-center",
            });
          });
      },
      selectItem(item, skipSave = false) {
        // Önce mevcut item'ın değerlerini kaydet (ilk yükleme hariç)
        if (!skipSave) {
          this.saveCurrentItemValues();
        }
        
        // Item'ın index'ini bul
        const index = this.list.findIndex(listItem => listItem === item);
        
        this.selectedItem = item;
        this.selectedItemIndex = index >= 0 ? index : -1;
        this.imageError = false; // Yeni seçimde resim hatasını sıfırla
      },
      selectOkNok(durum) {
        this.selectedItemDurum = durum;
        
        // Mevcut satırın değerlerini önce kaydet (OK/NOK seçimi için)
        if (this.selectedItem) {
          this.selectedItem.DURUM = durum;
          this.selectedItem.ACIKLAMA = durum === 'OK' ? "" : this.aciklama;
          
          // Liste içindeki item'ı da güncelle
          const index = this.list.findIndex(item => item === this.selectedItem);
          if (index !== -1) {
            // Vue reactivity için array'i güncelle
            this.$set(this.list[index], 'DURUM', durum);
            this.$set(this.list[index], 'ACIKLAMA', durum === 'OK' ? "" : this.aciklama);
          }
        }
        
        // NOK seçilirse açıklama zorunlu, OK seçilirse açıklamayı temizle
        if (durum === 'OK') {
          this.aciklama = "";
          this.showAciklamaError = false;
          
          // OK seçildiğinde, son satır değilse bir sonraki satıra geç
          this.$nextTick(() => {
            if (this.canGoNext) {
              this.ileriSatir();
            }
          });
        } else if (durum === 'NOK') {
          // NOK seçildiğinde açıklama alanını göster
          this.showAciklamaError = false;
        }
      },
      getDgrLabel(index) {
        return `DGR${index + 1}`;
      },
      getBakimZamaniText() {
        if (!this.bakimZamani) return "";
        
        const bakimZamaniUpper = this.bakimZamani.toUpperCase().trim();
        
        if (bakimZamaniUpper === "A") {
          return "Aylık Bakım Zamanı";
        } else if (bakimZamaniUpper === "Y") {
          return "Yıllık Bakım Zamanı";
        } else if (bakimZamaniUpper === "G") {
          return "Günlük Bakım Zamanı";
        }else if (bakimZamaniUpper === "H") {
          return "Haftalık Bakım Zamanı";
        }
        
        return "";
      },
      getDurumClass(durum) {
        if (!durum) return 'durum-empty';
        const durumUpper = durum.toUpperCase();
        if (durumUpper === 'OK' || durumUpper === 'TAMAM') {
          return 'durum-ok';
        } else if (durumUpper === 'NOK' || durumUpper === 'HATA') {
          return 'durum-nok';
        }
        return 'durum-default';
      },
      handleImageError() {
        // Resim yüklenemezse placeholder göster
        this.imageError = true;
      },
      saveDgrValuesToItem(values) {
        // DGR değerlerini selectedItem'a kaydet
        if (this.selectedItem) {
          // Önce selectedItem'ın index'ini bul (referans eşleşmesi için)
          const index = this.list.findIndex(item => item === this.selectedItem);
          
          // Eğer referans eşleşmesi bulunamazsa, selectedItemIndex'i kullan
          const targetIndex = index !== -1 ? index : this.selectedItemIndex;
          
          if (targetIndex === -1 || !this.list[targetIndex]) {
            return; // Geçerli bir index yoksa çık
          }
          
          // DGR değerlerini selectedItem'a kaydet
          this.selectedItem.DGR1 = values[0] !== null && values[0] !== undefined ? values[0] : null;
          this.selectedItem.DGR2 = values[1] !== null && values[1] !== undefined ? values[1] : null;
          this.selectedItem.DGR3 = values[2] !== null && values[2] !== undefined ? values[2] : null;
          this.selectedItem.DGR4 = values[3] !== null && values[3] !== undefined ? values[3] : null;
          this.selectedItem.DGR5 = values[4] !== null && values[4] !== undefined ? values[4] : null;
          
          // Liste içindeki item'ı da güncelle (Vue reactivity için)
          const listItem = this.list[targetIndex];
          this.$set(listItem, 'DGR1', this.selectedItem.DGR1);
          this.$set(listItem, 'DGR2', this.selectedItem.DGR2);
          this.$set(listItem, 'DGR3', this.selectedItem.DGR3);
          this.$set(listItem, 'DGR4', this.selectedItem.DGR4);
          this.$set(listItem, 'DGR5', this.selectedItem.DGR5);
        }
      },
      checkTolerans() {
        // Ölçüm değerlerinin tolerans içinde olup olmadığını kontrol et
        if (!this.selectedItem || !this.isOlcumType) return;
        
        const hedef = parseFloat(this.selectedItem.HEDEF);
        const tolerans = parseFloat(this.selectedItem.TOLERANS);
        
        if (isNaN(hedef) || isNaN(tolerans)) return;
        
        const minDeger = hedef - tolerans;
        const maxDeger = hedef + tolerans;
        
        let allInTolerans = true;
        let allValuesEntered = true;
        
        // Aktif DGR değerlerini kontrol et
        for (let i = 0; i < this.activeDgrCount; i++) {
          const dgrValue = this.dgrValues[i];
          
          // Eğer değer girilmemişse
          if (dgrValue === null || dgrValue === undefined || dgrValue === "") {
            allValuesEntered = false;
            continue; // Bu değeri atla, diğerlerini kontrol et
          }
          
          const value = parseFloat(dgrValue);
          if (isNaN(value)) {
            // Geçersiz değer varsa NOK
            allInTolerans = false;
            break;
          } else {
            // Değer tolerans dışındaysa NOK
            if (value < minDeger || value > maxDeger) {
              allInTolerans = false;
              break;
            }
          }
        }
        
        // Eğer tüm değerler girilmemişse ama girilen değerlerden biri tolerans dışındaysa NOK yap
        if (!allValuesEntered && !allInTolerans) {
          const newDurum = "NOK";
          if (this.selectedItem.DURUM !== newDurum) {
            this.selectedItem.DURUM = newDurum;
            this.selectedItemDurum = newDurum;
            
            const index = this.list.findIndex(item => item === this.selectedItem);
            if (index !== -1) {
              this.list[index].DURUM = newDurum;
            }
          }
          return;
        }
        
        // Tüm değerler girilmişse durumu güncelle
        if (allValuesEntered) {
          // Durumu güncelle: Tüm aktif değerler girilmiş ve tolerans içindeyse OK, değilse NOK
          const newDurum = allInTolerans ? "OK" : "NOK";
          
          // Durumu güncelle
          if (this.selectedItem.DURUM !== newDurum) {
            this.selectedItem.DURUM = newDurum;
            this.selectedItemDurum = newDurum;
            
            // Liste içindeki item'ı da güncelle (Vue reactivity için)
            // Önce selectedItem'ın index'ini bul (referans eşleşmesi için)
            const index = this.list.findIndex(item => item === this.selectedItem);
            
            // Eğer referans eşleşmesi bulunamazsa, selectedItemIndex'i kullan
            const targetIndex = index !== -1 ? index : this.selectedItemIndex;
            
            if (targetIndex !== -1 && this.list[targetIndex]) {
              this.$set(this.list[targetIndex], 'DURUM', newDurum);
            }
          }
          
          // Ölçüm değerlerini ve durumu kaydet
          this.saveCurrentItemValues();
        }
      },
      saveCurrentItemValues() {
        // Mevcut item'ın değerlerini kaydet
        if (this.selectedItem) {
          // Önce selectedItem'ın index'ini bul (referans eşleşmesi için)
          const index = this.list.findIndex(item => item === this.selectedItem);
          
          // Eğer referans eşleşmesi bulunamazsa, selectedItemIndex'i kullan
          const targetIndex = index !== -1 ? index : this.selectedItemIndex;
          
          if (targetIndex === -1 || !this.list[targetIndex]) {
            return; // Geçerli bir index yoksa çık
          }
          
          // Liste içindeki item'ı güncelle (referans tutarlılığı için)
          const listItem = this.list[targetIndex];
          
          if (this.isOkNokType) {
            // OK/NOK tipi için durum ve açıklamayı kaydet
            this.selectedItem.DURUM = this.selectedItemDurum;
            this.selectedItem.ACIKLAMA = this.aciklama;
            
            // Vue reactivity için $set kullan
            this.$set(listItem, 'DURUM', this.selectedItem.DURUM);
            this.$set(listItem, 'ACIKLAMA', this.selectedItem.ACIKLAMA);
          } else if (this.isOlcumType) {
            // Ölçüm tipi için DGR değerlerini kaydet
            this.saveDgrValuesToItem(this.dgrValues);
            
            // Ölçüm tipi için durumu da kaydet
            // checkTolerans tarafından set edilmiş olabilir, yine de listeye kaydet
            const durumToSave = this.selectedItem.DURUM || this.selectedItemDurum;
            if (durumToSave) {
              // Vue reactivity için $set kullan
              this.$set(listItem, 'DURUM', durumToSave);
              // selectedItem.DURUM'u da güncelle (tutarlılık için)
              if (!this.selectedItem.DURUM) {
                this.selectedItem.DURUM = durumToSave;
              }
            }
          }
        }
      },
      validateCurrentItem() {
        // Mevcut satırın geçerli olup olmadığını kontrol et
        if (!this.selectedItem) {
          return { valid: false, message: "Lütfen bir satır seçiniz!" };
        }
        
        this.saveCurrentItemValues();
        
        // OK/NOK tipi için kontrol
        if (this.isOkNokType) {
          if (!this.selectedItemDurum || (this.selectedItemDurum !== "OK" && this.selectedItemDurum !== "NOK")) {
            return { valid: false, message: "Lütfen OK veya NOK seçiniz!" };
          }
          if (this.selectedItemDurum === 'NOK' && !this.aciklama.trim()) {
            return { valid: false, message: "NOK seçildiğinde açıklama zorunludur!" };
          }
        }
        
        // Ölçüm tipi için kontrol
        if (this.isOlcumType) {
          const olcumSayisi = parseInt(this.selectedItem.OLCUMSAYISI) || 0;
          for (let j = 0; j < Math.min(olcumSayisi, 5); j++) {
            const dgrKey = `DGR${j + 1}`;
            const dgrValue = this.selectedItem[dgrKey];
            
            if (dgrValue === null || dgrValue === undefined || dgrValue === "") {
              return { valid: false, message: "Tüm ölçüm değerleri girilmelidir!" };
            }
          }
          
          if (!this.selectedItem.DURUM || (this.selectedItem.DURUM !== "OK" && this.selectedItem.DURUM !== "NOK")) {
            return { valid: false, message: "Ölçüm durumu belirlenmelidir!" };
          }
        }
        
        return { valid: true };
      },
      ileriSatir() {
        // Önce mevcut satırın değerlerini kaydet
        this.saveCurrentItemValues();
        
        // Mevcut satırı validasyon yap
        const validation = this.validateCurrentItem();
        
        if (!validation.valid) {
          this.$vs.notify({
            title: "Uyarı",
            text: validation.message,
            color: "warning",
            position: "top-center",
            time: 3000,
          });
          return;
        }
        
        // Sonraki satıra geç
        const currentIndex = this.currentItemIndex;
        if (currentIndex >= 0 && currentIndex < this.list.length - 1) {
          this.selectItem(this.list[currentIndex + 1], true);
          
          // Liste scroll işlemi için
          this.$nextTick(() => {
            const listContainer = this.$el.querySelector('.bakim-list-container');
            const selectedElement = this.$el.querySelector('.bakim-list-item.selected');
            if (listContainer && selectedElement) {
              selectedElement.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
            }
          });
        }
      },
      geriSatir() {
        // Önceki satıra geç
        const currentIndex = this.currentItemIndex;
        if (currentIndex > 0) {
          // Mevcut satırın değerlerini kaydet (validasyon olmadan)
          this.saveCurrentItemValues();
          
          this.selectItem(this.list[currentIndex - 1], true);
          
          // Liste scroll işlemi için
          this.$nextTick(() => {
            const listContainer = this.$el.querySelector('.bakim-list-container');
            const selectedElement = this.$el.querySelector('.bakim-list-item.selected');
            if (listContainer && selectedElement) {
              selectedElement.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
            }
          });
        }
      },
      prepareJsonData() {
        // Liste verilerini JSON formatına çevir
        const jsonData = this.list.map(item => {
          return {
            KOD: this.evrakKod || "",
            TANIM: item.TANIM || "",
            OKDRM: item.DURUM === "OK" ? 1 : (item.DURUM === "NOK" ? 0 : null),
            KNTTUR: item.KNTTUR || "",
            HEDEF: item.HEDEF !== null && item.HEDEF !== undefined ? parseFloat(item.HEDEF) : null,
            TOLERANS: item.TOLERANS !== null && item.TOLERANS !== undefined ? parseFloat(item.TOLERANS) : null,
            TEZGAH: (this.makine && this.makine.TEZGAH) ? this.makine.TEZGAH : "",
            ACK: item.ACIKLAMA || "",
            OLCUMSAYISI: item.OLCUMSAYISI !== null && item.OLCUMSAYISI !== undefined ? parseInt(item.OLCUMSAYISI) : null,
            OPRT: (this.makine && this.makine.OPERATOR) ? this.makine.OPERATOR : "",
            BKZAMANI: item.BKZAMANI || "",
            LSTTUR: item.LSTTUR || "",
            MPSNO: (this.mps && this.mps.MPSNO) ? this.mps.MPSNO : "",
            OLCDEGER: item.OLCDEGER || "",
            VRDID: (this.makine && this.makine.VRDID !== null && this.makine.VRDID !== undefined) ? parseInt(this.makine.VRDID) : null,
            ALTID: (this.makine && this.makine.ALTID !== null && this.makine.ALTID !== undefined) ? parseInt(this.makine.ALTID) : null,
            DGR1: item.DGR1 !== null && item.DGR1 !== undefined ? parseFloat(item.DGR1) : null,
            DGR2: item.DGR2 !== null && item.DGR2 !== undefined ? parseFloat(item.DGR2) : null,
            DGR3: item.DGR3 !== null && item.DGR3 !== undefined ? parseFloat(item.DGR3) : null,
            DGR4: item.DGR4 !== null && item.DGR4 !== undefined ? parseFloat(item.DGR4) : null,
            DGR5: item.DGR5 !== null && item.DGR5 !== undefined ? parseFloat(item.DGR5) : null,
          };
        });
        
        return jsonData;
      },
      confirmKaydetEvrak() {
        // Onay dialog'u göster
        this.$vs.dialog({
          type: "confirm",
          color: "primary",
          title: "Evrak Kaydet",
          text: "Evrakı kaydetmek istiyor musunuz?",
          acceptText: "Evet",
          cancelText: "Hayır",
          accept: () => {
            this.kaydetEvrak();
          },
        });
      },
      async kaydetEvrak() {
        // Önce mevcut item'ın değerlerini kaydet
        this.saveCurrentItemValues();
        
        // Validasyon kontrolü
        if (!this.validateForm()) {
          return;
        }
        
        // Tüm listeyi kontrol et ve eksikleri uyar
        let hasError = false;
        let errorMessages = [];
        
        for (let i = 0; i < this.list.length; i++) {
          const item = this.list[i];
          
          // OK/NOK tipi için kontrol
          if (item.KNTTUR === "OK/NOK") {
            if (!item.DURUM || (item.DURUM !== "OK" && item.DURUM !== "NOK")) {
              hasError = true;
              errorMessages.push(`${i + 1}. satır: OK/NOK seçimi yapılmamış`);
            } else if (item.DURUM === "NOK" && (!item.ACIKLAMA || !item.ACIKLAMA.trim())) {
              hasError = true;
              errorMessages.push(`${i + 1}. satır: NOK seçilmiş ancak açıklama girilmemiş`);
            }
          }
          
          // Ölçüm tipi için kontrol
          if (item.KNTTUR === "OLCUM") {
            const olcumSayisi = parseInt(item.OLCUMSAYISI) || 0;
            let allValuesEntered = true;
            let hasInvalidValue = false;
            
            for (let j = 0; j < Math.min(olcumSayisi, 5); j++) {
              const dgrKey = `DGR${j + 1}`;
              const dgrValue = item[dgrKey];
              
              if (dgrValue === null || dgrValue === undefined || dgrValue === "") {
                allValuesEntered = false;
                break;
              }
            }
            
            if (!allValuesEntered) {
              hasError = true;
              errorMessages.push(`${i + 1}. satır: Tüm ölçüm değerleri girilmemiş`);
            }
            
            if (!item.DURUM || (item.DURUM !== "OK" && item.DURUM !== "NOK")) {
              hasError = true;
              errorMessages.push(`${i + 1}. satır: Ölçüm durumu belirlenmemiş`);
            }
          }
        }
        
        if (hasError) {
          // Dialog göster
          this.dialogTitle = "Eksik Bilgiler";
          this.dialogMessage = "Tüm satırlar tamamlanmamış. Lütfen eksikleri tamamlayın:";
          this.dialogErrors = errorMessages;
          this.showDialog = true;
          return;
        }
        
        // JSON verisini hazırla
        const jsonData = this.prepareJsonData();
  
       
         
        var sayac = await this.$http.get(
          "Sayac/Generate?count=1&name=OTONOMBAKIMSAYACUTS3"
        );
        this.sayacId = sayac.data[0]; 
        // İstek modelini hazırla
        const requestModel = {
          metin1: JSON.stringify(jsonData),
          metin2: this.sayacId ? this.sayacId.toString() : "",
          queryKey: "Uts3OtonomBakimKaydet",
        };
       
        this.$vs.loading();
        this.$http
          .post("v1/Dynamic/GetQueryReplaceData", requestModel)
          .then((response) => {
            this.$vs.loading.close();
            if (response.status == 200) {
              this.$vs.notify({
                title: "Başarılı",
                text: "Tüm evrak kaydı tamamlandı.",
                color: "success",
                position: "top-center",
                time: 3000,
              });
              this.$emit("some-event"); 
             
            }
          })
          .catch((error) => {
            this.$vs.loading.close();
            let errorMessage = "Kayıt işlemi sırasında hata oluştu.";
            if (error.response && error.response.data) {
              errorMessage = error.response.data.Message || error.response.data || errorMessage;
            }
            this.$vs.notify({
              title: "Hata",
              text: errorMessage,
              color: "danger",
              position: "top-center",
              time: 5000,
            });
          });
      },
      validateForm() {
        // Form validasyonu
        if (this.isOkNokType) {
          if (!this.selectedItemDurum) {
            this.$vs.notify({
              title: "Uyarı",
              text: "Lütfen OK veya NOK seçiniz!",
              color: "warning",
              position: "top-center",
            });
            return false;
          }
          if (this.selectedItemDurum === 'NOK' && !this.aciklama.trim()) {
            this.showAciklamaError = true;
            this.$vs.notify({
              title: "Uyarı",
              text: "NOK seçildiğinde açıklama zorunludur!",
              color: "warning",
              position: "top-center",
            });
            return false;
          }
        }
        return true;
      },
    },
  };
  </script>
  <style scoped>
  .list-header {
    margin-bottom: 12px;
  }
  
  .bakim-list-container {
    height: calc(100vh - 280px);
    overflow-y: auto;
    border: 1px solid #e0e0e0;
    border-radius: 4px;
    padding: 8px;
    background-color: #f9f9f9;
  }
  
  .bakim-list-item {
    padding: 12px;
    margin-bottom: 8px;
    background-color: #ffffff;
    border: 1px solid #e0e0e0;
    border-radius: 4px;
    cursor: pointer;
    transition: all 0.2s ease;
  }
  
  .bakim-list-item:hover {
    background-color: #f5f5f5;
    border-color: #007bff;
    box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
  }
  
  .bakim-list-item.selected {
    background-color: #e3f2fd;
    border-color: #2196f3;
    box-shadow: 0 2px 8px rgba(33, 150, 243, 0.3);
  }
  
  .bakim-item-tanim {
    font-size: 14px;
    font-weight: 500;
    color: #333;
    margin-bottom: 8px;
    line-height: 1.4;
  }
  
  .bakim-item-durum {
    display: flex;
    align-items: center;
  }
  
  .durum-badge {
    padding: 4px 8px;
    border-radius: 4px;
    font-size: 12px;
    font-weight: 600;
    display: inline-block;
  }
  
  .durum-ok {
    background-color: #4caf50;
    color: white;
  }
  
  .durum-nok {
    background-color: #f44336;
    color: white;
  }
  
  .durum-empty {
    background-color: #9e9e9e;
    color: white;
  }
  
  .durum-default {
    background-color: #ff9800;
    color: white;
  }
  
  .bakim-detail-container {
    height: calc(100vh - 200px);
    display: flex;
    flex-direction: column;
    padding-left: 16px;
  }
  
  .bakim-detail-container h3 {
    margin-bottom: 16px;
    color: #333;
    font-size: 18px;
    font-weight: 600;
  }
  
  .bakim-zamani-text {
    color: #f44336;
    font-weight: 600;
  }
  
  .bakim-image-container {
    flex: 0 0 auto;
    height: 300px;
    border: 1px solid #e0e0e0;
    border-radius: 4px;
    display: flex;
    align-items: center;
    justify-content: center;
    background-color: #f5f5f5;
    margin-bottom: 16px;
    overflow: hidden;
  }
  
  .navigation-buttons-section {
    flex: 0 0 auto;
    margin-bottom: 16px;
  }
  
  .bakim-image {
    max-width: 100%;
    max-height: 100%;
    object-fit: contain;
  }
  
  .bakim-image-placeholder {
    width: 100%;
    height: 100%;
    display: flex;
    align-items: center;
    justify-content: center;
    color: #9e9e9e;
    font-size: 16px;
    background-color: #fafafa;
    border: 2px dashed #e0e0e0;
  }
  
  .bakim-detail-content {
    flex: 1;
    border: 1px solid #e0e0e0;
    border-radius: 4px;
    padding: 16px;
    background-color: #ffffff;
    overflow-y: auto;
  }
  
  /* Scrollbar stilleri */
  .bakim-list-container::-webkit-scrollbar,
  .bakim-detail-content::-webkit-scrollbar {
    width: 8px;
  }
  
  .bakim-list-container::-webkit-scrollbar-track,
  .bakim-detail-content::-webkit-scrollbar-track {
    background: #f1f1f1;
    border-radius: 4px;
  }
  
  .bakim-list-container::-webkit-scrollbar-thumb,
  .bakim-detail-content::-webkit-scrollbar-thumb {
    background: #888;
    border-radius: 4px;
  }
  
  .bakim-list-container::-webkit-scrollbar-thumb:hover,
  .bakim-detail-content::-webkit-scrollbar-thumb:hover {
    background: #555;
  }
  
  /* Detay İçerik Stilleri */
  .detail-section {
    margin-bottom: 20px;
  }
  
  .detail-tanim {
    font-size: 16px;
    font-weight: 600;
    color: #333;
    margin-bottom: 16px;
    padding: 12px;
    background-color: #f5f5f5;
    border-radius: 4px;
    border-left: 4px solid #2196f3;
  }
  
  .detail-label {
    font-size: 14px;
    font-weight: 600;
    color: #555;
    margin-bottom: 8px;
    display: block;
  }
  
  .detail-label.required::after {
    content: " *";
    color: #f44336;
  }
  
  .button-group {
    display: flex;
    gap: 12px;
    margin-bottom: 16px;
  }
  
  .btn-ok,
  .btn-nok {
    flex: 1;
    padding: 14px 24px;
    font-size: 16px;
    font-weight: 600;
    border: 2px solid;
    border-radius: 4px;
    cursor: pointer;
    transition: all 0.3s ease;
  }
  
  .btn-ok {
    background-color: #ffffff;
    border-color: #4caf50;
    color: #4caf50;
  }
  
  .btn-ok:hover {
    background-color: #4caf50;
    color: white;
  }
  
  .btn-ok.active {
    background-color: #4caf50;
    color: white;
    box-shadow: 0 2px 8px rgba(76, 175, 80, 0.3);
  }
  
  .btn-nok {
    background-color: #ffffff;
    border-color: #f44336;
    color: #f44336;
  }
  
  .btn-nok:hover {
    background-color: #f44336;
    color: white;
  }
  
  .btn-nok.active {
    background-color: #f44336;
    color: white;
    box-shadow: 0 2px 8px rgba(244, 67, 54, 0.3);
  }
  
  .aciklama-section {
    margin-top: 16px;
  }
  
  .aciklama-input {
    width: 100%;
    padding: 12px;
    border: 2px solid #e0e0e0;
    border-radius: 4px;
    font-size: 14px;
    font-family: inherit;
    resize: vertical;
    min-height: 80px;
    transition: border-color 0.3s ease;
  }
  
  .aciklama-input:focus {
    outline: none;
    border-color: #2196f3;
  }
  
  .aciklama-input.error {
    border-color: #f44336;
  }
  
  .error-text {
    color: #f44336;
    font-size: 12px;
    margin-top: 4px;
    display: block;
  }
  
  /* Ölçüm Stilleri */
  .olcum-header {
    margin-bottom: 16px;
  }
  
  .olcum-info {
    display: flex;
    gap: 20px;
    margin-top: 8px;
    flex-wrap: wrap;
  }
  
  .info-item {
    font-size: 14px;
    color: #666;
  }
  
  .info-item strong {
    color: #333;
    font-weight: 600;
  }
  
  .dgr-inputs {
    display: flex;
    flex-direction: column;
    gap: 12px;
  }
  
  .dgr-input-item {
    display: flex;
    align-items: center;
    gap: 12px;
  }
  
  .dgr-input-item.disabled {
    opacity: 0.5;
    pointer-events: none;
  }
  
  .dgr-label {
    min-width: 60px;
    font-size: 14px;
    font-weight: 600;
    color: #555;
  }
  
  .dgr-input {
    flex: 1;
    padding: 10px 12px;
    border: 2px solid #e0e0e0;
    border-radius: 4px;
    font-size: 14px;
    transition: border-color 0.3s ease;
  }
  
  .dgr-input:focus {
    outline: none;
    border-color: #2196f3;
  }
  
  .dgr-input:disabled {
    background-color: #f5f5f5;
    cursor: not-allowed;
  }
  
  .detail-info {
    margin-top: 16px;
  }
  
  .info-badge {
    display: inline-block;
    padding: 6px 12px;
    background-color: #e3f2fd;
    color: #1976d2;
    border-radius: 4px;
    font-size: 13px;
    font-weight: 600;
  }
  
  .detail-status {
    margin-top: 16px;
    padding-top: 16px;
    border-top: 1px solid #e0e0e0;
  }
  
  .status-badge {
    display: inline-block;
    padding: 8px 16px;
    border-radius: 4px;
    font-size: 14px;
    font-weight: 600;
  }
  
  /* Kaydet Butonları */
  .btn-kaydet {
    width: 100%;
    padding: 14px 24px;
    font-size: 16px;
    font-weight: 600;
    color: white;
    border: none;
    border-radius: 4px;
    cursor: pointer;
    transition: all 0.3s ease;
    box-shadow: 0 2px 4px rgba(0, 0, 0, 0.2);
  }
  
  .btn-kaydet-satir {
    background-color: #2196f3;
  }
  
  .btn-kaydet-satir:hover {
    background-color: #1976d2;
    box-shadow: 0 4px 8px rgba(33, 150, 243, 0.3);
    transform: translateY(-1px);
  }
  
  .btn-kaydet-satir:active {
    transform: translateY(0);
    box-shadow: 0 2px 4px rgba(33, 150, 243, 0.2);
  }
  
  .btn-kaydet-evrak-list {
    width: 100%;
    padding: 14px 24px;
    font-size: 16px;
    font-weight: 600;
    background-color: #4caf50;
    color: white;
    border: none;
    border-radius: 4px;
    cursor: pointer;
    transition: all 0.3s ease;
    box-shadow: 0 2px 4px rgba(76, 175, 80, 0.2);
  }
  
  .btn-kaydet-evrak-list:hover {
    background-color: #45a049;
    box-shadow: 0 4px 8px rgba(76, 175, 80, 0.3);
    transform: translateY(-1px);
  }
  
  .btn-kaydet-evrak-list:active {
    transform: translateY(0);
    box-shadow: 0 2px 4px rgba(76, 175, 80, 0.2);
  }
  
  /* İleri/Geri Butonları */
  .navigation-buttons {
    display: flex;
    gap: 12px;
  }
  
  .btn-nav {
    flex: 1;
    padding: 14px 24px;
    font-size: 16px;
    font-weight: 600;
    color: white;
    border: none;
    border-radius: 4px;
    cursor: pointer;
    transition: all 0.3s ease;
    box-shadow: 0 2px 4px rgba(0, 0, 0, 0.2);
  }
  
  .btn-nav:disabled {
    opacity: 0.5;
    cursor: not-allowed;
    pointer-events: none;
  }
  
  .btn-geri {
    background-color: #757575;
  }
  
  .btn-geri:hover:not(:disabled) {
    background-color: #616161;
    box-shadow: 0 4px 8px rgba(117, 117, 117, 0.3);
    transform: translateY(-1px);
  }
  
  .btn-geri:active:not(:disabled) {
    transform: translateY(0);
    box-shadow: 0 2px 4px rgba(117, 117, 117, 0.2);
  }
  
  .btn-ileri {
    background-color: #2196f3;
  }
  
  .btn-ileri:hover:not(:disabled) {
    background-color: #1976d2;
    box-shadow: 0 4px 8px rgba(33, 150, 243, 0.3);
    transform: translateY(-1px);
  }
  
  .btn-ileri:active:not(:disabled) {
    transform: translateY(0);
    box-shadow: 0 2px 4px rgba(33, 150, 243, 0.2);
  }
  
  /* Dialog Stilleri */
  .dialog-content {
    padding: 20px;
  }
  
  .dialog-message {
    font-size: 16px;
    color: #333;
    margin-bottom: 16px;
    font-weight: 500;
  }
  
  .dialog-list {
    list-style: none;
    padding: 0;
    margin: 0 0 20px 0;
    max-height: 300px;
    overflow-y: auto;
  }
  
  .dialog-error-item {
    padding: 12px;
    margin-bottom: 8px;
    background-color: #ffebee;
    border-left: 4px solid #f44336;
    border-radius: 4px;
    color: #c62828;
    font-size: 14px;
  }
  
  .dialog-buttons {
    display: flex;
    justify-content: flex-end;
    gap: 12px;
    margin-top: 20px;
  }
  </style>
  