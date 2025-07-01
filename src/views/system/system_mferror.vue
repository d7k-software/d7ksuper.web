<template>
  <div id="profile-page">
    <vx-card class="mt-base">
      <div class="vx-row">
        <div class="vx-col lg:w-1/12 mt-3">
          <vs-button color="danger" class="w-full mt-5" @click="mferrorTemizle">
            Sil
          </vs-button>
        </div>
        <div class="vx-col lg:w-3/12">
          <vs-input
            class="w-full"
            v-model="selectedMacro"
            label="Makro Adı"
          ></vs-input>
        </div>

        <div class="vx-col lg:w-3/12">
          <vs-select
            label="Kullanıcı"
            autocomplete
            class="w-full"
            v-model="selectedUser"
          >
            <vs-select-item
              :value="user"
              :text="user.email"
              v-for="(user, index) in users"
              :key="index"
            />
          </vs-select>
        </div>
        <div class="vx-col lg:w-3/12">
          <vs-select
            label="Firma"
            autocomplete
            class="w-full"
            v-model="selectedCustomer"
          >
            <vs-select-item
              :value="customer"
              :text="customer.caption"
              v-for="(customer, index) in customers"
              :key="index"
            />
          </vs-select>
        </div>
        <div class="vx-col lg:w-1/12 mt-3">
          <vs-button color="danger" class="w-full mt-5" @click="selectedClear">
            Temizle
          </vs-button>
        </div>
        <div class="vx-col lg:w-1/12 mt-6">
          <vs-button color="success" class="w-full mt-2" @click="macroSend">
            Getir
          </vs-button>
        </div>
      </div>
    </vx-card>
    <vx-card class="mt-base">
      <div class="vx-row">
        <div class="vx-col w-full">
          <AceEditor
            ref="aceEditor"
            v-model="logSatir"
            height="70vh"
            width="97%"
            lang="sql"
            :theme="themeSelect"
            :options="{
              tabSize: 4,
              fontSize: 15,
              showPrintMargin: false,
              useWorker: true,
            }"
          />
        </div>
      </div>
    </vx-card>
  </div>
</template>

