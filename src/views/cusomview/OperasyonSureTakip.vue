<template>
  <div>
    <div class="vx-row">
      <div class="vx-col w-full">
        <vs-tabs v-model="tabIndex" vs-alignment="fixed" alignment="fixed">
          <!-- Listeleme Tarafı -->
          <vs-tab label="Liste" vs-label="List">
            <div class="vx-row">
              <div class="vx-col w-full lg:w-2/12">
                <vs-button
                  color="success"
                  class="w-full"
                  style="float: right !important; margin-top: 15px"
                  @click="getJobs()"
                  >İş Emirleri Listele</vs-button
                >
              </div>
              <div class="vx-col w-full lg:w-10/12"></div>
            </div>
            <div class="vx-row" style="margin-top: 10px">
              <div class="vx-col w-full">
                <DxDataGrid
                  :data-source="dataSource"
                  height="65vh"
                  :word-wrap-enabled="true"
                  :show-borders="true"
                  :show-row-lines="true"
                  :row-alternation-enabled="true"
                  :allow-column-reordering="false"
                  :allow-column-resizing="false"
                  :column-auto-width="true"
                  :remote-operations="false"
                  :column-min-width="50"
                >
                  <DxPager
                    :allowed-page-sizes="pageSizes"
                    :show-page-size-selector="true"
                  />
                  <DxPaging :page-size="50" />
                  <DxColumnFixing :enabled="true" />
                  <DxColumnChooser :enabled="true" />
                  <DxGroupPanel :visible="true" />
                  <DxHeaderFilter :visible="true" />
                  <DxFilterRow :visible="true" />
                  <DxFilterPanel :visible="true" />
                  <DxGrouping :auto-expand-all="true" />
                  <DxExport
                    :enabled="true"
                    :allow-export-selected-data="true"
                  />
                  <DxEditing
                    :allow-updating="true"
                    :allow-adding="false"
                    :allow-deleting="false"
                    mode="cell"
                  />
                  <DxSelection
                    mode="single"
                    :allowSelectAll="true"
                    :width="40"
                  />
                  <DxColumn
                    data-field="JOBNO"
                    caption="İş Emri No"
                    :allow-editing="false"
                  />
                  <DxColumn
                    data-field="AD"
                    caption="AD"
                    :allow-editing="false"
                  />
                  <DxColumn
                    data-field="VARDIYA"
                    caption="Vardiya Bilgisi"
                    :allow-editing="false"
                  />
                  <DxColumn
                    :width="140"
                    data-field="TEZGAH"
                    caption="Tezgah"
                    :allow-editing="false"
                  />
                  <DxColumn
                    :width="140"
                    data-field="OPERASYON"
                    caption="Operasyon"
                    :allow-editing="false"
                  />
                  <DxColumn
                    data-field="BASLANGICTARIH"
                    caption="Başlangıç Tarihi"
                    data-type="datetime"
                    sort-order="asc"
                    format="dd/MM/yyyy HH:mm"
                    :width="180"
                    :allow-editing="false"
                    :calculate-sort-value="baslangicTarihSortValue"
                  />

                  <DxColumn
                    :width="120"
                    :fixed="true"
                    caption="İşlemler"
                    fixedPosition="right"
                    cellTemplate="cariKartTemplate"
                  ></DxColumn>

                  <template #cariKartTemplate="{ data }">
                    <div class="vx-row">
                      <div class="vx-col sm:w-1/2 w-full">
                        <vs-button
                          style="
                            padding: 0.15rem 2rem !important;
                            padding-left: 0px !important;
                            background-color: #6c7b8b !important;
                            width: 40px;
                          "
                          @click="detayGetir(data)"
                        >
                          <vx-tooltip
                            text="Düzenle"
                            style="text-align: center; margin: auto"
                          >
                            <vs-avatar
                              style="height: 100%"
                              icon-pack="feather"
                              icon="icon-send"
                            />
                          </vx-tooltip>
                        </vs-button>
                      </div>
                    </div>
                  </template>
                </DxDataGrid>
              </div>
            </div>
          </vs-tab>
          <vs-tab label="Düzenle" vs-label="Edit">
            <div class="vx-row">
              <div class="vx-col w-full lg:w-2/12">
                <vs-input
                  style="width: 100%"
                  label="Vardiya Başlangıç"
                  disabled
                  v-model="zamanDilimiBaslangic"
                />
              </div>
              <div class="vx-col w-full lg:w-2/12">
                <vs-input
                  style="width: 100%"
                  disabled
                  label="Vardiya Bitiş"
                  v-model="zamanDilimiBitis"
                />
              </div>
              <div class="vx-col w-full lg:w-2/12 mt-6">
                <vs-button
                  color="warning"
                  icon="icon-user"
                  icon-pack="feather"
                  class="w-full"
                  @click="calisanlar()"
                  >Çalışanları Gör</vs-button
                >
              </div>
              <div class="vx-col w-full lg:w-2/12 mt-6">
                <vs-button
                  color="danger"
                  icon="icon-send"
                  icon-pack="feather"
                  class="w-full"
                  @click="tumSureleriHesaplaTezgahIsEmri()"
                  >Tezgah/İş Emri Özeti
                </vs-button>
              </div>

              <div class="vx-col w-full lg:w-2/12 mt-6">
                <vs-button
                  color="black"
                  icon="icon-send"
                  icon-pack="feather"
                  class="w-full"
                  @click="tumSureleriHesapla()"
                  >Personel/Tezgah Özeti
                </vs-button>
              </div>
              <div class="vx-col w-full lg:w-2/12" style="margin-top: 7px">
                <vs-button
                  color="success"
                  class="w-full"
                  style="float: right !important; margin-top: 15px"
                  @click="degistir()"
                  :disabled="selectedRows.length < 2"
                  >Değiştir</vs-button
                >
              </div>
            </div>
            <div class="vx-row" style="margin-top: 10px">
              <div class="vx-col w-full">
                <DxDataGrid
                  :data-source="detaySource"
                  height="65vh"
                  :word-wrap-enabled="false"
                  :show-borders="true"
                  :show-row-lines="true"
                  :row-alternation-enabled="true"
                  :allow-column-reordering="false"
                  :allow-column-resizing="false"
                  :column-auto-width="true"
                  :remote-operations="false"
                  column-resizing-mode="widget"
                  :column-min-width="50"
                  @selection-changed="onSelectionChanged"
                  @row-updating="sureGuncelleniyor"
                  @row-updated="sureDegisti"
                  key-expr="ID"
                >
                  <DxRowDragging
                    :allow-reordering="true"
                    :on-reorder="onReorder"
                    :show-drag-icons="showDragIcons"
                  />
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
                  <DxExport
                    :enabled="true"
                    :allow-export-selected-data="true"
                  />
                  <DxEditing
                    :allow-updating="true"
                    :allow-adding="false"
                    :allow-deleting="false"
                    mode="cell"
                  />

                  <!-- <DxSelection mode="multiple" :allowSelectAll="true" :width="40" /> -->
                  <DxSorting mode="none" />
                  <DxScrolling mode="virtual" />
                  <!-- :group-index="0" -->
                  <DxColumn
                    :width="60"
                    data-field="BASID"
                    caption="Vardiya Aralığı"
                    :allow-editing="false"
                    :group-index="0"
                    group-cell-template="groupCellTemplate"
                  />
                  <template #groupCellTemplate="{ data }">
                    <div class="vx-row">
                      <div class="vx-col">{{ data.value }}. Vardiya</div>
                      <div class="vx-col w-full lg:w-1/12">
                        <vs-button
                          color="success"
                          icon="icon-plus"
                          icon-pack="feather"
                          class="w-full"
                          style="float: right !important; padding: 3px"
                          @click="popupAc(data)"
                          >Satır Ekle</vs-button
                        >
                      </div>
                      <div class="vx-col w-full lg:w-2/12">
                        <vs-button
                          color="warning"
                          icon="icon-refresh-cw"
                          icon-pack="feather"
                          class="w-full"
                          style="float: right !important; padding: 3px"
                          @click="groupSureHesapla(data.value)"
                          >Yeniden Hesapla</vs-button
                        >
                      </div>
                      <div class="vx-col w-full lg:w-2/12">
                        <vs-button
                          color="blue"
                          icon="icon-clock"
                          icon-pack="feather"
                          class="w-full"
                          style="float: right !important; padding: 3px"
                          @click="baslangicZamaniDegis(data.data)"
                          >Başlangıç Zamanını Değiştir</vs-button
                        >
                      </div>
                      <div class="vx-col w-full lg:w-2/12">
                        <vs-button
                          color="primary"
                          icon="icon-calendar"
                          icon-pack="feather"
                          class="w-full"
                          style="float: right !important; padding: 3px"
                          @click="sonUretimTarihiGetir()"
                          >Son Üretim Tarihi Getir</vs-button
                        >
                      </div>
                      <div class="vx-col w-full lg:w-1/12">
                        <vs-button
                          color="danger"
                          icon="icon-save"
                          icon-pack="feather"
                          class="w-full"
                          style="float: right !important; padding: 3px"
                          @click="groupKaydet(data.data)"
                          >Kaydet</vs-button
                        >
                      </div>
                    </div>
                  </template>
                  <DxColumn
                    :width="60"
                    data-field="ID"
                    caption="ID"
                    :allow-editing="false"
                  />
                  <DxColumn
                    :width="160"
                    data-field="JOBNO"
                    caption="İş Emri"
                    :allow-editing="false"
                    :visible="true"
                  />
                  <DxColumn
                    :width="80"
                    data-field="STATU"
                    caption="Durum"
                    :allow-editing="false"
                  />
                  <DxColumn
                    data-field="DURSEBEPAD"
                    caption="Duruş"
                    :allow-editing="false"
                  />
                  <DxColumn
                    :width="120"
                    data-field="URETIM_MIKTARI"
                    caption="Üretim Mik."
                    :allow-editing="false"
                    data-type="number"
                    format="#,##0"
                    :visible="true"
                  />
                  <DxColumn
                    :width="120"
                    data-field="ISKARTA_MIKTARI"
                    caption="Iskarta Mik."
                    :allow-editing="false"
                    data-type="number"
                    format="#,##0"
                    :visible="true"
                  />
                  <DxColumn
                    :width="120"
                    data-field="FIRE_MIKTARI"
                    caption="Fire Mik."
                    :allow-editing="false"
                    data-type="number"
                    format="#,##0"
                    :visible="true"
                  />
                  <DxColumn
                    :width="80"
                    data-field="VARDIYA"
                    caption="Vardiya"
                    :allow-editing="false"
                  />
                  <DxColumn
                    :width="90"
                    data-field="VARDIYA_STATU"
                    caption="Vardiya Durumu"
                    :allow-editing="false"
                  />

                  <DxColumn
                    :width="150"
                    data-field="BTARIH"
                    caption="Baş Tarihi"
                    :allow-editing="false"
                    data-type="datetime"
                  />

                  <DxColumn
                    :width="150"
                    data-field="BITTARIH"
                    caption="Bit Tarihi"
                    :allow-editing="true"
                    data-type="datetime"
                  />
                  <DxColumn
                    :width="170"
                    data-field="FARK"
                    caption="Süre (dk)"
                    :allow-editing="true"
                    data-type="number"
                    :visible="true"
                  />
                  <DxSummary>
                    <DxTotalItem
                      column="FARK"
                      value-format="#,##0.00"
                      summary-type="sum"
                      display-format="Top. Süre: {0}"
                      alignment="right"
                    />
                  </DxSummary>
                  <DxColumn
                    :width="80"
                    :fixed="true"
                    caption="İşlemler"
                    fixedPosition="right"
                    cellTemplate="cariKartTemplate"
                  ></DxColumn>

                  <template #cariKartTemplate="{ data }">
                    <div class="vx-row">
                      <div class="vx-col sm:w-1/2 w-full">
                        <vs-button
                          style="
                            padding: 0.15rem 2rem !important;
                            padding-left: 0px !important;
                            background-color: #6c7b8b !important;
                            width: 40px;
                          "
                          @click="
                            () => {
                              deletePopup = true;
                              deletedRow = data.data;
                            }
                          "
                        >
                          <vx-tooltip
                            text="Detay"
                            style="text-align: center; margin: auto"
                          >
                            <vs-avatar
                              style="height: 100%"
                              icon-pack="feather"
                              icon="icon-trash"
                            />
                          </vx-tooltip>
                        </vs-button>
                      </div>
                    </div>
                  </template>
                </DxDataGrid>
              </div>
            </div>
          </vs-tab>
        </vs-tabs>
      </div>
    </div>
    <vs-popup
      class="holamundo"
      title="Uyarı"
      height="auto"
      :active.sync="yeniSatirPopup"
    >
      <div class="vx-row">
        <div class="vx-col sm:w-4/12 w-full">
          <span>Süre (Dakika)</span>
          <vs-input class="w-full" type="number" v-model="yeniSatir.fark" />
        </div>
        <div class="vx-col sm:w-4/12 w-full">
          <span>Durum</span>
          <vs-select
            autocomplete
            class="selectExample"
            v-model="yeniSatir.statu"
            width="100%"
            @change="durumDegis()"
          >
            <vs-select-item
              :key="index"
              :value="item.KOD"
              :text="item.AD"
              v-for="(item, index) in durumlar"
            />
          </vs-select>
        </div>
        <div class="vx-col sm:w-4/12 w-full" v-if="yeniSatir.statu == 'D'">
          <span>Duruş Sebebi</span>
          <vs-select
            autocomplete
            class="selectExample"
            v-model="durus"
            width="100%"
          >
            <vs-select-item
              :key="index"
              :value="item"
              :text="item.DURSEBEPAD + ' - ' + item.DURSEBEPKOD"
              v-for="(item, index) in duruslar"
            />
          </vs-select>
        </div>
      </div>
      <div class="vx-row">
        <div class="vx-col w-full lg:w-2/12">
          <vs-button
            color="success"
            class="w-full"
            style="float: right !important; margin-top: 15px"
            @click="satirEkle()"
            >Satır Ekle</vs-button
          >
        </div>
      </div>
    </vs-popup>
    <vs-popup
      class="holamundo"
      title="Uyarı"
      height="auto"
      :active.sync="deletePopup"
    >
      <div class="text" style="margin: 5% !important">
        <p style="text-align: center !important">
          <b>Operasyon Bildirimini Silmek İstediğinize Emin misiniz ?</b>
        </p>
      </div>

      <div class="vx-row" style="margin: 5% !important">
        <div class="vx-col sm:w-1/2 w-full">
          <vs-button
            color="success"
            type="border"
            class="w-full"
            @click="satirSil()"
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
      :active.sync="aktarPopup"
    >
      <div class="text" style="margin: 5% !important">
        <p style="text-align: center !important">
          <b>Operasyon Bildirimlerini Aktarmak İstediğinize Emin misiniz ?</b>
        </p>
      </div>

      <div class="vx-row" style="margin: 5% !important">
        <div class="vx-col sm:w-1/2 w-full">
          <vs-button
            color="success"
            type="border"
            class="w-full"
            @click="aktarSend()"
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
      :active.sync="tarihPopup"
      style="z-index: 99 !important"
    >
      <div class="text" style="margin: 5% !important">
        <p style="text-align: center !important">
          <b>Lütfen Vardiya Başlangıç Saatiini Seçiniz ?</b>
        </p>
      </div>
      <div class="vx-row" style="margin: 5% !important">
        <div class="vx-col w-full">
          <DxDateBox
            placeholder="Sevk Tarihi"
            :value="new Date()"
            type="datetime"
            v-model="baslangicZamani.TARIH"
            :format="kriterDateFormat"
          />
        </div>
      </div>

      <div class="vx-row" style="margin: 5% !important">
        <div class="vx-col sm:w-1/2 w-full">
          <vs-button
            color="success"
            type="border"
            class="w-full"
            @click="baslangicDegis()"
            >Tamam</vs-button
          >
        </div>
        <div class="vx-col sm:w-1/2 w-full">
          <vs-button
            class="w-full"
            color="danger"
            type="border"
            @click="closePopup()"
            >İptal</vs-button
          >
        </div>
      </div>
    </vs-popup>

    <vs-popup
      class="holamundo"
      title="İş Emrinde Çalışan Personeller"
      height="auto"
      :active.sync="personelGorPopup"
      style="z-index: 90 !important"
    >
      <div class="vx-row">
        <div class="vx-col w-full">
          <DxDataGrid
            :data-source="personelDataSource"
            height="65vh"
            :word-wrap-enabled="true"
            :show-borders="true"
            :show-row-lines="true"
            :row-alternation-enabled="false"
            :allow-column-reordering="true"
            :allow-column-resizing="true"
            :column-auto-width="true"
            :remote-operations="false"
            column-resizing-mode="widget"
            :column-min-width="50"
            @row-updated="editRecord"
          >
            <DxPaging :enabled="false" />

            <DxPager
              :show-page-size-selector="true"
              :allowed-page-sizes="pageSizes"
              :show-info="true"
            />
            <DxColumnFixing :enabled="false" />
            <DxColumnChooser :enabled="false" />
            <DxGroupPanel :visible="false" />
            <DxHeaderFilter :visible="true" />
            <DxFilterRow :visible="true" />
            <DxFilterPanel :visible="false" />
            <DxGrouping :auto-expand-all="false" />
            <DxExport :enabled="false" :allow-export-selected-data="false" />
            <DxEditing
              :allow-updating="true"
              :allow-adding="false"
              :allow-deleting="false"
              :allow-editing="true"
              mode="cell"
            />
            <DxColumn data-field="ID" caption="ID" :allow-editing="false" />
            <DxColumn
              data-field="JOBNO"
              caption="İş Emrinde"
              :allow-editing="false"
            />

            <DxColumn
              data-field="PERSONELSAYISI"
              caption="Personel Sayısı"
              :allow-editing="true"
              data-type="number"
              :visible="true"
            />
            <DxColumn
              data-field="BASLANGICTARIH"
              caption="Başlangıç Tarihi"
              data-type="datetime"
              format="dd/MM/yyyy HH:MM"
              sort-order="asc"
              :width="180"
              :allow-editing="false"
            />
            <DxColumn
              data-field="BITISTARIH"
              caption="Bitiş Tarihi"
              data-type="datetime"
              format="dd/MM/yyyy HH:MM"
              :width="180"
              :allow-editing="false"
            />

            <DxColumn
              data-field="SURE"
              caption="Süre (dk)"
              :allow-editing="false"
              data-type="number"
              :visible="true"
            />
            <DxSummary>
              <DxTotalItem
                column="SURE"
                value-format="#,##0.00"
                summary-type="sum"
                display-format="Top. Süre: {0}"
                alignment="right"
              />
            </DxSummary>
          </DxDataGrid>
        </div>
      </div>
    </vs-popup>
    <vs-popup
      class="holamundo"
      title="Aktarım Özeti Görüntüle"
      height="auto"
      :active.sync="ozetPopup"
      style="z-index: 90 !important"
      fullscreen
    >
      <div class="vx-row">
        <div class="vx-col sm:w-4/12 w-full mt-6">
          <b-card>
            <div class="vx-row">
              <div class="vx-col sm:w-1/3 w-full">
                <div class="vx-row">
                  <div class="vx-col w-full">
                    <h6>İş Emri:</h6>
                  </div>
                </div>
                <div class="vx-row">
                  <div class="vx-col w-full">
                    <h6>Tarih Baş-Bitiş:</h6>
                  </div>
                </div>
                <div class="vx-row">
                  <div class="vx-col w-full">
                    <h6>Toplam Çalışma Süre (dk):</h6>
                  </div>
                </div>
                <div class="vx-row">
                  <div class="vx-col w-full">
                    <h6>Toplam Duruş Süre (dk):</h6>
                  </div>
                </div>
              </div>
              <div class="vx-col sm:w-2/3 w-full">
                <div class="vx-row">
                  <div class="vx-col w-full">
                    <h6>
                      <b>{{ selectedRow.JOBNO }}</b>
                    </h6>
                  </div>
                </div>
                <div class="vx-row">
                  <div class="vx-col w-full">
                    <h6>
                      <b>{{ isEmriBaslangicBitisModel.ilkTarih }}</b> -
                      <b>{{ isEmriBaslangicBitisModel.sonTarih }}</b>
                    </h6>
                  </div>
                </div>
                <div class="vx-row">
                  <div class="vx-col w-full">
                    <h6>
                      <b>{{
                        isEmriBaslangicBitisModel.toplamDk | formatter
                      }}</b>
                    </h6>
                  </div>
                </div>
                <div class="vx-row">
                  <div class="vx-col w-full">
                    <h6>
                      <b>{{
                        isEmriBaslangicBitisModel.toplamDurusDk | formatter
                      }}</b>
                    </h6>
                  </div>
                </div>
              </div>
            </div>
          </b-card>
        </div>
        <div class="vx-col sm:w-3/12 w-full mt-6">
          <b-card>
            <div class="vx-row">
              <div class="vx-col w-full">
                <h6>Tezgah Aktarım Bilgileri</h6>
              </div>
            </div>
            <div class="vx-row">
              <div class="vx-col sm:w-1/3 w-full">
                <div class="vx-row">
                  <div class="vx-col w-full">
                    <h6>Tarih Baş-Bitiş:</h6>
                  </div>
                </div>
                <div class="vx-row">
                  <div class="vx-col w-full">
                    <h6>Toplam Süre (dk):</h6>
                  </div>
                </div>
              </div>
              <div class="vx-col sm:w-2/3 w-full">
                <div class="vx-row">
                  <div class="vx-col w-full">
                    <h6>
                      <b>{{ tezgahAktarim.ilkTarih }}</b> -
                      <b>{{ tezgahAktarim.sonTarih }}</b>
                    </h6>
                  </div>
                </div>
                <div class="vx-row">
                  <div class="vx-col w-full">
                    <h6>
                      <b>{{ tezgahAktarim.toplamDk | formatter }}</b>
                    </h6>
                  </div>
                </div>
              </div>
            </div>
          </b-card>
        </div>
        <div class="vx-col sm:w-5/12 w-full" style="text-align: center">
          <h4 style="color: red">Aktarım Notları</h4>
          <div class="vx-row">
            <div
              class="vx-col sm:w-1/2 w-full"
              v-for="item in notes"
              :key="item.id"
            >
              <b-card>
                <h6 :style="{ color: item.color }">{{ item.note }}</h6>
              </b-card>
            </div>
          </div>
        </div>
      </div>
      <div class="vx-row mt-3">
        <div class="vx-col sm:w-1/2 w-full">
          <div class="vx-row mt-3">
            <div class="vx-col w-full">
              <b-card>
                <div class="vx-row">
                  <div class="vx-col w-full">
                    <h6>Personel Aktarım Süre Detayları</h6>
                  </div>
                </div>
                <div class="vx-row mt-3">
                  <div class="vx-col sm:w-1/3 w-full">
                    <div class="vx-row">
                      <div class="vx-col w-full">
                        <h6>Toplam Üretim Süresi (dk):</h6>
                      </div>
                    </div>
                    <div class="vx-row">
                      <div class="vx-col w-full">
                        <h6>Personel Çalışma Süresi (dk):</h6>
                      </div>
                    </div>
                  </div>
                  <div class="vx-col sm:w-2/3 w-full">
                    <div class="vx-row">
                      <div class="vx-col w-full">
                        <h6>
                          <b>{{ toplamUretimSuresi | formatter }}</b>
                        </h6>
                      </div>
                    </div>
                    <div class="vx-row">
                      <div class="vx-col w-full">
                        <h6>
                          <b>{{ toplamPersonelUretimSuresi | formatter }}</b>
                        </h6>
                      </div>
                    </div>
                  </div>
                </div>
              </b-card>
            </div>
          </div>
          <div class="vx-row mt-3">
            <div class="vx-col w-full">
              <div class="table-wrapper">
                <b-table
                  :items="personeller"
                  :fields="personellerHead"
                  bordered
                  striped
                  hover
                  small
                  head-variant="dark"
                  sticky-header
                ></b-table>
              </div>
            </div>
          </div>

          <!-- yeni personel Hesabı -->
          <div class="vx-row mt-3" v-if="yeniPersonelHesapAlani == true">
            <div class="vx-col w-full">
              <b-card>
                <div class="vx-row">
                  <div class="vx-col w-full">
                    <h6>Yeni - Personel Aktarım Süre Detayları</h6>
                  </div>
                </div>
                <div class="vx-row mt-3">
                  <div class="vx-col sm:w-1/3 w-full">
                    <div class="vx-row">
                      <div class="vx-col w-full">
                        <h6>Toplam Üretim Süresi (dk):</h6>
                      </div>
                    </div>
                    <div class="vx-row">
                      <div class="vx-col w-full">
                        <h6>Personel Çalışma Süresi (dk):</h6>
                      </div>
                    </div>
                  </div>
                  <div class="vx-col sm:w-2/3 w-full">
                    <div class="vx-row">
                      <div class="vx-col w-full">
                        <h6>
                          <b>{{
                            yeniPersonelHesabı.toplamUretimSuresi | formatter
                          }}</b>
                        </h6>
                      </div>
                    </div>
                    <div class="vx-row">
                      <div class="vx-col w-full">
                        <h6>
                          <b>{{
                            yeniPersonelHesabı.toplamPersonelUretimSuresi
                              | formatter
                          }}</b>
                        </h6>
                      </div>
                    </div>
                  </div>
                </div>
              </b-card>
            </div>
          </div>
          <div class="vx-row mt-3" v-if="yeniPersonelHesapAlani == true">
            <div class="vx-col w-full">
              <div class="table-wrapper">
                <b-table
                  :items="yeniPersonelHesabı.personeller"
                  :fields="personellerHead"
                  bordered
                  striped
                  hover
                  small
                  head-variant="dark"
                  sticky-header
                ></b-table>
              </div>
            </div>
          </div>
        </div>
        <div class="vx-col sm:w-1/2 w-full">
          <div class="vx-row mt-3">
            <div class="vx-col w-full">
              <b-card>
                <div class="vx-row">
                  <div class="vx-col w-full">
                    <h6>Duruş Aktarım Süre Detayları</h6>
                  </div>
                </div>
                <div class="vx-row mt-3">
                  <div class="vx-col sm:w-1/3 w-full">
                    <div class="vx-row">
                      <div class="vx-col w-full">
                        <h6>Toplam Duruş Süresi (dk):</h6>
                      </div>
                    </div>
                    <div class="vx-row">
                      <div class="vx-col w-full">
                        <h6>Toplam Duruş Sayısı:</h6>
                      </div>
                    </div>
                  </div>
                  <div class="vx-col sm:w-2/3 w-full">
                    <div class="vx-row">
                      <div class="vx-col w-full">
                        <h6>
                          <b>{{
                            isEmriBaslangicBitisModel.toplamDurusDk | formatter
                          }}</b>
                        </h6>
                      </div>
                    </div>
                    <div class="vx-row">
                      <div class="vx-col w-full">
                        <h6>
                          <b>{{ duruslarSendModel.length }}</b>
                        </h6>
                      </div>
                    </div>
                  </div>
                </div>
              </b-card>
            </div>
          </div>
          <div class="vx-row mt-3">
            <div class="vx-col w-full">
              <div class="table-wrapper">
                <b-table
                  :items="duruslarSendModel"
                  :fields="duruslarHead"
                  bordered
                  striped
                  hover
                  small
                  head-variant="dark"
                  sticky-header
                ></b-table>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div class="vx-row mt-5">
        <div class="vx-col sm:w-3/12">
          <vs-button
            color="warning"
            icon="icon-edit"
            icon-pack="feather"
            class="w-full"
            @click="calisanSureleriYenile()"
            >Çalışan Sürelerini Yeniden Oluştur</vs-button
          >
        </div>
        <div class="vx-col sm:w-3/12">
          <vs-button
            color="danger"
            icon="icon-edit"
            icon-pack="feather"
            class="w-full"
            v-if="yeniPersonelHesapAlani == true"
            @click="calisanSureleriniSilYaz()"
            >Eski Personel Sürelerini Sil ve Yenilerini Yaz</vs-button
          >
        </div>
        <div class="vx-col sm:w-3/12"></div>

        <div class="vx-col sm:w-3/12">
          <vs-button
            color="success"
            icon="icon-send"
            icon-pack="feather"
            class="w-full"
            @click="logoyaAktar()"
            :disabled="aktarabilirmi == 'YOK'"
            >Logoya Aktar</vs-button
          >
        </div>
      </div>
    </vs-popup>

    <!-- Sadece Tezgah ve İş Emri Aktarım Özeti -->
    <vs-popup
      class="holamundo"
      title="Tezgah / İş Emri Aktarım Özeti"
      height="auto"
      :active.sync="ozetPopupTezgahIsEmri"
      style="z-index: 90 !important"
    >
      <div class="vx-row">
        <div class="vx-col sm:w-1/2 w-full mt-3">
          <b-card>
            <h5 class="mb-3">İş Emri Bilgileri</h5>
            <div class="vx-row mb-2">
              <div class="vx-col sm:w-5/12 w-full"><h6>İş Emri:</h6></div>
              <div class="vx-col sm:w-7/12 w-full">
                <h6>
                  <b>{{ selectedRow.JOBNO }}</b>
                </h6>
              </div>
            </div>
            <div class="vx-row mb-2">
              <div class="vx-col sm:w-5/12 w-full">
                <h6>Tarih Baş-Bitiş:</h6>
              </div>
              <div class="vx-col sm:w-7/12 w-full">
                <h6>
                  <b>{{ isEmriBaslangicBitisModel.ilkTarih }}</b> -
                  <b>{{ isEmriBaslangicBitisModel.sonTarih }}</b>
                </h6>
              </div>
            </div>
            <div class="vx-row mb-2">
              <div class="vx-col sm:w-5/12 w-full">
                <h6>Toplam Çalışma Süre (dk):</h6>
              </div>
              <div class="vx-col sm:w-7/12 w-full">
                <h6>
                  <b>{{ isEmriBaslangicBitisModel.toplamDk | formatter }}</b>
                </h6>
              </div>
            </div>
            <div class="vx-row">
              <div class="vx-col sm:w-5/12 w-full">
                <h6>Toplam Duruş Süre (dk):</h6>
              </div>
              <div class="vx-col sm:w-7/12 w-full">
                <h6>
                  <b>{{
                    isEmriBaslangicBitisModel.toplamDurusDk | formatter
                  }}</b>
                </h6>
              </div>
            </div>
          </b-card>
        </div>
        <div class="vx-col sm:w-1/2 w-full mt-3">
          <b-card>
            <h5 class="mb-3">Tezgah Aktarım Bilgileri</h5>
            <div class="vx-row mb-2">
              <div class="vx-col sm:w-5/12 w-full">
                <h6>Tarih Baş-Bitiş:</h6>
              </div>
              <div class="vx-col sm:w-7/12 w-full">
                <h6>
                  <b>{{ tezgahAktarim.ilkTarih }}</b> -
                  <b>{{ tezgahAktarim.sonTarih }}</b>
                </h6>
              </div>
            </div>
            <div class="vx-row">
              <div class="vx-col sm:w-5/12 w-full">
                <h6>Toplam Süre (dk):</h6>
              </div>
              <div class="vx-col sm:w-7/12 w-full">
                <h6>
                  <b>{{ tezgahAktarim.toplamDk | formatter }}</b>
                </h6>
              </div>
            </div>
          </b-card>
        </div>
      </div>

      <div class="vx-row mt-3" v-if="notes && notes.length">
        <div class="vx-col w-full">
          <h5 class="mb-2">Aktarım Notları</h5>
        </div>
        <div
          class="vx-col sm:w-1/2 w-full mb-2"
          v-for="item in notes"
          :key="item.id"
        >
          <b-card>
            <h6 :style="{ color: item.color }">{{ item.note }}</h6>
          </b-card>
        </div>
      </div>

      <div class="vx-row mt-4">
        <div class="vx-col sm:w-1/2 w-full"></div>
        <div class="vx-col sm:w-1/4 w-full mb-2">
          <vs-button
            color="dark"
            type="border"
            icon="icon-x"
            icon-pack="feather"
            class="w-full"
            @click="ozetPopupTezgahIsEmri = false"
            >Vazgeç</vs-button
          >
        </div>
        <div class="vx-col sm:w-1/4 w-full mb-2">
          <vs-button
            color="success"
            icon="icon-send"
            icon-pack="feather"
            class="w-full"
            @click="logoyaAktarTezgahIsEmri()"
            >Logoya Aktar</vs-button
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
  DxTotalItem,
  DxSummary,
  DxSorting,
  DxRowDragging,
} from "devextreme-vue/data-grid";
import moment from "moment";
import * as lang from "vuejs-datepicker/src/locale";
import DataSource from "devextreme/data/data_source";
import ArrayStore from "devextreme/data/array_store";
import DxDateBox from "devextreme-vue/date-box";
import vSelect from "vue-select";
import notify from "devextreme/ui/notify";

