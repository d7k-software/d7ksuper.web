<template>
  <div class="calisma-sayfasi">
    <header class="page-header">
      <h2>vue2-org-tree Demo</h2>
      <p>
        Organizasyon şemasını incelemek için düğümlere tıklayın, görünümü
        butonlarla değiştirin.
      </p>
    </header>

    <div class="toolbar">
      <button type="button" @click="toggleOrientation">
        {{ isHorizontal ? "Dikey görünüme geç" : "Yatay görünüme geç" }}
      </button>
      <button type="button" @click="toggleCollapse">
        {{
          isCollapsable ? "Kapatmayı devre dışı bırak" : "Kapatmayı etkinleştir"
        }}
      </button>
      <button type="button" @click="expandAll">Tüm düğümleri aç</button>
      <button type="button" @click="collapseAll">
        Sadece ana düğümü açık bırak
      </button>
      <div class="zoom-control">
        <span>Yakınlaştır</span>
        <button
          type="button"
          @click="stepZoom(-0.1)"
          :disabled="zoomLevel <= minZoom"
        >
          -
        </button>
        <input
          type="range"
          :min="minZoom"
          :max="maxZoom"
          :step="0.05"
          v-model.number="zoomLevel"
        />
        <button
          type="button"
          @click="stepZoom(0.1)"
          :disabled="zoomLevel >= maxZoom"
        >
          +
        </button>
        <span>{{ Math.round(zoomLevel * 100) }}%</span>
      </div>
    </div>

    <section class="detail-panel" v-if="selectedNode">
      <h3>{{ selectedNode.label }}</h3>
      <p class="detail-panel__role">{{ selectedNode.role }}</p>
      <ul class="detail-panel__meta">
        <li v-if="selectedNode.team">
          Takım: <span>{{ selectedNode.team }}</span>
        </li>
        <li v-if="selectedNode.mail">
          E-posta: <span>{{ selectedNode.mail }}</span>
        </li>
        <li v-if="selectedNode.location">
          Lokasyon: <span>{{ selectedNode.location }}</span>
        </li>
      </ul>
      <p class="detail-panel__description" v-if="selectedNode.description">
        {{ selectedNode.description }}
      </p>
      <button type="button" class="detail-panel__add-btn" @click="openAddModal">
        <span class="detail-panel__add-icon">+</span>
        <span>Altına kişi ekle</span>
      </button>
    </section>

    <div class="tree-wrapper" :style="treeWrapperStyle">
      <vue2-org-tree
        class="tree-demo"
        :data="orgChart"
        :props="treeProps"
        :horizontal="isHorizontal"
        :collapsable="isCollapsable"
        :label-width="250"
        :render-content="renderContent"
        :label-class-name="nodeClassName"
        @on-node-click="handleNodeClick"
        @on-expand="handleExpand"
      />
    </div>

    <transition name="modal-fade">
      <div
        v-if="showAddModal"
        class="modal-backdrop"
        ref="modalBackdrop"
        @click.self="closeAddModal"
        tabindex="-1"
        @keydown.esc="closeAddModal"
      >
        <div class="modal-card" role="dialog" aria-modal="true">
          <header class="modal-card__header">
            <h3>{{ selectedNode ? selectedNode.label : "" }} için yeni kişi</h3>
            <button
              type="button"
              class="modal-card__close"
              @click="closeAddModal"
            >
              ×
            </button>
          </header>
          <form class="modal-card__body" @submit.prevent="submitAddForm">
            <label class="modal-field">
              <span>Ad Soyad *</span>
              <input
                type="text"
                v-model.trim="newPerson.name"
                required
                placeholder="Örn: Elif Kaya"
                ref="nameInput"
              />
            </label>
            <label class="modal-field">
              <span>Görev / Ünvan</span>
              <input
                type="text"
                v-model.trim="newPerson.role"
                placeholder="Örn: Ürün Yöneticisi"
              />
            </label>
            <label class="modal-field">
              <span>E-posta</span>
              <input
                type="email"
                v-model.trim="newPerson.mail"
                placeholder="eposta@ornek.com"
              />
            </label>
            <label class="modal-field">
              <span>Lokasyon</span>
              <input
                type="text"
                v-model.trim="newPerson.location"
                placeholder="İstanbul"
              />
            </label>
            <footer class="modal-card__footer">
              <button
                type="button"
                class="modal-btn modal-btn--ghost"
                @click="closeAddModal"
              >
                Vazgeç
              </button>
              <button type="submit" class="modal-btn modal-btn--primary">
                Kaydet
              </button>
            </footer>
          </form>
        </div>
      </div>
    </transition>
  </div>
