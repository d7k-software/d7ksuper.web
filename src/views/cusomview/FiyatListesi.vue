<template>
  <div id="fiyat-listesi-page">
    <div class="vx-row mb-2">
      <div class="vx-col w-full lg:w-2/12">
        <label class="kriter-label">Durum Bilgisi</label>
        <div class="kriter-input-wrap kriter-select-wrap">
          <vs-select
            :options="statusler"
            autocomplete
            class="selectExample kriter-select"
            v-model="krtstatus"
            width="100%"
          >
            <vs-select-item
              :key="index"
              :value="item.KOD"
              :text="item.AD"
              v-for="(item, index) in statusler"
            />
          </vs-select>
          <button
            v-if="hasStatusKriter(krtstatus)"
            type="button"
            class="kriter-clear-btn"
            title="Temizle"
            @click="clearKriter('krtstatus')"
          >
            ×
          </button>
        </div>
      </div>
      <div class="vx-col w-full lg:w-2/12">
        <label class="kriter-label">Seçili Tarihin Fiyatları</label>
        <div class="kriter-input-wrap">
          <vs-input
            type="date"
            format="yyyy/MM/dd"
            v-model="seciliTarih"
            class="w-full kriter-input"
          />
          <button
            v-if="hasTextKriter(seciliTarih)"
            type="button"
            class="kriter-clear-btn"
            title="Temizle"
            @click="clearKriter('seciliTarih')"
          >
            ×
          </button>
        </div>
      </div>
    </div>

    <div class="vx-row mb-0">
      <div class="vx-col w-full">
        <div ref="gridWrapper">
        <DxDataGrid
          ref="mainGrid"
          :data-source="dataSource"
          :height="gridHeight"
          :show-row-lines="true"
          :show-borders="true"
          :column-auto-width="true"
          :row-alternation-enabled="true"
          :allow-column-resizing="true"
          :allow-column-reordering="true"
          :remote-operations="false"
          column-resizing-mode="widget"
          :column-min-width="50"
          :word-wrap-enabled="true"
          @context-menu-preparing="onContextMenuPreparing"
          @toolbar-preparing="onToolbarPreparing"
        >
          <DxPager
            :show-page-size-selector="true"
            :allowed-page-sizes="pageSizes"
            :show-info="true"
          />
          <DxExport :enabled="true" :allow-export-selected-data="true" />
          <DxPaging :enabled="true" />
          <DxHeaderFilter :visible="true" />
          <DxFilterRow :visible="true" />
          <DxFilterPanel :visible="true" />
          <DxEditing
            :allow-updating="false"
            :allow-adding="false"
            mode="cell"
            :allow-deleting="false"
            :use-icons="true"
          />
          <DxGroupPanel :visible="true" />
          <DxGrouping :auto-expand-all="false" />

          <DxColumn data-field="EVRAKNO" caption="ID" />
          <DxColumn data-field="KIMDE" caption="Kimde" />
          <DxColumn
            width="180px"
            data-field="DURUM"
            caption="DURUM"
            alignment="left"
            cell-template="durumStatus"
          />
          <DxColumn data-field="KANAL" caption="Kanal" :allow-editing="false" />
          <DxColumn data-field="MUSTERIADI" caption="Müşteri" :allow-editing="false" />
          <DxColumn width="150px" data-field="KOD" caption="Stok Kodu" alignment="left" />

          <DxColumn data-field="AD" caption="Stok Adı" :allow-editing="false" />
          <DxColumn
            data-field="PREPRICE"
            caption="Önceki Fiyat"
            format="#,##0.00"
            data-type="number"
          />
          <DxColumn
            width="120px"
            data-field="PRICE"
            caption="Yeni Fiyat"
            format="#,##0.00"
            data-type="number"
          />
          <DxColumn data-field="PRICEUNIT" caption="Para Birimi" alignment="left" />
          <DxColumn
            width="150px"
            data-field="KRI_TARIH_1"
            caption="Baş. Tarih"
            alignment="left"
            data-type="date"
            format="dd/MM/yyyy"
          />
          <DxColumn
            width="150px"
            data-field="KRI_TARIH_2"
            caption="Bit. Tarih"
            alignment="left"
            data-type="date"
            format="dd/MM/yyyy"
          />
          <DxColumn
            width="150px"
            data-field="OLUSTURMA_TARIH"
            caption="Oluşturma Tarihi"
            alignment="left"
            data-type="date"
            format="dd/MM/yyyy HH:mm"
          />
          <DxColumn data-field="IPTALNEDENI" caption="İptal Nedeni" alignment="left" />
          <DxColumn data-field="IPTALEDENKULLANICI" caption="İptal Eden" />
          <DxColumn
            width="200px"
            caption="ACTIONS"
            cell-template="duzenleFiyat"
            :fixed="true"
            fixedPosition="right"
          />

          <template #duzenleFiyat="{ data }">
            <div class="vx-row" style="margin: auto;">
              <!-- onay bekliyor  -->
              <div class="vx-col w-full lg:w-3/12">
                <vx-tooltip text="İptal" v-if="data.data.DURUM != 3">
                  <vs-button
                    radius
                    size="small"
                    color="danger"
                    @click="iptalSec(data.data)"
                    type="filled"
                    icon-pack="feather"
                    icon="icon-x"
                  ></vs-button>
                </vx-tooltip>
                <vx-tooltip
                  text="Sil"
                  v-if="data.data.DURUM == 3 && data.data.ERPUSER==oturumSahibi.erpUserName"
                >
                  <vs-button
                    radius
                    size="small"
                    color="danger"
                    @click="fiyatSil(data.data)"
                    type="filled"
                    icon-pack="feather"
                    icon="icon-trash"
                  ></vs-button>
                </vx-tooltip>
              </div>
              <div class="vx-col w-full lg:w-3/12">
                <vx-tooltip text="Fiyat Ver" v-if="data.data.DURUM == 4">
                  <vs-button
                    radius
                    size="small"
                    color="success"
                    @click="fiyatver(data.data)"
                    type="filled"
                    icon-pack="feather"
                    icon="icon-dollar-sign"
                  ></vs-button>
                </vx-tooltip>

                <vx-tooltip
                  text="Fiyat Düzelt"
                  v-if="data.data.DURUM == 3 && data.data.ERPUSER==oturumSahibi.erpUserName"
                >
                  <vs-button
                    radius
                    size="small"
                    color="warning"
                    @click="olusturdugumFiyatiDuzelt(data.data)"
                    type="filled"
                    icon-pack="feather"
                    icon="icon-edit"
                  ></vs-button>
                </vx-tooltip>
              </div>
              <div class="vx-col w-full lg:w-3/12">
                <vx-tooltip
                  text="Onaya Gönder"
                  v-if="data.data.DURUM == 3 && data.data.ERPUSER==oturumSahibi.erpUserName"
                >
                  <vs-button
                    radius
                    size="small"
                    color="success"
                    @click="sendOnay(data.data)"
                    type="filled"
                    icon-pack="feather"
                    icon="icon-check"
                  ></vs-button>
                </vx-tooltip>
              </div>
              <div class="vx-col w-full lg:w-3/12">
                <vx-tooltip text="Tarih Güncelle" v-if="data.data.DURUM ==1">
                  <vs-button
                    radius
                    size="small"
                    color="warning"
                    @click="tarihGuncelle(data.data)"
                    type="filled"
                    icon-pack="feather"
                    icon="icon-edit"
                  ></vs-button>
                </vx-tooltip>
              </div>
            </div>
          </template>

          <template #durumStatus="{ data }">
            <div>
              <span v-if="data.data.DURUM == 0" class="flex items-center px-2 py-1 rounded">
                <div class="h-3 w-3 rounded-full mr-2 bg-warning"></div>Onay Bekliyor
              </span>
              <span v-if="data.data.DURUM == 1" class="flex items-center px-2 py-1 rounded">
                <div class="h-3 w-3 rounded-full mr-2 bg-success"></div>Onaylı
              </span>

              <span v-if="data.data.DURUM == 5" class="flex items-center px-2 py-1 rounded">
                <div class="h-3 w-3 rounded-full mr-2 bg-danger"></div>İptal
              </span>
              <span v-if="data.data.DURUM == 4" class="flex items-center px-2 py-1 rounded">
                <div class="h-3 w-3 rounded-full mr-2 bg-warning"></div>Fiyat Bekliyor
              </span>
              <span v-if="data.data.DURUM == 3" class="flex items-center px-2 py-1 rounded">
                <div class="h-3 w-3 rounded-full mr-2 bg-dark"></div>Taslak
              </span>
            </div>
          </template>
        </DxDataGrid>
        </div>
      </div>
    </div>

    <!-- popup area -->

    <vs-popup
      class="holamundo"
      title="Fiyat Listesi Seçim Ekranı"
      :active.sync="popupAdd"
      height="auto"
      style="w-full"
    >
      <div class="vx-row">
        <div class="vx-col w-full lg:w-8/12">
          <label style="color: red">Müşteri Seçiniz</label>

          <v-select
            label="AD"
            :filterable="false"
            :options="musteriler"
            v-model="secilenMusteri"
            :getOptionLabel="(musteriler) => musteriler.AD"
            @search="musterionSearch"
            @input="urunsearchClear"
          >
            <template slot="no-options">Tedarikçi ara..</template>
            <template slot="option" slot-scope="option">
              <div class="d-center">{{ option["AD"] }} - {{ option["KOD"] }}</div>
            </template>
            <template slot="selected-option" slot-scope="option">
              <div class="selected d-center">{{ option["AD"] }}</div>
            </template>
          </v-select>
        </div>
        <div class="vx-col w-full lg:w-4/12">
          <vs-select
            autocomplete
            class="selectExample w-full"
            label="Eklenecek Kanal"
            v-model="selectedChannel"
          >
            <vs-select-item
              :key="index"
              :value="item.KOD"
              :text="item.KOD"
              v-for="(item, index) in kanallar"
            />
          </vs-select>
        </div>
      </div>
      <div class="vx-row" style="margin-top:10px" v-if="acikKapali==true">
        <div class="vx-col w-full lg:w-6/12">
          <label style="color: red">Sevkiyat Hesabı *Zorunlu</label>
          <vs-select autocomplete class="selectExample" v-model="seciliSevkAdresi" width="100%">
            <vs-select-item
              :key="index"
              :value="item.KOD"
              :text="item.KOD + ' - ' + item.AD"
              v-for="(item, index) in cariSevkHesaplari"
            />
          </vs-select>
        </div>
      </div>
      <div class="vx-row" style="margin-top:10px">
        <div class="vx-col w-full">
          <label style="color: red">Ürün Seçiniz</label>
          <v-select
            label="AD"
            :filterable="false"
            :options="urunler"
            v-model="secilenUrun"
            :getOptionLabel="(urunler) => urunler.AD"
            @search="urunonSearch"
            :disabled="secilenMusteri==null"
          >
            <template slot="no-options">Ürün ara..</template>
            <template slot="option" slot-scope="option">
              <div class="d-center">{{ option["AD"] }} - {{ option["KOD"] }}</div>
            </template>
            <template slot="selected-option" slot-scope="option">
              <div class="selected d-center">{{ option["AD"] }} - {{ option["KOD"] }}</div>
            </template>
          </v-select>
        </div>
      </div>
      <div class="vx-row" style="margin-top: 10px">
        <div class="vx-col w-full lg:w-6/12">
          <vs-input
            class="w-full"
            placeholder="KOD"
            label="Kod"
            disabled
            v-model="secilenUrun.KOD"
          />
        </div>
        <div class="vx-col w-full lg:w-6/12">
          <vs-input class="w-full" placeholder="AD" label="Ad" disabled v-model="secilenUrun.AD" />
        </div>
      </div>
      <div class="vx-row" style="margin-top: 10px">
        <div class="vx-col w-full lg:w-2/12">
          <vs-input
            class="w-full"
            type="number"
            label="Önceki Fiyat"
            v-model="fiyatGiris.PREPRICE"
            :disabled="fiyatGiris.isVisible==true"
          />
        </div>
        <div class="vx-col w-full lg:w-2/12">
          <vs-checkbox v-model="fiyatGiris.isVisible" style="margin-top: 15px">Önceki Fiyat Yok</vs-checkbox>
        </div>
        <div class="vx-col w-full lg:w-2/12">
          <vs-input class="w-full" type="number" label="Fiyat" v-model="fiyatGiris.PRICE" />
        </div>

        <div class="vx-col w-full lg:w-2/12">
          <vs-select autocomplete label="Para Birimi" class="w-full" v-model="fiyatGiris.PRICEUNIT">
            <vs-select-item
              :key="index"
              :value="item.KOD"
              :text="item.KOD"
              v-for="(item, index) in parabirimleri"
            />
          </vs-select>
        </div>

        <div class="vx-col w-full lg:w-2/12">
          <vs-input
            class="w-full"
            type="date"
            format="dd/MM/yyyy"
            label="Bas. Tarihi"
            v-model="fiyatGiris.KRI_TARIH_1"
          />
        </div>

        <div class="vx-col w-full lg:w-2/12">
          <vs-input
            class="w-full"
            type="date"
            format="dd/MM/yyyy"
            label="Bit. Tarihi"
            v-model="fiyatGiris.KRI_TARIH_2"
          />
        </div>
      </div>
      <div class="vx-row" style="margin-top: 13px">
        <div class="vx-col lg:w-4/12"></div>
        <div class="vx-col lg:w-4/12"></div>
        <div class="vx-col lg:w-4/12">
          <vs-button
            color="success"
            style="margin-bottom: 10px;float right !important"
            icon-pack="feather"
            class="lg:w-full"
            @click="ekle()"
          >Ekle</vs-button>
        </div>
      </div>
    </vs-popup>
    <vs-popup
      class="holamundo"
      title="Fiyatı Ver"
      :active.sync="popupRev"
      height="auto"
      style="w-full"
    >
      <div class="vx-row">
        <div class="vx-col w-full lg:w-3/12">
          <vs-input
            class="w-full"
            placeholder="Kod"
            label="Kod"
            disabled
            v-model="seciliFiyat.KOD"
          />
        </div>
        <div class="vx-col w-full lg:w-9/12">
          <vs-input class="w-full" placeholder="Ad" label="Ad" disabled v-model="seciliFiyat.AD" />
        </div>
      </div>
      <div class="vx-row" style="margin-top:20px">
        <div class="vx-col w-full lg:w-8/12">
          <vs-select
            autocomplete
            class="selectExample"
            label="Firma Ürün Kodu"
            v-model="firmaUrunKodu"
            width="100%"
          >
            <vs-select-item
              :key="index"
              :value="item"
              :text="item.KOD + ' - '+ item.AD"
              v-for="(item, index) in firmaKodlari"
            />
          </vs-select>
        </div>
        <div class="vx-col w-full lg:w-4/12">
          <vs-select
            autocomplete
            class="selectExample w-full"
            label="Eklenecek Kanal"
            v-model="selectedChannel"
          >
            <vs-select-item
              :key="index"
              :value="item.KOD"
              :text="item.KOD"
              v-for="(item, index) in kanallar"
            />
          </vs-select>
        </div>
      </div>
      <div class="vx-row" style="margin-top:10px" v-if="selectedChannel=='İhracat'">
        <div class="vx-col w-full lg:w-6/12">
          <label style="color: red">Sevkiyat Hesabı *Zorunlu</label>
          <vs-select autocomplete class="selectExample" v-model="seciliSevkAdresi" width="100%">
            <vs-select-item
              :key="index"
              :value="item.KOD"
              :text="item.KOD + ' - ' + item.AD"
              v-for="(item, index) in cariSevkHesaplari"
            />
          </vs-select>
        </div>
      </div>
      <div class="vx-row" style="margin-top:20px">
        <div class="vx-col w-full lg:w-2/12">
          <vs-input
            class="w-full"
            disabled
            type="number"
            label="Önceki Fiyat"
            v-model="seciliFiyat.PREPRICE"
          />
        </div>
        <div class="vx-col w-full lg:w-2/12">
          <vs-input class="w-full" type="number" label="Fiyat" v-model="seciliFiyat.PRICE" />
        </div>
        <div class="vx-col w-full lg:w-2/12">
          <vs-select
            autocomplete
            label="Para Birimi"
            class="w-full"
            v-model="seciliFiyat.PRICEUNIT"
          >
            <vs-select-item
              :key="index"
              :value="item.KOD"
              :text="item.KOD"
              v-for="(item, index) in parabirimleri"
            />
          </vs-select>
        </div>
        <div class="vx-col w-full lg:w-3/12">
          <vs-input
            class="w-full"
            type="date"
            format="yyyy/MM/dd"
            label="Baş.Tarihi"
            v-model="seciliFiyat.KRI_TARIH_1"
          />
        </div>

        <div class="vx-col w-full lg:w-3/12">
          <vs-input
            class="w-full"
            type="date"
            format="yyyy/MM/dd"
            label="Bit. Tarihi"
            v-model="seciliFiyat.KRI_TARIH_2"
          />
        </div>
      </div>
      <div class="vx-row" style="margin-top: 30px">
        <div class="vx-col lg:w-4/12"></div>
        <div class="vx-col lg:w-4/12">
          <vs-button
            color="danger"
            style="margin-bottom: 10px;float right !important"
            icon-pack="feather"
            class="w-full"
            @click="close()"
          >İptal</vs-button>
        </div>
        <div class="vx-col lg:w-4/12">
          <vs-button
            color="success"
            style="margin-bottom: 10px;float right !important"
            icon-pack="feather"
            class="w-full"
            @click="fiyatDuzelt()"
          >Gönder</vs-button>
        </div>
      </div>
    </vs-popup>

    <vs-popup fullscreen title="Taslak Düzeltme" :active.sync="popupTaslak" height="auto">
      <div class="vx-row" style="margin-top: 10px">
        <div class="vx-col w-full lg:w-2/12">
          <vs-input
            class="w-full"
            type="number"
            label="Önceki Fiyat"
            disabled
            v-model="taslakSatir.PREPRICE"
          />
        </div>

        <div class="vx-col w-full lg:w-2/12">
          <vs-input class="w-full" type="number" label="Fiyat" v-model="taslakSatir.PRICE" />
        </div>

        <div class="vx-col w-full lg:w-2/12">
          <vs-select
            autocomplete
            label="Para Birimi"
            class="w-full"
            v-model="taslakSatir.PRICEUNIT"
          >
            <vs-select-item
              :key="index"
              :value="item.KOD"
              :text="item.KOD"
              v-for="(item, index) in parabirimleri"
            />
          </vs-select>
        </div>

        <div class="vx-col w-full lg:w-2/12">
          <label>Baş. Tarihi</label>
          <datepicker
            label="Baş.Tarihi"
            v-model="taslakSatir.KRI_TARIH_1"
            :language="languages.tr"
            :format="format"
            monday-first
          ></datepicker>
        </div>

        <div class="vx-col w-full lg:w-2/12">
          <label>Bit. Tarihi</label>
          <datepicker
            style="z-index:5000 !important"
            v-model="taslakSatir.KRI_TARIH_2"
            :language="languages.tr"
            :format="format"
            monday-first
          ></datepicker>
        </div>
      </div>
      <div class="vx-row">
        <div class="vx-col w-full lg:w-8/12">
          <label style="color: red">Müşteri Seçiniz</label>

          <v-select
            label="AD"
            :filterable="false"
            :options="musteriler"
            v-model="secilenMusteri"
            :getOptionLabel="(musteriler) => musteriler.AD"
            @search="musterionSearch"
            @input="urunsearchClear"
          >
            <template slot="no-options">Tedarikçi ara..</template>
            <template slot="option" slot-scope="option">
              <div class="d-center">{{ option["AD"] }} - {{ option["KOD"] }}</div>
            </template>
            <template slot="selected-option" slot-scope="option">
              <div class="selected d-center">{{ option["AD"] }}</div>
            </template>
          </v-select>
        </div>
        <div class="vx-col w-full lg:w-4/12">
          <vs-select
            autocomplete
            class="selectExample w-full"
            label="Eklenecek Kanal"
            v-model="taslakSatir.KANAL"
          >
            <vs-select-item
              :key="index"
              :value="item.KOD"
              :text="item.KOD"
              v-for="(item, index) in kanallar"
            />
          </vs-select>
        </div>
      </div>
      <div
        class="vx-row"
        style="margin-top:10px"
        v-if="taslakSatir.KANAL=='İhracat'&&secilenMusteri.KOD!='320 010 0001'"
      >
        <div class="vx-col w-full lg:w-6/12">
          <label style="color: red">Sevkiyat Hesabı *Zorunlu</label>
          <vs-select
            autocomplete
            class="selectExample"
            v-model="taslakSatir.SEVKIYATHESABI"
            width="100%"
          >
            <vs-select-item
              :key="index"
              :value="item.KOD"
              :text="item.KOD + ' - ' + item.AD"
              v-for="(item, index) in cariSevkHesaplari"
            />
          </vs-select>
        </div>
      </div>
      <div class="vx-row" style="margin-top:10px">
        <div class="vx-col w-full">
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
              <div class="selected d-center">{{ option["AD"] }} - {{ option["KOD"] }}</div>
            </template>
          </v-select>
        </div>
      </div>
      <div class="vx-row" style="margin-top: 10px">
        <div class="vx-col w-full lg:w-6/12">
          <vs-input
            class="w-full"
            placeholder="KOD"
            label="Kod"
            disabled
            v-model="taslakSatir.KOD"
          />
        </div>
        <div class="vx-col w-full lg:w-6/12">
          <vs-input class="w-full" placeholder="AD" label="Ad" disabled v-model="taslakSatir.AD" />
        </div>
      </div>

      <div class="vx-row" style="margin-top:  80px">
        <div class="vx-col lg:w-4/12"></div>
        <div class="vx-col lg:w-4/12"></div>
        <div class="vx-col lg:w-4/12">
          <vs-button
            color="success"
            style="margin-bottom: 10px;float right !important"
            icon-pack="feather"
            class="lg:w-full"
            @click="taslakRevize()"
          >Kaydet</vs-button>
        </div>
      </div>
    </vs-popup>

    <vs-popup title="İptal Nedeni" :active.sync="popupIptal" height="auto">
      <div class="vx-row">
        <div class="vx-col lg:w-8/12">
          <vs-select
            autocomplete
            label="İptal Nedeni Seç *Zorunlu"
            class="w-full"
            v-model="seciliIptalNedeni"
          >
            <vs-select-item
              :key="index"
              :value="item.IPTALNEDENI"
              :text="item.IPTALNEDENI"
              v-for="(item, index) in iptalNedenleri"
            />
          </vs-select>
        </div>

        <div class="vx-col lg:w-4/12">
          <vs-button
            color="success"
            style="margin-top:19px;float right !important"
            icon-pack="feather"
            class="w-full"
            @click="fiyatIptal(seciliFiyat)"
          >Devam</vs-button>
        </div>
      </div>
    </vs-popup>

    <vs-popup title="Tarih Güncelle" :active.sync="popupDateUpdate">
      <div class="vx-row" style="height:500px">
        <div class="vx-col lg:w-8/12">
          <datepicker
            label="Baş.Tarihi"
            v-model="seciliSatir.KRI_TARIH_2"
            :language="languages.tr"
            :format="format"
            monday-first
          ></datepicker>
        </div>

        <div class="vx-col lg:w-4/12">
          <vs-button
            color="success"
            style=" float right !important"
            icon-pack="feather"
            class="w-full"
            @click="fiyatTarihiGuncelle()"
          >Tarihi Güncelle</vs-button>
        </div>
      </div>
    </vs-popup>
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
  DxPaging,
  DxScrolling,
  DxEditing,
  DxFormat,
  DxLookup,
  DxToolbar,
  DxItem
} from "devextreme-vue/data-grid";
import { FormWizard, TabContent } from "vue-form-wizard";
import "vue-form-wizard/dist/vue-form-wizard.min.css";
import { DxPopup } from "devextreme-vue/popup";
import { DxScrollView } from "devextreme-vue/scroll-view";
import DxButton from "devextreme-vue/button";
import DxCheckBox from "devextreme-vue/check-box";

