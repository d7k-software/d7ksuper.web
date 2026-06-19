<template>
  <vs-popup
    class="login-company-select-popup"
    :title="title"
    :active.sync="activeSync"
  >
    <p class="login-company-select-popup__subtitle">{{ subtitle }}</p>

    <div
      v-if="companies.length > 4"
      class="login-company-select-popup__search"
    >
      <vs-input
        v-model="searchQuery"
        class="w-full"
        icon-no-border
        icon="icon-search"
        icon-pack="feather"
        :placeholder="searchPlaceholder"
      />
    </div>

    <div class="login-company-select-popup__list">
      <button
        v-for="item in filteredCompanies"
        :key="item.id"
        type="button"
        class="login-company-card"
        @click="onSelect(item)"
      >
        <span class="login-company-card__avatar" aria-hidden="true">
          {{ avatarLetter(item) }}
        </span>
        <span class="login-company-card__body">
          <span class="login-company-card__name">{{ item.caption }}</span>
          <span v-if="item.companyKey" class="login-company-card__key">
            {{ item.companyKey }}
          </span>
        </span>
        <feather-icon
          icon="ChevronRightIcon"
          class="login-company-card__arrow"
          svg-classes="w-5 h-5"
        />
      </button>

      <p
        v-if="filteredCompanies.length === 0"
        class="login-company-select-popup__empty"
      >
        {{ emptyText }}
      </p>
    </div>
  </vs-popup>
</template>

<script>
export default {
  name: "LoginCompanySelectPopup",
  props: {
    active: {
      type: Boolean,
      default: false,
    },
    companies: {
      type: Array,
      default: () => [],
    },
    title: {
      type: String,
      default: "Firma Seçimi",
    },
    subtitle: {
      type: String,
      default: "Devam etmek için çalışacağınız firmayı seçin.",
    },
    searchPlaceholder: {
      type: String,
      default: "Firma ara...",
    },
    emptyText: {
      type: String,
      default: "Eşleşen firma bulunamadı.",
    },
  },
  data() {
    return {
      searchQuery: "",
    };
  },
  computed: {
    activeSync: {
      get() {
        return this.active;
      },
      set(val) {
        this.$emit("update:active", val);
      },
    },
    filteredCompanies() {
      const q = this.searchQuery.trim().toLowerCase();
      if (!q) return this.companies;

      return this.companies.filter((item) => {
        const caption = (item.caption || "").toLowerCase();
        const key = (item.companyKey || "").toLowerCase();
        return caption.includes(q) || key.includes(q);
      });
    },
  },
  watch: {
    active(val) {
      if (!val) this.searchQuery = "";
    },
  },
  methods: {
    avatarLetter(item) {
      const text = (item.caption || item.companyKey || "?").trim();
      return text.charAt(0).toUpperCase();
    },
    onSelect(item) {
      this.$emit("select", item);
    },
  },
};
</script>

<style lang="scss">
.login-company-select-popup {
  .vs-popup {
    width: 520px;
    max-width: calc(100vw - 2rem);
  }

  .vs-popup--content {
    overflow: visible;
  }

  .vs-popup--header {
    padding-bottom: 0.25rem;
  }
}

.login-company-select-popup__subtitle {
  margin: 0 0 1rem;
  font-size: 0.9rem;
  line-height: 1.45;
  color: #626262;
}

.login-company-select-popup__search {
  margin-bottom: 1rem;
}

.login-company-select-popup__list {
  display: flex;
  flex-direction: column;
  gap: 0.65rem;
  max-height: min(420px, 60vh);
  overflow-y: auto;
  padding-right: 2px;
}

.login-company-card {
  display: flex;
  align-items: center;
  width: 100%;
  padding: 0.85rem 1rem;
  border: 1px solid #e8e8e8;
  border-radius: 10px;
  background: #fff;
  text-align: left;
  cursor: pointer;
  transition: border-color 0.2s ease, box-shadow 0.2s ease, transform 0.15s ease;

  &:hover,
  &:focus {
    outline: none;
    border-color: rgba(var(--vs-primary), 0.55);
    box-shadow: 0 4px 18px rgba(0, 0, 0, 0.07);
    transform: translateY(-1px);
  }

  &:active {
    transform: translateY(0);
  }
}

.login-company-card__avatar {
  flex-shrink: 0;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 42px;
  height: 42px;
  margin-right: 0.85rem;
  border-radius: 10px;
  background: rgba(var(--vs-primary), 0.1);
  color: rgba(var(--vs-primary), 1);
  font-size: 1rem;
  font-weight: 700;
}

.login-company-card__body {
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 0.15rem;
}

.login-company-card__name {
  font-size: 0.95rem;
  font-weight: 600;
  color: #2c2c2c;
  line-height: 1.3;
  word-break: break-word;
}

.login-company-card__key {
  font-size: 0.78rem;
  color: #888;
  letter-spacing: 0.02em;
  text-transform: uppercase;
  word-break: break-word;
}

.login-company-card__arrow {
  flex-shrink: 0;
  margin-left: 0.75rem;
  color: #b0b0b0;
  transition: color 0.2s ease, transform 0.2s ease;
}

.login-company-card:hover .login-company-card__arrow,
.login-company-card:focus .login-company-card__arrow {
  color: rgba(var(--vs-primary), 1);
  transform: translateX(2px);
}

.login-company-select-popup__empty {
  margin: 1.5rem 0 0.5rem;
  text-align: center;
  font-size: 0.9rem;
  color: #888;
}

.theme-dark .login-company-select-popup__subtitle,
.theme-semi-dark .login-company-select-popup__subtitle {
  color: #b8b8b8;
}

.theme-dark .login-company-card,
.theme-semi-dark .login-company-card {
  background: #2f3349;
  border-color: #414561;
}

.theme-dark .login-company-card__name,
.theme-semi-dark .login-company-card__name {
  color: #e0e0e0;
}

.theme-dark .login-company-card__key,
.theme-semi-dark .login-company-card__key {
  color: #9aa0b8;
}
</style>
