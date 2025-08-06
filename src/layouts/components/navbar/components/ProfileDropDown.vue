<template>
  <div class="the-navbar__user-meta flex items-center">
    <div class="text-right leading-tight hidden sm:block">
      <p class="font-semibold">{{ activeUserInfo.fullName }}</p>
      <small>{{ activeUserInfo.title }}</small>
    </div>

    <vs-dropdown vs-custom-content vs-trigger-click class="cursor-pointer">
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
            <span class="ml-2">Profil</span>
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
            <span class="ml-2">Çıkış Yap</span>
          </li>
        </ul>
      </vs-dropdown-menu>
    </vs-dropdown>
  </div>
</template>

<script>
import { stopHub, session } from "@/utils/signalR";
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
  methods: {
    async logout() {
      var responseLogout = await this.$http.get(
        "v1/User/TokenRemoveWeb?regToken=" + localStorage.getItem("NotifiToken")
      );
      this.logoutResponse = responseLogout.data.succeeded;
      await stopHub(session).catch(() => {});
      localStorage.removeItem("UserToken");
      localStorage.removeItem("SignalRToken");
      localStorage.removeItem("UserData");
      localStorage.removeItem("UserMenu");
      localStorage.removeItem("RoleSetting");
      localStorage.removeItem("secilenFirmaKeyi");
      localStorage.removeItem("isAgent");
      localStorage.removeItem("D7kB2bMenus");
      localStorage.removeItem("selectedPlatform");
      localStorage.removeItem("NotifiToken");
      localStorage.removeItem("miniAuth");
      localStorage.removeItem("WebOzelAnasayfa");
      localStorage.removeItem("D7kExtractMenus");
      localStorage.removeItem("deviceId");
      localStorage.clear();

      this.$router.push("/pages/login").catch(() => {});
      this.$store.dispatch("signalRStore/resetState");
    },
    profileView() {
      this.$router.push("/system/system_profile").catch(() => {});
    },
  },
};
</script>
