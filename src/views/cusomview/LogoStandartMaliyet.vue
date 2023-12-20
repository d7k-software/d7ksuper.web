 <template>
  <div>
    <div class="vx-row">
      <div class="vx-col w-full lg:w-4/12">
        <div class="vx-row">
          <div class="vx-col w-full lg:w-8/12">
            <label style="color: red">Ürün Seçiniz</label>
            <v-select
              label="AD"
              :filterable="false"
              :options="urunler"
              v-model="secilenUrun"
              :getOptionLabel="(urunler) => urunler.AD"
              @search="urunonSearch"
              style="margin-left:-10px !important;;margin-right:-10px !important;"
            >
              <div class="vx-row">
                <div lass="vx-col w-full lg:w-8/12">
                  <template slot="no-options">Ürün ara..</template>
                  <template slot="option" slot-scope="option">
                    <div class="d-center">{{ option["AD"] }} - {{ option["KOD"] }}</div>
                  </template>
                  <template slot="selected-option" slot-scope="option">
                    <div class="selected d-center">{{ option["AD"]}} - {{ option["KOD"] }}</div>
                  </template>
                </div>
              </div>
            </v-select>
          </div>
          <div class="vx-col w-full lg:w-2/12">
            <vs-select
              autocomplete
              class="selectExample w-full"
              label="Yıl Seçiniz"
              v-model="selectedYear"
            >
              <vs-select-item :value="123" text="2023" />
              <vs-select-item :value="124" text="2024" />
            </vs-select>
          </div>
          <div class="vx-col w-full lg:w-2/12">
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
        </div>
        <div class="vx-row">
          <div class="vx-col w-full lg:w-3/12" style="margin-top:19px">
            <vs-radio
              color="success"
              v-model="kriter3"
              vs-value="1"
              style="width: 120px"
            >DİİB'li Fiyat</vs-radio>
            <vs-radio color="dark" v-model="kriter3" vs-value="0" style="width: 120px">Ek Vergili</vs-radio>
          </div>
          <div class="vx-col w-full lg:w-2/12">
            <vs-select
              autocomplete
              class="selectExample w-full"
              label="Para Birimi"
              v-model="selectedPrice"
              @input="paraBirimiDuzelt()"
            >
              <vs-select-item value="USD" text="USD" />
              <vs-select-item value="EUR" text="EUR" />
              <vs-select-item value="GBP" text="GBP" />
              <vs-select-item value="TL" text="TL" />
            </vs-select>
          </div>
          <div class="vx-col w-full lg:w-4/12" style="margin-top:19px">
            <vs-button
              color="success"
              style="padding:3px;height:40px"
              class="w-full"
              @click="urunAgaciGetir()"
            >Ürün Ağacınu Getir</vs-button>
          </div>
          <div class="vx-col w-full lg:w-3/12" style="margin-top:19px">
            <vs-button
              color="success"
              class="w-full"
              style="padding:3px;height:40px"
              @click="hesapla()"
            >Hesapla</vs-button>
          </div>
        </div>
      </div>

      <div class="vx-col w-full lg:w-8/12">
        <div class="vx-row" style="padding:3px">
          <div class="vx-col w-full lg:w-5/12" style="border-style: solid;border-color: #F5F5F5;">
            <div class="vx-row">
              <div
                class="vx-col w-full lg:w-3/12"
                style="text-align:center;background-color:white;padding:5px"
              >
                <label>Ham Maliyet</label>
                <hr style="margin-left:25px;margin-right:25px" />
                <h6 style="margin-top:5px">{{hesaplar.hammaliyetfx}} {{seciliparabirimi}}</h6>
              </div>
              <div
                class="vx-col w-full lg:w-3/12"
                style="text-align:center;background-color:white;padding:5px"
              >
                <span>G1-G9</span>
                <hr style="margin-left:25px;margin-right:25px" />
                <h6 style="margin-top:5px">{{hesaplar.g1g9fx}} {{seciliparabirimi}}</h6>
              </div>
              <div
                class="vx-col w-full lg:w-3/12"
                style="text-align:center;background-color:white;padding:5px"
              >
                <span>Gnl Yön. Gideri</span>
                <hr style="margin-left:25px;margin-right:25px" />
                <h6 style="margin-top:5px">{{hesaplar.pazarlamafx}} {{seciliparabirimi}}</h6>
              </div>
              <div
                class="vx-col w-full lg:w-3/12"
                style="text-align:center;background-color:white;padding:5px"
              >
                <label>Maliyet</label>
                <hr style="margin-left:25px;margin-right:25px" />
                <h6 style="margin-top:5px">{{hesaplar.maliyetfx}} {{seciliparabirimi}}</h6>
              </div>
            </div>
          </div>
          <div class="vx-col w-full lg:w-7/12" style="border-style: solid;border-color: #F5F5F5;">
            <div class="vx-row">
              <div
                class="vx-col w-full lg:w-3/12"
                style="text-align:center;background-color:white;padding:5px"
              >
                <label>İhracat ({{degerler.v1}})</label>
                <hr style="margin-left:25px;margin-right:25px" />
                <h5
                  v-if="secilenUrun.ADET==0||secilenUrun==undefined"
                  style="margin-top:5px"
                >{{degerler.v1sonuc}} {{seciliparabirimi}}</h5>
                <h5 v-if="secilenUrun.ADET>0" style="margin-top:5px">
                  {{degerler.v1sonuc}} {{seciliparabirimi}} |
                  <b>{{degerler.v1Adet }} {{seciliparabirimi}}</b>
                </h5>
              </div>
              <div
                class="vx-col w-full lg:w-3/12"
                style="text-align:center;background-color:white;padding:5px"
              >
                <span>Özel Kanal ({{degerler.v2}})</span>
                <hr style="margin-left:25px;margin-right:25px" />
                <h5
                  v-if="secilenUrun.ADET==0||secilenUrun==undefined"
                  style="margin-top:5px"
                >{{degerler.v2sonuc}} {{seciliparabirimi}}</h5>
                <h5 v-if="secilenUrun.ADET>0" style="margin-top:5px">
                  {{degerler.v2sonuc}} {{seciliparabirimi}} |
                  <b>{{degerler.v2Adet }} {{seciliparabirimi}}</b>
                </h5>
              </div>
              <div
                class="vx-col w-full lg:w-3/12"
                style="text-align:center;background-color:white;padding:5px"
              >
                <span>Sistem Pazarlama ({{degerler.v3}})</span>
                <hr style="margin-left:25px;margin-right:25px" />
                <h5
                  v-if="secilenUrun.ADET==0||secilenUrun==undefined"
                  style="margin-top:5px"
                >{{degerler.v3sonuc}} {{seciliparabirimi}}</h5>
                <h5 v-if="secilenUrun.ADET>0" style="margin-top:5px">
                  {{degerler.v3sonuc}} {{seciliparabirimi}} |
                  <b>{{degerler.v3Adet }} {{seciliparabirimi}}</b>
                </h5>
              </div>
              <div
                class="vx-col w-full lg:w-3/12"
                style="text-align:center;background-color:white;padding:5px"
              >
                <label>Discount ({{degerler.v4}})</label>
                <hr style="margin-left:25px;margin-right:25px" />
                <h5
                  v-if="secilenUrun.ADET==0||secilenUrun==undefined"
                  style="margin-top:5px"
                >{{degerler.v4sonuc}} {{seciliparabirimi}}</h5>
                <h5 v-if="secilenUrun.ADET>0" style="margin-top:5px">
                  {{degerler.v4sonuc}} {{seciliparabirimi}} |
                  <b>{{degerler.v4Adet }} {{seciliparabirimi}}</b>
                </h5>
              </div>
            </div>
          </div>
        </div>
        <div class="vx-row">
          <div class="vx-col w-full lg:w-3/12">
            <vs-card style="background-color:f5f5f5">
              <h6>SatınAlma USD {{AySatinAlmaUSD}} TL</h6>
              <h6>Satış USD {{AySatisUSD}} TL</h6>
            </vs-card>
          </div>
          <div class="vx-col w-full lg:w-3/12">
            <vs-card style="background-color:f5f5f5">
              <h6>SatınAlma EUR {{AySatinAlmaEUR}} TL</h6>
              <h6>Satış EUR {{AySatisEUR}} TL</h6>
            </vs-card>
          </div>
          <div class="vx-col w-full lg:w-3/12">
            <vs-card style="background-color:f5f5f5">
              <h6>SatınAlma GBP {{AySatinAlmaGBP}} TL</h6>
              <h6>Satış GBP {{AySatisGBP}} TL</h6>
            </vs-card>
          </div>
          <div class="vx-col w-full lg:w-1/12"></div>
          <div class="vx-col w-full lg:w-2/12">
            <vs-button
              color="danger"
              style="padding:5px"
              class="w-full"
              @click="kurGuncelle()"
            >Kur Güncelle</vs-button>
          </div>
        </div>
      </div>
    </div>

    <div class="vx-row" style="margin-top:-20px">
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
            :allow-editing="true"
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
            data-field="ORJ_SONALIMCOST"
            caption="Son Alım Cost"
            format="#,##0.00"
            data-type="number"
            :allow-editing="true"
            :visible="true"
            :width="100"
            cssClass="ColumnsAutomatic"
          />
          <DxColumn
            data-field="STDCOSTDIBB"
            caption="DİİB Fiyat"
            format="#,##0.00"
            data-type="number"
            :allow-editing="true"
            :visible="true"
            :width="100"
            cssClass="ColumnsAutomatic"
          />
          <DxColumn
            data-field="STDUNITCOST"
            caption="Ek Vergili Fiyat"
            format="#,##0.00"
            data-type="number"
            :allow-editing="true"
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
          <DxColumn data-field="TRCURR" caption="Orj Birim" :allow-editing="false" :visible="true" />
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
          <DxColumn
            caption="İşlem"
            :width="140"
            alignment="right"
            :fixed="true"
            fixedPosition="right"
            cell-template="settingTemplate"
          />
          <template #settingTemplate="{ data }" style="margin-bottom: 0px !important">
            <div class="vx-row" style="margin-top: 10px">
              <div class="vx-col lg:w-6/12">
                <vs-button color="#007AAE" size="small" @click="DetayGetir(data.data)">Detay</vs-button>
              </div>
              <div class="vx-col lg:w-6/12">
                <vs-button
                  :disabled="data.data.BIRLESIM==''"
                  color="red"
                  size="small"
                  @click="satirSil(data.data)"
                >Sil</vs-button>
              </div>
            </div>
          </template>
        </DxDataGrid>
      </div>
    </div>
    <vs-popup class="holamundo" title="Satır Detayı" :active.sync="popupDetay">
      <div class="vx-row" style="margin-top: 0px;">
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
    <vs-popup class="holamundo" title="Kur Bilgisi Ekle" :active.sync="kurPopup">
      <div id="data-list-list-view" class="data-list-container">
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
              placeholder="Fiyat"
              v-model="requestTip.refnuM03"
            />
          </div>
          <div class="vx-col sm:w-1/6 w-full">
            <label>Satış Kur</label>
            <vs-input
              class="w-full"
              type="number"
              placeholder="Fiyat"
              v-model="requestTip.refnuM04"
            />
          </div>
          <div class="vx-col sm:w-1/6 w-full">
            <vs-button
              class="mr-3 mb-2"
              width="100%"
              style="float: right;margin-top:20px"
              @click="saveKur()"
            >Kaydet</vs-button>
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
              <DxPager
                :show-page-size-selector="true"
                allowed-page-sizes="20"
                :show-info="true"
                :enabled="false"
              />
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
              />
              <DxColumn
                data-field="reftexT02"
                caption="Ay"
                :allow-editing="false"
                :visible="true"
                sort-order="desc"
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
                       removeTip(data.data.id)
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
    <vs-popup class="holamundo" title="Kur Bilgisi Ekle" :active.sync="waitPopup">
      <div style="text-align:center">
        <h4>Hesaplama Yapılıyor Lütfen Bekleyiniz..</h4>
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
function bulunduguAyYazili() {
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
    "Aralık"
  ];
  // Şu anki tarihi al
  var simdikiTarih = new Date();
  // Ayı al (0 Ocak, 1 Şubat, ... 11 Aralık)
  var ay = simdikiTarih.getMonth();
  // Ay ismini dizi kullanarak al
  var ayYazili = aylar[ay];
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
    DxAsyncRule
  },
  data() {
    return {
      gelenData: new DataSource({
        store: new ArrayStore({
          data: null
        })
      }),
      detayData: new DataSource({
        store: new ArrayStore({
          data: null
        })
      }),
      kurData: new DataSource({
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
        AD: "",
        ADET: 0
      },
      urunler: [],
      selectedMoon: null,
      selectedYear: 123,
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
        v4Adet: 0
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
        maliyetfx: 0
      },
      kurPopup: false,
      kurlar: [],
      getKur: "LogoStandartMaliyet",
      requestTip: {
        reftexT01: "LogoStandartMaliyet",
        reftexT02: "",
        reftexT03: "",
        refnuM02: 0,
        refnuM03: 0, // Satın alma Kur bilgisi
        refnuM04: 0 // satış kur bilgisi
      },
      selectedPrice: "USD",
      selectedKur: "",
      AySatinAlmaUSD: 0, // Satın alma Kur bilgisi
      AySatisUSD: 0, // satış kur bilgisi
      AySatinAlmaEUR: 0, // Satın alma Kur bilgisi
      AySatisEUR: 0, // satış kur bilgisi
      AySatinAlmaGBP: 0, // Satın alma Kur bilgisi
      AySatisGBP: 0, // satış kur bilgisi
      seciliparabirimi: "$",
      waitPopup: false,
      rowsData: []
    };
  },
  methods: {
    async degerGuncelle(e) {
      var satir = e.data;

      this.rowsData.forEach(x => {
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
          if (data.BIRLESIM == "") {
            this.$vs.loading.close();
            notify("Hesap Yapılmadan Silemezsiniz..", "error", 2000);
            return;
          }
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
              data: null
            })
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
        }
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
            .then(response => {
              this.$vs.notify({
                title: "Başarılı",
                text: "İşlem Tipi silindi.",
                color: "success",
                position: "top-center"
              });
              this.KurBilgisiGetir();
            })
            .catch(error => {
              this.$vs.notify({
                title: "Hata",
                text: error.response.data,
                color: "danger",
                position: "top-center"
              });
              this.KurBilgisiGetir();
            });
        }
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
        notify("Ay Bilgisi Boş Olamaz", "error", 2000);
        return;
      }

      this.kriterler1 = {
        metin1: this.requestTip.reftexT02, //ay
        metin2: this.requestTip.reftexT03, //Parabirimi
        metin3: this.requestTip.refnuM02.toString(), // yıl
        queryKey: "StandartMaliyetFiyatBilgisiKontrol"
      };

      await this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then(async response => {
          var cevap = JSON.parse(response.data.data.dataJson);
          if (cevap.length > 0) {
            this.$vs.notify({
              title: "Hata",
              text: "Aynı Kayıt Zaten Mevcut..",
              color: "danger",
              position: "top-center"
            });
          } else {
            this.$vs.loading();
            this.showStatusPopup = false;
            this.$http
              .post("GenelAmacli/Create", this.requestTip)
              .then(res => {
                this.$vs.notify({
                  title: "Başarılı",
                  text: "İşlem Tipi kaydı başarılı.",
                  color: "success",
                  position: "top-center"
                });
                this.KurBilgisiGetir();
                this.$vs.loading.close();
              })
              .catch(error => {
                this.$vs.notify({
                  title: "Hata",
                  text: error.res.data,
                  color: "danger",
                  position: "top-center"
                });
                this.$vs.loading.close();
              });
            this.requestTip.reftexT02 = "";
            this.requestTip.reftexT03 = "";
            this.requestTip.refnuM02 = 0;
            this.requestTip.refnuM03 = 0;
          }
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
    // KurBilgisi getir
    async KurBilgisiGetir() {
      this.kurData = new DataSource({
        store: new ArrayStore({
          data: null
        })
      });
      try {
        var response = await this.$http.get(
          "GenelAmacli/GetByRef01?ref01=" + this.getKur
        );
        if (response.status == 200) {
          var satirlar = response.data;
          satirlar.forEach(or => {
            this.kurData
              .store()
              .insert(or)
              .then(() => this.kurData.reload());
          });

          // Ayı al (0 Ocak, 1 Şubat, ... 11 Aralık)
          var ay = bulunduguAyYazili();
          var yil = new Date().getFullYear();
          for (var i = 0; i < satirlar.length; i++) {
            if (
              satirlar[i].refnuM02 == yil &&
              satirlar[i].reftexT02 == ay &&
              satirlar[i].reftexT03 == "USD"
            ) {
              this.AySatinAlmaUSD = satirlar[i].refnuM03;
              this.AySatisUSD = satirlar[i].refnuM04;
            }
            if (
              satirlar[i].refnuM02 == yil &&
              satirlar[i].reftexT02 == ay &&
              satirlar[i].reftexT03 == "EUR"
            ) {
              this.AySatinAlmaEUR = satirlar[i].refnuM03;
              this.AySatisEUR = satirlar[i].refnuM04;
            }
            if (
              satirlar[i].refnuM02 == yil &&
              satirlar[i].reftexT02 == ay &&
              satirlar[i].reftexT03 == "GBP"
            ) {
              this.AySatinAlmaGBP = satirlar[i].refnuM03;
              this.AySatisGBP = satirlar[i].refnuM04;
            }
          }
        } else {
          this.$vs.notify({
            title: "Hata",
            text: response.data,
            color: "danger",
            position: "top-center"
          });
        }
      } catch (e) {
        this.$vs.notify({
          title: "Hata",
          text: "Bir sorun oluştu lütfen daha sonra tekrar deneyiniz.",
          color: "danger",
          position: "top-center"
        });
      }
    },
    async DetayGetir(detay) {
      this.detayData = new DataSource({
        store: new ArrayStore({
          data: null
        })
      });

      this.$vs.loading();
      this.kriterler1 = {
        metin1: detay.ALTKOD,
        metin2: this.selectedMoon.toString(),
        queryKey: "LogoStandartMaliyetDetay"
      };
      await this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then(response => {
          this.$vs.loading.close();
          if (response.status == 200) {
            var satirlar = JSON.parse(response.data.data.dataJson);
            console.log(satirlar);
            satirlar.forEach(or => {
              this.detayData
                .store()
                .insert(or)
                .then(() => this.detayData.reload());
            });
            this.popupDetay = true;
          }
        })
        .catch(error => {
          this.$vs.loading.close();
          this.$vs.notify({
            title: "Hata",
            text: error.message,
            color: "danger",
            position: "top-center"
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
          data: null
        })
      });
      this.$vs.loading();
      this.kriterler1 = {
        metin1: this.secilenUrun.KOD,
        metin2: this.selectedMoon.toString(),
        metin3: this.kriter3,
        queryKey: "LogoTumUrunAgaclari"
      };
      await this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then(async res => {
          if (res.status == 200) {
            var satirlar = JSON.parse(res.data.data.dataJson);
            satirlar.forEach(or => {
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
    async hesapla() {
      var rows = this.rowsData;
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
          data: null
        })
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

      var sendModel = {
        JSONDATA: JSON.stringify(rows)
      };
      console.log(sendModel);
      var response = await this.$http.post(
        "LogoStandartMaliyet/Kriter",
        sendModel
      );
      if (response.status == 200) {
        var satirlar = response.data;

        var ilkSatir = "";
        satirlar.forEach(or => {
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
          this.hesaplar.hammaliyet =
            Number(ilkSatir.GTOPLAM) + Number(ilkSatir.SONALIMCOST_TOPLAM);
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
            Number(this.hesaplar.hammaliyet) +
            Number(this.hesaplar.pazarlama) +
            Number(this.hesaplar.g1g9);

          this.degerler.v1 = ilkSatir.V1;
          this.degerler.v1sonuc = (
            Number(ilkSatir.V1) * Number(this.hesaplar.maliyet) +
            Number(this.hesaplar.maliyet)
          ).toFixed(2);
          this.degerler.v2 = ilkSatir.V2;
          this.degerler.v2sonuc = (
            Number(ilkSatir.V2) * Number(this.hesaplar.maliyet) +
            Number(this.hesaplar.maliyet)
          ).toFixed(2);
          this.degerler.v3 = ilkSatir.V3;
          this.degerler.v3sonuc = (
            Number(ilkSatir.V3) * Number(this.hesaplar.maliyet) +
            Number(this.hesaplar.maliyet)
          ).toFixed(2);
          this.degerler.v4 = ilkSatir.V4;
          this.degerler.v4sonuc = (
            Number(ilkSatir.V4) * Number(this.hesaplar.maliyet) +
            Number(this.hesaplar.maliyet)
          ).toFixed(2);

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
          position: "top-center"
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
  created() {
    this.KurBilgisiGetir();
  }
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
