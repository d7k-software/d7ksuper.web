<template>
  <div id="urun-agaci-page" class="vx-row">
    <div class="vx-col w-full">
      <vs-tabs v-model="tabIndex">
        <vs-tab label="Ürün Ağacı">
          <div class="vx-row">
            <div class="vx-col w-full lg:w-1/12 mt-5">
              <div class="vx-row">
                <div class="vx-col w-full">
                  <div class="vx-row">
                    <div class="vx-col w-full lg:w-6/12 pl-1 pr-1">
                      <vs-button
                        color="orange"
                        icon="icon-chevrons-left"
                        icon-pack="feather"
                        class="w-full"
                        @click="ilkEvrakaGit"
                      ></vs-button>
                    </div>
                    <div class="vx-col w-full lg:w-6/12 pl-1 pr-1">
                      <vs-button
                        color="orange"
                        icon="icon-chevrons-right"
                        icon-pack="feather"
                        class="w-full"
                        @click="sonEvrakaGit"
                      ></vs-button>
                    </div>
                  </div>
                  <div class="vx-row mt-2">
                    <div class="vx-col w-full lg:w-6/12 pl-1 pr-1">
                      <vs-button
                        color="#ff7c00"
                        icon="icon-chevron-left"
                        icon-pack="feather"
                        class="w-full"
                        @click="birOncekiEvrakaGit"
                      ></vs-button>
                    </div>
                    <div class="vx-col w-full lg:w-6/12 pl-1 pr-1">
                      <vs-button
                        color="#ff7c00"
                        icon="icon-chevron-right"
                        icon-pack="feather"
                        class="w-full"
                        @click="birSonrakiEvrakaGit"
                      ></vs-button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div class="vx-col w-full lg:w-3/12 mt-5">
              <div class="vx-row">
                <div class="vx-col w-full lg:w-11/12">
                  <div class="vx-row">
                    <div class="vx-col w-full lg:w-2/12 pl-1 pr-1">
                      <vs-button
                        color="success"
                        class="w-full"
                        size="small"
                        style="height: 83px; padding: 0"
                        @click="yeniSiparis"
                      >
                        <feather-icon icon="PlusCircleIcon"></feather-icon>
                        <br />Yeni Evrak
                      </vs-button>
                    </div>
                    <div class="vx-col w-full lg:w-2/12 pl-1 pr-1">
                      <vs-button
                        color="dark"
                        class="w-full"
                        size="small"
                        style="height: 83px; padding: 0"
                        :disabled="BOMU01E.EVRAKNO == ''"
                        @click="urunAgaciKopyala()"
                      >
                        <feather-icon icon="CopyIcon"></feather-icon>
                        <br />Kopyala
                      </vs-button>
                    </div>
                    <div class="vx-col w-full lg:w-2/12 pl-1 pr-1">
                      <vs-button
                        color="danger"
                        class="w-full"
                        size="small"
                        style="height: 83px; padding: 0"
                        @click="yanUrunEkle()"
                      >
                        <feather-icon icon="PlusCircleIcon"></feather-icon>
                        <br />Yan Ürün Ekle
                      </vs-button>
                    </div>
                    <div class="vx-col w-full lg:w-2/12 pl-1 pr-1">
                      <vs-button
                        color="warning"
                        class="w-full"
                        size="small"
                        style="height: 83px; padding: 0"
                        @click="satirEkle()"
                      >
                        <feather-icon icon="PlusCircleIcon"></feather-icon>
                        <br />Ham Madde Ekle
                      </vs-button>
                    </div>
                    <div class="vx-col w-full lg:w-2/12 pl-1 pr-1">
                      <vs-button
                        color="warning"
                        class="w-full"
                        size="small"
                        style="height: 83px; padding: 0"
                        @click="tezgahEkle(''), (popup2Add = true)"
                      >
                        <feather-icon icon="PlusCircleIcon"></feather-icon>
                        <br />Tezgah Ekle
                      </vs-button>
                    </div>
                    <div class="vx-col w-full lg:w-2/12 pl-1 pr-1">
                      <vs-button
                        color="success"
                        class="w-full"
                        size="small"
                        style="height: 83px; padding: 0"
                        @click="kaydet()"
                      >
                        <feather-icon icon="SaveIcon"></feather-icon>
                        <br />Kaydet
                      </vs-button>
                    </div>
                  </div>
                </div>
                <div class="vx-col w-full lg:w-1/12">
                  <div class="vx-row"> 
                    <div class="vx-col w-full pl-1 pr-0">
                      <vs-button
                        color="danger"
                        class="w-full"
                        size="small"
                        style="height: 83px !important; padding: 0"
                        @click="
                          () => {
                            silPopup = true;
                          }
                        "
                      >
                        <feather-icon icon="Trash2Icon" svgClasses="w-5 h-5"></feather-icon>
                        <br />Sil
                      </vs-button>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div class="vx-col w-full lg:w-8/12 urun-agaci-form-panel">
              <div class="vx-row urun-agaci-kriter-row">
                <div class="vx-col w-full lg:w-2/12">
                  <evraklari-Ac
                    :evrakNo="BOMU01E.EVRAKNO"
                    :module="'BOMU01E'"
                  ></evraklari-Ac>
                </div>

                <div class="vx-col w-full lg:w-5/12">
                  <label
                    class="kriter-label"
                    :class="{
                      'kriter-label-error': isKriterLabelError('dissecilenUrun'),
                    }"
                    >Ürün Seçiniz</label
                  >
                  <div class="kriter-input-wrap kriter-v-select-wrap">
                    <v-select
                      class="kriter-v-select"
                      label="AD"
                      :filterable="false"
                      :options="urunler"
                      v-model="dissecilenUrun"
                      :getOptionLabel="(urunler) => urunler.AD"
                      @search="disurunonSearch"
                      @input="urunAgaci(dissecilenUrun)"
                    >
                      <template slot="no-options">Ürün ara..</template>
                      <template slot="option" slot-scope="option">
                        <div class="d-center">
                          <b>{{ option["KOD"] }}</b>
                          - {{ option["AD"] }}- {{ option["IUNIT"] }}
                        </div>
                      </template>
                      <template slot="selected-option" slot-scope="option">
                        <div class="selected d-center">
                          <b>{{ option["KOD"] }}</b>
                          - {{ option["AD"] }} - {{ option["IUNIT"] }}
                        </div>
                      </template>
                    </v-select>
                  </div>
                </div>

                <div class="vx-col w-full lg:w-5/12">
                  <div class="vx-row">
                    <div class="vx-col w-full lg:w-6/12">
                      <label
                        class="kriter-label"
                        :class="{
                          'kriter-label-error':
                            isKriterLabelError('MAMULMIKTAR'),
                        }"
                        >Mamul Miktar</label
                      >
                      <div class="kriter-input-wrap">
                        <vs-input
                          v-model="BOMU01E.MAMULMIKTAR"
                          label
                          class="w-full kriter-input"
                          autocomplete="nope"
                          type="number"
                        />
                        <button
                          v-if="hasMiktarKriter(BOMU01E.MAMULMIKTAR)"
                          type="button"
                          class="kriter-clear-btn"
                          title="Temizle"
                          @click="clearKriter('MAMULMIKTAR')"
                        >
                          ×
                        </button>
                      </div>
                    </div>
                    <div class="vx-col w-full lg:w-6/12">
                      <label
                        class="kriter-label"
                        :class="{
                          'kriter-label-error':
                            isKriterLabelError('AKTIF_PASIF'),
                        }"
                        >A/P</label
                      >
                      <div class="kriter-input-wrap kriter-select-wrap">
                        <vs-select
                          :options="aktifpasif"
                          width="100%"
                          autocomplete
                          label
                          class="w-full kriter-select"
                          v-model="BOMU01E.AKTIF_PASIF"
                        >
                          <vs-select-item
                            :key="index"
                            :value="item.KOD"
                            :text="item.KOD + ' ' + item.AD"
                            v-for="(item, index) in aktifpasif"
                          />
                        </vs-select>
                        <button
                          v-if="hasDepoKriter(BOMU01E.AKTIF_PASIF)"
                          type="button"
                          class="kriter-clear-btn"
                          title="Temizle"
                          @click="clearKriter('AKTIF_PASIF')"
                        >
                          ×
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div class="vx-row urun-agaci-kriter-row">
                <div class="vx-col w-full">
                  <label class="kriter-label">Açıklama</label>
                  <div class="kriter-input-wrap">
                    <vs-input
                      v-model="BOMU01E.ACIKLAMA"
                      label
                      class="w-full kriter-input"
                      autocomplete="nope"
                    />
                    <button
                      v-if="hasTextKriter(BOMU01E.ACIKLAMA)"
                      type="button"
                      class="kriter-clear-btn"
                      title="Temizle"
                      @click="clearKriter('ACIKLAMA')"
                    >
                      ×
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div class="vx-row mt-2">
            <div class="vx-col w-full">
              <div ref="gridWrapper" class="w-full">
              <DxDataGrid
                :data-source="dataSource"
                :show-row-lines="true"
                :show-borders="true"
                :column-auto-width="true"
                :word-wrap-enabled="false"
                :row-alternation-enabled="true"
                :allow-column-reordering="true"
                :allow-column-resizing="true"
                :remote-operations="false"
                :columns="columns"
                @context-menu-preparing="onContextMenuPreparing"
                :height="gridHeight"
              >
                <DxStateStoring
                  :enabled="true"
                  type="custom"
                  storage-key="storage"
                  :customSave="saveLayout"
                />
                <DxPager
                  :show-page-size-selector="true"
                  :allowed-page-sizes="pageSizes"
                  :show-info="true"
                />
                <DxExport :enabled="false" :allow-export-selected-data="true" />
                <DxPaging :enabled="true" />
                <DxColumnFixing :enabled="false" />
                <DxColumnChooser :enabled="false" />
                <DxHeaderFilter :visible="false" />
                <DxFilterRow :visible="false" />
                <DxFilterPanel :visible="false" />
                <DxEditing
                  :allow-updating="true"
                  :allow-adding="false"
                  mode="cell"
                  :allow-deleting="false"
                  :use-icons="true"
                />
                <DxGroupPanel :visible="false" />
                <DxGrouping :auto-expand-all="false" />

                <template #hammaddeTemplate="{ data }">
                  <div class="vx-row">
                    <div
                      class="vx-col"
                      v-if="data.data.BOMREC_INPUTTYPE == 'I'"
                    >
                      <img
                        src="https://document.d7ksuper.com\Dokuman\icon\I.png"
                        style="witdh: 30px; height: 30px"
                      />
                    </div>
                    <div
                      class="vx-col"
                      v-if="data.data.BOMREC_INPUTTYPE == 'H'"
                    >
                      <img
                        src="https://document.d7ksuper.com\Dokuman\icon\H.png"
                        style="witdh: 30px; height: 30px"
                      />
                    </div>
                    <div
                      class="vx-col"
                      v-if="data.data.BOMREC_INPUTTYPE == 'Y'"
                    >
                      <img
                        src="https://document.d7ksuper.com\Dokuman\icon\Y.png"
                        style="witdh: 30px; height: 30px"
                      />
                    </div>
                  </div>
                </template>

                <template #duzenleSatir="{ data }">
                  <div
                    class="vx-row"
                    style="margin: auto; width: 120px; float: left"
                  >
                    <vx-tooltip
                      text="iptal"
                      style="margin-left: 5px; margin-right: 5px"
                    >
                      <vs-button
                        radius
                        size="small"
                        alignment="cener"
                        color="danger"
                        @click="satirİptal(data.data)"
                        type="filled"
                        icon-pack="feather"
                        icon="icon-trash"
                      ></vs-button>
                    </vx-tooltip>
                  </div>
                </template>
              </DxDataGrid>
              </div>
            </div>
          </div>
        </vs-tab>
        <vs-tab label="Çok Seviyeli Ürün Ağacı">
          <div class="vx-row mt-1" v-if="BOMU01E.EVRAKNO != ''">
            <div class="vx-col w-full">
              <div ref="cokSeviyeliGridWrapper" class="w-full">
              <DxDataGrid
                ref="cokSeviyeliGrid"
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
                :height="cokSeviyeliGridHeight"
                @toolbar-preparing="onCokSeviyeliToolbarPreparing"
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
                  :width="200"
                  data-field="xlevel"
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
                      v-for="(tr, indextr) in data.data.xlevel"
                    >
                      |
                    </div>
                    <div class="vx-col w-full lg:w-1/12">
                      {{ data.data.xlevel }}
                    </div>
                  </div>
                </template>
                <DxColumn
                  data-field="bomrec_inputtype"
                  caption="H/I"
                  :allow-editing="false"
                  :visible="true"
                  cellTemplate="karttipiTemplate"
                  :width="70"
                />
                <template #karttipiTemplate="{ data }">
                  <div class="vx-row">
                    <div
                      class="vx-col"
                      v-if="data.data.bomrec_inputtype == 'I'"
                    >
                      <img
                        src="https://document.d7ksuper.com\Dokuman\icon\I.png"
                        style="witdh: 30px; height: 30px"
                      />
                    </div>
                    <div
                      class="vx-col"
                      v-if="data.data.bomrec_inputtype == 'H'"
                    >
                      <img
                        src="https://document.d7ksuper.com\Dokuman\icon\H.png"
                        style="witdh: 30px; height: 30px"
                      />
                    </div>
                    <div
                      class="vx-col"
                      v-if="data.data.bomrec_inputtype == 'Y'"
                    >
                      <img
                        src="https://document.d7ksuper.com\Dokuman\icon\Y.png"
                        style="witdh: 30px; height: 30px"
                      />
                    </div>
                  </div>
                </template>

                <DxColumn
                  data-field="tree_code"
                  caption="Çok Seviyeli Kod"
                  :allow-editing="false"
                  :visible="true"
                  cssClass="preserve-whitespace"
                />

                <DxColumn
                  data-field="bomrec_kaynakcode"
                  caption="Hammadde/ Tezgah Kodu"
                  :allow-editing="false"
                  :visible="true"
                  :width="130"
                />
                <DxColumn
                  data-field="aciklama"
                  caption="Açıklama"
                  alignment="left"
                  :allow-editing="false"
                />
                <DxColumn
                  :width="110"
                  data-field="bomrec_operasyon"
                  caption="Operasyon Kodu"
                  alignment="left"
                  :allow-editing="false"
                />
                <DxColumn
                  data-field="bomrec_operasyon_imlt01_ad"
                  caption="Operasyon Adı"
                  alignment="left"
                  :width="140"
                  :allow-editing="false"
                />

                <DxColumn
                  data-field="bomrec_kaynak0"
                  caption="Miktar"
                  format="#,##0.###"
                  data-type="number"
                  :allow-editing="false"
                  :visible="true"
                  :width="110"
                />
                <DxColumn
                  :width="110"
                  data-field="kaynak_birim"
                  caption="Birim"
                  alignment="left"
                  :allow-editing="false"
                />
              </DxDataGrid>
              </div>
            </div>
          </div>
        </vs-tab>
      </vs-tabs>

      <!-- ÜRÜN AĞACI KOPYALA POPUP -->
      <vs-popup
        class="holamundo"
        title="Ürün Ağacı Kopyalama"
        height="auto"
        :active.sync="copyPopup"
      >
        <div class="vx-row" style="margin: 5% !important">
          <div class="vx-col w-full">
            <p style="text-align: center !important; margin-bottom: 15px">
              <b
                >Lütfen seçili Ürün ağacı listesini ekleyeceğiniz bir ürün
                seçiniz.
              </b>
            </p>
          </div>
        </div>
        <div class="vx-row" style="margin: 0 10% 10% 10% !important">
          <div class="vx-col w-full">
            <label style="color: red">Ürün Seçiniz</label>
            <v-select
              label="AD"
              :filterable="false"
              :options="urunler"
              v-model="copySelectedProduct"
              :getOptionLabel="(urunler) => urunler.AD"
              @search="disurunonSearch"
            >
              <template slot="no-options">Ürün ara..</template>
              <template slot="option" slot-scope="option">
                <div class="d-center">
                  <b>{{ option["KOD"] }}</b>
                  - {{ option["AD"] }}
                </div>
              </template>
              <template slot="selected-option" slot-scope="option">
                <div class="selected d-center">
                  <b>{{ option["KOD"] }}</b>
                  - {{ option["AD"] }}
                </div>
              </template>
            </v-select>
          </div>
        </div>

        <div
          class="vx-row mb-6"
          style="margin: 0 10% 10% 10% !important; height: 150px"
        >
          <div class="vx-col sm:w-1/2 w-full">
            <vs-button
              color="success"
              type="border"
              class="w-full"
              @click="onaylaUrunAgaciKopyala"
              >Seç
            </vs-button>
          </div>
          <div class="vx-col sm:w-1/2 w-full">
            <vs-button
              class="w-full"
              color="danger"
              type="border"
              @click="copyPopup = false"
              >Vazgeç
            </vs-button>
          </div>
        </div>
      </vs-popup>

      <!-- tezgah ekle popup  -->
      <vs-popup
        class="holamundo"
        title="Tezgah Seçme Ekranı"
        :active.sync="popup2Add"
      >
        <div class="vx-col w-full">
          <label
            for="1"
            style="margin-left: 3px; color: rgb(234, 84, 85); font-size: 15px"
            >Tezgah Seçiniz</label
          >
          <v-select
            label="AD"
            id="1"
            :filterable="false"
            :options="tezgahlar"
            v-model="secilenTezgah"
            :getOptionLabel="(tezgahlar) => tezgahlar.AD"
            @search="tezgahonSearch"
          >
            <template slot="no-options">Tezgah ara..</template>
            <template slot="option" slot-scope="option">
              <div class="d-center">
                {{ option["KOD"] }} - {{ option["AD"] }}
              </div>
            </template>
            <template slot="selected-option" slot-scope="option">
              <div class="selected d-center">
                {{ option["KOD"] }} - {{ option["AD"] }}
              </div>
            </template>
          </v-select>
        </div>
        <div class="vx-col w-full" style="margin-top: 15px">
          <label
            for="2"
            style="margin-left: 3px; color: rgb(234, 84, 85); font-size: 15px"
            >Operasyon Seçiniz</label
          >
          <v-select
            label="AD"
            id="2"
            :filterable="false"
            :options="operasyonlar"
            v-model="secilenOperasyon"
            :getOptionLabel="(operasyonlar) => operasyonlar.AD"
            @search="operasyononSearch"
          >
            <template slot="no-options">Operasyon ara..</template>
            <template slot="option" slot-scope="option">
              <div class="d-center">
                {{ option["KOD"] }} - {{ option["AD"] }}
              </div>
            </template>
            <template slot="selected-option" slot-scope="option">
              <div class="selected d-center">
                {{ option["KOD"] }} - {{ option["AD"] }}
              </div>
            </template>
          </v-select>
        </div>
        <div class="vx-col w-full" style="margin-top: 18px">
          <div class="vx-row full">
            <div class="vx-col lg:w-5/12"></div>
            <div class="vx-col lg:w-7/12">
              <vs-button
                color="success"
                style="margin-bottom: 10px"
                icon-pack="feather"
                class="lg:w-full"
                @click="popupTezgahGoster"
                >Ekle</vs-button
              >
            </div>
          </div>
        </div>
        <div class="wx-row" style="height: 230px"></div>
      </vs-popup>
      <!-- SİL POPUP -->
      <vs-popup
        class="holamundo"
        title="Uyarı"
        height="auto"
        :active.sync="silPopup"
      >
        <div class="text" style="margin: 5% !important">
          <p style="text-align: center !important">
            <b>Evrakı Silmek İstediğinize Eminmisiniz ?</b>
          </p>
        </div>

        <div class="vx-row" style="margin: 5% !important">
          <div class="vx-col sm:w-1/2 w-full">
            <vs-button
              color="success"
              type="border"
              class="w-full"
              @click="evrakSil()"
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
        style="z-index: 10 !important"
        class="holamundo"
        title="Stok Kartı Seçim Ekranı"
        :active.sync="popupAdd"
      >
        <div class="vx-row mt-3">
          <div class="vx-col w-full lg:w-6/12"></div>

          <div class="vx-col w-full lg:w-6/12">
            <vs-button
              color="success"
              icon-pack="feather"
              class="w-full"
              @click="popupUrunGoster"
              >Ekle</vs-button
            >
          </div>
        </div>
        <div class="vx-row mt-3">
          <div class="vx-col w-full">
            <vs-input
              class="w-full"
              label="Ürün Ara"
              v-model="urunsearchInput"
            />
          </div>
        </div>
        <div class="vx-row mt-3">
          <div class="vx-col w-full">
            <DxDataGrid
              id="gridContainer"
              :data-source="urunlerPop"
              :show-borders="true"
              :show-row-lines="true"
              :remote-operations="false"
              :column-min-width="50"
              :row-alternation-enabled="true"
              :allow-column-reordering="false"
              :allow-column-resizing="true"
              column-resizing-mode="widget"
              @selection-changed="SelectProduct"
              height="65vh"
            >
              <DxEditing
                :allow-updating="false"
                :allow-adding="false"
                :allow-deleting="false"
                mode="cell"
              />
              <DxSelection mode="multiple" :allowSelectAll="true" :width="40" />
              <DxPaging :enabled="true" />
              <DxHeaderFilter :visible="false" />
              <DxFilterRow :visible="true" />
              <DxPager
                :show-page-size-selector="true"
                :allowed-page-sizes="pageSizes"
                :show-info="true"
              />
              <DxColumn data-field="ID" caption="ID" :visible="false" />

              <DxColumnFixing :enabled="true" />
              <DxColumn
                :width="80"
                data-field="PICTURE"
                caption="Resim"
                :allow-editing="false"
                cellTemplate="pictureTemplate"
                :visible="true"
              ></DxColumn>
              <template #pictureTemplate="{ data }">
                <div class="row">
                  <div class="vx-col w-full d-flex justify-content-center">
                    <!-- :src="data.data.PICTURE" -->
                    <img
                      :src="getImageUrl(data.data.PICTURE)"
                      style="height: 50px; float: center"
                      @error="setDefaultIcon"
                      @click="viewImage(data.data.PICTURE)"
                    />
                  </div>
                </div>
              </template>

              <DxColumn
                cssClass="ColumnsColor"
                :width="110"
                data-field="KOD"
                caption="Kod"
                alignment="right"
              ></DxColumn>

              <DxColumn data-field="AD" caption="Ad" :allow-editing="false" />
              <DxColumn data-field="AD2" caption="Ad2" :allow-editing="false" />
              <DxColumn
                :width="90"
                data-field="IUNIT"
                :allow-editing="false"
                caption="Birim"
              ></DxColumn>
            </DxDataGrid>
          </div>
        </div>
      </vs-popup>

      <vs-popup
        style="z-index: 10 !important"
        class="holamundo"
        title="Yan ÜrünSeçim Ekranı"
        :active.sync="popupAdd2"
      >
        <div class="vx-row mt-3">
          <div class="vx-col w-full lg:w-6/12"></div>

          <div class="vx-col w-full lg:w-6/12">
            <vs-button
              color="success"
              icon-pack="feather"
              class="w-full"
              @click="popupYanUrunGoster"
              >Ekle</vs-button
            >
          </div>
        </div>
        <div class="vx-row mt-3">
          <div class="vx-col w-full">
            <vs-input
              class="w-full"
              label="Ürün Ara"
              v-model="urunsearchInput"
            />
          </div>
        </div>
        <div class="vx-row mt-3">
          <div class="vx-col w-full">
            <DxDataGrid
              id="gridContainer"
              :data-source="urunlerPop"
              :show-borders="true"
              :show-row-lines="true"
              :remote-operations="false"
              :column-min-width="50"
              :row-alternation-enabled="true"
              :allow-column-reordering="false"
              :allow-column-resizing="true"
              column-resizing-mode="widget"
              @selection-changed="SelectProduct"
              height="65vh"
            >
              <DxEditing
                :allow-updating="false"
                :allow-adding="false"
                :allow-deleting="false"
                mode="cell"
              />
              <DxSelection mode="multiple" :allowSelectAll="true" :width="40" />
              <DxPaging :enabled="true" />
              <DxHeaderFilter :visible="false" />
              <DxFilterRow :visible="true" />
              <DxPager
                :show-page-size-selector="true"
                :allowed-page-sizes="pageSizes"
                :show-info="true"
              />
              <DxColumn data-field="ID" caption="ID" :visible="false" />

              <DxColumnFixing :enabled="true" />
              <DxColumn
                :width="80"
                data-field="PICTURE"
                caption="Resim"
                :allow-editing="false"
                cellTemplate="pictureTemplate"
                :visible="true"
              ></DxColumn>
              <template #pictureTemplate="{ data }">
                <div class="row">
                  <div class="vx-col w-full d-flex justify-content-center">
                    <!-- :src="data.data.PICTURE" -->
                    <img
                      :src="getImageUrl(data.data.PICTURE)"
                      style="height: 50px; float: center"
                      @error="setDefaultIcon"
                      @click="viewImage(data.data.PICTURE)"
                    />
                  </div>
                </div>
              </template>

              <DxColumn
                cssClass="ColumnsColor"
                :width="110"
                data-field="KOD"
                caption="Kod"
                alignment="right"
              ></DxColumn>

              <DxColumn data-field="AD" caption="Ad" :allow-editing="false" />
              <DxColumn data-field="AD2" caption="Ad2" :allow-editing="false" />
              <DxColumn
                :width="90"
                data-field="IUNIT"
                :allow-editing="false"
                caption="Birim"
              ></DxColumn>
            </DxDataGrid>
          </div>
        </div>
      </vs-popup>
    </div>
  </div>
