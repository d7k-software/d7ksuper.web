<template>
  <div class="h-screen flex w-full bg-img">
    <div
      class="vx-col w-4/5 sm:w-4/5 md:w-3/5 lg:w-3/4 xl:w-3/5 mx-auto self-center"
    >
      <vx-card>
        <div slot="no-body" class="full-page-bg-color">
          <div class="vx-row">
            <div
              class="vx-col hidden sm:hidden md:hidden lg:block lg:w-1/2 mx-auto self-center"
            >
              <img
                src="@/assets/images/pages/forgot-password.png"
                alt="login"
                class="mx-auto"
              />
            </div>
            <div
              class="vx-col sm:w-full md:w-full lg:w-1/2 mx-auto self-center d-theme-dark-bg"
            >
              <div class="p-8">
                <div class="vx-card__title mb-8">
                  <h4 class="mb-4">D7KSUPER</h4>
                  <p>
                    Lütfen e-posta adresinizi girin ve size şifrenizi nasıl
                    sıfırlayacağınıza dair talimatlar göndereceğiz.
                  </p>
                </div>
                <vs-input
                  type="email"
                  label-placeholder="Email Adresi"
                  v-model="request.email"
                  class="w-full mb-8"
                />
                <vs-input
                  type="text"
                  label-placeholder="Doğrulama Kodu"
                  disabled
                  v-model="request.token"
                  class="w-full mb-8"
                />
                <vs-input
                  type="password"
                  label-placeholder="Yeni Şifre"
                  v-model="request.password"
                  class="w-full mb-8"
                />
                <vs-input
                  type="password"
                  label-placeholder="Yeni Şifre Tekrar"
                  v-model="request.confirmPassword"
                  class="w-full mb-8"
                />
                <vs-button
                  type="border"
                  @click="resetPassword()"
                  class="px-4 w-full md:12"
                  >ŞİFRE DEĞİŞTİR</vs-button
                >
              </div>
            </div>
          </div>
        </div>
      </vx-card>
    </div>
  </div>
</template>

<script>
export default {
  data() {
    return {
      request: {
        token: "1234567890",
        password: "",
        confirmPassword: "",
        email: "",
      },
    };
  },
  methods: {
    async resetPassword() {
      this.$vs.loading();
      this.$http
        .post("v1/Account/resetPassword", this.request)
        .then((data) => {
          this.$vs.notify({
            title: "İşlem Başarılı",
            text: "Şifreniz başarıyla güncellendi.",
            color: "green",
            position: "top-center",
          });
          this.$vs.loading.close();
          this.$router.push("/pages/login");
        })
        .catch((error) => {
          this.$vs.loading.close();
          this.$vs.notify({
            title: "Hata",
            text: error.response.data.Message,
            color: "red",
            position: "top-center",
          });
        });
    },
  },
  mounted() {
    this.request.token = this.$route.params.code;
  },
};
</script>
