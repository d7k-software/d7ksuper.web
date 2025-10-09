<template>
  <div>
    <div class="vx-row mb-6">
      <div class="vx-col sm:w-1/3 w-full">
        <span>Aktivite</span>
      </div>
      <div class="vx-col sm:w-2/3 w-full">
        <vs-select
          autocomplete
          class="selectExample"
          label=""
          v-model="daC_KODU"
          width="100%"
        >
          <vs-select-item
            :key="index"
            :value="item.KOD"
            :text="item.KOD + '-' + item.AD"
            v-for="(item, index) in dacs"
          />
        </vs-select>
      </div>
    </div>
    <div class="vx-row mb-6">
      <div class="vx-col sm:w-1/3 w-full">
        <span>Aktivite Türü</span>
      </div>
      <div class="vx-col sm:w-2/3 w-full">
        <vs-select
          autocomplete
          class="selectExample"
          label=""
          v-model="tuR_KODU"
          width="100%"
        >
          <vs-select-item
            :key="index"
            :value="item.KOD"
            :text="item.KOD + '-' + item.AD"
            v-for="(item, index) in types"
          />
        </vs-select>
      </div>
    </div>
    <div class="vx-row mb-6">
      <div class="vx-col sm:w-1/3 w-full">
        <!-- <span>KULLANICI</span> -->
      </div>
      <div class="vx-col sm:w-2/3 w-full">
        <!-- {{ users.erpStaffNo }} - {{ users.erpUserName }} -->
        <!-- <DxSelectBox :value.sync="kim" :data-source="users" display-expr="AD_SOYAD" value-expr="KOD" field-template="field" item-template="item">
                <template #field="{ data }">
                    <Field :field-data="data" oneColumn="KOD" twoColumn="AD_SOYAD" />
                </template>
                <template #item="{ data }">
                    <Item :item-data="data" oneColumn="KOD" twoColumn="AD_SOYAD" />
                </template>
            </DxSelectBox> -->
      </div>
    </div>
    <div class="vx-row mb-6">
      <div class="vx-col sm:w-1/3 w-full">
        <span>Müşteri / Tedarikçi</span>
      </div>
      <div class="vx-col sm:w-2/3 w-full">
        <vs-button
          :disabled="mainActivityNo != null"
          width="100%"
          color="success"
          @click="openCustomerPopup()"
          type="relief"
        >
          <span v-if="musterI_KOD == null"> Müşteri / Tedarikçi Seçiniz</span>
          <span v-else>{{ musterI_KOD }} - {{ musterI_AD }}</span>
        </vs-button>
        <!-- <DxButton width="100%" :text="'MÜŞTERİ SEÇ'" type="success" styling-mode="contained" @click="openCustomerPopup()" /> -->
      </div>
    </div>
    <div class="vx-row mb-6">
      <div class="vx-col sm:w-1/3 w-full">
        <span>Kiminle Görüşme Sağlanıyor</span>
      </div>
      <div class="vx-col sm:w-2/3 w-full">
        <vs-row>
          <vs-col
            vs-type="flex"
            vs-justify="center"
            vs-align="center"
            vs-lg="7"
            vs-sm="4"
            vs-xs="12"
          >
            <vs-select
              autocomplete
              class="selectExample"
              label=""
              v-model="kontaK_KOD"
              width="100%"
            >
              <vs-select-item
                :key="index"
                :value="item.EVRAKNO"
                :text="item.EVRAKNO + '-' + item.AD_SOYAD"
                v-for="(item, index) in contacts"
              />
            </vs-select>
            <!-- <DxSelectBox style="width:100%" :value.sync="kontaK_KOD" :data-source="contacts" display-expr="AD_SOYAD" value-expr="EVRAKNO" field-template="field" item-template="item">
                        <template #field="{ data }">
                            <Field :field-data="data" oneColumn="EVRAKNO" twoColumn="AD_SOYAD" />
                        </template>
                        <template #item="{ data }">
                            <Item :item-data="data" oneColumn="EVRAKNO" twoColumn="AD_SOYAD" />
                        </template>
                    </DxSelectBox> -->
          </vs-col>
          <vs-col
            vs-type="flex"
            vs-justify="center"
            vs-align="center"
            vs-lg="1"
            vs-sm="4"
            vs-xs="12"
          >
          </vs-col>
          <vs-col
            vs-type="flex"
            vs-justify="center"
            vs-align="center"
            vs-lg="4"
            vs-sm="4"
            vs-xs="12"
          >
            <vs-button
              color="success"
              v-if="musterI_KOD != null"
              type="gradient"
              icon-pack="feather"
              icon="icon-user-plus"
              @click="openUserModel = true"
              >KULLANICI</vs-button
            >
          </vs-col>
        </vs-row>
      </div>
    </div>
    <div class="vx-row mb-6">
      <div class="vx-col sm:w-1/3 w-full">
        <span>Aktivite Süreci Tamamlandı mı?</span>
      </div>
      <div class="vx-col sm:w-1/3 w-full">
        <!-- <vs-switch vs-type="success" v-model="isFinish" vs-value="summer">DEVAM EDİYOR</vs-switch> -->
        <vs-switch v-model="isFinish" style="width: 75%">
          <span slot="on">TAMAMLANDI</span>
          <span slot="off">DEVAM EDİYOR</span>
        </vs-switch>
        <!-- <DxSwitch width="100%" switchedOffText="DEVAM EDİYOR" switchedOnText="TAMAMLANDI" :value.sync="isFinish" /> -->
      </div>
    </div>
    <div class="vx-row mb-6" v-if="isFinish">
      <div class="vx-col sm:w-1/3 w-full">
        <span>Süreç Durumu</span>
      </div>
      <div class="vx-col sm:w-2/3 w-full">
        <vs-select
          autocomplete
          class="selectExample"
          label=""
          v-model="sureC_STAT"
          width="100%"
        >
          <vs-select-item
            :key="index"
            :value="item.KOD"
            :text="item.KOD + '-' + item.AD"
            v-for="(item, index) in status"
          />
        </vs-select>
      </div>
    </div>
    <div class="vx-row mb-6">
      <div class="vx-col sm:w-1/3 w-full">
        <span>Aktivite ilave Açıklama</span>
      </div>
      <div class="vx-col sm:w-2/3 w-full">
        <DxTextArea :height="90" :value.sync="aciklama" />
      </div>
    </div>
    <div class="vx-row">
      <div class="vx-col sm:w-2/3 w-full ml-auto">
        <vs-button class="mr-3 mb-2" width="100%" @click="saveCrm()"
          >Aktivite Kayıt</vs-button
        >
      </div>
    </div>

    <vs-popup class="holamundo" title="Müşteri / Tedarikçi Seçiniz" :active.sync="openCustomer">
      <div id="data-list-list-view" class="data-list-container">
        <vs-table
          ref="table"
          width="100%"
          height="100%"
          single
          v-model="selected"
          max-items="6"
          pagination
          search
          :data="customer"
        >
          <template slot="thead">
            <vs-th sort-key="name">Kod</vs-th>
            <vs-th sort-key="category">Ad</vs-th>
          </template>

          <template slot-scope="{ data }">
            <tbody>
              <vs-tr :data="tr" :key="indextr" v-for="(tr, indextr) in data">
                <vs-td>
                  <p class="product-name font-medium truncate">{{ tr.KOD }}</p>
                </vs-td>
                <vs-td>
                  <p class="product-category">{{ tr.AD }}</p>
                </vs-td>
              </vs-tr>
            </tbody>
          </template>
        </vs-table>
      </div>
    </vs-popup>
    <vs-popup
      class="holamundo"
      title="Yeni Kullanıcı Ekle"
      :active.sync="openUserModel"
    >
      <div>
        <div class="vx-row mb-6">
          <div class="vx-col sm:w-1/3 w-full">
            <span>AD SOYAD</span>
          </div>
          <div class="vx-col sm:w-2/3 w-full">
            <DxTextBox :value.sync="requestUser.fullName">
              <DxValidator>
                <DxRequiredRule message="Zorunlu Alan" />
              </DxValidator>
            </DxTextBox>
          </div>
        </div>
        <div class="vx-row mb-6">
          <div class="vx-col sm:w-1/3 w-full">
            <span>EMAİL ADRES</span>
          </div>
          <div class="vx-col sm:w-2/3 w-full">
            <DxTextBox :value.sync="requestUser.email">
              <DxValidator>
                <DxRequiredRule message="Zorunlu Alan" />
                <DxEmailRule message="Email Formatı Doğru Değil" />
              </DxValidator>
            </DxTextBox>
          </div>
        </div>
        <div class="vx-row mb-6">
          <div class="vx-col sm:w-1/3 w-full">
            <span>TELEFON NUMARASI</span>
          </div>
          <div class="vx-col sm:w-2/3 w-full">
            <DxTextBox
              :value.sync="requestUser.phone"
              :mask-rules="rules"
              mask="+90 (X00) 000-0000"
              mask-invalid-message="The phone must have a correct USA phone format"
            />
          </div>
        </div>
        <div class="vx-row">
          <div class="vx-col sm:w-2/3 w-full ml-auto">
            <vs-button class="mr-3 mb-2" width="100%" @click="saveUser()"
              >EKLE</vs-button
            >
          </div>
        </div>
      </div>
    </vs-popup>
  </div>
