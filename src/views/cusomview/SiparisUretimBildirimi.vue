<template>
  <div id="siparis-uretim-bildirimi-page">
    <div class="siparis-uretim-align-block">
      <div class="siparis-uretim-header-row">
        <div class="siparis-uretim-nav-col">
          <div class="vx-row siparis-uretim-kriter-row">
            <div class="vx-col w-full sm:w-6/12">
              <span class="kriter-label kriter-label--spacer" aria-hidden="true">&nbsp;</span>
              <vs-button
                color="orange"
                icon="icon-chevrons-left"
                icon-pack="feather"
                class="w-full siparis-uretim-nav-btn"
                @click="IlkEvrakaGit"
              ></vs-button>
            </div>
            <div class="vx-col w-full sm:w-6/12">
              <span class="kriter-label kriter-label--spacer" aria-hidden="true">&nbsp;</span>
              <vs-button
                color="orange"
                icon="icon-chevrons-right"
                icon-pack="feather"
                class="w-full siparis-uretim-nav-btn"
                @click="SonEvrakaGit"
              ></vs-button>
            </div>
          </div>
          <div class="vx-row siparis-uretim-kriter-row">
            <div class="vx-col w-full sm:w-6/12">
              <span class="kriter-label kriter-label--spacer" aria-hidden="true">&nbsp;</span>
              <vs-button
                color="#ff7c00"
                icon="icon-chevron-left"
                icon-pack="feather"
                class="w-full siparis-uretim-nav-btn"
                @click="BirOncekiEvrakaGit"
              ></vs-button>
            </div>
            <div class="vx-col w-full sm:w-6/12">
              <span class="kriter-label kriter-label--spacer" aria-hidden="true">&nbsp;</span>
              <vs-button
                color="#ff7c00"
                icon="icon-chevron-right"
                icon-pack="feather"
                class="w-full siparis-uretim-nav-btn"
                @click="BirSonrakiEvrakaGit"
              ></vs-button>
            </div>
          </div>
        </div>
        <div class="siparis-uretim-form-col siparis-uretim-form-col--mid">
          <div class="vx-row siparis-uretim-kriter-row">
            <div class="vx-col w-full lg:w-6/12 siparis-uretim-kriter-field">
              <label class="kriter-label">Sipariş No</label>
              <div class="kriter-input-wrap kriter-input-wrap--readonly">
                <vs-input
                  disabled
                  class="w-full kriter-input"
                  v-model="STOK40E.EVRAKNO"
                />
              </div>
            </div>
            <div class="vx-col w-full lg:w-1/12 siparis-uretim-list-btn-col">
              <span class="kriter-label kriter-label--spacer" aria-hidden="true">&nbsp;</span>
              <vs-button
                color="success"
                icon="icon-list"
                icon-pack="feather"
                class="w-full siparis-uretim-list-btn"
                @click="sipGetir()"
              ></vs-button>
            </div>
            <div class="vx-col w-full lg:w-5/12 siparis-uretim-kriter-field">
              <label class="kriter-label">Tarih</label>
              <div class="kriter-input-wrap kriter-input-wrap--readonly">
                <vs-input
                  disabled
                  class="w-full kriter-input"
                  v-model="STOK40E.TARIHG"
                />
              </div>
            </div>
          </div>
          <div class="vx-row siparis-uretim-kriter-row">
            <div class="vx-col w-full siparis-uretim-kriter-field">
              <label class="kriter-label">Müşteri</label>
              <div class="kriter-input-wrap kriter-input-wrap--readonly">
                <vs-input
                  v-model="secilenMusteri.AD"
                  disabled
                  class="w-full kriter-input"
                  autocomplete="nope"
                />
              </div>
            </div>
          </div>
        </div>
        <div class="siparis-uretim-form-col siparis-uretim-form-col--notes">
          <div class="siparis-uretim-notes-row">
            <div class="siparis-uretim-note-field">
              <label class="kriter-label">Not1</label>
              <vs-textarea
                v-model="STOK40E.SIPLEILGILINOTLAR_1"
                height="90px"
                class="w-full siparis-uretim-not-textarea"
                disabled
              />
            </div>
            <div class="siparis-uretim-note-field">
              <label class="kriter-label">Not2</label>
              <vs-textarea
                v-model="STOK40E.SIPLEILGILINOTLAR_2"
                class="w-full siparis-uretim-not-textarea"
                disabled
                height="90px"
              />
            </div>
            <div class="siparis-uretim-tart-col" v-if="masaustu == true">
              <div class="siparis-uretim-kriter-field">
                <label class="kriter-label">Tartım Sonucu</label>
                <div class="kriter-input-wrap kriter-input-wrap--readonly">
                  <vs-input
                    disabled
                    v-model="tartimSonucu"
                    color="danger"
                    class="w-full kriter-input"
                  />
                </div>
              </div>
              <div class="siparis-uretim-tart-btn-wrap">
                <span class="kriter-label kriter-label--spacer" aria-hidden="true">&nbsp;</span>
                <vs-button
                  color="danger"
                  class="w-full siparis-uretim-tart-btn"
                  @click="tart()"
                  >Tart</vs-button
                >
              </div>
            </div>
          </div>
        </div>
      </div>

      <div ref="gridWrapper" class="siparis-uretim-grid-wrap siparis-uretim-grid-section">
          <DxDataGrid
            ref="mainGrid"
            :data-source="dataSource"
            :columns="columns"
            width="100%"
            :show-borders="true"
            :remote-operations="false"
            column-resizing-mode="widget"
            :column-min-width="50"
            :column-auto-width="true"
            :row-alternation-enabled="true"
            :show-row-lines="true"
            :allow-column-reordering="true"
            :allow-column-resizing="true"
            :selected-row-keys="selectedItemKeys"
            @selection-changed="selectionChanged"
            :height="gridHeight"
            @cell-prepared="onCellPrepared"
            @context-menu-preparing="onContextMenuPreparing"
          >
            <DxEditing
              :allow-updating="false"
              :allow-adding="false"
              :allow-deleting="false"
              mode="cell"
            />
            <DxFilterPanel :visible="true" />
            <DxFilterRow :visible="true" />
            <DxColumnFixing :enabled="true" />
            <DxPaging :enabled="false" />
            <DxStateStoring
              :enabled="true"
              type="custom"
              storage-key="siparis-uretim-bildirimi-grid"
              :customSave="saveLayout"
            />
            <template #stokTemplate="{ data }">
              <div class="flex flex-wrap">
                <div class="vx-row">
                  <div class="vx-col w-full" v-if="butonyetkiBilgisi == 'yok'">
                    <vx-tooltip text="Üretim Bildir" position="top">
                      <vs-button
                        color="danger"
                        @click="urtBildir(data.data)"
                        style="
                          padding: 0.2rem 2rem !important;
                          padding-left: 0px !important;
                          width: 40px;
                        "
                      >
                        <vs-avatar
                          style="height: 100%"
                          icon-pack="feather"
                          icon="icon-plus"
                        />
                      </vs-button>
                    </vx-tooltip>
                  </div>
                  <div class="vx-col w-full" v-if="butonyetkiBilgisi == 'var'">
                    <vx-tooltip text="Üretim Bildir" position="top">
                      <vs-button
                        color="success"
                        @click="urtBildirYeni(data.data)"
                        style="
                          padding: 0.2rem 2rem !important;
                          padding-left: 0px !important;
                          width: 40px;
                        "
                      >
                        <vs-avatar
                          style="height: 100%"
                          icon-pack="feather"
                          icon="icon-plus"
                        />
                      </vs-button>
                    </vx-tooltip>
                  </div>
                </div>
              </div>
            </template>

            <template #KartTemplate="{ data }">
              <div class="flex flex-wrap">
                <div class="vx-row">
                  <div class="vx-col w-full sm:w-6/12">
                    <vx-tooltip text="Palet Etiketi" position="top">
                      <vs-button
                        color="success"
                        @click="yazdir(data.data)"
                        style="
                          padding: 0.2rem 2rem !important;
                          padding-left: 0px !important;
                          width: 40px;
                        "
                      >
                        <vs-avatar
                          style="height: 100%"
                          icon-pack="feather"
                          icon="icon-printer"
                        />
                      </vs-button>
                    </vx-tooltip>
                  </div>
                  <div class="vx-col w-full sm:w-6/12">
                    <vx-tooltip text="Koli Etiketi" position="top">
                      <vs-button
                        v-if="manuelEtiketYazdir == false"
                        color="warning"
                        @click="koliyazdir(data.data)"
                        style="
                          padding: 0.2rem 2rem !important;
                          padding-left: 0px !important;
                          width: 40px;
                        "
                      >
                        <vs-avatar
                          style="height: 100%"
                          icon-pack="feather"
                          icon="icon-printer"
                        />
                      </vs-button>
                      <vs-button
                        v-if="manuelEtiketYazdir == true"
                        color="danger"
                        @click="manuelEtiketSelect(data.data)"
                        style="
                          padding: 0.2rem 2rem !important;
                          padding-left: 0px !important;
                          width: 40px;
                        "
                      >
                        <vs-avatar
                          style="height: 100%"
                          icon-pack="feather"
                          icon="icon-printer"
                        />
                      </vs-button>
                    </vx-tooltip>
                  </div>
                </div>
              </div>
            </template>
          </DxDataGrid>
      </div>
    </div>

      <vs-popup
        class="holamundo"
        title="Üretim Bildirim Ekranı B"
        :active.sync="popupAdd"
        style="z-index: 10 !important"
      >
        <div class="vx-row mt-4" v-if="sktYetkisi == 'var'">
          <div class="vx-col w-full lg:w-3/12">
            <label>Üretim Tarihi</label>
            <datepicker
              v-model="urtSktModel.urtTarih"
              :language="languages.tr"
              :format="format"
              monday-first
              @input="changeDateUrt()"
            ></datepicker>
          </div>
          <div class="vx-col w-full lg:w-3/12 mt-3">
            <vs-input-number
              class="mt-5"
              label="Raf Ömrü (Ay):"
              color="danger"
              v-model="urtSktModel.rafOmru"
              @input="changeDate()"
            />
          </div>
          <div class="vx-col w-full lg:w-3/12">
            <label>Son Kullanma Tarihi</label>
            <datepicker
              v-model="urtSktModel.sktTarih"
              :language="languages.tr"
              :format="format"
              monday-first
            ></datepicker>
          </div>
          <vs-divider></vs-divider>
        </div>
        <div class="vx-row mt-5">
          <div class="vx-col w-full lg:w-6/12">
            <label>Ürün Deposu</label>
            <vs-select
              autocomplete
              class="selectExample"
              v-model="urunDepo"
              width="100%"
            >
              <vs-select-item
                :key="index"
                :value="item"
                :text="item.KOD + ' - ' + item.AD"
                v-for="(item, index) in urundepolar"
              />
            </vs-select>
          </div>
          <div class="vx-col w-full lg:w-6/12">
            <label>İmalat Depolar</label>
            <vs-select
              autocomplete
              class="selectExample"
              v-model="imalatDepo"
              width="100%"
            >
              <vs-select-item
                :key="index"
                :value="item"
                :text="item.KOD + ' - ' + item.AD"
                v-for="(item, index) in imalatdepolar"
              />
            </vs-select>
          </div>
        </div>
        <div class="vx-row" style="margin-top: 10px">
          <div class="vx-col w-full lg:w-12/12">
            <div class="vx-row">
              <div class="vx-col w-full lg:w-4/12">
                <vs-input
                  disabled
                  v-model="selectedRow.KOD"
                  label="Ürün Kod"
                  class="w-full"
                />
              </div>
              <div class="vx-col w-full lg:w-8/12">
                <vs-input
                  disabled
                  v-model="selectedRow.AD"
                  label="Ürün Ad"
                  class="w-full"
                />
              </div>
            </div>
          </div>
        </div>

        <div class="vx-row mt-4">
          <div class="vx-col w-full lg:w-3/12">
            <vs-input
              class="w-full"
              type="number"
              :disabled="masaustu == true || musteriBazliKontrol == true"
              v-model="request.paketMiktar"
              :max="10"
              label="Paket Miktarı"
            />
            <label>10 Palet/Koli vb.</label>
          </div>
          <div class="vx-col w-full lg:w-3/12">
            <vs-input
              class="w-full"
              type="number"
              v-model="request.paketIcerikMiktar"
              label="Paket İçerik Miktarı"
            />
          </div>
          <div class="vx-col w-full lg:w-3/12">
            <vs-input
              class="w-full"
              type="number"
              v-model="toplamMik"
              disabled
              label="Toplam Miktar"
            />
          </div>
          <div class="vx-col w-full lg:w-3/12">
            <vs-input
              v-model="selectedRow.SF_SF_UNIT"
              disabled
              label="Birim"
              class="w-full"
            />
          </div>
        </div>

        <div class="vx-row">
          <div class="vx-col lg:w-4/12">
            <vs-select
              autocomplete
              label="Vardiya"
              class="w-full"
              v-model="seciliVardiya"
              :options="vardiyalar"
              v-if="vardiyaZorunlu == 'EVET'"
            >
              <vs-select-item
                :key="index"
                :value="item.AD"
                :text="item.AD"
                v-for="(item, index) in vardiyalar"
              />
            </vs-select>
          </div>
          <div class="vx-col lg:w-4/12" v-if="operatorSecimVarmi === true">
            <label>Personel Seç</label>
            <vs-select
              autocomplete
              class="selectExample w-full"
              v-model="request.personelKod"
            >
              <vs-select-item
                :key="index"
                :value="item.KOD"
                :text="item.KOD + ' - ' + item.AD"
                v-for="(item, index) in getUsers"
              />
            </vs-select>
          </div>
          <div class="vx-col lg:w-4/12" v-else></div>
          <div class="vx-col lg:w-4/12">
            <vs-button
              color="success"
              style="margin-bottom: 20px"
              icon-pack="feather"
              icon="icon-plus"
              class="w-full mt-5"
              @click="urtKaydet()"
              >Kaydet
            </vs-button>
          </div>
        </div>
      </vs-popup>
      <vs-popup
        fullscreen
        title="Sipariş Seç"
        :active.sync="siparisSecPopup"
        style="z-index: 9 !important"
      >
        <div class="vx-row" style="z-index: 9 !important">
          <div class="vx-col w-full" style="z-index: 9 !important">
            <DxDataGrid
              
              :data-source="ListSource"
              :show-borders="true"
              :remote-operations="false"
              :column-min-width="100"
              :selected-row-keys="selectedItemKeys"
              :show-row-lines="true"
              :word-wrap-enabled="false"
              @cell-prepared="onCellPreparedPopUp"
            >
              <DxEditing :allow-adding="false" mode="cell" :use-icons="true" />

              <DxPager
                :show-page-size-selector="true"
                allowed-page-sizes="20"
                :show-info="true"
              />
              <DxHeaderFilter :visible="false" style="z-index: 11 !important" />
              <DxFilterRow :visible="true" style="z-index: 11 !important" />
              <DxFilterPanel :visible="false" style="z-index: 11 !important" />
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
                data-field="CHSIPNO"
                caption="Müşterini Sip. No"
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
              <DxColumn
                :width="120"
                :fixed="true"
                fixedPosition="right"
                cellTemplate="template"
              ></DxColumn>

              <template #template="{ data }">
                <div class="vx-row">
                  <div class="vx-col lg:w-6/12">
                    <vs-button
                      style="
                        padding: 0.15rem 2rem !important;
                        padding-left: 0px !important;
                        width: 40px;
                      "
                      color="success"
                      @click="siparisAc(data.data)"
                    >
                      <vx-tooltip
                        text="Sipariş Aç"
                        style="text-align: center; margin: auto"
                      >
                        <vs-avatar
                          style="height: 100%"
                          icon-pack="feather"
                          icon="icon-check"
                        />
                      </vx-tooltip>
                    </vs-button>
                  </div>
                  <div class="vx-col lg:w-6/12">
                    <vs-button
                      style="
                        padding: 0.1rem 2rem !important;
                        padding-left: 0px !important;
                        width: 40px;
                      "
                      color="warning"
                      @click="siparisDetay(data.data)"
                    >
                      <vx-tooltip
                        text="Sipariş Detay"
                        style="text-align: center; margin: auto"
                      >
                        <vs-avatar
                          style="height: 100%"
                          icon-pack="feather"
                          icon="icon-eye"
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
        title="Sipariş Detay"
        :active.sync="detayPopup"
        style="z-index: 90 !important; background-color: grey"
      >
        <div class="vx-row" style="z-index: 90 !important">
          <div class="vx-col w-full" style="z-index: 90 !important">
            <DxDataGrid 
              :data-source="DetaySource"
              :show-borders="true"
              :remote-operations="false"
              :column-min-width="100"
              :selected-row-keys="selectedItemKeys"
              :show-row-lines="true"
              :word-wrap-enabled="true"
            >
              <DxEditing :allow-adding="false" mode="cell" :use-icons="true" />

              <DxPager
                :show-page-size-selector="true"
                allowed-page-sizes="20"
                :show-info="true"
              />
              <DxHeaderFilter :visible="true" />
              <DxFilterRow :visible="true" />
              <DxFilterPanel :visible="true" />
              <DxColumn
                :width="180"
                data-field="KOD"
                caption="Stok Kodu"
                :allow-editing="false"
                :visible="true"
              >
              </DxColumn>

              <DxColumn
                data-field="AD"
                caption="Stok Adı"
                :allow-editing="false"
              />
              <DxColumn
                cssClass="ColumnsColor"
                data-field="NOTE0"
                caption="Açıklama"
                :allow-editing="false"
              />
              <DxColumn
                cssClass="ColumnsColor"
                :width="120"
                data-field="SF_MIKTAR"
                caption="Miktar"
                alignment="right"
                format="#,##0.###"
                data-type="number"
              ></DxColumn>
              <DxColumn
                :width="120"
                data-field="KAPANAN"
                caption="Sevk Miktar"
                alignment="right"
                format="#,##0.###"
                data-type="number"
                :allow-editing="false"
              ></DxColumn>
              <DxColumn
                :width="120"
                data-field="URTMIKTAR"
                caption="Üretim Miktarı"
                alignment="right"
                format="#,##0.###"
                data-type="number"
                :allow-editing="false"
              ></DxColumn>
              <DxColumn
                cssClass="ColumnsColor"
                :width="120"
                data-field="URETIMBAKIYE"
                caption="Üretim Bakiye"
                alignment="right"
                format="#,##0.###"
                data-type="number"
              ></DxColumn>
              <DxColumn
                cssClass="ColumnsColor"
                :width="120"
                data-field="SEVKBAKIYE"
                caption="Sevk Bakiye"
                alignment="right"
                format="#,##0.###"
                data-type="number"
              ></DxColumn>
            </DxDataGrid>
          </div>
        </div>
      </vs-popup>
      <vs-popup
        title="Yazdırılacak Sayfa Sayısı"
        :active.sync="sayfaSayisiPopup"
      >
        <div class="vx-row" style="z-index: 90 !important">
          <div class="vx-col w-full lg:w-4/12" style="z-index: 90 !important">
            <vs-input
              v-model="yazdırmaSayisi"
              type="number"
              label="Sayfa Sayısı"
            />
          </div>
          <div class="vx-col lg:w-4/12"></div>
          <div class="vx-col w-full lg:w-4/12" style="z-index: 90 !important">
            <vs-button
              color="success"
              style="margin-bottom: 10px;float right !important"
              icon-pack="feather"
              icon="icon-plus"
              class="w-full mt-5"
              @click="htmlAyarla()"
              >Yazdır</vs-button
            >
          </div>
        </div>
      </vs-popup>
      <vs-popup
        class="holamundo"
        title="Üretim Bildirim Ekranı A"
        :active.sync="popupAddNew"
      >
        <div class="vx-row mt-4" v-if="sktYetkisi == 'var'">
          <div class="vx-col w-full lg:w-3/12">
            <label>Üretim Tarihi</label>
            <datepicker
              v-model="urtSktModel.urtTarih"
              :language="languages.tr"
              :format="format"
              monday-first
              @input="changeDateUrt()"
            ></datepicker>
          </div>
          <div class="vx-col w-full lg:w-3/12 mt-3">
            <vs-input-number
              class="mt-5"
              label="Raf Ömrü (Ay):"
              color="danger"
              v-model="urtSktModel.rafOmru"
              @input="changeDate()"
            />
          </div>
          <div class="vx-col w-full lg:w-3/12">
            <label>Son Kullanma Tarihi</label>
            <datepicker
              v-model="urtSktModel.sktTarih"
              :language="languages.tr"
              :format="format"
              monday-first
            ></datepicker>
          </div>
          <vs-divider></vs-divider>
        </div>
        <div class="vx-row">
          <div class="vx-col w-full lg:w-6/12">
            <label>Ürün Deposu</label>
            <vs-select
              autocomplete
              class="selectExample"
              v-model="urunDepo"
              width="100%"
            >
              <vs-select-item
                :key="index"
                :value="item"
                :text="item.KOD + ' - ' + item.AD"
                v-for="(item, index) in urundepolar"
              />
            </vs-select>
          </div>
          <div class="vx-col w-full lg:w-6/12">
            <label>İmalat Depolar</label>
            <vs-select
              autocomplete
              class="selectExample"
              v-model="imalatDepo"
              width="100%"
            >
              <vs-select-item
                :key="index"
                :value="item"
                :text="item.KOD + ' - ' + item.AD"
                v-for="(item, index) in imalatdepolar"
              />
            </vs-select>
          </div>
        </div>
        <div class="vx-row mt-3">
          <div class="vx-col w-full lg:w-12/12">
            <div class="vx-row">
              <div class="vx-col w-full">
                <vs-select
                  autocomplete
                  label="Ürün Kod Ad"
                  class="w-full"
                  v-model="alternatifKod"
                >
                  <vs-select-item
                    :key="index"
                    :value="item"
                    :text="item.KOD + ' | ' + item.AD"
                    v-for="(item, index) in alternatifKodlar"
                  />
                  <!-- +' - ' +
                    ' | Sip Miktarı: ' +
                    item.SF_MIKTAR +
                    ' | Urt Miktari: ' +
                    item.URTMIKTAR +
                    ' | Urt Bakiye: ' +
                    item.URETIMBAKIYE +
                    ' | Birim: ' +
                    item.IUNIT -->
                </vs-select>
              </div>
            </div>
          </div>
        </div>

        <div class="vx-row mt-4">
          <div class="vx-col w-full lg:w-3/12">
            <vs-input
              class="w-full"
              type="number"
              :disabled="masaustu || musteriBazliKontrol"
              v-model="request.paketMiktar"
              :max="10"
              label="Paket Miktarı"
            />
            <label>10 Palet/Koli vb.</label>
          </div>
          <div class="vx-col w-full lg:w-3/12">
            <vs-input
              class="w-full"
              type="number"
              v-model="request.paketIcerikMiktar"
              label="Paket İçerik Miktarı"
            />
          </div>
          <div class="vx-col w-full lg:w-3/12">
            <vs-input
              class="w-full"
              type="number"
              v-model="toplamMik"
              disabled
              label="Toplam Miktar"
            />
          </div>
          <div class="vx-col w-full lg:w-3/12">
            <vs-input
              class="w-full"
              v-model="selectedRow.SF_SF_UNIT"
              disabled
              label="Birim"
            />
          </div>
        </div>

        <div class="vx-row mt-5">
          <div class="vx-col lg:w-4/12">
            <vs-select
              autocomplete
              label="Vardiya"
              class="w-full"
              v-model="seciliVardiya"
              :options="vardiyalar"
              v-if="vardiyaZorunlu == 'EVET'"
            >
              <vs-select-item
                :key="index"
                :value="item.AD"
                :text="item.AD"
                v-for="(item, index) in vardiyalar"
              />
            </vs-select>
          </div>
          <div class="vx-col lg:w-4/12" v-if="operatorSecimVarmi === true">
            <label>Personel Seç</label>
            <vs-select
              autocomplete
              class="selectExample w-full"
              v-model="request.personelKod"
            >
              <vs-select-item
                :key="index"
                :value="item.KOD"
                :text="item.KOD + ' - ' + item.AD"
                v-for="(item, index) in getUsers"
              />
            </vs-select>
          </div>
          <div class="vx-col lg:w-4/12" v-else></div>
          <div class="vx-col lg:w-4/12">
            <vs-button
              color="success"
              icon-pack="feather"
              icon="icon-plus"
              class="w-full mt-5"
              @click="urtKaydetNew()"
              >Kaydet</vs-button
            >
          </div>
        </div>
      </vs-popup>
      <vs-popup
        class="holamundo"
        title="Manuel Etiket Yazdır"
        :active.sync="manuelEtiketPopup"
      >
        <div class="vx-row">
          <div class="vx-col w-full lg:w-4/12">
            <label>Personel Seç</label>
            <vs-select
              autocomplete
              class="selectExample"
              v-model="manuelEtiket.PERSKOD"
              width="100%"
            >
              <vs-select-item
                :key="index"
                :value="item.KOD"
                :text="item.KOD + ' - ' + item.AD"
                v-for="(item, index) in getUsers"
              />
            </vs-select>
          </div>
          <div class="vx-col w-full lg:w-4/12">
            <label>Miktar</label>
            <vs-input
              class="w-full"
              v-model="manuelEtiket.MIKTAR"
              type="number"
            />
          </div>
          <div class="vx-col w-full lg:w-4/12"></div>
        </div>

        <div class="vx-row mt-5">
          <div class="vx-col lg:w-8/12">
            <label>Açıklama</label>
            <vs-textarea v-model="manuelEtiket.ACIKLAMA" />
          </div>

          <div class="vx-col lg:w-4/12 mt-6">
            <vs-button
              color="success"
              class="w-full mt-6"
              @click="manuelEtiketKaydet()"
              >Yazdır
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
import { FormWizard, TabContent } from "vue-form-wizard";
import "vue-form-wizard/dist/vue-form-wizard.min.css";
import { DxPopup } from "devextreme-vue/popup";
import { DxScrollView } from "devextreme-vue/scroll-view";
import DxButton from "devextreme-vue/button";
import DxCheckBox from "devextreme-vue/check-box";
import * as lang from "vuejs-datepicker/src/locale";
import "flatpickr/dist/flatpickr.css";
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
import yaziciServisi from "../../yaziciServisi";
var emitter = require("tiny-emitter/instance");
import contextMenu from "../ui-elements/MixingMenu";
import etiketServisi from "../../etiketServisi.js";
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
import { Base64 } from "js-base64";
import axios from "axios";
import DxDateBox from "devextreme-vue/date-box";
import Datepicker from "vuejs-datepicker";
import {
  setupContentAreaHeight,
  teardownContentAreaHeight,
  updateContentHeight,
} from "../dinamicviewer/dinamicContentHeight";
export default {
  props: ["url", "comp"],
  mixins: [contextMenu],
  components: {
    Datepicker,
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
    DxScrolling,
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
    DxAsyncRule,
    moment,
  },
  data() {
    return {
      format: "yyyy/MM/dd",
      kriterDateFormat: { year: "numeric", month: "2-digit", day: "2-digit" },
      gridHeight: 400,
      pageSizes: [50, 100, 200, 500],
      dataSource: new DataSource({
        store: new ArrayStore({
          data: null,
          key: "ID",
        }),
      }),
      ListSource: new DataSource({
        store: new ArrayStore({
          data: null,
          key: "ID",
        }),
      }),
      DetaySource: new DataSource({
        store: new ArrayStore({
          data: null,
          key: "ID",
        }),
      }),
      columns: [
        {
          visibleIndex: 0,
          caption: "ID",
          dataField: "ID",
          dataType: "string",
          visible: false,
        },
        {
          visibleIndex: 1,
          id: "statu",
          alignment: "center",
          caption: "A/K",
          dataField: "ACIKKAPALI",
          dataType: "string",
          visible: true,
          width: "100px",
        },

        {
          visibleIndex: 2,
          caption: "Üretim",
          dataType: "string",
          width: 60,
          visible: true,
          cellTemplate: "stokTemplate",
        },
        {
          visibleIndex: 3,
          caption: "Stok Kodu",
          dataField: "KOD",
          dataType: "string",
          visible: true,
          width: "100px",
        },
        {
          visibleIndex: 4,
          caption: "Stok Adı",
          dataField: "AD",
          dataType: "string",
          visible: true,
        },
        {
          visibleIndex: 5,
          caption: "Açıklama",
          dataField: "NOTE0",
          dataType: "string",
          visible: true,
        },
        {
          visibleIndex: 6,
          cssClass: "ColumnsColor",
          caption: "Miktar",
          dataField: "SF_MIKTAR",
          format: "#,##0.###",
          dataType: "number",
          visible: true,
          width: "120px",
        },
        {
          visibleIndex: 7,
          cssClass: "ColumnsColor",
          caption: "Sevk Miktar",
          dataField: "KAPANAN",
          format: "#,##0.###",
          dataType: "number",
          visible: true,
          width: "120px",
        },
        {
          visibleIndex: 8,
          cssClass: "ColumnsColor",
          caption: "Üretim Miktarı",
          dataField: "URTMIKTAR",
          format: "#,##0.###",
          dataType: "number",
          visible: true,
          width: "120px",
        },
        {
          visibleIndex: 9,
          cssClass: "ColumnsColor",
          caption: "Üretim Bakiye",
          dataField: "URETIMBAKIYE",
          format: "#,##0.###",
          dataType: "number",
          visible: true,
          width: "120px",
        },
        {
          visibleIndex: 10,
          cssClass: "ColumnsColor",
          caption: "Sevk Bakiye",
          dataField: "SEVKBAKIYE",
          format: "#,##0.###",
          dataType: "number",
          visible: true,
          width: "120px",
        },
        {
          visibleIndex: 11,
          caption: "Birim",
          dataField: "SF_SF_UNIT",
          dataType: "string",
          visible: true,
          width: "60px",
        },
        {
          visibleIndex: 12,
          dataField: "ACTION_CARIKART",
          caption: "İşlemler",
          dataType: "string",
          width: 120,
          visible: true,
          fixed: true,
          fixedPosition: "right",
          cellTemplate: "KartTemplate",
        },
      ],
      seciliTalepler: [],
      detayPopup: false,
      talepPopup: false,
      popupAdd: false,
      popupAddNew: false,
      silPopup: false,
      STOK40E: {
        EVRAKNO: "",
        TARIH: "",
        TARIHG: "",
        CH_KODU: "",
        CH_KODU_AD: "",
        SIPLEILGILINOTLAR_1: "",
        SIPLEILGILINOTLAR_2: "",
        SIPIALAN: "",
        SIPIVEREN: "",
        PRICEUNIT: "",
        KUR: 0,
      },
      STOK46T: [
        {
          EVRAKNO: "",
          TRNUM: "",
          SRNUM: "",
          KOD: "",
          AD: "",
          SF_MIKTAR: 0,
          SF_SF_UNIT: "",
          OR_FIYAT: 0,
          OR_TUTAR: 0,
          TL_TUTAR: 0,
          KUR: 0,
          PRICEUNIT: "",
          ACIKKAPALI: "",
          RTESTARIH: "",
          NOTE0: "",
          TALEPARTNO: "",
        },
      ],
      parabirimleri: null,
      kriterler1: {},
      oncekievrakno: "",
      musteriler: [],
      urunler: [],
      sipialanlar: [],
      selected: "",
      kriterler: {
        barkod: "",
        kodAdSource: {},
      },
      options: [],
      languages: lang,
      secilenMusteri: {
        AD: "",
        KOD: "",
      },
      secilenUrun: null,
      secilenSipiAlan: null,
      selectedItemKeys: [],
      selectionChanged: (data) => {
        this.selectedItemKeys = data.selectedRowKeys;
      },
      uretimSource: new DataSource({
        store: new ArrayStore({
          data: null,
          key: "ID",
        }),
      }),
      urunDepo: "",
      urundepolar: [],
      imalatDepo: "",
      imalatdepolar: [],
      request: {
        paketMiktar: "",
        paketIcerikMiktar: "",
        toplamMiktar: "",
        personelKod: "",
      },
      selectedRow: "",
      popupAdd: false,
      siparisSecPopup: false,
      vardiyaZorunlu: "",
      seciliVardiya: "",
      vardiyalar: [],
      masaustu: false,
      tartimSonucu: "",
      musteriBazliKontrol: false,
      zorunluPaketMiktari: 0,
      otomatikYazdirma: "Hayır",
      yazdırmaSayisi: 1,
      htmlEtiketi: "",
      sayfaSayisiPopup: false,
      images: "",
      butonyetkiBilgisi: "yok",
      alternatifKodlar: [],
      alternatifKod: "",
      sktYetkisi: "yok",
      urtSktModel: {
        urtTarih: new Date(),
        sktTarih: new Date(),
        rafOmru: 0,
      },
      manuelEtiket: {
        ACIKLAMA: "",
        KOD: "",
        AD: "",
        PERSKOD: "",
        MIKTAR: 0,
        MUSTERIKOD: "",
        MUSTERIAD: "",
        SIPNO: "",
        BARKOD: "",
        D7KUSER: "",
        TARIH: "",
      },
      getUsers: [],
      manuelEtiketYazdir: false,
      manuelEtiketPopup: false,
      manuelEtiketRow: null,
      //
      operatorler: [],

      operatorSecimVarmi: false,
    };
  },
  watch: {
    "request.paketMiktar"(newValue) {
      if (newValue > 10) {
        this.request.paketMiktar = 10;
      } else if (newValue < 0) {
        this.request.paketMiktar = 0; // Negatif değerleri de engelle
      }
    },
  },
  computed: {
    gelenImage() {
      return this.images;
    },
    toplamMik() {
      this.request.toplamMiktar =
        this.request.paketIcerikMiktar * this.request.paketMiktar;

      if (this.request.toplamMiktar > 0) {
        this.hesapMethod();
      }

      return this.request.toplamMiktar;
    },
  },
  created() {
    this.initTable();
    this.imalatdepolariGetir();
    this.urundepolariGetir();
    this.paketMiktariSabitmi();
    this.vardiyalariGetir();
    this.vardiyaSecimvarmi();
    this.autoYazdirVarmi();
    this.butonGormeYetkisi();
    this.sktYetki();
    this.manuelYazdirmaYetkisi();
    this.getPersonel();
    var self = this;
    var evrakNo = "";
    emitter.on("EvragiYukleSTOK46", function (evrakNo) {
      self.EvrakYukle(evrakNo, "");
    });
    etiketServisi.evrakSec(
      "",
      "GetStok20E",
      "GetStok20T",
      "",
      "GetStok20T",
      "pasif",
      ""
    );

    // Tartım için ???
    const urlParams = new URLSearchParams(window.location.search);
    const masaustu = urlParams.get("Masaustu");
    if (masaustu === "Evet") {
      this.masaustu = true;
    }

    // Sağ tuş ile evrak açmak için

    var evrak = urlParams.get("EVRAKNO");
    if (evrak != undefined) {
      if (evrak != "") {
        this.EvrakYukle(evrak, "");
      }
    }

    // Sayfanın tam URL'sini (protokol, host ve path) oluştur
    const url =
      window.location.protocol +
      "//" +
      window.location.host +
      window.location.pathname;

    // URL'yi güncelle, parametreleri kaldır
    window.history.replaceState({ path: url }, "", url);
  },
  mounted() {
    setupContentAreaHeight(this, "gridWrapper", "gridHeight");
    this.$nextTick(() => this.updateGridHeight());
    if (
      typeof window !== "undefined" &&
      window.chrome &&
      window.chrome.webview &&
      typeof window.chrome.webview.addEventListener === "function"
    ) {
      window.chrome.webview.addEventListener(
        "message",
        this.iframeEvent,
        false
      );
    }
  },
  beforeDestroy() {
    teardownContentAreaHeight(this);
  },
  methods: {
    updateGridHeight() {
      updateContentHeight(this, "gridWrapper", "gridHeight");
      this.$nextTick(() => {
        const grid = this.$refs.mainGrid;
        if (grid && grid.instance) {
          grid.instance.updateDimensions();
        }
      });
    },
    changeDateUrt() {
      this.urtSktModel.sktTarih = new Date(this.urtSktModel.urtTarih);
      this.urtSktModel.sktTarih.setMonth(
        this.urtSktModel.sktTarih.getMonth() + Number(this.urtSktModel.rafOmru)
      );
    },
    changeDate() {
      this.urtSktModel.sktTarih = new Date(this.urtSktModel.urtTarih);
      this.urtSktModel.sktTarih.setMonth(
        this.urtSktModel.sktTarih.getMonth() + Number(this.urtSktModel.rafOmru)
      );
    },
    async sktYetki() {
      var userData = JSON.parse(localStorage.getItem("UserData"));
      var customerIdCode = userData.companies[0].customerId;
      this.$http
        .get("v1/User/GetComponentSettings?Id=" + customerIdCode)
        .then((cevapYetkisi) => {
          var yetkiKontrol = cevapYetkisi.data.data;
          //console.log(this.butonyetkiBilgisi);
          yetkiKontrol.forEach((or) => {
            if (or.key == "URTveSKTHesaplamaOlacakmı") {
              if (or.value == "Evet") {
                this.sktYetkisi = "var";
              }
            }
          });
        });
    },
    async butonGormeYetkisi() {
      var userData = JSON.parse(localStorage.getItem("UserData"));
      var customerIdCode = userData.companies[0].customerId;
      this.$http
        .get("v1/User/GetComponentSettings?Id=" + customerIdCode)
        .then((cevapYetkisi) => {
          var yetkiKontrol = cevapYetkisi.data.data;
          //console.log(this.butonyetkiBilgisi);
          yetkiKontrol.forEach((or) => {
            if (or.key == "UretimBildirimButonDegis") {
              if (or.value == "") {
                this.butonyetkiBilgisi = "var";
              } else {
                if (or.value.includes(userData.email)) {
                  this.butonyetkiBilgisi = "var";
                }
                if (or.value == userData.email) {
                  this.butonyetkiBilgisi = "var";
                }
              }
            }
          });
        });

      return;
    },
    // devextreme row color satır rengi değiştirme alternate olması zor
    onCellPreparedPopUp(e) {
      if (e.rowType === "data") {
        if (e.data.ACIKKAPALI == "K") {
          e.cellElement.style.backgroundColor = "#E7B9C0";
        }
      }
    },
    onCellPrepared(e) {
      if (e.rowType === "data") {
        if (
          e.data.URETIMBAKIYE == e.data.SATIR_RENK_LIMIT ||
          e.data.URETIMBAKIYE < e.data.SATIR_RENK_LIMIT
        ) {
          e.cellElement.style.backgroundColor = "#E7B9C0";
        }
      }
    },
    async autoYazdirVarmi() {
      var userData = JSON.parse(localStorage.getItem("UserData"));
      var customerIdCode = userData.companies[0].customerId;
      this.$http
        .get("v1/User/GetComponentSettings?Id=" + customerIdCode)
        .then((cevapYetkisi) => {
          var yetkiKontrol = cevapYetkisi.data.data;

          yetkiKontrol.forEach((or) => {
            if (or.key == "OtomatikYazdırmaAktif") {
              if (or.value == "Evet") {
                this.otomatikYazdirma = "Evet";
              } else {
                this.otomatikYazdirma = "Hayır";
              }
            }
          });
        });

      return;
    },
    async koliyazdir(data) {
      var satir = await this.satirlariGetir(this.STOK40E.EVRAKNO, data.TRNUM);

      if (satir == null || satir.length == 0) {
        notify("Satır bulunamadı..!", "error", 2000);
        return;
      }

      var etiket = await this.etiketGetir("KoliEtiketi");

      if (etiket == null) {
        notify("Etiket bulunamadı..!", "error", 2000);
        return;
      }
      var etiketLabel = await this.etiketiDuzenle(etiket.labelData, satir[0]);

      if (etiket.etiketBoyut == null || etiket.etiketBoyut == "100X70") {
        this.zplGetir(etiketLabel);
      } else if (
        etiket.etiketBoyut != null &&
        etiket.etiketBoyut == "100X100"
      ) {
        this.zplGetir100X100(etiketLabel);
      } else if (etiket.etiketBoyut != null && etiket.etiketBoyut == "100X80") {
        this.zplGetir100X80(etiketLabel);
      }
      this.$vs.loading.close();
      // this.htmlEtiketi = htmlticket;
      // this.sayfaSayisiPopup = true;
    },
    // sayfa sayısı kadar html olustur...
    async htmlAyarla() {
      if (this.yazdırmaSayisi == null || this.yazdırmaSayisi == 0) {
        notify("Yazdırma sayısı 0 dan büyük olmalı...!");
        return;
      }
      var html = "";

      for (var i = 0; i < this.yazdırmaSayisi; i++) {
        html = html + this.htmlEtiketi;
      }

      var disp_setting =
        "toolbar=no,location=no,directories=no,menubar=no, scrollbars=no,width=1000, height=1000";
      var myWindow = window.open("", "", disp_setting);
      myWindow.document.open();

      myWindow.document.write(html);

      // var button = myWindow.document.createElement("button");
      // button.innerHTML = "Yazdır";
      // button.className = "button";
      // button.addEventListener("click", () => {
      //   myWindow.print();
      // });
      // var body = myWindow.document.getElementsByTagName("body")[0];
      // body.appendChild(button);
      myWindow.document.close();
      myWindow.focus();
      this.sayfaSayisiPopup = false;
    },
    async etiketGetir(selectedEtiket) {
      var etiketAdi = selectedEtiket;
      var response = await this.$http.get("v1/User/GetLabel?key=" + etiketAdi);
      if (response.status == 200) {
        var etiketMetni = response.data.data;

        return etiketMetni;
      } else {
        return "HATA";
      }
    },
    async satirlariGetir(evrakno, trnum) {
      var request = {
        queryKey: "GetStok40T",
        args: [
          {
            key: "@DocNo",
            value: evrakno,
          },
          {
            key: "@Trnum",
            value: trnum,
          },
        ],
      };

      var response = await this.$http.post(
        "v1/Dynamic/GetAllWithParams",
        request
      );

      return JSON.parse(response.data.data.dataJson);
    },
    iframeEvent(event) {
      if (
        event.data &&
        typeof event.data === "string" &&
        event.data.includes("TART_SONUC")
      ) {
        var parts = event.data.split("|");
        if (parts.length > 1) {
          var cevap = parts[1];
          this.tartimSonucu = cevap;
          console.log("Tartım sonucu:", this.tartimSonucu);
        }
      }
    },
    async tart() {
      try {
        window.chrome.webview.postMessage("TART|");
      } catch {}
    },
    async vardiyalariGetir() {
      this.kriterler1 = {
        queryKey: "SiparisUretimBildirimiVardiyalar",
      };
      var response = await this.$http.post(
        "v1/Dynamic/GetQueryReplaceData",
        this.kriterler1
      );
      this.vardiyalar = JSON.parse(response.data.data.dataJson);
    },
    async paketMiktariSabitmi() {
      var userData = JSON.parse(localStorage.getItem("UserData"));
      var customerIdCode = userData.companies[0].customerId;
      this.$http
        .get("v1/User/GetComponentSettings?Id=" + customerIdCode)
        .then((cevapYetkisi) => {
          var yetkiKontrol = cevapYetkisi.data.data;

          yetkiKontrol.forEach((or) => {
            if (or.key == "PaketMiktariSabit") {
              this.musteriBazliKontrol = true;
              this.zorunluPaketMiktari = or.value;
            }
          });
        });

      return;
    },
    async vardiyaSecimvarmi() {
      var userData = JSON.parse(localStorage.getItem("UserData"));
      var customerIdCode = userData.companies[0].customerId;
      this.$http
        .get("v1/User/GetComponentSettings?Id=" + customerIdCode)
        .then((cevapYetkisi) => {
          var yetkiKontrol = cevapYetkisi.data.data;

          yetkiKontrol.forEach((or) => {
            if (or.key == "VardiyaSecimiZorunlumu") {
              if (or.value == "Evet") {
                this.vardiyaZorunlu = "EVET";
              } else {
                this.vardiyaZorunlu = "";
              }
            }
          });
        });

      return;
    },
    async siparisDetay(data) {
      this.DetaySource = new DataSource({
        store: new ArrayStore({
          data: null,
          key: "ID",
        }),
      });
      var kriterler1 = {
        metin1: data.EVRAKNO,
        queryKey: "SiparisUretimBildirimiSatirlar",
      };
      await this.$http
        .post("v1/Dynamic/GetQueryReplaceData", kriterler1)
        .then((resX) => {
          var degerT = JSON.parse(resX.data.data.dataJson);

          degerT.forEach((or) => {
            this.DetaySource.store()
              .insert(or)
              .then(() => this.DetaySource.reload());
          });
          this.detayPopup = true;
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
    },
    async siparisAc(data) {
      this.siparisSecPopup = false;
      var evrakno = data.EVRAKNO;
      if (data.EVRAKNO == "") {
        evrakno = data.EVRAKNO;
      }

      this.EvrakYukle(evrakno, "");
      // Sorgudan gelen datayı popup içinden seçip aldım.
    },
    async sipGetir() {
      this.$vs.loading();
      this.ListSource = new DataSource({
        store: new ArrayStore({
          data: null,
          key: "ID",
        }),
      });
      this.kriterler1 = {
        queryKey: "UretimSiparisGetirDoldur",
      };

      await this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then((resX) => {
          this.$vs.loading.close();
          var degerT = JSON.parse(resX.data.data.dataJson);

          degerT.forEach((or) => {
            this.ListSource.store()
              .insert(or)
              .then(() => this.ListSource.reload());
          });
          this.siparisSecPopup = true;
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
    },
    hesapMethod() {
      for (var i = 0; i < this.uretimSource.store()._array.length; i++) {
        var hesap =
          this.request.toplamMiktar *
          this.uretimSource.store()._array[i].KAYNAK0;

        this.uretimSource.store()._array[i].MAMULMIKTAR = hesap.toFixed(2);
      }
      this.uretimSource.reload();
    },
    // besler kaydet methodu..
    async urtKaydet() {
      if (this.vardiyaZorunlu == "EVET") {
        if (this.seciliVardiya == "") {
          notify("Lütfen vardiya seçiniz..!", "error", 2000);
          return;
        }
      }
      if (this.urunDepo == "" || this.urunDepo == null) {
        notify("Depo Seçimi Boş Olamaz..", "error", 2000);
        return;
      }
      if (this.imalatDepo == "" || this.imalatDepo == null) {
        notify("Depo Seçimi Boş Olamaz..", "error", 2000);
        return;
      }
      if (
        this.request.paketMiktar == 0 ||
        this.request.paketMiktar == null ||
        this.request.paketMiktar == ""
      ) {
        notify("Paket Miktar Kontrol Ediniz..", "error", 2000);
        return;
      }
      if (
        this.request.paketIcerikMiktar == 0 ||
        this.request.paketIcerikMiktar == null ||
        this.request.paketIcerikMiktar == ""
      ) {
        notify("Paket İçerik Miktar Kontrol Ediniz..", "error", 2000);
        return;
      }
      if (
        this.request.toplamMiktar == 0 ||
        this.request.toplamMiktar == null ||
        this.request.toplamMiktar == ""
      ) {
        notify("Toplam Miktar Kontrol Ediniz..", "error", 2000);
        return;
      }
      var varyant = "";
      if (this.selectedRow.KOD != this.alternatifKod.KOD) {
        if (this.selectedRow.SF_VRI_VR_R3 != undefined) {
          varyant = this.selectedRow.SF_VRI_VR_R3;
        }
      }

      //URT_TARIH
      //RAF_OMRU
      //SKT_TARIH
      if (this.sktYetkisi == "var") {
        if (this.urtSktModel.rafOmru == 0) {
          notify("Lütfen Raf Ömrü Giriniz..!", "error", 2000);
          return;
        }
        if (this.urtSktModel.urtTarih > this.urtSktModel.sktTarih) {
          notify(
            "Üretim Tarihi ve Son Kullanma Tarihinden Büyük Olamaz...!!",
            "error",
            2000
          );
          return;
        }
        var jsonmodel = {
          EVRAKNO: this.selectedRow.EVRAKNO,
          AD: this.selectedRow.AD,
          KOD: this.selectedRow.KOD,
          PAKETMIKTAR: this.request.paketMiktar,
          PAKETICERIKMIKTAR: this.request.paketIcerikMiktar,
          TOPLAMMIKTAR: this.toplamMik,
          IUNIT: this.selectedRow.IUNIT,
          AMBCODE: this.urunDepo.KOD,
          IMALATAMBCODE: this.imalatDepo.KOD,
          ARTNO: this.selectedRow.EVRAKNO + this.selectedRow.TRNUM,
          VARDIYA: this.seciliVardiya,
          SF_VRI_VR_R3: varyant,
          URT_TARIH: moment(this.urtSktModel.urtTarih).format("YYYY/MM/DD"),
          SKT_TARIH: moment(this.urtSktModel.sktTarih).format("YYYY/MM/DD"),
          RAF_OMRU: this.urtSktModel.rafOmru,
          PERSONEL: this.request.personelKod,
        };

        if (jsonmodel.URT_TARIH == jsonmodel.SKT_TARIH) {
          notify(
            "Üretim Tarihi ve Son Kullanma Tarihiyle Aynı Olamaz...",
            "error",
            2000
          );
          return;
        }
      } else {
        var jsonmodel = {
          EVRAKNO: this.selectedRow.EVRAKNO,
          AD: this.selectedRow.AD,
          KOD: this.selectedRow.KOD,
          PAKETMIKTAR: this.request.paketMiktar,
          PAKETICERIKMIKTAR: this.request.paketIcerikMiktar,
          TOPLAMMIKTAR: this.toplamMik,
          IUNIT: this.selectedRow.IUNIT,
          AMBCODE: this.urunDepo.KOD,
          IMALATAMBCODE: this.imalatDepo.KOD,
          ARTNO: this.selectedRow.EVRAKNO + this.selectedRow.TRNUM,
          VARDIYA: this.seciliVardiya,
          SF_VRI_VR_R3: varyant,
          PERSONEL: this.request.personelKod,
        };
      }

      var jsonconvert = JSON.stringify(jsonmodel);

      var request = {
        FunctionName: "d7kRun",
        MacroName: "D7KSUP007",
        JsonParams: jsonconvert,
        MacroKey: "SiparisUretimBildirimOlustur",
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
        this.tartimSonucu = "";
        var kriterler1 = {
          metin1: this.selectedRow.EVRAKNO,
          queryKey: "SiparisUretimBildirimiSatirlar",
        };
        await this.$http
          .post("v1/Dynamic/GetQueryReplaceData", kriterler1)
          .then((resX) => {
            this.dataSource = new DataSource({
              store: new ArrayStore({
                data: null,
                key: "ID",
              }),
            });

            var degerT = JSON.parse(resX.data.data.dataJson);

            degerT.forEach((or) => {
              this.dataSource
                .store()
                .insert(or)
                .then(() => {
                  this.dataSource.reload();
                  this.$nextTick(() => this.updateGridHeight());
                });
            });
            this.urtKaydetYazdir(response.data);
            this.popupAdd = false;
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
    },
    async urtBildir(data) {
      if (data.ACIKKAPALI.trim() == "K") {
        notify(
          "Kapalı Sipariş Satırına Üretim Bildirimi Yapamazsınız.",
          "error",
          2000
        );
        return;
      }

      if (this.sktYetkisi == "var") {
        this.urtSktModel = {
          urtTarih: new Date(), // Üretim tarihini al
          rafOmru: data.RAF_OMRU,
        };

        this.urtSktModel.sktTarih = new Date(this.urtSktModel.urtTarih);

        this.urtSktModel.sktTarih.setMonth(
          this.urtSktModel.sktTarih.getMonth() +
            Number(this.urtSktModel.rafOmru)
        );
      }
      this.selectedRow = data;
      if (this.masaustu == true) {
        this.request.paketMiktar = 1;
        if (this.tartimSonucu == "" || this.tartimSonucu == null) {
          notify("Önce Tartım Yapmalısınız!!!", "error", 2000);
          return;
        }
        this.request.paketIcerikMiktar = this.tartimSonucu;
        this.seciliVardiya = "";
        this.popupAdd = true;
      } else {
        this.selectedRow = data;
        this.popupAdd = true;

        if (this.musteriBazliKontrol == true) {
          this.request.paketMiktar = this.zorunluPaketMiktari;
        } else {
          this.request.paketMiktar = 0;
        }
        this.request.paketIcerikMiktar = 0;
        this.seciliVardiya = "";
        this.request.personelKod = "";
      }
    },
    async basariliSiparisGetir(evrakNo) {
      var request = {
        queryKey: "GetStok20T",
        args: [
          {
            key: "@DocNo",
            value: evrakNo,
          },
        ],
      };

      var response = await this.$http.post(
        "v1/Dynamic/GetAllWithParams",
        request
      );

      return JSON.parse(response.data.data.dataJson);
    },
    async urtKaydetYazdir(evrakNo) {
      var satirlar = await this.basariliSiparisGetir(evrakNo);
      if (satirlar == null || satirlar.length == 0) {
        notify("Satır bulunamadı..!", "error", 2000);
        return;
      }
      var topluHtml = [];

      var axiosPromises = [];

      for (var i = 0; i < satirlar.length; i++) {
        if (satirlar[i].Etiket != undefined && satirlar[i].Etiket != "") {
          var etiket = await this.etiketGetir(satirlar[i].Etiket);
        } else {
          var etiket = await this.etiketGetir("GetStok20T");
        }

        var etiketLabel = await this.etiketiDuzenle(
          etiket.labelData,
          satirlar[i]
        );
        var htmlticket = "";
        var data = {
          zpl: Base64.encode(etiketLabel),
          width: 100,
          height: 70,
        };

        // Boyutları kontrol et
        if (etiket.etiketBoyut == "100X100") {
          data.width = 100;
          data.height = 100;
        } else if (etiket.etiketBoyut == "100X120") {
          data.width = 100;
          data.height = 120;
        } else if (etiket.etiketBoyut == "100X80") {
          data.width = 100;
          data.height = 80;
        }

        // Axios çağrılarını bir diziye ekleyin
        var axiosPromise = axios
          .post("https://zplconvert.d7ksuper.com/zpl/generate", data)
          .then((response) => {
            htmlticket =
              "<html><head><title>Etiket</title></head><body class='document'><div class='page' style='z-index:5'><div class='subpage' style='z-index:5;margin-top:0'><img style='width:" +
              data.width +
              "mm;height:" +
              data.height +
              "mm' src='@TICKET'></div></div></body><style>body{margin:0;padding:0;background-color:#fafafa;font:12pt Tahoma}.page{width:" +
              (data.width - 2) +
              "mm;min-height:" +
              (data.height - 2) +
              "mm;padding:0mm;margin:0mm auto;border-radius:5px;background:#fff;box-shadow:0 0 0 rgba(0,0,0,.1)}.subpage{height:" +
              data.height +
              "mm;outline:1mm #fff solid}@media print{body,html{width:" +
              data.width +
              "mm;height:" +
              data.height +
              "mm}}</style></html>";
            htmlticket = htmlticket.replaceAll(
              "@TICKET",
              response.data.fileUrl
            );
            topluHtml.push(htmlticket);
          })
          .catch((error) => {
            console.error("Error:", error);
          });

        axiosPromises.push(axiosPromise);
      }
      // Tüm axios çağrılarının tamamlanmasını bekleyin
      await Promise.all(axiosPromises);

      if (satirlar.length == topluHtml.length) {
        var disp_setting =
          "toolbar=no,location=no,directories=no,menubar=no,scrollbars=no,width=1000,height=1000";
        const myWindow = window.open("", "_blank", disp_setting);
        const htmlContent = `${topluHtml.join("")}`;

        myWindow.document.open();
        myWindow.document.write(htmlContent);
      }
    },
    async urunDeger() {
      console.log(this.selectedRow);
    },
    async urtKaydetNew() {
      if (this.vardiyaZorunlu == "EVET") {
        if (this.seciliVardiya == "") {
          notify("Lütfen vardiya seçiniz..!", "error", 2000);
          return;
        }
      }
      if (this.urunDepo == "" || this.urunDepo == null) {
        notify("Depo Seçimi Boş Olamaz..", "error", 2000);
        return;
      }
      if (this.imalatDepo == "" || this.imalatDepo == null) {
        notify("Depo Seçimi Boş Olamaz..", "error", 2000);
        return;
      }
      if (
        this.request.paketMiktar == 0 ||
        this.request.paketMiktar == null ||
        this.request.paketMiktar == ""
      ) {
        notify("Paket Miktar Kontrol Ediniz..", "error", 2000);
        return;
      }
      if (
        this.request.paketIcerikMiktar == 0 ||
        this.request.paketIcerikMiktar == null ||
        this.request.paketIcerikMiktar == ""
      ) {
        notify("Paket İçerik Miktar Kontrol Ediniz..", "error", 2000);
        return;
      }
      if (
        this.request.toplamMiktar == 0 ||
        this.request.toplamMiktar == null ||
        this.request.toplamMiktar == ""
      ) {
        notify("Toplam Miktar Kontrol Ediniz..", "error", 2000);
        return;
      }
      if (this.alternatifKod == "" || this.alternatifKod == null) {
        notify("Ürün Seçimi Boş Olamaz..!", "error", 2000);
        return;
      }
      var varyant = "";
      if (this.selectedRow.KOD.trim() != this.alternatifKod.KOD.trim()) {
        if (this.selectedRow.SF_VRI_VR_R3 != undefined) {
          varyant = this.selectedRow.SF_VRI_VR_R3;
        }
      }

      if (this.sktYetkisi == "var") {
        if (this.urtSktModel.rafOmru == 0) {
          notify("Lütfen Raf Ömrü Giriniz..!", "error", 2000);
          return;
        }
        if (this.urtSktModel.urtTarih > this.urtSktModel.sktTarih) {
          notify(
            "Üretim Tarihi ve Son Kullanma Tarihinden Büyük Olamaz...!!",
            "error",
            2000
          );
          return;
        }
        var jsonmodel = {
          EVRAKNO: this.selectedRow.EVRAKNO,
          AD: this.alternatifKod.AD,
          KOD: this.alternatifKod.KOD,
          PAKETMIKTAR: this.request.paketMiktar,
          PAKETICERIKMIKTAR: this.request.paketIcerikMiktar,
          TOPLAMMIKTAR: this.toplamMik,
          IUNIT: this.alternatifKod.IUNIT,
          AMBCODE: this.urunDepo.KOD,
          IMALATAMBCODE: this.imalatDepo.KOD,
          ARTNO: this.selectedRow.EVRAKNO + this.selectedRow.TRNUM,
          VARDIYA: this.seciliVardiya,
          SF_VRI_VR_R3: varyant,
          URT_TARIH: moment(this.urtSktModel.urtTarih).format("YYYY/MM/DD"),
          SKT_TARIH: moment(this.urtSktModel.sktTarih).format("YYYY/MM/DD"),
          RAF_OMRU: this.urtSktModel.rafOmru,
          PERSONEL: this.request.personelKod,
        };

        if (jsonmodel.URT_TARIH == jsonmodel.SKT_TARIH) {
          notify(
            "Üretim Tarihi ve Son Kullanma Tarihiyle Aynı Olamaz...",
            "error",
            2000
          );
          return;
        }
      } else {
        var jsonmodel = {
          EVRAKNO: this.selectedRow.EVRAKNO,
          AD: this.alternatifKod.AD,
          KOD: this.alternatifKod.KOD,
          PAKETMIKTAR: this.request.paketMiktar,
          PAKETICERIKMIKTAR: this.request.paketIcerikMiktar,
          TOPLAMMIKTAR: this.toplamMik,
          IUNIT: this.alternatifKod.IUNIT,
          AMBCODE: this.urunDepo.KOD,
          IMALATAMBCODE: this.imalatDepo.KOD,
          ARTNO: this.selectedRow.EVRAKNO + this.selectedRow.TRNUM,
          VARDIYA: this.seciliVardiya,
          SF_VRI_VR_R3: varyant,
          PERSONEL: this.request.personelKod,
        };
      }

      var jsonconvert = JSON.stringify(jsonmodel);

      var request = {
        FunctionName: "d7kRun",
        MacroName: "D7KSUP007",
        JsonParams: jsonconvert,
        MacroKey: "SiparisUretimBildirimOlustur",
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
        this.tartimSonucu = "";
        var kriterler1 = {
          metin1: this.selectedRow.EVRAKNO,
          queryKey: "SiparisUretimBildirimiSatirlar",
        };
        await this.$http
          .post("v1/Dynamic/GetQueryReplaceData", kriterler1)
          .then((resX) => {
            this.dataSource = new DataSource({
              store: new ArrayStore({
                data: null,
                key: "ID",
              }),
            });
            var degerT = JSON.parse(resX.data.data.dataJson);
            degerT.forEach((or) => {
              this.dataSource
                .store()
                .insert(or)
                .then(() => {
                  this.dataSource.reload();
                  this.$nextTick(() => this.updateGridHeight());
                });
            });
            this.urtKaydetYazdir(response.data);
            this.popupAddNew = false;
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
    },
    async urtBildirYeni(data) {
      if (this.sktYetkisi == "var") {
        this.urtSktModel = {
          urtTarih: new Date(), // Üretim tarihini al
          rafOmru: data.RAF_OMRU,
        };

        this.urtSktModel.sktTarih = new Date(this.urtSktModel.urtTarih);

        this.urtSktModel.sktTarih.setMonth(
          this.urtSktModel.sktTarih.getMonth() +
            Number(this.urtSktModel.rafOmru)
        );
      }
      this.selectedRow = data;
      //AlternatifUrunKodGetir
      this.alternatifKod = "";
      this.request.personelKod = "";

      this.kriterler1 = {
        metin1: this.selectedRow.KOD.trim(),
        metin2: this.selectedRow.EVRAKNO + this.selectedRow.TRNUM,
        metin3: this.selectedRow.SF_MIKTAR.toString(),
        queryKey: "AlternatifUrunKodGetir",
      };

      await this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then(async (response) => {
          if (response.status == 200) {
            var satirlar = JSON.parse(response.data.data.dataJson);
            var satir = {
              KOD: this.selectedRow.KOD,
              AD: this.selectedRow.AD,
              IUNIT: this.selectedRow.SF_SF_UNIT,
              URETIMBAKIYE: this.selectedRow.URETIMBAKIYE,
              SF_MIKTAR: this.selectedRow.SF_MIKTAR,
              URTMIKTAR: this.selectedRow.URTMIKTAR,
            };

            this.alternatifKodlar = [];
            this.alternatifKodlar.push(satir);
            satirlar.forEach((s) => {
              this.alternatifKodlar.push(s);
            });
            if (this.alternatifKodlar.length == 1) {
              this.alternatifKod = this.alternatifKodlar[0];
            }

            if (this.masaustu == true) {
              this.request.paketMiktar = 1;
              if (this.tartimSonucu == "" || this.tartimSonucu == null) {
                notify("Önce Tartım Yapmalısınız!!!", "error", 2000);
                return;
              }
              this.request.paketIcerikMiktar = this.tartimSonucu;
              this.seciliVardiya = "";
              this.popupAddNew = true;
            } else {
              this.selectedRow = data;
              this.popupAddNew = true;

              if (this.musteriBazliKontrol == true) {
                this.request.paketMiktar = this.zorunluPaketMiktari;
              } else {
                this.request.paketMiktar = 0;
              }
              this.request.paketIcerikMiktar = 0;
              this.seciliVardiya = "";
            }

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

    async yazdir(data) {
      var artNo = data.EVRAKNO + data.TRNUM;
      var evrakNo = data.EVRAKNO;

      etiketServisi.evrakSec(
        "",
        "SiparisUretimBildirimiGetStok20E",
        "GetStok20T",
        "",
        "GetStok20T",
        "pasif",
        artNo
      );
      emitter.emit("EvrakGoruntuleAc", evrakNo.trim());
    },
    async musteriCikis() {
      this.STOK40E.CH_KODU = this.secilenMusteri.KOD;
      this.STOK40E.CH_KODU_AD = this.secilenMusteri.AD;
      this.STOK40E.PRICEUNIT = this.secilenMusteri.PRICEUNIT;
      var tarih =
        this.STOK40E.TARIH == ""
          ? moment(new Date()).format("YYYY/MM/DD")
          : this.STOK40E.TARIH;

      this.kuruBul(tarih, this.STOK40E.PRICEUNIT);
    },
    async kuruBul(tarih, parabirimi) {
      //console.log(tarih, parabirimi);
      var kriterler1 = {
        metin1: tarih,
        metin2: parabirimi,
        queryKey: "BuGununKurunuGetir",
      };
      await this.$http
        .post("v1/Dynamic/GetQueryReplaceData", kriterler1)
        .then((response) => {
          var degerT = JSON.parse(response.data.data.dataJson);
          this.STOK40E.KUR = degerT[0].KUR;
        });
    },
    async sipVerenCikis() {
      this.STOK40E.SIPIALAN = this.secilenSipiAlan.AD;
    },
    onSelectionChanged({ selectedRowKeys, selectedRowsData }) {
      this.seciliTalepler = selectedRowsData;
    },
    parabirimDegis() {
      this.dataSource.store()._array.forEach((s) => {
        s.PRICEUNIT = this.STOK40E.PRICEUNIT;
      });
    },
    kurCikis() {
      this.dataSource.store()._array.forEach((s) => {
        s.KUR = this.STOK40E.KUR;
      });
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
    musterionSearch(search, loading) {
      if (search.length >= 4) {
        loading(true);
        this.musterisearch(loading, search, this);
      }
    },
    musterisearch(loading, search, vm) {
      this.kriterler1 = {
        metin1: search,
        queryKey: "CarikodAdSource",
      };
      this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then((res) => {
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
        queryKey: "UrunkodAdSource",
      };
      this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then((res) => {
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
        queryKey: "Pers00AdSource",
      };
      this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then((res) => {
          vm.sipialanlar = JSON.parse(res.data.data.dataJson);
          loading(false);
        });
    },
    async EkranTemizle() {
      this.STOK40E.EVRAKNO = "";
      this.secilenMusteri = {
        AD: "",
        KOD: "",
        PRICEUNIT: "",
      };
      this.STOK40E.SIPLEILGILINOTLAR_1 = "";
      this.STOK40E.SIPLEILGILINOTLAR_2 = "";
      this.secilenSipiAlan = {
        AD: "",
        KOD: "",
      };
      this.STOK40E.SIPIVEREN = "";
      this.STOK40E.TARIH = "";
      this.STOK40E.TARIHG = "";
      this.STOK40E.KUR = 0;
      this.STOK40E.PRICEUNIT = null;
      this.STOK40E.CH_KODU = "";
      this.STOK40E.CH_KODU_AD = "";
      this.STOK40E.SIPIALAN = "";

      this.dataSource = new DataSource({
        store: new ArrayStore({
          data: null,
          key: "ID",
        }),
      });
      this.$nextTick(() => this.updateGridHeight());
    },
    async IlkEvrakaGit() {
      this.EvrakYukle("", "ilkevrak");
    },
    async SonEvrakaGit() {
      this.EvrakYukle("", "sonevrak");
    },
    async BirOncekiEvrakaGit() {
      var evrakno = this.STOK40E.EVRAKNO;
      if (this.STOK40E.EVRAKNO == "") {
        evrakno = this.oncekievrakno;
      }
      this.EvrakYukle(evrakno, "bironceki");
    },
    async BirSonrakiEvrakaGit() {
      var evrakno = this.STOK40E.EVRAKNO;
      if (this.STOK40E.EVRAKNO == "") {
        evrakno = this.oncekievrakno;
      }
      this.EvrakYukle(evrakno, "birsonraki");
    },
    async EvrakYukle(evrakno, islem) {
      this.EkranTemizle();
      this.dataSource = new DataSource({
        store: new ArrayStore({
          data: null,
          key: "ID",
        }),
      });

      if (islem == "sonevrak") {
        this.kriterler1 = {
          metin1: "STOK40E",
          queryKey: "SiparisUretimBildirimiSonEvrakNoGetir",
        };
        var response = await this.$http.post(
          "v1/Dynamic/GetQueryReplaceData",
          this.kriterler1
        );
        var deger = JSON.parse(response.data.data.dataJson);
        if (deger.length > 0) {
          this.STOK40E.EVRAKNO = (
            "          " + deger[0].EVRAKNO.trim()
          ).substr(-10);
        }
      } else if (islem == "ilkevrak") {
        this.kriterler1 = {
          metin1: "STOK40E",
          queryKey: "SiparisUretimBildirimiIlkEvrakNoGetir",
        };
        var response = await this.$http.post(
          "v1/Dynamic/GetQueryReplaceData",
          this.kriterler1
        );
        var deger = JSON.parse(response.data.data.dataJson);
        if (deger.length > 0) {
          this.STOK40E.EVRAKNO = (
            "          " + deger[0].EVRAKNO.trim()
          ).substr(-10);
        }
      } else if (islem == "bironceki") {
        this.kriterler1 = {
          metin1: "STOK40E WHERE",
          metin2: evrakno,
          queryKey: "SiparisUretimBildirimiBirOncekiEvrakNoGetir",
        };
        var response = await this.$http.post(
          "v1/Dynamic/GetQueryReplaceData",
          this.kriterler1
        );
        var deger = JSON.parse(response.data.data.dataJson);
        if (deger.length > 0) {
          this.STOK40E.EVRAKNO = (
            "          " + deger[0].EVRAKNO.trim()
          ).substr(-10);
        }
      } else if (islem == "birsonraki") {
        this.kriterler1 = {
          metin1: "STOK40E WHERE",
          metin2: evrakno,
          queryKey: "SiparisUretimBildirimiBirSonrakiEvrakNoGetir",
        };
        var response = await this.$http.post(
          "v1/Dynamic/GetQueryReplaceData",
          this.kriterler1
        );
        var deger = JSON.parse(response.data.data.dataJson);
        if (deger.length > 0) {
          this.STOK40E.EVRAKNO = (
            "          " + deger[0].EVRAKNO.trim()
          ).substr(-10);
        }
      } else if (islem == "") {
        this.STOK40E.EVRAKNO = ("          " + evrakno).substr(-10);
      }

      if (evrakno != "" && this.STOK40E.EVRAKNO == "") {
        this.STOK40E.EVRAKNO = evrakno;
      }

      if (this.STOK40E.EVRAKNO != "") {
        this.kriterler1 = {
          metin1: this.STOK40E.EVRAKNO,
          queryKey: "Stok40ESiparisEvrakGetir",
        };
        this.$vs.loading();
        await this.$http
          .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
          .then(async (response) => {
            this.$vs.loading.close();
            if (response.status == 200) {
              var evrak = JSON.parse(response.data.data.dataJson);

              this.secilenMusteri = {
                AD: evrak[0].MUSTERIKODU_AD,
                KOD: evrak[0].MUSTERIKODU,
              };
              this.secilenSipiAlan = {
                AD: evrak[0].SIPIALAN,
                KOD: evrak[0].SIPIALAN,
              };
              this.STOK40E.SIPIVEREN = evrak[0].SIPIVEREN;
              this.STOK40E.SIPIALAN = evrak[0].SIPIALAN;
              // console.log(evrak[0]);
              this.STOK40E.TARIH = evrak[0].TARIH;
              this.STOK40E.TARIHG = moment(evrak[0].TARIH).format("DD/MM/YYYY");
              this.STOK40E.PRICEUNIT = evrak[0].PRICEUNIT;
              this.STOK40E.KUR = evrak[0].KUR;
              this.STOK40E.SIPLEILGILINOTLAR_1 = evrak[0].SIPLEILGILINOTLAR_1;
              this.STOK40E.SIPLEILGILINOTLAR_2 = evrak[0].SIPLEILGILINOTLAR_2;
              this.STOK40E.CH_KODU = evrak[0].CH_KODU;
              this.STOK40E.CH_KODU_AD = evrak[0].CH_KODU_AD;

              //  console.log(evrak);
              var kriterler1 = {
                metin1: this.STOK40E.EVRAKNO,
                queryKey: "SiparisUretimBildirimiSatirlar",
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
      yaziciServisi.evrakSec(this.STOK40E.EVRAKNO, this.comp.key, this.$http);
      etiketServisi.evrakSec(
        "",
        "GetStok20E",
        "GetStok20T",
        "",
        "GetStok20T",
        "pasif",
        ""
      );
      this.$nextTick(() => this.updateGridHeight());
    },
    async satirEkle() {
      this.popupAdd = true;
    },
    formatDate(newDate) {
      return moment(newDate).format("YYYY/MM/DD");
    },
    async imalatdepolariGetir() {
      this.kriterler1 = {
        queryKey: "SiparisUretimBildirimImalatDepoGetir",
      };
      var response = await this.$http.post(
        "v1/Dynamic/GetQueryReplaceData",
        this.kriterler1
      );
      this.imalatdepolar = JSON.parse(response.data.data.dataJson);
      var imalatVarsayilan = this.imalatdepolar.filter((s) => {
        return s.VARSAYILAN === 1;
      });
      if (imalatVarsayilan.length > 0) {
        this.imalatDepo = imalatVarsayilan[0];
      } else {
        this.imalatDepo = "";
      }
    },
    async urundepolariGetir() {
      this.kriterler1 = {
        queryKey: "SiparisUretimBildirimUrunDepoGetir",
      };
      var response = await this.$http.post(
        "v1/Dynamic/GetQueryReplaceData",
        this.kriterler1
      );

      this.urundepolar = JSON.parse(response.data.data.dataJson);

      var urunVarsayilan = this.urundepolar.filter((s) => {
        return s.VARSAYILAN === 1;
      });
      if (urunVarsayilan.length > 0) {
        this.urunDepo = urunVarsayilan[0];
      } else {
        this.urunDepo = "";
      }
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

      var compId = this.comp.key;
      var request = {
        userId: "0",
        componentKey: compId,
        settingText: JSON.stringify(state.columns),
      };
      var response = await this.$http.post(
        "v1/UserSetting/AddSettingByComponent",
        request
      );
    },
    async initTable() {
      var settings = await this.$http.get(
        "v1/UserSetting/GetSettingByComponentKey?componentKey=" + this.comp.key
      );
      var columsData = settings.data.data.settingText;
      if (columsData != "") {
        this.columns = eval(columsData);
      }
    },
    async etiketiDuzenle(etiket, satir) {
      etiket = etiket.replaceAll(
        "@Ref01",
        satir.Ref01 == undefined ? "" : satir.Ref01
      );
      etiket = etiket.replaceAll(
        "@Ref02",
        satir.Ref02 == undefined ? "" : satir.Ref02
      );
      etiket = etiket.replaceAll(
        "@Ref03",
        satir.Ref03 == undefined ? "" : moment(satir.Ref03).format("YYYY-MM-DD")
      );
      etiket = etiket.replaceAll(
        "@Ref04",
        satir.Ref04 == undefined ? "" : satir.Ref04
      );
      etiket = etiket.replaceAll(
        "@Ref05",
        satir.Ref05 == undefined ? "" : satir.Ref05
      );
      etiket = etiket.replaceAll(
        "@Ref06",
        satir.Ref06 == undefined ? "" : satir.Ref06
      );
      etiket = etiket.replaceAll(
        "@Ref07",
        satir.Ref07 == undefined ? "" : satir.Ref07
      );
      etiket = etiket.replaceAll(
        "@Ref08",
        satir.Ref08 == undefined ? "" : satir.Ref08
      );
      etiket = etiket.replaceAll(
        "@Ref09",
        satir.Ref09 == undefined ? "" : satir.Ref09
      );

      etiket = etiket.replaceAll(
        "@Ref10",
        satir.Ref10 == undefined ? "" : satir.Ref10
      );

      etiket = etiket.replaceAll(
        "@Ref11",
        satir.Ref11 == undefined ? "" : satir.Ref11
      );
      etiket = etiket.replaceAll(
        "@Ref12",
        satir.Ref12 == undefined ? "" : satir.Ref12
      );
      etiket = etiket.replaceAll(
        "@Ref13",
        satir.Ref13 == undefined ? "" : satir.Ref13
      );
      etiket = etiket.replaceAll(
        "@Ref14",
        satir.Ref14 == undefined ? "" : satir.Ref14
      );
      etiket = etiket.replaceAll(
        "@Ref15",
        satir.Ref15 == undefined ? "" : satir.Ref15
      );
      etiket = etiket.replaceAll(
        "@Ref16",
        satir.Ref16 == undefined ? "" : satir.Ref16
      );
      etiket = etiket.replaceAll(
        "@Ref17",
        satir.Ref17 == undefined ? "" : satir.Ref17
      );
      etiket = etiket.replaceAll(
        "@Ref18",
        satir.Ref18 == undefined ? "" : satir.Ref18
      );
      etiket = etiket.replaceAll(
        "@Ref19",
        satir.Ref19 == undefined ? "" : satir.Ref19
      );
      etiket = etiket.replaceAll(
        "@Ref20",
        satir.Ref20 == undefined ? "" : satir.Ref20
      );

      etiket = etiket.replaceAll(
        "@LotNumber",
        satir.LotNumber == undefined ? "" : satir.LotNumber
      );
      etiket = etiket.replaceAll(
        "@ProductCode",
        satir.ProductCode == undefined ? "" : satir.ProductCode
      );

      etiket = etiket.replaceAll(
        "@SeriNo",
        satir.SeriNo == undefined ? "" : satir.SeriNo
      );
      etiket = etiket.replaceAll(
        "RefQrValue",
        satir.RefQrValue == undefined ? "" : satir.RefQrValue
      );

      etiket = etiket.replaceAll(
        "RefBarcodeValue",
        satir.RefBarcodeValue == undefined ? "" : satir.RefBarcodeValue
      );
      if (satir.RefLong01 != undefined) {
        if (satir.RefLong01.length > 32) {
          var ilkParca = satir.RefLong01.substring(0, 35);
          var ikinciParca = satir.RefLong01.substring(35);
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
            satir.RefLong01 == undefined ? "" : satir.RefLong01
          );
          etiket = etiket.replaceAll(
            "@RefLong02",
            satir.RefLong02 == undefined ? "" : satir.RefLong02
          );
        }
      }

      etiket = etiket.replaceAll(
        "@RefLong03",
        satir.RefLong03 == undefined ? "" : satir.RefLong03
      );
      etiket = etiket.replaceAll(
        "@RefLong04",
        satir.RefLong04 == undefined ? "" : satir.RefLong04
      );
      etiket = etiket.replaceAll(
        "@RefLong05",
        satir.RefLong05 == undefined ? "" : satir.RefLong05
      );
      etiket = etiket.replaceAll(
        "@RefLong06",
        satir.RefLong06 == undefined ? "" : satir.RefLong06
      );
      etiket = etiket.replaceAll(
        "@RefLong07",
        satir.RefLong07 == undefined ? "" : satir.RefLong07
      );
      etiket = etiket.replaceAll(
        "@RefLong08",
        satir.RefLong08 == undefined ? "" : satir.RefLong08
      );
      etiket = etiket.replaceAll(
        "@RefLong09",
        satir.RefLong09 == undefined ? "" : satir.RefLong09
      );
      etiket = etiket.replaceAll(
        "@RefLong10",
        satir.RefLong10 == undefined ? "" : satir.RefLong10
      );
      etiket = etiket.replaceAll(
        "@RefLong11",
        satir.RefLong11 == undefined ? "" : satir.RefLong11
      );
      etiket = etiket.replaceAll(
        "@RefLong11",
        satir.RefLong11 == undefined ? "" : satir.RefLong11
      );
      etiket = etiket.replaceAll(
        "@UnitFormatsiz",
        satir.UnitFormatsiz == undefined ? "" : satir.UnitFormatsiz
      );
      etiket = etiket.replaceAll(
        "@UnitType",
        satir.UnitType == undefined ? "" : satir.UnitType
      );
      var UnitFormatted = satir.Unit + " " + satir.UnitType;

      etiket = etiket.replaceAll(
        "@UnitFormatted",
        UnitFormatted == undefined ? "" : UnitFormatted
      );
      if (satir.MusteriAd != undefined) {
        if (satir.MusteriAd.length > 35) {
          var ilk = satir.MusteriAd.substring(0, 35);
          var ikinci = satir.MusteriAd.substring(35);
          etiket = etiket.replaceAll(
            "@MusteriAd01",
            ilk == undefined ? "" : ilk
          );
          etiket = etiket.replaceAll(
            "@MusteriAd02",
            ikinci == undefined ? "" : ikinci
          );
        } else {
          etiket = etiket.replaceAll(
            "@MusteriAd01",
            satir.MusteriAd == undefined ? "" : satir.MusteriAd
          );
          etiket = etiket.replaceAll("@MusteriAd02", "");
        }
      } else {
        etiket = etiket.replaceAll("@MusteriAd01", "");
        etiket = etiket.replaceAll("@MusteriAd02", "");
      }

      if (satir.FasonTedarikci != undefined) {
        if (satir.FasonTedarikci.length > 50) {
          var ilk = satir.FasonTedarikci.substring(0, 50);
          var ikinci = satir.FasonTedarikci.substring(50);
          etiket = etiket.replaceAll(
            "@FasonTedarikci1",
            ilk == undefined ? "" : ilk
          );
          etiket = etiket.replaceAll(
            "@FasonTedarikci2",
            ikinci == undefined ? "" : ikinci
          );
        } else {
          etiket = etiket.replaceAll(
            "@FasonTedarikci1",
            satir.MusteriAd == undefined ? "" : satir.MusteriAd
          );
          etiket = etiket.replaceAll("@FasonTedarikci2", "");
        }
      } else {
        etiket = etiket.replaceAll("@FasonTedarikci1", "");
        etiket = etiket.replaceAll("@FasonTedarikci2", "");
      }

      etiket = etiket.replaceAll(
        "@FasonEvrakNo",
        satir.FasonEvrakNo == undefined ? "" : satir.FasonEvrakNo
      );
      etiket = etiket.replaceAll(
        "@FasonSipiAlan",
        satir.FasonSipiAlan == undefined ? "" : satir.FasonSipiAlan
      );

      etiket = etiket.replaceAll(
        "@MusteriSipNo",
        satir.MusteriSipNo == undefined ? "" : satir.MusteriSipNo
      );
      etiket = etiket.replaceAll(
        "@Sipno",
        satir.Sipno == undefined ? "" : satir.Sipno
      );
      etiket = etiket.replaceAll(
        "@Vardiya",
        satir.Vardiya == undefined ? "" : satir.Vardiya
      );

      etiket = etiket.replaceAll(
        "@Tarih",
        satir.Tarih == undefined ? "" : satir.Tarih.replaceAll("/", ".")
      );
      etiket = etiket.replaceAll(
        "@Saat",
        satir.Saat == undefined ? "" : satir.Saat
      );

      etiket = etiket.replaceAll(
        "@Agirlik",
        satir.Agirlik == undefined ? "" : satir.Agirlik
      );

      etiket = etiket.replace("İ", "I"); // İ harfi -> I harfi
      etiket = etiket.replace("Ğ", "G"); // ğ harfi -> g harfi
      etiket = etiket.replace("Ü", "U"); // ü harfi -> u harfi
      etiket = etiket.replace("Ş", "S"); // ş harfi -> s harfi
      etiket = etiket.replace("Ç", "C"); // ç harfi -> c harfi
      etiket = etiket.replace("Ö", "O"); // ö harfi -> o harfi

      return etiket;
    },
    async zplGetir(etiketLabel) {
      const data = {
        zpl: Base64.encode(etiketLabel), // Buraya gönderilecek base64 ZPL verisini yazın
        width: 100,
        height: 70,
      };

      axios
        .post("https://zplconvert.d7ksuper.com/zpl/generate", data)
        .then((response) => {
          var htmlticket =
            "<html><head><title>Etiket</title></head><body class='document'><div class='page' style='z-index:5'><div class='subpage' style='z-index:5;margin-top:0'><img style='width:98mm;height:68mm' src='@TICKET'></div></div></body><style>body{margin:0;padding:0;background-color:#fafafa;font:12pt Tahoma}.page{width:98mm;min-height:68mm;padding:0mm;margin:0mm auto;border-radius:5px;background:#fff;box-shadow:0 0 0 rgba(0,0,0,.1)}.subpage{height:70mm;outline:1mm #fff solid}@media print{body,html{width:100mm;height:70mm}}.button {background-color: #4AC76B;color: white;position: fixed;bottom: 30px;right: 40px;width: 150px;padding: 10px 20px;border: none;border-radius: 5px;cursor: pointer;box-shadow: 0px 0px 10px rgba(0, 0, 0, 0.4);}</style></html>";
          htmlticket = htmlticket.replaceAll("@TICKET", response.data.fileUrl);
          this.htmlEtiketi = htmlticket;
          this.sayfaSayisiPopup = true;
          // Gelen yanıtı işleyin
        })
        .catch((error) => {
          console.error("Error:", error);
          // Hata durumunu işleyin
        });
    },
    async zplGetir100X100(etiketLabel) {
      const data = {
        zpl: Base64.encode(etiketLabel), // Buraya gönderilecek base64 ZPL verisini yazın
        width: 100,
        height: 100,
      };

      axios
        .post("https://zplconvert.d7ksuper.com/zpl/generate", data)
        .then((response) => {
          var htmlticket =
            "<html><head><title>Etiket</title></head><body class='document'><div class='page' style='z-index:5'><div class='subpage' style='z-index:5;margin-top:0'><img style='width:98mm;height:98mm' src='@TICKET'></div></div></body><style>body{margin:0;padding:0;background-color:#fafafa;font:12pt Tahoma}.page{width:98mm;min-height:68mm;padding:0mm;margin:0mm auto;border-radius:5px;background:#fff;box-shadow:0 0 0 rgba(0,0,0,.1)}.subpage{height:100mm;outline:1mm #fff solid}@media print{body,html{width:100mm;height:100mm}}.button {background-color: #4AC76B;color: white;position: fixed;bottom: 30px;right: 40px;width: 150px;padding: 10px 20px;border: none;border-radius: 5px;cursor: pointer;box-shadow: 0px 0px 10px rgba(0, 0, 0, 0.4);}</style></html>";
          htmlticket = htmlticket.replaceAll("@TICKET", response.data.fileUrl);
          this.htmlEtiketi = htmlticket;
          this.sayfaSayisiPopup = true;
          // Gelen yanıtı işleyin
        })
        .catch((error) => {
          console.error("Error:", error);
          // Hata durumunu işleyin
        });
    },
    async zplGetir100X80(etiketLabel) {
      const data = {
        zpl: Base64.encode(etiketLabel), // Buraya gönderilecek base64 ZPL verisini yazın
        width: 100,
        height: 80,
      };

      axios
        .post("https://zplconvert.d7ksuper.com/zpl/generate", data)
        .then((response) => {
          var htmlticket =
            "<html><head><title>Etiket</title></head><body class='document'><div class='page' style='z-index:5'><div class='subpage' style='z-index:5;margin-top:0'><img style='width:98mm;height:78mm' src='@TICKET'></div></div></body><style>body{margin:0;padding:0;background-color:#fafafa;font:12pt Tahoma}.page{width:98mm;min-height:68mm;padding:0mm;margin:0mm auto;border-radius:5px;background:#fff;box-shadow:0 0 0 rgba(0,0,0,.1)}.subpage{height:80mm;outline:1mm #fff solid}@media print{body,html{width:100mm;height:80mm}}.button {background-color: #4AC76B;color: white;position: fixed;bottom: 30px;right: 40px;width: 150px;padding: 10px 20px;border: none;border-radius: 5px;cursor: pointer;box-shadow: 0px 0px 10px rgba(0, 0, 0, 0.4);}</style></html>";
          htmlticket = htmlticket.replaceAll("@TICKET", response.data.fileUrl);
          this.htmlEtiketi = htmlticket;
          this.sayfaSayisiPopup = true;
        })
        .catch((error) => {
          console.error("Error:", error);
          // Hata durumunu işleyin
        });
      // return (
      //   "http://api.labelary.com/v1/printers/6dpmm/labels/5.3x4.24/0/" +
      //   etiketLabel
      // );
    },
    // manuel Etiket Alanı

    async manuelEtiketSelect(row) {
      this.manuelEtiketRow = row;
      var user = JSON.parse(localStorage.getItem("UserData"));
      this.manuelEtiket = {
        ACIKLAMA: "",
        KOD: row.KOD,
        AD: row.AD,
        PERSKOD: "",
        MIKTAR: 0,
        MUSTERIKOD: this.secilenMusteri.KOD,
        MUSTERIAD: this.secilenMusteri.AD,
        SIPNO: row.EVRAKNO + " - " + row.CHSIPNO,
        BARKOD: "",
        D7KUSER: user.email,
        TARIH: moment(new Date()).format("DD/MM/YYYY"),
      };
      this.manuelEtiketPopup = true;
    },
    async manuelEtiketKaydet() {
      if (
        this.manuelEtiket.PERSKOD == "" ||
        this.manuelEtiket.PERSKOD == null
      ) {
        notify("Personel Seçimi Zorunlu..!", "error", 2000);
        return;
      }
      if (
        this.manuelEtiket.ACIKLAMA == "" ||
        this.manuelEtiket.ACIKLAMA == null
      ) {
        notify("Açıklama Zorunlu..!", "error", 2000);
        return;
      }
      if (this.manuelEtiket.MIKTAR == "" || this.manuelEtiket.MIKTAR == null) {
        notify("Miktar Zorunlu..!", "error", 2000);
        return;
      }
      this.manuelEtiket.BARKOD =
        moment(new Date()).format("DD/MM/YYYY-") + this.manuelEtiket.PERSKOD;
      this.$vs.loading();
      this.manuelEtiketPopup = false;
      var jsonconvert = JSON.stringify(this.manuelEtiket);
      var request = {
        FunctionName: "d7kRun",
        MacroName: "D7KSUP007",
        JsonParams: jsonconvert,
        MacroKey: "ManuelEtiketOlustur",
      };
      await this.$http
        .post("Com/RunMacroWithAuth", request)
        .then(async (response0) => {
          var response = JSON.parse(response0.data.data);
          if (response.result == true) {
            this.$vs.loading.close();
            var etiket = await this.etiketGetir("KoliEtiketi");
            if (etiket == null) {
              notify("Etiket bulunamadı..!", "error", 2000);
              return;
            }
            var etiketLabel = await this.manuelEtiketDuzenle(
              etiket.labelData,
              this.manuelEtiketRow
            );
            if (etiket.etiketBoyut == null || etiket.etiketBoyut == "100X70") {
              this.zplGetir(etiketLabel);
            } else if (
              etiket.etiketBoyut != null &&
              etiket.etiketBoyut == "100X100"
            ) {
              this.zplGetir100X100(etiketLabel);
            } else if (
              etiket.etiketBoyut != null &&
              etiket.etiketBoyut == "100X80"
            ) {
              this.zplGetir100X80(etiketLabel);
            }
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
    async manuelEtiketDuzenle(etiket, satir) {
      etiket = etiket.replaceAll(
        "@Ref01",
        satir.Ref01 == undefined ? "" : satir.Ref01
      );
      etiket = etiket.replaceAll(
        "@Ref02",
        satir.Ref02 == undefined ? "" : satir.Ref02
      );

      etiket = etiket.replaceAll(
        "@LotNumber",
        satir.LotNumber == undefined ? "" : satir.LotNumber
      );
      etiket = etiket.replaceAll(
        "@ProductCode",
        satir.KOD == undefined ? "" : satir.KOD
      );
      etiket = etiket.replaceAll("@Aciklama", this.manuelEtiket.ACIKLAMA);

      etiket = etiket.replaceAll(
        "RefBarcodeValue",
        moment(new Date()).format("DD/MM/YYYY-") + this.manuelEtiket.PERSKOD
      );

      if (satir.AD != undefined) {
        if (satir.AD.length > 32) {
          var ilkParca = satir.AD.substring(0, 35);
          var ikinciParca = satir.AD.substring(35);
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
          etiket = etiket.replaceAll("@RefLong02", "");
        }
      }

      etiket = etiket.replaceAll(
        "@UnitFormatted",
        this.manuelEtiket.MIKTAR + " AD"
      );

      if (this.secilenMusteri.AD != undefined) {
        if (this.secilenMusteri.AD.length > 35) {
          var ilk = this.secilenMusteri.AD.substring(0, 35);
          var ikinci = this.secilenMusteri.AD.substring(35);
          etiket = etiket.replaceAll(
            "@MusteriAd01",
            ilk == undefined ? "" : ilk
          );
          etiket = etiket.replaceAll(
            "@MusteriAd02",
            ikinci == undefined ? "" : ikinci
          );
        } else {
          etiket = etiket.replaceAll(
            "@MusteriAd01",
            this.secilenMusteri.AD == undefined ? "" : this.secilenMusteri.AD
          );
          etiket = etiket.replaceAll("@MusteriAd02", "");
        }
      } else {
        etiket = etiket.replaceAll("@MusteriAd01", "");
        etiket = etiket.replaceAll("@MusteriAd02", "");
      }

      etiket = etiket.replaceAll(
        "@Sipno",

        satir.EVRAKNO + " - " + satir.CHSIPNO
      );

      etiket = etiket.replaceAll(
        "@TARIH",
        moment(new Date()).format("DD/MM/YYYY")
      );

      etiket = etiket.replace("İ", "I"); // İ harfi -> I harfi
      etiket = etiket.replace("Ğ", "G"); // ğ harfi -> g harfi
      etiket = etiket.replace("Ü", "U"); // ü harfi -> u harfi
      etiket = etiket.replace("Ş", "S"); // ş harfi -> s harfi
      etiket = etiket.replace("Ç", "C"); // ç harfi -> c harfi
      etiket = etiket.replace("Ö", "O"); // ö harfi -> o harfi

      return etiket;
    },

    async getPersonel() {
      this.kriterler1 = {
        queryKey: "PersonelKodAdGetir",
      };
      var response = await this.$http.post(
        "v1/Dynamic/GetQueryReplaceData",
        this.kriterler1
      );

      this.getUsers = JSON.parse(response.data.data.dataJson);
    },

    async manuelYazdirmaYetkisi() {
      var userData = JSON.parse(localStorage.getItem("UserData"));
      var customerIdCode = userData.companies[0].customerId;
      this.$http
        .get("v1/User/GetComponentSettings?Id=" + customerIdCode)
        .then((cevapYetkisi) => {
          var yetkiKontrol = cevapYetkisi.data.data;

          yetkiKontrol.forEach((or) => {
            if (or.key == "ManuelEtiketYazdir") {
              if (or.value == "Evet") {
                this.manuelEtiketYazdir = true;
              } else {
                this.manuelEtiketYazdir = false;
              }
            }
            if (or.key == "UretimBildirimiPersonelSecim") {
              if (or.value == "Evet") {
                this.operatorSecimVarmi = true;
              } else {
                this.operatorSecimVarmi = false;
              }
            }
          });
        });

      return;
    },
  },
};
</script>
<style lang="scss">
@import "@/assets/scss/vuexy/pages/profile.scss";
</style>
<style>
.ColumnsColor {
  background-color: #f8f8ff;
}

.red-row {
  background-color: red !important;
  color: white;
}

.blue-row {
  background-color: blue !important;
  color: white;
}
</style>

<style>
#siparis-uretim-bildirimi-page {
  --kriter-field-height: 36px;
  width: 100%;
  max-width: 100%;
  min-width: 0;
  box-sizing: border-box;
}

#siparis-uretim-bildirimi-page .siparis-uretim-align-block {
  width: 100%;
  max-width: 100%;
  min-width: 0;
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

#siparis-uretim-bildirimi-page .siparis-uretim-align-block .vx-row {
  margin-left: 0;
  margin-right: 0;
}

#siparis-uretim-bildirimi-page .siparis-uretim-header-row {
  display: grid;
  grid-template-columns: 16.666667% 25% minmax(0, 1fr);
  align-items: start;
  width: 100%;
  max-width: 100%;
  margin-left: 0;
  margin-right: 0;
  gap: 8px;
  box-sizing: border-box;
}

#siparis-uretim-bildirimi-page .siparis-uretim-nav-col {
  min-width: 0;
}

#siparis-uretim-bildirimi-page .siparis-uretim-form-col--mid {
  min-width: 0;
}

#siparis-uretim-bildirimi-page .siparis-uretim-form-col--notes {
  min-width: 0;
}

#siparis-uretim-bildirimi-page .siparis-uretim-notes-row {
  display: flex;
  align-items: flex-start;
  width: 100%;
  gap: 8px;
}

#siparis-uretim-bildirimi-page .siparis-uretim-note-field {
  flex: 1 1 0;
  min-width: 0;
}

#siparis-uretim-bildirimi-page .siparis-uretim-tart-col {
  flex: 0 0 150px;
  max-width: 150px;
  min-width: 120px;
}

#siparis-uretim-bildirimi-page .siparis-uretim-tart-btn-wrap {
  margin-top: 8px;
}

@media (max-width: 991px) {
  #siparis-uretim-bildirimi-page .siparis-uretim-header-row {
    grid-template-columns: 1fr;
  }
}

#siparis-uretim-bildirimi-page .siparis-uretim-grid-section {
  width: 100%;
  max-width: 100%;
  min-width: 0;
  margin-top: 8px;
  padding: 0;
  box-sizing: border-box;
}

#siparis-uretim-bildirimi-page .siparis-uretim-grid-wrap {
  width: 100%;
  max-width: 100%;
  min-width: 0;
}

#siparis-uretim-bildirimi-page .siparis-uretim-grid-wrap .dx-datagrid,
#siparis-uretim-bildirimi-page .siparis-uretim-grid-wrap .dx-datagrid-rowsview,
#siparis-uretim-bildirimi-page .siparis-uretim-grid-wrap .dx-datagrid-headers {
  width: 100% !important;
  max-width: 100%;
  box-sizing: border-box;
}

#siparis-uretim-bildirimi-page .siparis-uretim-form-col {
  min-width: 0;
}

#siparis-uretim-bildirimi-page .siparis-uretim-kriter-field {
  min-width: 0;
}

#siparis-uretim-bildirimi-page .siparis-uretim-kriter-row {
  margin-left: 0;
  margin-right: 0;
  margin-bottom: 0;
}

#siparis-uretim-bildirimi-page .siparis-uretim-align-block .siparis-uretim-kriter-row > .vx-col {
  padding-left: 4px;
  padding-right: 4px;
}

#siparis-uretim-bildirimi-page .siparis-uretim-align-block .siparis-uretim-nav-col > .siparis-uretim-kriter-row > .vx-col:first-child {
  padding-left: 0;
}

#siparis-uretim-bildirimi-page .kriter-label--spacer {
  visibility: hidden;
  user-select: none;
}

#siparis-uretim-bildirimi-page .siparis-uretim-nav-btn,
#siparis-uretim-bildirimi-page .siparis-uretim-nav-btn.vs-button,
#siparis-uretim-bildirimi-page .siparis-uretim-list-btn,
#siparis-uretim-bildirimi-page .siparis-uretim-list-btn.vs-button {
  height: var(--kriter-field-height) !important;
  min-height: var(--kriter-field-height) !important;
  max-height: var(--kriter-field-height) !important;
  padding: 0 !important;
  border-radius: 4px;
  box-sizing: border-box;
}

#siparis-uretim-bildirimi-page .siparis-uretim-nav-btn .vs-button-text,
#siparis-uretim-bildirimi-page .siparis-uretim-list-btn .vs-button-text,
#siparis-uretim-bildirimi-page .siparis-uretim-nav-btn .vs-button--icon,
#siparis-uretim-bildirimi-page .siparis-uretim-list-btn .vs-button--icon {
  padding: 0 !important;
  line-height: 1 !important;
  font-size: 16px !important;
}

#siparis-uretim-bildirimi-page .siparis-uretim-kriter-row--align-end {
  align-items: flex-end;
}

#siparis-uretim-bildirimi-page .siparis-uretim-list-btn-col {
  min-width: 0;
}

#siparis-uretim-bildirimi-page .siparis-uretim-tart-btn.vs-button {
  height: var(--kriter-field-height) !important;
  min-height: var(--kriter-field-height) !important;
  padding-top: 0 !important;
  padding-bottom: 0 !important;
}

