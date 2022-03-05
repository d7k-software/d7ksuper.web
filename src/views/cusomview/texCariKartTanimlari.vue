<template>
  <div id="profile-page">
    <!-- COL AREA -->
    <div class="vx-row">
      <!-- COL 2 -->
      <div class="vx-col w-full">
        <div
          class="dropdown"
          style="margin-left: 5px; float: right; margin-top: -12px !important"
        >
          <vs-button
            style="width: 220px"
            class="dropbtn"
            color="primary"
            type="filled"
            icon-pack="feather"
            icon="icon-plus"
            >Yeni Cari Kart Ekle</vs-button
          >

          <div class="dropdown-content">
            <vs-button
              style="width: 220px; background-color: #28c76f !important"
              class="dropbtn"
              color="primary"
              type="filled"
              icon-pack="feather"
              @click="popupTetikle('Müşteri'), (popupAdd = true)"
              >Müşteri Ekle</vs-button
            >
            <vs-button
              style="width: 220px; background-color: #1f9d57 !important"
              class="dropbtn"
              color="primary"
              type="filled"
              icon-pack="feather"
              @click="popupTetikle('Tedarikçi'), (popupAdd = true)"
              >Tedarikçi Ekle</vs-button
            >
          </div>
        </div>

        <vs-button
          style="margin-left: 5px; float: right; margin-top: -12px !important"
          width="100%"
          @click="ListeleClick()"
          >LİSTELE</vs-button
        >
      </div>
      <!-- COL 2 -->
      <div class="vx-row options w-full">
        <DxDataGrid
          :data-source="dataSource"
          width="100%"
          :word-wrap-enabled="false"
          :columns="columns"
          :remote-operations="false"
          column-resizing-mode="widget"
          :column-min-width="50"
          :show-borders="true"
          :show-row-lines="true"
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
          <!-- <DxColumn
              caption="İşlem"
              cell-template="cariKartTemplate"
              :width="120"
            /> -->
          <template #cariKartTemplate="{ data }">
            <div class="flex flex-wrap">
              <vs-button
                color="warning"
                style="
                  padding: 0.15rem 2rem !important;
                  padding-left: 0px !important;
                  width: 40px;
                "
              >
                <vs-avatar
                  style="height: 100%"
                  icon-pack="feather"
                  icon="icon-edit"
                  @click="cariKartDuzenle(data), (popupAdd = true)"
                />
              </vs-button>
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
                  @click="cariKartSil(data)"
                />
              </vs-button>
            </div>
          </template>
        </DxDataGrid>
      </div>
    </div>
    <!-- <grup-popup
      class="holamundo"
      title="Ülkeler"
      tabloAdi="GECOSST"
      kosul="|ISO3166"
      :veriler="ulkeler"
      :active.sync="ulkelerPopupActive"
      @veridegisimiemit="veridegisimi"
    /> -->
    <!-- <grup-popup
      class="holamundo"
      title="Şehirler"
      tabloAdi="GECOUST"
      kosul="SEHIR"
      :veriler="sehirler"
      :active.sync="sehirlerPopupActive"
      @veridegisimiemit="veridegisimi"
    /> -->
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
      title="Cari Kart Tanımları"
      :active.sync="popupAdd"
    >
      <div class="vx-row" style="margin: auto">
        <div class="vx-col" style="width: 90%; margin: auto">
          <div
            class="vx-row options w-full"
            style="width: 100%; margin-top: 10px"
          >
            <!--Firma Kodu -->
            <div class="vx-col sm:w-1/5">
              <div class="w-full">
                <span>Firma Kodu</span>
              </div>
              <vs-input
                v-model="requestKartAdd.firmaKodu"
                label=""
                :disabled="firmaKoduDisable == true"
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
            <!--Firma Adı -->
            <div class="vx-col sm:w-3/5">
              <div class="w-full">
                <span>Firma Adı</span>
              </div>
              <vs-input
                v-model="requestKartAdd.firmaAdi"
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
            <!--Firma Tipi -->
            <div class="vx-row sm:w-1/5" style="margin-left: 0px">
              <div class="vx-col sm:w-3/3 w-full">
                <span>Firma Tipi</span>
              </div>
              <div class="vx-col sm:w-3/3 w-full">
                <vs-select
                  :options="firmaTipleri"
                  autocomplete
                  class="selectExample"
                  label=""
                  :disabled="firmaTipiDisable == true"
                  v-model="requestKartAdd.firmaTipi"
                  width="100%"
                >
                  <vs-select-item
                    :key="index"
                    :value="item.KOD"
                    :text="item.AD"
                    v-for="(item, index) in firmaTipleri"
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
          </div>
          <div
            class="vx-row options w-full"
            style="width: 100%; margin-top: 10px"
          >
            <div class="vx-row sm:w-5/5 w-full" style="margin-left: 0px">
              <!--Ülke -->
              <div class="vx-col sm:w-1/5 w-full" style="margin-left: 0px">
                <div class="w-full">
                  <span>Ülke</span>
                </div>
                <div class="w-full">
                  <vx-input-group
                    class="mb-base"
                    prependClasses="border border-solid border-grey border-r-0"
                  >
                    <template slot="prepend">
                      <div class="prepend-text">
                        <a
                          href="#"
                          @click="
                            popupAc('Ülkeler', 'GECOSST', '|ISO3166', ulkeler)
                          "
                          class="flex items-center text-sm"
                        >
                          <feather-icon icon="EditIcon" svgClasses="w-5 h-5" />
                        </a>
                      </div>
                    </template>
                    <vs-select
                      :options="ulkeler"
                      :value="id"
                      autocomplete
                      class="selectExample"
                      label=""
                      v-model="requestKartAdd.ulke"
                      width="100%"
                    >
                      <vs-select-item
                        :key="index"
                        :value="item.KOD"
                        :text="item.AD"
                        v-for="(item, index) in ulkeler"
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
              <!--Adres -->
              <div class="vx-col sm:w-4/5 w-full" style="margin-left: 0px">
                <div class="w-full">
                  <span>Adres</span>
                </div>
                <div class="w-full">
                  <vs-input
                    v-model="requestKartAdd.adres"
                    label=""
                    class="w-full"
                    autocomplete="nope"
                  />
                </div>
              </div>
            </div>
            <div class="vx-row sm:w-5/5 w-full" style="margin-left: 0px">
              <div class="vx-col sm:w-1/5 w-full" style="margin-left: 0px">
                <!--Şehir -->
                <div class="vx-col w-full">
                  <span>Şehir</span>
                </div>
                <div class="vx-col w-full">
                  <!-- @contextmenu.prevent="" -->
                  <vx-input-group
                    class="mb-base"
                    prependClasses="border border-solid border-grey border-r-0"
                  >
                    <template slot="prepend">
                      <div class="prepend-text">
                        <a
                          href="#"
                          @click="
                            popupAc('Şehirler', 'GECOUST', 'SEHIR', sehirler)
                          "
                          class="flex items-center text-sm"
                        >
                          <feather-icon icon="EditIcon" svgClasses="w-5 h-5" />
                        </a>
                      </div>
                    </template>
                    <vs-select
                      :options="sehirler"
                      autocomplete
                      class="selectExample"
                      label=""
                      v-model="requestKartAdd.sehir"
                      width="100%"
                    >
                      <vs-select-item
                        :key="index"
                        :value="item.KOD"
                        :text="item.AD"
                        v-for="(item, index) in sehirler"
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
              <div class="vx-col sm:w-1/5 w-full" style="margin-left: 0px">
                <!--İlçe -->
                <div class="vx-col w-full">
                  <span>İlçe</span>
                </div>
                <div class="vx-col w-full">
                  <vs-select
                    :options="ilceler"
                    autocomplete
                    class="selectExample"
                    label=""
                    v-model="requestKartAdd.ilce"
                    width="100%"
                  >
                    <vs-select-item
                      :key="index"
                      :value="item.KOD"
                      :text="item.AD"
                      v-for="(item, index) in ilceler"
                    />
                  </vs-select>
                  <div
                    class="
                      con-text-validation
                      span-text-validation-danger
                      vs-input--text-validation-span
                    "
                  >
                    <span class="span-text-validation"> . </span>
                  </div>
                </div>
              </div>
              <div class="vx-col sm:w-1/5 w-full" style="margin-left: 0px">
                <div class="w-full">
                  <span>Telefon</span>
                </div>
                <div class="w-full">
                  <vs-input
                    v-model="requestKartAdd.telefon"
                    label=""
                    class="w-full"
                    autocomplete="nope"
                  />
                </div>
              </div>
              <div class="vx-col sm:w-1/5 w-full" style="margin-left: 0px">
                <div class="w-full">
                  <span>Cep Telefonu</span>
                </div>
                <div class="w-full">
                  <vs-input
                    v-model="requestKartAdd.ceptelefon"
                    label=""
                    class="w-full"
                    autocomplete="nope"
                  />
                </div>
              </div>
              <div class="vx-col sm:w-1/5 w-full" style="margin-left: 0px">
                <div class="w-full">
                  <span>Fax</span>
                </div>
                <div class="w-full">
                  <vs-input
                    v-model="requestKartAdd.fax"
                    label=""
                    class="w-full"
                    autocomplete="nope"
                  />
                </div>
              </div>
            </div>
            <div class="vx-row sm:w-5/5 w-full" style="margin-left: 0px">
              <div class="vx-col sm:w-2/5 w-full" style="margin-left: 0px">
                <!--Şehir -->
                <div class="vx-col w-full">
                  <span>Firma Yetkilisi</span>
                </div>
                <div class="w-full">
                  <vs-input
                    v-model="requestKartAdd.firmaYetkilisi"
                    label=""
                    class="w-full"
                    autocomplete="nope"
                  />
                </div>
              </div>
              <div class="vx-col sm:w-1/5 w-full" style="margin-left: 0px">
                <!--Nakliye Şekli -->
                <div class="vx-col w-full">
                  <span>Nakliye Şekli</span>
                </div>
                <div class="vx-col w-full">
                  <vs-select
                    :options="nakliyeSekilleri"
                    autocomplete
                    class="selectExample"
                    label=""
                    v-model="requestKartAdd.nakliyeSekli"
                    width="100%"
                  >
                    <vs-select-item
                      :key="index"
                      :value="item.KOD"
                      :text="item.AD"
                      v-for="(item, index) in nakliyeSekilleri"
                    />
                  </vs-select>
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
            </div>
          </div>
          <div
            class="vx-row options w-full"
            style="width: 100%; margin-top: 10px"
          >
            <div class="vx-row sm:w-5/5 w-full" style="margin-left: 0px">
              <div class="vx-col sm:w-1/5 w-full" style="margin-left: 0px">
                <div class="w-full">
                  <span>Muhasebe Kodu</span>
                </div>
                <div class="w-full">
                  <vs-input
                    v-model="requestKartAdd.muhasebeCode"
                    label=""
                    class="w-full"
                    autocomplete="nope"
                  />
                </div>
              </div>
              <div class="vx-col sm:w-1/5 w-full" style="margin-left: 0px">
                <!--Ödeme Türü -->
                <div class="vx-col w-full">
                  <span>Ödeme Türü</span>
                </div>
                <div class="vx-col w-full">
                  <vs-select
                    :options="odemeTurleri"
                    autocomplete
                    class="selectExample"
                    label=""
                    v-model="requestKartAdd.odemeTuru"
                    width="100%"
                  >
                    <vs-select-item
                      :key="index"
                      :value="item.KOD"
                      :text="item.AD"
                      v-for="(item, index) in odemeTurleri"
                    />
                  </vs-select>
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
              <div class="vx-col sm:w-1/5 w-full" style="margin-left: 0px">
                <!--Para Birimi -->
                <div class="vx-col w-full">
                  <span>Para Birimi</span>
                </div>
                <div class="vx-col w-full">
                  <vs-select
                    :options="paraBirimleri"
                    autocomplete
                    class="selectExample"
                    label=""
                    v-model="requestKartAdd.paraBirimi"
                    width="100%"
                  >
                    <vs-select-item
                      :key="index"
                      :value="item.KOD"
                      :text="item.AD"
                      v-for="(item, index) in paraBirimleri"
                    />
                  </vs-select>
                  <div
                    class="
                      con-text-validation
                      span-text-validation-danger
                      vs-input--text-validation-span
                    "
                  >
                    <span class="span-text-validation"> . </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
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
              @click="addCariKart()"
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
import ExcelJS from "exceljs";
import saveAs from "file-saver";
import DxButton from "devextreme-vue/button";
import DxCheckBox from "devextreme-vue/check-box";
import { VueContext } from "vue-context";
import DataSource from "devextreme/data/data_source";
import ArrayStore from "devextreme/data/array_store";
import GrupPopup from "../grupPopup.vue"; //gruplar için ekleniyor.

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}
export default {
  props: ["url", "comp"],
  components: {
    DxCheckBox,
    DxPopup,
    DxScrollView,
    DxButton,
    DxDataGrid,
    VueContext,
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
      url: "",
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
          caption: "Firma Kodu",
          dataField: "KOD",
          dataType: "string",
          visible: true,
          width: "150px",
        },
        {
          visibleIndex: 2,
          caption: "Firma Adı",
          dataField: "AD",
          dataType: "string",
          visible: true,
          width: "250px",
        },
        {
          visibleIndex: 3,
          caption: "Firma Tipi",
          dataField: "FIRMATIPI",
          dataType: "string",
          visible: true,
          width: "80px",
        },
        {
          visibleIndex: 4,
          caption: "Ülke",
          dataField: "ULKE",
          dataType: "string",
          visible: true,
          width: "100px",
        },
        {
          visibleIndex: 5,
          caption: "Şehir",
          dataField: "SEHIR",
          dataType: "string",
          visible: true,
          width: "100px",
        },
        {
          visibleIndex: 6,
          caption: "İlçe",
          dataField: "ILCE",
          dataType: "string",
          visible: true,
          width: "100px",
        },
        {
          visibleIndex: 7,
          caption: "Adres",
          dataField: "ADRES",
          dataType: "string",
          visible: true,
          width: "300px",
        },
        {
          visibleIndex: 8,
          caption: "Telefon",
          dataField: "TELEFON",
          dataType: "string",
          visible: true,
          width: "100px",
        },
        {
          visibleIndex: 9,
          caption: "Cep Telefon",
          dataField: "CEPTELEFON",
          dataType: "string",
          visible: true,
          width: "100px",
        },
        {
          visibleIndex: 10,
          caption: "Fax",
          dataField: "FAX",
          dataType: "string",
          visible: true,
          width: "100px",
        },
        {
          visibleIndex: 11,
          caption: "Firma Yetkilisi",
          dataField: "FIRMAYETKILISI",
          dataType: "string",
          visible: true,
          width: "130px",
        },
        {
          visibleIndex: 12,
          caption: "Muhasebe Kodu",
          dataField: "MUHASEBECODE",
          dataType: "string",
          visible: true,
          width: "100px",
        },
        {
          visibleIndex: 13,
          caption: "Nakliye Şekli",
          dataField: "NAKLIYESEKLI",
          dataType: "string",
          visible: true,
          width: "100px",
        },
        {
          visibleIndex: 14,
          caption: "Ödeme Türü",
          dataField: "ODEMETURU",
          dataType: "string",
          visible: true,
          width: "100px",
        },
        {
          visibleIndex: 15,
          caption: "Para Birimi",
          dataField: "PARABIRIMI",
          dataType: "string",
          visible: true,
          width: "100px",
        },
        {
          visibleIndex: 16,
          dataField: "ACTION_CARIKART",
          caption: "İşlem",
          dataType: "string",
          width: 107,
          visible: true,
          fixed: true,
          fixedPosition: "right",
          cellTemplate: "cariKartTemplate",
        },
      ],
      dataSource: new DataSource({
        store: new ArrayStore({
          data: null,
          key: "ID",
        }),
      }),
      dataSub: null,
      isMaster: false,
      selected: "",
      ulkelerPopupActive: false,
      sehirlerPopupActive: false,
      taskEndPopup: false,
      selectedEndTask: [],
      pageSizes: 10,
      openPopup: false,
      isShowType: false,
      isNavOpen: false,
      newsData: [],
      details: [],
      wasSidebarOpen: null,
      pageSizes: [50, 100, 200, 500],
      filterBuilderPopupPosition: {
        of: window,
        at: "top",
        my: "top",
        offset: { y: 10 },
      },
      firmaTipleri: null,
      ulkeler: null,
      sehirler: null,
      ilceler: null,
      nakliyeSekilleri: null,
      odemeTurleri: null,
      paraBirimleri: null,
      firmaTipiDisable: true,
      firmaKoduDisable: false,
      requestKartAdd: {
        firmaKodu: "",
        firmaAdi: "",
        firmaTipi: {},
        ulke: {},
        sehir: {},
        ilce: {},
        adres: "",
        telefon: "",
        ceptelefon: "",
        fax: "",
        firmaYetkilisi: "",
        nakliyeSekli: {},
        muhasebeCode: "",
        odemeTuru: {},
        paraBirimi: {},
        veritipi: "",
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
      //grup popupdan sana gelen cevap
      if (basariDurumu == true) {
        if (kosulu == "|ISO3166") {
          this.ulkeler = verileri;
        } else if (kosulu == "SEHIR") {
          this.sehirler = verileri;
        }
      } else {
      }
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

    async cariKartSil(deger) {
      this.kriterler1 = {
        metin1: deger.data.KOD.trim(),
        queryKey: "TexCariKartTanimlariKartKontrol",
      };
      var reskont1 = await this.$http.post(
        "v1/Dynamic/GetQueryReplaceData",
        this.kriterler1
      );
      var geldat = JSON.parse(reskont1.data.data.dataJson);
      if (geldat[0].HATA1 !== "" || geldat[0].HATA2 !== "") {
        notify(geldat[0].HATA1 + "\n" + geldat[0].HATA2, "error", 3000);
        return;
      }

      var request = {
        FunctionName: "TexCariKartSil",
        MacroName: "D7KSUP010",
        JsonParams: deger.data.KOD,
      };
      this.$vs.loading();
      var response0 = await this.$http.post("Com/MacroRunnerWithAuth", request);
      var response = JSON.parse(response0.data.data);
      this.$vs.loading.close();
      if (response.result == false) {
        notify(response.message, "error", 3000);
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
    async cariKartDuzenle(deger) {
      this.firmaKoduDisable = true;
      this.popupTemizle();

      this.requestKartAdd.firmaKodu = deger.data.KOD;
      this.requestKartAdd.firmaAdi = deger.data.AD;
      this.requestKartAdd.firmaTipi = deger.data.FIRMATIPIKOD;
      this.requestKartAdd.adres = deger.data.ADRES;
      this.requestKartAdd.telefon = deger.data.TELEFON;
      this.requestKartAdd.ceptelefon = deger.data.CEPTELEFON;
      this.requestKartAdd.fax = deger.data.FAX;
      this.requestKartAdd.firmaYetkilisi = deger.data.FIRMAYETKILISI;
      this.requestKartAdd.muhasebeCode = deger.data.MUHASEBECODE;

      this.getUlkeler(deger.data.ULKEKOD !== "" ? deger.data.ULKEKOD : null);
      this.getSehirler(deger.data.SEHIRKOD !== "" ? deger.data.SEHIRKOD : null);
      this.getIlceler(deger.data.ILCEKOD !== "" ? deger.data.ILCEKOD : null);
      this.getNakliyeSekilleri(
        deger.data.NAKLIYESEKLIKOD !== "" ? deger.data.NAKLIYESEKLIKOD : null
      );
      this.getOdemeTurleri(
        deger.data.ODEMETURUKOD !== "" ? deger.data.ODEMETURUKOD : null
      );
      this.getParaBirimleri(
        deger.data.PARABIRIMIKOD !== "" ? deger.data.PARABIRIMIKOD : null
      );

      this.requestKartAdd.veritipi = "update";

      return;
    },
    async popupTetikle(x) {
      this.$vs.loading();
      var yeniKod = await this.getOneriMusteriCartNo(x);

      if (yeniKod.result == false) {
        this.$vs.dialog({
          type: "confirm",
          color: "danger",
          title: "Hata Mesajı",
          text: yeniKod.message,
          accept: "",
          cancelText: "Çıkış",
        });
      } else {
        this.popupTemizle();
        this.requestKartAdd.firmaTipi = x;
        this.requestKartAdd.firmaKodu = yeniKod.data;
        this.getFirmaTipi(null);
        this.getUlkeler(null);
        this.getSehirler(null);
        this.getIlceler(null);
        this.getNakliyeSekilleri(null);
        this.getOdemeTurleri(null);
        this.getParaBirimleri(null);
        this.requestKartAdd.veritipi = "create";
      }
      this.$vs.loading.close();
    },
    async getOneriMusteriCartNo(x) {
      var request = {
        FunctionName: "TexCariKartTanimlariOneriSonKart",
        MacroName: "D7KSUP010",
        JsonParams: x,
      };
      var response = await this.$http.post("Com/MacroRunnerWithAuth", request);
      var gelendata = JSON.parse(response.data.data);
      return gelendata;
    },
    async getFirmaTipi(x) {
      if (this.firmaTipleri == null) {
        this.kriterler1 = {
          queryKey: "TexCariKartTanimlariFirmaTipiGetir",
        };
        var response = await this.$http.post(
          "v1/Dynamic/GetQueryReplaceData",
          this.kriterler1
        );

        this.firmaTipleri = JSON.parse(response.data.data.dataJson);
      }
      if (x !== null) {
        this.requestKartAdd.firmaTipi = this.firmaTipleri
          .filter((s) => s.KOD == x)[0]
          .KOD.trim();
      }
    },
    async getNakliyeSekilleri(x) {
      if (this.nakliyeSekli == null) {
        this.kriterler1 = {
          queryKey: "TexCariKartTanimlariNakliyeSekliGetir",
        };
        var response = await this.$http.post(
          "v1/Dynamic/GetQueryReplaceData",
          this.kriterler1
        );

        this.nakliyeSekilleri = JSON.parse(response.data.data.dataJson);
      }
      if (x !== null) {
        this.requestKartAdd.nakliyeSekli = this.nakliyeSekilleri.filter(
          (s) => s.KOD == x
        )[0].KOD;
      }
    },
    async getOdemeTurleri(x) {
      if (this.odemeTuru == null) {
        this.kriterler1 = {
          queryKey: "TexCariKartTanimlariOdemeTuruGetir",
        };
        var response = await this.$http.post(
          "v1/Dynamic/GetQueryReplaceData",
          this.kriterler1
        );

        this.odemeTurleri = JSON.parse(response.data.data.dataJson);
      }
      if (x !== null) {
        this.requestKartAdd.odemeTuru = this.odemeTurleri.filter(
          (s) => s.KOD == x
        )[0].KOD;
      }
    },
    async getParaBirimleri(x) {
      if (this.paraBirimi == null) {
        this.kriterler1 = {
          queryKey: "TexCariKartTanimlariParaBirimiGetir",
        };
        var response = await this.$http.post(
          "v1/Dynamic/GetQueryReplaceData",
          this.kriterler1
        );

        this.paraBirimleri = JSON.parse(response.data.data.dataJson);
      }
      if (x !== null) {
        this.requestKartAdd.paraBirimi = this.paraBirimleri.filter(
          (s) => s.KOD == x
        )[0].KOD;
      }
    },
    async getUlkeler(x) {
      if (this.ulkeler == null) {
        this.kriterler1 = {
          queryKey: "TexCariKartTanimlariUlkelerGetir",
        };
        var response = await this.$http.post(
          "v1/Dynamic/GetQueryReplaceData",
          this.kriterler1
        );

        this.ulkeler = JSON.parse(response.data.data.dataJson);
      }
      if (x !== null) {
        this.requestKartAdd.ulke = this.ulkeler.filter(
          (s) => s.KOD == x
        )[0].KOD;
      }
    },
    async getSehirler(x) {
      if (this.sehirler == null) {
        this.kriterler1 = {
          queryKey: "TexCariKartTanimlariSehirlerGetir",
        };
        var response = await this.$http.post(
          "v1/Dynamic/GetQueryReplaceData",
          this.kriterler1
        );

        this.sehirler = JSON.parse(response.data.data.dataJson);
      }
      if (x !== null) {
        this.requestKartAdd.sehir = this.sehirler.filter(
          (s) => s.KOD == x
        )[0].KOD;
      }
    },
    async getIlceler(x) {
      if (this.ilceler == null) {
        this.kriterler1 = {
          queryKey: "TexCariKartTanimlariIlcelerGetir",
        };
        var response = await this.$http.post(
          "v1/Dynamic/GetQueryReplaceData",
          this.kriterler1
        );
        this.ilceler = JSON.parse(response.data.data.dataJson);
      }
      if (x !== null) {
        this.requestKartAdd.ilce = this.ilceler.filter(
          (s) => s.KOD == x
        )[0].KOD;
      }
    },
    async saveLayout(state) {
      console.log("States", state);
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
      this.$vs.loading();

      this.kriterler1 = {
        queryKey: "TexCariKartTanimlariListele",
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
      this.requestKartAdd.firmaKodu = "";
      this.requestKartAdd.firmaAdi = "";
      this.requestKartAdd.firmaTipi = "";
      this.requestKartAdd.ulke = "";
      this.requestKartAdd.sehir = "";
      this.requestKartAdd.ilce = "";
      this.requestKartAdd.adres = "";
      this.requestKartAdd.telefon = "";
      this.requestKartAdd.ceptelefon = "";
      this.requestKartAdd.fax = "";
      this.requestKartAdd.firmaYetkilisi = "";
      this.requestKartAdd.nakliyeSekli = "";
      this.requestKartAdd.muhasebeCode = "";
      this.requestKartAdd.odemeTuru = "";
      this.requestKartAdd.paraBirimi = "";
    },
    async addCariKart() {
      if (
        this.requestKartAdd.firmaKodu == "" ||
        this.requestKartAdd.firmaAdi == "" ||
        this.requestKartAdd.firmaTipi == ""
      ) {
        notify("Zorunlu Alanları Doldurmanız Gerekmektedir.", "error", 1000);
        return;
      }

      this.firmaKoduDisable = false;
      var jsonmodel = {
        firmaKodu: this.requestKartAdd.firmaKodu,
        firmaAdi: this.requestKartAdd.firmaAdi,
        firmaTipi: this.requestKartAdd.firmaTipi,
        ulke: this.requestKartAdd.ulke,
        sehir: this.requestKartAdd.sehir,
        ilce: this.requestKartAdd.ilce,
        adres: this.requestKartAdd.adres,
        telefon: this.requestKartAdd.telefon,
        ceptelefon: this.requestKartAdd.ceptelefon,
        fax: this.requestKartAdd.fax,
        firmaYetkilisi: this.requestKartAdd.firmaYetkilisi,
        nakliyeSekli: this.requestKartAdd.nakliyeSekli,
        muhasebeCode: this.requestKartAdd.muhasebeCode,
        odemeTuru: this.requestKartAdd.odemeTuru,
        paraBirimi: this.requestKartAdd.paraBirimi,
        veritipi: this.requestKartAdd.veritipi,
      };

      var grideklemodel = {
        ID: this.requestKartAdd.firmaKodu,
        KOD: this.requestKartAdd.firmaKodu,
        AD: this.requestKartAdd.firmaAdi,
        FIRMATIPI: this.requestKartAdd.firmaTipi,
        FIRMATIPIKOD: this.requestKartAdd.firmaTipi,
        ULKE:
          this.requestKartAdd.ulke !== ""
            ? this.ulkeler.filter((s) => s.KOD == this.requestKartAdd.ulke)[0]
                .AD
            : "",
        ULKEKOD: this.requestKartAdd.ulke,
        SEHIR:
          this.requestKartAdd.sehir !== ""
            ? this.sehirler.filter((s) => s.KOD == this.requestKartAdd.sehir)[0]
                .AD
            : "",
        SEHIRKOD: this.requestKartAdd.sehir,
        ILCE:
          this.requestKartAdd.ilce !== ""
            ? this.ilceler.filter((s) => s.KOD == this.requestKartAdd.ilce)[0]
                .AD
            : "",
        ILCEKOD: this.requestKartAdd.ilce,
        ADRES: this.requestKartAdd.adres,
        TELEFON: this.requestKartAdd.telefon,
        CEPTELEFON: this.requestKartAdd.ceptelefon,
        FAX: this.requestKartAdd.fax,
        FIRMAYETKILISI: this.requestKartAdd.firmaYetkilisi,
        NAKLIYESEKLI:
          this.requestKartAdd.nakliyeSekli !== ""
            ? this.nakliyeSekilleri.filter(
                (s) => s.KOD == this.requestKartAdd.nakliyeSekli
              )[0].AD
            : "",
        NAKLIYESEKLIKOD: this.requestKartAdd.nakliyeSekli,
        MUHASEBECODE: this.requestKartAdd.muhasebeCode,
        ODEMETURU:
          this.requestKartAdd.odemeTuru !== ""
            ? this.odemeTurleri.filter(
                (s) => s.KOD == this.requestKartAdd.odemeTuru
              )[0].AD
            : "",
        ODEMETURUKOD: this.requestKartAdd.odemeTuru,
        PARABIRIMI:
          this.requestKartAdd.paraBirimi !== ""
            ? this.paraBirimleri.filter(
                (s) => s.KOD == this.requestKartAdd.paraBirimi
              )[0].AD
            : "",
        PARABIRIMIKOD: this.requestKartAdd.paraBirimi,
      };

      var jsonconvert = JSON.stringify(jsonmodel);
      var request = {
        FunctionName: "TexCariKartOlustur",
        MacroName: "D7KSUP010",
        JsonParams: jsonconvert,
      };

      this.$vs.loading();
      var response0 = await this.$http.post("Com/MacroRunnerWithAuth", request);
      var response = JSON.parse(response0.data.data);
      this.$vs.loading.close();
      if (response.result == false) {
        notify(response.message, "error", 3000);
      } else {
        notify("İşlem Başarılı Bir Şekilde Gerçekleştirildi", "success", 1000);
        this.popupAdd = false;
        console.log(this.requestKartAdd.veritipi);
        if (this.requestKartAdd.veritipi == "create") {
          this.dataSource
            .store()
            .insert(grideklemodel)
            .then(() => this.dataSource.reload());
        } else {
          console.log("guncelmeme0");
          console.log(this.requestKartAdd.firmaKodu);
          this.dataSource
            .store()
            .update(this.requestKartAdd.firmaKodu, grideklemodel)
            .then(() => this.dataSource.reload());
          console.log("guncelmeme1");
        }

        //this.requestKartAdd = null;
      }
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
  },
  created() {
    this.initTable();
  },
  // mounted() {
  //   this.wasSidebarOpen = this.$store.state.reduceButton;
  //   this.$store.commit("TOGGLE_REDUCE_BUTTON", true);
  // },
  // beforeDestroy() {
  //   if (!this.wasSidebarOpen) this.$store.commit("TOGGLE_REDUCE_BUTTON", false);
  // },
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





