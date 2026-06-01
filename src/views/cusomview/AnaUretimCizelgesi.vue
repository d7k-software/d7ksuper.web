<template>
  <div>
    <b-tabs v-model="activeTabIndex">
      <b-tab :title="$t('tezgahPlanlama.tabs.mpsMain')">
        <div class="vx-row mt-3">
          <div class="vx-col w-full lg:w-3/12">
            <vs-select
              autocomplete
              class="w-full"
              :label="$t('tezgahPlanlama.labels.machines')"
              v-model="requestModel.tezgahKodu"
            >
              <vs-select-item
                :key="index"
                :value="item.KOD"
                :text="item.KOD + ' - ' + item.AD"
                v-for="(item, index) in tezgahlar"
              />
            </vs-select>
          </div>
          <div class="vx-col w-full lg:w-5/12">
            <small>{{ $t("tezgahPlanlama.labels.date") }}</small>
            <div class="vx-row mt-2">
              <div class="vx-col w-full lg:w-5/12">
                <datepicker
                  v-model="requestModel.baslangicTarih"
                  :language="languages.tr"
                  :format="format"
                  monday-first
                ></datepicker>
              </div>
              <div
                class="vx-col w-full lg:w-1/12"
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
                  v-model="requestModel.bitisTarih"
                  :language="languages.tr"
                  :format="format"
                  monday-first
                ></datepicker>
              </div>
            </div>
          </div>
          <div class="vx-col w-full lg:w-2/12 mt-2">
            <vs-button
              class="w-full mt-6"
              color="success"
              @click="mpsMainListele"
            >
              {{ $t("tezgahPlanlama.buttons.list") }}
            </vs-button>
          </div>
        </div>
        <div class="vx-row mt-3">
          <div class="vx-col w-full">
            <div class="mps-grid-wrapper">
              <DxDataGrid
                id="gridContainer"
                ref="mpsGrid"
                :data-source="gridRows"
                :show-borders="true"
                :remote-operations="false"
                column-resizing-mode="widget"
                :column-min-width="50"
                :column-auto-width="false"
                :word-wrap-enabled="false"
                :allow-column-reordering="false"
                :allow-column-resizing="true"
                :hover-state-enabled="true"
                :row-alternation-enabled="true"
                :show-row-lines="true"
                height="60vh"
                @cell-prepared="onCellPrepared"
                @exporting="onExporting"
              >
                <DxPaging :enabled="false" />
                <DxScrolling mode="standard" show-scrollbar="always" />
                <DxColumnFixing :enabled="true" />
                <DxExport :enabled="true" :allow-export-selected-data="false" />
                <DxToolbar>
                  <DxItem name="exportButton" />
                </DxToolbar>

                <DxColumn
                  data-field="PartCode"
                  :caption="$t('tezgahPlanlama.labels.partCode')"
                  :fixed="true"
                  fixed-position="left"
                  :min-width="220"
                />
                <DxColumn
                  data-field="WorkStation"
                  :caption="$t('tezgahPlanlama.labels.workStation')"
                  :fixed="true"
                  fixed-position="left"
                  :min-width="120"
                />

                <DxColumn
                  v-for="d in mpsDates"
                  :key="`d-${d}`"
                  :caption="d"
                  alignment="center"
                >
                  <DxColumn
                    v-for="s in mpsShiftsByDate[d]"
                    :key="`d-${d}-s-${s}`"
                    :caption="s"
                    alignment="center"
                  >
                    <DxColumn
                      :data-field="fieldKey(d, s, 'PlanQty')"
                      :caption="$t('tezgahPlanlama.grid.plan')"
                      dataType="number"
                      format="#,##0"
                      alignment="right"
                      :min-width="90"
                    />
                    <DxColumn
                      :data-field="fieldKey(d, s, 'ActualQty')"
                      :caption="$t('tezgahPlanlama.grid.actual')"
                      dataType="number"
                      format="#,##0"
                      alignment="right"
                      :min-width="90"
                    />
                    <DxColumn
                      :data-field="fieldKey(d, s, 'Pct')"
                      :caption="$t('tezgahPlanlama.grid.pct')"
                      dataType="number"
                      format="#0'%'"
                      alignment="right"
                      :min-width="110"
                    />
                  </DxColumn>
                </DxColumn>
              </DxDataGrid>
            </div>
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
            <div
              class="excel-preview-scroll"
              style="height: 60vh; overflow: auto"
            >
              <table class="table table-sm vr-cols" style="width: 100%">
                <thead>
                  <tr>
                    <th
                      v-for="col in excelTableColumns"
                      :key="col"
                      style="min-width: 100px"
                    >
                      {{ excelColumnCaption(col) }}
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
      <b-tab :title="$t('tezgahPlanlama.tabs.workOrderClose')">
        <div
          class="vx-row mt-4 justify-center"
          style="height: 60vh; overflow: auto"
        >
          <div class="vx-col w-full lg:w-6/12 xl:w-6/12">
            <div
              class="p-4"
              style="border: 1px solid #e5e7eb; border-radius: 10px"
            >
              <div class="flex items-center py-2">
                <div class="pr-4 flex-1"></div>
                <div
                  class="pl-4 flex-1 flex flex-wrap justify-start"
                  style="border-left: 1px solid #e5e7eb; gap: 12px"
                >
                  <vs-radio
                    color="primary"
                    v-model="isEmriKapaRequest.kriter8"
                    vs-value="S"
                  >
                    {{ $t("tezgahPlanlama.workOrderClose.filters.pres") }}
                  </vs-radio>
                  <vs-radio
                    color="primary"
                    v-model="isEmriKapaRequest.kriter8"
                    vs-value="P"
                  >
                    PRP
                  </vs-radio>
                  <vs-radio
                    color="primary"
                    v-model="isEmriKapaRequest.kriter8"
                    vs-value="W"
                  >
                    {{ $t("tezgahPlanlama.workOrderClose.filters.kaynak") }}
                  </vs-radio>
                </div>
              </div>

              <div class="flex items-center py-2">
                <div class="pr-4 flex-1 text-right">
                  <strong>{{
                    $t("tezgahPlanlama.workOrderClose.labels.closeAll")
                  }}</strong>
                </div>
                <div
                  class="pl-4 flex-1"
                  style="
                    border-left: 1px solid #e5e7eb;
                    display: flex;
                    justify-content: flex-start;
                  "
                >
                  <vs-checkbox v-model="isEmriKapaRequest.tum" />
                </div>
              </div>

              <div class="flex items-center py-2">
                <div class="pr-4 flex-1 text-right">
                  <strong>{{
                    $t("tezgahPlanlama.workOrderClose.labels.closePast")
                  }}</strong>
                </div>
                <div
                  class="pl-4 flex-1"
                  style="
                    border-left: 1px solid #e5e7eb;
                    display: flex;
                    justify-content: flex-start;
                  "
                >
                  <vs-checkbox v-model="isEmriKapaRequest.gecmis" />
                </div>
              </div>

              <div class="flex items-center py-2">
                <div class="pr-4 flex-1 text-right">
                  <strong>{{
                    $t("tezgahPlanlama.workOrderClose.labels.closeFromDate")
                  }}</strong>
                </div>
                <div class="pl-4 flex-1" style="border-left: 1px solid #e5e7eb">
                  <Datepicker
                    v-model="isEmriKapaRequest.baslangicTarih"
                    :language="languages[$i18n.locale]"
                    :format="format"
                    :monday-first="true"
                    class="w-full"
                  />
                </div>
              </div>

              <div class="flex items-center py-2">
                <div class="pr-4 flex-1 text-right">
                  <strong>{{
                    $t("tezgahPlanlama.workOrderClose.labels.closeTodayShifts")
                  }}</strong>
                </div>
                <div
                  class="pl-4 flex-1 flex flex-wrap justify-start"
                  style="border-left: 1px solid #e5e7eb"
                >
                  <vs-checkbox
                    class="mr-2"
                    v-model="isEmriKapaRequest.vardiyaS1"
                    >S1</vs-checkbox
                  >
                  <vs-checkbox
                    class="mr-2"
                    v-model="isEmriKapaRequest.vardiyaS2"
                    >S2</vs-checkbox
                  >
                  <vs-checkbox v-model="isEmriKapaRequest.vardiyaS3"
                    >S3</vs-checkbox
                  >
                </div>
              </div>

              <div class="flex items-center py-2">
                <div class="pr-4 flex-1 text-right">
                  <strong>{{
                    $t("tezgahPlanlama.workOrderClose.labels.closeSingle")
                  }}</strong>
                </div>
                <div class="pl-4 flex-1" style="border-left: 1px solid #e5e7eb">
                  <vs-select
                    autocomplete
                    class="w-full"
                    v-model="isEmriKapaRequest.isEmriNo"
                    :placeholder="
                      $t(
                        'tezgahPlanlama.workOrderClose.placeholders.selectWorkOrder'
                      )
                    "
                  >
                    <vs-select-item
                      :key="index"
                      :value="item.EVRAKNO"
                      :text="item.EVRAKNO + ' - ' + item.KOD"
                      v-for="(item, index) in acikIsEmriListesi"
                    />
                  </vs-select>
                </div>
              </div>

              <div class="flex items-center pt-4">
                <div class="pr-4 flex-1"></div>
                <div
                  class="pl-4 flex-1 flex justify-start"
                  style="border-left: 1px solid #e5e7eb; gap: 10px"
                >
                  <vs-button color="warning" @click="onIsEmriKapaReset">
                    {{ $t("tezgahPlanlama.buttons.clear") }}
                  </vs-button>
                  <vs-button
                    class="w-full"
                    color="primary"
                    @click="onIsEmriKapaSubmit"
                  >
                    {{ $t("tezgahPlanlama.buttons.closeWorkOrders") }}
                  </vs-button>
                </div>
              </div>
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
            <strong>{{ $t("tezgahPlanlama.popup.fields.evrakNo") }}</strong>
          </div>
          <div class="vx-col w-full lg:w-8/12">
            {{ selectedActionRow.EVRAKNO }}
          </div>
        </div>
        <div class="vx-row mt-2">
          <div class="vx-col w-full lg:w-4/12">
            <strong>{{ $t("tezgahPlanlama.popup.fields.mpsMik") }}</strong>
          </div>
          <div class="vx-col w-full lg:w-8/12">
            {{ selectedActionRow.MPSMIK }}
          </div>
        </div>
        <div class="vx-row mt-2">
          <div class="vx-col w-full lg:w-4/12">
            <strong>{{ $t("tezgahPlanlama.popup.fields.urtMik") }}</strong>
          </div>
          <div class="vx-col w-full lg:w-8/12">
            {{ selectedActionRow.URTMIK }}
          </div>
        </div>
        <div class="vx-row mt-2">
          <div class="vx-col w-full lg:w-4/12">
            <strong>{{ $t("tezgahPlanlama.popup.fields.bak") }}</strong>
          </div>
          <div class="vx-col w-full lg:w-8/12">{{ selectedActionRow.BAK }}</div>
        </div>
        <div class="vx-row mt-2">
          <div class="vx-col w-full lg:w-4/12">
            <strong>{{ $t("tezgahPlanlama.popup.fields.oran") }}</strong>
          </div>
          <div class="vx-col w-full lg:w-8/12">
            {{ selectedActionRow.ORAN }}
          </div>
        </div>
        <div class="vx-row mt-4">
          <div class="vx-col w-full lg:w-4/12">
            <strong>{{ $t("tezgahPlanlama.labels.newQuantity") }}</strong>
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
            <strong>{{ $t("tezgahPlanlama.labels.newNote") }}</strong>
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
import { BTabs, BTab } from "bootstrap-vue";
import * as lang from "vuejs-datepicker/src/locale";
import Datepicker from "vuejs-datepicker";
import {
  DxDataGrid,
  DxColumn,
  DxPaging,
  DxScrolling,
  DxColumnFixing,
  DxExport,
  DxToolbar,
  DxItem,
} from "devextreme-vue/data-grid";
import { exportDataGrid } from "devextreme/excel_exporter";
import ExcelJS from "exceljs";
import saveAs from "file-saver";
import moment from "moment";
import tezgahPlanlamaMessages from "@/views/Languages/TezgahPlanlama.js";
export default {
  components: {
    BTabs,
    BTab,
    Datepicker,
    DxDataGrid,
    DxColumn,
    DxPaging,
    DxScrolling,
    DxColumnFixing,
    DxExport,
    DxToolbar,
    DxItem,
    moment,
  },
  data() {
    return {
      languages: lang,
      format: "dd/MM/yyyy",
      activeTabIndex: 0,
      tezgahlar: [],
      requestModel: {
        tezgahKodu: null,
        baslangicTarih: new Date(),
        bitisTarih: new Date(),
      },
      isEmriKapaRequest: {
        kriter8: null,
        tum: false,
        gecmis: false,
        baslangicTarih: null,
        vardiyaS1: false,
        vardiyaS2: false,
        vardiyaS3: false,
        isEmriNo: null,
        isEmriNoOptions: [],
      },
      mpsRawRows: [],
      gridRows: [],
      selectedActionRow: null,
      miktarPopup: false,
      yeniMiktar: null,
      yeniNot: "",
      excelTableData: [],
      acikIsEmriListesi: [],
    };
  },
  computed: {
    excelTableColumns() {
      if (!this.excelTableData || !this.excelTableData.length) return [];
      return Object.keys(this.excelTableData[0]);
    },
    mpsDates() {
      var dates = (this.mpsRawRows || [])
        .map((r) => (r && r.PlnDate ? String(r.PlnDate) : ""))
        .filter((x) => x);
      // Unique + sorted (YYYY/MM/DD)
      return Array.from(new Set(dates)).sort();
    },
    mpsShiftsByDate() {
      var map = {};
      for (var i = 0; i < (this.mpsRawRows || []).length; i++) {
        var r = this.mpsRawRows[i];
        if (!r || !r.PlnDate) continue;
        var d = String(r.PlnDate);
        var s = r.Shf == null ? "" : String(r.Shf);
        if (!s) continue;
        if (!map[d]) map[d] = new Set();
        map[d].add(s);
      }
      // stabilize order S1,S2,S3 if present, otherwise alpha
      var out = {};
      var pref = ["S1", "S2", "S3"];
      Object.keys(map).forEach((d) => {
        var arr = Array.from(map[d]);
        arr.sort((a, b) => {
          var ia = pref.indexOf(a);
          var ib = pref.indexOf(b);
          if (ia === -1 && ib === -1) return a.localeCompare(b);
          if (ia === -1) return 1;
          if (ib === -1) return -1;
          return ia - ib;
        });
        out[d] = arr;
      });
      // ensure every date key exists even if empty
      for (var i2 = 0; i2 < this.mpsDates.length; i2++) {
        var dd = this.mpsDates[i2];
        if (!out[dd]) out[dd] = ["S1", "S2", "S3"];
      }
      return out;
    },
  },
  methods: {
    async AcikIsEmriListesiGetir() {
      this.$vs.loading();

      this.kriterler1 = {
        queryKey: "AcikIsemriList",
      };
      await this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then((response) => {
          this.$vs.loading.close();
          if (response.status == 200) {
            var satirlar = JSON.parse(response.data.data.dataJson);
            this.acikIsEmriListesi = satirlar;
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
    onIsEmriKapaSubmit() {
      var kriter8 = this.isEmriKapaRequest && this.isEmriKapaRequest.kriter8;
      if (!kriter8 || !["S", "P", "W"].includes(kriter8)) {
        this.$vs.notify({
          title: this.$t("tezgahPlanlama.messages.errorTitle"),
          text: this.$t(
            "tezgahPlanlama.workOrderClose.messages.sectionRequired"
          ),
          color: "danger",
          position: "top-center",
        });
        return;
      }

      this.$vs.dialog({
        type: "confirm",
        color: "danger",
        title: this.$t("tezgahPlanlama.workOrderClose.dialogs.confirmTitle"),
        text: this.$t("tezgahPlanlama.workOrderClose.dialogs.confirmText"),
        acceptText: this.$t("tezgahPlanlama.workOrderClose.dialogs.acceptText"),
        cancelText: this.$t("tezgahPlanlama.workOrderClose.dialogs.cancelText"),
        accept: async () => {
          await this.isEmriKapaExecute();
        },
      });
    },
    async isEmriKapaExecute() {
      this.$vs.loading();

      var req = this.isEmriKapaRequest || {};
      var tarih = req.baslangicTarih
        ? moment(req.baslangicTarih).format("YYYY/MM/DD")
        : null;
      var isEmriNo =
        req.isEmriNo == null || req.isEmriNo === ""
          ? null
          : String(req.isEmriNo);

      this.kriterler1 = {
        metin1: (req.tum ? 1 : 0).toString(),
        metin2: (req.gecmis ? 1 : 0).toString(),
        metin3: tarih,
        metin4: (req.vardiyaS1 ? 1 : 0).toString(),
        metin5: (req.vardiyaS2 ? 1 : 0).toString(),
        metin6: (req.vardiyaS3 ? 1 : 0).toString(),
        metin7: isEmriNo,
        metin8: req.kriter8.toString(),
        queryKey: "IsemriKapama",
      };

      await this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then(async (response) => {
          this.$vs.loading.close();
          if (response && response.status == 200) {
            var satirlar = [];
            try {
              satirlar = JSON.parse(
                response && response.data && response.data.data
                  ? response.data.data.dataJson
                  : "[]"
              );
            } catch (e) {
              satirlar = [];
            }

            if (Array.isArray(satirlar) && satirlar.length > 0 && satirlar[0]) {
              var cevap = satirlar[0];
              if (cevap.SONUC === 1 || cevap.SONUC === "1") {
                this.$vs.notify({
                  title: this.$t("tezgahPlanlama.messages.successTitle"),
                  text: (
                    cevap.ACIKLAMA || "İş emri kapama işlemi tamamlandı."
                  ).toString(),
                  color: "success",
                  position: "top-center",
                });
              } else if (cevap.SONUC === 0 || cevap.SONUC === "0") {
                this.$vs.notify({
                  title: this.$t("tezgahPlanlama.messages.errorTitle"),
                  text: (
                    cevap.ACIKLAMA || "İş emri kapama işlemi başarısız."
                  ).toString(),
                  color: "danger",
                  position: "top-center",
                });
              } else {
                this.$vs.notify({
                  title: this.$t("tezgahPlanlama.messages.successTitle"),
                  text: "İş emri kapama isteği gönderildi.",
                  color: "success",
                  position: "top-center",
                });
              }
            } else {
              this.$vs.notify({
                title: this.$t("tezgahPlanlama.messages.successTitle"),
                text: "İş emri kapama isteği gönderildi.",
                color: "success",
                position: "top-center",
              });
            }

            await this.AcikIsEmriListesiGetir();
            this.onIsEmriKapaReset();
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
    onIsEmriKapaReset() {
      this.isEmriKapaRequest.kriter8 = null;
      this.isEmriKapaRequest.tum = false;
      this.isEmriKapaRequest.gecmis = false;
      this.isEmriKapaRequest.baslangicTarih = null;
      this.isEmriKapaRequest.vardiyaS1 = false;
      this.isEmriKapaRequest.vardiyaS2 = false;
      this.isEmriKapaRequest.vardiyaS3 = false;
      this.isEmriKapaRequest.isEmriNo = null;
    },
    excelColumnCaption(col) {
      var raw = col == null ? "" : String(col);
      var k = raw.trim().toLowerCase();

      // Excel headers come from uploaded file keys (ex: kod, miktar...).
      // Map known keys to i18n strings; otherwise fallback to raw key.
      var map = {
        kod: "tezgahPlanlama.excelColumns.kod",
        miktar: "tezgahPlanlama.excelColumns.miktar",
        vardiya: "tezgahPlanlama.excelColumns.vardiya",
        tezgah: "tezgahPlanlama.excelColumns.tezgah",
        tarih: "tezgahPlanlama.excelColumns.tarih",
      };

      return map[k] ? this.$t(map[k]) : raw;
    },
    getMetricFromDataField(dataField) {
      if (!dataField) return "";
      var parts = String(dataField).split("__");
      return parts.length ? parts[parts.length - 1] : "";
    },
    getMetricColorHex(metric) {
      // Plan:   #C0E6F5
      // Actual: #D0D0D0
      // %:      #FFC7CE
      if (metric === "PlanQty") return "C0E6F5";
      if (metric === "ActualQty") return "D0D0D0";
      if (metric === "Pct") return "FFC7CE";
      return "";
    },
    onCellPrepared(e) {
      if (!e || e.rowType !== "data") return;
      var df = e.column && e.column.dataField ? e.column.dataField : "";
      var metric = this.getMetricFromDataField(df);
      var hex = this.getMetricColorHex(metric);
      if (!hex) return;
      if (e.cellElement && e.cellElement.style) {
        e.cellElement.style.backgroundColor = `#${hex}`;
      }
    },
    onExporting(e) {
      const workbook = new ExcelJS.Workbook();
      const sheetName = this.$t("tezgahPlanlama.grid.sheetName");
      const fileName = this.$t("tezgahPlanlama.grid.exportFileName");
      const worksheet = workbook.addWorksheet(sheetName);

      exportDataGrid({
        component: e.component,
        worksheet: worksheet,
        autoFilterEnabled: true,
        customizeCell: ({ gridCell, excelCell }) => {
          if (!gridCell || gridCell.rowType !== "data") return;
          var df = gridCell.column && gridCell.column.dataField;
          var metric = this.getMetricFromDataField(df);
          var hex = this.getMetricColorHex(metric);
          if (!hex) return;
          excelCell.fill = {
            type: "pattern",
            pattern: "solid",
            fgColor: { argb: `FF${hex}` },
          };
        },
      }).then(() => {
        workbook.xlsx.writeBuffer().then((buffer) => {
          saveAs(
            new Blob([buffer], { type: "application/octet-stream" }),
            fileName
          );
        });
      });

      e.cancel = true;
    },
    fieldKey(plnDate, shf, metric) {
      return `${plnDate}__${shf}__${metric}`;
    },
    calcPct(actual, plan) {
      var p = Number(plan);
      var a = Number(actual);
      if (!isFinite(p) || p <= 0) return null;
      if (!isFinite(a) || a < 0) a = 0;
      return Math.round((a / p) * 100);
    },
    buildMpsGrid(rawRows) {
      var rows = Array.isArray(rawRows) ? rawRows : [];
      var map = new Map();

      for (var i = 0; i < rows.length; i++) {
        var r = rows[i] || {};
        var part = r.PartCode == null ? "" : String(r.PartCode);
        var ws = r.WorkStation == null ? "" : String(r.WorkStation);
        var d = r.PlnDate == null ? "" : String(r.PlnDate);
        var s = r.Shf == null ? "" : String(r.Shf);
        if (!part && !ws) continue;
        if (!d || !s) continue;

        var key = `${part}__${ws}`;
        var rowObj = map.get(key);
        if (!rowObj) {
          rowObj = { PartCode: part, WorkStation: ws };
          map.set(key, rowObj);
        }

        var planKey = this.fieldKey(d, s, "PlanQty");
        var actKey = this.fieldKey(d, s, "ActualQty");

        var planAdd = Number(r.PlanQty || 0);
        var actAdd = Number(r.ActualQty || 0);
        if (!isFinite(planAdd)) planAdd = 0;
        if (!isFinite(actAdd)) actAdd = 0;

        rowObj[planKey] = Number(rowObj[planKey] || 0) + planAdd;
        rowObj[actKey] = Number(rowObj[actKey] || 0) + actAdd;
      }

      // compute pct fields after aggregation
      var dateList = this.mpsDates;
      var result = Array.from(map.values());
      for (var rIdx = 0; rIdx < result.length; rIdx++) {
        var row = result[rIdx];
        for (var di = 0; di < dateList.length; di++) {
          var date = dateList[di];
          var shifts = this.mpsShiftsByDate[date] || [];
          for (var si = 0; si < shifts.length; si++) {
            var sh = shifts[si];
            var pk = this.fieldKey(date, sh, "PlanQty");
            var ak = this.fieldKey(date, sh, "ActualQty");
            var pctK = this.fieldKey(date, sh, "Pct");
            row[pctK] = this.calcPct(row[ak], row[pk]);
          }
        }
      }

      // stable sort
      result.sort((a, b) => {
        var wsA = String(a.WorkStation || "");
        var wsB = String(b.WorkStation || "");
        if (wsA !== wsB) return wsA.localeCompare(wsB);
        return String(a.PartCode || "").localeCompare(String(b.PartCode || ""));
      });

      this.gridRows = result;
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
    async mpsMainListele() {
      if (!this.requestModel.baslangicTarih || !this.requestModel.bitisTarih) {
        this.$vs.notify({
          title: this.$t("tezgahPlanlama.messages.errorTitle"),
          text: this.$t("tezgahPlanlama.messages.dateRequired"),
          color: "danger",
          position: "top-center",
        });
        return;
      }
      this.$vs.loading();

      this.kriterler1 = {
        metin1:
          this.requestModel.tezgahKodu == null ||
          this.requestModel.tezgahKodu == ""
            ? null
            : this.requestModel.tezgahKodu,
        metin2: moment(this.requestModel.baslangicTarih).format("YYYY/MM/DD"),
        metin3: moment(this.requestModel.bitisTarih).format("YYYY/MM/DD"),
        queryKey: "MpsMainList",
      };

      await this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then((response) => {
          this.$vs.loading.close();
          try {
            console.log("MpsMainList raw response:", response);
            if (
              response &&
              response.data &&
              response.data.data &&
              response.data.data.dataJson
            ) {
              var parsed = JSON.parse(response.data.data.dataJson);
              console.log("MpsMainList parsed dataJson:", parsed);
              this.mpsRawRows = Array.isArray(parsed) ? parsed : [];
              this.buildMpsGrid(this.mpsRawRows);
            }
          } catch (e) {
            console.log("MpsMainList parse error:", e);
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
            (err.response && err.response.data && err.response.data.message) ||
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
      // Debug: tabloya yüklenen ham excel verisi

      if (!this.excelTableData.length) {
        this.$vs.notify({
          title: this.$t("tezgahPlanlama.messages.errorTitle"),
          text: this.$t("tezgahPlanlama.messages.excelNoData"),
          color: "danger",
          position: "top-center",
        });
        return;
      }
      var reqItems = [];
      for (var i = 0; i < this.excelTableData.length; i++) {
        var row = this.excelTableData[i];
        var reqItem = {
          PartCode: row.kod,
          Quantity: row.miktar,
          Shift: row.vardiya,
          WorkStation: row.tezgah,
          Date: moment(row.tarih).format("YYYY/MM/DD"),
        };
        reqItems.push(reqItem);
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
            List: reqItems,
          };
          var jsonmodel = {
            JSONMODEL: JSON.stringify(jsonList),
            LNG: language || "tr",
          };
          this.kriterler1 = {
            metin1: JSON.stringify(jsonList),
            metin2: language || "tr",
            queryKey: "IsemriOlusturSrl",
          };
          this.$http
            .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
            .then(async (response) => {
              this.$vs.loading.close();
              if (response.status == 200) {
                var satirlar = JSON.parse(response.data.data.dataJson);
                if (satirlar.length > 0) {
                  var satir = satirlar[0];
                  if (satir.Result == 1) {
                    this.$vs.notify({
                      title: this.$t("tezgahPlanlama.messages.successTitle"),
                      text: this.$t("tezgahPlanlama.messages.jobCreateSuccess"),
                      color: "success",
                      position: "top-center",
                    });
                    this.excelTableData = [];
                    if (this.$refs.excelFileInput) {
                      this.$refs.excelFileInput.value = "";
                    }
                  } else {
                    this.$vs.notify({
                      title: this.$t("tezgahPlanlama.messages.errorTitle"),
                      text: satir.ErrorMessage,
                      color: "danger",
                      position: "top-center",
                    });
                  }
                }
              }
            })
            .catch((error) => {
              this.$vs.loading.close();
              this.$vs.notify({
                title: this.$t("uts4.messages.errorTitle"),
                text: error.response.data,
                color: "danger",
                position: "top-center",
              });
            });
        },
      });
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
            metin1: null,
            metin2: this.selectedActionRow && this.selectedActionRow.EVRAKNO,
            metin3: this.yeniNot,
            queryKey: "TezgahPlanlamaMpsNotKaydet",
          };
          await this.$http
            .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
            .then((response) => {
              this.$vs.loading.close();
              if (response.status == 200) {
                this.$vs.notify({
                  title: this.$t("tezgahPlanlama.messages.successTitle"),
                  text: this.$t("tezgahPlanlama.messages.noteUpdateSuccess"),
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
        text: this.$t("tezgahPlanlama.messages.quantityUpdateConfirm"),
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
                    this.$vs.notify({
                      title: this.$t("tezgahPlanlama.messages.successTitle"),
                      text: this.$t(
                        "tezgahPlanlama.messages.quantityUpdateSuccess"
                      ),
                      color: "success",
                      position: "top-center",
                    });
                    this.miktarPopup = false;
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
      });
    },
  },
  created() {
    if (this.$i18n && tezgahPlanlamaMessages) {
      Object.keys(tezgahPlanlamaMessages).forEach((locale) => {
        this.$i18n.mergeLocaleMessage(locale, tezgahPlanlamaMessages[locale]);
      });
    }
    this.AcikIsEmriListesiGetir();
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

.excel-preview-scroll thead th {
  position: sticky;
  top: 0;
  z-index: 2;
}

.mps-grid-wrapper {
  height: 60vh;
  min-height: 320px;
  width: 100%;
}
</style>