</template>

<script>
import "vue2-org-tree/dist/style.css";

export default {
  name: "CalismaSayfasi",
  data() {
    const orgChart = {
      id: "ceo",
      label: "Aylin Gür",
      role: "Genel Müdür",
      team: "Yönetim",
      mail: "aylin.gur@d7k.com",
      location: "İstanbul",
      description:
        "Şirketin genel stratejisinden ve tüm ekiplerin koordinasyonundan sorumludur.",
      department: "leadership",
      color: "#6366f1",
      expand: true,
      children: [
        {
          id: "operations",
          label: "Mert Kılıç",
          role: "Operasyon Direktörü",
          team: "Operasyon",
          mail: "mert.kilic@d7k.com",
          location: "İzmit",
          description:
            "Üretim, lojistik ve tesis yönetimi operasyonlarını yönetir.",
          department: "operations",
          color: "#0ea5e9",
          expand: true,
          children: [
            {
              id: "logistics",
              label: "Selin Duman",
              role: "Lojistik Müdürü",
              team: "Lojistik",
              mail: "selin.duman@d7k.com",
              location: "İzmir",
              department: "operations",
              color: "#38bdf8",
              expand: false,
            },
            {
              id: "production",
              label: "Emre Sağlam",
              role: "Üretim Planlama Müdürü",
              team: "Üretim",
              mail: "emre.saglam@d7k.com",
              location: "Bursa",
              department: "operations",
              color: "#22d3ee",
              expand: false,
            },
          ],
        },
        {
          id: "sales",
          label: "Ayşe Demir",
          role: "Satış ve Pazarlama Direktörü",
          team: "Satış",
          mail: "ayse.demir@d7k.com",
          location: "Ankara",
          description:
            "Satış hedefleri, müşteri ilişkileri ve marka iletişiminden sorumludur.",
          department: "sales",
          color: "#f97316",
          expand: true,
          children: [
            {
              id: "domestic-sales",
              label: "Okan Yıldız",
              role: "Yurtiçi Satış Müdürü",
              team: "Satış",
              mail: "okan.yildiz@d7k.com",
              department: "sales",
              color: "#fb923c",
              expand: false,
            },
            {
              id: "marketing",
              label: "Eylül Çetin",
              role: "Pazarlama Müdürü",
              team: "Pazarlama",
              mail: "eylul.cetin@d7k.com",
              department: "marketing",
              color: "#fbbf24",
              expand: false,
            },
          ],
        },
        {
          id: "technology",
          label: "Kerem Yaman",
          role: "Bilgi Teknolojileri Direktörü",
          team: "BT",
          mail: "kerem.yaman@d7k.com",
          location: "İstanbul",
          description:
            "Dijital dönüşüm projeleri, uygulama geliştirme ve altyapı güvenliğini yönetir.",
          department: "technology",
          color: "#10b981",
          expand: true,
          children: [
            {
              id: "software",
              label: "Canan Usta",
              role: "Yazılım Geliştirme Müdürü",
              team: "Yazılım",
              mail: "canan.usta@d7k.com",
              department: "technology",
              color: "#34d399",
              expand: false,
            },
            {
              id: "infrastructure",
              label: "Burak Polat",
              role: "Altyapı Müdürü",
              team: "Altyapı",
              mail: "burak.polat@d7k.com",
              department: "technology",
              color: "#2dd4bf",
              expand: false,
            },
          ],
        },
      ],
    };

    return {
      orgChart,
      treeProps: {
        label: "label",
        expand: "expand",
        children: "children",
      },
      isHorizontal: false,
      isCollapsable: true,
      selectedNodeId: orgChart.id,
      selectedNode: orgChart,
      showAddModal: false,
      newPerson: {
        name: "",
        role: "",
        mail: "",
        location: "",
      },
      zoomLevel: 1,
      minZoom: 0.6,
      maxZoom: 2,
    };
  },
  computed: {
    treeWrapperStyle() {
      return {
        transform: `scale(${this.zoomLevel})`,
        transformOrigin: this.isHorizontal ? "left top" : "center top",
      };
    },
  },
  methods: {
    renderContent(h, data) {
      const initials = this.getInitials(data.label);
      const color = data.color || "#6366f1";
      return h("div", { class: "node-content" }, [
        h(
          "div",
          { class: "node-avatar", style: { backgroundColor: color } },
          initials
        ),
        h("div", { class: "node-meta" }, [
          h("div", { class: "node-label" }, data.label),
          data.role ? h("div", { class: "node-role" }, data.role) : null,
        ]),
      ]);
    },
    nodeClassName(data) {
      return [
        "tree-node",
        data.department ? `tree-node--${data.department}` : "",
        data.id === this.selectedNodeId ? "tree-node--selected" : "",
      ]
        .filter(Boolean)
        .join(" ");
    },
    handleNodeClick(event, data) {
      this.selectedNodeId = data.id;
      this.selectedNode = data;
    },
    handleExpand(event, node) {
      if (event && typeof event.stopPropagation === "function") {
        event.stopPropagation();
      }
      const expandKey = this.treeProps.expand;
      const current = Boolean(node[expandKey]);
      if (typeof this.$set === "function") {
        this.$set(node, expandKey, !current);
      } else {
        node[expandKey] = !current;
      }
    },
    toggleOrientation() {
      this.isHorizontal = !this.isHorizontal;
    },
    toggleCollapse() {
      this.isCollapsable = !this.isCollapsable;
    },
    expandAll() {
      this.forEachNode(this.orgChart, (node) => {
        node.expand = true;
      });
    },
    collapseAll() {
      this.forEachNode(this.orgChart, (node) => {
        node.expand = node.id === this.orgChart.id;
      });
    },
    forEachNode(node, callback) {
      if (!node) return;
      callback(node);
      (node.children || []).forEach((child) =>
        this.forEachNode(child, callback)
      );
    },
    getInitials(label) {
      if (!label) return "?";
      const parts = label.trim().split(/\s+/);
      const first = parts[0] ? parts[0][0] : "";
      const last = parts.length > 1 ? parts[parts.length - 1][0] : "";
      return (first + last).toUpperCase();
    },
    openAddModal() {
      if (!this.selectedNode) {
        return;
      }

      this.resetNewPerson();
      this.showAddModal = true;
      this.$nextTick(() => {
        if (
          this.$refs.modalBackdrop &&
          typeof this.$refs.modalBackdrop.focus === "function"
        ) {
          this.$refs.modalBackdrop.focus();
        }
        if (this.$refs.nameInput) {
          this.$refs.nameInput.focus();
        }
      });
    },
    closeAddModal() {
      this.showAddModal = false;
    },
    submitAddForm() {
      if (!this.selectedNode || !this.newPerson.name) {
        return;
      }

      const now = Date.now();
      const newNode = {
        id: `node-${now}`,
        label: this.newPerson.name,
        role: this.newPerson.role,
        team: this.selectedNode.team || "",
        mail: this.newPerson.mail,
        location: this.newPerson.location,
        department: this.selectedNode.department || "",
        color: this.selectedNode.color || "#2563eb",
        expand: false,
        children: [],
      };

      if (!Array.isArray(this.selectedNode.children)) {
        this.$set(this.selectedNode, "children", []);
      }

      this.selectedNode.children.push(newNode);
      this.selectedNode.expand = true;
      this.selectedNodeId = newNode.id;
      this.selectedNode = newNode;
      this.closeAddModal();
    },
    resetNewPerson() {
      this.newPerson = {
        name: "",
        role: "",
        mail: "",
        location: "",
      };
    },
    stepZoom(delta) {
      const next = parseFloat((this.zoomLevel + delta).toFixed(2));
      this.zoomLevel = Math.min(this.maxZoom, Math.max(this.minZoom, next));
    },
  },
};
</script>

