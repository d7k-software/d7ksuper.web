<template>
  <div class="calisma-sayfasi pa-6">
    <div class="top-bar mb-6">
      <vs-select
        v-model="selectedProductId"
        class="root-select"
        placeholder="Ana ürünü seç"
        @input="handleRootChange"
      >
        <vs-select-item
          v-for="product in treeData"
          :key="product.id"
          :value="product.id"
          :text="`${product.code} · ${product.name}`"
        />
      </vs-select>

      <div class="zoom-control">
        <vs-button
          icon-pack="feather"
          icon="icon-minus"
          type="border"
          size="small"
          :disabled="zoomLevel <= 30"
          @click="updateZoom(-10)"
        />
        <span class="zoom-percent">{{ zoomLevel }}%</span>
        <vs-button
          icon-pack="feather"
          icon="icon-plus"
          type="border"
          size="small"
          :disabled="zoomLevel >= 150"
          @click="updateZoom(10)"
        />
      </div>
    </div>

    <div class="legend mb-4">
      <span class="legend-item legend-root">Ana Ürün</span>
      <span class="legend-item legend-sub">Alt Montaj</span>
      <span class="legend-item legend-component">Bileşen</span>
    </div>

    <div class="tree-shell">
      <div
        v-if="activeProduct"
        class="pyramid-wrapper"
        :style="{ transform: treeScale, transformOrigin: 'top center' }"
      >
        <div
          v-for="(level, levelIndex) in pyramidLevels"
          :key="`level-${levelIndex}`"
          class="pyramid-level"
          :class="{ 'has-next': levelIndex < pyramidLevels.length - 1 }"
        >
          <div
            v-for="node in level"
            :key="node.id"
            class="pyramid-node"
          >
            <div
              class="node-card"
              :class="[
                nodeClass(node),
                { 'is-highlighted': highlightedNode && highlightedNode.id === node.id }
              ]"
              @click.stop="handleNodeClick(node)"
            >
              <div class="node-header">
                <span class="node-type">{{ node.typeLabel || "Bileşen" }}</span>
                <vs-button
                  type="flat"
                  color="primary"
                  radius
                  icon-pack="feather"
                  icon="icon-plus"
                  class="node-add-btn"
                  @click.stop="openAddModal(node)"
                  title="Alt ürün ekle"
                />
              </div>
              <div class="node-body">
                <div class="node-avatar">
                  <span>{{ node.name.charAt(0) }}</span>
                </div>
                <div class="node-info">
                  <span class="node-name">{{ node.name }}</span>
                  <span class="node-meta">{{ node.code }}</span>
                  <span class="node-meta">
                    {{ node.quantity }} {{ node.unit }} · {{ node.leadTime }}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div v-else class="tree-empty">
        <vs-alert color="danger" active="true">
          Seçtiğin ürünün ağaç verisi bulunamadı.
        </vs-alert>
      </div>
    </div>

    <transition name="fade">
      <div v-if="highlightedNode" class="floating-card">
        <div class="floating-header">
          <div class="floating-pill">{{ highlightedNode.typeLabel }}</div>
          <span class="floating-meta">ID: {{ highlightedNode.id }}</span>
        </div>
        <h3 class="floating-title">{{ highlightedNode.name }}</h3>
        <p class="floating-code">{{ highlightedNode.code }}</p>
        <div class="floating-grid">
          <div class="floating-item">
            <span class="label">Miktar</span>
            <span class="value">
              {{ highlightedNode.quantity }} {{ highlightedNode.unit }}
            </span>
          </div>
          <div class="floating-item">
            <span class="label">Termin</span>
            <span class="value">{{ highlightedNode.leadTime }}</span>
          </div>
          <div class="floating-item">
            <span class="label">Maliyet</span>
            <span class="value">{{ formatCurrency(highlightedNode.cost) }}</span>
          </div>
        </div>
        <p v-if="highlightedNode.notes" class="floating-note">
          {{ highlightedNode.notes }}
        </p>
        <vs-button
          type="gradient"
          icon-pack="feather"
          icon="icon-plus"
          class="floating-action"
          @click="openAddModal(highlightedNode)"
        >
          Alt ürün ekle
        </vs-button>
      </div>
    </transition>

    <vs-popup
      :active.sync="addModalVisible"
      class="add-modal"
      title="Alt Ürün Oluştur"
    >
      <div ref="newChildForm" class="new-child-form">
        <div class="info-banner" v-if="formParent">
          <span>{{ formParent.name }}</span>
          <small>{{ formParent.code }}</small>
        </div>
        <vs-input
          v-model="newChild.name"
          class="mb-3"
          label="Ürün Adı"
          placeholder="Örn. Jant Çemberi"
        />
        <vs-input
          v-model="newChild.code"
          class="mb-3"
          label="Ürün Kodu"
          placeholder="Örn. CMP-999"
        />
        <vs-select
          v-model="newChild.typeLabel"
          class="mb-3"
          label="Tür"
          placeholder="Tür seçin"
        >
          <vs-select-item text="Alt Montaj" value="Alt Montaj" />
          <vs-select-item text="Bileşen" value="Bileşen" />
          <vs-select-item text="Hammadde" value="Hammadde" />
        </vs-select>
        <div class="form-grid">
          <vs-input
            v-model.number="newChild.quantity"
            type="number"
            min="0"
            label="Miktar"
          />
          <vs-input v-model="newChild.unit" label="Birim" placeholder="adet" />
          <vs-input
            v-model="newChild.leadTime"
            label="Termin"
            placeholder="2 gün"
          />
        </div>
        <vs-input
          v-model.number="newChild.cost"
          type="number"
          class="mb-3"
          label="Maliyet"
          placeholder="150"
        />
        <vs-textarea
          v-model="newChild.notes"
          label="Not"
          placeholder="Opsiyonel açıklama"
        />

        <div class="modal-actions">
          <vs-button type="flat" color="warning" @click="closeAddModal">
            Vazgeç
          </vs-button>
          <vs-button color="primary" :disabled="!canAddChild" @click="addChild">
            Ekle
          </vs-button>
        </div>
      </div>
    </vs-popup>
  </div>
