<template>
  <div>
    <vs-sidebar
      click-not-close
      position-right
      parent="body"
      default-index="1"
      color="primary"
      class="add-new-data-sidebar items-no-padding"
      spacer
      v-model="isSidebarActiveLocal"
    >
      <div class="mt-6 flex items-center justify-between px-6">
        <h4>İZİNLER</h4>
        <feather-icon
          icon="XIcon"
          @click.stop="isSidebarActiveLocal = false"
          class="cursor-pointer"
        ></feather-icon>
      </div>
      <vs-divider class="mb-0"></vs-divider>

      <component
        :is="scrollbarTag"
        class="scroll-area--data-list-add-new"
        :settings="settings"
        :key="$vs.rtl"
      >
        <div class="p-6">
          <div class="vx-row">
            <div class="vx-col w-full lg:w-1/3">
              <statistics-card-line
                hideChart
                class="mb-base"
                color="success"
                icon="PlusIcon"
                icon-right
                statistic="Yeni İzin Ekle"
                statisticTitle="Yeni İzin Oluşturma"
                @click="getPermissionByRole()"
              />
            </div>
            <div
              class="vx-col w-full lg:w-1/3"
              v-for="(per, index) in permission"
              :key="index"
            >
              <statistics-card-line
                hideChart
                class="mb-base"
                icon="ShieldIcon"
                icon-right
                :statistic="per.permission.caption"
                :statisticTitle="per.permission.permissionKey"
                @click="selectPage(per.id)"
              />
            </div>
          </div>
        </div>
      </component>
    </vs-sidebar>
    <vs-popup
      fullscreen
      class="holamundo"
      title="Yeni İzin Ekle"
      :active.sync="addPermission"
    >
      <div class="vx-row">
        <div
          class="vx-col w-full lg:w-1/4"
          v-for="(permission, index) in allPermissonByRole"
          :key="index"
        >
          <statistics-card-line
            hideChart
            :color="
              addedPermissonRequest.filter((x) => x == permission.id).length > 0
                ? 'success'
                : 'danger'
            "
            class="mb-base"
            icon="ShieldIcon"
            icon-right
            :statistic="permission.caption"
            :statisticTitle="permission.permissionKey"
            @click="addPermissonArray(permission.id)"
          />
        </div>
      </div>
      <div class="vx-row">
        <vs-button
          style="width: 100%; margin-top: 10px"
          color="success"
          type="border"
          @click="addPer()"
          >Ekle</vs-button
        >
      </div>
    </vs-popup>
  </div>
</template>

<script>
import VuePerfectScrollbar from "vue-perfect-scrollbar";
import services from "../../../adminServices";
import StatisticsCardLine from "@/components/statistics-cards/StatisticsCardLine.vue";
export default {
  props: {
    isSidebarActive: {
      type: Boolean,
      required: true,
    },
    data: {
      type: Object,
      default: () => {},
    },
    roleId: {
      type: Number,
      default: 0,
      required: true,
    },
  },
  components: {
    VuePerfectScrollbar,
    StatisticsCardLine,
  },
  data() {
    return {
      permission: [],
      allPermisson: [],
      allPermissonByRole: [],
      settings: {
        // perfectscrollbar settings
        maxScrollbarLength: 60,
        wheelSpeed: 0.6,
      },
      selectedPage: 0,
      pageDraw: false,
      addPermission: false,
      addedPermissonRequest: [],
    };
  },
  mounted() {
    this.getPermission();
    //this.getPermissionByRole();
  },
  watch: {
    isSidebarActive(val) {
      if (!val) return;
      this.initValues();
      // Object.entries(this.data).length === 0 ? this.initValues() : { this.dataId, this.dataName, this.dataCategory, this.dataOrder_status, this.dataPrice } = JSON.parse(JSON.stringify(this.data))
    },
  },
  computed: {
    isSidebarActiveLocal: {
      get() {
        return this.isSidebarActive;
      },
      set(val) {
        if (!val) {
          this.$emit("closeSidebar");
        }
      },
    },
    scrollbarTag() {
      return this.$store.getters.scrollbarTag;
    },
  },
  methods: {
    async initValues() {
      if (this.roleId == 0) {
        console.log("ModuleId Not Found");
        return;
      }
      this.permission = await services.get(
        "RolePermission/GetPermissionWithRole/" + this.roleId,
        this
      );
    },
    tooglePage(val = false) {
      this.pageDraw = val;
    },
    selectPage(val) {
      this.selectedPage = val;
      this.pageDraw = true;
    },
    async addPer() {
      this.addedPermissonRequest.forEach(async (element) => {
        var request = {
          roleId: this.roleId,
          permissionId: element,
        };
        await services.post("RolePermission/AddRolePermission", request, this);
      });
      this.addPermission = false;
      this.initValues();
    },
    async getPermission() {
      this.allPermisson = await services.get("Permission/GetPermissions", this);
    },
     async getPermissionByRole() {
         this.addPermission = true
      this.allPermissonByRole = await services.get(`Permission/GetPermissionsByUserNotExist?roleId=${this.roleId}`, this);
    },
    addPermissonArray(val) {
      var index = this.addedPermissonRequest.indexOf(val);
      console.log("index");
      if (index >= 0) {
        this.$delete(this.addedPermissonRequest, index);
        console.log("Deleted", val);
      } else {
        this.addedPermissonRequest.push(val);
        console.log("Added", val);
      }
    },
  },
};
</script>

<style lang="scss" scoped>
.add-new-data-sidebar {
  ::v-deep .vs-sidebar--background {
    z-index: 52010;
  }
//52010
  ::v-deep .vs-sidebar {
    z-index: 52010;
    width: 75%;
    max-width: 90vw;

    .img-upload {
      margin-top: 2rem;

      .con-img-upload {
        padding: 0;
      }

      .con-input-upload {
        width: 100%;
        margin: 0;
      }
    }
  }
}

.scroll-area--data-list-add-new {
  // height: calc(var(--vh, 1vh) * 100 - 4.3rem);
  height: calc(var(--vh, 1vh) * 100 - 16px - 45px - 82px);

  &:not(.ps) {
    overflow-y: auto;
  }
}
</style>
