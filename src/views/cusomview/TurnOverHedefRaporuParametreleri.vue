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
              color="warning"
              icon="icon-print"
              icon-pack="feather"
              class="w-full"
              style="height: 100%; float: right !important"
              @click="onSaving"
            >
              Kaydet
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
              icon="icon-plus"
              icon-pack="feather"
              class="w-full"
              style="height: 100%; float: right !important"
              @click="SatirEkle"
            >
              Parametre Ekle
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
         
     
        </div>
        <div class="vx-col w-full lg:w-full">
          
  
          <div
            class="vx-row w-full"
            style="margin-left: 0px; margin-top: 2% !important"
          >
            <div class="vx-row w-full" style="width: 100%; margin: 0px">
              <DxDataGrid
                
                :data-source="gelenData"
                :show-borders="true"
                :remote-operations="false"
                :column-min-width="50"
                :selected-row-keys="selectedItemKeys"
                :show-row-lines="true"
                :word-wrap-enabled="true"
                @row-updated="editRecord"
                @row-removed="removeRecord"
              
       
              >
                <DxEditing
                  :allow-updating="true"
                  :allow-adding="false"
                  mode="cell"
                  :allow-deleting="true"
                  :use-icons="true"
                />
  
                <DxPaging :enabled="false" />
                <DxPager
                  :show-page-size-selector="true"
                  allowed-page-sizes="20"
                  :show-info="true"
                  :enabled="false"
                />
                <DxHeaderFilter :visible="true" />
                <DxFilterRow :visible="true" />
                <DxFilterPanel :visible="true" />
                <DxColumn data-field="ID" caption="ID" :visible="false" />
  
                <DxColumn
                  data-field="reftexT01"
                  caption="Referans"
                  :allow-editing="true"
                  :visible="false"
                />
                <DxColumn
                  data-field="reftexT02"
                  caption="Ürün Grubu"
                  :allow-editing="true"
                  :visible="true"
                />
                <DxColumn
                  data-field="reftexT03"
                  caption="Malzeme Cinsi"
                  :allow-editing="true"
                  :visible="true"
                />
                <DxColumn
                data-field="refnuM01"
                caption="Hedef Değer"
                format="#,##0"
                dataType="number"
                :allow-editing="true"
                :visible="true"
              />
                
              </DxDataGrid>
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
    },
    data() {
      return {
        role: "TurnOverHedefRaporuParametreleri",
        phonePattern: "^5[0-9]{9}$",
        users: [],
        gelenData: new DataSource({
          store: new ArrayStore({
            data: null,
            key: "ID",
          }),
        }),
        source: new DataSource({
          store: new ArrayStore({
            data: null,
            key: "ID",
          }),
        }),
        roles: [],
        options: [],
        selectedItemKeys: [],
        selectionChanged: (data) => {
          this.selectedItemKeys = data.selectedRowKeys;
        },
        kriterler: {
          REFTEXT01:""
        },
        pageSizes: [50, 100, 200, 500],
        filterBuilderPopupPosition: {
          of: window,
          at: "top",
          my: "top",
          offset: { y: 10 },
        },
      };
    },
  
  methods: {
  
      //Alttaki Tablo doldurma kısmı başlangıçla tetikleniyor
      async listele() {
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
      async SatirEkle() {
        console.log();
        this.gelenData
          .store()
          .insert(this.kriterler)
          .then(() => this.gelenData.reload());
         

      },
  
      //Üstteki tablodaki kaydet kısmı
      async onSaving(e) {
        if (
          this.gelenData.store()._array == null ||
          this.gelenData.store()._array == ""
        ) {
           
          notify("Lütfen ürün seçiniz!", "error", 1000);
          return;
        }
        console.log(this.gelenData.store()._array);
        this.$vs.loading();
  
        var orders = this.gelenData
          .store()
          ._array.filter((f) => f.REFTEXT01 == "" );

        console.log(orders);
        const req = [];
        orders.forEach((or) => {
          const reqItem = {
            REFTEXT01: this.role,
            REFTEXT02: or.reftexT02,
            REFTEXT03: or.reftexT03,
            REFTEXT04: "",
            REFTEXT05: "",
            REFTEXT06: "",
            REFTEXT07: "",
            REFTEXT08: "",
            REFTEXT09: "",
            REFTEXT10: "",
            REFNUM01: or.refnuM01,
            REFNUM02: 0,
            REFNUM03: 0,
            REFNUM04: 0,
            REFNUM05: 0,
            REFNUM06: 0,
            REFNUM07: 0,
            REFNUM08: 0,
            REFNUM09: 0,
            REFNUM10: 0,
          };
          req.push(reqItem);
        });
       
        console.log(req);
         
        this.$http
          .post("GenelAmacli/CreateList", req)
          .then((response) => {
            this.$vs.notify({
              title: "Başarılı",
              text: "Kayıt başarılı.",
              color: "success",
              position: "top-center",
            });
            this.listele();
  
            this.$vs.loading.close();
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
      },
  
      //Alttaki Tablodaki update kısmı
    async editRecord(e) {
      
        if (e.data.REFTEXT01 == "" ) {
          return;
        }
 
        let newRecordRequest = {
          id: e.data.id,
          REFTEXT01: this.role,
          REFTEXT02: e.data.reftexT02,
          REFTEXT03: e.data.reftexT03,
          REFTEXT04: "",
          REFTEXT05: "",
          REFTEXT06: "",
          REFTEXT07: "",
          REFTEXT08: "",
          REFTEXT09: "",
          REFTEXT10: "",
          REFNUM01: e.data.refnuM01,
          REFNUM02: 0,
          REFNUM03: 0,
          REFNUM04: 0,
          REFNUM05: 0,
          REFNUM06: 0,
          REFNUM07: 0,
          REFNUM08: 0,
          REFNUM09: 0,
          REFNUM10: 0,
        };
 
        this.$http
          .put("GenelAmacli/Update", newRecordRequest)
          .then((response) => {
            this.$vs.notify({
              title: "Başarılı",
              text: "Güncellendi.",
              color: "success",
              position: "top-center",
            });
          })
          .catch((error) => {
            window.setTimeout(function () {
              e.component.cancelEditData();
            }, 0);
            this.$vs.notify({
              title: "Hata",
              text: error.response.data,
              color: "danger",
              position: "top-center",
            });
          });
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

  async created() {
    //await this.listele();
    //await this.SelectRole();
  },
   
  };
  </script>
 
  