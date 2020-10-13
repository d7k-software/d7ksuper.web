<template>
<div class="h-screen flex w-full bg-img">
    <div class="vx-col w-4/5 sm:w-4/5 md:w-3/5 lg:w-3/4 xl:w-3/5 mx-auto self-center">
        <vx-card>
            <div slot="no-body" class="full-page-bg-color">
                <div class="vx-row">
                    <div class="vx-col hidden sm:hidden md:hidden lg:block lg:w-1/2 mx-auto self-center">
                        <img src="@/assets/images/pages/forgot-password.png" alt="login" class="mx-auto">
                    </div>
                    <div class="vx-col sm:w-full md:w-full lg:w-1/2 mx-auto self-center d-theme-dark-bg">
                        <div class="p-8">
                            <div class="vx-card__title mb-8">
                                <h4 class="mb-4">D7KSUPER ERP</h4>
                                <p>Lütfen e-posta adresinizi girin ve size şifrenizi nasıl sıfırlayacağınıza dair talimatlar göndereceğiz.</p>
                            </div>

                            <vs-input type="email" label-placeholder="E-Mail Adresiniz" v-model="email" class="w-full mb-8" />
                            <vs-button type="border" to="/pages/login" class="px-4 w-full md:w-auto">Giriş Yap</vs-button>
                            <vs-button class="float-right px-4 w-full md:w-auto mt-3 mb-8 md:mt-0 md:mb-0" @click="forgotPassword()">Şifre Sıfırla</vs-button>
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
            email: ''
        }
    },
    methods: {
        async forgotPassword() {
            this.$vs.loading();
            this.$http.post("Account/forgotPassword", {
                    "email": this.email
                }).then(data => {
                    this.$vs.notify({
                        title: 'İşlem Başarılı',
                        text: "Email adresinize şifre sıfırlama yönergesi gönderildi.",
                        color: "green",
                        position: 'top-center'
                    });
                    this.$vs.loading.close();
                })
                .catch(error => {
                    this.$vs.loading.close();
                    console.log(error.response);
                    this.$vs.notify({
                        title: 'Hata',
                        text: error.response.data.Message,
                        color: "red",
                        position: 'top-center'
                    });
                });
        }
    }
}
</script>