</template>

<script>
import notify from "devextreme/ui/notify";
import DxSelectBox from "devextreme-vue/select-box";
import Field from "./customSelect/Field";
import Item from "./customSelect/Item";
import { DxPopup } from "devextreme-vue/popup";
import { DxScrollView } from "devextreme-vue/scroll-view";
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
export default {
  components: {
    DxSelectBox,
    Field,
    Item,
    DxPopup,
    DxScrollView,
    DxTextArea,
    DxTextBox,
    DxValidator,
    DxRequiredRule,
    DxCompareRule,
    DxEmailRule,
    DxPatternRule,
    DxStringLengthRule,
    DxRangeRule,
    DxAsyncRule,
  },
  props: {
    mainActivityNo: {
      type: String,
      default: () => null,
    },
    selected: {
      type: Object,
      default: () => null,
    },
  },
  data() {
    return {
      rules: {
        X: /[02-9]/,
      },
      dacs: null,
      types: null,
      users: null,
      customer: null,
      musterI_AD: null,
      musterI_KOD: null,
      status: null,
      daC_KODU: null,
      tuR_KODU: null,
      kontaK_KOD: null,
      kim: null,
      openUserModel: false,
      isFinish: false,
      openCustomer: false,
      contacts: null,
      sureC_STAT: "",
      aciklama: "",
      activityType: 0,
      requestUser: {
        erpFolder: "",
        fullName: "",
        email: "",
        phone: "",
        cH_Code: "",
      },
    };
  },
  watch: {
    selected: function (val, old) {
      if (val != null) {
        this.openCustomer = false;
        this.musterI_KOD = val.KOD;
        this.musterI_AD = val.AD;
        this.getContacts();
      }
    },
  },
  methods: {
    openCustomerPopup() {
      this.openCustomer = true;
    },
    async getDacs() {
      var response = await this.getDatawithServer("GetDacs");
      this.dacs = JSON.parse(response.data.data.dataJson);
    },
    async getTypes() {
      var response = await this.getDatawithServer("GetActivityTypes");
      this.types = JSON.parse(response.data.data.dataJson);
    },
    async getUsers() {
      var response = await this.getDatawithServer("GetUsers");
      this.users = JSON.parse(response.data.data.dataJson);
    },
    async getCustomers() {
      var response = await this.getDatawithServer("GetCustomers");
      this.customer = JSON.parse(response.data.data.dataJson);
    },
    async getStatus() {
      var response = await this.getDatawithServer("GetStats");
      this.status = JSON.parse(response.data.data.dataJson);
    },
    async getContacts() {
      var request = [
        {
          key: "@CH_KODU",
          value: this.selected.KOD,
        },
      ];
      var response = await this.getDatawithServerParams(
        "GetContactsByCustomer",
        request
      );
      this.contacts = JSON.parse(response.data.data.dataJson);
    },
    async getDatawithServer(code) {
      var response = await this.$http.get("v1/Dynamic/GetAll?queryKey=" + code);
      return response;
    },
    async saveCrm() {
      if (this.mainActivityNo != null) this.activityType = 1;

      if (
        this.daC_KODU == null ||
        this.tuR_KODU == null ||
        this.musterI_KOD == null ||
        this.kontaK_KOD == null
      ) {
        notify("Bütün Alanları Doldurmanız Gerekmektedir.", "error", 1000);
        return;
      }
      this.$vs.loading();

      var jsonmodel = {
        DAC: this.daC_KODU,
        TURU: this.tuR_KODU,
        KIM: this.users.erpStaffNo,
        MUSTERI: this.musterI_KOD,
        KONTAKT: this.kontaK_KOD,
        SUREC_STATUSU: this.sureC_STAT,
        OZET_ACIKLAMA: this.aciklama,
        TMM_ISGORMEDI: this.isFinish,
        REFTEXT01: this.activityType == 1 ? "SUB" : "MAIN",
        REFTEXT02: this.mainActivityNo,
      };
      var jsonconvert = JSON.stringify(jsonmodel);

      var request = {
        FunctionName: "CrmAktiviteOlustur",
        MacroName: "D7KSUP010",
        JsonParams: jsonconvert,
      };

      this.$vs.loading();
      var response0 = await this.$http.post("Com/MacroRunnerWithAuth", request);
      var response = JSON.parse(response0.data.data);
      this.$vs.loading.close();
      if (response == null) {
        this.$vs.dialog({
          color: "danger",
          title: "Hata",
          text: "Evrak İşlenirken Hata Oluştu.!",
          acceptText: "Kapat",
          accept: null,
        });
        return;
      }

      if (response.result == false) {
        this.$vs.dialog({
          color: "danger",
          title: "Hata",
          text: response.message,
          acceptText: "Kapat",
          accept: null,
        });
      } else {
        this.$vs.dialog({
          color: "success",
          title: "Başarılı",
          text: "İşlem Başarılı Bir Şekilde Gerçekleştirildi",
          acceptText: "Kapat",
          accept: null,
        });
      }
      this.clearText();
      this.$emit("addedCrmEvent", "Added");
      this.$vs.loading.close();
    },
    async saveUser() {
      this.$vs.loading();

      var jsonmodel = {
        AD_SOYAD: this.requestUser.fullName,
        SIRKET_EMAIL_1: this.requestUser.email,
        IS_TELEFONU: this.requestUser.phone,
        SIRKET_CH_KODU: this.musterI_KOD,
      };
      var jsonconvert = JSON.stringify(jsonmodel);

      var request = {
        FunctionName: "KontaktOlustur",
        MacroName: "D7KSUP010",
        JsonParams: jsonconvert,
      };

      this.$vs.loading();
      var response0 = await this.$http.post("Com/MacroRunnerWithAuth", request);
      var response = JSON.parse(response0.data.data);
      this.$vs.loading.close();
      if (response == null) {
        this.$vs.dialog({
          color: "danger",
          title: "Hata",
          text: "Evrak İşlenirken Hata Oluştu.!",
          acceptText: "Kapat",
          accept: null,
        });
        return;
      }

      if (response.result == false) {
        this.$vs.dialog({
          color: "danger",
          title: "Hata",
          text: response.message,
          acceptText: "Kapat",
          accept: null,
        });
      } else {
        this.$vs.dialog({
          color: "success",
          title: "Başarılı",
          text: "İşlem Başarılı Bir Şekilde Gerçekleştirildi",
          acceptText: "Kapat",
          accept: null,
        });

        this.getContacts();

        this.openUserModel = false;
        this.$vs.loading.close();
      }
    },
    clearText() {
      this.daC_KODU = "";
      this.tuR_KODU = "";
      this.kim = "";
      this.musterI_KOD = "";
      this.kontaK_KOD = "";
      this.sureC_STAT = "";
      this.aciklama = "";
      this.isFinish = false;
    },
    async getDatawithServerParams(code, params) {
      var request = {
        queryKey: code,
        args: params,
      };
      var response = await this.$http.post(
        "v1/Dynamic/GetAllWithParams",
        request
      );
      return response;
    },
  },
  created() {
    this.users = JSON.parse(localStorage.getItem("UserData"));
    this.getDacs();
    this.getTypes();
    //this.getUsers();
    this.getCustomers();
    this.getStatus();
  },
};
</script>

