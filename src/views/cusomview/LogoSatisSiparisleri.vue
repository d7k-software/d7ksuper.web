<template>
  <div class="mt-3">
    <div class="vx-row">
      <!-- SOL ALAN -->
      <div class="vx-col w-full lg:w-9/12">
        <div class="vx-row">
          <!-- 1 -->
          <div class="vx-col w-full lg:w-3/12">
            <div class="vx-row mb-3">
              <div class="vx-col mt-1 w-full lg:w-3/12">
                <span>Evrak No</span>
              </div>
              <vs-input
                class="vx-col w-full lg:w-9/12"
                size="medium"
                disabled
                v-model="secilenEvrakNo"
                style="color: red !important"
              />
            </div>

            <div class="vx-row mb-3">
              <div class="vx-col mt-1 w-full lg:w-3/12">
                <span>Tarih</span>
              </div>
              <div class="vx-col w-full lg:w-9/12">
                <vs-input
                  class="w-full"
                  type="date"
                  size="medium"
                  v-model="secilenTarih"
                />
              </div>
            </div>

            <div class="vx-row mb-3">
              <div class="vx-col mt-1 w-full lg:w-3/12">
                <span>Saat</span>
              </div>
              <div class="vx-col w-full lg:w-9/12">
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
              <div class="vx-col mt-1 w-full lg:w-3/12">
                <span>Belge No</span>
              </div>
              <div class="vx-col w-full lg:w-9/12">
                <vs-input
                  class="w-full"
                  size="medium"
                  v-model="secilenBelgeNo"
                />
              </div>
            </div>
          </div>

          <!-- 2 -->
          <div class="vx-col w-full lg:w-3/12">
            <div class="vx-row mb-3">
              <div class="vx-col mt-1 w-full lg:w-3/12">
                <span class="field-label text-danger">Cari Kod</span>
              </div>
              <div class="vx-col w-full lg:w-9/12">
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
              <div class="vx-col mt-1 w-full lg:w-3/12">
                <span class="field-label text-danger">Cari Ad</span>
              </div>
              <div class="vx-col w-full lg:w-9/12">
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
              <div class="vx-col mt-1 w-full lg:w-3/12">
                <span class="field-label text-danger">Ödeme</span>
              </div>
              <div class="vx-col w-full lg:w-9/12">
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
              <div class="vx-col mt-1 w-full lg:w-3/12">
                <span class="field-label text-danger">Ticari İş Grubu</span>
              </div>
              <div class="vx-col w-full lg:w-9/12">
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
          <div class="vx-col w-full lg:w-3/12">
            <div class="vx-row mb-3">
              <div class="vx-col mt-1 w-full lg:w-3/12">
                <span class="field-label text-danger">Işyeri</span>
              </div>
              <div class="vx-col w-full lg:w-9/12">
                <vs-select class="w-full" autocomplete v-model="secilenIsyeri">
                  <vs-select-item
                    v-for="(item, index) in isyerilist"
                    :key="index"
                    :value="item"
                    :text="item.KOD + ' - ' + item.AD"
                  />
                </vs-select>
              </div>
            </div>

            <div class="vx-row mb-3">
              <div class="vx-col mt-1 w-full lg:w-3/12">
                <span class="field-label text-danger">Bölüm</span>
              </div>
              <div class="vx-col w-full lg:w-9/12">
                <vs-select class="w-full" autocomplete v-model="secilenBolum">
                  <vs-select-item
                    v-for="(item, index) in bolumlist"
                    :key="index"
                    :value="item"
                    :text="item.KOD + ' - ' + item.AD"
                  />
                </vs-select>
              </div>
            </div>

            <div class="vx-row mb-3">
              <div class="vx-col mt-1 w-full lg:w-3/12">
                <span class="field-label text-danger">Fabrika</span>
              </div>
              <div class="vx-col w-full lg:w-9/12">
                <vs-select class="w-full" autocomplete v-model="secilenFabrika">
                  <vs-select-item
                    v-for="(item, index) in fabrikaList"
                    :key="index"
                    :value="item"
                    :text="item.KOD + ' - ' + item.AD"
                  />
                </vs-select>
              </div>
            </div>

            <div class="vx-row mb-3">
              <div class="vx-col mt-1 w-full lg:w-3/12">
                <span class="field-label text-danger">Ambar</span>
              </div>
              <div class="vx-col w-full lg:w-9/12">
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
          <div class="vx-col w-full lg:w-3/12">
            <div class="vx-row mb-3">
              <div class="vx-col mt-1 w-full lg:w-3/12">
                <span class="field-label text-danger">Satış Elemanı</span>
              </div>
              <div class="vx-col w-full lg:w-9/12">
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

            <div class="vx-row mb-3">
              <div class="vx-col mt-1 w-full lg:w-3/12">
                <span>Özel Kod</span>
              </div>
              <div class="vx-col w-full lg:w-9/12">
                <vs-select class="w-full" autocomplete v-model="secilenOzelKod">
                  <vs-select-item
                    v-for="(item, index) in ozelKodlar"
                    :key="index"
                    :value="item"
                    :text="item.AD"
                  />
                </vs-select>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- SAĞ ALAN / BUTONLAR -->
      <div
        class="vx-col w-full lg:w-3/12 flex flex-col justify-start mt-4 lg:mt-0"
      >
        <div class="vx-row">
          <div class="vx-col w-6/12 mb-2">
            <vs-button
              color="primary"
              class="w-full flex items-center justify-center"
              @click="siparisSec"
            >
              <div class="flex items-center justify-center w-full">
                <feather-icon
                  icon="ClipboardIcon"
                  size="12"
                  class="mr-2"
                  svgClasses="w-6 h-6"
                />
                <span>Sipariş Seç</span>
              </div>
            </vs-button>
          </div>

          <div class="vx-col w-6/12 mb-2">
            <vs-button
              color="success"
              class="w-full flex items-center justify-center"
              @click="kaydet"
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

          <div class="vx-col w-6/12 mb-2">
            <vs-button
              color="success"
              class="w-full flex items-center justify-center"
              @click="satirEkle"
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
              color="danger"
              class="w-full flex items-center justify-center"
              @click="Sil"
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

          <div class="vx-col w-6/12 mb-2">
            <vs-button
              color="danger"
              class="w-full flex items-center justify-center"
              @click="temizle"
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
        </div>
      </div>
    </div>

    <div class="vx-row">
      <div class="vx-col w-full">
        <DxDataGrid
          :data-source="siparisSatirList"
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
          />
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
          />
          <template #masraf="{ data }">
            <div class="vx-row">
              <div class="vx-col w-full">
                <vs-select
                  class="w-full"
                  autocomplete
                  v-model="data.data.MASRAFMERKEZI"
                >
                  <vs-select-item
                    v-for="(item, index) in masrafMerkezleri"
                    :key="index"
                    :value="item"
                    :text="item.MASRAF_AD"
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
                <vs-select
                  class="w-full"
                  autocomplete
                  v-model="data.data.PRODUCT"
                  @input-change="aramaYap"
                >
                  <vs-select-item
                    v-for="(item, index) in ortakSearch"
                    :key="index"
                    :value="item"
                    :text="item.KOD + ' - ' + item.AD"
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
              :data-source="birimList"
              value-expr="KOD"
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
          />
          <template #parabirimiX="{ data }">
            <div class="vx-row">
              <div class="vx-col w-full">
                <vs-select
                  class="w-full"
                  autocomplete
                  v-model="data.data.PARABIRIMI"
                >
                  <vs-select-item
                    v-for="(item, index) in paraBirimleri"
                    :key="index"
                    :value="item"
                    :text="item.AD"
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
          />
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

          <DxGroupPanel :visible="false" />
          <DxSearchPanel :visible="false" :highlight-case-sensitive="true" />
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
            <vs-radio color="danger" v-model="evrakRadio" vs-value="1">
              Yerel Para Birimi
            </vs-radio>
          </div>
        </div>

        <div class="vx-row mt-2">
          <div class="vx-col w-full">
            <vs-radio color="danger" v-model="evrakRadio" vs-value="2">
              İşlem Dövizi
            </vs-radio>
          </div>
        </div>

        <div class="vx-row mt-2">
          <div class="vx-col w-full">
            <vs-radio color="danger" v-model="evrakRadio" vs-value="3">
              Euro
            </vs-radio>
          </div>
        </div>
      </div>

      <div class="vx-col w-full lg:w-3/12 d-flex flex-column gap-3">
        <div class="vx-row mb-5">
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
                v-for="(item, index) in islemDovizleri"
                :key="index"
                :value="item"
                :text="item.TARIH + ' - ' + item.DOVIZTURU"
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
              :value="
                secilenDoviz && secilenDoviz.KUR != null ? secilenDoviz.KUR : 1
              "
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

    <vs-popup
      class="holamundo"
      title="Siparisler Görüntüle"
      :active.sync="siparisPopupVisible"
    >
      <div class="vx-row" style="height: 450px; margin-top: 15px">
        <div class="vx-col w-full">
          <DxDataGrid
            :data-source="siparisList"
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
            />
            <DxFilterRow :visible="true" />
            <DxFilterPanel :visible="true" />
            <DxFilterBuilderPopup :position="filterBuilderPopupPosition" />
            <DxHeaderFilter :visible="true" />
            <DxColumnFixing :enabled="true" />
            <DxColumn
              :width="160"
              data-field="EVRAKNO"
              caption="Evrak No"
              :allow-editing="false"
            />
            <DxColumn
              :width="80"
              data-field="TARIH"
              format="dd/MM/yyyy"
              alignment="right"
              data-type="date"
              caption="Tarih"
              :visible="true"
            />
            <DxColumn
              :width="160"
              data-field="CARIKOD"
              caption="Cari Kod"
              :allow-editing="false"
            />
            <DxColumn
              data-field="CARIAD"
              caption="Cari Ad"
              :allow-editing="false"
            />
            <DxColumn
              data-field="DEPO_AD"
              caption="Depo"
              :allow-editing="false"
            />
            <DxColumn
              :width="160"
              data-field="TLTUTAR"
              caption="Tutar"
              format="#,##0.00"
              :allow-editing="false"
            />
            <DxColumn
              :width="80"
              data-field="PARABIRIMI"
              caption="Para Birimi"
              :allow-editing="false"
            />

            <DxColumn
              caption="İşlemler"
              :width="60"
              cell-template="popupActivity"
              fixedPosition="right"
              :fixed="true"
            />
            <template #popupActivity="{ data }">
              <div class="flex items-center justify-center w-full h-full">
                <vx-tooltip text="Detay Görüntüle">
                  <vs-button
                    radius
                    size="medium"
                    color="warning"
                    @click="siparisDetayGoruntule(data.data)"
                    type="filled"
                    icon-pack="feather"
                    icon="icon-edit"
                  />
                </vx-tooltip>
              </div>
            </template>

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
  DxGroupPanel,
  DxGrouping,
  DxFilterRow,
  DxColumnFixing,
  DxHeaderFilter,
  DxFilterPanel,
  DxPager,
  DxEditing,
  DxLookup,
  DxPaging,
  DxSearchPanel,
  DxFilterBuilderPopup,
} from "devextreme-vue/data-grid";
import DataSource from "devextreme/data/data_source";
import ArrayStore from "devextreme/data/array_store";
import moment from "moment";
import vSelect from "vue-select";

