<template>
  <div id="gida-satis-siparisi-page">
    <div class="vx-row gida-satis-siparisi-header-row">
      <div class="vx-col w-full sm:w-3/12">
        <div class="vx-row">
          <div class="vx-col w-full sm:w-4/12">
            <div class="vx-row">
              <div class="vx-col w-full sm:w-6/12" style="padding-right: 3px">
                <vs-button
                  color="orange"
                  icon="icon-chevrons-left"
                  icon-pack="feather"
                  class="w-full"
                  @click="IlkEvrakaGit"
                ></vs-button>
              </div>
              <div class="vx-col w-full lg:w-6/12" style="padding-left: 3px">
                <vs-button
                  color="orange"
                  icon="icon-chevrons-right"
                  icon-pack="feather"
                  class="w-full"
                  @click="SonEvrakaGit"
                ></vs-button>
              </div>
            </div>
            <div class="vx-row mt-2">
              <div class="vx-col w-full lg:w-6/12" style="padding-right: 3px">
                <vs-button
                  color="#ff7c00"
                  icon="icon-chevron-left"
                  icon-pack="feather"
                  class="w-full"
                  @click="BirOncekiEvrakaGit"
                ></vs-button>
              </div>
              <div class="vx-col w-full lg:w-6/12" style="padding-left: 3px">
                <vs-button
                  color="#ff7c00"
                  icon="icon-chevron-right"
                  icon-pack="feather"
                  class="w-full"
                  @click="BirSonrakiEvrakaGit"
                ></vs-button>
              </div>
            </div>
          </div>
          <div
            class="vx-col w-full sm:w-2/12"
            style="padding-left: 3px; padding-right: 3px"
          >
            <vs-button
              color="success"
              class="w-full"
              id="vsinputMethod"
              style="height: 83px; padding: 0"
              @click="yeniSiparis"
            >
              <feather-icon icon="PlusCircleIcon"></feather-icon>
              <br />Yeni Sipariş
            </vs-button>
          </div>
          <div
            class="vx-col w-full lg:w-2/12"
            style="padding-left: 3px; padding-right: 3px"
          >
            <vs-button
              color="orange"
              class="w-full"
              id="vsinputMethod"
              style="height: 83px; padding: 0"
              @click="satirEkle(''), (popupAdd = true)"
            >
              <feather-icon icon="PlusCircleIcon"></feather-icon>
              <br />Satır Ekle
            </vs-button>
          </div>
          <div
            class="vx-col w-full lg:w-2/12"
            style="padding-left: 3px; padding-right: 3px"
          >
            <vs-button
              color="success"
              class="w-full"
              id="vsinputMethod"
              style="height: 83px; padding: 0"
              @click="kaydet()"
            >
              <feather-icon icon="SaveIcon"></feather-icon>
              <br />Kaydet
            </vs-button>
          </div>
          <div
            class="vx-col w-full lg:w-2/12"
            style="padding-left: 3px; padding-right: 3px"
          >
            <vs-button
              :disabled="STOK40E.EVRAKNO == ''"
              color="danger"
              class="w-full"
              id="vsinputMethod"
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

      <div class="vx-col w-full sm:w-9/12">
        <div class="vx-row">
          <div class="vx-col w-full lg:w-2/12">
            <label class="kriter-label">Sipariş No</label>
            <vs-input
              disabled
              class="w-full kriter-input"
              v-model="STOK40E.EVRAKNO"
            />
          </div>
          <div class="vx-col w-full lg:w-2/12">
            <label class="kriter-label">Tarih</label>
            <vs-input
              disabled
              class="w-full kriter-input"
              v-model="STOK40E.TARIHG"
            />
          </div>
          <div class="vx-col w-full lg:w-6/12">
            <label
              class="kriter-label"
              :class="{ 'kriter-label-error': isKriterLabelError('secilenMusteri') }"
            >Müşteri Seçiniz</label>
            <div class="kriter-input-wrap kriter-v-select-wrap">
              <v-select
                class="w-full kriter-v-select"
                @input="musteriCikis()"
                :filterable="false"
                :options="musteriler"
                v-model="secilenMusteri"
                :getOptionLabel="(musteriler) => musteriler.AD"
                @search="musterionSearch"
              >
                <template slot="no-options">Müşteri ara..</template>
                <template slot="option" slot-scope="option">
                  <div class="d-center">
                    {{ option["KOD"] + " - " + option["AD"] }}
                  </div>
                </template>
                <template slot="selected-option" slot-scope="option">
                  <div class="selected d-center">
                    {{ option["KOD"] + " - " + option["AD"] }}
                  </div>
                </template>
              </v-select>
              <button
                v-if="hasMusteriKriter(secilenMusteri)"
                type="button"
                class="kriter-clear-btn"
                title="Temizle"
                @click="clearKriter('secilenMusteri')"
              >
                ×
              </button>
            </div>
          </div>

          <div class="vx-col w-full lg:w-1/12">
            <label
              class="kriter-label"
              :class="{ 'kriter-label-error': isKriterLabelError('KUR') }"
            >Kur</label>
            <div class="kriter-input-wrap">
              <vs-input
                class="w-full kriter-input"
                @input="kurCikis()"
                type="number"
                v-model="STOK40E.KUR"
              />
              <button
                v-if="hasKurKriter(STOK40E.KUR)"
                type="button"
                class="kriter-clear-btn"
                title="Temizle"
                @click="clearKriter('KUR')"
              >
                ×
              </button>
            </div>
          </div>
          <div class="vx-col w-full lg:w-1/12">
            <label
              class="kriter-label"
              :class="{ 'kriter-label-error': isKriterLabelError('PRICEUNIT') }"
            >Para Birimi</label>
            <div class="kriter-input-wrap kriter-select-wrap">
              <vs-select
                autocomplete
                class="w-full kriter-select"
                v-model="STOK40E.PRICEUNIT"
                @input="parabirimDegis()"
              >
                <vs-select-item
                  :key="index"
                  :value="item.KOD"
                  :text="item.KOD"
                  v-for="(item, index) in parabirimleri"
                />
              </vs-select>
              <button
                v-if="hasDepoKriter(STOK40E.PRICEUNIT)"
                type="button"
                class="kriter-clear-btn"
                title="Temizle"
                @click="clearKriter('PRICEUNIT')"
              >
                ×
              </button>
            </div>
          </div>
        </div>
        <div class="vx-row mt-0">
          <div class="vx-col w-full lg:w-3/12">
            <label
              class="kriter-label"
              :class="{ 'kriter-label-error': isKriterLabelError('PAKSEKLI') }"
            >Paketleme Şekli</label>
            <div class="kriter-input-wrap kriter-select-wrap">
              <vs-select
                autocomplete
                class="w-full kriter-select"
                v-model="STOK40E.PAKSEKLI"
              >
                <vs-select-item
                  :key="index"
                  :value="item.KOD"
                  :text="item.KOD + ' - ' + item.AD"
                  v-for="(item, index) in paketlemeSekilleri"
                />
              </vs-select>
              <button
                v-if="hasDepoKriter(STOK40E.PAKSEKLI)"
                type="button"
                class="kriter-clear-btn"
                title="Temizle"
                @click="clearKriter('PAKSEKLI')"
              >
                ×
              </button>
            </div>
          </div>
          <div class="vx-col w-full lg:w-3/12">
            <label
              class="kriter-label"
              :class="{ 'kriter-label-error': isKriterLabelError('YUKSEKLI') }"
            >Yükleme Şekli</label>
            <div class="kriter-input-wrap kriter-select-wrap">
              <vs-select
                autocomplete
                class="w-full kriter-select"
                v-model="STOK40E.YUKSEKLI"
              >
                <vs-select-item
                  :key="index"
                  :value="item.KOD"
                  :text="item.KOD + ' - ' + item.AD"
                  v-for="(item, index) in yuklemesekilleri"
                />
              </vs-select>
              <button
                v-if="hasDepoKriter(STOK40E.YUKSEKLI)"
                type="button"
                class="kriter-clear-btn"
                title="Temizle"
                @click="clearKriter('YUKSEKLI')"
              >
                ×
              </button>
            </div>
          </div>
          <div class="vx-col w-full lg:w-6/12">
            <label
              class="kriter-label"
              :class="{ 'kriter-label-error': isKriterLabelError('LOTFORMAT') }"
            >Lot Format</label>
            <div class="kriter-input-wrap kriter-select-wrap">
              <vs-select
                autocomplete
                class="w-full kriter-select"
                v-model="STOK40E.LOTFORMAT"
              >
                <vs-select-item
                  :key="index"
                  :value="item.KOD"
                  :text="item.KOD + ' - ' + item.AD"
                  v-for="(item, index) in lotformatlari"
                />
              </vs-select>
              <button
                v-if="hasDepoKriter(STOK40E.LOTFORMAT)"
                type="button"
                class="kriter-clear-btn"
                title="Temizle"
                @click="clearKriter('LOTFORMAT')"
              >
                ×
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>

    <div class="vx-row mt-0">
      <div class="vx-col w-full sm:w-4/12">
        <label class="kriter-label">Not 1</label>
        <div class="kriter-input-wrap">
          <vs-input
            v-model="STOK40E.SIPLEILGILINOTLAR_1"
            class="w-full kriter-input"
            autocomplete="nope"
          />
          <button
            v-if="hasTextKriter(STOK40E.SIPLEILGILINOTLAR_1)"
            type="button"
            class="kriter-clear-btn"
            title="Temizle"
            @click="clearKriter('SIPLEILGILINOTLAR_1')"
          >
            ×
          </button>
        </div>
      </div>
      <div class="vx-col w-full sm:w-4/12">
        <label class="kriter-label">Not 2</label>
        <div class="kriter-input-wrap">
          <vs-input
            v-model="STOK40E.SIPLEILGILINOTLAR_2"
            class="w-full kriter-input"
            autocomplete="nope"
          />
          <button
            v-if="hasTextKriter(STOK40E.SIPLEILGILINOTLAR_2)"
            type="button"
            class="kriter-clear-btn"
            title="Temizle"
            @click="clearKriter('SIPLEILGILINOTLAR_2')"
          >
            ×
          </button>
        </div>
      </div>
      <div class="vx-col w-full sm:w-2/12">
        <label class="kriter-label">Siparişi Veren</label>
        <div class="kriter-input-wrap">
          <vs-input
            v-model="STOK40E.SIPIVEREN"
            class="w-full kriter-input"
            autocomplete="nope"
          />
          <button
            v-if="hasTextKriter(STOK40E.SIPIVEREN)"
            type="button"
            class="kriter-clear-btn"
            title="Temizle"
            @click="clearKriter('SIPIVEREN')"
          >
            ×
          </button>
        </div>
      </div>
      <div class="vx-col w-full sm:w-2/12">
        <label class="kriter-label">Siparişi Alan</label>
        <div class="kriter-input-wrap kriter-select-wrap">
          <vs-select
            autocomplete
            class="w-full kriter-select"
            v-model="STOK40E.SIPIALAN"
          >
            <vs-select-item
              :key="index"
              :value="item.KOD"
              :text="item.AD"
              v-for="(item, index) in sipialanlar"
            />
          </vs-select>
          <button
            v-if="hasDepoKriter(STOK40E.SIPIALAN)"
            type="button"
            class="kriter-clear-btn"
            title="Temizle"
            @click="clearKriter('SIPIALAN')"
          >
            ×
          </button>
        </div>
      </div>
    </div>
    <div class="vx-row mt-0">
      <div class="vx-col w-full lg:w-3/12" v-if="STOK40E.KOMBINE && STOK40E.KOMBINE.toString().trim() !== ''">
        <label class="kriter-label">Grup Kodu</label>
        <vs-input
          disabled
          class="w-full kriter-input"
          v-model="STOK40E.KOMBINE"
        />
      </div>
      <div class="vx-col w-full lg:w-3/12" v-if="STOK40E.ONGORUNO && STOK40E.ONGORUNO.toString().trim() !== ''">
        <label class="kriter-label">Öngörü No</label>
        <vs-input
          disabled
          class="w-full kriter-input"
          v-model="STOK40E.ONGORUNO"
        />
      </div>
      <div class="vx-col w-full lg:w-3/12" v-if="STOK40E.ADRESAD && STOK40E.ADRESAD.toString().trim() !== ''">
        <label class="kriter-label">Adres Ad</label>
        <vs-input
          disabled
          class="w-full kriter-input"
          v-model="STOK40E.ADRESAD"
        />
      </div>
      <div class="vx-col w-full lg:w-3/12" v-if="STOK40E.SEVKADRES && STOK40E.SEVKADRES.toString().trim() !== ''">
        <label class="kriter-label">Sevk Adres</label>
        <vs-input
          disabled
          class="w-full kriter-input"
          v-model="STOK40E.SEVKADRES"
        />
      </div>
    </div>

    <div class="vx-row mt-2 mb-0">
      <div class="vx-col w-full">
        <div ref="gridWrapper">
        <DxDataGrid
          id="gridContainer"
          :data-source="dataSource"
          :columns="columns"
          :height="gridHeight"
          :show-borders="true"
          :show-row-lines="true"
          :remote-operations="false"
          :column-min-width="70"
          :row-alternation-enabled="true"
          :selected-row-keys="selectedItemKeys"
          @context-menu-preparing="onContextMenuPreparing"
          @row-updated="editRecord"
          @editor-preparing="onEditorPreparing"
          :word-wrap-enabled="true"
          :allow-column-resizing="true"
          :allow-column-reordering="true"
          :column-auto-width="true"
          column-resizing-mode="widget"
        >
          <DxStateStoring
            :enabled="true"
            type="custom"
            storage-key="storage"
            :customSave="saveLayout"
          />

          <DxRowDragging
            :allow-reordering="true"
            :on-reorder="onReorder"
            :show-drag-icons="showDragIcons"
          />

          <DxColumnChooser :enabled="false" />
          <DxEditing
            :allow-updating="true"
            :allow-adding="false"
            :allow-deleting="false"
            mode="cell"
            :select-text-on-edit-start="selectTextOnEditStart"
          />
          <DxPaging :enabled="false" /> 

          <template #settingTemplate="{ data }">
            <div class="vx-row">
              <div class="vx-col w-full">
                <vs-select
                  id="vsselectMethod"
                  autocomplete
                  class="w-full"
                  v-model="data.data.ACIKKAPALI"
                  @change="satirstatuSec(data.data)"
                >
                  <vs-select-item :value="'A'" text="A" />
                  <vs-select-item :value="'K'" text="K" />
                </vs-select>
              </div>
            </div>
          </template>

          <template #sktTemplate="{ data }">
            <div class="vx-row">
              <div class="vx-col w-full">
                <vs-select
                  autocomplete
                  class="w-full"
                  v-model="data.data.SON_KUL"
                  id="vsselectMethod"
                >
                  <vs-select-item
                    :key="index"
                    :value="item.KOD"
                    :text="item.KOD"
                    v-for="(item, index) in sktBilgileri"
                  />
                </vs-select>
              </div>
            </div>
          </template>

          <template #birimTemplate="{ data }">
            <div class="vx-row">
              <div class="vx-col w-full">
                <vs-checkbox v-model="data.data.BRM_ETK"></vs-checkbox>
              </div>
            </div>
          </template>

          <template #kutuTemplate="{ data }">
            <div class="vx-row">
              <div class="vx-col w-full">
                <vs-checkbox v-model="data.data.KUT_ETK"></vs-checkbox>
              </div>
            </div>
          </template>

          <template #koliTemplate="{ data }">
            <div class="vx-row">
              <div class="vx-col w-full">
                <vs-checkbox v-model="data.data.KOL_ETK"></vs-checkbox>
              </div>
            </div>
          </template>

          <template #KartTemplate="{ data }">
            <div class="flex flex-wrap" v-if="data.data.KAPANAN === 0">
              <vs-button
                color="danger"
                @click="removeTip(data)"
                style="
                  padding: 0.2rem 2rem !important;
                  padding-left: 0px !important;
                  width: 40px;
                "
              >
                <vs-avatar
                  style="height: 100%"
                  icon-pack="feather"
                  icon="icon-trash"
                />
              </vs-button>
            </div>
          </template>
          <DxSummary>
            <DxTotalItem
              column="SF_MIKTAR"
              value-format="#,##0.###"
              summary-type="sum"
              display-format="{0}"
              alignment="right"
            />
            <DxTotalItem
              column="OR_TUTAR"
              value-format="#,##0.##"
              summary-type="sum"
              display-format="{0}"
              alignment="right"
            />
            <DxTotalItem
              column="TL_TUTAR"
              value-format="#,##0.##"
              summary-type="sum"
              display-format="{0}"
              alignment="right"
            />
            <DxTotalItem
              column="OR_KDVDAHILTUTAR"
              value-format="#,##0.##"
              summary-type="sum"
              display-format="{0}"
              alignment="right"
            />

            <DxTotalItem
              column="TOPLAMKG"
              value-format="#,##0.##"
              summary-type="sum"
              display-format="{0}"
              alignment="right"
            />
            <DxTotalItem
              column="TOPLAMADET"
              value-format="#,##0.##"
              summary-type="sum"
              display-format="{0}"
              alignment="right"
            />
            <DxTotalItem
              column="TOPLAMKL"
              value-format="#,##0.##"
              summary-type="sum"
              display-format="{0}"
              alignment="right"
            />
          </DxSummary>
        </DxDataGrid>
        </div>
      </div>
    </div>

    <vs-popup
      style="z-index: 10 !important"
      class="holamundo"
      title="Stok Kartı Seçim Ekranı"
      :active.sync="popupAdd"
    >
      <div class="vx-row mt-3">
        <div class="vx-col w-full lg:w-6/12">
          <div class="flex w-1/2 flex-col">
            <label>{{
              secileniGoster
                ? "Listeyi Göster"
                : "Seçilenleri Göster " + selectedRows.length
            }}</label>
            <vs-switch v-model="secileniGoster" />
          </div>
        </div>

        <div class="vx-col w-full lg:w-6/12">
          <vs-button
            color="success"
            icon-pack="feather"
            class="w-full"
            @click="popupUrunGoster"
            >Ekle</vs-button
          >
        </div>
        <div class="vx-col w-full lg:w-6/12"></div>
        <div class="vx-col w-full lg:w-6/12">
          <!-- <vs-button color="success" icon-pack="feather" class="w-full" @click="secileniGoster = !secileniGoster">{{
            secileniGoster ? "Listeyi Göster" : "Seçilenleri Göster " + selectedRows.length }}</vs-button> -->
        </div>
      </div>
      <div class="vx-row mt-3" v-if="!secileniGoster">
        <div class="vx-col w-full">
          <vs-input class="w-full" label="Ürün Ara" v-model="urunsearchInput" />
        </div>
      </div>
      <div class="vx-row mt-3">
        <div class="vx-col w-full" v-if="!secileniGoster">
          <DxDataGrid
            id="gridContainer"
            :data-source="urunler"
            :show-borders="true"
            :show-row-lines="true"
            :remote-operations="false"
            :column-min-width="80"
            :row-alternation-enabled="true"
            :allow-column-resizing="true"
            :column-auto-width="true"
            column-resizing-mode="widget"
            @selection-changed="onSelectionChanged"
            height="65vh"
            :keyExpr="'KOD'"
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
              :width="130"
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
                    class="ml-2"
                    :src="getImageUrl(data.data.PICTURE)"
                    style="height: 50px; float: center; max-height: 50px"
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

            <DxColumn
              :width="90"
              data-field="GK_4_AD"
              :allow-editing="false"
              caption="GK4"
            ></DxColumn>
            <DxColumn
              :width="90"
              data-field="GK_1_AD"
              :allow-editing="false"
              caption="GK1"
            ></DxColumn>
            <DxColumn
              :width="90"
              data-field="GK_2_AD"
              :allow-editing="false"
              caption="GK2"
            ></DxColumn>
            <DxColumn
              :width="90"
              data-field="GK_3_AD"
              :allow-editing="false"
              caption="GK3"
            ></DxColumn>
          </DxDataGrid>
        </div>
        <div v-else class="flex w-full px-4">
          <table class="tableForSelected w-full mt-4">
            <tr>
              <td>Kod</td>
              <td>Resim</td>
              <td>Ad</td>
              <td>Ad2</td>
              <td>Birim</td>
              <td>GK4</td>
              <td>GK1</td>
              <td>GK2</td>
              <td>GK3</td>
              <td>Kaldır</td>
            </tr>
            <tr v-for="(row, index) in selectedRows" :key="index">
              <td>{{ row.KOD }}</td>
              <td>
                <img
                  :src="getImageUrl(row.PICTURE)"
                  style="height: 50px; float: center"
                  @error="setDefaultIcon"
                  @click="viewImage(row.PICTURE)"
                />
              </td>
              <td>{{ row.AD }}</td>
              <td>{{ row.AD2 }}</td>
              <td>{{ row.IUNIT }}</td>
              <td>{{ row.GK_4_AD }}</td>
              <td>{{ row.GK_1_AD }}</td>
              <td>{{ row.GK_2_AD }}</td>
              <td>{{ row.GK_3_AD }}</td>
              <td>
                <vs-button
                  color="danger"
                  @click="selectedRows.splice(index, 1)"
                  class="w-1/2 flex justify-center items-center"
                >
                  <feather-icon
                    icon="Trash2Icon"
                    svg-classes="w-4 h-4"
                  ></feather-icon>
                </vs-button>
              </td>
            </tr>
          </table>
        </div>
      </div>
    </vs-popup>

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
            @click="EvrakSil()"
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
      style="z-index: 100 !important"
      class="holamundo"
      title="Ürün Resmi"
      height="auto"
      :active.sync="popupImage"
    >
      <div class="vx-row">
        <div class="vx-col sm:w-3/12 w-full"></div>
        <div class="vx-col sm:w-6/12 w-full flex justify-center">
          <img
            :src="getImageUrl(Image)"
            @error="setDefaultIcon"
            style="height: auto; max-height: 600px"
          />
        </div>
        <div class="vx-col sm:w-3/12 w-full"></div>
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
  DxRowDragging,
} from "devextreme-vue/data-grid";
import { FormWizard, TabContent } from "vue-form-wizard";
import "vue-form-wizard/dist/vue-form-wizard.min.css";
import { DxPopup } from "devextreme-vue/popup";
import { DxScrollView } from "devextreme-vue/scroll-view";
import DxButton from "devextreme-vue/button";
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
import DxTextBox from "devextreme-vue/text-box";
import { DxDropDownOptions } from "devextreme-vue/lookup";
import yaziciServisi from "../../yaziciServisi";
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
import contextMenu from "../ui-elements/MixingMenu";
import {
  setupContentAreaHeight,
  teardownContentAreaHeight,
  updateContentHeight,
} from "../dinamicviewer/dinamicContentHeight";
export default {
  props: ["url", "comp"],
  mixins: [contextMenu],
  components: {
    DxRowDragging,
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
      popselectedRowKeys: [],
      secileniGoster: false,
      eklenecekSatir: [],
      selectTextOnEditStart: true,
      startEditAction: "click",
      showDragIcons: true,
      pageSizes: [20, 50, 100, 500],
      dataSource: new DataSource({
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
      seciliTalepler: [],
      talepPopup: false,
      popupAdd: false,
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
        PRICEUNIT: "TL",
        KUR: 1,
        YUKSEKLI: "",
        PAKSEKLI: "",
        LOTFORMAT: "",
        KOMBINE: "",
        ONGORUNO: "",
        ADRESAD: "",
        SEVKADRES: "",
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

      yuklemesekilleri: [],
      sktBilgileri: [],
      paketlemeSekilleri: [],
      lotformatlari: [],
      parabirimleri: null,
      kriterler1: {},
      oncekievrakno: "",
      musteriler: [],

      urunler: new DataSource({
        store: new ArrayStore({
          data: null,
          key: "ID",
        }),
      }),
      sipialanlar: [],
      selected: "",
      kriterler: {
        barkod: "",
        kodAdSource: {},
      },
      options: [],
      languages: lang,
      secilenMusteri: null,
      secilenUrun: null,
      secilenSipiAlan: null,
      selectedItemKeys: [],
      gridHeight: 400,
      kriterShowErrors: false,
      kriterInvalidFields: [],
      urunsearchInput: "",
      rowCount: 0,
      selectedRows: [],
      Image: "",
      popupImage: false,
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
          caption: "SN",
          dataField: "SIRANO",
          dataType: "string", 
          allowEditing: true,
          visible: true,
        },
        {
          visibleIndex: 2,
          caption: "A/K",
          dataField: "ACIKKAPALI",
          dataType: "string", 
          cssClass: "ColumnsColor",
          cellTemplate: "settingTemplate",
        },
        {
          visibleIndex: 3,
          caption: "Stok Kodu",
          dataField: "KOD",
          dataType: "string",
          allowEditing: false,
          visible: true,
        },
        {
          visibleIndex: 4,
          caption: "Stok Adı",
          dataField: "AD",
          dataType: "string",
          allowEditing: false,
        },
        {
          visibleIndex: 5,
          caption: "Açıklama",
          dataField: "NOTE0",
          dataType: "string",
          cssClass: "ColumnsColor",
        },
        {
          visibleIndex: 6,
          caption: "Miktar",
          dataField: "SF_MIKTAR",
          dataType: "number",
          format: "#,##0.###",
          alignment: "right",
          allowEditing: true,
          cssClass: "ColumnsColor",
        },
        {
          visibleIndex: 7,
          caption: "Birim",
          dataField: "SF_SF_UNIT",
          dataType: "string",
          allowEditing: false,
          width: 55,
        },
        {
          visibleIndex: 8,
          caption: "Birim Fiyat",
          dataField: "OR_FIYAT",
          dataType: "number",
          format: "#,##0.####",
          alignment: "right",
          cssClass: "ColumnsColor",
          width: 85,
        },
        {
          visibleIndex: 9,
          caption: "Orj Tutar",
          dataField: "OR_TUTAR",
          dataType: "number",
          format: "#,##0.##",
          alignment: "right",
          allowEditing: false,
          width: 80,
        },
        {
          visibleIndex: 10,
          caption: "KDV Oranı %",
          dataField: "KDV_ORANI",
          dataType: "number",
          alignment: "right",
          cssClass: "ColumnsColor",
          width: 70,
        },
        {
          visibleIndex: 11,
          caption: "KDV Tutar",
          dataField: "OR_KDVTUT_EFEKTIF",
          dataType: "number",
          format: "#,##0.####",
          alignment: "right",
          allowEditing: true,
          width: 70,
        },
        {
          visibleIndex: 12,
          caption: "KDV Dahil Tutar",
          dataField: "OR_KDVDAHILTUTAR",
          dataType: "number",
          format: "#,##0.####",
          alignment: "right",
          allowEditing: false,
          width: 85,
        },
        {
          visibleIndex: 13,
          caption: "TL Tutar",
          dataField: "TL_TUTAR",
          dataType: "number",
          format: "#,##0.##",
          alignment: "right",
          allowEditing: false,
          width: 90,
        },
        {
          visibleIndex: 14,
          caption: "Kur",
          dataField: "KUR",
          dataType: "number",
          format: "#,##0.####",
          alignment: "right",
          allowEditing: false,
          width: 80,
        },
        {
          visibleIndex: 15,
          caption: "Para Birimi",
          dataField: "PRICEUNIT",
          dataType: "string",
          allowEditing: false,
          width: 90,
        },
        {
          visibleIndex: 16,
          caption: "Teslim Tarihi",
          dataField: "RTESTARIH",
          dataType: "date",
          cssClass: "ColumnsColor",
          width: 90,
        },
        {
          visibleIndex: 17,
          caption: "İrsaliye Girişi",
          dataField: "KAPANAN",
          dataType: "number",
          format: "#,##0.###",
          alignment: "right",
          allowEditing: false,
          width: 80,
        },
        {
          visibleIndex: 18,
          caption: "SKT",
          dataField: "SON_KUL",
          dataType: "string",
          cssClass: "ColumnsColor",
          width: 75,
          cellTemplate: "sktTemplate",
        },
        {
          visibleIndex: 19,
          caption: "Brm Etk",
          dataField: "BRM_ETK",
          dataType: "boolean",
          width: 70,
          cellTemplate: "birimTemplate",
        },
        {
          visibleIndex: 20,
          caption: "Kutu Etk",
          dataField: "KUT_ETK",
          dataType: "boolean",
          width: 70,
          cellTemplate: "kutuTemplate",
        },
        {
          visibleIndex: 21,
          caption: "Koli Etk",
          dataField: "KOL_ETK",
          dataType: "boolean",
          width: 70,
          cellTemplate: "koliTemplate",
        },
        {
          visibleIndex: 22,
          caption: "Koli İçi Adet",
          dataField: "KOLIICIADET",
          dataType: "number",
          format: "#,##0.###",
          alignment: "right",
          allowEditing: true,
          width: 70,
        },
        {
          visibleIndex: 23,
          caption: "Toplam KG",
          dataField: "TOPLAMKG",
          dataType: "number",
          format: "#,##0.###",
          alignment: "right",
          allowEditing: true,
          width: 70,
        },
        {
          visibleIndex: 24,
          caption: "Toplam Adet",
          dataField: "TOPLAMADET",
          dataType: "number",
          format: "#,##0.###",
          alignment: "right",
          allowEditing: true,
          width: 70,
        },
        {
          visibleIndex: 25,
          caption: "Toplam Koli",
          dataField: "TOPLAMKL",
          dataType: "number",
          format: "#,##0.###",
          alignment: "right",
          allowEditing: true,
          width: 70,
        },
        {
          visibleIndex: 26,
          caption: "İşlemler",
          dataField: "actions",
          dataType: "string",
          fixed: true,
          fixedPosition: "right",
          width: 70,
          cellTemplate: "KartTemplate",
        },
      ],
    };
  },
  watch: {
    urunsearchInput(newVal) {
      if (newVal.length > 3) {
        this.urunsearch(newVal);
      }
    },
  },
  computed: {},
  created() {
    this.initTable();
    this.getParaBirimleri();
    this.getYuklemeSekilleri();
    this.getLotFormatlari();
    this.getPaketlemeSekilleri();
    this.getSktBilgileri();
    this.getPersoneller();
    var self = this;
    emitter.on("EvragiYukleSTOK46", function (evrakno) {
      self.EvrakYukle(evrakno, "");
    });
  },
  mounted() {
    setupContentAreaHeight(this, "gridWrapper", "gridHeight");
    this.$nextTick(() => this.updateGridHeight());
  },
  beforeDestroy() {
    teardownContentAreaHeight(this);
  },
  methods: {
    updateGridHeight() {
      updateContentHeight(this, "gridWrapper", "gridHeight");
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
    hasKurKriter(value) {
      return value != null && value !== "" && Number(value) !== 0;
    },
    clearKriter(field) {
      if (field === "secilenMusteri") {
        this.secilenMusteri = { AD: "", KOD: "", PRICEUNIT: "" };
        this.STOK40E.CH_KODU = "";
        this.STOK40E.CH_KODU_AD = "";
        return;
      }
      const stoFields = [
        "SIPLEILGILINOTLAR_1",
        "SIPLEILGILINOTLAR_2",
        "SIPIVEREN",
        "KUR",
        "PRICEUNIT",
        "PAKSEKLI",
        "YUKSEKLI",
        "LOTFORMAT",
        "SIPIALAN",
      ];
      if (stoFields.includes(field)) {
        this.STOK40E[field] = "";
      }
    },
    isKriterEmpty(field) {
      if (field === "secilenMusteri") {
        return !this.hasMusteriKriter(this.secilenMusteri);
      }
      if (field === "KUR") {
        return !this.hasKurKriter(this.STOK40E.KUR);
      }
      if (
        ["PRICEUNIT", "PAKSEKLI", "YUKSEKLI", "LOTFORMAT", "SIPIALAN"].includes(
          field
        )
      ) {
        return !this.hasDepoKriter(this.STOK40E[field]);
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
      return [
        "secilenMusteri",
        "KUR",
        "PRICEUNIT",
        "PAKSEKLI",
        "YUKSEKLI",
        "LOTFORMAT",
      ];
    },
    validateKaydetKriterler() {
      this.kriterShowErrors = true;
      const required = this.getKaydetRequiredKriterler();
      this.kriterInvalidFields = required.filter((field) =>
        this.isKriterEmpty(field)
      );
      return this.kriterInvalidFields.length === 0;
    },

    onEditorPreparing(e) {
      if (e.parentType === "dataRow") {
        if (e.dataType === "number") {
          e.editorOptions.onContentReady = (x) => {
            x.component.registerKeyHandler("upArrow", ($event) => {
              e.setValue(x.component.option("text"));
              const visibleRows = e.component.getVisibleRows();
              const curRowArrayIndex = e.row.rowIndex;
              const prevRowIndex = visibleRows[curRowArrayIndex - 1].rowIndex;
              setTimeout(() => {
                e.component.focus(
                  e.component.getCellElement(prevRowIndex, e.visibleIndex)
                );
                e.component.editCell(prevRowIndex, e.visibleIndex);
              }, 50);
            });
            x.component.registerKeyHandler("downArrow", ($event) => {
              e.setValue(x.component.option("text"));
              const visibleRows = e.component.getVisibleRows();
              const curRowArrayIndex = e.row.rowIndex;
              const nextRowIndex = visibleRows[curRowArrayIndex + 1].rowIndex;
              setTimeout(() => {
                e.component.focus(
                  e.component.getCellElement(nextRowIndex, e.visibleIndex)
                );
                e.component.editCell(nextRowIndex, e.visibleIndex);
              }, 50);
            });
          };
        }
      }
    },
    async onReorder(e) {
      const visibleRows = e.component.getVisibleRows();
      const toIndex = this.dataSource._store._array.findIndex((item) => {
        return item.KOD === visibleRows[e.toIndex].data.KOD;
      });
      const fromIndex = this.dataSource._store._array.findIndex(
        (item) => item.KOD === e.itemData.KOD
      );
      const newTasks = [...this.dataSource._store._array];
      newTasks.splice(fromIndex, 1);
      newTasks.splice(toIndex, 0, e.itemData);
      this.dataSource._store._array = newTasks;
      this.dataSource._store._array.forEach((item, index) => {
        item.SIRANO = index + 1;
      });
      this.dataSource.reload();
    },

    async viewImage(image) {
      this.popupImage = true;
      this.Image = image;
    },
    async editRecord(e) {
      var satir = e.data;
      satir.OR_TUTAR = satir.SF_MIKTAR * satir.OR_FIYAT;

      satir.OR_KDVTUT_EFEKTIF = (satir.KDV_ORANI * satir.OR_TUTAR) / 100;
      satir.OR_KDVDAHILTUTAR =
        (satir.KDV_ORANI * satir.OR_TUTAR) / 100 + satir.OR_TUTAR;
      satir.TL_TUTAR = satir.SF_MIKTAR * satir.OR_FIYAT * satir.KUR;
    },
    async onSelectionChanged(e) {
      if (e.currentSelectedRowKeys.length > 0) {
        const find = this.selectedRows.find(
          (s) => s.KOD == e.currentSelectedRowKeys[0].KOD
        );
        if (!find) {
          const data = e.currentSelectedRowKeys[0];
          this.selectedRows = [...this.selectedRows, data];
        }
      }
      // if (e.currentDeselectedRowKeys.length > 0) {
      //   this.selectedRows = this.selectedRows.filter((s) => s.ID != e.currentDeselectedRowKeys[0].ID);
      // }
      // var satirlar = e.selectedRowsData;
      // for (var i = 0; i < satirlar.length; i++) {
      //   var satir = this.selectedRows.filter((s) => s.ID == satirlar[i].ID);
      //   if (satir.length == 0) {
      //     this.selectedRows.push(satirlar[i]);
      //   }
      // }
      this.rowCount = this.selectedRows.length;
    },
    async listeyeDon() {
      this.urunsearchInput = "";
      this.urunler = new DataSource({
        store: new ArrayStore({
          data: null,
          key: "ID",
        }),
      });
    },
    async okutulanlarGoster() {
      this.urunler = new DataSource({
        store: new ArrayStore({
          data: null,
          key: "ID",
        }),
      });

      this.selectedRows.forEach((or) => {
        this.urunler
          .store()
          .insert(or)
          .then(() => this.urunler.reload());
      });
    },
    async satirEkle() {
      this.okutmaAktif = true;
      this.urunler = new DataSource({
        store: new ArrayStore({
          data: null,
          key: "ID",
        }),
      });
      this.urunsearchInput = "";
      this.selectedRows = [];
      this.rowCount = 0;
      this.popupAdd = true;
    },
    // yeni satır ürün eklediği yer
    async popupUrunGoster() {
      var satirlar = this.selectedRows;
      const maxSiraNo = Math.max(
        ...this.dataSource._store._array.map((item) => item.SIRANO),
        0
      );
      for (var i = 0; i < satirlar.length; i++) {
        var or = satirlar[i];
        this.dataSource.store().insert({
          ACIKKAPALI: "A",
          KOD: or.KOD,
          AD: or.AD,
          SF_MIKTAR: 0,
          SF_SF_UNIT: or.IUNIT,
          OR_FIYAT: 0,
          KUR: this.STOK40E.KUR,
          PRICEUNIT: this.STOK40E.PRICEUNIT,
          RTESTARIH: this.formatDate(new Date()),
          TALEPARTNO: "",
          EVRAKNO: this.STOK40E.EVRAKNO,
          OR_TUTAR: 0,
          TL_TUTAR: 0,
          NOTE0: "",
          TRNUM: "",
          SRNUM: "",
          KAPANAN: 0,
          SON_KUL: or.SON_KUL,
          BRM_ETK: false,
          KUT_ETK: false,
          KOL_ETK: false,
          KOLIICIADET: 0,
          TOPLAMKL: 0,
          TOPLAMKG: 0,
          TOPLAMADET: 0,
          KDV_ORANI: or.KDV,
          OR_KDVTUT_EFEKTIF: 0,
          OR_KDVDAHILTUTAR: 0,
          SIRANO: maxSiraNo + i + 1,
        });
      }

      this.dataSource.reload();
      this.selectedRows = [];
      this.popupAdd = false;
    },
    urunsearch(search) {
      this.urunler = new DataSource({
        store: new ArrayStore({
          data: null,
          key: "ID",
        }),
      });
      this.$vs.loading();
      this.kriterler1 = {
        metin1: search,
        queryKey: "UrunkodAdSource",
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
              KDV: satirlar[i].KDV || 0,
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
          this.urunler = new DataSource({
            store: new ArrayStore({
              data: list,
            }),
          });
        });
    },
    getImageUrl(imagePath) {
      const timestamp = new Date().getTime(); // Zaman damgası
      return `${imagePath}?t=${timestamp}`;
    },
    setDefaultIcon(event) {
      event.target.src = "https://link.d7ksuper.com/linkal/noimage.png"; // Varsayılan ikon yolu burada
    },
    async closePopup() {
      this.silPopup = false;
    },
    async removeTip(e) {
      var silinecek = e.data;
      if (silinecek.KAPANAN > 0) {
        notify("Sipariş Satırında İrsaliye Girişi Yapılmış..!", "error", 2222);
        return;
      } else {
        this.dataSource.store()._array.forEach((key) => {
          this.dataSource.store().remove(silinecek.ID);
        });
        this.dataSource.reload();
      }
    },
    async musteriCikis() {
      this.STOK40E.CH_KODU = this.secilenMusteri.KOD;
      this.STOK40E.CH_KODU_AD = this.secilenMusteri.AD;
      this.STOK40E.PRICEUNIT = this.secilenMusteri.PRICEUNIT;
      var tarih =
        this.STOK40E.TARIH == ""
          ? moment().format("YYYY/MM/DD")
          : moment(this.STOK40E.TARIH, "YYYY/MM/DD", true).format("YYYY/MM/DD");

      this.kuruBul(tarih, this.STOK40E.PRICEUNIT);
    },
    async kuruBul(tarih, parabirimi) {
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

    async satirstatuSec(data) {
      //console.log(data, "geldi");
    },

    async parabirimDegis() {
      var tarih =
        this.STOK40E.TARIH == ""
          ? moment().format("YYYY/MM/DD")
          : moment(this.STOK40E.TARIH, "YYYY/MM/DD", true).format("YYYY/MM/DD");
      var kriterler1 = {
        metin1: tarih,
        metin2: this.STOK40E.PRICEUNIT,
        queryKey: "BuGununKurunuGetir",
      };
      await this.$http
        .post("v1/Dynamic/GetQueryReplaceData", kriterler1)
        .then((response) => {
          var degerT = JSON.parse(response.data.data.dataJson);
          this.STOK40E.KUR = degerT[0].KUR;

          var satirlar = this.dataSource.store()._array;

          for (var i = 0; i < satirlar.length; i++) {
            var satir = satirlar[i];
            satir.PRICEUNIT = this.STOK40E.PRICEUNIT;
            satir.KUR = degerT[0].KUR;
            satir.OR_TUTAR = satir.SF_MIKTAR * satir.OR_FIYAT;
            satir.OR_KDVTUT_EFEKTIF = (satir.KDV_ORANI * satir.OR_TUTAR) / 100;
            satir.OR_KDVDAHILTUTAR =
              (satir.KDV_ORANI * satir.OR_TUTAR) / 100 + satir.OR_TUTAR;
            satir.TL_TUTAR = satir.SF_MIKTAR * satir.OR_FIYAT * satir.KUR;
          }
        });
    },
    kurCikis() {
      var satirlar = this.dataSource.store()._array;

      for (var i = 0; i < satirlar.length; i++) {
        var satir = satirlar[i];
        satir.KUR = this.STOK40E.KUR;
        satir.OR_TUTAR = satir.SF_MIKTAR * satir.OR_FIYAT;
        satir.OR_KDVTUT_EFEKTIF = (satir.KDV_ORANI * satir.OR_TUTAR) / 100;
        satir.OR_KDVDAHILTUTAR =
          (satir.KDV_ORANI * satir.OR_TUTAR) / 100 + satir.OR_TUTAR;
        satir.TL_TUTAR = satir.SF_MIKTAR * satir.OR_FIYAT * satir.KUR;
      }
    },

    async getParaBirimleri() {
      this.kriterler1 = {
        queryKey: "ParaBirimleriniGetir",
      };
      var response = await this.$http.post(
        "v1/Dynamic/GetQueryReplaceData",
        this.kriterler1
      );

      this.parabirimleri = JSON.parse(response.data.data.dataJson);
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

    async getPersoneller() {
      this.kriterler1 = {
        queryKey: "Pers00AdSource",
      };
      var response = await this.$http.post(
        "v1/Dynamic/GetQueryReplaceData",
        this.kriterler1
      );

      this.sipialanlar = JSON.parse(response.data.data.dataJson);
    },

    async yeniSiparis() {
      this.EkranTemizle();
    },
    async kaydet() {
      if (!this.validateKaydetKriterler()) {
        if (this.isKriterEmpty("secilenMusteri")) {
          notify("Müşteri Seçimi Boş Olamaz!", "error", 2222);
        } else if (this.isKriterEmpty("KUR")) {
          notify("Kur bilgisi Giriniz !", "error", 2222);
        } else if (this.isKriterEmpty("PRICEUNIT")) {
          notify("Lütfen Para Birimi Seçiniz!", "error", 2222);
        } else if (this.isKriterEmpty("PAKSEKLI")) {
          notify("Lütfen Paketleme Şekli Seçiniz!", "error", 2222);
        } else if (this.isKriterEmpty("YUKSEKLI")) {
          notify("Lütfen Yükleme Şekli Seçiniz!", "error", 2222);
        } else if (this.isKriterEmpty("LOTFORMAT")) {
          notify("Lütfen Lotformatı Seçiniz!", "error", 2222);
        }
        return;
      }

      var satirdata = this.dataSource.store()._array;
      for (let i = 0; i < satirdata.length; i++) {
        const satir = satirdata[i];
        if (satir.SF_MIKTAR == 0 || satir.SF_MIKTAR < 0) {
          notify("Sipariş Miktarı Sıfır Olamaz!", "error", 2000);
          return;
        }

        if (satir.RTESTARIH == "" || satir.RTESTARIH == null) {
          notify("Tarih Boş Olamaz!", "error", 2000);
          return;
        }
        if (
          satir.SON_KUL == "" ||
          satir.SON_KUL == null ||
          satir.SON_KUL == 0
        ) {
          notify("Son Kullanma Tarihi Boş Olamaz!", "error", 2000);
          return;
        }
      }

      const req = [];
      //console.log(satirdata);
      satirdata.forEach((or) => {
        if (or.BRM_ETK == "" || or.BRM_ETK == false) {
          or.BRM_ETK2 = "FALSE";
        } else {
          or.BRM_ETK2 = "TRUE";
        }
        if (or.KUT_ETK == "" || or.KUT_ETK == false) {
          or.KUT_ETK2 = "FALSE";
        } else {
          or.KUT_ETK2 = "TRUE";
        }
        if (or.KOL_ETK == "" || or.KOL_ETK == false) {
          or.KOL_ETK2 = "FALSE";
        } else {
          or.KOL_ETK2 = "TRUE";
        }
        //Burada KOL_ETK 2 kullanma sebebim önde hepsini gönderirken true yapıyormuş gibi gösterip hatalı durmasına sebep olması
        const reqItem = {
          EVRAKNO: or.EVRAKNO,
          ACIKKAPALI: or.ACIKKAPALI,
          KOD: or.KOD,
          AD: or.AD,
          SF_MIKTAR: or.SF_MIKTAR,
          SF_SF_UNIT: or.SF_SF_UNIT,
          OR_FIYAT: or.OR_FIYAT,
          OR_TUTAR: or.OR_TUTAR,
          TL_TUTAR: or.TL_TUTAR,
          KUR: or.KUR,
          PRICEUNIT: or.PRICEUNIT,
          TALEPARTNO: or.TALEPARTNO,
          RTESTARIH: or.RTESTARIH,
          TRNUM: or.TRNUM,
          SRNUM: or.SRNUM,
          NOTE0: or.NOTE0,
          ID: or.ID,
          BRM_ETK: or.BRM_ETK2,
          KUT_ETK: or.KUT_ETK2,
          KOL_ETK: or.KOL_ETK2,
          SON_KUL: parseInt(or.SON_KUL),
          KDV_ORANI: or.KDV_ORANI,
          OR_KDVTUT_EFEKTIF: (or.KDV_ORANI * or.OR_TUTAR) / 100,
          OR_KDVDAHILTUTAR: (or.KDV_ORANI * or.OR_TUTAR) / 100 + or.OR_TUTAR,
          SIRANO: or.SIRANO,
          TOPLAMADET: or.TOPLAMADET,
          TOPLAMKL: or.TOPLAMKL,
          TOPLAMKG: or.TOPLAMKG,
          KOLIICIADET: or.KOLIICIADET,
        };
        req.push(reqItem);
      });
      if (this.STOK40E.SIPLEILGILINOTLAR_1 == undefined) {
        this.STOK40E.SIPLEILGILINOTLAR_1 = " ";
      }
      if (this.STOK40E.SIPLEILGILINOTLAR_2 == undefined) {
        this.STOK40E.SIPLEILGILINOTLAR_2 = " ";
      }
      if (this.STOK40E.SIPIALAN == undefined) {
        this.STOK40E.SIPIALAN = " ";
      }
      // console.log(req); this.seciliSatir.SIPARIS_NO == null ? "" : this.seciliSatir.SIPARIS_NO
      var jsonmodel = {
        EVRAKNO: this.STOK40E.EVRAKNO,
        MUSTERIKODU: this.STOK40E.CH_KODU,
        SIPLEILGILINOTLAR_1:
          this.STOK40E.SIPLEILGILINOTLAR_1 == ""
            ? " "
            : this.STOK40E.SIPLEILGILINOTLAR_1,
        SIPLEILGILINOTLAR_2:
          this.STOK40E.SIPLEILGILINOTLAR_2 == ""
            ? " "
            : this.STOK40E.SIPLEILGILINOTLAR_2,
        SIPIALAN: this.STOK40E.SIPIALAN == "" ? " " : this.STOK40E.SIPIALAN,
        SIPIVEREN: this.STOK40E.SIPIVEREN,
        TARIH: this.STOK40E.TARIH,
        CH_KODU: this.STOK40E.CH_KODU,
        CH_KODU_AD: this.STOK40E.CH_KODU_AD,
        PRICEUNIT: this.STOK40E.PRICEUNIT,
        KUR: this.STOK40E.KUR,
        YUKSEKLI: this.STOK40E.YUKSEKLI,
        PAKSEKLI: this.STOK40E.PAKSEKLI,
        LOTFORMAT: this.STOK40E.LOTFORMAT,
        data: req,
      };
      var jsonconvert = JSON.stringify(jsonmodel);

      var request = {
        FunctionName: "d7kRun",
        MacroName: "D7KSUP007",
        JsonParams: jsonconvert,
        MacroKey: "SatisSiparisiOlustur",
      };

      this.$vs.loading();
      var response0 = await this.$http.post("Com/RunMacroWithAuth", request);
      this.$vs.loading.close();
      var response = JSON.parse(response0.data.data);
      //console.log(response);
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
        this.EvrakYukle(response.data, "");
      }
    },
    async EvrakSil() {
      var satirdata = this.dataSource.store()._array;
      for (let i = 0; i < satirdata.length; i++) {
        const satir = satirdata[i];
        if (satir.KAPANAN > 0) {
          this.$vs.dialog({
            color: "danger",
            title: "Hata",
            text: "Evrak Silinemez. Sipariş Satırında İrsaliye Girişi Yapılmış..!",
            acceptText: "Kapat",
            accept: async () => {
              this.closePopup();
            },
          });
          return;
        }
      }

      this.oncekievrakno = this.STOK40E.EVRAKNO;
      var kriterler2 = {
        ModulName: "STOK40",
        DocNo: this.STOK40E.EVRAKNO,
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
        this.EkranTemizle();
        this.closePopup();
      }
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

      this.STOK40E.SIPIVEREN = "";
      this.STOK40E.TARIH = "";
      this.STOK40E.TARIHG = "";
      this.STOK40E.KUR = 1;
      this.STOK40E.PRICEUNIT = "TL";
      this.STOK40E.CH_KODU = "";
      this.STOK40E.CH_KODU_AD = "";
      this.STOK40E.SIPIALAN = "";
      this.STOK40E.LOTFORMAT = "";
      this.STOK40E.PAKSEKLI = "";
      this.STOK40E.YUKSEKLI = "";
      this.STOK40E.KOMBINE = "";
      this.STOK40E.ONGORUNO = "";
      this.STOK40E.ADRESAD = "";
      this.STOK40E.SEVKADRES = "";

      this.dataSource = new DataSource({
        store: new ArrayStore({
          data: null,
          key: "ID",
        }),
      });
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
          queryKey: "SonEvrakNoGetir",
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
          queryKey: "IlkEvrakNoGetir",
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
          queryKey: "BirOncekiEvrakNoGetir",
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
          queryKey: "BirSonrakiEvrakNoGetir",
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

              this.STOK40E.SIPIVEREN = evrak[0].SIPIVEREN;
              this.STOK40E.SIPIALAN = evrak[0].SIPIALAN;

              this.STOK40E.TARIH = evrak[0].TARIH;
              this.STOK40E.TARIHG = moment(
                evrak[0].TARIH,
                "YYYY/MM/DD",
                true
              ).format("DD/MM/YYYY");
              this.STOK40E.PRICEUNIT = evrak[0].PRICEUNIT;
              this.STOK40E.KUR = evrak[0].KUR;
              this.STOK40E.SIPLEILGILINOTLAR_1 = evrak[0].SIPLEILGILINOTLAR_1;
              this.STOK40E.SIPLEILGILINOTLAR_2 = evrak[0].SIPLEILGILINOTLAR_2;
              this.STOK40E.CH_KODU = evrak[0].CH_KODU;
              this.STOK40E.CH_KODU_AD = evrak[0].CH_KODU_AD;
              this.STOK40E.LOTFORMAT = evrak[0].LOTFORMAT;
              this.STOK40E.PAKSEKLI = evrak[0].PAKSEKLI;
              this.STOK40E.YUKSEKLI = evrak[0].YUKSEKLI;
              this.STOK40E.KOMBINE = evrak[0].KOMBINE || "";
              this.STOK40E.ONGORUNO = evrak[0].ONGORUNO || "";
              this.STOK40E.ADRESAD = evrak[0].ADRESAD || "";
              this.STOK40E.SEVKADRES = evrak[0].SEVKADRES || "";

              var kriterler1 = {
                metin1: this.STOK40E.EVRAKNO,
                queryKey: "Stok40tSiparisSatirlariGetir",
              };
              await this.$http
                .post("v1/Dynamic/GetQueryReplaceData", kriterler1)
                .then((resX) => {
                  var degerT = JSON.parse(resX.data.data.dataJson);
                  degerT.forEach((or) => {
                    if (or.BRM_ETK == "" || or.BRM_ETK == "FALSE") {
                      or.BRM_ETK = false;
                    } else {
                      or.BRM_ETK = true;
                    }
                    if (or.KUT_ETK == "" || or.KUT_ETK == "FALSE") {
                      or.KUT_ETK = false;
                    } else {
                      or.KUT_ETK = true;
                    }
                    if (or.KOL_ETK == "" || or.KOL_ETK == "FALSE") {
                      or.KOL_ETK = false;
                    } else {
                      or.KOL_ETK = true;
                    }
                    this.dataSource
                      .store()
                      .insert(or)
                      .then(() => this.dataSource.reload());
                  });
                  this.dataSource._store._array.sort(
                    (a, b) => a.SIRANO - b.SIRANO
                  );
                  this.dataSource.reload();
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
    },

    formatDate(newDate) {
      return moment(newDate, "YYYY/MM/DD", true).format("YYYY/MM/DD");
    },

    async getYuklemeSekilleri() {
      this.kriterler1 = {
        queryKey: "YuklemeSekilleriGetir",
      };
      var response = await this.$http.post(
        "v1/Dynamic/GetQueryReplaceData",
        this.kriterler1
      );

      this.yuklemesekilleri = JSON.parse(response.data.data.dataJson);
    },
    async getLotFormatlari() {
      this.kriterler1 = {
        queryKey: "LotFormatGetir",
      };
      var response = await this.$http.post(
        "v1/Dynamic/GetQueryReplaceData",
        this.kriterler1
      );

      this.lotformatlari = JSON.parse(response.data.data.dataJson);
    },
    async getPaketlemeSekilleri() {
      this.kriterler1 = {
        queryKey: "PaketlemeSekilleriGetir",
      };
      var response = await this.$http.post(
        "v1/Dynamic/GetQueryReplaceData",
        this.kriterler1
      );

      this.paketlemeSekilleri = JSON.parse(response.data.data.dataJson);
    },
    async getSktBilgileri() {
      this.kriterler1 = {
        queryKey: "SKTBilgileriGetir",
      };
      var response = await this.$http.post(
        "v1/Dynamic/GetQueryReplaceData",
        this.kriterler1
      );

      this.sktBilgileri = JSON.parse(response.data.data.dataJson);
    },

    /// Grid ayarları kaydet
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
        if (this.columns[i].alignment != undefined) {
          var satiraling = state.columns.filter(
            (s) => s.dataField == this.columns[i].dataField
          );

          if (satiraling != null) {
            satiraling[0].alignment = this.columns[i].alignment;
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
  },
};
</script>
<style type="text/css">
.tableForSelected tr td {
  padding: 7px 9px;

  font-size: 12px;
}

.tableForSelected tr:first-child td {
  background-color: rgba(var(--vs-success), 1) !important;
  color: white;
}

.tableForSelected tr:not(:first-child):nth-child(odd) td {
  background-color: rgba(var(--vs-success), 0.2) !important;
}

.tableForSelected tr:first-child td {
  font-weight: bold;
}

.ColumnsAutomatic {
  background-color: #b9ceff;
}

.ColumnsColor {
  background-color: #f8f8ff;
}
</style>
<style>
#selectMethod {
  font-size: 11px;
  padding: 0px;
  margin: 0px;
}

.kriter-input-wrap {
  position: relative;
}

#gida-satis-siparisi-page {
  --kriter-field-height: 36px;
}

#gida-satis-siparisi-page .gida-satis-siparisi-header-row {
  padding-top: 8px;
}

#gida-satis-siparisi-page .kriter-label {
  display: block;
  margin: 0 0 2px 0;
  padding: 0;
  line-height: 1.2;
  font-size: 0.85rem;
}

#gida-satis-siparisi-page .kriter-label-error {
  color: #ea5455 !important;
}

