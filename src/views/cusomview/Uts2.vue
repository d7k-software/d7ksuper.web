<template>
  <div>
    <b-tabs v-model="activeTabIndex">
      <b-tab title="Üretim" active @click="backButton">
        <div
          class="vx-row"
          :style="`margin:0px;border-radius: 10px
    ;border: 10px solid ${getBorderColor(requestModel.DURUM)};`"
        >
          <div class="vx-col w-full p-3">
            <div class="vx-row">
              <div class="vx-col w-full lg:w-10/12">
                <div class="vx-row">
                  <div class="vx-col w-full lg:w-3/12">
                    <small for="">Barkod Okut</small>
                    <vx-input-group
                      class="mb-base"
                      prependClasses="border border-solid border-grey border-r-0"
                    >
                      <template slot="prepend">
                        <div class="prepend-text" @click="listele()">
                          <a class="flex items-center text-sm">
                            <feather-icon
                              icon="SearchIcon"
                              svgClasses="w-5 h-5"
                            />
                          </a>
                        </div>
                      </template>
                      <vs-input
                        placeholder="Barkod"
                        v-model="barcodeCode"
                        icon-no-border
                        class="w-full"
                        @keyup.enter="listele()"
                      />
                    </vx-input-group>
                  </div>
                  <div class="vx-col w-full lg:w-3/12">
                    <div class="vx-row">
                      <div class="vx-col w-full lg:w-6/12">
                        <div class="vx-row">
                          <div class="vx-col w-full">
                            <vs-button
                              class="w-full"
                              color="success"
                              @click="getJobs()"
                              style="padding: 3px"
                            >
                              İş Emri Seç
                            </vs-button>
                          </div>
                        </div>
                        <div class="vx-row">
                          <div class="vx-col w-full">
                            <vs-button
                              class="w-full mt-6"
                              color="warning"
                              @click="operatorSec()"
                              style="padding: 3px"
                            >
                              Opr.Bul
                            </vs-button>
                          </div>
                        </div>
                      </div>
                      <div class="vx-col w-full lg:w-6/12">
                        <vs-button
                          class="w-full"
                          color="danger"
                          @click="getHataGoster()"
                          style="padding: 3px"
                          v-if="ikazMusteriBut == true"
                        >
                          Müşteri İkazı
                        </vs-button>
                      </div>
                    </div>
                  </div>

                  <div class="vx-col w-full lg:w-2/12">
                    <small for="">İstasyon</small>
                    <vs-input
                      disabled
                      style="color: red"
                      placeholder="İstasyon"
                      v-model="requestModel.TEZGAHKOD"
                      icon-no-border
                      class="w-full"
                    />
                  </div>
                  <div class="vx-col w-full lg:w-1/12">
                    <small for="">Vardiya</small>
                    <vs-input
                      style="color: red"
                      disabled
                      placeholder="Vardiya"
                      v-model="requestModel.VARD"
                      icon-no-border
                      class="w-full"
                    />
                  </div>
                  <div class="vx-col w-full lg:w-3/12">
                    <small for="">
                      {{ requestModel.PERSAD || "Operator" }}
                    </small>
                    <vs-input
                      style="color: red"
                      disabled
                      placeholder="Operator"
                      v-model="requestModel.PERSKOD"
                      icon-no-border
                      class="w-full"
                    />
                  </div>
                </div>
                <div class="vx-row">
                  <div class="vx-col w-full">
                    <DxDataGrid
                      :data-source="dataSource"
                      :show-borders="true"
                      :remote-operations="false"
                      :column-min-width="50"
                      :show-row-lines="true"
                      :word-wrap-enabled="false"
                      :row-alternation-enabled="false"
                      :allow-column-reordering="false"
                      :allow-column-resizing="false"
                      :column-auto-width="true"
                      column-resizing-mode="widget"
                      height="12vh"
                      @row-prepared="onRowPrepared"
                    >
                      <DxEditing
                        :allow-updating="false"
                        :allow-adding="false"
                        mode="cell"
                        :allow-deleting="false"
                        :use-icons="true"
                      />

                      <DxPaging :enabled="false" />

                      <DxExport
                        :enabled="false"
                        :allow-export-selected-data="false"
                      />
                      <DxColumnFixing :enabled="true" />
                      <DxColumnChooser :enabled="false" />
                      <DxGroupPanel :visible="false" />
                      <DxHeaderFilter :visible="false" />
                      <DxFilterRow :visible="false" />
                      <DxFilterPanel :visible="false" />
                      <DxGrouping :auto-expand-all="false" />

                      <DxColumn
                        :width="105"
                        data-field="EVRAKNO"
                        caption="Evrak No"
                        :allow-editing="false"
                        :visible="true"
                      />
                      <DxColumn
                        :width="120"
                        data-field="KOD"
                        caption="Kod"
                        :allow-editing="false"
                        :visible="true"
                      />
                      <DxColumn
                        data-field="AD"
                        caption="Ad"
                        :allow-editing="false"
                        :visible="true"
                      />
                      <DxColumn
                        :width="75"
                        data-field="VRDURT"
                        caption="Vr Urt"
                        data-type="number"
                        format="#,##0"
                        :allow-editing="false"
                        :visible="true"
                      />
                      <DxColumn
                        :width="75"
                        data-field="TOPLAM"
                        caption="Toplam"
                        data-type="number"
                        format="#,##0"
                        :allow-editing="false"
                        :visible="true"
                      />

                      <DxColumn
                        :width="75"
                        data-field="TOPURT"
                        caption="Üretim"
                        data-type="number"
                        format="#,##0"
                        :allow-editing="false"
                        :visible="true"
                      />
                      <DxColumn
                        :width="75"
                        data-field="TOPFIRE"
                        caption="Fire"
                        data-type="number"
                        format="#,##0"
                        :allow-editing="false"
                        :visible="true"
                      />
                      <DxColumn
                        :width="75"
                        data-field="BAKIYE"
                        caption="Bakiye"
                        data-type="number"
                        format="#,##0"
                        :allow-editing="false"
                        :visible="true"
                      />

                      <DxColumn
                        :width="120"
                        :fixed="true"
                        caption="İşlemler"
                        fixedPosition="right"
                        cellTemplate="KartTemplate"
                      >
                      </DxColumn>

                      <template #KartTemplate="{ data }">
                        <div
                          class="flex flex-wrap"
                          v-if="requestModel.DURUM != 'VS'"
                        >
                          <vs-button
                            :disabled="requestModel.DURUM == ''"
                            v-if="
                              data.data.SONDURUSRT == 'DS' ||
                              data.data.SONDURUSRT == ''
                            "
                            class="w-full"
                            style="padding: 2px"
                            size="sm"
                            color="danger"
                            @click="rowChangeStatu(data.data, 'DURUSBASLA')"
                            >Duruş Başla
                          </vs-button>

                          <vs-button
                            :disabled="requestModel.DURUM == ''"
                            v-if="data.data.SONDURUSRT == 'DB'"
                            style="padding: 2px"
                            class="w-full"
                            size="sm"
                            color="success"
                            @click="rowChangeStatu(data.data, 'DURUSSONLANDIR')"
                            >Duruş Bitir
                          </vs-button>
                        </div>
                      </template>
                    </DxDataGrid>
                  </div>
                </div>
                <div class="vx-row mt-3">
                  <div class="vx-col w-full lg:w-6/12">
                    <div class="vx-row mt-2">
                      <div class="vx-col w-full">
                        <h3 style="color: red">NOT:</h3>
                      </div>
                    </div>
                    <div class="vx-row mt-2">
                      <div class="vx-col w-full">
                        <h5 style="color: red">
                          {{ notes }}
                        </h5>
                      </div>
                    </div>
                  </div>
                  <div class="vx-col w-full lg:w-6/12">
                    <DxDataGrid
                      :data-source="vardiyaSource"
                      :show-borders="true"
                      :remote-operations="false"
                      :column-min-width="50"
                      :show-row-lines="true"
                      :word-wrap-enabled="false"
                      :row-alternation-enabled="false"
                      :allow-column-reordering="false"
                      :allow-column-resizing="false"
                      :column-auto-width="true"
                      column-resizing-mode="widget"
                      height="14vh"
                    >
                      <DxEditing
                        :allow-updating="false"
                        :allow-adding="false"
                        mode="cell"
                        :allow-deleting="false"
                        :use-icons="true"
                      />

                      <DxPaging :enabled="false" />

                      <DxExport
                        :enabled="false"
                        :allow-export-selected-data="false"
                      />
                      <DxColumnFixing :enabled="true" />
                      <DxColumnChooser :enabled="false" />
                      <DxGroupPanel :visible="false" />
                      <DxHeaderFilter :visible="false" />
                      <DxFilterRow :visible="false" />
                      <DxFilterPanel :visible="false" />
                      <DxGrouping :auto-expand-all="false" />

                      <DxColumn
                        :width="145"
                        data-field="TARIH"
                        caption="Tarih"
                        :allow-editing="false"
                        :visible="true"
                      />
                      <DxColumn
                        data-field="VARDIYA"
                        caption="Vardiya"
                        :allow-editing="false"
                        :visible="true"
                      />
                      <DxColumn
                        :width="120"
                        data-field="TOPURT"
                        caption="Top. Urt"
                        data-type="number"
                        format="#,##0"
                        :allow-editing="false"
                        :visible="true"
                      />
                      <DxColumn
                        :width="120"
                        data-field="FIRE"
                        caption="Fire"
                        data-type="number"
                        format="#,##0"
                        :allow-editing="false"
                        :visible="true"
                      />
                    </DxDataGrid>
                  </div>
                </div>
                <div class="vx-row mt-2" style="height: 120px !important">
                  <div
                    class="vx-col w-full lg:w-3/12"
                    v-for="(resim, index) in images"
                    :key="index"
                  >
                    <img
                      :src="resim"
                      alt="Resim"
                      style="
                        height: 100px;
                        max-height: 100px;
                        object-fit: contain;
                        width: 100%;
                      "
                    />
                  </div>
                  <div
                    class="vx-col w-full lg:w-3/12"
                    style="margin-left: auto"
                  >
                    <div class="vx-row">
                      <div class="vx-col w-full lg:w-6/12">
                        <div class="vx-row">
                          <div class="vx-col w-full">
                            <h6 style="color: red">KALIP/STAND KODU</h6>
                          </div>
                        </div>
                        <div class="vx-row">
                          <div class="vx-col w-full">
                            <p style="color: red">
                              {{ kalipAd }}
                            </p>
                          </div>
                        </div>
                      </div>
                      <div class="vx-col w-full lg:w-6/12">
                        <div class="vx-row">
                          <div class="vx-col w-full">
                            <h6 style="color: red">ADRES</h6>
                          </div>
                        </div>
                        <div class="vx-row">
                          <div class="vx-col w-full">
                            <p style="color: red">
                              {{ kalipAdres }}
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div class="vx-row">
                  <div class="vx-col w-full">
                    <DxDataGrid
                      :data-source="detaySource"
                      :show-borders="true"
                      :remote-operations="false"
                      :column-min-width="50"
                      :show-row-lines="true"
                      :word-wrap-enabled="false"
                      :row-alternation-enabled="false"
                      :allow-column-reordering="false"
                      :allow-column-resizing="false"
                      :column-auto-width="true"
                      column-resizing-mode="widget"
                      height="18vh"
                    >
                      <DxEditing
                        :allow-updating="false"
                        :allow-adding="false"
                        mode="cell"
                        :allow-deleting="false"
                        :use-icons="true"
                      />

                      <DxPaging :enabled="false" />

                      <DxExport
                        :enabled="false"
                        :allow-export-selected-data="false"
                      />
                      <DxColumnFixing :enabled="true" />
                      <DxColumnChooser :enabled="false" />
                      <DxGroupPanel :visible="false" />
                      <DxHeaderFilter :visible="false" />
                      <DxFilterRow :visible="false" />
                      <DxFilterPanel :visible="false" />
                      <DxGrouping :auto-expand-all="false" />

                      <DxColumn
                        :width="135"
                        data-field="R_KAYNAKKODU"
                        caption="Kod"
                        :allow-editing="false"
                        :visible="true"
                      />
                      <DxColumn
                        data-field="AD"
                        caption="Ad"
                        :allow-editing="false"
                        :visible="true"
                      />

                      <DxColumn
                        :width="125"
                        data-field="R_MIKTAR0"
                        caption="Kul. Miktar"
                        data-type="number"
                        format="#,##0"
                        :allow-editing="false"
                        :visible="true"
                      />
                      <DxColumn
                        :width="90"
                        data-field="STOK"
                        caption="Stok"
                        data-type="number"
                        format="#,##0"
                        :allow-editing="false"
                        :visible="true"
                      />
                      <DxColumn
                        :width="75"
                        data-field="BR"
                        caption="Birim"
                        :allow-editing="false"
                        :visible="true"
                      />
                      <DxColumn
                        data-field="DEPO"
                        caption="Depo"
                        :allow-editing="false"
                        :visible="true"
                      />

                      <DxColumn
                        data-field="ADRES"
                        caption="Adres"
                        :allow-editing="false"
                        :visible="true"
                      />
                    </DxDataGrid>
                  </div>
                </div>
              </div>
              <div class="vx-col w-full lg:w-2/12">
                <div class="vx-row">
                  <div class="vx-col w-full">
                    <small> Durum:</small>
                    <vs-textarea
                      style="color: red"
                      disabled
                      rows="2"
                      v-model="requestModel.STATU"
                    />
                  </div>
                </div>
                <div class="vx-row mt-1">
                  <div class="vx-col w-full mt-1">
                    <vs-button
                      style="height: 60px"
                      color="#5AA3EF"
                      class="w-full"
                      @click="isEmriBaslatBitir()"
                    >
                      İş Emri Başlat / Bitir
                    </vs-button>
                  </div>
                </div>
                <div class="vx-row mt-3">
                  <div class="vx-col w-full">
                    <vs-button
                      style="height: 60px"
                      class="w-full"
                      color="warning"
                      @click="vardiyaBaslatBitir()"
                    >
                      Vardiya Başlat / Bitir
                    </vs-button>
                  </div>
                </div>
                <div class="vx-row mt-3">
                  <div class="vx-col w-full">
                    <vs-button
                      style="height: 60px"
                      color="success"
                      class="w-full"
                      @click="uretimGiris()"
                    >
                      Üretim Giriş
                    </vs-button>
                  </div>
                </div>
                <div class="vx-row mt-3">
                  <div class="vx-col w-full">
                    <vs-button
                      style="height: 60px"
                      color="black"
                      class="w-full"
                      @click="uretimFireRapor()"
                    >
                      Üretim / Fire Raporu
                    </vs-button>
                  </div>
                </div>
                <div class="vx-row mt-3">
                  <div class="vx-col w-full">
                    <vs-button
                      style="height: 60px"
                      color="danger"
                      class="w-full"
                      @click="ekranTemizle()"
                    >
                      Ekranı Temizle
                    </vs-button>
                  </div>
                </div>
                <div class="vx-row mt-3">
                  <div class="vx-col w-full">
                    <vs-button
                      style="height: 60px"
                      color="dark"
                      class="w-full"
                      @click="kalitePage()"
                    >
                      Kalite Veri Giriş
                    </vs-button>
                  </div>
                </div>
                <div class="vx-row mt-3">
                  <div class="vx-col w-full">
                    <vs-button
                      style="height: 60px"
                      color="warning"
                      class="w-full"
                      @click="etiketleriGoruntule()"
                    >
                      Etiket İşlemleri
                    </vs-button>
                  </div>
                </div>
                <div class="vx-row mt-3">
                  <div class="vx-col w-full">
                    <vs-button
                      style="height: 60px"
                      color="blue"
                      class="w-full"
                      @click="() => (digerPopup = true)"
                    >
                      DİĞER
                    </vs-button>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <vs-popup
            style="z-index: 50 !important"
            class="holamundo"
            title="Operator Sayısı"
            :active.sync="operatorPop"
          >
            <div class="vx-row mb-5">
              <div class="vx-col w-full lg:w-9/12">
                <vs-input
                  class="w-full"
                  type="number"
                  label="Operator Sayısı"
                  v-model="requestModel.OPRTSAYI"
                />
              </div>
              <div class="vx-col w-full lg:w-3/12 mt-2">
                <vs-button
                  color="danger"
                  icon="icon-print"
                  icon-pack="feather"
                  class="w-full mt-5"
                  @click="isEmriBaslatBitir()"
                  >Devam Et
                </vs-button>
              </div>
            </div>
          </vs-popup>
          <vs-popup
            style="z-index: 50 !important"
            class="holamundo"
            title="Operator Sayısı"
            :active.sync="operatorPopVardiya"
          >
            <div class="vx-row mb-5">
              <div class="vx-col w-full lg:w-9/12">
                <vs-input
                  class="w-full"
                  type="number"
                  label="Operator Sayısı"
                  v-model="requestModel.OPRTSAYI"
                />
              </div>
              <div class="vx-col w-full lg:w-3/12 mt-2">
                <vs-button
                  color="danger"
                  icon="icon-print"
                  icon-pack="feather"
                  class="w-full mt-5"
                  @click="vardiyaBaslatBitir()"
                  >Vardiya Başlat
                </vs-button>
              </div>
            </div>
          </vs-popup>
          <vs-popup
            style="z-index: 50 !important"
            class="holamundo"
            title="Duruş Seçim"
            :active.sync="durusPop"
          >
            <div class="vx-row mb-2">
              <div class="vx-col w-full">
                <label for="">Açıklama</label>
                <vs-textarea
                  height="120px"
                  placeholder=""
                  v-model="durusAciklama"
                />
              </div>
            </div>
            <div class="vx-row mb-5">
              <div class="vx-col w-full">
                <div class="grid grid-cols-4 gap-2">
                  <div v-for="(item, index) in durusTipleri" :key="index">
                    <vs-button
                      style="height: 90px"
                      color="danger"
                      class="w-full"
                      @click="sendDurus(item)"
                    >
                      {{ item.AD }}
                    </vs-button>
                  </div>
                </div>
              </div>
            </div>
          </vs-popup>
          <vs-popup
            style="z-index: 50 !important"
            class="holamundo"
            title="Üretim Bildir 1"
            :active.sync="form1Modal"
          >
            <div
              class="vx-row"
              :style="`margin:0px;border-radius: 10px;border: 10px solid ${form1Color};`"
            >
              <div class="vx-col w-full p-3">
                <div class="vx-row mb-2">
                  <div class="vx-col w-full">
                    <small for="">Barkod Okut</small>
                    <vx-input-group
                      class="mb-base"
                      prependClasses="border border-solid border-grey border-r-0"
                    >
                      <template slot="prepend">
                        <div class="prepend-text" @click="formSearch()">
                          <a class="flex items-center text-sm">
                            <feather-icon
                              icon="SearchIcon"
                              svgClasses="w-5 h-5"
                            />
                          </a>
                        </div>
                      </template>
                      <vs-input
                        placeholder="Barkod"
                        v-model="form1Barcode"
                        icon-no-border
                        class="w-full"
                        @keyup.enter="formSearch()"
                      />
                    </vx-input-group>
                  </div>
                </div>

                <div class="vx-row mb-2">
                  <div class="vx-col w-full">
                    <div class="vx-row mb-1">
                      <div class="vx-col lg:w-2/12">
                        <h4>Ürün:</h4>
                      </div>
                      <div class="vx-col lg:w-3/12">
                        <h4>{{ form1LastRead.KOD }}</h4>
                      </div>
                      <div class="vx-col lg:w-6/12">
                        <h4>{{ form1LastRead.AD }}</h4>
                      </div>
                    </div>
                    <div class="vx-row mb-1">
                      <div class="vx-col lg:w-2/12">
                        <h4>Seri No:</h4>
                      </div>
                      <div class="vx-col lg:w-3/12">
                        <h4>{{ form1LastRead.SERINO }}</h4>
                      </div>
                    </div>
                    <div class="vx-row mb-1">
                      <div class="vx-col lg:w-2/12">
                        <h4>Şase No:</h4>
                      </div>
                      <div class="vx-col lg:w-3/12">
                        <h4>{{ form1LastRead.SASENO }}</h4>
                      </div>
                    </div>
                    <div class="vx-row mb-1">
                      <div class="vx-col lg:w-2/12">
                        <h4>Miktar:</h4>
                      </div>
                      <div class="vx-col lg:w-3/12">
                        <h4>{{ formatTamSayi(form1LastRead.MIK) }}</h4>
                      </div>
                    </div>
                    <div class="vx-row mb-1">
                      <div class="vx-col lg:w-2/12">
                        <h4>Müşteri:</h4>
                      </div>
                      <div class="vx-col lg:w-3/12">
                        <h4>{{ form1LastRead.CHKODU }}</h4>
                      </div>
                      <div class="vx-col lg:w-6/12">
                        <h4>{{ form1LastRead.CHADI }}</h4>
                      </div>
                    </div>
                  </div>
                </div>
                <div class="vx-row mt-2 mb-2">
                  <div class="vx-col lg:w-4/12">
                    <h2>Okutulanlar: {{ form1List.length }}</h2>
                  </div>
                  <div class="vx-col lg:w-4/12"></div>
                  <div class="vx-col lg:w-2/12">
                    <vs-button
                      color="success"
                      class="w-full"
                      @click="form1Onayla()"
                    >
                      ONAYLA
                    </vs-button>
                  </div>
                  <div class="vx-col lg:w-2/12">
                    <vs-button
                      color="danger"
                      class="w-full"
                      @click="closeModal()"
                    >
                      ÇIKIŞ
                    </vs-button>
                  </div>
                </div>
              </div>
            </div>
          </vs-popup>
          <vs-popup
            style="z-index: 60 !important; background-color: azure"
            class="holamundo"
            title="Alt Malzeme Doğrula"
            :active.sync="form1AltModal"
          >
            <div
              class="vx-row"
              :style="`margin:0px;border-radius: 10px;border: 10px solid ${form1AltColor};`"
            >
              <div class="vx-col w-full p-3">
                <div class="vx-row mb-2">
                  <div class="vx-col w-full">
                    <h4>Kodlar: {{ form1AltKodlar }}</h4>
                  </div>
                </div>

                <div class="vx-row mb-2">
                  <div class="vx-col w-full">
                    <small for="">Barkod Okut</small>
                    <vx-input-group
                      class="mb-base"
                      prependClasses="border border-solid border-grey border-r-0"
                    >
                      <template slot="prepend">
                        <div class="prepend-text" @click="form1AltSearch()">
                          <a class="flex items-center text-sm">
                            <feather-icon
                              icon="SearchIcon"
                              svgClasses="w-5 h-5"
                            />
                          </a>
                        </div>
                      </template>
                      <vs-input
                        placeholder="Barkod"
                        v-model="form1AltBarcode"
                        icon-no-border
                        class="w-full"
                        @keyup.enter="form1AltSearch()"
                      />
                    </vx-input-group>
                  </div>
                </div>

                <div class="vx-row mb-2">
                  <div class="vx-col w-full">
                    <h2>Okutulacak: {{ formatTamSayi(form1AltToplam) }}</h2>
                  </div>
                </div>
                <div class="vx-row mb-2">
                  <div class="vx-col w-full">
                    <h2>
                      Okutulanlar: {{ formatTamSayi(form1AltToplamOnay) }}
                    </h2>
                  </div>
                </div>
                <div class="vx-row mt-2 mb-2">
                  <div class="vx-col lg:w-4/12"></div>
                  <div class="vx-col lg:w-4/12"></div>
                  <div class="vx-col lg:w-2/12"></div>
                  <div class="vx-col lg:w-2/12">
                    <vs-button
                      color="danger"
                      class="w-full"
                      @click="closeAltModal()"
                    >
                      KAPAT
                    </vs-button>
                  </div>
                </div>
              </div>
            </div>
          </vs-popup>
          <vs-popup
            style="z-index: 50 !important"
            class="holamundo"
            title="Üretim Bildir 2"
            :active.sync="form2SelectModal"
          >
            <div class="vx-row mb-2">
              <div class="vx-col w-full" style="text-align: center">
                <h2>Üretim Bilgilerinizi Giriniz..</h2>
              </div>
            </div>
            <div class="vx-row mt-3 mb-5">
              <div class="vx-col w-full">
                <div class="vx-row mb-1">
                  <div class="vx-col lg:w-2/12">
                    <h4>MPSNO:</h4>
                  </div>
                  <div class="vx-col lg:w-3/12">
                    <h4>{{ form2SelectedRow.EVRAKNO }}</h4>
                  </div>
                </div>
                <hr />
                <div class="vx-row mb-1">
                  <div class="vx-col lg:w-2/12">
                    <h4>KOD:</h4>
                  </div>
                  <div class="vx-col lg:w-3/12">
                    <h4>{{ form2SelectedRow.KOD }}</h4>
                  </div>
                  <div class="vx-col lg:w-6/12">
                    <h4>{{ form2SelectedRow.AD }}</h4>
                  </div>
                </div>
                <hr />
                <div class="vx-row mb-1">
                  <div class="vx-col lg:w-2/12">
                    <h4>ŞASE:</h4>
                  </div>
                  <div class="vx-col lg:w-3/12">
                    <h4>{{ form2SelectedRow.SASENO }}</h4>
                  </div>
                </div>
              </div>
            </div>
            <div class="vx-row mt-3 mb-5">
              <div class="vx-col lg:w-4/12">
                <vs-input
                  label="Miktar"
                  type="number"
                  step="1"
                  v-model="form2Miktar"
                  class="w-full"
                />
              </div>
            </div>
            <div class="vx-row mt-5">
              <div class="vx-col w-full lg:w-3/12"></div>
              <div class="vx-col w-full lg:w-3/12"></div>
              <div class="vx-col w-full lg:w-3/12">
                <vs-button
                  color="success"
                  class="w-full"
                  @click="form2Onayla()"
                >
                  ONAYLA
                </vs-button>
              </div>
              <div class="vx-col w-full lg:w-3/12">
                <vs-button color="danger" class="w-full" @click="closeModal()">
                  ÇIKIŞ
                </vs-button>
              </div>
            </div>
          </vs-popup>
          <!-- İş emri Seçim -->
          <vs-popup
            style="z-index: 50 !important"
            class="holamundo"
            title="İş Emri Seçimi"
            :active.sync="jobsPopup"
            fullscreen
          >
            <div class="vx-row mb-2" style="height: 50vh">
              <div class="vx-col w-full">
                <b-tabs v-model="tabIndex">
                  <b-tab title="İş Listesi" active>
                    <div class="vx-row mt-2">
                      <div class="vx-col">
                        <DxDataGrid
                          :data-source="jobSource"
                          :show-borders="true"
                          :remote-operations="false"
                          :column-min-width="50"
                          :show-row-lines="true"
                          :word-wrap-enabled="false"
                          :row-alternation-enabled="false"
                          :allow-column-reordering="false"
                          :allow-column-resizing="false"
                          :column-auto-width="true"
                          column-resizing-mode="widget"
                          height="40vh"
                        >
                          <DxEditing
                            :allow-updating="false"
                            :allow-adding="false"
                            mode="cell"
                            :allow-deleting="false"
                            :use-icons="true"
                          />

                          <DxPaging :enabled="true" />
                          <DxPager
                            :show-page-size-selector="true"
                            :allowed-page-sizes="pageSizes"
                            :show-info="true"
                          />
                          <DxExport
                            :enabled="false"
                            :allow-export-selected-data="false"
                          />

                          <DxColumn
                            :width="105"
                            data-field="SATIRNO"
                            caption="Sıra No"
                            :allow-editing="false"
                            :visible="true"
                            :allow-sorting="false"
                          />
                          <DxColumn
                            :width="105"
                            data-field="MPSNO"
                            caption="Mps No"
                            :allow-editing="false"
                            :visible="true"
                            :allow-sorting="false"
                          />
                          <DxColumn
                            :width="120"
                            :fixed="true"
                            caption="Durum"
                            cellTemplate="StatuTemplate"
                          ></DxColumn>

                          <template #StatuTemplate="{ data }">
                            <div class="flex flex-wrap">
                              <b-badge
                                pill
                                variant="danger"
                                v-if="data.data.DURUM == 0"
                              >
                                ÇALIŞMIYOR
                              </b-badge>
                              <b-badge
                                pill
                                variant="success"
                                v-if="data.data.DURUM == 1"
                              >
                                ÇALIŞIYOR
                              </b-badge>
                            </div>
                          </template>
                          <DxColumn
                            :width="120"
                            data-field="KOD"
                            caption="Kod"
                            :allow-editing="false"
                            :allow-sorting="false"
                            :visible="true"
                          />

                          <DxColumn
                            data-field="MKOD"
                            caption="Müş.Kod"
                            :allow-editing="false"
                            :allow-sorting="false"
                            :visible="true"
                          />
                          <DxColumn
                            data-field="AD"
                            caption="Ad"
                            :allow-editing="false"
                            :allow-sorting="false"
                            :visible="true"
                          />
                          <DxColumn
                            :width="75"
                            data-field="VRDURT"
                            caption="Vr Urt"
                            data-type="number"
                            format="#,##0"
                            :allow-editing="false"
                            :allow-sorting="false"
                            :visible="true"
                          />
                          <DxColumn
                            :width="75"
                            data-field="MPSMIK"
                            caption="Mps Mik"
                            data-type="number"
                            format="#,##0"
                            :allow-editing="false"
                            :allow-sorting="false"
                            :visible="true"
                          />

                          <DxColumn
                            :width="75"
                            data-field="URTMIK"
                            caption="Urt Mik"
                            data-type="number"
                            format="#,##0"
                            :allow-editing="false"
                            :allow-sorting="false"
                            :visible="true"
                          />
                          <DxColumn
                            :width="75"
                            data-field="BAK"
                            caption="Bakiye"
                            data-type="number"
                            format="#,##0"
                            :allow-editing="false"
                            :allow-sorting="false"
                            :visible="true"
                          />
                          <DxColumn
                            data-field="ACK"
                            caption="Açıklama"
                            :allow-editing="false"
                            :allow-sorting="false"
                            :visible="true"
                          />

                          <DxColumn
                            :width="120"
                            :fixed="true"
                            caption="İşlemler"
                            fixedPosition="right"
                            cellTemplate="KartTemplate"
                          ></DxColumn>

                          <template #KartTemplate="{ data }">
                            <div class="flex flex-wrap">
                              <vs-button
                                :disabled="requestModel.DURUM != ''"
                                class="w-full"
                                style="padding: 2px"
                                size="sm"
                                color="success"
                                @click="selectJob(data.data)"
                                >Seç
                              </vs-button>
                            </div>
                          </template>
                        </DxDataGrid>
                      </div>
                    </div>
                  </b-tab>
                  <b-tab title="Tüm İş Emirleri">
                    <div class="vx-row mt-2">
                      <div class="vx-col lg:w-3/12">
                        <vs-input
                          v-model="allJobBarcode"
                          label="Bul"
                          class="w-full"
                        >
                        </vs-input>
                      </div>
                      <div class="vx-col lg:w-2/12 mt-2">
                        <vs-button @click="jobSearch()" class="w-full mt-6">
                          Bul
                        </vs-button>
                      </div>
                      <div class="vx-col lg:w-7/12"></div>
                    </div>
                    <div class="vx-row mt-2">
                      <div class="vx-col">
                        <DxDataGrid
                          :data-source="allJobSource"
                          :show-borders="true"
                          :remote-operations="false"
                          :column-min-width="50"
                          :show-row-lines="true"
                          :word-wrap-enabled="false"
                          :row-alternation-enabled="false"
                          :allow-column-reordering="false"
                          :allow-column-resizing="false"
                          :column-auto-width="true"
                          column-resizing-mode="widget"
                          height="40vh"
                        >
                          <DxEditing
                            :allow-updating="false"
                            :allow-adding="false"
                            mode="cell"
                            :allow-deleting="false"
                            :use-icons="true"
                          />

                          <DxPaging :enabled="true" />
                          <DxPager
                            :show-page-size-selector="true"
                            :allowed-page-sizes="pageSizes"
                            :show-info="true"
                          />
                          <DxExport
                            :enabled="false"
                            :allow-export-selected-data="false"
                          />
                          <DxColumnFixing :enabled="false" />
                          <DxColumnChooser :enabled="false" />
                          <DxGroupPanel :visible="false" />
                          <DxHeaderFilter :visible="false" />
                          <DxFilterRow :visible="false" />
                          <DxFilterPanel :visible="false" />
                          <DxGrouping :auto-expand-all="false" />

                          <DxColumn
                            :width="105"
                            data-field="MPSNO"
                            caption="MPS No"
                            :allow-editing="false"
                            :visible="true"
                            :allow-sorting="false"
                          />
                          <DxColumn
                            :width="120"
                            data-field="KOD"
                            caption="Kod"
                            :allow-editing="false"
                            :visible="true"
                            :allow-sorting="false"
                          />
                          <DxColumn
                            data-field="AD"
                            caption="Ad"
                            :allow-editing="false"
                            :visible="true"
                            :allow-sorting="false"
                          />
                          <DxColumn
                            :width="105"
                            data-field="PLN"
                            caption="Baskı Say."
                            :allow-editing="false"
                            :visible="true"
                            :allow-sorting="false"
                          />

                          <DxColumn
                            :width="120"
                            data-field="TOPMPSMIK"
                            caption="Top Mps Mik"
                            data-type="number"
                            format="#,##0"
                            :allow-editing="false"
                            :visible="true"
                            :allow-sorting="false"
                          />

                          <DxColumn
                            :width="120"
                            data-field="TOPURTMIK"
                            caption="Top Urt Mik"
                            data-type="number"
                            format="#,##0"
                            :allow-editing="false"
                            :visible="true"
                            :allow-sorting="false"
                          />
                          <DxColumn
                            :width="90"
                            data-field="URT"
                            caption="Urt Mik"
                            data-type="number"
                            format="#,##0"
                            :allow-editing="false"
                            :visible="true"
                            :allow-sorting="false"
                          />

                          <DxColumn
                            :width="120"
                            :fixed="true"
                            caption="İşlemler"
                            fixedPosition="right"
                            cellTemplate="KartTemplate"
                          ></DxColumn>

                          <template #KartTemplate="{ data }">
                            <div class="flex flex-wrap">
                              <vs-button
                                :disabled="requestModel.DURUM != ''"
                                class="w-full"
                                style="padding: 2px"
                                size="sm"
                                color="success"
                                @click="selectJob(data.data)"
                                >Seç
                              </vs-button>
                            </div>
                          </template>
                        </DxDataGrid>
                      </div>
                    </div>
                  </b-tab>
                </b-tabs>
              </div>
            </div>
          </vs-popup>
        </div>
      </b-tab>

      <b-tab title="Ürt/Fire Rapor">
        <div class="vx-row mt-3">
          <div class="vx-col w-full">
            <rapor-Screen @some-event="backButton" />
          </div>
        </div>
      </b-tab>
      <b-tab title="Kalite Planı" title-link-class="disabled-tab">
        <div class="vx-row mt-2">
          <div class="vx-col w-full lg:w-1/12">
            <vs-button
              block
              @click="backButton()"
              color="dark"
              class="w-full"
              size="small"
              icon-pack="feather"
              icon="icon-arrow-left"
            >
              Geri
            </vs-button>
          </div>
        </div>
        <div class="vx-row mt-2" v-if="kaliteModel">
          <div class="vx-col w-full">
            <kalite-Plan
              @some-event="backButton"
              :makine="kaliteModel"
              :mps="kaliteMPS"
              :ikaz="kaliteIkaz"
            />
          </div>
        </div>
      </b-tab>
      <b-tab title="Kalite Rapor" title-link-class="disabled-tab">
        <div class="vx-row mt-2">
          <div class="vx-col w-full lg:w-1/12">
            <vs-button
              block
              @click="backButton()"
              color="dark"
              class="w-full"
              size="small"
              icon-pack="feather"
              icon="icon-arrow-left"
            >
              Geri
            </vs-button>
          </div>
        </div>
        <div class="vx-row mt-2" v-if="kaliteRaporModel">
          <div class="vx-col w-full">
            <kalite-Rapor
              @some-event="backButton"
              :makine="kaliteRaporModel"
              :mps="kaliteRaporMPS"
            />
          </div>
        </div>
      </b-tab>
      <b-tab title="Ürün Ağacı" title-link-class="disabled-tab">
        <div class="vx-row mt-2">
          <div class="vx-col w-full lg:w-1/12">
            <vs-button
              block
              @click="backButton()"
              color="dark"
              class="w-full"
              size="small"
              icon-pack="feather"
              icon="icon-arrow-left"
            >
              Geri
            </vs-button>
          </div>
        </div>
        <div class="vx-row mt-2" v-if="urunAgaciMakine">
          <div class="vx-col w-full">
            <urun-agaci
              @some-event="backButton"
              :makine="urunAgaciMakine"
              :mps="urunAgaciMps"
            />
          </div>
        </div>
      </b-tab>
      <b-tab title="Plaka Bölme" title-link-class="disabled-tab">
        <div class="vx-row mt-2">
          <div class="vx-col w-full lg:w-1/12">
            <vs-button
              block
              @click="backButton()"
              color="dark"
              class="w-full"
              size="small"
              icon-pack="feather"
              icon="icon-arrow-left"
            >
              Geri
            </vs-button>
          </div>
        </div>
        <div class="vx-row mt-2">
          <div class="vx-col w-full">
            <plaka-bolme @some-event="backButton" />
          </div>
        </div>
      </b-tab>
      <b-tab title="Red Bildirimi" title-link-class="disabled-tab">
        <div class="vx-row mt-2">
          <div class="vx-col w-full lg:w-1/12">
            <vs-button
              block
              @click="backButton()"
              color="dark"
              class="w-full"
              size="small"
              icon-pack="feather"
              icon="icon-arrow-left"
            >
              Geri
            </vs-button>
          </div>
        </div>
        <div class="vx-row mt-2">
          <div class="vx-col w-full">
            <red-bildirimi @some-event="backButton" />
          </div>
        </div>
      </b-tab>
      <b-tab title="Üretim Bildirimi" title-link-class="disabled-tab">
        <div class="vx-row mt-2">
          <div class="vx-col w-full lg:w-1/12">
            <vs-button
              block
              @click="backButton()"
              color="dark"
              class="w-full"
              size="small"
              icon-pack="feather"
              icon="icon-arrow-left"
            >
              Geri
            </vs-button>
          </div>
        </div>
        <div class="vx-row mt-2" v-if="uretimMakine">
          <div class="vx-col w-full">
            <uretim-Bildirimi
              @some-event="backButton"
              :makine="uretimMakine"
              :mps="uretimMps"
            />
          </div>
        </div>
      </b-tab>
      <b-tab title="Etiket Bölme" title-link-class="disabled-tab">
        <div class="vx-row mt-2">
          <div class="vx-col w-full lg:w-1/12">
            <vs-button
              block
              @click="backButton()"
              color="dark"
              class="w-full"
              size="small"
              icon-pack="feather"
              icon="icon-arrow-left"
            >
              Geri
            </vs-button>
          </div>
        </div>
        <div class="vx-row mt-2" v-if="bolmeEtiket">
          <div class="vx-col w-full">
            <etiket-bolme @some-event="backButton" :makine="bolmeEtiket" />
          </div>
        </div>
      </b-tab>
      <b-tab title="Etiket" title-link-class="disabled-tab">
        <div class="vx-row mt-2">
          <div class="vx-col w-full lg:w-1/12">
            <vs-button
              block
              @click="backButton()"
              color="dark"
              class="w-full"
              size="small"
              icon-pack="feather"
              icon="icon-arrow-left"
            >
              Geri
            </vs-button>
          </div>
        </div>
        <div class="vx-row mt-2" v-if="kucukEtiketTezgah">
          <div class="vx-col w-full">
            <kucuk-etiket
              @some-event="backButton"
              :makine="kucukEtiketTezgah"
              :mps="kucukEtiketMps"
              :veri="kucukEtiketVeri"
            />
          </div>
        </div>
      </b-tab>
      <b-tab title="Etiket Gor" title-link-class="disabled-tab">
        <div class="vx-row mt-2">
          <div class="vx-col w-full lg:w-1/12">
            <vs-button
              block
              @click="backButton()"
              color="dark"
              class="w-full"
              size="small"
              icon-pack="feather"
              icon="icon-arrow-left"
            >
              Geri
            </vs-button>
          </div>
        </div>
        <div class="vx-row mt-2" v-if="etiketGoruntuleTezgah">
          <div class="vx-col w-full">
            <etiket-goruntule
              @some-event="backButton"
              :makine="etiketGoruntuleTezgah"
            />
          </div>
        </div>
      </b-tab>
      <b-tab title="Ürün Bul" title-link-class="disabled-tab">
        <div class="vx-row mt-2">
          <div class="vx-col w-full lg:w-1/12">
            <vs-button
              block
              @click="backButton()"
              color="dark"
              class="w-full"
              size="small"
              icon-pack="feather"
              icon="icon-arrow-left"
            >
              Geri
            </vs-button>
          </div>
        </div>
        <div class="vx-row mt-2">
          <div class="vx-col w-full" v-if="urunBulTransferTezgah">
            <urun-bul
              @some-event="backButton"
              :makine="urunBulTransferTezgah"
              :veri="urunBulTransferSatirlar"
            />
          </div>
        </div>
      </b-tab>
      <b-tab title="İs Emri" title-link-class="disabled-tab">
        <div class="vx-row mt-2">
          <div class="vx-col w-full lg:w-1/12">
            <vs-button
              block
              @click="backButton()"
              color="dark"
              class="w-full"
              size="small"
              icon-pack="feather"
              icon="icon-arrow-left"
            >
              Geri
            </vs-button>
          </div>
        </div>
        <div class="vx-row mt-2">
          <div class="vx-col w-full" v-if="isEmriDetayMakine">
            <is-emri-detay
              @some-event="backButton"
              :makine="isEmriDetayMakine"
              :veri="isEmriDetayMps"
            />
          </div>
        </div>
      </b-tab>
      <b-tab title="Sis. Etk." title-link-class="disabled-tab">
        <div class="vx-row mt-2">
          <div class="vx-col w-full lg:w-1/12">
            <vs-button
              block
              @click="backButton()"
              color="dark"
              class="w-full"
              size="small"
              icon-pack="feather"
              icon="icon-arrow-left"
            >
              Geri
            </vs-button>
          </div>
        </div>
        <div class="vx-row mt-2">
          <div class="vx-col w-full" v-if="etiketYazdirmaMakine">
            <etiket-yazdirma
              @some-event="backButton"
              :makine="etiketYazdirmaMakine"
            />
          </div>
        </div>
      </b-tab>

      <b-tab title="Otonom" title-link-class="disabled-tab">
        <div class="vx-row mt-2">
          <div class="vx-col w-full lg:w-1/12">
            <vs-button
              block
              @click="backButton()"
              color="dark"
              class="w-full"
              size="small"
              icon-pack="feather"
              icon="icon-arrow-left"
            >
              Geri
            </vs-button>
          </div>
        </div>
        <div class="vx-row mt-2">
          <div class="vx-col w-full" v-if="otobakimMakine">
            <otonom-bakim
              @some-event="backButton"
              :makine="otobakimMakine"
              :veri="otobakimMps"
              :degerler="otobakimBilgi"
            />
          </div>
        </div>
      </b-tab>
      <b-tab title="Tashih" title-link-class="disabled-tab">
        <div class="vx-row mt-2">
          <div class="vx-col w-full lg:w-1/12">
            <vs-button
              block
              @click="backButton()"
              color="dark"
              class="w-full"
              size="small"
              icon-pack="feather"
              icon="icon-arrow-left"
            >
              Geri
            </vs-button>
          </div>
        </div>
        <div class="vx-row mt-2" v-if="tahsisMakine">
          <div class="vx-col w-full">
            <tahsis-ekrani @some-event="backButton" :makine="tahsisMakine" />
          </div>
        </div>
      </b-tab>
    </b-tabs>
    <vs-popup title="Malzeme Transfer" :active.sync="malzemePopup">
      <div class="vx-row mt-2 mb-6">
        <div class="vx-col w-full lg:w-7/12">
          <div class="vx-row">
            <div class="vx-col w-full">
              <small for="">Barkod Okut</small>
              <vx-input-group
                class="mb-base"
                prependClasses="border border-solid border-grey border-r-0"
              >
                <template slot="prepend">
                  <div class="prepend-text" @click="malzemeListele()">
                    <a class="flex items-center text-sm">
                      <feather-icon icon="SearchIcon" svgClasses="w-5 h-5" />
                    </a>
                  </div>
                </template>
                <vs-input
                  placeholder="Barkod"
                  v-model="malzemeForm.barcode"
                  icon-no-border
                  class="w-full"
                  @keyup.enter="malzemeListele()"
                />
              </vx-input-group>
            </div>
          </div>
          <div class="vx-row">
            <div class="vx-col w-full">
              <small for="">Malzeme Kod</small>
              <vs-input
                v-model="malzemeForm.malzKod"
                style="color: red"
                disabled
                class="w-full"
              ></vs-input>
            </div>
          </div>
          <div class="vx-row">
            <div class="vx-col w-full">
              <small for="">Malzeme Ad</small>
              <vs-input
                v-model="malzemeForm.malzAd"
                disabled
                style="color: red"
                class="w-full"
              ></vs-input>
            </div>
          </div>
          <div class="vx-row">
            <div class="vx-col w-full">
              <small for="">Seri No</small>
              <vs-input
                v-model="malzemeForm.seriNo"
                disabled
                class="w-full"
                style="color: red"
              ></vs-input>
            </div>
          </div>
          <div class="vx-row">
            <div class="vx-col w-full">
              <small for="">Lot No</small>
              <vs-input
                v-model="malzemeForm.lotNo"
                disabled
                class="w-full"
                style="color: red"
              ></vs-input>
            </div>
          </div>
          <div class="vx-row">
            <div class="vx-col w-full">
              <small for="">Aşama Kod</small>
              <vs-input
                v-model="malzemeForm.asamaKod"
                disabled
                style="color: red"
                class="w-full"
              ></vs-input>
            </div>
          </div>
          <div class="vx-row">
            <div class="vx-col w-full">
              <small for="">Miktar</small>
              <vs-input
                v-model="malzemeForm.miktar"
                disabled
                type="number"
                class="w-full"
              ></vs-input>
            </div>
          </div>
        </div>
        <div class="vx-col w-full lg:w-1/12"></div>
        <div class="vx-col w-full lg:w-4/12">
          <vs-button
            style="height: 60px"
            color="success"
            class="w-full"
            @click="malzemeTransferSend()"
            >Malzeme Transfer Et
          </vs-button>
        </div>
      </div>
    </vs-popup>
    <vs-popup
      class="fullscreen"
      title="Diğer Butonlar"
      :active.sync="digerPopup"
    >
      <div class="vx-row mt-2 mb-6">
        <div class="vx-col w-full lg:w-2/12">
          <vs-button
            style="height: 60px"
            color="danger"
            class="w-full"
            @click="malzemeTransfer()"
            >Malzeme Transfer
          </vs-button>
        </div>
        <div class="vx-col w-full lg:w-2/12">
          <vs-button
            style="height: 60px"
            color="danger"
            class="w-full"
            @click="urunAgaciGetir()"
            >Ürün Ağacı Gör
          </vs-button>
        </div>
        <div class="vx-col w-full lg:w-2/12">
          <vs-button
            style="height: 60px"
            color="danger"
            class="w-full"
            @click="plakaBolmeMethod()"
            >Plaka Bölme
          </vs-button>
        </div>
        <div class="vx-col w-full lg:w-2/12">
          <vs-button
            style="height: 60px"
            color="danger"
            class="w-full"
            @click="redBildirimMethod()"
            >Red Bildirimi Dep. Depoya Transfer
          </vs-button>
        </div>
        <div class="vx-col w-full lg:w-2/12">
          <vs-button
            style="height: 60px"
            color="danger"
            class="w-full"
            @click="etiketBolmeMethod()"
            >Etiket Bölme
          </vs-button>
        </div>
        <div class="vx-col w-full lg:w-2/12">
          <vs-button
            style="height: 60px"
            color="danger"
            class="w-full"
            @click="kucukEtiketYazdir()"
            >Küçük Etiket Yazdır
          </vs-button>
        </div>
      </div>
      <div class="vx-row mt-2 mb-6">
        <div class="vx-col w-full lg:w-2/12">
          <vs-button
            style="height: 60px"
            color="dark"
            class="w-full"
            @click="kaliteRapor()"
          >
            Kalite Rapor
          </vs-button>
        </div>
        <div class="vx-col w-full lg:w-2/12">
          <vs-button
            style="height: 60px"
            color="dark"
            class="w-full"
            @click="urunBulTransfer()"
          >
            Ürün Bul Transfer Et
          </vs-button>
        </div>
        <div class="vx-col w-full lg:w-2/12">
          <vs-button
            style="height: 60px"
            color="dark"
            class="w-full"
            @click="etiketYazdirmaSayfasi()"
          >
            Sistem Etiket Yazdırma
          </vs-button>
        </div>
        <div class="vx-col w-full lg:w-2/12">
          <vs-button
            style="height: 60px"
            color="dark"
            class="w-full"
            @click="tahsisMethod()"
          >
            Tashih
          </vs-button>
        </div>
        <div class="vx-col w-full lg:w-2/12">
          <vs-button
            style="height: 60px"
            color="dark"
            class="w-full"
            @click="extruderYanFireBildirMethod()"
          >
            Extrüder Yan Fire Bildir
          </vs-button>
        </div>
        <div class="vx-col w-full lg:w-2/12">
          <vs-button
            style="height: 60px"
            color="dark"
            class="w-full"
            @click="fireGirisMethod()"
          >
            Kenar Fire Giriş
          </vs-button>
        </div>
      </div>
      <div class="vx-row mt-2 mb-6">
        <div class="vx-col w-full lg:w-2/12">
          <vs-button
            style="height: 60px"
            color="danger"
            class="w-full"
            @click="extruderHammaddeGirisiMethod()"
            >Extrüder Hammadde Giriş
          </vs-button>
        </div>
        <div class="vx-col w-full lg:w-2/12">
          <vs-button
            style="height: 60px"
            color="danger"
            class="w-full"
            @click="isEmriMalzemeRevizyonMethod()"
            >İş Emri Malzeme Revizyon
          </vs-button>
        </div>
      </div>
    </vs-popup>

    <vs-popup
      class="holamundo"
      title="Extrüder Yan Fire Bildir"
      :active.sync="extruderYanFireBildirPopup"
    >
      <div class="vx-row mt-2 mb-2">
        <div class="vx-col w-full lg:w-4/12">
          <vs-input
            class="w-full"
            label="Tezgah"
            v-model="extruderSendModel.TEZGAH"
            disabled
          />
        </div>
        <div class="vx-col w-full lg:w-4/12">
          <vs-input
            class="w-full"
            label="MPS No"
            v-model="extruderSendModel.MPSNO"
            disabled
          />
        </div>
        <div class="vx-col w-full lg:w-4/12">
          <vs-input
            class="w-full"
            label="Kod"
            v-model="extruderSendModel.KOD"
            disabled
          />
        </div>
      </div>
      <div class="vx-row mt-2 mb-2">
        <div class="vx-col w-full lg:w-12/12">
          <vs-input
            class="w-full"
            type="number"
            step="1"
            label="Yan Fire Miktar"
            v-model.number="extruderSendModel.YANFIREMIKTAR"
          />
        </div>
      </div>
      <div class="vx-row mt-4 mb-2">
        <div class="vx-col w-full lg:w-12/12 text-right">
          <vs-button color="success" @click="extruderYanFireKaydet()">
            Kaydet
          </vs-button>
        </div>
      </div>
    </vs-popup>

    <vs-popup title="Operator Seç" :active.sync="operatorPopup">
      <div class="vx-row mt-2 mb-6" style="height: 40vh">
        <div class="vx-col w-full lg:w-2/12"></div>
        <div class="vx-col w-full lg:w-6/12">
          <small>Operator</small>

          <v-select
            class="w-full"
            label="KOD"
            :filterable="false"
            :options="kontrolEdenler"
            v-model="operatorSecim"
            :reduce="(item) => item.KOD"
            :getOptionLabel="(kontrolEdenler) => kontrolEdenler.KOD"
            @search="onSearch"
          >
            <template slot="no-options">Ara..</template>

            <template slot="option" slot-scope="option">
              <div class="d-center">{{ option.KOD }} - {{ option.AD }}</div>
            </template>

            <template slot="selected-option" slot-scope="option">
              <div class="selected d-center">
                {{ option.KOD }} - {{ option.AD }}
              </div>
            </template>
          </v-select>
        </div>
        <div class="vx-col w-full lg:w-4/12 mt-4">
          <vs-button
            style="height: 40px"
            color="dark"
            class="w-full"
            @click="operatorOnay()"
          >
            Operator Seç
          </vs-button>
        </div>
      </div>
    </vs-popup>

    <vs-popup title="Hata Mesaj" :active.sync="ikazPopup">
      <div class="vx-row mt-2 mb-6" style="height: 30vh">
        <div class="vx-col w-full lg:w-8/12">
          <h4 style="color: red">{{ ikazHataMsg }}</h4>
        </div>
        <div class="vx-col w-full lg:w-4/12">
          <vs-button
            style="height: 40px"
            color="dark"
            class="w-full"
            @click="openIkazDokuman"
          >
            Döküman Aç
          </vs-button>
        </div>
      </div>

      <div class="vx-row mt-2 mb-6">
        <div class="vx-col w-full mt-4">
          <vs-button
            style="height: 40px"
            color="dark"
            class="w-full"
            @click="() => (ikazPopup = false)"
          >
            Kapat
          </vs-button>
        </div>
      </div>
    </vs-popup>

    <vs-popup title="Kenar Fire Giriş" :active.sync="fireGirisPopup">
      <div class="vx-row mt-2 mb-6">
        <div class="vx-col w-full lg:w-4/12"></div>
        <div class="vx-col w-full lg:w-4/12">
          <vs-input
            class="w-full"
            label="Plaka Kod"
            v-model="fireGirisModel.PLAKAKOD"
            disabled
          />
        </div>
      </div>
      <div class="vx-row mt-2 mb-6">
        <div class="vx-col w-full lg:w-4/12"></div>
        <div class="vx-col w-full lg:w-4/12">
          <vs-input
            class="w-full"
            label="Plaka Ad"
            v-model="fireGirisModel.PLAKAAD"
            disabled
          />
        </div>
      </div>
      <div class="vx-row mt-2 mb-6">
        <div class="vx-col w-full lg:w-4/12"></div>
        <div class="vx-col w-full lg:w-4/12">
          <vs-input
            class="w-full"
            label="Mps No"
            v-model="fireGirisModel.MPSNO"
            disabled
          />
        </div>
      </div>
      <div class="vx-row mt-2 mb-6">
        <div class="vx-col w-full lg:w-4/12"></div>
        <div class="vx-col w-full lg:w-4/12">
          <vs-input
            class="w-full"
            type="number"
            label="Kenar Fire Miktar (mm)"
            v-model="fireGirisModel.KENARFIREUZUNLUGU"
          />
        </div>
      </div>
      <div class="vx-row mt-2 mb-6">
        <div class="vx-col w-full lg:w-4/12"></div>
        <div class="vx-col w-full lg:w-4/12">
          <vs-input
            class="w-full"
            type="number"
            label="Giyotin Olcusu (mm)"
            v-model="fireGirisModel.GIYOTINOLCUSU"
          />
        </div>
      </div>
      <div class="vx-row mt-2 mb-6">
        <div class="vx-col w-full lg:w-4/12"></div>
        <div class="vx-col w-full lg:w-4/12">
          <vs-input
            class="w-full"
            type="number"
            label="Bıçak Sayısı"
            v-model="fireGirisModel.BICAKSAYISI"
          />
        </div>
      </div>
      <div class="vx-row mt-5 mb-6">
        <div class="vx-col w-full lg:w-6/12"></div>
        <div class="vx-col w-full lg:w-2/12">
          <vs-button class="w-full" color="success" @click="fireGirisKaydet()">
            Kaydet</vs-button
          >
        </div>
      </div>
    </vs-popup>
    <vs-popup
      title="Extrüder Hammadde Giriş"
      :active.sync="extruderHammaddeGirisiPopup"
      style="z-index: 100 !important"
    >
      <div class="vx-row mt-2 mb-6">
        <div class="vx-col w-full lg:w-4/12">
          <vs-input
            class="w-full"
            label="Plaka Kod"
            v-model="extruderHammaddeGirisiModel.PLAKAKOD"
            disabled
          />
        </div>
        <div class="vx-col w-full lg:w-4/12">
          <vs-input
            class="w-full"
            label="Plaka Ad"
            v-model="extruderHammaddeGirisiModel.PLAKAAD"
            disabled
          />
        </div>
        <div class="vx-col w-full lg:w-4/12">
          <vs-input
            class="w-full"
            label="Mps No"
            v-model="extruderHammaddeGirisiModel.MPSNO"
            disabled
          />
        </div>
      </div>
      <div class="vx-row mt-2 mb-6">
        <div class="vx-col w-full lg:w-4/12">
          <label>Hammadde Seç</label>
          <v-select
            class="w-full"
            label="KOD"
            :filterable="false"
            :options="extruderHammaddeList"
            v-model="extruderHammaddeSecim"
            :reduce="(item) => item"
            :getOptionLabel="(extruderHammaddeList) => extruderHammaddeList.KOD"
            @search="extOnSearch"
          >
            <template slot="no-options">Ara..</template>

            <template slot="option" slot-scope="option">
              <div class="d-center">{{ option.KOD }} - {{ option.AD }}</div>
            </template>

            <template slot="selected-option" slot-scope="option">
              <div class="selected d-center">
                {{ option.KOD }} - {{ option.AD }}
              </div>
            </template>
          </v-select>
        </div>
        <div class="vx-col w-full lg:w-4/12">
          <vs-input
            class="w-full"
            type="number"
            label="Oran"
            v-model="extruderHammaddeOran"
          />
        </div>
        <div class="vx-col w-full lg:w-4/12 mt-4">
          <vs-button
            class="w-full mt-4"
            color="success"
            @click="extruderHammaddeEkle()"
          >
            Ekle</vs-button
          >
        </div>
      </div>
      <div class="vx-row mt-2 mb-6">
        <div class="vx-col w-full">
          <DxDataGrid
            :data-source="extruderHammaddeSource"
            :show-borders="true"
            :remote-operations="false"
            :column-min-width="50"
            :show-row-lines="true"
            :word-wrap-enabled="false"
            :row-alternation-enabled="false"
            :allow-column-reordering="false"
            :allow-column-resizing="false"
            :column-auto-width="true"
            column-resizing-mode="widget"
            height="30vh"
            z-index="1000 !important"
          >
            <DxEditing
              :allow-updating="false"
              :allow-adding="false"
              mode="cell"
              :allow-deleting="true"
              :use-icons="true"
            />

            <DxPaging :enabled="false" />

            <DxExport :enabled="false" :allow-export-selected-data="false" />
            <DxColumnFixing :enabled="true" />
            <DxColumnChooser :enabled="false" />
            <DxGroupPanel :visible="false" />
            <DxHeaderFilter :visible="false" />
            <DxFilterRow :visible="false" />
            <DxFilterPanel :visible="false" />
            <DxGrouping :auto-expand-all="false" />

            <DxColumn
              data-field="KOD"
              caption="Kod"
              :allow-editing="false"
              :visible="true"
            />
            <DxColumn
              data-field="AD"
              caption="Ad"
              :allow-editing="false"
              :visible="true"
            />

            <DxColumn
              :width="220"
              data-field="ORAN"
              caption="Oran"
              data-type="number"
              format="#,##0"
              :allow-editing="false"
              :visible="true"
            />
            <DxSummary>
              <DxTotalItem
                column="ORAN"
                summary-type="sum"
                value-format="#,##0"
                display-format="Toplam: {0}"
              />
            </DxSummary>
          </DxDataGrid>
        </div>
      </div>
      <div class="vx-row mt-2 mb-6">
        <div class="vx-col w-full lg:w-10/12"></div>
        <div class="vx-col w-full lg:w-2/12">
          <vs-button
            class="w-full"
            color="success"
            @click="extruderHammaddeKaydet()"
          >
            Kaydet</vs-button
          >
        </div>
      </div>
    </vs-popup>

    <vs-popup
      title="Hammadde Değişimi"
      :active.sync="isEmriMalzemeRevizyonPopup"
      style="z-index: 100 !important"
    >
      <div class="vx-row mt-2 mb-6">
        <div class="vx-col w-full lg:w-4/12">
          <vs-input
            class="w-full"
            label="Plaka Kod"
            v-model="isEmriMalzemeRevizyonModel.PLAKAKOD"
            disabled
          />
        </div>
        <div class="vx-col w-full lg:w-4/12">
          <vs-input
            class="w-full"
            label="Plaka Ad"
            v-model="isEmriMalzemeRevizyonModel.PLAKAAD"
            disabled
          />
        </div>
        <div class="vx-col w-full lg:w-4/12">
          <vs-input
            class="w-full"
            label="Mps No"
            v-model="isEmriMalzemeRevizyonModel.MPSNO"
            disabled
          />
        </div>
      </div>

      <div class="vx-row mt-2 mb-6">
        <div class="vx-col w-full">
          <DxDataGrid
            :data-source="isEmriMalzemeRevizyonSource"
            :show-borders="true"
            :remote-operations="false"
            :column-min-width="50"
            :show-row-lines="true"
            :word-wrap-enabled="false"
            :row-alternation-enabled="false"
            :allow-column-reordering="false"
            :allow-column-resizing="false"
            :column-auto-width="true"
            column-resizing-mode="widget"
            height="30vh"
            z-index="1000 !important"
          >
            <DxEditing
              :allow-updating="false"
              :allow-adding="false"
              mode="cell"
              :allow-deleting="false"
              :use-icons="false"
            />

            <DxPaging :enabled="false" />

            <DxExport :enabled="false" :allow-export-selected-data="false" />
            <DxColumnFixing :enabled="true" />
            <DxColumnChooser :enabled="false" />
            <DxGroupPanel :visible="false" />
            <DxHeaderFilter :visible="false" />
            <DxFilterRow :visible="false" />
            <DxFilterPanel :visible="false" />
            <DxGrouping :auto-expand-all="false" />

            <DxColumn
              data-field="KOD"
              caption="Kod"
              :allow-editing="false"
              :visible="true"
            />
            <DxColumn
              data-field="AD"
              caption="Ad"
              :allow-editing="false"
              :visible="true"
            />
            <DxColumn
              data-field="ASAMA"
              caption="Aşama"
              :allow-editing="false"
              :visible="true"
            />
            <DxColumn
              :width="220"
              data-field="MPSMIK"
              caption="MPS Miktar"
              data-type="number"
              format="#,##0"
              :allow-editing="false"
              :visible="true"
            />

            <DxColumn
              :width="220"
              data-field="MIKTAR"
              caption="Kullanılan Miktar"
              data-type="number"
              format="#,##0"
              :allow-editing="false"
              :visible="true"
            />
            <DxColumn
              data-field="BR"
              caption="Br"
              :allow-editing="false"
              :visible="true"
            />
            <DxColumn
              caption="İşlemler"
              :width="120"
              :allow-editing="false"
              :fixed="true"
              fixedPosition="right"
              cellTemplate="islemlerTemplate"
            />
            <template #islemlerTemplate="{ data }">
              <div class="vx-row">
                <div class="vx-col w-full lg:w-6/12">
                  <vs-button
                    v-if="data.data.ESKIKOD == ''"
                    size="small"
                    @click="isEmriMalzemeRevizyonDegistir(data.data)"
                    color="success"
                  >
                    Değiştir
                  </vs-button>
                </div>
              </div>
            </template>
          </DxDataGrid>
        </div>
      </div>
      <div class="vx-row mt-2 mb-6">
        <div class="vx-col w-full lg:w-10/12"></div>
        <div class="vx-col w-full lg:w-2/12">
          <vs-button
            class="w-full"
            color="success"
            @click="isEmriMalzemeRevizyonKaydet()"
          >
            Kaydet</vs-button
          >
        </div>
      </div>
    </vs-popup>
    <vs-popup
      title="Hammadde Seç"
      :active.sync="isEmriMalzemeRevizyonMalzemeSecPopup"
    >
      <div class="vx-row mt-2 mb-6">
        <div class="vx-col w-full lg:w-2/12">
          <vs-input
            class="w-full"
            label="Hammadde Kod"
            disabled
            v-model="isEmriMalzemeRevizyonDegistirModel.KOD"
          />
        </div>
        <div class="vx-col w-full lg:w-4/12">
          <vs-input
            class="w-full"
            label="Hammadde Ad"
            disabled
            v-model="isEmriMalzemeRevizyonDegistirModel.AD"
          />
        </div>
        <div class="vx-col w-full lg:w-2/12">
          <vs-input
            class="w-full"
            label="Aşama"
            disabled
            v-model="isEmriMalzemeRevizyonDegistirModel.ASAMA"
          />
        </div>
        <div class="vx-col w-full lg:w-2/12">
          <vs-input
            class="w-full"
            label="Miktar"
            disabled
            v-model="isEmriMalzemeRevizyonDegistirModel.MIKTAR"
          />
        </div>
        <div class="vx-col w-full lg:w-2/12">
          <vs-input
            class="w-full"
            label="MPS Miktar"
            disabled
            v-model="isEmriMalzemeRevizyonDegistirModel.MPSMIK"
          />
        </div>
      </div>
      <div class="vx-row mt-5 mb-6" style="height: 25vh">
        <div class="vx-col w-full lg:w-6/12">
          <label>Hammadde Seç</label>
          <v-select
            class="w-full"
            label="KOD"
            :filterable="false"
            :options="isEmriMalzemeRevizyonList"
            v-model="isEmriMalzemeRevizyonSecim"
            :reduce="(item) => item"
            :getOptionLabel="
              (isEmriMalzemeRevizyonList) => isEmriMalzemeRevizyonList.KOD
            "
            @search="isEmriMalzemeRevizyonOnSearch"
          >
            <template slot="no-options">Ara..</template>

            <template slot="option" slot-scope="option">
              <div class="d-center">{{ option.KOD }} - {{ option.AD }}</div>
            </template>

            <template slot="selected-option" slot-scope="option">
              <div class="selected d-center">
                {{ option.KOD }} - {{ option.AD }}
              </div>
            </template>
          </v-select>
        </div>
        <div class="vx-col w-full lg:w-2/12">
          <vs-input
            class="w-full"
            label="Miktar"
            v-model="isEmriMalzemeRevizyonDegistirModel.YENI_MIKTAR"
          />
        </div>
      </div>
      <div class="vx-row mt-5 mb-6">
        <div class="vx-col w-full lg:w-6/12"></div>
        <div class="vx-col w-full lg:w-6/12">
          <vs-button
            class="w-full"
            color="success"
            @click="isEmriMalzemeRevizyonDegistirMethod()"
          >
            Değiştir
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
  DxSummary,
  DxTotalItem,
} from "devextreme-vue/data-grid";
import moment from "moment";
import notify from "devextreme/ui/notify";
import { BTabs, BTab } from "bootstrap-vue";
import DxButton from "devextreme-vue/button";
import { DxItem } from "devextreme-vue/form";
import DataSource from "devextreme/data/data_source";
import ArrayStore from "devextreme/data/array_store";
import raporScreen from "./UTS2Component/urtFireRapor.vue";
import kalitePlan from "./UTS2Component/kalitePlani.vue";
import kaliteRapor from "./UTS2Component/kaliteRapor.vue";
import urunAgaci from "./UTS2Component/urunAgaci.vue";
import plakaBolme from "./UTS2Component/plakaBolme.vue";
import redBildirimi from "./UTS2Component/redBildirimi.vue";
import uretimBildirimi from "./UTS2Component/uretimBildirimi.vue";
import kucukEtiket from "./UTS2Component/kucukEtiket.vue";
import etiketBolme from "./UTS2Component/etiketBolme.vue";
import etiketGoruntule from "./UTS2Component/etiketGoruntule.vue";
import otonomBakim from "./UTS2Component/otonomBakim.vue";
import isEmriDetay from "./UTS2Component/isEmriDetay.vue";
import urunBul from "./UTS2Component/urunBul.vue";
import vSelect from "vue-select";
import etiketYazdirma from "./UTS2Component/etiketYazdirma.vue";
import tahsisEkrani from "./UTS2Component/tahsisEkrani.vue";
export default {
  components: {
    otonomBakim,
    tahsisEkrani,
    vSelect,
    etiketYazdirma,
    urunBul,
    isEmriDetay,
    etiketGoruntule,
    etiketBolme,
    kucukEtiket,
    uretimBildirimi,
    redBildirimi,
    plakaBolme,
    urunAgaci,
    kaliteRapor,
    kalitePlan,
    raporScreen,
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
    DxSummary,
    DxTotalItem,
  },
  data() {
    return {
      pageSizes: [50, 100, 200, 500],
      dataSource: new DataSource({
        store: new ArrayStore({
          data: null,
          key: "ID",
        }),
      }),
      detaySource: new DataSource({
        store: new ArrayStore({
          data: null,
        }),
      }),
      vardiyaSource: new DataSource({
        store: new ArrayStore({
          data: null,
        }),
      }),
      allJobSource: new DataSource({
        store: new ArrayStore({
          data: null,
        }),
      }),
      jobSource: new DataSource({
        store: new ArrayStore({
          data: null,
        }),
      }),
      user: null,
      barcodeCode: "",
      requestModel: {
        SAYAC: "",
        TEZGAHKOD: "",
        TEZGAHAD: "",
        PERSKOD: "",
        PERSAD: "",
        VARD: "",
        VARDAD: "",
        OPRTSAYI: 0,
        MPSSAYI: 0,
        DURUM: "",
        STATU: "",
        ALTID: 0,
        VRDID: 0,
      },
      //
      activeTabIndex: 0,
      //
      allJobBarcode: "",
      jobsPopup: false,
      notes: "",
      images: [],
      kalipAdres: "",
      kalipAd: "",
      tabIndex: 0,
      operatorPop: false,
      operatorPopVardiya: false,
      //
      durusTipleri: [],
      durusPop: false,
      durusAciklama: "",
      durusSatir: null,
      //
      vardiyaSatir: null,

      //
      form1Modal: false,
      mpsNos: "",
      form1Barcode: "",
      form1List: [],
      form1Color: "#ffffff",
      form1LastRead: {
        KOD: "",
        AD: "",
        SERINO: "",
        SASENO: "",
        MIK: "",
        CHKODU: "",
        CHADI: "",
      },
      form1AltList: [],
      readProd: null,
      form1AltKodlar: "",
      form1AltToplam: 0,
      form1AltToplamOnay: 0,
      form1AltModal: false,
      form1AltBarcode: "",
      form1AltColor: "#ffffff",
      //
      form2Modal: false,
      form2SelectModal: false,
      form2SelectedRow: {
        EVRAKNO: "",
        KOD: "",
        AD: "",
        OPKOD: "",
        JOBNO: "",
        EKRANSIRA: 0,
        SASENO: "",
        TOPLAM: 0,
        TOPURT: 0,
        TOPFIRE: 0,
        BAKIYE: 0,
        SONDURUSRT: "",
        SONDURUSRT: "",
        ALTID: 0,
        GROUPID: 0,
        VARDIYA: "",
        DURUSID: 0,
        DURMA_SEBEBI: "",
        ID: "",
      },
      form2Miktar: 0,
      //Kalite Ekranı
      kaliteModel: null,
      kaliteIkaz: false,
      kaliteMPS: null,
      kaliteRaporModel: null,
      kaliteRaporMPS: null,
      // Diğer
      digerPopup: false,
      //
      malzemePopup: false,
      malzemeForm: {
        barcode: "",
        malzKod: "",
        malzAd: "",
        seriNo: "",
        lotNo: "",
        asamaKod: "",
        miktar: 0,
      },
      urunAgaciMakine: null,
      urunAgaciMps: null,
      //
      uretimMakine: null,
      uretimMps: null,
      //
      bolmeEtiket: null,
      //
      kucukEtiketTezgah: null,
      kucukEtiketMps: null,
      kucukEtiketVeri: null,
      //
      etiketGoruntuleTezgah: null,
      urunBulTransferTezgah: null,
      urunBulTransferSatirlar: null,
      //
      operatorPopup: false,
      kontrolEdenler: [],
      operatorSecim: null,
      //
      isEmriDetayMakine: null,
      isEmriDetayMps: null,
      //
      etiketYazdirmaMakine: null,
      //
      ikazMusteriBut: false,
      ikazHataMsg: "",
      ikazHataLink: "",
      ikazPopup: false,
      //
      otobakimMakine: null,
      otobakimMps: null,
      otobakimBilgi: null,
      //
      tahsisMakine: null,

      //
      extruderYanFireBildirPopup: false,
      extruderSendModel: {
        TEZGAH: "",
        MPSNO: "",
        KOD: "",
        YANFIREMIKTAR: 0,
      },
      ///
      fireGirisPopup: false,
      fireGirisModel: {
        PLAKAKOD: "",
        PLAKAAD: "",
        MPSNO: "",
        GIYOTINOLCUSU: 0,
        BICAKSAYISI: 0,
        KENARFIREUZUNLUGU: 0,
      },

      // Extrüder Hammadde Giriş
      extruderHammaddeGirisiPopup: false,
      extruderHammaddeGirisiModel: {
        PLAKAKOD: "",
        PLAKAAD: "",
        MPSNO: "",
      },

      extruderHammaddeSecim: null,
      extruderHammaddeList: [],
      extruderHammaddeOran: 0,

      extruderHammaddeSource: new DataSource({
        store: new ArrayStore({
          data: null,
        }),
      }),

      // İş Emri Malzeme Revizyon
      isEmriMalzemeRevizyonPopup: false,
      isEmriMalzemeRevizyonModel: {
        PLAKAKOD: "",
        PLAKAAD: "",
        MPSNO: "",
      },
      isEmriMalzemeRevizyonList: [],
      isEmriMalzemeRevizyonSecim: null,
      isEmriMalzemeRevizyonMiktar: 0,
      isEmriMalzemeRevizyonSource: new DataSource({
        store: new ArrayStore({
          data: null,
        }),
      }),
      isEmriMalzemeRevizyonDegistirModel: {
        KOD: "",
        AD: "",
        MIKTAR: 0,
        BR: "",
        ASAMA: "",
        MPSMIK: 0,
        YENI_KOD: "",
        YENI_AD: "",
        YENI_MIKTAR: 0,
        YENI_BR: "",
        YENI_ASAMA: "",
        YENI_MPSMIK: 0,
      },
      isEmriMalzemeRevizyonMalzemeSecPopup: false,
    };
  },
  created() {
    this.duruslariGetir();
    this.user = JSON.parse(localStorage.getItem("UserData"));
  },
  methods: {
    uts2TamSayi(val) {
      if (val === null || val === undefined || val === "") return 0;
      const n = Number(val);
      return isNaN(n) ? 0 : Math.round(n);
    },
    formatTamSayi(val) {
      if (val === null || val === undefined || val === "") return "";
      const n = Number(val);
      return isNaN(n) ? "" : Math.round(n);
    },
    uts2UretimSatiriniYuvarla(satir) {
      if (!satir) return satir;
      ["VRDURT", "TOPLAM", "TOPURT", "TOPFIRE"].forEach((k) => {
        if (satir[k] != null && satir[k] !== "") {
          satir[k] = this.uts2TamSayi(satir[k]);
        }
      });
      if (
        satir.TOPLAM != null &&
        satir.TOPURT != null &&
        satir.TOPFIRE != null
      ) {
        satir.BAKIYE = this.uts2TamSayi(
          satir.TOPLAM - satir.TOPURT + satir.TOPFIRE
        );
      }
      return satir;
    },
    uts2DetaySatiriniYuvarla(satir) {
      if (!satir) return satir;
      ["R_MIKTAR0", "STOK"].forEach((k) => {
        if (satir[k] != null && satir[k] !== "") {
          satir[k] = this.uts2TamSayi(satir[k]);
        }
      });
      return satir;
    },
    uts2VardiyaSatiriniYuvarla(satir) {
      if (!satir) return satir;
      ["TOPURT", "FIRE"].forEach((k) => {
        if (satir[k] != null && satir[k] !== "") {
          satir[k] = this.uts2TamSayi(satir[k]);
        }
      });
      return satir;
    },
    uts2IsEmriSatiriniYuvarla(satir) {
      if (!satir) return satir;
      ["VRDURT", "MPSMIK", "URTMIK", "BAK"].forEach((k) => {
        if (satir[k] != null && satir[k] !== "") {
          satir[k] = this.uts2TamSayi(satir[k]);
        }
      });
      return satir;
    },
    uts2TumIsEmriSatiriniYuvarla(satir) {
      if (!satir) return satir;
      ["TOPMPSMIK", "TOPURTMIK", "URT"].forEach((k) => {
        if (satir[k] != null && satir[k] !== "") {
          satir[k] = this.uts2TamSayi(satir[k]);
        }
      });
      return satir;
    },
    uts2MalzemeRevizyonSatiriniYuvarla(satir) {
      if (!satir) return satir;
      ["MPSMIK", "MIKTAR"].forEach((k) => {
        if (satir[k] != null && satir[k] !== "") {
          satir[k] = this.uts2TamSayi(satir[k]);
        }
      });
      return satir;
    },
    uts2ExtruderOranSatiriniYuvarla(satir) {
      if (!satir) return satir;
      if (satir.ORAN != null && satir.ORAN !== "") {
        satir.ORAN = this.uts2TamSayi(satir.ORAN);
      }
      return satir;
    },
    // İş Emri Malzeme Revizyon
    async isEmriMalzemeRevizyonMethod() {
      this.digerPopup = false;
      if (
        this.requestModel.TEZGAHKOD == null ||
        this.requestModel.TEZGAHKOD == undefined ||
        this.requestModel.TEZGAHKOD == ""
      ) {
        this.$vs.notify({
          title: "Uyarı",
          text: "Tezgah Kodu Boş Olamaz..!",
          color: "danger",
          position: "top-center",
        });
        return;
      }
      if (this.requestModel.TEZGAHKOD.startsWith("EXT")) {
        this.$vs.notify({
          title: "Uyarı",
          text: "Extrüder Tezgahlarında Kullanamaz..!",
          color: "danger",
          position: "top-center",
        });
        return;
      }
      var satirlar = this.dataSource.store()._array;
      if (satirlar.length > 0) {
        this.isEmriMalzemeRevizyonModel.PLAKAKOD = satirlar[0].KOD;
        this.isEmriMalzemeRevizyonModel.PLAKAAD = satirlar[0].AD;
        this.isEmriMalzemeRevizyonModel.MPSNO = satirlar[0].EVRAKNO;

        this.isEmriMalzemeRevizyonSecim = null;

        this.isEmriMalzemeRevizyonPopup = true;
        this.isEmriMalzemeRevizyonSource = new DataSource({
          store: new ArrayStore({
            data: null,
          }),
        });
        this.isEmriMalzemeRevizyonMiktar = 0;

        this.$vs.loading();
        this.kriterler1 = {
          metin1: this.isEmriMalzemeRevizyonModel.MPSNO,
          queryKey: "Uts2AltMlzGetir",
        };
        this.$http
          .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
          .then(async (response) => {
            this.$vs.loading.close();
            if (response.status == 200) {
              var yeniList = JSON.parse(response.data.data.dataJson);
              if (yeniList.length > 0) {
                yeniList.forEach((or) =>
                  this.uts2MalzemeRevizyonSatiriniYuvarla(or)
                );
                this.isEmriMalzemeRevizyonSource = new DataSource({
                  store: new ArrayStore({
                    data: yeniList,
                  }),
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
      } else {
        this.$vs.notify({
          title: "Uyarı",
          text: "Mps Boş Olamaz..!",
          color: "danger",
          position: "top-center",
        });
        return;
      }
    },
    async isEmriMalzemeRevizyonDegistir(data) {
      this.isEmriMalzemeRevizyonDegistirModel.KOD = data.KOD;
      this.isEmriMalzemeRevizyonDegistirModel.AD = data.AD;
      this.isEmriMalzemeRevizyonDegistirModel.MIKTAR = this.uts2TamSayi(
        data.MIKTAR
      );
      this.isEmriMalzemeRevizyonDegistirModel.BR = data.BR;
      this.isEmriMalzemeRevizyonDegistirModel.ASAMA = data.ASAMA;
      this.isEmriMalzemeRevizyonDegistirModel.MPSMIK = this.uts2TamSayi(
        data.MPSMIK
      );

      this.isEmriMalzemeRevizyonDegistirModel.YENI_KOD = "";
      this.isEmriMalzemeRevizyonDegistirModel.YENI_AD = "";
      this.isEmriMalzemeRevizyonDegistirModel.YENI_MIKTAR = this.uts2TamSayi(
        data.MIKTAR
      );
      this.isEmriMalzemeRevizyonDegistirModel.YENI_BR = "";
      this.isEmriMalzemeRevizyonDegistirModel.YENI_ASAMA = "";
      this.isEmriMalzemeRevizyonDegistirModel.YENI_MPSMIK = 0;
      this.isEmriMalzemeRevizyonMalzemeSecPopup = true;
    },
    async isEmriMalzemeRevizyonDegistirMethod() {
      if (
        this.isEmriMalzemeRevizyonSecim == null ||
        this.isEmriMalzemeRevizyonSecim == undefined ||
        this.isEmriMalzemeRevizyonSecim == ""
      ) {
        this.$vs.notify({
          title: "Uyarı",
          text: "Hammadde Kodu Boş Olamaz..!",
          color: "danger",
          position: "top-center",
        });
        return;
      }
      if (
        this.isEmriMalzemeRevizyonDegistirModel.YENI_MIKTAR == null ||
        this.isEmriMalzemeRevizyonDegistirModel.YENI_MIKTAR == undefined
      ) {
        this.$vs.notify({
          title: "Uyarı",
          text: "Hammadde Miktarı Boş Olamaz..!",
          color: "danger",
          position: "top-center",
        });
        return;
      }
      var satirlar = this.isEmriMalzemeRevizyonSource.store()._array;
      var satir = satirlar.find(
        (s) => s.KOD == this.isEmriMalzemeRevizyonDegistirModel.KOD
      );
      if (satir == null) {
        this.$vs.notify({
          title: "Uyarı",
          text: "Hammadde Bulunamadı..!",
          color: "danger",
          position: "top-center",
        });
        return;
      }
      satir.ESKIKOD = this.isEmriMalzemeRevizyonDegistirModel.KOD;
      satir.KOD = this.isEmriMalzemeRevizyonSecim.KOD;
      satir.AD = this.isEmriMalzemeRevizyonSecim.AD;
      satir.MIKTAR = this.isEmriMalzemeRevizyonDegistirModel.YENI_MIKTAR;
      satir.BR = this.isEmriMalzemeRevizyonSecim.BR;
      satir.ASAMA = this.isEmriMalzemeRevizyonDegistirModel.ASAMA;
      satir.MPSMIK = this.isEmriMalzemeRevizyonDegistirModel.MPSMIK;
      this.isEmriMalzemeRevizyonSource.reload();

      this.isEmriMalzemeRevizyonMalzemeSecPopup = false;
    },
    async isEmriMalzemeRevizyonKaydet() {
      var satirlar = this.isEmriMalzemeRevizyonSource.store()._array;

      //Uts2MpsAltMalzemeDuzelt
      this.$vs.dialog({
        type: "confirm",
        color: "danger",
        title: `Hammadde Değişikliği Kaydet`,
        text: "Hammadde Değişikliği Kaydetmek İstediğinize Emin Misiniz ?",
        acceptText: "Evet",
        cancelText: "Hayır",
        accept: async () => {
          // Kaydet işlemi ptesi..
          this.$vs.loading();

          // Makro name Uts2MpsHmDuzelt
          var reqList = [];
          for (var i = 0; i < satirlar.length; i++) {
            reqList.push({
              YENIKOD: satirlar[i].KOD,
              KOD: satirlar[i].ESKIKOD,
              MIKTAR: satirlar[i].MIKTAR,
            });
          }
          var jsonmodel = {
            EVRAKNO: this.isEmriMalzemeRevizyonModel.MPSNO,
            JSONMODEL: JSON.stringify({ HmList: reqList }),
          };
          var jsonconvert = JSON.stringify(jsonmodel);

          var request = {
            FunctionName: "d7kRun",
            MacroName: "D7KSUP007",
            JsonParams: jsonconvert,
            MacroKey: "Uts2MpsAltMalzemeDuzelt",
          };
          await this.$http
            .post("Com/RunMacroWithAuth", request)
            .then(async (response0) => {
              this.$vs.loading.close();
              var response = JSON.parse(response0.data.data);
              if (response.result == true) {
                this.$vs.notify({
                  title: "Başarılı",
                  text: "İşlem Başarılı",
                  color: "success",
                  position: "top-center",
                });
                this.isEmriMalzemeRevizyonPopup = false;
              } else {
                this.$vs.loading.close();
                this.$vs.notify({
                  title: "Hata",
                  text:
                    "İşlem Hatalı Lütfen Tekrar Deneyiniz !!" +
                    response.message,
                  color: "danger",
                  position: "top-center",
                  time: 6000,
                });
                return;
              }
            })
            .catch((response) => {
              this.$vs.loading.close();
              this.$vs.notify({
                title: "Hata",
                text:
                  "İşlem Hatalı Lütfen Tekrar Deneyiniz !" + response.message,
                color: "danger",
                position: "top-center",
              });
            });
        },
      });
    },

    async isEmriMalzemeRevizyonOnSearch(search, loading) {
      if (search.length >= 4) {
        loading(true);
        this.isEmriMalzemeRevizyonSearch(loading, search);
      }
    },
    async isEmriMalzemeRevizyonSearch(loading, search) {
      this.kriterler1 = {
        metin1: search.toUpperCase(),
        metin2: this.isEmriMalzemeRevizyonDegistirModel.KOD,
        queryKey: "Uts2KodBul",
      };
      this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then((res) => {
          this.isEmriMalzemeRevizyonList = JSON.parse(res.data.data.dataJson);
          loading(false);
        });
    },
    async isEmriMalzemeRevizyonKontrol() {
      //UtsHmBildirimKontrol
      return new Promise(async (resolve) => {
        if (this.requestModel.TEZGAHKOD.startsWith("EXT")) {
          var satirlar = this.dataSource.store()._array;
          if (satirlar.length > 0) {
            this.isEmriMalzemeRevizyonModel.MPSNO = satirlar[0].EVRAKNO;
            this.$vs.loading();
            this.kriterler1 = {
              metin1: this.isEmriMalzemeRevizyonModel.MPSNO,
              queryKey: "UtsHmBildirimKontrol",
            };
            this.$http
              .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
              .then(async (response) => {
                this.$vs.loading.close();
                if (response.status == 200) {
                  var satirlar = JSON.parse(response.data.data.dataJson);
                  if (satirlar.length > 0) {
                    var satir = satirlar[0];

                    if (satir != null) {
                      if (satir.SONUC == 1) {
                        resolve(true);
                      } else if (satir.SONUC == 0) {
                        resolve(false);
                      }
                    }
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
          }
        }
      });
    },

    // Extrüder Yan Fire Bildir
    async extruderHammaddeGirisiMethod() {
      this.digerPopup = false;
      if (
        this.requestModel.TEZGAHKOD == null ||
        this.requestModel.TEZGAHKOD == undefined ||
        this.requestModel.TEZGAHKOD == ""
      ) {
        this.$vs.notify({
          title: "Uyarı",
          text: "Tezgah Kodu Boş Olamaz..!",
          color: "danger",
          position: "top-center",
        });
        return;
      }
      if (!this.requestModel.TEZGAHKOD.startsWith("EXT")) {
        this.$vs.notify({
          title: "Uyarı",
          text: "Sadece Extrüder Tezgahlarında Kullanılabilir..!",
          color: "danger",
          position: "top-center",
        });
        return;
      }

      var satirlar = this.dataSource.store()._array;
      if (satirlar.length > 0) {
        this.extruderHammaddeGirisiModel.PLAKAKOD = satirlar[0].KOD;
        this.extruderHammaddeGirisiModel.PLAKAAD = satirlar[0].AD;
        this.extruderHammaddeGirisiModel.MPSNO = satirlar[0].EVRAKNO;

        this.extruderHammaddeSecim = null;

        this.extruderHammaddeGirisiPopup = true;
        this.extruderHammaddeSource = new DataSource({
          store: new ArrayStore({
            data: null,
          }),
        });
        this.extruderHammaddeOran = 0;

        this.$vs.loading();
        this.kriterler1 = {
          metin1: this.extruderHammaddeGirisiModel.MPSNO,
          queryKey: "Uts2HmKodGetir",
        };
        this.$http
          .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
          .then(async (response) => {
            this.$vs.loading.close();
            if (response.status == 200) {
              var yeniList = JSON.parse(response.data.data.dataJson);
              if (yeniList.length > 0) {
                yeniList.forEach((or) =>
                  this.uts2ExtruderOranSatiriniYuvarla(or)
                );
                this.extruderHammaddeSource = new DataSource({
                  store: new ArrayStore({
                    data: yeniList,
                  }),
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
      } else {
        this.$vs.notify({
          title: "Uyarı",
          text: "Mps Boş Olamaz..!",
          color: "danger",
          position: "top-center",
        });
        return;
      }
    },
    async extruderHammaddeEkle() {
      if (
        this.extruderHammaddeOran == null ||
        this.extruderHammaddeOran == undefined ||
        this.extruderHammaddeOran == 0
      ) {
        this.$vs.notify({
          title: "Uyarı",
          text: "Oran Boş Olamaz..!",
          color: "danger",
          position: "top-center",
        });
        return;
      }
      if (this.extruderHammaddeOran > 100) {
        this.$vs.notify({
          title: "Uyarı",
          text: "Oran 100'den büyük olamaz..!",
          color: "danger",
          position: "top-center",
        });
        return;
      }
      if (
        this.extruderHammaddeSecim == null ||
        this.extruderHammaddeSecim == undefined ||
        this.extruderHammaddeSecim == 0
      ) {
        this.$vs.notify({
          title: "Uyarı",
          text: "Hammadde Seçimi Boş Olamaz..!",
          color: "danger",
          position: "top-center",
        });
        return;
      }
      this.extruderHammaddeOran = this.uts2TamSayi(this.extruderHammaddeOran);
      this.extruderHammaddeSource.store().insert({
        KOD: this.extruderHammaddeSecim.KOD,
        AD: this.extruderHammaddeSecim.AD,
        ORAN: this.extruderHammaddeOran,
      });
      this.extruderHammaddeSource.reload();
      this.extruderHammaddeOran = 0;
      this.extruderHammaddeSecim = null;
    },
    async extruderHammaddeKaydet() {
      this.extruderHammaddeOran = 0;
      this.extruderHammaddeSecim = null;
      var satirlar = this.extruderHammaddeSource.store()._array;
      var deger = 0;

      for (var i = 0; i < satirlar.length; i++) {
        deger += Number(satirlar[i].ORAN) || 0;
      }
      if (deger !== 100) {
        this.$vs.notify({
          color: "danger",
          title: "Uyarı",
          text: "Oranların Toplamı 100 olmalıdır..!",
          position: "top-center",
        });
        return;
      }

      this.$vs.dialog({
        type: "confirm",
        color: "danger",
        title: `Hammadde Değişikliği Kaydet`,
        text: "Hammadde Değişikliği Kaydetmek İstediğinize Emin Misiniz ?",
        acceptText: "Evet",
        cancelText: "Hayır",
        accept: async () => {
          // Kaydet işlemi ptesi..
          this.$vs.loading();

          // Makro name Uts2MpsHmDuzelt
          var reqList = [];
          for (var i = 0; i < satirlar.length; i++) {
            reqList.push({
              KOD: satirlar[i].KOD,
              ORAN: satirlar[i].ORAN,
            });
          }
          var jsonmodel = {
            EVRAKNO: this.extruderHammaddeGirisiModel.MPSNO,
            JSONMODEL: JSON.stringify({ HmList: reqList }),
          };
          var jsonconvert = JSON.stringify(jsonmodel);

          var request = {
            FunctionName: "d7kRun",
            MacroName: "D7KSUP007",
            JsonParams: jsonconvert,
            MacroKey: "Uts2MpsHmDuzelt",
          };
          await this.$http
            .post("Com/RunMacroWithAuth", request)
            .then(async (response0) => {
              this.$vs.loading.close();
              var response = JSON.parse(response0.data.data);
              if (response.result == true) {
                this.$vs.notify({
                  title: "Başarılı",
                  text: "İşlem Başarılı",
                  color: "success",
                  position: "top-center",
                });
                this.extruderHammaddeGirisiPopup = false;
              } else {
                this.$vs.loading.close();
                this.$vs.notify({
                  title: "Hata",
                  text:
                    "İşlem Hatalı Lütfen Tekrar Deneyiniz !!" +
                    response.message,
                  color: "danger",
                  position: "top-center",
                  time: 6000,
                });
                return;
              }
            })
            .catch((response) => {
              this.$vs.loading.close();
              this.$vs.notify({
                title: "Hata",
                text:
                  "İşlem Hatalı Lütfen Tekrar Deneyiniz !" + response.message,
                color: "danger",
                position: "top-center",
              });
            });
        },
      });
    },
    extOnSearch(search, loading) {
      if (search.length >= 4) {
        loading(true);
        this.extSearch(loading, search);
      }
    },
    extSearch(loading, search) {
      this.kriterler1 = {
        metin1: search.toUpperCase(),
        queryKey: "Uts2HmKodBul",
      };
      this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then((res) => {
          this.extruderHammaddeList = JSON.parse(res.data.data.dataJson);
          loading(false);
        });
    },
    async extruderHammaddeKontrol() {
      //UtsHmBildirimKontrol
      return new Promise(async (resolve) => {
        if (this.requestModel.TEZGAHKOD.startsWith("EXT")) {
          var satirlar = this.dataSource.store()._array;
          if (satirlar.length > 0) {
            this.extruderHammaddeGirisiModel.MPSNO = satirlar[0].EVRAKNO;
            this.$vs.loading();
            this.kriterler1 = {
              metin1: this.extruderHammaddeGirisiModel.MPSNO,
              queryKey: "UtsHmBildirimKontrol",
            };
            this.$http
              .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
              .then(async (response) => {
                this.$vs.loading.close();
                if (response.status == 200) {
                  var satirlar = JSON.parse(response.data.data.dataJson);
                  if (satirlar.length > 0) {
                    var satir = satirlar[0];

                    if (satir != null) {
                      if (satir.SONUC == 1) {
                        resolve(true);
                      } else if (satir.SONUC == 0) {
                        resolve(false);
                      }
                    }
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
          } else {
            this.$vs.notify({
              title: "Uyarı",
              text: "Mps Boş Olamaz..!",
              color: "danger",
              position: "top-center",
            });
            resolve(false);
          }
        } else {
          resolve(true);
        }
      });
    },

    // Kenar Fire Giriş
    async fireGirisMethod() {
      this.digerPopup = false;
      if (
        this.requestModel.TEZGAHKOD == null ||
        this.requestModel.TEZGAHKOD == undefined ||
        this.requestModel.TEZGAHKOD == ""
      ) {
        this.$vs.notify({
          title: "Uyarı",
          text: "Tezgah Kodu Boş Olamaz..!",
          color: "danger",
          position: "top-center",
        });
        return;
      }
      if (!this.requestModel.TEZGAHKOD.startsWith("EXT")) {
        this.$vs.notify({
          title: "Uyarı",
          text: "Sadece Extrüder Tezgahlarında Kullanılabilir..!",
          color: "danger",
          position: "top-center",
        });
        return;
      }

      var satirlar = this.dataSource.store()._array;
      if (satirlar.length > 0) {
        this.fireGirisModel.PLAKAKOD = satirlar[0].KOD;
        this.fireGirisModel.PLAKAAD = satirlar[0].AD;
        this.fireGirisModel.MPSNO = satirlar[0].EVRAKNO;
        this.fireGirisModel.GIYOTINOLCUSU = null;
        this.fireGirisModel.BICAKSAYISI = null;
        this.fireGirisModel.KENARFIREUZUNLUGU = null;
        this.fireGirisPopup = true;
      } else {
        this.$vs.notify({
          title: "Uyarı",
          text: "Mps Boş Olamaz..!",
          color: "danger",
          position: "top-center",
        });
        return;
      }
    },
    async fireGirisKaydet() {
      if (
        this.fireGirisModel.GIYOTINOLCUSU == null ||
        this.fireGirisModel.GIYOTINOLCUSU == undefined ||
        this.fireGirisModel.GIYOTINOLCUSU == ""
      ) {
        this.$vs.notify({
          title: "Hata",
          text: "Giyotin Olcusu Boş Olamaz..!",
          color: "danger",
          position: "top-center",
        });
        return;
      }
      if (
        this.fireGirisModel.BICAKSAYISI == null ||
        this.fireGirisModel.BICAKSAYISI == undefined ||
        this.fireGirisModel.BICAKSAYISI == ""
      ) {
        this.$vs.notify({
          title: "Hata",
          text: "Bıçak Sayısı Boş Olamaz..!",
          color: "danger",
          position: "top-center",
        });
        return;
      }
      if (
        this.fireGirisModel.KENARFIREUZUNLUGU == null ||
        this.fireGirisModel.KENARFIREUZUNLUGU == undefined ||
        this.fireGirisModel.KENARFIREUZUNLUGU == ""
      ) {
        this.$vs.notify({
          title: "Hata",
          text: "Kenar Fire Uzunluğu Boş Olamaz..!",
          color: "danger",
          position: "top-center",
        });
        return;
      }

      this.fireGirisModel.GIYOTINOLCUSU = this.uts2TamSayi(
        this.fireGirisModel.GIYOTINOLCUSU
      );
      this.fireGirisModel.BICAKSAYISI = this.uts2TamSayi(
        this.fireGirisModel.BICAKSAYISI
      );
      this.fireGirisModel.KENARFIREUZUNLUGU = this.uts2TamSayi(
        this.fireGirisModel.KENARFIREUZUNLUGU
      );

      this.$vs.loading();
      this.kriterler1 = {
        metin1: this.fireGirisModel.MPSNO,
        metin2: this.fireGirisModel.GIYOTINOLCUSU.toString(),
        metin3: this.fireGirisModel.BICAKSAYISI.toString(),
        metin4: this.fireGirisModel.KENARFIREUZUNLUGU.toString(),
        queryKey: "Uts2KenarFireKaydet",
      };
      this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then(async (response) => {
          this.$vs.loading.close();
          if (response.status == 200) {
            this.$vs.notify({
              title: "Bilgi",
              text: "Kenar fire kaydedildi.",
              color: "primary",
              position: "top-center",
            });
            this.fireGirisPopup = false;
          } else {
            this.$vs.notify({
              title: "Hata",
              text: response.data.message,
              color: "danger",
              position: "top-center",
            });
          }
          this.fireGirisPopup = false;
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
    async fireGirisKontrol() {
      return new Promise(async (resolve) => {
        if (this.requestModel.TEZGAHKOD.startsWith("EXT")) {
          var satirlar = this.dataSource.store()._array;
          if (satirlar.length > 0) {
            this.fireGirisModel.MPSNO = satirlar[0].EVRAKNO;
            this.$vs.loading();
            this.kriterler1 = {
              metin1: this.fireGirisModel.MPSNO,
              queryKey: "UtsKenarFireKontrol",
            };
            this.$http
              .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
              .then(async (response) => {
                this.$vs.loading.close();
                if (response.status == 200) {
                  var satirlar = JSON.parse(response.data.data.dataJson);
                  if (satirlar.length > 0) {
                    var satir = satirlar[0];
                    console.log(satir);
                    if (satir != null) {
                      if (satir.SONUC == 1) {
                        resolve(true);
                      } else if (satir.SONUC == 0) {
                        resolve(false);
                      }
                    }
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
          } else {
            this.$vs.notify({
              title: "Uyarı",
              text: "Mps Boş Olamaz..!",
              color: "danger",
              position: "top-center",
            });
            resolve(false);
          }
        } else {
          resolve(true);
        }
      });
    },
    //
    async extruderYanFireBildirMethod() {
      const tezgahKod = (this.requestModel.TEZGAHKOD || "").toUpperCase();

      if (!tezgahKod || !tezgahKod.startsWith("EXT")) {
        this.$vs.notify({
          title: "Uyarı",
          text: "Extrüder yan fire bildirimi sadece EXT ile başlayan tezgahlarda kullanılabilir.",
          color: "warning",
          position: "top-center",
        });
        return;
      }

      const tezgahAktifJob = await this.getRunWork(this.requestModel.TEZGAHKOD);

      if (!tezgahAktifJob || tezgahAktifJob.length === 0) {
        this.$vs.notify({
          title: "Uyarı",
          text: "Seçili tezgah için çalışan iş bulunamadı.",
          color: "warning",
          position: "top-center",
        });
        return;
      }

      const aktifJob = tezgahAktifJob[0];
      const satirlar =
        this.dataSource && this.dataSource.store
          ? this.dataSource.store()._array
          : [];

      this.extruderSendModel.TEZGAH =
        aktifJob.TEZGAH || this.requestModel.TEZGAHKOD || "";
      this.extruderSendModel.MPSNO =
        aktifJob.EVRAKNO ||
        (satirlar && satirlar.length > 0 ? satirlar[0].EVRAKNO : "") ||
        "";
      this.extruderSendModel.KOD =
        (satirlar && satirlar.length > 0 ? satirlar[0].KOD : "") ||
        aktifJob.OPERATOR ||
        this.requestModel.PERSKOD ||
        "";
      this.extruderSendModel.YANFIREMIKTAR = 0;

      this.digerPopup = false;
      this.extruderYanFireBildirPopup = true;
    },
    async extruderYanFireKaydet() {
      this.extruderSendModel.YANFIREMIKTAR = this.uts2TamSayi(
        this.extruderSendModel.YANFIREMIKTAR
      );
      if (
        this.extruderSendModel.YANFIREMIKTAR === null ||
        this.extruderSendModel.YANFIREMIKTAR === undefined ||
        this.extruderSendModel.YANFIREMIKTAR === "" ||
        Number(this.extruderSendModel.YANFIREMIKTAR) === 0
      ) {
        this.$vs.notify({
          title: "Hata",
          text: "Miktar boş olamaz!",
          color: "danger",
          position: "top-center",
        });
        return;
      }

      this.kriterler1 = {
        metin1: this.extruderSendModel.TEZGAH,
        metin2: this.extruderSendModel.MPSNO,
        metin3: this.extruderSendModel.KOD,
        metin4: this.extruderSendModel.YANFIREMIKTAR.toString(),
        queryKey: "Uts2ExtFireBildir",
      };

      this.$vs.loading();
      try {
        const response = await this.$http.post(
          "v1/Dynamic/GetQueryReplaceData",
          this.kriterler1
        );
        this.$vs.notify({
          title: "Bilgi",
          text: "Extrüder yan fire bildirimi gönderildi.",
          color: "primary",
          position: "top-center",
        });
        this.extruderYanFireBildirPopup = false;
      } catch (error) {
        this.$vs.notify({
          title: "Hata",
          text: error.response ? error.response.data : error,
          color: "danger",
          position: "top-center",
        });
      } finally {
        this.$vs.loading.close();
      }
    },
    async getHataGoster() {
      this.ikazPopup = true;
    },
    openIkazDokuman() {
      if (this.ikazHataLink) {
        window.open(this.ikazHataLink, "_blank");
      }
    },
    async getHataGetir(tur) {
      var satirlar = this.dataSource.store()._array;
      this.$vs.loading();
      this.ikazHataMsg = "";
      this.ikazHataLink = "";
      this.kriterler1 = {
        metin1: this.requestModel.TEZGAHKOD,
        metin2: satirlar[0].EVRAKNO,
        metin3: tur.toString(),
        queryKey: "Uts2GetHataBildirim",
      };
      this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then(async (response) => {
          this.$vs.loading.close();
          if (response.status == 200) {
            var satirlar = JSON.parse(response.data.data.dataJson);
            if (satirlar.length > 0) {
              var satir = satirlar[0];
              if (satir != null) {
                if (satir.HATA != "") {
                  this.ikazMusteriBut = true;
                  this.ikazHataMsg = satir.HATA;
                  this.ikazHataLink = satir.DOCYOL;
                  if (satir.TOMAIL != "" && satir.HATA != "") {
                    this.ikazPopup = true;
                    this.ikazHataMsg = satir.HATA;
                    this.sendMail(satir.TOMAIL, satir.BASLIK, satir.HATA);
                  }
                } else if (satir.HATA == "") {
                  this.ikazMusteriBut = false;
                }
              }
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
    async sendMail(toMail, baslik, body) {
      this.kriterler1 = {
        metin1: toMail,
        metin2: "",
        metin3: "",
        metin4: baslik,
        metin5: body,
        queryKey: "Uts2MailGonder",
      };
      this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then((res) => {
          console.log(res);
        });
    },
    async tahsisMethod() {
      this.tahsisMakine = this.requestModel;
      this.activeTabIndex = 15;
      this.digerPopup = false;
    },
    async etiketYazdirmaSayfasi() {
      this.etiketYazdirmaMakine = this.requestModel;

      this.activeTabIndex = 13;
      this.digerPopup = false;
    },
    async isEmriDetay() {
      this.isEmriDetayMakine = this.requestModel;
      var satirlar = this.dataSource.store()._array;
      if (satirlar.length > 0) {
        this.isEmriDetayMps = satirlar[0];
      }
      this.activeTabIndex = 12;
      this.digerPopup = false;
    },
    //
    async operatorOnay() {
      this.barcodeCode = this.operatorSecim;
      this.listele();
      this.operatorPopup = false;
    },
    async operatorSec() {
      this.operatorPopup = true;
      this.operatorSecim = null;
    },
    onSearch(search, loading) {
      if (search.length >= 4) {
        loading(true);
        this.search(loading, search);
      }
    },
    search(loading, search) {
      this.kriterler1 = {
        metin1: search.toUpperCase(),
        queryKey: "Uts2OprtList",
      };
      this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then((res) => {
          this.kontrolEdenler = JSON.parse(res.data.data.dataJson);

          loading(false);
        });
    },
    //
    async redBildirimMethod() {
      this.digerPopup = false;
      this.activeTabIndex = 6;
    },
    async plakaBolmeMethod() {
      this.digerPopup = false;
      this.activeTabIndex = 5;
    },
    async urunAgaciGetir() {
      this.digerPopup = false;
      var satirlar = this.dataSource.store()._array;
      if (satirlar.length == 0) {
        this.activeTabIndex = 4;
        this.urunAgaciMakine = this.requestModel;
      } else {
        this.urunAgaciMps = satirlar[0];
        this.urunAgaciMakine = this.requestModel;
        this.activeTabIndex = 4;
      }
    },
    async malzemeTransferSend() {
      if (this.malzemeForm.seriNo == "" || this.malzemeForm.seriNo == null) {
        this.$vs.notify({
          title: "Hata",
          text: "Seri No Boş Olamaz..!",
          color: "danger",
          position: "top-center",
        });
        return;
      }
      var satirlar = this.dataSource.store()._array;
      if (satirlar.length == 0) {
        this.$vs.notify({
          title: "Hata",
          text: "Mps Boş Olamaz..!",
          color: "danger",
          position: "top-center",
        });
        return;
      }
      this.$vs.dialog({
        type: "confirm",
        color: "danger",
        title: `Transfer`,
        text: "Malzeme Transferi Yapmak İstediğinize Eminmisiniz ?",
        acceptText: "Evet",
        cancelText: "Vazgeç",
        accept: async () => {
          this.$vs.loading();
          var jsonmodel = {
            TEZGAH: this.requestModel.TEZGAHKOD,
            MPSNO: satirlar[0].EVRAKNO,
            SERINO: this.malzemeForm.seriNo,
          };

          var jsonconvert = JSON.stringify(jsonmodel);
          var request = {
            FunctionName: "d7kRun",
            MacroName: "PLS-082",
            JsonParams: jsonconvert,
            MacroKey: "Uts2MlzTransfer",
          };
          await this.$http
            .post("Com/RunMacroWithAuth", request)
            .then(async (response0) => {
              this.$vs.loading.close();
              var response = JSON.parse(response0.data.data);
              if (response.result == true) {
                this.$vs.notify({
                  title: "Başarılı",
                  text: "İşlem Başarılı",
                  color: "success",
                  position: "top-center",
                });
                this.malzemePopup = false;

                this.barcodeCode = this.requestModel.TEZGAHKOD;
                await this.listele();
              } else {
                this.$vs.loading.close();
                this.$vs.notify({
                  title: "Hata",
                  text:
                    "İşlem Hatalı Lütfen Tekrar Deneyiniz !!" +
                    response.message,
                  color: "danger",
                  position: "top-center",
                  time: 6000,
                });
                return;
              }
            })
            .catch((response) => {
              this.$vs.loading.close();
              this.$vs.notify({
                title: "Hata",
                text:
                  "İşlem Hatalı Lütfen Tekrar Deneyiniz !" + response.message,
                color: "danger",
                position: "top-center",
              });
            });

          this.$vs.loading.close();
        },
      });
    },
    async malzemeListele() {
      this.$vs.loading();
      this.kriterler1 = {
        metin1: this.malzemeForm.barcode,
        queryKey: "Uts2MlzTrsStok01Getir",
      };
      this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then((response) => {
          this.$vs.loading.close();
          if (response.status == 200) {
            var satirlar = JSON.parse(response.data.data.dataJson);
            if (satirlar.length > 0) {
              var satir = satirlar[0];
              this.malzemeForm.asamaKod = satir.ASAMA;
              this.malzemeForm.miktar = this.uts2TamSayi(satir.MIKTAR);
              this.malzemeForm.lotNo = satir.LOTNO;
              this.malzemeForm.malzKod = satir.KOD;
              this.malzemeForm.malzAd = satir.AD;
              this.malzemeForm.seriNo = satir.SERINO;
              this.malzemeForm.barcode = "";
            } else {
              this.malzemeForm = {
                barcode: "",
                malzKod: "",
                malzAd: "",
                seriNo: "",
                lotNo: "",
                asamaKod: "",
                miktar: 0,
              };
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
    async malzemeTransfer() {
      this.digerPopup = false;
      this.malzemeForm = {
        barcode: "",
        malzKod: "",
        malzAd: "",
        seriNo: "",
        lotNo: "",
        asamaKod: "",
        miktar: 0,
      };
      this.malzemePopup = true;
      //Uts2MlzTrsStok01Getir
    },
    //
    async urunBulTransfer() {
      this.urunBulTransferTezgah = this.requestModel;
      var satirlar = this.dataSource.store()._array;
      if (satirlar.length > 0) {
        this.urunBulTransferSatirlar = satirlar[0];
      }

      this.digerPopup = false;
      this.activeTabIndex = 11;
    },
    async kaliteRapor() {
      var satirlar = this.dataSource.store()._array;
      if (satirlar.length == 0) {
        this.digerPopup = false;
        this.activeTabIndex = 3;
        this.kaliteRaporModel = this.requestModel;
      } else {
        this.kaliteRaporMPS = satirlar[0];
        this.kaliteRaporModel = this.requestModel;
        this.digerPopup = false;
        this.activeTabIndex = 3;
      }
    },
    async kalitePage() {
      // kalite sayfasına gitme
      if (
        this.requestModel.DURUM == "OS" ||
        this.requestModel.DURUM == "VS" ||
        this.requestModel.DURUM == null ||
        this.requestModel.DURUM == ""
      ) {
        this.$vs.notify({
          title: "Uyarı",
          text: "Makine Çalışır Durumda Değil..!",
          color: "warning",
          position: "top-center",
        });
        return;
      } else {
        var satirlar = this.dataSource.store()._array;
        if (satirlar.length == 0) {
          this.$vs.notify({
            title: "Uyarı",
            text: "MPS Bulunamadı...!",
            color: "warning",
            position: "top-center",
          });
          return;
        } else {
          this.kaliteMPS = satirlar[0];
          this.kaliteModel = this.requestModel;
          this.kaliteIkaz = this.ikazMusteriBut;
          this.activeTabIndex = 2;
        }
      }
    },
    // Etiket İşlemleri
    async etiketleriGoruntule() {
      //
      if (this.requestModel.TEZGAHKOD == "") {
        this.$vs.notify({
          title: "Uyarı",
          text: "Tezgah Boş Olamaz...!",
          color: "warning",
          position: "top-center",
        });
        return;
      }
      // if (
      //   this.requestModel.DURUM !== "OB" &&
      //   this.requestModel.DURUM !== "VB"
      // ) {
      //   this.$vs.notify({
      //     title: "Uyarı",
      //     text: "Tezgah Çalışır Durumda Olmalı..!",
      //     color: "warning",
      //     position: "top-center",
      //     time: 4000,
      //   });
      //   return;
      // }
      this.etiketGoruntuleTezgah = this.requestModel;
      this.activeTabIndex = 10;
    },
    // Etiket İşlemleri
    // İş Emri Seçme
    async getJobs() {
      if (this.requestModel.TEZGAHKOD == "") {
        this.$vs.notify({
          title: "Uyarı",
          text: "Tezgah Bilgisi Boş Olamaz..!",
          color: "warning",
          position: "top-center",
        });
        return;
      }
      this.$vs.loading();
      this.allJobSource = new DataSource({
        store: new ArrayStore({
          data: null,
        }),
      });
      this.jobSource = new DataSource({
        store: new ArrayStore({
          data: null,
        }),
      });
      this.allJobBarcode = "";
      this.kriterler1 = {
        metin1: this.requestModel.TEZGAHKOD,
        queryKey: "Uts2IsListesi",
      };
      this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then((response) => {
          var satirlar = JSON.parse(response.data.data.dataJson);
          satirlar.forEach((or) => this.uts2IsEmriSatiriniYuvarla(or));
          this.$vs.loading.close();
          this.jobSource = new DataSource({
            store: new ArrayStore({
              data: satirlar,
            }),
          });
          this.tabIndex = 0;
          this.jobsPopup = true;
          this.jobSource.reload();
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
    async jobSearch() {
      this.$vs.loading();
      this.allJobSource = new DataSource({
        store: new ArrayStore({
          data: null,
        }),
      });
      this.kriterler1 = {
        metin1: this.requestModel.TEZGAHKOD,
        metin2: this.allJobBarcode,
        queryKey: "Uts2MpsBul",
      };
      this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then((response) => {
          var satirlar = JSON.parse(response.data.data.dataJson);
          satirlar.forEach((or) => this.uts2TumIsEmriSatiriniYuvarla(or));
          this.$vs.loading.close();
          this.allJobSource = new DataSource({
            store: new ArrayStore({
              data: satirlar,
            }),
          });
          this.allJobBarcode = "";
          this.allJobSource.reload();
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
    async selectJob(satir) {
      await this.operasyonKontrol(satir.MPSNO, this.requestModel.TEZGAHKOD);
      this.jobsPopup = false;
    },
    // Aktivite Methodları
    async isEmriBaslatBitir() {
      if (this.requestModel.TEZGAHKOD == "") {
        this.$vs.notify({
          title: "Hata",
          text: "Tezgah Bilgisi Boş Olamaz..!",
          color: "danger",
          position: "top-center",
        });
        return;
      }
      if (this.requestModel.PERSKOD == "") {
        this.$vs.notify({
          title: "Hata",
          text: "Personel Bilgisi Boş Olamaz..!",
          color: "danger",
          position: "top-center",
        });
        return;
      }
      if (this.requestModel.VARD == "") {
        this.$vs.notify({
          title: "Hata",
          text: "Vardiya Bilgisi Boş Olamaz..!",
          color: "danger",
          position: "top-center",
        });
        return;
      }

      if (this.requestModel.DURUM == "VS" || this.requestModel.DURUM == "DB") {
        return;
      }
      this.requestModel.OPRTSAYI = 1; // Plasten de gerek yok direk 1 olarak devam
      if (this.requestModel.OPRTSAYI == 0) {
        // this.operatorPop = true; // Plasten de gerek yok direk 1 olarak devam
        return;
      } else {
        this.operatorPop = false;
      }
      if (this.requestModel.OPRTSAYI == "") {
        this.$vs.notify({
          title: "Hata",
          text: "Operator Sayısı Boş Olamaz..!",
          color: "danger",
          position: "top-center",
        });
        return;
      }

      var satirlar = this.dataSource.store()._array;
      var durusKontrol = satirlar.filter((x) => x.SONDURUSRT == "DB");
      if (durusKontrol.length > 0) {
        this.$vs.notify({
          title: "Hata",
          text: "Önce duruşları bitirmelisiniz..!",
          color: "danger",
          position: "top-center",
        });
        return;
      }

      // iş emri bitirebilme durumuna göre if koyulacak ??

      var tezgahAktifJob = await this.getRunWork(this.requestModel.TEZGAHKOD);
      if (tezgahAktifJob.length > 0) {
        this.$vs.dialog({
          type: "confirm",
          color: "danger",
          title: `İş Emri Bitir`,
          text: "İş Emirlerini Bitirmek İstediğinizden Emin misiniz ?",
          acceptText: "Bitir",
          cancelText: "İptal",
          accept: async () => {
            var listeTezgah = this.requestModel.TEZGAHKOD;
            var listeMps = satirlar[0].EVRAKNO;
            this.$vs.loading();
            var req = {
              queryKey: "Uts1IsEmriBitir",
              args: [
                {
                  key: "@ALTID",
                  value: this.requestModel.ALTID.toString(),
                },
                {
                  key: "@VRDID",
                  value: this.requestModel.VRDID.toString(),
                },
                {
                  key: "@TEZGAH",
                  value: this.requestModel.TEZGAHKOD,
                },
                {
                  key: "@VARDIYAKOD",
                  value: this.requestModel.VARD,
                },
                {
                  key: "@OPERATORKOD",
                  value: this.requestModel.PERSKOD,
                },
                {
                  key: "@OPERATORSAYISI",
                  value: this.requestModel.OPRTSAYI.toString(),
                },
                {
                  key: "@MPSNO",
                  value: satirlar[0].EVRAKNO,
                },
                {
                  key: "@JOBNO",
                  value: satirlar[0].JOBNO,
                },
                {
                  key: "@ERPUSER",
                  value: this.user.erpUserName,
                },
                {
                  key: "@MPSSAYI",
                  value: this.requestModel.MPSSAYI.toString(),
                },
                {
                  key: "@GROUPID",
                  value: this.requestModel.SAYAC
                    ? this.requestModel.SAYAC.toString()
                    : "0",
                },
              ],
            };

            this.$http
              .post("v1/Dynamic/GetAllWithParams", req)
              .then(async (response) => {
                this.$vs.loading.close();
                if (response.status == 200) {
                  this.$vs.dialog({
                    type: "confirm",
                    color: "warning",
                    title: `İş Emri Listesi`,
                    text: "İş Emrini İş Listesinden Çıkarmak İstiyor musunuz?",
                    acceptText: "Çıkart",
                    cancelText: "Hayır",
                    accept: async () => {
                      this.isListesindenCikar(listeTezgah, listeMps);
                    },
                  });
                  // bu ve is listesi çıkar donuse bakmayacakk..
                  if (
                    listeTezgah.substring(0, 3) === "CNC" ||
                    listeTezgah.substring(0, 3) === "VAK"
                  ) {
                    this.kalanMalzemeGeriAlOto(listeTezgah);
                  }

                  await this.ekranTemizle();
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
        });
      } else {
        var satirlar = this.dataSource.store()._array;
        if (satirlar.length == 0) {
          this.$vs.notify({
            title: "Uyarı",
            text: "Başlatılacak İş Emri Seçili Değil..!",
            color: "danger",
            position: "top-center",
          });
          return;
        }
        this.$vs.dialog({
          type: "confirm",
          color: "success",
          title: `İş Emri Başlat`,
          text: "İş Emirlerini Başlatmak İstediğinizden Emin misiniz ?",
          acceptText: "Başlat",
          cancelText: "İptal",
          accept: async () => {
            this.$vs.loading();

            var syc = await this.sayac();
            this.requestModel.SAYAC = syc.toString();

            var req = {
              queryKey: "Uts2IsemriBaslat",
              args: [
                {
                  key: "@GROUPID",
                  value: this.requestModel.SAYAC
                    ? this.requestModel.SAYAC.toString()
                    : "0",
                },
                {
                  key: "@VARDIYAKOD",
                  value: this.requestModel.VARD,
                },
                {
                  key: "@ILKISEMRI",
                  value: satirlar[0].EVRAKNO.toString().padStart(10, " "),
                },
                {
                  key: "@ILKISJOBNO",
                  value: satirlar[0].JOBNO.toString().padStart(16, " "),
                },
                {
                  key: "@TEZGAH",
                  value: this.requestModel.TEZGAHKOD,
                },
                {
                  key: "@OPERASYONKOD",
                  value: satirlar[0].OPKOD.trim(),
                },
                {
                  key: "@OPERATORKOD",
                  value: this.requestModel.PERSKOD,
                },
                {
                  key: "@ERPUSER",
                  value: this.user.erpUserName,
                },
                {
                  key: "@OPERATORSAYISI",
                  value: this.requestModel.OPRTSAYI.toString(),
                },
                {
                  key: "@SATIRSAYISI",
                  value: satirlar.length.toString(),
                },
                {
                  key: "@SATIRLAR",
                  value: JSON.stringify(satirlar),
                },
              ],
            };

            this.$http
              .post("v1/Dynamic/GetAllWithParams", req)
              .then(async (response) => {
                if (response.status == 200) {
                  var tezgahAktifJob = await this.getRunWork(
                    this.requestModel.TEZGAHKOD
                  );
                  var tezgahSatirlar = await this.getWorkRows(
                    this.requestModel.TEZGAHKOD
                  );
                  await this.ekranTemizle();

                  this.dataSource = new DataSource({
                    store: new ArrayStore({
                      data: null,
                      key: "ID",
                    }),
                  });

                  this.requestModel = {
                    PERSKOD: "",
                    PERSAD: "",
                    VARD: "",
                    VARDAD: "",
                    OPRTSAYI: 0,
                    MPSSAYI: 0,
                    DURUM: "",
                    STATU: "",
                    ALTID: 0,
                    VRDID: 0,
                  };

                  if (tezgahAktifJob.length > 0) {
                    this.requestModel = {
                      SAYAC: tezgahAktifJob[0].GROUPID,
                      TEZGAHKOD: tezgahAktifJob[0].TEZGAH,
                      TEZGAHAD: tezgahAktifJob[0].TEZGAHAD,
                      PERSKOD: tezgahAktifJob[0].OPERATOR,
                      PERSAD: tezgahAktifJob[0].OPRTAD,
                      VARD: tezgahAktifJob[0].VARDIYA,
                      VARDAD: "",
                      OPRTSAYI: tezgahAktifJob[0].OPRTSAYI,
                      MPSSAYI: tezgahAktifJob[0].MPSSAYI,
                      DURUM: tezgahAktifJob[0].SONRT,
                      STATU: "",
                      ALTID: tezgahAktifJob[0].ALTID,
                      VRDID: tezgahAktifJob[0].VRDID,
                    };
                    if (tezgahSatirlar.length > 0) {
                      tezgahSatirlar.forEach((or) => {
                        this.uts2UretimSatiriniYuvarla(or);
                        this.dataSource
                          .store()
                          .insert(or)
                          .then(() => this.dataSource.reload());
                      });
                    }
                    this.getForStatus(this.requestModel.DURUM);
                    this.altMalzemeGetir();
                    this.$vs.loading.close();
                    var tur = 1;
                    this.getHataGetir(tur);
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
        });
      }
    },
    async kalanMalzemeGeriAlOto(tezgah) {
      var kriterler = {
        TEZGAH: tezgah,
      };
      var request = {
        FunctionName: "d7kRun",
        MacroName: "D7KSUP007",
        JsonParams: JSON.stringify(kriterler),
        MacroKey: "Uts2MlzGeriAl",
      };

      var response0 = await this.$http.post("Com/RunMacroWithAuth", request);
    },
    async isListesindenCikar(tezgah, mps) {
      this.kriterler1 = {
        queryKey: "Uts2IsListesindenCikar",
        metin1: tezgah,
        metin2: mps,
      };
      var response = await this.$http.post(
        "v1/Dynamic/GetQueryReplaceData",
        this.kriterler1
      );
    },
    async uretimGiris() {
      if (this.requestModel.TEZGAHKOD == "") {
        this.$vs.notify({
          title: "Hata",
          text: "Tezgah Boş Olamaz..!",
          color: "danger",
          position: "top-center",
          time: 4000,
        });
        return;
      }
      if (
        this.requestModel.DURUM !== "OB" &&
        this.requestModel.DURUM !== "VB" &&
        this.requestModel.DURUM !== "DS"
      ) {
        this.$vs.notify({
          title: "Hata",
          text: "Tezgah Çalışır Durumda Olmalı..!",
          color: "danger",
          position: "top-center",
          time: 4000,
        });
        return;
      }

      // Otonom Kontrol

      var otoKontrol = await this.otoKontrolMethod();

      var fireGirisVarmi = await this.fireGirisKontrol();
      if (!fireGirisVarmi) {
        this.$vs.notify({
          title: "Uyarı",
          text: "Kenar Fire Bilgisi Bulunamadı..!",
          color: "warning",
          position: "top-center",
          time: 4000,
        });
        this.fireGirisMethod();
        return;
      }

      // var extruderHammaddeKontrol = await this.extruderHammaddeKontrol();
      // if (!extruderHammaddeKontrol) {
      //   this.$vs.notify({
      //     title: "Uyarı",
      //     text: "Hammadde Bilgisi Bulunamadı..!",
      //     color: "warning",
      //     position: "top-center",
      //     time: 4000,
      //   });
      //   this.extruderHammaddeGirisiMethod();
      //   return;
      // }

      // Eğer otonom kontrol başarısız ise (otBakimKnt == 0), işlemi durdur

      if (!otoKontrol) {
        return;
      }

      this.$vs.loading();

      this.kriterler1 = {
        metin1: this.requestModel.TEZGAHKOD,
        queryKey: "Uts2MpsBaslaKontroller",
      };
      await this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then((response) => {
          this.$vs.loading.close();
          if (response.status == 200) {
            var satirlar = JSON.parse(response.data.data.dataJson);
            if (satirlar.length > 0) {
              var satir = satirlar[0];
              if (satir.SONUC == 1) {
                this.uretimMakine = this.requestModel;
                var rows = this.dataSource.store()._array;
                this.uretimMps = rows[0];
                this.activeTabIndex = 7;
              } else if (satir.SONUC == 0) {
                this.$vs.notify({
                  title: "Uyarı",
                  text: satir.ACIKLAMA,
                  color: "danger",
                  position: "top-center",
                  time: 6000,
                });
              }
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
    async otoKontrolMethod() {
      this.$vs.loading();
      var satirlar = this.dataSource.store()._array;

      this.kriterler1 = {
        metin1: this.requestModel.TEZGAHKOD,
        metin2: satirlar[0].EVRAKNO,
        metin3: this.requestModel.VARD,
        metin4: this.requestModel.PERSKOD,
        queryKey: "Uts2OtonomBakimKontrol",
      };

      return new Promise((resolve, reject) => {
        this.$http
          .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
          .then((response) => {
            this.$vs.loading.close();
            if (response.status == 200) {
              var satirlar = JSON.parse(response.data.data.dataJson);
              if (satirlar.length > 0) {
                var satir = satirlar[0];
                if (satir.otBakimKnt == 0) {
                  this.$vs.notify({
                    title: "Uyarı",
                    text: satir.mtn,
                    color: "danger",
                    position: "top-center",
                    time: 6000,
                  });
                  this.activeTabIndex = 14;
                  this.otobakimMakine = this.requestModel;
                  this.otobakimMps = satir;
                  this.otobakimBilgi = satir.degerler;
                  resolve(false); // Bakım gerekli, false döndür
                } else if (satir.otBakimKnt == 1) {
                  resolve(true); // Kontrol başarılı, true döndür
                } else {
                  resolve(true); // Varsayılan olarak devam et
                }
              } else {
                resolve(true); // Satır yoksa devam et
              }
            } else {
              resolve(true); // Başarılı response ama satır yoksa devam et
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
            reject(error); // Hata durumunda reject
          });
      });
    },
    async etiketBolmeMethod() {
      this.bolmeEtiket = this.requestModel;
      this.digerPopup = false;
      this.activeTabIndex = 8;
    },
    async kucukEtiketYazdir() {
      if (this.requestModel.TEZGAHKOD == "") {
        this.$vs.notify({
          title: "Hata",
          text: "Tezgah Boş Olamaz...!",
          color: "danger",
          position: "top-center",
        });
        return;
      }
      if (
        this.requestModel.DURUM !== "OB" &&
        this.requestModel.DURUM !== "VB" &&
        this.requestModel.DURUM !== "DS"
      ) {
        this.$vs.notify({
          title: "Hata",
          text: "Tezgah Çalışır Durumda Olmalı..!",
          color: "danger",
          position: "top-center",
          time: 4000,
        });
        return;
      }

      var satirlar = this.dataSource.store()._array;
      if (satirlar.length == 0) {
        this.$vs.notify({
          title: "Hata",
          text: "Mps Boş Olamaz...!",
          color: "danger",
          position: "top-center",
        });
        return;
      }
      this.$vs.loading();
      this.kriterler1 = {
        metin1: this.requestModel.TEZGAHKOD,
        metin2: satirlar[0].EVRAKNO,
        queryKey: "Uts2KucukEtkFormAcKontrol",
      };
      await this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then((response) => {
          this.$vs.loading.close();
          if (response.status == 200) {
            var satirlar = JSON.parse(response.data.data.dataJson);
            if (satirlar.length > 0) {
              var form = satirlar[0];
              if (form.SONUC == 1) {
                this.kucukEtiketTezgah = this.requestModel;
                this.kucukEtiketMps = satirlar[0];
                this.kucukEtiketVeri = form;
                this.digerPopup = false;
                this.activeTabIndex = 9;
              } else if (form.SONUC == 0) {
                this.$vs.dialog({
                  title: "Uyarı",
                  text: form.ACIKLAMA,
                  color: "danger",
                  acceptText: "Tamam",
                });
              }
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
    // Form 1 Üretim Şekli
    async formSearch() {
      var readProds = await this.form1Listele();

      this.form1Barcode = "";

      if (readProds != null) {
        if (readProds.length > 0) {
          // Ürün Daha önce okutulmuş mu kontrol ediyorum
          let item = this.form1List.find(
            (el) => el.SERINO === readProds[0].SERINO
          );
          if (item) {
            this.form1Color = "#F3686D"; // Kırmızı
            this.$vs.notify({
              title: "Hata",
              text: "Aynı kod daha önce okutulmuş...!",
              color: "danger",
              position: "top-center",
            });
            return;
          }

          this.readProd = readProds[0];
          if (this.readProd.MPSNO == undefined) {
            this.$vs.notify({
              title: "Hata",
              text: "MPS Boş Olamaz...!",
              color: "danger",
              position: "top-center",
            });
            return;
          }
          if (this.readProd.MPSNO.trim() == "") {
            this.$vs.notify({
              title: "Hata",
              text: "MPS Boş Olamaz...!",
              color: "danger",
              position: "top-center",
            });
            return;
          }
          // Alt Malzeme Kontrolüne gerek yok...
          if (this.readProd.ALTMLZOKT == 0) {
            if (this.readProd.SONUC == 1) {
              this.form1List.push(this.readProd);
              this.form1LastRead = {
                KOD: this.readProd.KOD,
                AD: this.readProd.AD,
                SERINO: this.readProd.SERINO,
                SASENO: this.readProd.SASENO,
                MIK: this.readProd.MIK,
                CHKODU: this.readProd.CHKODU,
                CHADI: this.readProd.CHADI,
              };
              this.form1Color = "#3FCD7E"; // Yeşil
            } else if (this.readProd.SONUC == 0) {
              this.form1Color = "#F3686D"; // Kırmızı
              this.$vs.notify({
                title: "Uyarı",
                text: this.readProd.ACIKLAMA,
                color: "danger",
                position: "top-center",
              });
              return;
            }
          } // Alt Malzeme Kontrolü gerekli...
          else if (this.readProd.ALTMLZOKT == 1) {
            this.form1AltList = [];
            var altMalzeme = await this.form1AltMalzemeGetir(this.readProd.KOD);
            if (altMalzeme != null) {
              if (altMalzeme.length > 0) {
                this.form1AltList = altMalzeme;
                this.form1AltBarcode = "";

                // Burada okutulacak alanları sıfırlıyorum..
                this.form1AltToplam = 0;
                this.form1AltToplamOnay = 0;
                this.form1AltKodlar = "";
                this.form1AltModal = true;
                this.form1AltList.forEach((element) => {
                  element.DURUM = true;
                  this.form1AltToplam = this.form1AltToplam + element.MIK;
                  this.form1AltKodlar =
                    this.form1AltKodlar + element.ALTKOD + ",";
                });
              }
            }
          }
        }
      }
    },
    async form1AltSearch() {
      const parts = this.form1AltBarcode.split("_");
      const result = parts[1]; // 306672 -- 000239136_306672_1_120 10 01 001_
      let item = this.form1AltList.find(
        (el) => el.ALTKOD === result && el.DURUM === true
      );

      if (item) {
        item.DURUM = false;
        this.form1AltToplamOnay = 1 + this.form1AltToplamOnay;
        this.form1AltColor = "#3FCD7E"; // Yeşil
        this.form1AltBarcode = "";
        if (this.form1AltToplam == this.form1AltToplamOnay) {
          this.form1List.push(this.readProd);
          this.form1LastRead = {
            KOD: this.readProd.KOD,
            AD: this.readProd.AD,
            SERINO: this.readProd.SERINO,
            SASENO: this.readProd.SASENO,
            MIK: this.readProd.MIK,
            CHKODU: this.readProd.CHKODU,
            CHADI: this.readProd.CHADI,
          };
          this.form1AltModal = false;
        }
      } else {
        this.form1AltBarcode = "";
        this.form1AltColor = "#F3686D"; // Kırmızı
        this.$vs.notify({
          title: "Hata",
          text: "Hatalı Kod...!",
          color: "danger",
          position: "top-center",
        });
        return;
      }
    },
    mergeDataSourceWithRequest(dataSource, reqList) {
      return reqList
        .map((req) => {
          const matched = dataSource.find(
            (item) => item.EVRAKNO.trim() === req.MPSNO.trim()
          );
          if (!matched) return null;
          return {
            ALTID: this.requestModel.ALTID,
            VRDID: this.requestModel.VRDID,
            TEZGAH: this.requestModel.TEZGAHKOD,
            VARDIYA: this.requestModel.VARD,
            MPSNO: req.MPSNO,
            JOBNO: matched.JOBNO,
            SF_MIKTAR: req.MIK,
            FIRE: 0,
            KOD: req.KOD,
            SERINO: req.SERINO,
            URFISNO: "",
            ERPUSER: this.user.erpUserName,
            OPERATORKOD: this.requestModel.PERSKOD,
            OPERATORSAYISI: this.requestModel.OPRTSAYI,
            MPSSAYI: dataSource.length,
            GROUPID: matched.GROUPID,
          };
        })
        .filter(Boolean);
    },
    async form1insertList(list, fisNo, message) {
      list.forEach((s) => (s.URFISNO = fisNo));
      var req = {
        queryKey: "Uts1Form1UrtBildirListe",
        args: [
          {
            key: "@URFISNO",
            value: fisNo,
          },
          {
            key: "@SATIRLAR",
            value: JSON.stringify(list),
          },
        ],
      };

      this.$http
        .post("v1/Dynamic/GetAllWithParams", req)
        .then(async (response) => {
          if (response.status == 200) {
            this.dataSource = new DataSource({
              store: new ArrayStore({
                data: null,
                key: "ID",
              }),
            });
            var tezgahSatirlar = await this.getWorkRows(
              this.requestModel.TEZGAHKOD
            );
            if (tezgahSatirlar.length > 0) {
              tezgahSatirlar.forEach((or) => {
                this.uts2UretimSatiriniYuvarla(or);
                this.dataSource
                  .store()
                  .insert(or)
                  .then(() => this.dataSource.reload());
              });
            }
            this.form1Modal = false;
            this.$vs.loading.close();
            this.$vs.notify({
              title: "Başarılı",
              text: message,
              color: "success",
              position: "top-center",
              time: 6000,
            });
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
    async form1Onayla() {
      if (this.form1List.length == 0) {
        this.$vs.notify({
          title: "Hata",
          text: "İşlem Hatalı Lütfen Tekrar Deneyiniz !!",
          color: "danger",
          position: "top-center",
        });
        return;
      }
      var list = this.mergeDataSourceWithRequest(
        this.dataSource.store()._array,
        this.form1List
      );
      if (list.length == 0) {
        this.$vs.notify({
          title: "Hata",
          text: "Liste eşleşmiyor..!",
          color: "danger",
          position: "top-center",
        });
        return;
      }
      const req = [];
      this.form1List.forEach((or) => {
        const reqItem = {
          KOD: or.KOD,
          SERINO: or.SERINO,
          MIKTAR: or.MIK,
          CARIKOD: or.CHKODU,
          SASENO: or.SASENO,
          MPSNO: or.MPSNO,
        };
        req.push(reqItem);
      });

      this.$vs.loading();
      // OktList json içinde bir dizi olarak istiyor
      var jsonmodel = {
        TEZGAH: this.requestModel.TEZGAHKOD,
        JSONMODEL: JSON.stringify({ Oktlist: req }),
      };

      var jsonconvert = JSON.stringify(jsonmodel);
      var request = {
        FunctionName: "d7kRun",
        MacroName: "D7KSUP007",
        JsonParams: jsonconvert,
        MacroKey: "Uts1UretimYapBarkod",
      };
      await this.$http
        .post("Com/RunMacroWithAuth", request)
        .then(async (response0) => {
          var response = JSON.parse(response0.data.data);
          if (response.result == true) {
            var fisNo = "";
            // Burayı uzatıcam
            await this.form1insertList(list, fisNo, response.message);
          } else {
            this.$vs.loading.close();
            this.$vs.notify({
              title: "Hata",
              text:
                "İşlem Hatalı Lütfen Tekrar Deneyiniz !!" + response.message,
              color: "danger",
              position: "top-center",
              time: 6000,
            });
            return;
          }
        })
        .catch((response) => {
          this.$vs.loading.close();
          this.$vs.notify({
            title: "Hata",
            text: "İşlem Hatalı Lütfen Tekrar Deneyiniz !" + response.message,
            color: "danger",
            position: "top-center",
          });
        });
    },
    /// Form 2 Üretim Şekli
    async form2Selected(item) {
      this.form2SelectedRow = item;
      this.form2Miktar = 0;
      this.form2Modal = false;
      this.form2SelectModal = true;
    },
    async form2Onayla() {
      this.form2Miktar = this.uts2TamSayi(this.form2Miktar);
      if (this.form2Miktar == 0 || this.form2Miktar == null) {
        this.$vs.notify({
          title: "Hata",
          text: "Hatalı Miktar Girişi...!",
          color: "danger",
          position: "top-center",
        });
        return;
      }
      this.$vs.loading();
      var jsonmodel = {
        TEZGAH: this.requestModel.TEZGAHKOD,
        VARDIYA: this.requestModel.VARD,
        OPERATOR: this.requestModel.PERSKOD,
        MPSNO: this.form2SelectedRow.EVRAKNO,
        MIKTAR: this.form2Miktar,
      };

      var jsonconvert = JSON.stringify(jsonmodel);
      var request = {
        FunctionName: "d7kRun",
        MacroName: "D7KSUP007",
        JsonParams: jsonconvert,
        MacroKey: "Uts1UretimYap",
      };
      await this.$http
        .post("Com/RunMacroWithAuth", request)
        .then(async (response0) => {
          var response = JSON.parse(response0.data.data);
          if (response.result == true) {
            const parts = response.data.split("_");
            // Örnek böyle geliyor.. 25023944_000240536

            var fisNo = parts[0];
            var seriNo = parts[1];
            // parts 1 Üretim Fiş No
            // Parts 2 Seri No
            // Burayı uzatıcam
            await this.form1insert(this.form2SelectedRow, fisNo, seriNo);
          } else {
            this.$vs.loading.close();
            this.$vs.notify({
              title: "Hata",
              text:
                "İşlem Hatalı Lütfen Tekrar Deneyiniz !!" + response.message,
              color: "danger",
              position: "top-center",
              time: 6000,
            });
            return;
          }
        })
        .catch((response) => {
          this.$vs.loading.close();
          this.$vs.notify({
            title: "Hata",
            text: "İşlem Hatalı Lütfen Tekrar Deneyiniz !" + response.message,
            color: "danger",
            position: "top-center",
          });
        });
    },
    async form1insert(selectedRow, fisNo, seriNo) {
      var req = {
        queryKey: "Uts1Form1UrtBildirTekil",
        args: [
          {
            key: "@ALTID",
            value: selectedRow.ALTID.toString(),
          },
          {
            key: "@VRDID",
            value: this.requestModel.VRDID.toString(),
          },
          {
            key: "@URFISNO",
            value: fisNo.toString(),
          },
          {
            key: "@TEZGAH",
            value: this.requestModel.TEZGAHKOD,
          },
          {
            key: "@VARDIYA",
            value: this.requestModel.VARD,
          },
          {
            key: "@MPSNO",
            value: selectedRow.EVRAKNO,
          },
          {
            key: "@JOBNO",
            value: selectedRow.JOBNO,
          },
          {
            key: "@SF_MIKTAR",
            value: this.form2Miktar.toString(),
          },
          {
            key: "@FIRE",
            value: "0",
          },
          {
            key: "@ERPUSER",
            value: this.user.erpUserName,
          },
          {
            key: "@MPSSAYI",
            value: this.requestModel.MPSSAYI.toString(),
          },
          {
            key: "@GROUPID",
            value: selectedRow.GROUPID.toString(),
          },
          {
            key: "@KOD",
            value: selectedRow.KOD,
          },
          {
            key: "@SERINO",
            value: seriNo.toString(),
          },
          {
            key: "@OPERATORKOD",
            value: this.requestModel.PERSKOD,
          },
          {
            key: "@OPERATORSAYISI",
            value: this.requestModel.OPRTSAYI.toString(),
          },
        ],
      };

      this.$http
        .post("v1/Dynamic/GetAllWithParams", req)
        .then(async (response) => {
          if (response.status == 200) {
            this.dataSource = new DataSource({
              store: new ArrayStore({
                data: null,
                key: "ID",
              }),
            });
            var tezgahSatirlar = await this.getWorkRows(
              this.requestModel.TEZGAHKOD
            );
            if (tezgahSatirlar.length > 0) {
              tezgahSatirlar.forEach((or) => {
                this.uts2UretimSatiriniYuvarla(or);
                this.dataSource
                  .store()
                  .insert(or)
                  .then(() => this.dataSource.reload());
              });
            }
            this.form2SelectModal = false;
            this.$vs.loading.close();
            this.$vs.notify({
              title: "Başarılı",
              text: message,
              color: "success",
              position: "top-center",
              time: 6000,
            });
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
    //
    async uretimFireRapor() {
      this.activeTabIndex = 1;
    },
    async backButton() {
      this.activeTabIndex = 0;
      this.kaliteMPS = null;
      this.kaliteModel = null;
      this.kaliteIkaz = false;
      this.kaliteRaporModel = null;
      this.kaliteRaporMPS = null;
      this.urunAgaciMakine = null;
      this.urunAgaciMps = null;
      this.uretimMakine = null;
      this.uretimMps = null;
      this.bolmeEtiket = null;
      this.kucukEtiketTezgah = null;
      this.kucukEtiketMps = null;
      this.etiketGoruntuleTezgah = null;
      this.urunBulTransferTezgah = null;
      this.urunBulTransferSatirlar = null;

      this.isEmriDetayMakine = null;
      this.isEmriDetayMps = null;

      this.otobakimMakine = null;
      this.otobakimMps = null;
      this.otobakimBilgi = null;

      this.tahsisMakine = null;

      this.barcodeCode = this.requestModel.TEZGAHKOD;
      await this.listele();
    },
    // VARDIYA BASLANGIC
    async vardiyaBaslatBitir() {
      if (this.requestModel.TEZGAHKOD == "") {
        this.$vs.notify({
          title: "Hata",
          text: "Tezgah Bilgisi Boş Olamaz..!",
          color: "danger",
          position: "top-center",
        });
        return;
      }
      var durum = await this.selectStatu(this.requestModel.TEZGAHKOD);
      if (durum == null) {
        this.$vs.notify({
          title: "Hata",
          text: "İş Emri Bilgisi Bulunamadı...",
          color: "danger",
          position: "top-center",
          time: 3000,
        });
        return;
      } else {
        if (durum.length == 0) {
          this.$vs.notify({
            title: "Hata",
            text: "İş Emri Bilgisi Bulunamadı...",
            color: "danger",
            position: "top-center",
            time: 3000,
          });
          return;
        }
      }

      if (this.requestModel.PERSKOD == "") {
        this.$vs.notify({
          title: "Hata",
          text: "Personel Bilgisi Boş Olamaz..!",
          color: "danger",
          position: "top-center",
        });
        return;
      }
      if (this.requestModel.VARD == "") {
        this.$vs.notify({
          title: "Hata",
          text: "Vardiya Bilgisi Boş Olamaz..!",
          color: "danger",
          position: "top-center",
        });
        return;
      }
      this.requestModel.OPRTSAYI = 1;

      this.vardiyaSatir = null;

      var satirlar = this.dataSource.store()._array;
      if (satirlar.length > 0) {
        this.vardiyaSatir = satirlar[0];
        if (this.requestModel.DURUM != "VS") {
          this.vardiyaBitir();
        } else if (this.requestModel.DURUM == "VS") {
          this.vardiyaBasla();
        }
      }
    },
    async vardiyaBitir() {
      this.$vs.dialog({
        type: "confirm",
        color: "danger",
        title: `Vardiya Bitir`,
        text: "Vardiya Bitirmek İstediğinizden Emin misiniz ?",
        acceptText: "Bitir",
        cancelText: "İptal",
        accept: async () => {
          var req = {
            queryKey: "Uts1VardiyaBitir",
            args: [
              {
                key: "@VARDIYAKOD",
                value: this.requestModel.VARD,
              },
              {
                key: "@MPSNO",
                value: this.vardiyaSatir.EVRAKNO,
              },
              {
                key: "@JOBNO",
                value: this.vardiyaSatir.JOBNO,
              },
              {
                key: "@TEZGAH",
                value: this.requestModel.TEZGAHKOD,
              },
              {
                key: "@ALTID",
                value: this.requestModel.ALTID.toString(),
              },
              {
                key: "@GROUPID",
                value: this.requestModel.SAYAC
                  ? this.requestModel.SAYAC.toString()
                  : "0",
              },
              {
                key: "@VRDID",
                value: this.requestModel.VRDID.toString(),
              },
              {
                key: "@ERPUSER",
                value: this.user.erpUserName,
              },
              {
                key: "@OPERATORSAYISI",
                value: this.requestModel.OPRTSAYI.toString(),
              },
              {
                key: "@MPSSAYI",
                value: this.requestModel.MPSSAYI.toString(),
              },
              {
                key: "@OPERATORKOD",
                value: this.requestModel.PERSKOD,
              },
            ],
          };

          this.$http
            .post("v1/Dynamic/GetAllWithParams", req)
            .then(async (response) => {
              if (response.status == 200) {
                var tezgahAktifJob = await this.getRunWork(
                  this.requestModel.TEZGAHKOD
                );
                var tezgahSatirlar = await this.getWorkRows(
                  this.requestModel.TEZGAHKOD
                );
                await this.ekranTemizle();

                this.dataSource = new DataSource({
                  store: new ArrayStore({
                    data: null,
                    key: "ID",
                  }),
                });

                this.requestModel = {
                  TEZGAHKOD: "",
                  TEZGAHAD: "",
                  PERSKOD: "",
                  PERSAD: "",
                  VARD: "",
                  VARDAD: "",
                  OPRTSAYI: 0,
                  MPSSAYI: 0,
                  DURUM: "",
                  STATU: "",
                  ALTID: 0,
                  VRDID: 0,
                };

                if (tezgahAktifJob.length > 0) {
                  this.requestModel = {
                    SAYAC: tezgahAktifJob[0].GROUPID,
                    TEZGAHKOD: tezgahAktifJob[0].TEZGAH,
                    TEZGAHAD: tezgahAktifJob[0].TEZGAHAD,
                    PERSKOD: tezgahAktifJob[0].OPERATOR,
                    PERSAD: tezgahAktifJob[0].OPRTAD,
                    VARD: tezgahAktifJob[0].VARDIYA,
                    VARDAD: "",
                    OPRTSAYI: tezgahAktifJob[0].OPRTSAYI,
                    MPSSAYI: tezgahAktifJob[0].MPSSAYI,
                    DURUM: tezgahAktifJob[0].SONRT,
                    STATU: "",
                    ALTID: tezgahAktifJob[0].ALTID,
                    VRDID: tezgahAktifJob[0].VRDID,
                  };
                  if (tezgahSatirlar.length > 0) {
                    tezgahSatirlar.forEach((or) => {
                      this.uts2UretimSatiriniYuvarla(or);
                      this.dataSource
                        .store()
                        .insert(or)
                        .then(() => this.dataSource.reload());
                    });
                  }
                  this.getForStatus(this.requestModel.DURUM);
                  this.$vs.loading.close();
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
      });
    },
    async vardiyaBasla() {
      this.$vs.dialog({
        type: "confirm",
        color: "success",
        title: `Vardiya Basla`,
        text: "Vardiya Başlamak İstediğinizden Emin misiniz ?",
        acceptText: "Başlat",
        cancelText: "İptal",
        accept: async () => {
          var req = {
            queryKey: "Uts1VardiyaBasla",
            args: [
              {
                key: "@VARDIYAKOD",
                value: this.requestModel.VARD,
              },
              {
                key: "@MPSNO",
                value: this.vardiyaSatir.EVRAKNO,
              },
              {
                key: "@JOBNO",
                value: this.vardiyaSatir.JOBNO,
              },
              {
                key: "@TEZGAH",
                value: this.requestModel.TEZGAHKOD,
              },
              {
                key: "@ALTID",
                value: this.requestModel.ALTID.toString(),
              },
              {
                key: "@GROUPID",
                value: this.requestModel.SAYAC
                  ? this.requestModel.SAYAC.toString()
                  : "0",
              },
              {
                key: "@ERPUSER",
                value: this.user.erpUserName,
              },
              {
                key: "@OPERATORSAYISI",
                value: this.requestModel.OPRTSAYI.toString(),
              },
              {
                key: "@MPSSAYI",
                value: this.requestModel.MPSSAYI.toString(),
              },
              {
                key: "@OPERATORKOD",
                value: this.requestModel.PERSKOD,
              },
            ],
          };

          this.$http
            .post("v1/Dynamic/GetAllWithParams", req)
            .then(async (response) => {
              if (response.status == 200) {
                var tezgahAktifJob = await this.getRunWork(
                  this.requestModel.TEZGAHKOD
                );
                var tezgahSatirlar = await this.getWorkRows(
                  this.requestModel.TEZGAHKOD
                );

                await this.ekranTemizle();

                this.dataSource = new DataSource({
                  store: new ArrayStore({
                    data: null,
                    key: "ID",
                  }),
                });

                this.requestModel = {
                  TEZGAHKOD: "",
                  TEZGAHAD: "",
                  PERSKOD: "",
                  PERSAD: "",
                  VARD: "",
                  VARDAD: "",
                  OPRTSAYI: 0,
                  MPSSAYI: 0,
                  DURUM: "",
                  STATU: "",
                  ALTID: 0,
                  VRDID: 0,
                };

                if (tezgahAktifJob.length > 0) {
                  this.requestModel = {
                    SAYAC: tezgahAktifJob[0].GROUPID,
                    TEZGAHKOD: tezgahAktifJob[0].TEZGAH,
                    TEZGAHAD: tezgahAktifJob[0].TEZGAHAD,
                    PERSKOD: tezgahAktifJob[0].OPERATOR,
                    PERSAD: tezgahAktifJob[0].OPRTAD,
                    VARD: tezgahAktifJob[0].VARDIYA,
                    VARDAD: "",
                    OPRTSAYI: tezgahAktifJob[0].OPRTSAYI,
                    MPSSAYI: tezgahAktifJob[0].MPSSAYI,
                    DURUM: tezgahAktifJob[0].SONRT,
                    STATU: "",
                    ALTID: tezgahAktifJob[0].ALTID,
                    VRDID: tezgahAktifJob[0].VRDID,
                  };
                  if (tezgahSatirlar.length > 0) {
                    tezgahSatirlar.forEach((or) => {
                      this.uts2UretimSatiriniYuvarla(or);
                      this.dataSource
                        .store()
                        .insert(or)
                        .then(() => this.dataSource.reload());
                    });
                  }
                  this.getForStatus(this.requestModel.DURUM);
                  this.$vs.loading.close();
                  var tur = 1;
                  this.getHataGetir(tur);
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
      });
    },
    // VARDİYA BITIS
    // DURUS BASLANGIC
    async sendDurus(item) {
      if (item.ACIKLAMA == "VAR" && this.durusAciklama == "") {
        this.$vs.notify({
          title: "Uyarı",
          text: "Lütfen açıklama girişi yapınız..!",
          color: "warning",
          position: "top-center",
        });
        return;
      }

      this.$vs.dialog({
        type: "confirm",
        color: "success",
        title: `Duruş Başlat`,
        text: "Duruş Başlatmak İstediğinizden Emin misiniz ?",
        acceptText: "Başlat",
        cancelText: "İptal",
        accept: async () => {
          var req = {
            queryKey: "Uts1DurusBaslat",
            args: [
              {
                key: "@VARDIYAKOD",
                value: this.requestModel.VARD,
              },
              {
                key: "@MPSNO",
                value: this.durusSatir.EVRAKNO,
              },
              {
                key: "@JOBNO",
                value: this.durusSatir.JOBNO,
              },
              {
                key: "@TEZGAH",
                value: this.requestModel.TEZGAHKOD,
              },
              {
                key: "@OPERASYON",
                value: "",
              },
              {
                key: "@DURMASEBEBI",
                value: item.KOD,
              },
              {
                key: "@ALTID",
                value: this.durusSatir.ALTID.toString(),
              },
              {
                key: "@GROUPID",
                value: this.durusSatir.GROUPID.toString(),
              },
              {
                key: "@VRDID",
                value: this.requestModel.VRDID.toString(),
              },
              {
                key: "@DURUSACIKLAMA",
                value: this.durusAciklama,
              },
              {
                key: "@ERPUSER",
                value: this.user.erpUserName,
              },
              {
                key: "@OPERATORSAYISI",
                value: this.requestModel.OPRTSAYI.toString(),
              },
              {
                key: "@MPSSAYI",
                value: this.requestModel.MPSSAYI.toString(),
              },
              {
                key: "@OPERATORKOD",
                value: this.requestModel.PERSKOD,
              },
            ],
          };

          this.$http
            .post("v1/Dynamic/GetAllWithParams", req)
            .then((response) => {
              if (response.status == 200) {
                var satir = JSON.parse(response.data.data.dataJson);
                this.durusSatir.DURUSID = satir[0].DURUSID;
                this.durusSatir.SONDURUSRT = "DB";
                this.requestModel.DURUM = "DB";
                this.durusPop = false;
                this.dataSource.reload();
                this.$vs.loading.close();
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
      });
    },
    async sendDurusBitir() {
      this.$vs.dialog({
        type: "confirm",
        color: "success",
        title: `Duruş Bitir`,
        text: "Duruş Bitirmek İstediğinizden Emin misiniz ?",
        acceptText: "Bitir",
        cancelText: "İptal",
        accept: async () => {
          var req = {
            queryKey: "Uts1DurusBitir",
            args: [
              {
                key: "@VARDIYAKOD",
                value: this.requestModel.VARD,
              },
              {
                key: "@MPSNO",
                value: this.durusSatir.EVRAKNO,
              },
              {
                key: "@JOBNO",
                value: this.durusSatir.JOBNO,
              },
              {
                key: "@TEZGAH",
                value: this.requestModel.TEZGAHKOD,
              },
              {
                key: "@OPERASYON",
                value: "",
              },
              {
                key: "@DURUSID",
                value: this.durusSatir.DURUSID.toString(),
              },
              {
                key: "@DURMASEBEBI",
                value: this.durusSatir.DURMA_SEBEBI,
              },
              {
                key: "@ALTID",
                value: this.durusSatir.ALTID.toString(),
              },
              {
                key: "@GROUPID",
                value: this.durusSatir.GROUPID.toString(),
              },
              {
                key: "@VRDID",
                value: this.requestModel.VRDID.toString(),
              },
              {
                key: "@ERPUSER",
                value: this.user.erpUserName,
              },
              {
                key: "@OPERATORSAYISI",
                value: this.requestModel.OPRTSAYI.toString(),
              },
              {
                key: "@MPSSAYI",
                value: this.requestModel.MPSSAYI.toString(),
              },
              {
                key: "@OPERATORKOD",
                value: this.requestModel.PERSKOD,
              },
            ],
          };

          this.$http
            .post("v1/Dynamic/GetAllWithParams", req)
            .then((response) => {
              if (response.status == 200) {
                var satir = JSON.parse(response.data.data.dataJson);
                this.durusSatir.DURUSID = satir[0].DURUSID;
                this.durusSatir.SONDURUSRT = "DS";
                this.requestModel.DURUM = "DS";
                this.dataSource.reload();
                this.$vs.loading.close();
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
      });
    },
    // buraya gelip başlangıç mı bitiş mi onu ayırıyorum..
    async rowChangeStatu(item, statu) {
      this.durusSatir = item;
      this.kriterler1 = {
        metin1: item.EVRAKNO,
        metin2: this.requestModel.TEZGAHKOD,
        queryKey: "Uts1DurumOnKontrol",
      };
      await this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then(async (response) => {
          this.$vs.loading.close();
          if (response.status == 200) {
            var satirlar = JSON.parse(response.data.data.dataJson);

            // Burada kontrol ettim ve daha hiç kayıt yok yani durum hiç değişmemiş.
            if (satirlar.length == 0) {
              if (statu == "DURUSBASLA") {
                this.durusAciklama = "";
                this.durusPop = true;
              } else if (statu == "DURUSSONLANDIR") {
                this.sendDurusBitir();
              }
            } else {
              var durumID = satirlar[0].SON_DURUM_ID;
              console.log(item);
              console.log(durumID);
              if (durumID == item.DURUSID) {
                if (statu == "DURUSBASLA") {
                  this.durusAciklama = "";
                  this.durusPop = true;
                } else if (statu == "DURUSSONLANDIR") {
                  this.sendDurusBitir();
                }
              } else {
                this.$vs.notify({
                  title: "Uyarı",
                  text: "İş Emrinde Değişiklik Yapılmış Satırlar Güncelleniyor..!",
                  color: "Warning",
                  position: "top-center",
                });
                this.dataSource = new DataSource({
                  store: new ArrayStore({
                    data: null,
                    key: "ID",
                  }),
                });
                var tezgahSatirlar = await this.getWorkRows(
                  this.requestModel.TEZGAHKOD
                );
                if (tezgahSatirlar.length > 0) {
                  tezgahSatirlar.forEach((or) => {
                    this.uts2UretimSatiriniYuvarla(or);
                    this.dataSource
                      .store()
                      .insert(or)
                      .then(() => this.dataSource.reload());
                  });
                }
                return;
              }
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
    // DURUS BITIS
    // Sorgulama istekleri Altta
    // FORM 1 Listele

    async form1AltMalzemeGetir(kod) {
      this.kriterler1 = {
        metin1: kod,
        queryKey: "Uts1AltMlzOkutmaKontrol",
      };
      var response = await this.$http.post(
        "v1/Dynamic/GetQueryReplaceData",
        this.kriterler1
      );
      var sorguSonucu = JSON.parse(response.data.data.dataJson);

      return sorguSonucu;
    },
    // Barkod Listeleme ve alt kısımdakiler sorgu istekleri

    async listele() {
      this.ikazMusteriBut = false;
      try {
        if (this.barcodeCode == null || this.barcodeCode == "") {
          return;
        }
        this.$vs.loading();
        if (this.barcodeCode) {
          this.barcodeCode = this.barcodeCode.toUpperCase();
        }

        var tezgahBilgileri = await this.selectTezgah(this.barcodeCode);
        var tezgahDurumu = await this.selectStatu(this.barcodeCode);

        if (tezgahBilgileri.length > 0) {
          if (tezgahDurumu.length > 0) {
            var tezgahAktifJob = await this.getRunWork(this.barcodeCode);
            var tezgahSatirlar = await this.getWorkRows(this.barcodeCode);
            await this.ekranTemizle();

            if (tezgahAktifJob.length > 0) {
              this.requestModel = {
                SAYAC: tezgahAktifJob[0].GROUPID,
                TEZGAHKOD: tezgahAktifJob[0].TEZGAH,
                TEZGAHAD: tezgahAktifJob[0].TEZGAHAD,
                PERSKOD: tezgahAktifJob[0].OPERATOR,
                PERSAD: tezgahAktifJob[0].OPRTAD,
                VARD: tezgahAktifJob[0].VARDIYA,
                VARDAD: "",
                OPRTSAYI: tezgahAktifJob[0].OPRTSAYI,
                MPSSAYI: tezgahAktifJob[0].MPSSAYI,
                DURUM: tezgahAktifJob[0].SONRT,
                STATU: tezgahAktifJob[0].STATU,
                ALTID: tezgahAktifJob[0].ALTID,
                VRDID: tezgahAktifJob[0].VRDID,
              };
              if (tezgahSatirlar.length > 0) {
                tezgahSatirlar.forEach((or) => {
                  this.uts2UretimSatiriniYuvarla(or);
                  this.dataSource
                    .store()
                    .insert(or)
                    .then(() => this.dataSource.reload());
                });
              }
              this.getForStatus(this.requestModel.DURUM);
              // Eğer Durum "VS" Operator ve Vardiya alanı boş olacak...! Adam vardiyayı okutup tekrar vardiya başlatacak..
              if (this.requestModel.DURUM == "VS") {
                this.requestModel.VARDIYA = "";
                this.requestModel.VARD = "";
                this.requestModel.PERSKOD = "";
                this.requestModel.PERSAD = "";
                this.requestModel.VRDID = 0;
              }
            }
          } else {
            this.dataSource = new DataSource({
              store: new ArrayStore({
                data: null,
                key: "ID",
              }),
            });

            this.requestModel = {
              TEZGAHKOD: "",
              TEZGAHAD: "",
              PERSKOD: "",
              PERSAD: "",
              VARD: "",
              VARDAD: "",
              OPRTSAYI: 0,
              MPSSAYI: 0,
              DURUM: "",
              STATU: "",
              ALTID: 0,
              VRDID: 0,
            };
            this.requestModel.TEZGAHKOD = tezgahBilgileri[0].KOD;
            this.requestModel.TEZGAHAD = tezgahBilgileri[0].AD;
          }
        }

        // Burada bir üretim oluştururken satır ekleme mevcut aksi halde satır eklemeye durum herhangi bir şekilde dolu ise izin vermem
        var mpsBilgileri = await this.selectMPS(this.barcodeCode);
        if (mpsBilgileri.length > 0) {
          if (this.requestModel.DURUM == "") {
            if (this.requestModel.TEZGAHKOD != "") {
              if (mpsBilgileri[0].ACIK_KAPALI == "K") {
                this.$vs.notify({
                  title: "Hata",
                  text: "Kapalı İş Emrini Okutamazsınız..!",
                  color: "danger",
                  position: "top-center",
                });
              } else {
                var satirlar = this.dataSource.store()._array;

                if (satirlar.length > 0) {
                  this.$vs.notify({
                    title: "Uyarı",
                    text: "Birden Fazla İş Emri Çalıştıramazsınız...!",
                    color: "danger",
                    position: "top-center",
                  });
                  this.barcodeCode = "";
                  this.$vs.loading.close();
                  return;
                } else {
                  await this.operasyonKontrol(
                    this.barcodeCode,
                    this.requestModel.TEZGAHKOD
                  );
                }
              }
            } else {
              this.$vs.notify({
                title: "Uyarı",
                text: "Önce Tezgah Okutmanız Gerekiyor...!",
                color: "danger",
                position: "top-center",
              });
            }
          } else {
            this.$vs.notify({
              title: "Hata",
              text: "Sonradan İş Emri Ekleyemezsiniz..!",
              color: "danger",
              position: "top-center",
            });
          }
        }

        var vardiyaBilgileri = await this.selectVardiya(this.barcodeCode);
        if (vardiyaBilgileri.length > 0) {
          this.requestModel.VARD = vardiyaBilgileri[0].KOD;
          this.requestModel.VARDAD = vardiyaBilgileri[0].AD;
        }

        var personelBilgileri = await this.selectPersonel(this.barcodeCode);
        if (personelBilgileri.length > 0) {
          this.requestModel.PERSKOD = personelBilgileri[0].KOD;
          this.requestModel.PERSAD = personelBilgileri[0].AD;
        }
        var tur = 2;
        this.barcodeCode = "";
        await this.getHataGetir(tur);
        await this.altMalzemeGetir();
        await this.vardiyaUrtListGetir();
        await this.aciklamaGetir();
        await this.resimleriGetir();
        await this.kaliplariGetir();

        this.$vs.loading.close();
      } catch (error) {
        this.$vs.loading.close();
        console.log(error);
      }
    },
    async aciklamaGetir() {
      this.notes = "";
      var satir = this.dataSource.store()._array;
      if (satir.length > 0) {
        satir = satir[0];
      } else {
        return;
      }
      this.kriterler1 = {
        metin1: satir.EVRAKNO,
        metin2: this.requestModel.TEZGAHKOD,
        queryKey: "Uts2MpsAciklamaGetir",
      };
      this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then((response) => {
          var satirlar = JSON.parse(response.data.data.dataJson);
          this.notes = satirlar[0].ack;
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
    async resimleriGetir() {
      this.images = [];
      var satir = this.dataSource.store()._array;
      if (satir.length > 0) {
        satir = satir[0];
      } else {
        return;
      }
      this.kriterler1 = {
        metin1: satir.EVRAKNO,
        queryKey: "Uts2ResimGetir",
      };
      this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then((response) => {
          var satirlar = JSON.parse(response.data.data.dataJson);
          let resimObj = satirlar[0];

          // RESIM1–RESIM4 arasındaki geçerli yolları al
          this.images = Object.values(resimObj)
            .filter((url) => url && url.trim() !== "")
            .map((url) => {
              // UNC yolunu HTTP URL'e dönüştür (örnek: \\SERVER\ -> http://SERVER/)
              return url.trim().replace(/^\\\\/, "").replace(/\\/g, "/");
              // return ("http://" + url.trim().replace(/^\\\\/, "").replace(/\\/g, "/")); eski versiyon..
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
    async kaliplariGetir() {
      this.kalipBilgisi = "";
      var satir = this.dataSource.store()._array;
      if (satir.length > 0) {
        satir = satir[0];
      } else {
        return;
      }
      this.kriterler1 = {
        metin1: satir.EVRAKNO,
        metin2: this.requestModel.TEZGAHKOD,
        queryKey: "Uts2KalipGetir",
      };
      this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then((response) => {
          var satirlar = JSON.parse(response.data.data.dataJson);
          this.kalipAdres = satirlar[0].kalipAdres;
          this.kalipAd = satirlar[0].kalipAd;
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

    async getWorkRows(barcodeCode) {
      this.kriterler1 = {
        metin1: barcodeCode,
        queryKey: "Uts2CalisanMpslerGetir",
      };
      var response = await this.$http.post(
        "v1/Dynamic/GetQueryReplaceData",
        this.kriterler1
      );
      var sorguSonucu = JSON.parse(response.data.data.dataJson);

      return sorguSonucu;
    },
    async getRunWork(barcodeCode) {
      this.kriterler1 = {
        metin1: barcodeCode,
        queryKey: "Uts2CalisanIsiGetir",
      };
      var response = await this.$http.post(
        "v1/Dynamic/GetQueryReplaceData",
        this.kriterler1
      );
      var sorguSonucu = JSON.parse(response.data.data.dataJson);

      return sorguSonucu;
    },
    async selectStatu(barcodeCode) {
      this.kriterler1 = {
        metin1: barcodeCode,
        queryKey: "Uts1TezgahCalismaKontrol",
      };
      var response = await this.$http.post(
        "v1/Dynamic/GetQueryReplaceData",
        this.kriterler1
      );
      var sorguSonucu = JSON.parse(response.data.data.dataJson);

      return sorguSonucu;
    },
    async vardiyaUrtListGetir() {
      var satir = this.dataSource.store()._array;
      if (satir.length > 0) {
        satir = satir[0];
        this.vardiyaSource = new DataSource({
          store: new ArrayStore({
            data: null,
          }),
        });
      } else {
        this.vardiyaSource = new DataSource({
          store: new ArrayStore({
            data: null,
          }),
        });
      }
      this.kriterler1 = {
        metin1: this.requestModel.TEZGAHKOD,
        metin2: satir.EVRAKNO,
        queryKey: "Uts2VardiyaUretimList",
      };
      this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then((response) => {
          var satirlar = JSON.parse(response.data.data.dataJson);

          satirlar.forEach((or) => {
            this.uts2VardiyaSatiriniYuvarla(or);
            this.vardiyaSource
              .store()
              .insert(or)
              .then(() => this.vardiyaSource.reload());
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
    async altMalzemeGetir() {
      var satir = this.dataSource.store()._array;
      if (satir.length > 0) {
        satir = satir[0];
        this.detaySource = new DataSource({
          store: new ArrayStore({
            data: null,
          }),
        });
      } else {
        this.detaySource = new DataSource({
          store: new ArrayStore({
            data: null,
          }),
        });
      }
      this.kriterler1 = {
        metin1: this.requestModel.TEZGAHKOD,
        metin2: satir.EVRAKNO,
        queryKey: "Uts2AltMlzList",
      };
      this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then((response) => {
          var satirlar = JSON.parse(response.data.data.dataJson);
          satirlar.forEach((or) => {
            this.uts2DetaySatiriniYuvarla(or);
            this.detaySource
              .store()
              .insert(or)
              .then(() => this.detaySource.reload());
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
    async selectPersonel(barcodeCode) {
      this.kriterler1 = {
        metin1: barcodeCode,
        queryKey: "Uts1PersonelKontrol",
      };
      var response = await this.$http.post(
        "v1/Dynamic/GetQueryReplaceData",
        this.kriterler1
      );
      var sorguSonucu = JSON.parse(response.data.data.dataJson);

      return sorguSonucu;
    },
    async selectVardiya(barcodeCode) {
      this.kriterler1 = {
        metin1: barcodeCode,
        queryKey: "Uts1VardiyaKontrol",
      };
      var response = await this.$http.post(
        "v1/Dynamic/GetQueryReplaceData",
        this.kriterler1
      );
      var sorguSonucu = JSON.parse(response.data.data.dataJson);

      return sorguSonucu;
    },
    async selectTezgah(barcodeCode) {
      this.kriterler1 = {
        metin1: barcodeCode,
        queryKey: "Uts1TezgahKontrol",
      };
      var response = await this.$http.post(
        "v1/Dynamic/GetQueryReplaceData",
        this.kriterler1
      );
      var sorguSonucu = JSON.parse(response.data.data.dataJson);

      return sorguSonucu;
    },
    async selectMPS(barcodeCode) {
      this.kriterler1 = {
        metin1: barcodeCode,
        queryKey: "Uts1MpsKontrol",
      };
      var response = await this.$http.post(
        "v1/Dynamic/GetQueryReplaceData",
        this.kriterler1
      );
      var sorguSonucu = JSON.parse(response.data.data.dataJson);

      return sorguSonucu;
    },
    async operasyonKontrol(barcodeCode, tezgah) {
      this.kriterler1 = {
        metin1: barcodeCode,
        metin2: tezgah,
        queryKey: "Uts2GetMpstTable",
      };
      this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then((response) => {
          var satirlar = JSON.parse(response.data.data.dataJson);
          this.uts2UretimSatiriniYuvarla(satirlar[0]);

          this.dataSource = new DataSource({
            store: new ArrayStore({
              data: satirlar,
            }),
          });
          this.dataSource.reload();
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
    async duruslariGetir() {
      this.kriterler1 = {
        queryKey: "Uts1DurusListesi",
      };
      var response = await this.$http.post(
        "v1/Dynamic/GetQueryReplaceData",
        this.kriterler1
      );
      this.durusTipleri = JSON.parse(response.data.data.dataJson);
    },
    async formSec(mpsNos) {
      // Uts1UrtFormSec
      this.kriterler1 = {
        metin1: mpsNos,
        queryKey: "Uts1UrtFormSec",
      };
      var response = await this.$http.post(
        "v1/Dynamic/GetQueryReplaceData",
        this.kriterler1
      );
      var sorguSonucu = JSON.parse(response.data.data.dataJson);

      return sorguSonucu;
    },
    async form1Listele() {
      this.kriterler1 = {
        metin1: this.form1Barcode,
        metin2: this.mpsNos,
        queryKey: "Uts1BarkodCozumle",
      };
      var response = await this.$http.post(
        "v1/Dynamic/GetQueryReplaceData",
        this.kriterler1
      );
      var sorguSonucu = JSON.parse(response.data.data.dataJson);

      return sorguSonucu;
    },
    //
    async ekranTemizle() {
      this.ikazMusteriBut = false;
      this.dataSource = new DataSource({
        store: new ArrayStore({
          data: null,
          key: "ID",
        }),
      });
      this.detaySource = new DataSource({
        store: new ArrayStore({
          data: null,
        }),
      });
      this.barcodeCode = "";
      this.requestModel = {
        SAYAC: "",
        TEZGAHKOD: "",
        TEZGAHAD: "",
        PERSKOD: "",
        PERSAD: "",
        VARD: "",
        VARDAD: "",
        OPRTSAYI: 0,
        MPSSAYI: 0,
        DURUM: "",
        STATU: "",
        ALTID: 0,
        VRDID: 0,
      };
      this.durusAciklama = "";
      this.durusSatir = null;
      this.vardiyaSatir = null;
      this.notes = "";
    },
    async sayac() {
      var response = await this.$http.get(
        "Sayac/Generate?count=1&name=UTSSAYAC"
      );
      return response.data[0];
    },
    async closeModal() {
      this.form1Modal = false;
      this.form2Modal = false;
      this.form1AltModal = false;
      this.form2SelectModal = false;
    },
    async closeAltModal() {
      this.form1AltModal = false;
    },

    // Dinamik CSS için methodlar

    getBorderColor(durum) {
      switch (durum) {
        case "OB":
          return "#3FCD7E";
        case "DS":
          return "#3FCD7E";
        case "DB":
          return "#db4747";
        case "VS":
          return "#9A32CD";
        case "VB":
          return "#3FCD7E";
        default:
          return "#fff";
      }
    },
    getForStatus(status) {
      switch (status) {
        case "OB":
          return (this.requestModel.STATU = "Çalışma Devam Ediyor");
        case "VB":
          return (this.requestModel.STATU = "Çalışma Devam Ediyor");
        case "VS":
          return (this.requestModel.STATU = "Vardiya Bitti"); // mor çerçeve Operator ve Vardiya alanı boş olacak...! Adam vardiyayı okutup tekrar vardiya başlatacak..

        default:
          return (this.requestModel.STATU = ""); // Diğer durumlar için sınıf eklenmez
      }
    },
    onRowPrepared(e) {
      if (e.rowType === "data") {
        // Örnek: status alanına göre renk belirleme
        if (e.data.SONDURUSRT === "") {
          e.rowElement.style.backgroundColor = "#d4edda"; //d4edda
        } else if (e.data.SONDURUSRT === "DS") {
          e.rowElement.style.backgroundColor = "#69D99B"; // Kırmızı
        } else if (e.data.SONDURUSRT === "DB") {
          e.rowElement.style.backgroundColor = "#f8d7da";
        }
      }

      if (this.requestModel.DURUM == "VS") {
        e.rowElement.style.backgroundColor = "#FFFFE1";
      }
    },
  },
};
</script>

<style>
.disabled-tab {
  pointer-events: none !important;

  cursor: not-allowed;
}
</style>
