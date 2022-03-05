<template>
  <div id="profile-page">
    <!-- COL AREA -->
    <div class="vx-row">
      <div class="vx-col w-full">
        <div style="float: left">
          <div class="w-full" style="margin-top: -12px !important">
            <span>Ürün Tanımı</span>
          </div>
          <div class="w-full">
            <vs-input
              v-model="stok00Krt.ad"
              label=""
              class="w-full"
              autocomplete="nope"
            />
          </div>
        </div>
        <div style="float: right">
          <vs-button class="mr-3 mb-2" @click="ListeleClick()"
            >Listele</vs-button
          >
          <vs-button
            color="primary"
            type="border"
            class="mb-2"
            @click="popupTetikle(), (popupAdd = true)"
            >Yeni Ekle</vs-button
          >
        </div>
      </div>

      <div class="vx-row options w-full">
        <DxDataGrid
          :data-source="dataSource"
          width="100%"
          :word-wrap-enabled="false"
          :columns="columns"
          :show-borders="true"
          :show-row-lines="true"
          :remote-operations="false"
          column-resizing-mode="widget"
          :column-min-width="50"
          :row-alternation-enabled="true"
          :allow-column-reordering="true"
          :allow-column-resizing="true"
          :column-auto-width="true"
          @exporting="onExporting"
        >
          <DxPaging :page-size="10" />
          <!-- <DxPaging :enabled="false" /> -->
          <DxScrolling column-rendering-mode="virtual" />
          <DxPager
            :show-page-size-selector="true"
            :allowed-page-sizes="pageSizes"
            :show-info="true"
          />
          <!-- <DxEditing
        :allow-updating="true"
        :allow-adding="true"
        :allow-deleting="true"
        mode="cell"
      /> -->
          <DxColumnFixing :enabled="true" />
          <DxStateStoring
            :enabled="true"
            type="custom"
            storage-key="storage"
            :customSave="saveLayout"
          />
          <DxColumnChooser :enabled="true" />
          <DxGroupPanel :visible="true" />
          <DxHeaderFilter :visible="true" />
          <DxFilterRow :visible="true" />
          <DxFilterPanel :visible="true" />
          <DxGrouping :auto-expand-all="true" />
          <DxExport :enabled="true" :allow-export-selected-data="true" />

          <template #kartTemplate="{ data }">
            <div class="dropdown-button-container" style="height: 20px">
              <vs-dropdown vs-trigger-click style="height: 20px">
                <div class="flex flex-wrap">
                  <vs-button
                    color="warning"
                    style="
                      padding: 0.35rem 2rem !important;
                      padding-left: 0px !important;
                      padding-top: 0px !important;
                      padding-top: 0px !important;
                      width: 40px;
                    "
                  >
                    <vs-avatar
                      style="
                        height: 100%;
                        margin-left: 0px !important;
                        margin-bottom: 3px !important;
                      "
                      icon-pack="feather"
                      icon="icon-zoom-in"
                    />
                  </vs-button>
                </div>
                <vs-dropdown-menu>
                  <vs-dropdown-item
                    style="width: 200px"
                    @click="kartDuzenle(data), (popupAdd = true)"
                  >
                    Düzenle
                  </vs-dropdown-item>
                  <vs-dropdown-item
                    divider
                    style="width: 200px"
                    @click="urunAgaciGit(data)"
                  >
                    Ürün Üretim Ağacı
                  </vs-dropdown-item>
                  <vs-dropdown-item
                    divider
                    style="width: 200px"
                    @click="urunPaketlemeAgaciGit(data)"
                  >
                    Ürün Paketleme Ağacı
                  </vs-dropdown-item>
                </vs-dropdown-menu>
              </vs-dropdown>
              <vs-button
                color="danger"
                style="
                  padding: 0.15rem 2rem !important;
                  margin-left: 10px;
                  padding-left: 0px !important;
                  width: 40px;
                "
              >
                <vs-avatar
                  style="height: 100%"
                  icon-pack="feather"
                  icon="icon-trash-2"
                  @click="kartSil(data)"
                />
              </vs-button>
            </div>
          </template>
        </DxDataGrid>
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
    <vs-popup
      fullscreen
      class="holamundo"
      title="Ekstrafor Kart Tanımları"
      :active.sync="popupAdd"
    >
      <div class="vx-row" style="margin: auto">
        <div class="vx-col" style="width: 90%; margin: auto">
          <div
            class="vx-row options w-full"
            style="width: 100%; margin-top: 10px"
          >
            <!--Ürün Kodu -->
            <div class="vx-col sm:w-1/5 w-full" style="margin-left: 0px">
              <div class="w-full">
                <span>Ürün Kodu</span>
              </div>
              <vs-input
                v-model="requestKartAdd.aD"
                label=""
                :disabled="true"
                icon-no-border
                class="w-full"
                icon="icon-bookmark"
                icon-pack="feather"
                autocomplete="nope"
              />
              <div
                class="
                  con-text-validation
                  span-text-validation-danger
                  vs-input--text-validation-span
                "
              >
                <span class="span-text-validation"> *Zorunlu alan </span>
              </div>
            </div>
            <!--Desen -->
            <div class="vx-col sm:w-1/5 w-full" style="margin-left: 0px">
              <div class="vx-col w-full">
                <span>Desen</span>
              </div>
              <div class="vx-col w-full">
                <vx-input-group
                  class="mb-base"
                  prependClasses="border border-solid border-grey border-r-0"
                >
                  <template slot="prepend">
                    <div class="prepend-text">
                      <a
                        href="#"
                        @click="
                          popupAc(
                            'Desenler',
                            'GECOUST',
                            '!GRUP01',
                            kTA_DESENler
                          )
                        "
                        class="flex items-center text-sm"
                      >
                        <feather-icon icon="EditIcon" svgClasses="w-5 h-5" />
                      </a>
                    </div>
                  </template>
                  <vs-select
                    :options="kTA_DESENler"
                    autocomplete
                    class="selectExample"
                    label=""
                    v-on:change="adBirlestirCikis"
                    v-model="requestKartAdd.kTA_DESENKOD"
                    width="100%"
                  >
                    <vs-select-item
                      :key="index"
                      :value="item.KOD"
                      :text="item.AD"
                      v-for="(item, index) in kTA_DESENler"
                    />
                  </vs-select>
                </vx-input-group>
                <div
                  class="
                    con-text-validation
                    span-text-validation-danger
                    vs-input--text-validation-span
                  "
                >
                  <span class="span-text-validation"> *Zorunlu alan</span>
                </div>
              </div>
            </div>
            <!--Desen Varyant -->
            <div class="vx-col sm:w-1/5 w-full" style="margin-left: 0px">
              <div class="vx-col w-full">
                <span>Desen Varyant</span>
              </div>
              <div class="vx-col w-full">
                <vx-input-group
                  class="mb-base"
                  prependClasses="border border-solid border-grey border-r-0"
                >
                  <template slot="prepend">
                    <div class="prepend-text">
                      <a
                        href="#"
                        @click="
                          popupAc(
                            'Desen Varyantlar',
                            'GECOUST',
                            '!GRUP02',
                            kTA_DESENVRIlar
                          )
                        "
                        class="flex items-center text-sm"
                      >
                        <feather-icon icon="EditIcon" svgClasses="w-5 h-5" />
                      </a>
                    </div>
                  </template>
                  <vs-select
                    :options="kTA_DESENVRIlar"
                    autocomplete
                    class="selectExample"
                    label=""
                    v-on:change="adBirlestirCikis"
                    v-model="requestKartAdd.kTA_DESENVRIKOD"
                    width="100%"
                  >
                    <vs-select-item
                      :key="index"
                      :value="item.KOD"
                      :text="item.AD"
                      v-for="(item, index) in kTA_DESENVRIlar"
                    />
                  </vs-select>
                </vx-input-group>
                <div
                  class="
                    con-text-validation
                    span-text-validation-danger
                    vs-input--text-validation-span
                  "
                >
                  <span class="span-text-validation"> *Zorunlu alan </span>
                </div>
              </div>
            </div>
            <!--Ürün Tanımı -->
            <div class="vx-col sm:w-2/5 w-full" style="margin-left: 0px">
              <div class="w-full">
                <span>Ürün Tanımı</span>
              </div>
              <vs-input
                v-model="requestKartAdd.tEXT_TECH_1"
                label=""
                class="w-full"
                autocomplete="nope"
              />

              <div
                class="
                  con-text-validation
                  span-text-validation-danger
                  vs-input--text-validation-span
                "
              >
                <span class="span-text-validation"> *Zorunlu alan </span>
              </div>
            </div>
          </div>
          <div
            class="vx-row options w-full"
            style="width: 100%; margin-top: 10px"
          >
            <div class="vx-row sm:w-5/5 w-full" style="margin-left: 0px">
              <!--Birim -->
              <div class="vx-col sm:w-1/5 w-full" style="margin-left: 0px">
                <div class="vx-col w-full">
                  <span>Birim</span>
                </div>
                <div class="vx-col w-full">
                  <vs-select
                    :options="iUNITler"
                    autocomplete
                    class="selectExample"
                    label=""
                    v-model="requestKartAdd.iUNITKOD"
                    width="100%"
                  >
                    <vs-select-item
                      :key="index"
                      :value="item.KOD"
                      :text="item.AD"
                      v-for="(item, index) in iUNITler"
                    />
                  </vs-select>
                  <div
                    class="
                      con-text-validation
                      span-text-validation-danger
                      vs-input--text-validation-span
                    "
                  >
                    <span class="span-text-validation"> *Zorunlu alan </span>
                  </div>
                </div>
              </div>
              <!--Genişlik -->
              <div class="vx-col sm:w-1/5 w-full" style="margin-left: 0px">
                <div class="w-full">
                  <span>Genişlik</span>
                </div>
                <div class="w-full">
                  <vs-input
                    v-model="requestKartAdd.b_EN"
                    label=""
                    class="w-full"
                    autocomplete="nope"
                  />
                </div>
              </div>
              <!--Paket Sayısı -->
              <div class="vx-col sm:w-1/5 w-full" style="margin-left: 0px">
                <div class="w-full">
                  <span>Paket Sayısı</span>
                </div>
                <div class="w-full">
                  <vs-input
                    v-model="requestKartAdd.b_B_TECH_2"
                    label=""
                    class="w-full"
                    autocomplete="nope"
                  />
                </div>
              </div>
              <!--Tarak No -->
              <div class="vx-col sm:w-1/5 w-full" style="margin-left: 0px">
                <div class="vx-col w-full">
                  <span>Tarak No</span>
                </div>
                <div class="vx-col w-full">
                  <vx-input-group
                    class="mb-base"
                    prependClasses="border border-solid border-grey border-r-0"
                  >
                    <template slot="prepend">
                      <div class="prepend-text">
                        <a
                          href="#"
                          @click="
                            popupAc(
                              'Taraklar',
                              'GECOUST',
                              '!GRUP03',
                              kTA_TARAKNOlar
                            )
                          "
                          class="flex items-center text-sm"
                        >
                          <feather-icon icon="EditIcon" svgClasses="w-5 h-5" />
                        </a>
                      </div>
                    </template>
                    <vs-select
                      :options="kTA_TARAKNOlar"
                      autocomplete
                      class="selectExample"
                      label=""
                      v-model="requestKartAdd.kTA_TARAKNOKOD"
                      width="100%"
                    >
                      <vs-select-item
                        :key="index"
                        :value="item.KOD"
                        :text="item.AD"
                        v-for="(item, index) in kTA_TARAKNOlar"
                      />
                    </vs-select>
                  </vx-input-group>
                  <div
                    class="
                      con-text-validation
                      span-text-validation-danger
                      vs-input--text-validation-span
                    "
                  >
                    <span class="span-text-validation"> .</span>
                  </div>
                </div>
              </div>
              <!--Tarak Diş Sayısı -->
              <div class="vx-col sm:w-1/5 w-full" style="margin-left: 0px">
                <div class="w-full">
                  <span>Tarak Diş Sayısı</span>
                </div>
                <div class="w-full">
                  <vs-input
                    v-model="requestKartAdd.b_B_TECH_3"
                    label=""
                    class="w-full"
                    autocomplete="nope"
                  />
                </div>
              </div>
            </div>
            <div class="vx-row sm:w-5/5 w-full" style="margin-left: 0px">
              <!--Atkı Sayısı -->
              <div class="vx-col sm:w-1/5 w-full" style="margin-left: 0px">
                <div class="vx-col w-full">
                  <span>Atkı Sayısı</span>
                </div>
                <div class="w-full">
                  <vs-input
                    v-model="requestKartAdd.b_B_TECH_4"
                    label=""
                    class="w-full"
                    autocomplete="nope"
                  />
                </div>
              </div>
              <!--Bant Sayısı -->
              <div class="vx-col sm:w-1/5 w-full" style="margin-left: 0px">
                <div class="vx-col w-full">
                  <span>Bant Sayısı</span>
                </div>
                <div class="w-full">
                  <vs-input
                    v-model="requestKartAdd.b_B_TECH_1"
                    label=""
                    class="w-full"
                    autocomplete="nope"
                  />
                </div>
                <div
                  class="
                    con-text-validation
                    span-text-validation-danger
                    vs-input--text-validation-span
                  "
                >
                  <span class="span-text-validation"> *Zorunlu alan </span>
                </div>
              </div>
              <!--Pile Oranı -->
              <div class="vx-col sm:w-1/5 w-full" style="margin-left: 0px">
                <div class="vx-col w-full">
                  <span>Pile Oranı</span>
                </div>
                <div class="w-full">
                  <vs-input
                    v-model="requestKartAdd.kTA_PILEORANI"
                    label=""
                    class="w-full"
                    autocomplete="nope"
                  />
                </div>
              </div>
              <!--Müşteri -->
              <div class="vx-col sm:w-2/5 w-full" style="margin-left: 0px">
                <div class="vx-col w-full">
                  <span>Numuneyi Talep Eden Müşteri</span>
                </div>
                <div class="w-full">
                  <v-select
                    label="AD"
                    :filterable="false"
                    :options="options"
                    :getOptionLabel="(options) => options.AD"
                    @search="onSearch"
                    v-model="requestKartAdd.tEXT_TECH_2KOD"
                    style="width: 100%; height: 30px"
                  >
                    <template slot="no-options"> Müşteri ara.. </template>
                    <template slot="option" slot-scope="option">
                      <div class="d-center">
                        {{ option["AD"] }}
                      </div>
                    </template>
                    <template slot="selected-option" slot-scope="option">
                      <div class="selected d-center">
                        {{ option["AD"] }}
                      </div>
                    </template>
                  </v-select>
                </div>
              </div>
            </div>

            <div class="vx-row sm:w-5/5 w-full" style="margin-left: 0px">
              <div class="vx-col sm:w-5/5 w-full" style="margin-left: 0px">
                <div class="vx-col w-full">
                  <span>Açıklama</span>
                </div>
                <div class="w-full">
                  <vs-textarea
                    counter="250"
                    label="Counter: 250"
                    :counter-danger.sync="counterDanger"
                    rows="5"
                    v-model="requestKartAdd.rEFTEXT01"
                  />
                </div>
              </div>
            </div>

            <div class="vx-row sm:w-5/5 w-full" style="margin-left: 0px">
              <div class="vx-col sm:w-5/5 w-full">
                <span>Eklenen Belgeler</span>
              </div>
              <div class="vx-col">
                <ozel-yukleyici
                  ref="upload"
                  :action="urlRequest"
                  :show-upload-button="false"
                  text="Belge Ekle"
                  fileName="file"
                />
              </div>
            </div>
          </div>
        </div>
        <div class="vx-col" style="width: 10%">
          <div
            class="flex flex-wrap"
            style="
              width: 170px;
              float: right;
              margin-top: 10px;
              margin-right: 13px;
            "
          >
            <vs-button
              class="w-full"
              color="success"
              type="border"
              @click="addKart()"
              >Kaydet</vs-button
            >
          </div>
        </div>
      </div>
    </vs-popup>
  </div>