</template>

<script>
const dummyTree = [
  {
    id: "prd-1000",
    code: "PRD-1000",
    name: "Karbon Pro Bisiklet",
    version: "v1.2",
    typeLabel: "Ana Ürün",
    quantity: 1,
    unit: "adet",
    leadTime: "15 gün",
    averageLeadTime: "15 gün",
    cost: 1825,
    estimatedCost: 1825,
    notes:
      "İleri seviye yol bisikleti. Karbon kadro, 22 vites, hidrolik disk fren.",
    children: [
      {
        id: "sub-210",
        code: "SUB-210",
        name: "Kadro Seti",
        typeLabel: "Alt Montaj",
        quantity: 1,
        unit: "set",
        leadTime: "5 gün",
        cost: 620,
        notes: "Kadro, maşa ve dahili kablolama setini içerir.",
        children: [
          {
            id: "cmp-410",
            code: "CMP-410",
            name: "Karbon Kadro",
            typeLabel: "Bileşen",
            quantity: 1,
            unit: "adet",
            leadTime: "4 gün",
            cost: 450,
          },
          {
            id: "cmp-420",
            code: "CMP-420",
            name: "Karbon Maşa",
            typeLabel: "Bileşen",
            quantity: 1,
            unit: "adet",
            leadTime: "3 gün",
            cost: 95,
          },
          {
            id: "cmp-430",
            code: "CMP-430",
            name: "Entegre Gidon Boğazı",
            typeLabel: "Bileşen",
            quantity: 1,
            unit: "adet",
            leadTime: "2 gün",
            cost: 75,
          },
        ],
      },
      {
        id: "sub-220",
        code: "SUB-220",
        name: "Aktarma Organları",
        typeLabel: "Alt Montaj",
        quantity: 1,
        unit: "set",
        leadTime: "6 gün",
        cost: 520,
        notes: "Shimano Ultegra 11-34, 52/36 aynakol.",
        children: [
          {
            id: "cmp-440",
            code: "CMP-440",
            name: "Aynakol Takımı",
            typeLabel: "Bileşen",
            quantity: 1,
            unit: "adet",
            leadTime: "4 gün",
            cost: 210,
          },
          {
            id: "cmp-450",
            code: "CMP-450",
            name: "Arka Aktarıcı",
            typeLabel: "Bileşen",
            quantity: 1,
            unit: "adet",
            leadTime: "3 gün",
            cost: 160,
          },
          {
            id: "cmp-460",
            code: "CMP-460",
            name: "Zincir",
            typeLabel: "Bileşen",
            quantity: 1,
            unit: "adet",
            leadTime: "2 gün",
            cost: 40,
          },
          {
            id: "cmp-470",
            code: "CMP-470",
            name: "Kaset Dişli",
            typeLabel: "Bileşen",
            quantity: 1,
            unit: "adet",
            leadTime: "3 gün",
            cost: 85,
          },
        ],
      },
      {
        id: "sub-230",
        code: "SUB-230",
        name: "Tekerlek Seti",
        typeLabel: "Alt Montaj",
        quantity: 1,
        unit: "set",
        leadTime: "7 gün",
        cost: 395,
        notes: "Karbon jant, tubeless uyumlu.",
        children: [
          {
            id: "cmp-480",
            code: "CMP-480",
            name: "Ön Jant",
            typeLabel: "Bileşen",
            quantity: 1,
            unit: "adet",
            leadTime: "5 gün",
            cost: 140,
          },
          {
            id: "cmp-490",
            code: "CMP-490",
            name: "Arka Jant",
            typeLabel: "Bileşen",
            quantity: 1,
            unit: "adet",
            leadTime: "5 gün",
            cost: 160,
          },
          {
            id: "cmp-500",
            code: "CMP-500",
            name: "Disk Fren Rotoru",
            typeLabel: "Bileşen",
            quantity: 2,
            unit: "adet",
            leadTime: "2 gün",
            cost: 45,
          },
          {
            id: "cmp-510",
            code: "CMP-510",
            name: "Tubeless Lastik",
            typeLabel: "Bileşen",
            quantity: 2,
            unit: "adet",
            leadTime: "2 gün",
            cost: 25,
          },
        ],
      },
    ],
  },
  {
    id: "prd-2000",
    code: "PRD-2000",
    name: "Akıllı Dış Mekân Aydınlatma",
    version: "v3.4",
    typeLabel: "Ana Ürün",
    quantity: 1,
    unit: "adet",
    leadTime: "10 gün",
    averageLeadTime: "10 gün",
    cost: 890,
    estimatedCost: 890,
    notes:
      "IoT destekli aydınlatma. Güneş paneli, Li-ion batarya ve BLE bağlantı içerir.",
    children: [
      {
        id: "sub-310",
        code: "SUB-310",
        name: "Enerji Modülü",
        typeLabel: "Alt Montaj",
        quantity: 1,
        unit: "set",
        leadTime: "6 gün",
        cost: 340,
        children: [
          {
            id: "cmp-610",
            code: "CMP-610",
            name: "Güneş Paneli",
            typeLabel: "Bileşen",
            quantity: 1,
            unit: "adet",
            leadTime: "4 gün",
            cost: 180,
          },
          {
            id: "cmp-620",
            code: "CMP-620",
            name: "Li-ion Batarya",
            typeLabel: "Bileşen",
            quantity: 1,
            unit: "adet",
            leadTime: "3 gün",
            cost: 95,
          },
          {
            id: "cmp-630",
            code: "CMP-630",
            name: "Şarj Kontrol Kartı",
            typeLabel: "Bileşen",
            quantity: 1,
            unit: "adet",
            leadTime: "2 gün",
            cost: 65,
          },
        ],
      },
      {
        id: "sub-320",
        code: "SUB-320",
        name: "Aydınlatma Modülü",
        typeLabel: "Alt Montaj",
        quantity: 1,
        unit: "set",
        leadTime: "5 gün",
        cost: 280,
        children: [
          {
            id: "cmp-640",
            code: "CMP-640",
            name: "LED Panel",
            typeLabel: "Bileşen",
            quantity: 1,
            unit: "adet",
            leadTime: "3 gün",
            cost: 130,
          },
          {
            id: "cmp-650",
            code: "CMP-650",
            name: "Difüzör Lens",
            typeLabel: "Bileşen",
            quantity: 1,
            unit: "adet",
            leadTime: "2 gün",
            cost: 45,
          },
          {
            id: "cmp-660",
            code: "CMP-660",
            name: "Isı Dağıtıcı",
            typeLabel: "Bileşen",
            quantity: 1,
            unit: "adet",
            leadTime: "2 gün",
            cost: 60,
          },
        ],
      },
      {
        id: "sub-330",
        code: "SUB-330",
        name: "IoT Kontrol Modülü",
        typeLabel: "Alt Montaj",
        quantity: 1,
        unit: "set",
        leadTime: "7 gün",
        cost: 210,
        notes: "BLE + Wi-Fi gateway, bulut entegrasyonuna hazır.",
        children: [
          {
            id: "cmp-670",
            code: "CMP-670",
            name: "MCU Kartı",
            typeLabel: "Bileşen",
            quantity: 1,
            unit: "adet",
            leadTime: "4 gün",
            cost: 95,
          },
          {
            id: "cmp-680",
            code: "CMP-680",
            name: "Sensör Paketi",
            typeLabel: "Bileşen",
            quantity: 1,
            unit: "adet",
            leadTime: "3 gün",
            cost: 75,
          },
          {
            id: "cmp-690",
            code: "CMP-690",
            name: "Kablosuz Modül",
            typeLabel: "Bileşen",
            quantity: 1,
            unit: "adet",
            leadTime: "2 gün",
            cost: 40,
          },
        ],
      },
    ],
  },
];

