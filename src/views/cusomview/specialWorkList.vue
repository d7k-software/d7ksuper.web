 <template>
  <div>
    <div class="vx-row">
      <!-- <div class="vx-col w-full lg:w-2/12">
        <div class="vx-col w-full">
          <span>Tarih Aralığı Seçiniz</span>
        </div>
        <div class="vx-col w-full">
          <Datepicker range v-model="selectedDate" @change="dateRangeChange" />
        </div>
      </div>-->

      <div class="vx-col w-full">
        <div
          class="vx-col w-full lg:w-2/12"
          style="
            padding-left: 3px;
            padding-right: 3px;
            float: right !important;
            margin-top: 1%;
          "
        >
          <vs-button
            color="success"
            icon="icon-print"
            icon-pack="feather"
            class="w-full"
            style="height: 100%; float: right !important"
            @click="listele"
          >LİSTELE</vs-button>
        </div>
        <div
          class="vx-col w-full lg:w-2/12"
          style="
            padding-left: 3px;
            padding-right: 3px;
            float: right !important;
            margin-top: 1%;
          "
        >
          <vs-button
            color="danger"
            icon="icon-print"
            icon-pack="feather"
            class="w-full"
            style="height: 100%; float: right !important"
            @click="listeleFull"
          >Tümünü Getir</vs-button>
        </div>
        <div class="vx-col w-full lg:w-1/12" style="float: right !important">
          <div class="vx-col w-full">
            <h4>İş Durumu</h4>
          </div>
          <vs-switch v-model="verifyStatus" style="width: 80%; margin-top: 3%">
            <span slot="on">ONAYLANDI</span>
            <span slot="off">ONAYLANMADI</span>
          </vs-switch>
        </div>
      </div>
    </div>

    <div
      class="vx-row w-full"
      style="width: 100%; margin: 0px; padding-bottom: 10px; padding-top: 10px"
    >
      <DxDataGrid
        :data-source="dataSource"
        :show-borders="true"
        :remote-operations="false"
        :word-wrap-enabled="true"
        :column-min-width="50"
        :allow-column-reordering="true"
        :column-auto-width="true"
        :selected-row-keys="selectedItemKeys"
      >
        <DxColumnChooser :enabled="true" />
        <DxLoadPanel :enabled="true" />
        <DxPaging :page-size="50" />
        <DxPager :show-page-size-selector="true" :allowed-page-sizes="pageSizes" :show-info="true" />

        <DxEditing
          :allow-updating="false"
          :allow-adding="false"
          mode="grid"
          :allow-deleting="false"
          :use-icons="false"
        />
        <DxColumnFixing :enabled="true" />
        <DxFilterRow :visible="true" />
        <DxFilterPanel :visible="true" />
        <DxColumn data-field="ID" caption="ID" :visible="false" />
        <DxHeaderFilter :visible="true" />
        <DxExport :enabled="true" :allow-export-selected-data="true" />

        <DxColumn data-field="Id" caption="Id" :width="70" :allow-editing="false" :visible="true" />

        <DxColumn
          data-field="CustomerName"
          caption="Müşteri Adı"
          :allow-editing="false"
          :visible="true"
        />
        <DxColumn data-field="Status.Name" caption="Proje" :allow-editing="false" :visible="true" />
        <DxColumn
          data-field="Description"
          caption="Açıklama"
          :allow-editing="true"
          :visible="true"
        />
        <DxColumn data-field="From" caption="Oluşturan" :allow-editing="false" :visible="true" />
        <DxColumn
          data-field="WorkType"
          caption="Çalışma Tipi"
          :allow-editing="false"
          :visible="true"
        />
        <DxColumn
          data-field="WorkDate"
          caption="Tarih"
          data-type="date"
          sort-order="desc"
          format="dd/MM/yyyy"
          :allow-editing="false"
          :visible="true"
        />
        <DxColumn
          data-field="WorkTime"
          caption="Çalışma Saati"
          :allow-editing="false"
          data-type="number"
          :visible="true"
        />
        <DxSummary>
          <DxTotalItem
            caption="Çalışma Saati"
            column="WorkTime"
            summary-type="sum"
            data-type="number"
            alignment="right"
          />
        </DxSummary>

        <DxColumn
          data-field="WorkVerify"
          caption="Onay Durumu"
          data-type="boolean"
          :allow-editing="false"
          :visible="true"
        />
        <DxColumn
          data-field="WorkPay"
          caption="Ödeme Onay"
          data-type="boolean"
          :allow-editing="false"
          :visible="true"
        />

        <DxColumn :width="200" cellTemplate="specialWorkTemp" caption="İşlemler"></DxColumn>
        <template #specialWorkTemp="{ data }">
          <div class="flex flex-wrap">
            <vx-tooltip text="İş Onaylandı" v-if="data.data.WorkVerify === true">
              <vs-button
                style="margin-left: 5px"
                radius
                color="success"
                type="filled"
                icon-pack="feather"
                icon="icon-check"
                @click="editWorkVerifyClick(data)"
              ></vs-button>
            </vx-tooltip>
            <vx-tooltip text="İş Onaylanmadı" v-else>
              <vs-button
                style="margin-left: 5px"
                radius
                color="dark"
                type="filled"
                icon-pack="feather"
                icon="icon-lock"
                @click="editWorkVerifyClick(data)"
              ></vs-button>
            </vx-tooltip>
            <vx-tooltip text="Ödendi" v-if="data.data.WorkPay === true">
              <vs-button
                style="margin-left: 5px"
                radius
                color="success"
                type="filled"
                icon-pack="feather"
                icon="icon-dollar-sign"
                @click="editPayVerifyClick(data)"
              ></vs-button>
            </vx-tooltip>
            <vx-tooltip text="Ödenmedi" v-else>
              <vs-button
                style="margin-left: 5px"
                radius
                color="dark"
                type="filled"
                icon-pack="feather"
                icon="icon-dollar-sign"
                @click="editPayVerifyClick(data)"
              ></vs-button>
            </vx-tooltip>
            <vx-tooltip text="İş Düzenle">
              <vs-button
                style="margin-left: 5px"
                radius
                color="warning"
                type="filled"
                icon-pack="feather"
                icon="icon-edit"
                @click="editWorkClick(data)"
              ></vs-button>
            </vx-tooltip>
            <vx-tooltip text="İş Sil">
              <vs-button
                style="margin-left: 5px"
                radius
                color="danger"
                type="filled"
                icon-pack="feather"
                icon="icon-trash"
                @click="deleteWork(data)"
              ></vs-button>
            </vx-tooltip>
          </div>
        </template>
      </DxDataGrid>
    </div>
    <vs-popup class="holamundo" title="DÜZENLE" :active.sync="editWork">
      <div>
        <div class="vx-row mb-6">
          <div class="vx-col sm:w-1/3 w-full">
            <span>Firma</span>
          </div>
          <div class="vx-col sm:w-2/3 w-full">
            <vs-select
              autocomplete
              class="selectExample"
              label
              v-model="seciliCustomer"
              width="100%"
            >
              <vs-select-item
                :key="index"
                :value="item.AD"
                :text="item.AD"
                v-for="(item, index) in customer"
              />
            </vs-select>
          </div>
        </div>
        <div class="vx-row mb-6">
          <div class="vx-col sm:w-1/3 w-full">
            <span>Açıklama</span>
          </div>
          <div class="vx-col sm:w-2/3 w-full">
            <vs-textarea placeholder="Açıklama" v-model="selectedWork.Description" />
          </div>
        </div>
        <div class="vx-row mb-6">
          <div class="vx-col sm:w-1/3 w-full">
            <span>Çalışma Saati</span>
          </div>
          <div class="vx-col sm:w-2/3 w-full">
            <vs-input class="w-full" v-model="selectedWork.WorkTime" />
          </div>
        </div>
        <div class="vx-row">
          <div class="vx-col sm:w-2/3 w-full ml-auto">
            <vs-button class="mr-3 mb-2" width="100%" @click="saveUpdateWork()">Düzenlemeyi Kaydet</vs-button>
          </div>
        </div>
      </div>
    </vs-popup>
  </div>