</template>
<script>
/* değişecek */
import {
  DxDataGrid,
  DxColumn,
  DxExport,
  DxGroupPanel,
  DxGrouping,
  DxFilterRow,
  DxColumnFixing,
  DxHeaderFilter,
  DxFilterPanel,
  DxColumnChooser,
  DxPager,
  DxPaging,
  DxEditing,
  DxStateStoring,
  DxSelection,
} from "devextreme-vue/data-grid";
import "vue-form-wizard/dist/vue-form-wizard.min.css";
import "flatpickr/dist/flatpickr.css";
import DatePicker from "vue2-datepicker";
import "vue2-datepicker/index.css";
import notify from "devextreme/ui/notify";
import DataSource from "devextreme/data/data_source";
import ArrayStore from "devextreme/data/array_store";
import Item from "./customSelect/Item";
import yaziciServisi from "../../yaziciServisi";
var emitter = require("tiny-emitter/instance");
import vSelect from "vue-select";
import contextMenu from "../ui-elements/MixingMenu";
import evraklariAc from "../cusomview/customSelect/EvraklariAc.vue";
import {
  setupContentAreaHeight,
  teardownContentAreaHeight,
  updateContentHeight,
} from "../dinamicviewer/dinamicContentHeight";
export default {
  props: ["url", "comp"],
  mixins: [contextMenu],
  components: {
    Item,
    DxDataGrid,
    DxColumn,
    DxExport,
    vSelect,
    DxGroupPanel,
    DxGrouping,
    DxFilterRow,
    DxColumnFixing,
    DxHeaderFilter,
    DxFilterPanel,
    DxColumnChooser,
    DxPager,
    DxPaging,
    DatePicker,
    DxEditing,
    DxStateStoring,
    evraklariAc,
    DxSelection,
  },
  data() {
    return {
      tabIndex: 0,
      pageSizes: [50, 100, 200, 500],

      dataSource: new DataSource({
        store: new ArrayStore({
          data: null,
          key: "ID",
        }),
      }),
      gelenData: new DataSource({
        store: new ArrayStore({
          data: null,
          key: "ID",
        }),
      }),
      urunler: [],

      dissecilenUrun: null,
      secilenUrun: null,
      tezgahlar: [],
      secilenTezgah: {
        KOD: "",
        AD: "",
        UNITS: "",
      },
      operasyonlar: [],
      secilenOperasyon: null,
      secilenOperasyon: {
        KOD: "",
        AD: "",
      },
      /*  */
      BOMU01E: {
        EVRAKNO: "",
        AKTIF_PASIF: "",
        MAMULCODE: "",
        AD: "",
        MAMULMIKTAR: "",
        IUNIT: "",
        ACIKLAMA: "",
      },

      BOMU01T: {
        EVRAKNO: "",
        BOMREC_INPUTTYPE: "",
        BOMREC_KAYNAKCODE: "",
        AD: "",
        BOMREC_KAYNAK0: "",
        IUNIT: "",
        BOMREC_OPERASYON: "",
        IMLAD: "",
      },
      oncekievrakno: "",
      popupAdd: false,
      popup2Add: false,
      popupAdd2: false,
      silPopup: false,
      aktifpasif: null,
      /* */
      selectedUrun: "",
      urunAgaclari: [],
      copyPopup: false,
      copySelectedProduct: null,
      columns: [
        {
          dataField: "ID",
          caption: "ID",
          visible: false,
        },
        {
          dataField: "BOMREC_INPUTTYPE",
          caption: "H/I",
          width: "60px",
          cellTemplate: "hammaddeTemplate",
          alignment: "left",
          allowEditing: false,
        },
        {
          dataField: "BOMREC_KAYNAKCODE",
          caption: "Hammadde/Tezgah Kodu",
          alignment: "left",
          allowEditing: false,
        },
        {
          dataField: "AD",
          caption: "Kaynak Adı",
          allowEditing: false,
        },
        {
          dataField: "BOMREC_OPERASYON",
          caption: "Operasyon Kodu",
          alignment: "left",
          allowEditing: false,
          width: 160,
        },
        {
          dataField: "IMLAD",
          caption: "Operasyon Adı",
          alignment: "left",
          allowEditing: false,
        },
        {
          dataField: "BOMREC_KAYNAK0",
          caption: "Hammadde Miktarı/Zaman",
          dataType: "number",
          format: "#,##0.#####",
          alignment: "right",
          allowEditing: true,
          cssClass: "ColumnsAutomatic",
        },
        {
          dataField: "IUNIT",
          caption: "Birim",
          alignment: "right",
          dataType: "number",
          allowEditing: false,
        },
        {
          caption: "İşlemler",
          alignment: "left",
          allowEditing: false,
          cellTemplate: "duzenleSatir",
        },
      ],
      // yeni model searc
      urunsearchInput: "",
      rowCount: 0,
      selectedRows: [],
      urunlerPop: new DataSource({
        store: new ArrayStore({
          data: null,
          key: "ID",
        }),
      }),
      Image: "",
      popupImage: false,
      gridHeight: 400,
      cokSeviyeliGridHeight: 400,
      kriterShowErrors: false,
      kriterInvalidFields: [],
    };
  },
  created() {
    this.initTable();
    this.getAktifPasif(null);

    var self = this;
    emitter.on("EvragiYukleBomu01", function (evrakno) {
      self.evrakYukle(evrakno, "");
    });

    const urlParams = new URLSearchParams(window.location.search);
    const evrakNo = urlParams.get("EVRAKNO");
    if (evrakNo != undefined) {
      if (evrakNo != "") {
        this.kriterler1 = {
          metin1: evrakNo.trim(),
          queryKey: "Bomu01UrunkodAdSource",
        };
        this.$http
          .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
          .then((res) => {
            var cevap = JSON.parse(res.data.data.dataJson);
            cevap = cevap[0];
            if (cevap.EVRAKNO != undefined) {
              if (cevap.EVRAKNO != "") {
                this.urunAgaci(cevap);
              } else {
                notify("Ürün Ağacı Bulunamadı..", "error", 2000);
              }
            } else {
              notify("Ürün Ağacı Bulunamadı..", "error", 2000);
            }
          });
      }
    }
  },
  watch: {
    tabIndex() {
      this.$nextTick(() => {
        if (this.tabIndex === 0) {
          this.updateGridHeight();
        } else if (this.tabIndex === 1) {
          this.updateCokSeviyeliGridHeight();
        }
      });
    },
    urunsearchInput(newVal) {
      if (newVal.length > 3) {
        this.urunsearchlist(newVal);
      }
    },
  },
  methods: {
    updateGridHeight() {
      updateContentHeight(this, "gridWrapper", "gridHeight");
    },
    updateCokSeviyeliGridHeight() {
      updateContentHeight(
        this,
        "cokSeviyeliGridWrapper",
        "cokSeviyeliGridHeight"
      );
    },
    onCokSeviyeliToolbarPreparing(e) {
      if (e.toolbarOptions.items.some((item) => item.name === "listeleButton")) {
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
        sortIndex: 26,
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
          onClick: () => this.cokSeviyeli(),
        },
      };

      e.toolbarOptions.items.splice(insertIndex, 0, listeleItem);
    },
    hasTextKriter(value) {
      return value != null && String(value).trim() !== "";
    },
    hasDepoKriter(value) {
      return value != null && value !== "";
    },
    hasMusteriKriter(value) {
      return value != null && this.hasTextKriter(value.KOD);
    },
    hasMiktarKriter(value) {
      return value != null && value !== "" && Number(value) > 0;
    },
    clearKriter(field) {
      if (field === "dissecilenUrun") {
        this.dissecilenUrun = null;
        return;
      }
      if (field === "MAMULMIKTAR") {
        this.BOMU01E.MAMULMIKTAR = "";
        return;
      }
      if (field === "AKTIF_PASIF") {
        this.BOMU01E.AKTIF_PASIF = "";
        return;
      }
      if (field === "ACIKLAMA") {
        this.BOMU01E.ACIKLAMA = "";
      }
    },
    isKriterEmpty(field) {
      if (field === "dissecilenUrun") {
        return !this.hasMusteriKriter(this.dissecilenUrun);
      }
      if (field === "MAMULMIKTAR") {
        return !this.hasMiktarKriter(this.BOMU01E.MAMULMIKTAR);
      }
      if (field === "AKTIF_PASIF") {
        return !this.hasDepoKriter(this.BOMU01E.AKTIF_PASIF);
      }
      return false;
    },
    isKriterLabelError(field) {
      if (!this.kriterShowErrors || !this.kriterInvalidFields.includes(field)) {
        return false;
      }
      return this.isKriterEmpty(field);
    },
    getKaydetRequiredKriterler() {
      return ["dissecilenUrun", "MAMULMIKTAR", "AKTIF_PASIF"];
    },
    validateKaydetKriterler() {
      this.kriterShowErrors = true;
      this.kriterInvalidFields = this.getKaydetRequiredKriterler().filter(
        (field) => this.isKriterEmpty(field)
      );
      return this.kriterInvalidFields.length === 0;
    },
    async SelectProduct(e) {
      var satirlar = e.selectedRowsData;
      for (var i = 0; i < satirlar.length; i++) {
        var satir = this.selectedRows.filter((s) => s.ID == satirlar[i].ID);
        if (satir.length == 0) {
          this.selectedRows.push(satirlar[i]);
        }
      }
      this.rowCount = this.selectedRows.length;
    },
    async viewImage(image) {
      this.popupImage = true;
      this.Image = image;
    },
    async satirEkle() {
      this.urunlerPop = new DataSource({
        store: new ArrayStore({
          data: null,
          key: "ID",
        }),
      });
      this.urunsearchInput = "";
      this.selectedRows = [];
      this.popupAdd = true;
    },
    getImageUrl(imagePath) {
      const timestamp = new Date().getTime(); // Zaman damgası
      return `${imagePath}?t=${timestamp}`;
    },
    setDefaultIcon(event) {
      event.target.src = "https://link.d7ksuper.com/linkal/noimage.png"; // Varsayılan ikon yolu burada
    },
    urunsearchlist(search) {
      this.urunlerPop = new DataSource({
        store: new ArrayStore({
          data: null,
          key: "ID",
        }),
      });
      this.kriterler1 = {
        metin1: search,
        queryKey: "Bomu01UrunkodAdSource",
      };
      this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then((res) => {
          var satirlar = JSON.parse(res.data.data.dataJson);
          for (var i = 0; i < satirlar.length; i++) {
            this.urunlerPop
              .store()
              .insert({
                KOD: satirlar[i].KOD,
                PICTURE: satirlar[i].PICTURE,
                KOD2: satirlar[i].KOD2,
                AD: satirlar[i].AD,
                AD2: satirlar[i].AD2,
                SON_KUL: satirlar[i].SON_KUL,
                IUNIT: satirlar[i].IUNIT,
                GK_1_AD: satirlar[i].GK_1_AD,
                GK_2_AD: satirlar[i].GK_2_AD,
                GK_3_AD: satirlar[i].GK_3_AD,
                GK_4_AD: satirlar[i].GK_4_AD,
                GK_5_AD: satirlar[i].GK_5_AD,
              })
              .then(() => this.urunlerPop.reload());
          }
        });
    },
    async popupUrunGoster() {
      var satirlar = this.selectedRows;
      for (var i = 0; i < satirlar.length; i++) {
        var or = satirlar[i];

        this.dataSource.store().insert({
          EVRAKNO: this.BOMU01E.EVRAKNO,
          BOMREC_INPUTTYPE: "H",
          BOMREC_KAYNAKCODE: or.KOD,
          KOD: or.KOD,
          AD: or.AD,
          IUNIT: or.IUNIT,
          BOMREC_KAYNAK0: "",
          BOMREC_OPERASYON: "",
          IMLAD: "",
        });
      }

      this.dataSource.reload();
      this.selectedRows = [];
      this.popupAdd = false;
      this.$nextTick(() => this.updateGridHeight());
    },
    async popupYanUrunGoster() {
      var satirlar = this.selectedRows;
      for (var i = 0; i < satirlar.length; i++) {
        var or = satirlar[i];

        this.dataSource.store().insert({
          EVRAKNO: this.BOMU01E.EVRAKNO,
          BOMREC_INPUTTYPE: "Y",
          BOMREC_KAYNAKCODE: or.KOD,
          KOD: or.KOD,
          AD: or.AD,
          IUNIT: or.IUNIT,
          BOMREC_KAYNAK0: "",
          BOMREC_OPERASYON: "",
          IMLAD: "",
        });
      }

      this.dataSource.reload();
      this.selectedRows = [];
      this.popupAdd2 = false;
      this.$nextTick(() => this.updateGridHeight());
    },

    async cokSeviyeli() {
      if (this.dissecilenUrun == null) {
        notify("Ürün Seçimi Yapınız!", "error", 2000);
        return;
      }
      if (this.BOMU01E.EVRAKNO == "") {
        notify("Evrak Seçili Olmalıdır..!", "error", 2222);
        return;
      }

      if (this.BOMU01E.MAMULMIKTAR == "" || this.BOMU01E.MAMULMIKTAR < "0") {
        notify("Mamul Miktar 0 veya Boş Olamaz!", "error", 2222);
        return;
      }
      this.gelenData = new DataSource({
        store: new ArrayStore({
          data: null,
          key: "ID",
        }),
      });
      this.$vs.loading();
      var json = {
        KOD: this.dissecilenUrun.KOD,
        MIKTAR: this.BOMU01E.MAMULMIKTAR,
      };
      var jsonconvert = JSON.stringify(json);
      var request = {
        FunctionName: "d7kRun",
        MacroName: "D7KSUP007",
        JsonParams: jsonconvert,
        MacroKey: "CokSeviyeliUrunAgaci",
      };

      try {
        await this.$http
          .post("Com/RunMacroWithAuth", request)
          .then((response) => {
            if (response.status == 200) {
              if (response.data.succeeded == false) {
                this.$vs.loading.close();
                this.$vs.dialog({
                  color: "danger",
                  title: "Makro Hatası",
                  text: response.data.message,
                  acceptText: "Kapat",
                  accept: null,
                });
                return;
              } else {
                this.$vs.loading.close();

                var veri_metni = response.data.data;
                var veri = JSON.parse(veri_metni); // "data" alanını alalım ve özel karakterleri düzelte
                var dataMetni = veri.data
                  .replace(/\#\#\#/g, '"')
                  .replace(/###/g, '""');
                var responseRow = JSON.parse(dataMetni);

                responseRow.forEach((or) => {
                  or.xlevel = parseInt(or.xlevel);

                  this.gelenData
                    .store()
                    .insert(or)
                    .then(() => this.gelenData.reload());
                });

                this.$vs.notify({
                  color: "success",
                  title: "Başarılı",
                  text: "İşlem Başarılı",
                });
                this.$nextTick(() => this.updateCokSeviyeliGridHeight());
              }
            } else {
              console.log(response);
              // Api dönüş hatasına bakıcam
              this.$vs.loading.close();
              this.$vs.dialog({
                color: "danger",
                title: "Api Hatası",
                text: response.data.message,
                position: "top-center",
              });
            }
          });
      } catch {
        this.$vs.loading.close();
        this.$vs.dialog({
          color: "danger",
          title: "Web Hatası",
          text: "Web tarafın bir sorun oluştu sistem yöneticiniz ile görüşünüz.!",
          acceptText: "Kapat",
          accept: null,
        });
      }
    },
    async initTable() {
      try {
        var settings = await this.$http.get(
          "v1/UserSetting/GetSettingByComponentKey?componentKey=" +
            this.comp.key
        );
        var columsData = settings.data.data.settingText;
        if (columsData != "") {
          this.columns = eval(columsData);
        }
      } catch (error) {}
    },
    async saveLayout(state) {
      state.columns.forEach((element) => {
        var column_custom_ref = this.columns.filter(
          (x) => x.dataField == element.dataField
        )[0];
        if (column_custom_ref.cellTemplate != null)
          element.cellTemplate = column_custom_ref.cellTemplate;
        if (column_custom_ref.format != null)
          element.format = column_custom_ref.format;
        if (column_custom_ref.minWidth != null)
          element.minWidth = column_custom_ref.minWidth;
        if (column_custom_ref.maxWidth != null)
          element.maxWidth = column_custom_ref.maxWidth;
        if (column_custom_ref.caption != null)
          element.caption = column_custom_ref.caption;
      });
      for (var i = 0; i < this.columns.length; i++) {
        if (this.columns[i].allowEditing != undefined) {
          var satir = state.columns.filter(
            (s) => s.dataField == this.columns[i].dataField
          );

          if (satir != null) {
            satir[0].allowEditing = this.columns[i].allowEditing;
          }
        }
        if (this.columns[i].cssClass != undefined) {
          var satircss = state.columns.filter(
            (s) => s.dataField == this.columns[i].dataField
          );

          if (satircss != null) {
            satircss[0].cssClass = this.columns[i].cssClass;
          }
        }
      }
      var compKey = this.comp.key;
      var user = JSON.parse(localStorage.getItem("UserData"));
      var userId = user.id;
      var request = {
        userId: userId,
        componentKey: compKey,
        settingText: JSON.stringify(state.columns),
      };
      var response = await this.$http.post(
        "v1/UserSetting/AddSettingByComponent",
        request
      );
    },
    closePopup() {
      this.silPopup = false;
    },

    async popupTezgahGoster() {
      if (this.secilenTezgah.AD == "") {
        notify("Tezgah Seçimi Yapınız!", "error", 2000);
        return;
      }
      if (this.secilenOperasyon.AD == "") {
        notify("Operasyon Seçimi Yapınız!", "error", 2000);
        return;
      }

      this.dataSource
        .store()
        .insert({
          EVRAKNO: this.BOMU01E.EVRAKNO,
          BOMREC_INPUTTYPE: "I",
          BOMREC_KAYNAKCODE: this.secilenTezgah.KOD,
          KOD: this.secilenTezgah.KOD,
          AD: this.secilenTezgah.AD,
          IUNIT: this.secilenTezgah.UNITS,
          BOMREC_KAYNAK0: "",
          BOMREC_OPERASYON: this.secilenOperasyon.KOD,
          IMLAD: this.secilenOperasyon.AD,
        })
        .then(() => this.dataSource.reload());
      this.popup2Add = false;
      this.$nextTick(() => this.updateGridHeight());
    },
    async yanUrunEkle() {    
      this.urunlerPop = new DataSource({
        store: new ArrayStore({
          data: null,
          key: "ID",
        }),
      });
      this.urunsearchInput = "";
      this.selectedRows = [];
      this.popupAdd2 = true;
    },
    async hammaddeEkle() {
      this.popupAdd = true;
    },
    async tezgahEkle() {
      this.popup2Add = true;
    },
    async urunAgaciKopyala() {
      if (this.BOMU01E.EVRAKNO == "" || this.BOMU01E.EVRAKNO == null) {
        notify("Kopyalama için önce bir evrak seçmelisiniz!", "error", 2000);
        return;
      }

      this.$vs.dialog({
        type: "confirm",
        color: "warning",
        title: "Onay",
        text: "Ürün ağacını kopyalamak istediğinize eminmisiniz?",
        acceptText: "Evet",
        cancelText: "Hayır",
        accept: () => {
          // Evrak no ve ürün seçim alanını boşalt
          this.BOMU01E.EVRAKNO = "";
          this.dissecilenUrun = null;

          // Kopyalama için ürün seçme popup'ını aç
          this.copySelectedProduct = null;
          this.copyPopup = true;
        },
      });
    },
    async onaylaUrunAgaciKopyala() {
      if (
        this.copySelectedProduct == null ||
        this.copySelectedProduct == "" ||
        this.copySelectedProduct.KOD == undefined
      ) {
        notify("Lütfen bir ürün seçiniz!", "error", 2000);
        return;
      }

      // Yeni ürün seçim alanına set edilir
      this.dissecilenUrun = this.copySelectedProduct;

      this.copyPopup = false;
      this.$vs.notify({
        color: "success",
        title: "Ürün Seçildi",
        text: "Kopyalanan ürün ağacını kaydetmek için Kaydet butonunu kullanınız.",
      });
    },
    async yeniSiparis() {
      this.ekranTemizle();
    },
    async ekranTemizle() {
      this.kriterShowErrors = false;
      this.kriterInvalidFields = [];
      this.BOMU01E.EVRAKNO = "";
      this.BOMU01E.ACIKLAMA = "";
      this.BOMU01E.MAMULMIKTAR = "";
      this.BOMU01E.AKTIF_PASIF = "";
      this.tabIndex = 0;

      this.secilenUrun = null;
      this.dissecilenUrun = null;
      this.dataSource = new DataSource({
        store: new ArrayStore({
          data: null,
          key: "ID",
        }),
      });
      this.$nextTick(() => this.updateGridHeight());
    },
    async ilkEvrakaGit() {
      this.evrakYukle("", "ilkevrak");
    },
    async sonEvrakaGit() {
      this.evrakYukle("", "sonevrak");
    },
    async birOncekiEvrakaGit() {
      var evrakno = this.BOMU01E.EVRAKNO;
      if (this.BOMU01E.EVRAKNO == "") {
        evrakno = this.oncekievrakno;
      }
      this.evrakYukle(evrakno, "bironceki");
    },
    async birSonrakiEvrakaGit() {
      var evrakno = this.BOMU01E.EVRAKNO;
      if (this.BOMU01E.EVRAKNO == "") {
        evrakno = this.oncekievrakno;
      }
      this.evrakYukle(evrakno, "birsonraki");
    },
    async evrakYukle(evrakno, islem) {
      this.ekranTemizle();
      this.dataSource = new DataSource({
        store: new ArrayStore({
          data: null,
          key: "ID",
        }),
      });

      if (islem == "sonevrak") {
        this.kriterler1 = {
          queryKey: "BOMU01SonEvrakNoGetir" /* son evrak için */,
        };
        var response = await this.$http.post(
          "v1/Dynamic/GetQueryReplaceData",
          this.kriterler1
        );
        var deger = JSON.parse(response.data.data.dataJson);
        if (deger.length > 0) {
          this.BOMU01E.EVRAKNO = (
            "          " + deger[0].EVRAKNO.trim()
          ).substr(-10);
        }
      } else if (islem == "ilkevrak") {
        this.kriterler1 = {
          queryKey: "BOMU01IlkEvrakNoGetir",
        };
        var response = await this.$http.post(
          "v1/Dynamic/GetQueryReplaceData",
          this.kriterler1
        );

        var deger = JSON.parse(response.data.data.dataJson);
        if (deger.length > 0) {
          this.BOMU01E.EVRAKNO = (
            "          " + deger[0].EVRAKNO.trim()
          ).substr(-10);
        }
      } else if (islem == "bironceki") {
        this.kriterler1 = {
          metin1: evrakno,
          queryKey: "BOMU01BirOncekiEvrakNoGetir",
        };
        var response = await this.$http.post(
          "v1/Dynamic/GetQueryReplaceData",
          this.kriterler1
        );
        var deger = JSON.parse(response.data.data.dataJson);
        if (deger.length > 0) {
          this.BOMU01E.EVRAKNO = (
            "          " + deger[0].EVRAKNO.trim()
          ).substr(-10);
        }
      } else if (islem == "birsonraki") {
        this.kriterler1 = {
          metin1: evrakno,
          queryKey: "BOMU01BirSonrakiEvrakNoGetir",
        };
        var response = await this.$http.post(
          "v1/Dynamic/GetQueryReplaceData",
          this.kriterler1
        );
        var deger = JSON.parse(response.data.data.dataJson);
        if (deger.length > 0) {
          this.BOMU01E.EVRAKNO = (
            "          " + deger[0].EVRAKNO.trim()
          ).substr(-10);
        }
      } else if (islem == "") {
        this.BOMU01E.EVRAKNO = ("          " + evrakno).substr(-10);
      }

      if (evrakno != "" && this.BOMU01E.EVRAKNO == "") {
        this.BOMU01E.EVRAKNO = evrakno;
      }

      if (this.BOMU01E.EVRAKNO != "") {
        this.kriterler1 = {
          metin1: this.BOMU01E.EVRAKNO,
          queryKey: "Bomu01EEvrakGetir",
        };

        await this.$http
          .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
          .then(async (response) => {
            this.$vs.loading.close();
            if (response.status == 200) {
              var evrak = JSON.parse(response.data.data.dataJson);
              // console.log(evrak);

              var gelenData = {
                AD: evrak[0].AD,
                KOD: evrak[0].MAMULCODE,
              };
              this.dissecilenUrun = gelenData;

              this.BOMU01E.ACIKLAMA = evrak[0].ACIKLAMA;
              this.BOMU01E.MAMULMIKTAR = evrak[0].MAMULMIKTAR;

              this.BOMU01E.AKTIF_PASIF = this.aktifpasif.filter(
                (s) => s.KOD == evrak[0].AKTIF_PASIF
              )[0].KOD;

              //  this.BOMU01E.AKTIF_PASIF == "" ? " " : evrak[0].AKTIF_PASIF;

              var kriterler1 = {
                metin1: this.BOMU01E.EVRAKNO,
                queryKey: "Bomu01TSatirlariGetir",
              };
              await this.$http
                .post("v1/Dynamic/GetQueryReplaceData", kriterler1)
                .then((resX) => {
                  var degerT = JSON.parse(resX.data.data.dataJson);

                  degerT.forEach((or) => {
                    this.dataSource
                      .store()
                      .insert(or)
                      .then(() => this.dataSource.reload());
                  });
                  this.$nextTick(() => this.updateGridHeight());
                })
                .catch((er) => {
                  this.$vs.loading.close();
                  this.$vs.notify({
                    title: "Hata",
                    text: er.response.data.Message,
                    color: "red",
                    position: "top-center",
                  });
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
      yaziciServisi.evrakSec(this.BOMU01E.EVRAKNO, this.comp.key, this.$http);
      this.$nextTick(() => this.updateGridHeight());
    },
    async evrakSil() {
      this.oncekievrakno = this.BOMU01E.EVRAKNO;
      var kriterler2 = {
        ModulName: "BOMU01",
        DocNo: this.BOMU01E.EVRAKNO,
      };

      var request = {
        FunctionName: "d7kRun",
        MacroName: "D7KSUP007",
        JsonParams: JSON.stringify(kriterler2),
        MacroKey: "EvrakSil",
      };
      this.$vs.loading();
      var response0 = await this.$http.post("Com/RunMacroWithAuth", request);
      var response = JSON.parse(response0.data.data);
      this.$vs.loading.close();
      if (response.result == false) {
        this.$vs.dialog({
          color: "danger",
          title: "Hata",
          text: response.message,
          acceptText: "Kapat",
          accept: null,
        });
      } else {
        this.ekranTemizle();
        this.closePopup();
      }
    },

    async satirİptal(data) {
      this.$vs.dialog({
        type: "confirm",
        color: "danger",
        title: `Fiyat İptal`,
        text: "İptal Etmek istediğinizden eminmisiniz.",
        acceptText: "İptal",
        cancelText: "Vazgeç",
        accept: async () => {
          this.dataSource.store().remove(data.ID);
          this.dataSource.reload();
          this.$nextTick(() => this.updateGridHeight());
        },
      });
    },
    async kaydet() {
      if (!this.validateKaydetKriterler()) {
        if (this.isKriterEmpty("dissecilenUrun")) {
          notify("Ürün Seçimi Boş Olamaz!", "error", 2222);
        } else if (this.isKriterEmpty("MAMULMIKTAR")) {
          notify("Mamul Miktar 0 veya Boş Olamaz!", "error", 2222);
        } else if (this.isKriterEmpty("AKTIF_PASIF")) {
          notify("Aktif Pasif seçilmeli!", "error", 2222);
        }
        return;
      }

      var satirdata = this.dataSource.store()._array;
      for (let i = 0; i < satirdata.length; i++) {
        const satir = satirdata[i];
        if (satir.BOMREC_KAYNAK0 == 0 || satir.BOMREC_KAYNAK0 < 0) {
          notify("Hammadde Miktarı/Zaman Sıfır Olamaz!", "error", 2000);
          return;
        }
        if (satir.BOMREC_KAYNAK0 == "" || satir.BOMREC_KAYNAK0 == undefined) {
          notify("Hammadde Miktarı/Zaman Boş Olamaz!", "error", 2000);
          return;
        }
      }

      const req = [];
      //console.log(satirdata);
      satirdata.forEach((or) => {
        const reqItem = {
          ID: or.ID,
          EVRAKNO: or.EVRAKNO,
          BOMREC_INPUTTYPE: or.BOMREC_INPUTTYPE,
          BOMREC_KAYNAKCODE: or.BOMREC_KAYNAKCODE,
          AD: or.AD,
          BOMREC_KAYNAK0: or.BOMREC_KAYNAK0,
          IUNIT: or.IUNIT,
          BOMREC_OPERASYON: or.BOMREC_OPERASYON,
          IMLAD: or.BOMREC_OPERASYON,
        };
        req.push(reqItem);
      });

      if (this.BOMU01E.ACIKLAMA == undefined) {
        this.BOMU01E.ACIKLAMA = " ";
      }

      var jsonmodel = {
        EVRAKNO: this.BOMU01E.EVRAKNO,
        ACIKLAMA: this.BOMU01E.ACIKLAMA == "" ? " " : this.BOMU01E.ACIKLAMA,
        MAMULMIKTAR: this.BOMU01E.MAMULMIKTAR,
        AKTIF_PASIF: this.BOMU01E.AKTIF_PASIF,
        MAMULCODE: this.dissecilenUrun.KOD,
        AD: this.dissecilenUrun.AD,
        data: req,
      };
      var jsonconvert = JSON.stringify(jsonmodel);

      var request = {
        FunctionName: "d7kRun",
        MacroName: "D7KSUP007",
        JsonParams: jsonconvert,
        MacroKey: "UrunAgaciOlustur" /* UrunAgaciOlustur   */,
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
        this.evrakYukle(response.data, "");
      }
    },
    async urunAgaci(dissecilenUrun) {
      if (dissecilenUrun.EVRAKNO != "" && dissecilenUrun.EVRAKNO != null) {
        if (dissecilenUrun.EVRAKNO.trim() != "") {
          this.evrakYukle(dissecilenUrun.EVRAKNO, "");
        }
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
        queryKey: "Bomu01UrunkodAdSource",
      };
      this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then((res) => {
          vm.urunler = JSON.parse(res.data.data.dataJson);
          loading(false);
        });
    },

    disurunonSearch(search, loading) {
      if (search.length >= 4) {
        loading(true);
        search = search.toUpperCase();
        this.disurunsearch(loading, search, this);
      }
    },
    disurunsearch(loading, search, vm) {
      search = search.toUpperCase();
      this.kriterler1 = {
        metin1: search,
        queryKey: "Bomu01UrunkodAdSource",
      };
      this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then((res) => {
          vm.urunler = JSON.parse(res.data.data.dataJson);
          loading(false);
        });
    },

    tezgahonSearch(search, loading) {
      if (search.length >= 2) {
        loading(true);
        search = search.toUpperCase();
        this.tezgahsearch(loading, search, this);
      }
    },
    tezgahsearch(loading, search, vm) {
      this.kriterler1 = {
        metin1: search,
        queryKey: "TezgahkodAdSource",
      };
      this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then((res) => {
          vm.tezgahlar = JSON.parse(res.data.data.dataJson);
          loading(false);
        });
    },
    operasyononSearch(search, loading) {
      if (search.length >= 3) {
        loading(true);
        search = search.toUpperCase();
        this.operasyonsearch(loading, search, this);
      }
    },
    operasyonsearch(loading, search, vm) {
      this.kriterler1 = {
        metin1: search,
        queryKey: "OperasyonkodAdSource" /* değişecek */,
      };
      this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then((res) => {
          vm.operasyonlar = JSON.parse(res.data.data.dataJson);
          loading(false);
        });
    },
    async getAktifPasif(deger) {
      if (this.aktifpasif == null) {
        this.kriterler1 = {
          queryKey: "AktifPasifGrupKodu",
        };

        var response = await this.$http.post(
          "v1/Dynamic/GetQueryReplaceData",
          this.kriterler1
        );

        if (response !== null) {
          this.aktifpasif = JSON.parse(response.data.data.dataJson);
        }

        if (deger !== null) {
          this.BOMU01E.AKTIF_PASIF = this.aktifpasif.filter(
            (s) => s.KOD == deger
          )[0].KOD;
        }
      }
    },
  },
  mounted() {
    setupContentAreaHeight(this, "gridWrapper", "gridHeight", function () {
      updateContentHeight(
        this,
        "cokSeviyeliGridWrapper",
        "cokSeviyeliGridHeight"
      );
    });
    this.$nextTick(() => {
      this.updateGridHeight();
      this.updateCokSeviyeliGridHeight();
    });
  },
  beforeDestroy() {
    teardownContentAreaHeight(this);
  },
};
</script>

<style>
#urun-agaci-page .kriter-input-wrap {
  position: relative;
}

#urun-agaci-page {
  --kriter-field-height: 36px;
}

#urun-agaci-page .urun-agaci-form-panel {
  padding-top: 0;
}

#urun-agaci-page .urun-agaci-kriter-row {
  margin-left: -4px;
  margin-right: -4px;
  margin-top: 2px;
}

#urun-agaci-page .urun-agaci-kriter-row > .vx-col {
  padding-left: 4px;
  padding-right: 4px;
}

#urun-agaci-page .kriter-label {
  display: block;
  margin: 0 0 2px 0;
  padding: 0;
  line-height: 1.2;
  font-size: 0.85rem;
}

#urun-agaci-page .kriter-label-error {
  color: #ea5455 !important;
}

