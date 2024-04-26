<template>
  <div>
    <div class="vx-row" style="margin-top:20px">
      <div class="vx-col w-full lg:w-1/2">
        <vs-input style="width: 100%" label="Dosya Adı" v-model="fileName" />
      </div>
      <div class="vx-col w-full lg:w-1/2">
        <vs-button @click="listele()" class="w-full mt-6">Makro Hatayı Getir</vs-button>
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
  DxTotalItem,
  DxSummary
} from "devextreme-vue/data-grid";
import moment from "moment";
import notify from "devextreme/ui/notify";
import DataSource from "devextreme/data/data_source";
import ArrayStore from "devextreme/data/array_store";
import vSelect from "vue-select";
import axios from "axios";
export default {
  components: {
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
    DxTotalItem,
    DxSummary,
    moment,
    notify,
    DataSource,
    ArrayStore,
    vSelect
  },
  data() {
    return {
      dataSource: new DataSource({
        store: new ArrayStore({
          data: null,
          key: "ID"
        })
      }),
      pageSizes: [50, 100, 200, 500],
      kisiler: null,
      kriterler: {
        barkod: "",
        kodAdSource: {}
      },
      options: [],
      evraklar: null,
      revizyonDatalar: null,
      revizyonPopup: false,
      revizyonGor: false,
      oturumSahibi: "",
      revizyonNo: "",
      fileName: ""
    };
  },

  methods: {
    async text() {
      var token = localStorage.getItem("UserToken");
      const config = {
        method: "get",
        url:
          "https://api.d7ksuper.com/api/Document/GetName?fileName=" +
          this.fileName, // API endpoint URL
        responseType: "blob", // Dosyanın Blob olarak işlenmesini sağlar
        headers: {
          Authorization: "Bearer " + token // Token burada ekleniyor
        }
      };
      this.$vs.loading();
      axios(config)
        .then(response => {
          //const fileURL = window.URL.createObjectURL(new Blob([response.data]));
          const fileURL = window.URL.createObjectURL(
            new Blob([response.data], { type: "application/pdf" })
          );
          const fileLink = document.createElement("a");
          fileLink.href = fileURL;
          fileLink.setAttribute("target", "_blank"); // Yeni sekmede açılır

          //fileLink.setAttribute("download", this.fileName);
          fileLink.click();
          this.$vs.loading.close();
          this.fileName = "";
        })
        .catch(error => {
          console.error("Error downloading the file:", error);
        });
    },
    // Test makrosu
    async listele() {
      var json = {
        Name: "Ahmet Emin Kurt"
      };
      var jsonconvert = JSON.stringify(json);
      var request = {
        FunctionName: "d7kRun",
        MacroName: "D7KSUP007",
        JsonParams: jsonconvert,
        MacroKey: "HataTest"
      };

      try {
        await this.$http
          .post("Com/RunMacroWithAuth", request)
          .then(response => {
            if (response.status == 200) {
              if (response.data.succeeded == false) {
                this.$vs.loading.close();
                this.$vs.dialog({
                  color: "danger",
                  title: "Makro Hatası",
                  text: response.data.message,
                  acceptText: "Kapat",
                  accept: null
                });
                return;
              } else {
                this.$vs.loading.close();
                this.$vs.notify({
                  color: "success",
                  title: "Başarılı",
                  text: "İşlem Başarılı"
                });
              }
            } else {
              console.log(response);
              // Api dönüş hatasına bakıcam
              this.$vs.loading.close();
              this.$vs.dialog({
                color: "danger",
                title: "Api Hatası",
                text: response.data.message,
                position: "top-center"
              });
            }
          });
      } catch {
        this.$vs.loading.close();
        this.$vs.dialog({
          color: "danger",
          title: "Web Hatası",
          text:
            "Web tarafın bir sorun oluştu sistem yöneticiniz ile görüşünüz.!",
          acceptText: "Kapat",
          accept: null
        });
      }
    },
    async listele2() {
      var json = {
        Name: "Ahmet Emin Kurt"
      };
      var jsonconvert = JSON.stringify(json);
      var request = {
        FunctionName: "d7kRun",
        MacroName: "D7KSUP007",
        JsonParams: jsonconvert
      };
      var response0 = await this.$http.post("Com/MacroRunnerWithAuth", request);
    }
  }
};
</script>

<style>
</style>