</template>

<script>
import {
  DxDataGrid,
  DxGroupItem,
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
  DxForm,
  DxPaging,
  DxScrolling,
  DxSorting,
  DxEditing,
  DxFormat,
  DxLookup,
  DxToolbar,
  DxItem
} from "devextreme-vue/data-grid";
import flatPickr from "vue-flatpickr-component";
import { FormWizard, TabContent } from "vue-form-wizard";
import "vue-form-wizard/dist/vue-form-wizard.min.css";
import { DxPopup } from "devextreme-vue/popup";
import { DxScrollView } from "devextreme-vue/scroll-view";
import DxButton from "devextreme-vue/button";
import DxCheckBox from "devextreme-vue/check-box";
import "flatpickr/dist/flatpickr.css";
import DxDateBox from "devextreme-vue/date-box";
import Datepicker from "vue2-datepicker";
import "vue-datepicker-ui/lib/vuedatepickerui.css";
import VueDatepickerUi from "vue-datepicker-ui";
import "vue2-datepicker/index.css";
import DateBox from "devextreme/ui/date_box";
import notify from "devextreme/ui/notify";
import DataSource from "devextreme/data/data_source";
import ArrayStore from "devextreme/data/array_store";
import Field from "./customSelect/Field";
import Item from "./customSelect/Item";
import DxSelectBox from "devextreme-vue/select-box";
import DxTextArea from "devextreme-vue/text-area";
import DxTextBox from "devextreme-vue/text-box";
import {
  DxValidator,
  DxRequiredRule,
  DxCompareRule,
  DxEmailRule,
  DxPatternRule,
  DxStringLengthRule,
  DxRangeRule,
  DxAsyncRule
} from "devextreme-vue/validator";
import vSelect from "vue-select";

