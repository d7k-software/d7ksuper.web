<template>
  <div
    class="vs-con-loading__container h-screen"
    id="home_loading"
    v-if="getIsLoad"
    style="background-color: white"
  ></div>

  <div v-else>
    <div v-if="getMainPage == null">
      <component :is="mainComponent"></component>
    </div>

    <div v-else>
      <div v-if="getMainPage === 'ANASAYFA'">
        <div class="vx-row">
          <div class="vx-col lg:w-1/3"></div>
          <div class="vx-col lg:w-1/3 mb-4">
            <div class="menu-search-box">
              <vs-input
                v-model="menuSearchText"
                class="w-full"
                icon-pack="feather"
                icon="icon-search"
                placeholder="Menüde Ara..."
              />
              <button
                v-if="menuSearchText"
                class="menu-search-clear"
                type="button"
                @click="clearSearch"
              >
                ×
              </button>
            </div>
          </div>
          <div class="vx-col lg:w-1/3"></div>
        </div>
        <div class="vx-row" style="max-height: 67vh; overflow-y: auto">
          <div class="vx-col w-full">
            <div v-if="filteredNavMenuItems.length === 0">
              Aramaya uygun menü bulunamadı
            </div>

            <div class="menu-groups-masonry">
              <div
                v-for="(group, groupIndex) in filteredNavMenuItems"
                :key="groupIndex"
                class="menu-group-masonry-item"
              >
                <vs-card class="w-full menu-group-card">
                  <div class="menu-group-title">
                    <feather-icon
                      :icon="group.icon || 'GridIcon'"
                      svgClasses="w-5 h-5"
                      class="menu-group-icon"
                    />
                    <span>{{ group.header }}</span>
                  </div>

                  <div class="menu-grid">
                    <div
                      v-for="(item, itemIndex) in group.items"
                      :key="itemIndex"
                      class="menu-card"
                      @click="goPage(item.url)"
                    >
                      <div class="menu-icon">
                        <feather-icon
                          :icon="item.icon || 'GridIcon'"
                          svgClasses="w-6 h-6"
                        />
                      </div>

                      <div class="menu-title">
                        {{ item.name }}
                      </div>
                    </div>
                  </div>
                </vs-card>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div v-else>
        <component :is="mainComponent"></component>
      </div>
    </div>
  </div>
</template>

<script>
import { Tweet, Moment, Timeline } from "vue-tweet-embed";
import VxTimeline from "@/components/VxTimeline";
var emitter = require("tiny-emitter/instance");
import b2bUcantay from "@/views/cusomview/tekliftopla";
import etisan from "@/views/cusomview/teklifToplamaMaliyetlendirme";
import { mapGetters } from "vuex";
import defaultMain from "@/views/pages/anasayfa.vue";
import StatisticsCardLine from "@/components/statistics-cards/StatisticsCardLine.vue";

export default {
  data() {
    return {
      navMenuItems: [],
      menuSearchText: "",
    };
  },

  methods: {
    goPage(url) {
      this.$router.push(url).catch(() => {});
    },
    clearSearch() {
      this.menuSearchText = "";
    },
  },

  components: {
    Tweet,
    Moment,
    Timeline,
    VxTimeline,
    StatisticsCardLine,
    b2bUcantay,
    etisan,
    defaultMain,
  },

  async created() {
    var menu = JSON.parse(localStorage.getItem("UserMenu"));
    var returnedMenu = [];

    if (menu != null) {
      menu.forEach((x) => {
        var menu_added = {
          header: x.caption,
          icon: x.icon,
          items: [],
        };

        if (x.pages && x.pages.length > 0) {
          x.pages.forEach((sub) => {
            var sub_menu_items = {
              url: "/Modules/" + sub.key,
              name: sub.caption,
              slug: sub.key,
              icon: sub.icon,
            };

            menu_added.items.push(sub_menu_items);
          });
        }

        returnedMenu.push(menu_added);
      });
    }

    this.navMenuItems = returnedMenu;
  },

  computed: {
    mainComponent() {
      if (this.getMainPage === "tekliftopla") {
        return "b2bUcantay";
      } else if (this.getMainPage == "teklifToplamaMaliyetlendirme") {
        return "etisan";
      } else if (this.getMainPage == "Giris") {
        return "defaultMain";
      }
      return null;
    },

    filteredNavMenuItems() {
      const search = (this.menuSearchText || "").toLowerCase().trim();

      if (!search) return this.navMenuItems;

      return this.navMenuItems
        .map((group) => {
          const filteredItems = group.items.filter((item) =>
            (item.name || "").toLowerCase().includes(search)
          );

          return {
            ...group,
            items: filteredItems,
          };
        })
        .filter((group) => group.items.length > 0);
    },

    ...mapGetters("platformSettingsStore", ["getMainPage", "getIsLoad"]),
  },
};
</script>

<style scoped>
.menu-search-box {
  width: 100%;
  position: relative;
}

.menu-search-clear {
  position: absolute;
  right: 12px;
  top: 50%;
  transform: translateY(-50%);
  border: none;
  background: transparent;
  font-size: 22px;
  line-height: 1;
  cursor: pointer;
  color: #999;
  padding: 0;
  z-index: 5;
}

.menu-search-clear:hover {
  color: #333;
}

.menu-group-title {
  font-size: 20px;
  font-weight: 700;
  color: #333;
  margin-bottom: 12px;
  display: flex;
  align-items: center;
  gap: 8px;
}

.menu-group-icon {
  color: black;
}

.menu-group-card {
  height: auto !important;
}

.menu-groups-masonry {
  width: 100%;
  column-count: 3;
  column-gap: 16px;
}

@media (max-width: 1199px) {
  .menu-groups-masonry {
    column-count: 2;
  }
}

@media (max-width: 767px) {
  .menu-groups-masonry {
    column-count: 1;
  }
}

.menu-group-masonry-item {
  break-inside: avoid;
  -webkit-column-break-inside: avoid;
  margin-bottom: 16px;
}

/* MENU GRID */

.menu-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(160px, 1fr));
  gap: 16px;
}

/* MENU CARD */

.menu-card {
  width: 100%;
  min-height: 90px;
  height: auto;
  background: #f4f7ff;
  border-radius: 8px;
  border: 1px solid #e2e8ff;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: all 0.2s ease;
  padding: 12px;
  box-sizing: border-box;
}

.menu-card:hover {
  background: #e8edff;
  border-color: #c9d4ff;
  transform: translateY(-2px);
  box-shadow: 0 4px 10px rgba(0, 0, 0, 0.08);
}

.menu-icon {
  margin-bottom: 4px;
  color: #5b6cff;
}

.menu-title {
  font-size: 11px;
  font-weight: 600;
  text-align: center;
  line-height: 1.2;
  color: #3b3f5c;
  padding: 0 4px;
  word-break: break-word;
}
</style>