<style scoped>
.calisma-sayfasi {
  padding: 24px;
  background-color: #f8fafc;
  min-height: 100%;
}

.page-header {
  margin-bottom: 16px;
}

.page-header h2 {
  margin: 0;
  font-size: 20px;
  color: #0f172a;
}

.page-header p {
  margin: 6px 0 0;
  color: #64748b;
}

.toolbar {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  margin-bottom: 16px;
}

.toolbar button {
  background-color: #2563eb;
  color: #fff;
  border: none;
  border-radius: 8px;
  padding: 8px 14px;
  font-size: 13px;
  cursor: pointer;
  transition: background-color 0.2s ease;
}

.toolbar button:hover {
  background-color: #1d4ed8;
}

.zoom-control {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  background-color: rgba(15, 23, 42, 0.05);
  border-radius: 10px;
  padding: 6px 10px;
}

.zoom-control span {
  font-size: 12px;
  color: #475569;
}

.zoom-control input[type="range"] {
  width: 120px;
  cursor: pointer;
}

.zoom-control button {
  background-color: #1e293b;
  padding: 4px 10px;
  border-radius: 6px;
  font-size: 14px;
}

.zoom-control button:disabled {
  opacity: 0.4;
  cursor: not-allowed;
}

.tree-wrapper {
  border-radius: 16px;
  overflow: auto;
  background-color: #fff;
  border: 1px solid #e2e8f0;
  padding: 16px;
  transition: transform 0.2s ease;
  min-height: 35vh;
  max-height: 100vh;
}

