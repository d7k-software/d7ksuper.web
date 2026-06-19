<template>
  <div class="the-navbar__user-meta flex items-center">
    <div class="profile-dropdown__text hidden sm:block">
      <span class="profile-dropdown__name">{{ activeUserInfo.fullName }}</span>
      <span
        v-if="activeUserInfo.title"
        class="profile-dropdown__title"
      >{{ activeUserInfo.title }}</span>
    </div>

    <vs-dropdown
      ref="profileDropdown"
      vs-custom-content
      vs-trigger-click
      class="cursor-pointer"
    >
      <div class="con-img ml-3">
        <img
          key="onlineImg"
          :src="activeUserInfo.profileImgUrl"
          alt="user-img"
          width="40"
          height="40"
          class="rounded-full shadow-md cursor-pointer block"
        />
      </div>

      <vs-dropdown-menu class="vx-navbar-dropdown">
        <ul style="min-width: 9rem">
          <li
            class="flex py-2 px-4 cursor-pointer hover:bg-primary hover:text-white"
            @click="profileView()"
            v-if="$platformSettings('PROFILE')"
          >
            <feather-icon icon="UserIcon" svgClasses="w-4 h-4" />
            <span class="ml-2">{{ $t('layout.profile.profile') }}</span>
          </li>

          <!-- <li class="flex py-2 px-4 cursor-pointer hover:bg-primary hover:text-white">
            <feather-icon icon="MailIcon" svgClasses="w-4 h-4" />
            <span class="ml-2">Inbox</span>
          </li>

          <li class="flex py-2 px-4 cursor-pointer hover:bg-primary hover:text-white">
            <feather-icon icon="CheckSquareIcon" svgClasses="w-4 h-4" />
            <span class="ml-2">Tasks</span>
          </li>

          <li class="flex py-2 px-4 cursor-pointer hover:bg-primary hover:text-white">
            <feather-icon icon="MessageSquareIcon" svgClasses="w-4 h-4" />
            <span class="ml-2">Chat</span>
          </li>

          <li class="flex py-2 px-4 cursor-pointer hover:bg-primary hover:text-white">
            <feather-icon icon="HeartIcon" svgClasses="w-4 h-4" />
            <span class="ml-2">Wish List</span>
          </li>-->

          <vs-divider class="m-1" />

          <li
            class="flex py-2 px-4 cursor-pointer hover:bg-primary hover:text-white"
            @click="logout"
          >
            <feather-icon icon="LogOutIcon" svgClasses="w-4 h-4" />
            <span class="ml-2">{{ $t('layout.profile.logout') }}</span>
          </li>
        </ul>
      </vs-dropdown-menu>
    </vs-dropdown>
  </div>
</template>

<script>
import { stopHub, session } from "@/utils/signalR";
import layoutMessages from "@/views/Languages/Layout.js";
export default {
  data() {
    return {
      logoutResponse: {},
    };
  },
  computed: {
    activeUserInfo() {
      return JSON.parse(localStorage.getItem("UserData"));
    },
  },
  mounted() {
    // Layout çevirilerini i18n'e merge et
    if (this.$i18n && layoutMessages) {
      Object.keys(layoutMessages).forEach((locale) => {
        this.$i18n.mergeLocaleMessage(locale, layoutMessages[locale]);
      });
    }
  },
  watch: {
    $route() {
      this.closeProfileDropdown();
    },
  },
  methods: {
    closeProfileDropdown() {
      const dropdown = this.$refs.profileDropdown;
      if (!dropdown) return;
      dropdown.vsDropdownVisible = false;
      const menu = dropdown.$children.find(function (child) {
        return child.dropdownVisible != null;
      });
      if (menu) menu.dropdownVisible = false;
    },
    async logout() {
      this.closeProfileDropdown();
      this.$vs.loading();
      var responseLogout = await this.$http.get(
        "v1/User/TokenRemoveWeb?regToken=" + localStorage.getItem("NotifiToken")
      );
      this.logoutResponse = responseLogout.data.succeeded;
      await stopHub(session).catch(() => {});
 
      localStorage.clear();
      this.$vs.loading.close();
      this.$router.push("/pages/login").catch(() => {});
      this.$store.dispatch("signalRStore/resetState");
    },
    profileView() {
      this.closeProfileDropdown();
      this.$router.push("/system/system_profile").catch(() => {});
    },
  },
};
</script>

<style scoped>
.profile-dropdown__text {
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: 0;
  max-width: 160px;
  text-align: left;
  line-height: 1;
}

.profile-dropdown__name {
  display: block;
  margin: 0;
  padding: 0;
  font-size: 0.875rem;
  font-weight: 600;
  line-height: 1.1;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.profile-dropdown__title {
  display: block;
  margin: 4px 0 0 0;
  padding: 0;
  font-size: 0.75rem;
  font-weight: 400;
  line-height: 1.1;
  color: #6e6b7b;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
</style>