export default {
  name: "CalismaSayfasi",
  data() {
    return {
      treeData: dummyTree,
      selectedProductId: dummyTree[0].id,
      highlightedNode: dummyTree[0],
      newChild: {
        name: "",
        code: "",
        typeLabel: "Bileşen",
        quantity: 1,
        unit: "adet",
        leadTime: "1 gün",
        cost: 0,
        notes: "",
      },
      zoomLevel: 50,
      addModalVisible: false,
      formParent: dummyTree[0],
    };
  },
  computed: {
    activeProduct() {
      return (
        this.treeData.find((product) => product.id === this.selectedProductId) ||
        this.treeData[0]
      );
    },
    treeScale() {
      return `scale(${this.zoomLevel / 100})`;
    },
    canAddChild() {
      if (!this.formParent) {
        return false;
      }
      return Boolean(this.newChild.name && this.newChild.code);
    },
    pyramidLevels() {
      const product = this.activeProduct;
      if (!product) {
        return [];
      }
      const levels = [];
      const queue = [{ node: product, level: 0 }];

      while (queue.length > 0) {
        const current = queue.shift();
        if (!levels[current.level]) {
          levels[current.level] = [];
        }
        levels[current.level].push(current.node);

        if (Array.isArray(current.node.children)) {
          current.node.children.forEach((child) => {
            queue.push({ node: child, level: current.level + 1 });
          });
        }
      }

      return levels;
    },
  },
  watch: {
    activeProduct: {
      immediate: true,
      handler(newValue) {
        if (!newValue) {
          this.highlightedNode = null;
          this.formParent = null;
          return;
        }

        if (!this.highlightedNode) {
          this.highlightedNode = newValue;
          this.formParent = newValue;
          return;
        }

        const stillExists = this.findNodeById(newValue, this.highlightedNode.id);
        if (!stillExists) {
          this.highlightedNode = newValue;
          this.formParent = newValue;
        }
      },
    },
  },
  methods: {
    handleRootChange() {
      this.highlightedNode = this.activeProduct;
      this.formParent = this.activeProduct;
    },
    handleNodeClick(node) {
      this.highlightedNode = node;
    },
    openAddModal(node) {
      this.highlightedNode = node;
      this.formParent = node;
      this.addModalVisible = true;
    },
    closeAddModal() {
      this.addModalVisible = false;
      this.resetNewChildForm();
    },
    addChild() {
      if (!this.formParent || !this.canAddChild) {
        return;
      }

      const target = this.findNodeById(this.activeProduct, this.formParent.id);
      if (!target) {
        return;
      }

      if (!Array.isArray(target.children)) {
        this.$set(target, "children", []);
      }

      const child = {
        id: this.generateId(),
        code: this.newChild.code.trim(),
        name: this.newChild.name.trim(),
        typeLabel: this.newChild.typeLabel || "Bileşen",
        quantity: Number(this.newChild.quantity) || 0,
        unit: this.newChild.unit || "adet",
        leadTime: this.newChild.leadTime || "-",
        cost: Number(this.newChild.cost) || 0,
        notes: this.newChild.notes ? this.newChild.notes.trim() : "",
        children: [],
      };

      target.children.push(child);

      target.cost = (target.cost || 0) + child.cost;
      if (typeof target.estimatedCost === "number") {
        target.estimatedCost += child.cost;
      }

      this.highlightedNode = child;
      this.formParent = child;
      this.resetNewChildForm();
      this.addModalVisible = false;
    },
    findNodeById(node, id) {
      if (!node) {
        return null;
      }
      if (node.id === id) {
        return node;
      }
      if (!Array.isArray(node.children)) {
        return null;
      }
      for (let i = 0; i < node.children.length; i += 1) {
        const match = this.findNodeById(node.children[i], id);
        if (match) {
          return match;
        }
      }
      return null;
    },
    formatCurrency(value) {
      if (value === null || value === undefined || Number.isNaN(value)) {
        return "-";
      }
      return new Intl.NumberFormat("tr-TR", {
        style: "currency",
        currency: "TRY",
        minimumFractionDigits: 0,
        maximumFractionDigits: 0,
      }).format(value);
    },
    generateId() {
      return `node-${Math.random().toString(36).substr(2, 9)}`;
    },
    resetNewChildForm() {
      this.newChild = {
        name: "",
        code: "",
        typeLabel: "Bileşen",
        quantity: 1,
        unit: "adet",
        leadTime: "1 gün",
        cost: 0,
        notes: "",
      };
    },
    updateZoom(step) {
      const next = this.zoomLevel + step;
      if (next < 30 || next > 150) {
        return;
      }
      this.zoomLevel = next;
    },
    nodeClass(node) {
      if (node.typeLabel === "Ana Ürün") {
        return "is-root";
      }
      if (node.typeLabel === "Alt Montaj") {
        return "is-sub";
      }
      return "is-component";
    },
  },
};
</script>

