<template>
  <div>
    <div class="vx-row" style="z-index: 100">
      <div class="vx-col w-full lg:w-4/12">
        <div class="vx-row">
          <div class="vx-col w-full lg:w-10/12">
            <label style="color: red">Ürün Seçiniz</label>
            <v-select
              label="AD"
              :filterable="false"
              size="sm"
              :options="urunler"
              v-model="secilenUrun"
              :getOptionLabel="(urunler) => urunler.AD"
              @search="urunonSearch"
              style="min-width: 410px !important"
            >
              <template slot="no-options">Ürün ara..</template>
              <template slot="option" slot-scope="option">
                <div class="d-center">
                  {{ option["KOD"] }} - {{ option["AD"] }}
                </div>
              </template>
              <template slot="selected-option" slot-scope="option">
                <div
                  class="selected d-center"
                  style="
                    white-space: nowrap;
                    overflow: hidden;
                    text-overflow: ellipsis;
                    max-width: 90%;
                  "
                >
                  {{ option["KOD"] }} - {{ option["AD"] }}
                </div>
              </template>
            </v-select>
            <!-- <v-select
              :clearable="true"
              :options="urunler"
              name="KOD"
              value=" "
              :filterable="true"
              class="w-full"
              label="AD"
              v-model="secilenUrun"
              @search="urunonSearch"
            >
              <template slot="selected-option" slot-scope="option">
                <span class="w-3 h-3 rounded-full mr-2"></span>
                {{ option["KOD"] }} - {{ option["AD"] }}
              </template>
              <template v-slot:option="option">
                <span class="w-3 h-3 rounded-full mr-2"></span>
                {{ option["KOD"] }} - {{ option["AD"] }}
              </template>
            </v-select> -->
          </div>
          <div class="vx-col w-full lg:w-2/12">
            <vs-select
              autocomplete
              class="selectExample w-full"
              label="Para Birimi"
              size="sm"
              v-model="selectedPrice"
              @input="paraBirimiDuzelt()"
            >
              <vs-select-item value="USD" text="USD" />
              <vs-select-item value="EUR" text="EUR" />
              <vs-select-item value="GBP" text="GBP" />
              <vs-select-item value="TL" text="TL" />
            </vs-select>
          </div>
        </div>
        <div class="vx-row">
          <div class="vx-col w-full lg:w-2/12" style="margin-top: 10px">
            <vs-radio color="success" v-model="kriter3" vs-value="1"
              >DİİB'li Fiyat</vs-radio
            >
            <hr />
            <vs-radio color="dark" v-model="kriter3" vs-value="0"
              >Ek Vergili</vs-radio
            >
          </div>
          <div class="vx-col w-full lg:w-2/12">
            <vs-select
              autocomplete
              class="selectExample w-full"
              label="Yıl Seçiniz"
              v-model="selectedYear"
              @change="seciliAyGetir()"
            >
              <vs-select-item
                :key="index"
                :value="item"
                :text="item.YIL"
                v-for="(item, index) in yilSecimleri"
              />
            </vs-select>
          </div>
          <div class="vx-col w-full lg:w-2/12">
            <vs-select
              autocomplete
              class="selectExample w-full"
              label="Ay Seçiniz"
              v-model="selectedMoon"
              @change="seciliAyGetir()"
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
          <div class="vx-col w-full lg:w-4/12" style="margin-top: 19px">
            <vs-button
              color="success"
              style="padding: 3px; height: 40px"
              class="w-full"
              @click="urunAgaciGetir()"
              >Ürün Ağacınu Getir</vs-button
            >
          </div>
          <div class="vx-col w-full lg:w-2/12" style="margin-top: 19px">
            <vs-button
              color="warning"
              class="w-full"
              style="padding: 3px; height: 40px"
              @click="hesapla()"
              >Hesapla</vs-button
            >
          </div>
        </div>
      </div>

      <div class="vx-col w-full lg:w-8/12">
        <div class="vx-row">
          <div class="vx-col w-full lg:w-5/12">
            <div class="vx-row">
              <div class="vx-col w-full lg:w-1/12">
                <vx-tooltip text="Kuru Güncelle">
                  <vs-icon
                    icon-pack="feather"
                    icon="icon-refresh-ccw"
                    size="small"
                    round
                    @click="kurGuncelle()"
                  ></vs-icon>
                </vx-tooltip>
              </div>
              <div class="vx-col w-full lg:w-4/12">
                <span>{{ KurAyYıl }}</span>
                <hr />
                <span>SatınAlma</span>
                <br />
                <span>Satış</span>
              </div>
              <div class="vx-col w-full lg:w-7/12">
                <div class="vx-row">
                  <div
                    class="vx-col w-full lg:w-4/12"
                    style="text-align: right"
                  >
                    <h6>USD</h6>
                    <hr />
                    <span>{{ AySatinAlmaUSD }} TL</span>
                    <br />
                    <span>{{ AySatisUSD }} TL</span>
                  </div>
                  <div
                    class="vx-col w-full lg:w-4/12"
                    style="text-align: right"
                  >
                    <h6>EUR</h6>
                    <hr />
                    <span>{{ AySatinAlmaEUR }} TL</span>
                    <br />
                    <span>{{ AySatisEUR }} TL</span>
                  </div>
                  <div
                    class="vx-col w-full lg:w-4/12"
                    style="text-align: right"
                  >
                    <h6>GBP</h6>
                    <hr />
                    <span>{{ AySatinAlmaGBP }} TL</span>
                    <br />
                    <span>{{ AySatisGBP }} TL</span>
                  </div>
                </div>
                <div class="vx-row" style="margin-top: 15px">
                  <div class="vx-col w-full lg:w-6/12">
                    <vs-button
                      color="danger"
                      class="w-full"
                      style="padding: 4px"
                      @click="tasklaklar()"
                      >Taslaklar</vs-button
                    >
                  </div>
                  <div class="vx-col w-full lg:w-6/12">
                    <vs-button
                      color="success"
                      style="padding: 4px"
                      class="w-full"
                      @click="taslakAciklamaMethod()"
                      >Taslak Kaydet</vs-button
                    >
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div class="vx-col w-full lg:w-7/12 bg-white">
            <div class="vx-row">
              <div class="vx-col w-full lg:w-3/12 bg-white text-center">
                <small>Ham Maliyet</small>
                <hr style="margin-left: 25px; margin-right: 25px" />
                <h6 style="margin-top: 5px">
                  {{ hesaplar.hammaliyetfx }} {{ seciliparabirimi }}
                </h6>
              </div>
              <div class="vx-col w-full lg:w-3/12 bg-white text-center">
                <small>G1-G9</small>
                <hr style="margin-left: 25px; margin-right: 25px" />
                <h6 style="margin-top: 5px">
                  {{ hesaplar.g1g9fx }} {{ seciliparabirimi }}
                </h6>
              </div>
              <div class="vx-col w-full lg:w-3/12 bg-white text-center">
                <small>Maliyet</small>
                <hr style="margin-left: 25px; margin-right: 25px" />
                <h6 style="margin-top: 5px">
                  {{ hesaplar.maliyetfx }} {{ seciliparabirimi }}
                </h6>
              </div>
              <div class="vx-col w-full lg:w-3/12 bg-white text-center">
                <small>Gnl Yön. Gideri</small>
                <hr style="margin-left: 25px; margin-right: 25px" />
                <!--Maliyettteki Hesabı Genel YÖnetim Gideri Olarak Değiştirdik -->
                <h6 style="margin-top: 5px">
                  {{ hesaplar.pazarlamafx }} {{ seciliparabirimi }}
                </h6>
              </div>
            </div>
            <div class="vx-row">
              <div class="vx-col w-full lg:w-3/12 bg-white text-center">
                <small>İhracat ({{ degerler.v1 }})</small>
                <hr style="margin-left: 25px; margin-right: 25px" />
                <h6 v-if="secilenUrun.ADET == 0 || secilenUrun == undefined">
                  {{ degerler.v1sonuc }} {{ seciliparabirimi }}
                </h6>
                <h6 v-if="secilenUrun.ADET > 0">
                  {{ degerler.v1sonuc }} {{ seciliparabirimi }} |
                  <b>{{ degerler.v1Adet }} {{ seciliparabirimi }}</b>
                </h6>
              </div>
              <div class="vx-col w-full lg:w-3/12 bg-white text-center">
                <small>Özel Kanal ({{ degerler.v2 }})</small>
                <hr style="margin-left: 25px; margin-right: 25px" />
                <h6 v-if="secilenUrun.ADET == 0 || secilenUrun == undefined">
                  {{ degerler.v2sonuc }} {{ seciliparabirimi }}
                </h6>
                <h6 v-if="secilenUrun.ADET > 0">
                  {{ degerler.v2sonuc }} {{ seciliparabirimi }} |
                  <b>{{ degerler.v2Adet }} {{ seciliparabirimi }}</b>
                </h6>
              </div>
              <div class="vx-col w-full lg:w-3/12 bg-white text-center">
                <small>Sistem Pazarlama ({{ degerler.v3 }})</small>
                <hr style="margin-left: 25px; margin-right: 25px" />
                <h6 v-if="secilenUrun.ADET == 0 || secilenUrun == undefined">
                  {{ degerler.v3sonuc }} {{ seciliparabirimi }}
                </h6>
                <h6 v-if="secilenUrun.ADET > 0">
                  {{ degerler.v3sonuc }} {{ seciliparabirimi }} |
                  <b>{{ degerler.v3Adet }} {{ seciliparabirimi }}</b>
                </h6>
              </div>
              <div class="vx-col w-full lg:w-3/12 bg-white text-center">
                <small>Discount ({{ degerler.v4 }})</small>
                <hr style="margin-left: 25px; margin-right: 25px" />
                <h6 v-if="secilenUrun.ADET == 0 || secilenUrun == undefined">
                  {{ degerler.v4sonuc }} {{ seciliparabirimi }}
                </h6>
                <h6 v-if="secilenUrun.ADET > 0">
                  {{ degerler.v4sonuc }} {{ seciliparabirimi }} |
                  <b>{{ degerler.v4Adet }} {{ seciliparabirimi }}</b>
                </h6>
              </div>
            </div>
            <div class="vx-row bg-grey mb-1">
              <div class="vx-col w-full lg:w-3/12 mt-1">
                <h6>Lisans Ücreti</h6>
                <vs-switch v-model="yuzdelikSwitch">
                  <span slot="off">Kapalı</span>
                  <span slot="on">Açık</span>
                </vs-switch>
              </div>
              <div
                class="vx-col w-full lg:w-3/12 mt-2"
                v-if="yuzdelikSwitch == true"
              >
                <h6>Yüzde Oranı(%):</h6>
              </div>
              <div
                class="vx-col w-full lg:w-2/12 mt-2"
                v-if="yuzdelikSwitch == true"
              >
                <vs-input
                  class="w-full"
                  type="number"
                  size="small"
                  v-model="yuzdelikAlan"
                />
              </div>
              <div
                class="vx-col w-full lg:w-4/12 mt-2"
                v-if="yuzdelikSwitch == true"
              >
                <vs-button
                  color="danger"
                  size="small"
                  class="w-full"
                  @click="yuzdeEkle()"
                >
                  Yüzde Ekle
                </vs-button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <div class="vx-row">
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
          @row-updated="degerGuncelle"
        >
          <DxEditing
            :allow-updating="true"
            :allow-editing="true"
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
          <DxColumn
            data-field="TIP"
            caption="Tip"
            :allow-editing="false"
            :width="80"
          />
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
                style="background-color: #fe9a00"
                :data="tr"
                :key="indextr"
                v-for="(tr, indextr) in data.data.SEVIYE"
              >
                |
              </div>
              <div class="vx-col w-full lg:w-1/12">{{ data.data.SEVIYE }}</div>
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
          <DxColumn
            data-field="OPERASYON"
            caption="Operasyon"
            :allow-editing="false"
            :width="110"
          />

          <DxColumn
            data-field="ANAKOD"
            caption="Ana Kod"
            :allow-editing="false"
            :visible="false"
          />

          <DxColumn
            data-field="MIKTAR"
            caption="Miktar"
            format="#,##0.###"
            data-type="number"
            :allow-editing="true"
            :visible="true"
            :width="85"
          />

          <DxColumn
            data-field="BIRIM"
            caption="Birim"
            :allow-editing="false"
            :width="75"
          />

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
            data-field="ORJ_SONALIMCOST"
            caption="Son Alım Cost"
            format="#,##0.00"
            data-type="number"
            :allow-editing="false"
            :visible="true"
            :width="100"
            cssClass="ColumnsAutomatic"
          />
          <DxColumn
            data-field="STDCOSTDIBB"
            caption="DİİB Fiyat"
            format="#,##0.00"
            data-type="number"
            :allow-editing="false"
            :visible="true"
            :width="100"
            cssClass="ColumnsAutomatic"
          />
          <DxColumn
            data-field="STDUNITCOST"
            caption="Ek Vergili Fiyat"
            format="#,##0.00"
            data-type="number"
            :allow-editing="false"
            :visible="true"
            :width="100"
            cssClass="ColumnsAutomatic"
          />
          <DxColumn
            data-field="TRUNITCOST"
            caption="Orj Fiyat"
            format="#,##0.00"
            data-type="number"
            :allow-editing="true"
            :visible="true"
            :width="100"
          />
          <DxColumn data-field="TRCURR" caption="Orj Birim">
            <DxLookup
              :data-source="trcurs"
              value-expr="text"
              display-expr="text"
            />
          </DxColumn>
          <!-- <DxColumn data-field="TRCURR" caption="Orj Birim" :allow-editing="false" :visible="true" /> -->
          <DxColumn
            data-field="SONALIMCOST"
            caption="Hesap Birim Fiyat"
            format="#,##0.00"
            data-type="number"
            :allow-editing="false"
            :visible="true"
            :width="100"
          />
          <DxColumn
            data-field="NEWBIRIM"
            caption="Secili Birim"
            :allow-editing="false"
            :visible="true"
          />
          <DxColumn
            data-field="SONALIMCOST_TOPLAM"
            caption="Toplam Fiyat"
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
            caption="G1(Direkt İşçilik)"
            format="#,##0.#####"
            data-type="number"
            :allow-editing="false"
            :visible="true"
          />
          <DxColumn
            data-field="G2"
            caption="G2(Endirekt İşçilik)"
            format="#,##0.#####"
            data-type="number"
            :allow-editing="false"
            :visible="true"
          />
          <DxColumn
            data-field="G3"
            caption="G3(Enerji Giderleri)"
            format="#,##0.#####"
            data-type="number"
            :allow-editing="false"
            :visible="true"
          />
          <DxColumn
            data-field="G4"
            caption="G4(Amortisman)"
            format="#,##0.#####"
            data-type="number"
            :allow-editing="false"
            :visible="true"
          />
          <DxColumn
            data-field="G5"
            caption="G5 (Bakım Onarım)"
            format="#,##0.#####"
            data-type="number"
            :allow-editing="false"
            :visible="true"
          />
          <DxColumn
            data-field="G6"
            caption="G6 (Kira Giderleri)"
            format="#,##0.#####"
            data-type="number"
            :allow-editing="false"
            :visible="true"
          />
          <DxColumn
            data-field="G7"
            caption="G7 (Nakliye + Hammaliye)"
            format="#,##0.#####"
            data-type="number"
            :allow-editing="false"
            :visible="true"
          />
          <DxColumn
            data-field="G8"
            caption="G8 (Sigorta Giderleri)"
            format="#,##0.#####"
            data-type="number"
            :allow-editing="false"
            :visible="true"
          />
          <DxColumn
            data-field="G9"
            caption="G9 (Diğer)"
            format="#,##0.#####"
            data-type="number"
            :allow-editing="false"
            :visible="true"
          />
          <DxColumn
            data-field="G10"
            caption="G10"
            format="#,##0.#####"
            data-type="number"
            :allow-editing="false"
            :visible="true"
            :width="60"
          />
          <!-- <DxColumn
            data-field="GTOPLAM"
            caption="GToplam"
            format="#,##0.##"
            data-type="number"
            :allow-editing="false"
            :visible="true"
            :width="90"
          />-->
          <DxColumn
            caption="İşlem"
            :width="140"
            alignment="right"
            :fixed="true"
            fixedPosition="right"
            cell-template="settingTemplate"
          />
          <template
            #settingTemplate="{ data }"
            style="margin-bottom: 0px !important"
          >
            <div class="vx-row" style="margin-top: 10px">
              <vx-tooltip text="Ekle">
                <vs-button
                  style="margin-left: 10px"
                  radius
                  color="success"
                  type="filled"
                  icon-pack="feather"
                  icon="icon-plus"
                  @click="satirEkle(data.data)"
                ></vs-button>
              </vx-tooltip>
              <vx-tooltip text="Detay">
                <vs-button
                  style="margin-left: 10px"
                  radius
                  color="warning"
                  type="filled"
                  icon-pack="feather"
                  icon="icon-search"
                  @click="DetayGetir(data.data)"
                ></vs-button>
              </vx-tooltip>

              <vx-tooltip text="Sil">
                <vs-button
                  style="margin-left: 10px"
                  radius
                  color="danger"
                  type="filled"
                  icon-pack="feather"
                  icon="icon-trash"
                  @click="satirSil(data.data)"
                ></vs-button>
              </vx-tooltip>
            </div>
          </template>
        </DxDataGrid>
      </div>
    </div>
    <vs-popup class="holamundo" title="Satır Detayı" :active.sync="popupDetay">
      <div class="vx-row" style="margin-top: 0px">
        <div class="vx-col w-full">
          <DxDataGrid
            :data-source="detayData"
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
            height="350px"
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
              data-field="MALZEME_KODU"
              caption="Stok Kodu"
              :allow-editing="false"
              :visible="true"
              :width="110"
            />
            <DxColumn
              data-field="MALZEME_ADI"
              caption="Stok Adı"
              :allow-editing="false"
              :visible="true"
              :width="400"
            />

            <DxColumn
              data-field="COST"
              caption="Cost"
              format="#,##0.###"
              data-type="number"
              :allow-editing="false"
              :visible="true"
              :width="85"
            />

            <DxColumn
              data-field="Yıl-Ay-Gün"
              caption="Yıl-Ay-Gün"
              data-type="date"
              format="dd/MM/yyyy"
              :width="120"
              :allow-editing="false"
            />
          </DxDataGrid>
        </div>
      </div>
    </vs-popup>
    <vs-popup
      class="holamundo"
      title="Kur Bilgisi Ekle"
      :active.sync="kurPopup"
    >
      <div class="vx-row mt-2">
        <div class="vx-col w-full" style="text-align: center">
          <vs-button class="w-full" color="danger" @click="logodanKurKaydet()"
            >Kur Bilgisini Logo'dan Getir Kaydet
          </vs-button>
        </div>
      </div>
      <div id="data-list-list-view" class="data-list-container mt-6">
        <div class="vx-row mb-6">
          <div class="vx-col sm:w-1/6 w-full">
            <vs-select
              autocomplete
              class="selectExample w-full"
              label="Yıl Seçiniz"
              v-model="requestTip.refnuM02"
            >
              <vs-select-item :value="2023" text="2023" />
              <vs-select-item :value="2024" text="2024" />
              <vs-select-item :value="2025" text="2025" />
            </vs-select>
          </div>
          <div class="vx-col sm:w-1/6 w-full">
            <vs-select
              autocomplete
              class="selectExample w-full"
              label="Ay Seçiniz"
              v-model="requestTip.reftexT02"
            >
              <vs-select-item value="Ocak" text="Ocak" />
              <vs-select-item value="Şubat" text="Şubat" />
              <vs-select-item value="Mart" text="Mart" />
              <vs-select-item value="Nisan" text="Nisan" />
              <vs-select-item value="Mayıs" text="Mayıs" />
              <vs-select-item value="Haziran" text="Haziran" />
              <vs-select-item value="Temmuz" text="Temmuz" />
              <vs-select-item value="Ağustos" text="Ağustos" />
              <vs-select-item value="Eylül" text="Eylül" />
              <vs-select-item value="Ekim" text="Ekim" />
              <vs-select-item value="Kasım" text="Kasım" />
              <vs-select-item value="Aralık" text="Aralık" />
            </vs-select>
          </div>
          <div class="vx-col sm:w-1/6 w-full">
            <vs-select
              autocomplete
              class="selectExample w-full"
              label="Para Birimi"
              v-model="requestTip.reftexT03"
            >
              <vs-select-item value="USD" text="USD" />
              <vs-select-item value="EUR" text="EUR" />
              <vs-select-item value="GBP" text="GBP" />
            </vs-select>
          </div>
          <div class="vx-col sm:w-1/6 w-full">
            <label>SatınAlma Kur</label>
            <vs-input
              class="w-full"
              type="number"
              v-model="requestTip.refnuM03"
            />
          </div>
          <div class="vx-col sm:w-1/6 w-full">
            <label>Satış Kur</label>
            <vs-input
              class="w-full"
              type="number"
              v-model="requestTip.refnuM04"
            />
          </div>
          <div class="vx-col sm:w-1/6 w-full">
            <vs-button
              class="mr-3 mb-2"
              width="100%"
              style="float: right; margin-top: 20px"
              @click="saveKur()"
              >Kaydet</vs-button
            >
          </div>
        </div>
        <div class="vx-row">
          <div class="vx-col w-full">
            <DxDataGrid
              :data-source="kurData"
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
              height="550px"
            >
              <DxEditing
                :allow-updating="false"
                :allow-adding="false"
                mode="cell"
                :allow-deleting="false"
                :use-icons="true"
              />

              <DxPaging :enabled="false" />

              <DxExport :enabled="false" :allow-export-selected-data="false" />
              <DxColumnFixing :enabled="false" />
              <DxColumnChooser :enabled="false" />
              <DxGroupPanel :visible="true" />
              <DxHeaderFilter :visible="true" />
              <DxFilterRow :visible="false" />
              <DxFilterPanel :visible="false" />
              <DxGrouping :auto-expand-all="true" />
              <DxColumn
                data-field="refnuM02"
                caption="Yıl"
                data-type="number"
                :allow-editing="false"
                :visible="true"
                sort-order="desc"
              />
              <DxColumn
                data-field="reftexT02"
                caption="Ay"
                :allow-editing="false"
                :visible="true"
              />
              <DxColumn
                data-field="refnuM03"
                caption="Satın Alma Kur"
                format="#,##0.###"
                data-type="number"
                :allow-editing="false"
                :visible="true"
              />
              <DxColumn
                data-field="refnuM04"
                caption="Satış Kur"
                format="#,##0.###"
                data-type="number"
                :allow-editing="false"
                :visible="true"
              />
              <DxColumn
                data-field="reftexT03"
                caption="Para Birimi"
                :allow-editing="false"
                :visible="true"
                :width="110"
              />
              <DxColumn
                :width="140"
                :fixed="true"
                caption="İşlemler"
                fixedPosition="right"
                cellTemplate="KartTemplate"
              ></DxColumn>

              <template #KartTemplate="{ data }">
                <div class="flex flex-wrap">
                  <vx-tooltip text="Sil">
                    <vs-button
                      style="margin-left: 5px"
                      radius
                      color="danger"
                      type="filled"
                      icon-pack="feather"
                      icon="icon-delete"
                      @click="
                        () => {
                          removeTip(data.data.id);
                        }
                      "
                    ></vs-button>
                  </vx-tooltip>
                </div>
              </template>
            </DxDataGrid>
          </div>
        </div>
      </div>
    </vs-popup>
    <vs-popup
      class="holamundo"
      title="Kur Bilgisi Ekle"
      :active.sync="waitPopup"
    >
      <div style="text-align: center">
        <h4>Hesaplama Yapılıyor Lütfen Bekleyiniz..</h4>
      </div>
    </vs-popup>

    <vs-popup class="holamundo" title="Satır Ekle" :active.sync="addPopup">
      <div class="vx-row">
        <div class="vx-col w-full">
          <label style="color: red">Ürün Seçiniz</label>
          <v-select
            label="AD"
            :filterable="false"
            :options="urunler"
            v-model="eklenecekUrun"
            :getOptionLabel="(urunler) => urunler.AD"
            @search="eklenecekurunonSearch"
          >
            <template slot="no-options">Ürün ara..</template>
            <template slot="option" slot-scope="option">
              <div class="d-center">
                {{ option["AD"] }} - {{ option["KOD"] }}
              </div>
            </template>
            <template slot="selected-option" slot-scope="option">
              <div class="selected d-center">
                {{ option["AD"] }} - {{ option["KOD"] }}
              </div>
            </template>
          </v-select>
        </div>
      </div>

      <div class="vx-row" style="margin-top: 35px">
        <div class="vx-col w-full sm:w-2/3"></div>
        <div class="vx-col w-full sm:w-1/3">
          <vs-button
            class="w-full"
            style="margin-left: 10px"
            color="success"
            @click="satirEkleSend()"
            >Satır Ekle</vs-button
          >
        </div>
      </div>
    </vs-popup>

    <vs-popup
      class="holamundo"
      title="Taslaklar"
      :active.sync="taslakPopup"
      fullscreen
    >
      <div class="vx-row" style="margin-top: 0px">
        <div class="vx-col w-full">
          <DxDataGrid
            :data-source="taslaklarSource"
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
              data-field="ID"
              caption="No"
              :allow-editing="false"
              :visible="true"
              :width="50"
              sort-order="desc"
            />
            <DxColumn
              data-field="KOD"
              caption="Stok Kodu"
              :allow-editing="false"
              :visible="true"
              :width="110"
            />
            <DxColumn
              data-field="AD"
              caption="Stok Adı"
              :allow-editing="false"
              :visible="true"
              :width="300"
            />
            <DxColumn
              data-field="YIL"
              caption="Yıl"
              :allow-editing="false"
              :visible="true"
              :width="85"
            />
            <DxColumn
              data-field="AY"
              caption="Ay"
              :allow-editing="false"
              :visible="true"
              :width="85"
            />
            <DxColumn
              data-field="PARABIRIMI"
              caption="Para Birimi"
              :allow-editing="false"
              :visible="true"
              :width="85"
            />
            <DxColumn
              data-field="KRITER3"
              caption="DİİB / EK Vergili"
              :allow-editing="false"
              :visible="true"
              cell-template="kriterTemplate"
            />
            <template
              #kriterTemplate="{ data }"
              style="margin-bottom: 0px !important"
            >
              <div class="vx-row">
                <div class="vx-col">
                  <h5 v-if="data.data.KRITER3 == '1'">DİİB'li Fiyat</h5>
                  <h5 v-if="data.data.KRITER3 == '0'">Ek Vergili Fiyat</h5>
                </div>
              </div>
            </template>
            <DxColumn
              data-field="TARIH"
              caption="Kayıt Tarihi"
              data-type="datetime"
              format="dd/MM/yyyy HH:mm"
              :width="150"
              :allow-editing="false"
            />
            <DxColumn
              data-field="ACIKLAMA"
              caption="Açıklama"
              :allow-editing="false"
              :visible="true"
            />
            <DxColumn
              caption="İşlem"
              :width="140"
              alignment="right"
              :fixed="true"
              fixedPosition="right"
              cell-template="settingTemplate"
            />
            <template
              #settingTemplate="{ data }"
              style="margin-bottom: 0px !important"
            >
              <div class="vx-row">
                <div class="vx-col w-full lg:w-6/12">
                  <vx-tooltip text="Taslağı Getir">
                    <vs-button
                      color="warning"
                      style="padding: 7px"
                      type="filled"
                      icon-pack="feather"
                      icon="icon-search"
                      @click="taslakAc(data.data)"
                      >Aç</vs-button
                    >
                  </vx-tooltip>
                </div>
                <div class="vx-col w-full lg:w-6/12">
                  <vx-tooltip text="Taslak Sil Getir">
                    <vs-button
                      color="danger"
                      style="padding: 7px"
                      type="filled"
                      icon-pack="feather"
                      icon="icon-trash"
                      @click="taslakSil(data.data)"
                      >Sil</vs-button
                    >
                  </vx-tooltip>
                </div>
              </div>
            </template>
          </DxDataGrid>
        </div>
      </div>
    </vs-popup>

    <vs-popup
      class="holamundo"
      title="Kur Bilgisi Ekle"
      :active.sync="taslakAciklamaPopup"
    >
      <div class="vx-row mt-2">
        <div class="vx-col w-full" style="text-align: center">
          <h6>Taslak Kaydı için Açıklama Giriniz..</h6>
        </div>
      </div>
      <div class="vx-row" style="margin-top: 30px">
        <div class="vx-col w-full lg:w-2/12" style="text-align: center"></div>
        <div class="vx-col w-full lg:w-4/12" style="text-align: center">
          <vs-textarea
            class="w-full"
            v-model="taslakAciklama"
            maxlength="240"
          />
        </div>
        <div class="vx-col w-full lg:w-4/12" style="text-align: center">
          <vs-button
            class="w-full"
            style="margin-left: 5px"
            color="danger"
            @click="tasklakKaydet()"
            >Kaydet</vs-button
          >
        </div>
        <div class="vx-col w-full lg:w-2/12" style="text-align: center"></div>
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
  DxForm,
  DxPaging,
  DxScrolling,
  DxEditing,
  DxFormat,
  DxLookup,
  DxToolbar,
  DxItem,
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
  DxAsyncRule,
} from "devextreme-vue/validator";
import vSelect from "vue-select";
function bulunduguAyYazili(ayIndex) {
  // Ay isimlerini tutan bir dizi
  var aylar = [
    "Ocak",
    "Şubat",
    "Mart",
    "Nisan",
    "Mayıs",
    "Haziran",
    "Temmuz",
    "Ağustos",
    "Eylül",
    "Ekim",
    "Kasım",
    "Aralık",
  ];
  // Verilen ayIndex'i kullanarak ay ismini dizi kullanarak al
  var ayYazili = aylar[ayIndex - 1]; // -1 çünkü JavaScript'te aylar 0'dan başlar (0 Ocak, 1 Şubat, ... 11 Aralık)
  return ayYazili;
}

