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
                  >Profil Resmi Yükle</vs-button
                >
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
            <vs-checkbox v-model="profileInfo.smsVerification"
              >Sms Doğrulama</vs-checkbox
            >

            <!-- Save & Reset Button -->
            <div class="flex flex-wrap items-center justify-end">
              <vs-button class="ml-auto mt-2" @click="updateProfile()"
                >Değişikliği Kaydet</vs-button
              >
            </div>
          </vx-card>
        </div>
      </vs-tab>
      <vs-tab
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
              <vs-button class="ml-auto mt-2" @click="updateErpUserIdentity()"
                >Güncelle</vs-button
              >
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
    </vs-tabs>
    <vs-popup
      class="holamundo"
      title="Uyarı"
      height="auto"
      :active.sync="showWarning"
    >
      <span
        >Sms doğrulama işlemi yapmak için telefon numarası girilmek
        zorundadır.</span
      >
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
export default {
  components: {},
  data() {
    return {
      profileInfo: {},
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
    };
  },
  computed: {
    isSmallerScreen() {
      return this.$store.state.windowWidth < 768;
    },
  },
  created() {
    this.getProfile();
    this.getErpUserIdentify();
    this.getNotificationAccess();
  },
  methods: {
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
