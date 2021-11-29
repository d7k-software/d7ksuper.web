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
            @click="popupTetikle(), (popupAdd = true)"
            >Yeni Kart Ekle</vs-button
          >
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

          <template #KartTemplate="{ data }">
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
                  @click="KartDuzenle(data), (popupAdd = true)"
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
                  @click="KartSil(data)"
                />
              </vs-button>
            </div>
          </template>
        </DxDataGrid>
      </div>
    </div>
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
            <!--Ürün Kodu -->
            <div class="vx-col sm:w-1/5 w-full" style="margin-left: 0px">
              <div class="w-full">
                <span>Ürün Kodu</span>
              </div>
              <vs-input
                v-model="requestKartAdd.AD"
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
                  <vs-select
                    :options="KTA_DESENler"
                    autocomplete
                    class="selectExample"
                    label=""
                    v-model="requestKartAdd.KTA_DESEN"
                    width="100%"
                  >
                    <vs-select-item
                      :key="index"
                      :value="item.KOD"
                      :text="item.AD"
                      v-for="(item, index) in KTA_DESENler"
                    />
                  </vs-select>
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
                  <vs-select
                    :options="KTA_DESENVRIlar"
                    autocomplete
                    class="selectExample"
                    label=""
                    v-model="requestKartAdd.KTA_DESENVRI"
                    width="100%"
                  >
                    <vs-select-item
                      :key="index"
                      :value="item.KOD"
                      :text="item.AD"
                      v-for="(item, index) in KTA_DESENVRIlar"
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
                          <!--Ürün Tanımı -->
            <div class="vx-col sm:w-2/5 w-full" style="margin-left: 0px">
              <div class="w-full">
                <span>Ürün Tanımı</span>
              </div>
              <vs-input
                v-model="requestKartAdd.TEXT_TECH_1"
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
                    :options="IUNITler"
                    autocomplete
                    class="selectExample"
                    label=""
                    v-model="requestKartAdd.IUNIT"
                    width="100%"
                  >
                    <vs-select-item
                      :key="index"
                      :value="item.KOD"
                      :text="item.AD"
                      v-for="(item, index) in IUNITler"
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
                    v-model="requestKartAdd.B_EN"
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
                    v-model="requestKartAdd.B_B_TECH_2"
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
                  <vs-select
                    :options="KTA_TARAKNOlar"
                    autocomplete
                    class="selectExample"
                    label=""
                    v-model="requestKartAdd.KTA_TARAKNO"
                    width="100%"
                  >
                    <vs-select-item
                      :key="index"
                      :value="item.KOD"
                      :text="item.AD"
                      v-for="(item, index) in KTA_TARAKNOlar"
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
              <!--Tarak Diş Sayısı -->
              <div class="vx-col sm:w-1/5 w-full" style="margin-left: 0px">
                <div class="w-full">
                  <span>Tarak Diş Sayısı</span>
                </div>
                <div class="w-full">
                  <vs-input
                    v-model="requestKartAdd.B_B_TECH_3"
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
                    v-model="requestKartAdd.B_B_TECH_4"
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
                    v-model="requestKartAdd.B_B_TECH_1"
                    label=""
                    class="w-full"
                    autocomplete="nope"
                  />
                </div>
              </div>
              <!--Pile Oranı -->
              <div class="vx-col sm:w-1/5 w-full" style="margin-left: 0px">
                <div class="vx-col w-full">
                  <span>Pile Oranı</span>
                </div>
                <div class="w-full">
                  <vs-input
                    v-model="requestKartAdd.KTA_PILEORANI"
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
                        v-model="requestKartAdd.TEXT_TECH_2"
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
          </div>
          <div class="vx-row options w-full" style="width: 100%; margin-top: 10px">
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
          <div class="flex flex-wrap" style="width: 170px;float: right;margin-top: 10px;margin-right: 13px;">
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

