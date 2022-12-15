<template>
  <div class="hello">
    <b-tabs v-model="tabIndex" pills horizontal class="flex-tab-row">
      <b-tab
        title="Üretim Emirleri"
        active
        title-item-class="mytab"
        @click="tabback()"
      >
        <div class="vx-row" style="margin-top: 10px">
          <div class="vx-col w-full lg:w-3/12">
            <vs-select
              autocomplete
              class="selectExample"
              label="Tezgah Grubu"
              width="100%"
              v-model="selectedTezgahGrup"
            >
              <vs-select-item
                :key="index"
                :value="item.KOD"
                :text="item.AD"
                v-for="(item, index) in tezgahGruplari"
              />
            </vs-select>
          </div>
          <div class="vx-col w-full lg:w-3/12">
            <label>Barkod Okuma</label>
            <vx-input-group
              class="mb-base"
              prependClasses="border border-solid border-grey border-r-0"
            >
              <template slot="prepend">
                <div class="prepend-text" @click="BarcodeRead()">
                  <a class="flex items-center text-sm">
                    <feather-icon icon="CameraIcon" svgClasses="w-5 h-5" />
                  </a>
                </div>
              </template>
              <vs-input
                placeholder="Barkod"
                v-model="barcodeCode"
                icon-no-border
                class="w-full"
                @input="barkodCikis"
              />
            </vx-input-group>
          </div>

          <div class="vx-col w-full lg:w-3/12">
            <vs-select
              autocomplete
              class="selectExample"
              label="Tezgahlar"
              width="100%"
              v-model="selectedTezgah"
            >
              <vs-select-item
                :key="index"
                :value="item.KOD"
                :text="item.AD"
                v-for="(item, index) in tezgahlar"
              />
            </vs-select>
          </div>
          <div
            class="vx-col w-full lg:w-2/12"
            style="float: right !important; margin-top: 20px"
          >
            <vs-button
              color="success"
              style="height: %100px; float: right !important"
              @click="listele"
            >
              Listele</vs-button
            >
          </div>
        </div>
        <div class="vx-row" style="margin-top: 10px">
          <div class="vx-col w-full">
            <DxDataGrid
              :data-source="dataSource"
              :remote-operations="false"
              :allow-column-resizing="true"
              :allow-column-reordering="true"
              column-resizing-mode="widget"
              :column-min-width="120"
              :row-alternation-enabled="false"
              :show-borders="true"
              :show-row-lines="true"
              :show-column-headers="true"
              :word-wrap-enabled="true"
              height="650px"
            >
              <DxEditing
                :allow-updating="false"
                :allow-adding="false"
                :allow-deleting="false"
                mode="popup"
              >
              </DxEditing>
              <DxFilterRow :visible="true" />
              <DxFilterPanel :visible="false" />
              <DxFilterBuilderPopup :position="filterBuilderPopupPosition" />
              <DxHeaderFilter :visible="false" />

              <DxColumnFixing :enabled="true" />
              <DxColumn
                data-field="ID"
                caption="ID"
                :visible="false"
                sort-order="desc"
              />

              <DxColumn data-field="UE_NO" caption="MPS No" />
              <DxColumn data-field="ANA_URUN_KODU" caption="Kod" />
              <DxColumn data-field="ANA_URUN_ACIK" caption="Ad" />
              <DxColumn data-field="IS_ISTASYONU" caption="İş İstasyonu" />
              <DxColumn
                data-field="UE_PLN_MIKTAR"
                caption="İş Emri Miktarı"
                :width="120"
                format="#,##0"
                dataType="number"
              />
              <DxColumn
                data-field="URETIM_MIKTARI"
                caption="Üretilen Miktar"
                :width="120"
                format="#,##0"
                dataType="number"
              />
              <DxColumn
                data-field="BAKIYE_MIKTAR"
                caption="Bakiye Miktar"
                :width="120"
                format="#,##0"
                dataType="number"
              />
              <DxColumn
                data-field="STATU"
                caption="Durum"
                :width="160"
                cell-template="statuTemplate"
              />
              <template #statuTemplate="{ data }">
                <div class="flex flex-wrap">
                  <vs-chip
                    transparent
                    color="success"
                    v-if="
                      data.data.STATU.trim() == 'U' &&
                      data.data.VARDIYA_STATU.trim() == ''
                    "
                  >
                    Üretim Başladı
                  </vs-chip>
                  <vs-chip
                    transparent
                    color="danger"
                    v-if="
                      data.data.STATU.trim() == 'D' &&
                      data.data.VARDIYA_STATU.trim() == ''
                    "
                  >
                    Duraklamada
                  </vs-chip>
                  <vs-chip
                    transparent
                    color="warning"
                    v-if="
                      data.data.STATU.trim() == 'A' &&
                      data.data.VARDIYA_STATU.trim() == ''
                    "
                  >
                    Hazırlık Yapılıyor
                  </vs-chip>
                  <vs-chip
                    transparent
                    color="danger"
                    v-if="data.data.VARDIYA_STATU.trim() == 'BITTI'"
                  >
                    Vardiya Başlatılmayı Bekliyor
                  </vs-chip>
                </div>
              </template>

              <DxColumn
                caption="İşlem"
                :width="105"
                alignment="right"
                :fixed="true"
                fixedPosition="right"
                cell-template="settingTemplate"
              />
              <template
                #settingTemplate="{ data }"
                style="margin-bottom: 0px !important"
              >
                <div>
                  <vs-button
                    style="width: 90px"
                    color="#007AAE"
                    size="small"
                    @click="detayGit(data)"
                    v-if="
                      data.data.SATIRID.trim() != null &&
                      data.data.SATIRID != ' '
                    "
                  >
                    Detay
                  </vs-button>
                  <vs-button
                    color="#138535"
                    v-if="
                      data.data.SATIRID.trim() == null ||
                      data.data.SATIRID.trim() == ''
                    "
                    size="small"
                    style="width: 90px"
                    @click="uretimBasla(data)"
                  >
                    Üretim Başlat
                  </vs-button>
                </div>
              </template>
              <DxColumnFixing :enabled="true" />

              <DxGroupPanel :visible="false" />
              <DxSearchPanel
                :visible="false"
                :highlight-case-sensitive="true"
              />
              <DxGrouping :auto-expand-all="false" />
              <DxPager
                :allowed-page-sizes="pageSizes"
                :show-page-size-selector="true"
              />
              <DxPaging :page-size="100" />
            </DxDataGrid>
          </div>
        </div>
      </b-tab>
      <b-tab
        title="Operasyon"
        @click="tabnext()"
        :disabled="tabActive"
        title-item-class="mytab"
      >
        <div
          class="vx-row"
          v-if="this.seciliSatir.length != 0"
          :style="`margin-top: 10px;border: 15px solid ${getRenkGorun(
            seciliSatir.STATU
          )}; background-color:${getRenkBG(seciliSatir.VARDIYA_STATU)}`"
        >
          <div class="vx-col w-full">
            <div class="vx-row">
              <div class="vx-col w-full lg:w-7/12">
                <div class="vx-row" style="margin-top: 10px">
                  <div
                    class="vx-col w-full"
                    style="text-align: center !important"
                  >
                    <h2 v-if="seciliSatir.VARDIYA_STATU.trim() == ''">
                      <b> {{ getAktifDurum(seciliSatir["STATU"]) }} </b>
                      <b v-if="seciliSatir.STATU.trim() == 'D'">
                        - {{ seciliSatir.DURSEBEPAD }}</b
                      >
                    </h2>
                    <h2 v-if="seciliSatir.VARDIYA_STATU.trim() == 'BITTI'">
                      Vardiya Başlatılmayı Bekliyor
                    </h2>
                  </div>
                </div>
                <div class="vx-row" style="margin-top: 10px">
                  <div class="vx-col sm:w-2/12" style="margin-top: 7px">
                    <span>İş İstasyonu</span>
                  </div>
                  <div class="vx-col sm:w-4/12">
                    <vs-input
                      class="w-full"
                      placeholder="Bant / Tezgah"
                      disabled
                      v-model="detayGor.istasyonAd"
                    />
                  </div>
                  <div class="vx-col sm:w-1/12"></div>
                  <div class="vx-col sm:w-5/12"></div>
                </div>
                <div class="vx-row" style="margin-top: 10px">
                  <div class="vx-col w-full sm:w-2/12" style="margin-top: 7px">
                    <span>MPS No</span>
                  </div>
                  <div class="vx-col sm:w-4/12">
                    <vs-input
                      class="w-full"
                      placeholder="Operasyon"
                      disabled
                      text-color="red"
                      v-model="detayGor.evrakNo"
                    />
                  </div>
                  <div class="vx-col sm:w-1/12">
                    <span></span>
                  </div>
                  <div class="vx-col sm:w-5/12"></div>
                </div>
                <div class="vx-row" style="margin-top: 10px">
                  <div class="vx-col sm:w-2/12" style="margin-top: 7px">
                    <span>Operatör</span>
                  </div>
                  <div class="vx-col sm:w-4/12">
                    <vs-input
                      class="w-full"
                      placeholder="Operatör"
                      disabled
                      v-model="detayGor.operator"
                    />
                  </div>
                  <div class="vx-col sm:w-1/12"></div>
                  <div class="vx-col sm:w-4/12"></div>
                  <div class="vx-col sm:w-1/12"></div>
                </div>
                <div class="vx-row" style="margin-top: 10px">
                  <div class="vx-col sm:w-2/12" style="margin-top: 7px">
                    <span>Vardiya</span>
                  </div>
                  <div class="vx-col sm:w-2/12">
                    <vs-input
                      class="w-full"
                      placeholder="Vardiya"
                      disabled
                      v-model="detayGor.vardiya"
                    />
                  </div>
                  <div class="vx-col sm:w-1/12">
                    <vs-button
                      color="danger"
                      size="normal"
                      :disabled="seciliSatir.VARDIYA_STATU.trim() != 'BITTI'"
                      @click="
                        () => {
                          popupVardiyaSec = true;
                        }
                      "
                    >
                      Seç
                    </vs-button>
                  </div>
                  <div class="vx-col sm:w-6/12"></div>
                </div>
                <div class="vx-row" style="margin-top: 12px">
                  <div class="vx-col sm:w-2/12" style="margin-top: 7px">
                    <span>KOD</span>
                  </div>
                  <div class="vx-col sm:w-4/12">
                    <vs-input
                      class="w-full"
                      placeholder="KOD"
                      disabled
                      v-model="detayGor.urunKod"
                    />
                  </div>
                  <div class="vx-col sm:w-6/12" style="margin-top: 7px"></div>
                </div>
                <div class="vx-row" style="margin-top: 10px">
                  <div class="vx-col sm:w-2/12" style="margin-top: 7px">
                    <span>AD</span>
                  </div>
                  <div class="vx-col sm:w-10/12">
                    <vs-input
                      class="w-full"
                      placeholder="AD"
                      disabled
                      v-model="detayGor.urunAd"
                    />
                  </div>
                </div>
                <div
                  class="vx-row"
                  style="margin-top: 10px; margin-bottom: 10px"
                >
                  <div class="vx-col sm:w-4/12">
                    <span>İş Emir Miktarı</span>
                    <vs-input
                      class="w-full"
                      placeholder="İş Emri Miktarı"
                      disabled
                      :value="detayGor.pUretimMiktar"
                    />
                  </div>
                  <div class="vx-col w-full sm:w-4/12">
                    <span>Üretilen Miktar</span>
                    <vs-input
                      class="w-full"
                      placeholder="Üretilen Miktar"
                      disabled
                      :value="detayGor.uretilenMiktar"
                    />
                  </div>
                  <div class="vx-col w-full sm:w-4/12">
                    <span>Bakiye Miktar</span>
                    <vs-input
                      class="w-full"
                      placeholder="Bakiye Miktar"
                      disabled
                      :value="detayGor.bakiyeMiktar"
                    />
                  </div>
                </div>
              </div>
              <div class="vx-col w-full lg:w-5/12">
                <div class="vx-row" style="margin-top: 10px">
                  <div class="vx-col w-full">
                    <table style="width: 100%">
                      <th style="text-align: center" colspan="2">Planlanan</th>
                      <th style="text-align: center">Pl.Sure</th>

                      <tr>
                        <td>Pl. Başlangıç Tarihi</td>
                        <td>{{ detayGor.plBaslamaTarih }}</td>

                        <td rowspan="3" style="text-align: center">
                          {{ detayGor.plSure }} SAAT
                        </td>
                      </tr>
                      <tr>
                        <td>Pl. Bitiş Tarihi</td>
                        <td>{{ detayGor.plBitisTarih }}</td>
                      </tr>
                    </table>
                  </div>
                </div>
                <div class="vx-row" style="margin-top: 10px">
                  <div class="vx-col w-full">
                    <table style="width: 100%">
                      <tr>
                        <th style="text-align: center" colspan="2">
                          Gerçekleşen
                        </th>
                        <th style="text-align: center">Kalan</th>
                      </tr>
                      <tr>
                        <td>Üretim Süresi</td>
                        <td>{{ detayGor.toplamuretimSure }}</td>
                        <td rowspan="3" style="text-align: center">
                          {{ detayGor.kalanSure }}
                        </td>
                      </tr>
                      <tr>
                        <td>Hazırlık Süresi</td>
                        <td>{{ detayGor.toplamHazirlikSure }}</td>
                      </tr>
                      <tr>
                        <td>Duruş Süresi</td>
                        <td>{{ detayGor.toplamDurusSure }}</td>
                      </tr>
                    </table>
                  </div>
                </div>

                <vs-divider />
                <div class="vx-row" style="margin-top: 10px">
                  <div class="vx-col w-full sm:w-6/12">
                    <vs-button
                      size="large"
                      color="warning"
                      class="w-full"
                      v-if="seciliSatir.STATU.trim() != 'A'"
                      :disabled="
                        seciliSatir.STATU.trim() === 'D' ||
                        seciliSatir.VARDIYA_STATU.trim() == 'BITTI'
                      "
                      @click="
                        () => {
                          popupAyar = true;
                        }
                      "
                    >
                      Hazırlık Başlat
                    </vs-button>
                    <vs-button
                      color="warning"
                      size="large"
                      class="w-full"
                      v-if="seciliSatir.STATU.trim() === 'A'"
                      :disabled="seciliSatir.VARDIYA_STATU.trim() == 'BITTI'"
                      @click="
                        () => {
                          popupAyarBitir = true;
                        }
                      "
                    >
                      Hazırlık Bitir
                    </vs-button>
                  </div>
                  <div class="vx-col w-full sm:w-6/12">
                    <vs-button
                      color="danger"
                      class="w-full"
                      size="large"
                      v-if="seciliSatir.STATU.trim() != 'D'"
                      :disabled="seciliSatir.VARDIYA_STATU.trim() == 'BITTI'"
                      @click="
                        () => {
                          popupDurusSec = true;
                        }
                      "
                    >
                      Duruş Başlat
                    </vs-button>
                    <vs-button
                      color="danger"
                      size="large"
                      class="w-full"
                      :disabled="seciliSatir.VARDIYA_STATU.trim() == 'BITTI'"
                      v-if="seciliSatir.STATU.trim() === 'D'"
                      @click="
                        () => {
                          popupDurusBitir = true;
                        }
                      "
                    >
                      Duruş Bitir
                    </vs-button>
                  </div>
                </div>
                <div
                  class="vx-row"
                  style="margin-top: 10px; margin-bottom: 10px"
                >
                  <div class="vx-col w-full sm:w-6/12">
                    <vs-button
                      color="success"
                      size="large"
                      class="w-full"
                      v-if="seciliSatir.STATU.trim() != null"
                      :disabled="
                        seciliSatir.STATU.trim() != 'U' ||
                        seciliSatir.VARDIYA_STATU.trim() == 'BITTI'
                      "
                      @click="
                        {
                          popupUretimBildir = true;
                        }
                      "
                    >
                      Üretim Bildir
                    </vs-button>
                  </div>
                  <div class="vx-col w-full sm:w-6/12">
                    <vs-button
                      color="#54C1F0"
                      size="large"
                      class="w-full"
                      @click="
                        () => {
                          popupVardiyaBasla = true;
                        }
                      "
                      v-if="
                        seciliSatir.VARDIYA_STATU.trim() == 'BITTI' ||
                        seciliSatir.VARDIYA_STATU.trim() == null
                      "
                    >
                      Vardiya Başlat
                    </vs-button>
                    <vs-button
                      color="#007AAE"
                      size="large"
                      class="w-full"
                      @click="
                        () => {
                          popupVardiyaBitir = true;
                        }
                      "
                      v-if="seciliSatir.VARDIYA_STATU.trim() == ''"
                    >
                      Vardiya Bitir
                    </vs-button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </b-tab>
      <b-tab title="Gizli" title-item-class="mytab">
        <div class="vx-row" style="margin-top: 15px">
          <div class="vx-col sm:w-3/12 w-full">
            <span>Üretilen Miktar</span>
            <vs-input
              class="w-full"
              type="number"
              disabled
              v-model="uretimBildir.uretilenMik"
            />
          </div>

          <div class="vx-col sm:w-9/12 w-full"></div>
        </div>
        <div class="vx-row" style="margin-top: 15px">
          <div class="vx-col sm:w-12/12 w-full">
            <DxDataGrid
              :data-source="uretimdataSource"
              :remote-operations="false"
              :allow-column-resizing="true"
              :allow-column-reordering="true"
              column-resizing-mode="widget"
              :column-min-width="100"
              :row-alternation-enabled="false"
              :show-borders="true"
              :show-row-lines="true"
              :show-column-headers="true"
              :word-wrap-enabled="true"
              height="650px"
            >
              <DxEditing
                :allow-updating="false"
                :allow-adding="false"
                :allow-deleting="false"
                mode="popup"
              >
              </DxEditing>
              <DxFilterRow :visible="true" />
              <DxFilterPanel :visible="false" />
              <DxFilterBuilderPopup :position="filterBuilderPopupPosition" />
              <DxHeaderFilter :visible="false" />

              <DxColumnFixing :enabled="true" />
              <DxColumn
                data-field="ID"
                caption="ID"
                :visible="false"
                sort-order="desc"
              />

              <DxColumn data-field="STOKKOD" caption="Stok Kodu" />
              <DxColumn data-field="STOKAD" caption="Stok Adı" />

              <DxColumn
                data-field="STOKMIKTAR"
                caption="Stok Miktarı"
                :width="160"
                format="#,##0"
                dataType="number"
              />
              <DxColumn
                data-field="STOKMIKTARBIRIM"
                caption="Birim"
                :width="160"
              />
              <DxColumn
                data-field="TUKETMENGEREKENMIKTAR"
                caption="Tüketmen Gereken"
                :width="160"
                format="#,##0"
                dataType="number"
              />

              <DxColumn
                data-field="SENNETUKETTIN"
                caption="Sen Ne Tükettin"
                :width="160"
                format="#,##0"
                dataType="number"
              />
              <DxColumn
                data-field="FIRESEBEBI"
                caption="Fire Sebebi"
                :width="160"
                format="#,##0"
                dataType="number"
              />

              <DxColumnFixing :enabled="true" />

              <DxGroupPanel :visible="false" />
              <DxSearchPanel
                :visible="false"
                :highlight-case-sensitive="true"
              />
              <DxGrouping :auto-expand-all="false" />
              <DxPager
                :allowed-page-sizes="pageSizes"
                :show-page-size-selector="true"
              />
              <DxPaging :page-size="100" />
            </DxDataGrid>
          </div>
        </div>
      </b-tab>
    </b-tabs>
    <vs-popup
      class="holamundo"
      title="Barkod Okutma"
      :active.sync="popupCamera"
    >
      <div class="vx-row">
        <div class="vx-col w-full">
          <BarcodeCamera @listener="listener" v-if="this.popupCamera == true" />
        </div>
      </div>
      <div class="vx-row" style="margin-top: 10px">
        <div class="vx-col w-full">
          <vs-button
            color="orange"
            class="w-full"
            style="float: center"
            @click="CamClose()"
            >Kapat
          </vs-button>
        </div>
      </div>
    </vs-popup>
    <!-- ayar popup -->
    <vs-popup
      class="holamundo"
      title="Uyarı"
      height="auto"
      :active.sync="popupAyar"
      ><div class="text" style="margin: 5% !important">
        <p style="text-align: center !important">
          <b> Hazırlık Durumuna Geçmek İstediğinize Emin Misiniz?</b>
        </p>
      </div>

      <div class="vx-row" style="margin: 5% !important">
        <div class="vx-col sm:w-1/2 w-full">
          <vs-button
            color="success"
            type="border"
            class="w-full"
            @click="
              ayarDurusEdit({ statu: 'A', duruskod: '', vardiyaStatu: '' })
            "
            >Evet</vs-button
          >
        </div>
        <div class="vx-col sm:w-1/2 w-full">
          <vs-button
            class="w-full"
            color="danger"
            type="border"
            @click="closePopup()"
            >Hayır</vs-button
          >
        </div>
      </div>
    </vs-popup>
    <vs-popup
      class="holamundo"
      title="Uyarı"
      height="auto"
      :active.sync="popupAyarBitir"
      ><div class="text" style="margin: 5% !important">
        <p style="text-align: center !important">
          <b> Hazırlık Durumunu Bitirmek İstediğinize Emin Misiniz?</b>
        </p>
      </div>

      <div class="vx-row" style="margin: 5% !important">
        <div class="vx-col sm:w-1/2 w-full">
          <vs-button
            color="success"
            type="border"
            class="w-full"
            @click="
              ayarDurusEdit({ statu: 'U', duruskod: '', vardiyaStatu: '' })
            "
            >Evet</vs-button
          >
        </div>
        <div class="vx-col sm:w-1/2 w-full">
          <vs-button
            class="w-full"
            color="danger"
            type="border"
            @click="closePopup()"
            >Hayır</vs-button
          >
        </div>
      </div>
    </vs-popup>
    <!-- durus popup -->
    <vs-popup
      class="holamundo"
      title="Duruş Seç"
      height="auto"
      :active.sync="popupDurusSec"
      ><div class="text" style="margin: 5% !important">
        <p style="text-align: center !important">
          <b> Duruş Seçiniz</b>
        </p>
      </div>

      <div class="vx-row" style="margin: 5% !important">
        <table v-for="durus in duruslar">
          <tr>
            <th class="header">
              <vs-button
                style="width: 140px; padding: 5px"
                @click="
                  ayarDurusEdit({
                    statu: 'D',
                    duruskod: durus.DURSEBEPKOD,
                    vardiyaStatu: '',
                  })
                "
                >{{ durus.DURSEBEPAD }}
              </vs-button>
            </th>
          </tr>
        </table>
      </div>
    </vs-popup>
    <vs-popup
      class="holamundo"
      title="Uyarı"
      height="auto"
      :active.sync="popupDurusBitir"
      ><div class="text" style="margin: 5% !important">
        <p style="text-align: center !important">
          <b> Duruşu Bitirmek İstediğinize Emin Misiniz?</b>
        </p>
      </div>

      <div class="vx-row" style="margin: 5% !important">
        <div class="vx-col sm:w-1/2 w-full">
          <vs-button
            color="success"
            type="border"
            class="w-full"
            @click="
              ayarDurusEdit({ statu: 'U', duruskod: '', vardiyaStatu: '' })
            "
            >Evet</vs-button
          >
        </div>
        <div class="vx-col sm:w-1/2 w-full">
          <vs-button
            class="w-full"
            color="danger"
            type="border"
            @click="closePopup()"
            >Hayır</vs-button
          >
        </div>
      </div>
    </vs-popup>
    <!-- Vardiya popup -->
    <vs-popup
      class="holamundo"
      title="Uyarı"
      height="auto"
      :active.sync="popupVardiyaBasla"
      ><div class="text" style="margin: 5% !important">
        <p style="text-align: center !important">
          <b> Vardiya Başlatmak İstediğinize Emin Misiniz?</b>
        </p>
      </div>

      <div class="vx-row" style="margin: 5% !important">
        <div class="vx-col sm:w-1/2 w-full">
          <vs-button
            color="success"
            type="border"
            class="w-full"
            @click="vardiyaBaslat()"
            >Evet</vs-button
          >
        </div>
        <div class="vx-col sm:w-1/2 w-full">
          <vs-button
            class="w-full"
            color="danger"
            type="border"
            @click="closePopup()"
            >Hayır</vs-button
          >
        </div>
      </div>
    </vs-popup>
    <vs-popup
      class="holamundo"
      title="Uyarı"
      height="auto"
      :active.sync="popupVardiyaBitir"
      ><div class="text" style="margin: 5% !important">
        <p style="text-align: center !important">
          <b> Vardiya Bitirmek İstediğinize Emin Misiniz?</b>
        </p>
      </div>

      <div class="vx-row" style="margin: 5% !important">
        <div class="vx-col sm:w-1/2 w-full">
          <vs-button
            color="success"
            type="border"
            class="w-full"
            @click="
              ayarDurusEdit({
                statu: seciliSatir.STATU,
                duruskod: '',
                vardiyaStatu: 'BITTI',
              })
            "
            >Evet</vs-button
          >
        </div>
        <div class="vx-col sm:w-1/2 w-full">
          <vs-button
            class="w-full"
            color="danger"
            type="border"
            @click="closePopup()"
            >Hayır</vs-button
          >
        </div>
      </div>
    </vs-popup>
    <vs-popup
      class="holamundo"
      title="Duruş Seç"
      height="auto"
      :active.sync="popupVardiyaSec"
      ><div class="text" style="margin: 5% !important">
        <p style="text-align: center !important">
          <b> Vardiya Seçiniz</b>
        </p>
      </div>

      <div class="vx-row" style="margin: 5% !important">
        <table v-for="vardiya in vardiyalar">
          <tr>
            <th class="header">
              <vs-button
                style="width: 140px; padding: 5px"
                @click="vardiyaSec(vardiya)"
                >{{ vardiya.VARDIYAKOD }}
              </vs-button>
            </th>
          </tr>
        </table>
      </div>
    </vs-popup>
    <!-- uretim Bildir -->
    <vs-popup
      class="holamundo"
      title="Uyarı"
      height="auto"
      :active.sync="popupUretimBildir"
      ><div class="text" style="margin: 5% !important">
        <p style="text-align: center !important">
          <b> Bilgileri Doldurup Hesaplama Yapınız.</b>
        </p>
      </div>

      <div class="vx-row" style="margin: 5% !important">
        <div class="vx-col sm:w-1/2 w-full"></div>
        <div class="vx-col sm:w-2/4 w-full">
          <span>Üretilen Miktar</span>
          <vs-input
            class="w-full"
            type="number"
            v-model="uretimBildir.uretilenMik"
          />
        </div>
        <div class="vx-col sm:w-1/2 w-full"></div>
      </div>
      <div class="vx-row" style="margin: 5% !important">
        <div class="vx-col w-full">
          <vs-button
            class="w-full"
            color="danger"
            @click="uretimBildirHesapla()"
            >Hesapla</vs-button
          >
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
import BarcodeCamera from "./camera/cameraComponent.vue";

export default {
  components: {
    BTabs,
    BTab,
    BarcodeCamera,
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
      filterBuilderPopupPosition: {
        of: window,
        at: "top",
        my: "top",
        offset: { y: 10 },
      },
      dataSource: new DataSource({
        store: new ArrayStore({
          data: null,
        }),
      }),
      uretimdataSource: new DataSource({
        store: new ArrayStore({
          data: null,
        }),
      }),
      operasyondataSource: new DataSource({
        store: new ArrayStore({
          data: null,
        }),
      }),
      barcodeCode: "",
      popupAyar: false,
      popupCamera: false,
      popupAyarBitir: false,
      popupDurusBitir: false,
      popupDurusSec: false,
      popupVardiyaSec: false,
      popupVardiyaBitir: false,
      popupVardiyaBasla: false,
      popupUretimBildir: false,
      pageSizes: [50, 100, 200, 500],
      duruslar: [],
      seciliVardiya: "",
      vardiyalar: [],
      seciliSatir: [],
      tezgahGruplari: [],
      tezgahlar: [],
      selectedTezgah: "",
      selectedTezgahGrup: "",
      tabIndex: 0,
      tabActive: true,
      uretimBildir: {
        uretilenMik: "",
      },
      detayGor: {
        operator: "",
        urunKod: "",
        urunAd: "",
        urunTur: "",
        istasyonAd: "",
        istasyonKod: "",
        pUretimSure: "",
        pUretimMiktar: 0,
        evrakNo: "",
        vardiya: "",
        bakiyeMiktar: 0,
        uretilenMiktar: 0,
        kalanSure: "",
        toplamDurusSure: "",
        toplamHazirlikSure: "",
        toplamuretimSure: "",
        plBaslamaTarih: "",
        plBitisTarih: "",
        plSure: "",
      },
    };
  },

  mounted() {
    this.vardiyalariGetir();
    this.duruslariGetir();
    this.tezgahGruplariGetir();
    this.tezgahlariGetir();
  },

  methods: {
    async uretimBildirHesapla() {
      if (
        this.uretimBildir.uretilenMik == "" ||
        this.uretimBildir.uretilenMik == 0
      ) {
        notify("Lütfen Üretim Miktarı Giriniz !", "error", 1200);
        return;
      }

      if (this.tabIndex == 1) {
        this.tabIndex = 2;
        this.popupUretimBildir = false;
      }
    },
    tabnext() {
      if (this.seciliSatir.length == 0) {
        notify("Önce İş Emri Seçiniz", "error", 1500);
        return;
      }
    },
    tabback() {
      this.seciliSatir = [];
      this.uretimBildir.uretilenMik = "";
      this.uretimBildir.uretimYeterliStokMik = "";
    },
    async vardiyaBaslaEdit() {
      this.seciliVardiya = "4-12";
      // Vardiya Seçimi Nereden Gelecek

      if (this.seciliVardiya == "" || this.seciliVardiya == null) {
        this.$vs.notify({
          title: "Hata",
          text: "Önce Vardiya Seçiniz",
          color: "danger",
          position: "top-center",
        });
        this.popupVardiyaBasla = false;
        return;
      }
      var request = {
        queryKey: "CalismaBildirimVardiyaBasla",
        args: [
          {
            key: "@EVRAKNO",
            value: this.seciliSatir.EVRAKNO,
          },
          {
            key: "@JOBNO",
            value: this.seciliSatir.JOBNO,
          },
          {
            key: "@URETIM_MIKTARI",
            value: "0",
          },
          {
            key: "@VARDIYA_STATU",
            value: "",
          },
          {
            key: "@BASLANGICTARIH",
            value: moment(new Date()).format("DD/MM/YYYY - HH:mm:ss"),
          },
          {
            key: "@BITISTARIH",
            value: "",
          },
          {
            key: "@STATU",
            value: this.seciliSatir.STATU,
          },
          {
            key: "@VARDIYA",
            value: this.seciliVardiya,
          },
          {
            key: "@OPERATOR",
            value: this.seciliSatir.CALISAN_AD,
          },
          {
            key: "@DURSEBEPAD",
            value: this.seciliSatir.DURSEBEPAD,
          },
          {
            key: "@DURSEBEPKOD",
            value: this.seciliSatir.DURSEBEPKOD,
          },
          {
            key: "@ID",
            value: this.seciliSatir.SATIRID.toString(),
          },
        ],
      };

      this.$http
        .post("v1/Dynamic/GetAllWithParams", request)
        .then((response) => {
          this.$vs.loading.close();
          this.popupVardiyaBasla = false;
          if (response.status == 200) {
            this.$vs.notify({
              title: "Başarılı",
              text: "İşlem Başarılı.",
              color: "success",
              position: "top-center",
            });

            var cevap = JSON.parse(response.data.data.dataJson);
            this.dataSource.store()._array.forEach((a) => {
              if (a.SATIRID == this.seciliSatir.SATIRID) {
                a.SATIRID = cevap[0].ID;
                a.VARDIYA = this.seciliVardiya;
                a.VARDIYA_STATU = "";
                a.BASLANGICTARIH = moment(new Date()).format(
                  "DD/MM/YYYY - HH:mm:ss"
                );
              }
            });

            this.popupAyar = false;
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
          this.popupVardiyaBasla = false;
        });
    },
    async vardiyaBitirEdit() {
      var request = {
        queryKey: "CalismaBildirimVardiyaBitti",
        args: [
          {
            key: "@ID",
            value: this.seciliSatir.SATIRID.toString(),
          },
          {
            key: "@VARDIYA_STATU",
            value: "BITTI",
          },
          {
            key: "@BITISTARIH",
            value: moment(new Date()).format("DD/MM/YYYY - HH:mm:ss"),
          },
        ],
      };

      this.$http
        .post("v1/Dynamic/GetAllWithParams", request)
        .then((response) => {
          this.$vs.loading.close();
          this.popupVardiyaBitir = false;
          if (response.status == 200) {
            this.dataSource.store()._array.forEach((a) => {
              if (a.SATIRID == this.seciliSatir.SATIRID) {
                a.VARDIYA_STATU = "BITTI";
                a.BITISTARIH = moment(new Date()).format(
                  "DD/MM/YYYY - HH:mm:ss"
                );
              }
            });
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

    async barkodCikis() {
      if (this.selectedTezgahGrup == "" || this.selectedTezgahGrup == null) {
        notify("Lütfen Tezgah Grubunu Seçiniz", "error", 2000);
        this.barcodeCode = "";
        return;
      }
      if (this.barcodeCode == "" || this.barcodeCode == null) {
        notify("Lütfen Barkod Okutunuz", "error", 2000);
        this.barcodeCode = "";
        return;
      }
      this.dataSource = new DataSource({
        store: new ArrayStore({
          data: null,
        }),
      });
      this.listDataGetir("barkod");
    },
    async listele() {
      if (this.selectedTezgahGrup == "" || this.selectedTezgahGrup == null) {
        notify("Lütfen Tezgah Grubunu Seçiniz", "error", 2000);
        return;
      }
      if (this.selectedTezgah == "" || this.selectedTezgah == null) {
        notify("Lütfen Tezgah Seçiniz.", "error", 2000);

        return;
      }
      this.dataSource = new DataSource({
        store: new ArrayStore({
          data: null,
        }),
      });
      this.listDataGetir("list");
    },
    async listDataGetir(kk) {
      this.tabActive = false;

      this.dataSource = new DataSource({
        store: new ArrayStore({
          data: null,
        }),
      });

      if (kk == "barkod") {
        var request = {
          queryKey: "CalismaBildirimBarkodCikis",
          args: [
            {
              key: "@KRITER1",
              value: this.barcodeCode.toString(),
            },
            {
              key: "@KRITER2",
              value: "XXXXXXXXXXX",
            },
            {
              key: "@KRITER3",
              value: this.selectedTezgahGrup.toString(),
            },
          ],
        };
      } else if (kk == "list") {
        var request = {
          queryKey: "CalismaBildirimBarkodCikis",
          args: [
            {
              key: "@KRITER1",
              value: "XXXXXXXXXXX",
            },
            {
              key: "@KRITER2",
              value: this.selectedTezgah.toString(),
            },
            {
              key: "@KRITER3",
              value: "XXXXXXXXXXX",
            },
          ],
        };
      } else {
        notify("Lütfen D7K Yönetici ile Görüşünüz", "error", 2000);
      }

      this.$http
        .post("v1/Dynamic/GetAllWithParams", request)
        .then((response) => {
          this.$vs.loading.close();
          if (response.status == 200) {
            this.$vs.notify({
              title: "Başarılı",
              text: "İşlem Başarılı.",
              color: "success",
              position: "top-center",
            });
            var satirlar = JSON.parse(response.data.data.dataJson);

            this.barcodeCode = "";

            satirlar.forEach((or) => {
              this.dataSource
                .store()
                .insert(or)
                .then(() => this.dataSource.reload());
            });
          }
        });
    },
    async detayGit(data) {
      if (this.tabIndex == 0) {
        this.tabIndex = 1;
      }
      this.seciliSatir = [];
      this.seciliSatir = data.data;
      console.log(this.seciliSatir);
      this.detayGor.operator = this.seciliSatir.OPERATOR;
      this.detayGor.urunKod = this.seciliSatir.ANA_URUN_KODU;
      this.detayGor.urunAd = this.seciliSatir.ANA_URUN_ACIK;
      this.detayGor.istasyonAd = this.seciliSatir.IS_ISTASYONU_ADI;
      this.detayGor.istasyonKod = this.seciliSatir.IS_ISTASYONU;
      this.detayGor.pUretimSure = this.seciliSatir.PLAN_SURE;
      this.detayGor.pUretimMiktar =
        this.seciliSatir.UE_PLN_MIKTAR + " " + this.seciliSatir.BIRIM;
      this.detayGor.urunTur = this.seciliSatir.ANA_URUN_TURU;
      this.detayGor.evrakNo = this.seciliSatir.UE_NO;
      this.detayGor.vardiya = this.seciliSatir.VARDIYA;
      this.detayGor.bakiyeMiktar =
        this.seciliSatir.BAKIYE_MIKTAR + " " + this.seciliSatir.BIRIM;
      this.detayGor.uretilenMiktar =
        this.seciliSatir.URETIM_MIKTARI + " " + this.seciliSatir.BIRIM;

      this.detayGor.kalanSure = this.seciliSatir.KALAN_SURE;
      this.detayGor.toplamDurusSure = this.seciliSatir.TOPLAM_DURUS_SURE;
      this.detayGor.toplamHazirlikSure = this.seciliSatir.TOPLAM_HAZIRLIK_SURE;
      this.detayGor.toplamuretimSure = this.seciliSatir.TOPLAM_URETIM_SURE;
      this.detayGor.plBaslamaTarih = this.seciliSatir.PL_BSL_TRH;
      this.detayGor.plBitisTarih = this.seciliSatir.PL_BTS_TRH;
      this.detayGor.plSure = this.seciliSatir.PLAN_SURE;
    },
    async vardiyaSec(vardiya) {
      this.seciliSatir.VARDIYA = vardiya.VARDIYAKOD;
      console.log(this.seciliVardiya);
      this.popupVardiyaSec = false;

      this.ayarDurusEdit({
        statu: this.seciliSatir.STATU,
        duruskod: "",
        vardiyaStatu: "BASLADI",
      });
    },
    async vardiyaBaslat() {
      this.popupVardiyaBasla = false;

      this.popupVardiyaSec = true;
    },
    async ayarDurusEdit(data) {
      this.$vs.loading();
      var jsonmodel = {
        EVRAKNO: this.seciliSatir.EVRAKNO,
        STATU: data.statu,
        DURSEBEPKOD: data.duruskod,
        VARDIYA_STATU: data.vardiyaStatu,
        VARDIYA: this.seciliSatir.VARDIYA,
      };
      this.$vs.loading();
      try {
        var request = {
          FunctionName: "CalismaBildirimDuzenle_Bitir",
          MacroName: "D7KSUP010",
          JsonParams: JSON.stringify(jsonmodel),
        };
        await this.$http
          .post("Com/MacroRunnerWithAuth", request)
          .then((response) => {
            if (response.succeeded == false) {
              this.$vs.dialog({
                color: "danger",
                title: "Hata",
                text: response.message,
                acceptText: "Kapat",
                accept: null,
              });
              this.$vs.loading.close();
              return;
            }
            var cevap = JSON.parse(response.data.data);
            console.log(cevap);
            this.dataSource.store()._array.forEach((a) => {
              if (a.ISEMRI_NO == this.seciliSatir.ISEMRI_NO) {
                a.SATIRID = cevap.data;
                a.STATU = data.statu;
                a.EVRAKNO = cevap.data;
                a.VARDIYA = this.seciliSatir.VARDIYA;
                this.seciliSatir.EVRAKNO = cevap.data;
                this.seciliSatir.STATU = data.statu;
                if (data.vardiyaStatu == "BASLADI") {
                  data.vardiyaStatu = "";
                }
                this.seciliSatir.VARDIYA_STATU = data.vardiyaStatu;
                this.seciliSatir.SATIRID = cevap.data;
                a.DURSEBEPKOD = data.duruskod;
                this.seciliSatir.DURSEBEPKOD = data.duruskod;
              }
            });
          });

        this.closePopup();
        this.$vs.loading.close();
      } catch {
        this.$vs.loading.close();
        this.$vs.dialog({
          color: "danger",
          title: "Hata",
          text: "bir sorun oluştu lütfen tekrar deneyin.!",
          acceptText: "Kapat",
          accept: null,
        });
      }
    },

    //Ayar Bitir kısmına kadar tamam
    // Üretim Başlat
    async uretimBasla(data) {
      this.seciliSatir = [];
      this.seciliSatir = data.data;
      this.seciliSatir.VARDIYA = "V1";
      this.seciliSatir.OPERATOR = this.seciliSatir.CALISAN_AD;
      this.seciliSatir.EVRAKNO = this.seciliSatir.UE_NO;
      this.seciliSatir.JOBNO = this.seciliSatir.ISEMRI_NO;

      this.detayGor.operator = this.seciliSatir.OPERATOR;
      this.detayGor.urunKod = this.seciliSatir.ANA_URUN_KODU;
      this.detayGor.urunAd = this.seciliSatir.ANA_URUN_ACIK;
      this.detayGor.istasyonAd = this.seciliSatir.IS_ISTASYONU_ADI;
      this.detayGor.istasyonKod = this.seciliSatir.IS_ISTASYONU;
      this.detayGor.pUretimSure = this.seciliSatir.PLAN_SURE;
      this.detayGor.pUretimMiktar =
        this.seciliSatir.UE_PLN_MIKTAR + " " + this.seciliSatir.BIRIM;
      this.detayGor.urunTur = this.seciliSatir.ANA_URUN_TURU;
      this.detayGor.evrakNo = this.seciliSatir.UE_NO;
      this.detayGor.vardiya = this.seciliSatir.VARDIYA;
      this.detayGor.bakiyeMiktar =
        this.seciliSatir.BAKIYE_MIKTAR + " " + this.seciliSatir.BIRIM;
      this.detayGor.uretilenMiktar =
        this.seciliSatir.URETIM_MIKTARI + " " + this.seciliSatir.BIRIM;

      this.detayGor.kalanSure = this.seciliSatir.KALAN_SURE;
      this.detayGor.toplamDurusSure = this.seciliSatir.TOPLAM_DURUS_SURE;
      this.detayGor.toplamHazirlikSure = this.seciliSatir.TOPLAM_HAZIRLIK_SURE;
      this.detayGor.toplamuretimSure = this.seciliSatir.TOPLAM_URETIM_SURE;
      this.detayGor.plBaslamaTarih = this.seciliSatir.PL_BSL_TRH;
      this.detayGor.plBitisTarih = this.seciliSatir.PL_BTS_TRH;
      this.detayGor.plSure = this.seciliSatir.PLAN_SURE;

      var jsonmodel = {
        EVRAKNO: this.seciliSatir.EVRAKNO,
        JOBNO: this.seciliSatir.JOBNO,
        VARDIYA_STATU: "",
        URETIM_MIKTARI: "",
        BASLANGICTARIH: moment(new Date()).format("DD/MM/YYYY - HH:mm:ss"),
        BITISTARIH: "",
        STATU: "U",
        VARDIYA: this.seciliSatir.VARDIYA,
        OPERATORKOD: this.seciliSatir.CALISAN_KOD,
        DURSEBEPAD: "",
        DURSEBEPKOD: "",
      };
      this.$vs.loading();
      try {
        var request = {
          FunctionName: "CalismaBildirimUretimBasla",
          MacroName: "D7KSUP010",
          JsonParams: JSON.stringify(jsonmodel),
        };
        var response0 = await this.$http.post(
          "Com/MacroRunnerWithAuth",
          request
        );

        if (response0.succeeded == false) {
          this.$vs.dialog({
            color: "danger",
            title: "Hata",
            text: response0.message,
            acceptText: "Kapat",
            accept: null,
          });
          this.$vs.loading.close();
          return;
        }
        var response = JSON.parse(response0.data.data);
        console.log(response);
        this.dataSource.store()._array.forEach((a) => {
          if (a.ISEMRI_NO == this.seciliSatir.ISEMRI_NO) {
            a.SATIRID = response.data;
            a.STATU = "U";
            this.seciliSatir.STATU = "U";
            this.seciliSatir.VARDIYA_STATU = "";
            this.seciliSatir.SATIRID = response.data;
            a.BASLANGICTARIH = moment(new Date()).format(
              "DD/MM/YYYY - HH:mm:ss"
            );
          }
        });
        this.$vs.loading.close();
        if (this.tabIndex == 0) {
          this.tabIndex = 1;
          this.$vs.loading.close();
        }
        console.log(this.seciliSatir);
      } catch {
        this.$vs.loading.close();

        this.$vs.dialog({
          color: "danger",
          title: "Hata",
          text: "bir sorun oluştu lütfen tekrar deneyin.!",
          acceptText: "Kapat",
          accept: null,
        });
      }
    },

    getAktifDurum(STATU) {
      switch (STATU) {
        case "U":
          return "Üretime Başlandı";
        case "A":
          return "Hazırlık Yapılıyor";
        case "D":
          return "Duruş Başlatıldı";
      }
    },
    getRenkGorun(STATU) {
      if (this.seciliSatir.VARDIYA_STATU.trim() == "") {
        switch (STATU) {
          case "D":
            return "#DB4747";
          case "A":
            return "#FFF759";
          case "U":
            return "#29E761";
          case null:
            return "#dfdfdf";
          case "":
            return "#dfdfdf";
        }
      } else {
        return "#dfdfdf";
      }
    },
    getRenkBG(VARDIYA_STATU) {
      if (VARDIYA_STATU.trim() == "BITTI") {
        return "#E6DBD4";
      } else if (VARDIYA_STATU.trim() == null) {
        return "#dfdfdf";
      } else if (VARDIYA_STATU.trim() == "") {
        return "#ffffff";
      }
    },

    closePopup() {
      this.popupAyar = false;
      this.popupAyarBitir = false;
      this.popupDurusSec = false;
      this.popupDurusBitir = false;
      this.popupVardiyaBitir = false;
      this.popupVardiyaBasla = false;
    },
    async duruslariGetir() {
      this.kriterler1 = {
        queryKey: "CalismaBildirimDuruslar",
      };
      var response = await this.$http.post(
        "v1/Dynamic/GetQueryReplaceData",
        this.kriterler1
      );
      this.duruslar = JSON.parse(response.data.data.dataJson);
    },

    async vardiyalariGetir() {
      this.kriterler1 = {
        queryKey: "CalismaBildirimVardiyalar",
      };
      var response = await this.$http.post(
        "v1/Dynamic/GetQueryReplaceData",
        this.kriterler1
      );
      this.vardiyalar = JSON.parse(response.data.data.dataJson);
      console.log(this.vardiyalar);
    },
    async tezgahGruplariGetir() {
      this.kriterler1 = {
        queryKey: "CalismaBildirimTezgahGruplariGetir",
      };
      var response = await this.$http.post(
        "v1/Dynamic/GetQueryReplaceData",
        this.kriterler1
      );
      this.tezgahGruplari = JSON.parse(response.data.data.dataJson);
    },
    async tezgahlariGetir() {
      this.kriterler1 = {
        queryKey: "CalismaBildirimTezgahlariGetir",
      };
      var response = await this.$http.post(
        "v1/Dynamic/GetQueryReplaceData",
        this.kriterler1
      );
      this.tezgahlar = JSON.parse(response.data.data.dataJson);
    },

    BarcodeRead() {
      this.popupCamera = true;
    },
    listener(listener) {
      this.barcodeCode = listener;
      this.popupCamera = false;
    },
    CamClose() {
      this.popupCamera = false;
    },
  },
};
</script> 
<style >
.flex-tab-row ul {
  position: relative;
}
.flex-tab-row ul li:first-child {
  float: left;
}
.flex-tab-row ul li:last-child {
  display: none;
}
.nav-pills .mytab .nav-link:not(.active) {
  background-color: #4caf50 !important;
  opacity: 0.5;
}

.nav-pills .mytab .nav-link {
  background-color: #4caf50;
  border-radius: 10px;
  border: none;
  color: white;
  padding: 10px;
  text-align: center;
  text-decoration: none;
  display: inline-block;
  font-size: 16px;
  margin: 4px 2px;
  cursor: pointer;
}
.nav .nav-pills {
  position: relative !important;
}
.nav-item .mytab {
  float: left !important;
}
.tab-content > .tab-pane {
  border: 3px solid #4caf50;
  border-left: 0px none;
  border-right: 0px none;
  border-bottom: 0px none;
}
</style>

<style scoped>
.nav-item {
  background-color: #4caf50;
  border: none;
  color: white;
  padding: 15px 32px;
  text-align: center;
  text-decoration: none;
  display: inline-block;
  font-size: 16px;
  margin: 4px 2px;
  cursor: pointer;
}
.con-vs-card.dx-template-wrapper {
  margin-bottom: 0px;
}

#bluediv {
  width: 150px;
  background-color: lightblue;
  word-wrap: break-word !important;
}

th,
td {
  border: 0.5px solid black;
  width: 43%;
  padding: 5px;
}
</style>