import "flatpickr/dist/flatpickr.css";
import DxDateBox from "devextreme-vue/date-box";
import DateBox from "devextreme/ui/date_box";
import notify from "devextreme/ui/notify";
import moment from "moment";
import GrupPopup from "../grupPopup.vue";
import DxList from "devextreme-vue/list";
import DataSource from "devextreme/data/data_source";
import ArrayStore from "devextreme/data/array_store";
import Field from "./customSelect/Field";
import Item from "./customSelect/Item";
import DxSelectBox from "devextreme-vue/select-box";
import DxTextArea from "devextreme-vue/text-area";
import DxTextBox from "devextreme-vue/text-box";
import { DxDropDownOptions } from "devextreme-vue/lookup";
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
import * as lang from "vuejs-datepicker/src/locale";
import Datepicker from "vuejs-datepicker";

import contextMenu from "../ui-elements/MixingMenu";
import {
  setupContentAreaHeight,
  teardownContentAreaHeight,
  updateContentHeight,
} from "../dinamicviewer/dinamicContentHeight";

export default {
  props: ["url", "comp"],
  mixins: [contextMenu],
  components: {
    DxList,
    DxCheckBox,
    DxPopup,
    GrupPopup,
    DxScrollView,
    DxDropDownOptions,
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
    DxScrolling,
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
    Datepicker,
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
    DxAsyncRule,
    moment,
    notify
  },
  data() {
    return {
      pageSizes: [50, 100, 200, 500],
      gridHeight: 400,
      dataSource: new DataSource({
        store: new ArrayStore({
          data: null,
          key: "ID"
        })
      }),
      format: "dd/MM/yyyy",
      kriterler1: {},
      musteriler: [],
      kriterler: {
        barkod: "",
        kodAdSource: {}
      },
      parabirimleri: null,
      iptalNedenleri: [],
      options: [],
      languages: lang,
      popupAdd: false,
      secilenMusteri: {
        KOD: "",
        AD: ""
      },
      secilenUrun: {
        KOD: "",
        AD: "",
        SF_UNIT: ""
      },
      statusler: null,
      popupRev: false,
      popupTaslak: false,
      krtstatus: {},
      selectedChannel: "",
      fiyatGiris: {
        isVisible: true, // checkbox için
        PREPRICE: 0, // ONCEKİ FİYAT OLACAK MODEL
        PRICE: 0,
        PRICEUNIT: "",
        KRI_TARIH_1: "",
        KRI_TARIH_2: "",
        DURUM: ""
      },
      urunler: [],
      seciliFiyat: "",
      oldseciliFiyat: "",
      firmaKodlari: [],
      firmaUrunKodu: null,
      cariSevkHesaplari: null,
      orjcariSevkHesaplari: null,
      seciliSevkAdresi: "",
      oturumSahibi: "",
      taslakSatir: "",
      seciliTarih: "",
      seciliIptalNedeni: "",
      seciliFiyat: "",
      popupIptal: false,
      popupDateUpdate: false,
      seciliSatir: "",
      kanallar: []
    };
  },
  computed: {
    acikKapali() {
      if (this.secilenMusteri != null) {
        if (
          this.selectedChannel == "İhracat" &&
          this.secilenMusteri.KOD != "320.010.0001"
        ) {
          return true;
        } else {
          return false;
        }
      } else {
        return false;
      }
    }
  },

  mounted() {
    setupContentAreaHeight(this, "gridWrapper", "gridHeight");
    this.$nextTick(() => this.updateGridHeight());
  },

  beforeDestroy() {
    teardownContentAreaHeight(this);
  },

  methods: {
    updateGridHeight() {
      updateContentHeight(this, "gridWrapper", "gridHeight");
    },

    hasTextKriter(value) {
      return value != null && String(value).trim() !== "";
    },

    hasStatusKriter(value) {
      return value != null && value !== "" && value !== "9";
    },

    clearKriter(field) {
      if (field === "krtstatus") {
        this.krtstatus = "9";
      }
      if (field === "seciliTarih") {
        this.seciliTarih = "";
      }
    },

    onToolbarPreparing(e) {
      if (
        e.toolbarOptions.items.some(
          (item) =>
            item.name === "listeleButton" || item.name === "yeniFiyatButton"
        )
      ) {
        return;
      }

      const exportIndex = e.toolbarOptions.items.findIndex(
        (item) => item.name === "exportButton"
      );
      const insertIndex =
        exportIndex >= 0 ? exportIndex : e.toolbarOptions.items.length;

      const listeleItem = {
        location: "after",
        locateInMenu: "never",
        widget: "dxButton",
        name: "listeleButton",
        options: {
          text: "Listele",
          hint: "Listele",
          icon: "bulletlist",
          stylingMode: "contained",
          type: "normal",
          elementAttr: {
            class: "dinamic-table-listele-button",
          },
          onClick: () => this.Listele(),
        },
      };

      const yeniFiyatItem = {
        location: "after",
        locateInMenu: "never",
        widget: "dxButton",
        name: "yeniFiyatButton",
        options: {
          text: "Yeni Fiyat Bilgisi Ekle",
          hint: "Yeni Fiyat Bilgisi Ekle",
          icon: "plus",
          stylingMode: "contained",
          type: "normal",
          elementAttr: {
            class: "fiyat-listesi-yeni-btn",
          },
          onClick: () => this.satirEkle(),
        },
      };

      e.toolbarOptions.items.splice(insertIndex, 0, yeniFiyatItem, listeleItem);
    },

    async fiyatTarihiGuncelle() {
      const startDate = new Date(this.seciliSatir.KRI_TARIH_1);
      const endDate = new Date(this.seciliSatir.KRI_TARIH_2);

      // Eğer bitiş tarihi, başlangıç tarihinden önceyse true döner
      if (endDate < startDate) {
        notify(
          "Başlangıç Tarihi Bitiş Tarihinden Sonra Olamaz !",
          "error",
          3000
        );
        return;
      }
      var tarih = moment(this.seciliSatir.KRI_TARIH_2).format("YYYY/MM/DD");
      var evrak = this.seciliSatir.EVRAKNO;

      if (evrak == null || evrak == "") {
        notify("Evrak Numarası Bulunamadı", "error", 3000);
        return;
      }
      if (tarih == null || tarih == "") {
        notify("Tarih Geçersiz..", "error", 3000);
        return;
      }

      this.$vs.loading();

      this.kriterler1 = {
        queryKey: "FiyatListesiDegisimUpdate",
        metin1: evrak,
        metin2: tarih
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

            this.popupDateUpdate = false;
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
    async tarihGuncelle(data) {
      this.seciliSatir = data;
      this.popupDateUpdate = true;
    },
    async iptalSec(data) {
      this.seciliFiyat = data;
      this.seciliIptalNedeni = "";
      this.popupIptal = true;
    },
    async fiyatSil(data) {
      this.$vs.dialog({
        type: "confirm",
        color: "danger",
        title: `Taslak Sil`,
        text: "Taslağı Silmek İstediğinizden Emin misiniz ?",
        acceptText: "Evet",
        cancelText: "Vazgeç",
        accept: async () => {
          this.$vs.loading();

          var kriterler2 = {
            ModulName: "STOK48S",
            DocNo: data.EVRAKNO
          };
          var request = {
            FunctionName: "d7kRun",
            MacroName: "D7KSUP007",
            JsonParams: JSON.stringify(kriterler2),
            MacroKey: "EvrakSil"
          };

          await this.$http
            .post("Com/RunMacroWithAuth", request)
            .then(response0 => {
              var response = JSON.parse(response0.data.data);
              if (response.result == true) {
                this.$vs.notify({
                  title: "Başarılı",
                  text: "Silme İşlemi Başarılı.",
                  color: "success",
                  position: "top-center"
                });
                this.dataSource.store().remove(data.ID);
                this.dataSource.reload();
                this.$vs.loading.close();
                this.close();
              } else {
                this.$vs.loading.close();
                this.$vs.notify({
                  title: "Hata",
                  text:
                    "İşlem Hatalı Lütfen Tekrar Deneyiniz !!" +
                    response.message,
                  color: "danger",
                  position: "top-center"
                });

                return;
              }
            })
            .catch(response => {
              this.$vs.loading.close();
              this.$vs.notify({
                title: "Hata",
                text:
                  "İşlem Hatalı Lütfen Tekrar Deneyiniz !" + response.message,
                color: "danger",
                position: "top-center"
              });
            });
        }
      });
    },
    async sendOnay(data) {
      this.$vs.dialog({
        type: "confirm",
        color: "danger",
        title: `Fiyat Onay`,
        text: "Taslağı Onaya Göndermek İstediğinizden Emin misiniz ?",
        acceptText: "Evet",
        cancelText: "Vazgeç",
        accept: async () => {
          this.$vs.loading();

          var jsonmodel = {
            MUSTERIADI: data.MUSTERIADI,
            MUSTERIKODU: data.MUSTERIKODU,
            AD: data.AD,
            KOD: data.KOD,
            SF_UNIT: data.SF_UNIT,
            PREPRICE: data.PREPRICE,
            PRICE: data.PRICE,
            PRICEUNIT: data.PRICEUNIT,
            KRI_TARIH_1: data.KRI_TARIH_1,
            KRI_TARIH_2: data.KRI_TARIH_2,
            TRNUM: data.TRNUM,
            EVRAKNO: data.EVRAKNO,
            DURUM: 0,
            KANAL: data.KANAL,
            SEVKIYATHESABI: data.SEVKIYATHESABI
          };

          this.$vs.loading();
          var jsonconvert = JSON.stringify(jsonmodel);
          var request = {
            FunctionName: "d7kRun",
            MacroName: "D7KSUP007",
            JsonParams: jsonconvert,
            MacroKey: "FiyatListesiOlustur"
          };

          await this.$http
            .post("Com/RunMacroWithAuth", request)
            .then(response0 => {
              var response = JSON.parse(response0.data.data);
              if (response.result == true) {
                this.$vs.notify({
                  title: "Başarılı",
                  text: "İşlem Başarılı.",
                  color: "success",
                  position: "top-center"
                });
                data.DURUM = 0;
                this.$vs.loading.close();
                this.close();
              } else {
                this.$vs.loading.close();
                this.$vs.notify({
                  title: "Hata",
                  text:
                    "İşlem Hatalı Lütfen Tekrar Deneyiniz !!" +
                    response.message,
                  color: "danger",
                  position: "top-center"
                });

                return;
              }
            })
            .catch(response => {
              this.$vs.loading.close();
              this.$vs.notify({
                title: "Hata",
                text:
                  "İşlem Hatalı Lütfen Tekrar Deneyiniz !" + response.message,
                color: "danger",
                position: "top-center"
              });
            });
        }
      });
    },
    async taslakRevize() {
      if (
        this.taslakSatir.KANAL == null ||
        this.taslakSatir.KANAL == undefined ||
        this.taslakSatir.KANAL == ""
      ) {
        notify("Kanal Boş Olamaz !!", "error", 2000);
        return;
      }
      if (this.taslakSatir.PRICE == 0 || this.taslakSatir.PRICE == undefined) {
        notify("Fiyat Seçimi Yapmalısınız.!", "error", 2000);
        return;
      }
      if (
        this.taslakSatir.PRICEUNIT == "" ||
        this.taslakSatir.PRICEUNIT == null
      ) {
        notify("Para Birimi Seçimi Yapmalısınız.!", "error", 2000);
        return;
      }

      if (
        this.taslakSatir.KRI_TARIH_1 == "" ||
        this.taslakSatir.KRI_TARIH_1 == undefined
      ) {
        notify("Baş.Tarih Seçimi Yapmalısınız.!", "error", 2000);
        return;
      }
      if (
        this.taslakSatir.KRI_TARIH_2 == "" ||
        this.taslakSatir.KRI_TARIH_2 == undefined
      ) {
        notify("Bit. Tarih Seçimi Yapmalısınız.!", "error", 2000);
        return;
      }
      if (this.secilenMusteri.KOD.trim() != "320 010 0001") {
        if (this.taslakSatir.KANAL == "İhracat") {
          if (
            this.taslakSatir.SEVKIYATHESABI == null ||
            this.taslakSatir.SEVKIYATHESABI == "" ||
            this.taslakSatir.SEVKIYATHESABI == undefined
          ) {
            notify("Sevk Adresi Seçimi Boş Olamaz..!", "error", 2000);
            return;
          }
        }
      }

      var sevkAdresi = "";
      if (this.taslakSatir.KANAL == "İhracat") {
        sevkAdresi = this.taslakSatir.SEVKIYATHESABI.trim();
      }

      var KRI_TARIH_1 = moment(this.taslakSatir.KRI_TARIH_1).format(
        "DD/MM/YYYY"
      );
      var KRI_TARIH_2 = moment(this.taslakSatir.KRI_TARIH_2).format(
        "DD/MM/YYYY"
      );

      var jsonmodel = {
        MUSTERIADI: this.secilenMusteri.AD,
        MUSTERIKODU: this.secilenMusteri.KOD,
        AD: this.secilenUrun.AD,
        KOD: this.secilenUrun.KOD,
        SF_UNIT: this.taslakSatir.SF_UNIT,
        PREPRICE: this.taslakSatir.PREPRICE,
        PRICE: this.taslakSatir.PRICE,
        PRICEUNIT: this.taslakSatir.PRICEUNIT,
        KRI_TARIH_1: KRI_TARIH_1,
        KRI_TARIH_2: KRI_TARIH_2,
        TRNUM: this.taslakSatir.TRNUM,
        EVRAKNO: this.taslakSatir.EVRAKNO,
        DURUM: 3,
        KANAL: this.taslakSatir.KANAL,
        SEVKIYATHESABI: sevkAdresi
      };

      this.$vs.loading();
      var jsonconvert = JSON.stringify(jsonmodel);
      var request = {
        FunctionName: "d7kRun",
        MacroName: "D7KSUP007",
        JsonParams: jsonconvert,
        MacroKey: "FiyatListesiOlustur"
      };

      await this.$http
        .post("Com/RunMacroWithAuth", request)
        .then(response0 => {
          var response = JSON.parse(response0.data.data);
          if (response.result == true) {
            this.$vs.notify({
              title: "Başarılı",
              text: "İşlem Başarılı.",
              color: "success",
              position: "top-center"
            });
            this.popupTaslak = false;
            this.$vs.loading.close();
            this.close();
          } else {
            this.$vs.loading.close();
            this.$vs.notify({
              title: "Hata",
              text:
                "İşlem Hatalı Lütfen Tekrar Deneyiniz !!" + response.message,
              color: "danger",
              position: "top-center"
            });

            return;
          }
        })
        .catch(response => {
          this.$vs.loading.close();
          this.$vs.notify({
            title: "Hata",
            text: "İşlem Hatalı Lütfen Tekrar Deneyiniz !" + response.message,
            color: "danger",
            position: "top-center"
          });
        });
    },
    // BU kısımda olusturduğum fiyat teklifi taslağa düşüyor eğer ben oluşturmuşsam onay ve taslak düzenleme çıkıyo
    async olusturdugumFiyatiDuzelt(data) {
      this.taslakSatir = data;
      this.secilenMusteri.AD = data.MUSTERIADI;
      this.secilenMusteri.KOD = data.MUSTERIKODU.trim();
      this.secilenUrun.AD = data.AD.trim();
      this.secilenUrun.KOD = data.KOD.trim();
      this.popupTaslak = true;
    },
    async Listele() {
      this.dataSource = new DataSource({
        store: new ArrayStore({
          data: null,
          key: "ID"
        })
      });

      this.$vs.loading();

      if (this.seciliTarih != "") {
        this.seciliTarih = moment(this.seciliTarih).format("YYYY/MM/DD");
      }

      this.kriterler1 = {
        queryKey: "MusterininFiyatListesi",
        metin1: this.krtstatus,
        metin2: this.seciliTarih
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
            this.seciliTarih = "";
            var satirlar = JSON.parse(response.data.data.dataJson);
            satirlar.forEach(or => {
              this.dataSource
                .store()
                .insert(or)
                .then(() => this.dataSource.reload());
            });

            this.$vs.loading.close();
            this.updateGridHeight();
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
          this.updateGridHeight();
        });
    },
    // Fiyat ver Methodu
    async fiyatver(data) {
      this.kriterler1 = {
        metin1: data.KOD.substring(0, 8),
        queryKey: "UrunkodAdSource"
      };
      await this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then(response => {
          if (response.status == 200) {
            var satirlar = JSON.parse(response.data.data.dataJson);
            this.firmaKodlari = satirlar;

            if (satirlar.length == 0) {
              notify("Firmaya ait Kod Bilgisi Bulunamadı..!", "error", 3000);
            }
            this.selectedChannel = "";
            this.seciliFiyat = "";
            this.oldseciliFiyat = "";
            this.oldseciliFiyat = data;
            var satir = data;
            this.seciliFiyat = satir;
            this.seciliFiyat.PRICEUNIT = null;
            this.firmaUrunKodu = null;
            this.popupRev = true;
            this.seciliSevkAdresi = "";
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
    async fiyatDuzelt() {
      const startDate = new Date(this.fiyatGiris.KRI_TARIH_1);
      const endDate = new Date(this.fiyatGiris.KRI_TARIH_2);

      // Eğer bitiş tarihi, başlangıç tarihinden önceyse true döner
      if (endDate < startDate) {
        notify(
          "Başlangıç Tarihi Bitiş Tarihinden Sonra Olamaz !",
          "error",
          3000
        );
        return;
      }
      if (
        this.selectedChannel == null ||
        this.selectedChannel == undefined ||
        this.selectedChannel == ""
      ) {
        notify("Kanal Boş Olamaz !!", "error", 2000);
        return;
      }
      if (this.seciliFiyat.PRICE == 0 || this.seciliFiyat.PRICE == undefined) {
        notify("Fiyat Seçimi Yapmalısınız.!", "error", 2000);
        return;
      }
      if (
        this.seciliFiyat.PRICEUNIT == "" ||
        this.seciliFiyat.PRICEUNIT == null
      ) {
        notify("Para Birimi Seçimi Yapmalısınız.!", "error", 2000);
        return;
      }

      if (
        this.seciliFiyat.KRI_TARIH_1.trim() == "" ||
        this.seciliFiyat.KRI_TARIH_1 == undefined
      ) {
        notify("Baş.Tarih Seçimi Yapmalısınız.!", "error", 2000);
        return;
      }
      if (
        this.seciliFiyat.KRI_TARIH_2.trim() == "" ||
        this.seciliFiyat.KRI_TARIH_2 == undefined
      ) {
        notify("Bit. Tarih Seçimi Yapmalısınız.!", "error", 2000);
        return;
      }

      if (this.firmaUrunKodu == "" || this.firmaUrunKodu == null) {
        notify("Firma İçin Ürün Kodu Seçimi Boş Olamaz..!", "error", 2000);
        return;
      }
      if (this.selectedChannel == "İhracat") {
        if (
          this.seciliSevkAdresi == null ||
          this.seciliSevkAdresi == "" ||
          this.seciliSevkAdresi == undefined
        ) {
          notify("Sevk Adresi Seçimi Boş Olamaz..!", "error", 2000);
          return;
        }
      }

      var sevkAdresi = "";
      if (this.selectedChannel == "İhracat") {
        sevkAdresi = this.seciliSevkAdresi.trim();
      }

      var jsonmodel = {
        MUSTERIADI: this.seciliFiyat.MUSTERIADI,
        MUSTERIKODU: this.seciliFiyat.MUSTERIKODU,
        AD: this.firmaUrunKodu.AD,
        KOD: this.firmaUrunKodu.KOD,
        SF_UNIT: this.seciliFiyat.SF_UNIT,
        PREPRICE: this.seciliFiyat.PREPRICE,
        PRICE: this.seciliFiyat.PRICE,
        PRICEUNIT: this.seciliFiyat.PRICEUNIT,
        KRI_TARIH_1: this.seciliFiyat.KRI_TARIH_1,
        KRI_TARIH_2: this.seciliFiyat.KRI_TARIH_2,
        TRNUM: this.seciliFiyat.TRNUM,
        EVRAKNO: this.seciliFiyat.EVRAKNO,
        DURUM: 3,
        KANAL: this.selectedChannel,
        SEVKIYATHESABI: sevkAdresi
      };

      this.$vs.loading();
      var jsonconvert = JSON.stringify(jsonmodel);
      var request = {
        FunctionName: "d7kRun",
        MacroName: "D7KSUP007",
        JsonParams: jsonconvert,
        MacroKey: "FiyatListesiOlustur"
      };

      await this.$http
        .post("Com/RunMacroWithAuth", request)
        .then(response0 => {
          var response = JSON.parse(response0.data.data);
          if (response.result == true) {
            this.$vs.notify({
              title: "Başarılı",
              text: "İşlem Başarılı.",
              color: "success",
              position: "top-center"
            });

            this.dataSource.store().remove(this.seciliFiyat.ID);
            this.dataSource.reload();
            this.$vs.loading.close();
            this.close();
          } else {
            this.$vs.loading.close();
            this.$vs.notify({
              title: "Hata",
              text:
                "İşlem Hatalı Lütfen Tekrar Deneyiniz !!" + response.message,
              color: "danger",
              position: "top-center"
            });

            return;
          }
        })
        .catch(response => {
          this.$vs.loading.close();
          this.$vs.notify({
            title: "Hata",
            text: "İşlem Hatalı Lütfen Tekrar Deneyiniz !" + response.message,
            color: "danger",
            position: "top-center"
          });
        });
    },
    close() {
      this.popupRev = false;
      this.dataSource.reload();
    },
    /* klavyeden select işlemi için metod */
    async getStatus() {
      this.statusler = [
        { KOD: "0", AD: "Onay Bekliyor" },
        { KOD: "1", AD: "Onaylı" },
        { KOD: "3", AD: "Taslaklar" },
        { KOD: "4", AD: "Fiyat Bekleyen" },
        { KOD: "5", AD: "İptal" },
        { KOD: "9", AD: "Tümü" }
      ];
      this.krtstatus = this.krtstatus = this.statusler.filter(
        s => s.KOD == "9"
      )[0].KOD;
    },
    musterionSearch(search, loading) {
      if (search.length >= 4) {
        loading(true);
        search = search.toUpperCase();
        this.musterisearch(loading, search);
      }
    },
    musterisearch(loading, search, vm) {
      this.kriterler1 = {
        metin1: search,
        queryKey: "FiyatListesiCarikodAdSource"
      };
      this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then(res => {
          this.musteriler = JSON.parse(res.data.data.dataJson);
          loading(false);
        });
    },
    async urunsearchClear() {
      this.urunler = [];
      this.secilenUrun = { KOD: "", AD: "", SF_UNIT: "" };
      await this.getCariler();
      this.cariSevkHesaplari.push(this.secilenMusteri);
    },
    async satirEkle() {
      this.popupAdd = true;
      this.selectedChannel = "";
      this.fiyatGiris.KRI_TARIH_2 = "";
      this.fiyatGiris.KRI_TARIH_1 = "";
      this.fiyatGiris.DURUM = "";
      this.fiyatGiris.PREPRICE = 0;
      this.fiyatGiris.PRICE = 0;
      this.fiyatGiris.PRICEUNIT = "";
      this.fiyatGiris.isVisible = true;
      this.secilenUrun = { KOD: "", AD: "", SF_UNIT: "" };
      this.secilenMusteri = null;
      this.seciliSevkAdresi = "";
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
        metin2: this.secilenMusteri.KOD,
        queryKey: "UrunkodAdSourceFiyatTeklifi"
      };
      this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then(res => {
          vm.urunler = JSON.parse(res.data.data.dataJson);
          loading(false);
        });
    },
    async fiyatIptal(data) {
      // fiyat iptal alanı

      if (this.seciliIptalNedeni == "" || this.seciliIptalNedeni == null) {
        notify("Lütfen İptal Nedeni Seçiniz..!", "error", 3000);
        return;
      } else {
        this.popupIptal = false;
      }

      this.$vs.dialog({
        type: "confirm",
        color: "danger",
        title: `Fiyat İptal`,
        text: "İptal Etmek istediğinizden eminmisiniz.",
        acceptText: "Evet",
        cancelText: "Vazgeç",
        accept: async () => {
          this.$vs.loading();

          this.kriterler1 = {
            queryKey: "MusterininFiyatListesiSil",
            metin1: data.EVRAKNO,
            metin2: data.TRNUM,
            metin3: this.seciliIptalNedeni
          };

          await this.$http
            .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
            .then(async response => {
              if (response.status == 200) {
                this.dataSource.store().remove(data.ID);
                this.dataSource.reload();
                this.$vs.loading.close();
                this.$vs.dialog({
                  color: "success",
                  title: "Başarılı",
                  text: "İptal başarılı",
                  acceptText: "Kapat",
                  accept: null
                });
              } else {
                this.$vs.loading.close();
                this.$vs.dialog({
                  color: "danger",
                  title: "Hata",
                  text: "İptal başarısız",
                  acceptText: "Kapat",
                  accept: null
                });
              }
            });
        }
      });
    },
    removeByKey(array, params) {
      array.some(function(item, index) {
        if (array[index][params.key] === params.value) {
          array.splice(index, 1);
          return true;
        }
        return false;
      });

      return array;
    },
    async ekle() {
      // satı ekleme işlemi için
      const startDate = new Date(this.fiyatGiris.KRI_TARIH_1);
      const endDate = new Date(this.fiyatGiris.KRI_TARIH_2);

      // Eğer bitiş tarihi, başlangıç tarihinden önceyse true döner
      if (endDate < startDate) {
        notify(
          "Başlangıç Tarihi Bitiş Tarihinden Sonra Olamaz !",
          "error",
          3000
        );
        return;
      }
      if (this.secilenMusteri == null || this.secilenMusteri == undefined) {
        notify("Müşteri Seçimi Yapınız !!", "error", 2000);
        return;
      }
      if (
        this.selectedChannel == null ||
        this.selectedChannel == undefined ||
        this.selectedChannel == ""
      ) {
        notify("Kanal Boş Olamaz !!", "error", 2000);
        return;
      }

      if (this.secilenUrun.KOD == "" || this.secilenUrun.KOD == undefined) {
        notify("Ürün Seçimi Yapmalısınız.!", "error", 2000);
        return;
      }

      if (this.fiyatGiris.PRICE == 0 || this.fiyatGiris.PRICE == undefined) {
        notify("Fiyat Seçimi Yapmalısınız.!", "error", 2000);
        return;
      }
      if (this.fiyatGiris.PRICEUNIT == "") {
        notify("Para Birimi Seçimi Yapmalısınız.!", "error", 2000);
        return;
      }
      if (
        this.fiyatGiris.KRI_TARIH_1 == "" ||
        this.fiyatGiris.KRI_TARIH_1 == undefined
      ) {
        notify("Baş.Tarih Seçimi Yapmalısınız.!", "error", 2000);
        return;
      }
      if (
        this.fiyatGiris.KRI_TARIH_2 == "" ||
        this.fiyatGiris.KRI_TARIH_2 == undefined
      ) {
        notify("Bit. Tarih Seçimi Yapmalısınız.!", "error", 2000);
        return;
      }

      if (
        this.fiyatGiris.PREPRICE == "" ||
        this.fiyatGiris.PREPRICE == undefined
      ) {
        if (this.fiyatGiris.isVisible == false) {
          notify("Önceki Fiyat Bilgisini Giriniz.!", "error", 2000);
          return;
        }
        if (this.fiyatGiris.isVisible == true) {
          this.fiyatGiris.PREPRICE = 0;
        }
      }
      if (this.secilenMusteri.KOD.trim() != "320.010.0001") {
        if (this.selectedChannel == "İhracat") {
          if (
            this.seciliSevkAdresi == null ||
            this.seciliSevkAdresi == "" ||
            this.seciliSevkAdresi == undefined
          ) {
            notify("Sevk Adresi Seçimi Boş Olamaz..!", "error", 2000);
            return;
          }
        }
      }

      var sevkAdresi = "";
      if (this.selectedChannel == "İhracat") {
        sevkAdresi = this.seciliSevkAdresi.trim();
      }

      this.$vs.loading();

      var jsonmodel = {
        EVRAKNO: "",
        MUSTERIADI: this.secilenMusteri.AD,
        MUSTERIKODU: this.secilenMusteri.KOD,
        AD: this.secilenUrun.AD,
        KOD: this.secilenUrun.KOD,
        SF_UNIT: this.secilenUrun.SF_UNIT,
        PREPRICE: this.fiyatGiris.PREPRICE,
        PRICE: this.fiyatGiris.PRICE,
        PRICEUNIT: this.fiyatGiris.PRICEUNIT.trim(),
        KRI_TARIH_1: this.fiyatGiris.KRI_TARIH_1,
        KRI_TARIH_2: this.fiyatGiris.KRI_TARIH_2,
        KANAL: this.selectedChannel,
        DURUM: 3,
        SEVKIYATHESABI: sevkAdresi
      };

      var jsonconvert = JSON.stringify(jsonmodel);
      var request = {
        FunctionName: "d7kRun",
        MacroName: "D7KSUP007",
        JsonParams: jsonconvert,
        MacroKey: "FiyatListesiOlustur"
      };

      await this.$http
        .post("Com/RunMacroWithAuth", request)
        .then(response0 => {
          var response = JSON.parse(response0.data.data);

          if (response.result == true) {
            this.$vs.notify({
              title: "Başarılı",
              text: "İşlem Başarılı.",
              color: "success",
              position: "top-center"
            });

            this.popupAdd = false;
            this.$vs.loading.close();

            this.dataSource
              .store()
              .insert({
                MUSTERIADI: this.secilenMusteri.AD,
                KOD: this.secilenUrun.KOD,
                AD: this.secilenUrun.AD,
                SF_UNIT: this.secilenUrun.SF_UNIT,
                PREPRICE:
                  this.fiyatGiris.PREPRICE == "" ? 0 : this.fiyatGiris.PREPRICE,
                PRICE: this.fiyatGiris.PRICE,
                PRICEUNIT: this.fiyatGiris.PRICEUNIT,
                KRI_TARIH_1: this.fiyatGiris.KRI_TARIH_1,
                KRI_TARIH_2: this.fiyatGiris.KRI_TARIH_2,
                DURUM: 3,
                KANAL: this.selectedChannel,
                ERPUSER: this.oturumSahibi.erpUserName,
                EVRAKNO: response.data
              })
              .then(() => this.dataSource.reload());
          } else {
            this.$vs.loading.close();
            this.$vs.notify({
              title: "Hata",
              text:
                "İşlem Hatalı Lütfen Tekrar Deneyiniz !!" + response.message,
              color: "danger",
              position: "top-center"
            });

            return;
          }
        })
        .catch(response => {
          this.$vs.loading.close();
          this.$vs.notify({
            title: "Hata",
            text: "İşlem Hatalı Lütfen Tekrar Deneyiniz !" + response.message,
            color: "danger",
            position: "top-center"
          });
        });
    },
    async getParaBirimleri() {
      if (this.parabirimleri == null) {
        this.kriterler1 = {
          metin1: "GECOUST",
          metin2: "*PUNIT",
          queryKey: "DinamikGrupDataGetir"
        };
        var response = await this.$http.post(
          "v1/Dynamic/GetQueryReplaceData",
          this.kriterler1
        );

        if (response !== null) {
          this.parabirimleri = JSON.parse(response.data.data.dataJson);
        }
      }
    },
    async getCariler() {
      this.kriterler1 = {
        queryKey: "CariSevkHesaplari"
      };
      var response = await this.$http.post(
        "v1/Dynamic/GetQueryReplaceData",
        this.kriterler1
      );

      if (response != null) {
        this.cariSevkHesaplari = JSON.parse(response.data.data.dataJson);
      }
    },
    async getiptalNedenleri() {
      if (this.parabirimleri == null) {
        this.kriterler1 = {
          queryKey: "FiyatOnayIptalNedenleri"
        };
        var response = await this.$http.post(
          "v1/Dynamic/GetQueryReplaceData",
          this.kriterler1
        );
        var list = JSON.parse(response.data.data.dataJson);
        if (response !== null) {
          for (var i = 0; i < list.length; i++) {
            var req = {
              IPTALNEDENI: list[i].KOD
            };

            this.iptalNedenleri.push(req);
          }
        }
      }
    },
    async getKanallar() {
      this.kriterler1 = {
        metin1: "GECOUST",
        metin2: "!KANALLAR",
        queryKey: "DinamikGrupDataGetir"
      };

      var response = await this.$http.post(
        "v1/Dynamic/GetQueryReplaceData",
        this.kriterler1
      );
      this.kanallar = JSON.parse(response.data.data.dataJson);
    }
  },
  created() {
    this.getParaBirimleri();
    this.getCariler();
    this.getStatus();
    this.getiptalNedenleri();
    this.getKanallar();
    var uData = JSON.parse(localStorage.getItem("UserData"));
    this.oturumSahibi = uData;
  }
};
</script>


<style lang="scss">
@import "@/assets/scss/vuexy/pages/profile.scss";
</style>

<style type="text/css">
.dinamic-table-listele-button.dx-button-mode-contained {
  background-color: rgba(var(--vs-primary), 1) !important;
  border-color: rgba(var(--vs-primary), 1) !important;
}
.dinamic-table-listele-button.dx-button-mode-contained .dx-button-text,
.dinamic-table-listele-button.dx-button-mode-contained .dx-icon {
  color: #fff !important;
}
.dinamic-table-listele-button.dx-button-mode-contained.dx-state-hover {
  background-color: rgba(var(--vs-primary), 0.85) !important;
  border-color: rgba(var(--vs-primary), 0.85) !important;
}

.fiyat-listesi-yeni-btn.dx-button-mode-contained {
  background-color: rgba(var(--vs-warning), 1) !important;
  border-color: rgba(var(--vs-warning), 1) !important;
}
.fiyat-listesi-yeni-btn.dx-button-mode-contained .dx-button-text,
.fiyat-listesi-yeni-btn.dx-button-mode-contained .dx-icon {
  color: #fff !important;
}
.fiyat-listesi-yeni-btn.dx-button-mode-contained.dx-state-hover {
  background-color: rgba(var(--vs-warning), 0.85) !important;
  border-color: rgba(var(--vs-warning), 0.85) !important;
}

.kriter-input-wrap {
  position: relative;
}

#fiyat-listesi-page {
  --kriter-field-height: 36px;
}

#fiyat-listesi-page .kriter-label {
  display: block;
  margin: 0 0 2px 0;
  padding: 0;
  line-height: 1.2;
  font-size: 0.85rem;
}

#fiyat-listesi-page .kriter-input-wrap .vs-con-input,
#fiyat-listesi-page .kriter-input-wrap .vs-con-input-label {
  width: 100%;
  margin-bottom: 0 !important;
}

#fiyat-listesi-page .kriter-input-wrap .kriter-input .vs-input--input {
  height: var(--kriter-field-height) !important;
  min-height: var(--kriter-field-height) !important;
  padding-top: 0 !important;
  padding-bottom: 0 !important;
  padding-left: 9px !important;
  padding-right: 28px !important;
  line-height: var(--kriter-field-height) !important;
  font-size: 14px !important;
  border-radius: 4px;
  box-sizing: border-box;
}

