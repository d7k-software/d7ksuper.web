<template>
  <div>
    <b-tabs v-model="activeTabIndex">
      <b-tab :title="$t('tezgahPlanlama.tabs.jobList')" key="0">
        <div class="vx-row mt-3">
          <div class="vx-col w-full lg:w-3/12">
            <vs-select
              autocomplete
              class="w-full"
              :label="$t('tezgahPlanlama.labels.machines')"
              v-model="selectedTezgah"
            >
              <vs-select-item
                :key="index"
                :value="item.KOD"
                :text="item.KOD + ' - ' + item.AD"
                v-for="(item, index) in tezgahlar"
              />
            </vs-select>
          </div>
          <div class="vx-col w-full lg:w-2/12">
            <vs-button class="w-full mt-6" color="success" @click="listele()">
              {{ $t("tezgahPlanlama.buttons.list") }}
            </vs-button>
          </div>
          <div class="vx-col w-full lg:w-2/12">
            <vs-button
              class="w-full mt-6"
              color="warning"
              @click="isEmriListele()"
            >
              {{ $t("tezgahPlanlama.buttons.listJob") }}
            </vs-button>
          </div>
          <div class="vx-col w-full lg:w-2/12">
            <vs-button class="w-full mt-6" color="danger" @click="ListeKaydet()">
              {{ $t("tezgahPlanlama.buttons.save") }}
            </vs-button>
          </div>
        </div>
        <div class="vx-row mt-3">
          <div class="vx-col w-full">
            <div style="height: 60vh; overflow: auto">
              <table class="table table-sm vr-cols" style="width: 100%">
                <thead>
                  <tr>
                    <th style="width: 110px">
                      {{ $t("tezgahPlanlama.tables.main.status") }}
                    </th>
                    <th style="width: 80px">
                      {{ $t("tezgahPlanlama.tables.main.order") }}
                    </th>
                    <th>
                      {{ $t("tezgahPlanlama.tables.main.workOrderNo") }}
                    </th>
                    <th>{{ $t("tezgahPlanlama.tables.main.code") }}</th>
                    <th>{{ $t("tezgahPlanlama.tables.main.name") }}</th>
                    <th style="width: 120px; text-align: right">
                      {{ $t("tezgahPlanlama.tables.main.quantity") }}
                    </th>
                    <th style="width: 120px; text-align: right">
                      {{ $t("tezgahPlanlama.tables.main.produced") }}
                    </th>
                    <th style="width: 120px; text-align: right">
                      {{ $t("tezgahPlanlama.tables.main.balance") }}
                    </th>
                    <th>
                      {{ $t("tezgahPlanlama.tables.main.workOrderNote") }}
                    </th>
                    <th style="width: 80px">
                      {{ $t("tezgahPlanlama.tables.main.actions") }}
                    </th>
                  </tr>
                </thead>
                <draggable
                  tag="tbody"
                  :list="mainRows"
                  :move="onBtMove"
                  @end="onBtEnd"
                >
                  <tr
                    v-for="(item, idx) in mainRows"
                    :key="
                      item.__key || item.MPSNO + '-' + (item.SATIRNO || idx)
                    "
                    style="cursor: grab"
                  >
                    <td>
                      <vs-chip v-if="item.DURUM == 1" color="success">
                        {{ $t("tezgahPlanlama.statuses.working") }}
                      </vs-chip>
                    </td>
                    <td style="text-align: right">{{ item.SATIRNO }}</td>
                    <td>{{ item.MPSNO }}</td>
                    <td>{{ item.KOD }}</td>
                    <td>{{ item.AD }}</td>
                    <td style="text-align: right">{{ item.MPSMIK }}</td>
                    <td style="text-align: right">{{ item.URTMIK }}</td>
                    <td style="text-align: right">{{ item.BAK }}</td>
                    <td>{{ item.ACK }}</td>
                    <td>
                      <div style="display: flex; gap: 6px">
                        <vs-button
                          type="filled"
                          color="primary"
                          size="small"
                          @click.stop="islemTiklandi(item)"
                        >
                          {{ $t("tezgahPlanlama.buttons.change") }}
                        </vs-button>
                        <vs-button
                          type="filled"
                          color="danger"
                          size="small"
                          :disabled="Number(item.DURUM) !== 0"
                          @click.stop="deleteMainRow(item)"
                        >
                          {{ $t("tezgahPlanlama.buttons.delete") }}
                        </vs-button>
                      </div>
                    </td>
                  </tr>
                </draggable>
              </table>
            </div>
          </div>
        </div>
      </b-tab>
      <b-tab
        :title="$t('tezgahPlanlama.tabs.detail')"
        title-link-class="disabled-tab"
      >
        <div class="vx-row mt-3">
          <div class="vx-col w-full lg:w-4/12">
            <vs-button class="w-full" color="danger" @click="tabback()">
              {{ $t("tezgahPlanlama.buttons.back") }}
            </vs-button>
          </div>
        </div>
        <div class="vx-row mt-3">
          <div class="vx-col w-full lg:w-4/12">
            <div class="vx-row mt-3">
              <div class="vx-col w-full lg:w-3/12">
                <span>{{ $t("tezgahPlanlama.labels.status") }}</span>
              </div>
              <div class="vx-col w-full lg:w-9/12">
                <vs-input
                  class="w-full"
                  v-model="isEmri.statu"
                  :placeholder="$t('tezgahPlanlama.labels.status')"
                />
              </div>
            </div>
            <div class="vx-row mt-3">
              <div class="vx-col w-full lg:w-3/12">
                <span>{{ $t("tezgahPlanlama.labels.date") }}</span>
              </div>
              <div class="vx-col w-full lg:w-9/12">
                <div class="vx-row">
                  <div class="vx-col w-full lg:w-5/12">
                    <datepicker
                      v-model="isEmri.baslangicTarih"
                      :language="languages.tr"
                      :format="format"
                      monday-first
                    ></datepicker>
                  </div>
                  <div
                    class="vx-col w-full lg:w-2/12"
                    style="
                      display: flex;
                      align-items: center;
                      justify-content: center;
                    "
                  >
                    →
                  </div>
                  <div class="vx-col w-full lg:w-5/12">
                    <datepicker
                      v-model="isEmri.bitisTarih"
                      :language="languages.tr"
                      :format="format"
                      monday-first
                    ></datepicker>
                  </div>
                </div>
              </div>
            </div>
            <div class="vx-row mt-3">
              <div class="vx-col w-full lg:w-3/12">
                <span>{{ $t("tezgahPlanlama.labels.partCode") }}</span>
              </div>
              <div class="vx-col w-full lg:w-9/12">
                <vs-input
                  class="w-full"
                  v-model="isEmri.parcaKod"
                  placeholder="Parça Kodu"
                />
              </div>
            </div>
          </div>
          <div class="vx-col w-full lg:w-8/12">
            <div class="vx-row mt-3">
              <div class="vx-col w-full">
                <vs-checkbox v-model="isEmri.ayniGrup">
                  {{ $t("tezgahPlanlama.labels.sameGroupSearch") }}
                </vs-checkbox>
              </div>
            </div>
            <div class="vx-row mt-3">
              <div class="vx-col w-full lg:w-3/12">
                <vs-button
                  class="w-full"
                  color="success"
                  @click="detayListele()"
                >
                  {{ $t("tezgahPlanlama.buttons.list") }}
                </vs-button>
              </div>
              <div class="vx-col w-full lg:w-3/12">
                <vs-button
                  class="w-full"
                  color="warning"
                  :disabled="!detaySelected"
                  @click="secileniAktar()"
                >
                  {{ $t("tezgahPlanlama.buttons.transfer") }}
                </vs-button>
              </div>
              <div class="vx-col w-full lg:w-3/12">
                <vs-button class="w-full" color="danger" @click="temizle()">
                  {{ $t("tezgahPlanlama.buttons.clear") }}
                </vs-button>
              </div>
            </div>
          </div>
        </div>
        <div class="vx-row mt-3" style="height: 65vh">
          <div class="vx-col w-full">
      <b-table
              ref="detayTable"
              :items="detayRows"
              :fields="localizedDetayFields"
              selectable
              select-mode="single"
              @row-selected="onDetayRowSelected"
              small
              hover
              responsive
              sticky-header="60vh"
              table-class="vr-cols"
            >
              <template #cell(ACTIONS)="{ item }">
        <vs-button
          type="filled"
          color="primary"
          size="small"
          @click.stop="islemTiklandi(item)"
        >
          {{ $t("tezgahPlanlama.buttons.change") }}
        </vs-button>
              </template>
            </b-table>
          </div>
        </div>
      </b-tab>
      <b-tab :title="$t('tezgahPlanlama.tabs.jobCreate')" key="1">
        <div class="vx-row mt-3">
          <div class="vx-col w-full lg:w-2/12">
            <input
              ref="excelFileInput"
              type="file"
              accept=".xlsx,.xls"
              style="display: none"
              @change="onExcelFileSelected"
            />
            <vs-button
              class="w-full"
              color="primary"
              @click="$refs.excelFileInput && $refs.excelFileInput.click()"
            >
              {{ $t("tezgahPlanlama.buttons.jobExcelUpload") }}
            </vs-button>
          </div>
          <div class="vx-col w-full lg:w-2/12">
            <vs-button class="w-full" color="warning" @click="excelTemizle">
              {{ $t("tezgahPlanlama.buttons.clear") }}
            </vs-button>
          </div>
          <div class="vx-col w-full lg:w-2/12">
            <vs-button
              class="w-full"
              color="success"
              :disabled="!excelTableData.length"
              @click="isEmriOlusturOnay"
            >
              {{ $t("tezgahPlanlama.buttons.createJobs") }}
            </vs-button>
          </div>
        </div>
        <div class="vx-row mt-3">
          <div class="vx-col w-full">
            <div style="height: 60vh; overflow: auto; min-height: 200px">
              <table class="table table-sm vr-cols" style="width: 100%">
                <thead>
                  <tr>
                    <th
                      v-for="col in excelTableColumns"
                      :key="col"
                      style="min-width: 100px"
                    >
                      {{ col }}
                    </th>
                    <th v-if="!excelTableData.length" style="min-width: 100px">
                      &nbsp;
                    </th>
                  </tr>
                </thead>
                <tbody>
                  <tr v-for="(row, idx) in excelTableData" :key="idx">
                    <td
                      v-for="col in excelTableColumns"
                      :key="col"
                      style="min-width: 100px"
                    >
                      {{ row[col] }}
                    </td>
                  </tr>
                  <tr v-if="!excelTableData.length">
                    <td
                      :colspan="excelTableColumns.length || 1"
                      class="text-center text-muted"
                    >
                      {{ $t("tezgahPlanlama.messages.noExcelRows") }}
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </b-tab>
    </b-tabs>
    <vs-popup
      :title="$t('tezgahPlanlama.popup.updateTitle')"
      :active.sync="miktarPopup"
    >
      <div v-if="selectedActionRow">
        <div class="vx-row mt-2">
          <div class="vx-col w-full lg:w-4/12">
            <strong>{{
              $t("tezgahPlanlama.popup.fields.evrakNo")
            }}</strong>
          </div>
          <div class="vx-col w-full lg:w-8/12">
            {{ selectedActionRow.EVRAKNO }}
          </div>
        </div>
        <div class="vx-row mt-2">
          <div class="vx-col w-full lg:w-4/12">
            <strong>{{
              $t("tezgahPlanlama.popup.fields.mpsMik")
            }}</strong>
          </div>
          <div class="vx-col w-full lg:w-8/12">
            {{ selectedActionRow.MPSMIK }}
          </div>
        </div>
        <div class="vx-row mt-2">
          <div class="vx-col w-full lg:w-4/12">
            <strong>{{
              $t("tezgahPlanlama.popup.fields.urtMik")
            }}</strong>
          </div>
          <div class="vx-col w-full lg:w-8/12">
            {{ selectedActionRow.URTMIK }}
          </div>
        </div>
        <div class="vx-row mt-2">
          <div class="vx-col w-full lg:w-4/12">
            <strong>{{
              $t("tezgahPlanlama.popup.fields.bak")
            }}</strong>
          </div>
          <div class="vx-col w-full lg:w-8/12">{{ selectedActionRow.BAK }}</div>
        </div>
        <div class="vx-row mt-2">
          <div class="vx-col w-full lg:w-4/12">
            <strong>{{
              $t("tezgahPlanlama.popup.fields.oran")
            }}</strong>
          </div>
          <div class="vx-col w-full lg:w-8/12">
            {{ selectedActionRow.ORAN }}
          </div>
        </div>
        <div class="vx-row mt-4">
          <div class="vx-col w-full lg:w-4/12">
            <strong>{{
              $t("tezgahPlanlama.labels.newQuantity")
            }}</strong>
          </div>
          <div class="vx-col w-full lg:w-4/12">
            <vs-input type="number" class="w-full" v-model="yeniMiktar" />
          </div>
          <div class="vx-col w-full lg:w-4/12">
            <vs-button class="w-full" color="primary" @click="onGuncelleClick">
              {{ $t("tezgahPlanlama.buttons.updateQuantity") }}
            </vs-button>
          </div>
        </div>
        <div class="vx-row mt-5">
          <div class="vx-col w-full lg:w-8/12">
            <strong>{{
              $t("tezgahPlanlama.labels.newNote")
            }}</strong>
            <vs-textarea class="w-full" v-model="yeniNot" />
          </div>
          <div class="vx-col w-full lg:w-4/12">
            <vs-button
              class="w-full mt-6"
              color="primary"
              @click="onGuncelleNot"
            >
              {{ $t("tezgahPlanlama.buttons.updateNote") }}
            </vs-button>
          </div>
        </div>
        <div class="vx-row mt-6">
          <div class="vx-col w-full lg:w-6/12"></div>
          <div class="vx-col w-full lg:w-6/12">
            <vs-button
              class="w-full"
              color="danger"
              @click="miktarPopup = false"
            >
              {{ $t("tezgahPlanlama.buttons.close") }}
            </vs-button>
          </div>
        </div>
      </div>
    </vs-popup>
  </div>