import DataSource from "devextreme/data/data_source";
import ArrayStore from "devextreme/data/array_store";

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
          caption: "Erp Stok Kodu",
          dataField: "KOD",
          dataType: "string",
          visible: true,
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
          dataField: "KTA_DESEN",
          dataType: "string",
          visible: true,
          width: "80px",
        },
        {
          visibleIndex: 4,
          caption: "Desen Varyantı",
          dataField: "KTA_DESENVRI",
          dataType: "string",
          visible: true,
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
          caption: "Adres",
          dataField: "KTA_PILEORANI",
          dataType: "string",
          visible: true,
          width: "300px",
        },
        {
          visibleIndex: 8,
          caption: "Birim",
          dataField: "IUNIT",
          dataType: "string",
          visible: true,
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
          dataField: "KTA_TARAKNO",
          dataType: "string",
          visible: true,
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
          caption: "Müşteri",
          dataField: "TEXT_TECH_2",
          dataType: "string",
          visible: true,
          width: "100px",
        },
        {
          visibleIndex: 15,
          caption: "Açıklama",
          dataField: "REFTEXT01",
          dataType: "string",
          visible: false,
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
          cellTemplate: "KartTemplate",
        },
      ],
      dataSource: new DataSource({
        store: new ArrayStore({
          data: null,
          key: "ID",
        }),
      }),
      options: [],
      dataSub: null,
      isMaster: false,
      selected: "",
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
      KTA_DESENler: null,
      KTA_DESENVRIlar: null,
      IUNITler: null,
      KTA_TARAKNOlar: null,
      ADDisable: true,
      requestKartAdd: {
        KOD: "",
        AD: "",
        KTA_DESEN: {},
        KTA_DESENVRI: {},
        TEXT_TECH_1: "",
        IUNIT: {},
        B_EN: 0,
        B_B_TECH_2: 0,
        KTA_TARAKNO: "",
        B_B_TECH_3: 0,
        B_B_TECH_4: 0,
        B_B_TECH_1: 0,
        KTA_PILEORANI: "",
        TEXT_TECH_2: {},
        REFTEXT01: "",
        veritipi: "",
      },
      popupActivo: false,
      popupAdd: false,
      kriterler1: {},
    };
  },

  methods: {
        onSearch(search, loading) {
      if (search.length >= 4) {
        loading(true);
        this.search(loading, search, this);
      }
    },
    search(loading, search, vm) {
      this.kriterler1 = {
        metin1: search,
        queryKey: "MagazakodAdSource",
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
    async KartSil(deger) {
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
    async KartDuzenle(deger) {
      this.ADDisable = true;
      this.popupTemizle();

      this.requestKartAdd.KOD = deger.data.KOD;
      this.requestKartAdd.AD = deger.data.AD;
      this.requestKartAdd.TEXT_TECH_1 = deger.data.TEXT_TECH_1;
      this.requestKartAdd.B_EN = deger.data.B_EN;
      this.requestKartAdd.B_B_TECH_2 = deger.data.B_B_TECH_2;
      this.requestKartAdd.B_B_TECH_3 = deger.data.B_B_TECH_3;
      this.requestKartAdd.B_B_TECH_4 = deger.data.B_B_TECH_4;
      this.requestKartAdd.B_B_TECH_1 = deger.data.B_B_TECH_1;
      this.requestKartAdd.KTA_PILEORANI = deger.data.KTA_PILEORANI;
      this.requestKartAdd.TEXT_TECH_2 = deger.data.TEXT_TECH_2;

      this.GetKTA_DESENler(
        deger.data.KTA_DESEN !== "" ? deger.data.KTA_DESEN : null
      );
      this.GetKTA_DESENVRIlar(
        deger.data.KTA_DESENVRI !== "" ? deger.data.KTA_DESENVRI : null
      );
      this.GetIUNITler(deger.data.IUNIT !== "" ? deger.data.IUNIT : null);
      this.GetKTA_TARAKNOlar(
        deger.data.KTA_TARAKNO !== "" ? deger.data.KTA_TARAKNO : null
      );

      this.requestKartAdd.veritipi = "update";

      return;
    },
    async popupTetikle(x) {
      this.$vs.loading();

      this.popupTemizle();
      this.requestKartAdd.KOD = "";
      this.GetKTA_DESENler(null);
      this.GetKTA_DESENVRIlar(null);
      this.GetIUNITler(null);
      this.GetKTA_TARAKNOlar(null);
      this.requestKartAdd.veritipi = "create";

      this.$vs.loading.close();
    },

    async GetKTA_DESENler(x) {
      if (this.KTA_DESENler == null) {
        this.kriterler1 = {
          queryKey: "TexCariKartTanimlariFirmaTipiGetir",
        };
        var response = await this.$http.post(
          "v1/Dynamic/GetQueryReplaceData",
          this.kriterler1
        );

        this.KTA_DESENler = JSON.parse(response.data.data.dataJson);
      }
      if (x !== null) {
        this.requestKartAdd.KTA_DESEN = this.KTA_DESENler.filter(
          (s) => s.KOD == x
        )[0].KOD.trim();
      }
    },
    async GetKTA_DESENVRIlar(x) {
      if (this.KTA_DESENVRIlar == null) {
        this.kriterler1 = {
          queryKey: "TexCariKartTanimlariNakliyeSekliGetir",
        };
        var response = await this.$http.post(
          "v1/Dynamic/GetQueryReplaceData",
          this.kriterler1
        );

        this.KTA_DESENVRIlar = JSON.parse(response.data.data.dataJson);
      }
      if (x !== null) {
        this.requestKartAdd.KTA_DESENVRI = this.KTA_DESENVRIlar.filter(
          (s) => s.KOD == x
        )[0].KOD;
      }
    },
    async GetIUNITler(x) {
      if (this.IUNITler == null) {
        this.kriterler1 = {
          queryKey: "TexCariKartTanimlariOdemeTuruGetir",
        };
        var response = await this.$http.post(
          "v1/Dynamic/GetQueryReplaceData",
          this.kriterler1
        );

        this.IUNITler = JSON.parse(response.data.data.dataJson);
      }
      if (x !== null) {
        this.requestKartAdd.IUNIT = this.IUNITler.filter(
          (s) => s.KOD == x
        )[0].KOD;
      }
    },
    async GetKTA_TARAKNOlar(x) {
      if (this.KTA_TARAKNOlar == null) {
        this.kriterler1 = {
          queryKey: "TexCariKartTanimlariParaBirimiGetir",
        };
        var response = await this.$http.post(
          "v1/Dynamic/GetQueryReplaceData",
          this.kriterler1
        );

        this.KTA_TARAKNOlar = JSON.parse(response.data.data.dataJson);
      }
      if (x !== null) {
        this.requestKartAdd.KTA_TARAKNO = this.KTA_TARAKNOlar.filter(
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
      this.requestKartAdd.KOD = "";
      this.requestKartAdd.AD = "";
      this.requestKartAdd.KTA_DESEN = {};
      this.requestKartAdd.KTA_DESENVRI = {};
      this.requestKartAdd.TEXT_TECH_1 = "";
      this.requestKartAdd.IUNIT = {};
      this.requestKartAdd.B_EN = 0;
      this.requestKartAdd.B_B_TECH_2 = 0;
      this.requestKartAdd.KTA_TARAKNO = "";
      this.requestKartAdd.B_B_TECH_3 = 0;
      this.requestKartAdd.B_B_TECH_4 = 0;
      this.requestKartAdd.B_B_TECH_1 = 0;
      this.requestKartAdd.KTA_PILEORANI = "";
      this.requestKartAdd.TEXT_TECH_2 = {};
    },
    async addKart() {
      if (
        this.requestKartAdd.KTA_DESEN == "" ||
        this.requestKartAdd.KTA_DESENVRI == "" ||
        this.requestKartAdd.IUNIT == "" ||
        this.requestKartAdd.B_B_TECH_1 == ""
      ) {
        notify("Zorunlu Alanları Doldurmanız Gerekmektedir.", "error", 1000);
        return;
      }

      var jsonmodel = {
        KOD: this.requestKartAdd.KOD,
        AD: this.requestKartAdd.AD,
        KTA_DESEN: this.requestKartAdd.KTA_DESEN,
        KTA_DESENVRI: this.requestKartAdd.KTA_DESENVRI,
        TEXT_TECH_1: this.requestKartAdd.TEXT_TECH_1,
        IUNIT: this.requestKartAdd.IUNIT,
        B_EN: this.requestKartAdd.B_EN,
        B_B_TECH_2: this.requestKartAdd.B_B_TECH_2,
        KTA_TARAKNO: this.requestKartAdd.KTA_TARAKNO,
        B_B_TECH_3: this.requestKartAdd.B_B_TECH_3,
        B_B_TECH_4: this.requestKartAdd.B_B_TECH_4,
        B_B_TECH_1: this.requestKartAdd.B_B_TECH_1,
        KTA_PILEORANI: this.requestKartAdd.KTA_PILEORANI,
        TEXT_TECH_2: this.requestKartAdd.TEXT_TECH_2,
        REFTEXT01: this.requestKartAdd.REFTEXT01,
        veritipi: this.requestKartAdd.veritipi,
      };

      var grideklemodel = {
        ID: this.requestKartAdd.KOD,
        KOD: this.requestKartAdd.KOD,
        AD: this.requestKartAdd.AD,
        KTA_DESEN: this.requestKartAdd.KTA_DESEN !== ""? this.KTA_DESENler.filter((s) => s.KOD == this.requestKartAdd.KTA_DESEN)[0].AD: "",
        KTA_DESENVRI: this.requestKartAdd.KTA_DESENVRI !== ""? this.KTA_DESENVRIlar.filter((s) => s.KOD == this.requestKartAdd.KTA_DESENVRI)[0].AD: "",
        TEXT_TECH_1: this.requestKartAdd.TEXT_TECH_1,
        IUNIT: this.requestKartAdd.IUNIT !== ""? this.IUNITler.filter((s) => s.KOD == this.requestKartAdd.IUNIT)[0].AD: "",
        B_EN: this.requestKartAdd.B_EN,
        B_B_TECH_2: this.requestKartAdd.B_B_TECH_2,
        KTA_TARAKNO: this.requestKartAdd.KTA_TARAKNO !== ""? this.KTA_TARAKNOlar.filter((s) => s.KOD == this.requestKartAdd.KTA_TARAKNO)[0].AD: "",
        B_B_TECH_3: this.requestKartAdd.B_B_TECH_3,
        B_B_TECH_4: this.requestKartAdd.B_B_TECH_4,
        B_B_TECH_1: this.requestKartAdd.B_B_TECH_1,
        KTA_PILEORANI: this.requestKartAdd.KTA_PILEORANI,
        TEXT_TECH_2: this.requestKartAdd.TEXT_TECH_2,
        REFTEXT01: this.requestKartAdd.REFTEXT01,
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
          console.log(this.requestKartAdd.KOD);
          this.dataSource
            .store()
            .update(this.requestKartAdd.KOD, grideklemodel)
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
    //this.initTable();
  },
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
</style>