#urun-agaci-page .kriter-input-wrap .vs-con-input,
#urun-agaci-page .kriter-input-wrap .vs-con-input-label,
#urun-agaci-page .vs-con-input.kriter-input,
#urun-agaci-page .vs-con-input-label.kriter-input {
  width: 100%;
  margin-bottom: 0 !important;
}

#urun-agaci-page .kriter-input-wrap .kriter-input .vs-input--input,
#urun-agaci-page .vs-input.kriter-input .vs-input--input {
  height: var(--kriter-field-height) !important;
  min-height: var(--kriter-field-height) !important;
  padding-top: 0 !important;
  padding-bottom: 0 !important;
  padding-left: 9px !important;
  padding-right: 22px !important;
  line-height: var(--kriter-field-height) !important;
  font-size: 14px !important;
  border-radius: 4px;
  box-sizing: border-box;
}

#urun-agaci-page .kriter-select-wrap .con-select {
  width: 100%;
  height: var(--kriter-field-height);
  min-height: var(--kriter-field-height);
  margin-bottom: 0 !important;
}

#urun-agaci-page .kriter-select-wrap .vs-select {
  width: 100%;
}

#urun-agaci-page .kriter-select-wrap .vs-select--input,
#urun-agaci-page .kriter-select-wrap input.vs-select--input {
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

