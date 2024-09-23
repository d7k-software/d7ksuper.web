<template>
  <div class="relative" :style="`z-index: 8 !important;`">
    <div class="vx-navbar-wrapper nav-menu-wrapper">
      <vs-navbar
        class="vx-navbar navbar-custom navbar-skelton"
        :color="navbarColor"
      >
        <div ref="box" class="w-full">
          <ul class="menu-items flex flex-wrap w-full items-center">
            <li>
              <div class="menu-link">
                <h-nav-menu-item
                  class="relative py-4 cursor-pointer"
                  :to="{ name: 'home' }"
                  :icon="'HomeIcon'"
                >
                  <span class="truncate">ANASAYFA</span>
                  <!-- <vs-chip v-if="item.tag">{{ item.tag }}</vs-chip> -->
                </h-nav-menu-item>
              </div>
            </li>
            <li
              class="menu-item"
              v-for="(item, index) in navMenuItems"
              :key="index"
              :class="{ 'mr-2': !(navMenuItems.length === index + 1) }"
            >
              <template v-if="item.header">
                <h-nav-menu-header
                  :header="item"
                  class="menu-header relative"
                />
              </template>

              <template v-else-if="item.submenu">
                <h-nav-menu-group
                  class="menu-group relative py-4"
                  bottom
                  :key="`group-${index}`"
                  :group="item"
                  :groupIndex="index"
                  :open="checkGrpChildrenActive(item)"
                />
              </template>

              <div v-else-if="item.url" class="menu-link">
                <h-nav-menu-item
                  class="relative py-4 cursor-pointer"
                  :to="item.slug !== 'external' ? item.url : null"
                  :href="item.slug === 'external' ? item.url : null"
                  :icon="item.icon"
                  :target="item.target"
                  :isDisabled="item.isDisabled"
                  :slug="item.slug"
                >
                  <span class="truncate">{{ item.name }}</span>
                  <vs-chip :color="item.tagColor" v-if="item.tag">{{
                    item.tag
                  }}</vs-chip>
                </h-nav-menu-item>
              </div>
            </li>
            <li v-for="(item, index) in getB2bMenus" :key="index + 'b2bMenus'">
              <div class="menu-link">
                <h-nav-menu-item
                  class="relative py-4 cursor-pointer"
                  :to="item.slug !== 'external' ? '/Modules/' + item.key : null"
                  :href="
                    item.slug !== 'external' ? '/Modules/' + item.key : null
                  "
                  :icon="item.icon || 'HomeIcon'"
                  :target="item.target"
                  :isDisabled="item.isDisabled"
                  :slug="item.slug"
                >
                  <span class="truncate">{{ item.name.toUpperCase() }}</span>
                  <!-- <vs-chip v-if="item.tag">{{ item.tag }}</vs-chip> -->
                </h-nav-menu-item>
              </div>
            </li>
          </ul>
        </div>
      </vs-navbar>
    </div>
  </div>
</template>

<script>
import HNavMenuGroup from "./HorizontalNavMenuGroup.vue";
import HNavMenuHeader from "./HorizontalNavMenuHeader.vue";
import HNavMenuItem from "./HorizontalNavMenuItem.vue";
import { mapGetters } from "vuex";

export default {
  data() {
    return {
      data: "",
    };
  },
  props: {
    // navbarColor  : { type: String, default: "#fff", },
    navMenuItems: { type: Array, required: true },
  },
  components: {
    HNavMenuGroup,
    HNavMenuHeader,
    HNavMenuItem,
  },
  computed: {
    navbarColor() {
      return this.$store.state.theme === "dark" ? "#10163a" : "#fff";
    },
    ...mapGetters("b2bMenuStore", ["getB2bMenus"]),
  },

  methods: {
    getAktifboy(data) {
      if (data >= 100) {
        return "110px";
      } else {
        return "45px";
      }
    },
    checkGrpChildrenActive(group) {
      const path = this.$route.fullPath;
      let active = false;
      const routeParent = this.$route.meta
        ? this.$route.meta.parent
        : undefined;

      if (group.submenu) {
        group.submenu.forEach((item) => {
          if (active) return true;
          if ((path === item.url || routeParent === item.slug) && item.url) {
            active = true;
          } else if (item.submenu) {
            this.checkGrpChildrenActive(item);
          }
        });
      }

      return active;
    },
  },
};
</script>

<style lang="scss">
@import "@/assets/scss/vuexy/components/horizontalNavMenu.scss";
</style>
