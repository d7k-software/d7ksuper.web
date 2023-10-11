<template>
  <div class>
    <!-- butonlar grup -->
    <div class="vx-row" style="margin: 0">
      <div class="vx-col w-full lg:w-2/12 sm:w-2/12 md:w-2/12">
        <div class="vx-row">
          <div
            class="vx-col w-full lg:w-6/12 sm:w-6/12 md:w-6/12"
            style="padding-left: 3px; padding-right: 3px"
          >
            <vs-button
              color="orange"
              icon="icon-chevrons-left"
              icon-pack="feather"
              class="lg:w-full"
              @click="IlkEvrakaGit"
            ></vs-button>
          </div>

          <div
            class="vx-col w-full lg:w-6/12 sm:w-6/12 md:w-6/12"
            style="padding-left: 3px; padding-right: 3px"
          >
            <vs-button
              color="orange"
              icon="icon-chevrons-right"
              icon-pack="feather"
              class="lg:w-full"
              @click="SonEvrakaGit"
            ></vs-button>
          </div>
        </div>
        <div class="vx-row" style="margin-top: 3% !important">
          <div
            class="vx-col w-full lg:w-6/12 sm:w-6/12 md:w-6/12"
            style="padding-left: 3px; padding-right: 3px"
          >
            <vs-button
              color="#ff7c00"
              icon="icon-chevron-left"
              icon-pack="feather"
              class="lg:w-full"
              @click="BirOncekiEvrakaGit"
            ></vs-button>
          </div>
          <div
            class="vx-col w-full lg:w-6/12 sm:w-6/12 md:w-6/12"
            style="padding-left: 3px; padding-right: 3px"
          >
            <vs-button
              color="#ff7c00"
              icon="icon-chevron-right"
              icon-pack="feather"
              class="lg:w-full"
              @click="BirSonrakiEvrakaGit"
            ></vs-button>
          </div>
        </div>
      </div>

      <div class="vx-col w-full lg:w-10/12 sm:w-10/12 md:w-10/12">
        <div class="vx-row" style="margin: 0px !important">
          <div
            class="vx-col w-full lg:w-2/12 sm:w-2/12 md:w-2/12"
            style="padding: 0px; margin-left: 1% !important"
          >
            <div class="vx-col w-full">
              <h4>Sipariş No</h4>
            </div>

            <vs-input
              disabled
              class="w-full"
              style="width: 100% !important"
              v-model="TEKL40E.EVRAKNO"
            />
            <div class="vx-col w-full lg:w-2/12">
              <vs-avatar
                style="height: 40px; width: 40px"
                icon-pack="feather"
                icon="icon-plus"
                @click="siparisSec"
              />
            </div>
          </div>

          <div
            class="vx-col w-full lg:w-2/12 sm:w-2/12 md:w-2/12"
            style="padding: 0px; margin-left: 1% !important"
          >
            Sipariş Tarihi
            <div class="vx-col w-full" style="padding-bottom: 7px">
              <DxDateBox
                disabled
                :value="bugun"
                type="date"
                v-model="TEKL40E.TARIH"
                :format="kriterDateFormat"
              />
            </div>

            <div class="vx-col w-full" style="width: 100% !important">
              Nakliye Şekli
              <vs-select
                disabled
                :options="gk_1_leri"
                autocomplete
                class="selectExample"
                label
                v-model="TEKL40E.GK_1"
                width="100%"
              >
                <vs-select-item
                  :key="index"
                  :value="item.KOD"
                  :text="item.AD"
                  v-for="(item, index) in gk_1_leri"
                />
              </vs-select>
              <div
                class="con-text-validation span-text-validation-danger vs-input--text-validation-span"
              >
                <span class="span-text-validation">.</span>
              </div>
            </div>
          </div>
          <div
            class="vx-col w-full lg:w-2/12 sm:w-2/12 md:w-2/12"
            style="padding: 0px; margin-left: 1% !important"
          >
            <div class="vx-col w-full">
              <div class="vx-col w-full" style="display: block; padding-bottom: 7px">
                Sevk Tarihi
                <DxDateBox
                  disabled
                  :value="bugun"
                  type="date"
                  v-model="TEKL40E.REFTARIH1"
                  :format="kriterDateFormat"
                />
              </div>
            </div>Sevk Adresi
            <vs-input
              disabled
              class="w-full"
              style="padding: 0px !important; width: 100% !important"
              v-model="TEKL40E.SHIPTO_UNVAN_1"
            />

            <div
              class="con-text-validation span-text-validation-danger vs-input--text-validation-span"
            >
              <span class="span-text-validation">.</span>
            </div>
          </div>

          <div
            class="vx-col w-full lg:w-5/12 sm:w-5/12 md:w-5/12"
            style="padding: 0px; margin-left: 1% !important"
          >
            <div class="vx-col w-full" style="padding-bottom: 7px">
              <div class="vx-col w-full">
                Müşteri
                <v-select
                  disabled
                  label="AD"
                  :filterable="false"
                  :options="musteriler"
                  v-model="secilenMusteri"
                  :getOptionLabel="(musteriler) => musteriler.AD"
                  @search="musterionSearch"
                >
                  <template slot="no-options">Tedarikçi ara..</template>
                  <template slot="option" slot-scope="option">
                    <div class="d-center">{{ option["AD"] }}</div>
                  </template>
                  <template slot="selected-option" slot-scope="option">
                    <div class="selected d-center">{{ option["AD"] }}</div>
                  </template>
                </v-select>
              </div>
            </div>
            <div class="vx-row" style="margin: 0px !important">
              <div class="vx-col w-full" style="padding: 0px; margin-left: 1% !important">
                Müşteri Temsilcisi
                <v-select
                  disabled
                  label="AD"
                  :filterable="false"
                  :options="sipialanlar"
                  v-model="secilenSipiAlan"
                  class="vx-col w-full lg:w-6/12"
                  style="padding: 0px;padding-right:4px; margin:0px; !important"
                  :getOptionLabel="(sipialanlar) => sipialanlar.AD"
                  @search="sipialanonSearch"
                >
                  <template slot="no-options">Ara..</template>
                  <template slot="option" slot-scope="option">
                    <div class="d-center">{{ option["AD"] }}</div>
                  </template>
                  <template slot="selected-option" slot-scope="option">
                    <div class="selected d-center">{{ option["AD"] }}</div>
                  </template>
                </v-select>
              </div>
            </div>

            <div
              class="con-text-validation span-text-validation-danger vs-input--text-validation-span"
            >
              <span class="span-text-validation">.</span>
            </div>
          </div>
        </div>
      </div>
    </div>
    <div
      class="vx-row sm:w-12/12 w-full"
      style="
        margin: 0px !important;
        background-color: yellow;
        margin-top: -10px !important;
      "
    >
      <div class="vx-col sm:w-12/12 w-full" style="margin-left: 0px; padding: 10px !important">
        <div class="vx-col w-full">
          <span>Revizyon Açıklaması</span>
        </div>
        <div class="w-full">
          <vs-input
            disabled
            placeholder="Revizyon Açıklaması"
            class="w-full"
            style="width: 100% !important; padding-bottom: 5px"
            v-model="TEKL40E.RNOT1"
          />
          <vs-input
            disabled
            placeholder="Revizyon Açıklaması"
            class="w-full"
            style="width: 100% !important; padding-bottom: 5px"
            v-model="TEKL40E.RNOT2"
          />
        </div>
      </div>
    </div>
    <div class="vx-row" style="padding-bottom: 10px">
      <div class="vx-col w-full">
        <DxDataGrid
          id="gridContainer"
          ref="DetayGridi"
          width="100%"
          :data-source="dataSource"
          :show-row-lines="true"
          :show-borders="true"
          :remote-operations="false"
          :word-wrap-enabled="true"
          :column-min-width="50"
          :allow-column-reordering="true"
          :allow-column-resizing="true"
          :column-auto-width="true"
          column-resizing-mode="widget"
        >
          <DxScrolling column-rendering-mode="virtual" />

          <DxEditing
            :allow-updating="false"
            :allow-adding="false"
            :allow-deleting="false"
            :use-icons="true"
            mode="cell"
          />
          <DxPaging :enabled="false" />
          <DxColumn data-field="ID" caption="ID" :visible="false" />

          <DxColumn :width="10" data-field="SRNUM" alignment="center" caption="NO" :visible="true" />

          <DxColumn
            :width="40"
            data-field="ACIKKAPALI"
            caption="A/K"
            :allow-editing="false"
            :visible="false"
          ></DxColumn>

          <DxColumn
            :width="70"
            data-field="FOKOD"
            caption="FoKod"
            :allow-editing="false"
            :visible="false"
          ></DxColumn>
          <DxColumn :width="80" caption="İşlem Durumu" cellTemplate="onayTemplate"></DxColumn>

          <template #onayTemplate="{ data }">
            <div class="flex flex-wrap">
              <vx-tooltip text="BEKLİYOR" v-if="data.data.REFNUM03 == 0">
                <vs-button
                  style="margin-left: 10px"
                  radius
                  color="dark"
                  type="filled"
                  icon-pack="feather"
                  icon="icon-check"
                  @click="onayla(data.data)"
                ></vs-button>
              </vx-tooltip>
              <vx-tooltip text="TAMAMLANDI" v-if="data.data.REFNUM03 == 1">
                <vs-button
                  style="margin-left: 10px"
                  radius
                  color="success"
                  type="filled"
                  icon-pack="feather"
                  icon="icon-check"
                  @click="reddet(data.data)"
                ></vs-button>
              </vx-tooltip>
            </div>
          </template>

          <DxColumn
            :width="120"
            data-field="KOD"
            caption="Stok Kodu"
            :allow-editing="false"
            :visible="true"
          ></DxColumn>

          <DxColumn data-field="AD" caption="Stok Adı" :allow-editing="false" />

          <DxColumn
            :width="70"
            data-field="SGK_1"
            caption="Uzunluk"
            :allow-editing="false"
            :visible="true"
          >
            <DxLookup :data-source="sgk1leri" display-expr="KOD" value-expr="KOD" />
          </DxColumn>
          <DxColumn
            :width="50"
            data-field="SGK_2"
            caption="En"
            :visible="true"
            :allow-editing="false"
          >
            <DxLookup :data-source="sgk2leri" display-expr="KOD" value-expr="KOD" />
          </DxColumn>
          <DxColumn
            :width="80"
            data-field="SGK_3"
            caption="Yükseklik"
            :visible="true"
            :allow-editing="false"
          >
            <DxLookup :data-source="sgk3leri" display-expr="KOD" value-expr="KOD" />
          </DxColumn>

          <DxColumn :width="80" data-field="REFTEXT01" caption="İç Renk" :allow-editing="false" />

          <DxColumn :width="80" data-field="REFTEXT02" caption="Dış Renk" :allow-editing="false" />

          <DxColumn
            :width="60"
            data-field="SF_MIKTAR"
            caption="Miktar"
            alignment="right"
            format="#,##0.###"
            data-type="number"
            :allow-editing="false"
          ></DxColumn>
          <DxColumn
            :width="40"
            data-field="SF_SF_UNIT"
            caption="Birim"
            :allow-editing="false"
            :visible="false"
          />

          <DxColumn
            :width="500"
            data-field="FOACIKLAMA"
            caption="Özellikleri"
            :allow-editing="false"
            :visible="true"
          ></DxColumn>

          <DxColumn :width="190" data-field="NOTES" caption="Ek Notlar" :allow-editing="false" />

          <DxColumn
            :width="90"
            data-field="OR_FIYAT"
            format="#,##0.00"
            alignment="right"
            data-type="number"
            caption="Birim Fiyat"
            :visible="false"
          />
          <DxColumn
            :width="80"
            data-field="OR_TUTAR"
            format="#,##0.00"
            alignment="right"
            data-type="number"
            caption="Tutar"
            :allow-editing="false"
            :calculate-cell-value="orTutarHesapla"
            :visible="false"
          />

          <DxColumn
            :width="80"
            data-field="KUR"
            format="#,##0.00"
            alignment="right"
            data-type="number"
            caption="Kur"
            :visible="false"
          />

          <DxColumn :width="90" data-field="PRICEUNIT" caption="Para Birimi" :visible="false">
            <DxLookup :data-source="parabirimleri" display-expr="KOD" value-expr="KOD" />
          </DxColumn>

          <DxColumn
            :width="90"
            data-field="TL_TUTAR"
            format="#,##0.00"
            alignment="right"
            data-type="number"
            caption="TL Tutar"
            :allow-editing="false"
            :calculate-cell-value="tlTutarHesapla"
            :visible="false"
          />
          <DxColumn
            :width="80"
            data-field="OR_TISKONTO_1"
            format="#,##0.00"
            alignment="right"
            data-type="number"
            caption="İskonto"
            :visible="false"
          />
          <DxColumn
            :width="90"
            data-field="OR_ISKONTOLU_TUTAR"
            format="#,##0.00"
            alignment="right"
            data-type="number"
            caption="Net Tutar"
            :allow-editing="false"
            :visible="false"
            :calculate-cell-value="iskontoluTutarHesapla"
          />
          <DxColumn
            :width="110"
            data-field="RTESTARIH"
            data-type="date"
            caption="Teslim Tarihi"
            :visible="false"
          />

          <DxColumn
            :width="120"
            data-field="SEVK_MIKTAR"
            caption="Sevk Miktar"
            alignment="right"
            format="#,##0.###"
            data-type="number"
            :allow-editing="false"
            :visible="false"
          ></DxColumn>

          <DxColumn
            :width="120"
            data-field="BAKIYE_MIKTAR"
            caption="Bakiye Miktar"
            alignment="right"
            format="#,##0.###"
            data-type="number"
            :allow-editing="false"
            :calculate-cell-value="bakiyeHesapla"
            :visible="false"
          ></DxColumn>

          <DxColumn :width="170" :fixed="true" fixedPosition="right" cellTemplate="template1"></DxColumn>

          <template #template1="{ data }">
            <div class="vx-row">
              <div class="vx-col w-full">
                <div class="vx-row">
                  <div class="vx-col w-full lg:w-3/12" style="float: right">
                    <vs-button
                      :style="`padding: 0.15rem 2rem !important;margin-bottom:5px;padding-left: 0px !important;background-color: primary !important;width: 40px;display: ${renkGor}`"
                      @click="renkSec(data)"
                    >
                      <vx-tooltip text="Renk Seçimi" style="text-align: center; margin: auto">
                        <vs-avatar style="height: 100%" icon-pack="feather" icon="icon-aperture" />
                      </vx-tooltip>
                    </vs-button>
                  </div>
                  <div class="vx-col w-full lg:w-3/12" style="float: right">
                    <vs-button
                      color="red"
                      :style="`padding: 0.15rem 2rem !important;margin-bottom:5px;padding-left: 0px !important;width: 40px;display: ${kaliteGor}`"
                      @click="kaliteOnay(data)"
                    >
                      <vx-tooltip text="Kalite Onay" style="text-align: center; margin: auto">
                        <vs-avatar style="height: 100%" icon-pack="feather" icon="icon-check" />
                      </vx-tooltip>
                    </vs-button>
                  </div>
                  <div class="vx-col w-full lg:w-6/12" style="float: right"></div>
                </div>
                <div class="vx-row">
                  <div class="vx-col w-full lg:w-3/12">
                    <vs-button
                      style="padding: 0.15rem 1.5rem !important;padding-left: 0px !important;background-color: orange !important;width: 40px;"
                      @click="montajOnay(data)"
                    >
                      <vx-tooltip text="Montaj Bildirim" style="text-align: center; margin: auto">
                        <vs-avatar style="height: 100%" icon-pack="feather" icon="icon-edit" />
                      </vx-tooltip>
                    </vs-button>
                  </div>
                  <div class="vx-col w-full lg:w-3/12">
                    <vs-button
                      style="padding: 0.15rem 1.5rem !important;padding-left: 0px !important;background-color: #6c7b8b !important;width: 40px;"
                      @click="degerSecim(data)"
                    >
                      <vx-tooltip text="Özellik Seçim" style="text-align: center; margin: auto">
                        <vs-avatar
                          style="height: 100%"
                          icon-pack="feather"
                          icon="icon-more-horizontal"
                        />
                      </vx-tooltip>
                    </vs-button>
                  </div>
                  <div class="vx-col w-full lg:w-3/12">
                    <vs-button
                      style="padding: 0.15rem 1.5rem !important;padding-left: 0px !important;background-color: #006400 !important;width: 40px;"
                      @click="degerSecim3(data)"
                    >
                      <vx-tooltip text="Üretim Aşamaları" style="text-align: center; margin: auto">
                        <vs-avatar
                          style="height: 100%"
                          icon-pack="feather"
                          icon="icon-check-square"
                        />
                      </vx-tooltip>
                    </vs-button>
                  </div>
                  <div class="vx-col w-full lg:w-3/12" style="float: right"></div>
                </div>
              </div>
            </div>
          </template>

          <DxSummary>
            <DxTotalItem
              column="OR_TUTAR"
              value-format="#,##0.00"
              summary-type="sum"
              display-format="{0}"
              alignment="right"
            />
            <DxTotalItem
              column="TL_TUTAR"
              value-format="#,##0.00"
              summary-type="sum"
              display-format="{0}"
              alignment="right"
            />
          </DxSummary>
        </DxDataGrid>
      </div>
    </div>

    <div class="vx-row sm:w-12/12 w-full" style="margin: 0px !important">
      <div class="vx-col sm:w-6/12 w-full" style="margin-left: 0px; padding: 0px !important">
        <div class="vx-col w-full">
          <span>Sevkiyat Adresi</span>
        </div>
        <div class="w-full">
          <vs-input
            disabled
            placeholder="Sevk Adresi"
            class="w-full"
            style="width: 100% !important; padding-bottom: 5px"
            v-model="TEKL40E.SHIPTO_UNVAN_2"
          />
          <vs-input
            disabled
            placeholder="Sevk Adresi"
            class="w-full"
            style="width: 100% !important; padding-bottom: 5px"
            v-model="TEKL40E.SEVKADRESI_1"
          />
          <vs-input
            disabled
            placeholder="Sevk Adresi"
            class="w-full"
            style="width: 100% !important; padding-bottom: 5px"
            v-model="TEKL40E.SEVKADRESI_2"
          />
          <vs-input
            disabled
            placeholder="Sevk Adresi"
            class="w-full"
            style="width: 100% !important"
            v-model="TEKL40E.SEVKADRESI_3"
          />
        </div>
      </div>
      <div class="vx-col sm:w-6/12 w-full" style="margin-left: 0px !important">
        <div class="vx-col w-full">
          <span>Sipariş Notları</span>
        </div>
        <div class="w-full">
          <vs-input
            disabled
            placeholder="Sipariş Notları"
            class="w-full"
            style="width: 100% !important; padding-bottom: 5px"
            v-model="TEKL40E.NOT1"
          ></vs-input>
          <vs-input
            disabled
            placeholder="Sipariş Notları"
            class="w-full"
            style="width: 100% !important; padding-bottom: 5px"
            v-model="TEKL40E.NOT2"
          ></vs-input>
          <vs-input
            disabled
            placeholder="Sipariş Notları"
            class="w-full"
            style="width: 100% !important; padding-bottom: 5px"
            v-model="TEKL40E.NOT3"
          ></vs-input>
          <vs-input
            disabled
            placeholder="Sipariş Notları"
            class="w-full"
            style="width: 100% !important"
            v-model="TEKL40E.NOT4"
          ></vs-input>
        </div>
      </div>
      <div class="vx-col sm:w-2/12 w-full" style="margin-left: 0px"></div>
      <div class="vx-col sm:w-2/12 w-full"></div>
    </div>

    <grup-popup
      class="holamundo"
      :title="aktifPopupBaslik"
      :tabloAdi="aktifPopupTablo"
      :kosul="aktifPopupEvrakNo"
      :veriler="aktifPopupVeriler"
      :active.sync="aktifPopupAc"
      @veridegisimiemit="veridegisimi"
    />
    <vs-popup class="holamundo" title="Dolap Seçim Ekranı" :active.sync="popupAdd">
      <div class="vx-col w-full">
        <div class="vx-col w-full">
          <div class="vx-row full">
            <div class="vx-col lg:w-5/12">
              <h4>Ürün Seçiniz</h4>
            </div>
            <div class="vx-col lg:w-7/12">
              <vs-button
                color="success"
                style="margin-bottom: 10px"
                icon-pack="feather"
                class="lg:w-full"
                @click="popupUrunGoster"
              >Ekle</vs-button>
            </div>
          </div>
        </div>
        <v-select
          label="AD"
          :filterable="false"
          :options="urunler"
          v-model="secilenUrun"
          :getOptionLabel="(urunler) => urunler.AD"
          @search="urunonSearch"
        >
          <template slot="no-options">Ürün ara..</template>
          <template slot="option" slot-scope="option">
            <div class="d-center">{{ option["AD"] }} - {{ option["KOD"] }}</div>
          </template>
          <template slot="selected-option" slot-scope="option">
            <div class="selected d-center">{{ option["AD"] }} - {{ option["KOD"] }}</div>
          </template>
        </v-select>
      </div>
      <div class="wx-row" style="height: 300px"></div>
    </vs-popup>
    <vs-popup
      class="holamundo"
      title="Montaj Bildirim Ekranı"
      :active.sync="popupMontaj"
      style="z-index: 9 !important"
    >
      <div class="vx-row" style="margin: auto">
        <div class="vx-col" style="width: 100%; margin: 0px; margin-top: 10px">
          <vs-button class="w-full" color="success" type="border" @click="montajKaydet()">KAYDET</vs-button>
        </div>
        <div class="vx-col" style="width: 100%; margin: 0px !important">
          <div class="vx-row options w-full" style="width: 100%; margin-top: 10px">
            <DxDataGrid
              :data-source="dataSourceMontaj"
              width="100%"
              height="650px"
              :word-wrap-enabled="false"
              :show-borders="true"
              :show-row-lines="true"
              :row-alternation-enabled="false"
              :allow-column-reordering="true"
              :allow-column-resizing="true"
              :column-auto-width="true"
              :remote-operations="false"
              column-resizing-mode="widget"
              :column-min-width="50"
              :columns="columnsDetay2"
              @selection-changed="onSelectionChanged"
              :selected-row-keys="selectedRowKeys"
              key-expr="ID"
            >
              <DxSelection select-all-mode="none" show-check-boxes-mode="always" mode="multiple" />
              <DxPaging :enabled="false" />
              <DxScrolling column-rendering-mode="virtual" />
              <DxPager :show-page-size-selector="true" :show-info="true" />
              <DxColumnFixing :enabled="false" />
              <DxStateStoring :enabled="false" type="custom" storage-key="storage" />
              <DxColumnChooser :enabled="false" />
              <DxGroupPanel :visible="true" :allow-column-dragging="true" />
              <DxHeaderFilter :visible="false" />
              <DxFilterRow :visible="false" />
              <DxFilterPanel :visible="false" style="z-index: 10 !important" />
              <DxGrouping :auto-expand-all="true" />
              <DxExport :enabled="false" />
            </DxDataGrid>
          </div>
        </div>
      </div>
    </vs-popup>
    <vs-popup
      class="holamundo"
      title="Renk Seçim Ekranı"
      :active.sync="popupRenk"
      style="z-index: 9 !important"
    >
      <div class="vx-row" style="margin: auto">
        <div class="vx-col" style="width: 100%; margin: 0px; margin-top: 10px">
          <vs-button class="w-full" color="success" type="border" @click="renkKaydet()">KAYDET</vs-button>
        </div>
        <div class="vx-row" style="margin: auto">
          <div class="vx-col" style="width: 100%; margin: 0px; margin-top: 10px">
            <vs-button class="w-full" color="warning" @click="renkVer()">Renkleri Eşitle</vs-button>
          </div>
        </div>
        <div class="vx-col" style="width: 100%; margin: 0px !important">
          <div class="vx-row options w-full" style="width: 100%; margin-top: 10px">
            <DxDataGrid
              :data-source="dataSourceRenk"
              width="100%"
              height="650px"
              :word-wrap-enabled="false"
              :show-borders="true"
              :show-row-lines="true"
              :row-alternation-enabled="false"
              :allow-column-reordering="true"
              :allow-column-resizing="true"
              :column-auto-width="true"
              :remote-operations="false"
              column-resizing-mode="widget"
              :column-min-width="50"
              key-expr="ID"
            >
              <DxPaging :enabled="false" />
              <DxScrolling column-rendering-mode="virtual" />
              <DxPager :show-page-size-selector="true" :show-info="true" />
              <DxColumnFixing :enabled="false" />
              <DxStateStoring :enabled="false" type="custom" storage-key="storage" />
              <DxEditing
                :allow-updating="true"
                :allow-adding="false"
                :allow-deleting="false"
                :use-icons="true"
                mode="cell"
              />
              <DxColumnChooser :enabled="false" />
              <DxGroupPanel :visible="true" :allow-column-dragging="true" />
              <DxHeaderFilter :visible="false" />
              <DxFilterRow :visible="false" />
              <DxFilterPanel :visible="false" style="z-index: 10 !important" />
              <DxGrouping :auto-expand-all="true" />
              <DxExport :enabled="false" />
              <DxColumn data-field="ID" :visible="false"></DxColumn>
              <DxColumn data-field="AD" caption="Stok Adı" :allow-editing="false"></DxColumn>
              <DxColumn data-field="KOD" caption="Stok Kodu" :allow-editing="false" :visible="true"></DxColumn>

              <DxColumn data-field="RENK" caption="Renk Seçimi" :allow-editing="true">
                <DxLookup :data-source="renkler" display-expr="AD" value-expr="KOD" />
              </DxColumn>
            </DxDataGrid>
          </div>
        </div>
      </div>
    </vs-popup>

    <vs-popup
      class="holamundo"
      title="Özellik Seçim Ekranı"
      :active.sync="popupAdd1"
      style="z-index: 9 !important"
    >
      <div class="vx-row" style="margin: auto">
        <div class="vx-col" style="width: 100%; margin: 0px; margin-top: 10px">
          <vs-button
            class="w-full"
            color="success"
            type="border"
            @click="secenekleriKaydet()"
          >KAYDET</vs-button>
        </div>
        <div class="vx-col" style="width: 100%; margin: 0px !important">
          <div class="vx-row options w-full" style="width: 100%; margin-top: 10px">
            <DxDataGrid
              :data-source="dataSourceDetay1"
              width="100%"
              height="650px"
              id="grid1Container"
              ref="Detay1Gridi"
              :word-wrap-enabled="false"
              :show-borders="true"
              :show-row-lines="true"
              :row-alternation-enabled="false"
              :allow-column-reordering="true"
              :allow-column-resizing="true"
              :column-auto-width="true"
              :remote-operations="false"
              column-resizing-mode="widget"
              :column-min-width="50"
              :columns="columnsDetay1"
              @selection-changed="onSelectionChanged"
              :selected-row-keys="selectedRowKeys"
              key-expr="ID"
            >
              <DxSelection select-all-mode="none" show-check-boxes-mode="always" mode="multiple" />
              <DxPaging :enabled="false" />
              <DxScrolling column-rendering-mode="virtual" />
              <DxPager :show-page-size-selector="true" :show-info="true" />
              <DxColumnFixing :enabled="false" />
              <DxStateStoring :enabled="false" type="custom" storage-key="storage" />
              <DxColumnChooser :enabled="false" />
              <DxGroupPanel :visible="true" :allow-column-dragging="true" />
              <DxHeaderFilter :visible="false" />
              <DxFilterRow :visible="false" />
              <DxFilterPanel :visible="false" style="z-index: 10 !important" />
              <DxGrouping :auto-expand-all="true" />
              <DxExport :enabled="false" />
            </DxDataGrid>
          </div>
        </div>
      </div>
    </vs-popup>

    <vs-popup
      class="holamundo"
      title="Üretim Aşamaları"
      :active.sync="popupAdd3"
      style="z-index: 9 !important"
    >
      <div class="vx-row" style="margin: auto">
        <div class="vx-col" style="width: 100%; margin: 0px; margin-top: 10px">
          <vs-button
            class="w-full"
            color="success"
            type="border"
            @click="secenekleriKaydet3()"
          >KAYDET</vs-button>
        </div>
        <div class="vx-col" style="width: 100%; margin: 0px !important">
          <div class="vx-row options w-full" style="width: 100%; margin-top: 10px">
            <DxDataGrid
              :data-source="dataSourceDetay3"
              width="100%"
              height="650px"
              id="grid3Container"
              ref="Detay3Gridi"
              :word-wrap-enabled="false"
              :show-borders="true"
              :show-row-lines="true"
              :row-alternation-enabled="false"
              :allow-column-reordering="true"
              :allow-column-resizing="true"
              :column-auto-width="true"
              :remote-operations="false"
              column-resizing-mode="widget"
              :column-min-width="50"
              :columns="columnsDetay3"
              @selection-changed="onSelectionChanged"
              :selected-row-keys="selectedRowKeys"
              key-expr="ID"
            >
              <DxSelection select-all-mode="none" show-check-boxes-mode="always" mode="multiple" />
              <DxPaging :enabled="false" />
              <DxScrolling column-rendering-mode="virtual" />
              <DxPager :show-page-size-selector="true" :show-info="true" />
              <DxColumnFixing :enabled="false" />
              <DxStateStoring :enabled="false" type="custom" storage-key="storage" />
              <DxColumnChooser :enabled="false" />
              <DxGroupPanel :visible="true" :allow-column-dragging="true" />
              <DxHeaderFilter :visible="false" />
              <DxFilterRow :visible="false" />
              <DxFilterPanel :visible="false" style="z-index: 10 !important" />
              <DxGrouping :auto-expand-all="true" />
              <DxExport :enabled="false" />
            </DxDataGrid>
          </div>
        </div>
      </div>
    </vs-popup>
    <vs-popup fullscreen title="Sipariş Seç" :active.sync="siparisSecPopup">
      <div class="vx-row w-full" style="width: 100%; margin: 0px">
        <DxDataGrid
          id="gridContainer"
          :data-source="tumSiparislerGelen"
          :show-borders="true"
          :remote-operations="false"
          :column-min-width="100"
          :selected-row-keys="selectedItemKeys"
          :show-row-lines="true"
          :word-wrap-enabled="true"
        >
          <DxEditing :allow-adding="false" mode="cell" :use-icons="true" />

          <DxPager :show-page-size-selector="true" allowed-page-sizes="20" :show-info="true" />
          <DxHeaderFilter :visible="true" />
          <DxFilterRow :visible="true" />
          <DxFilterPanel :visible="true" />
          <DxColumn data-field="ID" caption="ID" :visible="false" />

          <DxColumn
            data-field="EVRAKNO"
            caption="Evrak Numarası"
            :allow-editing="false"
            :visible="true"
          />
          <DxColumn
            data-field="MUSTERIKODU"
            caption="Müşteri Kodu"
            :allow-editing="false"
            :visible="true"
          />
          <DxColumn
            data-field="MUSTERIKODU_AD"
            caption="Müşteri Adı"
            :allow-editing="false"
            :visible="true"
          />
          <DxColumn
            data-field="TARIH"
            caption="Tarih"
            data-type="date"
            format="dd/MM/yyyy"
            :allow-editing="false"
            :visible="true"
          />
          <DxColumn :width="60" :fixed="true" fixedPosition="right" cellTemplate="template"></DxColumn>

          <template #template="{ data }">
            <div class="row">
              <vs-button
                style="
                  padding: 0.15rem 2rem !important;
                  padding-left: 0px !important;
                  width: 40px;
                "
                color="success"
                @click="siparisAc(data)"
              >
                <vx-tooltip text="Sipariş Aç" style="text-align: center; margin: auto">
                  <vs-avatar style="height: 100%" icon-pack="feather" icon="icon-check" />
                </vx-tooltip>
              </vs-button>
            </div>
          </template>
        </DxDataGrid>
      </div>
    </vs-popup>

    <vs-popup
      fullscreen
      class="holamundo"
      title="ALASKA FİNAL KALİTE KONTOL FORMU"
      :active.sync="popupKalite"
      style="z-index: 9 !important"
    >
      <div class="vx-row">
        <div class="vx-col w-full">
          <div class="vx-row">
            <div class="vx-col w-full lg:w-4/12">
              <vs-input disabled class="w-full" label="Dolap Adı" v-model="dolapName" />
            </div>
            <div class="vx-col w-full lg:w-2/12">
              <vs-input disabled class="w-full" label="Miktar" v-model="dolapMiktar" />
            </div>
            <div class="vx-col w-full lg:w-4/12"></div>
            <div class="vx-col w-full lg:w-2/12">
              <vs-button
                color="success"
                icon="icon-save"
                icon-pack="feather"
                class="lg:w-full"
                @click="kaliteKaydet()"
              >Kaydet</vs-button>
            </div>
          </div>
          <div class="vx-row" style="margin-top:10px">
            <div class="vx-col w-full">
              <DxDataGrid
                :data-source="kaliteDataSource"
                height="650px"
                :word-wrap-enabled="true"
                :show-borders="true"
                :show-row-lines="true"
                :row-alternation-enabled="true"
                :allow-column-reordering="true"
                :allow-column-resizing="true"
                :column-auto-width="true"
                :remote-operations="false"
                column-resizing-mode="widget"
                :column-min-width="50"
                key-expr="ID"
              >
                <DxColumnFixing :enabled="true" />
                <DxColumnChooser :enabled="true" />
                <DxGroupPanel :visible="false" />
                <DxHeaderFilter :visible="true" />
                <DxFilterRow :visible="true" />
                <DxFilterPanel :visible="true" />
                <DxGrouping :auto-expand-all="false" />
                <DxExport :enabled="true" :allow-export-selected-data="true" />
                <DxEditing
                  :allow-updating="true"
                  :allow-adding="false"
                  :allow-deleting="false"
                  mode="cell"
                />

                <DxColumn
                  data-field="OPTIONKOD"
                  caption="Özellikler"
                  :allow-editing="false"
                  sort-order="desc"
                />
                <DxColumn
                  data-field="OPTIONAD"
                  caption="Kontrol Edilecek Parçalar"
                  :allow-editing="false"
                />

                <DxColumn
                  :width="140"
                  data-field="ONAY"
                  caption="Uygun/Uygun Değil"
                  :allow-editing="false"
                  cellTemplate="onayTemp"
                />
                <template #onayTemp="{ data }">
                  <div class="vx-row">
                    <div class="vx-col w-full">
                      <vs-checkbox v-model="data.key.ONAY"></vs-checkbox>
                    </div>
                  </div>
                </template>

                <DxColumn
                  :width="140"
                  data-field="MIKTAR"
                  caption="Uygun Olmayan Mik."
                  :allow-editing="true"
                />
                <DxColumn
                  :width="600"
                  data-field="ACIKLAMA"
                  caption="Uygunsuzluk Nedeni"
                  :allow-editing="true"
                />
              </DxDataGrid>
            </div>
          </div>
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
  DxItem
} from "devextreme-vue/data-grid";
import { FormWizard, TabContent } from "vue-form-wizard";
import "vue-form-wizard/dist/vue-form-wizard.min.css";
import { DxPopup } from "devextreme-vue/popup";
import { DxScrollView } from "devextreme-vue/scroll-view";
import { exportDataGrid } from "devextreme/excel_exporter";
import ExcelJS from "exceljs";
import saveAs from "file-saver";
import DxButton from "devextreme-vue/button";
import { DxCheckBox } from "devextreme-vue/check-box";
import * as lang from "vuejs-datepicker/src/locale";
import "flatpickr/dist/flatpickr.css";
import DxDateBox from "devextreme-vue/date-box";
import DatePicker from "vue2-datepicker";
import "vue2-datepicker/index.css";
import DateBox from "devextreme/ui/date_box";
import notify from "devextreme/ui/notify";
import moment from "moment";
import GrupPopup from "../grupPopup.vue";
import DxList from "devextreme-vue/list";
import DataSource from "devextreme/data/data_source";
import ArrayStore from "devextreme/data/array_store";
import Field from "./customSelect/Field";
import Item from "./customSelect/Item";