function formatSayi(deger1, deger2) {
  var satir = deger1 / deger2;

  return satir.toFixed(4);
}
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
    DxAsyncRule,
  },
  data() {
    return {
      userEmail: "",
      gelenData: new DataSource({
        store: new ArrayStore({
          data: null,
        }),
      }),
      detayData: new DataSource({
        store: new ArrayStore({
          data: null,
        }),
      }),
      kurData: new DataSource({
        store: new ArrayStore({
          data: null,
        }),
      }),
      pageSizes: [50, 100, 200, 500],
      filterBuilderPopupPosition: {
        of: window,
        at: "top",
        my: "top",
        offset: { y: 10 },
      },
      kriterler: {
        barkod: "",
        kodAdSource: {},
      },
      secilenUrun: {
        KOD: "",
        AD: "",
        ADET: 0,
      },
      urunler: [],
      selectedMoon: null,
      selectedYear: "",
      yilSecimleri: [],
      popupDetay: false,
      degerler: {
        v1: 0,
        v1sonuc: 0,
        v1Adet: 0,
        v2: 0,
        v2sonuc: 0,
        v2Adet: 0,
        v3: 0,
        v3sonuc: 0,
        v3Adet: 0,
        v4: 0,
        v4sonuc: 0,
        v4Adet: 0,
      },
      kriter3: "0",
      hesaplar: {
        g1g9: 0,
        hammaliyet: 0,
        pazarlama: 0,
        maliyet: 0,
        g1g9fx: 0,
        hammaliyetfx: 0,
        pazarlamafx: 0,
        maliyetfx: 0,
      },
      kurPopup: false,
      kurlar: [],
      getKur: "LogoStandartMaliyet",
      requestTip: {
        reftexT01: "LogoStandartMaliyet",
        reftexT02: "", //Ay bilgisi
        reftexT03: "", // para birimi
        refnuM02: 0,
        refnuM03: 0, // Satın alma Kur bilgisi
        refnuM04: 0, // satış kur bilgisi
      },
      trcurs: [
        { text: "TL" },
        { text: "USD" },
        { text: "EUR" },
        { text: "GBP" },
      ],
      selectedPrice: "USD",
      selectedKur: "",
      KurAyYıl: "Bekliyor", // Tablo kısmı gösterim için
      AySatinAlmaUSD: 0, // Satın alma Kur bilgisi
      AySatisUSD: 0, // satış kur bilgisi
      AySatinAlmaEUR: 0, // Satın alma Kur bilgisi
      AySatisEUR: 0, // satış kur bilgisi
      AySatinAlmaGBP: 0, // Satın alma Kur bilgisi
      AySatisGBP: 0, // satış kur bilgisi
      seciliparabirimi: "$",
      waitPopup: false,
      rowsData: [],

      //yuzdelik
      yuzdelikSwitch: false,
      yuzdelikAlan: 0,

      // Satır Ekle Models
      addPopup: false,
      eklenecekUrun: "",
      satirMiktar: 0,
      secilenSatir: "",
      //Taslak modelleri
      taslakPopup: false,
      taslakAciklamaPopup: false,
      taslakAciklama: "",
      taslaklarSource: new DataSource({
        store: new ArrayStore({
          data: null,
        }),
      }),

      //
      logoKurOrt: [],
    };
  },
  created() {
    this.KurBilgisiGetir();
    this.LogoYilSecimGetir();
    var user = JSON.parse(localStorage.getItem("UserData"));
    this.userEmail = user.email;
    this.logoKurGetir(); // Bunu logo daki kur bilgisini getirip bizdeki tabloya kaydetmek için kullanacağım...
  },
  methods: {
    async logodanKurKaydet() {
      var satirlar = this.kurData.store()._array;
      const eksikListe = [];
      this.logoKurOrt.forEach((kur) => {
        const eslesenVar = satirlar.some(
          (satir) =>
            satir.reftexT02 === kur.AY &&
            satir.refnuM02 === parseInt(kur.YIL) &&
            satir.reftexT03 === kur.DOVIZTURU
        );
        if (!eslesenVar) {
          eksikListe.push(kur);
        }
      });
      if (eksikListe.length > 0) {
        this.$vs.loading();
        for (const eksik of eksikListe) {
          const request = {
            reftexT01: "LogoStandartMaliyet",
            reftexT02: eksik.AY,
            reftexT03: eksik.DOVIZTURU,
            refnuM02: parseInt(eksik.YIL),
            refnuM03: eksik.ORTALAMAKUR,
            refnuM04: eksik.ORTALAMAKUR,
          };

          try {
            await this.$http.post("GenelAmacli/Create", request);
          } catch (error) {
            this.$vs.notify({
              title: "Hata",
              text:
                error.response && error.response.data
                  ? error.response.data
                  : "Bilinmeyen hata",
              color: "danger",
              position: "top-center",
            });
            this.$vs.loading.close();
            return; // Hata alırsan döngüyü durdurup çık
          }
        }

        // Tüm kayıtlar bittiyse
        this.$vs.notify({
          title: "Başarılı",
          text: "Logo kur bilgileri senkronize edildi..!",
          color: "success",
          position: "top-center",
        });
        await this.KurBilgisiGetir();
      } else {
        this.$vs.loading.close();
        this.$vs.notify({
          title: "Başarılı",
          text: "Logo kur bilgileri senkronize edildi..!",
          color: "success",
          position: "top-center",
        });
      }
      this.$vs.loading.close();
      this.$vs.loading.close();
    },
    async logoKurGetir() {
      this.kriterler1 = {
        queryKey: "LogoOrtalamaKurGetir",
      };
      await this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then((response) => {
          this.$vs.loading.close();
          if (response.status == 200) {
            var satirlar = JSON.parse(response.data.data.dataJson);
            this.logoKurOrt = satirlar;
          }
        })
        .catch((error) => {
          this.$vs.loading.close();
          this.$vs.notify({
            title: "Hata",
            text: error.message,
            color: "danger",
            position: "top-center",
          });
        });
    },
    // Logo kur getir
    async yuzdeEkle() {
      if (this.yuzdelikSwitch != true) {
        this.$vs.notify({
          title: "Hata",
          text: "Yüzdelik hesap açık değil !",
          color: "danger",
          position: "top-center",
        });
        return;
      }
      if (
        this.yuzdelikAlan == 0 ||
        this.yuzdelikAlan == "" ||
        this.yuzdelikAlan == null
      ) {
        this.$vs.notify({
          title: "Hata",
          text: "Yüzdelik Oran Sıfıra Eşit Olamaz !",
          color: "danger",
          position: "top-center",
        });
        return;
      }

      const yuzdelikArtis = 1 + this.yuzdelikAlan / 100;

      if (
        this.degerler.v1sonuc > 0 &&
        this.degerler.v2sonuc > 0 &&
        this.degerler.v3sonuc > 0 &&
        this.degerler.v4sonuc > 0
      ) {
        this.degerler.v1sonuc *= yuzdelikArtis;
        this.degerler.v1sonuc = this.degerler.v1sonuc.toFixed(2);
        this.degerler.v1Adet *= yuzdelikArtis;
        this.degerler.v1Adet = this.degerler.v1Adet.toFixed(4);

        this.degerler.v2sonuc *= yuzdelikArtis;
        this.degerler.v2sonuc = this.degerler.v2sonuc.toFixed(2);
        this.degerler.v2Adet *= yuzdelikArtis;
        this.degerler.v2Adet = this.degerler.v2Adet.toFixed(4);

        this.degerler.v3sonuc *= yuzdelikArtis;
        this.degerler.v3sonuc = this.degerler.v3sonuc.toFixed(2);
        this.degerler.v3Adet *= yuzdelikArtis;
        this.degerler.v3Adet = this.degerler.v3Adet.toFixed(4);

        this.degerler.v4sonuc *= yuzdelikArtis;
        this.degerler.v4sonuc = this.degerler.v4sonuc.toFixed(2);
        this.degerler.v4Adet *= yuzdelikArtis;
        this.degerler.v4Adet = this.degerler.v4Adet.toFixed(4);

        this.$vs.notify({
          title: "Hata",
          text: "Lisans Ücreti Eklendi.",
          color: "success",
          position: "top-center",
        });
      } else {
        this.$vs.notify({
          title: "Hata",
          text: "Hesaplama Yapılmadan Yüzdelik artış eklenemez..!",
          color: "danger",
          position: "top-center",
        });
        return;
      }
    },

    async taslakSil(data) {
      this.$vs.dialog({
        type: "confirm",
        color: "danger",
        title: `Taslak`,
        text: "Seçili Taslağı Silmek istediğinizden eminmisiniz.",
        acceptText: "Sil",
        cancelText: "Vazgeç",
        accept: async () => {
          var request = {
            queryKey: "LogoStandartMaliyetTaslakSil",
            args: [
              {
                key: "@ID",
                value: data.ID.toString(),
              },
            ],
          };
          this.$http
            .post("v1/Dynamic/GetAllWithParams", request)
            .then(async (response2) => {
              this.$vs.loading.close();
              if (response2.status == 200) {
                notify("Silme İşlemi Başarıyla Tamamlandı", "success", 2000);
                this.taslakPopup = false;
                this.$vs.loading.close();
              }
            })
            .catch((error) => {
              this.$vs.notify({
                title: "Hata",
                text: error.message,
                color: "danger",
                position: "top-center",
              });
              this.$vs.loading.close();
            });
        },
      });
    },
    async taslakAc(data) {
      this.secilenUrun.KOD = data.KOD;
      this.secilenUrun.AD = data.AD;
      this.secilenUrun.ADET = data.ADET;
      this.selectedMoon = data.AY;
      if (data.YIL != "") {
        var secYil = this.yilSecimleri.filter((s) => s.YIL == data.YIL);
        if (secYil.length > 0) {
          this.selectedYear = secYil[0];
        }
      }

      this.selectedPrice = data.PARABIRIMI;
      this.kriter3 = data.KRITER3;
      this.degerler.v1 = 0;
      this.degerler.v1sonuc = 0;
      this.degerler.v1Adet = 0;
      this.degerler.v2 = 0;
      this.degerler.v2sonuc = 0;
      this.degerler.v2Adet = 0;
      this.degerler.v3 = 0;
      this.degerler.v3sonuc = 0;
      this.degerler.v3Adet = 0;
      this.degerler.v4 = 0;
      this.degerler.v4sonuc = 0;
      this.degerler.v4Adet = 0;
      this.hesaplar.g1g9 = 0;
      this.hesaplar.hammaliyet = 0;
      this.hesaplar.pazarlama = 0;
      this.hesaplar.maliyet = 0;
      this.hesaplar.g1g9fx = 0;
      this.hesaplar.hammaliyetfx = 0;
      this.hesaplar.pazarlamafx = 0;
      this.hesaplar.maliyetfx = 0;

      var satirlar = JSON.parse(data.JSONDATA);
      this.gelenData = new DataSource({
        store: new ArrayStore({
          data: null,
        }),
      });
      this.rowsData = satirlar;
      satirlar.forEach((or) => {
        this.gelenData
          .store()
          .insert(or)
          .then(() => this.gelenData.reload());
      });
      this.taslakPopup = false;
    },
    async temizle() {
      this.secilenUrun.KOD = "";
      this.secilenUrun.AD = "";
      this.secilenUrun.ADET = 0;
      this.selectedMoon = null;

      this.selectedPrice = "USD";
      this.kriter3 = "0";
      this.degerler.v1 = 0;
      this.degerler.v1sonuc = 0;
      this.degerler.v1Adet = 0;
      this.degerler.v2 = 0;
      this.degerler.v2sonuc = 0;
      this.degerler.v2Adet = 0;
      this.degerler.v3 = 0;
      this.degerler.v3sonuc = 0;
      this.degerler.v3Adet = 0;
      this.degerler.v4 = 0;
      this.degerler.v4sonuc = 0;
      this.degerler.v4Adet = 0;
      this.hesaplar.g1g9 = 0;
      this.hesaplar.hammaliyet = 0;
      this.hesaplar.pazarlama = 0;
      this.hesaplar.maliyet = 0;
      this.hesaplar.g1g9fx = 0;
      this.hesaplar.hammaliyetfx = 0;
      this.hesaplar.pazarlamafx = 0;
      this.hesaplar.maliyetfx = 0;

      this.yuzdelikAlan = 0;
      this.yuzdelikSwitch = false;
      this.gelenData = new DataSource({
        store: new ArrayStore({
          data: null,
        }),
      });
    },
    async tasklaklar() {
      await this.temizle();
      this.taslaklarSource = new DataSource({
        store: new ArrayStore({
          data: null,
        }),
      });
      this.kriterler1 = {
        metin1: this.userEmail,
        queryKey: "LogoStandartMaliyetTaslaklariGetir",
      };
      await this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then(async (res) => {
          if (res.status == 200) {
            var satirlar = JSON.parse(res.data.data.dataJson);
            satirlar.forEach((or) => {
              this.taslaklarSource
                .store()
                .insert(or)
                .then(() => this.taslaklarSource.reload());
            });
            this.taslakPopup = true;
          }
        })
        .catch((error) => {
          this.$vs.loading.close();
          this.$vs.notify({
            title: "Hata",
            text: error.response.data.Message,
            color: "red",
            position: "top-center",
          });
        });
    },
    // Kaydet Öncesi Açıklama popup açılmadan kontrol ediyorum eksik var mı ?
    async taslakAciklamaMethod() {
      if (this.secilenUrun.KOD == null || this.secilenUrun.KOD == "") {
        notify("Lütfet Ürün Seçimi Yapınız !!", "error", 2000);
        return;
      }
      if (this.selectedMoon == null || this.selectedMoon == "") {
        notify("Lütfet Tarih Seçimi Yapınız !!", "error", 2000);
        return;
      }
      if (this.selectedPrice == null || this.selectedPrice == "") {
        notify("Lütfet Parabirimi Seçimi Yapınız !!", "error", 2000);
        return;
      }
      if (this.selectedYear == null || this.selectedYear == "") {
        notify("Lütfet Yıl Seçimi Yapınız !!", "error", 2000);
        return;
      }
      if (this.rowsData == null || this.rowsData == "") {
        notify("Ürün Ağacı Yok", "error", 2000);
        return;
      }
      this.taslakAciklama = "";
      this.taslakAciklamaPopup = true;
    },
    // Kaydet Kontrolü Mevcut
    async tasklakKaydet() {
      var jsonRows = JSON.stringify(this.rowsData);
      jsonRows = jsonRows.replaceAll("'", "");
      var request = {
        queryKey: "LogoStandartMaliyetTaslakKaydet",
        args: [
          {
            key: "@KOD",
            value: this.secilenUrun.KOD,
          },
          {
            key: "@AD",
            value: this.secilenUrun.AD,
          },
          {
            key: "@MIKTAR",
            value: this.secilenUrun.ADET.toString(),
          },
          {
            key: "@KRITER3",
            value: this.kriter3,
          },
          {
            key: "@PARABIRIMI",
            value: this.selectedPrice,
          },
          {
            key: "@YIL",
            value: this.selectedYear.YIL.toString(),
          },
          {
            key: "@AY",
            value: this.selectedMoon.toString(),
          },
          {
            key: "@ACIKLAMA",
            value: this.taslakAciklama,
          },
          {
            key: "@JSONDATA",
            value: jsonRows,
          },
          {
            key: "@D7KUSER",
            value: this.userEmail,
          },
        ],
      };

      this.$http
        .post("v1/Dynamic/GetAllWithParams", request)
        .then(async (response2) => {
          this.$vs.loading.close();
          if (response2.status == 200) {
            notify("Kayıt Başarıyla Tamamlandı", "success", 2000);
            this.taslakAciklamaPopup = false;
            this.$vs.loading.close();
          }
        })
        .catch((error) => {
          this.$vs.notify({
            title: "Hata",
            text: error.message,
            color: "danger",
            position: "top-center",
          });
          this.$vs.loading.close();
        });
    },
    async satirEkleSend() {
      this.$vs.loading();
      this.kriterler1 = {
        metin1: this.eklenecekUrun.KOD,
        metin2: this.selectedMoon.toString(),
        metin3: this.selectedYear.YIL.toString(),
        queryKey: "LogoStandatMaliyetStokKartıEkleGetir",
      };
      await this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then(async (res) => {
          if (res.status == 200) {
            var satirlar = JSON.parse(res.data.data.dataJson);
            if (satirlar.length == 0) {
              var addModel = {
                SIRANO: this.secilenSatir.SIRANO + 1,
                DD: 1,
                ANAKOD: this.secilenSatir.ANAKOD,
                ALTKOD: this.eklenecekUrun.KOD,
                SEVIYE: this.secilenSatir.SEVIYE + 1,
                MIKTAR: 0,
                BIRIM: this.eklenecekUrun.BIRIM,
                EKBILGI1: "",
                EKBILGI2: "",
                OPERASYON: "",
                TIP: "EKLENEN",
                CINS: "",
                STDUNITCOST: 0,
                STDCOSTDIBB: 0,
                ORJ_SONALIMCOST: 0,
                TRUNITCOST: 0,
                TRCURR: "TL",
                SONALIMCOST: 0,
                G1: 0,
                G2: 0,
                G3: 0,
                G4: 0,
                G5: 0,
                G6: 0,
                G7: 0,
                G8: 0,
                G9: 0,
                G10: 0,
                V1: 0,
                V2: 0,
                V3: 0,
                V4: 0,
                V1SONUC: 0,
                V2SONUC: 0,
                V3SONUC: 0,
                V4SONUC: 0,
                GTOPLAM: 0,
                GTUTAR: 0,
                BIRLESIM: "",
                TOPLAM: 0,
                STDCOSTDIBB_TOPLAM: 0,
                SONALIMCOST_TOPLAM: 0,
                STDUNITCOST_TOPLAM: 0,
                NAME: this.eklenecekUrun.AD,
                NEWBIRIM: "",
              };
            } else {
              var satir = satirlar[0];
              var addModel = {
                SIRANO: this.secilenSatir.SIRANO + 1,
                DD: 1,
                ANAKOD: this.secilenSatir.ANAKOD,
                ALTKOD: this.eklenecekUrun.KOD,
                SEVIYE: this.secilenSatir.SEVIYE + 1,
                MIKTAR: 0,
                BIRIM: this.eklenecekUrun.BIRIM,
                EKBILGI1: "",
                EKBILGI2: "",
                OPERASYON: "",
                TIP: "EKLENEN",
                CINS: "",
                STDUNITCOST: satir.STDUNITCOST,
                STDCOSTDIBB: satir.STDCOSTDIBB,
                ORJ_SONALIMCOST: 0,
                TRUNITCOST: satir.TRUNITCOST,
                TRCURR: satir.TRCURR,
                SONALIMCOST: satir.SONALIMCOST,
                G1: satir.G1,
                G2: satir.G2,
                G3: satir.G3,
                G4: satir.G4,
                G5: satir.G5,
                G6: satir.G6,
                G7: satir.G7,
                G8: satir.G8,
                G9: satir.G9,
                G10: satir.G10,
                V1: satir.V1,
                V2: satir.V2,
                V3: satir.V3,
                V4: satir.V4,
                V1SONUC: 0,
                V2SONUC: 0,
                V3SONUC: 0,
                V4SONUC: 0,
                GTOPLAM: 0,
                GTUTAR: 0,
                BIRLESIM: "",
                TOPLAM: 0,
                STDCOSTDIBB_TOPLAM: 0,
                SONALIMCOST_TOPLAM: 0,
                STDUNITCOST_TOPLAM: 0,
                NAME: this.eklenecekUrun.AD,
                NEWBIRIM: "",
              };
            }
            this.gelenData = new DataSource({
              store: new ArrayStore({
                data: null,
              }),
            });
            var say = 1;
            var newSatirlar = this.rowsData;
            var clearRows = [];
            for (var i = 0; i < newSatirlar.length; i++) {
              if (newSatirlar[i].SIRANO == this.secilenSatir.SIRANO) {
                clearRows.push(newSatirlar[i]);
                clearRows.push(addModel);
                say = say + 2;
              } else {
                newSatirlar[i].SIRANO = say;
                clearRows.push(newSatirlar[i]);
                say = say + 1;
              }
            }
            this.rowsData = clearRows;
            this.rowsData.forEach((or) => {
              this.gelenData
                .store()
                .insert(or)
                .then(() => this.gelenData.reload());
            });
            this.$vs.loading.close();
            this.addPopup = false;
          }
        })
        .catch((error) => {
          this.$vs.loading.close();
          this.$vs.notify({
            title: "Hata",
            text: error.response.data.Message,
            color: "red",
            position: "top-center",
          });
        });
    },
    async satirEkle(data) {
      this.eklenecekUrun = "";
      this.addPopup = true;
      this.secilenSatir = data;
    },
    async degerGuncelle(e) {
      var satir = e.data;

      this.rowsData.forEach((x) => {
        if (x.SIRANO == e.data.SIRANO) {
          x.ORJ_SONALIMCOST = e.data.ORJ_SONALIMCOST;
          x.STDCOSTDIBB = e.data.STDCOSTDIBB;
          x.TRUNITCOST = e.data.TRUNITCOST;
          x.STDUNITCOST = e.data.STDUNITCOST;
          x.MIKTAR = e.data.MIKTAR;
        }
      });
    },
    async satirSil(data) {
      this.$vs.dialog({
        type: "confirm",
        color: "danger",
        title: `Ürün Ağacı`,
        text: "Seçili Silmek istediğinizden eminmisiniz.",
        acceptText: "Sil",
        cancelText: "Vazgeç",
        accept: async () => {
          var kontrol = data.BIRLESIM + " | " + data.ALTKOD;
          var satirlar = this.rowsData;
          for (var i = 0; i < satirlar.length; i++) {
            if (satirlar[i].BIRLESIM.includes(kontrol)) {
              this.$vs.loading.close();
              notify("Alt Seviye Var Silinemez.!", "error", 3000);
              return;
            }
          }
          this.gelenData = new DataSource({
            store: new ArrayStore({
              data: null,
            }),
          });
          this.rowsData = [];
          for (let i = 0; i < satirlar.length; i++) {
            const or = satirlar[i];
            if (or.SIRANO !== data.SIRANO) {
              this.rowsData.push(or);
            }
          }
          var say = 1;
          for (let i = 0; i < this.rowsData.length; i++) {
            const x = this.rowsData[i];
            x.SIRANO = say;
            this.gelenData
              .store()
              .insert(x)
              .then(() => this.gelenData.reload());
            say = say + 1;
          }
        },
      });
    },
    async paraBirimiDuzelt() {
      if (this.selectedPrice == "USD") {
        this.seciliparabirimi = "$";
      } else if (this.selectedPrice == "EUR") {
        this.seciliparabirimi = "€";
      } else if (this.selectedPrice == "GBP") {
        this.seciliparabirimi = "£";
      } else if (this.selectedPrice == "TL") {
        this.seciliparabirimi = "₺";
      }
    },
    async removeTip(e) {
      this.$vs.dialog({
        type: "confirm",
        color: "danger",
        title: `Fiyat Sil`,
        text: "Silmek istediğinizden eminmisiniz.",
        acceptText: "Sil",
        cancelText: "Vazgeç",
        accept: async () => {
          this.$http
            .delete("GenelAmacli/Delete?id=" + e)
            .then((response) => {
              this.$vs.notify({
                title: "Başarılı",
                text: "İşlem Tipi silindi.",
                color: "success",
                position: "top-center",
              });
              this.KurBilgisiGetir();
            })
            .catch((error) => {
              this.$vs.notify({
                title: "Hata",
                text: error.response.data,
                color: "danger",
                position: "top-center",
              });
            });
        },
      });
    },
    async kurGuncelle() {
      await this.KurBilgisiGetir();
      this.requestTip.reftexT02 = "";
      this.requestTip.reftexT03 = "";

      this.kurPopup = true;
    },
    // Kur Bilgisi Ekle
    async saveKur() {
      if (
        this.requestTip.refnuM03 == 0 ||
        this.requestTip.refnuM03 == null ||
        this.requestTip.refnuM03 == ""
      ) {
        notify("Fiyat Bilgisi Boş Olamaz", "error", 2000);
        return;
      }
      if (
        this.requestTip.refnuM04 == 0 ||
        this.requestTip.refnuM04 == null ||
        this.requestTip.refnuM04 == ""
      ) {
        notify("Fiyat Bilgisi Boş Olamaz", "error", 2000);
        return;
      }
      if (
        this.requestTip.refnuM02 == 0 ||
        this.requestTip.refnuM02 == null ||
        this.requestTip.refnuM02 == ""
      ) {
        notify("Yıl Bilgisi Boş Olamaz", "error", 2000);
        return;
      }
      if (
        this.requestTip.reftexT02 == 0 ||
        this.requestTip.reftexT02 == null ||
        this.requestTip.reftexT02 == ""
      ) {
        notify("Ay Bilgisi Boş Olamaz", "error", 2000);
        return;
      }
      if (
        this.requestTip.reftexT03 == 0 ||
        this.requestTip.reftexT03 == null ||
        this.requestTip.reftexT03 == ""
      ) {
        notify("Para Birimi Boş Olamaz", "error", 2000);
        return;
      }

      this.kriterler1 = {
        metin1: this.requestTip.reftexT02, //ay
        metin2: this.requestTip.reftexT03, //Parabirimi
        metin3: this.requestTip.refnuM02.toString(), // yıl
        queryKey: "StandartMaliyetFiyatBilgisiKontrol",
      };

      await this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then(async (response) => {
          var cevap = JSON.parse(response.data.data.dataJson);
          if (cevap.length > 0) {
            this.$vs.notify({
              title: "Hata",
              text: "Aynı Kayıt Zaten Mevcut..",
              color: "danger",
              position: "top-center",
            });
          } else {
            this.$vs.loading();
            this.showStatusPopup = false;
            this.$http
              .post("GenelAmacli/Create", this.requestTip)
              .then((res) => {
                this.$vs.notify({
                  title: "Başarılı",
                  text: "İşlem Tipi kaydı başarılı.",
                  color: "success",
                  position: "top-center",
                });
                this.KurBilgisiGetir();
                this.$vs.loading.close();
              })
              .catch((error) => {
                this.$vs.notify({
                  title: "Hata",
                  text: error.res.data,
                  color: "danger",
                  position: "top-center",
                });
                this.$vs.loading.close();
              });
            this.requestTip.reftexT02 = "";
            this.requestTip.reftexT03 = "";
            this.requestTip.refnuM02 = 0;
            this.requestTip.refnuM03 = 0;
            this.requestTip.refnuM04 = 0;
          }
        })
        .catch((error) => {
          this.$vs.notify({
            title: "Hata",
            text: error.response.data,
            color: "danger",
            position: "top-center",
          });
          this.$vs.loading.close();
        });
    },
    // KurBilgisi getir
    async KurBilgisiGetir() {
      this.kurData = new DataSource({
        store: new ArrayStore({
          data: null,
        }),
      });
      try {
        var response = await this.$http.get(
          "GenelAmacli/GetByRef01?ref01=" + this.getKur
        );
        if (response.status == 200) {
          var satirlar = response.data;
          satirlar.forEach((or) => {
            this.kurData
              .store()
              .insert(or)
              .then(() => this.kurData.reload());
          });
        } else {
          this.$vs.notify({
            title: "Hata",
            text: response.data,
            color: "danger",
            position: "top-center",
          });
        }
      } catch (e) {
        this.$vs.notify({
          title: "Hata",
          text: "Bir sorun oluştu lütfen daha sonra tekrar deneyiniz.",
          color: "danger",
          position: "top-center",
        });
      }
    },
    async seciliAyGetir() {
      var satirlar = this.kurData.store()._array;

      var ay = bulunduguAyYazili(this.selectedMoon);
      var yil = this.selectedYear.YIL;

      if (ay == undefined) {
        this.KurAyYıl = yil;
        return;
      }

      this.KurAyYıl = ay + " " + yil;

      var usdkurBilgisiVarmi = satirlar.filter(
        (s) => s.reftexT02 === ay && s.reftexT03 === "USD" && s.refnuM02 === yil
      );

      if (usdkurBilgisiVarmi.length == 1) {
        this.AySatinAlmaUSD = usdkurBilgisiVarmi[0].refnuM03;
        this.AySatisUSD = usdkurBilgisiVarmi[0].refnuM04;
      } else {
        notify(
          "Seçilen Aya ait Dolar Kuru Bilgisi Bulunamadı..!",
          "error",
          3000
        );
        this.AySatinAlmaUSD = 0;
        this.AySatisUSD = 0;
      }
      var eurkurBilgisiVarmi = satirlar.filter(
        (s) => s.reftexT02 === ay && s.reftexT03 === "EUR" && s.refnuM02 === yil
      );
      if (eurkurBilgisiVarmi.length == 1) {
        this.AySatinAlmaEUR = eurkurBilgisiVarmi[0].refnuM03;
        this.AySatisEUR = eurkurBilgisiVarmi[0].refnuM04;
      } else {
        notify(
          "Seçilen Aya ait Euro Kuru Bilgisi Bulunamadı..!",
          "error",
          3000
        );
        this.AySatinAlmaEUR = 0;
        this.AySatisEUR = 0;
      }
      var gbpkurBilgisiVarmi = satirlar.filter(
        (s) => s.reftexT02 === ay && s.reftexT03 === "GBP" && s.refnuM02 === yil
      );
      if (gbpkurBilgisiVarmi.length == 1) {
        this.AySatinAlmaGBP = gbpkurBilgisiVarmi[0].refnuM03;
        this.AySatisGBP = gbpkurBilgisiVarmi[0].refnuM04;
      } else {
        notify("Seçilen Aya ait GBP Kuru Bilgisi Bulunamadı..!", "error", 3000);
        this.AySatinAlmaGBP = 0;
        this.AySatisGBP = 0;
      }
    },
    async DetayGetir(detay) {
      this.detayData = new DataSource({
        store: new ArrayStore({
          data: null,
        }),
      });

      this.$vs.loading();
      this.kriterler1 = {
        metin1: detay.ALTKOD,
        metin2: this.selectedMoon.toString(),
        queryKey: "LogoStandartMaliyetDetay",
      };
      await this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then((response) => {
          this.$vs.loading.close();
          if (response.status == 200) {
            var satirlar = JSON.parse(response.data.data.dataJson);

            satirlar.forEach((or) => {
              this.detayData
                .store()
                .insert(or)
                .then(() => this.detayData.reload());
            });
            this.popupDetay = true;
          }
        })
        .catch((error) => {
          this.$vs.loading.close();
          this.$vs.notify({
            title: "Hata",
            text: error.message,
            color: "danger",
            position: "top-center",
          });
        });
    },
    //Alttaki Tablo doldurma kısmı başlangıçla tetikleniyor
    async urunAgaciGetir() {
      if (this.secilenUrun.KOD == null || this.secilenUrun.KOD == "") {
        notify("Lütfet Ürün Seçimi Yapınız !!", "error", 2000);
        return;
      }
      if (this.selectedMoon == null || this.selectedMoon == "") {
        notify("Lütfet Tarih Seçimi Yapınız !!", "error", 2000);
        return;
      }
      this.gelenData = new DataSource({
        store: new ArrayStore({
          data: null,
        }),
      });
      this.$vs.loading();
      this.kriterler1 = {
        metin1: this.secilenUrun.KOD,
        metin2: this.selectedMoon.toString(),
        metin3: this.kriter3,
        metin4: this.selectedYear.YIL.toString(),
        queryKey: "LogoTumUrunAgaclari",
      };
      await this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then(async (res) => {
          if (res.status == 200) {
            var satirlar = JSON.parse(res.data.data.dataJson);
            satirlar.forEach((or) => {
              this.gelenData
                .store()
                .insert(or)
                .then(() => this.gelenData.reload());
            });
            this.rowsData = satirlar;
            this.$vs.loading.close();
            this.degerler.v1 = 0;
            this.degerler.v1sonuc = 0;
            this.degerler.v1Adet = 0;
            this.degerler.v2 = 0;
            this.degerler.v2sonuc = 0;
            this.degerler.v2Adet = 0;
            this.degerler.v3 = 0;
            this.degerler.v3sonuc = 0;
            this.degerler.v3Adet = 0;
            this.degerler.v4 = 0;
            this.degerler.v4sonuc = 0;
            this.degerler.v4Adet = 0;
            this.hesaplar.g1g9 = 0;
            this.hesaplar.hammaliyet = 0;
            this.hesaplar.pazarlama = 0;
            this.hesaplar.maliyet = 0;
            this.hesaplar.g1g9fx = 0;
            this.hesaplar.hammaliyetfx = 0;
            this.hesaplar.pazarlamafx = 0;
            this.hesaplar.maliyetfx = 0;
          }
        })
        .catch((error) => {
          this.$vs.loading.close();
          this.$vs.notify({
            title: "Hata",
            text: "Ürün Ağacı Bulunamadı D7K Yöneticinize Danışın..",
            color: "red",
            position: "top-center",
          });
        });
    },
    async hesapla() {
      var rows = this.rowsData;
      if (rows[0].ANAKOD != this.secilenUrun.KOD.trim()) {
        notify(
          "Ürün Kodu Değiştirilmiş, Lütfen Önce Ürün Ağacını Çağırınız..",
          "error",
          4000
        );
        return;
      }
      if (rows.length == 0) {
        notify("Lütfen Önce Ürün Ağacını Çağırınız..", "error", 2000);
        return;
      }
      if (
        this.AySatinAlmaUSD == null ||
        this.AySatinAlmaUSD == 0 ||
        this.AySatisUSD == "" ||
        this.AySatisUSD == 0
      ) {
        notify("Bu Aya Ait Dolar Bilgisi Yok Lütfen Ekleyin !!", "error", 2000);
        return;
      }
      if (
        this.AySatinAlmaEUR == null ||
        this.AySatinAlmaEUR == 0 ||
        this.AySatisEUR == "" ||
        this.AySatisEUR == 0
      ) {
        notify("Bu Aya Ait Euro Bilgisi Yok Lütfen Ekleyin !!", "error", 2000);
        return;
      }

      if (
        this.AySatinAlmaGBP == null ||
        this.AySatinAlmaGBP == 0 ||
        this.AySatisGBP == "" ||
        this.AySatisGBP == 0
      ) {
        notify("Bu Aya Ait GBP Bilgisi Yok Lütfen Ekleyin !!", "error", 2000);
        return;
      }
      this.waitPopup = true;
      this.$vs.loading();
      this.gelenData = new DataSource({
        store: new ArrayStore({
          data: null,
        }),
      });

      // Hesap öncesi satırları secili para birimine çeviriyor
      for (var x = 0; x < rows.length; x++) {
        rows[x].BIRLESIM = "";
        rows[x].V1SONUC = 0;
        rows[x].V2SONUC = 0;
        rows[x].V3SONUC = 0;
        rows[x].V4SONUC = 0;
        rows[x].GTOPLAM = 0;
        rows[x].GTUTAR = 0;
        rows[x].TOPLAM = 0;
        rows[x].STDCOSTDIBB_TOPLAM = 0;
        rows[x].SONALIMCOST_TOPLAM = 0;
        rows[x].STDUNITCOST_TOPLAM = 0;
        rows[x].DD = 1;

        if (rows[x].ALTKOD.substr(0, 5) == "SA OY") {
          if (this.kriter3 == "1") {
            //DIPPLI
            rows[x].SONALIMCOST = rows[x].STDCOSTDIBB;
          } else {
            //EKVERGILI
            rows[x].SONALIMCOST = rows[x].STDUNITCOST;
          }
        } else {
          rows[x].SONALIMCOST = rows[x].ORJ_SONALIMCOST;
        }
        console.log(rows[x]);
        if (rows[x].TRUNITCOST > 0) {
          if (rows[x].TRCURR == this.selectedPrice) {
            rows[x].SONALIMCOST = rows[x].TRUNITCOST;
          } else {
            if (rows[x].TRCURR == "USD") {
              if (this.selectedPrice == "TL") {
                rows[x].SONALIMCOST = rows[x].TRUNITCOST * this.AySatinAlmaUSD;
              } else if (this.selectedPrice == "EUR") {
                var parite = this.AySatinAlmaUSD / this.AySatinAlmaEUR;
                rows[x].SONALIMCOST = rows[x].TRUNITCOST * parite;
              } else if (this.selectedPrice == "GBP") {
                var parite = this.AySatinAlmaUSD / this.AySatinAlmaGBP;
                rows[x].SONALIMCOST = rows[x].TRUNITCOST * parite;
              }
            } else if (rows[x].TRCURR == "EUR") {
              if (this.selectedPrice == "TL") {
                rows[x].SONALIMCOST = rows[x].TRUNITCOST * this.AySatinAlmaEUR;
              } else if (this.selectedPrice == "USD") {
                var parite = this.AySatinAlmaEUR / this.AySatinAlmaUSD;
                rows[x].SONALIMCOST = rows[x].TRUNITCOST * parite;
              } else if (this.selectedPrice == "GBP") {
                var parite = this.AySatinAlmaEUR / this.AySatinAlmaGBP;
                rows[x].SONALIMCOST = rows[x].TRUNITCOST * parite;
              }
            } else if (rows[x].TRCURR == "GBP") {
              if (this.selectedPrice == "TL") {
                rows[x].SONALIMCOST = rows[x].TRUNITCOST * this.AySatinAlmaGBP;
              } else if (this.selectedPrice == "EUR") {
                var parite = this.AySatinAlmaGBP / this.AySatinAlmaEUR;
                rows[x].SONALIMCOST = rows[x].TRUNITCOST * parite;
              } else if (this.selectedPrice == "USD") {
                var parite = this.AySatinAlmaGBP / this.AySatinAlmaUSD;
                rows[x].SONALIMCOST = rows[x].TRUNITCOST * parite;
              }
            } else if (rows[x].TRCURR == "TL") {
              if (this.selectedPrice == "USD") {
                rows[x].SONALIMCOST = rows[x].TRUNITCOST / this.AySatinAlmaUSD;
              } else if (this.selectedPrice == "EUR") {
                rows[x].SONALIMCOST = rows[x].TRUNITCOST / this.AySatinAlmaEUR;
              } else if (this.selectedPrice == "GBP") {
                rows[x].SONALIMCOST = rows[x].TRUNITCOST / this.AySatinAlmaGBP;
              }
            }
          }
        } else {
          if (this.selectedPrice == "TL") {
            rows[x].SONALIMCOST = rows[x].SONALIMCOST;
          } else {
            if (this.selectedPrice == "USD") {
              rows[x].SONALIMCOST = rows[x].SONALIMCOST / this.AySatinAlmaUSD;
            } else if (this.selectedPrice == "EUR") {
              rows[x].SONALIMCOST = rows[x].SONALIMCOST / this.AySatinAlmaEUR;
            } else if (this.selectedPrice == "GBP") {
              rows[x].SONALIMCOST = rows[x].SONALIMCOST / this.AySatinAlmaGBP;
            }
          }
        }
      }
      this.degerler.v1 = 0;
      this.degerler.v1sonuc = 0;
      this.degerler.v1Adet = 0;
      this.degerler.v2 = 0;
      this.degerler.v2sonuc = 0;
      this.degerler.v2Adet = 0;
      this.degerler.v3 = 0;
      this.degerler.v3sonuc = 0;
      this.degerler.v3Adet = 0;
      this.degerler.v4 = 0;
      this.degerler.v4sonuc = 0;
      this.degerler.v4Adet = 0;
      this.hesaplar.g1g9 = 0;
      this.hesaplar.hammaliyet = 0;
      this.hesaplar.pazarlama = 0;
      this.hesaplar.maliyet = 0;
      this.hesaplar.g1g9fx = 0;
      this.hesaplar.hammaliyetfx = 0;
      this.hesaplar.pazarlamafx = 0;
      this.hesaplar.maliyetfx = 0;

      var request = {
        FunctionName: "d7kRun",
        MacroName: "D7KSUP007",
        JsonParams: JSON.stringify(rows),
        MacroKey: "LogoStandarMaliyetHesapla",
      };

      var response = await this.$http.post("Com/RunMacroWithAuth", request);

      if (response.status == 200) {
        var veri_metni = response.data.data;
        var veri = JSON.parse(veri_metni); // "data" alanını alalım ve özel karakterleri düzelte
        var dataMetni = veri.data.replace(/\#\#\#/g, '"').replace(/###/g, '""');
        var responseRow = JSON.parse(dataMetni);
        for (var x = 0; x < rows.length; x++) {
          for (var y = 0; y < responseRow.length; y++) {
            if (rows[x].SIRANO == responseRow[y].sirano) {
              rows[x].SONALIMCOST_TOPLAM = responseRow[y].sonalimcost_toplam;
            }
          }
        }

        var satirlar = rows;

        var ilkSatir = "";
        satirlar.forEach((or) => {
          or.NEWBIRIM = this.selectedPrice;
          this.gelenData
            .store()
            .insert(or)
            .then(() => this.gelenData.reload());
        });
        if (satirlar.length > 0) {
          ilkSatir = satirlar[0];
        }
        if (ilkSatir != "") {
          this.hesaplar.hammaliyet = Number(ilkSatir.SONALIMCOST_TOPLAM);
          this.hesaplar.g1g9 =
            Number(this.hesaplar.hammaliyet) *
            (Number(ilkSatir.G1) +
              Number(ilkSatir.G2) +
              Number(ilkSatir.G3) +
              Number(ilkSatir.G4) +
              Number(ilkSatir.G5) +
              Number(ilkSatir.G6) +
              Number(ilkSatir.G7) +
              Number(ilkSatir.G8) +
              Number(ilkSatir.G9));

          this.hesaplar.pazarlama =
            (Number(this.hesaplar.g1g9) + Number(this.hesaplar.hammaliyet)) *
            Number(ilkSatir.G10);

          this.hesaplar.maliyet =
            Number(this.hesaplar.hammaliyet) + Number(this.hesaplar.g1g9); //  Number(this.hesaplar.pazarlama)

          this.degerler.v1 = ilkSatir.V1;
          var dolarParite = this.AySatinAlmaUSD / this.AySatisUSD;
          var euroParite = this.AySatinAlmaEUR / this.AySatisEUR;
          var gbpParite = this.AySatinAlmaGBP / this.AySatisGBP;
          // ihracat Hesabı  degerler.v1sonuc

          var toplamMaliyet =
            Number(this.hesaplar.maliyet) + Number(this.hesaplar.pazarlama);

          // Bu alan tamamiyle hesap  katsayı 1 eklenerek çarpılıyor.

          this.degerler.v1sonuc = (
            (Number(ilkSatir.V1) + 1) *
            Number(toplamMaliyet)
          ).toFixed(2);

          this.degerler.v2 = ilkSatir.V2;

          // Özel Kanal degerler.v2sonuc
          this.degerler.v2sonuc = (
            (Number(ilkSatir.V2) + 1) *
            Number(toplamMaliyet)
          ).toFixed(2);

          this.degerler.v3 = ilkSatir.V3;

          // Sistem Pazarlama degerler.v3sonuc
          this.degerler.v3sonuc = (
            (Number(ilkSatir.V3) + 1) *
            Number(toplamMaliyet)
          ).toFixed(2);
          this.degerler.v4 = ilkSatir.V4;

          //Discoun degerler.v4sonuc
          this.degerler.v4sonuc = (
            (Number(ilkSatir.V4) + 1) *
            Number(toplamMaliyet)
          ).toFixed(2);

          //PARİTE Hesabı seçili para birimine göre
          if (this.selectedPrice == "USD") {
            this.degerler.v1sonuc = (
              Number(this.degerler.v1sonuc) * Number(dolarParite)
            ).toFixed(2);
            this.degerler.v2sonuc = (
              Number(this.degerler.v2sonuc) * Number(dolarParite)
            ).toFixed(2);
            this.degerler.v3sonuc = (
              Number(this.degerler.v3sonuc) * Number(dolarParite)
            ).toFixed(2);
            this.degerler.v4sonuc = (
              Number(this.degerler.v4sonuc) * Number(dolarParite)
            ).toFixed(2);
          } else if (this.selectedPrice == "EUR") {
            this.degerler.v1sonuc = (
              Number(this.degerler.v1sonuc) * Number(euroParite)
            ).toFixed(2);
            this.degerler.v2sonuc = (
              Number(this.degerler.v2sonuc) * Number(euroParite)
            ).toFixed(2);
            this.degerler.v3sonuc = (
              Number(this.degerler.v3sonuc) * Number(euroParite)
            ).toFixed(2);
            this.degerler.v4sonuc = (
              Number(this.degerler.v4sonuc) * Number(euroParite)
            ).toFixed(2);
          } else if (this.selectedPrice == "GBP") {
            this.degerler.v1sonuc = (
              Number(this.degerler.v1sonuc) * Number(gbpParite)
            ).toFixed(2);
            this.degerler.v2sonuc = (
              Number(this.degerler.v2sonuc) * Number(gbpParite)
            ).toFixed(2);
            this.degerler.v3sonuc = (
              Number(this.degerler.v3sonuc) * Number(gbpParite)
            ).toFixed(2);
            this.degerler.v4sonuc = (
              Number(this.degerler.v4sonuc) * Number(gbpParite)
            ).toFixed(2);
          }

          if (this.secilenUrun.ADET > 0) {
            this.degerler.v1Adet = (
              this.degerler.v1sonuc / this.secilenUrun.ADET
            ).toFixed(4);
            this.degerler.v2Adet = (
              this.degerler.v2sonuc / this.secilenUrun.ADET
            ).toFixed(4);
            this.degerler.v3Adet = (
              this.degerler.v3sonuc / this.secilenUrun.ADET
            ).toFixed(4);
            this.degerler.v4Adet = (
              this.degerler.v4sonuc / this.secilenUrun.ADET
            ).toFixed(4);
          }

          this.hesaplar.g1g9fx = this.hesaplar.g1g9.toFixed(2);
          this.hesaplar.pazarlamafx = this.hesaplar.pazarlama.toFixed(2);
          this.hesaplar.hammaliyetfx = this.hesaplar.hammaliyet.toFixed(2);
          this.hesaplar.maliyetfx = this.hesaplar.maliyet.toFixed(2);
          this.waitPopup = false;
        }
        this.rowsData = satirlar;
        this.$vs.loading.close();
      } else {
        this.$vs.notify({
          title: "Hata",
          text: response.data,
          color: "danger",
          position: "top-center",
        });
        this.$vs.loading.close();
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
        queryKey: "UrunkodAdSource",
      };
      this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then((res) => {
          vm.urunler = JSON.parse(res.data.data.dataJson);
          loading(false);
        });
    },
    //Eklenecek ürün search
    eklenecekurunonSearch(search, loading) {
      if (search.length >= 4) {
        loading(true);
        search = search.toUpperCase();
        this.eklenecekurunsearch(loading, search, this);
      }
    },
    eklenecekurunsearch(loading, search, vm) {
      this.kriterler1 = {
        metin1: search,
        queryKey: "LogoStandartMaliyetUrunEkleSearch",
      };
      this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then((res) => {
          vm.urunler = JSON.parse(res.data.data.dataJson);
          loading(false);
        });
    },
    async LogoYilSecimGetir() {
      this.kriterler1 = {
        queryKey: "LogoYılSecimSirketler",
      };
      await this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then((response) => {
          var satirlar = JSON.parse(response.data.data.dataJson);
          this.yilSecimleri = satirlar;
        });
    },
  },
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
<style type="text/css">
.ColumnsAutomatic {
  background-color: #f5f5f5;
}
</style>
