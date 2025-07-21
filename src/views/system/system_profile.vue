<template>
  <section>
    <vs-tabs
      :position="isSmallerScreen ? 'top' : 'left'"
      class="tabs-shadow-none"
      id="profile-tabs"
      :key="isSmallerScreen"
    >
      <!-- GENERAL -->
      <vs-tab
        icon-pack="feather"
        icon="icon-user"
        :label="!isSmallerScreen ? 'Profil Düzenle' : ''"
      >
        <div class="tab-general md:ml-4 md:mt-0 mt-4 ml-0">
          <vx-card no-shadow>
            <!-- Img Row -->
            <div class="flex flex-wrap items-center mb-base">
              <vs-avatar
                size="70px"
                class="mr-4 mb-4"
                :src="profileInfo.profileImgUrl"
              />
              <div>
                <vs-button
                  class="mr-4 sm:mb-0 mb-2"
                  @click="addImagePopup = true"
                >
                  Profil Resmi Yükle
                </vs-button>
              </div>
            </div>

            <!-- Info -->
            <vs-input
              class="w-full mb-base"
              label-placeholder="Kullanıcı Adı"
              v-model="profileInfo.firstName"
            ></vs-input>
            <vs-input
              class="w-full mb-base"
              label-placeholder="Kullanıcı Soyadı"
              v-model="profileInfo.lastName"
            ></vs-input>
            <vs-input
              class="w-full"
              label-placeholder="Eposta"
              disabled
              v-model="profileInfo.email"
            ></vs-input>
            <br />
            <vs-input
              class="w-full"
              label-placeholder="Görev Tanımı"
              v-model="profileInfo.title"
            ></vs-input>
            <vs-input
              class="w-full my-base"
              label-placeholder="Telefon Numarası"
              type="number"
              v-mask="'##########'"
              v-model="profileInfo.phoneNumber"
            ></vs-input>
            <vs-checkbox v-model="profileInfo.smsVerification">
              Sms Doğrulama
            </vs-checkbox>

            <!-- Save & Reset Button -->
            <div class="flex flex-wrap items-center justify-end">
              <vs-button class="ml-auto mt-2" @click="updateProfile()">
                Değişikliği Kaydet
              </vs-button>
            </div>
          </vx-card>
        </div>
      </vs-tab>
      <vs-tab
        v-if="d7kVeriTutma == true"
        icon-pack="feather"
        icon="icon-info"
        :label="!isSmallerScreen ? 'Erp Kullanıcı Tanımlama' : ''"
      >
        <div class="tab-change-pwd md:ml-4 md:mt-0 mt-4 ml-0">
          <vx-card no-shadow>
            <!-- Bio -->
            <vs-input
              class="w-full mb-base"
              label-placeholder="Kullanıcı Adı"
              v-model="erpUserIdentify.erpUserName"
            ></vs-input>
            <vs-input
              class="w-full mb-base"
              label-placeholder="Parola"
              type="password"
              v-model="erpUserIdentify.erpPassword"
            ></vs-input>
            <vs-input
              class="w-full mb-base"
              label-placeholder="Personel Kodu"
              v-model="erpUserIdentify.erpStaffNo"
            ></vs-input>

            <!-- Save & Reset Button -->
            <div class="flex flex-wrap items-center justify-end">
              <vs-button class="ml-auto mt-2" @click="updateErpUserIdentity()">
                Güncelle
              </vs-button>
            </div>
          </vx-card>
        </div>
      </vs-tab>
      <vs-tab
        icon-pack="feather"
        icon="icon-lock"
        :label="!isSmallerScreen ? 'Şifremi Değiştir' : ''"
      >
        <div class="tab-info md:ml-4 md:mt-0 mt-4 ml-0">
          <vx-card no-shadow>
            <vs-input
              class="w-full mb-base"
              label-placeholder="Mevcut Şifre"
              type="password"
              v-model="changePasswordReq.currentPassword"
            ></vs-input>
            <vs-input
              class="w-full mb-base"
              label-placeholder="Yeni Şifre"
              type="password"
              v-model="changePasswordReq.newPassword"
            ></vs-input>
            <vs-input
              class="w-full mb-base"
              label-placeholder="Yeni Şifre Tekrar"
              type="password"
              v-model="changePasswordReq.tryPassword"
            ></vs-input>

            <!-- Save & Reset Button -->
            <div class="flex flex-wrap items-center justify-end">
              <vs-button class="ml-auto mt-2" @click="changePassword()"
                >Değişikliği Kaydet</vs-button
              >
            </div>
          </vx-card>
        </div>
      </vs-tab>
      <vs-tab
        icon-pack="feather"
        icon="icon-bell"
        :label="!isSmallerScreen ? 'Bildirim İzinleri' : ''"
      >
        <div class="tab-social-links md:ml-4 md:mt-0 mt-4 ml-0">
          <vx-card no-shadow>
            <div class="vx-row">
              <div
                class="vx-col sm:w-1/2 w-full mb-2"
                v-for="item in notificationAccess"
                :key="item"
              >
                <h6 class="mb-4">{{ item.notificationType.name }}</h6>
                <div class="flex items-center mb-4">
                  <vs-switch v-model="item.email" />
                  <span class="ml-4">Eposta</span>
                </div>
                <div class="flex items-center mb-4">
                  <vs-switch v-model="item.sms" />
                  <span class="ml-4">Sms</span>
                </div>
                <div class="flex items-center mb-4">
                  <vs-switch v-model="item.mobile" />
                  <span class="ml-4">Mobil</span>
                </div>
              </div>
            </div>

            <!-- Save & Reset Button -->
            <div class="flex flex-wrap items-center justify-end mt-base">
              <vs-button
                class="ml-auto mt-2"
                @click="updateNotificationAccess()"
                >Değişikliği Kaydet</vs-button
              >
            </div>
          </vx-card>
        </div>
      </vs-tab>
      <vs-tab
        icon-pack="feather"
        icon="icon-mail"
        :label="!isSmallerScreen ? 'Email Tanımlama' : ''"
      >
        <div class="tab-social-links md:ml-4 md:mt-0 mt-4 ml-0">
          <vx-card no-shadow>
            <div class="vx-row">
              <div class="vx-col w-full">
                <DxDataGrid
                  :data-source="dataSource"
                  width="100%"
                  :word-wrap-enabled="false"
                  key-expr="id"
                  :remote-operations="false"
                  column-resizing-mode="widget"
                  :column-min-width="50"
                  :show-borders="true"
                  :show-row-lines="true"
                  :row-alternation-enabled="true"
                  :allow-column-reordering="true"
                  @row-inserted="newRecord"
                  @row-removed="removeRecord"
                  :allow-column-resizing="true"
                  :column-auto-width="true"
                >
                  <DxEditing
                    :allow-updating="false"
                    :allow-adding="true"
                    :allow-deleting="true"
                    mode="popup"
                  >
                    <DxPopup
                      :show-title="true"
                      :width="800"
                      :height="600"
                      title="Mail Tanımlama"
                    />
                    <DxForm>
                      <DxItem :col-count="2" :col-span="2" item-type="group">
                        <DxItem data-field="email">
                          <DxRequiredRule />
                        </DxItem>
                        <DxItem data-field="password">
                          <DxRequiredRule />
                        </DxItem>
                        <DxItem data-field="port">
                          <DxRequiredRule />
                        </DxItem>
                        <DxItem data-field="host">
                          <DxRequiredRule />
                        </DxItem>
                        <DxItem data-field="bcc">
                          <DxRequiredRule />
                        </DxItem>
                        <DxItem data-field="displayname">
                          <DxRequiredRule />
                        </DxItem>
                      </DxItem>
                    </DxForm>
                  </DxEditing>
                  <DxColumn data-field="email" caption="Email Adresi" />
                  <DxColumn
                    data-field="password"
                    caption="Parola"
                    :visible="false"
                  />
                  <DxColumn
                    data-field="port"
                    caption="Port"
                    data-type="number"
                  />
                  <DxColumn data-field="host" caption="Host" />
                  <DxColumn data-field="displayname" caption="Firma Adı" />

                  <DxColumn
                    data-field="bcc"
                    caption="BCC Olacak mı ?"
                    :visible="false"
                  >
                    <DxLookup
                      :data-source="simpleProducts"
                      value-expr="selection"
                      display-expr="selection"
                    />
                  </DxColumn>
                  <DxFilterRow :visible="true" />
                  <DxFilterPanel :visible="true" />

                  <DxHeaderFilter :visible="true" />

                  <DxPaging :page-size="20" />

                  <DxColumnFixing :enabled="true" />

                  <DxColumnChooser :enabled="true" />
                  <DxGroupPanel :visible="true" />
                  <DxGrouping :auto-expand-all="true" />
                  <DxExport
                    :enabled="true"
                    :allow-export-selected-data="true"
                  />

                  <DxGroupPanel :visible="true" />
                  <DxSearchPanel
                    :visible="true"
                    :highlight-case-sensitive="true"
                  />
                  <DxGrouping :auto-expand-all="true" />
                </DxDataGrid>
              </div>
            </div>
          </vx-card>
        </div>
      </vs-tab>

      <vs-tab
        icon-pack="feather"
        icon="icon-mail"
        :label="!isSmallerScreen ? 'Kullanıcı Ekstra Tanımlar' : ''"
      >
        <div class="tab-social-links md:ml-4 md:mt-0 mt-4 ml-0">
          <vx-card no-shadow>
            <div class="vx-row">
              <div class="vx-col w-full">
                <DxDataGrid
                  :data-source="ekstraSource"
                  width="100%"
                  :word-wrap-enabled="false"
                  key-expr="id"
                  :remote-operations="false"
                  column-resizing-mode="widget"
                  :column-min-width="50"
                  :show-borders="true"
                  :show-row-lines="true"
                  :row-alternation-enabled="true"
                  :allow-column-reordering="true"
                  @row-inserted="newRecordUser"
                  @row-updated="editRecordUser"
                  :allow-column-resizing="true"
                  :column-auto-width="true"
                >
                  <DxEditing
                    :allow-updating="true"
                    :allow-adding="true"
                    :allow-deleting="false"
                    mode="popup"
                  >
                    <DxPopup
                      :show-title="true"
                      :width="800"
                      :height="600"
                      title="Ekstra Tanımlar"
                    />
                    <DxForm>
                      <DxItem :col-count="2" :col-span="2" item-type="group">
                        <DxItem data-field="ekstraId">
                          <DxRequiredRule />
                        </DxItem>
                        <DxItem data-field="value">
                          <DxRequiredRule />
                        </DxItem>
                      </DxItem>
                    </DxForm>
                  </DxEditing>
                  <DxColumn
                    cellTemplate="ekstraTemp"
                    caption="Ekstra Tanımı"
                    :allow-editing="false"
                  />
                  <template #ekstraTemp="{ data }">
                    <div class="vx-row">
                      <div class="vx-col w-full">
                        <vs-select
                          disabled
                          class="selectExample"
                          v-model="data.data.ekstraId"
                          width="100%"
                        >
                          <vs-select-item
                            :key="index"
                            :value="item.id"
                            :text="item.ekstraName"
                            v-for="(item, index) in ekstras"
                          />
                        </vs-select>
                      </div>
                    </div>
                  </template>

                  <DxColumn
                    data-field="value"
                    caption="Değer"
                    :visible="false"
                  />

                  <DxColumn
                    data-field="ekstraId"
                    caption="Ekstra Tanımlar"
                    :visible="false"
                  >
                    <DxLookup
                      :data-source="ekstras"
                      value-expr="id"
                      display-expr="ekstraName"
                    />
                  </DxColumn>
                  <DxFilterRow :visible="true" />
                  <DxFilterPanel :visible="true" />

                  <DxHeaderFilter :visible="true" />

                  <DxPaging :page-size="20" />

                  <DxColumnFixing :enabled="true" />

                  <DxColumnChooser :enabled="true" />
                  <DxGroupPanel :visible="true" />
                  <DxGrouping :auto-expand-all="true" />
                  <DxExport
                    :enabled="true"
                    :allow-export-selected-data="true"
                  />

                  <DxGroupPanel :visible="true" />
                  <DxSearchPanel
                    :visible="true"
                    :highlight-case-sensitive="true"
                  />
                  <DxGrouping :auto-expand-all="true" />
                </DxDataGrid>
              </div>
            </div>
          </vx-card>
        </div>
      </vs-tab>
    </vs-tabs>
    <vs-popup
      class="holamundo"
      title="Uyarı"
      height="auto"
      :active.sync="showWarning"
    >
      <span>
        Sms doğrulama işlemi yapmak için telefon numarası girilmek zorundadır.
      </span>
      <vs-button
        style="width: 100%; margin-top: 10px"
        color="success"
        type="border"
        @click="warning()"
        >Tamam</vs-button
      >
    </vs-popup>
    <vs-popup class="holamundo" title="Resim Ekle" :active.sync="addImagePopup">
      <input type="file" @change="handleFileChange" />

      <vs-button
        class="mt-4"
        type="filled"
        color="success"
        @click="addProfileImageUpload()"
        >Resim Ekle</vs-button
      >
    </vs-popup>
  </section>
