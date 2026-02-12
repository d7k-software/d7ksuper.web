<template>
  <div>
    <div class="vx-row mt-2">
      <div class="vx-col w-full lg:w-1/12">
        <vs-button class="w-full" color="warning" @click="$emit('some-event')">
          {{ $t("urtFireRapor.buttons.back") }}
        </vs-button>
      </div>
      <div class="vx-col w-full lg:w-2/12"></div>
      <div class="vx-col w-full lg:w-5/12"></div>
      <div class="vx-col w-full lg:w-2/12">
        <vs-button @click="clearData" color="danger" class="w-full">
          {{ $t("urtFireRapor.buttons.clear") }}
        </vs-button>
      </div>
      <div class="vx-col w-full lg:w-2/12">
        <vs-button @click="listele" color="success" class="w-full">
          {{ $t("urtFireRapor.buttons.list") }}
        </vs-button>
      </div>
    </div>

    <div class="vx-row mt-4">
      <div class="vx-col w-full">
        <div class="vx-row mt-1">
          <div class="vx-col w-full lg:w-10/12">
            <div class="vx-row">
              <div class="vx-col w-full lg:w-6/12">
                <div class="vx-row">
                  <div class="vx-col w-full lg:w-3/12">
                    <label style="color: red" class="mt-2">
                      {{ $t("urtFireRapor.labels.machine") }}
                    </label>
                  </div>
                  <div class="vx-col w-full lg:w-9/12">
                    <v-select
                      :filterable="false"
                      :options="tezgahlar"
                      v-model="selectedTezgah"
                      :getOptionLabel="(tezgahlar) => tezgahlar.KOD"
                      @search="searchTezgah"
                    >
                      <template slot="no-options">
                        {{ $t("urtFireRapor.labels.machineSearchNoOptions") }}
                      </template>
                      <template slot="option" slot-scope="option">
                        <div class="d-center">
                          {{ option["KOD"] }} - {{ option["AD"] }}
                        </div>
                      </template>
                      <template slot="selected-option" slot-scope="option">
                        <div class="selected d-center">
                          {{ option["KOD"] }} - {{ option["AD"] }}
                        </div>
                      </template>
                    </v-select>
                  </div>
                </div>
              </div>
              <div class="vx-col w-full lg:w-6/12">
                <div class="vx-row">
                  <div class="vx-col w-full lg:w-3/12">
                    <label style="color: red" class="mt-2">
                      {{ $t("urtFireRapor.labels.machineGroup") }}
                    </label>
                  </div>
                  <div class="vx-col w-full lg:w-9/12">
                    <v-select
                      :filterable="false"
                      :options="tezgahGrup"
                      v-model="selectedGrup"
                      :getOptionLabel="(tezgahGrup) => tezgahGrup.KOD"
                      @search="searchGrup"
                    >
                      <template slot="no-options">
                        {{ $t("urtFireRapor.labels.machineGroupSearchNoOptions") }}
                      </template>
                      <template slot="option" slot-scope="option">
                        <div class="d-center">
                          {{ option["KOD"] }} - {{ option["AD"] }}
                        </div>
                      </template>
                      <template slot="selected-option" slot-scope="option">
                        <div class="selected d-center">
                          {{ option["KOD"] }} - {{ option["AD"] }}
                        </div>
                      </template>
                    </v-select>
                  </div>
                </div>
              </div>
            </div>
            <div class="vx-row">
              <div class="vx-col w-full">
                <div class="vx-row mt-2">
                  <div class="vx-col w-full lg:w-6/12">
                    <div class="vx-row">
                      <div class="vx-col w-full lg:w-3/12">
                        <label style="color: red" class="mt-2">
                          {{ $t("urtFireRapor.labels.date1") }}
                        </label>
                      </div>
                      <div class="vx-col w-full lg:w-9/12">
                        <DxDateBox
                          :value="now"
                          type="date"
                          v-model="tarih1"
                          style="width: 85% !important"
                          :format="kriterDateFormat"
                        />
                      </div>
                    </div>
                  </div>
                  <div class="vx-col w-full lg:w-6/12">
                    <div class="vx-row">
                      <div class="vx-col w-full lg:w-3/12">
                        <label style="color: red" class="mt-2">
                          {{ $t("urtFireRapor.labels.date2") }}
                        </label>
                      </div>
                      <div class="vx-col w-full lg:w-9/12">
                        <DxDateBox
                          :value="now"
                          type="date"
                          v-model="tarih2"
                          style="width: 85% !important"
                          :format="kriterDateFormat"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div class="vx-row mt-2">
              <div class="vx-col w-full lg:w-6/12">
                <div class="vx-row">
                  <div class="vx-col w-full lg:w-3/12">
                    <label style="color: red" class="mt-2">
                      {{ $t("urtFireRapor.labels.operator") }}
                    </label>
                  </div>
                  <div class="vx-col w-full lg:w-9/12">
                    <v-select
                      :filterable="false"
                      :options="operatorler"
                      v-model="selectedOperator"
                      :getOptionLabel="(operatorler) => operatorler.KOD"
                      @search="searchOperator"
                    >
                      <template slot="no-options">
                        {{ $t("urtFireRapor.labels.operatorSearchNoOptions") }}
                      </template>
                      <template slot="option" slot-scope="option">
                        <div class="d-center">
                          {{ option["KOD"] }} - {{ option["AD"] }}
                        </div>
                      </template>
                      <template slot="selected-option" slot-scope="option">
                        <div class="selected d-center">
                          {{ option["KOD"] }} - {{ option["AD"] }}
                        </div>
                      </template>
                    </v-select>
                  </div>
                </div>
              </div>
            </div>
            <div class="vx-row mt-2">
              <div class="vx-col w-full">
                <div class="vx-row">
                  <div class="vx-col w-full lg:w-6/12">
                    <div class="vx-row">
                      <div class="vx-col w-full lg:w-3/12">
                        <label style="color: red" class="mt-2">
                          {{ $t("urtFireRapor.labels.shifts") }}
                        </label>
                      </div>
                      <div class="vx-col w-full lg:w-9/12">
                        <vs-select
                          class="w-full"
                          :options="vardiyalar"
                          autocomplete
                          v-model="selectedVardiya"
                        >
                          <vs-select-item
                            :key="index"
                            :value="item.KOD"
                            :text="item.KOD + ' - ' + item.AD"
                            v-for="(item, index) in vardiyalar"
                          />
                        </vs-select>
                      </div>
                    </div>
                  </div>
                  <div class="vx-col w-full lg:w-6/12">
                    <div class="vx-row">
                      <div class="vx-col w-full lg:w-3/12">
                        <label style="color: red" class="mt-2">
                          {{ $t("urtFireRapor.labels.mpsNo") }}
                        </label>
                      </div>
                      <div class="vx-col w-full lg:w-9/12">
                        <vs-input class="w-full" v-model="selectedMps" />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div class="vx-row mt-2">
              <div class="vx-col w-full lg:w-6/12">
                <div class="vx-row">
                  <div class="vx-col w-full lg:w-3/12">
                        <label style="color: red" class="mt-2">
                          {{ $t("urtFireRapor.labels.code") }}
                        </label>
                  </div>
                  <div class="vx-col w-full lg:w-9/12">
                    <vs-input class="w-full" v-model="selectedKod" />
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div class="vx-col w-full lg:w-2/12"></div>
        </div>
        <div class="vx-row mt-4">
          <div class="vx-col w-full">
            <b-tabs>
              <b-tab :title="$t('urtFireRapor.tabs.summaryReport')">
                <div class="vx-row mt-3">
                  <div class="vx-col w-full">
                    <DxDataGrid
                      :data-source="ozetSource"
                      :show-borders="true"
                      :remote-operations="false"
                      :column-min-width="50"
                      :show-row-lines="true"
                      :word-wrap-enabled="false"
                      :row-alternation-enabled="false"
                      :allow-column-reordering="false"
                      :allow-column-resizing="false"
                      :column-auto-width="true"
                      column-resizing-mode="widget"
                      height="60vh"
                    >
                      <DxEditing
                        :allow-updating="false"
                        :allow-adding="false"
                        mode="cell"
                        :allow-deleting="false"
                        :use-icons="true"
                      />
                      <DxPaging :page-size="50" :enabled="true" />
                      <DxPager
                        :show-page-size-selector="true"
                        :allowed-page-sizes="pageSizes"
                        :page-size="50"
                        :show-info="true"
                      />

                      <DxExport
                        :enabled="true"
                        :allow-export-selected-data="false"
                        :file-name="$t('urtFireRapor.export.summaryFileName')"
                      />
                      <DxColumnFixing :enabled="true" />
                      <DxColumnChooser :enabled="false" />
                      <DxGroupPanel :visible="false" />
                      <DxHeaderFilter :visible="false" />
                      <DxFilterRow :visible="false" />
                      <DxFilterPanel :visible="false" />
                      <DxGrouping :auto-expand-all="false" />
                      <DxColumn
                        :width="130"
                        data-field="TARIH"
                        :caption="$t('urtFireRapor.grids.summary.date')"
                        alignment="left"
                        data-type="date"
                        format="dd/MM/yyyy"
                      />
                      <DxColumn
                        :width="105"
                        data-field="VARDIYA"
                        :caption="$t('urtFireRapor.grids.summary.shift')"
                        :allow-editing="false"
                        :visible="true"
                      />
                      <DxColumn
                        :width="105"
                        data-field="TEZGAH"
                        :caption="$t('urtFireRapor.grids.summary.machine')"
                        :allow-editing="false"
                        :visible="true"
                      />
                      <DxColumn
                        :width="105"
                        data-field="OPERATOR"
                        :caption="$t('urtFireRapor.grids.summary.operator')"
                        :allow-editing="false"
                        :visible="true"
                      />
                      <DxColumn
                        :width="120"
                        data-field="KOD"
                        :caption="$t('urtFireRapor.grids.summary.code')"
                        :allow-editing="false"
                        :visible="true"
                      />
                      <DxColumn
                        data-field="AD"
                        :caption="$t('urtFireRapor.grids.summary.name')"
                        :allow-editing="false"
                        :visible="true"
                      />

                      <DxColumn
                        :width="105"
                        data-field="MIKTAR"
                        :caption="$t('urtFireRapor.grids.summary.okProduction')"
                        data-type="number"
                        :allow-editing="false"
                        :visible="true"
                      />

                      <DxColumn
                        :width="105"
                        data-field="FIRE"
                        :caption="$t('urtFireRapor.grids.summary.scrapQty')"
                        data-type="number"
                        :allow-editing="false"
                        :visible="true"
                      />
                      <DxColumn
                        :width="105"
                        data-field="TOPURTMIK"
                        :caption="$t('urtFireRapor.grids.summary.production')"
                        data-type="number"
                        :allow-editing="false"
                        :visible="true"
                      />
                      <DxColumn
                        :width="105"
                        data-field="AGIRLIK"
                        :caption="$t('urtFireRapor.grids.summary.weight')"
                        data-type="number"
                        :allow-editing="false"
                        :visible="true"
                      />
                    </DxDataGrid>
                  </div>
                </div>
              </b-tab>
              <b-tab :title="$t('urtFireRapor.tabs.detailReport')">
                <div class="vx-row mt-3">
                  <div class="vx-col w-full">
                    <DxDataGrid
                      :data-source="detaySource"
                      :show-borders="true"
                      :remote-operations="false"
                      :column-min-width="50"
                      :show-row-lines="true"
                      :word-wrap-enabled="false"
                      :row-alternation-enabled="false"
                      :allow-column-reordering="false"
                      :allow-column-resizing="false"
                      :column-auto-width="true"
                      column-resizing-mode="widget"
                      height="60vh"
                    >
                      <DxEditing
                        :allow-updating="false"
                        :allow-adding="false"
                        mode="cell"
                        :allow-deleting="false"
                        :use-icons="true"
                      />

                      <DxPaging :page-size="50" :enabled="true" />
                      <DxPager
                        :show-page-size-selector="true"
                        :allowed-page-sizes="pageSizes"
                        :page-size="50"
                        :show-info="true"
                      />
                      <DxExport
                        :enabled="true"
                        :allow-export-selected-data="false"
                        :file-name="$t('urtFireRapor.export.detailFileName')"
                      />
                      <DxColumnFixing :enabled="true" />
                      <DxColumnChooser :enabled="false" />
                      <DxGroupPanel :visible="false" />
                      <DxHeaderFilter :visible="false" />
                      <DxFilterRow :visible="false" />
                      <DxFilterPanel :visible="false" />
                      <DxGrouping :auto-expand-all="false" />
                      <DxColumn
                        :width="130"
                        data-field="TARIH"
                        :caption="$t('urtFireRapor.grids.detail.date')"
                        alignment="left"
                        data-type="date"
                        format="dd/MM/yyyy"
                      />
                      <DxColumn
                        :width="105"
                        data-field="VARDIYA"
                        :caption="$t('urtFireRapor.grids.detail.shift')"
                        :allow-editing="false"
                        :visible="true"
                      />
                      <DxColumn
                        :width="105"
                        data-field="TEZGAH"
                        :caption="$t('urtFireRapor.grids.detail.machine')"
                        :allow-editing="false"
                        :visible="true"
                      />
                      <DxColumn
                        :width="105"
                        data-field="OPERATOR"
                        :caption="$t('urtFireRapor.grids.detail.operator')"
                        :allow-editing="false"
                        :visible="true"
                      />
                      <DxColumn
                        :width="120"
                        data-field="KOD"
                        :caption="$t('urtFireRapor.grids.detail.code')"
                        :allow-editing="false"
                        :visible="true"
                      />
                      <DxColumn
                        data-field="AD"
                        :caption="$t('urtFireRapor.grids.detail.name')"
                        :allow-editing="false"
                        :visible="true"
                      />

                      <DxColumn
                        :width="105"
                        data-field="MIKTAR"
                        :caption="$t('urtFireRapor.grids.detail.okProduction')"
                        data-type="number"
                        :allow-editing="false"
                        :visible="true"
                      />

                      <DxColumn
                        :width="105"
                        data-field="FIRE"
                        :caption="$t('urtFireRapor.grids.detail.scrapQty')"
                        data-type="number"
                        :allow-editing="false"
                        :visible="true"
                      />
                      <DxColumn
                        :width="105"
                        data-field="TOPURTMIK"
                        :caption="$t('urtFireRapor.grids.detail.production')"
                        data-type="number"
                        :allow-editing="false"
                        :visible="true"
                      />
                      <DxColumn
                        :width="105"
                        data-field="AGIRLIK"
                        :caption="$t('urtFireRapor.grids.detail.weight')"
                        data-type="number"
                        :allow-editing="false"
                        :visible="true"
                      />
                    </DxDataGrid>
                  </div>
                </div>
              </b-tab>
              <b-tab :title="$t('urtFireRapor.tabs.scrapReport')">
                <div class="vx-row mt-3">
                  <div class="vx-col w-full">
                    <DxDataGrid
                      :data-source="fireSource"
                      :show-borders="true"
                      :remote-operations="false"
                      :column-min-width="50"
                      :show-row-lines="true"
                      :word-wrap-enabled="false"
                      :row-alternation-enabled="false"
                      :allow-column-reordering="false"
                      :allow-column-resizing="false"
                      :column-auto-width="true"
                      column-resizing-mode="widget"
                      height="60vh"
                    >
                      <DxEditing
                        :allow-updating="false"
                        :allow-adding="false"
                        mode="cell"
                        :allow-deleting="false"
                        :use-icons="true"
                      />
                      
                      <DxPaging :page-size="50" :enabled="true" />
                      <DxPager
                        :show-page-size-selector="true"
                        :allowed-page-sizes="pageSizes"
                        :show-info="true" 
                      />

                      <DxExport
                        :enabled="true"
                        :allow-export-selected-data="false"
                        :file-name="$t('urtFireRapor.export.scrapFileName')"
                      />
                      <DxColumnFixing :enabled="true" />
                      <DxColumnChooser :enabled="false" />
                      <DxGroupPanel :visible="false" />
                      <DxHeaderFilter :visible="false" />
                      <DxFilterRow :visible="false" />
                      <DxFilterPanel :visible="false" />
                      <DxGrouping :auto-expand-all="false" />
                      <DxColumn
                        :width="130"
                        data-field="TARIH"
                        :caption="$t('urtFireRapor.grids.scrap.date')"
                        alignment="left"
                        data-type="date"
                        format="dd/MM/yyyy"
                      />
                      <DxColumn
                        :width="105"
                        data-field="VARDIYA"
                        :caption="$t('urtFireRapor.grids.scrap.shift')"
                        :allow-editing="false"
                        :visible="true"
                      />
                      <DxColumn
                        :width="105"
                        data-field="TEZGAH"
                        :caption="$t('urtFireRapor.grids.scrap.machine')"
                        :allow-editing="false"
                        :visible="true"
                      />
                      <DxColumn
                        :width="105"
                        data-field="OPERATOR"
                        :caption="$t('urtFireRapor.grids.scrap.operator')"
                        :allow-editing="false"
                        :visible="true"
                      />
                      <DxColumn
                        :width="120"
                        data-field="KOD"
                        :caption="$t('urtFireRapor.grids.scrap.code')"
                        :allow-editing="false"
                        :visible="true"
                      />
                      <DxColumn
                        data-field="AD"
                        :caption="$t('urtFireRapor.grids.scrap.name')"
                        :allow-editing="false"
                        :visible="true"
                      />
                      <DxColumn
                        data-field="ASAMA"
                        :caption="$t('urtFireRapor.grids.scrap.stage')"
                        :allow-editing="false"
                        :visible="true"
                      />
                      <DxColumn
                        data-field="HATAKOD"
                        :caption="$t('urtFireRapor.grids.scrap.errorCode')"
                        :allow-editing="false"
                        :visible="true"
                      />
                      <DxColumn
                        data-field="HATAAD"
                        :caption="$t('urtFireRapor.grids.scrap.errorName')"
                        :allow-editing="false"
                        :visible="true"
                      />

                      <DxColumn
                        :width="105"
                        data-field="FIREMIK"
                        :caption="$t('urtFireRapor.grids.scrap.scrapQty')"
                        data-type="number"
                        :allow-editing="false"
                        :visible="true"
                      />
                      <DxColumn
                        :width="105"
                        data-field="AGIRLIK"
                        :caption="$t('urtFireRapor.grids.scrap.weight')"
                        data-type="number"
                        :allow-editing="false"
                        :visible="true"
                      />
                    </DxDataGrid>
                  </div>
                </div>
              </b-tab>
            </b-tabs>
          </div>
        </div>
      </div>
    </div>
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
} from "devextreme-vue/data-grid";
import moment from "moment";
import notify from "devextreme/ui/notify";
import { BTabs, BTab } from "bootstrap-vue";
import DxButton from "devextreme-vue/button";
import { DxItem } from "devextreme-vue/form";
import DataSource from "devextreme/data/data_source";
import ArrayStore from "devextreme/data/array_store";
import vSelect from "vue-select";
import DxDateBox from "devextreme-vue/date-box";
import urtFireRaporMessages from "./urtFireRapor.js";
export default {
  components: {
    DxDateBox,
    vSelect,
    BTabs,
    BTab,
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
    ArrayStore,
    DataSource,
    DxItem,
    DxButton,
    notify,
    moment,
  },
  data() {
    return {
      ozetSource: new DataSource({
        store: new ArrayStore({
          data: null,
        }),
      }),
      detaySource: new DataSource({
        store: new ArrayStore({
          data: null,
        }),
      }),
      fireSource: new DataSource({
        store: new ArrayStore({
          data: null,
        }),
      }),
      pageSizes: [50, 100, 200, 500],
      tezgahlar: [],
      selectedTezgah: null,
      loadingTezgah: false, // ← loading durumu
      tezgahGrup: [],
      selectedGrup: null,
      operatorler: [],
      selectedOperator: null,
      vardiyalar: [],
      selectedVardiya: null,
      mpsler: [],
      selectedMps: null,
      kodlar: [],
      selectedKod: null,
      now: null,
      tarih1: null,
      tarih2: null,
      kriterDateFormat: { year: "4-digit", month: "narrow", day: "2-digit" },
    };
  },

  created() {
    if (this.$i18n && urtFireRaporMessages) {
      Object.keys(urtFireRaporMessages).forEach((locale) => {
        this.$i18n.mergeLocaleMessage(locale, urtFireRaporMessages[locale]);
      });
    }
    this.vardiyalariGetir();
  },
  methods: {
    clearData() {
      this.ozetSource = new DataSource({
        store: new ArrayStore({
          data: null,
        }),
      });
      this.detaySource = new DataSource({
        store: new ArrayStore({
          data: null,
        }),
      });
      this.tezgahlar = [];
      this.selectedTezgah = null;
      this.tezgahGrup = [];
      this.selectedGrup = null;
      this.operatorler = [];
      this.selectedOperator = null;
      this.vardiyalar = [];
      this.selectedVardiya = null;
      this.mpsler = [];
      this.selectedMps = null;
      this.kodlar = [];
      this.selectedKod = null;
      // Fire Tarafı
      this.fireSource = new DataSource({
        store: new ArrayStore({
          data: null,
        }),
      });
    },
    async listele() {
      this.$vs.loading();
      const kriterler1 = {
        metin1:
          this.selectedTezgah && this.selectedTezgah.KOD
            ? this.selectedTezgah.KOD
            : "",
        metin2:
          this.selectedGrup && this.selectedGrup.KOD
            ? this.selectedGrup.KOD
            : "",
        metin3: this.selectedVardiya || "",
        metin4: this.tarih1 ? moment(this.tarih1).format("YYYY/MM/DD") : "",
        metin5: this.tarih2 ? moment(this.tarih2).format("YYYY/MM/DD") : "",
        metin6: this.selectedMps || "",
        metin7:
          this.selectedOperator && this.selectedOperator.KOD
            ? this.selectedOperator.KOD
            : "",
        metin8: this.selectedKod || "",
        queryKey: "Uts2UrtDetayRapor",
      };
      await this.detayRapor(kriterler1);
      const kriterler2 = {
        metin1:
          this.selectedTezgah && this.selectedTezgah.KOD
            ? this.selectedTezgah.KOD
            : "",
        metin2:
          this.selectedGrup && this.selectedGrup.KOD
            ? this.selectedGrup.KOD
            : "",
        metin3: this.selectedVardiya || "",
        metin4: this.tarih1 ? moment(this.tarih1).format("YYYY/MM/DD") : "",
        metin5: this.tarih2 ? moment(this.tarih2).format("YYYY/MM/DD") : "",
        metin6: this.selectedMps || "",
        metin7:
          this.selectedOperator && this.selectedOperator.KOD
            ? this.selectedOperator.KOD
            : "",
        metin8: this.selectedKod || "",
        queryKey: "Uts2UrtOzetRapor",
      };
      await this.ozetRapor(kriterler2);
      const kriterler3 = {
        metin1:
          this.selectedTezgah && this.selectedTezgah.KOD
            ? this.selectedTezgah.KOD
            : "",
        metin2:
          this.selectedGrup && this.selectedGrup.KOD
            ? this.selectedGrup.KOD
            : "",
        metin3: this.selectedVardiya || "",
        metin4: this.tarih1 ? moment(this.tarih1).format("YYYY/MM/DD") : "",
        metin5: this.tarih2 ? moment(this.tarih2).format("YYYY/MM/DD") : "",
        metin6: this.selectedMps || "",
        metin7:
          this.selectedOperator && this.selectedOperator.KOD
            ? this.selectedOperator.KOD
            : "",
        metin8: this.selectedKod || "",
        queryKey: "Uts2FireRapor",
      };
      await this.fireRapor(kriterler3);
    },
    async detayRapor(kriterler1) {
      this.detaySource = new DataSource({
        store: new ArrayStore({
          data: null,
        }),
      });
      await this.$http
        .post("v1/Dynamic/GetQueryReplaceData", kriterler1)
        .then((response) => {
          if (response.status == 200) {
            var satirlar = JSON.parse(response.data.data.dataJson);
            this.detaySource = new DataSource({
              store: new ArrayStore({
                data: satirlar,
              }),
            });
            this.detaySource.reload();
            this.$vs.loading.close();
          }
        })
        .catch((error) => {
          this.$vs.loading.close();
          this.$vs.notify({
            title: this.$t("urtFireRapor.messages.errorTitle"),
            text:
              (error.response &&
                error.response.data &&
                error.response.data.Message) ||
              this.$t("urtFireRapor.messages.generalError"),
            color: "red",
            position: "top-center",
          });
        });
    },
    async ozetRapor(kriterler2) {
      this.ozetSource = new DataSource({
        store: new ArrayStore({
          data: null,
        }),
      });
      await this.$http
        .post("v1/Dynamic/GetQueryReplaceData", kriterler2)
        .then((response) => {
          if (response.status == 200) {
            var satirlar = JSON.parse(response.data.data.dataJson);
            this.ozetSource = new DataSource({
              store: new ArrayStore({
                data: satirlar,
              }),
            });
            this.ozetSource.reload();
            this.$vs.loading.close();
          }
        })
        .catch((error) => {
          this.$vs.loading.close();
          this.$vs.notify({
            title: this.$t("urtFireRapor.messages.errorTitle"),
            text:
              (error.response &&
                error.response.data &&
                error.response.data.Message) ||
              this.$t("urtFireRapor.messages.generalError"),
            color: "red",
            position: "top-center",
          });
        });
    },
    async fireRapor(kriterler3) {
      this.fireSource = new DataSource({
        store: new ArrayStore({
          data: null,
        }),
      });
      await this.$http
        .post("v1/Dynamic/GetQueryReplaceData", kriterler3)
        .then((response) => {
          if (response.status == 200) {
            var satirlar = JSON.parse(response.data.data.dataJson);
            this.fireSource = new DataSource({
              store: new ArrayStore({
                data: satirlar,
              }),
            });
            this.fireSource.reload();
            this.$vs.loading.close();
          }
        })
        .catch((error) => {
          this.$vs.loading.close();
          this.$vs.notify({
            title: this.$t("urtFireRapor.messages.errorTitle"),
            text:
              (error.response &&
                error.response.data &&
                error.response.data.Message) ||
              this.$t("urtFireRapor.messages.generalError"),
            color: "red",
            position: "top-center",
          });
        });
    },
    //
    searchTezgah(search, loading) {
      if (search.length >= 3) {
        loading(true);
        this.tezgahSearch(loading, search, this);
      }
    },
    tezgahSearch(loading, search, vm) {
      this.kriterler1 = {
        metin1: search.toUpperCase(),
        queryKey: "Uts2TezgahList",
      };
      this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then((res) => {
          vm.tezgahlar = JSON.parse(res.data.data.dataJson);
          loading(false);
        });
    },
    searchGrup(search, loading) {
      if (search.length >= 3) {
        loading(true);
        this.grupSearch(loading, search, this);
      }
    },
    grupSearch(loading, search, vm) {
      this.kriterler1 = {
        metin1: search,
        queryKey: "Uts2TezgahGrupList",
      };
      this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then((res) => {
          vm.tezgahGrup = JSON.parse(res.data.data.dataJson);
          loading(false);
        });
    },
    searchOperator(search, loading) {
      if (search.length >= 3) {
        loading(true);
        this.operatorSearch(loading, search, this);
      }
    },
    operatorSearch(loading, search, vm) {
      this.kriterler1 = {
        metin1: search,
        queryKey: "Uts2OprtList",
      };
      this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then((res) => {
          vm.operatorler = JSON.parse(res.data.data.dataJson);
          loading(false);
        });
    },
    async vardiyalariGetir() {
      this.kriterler1 = {
        queryKey: "Uts2VardiyaList",
      };
      this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then((res) => {
          this.vardiyalar = JSON.parse(res.data.data.dataJson);
        });
    },
  },
};
</script>
