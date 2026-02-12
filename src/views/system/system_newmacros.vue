<template>
  <div>
    <vs-button
      style="margin-left: 5px; float: right"
      color="success"
      type="filled"
      icon-pack="feather"
      icon="icon-plus"
      @click="yeniMakroEkle"
      >Yeni Makro Ekle</vs-button
    >
    <vx-card style="margin-top: -7px; float: right">
      <div class="vx-row w-full">
        <div class="vx-col lg:w-1/12">
          <vs-input
            label="Adı ile Arama"
            placeholder="Adı ile Arama"
            v-model="searchQueryModel.selectQueryName"
            icon-no-border
            class="w-full"
          />
        </div>
        <div class="vx-col lg:w-2/12">
          <vs-input
            label="Key ile Arama"
            placeholder="Key ile Arama"
            v-model="searchQueryModel.selectQueryNameKey"
            icon-no-border
            class="w-full"
          />
        </div>

        <div class="vx-col lg:w-1/12">
          <vs-select
            autocomplete
            class="selectExample w-full"
            label="ERP Tipi"
            v-model="searchQueryModel.selectQueryErpType"
          >
            <vs-select-item :value="0" text="DİNAMO ERP" />
            <vs-select-item :value="1" text="FREEDOM ERP" />
            <vs-select-item :value="2" text="AKINSOFT" />
            <vs-select-item :value="3" text="LOGO ERP" />
            <vs-select-item :value="4" text="D7KSUPER" />
            <vs-select-item :value="5" text="Dia ERP" />
            <vs-select-item :value="6" text="Micro ERP" />
            <vs-select-item :value="7" text="D7K LOCAL" />
            <vs-select-item :value="8" text="LogoTiger" />
          </vs-select>
        </div>
        <div class="vx-col lg:w-1/12">
          <vs-select
            autocomplete
            class="selectExample w-full"
            label="Run Tipi"
            v-model="searchQueryModel.runType"
          >
            <vs-select-item :value="0" text="MACRO" />
            <vs-select-item :value="1" text="MEDIATORCODE" />
            <vs-select-item :value="2" text="UCCODE" />
            <vs-select-item :value="3" text="BATMACRO" />
            <vs-select-item :value="4" text="OFFMACRO" />
            <vs-select-item :value="5" text="MACRODINLEME" />
            <vs-select-item :value="6" text="MEDIATORMETHOD" />
          </vs-select>
        </div>

        <div class="vx-col lg:w-2/12">
          <vs-select
            autocomplete
            class="selectExample w-full"
            label="Bağlı Komponent"
            v-model="searchQueryModel.selectQueryComponent"
          >
            <vs-select-item
              :value="compo.id"
              :text="compo.caption + ' - ' + compo.componentKey"
              v-for="compo in components"
              :key="compo.id"
            />
          </vs-select>
        </div>
        <div class="vx-col lg:w-2/12">
          <vs-input
            label="Makro İçinde Arama"
            placeholder="Makro İçinde Arama"
            v-model="searchQueryModel.selectQueryInSearch"
            icon-no-border
            class="w-full"
          />
        </div>
        <div class="vx-col lg:w-1/12">
          <vs-button
            color="warning"
            icon="icon-print"
            icon-pack="feather"
            style="margin-top: 15px; width: 100%; padding: 11px"
            @click="kriterTemizle"
            >Kriter Temizle</vs-button
          >
        </div>
        <div class="vx-col lg:w-1/12">
          <vs-button
            color="primary"
            icon="icon-print"
            icon-pack="feather"
            style="margin-top: 15px; width: 100%"
            @click="listeleAra"
            >Ara Listele</vs-button
          >
        </div>
        <div class="vx-col lg:w-1/12">
          <vs-button
            color="danger"
            icon="icon-print"
            icon-pack="feather"
            style="margin-top: 15px; width: 100%; padding: 11px"
            @click="listeleFull"
            >Tümünü Listele</vs-button
          >
        </div>
      </div>
      <div class="vx-row w-full" style="margin-top: 2%">
        <div class="vx-col w-full">
          <DxDataGrid
            :data-source="tempQuerys"
            :remote-operations="false"
            :allow-column-resizing="true"
            :allow-column-reordering="true"
            column-resizing-mode="widget"
            :row-alternation-enabled="true"
            :column-min-width="50"
            :show-borders="true"
            height="67vh"
          >
            <DxFilterRow :visible="true" />
            <DxFilterPanel :visible="true" />
            <DxFilterBuilderPopup :position="filterBuilderPopupPosition" />
            <DxHeaderFilter :visible="true" />
            <DxColumn data-field="id" caption="Id" align="center" :width="50" />

            <DxColumn data-field="caption" caption="Makro Adı" :width="300" />
            <DxColumn
              data-field="macroKey"
              caption="Makro Anahtarı"
              :width="300"
            />
            <DxColumn data-field="componentText" caption="Bağlı Modül" />

            <DxColumn
              data-field="customer.caption"
              cell-template="caption"
              caption="Müşteri"
            />
            <template #caption="{ data }">
              <div>
                <span v-if="data.data.customer == null">Genel</span>
                <span v-if="data.data.customer != null">
                  {{ data.data.customer.caption }}
                </span>
              </div>
            </template>

            <template #userEmail="{ data }">
              <div>
                <span v-if="data.data.user == null"></span>
                <span v-if="data.data.user != null">
                  {{ data.data.user.email }}
                </span>
              </div>
            </template>
            <DxColumn
              :width="120"
              data-field="erpType"
              caption="Erp Tipi"
              cell-template="type"
            />
            <template #type="{ data }">
              <div>
                <span v-if="data.data.erpType == 0">Dinamo ERP</span>
                <span v-if="data.data.erpType == 1">Freedom ERP</span>
                <span v-if="data.data.erpType == 2">AKINSOFT</span>
                <span v-if="data.data.erpType == 3">LOGO ERP</span>
                <span v-if="data.data.erpType == 4">D7KSUPER</span>
                <span v-if="data.data.erpType == 5">Dia ERP</span>
                <span v-if="data.data.erpType == 6">Mikro ERP</span>
                <span v-if="data.data.erpType == 7">D7kLokal</span>
                <span v-if="data.data.erpType == 8">LogoTiger</span>
              </div>
            </template>

            <DxColumn
              :width="140"
              data-field="runType"
              caption="Run Tipi"
              cell-template="typeRun"
            />
            <template #typeRun="{ data }">
              <div>
                <span v-if="data.data.runType == 0">Macro</span>
                <span v-if="data.data.runType == 1">Mediator Code</span>
                <span v-if="data.data.runType == 2">Uc Code</span>
                <span v-if="data.data.runType == 3">Bat Macro</span>
                <span v-if="data.data.runType == 4">Off Macro</span>
                <span v-if="data.data.runType == 5">Macro Dinleme</span>
              </div>
            </template>

            <DxColumn data-field="macroText" caption="Makro" />
            <DxColumn data-field="reftexT01" caption="Açıklama" />

            <DxColumn
              caption="İşlem"
              :fixed="true"
              fixedPosition="right"
              cell-template="settingTemplate"
              :width="200"
            />
            <DxColumnFixing :enabled="true" />

            <template #settingTemplate="{ data }">
              <div class="flex flex-wrap">
                <vx-tooltip text="Düzenle">
                  <vs-button
                    style="margin-left: 5px"
                    radius
                    color="primary"
                    type="filled"
                    icon-pack="feather"
                    icon="icon-edit"
                    @click="queryEdit(data.data)"
                  ></vs-button>
                </vx-tooltip>
                <vx-tooltip text="Makro Kopyala">
                  <vs-button
                    style="margin-left: 5px"
                    radius
                    color="warning"
                    type="filled"
                    icon-pack="feather"
                    icon="icon-copy"
                    @click="kopyala(data.data)"
                  ></vs-button>
                </vx-tooltip>

                <vx-tooltip text="Makro Sil">
                  <vs-button
                    style="margin-left: 5px"
                    radius
                    color="danger"
                    type="filled"
                    icon-pack="feather"
                    icon="icon-trash"
                    @click="
                      () => {
                        popupDeleteQueries = true;
                        selectedQuery = data.data;
                      }
                    "
                  ></vs-button>
                </vx-tooltip>
              </div>
            </template>

            <DxGroupPanel :visible="true" />
            <DxSearchPanel :visible="true" :highlight-case-sensitive="true" />
            <DxGrouping :auto-expand-all="true" />
            <DxPager
              :allowed-page-sizes="pageSizes"
              :show-page-size-selector="true"
            />
            <DxPaging :page-size="50" />
          </DxDataGrid>
        </div>
      </div>

      <vs-popup
        fullscreen
        class="holamundo"
        title="Yeni Makro Ekle"
        :active.sync="addQueryPopup"
      >
        <div class="vx-row w-full" style="margin-top: -10px">
          <div class="vx-col lg:w-4/12">
            <vs-input
              label="Başlık"
              placeholder="Başlık"
              v-model="requestQueryAdd.caption"
              name="email"
              icon-no-border
              class="w-full"
              icon="icon icon-user"
              icon-pack="feather"
            />
          </div>
          <div class="vx-col lg:w-4/12">
            <vs-input
              label="Key"
              placeholder="Key"
              v-model="requestQueryAdd.macroKey"
              name="email"
              icon-no-border
              class="w-full"
              icon="icon icon-user"
              icon-pack="feather"
            />
          </div>
          <div
            style="position: fixed; bottom: 30px; right: 50px; z-index: 9999"
          >
            <vs-button
              style="width: 100%; margin-top: 20px"
              color="success"
              @click="addQuery()"
              >Ekle</vs-button
            >
          </div>
        </div>
        <div class="vx-row" margin-top="2%">
          <div class="vx-col w-full">
            <AceEditor
              style="margin-left: 17px; margin-top: 20px; font-size: 15px"
              v-model="requestQueryAdd.macroText"
              height="650px"
              width="97%"
              lang="sql"
              :theme="themeSelect"
              :options="{
                tabSize: 4,
                showPrintMargin: false,
              }"
            />
          </div>
        </div>
        <div class="vx-row" style="margin-top: 10px">
          <div class="vx-col w-full lg:w-4/12">
            <vs-select
              autocomplete
              class="selectExample w-full"
              label="Bağlı Komponent"
              v-model="requestQueryAdd.componentId"
            >
              <vs-select-item
                :value="compo.id"
                :text="compo.caption + ' - ' + compo.componentKey"
                v-for="compo in components"
                :key="compo.id"
              />
            </vs-select>
          </div>
          <div class="vx-col w-full lg:w-4/12">
            <vs-select
              autocomplete
              class="selectExample w-full"
              label="ERP Tipi"
              v-model="requestQueryAdd.erpType"
            >
              <vs-select-item :value="0" text="DİNAMO ERP" />
              <vs-select-item :value="1" text="FREEDOM ERP" />
              <vs-select-item :value="2" text="AKINSOFT" />
              <vs-select-item :value="3" text="LOGO ERP" />
              <vs-select-item :value="4" text="D7KSUPER" />
              <vs-select-item :value="5" text="DİA ERP" />
              <vs-select-item :value="6" text="Micro ERP" />
              <vs-select-item :value="7" text="D7kLokal" />
              <vs-select-item :value="8" text="LogoTiger" />
            </vs-select>
          </div>
          <div class="vx-col w-full lg:w-4/12">
            <vs-select
              autocomplete
              class="selectExample w-full"
              label="Run Tipi"
              v-model="requestQueryAdd.runType"
            >
              <vs-select-item :value="0" text="MACRO" />
              <vs-select-item :value="1" text="MEDIATORCODE" />
              <vs-select-item :value="2" text="UCCODE" />
              <vs-select-item :value="3" text="BATMACRO" />
              <vs-select-item :value="4" text="OFFMACRO" />
              <vs-select-item :value="5" text="MACRODINLEME" />
              <vs-select-item :value="6" text="MEDIATORMETHOD" />
            </vs-select>
          </div>
        </div>
        <!-- Makro satırı -->
        <div class="vx-row" style="margin-top: 10px">
          <div class="vx-col w-full lg:w-6/12">
            <vs-select
              autocomplete
              class="selectExample w-full"
              label="Makro Erişim Tipi"
              v-model="requestQueryAdd.macroAccessType"
            >
              <vs-select-item :value="0" text="GENEL" />
              <vs-select-item :value="1" text="MÜŞTERİ" />
            </vs-select>
          </div>
          <div class="vx-col w-full lg:w-6/12">
            <vs-select
              autocomplete
              class="selectExample w-full"
              label="Müşteri"
              v-model="requestQueryAdd.customerId"
              v-if="requestQueryAdd.macroAccessType == 1"
            >
              <vs-select-item
                :value="customer.id"
                :text="customer.caption"
                v-for="(customer, index) in customers"
                :key="index"
              />
            </vs-select>
          </div>
        </div>

        <div class="vx-row" style="margin-top: 20px">
          <div class="vx-col w-full lg:w-6/12">
            <vs-textarea
              v-model="requestQueryAdd.reftexT01"
              label="Açıklama Alanı"
              height="60px"
            />
          </div>
          <div class="vx-col w-full lg:w-6/12">
            <vs-textarea
              v-model="requestQueryAdd.reftexT02"
              label="Yedek Alanı"
              height="60px"
            />
          </div>
        </div>
      </vs-popup>
      <vs-popup
        fullscreen
        class="holamundo"
        title="Makro Düzenle"
        :active.sync="detailsQueryPopup"
      >
        <div class="vx-row w-full" style="margin-top: -10px">
          <div class="vx-col lg:w-4/12">
            <vs-input
              label="Başlık"
              placeholder="Başlık"
              v-model="selectedQuery.caption"
              name="email"
              icon-no-border
              class="w-full"
              icon="icon icon-user"
              icon-pack="feather"
            />
          </div>
          <div class="vx-col lg:w-4/12">
            <vs-input
              label="Key"
              placeholder="Key"
              v-model="selectedQuery.macroKey"
              name="email"
              icon-no-border
              class="w-full"
              icon="icon icon-user"
              icon-pack="feather"
            />
          </div>
          <div
            style="position: fixed; bottom: 30px; right: 50px; z-index: 9999"
          >
            <vs-button
              style="width: 100%; margin-top: 20px"
              color="success"
              @click="updateQuery()"
              >Güncelle</vs-button
            >
          </div>
        </div>
        <div class="vx-row" margin-top="2%">
          <div class="vx-col w-full">
            <AceEditor
              style="margin-left: 17px; margin-top: 20px; font-size: 15px"
              v-model="selectedQuery.macroText"
              height="650px"
              width="97%"
              lang="vbscript"
              :theme="themeSelect"
              :options="{
                tabSize: 4,
                showPrintMargin: false,
                useWorker: true,
              }"
            />
          </div>
        </div>
        <div class="vx-row" style="margin-top: 10px">
          <div class="vx-col w-full lg:w-4/12">
            <vs-select
              autocomplete
              class="selectExample w-full"
              label="Bağlı Komponent"
              v-model="selectedQuery.componentId"
            >
              <vs-select-item
                :value="compo.id"
                :text="compo.caption + ' - ' + compo.componentKey"
                v-for="compo in components"
                :key="compo.id"
              />
            </vs-select>
          </div>
          <div class="vx-col w-full lg:w-4/12">
            <vs-select
              autocomplete
              class="selectExample w-full"
              label="ERP Tipi"
              v-model="selectedQuery.erpType"
            >
              <vs-select-item :value="0" text="DİNAMO ERP" />
              <vs-select-item :value="1" text="FREEDOM ERP" />
              <vs-select-item :value="2" text="AKINSOFT" />
              <vs-select-item :value="3" text="LOGO ERP" />
              <vs-select-item :value="4" text="D7KSUPER" />
              <vs-select-item :value="5" text="Dia ERP" />
              <vs-select-item :value="6" text="Micro ERP" />
              <vs-select-item :value="7" text="D7kLokal" />
              <vs-select-item :value="8" text="LogoTiger" />
            </vs-select>
          </div>
          <div class="vx-col w-full lg:w-4/12">
            <vs-select
              autocomplete
              class="selectExample w-full"
              label="Run Tipi"
              v-model="selectedQuery.runType"
            >
              <vs-select-item :value="0" text="MACRO" />
              <vs-select-item :value="1" text="MEDIATORCODE" />
              <vs-select-item :value="2" text="UCCODE" />
              <vs-select-item :value="3" text="BATMACRO" />
              <vs-select-item :value="4" text="OFFMACRO" />
              <vs-select-item :value="5" text="MACRODINLEME" />
              <vs-select-item :value="6" text="MEDIATORMETHOD" />
            </vs-select>
          </div>
        </div>
        <!-- Makro satırı -->
        <div class="vx-row" style="margin-top: 10px">
          <div class="vx-col w-full lg:w-6/12">
            <vs-select
              autocomplete
              class="selectExample w-full"
              label="Makro Erişim Tipi"
              v-model="selectedQuery.macroAccessType"
            >
              <vs-select-item :value="0" text="GENEL" />
              <vs-select-item :value="1" text="MÜŞTERİ" />
            </vs-select>
          </div>
          <div class="vx-col w-full lg:w-6/12">
            <vs-select
              autocomplete
              class="selectExample w-full"
              label="Müşteri"
              v-model="selectedQuery.customerId"
              v-if="selectedQuery.macroAccessType == 1"
            >
              <vs-select-item
                :value="customer.id"
                :text="customer.caption"
                v-for="(customer, index) in customers"
                :key="index"
              />
            </vs-select>
          </div>
        </div>

        <div class="vx-row" style="margin-top: 20px">
          <div class="vx-col w-full lg:w-6/12">
            <vs-textarea
              v-model="selectedQuery.reftexT01"
              label="Açıklama Alanı"
              height="60px"
            />
          </div>
          <div class="vx-col w-full lg:w-6/12">
            <vs-textarea
              v-model="selectedQuery.reftexT02"
              label="Yedek Alanı"
              height="60px"
            />
          </div>
        </div>
        <div class="vx-row" style="margin-top: 10px">
          <div class="vx-col w-full lg:w-10/12">
            <vs-textarea
              :value="selectedQuery.oldMacroText"
              label="Eski Makro Metni"
              height="120px"
              :disabled="true"
            />
          </div>
          <div class="vx-col w-full lg:w-2/12">
            <div class="vx-row">
              <div class="vx-col w-full">
                <vs-input
                  :value="selectedQuery.lastUpdateTime"
                  label="Son Güncelleme Zamanı"
                  class="w-full"
                  icon-no-border
                  :disabled="true"
                />
              </div>
            </div>
            <div class="vx-row">
              <div class="vx-col w-full">
                <vs-input
                  :value="selectedQuery.ipAdres"
                  label="IP Adresi"
                  class="w-full"
                  icon-no-border
                  :disabled="true"
                />
              </div>
            </div>
          </div>
        </div>

        <!-- Sadece görüntüleme amaçlı ekstra alanlar -->
      </vs-popup>
      <vs-popup
        class="holamundo"
        title="Uyarı"
        height="auto"
        :active.sync="popupDeleteQueries"
      >
        <div class="text" style="margin: 5% !important">
          <p style="text-align: center !important">
            <b>Silme İşlemi Yapmak İstediğinize Emin Misiniz?</b>
          </p>
        </div>

        <div class="vx-row" style="margin: 5% !important">
          <div class="vx-col sm:w-1/2 w-full">
            <vs-button
              color="success"
              type="border"
              class="w-full"
              @click="deleteQuery()"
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
        class="holamundo"
        fullscreen
        height="auto"
        title="Makro Düzelt"
        :active.sync="copyPopup"
      >
        <div class="vx-row">
          <div class="vx-col sm:w-1/3 w-full">
            <vs-select
              autocomplete
              class="selectExample w-full"
              label="Firma Seç"
              v-model="copyComp"
            >
              <vs-select-item
                :value="comp"
                :text="comp.companyKey"
                v-for="(comp, index) in companys"
                :key="index"
              />
            </vs-select>
          </div>
          <div class="vx-col sm:w-1/3 w-full">
            <vs-button
              class="w-full"
              color="success"
              style="margin-top: 17px"
              @click="macroTextEdit()"
              >Düzelt</vs-button
            >
          </div>

          <div class="vx-col sm:w-1/3 w-full">
            <vs-button
              class="w-full"
              color="danger"
              style="margin-top: 17px"
              @click="sorguKopyala()"
              >Kopyala</vs-button
            >
          </div>
        </div>
        <div class="vx-row">
          <div class="vx-col w-full">
            <AceEditor
              style="margin-left: 10px; margin-top: 20px; font-size: 15px"
              v-model="copyQuery"
              height="750px"
              width="97%"
              lang="sql"
              :theme="themeSelect"
              :options="{
                tabSize: 4,
                showPrintMargin: false,
                useWorker: true,
              }"
            />
          </div>
        </div>
      </vs-popup>
    </vx-card>
  </div>
