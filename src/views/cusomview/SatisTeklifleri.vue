<template>
  <div class="vx-col">
    <!-- butonlar grup -->
    <div class="vx-row" style="margin: 0">
      <div class="vx-col w-full lg:w-1/12">
        <div class="vx-row">
          <div class="vx-col w-full lg:w-6/12" style="padding-left: 3px; padding-right: 3px">
            <vs-button
              color="orange"
              icon="icon-chevrons-left"
              icon-pack="feather"
              class="lg:w-full"
              @click="IlkEvrakaGit"
            ></vs-button>
          </div>
          <div class="vx-col w-full lg:w-6/12" style="padding-left: 3px; padding-right: 3px">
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
          <div class="vx-col w-full lg:w-6/12" style="padding-left: 3px; padding-right: 3px">
            <vs-button
              color="#ff7c00"
              icon="icon-chevron-left"
              icon-pack="feather"
              class="lg:w-full"
              @click="BirOncekiEvrakaGit"
            ></vs-button>
          </div>
          <div class="vx-col w-full lg:w-6/12" style="padding-left: 3px; padding-right: 3px">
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
      <div class="vx-col w-full lg:w-3/12">
        <div class="vx-row" style>
          <div class="vx-col w-full lg:w-3/12" style="padding-left: 3px; padding-right: 3px">
            <vs-button
              color="success"
              class="lg:w-full"
              style="height: 83px; padding: 0"
              @click="yeniSiparis"
            >
              <feather-icon icon="PlusCircleIcon"></feather-icon>
              <br />Yeni Sipariş
            </vs-button>
          </div>
          <div class="vx-col w-full lg:w-3/12" style="padding-left: 3px; padding-right: 3px">
            <vs-button
              color="orange"
              class="lg:w-full"
              style="height: 83px; padding: 0"
              @click="satirEkle(''), (popupAdd = true)"
            >
              <feather-icon icon="PlusCircleIcon"></feather-icon>
              <br />Dolap Ekle
            </vs-button>
          </div>
          <div class="vx-col w-full lg:w-3/12" style="padding-left: 3px; padding-right: 3px">
            <vs-button
              color="success"
              class="lg:w-full"
              style="height: 83px; padding: 0"
              @click="kaydet"
            >
              <feather-icon icon="SaveIcon"></feather-icon>
              <br />Kaydet
            </vs-button>
          </div>
          <div class="vx-col w-full lg:w-3/12" style="padding-left: 3px; padding-right: 3px">
            <vs-button
              color="danger"
              class="lg:w-full"
              style="height: 83px !important; padding: 0"
              @click="EvrakSil"
            >
              <feather-icon icon="Trash2Icon"></feather-icon>
              <br />Sil
            </vs-button>
          </div>
        </div>
      </div>

      <div class="vx-col w-full lg:w-7/12">
        <div class="vx-row" style="margin: 0px !important">
          <div class="vx-col w-full lg:w-2/12" style="padding: 0px; margin-left: 1% !important">
            <div class="vx-col w-full">
              <div class="vx-row" style="margin: 0px !important; margin-top: 2px">
                <div class="vx-col lg:w-9/12 w-full">
                  <h4>Sipariş No</h4>
                </div>
                <div class="vx-col lg:w-3/12 w-full">
                  <vs-avatar
                    style="height: 30px;margin-left:-10px"
                    icon-pack="feather"
                    icon="icon-plus"
                    @click="siparisSec()"
                  />
                </div>
              </div>
            </div>
            <div class="vx-row" style="margin: 0px !important">
              <vs-input
                disabled
                class="w-full"
                style="width: 100% !important"
                v-model="TEKL40E.EVRAKNO"
              />
            </div>
          </div>

          <div class="vx-col w-full lg:w-2/12" style="padding: 0px; margin-left: 1% !important">
            <div class="vx-col w-full" style="padding-bottom: 7px">
              <DxDateBox
                placeholder="Tarih"
                :value="bugun"
                type="date"
                v-model="TEKL40E.TARIH"
                :format="kriterDateFormat"
              />
            </div>

            <div class="vx-col w-full" style="width: 100% !important">
              <vs-select
                placeholder="Nakliye Şekli"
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
          <div class="vx-col w-full lg:w-2/12" style="padding: 0px; margin-left: 1% !important">
            <div class="vx-col w-full">
              <div class="vx-col w-full" style="display: none">
                <DxDateBox
                  placeholder="Geçerlilik Tarihi"
                  :value="bugun"
                  type="date"
                  v-model="TEKL40E.REFTARIH1"
                  :format="kriterDateFormat"
                />
              </div>
            </div>
            <vs-input
              placeholder="Sevk Adresi"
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

          <div class="vx-col w-full lg:w-5/12" style="padding: 0px; margin-left: 1% !important">
            <div class="vx-col w-full" style="padding-bottom: 7px">
              <div class="vx-col w-full">
                <v-select
                  label="AD"
                  placeholder="Müşteri Seçiniz.."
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
              <v-select
                label="AD"
                :filterable="false"
                :options="sipialanlar"
                v-model="secilenSipiAlan"
                placeholder="Siparişi Alan"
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
              <vs-input
                placeholder="İlgili Kişi"
                v-model="TEKL40E.SIPIVEREN"
                label
                class="vx-col w-full lg:w-6/12"
                style="padding: 0px;padding-left:4px; margin:0px; !important"
                autocomplete="nope"
              />
            </div>

            <div
              class="con-text-validation span-text-validation-danger vs-input--text-validation-span"
            >
              <span class="span-text-validation">.</span>
            </div>
          </div>
        </div>
      </div>
      <div class="vx-col w-full lg:w-1/12">
        <vs-button
          color="success"
          class="lg:w-full"
          style="height: 83px; padding: 0"
          v-if="TEKL40E.EVRAKNO!=''"
          @click="yazdirPopupAktif()"
        >
          <feather-icon icon="PrinterIcon"></feather-icon>
          <br />Yazdır
        </vs-button>
      </div>
    </div>

    <div class="vx-row">
      <div class="vx-col w-full">
        <DxDataGrid
          id="gridContainerId"
          ref="DetayGridi"
          key-expr="ID"
          :data-source="dataSource"
          :show-row-lines="true"
          :show-borders="true"
          :remote-operations="false"
          :word-wrap-enabled="true"
          column-resizing-mode="widget"
          :row-alternation-enabled="true"
          :allow-column-reordering="true"
          :allow-column-resizing="true"
          :column-auto-width="true"
          :column-min-width="50"
        >
          <DxScrolling column-rendering-mode="virtual" />
          <DxEditing :allow-updating="true" :allow-deleting="true" :use-icons="true" mode="cell" />
          <DxPaging :enabled="false" />
          <DxColumn data-field="ID" caption="ID" :visible="false" />

          <DxColumn :width="10" data-field="SRNUM" alignment="center" caption="NO" :visible="true" />

          <DxColumn :width="40" data-field="ACIKKAPALI" caption="A/K" :allow-editing="true"></DxColumn>

          <DxColumn
            :width="70"
            data-field="FOKOD"
            caption="FoKod"
            :allow-editing="true"
            :visible="true"
          ></DxColumn>

          <DxColumn
            :width="100"
            data-field="LINK"
            caption="Resim"
            :allow-editing="false"
            cellTemplate="pictureTemplate"
            :visible="true"
          ></DxColumn>
          <template #pictureTemplate="{ data }">
            <div class="row">
              <div class="vx-col w-full">
                <img class="w-full" :src="data.data.LINK" style="height:70px;width:70px" />
              </div>
            </div>
          </template>

          <DxColumn
            :width="120"
            data-field="KOD"
            caption="Stok Kodu"
            :allow-editing="false"
            :visible="true"
          ></DxColumn>

          <DxColumn :width="175" data-field="AD" caption="Stok Adı" :allow-editing="false" />

          <DxColumn :width="75" data-field="SGK_1" caption="Uzunluk" :visible="true">
            <DxLookup :data-source="sgk1leri" display-expr="KOD" value-expr="KOD" />
          </DxColumn>
          <DxColumn :width="75" data-field="SGK_2" caption="En" :visible="true">
            <DxLookup :data-source="sgk2leri" display-expr="KOD" value-expr="KOD" />
          </DxColumn>
          <DxColumn :width="80" data-field="SGK_3" caption="Yükseklik" :visible="true">
            <DxLookup :data-source="sgk3leri" display-expr="KOD" value-expr="KOD" />
          </DxColumn>

          <DxColumn :width="80" data-field="REFTEXT01" caption="İç Renk" :allow-editing="true" />

          <DxColumn :width="80" data-field="REFTEXT02" caption="Dış Renk" :allow-editing="true" />

          <DxColumn
            :width="340"
            data-field="FOACIKLAMA"
            caption="Özellikleri"
            :allow-editing="false"
            :visible="true"
          ></DxColumn>

          <DxColumn :width="140" data-field="NOTES" caption="Ek Notlar" :allow-editing="true" />

          <DxColumn
            :width="60"
            data-field="SF_MIKTAR"
            caption="Miktar"
            alignment="right"
            format="#,##0.###"
            data-type="number"
          ></DxColumn>
          <DxColumn :width="40" data-field="SF_SF_UNIT" caption="Birim" :allow-editing="false" />

          <DxColumn
            :width="90"
            data-field="B_OR_FIYAT_1"
            format="#,##0.00"
            alignment="right"
            data-type="number"
            caption="Birim Fiyat"
            :visible="true"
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
            :visible="true"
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

          <DxColumn :width="90" data-field="PRICEUNIT_1" caption="Para Birimi" :visible="true">
            <DxLookup :data-source="parabirimleri" display-expr="KOD" value-expr="KOD" />
          </DxColumn>

          <DxColumn :width="60" :fixed="true" fixedPosition="right" cellTemplate="template1"></DxColumn>

          <template #template1="{ data }">
            <div class="row">
              <vs-button
                style="
                padding: 0.15rem 2rem !important;
                padding-left: 0px !important;
                background-color: #6c7b8b !important;
                width: 40px;
              "
              >
                <vx-tooltip text="Özellik Seçim" style="text-align: center; margin: auto">
                  <vs-avatar
                    style="height: 100%"
                    icon-pack="feather"
                    icon="icon-more-horizontal"
                    @click="foSecim(data)"
                  />
                </vx-tooltip>
              </vs-button>
            </div>
          </template>
          <DxColumn :width="60" :fixed="true" fixedPosition="right" cellTemplate="template2"></DxColumn>

          <template #template2="{ data }">
            <div class="row">
              <vs-button
                style="
                padding: 0.15rem 2rem !important;
                padding-left: 0px !important;
                width: 40px;
              "
                color="success"
                @click="kopyalaClick(data.data)"
              >
                <vx-tooltip text="Satır Kopyala" style="text-align: center; margin: auto">
                  <vs-avatar style="height: 100%" icon-pack="feather" icon="icon-copy" />
                </vx-tooltip>
              </vs-button>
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
          </DxSummary>
        </DxDataGrid>
      </div>
    </div>

    <div class="vx-row w-full" style="margin: 0px !important">
      <div class="vx-col sm:w-6/12 w-full" style="margin-left: 0px; padding: 0px !important">
        <div class="vx-col w-full">
          <span>Sevkiyat Adresi</span>
        </div>
        <div class="w-full">
          <vs-input
            placeholder="Sevk Adresi"
            class="w-full"
            style="width: 100% !important; padding-bottom: 5px"
            v-model="TEKL40E.SHIPTO_UNVAN_2"
          />
          <vs-input
            placeholder="Sevk Adresi"
            class="w-full"
            style="width: 100% !important; padding-bottom: 5px"
            v-model="TEKL40E.SEVKADRESI_1"
          />
          <vs-input
            placeholder="Sevk Adresi"
            class="w-full"
            style="width: 100% !important; padding-bottom: 5px"
            v-model="TEKL40E.SEVKADRESI_2"
          />
          <vs-input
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
            placeholder="Sipariş Notları"
            class="w-full"
            style="width: 100% !important; padding-bottom: 5px"
            v-model="TEKL40E.NOT1"
          ></vs-input>
          <vs-input
            placeholder="Sipariş Notları"
            class="w-full"
            style="width: 100% !important; padding-bottom: 5px"
            v-model="TEKL40E.NOT2"
          ></vs-input>
          <vs-input
            placeholder="Sipariş Notları"
            class="w-full"
            style="width: 100% !important; padding-bottom: 5px"
            v-model="TEKL40E.NOT3"
          ></vs-input>
          <vs-input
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

    <div class="vx-row w-full" style="margin: 0px !important">
      <div class="vx-colw-full" style="margin-left: 0px; padding: 0px !important">
        <div class="vx-col w-full">
          <span>Revizyon Açıklaması</span>
        </div>
        <div class="w-full">
          <vs-input
            placeholder="Revizyon Açıklaması"
            class="w-full"
            style="width: 100% !important; padding-bottom: 5px"
            v-model="TEKL40E.RNOT1"
          />
          <vs-input
            placeholder="Revizyon Açıklaması"
            class="w-full"
            style="width: 100% !important; padding-bottom: 5px"
            v-model="TEKL40E.RNOT2"
          />
        </div>
      </div>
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
      fullscreen
      class="holamundo"
      title="Özellik Seçim Ekranı"
      :active.sync="popupAdd1"
      style="z-index: 9 !important"
    >
      <div class="vx-row" style="margin: auto">
        <div class="vx-col" style="width: 90%; margin: 0px !important">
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
              :row-alternation-enabled="true"
              :allow-column-reordering="true"
              :allow-column-resizing="true"
              :column-auto-width="true"
              :remote-operations="false"
              column-resizing-mode="widget"
              :column-min-width="50"
              :columns="columnsDetay1"
              key-expr="ID"
            >
              <DxPaging :enabled="false" />

              <DxPager :show-page-size-selector="true" :show-info="true" />
              <DxColumnFixing :enabled="false" />
              <DxStateStoring :enabled="false" type="custom" storage-key="storage" />
              <DxColumnChooser :enabled="false" />
              <DxScrolling mode="virtual" />
              <DxGroupPanel :visible="false" />
              <DxHeaderFilter :visible="false" />
              <DxFilterRow :visible="false" />
              <DxFilterPanel :visible="false" style="z-index: 10 !important" />
              <DxGrouping :auto-expand-all="true" />
              <DxExport :enabled="false" />

              <template #template2="{ data }">
                <div class="row">
                  <vs-button
                    style="
                      padding: 0.15rem 2rem !important;
                      padding-left: 0px !important;
                      background-color: #6c7b8b !important;
                      width: 40px;
                    "
                  >
                    <vx-tooltip text="Option Seçim" style="text-align: center; margin: auto">
                      <vs-avatar
                        style="height: 100%"
                        icon-pack="feather"
                        icon="icon-chevron-right"
                        @click="optionSecimClick(data)"
                      />
                    </vx-tooltip>
                  </vs-button>
                </div>
              </template>

              <template #template3="{ data }">
                <div class="row">
                  <vs-button
                    style="
                      padding: 0.15rem 2rem !important;
                      padding-left: 0px !important;
                      background-color: #ff6a6a !important;
                      width: 40px;
                    "
                  >
                    <vx-tooltip text="Option Silme" style="text-align: center; margin: auto">
                      <vs-avatar
                        style="height: 100%"
                        icon-pack="feather"
                        icon="icon-trash"
                        @click="optionSilmeClick(data)"
                      />
                    </vx-tooltip>
                  </vs-button>
                </div>
              </template>
            </DxDataGrid>
          </div>
        </div>
        <div class="vx-col" style="width: 10%; margin: 0px; margin-top: 10px">
          <vs-button
            class="w-full"
            color="success"
            type="border"
            @click="secilenOzellikleriEkle()"
          >Özellik Seçimlerini Ekle</vs-button>
        </div>
      </div>
    </vs-popup>

    <vs-popup
      class="holamundo"
      title="Option Seçim Ekranı"
      :active.sync="popupAdd2"
      style="z-index: 11 !important"
    >
      <DxDataGrid
        :data-source="dataSourceDetay2"
        width="100%"
        height="650px"
        :word-wrap-enabled="false"
        :show-borders="true"
        :show-row-lines="true"
        :row-alternation-enabled="true"
        :allow-column-reordering="true"
        :allow-column-resizing="true"
        :column-auto-width="true"
        :remote-operations="false"
        column-resizing-mode="widget"
        :column-min-width="50"
      >
        <DxPaging :enabled="false" />
        <DxScrolling column-rendering-mode="virtual" />
        <DxPager :show-page-size-selector="true" :show-info="true" />
        <DxColumnFixing :enabled="false" />
        <DxStateStoring :enabled="false" type="custom" storage-key="storage" />
        <DxColumnChooser :enabled="false" />
        <DxGroupPanel :visible="false" />
        <DxHeaderFilter :visible="false" />
        <DxFilterRow :visible="false" />
        <DxFilterPanel :visible="false" style="z-index: 12 !important" />
        <DxGrouping :auto-expand-all="true" />
        <DxExport :enabled="false" />

        <DxColumn data-field="ID" caption="ID" :visible="false" />
        <DxColumn
          :width="160"
          data-field="OPTIONKOD"
          caption="Option"
          :allow-editing="false"
          :visible="true"
        />

        <DxColumn :width="560" data-field="OPTIONAD" caption="Option Adı" :allow-editing="false" />

        <DxColumn :width="60" :fixed="true" fixedPosition="right" cellTemplate="template4"></DxColumn>

        <template #template4="{ data }">
          <div class="row">
            <vs-button
              style="
                padding: 0.15rem 2rem !important;
                padding-left: 0px !important;
                background-color: succcess !important;
                width: 40px;
              "
            >
              <vs-avatar
                style="height: 100%"
                icon-pack="feather"
                icon="icon-check"
                @click="optionSecimClick2(data)"
              />
            </vs-button>
          </div>
        </template>
      </DxDataGrid>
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
      class="holamundo"
      title="Logo Seçim"
      height="auto"
      :active.sync="yazdirPopup"
      style="z-index:9 !important"
    >
      <div class="vx-row">
        <div class="vx-col sm:w-2/12 w-full">
          <span>İskonto Tutarı %</span>
          <vs-input class="w-full" v-model="TEKL40E.ISKONTO" type="number" />
        </div>
        <div class="vx-col sm:w-2/12 w-full">
          <span>Navlun</span>
          <vs-input class="w-full" v-model="TEKL40E.NAVLUN" type="number" />
        </div>
        <div class="vx-col sm:w-2/12 w-full">
          <span>Sigorta</span>
          <vs-input class="w-full" v-model="TEKL40E.SIGORTA" type="number" />
        </div>
        <div class="vx-col sm:w-2/12 w-full">
          <span>Kargo</span>
          <vs-input class="w-full" v-model="TEKL40E.KARGO" type="number" />
        </div>
        <div class="vx-col sm:w-2/12 w-full">
          <span>Vade</span>
          <vs-input class="w-full" v-model="TEKL40E.VADE" type="number" />
        </div>
        <div class="vx-col sm:w-2/12 w-full">
          <span>Geçerlilik</span>
          <DxDateBox
            style="z-index:10 !important"
            placeholder="Tarih"
            :value="bugun"
            type="date"
            v-model="TEKL40E.GECERLILIK"
            :format="kriterDateFormat"
          />
        </div>
      </div>
      <div class="vx-row" style="margin-top:15px">
        <div class="vx-col w-full">
          <vs-button color="success" class="w-full" @click="popupKaydet()">Kaydet</vs-button>
        </div>
      </div>
      <div class="vx-row" style="margin-top:15px">
        <div class="vx-col sm:w-6/12 w-full">
          <span>Para Birimi Simgesi</span>
          <vs-input class="w-full" v-model="parabirimi" />
        </div>
        <div class="vx-col sm:w-6/12 w-full"></div>
      </div>
      <div class="vx-row" style="margin-top:15px">
        <div class="vx-col sm:w-6/12 w-full">
          <span>1.Özel Satır Başlığı</span>
          <vs-input class="w-full" v-model="reftext01" />
        </div>
        <div class="vx-col sm:w-6/12 w-full">
          <span>1.Özel Satır Değeri</span>
          <vs-input class="w-full" v-model="refnum01" type="number" />
        </div>
      </div>
      <div class="vx-row" style="margin-top:15px">
        <div class="vx-col sm:w-6/12 w-full">
          <span>2.Özel Satır Başlığı</span>
          <vs-input class="w-full" v-model="reftext02" />
        </div>
        <div class="vx-col sm:w-6/12 w-full">
          <span>2.Özel Satır Değeri</span>
          <vs-input class="w-full" v-model="refnum02" type="number" />
        </div>
      </div>
      <div class="vx-row" style="margin-top:15px">
        <div class="vx-col sm:w-6/12 w-full">
          <span>3.Özel Satır Başlığı</span>
          <vs-input class="w-full" v-model="reftext03" />
        </div>
        <div class="vx-col sm:w-6/12 w-full">
          <span>3.Özel Satır Değeri</span>
          <vs-input class="w-full" v-model="refnum03" type="number" />
        </div>
      </div>

      <div class="vx-row" style="margin: 5% !important">
        <div class="vx-col w-full">
          <vs-table width="100%" height="100%" :data="[1, 2, 3]" style="color: red">
            <template style="border: 1px solid #f8f8f8">
              <vs-th style="border: none; text-align: center">Etiket Adı</vs-th>
              <vs-th style="border: none; text-align: center">İşlem</vs-th>
            </template>

            <template>
              <tbody style="border: 1px solid #f8f8f8">
                <vs-tr style="border: 1px solid #f8f8f8">
                  <vs-td style="border: 1px solid #f8f8f8">
                    <h5>Alaska Logo</h5>
                  </vs-td>

                  <vs-td style="border: 1px solid #f8f8f8">
                    <vs-button
                      color="success"
                      class="w-full"
                      @click="
                        () => {
                          selectedLogo = 'https://link.d7ksuper.com/logo/alaska.png';
                          evrakYazdir();
                        }
                      "
                    >Alaska Logo</vs-button>
                  </vs-td>
                </vs-tr>
                <vs-tr style="border: 1px solid #f8f8f8">
                  <vs-td style="border: 1px solid #f8f8f8">
                    <h5>Cold Logo</h5>
                  </vs-td>

                  <vs-td style="border: 1px solid #f8f8f8">
                    <vs-button
                      color="success"
                      class="w-full"
                      @click="
                        () => {
                          selectedLogo = 'https://link.d7ksuper.com/logo/coldco.png';
                          evrakYazdir();
                        }
                      "
                    >Cold Co Logo</vs-button>
                  </vs-td>
                </vs-tr>
                <vs-tr style="border: 1px solid #f8f8f8">
                  <vs-td style="border: 1px solid #f8f8f8">
                    <h5>Alascold Logo</h5>
                  </vs-td>

                  <vs-td style="border: 1px solid #f8f8f8">
                    <vs-button
                      color="success"
                      class="w-full"
                      @click="
                        () => {
                          selectedLogo = 'https://link.d7ksuper.com/logo/alascold.png';
                          evrakYazdir();
                        }
                      "
                    >AlasCold Logo</vs-button>
                  </vs-td>
                </vs-tr>
              </tbody>
            </template>
          </vs-table>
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
  DxButton,
  DxItem
} from "devextreme-vue/data-grid";
import { FormWizard, TabContent } from "vue-form-wizard";
import "vue-form-wizard/dist/vue-form-wizard.min.css";
import { DxPopup } from "devextreme-vue/popup";
import { DxScrollView } from "devextreme-vue/scroll-view";
import DxCheckBox from "devextreme-vue/check-box";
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
import { DxDropDownOptions } from "devextreme-vue/lookup";
import {
  DxTextBox,
  DxButton as DxTextBoxButton
} from "devextreme-vue/text-box";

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
    DxTextBoxButton,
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
      employees: [],
      states: [],
      tumSiparislerGelen: new DataSource({
        store: new ArrayStore({
          data: null,
          key: "ID"
        })
      }),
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
      dataSourceDetay2: new DataSource({
        store: new ArrayStore({
          data: null,
          key: "ID"
        })
      }),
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
          caption: "Feature",
          dataField: "FEATURE",
          dataType: "string",
          visible: true,
          width: "160px"
        },
        {
          visibleIndex: 2,
          caption: "Feature Adı",
          dataField: "FEATUREAD",
          dataType: "string",
          visible: true,
          width: "560px"
        },
        {
          visibleIndex: 3,
          dataField: "ACTION_01",
          caption: "İşlem",
          dataType: "string",
          width: 70,
          visible: true,
          fixed: false,
          cellTemplate: "template2"
        },
        {
          visibleIndex: 4,
          caption: "Option Kodu",
          dataField: "OPTIONKOD",
          dataType: "string",
          visible: true,
          width: "160px"
        },
        {
          visibleIndex: 5,
          caption: "Option Adı",
          dataField: "OPTIONAD",
          dataType: "string",
          visible: true
        },
        {
          visibleIndex: 6,
          dataField: "ACTION_02",
          caption: "İşlem",
          dataType: "string",
          width: 70,
          visible: true,
          fixed: true,
          fixedPosition: "right",
          cellTemplate: "template3"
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
        RNOT2: "",
        NAVLUN: 0,
        SIGORTA: 0,
        ISKONTO: 0,
        KARGO: 0,
        VADE: 0,
        GECERLILIK: moment(new Date()).format("DD/MM/YYYY")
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
          B_OR_FIYAT_1: 0,
          KUR: 0,
          PRICEUNIT_1: "",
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
      popupAdd: false,
      popupAdd1: false,
      popupAdd2: false,
      siparisSecPopup: false,
      popupacilandata: null,
      popupacilandata2: null,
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
      aktifPopupAc: false,
      yazdirPopup: false,
      selectedLogo: "",
      refnum01: 0,
      refnum02: 0,
      refnum03: 0,
      reftext01: "",
      reftext02: "",
      reftext03: "",
      parabirimi: ""
    };
  },

  methods: {
    //yazdırma popup açarken alan temizliyorum
    async yazdirPopupAktif() {
      this.yazdirPopup = true;
      this.reftext01 = "";
      this.reftext02 = "";
      this.reftext03 = "";
      this.parabirimi = "";
      this.refnum01 = 0;
      this.refnum02 = 0;
      this.refnum03 = 0;
    },
    // Popup içinde kaydet butonu aynı işlev ile ama popup kapatmalı
    async popupKaydet() {
      this.yazdirPopup = false;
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
          B_OR_FIYAT_1: or.B_OR_FIYAT_1,
          KUR: or.KUR,
          PRICEUNIT_1: or.PRICEUNIT_1,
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
        NAVLUN: this.TEKL40E.NAVLUN,
        SIGORTA: this.TEKL40E.SIGORTA,
        ISKONTO: this.TEKL40E.ISKONTO,
        KARGO: this.TEKL40E.KARGO,
        VADE: this.TEKL40E.VADE,
        GECERLILIK: this.TEKL40E.GECERLILIK,

        data: req
      };

      var jsonconvert = JSON.stringify(jsonmodel);

      var request = {
        FunctionName: "YeniTeklifOlustur2",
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
        queryKey: "FoSatisEvraklariGetirTeklif"
      };
      var response = await this.$http.post(
        "v1/Dynamic/GetQueryReplaceData",
        this.kriterler1
      );
      this.tumSiparislerGelen = JSON.parse(response.data.data.dataJson);

      // Sorgudan Data Geldi
    },
    kopyalaClick(data) {
      var yeniSatir = JSON.parse(JSON.stringify(data));

      var d = new Date().getTime();
      if (
        typeof performance !== "undefined" &&
        typeof performance.now === "function"
      ) {
        d += performance.now(); //use high-precision timer if available
      }

      var newGuid = "xxxxxxxx".replace(/[xy]/g, function(c) {
        var r = (d + Math.random() * 16) % 16 | 0;
        d = Math.floor(d / 16);
        return (c === "x" ? r : (r & 0x3) | 0x8).toString(16);
      });
      yeniSatir.ID = newGuid;
      yeniSatir.SRNUM = "";

      this.dataSource
        .store()
        .insert(yeniSatir)
        .then(() => this.dataSource.reload());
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
    async secilenOzellikleriEkle() {
      var data = this.$refs["Detay1Gridi"].instance
        .getDataSource()
        .store()
        ._array.filter(s => s.OPTIONKOD == "" || s.OPTIONKOD == undefined);

      if (data.length > 0) {
        // this.$vs.dialog({
        //   color: "danger",
        //   title: "Hata",
        //   text: "Lütfen tüm seçenekleri doldurunuz.!",
        //   acceptText: "Kapat",
        //   accept: null,
        // });
        // return;
      }

      var dataoption = this.$refs["Detay1Gridi"].instance
        .getDataSource()
        .store()
        ._array.filter(s => s.OPTIONKOD !== "" && s.OPTIONKOD !== undefined);

      var orgu = "";
      dataoption.forEach(or => {
        if (orgu !== "") {
          orgu = orgu + " / ";
        }
        orgu = orgu + or.OPTIONAD;
      });

      var jsonmodel = {
        data: dataoption
      };

      var jsonconvert = JSON.stringify(jsonmodel);

      var request = {
        FunctionName: "FoOlustur",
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
          this.$refs["DetayGridi"].instance
            .getDataSource()
            ._items.forEach(or => {
              if (or.ID == this.popupacilandata.data.ID) {
                or.FOKOD = response.data;
                or.FOACIKLAMA = orgu;
              }
            });

          this.$refs["DetayGridi"].instance.getDataSource().load();
          this.popupAdd1 = false;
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
    async optionSilmeClick(data) {
      this.$refs["Detay1Gridi"].instance.getDataSource()._items.forEach(or => {
        if (or.ID == data.data.ID) {
          or.OPTIONKOD = "";
          or.OPTIONAD = "";
        }
      });

      this.$refs["Detay1Gridi"].instance.getDataSource().load();
    },
    async optionSecimClick(data) {
      this.popupacilandata2 = data;

      this.popupAdd2 = true;

      this.$vs.loading();
      this.kriterler1 = {
        metin1: this.popupacilandata.data.KOD,
        metin2: data.data.FEATURE,
        queryKey: "FeatureNoOptionGetirKlasik"
      };

      var response = await this.$http.post(
        "v1/Dynamic/GetQueryReplaceData",
        this.kriterler1
      );

      if (response !== null) {
        this.dataSourceDetay2 = JSON.parse(response.data.data.dataJson);
      } else {
        this.dataSourceDetay2 = new DataSource({
          store: new ArrayStore({
            data: null,
            key: "ID"
          })
        });
      }

      this.$vs.loading.close();
    },
    async foSecim(data) {
      this.popupAdd1 = true;

      this.popupacilandata = data;
      this.$vs.loading();
      if (data.data.FOKOD == "" || data.data.FOKOD == undefined) {
        this.kriterler1 = {
          metin1: data.data.KOD,
          queryKey: "FeatureSecenekleriniGetirGruplaKasik"
        };
        var response = await this.$http.post(
          "v1/Dynamic/GetQueryReplaceData",
          this.kriterler1
        );
        if (response !== null) {
          this.dataSourceDetay1 = JSON.parse(response.data.data.dataJson);
        } else {
          this.dataSourceDetay1 = new DataSource({
            store: new ArrayStore({
              data: null,
              key: "ID"
            })
          });
        }
      } else {
        this.kriterler0 = {
          metin1: data.data.KOD,
          queryKey: "FeatureSecenekleriniGetirGruplaKasik"
        };
        var response = await this.$http.post(
          "v1/Dynamic/GetQueryReplaceData",
          this.kriterler0
        );

        var res = JSON.parse(response.data.data.dataJson);

        this.kriterler1 = {
          metin1: data.data.FOKOD,
          queryKey: "FeatureSecenekleriniGetirGruplaKasikFull"
        };
        var response0 = await this.$http.post(
          "v1/Dynamic/GetQueryReplaceData",
          this.kriterler1
        );

        var res0 = JSON.parse(response0.data.data.dataJson);

        res.forEach(or => {
          var fobul = res0.filter(x => x.FEATURE == or.FEATURE);
          if (fobul.length > 0) {
            or.OPTIONKOD = fobul[0].OPTIONKOD;
            or.OPTIONAD = fobul[0].OPTIONAD;
          }
        });

        if (res !== null) {
          this.dataSourceDetay1 = res;
        } else {
          this.dataSourceDetay1 = new DataSource({
            store: new ArrayStore({
              data: null,
              key: "ID"
            })
          });
        }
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
      return row.SF_MIKTAR * row.B_OR_FIYAT_1;
    },
    tlTutarHesapla(row) {
      return row.SF_MIKTAR * row.B_OR_FIYAT_1 * row.KUR;
    },
    iskontoluTutarHesapla(row) {
      return row.SF_MIKTAR * row.B_OR_FIYAT_1 - row.OR_TISKONTO_1;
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
        queryKey: "UrunkodAdSourceTeklif"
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
          B_OR_FIYAT_1: or.B_OR_FIYAT_1,
          KUR: or.KUR,
          PRICEUNIT_1: or.PRICEUNIT_1,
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
        NAVLUN: this.TEKL40E.NAVLUN,
        SIGORTA: this.TEKL40E.SIGORTA,
        ISKONTO: this.TEKL40E.ISKONTO,
        KARGO: this.TEKL40E.KARGO,
        VADE: this.TEKL40E.VADE,
        GECERLILIK: this.TEKL40E.GECERLILIK,

        data: req
      };

      var jsonconvert = JSON.stringify(jsonmodel);

      var request = {
        FunctionName: "YeniTeklifOlustur2",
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
          metin1: "TEKL40E",
          queryKey: "SonEvrakNoGetirTeklif"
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
          metin1: "TEKL40E",
          queryKey: "IlkEvrakNoGetirTeklif"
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
          metin1: "TEKL40E WHERE",
          metin2: evrakno,
          queryKey: "BirOncekiEvrakNoGetirTeklif"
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
          metin1: "TEKL40E WHERE",
          metin2: evrakno,
          queryKey: "BirSonrakiEvrakNoGetirTeklif"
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
          queryKey: "40ETeklifBilgileriniGetir"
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
        //
        this.TEKL40E.NAVLUN = degerE[0].NAVLUN;
        this.TEKL40E.SIGORTA = degerE[0].SIGORTA;
        this.TEKL40E.ISKONTO = degerE[0].ISKONTO;
        this.TEKL40E.KARGO = degerE[0].KARGO;
        this.TEKL40E.VADE = degerE[0].VADE;
        this.TEKL40E.GECERLILIK = degerE[0].GECERLILIK;

        this.kriterler1 = {
          metin1: this.TEKL40E.EVRAKNO,
          queryKey: "40TTeklifBilgileriniGetir"
        };
        var response = await this.$http.post(
          "v1/Dynamic/GetQueryReplaceData",
          this.kriterler1
        );

        var degerT = JSON.parse(response.data.data.dataJson);

        degerT.forEach(or => {
          or.LINK =
            "https://document.d7ksuper.com/Dokuman/StokKartı/ALASKA/DOLAPLAR/" +
            or.KOD.trim() +
            ".jpg";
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
          AD: this.secilenUrun.KOD2,
          SF_MIKTAR: 0,
          SF_SF_UNIT: this.secilenUrun.IUNIT,
          B_OR_FIYAT_1: this.secilenUrun.B_OR_FIYAT_1,
          KUR: 0,
          PRICEUNIT_1: this.secilenUrun.PRICEUNIT_1,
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
    async yazdirProforma(selectedLogo) {
      await this.evrakYazdir();
    },
    async evrakYazdir() {
      if (this.dataSource.store()._array == 0) {
        this.$vs.notify({
          title: "Hata",
          text: "Yazdırılacak Satır Mevcut Değil !",
          color: "danger",
          position: "top-center"
        });
        return;
      }
      if (this.refnum01 > 0) {
        if (this.reftext01 == "") {
          this.$vs.notify({
            title: "Hata",
            text: "1.Özel Değer Alanı Girilmedi",
            color: "danger",
            position: "top-center"
          });
          return;
        }
      }
      if (this.refnum02 > 0) {
        if (this.reftext02 == "") {
          this.$vs.notify({
            title: "Hata",
            text: "3.Özel Değer Alanı Girilmedi",
            color: "danger",
            position: "top-center"
          });
          return;
        }
      }
      if (this.refnum03 > 0) {
        if (this.reftext03 == "") {
          this.$vs.notify({
            title: "Hata",
            text: "3.Özel Değer Alanı Girilmedi",
            color: "danger",
            position: "top-center"
          });
          return;
        }
      }
      var etiket = await this.etiketGetir("AlaskaProformaEng");

      var printContent = await this.icyazdir(etiket.labelData);
      this.yazdirPopup = false;

      var disp_setting =
        "toolbar=no,location=no,directories=no,menubar=no, scrollbars=no,width=1000, height=1000";
      var myWindow = window.open("", "", disp_setting);
      myWindow.document.open();
      myWindow.document.write(printContent);
      myWindow.document.close();
      myWindow.focus();
    },
    async icyazdir(etiket) {
      var satirlar = this.dataSource.store()._array;

      etiket = etiket.replaceAll("@LOGO", this.selectedLogo);
      var yenisatir = "";
      var formSatir = [];
      var toplamTutar = 0; // Satır Toplamlarını alıyorum
      satirlar.forEach(s => {
        // Satır Toplamlarını alıyorum
        toplamTutar = s.B_OR_FIYAT_1 * s.SF_MIKTAR + toplamTutar;

        yenisatir =
          " <tr ><th style='text-align: left;'>@REF01</th><th style='text-align: left;'>@REF02</th><th style='text-align: left;'>@REF03</th><th style='text-align: left;'>@REF04</th><th style='text-align: left;'>@REF05</th><th style='text-align: left;'>@REF06</th><th style='text-align: left;font-size:7px'>@REF07</th><th style='text-align: center;'>@REF08</th><th style='text-align: center;'>@REF09</th><th style='text-align: left;'>@REF10</th><th style='text-align: right;'>@REF11</th><th style='text-align: center;'>@REF13</th><th style='text-align: right;'>@REF12</th></tr>";
        yenisatir = yenisatir.replaceAll("@REF01", s.AD);
        yenisatir = yenisatir.replaceAll("@REF02", s.SGK_1);
        yenisatir = yenisatir.replaceAll("@REF03", s.SGK_2);
        yenisatir = yenisatir.replaceAll("@REF04", s.SGK_3);
        yenisatir = yenisatir.replaceAll("@REF05", s.REFTEXT01);
        yenisatir = yenisatir.replaceAll("@REF06", s.REFTEXT02);
        yenisatir = yenisatir.replaceAll("@REF07", s.NOTES);
        yenisatir = yenisatir.replaceAll(
          "@REF08",
          "<img src=https://document.d7ksuper.com/Dokuman/StokKartı/ALASKA/TEKNIK/" +
            s.KOD.trim() +
            '.jpg alt="" style="margin: 0px;width: 60px;height: 60px;">'
        );
        yenisatir = yenisatir.replaceAll(
          "@REF09",
          "<img src=https://document.d7ksuper.com/Dokuman/StokKartı/ALASKA/DOLAPLAR/" +
            s.KOD.trim() +
            '.jpg alt="" style="margin: 0px;width: 60px;height: 60px;">'
        );
        yenisatir = yenisatir.replaceAll("@REF10", s.SF_MIKTAR);
        yenisatir = yenisatir.replaceAll("@REF11", s.B_OR_FIYAT_1);
        yenisatir = yenisatir.replaceAll(
          "@REF12",
          s.SF_MIKTAR * s.B_OR_FIYAT_1
        );
        yenisatir = yenisatir.replaceAll("@REF13", s.PRICEUNIT_1);

        formSatir.push(yenisatir);
      });

      formSatir = formSatir.toString().replaceAll(",", "");
      etiket = etiket.replaceAll("@YeniSatir", formSatir);
      etiket = etiket.replaceAll("@EVRAKNO", this.TEKL40E.EVRAKNO);
      etiket = etiket.replaceAll("@PTARIH", this.TEKL40E.TARIH);
      etiket = etiket.replaceAll("@TESTARIH", satirlar[0].RTESTARIH);
      etiket = etiket.replaceAll("@MUSTERI", this.secilenMusteri.AD);
      var yuklemeSekli = "";
      this.gk_1_leri.forEach(s => {
        if (s.KOD.trim() == this.TEKL40E.GK_1.trim()) {
          yuklemeSekli = s.AD;
        }
      });
      etiket = etiket.replaceAll("@YUKLEME", yuklemeSekli);
      etiket = etiket.replaceAll("@LOGO", satirlar[0].LINK);
      // hesap Yapımı

      var geneltoplamtutar = 0;
      geneltoplamtutar = Number(toplamTutar);
      // iskonto yüzdelik hesabı
      geneltoplamtutar =
        geneltoplamtutar -
        (Number(this.TEKL40E.ISKONTO) * geneltoplamtutar) / 100;
      var iskontoluTutar = 0;
      iskontoluTutar = Number(geneltoplamtutar);
      iskontoluTutar = await this.formatPrice(iskontoluTutar);
      etiket = etiket.replaceAll("@DTOPLAM", iskontoluTutar);

      geneltoplamtutar = Number(this.TEKL40E.SIGORTA) + geneltoplamtutar;
      geneltoplamtutar = Number(this.TEKL40E.KARGO) + geneltoplamtutar;
      geneltoplamtutar = Number(this.TEKL40E.NAVLUN) + geneltoplamtutar;
      geneltoplamtutar = Number(this.refnum01) + geneltoplamtutar;
      geneltoplamtutar = Number(this.refnum02) + geneltoplamtutar;
      geneltoplamtutar = Number(this.refnum03) + geneltoplamtutar;
      //
      var refnum01 = await this.formatPrice(this.refnum01);
      var refnum02 = await this.formatPrice(this.refnum02);
      var refnum03 = await this.formatPrice(this.refnum03);
      //
      etiket = etiket.replaceAll("@REFNUM01", refnum01);
      etiket = etiket.replaceAll("@REFNUM02", refnum02);
      etiket = etiket.replaceAll("@REFNUM03", refnum03);
      etiket = etiket.replaceAll("@REFTEXT01", this.reftext01);
      etiket = etiket.replaceAll("@REFTEXT02", this.reftext02);
      etiket = etiket.replaceAll("@REFTEXT03", this.reftext03);

      //
      var sigorta = await this.formatPrice(this.TEKL40E.SIGORTA);
      var iskonto = "% " + this.TEKL40E.ISKONTO;
      var kargo = await this.formatPrice(this.TEKL40E.KARGO);
      var navlun = await this.formatPrice(this.TEKL40E.NAVLUN);
      etiket = etiket.replaceAll("@ISKONTO", iskonto);
      etiket = etiket.replaceAll("@SIGORTA", sigorta);
      etiket = etiket.replaceAll("@CARGO", kargo);
      etiket = etiket.replaceAll("@NAVLUN", navlun);

      //Satır toplamlarını
      toplamTutar = await this.formatPrice(toplamTutar);
      geneltoplamtutar = await this.formatPrice(geneltoplamtutar);
      etiket = etiket.replaceAll("@TOPLAM", toplamTutar);
      etiket = etiket.replaceAll("@GTOPLAM", geneltoplamtutar);
      etiket = etiket.replaceAll("@VADE", this.TEKL40E.VADE);
      etiket = etiket.replaceAll("@GECERLILIK", this.TEKL40E.GECERLILIK);
      etiket = etiket.replaceAll("@PARA", this.parabirimi);

      return etiket;
    },
    async etiketGetir(selectedEtiket) {
      var response = await this.$http.get(
        "v1/User/GetLabel?key=" + selectedEtiket
      );
      if (response.status == 200) {
        var etiketMetni = response.data.data;
        return etiketMetni;
      } else {
        return "HATA";
      }
    },
    formatPrice(tutar) {
      var formatter = new Intl.NumberFormat("en-US", {
        style: "currency",
        currency: "USD",
        minimumFractionDigits: 2
      });
      var send = formatter.format(tutar);
      send = send.replace("$", "");
      return send;
    }
  },

  created() {
    this.getgk_1_leri(null);
    this.getParaBirimleri();
    this.getSgk1leri();
    this.getSgk2leri();
    this.getSgk3leri();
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

.dx-datagrid-revert-tooltip .dx-revert-button {
  display: none;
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
#gridContainerId {
  height: 600px;
}
</style>




