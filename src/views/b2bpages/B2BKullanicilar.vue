<template>
  <div>
    <div class="vx-row">
      <div class="vx-col w-full sm:w-8/12"></div>
      <div class="vx-col w-full sm:w-2/12">
        <vs-button
          style="margin-left: 5px"
          color="success"
          class="w-full"
          icon-pack="feather"
          icon="icon-refresh-ccw"
          @click="getData()"
        >Listele</vs-button>
      </div>
      <div class="vx-col w-full sm:w-2/12">
        <vs-button
          style="margin-left: 5px"
          color="danger"
          class="w-full"
          icon-pack="feather"
          icon="icon-user-plus"
          @click="() => {popupAdd = true; addUser.kanal='';addUser.gender=null}"
        >Yeni Kullanıcı Ekle</vs-button>
      </div>
    </div>
    <div class="vx-row" style="margin-top:10px">
      <div class="vx-col w-full">
        <DxDataGrid
          :data-source="users"
          width="100%"
          :word-wrap-enabled="false"
          :columns="columns"
          :remote-operations="false"
          column-resizing-mode="widget"
          :column-min-width="50"
          :show-borders="true"
          :show-row-lines="true"
          :row-alternation-enabled="true"
          :allow-column-reordering="true"
          :allow-column-resizing="true"
          :column-auto-width="true"
        >
          <DxFilterRow :visible="true" />
          <DxFilterPanel :visible="true" />
          <DxFilterBuilderPopup :position="filterBuilderPopupPosition" />
          <DxHeaderFilter :visible="true" />

          <DxPaging :page-size="20" />
          <DxPager
            :show-page-size-selector="true"
            :allowed-page-sizes="pageSizes"
            :show-info="true"
          />
          <DxColumnFixing :enabled="true" />

          <DxColumnChooser :enabled="true" />
          <DxGroupPanel :visible="true" />
          <DxGrouping :auto-expand-all="true" />
          <DxExport :enabled="true" :allow-export-selected-data="true" />

          <template #smsVerificationType="{ data }">
            <div>
              <span v-if="data.data.smsVerification == true">Aktif</span>
              <span v-if="data.data.smsVerification == false">Pasif</span>
            </div>
          </template>

          <template #isActiveType="{ data }">
            <div>
              <span v-if="data.data.isActive == true">Aktif</span>
              <span v-if="data.data.isActive == false">Pasif</span>
            </div>
          </template>

          <template #settingTemplate="{ data }">
            <div class="vx-row">
              <div class="vx-col w-full sm:w-1/3">
                <vx-tooltip text="Şifre Değiştir">
                  <vs-button
                    style="margin-left: 5px"
                    radius
                    color="success"
                    type="filled"
                    icon-pack="feather"
                    icon="icon-edit"
                    @click="
                      () => {
                        popupActivo = true;
                        selectedUser = data.data;

                      }
                    "
                  ></vs-button>
                </vx-tooltip>
              </div>
              <div class="vx-col w-full sm:w-1/3">
                <vx-tooltip text="Sevkiyat Hesabı Ekle">
                  <vs-button
                    style="margin-left: 5px"
                    radius
                    color="warning"
                    type="filled"
                    icon-pack="feather"
                    icon="icon-list"
                    @click="sevkPop(data.data)"
                  ></vs-button>
                </vx-tooltip>
              </div>
            </div>
          </template>

          <DxGroupPanel :visible="true" />
          <DxSearchPanel :visible="true" :highlight-case-sensitive="true" />
          <DxGrouping :auto-expand-all="true" />
          <DxPager :allowed-page-sizes="pageSizes" :show-page-size-selector="true" />
          <DxPaging :page-size="100" />
        </DxDataGrid>
      </div>
    </div>
    <vs-popup
      class="holamundo"
      title="Kullanıcı Şifresini Değiştir"
      height="auto"
      :active.sync="popupActivo"
    >
      <div class="vx-row" style="margin-top:20px">
        <div class="vx-col w-full lg:w-1/2">
          <vs-select
            autocomplete
            class="selectExample w-full"
            label="Eklenecek Kanal"
            v-model="selectedUser.kanal"
          >
            <vs-select-item value="Özel Kanal" text="Özel Kanal" />
            <vs-select-item value="İhracat" text="İhracat" />
            <vs-select-item value="Discount" text="Discount" />
            <vs-select-item value="Sistem Pazarlama" text="Sistem Pazarlama" />
            <vs-select-item value="Uçantay" text="Uçantay" />
          </vs-select>
        </div>
        <div class="vx-col w-full lg:w-1/2">
          <vs-input style="width: 100%" label="Şifre" v-model="selectedUser.password" />
        </div>
      </div>
      <div class="vx-row" style="margin-top:20px">
        <div class="vx-col w-full">
          <vs-button
            style="width: 100%; margin-top: 10px"
            color="success"
            type="border"
            @click="updatePassword()"
          >Kaydet</vs-button>
        </div>
      </div>
    </vs-popup>

    <vs-popup class="holamundo" title="Yeni Kullanıcı Ekle" height="auto" :active.sync="popupAdd">
      <div class="vx-row" style="margin-top:20px">
        <div class="vx-col w-full">
          <span>Müşteri Seç</span>
          <v-select
            label="AD"
            :filterable="false"
            :options="cariler"
            v-model="seciliCari"
            :getOptionLabel="(cariler) => cariler.AD"
            @search="musterionSearch"
          >
            <template slot="no-options">Müşteri ara..</template>
            <template slot="option" slot-scope="option">
              <div class="d-center">{{ option["AD"] }}</div>
            </template>
            <template slot="selected-option" slot-scope="option">
              <div class="selected d-center">{{ option["AD"] }}</div>
            </template>
          </v-select>
        </div>
      </div>
      <div class="vx-row" style="margin-top:15px">
        <div class="vx-col w-full sm:w-1/2">
          <vs-input style="width: 100%" label="Adı" v-model="addUser.firstName" />
        </div>
        <div class="vx-col w-full sm:w-1/2">
          <vs-input style="width: 100%" label="Soyadı" v-model="addUser.lastName" />
        </div>
      </div>
      <div class="vx-row" style="margin-top:15px">
        <div class="vx-col w-full sm:w-1/2">
          <vs-input style="width: 100%" label="E Posta Adresi" v-model="addUser.email" />
        </div>
        <div class="vx-col w-full sm:w-1/2">
          <vs-input style="width: 100%" label="Şifre" v-model="addUser.password" />
        </div>
      </div>
      <div class="vx-row" style="margin-top:15px">
        <div class="vx-col w-full sm:w-1/2">
          <vs-select class="selectExample w-full" label="Cinsiyet" v-model="addUser.gender">
            <vs-select-item :value="0" text="ERKEK" />
            <vs-select-item :value="1" text="KADIN" />
          </vs-select>
        </div>
        <div class="vx-col w-full sm:w-1/2">
          <vs-input
            style="width: 100%"
            label="Role"
            disabled
            v-model="addUser.roleId"
            type="number"
          />
        </div>
      </div>

      <div class="vx-row">
        <div class="vx-col w-full lg:w-1/2">
          <vs-select
            style="margin-top: 30px"
            autocomplete
            class="selectExample w-full"
            label="Eklenecek Kanal"
            v-model="addUser.kanal"
          >
            <vs-select-item value="Özel Kanal" text="Özel Kanal" />
            <vs-select-item value="İhracat" text="İhracat" />
            <vs-select-item value="Discount" text="Discount" />
            <vs-select-item value="Sistem Pazarlama" text="Sistem Pazarlama" />
            <vs-select-item value="Uçantay" text="Uçantay" />
          </vs-select>
        </div>
        <div class="vx-col w-full lg:w-1/2">
          <vs-button style="margin-top: 50px;float:right" color="success" @click="addUsers()">Ekle</vs-button>
        </div>
      </div>
    </vs-popup>
    <vs-popup class="holamundo" title="Uyarı" height="auto" :active.sync="deletePopup">
      <div class="text" style="margin: 5% !important">
        <p style="text-align: center !important">
          <b>Kullanıcıyı Silmek İstediğinize Emin misiniz ?</b>
        </p>
      </div>

      <div class="vx-row" style="margin: 5% !important">
        <div class="vx-col sm:w-1/2 w-full">
          <vs-button color="success" type="border" class="w-full" @click="deleteUser()">Evet</vs-button>
        </div>
        <div class="vx-col sm:w-1/2 w-full">
          <vs-button class="w-full" color="danger" type="border" @click="closePopup()">Hayır</vs-button>
        </div>
      </div>
    </vs-popup>
    <vs-popup
      class="holamundo"
      title="Sevk Adresleri"
      height="600px !important"
      :active.sync="sevkPopup"
    >
      <div class="vx-row">
        <div class="vx-col sm:w-1/3 w-full">
          <h5>{{seciliSatir.b2BCariName}}</h5>
        </div>
        <div class="vx-col sm:w-1/3 w-full"></div>
        <div class="vx-col sm:w-1/3 w-full">
          <vs-button color="success" class="w-full" @click="sevkleriKaydet()">Kaydet</vs-button>
        </div>
      </div>
      <div class="vx-row">
        <div class="vx-col sm:w-1/2 w-full">
          <v-select
            label="AD"
            :filterable="false"
            :options="sevkAdresleri"
            v-model="addCari"
            :getOptionLabel="(sevkAdresleri) => sevkAdresleri.AD"
            @search="musterionSearch2"
            @input="musteriCikis()"
          >
            <template slot="no-options">Müşteri ara..</template>
            <template slot="option" slot-scope="option">
              <div class="d-center">{{ option["AD"] }}</div>
            </template>
            <template slot="selected-option" slot-scope="option">
              <div class="selected d-center">{{ option["AD"] }}</div>
            </template>
          </v-select>
        </div>
      </div>
      <div class="vx-row mt-5">
        <div class="vx-col w-full">
          <vs-table
            ref="table"
            width="100%"
            height="80%"
            single
            max-items="6"
            pagination
            :data="sendSevkModel.SATIRLAR"
          >
            <template slot="thead">
              <vs-th sort-key="id">Kod</vs-th>
              <vs-th sort-key="name">Ad</vs-th>
              <vs-th sort-key="id">İşlem</vs-th>
            </template>

            <template slot-scope="{ data }">
              <tbody>
                <vs-tr :data="tr" :key="indextr" v-for="(tr, indextr) in data">
                  <vs-td>
                    <p class="product-name font-medium truncate">{{ tr.SEVKIYATKOD }}</p>
                  </vs-td>

                  <vs-td>
                    <p class="product-category">{{ tr.SEVKIYATAD }}</p>
                  </vs-td>
                  <vs-td>
                    <vx-tooltip text="Hesabı Sil">
                      <vs-button
                        style="margin-left: 5px"
                        radius
                        color="danger"
                        type="filled"
                        icon-pack="feather"
                        icon="icon-trash"
                        @click="removeTip(tr.SEVKLOGICALREF)"
                      ></vs-button>
                    </vx-tooltip>
                  </vs-td>
                </vs-tr>
              </tbody>
            </template>
          </vs-table>
        </div>
      </div>
    </vs-popup>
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
  DxPaging,
  DxSearchPanel,
  DxFilterBuilderPopup,
  DxScrolling
} from "devextreme-vue/data-grid";
import notify from "devextreme/ui/notify";
import { DxPopup } from "devextreme-vue/popup";
import { DxScrollView } from "devextreme-vue/scroll-view";
import DxButton from "devextreme-vue/button";
import DxCheckBox from "devextreme-vue/check-box";
import { VueContext } from "vue-context";
import services from "../../adminServices";
import GrupPopup from "../grupPopup.vue"; //gruplar için ekleniyor.
import vSelect from "vue-select";
export default {
  components: {
    DxCheckBox,
    DxPopup,
    DxScrollView,
    DxButton,
    DxDataGrid,
    VueContext,
    GrupPopup,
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
    DxSearchPanel,
    DxFilterBuilderPopup,
    DxScrolling,
    vSelect
  },
  data() {
    return {
      columns: [
        {
          caption: "ID",
          dataField: "id",
          dataType: "string"
        },
        {
          caption: "Ad",
          dataField: "firstName"
        },
        {
          caption: "Soyad",
          dataField: "lastName"
        },

        {
          caption: "Eposta",
          dataField: "email"
        },
        {
          caption: "Müşteri Kod",
          dataField: "b2BCariCode"
        },

        {
          caption: "Müşteri Ad",
          dataField: "b2BCariName"
        },
        {
          caption: "Kanal",
          dataField: "kanal"
        },

        {
          dataField: "isActive",
          caption: "Aktiflik"
        },
        {
          width: 160,
          caption: "İşlem",
          fixed: true,
          fixedPosition: "right",
          cellTemplate: "settingTemplate"
        }
      ],
      users: [],
      isNavOpen: false,
      newsData: [],
      pageSizes: [50, 100, 200, 500],
      filterBuilderPopupPosition: {
        of: window,
        at: "top",
        my: "top",
        offset: { y: 10 }
      },
      deleteId: 0,
      cariler: [],
      seciliCari: [],
      sevkAdresleri: [],
      addUser: {
        firstName: "",
        lastName: "",
        email: "",
        password: "",
        erpUserName: "USERS00",
        erpStaffNo: "",
        erpPassword: "D7K00",
        isVerification: true,
        customerId: 0,
        title: "",
        gender: 3,
        roleId: 2157,
        isActive: true,
        b2bLogin: true,
        b2bCariCode: "",
        b2bCariName: "",
        kanal: ""
      },
      popupActivo: false,
      popupAdd: false,
      deletePopup: false,
      selectedUser: [],
      sevkPopup: false,
      selected: "",
      seciliSatir: "",
      sendSevkModel: {
        EVRAKNO: "",
        MUSTERIKOD: "",
        MUSTERIAD: "",
        SATIRLAR: []
      },
      addCari: ""
    };
  },
  methods: {
    async removeTip(data) {
      //  console.log(data);
    },
    async sevkleriKaydet() {
      if (this.sendSevkModel.SATIRLAR == 0) {
        notify("Boş Olamaz..", "error", 2000);
        return;
      }
      this.$vs.loading();
      var jsonconvert = JSON.stringify(this.sendSevkModel);

      var request = {
        FunctionName: "d7kRun",
        MacroName: "D7KSUP007",
        JsonParams: jsonconvert,
        MacroKey: "SevkHesaplariniKaydet"
      };

      await this.$http
        .post("Com/RunMacroWithAuth", request)
        .then(response0 => {
          var response = JSON.parse(response0.data.data);
          if (response.result == true) {
            this.$vs.notify({
              title: "Başarılı",
              text: "İşlem Başarılı.",
              color: "success",
              position: "top-center"
            });
            this.$vs.loading.close();
            this.sevkPopup = false;
          } else {
            this.$vs.loading.close();
            this.$vs.notify({
              title: "Hata",
              text:
                "İşlem Hatalı Lütfen Tekrar Deneyiniz !!" + response.message,
              color: "danger",
              position: "top-center"
            });
            return;
          }
        })
        .catch(response => {
          this.$vs.loading.close();
          this.$vs.notify({
            title: "Hata",
            text: "İşlem Hatalı Lütfen Tekrar Deneyiniz !" + response.message,
            color: "danger",
            position: "top-center"
          });
        });
    },
    async musteriCikis() {
      var satirlar = this.sendSevkModel.SATIRLAR;
      for (var i = 0; i < satirlar.length; i++) {
        if (satirlar[i].SEVKIYATKOD == this.addCari.KOD) {
          notify("Cari 2 kere eklenemez", "error", 3000);
          return;
        }
      }
      var satirModel = {
        SEVKIYATKOD: this.addCari.KOD,
        SEVKIYATAD: this.addCari.AD,
        SEVKLOGICALREF: this.addCari.LOGICALREF
      };
      this.sendSevkModel.SATIRLAR.push(satirModel);

      this.addCari = "";
    },
    async sevkSatirlariGetir(evrakNo) {
      var kriterler2 = {
        metin1: evrakNo,
        queryKey: "SevkHesapSatirlariniGetir"
      };
      await this.$http
        .post("v1/Dynamic/GetQueryReplaceData", kriterler2)
        .then(response => {
          var satirlar = JSON.parse(response.data.data.dataJson);

          if (satirlar.length > 0) {
            satirlar.forEach(s => {
              this.sendSevkModel.SATIRLAR.push(s);
            });
            if (this.sevkPopup == false) {
              this.sevkPopup = true;
            }
          }
        });
    },
    async sevkPop(data) {
      this.sendSevkModel.EVRAKNO = "";
      this.sendSevkModel.MUSTERIKOD = data.b2BCariCode;
      this.sendSevkModel.MUSTERIAD = data.b2BCariName;
      this.sendSevkModel.SATIRLAR = [];
      this.seciliSatir = data;
      var kriterler1 = {
        metin1: data.b2BCariCode,
        queryKey: "SevkHesaplariniGetir"
      };
      await this.$http
        .post("v1/Dynamic/GetQueryReplaceData", kriterler1)
        .then(response => {
          var degerT = JSON.parse(response.data.data.dataJson);
          if (degerT.length > 0) {
            this.sendSevkModel.EVRAKNO = degerT[0].EVRAKNO;
            this.sevkSatirlariGetir(this.sendSevkModel.EVRAKNO);
          } else {
            this.sevkPopup = true;
          }
        });
    },
    async getData() {
      this.users = [];
      var response = await this.$http.get("v1/User/GetAllB2BUsers", this);
      this.users = response.data.data;
    },
    async addUsers() {
      if (this.seciliCari == "" || this.seciliCari == null) {
        notify("Lütfen Cari Seçiniz !", "error", 2500);
        return;
      }
      if (this.addUser.kanal == "" || this.addUser.kanal == null) {
        notify("Lütfen Kanal Seçiniz !", "error", 2500);
        return;
      }
      this.addUser.b2bCariCode = this.seciliCari.KOD;
      this.addUser.b2bCariName = this.seciliCari.AD;

      await services.post("User/AddUser", this.addUser, this).then(res => {
        //   console.log(res);
      });
      notify("Kullanıcı Eklendi", "success", 1500);
      this.addUser.firstName = "";
      this.addUser.lastName = "";
      this.addUser.email = "";
      this.addUser.password = "";
      this.addUser.gender = 3;
      this.popupAdd = false;
    },
    async deletePop(data) {
      this.deletePopup = true;

      this.deleteId = data.id;
    },
    async closePopup() {
      this.deletePopup = false;
    },
    async deleteUser() {
      services
        .get("User/DeleteUser?id=" + this.deleteId, this)
        .then(response => {
          this.$vs.notify({
            title: "Başarılı",
            text: "Kullanıcı silindi.",
            color: "success",
            position: "top-center"
          });
          this.getData();
          this.closePopup();
        })
        .catch(error => {
          this.$vs.notify({
            title: "Hata",
            text: error.response.data,
            color: "danger",
            position: "top-center"
          });
          this.getData();
        });
    },

    async updatePassword() {
      await services.post("User/UpdateUserPassword", this.selectedUser, this);
      notify("Şifre Güncellendi", "success", 1500);
      this.popupActivo = false;
    },
    musterionSearch(search, loading) {
      if (search.length >= 4) {
        loading(true);
        this.musterisearch(loading, search, this);
      }
    },
    musterisearch(loading, search, vm) {
      this.kriterler1 = {
        metin1: search,
        queryKey: "CarikodAdSourceLogo"
      };
      this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then(res => {
          vm.cariler = JSON.parse(res.data.data.dataJson);
          loading(false);
        });
    },
    musterionSearch2(search, loading) {
      if (search.length >= 4) {
        loading(true);
        this.musterisearch2(loading, search, this);
      }
    },
    musterisearch2(loading, search, vm) {
      this.kriterler1 = {
        metin1: search,
        queryKey: "CarikodAdSourceB2bLogo"
      };
      this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then(res => {
          vm.sevkAdresleri = JSON.parse(res.data.data.dataJson);
          loading(false);
        });
    }
  },

  mounted() {
    this.getData();
    var userData = JSON.parse(localStorage.getItem("UserData"));
    this.addUser.customerId = userData.companies[0].customerId;
  }
};
</script>

 