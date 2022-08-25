<template>
  <div class="vx-row">
    <div class="vx-col w-full">
      <vs-button
        style="margin-left: 5px; float: right"
        color="primary"
        type="filled"
        icon-pack="feather"
        icon="icon-plus"
        @click="popupAdd = true"
        >Yetki Ekle</vs-button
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

          <DxColumn
            data-field="user.email"
            caption="Kullanıcı E-mail"
            width="400px"
          />
          <DxColumn data-field="user.fullName" caption="Kullanıcı Adı" />
          <DxColumn data-field="page.key" caption="Sayfa Keyi" />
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
              <vx-tooltip text="Yetkiyi Kaldır">
                <vs-button
                  style="margin-left: 5px"
                  radius
                  color="danger"
                  type="filled"
                  icon-pack="feather"
                  icon="icon-trash"
                  @click="
                    () => {
                      popupDeletePerm = true;
                      selectedPerm = data.data;
                    }
                  "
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
    <vs-popup class="holamundo" title="Yeni Sayfa Ekle" :active.sync="popupAdd">
      <vs-select
        autocomplete
        class="selectExample w-full"
        label="Kullanıcı Seç"
        v-model="requestUserPermissionModel.UserId"
      >
        <vs-select-item
          :value="compo.id"
          :text="compo.email"
          v-for="compo in users"
          :key="compo.id"
        />
      </vs-select>

      <vs-select
        autocomplete
        class="selectExample w-full"
        label="Sayfa Seçim"
        v-model="requestUserPermissionModel.PageId"
      >
        <vs-select-item
          :value="compo.id"
          :text="compo.key"
          v-for="compo in pages"
          :key="compo.id"
        />
      </vs-select>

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
      title="Uyarı"
      height="auto"
      :active.sync="popupDeletePerm"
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
            @click="deletePerm()"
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
      users: [],
      pages: [],
      popupDeletePerm: false,
      popupAdd: false,
      requestUserPermissionModel: {
        UserId: null,
        PageId: null,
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
      if (
        this.requestUserPermissionModel.UserId == null ||
        this.requestUserPermissionModel.PageId == null
      ) {
        this.$vs.notify({
          title: "Hata",
          text: "Boş Alanları Lütfen Doldurun.",
          color: "danger",
          position: "bottom-center",
        });
        return;
      }
      await services
        .post("Tv/AddUserPerm", this.requestUserPermissionModel, this)
        .then((response) => {
          notify("Ekleme işleminiz başarılı.", "success", 1500);
        });
      this.requestUserPermissionModel.UserId = null;
      this.requestUserPermissionModel.PageId = null;
      this.listeleFull();
      this.popupAdd = false;
    },
    async deletePerm() {
      this.$vs.loading();
      await services.get(
        "Tv/DeleteUserPermission/" + this.selectedPerm.id,
        this
      );
      notify("Sayfa Başarıyla Silindi", "success", 1500);
      this.popupDeletePerm = false;
      this.$vs.loading.close();
      this.listeleFull();
    },
    closePopup() {
      this.popupDeletePage = false;
    },
    async getUsers() {
      this.users = await services.get("User/GetUsers", this);
      this.pages = await services.get("Tv/GetPages", this);
    },
    async listeleFull() {
      this.$vs.loading();
      var datas = await services.get("Tv/GetUsers", this);
      this.tempQuerys = datas;

      setTimeout(() => {
        this.$vs.loading.close();
      }, 3000);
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
    this.getUsers();
  },
};
</script>
 
 