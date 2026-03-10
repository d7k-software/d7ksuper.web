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
                @input="listele('BARKOD')"
                icon-no-border
                class="w-full"
              />
            </vx-input-group>
          </div>
          <div class="vx-col w-full lg:w-3/12 mt-3">
            <vs-button
            v-if="listeleButonlariGizliDegil"
              class="mt-5"
              color="success"
              @click="listele('ACIKISLER')"
              >Açık Olan İşleri Listele</vs-button
            >
          </div>
          <div class="vx-col w-full lg:w-3/12"></div>
          <div class="vx-col w-full lg:w-3/12">
            <vs-button
            v-if="listeleButonlariGizliDegil"
              class="mt-6"
              color="warning"
              @click="listele('TUMISLER')"
              style="float: right"
              >Tüm İşleri Listele</vs-button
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
              <DxFilterPanel :visible="true" />
              <DxFilterBuilderPopup :position="filterBuilderPopupPosition" />
              <DxHeaderFilter :visible="true" />
              <DxExport :enabled="true" :allow-export-selected-data="true" />
              <DxColumnFixing :enabled="true" />
              <DxColumn
                data-field="ID"
                caption="ID"
                :visible="false"
                sort-order="desc"
              />

              <DxColumn data-field="ISEMRI_NO" caption="Üretim Emri" />
              <DxColumn data-field="SIPARIS_NO" caption="Sİpariş No" />
              <DxColumn data-field="ANA_URUN_KODU" caption="Kod" />
              <DxColumn data-field="ANA_URUN_ACIK" caption="Ad" />
              <DxColumn data-field="IS_ISTASYONU" caption="İş İstasyonu" />
              <DxColumn data-field="OPERASYON" caption="Operasyon No" />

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
                data-field="PERSONELSAYISI"
                caption="Çalışan Personel Sayısı"
                :width="120"
                data-type="number"
              />
              <DxColumn
                :width="90"
                data-field="UE_TARIH"
                :visible="true"
                caption="UE Tarih"
                :allow-editing="false"
                data-type="date"
              ></DxColumn>
              <DxColumn
                data-field="STATU"
                caption="Durum"
                :width="160"
                cell-template="statuTemplate"
              />
              <template #statuTemplate="{ data }">
                <div class="flex flex-wrap">
                  <div
                    v-if="
                      data.data.LINESTATUS == 2 ||
                      data.data.LINESTATUS == 1 ||
                      data.data.LINESTATUS == 0
                    "
                  >
                    <vs-chip
                      transparent
                      color="success"
                      v-if="
                        data.data.STATU == 'U' && data.data.VARDIYA_STATU == ''
                      "
                      >Üretim Başladı</vs-chip
                    >
                    <vs-chip
                      transparent
                      color="danger"
                      v-if="
                        data.data.STATU == 'D' && data.data.VARDIYA_STATU == ''
                      "
                      >Duraklamada</vs-chip
                    >
                    <vs-chip
                      transparent
                      color="warning"
                      v-if="
                        data.data.STATU == 'A' && data.data.VARDIYA_STATU == ''
                      "
                      >Hazırlık Yapılıyor</vs-chip
                    >

                    <vs-chip
                      transparent
                      color="danger"
                      v-if="data.data.VARDIYA_STATU == 'BITTI'"
                      >Vardiya Başlatılmayı Bekliyor</vs-chip
                    >
                  </div>
                  <div v-if="data.data.LINESTATUS == 3">
                    <vs-chip transparent color="#303030"
                      >Üretim Tamamlandı</vs-chip
                    >
                  </div>
                  <div v-if="data.data.LINESTATUS == 4">
                    <vs-chip transparent color="#303030">Kapandı</vs-chip>
                  </div>
                  <div v-if="data.data.STATU == 'B'">
                    <vs-chip transparent color="#2DABFF"
                      >Üretime Ara Verildi</vs-chip
                    >
                  </div>
                </div>
              </template>

              <DxColumn
                caption="İşlem"
                :width="155"
                alignment="right"
                :fixed="true"
                fixedPosition="right"
                cell-template="settingTemplate"
              />
              <template #settingTemplate="{ data }">
                <div class="vx-row" style="margin-top: 10px">
                  <div
                    class="vx-col w-full"
                    v-if="
                      data.data.LINESTATUS == 2 ||
                      data.data.LINESTATUS == 1 ||
                      data.data.LINESTATUS == 0
                    "
                  >
                    <vs-button
                      style="width: 90px"
                      color="#007AAE"
                      size="small"
                      @click="detayGit(data)"
                      v-if="data.data.SATIRID != null"
                      >Detay</vs-button
                    >
                    <vs-button
                      color="#138535"
                      v-if="data.data.SATIRID == null"
                      size="small"
                      style="width: 90px"
                      @click="calisanSec(data.data)"
                      >Üretim Başlat</vs-button
                    >
                    <vs-button
                      color="danger"
                      style="
                        margin-left: 10px;
                        padding: 0.15rem 2rem !important;
                        padding-left: 0px !important;
                        width: 40px;
                      "
                      @click="koliYazdir(data)"
                    >
                      <vx-tooltip
                        text="Koli Yazdır"
                        style="text-align: center; margin: auto"
                      >
                        <vs-avatar
                          style="height: 100%"
                          icon-pack="feather"
                          icon="icon-printer"
                        />
                      </vx-tooltip>
                    </vs-button>
                  </div>
                  <div class="vx-col w-full" v-if="data.data.LINESTATUS == 4">
                    <vs-button
                      style="width: 90px"
                      color="#007AAE"
                      size="small"
                      @click="detayGit(data)"
                      v-if="data.data.SATIRID != null"
                      >Detay</vs-button
                    >

                    <vs-button
                      color="danger"
                      style="
                        margin-left: 10px;
                        padding: 0.15rem 2rem !important;
                        padding-left: 0px !important;
                        width: 40px;
                      "
                      @click="koliYazdir(data)"
                    >
                      <vx-tooltip
                        text="Koli Yazdır"
                        style="text-align: center; margin: auto"
                      >
                        <vs-avatar
                          style="height: 100%"
                          icon-pack="feather"
                          icon="icon-printer"
                        />
                      </vx-tooltip>
                    </vs-button>
                  </div>
                  <div class="vx-col w-full" v-if="data.data.LINESTATUS == 3">
                    <vs-button
                      style="width: 90px"
                      color="#007AAE"
                      size="small"
                      v-if="data.data.SATIRID != null"
                      @click="detayGit(data)"
                      >Detay</vs-button
                    >

                    <!-- v-if="data.data.SATIRID != null" -->
                    <vs-button
                      color="danger"
                      style="
                        margin-left: 10px;
                        padding: 0.15rem 2rem !important;
                        padding-left: 0px !important;
                        width: 40px;
                      "
                      @click="koliYazdir(data)"
                    >
                      <vx-tooltip
                        text="Koli Yazdır"
                        style="text-align: center; margin: auto"
                      >
                        <vs-avatar
                          style="height: 100%"
                          icon-pack="feather"
                          icon="icon-printer"
                        />
                      </vx-tooltip>
                    </vs-button>
                  </div>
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
      <!-- Operasyon Hareketleri Tabı -->
      <b-tab
        title="Operasyon"
        @click="tabnext()"
        :disabled="tabActive"
        title-item-class="mytab"
      >
        <div class="vx-row" style="margin-top: 10px">
          <div class="vx-col w-full"></div>
        </div>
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
                  <div class="vx-col w-full lg:w-2/12">
                    <vs-button
                      icon-pack="feather"
                      icon="icon-refresh-ccw"
                      color="black"
                      class="w-full"
                      @click="operasyonYenile()"
                      >Yenile</vs-button
                    >
                  </div>
                  <div class="vx-col w-full lg:w-4/12"></div>
                  <div
                    class="vx-col w-full lg:w-6/12"
                    style="text-align: center !important"
                  >
                    <h2 v-if="seciliSatir.VARDIYA_STATU == ''">
                      <b>{{ getAktifDurum(seciliSatir["STATU"]) }}</b>
                      <b
                        v-if="
                          seciliSatir.STATU == 'D' || seciliSatir.STATU == 'B'
                        "
                        >- {{ seciliSatir.DURSEBEPAD }}</b
                      >
                    </h2>
                    <h2 v-if="seciliSatir.VARDIYA_STATU == 'BITTI'">
                      Vardiya Başlatılmayı Bekliyor
                    </h2>
                  </div>
                </div>
                <div class="vx-row" style="margin-top: 10px">
                  <div class="vx-col sm:w-2/12" style="margin-top: 7px">
                    <span>KAZAN Sayısı</span>
                  </div>
                  <div class="vx-col sm:w-2/12">
                    <vs-input class="w-full" disabled v-model="kazanSayisi" />
                  </div>
                  <div class="vx-col sm:w-2/12">
                    <!-- <vs-button
                      color="danger"
                      class="w-full"
                      @click="kazanGuncelle()"
                      >Güncelle</vs-button
                    > -->
                  </div>
                  <div class="vx-col sm:w-1/12"></div>
                  <div class="vx-col sm:w-4/12"></div>
                  <div class="vx-col sm:w-1/12"></div>
                </div>
                <div class="vx-row" style="margin-top: 10px">
                  <div class="vx-col sm:w-2/12" style="margin-top: 7px">
                    <span>İş İstasyonu</span>
                  </div>
                  <div class="vx-col sm:w-2/12">
                    <vs-input
                      class="w-full"
                      placeholder="Bant / Tezgah"
                      disabled
                      v-model="detayGor.istasyonKod"
                    />
                  </div>
                  <div class="vx-col sm:w-4/12">
                    <vs-input
                      class="w-full"
                      placeholder="Bant / Tezgah"
                      disabled
                      v-model="detayGor.istasyonAd"
                    />
                  </div>

                  <div class="vx-col sm:w-4/12"></div>
                </div>
                <div class="vx-row" style="margin-top: 10px">
                  <div class="vx-col w-full sm:w-2/12" style="margin-top: 7px">
                    <span>Üretim/İş Emri</span>
                  </div>
                  <div class="vx-col sm:w-2/12">
                    <vs-input
                      class="w-full"
                      placeholder="Operasyon"
                      disabled
                      text-color="red"
                      v-model="seciliSatir.OPERASYON"
                    />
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

                  <div class="vx-col sm:w-4/12"></div>
                </div>

                <div class="vx-row" style="margin-top: 10px">
                  <div class="vx-col sm:w-2/12" style="margin-top: 7px">
                    <span>Vardiya</span>
                  </div>
                  <div class="vx-col sm:w-6/12">
                    <vs-input
                      class="w-full"
                      placeholder="Vardiya"
                      disabled
                      v-model="detayGor.vardiya"
                    />
                  </div>

                  <div class="vx-col sm:w-4/12"></div>
                </div>
                <div class="vx-row" style="margin-top: 12px">
                  <div class="vx-col sm:w-2/12" style="margin-top: 7px">
                    <span>KOD</span>
                  </div>
                  <div class="vx-col sm:w-6/12">
                    <vs-input
                      class="w-full"
                      placeholder="KOD"
                      disabled
                      v-model="detayGor.urunKod"
                    />
                  </div>
                  <div class="vx-col sm:w-4/12" style="margin-top: 7px"></div>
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
                    <span>İş Emri Miktarı</span>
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
                    <span>Yüklü Hammadde</span>
                    <vs-input
                      class="w-full"
                      placeholder="Yüklü Hammadde"
                      :value="detayGor.yukluHammadde"
                      disabled
                    />
                  </div>
                </div>
              </div>
              <div class="vx-col w-full lg:w-5/12">
                <div class="vx-row mt-5">
                  <div class="vx-col w-full sm:w-6/12">
                    <!-- <vs-button
                          size="large"
                          color="warning"
                          class="w-full"
                          v-if="seciliSatir.STATU != 'A'"
                          :disabled="
                        seciliSatir.STATU === 'D' ||
                        seciliSatir.VARDIYA_STATU == 'BITTI'
                      "
                          @click="
                        () => {
                          popupAyar = true;
                        }
                      "
                        >Hazırlık Başlat</vs-button>-->
                    <!-- <vs-button
                          color="warning"
                          size="large"
                          class="w-full"
                          v-if="seciliSatir.STATU === 'A'"
                          :disabled="seciliSatir.VARDIYA_STATU == 'BITTI'"
                          @click="
                            () => {
                              popupAyarBitir = true;
                            }
                          "
                          >Hazırlık Bitir</vs-button
                        > -->
                  </div>
                  <div
                    class="vx-col w-full sm:w-6/12"
                    v-if="
                      seciliSatir.LINESTATUS != 3 && seciliSatir.STATU != 'B'
                    "
                  >
                    <vs-button
                      color="danger"
                      class="w-full"
                      size="large"
                      v-if="seciliSatir.STATU != 'D'"
                      :disabled="
                        durusButonLoading ||
                        seciliSatir.VARDIYA_STATU == 'BITTI'
                      "
                      @click="durusbaslat()"
                    >
                      <template v-if="durusButonLoading">
                        <vs-spinner />
                        Yükleniyor...
                      </template>
                      <template v-else> Duruş Başlat </template>
                    </vs-button>
                    <vs-button
                      color="danger"
                      size="large"
                      class="w-full"
                      :disabled="
                        durusButonLoading ||
                        seciliSatir.VARDIYA_STATU == 'BITTI'
                      "
                      v-if="seciliSatir.STATU === 'D'"
                      @click="durusBitir()"
                    >
                      <template v-if="durusButonLoading">
                        <vs-spinner />
                        Yükleniyor...
                      </template>
                      <template v-else> Duruş Bitir </template>
                    </vs-button>
                  </div>
                </div>
                <vs-divider />
                <div class="vx-row mt-5">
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

                <vs-divider />
                <div
                  class="vx-row mt-5"
                  v-if="seciliSatir.LINESTATUS != 3 && seciliSatir.STATU != 'B'"
                >
                  <div class="vx-col w-full" v-if="seciliSatir.LINESTATUS != 4">
                    <div class="vx-row mt-5">
                      <div
                        class="vx-col w-full sm:w-6/12"
                        v-if="
                          seciliSatir.LINESTATUS == 0 ||
                          seciliSatir.LINESTATUS == 1 ||
                          seciliSatir.LINESTATUS == 2
                        "
                      >
                        <vs-button
                          color="success"
                          size="large"
                          class="w-full"
                          v-if="seciliSatir.STATU != null"
                          :disabled="
                            seciliSatir.STATU != 'U' ||
                            seciliSatir.VARDIYA_STATU == 'BITTI' ||
                            butonyetkiBilgisi == 'yok'
                          "
                          @click="iskartaKodlarıGetir()"
                          >Üretim Bildir</vs-button
                        >
                      </div>
                      <div class="vx-col w-full sm:w-6/12">
                        <vs-button
                          color="#007AAE"
                          size="large"
                          class="w-full"
                          @click="vardiyaBaslatYeniden()"
                          v-if="
                            seciliSatir.VARDIYA_STATU == 'BITTI' ||
                            seciliSatir.VARDIYA_STATU == null
                          "
                          >Vardiya Başlat</vs-button
                        >
                        <vs-button
                          color="#54C1F0"
                          size="large"
                          class="w-full"
                          @click="vardiyaBitirKontrol()"
                          :disabled="vardiyaButonLoading"
                          v-if="seciliSatir.VARDIYA_STATU == ''"
                        >
                          <template v-if="vardiyaButonLoading">
                            <vs-spinner />
                            Yükleniyor...
                          </template>
                          <template v-else> Vardiya Bitir </template>
                        </vs-button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div class="vx-row mt-5">
              <div class="vx-col sm:w-4/12 w-full">
                <label>
                  <h3>Üretim İçin Gerekli Hammadde ve Yardımcı Malzemeler</h3>
                </label>
              </div>
              <!-- LINESTATUS 4 Kapandı 3 Tamamlandı -->
              <div
                class="vx-col sm:w-2/12 w-full"
                v-if="
                  seciliSatir.LINESTATUS == 0 ||
                  seciliSatir.LINESTATUS == 1 ||
                  seciliSatir.LINESTATUS == 2 ||
                  seciliSatir.LINESTATUS == 3
                "
              >
                <vs-button @click="fireDetayGir()">Fire Bildirimi</vs-button>
              </div>
              <div class="vx-col sm:w-1/12 w-full"></div>
              <!-- Alan 1 -->
              <div
                class="vx-col sm:w-2/12 w-full"
                v-if="
                  seciliSatir.LINESTATUS == 0 ||
                  seciliSatir.LINESTATUS == 1 ||
                  seciliSatir.LINESTATUS == 2
                "
              ></div>
              <div
                class="vx-col sm:w-3/12 w-full"
                v-if="
                  seciliSatir.LINESTATUS == 0 ||
                  seciliSatir.LINESTATUS == 1 ||
                  seciliSatir.LINESTATUS == 2 ||
                  seciliSatir.LINESTATUS == 3
                "
              >
                <vs-button
                  @click="uretimTamamlandiKontrol()"
                  color="#304040"
                  size="large"
                  class="w-full"
                  style="float: right"
                  >Üretim Tamamlandı / Bitti
                </vs-button>
              </div>
            </div>

            <div class="vx-row" style="margin-top: 15px">
              <div class="vx-col sm:w-4/12 w-full">
                <label>
                  <h5>Barkod</h5>
                </label>
                <vs-input
                  placeholder="Barkod Okut"
                  v-model="stokKontrol"
                  @input="stokKontrolEt()"
                  icon-no-border
                  class="w-full"
                />
              </div>
              <div class="vx-col sm:w-6/12 w-full"></div>
              <div class="vx-col sm:w-2/12 w-full mt-6">
                <vs-button
                  v-if="topluStokIndirmeYetkisi == 'var'"
                  @click="topluStokGetir()"
                  color="danger"
                  class="w-full mt-4"
                  style="float: right"
                  >Toplu Stok İndir
                </vs-button>
              </div>
            </div>
            <div class="vx-row" style="margin-top: 15px">
              <div class="vx-col w-full">
                <DxDataGrid
                  :data-source="operasyondataSource"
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
                  height="450px"
                  style="margin-top: 10px"
                >
                  <DxEditing
                    :allow-updating="false"
                    :allow-adding="false"
                    :allow-deleting="false"
                    mode="popup"
                  ></DxEditing>
                  <DxFilterRow :visible="false" />
                  <DxFilterPanel :visible="false" />
                  <DxFilterBuilderPopup
                    :position="filterBuilderPopupPosition"
                  />

                  <DxColumnFixing :enabled="true" />

                  <DxColumn
                    data-field="KOD"
                    caption="Stok Kodu"
                    sort-order="desc"
                  />
                  <DxColumn data-field="AD" caption="Stok Adı" />
                  <DxColumn
                    data-field="IHTIYAC_MIKTAR"
                    caption="İhtiyaç Miktarı"
                    :width="180"
                    format="#,##0.###"
                    data-type="number"
                  />
                  <DxColumn
                    data-field="STOKMIKTARBIRIM"
                    caption="Birim"
                    :width="120"
                  />
                  <DxColumn
                    data-field="STOK_MIKTAR"
                    caption="Stok Miktar"
                    :width="180"
                    format="#,##0.###"
                    data-type="number"
                  />
                  <DxColumn data-field="BIRIM" caption="Birim" :width="120" />

                  <DxColumn
                    data-field="URETEBILECEKMIKTAR"
                    caption="Üretilebilecek Miktar"
                    :width="180"
                    format="#,##0"
                    data-type="number"
                  />
                  <DxColumn
                    data-field="URETEBILECEKBIRIM"
                    caption="Birim"
                    :width="120"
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
                  <DxColumn
                    caption="İşlem"
                    :width="180"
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
                      <div class="vx-col w-full lg:w-4/12">
                        <vs-button
                          color="danger"
                          style="
                            margin-left: 10px;
                            padding: 0.2rem 1.7rem !important;
                            padding-left: 0px !important;
                            width: 40px;
                          "
                          @click="
                            () => {
                              tuketimDegisecekDataGetir(data);
                            }
                          "
                        >
                          <vx-tooltip
                            text="Değiştir"
                            style="text-align: center; margin: auto"
                          >
                            <vs-avatar
                              style="height: 100%"
                              icon-pack="feather"
                              icon="icon-copy"
                            />
                          </vx-tooltip>
                        </vs-button>
                      </div>
                      <div class="vx-col w-full lg:w-4/12">
                        <vs-button
                          v-if="stokYukleme == 'var'"
                          color="success"
                          style="
                            margin-left: 2px;
                            padding: 0.2rem 1.7rem !important;
                            padding-left: 0px !important;
                            width: 40px;
                          "
                          @click="stokYukle(data.data)"
                        >
                          <vx-tooltip
                            text="Stok Yükle"
                            style="text-align: center; margin: auto"
                          >
                            <vs-avatar
                              style="height: 100%"
                              icon-pack="feather"
                              icon="icon-arrow-up"
                            />
                          </vx-tooltip>
                        </vs-button>
                      </div>
                      <div class="vx-col w-full lg:w-4/12">
                        <vs-button
                          v-if="stokIndırme == 'var'"
                          color="warning"
                          style="
                            margin-left: -10px;
                            padding: 0.2rem 1.7rem !important;
                            padding-left: 0px !important;
                            width: 40px;
                          "
                          @click="stokindir(data.data)"
                        >
                          <vx-tooltip
                            text="Stok İndir"
                            style="text-align: center; margin: auto"
                          >
                            <vs-avatar
                              style="height: 100%"
                              icon-pack="feather"
                              icon="icon-arrow-down"
                            />
                          </vx-tooltip>
                        </vs-button>
                      </div>
                    </div>
                  </template>
                </DxDataGrid>
              </div>
            </div>
          </div>
        </div>
      </b-tab>
      <!-- operasyon Kayıtları Tabı -->
      <b-tab
        title="Operasyon Kayıtları"
        title-item-class="mytab"
        :disabled="tabActive"
      >
        <div class="vx-row" style="margin-top: 15px">
          <div class="vx-col w-full"></div>
        </div>
      </b-tab>
      <!-- Üretim Kayıtları Etiket Kısmı -->
      <b-tab
        title="Üretim Kayıtları"
        title-item-class="mytab"
        :disabled="yazdirtab"
        @click="urtKayitlariClick()"
      >
        <div class="vx-row mt-2">
          <div class="vx-col w-full lg:w-11/12"></div>
          <div class="vx-col w-full lg:w-1/12">
            <vs-button @click="etiketlistele()" class="w-full">
              LİSTELE
            </vs-button>
          </div>
        </div>
        <div class="vx-row mt-3">
          <div class="vx-col w-full">
            <DxDataGrid
              :data-source="dataSourceEtiket"
              height="60vh"
              :word-wrap-enabled="true"
              :show-borders="true"
              :show-row-lines="true"
              :row-alternation-enabled="true"
              :allow-column-reordering="true"
              :allow-column-resizing="true"
              :column-auto-width="true"
              :remote-operations="false"
              :column-min-width="50"
            >
              <DxPaging :enabled="false" />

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
                mode="cell"
              />
              <DxColumn data-field="TIP" caption="Tip" />
              <DxColumn
                :width="60"
                data-field="SIRANO"
                caption="Sıra No"
                :allow-editing="false"
              />
              <DxColumn
                data-field="EVRAKNO"
                caption="Evrak No"
                :allow-editing="false"
                sort-order="desc"
              />

              <DxColumn
                data-field="LOTNUMBER"
                alignment="right"
                data-type="number"
                caption="Lot No"
                :allow-editing="true"
              />

              <DxColumn
                data-field="KOD"
                caption="Stok Kodu"
                :allow-editing="false"
              />
              <DxColumn
                data-field="AD"
                caption="Stok Adı"
                :allow-editing="false"
              />
              <DxColumn
                data-field="SERINO"
                alignment="right"
                data-type="number"
                caption="Seri No"
                :allow-editing="false"
              />
              <DxColumn
                :width="90"
                data-field="SF_MIKTAR"
                caption="Üretim Miktarı"
                alignment="right"
                format="#,##0.###"
                data-type="number"
                :allow-editing="false"
              ></DxColumn>
              <DxColumn
                data-field="SF_UNIT"
                caption="Birim"
                :allow-editing="false"
              ></DxColumn>
              <DxColumn
                :width="160"
                data-field="OLUSMATARIH"
                caption="Bildirim Tarih"
                :allow-editing="false"
              ></DxColumn>
              <DxColumn
                :width="120"
                data-field="URT_TARIH"
                caption="Üretim Tarih"
                :allow-editing="false"
              ></DxColumn>
              <DxColumn
                :width="120"
                data-field="SKT_TARIH"
                caption="SKT Tarih"
                :allow-editing="false"
              ></DxColumn>
              <DxColumn
                :width="130"
                :fixed="true"
                caption="İşlemler"
                fixedPosition="right"
                cellTemplate="cariKartTemplate"
              ></DxColumn>

              <template #cariKartTemplate="{ data }">
                <div class="vx-row">
                  <div class="vx-col w-full">
                    <vs-button
                      style="
                        padding: 0.15rem 2rem !important;
                        padding-left: 0px !important;
                        width: 40px;
                      "
                      @click="paletYazdir(data)"
                    >
                      <vx-tooltip
                        text="Palet Yazdır"
                        style="text-align: center; margin: auto"
                      >
                        <vs-avatar
                          style="height: 100%"
                          icon-pack="feather"
                          icon="icon-printer"
                        />
                      </vx-tooltip>
                    </vs-button>
                  </div>
                </div>
              </template>
            </DxDataGrid>
          </div>
        </div>
      </b-tab>
      <!-- Tüketim Kayıtları Kısmı -->
      <b-tab
        title="Tüketim Kayıtları"
        title-item-class="mytab"
        :disabled="yazdirtab"
      >
        <div class="vx-row mt-2">
          <div class="vx-col w-full lg:w-11/12" style="float: right"></div>
          <div class="vx-col w-full lg:w-1/12" style="float: right">
            <vs-button @click="tuketimlistele()" class="w-full"
              >LİSTELE</vs-button
            >
          </div>
        </div>
        <div class="vx-row mt-3">
          <div class="vx-col w-full">
            <DxDataGrid
              :data-source="dataSourceTuketim"
              height="60vh"
              :word-wrap-enabled="true"
              :show-borders="true"
              :show-row-lines="true"
              :row-alternation-enabled="true"
              :allow-column-reordering="true"
              :allow-column-resizing="true"
              :column-auto-width="true"
              :remote-operations="false"
              :column-min-width="50"
            >
              <DxPaging :enabled="false" />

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
                mode="cell"
              />

              <DxColumn
                data-field="EVRAKNO"
                caption="Evrak No"
                :allow-editing="false"
                sort-order="desc"
                :group-index="0"
              />

              <DxColumn
                data-field="LOTNUMBER"
                alignment="right"
                data-type="number"
                caption="Lot No"
                :allow-editing="false"
              />

              <DxColumn
                data-field="KOD"
                caption="Stok Kodu"
                :allow-editing="false"
              />
              <DxColumn
                data-field="AD"
                caption="Stok Adı"
                :allow-editing="false"
              />
              <DxColumn
                data-field="IHRACAT_NO"
                caption="İthalat Bil."
                :allow-editing="false"
              />
              <DxColumn
                data-field="SERINO"
                alignment="right"
                data-type="number"
                caption="Seri No"
                :allow-editing="false"
              />
              <DxColumn
                :width="90"
                data-field="MIKTAR"
                caption="Miktarı"
                alignment="right"
                format="#,##0.###"
                data-type="number"
                :allow-editing="false"
              ></DxColumn>
              <DxColumn
                data-field="SF_UNIT"
                caption="Birim"
                :allow-editing="false"
              ></DxColumn>
              <DxColumn
                :width="160"
                data-field="TARIH"
                caption="Bildirim Tarih"
                :allow-editing="false"
              ></DxColumn>
              <DxColumn
                :width="120"
                data-field="URT_TARIH"
                caption="Üretim Tarih"
                :allow-editing="true"
              ></DxColumn>
              <DxColumn
                :width="120"
                data-field="SKT_TARIH"
                caption="SKT Tarih"
                :allow-editing="true"
              ></DxColumn>
            </DxDataGrid>
          </div>
        </div>
      </b-tab>
      <!-- gizli Tab üretim Bildirimi -->
      <b-tab title="Gizli" title-item-class="mytab">
        <div class="vx-row" style="margin-top: 15px">
          <div class="vx-col sm:w-1/12 w-full">
            <span>Üretilen Miktar</span>
            <vs-input
              class="w-full"
              disabled
              :value="uretimBildir.uretilenMik + ' ' + seciliSatir.BIRIM"
            />
          </div>

          <div class="vx-col sm:w-1/12 w-full">
            <span>Fire Miktarı</span>
            <vs-input
              class="w-full"
              disabled
              :value="uretimBildir.fireMik + ' ' + seciliSatir.BIRIM"
            />
          </div>
          <div class="vx-col sm:w-1/12 w-full">
            <span>Iskarta Miktarı</span>
            <vs-input
              class="w-full"
              disabled
              :value="uretimBildir.iskartaMik + ' ' + seciliSatir.BIRIM"
            />
          </div>
          <div class="vx-col sm:w-1/12 w-full">
            <span>Yeterli Stok Mik.</span>
            <vs-input
              class="w-full"
              disabled
              :value="
                uretimBildir.uretimYeterliStokMik + ' ' + seciliSatir.BIRIM
              "
            />
          </div>
          <div class="vx-col sm:w-1/12 w-full">
            <span>Kazan Mik.</span>
            <vs-input class="w-full" disabled v-model="kazanMiktar" />
          </div>
          <div class="vx-col sm:w-1/12 w-full">
            <span>Kazan Yeterli Mik.</span>
            <vs-input class="w-full" disabled v-model="kazanHammadde" />
          </div>
          <div class="vx-col sm:w-2/12 w-full"></div>
          <div class="vx-col sm:w-1/12 w-full">
            <span>Yanürün Mik ({{ yanUrun.birim }})</span>
            <vs-input
              class="w-full"
              type="number"
              disabled
              v-model="yanUrun.miktar"
            />
          </div>
          <div class="vx-col sm:w-1/12 w-full">
            <span>Yan Ürün Kod</span>
            <vs-input class="w-full" disabled v-model="yanUrun.urunKod" />
          </div>
          <div class="vx-col sm:w-2/12 w-full">
            <span>Yan Ürün Ad</span>
            <vs-input class="w-full" disabled v-model="yanUrun.urunAd" />
          </div>
        </div>
        <div class="vx-row" style="margin-top: 15px">
          <div class="vx-col sm:w-1/12 w-full">
            <span>Üretim Tarih</span>
            <datepicker
              style="margin-bottom: 20px"
              v-model="uretimBildir.urtDate"
              :language="languages.tr"
              :format="format"
              @input="changeDate()"
              monday-first
            ></datepicker>
          </div>
          <div class="vx-col sm:w-1/12 w-full">
            <span>Raf Ömrü (Ay)</span>
            <vs-input
              class="w-full"
              type="number"
              disabled
              v-model="uretimBildir.rafomur"
            />
          </div>
          <div class="vx-col sm:w-1/12 w-full">
            <span>SKT Tarih</span>
            <datepicker
              style="margin-bottom: 20px"
              v-model="uretimBildir.sktDate"
              :language="languages.tr"
              :format="format"
              @input="changeDateSKT()"
              monday-first
            ></datepicker>
          </div>
          <div class="vx-col sm:w-3/12 w-full">
            <vs-select
              autocomplete
              class="selectExample"
              label="Lot Formatı"
              @change="lotFormatCikis()"
              v-model="uretimBildir.lotFormat"
              width="100%"
            >
              <vs-select-item
                :key="index"
                :value="item.KOD"
                :text="item.KOD + ' - ' + item.AD"
                v-for="(item, index) in lotFormats"
              />
            </vs-select>
          </div>
          <div class="vx-col sm:w-1/12 w-full">
            <span>Lot No</span>
            <vs-input class="w-full" v-model="uretimBildir.lotNo" />
          </div>
          <div class="vx-col sm:w-3/12 w-full">
            <span>Formatlı Lot No</span>
            <vs-input class="w-full" v-model="uretimBildir.lotNoFormatli" />
          </div>
          <div class="vx-col sm:w-1/12 w-full">
            <!-- Bu kısımda Stokların tümünü sen ne tükettin alanına taşıyorum -->
            <vs-button
              v-if="tumStokTuketmeYetkisi == 'var'"
              color="danger"
              class="w-full"
              style="height: %100px; float: right !important; margin-top: 20px"
              @click="stoklarinTumu()"
              >Tüm Stok
            </vs-button>
          </div>
          <div class="vx-col sm:w-1/12 w-full">
            <vs-button
              color="success"
              class="w-full"
              style="height: %100px; float: right !important; margin-top: 20px"
              @click="uretimBildirPost()"
              >Bildir</vs-button
            >
          </div>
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
              @row-updated="neTukettinKontrol"
            >
              <DxEditing
                :allow-updating="true"
                :allow-adding="false"
                :allow-deleting="false"
                :allow-editing="true"
                mode="cell"
              ></DxEditing>
              <DxKeyboardNavigation
                :edit-on-key-press="true"
                enter-key-action="moveFocus"
                enter-key-direction="column"
              />
              <DxFilterRow :visible="false" />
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

              <DxColumn
                :width="160"
                data-field="KOD"
                caption="Stok Kodu"
                :allow-editing="false"
              />
              <DxColumn
                data-field="AD"
                caption="Stok Adı"
                :allow-editing="false"
              />
              <DxColumn
                data-field="STOK_MIKTAR"
                caption="Stok Miktarı"
                :width="160"
                format="#,##0.###"
                data-type="number"
                :allow-editing="false"
              />
              <DxColumn
                data-field="STOKMIKTARBIRIM"
                caption="Birim"
                :width="160"
                :allow-editing="false"
              />
              <DxColumn
                data-field="TUKETMENGEREKENMIKTAR"
                caption="Tüketmen Gereken Miktar"
                :width="160"
                format="#,##0.###"
                data-type="number"
                :allow-editing="false"
              />
              <DxColumn
                data-field="SENNETUKETTIN"
                caption="Ne Tükettin"
                cssClass="ColumnsColor"
                :width="160"
                format="#,##0.###"
                data-type="number"
                :allow-editing="true"
              />
              <DxColumn
                data-field="ACIKLAMA"
                caption="Açıklama"
                cssClass="ColumnsColor"
                :width="200"
                :allow-editing="true"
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
      <!-- gizli Tab Fire Bildirimi -->
      <b-tab title="GizliFire" title-item-class="mytab">
        <div class="vx-row" style="margin-top: 15px">
          <div class="vx-col sm:w-11/12 w-full"></div>
          <div class="vx-col sm:w-1/12 w-full">
            <vs-button
              color="success"
              class="w-full"
              style="height: %100px; float: right !important; margin-top: 20px"
              @click="fireBildirPost()"
              >Bildir</vs-button
            >
          </div>
        </div>
        <div class="vx-row" style="margin-top: 15px">
          <div class="vx-col sm:w-12/12 w-full">
            <DxDataGrid
              :data-source="firedataSource"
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
              @row-updated="fireSatirKontrol"
            >
              <DxEditing
                :allow-updating="true"
                :allow-adding="false"
                :allow-deleting="false"
                :allow-editing="true"
                mode="cell"
              ></DxEditing>
              <DxFilterRow :visible="false" />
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

              <DxColumn
                :width="160"
                data-field="KOD"
                caption="Stok Kodu"
                :allow-editing="false"
              />
              <DxColumn
                data-field="AD"
                caption="Stok Adı"
                :allow-editing="false"
              />
              <DxColumn
                data-field="STOK_MIKTAR"
                caption="Stok Miktarı"
                :width="160"
                format="#,##0.###"
                data-type="number"
                :allow-editing="false"
              />
              <DxColumn
                data-field="STOKMIKTARBIRIM"
                caption="Birim"
                :width="160"
                :allow-editing="false"
              />
              <DxColumn
                data-field="FIRE_MIKTAR"
                caption="Fire Miktarı"
                cssClass="ColumnsColor"
                :width="160"
                format="#,##0.###"
                data-type="number"
                :allow-editing="true"
              />

              <DxColumn
                data-field="SEBEP"
                caption="Sebep"
                cssClass="ColumnsColor"
                :width="160"
                :allow-editing="true"
              >
                <DxLookup
                  :data-source="fireSebepleri"
                  display-expr="AD"
                  value-expr="KOD"
                />
              </DxColumn>
              <DxColumn
                data-field="ACIKLAMA"
                caption="Açıklama"
                cssClass="ColumnsColor"
                :width="350"
                :allow-editing="true"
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
            @click="ayarOlustur()"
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
            @click="ayarBitir()"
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
        <div class="vx-col sm:w-1/2 w-full">
          <vs-select
            label="Duruş Tipi"
            autocomplete
            class="selectExample w-full"
            v-model="seciliDurusTip"
            @change="durusTipSec()"
          >
            <vs-select-item
              :value="durustip"
              :text="durustip"
              v-for="durustip in durusTipleri"
              :key="durustip"
            />
          </vs-select>
        </div>
        <div class="vx-col sm:w-1/2 w-full">
          <vs-select
            :disabled="durusAdimlar.length == 0"
            label="Duruş Nedeni"
            autocomplete
            class="selectExample w-full"
            v-model="secilidurus"
          >
            <vs-select-item
              v-for="(adimlar, index) in durusAdimlar"
              :key="index"
              :value="adimlar"
              :text="adimlar.DURSEBEPAD"
            />
          </vs-select>
        </div>
      </div>
      <div class="vx-row" style="margin: 5% !important">
        <div class="vx-col sm:w-1/2 w-full">
          <vs-input
            class="w-full"
            type="number"
            label="Personel Sayısı"
            v-model="calisanSayisi"
            min="0"
          ></vs-input>
        </div>
        <div class="vx-col sm:w-1/2 w-full">
          <vs-button
            color="danger"
            class="w-full mt-5"
            @click="durusBitirSend()"
            :disabled="durusButonLoading"
          >
            <template v-if="durusButonLoading">
              <vs-spinner />
              Yükleniyor...
            </template>
            <template v-else> Duruş Bitir </template>
          </vs-button>
        </div>
      </div>
    </vs-popup>

    <!-- Vardiya popup -->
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
            :disabled="vardiyaButonLoading"
            @click="vardiyaBitirEdit()"
          >
            <template v-if="vardiyaButonLoading">
              <vs-spinner />
              Yükleniyor...
            </template>
            <template v-else> Evet </template>
          </vs-button>
        </div>
        <div class="vx-col sm:w-1/2 w-full">
          <vs-button
            class="w-full"
            color="danger"
            type="border"
            @click="closePopup()"
            >Hayır
          </vs-button>
        </div>
      </div>
    </vs-popup>

    <!-- vardiya sec Vardiya Baslarken Secerken -->
    <vs-popup
      class="holamundo"
      title="Vardiya Personel Sayısı"
      height="auto"
      :active.sync="popupVardiyaSecbasla"
    >
      <div class="vx-row">
        <div class="vx-col w-full lg:w-4/12"></div>
        <div class="vx-col w-full lg:w-4/12">
          <vs-input
            class="w-full"
            type="number"
            label="Personel Sayısı"
            v-model="calisanSayisi"
            min="0"
          ></vs-input>
        </div>
        <div class="vx-col w-full lg:w-4/12"></div>
      </div>
      <div class="vx-row mt-4">
        <div class="vx-col w-full lg:w-4/12"></div>

        <div class="vx-col w-full lg:w-4/12 mt-6">
          <vs-button
            class="w-full"
            color="success"
            width="120px"
            @click="vardiyaBaslaEdit()"
            :disabled="vardiyaButonLoading"
          >
            <template v-if="vardiyaButonLoading">
              <vs-spinner />
              Yükleniyor...
            </template>
            <template v-else> Vardiya Başlat </template>
          </vs-button>
        </div>
        <div class="vx-col w-full lg:w-4/12"></div>
      </div>
    </vs-popup>
    <!-- Üretime Ara ver popup Alan 6 -->
    <vs-popup
      class="holamundo"
      title="Uyarı"
      height="auto"
      :active.sync="uretimeAraverPopup"
    >
      <div class="text" style="margin: 5% !important">
        <p style="text-align: center !important">
          <b>Üretime Ara vermek İstediğinize Emin Misiniz?</b>
        </p>
      </div>
      <div class="vx-row" style="margin: 5% !important">
        <div class="vx-col sm:w-3/12 w-full"></div>
        <div class="vx-col sm:w-6/12 w-full">
          <vs-select
            label="Ara verme nedenleri"
            autocomplete
            class="selectExample w-full"
            v-model="seciliAravermeSebep"
          >
            <vs-select-item
              v-for="(araNeden, index) in aravermeNedenleri"
              :key="index"
              :value="araNeden"
              :text="araNeden.AD"
            />
          </vs-select>
        </div>
        <div class="vx-col sm:w-3/12 w-full"></div>
      </div>

      <div class="vx-row" style="margin: 5% !important">
        <div class="vx-col sm:w-1/2 w-full">
          <vs-button
            color="success"
            type="border"
            class="w-full"
            @click="uretimeAraVer()"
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
    <!-- //Üretim Bİtir popup -->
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

    <!-- uretim Bildir -->
    <vs-popup
      class="holamundo"
      title="Uyarı"
      height="auto"
      :active.sync="popupUretimBildir"
    >
      <div class="text" style="margin: 5% !important">
        <p style="text-align: center !important">
          <b>Bilgileri Doldurup Hesaplama Yapınız.</b>
        </p>
      </div>

      <div class="vx-row" style="margin: 5% !important">
        <div class="vx-col sm:w-1/2 w-full">
          <span>Üretim Miktarı</span>
          <vs-input
            class="w-full"
            type="number"
            v-model="uretimBildir.uretilenMik"
          />
        </div>
        <div class="vx-col sm:w-1/2 w-full">
          <span>Üretim Yeterli Stok Miktarı</span>
          <vs-input
            class="w-full"
            type="number"
            disabled
            v-model="uretimBildir.uretimYeterliStokMik"
          />
        </div>
      </div>
      <div class="vx-row" style="margin: 5% !important">
        <div class="vx-col sm:w-1/2 w-full">
          <span>Kazan Miktarı</span>
          <vs-input class="w-full" type="number" v-model="kazanMiktar" />
        </div>
        <div class="vx-col sm:w-1/2 w-full">
          <span>Kazan Üretim Yeterli Stok Miktarı</span>
          <vs-input
            class="w-full"
            type="number"
            disabled
            v-model="kazanHammadde"
          />
        </div>
      </div>
      <div class="vx-row" style="margin: 5% !important">
        <div class="vx-col w-full">
          <label>Iskarta Ürün Seç</label>
          <v-select
            @input="kodAdSourceCikis"
            :filterable="false"
            :options="options"
            :getOptionLabel="(options) => options.KOD"
            @search="onSearch"
            v-model="kriterler.kodAdSource"
            style="width: 100%; height: 30px"
          >
            <template slot="no-options">Ürün ara..</template>
            <template slot="option" slot-scope="option">
              <div class="d-center">
                <b>{{ option["KOD"] }}</b>
                -
                {{ option["AD"] }}
              </div>
            </template>
            <template slot="selected-option" slot-scope="option">
              <div class="selected d-center">{{ option["AD"] }}</div>
            </template>
          </v-select>
        </div>
      </div>
      <div class="vx-row" style="margin: 5% !important">
        <div class="vx-col sm:w-5/12 w-full">
          <span>Iskarta Miktarı</span>
          <vs-input
            class="w-full"
            type="number"
            v-model="uretimBildir.iskartaMik"
          />
        </div>

        <div class="vx-col sm:w-5/12 w-full">
          <span>Iskarta Kod</span>
          <vs-input class="w-full" disabled v-model="uretimBildir.iskartaKod" />
        </div>

        <div class="vx-col sm:w-2/12 w-full" style="margin-top: 20px">
          <vs-button class="w-full" color="success" @click="iskartaTemizle()"
            >Temizle</vs-button
          >
        </div>
      </div>
      <!-- <div class="vx-row" style="margin: 5% !important">
        <div class="vx-col w-full">
          <span>Fire Miktarı</span>
          <vs-input class="w-full" type="number" v-model="uretimBildir.fireMik" />
        </div>
      </div>-->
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

    <!-- Kazan Güncelleme -->
    <vs-popup
      class="holamundo"
      title="Kazan Sayısı Güncelle"
      height="auto"
      :active.sync="kazanPopup"
    >
      <div class="vx-row" style="margin: 5% !important">
        <div class="vx-col sm:w-4/12 w-full"></div>
        <div class="vx-col sm:w-4/12 w-full">
          <span>Kazan Sayısı</span>
          <vs-input class="w-full" type="number" v-model="kazanSayisi" />
        </div>
        <div class="vx-col sm:w-4/12 w-full"></div>
      </div>
      <div class="vx-row" style="margin: 5% !important">
        <div class="vx-col sm:w-4/12 w-full"></div>
        <div class="vx-col sm:w-4/12 w-full">
          <vs-button class="w-full" color="danger" @click="kazanMikGonder()"
            >Güncelle</vs-button
          >
        </div>
        <div class="vx-col sm:w-4/12 w-full"></div>
      </div>
    </vs-popup>
    <!-- Etiket Çıkarma  -->
    <vs-popup
      class="holamundo"
      title="Uyarı"
      height="auto"
      :active.sync="yazdirPopup"
    >
      <div class="vx-row" style="margin: 5% !important">
        <div class="vx-col w-full">
          <vs-table width="100%" height="100%" :data="[1]" style="color: red">
            <template style="border: 1px solid #f8f8f8">
              <vs-th style="border: none; text-align: center">Etiket Adı</vs-th>
              <vs-th style="border: none; text-align: center">İşlem</vs-th>
            </template>

            <template>
              <tbody style="border: 1px solid #f8f8f8">
                <vs-tr style="border: 1px solid #f8f8f8">
                  <vs-td style="border: 1px solid #f8f8f8">
                    <h5>UCANTAY STANDART PALET ETİKETİ</h5>
                  </vs-td>

                  <vs-td style="border: 1px solid #f8f8f8">
                    <vs-button
                      color="success"
                      width="120px"
                      @click="
                        () => {
                          selectedEtiket = 'UcantayStandartPaletEtiketi';
                          yazdirStandart(selectedEtiketRow);
                        }
                      "
                      >Yazdır</vs-button
                    >
                  </vs-td>
                </vs-tr>
                <vs-tr style="border: 1px solid #f8f8f8">
                  <vs-td style="border: 1px solid #f8f8f8">
                    <h5>HEDEF PALET ETİKETİ</h5>
                  </vs-td>

                  <vs-td style="border: 1px solid #f8f8f8">
                    <vs-button
                      color="success"
                      width="120px"
                      @click="
                        () => {
                          selectedEtiket = 'HedefStandarPaletEtiketi';
                          yazdirStandartHedef(selectedEtiketRow);
                        }
                      "
                      >Yazdır</vs-button
                    >
                  </vs-td>
                </vs-tr>
                <vs-tr style="border: 1px solid #f8f8f8">
                  <vs-td style="border: 1px solid #f8f8f8">
                    <h5>LOGOSUZ STANDART PALET ETİKETİ</h5>
                  </vs-td>

                  <vs-td style="border: 1px solid #f8f8f8">
                    <vs-button
                      color="success"
                      width="120px"
                      @click="
                        () => {
                          selectedEtiket = 'LogosuzUcantayStandartPaletEtiketi';
                          yazdirStandart(selectedEtiketRow);
                        }
                      "
                      >Yazdır</vs-button
                    >
                  </vs-td>
                </vs-tr>
              </tbody>
            </template>
          </vs-table>
        </div>
      </div>
    </vs-popup>

    <vs-popup
      class="holamundo"
      fullscreen
      title="Uyarı"
      height="auto"
      :active.sync="koliyazdirPopup"
    >
      <div class="vx-row">
        <div class="vx-col sm:w-2/12 w-full">
          <span>Üretim Tarih</span>
          <datepicker
            style="margin-bottom: 20px"
            v-model="uretimBildir.urtDate"
            :language="languages.tr"
            :format="format"
            @input="changeDate()"
            monday-first
          ></datepicker>
        </div>
        <div class="vx-col sm:w-2/12 w-full">
          <span>Raf Ömrü (Ay)</span>
          <vs-input
            class="w-full"
            type="number"
            disabled
            v-model="uretimBildir.rafomur"
          />
        </div>
        <div class="vx-col sm:w-2/12 w-full">
          <span>SKT Tarih</span>
          <datepicker
            style="margin-bottom: 20px"
            v-model="uretimBildir.sktDate"
            :language="languages.tr"
            @input="changeDateSKT()"
            :format="format"
            monday-first
          ></datepicker>
        </div>
        <div class="vx-col sm:w-4/12 w-full">
          <vs-select
            autocomplete
            class="selectExample"
            label="Lot Formatı"
            @change="lotFormatCikis()"
            v-model="uretimBildir.lotFormat"
            width="100%"
          >
            <vs-select-item
              :key="index"
              :value="item.KOD"
              :text="item.KOD + ' - ' + item.AD"
              v-for="(item, index) in lotFormats"
            />
          </vs-select>
        </div>
        <div class="vx-col sm:w-2/12 w-full">
          <span>Lot No</span>
          <vs-input class="w-full" v-model="uretimBildir.lotNo" />
        </div>
        <div class="vx-col sm:w-4/12 w-full">
          <span>Lot Number formatlı</span>
          <vs-input class="w-full" v-model="uretimBildir.lotNoFormatli" />
        </div>
      </div>
      <div class="vx-row" style="margin: 5% !important">
        <div class="vx-col w-full">
          <vs-table
            width="100%"
            height="100%"
            :data="[1, 2, 3, 4]"
            style="color: red"
          >
            <template style="border: 1px solid #f8f8f8">
              <vs-th style="border: none; text-align: center">Etiket Adı</vs-th>
              <vs-th style="border: none; text-align: center">İşlem</vs-th>
            </template>

            <template>
              <tbody style="border: 1px solid #f8f8f8">
                <vs-tr style="border: 1px solid #f8f8f8">
                  <vs-td style="border: 1px solid #f8f8f8">
                    <h5>UCANTAY STANDART KOLİ ETİKETİ KÜÇÜK 10X6</h5>
                  </vs-td>

                  <vs-td style="border: 1px solid #f8f8f8">
                    <vs-button
                      color="success"
                      width="120px"
                      @click="
                        () => {
                          selectedEtiket = 'UcantayYazdirKoliKucuk';
                          yazdirKoliStandart(selectedEtiketRow);
                        }
                      "
                      >Yazdır</vs-button
                    >
                  </vs-td>
                </vs-tr>
                <vs-tr style="border: 1px solid #f8f8f8">
                  <vs-td style="border: 1px solid #f8f8f8">
                    <h5>UCANTAY STANDART KOLİ ETİKETİ</h5>
                  </vs-td>

                  <vs-td style="border: 1px solid #f8f8f8">
                    <vs-button
                      color="success"
                      width="120px"
                      @click="
                        () => {
                          selectedEtiket = 'UcantayYazdirKoliStandart';
                          yazdirKoliStandart(selectedEtiketRow);
                        }
                      "
                      >Yazdır</vs-button
                    >
                  </vs-td>
                </vs-tr>
                <vs-tr style="border: 1px solid #f8f8f8">
                  <vs-td style="border: 1px solid #f8f8f8">
                    <h5>UCANTAY AHUDUDU KOLİ ETİKETİ</h5>
                  </vs-td>

                  <vs-td style="border: 1px solid #f8f8f8">
                    <vs-button
                      color="success"
                      width="120px"
                      @click="
                        () => {
                          selectedEtiket = 'UcantayAhududuKoliEtiketi';
                          yazdirKoliAhududu(selectedEtiketRow);
                        }
                      "
                      >Yazdır</vs-button
                    >
                  </vs-td>
                </vs-tr>
                <vs-tr style="border: 1px solid #f8f8f8">
                  <vs-td style="border: 1px solid #f8f8f8">
                    <h5>UCANTAY BÖĞÜRTLEN KOLİ ETİKETİ</h5>
                  </vs-td>

                  <vs-td style="border: 1px solid #f8f8f8">
                    <vs-button
                      color="success"
                      width="120px"
                      @click="
                        () => {
                          selectedEtiket = 'UcantayBogurtlenKoliEtiketi';
                          yazdirKoliBogurtlen(selectedEtiketRow);
                        }
                      "
                      >Yazdır</vs-button
                    >
                  </vs-td>
                </vs-tr>
                <vs-tr style="border: 1px solid #f8f8f8">
                  <vs-td style="border: 1px solid #f8f8f8">
                    <h5>UCANTAY HANGTAG KOLİ ETİKETİ</h5>
                  </vs-td>

                  <vs-td style="border: 1px solid #f8f8f8">
                    <vs-button
                      color="success"
                      width="120px"
                      @click="
                        () => {
                          selectedEtiket = 'UcantayKoliHangtag';
                          yazdirHangtag(selectedEtiketRow);
                        }
                      "
                      >Yazdır</vs-button
                    >
                  </vs-td>
                </vs-tr>
                <vs-tr style="border: 1px solid #f8f8f8">
                  <vs-td style="border: 1px solid #f8f8f8">
                    <h5>UCANTAY MSI/JGI KOLİ ETİKETİ</h5>
                  </vs-td>

                  <vs-td style="border: 1px solid #f8f8f8">
                    <vs-button
                      color="success"
                      width="120px"
                      @click="
                        () => {
                          selectedEtiket = 'UcantayKoliMSI';
                          yazdirMsiJgi(selectedEtiketRow);
                        }
                      "
                      >Yazdır</vs-button
                    >
                  </vs-td>
                </vs-tr>
                <vs-tr style="border: 1px solid #f8f8f8">
                  <vs-td style="border: 1px solid #f8f8f8">
                    <h5>LOGOSUZ STANDART KOLİ ETİKETİ</h5>
                  </vs-td>

                  <vs-td style="border: 1px solid #f8f8f8">
                    <vs-button
                      color="success"
                      width="120px"
                      @click="
                        () => {
                          selectedEtiket = 'UcantayYazdirKoliStandartLogosuz';
                          yazdirKoliStandart(selectedEtiketRow);
                        }
                      "
                      >Yazdır</vs-button
                    >
                  </vs-td>
                </vs-tr>
              </tbody>
            </template>
          </vs-table>
        </div>
      </div>
    </vs-popup>
    <vs-popup
      class="holamundo"
      title="Tüketilecek Ürün Değiştir"
      height="auto"
      :active.sync="popupTuketim"
      style="z-index: 90 !important"
    >
      <div class="vx-row" style="margin-top: 10px">
        <div class="vx-col w-full">
          <DxDataGrid
            :data-source="tuketimGuncelledataSource"
            :remote-operations="false"
            :column-min-width="50"
            :allow-column-reordering="true"
            :allow-column-resizing="true"
            :column-auto-width="true"
            :show-row-lines="true"
            :show-column-lines="true"
            :show-borders="true"
          >
            <DxHeaderFilter :visible="true" />
            <DxFilterRow :visible="true" />
            <DxFilterPanel :visible="true" />
            <DxEditing
              :allow-updating="true"
              :allow-adding="false"
              :allow-deleting="false"
              mode="cell"
            />
            <DxPaging :enabled="false" />
            <DxSelection mode="single" :width="40" />
            <DxColumn
              data-field="ALT_KOD"
              caption="Kod"
              :width="100"
              :allow-editing="false"
            />
            <DxColumn data-field="ALT_AD" caption="Ad" :allow-editing="false" />

            <DxColumn
              caption="İşlem"
              :width="70"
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
                <div class="vx-col w-full">
                  <vs-button
                    color="danger"
                    style="
                      margin-left: 10px;
                      padding: 0.15rem 2rem !important;
                      padding-left: 0px !important;
                      width: 40px;
                    "
                    @click="tuketimSatirGuncelle(data)"
                  >
                    <vx-tooltip
                      text="Değiştir"
                      style="text-align: center; margin: auto"
                    >
                      <vs-avatar
                        style="height: 100%"
                        icon-pack="feather"
                        icon="icon-copy"
                      />
                    </vx-tooltip>
                  </vs-button>
                </div>
              </div>
            </template>
          </DxDataGrid>
        </div>
      </div>
    </vs-popup>
    <vs-popup
      fullscreen
      class="holamundo"
      title="Stok İndir"
      height="auto"
      :active.sync="stokindirPopup"
      style="z-index: 90 !important"
    >
      <div class="vx-row" style="margin-top: 10px">
        <div class="vx-col w-full">
          <DxDataGrid
            :data-source="stokindirDataSource"
            :remote-operations="false"
            :column-min-width="50"
            :allow-column-reordering="true"
            :allow-column-resizing="true"
            :column-auto-width="true"
            :show-row-lines="true"
            :show-column-lines="true"
            :show-borders="true"
            @selection-changed="indirSelectionChanged"
            :selected-row-keys="stokindirArray"
            @row-updated="satirIndirMiktarKontrol"
            height="650px"
          >
            <DxHeaderFilter :visible="true" />
            <DxFilterRow :visible="true" />
            <DxFilterPanel :visible="true" />
            <DxEditing
              :allow-updating="true"
              :allow-adding="false"
              :allow-deleting="false"
              mode="cell"
            />
            <DxPaging :enabled="false" />
            <DxSelection mode="multiple" :fixed="true" fixedPosition="right" />
            <DxColumn data-field="KOD" caption="Kod" :allow-editing="false" />
            <DxColumn data-field="AD" caption="Ad" :allow-editing="false" />
            <DxColumn
              data-field="SERINO"
              caption="SeriNo"
              :allow-editing="false"
            />
            <DxColumn
              data-field="LOTNUMBER"
              caption="LotNo"
              :allow-editing="false"
            />
            <DxColumn
              data-field="VRI_NUM1"
              caption="Urt Tarih"
              type="date"
              :allow-editing="false"
            />
            <DxColumn
              data-field="VRI_NUM2"
              caption="Skt Tarih"
              type="date"
              :allow-editing="false"
            />

            <DxColumn
              data-field="SF_MIKTAR"
              caption="Miktar"
              alignment="right"
              format="#,##0.###"
              data-type="number"
              :allow-editing="true"
            ></DxColumn>

            <DxColumn
              data-field="SF_UNIT"
              caption="Birim"
              :allow-editing="false"
            />

            <DxColumn
              caption="İşlem"
              :width="100"
              alignment="center"
              :fixed="true"
              fixedPosition="right"
              cell-template="settingTemplate"
            />
            <template
              #settingTemplate="{ data }"
              style="margin-bottom: 0px !important"
            >
              <div class="vx-row">
                <div class="vx-col w-full">
                  <vs-button
                    color="warning"
                    style="
                      margin-left: -20px;
                      padding: 0.2rem 1.7rem !important;
                      padding-left: 0px !important;
                      width: 40px;
                    "
                    @click="indirEtiketCikar(data.data)"
                  >
                    <vx-tooltip
                      text="Etiket Çıkar"
                      style="text-align: center; margin: auto"
                    >
                      <vs-avatar
                        style="height: 100%"
                        icon-pack="feather"
                        icon="icon-printer"
                      />
                    </vx-tooltip>
                  </vs-button>
                </div>
              </div>
            </template>
          </DxDataGrid>
        </div>
      </div>
      <div class="vx-row" style="margin-top: 10px">
        <div class="vx-col w-full sm:w-4/12"></div>
        <div class="vx-col w-full sm:w-4/12">
          <vs-card style="background-color: #bfbfbf">
            <h4>Seçilen Satırlar Toplamı: {{ secilindirSay }}</h4>
          </vs-card>
        </div>
        <div class="vx-col w-full sm:w-4/12">
          <vs-button color="success" class="w-full" @click="stokindirSend()"
            >İndir</vs-button
          >
        </div>
      </div>
    </vs-popup>
    <vs-popup
      fullscreen
      title="Stok Yukle"
      height="auto"
      :active.sync="stokYuklePopup"
      style="z-index: 90 !important"
    >
      <div class="vx-row" style="margin-top: 10px">
        <div class="vx-col w-full">
          <DxDataGrid
            :data-source="stokyukleDataSource"
            :remote-operations="false"
            :column-min-width="50"
            :allow-column-reordering="true"
            :allow-column-resizing="true"
            :column-auto-width="true"
            :show-row-lines="true"
            :show-column-lines="true"
            :show-borders="true"
            @selection-changed="yukleSelectionChanged"
            :selected-row-keys="stokYukleArray"
            @row-updated="satirYukleMiktarKontrol"
            height="650px"
          >
            <DxHeaderFilter :visible="true" />
            <DxFilterRow :visible="true" />
            <DxFilterPanel :visible="true" />
            <DxEditing
              :allow-updating="true"
              :allow-adding="false"
              :allow-deleting="false"
              mode="cell"
            />
            <DxPaging :enabled="false" />
            <DxSelection mode="multiple" :fixed="true" fixedPosition="right" />
            <DxColumn data-field="KOD" caption="Kod" :allow-editing="false" />
            <DxColumn data-field="AD" caption="Ad" :allow-editing="false" />
            <DxColumn
              data-field="SERINO"
              caption="SeriNo"
              :allow-editing="false"
            />
            <DxColumn
              data-field="LOTNUMBER"
              caption="LotNo"
              :allow-editing="false"
            />
            <DxColumn
              data-field="VRI_NUM1"
              caption="Urt Tarih"
              type="date"
              :allow-editing="false"
            />
            <DxColumn
              data-field="VRI_NUM2"
              caption="Skt Tarih"
              type="date"
              :allow-editing="false"
            />

            <DxColumn
              data-field="SF_MIKTAR"
              caption="Miktar"
              alignment="right"
              format="#,##0.###"
              data-type="number"
              :allow-editing="true"
            ></DxColumn>

            <DxColumn
              data-field="SF_UNIT"
              caption="Birim"
              :allow-editing="false"
            />
            <DxColumn
              data-field="LOCATION1"
              caption="Lokasyon1"
              :allow-editing="false"
            />
            <DxColumn
              data-field="LOCATION2"
              caption="Lokasyon2"
              :allow-editing="false"
            />
            <DxColumn
              data-field="LOCATION3"
              caption="Lokasyon3"
              :allow-editing="false"
            />
            <DxColumn
              data-field="LOCATION4"
              caption="Lokasyon4"
              :allow-editing="false"
            />
          </DxDataGrid>
        </div>
      </div>
      <div class="vx-row" style="margin-top: 10px">
        <div class="vx-col w-full sm:w-4/12">
          <vs-card style="background-color: #bfbfbf">
            <h4>İhtiyaç Miktar: {{ stokYukleReq.IHTIYAC_MIKTAR }}</h4>
          </vs-card>
        </div>
        <div class="vx-col w-full sm:w-4/12">
          <vs-card style="background-color: #bfbfbf">
            <h4>Seçilen Satırlar Toplamı: {{ seciliYukluSay }}</h4>
          </vs-card>
        </div>
        <div class="vx-col w-full sm:w-4/12">
          <vs-button color="success" class="w-full" @click="stokYukleSend()"
            >Yükle</vs-button
          >
        </div>
      </div>
    </vs-popup>

    <vs-popup
      title="Tezgah Kontrol"
      height="auto"
      :active.sync="tuketKontrolPopup"
      style="z-index: 90 !important"
    >
      <div class="vx-row" style="margin-top: 10px">
        <div class="vx-col w-full">
          <vs-card style="background-color: #efefef; text-align: center">
            <h4 style="color: red">
              Üretim Başlatılamaz! Listedeki Ürünlerin Tezgahtan indirilmesi
              Gereklidir.
            </h4>
          </vs-card>
        </div>
      </div>
      <div class="vx-row" style="margin-top: 10px">
        <div class="vx-col w-full">
          <DxDataGrid
            :data-source="tuketKontrolArray"
            :remote-operations="false"
            :column-min-width="50"
            :allow-column-reordering="true"
            :allow-column-resizing="true"
            :column-auto-width="true"
            :show-row-lines="true"
            :show-column-lines="true"
            :show-borders="true"
            height="450px"
          >
            <DxHeaderFilter :visible="false" />
            <DxFilterRow :visible="false" />
            <DxFilterPanel :visible="false" />
            <DxEditing
              :allow-updating="false"
              :allow-adding="false"
              :allow-deleting="false"
              mode="cell"
            />
            <DxPaging :enabled="false" />
            <DxColumn data-field="KOD" caption="Kod" :allow-editing="false" />
            <DxColumn data-field="AD" caption="Ad" :allow-editing="false" />
            <DxColumn
              data-field="SERINO"
              caption="SeriNo"
              :allow-editing="false"
            />
            <DxColumn
              data-field="LOTNUMBER"
              caption="LotNo"
              :allow-editing="false"
            />
            <DxColumn
              data-field="VRI_NUM1"
              caption="Urt Tarih"
              type="date"
              :allow-editing="false"
            />
            <DxColumn
              data-field="VRI_NUM2"
              caption="Skt Tarih"
              type="date"
              :allow-editing="false"
            />
            <DxColumn
              data-field="SF_MIKTAR"
              caption="Miktar"
              alignment="right"
              format="#,##0.###"
              data-type="number"
              :allow-editing="true"
            ></DxColumn>
            <DxColumn
              data-field="SF_UNIT"
              caption="Birim"
              :allow-editing="false"
            />
          </DxDataGrid>
        </div>
      </div>
      <div class="vx-row" style="margin-top: 10px">
        <div class="vx-col w-full sm:w-6/12">
          <vs-button
            color="success"
            class="w-full"
            @click="tuketimKontrolTumunuindir()"
            >Tümünü İndir</vs-button
          >
        </div>
        <div class="vx-col w-full sm:w-6/12">
          <vs-button color="danger" class="w-full" @click="closePopup()"
            >Kapat</vs-button
          >
        </div>
      </div>
    </vs-popup>
    <vs-popup
      class="holamundo"
      title="Aktif Tezgahlar"
      height="auto"
      :active.sync="popupaktifTezgah"
      style="z-index: 90 !important"
    >
      <div class="vx-row" style="margin-top: 10px">
        <div class="vx-col w-full">
          <DxDataGrid
            :data-source="aktifTezgahlardataSource"
            :remote-operations="false"
            :column-min-width="50"
            :allow-column-reordering="true"
            :allow-column-resizing="true"
            :column-auto-width="true"
            :show-row-lines="true"
            :show-column-lines="true"
            :show-borders="true"
            height="60vh"
          >
            <DxHeaderFilter :visible="true" />
            <DxFilterRow :visible="true" />
            <DxFilterPanel :visible="true" />
            <DxEditing
              :allow-updating="true"
              :allow-adding="false"
              :allow-deleting="false"
              mode="cell"
            />
            <DxPaging :enabled="false" />
            <DxSelection mode="single" :width="40" />
            <DxColumn
              data-field="JOBNO"
              caption="Üretim Emri"
              :width="180"
              :allow-editing="false"
            />
            <DxColumn
              data-field="TEZGAH"
              caption="Tezgah"
              :allow-editing="false"
            />
            <DxColumn
              data-field="STATU"
              caption="Durum"
              :width="160"
              cell-template="statuTemplate"
            />
            <template #statuTemplate="{ data }">
              <div class="flex flex-wrap">
                <div>
                  <vs-chip
                    transparent
                    color="success"
                    v-if="
                      data.data.STATU == 'U' && data.data.VARDIYA_STATU == ''
                    "
                    >Üretim Başladı</vs-chip
                  >
                  <vs-chip
                    transparent
                    color="danger"
                    v-if="
                      data.data.STATU == 'D' && data.data.VARDIYA_STATU == ''
                    "
                    >Duraklamada</vs-chip
                  >
                  <vs-chip
                    transparent
                    color="warning"
                    v-if="
                      data.data.STATU == 'A' && data.data.VARDIYA_STATU == ''
                    "
                    >Hazırlık Yapılıyor</vs-chip
                  >
                  <vs-chip
                    transparent
                    color="danger"
                    v-if="data.data.VARDIYA_STATU == 'BITTI'"
                    >Vardiya Başlatılmayı Bekliyor</vs-chip
                  >
                </div>
              </div>
            </template>
          </DxDataGrid>
        </div>
      </div>
      <div class="vx-row" style="margin-top: 10px">
        <div class="vx-col w-full lg:w-9/12"></div>
        <div
          class="vx-col w-full lg:w-3/12"
          v-if="satirSayisi < baslatmaSayisi"
        >
          <vs-button
            color="danger"
            class="w-full"
            @click="yeniUretimBaslaOperasyonSec()"
            >Yeni Üretim Başlat</vs-button
          >
        </div>
      </div>
    </vs-popup>
    <vs-popup
      class="holamundo"
      title="Kullanabileceğiniz Operasyonlar"
      height="auto"
      :active.sync="popupOperasyonSec"
      style="z-index: 90 !important"
    >
      <div class="vx-row">
        <div class="vx-col w-full lg:w-4/12"></div>
        <div class="vx-col w-full lg:w-4/12">
          <table v-for="operasyon in operasyonlar" :key="operasyon.KOD">
            <tr>
              <th class="header" style="border: none !important">
                <vs-button
                  class="w-full"
                  @click="yinedeUretimBaslat(operasyon.KOD)"
                  >{{ operasyon.KOD + " - " + operasyon.AD }}</vs-button
                >
              </th>
            </tr>
          </table>
        </div>
        <div class="vx-col w-full lg:w-4/12"></div>
      </div>
    </vs-popup>

    <vs-popup
      class="holamundo"
      title="Personel Sayısı"
      height="auto"
      :active.sync="calisanBaslatPopup"
      style="z-index: 90 !important"
    >
      <div class="vx-row">
        <div class="vx-col w-full lg:w-4/12"></div>
        <div class="vx-col w-full lg:w-4/12">
          <vs-input
            class="w-full"
            type="number"
            label="Personel Sayısı"
            v-model="calisanSayisi"
            min="0"
          ></vs-input>
        </div>
        <div class="vx-col w-full lg:w-4/12"></div>
      </div>
      <div class="vx-row mt-4">
        <div class="vx-col w-full lg:w-4/12"></div>

        <div class="vx-col w-full lg:w-4/12 mt-6">
          <vs-button
            class="w-full"
            color="success"
            width="120px"
            @click="calisanBildir()"
            >Gönder</vs-button
          >
        </div>
        <div class="vx-col w-full lg:w-4/12"></div>
      </div>
    </vs-popup>
    <vs-popup
      class="holamundo"
      title="Personel Sayısı"
      height="auto"
      :active.sync="calisanBaslatPopup2"
      style="z-index: 90 !important"
    >
      <div class="vx-row">
        <div class="vx-col w-full lg:w-4/12"></div>
        <div class="vx-col w-full lg:w-4/12">
          <vs-input
            class="w-full"
            type="number"
            label="Personel Sayısı"
            v-model="calisanSayisi"
            min="0"
          ></vs-input>
        </div>
        <div class="vx-col w-full lg:w-4/12"></div>
      </div>
      <div class="vx-row mt-4">
        <div class="vx-col w-full lg:w-4/12"></div>

        <div class="vx-col w-full lg:w-4/12 mt-6">
          <vs-button
            class="w-full"
            color="success"
            width="120px"
            @click="calisanBildirFirst()"
            >Gönder</vs-button
          >
        </div>
        <div class="vx-col w-full lg:w-4/12"></div>
      </div>
    </vs-popup>

    <vs-popup
      class="holamundo"
      title="Personel Sayısı"
      height="auto"
      :active.sync="calisanGuncellePopup"
      style="z-index: 90 !important"
    >
      <div class="vx-row">
        <div class="vx-col w-full lg:w-4/12"></div>
        <div class="vx-col w-full lg:w-4/12">
          <vs-input
            class="w-full"
            type="number"
            label="Personel Sayısı"
            v-model="calisanSayisi"
            min="0"
          ></vs-input>
        </div>
        <div class="vx-col w-full lg:w-4/12"></div>
      </div>
      <div class="vx-row mt-4">
        <div class="vx-col w-full lg:w-4/12"></div>

        <div class="vx-col w-full lg:w-4/12 mt-6">
          <vs-button
            class="w-full"
            color="success"
            width="120px"
            @click="calisanSayisiGuncelle()"
            >Güncelle</vs-button
          >
        </div>
        <div class="vx-col w-full lg:w-4/12"></div>
      </div>
    </vs-popup>

    <vs-popup
      fullscreen
      class="holamundo"
      title="Stok İndir"
      height="auto"
      :active.sync="topluStokPopup"
      style="z-index: 90 !important"
    >
      <div class="vx-row mt-4">
        <div class="vx-col w-full">
          <DxDataGrid
            :data-source="topluStokDataSource"
            :remote-operations="false"
            :column-min-width="50"
            :allow-column-reordering="true"
            :allow-column-resizing="true"
            :column-auto-width="true"
            :show-row-lines="true"
            :show-column-lines="true"
            :show-borders="true"
            height="650px"
          >
            <DxHeaderFilter :visible="true" />
            <DxFilterRow :visible="true" />
            <DxFilterPanel :visible="true" />
            <DxEditing
              :allow-updating="true"
              :allow-adding="false"
              :allow-deleting="false"
              mode="cell"
            />
            <DxPaging :enabled="false" />
            <DxColumn data-field="KOD" caption="Kod" :allow-editing="false" />
            <DxColumn data-field="AD" caption="Ad" :allow-editing="false" />
            <DxColumn
              data-field="SERINO"
              caption="SeriNo"
              :allow-editing="false"
            />
            <DxColumn
              data-field="LOTNUMBER"
              caption="LotNo"
              :allow-editing="false"
            />
            <DxColumn
              data-field="VRI_NUM1"
              caption="Urt Tarih"
              type="date"
              :allow-editing="false"
            />
            <DxColumn
              data-field="VRI_NUM2"
              caption="Skt Tarih"
              type="date"
              :allow-editing="false"
            />

            <DxColumn
              data-field="SF_MIKTAR"
              caption="Miktar"
              alignment="right"
              format="#,##0.###"
              data-type="number"
              :allow-editing="true"
            ></DxColumn>

            <DxColumn
              data-field="SF_UNIT"
              caption="Birim"
              :allow-editing="false"
            />

            <!-- <DxColumn
              caption="İşlem"
              :width="100"
              alignment="center"
              :fixed="true"
              fixedPosition="right"
              cell-template="settingTemplate"
            /> -->
          </DxDataGrid>
        </div>
      </div>
      <div class="vx-row mt-4">
        <div class="vx-col w-full sm:w-4/12"></div>
        <div class="vx-col w-full sm:w-4/12">
          <vs-button
            color="success"
            class="w-full"
            @click="topluIndirEtiketCikar()"
          >
            Tümünü Etiket Çıkar
          </vs-button>
        </div>
        <div class="vx-col w-full sm:w-4/12">
          <vs-button
            color="danger"
            class="w-full"
            @click="topluStokIndirSend()"
          >
            Tümünü İndir
          </vs-button>
        </div>
      </div>
    </vs-popup>

    <div class="vx-row" style="display: none">
      <div class="vx-col w-full">
        <qr-code
          style="display: none"
          :text="barcode.anlikQr"
          color="#ffffff"
          bg-color="#000000"
          error-level="L"
          ref="qrGenerator"
        ></qr-code>
        <qr-code
          style="display: none"
          :text="barcode.hedefQr"
          color="#ffffff"
          bg-color="#000000"
          error-level="L"
          ref="qrHedef"
        ></qr-code>
        <qr-code
          style="display: none"
          :text="barcode.serinoQr"
          color="#ffffff"
          bg-color="#000000"
          error-level="L"
          ref="serinoqrGenerator"
        ></qr-code>
        <barcode
          v-if="barcode.partiNo"
          style="display: none"
          ref="barcodeGeneratorparti"
          :value="barcode.partiNo"
          tag="img"
          :options="{ format: 'CODE128' }"
        />
        <barcode
          v-if="barcode.eankod"
          style="display: none"
          ref="barcodeGeneratoreankod"
          :value="barcode.eankod"
          tag="img"
          :options="{ format: 'CODE128' }"
        />
        <barcode
          v-if="barcode.uretimTarih"
          style="display: none"
          ref="barcodeGeneratoruretim"
          :value="barcode.uretimTarih"
          tag="img"
          :options="{ format: 'CODE128' }"
        />
        <barcode
          v-if="barcode.sktTarih"
          style="display: none"
          ref="barcodeGeneratorskt"
          :value="barcode.sktTarih"
          tag="img"
          :options="{ format: 'CODE128' }"
        />
        <barcode
          v-if="barcode.toplabarkod"
          style="display: none"
          ref="barcodeGeneratortoplam"
          :value="barcode.toplabarkod"
          tag="img"
          :options="{ format: 'CODE128' }"
        />
        <barcode
          v-if="barcode.altserinoQr"
          style="display: none"
          ref="altserinoqrGenerator"
          :value="barcode.altserinoQr"
          tag="img"
          :options="{ format: 'CODE128' }"
        />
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
  DxSummary,
  DxTotalItem,
  DxKeyboardNavigation,
} from "devextreme-vue/data-grid";
import moment from "moment";
import notify from "devextreme/ui/notify";
import { BTabs, BTab } from "bootstrap-vue";
import DxButton from "devextreme-vue/button";
import { DxItem } from "devextreme-vue/form";
import { DxScrollView } from "devextreme-vue/scroll-view";
import DxCheckBox from "devextreme-vue/check-box";
import DataSource from "devextreme/data/data_source";
import ArrayStore from "devextreme/data/array_store";
import BarcodeCamera from "./camera/cameraComponent.vue";
import DxDateBox from "devextreme-vue/date-box";
import DatePicker from "vue2-datepicker";
import _etiket from "../../components/etiket";
import VueQRCodeComponent from "vue-qr-generator";
import VueBarcode from "@chenfengyuan/vue-barcode";
import * as lang from "vuejs-datepicker/src/locale";
import Datepicker from "vuejs-datepicker";
import vSelect from "vue-select";

