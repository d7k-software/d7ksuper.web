<template>
  <div style="margin-top:-15px">
    <vs-tabs v-model="tabIndex">
      <vs-tab label="Satınalma Siparişi Oluştur">
        <div class="vx-row">
          <div class="vx-col w-full lg:w-2/12">
            <div class="vx-row mb-3">
              <div class="vx-col mt-1 w-full lg:w-4/12">
                <span>Evrak No</span>
              </div>
              <div class="vx-col w-full lg:w-8/12">
                <vs-input
                  class="w-full"
                  size="small"
                  disabled
                  v-model="secilenEvrakNo"
                  style="color:red !important"
                />
              </div>
            </div>
            <div class="vx-row mb-3">
              <div class="vx-col mt-1 w-full lg:w-4/12">
                <span>Tarih</span>
              </div>
              <div class="vx-col w-full lg:w-8/12">
                <vs-input
                  class="w-full"
                  type="date"
                  format="yyyy/MM/dd"
                  size="small"
                  v-model="secilenTarih"
                ></vs-input>
              </div>
            </div>
            <div class="vx-row mb-3">
              <div class="vx-col mt-1 w-full lg:w-4/12">
                <span>Zaman</span>
              </div>
              <div class="vx-col w-full lg:w-8/12">
                <vs-input
                  style="color:red !important"
                  size="small"
                  v-model="secilenSaat"
                  disabled
                  class="w-full"
                />
              </div>
            </div>
            <div class="vx-row mb-3">
              <div class="vx-col mt-1 w-full lg:w-4/12">
                <span>Belge No</span>
              </div>
              <div class="vx-col w-full lg:w-8/12">
                <vs-input size="small" v-model="secilenBelgeNo" class="w-full" />
              </div>
            </div>
          </div>
          <div class="vx-col w-full lg:w-2/12">
            <div class="vx-row mb-3">
              <div class="vx-col mt-1 w-full lg:w-4/12">
                <span>Cari Kod</span>
              </div>
              <div class="vx-col w-full lg:w-8/12">
                <vx-input-group prependClasses="border border-solid border-grey border-r-0">
                  <template slot="prepend">
                    <div class="prepend-text">
                      <a href="#" @click="cariSecim()" class="flex items-center text-sm">
                        <feather-icon icon="EditIcon" svgClasses="w-5 h-5" />
                      </a>
                    </div>
                  </template>
                  <vs-input
                    class="w-full"
                    size="small"
                    v-model="secilenMusteri.KOD"
                    disabled
                    style="color:red !important"
                  />
                </vx-input-group>
              </div>
            </div>
            <div class="vx-row mb-3">
              <div class="vx-col mt-1 w-full lg:w-4/12">
                <span>Cari Ad</span>
              </div>
              <div class="vx-col w-full lg:w-8/12">
                <vs-input
                  class="w-full"
                  size="small"
                  v-model="secilenMusteri.AD"
                  disabled
                  style="color:red !important"
                />
              </div>
            </div>
            <div class="vx-row mb-3">
              <div class="vx-col mt-1 w-full lg:w-4/12">
                <span>Ödemeler</span>
              </div>
              <div class="vx-col w-full lg:w-8/12">
                <vs-select
                  class="w-full"
                  autocomplete
                  v-model="secilenOdeme"
                  style="max-height:12px !important;padding:0px !important"
                >
                  <vs-select-item
                    :key="index"
                    :value="item"
                    :text="item.AD"
                    v-for="(item, index) in odemeler"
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
                  style="max-height:12px !important;padding:0px !important"
                >
                  <vs-select-item
                    :key="index"
                    :value="item"
                    :text="item.AD"
                    v-for="(item, index) in ticariGruplar"
                  />
                </vs-select>
              </div>
            </div>
          </div>
          <div class="vx-col w-full lg:w-2/12">
            <div class="vx-row mb-3">
              <div class="vx-col mt-1 w-full lg:w-4/12">
                <span>İşyeri</span>
              </div>
              <div class="vx-col w-full lg:w-8/12">
                <vs-select
                  class="w-full"
                  autocomplete
                  v-model="secilenFabrika"
                  style="max-height:12px !important;padding:0px !important"
                >
                  <vs-select-item
                    :key="index"
                    :value="item"
                    :text="item.NR+' - '+item.AD"
                    v-for="(item, index) in fabrikaBolumIsyerleri"
                  />
                </vs-select>
              </div>
            </div>
            <div class="vx-row mb-3">
              <div class="vx-col mt-1 w-full lg:w-4/12">
                <span>Bölüm</span>
              </div>
              <div class="vx-col w-full lg:w-8/12">
                <vs-select
                  class="w-full"
                  autocomplete
                  v-model="secilenFabrika"
                  style="max-height:12px !important;padding:0px !important"
                >
                  <vs-select-item
                    :key="index"
                    :value="item"
                    :text="item.NR+' - '+item.AD"
                    v-for="(item, index) in fabrikaBolumIsyerleri"
                  />
                </vs-select>
              </div>
            </div>
            <div class="vx-row mb-3">
              <div class="vx-col mt-1 w-full lg:w-4/12">
                <span>Fabrika</span>
              </div>
              <div class="vx-col w-full lg:w-8/12">
                <vs-select
                  class="w-full"
                  autocomplete
                  v-model="secilenFabrika"
                  style="max-height:12px !important;padding:0px !important"
                >
                  <vs-select-item
                    :key="index"
                    :value="item"
                    :text="item.NR+' - '+item.AD"
                    v-for="(item, index) in fabrikaBolumIsyerleri"
                  />
                </vs-select>
              </div>
            </div>
            <div class="vx-row mb-3">
              <div class="vx-col mt-1 w-full lg:w-4/12">
                <span>Ambar</span>
              </div>
              <div class="vx-col w-full lg:w-8/12">
                <vs-select
                  class="w-full"
                  autocomplete
                  v-model="secilenDepo"
                  style="max-height:12px !important;padding:0px !important"
                >
                  <vs-select-item
                    :key="index"
                    :value="item"
                    :text="item.KOD+' - '+item.AD"
                    v-for="(item, index) in depolar"
                  />
                </vs-select>
              </div>
            </div>
          </div>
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
                  size="small"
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
                  style="max-height:12px !important;padding:0px !important"
                >
                  <vs-select-item
                    :key="index"
                    :value="item"
                    :text="item.AD"
                    v-for="(item, index) in teslimatSekilleri"
                  />
                </vs-select>
              </div>
            </div>
          </div>
          <div class="vx-col w-full lg:w-3/12">
            <div class="vx-row mb-3">
              <div class="vx-col mt-1 w-full lg:w-4/12">
                <span>Satış El.</span>
              </div>
              <div class="vx-col w-full lg:w-8/12">
                <vs-select
                  class="w-full"
                  autocomplete
                  v-model="secilenSatisElemani"
                  style="max-height:12px !important;padding:0px !important"
                >
                  <vs-select-item
                    :key="index"
                    :value="item"
                    :text="item.AD"
                    v-for="(item, index) in satisElemanlari"
                  />
                </vs-select>
              </div>
            </div>
          </div>
          <div class="vx-col w-full lg:w-1/12" style="float: right">
            <div class="vx-row mb-3">
              <div class="vx-col mt-1 w-full">
                <vs-button size="small" @click="kaydet()" color="success" class="w-full">Kaydet</vs-button>
              </div>
            </div>
            <div class="vx-row mb-3">
              <div class="vx-col mt-1 w-full">
                <vs-button size="small" @click="vazgec()" color="danger" class="w-full">Temizle</vs-button>
              </div>
            </div>
            <div class="vx-row mb-3">
              <div class="vx-col mt-1 w-full">
                <vs-button
                  size="small"
                  icon-pack="feather"
                  icon="icon-plus"
                  @click="satirEkle()"
                  color="black"
                  class="w-full"
                >Satır Ekle</vs-button>
              </div>
            </div>
            <div class="vx-row mb-3">
              <div class="vx-col mt-1 w-full">
                <vs-button
                  size="small"
                  icon-pack="feather"
                  icon="icon-plus"
                  @click="testEt()"
                  color="black"
                  class="w-full"
                >Test</vs-button>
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
              height="400px"
              @row-updated="editRecord"
            >
              <DxEditing
                :allow-updating="true"
                :allow-adding="false"
                :allow-deleting="false"
                :allow-editing="true"
                mode="cell"
              ></DxEditing>
              <DxFilterRow :visible="false" />
              <DxFilterPanel :visible="false" />
              <DxFilterBuilderPopup :position="filterBuilderPopupPosition" />
              <DxHeaderFilter :visible="false" />

              <DxColumnFixing :enabled="true" />

              <DxColumn data-field="TUR" caption="Türü" :width="120" cssClass="ColumnsAutomatic">
                <DxLookup :data-source="satirTurler" value-expr="KOD" display-expr="AD" />
              </DxColumn>

              <DxColumn
                caption="Masraf Merkezi"
                :width="220"
                cssClass="ColumnsAutomatic"
                cell-template="masraf"
              ></DxColumn>
              <template #masraf="{ data }">
                <div class="vx-row">
                  <div class="vx-col w-full">
                    <vs-select class="w-full" autocomplete v-model="data.data.MASRAFMERKEZI">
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
              <DxColumn :width="500" caption="Kodu" :allow-editing="false" cell-template="kodgirX" />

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
                :width="400"
                data-field="ACIKLAMA"
                caption="Açıklama"
                :allow-editing="true"
                cssClass="ColumnsAutomatic"
              />

              <DxColumn
                data-field="MIKTAR"
                caption="Miktar"
                :width="160"
                format="#,##0.###"
                data-type="number"
                :allow-editing="true"
                cssClass="ColumnsAutomatic"
              />
              <DxColumn
                data-field="PRODUCT.BIRIM"
                caption="Birim"
                :width="200"
                cssClass="ColumnsAutomatic"
              >
                <DxLookup :data-source="satirBirim" value-expr="AD" display-expr="AD" />
              </DxColumn>

              <DxColumn
                data-field="BIRIMFIYAT"
                caption="Birim Fiyat"
                :width="160"
                format="#,##0.###"
                data-type="number"
                :allow-editing="true"
                cssClass="ColumnsAutomatic"
              />

              <DxColumn
                data-field="TOPLAMTUTAR"
                caption="KDV Hariç Tutar"
                :width="160"
                format="#,##0.###"
                data-type="number"
                :allow-editing="false"
              />

              <DxColumn
                caption="Para Birimi"
                :width="120"
                cssClass="ColumnsAutomatic"
                cell-template="parabirimiX"
              ></DxColumn>

              <template #parabirimiX="{ data }">
                <div class="vx-row">
                  <div class="vx-col w-full">
                    <vs-select class="w-full" autocomplete v-model="data.data.PARABIRIMI">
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

              <DxColumn data-field="KDV" caption="KDV" :width="200" cssClass="ColumnsAutomatic">
                <DxLookup :data-source="satirKDV" value-expr="KOD" display-expr="AD" />
              </DxColumn>
              <DxColumn
                caption="İşlemler"
                :width="60"
                cell-template="activity"
                fixedPosition="right"
                :fixed="true"
              ></DxColumn>
              <template #activity="{ data }">
                <div class="vx-row">
                  <div class="vx-col w-full lg:w-6/12">
                    <vx-tooltip text="Satırı Sil" style="margin-right: 5px">
                      <vs-button
                        radius
                        size="small"
                        color="danger"
                        @click="satirSil(data.data)"
                        type="filled"
                        icon-pack="feather"
                        icon="icon-trash"
                      ></vs-button>
                    </vx-tooltip>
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
        <div class="vx-row mt-3">
          <div class="vx-col w-full lg:w-2/12">
            <!-- <div class="vx-row">
              <div class="vx-col w-full">
                <h4>Kullanılacak Para Birimi</h4>
              </div>
            </div>
            <div class="vx-row mt-2">
              <div class="vx-col w-full">
                <vs-radio color="danger" v-model="evrakRadio" vs-value="A">Raporlama Dövizi</vs-radio>
              </div>
            </div>
            <div class="vx-row mt-2">
              <div class="vx-col w-full">
                <vs-radio color="danger" v-model="evrakRadio" vs-value="B">İşlem Dövizi</vs-radio>
              </div>
            </div>
            <div class="vx-row mt-2">
              <div class="vx-col w-full">
                <vs-radio color="danger" v-model="evrakRadio" vs-value="C">Euro</vs-radio>
              </div>
            </div>-->
          </div>
          <div class="vx-col w-full lg:w-2/12">
            <div class="vx-row">
              <div class="vx-col w-full">
                <h4>Kullanılacak Para Birimi</h4>
              </div>
            </div>
            <div class="vx-row mt-2">
              <div class="vx-col w-full">
                <vs-radio color="danger" v-model="satirRadio" vs-value="1">Yerel Para Birimi</vs-radio>
              </div>
            </div>
            <div class="vx-row mt-2">
              <div class="vx-col w-full">
                <vs-radio color="danger" v-model="satirRadio" vs-value="2">İşlem Dövizi</vs-radio>
              </div>
            </div>
            <!-- <div class="vx-row mt-2">
              <div class="vx-col w-full">
                <vs-radio color="danger" v-model="satirRadio" vs-value="3">Euro</vs-radio>
              </div>
            </div>-->
            <!-- <div class="vx-row mt-2">
              <div class="vx-col w-full">
                <vs-radio color="danger" v-model="satirRadio" vs-value="4">Fiyatlandırma Dövizi</vs-radio>
              </div>
            </div>-->
          </div>
          <div class="vx-col w-full lg:w-3/12">
            <div class="vx-row mb-3">
              <div class="vx-col mt-1 w-full lg:w-4/12">
                <span>İşlem Dövizi</span>
              </div>
              <div class="vx-col w-full lg:w-8/12">
                <vs-select
                  class="w-full"
                  autocomplete
                  v-model="secilenDoviz"
                  style="max-height:12px !important;padding:0px !important"
                >
                  <vs-select-item
                    :key="index"
                    :value="item"
                    :text="item.TARIH+' - '+item.DOVIZTURU"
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
                  style="color:red !important"
                  type="number"
                  v-model="secilenDoviz.KUR"
                  disabled
                />
              </div>
            </div>
          </div>
          <div class="vx-col w-full lg:w-1/12"></div>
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
                  style="color:red !important"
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
                  style="color:red !important"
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
                  style="color:red !important"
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
                  style="color:red !important"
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
                  style="color:red !important"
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
                  style="color:red !important"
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
            <vs-button color="success" class="w-full" @click="TalepleriGetir()">Listele</vs-button>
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
              <DxColumn data-field="FICHENO" :width="120" caption="Fişno" :visible="true" />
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
                data-field="DEPO_KOD"
                caption="Depo Kod"
                :allow-editing="false"
              />
              <DxColumn :width="160" data-field="STATUS" caption="Durum" :allow-editing="false" />
              <DxColumn
                :width="160"
                data-field="OLUSTURAN"
                caption="Oluşturan Kullanıcı"
                :allow-editing="false"
              />
              <DxColumn
                data-field="ACIKLAMA"
                caption="Açıklama"
                cssClass="ColumnsColor"
                :allow-editing="true"
              />

              <DxColumn caption="İşlemler" :width="80" cell-template="activity"></DxColumn>
              <template #activity="{ data }">
                <div class="vx-row">
                  <div class="vx-col mx-auto text-center">
                    <vx-tooltip text="Talepleri Gör">
                      <vs-button
                        radius
                        size="small"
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
              <DxSearchPanel :visible="false" :highlight-case-sensitive="true" />
              <DxGrouping :auto-expand-all="false" />
              <DxPager :allowed-page-sizes="pageSizes" :show-page-size-selector="true" />
              <DxPaging :page-size="20" />
            </DxDataGrid>
          </div>
        </div>
      </vs-tab>
      <vs-tab label="Oluşturulmuş Siparişleri" vs-label="Edit">
        <div class="vx-row mb-3">
          <div class="vx-col w-full lg:w-10/12" style="float: right"></div>
          <div class="vx-col w-full lg:w-2/12" style="float: right">
            <vs-button color="success" class="w-full" @click="siparisleriGetir()">Listele</vs-button>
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
                data-field="EVR_TARIH"
                caption="Tarih"
                :allow-editing="false"
                data-type="date"
                sort-order="desc"
              />
              <DxColumn
                data-field="EVR_DURUM"
                caption="Durumu"
                :allow-editing="false"
                :visible="true"
              />
              <DxColumn
                data-field="EVRAKNO"
                caption="Evrak No"
                :allow-editing="false"
                :visible="true"
              />
              <DxColumn
                data-field="MUS_KOD"
                caption="Cari Kod"
                :allow-editing="false"
                :visible="true"
              />
              <DxColumn
                data-field="MUS_AD"
                caption="Cari Ad"
                :allow-editing="false"
                :visible="true"
              />
              <DxColumn
                :width="80"
                data-field="TOPLAM_TUTAR"
                format="#,##0.00"
                alignment="right"
                data-type="number"
                caption="TL Tutar"
                :visible="false"
              />
              <DxColumn
                :width="120"
                data-field="PRICEUNIT"
                caption="Para Birimi"
                :allow-editing="false"
                :visible="true"
              />
              <DxColumn
                :width="80"
                data-field="DOV_TOP_TUTAR"
                format="#,##0.00"
                alignment="right"
                data-type="number"
                :allow-editing="false"
                caption="Dövizli Tutar"
                :visible="true"
              />
              <DxColumn
                :width="120"
                data-field="DOVIZ_BIRIMI"
                caption="Doviz Birimi"
                :allow-editing="false"
                :visible="true"
              />
              <DxColumn caption="İşlemler" :width="100" cell-template="activity"></DxColumn>
              <template #activity="{ data }">
                <div class="vx-row">
                  <div class="vx-col w-full lg:w-6/12">
                    <vx-tooltip text="Siparişi Düzenle" style="margin-left: 5px;">
                      <vs-button
                        radius
                        size="small"
                        color="warning"
                        @click="evrakiAc(data.data)"
                        type="filled"
                        icon-pack="feather"
                        icon="icon-edit"
                      ></vs-button>
                    </vx-tooltip>
                  </div>
                  <div class="vx-col w-full lg:w-6/12">
                    <vx-tooltip text="Siparişi Sil" style="margin-right: 5px">
                      <vs-button
                        radius
                        size="small"
                        color="danger"
                        @click="evrakSil(data.data)"
                        type="filled"
                        icon-pack="feather"
                        icon="icon-trash"
                      ></vs-button>
                    </vx-tooltip>
                  </div>
                </div>
              </template>

              <DxGroupPanel :visible="false" />
              <DxSearchPanel :visible="false" :highlight-case-sensitive="true" />
              <DxGrouping :auto-expand-all="false" />
              <DxPager :allowed-page-sizes="pageSizes" :show-page-size-selector="true" />
              <DxPaging :page-size="100" />
            </DxDataGrid>
          </div>
        </div>
      </vs-tab>
    </vs-tabs>
    <vs-popup class="holamundo" title="Cari Seçimi" :active.sync="cariPopup">
      <div class="vx-row" style="height:450px">
        <div class="vx-col w-full lg:w-10/12">
          <v-select
            label="AD"
            :filterable="false"
            :options="musteriler"
            v-model="secilenMusteri"
            :getOptionLabel="(musteriler) => musteriler.AD"
            @search="musterionSearch"
            @input="cariSecimCikis"
          >
            <!-- @input="urunsearchClear" -->
            <template slot="no-options">Tedarikçi ara..</template>
            <template slot="option" slot-scope="option">
              <div class="d-center">{{ option["AD"] }} - {{ option["KOD"] }}</div>
            </template>
            <template slot="selected-option" slot-scope="option">
              <div class="selected d-center">{{ option["AD"] }}</div>
            </template>
          </v-select>
        </div>
        <div class="vx-col w-full lg:w-2/12">
          <vs-button @click="cariSec()" color="danger" class="w-full">Tamam</vs-button>
        </div>
      </div>
    </vs-popup>
    <vs-popup class="holamundo" title="Talep Görüntüle" :active.sync="talepPopup">
      <div class="vx-row">
        <div class="vx-col w-full lg:w-9/12"></div>
        <div class="vx-col w-full lg:w-3/12">
          <vs-button @click="talepAc()" color="success" class="w-full">Talep Oluştur</vs-button>
        </div>
      </div>
      <div class="vx-row" style="height:450px;margin-top:15px">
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
            <DxColumn caption="Tür" :width="100" cell-template="act"></DxColumn>
            <template #act="{ data }">
              <div class="vx-row">
                <div class="vx-col w-full">
                  <p v-if="data.data.TUR=='0'">Malzeme</p>
                  <p v-if="data.data.TUR=='1'">Hizmet</p>
                </div>
              </div>
            </template>
            <DxColumn data-field="TUR" :width="120" caption="Tür" :visible="true" />

            <DxColumn :width="160" data-field="KOD" caption="Kod" :allow-editing="false" />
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
            <DxColumn :width="160" data-field="BIRIM" caption="Birim" :allow-editing="false" />

            <DxColumnFixing :enabled="true" />

            <DxGroupPanel :visible="false" />
            <DxSearchPanel :visible="false" :highlight-case-sensitive="true" />
            <DxGrouping :auto-expand-all="false" />
            <DxPager :allowed-page-sizes="pageSizes" :show-page-size-selector="true" />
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
  DxKeyboardNavigation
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
    DxKeyboardNavigation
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
        offset: { y: 10 }
      },
      talepGorSource: new DataSource({
        store: new ArrayStore({
          data: null,
          key: "ID"
        })
      }),
      satinAlmaSource: new DataSource({
        store: new ArrayStore({
          data: null,
          key: "ID"
        })
      }),
      talepSource: new DataSource({
        store: new ArrayStore({
          data: null,
          key: "ID"
        })
      }),
      olusturulmusSatinAlmaSource: new DataSource({
        store: new ArrayStore({
          data: null,
          key: "ID"
        })
      }),
      //Select Modeller
      secilenMusteri: {
        KOD: "",
        AD: "",
        ODEMEREF: 0
      },
      secilenOdeme: {
        KOD: "",
        AD: "",
        LOGICALREF: 0
      },
      secilenTeslimatSekli: {
        KOD: "",
        AD: "",
        LOGICALREF: 0
      },
      secilenTarih: "",
      secilenYuklemeTarihi: "",
      secilenSatisElemani: {
        KOD: "",
        AD: "",
        LOGICALREF: 0
      },
      secilenDepo: { KOD: "", AD: "", LOGICALREF: 0 },
      secilenTicariGrup: { KOD: "", AD: "", LOGICALREF: 0 },
      secilenEvrakNo: "",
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
        { KOD: 4, AD: "Hizmet" }
      ],
      satirKDV: [
        { KOD: 1, AD: "Dahil" },
        { KOD: 0, AD: "Hariç" }
      ],
      satirBirim: [{ AD: "KG" }, { AD: "KOLİ" }, { AD: "ADET" }],
      ortakSearch: [], // Kod Ve Hizmet Aramalrını satır türüne göre veriyorum
      //Array Modelleribitti
      //
      // Popup Aralıgı
      cariPopup: false,

      // Popup Aralıgı
      tabIndex: 0, //Satınalma Siparişi Oluştur 0 // Satınalma Talepleri 1 // Oluşturulmuş Siparişleri 2
      evrakRadio: "A", // A Raporlama Dövizi - B İşlem Dövizi - C Euro
      satirRadio: "1", // 4 Fiyatlandırma dövizi - 3 Euro - 2 İşlem Dövizi - 1 Raporlama Dövizi - 0 Yerel Para Birimi
      secilisatirTuru: 0, // satır türü seçime göre değişecek

      // Talep kısmı modelleri
      seciliTalep: "",
      talepPopup: false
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
          key: "ID"
        })
      });
      this.kriterler1 = {
        queryKey: "OlusturulmusSatinalmaSiparisleriniGetir"
      };
      await this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then(response => {
          var satirlar = JSON.parse(response.data.data.dataJson);

          satirlar.forEach(or => {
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
            ModulName: "ZU_46",
            DocNo: data.EVRAKNO
          };
          var request = {
            FunctionName: "d7kRun",
            MacroName: "D7KSUP007",
            JsonParams: JSON.stringify(kriterler2),
            MacroKey: "EvrakSil"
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
              accept: null
            });
          }
          this.olusturulmusSatinAlmaSource.reload();
        }
      });
    },
    // Evrakı Tekrar açıp Düzenleme Yapıyorum..
    async evrakiAc(data) {
      this.evrakRadio = data.EVR_RADIO;
      this.satirRadio = data.STR_RADIO;

      this.secilenMusteri.KOD = data.MUS_KOD;
      this.secilenMusteri.AD = data.MUS_AD;
      this.secilenMusteri.ODEMEREF = data.MUS_ODEMEREF;

      this.secilenOdeme == null;
      if (this.secilenMusteri.ODEMEREF > 0) {
        for (var i = 0; i < this.odemeler.length; i++) {
          if (this.secilenMusteri.ODEMEREF == this.odemeler[i].LOGICALREF) {
            this.secilenOdeme = this.odemeler[i];
          }
        }
      }

      this.secilenSatisElemani == null;
      for (var a = 0; a < this.satisElemanlari.length; a++) {
        if (data.SAT_KOD == this.satisElemanlari[a].KOD) {
          this.secilenSatisElemani = this.satisElemanlari[a];
        }
      }
      this.secilenTicariGrup = { KOD: "", AD: "", LOGICALREF: 0 };
      for (var a = 0; a < this.ticariGruplar.length; a++) {
        if (data.TIC_KOD == this.ticariGruplar[a].KOD) {
          this.secilenTicariGrup = this.ticariGruplar[a];
        }
      }
      this.secilenTeslimatSekli = null;
      for (var a = 0; a < this.teslimatSekilleri.length; a++) {
        if (data.TES_KOD == this.teslimatSekilleri[a].KOD) {
          this.secilenTeslimatSekli = this.teslimatSekilleri[a];
        }
      }

      this.secilenDepo = null;
      for (var a = 0; a < this.depolar.length; a++) {
        if (data.DEP_KOD == this.depolar[a].KOD) {
          this.secilenDepo = this.depolar[a];
        }
      }

      this.secilenDoviz = null;
      for (var a = 0; a < this.islemDovizleri.length; a++) {
        if (data.DOV_KOD == this.islemDovizleri[a].KOD) {
          this.secilenDoviz = this.islemDovizleri[a];
        }
      }

      this.secilenTarih = moment(data.EVR_TARIH).format("YYYY-MM-DD");
      this.secilenSaat = data.EVR_SAAT;
      this.secilenYuklemeTarihi = moment(data.YUK_TARIH).format("YYYY-MM-DD");

      this.secilenBolum.AD = data.BOL_AD;
      this.secilenBolum.NR = data.BOL_KOD;

      this.secilenFabrika.AD = data.FAB_AD;
      this.secilenFabrika.NR = data.FAB_KOD;

      this.secilenIsyeri.AD = data.ISY_AD;
      this.secilenIsyeri.NR = data.ISY_KOD;

      this.secilenBelgeNo = data.ACIKLAMA;
      this.secilenEvrakNo = data.EVRAKNO;

      this.satinAlmaSource = new DataSource({
        store: new ArrayStore({
          data: null,
          key: "ID"
        })
      });
      this.kriterler1 = {
        metin1: this.secilenEvrakNo,
        queryKey: "OlusturulmusSatinalmaSiparisleriSatirGetir"
      };
      await this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then(async response => {
          var satirlar = JSON.parse(response.data.data.dataJson);

          for (var i = 0; i < satirlar.length; i++) {
            var masrafMerkez = null;
            if (satirlar[i].MASRAF_REF > 0) {
              masrafMerkez = this.masrafMerkezleri.filter(
                item => item.MASRAF_REF === satirlar[i].MASRAF_REF
              )[0];
            }

            var newProduct = {
              KOD: satirlar[i].KOD,
              AD: satirlar[i].AD,
              BIRIM: satirlar[i].SF_UNIT
            };
            this.ortakSearch.push(newProduct);

            var newRow = {
              MASRAFMERKEZI: masrafMerkez,
              TUR: satirlar[i].TUR,
              ACIKLAMA: satirlar[i].ACIKLAMA,
              MIKTAR: satirlar[i].MIKTAR,
              BIRIMFIYAT: satirlar[i].OR_FIYAT,
              TOPLAMTUTAR: satirlar[i].MIKTAR * satirlar[i].OR_FIYAT,
              PARABIRIMI: this.paraBirimleri.filter(
                item => item.KOD === parseInt(satirlar[i].PRICEUNIT_KOD)
              )[0],
              PRODUCT: newProduct,
              KDV: satirlar[i].KDV_DURUM,
              KDVTUTAR: 0,
              KDVORANI: satirlar[i].KDV_ORANI,
              TRNUM: satirlar[i].TRNUM,
              TALEP_MIKTAR: satirlar[i].TALEP_MIKTAR,
              TALEP_LOGICALREF: satirlar[i].TALEP_LOGICALREF,
              TALEPSATIR_LOGICALREF: satirlar[i].TALEPSATIR_LOGICALREF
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
    async testEt() {
      // console.log(this.secilenTeslimatSekli); //Teslimat Şekli KOD,AD,LOGICALREF
      console.log(this.satirRadio); //Satış Elemanı KOD,AD,LOGICALREF
      // console.log(this.secilenDepo); // Ambar alanı KOD,AD,LOGICALREF
      // console.log(this.secilenTicariGrup); // Ticari iş grubu KOD,AD,LOGICALREF
      // console.log(this.secilenDoviz); // işlem Dövizi KOD,KUR,DOVIZTURU,TARIH
      // console.log(this.secilenTarih); // Evrak oluşturma Tarihi
      // console.log(this.secilenSaat); // Evrak oluşturma Saati
      // console.log(this.secilenYuklemeTarihi); // Yükleme tarihi alanı
      // console.log(this.secilenBolum); //  NR: "", AD: ""
      // console.log(this.secilenFabrika); //  NR: "", AD: ""
      // console.log(this.secilenIsyeri); //  NR: "", AD: ""
      // console.log(this.secilenBelgeNo); // Bu alana açıklama giriyorlarmış
      // console.log(this.secilenEvrakNo); // bu alan sadece evrak güncellemede kullanılacak
    },
    // TAB 3 ARALIGI

    // TAB 2 ARALIGI
    async talepGoruntule(data) {
      this.seciliTalep = data;
      this.talepGorSource = new DataSource({
        store: new ArrayStore({
          data: null,
          key: "ID"
        })
      });

      this.kriterler1 = {
        metin1: data.LOGICALREF.toString(),
        queryKey: "SatinalmaTalepSatirlariGetir"
      };
      await this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then(response => {
          var satirlar = JSON.parse(response.data.data.dataJson);
          satirlar.forEach(or => {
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
              position: "bottom-right"
            });
            return;
          }
        });
    },
    async talepAc() {
      await this.vazgec();
      this.talepPopup = false;
      var satirlar = this.talepGorSource.store()._array;
      for (var i = 0; i < satirlar.length; i++) {
        var newProduct = {
          KOD: satirlar[i].KOD,
          AD: satirlar[i].AD,
          BIRIM: satirlar[i].BIRIM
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
          TALEP_MIKTAR: satirlar[i].MIKTAR,
          TALEP_LOGICALREF: satirlar[i].LOGICALREF,
          TALEPSATIR_LOGICALREF: satirlar[i].SATIRLOGICALREF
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
        }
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
            queryKey: "LogoHizmetleriGetir"
          };
          this.$http
            .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
            .then(res => {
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
            queryKey: "LogoSatinAlmaUrunkodAdSource"
          };
          this.$http
            .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
            .then(res => {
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
    async aramaCikis(e) {
      //  console.log(e);
    },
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
        TALEP_MIKTAR: 0,
        TALEP_LOGICALREF: 0,
        TALEPSATIR_LOGICALREF: 0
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
          text: "Tarih Seçimi Boş Olamaz!"
        });
        return;
      }
      if (this.secilenMusteri == null) {
        this.$vs.notify({
          color: "danger",
          title: "Hata",
          text: "Tedarikçi Seçimi Boş Olamaz!"
        });
        return;
      } else {
        if (this.secilenMusteri.KOD == "" || this.secilenMusteri.AD == "") {
          this.$vs.notify({
            color: "danger",
            title: "Hata",
            text: "Tedarikçi Seçimi Boş Olamaz!"
          });
          return;
        }
      }
      if (this.secilenTicariGrup == null) {
        this.$vs.notify({
          color: "danger",
          title: "Hata",
          text: "Ticari İşlem Grubu Seçimi Boş Olamaz!"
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
            text: "Ticari İşlem Grubu Seçimi Boş Olamaz!"
          });
          return;
        }
      }
      if (this.secilenTicariGrup == null) {
        this.$vs.notify({
          color: "danger",
          title: "Hata",
          text: "Ticari İşlem Grubu Seçimi Boş Olamaz!"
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
            text: "Ticari İşlem Grubu Seçimi Boş Olamaz!"
          });
          return;
        }
      }
      if (this.secilenTeslimatSekli == null) {
        this.$vs.notify({
          color: "danger",
          title: "Hata",
          text: "Teslimat Şekli Seçimi Boş Olamaz!"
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
            text: "Teslimat Şekli Seçimi Boş Olamaz!"
          });
          return;
        }
      }
      if (this.secilenOdeme == null) {
        this.$vs.notify({
          color: "danger",
          title: "Hata",
          text: "Ödeme Şekli Seçimi Boş Olamaz!"
        });
        return;
      } else {
        if (this.secilenOdeme.KOD == "" || this.secilenOdeme.AD == "") {
          this.$vs.notify({
            color: "danger",
            title: "Hata",
            text: "Ödeme Şekli Seçimi Boş Olamaz!"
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
          text: "Yükleme Tarih Seçimi Boş Olamaz!"
        });
        return;
      }
      if (this.secilenSatisElemani == null) {
        this.$vs.notify({
          color: "danger",
          title: "Hata",
          text: "Satış Elemanı Seçimi Boş Olamaz!"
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
            text: "Satış Elemanı Seçimi Boş Olamaz!"
          });
          return;
        }
      }
      if (this.secilenDepo == null) {
        this.$vs.notify({
          color: "danger",
          title: "Hata",
          text: "Depo Seçimi Boş Olamaz!"
        });
        return;
      } else {
        if (this.secilenDepo.KOD == "" || this.secilenDepo.AD == "") {
          this.$vs.notify({
            color: "danger",
            title: "Hata",
            text: "Depo Seçimi Boş Olamaz!"
          });
          return;
        }
      }

      var sendModel = {
        ROWS: this.satinAlmaSource.store()._array, // Satın alma satırları

        EVR_DURUM: "ONAYBEKLIYOR",

        ACIKLAMA: this.secilenBelgeNo, // Bu alana açıklama giriliyormuş
        EVRAKNO: this.secilenEvrakNo,
        EVR_RADIO: this.evrakRadio,
        STR_RADIO: this.satirRadio,

        MUS_KOD: this.secilenMusteri.KOD,
        MUS_AD: this.secilenMusteri.AD,
        MUS_ODEMEREF: this.secilenMusteri.ODEMEREF,

        ODE_KOD: this.secilenOdeme.KOD,
        ODE_AD: this.secilenOdeme.AD,
        ODE_LOGICALREF: this.secilenOdeme.LOGICALREF,

        TES_KOD: this.secilenTeslimatSekli.KOD,
        TES_AD: this.secilenTeslimatSekli.AD,
        TES_LOGICALREF: this.secilenTeslimatSekli.LOGICALREF,

        SAT_KOD: this.secilenSatisElemani.KOD,
        SAT_AD: this.secilenSatisElemani.AD,
        SAT_LOGICALREF: this.secilenSatisElemani.LOGICALREF,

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
        DOVIZ_BIRIMI: this.secilenDoviz.DOVIZTURU
      };

      this.$vs.loading();

      var jsonconvert = JSON.stringify(sendModel);
      var request = {
        FunctionName: "d7kRun",
        MacroName: "D7KSUP007",
        JsonParams: jsonconvert,
        MacroKey: "LogoSatinalmaSiparisiOlustur"
      };
      await this.$http
        .post("Com/RunMacroWithAuth", request)
        .then(response0 => {
          var response = JSON.parse(response0.data.data);
          if (response.result == true) {
            this.$vs.notify({
              title: "Başarılı",
              text: "İşlem Başarılı.",
              color: "success",
              position: "top-center"
            });
            this.vazgec();
            this.$vs.loading.close();
          } else {
            this.$vs.loading.close();
            this.$vs.notify({
              title: "Hata",
              text:
                "İşlem Hatalı Lütfen Tekrar Deneyiniz !!" + response.message,
              color: "danger",
              position: "top-center"
            });

            return;
          }
        })
        .catch(response => {
          this.$vs.loading.close();
          this.$vs.notify({
            title: "Hata",
            text: "İşlem Hatalı Lütfen Tekrar Deneyiniz !" + response.message,
            color: "danger",
            position: "top-center"
          });
        });
    },
    async vazgec() {
      this.satinAlmaSource = new DataSource({
        store: new ArrayStore({
          data: null,
          key: "ID"
        })
      });
      this.secilenMusteri = {
        AD: "",
        KOD: "",
        ODEMEREF: 0
      };

      this.secilenOdeme = null;
      this.secilenTeslimatSekli = null;
      this.secilenSatisElemani = null;
      this.secilenTicariGrup = null;
      this.secilenDepo = null;
      this.secilenTarih = "";
      this.secilenYuklemeTarihi = "";
      this.secilenEvrakNo = "";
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
          key: "ID"
        })
      });
      this.kriterler1 = {
        queryKey: "SatinalmaTalepleriniGetir"
      };
      await this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then(response => {
          var satirlar = JSON.parse(response.data.data.dataJson);

          satirlar.forEach(or => {
            this.talepSource
              .store()
              .insert(or)
              .then(() => this.talepSource.reload());
          });
        });
    },
    musterionSearch(search, loading) {
      if (search.length >= 4) {
        loading(true);
        search = search.toUpperCase();
        this.musterisearch(loading, search);
      }
    },
    musterisearch(loading, search, vm) {
      this.kriterler1 = {
        metin1: search,
        queryKey: "LogoSatinalmaCarikodAdSource"
      };
      this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then(res => {
          this.musteriler = JSON.parse(res.data.data.dataJson);

          loading(false);
        });
    },
    async cariSecim() {
      this.secilenMusteri = {
        AD: "",
        KOD: "",
        ODEMEREF: 0
      };
      this.cariPopup = true;
    },
    async cariSecimCikis() {
      if (this.secilenMusteri != null) {
        if (this.secilenMusteri.ODEMEREF > 0) {
          for (var i = 0; i < this.odemeler.length; i++) {
            if (this.secilenMusteri.ODEMEREF == this.odemeler[i].LOGICALREF) {
              this.secilenOdeme = this.odemeler[i];
            }
          }
        }
      }
      this.cariPopup = false;
    },
    async cariSec() {
      this.cariPopup = false;
    },
    // TAB 1 ARALIGI

    /// Baslangıc kısmı
    async odemePlanlariGetir() {
      this.kriterler1 = {
        queryKey: "LogoOdemePlanlari"
      };
      await this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then(response => {
          var satirlar = JSON.parse(response.data.data.dataJson);
          this.odemeler = satirlar;
        });
    },
    async masrafMerkezleriGetir() {
      this.kriterler1 = {
        queryKey: "LogoMasrafMerkezleri"
      };
      await this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then(response => {
          var satirlar = JSON.parse(response.data.data.dataJson);
          this.masrafMerkezleri = satirlar;
        });
    },
    async teslimatSekilleriGetir() {
      this.kriterler1 = {
        queryKey: "LogoTeslimatSekilleri"
      };
      await this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then(response => {
          var satirlar = JSON.parse(response.data.data.dataJson);
          this.teslimatSekilleri = satirlar;
        });
    },
    async satisElemanlariGetir() {
      this.kriterler1 = {
        queryKey: "LogoSatisElemaniKodlari"
      };
      await this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then(response => {
          var satirlar = JSON.parse(response.data.data.dataJson);
          this.satisElemanlari = satirlar;
        });
    },
    async depolariGetir() {
      this.kriterler1 = {
        queryKey: "LogoDepolariGetir"
      };
      await this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then(response => {
          var satirlar = JSON.parse(response.data.data.dataJson);
          this.depolar = satirlar;
        });
    },
    async ticariIslemGruplariGetir() {
      this.kriterler1 = {
        queryKey: "LogoTicariIslemGruplari"
      };
      await this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then(response => {
          var satirlar = JSON.parse(response.data.data.dataJson);
          this.ticariGruplar = satirlar;
        });
    },
    async fabrikaBolumIsyeriBilgisiGetir() {
      this.kriterler1 = {
        queryKey: "LogoFabrikaBolumIsyeri"
      };
      await this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then(response => {
          var satirlar = JSON.parse(response.data.data.dataJson);
          this.fabrikaBolumIsyerleri = satirlar;
          this.secilenFabrika = this.fabrikaBolumIsyerleri[0];
          this.secilenIsyeri = this.fabrikaBolumIsyerleri[0];
          this.secilenBolum = this.fabrikaBolumIsyerleri[0];
        });
    },
    async paraBirimleriGetir() {
      this.kriterler1 = {
        queryKey: "LogoParaBirimleriGetir"
      };
      await this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then(response => {
          var satirlar = JSON.parse(response.data.data.dataJson);
          this.paraBirimleri = satirlar;
        });
    },
    async dovizleriGetir() {
      this.kriterler1 = {
        queryKey: "LogoKurBilgileriniGetir"
      };
      await this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then(response => {
          var satirlar = JSON.parse(response.data.data.dataJson);
          satirlar.forEach(x => {
            x.TARIH = moment(x.TARIH).format("DD/MM/YYYY");
          });
          this.islemDovizleri = satirlar;
          this.secilenDoviz = this.islemDovizleri[0];
        });
    }
  }
};
</script>
<style type="text/css">
.ColumnsAutomatic {
  color: #db4747;
  background-color: aliceblue;
}
.ColumnsAutomatic2 {
  color: #303030;
}
</style>
<style>
[dir] .con-select .vs-select--input {
  padding: 6px;
}
</style>