<template>
  <div class="hello">
    <b-tabs v-model="tabIndex" pills horizontal class="flex-tab-row">
      <b-tab
        title="İş Emirleri"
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
              @change="tezgahlariGetir(selectedTezgahGrup)"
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
              >Listele</vs-button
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
              ></DxEditing>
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
                data-type="number"
              />
              <DxColumn
                data-field="URETIM_MIKTARI"
                caption="Üretilen Miktar"
                :width="120"
                format="#,##0"
                data-type="number"
              />
              <DxColumn
                data-field="BAKIYE_MIKTAR"
                caption="Bakiye Miktar"
                :width="120"
                format="#,##0"
                data-type="number"
              />
              <DxColumn
                data-field="STATU"
                caption="Durum"
                :width="160"
                cell-template="statuTemplate"
                sort-order="desc"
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
                    >Üretim Başladı</vs-chip
                  >
                  <vs-chip
                    transparent
                    color="danger"
                    v-if="
                      data.data.STATU.trim() == 'D' &&
                      data.data.VARDIYA_STATU.trim() == ''
                    "
                    >Duraklamada</vs-chip
                  >
                  <vs-chip
                    transparent
                    color="warning"
                    v-if="
                      data.data.STATU.trim() == 'A' &&
                      data.data.VARDIYA_STATU.trim() == ''
                    "
                    >Hazırlık Yapılıyor</vs-chip
                  >
                  <vs-chip
                    transparent
                    color="#0098D9"
                    v-if="data.data.VARDIYA_STATU.trim() == 'BITTI'"
                    >Vardiya Başlatılmayı Bekliyor</vs-chip
                  >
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
                    >Detay</vs-button
                  >
                  <vs-button
                    color="#138535"
                    v-if="
                      data.data.SATIRID.trim() == null ||
                      data.data.SATIRID.trim() == ''
                    "
                    size="small"
                    style="width: 90px"
                    @click="uretimOperatorBasla(data)"
                    >Üretim Başlat</vs-button
                  >
                </div>
              </template>

              <DxColumn
                caption="İşlem 2"
                :width="105"
                alignment="right"
                :fixed="true"
                fixedPosition="right"
                cell-template="settingTemplate2"
              />
              <template #settingTemplate2="{ data }">
                <div
                  class="vx-row"
                  style="margin: auto; width: 120px; float: left"
                  v-if="yetkiBilgisi == 'var'"
                >
                  <vs-button
                    size="small"
                    alignment="center"
                    color="warning"
                    @click="satirEkle(data.data)"
                    type="filled"
                  >
                    Üretim Bildir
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
                      <b>{{ getAktifDurum(seciliSatir["STATU"]) }}</b>
                      <b v-if="seciliSatir.STATU.trim() == 'D'"
                        >- {{ seciliSatir.DURSEBEPAD }}</b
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
                  <div class="vx-col sm:w-4/12">
                    <vs-input
                      class="w-full"
                      placeholder="Vardiya"
                      disabled
                      v-model="detayGor.vardiya"
                    />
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
                  <div class="vx-col sm:w-3/12">
                    <span>İş Emir Miktarı</span>
                    <vs-input
                      class="w-full"
                      placeholder="İş Emri Miktarı"
                      disabled
                      :value="detayGor.pUretimMiktar"
                    />
                  </div>
                  <div class="vx-col w-full sm:w-3/12">
                    <span>Üretilen Miktar</span>
                    <vs-input
                      class="w-full"
                      placeholder="Üretilen Miktar"
                      disabled
                      :value="detayGor.uretilenMiktar"
                    />
                  </div>
                  <div class="vx-col w-full sm:w-3/12">
                    <span>Bakiye Miktar</span>
                    <vs-input
                      class="w-full"
                      placeholder="Bakiye Miktar"
                      disabled
                      :value="detayGor.bakiyeMiktar"
                    />
                  </div>
                  <div class="vx-col w-full sm:w-3/12">
                    <span>Bir önceki Operasyon Ürt Mik.</span>
                    <vs-input
                      class="w-full"
                      placeholder="Bir önceki Ope. Ürt Mik."
                      disabled
                      :value="detayGor.birOncekiOperasyonMiktar"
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
                      >Hazırlık Başlat</vs-button
                    >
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
                      >Hazırlık Bitir</vs-button
                    >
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
                      >Duruş Başlat</vs-button
                    >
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
                      >Duruş Bitir</vs-button
                    >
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
                          uretimBildir.uretilenMiktar = 0;
                          uretimBildir.fireMiktar1 = 0;
                          uretimBildir.fireMiktar2 = 0;
                          uretimBildir.fireSebep1 = null;
                          uretimBildir.fireSebep2 = null;
                        }
                      "
                      >Üretim Bildir</vs-button
                    >
                  </div>
                  <div class="vx-col w-full sm:w-3/12">
                    <vs-button
                      color="#0089C5"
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
                      >Vardiya Başlat</vs-button
                    >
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
                      >Vardiya Bitir</vs-button
                    >
                  </div>
                  <div class="vx-col w-full sm:w-3/12">
                    <vs-button
                      color="#304040"
                      size="large"
                      class="w-full"
                      @click="
                        () => {
                          uretimBitirPopup = true;
                        }
                      "
                      >Üretim Bitir</vs-button
                    >
                  </div>
                </div>
              </div>
            </div>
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
            >Kapat</vs-button
          >
        </div>
      </div>
    </vs-popup>
    <!-- ayar popup -->
    <vs-popup
      class="holamundo"
      title="Uyarı"
      height="auto"
      :active.sync="popupAyar"
    >
      <div class="text" style="margin: 5% !important">
        <p style="text-align: center !important">
          <b>Hazırlık Durumuna Geçmek İstediğinize Emin Misiniz?</b>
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
                statu: 'A',
                duruskod: '',
                vardiyaStatu: '',
                durusad: '',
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
      title="Uyarı"
      height="auto"
      :active.sync="popupAyarBitir"
    >
      <div class="text" style="margin: 5% !important">
        <p style="text-align: center !important">
          <b>Hazırlık Durumunu Bitirmek İstediğinize Emin Misiniz?</b>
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
                statu: 'U',
                duruskod: '',
                vardiyaStatu: '',
                durusad: '',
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
    <!-- durus popup -->
    <vs-popup
      class="holamundo"
      title="Duruş Seç"
      height="auto"
      :active.sync="popupDurusSec"
    >
      <div class="text" style="margin: 5% !important">
        <p style="text-align: center !important">
          <b>Duruş Seçiniz</b>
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
                    durusad: durus.DURSEBEPAD,
                  })
                "
                >{{ durus.DURSEBEPAD }}</vs-button
              >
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
    >
      <div class="text" style="margin: 5% !important">
        <p style="text-align: center !important">
          <b>Duruşu Bitirmek İstediğinize Emin Misiniz?</b>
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
                statu: 'U',
                duruskod: '',
                vardiyaStatu: '',
                durusad: '',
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

    <!-- Vardiya popup -->
    <vs-popup
      class="holamundo"
      title="Uyarı"
      height="auto"
      :active.sync="popupVardiyaBasla"
    >
      <div class="text" style="margin: 5% !important">
        <p style="text-align: center !important">
          <b>Vardiya Başlatmak İstediğinize Emin Misiniz?</b>
        </p>
      </div>

      <div class="vx-row" style="margin: 5% !important">
        <div class="vx-col sm:w-1/2 w-full">
          <vs-button
            color="success"
            type="border"
            class="w-full"
            @click="vardiyaOperator()"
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
    >
      <div class="text" style="margin: 5% !important">
        <p style="text-align: center !important">
          <b>Vardiya Bitirmek İstediğinize Emin Misiniz?</b>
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
                duruskod: seciliSatir.DURSEBEPKOD,
                vardiyaStatu: 'BITTI',
                durusad: seciliSatir.DURSEBEPAD,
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
      title="Vardiya Seç"
      height="auto"
      :active.sync="popupVardiyaSec"
    >
      <div class="text" style="margin: 5% !important">
        <p style="text-align: center !important">
          <b>Lütfen Vardiya Seçiniz</b>
        </p>
      </div>

      <div class="vx-row" style="margin: 5% !important">
        <div class="vx-col sm:w-1/3 w-full"></div>
        <div class="vx-col sm:w-1/3 w-full">
          <table v-for="vardiya in vardiyalar">
            <tr>
              <th class="header" style="border: none !important">
                <vs-button class="w-full" @click="vardiyaSec(vardiya)">{{
                  vardiya.KOD + " - " + vardiya.AD
                }}</vs-button>
              </th>
            </tr>
          </table>
        </div>
        <div class="vx-col sm:w-1/3 w-full"></div>
      </div>
    </vs-popup>

    <vs-popup
      class="holamundo"
      title="Operator Seç"
      height="auto"
      :active.sync="popupOperatorSec"
    >
      <div class="text" style="margin: 5% !important">
        <p style="text-align: center !important">
          <b>Operator Seçiniz</b>
        </p>
      </div>

      <div class="vx-row" style="margin: 5% !important">
        <div class="vx-col w-full">
          <vs-select
            autocomplete
            class="selectExample"
            label
            v-model="seciliOperator"
            width="100%"
          >
            <vs-select-item
              :key="index"
              :value="item"
              :text="item.AD"
              v-for="(item, index) in operatorler"
            />
          </vs-select>
        </div>
      </div>
      <div class="vx-row" style="margin: 5% !important">
        <div class="vx-col w-full">
          <vs-button
            class="w-full"
            color="danger"
            type="border"
            @click="vardiyaBaslat()"
            >Seç</vs-button
          >
        </div>
      </div>
    </vs-popup>
    <!-- Üretim Başlatırken -->
    <vs-popup
      class="holamundo"
      title="Uyarı"
      height="auto"
      :active.sync="ayarKontrolPopup"
    >
      <div class="text" style="margin: 5% !important">
        <p style="text-align: center !important">
          <b>Ayar ile Başlamak İstiyormusunuz ?</b>
        </p>
      </div>

      <div class="vx-row" style="margin: 5% !important">
        <div class="vx-col sm:w-1/2 w-full">
          <vs-button
            color="success"
            type="border"
            class="w-full"
            @click="
              () => {
                uretimAyarKontrol('A');
              }
            "
            >Evet</vs-button
          >
        </div>
        <div class="vx-col sm:w-1/2 w-full">
          <vs-button
            class="w-full"
            color="danger"
            type="border"
            @click="
              () => {
                uretimAyarKontrol('U');
              }
            "
            >Hayır</vs-button
          >
        </div>
      </div>
    </vs-popup>
    <vs-popup
      class="holamundo"
      title="Vardiya Seç"
      height="auto"
      :active.sync="popupVardiyaUretimSec"
    >
      <div class="text" style="margin: 5% !important">
        <p style="text-align: center !important">
          <b>Başlatılacak Vardiyayı Seçiniz</b>
        </p>
      </div>

      <div class="vx-row" style="margin: 5% !important">
        <div class="vx-col sm:w-1/3 w-full"></div>
        <div class="vx-col sm:w-1/3 w-full">
          <table v-for="vardiya in vardiyalar">
            <tr>
              <th class="header" style="border: none !important">
                <vs-button class="w-full" @click="vardiyaUretimSec(vardiya)">{{
                  vardiya.KOD + " - " + vardiya.AD
                }}</vs-button>
              </th>
            </tr>
          </table>
        </div>
        <div class="vx-col sm:w-1/3 w-full"></div>
      </div>
    </vs-popup>
    <vs-popup
      class="holamundo"
      title="Operator Seç"
      height="auto"
      :active.sync="popupUretimOperatorSec"
    >
      <div class="text" style="margin: 5% !important">
        <p style="text-align: center !important">
          <b>Operator Seçiniz</b>
        </p>
      </div>

      <div class="vx-row" style="margin: 5% !important">
        <div class="vx-col w-full">
          <vs-select
            autocomplete
            class="selectExample"
            label
            v-model="seciliOperator"
            width="100%"
          >
            <vs-select-item
              :key="index"
              :value="item"
              :text="item.AD"
              v-for="(item, index) in operatorler"
            />
          </vs-select>
        </div>
      </div>
      <div class="vx-row" style="margin: 5% !important">
        <div class="vx-col w-full">
          <vs-button
            class="w-full"
            color="danger"
            type="border"
            @click="uretimOperatorSec()"
            >Seç</vs-button
          >
        </div>
      </div>
    </vs-popup>
    <!-- uretim Bildir -->
    <vs-popup
      class="holamundo"
      title="Uyarı"
      height="auto"
      :active.sync="popupUretimBildir"
    >
      <div class="text" style="margin: 5% !important">
        <p style="text-align: center !important">
          <b>Bilgileri Doldurup Bildirim Yapınız.</b>
        </p>
      </div>
      <div class="vx-row" style="margin: 5% !important">
        <div class="vx-col w-full">
          <span>Üretilen Miktar</span>
          <vs-input
            class="w-full"
            type="number"
            v-model="uretimBildir.uretilenMiktar"
          />
        </div>
      </div>
      <div class="vx-row" style="margin: 5% !important">
        <div class="vx-col lg:w-6/12">
          <span>Fire Miktarı</span>
          <vs-input
            class="w-full"
            type="number"
            v-model="uretimBildir.fireMiktar1"
          />
        </div>
        <div class="vx-col lg:w-6/12">
          <vs-select
            autocomplete
            class="selectExample"
            label="Fire Sebebi"
            v-model="uretimBildir.fireSebep1"
            width="100%"
          >
            <vs-select-item
              :key="index"
              :value="item.KOD"
              :text="item.AD"
              v-for="(item, index) in firesebepler"
            />
          </vs-select>
        </div>
      </div>
      <div class="vx-row" style="margin: 5% !important">
        <div class="vx-col lg:w-6/12">
          <span>Fire Miktarı</span>
          <vs-input
            class="w-full"
            type="number"
            v-model="uretimBildir.fireMiktar2"
          />
        </div>
        <div class="vx-col lg:w-6/12">
          <vs-select
            autocomplete
            class="selectExample"
            label="Fire Sebebi"
            v-model="uretimBildir.fireSebep2"
            width="100%"
          >
            <vs-select-item
              :key="index"
              :value="item.KOD"
              :text="item.AD"
              v-for="(item, index) in firesebepler"
            />
          </vs-select>
        </div>
      </div>
      <div class="vx-row" style="margin: 5% !important">
        <div class="vx-col w-full">
          <vs-button class="w-full" color="danger" @click="uretimBildirimiYap()"
            >Üretim Bildirimi Yap</vs-button
          >
        </div>
      </div>
    </vs-popup>
    <!-- üretim Bitir -->
    <vs-popup
      class="holamundo"
      title="Uyarı"
      height="auto"
      :active.sync="uretimBitirPopup"
    >
      <div class="text" style="margin: 5% !important">
        <p style="text-align: center !important">
          <b>Üretimi Bitirmek İstediğinize Emin Misiniz?</b>
        </p>
      </div>

      <div class="vx-row" style="margin: 5% !important">
        <div class="vx-col sm:w-1/2 w-full">
          <vs-button
            color="success"
            type="border"
            class="w-full"
            @click="uretimBitir()"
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

    <!-- popup area -->
    <vs-popup
      class="holamundo"
      title="Üretim Bildirim Ekranı"
      :active.sync="popupAdd"
    >
    <div class="vx-row" style="margin-top: 10px">
        <div class="vx-col w-full lg:w-4/12">
          <div class="w-full">
          <vs-input
            disabled
            class="w-full"
            v-model="STOK20T.KOD"
            label="Stok Kodu"
          />
        </div>
        </div>
        <div class="vx-col w-full lg:w-8/12">
          <div class="w-full">
          <vs-input
            disabled
            class="w-full"
            v-model="STOK20T.AD"
            label="Stok Adı"
          />
           </div>
        </div>
   
      </div>

      <div class="vx-row" style="margin-top: 10px">
        <div class="vx-col w-full lg:w-3/12">
          <vs-input
            type="number"
            v-model="STOK20T.PAKETMIKTAR"
            label="Paket Miktarı"
          />
        </div>
        <div class="vx-col lg:w-3/12">
          <vs-input
            type="number"
            v-model="STOK20T.PAKETICERIKMIKTAR"
            label="Paket İçerik Miktarı"
          />
        </div>
        <div class="vx-col lg:w-3/12">
          <vs-input
            type="number"
            v-model="toplamMik"
            disabled
            label="Toplam Miktar"
          />
        </div>
        <div class="vx-col lg:w-3/12">
          <vs-input v-model="STOK20T.IUNIT" disabled label="Birim" />
        </div>
      </div>

      <!-- source alanı -->
      <div class="vx-row" style="margin-top: 15px !important">
        <div class="vx-col w-full">
          <DxDataGrid
            :data-source="uretimSource"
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
            <DxExport :enabled="false" :allow-export-selected-data="true" />
            <DxPaging :enabled="false" />
            <DxHeaderFilter :visible="false" />
            <DxFilterRow :visible="false" />
            <DxFilterPanel :visible="false" />
            <DxEditing
              :allow-updating="false"
              :allow-adding="false"
              mode="cell"
              :allow-deleting="false"
              :use-icons="true"
            />
            <DxGroupPanel :visible="true" />
            <DxGrouping :auto-expand-all="false" />

            <DxColumn data-field="ID" caption="ID" :visible="false" />
            <DxColumn
              data-field="BOMREC_KAYNAKCODE"
              caption="Hammadde Kod"
              alignment="left"
            />

            <DxColumn data-field="AD" caption="Hammadde Adı" alignment="left" />
            <DxColumn
              data-field="KAYNAK0"
              caption="Hammadde Miktarı"
              alignment="right"
              :allow-editing="false"
              format="#,##0.000"
            />
            <DxColumn
              data-field="MAMULMIKTAR"
              caption="İhtiyaç Miktarı"
              alignment="right"
              :allow-editing="false"
              format="#,##0.000"
            />
            <DxColumn
              data-field="SF_MIKTAR"
              caption="Stok Miktarı"
              alignment="right"
              :allow-editing="false"
              format="#,##0.0000"
            />
            <DxColumn
              data-field="IUNIT"
              caption="BİRİM"
              alignment="left"
              :allow-editing="false"
            />
          </DxDataGrid>
        </div>
      </div>
      <!-- ekleme alanı  -->
      <div class="vx-row" style="margin-top: 13px">
        <div class="vx-col lg:w-4/12"></div>
        <div class="vx-col lg:w-4/12"></div>
        <div class="vx-col lg:w-4/12">
          <vs-button
            color="success"
            style="margin-bottom: 10px;float right !important"
            icon-pack="feather"
            icon="icon-plus"
            class="lg:w-full"
            @click="kaydet()"
            >Kaydet</vs-button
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
import etiketServisi from "../../etiketServisi.js";