</template>

<script>
import notify from "devextreme/ui/notify";
import { DxItem } from "devextreme-vue/form";
import { DxSwitch } from "devextreme-vue/switch";
import DxSelectBox from "devextreme-vue/select-box";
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
  DxPopup,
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
} from "devextreme-vue/data-grid";
export default {
  components: {
    DxItem,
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
    DxPopup,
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
    notify,
    DxSwitch,
    DxSelectBox,
  },
  data() {
    return {
      profileInfo: {},
      ekstras: {},
      showWarning: false,
      erpUserIdentify: {},
      showErpUser: false,
      addImagePopup: false,
      notificationAccess: [],
      changePasswordReq: {
        email: "",
        currentPassword: "",
        newPassword: "",
        tryPassword: "",
      },
      simpleProducts: [{ selection: "Hayır" }, { selection: "Evet" }],
      dataSource: [],
      ekstraSource: [],
      emailTanimRequest: {
        email: "",
        password: "",
        host: "",
        port: "",
        bcc: "",
        displayName: "",
      },
      userEkstraRequest: {
        userId: 0,
        ekstraId: 0,
        value: "",
      },

      d7kVeriTutma: false,
    };
  },
  computed: {
    isSmallerScreen() {
      return this.$store.state.windowWidth < 768;
    },
  },
  mounted() {
    var user = JSON.parse(localStorage.getItem("UserData"));
    this.userEkstraRequest.userId = user.id;
  },
  created() {
    this.getProfile();
    this.getErpUserIdentify();
    this.getNotificationAccess();
    this.getEmailTanim();
    this.getEkstras();
    this.getUserEkstras();
    this.dataTutma();
  },
  methods: {
    async dataTutma() {
      var comp = localStorage.getItem("secilenFirmaKeyi");
      this.$http
        .get("v1/User/SelectedCompanyData?compKey=" + comp)
        .then((response) => {
          if (response.status == 200) {
            this.d7kVeriTutma = response.data.data;
          }
        })
        .catch((error) => {
          this.$vs.loading.close();
          this.$vs.notify({
            title: "Hata",
            text: error.response.data,
            color: "danger",
            position: "top-center",
          });
        });
    },
    async editRecordUser(e) {
      let editRecordRequest = {
        id: e.data.id,
        userId: this.userEkstraRequest.userId,
        value: e.data.value,
      };
      this.$http
        .post("v1/User/UpdateUserEkstra", editRecordRequest)
        .then((response) => {
          this.$vs.notify({
            title: "Başarılı",
            text: " Tanımlama başarılı.",
            color: "success",
            position: "top-center",
          });
          this.getUserEkstras();
          this.$vs.loading.close();
        })
        .catch((error) => {
          this.$vs.notify({
            title: "Hata",
            text: error.response.data,
            color: "danger",
            position: "top-center",
          });
          this.getUserEkstras();
          this.$vs.loading.close();
        });
    },
    async newRecordUser(e) {
      this.userEkstraRequest.ekstraId = e.data.ekstraId;
      this.userEkstraRequest.value = e.data.value;

      this.$http
        .post("v1/User/AddUserEkstra", this.userEkstraRequest)
        .then((response) => {
          if (response.data.succeeded == true) {
            this.$vs.notify({
              title: "Başarılı",
              text: " Tanımlama başarılı.",
              color: "success",
              position: "top-center",
            });
            this.getUserEkstras();
            this.$vs.loading.close();
          } else {
            // console.log(response);
            this.$vs.notify({
              title: "Başarılı",
              text: response.data.message,
              color: "success",
              position: "top-center",
            });
            this.getUserEkstras();
          }
        })
        .catch((error) => {
          this.$vs.notify({
            title: "Hata",
            text: error.response.data,
            color: "danger",
            position: "top-center",
          });
          this.getUserEkstras();
          this.$vs.loading.close();
        });
    },
    async getUserEkstras() {
      var response = await this.$http.get("v1/User/GetAllUserEkstras");
      this.ekstraSource = response.data.data;
      // console.log(this.ekstraSource);
    },
    async getEkstras() {
      var response = await this.$http.get("v1/User/GetAllEkstras");
      this.ekstras = response.data.data;
    },
    async getProfile() {
      var response = await this.$http.get("v1/User/GetProfileInfo");
      this.profileInfo = response.data.data;
    },
    async updateProfile() {
      if (
        this.profileInfo.smsVerification === true &&
        this.profileInfo.phoneNumber === ""
      ) {
        this.showWarning = true;
      } else {
        var response = await this.$http
          .post("v1/User/UserProfileEdit", this.profileInfo, this)
          .then((responseData) => {
            notify("Güncelleme başarılı.", "success", 1500);
            this.getProfile();
            const uData = JSON.parse(localStorage.getItem("UserData"));
            uData.title = responseData.data.data.title;
            uData.fullName =
              responseData.data.data.firstName +
              " " +
              responseData.data.data.lastName;
            localStorage.removeItem("UserData");
            localStorage.setItem("UserData", JSON.stringify(uData));
            window.location.reload(false);
          });
      }
    },
    warning() {
      this.showWarning = false;
    },
    async updateErpUserIdentity() {
      var response = await this.$http.post(
        "v1/User/ErpUserIdentificationEdit",
        this.erpUserIdentify,
        this
      );
      notify(
        "Güncelleme başarılı bir şekilde gerçekleştirildi.",
        "success",
        1500
      );
    },
    async getErpUserIdentify() {
      var response = await this.$http.get("v1/User/GetErpUserIdentification");
      this.erpUserIdentify = response.data.data;
    },
    async changePassword() {
      this.changePasswordReq.email = this.profileInfo.email;
      var responseChange = await this.$http
        .post("v1/Account/ChangePassword", this.changePasswordReq, this)
        .then((response) => {
          notify(response.data.message, "success", 1500);
        })
        .catch((error) => {
          notify(
            "Bilinmeyen bir hata oluştu.Lütfen tekrar deneyiniz.",
            "success",
            1500
          );
        });
      this.changePasswordReq.newPassword = " ";
      this.changePasswordReq.tryPassword = " ";
      this.changePasswordReq.currentPassword = " ";
    },
    async getNotificationAccess() {
      var response = await this.$http.get("v1/User/UserNotificationSettings");
      this.notificationAccess = response.data.data;
    },
    async updateNotificationAccess() {
      const userNoti = {
        UserNotificationSettingItems: this.notificationAccess,
      };
      var response = await this.$http.post(
        "v1/User/UserNotificationByIdUpdate",
        userNoti,
        this
      );
      notify("Güncelleme başarılı.", "success", 1500);
      this.getNotificationAccess();
    },
    handleFileChange(evt) {
      this.file = evt.target.files[0];
    },
    async addProfileImageUpload() {
      let formData = new FormData();
      formData.append("file", this.file);
      this.$http
        .post("v1/User/AddImageProfilePhotoAsync", formData, {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        })
        .then((response) => {
          if (response.data.message == "Dosya Türü Resim Olmalı") {
            notify(response.data.message, "error", 2000);
            this.addImagePopup = false;
            return;
          }
          this.addImagePopup = false;
          //this.getProfile();
          notify(
            "Güncelleme başarılı bir şekilde gerçekleştirildi.",
            "success",
            1500
          );
          const uData = JSON.parse(localStorage.getItem("UserData"));
          uData.profileImgUrl = response.data.message;
          localStorage.removeItem("UserData");
          localStorage.setItem("UserData", JSON.stringify(uData));
          window.location.reload(false);
        });
    },
    async removeRecord(e) {
      this.$vs.loading();
      this.$http
        .delete("EmailTanimlama/Delete?id=" + e.data.id)
        .then((response) => {
          this.$vs.notify({
            title: "Başarılı",
            text: "Email silindi.",
            color: "success",
            position: "top-center",
          });
          this.getEmailTanim();
        })
        .catch((error) => {
          this.$vs.notify({
            title: "Hata",
            text: error.response.data,
            color: "danger",
            position: "top-center",
          });
          this.getEmailTanim();
        });
    },
    async newRecord(e) {
      this.$vs.loading();
      this.emailTanimRequest.email = e.data.email;
      this.emailTanimRequest.password = e.data.password;
      this.emailTanimRequest.port = e.data.port;
      this.emailTanimRequest.host = e.data.host;

      if (e.data.bcc == "Evet") {
        this.emailTanimRequest.bcc = true;
      } else {
        this.emailTanimRequest.bcc = false;
      }
      this.emailTanimRequest.displayName = e.data.displayname;

      this.$http
        .post("EmailTanimlama/Create", this.emailTanimRequest)
        .then((response) => {
          this.$vs.notify({
            title: "Başarılı",
            text: "Mail Tanımlama başarılı.",
            color: "success",
            position: "top-center",
          });
          this.getEmailTanim();
          this.$vs.loading.close();
        })
        .catch((error) => {
          this.$vs.notify({
            title: "Hata",
            text: error.response.data,
            color: "danger",
            position: "top-center",
          });
          this.getEmailTanim();
          this.$vs.loading.close();
        });
    },
    async getEmailTanim() {
      this.$vs.loading();
      try {
        // var response = await this.$http.get("GenelAmacli/GetAll");

        var response = await this.$http.get("EmailTanimlama/GetAll");
        if (response.status == 200) {
          this.dataSource = response.data;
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
  },
};
</script>

<style lang="scss">
#profile-tabs {
  .vs-tabs--content {
    padding: 0;
  }
}
</style>