</template>

<script>
import vSelect from "vue-select";
import {
  DxDataGrid,
  DxColumn,
  DxGrouping,
  DxGroupPanel,
  DxPager,
  DxPaging,
  DxColumnFixing,
  DxSearchPanel,
  DxHeaderFilter,
  DxFilterRow,
  DxFilterPanel,
  DxFilterBuilderPopup,
  DxScrolling,
} from "devextreme-vue/data-grid";
import AceEditor from "vue2-ace-editor";
import "brace/theme/monokai";
import "brace/snippets/sql";
import "brace/mode/sql";
import "brace/mode/vbscript";

import "brace/theme/kuroir";
import "brace/theme/github";
import "brace/theme/xcode";
import "brace/theme/dracula";
import "brace/theme/dreamweaver";
import services from "../../adminServices";
import notify from "devextreme/ui/notify";
import "brace/ext/searchbox"; // Arama için şart!
export default {
  components: {
    DxDataGrid,
    DxColumn,
    DxColumnFixing,
    DxGrouping,
    DxGroupPanel,
    DxPager,
    DxPaging,
    DxSearchPanel,
    DxHeaderFilter,
    DxFilterRow,
    DxFilterPanel,
    DxFilterBuilderPopup,
    DxScrolling,
    "v-select": vSelect,
    AceEditor,
  },
  data() {
    return {
      selectedQuery: [],
      customers: [],
      querys: [],
      tempQuerys: [],
      isShowType: false,
      isNavOpen: false,
      copyPopup: false,
      copyComp: null,
      copyQuery: "",
      neredeCaliscak: "",
      companys: [],
      newsData: [],
      wasSidebarOpen: null,
      selectedComponent: [],
      components: [],
      pageSizes: [50, 100, 200, 500],
      filterBuilderPopupPosition: {
        of: window,
        at: "top",
        my: "top",
        offset: { y: 10 },
      },
      customers: [],
      requestQueryAdd: {
        caption: "",
        macroKey: "",
        macroText: "",
        macroAccessType: 0,
        erpType: 0,
        customerId: null,
        componentId: null,
        reftexT01: "",
        reftexT02: "",
        reftexT03: "",
        runType: 0,
      },
      detailsQueryPopup: false,
      addQueryPopup: false,
      popupDeleteQueries: false,

      themeSelect: "github",

      searchQueryModel: {
        selectQueryName: "",
        selectQueryNameKey: "",
        selectQueryErpType: 99999,
        selectQueryComponent: 99999,
        selectQueryInSearch: "",
        runType: 99999,
      },
    };
  },
  metaInfo() {
    return {
      title: "Makro İşlemleri",
    };
  },
  methods: {
    async sorguKopyala() {
      navigator.clipboard.writeText(this.copyQuery);
    },
    async yeniMakroEkle() {
      this.addQueryPopup = true;

      this.requestQueryAdd.macroAccessType = 0;
      this.requestQueryAdd.customerId = null;
      this.requestQueryAdd.componentId = null;
      this.requestQueryAdd.reftexT01 = "";
      this.requestQueryAdd.reftexT02 = "";
      this.requestQueryAdd.reftexT03 = "";
      this.requestQueryAdd.caption = "";
      this.requestQueryAdd.macroKey = "";
      this.requestQueryAdd.macroText = "";
      this.requestQueryAdd.erpType = null;
      this.requestQueryAdd.runType = null;
    },
    async kriterTemizle() {
      this.searchQueryModel.selectQueryName = "";
      this.searchQueryModel.selectQueryNameKey = "";
      this.searchQueryModel.selectQueryErpType = null;
      this.searchQueryModel.selectQueryComponent = null;

      this.searchQueryModel.selectQueryInSearch = "";
      this.searchQueryModel.runType = null;
    },
    async listeleAra() {
      if (this.searchQueryModel.selectQueryErpType == null) {
        this.searchQueryModel.selectQueryErpType = 99999;
      }
      if (this.searchQueryModel.selectQueryErpDb == null) {
        this.searchQueryModel.selectQueryErpDb = 99999;
      }
      if (this.searchQueryModel.selectQueryComponent == null) {
        this.searchQueryModel.selectQueryComponent = 99999;
      }
      if (this.searchQueryModel.runType == null) {
        this.searchQueryModel.runType = 99999;
      }

      await services
        .post("newMacro/SearchMacroEkstra", this.searchQueryModel, this)
        .then(async (response) => {
          this.tempQuerys = response;

          if (response != 0) {
            notify("Arama Başarılı", "success", 2500);
          } else {
            notify("Sonuç Bulunamadı", "warning", 2500);
          }
        });
      if (this.searchQueryModel.selectQueryComponent == 99999) {
        this.searchQueryModel.selectQueryComponent = null;
      }
      if (this.searchQueryModel.selectQueryErpType == 99999) {
        this.searchQueryModel.selectQueryErpType = null;
      }
      if (this.searchQueryModel.runType == null) {
        this.searchQueryModel.runType = 99999;
      }

      this.tempQuerys = this.tempQuerys.map((q) => {
        return {
          ...q,
          componentText: q.component
            ? `${q.component.caption} - ${q.component.componentKey}`
            : "",
        };
      });
      //SearchQueriesEkstra
    },
    async queryEdit(data) {
      this.selectedQuery = data;
      this.detailsQueryPopup = true;
    },

    async listeleFull() {
      this.$vs.loading();
      this.querys = await services.get("NewMacro/GetMacros", this);
      this.tempQuerys = this.querys;
      //console.log(this.tempQuerys);

      this.tempQuerys = this.querys.map((q) => {
        return {
          ...q,
          componentText: q.component
            ? `${q.component.caption} - ${q.component.componentKey}`
            : "",
        };
      });
      setTimeout(() => {
        this.$vs.loading.close();
      }, 3000);
    },

    kopyala(sorgu) {
      this.addQueryPopup = true;
      this.requestQueryAdd.caption = sorgu.caption;
      this.requestQueryAdd.macroKey = sorgu.macroKey;
      this.requestQueryAdd.macroText = sorgu.macroText;
      this.requestQueryAdd.macroAccessType = sorgu.macroAccessType;
    },
    async addQuery() {
      if (this.requestQueryAdd.macroAccessType == 0) {
        this.requestQueryAdd.customerId = null;
        this.requestQueryAdd.companyId = null;
        this.requestQueryAdd.userId = null;
      }
      if (this.requestQueryAdd.macroAccessType == 1) {
        this.requestQueryAdd.companyId = null;
        this.requestQueryAdd.userId = null;
      }
      if (this.requestQueryAdd.macroAccessType == 2) {
        this.requestQueryAdd.customerId = null;
        this.requestQueryAdd.userId = null;
      }
      if (this.requestQueryAdd.macroAccessType == 3) {
        this.requestQueryAdd.customerId = null;
        this.requestQueryAdd.companyId = null;
      }

      await services
        .post("NewMacro/AddMacro", this.requestQueryAdd, this)
        .then(async (response) => {
          if (response == null) {
            this.$vs.notify({
              title: "Hata",
              text: "Bir Hata Oluştu. Key, Erp Tipi, Firma Bilgisini Kontrol Edin..",
              color: "red",
              position: "top-center",
            });
            return;
          } else {
            this.addQueryPopup = false;
            await this.getData();
            this.$vs.notify({
              title: "Başarılı",
              text: "İşlem Başarılı.",
              color: "success",
              position: "top-center",
            });

            this.requestQueryAdd.macroAccessType = 0;
            this.requestQueryAdd.customerId = null;
            this.requestQueryAdd.componentId = null;
            this.requestQueryAdd.reftexT01 = "";
            this.requestQueryAdd.reftexT02 = "";
            this.requestQueryAdd.reftexT03 = "";
            this.requestQueryAdd.caption = "";
            this.requestQueryAdd.macroKey = "";
            this.requestQueryAdd.macroText = "";
            this.requestQueryAdd.erpType = null;
            this.requestQueryAdd.runType = null;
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
    async getData() {
      this.modules = await services.get("Module/GetModules", this);
      this.tempModules = this.modules;
      this.components = await services.get("Component/GetComponents", this);
    },
    async getCustomers() {
      this.customers = await services.get("Customer/GetCustomers", this);
    },
    async updateQuery() {
      if (this.selectedQuery.macroAccessType == 0) {
        this.selectedQuery.customerId = null;
        this.selectedQuery.companyId = null;
        this.selectedQuery.userId = null;
      }
      if (this.selectedQuery.macroAccessType == 1) {
        this.selectedQuery.companyId = null;
        this.selectedQuery.userId = null;
      }
      if (this.selectedQuery.macroAccessType == 2) {
        this.selectedQuery.customerId = null;
        this.selectedQuery.userId = null;
      }
      if (this.selectedQuery.macroAccessType == 3) {
        this.selectedQuery.customerId = null;
        this.selectedQuery.companyId = null;
      }

      // Request'e sadece gerekli alanları gönder (sadece gösterim alanlarını gönderme)
      const payload = {
        id: this.selectedQuery.id,
        caption: this.selectedQuery.caption,
        macroKey: this.selectedQuery.macroKey,
        macroText: this.selectedQuery.macroText,
        macroAccessType: this.selectedQuery.macroAccessType,
        erpType: this.selectedQuery.erpType,
        customerId: this.selectedQuery.customerId,
        companyId: this.selectedQuery.companyId,
        userId: this.selectedQuery.userId,
        componentId: this.selectedQuery.componentId,
        reftexT01: this.selectedQuery.reftexT01,
        reftexT02: this.selectedQuery.reftexT02,
        reftexT03: this.selectedQuery.reftexT03,
        runType: this.selectedQuery.runType,
      };

      await services
        .post("NewMacro/UpdateMacro", payload, this)
        .then(async (response) => {
          this.detailsQueryPopup = false;
          await this.getData();
          notify(response.data.message, "success", 1500);
        });
    },
    async gotoPermissionPage(selectedRole) {
      this.$router.push({
        name: "system_pageview",
        params: {
          moduleId: this.selectedModul.id,
        },
      });
    },
    async getUsers() {
      this.users = await services.get("User/GetUsers", this);
    },
    async getCompany() {
      this.companys = await services.get("Company/GetCompany", this);
    },
    async deleteQuery() {
      notify(
        "Macro Silmek Geçici olarak Devre Dışı Bırakıldı...",
        "success",
        1500
      );
      return;
      this.$vs.loading();
      await services.get("NewMacro/DeleteMacro/" + this.selectedQuery.id, this);
      notify("Makro Başarıyla Silindi", "success", 1500);
      this.popupDeleteQueries = false;
      await this.getData();
      this.$vs.loading.close();
    },
    closePopup() {
      this.popupDeleteQueries = false;
      this.copyPopup = false;
    },
  },

  mounted() {
    const uData = JSON.parse(localStorage.getItem("UserData"));
    switch (uData.email) {
      case "becoca_25@hotmail.com":
        break;
      case "d7ksuper@shaesk.com":
        break;
      default:
        window.location.href = "/";
        $this.$vs.loading.close();
        return;
    }
    this.wasSidebarOpen = this.$store.state.reduceButton;
    this.$store.commit("TOGGLE_REDUCE_BUTTON", true);
    this.getData();
    this.getCustomers();
    this.getUsers();
    this.getCompany();
  },
  beforeDestroy() {
    if (!this.wasSidebarOpen) this.$store.commit("TOGGLE_REDUCE_BUTTON", false);
  },
};
</script>
