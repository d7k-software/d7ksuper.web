<template>
  <div id="profile-page">
    <div class="vx-row">
      <div class="vx-col w-full">
        <vx-card class="mt-base">
          <DxDataGrid :show-borders="true" :data-source="dataSource" :remote-operations="true">
            <DxPaging :page-size="50" />
            <DxPager
              :visible="true"
              :allowed-page-sizes="pageSizes"
              display-mode="full"
              :show-page-size-selector="true"
              :show-info="true"
              :show-navigation-buttons="true"
            />
            <DxColumn
              data-field="id"
              caption="ID"
              width="60"
              sort-order="desc"
              :allow-editing="false"
            />
            <DxColumn data-field="name" caption="Görev Adı" />

            <DxColumn data-field="workType" caption="Zaman Tipi">
              <DxLookup :data-source="workTypes" value-expr="id" display-expr="text" />
            </DxColumn>
            <DxColumn data-field="dutyType" caption="İşlem Tipi">
              <DxLookup :data-source="dutyTypes" value-expr="id" display-expr="text" />
            </DxColumn>
            <DxColumn data-field="specialType" caption="Özel İşlem/Zaman Tipi">
              <DxLookup :data-source="specialTypes" value-expr="id" display-expr="text" />
            </DxColumn>

            <DxColumn data-field="sorguKey" caption="Sorgu Anahtarı" />
            <DxColumn data-field="hedefMailGrup" caption="Mail Grup Adı" />
            <DxColumn data-field="raporKey" caption="Rapor Anahtarı" />

            <DxColumn data-field="customerId" caption="Müşteri">
              <DxLookup :data-source="customers" value-expr="id" display-expr="caption" />
            </DxColumn>

            <DxColumn data-field="companyId" caption="Firma">
              <DxLookup :data-source="companies" value-expr="id" display-expr="caption" />
            </DxColumn>

            <DxColumn data-field="userId" caption="Kullanıcı">
              <DxLookup :data-source="users" value-expr="id" display-expr="email" />
            </DxColumn>

            <DxColumn data-field="specialTypeWork" caption="Özel İşlem/Zaman Parametresi">
              <DxFormItem :col-span="1" :editor-options="{ height: 100 }" editor-type="dxTextArea" />
            </DxColumn>

            <DxColumn data-field="emailParams" caption="Email Ayarları" :visible="false">
              <DxFormItem :col-span="1" :editor-options="{ height: 100 }" editor-type="dxTextArea" />
            </DxColumn>

            <DxColumn data-field="sorguParams" caption="Sorgu Ayarları" :visible="false">
              <DxFormItem :col-span="1" :editor-options="{ height: 100 }" editor-type="dxTextArea" />
            </DxColumn>

            <DxColumn data-field="description" caption="Açıklama">
              <DxFormItem :col-span="1" :editor-options="{ height: 100 }" editor-type="dxTextArea" />
            </DxColumn>
            <DxFilterRow :visible="true" />
            <DxHeaderFilter :visible="true" />
            <DxEditing
              :allow-adding="true"
              :allow-updating="true"
              :allow-deleting="true"
              mode="form"
            />
          </DxDataGrid>
        </vx-card>
      </div>
    </div>
  </div>
</template>

<script>
import {
  DxDataGrid,
  DxColumn,
  DxPaging,
  DxPager,
  DxFormItem,
  DxEditing,
  DxFilterRow,
  DxHeaderFilter,
  DxLookup
} from "devextreme-vue/data-grid";

import "devextreme-vue/text-area";

import { createStore } from "devextreme-aspnet-data-nojquery";
import { baseURL } from "../../productionStatus";
import services from "../../adminServices";
const apiUrl = baseURL + "ScheduledTask";

const dataSource = createStore({
  key: "id",
  loadUrl: `${apiUrl}/ScheduledTasks`,
  insertUrl: `${apiUrl}/InsertScheduledTask`,
  updateUrl: `${apiUrl}/UpdateScheduledTask`,
  deleteUrl: `${apiUrl}/DeleteScheduledTask`,
  onBeforeSend: (method, ajaxOptions) => {
    ajaxOptions.headers = {
      Authorization: "Bearer " + localStorage.UserToken
    };
  }
});

export default {
  props: ["url", "comp"],
  components: {
    DxDataGrid,
    DxColumn,
    DxEditing,
    DxPaging,

    DxPager,
    DxFilterRow,
    DxFormItem,
    DxHeaderFilter,
    DxLookup
  },
  data() {
    return {
      apiUrl,
      dataSource,
      workTypes: [
        { id: 0, text: "Saatlik" },
        { id: 1, text: "Günlük" },
        { id: 2, text: "Haftalık" },
        { id: 3, text: "Aylık" },
        { id: 4, text: "Özel" }
      ],
      dutyTypes: [
        { id: 0, text: "Sorgu Çek Kaydet" },
        { id: 1, text: "Sorgu Çek Gönder" },
        { id: 2, text: "Sorgu Varsa Mail Gönder" },
        { id: 3, text: "Rapor Çek Mail Gönder" },
        { id: 4, text: "Rapor Çek Kaydet" },
        { id: 5, text: "SuppNet Tedarikçi Entegrasyonu" },
        { id: 6, text: "SuppNet Sipariş Entegrasyonu" },
        { id: 7, text: "Api Çalıştırma" },
        { id: 10, text: "Makro Çalıştırma" },
        { id: 11, text: "Sorgu Calistir Data Varsa Bildir" },
        { id: 12, text: "Sorgudan Sorgu Oluştur" }
      ],
      specialTypes: [
        { id: 0, text: "Tekrar Eden" },
        { id: 1, text: "Çalış Dur" },
        { id: 2, text: "Gecikmeli Çalış" }
      ],
      customers: [],
      companies: [],
      users: [],
      pageSizes: [50, 100, "all"]
    };
  },
  metaInfo() {
    return {
      title: "Zamanlanmış Görevler"
    };
  },
  methods: {},
  async created() {
    this.$vs.loading();
    this.customers = await services.get("Customer/GetCustomers", this);
    this.companies = await services.get("Company/GetCompany", this);
    this.users = await services.get("User/GetUsers", this);
    this.$vs.loading.close();
  },
  mounted() {
    const uData = JSON.parse(localStorage.getItem("UserData"));
    switch (uData.email) {
      case "becoca_25@hotmail.com":
        break;
      case "d7ksuper@shaesk.com":
        break;
      default:
        window.location.href = "/";
        $this.$vs.loading.close();
        return;
    }
    this.wasSidebarOpen = this.$store.state.reduceButton;
    this.$store.commit("TOGGLE_REDUCE_BUTTON", true);
  },
  beforeDestroy() {
    if (!this.wasSidebarOpen) this.$store.commit("TOGGLE_REDUCE_BUTTON", false);
  }
};
</script>

<style lang="scss">
@import "@/assets/scss/vuexy/pages/profile.scss";
</style>
