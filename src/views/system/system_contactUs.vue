<template>
  <section>
    <vx-card title="Bize Ulaşın">
      <div class="vx-row mb-6">
        <div class="vx-col w-full">
          <vs-input
            class="w-full"
            label="Ad Soyad"
            v-model="addContactReq.fullName"
          />
        </div>
      </div>
      <div class="vx-row mb-6">
        <div class="vx-col w-full">
          <vs-input
            class="w-full"
            label="Telefon"
            v-model="addContactReq.phone"
          />
        </div>
      </div>
      <div class="vx-row mb-6">
        <div class="vx-col w-full">
          <vs-input
            class="w-full"
            type="email"
            label="Eposta"
            v-model="addContactReq.email"
          />
        </div>
      </div>
      <div class="vx-row mb-6">
        <div class="vx-col w-full">
          <vs-textarea label="Mesaj" v-model="addContactReq.message" />
        </div>
      </div>

      <div class="vx-row">
        <div class="vx-col w-full">
          <vs-button class="mr-3 mb-2" @click="sendMessage()">Gönder</vs-button>
        </div>
      </div>
    </vx-card>
  </section>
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
import notify from "devextreme/ui/notify";
export default {
  data() {
    return {
      addContactReq: {
        fullName: "",
        phone: "",
        email: "",
        message: "",
      },
    };
  },

  methods: {
    async sendMessage() {
      await this.$http.post("v1/User/SendInfoMessage", this.addContactReq, this)
        .then((response) => {
          this.addContactReq = {
            fullName: "",
            phone: "",
            email: "",
            message: "",
          };
          notify("Mesaj başarılı bir şekilde gönderildi.", "success", 1500);
        })
        .catch((error)=>{
            notify("Mesaj gönderilirken bir hata oluştu.Lütfen tekrar deneyiniz.", "error", 1500);
        });
      
    },
  },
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
  },
  mounted() {
    this.wasSidebarOpen = this.$store.state.reduceButton;
    this.$store.commit("TOGGLE_REDUCE_BUTTON", true);
    this.getData();
  },
  beforeDestroy() {
    if (!this.wasSidebarOpen) this.$store.commit("TOGGLE_REDUCE_BUTTON", false);
  },
};
</script>

<style lang="scss">
@import "@/assets/scss/vuexy/pages/profile.scss";
</style>
