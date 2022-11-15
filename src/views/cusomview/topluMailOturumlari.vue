<template>
  <div>
    <div class="vx-row">
      <div class="vx-col w-full lg:w-full">
        <div
          class="vx-col w-full lg:w-2/12"
          style="
            height: 100%;
            padding-left: 3px;
            padding-right: 3px;
            float: right !important;
          "
        >
          <vs-button
            color="success"
            icon="icon-print"
            icon-pack="feather"
            class="w-full"
            style="height: 100%; float: right !important"
            @click="listele"
          >
            LİSTELE
          </vs-button>
        </div>
        <div
          class="vx-col w-full lg:w-2/12"
          style="
            height: 100%;
            padding-left: 3px;
            padding-right: 3px;
            float: right !important;
          "
        >
          <vs-button
            color="warning"
            icon="icon-print"
            icon-pack="feather"
            class="w-full"
            style="height: 100%; float: right !important"
            @click="seciliGonder"
            v-if="this.selectedRows.length > 1"
          >
            Seçili Olanlara Gönder
          </vs-button>
        </div>
        <div
          class="vx-col w-full lg:w-2/12"
          style="
            height: 100%;
            padding-left: 3px;
            padding-right: 3px;
            float: right !important;
          "
        >
          <vs-button
            color="danger"
            icon="icon-print"
            icon-pack="feather"
            class="w-full"
            style="height: 100%; float: right !important"
            @click="seciliSil"
            v-if="this.selectedRows.length > 1"
          >
            Seçili Olanları Sil
          </vs-button>
        </div>
      </div>
      <div class="vx-col w-full lg:w-full">
        <div
          class="vx-row w-full"
          style="margin-left: 0px; margin-top: 2% !important"
        >
          <div class="vx-row w-full" style="width: 100%; margin: 0px">
            <DxDataGrid
              id="gridContainer"
              :data-source="gelenData"
              ref="treeList"
              :show-borders="true"
              :remote-operations="false"
              :column-min-width="50"
              :selected-row-keys="selectedItemKeys"
              :show-row-lines="true"
              :word-wrap-enabled="true"
              @row-removed="removeRecord"
              @selection-changed="onSelectionChanged"
            >
              <DxEditing
                :allow-updating="true"
                :allow-adding="false"
                mode="cell"
                :allow-deleting="true"
                :use-icons="true"
              />

              <DxPaging :page-size="50" />
              <DxPager
                :show-page-size-selector="true"
                :allowed-page-sizes="pageSizes"
                :show-info="true"
              />
              <DxHeaderFilter :visible="true" />
              <DxFilterRow :visible="true" />
              <DxFilterPanel :visible="true" />
              <DxColumn data-field="id" caption="ID" :visible="true" />
              <DxSelection mode="multiple" :allowSelectAll="true" />
              <!-- <DxColumn
                data-field="refnuM01"
                caption="Oturum Kodu"
                :allow-editing="false"
                :visible="true"
                sortOrder="desc"
                :group-index="0"
              /> -->
              <DxColumn
                data-field="refnuM01"
                sortOrder="desc"
                :group-index="0"
                group-cell-template="groupCellTemplate"
              />

              <template #groupCellTemplate="{ data }">
                <div class="vx-row">
                  <div class="vx-col">{{ data.value }}. Oturum</div>
                  <div class="vx-col">
                    <vs-button
                      color="success"
                      icon="icon-print"
                      icon-pack="feather"
                      class="w-full"
                      style="float: right !important; padding: 3px"
                      @click="
                        () => {
                          seciliPopup = true;
                          selectedOturumRow = data.value;
                        }
                      "
                    >
                      Tümüne Gönder
                    </vs-button>
                  </div>
                  <div class="vx-col">
                    <vs-button
                      color="danger"
                      icon="icon-print"
                      icon-pack="feather"
                      class="w-full"
                      style="float: right !important; padding: 3px"
                      @click="
                        () => {
                          silmePopup = true;
                          selectedDeleteRow = data.value;
                        }
                      "
                    >
                      Tümünü Sil
                    </vs-button>
                  </div>
                </div>
              </template>
              <DxColumn
                data-field="createDate"
                caption="Oluşturma Tarihi"
                :allow-editing="false"
                :visible="true"
                dataType="datetime"
              />
              <DxColumn
                data-field="reftexT08"
                caption="Firma Adı"
                :allow-editing="false"
                :visible="true"
              />
              <DxColumn
                data-field="reftexT10"
                caption="Kontakt Adı"
                :allow-editing="false"
                :visible="true"
              />
              <DxColumn
                data-field="reftexT07"
                caption="Firma Mail Adresi"
                :allow-editing="false"
                :visible="true"
              />
              <DxColumn
                data-field="reftexT06"
                caption="Mail Şablonu Adı"
                :allow-editing="false"
                :visible="true"
              />
              <DxColumn
                data-field="reftexT09"
                caption="Gönderen Mail Adresi"
                :allow-editing="false"
                :visible="true"
              />
              <DxColumn
                :width="120"
                cellTemplate="activityTemp"
                caption="Aktivite Durumu"
              ></DxColumn>
              <template #activityTemp="{ data }">
                <div v-if="data.data.reftexT02 === 'true'">
                  <vx-tooltip
                    style="float: center"
                    text="Henüz Aktivite Oluşturulmadı"
                    v-if="data.data.refnuM02 === 0"
                  >
                    <vs-button
                      style="margin-left: 30%"
                      radius
                      color="dark"
                      type="filled"
                      icon-pack="feather"
                      icon="icon-activity"
                    ></vs-button>
                  </vx-tooltip>
                  <vx-tooltip
                    text="Aktivite Oluşturuldu"
                    style="float: center"
                    v-else
                  >
                    <vs-button
                      style="margin-left: 30%"
                      radius
                      color="success"
                      type="filled"
                      icon-pack="feather"
                      icon="icon-activity"
                    ></vs-button>
                  </vx-tooltip>
                </div>
                <div style="text-align: center" v-else>
                  <p>Yok</p>
                </div>
              </template>
              <DxColumn
                :width="100"
                cellTemplate="mailTemp"
                caption="Mail Durumu"
              ></DxColumn>
              <template #mailTemp="{ data }">
                <div class="flex flex-wrap">
                  <vx-tooltip
                    text="Henüz Mail Gönderilmedi"
                    v-if="data.data.refnuM03 === 0"
                  >
                    <vs-button
                      style="margin-left: 20px"
                      radius
                      color="dark"
                      type="filled"
                      icon-pack="feather"
                      icon="icon-mail"
                    ></vs-button>
                  </vx-tooltip>
                  <vx-tooltip text="Mail Gönderildi" v-else>
                    <vs-button
                      style="margin-left: 20px"
                      radius
                      color="success"
                      type="filled"
                      icon-pack="feather"
                      icon="icon-mail"
                    ></vs-button>
                  </vx-tooltip>
                </div>
              </template>
              <DxColumn
                :width="120"
                :fixed="true"
                caption="İşlemler"
                fixedPosition="right"
                cellTemplate="template"
              ></DxColumn>
              <template #template="{ data }">
                <div class="flex flex-wrap">
                  <vx-tooltip
                    text="Email Gönder"
                    style="text-align: center; margin: auto"
                    v-if="data.data.refnuM03 === 0"
                  >
                    <vs-button
                      color="warning"
                      @click="sendEmail(data.data)"
                      style="
                        padding: 0.2rem 2rem !important;
                        padding-left: 0px !important;
                        width: 40px;
                      "
                    >
                      <vs-avatar
                        style="height: 100%"
                        icon-pack="feather"
                        icon="icon-send"
                      />
                    </vs-button>
                  </vx-tooltip>
                  <vx-tooltip
                    text="Aktivite Oluştur"
                    style="text-align: center; margin: auto"
                    v-if="
                      data.data.reftexT02 === 'true' || data.data.refnuM02 === 0
                    "
                  >
                    <vs-button
                      color="warning"
                      @click="sendActivity(data.data)"
                      style="
                        padding: 0.2rem 2rem !important;
                        padding-left: 0px !important;
                        width: 40px;
                      "
                    >
                      <vs-avatar
                        style="height: 100%"
                        icon-pack="feather"
                        icon="icon-activity"
                      />
                    </vs-button>
                  </vx-tooltip>
                </div>
              </template>
            </DxDataGrid>
          </div>
        </div>
      </div>
    </div>
    <vs-popup
      class="holamundo"
      title="Uyarı"
      height="auto"
      :active.sync="seciliPopup"
      ><div class="text" style="margin: 5% !important">
        <p style="text-align: center !important">
          <b>
            Oturumun Tümüne Mail Gönderme İşlemi Yapmak İstediğinize Emin
            Misiniz?</b
          >
        </p>
      </div>

      <div class="vx-row" style="margin: 5% !important">
        <div class="vx-col sm:w-1/2 w-full">
          <vs-button
            color="success"
            type="border"
            class="w-full"
            @click="oturumGonder()"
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
      title="Uyarı"
      height="auto"
      :active.sync="silmePopup"
      ><div class="text" style="margin: 5% !important">
        <p style="text-align: center !important">
          <b> Silme İşlemi Yapmak İstediğinize Emin Misiniz?</b>
        </p>
      </div>

      <div class="vx-row" style="margin: 5% !important">
        <div class="vx-col sm:w-1/2 w-full">
          <vs-button
            color="success"
            type="border"
            class="w-full"
            @click="oturumSil()"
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
  DxForm,
  DxPaging,
  DxScrolling,
  DxEditing,
  DxFormat,
  DxLookup,
  DxToolbar,
  DxItem,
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
import moment from "moment";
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