.tree-demo {
  background-color: #fff;
  border: 1px solid #e2e8f0;
  border-radius: 16px;
  padding: 16px;
}

.tree-node {
  background-color: #f8fafc;
  border-radius: 12px;
  padding: 10px 14px;
  box-shadow: inset 0 0 0 1px rgba(148, 163, 184, 0.4);
  transition: transform 0.2s ease, box-shadow 0.2s ease;
}

.tree-node:hover {
  transform: translateY(-2px);
  box-shadow: inset 0 0 0 1px rgba(37, 99, 235, 0.45);
}

.tree-node--selected .node-content {
  box-shadow: 0 0 0 2px rgba(37, 99, 235, 0.35);
  border-radius: 10px;
  background-color: rgba(37, 99, 235, 0.08);
}

.node-content {
  display: flex;
  align-items: center;
  gap: 12px;
}

.node-avatar {
  width: 42px;
  height: 42px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 600;
  color: #fff;
  letter-spacing: 0.5px;
}

.node-meta {
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.node-label {
  font-weight: 600;
  color: #0f172a;
}

.node-role {
  font-size: 12px;
  color: #64748b;
}

.tree-node--operations {
  box-shadow: inset 0 0 0 1px rgba(14, 165, 233, 0.35);
}

.tree-node--sales {
  box-shadow: inset 0 0 0 1px rgba(249, 115, 22, 0.35);
}

.tree-node--marketing {
  box-shadow: inset 0 0 0 1px rgba(251, 191, 36, 0.4);
}

.tree-node--technology {
  box-shadow: inset 0 0 0 1px rgba(16, 185, 129, 0.4);
}

.tree-node--leadership {
  box-shadow: inset 0 0 0 1px rgba(99, 102, 241, 0.4);
}

.detail-panel {
  margin-top: 24px;
  background: #fff;
  border: 1px solid #e2e8f0;
  border-radius: 16px;
  padding: 20px;
  max-width: 360px;
}

.detail-panel h3 {
  margin: 0 0 8px;
  color: #111827;
}

.detail-panel__role {
  font-size: 14px;
  color: #2563eb;
  margin-bottom: 12px;
}

.detail-panel__meta {
  list-style: none;
  padding: 0;
  margin: 0 0 12px;
  display: grid;
  gap: 6px;
  font-size: 13px;
  color: #475569;
}

.detail-panel__meta li span {
  font-weight: 600;
  color: #0f172a;
}

.detail-panel__description {
  font-size: 13px;
  color: #475569;
  line-height: 1.45;
}

.detail-panel__add-btn {
  margin-top: 18px;
  display: inline-flex;
  align-items: center;
  gap: 10px;
  background-color: #0ea5e9;
  color: #fff;
  border: none;
  border-radius: 12px;
  padding: 10px 16px;
  font-size: 13px;
  font-weight: 600;
  cursor: pointer;
  transition: background-color 0.2s ease, transform 0.2s ease;
}

.detail-panel__add-btn:hover {
  background-color: #0284c7;
  transform: translateY(-1px);
}

.detail-panel__add-icon {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 22px;
  height: 22px;
  border-radius: 50%;
  background-color: rgba(255, 255, 255, 0.2);
  font-size: 18px;
  line-height: 1;
}

.modal-fade-enter-active,
.modal-fade-leave-active {
  transition: opacity 0.2s ease;
}

.modal-fade-enter,
.modal-fade-leave-to {
  opacity: 0;
}

.modal-backdrop {
  position: fixed;
  inset: 0;
  background: rgba(15, 23, 42, 0.55);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
  padding: 20px;
}

.modal-card {
  width: 100%;
  max-width: 420px;
  background: #fff;
  border-radius: 16px;
  box-shadow: 0 20px 45px rgba(15, 23, 42, 0.25);
  display: flex;
  flex-direction: column;
  overflow: hidden;
}

.modal-card__header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 16px 20px;
  border-bottom: 1px solid #e2e8f0;
}

