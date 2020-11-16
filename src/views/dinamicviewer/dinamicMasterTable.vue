<template>
  <div>
    <DxDataGrid
      :data-source="dataSource"
      width="100%"
      :columns="columns"
      :show-borders="true"
      :show-row-lines="true"
      :row-alternation-enabled="true"
      :allow-column-reordering="true"
      :allow-column-resizing="true"
      :column-auto-width="true"
      @exporting="onExporting"
      key-expr="ID"
    >
      <DxPaging :page-size="10" />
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
      <DxMasterDetail :enabled="isMaster" template="masterDetailTemplate" />
      <template #masterDetailTemplate="{ data: employee }" v-if="isMaster">
        <DetailTemplate
          :template-data="employee"
          :subData="dataSub"
          :columns="columns"
        />
      </template>
      <template #stlmTemplate="{ data }">
        <div class="flex flex-wrap">
          <vs-chip color="primary">
            <vs-avatar
              icon-pack="feather"
              icon="icon-clipboard"
              @click="openPandingPurchases(data)"
            />
            <span>DETAY</span>
          </vs-chip>
        </div>
      </template>
      <template #chbStatus="{ data }">
        <div>
          <span
            v-if="data.data.DURUM == 'Borçlu Hesap'"
            class="flex items-center px-2 py-1 rounded"
          >
            <div class="h-3 w-3 rounded-full mr-2 bg-danger"></div>
            BORÇLU HESAP
          </span>
          <span
            v-if="data.data.DURUM == 'Alacaklı Hesap'"
            class="flex items-center px-2 py-1 rounded"
          >
            <div class="h-3 w-3 rounded-full mr-2 bg-success"></div>
            ALACAKLI HESAP
          </span>
        </div>
      </template>
      <template #crmStatus="{ data }">
        <div class="flex flex-wrap">
          <div class="btn-group flex-1">
            <span
              v-if="data.data.SUREC_STATUSU == ' '"
              class="flex items-center px-2 py-1 rounded"
            >
              <div class="h-3 w-3 rounded-full mr-2 bg-dark"></div>
              DEVAM EDİYOR
            </span>
            <span
              v-if="data.data.SUREC_STATUSU == '1'"
              class="flex items-center px-2 py-1 rounded"
            >
              <div class="h-3 w-3 rounded-full mr-2 bg-success"></div>
              BAŞARILI
            </span>
            <span
              v-if="data.data.SUREC_STATUSU == '2'"
              class="flex items-center px-2 py-1 rounded"
            >
              <div class="h-3 w-3 rounded-full mr-2 bg-danger"></div>
              BAŞARISIZ
            </span>
            <span
              v-if="data.data.SUREC_STATUSU == '3'"
              class="flex items-center px-2 py-1 rounded"
            >
              <div class="h-3 w-3 rounded-full mr-2 bg-warning"></div>
              ERTELENDİ
            </span>
          </div>
          <!-- <DxButton v-if="data.data.SUREC_STATUSU == ' '" width="100%" text="Devam Ediyor" style="background: #ffc93c; color: white" type="normal" styling-mode="contained" />
                <DxButton v-if="data.data.SUREC_STATUSU == '1'" width="100%" text="Başarılı" type="success" styling-mode="contained" />
                <DxButton v-if="data.data.SUREC_STATUSU == '2'" width="100%" text="Başarısız" type="danger" styling-mode="contained" />
                <DxButton v-if="data.data.SUREC_STATUSU == '3'" width="100%" text="Ertelendi" style="background: #616161; color: white" type="normal" styling-mode="contained" /> -->
        </div>
      </template>
      <template #crmTemplate="{ data }">
        <div v-if="data.data.SUREC_STATUSU == ' '">
          <div class="flex flex-wrap">
            <vs-chip color="primary" v-if="data.data.SUREC_STATUSU == ' '">
              <vs-avatar
                icon-pack="feather"
                icon="icon-plus"
                @click="openNew(data)"
              />
              <span>Ekle</span>
            </vs-chip>
            <vs-chip color="primary">
              <vs-avatar
                icon-pack="feather"
                icon="icon-send"
                @click="endTask(data)"
              />
              <span>Sonlandır</span>
            </vs-chip>
          </div>
        </div>
      </template>
    </DxDataGrid>
    <DxPopup
      :height="630"
      :visible.sync="openCustomer"
      :drag-enabled="true"
      :show-title="true"
      title="YENİ SATIŞ AKTİVİTESİ"
      :close-on-outside-click="true"
    >
      <div>
        <crm-added
          :mainActivityNo="selected"
          :selected="selectedMusteri"
          v-on:addedCrmEvent="addedCrm"
        />
      </div>
    </DxPopup>
    <DxPopup
      :width="350"
      :height="250"
      :visible.sync="taskEndPopup"
      :show-title="true"
      title="SÜREÇ DURUMU"
      :drag-enabled="true"
      :close-on-outside-click="true"
    >
      <template #content>
        <div>
          <div class="vx-row">
            <div class="vx-col sm:w-3/4 w-full">
              <h4>Süreç Nasıl Tamamlandı?</h4>
            </div>
            <div class="vx-col sm:w-1/4 w-full">
              <DxButton
                style="float: right"
                icon="close"
                @click="taskEndPopup = false"
              />
            </div>
          </div>
          <div class="vx-row p-5">
            <vs-button
              color="success"
              style="width: 100%"
              type="filled"
              @click="statusChanged('1')"
              >Başarılı</vs-button
            >
          </div>
          <div class="vx-row pr-5 pl-5 pb-5">
            <vs-button
              color="danger"
              style="width: 100%"
              type="filled"
              @click="statusChanged('2')"
              >Başarısız</vs-button
            >
          </div>
          <div class="vx-row pr-5 pl-5 pb-5">
            <vs-button
              color="warning"
              style="width: 100%"
              type="filled"
              @click="statusChanged('3')"
              >Ertelendi</vs-button
            >
          </div>
        </div>
      </template>
    </DxPopup>
    <DxPopup
      :height="550"
      :width="650"
      :visible.sync="openPandingPurchasesPopup"
      :drag-enabled="true"
      :show-title="true"
      title="DETAYLAR"
      :close-on-outside-click="true"
    >
      <div>
        <div class="btn-group right">
          <vs-button
            color="primary"
            type="filled"
            @click="acceptPandingPurchases(selected)"
            >ONAYLA</vs-button
          >
          <vs-button
            color="warning"
            type="filled"
            @click="openPandingEditingPurchases(selected)"
            >DÜZENLE</vs-button
          >
        </div>
        <vs-collapse accordion>
          <vs-collapse-item
            icon-arrow="arrow_drop_down"
            v-for="detay in pandingDetails"
            :key="detay.EVRAK_NO"
          >
            <div slot="header">
              <vs-row>
                <vs-col vs-type="flex" vs-w="2">
                  <vs-chip
                    id="avrt_danger"
                    color="danger"
                    v-if="detay.OR_FIYAT < detay.S3_FIYAT"
                  >
                  </vs-chip>
                  <vs-chip
                    id="avrt_success"
                    color="success"
                    v-if="detay.OR_FIYAT > detay.S3_FIYAT"
                  >
                  </vs-chip>
                  <vs-chip
                    id="avrt_warning"
                    color="warning"
                    v-if="detay.OR_FIYAT == detay.S3_FIYAT"
                  >
                  </vs-chip>
                </vs-col>
                <vs-col vs-type="flex" vs-w="7">
                  <span>{{ detay.KOD_AD }}</span>
                </vs-col>
                <vs-col vs-type="flex" vs-w="3">
                  {{ detay.OR_TUTAR }} {{ detay.PRICEUNIT }}
                </vs-col>
              </vs-row>
            </div>
            <vs-row>
              <vs-col vs-type="flex" vs-w="6">
                <h4>Teslim Tarihi :</h4>
              </vs-col>
              <vs-col vs-type="flex" vs-w="6">
                <h4>{{ detay.RTESTARIH | moment("DD.MM.YYYY") }}</h4>
              </vs-col>
            </vs-row>
            <vs-divider border-style="solid" color="dark"></vs-divider>
            <vs-row>
              <vs-col vs-type="flex" vs-w="6">
                <h4>Miktar :</h4>
              </vs-col>
              <vs-col vs-type="flex" vs-w="6">
                <h4>{{ detay.SF_MIKTAR }} {{ detay.SF_SF_UNIT }}</h4>
              </vs-col>
            </vs-row>
            <vs-divider border-style="solid" color="dark"></vs-divider>
            <vs-row>
              <vs-col vs-type="flex" vs-w="6">
                <h4>Birim Fiyat :</h4>
              </vs-col>
              <vs-col vs-type="flex" vs-w="6">
                <h4>{{ detay.OR_FIYAT }}</h4>
              </vs-col>
            </vs-row>
            <vs-divider border-style="solid" color="dark"></vs-divider>
          </vs-collapse-item>
        </vs-collapse>
      </div>
    </DxPopup>

    <vs-prompt
      title="Sipariş Düzenleme"
      acceptText="Kaydet"
      cancelText="Vazgeç"
      @cancel="val = ''"
      @accept="acceptEditPandingPurchases"
      :active.sync="activePrompt"
    >
      <div class="con-exemple-prompt">
        Açıklama
        <vs-textarea v-model="textarea" />
      </div>
    </vs-prompt>
  </div>
