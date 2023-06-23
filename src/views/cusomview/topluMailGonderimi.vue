<template>
  <div>
    <!-- COL AREA -->
    <div class="vx-row" style="margin-top: 5px !important">
      <!-- COL 2 -->
      <div class="vx-col w-full lg:w-9/12"></div>
      <div class="vx-col w-full lg:w-1/12">
        <vs-button style="width: 150px; float: left" width="100%" @click="ListeleClick()">LİSTELE</vs-button>
      </div>
      <div class="vx-col w-full lg:w-2/12">
        <vs-button
          style="width: 280px; float: right"
          class="dropbtn"
          color="success"
          type="filled"
          @click="popupSend()"
        >Mail Gönderim Oturum Oluştur</vs-button>
      </div>
    </div>
    <!-- COL 2 -->
    <div class="vx-row" style="margin-top: 15px !important">
      <div class="vx-col w-full">
        <DxDataGrid
          :data-source="dataSource"
          :remote-operations="false"
          :allow-column-resizing="true"
          :allow-column-reordering="true"
          column-resizing-mode="widget"
          :row-alternation-enabled="true"
          :column-min-width="50"
          :show-borders="true"
          @selection-changed="onSelectionChanged"
        >
          <DxEditing
            :allow-updating="false"
            :allow-adding="false"
            :allow-deleting="false"
            mode="popup"
          ></DxEditing>
          <DxPaging :page-size="10" />
          <DxPager
            :show-page-size-selector="true"
            :allowed-page-sizes="pageSizes"
            :show-info="true"
          />
          <DxSelection :recursive="recursive" mode="multiple" />
          <DxFilterRow :visible="true" />
          <DxFilterPanel :visible="true" />
          <DxFilterBuilderPopup :position="filterBuilderPopupPosition" />
          <DxHeaderFilter :visible="true" />
          <DxColumn data-field="TIP" caption="Tip" />
          <!-- <DxColumn data-field="KOD" caption="Firma Kodu" /> -->
          <DxColumn data-field="AD" caption="Firma Adı" />

          <!-- <DxColumn data-field="KONTAKT_KOD" caption="Kontakt Kodu" /> -->

          <DxColumn data-field="GK_1" caption="GK 1" align="center" />
          <DxColumn data-field="GK_2" caption="GK 2" align="center" />
          <DxColumn data-field="GK_3" caption="GK 3" align="center" />
          <DxColumn data-field="GK_4" caption="GK 4" align="center" />

          <DxColumn data-field="ILGILIKISI" caption="Firma Yetkilisi" align="center" />
          <DxColumn data-field="EMAIL" caption="Email" align="center" />

          <DxColumnFixing :enabled="true" />

          <DxColumnFixing :enabled="true" />

          <DxGroupPanel :visible="true" />
          <DxSearchPanel :visible="true" :highlight-case-sensitive="true" />
          <DxGrouping :auto-expand-all="true" />
        </DxDataGrid>
      </div>
    </div>
    <vs-popup class="holamundo" title="Şablon Seçim" :active.sync="popupSelect">
      <div class="vx-row">
        <div class="vx-col w-full lg:w-4/12">
          <label>Email Şablonu Seçimi</label>
          <vs-select class="selectExample" v-model="sendMailRequest.emailSablon" width="100%">
            <vs-select-item
              :key="index"
              :value="item"
              :text="item.baslik"
              v-for="(item, index) in emailSablons"
            />
          </vs-select>
        </div>
        <div class="vx-col w-full lg:w-4/12">
          <label>Göndericek Email Adresi</label>
          <vs-select class="selectExample" v-model="sendMailRequest.mailAdres" width="100%">
            <vs-select-item
              :key="index"
              :value="item"
              :text="item.email"
              v-for="(item, index) in emailTanimlari"
            />
          </vs-select>
        </div>
      </div>
      <div class="vx-row" style="margin-top: 20px">
        <div class="vx-col w-full lg:w-10/12"></div>
        <div class="vx-col w-full lg:w-2/12">
          <vs-button
            style="width: 200px; float: right"
            width="100%"
            @click="mailGonder()"
          >EPosta Oturum Oluştur</vs-button>
        </div>
      </div>
    </vs-popup>
  </div>
</template>
<script>
//import vSelect from "vue-select";
import {
  DxDataGrid,
  DxColumn,
  DxExport,
  DxSelection,
  DxGroupPanel,
  DxGrouping,
  DxFilterRow,
  DxLoadPanel,
  DxScrolling,
  DxMasterDetail,
  DxColumnFixing,
  DxStateStoring,
  DxHeaderFilter,
  DxFilterPanel,
  DxColumnChooser,
  DxPager,
  DxPaging,
  DxSearchPanel,
  DxFilterBuilderPopup,
  DxEditing
} from "devextreme-vue/data-grid";
import notify from "devextreme/ui/notify";
import { DxPopup } from "devextreme-vue/popup";
import { DxScrollView } from "devextreme-vue/scroll-view";
import { exportDataGrid } from "devextreme/excel_exporter";
import ExcelJS from "exceljs";
import saveAs from "file-saver";
import DxButton from "devextreme-vue/button";
import DxCheckBox from "devextreme-vue/check-box";
import { VueContext } from "vue-context";
import DataSource from "devextreme/data/data_source";
import ArrayStore from "devextreme/data/array_store";
import GrupPopup from "../grupPopup.vue"; //gruplar için ekleniyor.