</template>
<script>
//import vSelect from "vue-select";
import {
  DxDataGrid,
  DxColumn,
  DxExport,
  DxScrolling,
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
} from "devextreme-vue/data-grid";
import notify from "devextreme/ui/notify";
import { DxPopup } from "devextreme-vue/popup";
import { DxScrollView } from "devextreme-vue/scroll-view";
import { exportDataGrid } from "devextreme/excel_exporter";
import OzelYukleyici from "../../components/ozelYukleyici/ozelYukleyici.vue";

import ExcelJS from "exceljs";
import saveAs from "file-saver";
import DxButton from "devextreme-vue/button";
import DxCheckBox from "devextreme-vue/check-box";
import DxTextArea from "devextreme-vue/text-area";

import DataSource from "devextreme/data/data_source";
import ArrayStore from "devextreme/data/array_store";
import GrupPopup from "../grupPopup.vue";
import DxSelectBox from "devextreme-vue/select-box";
import vSelect from "vue-select";
import axios from "axios";
var emitter = require("tiny-emitter/instance");

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}
export default {
  props: ["url", "comp", "tasinacakveri"],
  components: {
    DxTextArea,
    vSelect,
    DxCheckBox,
    OzelYukleyici,
    DxPopup,
    DxScrollView,
    DxButton,
    DxDataGrid,
    DxSelectBox,
    DxScrolling,
    GrupPopup,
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
    DxPaging,
  },
  data() {
    return {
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
          caption: "Erp Stok Kodu",
          dataField: "KOD",
          dataType: "string",
          visible: false,
          width: "150px",
        },
        {
          visibleIndex: 2,
          caption: "Ürün Kodu",
          dataField: "AD",
          dataType: "string",
          visible: true,
          width: "250px",
        },
        {
          visibleIndex: 3,
          caption: "Desen",
          dataField: "KTA_DESENAD",
          dataType: "string",
          visible: true,
          width: "80px",
        },
        {
          visibleIndex: 3,
          caption: "Desen Kod",
          dataField: "KTA_DESENKOD",
          dataType: "string",
          visible: false,
          width: "80px",
        },
        {
          visibleIndex: 4,
          caption: "Desen Varyantı",
          dataField: "KTA_DESENVRIAD",
          dataType: "string",
          visible: true,
          width: "100px",
        },
        {
          visibleIndex: 4,
          caption: "Desen Varyantı Kod",
          dataField: "KTA_DESENVRIKOD",
          dataType: "string",
          visible: false,
          width: "100px",
        },
        {
          visibleIndex: 5,
          caption: "Ürün Tanımı",
          dataField: "TEXT_TECH_1",
          dataType: "string",
          visible: true,
          width: "300px",
        },
        {
          visibleIndex: 6,
          caption: "Genişlik",
          dataField: "B_EN",
          dataType: "string",
          visible: true,
          width: "100px",
        },
        {
          visibleIndex: 7,
          caption: "Pile Oranı",
          dataField: "KTA_PILEORANI",
          dataType: "string",
          visible: true,
          width: "300px",
        },
        {
          visibleIndex: 8,
          caption: "Birim",
          dataField: "IUNITAD",
          dataType: "string",
          visible: true,
          width: "50px",
        },
        {
          visibleIndex: 8,
          caption: "Birim Kod",
          dataField: "IUNITKOD",
          dataType: "string",
          visible: false,
          width: "50px",
        },
        {
          visibleIndex: 9,
          caption: "Paket Miktarı",
          dataField: "B_B_TECH_2",
          dataType: "string",
          visible: true,
          width: "100px",
        },
        {
          visibleIndex: 10,
          caption: "Tarak No",
          dataField: "KTA_TARAKNOAD",
          dataType: "string",
          visible: true,
          width: "100px",
        },
        {
          visibleIndex: 10,
          caption: "Tarak No Kod",
          dataField: "KTA_TARAKNOKOD",
          dataType: "string",
          visible: false,
          width: "100px",
        },
        {
          visibleIndex: 11,
          caption: "Tarak Diş Sayısı",
          dataField: "B_B_TECH_3",
          dataType: "string",
          visible: true,
          width: "130px",
        },
        {
          visibleIndex: 12,
          caption: "Atkı Sayısı",
          dataField: "B_B_TECH_4",
          dataType: "string",
          visible: true,
          width: "100px",
        },
        {
          visibleIndex: 13,
          caption: "Bant Sayısı",
          dataField: "B_B_TECH_1",
          dataType: "string",
          visible: true,
          width: "100px",
        },
        {
          visibleIndex: 14,
          caption: "Müşteri Ad",
          dataField: "TEXT_TECH_2AD",
          dataType: "string",
          visible: true,
          width: "100px",
        },
        {
          visibleIndex: 14,
          caption: "Müşteri Kod",
          dataField: "TEXT_TECH_2KOD",
          dataType: "string",
          visible: true,
          width: "100px",
        },
        {
          visibleIndex: 15,
          caption: "Açıklama",
          dataField: "REFTEXT01",
          dataType: "string",
          visible: true,
          width: "100px",
        },
        {
          visibleIndex: 16,
          dataField: "ACTION_KART",
          caption: "İşlem",
          dataType: "string",
          width: 107,
          visible: true,
          fixed: true,
          fixedPosition: "right",
          cellTemplate: "kartTemplate",
        },
      ],
      dataSource: new DataSource({
        store: new ArrayStore({
          data: null,
          key: "ID",
        }),
      }),
      options: [],

      users: null,
      urlRequest: "",
      responseId: "",

      counterDanger: 250,

      selected: "",
      pageSizes: 10,
      pageSizes: [50, 100, 200, 500],
      kTA_DESENler: null,
      kTA_DESENVRIlar: null,
      iUNITler: null,
      kTA_TARAKNOlar: null,
      filterBuilderPopupPosition: {
        of: window,
        at: "top",
        my: "top",
        offset: { y: 10 },
      },
      openPopup: false,
      stok00Krt: {
        gk_1:
          this.comp.key == "TexStokKartTanimlariEkstrafor" ? "EKSTRAFOR" : "",
        ad: "",
      },
      requestKartAdd: {
        kOD: "",
        aD: "",
        kTA_DESENKOD: {},
        kTA_DESENVRIKOD: {},
        tEXT_TECH_1: "",
        iUNITKOD: {},
        b_EN: 0,
        b_B_TECH_2: 0,
        kTA_TARAKNOKOD: {},
        b_B_TECH_3: 0,
        b_B_TECH_4: 0,
        b_B_TECH_1: 0,
        kTA_PILEORANI: "",
        tEXT_TECH_2KOD: { KOD: "", AD: "" },
        rEFTEXT01: "",
        veritipi: "",

        medias: [],
      },
      popupActivo: false,
      popupAdd: false,
      kriterler1: {},
      aktifPopupBaslik: "",
      aktifPopupTablo: "",
      aktifPopupEvrakNo: "",
      aktifPopupVeriler: [],
      aktifPopupAc: false,
    };
  },

  methods: {
    popupAc(popupBaslik, popupTablo, popupEvrakNo, popupVeriler) {
      this.aktifPopupBaslik = popupBaslik;
      this.aktifPopupTablo = popupTablo;
      this.aktifPopupEvrakNo = popupEvrakNo;
      this.aktifPopupVeriler = JSON.parse(JSON.stringify(popupVeriler));
      this.aktifPopupAc = true;
    },
    veridegisimi(tablonunAdi, kosulu, verileri, basariDurumu) {
      if (basariDurumu == true) {
        if (kosulu == "!GRUP03") {
          this.kTA_TARAKNOlar = verileri;
          this.requestKartAdd.kTA_TARAKNOKOD = "";
        } else if (kosulu == "!GRUP01") {
          this.kTA_DESENler = verileri;
          this.requestKartAdd.kTA_DESENKOD = "";
        } else if (kosulu == "!GRUP02") {
          this.kTA_DESENVRIlar = verileri;
          this.requestKartAdd.kTA_DESENVRIKOD = "";
        }
      }
    },
    onSearch(search, loading) {
      if (search.length >= 4) {
        loading(true);
        this.search(loading, search, this);
      }
    },
    search(loading, search, vm) {
      this.kriterler1 = {
        metin1: search,
        queryKey: "CarikodAdSource",
      };
      this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then((res) => {
          vm.options = JSON.parse(res.data.data.dataJson);
          loading(false);
        });
    },
    onExporting(e) {
      const workbook = new ExcelJS.Workbook();
      const worksheet = workbook.addWorksheet("Data");
      exportDataGrid({
        component: e.component,
        worksheet: worksheet,
        autoFilterEnabled: true,
      }).then(function () {
        workbook.xlsx.writeBuffer().then(function (buffer) {
          saveAs(
            new Blob([buffer], {
              type: "application/octet-stream",
            }),
            "DataGrid.xlsx"
          );
        });
      });
      e.cancel = true;
    },
    async adBirlestirCikis() {
      if (
        this.requestKartAdd.kTA_DESENKOD !== "" &&
        this.requestKartAdd.kTA_DESENVRIKOD !== ""
      ) {
        this.requestKartAdd.aD =
          this.requestKartAdd.kTA_DESENKOD +
          " - " +
          this.requestKartAdd.kTA_DESENVRIKOD;
        this.requestKartAdd.tEXT_TECH_1 =
          this.requestKartAdd.kTA_DESENKOD +
          " - " +
          this.requestKartAdd.kTA_DESENVRIKOD;
      }
    },
    async urunAgaciGit(deger) {
      console.log(
        "🚀 ~ file: texStokKartTanimlari.vue ~ line 1014 ~ urunAgaciGit ~ deger",
        deger
      );
      // var data = {
      //   KOD: deger.data.KOD,
      //  AD: deger.data.AD,
      //   TEXT_TECH_1: deger.data.TEXT_TECH_1,
      // };
      // emitter.emit("UrunAgaciniYukle", data);
      // emitter.emit("SayfaDegis", 1);
      emitter.emit("SayfaDegis", 1);

      emitter.emit("HangiSatir", deger.data);
    },
    async urunPaketlemeAgaciGit(deger) {
      // var data = {
      //   KOD: deger.data.KOD,
      //  AD: deger.data.AD,
      //   TEXT_TECH_1: deger.data.TEXT_TECH_1,
      // };
      // emitter.emit("UrunAgaciniYukle", data);
      // emitter.emit("SayfaDegis", 1);
      emitter.emit("SayfaDegis", 2);

      emitter.emit("HangiSatir", deger.data);
    },
    async kartSil(deger) {
      this.kriterler1 = {
        metin1: deger.data.KOD.trim(),
        queryKey: "TexStokKartTanimlariKartKontrol",
      };
      var reskont1 = await this.$http.post(
        "v1/Dynamic/GetQueryReplaceData",
        this.kriterler1
      );
      var geldat = JSON.parse(reskont1.data.data.dataJson);
      if (geldat[0].HATA1 !== "" || geldat[0].HATA2 !== "") {
        this.$vs.dialog({
          color: "danger",
          title: "Hata",
          text: geldat[0].HATA1 + "\n" + geldat[0].HATA2,
          acceptText: "Kapat",
          accept: null,
        });
        return;
      }

      var kriterler2 = {
        ModulName: "STOK00",
        DocNo: deger.data.KOD.trim(),
      };

      var request = {
        FunctionName: "EvrakSil",
        MacroName: "D7KSUP010",
        JsonParams: JSON.stringify(kriterler2),
      };
      this.$vs.loading();
      var response0 = await this.$http.post("Com/MacroRunnerWithAuth", request);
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
        this.dataSource
          .store()
          .remove(deger.data.KOD.trim())
          .then(() => this.dataSource.reload());
        notify(
          "Silme İşlem Başarılı Bir Şekilde Gerçekleştirildi",
          "success",
          1000
        );
      }
    },
    async kartDuzenle(deger) {
      this.popupTemizle();
      await this.yardimciMalzemeMedyaYukle(deger.data.KOD);

      this.requestKartAdd.kOD = deger.data.KOD;
      this.requestKartAdd.aD = deger.data.AD;
      this.requestKartAdd.tEXT_TECH_1 = deger.data.TEXT_TECH_1;
      this.requestKartAdd.b_EN = deger.data.B_EN;
      this.requestKartAdd.b_B_TECH_2 = deger.data.B_B_TECH_2;
      this.requestKartAdd.b_B_TECH_3 = deger.data.B_B_TECH_3;
      this.requestKartAdd.b_B_TECH_4 = deger.data.B_B_TECH_4;
      this.requestKartAdd.b_B_TECH_1 = deger.data.B_B_TECH_1;
      this.requestKartAdd.kTA_PILEORANI = deger.data.KTA_PILEORANI;
      this.requestKartAdd.tEXT_TECH_2KOD = {
        KOD: deger.data.TEXT_TECH_2KOD,
        AD: deger.data.TEXT_TECH_2AD,
      };
      this.requestKartAdd.rEFTEXT01 = deger.data.REFTEXT01;

      this.getKTA_DESENler();
      this.requestKartAdd.kTA_DESENKOD = deger.data.KTA_DESENKOD;

      this.getKTA_DESENVRIlar();
      this.requestKartAdd.kTA_DESENVRIKOD = deger.data.KTA_DESENVRIKOD;

      this.getIUNITler();
      this.requestKartAdd.iUNITKOD = deger.data.IUNITKOD;

      this.getKTA_TARAKNOlar();
      this.requestKartAdd.kTA_TARAKNOKOD = deger.data.KTA_TARAKNOKOD;

      this.requestKartAdd.veritipi = "update";

      return;
    },
    async popupTetikle() {
      //  this.$vs.loading();
      this.popupTemizle();
      this.requestKartAdd.kOD = "";
      this.getKTA_DESENler();
      this.getKTA_DESENVRIlar();
      this.getIUNITler();
      this.getKTA_TARAKNOlar();
      this.requestKartAdd.veritipi = "create";
      //this.$vs.loading.close();
    },
    async yardimciMalzemeMedyaKaydet() {
      this.$vs.loading();
      var yuklenecekMedyalar = this.$refs.upload.filesx;
      var yukluMedyalar = this.$refs.upload.yukluMedyalar;

      this.requestKartAdd.medias = [];

      if (yuklenecekMedyalar.length > 0) {
        var request = new FormData();
        var index = 0;
        for (const medya of yuklenecekMedyalar) {
          var mediaRow = {
            type: "",
            url: "",
          };
          mediaRow.type = medya.type;
          request.append("file[" + index + "]", medya);
          var fileUrl = await this.$http.post(this.urlRequest, request);

          mediaRow.url = fileUrl.data;
          index++;
          request = new FormData();

          this.requestKartAdd.medias.push(mediaRow);
        }
      }
      if (yukluMedyalar.length > 0) {
        for (const medya of yukluMedyalar) {
          var mediaRow = {
            type: medya.type,
            url: medya.src,
          };
          this.requestKartAdd.medias.push(mediaRow);
        }
      }

      console.log(this.requestKartAdd.medias);
      console.log(this.requestKartAdd.medias.length);
      return true;
    },
    async getKTA_DESENler() {
      if (this.kTA_DESENler == null) {
        this.kriterler1 = {
          metin1: "GECOUST",
          metin2: "!GRUP01",
          queryKey: "DinamikGrupDataGetir",
        };
        var response = await this.$http.post(
          "v1/Dynamic/GetQueryReplaceData",
          this.kriterler1
        );

        if (response !== null) {
          this.kTA_DESENler = JSON.parse(response.data.data.dataJson);
        }
      }
    },
    async getKTA_DESENVRIlar() {
      if (this.kTA_DESENVRIlar == null) {
        this.kriterler1 = {
          metin1: "GECOUST",
          metin2: "!GRUP02",
          queryKey: "DinamikGrupDataGetir",
        };
        var response = await this.$http.post(
          "v1/Dynamic/GetQueryReplaceData",
          this.kriterler1
        );

        if (response !== null) {
          this.kTA_DESENVRIlar = JSON.parse(response.data.data.dataJson);
        }
      }
    },
    async getIUNITler() {
      if (this.iUNITler == null) {
        this.kriterler1 = {
          metin1: "GECOUST",
          metin2: "STUNIT",
          queryKey: "DinamikGrupDataGetir",
        };
        var response = await this.$http.post(
          "v1/Dynamic/GetQueryReplaceData",
          this.kriterler1
        );
        if (response !== null) {
          this.iUNITler = JSON.parse(response.data.data.dataJson);
        }
      }
    },
    async getKTA_TARAKNOlar() {
      if (this.kTA_TARAKNOlar == null) {
        this.kriterler1 = {
          metin1: "GECOUST",
          metin2: "!GRUP03",
          queryKey: "DinamikGrupDataGetir",
        };
        var response = await this.$http.post(
          "v1/Dynamic/GetQueryReplaceData",
          this.kriterler1
        );

        if (response !== null) {
          this.kTA_TARAKNOlar = JSON.parse(response.data.data.dataJson);
        }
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
    async ListeleClick() {
      //emitter.emit("SayfaDegis",1)

      this.$vs.loading();
      var orgu = "AND GK_1 = '" + this.stok00Krt.gk_1.trim() + "'";
      if (this.stok00Krt.ad != "") {
        orgu = orgu + " and AD like '%" + this.stok00Krt.ad.trim() + "%' ";
      }

      this.kriterler1 = {
        metin1: orgu,
        queryKey: "TexStokKartTanimlariEkstraforListele",
      };
      var response = await this.$http.post(
        "v1/Dynamic/GetQueryReplaceData",
        this.kriterler1
      );

      this.dataSource = new DataSource({
        store: new ArrayStore({
          data: JSON.parse(response.data.data.dataJson),
          key: "ID",
        }),
      });

      // this.dataSource.store( data = JSON.parse(response.data.data.dataJson));
      this.$vs.loading.close();
    },
    async popupTemizle() {
      this.requestKartAdd.kOD = "";
      this.requestKartAdd.aD = "";
      this.requestKartAdd.kTA_DESENKOD = "";
      this.requestKartAdd.kTA_DESENVRIKOD = "";
      this.requestKartAdd.tEXT_TECH_1 = "";
      this.requestKartAdd.iUNITKOD = "";
      this.requestKartAdd.b_EN = 0;
      this.requestKartAdd.b_B_TECH_2 = 0;
      this.requestKartAdd.kTA_TARAKNOKOD = "";
      this.requestKartAdd.b_B_TECH_3 = 0;
      this.requestKartAdd.b_B_TECH_4 = 0;
      this.requestKartAdd.b_B_TECH_1 = 0;
      this.requestKartAdd.kTA_PILEORANI = "";
      this.requestKartAdd.tEXT_TECH_2KOD = "";
      this.requestKartAdd.rEFTEXT01 = "";
      var files = this.$refs.upload.filesx;

      //tek tek dönüyoruz içini silmek için
      var index = 0;
      files.forEach((element) => {
        this.$refs.upload.removeFile(index);
        index++;
      });
      this.$refs.upload.srcs = [];
    },
    async yardimciMalzemeMedyaYukle(satirId) {
      var medyalar = await this.medyaGetir(satirId);
      this.requestKartAdd.medias = [];
      console.log(medyalar);
      this.$refs.upload.srcs = [];
      this.$refs.upload.filesx = [];
      this.$refs.upload.yukluMedyalar = [];
      this.$refs.upload.itemRemove = [];

      for (const medya of medyalar) {
        var medyaSatir = {
          url: medya.FULLFILENAME1,
          type: medya.FULLFILENAME1.split(".").pop(),
        };

        if (
          medyaSatir.type == "jpg" ||
          medyaSatir.type == "png" ||
          medyaSatir.type == "jpeg"
        ) {
          medyaSatir.type = "image";
        }

        this.requestKartAdd.medias.push(medyaSatir);
        this.$refs.upload.srcs.push({
          error: false,
          orientation: "h",
          percent: null,
          remove: null,
          src: medyaSatir.url,
          type: medyaSatir.type,
        });
      }
    },
    async addKart() {
      if (
        this.requestKartAdd.kTA_DESENKOD == "" ||
        this.requestKartAdd.kTA_DESENVRIKOD == "" ||
        this.requestKartAdd.iUNITKOD == "" ||
        this.requestKartAdd.b_B_TECH_1 == ""
      ) {
        this.$vs.dialog({
          color: "danger",
          title: "Hata",
          text: "Zorunlu Alanları Doldurmanız Gerekmektedir",
          acceptText: "Kapat",
          accept: null,
        });
        return;
      }
      await this.yardimciMalzemeMedyaKaydet();
      if (this.requestKartAdd.veritipi == "create") {
        var kriterler5 = {
          metin1: this.requestKartAdd.aD.trim(),
          queryKey: "TexStokKartTanimlariAcilmismiKontrol",
        };
        var reskont5 = await this.$http.post(
          "v1/Dynamic/GetQueryReplaceData",
          kriterler5
        );
        var geldat = JSON.parse(reskont5.data.data.dataJson);
        if (geldat[0].SAYI > 0) {
          this.$vs.dialog({
            color: "danger",
            title: "Hata",
            text: "Daha önce Açılmış",
            acceptText: "Kapat",
            accept: null,
          });
          return;
        }
      }

      var t_t_2kod = "";
      if (
        this.requestKartAdd.tEXT_TECH_2KOD != null ||
        this.requestKartAdd.tEXT_TECH_2KOD != ""
      ) {
        if (this.requestKartAdd.tEXT_TECH_2KOD == null) {
          t_t_2kod = "";
          this.requestKartAdd.tEXT_TECH_2KOD = { AD: "", KOD: "" };
        } else if (this.requestKartAdd.tEXT_TECH_2KOD.KOD === undefined) {
          t_t_2kod = this.requestKartAdd.tEXT_TECH_2KOD;
        } else {
          t_t_2kod = this.requestKartAdd.tEXT_TECH_2KOD.KOD;
        }
      }

      var jsonmodel = {
        GK_1: this.stok00Krt.gk_1,
        KOD: this.requestKartAdd.kOD,
        AD: this.requestKartAdd.aD,
        KTA_DESENKOD: this.requestKartAdd.kTA_DESENKOD,
        KTA_DESENVRIKOD: this.requestKartAdd.kTA_DESENVRIKOD,
        TEXT_TECH_1: this.requestKartAdd.tEXT_TECH_1,
        IUNITKOD: this.requestKartAdd.iUNITKOD,
        B_EN: this.requestKartAdd.b_EN,
        B_B_TECH_2: this.requestKartAdd.b_B_TECH_2,
        KTA_TARAKNOKOD: this.requestKartAdd.kTA_TARAKNOKOD,
        B_B_TECH_3: this.requestKartAdd.b_B_TECH_3,
        B_B_TECH_4: this.requestKartAdd.b_B_TECH_4,
        B_B_TECH_1: this.requestKartAdd.b_B_TECH_1,
        KTA_PILEORANI: this.requestKartAdd.kTA_PILEORANI,
        TEXT_TECH_2KOD: t_t_2kod,
        REFTEXT01: this.requestKartAdd.rEFTEXT01,
        veritipi: this.requestKartAdd.veritipi,
        document: [],
      };

      this.requestKartAdd.medias.forEach((media) => {
        jsonmodel.document.push(media.url);
      });

      var grideklemodel = {
        ID: this.requestKartAdd.kOD,
        KOD: this.requestKartAdd.kOD,
        AD: this.requestKartAdd.aD,
        KTA_DESENAD:
          this.requestKartAdd.kTA_DESENKOD !== ""
            ? this.kTA_DESENler.filter(
                (s) => s.KOD.trim() == this.requestKartAdd.kTA_DESENKOD.trim()
              )[0].AD
            : "",
        KTA_DESENKOD: this.requestKartAdd.kTA_DESENKOD,
        KTA_DESENVRIAD:
          this.requestKartAdd.kTA_DESENVRIKOD !== ""
            ? this.kTA_DESENVRIlar.filter(
                (s) =>
                  s.KOD.trim() == this.requestKartAdd.kTA_DESENVRIKOD.trim()
              )[0].AD
            : "",
        KTA_DESENVRIKOD: this.requestKartAdd.kTA_DESENVRIKOD,
        TEXT_TECH_1: this.requestKartAdd.tEXT_TECH_1,
        IUNITAD:
          this.requestKartAdd.iUNITKOD !== ""
            ? this.iUNITler.filter(
                (s) => s.KOD.trim() == this.requestKartAdd.iUNITKOD.trim()
              )[0].AD
            : "",
        IUNITKOD: this.requestKartAdd.iUNITKOD,
        B_EN: this.requestKartAdd.b_EN,
        B_B_TECH_2: this.requestKartAdd.b_B_TECH_2,
        KTA_TARAKNOAD:
          this.requestKartAdd.kTA_TARAKNOKOD !== ""
            ? this.kTA_TARAKNOlar.filter(
                (s) => s.KOD.trim() == this.requestKartAdd.kTA_TARAKNOKOD.trim()
              )[0].AD
            : "",
        KTA_TARAKNOKOD: this.requestKartAdd.kTA_TARAKNOKOD,
        B_B_TECH_3: this.requestKartAdd.b_B_TECH_3,
        B_B_TECH_4: this.requestKartAdd.b_B_TECH_4,
        B_B_TECH_1: this.requestKartAdd.b_B_TECH_1,
        KTA_PILEORANI: this.requestKartAdd.kTA_PILEORANI,
        TEXT_TECH_2KOD: this.requestKartAdd.tEXT_TECH_2KOD.KOD,
        TEXT_TECH_2AD: this.requestKartAdd.tEXT_TECH_2KOD.AD,
        REFTEXT01: this.requestKartAdd.rEFTEXT01,
        data: ["asdad", "asd"],
      };
      //fotoğraf düzenleme listeleme gönderme
      var jsonconvert = JSON.stringify(jsonmodel);
      var request = {
        FunctionName: "TexStokKartOlustur",
        MacroName: "D7KSUP010",
        JsonParams: jsonconvert,
      };

      this.$vs.loading();
      var response0 = await this.$http.post("Com/MacroRunnerWithAuth", request);
      var response = JSON.parse(response0.data.data);
      this.$vs.loading.close();
      if (response == null) {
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
        this.$vs.dialog({
          color: "danger",
          title: "Hata",
          text: response.message,
          acceptText: "Kapat",
          accept: null,
        });
      } else {
        this.responseId = response.data;

        this.$vs.dialog({
          color: "success",
          title: "Başarılı",
          text: "İşlem Başarılı Bir Şekilde Gerçekleştirildi",
          acceptText: "Kapat",
          accept: null,
        });
        this.popupAdd = false;
        if (this.requestKartAdd.veritipi == "create") {
          grideklemodel.ID = response.data;
          grideklemodel.KOD = response.data;
          this.dataSource
            .store()
            .insert(grideklemodel)
            .then(() => this.dataSource.reload());
        } else {
          this.dataSource
            .store()
            .update(this.requestKartAdd.kOD, grideklemodel)
            .then(() => this.dataSource.reload());
        }

        //this.requestKartAdd = null;
      }
    },
    async medyaGetir(arg) {
      const args = {
        metin1: arg,
        queryKey: "StokKartiDokumanGetir",
      };
      var veri = await this.$http.post("v1/Dynamic/GetQueryReplaceData", args);
      return JSON.parse(veri.data.data.dataJson);
    },
    async initTable() {
      this.urlRequest = `https://dev-api.d7ksuper.com/api/Upload/Single`;

      var settings = await this.$http.get(
        "v1/UserSetting/GetSettingByComponentKey?componentKey=" + this.comp.key
      );
      var columsData = settings.data.data.settingText;
      if (columsData != "") {
        this.columns = eval(columsData);
      }
    },
  },
  created() {
    this.users = JSON.parse(localStorage.getItem("UserData"));
    this.initTable();
  },
};
</script>
<style lang="scss">
@import "@/assets/scss/vuexy/pages/profile.scss";
.view-upload {
  z-index: 59000 !important;
}
</style>

<style scoped>
.options {
  padding: 20px;
  margin-top: 20px;
  background-color: rgba(191, 191, 191, 0.15);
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