<style scoped>
.calisma-sayfasi {
  background: linear-gradient(180deg, #f5f6ff 0%, #eef0fb 100%);
  min-height: calc(100vh - 120px);
  position: relative;
}

.top-bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  flex-wrap: wrap;
}

.root-select {
  min-width: 260px;
  max-width: 420px;
}

.zoom-control {
  display: inline-flex;
  align-items: center;
  gap: 12px;
  padding: 6px 14px;
  border-radius: 14px;
  background: rgba(255, 255, 255, 0.8);
  box-shadow: 0 12px 24px rgba(88, 99, 149, 0.15);
}

.zoom-percent {
  font-weight: 600;
  color: #2f3d63;
}

.legend {
  display: inline-flex;
  gap: 10px;
  padding: 8px 16px;
  border-radius: 16px;
  background: rgba(255, 255, 255, 0.9);
  box-shadow: 0 18px 34px rgba(115, 103, 240, 0.12);
}

.legend-item {
  padding: 4px 10px;
  border-radius: 999px;
  font-size: 0.75rem;
  font-weight: 600;
  border: 1px solid transparent;
  color: #4c5878;
}

.legend-root {
  border-color: #28c76f;
  background: rgba(40, 199, 111, 0.1);
}

.legend-sub {
  border-color: #ff9f43;
  background: rgba(255, 159, 67, 0.13);
}

