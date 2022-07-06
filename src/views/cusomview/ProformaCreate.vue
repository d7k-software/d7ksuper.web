<template>
  <div>
    <div class="vx-row">
      <div class="vx-col w-full lg:w-3/12">
        <div class="vx-col w-full" style="margin-left: 3%">
          <span>Evrak No</span>
        </div>
        <vs-input
          disabled
          class="w-full"
          style="width: 100% !important; margin-left: 3%"
          placeholder="Evrak No"
          v-model="SipNo"
        />
      </div>
      <div class="vx-col lg:w-5/12">
        <div class="vx-col w-full">
          <span>Müşteri Seçiniz</span>
        </div>
        <v-select
          label="AD"
          :disabled="this.vSelectStatus"
          @input="musteriSecimCikis"
          :filterable="false"
          :options="musteriler"
          v-model="secilenMusteri"
          style="width: 100% !important"
          :getOptionLabel="(musteriler) => musteriler.AD"
          @search="musterionSearch"
        >
          <template slot="no-options"> Müşteri ara.. </template>
          <template slot="option" slot-scope="option">
            <div class="d-center">
              {{ option["AD"] }}
            </div>
          </template>
          <template slot="selected-option" slot-scope="option">
            <div class="selected d-center">
              {{ option["AD"] }}
            </div>
          </template>
        </v-select>
      </div>
      <div class="vx-col lg:w-2/12">
        <div class="vx-col w-full">
          <span>Kanal Seçiniz</span>
        </div>
        <vs-select
          placeholder="Kanal Seçiniz"
          :options="KanallariGetir"
          autocomplete
          class="selectExample"
          label=""
          v-model="kanalSecim"
          width="100%"
        >
          <vs-select-item
            :key="index"
            :value="item.KOD"
            :text="item.AD"
            v-for="(item, index) in KanallariGetir"
          />
        </vs-select>
      </div>

      <div class="vx-col lg:w-2/12">
        <vs-button
          style="float: right !important; margin-top: 6% !important"
          color="success"
          class="lg:w-full"
          @click="yeniSiparis"
          >Yeni Satış</vs-button
        >
      </div>
    </div>
    <div class="vx-row" style="margin-top: 10px">
      <div class="vx-col w-full lg:w-2/12">
        <div class="vx-col w-full" style="margin-left: 5%">
          <span>Vade</span>
        </div>
        <vs-input
          disabled
          class="w-full"
          style="width: 100% !important; margin-left: 4%"
          placeholder="Vade"
          v-model="vadeSecim"
        />
        <!-- <vs-select
          :disabled="this.vadeKilit"
          style="margin-left: 5%"
          placeholder="Vade Seçiniz"
          :options="vadeler"
          autocomplete
          class="selectExample"
          label=""
          v-model="vadeSecim"
          width="100%"
        >
          <vs-select-item
            :key="index"
            :value="item.KOD"
            :text="item.AD"
            v-for="(item, index) in vadeler"
          />
        </vs-select> -->
      </div>
      <div class="vx-col w-full lg:w-2/12">
        <div class="vx-col w-full">
          <span>Ülke Seçiniz</span>
        </div>
        <vs-select
          placeholder="Ülke Seçiniz"
          :options="ulkeler"
          autocomplete
          class="selectExample"
          label=""
          v-model="ulkeSecim"
          width="100%"
        >
          <vs-select-item
            :key="index"
            :value="item.KOD"
            :text="item.AD"
            v-for="(item, index) in ulkeler"
          />
        </vs-select>
      </div>
      <div class="vx-col w-full lg:w-2/12">
        <div class="vx-col w-full">
          <span>Yükleme Şekli Seçiniz</span>
        </div>
        <vs-select
          placeholder="Yükleme Şekli Seçiniz"
          :options="yuklemesekilleri"
          autocomplete
          class="selectExample"
          label=""
          v-model="YuklemeSekli"
          width="100%"
        >
          <vs-select-item
            :key="index"
            :value="item.KOD"
            :text="item.AD"
            v-for="(item, index) in yuklemesekilleri"
          />
        </vs-select>
      </div>
      <div class="vx-col w-full lg:w-2/12">
        <div class="vx-col w-full">
          <span>Freight</span>
        </div>
        <vs-input
          class="w-full"
          type="number"
          style="width: 100% !important"
          v-model="navlun"
          @change="calcTottal"
        />
      </div>
      <div class="vx-col w-full lg:w-2/12">
        <div class="vx-col w-full">
          <span>Oluşturma Tarihi</span>
        </div>
        <div class="vx-col w-full" style="margin-top: 1%">
          <datepicker
            v-model="olusturmaTarihi"
            disabled
            style="width: 100% !important"
          ></datepicker>
        </div>
      </div>
      <div class="vx-col w-full lg:w-2/12">
        <div class="vx-col w-full">
          <span>Teslim Tarihi</span>
        </div>
        <div class="vx-col w-full" style="margin-top: 1%">
          <datepicker
            v-model="teslimTarihi"
            :disabled-date="disabledStartDate"
            style="width: 100% !important"
          ></datepicker>
        </div>
      </div>

      <!-- <vs-button @click="testbut" color="#28C76F">test</vs-button> -->
    </div>
    <div class="vx-row">
      <div class="vx-col w-full lg:w-full">
        <vx-card class="mt-base">
          <div class="vx-row w-full">
            <div class="vx-col w-full" style="margin-bottom: 25px">
              <div class="w-full">
                <span>Stok Kodu / Stok Adı ile Arama </span>
              </div>
              <div class="vx-col w-full">
                <v-select
                  label="AD"
                  @input="kodAdSourceCikis"
                  :filterable="false"
                  :options="options"
                  :getOptionLabel="(options) => options.AD"
                  @search="onSearch"
                  v-model="kriterler.kodAdSource"
                  style="width: 100%; height: 30px"
                >
                  <template slot="no-options"> Ürün ara.. </template>
                  <template slot="option" slot-scope="option">
                    <div
                      class="vx-row"
                      style="
                        height: 44px !important;
                        border: 1px solid grey;
                        border-radius: 5px;
                      "
                    >
                      <div class="vx-col">
                        <img
                          :src="option['PICTURE']"
                          style="width: 40px !important"
                        />
                      </div>

                      <div
                        class="vx-col"
                        style="margin-top: 1%; width: 650px !important"
                      >
                        {{ option["AD"] }}
                      </div>

                      <div
                        class="vx-col"
                        :style="`float: right !important;
                          margin-top: 1% ;
                          width: 120px !important;
                          border-radius: 25px;
                          text-align: center;
                          height: 20px !important; background-color: ${getAktifFiyatRenk(
                            option.B_OR_FIYAT_11
                          )}`"
                      >
                        {{ getAktifFiyat(option["B_OR_FIYAT_11"]) }}
                      </div>
                      <div
                        class="vx-col"
                        :style="`float: right !important; margin-top: 1%;width: 150px !important;display: ${getAktifFiyatGorun(
                          option.B_OR_FIYAT_11
                        )}`"
                      >
                        <b>
                          {{
                            option["B_OR_FIYAT_1"] + " " + option["PRICEUNIT"]
                          }}</b
                        >
                      </div>
                    </div>
                  </template>
                </v-select>
              </div>
            </div>
          </div>

          <div class="vx-row w-full" style="margin: 0">
            <div class="vx-row w-full" style="width: 100%; margin: 0px">
              <DxDataGrid
                id="gridContainer"
                :data-source="dataSource"
                :show-borders="true"
                :remote-operations="false"
                :column-min-width="50"
                @row-updated="calcTottal"
                @row-removed="calcTottal"
                :selected-row-keys="selectedItemKeys"
                @selection-changed="selectionChanged"
                :show-row-lines="true"
                :word-wrap-enabled="true"
              >
                <!-- <DxSummary>
                  column-resizing-mode="widget"
                <DxTotalItem column="TUTAR" summary-type="sum" />
              </DxSummary> -->
                <DxEditing
                  :allow-updating="true"
                  :allow-adding="false"
                  mode="cell"
                  :allow-deleting="true"
                  :use-icons="true"
                />
                <DxMasterDetail :enabled="true" template="detailTemplate" />
                <DxPaging :enabled="false" />
                <DxColumn data-field="ID" caption="ID" :visible="false" />
                <DxColumn
                  data-field="PICTURE"
                  caption="Resim"
                  :allow-editing="false"
                  :width="90"
                  cell-template="picture-template"
                />
                <DxColumn
                  :width="150"
                  data-field="KOD"
                  caption="Product Code"
                  :allow-editing="false"
                />
                <DxColumn
                  data-field="AD"
                  caption="Brand Name"
                  :allow-editing="false"
                />

                <DxColumn caption="Quantity" alignment="center">
                  <DxColumn
                    :width="80"
                    data-field="MIKTAR"
                    caption="Cartons"
                    alignment="center"
                    format="#,##0.###"
                    dataType="number"
                  >
                  </DxColumn>

                  <DxColumn
                    :width="90"
                    format="#,##0"
                    alignment="center"
                    dataType="number"
                    data-field="ADET_TOPLAM"
                    caption="PCS"
                    :allow-editing="false"
                    :calculate-cell-value="calcRowadetToplam"
                  />
                </DxColumn>

                <DxColumn
                  :width="90"
                  data-field="B_OR_FIYAT_1"
                  format="#,##0.00"
                  alignment="center"
                  dataType="number"
                  :allow-editing="false"
                  caption="(Price/ Carton)"
                />
                <DxColumn
                  :width="80"
                  data-field="TUTAR"
                  format="#,##0.00"
                  alignment="right"
                  dataType="number"
                  caption="Total"
                  :allow-editing="false"
                  :calculate-cell-value="calcRowPrice"
                />
                <DxColumn
                  :width="80"
                  data-field="KUR"
                  format="#,##0.00"
                  alignment="right"
                  dataType="number"
                  caption="Kur"
                  :visible="false"
                />
                <!-- <DxColumn
                  :width="90"
                  data-field="PRICEUNIT"
                  alignment="center"
                  dataType="string"
                  caption="Para Birimi"
                  :allow-editing="false"
                /> -->

                <DxColumn
                  :width="70"
                  alignment="center"
                  data-field="PRICEUNIT"
                  caption="Price Unit"
                  :allow-editing="false"
                >
                  <DxLookup
                    :data-source="parabirimleri"
                    display-expr="KOD"
                    value-expr="KOD"
                  />
                </DxColumn>

                <DxColumn
                  data-field="PRICEUNIT2"
                  caption="PRICEUNIT2"
                  :visible="false"
                >
                </DxColumn>

                <DxColumn
                  :width="90"
                  data-field="TL_TUTAR"
                  format="#,##0.00"
                  alignment="right"
                  dataType="number"
                  caption="TL Tutar"
                  :allow-editing="false"
                  :calculate-cell-value="tlTutarHesapla"
                  :visible="false"
                />
                <DxColumn
                  :width="80"
                  data-field="ISKONTO"
                  format="#,##0.00"
                  alignment="right"
                  dataType="number"
                  caption="İskonto"
                  :visible="false"
                />
                <DxColumn
                  :width="90"
                  data-field="NET_TUTAR"
                  format="#,##0.00"
                  alignment="right"
                  dataType="number"
                  caption="Net Tutar"
                  :allow-editing="false"
                  :visible="false"
                  :calculate-cell-value="calcRowNetPrice"
                />
                <template #picture-template="{ data }">
                  <div>
                    <img :src="data.value" style="width: 100% !important" />
                  </div>
                </template>

                <DxColumn
                  data-field="ADRES1"
                  caption="ADRES1"
                  :allow-editing="true"
                  :visible="false"
                />
                <DxColumn
                  data-field="ADRES2"
                  caption="ADRES2"
                  :allow-editing="true"
                  :visible="false"
                />
                <DxColumn
                  data-field="KANAL"
                  caption="KANAL"
                  :allow-editing="true"
                  :visible="false"
                />
                <DxColumn
                  data-field="DEPO"
                  caption="DEPO"
                  :allow-editing="true"
                  :visible="false"
                />
                <DxColumn
                  data-field="TARIH"
                  caption="TARIH"
                  :allow-editing="true"
                  :visible="false"
                />
                <DxColumn
                  data-field="ODEMESEKLI"
                  caption="ODEMESEKLI"
                  :allow-editing="true"
                  :visible="false"
                />

                <DxColumn
                  data-field="VADE"
                  caption="VADE"
                  :allow-editing="true"
                  :visible="false"
                />
                <DxColumn
                  data-field="ULKE"
                  caption="ULKE"
                  :allow-editing="true"
                  :visible="false"
                />
                <DxColumn
                  format="#,##0.00"
                  alignment="right"
                  dataType="number"
                  data-field="NET"
                  caption="NET"
                  :allow-editing="true"
                  :visible="false"
                />
                <DxColumn
                  format="#,##0.00"
                  alignment="right"
                  dataType="number"
                  data-field="BRUT"
                  caption="BRUT"
                  :allow-editing="true"
                  :visible="false"
                />
                <DxColumn
                  format="#,##0.00"
                  alignment="right"
                  dataType="number"
                  data-field="M3"
                  caption="M3"
                  :allow-editing="true"
                  :visible="false"
                />

                <DxColumn caption="Weight" alignment="center">
                  <DxColumn
                    :width="90"
                    format="#,##0.00"
                    alignment="center"
                    dataType="number"
                    data-field="NET_TOPLAM"
                    caption="Net (kg)"
                    :allow-editing="false"
                    :calculate-cell-value="calcRowNet"
                  />
                  <DxColumn
                    :width="90"
                    format="#,##0.00"
                    alignment="center"
                    dataType="number"
                    data-field="BRUT_TOPLAM"
                    caption="Gross (kg)"
                    :allow-editing="false"
                    :calculate-cell-value="calcRowBrut"
                  />
                </DxColumn>

                <DxColumn caption="CBM" alignment="center">
                  <DxColumn
                    :width="70"
                    format="#,##0.000"
                    alignment="center"
                    dataType="number"
                    data-field="M3_TOPLAM"
                    caption="M3"
                    :allow-editing="false"
                    :calculate-cell-value="calcRowM3"
                  />
                </DxColumn>

                <DxColumn
                  format="#,##0.00"
                  alignment="right"
                  dataType="number"
                  data-field="ADET_MIKTAR"
                  caption="ADET_MIKTAR"
                  :allow-editing="true"
                  :visible="false"
                />

                <DxColumn
                  data-field="INGACIKLAMA"
                  caption="INGACIKLAMA"
                  :allow-editing="false"
                  :visible="false"
                />

                <DxColumn
                  data-field="REFTEXT01"
                  caption="REFTEXT01"
                  :allow-editing="true"
                  :visible="false"
                />
                <DxColumn
                  data-field="REFTEXT02"
                  caption="REFTEXT02"
                  :allow-editing="true"
                  :visible="false"
                />
                <DxColumn
                  data-field="REFTEXT03"
                  caption="REFTEXT03"
                  :allow-editing="true"
                  :visible="false"
                />
                <DxColumn
                  data-field="REFTEXT04"
                  caption="REFTEXT04"
                  :allow-editing="true"
                  :visible="false"
                />
                <DxColumn
                  data-field="REFTEXT05"
                  caption="REFTEXT05"
                  :allow-editing="true"
                  :visible="false"
                />
                <DxColumn
                  data-field="REFTEXT06"
                  caption="REFTEXT06"
                  :allow-editing="true"
                  :visible="false"
                />
                <DxColumn
                  data-field="REFTEXT07"
                  caption="REFTEXT07"
                  :allow-editing="true"
                  :visible="false"
                />
                <DxColumn
                  data-field="REFTEXT08"
                  caption="REFTEXT08"
                  :allow-editing="true"
                  :visible="false"
                />
                <DxColumn
                  data-field="REFTEXT09"
                  caption="REFTEXT09"
                  :allow-editing="true"
                  :visible="false"
                />
                <DxColumn
                  data-field="REFTEXT10"
                  caption="REFTEXT10"
                  :allow-editing="true"
                  :visible="false"
                />

                <DxColumn
                  data-field="REFNUM01"
                  caption="REFNUM01"
                  :allow-editing="true"
                  :visible="false"
                />
                <DxColumn
                  data-field="REFNUM02"
                  caption="REFNUM02"
                  :allow-editing="true"
                  :visible="false"
                />
                <DxColumn
                  data-field="REFNUM03"
                  caption="REFNUM03"
                  :allow-editing="true"
                  :visible="false"
                />
                <DxColumn
                  data-field="REFNUM04"
                  caption="REFNUM04"
                  :allow-editing="true"
                  :visible="false"
                />
                <DxColumn
                  data-field="REFNUM05"
                  caption="REFNUM05"
                  :allow-editing="true"
                  :visible="false"
                />
                <DxColumn
                  data-field="REFNUM06"
                  caption="REFNUM06"
                  :allow-editing="true"
                  :visible="false"
                />
                <DxColumn
                  data-field="REFNUM07"
                  caption="REFNUM07"
                  :allow-editing="true"
                  :visible="false"
                />
                <DxColumn
                  data-field="REFNUM08"
                  caption="REFNUM08"
                  :allow-editing="true"
                  :visible="false"
                />
                <DxColumn
                  data-field="REFNUM09"
                  caption="REFNUM09"
                  :allow-editing="true"
                  :visible="false"
                />
                <DxColumn
                  data-field="REFNUM10"
                  caption="REFNUM10"
                  :allow-editing="true"
                  :visible="false"
                />

                <template #detailTemplate="{ data }">
                  <urun-detail-view>
                    <div class="vx-row">
                      <div
                        class="vx-col w-full lg:w-3/12"
                        style="background-color: #f5deb3"
                      >
                        <div class="vx-row">
                          <div
                            class="vx-col w-full"
                            style="
                              text-align: center;
                              margin-bottom: 4% !important;
                              margin-top: 2% !important;
                            "
                          >
                            <h4>Yükleme Şekli</h4>
                          </div>
                        </div>
                        <div class="vx-row">
                          <div
                            class="vx-col w-full lg:w-6/12"
                            style="margin-bottom: 5% !important"
                          >
                            <div
                              class="vx-col w-full"
                              style="text-align: center"
                            >
                              <h5>PALLET (80x120)</h5>
                            </div>
                            <div
                              class="vx-col w-full"
                              style="text-align: center"
                            >
                              <h6>{{ data.palet80 }} palet80</h6>
                            </div>
                          </div>
                          <div class="vx-col w-full lg:w-6/12">
                            <div
                              class="vx-col w-full"
                              style="text-align: center"
                            >
                              <h5>PALLET (100x120)</h5>
                            </div>
                            <div
                              class="vx-col w-full"
                              style="text-align: center"
                            >
                              <h6>{{ data.palet100 }} palet100</h6>
                            </div>
                          </div>
                        </div>
                      </div>

                      <div
                        class="vx-col w-full lg:w-2/12"
                        style="background-color: #f5deb3"
                      >
                        <div
                          class="vx-col w-full"
                          style="
                            margin-bottom: 4% !important;
                            margin-top: 4% !important;
                          "
                        >
                          <h4>GTIP No</h4>
                        </div>
                        <vs-input
                          disabled
                          class="w-full"
                          style="width: 100% !important; padding-bottom: 5px"
                          v-model="gtipNo"
                        />
                      </div>

                      <div
                        class="vx-col w-full lg:w-2/12"
                        style="background-color: #f5deb3"
                      >
                        <div
                          class="vx-col w-full"
                          style="
                            margin-bottom: 4% !important;
                            margin-top: 4% !important;
                          "
                        >
                          <h4>Raf Ömrü Seçiniz</h4>
                        </div>
                        <div class="vx-col w-full">
                          <vs-input
                            disabled
                            class="w-full"
                            style="width: 100% !important; padding-bottom: 5px"
                            v-model="gtipNo"
                          />
                          <vs-select
                            :options="rafOmurleri"
                            autocomplete
                            class="selectExample"
                            label=""
                            v-model="rafOmurSecim"
                            width="100%"
                            style="margin-bottom: 8% !important"
                          >
                            <vs-select-item
                              :key="index"
                              :value="item.RAF"
                              :text="item.RAF"
                              v-for="(item, index) in rafOmurleri"
                            />
                          </vs-select>
                        </div>
                      </div>

                      <div
                        class="vx-col w-full lg:w-2/12"
                        style="background-color: #f5deb3"
                      >
                        <div
                          class="vx-col w-full"
                          style="
                            margin-bottom: 4% !important;
                            margin-top: 4% !important;
                          "
                        >
                          <h4>Varyant Seçim</h4>
                        </div>
                        <div class="vx-col w-full">
                          <vs-select
                            :options="rafOmurleri"
                            autocomplete
                            class="selectExample"
                            label=""
                            v-model="rafOmurSecim"
                            width="100%"
                          >
                            <vs-select-item
                              :key="index"
                              :value="item.RAF"
                              :text="item.RAF"
                              v-for="(item, index) in rafOmurleri"
                            />
                          </vs-select>
                        </div>
                      </div>
                    </div>
                  </urun-detail-view>
                </template>
              </DxDataGrid>
            </div>
          </div>
        </vx-card>
      </div>
    </div>

    <div class="vx-row">
      <div class="vx-col w-full lg:w-4/12">
        <vx-card class="mt-base">
          <h4 class="font-semibold mb-3">Packing Total</h4>
          <vs-divider />
          <div class="flex justify-between mb-2">
            <h4 class="font-medium text-grey">Total Pcs</h4>
            <h4 class="font-medium text-black">
              {{ toplamVeriler.adetstr }}
            </h4>
          </div>
          <div class="flex justify-between mb-2">
            <h4 class="font-medium text-grey">Total Gross (kg)</h4>
            <h4 class="font-medium text-black">
              {{ toplamVeriler.brutstr }}
            </h4>
          </div>
          <div class="flex justify-between mb-2">
            <h4 class="font-medium text-grey">Total Net (kg)</h4>
            <h4 class="font-medium text-black">
              {{ toplamVeriler.netstr }}
            </h4>
          </div>

          <div class="flex justify-between mb-2">
            <h4 class="font-medium text-grey">Total M3</h4>
            <h4 class="font-medium text-black">
              {{ toplamVeriler.m3str }}
            </h4>
          </div>

          <div class="flex justify-between mb-2">
            <h4 class="font-medium text-grey">Total Cartons</h4>
            <h4 class="font-medium text-black">
              {{ toplamVeriler.kolistr }}
            </h4>
          </div>

          <vs-divider />
        </vx-card>
      </div>
      <div class="vx-col w-full lg:w-4/12">
        <vx-card class="mt-base">
          <h4 class="font-semibold mb-3">Toplamlar</h4>
          <vs-divider />
          <div class="flex justify-between mb-2">
            <h4 class="font-medium text-grey">Tutar</h4>
            <h4 class="font-medium text-black">
              {{ prices.price | toCurrency(evrakParaBirimi) }}
            </h4>
          </div>
          <div class="flex justify-between mb-2">
            <h4 class="font-medium text-grey">Freight</h4>
            <h4 class="font-medium text-success">
              {{ parseInt(this.navlun) | toCurrency(evrakParaBirimi) }}
            </h4>
          </div>

          <vs-divider />

          <div class="flex justify-between font-semibold mb-3">
            <h4>Toplam Tutar</h4>
            <h4>{{ prices.totalPrice | toCurrency(evrakParaBirimi) }}</h4>
          </div>
          <vs-divider />
        </vx-card>
      </div>
      <div class="vx-col w-full lg:w-4/12">
        <vx-card class="mt-base">
          <vs-button
            icon="icon-save"
            icon-pack="feather"
            class="w-full"
            @click="siparisiKaydet"
            >Siparişi Kaydet</vs-button
          >
          <vs-divider />
          <div class="vx-row">
            <div class="vx-col lg:w-6/12">
              <vs-button
                class="w-full"
                @click="firmPopup"
                icon="icon-printer"
                color="#7367F0"
                icon-pack="feather"
                >Excel Proforma</vs-button
              >
            </div>
            <div class="vx-col lg:w-6/12">
              <vs-button
                class="w-full"
                @click="mailYayinla"
                icon="icon-mail"
                color="#EA5455"
                icon-pack="feather"
                >Mail Yayınla</vs-button
              >
            </div>
          </div>
          <vs-divider />
          <vs-button
            color="warning"
            class="w-full"
            icon="icon-send"
            icon-pack="feather"
            @click="erpSistemineAktar"
            >ERP Sistemine Aktar</vs-button
          >
        </vx-card>
      </div>
    </div>
    <vs-popup
      class="holamundo"
      title="Proforma Firma Seçimi"
      :active.sync="selectfirmPopup"
    >
      <div class="items-grid-view vx-row match-height">
        <div class="vx-col w-full">
          <div class="vx-row">
            <div class="vx-col lg:w-6/12">
              <vs-button
                @click="ciktiAl('UCANTAY')"
                icon="icon-printer"
                color="#7367F0"
                icon-pack="feather"
                >UÇANTAY</vs-button
              >
            </div>

            <div class="vx-col lg:w-6/12">
              <vs-button
                @click="ciktiAl('TARICO')"
                icon="icon-printer"
                color="#28C76F"
                icon-pack="feather"
                >TARICO</vs-button
              >
            </div>
          </div>
        </div>
      </div>
    </vs-popup>
    <!-- Detay popuptı önceki sürümde -->
    <!-- <vs-popup
      class="holamundo"
      title="Başlık"
      height="auto"
      :active.sync="actionpopup"
    >
      <div class="vx-row">
        <div class="vx-col w-full">
          <div class="vx-row">
            <div
              class="vx-col w-full"
              style="text-align: center; margin-bottom: 2% !important"
            >
              <h4>Yükleme Şekli</h4>
            </div>
          </div>
          <div class="vx-row">
            <div class="vx-col w-full lg:w-6/12">
              <div class="vx-col w-full" style="text-align: center">
                <h5>PALLET (80x120)</h5>
              </div>
              <div class="vx-col w-full" style="text-align: center">
                <h6>{{ this.palet80 }}</h6>
              </div>
            </div>
            <div class="vx-col w-full lg:w-6/12">
              <div class="vx-col w-full" style="text-align: center">
                <h5>PALLET (100x120)</h5>
              </div>
              <div class="vx-col w-full" style="text-align: center">
                <h6>{{ this.palet100 }}</h6>
              </div>
            </div>
          </div>
        </div>
      </div>

      <vs-divider />
      <div class="vx-row">
        <div class="vx-col w-full lg:w-6/12">
          <div class="vx-col w-full">
            <span>GTIP No</span>
          </div>
          <vs-input
            disabled
            class="w-full"
            style="width: 100% !important; padding-bottom: 5px"
            v-model="gtipNo"
          />
        </div>
        <div class="vx-col w-full lg:w-6/12">
          <div class="vx-col w-full">
            <span>Raf Ömrü Seçiniz</span>
          </div>
          <vs-select
            :options="rafOmurleri"
            autocomplete
            class="selectExample"
            label=""
            v-model="rafOmurSecim"
            width="100%"
          >
            <vs-select-item
              :key="index"
              :value="item.RAF"
              :text="item.RAF"
              v-for="(item, index) in rafOmurleri"
            />
          </vs-select>
        </div>
      </div>

      <div class="vx-row" style="margin: 10% 20% 2% 20% !important">
        <div class="vx-col w-full">
          <vs-button
            color="success"
            type="border"
            class="w-full"
            @click="popuptamam()"
            >Tamam</vs-button
          >
        </div>
      </div>
    </vs-popup> -->

    <!-- Mail Yayınla Popup -->
    <vs-popup
      class="holamundo"
      title="Başlık"
      height="auto"
      :active.sync="actionpopup"
    >
      <div class="vx-row">
        <div class="vx-col w-full lg:w-6/12">
          <div class="vx-col w-full">
            <span>GTIP No</span>
          </div>
          <vs-input
            disabled
            class="w-full"
            style="width: 100% !important; padding-bottom: 5px"
            v-model="gtipNo"
          />
        </div>
        <div class="vx-col w-full lg:w-6/12">
          <div class="vx-col w-full">
            <span>Raf Ömrü Seçiniz</span>
          </div>
          <vs-select
            :options="rafOmurleri"
            autocomplete
            class="selectExample"
            label=""
            v-model="rafOmurSecim"
            width="100%"
          >
            <vs-select-item
              :key="index"
              :value="item.RAF"
              :text="item.RAF"
              v-for="(item, index) in rafOmurleri"
            />
          </vs-select>
        </div>
      </div>

      <div class="vx-row" style="margin: 10% 20% 2% 20% !important">
        <div class="vx-col w-full">
          <vs-button
            color="success"
            type="border"
            class="w-full"
            @click="popuptamam()"
            >Tamam</vs-button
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
} from "devextreme-vue/data-grid";
import flatPickr from "vue-flatpickr-component";
import { FormWizard, TabContent } from "vue-form-wizard";
import "vue-form-wizard/dist/vue-form-wizard.min.css";
import { DxPopup } from "devextreme-vue/popup";
import { DxScrollView } from "devextreme-vue/scroll-view";
import { exportDataGrid } from "devextreme/excel_exporter";
import ExcelJS from "exceljs";
import saveAs from "file-saver";
import * as lang from "vuejs-datepicker/src/locale";
import DxButton from "devextreme-vue/button";
import DxCheckBox from "devextreme-vue/check-box";
import "flatpickr/dist/flatpickr.css";
import DxDateBox from "devextreme-vue/date-box";
import Datepicker from "vue2-datepicker";
import "vue2-datepicker/index.css";
import DateBox from "devextreme/ui/date_box";
import notify from "devextreme/ui/notify";
import moment from "moment";

import DataSource from "devextreme/data/data_source";
import ArrayStore from "devextreme/data/array_store";
import Field from "./customSelect/Field";
import Item from "./customSelect/Item";

import DxSelectBox from "devextreme-vue/select-box";
import DxTextArea from "devextreme-vue/text-area";
import DxTextBox from "devextreme-vue/text-box";

var emitter = require("tiny-emitter/instance");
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
import axios from "axios";

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export default {
  props: ["url", "comp"],
  components: {
    DxCheckBox,
    flatPickr,
    DxPopup,
    Datepicker,
    DxScrollView,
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
      users: null,
      languages: lang,

      dataSource: new DataSource({
        store: new ArrayStore({
          data: null,
          key: "ID",
        }),
      }),
      prices: {
        price: 0,
        discount: 0,
        tax: 0,
        totalPrice: 0,
      },

      toplamVeriler: {
        brut: 0,
        brutstr: 0,
        net: 0,
        netstr: 0,
        m3: 0,
        m3str: 0,
        adet: 0,
        adetstr: 0,
        koli: 0,
        kolistr: 0,
      },

      kriterDateFormat: { year: "4-digit", month: "narrow", day: "2-digit" },

      musteriler: [],
      SipNo: "",
      popupActive: false,
      isFocus: false,
      sections: null,
      selectTextOnEditStart: true,
      startEditAction: "click",
      selected: "",
      taskEndPopup: false,
      selectedEndTask: [],
      pageSizes: 500,
      pageSizesDetay: 500,
      openPopup: false,
      isShowType: false,
      isNavOpen: false,
      newsData: [],
      details: [],
      wasSidebarOpen: null,
      pageSizes: [20, 50, 100, 200, 500],
      kriterler: {
        barkod: "",
        kodAdSource: {},
      },

      options: [],
      popupActivo: false,
      kriterler1: {},
      popupAdd: false,
      siparisler: [],
      selectedItemKeys: [],
      evrakParaBirimi: "$",
      calcOkey: false,
      selectionChanged: (data) => {
        this.selectedItemKeys = data.selectedRowKeys;
      },
      deleteRecords: () => {
        this.selectedItemKeys.forEach((key) => {
          this.dataSource.store().remove(key);
        });
        this.selectedItemKeys = [];
        this.dataSource.reload();
      },

      sevkIrsaliyesiRequesti: {
        CustomerCode: "",
        AddressCode: "",
        TargetWarehouse: null,
        Items: [
          {
            OrderArtNo: "",
            WarehouseCode: "",
            TargetWarehouseCode: null,
            Code: "",
            Name: "",
            FoCode: "",
            LotNo: "",
            SeriNo: "",
            VriRecipe: "",
            VriVrC: "",
            VriVrR1: "",
            VriVrR2: "",
            VriVrR3: "",
            VriNum1: "",
            VriNum2: "",
            Loc1: "",
            Loc2: "",
            Loc3: "",
            Loc4: "",
            Unit: 0,
            UnitType: "",
            AllocSysStatus: "",
            AllocStatus: "",
            AllocNon: "",
            AllocOrderType: "",
            AllocDocType: "",
            AllocDocNo: "",
            AllocOrderNo: "",
            AllocOrderArtNo: "",
            AllocMpNo: "",
            AllocMpMustNo: "",
          },
        ],
      },
      navlun: 0,
      parabirimleri: null,
      yuklemesekilleri: null,
      ulkeler: null,
      vadeler: null,
      KanallariGetir: null,
      YuklemeSekli: "",
      secilenMusteri: null,
      secilenUlke: null,
      secilenYukleme: null,
      vadeSecim: "",
      ulkeSecim: "",
      kanalSecim: "",
      actionpopup: false,
      stokKartBilgi: [],
      rafOmurleri: null,
      gtipNo: "",
      rafOmurSecim: null,
      palet80: "",
      palet100: "",
      aktifUrun: null,
      vSelectStatus: false,
      secilenMusteriTemp: null,
      vadeKilit: false,
      selectfirmPopup: false,
      olusturmaTarihi: new Date(),
      teslimTarihi: "",
      disabledDates: new Date(),
      role: "Proforma Mail Listesi",
    };
  },

  methods: {
    disabledStartDate(date) {
      const today = new Date();
      today.setHours(0, 0, 0, 0);

      return (
        date < today || date < new Date(today.getTime() + 15 * 24 * 3600 * 1000)
      );
    },
    async testbut() {
      var sayac0 = await this.sayac();
      var test = this.formatDate(new Date()).substr(2, 2) + sayac0;
      //console.log(test);
    },

    async getYuklemeSekilleri() {
      if (this.yuklemesekilleri == null) {
        this.kriterler1 = {
          queryKey: "YuklemeSekliGetir",
        };
        var response = await this.$http.post(
          "v1/Dynamic/GetQueryReplaceData",
          this.kriterler1
        );

        if (response !== null) {
          this.yuklemesekilleri = JSON.parse(response.data.data.dataJson);
        }
      }
    },
    async getKanallariGetir() {
      if (this.KanallariGetir == null) {
        this.kriterler1 = {
          queryKey: "KanallariGetir",
        };
        var response = await this.$http.post(
          "v1/Dynamic/GetQueryReplaceData",
          this.kriterler1
        );

        if (response !== null) {
          this.KanallariGetir = JSON.parse(response.data.data.dataJson);
        }
      }
    },
    async getVadeler() {
      if (this.vadeler == null) {
        this.kriterler1 = {
          queryKey: "VadeGetir",
        };
        var response = await this.$http.post(
          "v1/Dynamic/GetQueryReplaceData",
          this.kriterler1
        );

        if (response !== null) {
          this.vadeler = JSON.parse(response.data.data.dataJson);
        }
      }
    },
    async getUlkeler() {
      if (this.ulkeler == null) {
        this.kriterler1 = {
          queryKey: "UlkeleriGetir",
        };
        var response = await this.$http.post(
          "v1/Dynamic/GetQueryReplaceData",
          this.kriterler1
        );

        if (response !== null) {
          this.ulkeler = JSON.parse(response.data.data.dataJson);
        }
      }
    },

    async getParaBirimleri() {
      if (this.parabirimleri == null) {
        this.kriterler1 = {
          queryKey: "ParaBirimleriGetirKlasik",
        };
        var response = await this.$http.post(
          "v1/Dynamic/GetQueryReplaceData",
          this.kriterler1
        );

        if (response !== null) {
          this.parabirimleri = JSON.parse(response.data.data.dataJson);
          this.parabirimleri.forEach((or) => {
            if (or.KOD == "TL") {
              or.KOD2 = "₺";
            } else if (or.KOD == "USD") {
              or.KOD2 = "$";
            } else if (or.KOD == "EUR") {
              or.KOD2 = "€";
            }
          });
        }
        //console.log(JSON.parse(response.data.data.dataJson));
      }
    },
    async detaygir(data) {
      this.aktifUrun = data.data;

      if (this.rafOmurleri == null) {
        this.kriterler1 = {
          queryKey: "RafOmurGetir",
        };
        var response = await this.$http.post(
          "v1/Dynamic/GetQueryReplaceData",
          this.kriterler1
        );

        if (response !== null) {
          this.rafOmurleri = JSON.parse(response.data.data.dataJson);
        }
      }

      if (this.data == null) {
        this.kriterler1 = {
          queryKey: "ProformaStokKartBilgileriGetir",
        };
        var response = await this.$http.post(
          "v1/Dynamic/GetQueryReplaceData",
          this.kriterler1
        );

        if (response !== null) {
          this.stokKartBilgi = JSON.parse(response.data.data.dataJson);
        }
      }
      this.gtipNo = this.stokKartBilgi[0].GTIP;
      this.palet80 = this.stokKartBilgi[0].P80120;
      this.palet100 = this.stokKartBilgi[0].P100120;

      // Raf ömrü kısmını default değer olarak dolduruyorum.
      if (this.aktifUrun.REFTEXT03 != "") {
        this.rafOmurSecim = this.aktifUrun.REFTEXT03;
      } else {
        this.rafOmurSecim = this.rafOmurleri[0].RAF;
      }
      this.actionpopup = true;

      // console.log(this.gtipNo);
      // console.log(this.stokKartBilgi);
    },
    async popuptamam() {
      if (this.rafOmurSecim == null || this.rafOmurSecim == "") {
        notify("Raf Ömrü Seçilmelidir.", "error", 1000);
        return;
      }
      this.actionpopup = false;

      // ürünleri getirip popup içinde kayıtlı aldığım raf ömrünü reftext03 alanına yazdırıyorum

      var urunler = this.dataSource.store()._array;

      urunler.forEach((or) => {
        if (or.ID == this.aktifUrun.ID) {
          or.REFTEXT03 = this.rafOmurSecim;
        }
      });

      this.aktifUrun = null;
      this.dataSource = new DataSource({
        store: new ArrayStore({
          data: urunler,
          key: "ID",
        }),
      });
    },
    async sayac() {
      var response = await this.$http.get(
        "Sayac/Generate?count=1&name=PROFORMA"
      );
      return response.data[0];
    },

    async siparisiKaydet() {
      if (this.YuklemeSekli == null || this.YuklemeSekli == "") {
        notify("Yükleme Şekli Doldurulmalıdır.", "error", 1000);
        return;
      }
      if (this.ulkeSecim == null || this.ulkeSecim == "") {
        notify("Ülke Seçimi Yapınız.", "error", 1000);
        return;
      }
      if (this.teslimTarihi == null || this.teslimTarihi == "") {
        notify("Teslim Tarihi Doldurulmalıdır.", "error", 1000);
        return;
      }
      if (this.vadeSecim == null || this.vadeSecim == "") {
        notify("Vade Seçimi Yapınız.", "error", 1000);
        return;
      }
      if (
        this.dataSource.store()._array == null ||
        this.dataSource.store()._array == ""
      ) {
        notify("Ürün Girişi Yapınız.", "error", 1000);
        return;
      }
      if (this.SipNo.length > 0) {
        //update
        if (this.secilenMusteri != null) {
          if (this.secilenMusteri.KOD.length > 0) {
            this.$vs.loading();
            var orders = this.dataSource.store()._array;

            const req = [];
            orders.forEach((or) => {
              const reqItem = {
                kod: or.KOD,
                ad: or.AD,
                miktar: or.MIKTAR,
                b_OR_FIYAT_1: or.B_OR_FIYAT_1,
                tutar: or.MIKTAR * or.B_OR_FIYAT_1,
                iskonto: or.ISKONTO,
                neT_TUTAR: or.MIKTAR * or.B_OR_FIYAT_1 * or.KUR,
                musteriKOD: this.secilenMusteri.KOD,
                musteriAD: this.secilenMusteri.AD,
                kur: or.KUR,
                priceunit: or.PRICEUNIT,
                tL_TUTAR: or.MIKTAR * or.B_OR_FIYAT_1 * or.KUR - or.ISKONTO,
                siparisKod: this.SipNo,
                ADRES1: this.secilenMusteri.ADRES1,
                ADRES2: this.secilenMusteri.ADRES2,
                KANAL: or.KANAL,
                DEPO: or.DEPO,
                TARIH: or.TARIH,
                ODEMESEKLI: or.ODEMESEKLI,

                PRICEUNIT2: this.parabirimleri
                  .filter((s) => s.KOD.trim() == or.PRICEUNIT.trim())[0]
                  .KOD2.trim(),
                VADE: this.vadeSecim,
                ULKE: this.ulkeSecim,
                NET: or.NET,
                BRUT: or.BRUT,
                M3: or.M3,
                ADET_MIKTAR: or.ADET_MIKTAR,
                INGACIKLAMA: or.INGACIKLAMA,
                TUTAR: or.TUTAR,
                REFTEXT01: or.REFTEXT01,
                REFTEXT02: this.YuklemeSekli, //yükleme şekli seçimi
                REFTEXT03: or.REFTEXT03, //raf ömrü seçimi
                REFTEXT04: this.teslimTarihi,
                REFTEXT05: this.olusturmaTarihi,
                REFTEXT06: or.REFTEXT06,
                REFTEXT07: or.REFTEXT07,
                REFTEXT08: or.REFTEXT08,
                REFTEXT09: or.REFTEXT09,
                REFTEXT10: or.REFTEXT10,

                REFNUM01: parseInt(this.navlun), //freight değeri
                REFNUM02: or.REFNUM02,
                REFNUM03: or.REFNUM03,
                REFNUM04: or.REFNUM04,
                REFNUM05: or.REFNUM05,
                REFNUM06: or.REFNUM06,
                REFNUM07: or.REFNUM07,
                REFNUM08: or.REFNUM08,
                REFNUM09: or.REFNUM09,
                REFNUM10: or.REFNUM10,
              };
              // console.log(reqItem);
              req.push(reqItem);
            });

            var response = await this.$http.post(
              "v2/Proforma/ProformalariGuncelle",
              req
            );
            this.SipNo = response.data[0].siparisKod;
            this.$vs.loading.close();

            notify("Siparişiniz güncellenmiştir.", "success", 1000);
          } else {
            notify("Önce müşteri seçiniz.", "error", 1000);
          }
        } else {
          notify("Önce müşteri seçiniz.", "error", 1000);
        }
      } else {
        //insert
        //burada servis yazıp oradya istek atacağız
        if (this.secilenMusteri != null) {
          if (this.secilenMusteri.KOD.length > 0) {
            this.$vs.loading();
            var sayac0 = await this.sayac();
            var orders = this.dataSource.store()._array;

            const req = [];
            orders.forEach((or) => {
              const reqItem = {
                kod: or.KOD,
                ad: or.AD,
                miktar: or.MIKTAR,
                b_OR_FIYAT_1: or.B_OR_FIYAT_1,
                tutar: or.MIKTAR * or.B_OR_FIYAT_1,
                iskonto: or.ISKONTO,
                neT_TUTAR: or.MIKTAR * or.B_OR_FIYAT_1 * or.KUR,
                musteriKOD: this.secilenMusteri.KOD,
                musteriAD: this.secilenMusteri.AD,
                kur: or.KUR,
                priceunit: or.PRICEUNIT,
                tL_TUTAR: or.MIKTAR * or.B_OR_FIYAT_1 * or.KUR - or.ISKONTO,
                siparisKod: this.SipNo,
                ADRES1: this.secilenMusteri.ADRES1,
                ADRES2: this.secilenMusteri.ADRES2,
                KANAL: or.KANAL,
                DEPO: or.DEPO,
                TARIH: or.TARIH,
                ODEMESEKLI: or.ODEMESEKLI,
                PRICEUNIT2: this.parabirimleri
                  .filter((s) => s.KOD.trim() == or.PRICEUNIT.trim())[0]
                  .KOD2.trim(),
                VADE: this.vadeSecim,
                ULKE: this.ulkeSecim,
                NET: or.NET,
                BRUT: or.BRUT,
                M3: or.M3,
                ADET_MIKTAR: or.ADET_MIKTAR,
                INGACIKLAMA: or.INGACIKLAMA,
                TUTAR: or.TUTAR,
                REFTEXT01: or.REFTEXT01,
                REFTEXT02: this.YuklemeSekli, //yükleme şekli seçimi
                REFTEXT03: or.REFTEXT03, //raf ömrü seçimi
                REFTEXT04: this.teslimTarihi,
                REFTEXT05: this.olusturmaTarihi,
                REFTEXT06: this.formatDate(new Date()).substr(2, 2) + sayac0, // Sayaç no gönderip geri alıcam..
                REFTEXT07: or.REFTEXT07,
                REFTEXT08: or.REFTEXT08,
                REFTEXT09: or.REFTEXT09,
                REFTEXT10: this.users.email,

                REFNUM01: parseInt(this.navlun), //freight değeri
                REFNUM02: or.REFNUM02,
                REFNUM03: or.REFNUM03,
                REFNUM04: or.REFNUM04,
                REFNUM05: or.REFNUM05,
                REFNUM06: or.REFNUM06,
                REFNUM07: or.REFNUM07,
                REFNUM08: or.REFNUM08,
                REFNUM09: or.REFNUM09,
                REFNUM10: or.REFNUM10,
              };
              req.push(reqItem);
            });

            var response = await this.$http.post(
              "v2/Proforma/ProformaOlustur",
              req
            );
            this.SipNo = response.data[0].siparisKod;
            this.$vs.loading.close();

            notify("Siparişiniz kaydedilmiştir.", "success", 1000);
          } else {
            notify("Önce müşteri seçiniz.", "error", 1000);
          }
        } else {
          notify("Önce müşteri seçiniz.", "error", 1000);
        }
      }
    },
    async erpSistemineAktar() {
      if (this.SipNo.length == 0) {
        notify("Lütfen önce siparişi kaydediniz.", "error", 1000);
      } else {
        if (this.secilenMusteri != null) {
          if (this.secilenMusteri.KOD.length > 0) {
            this.$vs.loading();
            var orders = this.dataSource.store()._array;
            const req = [];
            orders.forEach((or) => {
              const reqItem = {
                OrderArtNo: "",
                WarehouseCode: "MA",
                TargetWarehouseCode: null,
                Code: or.KOD,
                Name: or.AD,
                FoCode: "",
                LotNo: "",
                SeriNo: "",
                VriRecipe: "",
                VriVrC: "",
                VriVrR1: "",
                VriVrR2: "",
                VriVrR3: "",
                VriNum1: "",
                VriNum2: "",
                Loc1: "",
                Loc2: "",
                Loc3: "",
                Loc4: "",
                Unit: or.MIKTAR,
                UnitType: "AD",
                AllocSysStatus: "",
                AllocStatus: "",
                AllocNon: "",
                AllocOrderType: "",
                AllocDocType: "",
                AllocDocNo: "",
                AllocOrderNo: "",
                AllocOrderArtNo: "",
                AllocMpNo: "",
                AllocMpMustNo: "",
              };
              req.push(reqItem);
            });
            this.sevkIrsaliyesiRequesti = {
              CustomerCode: this.secilenMusteri.KOD,
              AddressCode: "",
              TargetWarehouse: null,
              Items: req,
            };
            if (orders[0].ErpAktarildimi === true) {
              notify("Daha önce oluşturulmuş irsaliye.", "error", 1000);
              return;
            } else {
              var request = {
                FunctionName: "IrsaliyeOlusturYILDIRIM",
                MacroName: "D7KSUP010",
                JsonParams: JSON.stringify(this.sevkIrsaliyesiRequesti),
              };

              this.$vs.loading();
              var response0 = await this.$http.post(
                "Com/MacroRunnerWithAuth",
                request
              );
              var response = JSON.parse(response0.data.data);
              if (response.result == false) {
                this.$vs.dialog({
                  color: "danger",
                  title: "Hata",
                  text: response.message,
                  acceptText: "Kapat",
                  accept: null,
                });
              } else {
                try {
                  await this.$http.get(
                    "v2/Proforma/ProformaERPAktarim?siparisKodu=" + this.SipNo
                  );
                } catch {}
                notify(
                  "İşlem Başarılı Bir Şekilde Gerçekleştirildi -  Evrak Numarası: " +
                    response.data,
                  "success",
                  1000
                );
                this.yeniSiparis();
              }

              // var response = await this.$http.post(
              //   "InvoiceDispatch/Dispatch",
              //   this.sevkIrsaliyesiRequesti
              // );
            }
            this.$vs.loading.close();
          } else {
            notify("Önce müşteri seçiniz.", "error", 1000);
          }
        } else {
          notify("Önce müşteri seçiniz.", "error", 1000);
        }
      }
    },
    yeniSiparis() {
      this.dataSource = new DataSource({
        store: new ArrayStore({
          data: null,
          key: "ID",
        }),
      });
      this.vSelectStatus = false;
      this.aktifUrun = null;
      this.vadeSecim = "";
      this.ulkeSecim = "";
      this.kanalSecim = "";
      this.YuklemeSekli = "";
      this.olusturmaTarihi = new Date();
      this.teslimTarihi = "";
      this.navlun = 0;

      this.secilenMusteri = {
        AD: "",
        KOD: "",
      };
      this.SipNo = "";
      this.prices = {
        price: 0,
        discount: 0,
        tax: 0,
        totalPrice: 0,
      };

      this.toplamVeriler = {
        brut: 0,
        brutstr: 0,
        net: 0,
        netstr: 0,
        m3: 0,
        m3str: 0,
        adet: 0,
        adetstr: 0,
        koli: 0,
        kolistr: 0,
      };

      //console.log("ıooı");
    },
    getAktifFiyatRenk(B_OR_FIYAT_11) {
      switch (B_OR_FIYAT_11) {
        case 1:
          return "#28C76F";
        case 0:
          return "#EA5455";
      }
    },
    getAktifFiyat(B_OR_FIYAT_11) {
      switch (B_OR_FIYAT_11) {
        case 1:
          return "Aktif";
        case 0:
          return "Fiyat İsteyiniz";
      }
    },
    getAktifFiyatGorun(B_OR_FIYAT_11) {
      switch (B_OR_FIYAT_11) {
        case 1:
          return "block";
        case 0:
          return "none";
      }
    },

    tlTutarHesapla(row) {
      return row.MIKTAR * row.B_OR_FIYAT_1 * row.KUR;
    },

    calcRowNet(row) {
      return row.MIKTAR * row.NET;
    },
    calcRowBrut(row) {
      return row.MIKTAR * row.BRUT;
    },
    calcRowM3(row) {
      return row.MIKTAR * row.M3;
    },
    calcRowadetToplam(row) {
      return row.MIKTAR * row.ADET_MIKTAR;
    },

    setFocus(bool) {
      this.isFocus = bool;
    },
    formatDate(e) {
      return moment(e).format("YYYY-MM-DD");
    },

    onSearch(search, loading) {
      if (search.length >= 4) {
        loading(true);
        this.search(loading, search, this);
      }
    },
    musterionSearch(search, loading) {
      if (search.length >= 4) {
        loading(true);
        this.musterisearch(loading, search, this);
      }
    },
    // Müşteri alanından çıkış
    async musteriSecimCikis() {
      //console.log(this.secilenMusteri);

      if (
        this.secilenMusteri.ULKE_AD != null ||
        this.secilenMusteri.ULKE_AD != ""
      ) {
        this.ulkeSecim = this.secilenMusteri.ULKE_AD;
      }

      if (
        this.secilenMusteri.VADE_AD != null ||
        this.secilenMusteri.VADE_AD != ""
      ) {
        this.vadeSecim = this.secilenMusteri.VADE_AD;
        //  this.vadeKilit = true;
        // console.log(this.secilenMusteri.VADE_AD);
      }
      //tempsecilend.asdlka
      //ilk mi diye baktın
      if (this.secilenMusteriTemp != null) {
        if (this.secilenMusteri.KOD != this.secilenMusteriTemp.KOD) {
          //MÜŞTERİ DEĞİŞTİYSE
          this.options = [];
        }
      }

      this.secilenMusteriTemp = this.secilenMusteri;
    },
    musterisearch(loading, search, vm) {
      this.kriterler1 = {
        metin1: search,
        queryKey: "ProformaCarikodAdSource",
      };
      this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then((res) => {
          vm.musteriler = JSON.parse(res.data.data.dataJson);

          loading(false);
        });
      // console.log(vm.musteriler);
    },
    search(loading, search, vm) {
      if (this.secilenMusteri == null) {
        notify("Önce Müşteri Seçiniz.", "error", 1500);
        return;
      }

      this.kriterler1 = {
        metin1: search,
        metin2: this.secilenMusteri.KOD,
        queryKey: "ProformakodAdSource",
      };
      this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then((res) => {
          vm.options = JSON.parse(res.data.data.dataJson);
          // console.log(vm.options);

          loading(false);
        });
    },

    async ListeleClick() {
      this.$vs.loading();

      this.kriterler1 = {
        metin1: this.kriterler.barkod,
        queryKey: "MagazaBarkodCikis",
      };
      var response = await this.$http.post(
        "v1/Dynamic/GetQueryReplaceData",
        this.kriterler1
      );

      this.dataSource = new DataSource({
        store: new ArrayStore({
          data: JSON.parse(response.data.data.dataJson),
        }),
      });
      this.$vs.loading.close();
    },

    async barkodCikis() {
      this.$vs.loading();
      if (this.kriterler.barkod != null && this.kriterler.barkod != "") {
        this.kriterler1 = {
          metin1: this.kriterler.barkod,
          queryKey: "MagazaBarkodCikis",
        };

        var response = await this.$http.post(
          "v1/Dynamic/GetQueryReplaceData",
          this.kriterler1
        );

        if (response != null) {
          var dtS = JSON.parse(response.data.data.dataJson);
          if (dtS.length > 0) {
            this.dataSource
              .store()
              .insert(dtS[0])
              .then(() => this.dataSource.reload());
          } else {
            notify("Ürün bulunamadı.", "error", 1500);
          }
        } else {
          notify("Bir hata oluştu.", "error", 1500);
        }
        this.kriterler.barkod = "";
      }
      this.$vs.loading.close();
      this.calcTottal();
    },

    async kodAdSourceCikis() {
      if (this.kriterler.kodAdSource.B_OR_FIYAT_11 == 0) {
        notify("Önce Fiyat Alınız.", "error", 1500);
        return;
      }

      if (this.kriterler.kodAdSource.B_OR_FIYAT_11 == undefined) {
        return;
      }

      this.dataSource
        .store()
        .insert(this.kriterler.kodAdSource)
        .then(() => this.dataSource.reload());

      //console.log(this.dataSource.store()._array[0].B_OR_FIYAT_11);

      this.kriterler.kodAdSource = {};
      this.options = [];
      this.vSelectStatus = true;

      this.calcTottal();
    },
    calcRowPrice(row) {
      var calcResult = row.MIKTAR * row.B_OR_FIYAT_1;

      return calcResult;
    },
    calcRowNetPrice(row) {
      var netPrice = row.MIKTAR * row.B_OR_FIYAT_1 * row.KUR - row.ISKONTO;

      return netPrice;
    },
    calcTottal() {
      var orders = this.dataSource.store()._array;
      if (orders == "" || orders == null) {
        this.vSelectStatus = false;
      } else {
        this.vSelectStatus = true;
      }

      this.prices = {
        price: 0,
        discount: 0,
        tax: 0,
        totalPrice: 0,
      };

      this.toplamVeriler = {
        brut: 0,
        brutstr: 0,
        net: 0,
        netstr: 0,
        m3: 0,
        m3str: 0,
        adet: 0,
        adetstr: 0,
        koli: 0,
        kolistr: 0,
      };

      this.siparisler = [];
      var prm = this.evrakParaBirimi;
      var say = 0;

      orders.forEach((or) => {
        say += 1;
        if (say == 1) {
          prm = this.parabirimleri
            .filter((s) => s.KOD == or.PRICEUNIT)[0]
            .KOD2.trim();
          // prm =
          //   ((or.PRICEUNIT.trim() === "TL" ? "₺" : or.PRICEUNIT.trim()) ===
          //   "USD"
          //     ? "$"
          //     : or.PRICEUNIT.trim()) === "EUR"
          //     ? "€"
          //     : or.PRICEUNIT.trim();
        }

        this.prices.price += or.MIKTAR * or.B_OR_FIYAT_1 * or.KUR;
        this.prices.totalPrice +=
          or.MIKTAR * or.B_OR_FIYAT_1 * or.KUR - or.ISKONTO;

        this.prices.discount += or.ISKONTO;

        this.toplamVeriler.brut += or.MIKTAR * or.BRUT;
        this.toplamVeriler.net += or.MIKTAR * or.NET;
        this.toplamVeriler.m3 += or.MIKTAR * or.M3;
        this.toplamVeriler.adet += or.MIKTAR * or.ADET_MIKTAR;
        this.toplamVeriler.koli += or.MIKTAR;
        this.siparisler.push(or);
      });

      // Bu kısımda para girilen navlun değeri int olarak çevrilerek toplam parabirimine ekleniyor.
      this.prices.totalPrice = this.prices.totalPrice + parseInt(this.navlun);
      //this.toplamVeriler.brut = Math.round(this.toplamVeriler.brut).toFixed(2);
      //this.toplamVeriler.net = Math.round(this.toplamVeriler.net).toFixed(2);
      //this.toplamVeriler.m3 = Math.round(this.toplamVeriler.m3).toFixed(2);
      this.evrakParaBirimi = prm;
      // Çeviri alanı
      // Bu kısımda birimlerin formatlarını düzeltiyoruz.
      var currency_symbol = "₺";
      var formattedOutput = new Intl.NumberFormat("tr-TR", {
        style: "currency",
        currency: "TRY",
        minimumFractionDigits: 2,
      });
      this.toplamVeriler.kolistr = formattedOutput
        .format(this.toplamVeriler.koli)
        .replace(currency_symbol, "");
      this.toplamVeriler.adetstr = formattedOutput
        .format(this.toplamVeriler.adet)
        .replace(currency_symbol, "");

      this.toplamVeriler.m3str = formattedOutput
        .format(this.toplamVeriler.m3)
        .replace(currency_symbol, "");
      this.toplamVeriler.netstr = formattedOutput
        .format(this.toplamVeriler.net)
        .replace(currency_symbol, "");
      this.toplamVeriler.brutstr = formattedOutput
        .format(this.toplamVeriler.brut)
        .replace(currency_symbol, "");

      ////
      if (this.dataSource.store()._array.length == 0) {
        //this.secilenMusteri = {};
        this.SipNo = "";
      }
    },

    orderSave() {
      //postgre sql e ekleyelim
      //müsteri adı
      //MagazaSatisSiparisler // MagazaSatisMusteriler
      //yazdırma belgerimde evrak var
      //postgreden listesini çekelim
      //listeden seçince yükletelim
      //erp aktarma işlemide burada olsun
      //silme sadece aktarılmamışlarda olacak
      //lsitede normal değerler ve üzerine aktarıldı mı bakılacak.
      //https://pixinvent.com/demo/vuesax-vuexy-vuejs-admin-dashboard-template/demo-1/apps/eCommerce/checkout
      //en son yazdırma kısmı
    },
    async mailYayinla() {
      console.log("Mail yayınla");
      if (this.kanalSecim == null || this.kanalSecim == "") {
        notify("Önce Kanal Seçiniz.", "error", 1500);
        return;
      }
      // Kontrol ettim
      console.log(this.kanalSecim);
      //
      this.$vs.loading();
      try {
        var response = await this.$http.get(
          "GenelAmacli/GetByRef02?ref01=" +
            this.role +
            "&ref02=" +
            this.kanalSecim
        );
        if (response.status == 200) {
          this.dataSource = response.data;
          console.log(this.dataSource[0].reftexT03);
        } else {
          this.$vs.notify({
            title: "Hata",
            text: response.data,
            color: "danger",
            position: "top-center",
          });
        }
        this.$vs.loading.close();
      } catch (e) {
        this.$vs.loading.close();
        this.$vs.notify({
          title: "Hata",
          text: "Bir sorun oluştu lütfen daha sonra tekrar deneyiniz.",
          color: "danger",
          position: "top-center",
        });
      }

      // Kontrol Kayıtlı kişileri getirdim Buradan sonra mail adreslerini alıp mail göndericem
    },
    async firmPopup() {
      // if (this.YuklemeSekli == null || this.YuklemeSekli == "") {
      //   notify("Yükleme Şekli Doldurulmalıdır.", "error", 1000);
      //   return;
      // }

      // if (this.ulkeSecim == null || this.ulkeSecim == "") {
      //   notify("Ülke Seçimi Yapınız.", "error", 1000);
      //   return;
      // }
      // if (this.vadeSecim == null || this.vadeSecim == "") {
      //   notify("Vade Seçimi Yapınız.", "error", 1000);
      //   return;
      // }
      // if (this.secilenMusteri == null || this.secilenMusteri == "") {
      //   notify("Önce Müşteri Seçimi Yapınız.", "error", 1000);
      //   return;
      // }
      // if (
      //   this.dataSource.store()._array == null ||
      //   this.dataSource.store()._array == ""
      // ) {
      //   notify("Ürün Girişi Yapınız.", "error", 1000);
      //   return;
      // }
      this.selectfirmPopup = true;
    },
    async ciktiAl(x) {
      var firmKey = x;
      if (this.YuklemeSekli == null || this.YuklemeSekli == "") {
        notify("Yükleme Şekli Doldurulmalıdır.", "error", 1000);
        return;
      }

      if (this.ulkeSecim == null || this.ulkeSecim == "") {
        notify("Ülke Seçimi Yapınız.", "error", 1000);
        return;
      }
      if (this.vadeSecim == null || this.vadeSecim == "") {
        notify("Vade Seçimi Yapınız.", "error", 1000);
        return;
      }
      if (this.secilenMusteri == null || this.secilenMusteri == "") {
        notify("Önce Müşteri Seçimi Yapınız.", "error", 1000);
        return;
      }
      if (
        this.dataSource.store()._array == null ||
        this.dataSource.store()._array == ""
      ) {
        notify("Ürün Girişi Yapınız.", "error", 1000);
        return;
      }
      this.$vs.loading();
      // var kriterler1 = {
      //   metin1: String("5990"),
      //   queryKey: "ProformaInvoiceEvrakBilgileriByEvrakNo",
      // };
      // var response1 = await this.$http.post(
      //   "v1/Dynamic/GetQueryReplaceData",
      //   kriterler1
      // );

      // var kriterler2 = {
      //   metin1: String("5990"),
      //   queryKey: "ProformaInvoiceSatirBilgileri",
      // };
      // var response2 = await this.$http.post(
      //   "v1/Dynamic/GetQueryReplaceData",
      //   kriterler2
      // );
      // var eData = response1.data.data.dataJson;
      // var sData = response2.data.data.dataJson;

      var eData = [
        {
          MUSTERIKODU_AD: this.secilenMusteri.AD,
          ADRES1: this.secilenMusteri.ADRES1,
          ADRES2: this.secilenMusteri.ADRES2,
          TARIH: "TARIH",
          VADE: this.vadeSecim,
          ULKE: this.ulkeSecim,
          REFTEXT02: this.YuklemeSekli,
          NAVLUN: parseInt(this.navlun),
        },
      ];
      var orders = this.dataSource.store()._array;
      const exc = [];
      // console.log(
      //   this.parabirimleri.filter((s) => s.KOD == or.PRICEUNIT)[0].KOD2.trim()
      // );
      orders.forEach(async (or) => {
        const excelData = {
          KOD_AD: or.KOD + " " + or.AD,
          INGACIKLAMA: or.INGACIKLAMA,
          MIKTAR: or.MIKTAR,
          BIRIM_FIYAT: or.B_OR_FIYAT_1,
          ADET_MIKTAR: or.MIKTAR * or.ADET_MIKTAR,
          TUTAR: or.MIKTAR * or.B_OR_FIYAT_1,
          PARABIRIMI: this.parabirimleri
            .filter((s) => s.KOD == or.PRICEUNIT)[0]
            .KOD2.trim(),
          BRUT: or.MIKTAR * or.BRUT,
          NET: or.MIKTAR * or.NET,
          BRUT_BIRIM: or.BRUT,
          NET_BIRIM: or.NET,
          M3: or.MIKTAR * or.M3,
        };
        exc.push(excelData);
      });
      //console.log(exc);

      var sData = exc;

      var eDatajsonconvert = JSON.stringify(eData);
      var sDatajsonconvert = JSON.stringify(sData);

      var reqdata = {
        compKey: "ProformaInvoice",
        firmaKey: firmKey,
        jsonData1: eDatajsonconvert,
        jsonData2: sDatajsonconvert,
      };

      var response = await this.$http.post(
        "Import/ProformaInvoiceManuel",
        reqdata
      );

      window.open(response.data, "_blank");

      this.selectfirmPopup = false;
      this.$vs.loading.close();
    },
    async ciktiAl2() {
      this.grup2PopupActive = true;
      //await this.$htmlToPaper("printMe");
    },
  },

  //AKTARMA AÇILACAK
  //Silme Açılacak
  created() {
    this.users = JSON.parse(localStorage.getItem("UserData"));
    this.getYuklemeSekilleri();
    this.getKanallariGetir();
    this.getParaBirimleri();
    this.getUlkeler();

    //this.olusturmaTarihi = this.formatDate(new Date());
    //console.log(this.olusturmaTarihi);
    //this.formatDate();

    //this.getVadeler();

    var self = this;
    emitter.on("GecmisProformalar", function (gecmisProformaDatasi) {
      self.dataSource = new DataSource({
        store: new ArrayStore({
          data: null,
          key: "ID",
        }),
      });
      self.secilenVade = {
        VADE: gecmisProformaDatasi[0].VADE,
      };
      self.secilenUlke = {
        ULKE: gecmisProformaDatasi[0].ULKE,
      };
      self.olusturmaTarihi = new Date(gecmisProformaDatasi[0].REFTEXT05);
      self.teslimTarihi = new Date(gecmisProformaDatasi[0].REFTEXT04);
      self.rafOmurSecim = gecmisProformaDatasi[0].REFTEXT03;
      self.navlun = gecmisProformaDatasi[0].REFNUM01;
      self.ulkeSecim = gecmisProformaDatasi[0].ULKE;
      self.vadeSecim = gecmisProformaDatasi[0].VADE;
      self.YuklemeSekli = gecmisProformaDatasi[0].REFTEXT02;
      self.secilenMusteri = {
        AD: gecmisProformaDatasi[0].MusteriAD,
        KOD: gecmisProformaDatasi[0].MusteriKOD,
        ADRES1: gecmisProformaDatasi[0].ADRES1,
        ADRES2: gecmisProformaDatasi[0].ADRES2,
        VADE: gecmisProformaDatasi[0].VADE,
        ULKE: gecmisProformaDatasi[0].ULKE,
      };
      self.SipNo = gecmisProformaDatasi[0].SiparisKod;

      self.prices = {
        price: 0,
        discount: 0,
        tax: 0,
        totalPrice: 0,
      };
      gecmisProformaDatasi.forEach(async (or) => {
        self.dataSource
          .store()
          .insert(or)
          .then(() => self.dataSource.reload());

        //self.calcTottal();
        //console.log("log");
      });
      self.calcTottal();
      //gridden sipariş seçince buraya gelecek.
      //burada siparisi yükleyip gridi kapatacak.
    });
  },
};

// function dateConvert(deger) {
//   deger = String(deger);
//   var ayc = "";

//   if (deger.substr(4, 3) == "Jan") {
//     ayc = "01";
//   }
//   if (deger.substr(4, 3) == "Feb") {
//     ayc = "02";
//   }
//   if (deger.substr(4, 3) == "Mar") {
//     ayc = "03";
//   }
//   if (deger.substr(4, 3) == "Apr") {
//     ayc = "04";
//   }
//   if (deger.substr(4, 3) == "May") {
//     ayc = "05";
//   }
//   if (deger.substr(4, 3) == "Jun") {
//     ayc = "06";
//   }
//   if (deger.substr(4, 3) == "Jul") {
//     ayc = "07";
//   }
//   if (deger.substr(4, 3) == "Aug") {
//     ayc = "08";
//   }
//   if (deger.substr(4, 3) == "Sep") {
//     ayc = "09";
//   }
//   if (deger.substr(4, 3) == "Oct") {
//     ayc = "10";
//   }
//   if (deger.substr(4, 3) == "Nov") {
//     ayc = "11";
//   }
//   if (deger.substr(4, 3) == "Dec") {
//     ayc = "12";
//   }
//   var ay = ayc;
//   var gun = deger.substr(8, 2);
//   var yil = deger.substr(11, 4);
//   return yil + "-" + ay + "-" + gun;
// }
</script>
<style lang="scss">
@import "@/assets/scss/vuexy/pages/profile.scss";
</style>



<style scoped>
.options {
  padding: 20px;
  margin-top: 20px;
  background-color: rgba(191, 191, 191, 0.15);
}
.ColumnsAutomatic {
  background-color: gray;
}
.caption {
  font-size: 18px;
  font-weight: 500;
}

.option {
  width: 33%;
  display: inline-block;
  margin-top: 10px;
}

/* .dropbtn {
  background-color: #04aa6d;
  color: white;
  padding: 16px;
  font-size: 16px;
  border: none;
} */

/* The container <div> - needed to position the dropdown content */
.dropdown {
  position: relative;
  display: inline-block;
}

/* Dropdown Content (Hidden by Default) */
.dropdown-content {
  display: none;
  position: absolute;
  z-index: 1;
}

/* Links inside the dropdown */
.dropdown-content a {
  text-decoration: none;
  display: block;
}

/* Change color of dropdown links on hover */

/* Show the dropdown menu on hover */
.dropdown:hover .dropdown-content {
  display: block;
}
</style>

<style>
#data-grid-demo {
  min-height: 700px;
}

#gridDeleteSelected {
  position: absolute;
  z-index: 1;
  right: 0;
  margin: 1px;
  top: 0;
}

#gridDeleteSelected .dx-button-text {
  line-height: 0;
}

.options {
  padding: 20px;
  background-color: rgba(191, 191, 191, 0.15);
}

.caption {
  font-size: 18px;
  font-weight: 500;
}

.option {
  width: 33%;
  display: inline-block;
}
</style>