import DxSelectBox from "devextreme-vue/select-box";
import DxTextArea from "devextreme-vue/text-area";
import DxTextBox from "devextreme-vue/text-box";
import { DxDropDownOptions } from "devextreme-vue/lookup";

var emitter = require("tiny-emitter/instance");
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

export default {
  props: ["url", "comp"],
  components: {
    DxList,
    DxCheckBox,
    DxPopup,
    GrupPopup,
    DxScrollView,
    DxDropDownOptions,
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
    DatePicker,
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
      dolapName: "",
      dolapMiktar: 0,
      dataSource: new DataSource({
        store: new ArrayStore({
          data: null,
          key: "ID"
        })
      }),
      dataSourceDetay1: new DataSource({
        store: new ArrayStore({
          data: null,
          key: "ID"
        })
      }),
      dataSourceMontaj: new DataSource({
        store: new ArrayStore({
          data: null,
          key: "ID"
        })
      }),
      dataSourceRenk: new DataSource({
        store: new ArrayStore({
          data: null,
          key: "ID"
        })
      }),
      dataSourceDetay2: new DataSource({
        store: new ArrayStore({
          data: null,
          key: "ID"
        })
      }),
      dataSourceDetay3: new DataSource({
        store: new ArrayStore({
          data: null,
          key: "ID"
        })
      }),
      kaliteDataSource: new DataSource({
        store: new ArrayStore({
          data: null,
          key: "ID"
        })
      }),
      checkBoxesMode: "always",
      popupKalite: false,
      columnsDetay1: [
        {
          visibleIndex: 0,
          caption: "ID",
          dataField: "ID",
          dataType: "string",
          visible: false
        },
        {
          visibleIndex: 1,
          caption: "Modül",
          dataField: "MODUL",
          dataType: "string",
          visible: false,
          width: "160px"
        },
        {
          visibleIndex: 2,
          caption: "Alan",
          dataField: "ALAN",
          dataType: "string",
          visible: false,
          width: "120px"
        },
        {
          visibleIndex: 2,
          caption: "Grup",
          dataField: "GRUP",
          dataType: "string",
          visible: true,
          width: "120px"
        },
        //groupIndex: 0,
        {
          visibleIndex: 2,
          caption: "Açıklama",
          dataField: "ACIKLAMA",
          dataType: "string",
          visible: true,
          width: "560px"
        },
        {
          visibleIndex: 2,
          caption: "Değer",
          dataField: "DEGER",
          dataType: "string",
          visible: false,
          width: "100px"
        }
      ],
      columnsDetay2: [
        {
          visibleIndex: 0,
          caption: "ID",
          dataField: "ID",
          dataType: "string",
          visible: false
        },
        {
          visibleIndex: 2,
          caption: "Stok kodu",
          dataField: "KOD",
          dataType: "string",
          visible: true,
          width: "120px"
        },
        {
          visibleIndex: 2,
          caption: "Stok Adı",
          dataField: "AD",
          dataType: "string",
          visible: true,
          width: "560px"
        },
        {
          visibleIndex: 2,
          caption: "Değer",
          dataField: "DEGER",
          dataType: "string",
          visible: false,
          width: "100px"
        }
      ],
      columnsDetay3: [
        {
          visibleIndex: 0,
          caption: "ID",
          dataField: "ID",
          dataType: "string",
          visible: false
        },
        {
          visibleIndex: 1,
          caption: "Modül",
          dataField: "MODUL",
          dataType: "string",
          visible: false,
          width: "160px"
        },
        {
          visibleIndex: 2,
          caption: "Alan",
          dataField: "ALAN",
          dataType: "string",
          visible: false,
          width: "120px"
        },
        {
          visibleIndex: 2,
          caption: "Açıklama",
          dataField: "ACIKLAMA",
          dataType: "string",
          visible: true,
          width: "560px"
        },
        {
          visibleIndex: 2,
          caption: "Değer",
          dataField: "DEGER",
          dataType: "string",
          visible: false,
          width: "100px"
        }
      ],

      sevkcounterDanger: 50,
      notcounterDanger: 70,
      kriterDateFormat: { year: "4-digit", month: "narrow", day: "2-digit" },
      bugun: {
        year: new Date().getFullYear(),
        month: new Date().getMonth(),
        day: new Date().getDay()
      },
      TEKL40E: {
        EVRAKNO: "",
        SIPLEILGILINOTLAR_1: "",
        SIPLEILGILINOTLAR_2: "",
        SIPLEILGILINOTLAR_3: "",
        SIPLEILGILINOTLAR_4: "",
        SIPIALAN: {},
        SIPIVEREN: "",
        GK_1: {},
        TARIH: null,
        REFTARIH1: null,
        SHIPTO_UNVAN_1: "",
        SHIPTO_UNVAN_2: "",
        SEVKADRESI_1: "",
        SEVKADRESI_2: "",
        SEVKADRESI_3: "",
        NOT1: "",
        NOT2: "",
        NOT3: "",
        NOT4: "",
        RNOT1: "",
        RNOT2: ""
      },
      gk_1_leri: null,
      TEKL40T: [
        {
          ACIKKAPALI: "",
          SRNUM: 0,
          ID: "",
          KOD: "",
          AD: "",
          SF_MIKTAR: 0,
          SF_SF_UNIT: "",
          OR_FIYAT: 0,
          KUR: 0,
          PRICEUNIT: "",
          OR_TISKONTO_1: 0,
          SEVK_MIKTAR: 0,
          BAKIYE: 0,
          SGK_1: "",
          SGK_2: "",
          SGK_3: "",
          REFTEXT01: "",
          REFTEXT02: "",
          NOTES: ""
        }
      ],
      tumSiparislerGelen: new DataSource({
        store: new ArrayStore({
          data: null,
          key: "ID"
        })
      }),
      popupAdd: false,
      popupAdd1: false,
      popupAdd2: false,
      popupAdd3: false,
      popupMontaj: false,
      popupacilandata: null,
      popupacilandata2: null,
      popupmontajdata: null,
      popuprenkdata: null,
      parabirimleri: null,
      sgk1leri: null,
      sgk2leri: null,
      sgk3leri: null,
      kriterler1: {},
      oncekievrakno: "",
      musteriler: [],
      urunler: [],
      sipialanlar: [],
      selected: "",
      kriterler: {
        barkod: "",
        kodAdSource: {}
      },
      options: [],
      languages: lang,
      secilenMusteri: null,
      secilenUrun: null,
      secilenSipiAlan: null,
      selectedItemKeys: [],
      selectedRowKeys: [],
      deleteRecords: () => {
        this.selectedItemKeys.forEach(key => {
          this.dataSource.store().remove(key);
        });
        this.selectedItemKeys = [];
        this.dataSource.reload();
      },
      aktifPopupBaslik: "",
      aktifPopupTablo: "",
      aktifPopupEvrakNo: "",
      aktifPopupVeriler: [],
      secilililer: [],
      secilililerRenk: [],
      aktifPopupAc: false,
      siparisSecPopup: false,
      renkYetki: true,
      popupRenk: false,
      renkler: null,
      renkGor: "block",
      kaliteGor: "block",
      kaliteSatir: ""
    };
  },

  methods: {
    async onayla(data) {
      this.$vs.loading();
      data.REFNUM03 = 1;
      this.kriterler1 = {
        metin1: data.REFNUM03.toString(),
        metin2: data.EVRAKNO,
        metin3: data.TRNUM,
        queryKey: "Stok40tUretimSiparisFormuSatirDurumGuncelle"
      };
      await this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then(response => {
          if (response.status == 200) {
            var satirlar = JSON.parse(response.data.data.dataJson);

            notify("Güncelleme Başarılı !", "success", 2000);
            this.$vs.loading.close();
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
    async reddet(data) {
      this.$vs.loading();
      data.REFNUM03 = 0;
      this.kriterler1 = {
        metin1: data.REFNUM03.toString(),
        metin2: data.EVRAKNO,
        metin3: data.TRNUM,
        queryKey: "Stok40tUretimSiparisFormuSatirDurumGuncelle"
      };
      await this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then(response => {
          if (response.status == 200) {
            var satirlar = JSON.parse(response.data.data.dataJson);

            notify("Güncelleme Başarılı !", "success", 2000);
            this.$vs.loading.close();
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
    async kaliteMail(emailData) {
      const reqItem = {
        To: "enes@alaskasogutma.com",
        IsBcc: false,
        Bcc: "",
        Tos: [], //mail adresleri
        Subject: emailData.evrakNo + " 'lu parçada uygunsuzluk",
        Body:
          "Urun Kodu : " +
          this.kaliteSatir.KOD +
          " Özellik Adı : " +
          emailData.ozellikad +
          " Özellik Kodu: " +
          emailData.ozellikkod +
          " Uygunsuz Miktar: " +
          emailData.uygunsuzMik +
          " Açıklama: " +
          emailData.aciklama,
        From: "",
        Attrs: []
      };
      await this.$http
        .post("TopluEmail/MailSend", reqItem)
        .then(response => {
          this.$vs.loading.close();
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
    async kaliteKaydet() {
      var satirdata = this.kaliteDataSource.store()._array;
      var artNo = this.TEKL40E.EVRAKNO.trim() + this.kaliteSatir.ID.trim();
      satirdata.forEach(async or => {
        if (or.ONAY == true) {
          or.ONAY = 1;
        } else if (or.ONAY == false) {
          or.ONAY = 0;
        }
        if (or.MIKTAR == "") {
          or.MIKTAR = 0;
        }
        this.kriterler1 = {
          metin1: artNo,
          metin2: or.OPTIONKOD.trim(),
          metin3: or.ONAY.toString(),
          metin4: or.MIKTAR.toString(),
          metin5: or.ACIKLAMA,
          queryKey: "UretimSiparisFormuKaliteUpdate"
        };
        await this.$http
          .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
          .then(response => {
            this.$vs.loading.close();
            if (response.status == 200) {
              notify("Kayıt Başarılı !", "success", 1000);
              if (or.ONAY == 0) {
                var emailData = {
                  evrakNo: this.TEKL40E.EVRAKNO.trim(),
                  ozellikad: or.OPTIONAD,
                  ozellikkod: or.OPTIONKOD,
                  uygunsuzMik: or.MIKTAR,
                  aciklama: or.ACIKLAMA
                };
                this.kaliteMail(emailData);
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
      });
      this.popupKalite = false;
    },
    async kaliteOnay(data) {
      this.kaliteSatir = data.data;
      this.dolapMiktar = this.kaliteSatir.SF_MIKTAR;
      this.dolapName = this.kaliteSatir.AD;

      var artNo = this.TEKL40E.EVRAKNO.trim() + this.kaliteSatir.ID;
      this.kaliteDataSource = new DataSource({
        store: new ArrayStore({
          data: null
        })
      });
      this.kriterler1 = {
        metin1: this.kaliteSatir.FOKOD,
        metin2: artNo,
        queryKey: "FeatureSecenekleriniGetirGruplaKasikFullKalite"
      };
      await this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then(response => {
          this.$vs.loading.close();
          if (response.status == 200) {
            var satirlar = JSON.parse(response.data.data.dataJson);

            satirlar.forEach(or => {
              if (or.OPTIONKOD == "ICRENK") {
                or.OPTIONAD = this.kaliteSatir.REFTEXT01;
              }
              if (or.OPTIONKOD == "DISRENK") {
                or.OPTIONAD = this.kaliteSatir.REFTEXT02;
              }
              if (or.OPTIONKOD == "ACIKLAMA") {
                or.OPTIONAD = this.kaliteSatir.NOTES;
              }
              this.kaliteDataSource
                .store()
                .insert(or)
                .then(() => this.kaliteDataSource.reload());
            });
            this.popupKalite = true;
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
    //
    async renkVer() {
      var satirlar = this.dataSourceRenk.store()._array;

      if (satirlar[0].RENK != "0 ") {
        satirlar.forEach(async or => {
          or.RENK = satirlar[0].RENK;
        });
      }
    },
    async renkKaydet() {
      var artno = this.TEKL40E.EVRAKNO.trim() + this.popuprenkdata.data.ID;
      var satirdata = this.dataSourceRenk.store()._array;
      satirdata.forEach(async or => {
        this.kriterler1 = {
          metin1: artno,
          metin2: or.KOD,
          metin3: or.RENK,
          queryKey: "UretimSiparisBilgilendirmeFormuRenkUpdate"
        };
        var response = await this.$http.post(
          "v1/Dynamic/GetQueryReplaceData",
          this.kriterler1
        );
      });
      this.popupRenk = false;
      return;
    },
    async renkSec(data) {
      this.popupRenk = true;
      this.secilililerRenk = [];
      this.selectedRowKeys = [];
      await this.renkleriGetir();
      var users = JSON.parse(localStorage.getItem("UserData"));
      //console.log(data.data);
      this.popuprenkdata = data;
      this.$vs.loading();
      var artno = this.TEKL40E.EVRAKNO.trim() + data.data.ID;
      this.kriterler1 = {
        metin1: data.data.KOD.trim(),
        metin2: artno,
        metin3: data.data.FOKOD.trim(),
        queryKey: "UretimSiparisBilgilendirmeFormuUretilecekParcalar"
      };

      var response = await this.$http.post(
        "v1/Dynamic/GetQueryReplaceData",
        this.kriterler1
      );

      if (response !== null) {
        this.dataSourceRenk = new DataSource({
          store: new ArrayStore({
            data: JSON.parse(response.data.data.dataJson),
            key: "ID"
          })
        });
        this.secilililerRenk = this.dataSourceRenk
          .store()
          ._array.filter(s => s.DEGER === 1);
        this.secilililerRenk.forEach(s => {
          this.selectedRowKeys.push(s.ID);
        });
      } else {
        this.dataSourceRenk = new DataSource({
          store: new ArrayStore({
            data: null,
            key: "ID"
          })
        });
      }
      //console.log("Renkler: ", this.renkler);
      // renkler

      this.$vs.loading.close();
    },
    async renkleriGetir() {
      this.kriterler1 = {
        queryKey: "UretimSiparisFormuRenkler"
      };

      var renklerIstegiSonucu = await this.$http.post(
        "v1/Dynamic/GetQueryReplaceData",
        this.kriterler1
      );

      this.renkler = JSON.parse(renklerIstegiSonucu.data.data.dataJson);
    },
    async montajOnay(data) {
      this.popupMontaj = true;
      this.secilililer = [];
      this.selectedRowKeys = [];

      var users = JSON.parse(localStorage.getItem("UserData"));
      //console.log(data.data);
      this.popupmontajdata = data;
      this.$vs.loading();
      var artno = this.TEKL40E.EVRAKNO.trim() + data.data.ID;

      this.kriterler1 = {
        metin1: data.data.KOD,
        metin2: users.erpUserName,
        metin3: artno,
        metin4: data.data.FOKOD,
        queryKey: "UretimSiparisBilgilendirmeFormuMontaj"
      };

      var response = await this.$http.post(
        "v1/Dynamic/GetQueryReplaceData",
        this.kriterler1
      );

      if (response !== null) {
        this.dataSourceMontaj = new DataSource({
          store: new ArrayStore({
            data: JSON.parse(response.data.data.dataJson),
            key: "ID"
          })
        });
        this.secilililer = this.dataSourceMontaj
          .store()
          ._array.filter(s => s.DEGER === 1);
        this.secilililer.forEach(s => {
          this.selectedRowKeys.push(s.ID);
        });
      } else {
        this.dataSourceMontaj = new DataSource({
          store: new ArrayStore({
            data: null,
            key: "ID"
          })
        });
      }

      this.$vs.loading.close();
    },
    async montajKaydet() {
      //this.$vs.loading();

      var artno = this.TEKL40E.EVRAKNO.trim() + this.popupmontajdata.data.ID;

      var satirdata = this.dataSourceMontaj.store()._array;

      satirdata.forEach(async or => {
        this.kriterler1 = {
          metin1: artno,
          metin2: or.KOD,
          metin3:
            this.secilililer.filter(s => s.ID.trim() === or.ID.trim()).length >
            0
              ? "1"
              : "0",
          queryKey: "UretimSiparisBilgilendirmeFormuMontajUpdate"
        };
        // console.log(this.kriterler1);
        var response = await this.$http.post(
          "v1/Dynamic/GetQueryReplaceData",
          this.kriterler1
        );
        //console.log(response + "deg");
      });
      this.popupMontaj = false;
      return;
    },
    async siparisAc(data) {
      this.siparisSecPopup = false;

      var evrakno = data.data.EVRAKNO;
      if (data.data.EVRAKNO == "") {
        evrakno = data.data.EVRAKNO;
      }

      this.EvrakYukle(evrakno);

      // Sorgudan gelen datayı popup içinden seçip aldım.
    },
    async siparisSec() {
      this.siparisSecPopup = true;
      this.kriterler1 = {
        queryKey: "UretimSiparisGetirDoldur"
      };
      var response = await this.$http.post(
        "v1/Dynamic/GetQueryReplaceData",
        this.kriterler1
      );
      this.tumSiparislerGelen = JSON.parse(response.data.data.dataJson);

      // Sorgudan Data Geldi
    },
    onSelectionChanged({ selectedRowKeys, selectedRowsData }) {
      this.secilililer = selectedRowsData;
      this.selectedRowKeys = selectedRowKeys;
    },
    popupAc(popupBaslik, popupTablo, popupEvrakNo, popupVeriler) {
      this.aktifPopupBaslik = popupBaslik;
      this.aktifPopupTablo = popupTablo;
      this.aktifPopupEvrakNo = popupEvrakNo;
      this.aktifPopupVeriler = JSON.parse(JSON.stringify(popupVeriler));
      this.aktifPopupAc = true;
    },
    veridegisimi(tablonunAdi, kosulu, verileri, basariDurumu) {
      //grup popupdan sana gelen cevap
      if (basariDurumu == true) {
        if (kosulu == "ST4GK1") {
          this.gk_1_leri = verileri;
        } else if (kosulu == "XXXXXXX") {
          this.gk_1_leri = verileri;
        }
      } else {
      }
    },
    async secenekleriKaydet() {
      this.$vs.loading();

      var artno = this.TEKL40E.EVRAKNO.trim() + this.popupacilandata.data.ID;

      var satirdata = this.dataSourceDetay1.store()._array;
      const req = [];
      satirdata.forEach(or => {
        const reqItem = {
          ARTNO: artno,
          MODUL: or.MODUL,
          ALAN: or.ALAN,
          GRUP: or.GRUP,
          ACIKLAMA: or.ACIKLAMA,
          DEGER:
            this.secilililer.filter(s => s.ID.trim() === or.ID.trim()).length >
            0
              ? "E"
              : ""
        };
        req.push(reqItem);
      });

      var jsonmodel = {
        data: req
      };

      var jsonconvert = JSON.stringify(jsonmodel);

      var request = {
        FunctionName: "stok40tKtaKaydet",
        MacroName: "D7KSUP009",
        JsonParams: jsonconvert
      };

      this.$vs.loading();
      var response0 = await this.$http.post("Com/MacroRunnerWithAuth", request);

      if (response0.succeeded == false) {
        this.$vs.dialog({
          color: "danger",
          title: "Hata",
          text: response0.message,
          acceptText: "Kapat",
          accept: null
        });
        this.$vs.loading.close();

        return;
      }
      try {
        var response = JSON.parse(response0.data.data);
        this.$vs.loading.close();
        if (response == null) {
          this.$vs.dialog({
            color: "danger",
            title: "Hata",
            text: "Hata Oluştu.! Tekrar denermisiniz.!",
            acceptText: "Kapat",
            accept: null
          });
          return;
        }

        if (response.result == false) {
          this.$vs.dialog({
            color: "danger",
            title: "Hata",
            text: response.message,
            acceptText: "Kapat",
            accept: null
          });
        } else {
          this.popupAdd1 = false;
          this.popupAdd3 = false;
        }
      } catch {
        this.$vs.loading.close();

        this.$vs.dialog({
          color: "danger",
          title: "Hata",
          text: "bir sorun oluştu lütfen tekrar deneyin.!",
          acceptText: "Kapat",
          accept: null
        });
      }
    },
    async secenekleriKaydet3() {
      this.$vs.loading();

      var artno = this.TEKL40E.EVRAKNO.trim() + this.popupacilandata.data.ID;
      var satirdata = this.dataSourceDetay3.store()._array;
      const req = [];

      satirdata.forEach(or => {
        const reqItem = {
          ARTNO: artno,
          MODUL: or.MODUL.trim(),
          ALAN: or.ALAN,
          GRUP: "",
          ACIKLAMA: or.ACIKLAMA,
          DEGER:
            this.secilililer.filter(s => s.ID.trim() === or.ID.trim()).length >
            0
              ? "E"
              : ""
        };
        req.push(reqItem);
      });

      var jsonmodel = {
        data: req
      };

      var jsonconvert = JSON.stringify(jsonmodel);

      var request = {
        FunctionName: "stok40tKtaKaydet",
        MacroName: "D7KSUP009",
        JsonParams: jsonconvert
      };

      this.$vs.loading();
      var response0 = await this.$http.post("Com/MacroRunnerWithAuth", request);

      if (response0.succeeded == false) {
        this.$vs.dialog({
          color: "danger",
          title: "Hata",
          text: response0.message,
          acceptText: "Kapat",
          accept: null
        });
        this.$vs.loading.close();

        return;
      }
      try {
        var response = JSON.parse(response0.data.data);
        this.$vs.loading.close();
        if (response == null) {
          this.$vs.dialog({
            color: "danger",
            title: "Hata",
            text: "Hata Oluştu.! Tekrar denermisiniz.!",
            acceptText: "Kapat",
            accept: null
          });
          return;
        }

        if (response.result == false) {
          this.$vs.dialog({
            color: "danger",
            title: "Hata",
            text: response.message,
            acceptText: "Kapat",
            accept: null
          });
        } else {
          this.popupAdd3 = false;
        }
      } catch {
        this.$vs.loading.close();

        this.$vs.dialog({
          color: "danger",
          title: "Hata",
          text: "bir sorun oluştu lütfen tekrar deneyin.!",
          acceptText: "Kapat",
          accept: null
        });
      }
    },
    async optionSecimClick2(data) {
      this.$refs["Detay1Gridi"].instance.getDataSource()._items.forEach(or => {
        if (or.ID == this.popupacilandata2.data.ID) {
          or.OPTIONKOD = data.data.OPTIONKOD;
          or.OPTIONAD = data.data.OPTIONAD;
        }
      });

      this.$refs["Detay1Gridi"].instance.getDataSource().load();
      this.popupAdd2 = false;
    },
    async degerSecim(data) {
      this.secilililer = [];
      this.selectedRowKeys = [];

      this.popupAdd1 = true;

      var users = JSON.parse(localStorage.getItem("UserData"));

      this.popupacilandata = data;
      this.$vs.loading();

      this.kriterler1 = {
        metin1: this.TEKL40E.EVRAKNO.trim() + data.data.ID,
        metin2: users.erpUserName,
        queryKey: "UretimSiparisBilgilendirmeFormuSecimleri"
      };

      var response = await this.$http.post(
        "v1/Dynamic/GetQueryReplaceData",
        this.kriterler1
      );

      if (response !== null) {
        this.dataSourceDetay1 = new DataSource({
          store: new ArrayStore({
            data: JSON.parse(response.data.data.dataJson),
            key: "ID"
          })
        });
        this.secilililer = this.dataSourceDetay1
          .store()
          ._array.filter(s => s.DEGER.trim() === "E");
        this.secilililer.forEach(s => {
          this.selectedRowKeys.push(s.ID);
        });
      } else {
        this.dataSourceDetay1 = new DataSource({
          store: new ArrayStore({
            data: null,
            key: "ID"
          })
        });
      }

      this.$vs.loading.close();
    },
    async degerSecim3(data) {
      this.secilililer = [];
      this.selectedRowKeys = [];

      this.popupAdd3 = true;

      var users = JSON.parse(localStorage.getItem("UserData"));

      this.popupacilandata = data;
      this.$vs.loading();

      this.kriterler1 = {
        metin1: this.TEKL40E.EVRAKNO.trim() + data.data.ID,
        metin2: users.erpUserName,
        queryKey: "UretimSiparisBilgilendirmeFormuSecimleri3"
      };

      var response = await this.$http.post(
        "v1/Dynamic/GetQueryReplaceData",
        this.kriterler1
      );

      if (response !== null) {
        this.dataSourceDetay3 = new DataSource({
          store: new ArrayStore({
            data: JSON.parse(response.data.data.dataJson),
            key: "ID"
          })
        });
        this.secilililer = this.dataSourceDetay3
          .store()
          ._array.filter(s => s.DEGER.trim() === "E");
        this.secilililer.forEach(s => {
          this.selectedRowKeys.push(s.ID);
        });
      } else {
        this.dataSourceDetay3 = new DataSource({
          store: new ArrayStore({
            data: null,
            key: "ID"
          })
        });
      }

      this.$vs.loading.close();
    },

    async getgk_1_leri(x) {
      if (this.gk_1_leri == null) {
        this.kriterler1 = {
          metin1: "GECOUST",
          metin2: "ST4GK1",
          queryKey: "DinamikGrupDataGetir"
        };
        var response = await this.$http.post(
          "v1/Dynamic/GetQueryReplaceData",
          this.kriterler1
        );
        this.gk_1_leri = JSON.parse(response.data.data.dataJson);
      }
      if (x !== null) {
        this.TEKL40E.GK_1 = this.gk_1_leri.filter(s => s.KOD == x)[0].KOD;
      }
    },
    orTutarHesapla(row) {
      return row.SF_MIKTAR * row.OR_FIYAT;
    },
    tlTutarHesapla(row) {
      return row.SF_MIKTAR * row.OR_FIYAT * row.KUR;
    },
    iskontoluTutarHesapla(row) {
      return row.SF_MIKTAR * row.OR_FIYAT - row.OR_TISKONTO_1;
    },
    bakiyeHesapla(row) {
      return row.SF_MIKTAR - row.SEVK_MIKTAR;
    },
    async getParaBirimleri() {
      if (this.parabirimleri == null) {
        this.kriterler1 = {
          metin1: "GECOUST",
          metin2: "*PUNIT",
          queryKey: "DinamikGrupDataGetir"
        };
        var response = await this.$http.post(
          "v1/Dynamic/GetQueryReplaceData",
          this.kriterler1
        );

        if (response !== null) {
          this.parabirimleri = JSON.parse(response.data.data.dataJson);
        }
      }
    },
    async getSgk1leri() {
      if (this.sgk1leri == null) {
        this.kriterler1 = {
          metin1: "GECOUST",
          metin2: "TS40GK1",
          queryKey: "DinamikGrupDataGetir"
        };
        var response = await this.$http.post(
          "v1/Dynamic/GetQueryReplaceData",
          this.kriterler1
        );

        if (response !== null) {
          this.sgk1leri = JSON.parse(response.data.data.dataJson);
        }
      }
    },
    async getSgk2leri() {
      if (this.sgk2leri == null) {
        this.kriterler1 = {
          metin1: "GECOUST",
          metin2: "TS40GK2",
          queryKey: "DinamikGrupDataGetir"
        };
        var response = await this.$http.post(
          "v1/Dynamic/GetQueryReplaceData",
          this.kriterler1
        );

        if (response !== null) {
          this.sgk2leri = JSON.parse(response.data.data.dataJson);
        }
      }
    },
    async getSgk3leri() {
      if (this.sgk3leri == null) {
        this.kriterler1 = {
          metin1: "GECOUST",
          metin2: "TS40GK3",
          queryKey: "DinamikGrupDataGetir"
        };
        var response = await this.$http.post(
          "v1/Dynamic/GetQueryReplaceData",
          this.kriterler1
        );

        if (response !== null) {
          this.sgk3leri = JSON.parse(response.data.data.dataJson);
        }
      }
    },
    musterionSearch(search, loading) {
      if (search.length >= 4) {
        loading(true);
        this.musterisearch(loading, search, this);
      }
    },
    musterisearch(loading, search, vm) {
      this.kriterler1 = {
        metin1: search,
        queryKey: "CarikodAdSource"
      };
      this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then(res => {
          vm.musteriler = JSON.parse(res.data.data.dataJson);
          loading(false);
        });
    },
    urunonSearch(search, loading) {
      if (search.length >= 4) {
        loading(true);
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
    },
    sipialanonSearch(search, loading) {
      if (search.length >= 4) {
        loading(true);
        this.sipialansearch(loading, search, this);
      }
    },
    sipialansearch(loading, search, vm) {
      this.kriterler1 = {
        metin1: search,
        queryKey: "Pers00AdSourceTeklif"
      };
      this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then(res => {
          vm.sipialanlar = JSON.parse(res.data.data.dataJson);
          loading(false);
        });
    },
    async yeniSiparis() {
      if (this.secilenMusteri == null) {
        this.$vs.dialog({
          color: "danger",
          title: "Hata",
          text: "Önce Müşteri Seçiniz.!",
          acceptText: "Kapat",
          accept: null
        });

        return;
      }

      this.$vs.loading();

      var jsonmodel = {
        MODUL: "TEKL40",
        MUSTERIKODU: this.secilenMusteri.KOD,
        MUSTERIKODU_AD: this.secilenMusteri.AD
      };
      var jsonconvert = JSON.stringify(jsonmodel);

      var request15 = {
        FunctionName: "YeniEvrakOlustur2",
        MacroName: "D7KSUP009",
        JsonParams: jsonconvert
      };
      var response0 = await this.$http.post(
        "Com/MacroRunnerWithAuth",
        request15
      );

      if (response0.succeeded == false) {
        this.$vs.dialog({
          color: "danger",
          title: "Hata",
          text: response0.message,
          acceptText: "Kapat",
          accept: null
        });
        this.$vs.loading.close();

        return;
      }

      try {
        var responseM = JSON.parse(response0.data.data);
        this.$vs.loading.close();
        if (responseM.result == true) {
          this.EkranTemizle();
          this.EvrakYukle(responseM.data, "");
          // this.TEKL40E.EVRAKNO = responseM.data;
          // this.secilenMusteri = {
          //   KOD: jsonmodel.MUSTERIKODU,
          //   AD: jsonmodel.MUSTERIKODU_AD,
          // };
        } else {
          this.$vs.dialog({
            color: "danger",
            title: "Hata",
            text: responseM.message,
            acceptText: "Kapat",
            accept: null
          });
        }
      } catch {
        this.$vs.loading.close();

        this.$vs.dialog({
          color: "danger",
          title: "Hata",
          text: "bir sorun oluştu lütfen tekrar deneyin.!",
          acceptText: "Kapat",
          accept: null
        });
      }
    },
    async kaydet() {
      if (
        this.TEKL40E.SHIPTO_UNVAN_2.trim().length > 50 ||
        this.TEKL40E.SEVKADRESI_1.trim().length > 50 ||
        this.TEKL40E.SEVKADRESI_2.trim().length > 50 ||
        this.TEKL40E.SEVKADRESI_3.trim().length > 50
      ) {
        this.$vs.dialog({
          color: "danger",
          title: "Hata",
          text: "Sevk Adresi satır 50 karekteri geçmemeli.!",
          acceptText: "Kapat",
          accept: null
        });
        return;
      }

      if (
        this.TEKL40E.SIPLEILGILINOTLAR_1.trim().length > 70 ||
        this.TEKL40E.SIPLEILGILINOTLAR_2.trim().length > 70 ||
        this.TEKL40E.SIPLEILGILINOTLAR_3.trim().length > 70 ||
        this.TEKL40E.SIPLEILGILINOTLAR_4.trim().length > 70
      ) {
        this.$vs.dialog({
          color: "danger",
          title: "Hata",
          text: "sipariş Notları satır 70 karekteri geçmemeli.!",
          acceptText: "Kapat",
          accept: null
        });
        return;
      }

      var satirdata = this.dataSource.store()._array;
      const req = [];
      satirdata.forEach(or => {
        const reqItem = {
          ACIKKAPALI: or.ACIKKAPALI,
          ID: or.ID,
          KOD: or.KOD,
          FOKOD: or.FOKOD,
          AD: or.AD,
          SF_MIKTAR: or.SF_MIKTAR,
          SF_SF_UNIT: or.SF_SF_UNIT,
          OR_FIYAT: or.OR_FIYAT,
          KUR: or.KUR,
          PRICEUNIT: or.PRICEUNIT,
          OR_TISKONTO_1: or.OR_TISKONTO_1,
          RTESTARIH: or.RTESTARIH,
          SGK_1: or.SGK_1,
          SGK_2: or.SGK_2,
          SGK_3: or.SGK_3,
          REFTEXT01: or.REFTEXT01,
          REFTEXT02: or.REFTEXT02,
          NOTES: or.NOTES
        };
        req.push(reqItem);
      });

      var jsonmodel = {
        EVRAKNO: this.TEKL40E.EVRAKNO,
        MUSTERIKODU: this.secilenMusteri.KOD,
        SIPLEILGILINOTLAR_1: this.TEKL40E.SIPLEILGILINOTLAR_1.trim(),
        SIPLEILGILINOTLAR_2: this.TEKL40E.SIPLEILGILINOTLAR_2.trim(),
        SIPLEILGILINOTLAR_3: this.TEKL40E.SIPLEILGILINOTLAR_3.trim(),
        SIPLEILGILINOTLAR_4: this.TEKL40E.SIPLEILGILINOTLAR_4.trim(),
        SIPIVEREN: this.TEKL40E.SIPIVEREN,
        SIPIALAN: this.secilenSipiAlan == null ? "" : this.secilenSipiAlan.KOD,
        GK_1: this.TEKL40E.GK_1,
        TARIH: this.formatDate(this.TEKL40E.TARIH),
        REFTARIH1: this.formatDate(this.TEKL40E.REFTARIH1),
        SHIPTO_UNVAN_1: this.TEKL40E.SHIPTO_UNVAN_1.trim(),
        SHIPTO_UNVAN_2: this.TEKL40E.SHIPTO_UNVAN_2.trim(),
        SEVKADRESI_1: this.TEKL40E.SEVKADRESI_1.trim(),
        SEVKADRESI_2: this.TEKL40E.SEVKADRESI_2.trim(),
        SEVKADRESI_3: this.TEKL40E.SEVKADRESI_3.trim(),

        NOT1: this.TEKL40E.NOT1.trim(),
        NOT2: this.TEKL40E.NOT2.trim(),
        NOT3: this.TEKL40E.NOT3.trim(),
        NOT4: this.TEKL40E.NOT4.trim(),
        RNOT1: this.TEKL40E.RNOT1.trim(),
        RNOT2: this.TEKL40E.RNOT2.trim(),
        data: req
      };

      var jsonconvert = JSON.stringify(jsonmodel);

      var request = {
        FunctionName: "YeniTeklifOlustur",
        MacroName: "D7KSUP009",
        JsonParams: jsonconvert
      };

      this.$vs.loading();
      var response0 = await this.$http.post("Com/MacroRunnerWithAuth", request);

      if (response0.succeeded == false) {
        this.$vs.dialog({
          color: "danger",
          title: "Hata",
          text: response0.message,
          acceptText: "Kapat",
          accept: null
        });
        this.$vs.loading.close();

        return;
      }

      try {
        var response = JSON.parse(response0.data.data);
        this.$vs.loading.close();
        if (response == null) {
          this.$vs.dialog({
            color: "danger",
            title: "Hata",
            text: "Evrak İşlenirken Hata Oluştu.!",
            acceptText: "Kapat",
            accept: null
          });
          return;
        }

        if (response.result == false) {
          this.$vs.dialog({
            color: "danger",
            title: "Hata",
            text: response.message,
            acceptText: "Kapat",
            accept: null
          });
        } else {
          this.$vs.dialog({
            color: "success",
            title: "Başarılı",
            text: "İşlem Başarılı Bir Şekilde Gerçekleştirildi",
            acceptText: "Kapat",
            accept: null
          });
          this.EvrakYukle(this.TEKL40E.EVRAKNO, "");
        }
      } catch {
        this.$vs.loading.close();

        this.$vs.dialog({
          color: "danger",
          title: "Hata",
          text: "bir sorun oluştu lütfen tekrar deneyin.!",
          acceptText: "Kapat",
          accept: null
        });
      }
    },
    async EvrakSil(deger) {
      this.oncekievrakno = this.TEKL40E.EVRAKNO;
      var kriterler2 = {
        ModulName: "TEKL40",
        DocNo: this.TEKL40E.EVRAKNO
      };

      var request = {
        FunctionName: "EvrakSil",
        MacroName: "D7KSUP010",
        JsonParams: JSON.stringify(kriterler2)
      };
      this.$vs.loading();
      try {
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
            accept: null
          });
          this.$vs.loading.close();

          return;
        }

        var response = JSON.parse(response0.data.data);

        this.$vs.loading.close();
        if (response.result == false) {
          this.$vs.dialog({
            color: "danger",
            title: "Hata",
            text: response.message,
            acceptText: "Kapat",
            accept: null
          });
        } else {
          this.EkranTemizle();
        }
      } catch {
        this.$vs.loading.close();

        this.$vs.dialog({
          color: "danger",
          title: "Hata",
          text: "bir sorun oluştu lütfen tekrar deneyin.!",
          acceptText: "Kapat",
          accept: null
        });
      }
    },
    async EkranTemizle() {
      this.TEKL40E.EVRAKNO = "";
      this.secilenMusteri = null;
      this.TEKL40E.SIPLEILGILINOTLAR_1 = "";
      this.TEKL40E.SIPLEILGILINOTLAR_2 = "";
      this.TEKL40E.SIPLEILGILINOTLAR_3 = "";
      this.TEKL40E.SIPLEILGILINOTLAR_4 = "";
      this.TEKL40E.SHIPTO_UNVAN_1 = "";
      this.TEKL40E.SHIPTO_UNVAN_2 = "";
      this.TEKL40E.SEVKADRESI_1 = "";
      this.TEKL40E.SEVKADRESI_2 = "";
      this.TEKL40E.SEVKADRESI_3 = "";
      this.TEKL40E.GK_1 = "";

      this.TEKL40E.NOT1 = "";
      this.TEKL40E.NOT2 = "";
      this.TEKL40E.NOT3 = "";
      this.TEKL40E.NOT4 = "";
      this.TEKL40E.RNOT1 = "";
      this.TEKL40E.RNOT2 = "";

      this.secilenSipiAlan = null;
      this.TEKL40E.SIPIVEREN = "";
      this.dataSource = new DataSource({
        store: new ArrayStore({
          data: null,
          key: "ID"
        })
      });
    },
    async IlkEvrakaGit() {
      this.EvrakYukle("", "ilkevrak");
    },
    async SonEvrakaGit() {
      this.EvrakYukle("", "sonevrak");
    },
    async BirOncekiEvrakaGit() {
      var evrakno = this.TEKL40E.EVRAKNO;
      if (this.TEKL40E.EVRAKNO == "") {
        evrakno = this.oncekievrakno;
      }
      this.EvrakYukle(evrakno, "bironceki");
    },
    async BirSonrakiEvrakaGit() {
      var evrakno = this.TEKL40E.EVRAKNO;
      if (this.TEKL40E.EVRAKNO == "") {
        evrakno = this.oncekievrakno;
      }
      this.EvrakYukle(evrakno, "birsonraki");
    },
    async EvrakYukle(evrakno, islem) {
      this.$vs.loading();
      this.EkranTemizle();
      this.dataSource = new DataSource({
        store: new ArrayStore({
          data: null,
          key: "ID"
        })
      });

      if (islem == "sonevrak") {
        this.kriterler1 = {
          metin1: "STOK40E",
          queryKey: "SonEvrakNoGetir"
        };
        var response = await this.$http.post(
          "v1/Dynamic/GetQueryReplaceData",
          this.kriterler1
        );
        var deger = JSON.parse(response.data.data.dataJson);
        if (deger.length > 0) {
          this.TEKL40E.EVRAKNO = ("          " + deger[0].EVRAKNO).substr(-10);
        }
      } else if (islem == "ilkevrak") {
        this.kriterler1 = {
          metin1: "STOK40E",
          queryKey: "IlkEvrakNoGetir"
        };
        var response = await this.$http.post(
          "v1/Dynamic/GetQueryReplaceData",
          this.kriterler1
        );
        var deger = JSON.parse(response.data.data.dataJson);
        if (deger.length > 0) {
          this.TEKL40E.EVRAKNO = ("          " + deger[0].EVRAKNO).substr(-10);
        }
      } else if (islem == "bironceki") {
        this.kriterler1 = {
          metin1: "STOK40E WHERE",
          metin2: evrakno,
          queryKey: "BirOncekiEvrakNoGetir"
        };
        var response = await this.$http.post(
          "v1/Dynamic/GetQueryReplaceData",
          this.kriterler1
        );
        var deger = JSON.parse(response.data.data.dataJson);
        if (deger.length > 0) {
          this.TEKL40E.EVRAKNO = ("          " + deger[0].EVRAKNO).substr(-10);
        }
      } else if (islem == "birsonraki") {
        this.kriterler1 = {
          metin1: "STOK40E WHERE",
          metin2: evrakno,
          queryKey: "BirSonrakiEvrakNoGetir"
        };
        var response = await this.$http.post(
          "v1/Dynamic/GetQueryReplaceData",
          this.kriterler1
        );
        var deger = JSON.parse(response.data.data.dataJson);

        if (deger.length > 0) {
          this.TEKL40E.EVRAKNO = ("          " + deger[0].EVRAKNO).substr(-10);
        }
      } else if (islem == "") {
        this.TEKL40E.EVRAKNO = ("          " + evrakno).substr(-10);
      }

      if (evrakno != "" && this.TEKL40E.EVRAKNO == "") {
        this.TEKL40E.EVRAKNO = evrakno;
      }

      if (this.TEKL40E.EVRAKNO != "") {
        this.kriterler1 = {
          metin1: this.TEKL40E.EVRAKNO,
          queryKey: "Stok40eUretimSiparisFormuBilgileriniGetir"
        };
        var response = await this.$http.post(
          "v1/Dynamic/GetQueryReplaceData",
          this.kriterler1
        );

        var degerE = JSON.parse(response.data.data.dataJson);
        this.secilenMusteri = {
          AD: degerE[0].MUSTERIKODU_AD,
          KOD: degerE[0].MUSTERIKODU
        };
        this.secilenSipiAlan = {
          KOD: degerE[0].SIPIALAN,
          AD: degerE[0].SIPIALAN_AD
        };
        this.TEKL40E.SIPIVEREN = degerE[0].SIPIVEREN.trim();
        this.getgk_1_leri(degerE[0].GK_1 !== "" ? degerE[0].GK_1 : null);
        this.TEKL40E.SIPLEILGILINOTLAR_1 = degerE[0].SIPLEILGILINOTLAR_1.trim();
        this.TEKL40E.SIPLEILGILINOTLAR_2 = degerE[0].SIPLEILGILINOTLAR_2.trim();
        this.TEKL40E.SIPLEILGILINOTLAR_3 = degerE[0].SIPLEILGILINOTLAR_3.trim();
        this.TEKL40E.SIPLEILGILINOTLAR_4 = degerE[0].SIPLEILGILINOTLAR_4.trim();
        this.TEKL40E.TARIH = degerE[0].TARIH;
        this.TEKL40E.REFTARIH1 = degerE[0].REFTARIH1;
        this.TEKL40E.SHIPTO_UNVAN_1 = degerE[0].SHIPTO_UNVAN_1.trim();
        this.TEKL40E.SHIPTO_UNVAN_2 = degerE[0].SHIPTO_UNVAN_2.trim();
        this.TEKL40E.SEVKADRESI_1 = degerE[0].SEVKADRESI_1.trim();
        this.TEKL40E.SEVKADRESI_2 = degerE[0].SEVKADRESI_2.trim();
        this.TEKL40E.SEVKADRESI_3 = degerE[0].SEVKADRESI_3.trim();

        this.TEKL40E.NOT1 = degerE[0].NOT1.trim();
        this.TEKL40E.NOT2 = degerE[0].NOT2.trim();
        this.TEKL40E.NOT3 = degerE[0].NOT3.trim();
        this.TEKL40E.NOT4 = degerE[0].NOT4.trim();
        this.TEKL40E.RNOT1 = degerE[0].RNOT1.trim();
        this.TEKL40E.RNOT2 = degerE[0].RNOT2.trim();

        this.kriterler1 = {
          metin1: this.TEKL40E.EVRAKNO,
          queryKey: "Stok40tUretimSiparisFormuBilgileriniGetir"
        };
        var response = await this.$http.post(
          "v1/Dynamic/GetQueryReplaceData",
          this.kriterler1
        );

        var degerT = JSON.parse(response.data.data.dataJson);
        degerT.forEach(or => {
          console.log(or);
          this.dataSource
            .store()
            .insert(or)
            .then(() => this.dataSource.reload());
        });
      }

      this.$vs.loading.close();
    },
    async satirEkle() {
      this.popupAdd = true;
    },
    async popupUrunGoster() {
      this.dataSource
        .store()
        .insert({
          SRNUM: 0,
          ACIKKAPALI: "",
          FOKOD: "",
          KOD: this.secilenUrun.KOD,
          AD: this.secilenUrun.AD,
          SF_MIKTAR: 0,
          SF_SF_UNIT: this.secilenUrun.IUNIT,
          OR_FIYAT: 0,
          KUR: 0,
          PRICEUNIT: "",
          OR_TISKONTO_1: 0,
          RTESTARIH: this.formatDate(new Date()),
          SEVK_MIKTAR: 0,
          SGK_1: "",
          SGK_2: "",
          SGK_3: "",
          REFTEXT01: "",
          REFTEXT02: "",
          NOTES: ""
        })
        .then(() => this.dataSource.reload());
      this.popupAdd = false;
    },
    formatDate(newDate) {
      return moment(newDate).format("YYYY/MM/DD");
    },

    async renkYetkiCreate() {
      this.kriterler1 = {
        queryKey: "UretimSiparisFormuRenkYetki"
      };

      var yetkiIstegiSonucu = await this.$http.post(
        "v1/Dynamic/GetQueryReplaceData",
        this.kriterler1
      );
      var renkyet = JSON.parse(yetkiIstegiSonucu.data.data.dataJson);
      //console.log(renkyet);
      if (renkyet.length == 0) {
        this.renkGor = "none";
      } else {
        if (renkyet[0].DEGER == "E") {
          this.renkGor = "block";
        } else {
          this.renkGor = "none";
        }
      }
    },
    async kaliteYetkiCreate() {
      this.kriterler1 = {
        queryKey: "UretimSiparisFormuKaliteOnay"
      };

      var yetkiIstegiSonucu = await this.$http.post(
        "v1/Dynamic/GetQueryReplaceData",
        this.kriterler1
      );
      var kaliteyet = JSON.parse(yetkiIstegiSonucu.data.data.dataJson);
      //console.log(renkyet);
      if (kaliteyet.length == 0) {
        this.kaliteGor = "none";
      } else {
        if (kaliteyet[0].DEGER == "E") {
          this.kaliteGor = "block";
        } else {
          this.kaliteGor = "none";
        }
      }
    }
  },
  created() {
    this.kaliteYetkiCreate();
    this.renkYetkiCreate();
    this.getgk_1_leri(null);
    this.getParaBirimleri();
    this.getSgk1leri();
    this.getSgk2leri();
    this.getSgk3leri();
    var self = this;

    emitter.on("EvragiYukleSTOK40", function(evrakno) {
      self.EvrakYukle(evrakno, "");
    });
  }
};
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
<style scoped>
.vs-input {
  color: brown;
  font-size: 1.5rem !important;
}
</style>