.legend-component {
  border-color: #ea5455;
  background: rgba(234, 84, 85, 0.12);
}

.tree-shell {
  margin-top: 18px;
  background: linear-gradient(200deg, rgba(255, 255, 255, 0.95), #f1f3ff);
  border-radius: 28px;
  padding: 40px;
  min-height: 560px;
  position: relative;
  box-shadow: 0 40px 70px rgba(55, 67, 120, 0.18);
  overflow: auto;
}

.pyramid-wrapper {
  width: 100%;
  display: flex;
  flex-direction: column;
  gap: 36px;
  align-items: center;
}

.pyramid-level {
  position: relative;
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 28px;
  flex-wrap: wrap;
  padding: 0 24px;
}

.pyramid-level.has-next::after {
  content: "";
  position: absolute;
  bottom: -24px;
  left: 12%;
  right: 12%;
  height: 24px;
  background: linear-gradient(
    to bottom,
    rgba(156, 168, 204, 0.45),
    rgba(156, 168, 204, 0)
  );
  mask-image: radial-gradient(circle, black 35%, transparent 75%);
  pointer-events: none;
}

.pyramid-node {
  position: relative;
  display: flex;
  justify-content: center;
}

.pyramid-node::before {
  content: "";
  position: absolute;
  top: -36px;
  left: 50%;
  transform: translateX(-50%);
  width: 1px;
  height: 36px;
  background: rgba(156, 168, 204, 0.5);
}

.pyramid-level:first-child .pyramid-node::before {
  display: none;
}

.node-card {
  background: linear-gradient(180deg, #ffffff 0%, #f5f7ff 100%);
  border: 1px solid rgba(187, 196, 221, 0.6);
  border-radius: 18px;
  padding: 18px;
  min-width: 220px;
  display: flex;
  flex-direction: column;
  gap: 14px;
  cursor: pointer;
  box-shadow: 0 16px 32px rgba(86, 101, 150, 0.18);
  transition: transform 0.2s ease, box-shadow 0.2s ease;
  border-left: 6px solid transparent;
}

.node-card:hover {
  transform: translateY(-6px);
  box-shadow: 0 24px 40px rgba(115, 103, 240, 0.25);
}

.node-card.is-highlighted {
  border-color: #7367f0;
  border-left-color: #7367f0;
  box-shadow: 0 28px 48px rgba(115, 103, 240, 0.28);
}

.node-card.is-root {
  border-left-color: #28c76f;
}

.node-card.is-sub {
  border-left-color: #ff9f43;
}

.node-card.is-component {
  border-left-color: #ea5455;
}

.node-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.node-type {
  font-size: 0.72rem;
  font-weight: 700;
  color: #6b74a3;
  letter-spacing: 0.04em;
  text-transform: uppercase;
}

.node-add-btn {
  padding: 4px !important;
  height: 28px !important;
  width: 28px !important;
  min-width: 28px !important;
}

.node-body {
  display: flex;
  align-items: center;
  gap: 14px;
}

.node-avatar {
  width: 50px;
  height: 50px;
  border-radius: 16px;
  background: linear-gradient(145deg, #eef1fb, #dbe0f4);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  font-size: 1.1rem;
  font-weight: 700;
  color: #6472a0;
}

.node-info {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 4px;
}

.node-name {
  font-size: 1rem;
  font-weight: 700;
  color: #273353;
}

.node-meta {
  font-size: 0.8rem;
  color: #7583a2;
}

.floating-card {
  position: fixed;
  right: 36px;
  bottom: 36px;
  width: 320px;
  background: linear-gradient(200deg, #ffffff, #f6f7ff);
  border-radius: 22px;
  padding: 24px;
  box-shadow: 0 32px 60px rgba(43, 56, 110, 0.18);
  border: 1px solid rgba(205, 212, 231, 0.6);
  z-index: 12;
}

.floating-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 12px;
}

.floating-pill {
  padding: 4px 12px;
  border-radius: 999px;
  background: rgba(115, 103, 240, 0.12);
  color: #7367f0;
  font-size: 0.72rem;
  font-weight: 700;
  letter-spacing: 0.04em;
}

.floating-meta {
  font-size: 0.72rem;
  color: #7f8cb0;
}

.floating-title {
  margin: 0;
  font-size: 1.3rem;
  font-weight: 700;
  color: #2d3a63;
}

.floating-code {
  margin: 4px 0 16px;
  color: #7f8cb0;
  font-size: 0.92rem;
}

.floating-grid {
  display: grid;
  gap: 14px;
  margin-bottom: 18px;
}

.floating-item .label {
  display: block;
  font-size: 0.72rem;
  font-weight: 600;
  color: #8896bc;
  letter-spacing: 0.03em;
  text-transform: uppercase;
}

.floating-item .value {
  font-size: 0.95rem;
  font-weight: 600;
  color: #32416b;
}

.floating-note {
  margin: 0 0 18px;
  font-size: 0.86rem;
  color: #55638b;
}

.floating-action {
  width: 100%;
}

.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.2s ease;
}

.fade-enter,
.fade-leave-to {
  opacity: 0;
}

.add-modal ::-webkit-scrollbar {
  width: 6px;
}

.add-modal ::-webkit-scrollbar-track {
  background: transparent;
}

.add-modal ::-webkit-scrollbar-thumb {
  background: rgba(115, 103, 240, 0.3);
  border-radius: 4px;
}

.new-child-form {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.form-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 12px;
}

.info-banner {
  background: rgba(115, 103, 240, 0.08);
  border: 1px solid rgba(115, 103, 240, 0.22);
  border-radius: 14px;
  padding: 12px;
  display: flex;
  flex-direction: column;
  gap: 2px;
  color: #514e9d;
  font-weight: 600;
}

.info-banner small {
  font-weight: 500;
  color: #6f6ab5;
}

.modal-actions {
  display: flex;
  justify-content: flex-end;
  gap: 12px;
  margin-top: 8px;
}

@media (max-width: 1024px) {
  .top-bar {
    flex-direction: column;
    align-items: stretch;
  }
  .zoom-control {
    align-self: flex-start;
  }
  .tree-shell {
    padding: 28px;
  }
  .floating-card {
    position: static;
    width: 100%;
    margin-top: 24px;
  }
  .pyramid-level {
    gap: 18px;
  }
  .form-grid {
    grid-template-columns: repeat(auto-fill, minmax(140px, 1fr));
  }
}
</style>

