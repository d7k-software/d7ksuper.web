<template>
  <div id="profile-page">
    <!-- COL AREA -->
    <div class="vx-row">
      <!-- COL 2 -->
      <div class="vx-col w-full">
        <vs-button
          style="margin-left: 5px; float: right"
          color="primary"
          type="filled"
          icon-pack="feather"
          icon="icon-plus"
          @click="popupAdd = true"
          >Yeni Sayfa Ekle</vs-button
        >
        <vx-card class="mt-base">
          <DxDataGrid
            :data-source="tempQuerys"
            :remote-operations="false"
            :allow-column-resizing="true"
            :allow-column-reordering="true"
            column-resizing-mode="widget"
            :row-alternation-enabled="true"
            :column-min-width="50"
            :show-borders="true"
          >
            <DxFilterRow :visible="true" />
            <DxFilterPanel :visible="true" />

            <DxHeaderFilter :visible="true" />

            <DxColumn data-field="key" caption="Sayfa Keyi" width="250px" />
            <DxColumn data-field="name" caption="Sayfa Adı" />
            <DxColumn
              caption="İşlem"
              :fixed="true"
              fixedPosition="right"
              cell-template="settingTemplate"
              :width="160"
            />
            <DxColumnFixing :enabled="true" />

            <template #settingTemplate="{ data }">
              <div class="flex flex-wrap">
                <vx-tooltip text="Komponent Ekle">
                  <vs-button
                    style="margin-left: 5px"
                    radius
                    color="success"
                    type="filled"
                    icon-pack="feather"
                    icon="icon-plus"
                    @click="
                      () => {
                        //popupActivo = true;
                        selectedPage = data.data;
                        gotoPermissionPage(selectedPage);
                      }
                    "
                  ></vs-button>
                </vx-tooltip>
                <vx-tooltip text="Sayfa Yetkilileri">
                  <vs-button
                    style="margin-left: 5px"
                    radius
                    color="warning"
                    type="filled"
                    icon-pack="feather"
                    icon="icon-list"
                    @click="getPageData(data)"
                  ></vs-button>
                </vx-tooltip>
                <vx-tooltip text="Sayfayı Sil">
                  <vs-button
                    style="margin-left: 5px"
                    radius
                    color="danger"
                    type="filled"
                    icon-pack="feather"
                    icon="icon-trash"
                    @click="deletePageControl(data)"
                  ></vs-button>
                </vx-tooltip>
              </div>
            </template>

            <DxGroupPanel :visible="true" />
            <DxSearchPanel :visible="true" :highlight-case-sensitive="true" />
            <DxGrouping :auto-expand-all="true" />
          </DxDataGrid>
        </vx-card>
      </div>
    </div>
    <vs-popup
      class="holamundo"
      title="Uyarı"
      height="auto"
      :active.sync="popupDeletePage"
      ><div class="text" style="margin: 5% !important">
        <p style="text-align: center !important">
          <b> Silme İşlemi Yapmak İstediğinize Emin Misiniz?</b>
        </p>
      </div>

      <div class="vx-row" style="margin: 5% !important">
        <div class="vx-col sm:w-1/2 w-full">
          <vs-button
            color="success"
            type="border"
            class="w-full"
            @click="deletePage()"
            >Evet</vs-button
          >
        </div>
        <div class="vx-col sm:w-1/2 w-full">
          <vs-button
            class="w-full"
            color="danger"
            type="border"
            @click="closePopup()"
            >Hayır</vs-button
          >
        </div>
      </div>
    </vs-popup>
    <vs-popup class="holamundo" title="Yeni Sayfa Ekle" :active.sync="popupAdd">
      <vs-input
        label="Sayfa Keyi"
        placeholder="Sayfa Keyi"
        v-model="requestPageModel.Key"
        icon-no-border
        class="w-full"
        icon="icon icon-plus"
        icon-pack="feather"
      />
      <vs-input
        label="Sayfa Adı"
        placeholder="Sayfa Adı"
        v-model="requestPageModel.Name"
        icon-no-border
        class="w-full"
        icon="icon icon-file-plus"
        icon-pack="feather"
      />

      <vs-button
        style="width: 100%; margin-top: 10px"
        color="success"
        type="border"
        @click="addModule()"
        >Ekle</vs-button
      >
    </vs-popup>
    <vs-popup
      class="holamundo"
      title="Sayfa Yetkilileri"
      :active.sync="popupListUser"
    >
      <vs-table
        ref="table"
        width="100%"
        height="80%"
        single
        max-items="6"
        pagination
        search
        :data="userDataPerm"
      >
        <template slot="thead">
          <vs-th sort-key="name">E Posta</vs-th>
          <vs-th sort-key="name">Ad</vs-th>
          <vs-th sort-key="id">İşlem</vs-th>
        </template>

        <template slot-scope="{ data }">
          <tbody>
            <vs-tr :data="tr" :key="indextr" v-for="(tr, indextr) in data">
              <vs-td>
                <p class="product-category">{{ tr.user.email }}</p>
              </vs-td>
              <vs-td>
                <p class="product-category">{{ tr.user.fullName }}</p>
              </vs-td>
              <vs-td>
                <div class="flex flex-wrap">
                  <vx-tooltip text="Durum Sil">
                    <vs-button
                      style="margin-left: 5px"
                      radius
                      color="danger"
                      type="filled"
                      icon-pack="feather"
                      icon="icon-trash"
                      @click="deletePermissionUser(tr)"
                    ></vs-button>
                  </vx-tooltip>
                </div>
              </vs-td>
            </vs-tr>
          </tbody>
        </template>
      </vs-table>
    </vs-popup>
    <vs-popup
      class="holamundo"
      title="Uyarı"
      height="auto"
      :active.sync="popupUserDelete"
      ><div class="text" style="margin: 5% !important">
        <p style="text-align: center !important">
          <b> Silme İşlemi Yapmak İstediğinize Emin Misiniz?</b>
        </p>
      </div>

      <div class="vx-row" style="margin: 5% !important">
        <div class="vx-col sm:w-1/2 w-full">
          <vs-button
            color="success"
            type="border"
            class="w-full"
            @click="deleteUser()"
            >Evet</vs-button
          >
        </div>
        <div class="vx-col sm:w-1/2 w-full">
          <vs-button
            class="w-full"
            color="danger"
            type="border"
            @click="closeUser()"
            >Hayır</vs-button
          >
        </div>
      </div>
    </vs-popup>
  </div>