const emptyMusteri = () => ({
  KOD: "",
  AD: "",
  ODEMEREF: 0,
});

const emptySecim = () => ({
  KOD: "",
  AD: "",
  LOGICALREF: 0,
});

const createDataSource = () =>
  new DataSource({
    store: new ArrayStore({
      data: [],
      key: "ID",
    }),
  });

export default {
  components: {
    vSelect,
    DxDataGrid,
    DxColumn,
    DxGroupPanel,
    DxGrouping,
    DxFilterRow,
    DxColumnFixing,
    DxHeaderFilter,
    DxFilterPanel,
    DxPager,
    DxEditing,
    DxLookup,
    DxPaging,
    DxSearchPanel,
    DxFilterBuilderPopup,
  },

  data() {
    return {
      pageSizes: [20, 50, 100, "all"],
      filterBuilderPopupPosition: {
        of: window,
        at: "top",
        my: "top",
        offset: { y: 10 },
      },

      siparisSatirList: createDataSource(),
      siparisList: createDataSource(),

      secilenMusteri: emptyMusteri(),
      secilenOdeme: emptySecim(),
      secilenSatisElemani: emptySecim(),
      secilenTarih: new Date().toISOString().substr(0, 10),
      secilenDepo: emptySecim(),
      secilenTicariGrup: emptySecim(),
      secilenEvrakNo: "",
      secilenSaat: "",
      secilenBelgeNo: "",
      secilenLogRef: 0,
      secilenFabrika: emptySecim(),
      secilenIsyeri: emptySecim(),
      secilenBolum: emptySecim(),
      secilenOzelKod: emptySecim(),
      secilenDoviz: "",
      secilenToplamTutar: 0,
      secilenToplamNet: 0,
      secilenToplamKdv: 0,
      secilenToplamTutardoviz: 0,
      secilenToplamNetdoviz: 0,
      secilenToplamKdvdoviz: 0,

      musteriler: [],
      odemeler: [],
      masrafMerkezleri: [],
      satisElemanlari: [],
      depolar: [],
      ticariGruplar: [],
      fabrikaList: [],
      bolumlist: [],
      isyerilist: [],
      paraBirimleri: [],
      islemDovizleri: [],
      ozelKodlar: [],
      birimList: [],
      satirTurler: [
        { KOD: 0, AD: "Malzeme" },
        { KOD: 4, AD: "Hizmet" },
      ],
      satirKDV: [
        { KOD: 1, AD: "Dahil" },
        { KOD: 0, AD: "Hariç" },
      ],
      ortakSearch: [],

      siparisPopupVisible: false,
      evrakRadio: "1",
      secilisatirTuru: 0,
    };
  },

  created() {
    this.odemePlanlariGetir();
    this.masrafMerkezleriGetir();
    this.satisElemanlariGetir();
    this.depolariGetir();
    this.ticariIslemGruplariGetir();
    this.bolumleriGetir();
    this.isyerleriGetir();
    this.fabrikalarGetir();
    this.paraBirimleriGetir();
    this.birimleriGetir();
    this.ozelKodlarGetir();
    this.dovizleriGetir();
    this.secilenSaat = moment(new Date()).format("HH:mm:ss");
  },

  methods: {
    async siparisSec() {
      this.siparisPopupVisible = true;
      this.siparisList = createDataSource();

      const kriterler = {
        queryKey: "SatisSiparisleriEvraklarGetir",
      };

      await this.$http
        .post("v1/Dynamic/GetQueryReplaceData", kriterler)
        .then((response) => {
          const satirlar = JSON.parse(response.data.data.dataJson);

          satirlar.forEach((or) => {
            this.siparisList
              .store()
              .insert(or)
              .then(() => this.siparisList.reload());
          });
        });
    },

    async siparisDetayGoruntule(data) {
      this.secilenMusteri.KOD = data.CARIKOD;
      this.secilenMusteri.AD = data.CARIAD;

      this.secilenOdeme =
        this.odemeler.find((item) => data.ODEMEKOD == item.KOD) || emptySecim();

      this.secilenTicariGrup =
        this.ticariGruplar.find(
          (item) => data.TICARIISLEMGRUPKOD == item.KOD
        ) || emptySecim();

      this.secilenDepo =
        this.depolar.find((item) => data.DEPO_KOD == item.KOD) || emptySecim();

      this.secilenDoviz =
        this.islemDovizleri.find((item) => data.DOVIZKOD == item.KOD) ||
        this.islemDovizleri[0] ||
        "";

      this.secilenTarih = moment(data.TARIH).format("YYYY-MM-DD");
      this.secilenSaat = this.logoSaatToString(data.SAAT);

      this.secilenBolum.AD = data.BOLUM_AD;
      this.secilenBolum.KOD = data.BOLUM_KOD;

      this.secilenFabrika.AD = data.FABRIKA_AD;
      this.secilenFabrika.KOD = data.FABRIKA_KOD;

      this.secilenIsyeri.AD = data.ISYERI_AD;
      this.secilenIsyeri.KOD = data.ISYERI_KOD;

      this.secilenBelgeNo = data.ACIKLAMA;
      this.secilenEvrakNo = data.EVRAKNO;
      this.secilenLogRef = data.LOGICALREF;

      this.secilenSatisElemani =
        this.satisElemanlari.find(
          (item) => data.SATISELEMANKOD == item.LOGICALREF
        ) || emptySecim();

      this.secilenOzelKod =
        this.ozelKodlar.find((item) => data.OZELKOD == item.KOD) ||
        emptySecim();

      this.siparisSatirList = createDataSource();

      const kriterler = {
        metin1: data.LOGICALREF.toString(),
        queryKey: "SatisSiparisleriSatirlarGetir",
      };

      await this.$http
        .post("v1/Dynamic/GetQueryReplaceData", kriterler)
        .then(async (response) => {
          const satirlar = JSON.parse(response.data.data.dataJson);

          for (let i = 0; i < satirlar.length; i++) {
            let masrafMerkez = null;

            if (satirlar[i].MASRAF_KOD > 0) {
              masrafMerkez = this.masrafMerkezleri.find(
                (item) => item.MASRAF_KOD === satirlar[i].MASRAF_KOD
              );
            }

            const newProduct = {
              KOD: satirlar[i].STOKKOD,
              AD: satirlar[i].STOKAD,
              BIRIM: satirlar[i].BIRIMKOD,
            };

            this.ortakSearch.push(newProduct);

            const newRow = {
              MASRAFMERKEZI: masrafMerkez,
              TUR: satirlar[i].TUR,
              ACIKLAMA: satirlar[i].ACIKLAMA,
              MIKTAR: satirlar[i].MIKTAR,
              BIRIMFIYAT: satirlar[i].BIRIMFIYAT,
              TOPLAMTUTAR: satirlar[i].MIKTAR * satirlar[i].BIRIMFIYAT,
              PARABIRIMI: this.paraBirimleri.find(
                (item) => item.KOD === parseInt(satirlar[i].PARABIRIMKOD)
              ),
              PRODUCT: newProduct,
              KDV: satirlar[i].KDV_DURUM,
              KDVTUTAR: satirlar[i].KDVTUTAR,
              KDVORANI: satirlar[i].KDV,
              LOGICALREF: satirlar[i].LOGICALREF,
            };

            this.siparisSatirList
              .store()
              .insert(newRow)
              .then(() => this.siparisSatirList.reload());
          }

          await this.hesapla();
        });

      this.siparisPopupVisible = false;
    },

    async satirSil(satir) {
      this.$vs.dialog({
        type: "confirm",
        color: "danger",
        title: "Satır Sil",
        text: "Seçili satırı silmek istediğinizden eminmisiniz.?",
        acceptText: "Evet",
        cancelText: "Vazgeç",
        accept: async () => {
          this.siparisSatirList.store().remove(satir.ID);
          this.siparisSatirList.reload();
          await this.hesapla();
        },
      });
    },

    async editRecord(e) {
      const satir = e.data;

      if (this.secilisatirTuru !== satir.TUR) {
        this.secilisatirTuru = satir.TUR;
        satir.PRODUCT = "";
      }

      if (satir.BIRIMFIYAT > 0 && satir.MIKTAR > 0) {
        satir.TOPLAMTUTAR = Number(satir.BIRIMFIYAT) * Number(satir.MIKTAR);
      }

      await this.hesapla();
    },

    async hesapla() {
      const satirlar = this.siparisSatirList.store()._array;
      let toplamKDV = 0;
      let toplamTutar = 0;
      let toplamNet = 0;

      for (let i = 0; i < satirlar.length; i++) {
        toplamNet +=
          Number(satirlar[i].MIKTAR) * Number(satirlar[i].BIRIMFIYAT);

        if (satirlar[i].KDV == 1) {
          satirlar[i].KDVTUTAR =
            (Number(satirlar[i].MIKTAR) *
              Number(satirlar[i].BIRIMFIYAT) *
              Number(satirlar[i].KDVORANI)) /
            100;

          toplamKDV += Number(satirlar[i].KDVTUTAR);
        }
      }

      toplamTutar = Number(toplamNet) + Number(toplamKDV);

      let kur = 1;
      if (this.secilenDoviz && this.secilenDoviz.KUR != null) {
        kur = Number(this.secilenDoviz.KUR);
      }
      if (!kur || isNaN(kur)) kur = 1;

      this.secilenToplamTutar = toplamTutar;
      this.secilenToplamNet = toplamNet;
      this.secilenToplamKdv = toplamKDV;
      this.secilenToplamTutardoviz = (Number(toplamTutar) / kur).toFixed(3);
      this.secilenToplamNetdoviz = (Number(toplamNet) / kur).toFixed(3);
      this.secilenToplamKdvdoviz = (Number(toplamKDV) / kur).toFixed(3);
    },

    async aramaYap(e) {
      const satirlar = this.siparisSatirList.store()._array;
      this.ortakSearch = [];

      for (let a = 0; a < satirlar.length; a++) {
        if (
          satirlar[a].PRODUCT &&
          satirlar[a].PRODUCT.KOD !== "" &&
          satirlar[a].PRODUCT.AD !== ""
        ) {
          this.ortakSearch.push(satirlar[a].PRODUCT);
        }
      }

      if (!e || !e.srcElement || !e.srcElement.value) return;
      if (e.srcElement.value.length <= 3) return;

      const kriterler =
        this.secilisatirTuru == 4
          ? {
              metin1: e.srcElement.value,
              queryKey: "LogoHizmetleriGetir",
            }
          : {
              metin1: e.srcElement.value,
              queryKey: "LogoSatinAlmaUrunkodAdSource",
            };

      this.$http
        .post("v1/Dynamic/GetQueryReplaceData", kriterler)
        .then((res) => {
          const tumSatirlar = JSON.parse(res.data.data.dataJson);

          if (tumSatirlar != null) {
            for (let i = 0; i < tumSatirlar.length; i++) {
              this.ortakSearch.push(tumSatirlar[i]);
            }
          }
        });
    },

    async satirEkle() {
      const newRow = {
        MASRAFMERKEZI: this.masrafMerkezleri[0] || {
          MASRAF_AD: "",
          MASRAF_KOD: "",
          MASRAF_REF: "",
        },
        TUR: 0,
        ACIKLAMA: "",
        MIKTAR: 0,
        BIRIMFIYAT: 0,
        TOPLAMTUTAR: 0,
        PARABIRIMI: this.paraBirimleri.find((item) => item.KOD == 160) || null,
        PRODUCT: { KOD: "", AD: "", BIRIM: "" },
        KDV: 1,
        KDVTUTAR: 0,
        KDVORANI: 20,
      };

      this.secilisatirTuru = 0;

      this.siparisSatirList
        .store()
        .insert(newRow)
        .then(() => this.siparisSatirList.reload());
    },

    async kaydet() {
      if (!this.siparisSatirList.store()._array.length) {
        this.$vs.notify({
          title: "Hata",
          text: "Devam etmek için satır eklemesi yapınız.",
          color: "danger",
          position: "top-center",
        });
        return;
      }

      if (this.secilenMusteri == null) {
        this.$vs.notify({
          color: "danger",
          title: "Hata",
          text: "Cari Seçimi Boş Olamaz!",
        });
        return;
      }
      if (this.secilenOdeme == null) {
        this.$vs.notify({
          color: "danger",
          title: "Hata",
          text: "Ödeme Şekli Seçimi Boş Olamaz!",
        });
        return;
      }
      if (this.secilenTicariGrup == null) {
        this.$vs.notify({
          color: "danger",
          title: "Hata",
          text: "Ticari İşlem Grubu Seçimi Boş Olamaz!",
        });
        return;
      }
      if (this.secilenIsyeri == null) {
        this.$vs.notify({
          color: "danger",
          title: "Hata",
          text: "İşyeri Seçimi Boş Olamaz!",
        });
        return;
      }
      if (this.secilenBolum == null) {
        this.$vs.notify({
          color: "danger",
          title: "Hata",
          text: "Bölüm Seçimi Boş Olamaz!",
        });
        return;
      }
      if (this.secilenFabrika == null) {
        this.$vs.notify({
          color: "danger",
          title: "Hata",
          text: "Fabrika Seçimi Boş Olamaz!",
        });
        return;
      }
      if (this.secilenDepo == null) {
        this.$vs.notify({
          color: "danger",
          title: "Hata",
          text: "Depo Seçimi Boş Olamaz!",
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
      }

      const items = this.siparisSatirList.store()._array.map((item) => {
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

      const sendModel = {
        Items: items,
        LOGICALREF: this.secilenLogRef,
        ACIKLAMA: this.secilenBelgeNo,
        EVRAKNO: this.secilenEvrakNo,
        EVR_RADIO: this.evrakRadio,

        MUS_KOD: this.secilenMusteri.KOD,
        MUS_AD: this.secilenMusteri.AD,

        ODE_KOD: this.secilenOdeme.KOD,
        ODE_AD: this.secilenOdeme.AD,
        ODE_LOGICALREF: this.secilenOdeme.LOGICALREF,

        SAT_KOD: this.secilenSatisElemani.KOD,
        SAT_AD: this.secilenSatisElemani.AD,
        SAT_LOGICALREF: this.secilenSatisElemani.LOGICALREF,

        DEP_KOD: this.secilenDepo.KOD,
        DEP_AD: this.secilenDepo.AD,
        DEP_LOGICALREF: this.secilenDepo.LOGICALREF,

        TIC_KOD: this.secilenTicariGrup.KOD,
        TIC_AD: this.secilenTicariGrup.AD,
        TIC_LOGICALREF: this.secilenTicariGrup.LOGICALREF,

        DOV_KOD: this.secilenDoviz ? this.secilenDoviz.KOD : "",
        DOV_TURU: this.secilenDoviz ? this.secilenDoviz.DOVIZTURU : "",
        DOV_KUR: this.secilenDoviz ? this.secilenDoviz.KUR : 1,
        DOV_TARIH: this.secilenDoviz ? this.secilenDoviz.TARIH : "",

        EVR_TARIH: moment(this.secilenTarih).format("YYYY/MM/DD"),
        EVR_SAAT: this.secilenSaat,

        BOL_KOD: this.secilenBolum.KOD,
        BOL_AD: this.secilenBolum.AD,

        FAB_KOD: this.secilenFabrika.KOD,
        FAB_AD: this.secilenFabrika.AD,

        ISY_KOD: this.secilenIsyeri.KOD,
        ISY_AD: this.secilenIsyeri.AD,

        TOPLAM_TUTAR: this.secilenToplamTutar,
        TOPLAM_KDV: this.secilenToplamKdv,
        NET_TUTAR: this.secilenToplamNet,

        PARABIRIMI: this.secilenDoviz ? this.secilenDoviz.DOVIZTURU : "",
        OZELKOD: this.secilenOzelKod ? this.secilenOzelKod.KOD : "",

        DOV_TOP_TUTAR: this.secilenToplamTutardoviz,
        DOV_TOP_KDV: this.secilenToplamKdvdoviz,
        DOV_NET_TUTAR: this.secilenToplamNetdoviz,
      };

      this.$vs.loading();

      const request = {
        FunctionName: "d7kRun",
        MacroName: "D7KSUP007",
        JsonParams: JSON.stringify(sendModel),
        MacroKey: "LogoSatisSiparisOlustur",
      };

      await this.$http
        .post("Com/RunMacroWithAuth", request)
        .then(async (response0) => {
          const response = JSON.parse(response0.data.data);

          if (response.result == true) {
            this.$vs.notify({
              title: "Başarılı",
              text: "İşlem Başarılı.",
              color: "success",
              position: "top-center",
            });

            await this.SonSatisSiparisleriGetir(response.data);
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

    async Sil() {
      if (!this.secilenEvrakNo && !this.secilenLogRef) {
        this.$vs.notify({
          title: "Hata",
          text: "Silinecek evrak seçilmedi.",
          color: "danger",
          position: "top-center",
        });
        return;
      }

      this.$vs.dialog({
        type: "confirm",
        color: "danger",
        title: "Sipariş Sil",
        text:
          (this.secilenEvrakNo || "") +
          " numaralı siparişi silmek istediğinizden emin misiniz?",
        acceptText: "Sil",
        cancelText: "Vazgeç",
        accept: async () => {
          const kriterler = {
            EvrakTuru: "LogoSatisSiparisleri",
            DocNo: this.secilenEvrakNo || "",
            LogicalRef: this.secilenLogRef || 0,
          };

          const request = {
            FunctionName: "d7kRun",
            MacroName: "D7KSUP007",
            JsonParams: JSON.stringify(kriterler),
            MacroKey: "LogoEvrakSil",
          };

          this.$vs.loading();

          await this.$http
            .post("Com/RunMacroWithAuth", request)
            .then(async (response0) => {
              console.log("Silme işlemi response:", response0);

              const response = JSON.parse(response0.data.data);

              if (response.result == true) {
                this.$vs.notify({
                  title: "Başarılı",
                  text: "Evrak başarıyla silindi.",
                  color: "success",
                  position: "top-center",
                });

                await this.temizle();
                this.$vs.loading.close();
              } else {
                this.$vs.loading.close();
                this.$vs.notify({
                  title: "Hata",
                  text:
                    "Silme işlemi başarısız. " +
                    (response.message || "Lütfen tekrar deneyiniz."),
                  color: "danger",
                  position: "top-center",
                });
              }
            })
            .catch((error) => {
              this.$vs.loading.close();
              this.$vs.notify({
                title: "Hata",
                text:
                  "Silme işlemi sırasında hata oluştu. " +
                  ((error &&
                    error.response &&
                    error.response.data &&
                    error.response.data.message) ||
                    error.message ||
                    ""),
                color: "danger",
                position: "top-center",
              });
            });
        },
      });
    },

    async temizle() {
      this.siparisSatirList = createDataSource();
      this.ortakSearch = [];

      this.secilenMusteri = "";
      this.secilenOdeme = emptySecim();
      this.secilenSatisElemani = emptySecim();
      this.secilenTicariGrup = emptySecim();
      this.secilenDepo = emptySecim();
      this.secilenOzelKod = emptySecim();

      this.secilenTarih = new Date().toISOString().substr(0, 10);
      this.secilenEvrakNo = "";
      this.secilenSaat = moment(new Date()).format("HH:mm:ss");
      this.secilenBelgeNo = "";
      this.secilenLogRef = 0;

      this.secilenToplamTutar = 0;
      this.secilenToplamNet = 0;
      this.secilenToplamKdv = 0;
      this.secilenToplamTutardoviz = 0;
      this.secilenToplamNetdoviz = 0;
      this.secilenToplamKdvdoviz = 0;

      this.secilenFabrika =
        this.fabrikaList.length == 1 ? this.fabrikaList[0] : emptySecim();
      this.secilenIsyeri =
        this.fabrikaBolumIsyerleri.length == 1
          ? this.fabrikaBolumIsyerleri[0]
          : emptySecim();
      this.secilenBolum =
        this.fabrikaBolumIsyerleri.length == 1
          ? this.fabrikaBolumIsyerleri[0]
          : emptySecim();
      this.secilenDoviz = this.islemDovizleri[0] || null;
      this.secilisatirTuru = 0;
      this.evrakRadio = "1";
    },

    async musterionSearch(search, loading) {
      if (search.length >= 4) {
        loading(true);

        const kriterler = {
          metin1: search.toUpperCase(),
          queryKey: "LogoSatinalmaCarikodAdSource",
        };

        this.$http
          .post("v1/Dynamic/GetQueryReplaceData", kriterler)
          .then((res) => {
            this.musteriler = JSON.parse(res.data.data.dataJson);
            loading(false);
          })
          .catch(() => {
            loading(false);
          });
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

    async odemePlanlariGetir() {
      const kriterler = { queryKey: "LogoOdemePlanlari" };

      await this.$http
        .post("v1/Dynamic/GetQueryReplaceData", kriterler)
        .then((response) => {
          this.odemeler = JSON.parse(response.data.data.dataJson);
        });
    },

    async masrafMerkezleriGetir() {
      const kriterler = { queryKey: "LogoMasrafMerkezleri" };

      await this.$http
        .post("v1/Dynamic/GetQueryReplaceData", kriterler)
        .then((response) => {
          this.masrafMerkezleri = JSON.parse(response.data.data.dataJson);
        });
    },

    async satisElemanlariGetir() {
      const kriterler = { queryKey: "LogoSatisElemaniKodlari" };

      await this.$http
        .post("v1/Dynamic/GetQueryReplaceData", kriterler)
        .then((response) => {
          this.satisElemanlari = JSON.parse(response.data.data.dataJson);
        });
    },

    async depolariGetir() {
      const kriterler = { queryKey: "LogoAmbarGetir" };

      await this.$http
        .post("v1/Dynamic/GetQueryReplaceData", kriterler)
        .then((response) => {
          this.depolar = JSON.parse(response.data.data.dataJson);
        });
    },

    async ticariIslemGruplariGetir() {
      const kriterler = { queryKey: "LogoTicariIslemGruplari" };

      await this.$http
        .post("v1/Dynamic/GetQueryReplaceData", kriterler)
        .then((response) => {
          this.ticariGruplar = JSON.parse(response.data.data.dataJson);
        });
    },

    async fabrikalarGetir() {
      const kriterler = { queryKey: "LogoFabrikaGetir" };

      await this.$http
        .post("v1/Dynamic/GetQueryReplaceData", kriterler)
        .then((response) => {
          this.fabrikaList = JSON.parse(response.data.data.dataJson);
          this.secilenFabrika = this.fabrikaList[0] || emptySecim();
        });
    },

    async isyerleriGetir() {
      const kriterler = { queryKey: "LogoIsyeriGetir" };

      await this.$http
        .post("v1/Dynamic/GetQueryReplaceData", kriterler)
        .then((response) => {
          this.isyerilist = JSON.parse(response.data.data.dataJson);
          this.secilenIsyeri = this.isyerilist[0] || emptySecim();
        });
    },

    async bolumleriGetir() {
      const kriterler = { queryKey: "LogoBolumGetir" };

      await this.$http
        .post("v1/Dynamic/GetQueryReplaceData", kriterler)
        .then((response) => {
          this.bolumlist = JSON.parse(response.data.data.dataJson);
          this.secilenBolum = this.bolumlist[0] || emptySecim();
        });
    },

    async paraBirimleriGetir() {
      const kriterler = { queryKey: "LogoParaBirimleriGetir" };

      await this.$http
        .post("v1/Dynamic/GetQueryReplaceData", kriterler)
        .then((response) => {
          this.paraBirimleri = JSON.parse(response.data.data.dataJson);
        });
    },

    async birimleriGetir() {
      const kriterler = { queryKey: "LogoBirimlerGetir" };

      await this.$http
        .post("v1/Dynamic/GetQueryReplaceData", kriterler)
        .then((response) => {
          this.birimList = JSON.parse(response.data.data.dataJson);
        });
    },

    async dovizleriGetir() {
      const kriterler = { queryKey: "LogoKurBilgileriniGetir" };

      await this.$http
        .post("v1/Dynamic/GetQueryReplaceData", kriterler)
        .then((response) => {
          const satirlar = JSON.parse(response.data.data.dataJson);

          satirlar.forEach((x) => {
            x.TARIH = moment(x.TARIH).format("DD/MM/YYYY");
          });

          this.islemDovizleri = satirlar;
          this.secilenDoviz = this.islemDovizleri[0] || null;
        });
    },

    async ozelKodlarGetir() {
      const kriterler = {
        queryKey: "LogoOzelKodGetir",
        metin1: "14",
      };

      await this.$http
        .post("v1/Dynamic/GetQueryReplaceData", kriterler)
        .then((response) => {
          this.ozelKodlar = JSON.parse(response.data.data.dataJson);
        });
    },

    async SonSatisSiparisleriGetir(data) {
      const kriterler = {
        queryKey: "SatisSiparisleriSonEvrakGetir",
        metin1: data.toString(),
      };

      await this.$http
        .post("v1/Dynamic/GetQueryReplaceData", kriterler)
        .then(async (response) => {
          const evraklar = JSON.parse(response.data.data.dataJson);

          if (evraklar.length === 1) {
            await this.siparisDetayGoruntule(evraklar[0]);
          }
        });
    },

    logoSaatToString(val) {
      val = Number(val) || 0;

      const saat = Math.floor(val / (256 * 65536));
      const dakika = Math.floor((val % (256 * 65536)) / 65536);
      const saniye = Math.floor((val % 65536) / 256);

      return `${String(saat).padStart(2, "0")}:${String(dakika).padStart(
        2,
        "0"
      )}:${String(saniye).padStart(2, "0")}`;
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