</template>
<style scoped>
#avrt_danger {
  background-image: url("../../assets/images/ic_lowlabel.svg") !important;
  background-repeat: no-repeat !important;
  background-size: 100% 100% !important;
}
#avrt_success {
  background-image: url("../../assets/images/ic_highlabel.svg") !important;
  background-repeat: no-repeat !important;
  background-size: 100% 100% !important;
}
#avrt_warning {
  background-image: url("../../assets/images/ic_stabillabel.svg") !important;
  background-repeat: no-repeat !important;
  background-size: 100% 100% !important;
}
</style>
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
  DxPaging,
} from "devextreme-vue/data-grid";
import { exportDataGrid } from "devextreme/excel_exporter";
import ExcelJS from "exceljs";
import saveAs from "file-saver";
import DetailTemplate from "./dinamicTableDetails.vue";
import DxButton from "devextreme-vue/button";
import CrmAdded from "../cusomview/crmAdded";
import { DxPopup } from "devextreme-vue/popup";
import { DxScrollView } from "devextreme-vue/scroll-view";

import notify from "devextreme/ui/notify";

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export default {
  props: ["url"],
  components: {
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
    DetailTemplate,
    DxMasterDetail,
    "crm-added": CrmAdded,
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
      columns: null,
      dataSource: null,
      dataSub: null,
      isMaster: false,
      openCustomer: false,
      selected: "",
      selectedMusteri: null,
      taskEndPopup: false,
      selectedEndTask: [],
      status: [],
      sureC_STAT: "",
      openPandingPurchasesPopup: false,
      pandingDetails: [],
      activePrompt: false,
      val: "",
      selected: [],
    };
  },
  methods: {
    addedCrm(status) {
      this.openCustomer = false;
      this.initData();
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
    openNew(data) {
      this.selected = data.data.ID;
      this.openCustomer = true;
      this.selectedMusteri = {
        KOD: data.data.MUSTERI_KOD,
        AD: data.data.MUSTERI_AD,
      };
    },
    openPandingEditingPurchases(data) {
      this.activePrompt = true;
      this.selected = data.data.EVRAKNO;
    },
    async openPandingPurchases(data) {
      this.selected = data;
      console.log(data.data.EVRAKNO);
      var response = await this.$http.get(
        "Purchasing/GetPurchasesDetail?evrakNo=" + data.data.EVRAKNO
      );
      this.pandingDetails = JSON.parse(response.data.data.dataJson);
      console.log(this.pandingDetails);
      this.openPandingPurchasesPopup = true;
    },
    async acceptPandingPurchases(data) {
      this.$vs.dialog({
        type: "confirm",
        color: "danger",
        title: `Sipariş Onaylama`,
        text: "Bu Siparişi onaylamak istediğinizden emin misiniz?",
        acceptText: "Onayla",
        cancelText: "Vazgeç",
        accept: async () => {
          this.$vs.loading();
          var response = await this.$http.post(
            "Purchasing/PurchaseConfirmation",
            {
              evrakNo: data.data.EVRAKNO,
            }
          );
          this.$vs.loading.close();
          this.initData();
        },
      });
    },
    async acceptEditPandingPurchases() {
      this.$vs.loading();
      var response = await this.$http.post("Purchasing/PurchaseEdit", {
        evrakNo: this.selected,
        message: this.val,
      });
      this.$vs.loading.close();
      this.initData();
    },
    endTask(endTask) {
      this.taskEndPopup = true;
      this.selectedEndTask = endTask.data;
    },
    async statusChanged(newStatus) {
      this.$vs.loading();
      var request = {
        erpFolder: "",
        id: this.selectedEndTask.ID,
        sureC_STAT: newStatus,
      };
      var response = await this.$http.post("Crm/FinishSalesActivity", request);
      console.log(response);
      if (response.data.data) {
        notify("İşlem Başarıyla Sonlandırıldı", "success", 1500);
        this.selectedEndTask.SUREC_STATUSU = newStatus;
      } else {
        notify(
          "Bir hata oluştu,Lütfen daha sonra tekrar deneyin.",
          "error",
          1500
        );
      }
      this.taskEndPopup = false;
      this.$vs.loading.close();
    },
    async getStatus() {
      var response = await this.$http.get("Dynamic/GetAll?queryKey=GetStats");
      this.status = JSON.parse(response.data.data.dataJson);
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
      var compId = this.$route.params.paramsId;
      var request = {
        userId: "0",
        componentKey: compId,
        settingText: JSON.stringify(state.columns),
      };
      var response = await this.$http.post(
        "UserSetting/AddSettingByComponent",
        request
      );
    },
    async initData() {
      this.openPandingPurchasesPopup = false;
      this.$vs.loading();
      this.openCustomer = true;
      await sleep(0.1);
      this.openCustomer = false;
      var response = await this.$http.get(this.url);
      this.columns = eval(response.data.data.userSetting);
      this.dataSource = JSON.parse(response.data.data.dataJson);
      if (this.dataSource.length > 0 && this.dataSource[0].REFTEXT01 != null) {
        if (
          this.dataSource[0].REFTEXT01.includes("MAIN") ||
          this.dataSource[0].REFTEXT01.includes("SUB")
        ) {
          this.dataSub = this.dataSource.filter((x) =>
            x.REFTEXT01.includes("SUB")
          );
          this.dataSource = this.dataSource.filter((x) =>
            x.REFTEXT01.includes("MAIN")
          );
          this.isMaster = true;
        }
      }
      this.getStatus();
      this.$vs.loading.close();
      // var keyNames = Object.keys(response.data[0]);
      // this.columns = [];
      // keyNames.forEach(colum => {
      //     this.columns.push(colum);
      // });
      // this.dataSource = response.data;
      // console.log(keyNames);
    },
  },
  async created() {
    this.initData();
  },
};
</script>
