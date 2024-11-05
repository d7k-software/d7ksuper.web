<template>
  <div>
    <div class="vx-row">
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
        <div class="vx-row" style="margin-top: -15px">
          <div class="vx-col w-full lg:w-2/12">
            <vs-input
              disabled
              label="Sipariş No"
              class="w-full"
              id="vsinputMethod"
              v-model="STOK40E.EVRAKNO"
            />
          </div>
          <div class="vx-col w-full lg:w-2/12">
            <vs-input
              disabled
              label="Tarih"
              class="w-full"
              v-model="STOK40E.TARIHG"
              id="vsinputMethod"
            />
          </div>
          <div class="vx-col w-full lg:w-6/12">
            <label style="color: red; fontsize: 12px">Müşteri Seçiniz</label>
            <v-select
              :style="{ fontSize: '11px', padding: '0px' }"
              @input="musteriCikis()"
              :filterable="false"
              :options="musteriler"
              v-model="secilenMusteri"
              :getOptionLabel="(musteriler) => musteriler.AD"
              @search="musterionSearch"
            >
              <template slot="no-options" style="padding: 0px"
                >Müşteri ara..</template
              >
              <template slot="option" slot-scope="option" style="padding: 0px">
                <div class="d-center" style="padding: 0px">
                  {{ option["KOD"] + " - " + option["AD"] }}
                </div>
              </template>
              <template
                slot="selected-option"
                slot-scope="option"
                style="padding: 0px"
              >
                <div class="selected d-center">
                  {{ option["KOD"] + " - " + option["AD"] }}
                </div>
              </template>
            </v-select>
          </div>

          <div class="vx-col w-full lg:w-1/12">
            <label style="color: red; fontsize: 12px">Kur</label>
            <vs-input
              class="w-full"
              @input="kurCikis()"
              type="number"
              v-model="STOK40E.KUR"
              id="vsinputMethod"
            />
          </div>
          <div class="vx-col w-full lg:w-1/12">
            <div class="vx-col w-full">
              <label style="color: red; fontsize: 12px">Para Birimi</label>
              <vs-select
                id="vsselectMethod"
                autocomplete
                class="w-full"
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
            </div>
          </div>
        </div>
        <div class="vx-row mt-0">
          <div class="vx-col w-full lg:w-3/12">
            <label style="color: red; fontsize: 12px">Paketleme Şekli</label>
            <vs-select
              autocomplete
              class="w-full"
              v-model="STOK40E.PAKSEKLI"
              id="vsselectMethod"
            >
              <vs-select-item
                :key="index"
                :value="item.KOD"
                :text="item.KOD + ' - ' + item.AD"
                v-for="(item, index) in paketlemeSekilleri"
              />
            </vs-select>
          </div>
          <div class="vx-col w-full lg:w-3/12">
            <label style="color: red; fontsize: 12px">Yükleme Şekli</label>
            <vs-select
              autocomplete
              class="w-full"
              v-model="STOK40E.YUKSEKLI"
              id="vsselectMethod"
            >
              <vs-select-item
                :key="index"
                :value="item.KOD"
                :text="item.KOD + ' - ' + item.AD"
                v-for="(item, index) in yuklemesekilleri"
              />
            </vs-select>
          </div>
          <div class="vx-col w-full lg:w-6/12">
            <label style="color: red; fontsize: 12px">Lot Format</label>
            <vs-select
              autocomplete
              class="w-full"
              v-model="STOK40E.LOTFORMAT"
              id="vsselectMethod"
            >
              <vs-select-item
                :key="index"
                :value="item.KOD"
                :text="item.KOD + ' - ' + item.AD"
                v-for="(item, index) in lotformatlari"
              />
            </vs-select>
          </div>
        </div>
      </div>
    </div>

    <div class="vx-row mt-0">
      <div class="vx-col w-full sm:w-4/12">
        <vs-input
          v-model="STOK40E.SIPLEILGILINOTLAR_1"
          label="Not 1"
          class="w-full"
          autocomplete="nope"
          id="vsinputMethod"
        />
      </div>
      <div class="vx-col w-full sm:w-4/12">
        <vs-input
          v-model="STOK40E.SIPLEILGILINOTLAR_2"
          label="Not 2"
          class="w-full"
          autocomplete="nope"
          id="vsinputMethod"
        />
      </div>
      <div class="vx-col w-full sm:w-2/12">
        <vs-input
          v-model="STOK40E.SIPIVEREN"
          label="Siparişi Veren"
          class="w-full"
          autocomplete="nope"
          id="vsinputMethod"
        />
      </div>
      <div class="vx-col w-full sm:w-2/12">
        <label style="color: red; fontsize: 12px">Siparişi Alan</label>

        <vs-select
          autocomplete
          class="w-full"
          v-model="STOK40E.SIPIALAN"
          id="vsselectMethod"
        >
          <vs-select-item
            :key="index"
            :value="item.KOD"
            :text="item.AD"
            v-for="(item, index) in sipialanlar"
          />
        </vs-select>
      </div>
    </div>

    <div class="vx-row mt-2">
      <div class="vx-col w-full">
        <DxDataGrid
          id="gridContainer"
          :data-source="dataSource"
          :show-borders="true"
          :remote-operations="false"
          column-resizing-mode="widget"
          :column-min-width="50"
          :row-alternation-enabled="false"
          :allow-column-reordering="true"
          :allow-column-resizing="true"
          :selected-row-keys="selectedItemKeys"
          @context-menu-preparing="onContextMenuPreparing"
          :word-wrap-enabled="true"
          height="80vh"
          @row-updated="editRecord"
        >
          <DxEditing
            :allow-updating="true"
            :allow-adding="false"
            :allow-deleting="false"
            mode="cell"
          />
          <DxPaging :enabled="false" />
          <DxColumn data-field="ID" caption="ID" :visible="false" />

          <DxColumnFixing :enabled="true" />
          <DxColumn
            caption=" A/K"
            :fixed="true"
            cell-template="settingTemplate"
            :width="75"
            id="statu"
            cssClass="ColumnsColor"
          />
          <template #settingTemplate="{ data }">
            <div class="vx-row w-full" style="padding: 0px; margin: 0px">
              <div class="w-full" style="padding: 0px; margin: 0px">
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

          <DxColumn
            :width="95"
            data-field="KOD"
            caption="Stok Kodu"
            :allow-editing="false"
            :visible="true"
          ></DxColumn>

          <DxColumn
            data-field="AD"
            :width="250"
            caption="Stok Adı"
            :allow-editing="false"
          />
          <DxColumn
            :width="250"
            cssClass="ColumnsColor"
            data-field="NOTE0"
            caption="Açıklama"
            :allow-editing="true"
          />
          <DxColumn
            cssClass="ColumnsColor"
            :width="85"
            data-field="SF_MIKTAR"
            caption="Miktar"
            alignment="right"
            format="#,##0.###"
            data-type="number"
          ></DxColumn>

          <DxColumn
            :width="55"
            data-field="SF_SF_UNIT"
            caption="Birim"
            :allow-editing="false"
          />
          <DxColumn
            cssClass="ColumnsColor"
            :width="85"
            data-field="OR_FIYAT"
            format="#,##0.####"
            alignment="right"
            data-type="number"
            caption="Birim Fiyat"
          />
          <DxColumn
            :width="80"
            data-field="OR_TUTAR"
            format="#,##0.##"
            alignment="right"
            data-type="number"
            caption="Orj Tutar"
            :allow-editing="false"
          />
          <DxColumn
            cssClass="ColumnsColor"
            :width="70"
            data-field="KDV_ORANI"
            alignment="right"
            data-type="number"
            caption="KDV Oranı %"
          />
          <DxColumn
            :width="70"
            data-field="OR_KDVTUT_EFEKTIF"
            alignment="right"
            data-type="number"
            format="#,##0.####"
            :allow-editing="false"
            caption="KDV Tutar"
          />
          <DxColumn
            :width="85"
            data-field="OR_KDVDAHILTUTAR"
            alignment="right"
            data-type="number"
            format="#,##0.####"
            :allow-editing="false"
            caption="KDV Dahil Tutar"
          />

          <DxColumn
            :width="90"
            data-field="TL_TUTAR"
            format="#,##0.##"
            alignment="right"
            data-type="number"
            caption="TL Tutar"
            :allow-editing="false"
          />
          <DxColumn
            :width="80"
            data-field="KUR"
            format="#,##0.####"
            alignment="right"
            data-type="number"
            caption="Kur"
            :allow-editing="false"
          />

          <DxColumn
            :width="90"
            data-field="PRICEUNIT"
            :allow-editing="false"
            caption="Para Birimi"
          ></DxColumn>

          <DxColumn
            cssClass="ColumnsColor"
            :width="90"
            data-field="RTESTARIH"
            data-type="date"
            caption="Teslim Tarihi"
          />
          <DxColumn
            :width="80"
            data-field="KAPANAN"
            caption="İrsaliye Girişi"
            alignment="right"
            format="#,##0.###"
            data-type="number"
            :allow-editing="false"
          ></DxColumn>
          <DxColumn
            caption="SKT"
            cell-template="sktTemplate"
            :width="75"
            id="statu"
            cssClass="ColumnsColor"
          />
          <template #sktTemplate="{ data }">
            <div class="vx-row w-full" style="padding: 0px; margin: 0px">
              <div class="w-full" style="padding: 0px; margin: 0px">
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

          <DxColumn
            :width="70"
            caption="Brm Etk"
            cellTemplate="birimTemplate"
          ></DxColumn>
          <template #birimTemplate="{ data }">
            <div class="vx-row">
              <div class="vx-col w-full">
                <vs-checkbox v-model="data.data.BRM_ETK"></vs-checkbox>
              </div>
            </div>
          </template>
          <DxColumn
            :width="70"
            caption="Kutu Etk"
            cellTemplate="kutuTemplate"
          ></DxColumn>
          <template #kutuTemplate="{ data }">
            <div class="vx-row">
              <div class="vx-col w-full">
                <vs-checkbox v-model="data.data.KUT_ETK"></vs-checkbox>
              </div>
            </div>
          </template>
          <DxColumn
            :width="70"
            caption="Koli Etk"
            cellTemplate="koliTemplate"
          ></DxColumn>
          <template #koliTemplate="{ data }">
            <div class="vx-row">
              <div class="vx-col w-full">
                <vs-checkbox v-model="data.data.KOL_ETK"></vs-checkbox>
              </div>
            </div>
          </template>
          <DxColumn
            :width="70"
            data-field="TOPLAMKG"
            caption="Toplam KG"
            alignment="right"
            format="#,##0.###"
            data-type="number"
            :allow-editing="false"
          ></DxColumn>
          <DxColumn
            :width="70"
            data-field="TOPLAMADET"
            caption="Toplam Adet"
            alignment="right"
            format="#,##0.###"
            data-type="number"
            :allow-editing="false"
          ></DxColumn>
          <DxColumn
            :width="70"
            data-field="TOPLAMKL"
            caption="Toplam Koli"
            alignment="right"
            format="#,##0.###"
            data-type="number"
            :allow-editing="false"
          ></DxColumn>

          <DxColumn
            :width="70"
            :fixed="true"
            caption="İşlemler"
            fixedPosition="right"
            cellTemplate="KartTemplate"
          ></DxColumn>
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
                <div class="vx-col w-full">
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

            <DxColumn
              :width="200"
              data-field="AD"
              caption="Ad"
              :allow-editing="false"
            />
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
export default {
  props: ["url", "comp"],
  mixins: [contextMenu],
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
      urunsearchInput: "",
      rowCount: 0,
      selectedRows: [],
      Image: "",
      popupImage: false,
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
  methods: {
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
      var satirlar = e.selectedRowsData;
      for (var i = 0; i < satirlar.length; i++) {
        var satir = this.selectedRows.filter((s) => s.ID == satirlar[i].ID);
        if (satir.length == 0) {
          this.selectedRows.push(satirlar[i]);
        }
      }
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
          TOPLAMKL: 0,
          TOPLAMKG: 0,
          TOPLAMADET: 0,
          KDV_ORANI: or.KDV,
          OR_KDVTUT_EFEKTIF: 0,
          OR_KDVDAHILTUTAR: 0,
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
      this.kriterler1 = {
        metin1: search,
        queryKey: "UrunkodAdSource",
      };
      this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then((res) => {
          var satirlar = JSON.parse(res.data.data.dataJson);
          for (var i = 0; i < satirlar.length; i++) {
            this.urunler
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
              .then(() => this.urunler.reload());
          }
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
          ? moment(new Date()).format("YYYY/MM/DD")
          : this.STOK40E.TARIH;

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
          ? moment(new Date()).format("YYYY/MM/DD")
          : this.STOK40E.TARIH;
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
      if (
        this.STOK40E.CH_KODU == "" ||
        this.STOK40E.CH_KODU_AD == "" ||
        this.STOK40E.CH_KODU == null ||
        this.STOK40E.CH_KODU_AD == null
      ) {
        notify("Müşteri Seçimi Boş Olamaz!", "error", 2222);
        return;
      }
      if (
        this.STOK40E.KUR == "" ||
        this.STOK40E.KUR == null ||
        this.STOK40E.KUR == 0
      ) {
        notify("Kur bilgisi Giriniz !", "error", 2222);
        return;
      }
      if (this.STOK40E.PRICEUNIT == "" || this.STOK40E.PRICEUNIT == null) {
        notify("Lütfen Para Birimi Seçiniz!", "error", 2222);
        return;
      }
      if (this.STOK40E.PAKSEKLI == "" || this.STOK40E.PAKSEKLI == null) {
        notify("Lütfen Paketleme Şekli Seçiniz!", "error", 2222);
        return;
      }
      if (this.STOK40E.YUKSEKLI == "" || this.STOK40E.YUKSEKLI == null) {
        notify("Lütfen Yükleme Şekli Seçiniz!", "error", 2222);
        return;
      }
      if (this.STOK40E.LOTFORMAT == "" || this.STOK40E.LOTFORMAT == null) {
        notify("Lütfen Lotformatı Seçiniz!", "error", 2222);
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
          notify("Teslim Tarihi Boş Olamaz!", "error", 2000);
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
        if (
          satir.KDV_ORANI == "" ||
          satir.KDV_ORANI == null ||
          satir.KDV_ORANI == 0
        ) {
          notify("KDV Oranı Boş Olamaz!", "error", 2000);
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
              this.STOK40E.TARIHG = moment(evrak[0].TARIH).format("DD/MM/YYYY");
              this.STOK40E.PRICEUNIT = evrak[0].PRICEUNIT;
              this.STOK40E.KUR = evrak[0].KUR;
              this.STOK40E.SIPLEILGILINOTLAR_1 = evrak[0].SIPLEILGILINOTLAR_1;
              this.STOK40E.SIPLEILGILINOTLAR_2 = evrak[0].SIPLEILGILINOTLAR_2;
              this.STOK40E.CH_KODU = evrak[0].CH_KODU;
              this.STOK40E.CH_KODU_AD = evrak[0].CH_KODU_AD;
              this.STOK40E.LOTFORMAT = evrak[0].LOTFORMAT;
              this.STOK40E.PAKSEKLI = evrak[0].PAKSEKLI;
              this.STOK40E.YUKSEKLI = evrak[0].YUKSEKLI;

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
      return moment(newDate).format("YYYY/MM/DD");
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
  },
  created() {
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
};
</script>
<style type="text/css">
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
#vsselectMethod {
  font-size: 11px;
}
#vsinputMethod {
  font-size: 14px !important;
  padding: 7px !important;
}
</style>