#siparis-uretim-bildirimi-page .kriter-label {
  display: block;
  margin: 0 0 2px 0;
  padding: 0;
  line-height: 1.2;
  font-size: 0.85rem;
}

#siparis-uretim-bildirimi-page .kriter-input-wrap {
  position: relative;
  min-height: var(--kriter-field-height);
}

#siparis-uretim-bildirimi-page .kriter-input-wrap--readonly .vs-con-input,
#siparis-uretim-bildirimi-page .kriter-input-wrap--readonly .vs-con-input-label {
  width: 100%;
  margin-bottom: 0 !important;
}

#siparis-uretim-bildirimi-page .kriter-input-wrap--readonly .vs-input--input {
  height: var(--kriter-field-height) !important;
  min-height: var(--kriter-field-height) !important;
  padding-top: 0 !important;
  padding-bottom: 0 !important;
  line-height: var(--kriter-field-height) !important;
  font-size: 14px !important;
  border-radius: 4px;
  box-sizing: border-box;
}

#siparis-uretim-bildirimi-page .kriter-input-wrap .vs-con-input,
#siparis-uretim-bildirimi-page .kriter-input-wrap .vs-con-input-label,
#siparis-uretim-bildirimi-page .vs-con-input.kriter-input,
#siparis-uretim-bildirimi-page .vs-con-input-label.kriter-input {
  width: 100%;
  margin-bottom: 0 !important;
}

#siparis-uretim-bildirimi-page .kriter-input-wrap .kriter-input .vs-input--input,
#siparis-uretim-bildirimi-page .vs-input.kriter-input .vs-input--input {
  height: var(--kriter-field-height) !important;
  min-height: var(--kriter-field-height) !important;
  padding-top: 0 !important;
  padding-bottom: 0 !important;
  padding-left: 9px !important;
  padding-right: 9px !important;
  line-height: var(--kriter-field-height) !important;
  font-size: 14px !important;
  border-radius: 4px;
  box-sizing: border-box;
}

#siparis-uretim-bildirimi-page .siparis-uretim-not-textarea,
#siparis-uretim-bildirimi-page .siparis-uretim-not-textarea .vs-textarea {
  width: 100%;
}

#siparis-uretim-bildirimi-page .siparis-uretim-not-textarea .vs-textarea {
  margin-top: 0;
  margin-bottom: 0;
}
</style>