export default {
  props: ["url", "comp"],
  components: {
    vSelect,
    DxDateBox,
    DxRowDragging,
    DataSource,
    ArrayStore,
    moment,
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
    DxTotalItem,
    DxSummary,
    DxSorting,
  },
  data() {
    return {
      now: null,
      kriterDateFormat: {
        year: "4-digit",
        month: "narrow",
        day: "2-digit",
        hour: "2-digit",
        minute: "2-digit",
      },
      filterBuilderPopupPosition: {
        of: window,
        at: "top",
        my: "top",
        offset: { y: 10 },
      },
      languages: lang,

      pageSizes: [50, 100, 200, 500],
      languages: lang,
      detaySource: [],
      dataSource: new DataSource({
        store: new ArrayStore({
          data: [],
          key: "ID",
        }),
      }),
      personellerHead: [
        { key: "JOBNO", label: "İş Emri No" },
        { key: "BASLANGICTARIH", label: "Başlangıç Tarihi" },
        { key: "BITISTARIH", label: "Bitiş Tarihi" },
        { key: "PERSONELSAYISI", label: "Personel Sayısı" },
        { key: "SURE", label: "Süre (dk)" },
      ],
      duruslarHead: [
        { key: "stopBegin", label: "Başlangıç Tarihi" },
        { key: "stopEnd", label: "Bitiş Tarihi" },
        { key: "stopDuration", label: "Süre" },
        { key: "stopRef", label: "Stop Ref" },
      ],
      tabIndex: 0,
      jobnoDatas: [],
      selectedJobNo: "",
      selectedRow: "",
      selectedRows: [],
      duruslar: [],
      durus: [],
      deletedRow: [],
      durumlar: [
        { AD: "Üretim", KOD: "U" },
        { AD: "Durus", KOD: "D" },
        { AD: "Hazırlık", KOD: "A" },
      ],

      seciliGroup: "",
      showDragIcons: true,
      yeniSatirPopup: false,
      deletePopup: false,
      aktarPopup: false,
      tarihPopup: false,
      sonDuzenlenenAlanlar: [],
      baslangicZamani: {
        ID: 0,
        BASID: 0,
        TARIH: "",
      },
      aktarimItems: [],
      yeniSatir: { duruskod: "", durusad: "", fark: 0, statu: "" },
      zamanDilimiBaslangic: "",
      zamanDilimiBitis: "",
      operasyonKodu: "",
      companyId: 0,
      //
      personeller: [],
      personelSendList: [],
      toplamPersonelUretimSuresi: 0,
      toplamUretimSuresi: 0,
      personelDataSource: new DataSource({
        store: new ArrayStore({
          data: null,
        }),
      }),
      personelGorPopup: false,
      aktarimyetkiBilgisi: "yok",
      aktarabilirmi: "YOK",
      //
      //
      tezgahAktarim: {
        ilkTarih: "",
        sonTarih: "",
        toplamDk: 0,
        toplamMik: 0,
      },
      duruslarSendModel: [],
      isEmriBaslangicBitisModel: {
        ilkTarih: "",
        sonTarih: "",
        toplamDk: 0,
        toplamDurusDk: 0,
        prodordRef: 0,
        displineRef: 0,
        wsref: 0,
        opref: 0,
      },
      ozetPopup: false,
      ozetPopupTezgahIsEmri: false,
      notes: [],
      yeniPersonelHesabı: {
        toplamUretimSuresi: 0,
        toplamPersonelUretimSuresi: 0,
        personeller: [],
        personelSendList: [],
      },
      yeniPersonelHesapAlani: false,
    };
  },
  created() {
    this.getJobs();
    this.duruslariGetir();
    // this.logoAktarimYetkisi();
    var companies = JSON.parse(localStorage.getItem("UserData")).companies;
    var compKey = localStorage.getItem("secilenFirmaKeyi");
    this.companyId = companies.filter((s) => s.companyKey == compKey)[0].id;
  },
  methods: {
    async editRecord(e) {
      var satir = e.data;
      this.kriterler1 = {
        metin1: satir.ID.toString(),
        metin2: satir.PERSONELSAYISI.toString(),
        queryKey: "SureTakipPersonelSayisiGuncelle",
      };
      await this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then((response) => {
          for (var i = 0; i < this.personeller.length; i++) {
            if (this.personeller[i].ID == satir.ID) {
              this.personeller[i].PERSONELSAYISI = satir.PERSONELSAYISI;
            }
          }
          this.$vs.notify({
            title: "Başarılı",
            text: "Personel Sayısı Başarıyla Güncellendi..",
            color: "success",
            position: "top-center",
          });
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
    // Tüm süreleri hesaplıyorum...
    async tumSureleriHesapla() {
      this.$vs.loading();
      this.yeniPersonelHesapAlani = false;
      this.yeniPersonelHesabı = {
        toplamUretimSuresi: 0,
        toplamPersonelUretimSuresi: 0,
        personeller: [],
        personelSendList: [],
        ortalamaPersSayisi: 0,
      };
      this.notes = [];
      // Personel Süreleri Aktarım....
      if (this.personeller.length > 0) {
        var persSayisi = 0;
        for (var i = 0; i < this.personeller.length; i++) {
          persSayisi =
            Number(this.personeller[i].PERSONELSAYISI) + Number(persSayisi);
        }
        this.kriterler1 = {
          metin1: persSayisi.toString(), // bu kısımda personel sayısı kadar TOP sorgusu atıyor.. ve personel logical reflerini getiriyor.
          queryKey: "OperasyonCalisanSayisiGetir",
        };
        await this.$http
          .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
          .then((response) => {
            var satirlar = JSON.parse(response.data.data.dataJson);
            this.personelSendList = [];
            this.toplamPersonelUretimSuresi = 0;
            this.toplamUretimSuresi = 0;
            this.personeller.forEach((item) => {
              this.toplamUretimSuresi =
                Number(item.SURE) + this.toplamUretimSuresi;
              for (let i = 0; i < item.PERSONELSAYISI; i++) {
                const newItem = {
                  ...item,
                  EMPREF: satirlar[i].LOGICALREF,
                  OPAMOUNT: Number(item.SURE),
                };
                this.personelSendList.push(newItem);
                this.toplamPersonelUretimSuresi =
                  Number(item.SURE) + this.toplamPersonelUretimSuresi;
              }
            });
            //console.log(this.toplamPersonelUretimSuresi);
            //console.log(this.toplamUretimSuresi);
            //console.log(this.personelSendList);
            //console.log(this.personeller);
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
      } else {
        this.$vs.loading.close();
        this.$vs.notify({
          title: "Hata",
          text: "Personel süreleri hesaplanamadı...",
          color: "danger",
          position: "top-center",
        });

        return;
      }
      //

      this.tezgahAktarim.ilkTarih = "";
      this.tezgahAktarim.sonTarih = "";
      this.tezgahAktarim.toplamDk = 0;
      this.tezgahAktarim.toplamMik = 0;

      // Tezgahları hesaplıyorum.....
      var veriler = this.detaySource;
      this.tezgahAktarim.ilkTarih = veriler[0].BTARIH;
      this.tezgahAktarim.sonTarih = veriler[0].BITTARIH;
      this.tezgahAktarim.toplamDk = 0;
      this.tezgahAktarim.toplamMik = 0;

      for (let i = 0; i < veriler.length; i++) {
        if (veriler[i].STATU == "U") {
          this.tezgahAktarim.toplamMik =
            veriler[i].URETIM_MIKTARI + this.tezgahAktarim.toplamMik;
        }
        if (
          new Date(veriler[i].BTARIH) < new Date(this.tezgahAktarim.ilkTarih)
        ) {
          this.tezgahAktarim.ilkTarih = veriler[i].BTARIH;
        }
        if (
          new Date(veriler[i].BITTARIH) > new Date(this.tezgahAktarim.sonTarih)
        ) {
          this.tezgahAktarim.sonTarih = veriler[i].BITTARIH;
        }
        if (veriler[i].STATU != "D") {
          this.tezgahAktarim.toplamDk =
            Number(veriler[i].FARK) + this.tezgahAktarim.toplamDk;
        }
      }
      // console.log(this.tezgahAktarim);
      // Tezgahları hesapladım.....

      this.duruslarSendModel = [];

      var veriler = this.detaySource.filter((s) => s.STATU == "D");
      var orderRef = await this.jobnoLogicalGetir(this.detaySource[0].JOBNO);
      if (veriler != null) {
        for (var i = 0; i < veriler.length; i++) {
          var stopRef = await this.stopCodeGetir(veriler[i].DURSEBEPKOD);

          var sendModel = {
            prodordRef: this.isEmriBaslangicBitisModel.prodordRef,
            displineRef: this.isEmriBaslangicBitisModel.displineRef,
            opref: this.isEmriBaslangicBitisModel.opref,
            wsref: this.isEmriBaslangicBitisModel.wsref,
            stopRef: stopRef,
            stopBegin: moment(veriler[i].BTARIH).format("YYYY-MM-DDTHH:mm:ss"),
            stopEnd: moment(veriler[i].BITTARIH).format("YYYY-MM-DDTHH:mm:ss"),
            stopDuration: veriler[i].SURE,
          };
          this.duruslarSendModel.push(sendModel);
        }
      } else {
        this.$vs.notify({
          title: "Bildirim",
          text: "İş emrinde duruş bulunamadı...",
          color: "warning",
          position: "top-center",
        });
      }
      //console.log(this.duruslarSendModel);

      // İş emri başlangıç ve bitiş hesabı

      this.isEmriBaslangicBitisModel.ilkTarih = this.detaySource[0].BTARIH;
      this.isEmriBaslangicBitisModel.sonTarih = this.detaySource[0].BITTARIH;
      this.isEmriBaslangicBitisModel.toplamDk = 0;
      this.isEmriBaslangicBitisModel.toplamDurusDk = 0;

      for (let i = 0; i < this.detaySource.length; i++) {
        if (
          new Date(this.detaySource[i].BTARIH) <
          new Date(this.detaySource[0].BTARIH)
        ) {
          this.isEmriBaslangicBitisModel.ilkTarih = this.detaySource[i].BTARIH;
        }
        if (
          new Date(this.detaySource[i].BITTARIH) >
          new Date(this.detaySource[0].BITTARIH)
        ) {
          this.isEmriBaslangicBitisModel.sonTarih =
            this.detaySource[i].BITTARIH;
        }
        if (this.detaySource[i].STATU != "D") {
          this.isEmriBaslangicBitisModel.toplamDk =
            Number(this.detaySource[i].FARK) +
            this.isEmriBaslangicBitisModel.toplamDk;
        }
        if (this.detaySource[i].STATU == "D") {
          this.isEmriBaslangicBitisModel.toplamDurusDk =
            Number(this.detaySource[i].FARK) +
            this.isEmriBaslangicBitisModel.toplamDurusDk;
        }
      }
      //console.log(this.isEmriBaslangicBitisModel);

      const ilkTarih = new Date(this.isEmriBaslangicBitisModel.ilkTarih);
      const sonTarih = new Date(this.isEmriBaslangicBitisModel.sonTarih);

      if (
        ilkTarih.getMonth() !== sonTarih.getMonth() ||
        ilkTarih.getFullYear() !== sonTarih.getFullYear()
      ) {
        this.$vs.loading.close();
        this.$vs.notify({
          title: "Uyarı",
          text: "Başlangıç ve Bitiş Tarihleri Farklı Aylarda... Lütfen Düzeltiniz..",
          color: "danger",
          position: "top-center",
        });
        return;
      }

      // burada 10 dk fark limiti var öyle konuştuk toplantıda
      // console.log(this.toplamUretimSuresi);
      //  console.log(this.isEmriBaslangicBitisModel.toplamDk);

      if (
        Math.abs(
          this.toplamUretimSuresi - this.isEmriBaslangicBitisModel.toplamDk
        ) > 20
      ) {
        var note = {
          id: this.notes.length + 1,
          note: "Üretim süresi ve Personel çalışması süresi farklı.. Lütfen tekrar düzenleyiniz..",
          color: "red",
        };
        this.notes.push(note);
        this.aktarabilirmi = "YOK";
      } else {
        var note = {
          id: this.notes.length + 1,
          note: "Üretim süresi ve Personel çalışması uyumlu..",
          color: "green",
        };
        this.notes.push(note);
        this.aktarabilirmi = "OK";
      }
      var note = {
        id: this.notes.length + 1,
        note: "Duruş süreleri uyumlu..",
        color: "green",
      };
      this.notes.push(note);

      let isOutOfRange = false; // Bu alan takip için ....

      this.personeller.forEach((personel) => {
        if (!personel.BASLANGICTARIH || !personel.BITISTARIH) {
          isOutOfRange = true;
          this.$vs.notify({
            title: "Uyarı",
            text: "Personel kaydında başlangıç/bitiş tarihi eksik!",
            color: "danger",
            position: "top-center",
          });
          return;
        }

        // BASLANGICTARIH ve BITISTARIH değerlerini parçala ve Date nesnesine çevir
        const baslangicParcalari = personel.BASLANGICTARIH.split(" - ");
        if (!baslangicParcalari[0] || !baslangicParcalari[1]) {
          isOutOfRange = true;
          this.$vs.notify({
            title: "Uyarı",
            text: `Personel başlangıç tarihi formatı hatalı: ${personel.BASLANGICTARIH}`,
            color: "danger",
            position: "top-center",
          });
          return;
        }

        const PerbaslangicTarih = new Date(
          baslangicParcalari[0].split("/")[2], // Yıl
          baslangicParcalari[0].split("/")[1] - 1, // Ay (0 bazlı)
          baslangicParcalari[0].split("/")[0], // Gün
          ...baslangicParcalari[1].split(":") // Saat, Dakika, Saniye
        );

        const bitisParcalari = personel.BITISTARIH.split(" - ");
        if (!bitisParcalari[0] || !bitisParcalari[1]) {
          isOutOfRange = true;
          this.$vs.notify({
            title: "Uyarı",
            text: `Personel bitiş tarihi formatı hatalı: ${personel.BITISTARIH}`,
            color: "danger",
            position: "top-center",
          });
          return;
        }

        const perbitisTarih = new Date(
          bitisParcalari[0].split("/")[2], // Yıl
          bitisParcalari[0].split("/")[1] - 1, // Ay (0 bazlı)
          bitisParcalari[0].split("/")[0], // Gün
          ...bitisParcalari[1].split(":") // Saat, Dakika, Saniye
        );

        // Tarih aralığı kontrolü
        if (PerbaslangicTarih < ilkTarih) {
          isOutOfRange = true;
          this.$vs.notify({
            title: "Uyarı",
            text: `EVRAKNO: ${personel.BASLANGICTARIH}, JOBNO: ${personel.BITISTARIH} belirtilen tarih aralığında değil!`,
            color: "danger",
            position: "top-center",
          });
        }
      });
      if (isOutOfRange == true) {
        var note = {
          id: this.notes.length + 1,
          note: "Personel Çalışma Zamanı İş Emri Zamanından Farklı..",
          color: "red",
        };
        this.notes.push(note);
        this.aktarabilirmi = "YOK";
      }

      this.$vs.loading.close();
      this.ozetPopup = true;
      this.$nextTick(() => {
        this.$vs.loading.close();
      });
    },
    // Sadece Tezgah ve İş Emri sürelerini hesaplıyorum (personel yok)
    async tumSureleriHesaplaTezgahIsEmri() {
      if (!this.detaySource || this.detaySource.length === 0) {
        this.$vs.notify({
          title: "Uyarı",
          text: "Hesaplanacak detay kaydı bulunamadı...",
          color: "warning",
          position: "top-center",
        });
        return;
      }

      this.$vs.loading();
      this.notes = [];
      this.personelSendList = [];
      this.toplamPersonelUretimSuresi = 0;
      this.toplamUretimSuresi = 0;

      try {
        this.tezgahAktarim.ilkTarih = "";
        this.tezgahAktarim.sonTarih = "";
        this.tezgahAktarim.toplamDk = 0;
        this.tezgahAktarim.toplamMik = 0;

        var veriler = this.detaySource;
        this.tezgahAktarim.ilkTarih = veriler[0].BTARIH;
        this.tezgahAktarim.sonTarih = veriler[0].BITTARIH;
        this.tezgahAktarim.toplamDk = 0;
        this.tezgahAktarim.toplamMik = 0;

        for (let i = 0; i < veriler.length; i++) {
          if (veriler[i].STATU == "U") {
            this.tezgahAktarim.toplamMik =
              veriler[i].URETIM_MIKTARI + this.tezgahAktarim.toplamMik;
          }
          if (
            new Date(veriler[i].BTARIH) < new Date(this.tezgahAktarim.ilkTarih)
          ) {
            this.tezgahAktarim.ilkTarih = veriler[i].BTARIH;
          }
          if (
            new Date(veriler[i].BITTARIH) >
            new Date(this.tezgahAktarim.sonTarih)
          ) {
            this.tezgahAktarim.sonTarih = veriler[i].BITTARIH;
          }
          if (veriler[i].STATU != "D") {
            this.tezgahAktarim.toplamDk =
              Number(veriler[i].FARK) + this.tezgahAktarim.toplamDk;
          }
        }

        this.duruslarSendModel = [];
        var durusVeriler = this.detaySource.filter((s) => s.STATU == "D");
        if (durusVeriler != null) {
          for (var i = 0; i < durusVeriler.length; i++) {
            var stopRef = await this.stopCodeGetir(durusVeriler[i].DURSEBEPKOD);
            var sendModel = {
              prodordRef: this.isEmriBaslangicBitisModel.prodordRef,
              displineRef: this.isEmriBaslangicBitisModel.displineRef,
              opref: this.isEmriBaslangicBitisModel.opref,
              wsref: this.isEmriBaslangicBitisModel.wsref,
              stopRef: stopRef,
              stopBegin: moment(durusVeriler[i].BTARIH).format(
                "YYYY-MM-DDTHH:mm:ss"
              ),
              stopEnd: moment(durusVeriler[i].BITTARIH).format(
                "YYYY-MM-DDTHH:mm:ss"
              ),
              stopDuration: durusVeriler[i].SURE,
            };
            this.duruslarSendModel.push(sendModel);
          }
        }

        this.isEmriBaslangicBitisModel.ilkTarih = this.detaySource[0].BTARIH;
        this.isEmriBaslangicBitisModel.sonTarih = this.detaySource[0].BITTARIH;
        this.isEmriBaslangicBitisModel.toplamDk = 0;
        this.isEmriBaslangicBitisModel.toplamDurusDk = 0;

        for (let i = 0; i < this.detaySource.length; i++) {
          if (
            new Date(this.detaySource[i].BTARIH) <
            new Date(this.detaySource[0].BTARIH)
          ) {
            this.isEmriBaslangicBitisModel.ilkTarih =
              this.detaySource[i].BTARIH;
          }
          if (
            new Date(this.detaySource[i].BITTARIH) >
            new Date(this.detaySource[0].BITTARIH)
          ) {
            this.isEmriBaslangicBitisModel.sonTarih =
              this.detaySource[i].BITTARIH;
          }
          if (this.detaySource[i].STATU != "D") {
            this.isEmriBaslangicBitisModel.toplamDk =
              Number(this.detaySource[i].FARK) +
              this.isEmriBaslangicBitisModel.toplamDk;
          }
          if (this.detaySource[i].STATU == "D") {
            this.isEmriBaslangicBitisModel.toplamDurusDk =
              Number(this.detaySource[i].FARK) +
              this.isEmriBaslangicBitisModel.toplamDurusDk;
          }
        }

        const ilkTarih = new Date(this.isEmriBaslangicBitisModel.ilkTarih);
        const sonTarih = new Date(this.isEmriBaslangicBitisModel.sonTarih);

        if (
          ilkTarih.getMonth() !== sonTarih.getMonth() ||
          ilkTarih.getFullYear() !== sonTarih.getFullYear()
        ) {
          this.$vs.notify({
            title: "Uyarı",
            text: "Başlangıç ve Bitiş Tarihleri Farklı Aylarda... Lütfen Düzeltiniz..",
            color: "danger",
            position: "top-center",
          });
          return;
        }

        this.aktarabilirmi = "OK";
        this.notes.push({
          id: this.notes.length + 1,
          note: "Sadece Tezgah ve İş Emri süreleri aktarılacak (Personel yok)..",
          color: "green",
        });
        this.ozetPopupTezgahIsEmri = true;
      } catch (error) {
        this.$vs.notify({
          title: "Hata",
          text:
            (error &&
              error.response &&
              error.response.data &&
              error.response.data.Message) ||
            "Hesaplama sırasında hata oluştu...",
          color: "danger",
          position: "top-center",
        });
      } finally {
        this.$vs.loading.close();
        this.$nextTick(() => {
          this.$vs.loading.close();
        });
      }
    },
    // Tüm süreleri hesaplıyorum...
    async calisanSureleriYenile() {
      this.yeniPersonelHesabı = {
        toplamUretimSuresi: 0,
        toplamPersonelUretimSuresi: 0,
        personeller: [],
        personelSendList: [],
        ortalamaPersSayisi: 0,
      };

      const referansPersonel = this.personeller[0];

      // İş emri detaylarını hesaplama
      const result = this.personeller.reduce(
        (acc, item) => {
          acc.maxPersonelSayisi = Math.max(
            acc.maxPersonelSayisi,
            item.PERSONELSAYISI
          );
          acc.toplamPersonelSayisi += item.PERSONELSAYISI;
          acc.toplamPersonelSuresi += item.PERSONELSAYISI * item.SURE;
          acc.toplamSure += item.SURE;
          return acc;
        },
        {
          maxPersonelSayisi: 0,
          toplamPersonelSayisi: 0,
          toplamPersonelSuresi: 0,
          toplamSure: 0,
        }
      );

      // Hesaplamalar
      const toplamSure = result.toplamSure;
      const toplamPersonelSuresi = result.toplamPersonelSuresi;
      const ebobPersonel = result.maxPersonelSayisi;
      const hesapOrani = this.isEmriBaslangicBitisModel.toplamDk / toplamSure;

      this.yeniPersonelHesabı.ortalamaPersSayisi = ebobPersonel;
      this.yeniPersonelHesabı.toplamPersonelUretimSuresi =
        hesapOrani * toplamPersonelSuresi;
      this.yeniPersonelHesabı.toplamUretimSuresi =
        this.isEmriBaslangicBitisModel.toplamDk;

      // Maksimum çalışma saatini ayarla (24 saat ya da işletmenin belirlediği maksimum süre)
      const maksimumCalismaDakikasi = 1440; // 24 saat * 60 dakika
      const gunlukPersonelSuresi = ebobPersonel * maksimumCalismaDakikasi;
      const toplamGunSayisi = Math.ceil(
        this.yeniPersonelHesabı.toplamPersonelUretimSuresi /
          gunlukPersonelSuresi
      );

      // Üretim süresini günlük planlama için böl
      let kalanSure = this.yeniPersonelHesabı.toplamPersonelUretimSuresi;

      for (let i = 0; i < toplamGunSayisi; i++) {
        const gunSayisiMillisaniye = i * 24 * 60 * 60 * 1000; // Her bir gün
        const baslangicTarihi = new Date(
          new Date(this.isEmriBaslangicBitisModel.ilkTarih).getTime() +
            gunSayisiMillisaniye
        );

        // Günlük süre hesaplama
        const gunlukUretimSuresi =
          kalanSure > gunlukPersonelSuresi ? gunlukPersonelSuresi : kalanSure;
        kalanSure -= gunlukUretimSuresi;

        const bitisTarihi = new Date(
          baslangicTarihi.getTime() +
            (gunlukUretimSuresi / ebobPersonel) * 60000
        );

        const model = {
          EVRAKNO: referansPersonel.EVRAKNO,
          JOBNO: referansPersonel.JOBNO,
          BASLANGICTARIH: moment(baslangicTarihi).format(
            "DD/MM/YYYY - HH:mm:ss"
          ),
          BITISTARIH: moment(bitisTarihi).format("DD/MM/YYYY - HH:mm:ss"),
          PERSONELSAYISI: ebobPersonel,
          SURE: Math.ceil(gunlukUretimSuresi / ebobPersonel),
          PRODORDREF: referansPersonel.PRODORDREF,
          DISPLINEREF: referansPersonel.DISPLINEREF,
        };

        this.yeniPersonelHesabı.personeller.push(model);
      }
      this.yeniPersonelHesapAlani = true;
    },
    // bu kısımda eski çalışan sürelerini silip yeni oluşturduğum süreleri yazacağım db ye..
    async calisanSureleriniSilYaz() {
      this.$vs.dialog({
        type: "confirm",
        color: "danger",
        title: `Onay Süreci`,
        text: "Eski süreler silinecek yeni süreler kayıt edilecek onaylıyormusunuz?",
        acceptText: "Evet",
        cancelText: "Vazgeç",
        accept: async () => {
          this.$vs.loading();
          for (var i = 0; i < this.personeller.length; i++) {
            this.kriterler1 = {
              metin1: this.personeller[i].ID.toString(),
              queryKey: "OperasyonPersonelSurePasifYap",
            };
            await this.$http
              .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
              .then((response) => {
                if (response.status == 200) {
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
          for (var i = 0; i < this.yeniPersonelHesabı.personeller.length; i++) {
            this.kriterler1 = {
              metin1: this.yeniPersonelHesabı.personeller[i].EVRAKNO,
              metin2: this.yeniPersonelHesabı.personeller[i].JOBNO,
              metin3:
                this.yeniPersonelHesabı.personeller[
                  i
                ].PERSONELSAYISI.toString(),
              metin4: this.yeniPersonelHesabı.personeller[i].BASLANGICTARIH,
              metin5: this.yeniPersonelHesabı.personeller[i].BITISTARIH,
              metin6: this.yeniPersonelHesabı.personeller[i].SURE.toString(),
              queryKey: "OperasyonPersonelSuresiTamGiris",
            };
            await this.$http
              .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
              .then((response) => {
                if (response.status == 200) {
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
          this.ozetPopup = false;
          await this.calisanlariGetir(this.selectedRow);
        },
      });
    },
    // LOGOYA AKTARRRRR
    // Tüm Datayı görüntüledikten sonra çalışacak...
    async logoyaAktar() {
      this.$vs.dialog({
        type: "confirm",
        color: "danger",
        title: `Aktarım`,
        text: "Logoya Aktarım Yapmak İstediğinize Eminmisiniz ?",
        acceptText: "Aktar",
        cancelText: "Vazgeç",
        accept: async () => {
          this.$vs.loading();
          this.kriterler1 = {
            metin1: this.formatLogoTarih(
              this.isEmriBaslangicBitisModel.ilkTarih
            ),
            metin2: this.formatLogoTarih(
              this.isEmriBaslangicBitisModel.sonTarih
            ),
            metin3: this.isEmriBaslangicBitisModel.toplamDurusDk.toString(),
            metin4: this.detaySource[0].JOBNO,
            metin5: this.isEmriBaslangicBitisModel.toplamDk.toString(),
            metin6: this.isEmriBaslangicBitisModel.prodordRef.toString(),
            queryKey: "LogoIsEmriBaslangıcBitisTarihGuncelle",
          };

          await this.$http
            .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
            .then(async (response) => {
              if (response.status == 200) {
                await this.tezgahSureAktar();

                if (this.duruslarSendModel.length > 0) {
                  await this.duruslariGir();
                }

                if (this.personelSendList.length > 0) {
                  await this.calisanlariAktar();
                }

                await this.isEmriBitir();

                await this.isEmriAktarildiSil();

                this.$vs.notify({
                  title: "Başarılı",
                  text: "Süreler aktarıldı...",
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
      });
    },
    // Sadece Tezgah ve İş Emri sürelerini Logoya aktar (personel yok)
    async logoyaAktarTezgahIsEmri() {
      this.$vs.dialog({
        type: "confirm",
        color: "danger",
        title: `Aktarım`,
        text: "Sadece Tezgah ve İş Emri süreleri Logoya aktarılacak. Onaylıyor musunuz?",
        acceptText: "Aktar",
        cancelText: "Vazgeç",
        accept: async () => {
          this.$vs.loading();
          this.kriterler1 = {
            metin1: this.formatLogoTarih(
              this.isEmriBaslangicBitisModel.ilkTarih
            ),
            metin2: this.formatLogoTarih(
              this.isEmriBaslangicBitisModel.sonTarih
            ),
            metin3: this.isEmriBaslangicBitisModel.toplamDurusDk.toString(),
            metin4: this.detaySource[0].JOBNO,
            metin5: this.isEmriBaslangicBitisModel.toplamDk.toString(),
            metin6: this.isEmriBaslangicBitisModel.prodordRef.toString(),
            queryKey: "LogoIsEmriBaslangıcBitisTarihGuncelle",
          };

          await this.$http
            .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
            .then(async (response) => {
              if (response.status == 200) {
                await this.tezgahSureAktar();

                if (this.duruslarSendModel.length > 0) {
                  await this.duruslariGir();
                }

                await this.isEmriBitir();

                await this.isEmriAktarildiSil();

                this.$vs.notify({
                  title: "Başarılı",
                  text: "Tezgah ve İş Emri süreleri aktarıldı...",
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
      });
    },
    async isEmriAktarildiSil() {
      this.dataSource.store().remove(this.selectedRow.ID);
      this.dataSource.reload();
      this.detaySource = [];
      this.personeller = [];
      this.yeniPersonelHesabı = {
        toplamUretimSuresi: 0,
        toplamPersonelUretimSuresi: 0,
        personeller: [],
        personelSendList: [],
        ortalamaPersSayisi: 0,
      };
      this.notes = [];

      this.tezgahAktarim.ilkTarih = "";
      this.tezgahAktarim.sonTarih = "";
      this.tezgahAktarim.toplamDk = 0;
      this.tezgahAktarim.toplamMik = 0;
      this.duruslarSendModel = [];
      this.isEmriBaslangicBitisModel = {
        ilkTarih: "",
        sonTarih: "",
        toplamDk: 0,
        toplamDurusDk: 0,
        prodordRef: 0,
        displineRef: 0,
        wsref: 0,
        opref: 0,
      };
      this.ozetPopup = false;
      this.ozetPopupTezgahIsEmri = false;
      this.tabIndex = 0;
    },
    // Aktar deyince burası çalışacak...
    parseGridTarih(tarih) {
      if (!tarih) return null;
      if (tarih instanceof Date) {
        return isNaN(tarih.getTime()) ? null : tarih;
      }
      var m = moment(
        tarih,
        [
          "DD/MM/YYYY - HH:mm:ss",
          "DD/MM/YYYY HH:mm:ss",
          "DD/MM/YYYY HH:mm",
          "DD/MM/YYYY",
          "YYYY-MM-DD HH:mm:ss",
          "YYYY-MM-DDTHH:mm:ss",
          "YYYY/MM/DD HH:mm:ss",
          "YYYY-MM-DD",
        ],
        true
      );
      if (!m.isValid()) {
        m = moment(tarih);
      }
      return m.isValid() ? m.toDate() : null;
    },
    baslangicTarihSortValue(rowData) {
      var d = this.parseGridTarih(rowData.BASLANGICTARIH);
      return d ? d.getTime() : 0;
    },
    formatLogoTarih(tarih) {
      if (!tarih) return "";
      var m = moment(
        tarih,
        [
          "DD/MM/YYYY - HH:mm:ss",
          "DD/MM/YYYY HH:mm:ss",
          "DD/MM/YYYY HH:mm",
          "YYYY-MM-DD HH:mm:ss",
          "YYYY-MM-DDTHH:mm:ss",
          "YYYY/MM/DD HH:mm:ss",
        ],
        true
      );
      if (!m.isValid()) {
        m = moment(tarih);
      }
      // SQL Server'ın her dilde/bölgesel ayarda sorunsuz kabul ettiği format:
      return m.format("YYYY-MM-DD HH:mm:ss");
    },
    async tezgahSureAktar() {
      var request = {
        queryKey: "OperasyonTezgahSureAktar",
        args: [
          {
            key: "@PRODORDREF",
            value: this.selectedRow.PRODORDREF.toString(),
          },
          {
            key: "@DISPLINEREF",
            value: this.selectedRow.DISPLINEREF.toString(),
          },
          {
            key: "@EMPREF",
            value: this.selectedRow.EMPREF.toString(),
          },
          {
            key: "@BASLANGICTARIH",
            value: this.formatLogoTarih(this.tezgahAktarim.ilkTarih),
          },
          {
            key: "@BITISTARIH",
            value: this.formatLogoTarih(this.tezgahAktarim.sonTarih),
          },
          {
            key: "@SURE",
            value: this.tezgahAktarim.toplamDk.toString(),
          },
          {
            key: "@OPAMOUNT",
            value: this.tezgahAktarim.toplamMik.toString(),
          },
        ],
      };

      this.$http
        .post("v1/Dynamic/GetAllWithParams", request)
        .then((response) => {
          this.$vs.notify({
            title: "Başarılı",
            text: "Tezgah Süreleri Aktarıldı..",
            color: "success",
            position: "top-center",
          });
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

    // burasıda artık listeden gelecek önce kontrol sonra aktarım...
    async calisanlariAktar() {
      var sureler = this.detaySource;
      var toplamMik = 0;

      sureler.forEach((s) => {
        if (s.STATU == "U") {
          toplamMik = s.URETIM_MIKTARI + toplamMik;
        }
      });

      var UretimMikDk = toplamMik / this.toplamPersonelUretimSuresi;

      if (this.personelSendList.length > 0) {
        var satirlar = this.personelSendList;

        for (var i = 0; i < satirlar.length; i++) {
          var satir = satirlar[i];

          var request = {
            queryKey: "OperasyonCalisanSureAktar",
            args: [
              {
                key: "@PRODORDREF",
                value: satir.PRODORDREF.toString(),
              },
              {
                key: "@DISPLINEREF",
                value: satir.DISPLINEREF.toString(),
              },
              {
                key: "@EMPREF",
                value: satir.EMPREF.toString(),
              },
              {
                key: "@BASLANGICTARIH",
                value: this.formatLogoTarih(satir.BASLANGICTARIH),
              },
              {
                key: "@BITISTARIH",
                value: this.formatLogoTarih(satir.BITISTARIH),
              },
              {
                key: "@SURE",
                value: satir.SURE.toString(),
              },
              {
                key: "@OPAMOUNT",
                value: Math.round(UretimMikDk * satir.OPAMOUNT).toString(),
              },
            ],
          };

          this.$http
            .post("v1/Dynamic/GetAllWithParams", request)
            .then((response) => {
              if (response.status == 200) {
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
        }
      }

      // @PRODORDREF
      // @DISPLINEREF
      // @EMPREF
      // @BASLANGICTARIH
      // @BITISTARIH
      // @SURE
      // @OPAMOUNT
    },
    //
    async calisanlar() {
      var satirlar = this.personeller;
      this.personelDataSource = new DataSource({
        store: new ArrayStore({
          data: null,
        }),
      });

      satirlar.forEach((or) => {
        this.personelDataSource
          .store()
          .insert(or)
          .then(() => this.personelDataSource.reload());
      });
      this.personelGorPopup = true;
    },
    async calisanlariGetir(data) {
      this.$vs.loading();

      this.kriterler1 = {
        metin1: data.JOBNO,
        queryKey: "OperasyonCalisanlarKriterliGetir",
      };
      await this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then(async (response) => {
          this.$vs.loading.close();
          var satirlar = JSON.parse(response.data.data.dataJson);
          this.personeller = satirlar;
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

    // User bilgisi vs Period kısmı aktarımı için firma bilgisi ve company code dinamik değil
    // duruslari aktar artık listeden gelicek..
    async duruslariGir() {
      for (var i = 0; i < this.duruslarSendModel.length; i++) {
        // console.log(this.duruslarSendModel[i]);
        var request = {
          queryKey: "OperasyonKayıtDurusSureleriGir",
          args: [
            {
              key: "@PRODORDREF",
              value: this.duruslarSendModel[i].prodordRef.toString(),
            },
            {
              key: "@DISPLINEREF",
              value: this.duruslarSendModel[i].displineRef.toString(),
            },
            {
              key: "@OPREF",
              value: this.duruslarSendModel[i].opref.toString(),
            },
            {
              key: "@WSREF",
              value: this.duruslarSendModel[i].wsref.toString(),
            },
            {
              key: "@CAUSEREF",
              value: this.duruslarSendModel[i].stopRef.toString(),
            },
            {
              key: "@STOPDATE",
              value: this.formatLogoTarih(this.duruslarSendModel[i].stopBegin),
            },
            {
              key: "@STARTDATE",
              value: this.formatLogoTarih(this.duruslarSendModel[i].stopEnd),
            },
            {
              key: "@STOPDURATION",
              value: this.duruslarSendModel[i].stopDuration.toString(),
            },
          ],
        };

        this.$http
          .post("v1/Dynamic/GetAllWithParams", request)
          .then((response) => {})
          .catch((error) => {
            this.$vs.loading.close();
            this.$vs.notify({
              title: "Hata",
              text: error.response.data,
              color: "danger",
              position: "top-center",
            });
          });
      }
      this.$vs.notify({
        title: "Başarılı",
        text: "Duruşlar Aktarıldı..",
        color: "success",
        position: "top-center",
      });
    },
    // en son is emri bitir yapmam gerekiyr yoksa devam ediyor statusunde kalıyor.
    async isEmriBitir() {
      this.kriterler1 = {
        metin1: this.detaySource[0].JOBNO.trim(),
        metin2: this.selectedRow.UE_NO.trim(),
        queryKey: "LogoIsEmriTamamlandı",
      };

      var response = await this.$http.post(
        "v1/Dynamic/GetQueryReplaceData",
        this.kriterler1
      );
    },
    async stopCodeGetir(stopCode) {
      this.kriterler1 = {
        metin1: stopCode,
        queryKey: "LogoDurusLogicalGetir",
      };

      var response = await this.$http.post(
        "v1/Dynamic/GetQueryReplaceData",
        this.kriterler1
      );
      var cevap = JSON.parse(response.data.data.dataJson);
      var satir = cevap[0].LOGICALREF;
      return satir;
    },
    async jobnoLogicalGetir(evrakno) {
      this.kriterler1 = {
        metin1: evrakno.trim(),
        queryKey: "JobnoLogicalGetir",
      };

      var response = await this.$http.post(
        "v1/Dynamic/GetQueryReplaceData",
        this.kriterler1
      );
      var cevap = JSON.parse(response.data.data.dataJson);
      var satir = cevap[0].LOGICALREF;
      return satir;
    },
    async getJobs() {
      this.$vs.loading();
      this.dataSource = new DataSource({
        store: new ArrayStore({
          data: [],
          key: "ID",
        }),
      });
      this.detaySource = [];
      this.kriterler1 = {
        queryKey: "OperasyonKayıtJobNoGetir",
      };
      await this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then((response) => {
          this.$vs.loading.close();
          if (response.status == 200) {
            this.$vs.notify({
              title: "Başarılı",
              text: "İşlem Başarılıdır.",
              color: "success",
              position: "top-center",
            });
            var satirlar = JSON.parse(response.data.data.dataJson) || [];
            this.zamanDilimiBaslangic = "";
            this.zamanDilimiBitis = "";

            satirlar.forEach((or, index) => {
              or.BASLANGICTARIH = this.parseGridTarih(or.BASLANGICTARIH);
              if (or.ID === null || or.ID === undefined || or.ID === "") {
                or.ID = or.JOBNO ? `${or.JOBNO}_${index}` : `ROW_${index}`;
              }
            });

            this.dataSource = new DataSource({
              store: new ArrayStore({
                data: satirlar,
                key: "ID",
              }),
            });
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
    //Tab geçişi Burada Yapılıyor
    async detayGetir(data) {
      this.personeller = [];
      this.selectedRow = data.data;
      this.selectedJobNo = this.selectedRow.JOBNO;

      this.kriterler1 = {
        metin1: this.selectedJobNo,
        queryKey: "OperasyonKayıtHareketleriGetir",
      };
      await this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then(async (response) => {
          this.$vs.loading.close();
          if (response.status == 200) {
            var satirlar = JSON.parse(response.data.data.dataJson);

            this.operasyonKodu = satirlar[0].OPERASYON;
            var dakika = 60;
            var sure_farki = 0;
            var groupid = 0;
            var firstTime = 0;
            var groupType = 0;
            this.uretimKatsayi = 0;
            const req = [];
            for (var i = 0; i < satirlar.length; i++) {
              //Son satır için Bitiş süresi var mı yok mu Kontrolu
              if (
                satirlar[i].BITISTARIH == "" ||
                satirlar[i].BITISTARIH == null ||
                satirlar[i].BITISTARIH == undefined
              ) {
                notify("Bitmemiş iş emri düzenlenemez..!", "error", 3000);
                return;
              }

              if (satirlar[i].BASID != 0) {
                groupid = satirlar[i].BASID;
              } else {
                satirlar[i].BASID = groupid;
              }
              //bu kısımda Vardiya değişiminde başlangıç zamanızı sıfırlıyorum
              if (satirlar[i].BASID > 0) {
                groupType = 0;
              }
              if (satirlar[i].ISKARTA_MIKTARI == null) {
                satirlar[i].ISKARTA_MIKTARI = 0;
              }
              if (satirlar[i].FIRE_MIKTARI == null) {
                satirlar[i].FIRE_MIKTARI = 0;
              }
              // Başlangıç ve bitiş aralığını Hesaplıyorum.
              if (satirlar[i].BASLANGICTARIH != "") {
                if (satirlar[i].BITISTARIH != "") {
                  sure_farki =
                    new Date(satirlar[i].BITISTARIH) -
                    new Date(satirlar[i].BASLANGICTARIH);
                  satirlar[i].FARK = sure_farki / 1000 / dakika;
                  satirlar[i].FARK = satirlar[i].FARK.toFixed(2);
                }
              }
              // Başlangıç ve bitiş tarihlerine yazıyorum..
              if (groupType == 0) {
                firstTime = new Date(
                  new Date(satirlar[i].BASLANGICTARIH).getTime() + sure_farki
                );
                satirlar[i].BTARIH = satirlar[i].BASLANGICTARIH;
                if (satirlar[i].BITISTARIH != "") {
                  satirlar[i].BITTARIH = moment(new Date(firstTime)).format(
                    "YYYY-MM-DD HH:mm:ss"
                  );
                } else {
                  or.BITTARIH = "";
                }
              } else {
                if (satirlar[i].BASID != 0) {
                  firstTime = new Date(
                    new Date(satirlar[i].BASLANGICTARIH).getTime() + sure_farki
                  );
                }
                // 2. satır için ilk satırda dolan zaman üzerine eklenecek
                satirlar[i].BTARIH = moment(new Date(firstTime)).format(
                  "YYYY-MM-DD HH:mm:ss"
                );
                if (satirlar[i].BITISTARIH != "") {
                  firstTime = new Date(firstTime).getTime() + sure_farki;
                  satirlar[i].BITTARIH = moment(new Date(firstTime)).format(
                    "YYYY-MM-DD HH:mm:ss"
                  );
                } else {
                  satirlar[i].BITTARIH = "";
                }
              }
              groupType = groupType + 1;
              satirlar[i].KONTROL = "";
              //
              req.push(satirlar[i]);
            }
            this.detaySource = req;

            if (
              this.selectedRow.VARDIYA == "" ||
              this.selectedRow.VARDIYA == null
            ) {
              this.$vs.notify({
                title: "Hata",
                text: "Vardiya Bilgisi Boş Olamaz !",
                color: "red",
                position: "top-center",
              });
            }

            await this.getVardiyaSure(this.selectedRow.VARDIYA);
            await this.calisanlariGetir(this.selectedRow);
            await this.ekstraBilgileriGetir(this.selectedRow);

            this.$vs.notify({
              title: "Başarılı",
              text: "İşlem Başarılıdır.",
              color: "success",
              position: "top-center",
            });
            this.tabIndex = 1;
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
    async ekstraBilgileriGetir(data) {
      this.kriterler1 = {
        metin1: data.JOBNO,
        queryKey: "OperasyonKayıtEkstraBilgiler",
      };
      await this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then((response) => {
          this.$vs.loading.close();
          var satirlar = JSON.parse(response.data.data.dataJson);
          this.isEmriBaslangicBitisModel.prodordRef = satirlar[0].PRODORDREF;
          this.isEmriBaslangicBitisModel.displineRef = satirlar[0].DISPLINEREF;
          this.isEmriBaslangicBitisModel.wsref = satirlar[0].WSREF;
          this.isEmriBaslangicBitisModel.opref = satirlar[0].OPREF;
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
    async getVardiyaSure(kriter) {
      this.kriterler1 = {
        queryKey: "VardiyaSaatBilgisiGetir",
        metin1: kriter,
      };
      await this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then((response) => {
          var cevap = JSON.parse(response.data.data.dataJson);

          this.zamanDilimiBaslangic = cevap[0].Column1;
          this.zamanDilimiBitis = cevap[0].Column2;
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
    onSelectionChanged(e) {
      if (this.selectedRows.length > 1) {
        e.component.deselectRows(e.selectedRowsData[0].ID);
      }
      e.selectedRowsData.forEach((s) => {
        if (e.selectedRowsData[0].BASID != s.BASID) {
          e.component.deselectRows(s.ID);
          notify("Vardiyalar Eşleşmedi", "error", 2000);
          return;
        }
      });
      this.selectedRows = e.selectedRowsData;
    },
    async onReorder(e) {
      if (e.toIndex == 1 && e.itemData.BASLANGICTARIH == "") {
        this.$vs.notify({
          title: "Hata",
          text: "Sonradan Eklenen Durum Başlangıç Olamaz !",
          color: "danger",
          position: "top-center",
        });
        return;
      }
      const visibleRows = e.component.getVisibleRows();
      const toIndex = this.detaySource.findIndex(
        (item) => item.ID === visibleRows[e.toIndex].data.ID
      );
      const fromIndex = this.detaySource.findIndex(
        (item) => item.ID === e.itemData.ID
      );
      const newTasks = [...this.detaySource];
      newTasks.splice(fromIndex, 1);
      newTasks.splice(toIndex, 0, e.itemData);
      this.detaySource = newTasks;
      this.groupSureHesapla(e.itemData.BASID);
    },
    async popupAc(data) {
      this.yeniSatirPopup = true;
      this.seciliGroup = data.data;
      this.yeniSatir.durusad = "";
      this.yeniSatir.duruskod = "";
      this.yeniSatir.fark = 0;
      this.yeniSatir.statu = "";
    },
    async sonUretimTarihiGetir() {
      var isEmri =
        (this.selectedRow && this.selectedRow.JOBNO) || this.selectedJobNo;
      if (!isEmri) {
        this.$vs.notify({
          title: "Uyarı",
          text: "İş Emri bilgisi bulunamadı...",
          color: "warning",
          position: "top-center",
        });
        return;
      }

      if (!this.detaySource || this.detaySource.length === 0) {
        this.$vs.notify({
          title: "Uyarı",
          text: "Güncellenecek satır bulunamadı...",
          color: "warning",
          position: "top-center",
        });
        return;
      }

      this.$vs.loading();
      this.kriterler1 = {
        metin1: isEmri,
        queryKey: "SonUretimTarihiGetir",
      };

      try {
        var response = await this.$http.post(
          "v1/Dynamic/GetQueryReplaceData",
          this.kriterler1
        );
        var satirlar = JSON.parse(response.data.data.dataJson);
        console.log("SonUretimTarihiGetir:", satirlar);

        if (!satirlar || satirlar.length === 0 || !satirlar[0].BitisTarihi) {
          this.$vs.notify({
            title: "Uyarı",
            text: "Son üretim tarihi bulunamadı...",
            color: "warning",
            position: "top-center",
          });
          return;
        }

        var bitisTarihi = moment(satirlar[0].BitisTarihi).format(
          "YYYY-MM-DD HH:mm:ss"
        );
        var newTasks = [...this.detaySource];
        var sonSatirIndex = newTasks.length - 1;
        var sonSatir = { ...newTasks[sonSatirIndex] };

        if (new Date(bitisTarihi) < new Date(sonSatir.BTARIH)) {
          this.$vs.notify({
            title: "Hata",
            text: "Bitiş Süresi Başlangıç Süresinden Önce Olamaz !",
            color: "danger",
            position: "top-center",
          });
          return;
        }

        var sure_farki =
          new Date(bitisTarihi).getTime() - new Date(sonSatir.BTARIH).getTime();
        sonSatir.BITTARIH = bitisTarihi;
        sonSatir.FARK = (sure_farki / 1000 / 60).toFixed(2);
        newTasks[sonSatirIndex] = sonSatir;
        this.detaySource = newTasks;

        this.$vs.notify({
          title: "Başarılı",
          text: "Son satır bitiş tarihi güncellendi...",
          color: "success",
          position: "top-center",
        });
      } catch (error) {
        this.$vs.notify({
          title: "Hata",
          text:
            (error &&
              error.response &&
              error.response.data &&
              error.response.data.Message) ||
            "Son üretim tarihi getirilemedi...",
          color: "danger",
          position: "top-center",
        });
      } finally {
        this.$vs.loading.close();
      }
    },
    async satirEkle() {
      var bosKontrol = this.seciliGroup.items.filter((q) => q.BITISTARIH == "");
      // Vardiya kontrolü
      if (bosKontrol.length > 0) {
        this.$vs.notify({
          title: "Hata",
          text: "Vardiya Henüz Aktif İş Emri Tamamlanmamış !",
          color: "red",
          position: "top-center",
        });
        return;
      }
      if (this.yeniSatir.statu == "D") {
        if (this.durus == "") {
          this.$vs.notify({
            title: "Hata",
            text: "Duruş Sebebi Boş Olamaz !",
            color: "red",
            position: "top-center",
          });
          return;
        }
        this.yeniSatir.durusad = this.durus.DURSEBEPAD;
        this.yeniSatir.duruskod = this.durus.DURSEBEPKOD;
      }
      if (this.yeniSatir.statu == "") {
        this.$vs.notify({
          title: "Hata",
          text: "Durum Sebebi Boş Olamaz !",
          color: "red",
          position: "top-center",
        });
        return;
      }
      if (this.yeniSatir.fark == "") {
        this.$vs.notify({
          title: "Hata",
          text: "Süre Boş Olamaz !",
          color: "red",
          position: "top-center",
        });
        return;
      }
      var d = new Date().getTime();
      var newGuid = "xxxxxxxx".replace(/[xy]/g, function (c) {
        var r = (d + Math.random() * 16) % 16 | 0;
        d = Math.floor(d / 16);
        return c === "x" ? r : (r & 0x3) | 0x8;
      });

      const reqItem = {
        BASID: this.seciliGroup.key,
        ID: newGuid,
        DURSEBEPAD: this.yeniSatir.durusad,
        DURSEBEPKOD: this.yeniSatir.duruskod,
        EVRAKNO: this.seciliGroup.items[0].EVRAKNO,
        FARK: this.yeniSatir.fark,
        FIRE_MIKTARI: 0,
        ISKARTA_MIKTARI: 0,
        JOBNO: this.seciliGroup.items[0].JOBNO,
        OPERATOR: this.seciliGroup.items[0].OPERATOR,
        STATU: this.yeniSatir.statu,
        SURE: 0,
        VARDIYA: this.seciliGroup.items[0].VARDIYA,
        VARDIYA_STATU: this.seciliGroup.items[0].VARDIYA_STATU,
        URETIM_MIKTARI: 0,
        BASLANGICTARIH: "",
        BITISTARIH: "",
        KONTROL: "NEW",
        OPERASYON: this.operasyonKodu,
        TEZGAH: this.seciliGroup.items[0].TEZGAH,
      };
      this.detaySource.push(reqItem);
      this.groupSureHesapla(this.seciliGroup.key);
      this.yeniSatirPopup = false;
    },
    sureGuncelleniyor(e) {
      this.sonDuzenlenenAlanlar = Object.keys(e.newData || {});
    },
    async sureDegisti(e) {
      var satir = e.data;
      var duzenlenen = this.sonDuzenlenenAlanlar || [];
      this.sonDuzenlenenAlanlar = [];

      // Süre (dk) kolonuna yazıldıysa bitiş tarihlerini buna göre yeniden hesapla
      if (duzenlenen.includes("FARK")) {
        var fark = Number(satir.FARK);
        if (isNaN(fark) || fark < 0) {
          this.$vs.notify({
            title: "Hata",
            text: "Süre negatif veya geçersiz olamaz !",
            color: "danger",
            position: "top-center",
          });
          return;
        }
        satir.FARK = fark.toFixed(2);
        e.data = satir;
        this.groupSureHesapla(satir.BASID);
        return;
      }

      var sure_farki = 0;
      var firstTime = 0;
      sure_farki = new Date(satir.BITTARIH) - new Date(satir.BTARIH);

      // Süreyi küçük girmeye çalışırsa
      if (sure_farki < 0) {
        sure_farki = Math.floor(60000 * Number(satir.FARK).toFixed(2));
        firstTime = new Date(
          new Date(satir.BASLANGICTARIH).getTime() + sure_farki
        );
        satir.BITTARIH = firstTime;

        this.$vs.notify({
          title: "Hata",
          text: "Bitiş Süresi Başlangıç Süresinden Önce Olamaz !",
          color: "danger",
          position: "top-center",
        });
        return;
      }
      satir.FARK = sure_farki / 1000 / 60;
      satir.FARK = satir.FARK.toFixed(2);
      e.data = satir;
      this.groupSureHesapla(satir.BASID);
    },
    async groupKaydet(items) {
      var satirlar = items.items;
      satirlar.forEach((s) => {
        if (s.KONTROL == "NEW") {
          var request = {
            queryKey: "OperasyonSureTakipYeniSatir",
            args: [
              {
                key: "@EVRAKNO",
                value: s.EVRAKNO,
              },
              {
                key: "@JOBNO",
                value: s.JOBNO,
              },
              {
                key: "@URETIM_MIKTARI",
                value: s.URETIM_MIKTARI.toString(),
              },
              {
                key: "@ISKARTA_MIKTARI",
                value: s.ISKARTA_MIKTARI.toString(),
              },
              {
                key: "@FIRE_MIKTARI",
                value: s.FIRE_MIKTARI.toString(),
              },
              {
                key: "@VARDIYA_STATU",
                value: s.VARDIYA_STATU,
              },
              {
                key: "@BASLANGICTARIH",
                value: moment(s.BTARIH).format("YYYY/MM/DD HH:mm:ss"),
              },
              {
                key: "@BITISTARIH",
                value: moment(s.BITTARIH).format("YYYY/MM/DD HH:mm:ss"),
              },
              {
                key: "@STATU",
                value: s.STATU,
              },
              {
                key: "@VARDIYA",
                value: s.VARDIYA,
              },
              {
                key: "@OPERATOR",
                value: s.OPERATOR,
              },
              {
                key: "@DURSEBEPAD",
                value: s.DURSEBEPAD,
              },
              {
                key: "@DURSEBEPKOD",
                value: s.DURSEBEPKOD,
              },
              {
                key: "@SURE",
                value: s.FARK.toString(),
              },
              {
                key: "@TEZGAH",
                value: s.TEZGAH,
              },
              {
                key: "@OPERASYON",
                value: s.OPERASYON,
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
                s.ID = cevap[0].ID;
                s.BASLANGICTARIH = moment(s.BTARIH).format(
                  "YYYY/MM/DD HH:mm:ss"
                );
                s.BITISTARIH = moment(s.BITTARIH).format("YYYY/MM/DD HH:mm:ss");
                s.KONTROL = "";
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
          var request = {
            queryKey: "OperasyonSureTakipSatirGuncelle",
            args: [
              {
                key: "@ID",
                value: s.ID.toString(),
              },
              {
                key: "@BASLANGICTARIH",
                value: moment(s.BTARIH).format("YYYY/MM/DD HH:mm:ss"),
              },
              {
                key: "@BITISTARIH",
                value: moment(s.BITTARIH).format("YYYY/MM/DD HH:mm:ss"),
              },
              {
                key: "@SURE",
                value: s.FARK.toString(),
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
      });
    },
    async satirSil() {
      if (this.deletedRow.URETIM_MIKTARI > 0) {
        this.$vs.notify({
          title: "Hata",
          text: "Üretim Miktarı Mevcut Silme Yapılamaz !",
          color: "red",
          position: "top-center",
        });
        this.deletePopup = false;
        return;
      }
      if (this.deletedRow.FIRE_MIKTARI > 0) {
        this.$vs.notify({
          title: "Hata",
          text: "Fire Miktarı Mevcut Silme Yapılamaz !",
          color: "red",
          position: "top-center",
        });
        this.deletePopup = false;
        return;
      }
      if (this.deletedRow.ISKARTA_MIKTARI > 0) {
        this.$vs.notify({
          title: "Hata",
          text: "Iskarta Miktarı Mevcut Silme Yapılamaz !",
          color: "red",
          position: "top-center",
        });
        this.deletePopup = false;
        return;
      }
      const newTasks = [...this.detaySource];
      const req = [];
      newTasks.forEach((or) => {
        if (or.ID != this.deletedRow.ID) {
          req.push(or);
        }
      });
      this.detaySource = req;
      this.deletePopup = false;
      await this.groupSureHesapla(this.deletedRow.BASID);
      await this.silKaydet(this.deletedRow);
      await this.tablodanSil(this.deletedRow);
    },
    //Silmeden önce kaydet alanı
    async silKaydet(deletedRow) {
      var silinecekSatir = deletedRow;
      const req = [];
      this.detaySource.forEach((s) => {
        if (s.BASID == silinecekSatir.BASID) {
          if (s.ID != silinecekSatir.ID) {
            req.push(s);
          }
        }
      });
      req.forEach((s) => {
        if (s.KONTROL == "NEW") {
          var request = {
            queryKey: "OperasyonSureTakipYeniSatir",
            args: [
              {
                key: "@EVRAKNO",
                value: s.EVRAKNO,
              },
              {
                key: "@JOBNO",
                value: s.JOBNO,
              },
              {
                key: "@URETIM_MIKTARI",
                value: s.URETIM_MIKTARI.toString(),
              },
              {
                key: "@ISKARTA_MIKTARI",
                value: s.ISKARTA_MIKTARI.toString(),
              },
              {
                key: "@FIRE_MIKTARI",
                value: s.FIRE_MIKTARI.toString(),
              },
              {
                key: "@VARDIYA_STATU",
                value: s.VARDIYA_STATU,
              },
              {
                key: "@BASLANGICTARIH",
                value: moment(s.BTARIH).format("YYYY/MM/DD HH:mm:ss"),
              },
              {
                key: "@BITISTARIH",
                value: moment(s.BITTARIH).format("YYYY/MM/DD HH:mm:ss"),
              },
              {
                key: "@STATU",
                value: s.STATU,
              },
              {
                key: "@VARDIYA",
                value: s.VARDIYA,
              },
              {
                key: "@OPERATOR",
                value: s.OPERATOR,
              },
              {
                key: "@DURSEBEPAD",
                value: s.DURSEBEPAD,
              },
              {
                key: "@DURSEBEPKOD",
                value: s.DURSEBEPKOD,
              },
              {
                key: "@SURE",
                value: s.FARK.toString(),
              },
            ],
          };
          this.$http
            .post("v1/Dynamic/GetAllWithParams", request)
            .then(async (response) => {
              this.$vs.loading.close();

              if (response.status == 200) {
                var cevap = JSON.parse(response.data.data.dataJson);
                s.ID = cevap[0].ID;
                s.KONTROL = "";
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
          var request = {
            queryKey: "OperasyonSureTakipSatirGuncelle",
            args: [
              {
                key: "@ID",
                value: s.ID.toString(),
              },
              {
                key: "@BASLANGICTARIH",
                value: moment(s.BTARIH).format("YYYY/MM/DD HH:mm:ss"),
              },
              {
                key: "@BITISTARIH",
                value: moment(s.BITTARIH).format("YYYY/MM/DD HH:mm:ss"),
              },
              {
                key: "@SURE",
                value: s.FARK.toString(),
              },
            ],
          };
          this.$http
            .post("v1/Dynamic/GetAllWithParams", request)
            .then(async (response) => {
              this.$vs.loading.close();

              if (response.status == 200) {
                var cevap = JSON.parse(response.data.data.dataJson);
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
      });
    },
    async tablodanSil(deletedRow) {
      if (deletedRow.KONTROL == "") {
        this.kriterler1 = {
          metin1: deletedRow.ID.toString(),
          queryKey: "OperasyonSureTakipSatirSil",
        };
        await this.$http
          .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
          .then(async (response) => {
            this.$vs.loading.close();
            if (response.status == 200) {
              this.$vs.notify({
                title: "Başarılı",
                text: "İşlem Başarılıdır.",
                color: "success",
                position: "top-center",
              });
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
    // Bu alan yeniden hesaplama alanı
    async groupSureHesapla(groupId) {
      var firstTime = 0;
      var sure_farki = 0;
      var groupType = 0;
      const newTasks = [...this.detaySource];
      newTasks.forEach((or) => {
        if (or.BASID == groupId) {
          sure_farki = Math.floor(60000 * Number(or.FARK).toFixed(2));
          // Başlangıç ve bitiş tarihlerine yazıyorum..
          if (groupType == 0) {
            firstTime = new Date(
              new Date(or.BASLANGICTARIH).getTime() + sure_farki
            );
            or.BTARIH = or.BASLANGICTARIH;
            or.BITTARIH = moment(new Date(firstTime)).format(
              "YYYY-MM-DD HH:mm:ss"
            );
          } else {
            or.BTARIH = moment(new Date(firstTime)).format(
              "YYYY-MM-DD HH:mm:ss"
            );
            firstTime = new Date(firstTime).getTime() + sure_farki;
            or.BITTARIH = moment(new Date(firstTime)).format(
              "YYYY-MM-DD HH:mm:ss"
            );
          }
          //görmek için
          groupType = groupType + 1;
        }
      });
      this.detaySource = newTasks;
    },
    async durumDegis() {
      if (this.yeniSatir.statu != "D") {
        this.yeniSatir.durusad = "";
        this.yeniSatir.duruskod = "";
        this.durus = [];
      }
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
    },
    //Vardyia Aktarım kullanılmıyor doğrudan aktarıma çevrildi...
    async vardiyaAktar(data) {
      this.aktarimItems = data.items;
      var aktarKontrol = this.aktarimItems.filter((q) => q.KONTROL == "NEW");
      if (aktarKontrol.length > 0) {
        this.$vs.notify({
          title: "Hata",
          text: "Önce Kaydetmeniz Gerekiyor. Yeni Satır Mevcut.",
          color: "red",
          position: "top-center",
        });
        this.aktarPopup = false;
        return;
      }
      const tarihAl = this.aktarimItems[0].BTARIH.slice(0, 10);
      var sonSatir = this.aktarimItems.length - 1;
      var baslangicSureFark =
        new Date(this.aktarimItems[0].BTARIH) -
        new Date(tarihAl + " " + this.zamanDilimiBaslangic);

      var bitisSureFark =
        new Date(tarihAl + " " + this.zamanDilimiBitis) -
        new Date(this.aktarimItems[sonSatir].BITTARIH);

      if (baslangicSureFark < 0) {
        this.$vs.notify({
          title: "Hata",
          text: "Başlangıç Süresi Vardiya Başlangıcından Önce Olamaz !",
          color: "red",
          position: "top-center",
        });
        return;
      }
      if (bitisSureFark < 0) {
        this.$vs.notify({
          title: "Hata",
          text: "Bitiş Süresi Vardiya Bitişinden Sonra Olamaz !",
          color: "red",
          position: "top-center",
        });
        return;
      }

      var sureKontrol = this.aktarimItems.filter((q) => q.BITISTARIH == "");
      if (sureKontrol.length > 0) {
        this.$vs.notify({
          title: "Hata",
          text: "Vardiya Sonlandırılmamış Aktarım Yapılamaz !",
          color: "red",
          position: "top-center",
        });
        this.aktarPopup = false;
        return;
      }
      this.aktarPopup = true;
    },
    async aktarSend() {
      this.aktarimItems.forEach((s) => {
        var request = {
          queryKey: "OperasyonSureTakipAktarim",
          args: [
            {
              key: "@OperasyonId",
              value: s.ID.toString(),
            },
            {
              key: "@OperasyonStatu",
              value: "1",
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
              const req = [];
              const newTasks = [...this.detaySource];
              newTasks.forEach((q) => {
                if (q.ID != s.ID) {
                  req.push(q);
                }
              });
              this.detaySource = req;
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
      });
      this.aktarPopup = false;
    },
    // başlangıç zamanı değiştirme
    async baslangicZamaniDegis(data) {
      this.baslangicZamani.ID = data.items[0].ID;
      this.baslangicZamani.BASID = data.items[0].BASID;
      this.baslangicZamani.TARIH = new Date(data.items[0].BASLANGICTARIH);
      this.tarihPopup = true;
    },
    async baslangicDegis() {
      this.tarihPopup = false;
      this.baslangicZamani.TARIH = moment(this.baslangicZamani.TARIH).format(
        "YYYY/MM/DD HH:mm:ss"
      );
      var i = 0;
      this.detaySource.forEach((s) => {
        if (s.BASID == this.baslangicZamani.BASID) {
          if (s.ID == this.baslangicZamani.ID) {
            if (i == 0) {
              s.BASLANGICTARIH = this.baslangicZamani.TARIH;
              i = i + 1;
            }
          }
        }
      });

      var firstTime = 0;
      var sure_farki = 0;
      var groupType = 0;
      const newTasks = [...this.detaySource];
      newTasks.forEach((or) => {
        if (or.BASID == this.baslangicZamani.BASID) {
          sure_farki = Math.floor(60000 * Number(or.FARK).toFixed(2));
          // Başlangıç ve bitiş tarihlerine yazıyorum..
          if (groupType == 0) {
            firstTime = new Date(
              new Date(or.BASLANGICTARIH).getTime() + sure_farki
            );
            or.BTARIH = or.BASLANGICTARIH;
            or.BITTARIH = moment(new Date(firstTime)).format(
              "YYYY-MM-DD HH:mm:ss"
            );
          } else {
            or.BTARIH = moment(new Date(firstTime)).format(
              "YYYY-MM-DD HH:mm:ss"
            );
            firstTime = new Date(firstTime).getTime() + sure_farki;
            or.BITTARIH = moment(new Date(firstTime)).format(
              "YYYY-MM-DD HH:mm:ss"
            );
          }
          //görmek için
          groupType = groupType + 1;
        }
      });
      this.detaySource = newTasks;
    },
    closePopup() {
      this.deletePopup = false;
      this.aktarPopup = false;
      this.tarihPopup = false;
    },
    async logoAktarimYetkisi() {
      var userData = JSON.parse(localStorage.getItem("UserData"));
      var customerIdCode = userData.companies[0].customerId;
      this.$http
        .get("v1/User/GetComponentSettings?Id=" + customerIdCode)
        .then((cevapYetkisi) => {
          var yetkiKontrol = cevapYetkisi.data.data;

          yetkiKontrol.forEach((or) => {
            if (or.key == "LogoAktarimButonYetkisi") {
              if (or.value.includes(userData.email)) {
                this.aktarimyetkiBilgisi = "var";
              }
              if (or.value == userData.email) {
                this.aktarimyetkiBilgisi = "var";
              }
            }
          });
        });

      return;
    },
  },
};
</script>
<style scoped>
.table-wrapper {
  max-height: 400px;
  overflow-y: auto;
}
</style>