var emitter = require("tiny-emitter/instance");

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
      uretimSource: new DataSource({
        store: new ArrayStore({
          data: null,
          key: "ID",
        }),
      }),
      /* İÇERİSİ DOLDURULACAK MODEL */
      STOK20T: {
        EVRAKNO: "",
        BOMREC_KAYNAKCODE: "",
        AD: "",
        IUNIT: "",
        KAYNAK0: "",
        SF_MIKTAR: "",
        KOD: "",
        PAKETMIKTAR: "",
        PAKETICERIKMIKTAR: "",
        TOPLAMMIKTAR: "",
        MAMULMIKTAR: "",
        JOBNO: "",
        UE_NO:"",
      },
      yetkiBilgisi: "yok",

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
      popupVardiyaUretimSec: false,
      popupOperatorSec: false,
      popupUretimOperatorSec: false,
      ayarKontrolPopup: false,
      uretimBitirPopup: false,
      uretimBaslaSatir: [],
      pageSizes: [50, 100, 200, 500],
      duruslar: [],
      seciliVardiya: "",
      vardiyalar: [],
      firesebepler: [],
      operatorler: [],
      seciliOperator: "",
      seciliSatir: [],
      tezgahGruplari: [],
      tezgahlar: [],
      selectedTezgah: "",
      selectedTezgahGrup: "",
      tabIndex: 0,
      tabActive: true,
      uretimBildir: {
        uretilenMiktar: 0,
        fireMiktar1: 0,
        fireMiktar2: 0,
        firesebep1: null,
        firesebep2: null,
      },
      detayGor: {
        birOncekiOperasyonMiktar: 0,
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
      uretimKontrol: "",
      oncekiOperasyonVar: "yok",
      yetkiModel: true,
      popupAdd: false,
     
    };
  },

  mounted() {
    this.vardiyalariGetir();
    this.duruslariGetir();
    this.tezgahGruplariGetir();
    this.operatorGetir();
    this.fireSebepleriGetir();
    this.bildirimVermeYetkisi();
    this.bildirimYetkisi();
  },
  computed: {
    toplamMik() {
      this.STOK20T.TOPLAMMIKTAR =
        this.STOK20T.PAKETMIKTAR * this.STOK20T.PAKETICERIKMIKTAR;

      if (this.STOK20T.TOPLAMMIKTAR > 0) {
        this.hesapMethod();
      }

      return this.STOK20T.TOPLAMMIKTAR;
    },
  },

  methods: {
    hesapMethod() {
      for (var i = 0; i < this.uretimSource.store()._array.length; i++) {
        var hesap =
          this.STOK20T.TOPLAMMIKTAR *
          this.uretimSource.store()._array[i].KAYNAK0;

        this.uretimSource.store()._array[i].MAMULMIKTAR = hesap.toFixed(2);
      }
      this.uretimSource.reload();
    },
    async satirEkle(data) {
      this.popupAdd = true;
      this.ekranTemizle();
      if (data.ANA_URUN_KODU != "" && data.ANA_URUN_KODU != null) {
        this.evrakYukle(data.ANA_URUN_KODU, "", data.BIRIM, data.ANA_URUN_ACIK,data.JOBNO,data.UE_NO
);
      }

    },
 
    async ekranTemizle() {
      /* POPUP EKRAN TEMİZLEMEK İÇİN */
      this.STOK20T.PAKETMIKTAR = "";
      this.STOK20T.PAKETICERIKMIKTAR = "";
    },
    async kaydet() {
     
      if (this.STOK20T.PAKETMIKTAR == "" || this.STOK20T.PAKETMIKTAR < "0") {
        notify("Paket Miktarı 0 veya Boş Olamaz!", "error", 2222);
        return;
      }
      if (
        this.STOK20T.PAKETICERIKMIKTAR == "" ||
        this.STOK20T.PAKETICERIKMIKTAR < "0"
      ) {
        notify("Paket İçerik Miktarı 0 veya Boş Olamaz!", "error", 2222);
        return;
      }
      var satirdata = this.uretimSource.store()._array;
      for (let i = 0; i < satirdata.length; i++) {
        const satir = satirdata[i];
        if (satir.MAMULMIKTAR == 0 || satir.MAMULMIKTAR < 0) {
          notify("İhtiyaç Miktarı Sıfır Olamaz!", "error", 2000);
          return;
        }

        if (satir.MAMULMIKTAR > satir.SF_MIKTAR) {
          notify(
            "İhtiyaç Miktarı Stok Miktarından Fazla Olamaz!",
            "error",
            2222
          );
          return;
        }
      }

      this.uretimSource = new DataSource({
        store: new ArrayStore({
          data: null,
          key: "ID",
        }),
      });

      const req = [];

      satirdata.forEach((or) => {
        const reqItem = {
          ID: or.ID,
          EVRAKNO: or.EVRAKNO,
          BOMREC_KAYNAKCODE: or.BOMREC_KAYNAKCODE,
          AD:or.AD,
          KAYNAK0: or.KAYNAK0,
          MAMULMIKTAR: or.MAMULMIKTAR,
          SF_MIKTAR: or.SF_MIKTAR,
          IUNIT: or.IUNIT,
        };
        req.push(reqItem);
      });

      var jsonmodel = {
        EVRAKNO: this.STOK20T.EVRAKNO,
        AD: this.STOK20T.AD,
        KOD: this.STOK20T.KOD,
        MPSNO: this.STOK20T.UE_NO,
        PAKETMIKTAR: this.STOK20T.PAKETMIKTAR,
        PAKETICERIKMIKTAR: this.STOK20T.PAKETICERIKMIKTAR,
        TOPLAMMIKTAR: this.toplamMik,
        IUNIT: this.STOK20T.IUNIT,
        data: req,
      };

      var jsonconvert = JSON.stringify(jsonmodel);
      var request = {
        FunctionName: "d7kRun",
        MacroName: "D7KSUP007",
        JsonParams: jsonconvert,
        MacroKey: "MMPS10UretimFisiKesmeOlustur", 
      };

      this.$vs.loading();
      var response0 = await this.$http.post("Com/RunMacroWithAuth", request);
      this.$vs.loading.close();
      var response = JSON.parse(response0.data.data);
      this.$vs.loading.close();
      if (response == null) {
        this.$vs.loading.close();
        this.$vs.dialog({
          color: "danger",
          title: "Hata",
          text: "Evrak İşlenirken Hata Oluştu.!",
          acceptText: "Kapat",
          accept: null,
        });
        return;
      }

      if (response.result == false) {
        this.$vs.loading.close();
        this.$vs.dialog({
          color: "danger",
          title: "Hata",
          text: response.message,
          acceptText: "Kapat",
          accept: null,
        });
      } else {
        this.$vs.loading.close();
        this.$vs.dialog({
          color: "success",
          title: "Başarılı",
          text: "İşlem Başarılı Bir Şekilde Gerçekleştirildi",
          acceptText: "Kapat",
          accept: null,
        });
        this.popupAdd = false;

        this.evrakAuto(response.data);
      }
    },
    async evrakAuto(evrakno) {
      if (evrakno != "") {
        etiketServisi.evrakSec(
          evrakno,
          "GetStok20E",
          "GetStok20T",
          "",
          "GetStok20T",
          "aktif"
        );
        emitter.emit("EvrakGoruntuleAc", evrakno.trim());
      } else {
        notify("Evrak Boş Olamaz..!", "error", 2500);
        return;
      }
    },
    async bildirimYetkisi() {
      var userData = JSON.parse(localStorage.getItem("UserData"));
      var customerIdCode = userData.companies[0].customerId;

      this.$http
        .get("v1/User/GetComponentSettings?Id=" + customerIdCode)
        .then(cevapYetkisi => {
          var yetkiKontrol = cevapYetkisi.data.data;
          var yetkili = yetkiKontrol.filter(x => x.key == "UretimFisiKesmeButonuAktif");
          if(yetkili.length>0){
            this.yetkiBilgisi = "var";
          } else {
            this.yetkiBilgisi = "yok";
          }

            
        });

      return;
    },
    async evrakYukle(KOD, islem, IUNIT, AD,JOBNO,UE_NO
) {
      this.STOK20T.KOD = KOD;
      this.STOK20T.JOBNO = JOBNO;
      this.STOK20T.UE_NO = UE_NO;
     
      this.uretimSource = new DataSource({
        store: new ArrayStore({
          data: null,
          key: "ID",
        }),
      });
      if (islem == "") {
        this.STOK20T.KOD = ("          " + KOD).substr(-10);
      }
      if (this.STOK20T.KOD != "") {
        this.STOK20T.IUNIT = IUNIT;
        this.STOK20T.AD = AD;
        this.STOK20T.JOBNO = JOBNO;
        this.$vs.loading();
        this.kriterler1 = {
          metin1: this.STOK20T.UE_NO, 
          metin2: this.STOK20T.JOBNO, 
          queryKey: "MMPS10TGetir", /* CalismaBildirimiUretimBildirimiGetir  */
        };

        await this.$http
          .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
          .then(async (response) => {
            if (response.status == 200) {
              this.$vs.notify({
                color: "success",
                title: "Başarılı",
                text: "İşlem Başarılı",
              });

              var satirlar = JSON.parse(response.data.data.dataJson);

              satirlar.forEach((or) => {
                this.uretimSource
                  .store()
                  .insert(or)
                  .then(() => this.uretimSource.reload());
              });

              this.$vs.loading.close();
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
      }
    },

    async uretimBitir() {
      this.$vs.loading();
      var jsonmodel = {
        EVRAKNO: this.seciliSatir.SATIRID,
        STATU: "",
        DURSEBEPKOD: "",
        VARDIYA_STATU: "",
        VARDIYA: "",
        OPERATOR: "",
        BITTIMI: "E",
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
            if (response.data.succeeded == false) {
              this.$vs.dialog({
                color: "danger",
                title: "Hata",
                text: response.data.message,
                acceptText: "Kapat",
                accept: null,
              });
              this.$vs.loading.close();
              return;
            }
            this.closePopup();
            this.tabIndex = 0;
            this.tabback();
            this.dataSource = new DataSource({
              store: new ArrayStore({
                data: null,
              }),
            });
            this.$vs.loading.close();
          });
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
    async uretimBildirimiYap() {
      if (this.yetkiModel == true) {
        if (this.oncekiOperasyonVar == "var") {
          var kontrol =
            this.detayGor.birOncekiOperasyonMiktar -
            this.seciliSatir.URETIM_MIKTARI;
          var kalan = kontrol - this.uretimBildir.uretilenMiktar;

          if (kalan < 0) {
            notify(
              "Bir Önceki Operasyon Miktarından Fazla Üretim Bildirimi Yapamazsınız. " +
                kontrol +
                " Miktar Kadar bildirim yapabilirsiniz",
              "error",
              3000
            );
            return;
          }
        }
      }

      if (this.uretimBildir.fireMiktar1 > 0) {
        if (this.uretimBildir.fireSebep1 == null) {
          notify("Lütfen Fire Sebebi Seçiniz !", "error", 1200);
          return;
        }
      }
      if (this.uretimBildir.fireMiktar2 > 0) {
        if (this.uretimBildir.fireSebep2 == null) {
          notify("Lütfen Fire Sebebi Seçiniz !", "error", 1200);
          return;
        }
      }

      this.popupUretimBildir = false;
      //
      this.$vs.loading();
      var jsonmodel = {
        EVRAKNO: this.seciliSatir.SATIRID,
        uretilenMiktar:
          this.uretimBildir.uretilenMiktar == ""
            ? 0
            : this.uretimBildir.uretilenMiktar,

        fireMiktar1:
          this.uretimBildir.fireMiktar1 == ""
            ? 0
            : this.uretimBildir.fireMiktar1,
        fireMiktar2:
          this.uretimBildir.fireMiktar2 == ""
            ? 0
            : this.uretimBildir.fireMiktar2,
        fireSebep1:
          this.uretimBildir.fireSebep1 == null
            ? ""
            : this.uretimBildir.fireSebep1,
        fireSebep2:
          this.uretimBildir.fireSebep2 == null
            ? ""
            : this.uretimBildir.fireSebep2,
      };
      var jsonconvert = JSON.stringify(jsonmodel);

      this.$vs.loading.close();

      var request = {
        FunctionName: "CalismaBildirimUretimFireBildir",
        MacroName: "D7KSUP010",
        JsonParams: jsonconvert,
      };
      await this.$http
        .post("Com/MacroRunnerWithAuth", request)
        .then(async (response0) => {
          var response = JSON.parse(response0.data.data);
          if (response.result == true) {
            this.$vs.loading.close();
            this.detayGor.uretilenMiktar = "";
            this.detayGor.uretilenMiktar =
              Number(this.seciliSatir.URETIM_MIKTARI) +
              Number(this.uretimBildir.uretilenMiktar) +
              " " +
              this.seciliSatir.BIRIM;
            this.seciliSatir.URETIM_MIKTARI =
              Number(this.seciliSatir.URETIM_MIKTARI) +
              Number(this.uretimBildir.uretilenMiktar);

            notify("Bildirim Başarıyla Tamamlandı", "success", 2000);
          } else {
            this.$vs.loading.close();
            this.$vs.dialog({
              color: "danger",
              title: "Hata",
              text: response.message,
              acceptText: "Kapat",
              accept: null,
            });
          }
        })
        .catch((error) => {
          this.$vs.loading.close();
          notify(
            "İşlem Hatalı Lütfen Tekrar Deneyiniz !" + error.message,
            "error",
            2000
          );
        });
    },
    tabnext() {
      if (this.seciliSatir.length == 0) {
        notify("Önce İş Emri Seçiniz", "error", 1500);
        return;
      }
    },
    tabback() {
      this.seciliSatir = [];
      this.uretimBildir.uretilenMik = 0;
      this.uretimBildir.fireMik = 0;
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
            // evrakNo, evrakSorgu, satirSorgu, evrakEtiket, satirEtiket, kontrol
            // ilk Sıra Evrak No, İkinci EvrakSorgusu, 3. Satırlar Sorgusu, 4.Evrak Etiket,5.Satır Etiket, 6. auto (aktif/pasif)
            etiketServisi.evrakSec(
              "",
              "GetStok20E",
              "GetStok20T",
              "",
              "GetStok20T",
              "pasif"
            );
          }
        });
    },
    async detayGit(data) {
      this.seciliSatir = [];
      this.seciliSatir = data.data;
      await this.detayGorDoldur();
      if (this.yetkiModel == true) {
        await this.birOncekiOperasyon();
      }
      if (this.tabIndex == 0) {
        this.tabIndex = 1;
      }
    },
    async birOncekiOperasyon() {
      var kriterler1 = {
        metin1: this.seciliSatir.UE_NO,
        metin2: this.seciliSatir.SRNUM,
        queryKey: "CalismaBildirimOncekiUretimMiktari",
      };
      await this.$http
        .post("v1/Dynamic/GetQueryReplaceData", kriterler1)
        .then((response) => {
          this.$vs.loading.close();
          if (response.status == 200) {
            this.$vs.notify({
              title: "Başarılı",
              text: "İşlem Başarılı.",
              color: "success",
              position: "top-center",
            });
            var satir = JSON.parse(response.data.data.dataJson);
            this.oncekiOperasyonVar = "yok";
            if (satir.length > 0) {
              this.detayGor.birOncekiOperasyonMiktar =
                satir[0].ONCEKI_URETIM_MIKTARI;
              this.oncekiOperasyonVar = "var";
            }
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
    async detayGorDoldur() {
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
      this.seciliSatir.VARDIYA = vardiya.KOD;

      this.popupVardiyaSec = false;

      this.ayarDurusEdit({
        statu: this.seciliSatir.STATU,
        duruskod: this.seciliSatir.DURSEBEPKOD,
        vardiyaStatu: "BASLADI",
        durusad: this.seciliSatir.DURSEBEPAD,
      });
    },
    async vardiyaBaslat() {
      if (this.seciliOperator == "" || this.seciliOperator == null) {
        notify("Lütfen Operator Seçiniz!", "error", 2000);
        return;
      }
      this.popupOperatorSec = false;
      this.popupVardiyaBasla = false;
      this.popupVardiyaSec = true;
    },
    async vardiyaOperator() {
      this.seciliOperator = null;
      this.popupVardiyaBasla = false;
      this.popupOperatorSec = true;
    },
    async ayarDurusEdit(data) {
      this.$vs.loading();
      var jsonmodel = {
        EVRAKNO: this.seciliSatir.SATIRID,
        STATU: data.statu,
        DURSEBEPKOD: data.duruskod,
        VARDIYA_STATU: data.vardiyaStatu,
        VARDIYA: this.seciliSatir.VARDIYA,
        OPERATOR: this.seciliOperator,
        BITTIMI: "",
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
            if (response.data.succeeded == false) {
              this.$vs.dialog({
                color: "danger",
                title: "Hata",
                text: response.data.message,
                acceptText: "Kapat",
                accept: null,
              });
              this.$vs.loading.close();
              return;
            }
            var cevap = JSON.parse(response.data.data);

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
                a.DURSEBEPAD = data.durusad;
                this.seciliSatir.DURSEBEPKOD = data.duruskod;
                this.seciliSatir.DURSEBEPAD = data.durusad;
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
    async uretimAyarKontrol(data) {
      this.uretimKontrol = data;
      this.ayarKontrolPopup = false;
      this.popupVardiyaUretimSec = true;
    },
    async uretimOperatorSec() {
      if (this.seciliOperator == "" || this.seciliOperator == null) {
        notify("Lütfen Operator Seçiniz!", "error", 2000);
        return;
      }
      this.popupUretimOperatorSec = false;
      this.ayarKontrolPopup = true;
    },
    async uretimOperatorBasla(data) {
      this.seciliOperator = null;
      this.popupUretimOperatorSec = true;
      this.uretimBaslaSatir = data.data;
    },
    async vardiyaUretimSec(vardiya) {
      this.seciliSatir = [];
      this.uretimBaslaSatir.VARDIYA = vardiya.KOD;

      this.seciliSatir = this.uretimBaslaSatir;
      this.seciliSatir.OPERATOR = this.seciliOperator.AD;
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
        STATU: this.uretimKontrol,
        VARDIYA: this.seciliSatir.VARDIYA,
        OPERATORKOD: this.seciliOperator.KOD,
        OPERATOR: this.seciliOperator.AD,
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
        await this.$http
          .post("Com/MacroRunnerWithAuth", request)
          .then((response) => {
            if (response.data.succeeded == false) {
              this.$vs.dialog({
                color: "danger",
                title: "Hata",
                text: response.data.message,
                acceptText: "Kapat",
                accept: null,
              });
              this.$vs.loading.close();
              return;
            }
            var response = JSON.parse(response.data.data);

            this.dataSource.store()._array.forEach((a) => {
              if (a.ISEMRI_NO == this.seciliSatir.ISEMRI_NO) {
                a.SATIRID = response.data;
                a.STATU = "U";
                this.seciliSatir.STATU = this.uretimKontrol;
                this.seciliSatir.VARDIYA_STATU = "";
                this.seciliSatir.SATIRID = response.data;
                a.BASLANGICTARIH = moment(new Date()).format(
                  "DD/MM/YYYY - HH:mm:ss"
                );
              }
            });
            this.$vs.loading.close();
            if (this.tabIndex == 0) {
              if (this.yetkiModel == true) {
                this.birOncekiOperasyon();
              }
              this.tabIndex = 1;
              this.$vs.loading.close();
            }
            this.closePopup();
          });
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
      this.popupVardiyaUretimSec = false;
      this.uretimBitirPopup = false;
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
    async fireSebepleriGetir() {
      this.kriterler1 = {
        queryKey: "CalismaBildirimFireSebepleri",
      };
      var response = await this.$http.post(
        "v1/Dynamic/GetQueryReplaceData",
        this.kriterler1
      );
      this.firesebepler = JSON.parse(response.data.data.dataJson);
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
    },
    async operatorGetir() {
      this.kriterler1 = {
        queryKey: "CalismaBildirimOperatorGetir",
      };
      var response = await this.$http.post(
        "v1/Dynamic/GetQueryReplaceData",
        this.kriterler1
      );
      this.operatorler = JSON.parse(response.data.data.dataJson);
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
    async tezgahlariGetir(selectedTezgahGrup) {
      this.selectedTezgah = null;
      this.kriterler1 = {
        queryKey: "CalismaBildirimTezgahlariGetir",
        metin1: selectedTezgahGrup,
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
    async bildirimVermeYetkisi() {
      var userData = JSON.parse(localStorage.getItem("UserData"));
      var customerIdCode = userData.companies[0].customerId;
      this.$http
        .get("v1/User/GetComponentSettings?Id=" + customerIdCode)
        .then((cevapYetkisi) => {
          var yetkiKontrol = cevapYetkisi.data.data;
          yetkiKontrol.forEach((or) => {
            if (or.key == "OncekiBildirimlerKontrolEdilecekmi") {
              if (or.value == "Hayır") {
                this.yetkiModel = false;
              }
            }
          });
        });

      return;
    },
  },
};
</script>
<style>
.flex-tab-row ul {
  position: relative;
}
.flex-tab-row ul li:first-child {
  float: left;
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