function cleanInput(input) {
  // Özel karakterleri temizleme
  return input.replace(/[^a-zA-Z0-9_]/g, "");
}
export default {
  components: {
    DxKeyboardNavigation,
    VueQRCodeComponent,
    barcode: VueBarcode,
    BTabs,
    lang,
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
    DxCheckBox,
    DxScrollView,
    DxDateBox,
    DxSummary,
    DxTotalItem,
    DatePicker,
    Datepicker,
    vSelect,
  },
  data() {
    return {
      listeleButonlariGizliDegil: false,
      durusButonLoading: false,
      vardiyaButonLoading: false,
      uretimToleransYuzdesi: 0,
      username: "",
      kazanSayisi: 0,
      kazanPopup: false,
      kazanMiktar: 0,
      kazanHammadde: 0,
      languages: lang,
      format: "dd/MM/yyyy",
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
      firedataSource: new DataSource({
        store: new ArrayStore({
          data: null,
        }),
      }),
      dataSourceTuketim: new DataSource({
        store: new ArrayStore({
          data: null,
        }),
      }),
      barcodeCode: "",
      // Etiket aralığı
      tuketKontrolPopup: false,
      tuketKontrolArray: new DataSource({
        store: new ArrayStore({
          data: null,
        }),
      }),

      yazdirPopup: false,
      koliyazdirPopup: false,
      selectedEtiketRow: [],
      tuketimKontrolEt: [],
      selectedEtiket: "",
      yazdirtab: true,
      barcode: {
        anlikQr: "",
        partiNo: "bos",
        uretimTarih: "bos",
        sktTarih: "bos",
        barcodeValue: "",
        serinoQr: "",
        eankod: "bos",
        toplabarkod: "bos",
        altserinoQr: "",
        hedefQr: "",
      },
      dataSourceEtiket: new DataSource({
        store: new ArrayStore({
          data: null,
          key: "ID",
        }),
      }),

      //Etiket Aralığı
      uretimBitirPopup: false,
      popupAyar: false,
      popupCamera: false,
      popupAyarBitir: false,
      popupDurusBitir: false,
      popupDurusSec: false,
      popupVardiyaBitir: false,
      popupVardiyaBasla: false,
      popupUretimBildir: false,

      popupVardiyaSecbasla: false,
      pageSizes: [50, 100, 200, 500],
      duruslar: [],
      seciliVardiya: "",
      vardiyalar: [],
      seciliSatir: [],
      iskartaKodlari: [],
      tabIndex: 0,
      tabActive: true,
      lotFormats: null,
      fireSebepleri: null,
      uretimBildir: {
        uretilenMik: 0,
        uretimYeterliStokMik: 0,
        urtDate: new Date(),
        sktDate: new Date(),
        rafomur: 0,
        lotNo: "",
        lotNoFormatli: "",
        lotFormat: "",
        iskartaMik: 0,
        iskartaKod: "",
        fireMik: 0,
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
        isEMriMik: 0,
        yukluHammadde: 0,
      },
      durusTipleri: [],
      seciliDurusTip: "",
      durusAdimlar: [],
      secilidurus: "",
      yanUrun: {
        ihtiyacMik: 0,
        urunAd: "",
        urunKod: "",
        birim: "",
        miktar: 0,
      },
      //
      karsilamaAmbari: 0,
      popupaktifTezgah: false,
      popupOperasyonSec: false,
      operasyonlar: [],
      satirSayisi: 0,
      baslatmaSayisi: 0,
      aktifTezgahlardataSource: new DataSource({
        store: new ArrayStore({
          data: null,
        }),
      }),
      //Uretim Palet Etiketi Koli Barkodu
      koliPaletBarcode: "",
      PaletMusteriKod: "",
      //yetki kontrolü
      yetkiBilgisi: "yok",
      butonyetkiBilgisi: "yok",
      tumStokTuketmeYetkisi: "yok",
      stokIndırme: "yok",
      stokYukleme: "yok",
      //tuketim degis altta
      popupTuketim: false,
      tuketimDegisecekSatir: "",
      tuketimGuncelledataSource: new DataSource({
        store: new ArrayStore({
          data: null,
        }),
      }),
      fazlaTuketimSatirlar: [],
      options: [],
      kriterler: {
        barkod: "",
        kodAdSource: {},
      },
      // Stok kontrol ettigim
      stokKontrol: "",
      stokYuklePopup: false,
      stokindirPopup: false,
      stokYukleArray: [],
      seciliYukluSay: 0,
      stokindirArray: [],
      secilindirSay: 0,
      stokYukleReq: "",
      stokindirReq: "",
      stokindirDataSource: new DataSource({
        store: new ArrayStore({
          data: null,
        }),
      }),
      stokyukleDataSource: new DataSource({
        store: new ArrayStore({
          data: null,
        }),
      }),
      uretimeAraverPopup: false, //Alan 2
      aravermeNedenleri: [],
      seciliAravermeSebep: null,
      //
      calisanBaslatPopup: false,
      calisanBaslatPopup2: false,
      calisanGuncellePopup: false,
      calisanSayisi: 0,
      calisanId: 0,
      //

      personeller: [],
      personelDataSource: new DataSource({
        store: new ArrayStore({
          data: null,
        }),
      }),
      selectedRows: [],
      calisanPersoneller: [],
      personelEkleSource: new DataSource({
        store: new ArrayStore({
          data: null,
        }),
      }),
      newSelectedRows: [],
      vardiyaSelectedRows: [],
      vardiyaPersonelDataSource: new DataSource({
        store: new ArrayStore({
          data: null,
        }),
      }),
      topluStokIndirmeYetkisi: "yok",
      topluStokPopup: false,
      topluStokDataSource: new DataSource({
        store: new ArrayStore({
          data: null,
        }),
      }),
    };
  },

  mounted() {
    this.listeleButonlariGizliKontrol();
    this.vardiyalariGetir();
    this.duruslariGetir();
    this.butonbasmaYetkisi();
    this.tumStokTuketmeYetkisivarmi();
    this.bildirimVermeYetkisi();
    this.malzemeIndirmeYetkisi();
    this.malzemeYuklemeYetkisi();
    this.araNedenleriGetir();
    this.fazlaUretimYuzdesi();
    this.topluStokindirme();
    var user = JSON.parse(localStorage.getItem("UserData"));
    this.username = user.email;
  },

  methods: {
    async listeleButonlariGizliKontrol() {
      var userData = JSON.parse(localStorage.getItem("UserData"));
      var customerIdCode = userData.companies[0].customerId;
      this.$http
        .get("v1/User/GetComponentSettings?Id=" + customerIdCode)
        .then((cevapYetkisi) => {
          var yetkiKontrol = cevapYetkisi.data.data;
          yetkiKontrol.forEach((or) => {
            if (or.key == "OkutTüketButonlariGizle") {
              if (or.value.includes(userData.email)) {
                this.listeleButonlariGizliDegil = false;
              } else {
              this.listeleButonlariGizliDegil = true;  
              }           
            }
          });
        });
    },
    async topluIndirEtiketCikar() {
      var satirlar = this.topluStokDataSource.store()._array;
      if (satirlar.length == 0) {
        notify("Stok Listesi Boş..!", "error", 1500);
        return;
      }

      var etiket = await this.etiketGetir("GetStok25T");
      var prints = [];
      var data = {
        width: 100,
        height: 70,
      };
      var imageUrls = [];
      this.$vs.loading();

      for (var i = 0; i < satirlar.length; i++) {
        var printContent = await this.indirEtiketDuzenle(etiket, satirlar[i]);
        var zplimageLink = await this.zplGetir(printContent);
        imageUrls.push(zplimageLink); // Resimleri listeye ekle

        var htmlticket =
          "<html><head><title>Etiket</title></head><body class='document'><div class='page' style='z-index:5'><div class='subpage' style='z-index:5;margin-top:0'><img style='width:" +
          data.width +
          "mm;height:" +
          data.height +
          "mm' src='@TICKET'></div></div></body><style>body{margin:0;padding:0;background-color:#fafafa;font:12pt Tahoma}.page{width:" +
          data.width +
          "mm;min-height:" +
          data.height +
          "mm;padding:0mm;margin:0mm auto;border-radius:5px;background:#fff;box-shadow:0 0 0 rgba(0,0,0,.1)}.subpage{height:" +
          data.height +
          "mm;outline:1mm #fff solid}@media print{body,html{width:" +
          data.width +
          "mm;height:" +
          data.height +
          "mm}}</style></html>";

        htmlticket = htmlticket.replaceAll("@TICKET", zplimageLink);
        prints.push(htmlticket);
      }

      if (satirlar.length === prints.length) {
        notify("Etiketler Hazırlanıyor..!", "warning", 2000);

        async function loadImage(url, retries = 3) {
          return new Promise((resolve) => {
            const attemptLoad = (attempt) => {
              const img = new Image();
              img.src = url;
              img.onload = () => resolve(url);
              img.onerror = () => {
                console.warn(
                  `Hata! Resim yüklenemedi (Deneme: ${attempt}): ${url}`
                );
                if (attempt < retries) {
                  setTimeout(() => attemptLoad(attempt + 1), 1000); // 1 saniye bekleyip tekrar dene
                } else {
                  console.error(`Resim yüklenemedi, denemeler bitti: ${url}`);
                  resolve(null); // Tüm denemeler başarısız olursa null döndür
                }
              };
            };

            attemptLoad(1); // İlk deneme
          });
        }

        // Tüm resimleri yüklemeyi dene, hata alanları yeniden dene
        await Promise.all(imageUrls.map((url) => loadImage(url)));
        this.$vs.loading.close();
        notify(
          "Etiketler Hazır Yazdırma Penceresi Açılıyor..!",
          "success",
          2000
        );

        // Tüm resimler yüklendiğinde pencereyi aç
        var disp_setting =
          "toolbar=no,location=no,directories=no,menubar=no,scrollbars=no,width=1000,height=1000";
        const myWindow = window.open("", "_blank", disp_setting);
        const htmlContent = `${prints.join("")}`;

        myWindow.document.open();
        myWindow.document.write(htmlContent);
        myWindow.document.close();
      }
    },
    async topluStokIndirSend() {
      // Buraya kontrol Eminmisiz ? ve Yenile aktif edicek...
      var satirlar = this.topluStokDataSource.store()._array;
      if (satirlar.length == 0) {
        notify("Stok Listesi Boş..!", "error", 1500);
        return;
      }
      this.$vs.dialog({
        type: "confirm",
        color: "danger",
        title: `Stok İndir`,
        text: "Tüm Stokları İndirmek istediğinizden eminmisiniz ?",
        acceptText: "Onayla",
        cancelText: "Vazgeç",
        accept: async () => {
          this.$vs.loading();
          var jsonmodel = {
            KARSILAMA_AMBARI: this.seciliSatir.KARSILAMA_AMBARI,
            IS_ISTASYONU: this.seciliSatir.IS_ISTASYONU,
            KODLAR: satirlar,
            TIP: "INDIR",
            OPERASYON: this.seciliSatir.OPERASYON,
          };
          this.$vs.loading();
          try {
            var request = {
              FunctionName: "d7kRun",
              MacroName: "D7KSUP007",
              JsonParams: JSON.stringify(jsonmodel),
              MacroKey: "OperasyonBildirimStokYukleIndir",
            };

            await this.$http
              .post("Com/RunMacroWithAuth", request)
              .then(async (response) => {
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
                this.topluStokPopup = false;
                await this.operasyonYenile();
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
      });
    },
    //Toplu Stokları getirme
    async topluStokGetir() {
      this.topluStokDataSource = new DataSource({
        store: new ArrayStore({
          data: null,
        }),
      });
      var dataArray = this.operasyondataSource.store()._array;
      //this.operasyondataSource.store()._array
      if (!dataArray || dataArray.length === 0) {
        notify("Stok Listesi Boş..!", "error", 1500);
        return;
      } else {
        var karsiAmbarSet = new Set();
        var kodlar = [];

        dataArray.forEach((item) => {
          karsiAmbarSet.add(item.KARSILAMA_AMBARI);
          kodlar.push(item.KOD);
        });

        if (karsiAmbarSet.size === 1) {
          var karsiAmbar = [...karsiAmbarSet][0]; // Tek değer olduğu için alıyoruz

          var request = {
            queryKey: "OperasyonBildirimTopluStokYukleIndir",
            args: [
              {
                key: "@KRITER1",
                value: karsiAmbar.toString(),
              },
              {
                key: "@KRITER2",
                value: "'" + kodlar.join("', '") + "'",
              },
              {
                key: "@KRITER3",
                value: this.seciliSatir.IS_ISTASYONU,
              },
              {
                key: "@KRITER4",
                value: this.seciliSatir.OPERASYON,
              },
            ],
          };
          this.$vs.loading();
          this.$http
            .post("v1/Dynamic/GetAllWithParams", request)
            .then((response) => {
              this.$vs.loading.close();
              if (response.status == 200) {
                notify("Listeleme Başarılı", "success", 1500);
                var satirlar = JSON.parse(response.data.data.dataJson);

                satirlar.forEach((or) => {
                  this.topluStokDataSource
                    .store()
                    .insert(or)
                    .then(() => this.topluStokDataSource.reload());
                });
                this.$vs.loading.close();
                this.topluStokPopup = true;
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
        } else {
          console.error("Hata: KARSILAMA_AMBARI değerleri farklı!");
        }
      }
      return;
    },
    async vardiyaBitirKontrol() {
      this.popupVardiyaBitir = true;
    },
    async uretimTamamlandiKontrol() {
      this.uretimBitirPopup = true;
    },
    // eski ekran mı kontrolü sonrası iş emri çalışabilecekleri listeleyip açıyor
    async vardiyaBaslatYeniden() {
      this.seciliSatir.VARDIYA = this.seciliSatir.LOGO_VARDIYA;
      this.seciliVardiya = this.seciliSatir.LOGO_VARDIYA;

      var cevap = await this.aralikGuncelmi(this.seciliSatir);
      if (cevap.length > 0) {
        this.$vs.notify({
          title: "Hata",
          text: "Sayfa Güncellenmesi Gerekli Sayfayı Yenileyin..!!",
          color: "danger",
          position: "top-center",
        });
      } else {
        this.popupVardiyaSecbasla = true;
        this.calisanSayisi = 0;
      }
    },

    // bütün aşama sonrası vardiya yı başlatıyor
    async vardiyaBaslaEdit() {
      this.vardiyaButonLoading = true;
      if (
        this.calisanSayisi == 0 ||
        this.calisanSayisi == null ||
        this.calisanSayisi < 0
      ) {
        this.$vs.notify({
          title: "Hata",
          text: "Personel Sayısı 0 Olamaz..!!",
          color: "danger",
          position: "top-center",
        });
        this.vardiyaButonLoading = false;
        return;
      }
      this.$vs.loading();
      var request = {
        queryKey: "LogoOperasyonBildirimVardiyaBasla",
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
            key: "@ISEMRINO",
            value: this.seciliSatir.JOBNO,
          },
          {
            key: "@URETIM_MIKTARI",
            value: "0",
          },
          {
            key: "@ISKARTA_MIKTARI",
            value: "0",
          },
          {
            key: "@FIRE_MIKTARI",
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
          {
            key: "@UE_NO",
            value: this.seciliSatir.UE_NO,
          },
          {
            key: "@TEZGAH",
            value: this.seciliSatir.IS_ISTASYONU,
          },
          {
            key: "@OPERASYON",
            value: this.seciliSatir.OPERASYON,
          },
        ],
      };

      this.$http
        .post("v1/Dynamic/GetAllWithParams", request)
        .then(async (response) => {
          this.vardiyaButonLoading = false;
          this.popupVardiyaBasla = false;
          if (response.status == 200) {
            this.$vs.notify({
              title: "Başarılı",
              text: "İşlem Başarılı.",
              color: "success",
              position: "top-center",
            });

            var cevap = JSON.parse(response.data.data.dataJson);
            await this.operasyonDetayYenile();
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
            this.$vs.loading.close();
            this.popupAyar = false;

            var tarih = moment(new Date()).format("DD/MM/YYYY - HH:mm:ss");

            var req = {
              queryKey: "OperasyonPersonelSureBaslat",
              args: [
                {
                  key: "@EVRAKNO",
                  value: this.seciliSatir.UE_NO,
                },
                {
                  key: "@JOBNO",
                  value: this.seciliSatir.JOBNO,
                },
                {
                  key: "@PERSONELSAYISI",
                  value: this.calisanSayisi.toString(),
                },
                {
                  key: "@BASLANGICTARIH",
                  value: tarih,
                },
                {
                  key: "@HAREKETID",
                  value: cevap[0].ID.toString(),
                },
              ],
            };

            this.$http
              .post("v1/Dynamic/GetAllWithParams", req)
              .then((response) => {
                this.popupVardiyaSecbasla = false;
                this.$vs.loading.close();
              })
              .catch((error) => {
                this.vardiyaButonLoading = false;
                this.$vs.loading.close();

                this.$vs.notify({
                  title: "Hata",
                  text: error.response.data,
                  color: "danger",
                  position: "top-center",
                });
              });
          }
        })
        .catch((error) => {
          this.vardiyaButonLoading = false;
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

    async calisanKontrol(jobno) {
      var request = {
        queryKey: "OperasyonPersonelVarmiKontrol",
        args: [
          {
            key: "@JOBNO",
            value: jobno, //"2468"
          },
        ],
      };
      var response = await this.$http.post(
        "v1/Dynamic/GetAllWithParams",
        request
      );
      var cevap = JSON.parse(response.data.data.dataJson);
      return cevap;
    },

    //Eğer iş emrinde personel yoksa ilk giriş yapmak için bu iş emirleri yarım olduğu için olmak zorunda...
    async calisanBildirFirst() {
      if (
        this.calisanSayisi == 0 ||
        this.calisanSayisi == null ||
        this.calisanSayisi < 0
      ) {
        this.$vs.notify({
          title: "Hata",
          text: "Personel Sayısı 0 Olamaz..!!",
          color: "danger",
          position: "top-center",
        });
        return;
      } else {
        this.calisanBaslatPopup2 = false;
      }
    },
    // Eğer çalışan sayısı hali hazırda var ise kullanıyoruz güncellemek için kullanıyor..
    async calisanSayisiGuncelle() {
      if (
        this.calisanSayisi == 0 ||
        this.calisanSayisi == null ||
        this.calisanSayisi < 0
      ) {
        this.$vs.notify({
          title: "Hata",
          text: "Personel Sayısı 0 Olamaz..!!",
          color: "danger",
          position: "top-center",
        });
        return;
      }
      var tarih = moment(new Date()).format("DD/MM/YYYY - HH:mm:ss");
      this.$vs.loading();
      var satirlar = this.selectedRows;
      var request = {
        queryKey: "OperasyonPersonelSayisiGuncelle",
        args: [
          {
            key: "@ID",
            value: this.calisanId.toString(),
          },
          {
            key: "@EVRAKNO",
            value: this.seciliSatir.UE_NO,
          },
          {
            key: "@JOBNO",
            value: this.seciliSatir.JOBNO,
          },
          {
            key: "@PERSONELSAYISI",
            value: this.calisanSayisi.toString(),
          },
          {
            key: "@BITISTARIH",
            value: tarih,
          },
          {
            key: "@BASLANGICTARIH",
            value: tarih,
          },
        ],
      };

      this.$http
        .post("v1/Dynamic/GetAllWithParams", request)
        .then((response) => {
          this.$vs.loading.close();
          if (response.status == 200) {
            this.calisanGuncellePopup = false;
          } else {
            this.$vs.loading.close();
            this.$vs.notify({
              title: "Hata",
              text: "Bir Hata Oluştur..!",
              color: "danger",
              position: "top-center",
            });
            return;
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
    // İş emri başlatırken kullanılıyor..
    async calisanBildir() {
      if (
        this.calisanSayisi == 0 ||
        this.calisanSayisi == null ||
        this.calisanSayisi < 0
      ) {
        this.$vs.notify({
          title: "Hata",
          text: "Personel Sayısı 0 Olamaz..!!",
          color: "danger",
          position: "top-center",
        });
        return;
      } else {
        this.calisanBaslatPopup = false;
        this.vardiyaSec();
      }
    },
    // Çalışan var mı kontrol ediyor ?? varsa güncelleme açıyor yoksa ilk giriş alanı açıyor.
    async calisanlariGetir() {
      this.$vs.loading();
      this.kriterler1 = {
        metin1: this.seciliSatir.JOBNO,
        queryKey: "OperasyonPersonelSayisiGetir",
      };

      this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then((response) => {
          this.$vs.loading.close();
          if (response.status == 200) {
            var satirlar = JSON.parse(response.data.data.dataJson);
            //  console.log(satirlar);
            if (satirlar.length == 0) {
              this.calisanSayisi = 0;
              this.calisanBaslatPopup2 = true;
            } else {
              var satir = satirlar[0];
              this.calisanSayisi = satir.PERSONELSAYISI;
              this.calisanId = satir.ID;
              this.calisanGuncellePopup = true;
            }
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
    // Operasyona başlarken çalışan seçtiriyorum.. Personel sayısı girme kaldırıldı.
    async calisanSec(data) {
      this.calisanBaslatPopup = true;
      this.calisanSayisi = 0;
      this.seciliSatir = data;
    },
    //Vardiya sec Üretim Başlatırken
    // ÜretimBaşlatma 2. adım
    async vardiyaSec() {
      this.$vs.loading.close();
      var cevap = await this.baslatGuncelmi(this.seciliSatir);

      if (cevap.length > 0) {
        this.$vs.loading.close();
        this.$vs.notify({
          title: "Hata",
          text: "Sayfa Güncellenmesi Gerekli Sayfayı Yenileyin..!!",
          color: "danger",
          position: "top-center",
        });
        this.aktifTezgahlardataSource = new DataSource({
          store: new ArrayStore({
            data: null,
          }),
        });
        cevap.forEach((or) => {
          this.aktifTezgahlardataSource
            .store()
            .insert(or)
            .then(() => this.aktifTezgahlardataSource.reload());
        });
        this.satirSayisi = cevap.length;
        this.baslatmaSayisi = cevap[0].BASLATMASAYISI;
        this.popupaktifTezgah = true;
      } else {
        this.seciliSatir.OPERATOR = this.seciliSatir.CALISAN_AD;
        this.seciliSatir.EVRAKNO = this.seciliSatir.UE_NO;
        this.seciliSatir.JOBNO = this.seciliSatir.ISEMRI_NO;
        this.detayGor.operator = this.seciliSatir.OPERATOR;
        this.detayGor.urunKod = this.seciliSatir.ANA_URUN_KODU;
        this.detayGor.urunAd = this.seciliSatir.ANA_URUN_ACIK;
        this.detayGor.istasyonAd = this.seciliSatir.IS_ISTASYONU_ADI;
        this.detayGor.istasyonKod = this.seciliSatir.IS_ISTASYONU;
        this.detayGor.pUretimSure = this.seciliSatir.PLAN_SURE;
        this.detayGor.isEMriMik = this.seciliSatir.UE_PLN_MIKTAR;
        this.detayGor.pUretimMiktar =
          this.seciliSatir.UE_PLN_MIKTAR + " " + this.seciliSatir.BIRIM;
        this.detayGor.urunTur = this.seciliSatir.ANA_URUN_TURU;
        this.detayGor.evrakNo = this.seciliSatir.JOBNO;
        this.detayGor.vardiya = this.seciliSatir.VARDIYA;
        this.detayGor.bakiyeMiktar =
          this.seciliSatir.BAKIYE_MIKTAR.toFixed(2) +
          " " +
          this.seciliSatir.BIRIM;
        this.detayGor.uretilenMiktar =
          this.seciliSatir.URETIM_MIKTARI + " " + this.seciliSatir.BIRIM;
        this.detayGor.kalanSure = this.seciliSatir.KALAN_SURE;
        this.detayGor.toplamDurusSure = this.seciliSatir.TOPLAM_DURUS_SURE;
        this.detayGor.toplamHazirlikSure =
          this.seciliSatir.TOPLAM_HAZIRLIK_SURE;
        this.detayGor.toplamuretimSure = this.seciliSatir.TOPLAM_URETIM_SURE;
        this.detayGor.plBaslamaTarih = this.seciliSatir.PL_BSL_TRH;
        this.detayGor.plBitisTarih = this.seciliSatir.PL_BTS_TRH;
        this.detayGor.plSure = this.seciliSatir.PLAN_SURE;

        // Kontrol yapıcam
        this.kriterler1 = {
          metin1: this.seciliSatir.JOBNO,
          queryKey: "LogoOperasyonBildirimTuketilmesiGerekenHammaddeler",
        };
        await this.$http
          .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
          .then(async (response) => {
            if (response.status == 200) {
              var satirlar = JSON.parse(response.data.data.dataJson);
              var sendIn = "";
              for (var i = 0; i < satirlar.length; i++) {
                // Kullanıcı girişini temizleme
                var cleanedInput = cleanInput(satirlar[i].KOD);
                // Temizlenmiş girişi SQL IN sorgusuna ekleme
                sendIn += "'" + cleanedInput + "',";
              }
              // Son virgülü kaldırma
              sendIn = sendIn.slice(0, -1);
              this.kriterler2 = {
                metin1: this.seciliSatir.IS_ISTASYONU,
                metin2: sendIn,
                queryKey: "TezgahinStokKontrol",
              };
              await this.$http
                .post("v1/Dynamic/GetQueryReplaceData", this.kriterler2)
                .then((response) => {
                  if (response.status == 200) {
                    var satirlar = JSON.parse(response.data.data.dataJson);
                    this.tuketKontrolArray = new DataSource({
                      store: new ArrayStore({
                        data: null,
                      }),
                    });
                    if (satirlar.length > 0) {
                      satirlar.forEach((or) => {
                        this.tuketKontrolArray
                          .store()
                          .insert(or)
                          .then(() => this.tuketKontrolArray.reload());
                      });
                      this.tuketKontrolPopup = true;
                      return;
                    } else {
                      this.uretimBasla();
                    }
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
      }
    },

    // Üretim Başlat Alanı
    async uretimBasla() {
      this.seciliSatir.VARDIYA = this.seciliSatir.LOGO_VARDIYA;
      this.seciliVardiya = this.seciliSatir.LOGO_VARDIYA;

      if (this.seciliVardiya == "" || this.seciliVardiya == null) {
        this.$vs.notify({
          title: "Hata",
          text: "Önce Vardiya Seçiniz",
          color: "danger",
          position: "top-center",
        });
        return;
      }
      var baslangicTarihi = new Date();

      this.$vs.loading();

      var request = {
        queryKey: "LogoOperasyonBildirimUretimBasla",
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
            key: "@ISEMRINO",
            value: this.seciliSatir.JOBNO,
          },
          {
            key: "@VARDIYA_STATU",
            value: "",
          },
          {
            key: "@URETIM_MIKTARI",
            value: "0",
          },
          {
            key: "@ISKARTA_MIKTARI",
            value: "0",
          },
          {
            key: "@FIRE_MIKTARI",
            value: "0",
          },
          {
            key: "@BASLANGICTARIH",
            value: moment(baslangicTarihi).format("DD/MM/YYYY - HH:mm:ss"),
          },
          {
            key: "@BITISTARIH",
            value: "",
          },
          {
            key: "@STATU",
            value: "U",
          },
          {
            key: "@VARDIYA",
            value: this.seciliSatir.VARDIYA,
          },
          {
            key: "@OPERATOR",
            value: this.seciliSatir.CALISAN_AD,
          },
          {
            key: "@DURSEBEPAD",
            value: "",
          },
          {
            key: "@DURSEBEPKOD",
            value: "",
          },
          {
            key: "@UE_NO",
            value: this.seciliSatir.UE_NO,
          },
          {
            key: "@TEZGAH",
            value: this.seciliSatir.IS_ISTASYONU,
          },
          {
            key: "@OPERASYON",
            value: "01",
          },
        ],
      };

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

            if (this.seciliSatir.IS_ISTASYONU != undefined) {
              if (this.seciliSatir.IS_ISTASYONU != null) {
                if (this.seciliSatir.IS_ISTASYONU.trim() == "FASON") {
                  this.fasonBaslat(baslangicTarihi);
                }
              }
            }

            var cevap = JSON.parse(response.data.data.dataJson);
            this.operasyonDetayYenile();
            this.dataSource.store()._array.forEach((a) => {
              if (a.ISEMRI_NO == this.seciliSatir.ISEMRI_NO) {
                a.SATIRID = cevap[0].ID;
                a.STATU = "U";
                this.seciliSatir.STATU = "U";
                this.seciliSatir.VARDIYA_STATU = "";
                this.seciliSatir.SATIRID = cevap[0].ID;
                a.BASLANGICTARIH = moment(new Date()).format(
                  "DD/MM/YYYY - HH:mm:ss"
                );
              }
            });
            if (this.tabIndex == 0) {
              this.tabIndex = 1;
            }
            var newRequest = {
              queryKey: "OperasyonPersonelSureBaslat",
              args: [
                {
                  key: "@EVRAKNO",
                  value: this.seciliSatir.UE_NO,
                },
                {
                  key: "@JOBNO",
                  value: this.seciliSatir.JOBNO,
                },
                {
                  key: "@PERSONELSAYISI",
                  value: this.calisanSayisi.toString(),
                },
                {
                  key: "@BASLANGICTARIH",
                  value: moment(baslangicTarihi).format(
                    "DD/MM/YYYY - HH:mm:ss"
                  ),
                },
                {
                  key: "@HAREKETID",
                  value: cevap[0].ID.toString(),
                },
              ],
            };

            this.$http
              .post("v1/Dynamic/GetAllWithParams", newRequest)
              .then((response) => {})
              .catch((error) => {
                this.$vs.notify({
                  title: "Hata",
                  text: error.response.data,
                  color: "danger",
                  position: "top-center",
                });
                this.$vs.loading.close();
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

    //Fason Başlangıç Süresi Aktarıldı
    async fasonBaslat(baslangicTarihi) {
      const sqlDatetime = moment(baslangicTarihi).format("YYYY-MM-DD HH:mm:ss");
      const sqlDatetimeLast = moment(baslangicTarihi)
        .add(1, "hours")
        .format("YYYY-MM-DD HH:mm:ss");
      const duration = 60; /// 1 saat aralık veriyorum bunun bir önemi yok fason da 1 saat aralık verdik yeter dediler
      this.kriterler1 = {
        metin1: this.seciliSatir.JOBNO.toString(),
        metin2: sqlDatetime,
        metin3: sqlDatetimeLast,
        metin4: duration.toString(),
        metin5: this.seciliSatir.EVRAKNO,
        queryKey: "FasonLogoIsEmriBaslangıcTarihGuncelle",
      };

      await this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then(async (response) => {
          if (response.status == 200) {
            this.$vs.notify({
              title: "Başarılı",
              text: "Fason Başlangıç Süresi aktarıldı...",
              color: "success",
              position: "top-center",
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
    },
    async durusTipSec() {
      this.durusAdimlar = [];
      this.secilidurus = "";
      this.duruslar.forEach((s) => {
        if (s.SPECODE == this.seciliDurusTip) {
          this.durusAdimlar.push(s);
        }
      });
    },

    async indirEtiketCikar(data) {
      var etiket = await this.etiketGetir("GetStok25T");
      var printContent = await this.indirEtiketDuzenle(etiket, data);
      printContent = printContent.replaceAll(" ", "");

      var zplimageLink = await this.zplGetir(printContent);

      var htmlticket =
        "<html><head><title>Etiket</title></head><body class='document'><div class='page' style='z-index:5'><div class='subpage' style='z-index:5;margin-top:0'><img style='width:98mm;height:68mm' src='@TICKET'></div></div></body><style>body{margin:0;padding:0;background-color:#fafafa;font:12pt Tahoma}.page{width:98mm;min-height:68mm;padding:0mm;margin:0mm auto;border-radius:5px;background:#fff;box-shadow:0 0 0 rgba(0,0,0,.1)}.subpage{height:70mm;outline:1mm #fff solid}@media print{body,html{width:100mm;height:70mm}}</style></html>";
      htmlticket = htmlticket.replaceAll("@TICKET", zplimageLink);

      var disp_setting =
        "toolbar=no,location=no,directories=no,menubar=no, scrollbars=no,width=1000, height=1000";
      var myWindow = window.open("", "", disp_setting);
      myWindow.document.open();
      myWindow.document.write(htmlticket);
      myWindow.document.close();
      myWindow.focus();
    },
    async zplGetir(etiketLabel) {
      return (
        "http://api.labelary.com/v1/printers/6dpmm/labels/5.3x3.55/0/" +
        etiketLabel
      );
    },
    async indirEtiketDuzenle(etiket, satir) {
      etiket = etiket.replaceAll(
        "@SeriNo",
        satir.SERINO == undefined ? "" : satir.SERINO
      );
      etiket = etiket.replaceAll(
        "RefQrValue",
        satir.SERINO == undefined ? "" : satir.SERINO
      );

      etiket = etiket.replaceAll(
        "RefBarcodeValue",
        satir.SERINO == undefined ? "" : satir.SERINO
      );
      etiket = etiket.replaceAll(
        "@ProductCode",
        satir.KOD == undefined ? "" : satir.KOD
      );
      etiket = etiket.replaceAll(
        "@Ref03",
        satir.VRI_NUM2 == undefined
          ? ""
          : moment(satir.VRI_NUM2).format("YYYY-MM-DD")
      );
      etiket = etiket.replaceAll(
        "@Ref06",
        satir.LOTNUMBER == undefined ? "" : satir.LOTNUMBER
      );

      etiket = etiket.replaceAll(
        "@Ref04",
        satir.SF_MIKTAR == undefined ? "" : satir.SF_MIKTAR
      );
      etiket = etiket.replaceAll(
        "@Ref05",
        satir.SF_UNIT == undefined ? "" : satir.SF_UNIT
      );
      if (satir.AD != undefined) {
        if (satir.AD.length > 27) {
          var ilkParca = satir.AD.substring(0, 27);
          var ikinciParca = satir.AD.substring(27);
          etiket = etiket.replaceAll(
            "@RefLong01",
            ilkParca == undefined ? "" : ilkParca
          );
          etiket = etiket.replaceAll(
            "@RefLong02",
            ikinciParca == undefined ? "" : ikinciParca
          );
        } else {
          etiket = etiket.replaceAll(
            "@RefLong01",
            satir.AD == undefined ? "" : satir.AD
          );
          etiket = etiket.replaceAll(
            "@RefLong02",
            satir.AD == undefined ? "" : satir.AD
          );
        }
      }
      etiket = etiket.replace("İ", "I"); // İ harfi -> I harfi
      etiket = etiket.replace("Ğ", "G"); // ğ harfi -> g harfi
      etiket = etiket.replace("Ü", "U"); // ü harfi -> u harfi
      etiket = etiket.replace("Ş", "S"); // ş harfi -> s harfi
      etiket = etiket.replace("Ç", "C"); // ç harfi -> c harfi
      etiket = etiket.replace("Ö", "O"); // ö harfi -> o harfi
      return etiket;
    },
    // hem update hem insert kontrolu
    async aralikGuncelmi(data) { 
      var request = {
        queryKey: "LogoOperasyonBildirimCiftlemeAra",
        args: [
          {
            key: "@ID",
            value: data.SATIRID.toString(), //"2468"
          },
          {
            key: "@TEZGAH",
            value: data.IS_ISTASYONU.trim(),
          },
          {
            key: "@OPERASYON",
            value: data.OPERASYON,
          },
        ],
      };
      var response = await this.$http.post(
        "v1/Dynamic/GetAllWithParams",
        request
      );
      var cevap = JSON.parse(response.data.data.dataJson);
      return cevap;
    },
    async baslatGuncelmi(data) {
      this.$vs.loading.close();
      var request = {
        queryKey: "LogoOperasyonBildirimCiftlemeBaslangic",
        args: [
          {
            key: "@TEZGAH",
            value: data.IS_ISTASYONU.trim(),
          },
        ],
      };
      var response = await this.$http.post(
        "v1/Dynamic/GetAllWithParams",
        request
      );
      var cevap = JSON.parse(response.data.data.dataJson);
      return cevap;
    },
    //
    //

    // Üretime Ara Verme Alan 7
    async uretimeAravermethod() {
      this.uretimeAraverPopup = true;
      this.seciliAravermeSebep = null;
    },
    async uretimeAraVer() {
      var cevap = await this.aralikGuncelmi(this.seciliSatir);

      if (this.seciliAravermeSebep == null || this.seciliAravermeSebep == "") {
        this.$vs.notify({
          title: "Hata",
          text: "Lütfen ara verme nedeni seçiniz..!",
          color: "danger",
          position: "top-center",
        });
        return;
      }

      if (cevap.length > 0) {
        this.$vs.notify({
          title: "Hata",
          text: "Sayfa Güncellenmesi Gerekli Sayfayı Yenileyin..!!",
          color: "danger",
          position: "top-center",
        });
      } else {
        var request = {
          queryKey: "LogoOperasyonBildirimUretimeAraVer",
          args: [
            {
              key: "@ID",
              value: this.seciliSatir.SATIRID.toString(),
            },
            {
              key: "@STATU",
              value: "B",
            },
            {
              key: "@BITISTARIH",
              value: moment(new Date()).format("DD/MM/YYYY - HH:mm:ss"),
            },
            {
              key: "@DURSEBEPAD",
              value: this.seciliAravermeSebep.AD,
            },
            {
              key: "@DURSEBEPKOD",
              value: this.seciliAravermeSebep.KOD,
            },
          ],
        };
        this.$vs.loading();
        this.$http
          .post("v1/Dynamic/GetAllWithParams", request)
          .then(async (response) => {
            this.popupVardiyaBitir = false;
            if (response.status == 200) {
              await this.operasyonDetayYenile();
              this.uretimeAraverPopup = false;
              this.dataSource.store()._array.forEach((a) => {
                if (a.SATIRID == this.seciliSatir.SATIRID) {
                  a.STATU = "B";
                  a.BITISTARIH = moment(new Date()).format(
                    "DD/MM/YYYY - HH:mm:ss"
                  );
                }
              });
            }
            this.$vs.loading.close();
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
      }
    },
    async uretimiYenidenBaslat() {
      this.seciliSatir.VARDIYA = this.seciliSatir.LOGO_VARDIYA;
      this.seciliVardiya = this.seciliSatir.LOGO_VARDIYA;

      if (this.seciliVardiya == "" || this.seciliVardiya == null) {
        this.$vs.notify({
          title: "Hata",
          text: "Önce Vardiya Seçiniz",
          color: "danger",
          position: "top-center",
        });
        return;
      }
      var baslangicTarihi = new Date();
      this.$vs.loading();

      var request = {
        queryKey: "LogoOperasyonBildirimUretimBasla",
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
            key: "@ISEMRINO",
            value: this.seciliSatir.JOBNO,
          },
          {
            key: "@VARDIYA_STATU",
            value: "",
          },
          {
            key: "@URETIM_MIKTARI",
            value: "0",
          },
          {
            key: "@ISKARTA_MIKTARI",
            value: "0",
          },
          {
            key: "@FIRE_MIKTARI",
            value: "0",
          },
          {
            key: "@BASLANGICTARIH",
            value: moment(baslangicTarihi).format("DD/MM/YYYY - HH:mm:ss"),
          },
          {
            key: "@BITISTARIH",
            value: "",
          },
          {
            key: "@STATU",
            value: "U",
          },
          {
            key: "@VARDIYA",
            value: this.seciliSatir.VARDIYA,
          },
          {
            key: "@OPERATOR",
            value: this.seciliSatir.CALISAN_AD,
          },
          {
            key: "@DURSEBEPAD",
            value: "",
          },
          {
            key: "@DURSEBEPKOD",
            value: "",
          },
          {
            key: "@UE_NO",
            value: this.seciliSatir.UE_NO,
          },
          {
            key: "@TEZGAH",
            value: this.seciliSatir.IS_ISTASYONU,
          },
          {
            key: "@OPERASYON",
            value: this.seciliSatir.OPERASYON,
          },
        ],
      };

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

            var cevap = JSON.parse(response.data.data.dataJson);
            this.operasyonDetayYenile();
            if (this.seciliSatir.IS_ISTASYONU != undefined) {
              if (this.seciliSatir.IS_ISTASYONU != null) {
                if (this.seciliSatir.IS_ISTASYONU.trim() == "FASON") {
                  this.fasonBaslat(baslangicTarihi);
                }
              }
            }
            this.dataSource.store()._array.forEach((a) => {
              if (a.ISEMRI_NO == this.seciliSatir.ISEMRI_NO) {
                a.SATIRID = cevap[0].ID;
                a.STATU = "U";

                this.seciliSatir.STATU = "U";
                this.seciliSatir.VARDIYA_STATU = "";
                this.seciliSatir.SATIRID = cevap[0].ID;
                a.BASLANGICTARIH = moment(new Date()).format(
                  "DD/MM/YYYY - HH:mm:ss"
                );
              }
            });

            var newRequest = {
              queryKey: "OperasyonPersonelSureBaslat",
              args: [
                {
                  key: "@EVRAKNO",
                  value: this.seciliSatir.UE_NO,
                },
                {
                  key: "@JOBNO",
                  value: this.seciliSatir.JOBNO,
                },
                {
                  key: "@PERSONELSAYISI",
                  value: this.calisanSayisi.toString(),
                },
                {
                  key: "@BASLANGICTARIH",
                  value: moment(baslangicTarihi).format(
                    "DD/MM/YYYY - HH:mm:ss"
                  ),
                },
                {
                  key: "@HAREKETID",
                  value: cevap[0].ID.toString(),
                },
              ],
            };

            this.$http
              .post("v1/Dynamic/GetAllWithParams", newRequest)
              .then((response) => {})
              .catch((error) => {
                this.$vs.notify({
                  title: "Hata",
                  text: error.response.data,
                  color: "danger",
                  position: "top-center",
                });
                this.$vs.loading.close();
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
    //Eğer Bir tezgah da aktif iş varsa maks 3 işe kadar başlatma yapabilir
    //Boş Tezgahları Getir Yeni Üretim Başlat Butonu
    async yeniUretimBaslaOperasyonSec() {
      var request = {
        queryKey: "LogoOperasyonBildirimOperasyonlariGetir",
        args: [
          {
            key: "@TEZGAH",
            value: this.seciliSatir.IS_ISTASYONU.trim(),
          },
        ],
      };
      await this.$http
        .post("v1/Dynamic/GetAllWithParams", request)
        .then((response) => {
          if (response.status == 200) {
            var cevap = JSON.parse(response.data.data.dataJson);
            //  console.log(cevap);
            this.operasyonlar = cevap;
            this.popupaktifTezgah = false;
            this.popupOperasyonSec = true;
          }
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

    async yinedeUretimBaslat(operasyonKOD) {
      this.popupOperasyonSec = false;

      this.seciliSatir.OPERATOR = this.seciliSatir.CALISAN_AD;
      this.seciliSatir.EVRAKNO = this.seciliSatir.UE_NO;
      this.seciliSatir.JOBNO = this.seciliSatir.ISEMRI_NO;

      this.detayGor.operator = this.seciliSatir.OPERATOR;
      this.detayGor.urunKod = this.seciliSatir.ANA_URUN_KODU;
      this.detayGor.urunAd = this.seciliSatir.ANA_URUN_ACIK;
      this.detayGor.istasyonAd = this.seciliSatir.IS_ISTASYONU_ADI;
      this.detayGor.istasyonKod = this.seciliSatir.IS_ISTASYONU;
      this.detayGor.pUretimSure = this.seciliSatir.PLAN_SURE;
      this.detayGor.isEMriMik = this.seciliSatir.UE_PLN_MIKTAR;
      this.detayGor.pUretimMiktar =
        this.seciliSatir.UE_PLN_MIKTAR + " " + this.seciliSatir.BIRIM;
      this.detayGor.urunTur = this.seciliSatir.ANA_URUN_TURU;
      this.detayGor.evrakNo = this.seciliSatir.JOBNO;
      this.detayGor.vardiya = this.seciliSatir.VARDIYA;
      this.detayGor.bakiyeMiktar =
        this.seciliSatir.BAKIYE_MIKTAR.toFixed(2) +
        " " +
        this.seciliSatir.BIRIM;
      this.detayGor.uretilenMiktar =
        this.seciliSatir.URETIM_MIKTARI + " " + this.seciliSatir.BIRIM;

      this.detayGor.kalanSure = this.seciliSatir.KALAN_SURE;
      this.detayGor.toplamDurusSure = this.seciliSatir.TOPLAM_DURUS_SURE;
      this.detayGor.toplamHazirlikSure = this.seciliSatir.TOPLAM_HAZIRLIK_SURE;
      this.detayGor.toplamuretimSure = this.seciliSatir.TOPLAM_URETIM_SURE;
      this.detayGor.plBaslamaTarih = this.seciliSatir.PL_BSL_TRH;
      this.detayGor.plBitisTarih = this.seciliSatir.PL_BTS_TRH;
      this.detayGor.plSure = this.seciliSatir.PLAN_SURE;
      this.yeniUretimBaslat(operasyonKOD);
    },
    async yeniUretimBaslat(operasyonKOD) {
      this.seciliSatir.VARDIYA = this.seciliSatir.LOGO_VARDIYA;
      this.seciliVardiya = this.seciliSatir.LOGO_VARDIYA;

      if (this.seciliVardiya == "" || this.seciliVardiya == null) {
        this.$vs.notify({
          title: "Hata",
          text: "Önce Vardiya Seçiniz",
          color: "danger",
          position: "top-center",
        });
        return;
      }
      var baslangicTarihi = new Date();
      this.$vs.loading();

      var request = {
        queryKey: "LogoOperasyonBildirimUretimBasla",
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
            key: "@ISEMRINO",
            value: this.seciliSatir.JOBNO,
          },
          {
            key: "@VARDIYA_STATU",
            value: "",
          },
          {
            key: "@URETIM_MIKTARI",
            value: "0",
          },
          {
            key: "@ISKARTA_MIKTARI",
            value: "0",
          },
          {
            key: "@FIRE_MIKTARI",
            value: "0",
          },
          {
            key: "@BASLANGICTARIH",
            value: moment(baslangicTarihi).format("DD/MM/YYYY - HH:mm:ss"),
          },
          {
            key: "@BITISTARIH",
            value: "",
          },
          {
            key: "@STATU",
            value: "U",
          },
          {
            key: "@VARDIYA",
            value: this.seciliSatir.VARDIYA,
          },
          {
            key: "@OPERATOR",
            value: this.seciliSatir.CALISAN_AD,
          },
          {
            key: "@DURSEBEPAD",
            value: "",
          },
          {
            key: "@DURSEBEPKOD",
            value: "",
          },
          {
            key: "@UE_NO",
            value: this.seciliSatir.UE_NO,
          },
          {
            key: "@TEZGAH",
            value: this.seciliSatir.IS_ISTASYONU,
          },
          {
            key: "@OPERASYON",
            value: operasyonKOD,
          },
        ],
      };

      this.$http
        .post("v1/Dynamic/GetAllWithParams", request)
        .then(async (response) => {
          this.$vs.loading.close();
          this.$vs.notify({
            title: "Başarılı",
            text: "İşlem Başarılı.",
            color: "success",
            position: "top-center",
          });
          var cevap = JSON.parse(response.data.data.dataJson);
          if (this.seciliSatir.IS_ISTASYONU != undefined) {
            if (this.seciliSatir.IS_ISTASYONU != null) {
              if (this.seciliSatir.IS_ISTASYONU.trim() == "FASON") {
                //Fason Süre Girişi
                this.fasonBaslat(baslangicTarihi);
              }
            }
          }
          this.dataSource.store()._array.forEach((a) => {
            if (a.ISEMRI_NO == this.seciliSatir.ISEMRI_NO) {
              a.SATIRID = cevap[0].ID;
              a.STATU = "U";
              this.seciliSatir.STATU = "U";
              this.seciliSatir.VARDIYA_STATU = "";
              this.seciliSatir.SATIRID = cevap[0].ID;
              a.BASLANGICTARIH = moment(new Date()).format(
                "DD/MM/YYYY - HH:mm:ss"
              );
            }
          });
          this.operasyonDetayYenile();
          var newRequest = {
            queryKey: "OperasyonPersonelSureBaslat",
            args: [
              {
                key: "@EVRAKNO",
                value: this.seciliSatir.UE_NO,
              },
              {
                key: "@JOBNO",
                value: this.seciliSatir.JOBNO,
              },
              {
                key: "@PERSONELSAYISI",
                value: this.calisanSayisi.toString(),
              },
              {
                key: "@BASLANGICTARIH",
                value: moment(baslangicTarihi).format("DD/MM/YYYY - HH:mm:ss"),
              },
              {
                key: "@HAREKETID",
                value: cevap[0].ID.toString(),
              },
            ],
          };

          this.$http
            .post("v1/Dynamic/GetAllWithParams", newRequest)
            .then((response) => {
              if (this.tabIndex == 0) {
                this.tabIndex = 1;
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

    // Yeni tip Üretim Başlat Şekli eklendi ilk başlatma her zaman 01 gidiyor
    //
    //
    async tuketimKontrolTumunuindir() {
      var satirlar = this.tuketKontrolArray.store()._array;
      var jsonmodel = {
        KARSILAMA_AMBARI: this.seciliSatir.KARSILAMA_AMBARI,
        IS_ISTASYONU: this.seciliSatir.IS_ISTASYONU,
        KODLAR: satirlar,
        TIP: "INDIR",
        OPERASYON: this.seciliSatir.OPERASYON,
      };
      this.$vs.loading();
      try {
        var request = {
          FunctionName: "d7kRun",
          MacroName: "D7KSUP007",
          JsonParams: JSON.stringify(jsonmodel),
          MacroKey: "OperasyonBildirimStokYukleIndir",
        };

        await this.$http
          .post("Com/RunMacroWithAuth", request)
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
            this.tuketKontrolPopup = false;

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
    // 01.11.2023 tarihinde yaptım
    indirSelectionChanged({ selectedRowKeys, selectedRowsData }) {
      var cleanKeyList = [];
      var satirlar = selectedRowsData;
      this.secilindirSay = 0;
      for (var i = 0; i < satirlar.length; i++) {
        cleanKeyList.push(satirlar[i]);
        this.secilindirSay =
          Number(satirlar[i].SF_MIKTAR) + Number(this.secilindirSay);
      }
      this.stokindirArray = cleanKeyList;
    },
    async satirIndirMiktarKontrol(e) {
      var satir = e.data;

      if (satir.SF_MIKTAR > satir.KONTROLMIKTAR || satir.SF_MIKTAR == 0) {
        notify(
          "Stok Miktarından Büyük Olamaz, Yetersiz Stok Miktarı",
          "error",
          2000
        );
        satir.SF_MIKTAR = satir.KONTROLMIKTAR;
        return;
      }
    },
    async stokindir(data) {
      var satir = data;
      this.secilindirSay = 0;
      this.stokindirDataSource = new DataSource({
        store: new ArrayStore({
          data: null,
        }),
      });
      this.stokindirReq = satir;
      var request = {
        queryKey: "OperasyonBildirimStokYukleIndir",
        args: [
          {
            key: "@KRITER1",
            value: satir.KARSILAMA_AMBARI.toString(),
          },
          {
            key: "@KRITER2",
            value: satir.KOD,
          },
          {
            key: "@KRITER3",
            value: "INDIR",
          },
          {
            key: "@KRITER4",
            value: this.seciliSatir.IS_ISTASYONU,
          },
          {
            key: "@KRITER5",
            value: this.seciliSatir.OPERASYON,
          },
        ],
      };
      this.$vs.loading();
      this.$http
        .post("v1/Dynamic/GetAllWithParams", request)
        .then((response) => {
          this.$vs.loading.close();
          if (response.status == 200) {
            notify("Listeleme Başarılı", "success", 1500);
            var satirlar = JSON.parse(response.data.data.dataJson);
            satirlar.forEach((or) => {
              or.KONTROLMIKTAR = or.SF_MIKTAR;
              this.stokindirDataSource
                .store()
                .insert(or)
                .then(() => this.stokindirDataSource.reload());
            });
            this.$vs.loading.close();
            this.stokindirPopup = true;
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
    async stokindirSend() {
      if (this.stokindirArray.length == 0) {
        notify("Yüklenecek Satır Seçilmedi..!", "error", 2500);
        return;
      }

      var jsonmodel = {
        KARSILAMA_AMBARI: this.stokindirReq.KARSILAMA_AMBARI,
        IS_ISTASYONU: this.seciliSatir.IS_ISTASYONU,
        KODLAR: this.stokindirArray,
        TIP: "INDIR",
        OPERASYON: this.seciliSatir.OPERASYON,
      };
      this.$vs.loading();
      try {
        var request = {
          FunctionName: "d7kRun",
          MacroName: "D7KSUP007",
          JsonParams: JSON.stringify(jsonmodel),
          MacroKey: "OperasyonBildirimStokYukleIndir",
        };

        await this.$http
          .post("Com/RunMacroWithAuth", request)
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
            this.stokindirPopup = false;
            this.tukelilmesiGerekenMalzemeler();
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
    //
    ///
    async satirYukleMiktarKontrol(e) {
      var satir = e.data;
      if (satir.SF_MIKTAR > satir.KONTROLMIKTAR || satir.SF_MIKTAR == 0) {
        notify(
          "Stok Miktarından Büyük Olamaz, Yetersiz Stok Miktarı",
          "error",
          2000
        );
        satir.SF_MIKTAR = satir.KONTROLMIKTAR;
        return;
      }
    },
    yukleSelectionChanged({ selectedRowKeys, selectedRowsData }) {
      var cleanKeyList = [];
      var satirlar = selectedRowsData;
      this.seciliYukluSay = 0;
      for (var i = 0; i < satirlar.length; i++) {
        cleanKeyList.push(satirlar[i]);
        this.seciliYukluSay =
          Number(satirlar[i].SF_MIKTAR) + Number(this.seciliYukluSay);
      }
      this.stokYukleArray = cleanKeyList;
    },
    async stokYukle(data) {
      if (
        this.seciliSatir.OPERASYON == "" ||
        this.seciliSatir.OPERASYON == null
      ) {
        notify(
          "Operasyon Boş Olamaz.. D7K Sistem Yöneticisi ile Görüşün...",
          "error",
          3000
        );

        return;
      }

      var satir = data;
      this.seciliYukluSay = 0;

      if (satir.YUKLEME_IZIN == 0) {
        notify("Bu Kod'lu Üründe Yükleme İzni Bulunmuyor...", "error", 2500);
        return;
      }

      this.stokyukleDataSource = new DataSource({
        store: new ArrayStore({
          data: null,
        }),
      });
      this.stokYukleReq = satir;
      var request = {
        queryKey: "OperasyonBildirimStokYukleIndir",
        args: [
          {
            key: "@KRITER1",
            value: satir.KARSILAMA_AMBARI.toString(),
          },
          {
            key: "@KRITER2",
            value: satir.KOD,
          },
          {
            key: "@KRITER3",
            value: "YUKLE",
          },
          {
            key: "@KRITER4",
            value: this.seciliSatir.IS_ISTASYONU,
          },
          {
            key: "@KRITER5",
            value: this.seciliSatir.OPERASYON,
          },
        ],
      };
      this.$vs.loading();
      this.$http
        .post("v1/Dynamic/GetAllWithParams", request)
        .then((response) => {
          this.$vs.loading.close();
          if (response.status == 200) {
            notify("Listeleme Başarılı", "success", 1500);
            var satirlar = JSON.parse(response.data.data.dataJson);
            satirlar.forEach((or) => {
              or.KONTROLMIKTAR = or.SF_MIKTAR;
              this.stokyukleDataSource
                .store()
                .insert(or)
                .then(() => this.stokyukleDataSource.reload());
            });
            this.$vs.loading.close();
            this.stokYuklePopup = true;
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
    async stokYukleSend() {
      if (this.stokYukleArray.length == 0) {
        notify("Yüklenecek Satır Seçilmedi..!", "error", 2500);
        return;
      }

      var jsonmodel = {
        KARSILAMA_AMBARI: this.stokYukleReq.KARSILAMA_AMBARI,
        IS_ISTASYONU: this.seciliSatir.IS_ISTASYONU,
        KODLAR: this.stokYukleArray,
        TIP: "YUKLE",
        OPERASYON: this.seciliSatir.OPERASYON,
      };
      this.$vs.loading();
      try {
        var request = {
          FunctionName: "d7kRun",
          MacroName: "D7KSUP007",
          JsonParams: JSON.stringify(jsonmodel),
          MacroKey: "OperasyonBildirimStokYukleIndir",
        };

        await this.$http
          .post("Com/RunMacroWithAuth", request)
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
            this.stokYuklePopup = false;
            this.tukelilmesiGerekenMalzemeler();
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
    //Barkod çıkışı Stok Yükleme
    async stokKontrolEt() {
      if (
        this.seciliSatir.OPERASYON == "" ||
        this.seciliSatir.OPERASYON == null
      ) {
        notify(
          "Operasyon Boş Olamaz.. D7K Sistem Yöneticisi ile Görüşün...",
          "error",
          3000
        );
        this.stokKontrol = "";
        return;
      }
      if (this.stokKontrol.length >= 13) {
        // devam edecek
      } else {
        return;
      }
      var satirlar = this.operasyondataSource.store()._array;
      var satir = [];

      for (var i = 0; i < satirlar.length; i++) {
        var KOD = {
          KOD: satirlar[i].KOD,
        };
        satir.push(KOD);
        if (satirlar[i].KARSILAMA_AMBARI > 0) {
          this.karsilamaAmbari = satirlar[i].KARSILAMA_AMBARI;
        }
      }
      var jsonmodel = {
        SERINO: this.stokKontrol.trim(),
        KARSILAMA_AMBARI: this.karsilamaAmbari,
        KODLAR: satir,
        IS_ISTASYONU: this.seciliSatir.IS_ISTASYONU,
        OPERASYON: this.seciliSatir.OPERASYON,
      };

      try {
        var request = {
          FunctionName: "d7kRun",
          MacroName: "D7KSUP007",
          JsonParams: JSON.stringify(jsonmodel),
          MacroKey: "OperasyonBildirimBarkodCikis",
        };

        await this.$http
          .post("Com/RunMacroWithAuth", request)
          .then((response) => {
            if (response.status == 200) {
              if (response.data.succeeded == false) {
                this.stokKontrol = "";
                this.$vs.loading.close();
                return;
              }
            } else {
            }
            this.stokKontrol = "";
            this.$vs.loading.close();
            this.tukelilmesiGerekenMalzemeler();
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
    // 01.11.2023 tarihinde Bitti
    async kazanMikGonder() {
      if (this.kazanSayisi == "" || this.kazanSayisi == 0) {
        notify("Kazan Sayısı Boş veya '0' Olamaz !", "error", 2000);
        return;
      }

      var request = {
        queryKey: "OperasyonKazanSayisiEkle",
        args: [
          {
            key: "@JOBNO",
            value: this.seciliSatir.JOBNO.trim(),
          },
          {
            key: "@KAZANSAYISI",
            value: this.kazanSayisi.toString(),
          },
          {
            key: "@KULLANICI",
            value: this.username,
          },
        ],
      };

      this.$http
        .post("v1/Dynamic/GetAllWithParams", request)
        .then((response) => {
          if (response.status == 200) {
            var cevap = JSON.parse(response.data.data.dataJson);
            this.kazanSayisi = cevap[0].KAZANSAYISI;
          }
        })
        .catch((error) => {
          this.$vs.notify({
            title: "Hata",
            text: error.response.data,
            color: "danger",
            position: "top-center",
          });
        });

      this.kazanPopup = false;
      await this.operasyonYenile();
    },
    async kazanGuncelle() {
      this.kazanPopup = true;
    },
    async kazanSayGetir() {
      var request = {
        queryKey: "OperasyonKazanSayisiGetir",
        args: [
          {
            key: "@KRITER1",
            value: this.seciliSatir.JOBNO.trim(),
          },
        ],
      };

      this.$http
        .post("v1/Dynamic/GetAllWithParams", request)
        .then((response) => {
          if (response.status == 200) {
            var cevap = JSON.parse(response.data.data.dataJson);

            if (cevap.length == 0) {
              this.kazanSayisi = 0;
            } else {
              this.kazanSayisi = cevap[0].KAZANSAYISI;
            }
          }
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

    //Üretim emirleri listele
    async listele(tip) {
      this.tabActive = false;

      if (tip == "BARKOD") {
        if (this.barcodeCode.length != 18) {
          return;
        }
      }

      if (
        (this.barcodeCode == "" || this.barcodeCode == null) &&
        tip == "BARKOD"
      ) {
        notify("Lütfen Barkod Okutunuz", "error", 2000);
        return;
      }
      this.dataSource = new DataSource({
        store: new ArrayStore({
          data: null,
        }),
      });

      var request = {
        queryKey: "LogoOperasyonBildirimBarkodCikis",
        args: [
          {
            key: "@KRITER1",
            value: this.barcodeCode.trim(),
          },
          {
            key: "@KRITER2",
            value: tip,
          },
        ],
      };
      this.$vs.loading();
      this.$http
        .post("v1/Dynamic/GetAllWithParams", request)
        .then((response) => {
          this.$vs.loading.close();
          if (response.status == 200) {
            notify("Listeleme Başarılı", "success", 1500);
            var satirlar = JSON.parse(response.data.data.dataJson);

            if (satirlar.length == 0) {
              notify("Üretim Emirleri Bulunamadı..!", "warning", 3000);
            } else {
              this.dataSource = new DataSource({
                store: new ArrayStore({
                  data: satirlar,
                  key: "SATIRID",
                }),
              });
            }

            this.barcodeCode = "";
            this.lotformatgetir();

            // satirlar.forEach((or) => {

            //   this.dataSource
            //     .store()
            //     .insert(or)
            //     .then(() => this.dataSource.reload());
            // });
            this.$vs.loading.close();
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
    //ilk detay gitme refleksi
    async detayGit(data) {
      //console.log(data);
      this.yazdirtab = false;
      this.seciliSatir = [];
      this.seciliSatir = data.data;
      //  console.log(this.seciliSatir);
      this.koliPaletBarcode = data.data.KOLI_BARKODU;
      this.PaletMusteriKod = data.data.MUSTERIURUNKODU;

      await this.operasyonDetayGiris();
      await this.operasyonDetayDoldur();
      await this.kazanSayGetir();
    },

    // Tuketilen ürünleri değiştirme alanı
    async tuketimSatirGuncelle(data) {
      var satir = data.data;

      var request = {
        queryKey: "LogoOperasyonIlgılıUrunAlternatifUpdate",
        args: [
          {
            key: "@MLZKOD",
            value: satir.ALT_KOD,
          },
          {
            key: "@MLZ_REF",
            value: this.tuketimDegisecekSatir.MLZ_REF.toString(),
          },
          {
            key: "@IEREF",
            value: this.tuketimDegisecekSatir.IE_REF.toString(),
          },
          {
            key: "@LOGICALREF",
            value: this.tuketimDegisecekSatir.LOGICAL_REF.toString(),
          },
        ],
      };

      this.$http
        .post("v1/Dynamic/GetAllWithParams", request)
        .then((response) => {
          this.$vs.loading.close();
          var cevap = JSON.parse(response.data.data.dataJson);

          this.operasyonYenile();
          this.popupTuketim = false;
          if (response.status == 200) {
            this.$vs.notify({
              title: "Başarılı",
              text: "İşlem Başarılı.",
              color: "success",
              position: "top-center",
            });
            var cevap = JSON.parse(response.data.data.dataJson);
            this.operasyonYenile();
            this.popupTuketim = false;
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

      this.popupTuketim = false;
    },
    async tuketimDegisecekDataGetir(data) {
      this.tuketimDegisecekSatir = data.data;

      this.tuketimGuncelledataSource = new DataSource({
        store: new ArrayStore({
          data: null,
        }),
      });
      //
      //"13033615"
      this.kriterler1 = {
        metin1: this.tuketimDegisecekSatir.KOD,
        queryKey: "LogoOperasyonIlgılıUrunAlternatif",
      };

      await this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then((response) => {
          if (response.status == 200) {
            var satirlar = JSON.parse(response.data.data.dataJson);

            satirlar.forEach((or) => {
              this.tuketimGuncelledataSource
                .store()
                .insert(or)
                .then(() => this.tuketimGuncelledataSource.reload());
            });

            this.popupTuketim = true;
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

    //yanürünleri getirme
    async yanUrunGetir() {
      this.yanUrun.ihtiyacMik = 0;
      this.yanUrun.urunAd = "";
      this.yanUrun.urunKod = "";
      this.yanUrun.birim = "";
      this.yanUrun.miktar = 0;

      this.kriterler1 = {
        metin1: this.seciliSatir.JOBNO,
        queryKey: "LogoOperasyonYanUrunler",
      };

      await this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then((response) => {
          if (response.status == 200) {
            var satirlar = JSON.parse(response.data.data.dataJson);
            if (satirlar.length > 0) {
              this.yanUrun.ihtiyacMik = satirlar[0].IHTIYAC_MIKTAR;
              this.yanUrun.urunAd = satirlar[0].AD;
              this.yanUrun.urunKod = satirlar[0].KOD;
              this.yanUrun.birim = satirlar[0].BIRIM;
            }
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

    //
    //Fire Bildirimi Yapılan Kısım Makroyu tetiklediğim yer.
    async fireBildirPost() {
      var satirdata = this.firedataSource.store()._array;
      const req = [];
      var say = 0;
      satirdata.forEach((or) => {
        const reqItem = {
          AD: or.AD,
          KOD: or.KOD,
          STOKMIKTARBIRIM: or.STOKMIKTARBIRIM,
          KARSILAMA_AMBARI: or.KARSILAMA_AMBARI,
          FIRE_MIKTAR: or.FIRE_MIKTAR.toFixed(3),
          SEBEP: or.SEBEP,
          ACIKLAMA: or.ACIKLAMA,
        };
        if (or.FIRE_MIKTAR > 0) {
          say = say + 1;
          if (or.SEBEP == "") {
            notify(
              "Fire Sebebi Boş Olamaz Lütfen Seçim Yapınız !",
              "error",
              1200
            );
            return;
          } else {
            req.push(reqItem);
          }
        }
      });

      if (req.length > 0) {
        if (req.length == say) {
          this.$vs.loading();
          var jsonmodel = {
            fireler: req,
            KARSILAMA_AMBARI: this.seciliSatir.KARSILAMA_AMBARI,
            IS_ISTASYONU: this.seciliSatir.IS_ISTASYONU,
            UE_NO: this.seciliSatir.UE_NO,
            ISEMRI_NO: this.seciliSatir.ISEMRI_NO,
            ISEMRI_REFNO: this.seciliSatir.ISEMRI_REFNO,
            OPERASYON: this.seciliSatir.OPERASYON,
          };
          var jsonconvert = JSON.stringify(jsonmodel);
          var request = {
            FunctionName: "d7kRun",
            MacroName: "D7KSUP007",
            JsonParams: jsonconvert,
            MacroKey: "OperasyonIcFireFisiOlustur",
          };

          await this.$http
            .post("Com/RunMacroWithAuth", request)
            .then((response0) => {
              var response = JSON.parse(response0.data.data);

              if (response.result == true) {
                notify(
                  "Bildirim Başarıyla Tamamlandı" + " " + response.message,
                  "success",
                  2000
                );
                this.$vs.loading.close();
                this.operasyonDetayYenile();
                this.operasyonDetayDoldur();
              } else {
                this.$vs.loading.close();

                notify(
                  "İşlem Hatalı Lütfen Tekrar Deneyiniz !" + response.message,
                  "error",
                  2000
                );
                return;
              }
            })
            .catch((response) => {
              this.$vs.loading.close();
              notify(
                "İşlem Hatalı Lütfen Tekrar Deneyiniz !" + response.message,
                "error",
                2000
              );
            });
        }
      } else {
        notify("Fire miktarı bulunamadı", "error", 1200);
        return;
      }
    },
    //Fİre Bildirim Sayfasına Geçiş ve gridi doldurdugum alan
    async fireDetayGir() {
      var uetarihkontrol = moment(this.seciliSatir.UE_TARIH).format("MM");
      var bildirimtarihkontrol = moment(new Date()).format("MM");
      if (bildirimtarihkontrol > uetarihkontrol) {
        this.$vs.dialog({
          color: "danger",
          title: "Hata",
          text: "Üretim Emri Bu Ay'a Ait Değil Bildirim Yapamaz sınız !",
          acceptText: "Kapat",
          accept: null,
        });
        return;
      }
      if (uetarihkontrol > bildirimtarihkontrol) {
        this.$vs.dialog({
          color: "danger",
          title: "Hata",
          text: "Üretim Emri Bu Ay'a Ait Değil Bildirim Yapamaz sınız !",
          acceptText: "Kapat",
          accept: null,
        });
        return;
      }
      if (this.tabIndex == 1) {
        this.tabIndex = 6;
        this.firedataSource = new DataSource({
          store: new ArrayStore({
            data: null,
          }),
        });
        this.fireSebepleriGetir();

        var satirdata = this.operasyondataSource.store()._array;
        satirdata.forEach((or) => {
          const reqItem = {
            KOD: or.KOD,
            AD: or.AD,
            STOK_MIKTAR: or.STOK_MIKTAR,
            STOKMIKTARBIRIM: or.BIRIM,
            KARSILAMA_AMBARI: or.KARSILAMA_AMBARI,
            FIRE_MIKTAR: 0,
            SEBEP: "",
            ACIKLAMA: "",
          };
          this.firedataSource
            .store()
            .insert(reqItem)
            .then(() => this.firedataSource.reload());
        });
      }
    },
    //Fire Bildirimi Yaparken Seçme kısmının datasını getiriyor
    async fireSebepleriGetir() {
      //
      this.kriterler1 = {
        queryKey: "OperasyonBildirimFireSebepleri",
      };
      await this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then((response) => {
          var satirlar = JSON.parse(response.data.data.dataJson);
          this.fireSebepleri = satirlar;
        });
    },
    // Fire girilen Tabloda Satır değerleri kontrolü
    async fireSatirKontrol(e) {
      var satir = e.data;
      if (satir.STOK_MIKTAR < satir.FIRE_MIKTAR) {
        notify(
          "Stok Miktarından Büyük Olamaz, Yetersiz Stok Miktarı",
          "error",
          1200
        );
        satir.FIRE_MIKTAR = 0;
        return;
      }
      if (0 > satir.FIRE_MIKTAR) {
        notify("Fire Miktarı 0 dan küçük Olamaz", "error", 1200);
        satir.FIRE_MIKTAR = 0;
        return;
      }
    },
    //İskarta Kodlarını Getiriyorum
    //
    //--
    //Eğerki İskarta Kodu boş gelirse ilertletmeyip Uyarı veriyorum Logo ile görüşün!!!!!
    async iskartaKodlarıGetir() {
      this.kazanMiktar = 0;
      var uetarihkontrol = moment(this.seciliSatir.UE_TARIH).format("MM");
      var bildirimtarihkontrol = moment(new Date()).format("MM");
      if (bildirimtarihkontrol > uetarihkontrol) {
        this.$vs.dialog({
          color: "danger",
          title: "Hata",
          text: "Üretim Emri Bu Ay'a Ait Değil Bildirim Yapamaz sınız !",
          acceptText: "Kapat",
          accept: null,
        });
        return;
      }
      if (uetarihkontrol > bildirimtarihkontrol) {
        this.$vs.dialog({
          color: "danger",
          title: "Hata",
          text: "Üretim Emri Bu Ay'a Ait Değil Bildirim Yapamaz sınız !",
          acceptText: "Kapat",
          accept: null,
        });
        return;
      }
      this.kriterler1 = {
        metin1: this.seciliSatir.ISEMRI_NO,
        queryKey: "OperasyonBildirimiIsEmrininIskartaKodu",
      };

      await this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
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
            this.uretimBildir.iskartaKod = null;
            this.uretimBildir.uretilenMik = 0;
            this.uretimBildir.fireMik = 0;
            this.uretimBildir.iskartaMik = 0;
            this.iskartaKodlari = satirlar;

            this.popupUretimBildir = true;
          } else {
            this.$vs.loading.close();
            this.$vs.notify({
              title: "Hata",
              text: response.message,
              color: "danger",
              position: "top-center",
            });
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
    onSearch(search, loading) {
      if (search.length >= 4) {
        loading(true);
        this.search(loading, search, this);
      }
    },
    search(loading, search, vm) {
      this.kriterler1 = {
        metin1: search,
        queryKey: "OperasyonBildirimKodAdSource",
      };
      this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then((res) => {
          vm.options = JSON.parse(res.data.data.dataJson);
          loading(false);
        });
    },
    async kodAdSourceCikis() {
      this.uretimBildir.iskartaMik = 0;
      this.uretimBildir.iskartaKod = null;
      this.uretimBildir.iskartaKod = this.kriterler.kodAdSource.KOD;
      this.kriterler.kodAdSource = {};
      this.options = [];
    },
    iskartaTemizle() {
      this.uretimBildir.iskartaMik = 0;
      this.uretimBildir.iskartaKod = null;
    },
    //Tüketilmesi gereken malzemeleri kontrol sayı kontrolü yapmak için tekrar sorgu attığım yer post atarken bekliyorum.
    // Tum Stokları tüketme yetkisi
    async stoklarinTumu() {
      var satirdata = this.uretimdataSource.store()._array;

      for (var i = 0; i < satirdata.length; i++) {
        satirdata[i].SENNETUKETTIN = satirdata[i].STOK_MIKTAR;
      }
      this.uretimdataSource.reload();
    },
    //Üretim Bildirimi Makro Tetikleme
    async uretimBildirPost() {
      if (
        this.uretimBildir.lotFormat == null ||
        this.uretimBildir.lotFormat == ""
      ) {
        notify("Lütfen lot Formatı Seçiniz !", "error", 1200);
        return;
      }
      if (
        this.uretimBildir.lotNoFormatli == null ||
        this.uretimBildir.lotNoFormatli == "" ||
        this.uretimBildir.lotNoFormatli.length < 6
      ) {
        notify(
          "Formatlı Lot No Alanı 6 Karakterden Kısa Olamaz",
          "error",
          1200
        );
        return;
      }

      var satirdata = this.uretimdataSource.store()._array;
      const req = [];
      var neTukettinBuyuk = "yok";
      this.fazlaTuketimSatirlar = [];
      satirdata.forEach((or) => {
        if (or.SENNETUKETTIN > or.TUKETMENGEREKENMIKTAR) {
          if (or.ACIKLAMA == "") {
            neTukettinBuyuk = "var";
          }
          this.fazlaTuketimSatirlar.push(or);
        }
        const reqItem = {
          AD: or.AD,
          KOD: or.KOD,
          STOKMIKTARBIRIM: or.STOKMIKTARBIRIM,
          TUKETMENGEREKENMIKTAR: or.TUKETMENGEREKENMIKTAR,
          SENNETUKETTIN:
            or.SENNETUKETTIN == undefined ? 0 : or.SENNETUKETTIN.toFixed(3),
          KARSILAMA_AMBARI: or.KARSILAMA_AMBARI,
          ACIKLAMA: or.ACIKLAMA,
        };
        req.push(reqItem);
      });

      var webhmsay = req.length;
      var logohmsay = this.tuketimKontrolEt.length;

      if (webhmsay != logohmsay) {
        notify("Tüketilmesi Gereken Hammaddeler Eşit Değil !", "error", 2500);
        return;
      }

      if (neTukettinBuyuk == "var") {
        notify("Lütfen Fazla Tüketim Sebebi Giriniz !", "error", 2500);
        this.fazlaTuketimSatirlar = [];
        return;
      }
      if (this.tumStokTuketmeYetkisi == "yok") {
      }

      var jsonmodel = {
        modul: "",
        operasyon: {
          IS_ISTASYONU: this.seciliSatir.IS_ISTASYONU,
          UE_NO: this.seciliSatir.UE_NO,
          ISEMRI_NO: this.seciliSatir.ISEMRI_NO,
          KARSILAMA_AMBARI: this.seciliSatir.KARSILAMA_AMBARI,
          AD: this.seciliSatir.ANA_URUN_ACIK,
          KOD: this.seciliSatir.ANA_URUN_KODU,
          BIRIM: this.seciliSatir.BIRIM,
          ISEMRI_REFNO: this.seciliSatir.ISEMRI_REFNO,
          ISEMRI_SATIR_REFNO: this.seciliSatir.ISEMRI_SATIR_REFNO,
          OPERASYON: this.seciliSatir.OPERASYON,
        },
        uretim: {
          uretilenMik:
            this.uretimBildir.uretilenMik == ""
              ? 0
              : this.uretimBildir.uretilenMik,
          urtDate: moment(this.uretimBildir.urtDate).format("YYYY/MM/DD"),
          sktDate: moment(this.uretimBildir.sktDate).format("YYYY/MM/DD"),
          lotNo: this.uretimBildir.lotNo,
          lotNoFormatli: this.uretimBildir.lotNoFormatli,
          lotNoFormat: this.uretimBildir.lotFormat,
          iskartaKod:
            this.uretimBildir.iskartaKod == ""
              ? 0
              : this.uretimBildir.iskartaKod,
          iskartaMik:
            this.uretimBildir.iskartaMik == ""
              ? 0
              : this.uretimBildir.iskartaMik,
          fireMik:
            this.uretimBildir.fireMik == "" ? 0 : this.uretimBildir.fireMik,

          yanUrunMik: this.yanUrun.miktar == "" ? 0 : this.yanUrun.miktar,
          yanUrunKod: this.yanUrun.urunKod,
          yanUrunBirim: this.yanUrun.birim,
          yanUrunAd: this.yanUrun.urunAd,
          kazanMiktari: this.kazanMiktar == null ? 0 : this.kazanMiktar,
          sipNo:
            this.seciliSatir.SIPARIS_NO == null
              ? ""
              : this.seciliSatir.SIPARIS_NO,
        },
        tuketim: req,
        webhmsay: webhmsay,
        logohmsay: logohmsay,
      };
      var jsonconvert = JSON.stringify(jsonmodel);
      var request = {
        FunctionName: "d7kRun",
        MacroName: "D7KSUP007",
        JsonParams: jsonconvert,
        MacroKey: "OkutTuketUretimFisiOlustur",
      };

      this.$vs.loading();
      await this.$http
        .post("Com/RunMacroWithAuth", request)
        .then(async (response0) => {
          var response = JSON.parse(response0.data.data);
          if (response.result == true) {
            notify(
              "Bildirim Başarıyla Tamamlandı" + " " + response.message,
              "success",
              2000
            );
            if (this.fazlaTuketimSatirlar.length > 0) {
              this.fazlaTuketimBildir();
            }
            var sendurtMiktari =
              this.uretimBildir.uretilenMik == ""
                ? 0
                : this.uretimBildir.uretilenMik;
            var sendiskMiktari =
              this.uretimBildir.iskartaMik == ""
                ? 0
                : this.uretimBildir.iskartaMik;
            var sendfireMiktari =
              this.uretimBildir.fireMik == "" ? 0 : this.uretimBildir.fireMik;

            var request2 = {
              queryKey: "LogoOperasyonUrtIskFireBildir",
              args: [
                {
                  key: "@ID",
                  value: this.seciliSatir.SATIRID.toString(),
                },
                {
                  key: "@FIRE_MIKTARI",
                  value: sendfireMiktari.toString(),
                },
                {
                  key: "@ISKARTA_MIKTARI",
                  value: sendiskMiktari.toString(),
                },
                {
                  key: "@URETIM_MIKTARI",
                  value: sendurtMiktari.toString(),
                },
              ],
            };

            this.$http
              .post("v1/Dynamic/GetAllWithParams", request2)
              .then(async (response2) => {
                this.$vs.loading.close();
                if (response2.status == 200) {
                  notify("Bildirim Başarıyla Tamamlandı", "success", 2000);
                  this.$vs.loading.close();
                  await this.operasyonDetayYenile();
                  await this.operasyonDetayDoldur();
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
          } else {
            this.$vs.loading.close();
            notify(
              "İşlem Hatalı Lütfen Tekrar Deneyiniz !" + response.message,
              "error",
              2000
            );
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
    // Mail Template getir
    async mailTempGetir() {
      var response = await this.$http.get(
        "v1/User/GetLabel?key=UcantayFazlaTuketimTemp"
      );
      if (response.status == 200) {
        var etiketMetni = response.data.data;
        return etiketMetni;
      } else {
        return "HATA";
      }
    },
    icyazdir(etiket) {
      var satirlar = this.fazlaTuketimSatirlar;
      var yenisatir = "";
      var formSatir = [];
      var tuketmenGerekMiktar = 0;
      satirlar.forEach((s) => {
        yenisatir =
          "<tr><th>@REF01</th><th>@REF02</th><th style='text-align: right !important;'>@REF03</th><th style='text-align: right !important;'>@REF04</th><th>@REF05</th></tr>";
        yenisatir = yenisatir.replaceAll("@REF01", s.KOD);
        yenisatir = yenisatir.replaceAll("@REF02", s.AD);
        tuketmenGerekMiktar = Number(s.TUKETMENGEREKENMIKTAR);
        tuketmenGerekMiktar = tuketmenGerekMiktar.toFixed(1);
        yenisatir = yenisatir.replaceAll("@REF03", tuketmenGerekMiktar);
        yenisatir = yenisatir.replaceAll("@REF04", s.SENNETUKETTIN);
        yenisatir = yenisatir.replaceAll("@REF05", s.ACIKLAMA);
        formSatir.push(yenisatir);
      });
      formSatir = formSatir.toString().replaceAll(",", "");
      etiket = etiket.replaceAll("@YeniSatir", formSatir);

      etiket = etiket.replaceAll("@ISEMRINO", this.seciliSatir.ISEMRI_NO);
      etiket = etiket.replaceAll("@URETIMAD", this.seciliSatir.ANA_URUN_ACIK);
      etiket = etiket.replaceAll("@URETIMKOD", this.seciliSatir.ANA_URUN_KODU);

      etiket = etiket.replaceAll(
        "@TARIH",
        moment(new Date()).format("DD/MM/YYYY - HH:mm:ss")
      );

      return etiket;
    },
    // Fazla Tüketim Mail Gönder
    async fazlaTuketimBildir() {
      var etiket = await this.mailTempGetir("UcantayMalzemeTalepFormu");
      var printContent = await this.icyazdir(etiket.labelData);

      const reqItem = {
        To: "omerturker@ucantay.com",
        IsBcc: false,
        Bcc: "",
        Tos: ["mehmetalpergulle@ucantay.com"],
        Subject: this.seciliSatir.ISEMRI_NO + " Nolu İş Emrinde Fazla Tüketim",
        Body: printContent,
        From: "",
        Attrs: [],
      };
      await this.$http
        .post("TopluEmail/MailSend", reqItem)
        .then((response) => {
          this.$vs.notify({
            color: "success",
            title: "Mail Başarıyla İletildi",
            text: response.data,
          });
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
    //Üretim Gününü değiştirince otomatik hesap
    changeDate() {
      this.uretimBildir.sktDate = new Date(this.uretimBildir.urtDate);

      if (Number.isInteger(this.uretimBildir.rafomur)) {
        // Tam sayı ise sadece ayları ekle
        this.uretimBildir.sktDate.setMonth(
          this.uretimBildir.sktDate.getMonth() + this.uretimBildir.rafomur
        );
      } else {
        // Ondalıklı sayı ise ay ve gün olarak ayır
        const months = Math.floor(this.uretimBildir.rafomur);
        const days = (this.uretimBildir.rafomur - months) * 30; // Ortalama ay uzunluğu olarak 30 gün kullanılıyor

        // Ayları ekle
        this.uretimBildir.sktDate.setMonth(
          this.uretimBildir.sktDate.getMonth() + months
        );

        // Günleri ekle
        this.uretimBildir.sktDate.setDate(
          this.uretimBildir.sktDate.getDate() + days
        );
      }

      this.lotFormatCikis();
    },
    changeDateSKT() {
      this.lotFormatCikis();
    },
    // Operasyonu Yenilemek için kullandığım method
    async operasyonYenile() {
      //bura
      await this.operasyonDetayDoldur();
      await this.operasyonDetayGiris();
      await this.kazanSayGetir();
    },
    // lot formatını seçince aktivitesi
    async lotFormatCikis() {
      this.uretimBildir.lotNo =
        this.dayOfTheYear(this.uretimBildir.urtDate) +
        "." +
        moment(this.uretimBildir.urtDate).format("YY");

      if (this.uretimBildir.lotFormat == "TLS01") {
        this.uretimBildir.lotNoFormatli =
          "Lot: " +
          this.dayOfTheYear(this.uretimBildir.urtDate) +
          "." +
          moment(this.uretimBildir.urtDate).format("YY") +
          " TETT: " +
          moment(this.uretimBildir.sktDate).format("DD/MM/YYYY");
      }
      if (this.uretimBildir.lotFormat == "TLS02") {
        this.uretimBildir.lotNoFormatli =
          "Lot: " +
          this.dayOfTheYear(this.uretimBildir.urtDate) +
          "." +
          moment(this.uretimBildir.urtDate).format("YY") +
          " URT: " +
          moment(this.uretimBildir.urtDate).format("DD/MM/YYYY") +
          " TETT: " +
          moment(this.uretimBildir.sktDate).format("DD/MM/YYYY");
      }
      if (this.uretimBildir.lotFormat == "TLS03") {
        this.uretimBildir.lotNoFormatli =
          "Lot: " +
          this.dayOfTheYear(this.uretimBildir.urtDate) +
          "." +
          moment(this.uretimBildir.urtDate).format("YY") +
          " BB: " +
          moment(this.uretimBildir.sktDate).format("DD/MM/YYYY");
      }
      if (this.uretimBildir.lotFormat == "TLS04") {
        this.uretimBildir.lotNoFormatli =
          "Lot: " +
          this.dayOfTheYear(this.uretimBildir.urtDate) +
          "." +
          moment(this.uretimBildir.urtDate).format("YY") +
          " PD: " +
          moment(this.uretimBildir.urtDate).format("DD/MM/YYYY") +
          " BB: " +
          moment(this.uretimBildir.sktDate).format("DD/MM/YYYY");
      }
      if (this.uretimBildir.lotFormat == "TLS05") {
        this.uretimBildir.lotNoFormatli =
          "Lot: " +
          this.dayOfTheYear(this.uretimBildir.urtDate) +
          "." +
          moment(this.uretimBildir.urtDate).format("YY") +
          " PD: " +
          moment(this.uretimBildir.urtDate).format("DD/MM/YYYY") +
          " ED: " +
          moment(this.uretimBildir.sktDate).format("DD/MM/YYYY");
      }
      if (this.uretimBildir.lotFormat == "TLS06") {
        this.uretimBildir.lotNoFormatli =
          "L: " +
          this.dayOfTheYear(this.uretimBildir.urtDate) +
          "." +
          moment(this.uretimBildir.urtDate).format("YY") +
          " BB: " +
          moment(this.uretimBildir.sktDate).format("MM/DD/YYYY");
      }
      if (this.uretimBildir.lotFormat == "TLS07") {
        this.uretimBildir.lotNoFormatli =
          "L: " +
          this.dayOfTheYear(this.uretimBildir.urtDate) +
          "." +
          moment(this.uretimBildir.urtDate).format("YY");
      }
      if (this.uretimBildir.lotFormat == "TLS09") {
        this.uretimBildir.lotNoFormatli =
          "L: " +
          this.dayOfTheYear(this.uretimBildir.urtDate) +
          "." +
          moment(this.uretimBildir.urtDate).format("YY") +
          " BBD: " +
          moment(this.uretimBildir.sktDate).format("DD/MM/YYYY");
      }
      if (this.uretimBildir.lotFormat == "TLS10") {
        this.uretimBildir.lotNoFormatli = "Tanımsız";
      }
      if (this.uretimBildir.lotFormat == "TLS11") {
        this.uretimBildir.lotNoFormatli =
          "L: 0" +
          moment(this.uretimBildir.urtDate).format("MM") +
          " BBE: " +
          moment(this.uretimBildir.sktDate).format("MM.YYYY");
      }

      if (this.uretimBildir.lotFormat == "TLS12") {
        this.uretimBildir.lotNoFormatli =
          "Lot: " +
          this.dayOfTheYear(this.uretimBildir.urtDate) +
          "." +
          moment(this.uretimBildir.urtDate).format("YY") +
          " Mindestens Haltbar Bis Ende: " +
          moment(this.uretimBildir.sktDate).format("MM.YYYY");
      }

      if (this.uretimBildir.lotFormat == "TLS13") {
        this.uretimBildir.lotNoFormatli =
          "Lot: " +
          this.dayOfTheYear(this.uretimBildir.urtDate) +
          "." +
          moment(this.uretimBildir.urtDate).format("YY") +
          " Mindestens Haltbar Bis: " +
          moment(this.uretimBildir.sktDate).format("DD.MM.YYYY");
      }
      if (this.uretimBildir.lotFormat == "TLS14") {
        this.uretimBildir.lotNoFormatli =
          "L: " + moment(this.uretimBildir.sktDate).format("MMM/DD/YYYY");
      }
      if (this.uretimBildir.lotFormat == "TLS15") {
        this.uretimBildir.lotNoFormatli =
          " E.D " +
          moment(this.uretimBildir.sktDate).format("DD/MM/YYYY") +
          " L.N: " +
          this.dayOfTheYear(this.uretimBildir.urtDate) +
          "/" +
          moment(this.uretimBildir.sktDate).format("YY");
      }
      if (this.uretimBildir.lotFormat == "TLS16") {
        this.uretimBildir.lotNoFormatli =
          "Lot: " +
          this.dayOfTheYear(this.uretimBildir.urtDate) +
          "." +
          moment(this.uretimBildir.urtDate).format("YY") +
          " FP: " +
          moment(this.uretimBildir.urtDate).format("DD/MM/YYYY") +
          " FV: " +
          moment(this.uretimBildir.sktDate).format("DD/MM/YYYY");
      }
    },
    // Yılın Kaçıncı günü hesabı
    dayOfTheYear(date) {
      var datesay = Math.floor(
        (date - new Date(date.getFullYear(), 0, 0)) / 1000 / 60 / 60 / 24
      );
      return ("000" + datesay).substr(-3);
    },
    // Üretim bildirimi yaparken satırlarda tüketimleri editleyince stok miktarından büyükse uyarı veriyor
    async neTukettinKontrol(e) {
      var satir = e.data;
      if (satir.STOK_MIKTAR < satir.SENNETUKETTIN) {
        notify(
          "Stok Miktarından Büyük Olamaz, Yetersiz Stok Miktarı",
          "error",
          2000
        );
        satir.SENNETUKETTIN = 0;
        return;
      }

      if (this.yetkiBilgisi == "yok") {
        if (satir.SENNETUKETTIN < satir.TUKETMENGEREKENMIKTAR) {
          notify(
            "Tüketimin Tüketmen gereken miktardan küçük olamaz !",
            "error",
            2000
          );
          satir.SENNETUKETTIN = 0;
          return;
        }
      }
    },

    // üretim bildirimi yaparken lot formatları sorgudan getiriyor
    async lotformatgetir() {
      this.kriterler1 = {
        queryKey: "UcantayLotFormat",
      };
      await this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then((response) => {
          var satirlar = JSON.parse(response.data.data.dataJson);
          this.lotFormats = satirlar;
        });
    },
    //daha önce bildirilmiş üretim varsa onun lot formatını getirmek için
    async lotformatvarmi() {
      this.kriterler1 = {
        metin1: this.seciliSatir.JOBNO,
        queryKey: "OperasyonBildirimTLSGetir",
      };
      await this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then((response) => {
          var satirlar = JSON.parse(response.data.data.dataJson);
          if (satirlar.length > 0) {
            this.uretimBildir.lotFormat = satirlar[0].TLSKOD.trim();
          }
        });
    },
    async uretimbildirDataDoldur() {
      this.uretimdataSource = new DataSource({
        store: new ArrayStore({
          data: null,
        }),
      });

      var satirdata = this.operasyondataSource.store()._array;
      if (this.kazanMiktar == 0) {
        satirdata.forEach((or) => {
          const reqItem = {
            KOD: or.KOD,
            AD: or.AD,
            STOK_MIKTAR: or.STOK_MIKTAR,
            STOKMIKTARBIRIM: or.BIRIM,
            KARSILAMA_AMBARI: or.KARSILAMA_AMBARI,
            TUKETMENGEREKENMIKTAR: (
              (or.IHTIYAC_MIKTAR / this.detayGor.isEMriMik) *
              (Number(this.uretimBildir.uretilenMik) +
                Number(this.uretimBildir.iskartaMik) +
                Number(this.uretimBildir.fireMik))
            ).toFixed(3),
            ACIKLAMA: "",
          };

          this.uretimdataSource
            .store()
            .insert(reqItem)
            .then(() => this.uretimdataSource.reload());
        });
      }
      // Kazan tüketim hesabı
      else if (this.kazanMiktar > 0) {
        satirdata.forEach((or) => {
          const reqItem = {
            KOD: or.KOD,
            AD: or.AD,
            STOK_MIKTAR: or.STOK_MIKTAR,
            STOKMIKTARBIRIM: or.BIRIM,
            KARSILAMA_AMBARI: or.KARSILAMA_AMBARI,
            TUKETMENGEREKENMIKTAR: (
              (or.IHTIYAC_MIKTAR / this.kazanSayisi) *
              Number(this.kazanMiktar)
            ).toFixed(3),
            ACIKLAMA: "",
          };

          this.uretimdataSource
            .store()
            .insert(reqItem)
            .then(() => this.uretimdataSource.reload());
        });
      }
    },
    async uretimBildirHesapla() {
      if (this.kazanMiktar > this.kazanHammadde) {
        notify("Yeterli Kazan Miktarından Büyük Olamaz !", "error", 1200);
        return;
      }
      if (
        this.detayGor.yukluHammadde != this.uretimBildir.uretimYeterliStokMik
      ) {
        notify(
          "Üretim Miktarı Yüklü Hammadde Miktardan Farklı..!",
          "error",
          2000
        );
      }

      if (Number(this.uretimBildir.iskartaMik) > 0) {
        if (
          this.uretimBildir.iskartaKod == "" ||
          this.uretimBildir.iskartaKod == null
        ) {
          notify("Iskarta Kodu Seçimi Yapınız !", "error", 1200);
          return;
        }
      }
      if (
        Number(this.uretimBildir.uretilenMik) +
          Number(this.uretimBildir.iskartaMik) +
          Number(this.uretimBildir.fireMik) ==
        0
      ) {
        notify("Lütfen Üretim Miktarı Giriniz !", "error", 1200);
        return;
      }
      if (this.yetkiBilgisi == "yok") {
        if (Number(this.uretimBildir.uretimYeterliStokMik) == 0) {
          notify(
            "Üretim İçin Yeterli Stok Miktarı Boş Olamaz !",
            "error",
            1200
          );
          return;
        }
      }
      //burada yetki kontrolu var
      if (this.yetkiBilgisi == "yok") {
        if (
          Number(this.uretimBildir.uretilenMik) +
            Number(this.uretimBildir.iskartaMik) +
            Number(this.uretimBildir.fireMik) >
          Number(this.uretimBildir.uretimYeterliStokMik)
        ) {
          notify(
            "Üretebileceğiniz Miktar Yeterli Stok Miktarından Fazla Olamaz !",
            "error",
            2000
          );
          return;
        }
      }
      var isEmriMiktari = Number(this.detayGor.isEMriMik);

      var toplamUretimMiktari =
        Number(this.uretimBildir.uretilenMik) +
        Number(this.seciliSatir.URETIM_MIKTARI);

      // Tolerans limitini hesapla
      var toleransLimiti =
        isEmriMiktari * (1 + this.uretimToleransYuzdesi / 100);

      if (toplamUretimMiktari > toleransLimiti) {
        notify(
          "Toplam üretim kapasitesi, tolerans yüzdesi limitini aşıyor! Maksimum  %" +
            this.uretimToleransYuzdesi +
            " dan fazla üretim yapabilirsiniz!",
          "error",
          4000
        );
        return;
      }

      //gizli Taba Gidiyr
      this.popupUretimBildir = false;
      this.uretimBildir.lotFormat == "";
      this.kriterler1 = {
        metin1: this.seciliSatir.JOBNO,
        queryKey: "OperasyonBildirimTLSGetir",
      };
      await this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then((response) => {
          var satirlar = JSON.parse(response.data.data.dataJson);
          if (satirlar.length > 0) {
            this.uretimBildir.lotFormat = satirlar[0].TLSKOD.trim();
          }
          if (
            this.uretimBildir.lotFormat == null ||
            this.uretimBildir.lotFormat == ""
          ) {
            this.uretimBildir.lotFormat = this.seciliSatir.TLSKOD;
          }
        });

      //Yan ürün Hesaplama

      if (this.yanUrun.ihtiyacMik > 0) {
        this.yanUrun.miktar = (
          (Number(this.yanUrun.ihtiyacMik) /
            Number(this.seciliSatir.UE_PLN_MIKTAR)) *
          Number(this.uretimBildir.uretilenMik)
        ).toFixed(3);
      }

      // RAF_OMRU değerini al LOGO da ay cinsinden yazılıyor 0.25 ay veya 3 ay gibi
      this.uretimBildir.rafomur = this.seciliSatir.RAF_OMRU;
      this.uretimBildir.sktDate = new Date(this.uretimBildir.urtDate);

      // Ayları gün bazında hesaplayarak ekle
      // const daysToAdd = this.uretimBildir.rafomur * 30.4375; // Ortalama bir ayın gün sayısı
      // this.uretimBildir.sktDate.setDate(
      //   this.uretimBildir.sktDate.getDate() + daysToAdd
      // );

      this.uretimBildir.sktDate = new Date(this.uretimBildir.urtDate);

      if (Number.isInteger(this.uretimBildir.rafomur)) {
        // Tam sayı ise sadece ayları ekle
        this.uretimBildir.sktDate.setMonth(
          this.uretimBildir.sktDate.getMonth() + this.uretimBildir.rafomur
        );
      } else {
        // Ondalıklı sayı ise ay ve gün olarak ayır
        const months = Math.floor(this.uretimBildir.rafomur);
        const days = (this.uretimBildir.rafomur - months) * 30; // Ortalama ay uzunluğu olarak 30 gün kullanılıyor

        // Ayları ekle
        this.uretimBildir.sktDate.setMonth(
          this.uretimBildir.sktDate.getMonth() + months
        );

        // Günleri ekle
        this.uretimBildir.sktDate.setDate(
          this.uretimBildir.sktDate.getDate() + days
        );
      }

      // console.log("sktDate güncellenmiş: ", this.uretimBildir.sktDate);

      // this.uretimBildir.sktDate = new Date(
      //   this.uretimBildir.urtDate.getTime() +
      //     this.uretimBildir.rafomur * 30 * 24 * 60 * 60 * 1000
      // );
      this.lotFormatCikis();
      await this.uretimbildirDataDoldur();
      this.tabIndex = 5;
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
      this.uretimBildir.iskartaMik = 0;
      this.uretimBildir.fireMik = 0;
      this.uretimBildir.uretimYeterliStokMik = 0;
      this.kazanMiktar = 0;
      this.kazanHammadde = 0;
      this.yazdirtab = true;
      this.dataSourceEtiket = new DataSource({
        store: new ArrayStore({
          data: null,
          key: "ID",
        }),
      });
      this.operasyondataSource = new DataSource({
        store: new ArrayStore({
          data: null,
          key: "ID",
        }),
      });
      this.uretimdataSource = new DataSource({
        store: new ArrayStore({
          data: null,
          key: "ID",
        }),
      });
      this.firedataSource = new DataSource({
        store: new ArrayStore({
          data: null,
          key: "ID",
        }),
      });
      this.dataSourceTuketim = new DataSource({
        store: new ArrayStore({
          data: null,
          key: "ID",
        }),
      });
      // Eğer tek iş emri var ise onu yeniliyorum eğer çok ise tabloyu boşaltıyorum..
      var jobs = this.dataSource.store()._array;

      if (jobs.length == 1) {
        this.barcodeCode = jobs[0].JOBNO;
        this.listele("BARKOD");
      } else {
        this.dataSource = new DataSource({
          store: new ArrayStore({
            data: null,
            key: "ID",
          }),
        });
      }
    },

    //Seçili satırı yenilemek için kullanıyorum
    async operasyonDetayGiris() {
      var request = {
        queryKey: "LogoOperasyonBildirimDetayGiris",
        args: [
          {
            key: "@KRITER1",
            value: this.seciliSatir.ISEMRI_NO,
          },
          {
            key: "@KRITER2",
            value: this.seciliSatir.OPERASYON,
          },
        ],
      };

      this.$http
        .post("v1/Dynamic/GetAllWithParams", request)
        .then(async (response) => {
          this.$vs.loading.close();
          if (response.status == 200) {
            var satirlar = JSON.parse(response.data.data.dataJson);

            this.seciliSatir = satirlar[0];
            if (this.seciliSatir.KARSILAMA_AMBARI == "") {
              this.tabIndex = 0;
              this.seciliSatir = [];
              this.tabback();
              notify(
                "Seçtiğiniz İş Emrinin Ambarı Boş Lütfen Logo Denışmanınız İle Görüşün !",
                "error",
                2000
              );
              return;
            } else {
              await this.yanUrunGetir();
              await this.operasyonDetayDoldur();
              await this.tukelilmesiGerekenMalzemeler();
            }
            notify("İşlem Başarılı", "success", 2000);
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
    async operasyonDetayYenile() {
      var request = {
        queryKey: "LogoOperasyonBildirimBarkodCikis",
        args: [
          {
            key: "@KRITER1",
            value: this.seciliSatir.ISEMRI_NO,
          },
        ],
      };

      this.$http
        .post("v1/Dynamic/GetAllWithParams", request)
        .then(async (response) => {
          this.$vs.loading.close();
          if (response.status == 200) {
            var satirlar = JSON.parse(response.data.data.dataJson);

            this.seciliSatir = satirlar[0];
            if (this.seciliSatir.KARSILAMA_AMBARI == "") {
              this.tabIndex = 0;
              this.seciliSatir = [];
              this.tabback();
              notify(
                "Seçtiğiniz İş Emrinin Ambarı Boş Lütfen Logo Denışmanınız İle Görüşün !",
                "error",
                2000
              );
              return;
            } else {
              await this.yanUrunGetir();
              await this.operasyonDetayDoldur();
              await this.tukelilmesiGerekenMalzemeler();
            }
            notify("İşlem Başarılı", "success", 2000);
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
    //Seçili satır datasını ekran güncellemede kullanıyorum
    async operasyonDetayDoldur() {
      this.detayGor.operator = this.seciliSatir.OPERATOR;
      this.detayGor.urunKod = this.seciliSatir.ANA_URUN_KODU;
      this.detayGor.urunAd = this.seciliSatir.ANA_URUN_ACIK;
      this.detayGor.istasyonAd = this.seciliSatir.IS_ISTASYONU_ADI;
      this.detayGor.istasyonKod = this.seciliSatir.IS_ISTASYONU;
      this.detayGor.pUretimSure = this.seciliSatir.PLAN_SURE;
      this.detayGor.isEMriMik = this.seciliSatir.UE_PLN_MIKTAR;
      this.detayGor.pUretimMiktar =
        this.seciliSatir.UE_PLN_MIKTAR + " " + this.seciliSatir.BIRIM;
      this.detayGor.urunTur = this.seciliSatir.ANA_URUN_TURU;
      this.detayGor.evrakNo = this.seciliSatir.JOBNO;
      this.detayGor.vardiya = this.seciliSatir.VARDIYA;
      this.detayGor.bakiyeMiktar =
        this.seciliSatir.BAKIYE_MIKTAR.toFixed(2) +
        " " +
        this.seciliSatir.BIRIM;
      this.detayGor.uretilenMiktar =
        this.seciliSatir.URETIM_MIKTARI + " " + this.seciliSatir.BIRIM;
      this.detayGor.kalanSure = this.seciliSatir.KALAN_SURE;
      this.detayGor.toplamDurusSure = this.seciliSatir.TOPLAM_DURUS_SURE;
      this.detayGor.toplamHazirlikSure = this.seciliSatir.TOPLAM_HAZIRLIK_SURE;
      this.detayGor.toplamuretimSure = this.seciliSatir.TOPLAM_URETIM_SURE;
      this.detayGor.plBaslamaTarih = this.seciliSatir.PL_BSL_TRH;
      this.detayGor.plBitisTarih = this.seciliSatir.PL_BTS_TRH;
      this.detayGor.plSure = this.seciliSatir.PLAN_SURE;

      // Her yeni iş emrine geçildiğinde urtDate sıfırlansın hep o günü alsın Selçuk beyler ile toplantıda karar verdik... 29.05.2026
      this.uretimBildir.urtDate = new Date();
      this.tabIndex = 1;
    },
    async tukelilmesiGerekenMalzemeler() {
      this.operasyondataSource = new DataSource({
        store: new ArrayStore({
          data: null,
        }),
      });

      this.kriterler1 = {
        metin1: this.detayGor.evrakNo,
        queryKey: "LogoOperasyonBildirimTuketilmesiGerekenHammaddeler",
      };

      var yuk_mik = 500000;

      await this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then((response) => {
          if (response.status == 200) {
            this.$vs.notify({
              title: "Başarılı",
              text: "İşlem Başarılı.",
              color: "success",
              position: "top-center",
            });
            this.tuketimKontrolEt = [];
            var satirlar = JSON.parse(response.data.data.dataJson);
            this.tuketimKontrolEt = satirlar;
            satirlar.forEach(async (or) => {
              this.kriterler1 = {
                metin1: or.KARSILAMA_AMBARI.toString(),
                metin2: or.KOD.trim(),
                metin3: this.seciliSatir.IS_ISTASYONU.trim(),
                metin4: this.seciliSatir.OPERASYON.trim(),
                queryKey: "LogoOperasyonBildirimStokGetirYeni",
              };
              await this.$http
                .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
                .then((response01) => {
                  this.$vs.loading.close();
                  if (response01.status == 200) {
                    var satir = JSON.parse(response01.data.data.dataJson);
                    or.STOK_MIKTAR = satir[0].STOK;
                    or.KONTROL_STOK_MIKTAR = satir[0].STOK;
                    or.URETEBILECEKBIRIM = this.seciliSatir.BIRIM;

                    // && this.detayGor.pUretimMiktar
                    if (or.STOK_MIKTAR > 0 && or.IHTIYAC_MIKTAR > 0) {
                      var hesap = Number(
                        or.STOK_MIKTAR /
                          (or.IHTIYAC_MIKTAR / this.detayGor.isEMriMik)
                      ).toFixed(3);

                      or.URETEBILECEKMIKTAR = Number(Math.floor(hesap));

                      // Kazan hesabı

                      var kazanhesap = Number(
                        or.IHTIYAC_MIKTAR / this.kazanSayisi
                      );

                      var sonucKazan = Number(or.STOK_MIKTAR / kazanhesap);
                      this.kazanHammadde = Math.floor(sonucKazan);
                    } else {
                      or.URETEBILECEKMIKTAR = 0;
                    }
                    if (yuk_mik > or.URETEBILECEKMIKTAR) {
                      yuk_mik = or.URETEBILECEKMIKTAR;
                    }
                  } else {
                    or.STOK_MIKTAR = 0;
                    yuk_mik = 0;
                  }
                  this.detayGor.yukluHammadde =
                    yuk_mik + " " + this.seciliSatir.BIRIM;
                  this.uretimBildir.uretimYeterliStokMik = yuk_mik;

                  this.operasyondataSource
                    .store()
                    .insert(or)
                    .then(() => this.operasyondataSource.reload());
                });
            });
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

    async vardiyaBitirEdit() {
      this.vardiyaButonLoading = true;
      var cevap = await this.aralikGuncelmi(this.seciliSatir);
      if (cevap.length > 0) {
        this.$vs.notify({
          title: "Hata",
          text: "Sayfa Güncellenmesi Gerekli Sayfayı Yenileyin..!!",
          color: "danger",
          position: "top-center",
        });
        this.vardiyaButonLoading = false;
      } else {
        var kontrol = await this.calisanKontrol(this.seciliSatir.JOBNO);
        if (kontrol.length > 0) {
          var tarih = moment(new Date()).format("DD/MM/YYYY - HH:mm:ss");
          var req = {
            queryKey: "OperasyonPersonelSureBitir",
            args: [
              {
                key: "@ID",
                value: kontrol[0].ID.toString(),
              },
              {
                key: "@BITISTARIH",
                value: tarih,
              },
            ],
          };
          this.$http
            .post("v1/Dynamic/GetAllWithParams", req)
            .then(async (res) => {
              if (res.status == 200) {
                this.$vs.loading();
                var request = {
                  queryKey: "LogoOperasyonBildirimVardiyaBitti",
                  args: [
                    {
                      key: "@ID",
                      value: this.seciliSatir.SATIRID.toString(),
                    },
                    {
                      key: "@ISEMRINO",
                      value: this.seciliSatir.JOBNO,
                    },
                    {
                      key: "@UE_NO",
                      value: this.seciliSatir.UE_NO,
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
                this.$vs.loading();
                this.$http
                  .post("v1/Dynamic/GetAllWithParams", request)
                  .then(async (response) => {
                    this.vardiyaButonLoading = false;
                    this.popupVardiyaBitir = false;
                    if (response.status == 200) {
                      await this.operasyonDetayYenile();
                      this.dataSource.store()._array.forEach((a) => {
                        if (a.SATIRID == this.seciliSatir.SATIRID) {
                          a.VARDIYA_STATU = "BITTI";
                          a.BITISTARIH = moment(new Date()).format(
                            "DD/MM/YYYY - HH:mm:ss"
                          );
                        }
                      });
                    }
                    this.$vs.loading.close();
                  })
                  .catch((error) => {
                    this.vardiyaButonLoading = false;
                    this.$vs.notify({
                      title: "Hata",
                      text: error.response.data,
                      color: "danger",
                      position: "top-center",
                    });
                    this.$vs.loading.close();
                  });
              }
            })
            .catch((error) => {
              this.vardiyaButonLoading = false;
              this.$vs.notify({
                title: "Hata",
                text: error.response.data,
                color: "danger",
                position: "top-center",
              });
              this.$vs.loading.close();
            });
        } else {
          var request = {
            queryKey: "LogoOperasyonBildirimVardiyaBitti",
            args: [
              {
                key: "@ID",
                value: this.seciliSatir.SATIRID.toString(),
              },
              {
                key: "@ISEMRINO",
                value: this.seciliSatir.JOBNO,
              },
              {
                key: "@UE_NO",
                value: this.seciliSatir.UE_NO,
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
          this.$vs.loading();
          this.$http
            .post("v1/Dynamic/GetAllWithParams", request)
            .then(async (response) => {
              this.popupVardiyaBitir = false;
              this.vardiyaButonLoading = false;
              if (response.status == 200) {
                await this.operasyonDetayYenile();
                this.dataSource.store()._array.forEach((a) => {
                  if (a.SATIRID == this.seciliSatir.SATIRID) {
                    a.VARDIYA_STATU = "BITTI";
                    a.BITISTARIH = moment(new Date()).format(
                      "DD/MM/YYYY - HH:mm:ss"
                    );
                  }
                });
              }
              this.$vs.loading.close();
            })
            .catch((error) => {
              this.vardiyaButonLoading = false;
              this.$vs.notify({
                title: "Hata",
                text: error.response.data,
                color: "danger",
                position: "top-center",
              });
              this.$vs.loading.close();
            });
        }
        //
      }
    },

    async ayarOlustur() {
      var cevap = await this.aralikGuncelmi(this.seciliSatir);
      if (cevap.length > 0) {
        this.$vs.notify({
          title: "Hata",
          text: "Sayfa Güncellenmesi Gerekli Sayfayı Yenileyin..!!",
          color: "danger",
          position: "top-center",
        });
      } else {
        this.$vs.loading();
        var request = {
          queryKey: "OperasyonBildirimAyarOlustur",
          args: [
            {
              key: "@ID",
              value: this.seciliSatir.SATIRID.toString(),
            },
            {
              key: "@ISEMRINO",
              value: this.seciliSatir.JOBNO,
            },
            {
              key: "@BITISTARIH",
              value: moment(new Date()).format("DD/MM/YYYY - HH:mm:ss"),
            },
            {
              key: "@EVRAKNO",
              value: this.seciliSatir.EVRAKNO,
            },
            {
              key: "@JOBNO",
              value: this.seciliSatir.JOBNO,
            },
            {
              key: "@VARDIYA_STATU",
              value: "",
            },
            {
              key: "@URETIM_MIKTARI",
              value: "0",
            },
            {
              key: "@ISKARTA_MIKTARI",
              value: "0",
            },
            {
              key: "@FIRE_MIKTARI",
              value: "0",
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
              value: "A",
            },
            {
              key: "@VARDIYA",
              value: this.seciliSatir.VARDIYA,
            },
            {
              key: "@OPERATOR",
              value: this.seciliSatir.CALISAN_AD,
            },
            {
              key: "@DURSEBEPAD",
              value: "",
            },
            {
              key: "@DURSEBEPKOD",
              value: "",
            },
            {
              key: "@UE_NO",
              value: this.seciliSatir.UE_NO,
            },
            {
              key: "@TEZGAH",
              value: this.seciliSatir.IS_ISTASYONU,
            },
            {
              key: "@OPERASYON",
              value: this.seciliSatir.OPERASYON,
            },
          ],
        };

        this.$http
          .post("v1/Dynamic/GetAllWithParams", request)
          .then(async (response) => {
            this.$vs.loading.close();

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
                  a.STATU = "A";

                  a.BASLANGICTARIH = moment(new Date()).format(
                    "DD/MM/YYYY - HH:mm:ss"
                  );
                  this.seciliSatir.SATIRID = cevap[0].ID;
                  this.seciliSatir.STATU = "A";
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
          });
      }
    },
    async ayarBitir() {
      var cevap = await this.aralikGuncelmi(this.seciliSatir);
      if (cevap.length > 0) {
        this.$vs.notify({
          title: "Hata",
          text: "Sayfa Güncellenmesi Gerekli Sayfayı Yenileyin..!!",
          color: "danger",
          position: "top-center",
        });
      } else {
        this.$vs.loading();
        var request = {
          queryKey: "OperasyonBildirimAyarBitir",
          args: [
            {
              key: "@ID",
              value: this.seciliSatir.SATIRID.toString(),
            },
            {
              key: "@ISEMRINO",
              value: this.seciliSatir.JOBNO,
            },
            {
              key: "@BITISTARIH",
              value: moment(new Date()).format("DD/MM/YYYY - HH:mm:ss"),
            },
            {
              key: "@EVRAKNO",
              value: this.seciliSatir.EVRAKNO,
            },
            {
              key: "@JOBNO",
              value: this.seciliSatir.JOBNO,
            },
            {
              key: "@VARDIYA_STATU",
              value: "",
            },
            {
              key: "@URETIM_MIKTARI",
              value: "0",
            },
            {
              key: "@ISKARTA_MIKTARI",
              value: "0",
            },
            {
              key: "@FIRE_MIKTARI",
              value: "0",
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
              value: "U",
            },
            {
              key: "@VARDIYA",
              value: this.seciliSatir.VARDIYA,
            },
            {
              key: "@OPERATOR",
              value: this.seciliSatir.CALISAN_AD,
            },
            {
              key: "@DURSEBEPAD",
              value: "",
            },
            {
              key: "@DURSEBEPKOD",
              value: "",
            },
            {
              key: "@UE_NO",
              value: this.seciliSatir.UE_NO,
            },
            {
              key: "@TEZGAH",
              value: this.seciliSatir.IS_ISTASYONU,
            },
            {
              key: "@OPERASYON",
              value: this.seciliSatir.OPERASYON,
            },
          ],
        };

        this.$http
          .post("v1/Dynamic/GetAllWithParams", request)
          .then(async (response) => {
            this.$vs.loading.close();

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
                  a.STATU = "U";
                  a.BASLANGICTARIH = moment(new Date()).format(
                    "DD/MM/YYYY - HH:mm:ss"
                  );
                  this.seciliSatir.SATIRID = cevap[0].ID;
                  this.seciliSatir.STATU = "U";
                }
              });

              this.popupAyarBitir = false;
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
      }
    },
    async uretimBitir() {
      var cevap = await this.aralikGuncelmi(this.seciliSatir);
      if (cevap.length > 0) {
        this.$vs.notify({
          title: "Hata",
          text: "Sayfa Güncellenmesi Gerekli Sayfayı Yenileyin..!!",
          color: "danger",
          position: "top-center",
        });
      } else {
        this.uretimBitirPopup = false;
        var kontrol = await this.calisanKontrol(this.seciliSatir.JOBNO);

        if (kontrol.length > 0) {
          var tarih = moment(new Date()).format("DD/MM/YYYY - HH:mm:ss");
          var req = {
            queryKey: "OperasyonPersonelSureBitir",
            args: [
              {
                key: "@ID",
                value: kontrol[0].ID.toString(),
              },
              {
                key: "@BITISTARIH",
                value: tarih,
              },
            ],
          };
          this.$http
            .post("v1/Dynamic/GetAllWithParams", req)
            .then(async (res) => {
              if (res.status == 200) {
                this.$vs.loading();
                this.$vs.loading();
                var request = {
                  queryKey: "OperasyonBildirimUretimBitir",
                  args: [
                    {
                      key: "@ID",
                      value: this.seciliSatir.SATIRID.toString(),
                    },
                    {
                      key: "@ISEMRINO",
                      value: this.seciliSatir.JOBNO,
                    },
                    {
                      key: "@UE_NO",
                      value: this.seciliSatir.UE_NO,
                    },
                  ],
                };
                this.$http
                  .post("v1/Dynamic/GetAllWithParams", request)
                  .then(async (response) => {
                    this.$vs.loading.close();

                    if (response.status == 200) {
                      this.$vs.notify({
                        title: "Başarılı",
                        text: "İşlem Başarılı.",
                        color: "success",
                        position: "top-center",
                      });
                      this.tabIndex = 0;
                      this.tabback();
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
        } else {
          this.$vs.loading();
          var request = {
            queryKey: "OperasyonBildirimUretimBitir",
            args: [
              {
                key: "@ID",
                value: this.seciliSatir.SATIRID.toString(),
              },
              {
                key: "@ISEMRINO",
                value: this.seciliSatir.JOBNO,
              },
              {
                key: "@UE_NO",
                value: this.seciliSatir.UE_NO,
              },
            ],
          };
          this.$http
            .post("v1/Dynamic/GetAllWithParams", request)
            .then(async (response) => {
              this.$vs.loading.close();

              if (response.status == 200) {
                this.$vs.notify({
                  title: "Başarılı",
                  text: "İşlem Başarılı.",
                  color: "success",
                  position: "top-center",
                });
                this.tabIndex = 0;
                this.tabback();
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
        }
      }
    },
    //Ayar Bitir kısmına kadar tamam

    async durusbaslat() {
      this.durusButonLoading = true;
      this.$vs.dialog({
        type: "confirm",
        color: "danger",
        title: `Duruş Başlat`,
        text: "Duruş Başlatmak İstediğinizden Emin misiniz ?",
        acceptText: "Evet",
        cancelText: "Vazgeç",
        accept: async () => {
          var cevap = await this.aralikGuncelmi(this.seciliSatir); 
          if (cevap.length > 0) {
            this.$vs.notify({
              title: "Hata",
              text: "Sayfa Güncellenmesi Gerekli Sayfayı Yenileyin..!!",
              color: "danger",
              position: "top-center",
            });
            this.durusButonLoading = false;
          } else {
            this.seciliDurusTip = null;
            var kontrol = await this.calisanKontrol(this.seciliSatir.JOBNO);

            if (kontrol.length > 0) {
              var tarih = moment(new Date()).format("DD/MM/YYYY - HH:mm:ss");
              var req = {
                queryKey: "OperasyonPersonelSureBitir",
                args: [
                  {
                    key: "@ID",
                    value: kontrol[0].ID.toString(),
                  },
                  {
                    key: "@BITISTARIH",
                    value: tarih,
                  },
                ],
              };
              this.$http
                .post("v1/Dynamic/GetAllWithParams", req)
                .then(async (res) => {
                  this.durusButonLoading = false;
                  if (res.status == 200) {
                    this.$vs.loading();
                    var request = {
                      queryKey: "LogoOperasyonDurusBaslat",
                      args: [
                        {
                          key: "@ID",
                          value: this.seciliSatir.SATIRID.toString(),
                        },
                        {
                          key: "@ISEMRINO",
                          value: this.seciliSatir.JOBNO,
                        },
                        {
                          key: "@BITISTARIH",
                          value: moment(new Date()).format(
                            "DD/MM/YYYY - HH:mm:ss"
                          ),
                        },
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
                          key: "@ISKARTA_MIKTARI",
                          value: "0",
                        },
                        {
                          key: "@FIRE_MIKTARI",
                          value: "0",
                        },
                        {
                          key: "@VARDIYA_STATU",
                          value: "",
                        },
                        {
                          key: "@BASLANGICTARIH",
                          value: moment(new Date()).format(
                            "DD/MM/YYYY - HH:mm:ss"
                          ),
                        },
                        {
                          key: "@BITISTARIH",
                          value: "",
                        },
                        {
                          key: "@STATU",
                          value: "D",
                        },
                        {
                          key: "@VARDIYA",
                          value: this.seciliSatir.VARDIYA,
                        },
                        {
                          key: "@OPERATOR",
                          value: this.seciliSatir.CALISAN_AD,
                        },
                        {
                          key: "@DURSEBEPKOD",
                          value: "D7K",
                        },
                        {
                          key: "@DURSEBEPAD",
                          value: "DURUS",
                        },
                        {
                          key: "@UE_NO",
                          value: this.seciliSatir.UE_NO,
                        },
                        {
                          key: "@TEZGAH",
                          value: this.seciliSatir.IS_ISTASYONU,
                        },
                        {
                          key: "@OPERASYON",
                          value: this.seciliSatir.OPERASYON,
                        },
                      ],
                    };

                    this.$http
                      .post("v1/Dynamic/GetAllWithParams", request)
                      .then(async (response) => {
                        if (response.status == 200) {
                          this.popupDurusSec = false;
                          var cevap = JSON.parse(response.data.data.dataJson);
                          await this.operasyonDetayYenile();
                          this.dataSource.store()._array.forEach((a) => {
                            if (a.SATIRID == this.seciliSatir.SATIRID) {
                              a.SATIRID = cevap[0].ID;
                              a.STATU = "D";
                              a.DURSEBEPKOD = durus.DURSEBEPKOD;
                              a.DURSEBEPAD = durus.DURSEBEPAD;
                              a.BASLANGICTARIH = moment(new Date()).format(
                                "DD/MM/YYYY - HH:mm:ss"
                              );
                              this.seciliSatir.SATIRID = cevap[0].ID;
                              this.seciliSatir.STATU = "D";
                              this.seciliSatir.DURSEBEPKOD = "D7K";
                              this.seciliSatir.DURSEBEPAD = "DURUS";
                            }
                          });
                          this.$vs.loading.close();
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
                  }
                })
                .catch((error) => {
                  this.durusButonLoading = false;
                  this.$vs.notify({
                    title: "Hata",
                    text: error.response.data,
                    color: "danger",
                    position: "top-center",
                  });
                  this.$vs.loading.close();
                });
            } else {
              this.$vs.loading();
              var request = {
                queryKey: "LogoOperasyonDurusBaslat",
                args: [
                  {
                    key: "@ID",
                    value: this.seciliSatir.SATIRID.toString(),
                  },
                  {
                    key: "@ISEMRINO",
                    value: this.seciliSatir.JOBNO,
                  },
                  {
                    key: "@BITISTARIH",
                    value: moment(new Date()).format("DD/MM/YYYY - HH:mm:ss"),
                  },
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
                    key: "@ISKARTA_MIKTARI",
                    value: "0",
                  },
                  {
                    key: "@FIRE_MIKTARI",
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
                    value: "D",
                  },
                  {
                    key: "@VARDIYA",
                    value: this.seciliSatir.VARDIYA,
                  },
                  {
                    key: "@OPERATOR",
                    value: this.seciliSatir.CALISAN_AD,
                  },
                  {
                    key: "@DURSEBEPKOD",
                    value: "D7K",
                  },
                  {
                    key: "@DURSEBEPAD",
                    value: "DURUS",
                  },
                  {
                    key: "@UE_NO",
                    value: this.seciliSatir.UE_NO,
                  },
                  {
                    key: "@TEZGAH",
                    value: this.seciliSatir.IS_ISTASYONU,
                  },
                  {
                    key: "@OPERASYON",
                    value: this.seciliSatir.OPERASYON,
                  },
                ],
              };

              this.$http
                .post("v1/Dynamic/GetAllWithParams", request)
                .then(async (response) => {
                  this.durusButonLoading = false;
                  if (response.status == 200) {
                    this.popupDurusSec = false;
                    var cevap = JSON.parse(response.data.data.dataJson);
                    await this.operasyonDetayYenile();
                    this.dataSource.store()._array.forEach((a) => {
                      if (a.SATIRID == this.seciliSatir.SATIRID) {
                        a.SATIRID = cevap[0].ID;
                        a.STATU = "D";
                        a.DURSEBEPKOD = durus.DURSEBEPKOD;
                        a.DURSEBEPAD = durus.DURSEBEPAD;
                        a.BASLANGICTARIH = moment(new Date()).format(
                          "DD/MM/YYYY - HH:mm:ss"
                        );
                        this.seciliSatir.SATIRID = cevap[0].ID;
                        this.seciliSatir.STATU = "D";
                        this.seciliSatir.DURSEBEPKOD = "D7K";
                        this.seciliSatir.DURSEBEPAD = "DURUS";
                      }
                    });
                    this.$vs.loading.close();
                  }
                })
                .catch((error) => {
                  this.durusButonLoading = false;
                  this.$vs.notify({
                    title: "Hata",
                    text: error.response.data,
                    color: "danger",
                    position: "top-center",
                  });
                  this.$vs.loading.close();
                });
            }
          }
        },
        cancel: async () => {
          this.durusButonLoading = false;
        },
      });
    },
    async durusBitir() {
      this.popupDurusSec = true;
      this.seciliDurusTip = null;
      this.calisanSayisi = 0;
    },
    async durusBitirSend() {
      this.durusButonLoading = true;
      var cevap = await this.aralikGuncelmi(this.seciliSatir);
      if (cevap.length > 0) {
        this.$vs.notify({
          title: "Hata",
          text: "Sayfa Güncellenmesi Gerekli Sayfayı Yenileyin..!!",
          color: "danger",
          position: "top-center",
        });
        this.durusButonLoading = false;
      } else {
        if (this.secilidurus == "") {
          notify("Duruş Nedeni Seçili Değil", "error", 2000);
          this.durusButonLoading = false;
          return;
        }
        if (
          this.calisanSayisi == 0 ||
          this.calisanSayisi == null ||
          this.calisanSayisi < 0
        ) {
          this.$vs.notify({
            title: "Hata",
            text: "Personel Sayısı 0 Olamaz..!!",
            color: "danger",
            position: "top-center",
          });
          this.durusButonLoading = false;
          return;
        }
        this.$vs.loading();
        var request = {
          queryKey: "LogoOperasyonDurusBitir",
          args: [
            {
              key: "@ID",
              value: this.seciliSatir.SATIRID.toString(),
            },
            {
              key: "@DURKOD",
              value: this.secilidurus.DURSEBEPKOD,
            },
            {
              key: "@DURAD",
              value: this.secilidurus.DURSEBEPAD,
            },
            {
              key: "@ISEMRINO",
              value: this.seciliSatir.JOBNO,
            },
            {
              key: "@BITISTARIH",
              value: moment(new Date()).format("DD/MM/YYYY - HH:mm:ss"),
            },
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
              key: "@ISKARTA_MIKTARI",
              value: "0",
            },
            {
              key: "@FIRE_MIKTARI",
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
              value: "U",
            },
            {
              key: "@VARDIYA",
              value: this.seciliSatir.VARDIYA,
            },
            {
              key: "@OPERATOR",
              value: this.seciliSatir.CALISAN_AD,
            },
            {
              key: "@DURSEBEPKOD",
              value: "",
            },
            {
              key: "@DURSEBEPAD",
              value: "",
            },
            {
              key: "@UE_NO",
              value: this.seciliSatir.UE_NO,
            },
            {
              key: "@TEZGAH",
              value: this.seciliSatir.IS_ISTASYONU,
            },
            {
              key: "@OPERASYON",
              value: this.seciliSatir.OPERASYON,
            },
          ],
        };

        this.$http
          .post("v1/Dynamic/GetAllWithParams", request)
          .then(async (response) => {
            this.durusButonLoading = false;
            this.popupDurusBitir = false;
            this.$vs.notify({
              title: "Başarılı",
              text: "İşlem Başarılı.",
              color: "success",
              position: "top-center",
            });
            var cevap = JSON.parse(response.data.data.dataJson);
            await this.operasyonDetayYenile();
            this.dataSource.store()._array.forEach((a) => {
              if (a.SATIRID == this.seciliSatir.SATIRID) {
                a.SATIRID = cevap[0].ID;
                a.STATU = "U";
                a.DURSEBEPKOD = "";
                a.DURSEBEPAD = "";
                a.BASLANGICTARIH = moment(new Date()).format(
                  "DD/MM/YYYY - HH:mm:ss"
                );
                this.seciliSatir.SATIRID = cevap[0].ID;
                this.seciliSatir.STATU = "U";
                this.seciliSatir.DURSEBEPKOD = "";
                this.seciliSatir.DURSEBEPAD = "";
                this.popupDurusSec = false;
              }
            });
            this.$vs.loading.close();

            // calisan Sayisi
            var tarih = moment(new Date()).format("DD/MM/YYYY - HH:mm:ss");

            var req = {
              queryKey: "OperasyonPersonelSureBaslat",
              args: [
                {
                  key: "@EVRAKNO",
                  value: this.seciliSatir.UE_NO,
                },
                {
                  key: "@JOBNO",
                  value: this.seciliSatir.JOBNO,
                },
                {
                  key: "@PERSONELSAYISI",
                  value: this.calisanSayisi.toString(),
                },
                {
                  key: "@BASLANGICTARIH",
                  value: tarih,
                },
                {
                  key: "@HAREKETID",
                  value: cevap[0].ID.toString(),
                },
              ],
            };

            this.$http
              .post("v1/Dynamic/GetAllWithParams", req)
              .then((response) => {})
              .catch((error) => {
                this.durusButonLoading = false;
                this.$vs.loading.close();
                this.$vs.notify({
                  title: "Hata",
                  text: error.response.data,
                  color: "danger",
                  position: "top-center",
                });
              });
          })
          .catch((error) => {
            this.durusButonLoading = false;
            this.$vs.notify({
              title: "Hata",
              text: error.response.data,
              color: "danger",
              position: "top-center",
            });
            this.$vs.loading.close();
          });
      }
    },
    getAktifDurum(STATU) {
      if (
        this.seciliSatir.LINESTATUS == 0 ||
        this.seciliSatir.LINESTATUS == 1 ||
        this.seciliSatir.LINESTATUS == 2
      ) {
        switch (STATU) {
          case "U":
            return "Üretime Başlandı";
          case "A":
            return "Hazırlık Yapılıyor";
          case "D":
            return "Duruş Başlatıldı";
          case "B":
            return "Yeniden Başlatmayı Bekliyor"; //Alan 4
        }
      } else {
        return "Üretim Tamamlandı";
      }
    },
    getRenkGorun(STATU) {
      if (
        this.seciliSatir.LINESTATUS == 3 ||
        this.seciliSatir.LINESTATUS == 4
      ) {
        return "#dfdfdf";
      }
      if (this.seciliSatir.VARDIYA_STATU == "") {
        switch (STATU) {
          case "D":
            return "#DB4747";
          case "A":
            return "#FFF759";
          case "U":
            return "#29E761";
          case "B":
            return "#54C1F0"; //Alan 3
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
      if (VARDIYA_STATU == "BITTI") {
        return "#E6DBD4";
      } else if (VARDIYA_STATU == null) {
        return "#dfdfdf";
      } else if (VARDIYA_STATU == "") {
        return "#ffffff";
      }
    },
    closePopup() {
      this.popupAyar = false;
      this.popupAyarBitir = false;
      this.popupDurusBitir = false;
      this.popupVardiyaBitir = false;
      this.popupVardiyaBasla = false;
      this.uretimBitirPopup = false;
      this.tuketKontrolPopup = false;
      this.uretimeAraverPopup = false; //Alan 5
    },
    async duruslariGetir() {
      this.kriterler1 = {
        queryKey: "LogoOperasyonBildirimDuruslarLogodan",
      };
      var response = await this.$http.post(
        "v1/Dynamic/GetQueryReplaceData",
        this.kriterler1
      );
      this.duruslar = JSON.parse(response.data.data.dataJson);

      for (let i = 0; i < this.duruslar.length; i++) {
        if (!this.durusTipleri.includes(this.duruslar[i].SPECODE)) {
          this.durusTipleri.push(this.duruslar[i].SPECODE);
        }
      }
    },
    async vardiyalariGetir() {
      this.kriterler1 = {
        queryKey: "LogoOperasyonBildirimVardiyalar",
      };
      var response = await this.$http.post(
        "v1/Dynamic/GetQueryReplaceData",
        this.kriterler1
      );
      this.vardiyalar = JSON.parse(response.data.data.dataJson);
    },

    async araNedenleriGetir() {
      this.kriterler1 = {
        queryKey: "LogoOperasyonBildirimAravermeNedenleri",
      };
      var response = await this.$http.post(
        "v1/Dynamic/GetQueryReplaceData",
        this.kriterler1
      );
      this.aravermeNedenleri = JSON.parse(response.data.data.dataJson);
    },
    BarcodeRead() {
      this.popupCamera = true;
    },
    listener(listener) {
      this.barcodeCode = listener;
      this.popupCamera = false;
      this.listele();
    },
    CamClose() {
      this.popupCamera = false;
    },

    // Üretim Kayıtları İstekleri Buradan Altta
    async urtKayitlariClick() {
      this.dataSourceEtiket = new DataSource({
        store: new ArrayStore({
          data: null,
          key: "ID",
        }),
      });
    },

    //Ucantay Standart Palet Etiketi
    async yazdirStandart(selectedEtiketRow) {
      this.barcode.serinoQr = selectedEtiketRow.SERINO;
      this.barcode.eankod = selectedEtiketRow.EANKODU;
      this.barcode.sktTarih = selectedEtiketRow.SKT_TARIH;
      this.barcode.partiNo = selectedEtiketRow.LOTNUMBER;
      this.barcode.altserinoQr = selectedEtiketRow.ALTERNATIF_SERINO;
      this.yazdirPopup = false;

      var etiket = await this.etiketGetir(this.selectedEtiket);
      var printContent = await this.standartetiketeGonder(
        etiket,
        selectedEtiketRow
      );
      this.yazdirPopup = false;
      var disp_setting =
        "toolbar=no,location=no,directories=no,menubar=no, scrollbars=no,width=1000, height=1000";
      var myWindow = window.open("", "", disp_setting);
      myWindow.document.open();
      myWindow.document.write(printContent);
      myWindow.document.close();
      myWindow.focus();
    },
    standartetiketeGonder(etiket, data) {
      etiket = etiket.replaceAll(
        "@SERINO",
        this.$refs.serinoqrGenerator.$el.children[1].src
      );

      if (this.barcode.eankod != "") {
        etiket = etiket.replaceAll(
          "@EANKOD",
          this.$refs.barcodeGeneratoreankod.$el.src
        );
      }
      if (this.barcode.partiNo != "") {
        etiket = etiket.replaceAll(
          "@PartiNoBarcode",
          this.$refs.barcodeGeneratorparti.$el.src
        );
      }
      if (this.barcode.sktTarih != "") {
        etiket = etiket.replaceAll(
          "@SKTTarihBarcode",
          this.$refs.barcodeGeneratorskt.$el.src
        );
      }
      etiket = etiket.replaceAll(
        "@ALTSERINO",
        this.$refs.altserinoqrGenerator.$el.src
      );

      var brutToplam = this.seciliSatir.AGIRLIK * data.SF_MIKTAR;

      etiket = etiket.replaceAll("@BRUT", brutToplam.toFixed(3));
      var netToplam = data.NET * data.SF_MIKTAR;

      etiket = etiket.replaceAll("@NET", netToplam.toFixed(3));
      etiket = etiket.replaceAll(
        "@MUSTERIURUNKODU",
        data.MUSTERIURUNKODU == null ? "" : data.MUSTERIURUNKODU
      );
      etiket = etiket.replaceAll("@SERITEXTNO", data.SERINO);
      etiket = etiket.replaceAll("@EVRAKNO", data.EVRAKNO);
      etiket = etiket.replaceAll("@SKT_TARIH", data.SKT_TARIH);
      etiket = etiket.replaceAll("@LOTNUMBER", data.LOTNUMBERFORMATLI);
      etiket = etiket.replaceAll("@MUSTERIADI", data.CARI_UNVAN);
      etiket = etiket.replaceAll("@ULKEAD", data.ULKEAD);
      etiket = etiket.replaceAll("@AD", data.AD);
      etiket = etiket.replaceAll("@KOD", data.KOD);
      etiket = etiket.replaceAll("@MPSMIKTAR", this.seciliSatir.UE_PLN_MIKTAR);
      etiket = etiket.replaceAll(
        "@SIPARISNO",
        this.seciliSatir.SIPARIS_NO == null ? "" : this.seciliSatir.SIPARIS_NO
      );
      etiket = etiket.replaceAll(
        "@SAAT",
        moment(new Date()).format("HH:mm:ss")
      );
      etiket = etiket.replaceAll( "@TARIH",data.OLUSMATARIH == null ? "" : data.OLUSMATARIH );
      etiket = etiket.replaceAll("@SKTTarih", data.SKT_TARIH);
      etiket = etiket.replaceAll("@PartiNo", data.LOTNUMBER);
      etiket = etiket.replaceAll("@MIKTAR", data.SF_MIKTAR);
      etiket = etiket.replaceAll("@BIRIM", data.SF_UNIT);
      etiket = etiket.replaceAll("@MPSNO", data.UE_NO);
      etiket = etiket.replaceAll("@SIRANO", data.SIRANO);
      return etiket;
    },
    //Ucantay Hedef Palet Etiketi
    async yazdirStandartHedef(selectedEtiketRow) {
      console.log(selectedEtiketRow);
      this.barcode.serinoQr = selectedEtiketRow.SERINO;
      this.barcode.eankod = selectedEtiketRow.EANKODU;
      this.barcode.sktTarih = selectedEtiketRow.SKT_TARIH;
      this.barcode.partiNo = selectedEtiketRow.LOTNUMBER;
      this.barcode.altserinoQr = selectedEtiketRow.ALTERNATIF_SERINO;

      this.barcode.hedefQr =
        selectedEtiketRow.EANKODU +
        "+" +
        selectedEtiketRow.ALTERNATIF_SERINO +
        "+" +
        selectedEtiketRow.LOTNUMBER +
        "+" +
        selectedEtiketRow.SKT_TARIH +
        "+" +
        selectedEtiketRow.SF_MIKTAR;
      this.yazdirPopup = false;

      var etiket = await this.etiketGetir(this.selectedEtiket);
      var printContent = await this.hedefstandartetiketeGonder(
        etiket,
        selectedEtiketRow
      );
      this.yazdirPopup = false;
      var disp_setting =
        "toolbar=no,location=no,directories=no,menubar=no, scrollbars=no,width=1000, height=1000";
      var myWindow = window.open("", "", disp_setting);
      myWindow.document.open();
      myWindow.document.write(printContent);
      myWindow.document.close();
      myWindow.focus();
    },
    hedefstandartetiketeGonder(etiket, data) {
      etiket = etiket.replaceAll(
        "@SERINO",
        this.$refs.serinoqrGenerator.$el.children[1].src
      );
      etiket = etiket.replaceAll(
        "@HEDEFQR",
        this.$refs.qrHedef.$el.children[1].src
      );

      if (this.barcode.eankod != "") {
        etiket = etiket.replaceAll(
          "@EANKOD",
          this.$refs.barcodeGeneratoreankod.$el.src
        );
      }
      if (this.barcode.partiNo != "") {
        etiket = etiket.replaceAll(
          "@PartiNoBarcode",
          this.$refs.barcodeGeneratorparti.$el.src
        );
      }
      if (this.barcode.sktTarih != "") {
        etiket = etiket.replaceAll(
          "@SKTTarihBarcode",
          this.$refs.barcodeGeneratorskt.$el.src
        );
      }
      etiket = etiket.replaceAll(
        "@ALTSERINO",
        this.$refs.altserinoqrGenerator.$el.src
      );

      var brutToplam = this.seciliSatir.AGIRLIK * data.SF_MIKTAR;

      etiket = etiket.replaceAll("@BRUT", brutToplam.toFixed(3));
      var netToplam = data.NET * data.SF_MIKTAR;

      etiket = etiket.replaceAll("@NET", netToplam.toFixed(3));
      etiket = etiket.replaceAll(
        "@MUSTERIURUNKODU",
        data.MUSTERIURUNKODU == null ? "" : data.MUSTERIURUNKODU
      );
      etiket = etiket.replaceAll("@SERITEXTNO", data.SERINO);
      etiket = etiket.replaceAll("@EVRAKNO", data.EVRAKNO);
      etiket = etiket.replaceAll("@SKT_TARIH", data.SKT_TARIH);
      etiket = etiket.replaceAll("@LOTNUMBER", data.LOTNUMBERFORMATLI);
      etiket = etiket.replaceAll("@MUSTERIADI", data.CARI_UNVAN);
      etiket = etiket.replaceAll("@ULKEAD", data.ULKEAD);
      etiket = etiket.replaceAll("@AD", data.AD);
      etiket = etiket.replaceAll("@KOD", data.KOD);
      etiket = etiket.replaceAll("@MPSMIKTAR", this.seciliSatir.UE_PLN_MIKTAR);
      etiket = etiket.replaceAll(
        "@SIPARISNO",
        this.seciliSatir.SIPARIS_NO == null ? "" : this.seciliSatir.SIPARIS_NO
      );
      etiket = etiket.replaceAll(
        "@SAAT",
        moment(new Date()).format("HH:mm:ss")
      );
      etiket = etiket.replaceAll( "@TARIH",data.OLUSMATARIH == null ? "" : data.OLUSMATARIH );
      etiket = etiket.replaceAll("@SKTTarih", data.SKT_TARIH);
      etiket = etiket.replaceAll("@PartiNo", data.LOTNUMBER);
      etiket = etiket.replaceAll("@MIKTAR", data.SF_MIKTAR);
      etiket = etiket.replaceAll("@BIRIM", data.SF_UNIT);
      etiket = etiket.replaceAll("@MPSNO", data.UE_NO);
      etiket = etiket.replaceAll("@SIRANO", data.SIRANO);
      return etiket;
    },

    //HEDEF PALET ETİKETİ
    async hedefyazdir(selectedEtiketRow) {
      this.barcode.anlikQr = selectedEtiketRow.EANKODU;
      this.barcode.partiNo = selectedEtiketRow.LOTNUMBER;
      this.barcode.uretimTarih = selectedEtiketRow.URT_TARIH;
      this.barcode.sktTarih = selectedEtiketRow.SKT_TARIH;
      this.barcode.barcodeValue = selectedEtiketRow.SKT_TARIH;
      var etiket = await this.etiketGetir(this.selectedEtiket);
      var printContent = await this.hedefetiketeGonder(
        etiket,
        selectedEtiketRow
      );
      this.yazdirPopup = false;
      var disp_setting =
        "toolbar=no,location=no,directories=no,menubar=no, scrollbars=no,width=1000, height=1000";
      var myWindow = window.open("", "", disp_setting);
      myWindow.document.open();
      myWindow.document.write(printContent);
      myWindow.document.close();
      myWindow.focus();
    },
    hedefetiketeGonder(etiket, data) {
      etiket = _etiket.etiketbarkodDoldur(
        etiket,
        data,
        this.$refs.qrGenerator.$el.children[1].src,
        this.$refs.barcodeGeneratorparti.$el.src,
        this.$refs.barcodeGeneratoruretim.$el.src,
        this.$refs.barcodeGeneratorskt.$el.src
      );
      return etiket;
    },
    // Bu kısmda etiket satırı için gerekli mapleme işlemini yapıyorum satır datasını ona göre oluşturyorum
    async paletYazdir(data) {
      console.log(data);
      var satir = data.data;
      this.selectedEtiketRow = satir;
      this.selectedEtiketRow.UE_NO = this.seciliSatir.UE_NO;
      this.selectedEtiketRow.ULKEAD = this.seciliSatir.ULKEAD;
      this.selectedEtiketRow.CARI_UNVAN = this.seciliSatir.CARI_UNVAN;
      this.selectedEtiketRow.MUSTERIURUNKODU = this.PaletMusteriKod;
      this.selectedEtiketRow.BRUT = this.seciliSatir.BRUT;
      this.selectedEtiketRow.NET = this.seciliSatir.NET;
      this.selectedEtiketRow.EANKODU = this.koliPaletBarcode;
      this.yazdirPopup = true;
    },

    // Koli Etiketi Yazdırma Buradan Başlıyor
    //Standart Koli Etiketi Yazdırma
    async koliYazdir(data) {
      var satir = data.data;

      this.uretimBildir.rafomur = satir.RAF_OMRU;

      this.uretimBildir.lotFormat = null;
      this.uretimBildir.lotNo = "";
      this.uretimBildir.lotNoFormatli = "";

      this.kriterler1 = {
        metin1: satir.JOBNO,
        queryKey: "OperasyonBildirimTLSGetir",
      };
      await this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then((response) => {
          var satirlar = JSON.parse(response.data.data.dataJson);
          if (satirlar.length > 0) {
            this.uretimBildir.lotFormat = satirlar[0].TLSKOD.trim();
          }
          if (
            this.uretimBildir.lotFormat == null ||
            this.uretimBildir.lotFormat == ""
          ) {
            this.uretimBildir.lotFormat = satir.TLSKOD;
          }
        });
      this.changeDate();
      this.selectedEtiketRow = satir;
      this.selectedEtiketRow.UE_NO = satir.UE_NO;
      this.selectedEtiketRow.ULKEAD = satir.ULKEAD;
      this.selectedEtiketRow.CARI_UNVAN = satir.CARI_UNVAN;
      this.selectedEtiketRow.MUSTERIURUNKODU = satir.MUSTERIURUNKODU;
      this.selectedEtiketRow.BRUT = satir.BRUT;
      this.selectedEtiketRow.NET = satir.NET;
      this.selectedEtiketRow.EANKODU = satir.KOLI_BARKODU;
      this.koliyazdirPopup = true;
    },
    async yazdirKoliStandart(selectedEtiketRow) {
      if (
        this.uretimBildir.lotFormat == null ||
        this.uretimBildir.lotFormat == ""
      ) {
        notify("Lütfen lot Formatı Seçiniz !", "error", 1200);
        return;
      }

      this.barcode.serinoQr = selectedEtiketRow.EANKODU;
      this.barcode.eankod = selectedEtiketRow.EANKODU;

      this.barcode.toplabarkod =
        selectedEtiketRow.KOLI_BARKODU +
        this.uretimBildir.lotNo.replaceAll(".", "") +
        moment(this.uretimBildir.sktDate)
          .format("DD/MM/YYYY")
          .replaceAll("/", "")
          .substr(-6);

      var etiket = await this.etiketGetir(this.selectedEtiket);
      var printContent = await this.standartkolietiketeGonder(
        etiket,
        selectedEtiketRow
      );
      this.koliyazdirPopup = false;
      var disp_setting =
        "toolbar=no,location=no,directories=no,menubar=no, scrollbars=no,width=1000, height=1000";
      var myWindow = window.open("", "", disp_setting);
      myWindow.document.open();
      myWindow.document.write(printContent);
      myWindow.document.close();
      myWindow.focus();
    },
    standartkolietiketeGonder(etiket, data) {
      etiket = etiket.replaceAll(
        "@SERINO",
        this.$refs.serinoqrGenerator.$el.children[1].src
      );
      if (this.barcode.eankod != "") {
        etiket = etiket.replaceAll(
          "@EANKOD",
          this.$refs.barcodeGeneratoreankod.$el.src
        );
      }
      etiket = etiket.replaceAll(
        "@TOPLABARKOD",
        this.$refs.barcodeGeneratortoplam.$el.src
      );
      etiket = etiket.replaceAll(
        "@BRUT",
        data.AGIRLIK == null ? "" : data.AGIRLIK
      );
      etiket = etiket.replaceAll(
        "@BIRIM",
        data.BIRIM == null ? "" : data.BIRIM
      );
      etiket = etiket.replaceAll("@NET", data.NET == null ? "" : data.NET);
      etiket = etiket.replaceAll(
        "@MUSTERIURUNKODU",
        data.MUSTERIURUNKODU == null ? "" : data.MUSTERIURUNKODU
      );
      etiket = etiket.replaceAll(
        "@SKT_TARIH",
        moment(this.uretimBildir.sktDate).format("YYYY/MM/DD")
      );
      etiket = etiket.replaceAll("@LOTNUMBER", this.uretimBildir.lotNoFormatli);
      etiket = etiket.replaceAll("@MUSTERIADI", data.CARI_UNVAN);
      etiket = etiket.replaceAll("@ULKEAD", data.ULKEAD);
      etiket = etiket.replaceAll("@AD", data.ANA_URUN_ACIK);
      etiket = etiket.replaceAll("@KOD", data.ANA_URUN_KODU);

      if (data.EXPCTGNO == "R.KAHVE") {
        etiket = etiket.replaceAll("@KGR", "кофе");
      } else if (data.EXPCTGNO == "R.NANE") {
        etiket = etiket.replaceAll("@KGR", "мята");
      } else if (data.EXPCTGNO == "R.KIZ") {
        etiket = etiket.replaceAll("@KGR", "ДЕВОЧКА");
      } else if (data.EXPCTGNO == "R.ERKEK") {
        etiket = etiket.replaceAll("@KGR", "МУЖСКОЙ");
      } else if (data.EXPCTGNO == "A.ERKEK") {
        etiket = etiket.replaceAll("@KGR", "ذكر");
      } else if (data.EXPCTGNO == "A.KIZ") {
        etiket = etiket.replaceAll("@KGR", "بنت");
      } else {
        etiket = etiket.replaceAll(
          "@KGR",
          data.EXPCTGNO == null ? "" : data.EXPCTGNO
        );
      }

      etiket = etiket.replaceAll(
        "@KGR",
        data.EXPCTGNO == null ? "" : data.EXPCTGNO
      );
      etiket = etiket.replaceAll(
        "@SAAT",
        moment(new Date()).format("HH:mm:ss")
      );
      etiket = etiket.replaceAll("@MPSNO", data.UE_NO);
      return etiket;
    },

    async yazdirKoliAhududu(selectedEtiketRow) {
      if (
        this.uretimBildir.lotFormat == null ||
        this.uretimBildir.lotFormat == ""
      ) {
        notify("Lütfen lot Formatı Seçiniz !", "error", 1200);
        return;
      }
      this.barcode.serinoQr = selectedEtiketRow.EANKODU;
      this.barcode.eankod = selectedEtiketRow.EANKODU;

      var etiket = await this.etiketGetir(this.selectedEtiket);
      var printContent = await this.ahududukolietiketeGonder(
        etiket,
        selectedEtiketRow
      );
      this.koliyazdirPopup = false;
      var disp_setting =
        "toolbar=no,location=no,directories=no,menubar=no, scrollbars=no,width=1000, height=1000";
      var myWindow = window.open("", "", disp_setting);
      myWindow.document.open();
      myWindow.document.write(printContent);
      myWindow.document.close();
      myWindow.focus();
    },
    ahududukolietiketeGonder(etiket, data) {
      etiket = etiket.replaceAll(
        "@SERINO",
        this.$refs.serinoqrGenerator.$el.children[1].src
      );
      etiket = etiket.replaceAll(
        "@EANKOD",
        this.$refs.barcodeGeneratoreankod.$el.src
      );
      etiket = etiket.replaceAll("@BRUT", data.AGIRLIK);
      etiket = etiket.replaceAll("@NET", data.NET);
      etiket = etiket.replaceAll("@MUSTERIURUNKODU", data.MUSTERIURUNKODU);
      etiket = etiket.replaceAll(
        "@SKT_TARIH",
        moment(this.uretimBildir.sktDate).format("DD/MM/YYYY")
      );
      etiket = etiket.replaceAll("@LOTNUMBER", this.uretimBildir.lotNo);
      etiket = etiket.replaceAll("@MUSTERIADI", data.CARI_UNVAN);
      etiket = etiket.replaceAll("@ULKEAD", data.ULKEAD);
      etiket = etiket.replaceAll("@AD", data.ANA_URUN_ACIK);
      etiket = etiket.replaceAll("@KOD", data.ANA_URUN_KODU);
      etiket = etiket.replaceAll(
        "@SAAT",
        moment(new Date()).format("HH:mm:ss")
      );
      etiket = etiket.replaceAll("@MPSNO", data.UE_NO);
      return etiket;
    },

    async yazdirKoliBogurtlen(selectedEtiketRow) {
      if (
        this.uretimBildir.lotFormat == null ||
        this.uretimBildir.lotFormat == ""
      ) {
        notify("Lütfen lot Formatı Seçiniz !", "error", 1200);
        return;
      }
      this.barcode.serinoQr = selectedEtiketRow.EANKODU;
      this.barcode.eankod = selectedEtiketRow.EANKODU;

      var etiket = await this.etiketGetir(this.selectedEtiket);
      var printContent = await this.bogurtlenkolietiketeGonder(
        etiket,
        selectedEtiketRow
      );
      this.koliyazdirPopup = false;
      var disp_setting =
        "toolbar=no,location=no,directories=no,menubar=no, scrollbars=no,width=1000, height=1000";
      var myWindow = window.open("", "", disp_setting);
      myWindow.document.open();
      myWindow.document.write(printContent);
      myWindow.document.close();
      myWindow.focus();
    },
    bogurtlenkolietiketeGonder(etiket, data) {
      etiket = etiket.replaceAll(
        "@SERINO",
        this.$refs.serinoqrGenerator.$el.children[1].src
      );
      etiket = etiket.replaceAll(
        "@EANKOD",
        this.$refs.barcodeGeneratoreankod.$el.src
      );
      etiket = etiket.replaceAll("@BRUT", data.AGIRLIK);
      etiket = etiket.replaceAll("@NET", data.NET);
      etiket = etiket.replaceAll("@MUSTERIURUNKODU", data.MUSTERIURUNKODU);
      etiket = etiket.replaceAll(
        "@SKT_TARIH",
        moment(this.uretimBildir.sktDate).format("DD/MM/YYYY")
      );
      etiket = etiket.replaceAll("@LOTNUMBER", this.uretimBildir.lotNo);
      etiket = etiket.replaceAll("@MUSTERIADI", data.CARI_UNVAN);
      etiket = etiket.replaceAll("@ULKEAD", data.ULKEAD);
      etiket = etiket.replaceAll("@AD", data.ANA_URUN_ACIK);
      etiket = etiket.replaceAll("@KOD", data.ANA_URUN_KODU);
      etiket = etiket.replaceAll(
        "@SAAT",
        moment(new Date()).format("HH:mm:ss")
      );
      etiket = etiket.replaceAll("@MPSNO", data.UE_NO);
      return etiket;
    },

    async yazdirHangtag(selectedEtiketRow) {
      if (
        this.uretimBildir.lotFormat == null ||
        this.uretimBildir.lotFormat == ""
      ) {
        notify("Lütfen lot Formatı Seçiniz !", "error", 1200);
        return;
      }

      this.barcode.eankod = selectedEtiketRow.EANKODU;

      var etiket = await this.etiketGetir(this.selectedEtiket);
      var printContent = await this.hangtagkolietiketeGonder(
        etiket,
        selectedEtiketRow
      );
      this.koliyazdirPopup = false;
      var disp_setting =
        "toolbar=no,location=no,directories=no,menubar=no, scrollbars=no,width=1000, height=1000";
      var myWindow = window.open("", "", disp_setting);
      myWindow.document.open();
      myWindow.document.write(printContent);
      myWindow.document.close();
      myWindow.focus();
    },
    hangtagkolietiketeGonder(etiket, data) {
      if (this.barcode.eankod != "") {
        etiket = etiket.replaceAll(
          "@EANKOD",
          this.$refs.barcodeGeneratoreankod.$el.src
        );
      }

      etiket = etiket.replaceAll("@MUSTERIURUNKODU", data.MUSTERIURUNKODU);
      etiket = etiket.replaceAll(
        "@SKT_TARIH",
        moment(this.uretimBildir.sktDate).format("DD.MM.YYYY")
      );
      etiket = etiket.replaceAll("@LOTNUMBER", this.uretimBildir.lotNo);

      etiket = etiket.replaceAll("@AD", data.ANA_URUN_ACIK);
      etiket = etiket.replaceAll("@KOD", data.ANA_URUN_KODU);

      return etiket;
    },

    async yazdirMsiJgi(selectedEtiketRow) {
      if (
        this.uretimBildir.lotFormat == null ||
        this.uretimBildir.lotFormat == ""
      ) {
        notify("Lütfen lot Formatı Seçiniz !", "error", 1200);
        return;
      }

      this.barcode.eankod = selectedEtiketRow.EANKODU;

      var etiket = await this.etiketGetir(this.selectedEtiket);
      var printContent = await this.msijgikolietiketeGonder(
        etiket,
        selectedEtiketRow
      );
      this.koliyazdirPopup = false;
      var disp_setting =
        "toolbar=no,location=no,directories=no,menubar=no, scrollbars=no,width=1000, height=1000";
      var myWindow = window.open("", "", disp_setting);
      myWindow.document.open();
      myWindow.document.write(printContent);
      myWindow.document.close();
      myWindow.focus();
    },
    msijgikolietiketeGonder(etiket, data) {
      if (this.barcode.eankod != "") {
        etiket = etiket.replaceAll(
          "@EANKOD",
          this.$refs.barcodeGeneratoreankod.$el.src
        );
      }

      etiket = etiket.replaceAll("@MUSTERIURUNKODU", data.MUSTERIURUNKODU);
      etiket = etiket.replaceAll(
        "@SKT_TARIH",
        moment(this.uretimBildir.sktDate).format("DD.MM.YYYY")
      );
      etiket = etiket.replaceAll("@LOTNUMBER", this.uretimBildir.lotNo);

      etiket = etiket.replaceAll("@AD", data.ANA_URUN_ACIK);
      etiket = etiket.replaceAll("@KOD", data.ANA_URUN_KODU);

      return etiket;
    },

    async etiketGetir(selectedEtiket) {
      var etiketAdi = selectedEtiket;
      var response = await this.$http.get("v1/User/GetLabel?key=" + etiketAdi);
      if (response.status == 200) {
        var etiketMetni = response.data.data.labelData;

        return etiketMetni;
      } else {
        return "HATA";
      }
    },
    async etiketlistele() {
      if (this.detayGor.evrakNo == null || this.detayGor.evrakNo == "") {
        notify("Lütfen Evrak Detayı Seçiniz !", "error", 1200);
        return;
      }
      this.dataSourceEtiket = new DataSource({
        store: new ArrayStore({
          data: null,
          key: "ID",
        }),
      });

      this.$vs.loading();
      this.kriterler1 = {
        metin1: this.detayGor.evrakNo,
        queryKey: "UretimFisleriListele",
      };
      await this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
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

            if (satirlar.length == 0) {
              notify("Üretim Kayıtları Mevcut Değil..!", "warning", 3000);
            } else {
              this.dataSourceEtiket = new DataSource({
                store: new ArrayStore({
                  data: satirlar,
                  key: "SIRANO",
                }),
              });
            }

            // satirlar.forEach((or) => {
            //   this.dataSourceEtiket
            //     .store()
            //     .insert(or)
            //     .then(() => this.dataSourceEtiket.reload());
            // });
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
    async tuketimlistele() {
      if (this.detayGor.evrakNo == null || this.detayGor.evrakNo == "") {
        notify("Lütfen Evrak Detayı Seçiniz !", "error", 1200);
        return;
      }
      this.dataSourceTuketim = new DataSource({
        store: new ArrayStore({
          data: null,
        }),
      });
      this.$vs.loading();
      this.kriterler1 = {
        metin1: this.detayGor.evrakNo,
        queryKey: "OperasyonBildirimTuketimKayitlari",
      };
      await this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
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
            if (satirlar.length == 0) {
              notify("Tüketim Kayıtları Mevcut Değil..!", "warning", 3000);
            } else {
              this.dataSourceTuketim = new DataSource({
                store: new ArrayStore({
                  data: satirlar,
                }),
              });
            }

            // satirlar.forEach((or) => {
            //   this.dataSourceTuketim
            //     .store()
            //     .insert(or)
            //     .then(() => this.dataSourceTuketim.reload());
            // });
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

    //yetki kontrolü Üretim için yetterli stok miktarından fazla giriş yapma yetkisi
    async bildirimVermeYetkisi() {
      var userData = JSON.parse(localStorage.getItem("UserData"));
      var customerIdCode = userData.companies[0].customerId;
      this.$http
        .get("v1/User/GetComponentSettings?Id=" + customerIdCode)
        .then((cevapYetkisi) => {
          var yetkiKontrol = cevapYetkisi.data.data;
          yetkiKontrol.forEach((or) => {
            if (or.key == "Uretimicinyeterlistokmiktarindanfazla") {
              if (or.value.includes(userData.email)) {
                this.yetkiBilgisi = "var";
              }
              if (or.value == userData.email) {
                this.yetkiBilgisi = "var";
              }
            }
          });
        });

      return;
    },
    async butonbasmaYetkisi() {
      var userData = JSON.parse(localStorage.getItem("UserData"));
      var customerIdCode = userData.companies[0].customerId;
      this.$http
        .get("v1/User/GetComponentSettings?Id=" + customerIdCode)
        .then((cevapYetkisi) => {
          var yetkiKontrol = cevapYetkisi.data.data;
          //console.log(this.butonyetkiBilgisi);
          yetkiKontrol.forEach((or) => {
            if (or.key == "ButonGormeYetkisiVar") {
              if (or.value.includes(userData.email)) {
                this.butonyetkiBilgisi = "var";
                // console.log(this.butonyetkiBilgisi);
              }
              if (or.value == userData.email) {
                this.butonyetkiBilgisi = "var";
                //  console.log(this.butonyetkiBilgisi);
              }
            }
          });
        });
      // console.log(this.butonyetkiBilgisi);
      return;
    },
    async tumStokTuketmeYetkisivarmi() {
      var userData = JSON.parse(localStorage.getItem("UserData"));
      var customerIdCode = userData.companies[0].customerId;
      this.$http
        .get("v1/User/GetComponentSettings?Id=" + customerIdCode)
        .then((cevapYetkisi) => {
          var yetkiKontrol = cevapYetkisi.data.data;

          yetkiKontrol.forEach((or) => {
            if (or.key == "OkutTuketSenNeTukettinTumStokYetkisi") {
              if (or.value.includes(userData.email)) {
                this.tumStokTuketmeYetkisi = "var";
              }
              if (or.value == userData.email) {
                this.tumStokTuketmeYetkisi = "var";
              }
            }
          });
        });

      return;
    },
    async malzemeYuklemeYetkisi() {
      var userData = JSON.parse(localStorage.getItem("UserData"));
      var customerIdCode = userData.companies[0].customerId;
      this.$http
        .get("v1/User/GetComponentSettings?Id=" + customerIdCode)
        .then((cevapYetkisi) => {
          var yetkiKontrol = cevapYetkisi.data.data;

          yetkiKontrol.forEach((or) => {
            if (or.key == "MalzemeYuklemeYetkisi") {
              if (or.value.includes(userData.email)) {
                this.stokYukleme = "var";
              }
              if (or.value == userData.email) {
                this.stokYukleme = "var";
              }
            }
          });
        });

      return;
    },
    async malzemeIndirmeYetkisi() {
      var userData = JSON.parse(localStorage.getItem("UserData"));
      var customerIdCode = userData.companies[0].customerId;
      this.$http
        .get("v1/User/GetComponentSettings?Id=" + customerIdCode)
        .then((cevapYetkisi) => {
          var yetkiKontrol = cevapYetkisi.data.data;

          yetkiKontrol.forEach((or) => {
            if (or.key == "MalzemeIndirmeYetkisi") {
              if (or.value.includes(userData.email)) {
                this.stokIndırme = "var";
              }
              if (or.value == userData.email) {
                this.stokIndırme = "var";
              }
            }
          });
        });

      return;
    },
    async fazlaUretimYuzdesi() {
      var userData = JSON.parse(localStorage.getItem("UserData"));
      var customerIdCode = userData.companies[0].customerId;
      this.$http
        .get("v1/User/GetComponentSettings?Id=" + customerIdCode)
        .then((cevapYetkisi) => {
          var yetkiKontrol = cevapYetkisi.data.data;

          yetkiKontrol.forEach((or) => {
            if (or.key == "FazlaUretimToleransMiktariYuzdesi") {
              this.uretimToleransYuzdesi = Number(or.value);
            }
          });
        });

      return;
    },
    async topluStokindirme() {
      var userData = JSON.parse(localStorage.getItem("UserData"));
      var customerIdCode = userData.companies[0].customerId;
      this.$http
        .get("v1/User/GetComponentSettings?Id=" + customerIdCode)
        .then((cevapYetkisi) => {
          var yetkiKontrol = cevapYetkisi.data.data;

          yetkiKontrol.forEach((or) => {
            if (or.key == "TopluStokIndirmeYetkisi") {
              if (or.value.includes(userData.email)) {
                this.topluStokIndirmeYetkisi = "var";
              }
              if (or.value == userData.email) {
                this.topluStokIndirmeYetkisi = "var";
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
.ColumnsColor {
  background-color: #f8f8ff;
}

[dir] .vdp-datepicker input {
  background-color: #f8f8ff;
}
[dir] .con-select .vs-select--input {
  background-color: #f8f8ff;
}
.vs-con-input {
  color: #911800;
}
[dir] .vs-input--input.normal {
  font-weight: bold;
}
.flex-tab-row ul {
  position: relative;
}
.flex-tab-row ul li:first-child {
  float: left;
}
.flex-tab-row ul li:nth-child(2) {
  float: left;
}
.flex-tab-row ul li:nth-child(3) {
  float: left;
  display: none;
}
.flex-tab-row ul li:nth-child(4) {
  float: left;
}
.flex-tab-row ul li:nth-child(6) {
  display: none;
}
.flex-tab-row ul li:last-child {
  display: none;
}
.nav-pills .mytab .nav-link:not(.active) {
  background-color: #4caf50 !important;
  opacity: 0.5;
}

.nav-pills .mytab .nav-link {
  background-color: #28c76f;
  border-radius: 5px;
  border: none;
  color: white;
  padding: 8px;
  text-align: center;
  text-decoration: none;
  display: inline-block;
  font-size: 15px;
  margin: 4px 2px;
  cursor: pointer;
  width: 200px;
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