.modal-card__header h3 {
  margin: 0;
  font-size: 16px;
  color: #0f172a;
}

.modal-card__close {
  background: none;
  border: none;
  font-size: 22px;
  line-height: 1;
  cursor: pointer;
  color: #94a3b8;
  transition: color 0.2s ease;
}

.modal-card__close:hover {
  color: #334155;
}

.modal-card__body {
  display: flex;
  flex-direction: column;
  gap: 14px;
  padding: 18px 20px 20px;
}

.modal-field {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.modal-field span {
  font-size: 12px;
  color: #475569;
  text-transform: uppercase;
  letter-spacing: 0.5px;
}

.modal-field input {
  border: 1px solid #cbd5f5;
  border-radius: 10px;
  padding: 10px;
  font-size: 14px;
  transition: border-color 0.2s ease, box-shadow 0.2s ease;
}

.modal-field input:focus {
  outline: none;
  border-color: #2563eb;
  box-shadow: 0 0 0 3px rgba(37, 99, 235, 0.15);
}

.modal-card__footer {
  margin-top: 10px;
  display: flex;
  justify-content: flex-end;
  gap: 10px;
}

.modal-btn {
  border: none;
  border-radius: 10px;
  padding: 8px 16px;
  font-size: 13px;
  font-weight: 600;
  cursor: pointer;
  transition: background-color 0.2s ease, transform 0.2s ease;
}

.modal-btn--ghost {
  background: rgba(15, 23, 42, 0.08);
  color: #1e293b;
}

.modal-btn--ghost:hover {
  background: rgba(15, 23, 42, 0.12);
}

.modal-btn--primary {
  background: #2563eb;
  color: #fff;
}

.modal-btn--primary:hover {
  background: #1d4ed8;
}

.modal-btn:active {
  transform: translateY(1px);
}

@media (max-width: 768px) {
  .calisma-sayfasi {
    padding: 16px;
  }

  .toolbar {
    gap: 8px;
  }

  .toolbar button {
    flex: 1 0 45%;
  }

  .tree-demo {
    padding: 12px;
  }
}
</style>