<style lang="scss" scoped>
button {
  width: 100%;
}

#data-list-list-view {
  .vs-con-table {
    /*
      Below media-queries is fix for responsiveness of action buttons
      Note: If you change action buttons or layout of this page, Please remove below style
    */
    @media (max-width: 689px) {
      .vs-table--search {
        margin-left: 0;
        max-width: unset;
        width: 100%;

        .vs-table--search-input {
          width: 100%;
        }
      }
    }

    @media (max-width: 461px) {
      .items-per-page-handler {
        display: none;
      }
    }

    @media (max-width: 341px) {
      .data-list-btn-container {
        width: 100%;

        .dd-actions,
        .btn-add-new {
          width: 100%;
          margin-right: 0 !important;
        }
      }
    }

    .product-name {
      max-width: 23rem;
    }

    .vs-table--header {
      display: flex;
      flex-wrap: wrap;
      margin-left: 1.5rem;
      margin-right: 1.5rem;

      > span {
        display: flex;
        flex-grow: 1;
      }

      .vs-table--search {
        padding-top: 0;

        .vs-table--search-input {
          padding: 0.9rem 2.5rem;
          font-size: 1rem;

          & + i {
            left: 1rem;
          }

          &:focus + i {
            left: 1rem;
          }
        }
      }
    }

    .vs-table {
      border-collapse: separate;
      border-spacing: 0 1.3rem;
      padding: 0 1rem;

      tr {
        box-shadow: 0 4px 20px 0 rgba(0, 0, 0, 0.05);

        td {
          padding: 20px;

          &:first-child {
            border-top-left-radius: 0.5rem;
            border-bottom-left-radius: 0.5rem;
          }

          &:last-child {
            border-top-right-radius: 0.5rem;
            border-bottom-right-radius: 0.5rem;
          }
        }

        td.td-check {
          padding: 20px !important;
        }
      }
    }

    .vs-table--thead {
      th {
        padding-top: 0;
        padding-bottom: 0;

        .vs-table-text {
          text-transform: uppercase;
          font-weight: 600;
        }
      }

      th.td-check {
        padding: 0 15px !important;
      }

      tr {
        background: none;
        box-shadow: none;
      }
    }

    .vs-table--pagination {
      justify-content: center;
    }
  }
}

.widget-container {
  margin-right: 320px;
  padding: 20px;
  max-width: 550px;
  min-width: 300px;
}

#form {
  margin-top: 25px;
}

.options {
  padding: 20px;
  position: absolute;
  bottom: 0;
  right: 0;
  width: 260px;
  top: 0;
  background-color: rgba(191, 191, 191, 0.15);
}

.caption {
  font-size: 18px;
  font-weight: 500;
}

.option {
  margin-top: 10px;
}

#textBlock {
  padding-left: 20px;
  padding-right: 20px;
  line-height: 1.6em;
}

.center {
  display: block;
  margin-left: auto;
  margin-right: auto;
  padding-top: 20px;
  width: 300px;
}
</style>