#gida-satis-siparisi-page .kriter-input-wrap .vs-con-input,
#gida-satis-siparisi-page .kriter-input-wrap .vs-con-input-label,
#gida-satis-siparisi-page .vs-con-input.kriter-input,
#gida-satis-siparisi-page .vs-con-input-label.kriter-input {
  width: 100%;
  margin-bottom: 0 !important;
}

#gida-satis-siparisi-page .kriter-input-wrap .kriter-input .vs-input--input,
#gida-satis-siparisi-page .vs-input.kriter-input .vs-input--input {
  height: var(--kriter-field-height) !important;
  min-height: var(--kriter-field-height) !important;
  padding-top: 0 !important;
  padding-bottom: 0 !important;
  padding-left: 9px !important;
  padding-right: 28px !important;
  line-height: var(--kriter-field-height) !important;
  font-size: 14px !important;
  border-radius: 4px;
  box-sizing: border-box;
}

#gida-satis-siparisi-page .vs-input.kriter-input[disabled] .vs-input--input {
  padding-right: 9px !important;
}

#gida-satis-siparisi-page .kriter-select-wrap .con-select {
  width: 100%;
  height: var(--kriter-field-height);
  min-height: var(--kriter-field-height);
  margin-bottom: 0 !important;
}

#gida-satis-siparisi-page .kriter-select-wrap .vs-select {
  width: 100%;
}