</template> 

<script>
import vSelect from "vue-select";
import {
  DxDataGrid,
  DxColumn,
  DxGrouping,
  DxGroupPanel,
  DxPager,
  DxPaging,
  DxColumnFixing,
  DxSearchPanel,
  DxHeaderFilter,
  DxFilterRow,
  DxFilterPanel,
  DxFilterBuilderPopup,
  DxScrolling,
} from "devextreme-vue/data-grid";
import services from "../../adminServices";
import notify from "devextreme/ui/notify";

export default {
  components: {
    DxDataGrid,
    DxColumn,
    DxColumnFixing,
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
    "v-select": vSelect,

    notify,
  },
  data() {
    return {
      querys: [],
      tempQuerys: [],
      selectedPage: [],
      userDataPerm: [],
      popupDeletePage: false,
      popupUserDelete: false,
      popupListUser: false,
      popupAdd: false,
      selectedUser: "",
      selectedDelPage: "",
      pageId: "",
      response: [],
      requestPageModel: {
        Key: "",
        Name: "",
      },
    };
  },
  metaInfo() {
    return {
      title: "Tv Sayfa Ekle",
    };
  },
  methods: {
    async addModule() {
      if (this.requestPageModel.Key == "" || this.requestPageModel.Name == "") {
        this.$vs.notify({
          title: "Hata",
          text: "Boş Alanları Lütfen Doldurun.",
          color: "danger",
          position: "bottom-center",
        });
        return;
      }
      await services
        .post("Tv/AddPage", this.requestPageModel, this)
        .then((response) => {
          notify("Ekleme işleminiz başarılı.", "success", 1500);
        });
      this.requestPageModel.Key = "";
      this.requestPageModel.Name = "";
      this.listeleFull();
      this.popupAdd = false;
    },
    async deletePage() {
      this.$vs.loading();
      await services.get("Tv/DeletePage/" + this.selectedDelPage, this);
      notify("Sayfa Başarıyla Silindi", "success", 1500);
      this.popupDeletePage = false;
      this.$vs.loading.close();
      this.listeleFull();
    },
    async deletePageControl(data) {
      console.log(data.data.id);
      this.selectedDelPage = data.data.id;

      this.response = await services.get(
        "Tv/GetPageUsing?id=" + this.selectedDelPage,
        this
      );
      if (this.response.length > 0) {
        this.$vs.notify({
          title: "Uyarı",
          text: "Sayfa Şuan Kullanılıyor. Silme İşlemi Yapamazsınız.",
          color: "danger",
          position: "bottom-center",
        });
        return;
      }
      var dataResponse = await services.get(
        "Tv/GetPageComponents/" + this.selectedDelPage,
        this
      );

      if (dataResponse.length > 0) {
        this.$vs.notify({
          title: "Uyarı",
          text: "Sayfa komponentleri mevcut. Silme İşlemi Yapamazsınız.",
          color: "danger",
          position: "bottom-center",
        });
        return;
      }
      this.popupDeletePage = true;
    },
    async deleteUser() {
      this.popupListUser = false;
      console.log(this.selectedUser);
      this.$vs.loading();
      await services.get("Tv/DeleteUserPermission/" + this.selectedUser, this);
      notify("Sayfa Başarıyla Silindi", "success", 1500);
      this.popupUserDelete = false;
      this.$vs.loading.close();
      this.listeleFull();
    },
    closePopup() {
      this.popupDeletePage = false;
    },
    closeUser() {
      this.popupUserDelete = false;
    },
    async gotoPermissionPage(selectedRole) {
      this.$router.push({
        name: "system_tvcomponent",
        params: {
          tvpageId: this.selectedPage.id,
        },
      });
    },
    async listeleFull() {
      this.$vs.loading();
      var datas = await services.get("Tv/GetPages", this);
      this.tempQuerys = datas;

      setTimeout(() => {
        this.$vs.loading.close();
      }, 3000);
    },
    async getPageData(data) {
      this.pageId = data.data.id;
      this.response = await services.get(
        "Tv/GetPageUsing?id=" + this.pageId,
        this
      );
      if (this.response.length == 0) {
        this.$vs.notify({
          title: "Uyarı",
          text: "Sayfa Şuan Kimseye Tanımlanmamıştır.",
          color: "warning",
          position: "bottom-center",
        });
        return;
      }
      this.popupListUser = true;
      this.userDataPerm = this.response;
    },
    async deletePermissionUser(tr) {
      this.selectedUser = tr.id;
      this.popupListUser = false;
      this.popupUserDelete = true;
    },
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
    this.listeleFull();
  },
};
</script>
 
 