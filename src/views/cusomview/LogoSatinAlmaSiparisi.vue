<template>
  <div style="margin-top: -15px">
    <vs-tabs v-model="tabIndex">
      <vs-tab label="Satınalma Siparişi Oluştur">
        <div class="vx-row">
          <!-- 1 -->
          <div class="vx-col w-full lg:w-2/12">
            <div class="vx-row mb-3">
              <div class="vx-col mt-1 w-full lg:w-4/12">
                <span>Evrak No</span>
              </div>
              <vs-input
                class="vx-col w-full lg:w-8/12"
                size="medium"
                disabled
                v-model="secilenEvrakNo"
                style="color: red !important"
              />
            </div>

            <div class="vx-row mb-3">
              <div class="vx-col mt-1 w-full lg:w-4/12"><span>Tarih</span></div>
              <div class="vx-col w-full lg:w-8/12">
                <vs-input
                  class="w-full"
                  type="date"
                  format="yyyy/MM/dd"
                  size="medium"
                  v-model="secilenTarih"
                ></vs-input>
              </div>
            </div>

            <div class="vx-row mb-3">
              <div class="vx-col mt-1 w-full lg:w-4/12"><span>Zaman</span></div>
              <div class="vx-col w-full lg:w-8/12">
                <vs-input
                  class="w-full"
                  size="medium"
                  disabled
                  v-model="secilenSaat"
                  style="color: red !important"
                />
              </div>
            </div>

            <div class="vx-row mb-3">
              <div class="vx-col mt-1 w-full lg:w-4/12">
                <span>Belge No</span>
              </div>
              <div class="vx-col w-full lg:w-8/12">
                <vs-input
                  class="w-full"
                  size="medium"
                  v-model="secilenBelgeNo"
                />
              </div>
            </div>
          </div>

          <!-- 2 -->
          <div class="vx-col w-full lg:w-2/12">
            <div class="vx-row mb-3">
              <div class="vx-col mt-1 w-full lg:w-4/12">
                <span>Cari Kod</span>
              </div>
              <div class="vx-col w-full lg:w-8/12">
                <v-select
                  label="AD"
                  :filterable="false"
                  :options="musteriler"
                  v-model="secilenMusteri"
                  :getOptionLabel="(musteri) => musteri.AD"
                  @search="musterionSearch"
                  @input="cariSecimCikis"
                >
                  <template slot="no-options">Tedarikçi ara..</template>

                  <template slot="option" slot-scope="option">
                    <div class="d-center">
                      {{ option.AD }} - {{ option.KOD }}
                    </div>
                  </template>

                  <template slot="selected-option" slot-scope="option">
                    <div class="selected d-center">{{ option.AD }}</div>
                  </template>
                </v-select>
              </div>
            </div>

            <div class="vx-row mb-3">
              <div class="vx-col mt-1 w-full lg:w-4/12">
                <span>Cari Ad</span>
              </div>
              <div class="vx-col w-full lg:w-8/12">
                <vs-input
                  class="w-full"
                  size="medium"
                  disabled
                  v-model="secilenMusteri.AD"
                  style="color: red !important"
                />
              </div>
            </div>

            <div class="vx-row mb-3">
              <div class="vx-col mt-1 w-full lg:w-4/12">
                <span>Ödemeler</span>
              </div>
              <div class="vx-col w-full lg:w-8/12">
                <vs-select class="w-full" autocomplete v-model="secilenOdeme">
                  <vs-select-item
                    v-for="(item, index) in odemeler"
                    :key="index"
                    :value="item"
                    :text="item.AD"
                  />
                </vs-select>
              </div>
            </div>

            <div class="vx-row mb-3">
              <div class="vx-col mt-1 w-full lg:w-4/12">
                <span>Tic. İş. Gr.</span>
              </div>
              <div class="vx-col w-full lg:w-8/12">
                <vs-select
                  class="w-full"
                  autocomplete
                  v-model="secilenTicariGrup"
                >
                  <vs-select-item
                    v-for="(item, index) in ticariGruplar"
                    :key="index"
                    :value="item"
                    :text="item.AD"
                  />
                </vs-select>
              </div>
            </div>
          </div>

          <!-- 3 -->
          <div class="vx-col w-full lg:w-2/12">
            <div class="vx-row mb-3">
              <div class="vx-col mt-1 w-full lg:w-4/12">
                <span>İşyeri</span>
              </div>
              <div class="vx-col w-full lg:w-8/12">
                <vs-select class="w-full" autocomplete v-model="secilenFabrika">
                  <vs-select-item
                    v-for="(item, index) in fabrikaBolumIsyerleri"
                    :key="index"
                    :value="item"
                    :text="item.NR + ' - ' + item.AD"
                  />
                </vs-select>
              </div>
            </div>

            <div class="vx-row mb-3">
              <div class="vx-col mt-1 w-full lg:w-4/12"><span>Bölüm</span></div>
              <div class="vx-col w-full lg:w-8/12">
                <vs-select class="w-full" autocomplete v-model="secilenFabrika">
                  <vs-select-item
                    v-for="(item, index) in fabrikaBolumIsyerleri"
                    :key="index"
                    :value="item"
                    :text="item.NR + ' - ' + item.AD"
                  />
                </vs-select>
              </div>
            </div>

            <div class="vx-row mb-3">
              <div class="vx-col mt-1 w-full lg:w-4/12">
                <span>Fabrika</span>
              </div>
              <div class="vx-col w-full lg:w-8/12">
                <vs-select class="w-full" autocomplete v-model="secilenFabrika">
                  <vs-select-item
                    v-for="(item, index) in fabrikaBolumIsyerleri"
                    :key="index"
                    :value="item"
                    :text="item.NR + ' - ' + item.AD"
                  />
                </vs-select>
              </div>
            </div>

            <div class="vx-row mb-3">
              <div class="vx-col mt-1 w-full lg:w-4/12"><span>Ambar</span></div>
              <div class="vx-col w-full lg:w-8/12">
                <vs-select class="w-full" autocomplete v-model="secilenDepo">
                  <vs-select-item
                    v-for="(item, index) in depolar"
                    :key="index"
                    :value="item"
                    :text="item.KOD + ' - ' + item.AD"
                  />
                </vs-select>
              </div>
            </div>
          </div>

          <!-- 4 -->
          <div class="vx-col w-full lg:w-2/12">
            <div class="vx-row mb-3">
              <div class="vx-col mt-1 w-full lg:w-4/12">
                <span>Yük. Tarihi</span>
              </div>
              <div class="vx-col w-full lg:w-8/12">
                <vs-input
                  class="w-full"
                  type="date"
                  format="yyyy/MM/dd"
                  size="medium"
                  v-model="secilenYuklemeTarihi"
                ></vs-input>
              </div>
            </div>

            <div class="vx-row mb-3">
              <div class="vx-col mt-1 w-full lg:w-4/12">
                <span>Tes. Şekli</span>
              </div>
              <div class="vx-col w-full lg:w-8/12">
                <vs-select
                  class="w-full"
                  autocomplete
                  v-model="secilenTeslimatSekli"
                >
                  <vs-select-item
                    v-for="(item, index) in teslimatSekilleri"
                    :key="index"
                    :value="item"
                    :text="item.AD"
                  />
                </vs-select>
              </div>
            </div>

            <div class="vx-row mb-3">
              <div class="vx-col mt-1 w-full lg:w-4/12">
                <span>Satış El.</span>
              </div>
              <div class="vx-col w-full lg:w-8/12">
                <vs-select
                  class="w-full"
                  autocomplete
                  v-model="secilenSatisElemani"
                >
                  <vs-select-item
                    v-for="(item, index) in satisElemanlari"
                    :key="index"
                    :value="item"
                    :text="item.AD"
                  />
                </vs-select>
              </div>
            </div>
          </div>

          <!-- 5 (Butonlar) -->
          <div
            class="vx-col w-full lg:w-4/12 flex flex-col justify-start mt-4 lg:mt-0"
          >
            <div class="vx-row">
              <!-- SATIR 1 -->
              <div class="vx-col w-6/12 mb-2">
                <vs-button
                  color="primary"
                  class="w-full flex items-center justify-center"
                  @click="satirEkle()"
                >
                  <div class="flex items-center justify-center w-full">
                    <feather-icon
                      icon="PlusIcon"
                      size="12"
                      class="mr-2"
                      svgClasses="w-6 h-6"
                    />
                    <span>Satır Ekle</span>
                  </div>
                </vs-button>
              </div>

              <div class="vx-col w-6/12 mb-2">
                <vs-button
                  color="success"
                  class="w-full flex items-center justify-center"
                  @click="kaydet()"
                >
                  <div class="flex items-center justify-center w-full">
                    <feather-icon
                      icon="SaveIcon"
                      size="12"
                      class="mr-2"
                      svgClasses="w-6 h-6"
                    />
                    <span>Kaydet</span>
                  </div>
                </vs-button>
              </div>

              <!-- SATIR 2 -->
              <div class="vx-col w-6/12 mb-2">
                <vs-button
                  color="warning"
                  class="w-full flex items-center justify-center"
                  @click="ekraniTemizle()"
                >
                  <div class="flex items-center justify-center w-full">
                    <feather-icon
                      icon="XCircleIcon"
                      size="12"
                      class="mr-2"
                      svgClasses="w-6 h-6"
                    />
                    <span>Temizle</span>
                  </div>
                </vs-button>
              </div>

              <div class="vx-col w-6/12 mb-2">
                <vs-button
                  color="danger"
                  class="w-full flex items-center justify-center"
                  @click="Sil()"
                >
                  <div class="flex items-center justify-center w-full">
                    <feather-icon
                      icon="Trash2Icon"
                      size="12"
                      class="mr-2"
                      svgClasses="w-6 h-6"
                    />
                    <span>Sil</span>
                  </div>
                </vs-button>
              </div>
            </div>
          </div>
        </div>
        <div class="vx-row">
          <div class="vx-col w-full">
            <DxDataGrid
              :data-source="satinAlmaSource"
              :remote-operations="false"
              :allow-column-resizing="true"
              :allow-column-reordering="true"
              :column-min-width="80"
              :row-alternation-enabled="true"
              :show-borders="true"
              :show-row-lines="true"
              :show-column-headers="true"
              :word-wrap-enabled="true"
              height="40vh"
              @row-updated="editRecord"
            >
              <DxEditing
                :allow-updating="true"
                :allow-adding="false"
                :allow-deleting="false"
                :allow-editing="true"
                mode="cell"
              >
              </DxEditing>
              <DxFilterRow :visible="false" />
              <DxFilterPanel :visible="false" />
              <DxFilterBuilderPopup :position="filterBuilderPopupPosition" />
              <DxHeaderFilter :visible="false" />

              <DxColumnFixing :enabled="true" />

              <DxColumn
                data-field="TUR"
                caption="Türü"
                :width="100"
                cssClass="ColumnsAutomatic"
              >
                <DxLookup
                  :data-source="satirTurler"
                  value-expr="KOD"
                  display-expr="AD"
                />
              </DxColumn>

              <DxColumn
                caption="Masraf Merkezi"
                :width="200"
                cssClass="ColumnsAutomatic"
                cell-template="masraf"
              >
              </DxColumn>
              <template #masraf="{ data }">
                <div class="vx-row">
                  <div class="vx-col w-full">
                    <vs-select
                      class="w-full"
                      autocomplete
                      v-model="data.data.MASRAFMERKEZI"
                    >
                      <vs-select-item
                        :key="index"
                        :value="item"
                        :text="item.MASRAF_AD"
                        v-for="(item, index) in masrafMerkezleri"
                      />
                    </vs-select>
                  </div>
                </div>
              </template>
              <DxColumn
                caption="Kodu"
                :allow-editing="false"
                cell-template="kodgirX"
              />

              <template #kodgirX="{ data }">
                <div class="vx-row">
                  <div class="vx-col w-full">
                    <!-- @change="aramaCikis" -->
                    <vs-select
                      class="w-full"
                      autocomplete
                      v-model="data.data.PRODUCT"
                      @input-change="aramaYap"
                    >
                      <vs-select-item
                        :key="index"
                        :value="item"
                        :text="item.KOD + ' - ' + item.AD"
                        v-for="(item, index) in ortakSearch"
                      />
                    </vs-select>
                  </div>
                </div>
              </template>

              <DxColumn
                data-field="ACIKLAMA"
                caption="Açıklama"
                :allow-editing="true"
                cssClass="ColumnsAutomatic"
              />
              <DxColumn
                data-field="TALEPNO"
                caption="Talep No"
                :allow-editing="false"
                :width="100"
              />

              <DxColumn
                data-field="MIKTAR"
                caption="Miktar"
                :width="100"
                format="#,##0.###"
                data-type="number"
                :allow-editing="true"
                cssClass="ColumnsAutomatic"
              />
              <DxColumn
                data-field="PRODUCT.BIRIM"
                caption="Birim"
                :width="100"
                cssClass="ColumnsAutomatic"
              >
                <DxLookup
                  :data-source="satirBirim"
                  value-expr="AD"
                  display-expr="AD"
                />
              </DxColumn>

              <DxColumn
                data-field="BIRIMFIYAT"
                caption="Birim Fiyat"
                :width="120"
                format="#,##0.###"
                data-type="number"
                :allow-editing="true"
                cssClass="ColumnsAutomatic"
              />

              <DxColumn
                data-field="TOPLAMTUTAR"
                caption="KDV Hariç Tutar"
                :width="120"
                format="#,##0.###"
                data-type="number"
                :allow-editing="false"
              />

              <DxColumn
                caption="Para Birimi"
                :width="120"
                cssClass="ColumnsAutomatic"
                cell-template="parabirimiX"
              >
              </DxColumn>

              <template #parabirimiX="{ data }">
                <div class="vx-row">
                  <div class="vx-col w-full">
                    <vs-select
                      class="w-full"
                      autocomplete
                      v-model="data.data.PARABIRIMI"
                    >
                      <vs-select-item
                        :key="index"
                        :value="item"
                        :text="item.AD"
                        v-for="(item, index) in paraBirimleri"
                      />
                    </vs-select>
                  </div>
                </div>
              </template>

              <DxColumn
                data-field="KDV"
                caption="KDV"
                :width="120"
                cssClass="ColumnsAutomatic"
              >
                <DxLookup
                  :data-source="satirKDV"
                  value-expr="KOD"
                  display-expr="AD"
                />
              </DxColumn>
              <DxColumn
                caption="İşlemler"
                :width="60"
                cell-template="activity"
                fixedPosition="right"
                :fixed="true"
              >
              </DxColumn>

              <template #activity="{ data }">
                <div class="flex items-center justify-center w-full h-full">
                  <vx-tooltip text="Satırı Sil">
                    <vs-button
                      radius
                      size="medium"
                      color="danger"
                      @click="satirSil(data.data)"
                      type="filled"
                      icon-pack="feather"
                      icon="icon-trash"
                    />
                  </vx-tooltip>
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
        <div class="vx-row mt-3">
          <div class="vx-col w-full lg:w-2/12"></div>
          <div class="vx-col w-full lg:w-2/12">
            <div class="vx-row">
              <div class="vx-col w-full">
                <h4>Kullanılacak Para Birimi</h4>
              </div>
            </div>
            <div class="vx-row mt-2">
              <div class="vx-col w-full">
                <vs-radio color="danger" v-model="evrakRadio" vs-value="1"
                  >Yerel Para Birimi</vs-radio
                >
              </div>
            </div>
            <div class="vx-row mt-2">
              <div class="vx-col w-full">
                <vs-radio color="danger" v-model="evrakRadio" vs-value="2"
                  >İşlem Dövizi</vs-radio
                >
              </div>
            </div>
            <div class="vx-row mt-2">
              <div class="vx-col w-full">
                <vs-radio color="danger" v-model="evrakRadio" vs-value="3"
                  >Euro</vs-radio
                >
              </div>
            </div>
          </div>
          <div class="vx-col w-full lg:w-3/12 d-flex flex-column gap-3">
            <div class="vx-row mb-3">
              <div class="vx-col mt-1 w-full lg:w-4/12">
                <span>İşlem Dövizi</span>
              </div>
              <div class="vx-col w-full lg:w-8/12">
                <vs-select
                  class="w-full"
                  autocomplete
                  @input="hesapla"
                  v-model="secilenDoviz"
                  style="max-height: 12px !important; padding: 0px !important"
                >
                  <vs-select-item
                    :key="index"
                    :value="item"
                    :text="item.TARIH + ' - ' + item.DOVIZTURU"
                    v-for="(item, index) in islemDovizleri"
                  />
                </vs-select>
              </div>
            </div>
            <div class="vx-row mb-3">
              <div class="vx-col mt-1 w-full lg:w-4/12">
                <span>İşlem Dövizi Kur</span>
              </div>
              <div class="vx-col w-full lg:w-8/12">
                <vs-input
                  class="w-full"
                  style="color: red !important"
                  type="number"
                  v-model="secilenDoviz.KUR"
                  disabled
                />
              </div>
            </div>
          </div>
          <div class="vx-col w-full lg:w-2/12">
            <div class="vx-row mb-3">
              <div class="vx-col mt-1 w-full lg:w-6/12"></div>
              <div class="vx-col mt-1 w-full lg:w-6/12">
                <span>Yerel Para Birimi</span>
              </div>
            </div>
            <div class="vx-row mb-3">
              <div class="vx-col mt-1 w-full lg:w-6/12">
                <span>Net</span>
              </div>
              <div class="vx-col w-full lg:w-6/12">
                <vs-input
                  class="w-full"
                  style="color: red !important"
                  type="number"
                  v-model="secilenToplamNet"
                  disabled
                />
              </div>
            </div>
            <div class="vx-row mb-3">
              <div class="vx-col mt-1 w-full lg:w-6/12">
                <span>Toplam KDV</span>
              </div>
              <div class="vx-col w-full lg:w-6/12">
                <vs-input
                  class="w-full"
                  style="color: red !important"
                  type="number"
                  v-model="secilenToplamKdv"
                  disabled
                />
              </div>
            </div>

            <div class="vx-row mb-3">
              <div class="vx-col mt-1 w-full lg:w-6/12">
                <span>Toplam</span>
              </div>
              <div class="vx-col w-full lg:w-6/12">
                <vs-input
                  class="w-full"
                  style="color: red !important"
                  type="number"
                  v-model="secilenToplamTutar"
                  disabled
                />
              </div>
            </div>
          </div>
          <div class="vx-col w-full lg:w-1/12">
            <div class="vx-row mb-3">
              <div class="vx-col mt-1 w-full">
                <span>İşlem Dövizi</span>
              </div>
            </div>
            <div class="vx-row mb-3">
              <div class="vx-col w-full">
                <vs-input
                  class="w-full"
                  style="color: red !important"
                  type="number"
                  v-model="secilenToplamNetdoviz"
                  disabled
                />
              </div>
            </div>
            <div class="vx-row mb-3">
              <div class="vx-col w-full">
                <vs-input
                  class="w-full"
                  style="color: red !important"
                  type="number"
                  v-model="secilenToplamKdvdoviz"
                  disabled
                />
              </div>
            </div>

            <div class="vx-row mb-3">
              <div class="vx-col w-full">
                <vs-input
                  class="w-full"
                  style="color: red !important"
                  type="number"
                  v-model="secilenToplamTutardoviz"
                  disabled
                />
              </div>
            </div>
          </div>
          <div class="vx-col w-full lg:w-1/12"></div>
        </div>
      </vs-tab>
      <vs-tab label="Satınalma Talepleri" vs-label="Edit">
        <div class="vx-row mb-3">
          <div class="vx-col w-full lg:w-10/12" style="float: right"></div>
          <div class="vx-col w-full lg:w-2/12" style="float: right">
            <vs-button color="success" class="w-full" @click="TalepleriGetir()"
              >Listele</vs-button
            >
          </div>
        </div>
        <div class="vx-row">
          <div class="vx-col w-full">
            <DxDataGrid
              :data-source="talepSource"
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
              height="550px"
            >
              <DxEditing
                :allow-updating="false"
                :allow-adding="false"
                :allow-deleting="false"
                :allow-editing="false"
                mode="cell"
              ></DxEditing>
              <DxFilterRow :visible="true" />
              <DxFilterPanel :visible="true" />
              <DxFilterBuilderPopup :position="filterBuilderPopupPosition" />
              <DxHeaderFilter :visible="true" />

              <DxColumnFixing :enabled="true" />
              <DxColumn
                data-field="FICHENO"
                :width="120"
                caption="Fişno"
                :visible="true"
              />
              <DxColumn
                data-field="TARIH"
                :width="160"
                caption="Tarih"
                :allow-editing="false"
                data-type="datetime"
                sort-order="desc"
              />

              <DxColumn
                :width="160"
                data-field="STATUS"
                caption="Durum"
                :allow-editing="false"
                cell-template="statusTemplate"
              />

              <template #statusTemplate="{ data }">
                <span
                  :class="{
                    'badge badge-warning': data.data.STATUS == 0,
                    'badge badge-info':
                      data.data.STATUS == 1 || data.data.STATUS == 2,
                    'badge badge-success': data.data.STATUS == 3,
                  }"
                >
                  {{ statusDisplay(data.data) }}
                </span>
              </template>
              <DxColumn
                :width="160"
                data-field="DEPO_AD"
                caption="Depo Kod"
                :allow-editing="false"
              />
              <DxColumn
                :width="160"
                data-field="OLUSTURAN_AD"
                caption="Oluşturan Kullanıcı"
                :allow-editing="false"
              />
              <DxColumn
                data-field="ACIKLAMA"
                caption="Açıklama"
                cssClass="ColumnsColor"
                :allow-editing="true"
              />

              <DxColumn
                caption="İşlemler"
                :width="80"
                cell-template="activity"
              ></DxColumn>
              <template #activity="{ data }">
                <div class="vx-row">
                  <div class="vx-col mx-auto text-center">
                    <vx-tooltip text="Talepleri Gör">
                      <vs-button
                        radius
                        size="medium"
                        color="success"
                        @click="talepGoruntule(data.data)"
                        type="filled"
                        icon-pack="feather"
                        icon="icon-eye"
                      ></vs-button>
                    </vx-tooltip>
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
              <DxPaging :page-size="20" />
            </DxDataGrid>
          </div>
        </div>
      </vs-tab>
      <vs-tab label="Oluşturulmuş Siparişleri" vs-label="Edit">
        <div class="vx-row mb-3">
          <div class="vx-col w-full lg:w-10/12" style="float: right"></div>
          <div class="vx-col w-full lg:w-2/12" style="float: right">
            <vs-button
              color="success"
              class="w-full"
              @click="siparisleriGetir()"
              >Listele</vs-button
            >
          </div>
        </div>
        <div class="vx-row mb-3">
          <div class="vx-col w-full">
            <DxDataGrid
              :data-source="olusturulmusSatinAlmaSource"
              :remote-operations="false"
              :allow-column-resizing="true"
              :allow-column-reordering="true"
              :column-min-width="100"
              :row-alternation-enabled="true"
              :show-borders="true"
              :show-row-lines="true"
              :show-column-headers="true"
              :word-wrap-enabled="true"
              height="600px"
            >
              <DxEditing
                :allow-updating="false"
                :allow-adding="false"
                :allow-deleting="false"
                :allow-editing="false"
                mode="cell"
              ></DxEditing>
              <DxFilterRow :visible="true" />
              <DxFilterPanel :visible="true" />
              <DxFilterBuilderPopup :position="filterBuilderPopupPosition" />
              <DxHeaderFilter :visible="true" />
              <DxColumnFixing :enabled="true" />

              <DxColumn
                :width="120"
                data-field="EVRAKNO"
                caption="Evrak No"
                :allow-editing="false"
                :visible="true"
              />
              <DxColumn
                :width="120"
                data-field="TARIH"
                caption="Tarih"
                :allow-editing="false"
                data-type="date"
                format="yyyy/MM/dd"
                sort-order="desc"
              />
              <DxColumn
                :width="120"
                data-field="CARIKOD"
                caption="Cari Kod"
                :allow-editing="false"
                :visible="true"
              />
              <DxColumn
                data-field="CARIAD"
                caption="Cari Ad"
                :allow-editing="false"
                :visible="true"
              />
              <DxColumn
                data-field="ACIKLAMA"
                caption="Açıklama"
                :allow-editing="false"
                :visible="true"
              />
              <DxColumn
                :width="80"
                data-field="TLTUTAR"
                format="#,##0.00"
                alignment="right"
                data-type="number"
                caption="TL Tutar"
                :visible="true"
              />
              <DxColumn
                :width="50"
                data-field="PARABIRIMI"
                caption="Para Birimi"
                :allow-editing="false"
                :visible="true"
              />
              <DxColumn
                :width="80"
                data-field="DOVIZTUTAR"
                format="#,##0.00"
                alignment="right"
                data-type="number"
                :allow-editing="false"
                caption="Dövizli Tutar"
                :visible="true"
              />
              <DxColumn
                :width="50"
                data-field="DOVIZPARABIRIMI"
                caption="Doviz Birimi"
                :allow-editing="false"
                :visible="true"
              />
              <DxColumn
                :width="120"
                data-field="STATUS"
                caption="Durum"
                :allow-editing="false"
                :visible="true"
              />
              <DxColumn
                caption="İşlemler"
                :width="100"
                cell-template="activity"
              ></DxColumn>
              <template #activity="{ data }">
                <div class="vx-row">
                  <div class="vx-col w-full lg:w-6/12">
                    <vx-tooltip
                      text="Siparişi Düzenle"
                      style="margin-left: 5px"
                    >
                      <vs-button
                        radius
                        size="medium"
                        color="warning"
                        @click="evrakiAc(data.data)"
                        type="filled"
                        icon-pack="feather"
                        icon="icon-edit"
                      ></vs-button>
                    </vx-tooltip>
                  </div>
                </div>
              </template>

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
      </vs-tab>
    </vs-tabs>
    <vs-popup
      class="holamundo"
      title="Talep Görüntüle"
      :active.sync="talepPopup"
    >
      <div class="vx-row">
        <div class="vx-col w-full lg:w-9/12"></div>
        <div class="vx-col w-full lg:w-3/12">
          <vs-button @click="talepAc()" color="success" class="w-full"
            >Talep Oluştur</vs-button
          >
        </div>
      </div>
      <div class="vx-row" style="height: 450px; margin-top: 15px">
        <div class="vx-col w-full">
          <DxDataGrid
            :data-source="talepGorSource"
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
            height="420px"
          >
            <DxEditing
              :allow-updating="false"
              :allow-adding="false"
              :allow-deleting="false"
              :allow-editing="false"
              mode="cell"
            ></DxEditing>
            <DxFilterRow :visible="true" />
            <DxFilterPanel :visible="true" />
            <DxFilterBuilderPopup :position="filterBuilderPopupPosition" />
            <DxHeaderFilter :visible="true" />

            <DxColumnFixing :enabled="true" />
            <DxColumn
              caption="Tür"
              :width="100"
              cell-template="act"
              :visible="true"
            ></DxColumn>
            <template #act="{ data }">
              <div class="vx-row">
                <div class="vx-col w-full">
                  <p v-if="data.data.TUR == '1'">Malzeme</p>
                  <p v-if="data.data.TUR == '4'">Hizmet</p>
                </div>
              </div>
            </template>

            <DxColumn
              :width="160"
              data-field="KOD"
              caption="Kod"
              :allow-editing="false"
            />
            <DxColumn data-field="AD" caption="Ad" :allow-editing="false" />

            <DxColumn
              :width="80"
              data-field="MIKTAR"
              format="#,##0.00"
              alignment="right"
              data-type="number"
              caption="Miktar"
              :visible="true"
            />
            <DxColumn
              :width="160"
              data-field="BIRIM"
              caption="Birim"
              :allow-editing="false"
            />

            <DxColumnFixing :enabled="true" />

            <DxGroupPanel :visible="false" />
            <DxSearchPanel :visible="false" :highlight-case-sensitive="true" />
            <DxGrouping :auto-expand-all="false" />
            <DxPager
              :allowed-page-sizes="pageSizes"
              :show-page-size-selector="true"
            />
            <DxPaging :page-size="20" />
          </DxDataGrid>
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
  DxKeyboardNavigation,
} from "devextreme-vue/data-grid";
import DataSource from "devextreme/data/data_source";
import ArrayStore from "devextreme/data/array_store";
import * as lang from "vuejs-datepicker/src/locale";
import moment from "moment";
import vSelect from "vue-select";
import DxSelectBox from "devextreme-vue/select-box";
import notify from "devextreme/ui/notify";
export default {
  props: ["comp"],
  components: {
    DxSelectBox,
    moment,
    vSelect,
    lang,
    ArrayStore,
    DataSource,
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
  },
  data() {
    return {
      pageSizes: [20, 50, 100, "all"],
      languages: lang,
      format: "dd/MM/yyyy",
      filterBuilderPopupPosition: {
        of: window,
        at: "top",
        my: "top",
        offset: { y: 10 },
      },
      talepGorSource: new DataSource({
        store: new ArrayStore({
          data: null,
          key: "ID",
        }),
      }),
      satinAlmaSource: new DataSource({
        store: new ArrayStore({
          data: null,
          key: "ID",
        }),
      }),
      talepSource: new DataSource({
        store: new ArrayStore({
          data: null,
          key: "ID",
        }),
      }),
      olusturulmusSatinAlmaSource: new DataSource({
        store: new ArrayStore({
          data: null,
          key: "ID",
        }),
      }),
      //Select Modeller
      secilenMusteri: {
        KOD: "",
        AD: "",
        ODEMEREF: 0,
      },
      secilenOdeme: {
        KOD: "",
        AD: "",
        LOGICALREF: 0,
      },
      secilenTeslimatSekli: {
        KOD: "",
        AD: "",
        LOGICALREF: 0,
      },
      secilenTarih: new Date().toISOString().substr(0, 10),
      secilenYuklemeTarihi: new Date().toISOString().substr(0, 10),
      secilenSatisElemani: {
        KOD: "",
        AD: "",
        LOGICALREF: 0,
      },
      secilenDepo: { KOD: "", AD: "", LOGICALREF: 0 },
      secilenTicariGrup: { KOD: "", AD: "", LOGICALREF: 0 },
      secilenEvrakNo: "",
      secilenLogRef: 0,
      secilenSaat: "",
      secilenBelgeNo: "",
      secilenFabrika: { NR: "", AD: "" },
      secilenIsyeri: { NR: "", AD: "" },
      secilenBolum: { NR: "", AD: "" },
      secilenDoviz: "",
      secilenToplamTutar: 0,
      secilenToplamNet: 0,
      secilenToplamKdv: 0,
      secilenToplamTutardoviz: 0,
      secilenToplamNetdoviz: 0,
      secilenToplamKdvdoviz: 0,
      //Select Modeller bitti
      //

      //Array Modelleri
      selectedRowsData: [],
      musteriler: [],
      odemeler: [],
      masrafMerkezleri: [],
      teslimatSekilleri: [],
      satisElemanlari: [],
      depolar: [],
      ticariGruplar: [],
      fabrikaBolumIsyerleri: [],
      paraBirimleri: [],
      islemDovizleri: [],
      satirTurler: [
        { KOD: 0, AD: "Malzeme" },
        { KOD: 4, AD: "Hizmet" },
      ],
      satirKDV: [
        { KOD: 1, AD: "Dahil" },
        { KOD: 0, AD: "Hariç" },
      ],
      satirBirim: [{ AD: "KG" }, { AD: "KOLİ" }, { AD: "ADET" }],
      ortakSearch: [], // Kod Ve Hizmet Aramalrını satır türüne göre veriyorum
      //Array Modelleribitti
      //

      // Popup Aralıgı
      tabIndex: 0, //Satınalma Siparişi Oluştur 0 // Satınalma Talepleri 1 // Oluşturulmuş Siparişleri 2
      evrakRadio: "1", // 3 Euro - 2 İşlem Dövizi - 1 Raporlama Dövizi - 0 Yerel Para Birimi
      secilisatirTuru: 0, // satır türü seçime göre değişecek

      // Talep kısmı modelleri
      seciliTalep: "",
      talepPopup: false,
    };
  },
  computed: {},

  created() {
    this.odemePlanlariGetir();
    this.masrafMerkezleriGetir();
    this.teslimatSekilleriGetir();
    this.satisElemanlariGetir();
    this.depolariGetir();
    this.ticariIslemGruplariGetir();
    this.fabrikaBolumIsyeriBilgisiGetir();
    this.paraBirimleriGetir();
    this.dovizleriGetir();
    this.secilenSaat = moment(new Date()).format("HH:mm:ss");
  },
  methods: {
    // TAB 3 ARALIGI
    async siparisleriGetir() {
      this.olusturulmusSatinAlmaSource = new DataSource({
        store: new ArrayStore({
          data: null,
          key: "ID",
        }),
      });
      this.kriterler1 = {
        queryKey: "OlusturulmusSatinalmaSiparisleriniGetir",
      };
      await this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then((response) => {
          var satirlar = JSON.parse(response.data.data.dataJson);

          satirlar.forEach((or) => {
            this.olusturulmusSatinAlmaSource
              .store()
              .insert(or)
              .then(() => this.olusturulmusSatinAlmaSource.reload());
          });
        });
    },
    async evrakSil(data) {
      this.$vs.dialog({
        type: "confirm",
        color: "danger",
        title: `Satınalma`,
        text:
          data.EVRAKNO +
          " 'lu Satınalma Siparişini silmek istediğinizden eminmisiniz.",
        acceptText: "Sil",
        cancelText: "Vazgeç",
        accept: async () => {
          this.seciliSatir = data;
          var kriterler2 = {
            ModulName: "",
            DocNo: data.EVRAKNO,
          };
          var request = {
            FunctionName: "d7kRun",
            MacroName: "D7KSUP007",
            JsonParams: JSON.stringify(kriterler2),
            MacroKey: "EvrakSil",
          };
          this.$vs.loading();
          var response0 = await this.$http.post(
            "Com/RunMacroWithAuth",
            request
          );
          var response = JSON.parse(response0.data.data);
          this.olusturulmusSatinAlmaSource.store().remove(data.ID);
          this.$vs.loading.close();

          if (response.result == false) {
            this.$vs.dialog({
              color: "danger",
              title: "Hata",
              text: response.message,
              acceptText: "Kapat",
              accept: null,
            });
          }
          this.olusturulmusSatinAlmaSource.reload();
        },
      });
    },
    // Evrakı Tekrar açıp Düzenleme Yapıyorum..
    async evrakiAc(data) {
      this.secilenMusteri.KOD = data.CARIKOD;
      this.secilenMusteri.AD = data.CARIAD;

      this.secilenOdeme == null;
      for (var i = 0; i < this.odemeler.length; i++) {
        if (data.ODEMEKOD == this.odemeler[i].LOGICALREF) {
          this.secilenOdeme = this.odemeler[i];
        }
      }

      this.secilenSatisElemani == null;
      for (var a = 0; a < this.satisElemanlari.length; a++) {
        if (data.SATISELEMANKOD == this.satisElemanlari[a].LOGICALREF) {
          this.secilenSatisElemani = this.satisElemanlari[a];
        }
      }
      this.secilenTicariGrup = { KOD: "", AD: "", LOGICALREF: 0 };
      for (var a = 0; a < this.ticariGruplar.length; a++) {
        if (data.TICARIISLEMGRUPKOD == this.ticariGruplar[a].KOD) {
          this.secilenTicariGrup = this.ticariGruplar[a];
        }
      }
      this.secilenTeslimatSekli = null;
      for (var a = 0; a < this.teslimatSekilleri.length; a++) {
        if (data.TESLIMATSEKLIKOD == this.teslimatSekilleri[a].KOD) {
          this.secilenTeslimatSekli = this.teslimatSekilleri[a];
        }
      }

      this.secilenDepo = null;
      for (var a = 0; a < this.depolar.length; a++) {
        if (data.DEPO_KOD == this.depolar[a].KOD) {
          this.secilenDepo = this.depolar[a];
        }
      }
      this.secilenDoviz = null;
      if (data.DOVIZKOD == 0) {
        this.secilenDoviz =
          this.islemDovizleri.length > 0 ? this.islemDovizleri[0] : null;
      } else {
        this.secilenDoviz = null;
        for (var a = 0; a < this.islemDovizleri.length; a++) {
          if (data.DOVIZKOD == this.islemDovizleri[a].KOD) {
            this.secilenDoviz = this.islemDovizleri[a];
            break;
          }
        }
      }

      this.secilenTarih = moment(data.TARIH).format("YYYY-MM-DD");
      this.secilenSaat = this.formatLogoTime(data.SAAT);
      this.secilenYuklemeTarihi = moment(data.YUKLEMETARIHI).format(
        "YYYY-MM-DD"
      );

      this.secilenBolum.AD = data.BOLUM_AD;
      this.secilenBolum.NR = data.BOLUM_KOD;

      this.secilenFabrika.AD = data.FABRIKA_AD;
      this.secilenFabrika.NR = data.FABRIKA_KOD;

      this.secilenIsyeri.AD = data.ISYERI_AD;
      this.secilenIsyeri.NR = data.ISYERI_KOD;

      this.secilenBelgeNo = data.ACIKLAMA;
      this.secilenEvrakNo = data.EVRAKNO;
      this.secilenLogRef = data.LOGICALREF;

      this.satinAlmaSource = new DataSource({
        store: new ArrayStore({
          data: null,
          key: "ID",
        }),
      });
      this.kriterler1 = {
        metin1: data.LOGICALREF.toString(),
        queryKey: "OlusturulmusSatinalmaSiparisleriSatirGetir",
      };
      await this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then(async (response) => {
          var satirlar = JSON.parse(response.data.data.dataJson);
          for (var i = 0; i < satirlar.length; i++) {
            var masrafMerkez = null;

            if (satirlar[i].MASRAF_KOD > 0) {
              masrafMerkez = this.masrafMerkezleri.find(
                (item) => item.MASRAF_KOD === satirlar[i].MASRAF_KOD
              );
            }
            var newProduct = {
              KOD: satirlar[i].STOKKOD,
              AD: satirlar[i].STOKAD,
              BIRIM: satirlar[i].BIRIMKOD,
            };
            this.ortakSearch.push(newProduct);
            console.log(satirlar[i].PARABIRIMKOD);
            console.log(this.paraBirimleri);
            var newRow = {
              MASRAFMERKEZI: masrafMerkez,
              TUR: satirlar[i].TUR,
              ACIKLAMA: satirlar[i].ACIKLAMA,
              MIKTAR: satirlar[i].MIKTAR,
              BIRIMFIYAT: satirlar[i].BIRIMFIYAT,
              TOPLAMTUTAR: satirlar[i].MIKTAR * satirlar[i].BIRIMFIYAT,
              PARABIRIMI: this.paraBirimleri.filter(
                (item) => item.KOD === parseInt(satirlar[i].PARABIRIMKOD)
              )[0],
              PRODUCT: newProduct,
              KDV: satirlar[i].KDV_DURUM,
              KDVTUTAR: satirlar[i].KDVTUTAR,
              KDVORANI: satirlar[i].KDV,
              LOGICALREF: satirlar[i].LOGICALREF,
              TALEPNO: satirlar[i].TALEPNO,
            };
            this.satinAlmaSource
              .store()
              .insert(newRow)
              .then(() => this.satinAlmaSource.reload());
          }

          await this.hesapla();
          this.tabIndex = 0;
        });

      // Satırları getircem
    },

    // TAB 2 ARALIGI
    async talepGoruntule(data) {
      this.seciliTalep = data;
      this.talepGorSource = new DataSource({
        store: new ArrayStore({
          data: null,
          key: "ID",
        }),
      });

      this.kriterler1 = {
        metin1: data.LOGICALREF.toString(),
        queryKey: "LogoIcSatinalmaTalepSatirlariGetir",
      };
      await this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then((response) => {
          var satirlar = JSON.parse(response.data.data.dataJson);
          satirlar.forEach((or) => {
            this.talepGorSource
              .store()
              .insert(or)
              .then(() => this.talepGorSource.reload());
          });
          if (satirlar.length > 0) {
            this.talepPopup = true;
          } else {
            this.$vs.notify({
              title: "Hata",
              text: "Talep satırları boş olduğu için siparişe dönüşemez..",
              color: "danger",
              position: "bottom-right",
            });
            return;
          }
        });
    },
    async talepAc() {
      await this.ekraniTemizle();
      this.talepPopup = false;
      var satirlar = this.talepGorSource.store()._array;
      for (var i = 0; i < satirlar.length; i++) {
        var newProduct = {
          KOD: satirlar[i].KOD,
          AD: satirlar[i].AD,
          BIRIM: satirlar[i].BIRIM,
        };
        this.ortakSearch.push(newProduct);
        var newRow = {
          MASRAFMERKEZI: { MASRAF_AD: "", MASRAF_KOD: "", MASRAF_REF: "" },
          TUR: satirlar[i].TUR, // Malzeme Standart
          ACIKLAMA: "",
          MIKTAR: satirlar[i].MIKTAR,
          BIRIMFIYAT: 0,
          TOPLAMTUTAR: 0,
          PARABIRIMI: null, //TL Standart
          PRODUCT: newProduct,
          KDV: 1, // Dahil,
          KDVTUTAR: 0,
          KDVORANI: 20,
          TALEPNO: satirlar[i].TALEPNO,
          TALEPLOGICALREF: satirlar[i].SATIRLOGICALREF,
          TALEPMIKTAR: satirlar[i].TALEPMIKTAR,
        };
        for (var a = 0; a < this.paraBirimleri.length; a++) {
          if (this.paraBirimleri[a].KOD == 160) {
            newRow.PARABIRIMI = this.paraBirimleri[a];
          }
        }
        this.satinAlmaSource.store().insert(newRow);
      }

      this.satinAlmaSource.reload();

      this.tabIndex = 0;
    },
    // TAB 2 ARALIGI

    // TAB 1 ARALIGI
    // Satır silme methodu
    async satirSil(satir) {
      this.$vs.dialog({
        type: "confirm",
        color: "danger",
        title: `Satır Sil`,
        text: "Seçili satırı silmek istediğinizden eminmisiniz.?",
        acceptText: "Evet",
        cancelText: "Vazgeç",
        accept: async () => {
          //this.$vs.loading();
          this.satinAlmaSource.store().remove(satir.ID);
          this.satinAlmaSource.reload();
          // this.$vs.loading.close();
        },
      });
    },
    // Satırda Hareket olursa tetiklediğim method
    async editRecord(e) {
      var satir = e.data;
      if (this.secilisatirTuru != satir.TUR) {
        this.secilisatirTuru = satir.TUR;
        satir.PRODUCT = "";
      }
      if (satir.BIRIMFIYAT > 0 && satir.MIKTAR > 0) {
        satir.TOPLAMTUTAR = Number(satir.BIRIMFIYAT) * Number(satir.MIKTAR);
        await this.hesapla();
      } else {
        return;
      }
    },
    // Satırların toplamını hesapladığım alan
    async hesapla() {
      var satirlar = this.satinAlmaSource.store()._array;
      var toplamKDV = 0;
      var toplamTutar = 0;
      var toplamNet = 0;
      for (var i = 0; i < satirlar.length; i++) {
        toplamNet =
          Number(satirlar[i].MIKTAR) * Number(satirlar[i].BIRIMFIYAT) +
          Number(toplamNet);

        if (satirlar[i].KDV == 1) {
          satirlar[i].KDVTUTAR =
            (Number(satirlar[i].MIKTAR) *
              Number(satirlar[i].BIRIMFIYAT) *
              Number(satirlar[i].KDVORANI)) /
            100;
          toplamKDV = Number(satirlar[i].KDVTUTAR) + Number(toplamKDV);
        }

        toplamTutar = Number(toplamNet) + Number(toplamKDV);
      }

      this.secilenToplamTutar = toplamTutar;
      this.secilenToplamTutardoviz = (
        Number(toplamTutar) / Number(this.secilenDoviz.KUR)
      ).toFixed(3);

      this.secilenToplamNet = toplamNet;
      this.secilenToplamNetdoviz = (
        Number(toplamNet) / Number(this.secilenDoviz.KUR)
      ).toFixed(3);

      this.secilenToplamKdv = toplamKDV;
      this.secilenToplamKdvdoviz = (
        Number(toplamKDV) / Number(this.secilenDoviz.KUR)
      ).toFixed(3);
    },
    // Burada satırturu değişimi olduğu taktirde searh ona göre bakılıyor.
    // ortak search burdan doluyo
    // Ortak search üstteki satırdakini silmesin diye burada dolduruluyor.
    async aramaYap(e) {
      var satirlar = this.satinAlmaSource.store()._array;
      this.ortakSearch = [];
      for (var a = 0; a < satirlar.length; a++) {
        if (satirlar[a].PRODUCT != null && satirlar[a].PRODUCT != undefined) {
          if (satirlar[a].PRODUCT.KOD != "" && satirlar[a].PRODUCT.AD != "") {
            this.ortakSearch.push(satirlar[a].PRODUCT);
          }
        }
      }

      if (this.secilisatirTuru == 4) {
        if (e.srcElement.value.length > 3) {
          this.kriterler1 = {
            metin1: e.srcElement.value,
            queryKey: "LogoHizmetleriGetir",
          };
          this.$http
            .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
            .then((res) => {
              var tumSatirlar = JSON.parse(res.data.data.dataJson);

              if (tumSatirlar != null) {
                for (var i = 0; i < tumSatirlar.length; i++) {
                  this.ortakSearch.push(tumSatirlar[i]);
                }
              }
            });
        }
      } else {
        if (e.srcElement.value.length > 3) {
          this.kriterler1 = {
            metin1: e.srcElement.value,
            queryKey: "LogoSatinAlmaUrunkodAdSource",
          };
          this.$http
            .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
            .then((res) => {
              var tumSatirlar = JSON.parse(res.data.data.dataJson);

              if (tumSatirlar != null) {
                for (var i = 0; i < tumSatirlar.length; i++) {
                  this.ortakSearch.push(tumSatirlar[i]);
                }
              }
            });
        }
      }
    },
    async aramaCikis(e) {},
    // Yeni satır eklediğim method
    async satirEkle() {
      var newRow = {
        MASRAFMERKEZI: { MASRAF_AD: "", MASRAF_KOD: "", MASRAF_REF: "" },
        TUR: 0, // Malzeme Standart
        ACIKLAMA: "",
        MIKTAR: 0,
        BIRIMFIYAT: 0,
        TOPLAMTUTAR: 0,
        PARABIRIMI: null, //TL Standart
        PRODUCT: { KOD: "", AD: "", BIRIM: "" },
        KDV: 1, // Dahil,
        KDVTUTAR: 0,
        KDVORANI: 20,
      };
      for (var i = 0; i < this.paraBirimleri.length; i++) {
        if (this.paraBirimleri[i].KOD == 160) {
          newRow.PARABIRIMI = this.paraBirimleri[i];
        }
      }
      this.secilisatirTuru = 0; // ilk satır tip malzeme olarak eklendi
      this.satinAlmaSource
        .store()
        .insert(newRow)
        .then(() => this.satinAlmaSource.reload());
    },
    //kaydet makroya gönderdiğim alan
    async kaydet() {
      if (this.secilenTarih == null || this.secilenTarih == "") {
        this.$vs.notify({
          color: "danger",
          title: "Hata",
          text: "Tarih Seçimi Boş Olamaz!",
        });
        return;
      }
      if (this.secilenMusteri == null) {
        this.$vs.notify({
          color: "danger",
          title: "Hata",
          text: "Tedarikçi Seçimi Boş Olamaz!",
        });
        return;
      } else {
        if (this.secilenMusteri.KOD == "" || this.secilenMusteri.AD == "") {
          this.$vs.notify({
            color: "danger",
            title: "Hata",
            text: "Tedarikçi Seçimi Boş Olamaz!",
          });
          return;
        }
      }
      if (this.secilenTicariGrup == null) {
        this.$vs.notify({
          color: "danger",
          title: "Hata",
          text: "Ticari İşlem Grubu Seçimi Boş Olamaz!",
        });
        return;
      } else {
        if (
          this.secilenTicariGrup.KOD == "" ||
          this.secilenTicariGrup.AD == ""
        ) {
          this.$vs.notify({
            color: "danger",
            title: "Hata",
            text: "Ticari İşlem Grubu Seçimi Boş Olamaz!",
          });
          return;
        }
      }
      if (this.secilenTicariGrup == null) {
        this.$vs.notify({
          color: "danger",
          title: "Hata",
          text: "Ticari İşlem Grubu Seçimi Boş Olamaz!",
        });
        return;
      } else {
        if (
          this.secilenTicariGrup.KOD == "" ||
          this.secilenTicariGrup.AD == ""
        ) {
          this.$vs.notify({
            color: "danger",
            title: "Hata",
            text: "Ticari İşlem Grubu Seçimi Boş Olamaz!",
          });
          return;
        }
      }
      if (this.secilenTeslimatSekli == null) {
        this.$vs.notify({
          color: "danger",
          title: "Hata",
          text: "Teslimat Şekli Seçimi Boş Olamaz!",
        });
        return;
      } else {
        if (
          this.secilenTeslimatSekli.KOD == "" ||
          this.secilenTeslimatSekli.AD == ""
        ) {
          this.$vs.notify({
            color: "danger",
            title: "Hata",
            text: "Teslimat Şekli Seçimi Boş Olamaz!",
          });
          return;
        }
      }
      if (this.secilenOdeme == null) {
        this.$vs.notify({
          color: "danger",
          title: "Hata",
          text: "Ödeme Şekli Seçimi Boş Olamaz!",
        });
        return;
      } else {
        if (this.secilenOdeme.KOD == "" || this.secilenOdeme.AD == "") {
          this.$vs.notify({
            color: "danger",
            title: "Hata",
            text: "Ödeme Şekli Seçimi Boş Olamaz!",
          });
          return;
        }
      }
      if (
        this.secilenYuklemeTarihi == null ||
        this.secilenYuklemeTarihi == ""
      ) {
        this.$vs.notify({
          color: "danger",
          title: "Hata",
          text: "Yükleme Tarih Seçimi Boş Olamaz!",
        });
        return;
      }
      if (this.secilenSatisElemani == null) {
        this.$vs.notify({
          color: "danger",
          title: "Hata",
          text: "Satış Elemanı Seçimi Boş Olamaz!",
        });
        return;
      } else {
        if (
          this.secilenSatisElemani.KOD == "" ||
          this.secilenSatisElemani.AD == ""
        ) {
          this.$vs.notify({
            color: "danger",
            title: "Hata",
            text: "Satış Elemanı Seçimi Boş Olamaz!",
          });
          return;
        }
      }
      if (this.secilenDepo == null) {
        this.$vs.notify({
          color: "danger",
          title: "Hata",
          text: "Depo Seçimi Boş Olamaz!",
        });
        return;
      } else {
        if (this.secilenDepo.KOD == "" || this.secilenDepo.AD == "") {
          this.$vs.notify({
            color: "danger",
            title: "Hata",
            text: "Depo Seçimi Boş Olamaz!",
          });
          return;
        }
      }
      const items = this.satinAlmaSource.store()._array.map((item) => {
        const paraBirimKod =
          item && item.PARABIRIMI && item.PARABIRIMI.KOD
            ? Number(item.PARABIRIMI.KOD)
            : 0;

        const dovizBilgisi = Array.isArray(this.islemDovizleri)
          ? this.islemDovizleri.find((x) => Number(x.KOD) === paraBirimKod)
          : null;

        const kur =
          dovizBilgisi && dovizBilgisi.KUR ? Number(dovizBilgisi.KUR) : 1;
        const birimFiyat =
          item && item.BIRIMFIYAT ? Number(item.BIRIMFIYAT) : 0;

        return {
          ...item,
          DOVIZLI_BIRIMFIYAT:
            kur > 0 ? Number((birimFiyat / kur).toFixed(6)) : 0,
        };
      });
      var sendModel = {
        Items: items, // Satın alma satırları

        LOGICALREF: this.secilenLogRef,

        ACIKLAMA: this.secilenBelgeNo, // Bu alana açıklama giriliyormuş
        EVRAKNO: this.secilenEvrakNo,
        EVR_RADIO: this.evrakRadio,

        MUS_KOD: this.secilenMusteri.KOD,
        MUS_AD: this.secilenMusteri.AD,

        ODE_KOD: this.secilenOdeme.KOD,
        ODE_AD: this.secilenOdeme.AD,
        ODE_LOGICALREF: this.secilenOdeme.LOGICALREF,

        TES_KOD: this.secilenTeslimatSekli.KOD,
        TES_AD: this.secilenTeslimatSekli.AD,
        TES_LOGICALREF: this.secilenTeslimatSekli.LOGICALREF,

        DEP_KOD: this.secilenDepo.KOD,
        DEP_AD: this.secilenDepo.AD,
        DEP_LOGICALREF: this.secilenDepo.LOGICALREF,

        TIC_KOD: this.secilenTicariGrup.KOD,
        TIC_AD: this.secilenTicariGrup.AD,
        TIC_LOGICALREF: this.secilenTicariGrup.LOGICALREF,

        DOV_KOD: this.secilenDoviz.KOD,
        DOV_TURU: this.secilenDoviz.DOVIZTURU,
        DOV_KUR: this.secilenDoviz.KUR,
        DOV_TARIH: this.secilenDoviz.TARIH,

        EVR_TARIH: moment(this.secilenTarih).format("YYYY/MM/DD"),
        EVR_SAAT: this.secilenSaat,
        YUK_TARIH: moment(this.secilenYuklemeTarihi).format("YYYY/MM/DD"),

        BOL_KOD: this.secilenBolum.NR,
        BOL_AD: this.secilenBolum.AD,

        FAB_KOD: this.secilenFabrika.NR,
        FAB_AD: this.secilenFabrika.AD,

        ISY_KOD: this.secilenIsyeri.NR,
        ISY_AD: this.secilenIsyeri.AD,

        TOPLAM_TUTAR: this.secilenToplamTutar,
        TOPLAM_KDV: this.secilenToplamKdv,
        NET_TUTAR: this.secilenToplamNet,

        PARABIRIMI: this.secilenDoviz.DOVIZTURU,

        DOV_TOP_TUTAR: this.secilenToplamTutardoviz,
        DOV_TOP_KDV: this.secilenToplamKdvdoviz,
        DOV_NET_TUTAR: this.secilenToplamNetdoviz,
        DOVIZ_BIRIMI: this.secilenDoviz.DOVIZTURU,
      };

      this.$vs.loading();

      var jsonconvert = JSON.stringify(sendModel);
      var request = {
        FunctionName: "d7kRun",
        MacroName: "D7KSUP007",
        JsonParams: jsonconvert,
        MacroKey: "LogoSatinalmaSiparisiOlustur",
      };
      await this.$http
        .post("Com/RunMacroWithAuth", request)
        .then((response0) => {
          var response = JSON.parse(response0.data.data);
          if (response.result == true) {
            this.$vs.notify({
              title: "Başarılı",
              text: "İşlem Başarılı.",
              color: "success",
              position: "top-center",
            });
            this.SonSatinAlmaSiparisleriGetir(response.data);
            this.$vs.loading.close();
          } else {
            this.$vs.loading.close();
            this.$vs.notify({
              title: "Hata",
              text:
                "İşlem Hatalı Lütfen Tekrar Deneyiniz !!" + response.message,
              color: "danger",
              position: "top-center",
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
    async Sil() {},
    async ekraniTemizle() {
      this.satinAlmaSource = new DataSource({
        store: new ArrayStore({
          data: null,
          key: "ID",
        }),
      });
      this.secilenMusteri = {
        AD: "",
        KOD: "",
        ODEMEREF: 0,
      };

      this.secilenOdeme = null;
      this.secilenTeslimatSekli = null;
      this.secilenSatisElemani = null;
      this.secilenTicariGrup = null;
      this.secilenDepo = null;
      this.secilenTarih = new Date().toISOString().substr(0, 10);
      this.secilenYuklemeTarihi = new Date().toISOString().substr(0, 10);
      this.secilenEvrakNo = "";
      this.secilenLogRef = 0;

      this.secilenSaat = moment(new Date()).format("HH:mm:ss");
      this.secilenBelgeNo = "";

      this.secilenToplamTutar = 0;
      this.secilenToplamNet = 0;
      this.secilenToplamKdv = 0;
      this.secilenToplamTutardoviz = 0;
      this.secilenToplamNetdoviz = 0;
      this.secilenToplamKdvdoviz = 0;
    },
    async TalepleriGetir() {
      this.talepSource = new DataSource({
        store: new ArrayStore({
          data: null,
          key: "ID",
        }),
      });
      this.kriterler1 = {
        queryKey: "LogoIcSatinalmaTalepleriniGetir",
      };
      this.$vs.loading();
      await this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then((response) => {
          var satirlar = JSON.parse(response.data.data.dataJson);

          satirlar.forEach((or) => {
            this.talepSource
              .store()
              .insert(or)
              .then(() => this.talepSource.reload());
          });
          this.$vs.loading.close();
        });
    },
    musterionSearch(search, loading) {
      if (search.length >= 4) {
        loading(true);
        search = search.toUpperCase();
        this.musterisearch(loading, search);
      }
    },
    async cariSecimCikis() {
      if (this.secilenMusteri && this.secilenMusteri.ODEMEREF > 0) {
        const bulunan = this.odemeler.find(
          (item) => this.secilenMusteri.ODEMEREF == item.LOGICALREF
        );

        if (bulunan) {
          this.secilenOdeme = bulunan;
        }
      }
    },
    musterisearch(loading, search, vm) {
      this.kriterler1 = {
        metin1: search,
        queryKey: "LogoSatinalmaCarikodAdSource",
      };
      this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then((res) => {
          this.musteriler = JSON.parse(res.data.data.dataJson);

          loading(false);
        });
    },

    // TAB 1 ARALIGI

    /// Baslangıc kısmı
    async odemePlanlariGetir() {
      this.kriterler1 = {
        queryKey: "LogoOdemePlanlari",
      };
      await this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then((response) => {
          var satirlar = JSON.parse(response.data.data.dataJson);
          this.odemeler = satirlar;
        });
    },
    async masrafMerkezleriGetir() {
      this.kriterler1 = {
        queryKey: "LogoMasrafMerkezleri",
      };
      await this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then((response) => {
          var satirlar = JSON.parse(response.data.data.dataJson);
          this.masrafMerkezleri = satirlar;
        });
    },
    async teslimatSekilleriGetir() {
      this.kriterler1 = {
        queryKey: "LogoTeslimatSekilleri",
      };
      await this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then((response) => {
          var satirlar = JSON.parse(response.data.data.dataJson);
          this.teslimatSekilleri = satirlar;
        });
    },
    async satisElemanlariGetir() {
      this.kriterler1 = {
        queryKey: "LogoSatisElemaniKodlari",
      };
      await this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then((response) => {
          var satirlar = JSON.parse(response.data.data.dataJson);
          this.satisElemanlari = satirlar;
        });
    },
    async depolariGetir() {
      this.kriterler1 = {
        queryKey: "LogoDepolariGetir",
      };
      await this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then((response) => {
          var satirlar = JSON.parse(response.data.data.dataJson);
          this.depolar = satirlar;
        });
    },
    async ticariIslemGruplariGetir() {
      this.kriterler1 = {
        queryKey: "LogoTicariIslemGruplari",
      };
      await this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then((response) => {
          var satirlar = JSON.parse(response.data.data.dataJson);
          this.ticariGruplar = satirlar;
        });
    },
    async fabrikaBolumIsyeriBilgisiGetir() {
      this.kriterler1 = {
        queryKey: "LogoFabrikaBolumIsyeri",
      };
      await this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then((response) => {
          var satirlar = JSON.parse(response.data.data.dataJson);
          this.fabrikaBolumIsyerleri = satirlar;
          this.secilenFabrika = this.fabrikaBolumIsyerleri[0];
          this.secilenIsyeri = this.fabrikaBolumIsyerleri[0];
          this.secilenBolum = this.fabrikaBolumIsyerleri[0];
        });
    },
    async paraBirimleriGetir() {
      this.kriterler1 = {
        queryKey: "LogoParaBirimleriGetir",
      };
      await this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then((response) => {
          var satirlar = JSON.parse(response.data.data.dataJson);
          this.paraBirimleri = satirlar;
        });
    },
    async dovizleriGetir() {
      this.kriterler1 = {
        queryKey: "LogoKurBilgileriniGetir",
      };
      await this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then((response) => {
          var satirlar = JSON.parse(response.data.data.dataJson);
          satirlar.forEach((x) => {
            x.TARIH = moment(x.TARIH).format("DD/MM/YYYY");
          });
          this.islemDovizleri = satirlar;
          this.secilenDoviz = this.islemDovizleri[0];
        });
    },
    async SonSatinAlmaSiparisleriGetir(data) {
      this.kriterler1 = {
        queryKey: "SatinAlmaSiparisleriSonEvrakGetir",
        metin1: data.toString(),
      };
      await this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then(async (response) => {
          var evraklar = JSON.parse(response.data.data.dataJson);
          if (evraklar.length === 1) {
            await this.evrakiAc(evraklar[0]);
          }
        });
    },
    statusDisplay(rowData) {
      switch (rowData.STATUS) {
        case 0:
          return "Öneri";
        case 1:
        case 2:
          return "Karşılanıyor";
        case 3:
          return "Karşılandı";
        default:
          return "";
      }
    },
    formatLogoTime(timeValue) {
      if (!timeValue) return "";

      const saat = (timeValue >> 24) & 0xff;
      const dakika = (timeValue >> 16) & 0xff;
      const saniye = (timeValue >> 8) & 0xff;

      return (
        String(saat).padStart(2, "0") +
        ":" +
        String(dakika).padStart(2, "0") +
        ":" +
        String(saniye).padStart(2, "0")
      );
    },
  },
};
</script>
<style type="text/css">
.ColumnsAutomatic {
  color: #db4747;
  background-color: aliceblue;
}
</style>
<style scoped>
[dir] .vs-input input,
[dir] .vs-input__input,
[dir] .vs-input--input {
  font-size: 14px !important;
  padding: 9px !important;
}
</style>
