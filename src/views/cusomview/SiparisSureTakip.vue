<template>
  <div>
    <vs-tabs v-model="selectedTab">
      <vs-tab label="Üretim Emirleri" key="0" @click="tabback()">
        <div class="vx-row">
          <div class="vx-col w-full lg:w-10/12"></div>
          <div class="vx-col w-full lg:w-2/12">
            <vs-button
              class="w-full"
              color="success"
              @click="listele()"
              style="margin-top: 20px; float: right"
            >İşleri Listele</vs-button>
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
              <DxColumn data-field="ID" caption="ID" :visible="false" sort-order="desc" />

              <DxColumn data-field="EVRAKNO" caption="Üretim Emri" />
              <DxColumn data-field="MUSTERIKODU" caption="Müşteri Kodu" />
              <DxColumn data-field="MUSTERIKODU_AD" caption="Müşteri Ad" />
              <DxColumn
                :width="90"
                data-field="TARIH"
                :visible="true"
                caption="Tarih"
                :allow-editing="false"
                data-type="date"
              ></DxColumn>
              <DxColumn data-field="TEZGAH" caption="Tezgah Kodu" />
              <DxColumn
                data-field="STATU"
                caption="Durum"
                :width="160"
                cell-template="statuTemplate"
              />

              <template #statuTemplate="{ data }">
                <div class="flex flex-wrap">
                  <div v-if="data.data.STATU!=null">
                    <vs-chip
                      transparent
                      color="dark"
                      v-if="
                        data.data.STATU == 'B' && data.data.VARDIYA_STATU == ''
                      "
                    >Üretim Bitti</vs-chip>
                    <vs-chip
                      transparent
                      color="success"
                      v-if="
                        data.data.STATU == 'U' && data.data.VARDIYA_STATU == ''
                      "
                    >Üretim Başladı</vs-chip>
                    <vs-chip
                      transparent
                      color="danger"
                      v-if="
                        data.data.STATU == 'D' && data.data.VARDIYA_STATU == ''
                      "
                    >Duraklamada</vs-chip>
                    <vs-chip
                      transparent
                      color="warning"
                      v-if="
                        data.data.STATU == 'A' && data.data.VARDIYA_STATU == ''
                      "
                    >Hazırlık Yapılıyor</vs-chip>
                    <vs-chip
                      transparent
                      color="danger"
                      v-if="data.data.VARDIYA_STATU == 'BITTI'"
                    >Vardiya Başlatılmayı Bekliyor</vs-chip>
                  </div>

                  <div v-if="data.data.STATU == null">
                    <vs-chip transparent color="#303030">Başlatılmayı Bekliyor</vs-chip>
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
              <template #settingTemplate="{ data }" style="margin-bottom: 0px !important">
                <div class="vx-row" style="margin-top: 10px">
                  <div class="vx-col w-full">
                    <vs-button
                      class="w-full"
                      v-if="data.data.SATIRID == null"
                      size="small"
                      color="success"
                      @click="uretimBaslatKontrol(data.data)"
                    >Üretim Başlat</vs-button>
                    <vs-button
                      class="w-full"
                      color="#007AAE"
                      size="small"
                      v-if="data.data.SATIRID != null"
                      @click="detayGit(data.data)"
                    >Detay</vs-button>
                  </div>
                </div>
              </template>
              <DxColumnFixing :enabled="true" />

              <DxGroupPanel :visible="false" />
              <DxSearchPanel :visible="false" :highlight-case-sensitive="true" />
              <DxGrouping :auto-expand-all="false" />
              <DxPager :allowed-page-sizes="pageSizes" :show-page-size-selector="true" />
              <DxPaging :page-size="100" />
            </DxDataGrid>
          </div>
        </div>
      </vs-tab>
      <vs-tab label="Bildirim Ekranı" key="1">
        <div :style="{ display: divDisplay }">
          <div
            class="vx-row"
            v-if="this.seciliSatir.length != 0"
            :style="` border: 15px solid ${getRenkGorun(
            seciliSatir.STATU
          )}; background-color:${getRenkBG(seciliSatir.VARDIYA_STATU)}`"
          >
            <div class="vx-col w-full">
              <div class="vx-row">
                <div class="vx-col w-full lg:w-7/12">
                  <div class="vx-row" style="margin-top: 10px">
                    <div class="vx-col w-full" style="text-align: center !important">
                      <h2 v-if="seciliSatir.VARDIYA_STATU == ''">
                        <b>{{ getAktifDurum(seciliSatir["STATU"]) }}</b>
                        <b v-if="seciliSatir.STATU == 'D'">- {{ seciliSatir.DURSEBEPAD }}</b>
                      </h2>
                      <h2 v-if="seciliSatir.VARDIYA_STATU == 'BITTI'">Vardiya Başlatılmayı Bekliyor</h2>
                    </div>
                  </div>
                  <div class="vx-row" style="margin-top: 10px">
                    <div class="vx-col sm:w-2/12" style="margin-top: 7px">
                      <span>Sipariş No</span>
                    </div>
                    <div class="vx-col sm:w-4/12">
                      <vs-input
                        class="w-full"
                        placeholder="Sipariş No"
                        disabled
                        v-model="seciliSatir.EVRAKNO"
                      />
                    </div>
                    <div class="vx-col sm:w-1/12"></div>
                    <div class="vx-col sm:w-5/12"></div>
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
                        v-model="seciliSatir.VARDIYA"
                      />
                    </div>

                    <div class="vx-col sm:w-6/12"></div>
                  </div>

                  <div class="vx-row" style="margin-top: 10px">
                    <div class="vx-col sm:w-2/12" style="margin-top: 7px">
                      <span>Operator Grup Kod</span>
                    </div>
                    <div class="vx-col sm:w-4/12">
                      <vs-input
                        class="w-full"
                        placeholder="Operator Grup Kodu"
                        disabled
                        v-model="seciliSatir.OPERATORKOD"
                      />
                    </div>
                    <div class="vx-col sm:w-3/12">
                      <vs-button
                        @click="personelBildirimi()"
                        v-if="seciliSatir.STATU!='B'"
                        class="w-full"
                        :disabled="seciliSatir.VARDIYA_STATU == 'BITTI'||seciliSatir.STATU=='D'"
                      >Personel Bildirimi</vs-button>
                    </div>
                    <div class="vx-col sm:w-3/12"></div>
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
                          <td>süre</td>

                          <td rowspan="3" style="text-align: center">süre SAAT</td>
                        </tr>
                        <tr>
                          <td>Pl. Bitiş Tarihi</td>
                          <td>süre</td>
                        </tr>
                      </table>
                    </div>
                  </div>

                  <vs-divider />
                  <div class="vx-row">
                    <div class="vx-col w-full" v-if="seciliSatir.STATU!='B'">
                      <div class="vx-row" style="margin-top: 10px">
                        <div class="vx-col w-full sm:w-6/12">
                          <vs-button
                            size="large"
                            color="warning"
                            class="w-full"
                            v-if="seciliSatir.STATU != 'A'"
                            :disabled="
                        seciliSatir.STATU === 'D' ||
                        seciliSatir.VARDIYA_STATU == 'BITTI'
                      "
                            @click="hazirlıkBaslat()"
                          >Hazırlık Başlat</vs-button>
                          <vs-button
                            color="warning"
                            size="large"
                            class="w-full"
                            v-if="seciliSatir.STATU === 'A'"
                            :disabled="seciliSatir.VARDIYA_STATU == 'BITTI'"
                            @click="hazirlikBitir()"
                          >Hazırlık Bitir</vs-button>
                        </div>
                        <div class="vx-col w-full sm:w-6/12">
                          <vs-button
                            color="danger"
                            class="w-full"
                            size="large"
                            v-if="seciliSatir.STATU != 'D'"
                            :disabled="seciliSatir.VARDIYA_STATU == 'BITTI'"
                            @click="()=>{  popupDurusSec = true;}"
                          >Duruş Başlat</vs-button>
                          <vs-button
                            color="danger"
                            size="large"
                            class="w-full"
                            :disabled="seciliSatir.VARDIYA_STATU == 'BITTI'"
                            v-if="seciliSatir.STATU === 'D'"
                            @click="durusBitir()"
                          >Duruş Bitir</vs-button>
                        </div>
                      </div>
                      <div class="vx-row" style="margin-top: 10px; margin-bottom: 10px">
                        <div class="vx-col w-full sm:w-6/12">
                          <vs-button
                            color="#007AAE"
                            size="large"
                            class="w-full"
                            @click="()=>{popupVardiyaSecbasla=true;}"
                            v-if="seciliSatir.VARDIYA_STATU == 'BITTI' ||seciliSatir.VARDIYA_STATU == null"
                          >Vardiya Başlat</vs-button>
                          <vs-button
                            color="#54C1F0"
                            size="large"
                            class="w-full"
                            @click="uretimBitirebilirmi2()"
                            v-if="seciliSatir.VARDIYA_STATU == ''"
                          >Vardiya Bitir</vs-button>
                        </div>
                        <div class="vx-col sm:w-6/12 w-full" v-if="seciliSatir.STATU == 'U'">
                          <vs-button
                            @click="uretimBitirebilirmi()"
                            color="#304040"
                            size="large"
                            class="w-full"
                            style="float: right"
                          >Üretim Tamamlandı / Bitti</vs-button>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div class="vx-row" style="margin-top: 15px">
                <div class="vx-col sm:w-4/12 w-full">
                  <label>
                    <h3>
                      <b>Üretim İçin Gerekli Hammadde ve Yardımcı Malzemeler</b>
                    </h3>
                  </label>
                </div>
                <div class="vx-col sm:w-8/12 w-full"></div>
              </div>
              <div class="vx-row" style="margin-top: 15px">
                <div class="vx-col w-full">
                  <DxDataGrid
                    :data-source="hammaddeSource"
                    width="100%"
                    height="650px"
                    :word-wrap-enabled="false"
                    :show-borders="true"
                    :show-row-lines="true"
                    :show-column-lines="true"
                    :allow-column-reordering="true"
                    :allow-column-resizing="true"
                    :column-auto-width="true"
                    :remote-operations="false"
                    column-resizing-mode="widget"
                    :column-min-width="50"
                  >
                    <DxPager
                      :show-page-size-selector="false"
                      allowed-page-sizes="0"
                      :show-info="true"
                    />
                    <DxPaging :page-size="0" />
                    <DxEditing
                      :allow-updating="false"
                      :allow-adding="false"
                      :allow-deleting="false"
                      :use-icons="true"
                      mode="cell"
                    />

                    <DxGroupPanel :visible="false" />
                    <DxHeaderFilter :visible="false" />
                    <DxFilterRow :visible="true" />
                    <DxFilterPanel :visible="true" />
                    <DxGrouping :auto-expand-all="false" />
                    <DxExport :enabled="false" :allow-export-selected-data="true" />
                    <DxColumn
                      caption="İşlem"
                      :width="120"
                      alignment="left"
                      :fixed="true"
                      fixedPosition="left"
                      cell-template="settingTemplate"
                    />
                    <template #settingTemplate="{ data }" style="margin-bottom: 0px !important">
                      <div class="vx-row" style="margin-top: 10px">
                        <div class="vx-col w-full">
                          <vs-button
                            class="w-full"
                            v-if="seciliSatir.STATU == 'U'&&seciliSatir.VARDIYA_STATU ==''"
                            color="danger"
                            size="small"
                            @click="fireBildir(data.data)"
                          >Fire Bildir</vs-button>
                        </div>
                      </div>
                    </template>

                    <DxColumn data-field="KOD" caption="MALZEME KODU"></DxColumn>
                    <DxColumn data-field="AD" caption="MALZEME ADI"></DxColumn>
                    <DxColumn data-field="SAC_TIPI" caption="SAC TİPİ"></DxColumn>
                    <DxColumn data-field="RENK" caption="RENK"></DxColumn>
                    <DxColumn
                      data-field="MIKTAR"
                      caption="MİKTAR"
                      alignment="right"
                      format="#,##0.###"
                      data-type="number"
                    ></DxColumn>
                    <DxColumn data-field="SF_UNIT" caption="BİRİM" :allow-editing="false"></DxColumn>
                  </DxDataGrid>
                </div>
              </div>
            </div>
          </div>
        </div>
      </vs-tab>
    </vs-tabs>
    <!-- Üretime Başlarken Seçilen Vardiya -->
    <vs-popup class="holamundo" title="Vardiya Seç" height="auto" :active.sync="popupVardiyaSec">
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
                <vs-button
                  class="w-full"
                  @click="()=>{seciliSatir.VARDIYA=vardiya.KOD; popupVardiyaSec=false; popupOperatorSec=true;}"
                >{{ vardiya.KOD + " - " + vardiya.AD }}</vs-button>
              </th>
            </tr>
          </table>
        </div>
        <div class="vx-col sm:w-1/3 w-full"></div>
      </div>
    </vs-popup>
    <vs-popup class="holamundo" title="Vardiya Seç" height="auto" :active.sync="popupOperatorSec">
      <div class="text" style="margin: 5% !important">
        <p style="text-align: center !important">
          <b>Lütfen Operator Grubu Seçiniz</b>
        </p>
      </div>
      <div class="vx-row" style="margin: 5% !important;max-height:400px;overflow: scroll;">
        <div class="vx-col sm:w-1/3 w-full"></div>
        <div class="vx-col sm:w-1/3 w-full">
          <table v-for="grup in gruplar">
            <tr>
              <th class="header" style="border: none !important">
                <vs-button
                  class="w-full"
                  @click="uretimBaslat(grup,seciliSatir)"
                >{{ grup.OPERATORKOD}}</vs-button>
              </th>
            </tr>
          </table>
        </div>
        <div class="vx-col sm:w-1/3 w-full"></div>
      </div>
    </vs-popup>
    <!-- Üretim Bİtirirken -->
    <vs-popup class="holamundo" title="Uyarı" height="auto" :active.sync="uretimBitirPopup">
      <div class="text" style="margin: 5% !important">
        <p style="text-align: center !important">
          <b>Üretimi Bitirmek İstediğinize Emin Misiniz?</b>
        </p>
      </div>

      <div class="vx-row" style="margin: 5% !important">
        <div class="vx-col sm:w-1/2 w-full">
          <vs-button color="success" type="border" class="w-full" @click="uretimBitir()">Evet</vs-button>
        </div>
        <div class="vx-col sm:w-1/2 w-full">
          <vs-button class="w-full" color="danger" type="border" @click="closePopup()">Hayır</vs-button>
        </div>
      </div>
    </vs-popup>
    <!-- Duruş Başlatırken -->
    <!-- durus popup -->
    <vs-popup class="holamundo" title="Duruş Seç" height="auto" :active.sync="popupDurusSec">
      <div class="text" style="margin: 5% !important">
        <p style="text-align: center !important">
          <b>Duruş Seçiniz</b>
        </p>
      </div>

      <div class="vx-row" style="margin: 5% !important">
        <div class="vx-col sm:w-1/3 w-full"></div>
        <div class="vx-col sm:w-1/3 w-full">
          <table v-for="durus in duruslar">
            <tr>
              <th class="header" style="border: none !important">
                <vs-button
                  class="w-full"
                  @click="durusBaslat(durus)"
                >{{ durus.DURSEBEPKOD + " - " + durus.DURSEBEPAD }}</vs-button>
              </th>
            </tr>
          </table>
        </div>
        <div class="vx-col sm:w-1/3 w-full"></div>
      </div>
    </vs-popup>

    <!-- Vardiya Bitir Başlat popup -->
    <vs-popup class="holamundo" title="Uyarı" height="auto" :active.sync="popupVardiyaBitir">
      <div class="text" style="margin: 5% !important">
        <p style="text-align: center !important">
          <b>Vardiya Bitirmek İstediğinize Emin Misiniz?</b>
        </p>
      </div>

      <div class="vx-row" style="margin: 5% !important">
        <div class="vx-col sm:w-1/2 w-full">
          <vs-button color="success" type="border" class="w-full" @click="vardiyaBitir()">Evet</vs-button>
        </div>
        <div class="vx-col sm:w-1/2 w-full">
          <vs-button class="w-full" color="danger" type="border" @click="closePopup()">Hayır</vs-button>
        </div>
      </div>
    </vs-popup>
    <vs-popup
      class="holamundo"
      title="Vardiya Seç"
      height="auto"
      :active.sync="popupVardiyaSecbasla"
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
                <vs-button
                  class="w-full"
                  @click="vardiyaBasla(vardiya)"
                >{{ vardiya.KOD + " - " + vardiya.AD }}</vs-button>
              </th>
            </tr>
          </table>
        </div>
        <div class="vx-col sm:w-1/3 w-full"></div>
      </div>
    </vs-popup>

    <!-- personelBildirimi -->

    <vs-popup
      class="holamundo"
      title="Personel Hareketleri"
      height="auto"
      :active.sync="popupPersonel"
    >
      <div class="vx-row" style="margin: 1% !important">
        <div class="vx-col w-full">
          <DxDataGrid
            :data-source="personelSource"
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
            height="400px"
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

            <DxColumn data-field="OPERATORKOD" caption="Operator Grubu" />
            <DxColumn data-field="PERSAD" caption="Personel Adı" />
            <DxColumn data-field="PERSKOD" caption="Personel Kod" />

            <DxColumn
              caption="İşlem"
              :width="155"
              alignment="right"
              :fixed="true"
              fixedPosition="right"
              cell-template="settingTemplate"
            />
            <template #settingTemplate="{ data }" style="margin-bottom: 0px !important">
              <div class="vx-row" style="margin-top: 10px">
                <div class="vx-col w-full">
                  <vs-button
                    class="w-full"
                    color="danger"
                    size="small"
                    v-if="data.data.BASLANGICTARIH==null"
                    @click="personelSec(data.data)"
                  >Gidiyorum</vs-button>
                  <vs-button
                    class="w-full"
                    color="success"
                    size="small"
                    v-if="data.data.BASLANGICTARIH!=null&&data.data.BITISTARIH==null"
                    @click="personelGeldi(data.data)"
                  >Geldim</vs-button>
                </div>
              </div>
            </template>
            <DxColumnFixing :enabled="true" />

            <DxGroupPanel :visible="false" />
            <DxSearchPanel :visible="false" :highlight-case-sensitive="true" />
            <DxGrouping :auto-expand-all="false" />
            <DxPager :allowed-page-sizes="pageSizes" :show-page-size-selector="true" />
            <DxPaging :page-size="100" />
          </DxDataGrid>
        </div>
      </div>
    </vs-popup>
    <vs-popup
      class="holamundo"
      title="Vardiya Seç"
      height="auto"
      :active.sync="popupPersonelSebepler"
    >
      <div class="text" style="margin: 5% !important">
        <p style="text-align: center !important">
          <b>Lütfen Sebep Seçiniz</b>
        </p>
      </div>

      <div class="vx-row" style="margin: 5% !important;max-height:500px;overflow: scroll;">
        <div class="vx-col sm:w-1/3 w-full"></div>
        <div class="vx-col sm:w-1/3 w-full">
          <table v-for="sebep in sebepler">
            <tr>
              <th class="header" style="border: none !important">
                <vs-button
                  class="w-full"
                  @click="personelBildirimiYap(sebep)"
                >{{ sebep.SEBEP + " - " + sebep.SEBEPAD }}</vs-button>
              </th>
            </tr>
          </table>
        </div>
        <div class="vx-col sm:w-1/3 w-full"></div>
      </div>
    </vs-popup>
    <vs-popup class="holamundo" title="Fire Bildir" height="auto" :active.sync="popupFire">
      <div class="vx-row">
        <div class="vx-col w-full">
          <h5>
            Malzeme Ad:
            <b>{{seciliFire.AD}}</b>
          </h5>
        </div>
      </div>
      <div class="vx-row">
        <div class="vx-col sm:w-1/2 w-full">
          <h5>
            Malzeme Kodu:
            <b>{{seciliFire.KOD}}</b>
          </h5>
        </div>
      </div>

      <div class="vx-row" style="margin-top:20px">
        <div class="vx-col w-full">
          <label>Fire Bilgisi</label>
          <vs-textarea v-model="fireNot" maxlength="148" label="Fire Bilgisi" height="75px" />
        </div>
      </div>
      <div class="vx-row" style="margin-top:20px">
        <div class="vx-col w-full">
          <vs-button class="w-full" @click="fireBildirimiYap()">Fire Bildir</vs-button>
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
  DxItem,
  DxSearchPanel,
  DxFilterBuilderPopup
} from "devextreme-vue/data-grid";
import DataSource from "devextreme/data/data_source";
import ArrayStore from "devextreme/data/array_store";
import moment from "moment";
import notify from "devextreme/ui/notify";
export default {
  components: {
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
    DxItem,
    DataSource,
    ArrayStore,
    DxSearchPanel,
    DxFilterBuilderPopup,
    moment
  },
  data() {
    return {
      divDisplay: "none",
      selectedTab: 0,
      seciliSatir: "",
      seciliPersonel: "",
      popupVardiyaSec: false,
      uretimBitirPopup: false,
      popupDurusSec: false,
      popupVardiyaBitir: false,
      popupVardiyaSecbasla: false,
      popupPersonel: false,
      popupOperatorSec: false,
      popupPersonelSebepler: false,
      popupFire: false,
      seciliFire: "",
      username: "",
      fireNot: "",
      vardiyalar: [],
      duruslar: [],
      gruplar: [],
      sebepler: [],
      dataSource: new DataSource({
        store: new ArrayStore({
          data: null,
          key: "ID"
        })
      }),
      hammaddeSource: new DataSource({
        store: new ArrayStore({
          data: null,
          key: "ID"
        })
      }),
      personelSource: new DataSource({
        store: new ArrayStore({
          data: null,
          key: "ID"
        })
      }),
      pageSizes: [50, 100, 200, 500],
      filterBuilderPopupPosition: {
        of: window,
        at: "top",
        my: "top",
        offset: { y: 10 }
      }
    };
  },
  methods: {
    async fazlaSatirSil(silinecekId) {
      var request = {
        queryKey: "SiparisSureTakipCiftlemeSil",
        args: [
          {
            key: "@ID",
            value: silinecekId.toString() //"2468"
          }
        ]
      };
      this.$http
        .post("v1/Dynamic/GetAllWithParams", request)
        .then(async response => {
          this.popupVardiyaSecbasla = false;
          if (response.status == 200) {
            location.reload();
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
    async fireBildirimiYap() {
      if (this.fireNot == "") {
        notify("Fire Açıklaması boş olamaz !!!");
        return;
      }
      this.$vs.loading();
      var request = {
        queryKey: "SiparisSureFireBildir",
        args: [
          {
            key: "@EVRAKNO",
            value: this.seciliSatir.EVRAKNO
          },
          {
            key: "@MALZEMEKODU",
            value: this.seciliFire.KOD
          },
          {
            key: "@MALZEMENOTU",
            value: this.fireNot
          }
        ]
      };

      this.$http
        .post("v1/Dynamic/GetAllWithParams", request)
        .then(async response => {
          if (response.status == 200) {
            this.$vs.notify({
              title: "Başarılı",
              text: "Fire Bildirimi Başarılı.",
              color: "success",
              position: "top-center"
            });
            var cevap = JSON.parse(response.data.data.dataJson);
            this.popupFire = false;
            this.$vs.loading.close();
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
    async fireBildir(satir) {
      this.fireNot = "";
      this.seciliFire = satir;
      this.popupFire = true;
    },
    async personelGeldi(data) {
      this.$vs.loading();
      var request = {
        queryKey: "SeciliPersonelSureBitir",
        args: [
          {
            key: "@ID",
            value: data.ID.toString()
          },
          {
            key: "@BITISTARIH",
            value: moment(new Date()).format("DD/MM/YYYY - HH:mm:ss")
          },
          {
            key: "@SURE",
            value: ""
          }
        ]
      };

      this.$http
        .post("v1/Dynamic/GetAllWithParams", request)
        .then(async response => {
          if (response.status == 200) {
            this.$vs.notify({
              title: "Başarılı",
              text: "İşlem Başarılı.",
              color: "success",
              position: "top-center"
            });
            var cevap = JSON.parse(response.data.data.dataJson);
            this.popupPersonel = false;
            this.$vs.loading.close();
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
    async personelBildirimiYap(sebep) {
      this.$vs.loading();
      var request = {
        queryKey: "SeciliPersonelSureBaslat",
        args: [
          {
            key: "@EVRAKNO",
            value: this.seciliSatir.EVRAKNO
          },
          {
            key: "@OPERATORKOD",
            value: this.seciliSatir.OPERATORKOD
          },
          {
            key: "@SEBEP",
            value: sebep.SEBEP
          },
          {
            key: "@BASLANGICTARIH",
            value: moment(new Date()).format("DD/MM/YYYY - HH:mm:ss")
          },
          {
            key: "@D7KUSER",
            value: this.username
          },
          {
            key: "@PERSKOD",
            value: this.seciliPersonel.PERSKOD
          }
        ]
      };

      this.$http
        .post("v1/Dynamic/GetAllWithParams", request)
        .then(async response => {
          this.popupVardiyaSecbasla = false;
          if (response.status == 200) {
            this.$vs.notify({
              title: "Başarılı",
              text: "İşlem Başarılı.",
              color: "success",
              position: "top-center"
            });
            var cevap = JSON.parse(response.data.data.dataJson);
            this.popupPersonelSebepler = false;
            this.$vs.loading.close();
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
    async personelBildirimi() {
      this.$vs.loading();
      this.personelSource = new DataSource({
        store: new ArrayStore({
          data: null
        })
      });

      this.kriterler1 = {
        metin1: this.seciliSatir.OPERATORKOD,
        queryKey: "SiparisSureTakipPersoneller"
      };
      await this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then(response => {
          this.$vs.loading.close();
          if (response.status == 200) {
            var satirlar = JSON.parse(response.data.data.dataJson);

            satirlar.forEach(or => {
              this.personelSource
                .store()
                .insert(or)
                .then(() => this.personelSource.reload());
            });
            this.popupPersonel = true;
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
    async personelSec(data) {
      this.seciliPersonel = data;
      this.popupPersonel = false;
      this.popupPersonelSebepler = true;
    },
    async vardiyaBasla(vardiya) {
      var cevap = await this.aralikGuncelmi(this.seciliSatir);
      if (cevap.length > 0) {
        var clear = await this.fazlaSatirSil(cevap[0].ID);
        this.$vs.notify({
          title: "Hata",
          text: "Sayfa Güncellenmesi Gerekli Sayfayı Yenileyin..!!",
          color: "danger",
          position: "top-center"
        });
      } else {
        this.$vs.loading();
        var request = {
          queryKey: "SiparisSureTakipVardiyaBaslat",
          args: [
            {
              key: "@EVRAKNO",
              value: this.seciliSatir.EVRAKNO
            },
            {
              key: "@VARDIYA_STATU",
              value: ""
            },
            {
              key: "@BASLANGICTARIH",
              value: moment(new Date()).format("DD/MM/YYYY - HH:mm:ss")
            },
            {
              key: "@STATU",
              value: this.seciliSatir.STATU
            },
            {
              key: "@VARDIYA",
              value: vardiya.KOD
            },
            {
              key: "@OPERATORKOD",
              value: this.seciliSatir.OPERATORKOD
            },
            {
              key: "@DURSEBEPAD",
              value: this.seciliSatir.DURSEBEPAD
            },
            {
              key: "@DURSEBEPKOD",
              value: this.seciliSatir.DURSEBEPKOD
            },
            {
              key: "@ID",
              value: this.seciliSatir.SATIRID.toString()
            },
            {
              key: "@D7KUSER",
              value: this.username
            }
          ]
        };

        this.$http
          .post("v1/Dynamic/GetAllWithParams", request)
          .then(async response => {
            this.popupVardiyaSecbasla = false;
            if (response.status == 200) {
              this.$vs.notify({
                title: "Başarılı",
                text: "İşlem Başarılı.",
                color: "success",
                position: "top-center"
              });
              var cevap = JSON.parse(response.data.data.dataJson);
              this.dataSource.store()._array.forEach(a => {
                if (a.SATIRID == this.seciliSatir.SATIRID) {
                  a.SATIRID = cevap[0].ID;
                  a.VARDIYA = vardiya.KOD;
                  a.VARDIYA_STATU = "";
                  a.BASLANGICTARIH = moment(new Date()).format(
                    "DD/MM/YYYY - HH:mm:ss"
                  );
                }
              });
              this.$vs.loading.close();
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
      }
    },
    async vardiyaBitir() {
      var cevap = await this.aralikGuncelmi(this.seciliSatir);
      if (cevap.length > 0) {
        var clear = await this.fazlaSatirSil(cevap[0].ID);
        this.$vs.notify({
          title: "Hata",
          text: "Sayfa Güncellenmesi Gerekli Sayfayı Yenileyin..!!",
          color: "danger",
          position: "top-center"
        });
      } else {
        this.$vs.loading();
        this.popupVardiyaBitir = false;
        var request = {
          queryKey: "SiparisSureTakipVardiyaBitir",
          args: [
            {
              key: "@ID",
              value: this.seciliSatir.SATIRID.toString()
            },
            {
              key: "@D7KUSER",
              value: this.username
            },
            {
              key: "@VARDIYA_STATU",
              value: "BITTI"
            }
          ]
        };
        this.$vs.loading();
        this.$http
          .post("v1/Dynamic/GetAllWithParams", request)
          .then(async response => {
            if (response.status == 200) {
              this.dataSource.store()._array.forEach(a => {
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
          .catch(error => {
            this.$vs.notify({
              title: "Hata",
              text: error.response.data,
              color: "danger",
              position: "top-center"
            });
            this.$vs.loading.close();
          });
      }
    },
    async durusBitir() {
      var cevap = await this.aralikGuncelmi(this.seciliSatir);
      if (cevap.length > 0) {
        var clear = await this.fazlaSatirSil(cevap[0].ID);
        this.$vs.notify({
          title: "Hata",
          text: "Sayfa Güncellenmesi Gerekli Sayfayı Yenileyin..!!",
          color: "danger",
          position: "top-center"
        });
      } else {
        this.$vs.loading();
        var request = {
          queryKey: "SiparisSureTakipDurusBitir",
          args: [
            {
              key: "@ID",
              value: this.seciliSatir.SATIRID.toString()
            },
            {
              key: "@D7KUSER",
              value: this.username
            },
            {
              key: "@BITISTARIH",
              value: moment(new Date()).format("DD/MM/YYYY - HH:mm:ss")
            },
            {
              key: "@EVRAKNO",
              value: this.seciliSatir.EVRAKNO
            },
            {
              key: "@VARDIYA_STATU",
              value: ""
            },
            {
              key: "@BASLANGICTARIH",
              value: moment(new Date()).format("DD/MM/YYYY - HH:mm:ss")
            },
            {
              key: "@STATU",
              value: "U"
            },
            {
              key: "@VARDIYA",
              value: this.seciliSatir.VARDIYA
            },
            {
              key: "@OPERATORKOD",
              value: this.seciliSatir.OPERATORKOD
            },
            {
              key: "@DURSEBEPKOD",
              value: ""
            },
            {
              key: "@DURSEBEPAD",
              value: ""
            },
            {
              key: "@D7KUSER",
              value: this.username
            }
          ]
        };

        this.$http
          .post("v1/Dynamic/GetAllWithParams", request)
          .then(async response => {
            if (response.status == 200) {
              this.$vs.notify({
                title: "Başarılı",
                text: "İşlem Başarılı.",
                color: "success",
                position: "top-center"
              });
              var cevap = JSON.parse(response.data.data.dataJson);
              this.dataSource.store()._array.forEach(a => {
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
                }
              });
              this.$vs.loading.close();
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
      }
    },
    async durusBaslat(durus) {
      var cevap = await this.aralikGuncelmi(this.seciliSatir);
      if (cevap.length > 0) {
        var clear = await this.fazlaSatirSil(cevap[0].ID);
        this.$vs.notify({
          title: "Hata",
          text: "Sayfa Güncellenmesi Gerekli Sayfayı Yenileyin..!!",
          color: "danger",
          position: "top-center"
        });
      } else {
        this.seciliSatir.DURSEBEPAD = durus.DURSEBEPAD;
        this.seciliSatir.DURSEBEPKOD = durus.DURSEBEPKOD;
        this.$vs.loading();
        var request = {
          queryKey: "SiparisSureTakipDurusBaslat",
          args: [
            {
              key: "@ID",
              value: this.seciliSatir.SATIRID.toString()
            },
            {
              key: "@D7KUSER",
              value: this.username
            },
            {
              key: "@EVRAKNO",
              value: this.seciliSatir.EVRAKNO
            },
            {
              key: "@VARDIYA_STATU",
              value: ""
            },
            {
              key: "@BASLANGICTARIH",
              value: moment(new Date()).format("DD/MM/YYYY - HH:mm:ss")
            },
            {
              key: "@STATU",
              value: "D"
            },
            {
              key: "@VARDIYA",
              value: this.seciliSatir.VARDIYA
            },
            {
              key: "@OPERATORKOD",
              value: this.seciliSatir.OPERATORKOD
            },
            {
              key: "@DURSEBEPKOD",
              value: this.seciliSatir.DURSEBEPKOD
            },
            {
              key: "@DURSEBEPAD",
              value: this.seciliSatir.DURSEBEPAD
            },
            {
              key: "@D7KUSER",
              value: this.seciliSatir.JOBNO
            }
          ]
        };

        this.$http
          .post("v1/Dynamic/GetAllWithParams", request)
          .then(async response => {
            if (response.status == 200) {
              this.popupDurusSec = false;
              var cevap = JSON.parse(response.data.data.dataJson);
              this.dataSource.store()._array.forEach(a => {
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
                }
              });
              this.$vs.loading.close();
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
      }
    },
    async hazirlikBitir() {
      var cevap = await this.aralikGuncelmi(this.seciliSatir);
      if (cevap.length > 0) {
        var clear = await this.fazlaSatirSil(cevap[0].ID);
        this.$vs.notify({
          title: "Hata",
          text: "Sayfa Güncellenmesi Gerekli Sayfayı Yenileyin..!!",
          color: "danger",
          position: "top-center"
        });
      } else {
        this.$vs.loading();
        var request = {
          queryKey: "SiparisSureTakipAyarBitir",
          args: [
            {
              key: "@ID",
              value: this.seciliSatir.SATIRID.toString()
            },
            {
              key: "@D7KUSER",
              value: this.username
            },
            {
              key: "@EVRAKNO",
              value: this.seciliSatir.EVRAKNO
            },
            {
              key: "@VARDIYA_STATU",
              value: ""
            },
            {
              key: "@BASLANGICTARIH",
              value: moment(new Date()).format("DD/MM/YYYY - HH:mm:ss")
            },
            {
              key: "@STATU",
              value: "U"
            },
            {
              key: "@VARDIYA",
              value: this.seciliSatir.VARDIYA
            },
            {
              key: "@OPERATORKOD",
              value: this.seciliSatir.OPERATORKOD
            },
            {
              key: "@DURSEBEPAD",
              value: ""
            },
            {
              key: "@DURSEBEPKOD",
              value: ""
            },
            {
              key: "@D7KUSER",
              value: this.username
            }
          ]
        };

        this.$http
          .post("v1/Dynamic/GetAllWithParams", request)
          .then(async response => {
            this.$vs.loading.close();

            if (response.status == 200) {
              this.$vs.notify({
                title: "Başarılı",
                text: "İşlem Başarılı.",
                color: "success",
                position: "top-center"
              });
              var cevap = JSON.parse(response.data.data.dataJson);
              this.dataSource.store()._array.forEach(a => {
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
      }
    },
    async hazirlıkBaslat() {
      var cevap = await this.aralikGuncelmi(this.seciliSatir);
      if (cevap.length > 0) {
        var clear = await this.fazlaSatirSil(cevap[0].ID);
        this.$vs.notify({
          title: "Hata",
          text: "Sayfa Güncellenmesi Gerekli Sayfayı Yenileyin..!!",
          color: "danger",
          position: "top-center"
        });
      } else {
        this.$vs.loading();
        var request = {
          queryKey: "SiparisSureTakipAyarBaslat",
          args: [
            {
              key: "@ID",
              value: this.seciliSatir.SATIRID.toString()
            },
            {
              key: "@D7KUSER",
              value: this.username
            },
            {
              key: "@EVRAKNO",
              value: this.seciliSatir.EVRAKNO
            },
            {
              key: "@VARDIYA_STATU",
              value: ""
            },
            {
              key: "@BASLANGICTARIH",
              value: moment(new Date()).format("DD/MM/YYYY - HH:mm:ss")
            },
            {
              key: "@STATU",
              value: "A"
            },
            {
              key: "@VARDIYA",
              value: this.seciliSatir.VARDIYA
            },
            {
              key: "@OPERATORKOD",
              value: this.seciliSatir.OPERATORKOD
            },
            {
              key: "@DURSEBEPAD",
              value: ""
            },
            {
              key: "@DURSEBEPKOD",
              value: ""
            },
            {
              key: "@D7KUSER",
              value: this.username
            }
          ]
        };

        this.$http
          .post("v1/Dynamic/GetAllWithParams", request)
          .then(async response => {
            this.$vs.loading.close();

            if (response.status == 200) {
              this.$vs.notify({
                title: "Başarılı",
                text: "İşlem Başarılı.",
                color: "success",
                position: "top-center"
              });
              var cevap = JSON.parse(response.data.data.dataJson);
              this.dataSource.store()._array.forEach(a => {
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
      }
    },
    // Üretim Bitirebilir mi Kontrolü Var ?
    async uretimBitirebilirmi2() {
      this.$vs.loading();
      this.kriterler1 = {
        metin1: this.seciliSatir.EVRAKNO,
        queryKey: "SureTakipBitirmeKontrol"
      };
      await this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then(response => {
          if (response.status == 200) {
            var cevap = JSON.parse(response.data.data.dataJson);
            var sonuc = cevap[0].SATIR;
            this.$vs.loading.close();

            if (sonuc > 0) {
              notify(
                "Bildirim Yapmayan Personel Mevcut Vardiya Bitiremezsiniz...",
                "error",
                3000
              );
              return;
            } else {
              this.popupVardiyaBitir = true;
            }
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
    async uretimBitirebilirmi() {
      this.$vs.loading();
      this.kriterler1 = {
        metin1: this.seciliSatir.EVRAKNO,
        queryKey: "SureTakipBitirmeKontrol"
      };
      await this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then(response => {
          if (response.status == 200) {
            var cevap = JSON.parse(response.data.data.dataJson);
            var sonuc = cevap[0].SATIR;
            this.$vs.loading.close();

            if (sonuc > 0) {
              notify(
                "Bildirim Yapmayan Personel Mevcut Üretimi Tamamlayamazsınız..",
                "error",
                3000
              );
              return;
            } else {
              this.uretimBitirPopup = true;
            }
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
    async uretimBitir() {
      var cevap = await this.aralikGuncelmi(this.seciliSatir);
      if (cevap.length > 0) {
        var clear = await this.fazlaSatirSil(cevap[0].ID);
        this.$vs.notify({
          title: "Hata",
          text: "Sayfa Güncellenmesi Gerekli Sayfayı Yenileyin..!!",
          color: "danger",
          position: "top-center"
        });
      } else {
        this.$vs.loading();
        var request = {
          queryKey: "SiparisSureTakipBitir",
          args: [
            {
              key: "@ID",
              value: this.seciliSatir.SATIRID.toString()
            },
            {
              key: "@D7KUSER",
              value: this.username
            }
          ]
        };
        this.$http
          .post("v1/Dynamic/GetAllWithParams", request)
          .then(async response => {
            if (response.status == 200) {
              this.$vs.notify({
                title: "Başarılı",
                text: "İşlem Başarılı.",
                color: "success",
                position: "top-center"
              });
              this.uretimBitirPopup = false;
              var satirlar = this.dataSource.store()._array;
              var satir = satirlar.filter(
                s => s.SATIRID == this.seciliSatir.SATIRID
              );
              satir[0].STATU = "B";
              satir[0].VARDIYA_STATU = "";
              this.selectedTab = 0;
              this.divDisplay = "none";
              this.$vs.loading.close();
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
      }
    },
    async uretimBaslatKontrol(data) {
      this.seciliSatir = data;
      var cevap = await this.baslatGuncelmi(this.seciliSatir);
      if (cevap.length > 0) {
        this.$vs.notify({
          title: "Hata",
          text: "Sayfa Güncellenmesi Gerekli Sayfayı Yenileyin..!!",
          color: "danger",
          position: "top-center"
        });
      } else {
        this.popupVardiyaSec = true;
      }
    },
    async uretimBaslat(operator, detay) {
      detay.BASLANGICTARIH = moment(new Date()).format("DD/MM/YYYY - HH:mm:ss");
      detay.OPERATORKOD = operator.OPERATORKOD;
      var request = {
        queryKey: "SiparisSureTakipBasla",
        args: [
          {
            key: "@EVRAKNO",
            value: detay.EVRAKNO
          },
          {
            key: "@VARDIYA_STATU",
            value: ""
          },
          {
            key: "@BASLANGICTARIH",
            value: detay.BASLANGICTARIH
          },
          {
            key: "@STATU",
            value: "U"
          },
          {
            key: "@VARDIYA",
            value: detay.VARDIYA
          },
          {
            key: "@OPERATORKOD",
            value: detay.OPERATORKOD
          },
          {
            key: "@DURSEBEPAD",
            value: ""
          },
          {
            key: "@DURSEBEPKOD",
            value: ""
          },
          {
            key: "@D7KUSER",
            value: this.username
          }
        ]
      };
      this.$vs.loading();
      this.$http
        .post("v1/Dynamic/GetAllWithParams", request)
        .then(async response => {
          this.$vs.loading.close();
          if (response.status == 200) {
            var cevap = JSON.parse(response.data.data.dataJson);
            this.popupOperatorSec = false;
            detay.STATU = "U";
            detay.VARDIYA_STATU = "";
            detay.SATIRID = cevap[0].ID;
            detay.DURSEBEPAD = "";
            detay.DURSEBEPKOD = "";
            detay.BITISTARIH = "";
            this.seciliSatir = detay;
            this.divDisplay = "block";
            this.selectedTab = 1;
            await this.hammaddeleriGetir(this.seciliSatir.EVRAKNO);

            await this.sebepleriGetir();
            await this.duruslariGetir();
          }
        })
        .catch(error => {
          this.$vs.loading.close();
          this.$vs.notify({
            title: "Hata",
            text: error.response.data,
            color: "danger",
            position: "top-center"
          });
        });
    },
    async detayGit(detay) {
      var cevap = await this.aralikGuncelmi(detay);
      if (cevap.length > 0) {
        var clear = await this.fazlaSatirSil(cevap[0].ID);
        this.$vs.notify({
          title: "Hata",
          text: "Sayfa Güncellenmesi Gerekli Sayfayı Yenileyin..!!",
          color: "danger",
          position: "top-center"
        });
      } else {
        this.seciliSatir = "";
        this.seciliSatir = detay;
        this.divDisplay = "block";
        this.selectedTab = 1;

        await this.hammaddeleriGetir(detay.EVRAKNO);
        await this.sebepleriGetir();
        await this.duruslariGetir();
        this.$vs.notify({
          title: "Başarılı",
          text: "İşlem Başarılıdır.",
          color: "success",
          position: "top-center"
        });
      }
    },
    async hammaddeleriGetir(evrakNo) {
      this.$vs.loading();
      this.hammaddeSource = new DataSource({
        store: new ArrayStore({
          data: null
        })
      });

      this.kriterler1 = {
        metin1: evrakNo,
        queryKey: "SiparisSureTakipHammaddeler"
      };
      await this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then(response => {
          this.$vs.loading.close();
          if (response.status == 200) {
            var satirlar = JSON.parse(response.data.data.dataJson);
            satirlar.forEach(or => {
              this.hammaddeSource
                .store()
                .insert(or)
                .then(() => this.hammaddeSource.reload());
            });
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
    async listele() {
      this.$vs.loading();
      this.dataSource = new DataSource({
        store: new ArrayStore({
          data: null
        })
      });

      this.kriterler1 = {
        queryKey: "UretimEmriGetirDoldur"
      };
      await this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then(response => {
          this.$vs.loading.close();
          if (response.status == 200) {
            this.$vs.notify({
              title: "Başarılı",
              text: "İşlem Başarılıdır.",
              color: "success",
              position: "top-center"
            });
            var satirlar = JSON.parse(response.data.data.dataJson);

            satirlar.forEach(or => {
              this.dataSource
                .store()
                .insert(or)
                .then(() => this.dataSource.reload());
            });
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
    tabback() {
      this.selectedTab = 0;
      this.divDisplay = "none";
    },
    async duruslariGetir() {
      this.kriterler1 = {
        metin1: this.seciliSatir.OPERATORKOD,
        queryKey: "SiparisSureTakipDuruslariGetir"
      };
      var response = await this.$http.post(
        "v1/Dynamic/GetQueryReplaceData",
        this.kriterler1
      );
      this.duruslar = JSON.parse(response.data.data.dataJson);
    },
    async vardiyalariGetir() {
      this.kriterler1 = {
        queryKey: "CalismaBildirimVardiyalar"
      };
      var response = await this.$http.post(
        "v1/Dynamic/GetQueryReplaceData",
        this.kriterler1
      );
      this.vardiyalar = JSON.parse(response.data.data.dataJson);
    },
    async operatorGruplari() {
      this.kriterler1 = {
        queryKey: "SiparisSureTakipOperatorGruplari"
      };
      var response = await this.$http.post(
        "v1/Dynamic/GetQueryReplaceData",
        this.kriterler1
      );
      this.gruplar = JSON.parse(response.data.data.dataJson);
    },
    async sebepleriGetir() {
      this.kriterler1 = {
        metin1: this.seciliSatir.OPERATORKOD,
        queryKey: "SiparisSureTakipSebepleriGetir"
      };
      var response = await this.$http.post(
        "v1/Dynamic/GetQueryReplaceData",
        this.kriterler1
      );
      this.sebepler = JSON.parse(response.data.data.dataJson);
    },
    closePopup() {
      this.popupVardiyaSec = false;
      this.uretimBitirPopup = false;
      this.popupDurusSec = false;
      this.popupVardiyaBitir = false;
      this.popupVardiyaSecbasla = false;
      this.popupOperatorSec = false;
      this.popupPersonel = false;
    },
    getAktifDurum(STATU) {
      switch (STATU) {
        case "U":
          return "Üretime Başlandı";
        case "A":
          return "Hazırlık Yapılıyor";
        case "D":
          return "Duruş Başlatıldı";
        case "B":
          return "Üretim Bitti";
      }
    },
    getRenkGorun(STATU) {
      if (this.seciliSatir.VARDIYA_STATU == "") {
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
          case "B":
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
    // hem update hem insert kontrolu
    async aralikGuncelmi(data) {
      var request = {
        queryKey: "SiparisSureTakipCiftlemeAra",
        args: [
          {
            key: "@ID",
            value: data.SATIRID.toString() //"2468"
          },
          {
            key: "@EVRAKNO",
            value: data.EVRAKNO
          },
          {
            key: "@D7KUSER",
            value: this.username
          }
        ]
      };
      var response = await this.$http.post(
        "v1/Dynamic/GetAllWithParams",
        request
      );
      var cevap = JSON.parse(response.data.data.dataJson);
      return cevap;
    },
    async baslatGuncelmi(data) {
      var request = {
        queryKey: "SiparisSureTakipCiftlemeBaslangic",
        args: [
          {
            key: "@EVRAKNO",
            value: data.EVRAKNO
          },
          {
            key: "@D7KUSER",
            value: this.username
          }
        ]
      };
      var response = await this.$http.post(
        "v1/Dynamic/GetAllWithParams",
        request
      );
      var cevap = JSON.parse(response.data.data.dataJson);
      return cevap;
    }
  },
  created() {
    this.vardiyalariGetir();
    this.operatorGruplari();
    var user = JSON.parse(localStorage.getItem("UserData"));
    this.username = user.email;
  }
};
</script>
 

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