#urun-agaci-page .kriter-v-select-wrap .kriter-v-select {
  width: 100%;
}

#urun-agaci-page .kriter-v-select-wrap .vs__dropdown-toggle {
  min-height: var(--kriter-field-height);
  height: var(--kriter-field-height);
  padding-top: 0;
  padding-bottom: 0;
  padding-right: 0;
  border-radius: 4px;
  font-size: 14px;
}

#urun-agaci-page .kriter-v-select-wrap .vs__selected-options {
  min-height: calc(var(--kriter-field-height) - 2px);
  padding: 0 4px;
  flex-wrap: nowrap;
  overflow: hidden;
}

#urun-agaci-page .kriter-v-select-wrap .vs__selected {
  display: block;
  max-width: 100%;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

#urun-agaci-page .kriter-v-select-wrap .vs__search {
  min-width: 0;
  margin: 0;
  padding: 0;
  font-size: 14px;
}

#urun-agaci-page .kriter-v-select-wrap .vs__actions {
  padding: 0 6px 0 2px;
}

#urun-agaci-page .kriter-input-wrap .kriter-clear-btn {
  position: absolute;
  right: 5px;
  top: 50%;
  transform: translateY(-50%);
  display: flex;
  align-items: center;
  justify-content: center;
  width: 14px;
  height: 14px;
  border: none;
  background: transparent;
  color: #b0b0b0;
  font-size: 12px;
  line-height: 1;
  padding: 0;
  cursor: pointer;
  z-index: 2;
}

#urun-agaci-page .kriter-input-wrap.kriter-select-wrap .kriter-clear-btn {
  right: 28px;
}

#urun-agaci-page .kriter-input-wrap .kriter-clear-btn:hover {
  color: #ea5455;
}

#urun-agaci-page .dinamic-table-listele-button.dx-button-mode-contained {
  background-color: #7367f0;
  border-color: #7367f0;
}

#urun-agaci-page
  .dinamic-table-listele-button.dx-button-mode-contained
  .dx-button-text,
#urun-agaci-page
  .dinamic-table-listele-button.dx-button-mode-contained
  .dx-icon {
  color: #fff;
}

#urun-agaci-page
  .dinamic-table-listele-button.dx-button-mode-contained.dx-state-hover {
  background-color: #6258cc;
  border-color: #6258cc;
}

.ColumnsAutomatic {
  background-color: #ecf2ff !important;
}

.preserve-whitespace {
  white-space: pre;
}
</style>