#fiyat-listesi-page .kriter-select-wrap .con-select {
  width: 100%;
  height: var(--kriter-field-height);
  min-height: var(--kriter-field-height);
  margin-bottom: 0 !important;
}

#fiyat-listesi-page .kriter-select-wrap .vs-select {
  width: 100%;
}

#fiyat-listesi-page .kriter-select-wrap .vs-select--input,
#fiyat-listesi-page .kriter-select-wrap input.vs-select--input {
  height: var(--kriter-field-height) !important;
  min-height: var(--kriter-field-height) !important;
  padding-top: 0 !important;
  padding-bottom: 0 !important;
  padding-left: 9px !important;
  padding-right: 52px !important;
  line-height: var(--kriter-field-height) !important;
  font-size: 14px !important;
  border-radius: 4px;
  box-sizing: border-box;
}

.kriter-input-wrap .kriter-clear-btn {
  position: absolute;
  right: 8px;
  top: 50%;
  transform: translateY(-50%);
  border: none;
  background: transparent;
  color: #b0b0b0;
  font-size: 18px;
  line-height: 1;
  padding: 0 4px;
  cursor: pointer;
  z-index: 2;
}

.kriter-input-wrap.kriter-select-wrap .kriter-clear-btn {
  right: 28px;
}

.kriter-input-wrap .kriter-clear-btn:hover {
  color: #ea5455;
}
</style>
