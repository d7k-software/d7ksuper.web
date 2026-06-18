<template>
  <div id="mps-is-emri-page" @contextmenu.prevent="onMpsRootContextMenu">
    <div
      class="vx-row mps-is-emri-toolbar-row"
      style="margin: 0; margin-bottom: 0; margin-top: 0"
    >
      <div class="vx-col w-full sm:w-1/12">
        <div class="vx-row mt-5">
          <div class="vx-col w-full sm:w-6/12">
            <div class="vx-row">
              <div
                class="vx-col w-full sm:w-6/12"
                style="padding-left: 3px; padding-right: 3px"
              >
                <vs-button
                  color="orange"
                  icon="icon-chevrons-left"
                  icon-pack="feather"
                  class="w-full"
                  @click="ilkEvrakaGit"
                ></vs-button>
              </div>
              <div
                class="vx-col w-full lg:w-6/12"
                style="padding-left: 3px; padding-right: 3px"
              >
                <vs-button
                  color="orange"
                  icon="icon-chevrons-right"
                  icon-pack="feather"
                  class="w-full"
                  @click="sonEvrakaGit"
                ></vs-button>
              </div>
            </div>
            <div class="vx-row" style="margin-top: 5px !important">
              <div
                class="vx-col w-full lg:w-6/12"
                style="padding-left: 3px; padding-right: 3px"
              >
                <vs-button
                  color="#ff7c00"
                  icon="icon-chevron-left"
                  icon-pack="feather"
                  class="w-full"
                  @click="birOncekiEvrakaGit"
                ></vs-button>
              </div>
              <div
                class="vx-col w-full lg:w-6/12"
                style="padding-left: 3px; padding-right: 3px"
              >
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

          <div
            class="vx-col w-full sm:w-6/12"
            style="padding-left: 3px; padding-right: 3px"
          >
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
        </div>
      </div>

      <div class="vx-col w-full sm:w-2/12">
        <div class="vx-row mt-5">
          <div
            class="vx-col w-full lg:w-3/12"
            style="padding-left: 3px; padding-right: 3px"
          >
            <vs-button
              color="warning"
              class="w-full"
              size="small"
              style="height: 83px; padding: 0"
              @click="satirEkle()"
            >
              <feather-icon icon="PlusCircleIcon"></feather-icon>
              <br />Malzeme Ekle
            </vs-button>
          </div>

          <div
            class="vx-col w-full lg:w-3/12"
            style="padding-left: 3px; padding-right: 3px"
          >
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
          <div
            class="vx-col w-full lg:w-3/12"
            style="padding-left: 3px; padding-right: 3px"
          >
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

          <div
            class="vx-col w-full lg:w-3/12"
            style="padding-left: 3px; padding-right: 3px"
          >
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
              <feather-icon icon="Trash2Icon"></feather-icon>
              <br />Sil
            </vs-button>
          </div>
        </div>
      </div>

      <div class="vx-col w-full sm:w-9/12 mps-is-emri-form-col">
        <div class="vx-row mps-is-emri-kriter-row">
          <div class="vx-col w-full lg:w-2/12 mps-is-emri-kriter-field">
            <evraklari-Ac
              :evrakNo="MMPS10E.EVRAKNO"
              :module="'MMPS10E'"
            ></evraklari-Ac>
          </div>

          <div class="vx-col w-full lg:w-5/12 mps-is-emri-kriter-field">
            <label
              class="kriter-label"
              :class="{ 'kriter-label-error': isKriterLabelError('dissecilenUrun') }"
              >Ürün Seçiniz</label
            >
            <div class="kriter-input-wrap kriter-v-select-wrap">
              <v-select
                class="kriter-v-select"
                label="AD"
                :filterable="false"
                :clearable="true"
                :options="urunler"
                v-model="dissecilenUrun"
                :getOptionLabel="(urunler) => urunler.AD"
                @search="disurunonSearch"
                @input="geldim()"
              >
                <template slot="no-options">Ürün ara..</template>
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
          </div>

          <div class="vx-col w-full lg:w-2/12 mps-is-emri-kriter-field">
            <label
              class="kriter-label"
              :class="{
                'kriter-label-error': isKriterLabelError('URETIMDENTESTARIH'),
              }"
              >Teslim Tarih</label
            >
            <DxDateBox
              class="kriter-date-box"
              :value="bugun"
              type="date"
              v-model="MMPS10E.URETIMDENTESTARIH"
              :format="kriterDateFormat"
              :show-clear-button="true"
            />
          </div>
          <div class="vx-col w-full lg:w-3/12 mps-is-emri-kriter-field">
            <div class="vx-row">
              <div class="vx-col w-full lg:w-7/12 mps-is-emri-kriter-field">
                <label
                  class="kriter-label"
                  :class="{ 'kriter-label-error': isKriterLabelError('MIKTAR') }"
                  >Miktar</label
                >
                <div class="kriter-input-wrap">
                  <vs-input
                    v-model="MMPS10E.MIKTAR"
                    label
                    class="w-full kriter-input"
                    format="#,##0.00"
                    autocomplete="nope"
                    type="number"
                  />
                  <button
                    v-if="hasSayiKriter(MMPS10E.MIKTAR)"
                    type="button"
                    class="kriter-clear-btn"
                    title="Temizle"
                    @click="clearKriter('MIKTAR')"
                  >
                    ×
                  </button>
                </div>
              </div>
              <div class="vx-col w-full lg:w-5/12 mps-is-emri-kriter-field">
                <label
                  class="kriter-label"
                  :class="{
                    'kriter-label-error': isKriterLabelError('ACIK_KAPALI'),
                  }"
                  >A/K</label
                >
                <div class="kriter-input-wrap kriter-select-wrap">
                  <vs-select
                    autocomplete
                    class="w-full kriter-select"
                    v-model="MMPS10E.ACIK_KAPALI"
                  >
                    <vs-select-item :value="'A'" text="A" />
                    <vs-select-item :value="'K'" text="K" />
                  </vs-select>
                  <button
                    v-if="hasDepoKriter(MMPS10E.ACIK_KAPALI)"
                    type="button"
                    class="kriter-clear-btn"
                    title="Temizle"
                    @click="clearKriter('ACIK_KAPALI')"
                  >
                    ×
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div class="vx-row mps-is-emri-kriter-row mt-2">
          <div class="vx-col w-full lg:w-2/12 mps-is-emri-kriter-field">
            <label class="kriter-label">Kaynak İş Emri</label>
            <div class="kriter-input-wrap kriter-input-wrap--readonly">
            <vs-input
              v-model="MMPS10E.KAYNAKMPS"
              class="w-full kriter-input"
              disabled
            />
            </div>
          </div>
          <div class="vx-col w-full lg:w-6/12 mps-is-emri-kriter-field">
            <label class="kriter-label">Müşteri Adı</label>
            <div class="kriter-input-wrap kriter-input-wrap--readonly">
            <vs-input
              v-model="MMPS10E.MUSTERIKODU_AD"
              class="w-full kriter-input"
              disabled
            />
            </div>
          </div>
          <div class="vx-col w-full lg:w-3/12 mps-is-emri-kriter-field">
            <label class="kriter-label">Müşteri Sipariş No</label>
            <div class="kriter-input-wrap kriter-input-wrap--append">
              <vx-input-group class="mb-0 w-full">
                <vs-input
                  title="URL"
                  v-model="MMPS10E.MUSTERISIPINO"
                  disabled
                  class="w-full kriter-input"
                />
                <template slot="append">
                  <div
                    class="append-text bg-primary mps-is-emri-siparis-sec"
                    @click="siparisleriGetir()"
                  >
                    <span>Seç</span>
                  </div>
                </template>
              </vx-input-group>
            </div>
          </div>
          <div class="vx-col w-full lg:w-1/12 mps-is-emri-kriter-field">
            <label class="kriter-label kriter-label--spacer">&nbsp;</label>
            <vs-button
              color="danger"
              class="w-full mps-is-emri-inline-btn"
              @click="siparisTemizle()"
              >Temizle
            </vs-button>
          </div>
        </div>

        <div class="vx-row mps-is-emri-kriter-row mt-2">
          <div class="vx-col w-full lg:w-9/12 mps-is-emri-kriter-field">
            <label class="kriter-label">Açıklama</label>
            <div class="kriter-input-wrap">
              <vs-input
                v-model="MMPS10E.NOTLAR_1"
                label
                class="w-full kriter-input"
                autocomplete="nope"
              />
              <button
                v-if="hasTextKriter(MMPS10E.NOTLAR_1)"
                type="button"
                class="kriter-clear-btn"
                title="Temizle"
                @click="clearKriter('NOTLAR_1')"
              >
                ×
              </button>
            </div>
          </div>
          <div class="vx-col w-full lg:w-3/12 mps-is-emri-kriter-field">
            <label class="kriter-label kriter-label--spacer">&nbsp;</label>
            <vs-button
              color="success"
              class="w-full mps-is-emri-inline-btn"
              icon-pack="feather"
              icon="icon-refresh-ccw"
              @click="secilenDeger(dissecilenUrun)"
              >Seçilen Ürünü Bilgilerini Getir</vs-button
            >
          </div>
        </div>
      </div>
    </div>

    <div class="vx-row mb-0" style="margin: 0px; margin-top: 8px !important">
      <div class="vx-col w-full" style="padding-left: 5px">
        <div ref="gridWrapper" class="w-full">
        <DxDataGrid
          :data-source="dataSource"
          :height="gridHeight"
          :show-row-lines="true"
          :show-borders="true"
          :column-auto-width="true"
          :word-wrap-enabled="false"
          :row-alternation-enabled="true"
          :allow-column-reordering="true"
          :allow-column-resizing="false"
          :remote-operations="false"
          :columns="columns"
          @context-menu-preparing="onContextMenuPreparing"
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
          <DxExport :enabled="false" :allow-export-selected-data="false" />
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
              <div class="vx-col" v-if="data.data.R_KAYNAKTYPE == 'I'">
                <img
                  src="https://document.d7ksuper.com\Dokuman\icon\I.png"
                  style="witdh: 30px; height: 30px"
                />
              </div>
              <div class="vx-col" v-if="data.data.R_KAYNAKTYPE == 'H'">
                <img
                  src="https://document.d7ksuper.com\Dokuman\icon\H.png"
                  style="witdh: 30px; height: 30px"
                />
              </div>
              <div class="vx-col" v-if="data.data.R_KAYNAKTYPE == 'Y'">
                <img
                  src="https://document.d7ksuper.com\Dokuman\icon\Y.png"
                  style="witdh: 30px; height: 30px"
                />
              </div>
            </div>
          </template>

          <template #duzenleSatir="{ data }">
            <div class="vx-row" style="margin: auto; width: 120px; float: left">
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
            <div class="d-center">{{ option["KOD"] }} - {{ option["AD"] }}</div>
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
            <div class="d-center">{{ option["KOD"] }} - {{ option["AD"] }}</div>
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
    <!-- SİPARİŞ SEÇİM POPUP -->
    <vs-popup
      style="z-index: 10 !important"
      class="holamundo"
      title="Müşteri Sipariş Seçim Ekranı"
      :active.sync="popupSiparisler"
      fullscreen
    >
      <div class="vx-row mt-3">
        <div class="vx-col w-full">
          <DxDataGrid
            id="siparisGridContainer"
            :data-source="siparislerPop"
            :show-borders="true"
            :show-row-lines="true"
            :remote-operations="false"
            :column-min-width="80"
            :row-alternation-enabled="true"
            :allow-column-resizing="true"
            :column-auto-width="true"
            column-resizing-mode="widget"
            height="65vh"
          >
            <DxEditing
              :allow-updating="false"
              :allow-adding="false"
              :allow-deleting="false"
              mode="cell"
            />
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
              data-field="ACIKKAPALI"
              caption="A/K"
              alignment="center"
              :allow-editing="false"
              width="80"
            />
            <DxColumn
              data-field="EVRAKNO"
              caption="Evrak No"
              alignment="left"
              :allow-editing="false"
            />
            <DxColumn
              data-field="MUSTERIKODU"
              caption="Müşteri Kodu"
              alignment="left"
              :allow-editing="false"
              width="100"
            />
            <DxColumn
              data-field="MUSTERIKODU_AD"
              caption="Müşteri Adı"
              alignment="left"
              :allow-editing="false"
            />
            <DxColumn
              data-field="KOD"
              caption="Kod"
              alignment="left"
              :allow-editing="false"
              width="100"
            />
            <DxColumn
              data-field="AD"
              caption="Ad"
              alignment="left"
              :allow-editing="false"
            />

            <DxColumn
              data-field="SF_MIKTAR"
              caption="Miktar"
              alignment="right"
              :allow-editing="false"
              format="#,##0.00"
            />
            <DxColumn
              data-field="SF_SF_UNIT"
              caption="Birim"
              alignment="center"
              :allow-editing="false"
              width="80"
            />
            <DxColumn
              alignment="center"
              :allow-editing="false"
              cellTemplate="siparisSecTemplate"
              width="100"
              :fixed="true"
              caption="İşlemler"
              fixedPosition="right"
            />
            <template #siparisSecTemplate="{ data }">
              <vs-button
                size="small"
                color="success"
                @click="siparisSec(data.data)"
                >Seç</vs-button
              >
            </template>
          </DxDataGrid>
        </div>
      </div>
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
          <vs-input class="w-full" label="Ürün Ara" v-model="urunsearchInput" />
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
            :column-min-width="80"
            :row-alternation-enabled="true"
            :allow-column-resizing="true"
            :column-auto-width="true"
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
      style="z-index: 52000 !important"
      class="holamundo mps-is-emri-alt-popup"
      title="İhtiyaç planlama — Alt İş Emirlerini Oluştur"
      fullscreen
      :active.sync="popupAltMpsIhtiyac"
    >
      <div class="vx-row mt-2 mb-2">
        <div class="vx-col w-full">
          <vs-button
            color="primary"
            class="w-full sm:w-auto"
            @click="onAltMpsOlusturClick"
          >
            Alt İş Emirleri Oluştur
          </vs-button>
        </div>
      </div>
      <div class="vx-row">
        <div class="vx-col w-full">
          <DxDataGrid
            ref="altMpsIhtiyacGrid"
            :data-source="altMpsIhtiyacDataSource"
            :show-borders="true"
            :show-row-lines="true"
            :remote-operations="false"
            :column-min-width="80"
            :row-alternation-enabled="true"
            :allow-column-resizing="true"
            :column-auto-width="true"
            column-resizing-mode="widget"
            height="60vh"
            @selection-changed="onAltMpsIhtiyacSelectionChanged"
          >
            <DxEditing
              :allow-updating="true"
              :allow-adding="false"
              :allow-deleting="false"
              mode="cell"
            />
            <DxSelection
              mode="multiple"
              :allow-select-all="true"
              show-check-boxes-mode="always"
            />
            <DxPaging :page-size="50" />
            <DxPager
              :show-page-size-selector="true"
              :allowed-page-sizes="pageSizes"
              :show-info="true"
            />
            <DxColumnFixing :enabled="true" />
            <DxColumn
              data-field="__rowKey"
              caption=""
              :visible="false"
              :allow-editing="false"
            />
            <DxColumn
              data-field="MPSNO"
              caption="MPS No"
              :allow-editing="false"
              :width="100"
            />
            <DxColumn
              data-field="SEVIYE"
              caption="Seviye"
              :width="70"
              alignment="right"
              :allow-editing="false"
              :customize-text="altMpsIhtiyacSayiCustomizeText"
            />

            <DxColumn data-field="KOD" caption="Kod" :allow-editing="false" />
            <DxColumn data-field="AD" caption="Ad" :allow-editing="false" />
            <DxColumn
              data-field="TOPLAM_IHTIYAC"
              caption="Toplam İhtiyaç"
              data-type="number"
              alignment="right"
              cssClass="AltMpsToplamIhtiyacCol"
              :allow-editing="true"
              :customize-text="altMpsIhtiyacSayiCustomizeText"
              :editor-options="altMpsToplamIhtiyacEditorOptions"
            />
            <DxColumn
              data-field="SERBEST_STOK_MIKTARI"
              caption="Serbest Stok"
              alignment="right"
              :allow-editing="false"
              :customize-text="altMpsIhtiyacSayiCustomizeText"
            />
            <DxColumn
              data-field="REZERVE_STOK_MIKTARI"
              caption="Rezerve Stok"
              alignment="right"
              :allow-editing="false"
              :customize-text="altMpsIhtiyacSayiCustomizeText"
            />
            <DxColumn
              data-field="IS_EMRI_MIKTARI"
              caption="İş Emri Mik."
              alignment="right"
              :allow-editing="false"
              :customize-text="altMpsIhtiyacSayiCustomizeText"
            />
            <DxColumn
              data-field="SATINALMA_TALEBI_MIKTARI"
              caption="Sat. Talebi"
              alignment="right"
              :allow-editing="false"
              :customize-text="altMpsIhtiyacSayiCustomizeText"
            />
            <DxColumn
              data-field="SATINALMA_SIPARISI_MIKTARI"
              caption="Sat. Siparişi"
              alignment="right"
              :allow-editing="false"
              :customize-text="altMpsIhtiyacSayiCustomizeText"
            />
            <DxColumn
              data-field="IUNIT"
              caption="Birim"
              :width="70"
              :allow-editing="false"
            />
            <DxColumn
              data-field="URUNAGACIEVRAKNO"
              caption="Ürün Ağacı Evrak"
              :allow-editing="false"
            />
          </DxDataGrid>
        </div>
      </div>
    </vs-popup>

    <div
      v-show="mpsRootContextMenuVisible"
      class="mps-root-context-menu"
      :style="{
        position: 'fixed',
        top: mpsRootContextMenuY + 'px',
        left: mpsRootContextMenuX + 'px',
        zIndex: 99999,
      }"
      @click.stop
    >
      <button
        type="button"
        class="mps-root-context-menu__item"
        @click="onAltMpsleriGoster"
      >
        Alt İş Emirlerini Göster
      </button>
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
import DxDateBox from "devextreme-vue/date-box";
import moment from "moment";
import yaziciServisi from "../../yaziciServisi";
import {
  setupContentAreaHeight,
  teardownContentAreaHeight,
  updateContentHeight,
} from "../dinamicviewer/dinamicContentHeight";
import vSelect from "vue-select";
var emitter = require("tiny-emitter/instance");
import contextMenu from "../ui-elements/MixingMenu";
import evraklariAc from "../cusomview/customSelect/EvraklariAc.vue";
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
    DxDateBox,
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
      mpsRootContextMenuVisible: false,
      mpsRootContextMenuX: 0,
      mpsRootContextMenuY: 0,

      popupAltMpsIhtiyac: false,
      altMpsIhtiyacDataSource: new DataSource({
        store: new ArrayStore({
          data: [],
          key: "__rowKey",
        }),
      }),
      altMpsIhtiyacSecilenler: [],
      altMpsToplamIhtiyacEditorOptions: {
        format: "#,##0.######",
        step: 0.000001,
      },

      pageSizes: [50, 100, 200, 500],

      dataSource: new DataSource({
        store: new ArrayStore({
          data: null,
          key: "ID",
        }),
      }),

      urunler: [],

      dissecilenUrun: null,
      secilenTezgah: null,
      secilenUrun: null,
      tezgahlar: [],
      secilenTezgah: {
        KOD: "",
        AD: "",
        UNITS: "",
      },
      kriterDateFormat: { year: "4-digit", month: "narrow", day: "2-digit" },
      bugun: {
        year: new Date().getFullYear(),
        month: new Date().getMonth(),
        day: new Date().getDay(),
      },
      operasyonlar: [],
      secilenOperasyon: null,
      secilenOperasyon: {
        KOD: "",
        AD: "",
      },
      /*  */
      MMPS10E: {
        EVRAKNO: "",
        MAMULSTOKKODU: "",
        AD: "",
        MIKTAR: "",
        URETIMDENTESTARIH: "",
        IUNIT: "",
        NOTLAR_1: "",
        ACIK_KAPALI: "",
        MUSTERIKODU: "",
        MUSTERIKODU_AD: "",
        MUSTERISIPINO: "",
        MUSTERISIPIARTNO: "",
        KAYNAKMPS: "",
      },

      MMPS10T: {
        EVRAKNO: "",
        R_KAYNAKTYPE: "",
        R_KAYNAKKODU: "",
        AD: "",
        R_OPERASYON: "",
        IMLAD: "",
        IUNIT: "",
        R_MIKTAR0: "",
        TRNUM: "",
        SRNUM: "",
        KAYNAKMPS: "",
      },
      oncekievrakno: "",
      popupAdd: false,
      popup2Add: false,
      silPopup: false,
      aktifpasif: null,
      /* */
      selectedUrun: "",
      urunAgaclari: [],
      columns: [
        {
          dataField: "ID",
          caption: "ID",
          dataType: "string",
          visible: false,
          visibleIndex: 0,
        },
        {
          dataField: "R_KAYNAKTYPE",
          caption: "H/I",
          width: "60px",
          cellTemplate: "hammaddeTemplate",
          visible: true,
          allowEditing: false,
        },
        {
          dataField: "R_KAYNAKKODU",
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
          dataField: "R_OPERASYON",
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
          dataField: "R_MIKTAR0",
          caption: "Hammadde Miktarı/Zaman",
          alignment: "right",
          allowEditing: true,
          format: "#,##0.###",
          cssClass: "ColumnsAutomatic",
        },
        {
          dataField: "IUNIT",
          caption: "Birim",
          alignment: "right",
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
      popupSiparisler: false,
      siparislerPop: new DataSource({
        store: new ArrayStore({
          data: null,
          key: "ID",
        }),
      }),
      gridHeight: 400,
      kriterShowErrors: false,
      kriterInvalidFields: [],
    };
  },
  created() {
    this.initTable();
    var self = this;
    emitter.on("EvragiYukleMMPS10E", function (evrakno) {
      self.evrakYukle(evrakno, "");
    });
  },
  watch: {
    urunsearchInput(newVal) {
      if (newVal.length > 3) {
        this.urunsearchlist(newVal);
      }
    },
    dissecilenUrun(newVal, oldVal) {
      // Ürün seçiliyken ürün değişimi yapıldığında
      if (
        oldVal != null &&
        oldVal != "" &&
        newVal != null &&
        newVal != oldVal
      ) {
        this.siparisTemizle();
        // Alttaki tabloyu temizle
        this.dataSource = new DataSource({
          store: new ArrayStore({
            data: null,
            key: "ID",
          }),
        });
      }
    },
    popupAltMpsIhtiyac(isOpen) {
      if (isOpen) {
        this.clearAltMpsIhtiyacGridSelection();
      }
    },
  },
  mounted() {
    setupContentAreaHeight(this, "gridWrapper", "gridHeight");
    this.$nextTick(() => this.updateGridHeight());
    document.addEventListener("click", this.onMpsRootDocumentClick);
  },
  beforeDestroy() {
    teardownContentAreaHeight(this);
    document.removeEventListener("click", this.onMpsRootDocumentClick);
  },

  methods: {
    updateGridHeight() {
      updateContentHeight(this, "gridWrapper", "gridHeight");
    },
    onMpsRootContextMenu(e) {
      this.mpsRootContextMenuX = e.clientX;
      this.mpsRootContextMenuY = e.clientY;
      this.mpsRootContextMenuVisible = true;
    },
    onMpsRootDocumentClick() {
      this.mpsRootContextMenuVisible = false;
    },
    /** Alt MPS grid — virgülden sonra en fazla 6 hane (tr-TR) */
    altMpsIhtiyacSayiCustomizeText(cellInfo) {
      const v = cellInfo.value;
      if (v == null || v === "") return "";
      const n = Number(v);
      if (!Number.isFinite(n)) return String(v);
      return new Intl.NumberFormat("tr-TR", {
        minimumFractionDigits: 0,
        maximumFractionDigits: 6,
      }).format(n);
    },
    altMpsRowHasUrunAgaciEvrak(row) {
      if (!row) return false;
      const v = row.URUNAGACIEVRAKNO;
      if (v == null) return false;
      return String(v).trim() !== "";
    },
    /** MPS No doluysa bu satır için alt MPS zaten oluşturulmuştur; seçilemez */
    altMpsRowMpsAlreadyCreated(row) {
      if (!row) return false;
      const v = row.MPSNO;
      if (v == null || v === "") return false;
      return String(v).trim() !== "";
    },
    onAltMpsIhtiyacSelectionChanged(e) {
      const selected = e.selectedRowsData || [];
      const mpsVar = selected.filter((r) => this.altMpsRowMpsAlreadyCreated(r));
      if (mpsVar.length) {
        this.$vs.notify({
          title: "Uyarı",
          text: "Bu satır için MPS zaten oluşturulmuş; seçilemez.",
          color: "warning",
          position: "top-center",
        });
        const grid = this.$refs.altMpsIhtiyacGrid;
        const keys = mpsVar.map((r) => r.__rowKey).filter(Boolean);
        if (grid && grid.instance && keys.length) {
          grid.instance.deselectRows(keys);
        }
        return;
      }
      const invalid = selected.filter(
        (r) => !this.altMpsRowHasUrunAgaciEvrak(r)
      );
      if (invalid.length) {
        this.$vs.notify({
          title: "Uyarı",
          text: "Ürün ağacı evrak bilgisi eksik; bu satır seçilemez.",
          color: "warning",
          position: "top-center",
        });
        const grid = this.$refs.altMpsIhtiyacGrid;
        const keys = invalid.map((r) => r.__rowKey).filter(Boolean);
        if (grid && grid.instance && keys.length) {
          grid.instance.deselectRows(keys);
        }
        return;
      }
      this.altMpsIhtiyacSecilenler = selected;
    },
    clearAltMpsIhtiyacGridSelection() {
      this.altMpsIhtiyacSecilenler = [];
      this.$nextTick(() => {
        this.$nextTick(() => {
          const grid = this.$refs.altMpsIhtiyacGrid;
          if (
            grid &&
            grid.instance &&
            typeof grid.instance.clearSelection === "function"
          ) {
            grid.instance.clearSelection();
          }
        });
      });
    },
    async onAltMpsOlusturClick() {
      const secilen = this.altMpsIhtiyacSecilenler;
      if (!secilen || !secilen.length) {
        this.$vs.notify({
          title: "Uyarı",
          text: "En az bir satır seçin.",
          color: "warning",
          position: "top-center",
        });
        return;
      }
      this.$vs.dialog({
        type: "confirm",
        color: "primary",
        title: "Alt İş Emirleri oluştur",
        text: "Seçilen satırları göndermek istediğinize emin misiniz?",
        acceptText: "Evet",
        cancelText: "Vazgeç",
        accept: async () => {
          var jsonmodel = {
            EVRAKNO: this.MMPS10E.EVRAKNO,
            KOD: this.dissecilenUrun.KOD,
            SATIRLAR: secilen,
          };
          var jsonconvert = JSON.stringify(jsonmodel);
          var request = {
            FunctionName: "d7kRun",
            MacroName: "D7KSUP007",
            JsonParams: jsonconvert,
            MacroKey: "AltSeviyeMMPS10IsEmriOlustur",
          };
          this.$vs.loading();
          var response0 = await this.$http.post(
            "Com/RunMacroWithAuth",
            request
          );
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
            this.popupAltMpsIhtiyac = false;
            this.evrakYukle(response.data, "");
          }
        },
      });
    },
    async onAltMpsleriGoster() {
      this.mpsRootContextMenuVisible = false;
      const evrakNo =
        this.MMPS10E && this.MMPS10E.EVRAKNO != null
          ? String(this.MMPS10E.EVRAKNO).trim()
          : "";
      if (!evrakNo) {
        this.$vs.notify({
          title: "Uyarı",
          text: "Evrak numarası yok. Önce bir evrak yükleyin..",
          color: "warning",
          position: "top-center",
        });
        return;
      }
      const kriterler = {
        metin1: evrakNo,
        queryKey: "MPSIhtiyacPlanlama",
      };
      this.$vs.loading();
      this.altMpsIhtiyacSecilenler = [];
      try {
        const response = await this.$http.post(
          "v1/Dynamic/GetQueryReplaceData",
          kriterler
        );
        if (response.status === 200 && response.data && response.data.data) {
          const raw = response.data.data.dataJson;
          let data = [];
          if (raw != null && raw !== "") {
            if (Array.isArray(raw)) data = raw;
            else if (typeof raw === "string") data = JSON.parse(raw);
          }
          const withKeys = data.map((row, idx) => ({
            ...row,
            __rowKey: `${String(row.KOD != null ? row.KOD : "row")}_${idx}`,
          }));
          this.altMpsIhtiyacDataSource = new DataSource({
            store: new ArrayStore({
              data: withKeys,
              key: "__rowKey",
            }),
          });
          this.popupAltMpsIhtiyac = true;
        }
      } catch (error) {
        this.$vs.notify({
          title: "Hata",
          text:
            error.response && error.response.data && error.response.data.Message
              ? error.response.data.Message
              : String(error),
          color: "danger",
          position: "top-center",
        });
      } finally {
        this.$vs.loading.close();
      }
    },
    async siparisTemizle() {
      this.MMPS10E.MUSTERISIPINO = "";
      this.MMPS10E.MUSTERISIPIARTNO = "";
      this.MMPS10E.MUSTERIKODU = "";
      this.MMPS10E.MUSTERIKODU_AD = "";
      this.MMPS10E.KAYNAKMPS = "";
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
      this.$vs.loading();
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
          this.$vs.loading.close();
          var satirlar = JSON.parse(res.data.data.dataJson);
          var list = [];
          for (var i = 0; i < satirlar.length; i++) {
            var satir = {
              ID: i,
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
            };
            list.push(satir);
          }
          this.urunlerPop = new DataSource({
            store: new ArrayStore({
              data: list,
            }),
          });
        });
    },
    async popupUrunGoster() {
      var satirlar = this.selectedRows;
      for (var i = 0; i < satirlar.length; i++) {
        var or = satirlar[i];

        this.dataSource.store().insert({
          EVRAKNO: this.MMPS10E.EVRAKNO,
          R_KAYNAKTYPE: "H",
          R_KAYNAKKODU: or.KOD,
          KOD: or.KOD,
          AD: or.AD,
          IUNIT: or.IUNIT,
          R_MIKTAR0: "",
          R_OPERASYON: "",
          IMLAD: "",
          TRNUM: "",
          SRNUM: "",
        });
      }

      this.dataSource.reload();
      this.selectedRows = [];
      this.popupAdd = false;
    },

    //
    //
    async evrakAc(satir) {
      var evrakNo = satir.EVRAKNO;
      this.dataSource = new DataSource({
        store: new ArrayStore({
          data: null,
          key: "ID",
        }),
      });
      this.kriterler1 = {
        metin1: evrakNo,
        queryKey: "MMPS10EEvrakGetir" /* MMPS10E DEĞİŞECEK */,
      };

      await this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then(async (response) => {
          this.$vs.loading.close();
          if (response.status == 200) {
            var evrak = JSON.parse(response.data.data.dataJson);
            var gelenData = {
              AD: evrak[0].AD,
              KOD: evrak[0].MAMULSTOKKODU,
            };
            this.dissecilenUrun = gelenData;

            this.MMPS10E.NOTLAR_1 = evrak[0].NOTLAR_1;
            this.MMPS10E.MIKTAR = evrak[0].MIKTAR;
            this.MMPS10E.URETIMDENTESTARIH = evrak[0].URETIMDENTESTARIH;
            this.MMPS10E.IUNIT = evrak[0].IUNIT;
            this.MMPS10E.ACIK_KAPALI = evrak[0].ACIK_KAPALI;
            this.MMPS10E.MUSTERIKODU = evrak[0].MUSTERIKODU || "";
            this.MMPS10E.MUSTERIKODU_AD = evrak[0].MUSTERIKODU_AD || "";
            this.MMPS10E.MUSTERISIPINO = evrak[0].MUSTERISIPINO || "";
            this.MMPS10E.MUSTERISIPIARTNO = evrak[0].MUSTERISIPIARTNO || "";
            this.MMPS10E.KAYNAKMPS = evrak[0].KAYNAKMPS || "";
            this.MMPS10E.EVRAKNO = ("          " + evrakNo).substr(-10);

            var kriterler1 = {
              metin1: this.MMPS10E.EVRAKNO,
              queryKey: "MMPS10TSatirlariGetir",
            };
            await this.$http
              .post("v1/Dynamic/GetQueryReplaceData", kriterler1)
              .then((resX) => {
                var degerT = JSON.parse(resX.data.data.dataJson);

                degerT.forEach((or) => {
                  this.dataSource
                    .store()
                    .insert(or)
                    .then(() => {
                      this.dataSource.reload();
                      this.$nextTick(() => this.updateGridHeight());
                    });
                  this.$vs.loading.close();
                });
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
    async geldim() {
      this.MMPS10E.ACIK_KAPALI = "A";
    },
    hasTextKriter(value) {
      return value != null && String(value).trim() !== "";
    },
    hasDepoKriter(value) {
      return value != null && value !== "";
    },
    hasSayiKriter(value) {
      return value != null && value !== "" && Number(value) !== 0;
    },
    hasUrunKriter(value) {
      return value != null && value !== "" && value.KOD;
    },
    hasDateKriter(value) {
      return value != null && value !== "";
    },
    hasMiktarKriter(value) {
      return value != null && value !== "" && Number(value) > 0;
    },
    clearKriter(field) {
      if (field === "dissecilenUrun") {
        this.dissecilenUrun = null;
        return;
      }
      if (field === "MIKTAR") {
        this.MMPS10E.MIKTAR = "";
        return;
      }
      if (field === "ACIK_KAPALI") {
        this.MMPS10E.ACIK_KAPALI = "";
        return;
      }
      if (field === "URETIMDENTESTARIH") {
        this.MMPS10E.URETIMDENTESTARIH = null;
        return;
      }
      if (field === "NOTLAR_1") {
        this.MMPS10E.NOTLAR_1 = "";
      }
    },
    isKriterEmpty(field) {
      if (field === "dissecilenUrun") {
        return !this.hasUrunKriter(this.dissecilenUrun);
      }
      if (field === "MIKTAR") {
        return !this.hasMiktarKriter(this.MMPS10E.MIKTAR);
      }
      if (field === "ACIK_KAPALI") {
        return !this.hasDepoKriter(this.MMPS10E.ACIK_KAPALI);
      }
      if (field === "URETIMDENTESTARIH") {
        return !this.hasDateKriter(this.MMPS10E.URETIMDENTESTARIH);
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
      return ["dissecilenUrun", "MIKTAR", "ACIK_KAPALI", "URETIMDENTESTARIH"];
    },
    validateKaydetKriterler() {
      this.kriterShowErrors = true;
      this.kriterInvalidFields = this.getKaydetRequiredKriterler().filter(
        (field) => this.isKriterEmpty(field)
      );
      return this.kriterInvalidFields.length === 0;
    },
    formatDate(newDate) {
      return moment(newDate).format("YYYY/MM/DD");
    },
    async kaydet() {
      if (!this.validateKaydetKriterler()) {
        if (this.isKriterEmpty("dissecilenUrun")) {
          notify("Ürün Seçimi Boş Olamaz!", "error", 2222);
        } else if (this.isKriterEmpty("MIKTAR")) {
          notify("Miktar Boş Olamaz!", "error", 2222);
        } else if (this.isKriterEmpty("ACIK_KAPALI")) {
          notify("A/K Boş Olamaz!", "error", 2222);
        } else if (this.isKriterEmpty("URETIMDENTESTARIH")) {
          notify("Teslim Tarihi Boş Olamaz!", "error", 2222);
        }
        return;
      }
      if (this.MMPS10E.MIKTAR == 0 || this.MMPS10E.MIKTAR < 0) {
        notify("Miktar 0 veya 0 dan küçük olamaz!", "error", 2222);
        return;
      }

      var satirdata = this.dataSource.store()._array;

      for (let i = 0; i < satirdata.length; i++) {
        const satir = satirdata[i];
        if (satir.R_MIKTAR0 == 0 || satir.R_MIKTAR0 < 0) {
          notify("Hammadde Miktarı/Zaman Sıfır Olamaz!", "error", 2000);
          return;
        }
        if (
          satir.R_MIKTAR0 == "" ||
          satir.R_MIKTAR0 == undefined ||
          satir.R_MIKTAR0 == null
        ) {
          notify("Hammadde Miktarı/Zaman Boş Olamaz!", "error", 2000);
          return;
        }
      }

      const req = [];

      satirdata.forEach((or) => {
        const reqItem = {
          ID: or.ID,
          EVRAKNO: or.EVRAKNO,
          R_KAYNAKTYPE: or.R_KAYNAKTYPE,
          R_KAYNAKKODU: or.R_KAYNAKKODU,
          AD: or.AD,
          R_OPERASYON: or.R_OPERASYON,
          IUNIT: or.IUNIT,
          R_MIKTAR0: or.R_MIKTAR0,
          IMLAD: or.IMLAD,
          SRNUM: or.SRNUM,
          TRNUM: or.TRNUM,
        };
        req.push(reqItem);
      });

      if (this.MMPS10E.NOTLAR_1 == undefined) {
        this.MMPS10E.NOTLAR_1 = " ";
      }

      var jsonmodel = {
        EVRAKNO: this.MMPS10E.EVRAKNO,
        NOTLAR_1: this.MMPS10E.NOTLAR_1 == "" ? " " : this.MMPS10E.NOTLAR_1,
        MIKTAR: this.MMPS10E.MIKTAR,
        ACIK_KAPALI: this.MMPS10E.ACIK_KAPALI,
        URETIMDENTESTARIH: this.formatDate(this.MMPS10E.URETIMDENTESTARIH),
        MAMULSTOKKODU: this.dissecilenUrun.KOD,
        IUNIT: this.dissecilenUrun.IUNIT,
        AD: this.dissecilenUrun.AD,
        MUSTERIKODU: this.MMPS10E.MUSTERIKODU || "",
        MUSTERISIPINO: this.MMPS10E.MUSTERISIPINO || "",
        MUSTERISIPIARTNO: this.MMPS10E.MUSTERISIPIARTNO || "",
        data: req,
      };
      var jsonconvert = JSON.stringify(jsonmodel);

      var request = {
        FunctionName: "d7kRun",
        MacroName: "D7KSUP007",
        JsonParams: jsonconvert,
        MacroKey: "MMPS10IsEmriOlustur",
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
    closePopup() {
      this.silPopup = false;
    },

    async popupTezgahGoster() {
      if (this.secilenTezgah == null) {
        notify("Tezgah Seçimi Yapınız!", "error", 2000);
        return;
      }

      if (this.secilenOperasyon == null) {
        notify("Operasyon Seçimi Yapınız!", "error", 2000);
        return;
      }
      this.dataSource
        .store()
        .insert({
          EVRAKNO: this.MMPS10E.EVRAKNO,
          R_KAYNAKTYPE: "I",
          R_KAYNAKKODU: this.secilenTezgah.KOD,
          KOD: this.secilenTezgah.KOD,
          AD: this.secilenTezgah.AD,
          IUNIT: this.secilenTezgah.UNITS,
          R_MIKTAR0: "",
          R_OPERASYON: this.secilenOperasyon.KOD,
          IMLAD: this.secilenOperasyon.AD,
          TRNUM: "",
          SRNUM: "",
        })
        .then(() => this.dataSource.reload());

      this.popup2Add = false;
    },

    async tezgahEkle() {
      this.popup2Add = true;
      this.secilenTezgah = null;
      this.secilenOperasyon = null;
    },
    async yeniSiparis() {
      this.ekranTemizle();
    },
    async ekranTemizle() {
      this.kriterShowErrors = false;
      this.kriterInvalidFields = [];
      this.MMPS10E.EVRAKNO = "";
      this.MMPS10E.NOTLAR_1 = "";
      this.MMPS10E.MIKTAR = "";
      this.MMPS10E.ACIK_KAPALI = "";
      this.MMPS10E.URETIMDENTESTARIH = "";
      this.MMPS10E.IUNIT = "";
      this.MMPS10E.MUSTERIKODU = "";
      this.MMPS10E.MUSTERIKODU_AD = "";
      this.MMPS10E.MUSTERISIPINO = "";
      this.MMPS10E.MUSTERISIPIARTNO = "";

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
      var evrakno = this.MMPS10E.EVRAKNO;
      if (this.MMPS10E.EVRAKNO == "") {
        evrakno = this.oncekievrakno;
      }
      this.evrakYukle(evrakno, "bironceki");
    },
    async birSonrakiEvrakaGit() {
      var evrakno = this.MMPS10E.EVRAKNO;
      if (this.MMPS10E.EVRAKNO == "") {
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
      this.$vs.loading();

      if (islem == "sonevrak") {
        this.kriterler1 = {
          metin1: "MMPS10E",
          queryKey: "SonEvrakNoGetir" /* son evrak için */,
        };
        var response = await this.$http.post(
          "v1/Dynamic/GetQueryReplaceData",
          this.kriterler1
        );
        var deger = JSON.parse(response.data.data.dataJson);
        if (deger.length > 0) {
          this.MMPS10E.EVRAKNO = (
            "          " + deger[0].EVRAKNO.trim()
          ).substr(-10);
        }
      } else if (islem == "ilkevrak") {
        this.kriterler1 = {
          metin1: "MMPS10E",
          queryKey: "IlkEvrakNoGetir",
        };
        var response = await this.$http.post(
          "v1/Dynamic/GetQueryReplaceData",
          this.kriterler1
        );

        var deger = JSON.parse(response.data.data.dataJson);
        if (deger.length > 0) {
          this.MMPS10E.EVRAKNO = (
            "          " + deger[0].EVRAKNO.trim()
          ).substr(-10);
        }
      } else if (islem == "bironceki") {
        this.kriterler1 = {
          metin1: "MMPS10E WHERE",
          metin2: evrakno,
          queryKey: "BirOncekiEvrakNoGetir",
        };
        var response = await this.$http.post(
          "v1/Dynamic/GetQueryReplaceData",
          this.kriterler1
        );
        var deger = JSON.parse(response.data.data.dataJson);
        if (deger.length > 0) {
          this.MMPS10E.EVRAKNO = (
            "          " + deger[0].EVRAKNO.trim()
          ).substr(-10);
        }
      } else if (islem == "birsonraki") {
        this.kriterler1 = {
          metin1: "MMPS10E WHERE",
          metin2: evrakno,
          queryKey: "BirSonrakiEvrakNoGetir",
        };
        var response = await this.$http.post(
          "v1/Dynamic/GetQueryReplaceData",
          this.kriterler1
        );
        var deger = JSON.parse(response.data.data.dataJson);
        if (deger.length > 0) {
          this.MMPS10E.EVRAKNO = (
            "          " + deger[0].EVRAKNO.trim()
          ).substr(-10);
        }
      } else if (islem == "") {
        this.MMPS10E.EVRAKNO = ("          " + evrakno).substr(-10);
      }

      if (evrakno != "" && this.MMPS10E.EVRAKNO == "") {
        this.MMPS10E.EVRAKNO = evrakno;
      }

      if (this.MMPS10E.EVRAKNO != "") {
        this.kriterler1 = {
          metin1: this.MMPS10E.EVRAKNO,
          queryKey: "MMPS10EEvrakGetir" /* MMPS10E DEĞİŞECEK */,
        };

        await this.$http
          .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
          .then(async (response) => {
            this.$vs.loading.close();
            if (response.status == 200) {
              var evrak = JSON.parse(response.data.data.dataJson);
              var gelenData = {
                AD: evrak[0].AD,
                KOD: evrak[0].MAMULSTOKKODU,
              };
              this.dissecilenUrun = gelenData;

              this.MMPS10E.NOTLAR_1 = evrak[0].NOTLAR_1;
              this.MMPS10E.MIKTAR = evrak[0].MIKTAR;
              this.MMPS10E.URETIMDENTESTARIH = evrak[0].URETIMDENTESTARIH;
              this.MMPS10E.IUNIT = evrak[0].IUNIT;
              this.MMPS10E.ACIK_KAPALI = evrak[0].ACIK_KAPALI;
              this.MMPS10E.MUSTERIKODU = evrak[0].MUSTERIKODU || "";
              this.MMPS10E.MUSTERIKODU_AD = evrak[0].MUSTERIKODU_AD || "";
              this.MMPS10E.MUSTERISIPINO = evrak[0].MUSTERISIPINO || "";
              this.MMPS10E.MUSTERISIPIARTNO = evrak[0].MUSTERISIPIARTNO || "";
              this.MMPS10E.KAYNAKMPS = evrak[0].KAYNAKMPS || "";

              var kriterler1 = {
                metin1: this.MMPS10E.EVRAKNO,
                queryKey: "MMPS10TSatirlariGetir",
              };
              await this.$http
                .post("v1/Dynamic/GetQueryReplaceData", kriterler1)
                .then((resX) => {
                  var degerT = JSON.parse(resX.data.data.dataJson);

                  degerT.forEach((or) => {
                    this.dataSource
                      .store()
                      .insert(or)
                      .then(() => {
                        this.dataSource.reload();
                        this.$nextTick(() => this.updateGridHeight());
                      });
                    this.$vs.loading.close();
                  });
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
      yaziciServisi.evrakSec(this.MMPS10E.EVRAKNO, this.comp.key, this.$http);
      this.$nextTick(() => this.updateGridHeight());
    },
    async evrakSil() {
      this.oncekievrakno = this.MMPS10E.EVRAKNO;
      var kriterler2 = {
        ModulName: "MMPS10",
        DocNo: this.MMPS10E.EVRAKNO,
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
        title: `İptal`,
        text: "İptal Etmek istediğinizden eminmisiniz.",
        acceptText: "İptal",
        cancelText: "Vazgeç",
        accept: async () => {
          this.dataSource.store().remove(data.ID);
          this.dataSource.reload();
        },
      });
    },
    async secilenDeger(dissecilenUrun) {
      if (dissecilenUrun == null || dissecilenUrun == "") {
        notify("Ürün Seçimi Yapınız!", "error", 2000);
        return;
      }
      this.$vs.loading();
      this.dataSource = new DataSource({
        store: new ArrayStore({
          data: null,
          key: "ID",
        }),
      });

      this.kriterler1 = {
        metin1: this.dissecilenUrun.KOD,
        queryKey: "MPS10Bomu01TSatirlariGetir",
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
              or.R_MIKTAR0 =
                (or.R_MIKTAR0 / or.MAMULMIKTAR) * this.MMPS10E.MIKTAR;
              this.dataSource
                .store()
                .insert(or)
                .then(() => this.dataSource.reload());
            });

            this.$vs.loading.close();
            this.$nextTick(() => this.updateGridHeight());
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
    async siparisleriGetir() {
      this.$vs.loading();
      this.siparislerPop = new DataSource({
        store: new ArrayStore({
          data: null,
          key: "ID",
        }),
      });

      this.kriterler1 = {
        metin1: this.dissecilenUrun ? this.dissecilenUrun.KOD : "",
        queryKey: "MpsGetStok40T",
      };

      await this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then((res) => {
          this.$vs.loading.close();
          var satirlar = JSON.parse(res.data.data.dataJson);

          this.siparislerPop = new DataSource({
            store: new ArrayStore({
              data: satirlar,
              key: "ID",
            }),
          });
          this.popupSiparisler = true;
        })
        .catch((error) => {
          this.$vs.loading.close();
          var errorMessage = "Siparişler getirilirken hata oluştu";
          if (
            error.response &&
            error.response.data &&
            error.response.data.Message
          ) {
            errorMessage = error.response.data.Message;
          }
          this.$vs.notify({
            title: "Hata",
            text: errorMessage,
            color: "red",
            position: "top-center",
          });
        });
    },
    siparisSec(data) {
      // Ürün seçimi boşsa: siparişten tüm ilgili alanları doldur
      const urunBos =
        this.dissecilenUrun == null ||
        this.dissecilenUrun === "" ||
        !this.dissecilenUrun.KOD;

      if (urunBos) {
        // Ürün seçimi
        this.dissecilenUrun = {
          KOD: data.KOD,
          AD: data.AD,
          IUNIT: data.SF_SF_UNIT,
        };

        // Miktar, teslim tarihi ve A/K
        this.MMPS10E.MIKTAR = data.SF_MIKTAR || "";
        this.MMPS10E.URETIMDENTESTARIH = data.RTESTARIH || "";
        this.MMPS10E.ACIK_KAPALI = data.ACIKKAPALI || "";
      }

      // Her durumda dolacak alanlar (eski davranış)
      this.MMPS10E.MUSTERISIPIARTNO = data.ARTNO || "";
      this.MMPS10E.MUSTERISIPINO = data.EVRAKNO || "";
      this.MMPS10E.MUSTERIKODU = data.MUSTERIKODU || "";
      this.MMPS10E.MUSTERIKODU_AD = data.MUSTERIKODU_AD || "";
      this.popupSiparisler = false;
      this.$vs.notify({
        title: "Başarılı",
        text: "Sipariş seçildi",
        color: "success",
        position: "top-center",
      });
    },
  },
};
</script>
<style>
#mps-is-emri-page {
  --kriter-field-height: 36px;
}

#mps-is-emri-page .mps-is-emri-form-col {
  min-width: 0;
}

#mps-is-emri-page .mps-is-emri-kriter-field {
  min-width: 0;
}

#mps-is-emri-page .mps-is-emri-kriter-row {
  margin-left: -4px;
  margin-right: -4px;
  margin-bottom: 0;
}

#mps-is-emri-page .mps-is-emri-kriter-row > .vx-col {
  padding-left: 4px;
  padding-right: 4px;
}

#mps-is-emri-page .kriter-label--spacer {
  visibility: hidden;
}

#mps-is-emri-page .mps-is-emri-inline-btn {
  height: var(--kriter-field-height) !important;
  min-height: var(--kriter-field-height) !important;
  padding-top: 0 !important;
  padding-bottom: 0 !important;
}

#mps-is-emri-page .kriter-input-wrap {
  position: relative;
  min-height: var(--kriter-field-height);
}

#mps-is-emri-page .kriter-input-wrap--readonly .vs-con-input,
#mps-is-emri-page .kriter-input-wrap--readonly .vs-con-input-label {
  width: 100%;
  margin-bottom: 0 !important;
}

#mps-is-emri-page .kriter-input-wrap--readonly .vs-input--input {
  height: var(--kriter-field-height) !important;
  min-height: var(--kriter-field-height) !important;
  padding-top: 0 !important;
  padding-bottom: 0 !important;
  line-height: var(--kriter-field-height) !important;
  font-size: 14px !important;
  box-sizing: border-box;
}

#mps-is-emri-page .kriter-input-wrap--append .vx-input-group-default {
  display: flex;
  align-items: stretch;
  min-height: var(--kriter-field-height);
  width: 100%;
}

#mps-is-emri-page .kriter-input-wrap--append .append-text.bg-primary,
#mps-is-emri-page .evraklari-ac-field .append-text.bg-primary {
  display: flex;
  align-items: center;
  justify-content: center;
  height: var(--kriter-field-height);
  min-height: var(--kriter-field-height);
  cursor: pointer;
  padding: 0 10px;
  box-sizing: border-box;
}

#mps-is-emri-page .kriter-label {
  display: block;
  margin: 0 0 2px 0;
  padding: 0;
  line-height: 1.2;
  font-size: 0.85rem;
}