export default {
  props: ["url", "comp"],
  components: {
    DxCheckBox,
    flatPickr,
    DxPopup,
    Datepicker,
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
    DxAsyncRule,
    moment,
  },
  data() {
    return {
      role: "TOPLUMAILGONDERIMI",
      phonePattern: "^5[0-9]{9}$",
      users: [],
      gelenData: new DataSource({
        store: new ArrayStore({
          data: null,
          key: "ID",
        }),
      }),
      selectedGroup: false,
      roles: [],
      options: [],
      selectedItemKeys: [],
      selectionChanged: (data) => {
        this.selectedItemKeys = data.selectedRowKeys;
      },
      kriterler: {
        barkod: "",
        kodAdSource: {},
      },
      pageSizes: [50, 100, 200, 500],
      filterBuilderPopupPosition: {
        of: window,
        at: "top",
        my: "top",
        offset: { y: 10 },
      },
      selectedRows: [],
      silmePopup: false,
      seciliPopup: false,
      selectedDeleteRow: "",
      selectedOturumRow: "",
    };
  },

  async created() {},
  methods: {
    async seciliSil() {
      this.selectedRows.forEach((x) => {
        this.$http
          .delete("GenelAmacli/Delete?id=" + x.id)
          .then((response) => {
            this.$vs.notify({
              title: "Başarılı",
              text: "Silme Başarılı.",
              color: "success",
              position: "top-center",
            });
            this.gelenData.store()._array.forEach((a) => {
              if (a.id == x.id) {
                this.gelenData.store().remove(a);
              }
            });
            this.gelenData.reload();
          })
          .catch((error) => {
            this.$vs.notify({
              title: "Hata",
              text: error.response.data,
              color: "danger",
              position: "top-center",
            });
          });
      });
      this.selectedRows = [];
    },
    async seciliGonder() {
      this.$vs.loading();
      //console.log(this.selectedRows.length);

      var don = 0;
      if (this.selectedRows.length > 0) {
        don = this.selectedRows.length;
      }
      //console.log(don);
      var say = 0;
      this.selectedRows.forEach(async (x) => {
        if (x.reftexT07 != "") {
          say = say + 1;
          this.$vs.notify({
            title: "Başarılı",
            text: say + "/" + don + "Mail Gönderildi",
            color: "success",
            position: "bottom-right",
          });
          const reqItem = {
            id: x.id,
            REFTEXT01: x.reftexT01,
            REFTEXT02: x.reftexT02,
            REFTEXT03: x.reftexT03, //Mail Şablonu
            REFTEXT04: x.reftexT04, //Mail Adresi Bilgisi
            REFTEXT05: x.reftexT05, //Satır Datası
            REFTEXT06: x.reftexT06, //Şablon Adı
            REFTEXT07: x.reftexT07, //Kime Attığım
            REFTEXT08: x.reftexT08, //Firma Kodu Attığım
            REFTEXT09: x.reftexT09,
            REFTEXT10: x.reftexT10, //Firma kontakt kodu Attığım
            REFNUM01: x.refnuM01, //Oturum id Si
            REFNUM02: x.refnuM02, //activite gittimi
            REFNUM03: x.refnuM03, //mail gittimi
            REFNUM04: x.refnuM04,
            REFNUM05: x.refnuM05,
            REFNUM06: x.refnuM06,
            REFNUM07: x.refnuM07,
            REFNUM08: x.refnuM08,
            REFNUM09: x.refnuM09,
            REFNUM10: x.refnuM10,
          };
          await this.$http
            .post("TopluEmail/SendMail", reqItem)
            .then((response) => {
              var satirlar = this.gelenData.store()._array;
              satirlar.forEach((or) => {
                if (response.data.id == or.id) {
                  or.refnuM03 = response.data.refnuM03;
                }
              });
              this.dataSource.reload();
              //sATIR İÇİNDE DÖN SONRA REF
            })
            .catch((error) => {
              this.$vs.notify({
                title: "Hata",
                text: error.response.data,
                color: "danger",
                position: "top-center",
              });
              this.$vs.loading.close();
            });
        }
      });
      this.$vs.notify({
        title: "Başarılı",
        text: "Mailler Gönderildi",
        color: "success",
        position: "top-center",
      });
      this.listele();
      this.seciliPopup = false;

      this.selectedRows = [];
      this.$vs.loading.close();
    },
    async oturumGonder() {
      this.$vs.loading();
      //Seçili Oturumda Tümüne Gönder
      var sendRows = [];
      var orders = this.gelenData.store()._array;
      orders.forEach((or) => {
        if (or.refnuM01 == this.selectedOturumRow) {
          sendRows.push(or);
        }
      });
      //Satırları Aldım Şimdi Tek Tek Gönder
      var don = 0;
      if (sendRows.length > 0) {
        don = sendRows.length;
      }
      //console.log(don);
      var say = 0;
      sendRows.forEach(async (x) => {
        if (x.reftexT07 != "") {
          say = say + 1;
          this.$vs.notify({
            title: "Başarılı",
            text: say + "/" + don + "Mail Gönderildi",
            color: "success",
            position: "bottom-right",
          });
          const reqItem = {
            id: x.id,
            REFTEXT01: x.reftexT01,
            REFTEXT02: x.reftexT02,
            REFTEXT03: x.reftexT03, //Mail Şablonu
            REFTEXT04: x.reftexT04, //Mail Adresi Bilgisi
            REFTEXT05: x.reftexT05, //Satır Datası
            REFTEXT06: x.reftexT06, //Şablon Adı
            REFTEXT07: x.reftexT07, //Kime Attığım
            REFTEXT08: x.reftexT08, //Firma Kodu Attığım
            REFTEXT09: x.reftexT09,
            REFTEXT10: x.reftexT10, //Firma kontakt kodu Attığım
            REFNUM01: x.refnuM01, //Oturum id Si
            REFNUM02: x.refnuM02, //activite gittimi
            REFNUM03: x.refnuM03, //mail gittimi
            REFNUM04: x.refnuM04,
            REFNUM05: x.refnuM05,
            REFNUM06: x.refnuM06,
            REFNUM07: x.refnuM07,
            REFNUM08: x.refnuM08,
            REFNUM09: x.refnuM09,
            REFNUM10: x.refnuM10,
          };
          await this.$http
            .post("TopluEmail/SendMail", reqItem)
            .then((response) => {
              var satirlar = this.gelenData.store()._array;
              satirlar.forEach((or) => {
                if (response.data.id == or.id) {
                  or.refnuM03 = response.data.refnuM03;
                }
              });
              this.dataSource.reload();
              //sATIR İÇİNDE DÖN SONRA REF
            })
            .catch((error) => {
              this.$vs.notify({
                title: "Hata",
                text: error.response.data,
                color: "danger",
                position: "top-center",
              });
              this.$vs.loading.close();
            });
        }
      });
      this.$vs.notify({
        title: "Başarılı",
        text: "Mailler Gönderildi",
        color: "success",
        position: "top-center",
      });
      this.listele();
      this.seciliPopup = false;
      this.$vs.loading.close();
    },
    async oturumSil() {
      //console.log(this.selectedDeleteRow);

      //Seçili Oturumda Tümüne Gönder
      var sendRows = [];
      var orders = this.gelenData.store()._array;
      orders.forEach((or) => {
        if (or.refnuM01 == this.selectedDeleteRow) {
          sendRows.push(or);
        }
      });
      sendRows.forEach((x) => {
        this.$http
          .delete("GenelAmacli/Delete?id=" + x.id)
          .then((response) => {
            this.$vs.notify({
              title: "Başarılı",
              text: "Silme Başarılı.",
              color: "success",
              position: "top-center",
            });
            this.gelenData.store()._array.forEach((a) => {
              if (a.id == x.id) {
                this.gelenData.store().remove(a);
              }
            });
            this.gelenData.reload();
          })
          .catch((error) => {
            this.$vs.notify({
              title: "Hata",
              text: error.response.data,
              color: "danger",
              position: "top-center",
            });
          });
      });
      this.silmePopup = false;
    },
    async onSelectionChanged(e) {
      this.selectedRows = e.selectedRowsData;
      //console.log(this.selectedRows);
    },
    async sendEmail(data) {
      if (data.reftexT07 == "" || data.reftexT07 == null) {
        this.$vs.notify({
          title: "Dikkat",
          text: "Mail Adresi Bulunamadı",
          color: "danger",
          position: "top-center",
        });
        return;
      }
      this.$vs.loading();
      const reqItem = {
        id: data.id,
        REFTEXT01: data.reftexT01,
        REFTEXT02: data.reftexT02,
        REFTEXT03: data.reftexT03, //Mail Şablonu
        REFTEXT04: data.reftexT04, //Mail Adresi Bilgisi
        REFTEXT05: data.reftexT05, //Satır Datası
        REFTEXT06: data.reftexT06, //Şablon Adı
        REFTEXT07: data.reftexT07, //Kime Attığım
        REFTEXT08: data.reftexT08, //Firma Kodu Attığım
        REFTEXT09: data.reftexT09,
        REFTEXT10: data.reftexT10, //Firma kontakt kodu Attığım
        REFNUM01: data.refnuM01, //Oturum id Si
        REFNUM02: data.refnuM02, //activite gittimi
        REFNUM03: data.refnuM03, //mail gittimi
        REFNUM04: data.refnuM04,
        REFNUM05: data.refnuM05,
        REFNUM06: data.refnuM06,
        REFNUM07: data.refnuM07,
        REFNUM08: data.refnuM08,
        REFNUM09: data.refnuM09,
        REFNUM10: data.refnuM10,
      };

      this.$http
        .post("TopluEmail/SendMail", reqItem)
        .then((response) => {
          this.$vs.notify({
            title: "Başarılı",
            text: "Mail Gönderildi",
            color: "success",
            position: "top-center",
          });
          this.$vs.loading.close();
          var satirlar = this.gelenData.store()._array;
          satirlar.forEach((or) => {
            if (response.data.id == or.id) {
              or.refnuM03 = response.data.refnuM03;
            }
          });
          this.dataSource.reload();
        })
        .catch((error) => {
          this.$vs.notify({
            title: "Hata",
            text: error.response.data,
            color: "danger",
            position: "top-center",
          });
          this.$vs.loading.close();
        });
      this.$vs.loading.close();
    },
    async sendActivity(data) {
      // console.log(data);
    },
    async listele() {
      this.getTabloDatasi();
    },
    closePopup() {
      this.seciliPopup = false;
      this.silmePopup = false;
    },
    //Alttaki Tablo doldurma kısmı başlangıçla tetikleniyor
    async getTabloDatasi() {
      this.$vs.loading();
      try {
        // bu kısımda 2 li denetim mevcut GetByRef02 içeri 2 parametre alıyr ref01 ve ref02 kontrolü var
        var response = await this.$http.get(
          "GenelAmacli/GetByRef01?ref01=" + this.role
        );
        if (response.status == 200) {
          this.gelenData = new DataSource({
            store: new ArrayStore({
              data: response.data,
              key: "",
            }),
          });
        } else {
          this.$vs.notify({
            title: "Hata",
            text: response.data,
            color: "danger",
            position: "top-center",
          });
        }
        this.$vs.loading.close();
      } catch (e) {
        this.$vs.loading.close();
        this.$vs.notify({
          title: "Hata",
          text: "Bir sorun oluştu lütfen daha sonra tekrar deneyiniz.",
          color: "danger",
          position: "top-center",
        });
      }
    },

    //Alttaki Tablodaki Silme kısmı
    async removeRecord(e) {
      if (e.data.REFTEXT01 == "") {
        return;
      }
      this.$http
        .delete("GenelAmacli/Delete?id=" + e.data.id)
        .then((response) => {
          this.$vs.notify({
            title: "Başarılı",
            text: "Silme Başarılı.",
            color: "success",
            position: "top-center",
          });
        })
        .catch((error) => {
          this.$vs.notify({
            title: "Hata",
            text: error.response.data,
            color: "danger",
            position: "top-center",
          });
        });
    },
  },
};
</script>

<style lang="scss">
@import "@/assets/scss/vuexy/pages/profile.scss";
</style>