</template>

<script>
import { BTabs, BTab, BTable } from "bootstrap-vue";
import draggable from "vuedraggable";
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
  DxSearchPanel,
  DxFilterBuilderPopup,
  DxRowDragging,
} from "devextreme-vue/data-grid";
import DataSource from "devextreme/data/data_source";
import ArrayStore from "devextreme/data/array_store";
import * as lang from "vuejs-datepicker/src/locale";
import Datepicker from "vuejs-datepicker";
import moment from "moment";
import tezgahPlanlamaMessages from "@/views/Languages/TezgahPlanlama.js";
export default {
  components: {
    BTable,
    draggable,
    Datepicker,
    BTabs,
    BTab,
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
    DataSource,
    ArrayStore,
    DxSearchPanel,
    DxFilterBuilderPopup,
    DxRowDragging,
    moment,
  },
  data() {
    return {
      languages: lang,
      format: "dd/MM/yyyy",
      activeTabIndex: 0,
      pageSizes: [50, 100, 200, 500],
      filterBuilderPopupPosition: {
        of: window,
        at: "top",
        my: "top",
        offset: { y: 10 },
      },
      tezgahlar: [],
      selectedTezgah: null,
      durumLookup: [
        { value: 1, text: "tezgahPlanlama.statuses.active" },
        { value: 0, text: "tezgahPlanlama.statuses.passive" },
      ],
      satirNoOptions: [],
      dataSource: new DataSource({
        store: new ArrayStore({
          data: null,
        }),
      }),
      mainRows: [],
      mainFields: [
        { key: "DURUM", label: "tezgahPlanlama.tables.main.status" },
        { key: "SATIRNO", label: "tezgahPlanlama.tables.main.order" },
        { key: "MPSNO", label: "tezgahPlanlama.tables.main.workOrderNo" },
        { key: "KOD", label: "tezgahPlanlama.tables.main.code" },
        { key: "AD", label: "tezgahPlanlama.tables.main.name" },
        { key: "MPSMIK", label: "tezgahPlanlama.tables.main.quantity" },
        { key: "URTMIK", label: "tezgahPlanlama.tables.main.produced" },
        { key: "BAK", label: "tezgahPlanlama.tables.main.balance" },
        { key: "ACK", label: "tezgahPlanlama.tables.main.workOrderNote" },
      ],
      detayRows: [],
      detayFields: [
        { key: "STATUS", label: "tezgahPlanlama.tables.detail.status" },
        { key: "SRNUM", label: "tezgahPlanlama.tables.detail.order" },
        { key: "MPSNO", label: "tezgahPlanlama.tables.detail.workOrderNo" },
        { key: "JOBNO", label: "tezgahPlanlama.tables.detail.jobNo" },
        { key: "KOD", label: "tezgahPlanlama.tables.detail.code" },
        { key: "AD", label: "tezgahPlanlama.tables.detail.name" },
        { key: "MPSMIK", label: "tezgahPlanlama.tables.detail.quantity" },
        { key: "URTMIK", label: "tezgahPlanlama.tables.detail.produced" },
        { key: "BAK", label: "tezgahPlanlama.tables.detail.balance" },
        { key: "ACTIONS", label: "tezgahPlanlama.tables.detail.actions" },
      ],
      selectedActionRow: null,
      selectedActionOriginalRow: null,
      selectedActionSource: null,
      miktarPopup: false,
      detaySelected: null,
      isEmri: {
        statu: "",
        baslangicTarih: "",
        bitisTarih: "",
        parcaKod: "",
        ayniGrup: false,
      },
      yeniMiktar: null,
      yeniNot: "",
      excelTableData: [],
    };
  },
  computed: {
    excelTableColumns() {
      if (!this.excelTableData || !this.excelTableData.length) return [];
      return Object.keys(this.excelTableData[0]);
    },
    excelTableModel() {
      return (this.excelTableData || []).map(function (row) {
        return {
          PartCode: row.A != null ? row.A : row.PartCode,
          Quantity:
            row.B != null
              ? String(row.B)
              : row.Quantity != null
              ? String(row.Quantity)
              : "",
        };
      });
    },
    localizedDetayFields() {
      return (this.detayFields || []).map((field) => ({
        ...field,
        label: this.$t(field.label),
      }));
    },
  },
  methods: {
    async tabback() {
      this.activeTabIndex = 0;
    },

    async temizle() {
      this.isEmri = {
        statu: "",
        baslangicTarih: "",
        bitisTarih: "",
        parcaKod: "",
        ayniGrup: false,
      };
    },
    excelTemizle() {
      this.excelTableData = [];
      if (this.$refs.excelFileInput) {
        this.$refs.excelFileInput.value = "";
      }
    },
    async onExcelFileSelected(event) {
      const file = event.target.files && event.target.files[0];
      if (!file) return;

      const formData = new FormData();
      formData.append("file", file);

      this.$vs.loading();
      try {
        const response = await this.$http.post("ExcelReader/read", formData, {
          headers: { "Content-Type": "multipart/form-data" },
        });
        const data = response.data;
        let rows = [];
        if (Array.isArray(data)) {
          rows = data;
        } else if (data && Array.isArray(data.data)) {
          rows = data.data;
        } else if (data && typeof data.dataJson === "string") {
          try {
            const parsed = JSON.parse(data.dataJson);
            if (Array.isArray(parsed)) rows = parsed;
          } catch (e) {
            rows = [];
          }
        } else if (data && Array.isArray(data.dataJson)) {
          rows = data.dataJson;
        }
        this.excelTableData = Array.isArray(rows) ? rows : [];
        this.$vs.notify({
          title: this.$t("tezgahPlanlama.messages.successTitle"),
          text: this.$t("tezgahPlanlama.messages.excelUploadSuccess"),
          color: "success",
          position: "top-center",
        });
      } catch (err) {
        this.$vs.notify({
          title: this.$t("tezgahPlanlama.messages.errorTitle"),
          text:
            (err.response &&
              err.response.data &&
              err.response.data.message) ||
            err.message ||
            this.$t("tezgahPlanlama.messages.apiGeneralError"),
          color: "danger",
          position: "top-center",
        });
      } finally {
        this.$vs.loading.close();
        if (event && event.target) {
          event.target.value = "";
        }
      }
    },
    async isEmriOlusturOnay() {
      if (!this.excelTableModel.length) {
        this.$vs.notify({
          title: this.$t("tezgahPlanlama.messages.errorTitle"),
          text: this.$t("tezgahPlanlama.messages.excelNoData"),
          color: "danger",
          position: "top-center",
        });
        return;
      }
      if (
        this.excelTableModel.some(function (row) {
          return !row.PartCode || !row.Quantity;
        })
      ) {
        this.$vs.notify({
          title: this.$t("tezgahPlanlama.messages.errorTitle"),
          text: this.$t("tezgahPlanlama.messages.excelEmptyRows"),
          color: "danger",
          position: "top-center",
        });
        return;
      }

      var language = localStorage.getItem("locale");
      this.$vs.dialog({
        type: "confirm",
        color: "warning",
        title: this.$t("tezgahPlanlama.messages.confirmTitle"),
        text: this.$t("tezgahPlanlama.messages.jobCreateConfirm"),
        acceptText: this.$t("tezgahPlanlama.dialogs.accept"),
        cancelText: this.$t("tezgahPlanlama.dialogs.cancel"),
        accept: async () => {
          this.$vs.loading();
          var jsonList = {
            list: this.excelTableModel,
          };
          var jsonmodel = {
            JSONMODEL: JSON.stringify(jsonList),
            LNG: language || "tr",
          };
          var jsonconvert = JSON.stringify(jsonmodel);
          var request = {
            FunctionName: "d7kRun",
            MacroName: "D7KSUP0071",
            JsonParams: jsonconvert,
            MacroKey: "TopluIsEmriOlustur",
          };

          await this.$http
            .post("Com/RunMacroWithAuth", request)
            .then((response0) => {
              this.$vs.loading.close();
              var response = JSON.parse(response0.data.data);
              if (response.result === true) {
                var messageHtml = (response.message || "")
                  .replace(/<\/br>/gi, "<br/>")
                  .replace(/<br\s*\/?>/gi, "<br/>");
                this.$vs.dialog({
                  title: this.$t("tezgahPlanlama.messages.successTitle"),
                  text: messageHtml,
                  color: "success",
                  dangerouslyUseHTMLString: true,
                  contentClass: "dialog-preline",
                  acceptText: this.$t("tezgahPlanlama.dialogs.accept"),
                  accept: () => {
                    this.excelTableData = [];
                    if (this.$refs.excelFileInput) {
                      this.$refs.excelFileInput.value = "";
                    }
                  },
                });
              } else {
                this.$vs.dialog({
                  title: this.$t("tezgahPlanlama.messages.errorTitle"),
                  text:
                    response.message ||
                    this.$t("tezgahPlanlama.messages.apiGeneralError"),
                  color: "danger",
                  acceptText: this.$t("tezgahPlanlama.dialogs.accept"),
                  time: 6000,
                });
              }
            })
            .catch((err) => {
              this.$vs.loading.close();
              this.$vs.notify({
                title: this.$t("tezgahPlanlama.messages.errorTitle"),
                text:
                  (err.response &&
                    err.response.data &&
                    err.response.data.message) ||
                  err.message ||
                  this.$t("tezgahPlanlama.messages.apiGeneralError"),
                color: "danger",
                position: "top-center",
              });
            });
        },
      });
    },
    async ListeKaydet() {
      this.$vs.dialog({
        type: "confirm",
        color: "warning",
        title: this.$t("tezgahPlanlama.messages.confirmTitle"),
        text: this.$t(
          "tezgahPlanlama.messages.listSaveConfirmText"
        ),
        acceptText: this.$t("tezgahPlanlama.dialogs.accept"),
        cancelText: this.$t("tezgahPlanlama.dialogs.cancel"),
        accept: async () => {
          var sendRows = [];
          for (var i = 0; i < this.mainRows.length; i++) {
            var row = {
              JOBNO: this.mainRows[i].JOBNO,
              MPSNO: this.mainRows[i].MPSNO,
              DURUM: this.mainRows[i].DURUM,
              SIRA: this.mainRows[i].SATIRNO,
            };
            sendRows.push(row);
          }

          this.$vs.loading();

          this.kriterler1 = {
            metin1: JSON.stringify(sendRows),
            metin2: this.selectedTezgah,
            queryKey: "TezgahPlanlamaPlanKaydet",
          };

          await this.$http
            .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
            .then(async (response) => {
              this.$vs.loading.close();
              if (response.status == 200) {
                var satirlar = JSON.parse(response.data.data.dataJson);
                if (satirlar.length > 0) {
                  var cevap = satirlar[0];
                  if (cevap.SONUC == 0) {
                    this.$vs.notify({
                      title: this.$t(
                        "tezgahPlanlama.messages.errorTitle"
                      ),
                      text: cevap.ACIKLAMA,
                      color: "danger",
                      position: "top-center",
                    });
                    return;
                  } else if (cevap.SONUC == 1) {
                    this.$vs.notify({
                      title: this.$t(
                        "tezgahPlanlama.messages.successTitle"
                      ),
                      text: this.$t(
                        "tezgahPlanlama.messages.listSaveSuccess"
                      ),
                      color: "success",
                      position: "top-center",
                    });
                    this.mainRows = [];
                    this.detayRows = [];
                    this.detaySelected = null;
                    this.isEmri = {
                      statu: "",
                      baslangicTarih: "",
                      bitisTarih: "",
                      parcaKod: "",
                      ayniGrup: false,
                    };
                    await this.listele();
                  } else {
                    this.$vs.notify({
                      title: this.$t(
                        "tezgahPlanlama.messages.errorTitle"
                      ),
                      text: this.$t(
                        "tezgahPlanlama.messages.unexpectedError"
                      ),
                      color: "danger",
                      position: "top-center",
                    });
                    return;
                  }
                }
              }
            })
            .catch((error) => {
              this.$vs.loading.close();
              this.$vs.notify({
                title: this.$t("tezgahPlanlama.messages.errorTitle"),
                text:
                  (error.response &&
                    error.response.data &&
                    error.response.data.Message) ||
                  this.$t("tezgahPlanlama.messages.apiGeneralError"),
                color: "red",
                position: "top-center",
              });
            });
        },
      });
    },
    onDetaySelectionChanged(e) {
      this.detaySelected =
        e && e.selectedRowsData && e.selectedRowsData.length
          ? e.selectedRowsData[0]
          : null;
    },
    onDetayRowSelected(selection) {
      this.detaySelected = selection && selection.length ? selection[0] : null;
    },
    async refreshMainGrid() {
      try {
        await this.$nextTick();
        var grid = this.$refs.grid && this.$refs.grid.instance;
        if (!grid) return;
        grid.refresh();
        grid.updateDimensions();
      } catch {}
    },
    onBtMove(e) {
      // yalnızca DURUM==0 olanlar sürüklenebilsin (tip dönüşümü ile)
      var itm = e.draggedContext && e.draggedContext.element;
      return itm && Number(itm.DURUM) === 0;
    },
    onBtEnd() {
      // sadece DURUM==0 olanları sıraya göre 1..N yap, diğerleri rezervli
      var reserved = new Set(
        (this.mainRows || [])
          .filter((r) => r.DURUM !== 0)
          .map((r) => Number(r.SATIRNO))
          .filter((n) => !isNaN(n))
      );
      var zeros = (this.mainRows || []).filter((r) => r.DURUM === 0);
      var next = 1;
      for (var i = 0; i < zeros.length; i++) {
        while (reserved.has(next)) next++;
        zeros[i].SATIRNO = next++;
      }
    },
    async onGuncelleNot() {
      this.$vs.dialog({
        type: "confirm",
        color: "warning",
        title: this.$t("tezgahPlanlama.messages.noteUpdateTitle"),
        text: this.$t("tezgahPlanlama.messages.noteUpdateText"),
        acceptText: this.$t("tezgahPlanlama.dialogs.accept"),
        cancelText: this.$t("tezgahPlanlama.dialogs.cancel"),
        accept: async () => {
          this.$vs.loading();
          this.kriterler1 = {
            metin1: this.selectedTezgah,
            metin2: this.selectedActionRow.EVRAKNO,
            metin3: this.yeniNot,
            queryKey: "TezgahPlanlamaMpsNotKaydet",
          };
          await this.$http
            .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
            .then((response) => {
              this.$vs.loading.close();
              if (response.status == 200) {
                // Güncelleme başarılı → kaynak satırı güncelle
                var original = this.selectedActionOriginalRow;
                if (original) {
                  original.ACK = this.yeniNot;
                }
                this.$vs.notify({
                  title: this.$t(
                    "tezgahPlanlama.messages.successTitle"
                  ),
                  text: this.$t(
                    "tezgahPlanlama.messages.noteUpdateSuccess"
                  ),
                  color: "success",
                  position: "top-center",
                });
                this.miktarPopup = false;
              }
            })
            .catch((error) => {
              this.$vs.loading.close();
              this.$vs.notify({
                title: this.$t("tezgahPlanlama.messages.errorTitle"),
                text:
                  (error.response &&
                    error.response.data &&
                    error.response.data.Message) ||
                  this.$t("tezgahPlanlama.messages.apiGeneralError"),
                color: "red",
                position: "top-center",
              });
            });
        },
      });
    },
    async onGuncelleClick() {
      if (!this.selectedActionRow) return;
      if (this.yeniMiktar == null || this.yeniMiktar == "") {
        this.$vs.notify({
          title: this.$t("tezgahPlanlama.messages.errorTitle"),
          text: this.$t("tezgahPlanlama.messages.quantityEmpty"),
          color: "danger",
          position: "top-center",
        });
        return;
      }
      this.$vs.dialog({
        type: "confirm",
        color: "warning",
        title: this.$t("tezgahPlanlama.messages.confirmTitle"),
        text: this.$t(
          "tezgahPlanlama.messages.quantityUpdateConfirm"
        ),
        acceptText: this.$t("tezgahPlanlama.dialogs.accept"),
        cancelText: this.$t("tezgahPlanlama.dialogs.cancel"),
        accept: async () => {
          this.$vs.loading();
          this.kriterler1 = {
            metin1: this.selectedActionRow.EVRAKNO,
            metin2: this.yeniMiktar.toString(),
            metin3: this.selectedActionRow.URTMIK.toString(),
            queryKey: "TezgahPlanlamaMiktarGuncelle",
          };
          await this.$http
            .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
            .then((response) => {
              this.$vs.loading.close();
              if (response.status == 200) {
                var satirlar = JSON.parse(response.data.data.dataJson);
                if (satirlar.length > 0) {
                  var cevap = satirlar[0];
                  if (cevap.SONUC == 1) {
                    // Güncelleme başarılı → kaynak satırı güncelle
                    var original = this.selectedActionOriginalRow;
                    if (original) {
                      var newMps = Number(this.yeniMiktar);
                      var urt = Number(
                        original.URTMIK || this.selectedActionRow.URTMIK || 0
                      );
                      var newBak = newMps - urt;
                      original.MPSMIK = newMps;
                      original.BAK = newBak;
                    }
                    this.$vs.notify({
                      title: this.$t(
                        "tezgahPlanlama.messages.successTitle"
                      ),
                      text: this.$t(
                        "tezgahPlanlama.messages.quantityUpdateSuccess"
                      ),
                      color: "success",
                      position: "top-center",
                    });
                    this.miktarPopup = false;
                  } else {
                    this.$vs.notify({
                      title: this.$t(
                        "tezgahPlanlama.messages.errorTitle"
                      ),
                      text: cevap.ACIKLAMA,
                      color: "danger",
                      position: "top-center",
                    });
                    return;
                  }
                }
              }
            })
            .catch((error) => {
              this.$vs.loading.close();
              this.$vs.notify({
                title: this.$t("tezgahPlanlama.messages.errorTitle"),
                text:
                  (error.response &&
                    error.response.data &&
                    error.response.data.Message) ||
                  this.$t("tezgahPlanlama.messages.apiGeneralError"),
                color: "red",
                position: "top-center",
              });
            });
        },
      });
    },
    async islemTiklandi(row) {
      // Kaynağı ve orijinal referansı tut
      this.yeniNot = "";
      this.yeniMiktar = 0;
      this.selectedActionOriginalRow = row;
      this.selectedActionSource =
        this.mainRows && this.mainRows.indexOf(row) !== -1 ? "main" : "detay";
      this.kriterler1 = {
        metin1: row.MPSNO,
        queryKey: "TezgahPlanlamaMiktarAc",
      };
      await this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then((response) => {
          this.$vs.loading.close();
          if (response.status == 200) {
            var satirlar = JSON.parse(response.data.data.dataJson);
            if (satirlar.length > 0) {
              this.selectedActionRow = satirlar[0];
              this.miktarPopup = true;
            }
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
    deleteMainRow(item) {
      if (!item || Number(item.DURUM) !== 0) return;
      this.$vs.dialog({
        type: "confirm",
        color: "danger",
        title: this.$t("tezgahPlanlama.messages.deleteConfirmTitle"),
        text: this.$t("tezgahPlanlama.messages.rowTransferConfirm"),
        acceptText: this.$t("tezgahPlanlama.dialogs.accept"),
        cancelText: this.$t("tezgahPlanlama.dialogs.cancel"),
        accept: () => {
          // Satırı düşür
          var rows = Array.isArray(this.mainRows) ? this.mainRows.slice() : [];
          var idx = rows.indexOf(item);
          if (idx >= 0) rows.splice(idx, 1);
          this.mainRows = rows;

          // Kalan DURUM==0 için SATIRNO yeniden ata, rezervleri atla
          var reserved = new Set(
            (this.mainRows || [])
              .filter((r) => r.DURUM !== 0)
              .map((r) => Number(r.SATIRNO))
              .filter((n) => !isNaN(n))
          );
          var zeros = (this.mainRows || []).filter((r) => r.DURUM === 0);
          var next = 1;
          for (var i = 0; i < zeros.length; i++) {
            while (reserved.has(next)) next++;
            zeros[i].SATIRNO = next++;
          }
        },
      });
    },

    async secileniAktar() {
      // TezgahPlanlamaMpsAktar
      this.$vs.loading();
      this.kriterler1 = {
        metin1: this.selectedTezgah,
        metin2: this.detaySelected.MPSNO,
        metin3: this.detaySelected.JOBNO,
        queryKey: "TezgahPlanlamaMpsAktar",
      };
      await this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then(async (response) => {
          this.$vs.loading.close();
          if (response.status == 200) {
            var satirlar = JSON.parse(response.data.data.dataJson);
            if (satirlar.length > 0) {
              var cevap = satirlar[0];
              if (cevap.SONUC == 1) {
                this.$vs.notify({
                  title: this.$t("tezgahPlanlama.messages.successTitle"),
                  text: this.$t("tezgahPlanlama.messages.rowTransferOk"),
                  color: "success",
                  position: "top-center",
                });
                try {
                  var row = this.detaySelected;
                  if (!row) return;

                  this.$vs.dialog({
                    type: "confirm",
                    color: "warning",
                    title: this.$t("tezgahPlanlama.messages.transferTitle"),
                    text: this.$t(
                      "tezgahPlanlama.messages.rowTransferConfirm"
                    ),
                    acceptText: this.$t(
                      "tezgahPlanlama.dialogs.accept"
                    ),
                    cancelText: this.$t(
                      "tezgahPlanlama.dialogs.cancel"
                    ),
                    accept: async () => {
                      // Ana liste: mainRows üzerinde çalış
                      var mainRows = Array.isArray(this.mainRows)
                        ? this.mainRows.slice()
                        : [];
                      var exists = mainRows.some(
                        (r) => String(r.MPSNO) === String(row.MPSNO)
                      );
                      if (!exists) {
                        var currentMax = 0;
                        for (var i = 0; i < mainRows.length; i++) {
                          var n = Number(mainRows[i].SATIRNO);
                          if (!isNaN(n) && n > currentMax) currentMax = n;
                        }
                        var copy = { ...row };
                        copy.__key = `new-${Date.now()}-${Math.random()}`;
                        copy.SATIRNO = Number(currentMax) + 1;
                        // Aktarılan kayıt mutlaka sürüklenebilir olmalı
                        copy.DURUM = 0;
                        mainRows.push(copy);
                        this.mainRows = mainRows;
                      }

                      // Detay listesinden kaldır
                      var detayRows = Array.isArray(this.detayRows)
                        ? this.detayRows.slice()
                        : [];
                      var idx = detayRows.findIndex(
                        (r) =>
                          r === row ||
                          (String(r.MPSNO) === String(row.MPSNO) &&
                            String(r.JOBNO || "") === String(row.JOBNO || ""))
                      );
                      if (idx >= 0) {
                        detayRows.splice(idx, 1);
                        this.detayRows = detayRows;
                      }

                      this.detaySelected = null;
                    },
                  });
                } catch (e) {}
              } else {
                this.$vs.notify({
                  title: this.$t("tezgahPlanlama.messages.errorTitle"),
                  text: cevap.ACIKLAMA,
                  color: "danger",
                  position: "top-center",
                });
                return;
              }
            }
          }
        })
        .catch((error) => {
          this.$vs.loading.close();
          this.$vs.notify({
            title: this.$t("tezgahPlanlama.messages.errorTitle"),
            text:
              (error.response &&
                error.response.data &&
                error.response.data.Message) ||
              this.$t("tezgahPlanlama.messages.apiGeneralError"),
            color: "red",
            position: "top-center",
          });
        });
    },
    async detayListele() {
      // en az 1 tane kriter seçilmeli
      if (
        this.isEmri.statu == "" &&
        this.isEmri.baslangicTarih == "" &&
        this.isEmri.bitisTarih == "" &&
        this.isEmri.parcaKod == ""
      ) {
        this.$vs.notify({
          title: this.$t("tezgahPlanlama.messages.errorTitle"),
          text: this.$t("tezgahPlanlama.messages.minOneCriteria"),
          color: "danger",
          position: "top-center",
        });
        return;
      }
      this.$vs.loading();
      this.kriterler1 = {
        metin1: this.selectedTezgah,
        metin2: this.isEmri.ayniGrup ? "1" : "0", // false 0 true 1
        metin3: this.isEmri.statu == "" ? null : this.isEmri.statu,
        metin4:
          this.isEmri.baslangicTarih == ""
            ? null
            : moment(this.isEmri.baslangicTarih).format("YYYY/MM/DD"),
        metin5:
          this.isEmri.bitisTarih == ""
            ? null
            : moment(this.isEmri.bitisTarih).format("YYYY/MM/DD"),
        metin6: this.isEmri.parcaKod == "" ? null : this.isEmri.parcaKod,
        queryKey: "TezgahPlanlamaMpsList",
      };
      await this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then(async (response) => {
          this.$vs.loading.close();
          if (response.status == 200) {
            var satirlar = JSON.parse(response.data.data.dataJson);
            this.detayDataSource = new DataSource({
              store: new ArrayStore({
                data: satirlar,
              }),
            });
            this.detayRows = satirlar;
            this.dataSource.reload();
          }
        })
        .catch((error) => {
          this.$vs.loading.close();
          this.$vs.notify({
            title: this.$t("tezgahPlanlama.messages.errorTitle"),
            text:
              (error.response &&
                error.response.data &&
                error.response.data.Message) ||
              this.$t("tezgahPlanlama.messages.apiGeneralError"),
            color: "red",
            position: "top-center",
          });
        });
    },
    async isEmriListele() {
      if (this.selectedTezgah == null || this.selectedTezgah == "") {
        this.$vs.notify({
          title: this.$t("tezgahPlanlama.messages.errorTitle"),
          text: this.$t("tezgahPlanlama.messages.machineNotSelected"),
          color: "danger",
          position: "top-center",
        });
        return;
      }
      this.activeTabIndex = 1;
    },
    async listele() {
      this.$vs.loading();

      this.kriterler1 = {
        metin1: this.selectedTezgah,
        queryKey: "TezgahPlanlamaIsListesi",
      };
      await this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then((response) => {
          this.$vs.loading.close();
          if (response.status == 200) {
            var satirlar = JSON.parse(response.data.data.dataJson);
            console.log(satirlar);
            // Sadece DURUM=0 satırlar için seçenek sayısı
            var countZero = satirlar.filter((x) => x.DURUM === 0).length;
            this.satirNoOptions = Array.from(
              { length: countZero },
              (_, i) => i + 1
            );
            this.dataSource = new DataSource({
              store: new ArrayStore({
                data: satirlar,
              }),
            });
            this.mainRows = satirlar;
            this.$nextTick(() => {
              this.refreshMainGrid();
            });
          }
        })
        .catch((error) => {
          this.$vs.loading.close();
          this.$vs.notify({
            title: this.$t("tezgahPlanlama.messages.errorTitle"),
            text:
              (error.response &&
                error.response.data &&
                error.response.data.Message) ||
              this.$t("tezgahPlanlama.messages.apiGeneralError"),
            color: "red",
            position: "top-center",
          });
        });
    },
    async tezgahListesiGetir() {
      this.$vs.loading();

      this.kriterler1 = {
        queryKey: "TezgahListesiGetir",
      };
      await this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then((response) => {
          this.$vs.loading.close();
          if (response.status == 200) {
            var satirlar = JSON.parse(response.data.data.dataJson);

            this.tezgahlar = satirlar;
          }
        })
        .catch((error) => {
          this.$vs.loading.close();
          this.$vs.notify({
            title: this.$t("tezgahPlanlama.messages.errorTitle"),
            text:
              (error.response &&
                error.response.data &&
                error.response.data.Message) ||
              this.$t("tezgahPlanlama.messages.apiGeneralError"),
            color: "red",
            position: "top-center",
          });
        });
    },
    onDragStart(e) {
      if (!e || !e.itemData) return;
      if (e.itemData.DURUM !== 0) e.cancel = true;
    },
    onReorder(e) {
      try {
        var grid = this.$refs.grid && this.$refs.grid.instance;
        var ds = this.dataSource && this.dataSource.store();
        if (!grid || !ds) return;
        var allVisible = grid.getVisibleRows().map((r) => r.data);
        var zeroVisible = allVisible.filter((r) => r && r.DURUM === 0);
        var fromItem = e.itemData;
        if (!fromItem || fromItem.DURUM !== 0) return;
        var fromIdx = zeroVisible.indexOf(fromItem);
        if (fromIdx < 0) return;
        var toIdxZero = allVisible
          .slice(0, Math.min(e.toIndex, allVisible.length))
          .filter((r) => r && r.DURUM === 0).length;
        // dropping above target; adjust index when moving downward
        if (e.toIndex > e.fromIndex) toIdxZero = Math.max(0, toIdxZero - 1);

        var rows = ds._array ? ds._array.slice() : [];
        var groupZero = rows
          .filter((r) => r.DURUM === 0)
          .sort((a, b) => (a.SATIRNO || 0) - (b.SATIRNO || 0));
        var other = rows.filter((r) => r.DURUM !== 0);
        var currentIdx = groupZero.indexOf(fromItem);
        if (currentIdx < 0) return;
        var item = groupZero.splice(currentIdx, 1)[0];
        var target = Math.max(0, Math.min(groupZero.length, toIdxZero));
        groupZero.splice(target, 0, item);
        // Re-number DURUM=0 rows skipping numbers already used by DURUM!=0
        var reserved = new Set(
          other.map((r) => Number(r.SATIRNO)).filter((n) => !isNaN(n))
        );
        var nextNum = 1;
        for (var i = 0; i < groupZero.length; i++) {
          while (reserved.has(nextNum)) nextNum++;
          groupZero[i].SATIRNO = nextNum++;
        }
        var newRows = other.concat(groupZero);
        this.dataSource = new DataSource({
          store: new ArrayStore({ data: newRows }),
        });
        this.refreshMainGrid();
      } catch {}
    },
  },
  created() {
    if (this.$i18n && tezgahPlanlamaMessages) {
      Object.keys(tezgahPlanlamaMessages).forEach((locale) => {
        this.$i18n.mergeLocaleMessage(
          locale,
          tezgahPlanlamaMessages[locale]
        );
      });
    }
    this.tezgahListesiGetir();
  },
};
</script>

<style>
.disabled-tab {
  pointer-events: none !important;

  cursor: not-allowed;
}
.vr-cols thead th,
.vr-cols tbody td {
  border-right: 1px solid #e0e0e0 !important;
}
.vr-cols thead th {
  background-color: #343a40 !important;
  color: #ffffff !important;
  font-size: 14px !important;
  padding-top: 10px !important;
  padding-bottom: 10px !important;
}
.vr-cols thead th:last-child,
.vr-cols tbody td:last-child {
  border-right: none !important;
}
/* Satır yüksekliği/padding */
.vr-cols tbody tr {
  height: 44px;
}
.vr-cols tbody td {
  padding-top: 10px !important;
  padding-bottom: 10px !important;
}
</style>