<script>
import {
  DxDataGrid,
  DxColumn,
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
} from "devextreme-vue/data-grid";
import services from "../../adminServices";
import notify from "devextreme/ui/notify";
import AceEditor from "vue2-ace-editor";
import "brace/theme/monokai";
import "brace/snippets/sql";
import "brace/mode/sql";
import "brace/mode/java";
import "brace/mode/json";
import "brace/mode/text";
import "brace/theme/kuroir";
import "brace/theme/xcode";
import "brace/theme/dreamweaver";
import "brace/ext/searchbox"; // Arama için şart!
export default {
  components: {
    DxDataGrid,
    DxColumn,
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
    notify,
    AceEditor,
  },
  data() {
    return {
      logs: [],
      isNavOpen: false,
      newsData: [],
      customers: [],
      users: [],
      selectedUser: null,
      selectedCustomer: null,
      wasSidebarOpen: null,
      pageSizes: [50, 100, 200, 500],
      filterBuilderPopupPosition: {
        of: window,
        at: "top",
        my: "top",
        offset: { y: 10 },
      },
      logSatir: "",
      themeSelect: "dreamweaver",
      selectedMacro: "D7KSUP007",
    };
  },
  created() {
    this.getCustomers();
    this.getUsers();
  },
  methods: {
    async mferrorTemizle() {
      if (this.selectedUser == "" || this.selectedUser == null) {
        this.$vs.notify({
          color: "danger",
          title: "Hata..",
          text: "Kullanıcı Boş Olamaz..!",
        });
        return;
      }
      if (this.selectedCustomer == "" || this.selectedCustomer == null) {
        this.$vs.notify({
          color: "danger",
          title: "Hata..",
          text: "Şirket Seçimi Boş Olamaz..!",
        });
        return;
      }
      if (this.selectedMacro == "" || this.selectedMacro == null) {
        this.$vs.notify({
          color: "danger",
          title: "Hata..",
          text: "Makro Adı Boş Olamaz..!",
        });
        return;
      }
      this.$vs.dialog({
        type: "confirm",
        color: "danger",
        title: `MF Error Temizle`,
        text: "MF Error dosyasını temizlemek istediğinize eminmisiniz ?",
        acceptText: "Evet",
        cancelText: "Vazgeç",
        accept: async () => {
          this.$vs.loading();
          var jsonmodel = {
            EVRAKNO: "",
          };
          var jsonconvert = JSON.stringify(jsonmodel);
          var request = {
            FunctionName: "d7kRun",
            MacroName: this.selectedMacro,
            JsonParams: jsonconvert,
            MacroKey: "MferrorHataTemizle",
          };
          var req = {
            email: this.selectedUser.email,
            companyId: this.selectedCustomer.id,
            macroRequest: request,
          };

          this.$vs.loading();
          await this.$http
            .post("Com/RunMacroAsUser", req)
            .then(async (response0) => {
              var response = JSON.parse(response0.data.data);
              if (response.result == true) {
                this.$vs.loading.close();
                await this.macroSend();
                this.$vs.notify({
                  color: "success",
                  title: "Başarılı..",
                  text: "İşlem Başarılı..",
                });
              } else {
                this.$vs.loading.close();
                this.$vs.dialog({
                  color: "danger",
                  title: "Hata..",
                  text: response.Messa,
                  acceptText: "Tamam",
                });
              }
            })
            .catch((response) => {
              this.$vs.loading.close();
              this.$vs.dialog({
                title: "Hata",
                text: response.message,
                color: "danger",
                acceptText: "Tamam",
              });
            });
        },
      });
    },
    formatLog(rawData) {
      if (!rawData) return "";
      return rawData
        .split(/>>>>\s*<<<<\s*/g)
        .map((s) => s.trim())
        .filter((s) => s)
        .reverse()
        .join("\n");
    },
    async selectedClear() {
      this.logs = [];
      this.selectedCustomer = null;
      this.selectedUser = null;
      this.logSatir = "";
    },
    async getCustomers() {
      this.customers = await services.get("Company/GetCompany", this);
    },
    async getUsers() {
      this.users = await services.get("User/GetDemoUsers", this);
    },
    async macroSend() {
      if (this.selectedUser == "" || this.selectedUser == null) {
        this.$vs.notify({
          color: "danger",
          title: "Hata..",
          text: "Kullanıcı Boş Olamaz..!",
        });
        return;
      }
      if (this.selectedCustomer == "" || this.selectedCustomer == null) {
        this.$vs.notify({
          color: "danger",
          title: "Hata..",
          text: "Şirket Seçimi Boş Olamaz..!",
        });
        return;
      }
      if (this.selectedMacro == "" || this.selectedMacro == null) {
        this.$vs.notify({
          color: "danger",
          title: "Hata..",
          text: "Makro Adı Boş Olamaz..!",
        });
        return;
      }
      const jsonmodel = { EVRAKNO: "" };
      const request = {
        FunctionName: "d7kRun",
        MacroName: this.selectedMacro,
        JsonParams: JSON.stringify(jsonmodel),
        MacroKey: "MferrorHataGetir",
      };

      const req = {
        email: this.selectedUser.email,
        companyId: this.selectedCustomer.id,
        macroRequest: request,
      };

      this.$vs.loading();

      try {
        const response = await this.$http.post("Com/RunMacroAsUser", req);
        const res = response.data;

        if (res.succeeded) {
          // response.data içinde "data" JSON string olarak geliyor, onu parse et
          const macroResult = JSON.parse(res.data);

          this.logSatir = this.formatLog(macroResult.data); // varsa formatLog uygula
          this.$vs.notify({
            color: "success",
            title: "Başarılı",
            text: "Makro başarıyla çalıştırıldı",
          });
        } else {
          this.$vs.dialog({
            color: "danger",
            title: "Hata",
            text: res.message || "Makro çalıştırılamadı",
            acceptText: "Tamam",
          });
        }
      } catch (error) {
        // Buraya genelde ağ hatası, 500 vs düşer
        const errMsg =
          (error.response &&
            error.response.data &&
            error.response.data.message) ||
          error.message ||
          "Bilinmeyen bir hata oluştu.";
        this.$vs.dialog({
          color: "danger",
          title: "İstek Hatası",
          text: errMsg,
          acceptText: "Tamam",
        });
      } finally {
        this.$vs.loading.close();
      }
    },
  },
};
</script>