export default {
  props: ["url", "comp"],
  components: {
    DxCheckBox,
    DxGroupItem,
    flatPickr,
    DxPopup,
    DxLoadPanel,
    DxSorting,
    Datepicker: VueDatepickerUi,
    VueDatepickerUi,
    DxScrollView,
    DxForm,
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
    notify,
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
    DxAsyncRule
  },
  data() {
    return {
      dataSource: new DataSource({
        store: new ArrayStore({
          data: null,
          key: "keyId"
        })
      }),
      source: new DataSource({
        store: new ArrayStore({
          data: null,
          key: "keyId"
        })
      }),

      pageSizes: [50, 100, 200, 500],
      filterBuilderPopupPosition: {
        of: window,
        at: "top",
        my: "top",
        offset: { y: 10 }
      },
      selectedDate: [
        new Date(new Date().getTime() - 30 * 24 * 60 * 60 * 1000),
        new Date(new Date().getTime())
      ],
      editWork: false,
      selectedWork: [],
      verifyStatus: false,
      selectedItemKeys: [],
      customer: [],
      seciliCustomer: ""
    };
  },

  async created() {},
  methods: {
    async getCustomers() {
      var response = await this.getDatawithServer("GetSpecialCustomers");
      this.customer = JSON.parse(response.data.data.dataJson);
    },
    async getDatawithServer(code) {
      var response = await this.$http.get("v1/Dynamic/GetAll?queryKey=" + code);
      return response;
    },
    async deleteWork(data) {
      this.$vs.dialog({
        type: "confirm",
        color: "danger",
        title: `İş Silme`,
        text: "İşi silmek istediğinize emin misiniz?",
        acceptText: "Sil",
        cancelText: "Vazgeç",
        accept: async () => {
          this.selectedItemKeys = data.data.keyId;

          var response = await this.$http.get(
            "v2/SpecialWork/DeleteWork?id=" + data.data.Id
          );
          this.dataSource.store()._array.forEach(keyId => {
            this.dataSource.store().remove(this.selectedItemKeys);
          });
          this.selectedItemKeys = [];
          this.dataSource.reload();

          notify("İş Silindi.", "success", 1000);
        }
      });
    },
    async saveUpdateWork() {
      //this.$vs.loading();
      //this.selectedWork.StatusId = this.selectedStatus.id;
      //this.selectedTodo.Status = null;

      this.selectedWork.CustomerName = this.seciliCustomer;
      await this.$http.post("v2/SpecialWork/UpdateWork", this.selectedWork);
      this.editWork = false;
      //this.initData();
      notify("İş Güncellendi.", "success", 1000);
    },
    async editWorkClick(data) {
      this.selectedWork = data.data;
      this.seciliCustomer = data.data.CustomerName;

      // this.selectedStatus = this.todoStatutes.filter(
      //   (s) => s.id == this.selectedTodo.Status.Id
      // )[0];

      // this.selectedTodo.StatusId = this.selectedStatus.id;

      this.editWork = true;
    },
    // iş durum güncelleme
    async editWorkVerifyClick(data) {
      this.selectedWork = data.data;
      if (this.selectedWork.WorkVerify === false) {
        this.selectedWork.WorkVerify = true;
        await this.$http.post("v2/SpecialWork/UpdateWork", this.selectedWork);
        notify("İş Onayı Güncellendi.", "success", 1000);
      } else {
        this.selectedWork.WorkVerify = false;
        await this.$http.post("v2/SpecialWork/UpdateWork", this.selectedWork);
        notify("İş Onayı Güncellendi.", "success", 1000);
      }
    },
    async editPayVerifyClick(data) {
      this.selectedWork = data.data;
      if (this.selectedWork.WorkPay === false) {
        this.selectedWork.WorkPay = true;
        await this.$http.post("v2/SpecialWork/UpdateWork", this.selectedWork);
        notify("İş Onayı Güncellendi.", "success", 1000);
      } else {
        this.selectedWork.WorkPay = false;
        await this.$http.post("v2/SpecialWork/UpdateWork", this.selectedWork);
        notify("İş Onayı Güncellendi.", "success", 1000);
      }
    },
    async dateRangeChange() {
      // tarih aralığının değişmesi ile tekrar init datayı basıyorum ekrana
      await this.listele();
    },
    async listele() {
      this.$vs.loading();
      // var selectedDate1 = this.selectedDate[0];
      //var selectedDate2 = this.selectedDate[1];
      //var bolme = 86400000;

      var selectedDateFinal = 99999;
      //Math.ceil((selectedDate2 - selectedDate1) / bolme) - 1;

      //   var response = await this.$http.get(
      //     "v2/SpecialWork/GetActiveWorks?day=" + selectedDateFinal
      //   );

      var response = await this.$http.get(
        "v2/SpecialWork/GetActiveWorks?day=" +
          selectedDateFinal +
          "&verify=" +
          this.verifyStatus
      );
      if (this.dataSource.store()._array.length != 0) {
        this.dataSource = new DataSource({
          store: new ArrayStore({
            data: null,
            key: "keyId"
          })
        });
      }

      var degerT = JSON.parse(response.data.data.dataJson);

      degerT.forEach(or => {
        if (or.WorkTime.includes(",")) {
          or.WorkTime = or.WorkTime.replace(",", ".");
        }
        this.dataSource
          .store()
          .insert(or)
          .then(() => this.dataSource.reload());
      });
      //this.dataSource = degerT;
      this.$vs.loading.close();
    },
    async listeleFull() {
      this.$vs.loading();

      var response = await this.$http.get("v2/SpecialWork/GetWorks?day=9999");
      if (this.dataSource.store()._array.length != 0) {
        this.dataSource = new DataSource({
          store: new ArrayStore({
            data: null,
            key: "keyID"
          })
        });
      }

      var degerT = JSON.parse(response.data.data.dataJson);

      degerT.forEach(or => {
        if (or.WorkTime.includes(",")) {
          or.WorkTime = or.WorkTime.replace(",", ".");
        }
        this.dataSource
          .store()
          .insert(or)
          .then(() => this.dataSource.reload());
      });

      // var degerT = JSON.parse(response.data.data.dataJson);

      // this.dataSource = degerT;
      this.$vs.loading.close();
    },
    formatDate(newDate) {
      return moment(newDate).format("DD/MM/YYYY");
    }
  },
  mounted() {
    this.getCustomers();
  }
};
</script>

<style lang="scss">
@import "@/assets/scss/vuexy/pages/profile.scss";
</style>
<style>
#gridContainer {
  height: 650px;
}
</style>