#mps-is-emri-page .kriter-label-error {
  color: #ea5455 !important;
}

#mps-is-emri-page .kriter-input-wrap .vs-con-input,
#mps-is-emri-page .kriter-input-wrap .vs-con-input-label,
#mps-is-emri-page .vs-con-input.kriter-input,
#mps-is-emri-page .vs-con-input-label.kriter-input {
  width: 100%;
  margin-bottom: 0 !important;
}

#mps-is-emri-page .kriter-input-wrap .kriter-input .vs-input--input,
#mps-is-emri-page .vs-input.kriter-input .vs-input--input {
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

#mps-is-emri-page .kriter-select-wrap .con-select {
  width: 100%;
  height: var(--kriter-field-height);
  min-height: var(--kriter-field-height);
  margin-bottom: 0 !important;
}

#mps-is-emri-page .kriter-select-wrap .vs-select {
  width: 100%;
}

#mps-is-emri-page .kriter-select-wrap .vs-select--input,
#mps-is-emri-page .kriter-select-wrap input.vs-select--input {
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

#mps-is-emri-page .kriter-v-select-wrap .kriter-v-select {
  width: 100%;
}

#mps-is-emri-page .kriter-v-select-wrap .vs__dropdown-toggle {
  min-height: var(--kriter-field-height);
  height: var(--kriter-field-height);
  padding-top: 0;
  padding-bottom: 0;
  padding-right: 0;
  border-radius: 4px;
  font-size: 14px;
}