#gida-satis-siparisi-page .kriter-select-wrap .vs-select--input,
#gida-satis-siparisi-page .kriter-select-wrap input.vs-select--input {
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

#gida-satis-siparisi-page .kriter-v-select-wrap .kriter-v-select {
  width: 100%;
}

#gida-satis-siparisi-page .kriter-v-select-wrap .vs__dropdown-toggle {
  min-height: var(--kriter-field-height);
  height: var(--kriter-field-height);
  padding-top: 0;
  padding-bottom: 0;
  padding-right: 28px;
  border-radius: 4px;
  font-size: 14px;
}

#gida-satis-siparisi-page .kriter-v-select-wrap .vs__selected-options {
  min-height: calc(var(--kriter-field-height) - 2px);
  padding: 0 0 0 4px;
}

#gida-satis-siparisi-page .kriter-v-select-wrap .vs__search {
  margin: 0;
  padding: 0;
  font-size: 14px;
}

.kriter-input-wrap .kriter-clear-btn {
  position: absolute;
  right: 8px;
  top: 50%;
  transform: translateY(-50%);
  border: none;
  background: transparent;
  color: #b0b0b0;
  font-size: 18px;
  line-height: 1;
  padding: 0 4px;
  cursor: pointer;
  z-index: 2;
}

.kriter-input-wrap.kriter-select-wrap .kriter-clear-btn,
.kriter-input-wrap.kriter-v-select-wrap .kriter-clear-btn {
  right: 28px;
}

.kriter-input-wrap .kriter-clear-btn:hover {
  color: #ea5455;
}
</style>