export default {
  props: ["url", "comp"],
  components: {
    DxCheckBox,
    DxPopup,
    DxScrollView,
    DxButton,
    DxDataGrid,
    VueContext,
    GrupPopup,
    DxColumn,
    DxScrolling,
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
    DxSearchPanel,
    DxFilterBuilderPopup,
    DxEditing
  },
  data() {
    return {
      dataSource: new DataSource({
        store: new ArrayStore({
          data: null,
          key: "ID"
        })
      }),

      pageSizes: [20, 50, 100, 500],
      filterBuilderPopupPosition: {
        of: window,
        at: "top",
        my: "top",
        offset: { y: 10 }
      },
      recursive: false,
      popupSelect: false,
      emailTanimlari: null,
      emailSablons: null,
      sendMailRequest: {
        emailSablon: [],
        mailAdres: [],
        selectedRows: []
      },
      role: "TOPLUMAILGONDERIMI"
    };
  },

  methods: {
    async mailGonder() {
      this.$vs.loading();
      await this.$http
        .get("Sayac/Generate?count=1&name=TOPLUMAIL")
        .then(response => {
          //console.log(response);
          this.$vs.loading.close();
          this.oturumOlusturList(response.data[0]);
        });

      this.popupSelect = false;

      this.ListeleClick();
    },
    async oturumOlusturList(data) {
      var orders = this.sendMailRequest.selectedRows;

      const req = [];
      orders.forEach(or => {
        const reqItem = {
          REFTEXT01: this.role,
          REFTEXT02: JSON.stringify(this.sendMailRequest.emailSablon.activite),
          REFTEXT03: JSON.stringify(this.sendMailRequest.emailSablon), //Mail Şablonu
          REFTEXT04: JSON.stringify(this.sendMailRequest.mailAdres), //Mail Adresi Bilgisi
          REFTEXT05: JSON.stringify(or), //Satır Datası
          REFTEXT06: this.sendMailRequest.emailSablon.baslik, //Şablon Adı
          REFTEXT07: or.EMAIL, //Kime Attığım
          REFTEXT08: or.AD, //Firma Kodu Attığım
          REFTEXT09: this.sendMailRequest.mailAdres.email,
          REFTEXT10: or.ILGILIKISI, //Firma kontakt kodu Attığım
          REFNUM01: data, //Oturum id Si
          REFNUM02: 0, //activite gittimi
          REFNUM03: 0, //mail gittimi
          REFNUM04: 0,
          REFNUM05: 0,
          REFNUM06: 0,
          REFNUM07: 0,
          REFNUM08: 0,
          REFNUM09: 0,
          REFNUM10: 0
        };
        req.push(reqItem);
      });

      this.$http
        .post("GenelAmacli/CreateList", req)
        .then(response => {
          this.$vs.notify({
            title: "Başarılı",
            text: "Kayıt başarılı.",
            color: "success",
            position: "top-center"
          });

          this.$vs.loading.close();
        })
        .catch(error => {
          this.$vs.notify({
            title: "Hata",
            text: error.response.data,
            color: "danger",
            position: "top-center"
          });
          this.$vs.loading.close();
        });
    },
    async onSelectionChanged(e) {
      this.sendMailRequest.selectedRows = e.selectedRowsData;
    },
    async popupSend() {
      if (this.sendMailRequest.selectedRows.length == 0) {
        this.$vs.notify({
          title: "Dikkat",
          text: "Önce Gönderim Yapılacak Adresleri Seçin",
          color: "danger",
          position: "top-center"
        });
        return;
      }
      this.popupSelect = true;
    },
    async ListeleClick() {
      this.$vs.loading();
      this.dataSource = new DataSource({
        store: new ArrayStore({
          data: null,
          key: "ID"
        })
      });

      this.kriterler1 = {
        queryKey: "TopluMailGonderimiCariKontakt"
      };
      var response = await this.$http.post(
        "v1/Dynamic/GetQueryReplaceData",
        this.kriterler1
      );

      this.dataSource = new DataSource({
        store: new ArrayStore({
          data: JSON.parse(response.data.data.dataJson)
        })
      });

      // Toplu mail göndermek gerektiğinde kullanmak için ekledim..

      // var response = await this.$http.get("v1/User/GetAllUsers", this);

      // var users = response.data.data;
      // users.forEach(s => {
      //   s.EMAIL = s.email;
      //   s.ILGILIKISI = s.fullName;
      // });

      // this.dataSource = new DataSource({
      //   store: new ArrayStore({
      //     data: users
      //   })
      // });

      this.$vs.loading.close();
    },

    async emailSablon() {
      this.$vs.loading();

      try {
        var response = await this.$http.get("EmailActivite/GetAll");
        if (response.status == 200) {
          this.emailSablons = response.data;
        } else {
          this.$vs.notify({
            title: "Hata",
            text: response.data,
            color: "danger",
            position: "top-center"
          });
        }
        this.$vs.loading.close();
      } catch (e) {
        this.$vs.loading.close();
        this.$vs.notify({
          title: "Hata",
          text: "Bir sorun oluştu lütfen daha sonra tekrar deneyiniz.",
          color: "danger",
          position: "top-center"
        });
      }
    },
    async getEmailTanim() {
      this.$vs.loading();
      try {
        // var response = await this.$http.get("GenelAmacli/GetAll");

        var response = await this.$http.get("EmailTanimlama/GetAll");
        if (response.status == 200) {
          this.emailTanimlari = response.data;
        } else {
          this.$vs.notify({
            title: "Hata",
            text: response.data,
            color: "danger",
            position: "top-center"
          });
        }
        this.$vs.loading.close();
      } catch (e) {
        this.$vs.loading.close();
        this.$vs.notify({
          title: "Hata",
          text: "Bir sorun oluştu lütfen daha sonra tekrar deneyiniz.",
          color: "danger",
          position: "top-center"
        });
      }
    }
  },
  created() {
    this.emailSablon();
    this.getEmailTanim();
  }
};
</script>