#mps-is-emri-page .kriter-v-select-wrap .vs__selected-options {
  min-height: calc(var(--kriter-field-height) - 2px);
  padding: 0 4px;
  flex-wrap: nowrap;
  overflow: hidden;
}

#mps-is-emri-page .kriter-v-select-wrap .vs__selected {
  display: block;
  max-width: 100%;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

#mps-is-emri-page .kriter-v-select-wrap .vs__search {
  min-width: 0;
  margin: 0;
  padding: 0;
  font-size: 14px;
}

#mps-is-emri-page .kriter-v-select-wrap .vs__actions {
  padding: 0 6px 0 2px;
}

#mps-is-emri-page .kriter-date-box.dx-datebox.dx-texteditor {
  width: 100%;
  height: var(--kriter-field-height);
  min-height: var(--kriter-field-height);
}

#mps-is-emri-page .kriter-v-select-wrap {
  width: 100%;
}

#mps-is-emri-page .kriter-input-wrap .kriter-clear-btn {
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

#mps-is-emri-page .kriter-input-wrap.kriter-select-wrap .kriter-clear-btn {
  right: 28px;
}

#mps-is-emri-page .kriter-input-wrap .kriter-clear-btn:hover {
  color: #ea5455;
}

#mps-is-emri-page .ColumnsAutomatic {
  background-color: #ecf2ff !important;
}

#mps-is-emri-page .AltMpsToplamIhtiyacCol,
.mps-is-emri-alt-popup .AltMpsToplamIhtiyacCol {
  background-color: #e3f2fd !important;
}

#mps-is-emri-page .mps-root-context-menu {
  min-width: 180px;
  padding: 4px 0;
  background: #fff;
  border: 1px solid #e0e0e6;
  border-radius: 6px;
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.12);
}

#mps-is-emri-page .mps-root-context-menu__item {
  display: block;
  width: 100%;
  padding: 8px 14px;
  border: none;
  background: transparent;
  text-align: left;
  font-size: 13px;
  color: #5e5873;
  cursor: pointer;
}

#mps-is-emri-page .mps-root-context-menu__item:hover {
  background: #f8f8f8;
  color: #7367f0;
}
</style>
