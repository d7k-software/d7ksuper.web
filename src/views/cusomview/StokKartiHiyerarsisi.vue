<template>
  <div class="stok-hiyerarsi-page small">
    <div class="vx-row page-row">
      <div class="vx-col w-full lg:w-3/12 left-panel">
        <div class="card border-0 shadow-sm panel-card modern-card">
          <div class="card-header bg-white modern-card-header left-header">
            <div class="d-flex align-items-center gap-2 min-w-0">
              <div class="header-icon left-header-icon">
                <feather-icon
                  icon="FolderIcon"
                  size="15"
                  svgClasses="w-5 h-5"
                />
              </div>

              <div class="min-w-0">
                <div class="fw-bold text-dark text-truncate">Ana Gruplar</div>
                <div class="text-muted very-small text-truncate">
                  Stok hiyerarşi ana kayıtları
                </div>
              </div>
            </div>

            <div class="d-flex align-items-center gap-1 flex-shrink-0">
              <vs-button
                size="small"
                color="success"
                type="filled"
                class="header-add-vs-btn"
                title="Ana grup ekle"
                :disabled="isLoading"
                @click="openCreatePopup(null)"
              >
                <feather-icon icon="PlusIcon" size="13" svgClasses="w-4 h-4" />
              </vs-button>

              <vs-button
                size="small"
                color="primary"
                class="flex items-center justify-center header-list-vs-btn"
                title="Listele"
                :disabled="isLoading"
                @click="loadAnaGruplar"
              >
                <div class="flex items-center justify-center w-full">
                  <feather-icon
                    icon="RefreshCwIcon"
                    size="12"
                    class="mr-2"
                    svgClasses="w-5 h-5"
                  />
                  <span>Listele</span>
                </div>
              </vs-button>
            </div>
          </div>

          <div class="card-body p-2 left-body">
            <div class="search-box mb-2">
              <span class="search-icon-wrap">
                <feather-icon
                  icon="SearchIcon"
                  size="13"
                  svgClasses="w-5 h-5"
                />
              </span>

              <input
                v-model.trim="anaGrupSearch"
                type="text"
                class="form-control form-control-sm small search-input"
                placeholder="Kod veya ad ile ara..."
              />
            </div>

            <div class="ana-grup-list">
              <div
                v-if="filteredAnaGruplar.length === 0"
                class="empty-list-box"
              >
                <div class="empty-list-icon">
                  <feather-icon
                    icon="InfoIcon"
                    size="14"
                    svgClasses="w-5 h-5"
                  />
                </div>

                <div class="fw-semibold">Kayıt bulunamadı</div>

                <div class="text-muted small mt-1">
                  Listele butonuna basarak kayıtları getirebilirsiniz.
                </div>
              </div>

              <div
                v-for="item in filteredAnaGruplar"
                :key="item.ROW_KEY"
                class="ana-grup-card"
                :class="{
                  active: selectedRoot && selectedRoot.ROW_KEY === item.ROW_KEY,
                }"
                @click="selectRoot(item)"
              >
                <div class="ana-grup-card-main">
                  <div class="ana-grup-row">
                    <div class="ana-inline-field code-field min-w-0">
                      <span class="field-label">Kod</span>
                      <span class="field-value text-truncate">
                        {{ item.KOD || "-" }}
                      </span>
                    </div>

                    <div class="ana-inline-field name-field min-w-0">
                      <span class="field-label">Ad</span>
                      <span class="field-value-sub text-truncate">
                        {{ item.AD || "-" }}
                      </span>
                    </div>

                    <span
                      class="status-pill compact-status"
                      :class="
                        item.STATUS === 'E' ? 'status-finished' : 'status-open'
                      "
                    >
                      {{ item.STATUS === "E" ? "Bitti" : "Açık" }}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div class="vx-col w-full lg:w-9/12 right-panel">
        <div
          class="card border-0 shadow-sm panel-card modern-card right-tabs-card"
        >
          <vs-tabs v-model="rightActiveTab" class="right-panel-tabs">
            <vs-tab label="Liste Görünümü">
              <div class="right-tab-pane tree-list-tab-pane">
                <div class="right-tab-header">
                  <div class="d-flex align-items-center gap-2 min-w-0">
                    <div class="header-icon tree-icon">
                      <feather-icon
                        icon="ListIcon"
                        size="17"
                        svgClasses="w-5 h-5"
                      />
                    </div>

                    <div class="min-w-0">
                      <div class="fw-bold text-dark text-truncate">
                        {{
                          selectedRoot
                            ? selectedRoot.KOD + " - " + selectedRoot.AD
                            : "Stok Kart Hiyerarşi — Liste"
                        }}
                      </div>

                      <div class="text-muted very-small text-truncate">
                        {{
                          selectedRoot
                            ? "Seçili ana gruba ait kırılım — satıra sağ tıklayın"
                            : "Sol taraftan ana grup seçiniz"
                        }}
                      </div>
                    </div>
                  </div>

                  <vs-button
                    color="primary"
                    size="small"
                    class="flex items-center justify-center header-refresh-vs-btn"
                    :disabled="isLoading || !selectedRoot"
                    @click="
                      selectedRoot ? selectRoot(selectedRoot, true) : null
                    "
                  >
                    <div class="flex items-center justify-center w-full">
                      <feather-icon
                        icon="RefreshCwIcon"
                        size="12"
                        class="mr-2"
                        svgClasses="w-5 h-5"
                      />
                      <span>Ağacı Yenile</span>
                    </div>
                  </vs-button>
                </div>

                <div class="right-tab-body tree-list-body">
                  <div v-if="!selectedRoot" class="empty-tree-area">
                    <div class="empty-tree-card">
                      <div class="empty-tree-icon">
                        <feather-icon
                          icon="ListIcon"
                          size="23"
                          svgClasses="w-6 h-6"
                        />
                      </div>

                      <div class="empty-tree-title">
                        Ağacı görmek için seçim yapınız
                      </div>

                      <div class="empty-tree-text">
                        Sol taraftaki ana gruplardan birini seçtiğinizde kırılım
                        yapısı burada liste olarak görüntülenecek.
                      </div>
                    </div>
                  </div>

                  <div
                    v-else-if="!selectedTree"
                    class="h-100 d-flex align-items-center justify-content-center text-muted"
                  >
                    Ağaç hazırlanıyor...
                  </div>

                  <div v-else class="tree-list-grid-wrap">
                    <DxTreeList
                      ref="hiyerarsiTreeList"
                      :key="
                        selectedRoot
                          ? getNodeExpandKey(selectedRoot)
                          : 'tree-list-empty'
                      "
                      :data-source="treeListData"
                      key-expr="TREE_ID"
                      parent-id-expr="PARENT_TREE_ID"
                      :root-value="0"
                      :show-row-lines="true"
                      :show-borders="true"
                      :column-auto-width="true"
                      :word-wrap-enabled="true"
                      :auto-expand-all="false"
                      height="100%"
                      @context-menu-preparing="onTreeListContextMenuPreparing"
                    >
                      <DxColumn data-field="KOD" caption="Kod" :width="120" />
                      <DxColumn data-field="AD" caption="Ad" />
                      <DxColumn
                        data-field="SEVIYE"
                        caption="Seviye"
                        :width="90"
                        alignment="center"
                      />
                      <DxColumn
                        data-field="STATUS_TEXT"
                        caption="Durum"
                        :width="100"
                      />
                    </DxTreeList>
                  </div>
                </div>
              </div>
            </vs-tab>

            <vs-tab label="Diyagram Görünümü">
              <div class="right-tab-pane diagram-tab-pane">
                <div class="right-tab-header">
                  <div class="d-flex align-items-center gap-2 min-w-0">
                    <div class="header-icon tree-icon">
                      <feather-icon
                        icon="GitBranchIcon"
                        size="17"
                        svgClasses="w-5 h-5"
                      />
                    </div>

                    <div class="min-w-0">
                      <div class="fw-bold text-dark text-truncate">
                        {{
                          selectedRoot
                            ? selectedRoot.KOD + " - " + selectedRoot.AD
                            : "Stok Kart Hiyerarşi — Diyagram"
                        }}
                      </div>

                      <div class="text-muted very-small text-truncate">
                        {{
                          selectedRoot
                            ? "Seçili ana gruba ait kırılım yapısı"
                            : "Sol taraftan ana grup seçiniz"
                        }}
                      </div>
                    </div>
                  </div>

                  <div
                    class="d-flex align-items-center gap-2 flex-wrap justify-content-end"
                  >
                    <label
                      class="tree-full-toggle mb-0 d-flex align-items-center gap-1"
                    >
                      <vs-checkbox
                        v-model="showFullTree"
                        class="tree-full-checkbox"
                        :disabled="!selectedRoot"
                        @input="onShowFullTreeChange"
                      />
                      <span class="tree-full-toggle-text"
                        >Ağacın tamamı görünsün</span
                      >
                    </label>

                    <vs-button
                      color="primary"
                      size="small"
                      class="flex items-center justify-center header-refresh-vs-btn"
                      :disabled="isLoading || !selectedRoot"
                      @click="
                        selectedRoot ? selectRoot(selectedRoot, true) : null
                      "
                    >
                      <div class="flex items-center justify-center w-full">
                        <feather-icon
                          icon="RefreshCwIcon"
                          size="12"
                          class="mr-2"
                          svgClasses="w-5 h-5"
                        />
                        <span>Ağacı Yenile</span>
                      </div>
                    </vs-button>
                  </div>
                </div>

                <div class="right-tab-body diagram-body">
                  <div v-if="!selectedRoot" class="empty-tree-area">
                    <div class="empty-tree-card">
                      <div class="empty-tree-icon">
                        <feather-icon
                          icon="GitBranchIcon"
                          size="23"
                          svgClasses="w-6 h-6"
                        />
                      </div>

                      <div class="empty-tree-title">
                        Ağacı görmek için seçim yapınız
                      </div>

                      <div class="empty-tree-text">
                        Sol taraftaki ana gruplardan birini seçtiğinizde
                        hiyerarşi ağacı burada modern kart yapısıyla
                        görüntülenecek.
                      </div>
                    </div>
                  </div>

                  <div
                    v-else-if="!selectedTree"
                    class="h-100 d-flex align-items-center justify-content-center text-muted"
                  >
                    Ağaç hazırlanıyor...
                  </div>

                  <div v-else ref="diagramScroll" class="diagram-scroll">
                    <div
                      class="diagram-canvas"
                      :style="{
                        width: diagramSize.width + 'px',
                        height: diagramSize.height + 'px',
                      }"
                    >
                      <svg
                        class="diagram-svg"
                        :width="diagramSize.width"
                        :height="diagramSize.height"
                        :viewBox="
                          '0 0 ' + diagramSize.width + ' ' + diagramSize.height
                        "
                      >
                        <path
                          v-for="line in diagramLines"
                          :key="line.key"
                          :d="line.path"
                          class="diagram-line"
                        />
                      </svg>

                      <div
                        v-for="node in diagramNodes"
                        :key="node.ROW_KEY"
                        class="diagram-node"
                        :class="{
                          root: Number(node.SEVIYE || 1) === 1,
                          finished: node.STATUS === 'E',
                          selected: isDiagramNodeSelected(node),
                          collapsible:
                            !showFullTree &&
                            nodeHasChildren(resolveTreeNode(node)),
                          expanded: !showFullTree && isNodeExpanded(node),
                        }"
                        :style="{
                          left: node.x + 'px',
                          top: node.y + 'px',
                        }"
                        @click="onDiagramNodeClick(node)"
                      >
                        <div class="node-top-line">
                          <span
                            v-if="
                              !showFullTree &&
                              nodeHasChildren(resolveTreeNode(node))
                            "
                            class="expand-indicator"
                            :class="{ expanded: isNodeExpanded(node) }"
                          >
                            {{ isNodeExpanded(node) ? "−" : "+" }}
                          </span>

                          <span
                            class="node-level-pill"
                            :class="
                              Number(node.SEVIYE || 1) === 1 ? 'root-level' : ''
                            "
                          >
                            Seviye {{ node.SEVIYE }}
                          </span>

                          <span
                            class="status-pill"
                            :class="
                              node.STATUS === 'E'
                                ? 'status-finished'
                                : 'status-open'
                            "
                          >
                            {{ node.STATUS === "E" ? "Bitti" : "Açık" }}
                          </span>
                        </div>

                        <div class="node-content">
                          <div class="node-field">
                            <div class="field-label">Kod</div>

                            <div class="node-code">
                              {{ node.KOD || "-" }}
                            </div>
                          </div>

                          <div class="node-field mt-2">
                            <div class="field-label">Ad</div>

                            <div class="node-name">
                              {{ node.AD || "-" }}
                            </div>
                          </div>
                        </div>

                        <div class="node-actions" @click.stop>
                          <vx-tooltip
                            text="Alt grup ekle"
                            v-if="canAddChild(node)"
                          >
                            <vs-button
                              radius
                              size="small"
                              color="success"
                              type="filled"
                              class="node-action-btn"
                              :disabled="isLoading"
                              @click.stop="openCreatePopup(node)"
                            >
                              <feather-icon
                                icon="PlusIcon"
                                size="12"
                                svgClasses="w-5 h-5"
                              />
                            </vs-button>
                          </vx-tooltip>

                          <vx-tooltip text="Düzenle">
                            <vs-button
                              radius
                              size="small"
                              color="warning"
                              type="filled"
                              class="node-action-btn"
                              :disabled="isLoading"
                              @click.stop="openEditPopup(node)"
                            >
                              <feather-icon
                                icon="Edit2Icon"
                                size="12"
                                svgClasses="w-5 h-5"
                              />
                            </vs-button>
                          </vx-tooltip>

                          <vx-tooltip text="Sil" v-if="canDeleteNode(node)">
                            <vs-button
                              radius
                              size="small"
                              color="danger"
                              type="filled"
                              class="node-action-btn"
                              :disabled="isLoading"
                              @click.stop="sil(node)"
                            >
                              <feather-icon
                                icon="Trash2Icon"
                                size="12"
                                svgClasses="w-5 h-5"
                              />
                            </vs-button>
                          </vx-tooltip>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </vs-tab>
          </vs-tabs>
        </div>
      </div>
    </div>

    <vs-popup
      class="holamundo stok-hiyerarsi-popup"
      :title="popupTitle"
      height="auto"
      :active.sync="createPopupVisible"
    >
      <div class="p-3">
        <div class="d-flex align-items-center gap-2 mb-3">
          <div class="header-icon">
            <feather-icon
              :icon="isEditMode ? 'Edit2Icon' : 'PlusCircleIcon'"
              size="17"
              svgClasses="w-5 h-5"
            />
          </div>

          <div>
            <div class="fw-bold">
              {{ popupTitle }}
            </div>

            <div class="text-muted very-small">
              {{
                isEditMode
                  ? editRowHasChildren
                    ? "Sadece ad bilgisini güncelleyebilirsiniz"
                    : "Ad ve bitti durumunu güncelleyebilirsiniz"
                  : "Kod ve ad bilgilerini doldurunuz"
              }}
            </div>
          </div>
        </div>

        <div v-if="isEditMode" class="modern-info-box mb-3">
          <div class="field-label">Düzenlenecek grup</div>

          <div class="fw-semibold text-dark mt-1">
            {{ form.KOD || "-" }}
          </div>

          <div class="mt-2">
            <span class="node-level-pill">
              Seviye
              {{ Number(editRow && editRow.SEVIYE ? editRow.SEVIYE : 1) }}
            </span>
          </div>
        </div>

        <div v-else-if="popupParent" class="modern-info-box mb-3">
          <div class="field-label">Altına eklenecek grup</div>

          <div class="fw-semibold text-dark mt-1">
            {{ popupParent.KOD }} - {{ popupParent.AD }}
          </div>

          <div class="mt-2">
            <span class="node-level-pill">
              Yeni seviye {{ Number(popupParent.SEVIYE || 1) + 1 }}
            </span>
          </div>
        </div>

        <div v-else class="modern-info-box mb-3">
          <div class="field-label">Kayıt tipi</div>

          <div class="fw-semibold text-dark mt-1">
            Yeni kayıt ana grup olarak oluşturulacak.
          </div>
        </div>

        <div class="vx-row">
          <div class="vx-col w-full mb-3" :class="isEditMode ? '' : 'md:w-1/2'">
            <label class="form-label small fw-semibold mb-1">
              Kod
              <span v-if="!isEditMode" style="color: var(--diji-red)">*</span>
            </label>

            <vs-input
              v-model.trim="form.KOD"
              class="w-full modern-vs-input"
              maxlength="3"
              :disabled="isEditMode"
              placeholder="Örn: 001"
              @input="form.KOD = (form.KOD || '').toUpperCase()"
            />

            <div v-if="!isEditMode" class="form-text small">
              Maksimum 3 karakter.
            </div>
          </div>

          <div
            class="vx-col w-full mb-3"
            :class="isEditMode ? '' : 'md:w-1/2'"
            v-if="!isEditMode || editRow"
          >
            <label class="form-label small fw-semibold mb-1">Bitti mi?</label>

            <div class="modern-switch-box">
              <vs-switch
                v-model="form.BITTI_MI"
                :disabled="isEditMode && editRowHasChildren"
              >
                <span slot="on">Evet</span>
                <span slot="off">Hayır</span>
              </vs-switch>
            </div>

            <div
              v-if="isEditMode && editRowHasChildren"
              class="form-text small"
            >
              Alt grupları olan kayıtlarda bitti durumu değiştirilemez.
            </div>
          </div>

          <div class="vx-col w-full mb-3">
            <label class="form-label small fw-semibold mb-1">
              Ad <span style="color: var(--diji-red)">*</span>
            </label>

            <vs-input
              v-model.trim="form.AD"
              class="w-full modern-vs-input"
              placeholder="Grup adı giriniz"
            />
          </div>
        </div>

        <div class="vx-row mt-3">
          <div class="vx-col sm:w-1/2 w-full mb-2">
            <vs-button
              class="w-full flex items-center justify-center"
              color="danger"
              type="border"
              :disabled="isLoading"
              @click="closeCreatePopup"
            >
              <div class="flex items-center justify-center w-full">
                <feather-icon
                  icon="XCircleIcon"
                  size="12"
                  class="mr-2"
                  svgClasses="w-5 h-5"
                />
                <span>Vazgeç</span>
              </div>
            </vs-button>
          </div>

          <div class="vx-col sm:w-1/2 w-full mb-2">
            <vs-button
              class="w-full flex items-center justify-center"
              color="success"
              :disabled="isLoading"
              @click="kaydet"
            >
              <div class="flex items-center justify-center w-full">
                <feather-icon
                  icon="SaveIcon"
                  size="12"
                  class="mr-2"
                  svgClasses="w-5 h-5"
                />
                <span>{{ isEditMode ? "Güncelle" : "Kaydet" }}</span>
              </div>
            </vs-button>
          </div>
        </div>
      </div>
    </vs-popup>

    <vs-popup
      class="holamundo"
      title="Hiyerarşi Silme Onayı"
      height="auto"
      :active.sync="deletePopupVisible"
    >
      <div class="text" style="margin: 5% !important">
        <p style="text-align: center !important">
          <b>{{ deletePopupAciklama }}</b>
        </p>
      </div>

      <div class="vx-row" style="margin: 5% !important">
        <div class="vx-col sm:w-1/2 w-full">
          <vs-button
            color="danger"
            type="border"
            class="w-full flex items-center justify-center"
            :disabled="isLoading"
            @click="confirmDelete"
          >
            <div class="flex items-center justify-center w-full">
              <feather-icon
                icon="Trash2Icon"
                size="12"
                class="mr-2"
                svgClasses="w-5 h-5"
              />
              <span>Sil</span>
            </div>
          </vs-button>
        </div>

        <div class="vx-col sm:w-1/2 w-full">
          <vs-button
            class="w-full flex items-center justify-center"
            color="dark"
            type="border"
            :disabled="isLoading"
            @click="closeDeletePopup"
          >
            <div class="flex items-center justify-center w-full">
              <feather-icon
                icon="XCircleIcon"
                size="12"
                class="mr-2"
                svgClasses="w-5 h-5"
              />
              <span>Vazgeç</span>
            </div>
          </vs-button>
        </div>
      </div>
    </vs-popup>
  </div>
</template>
<script>
import { DxTreeList, DxColumn } from "devextreme-vue/tree-list";

const emptyForm = () => ({
  KOD: "",
  AD: "",
  BITTI_MI: false,
});

export default {
  name: "StokKartHiyerarsisiView",

  props: ["comp"],

  components: {
    DxTreeList,
    DxColumn,
  },

  data() {
    return {
      rightActiveTab: 0,
      isLoading: false,

      maxSeviye: 5,

      treeListData: [],
      treeListCache: {},

      anaGruplar: [],
      anaGrupSearch: "",

      selectedRoot: null,
      selectedTree: null,

      diagramNodes: [],
      diagramLines: [],
      diagramSize: {
        width: 1100,
        height: 700,
      },

      nodeWidth: 220,
      nodeHeight: 116,
      levelGap: 315,
      siblingGap: 155,
      canvasPaddingX: 50,
      canvasPaddingY: 50,

      createPopupVisible: false,
      isEditMode: false,
      editRow: null,
      editRowHasChildren: false,
      popupParent: null,
      form: emptyForm(),

      deletePopupVisible: false,
      selectedDeleteRow: null,
      pendingDiagramScroll: null,
      showFullTree: false,
      expandedNodeKeys: {},
      selectedDiagramNodeKey: null,
    };
  },

  computed: {
    filteredAnaGruplar() {
      var search = (this.anaGrupSearch || "").toLocaleLowerCase("tr-TR");
      var list = this.anaGruplar;

      if (search) {
        list = list.filter((item) => {
          var kod = String(item.KOD || "").toLocaleLowerCase("tr-TR");
          var ad = String(item.AD || "").toLocaleLowerCase("tr-TR");

          return kod.includes(search) || ad.includes(search);
        });
      }

      return this.sortAnaGruplarList(list);
    },

    deletePopupAciklama() {
      if (!this.selectedDeleteRow) {
        return "Seçili hiyerarşiyi silmek istediğinize emin misiniz?";
      }

      return (
        (this.selectedDeleteRow.AD || this.selectedDeleteRow.KOD || "") +
        " adlı hiyerarşiyi silmek istediğinize emin misiniz?"
      );
    },

    popupTitle() {
      if (this.isEditMode) {
        return "Grup Düzenle";
      }

      if (this.popupParent) {
        return "Alt Grup Oluştur";
      }

      return "Ana Grup Oluştur";
    },
  },

  mounted() {
    this.loadHiyerarsiMaxSeviye();
    this.anaGruplar = [];
    this.anaGrupSearch = "";
    this.selectedRoot = null;
    this.selectedTree = null;
    this.diagramNodes = [];
    this.diagramLines = [];
    this.isLoading = false;
  },

  methods: {
    getAnaGrupSortValue(item) {
      if (!item) return "";

      if (item.ID !== undefined && item.ID !== null && item.ID !== "") {
        return item.ID;
      }

      if (item.KOD !== undefined && item.KOD !== null && item.KOD !== "") {
        return item.KOD;
      }

      return item.TRNUM || "";
    },

    compareAnaGruplar(a, b) {
      var aValue = this.getAnaGrupSortValue(a);
      var bValue = this.getAnaGrupSortValue(b);
      var aNum = Number(aValue);
      var bNum = Number(bValue);

      if (
        !isNaN(aNum) &&
        !isNaN(bNum) &&
        String(aValue).trim() !== "" &&
        String(bValue).trim() !== ""
      ) {
        return aNum - bNum;
      }

      return String(aValue).localeCompare(String(bValue), "tr-TR", {
        numeric: true,
        sensitivity: "base",
      });
    },

    sortAnaGruplarList(list) {
      return (Array.isArray(list) ? list.slice() : []).sort((a, b) =>
        this.compareAnaGruplar(a, b)
      );
    },

    normalizeHiyerarsiMaxSeviye(value) {
      var seviye = Number(value);

      if ([1, 2, 3, 4, 5].includes(seviye)) {
        return seviye;
      }

      return 5;
    },

    loadHiyerarsiMaxSeviye() {
      var userData = JSON.parse(localStorage.getItem("UserData"));
      var customerIdCode = userData.companies[0].customerId;
      this.$http
        .get("v1/User/GetComponentSettings?Id=" + customerIdCode)
        .then((hiyerarsiMaxSeviyeCevap) => {
          var hiyerarsiMaxSeviyeAyarlari = hiyerarsiMaxSeviyeCevap.data.data;

          hiyerarsiMaxSeviyeAyarlari.forEach((or) => {
            if (or.key == "HiyerarsiMaxSeviye") {
              this.maxSeviye = this.normalizeHiyerarsiMaxSeviye(or.value);
            }
          });
        });

      return;
    },
    loadingStart() {
      this.isLoading = true;
      this.$vs.loading();
    },

    loadingEnd() {
      this.isLoading = false;
      this.$vs.loading.close();
    },

    notifySuccess(text) {
      this.$vs.notify({
        title: "Başarılı",
        text: text || "İşlem Başarılı.",
        color: "success",
        position: "top-center",
      });
    },

    notifyError(text) {
      this.$vs.notify({
        title: "Hata",
        text: text || "İşlem sırasında hata oluştu.",
        color: "danger",
        position: "top-center",
      });
    },

    notifyWarning(text) {
      this.$vs.notify({
        title: "Uyarı",
        text: text || "Uyarı",
        color: "warning",
        position: "top-center",
      });
    },

    getErrorMessage(error) {
      if (error && error.response && error.response.data) {
        if (error.response.data.Message) {
          return error.response.data.Message;
        }

        if (error.response.data.message) {
          return error.response.data.message;
        }

        return error.response.data;
      }

      return "İşlem sırasında hata oluştu.";
    },

    async loadAnaGruplar() {
      this.loadingStart();

      try {
        var kriterler1 = {
          metin1: "",
          queryKey: "StokKartHiyerarsiSatirlar",
        };

        var response = await this.$http.post(
          "v1/Dynamic/GetQueryReplaceData",
          kriterler1
        );

        var list = [];

        if (response.status == 200) {
          var dataJson =
            response.data && response.data.data
              ? response.data.data.dataJson
              : "[]";

          list = dataJson ? JSON.parse(dataJson) : [];
        }

        this.anaGruplar = this.sortAnaGruplarList(
          this.mapRows(Array.isArray(list) ? list : [], 1)
        );

        if (this.selectedRoot) {
          var selected = this.anaGruplar.find(
            (x) =>
              x.EVRAKNO === this.selectedRoot.EVRAKNO &&
              x.TRNUM === this.selectedRoot.TRNUM
          );

          if (selected) {
            this.showFullTree = false;
            this.expandedNodeKeys = {};
            await this.selectRoot(selected);
          } else {
            this.selectedRoot = null;
            this.selectedTree = null;
            this.diagramNodes = [];
            this.diagramLines = [];
            this.treeListData = [];
          }
        }
      } catch (error) {
        console.error("Ana grup listesi alınamadı:", error);
        this.notifyError(this.getErrorMessage(error));
      } finally {
        this.loadingEnd();
      }
    },

    async selectRoot(row, forceReload) {
      if (!row) return;

      var cacheKey = this.getNodeExpandKey(row);
      var isSameRoot =
        this.selectedRoot &&
        this.selectedRoot.EVRAKNO === row.EVRAKNO &&
        this.selectedRoot.TRNUM === row.TRNUM;

      if (!isSameRoot) {
        this.showFullTree = false;
        this.expandedNodeKeys = {};
      }

      if (!forceReload && this.treeListCache[cacheKey]) {
        this.selectedRoot = row;
        this.expandedNodeKeys = {};
        this.selectedDiagramNodeKey = null;
        this.selectedTree = this.treeListCache[cacheKey];
        this.buildDiagram(this.selectedTree);
        this.rebuildTreeListFlat();
        return;
      }

      this.loadingStart();

      try {
        this.selectedRoot = row;
        this.expandedNodeKeys = {};
        this.selectedDiagramNodeKey = null;

        var root = {
          ...row,
          SEVIYE: Number(row.SEVIYE || 1),
          CHILDREN: [],
        };

        await this.loadFullTree(root);

        this.selectedTree = root;
        this.$set(this.treeListCache, cacheKey, root);
        this.buildDiagram(root);
        this.rebuildTreeListFlat();
      } catch (error) {
        console.error("Kırılım ağacı alınamadı:", error);
        this.notifyError(this.getErrorMessage(error));
      } finally {
        this.loadingEnd();
      }
    },

    async loadFullTree(node) {
      if (!node) return;

      var currentSeviye = Number(node.SEVIYE || 1);

      if (currentSeviye >= this.maxSeviye) {
        node.CHILDREN = [];
        return;
      }

      var childKey = (node.EVRAKNO || "") + "-" + (node.TRNUM || "");

      var kriterler1 = {
        metin1: childKey,
        queryKey: "StokKartHiyerarsiSatirlar",
      };

      var response = await this.$http.post(
        "v1/Dynamic/GetQueryReplaceData",
        kriterler1
      );

      var list = [];

      if (response.status == 200) {
        var dataJson =
          response.data && response.data.data
            ? response.data.data.dataJson
            : "[]";

        list = dataJson ? JSON.parse(dataJson) : [];
      }

      var children = this.mapRows(
        Array.isArray(list) ? list : [],
        currentSeviye + 1
      );

      node.CHILDREN = children;

      for (var i = 0; i < node.CHILDREN.length; i++) {
        await this.loadFullTree(node.CHILDREN[i]);
      }
    },

    getDiagramScrollPosition() {
      var scrollEl = this.$refs.diagramScroll;

      if (!scrollEl) {
        return null;
      }

      return {
        top: scrollEl.scrollTop,
        left: scrollEl.scrollLeft,
      };
    },

    restoreDiagramScrollPosition(scrollPosition) {
      if (!scrollPosition) return;

      var applyScroll = () => {
        var scrollEl = this.$refs.diagramScroll;

        if (!scrollEl) return;

        scrollEl.scrollTop = scrollPosition.top;
        scrollEl.scrollLeft = scrollPosition.left;
      };

      this.$nextTick(() => {
        applyScroll();
        this.$nextTick(applyScroll);
      });
    },

    buildDiagram(root, preserveScroll) {
      if (!root) {
        this.diagramNodes = [];
        this.diagramLines = [];
        return;
      }

      var savedScroll = preserveScroll
        ? this.pendingDiagramScroll || this.getDiagramScrollPosition()
        : null;

      if (preserveScroll) {
        this.pendingDiagramScroll = null;
      }

      var leafIndex = 0;
      var maxDepth = 0;

      var assignPosition = (node, depth, ancestorsExpanded) => {
        var isRoot = depth === 0;
        var visible = this.showFullTree || isRoot || ancestorsExpanded;

        if (!visible) return;

        maxDepth = Math.max(maxDepth, depth);

        var children = Array.isArray(node.CHILDREN) ? node.CHILDREN : [];
        var showChildren = this.showFullTree || this.isNodeExpanded(node);
        var visibleChildren = showChildren ? children : [];

        node._depth = depth;
        node._x = this.canvasPaddingX + depth * this.levelGap;

        if (visibleChildren.length === 0) {
          node._y = this.canvasPaddingY + leafIndex * this.siblingGap;
          leafIndex += 1;
        } else {
          visibleChildren.forEach((child) =>
            assignPosition(child, depth + 1, true)
          );

          var firstChild = visibleChildren[0];
          var lastChild = visibleChildren[visibleChildren.length - 1];

          node._y = (firstChild._y + lastChild._y) / 2;
        }
      };

      assignPosition(root, 0, false);

      var nodes = [];
      var lines = [];

      var collect = (node, depth, ancestorsExpanded) => {
        var isRoot = depth === 0;
        var visible = this.showFullTree || isRoot || ancestorsExpanded;

        if (!visible) return;

        nodes.push({
          ...node,
          x: node._x,
          y: node._y,
        });

        var children = Array.isArray(node.CHILDREN) ? node.CHILDREN : [];
        var showChildren = this.showFullTree || this.isNodeExpanded(node);

        if (!showChildren) return;

        children.forEach((child) => {
          var startX = node._x + this.nodeWidth;
          var startY = node._y + this.nodeHeight / 2;
          var endX = child._x;
          var endY = child._y + this.nodeHeight / 2;
          var midX = startX + (endX - startX) / 2;

          lines.push({
            key: node.ROW_KEY + "-" + child.ROW_KEY,
            path:
              "M " +
              startX +
              " " +
              startY +
              " C " +
              midX +
              " " +
              startY +
              ", " +
              midX +
              " " +
              endY +
              ", " +
              endX +
              " " +
              endY,
          });

          collect(child, depth + 1, true);
        });
      };

      collect(root, 0, false);

      var totalLeaves = Math.max(leafIndex, 1);

      this.diagramNodes = nodes;
      this.diagramLines = lines;
      this.diagramSize = {
        width:
          this.canvasPaddingX * 2 +
          (maxDepth + 1) * this.levelGap +
          this.nodeWidth,
        height:
          this.canvasPaddingY * 2 +
          totalLeaves * this.siblingGap +
          this.nodeHeight,
      };

      if (savedScroll) {
        this.restoreDiagramScrollPosition(savedScroll);
      }
    },

    mapRows(list, seviye) {
      return list.map((item, index) => {
        var evrakNo = item.EVRAKNO || "";
        var trnum = item.TRNUM || "";
        var itemSeviye = Number(item.SEVIYE || seviye || 1);

        return {
          ...item,
          SEVIYE: itemSeviye,
          ROW_KEY: this.buildRowKey(
            evrakNo,
            trnum,
            item.KOD,
            itemSeviye,
            index
          ),
          STATUS_TEXT: item.STATUS === "E" ? "Evet" : "Hayır",
          CHILDREN: [],
        };
      });
    },

    buildRowKey(evrakNo, trnum, kod, seviye, index) {
      return (
        (evrakNo || "") +
        "-" +
        (trnum || "") +
        "-" +
        (kod || "") +
        "-" +
        seviye +
        "-" +
        index
      );
    },

    nodeHasChildren(node) {
      if (!node) return false;

      var children = Array.isArray(node.CHILDREN) ? node.CHILDREN : [];

      return children.length > 0;
    },

    findNodeInTree(node, evrakNo, trnum) {
      if (!node) return null;

      if (node.EVRAKNO === evrakNo && node.TRNUM === trnum) {
        return node;
      }

      var children = Array.isArray(node.CHILDREN) ? node.CHILDREN : [];

      for (var i = 0; i < children.length; i++) {
        var found = this.findNodeInTree(children[i], evrakNo, trnum);

        if (found) {
          return found;
        }
      }

      return null;
    },

    applyLocalNodeUpdates(evrakNo, trnum, updates) {
      if (!updates) return;

      var seviye = Number(updates.SEVIYE || 1);

      if (seviye === 1) {
        var anaIndex = this.anaGruplar.findIndex(
          (x) => x.EVRAKNO === evrakNo && x.TRNUM === trnum
        );

        if (anaIndex > -1) {
          Object.assign(this.anaGruplar[anaIndex], updates);
          this.anaGruplar[anaIndex].ROW_KEY = this.buildRowKey(
            evrakNo,
            trnum,
            this.anaGruplar[anaIndex].KOD,
            seviye,
            anaIndex
          );

          if (
            this.selectedRoot &&
            this.selectedRoot.EVRAKNO === evrakNo &&
            this.selectedRoot.TRNUM === trnum
          ) {
            Object.assign(this.selectedRoot, updates);
          }

          var cacheRootKey = this.getNodeExpandKey({
            EVRAKNO: evrakNo,
            TRNUM: trnum,
          });

          if (this.treeListCache[cacheRootKey]) {
            Object.assign(this.treeListCache[cacheRootKey], updates);
          }
        }
      }

      var treeNode = null;

      if (this.selectedTree) {
        treeNode = this.findNodeInTree(this.selectedTree, evrakNo, trnum);
      }

      if (!treeNode) {
        var cacheKeys = Object.keys(this.treeListCache);

        for (var j = 0; j < cacheKeys.length; j++) {
          treeNode = this.findNodeInTree(
            this.treeListCache[cacheKeys[j]],
            evrakNo,
            trnum
          );

          if (treeNode) {
            break;
          }
        }
      }

      if (!treeNode) return;

      Object.assign(treeNode, updates);

      if (this.selectedTree && this.selectedRoot) {
        this.buildDiagram(this.selectedTree, true);
        this.$set(
          this.treeListCache,
          this.getNodeExpandKey(this.selectedRoot),
          this.selectedTree
        );
        this.rebuildTreeListFlat();
      }
    },

    applyLocalCreate(parent, payload, seviye, response) {
      var data = response && response.data != null ? response.data : "";
      var combined = "";

      if (typeof data === "string") {
        combined = data.trim();
      } else if (Array.isArray(data)) {
        combined = String(data[0] || "").trim();
      } else if (data && typeof data === "object") {
        combined = String(
          data.data || data.value || data.docNo || data.result || ""
        ).trim();
      }

      var dashIndex = combined.indexOf("-");
      var createdRow = {
        KOD: payload.KOD || "",
        AD: payload.AD || "",
        STATUS: payload.STATUS || "H",
        SEVIYE: Number(seviye),
        EVRAKNO: dashIndex > 0 ? combined.substring(0, dashIndex).trim() : "",
        TRNUM: dashIndex > 0 ? combined.substring(dashIndex + 1).trim() : "",
      };

      if (!parent) {
        var anaIndex = this.anaGruplar.length;
        var anaRow = this.mapRows([createdRow], seviye)[0];

        anaRow.ROW_KEY = this.buildRowKey(
          anaRow.EVRAKNO,
          anaRow.TRNUM,
          anaRow.KOD,
          seviye,
          anaIndex
        );

        this.anaGruplar.push(anaRow);
        this.anaGruplar = this.sortAnaGruplarList(this.anaGruplar);

        if (this.selectedTree) {
          var forestRoot = {
            ...anaRow,
            CHILDREN: [],
          };

          this.$set(
            this.treeListCache,
            this.getNodeExpandKey(forestRoot),
            forestRoot
          );
        }

        return;
      }

      var parentNode = this.resolveTreeNode(parent);

      if (!parentNode) return;

      if (!Array.isArray(parentNode.CHILDREN)) {
        parentNode.CHILDREN = [];
      }

      var childIndex = parentNode.CHILDREN.length;
      var childRow = this.mapRows([createdRow], seviye)[0];

      childRow.ROW_KEY = this.buildRowKey(
        childRow.EVRAKNO,
        childRow.TRNUM,
        childRow.KOD,
        seviye,
        childIndex
      );

      parentNode.CHILDREN.push(childRow);

      if (this.selectedTree) {
        this.buildDiagram(this.selectedTree, true);
      }

      if (this.selectedTree) {
        this.$set(
          this.treeListCache,
          this.getNodeExpandKey(this.selectedRoot),
          this.selectedTree
        );
        this.rebuildTreeListFlat();
      }
    },

    canAddChild(node) {
      return (
        node && node.STATUS !== "E" && Number(node.SEVIYE || 1) < this.maxSeviye
      );
    },

    resolveTreeNode(row) {
      if (!row) return null;

      var treeNode = null;

      if (this.selectedTree) {
        treeNode = this.findNodeInTree(
          this.selectedTree,
          row.EVRAKNO,
          row.TRNUM
        );
      }

      if (!treeNode && this.selectedTree) {
        treeNode = this.findNodeInTree(
          this.selectedTree,
          row.EVRAKNO,
          row.TRNUM
        );
      }

      if (!treeNode) {
        var cacheKeys = Object.keys(this.treeListCache);

        for (var j = 0; j < cacheKeys.length; j++) {
          treeNode = this.findNodeInTree(
            this.treeListCache[cacheKeys[j]],
            row.EVRAKNO,
            row.TRNUM
          );

          if (treeNode) {
            break;
          }
        }
      }

      if (!treeNode && Number(row.SEVIYE || 1) === 1) {
        treeNode = this.anaGruplar.find(
          (x) => x.EVRAKNO === row.EVRAKNO && x.TRNUM === row.TRNUM
        );
      }

      return treeNode || row;
    },

    flattenTreeToList(node, parentTreeId, list) {
      if (!node) return;

      var treeId = this.getNodeExpandKey(node);

      list.push({
        TREE_ID: treeId,
        PARENT_TREE_ID: parentTreeId,
        KOD: node.KOD || "",
        AD: node.AD || "",
        SEVIYE: Number(node.SEVIYE || 1),
        STATUS: node.STATUS || "H",
        STATUS_TEXT: node.STATUS === "E" ? "Bitti" : "Açık",
        EVRAKNO: node.EVRAKNO || "",
        TRNUM: node.TRNUM || "",
        ROW_KEY: node.ROW_KEY || treeId,
      });

      var children = Array.isArray(node.CHILDREN) ? node.CHILDREN : [];

      for (var i = 0; i < children.length; i++) {
        this.flattenTreeToList(children[i], treeId, list);
      }
    },

    rebuildTreeListFlat() {
      if (!this.selectedTree) {
        this.treeListData = [];
        return;
      }

      var flat = [];

      this.flattenTreeToList(this.selectedTree, 0, flat);
      this.treeListData = flat;
    },

    onTreeListContextMenuPreparing(e) {
      if (!e.row || e.row.rowType !== "data") {
        return;
      }

      var row = e.row.data;
      var items = [];

      if (this.canAddChild(row)) {
        items.push({
          text: "Alt Grup Ekle",
          icon: "add",
          onItemClick: () => {
            this.openCreatePopup(row);
          },
        });
      }

      items.push({
        text: "Düzenle",
        icon: "edit",
        onItemClick: () => {
          this.openEditPopup(row);
        },
      });

      if (this.canDeleteNode(row)) {
        items.push({
          text: "Sil",
          icon: "trash",
          onItemClick: () => {
            this.sil(row);
          },
        });
      }

      items.push({
        text: "Ana Grup Ekle",
        beginGroup: true,
        icon: "add",
        onItemClick: () => {
          this.openCreatePopup(null);
        },
      });

      e.items = items;
    },

    canDeleteNode(node) {
      if (!node) return false;

      return !this.nodeHasChildren(this.resolveTreeNode(node));
    },

    getNodeExpandKey(node) {
      if (!node) return "";

      return String(node.EVRAKNO || "") + "|" + String(node.TRNUM || "");
    },

    isNodeExpanded(node) {
      return !!this.expandedNodeKeys[this.getNodeExpandKey(node)];
    },

    isDiagramNodeSelected(node) {
      return this.selectedDiagramNodeKey === this.getNodeExpandKey(node);
    },

    collapseNodeBranch(node) {
      if (!node) return;

      var key = this.getNodeExpandKey(node);

      this.$delete(this.expandedNodeKeys, key);

      var children = Array.isArray(node.CHILDREN) ? node.CHILDREN : [];

      for (var i = 0; i < children.length; i++) {
        this.collapseNodeBranch(children[i]);
      }
    },

    onDiagramNodeClick(node) {
      if (!node) return;

      this.selectedDiagramNodeKey = this.getNodeExpandKey(node);

      if (this.showFullTree) return;

      var treeNode = this.resolveTreeNode(node);

      if (!this.nodeHasChildren(treeNode)) return;

      var expandKey = this.getNodeExpandKey(node);

      if (this.expandedNodeKeys[expandKey]) {
        this.collapseNodeBranch(treeNode);
      } else {
        this.$set(this.expandedNodeKeys, expandKey, true);
      }

      if (this.selectedTree) {
        this.buildDiagram(this.selectedTree, true);
      }
    },

    onShowFullTreeChange() {
      if (this.showFullTree) {
        this.expandedNodeKeys = {};
      }

      if (this.selectedTree) {
        this.buildDiagram(this.selectedTree, true);
      }
    },

    openCreatePopup(parentRow) {
      if (parentRow) {
        var nextSeviye = Number(parentRow.SEVIYE || 1) + 1;

        if (parentRow.STATUS === "E") {
          this.notifyWarning("Hiyerarşi burada sonlanmıştır.");
          return;
        }

        if (nextSeviye > this.maxSeviye) {
          this.notifyWarning(
            "Maksimum seviye aşıldı, alt grup ekleyemezsiniz."
          );
          return;
        }
      }

      this.isEditMode = false;
      this.editRow = null;
      this.editRowHasChildren = false;
      this.popupParent = parentRow
        ? this.resolveTreeNode(parentRow) || parentRow
        : null;
      this.pendingDiagramScroll = this.getDiagramScrollPosition();
      this.form = emptyForm();
      this.createPopupVisible = true;
    },

    openEditPopup(row) {
      if (!row) return;

      var targetRow = this.resolveTreeNode(row);

      this.isEditMode = true;
      this.editRow = targetRow;
      this.editRowHasChildren = this.nodeHasChildren(targetRow);
      this.popupParent = null;
      this.pendingDiagramScroll = this.getDiagramScrollPosition();
      this.form = {
        KOD: targetRow.KOD || "",
        AD: targetRow.AD || "",
        BITTI_MI: targetRow.STATUS === "E",
      };
      this.createPopupVisible = true;
    },

    closeCreatePopup() {
      this.createPopupVisible = false;
      this.isEditMode = false;
      this.editRow = null;
      this.editRowHasChildren = false;
      this.popupParent = null;
      this.pendingDiagramScroll = null;
      this.form = emptyForm();
    },

    async kaydet() {
      if (this.isEditMode) {
        await this.guncelle();
        return;
      }

      if (!this.form.KOD) {
        this.notifyError("Kod alanı boş bırakılamaz.");
        return;
      }

      if (this.form.KOD.length > 3) {
        this.notifyError("Kod 3 karakterden fazla olamaz.");
        return;
      }

      if (!/^[a-zA-Z0-9ğüşöçıİĞÜŞÖÇ\s]+$/.test(this.form.KOD || "")) {
        this.notifyError("Kod alanında özel karakter kullanılamaz.");
        return;
      }

      if (!this.form.AD) {
        this.notifyError("Ad alanı boş bırakılamaz.");
        return;
      }

      this.loadingStart();

      try {
        var parent = this.popupParent;

        var seviye = 1;
        var subTrnum = "";
        var subEvrakNo = "";

        if (parent) {
          parent = this.resolveTreeNode(parent) || parent;
          seviye = Number(parent.SEVIYE || 1) + 1;
          subTrnum = String(parent.TRNUM || "").trim();
          subEvrakNo = String(parent.EVRAKNO || "").trim();

          if (!subTrnum) {
            this.notifyError(
              "Üst grup TRNUM bilgisi bulunamadı. Lütfen ağacı yenileyip tekrar deneyin."
            );
            return;
          }
        }

        var payload = {
          KOD: this.form.KOD || "",
          AD: this.form.AD || "",
          STATUS: this.form.BITTI_MI ? "E" : "H",
          SUB_TRNUM: subTrnum,
          SUB_EVRAKNO: subEvrakNo,
          SEVIYE: String(seviye),
        };

        if (seviye >= this.maxSeviye) {
          payload.STATUS = "E";
        }

        var jsonconvert = JSON.stringify(payload);

        var makroRequest = {
          FunctionName: "d7kRun",
          MacroName: "D7KSUP007",
          JsonParams: jsonconvert,
          MacroKey: "StokKartHiyerarsiOlustur",
        };

        var response0 = await this.$http.post(
          "Com/RunMacroWithAuth",
          makroRequest
        );
        var response = JSON.parse(response0.data.data);

        if (response.result != true) {
          this.notifyError(
            "İşlem Hatalı Lütfen Tekrar Deneyiniz !!" + (response.message || "")
          );
          return;
        }

        this.notifySuccess("İşlem başarıyla gerçekleşti.");

        var lastParent = this.popupParent;

        this.createPopupVisible = false;
        this.isEditMode = false;
        this.editRow = null;
        this.editRowHasChildren = false;
        this.popupParent = null;
        this.form = emptyForm();

        this.applyLocalCreate(lastParent, payload, seviye, response);
      } catch (error) {
        console.error("Hiyerarşi kaydedilirken hata oluştu:", error);
        this.notifyError(this.getErrorMessage(error));
      } finally {
        this.loadingEnd();
      }
    },

    async guncelle() {
      if (!this.form.AD) {
        this.notifyError("Ad alanı boş bırakılamaz.");
        return;
      }

      if (!this.form.KOD) {
        this.notifyError("Kod bilgisi bulunamadı.");
        return;
      }

      if (!this.editRow || !this.editRow.TRNUM) {
        this.notifyError("TRNUM bilgisi bulunamadı.");
        return;
      }

      if (!this.editRow.EVRAKNO) {
        this.notifyError("EVRAKNO bilgisi bulunamadı.");
        return;
      }

      this.loadingStart();

      try {
        var newStatus = this.editRowHasChildren
          ? this.editRow.STATUS === "E"
            ? "E"
            : "H"
          : this.form.BITTI_MI
          ? "E"
          : "H";

        var kriterler1 = {
          metin1: this.form.KOD || "",
          metin2: this.form.AD || "",
          metin3: this.editRow.TRNUM || "",
          metin4: this.editRow.EVRAKNO || "",
          metin5: newStatus,
          queryKey: "StokKartHiyerarsiUpdate",
        };

        await this.$http.post("v1/Dynamic/GetQueryReplaceData", kriterler1);

        this.notifySuccess("Grup bilgileri başarıyla güncellendi.");

        var editedRow = this.editRow;
        var editedSeviye = Number(editedRow.SEVIYE || 1);
        var savedAd = this.form.AD || "";

        this.createPopupVisible = false;
        this.isEditMode = false;
        this.editRow = null;
        this.editRowHasChildren = false;
        this.popupParent = null;
        this.form = emptyForm();

        this.applyLocalNodeUpdates(editedRow.EVRAKNO, editedRow.TRNUM, {
          AD: savedAd,
          STATUS: newStatus,
          STATUS_TEXT: newStatus === "E" ? "Evet" : "Hayır",
          SEVIYE: editedSeviye,
        });
      } catch (error) {
        console.error("Hiyerarşi güncellenirken hata oluştu:", error);
        this.notifyError(this.getErrorMessage(error));
      } finally {
        this.loadingEnd();
      }
    },

    async sil(row) {
      if (!row) return;

      if (!this.canDeleteNode(row)) {
        this.notifyWarning("Sadece en son dallardaki gruplar silinebilir.");
        return;
      }

      this.loadingStart();

      try {
        var childKey = (row.EVRAKNO || "") + "-" + (row.TRNUM || "");

        var kriterler1 = {
          metin1: childKey,
          queryKey: "StokKartHiyerarsiSatirlar",
        };

        var response = await this.$http.post(
          "v1/Dynamic/GetQueryReplaceData",
          kriterler1
        );

        var childList = [];

        if (response.status == 200) {
          var dataJson =
            response.data && response.data.data
              ? response.data.data.dataJson
              : "[]";

          childList = dataJson ? JSON.parse(dataJson) : [];
        }

        if (Array.isArray(childList) && childList.length > 0) {
          this.notifyError(
            (row.KOD || "") +
              " nolu grubun alt grupları tanımlı. Önce alt grupları silmelisiniz."
          );
          return;
        }

        this.selectedDeleteRow = row;
        this.deletePopupVisible = true;
      } catch (error) {
        console.error("Silme kontrolü yapılırken hata oluştu:", error);
        this.notifyError(this.getErrorMessage(error));
      } finally {
        this.loadingEnd();
      }
    },

    closeDeletePopup() {
      this.deletePopupVisible = false;
      this.selectedDeleteRow = null;
    },

    async confirmDelete() {
      if (!this.selectedDeleteRow) return;

      var row = this.selectedDeleteRow;

      this.loadingStart();

      try {
        var kriterler1 = {
          metin1: row.EVRAKNO || "",
          metin2: row.TRNUM || "",
          queryKey: "StokKartHiyerarsiSatirSil",
        };

        await this.$http.post("v1/Dynamic/GetQueryReplaceData", kriterler1);

        this.notifySuccess("İşlem başarıyla gerçekleşti.");
        this.closeDeletePopup();

        if (Number(row.SEVIYE || 1) === 1) {
          this.$delete(this.treeListCache, this.getNodeExpandKey(row));

          if (
            this.selectedRoot &&
            this.selectedRoot.EVRAKNO === row.EVRAKNO &&
            this.selectedRoot.TRNUM === row.TRNUM
          ) {
            this.selectedRoot = null;
            this.selectedTree = null;
            this.treeListData = [];
            this.diagramNodes = [];
            this.diagramLines = [];
          }

          await this.loadAnaGruplar();
          return;
        }

        if (this.selectedRoot) {
          this.$delete(
            this.treeListCache,
            this.getNodeExpandKey(this.selectedRoot)
          );
          await this.selectRoot(this.selectedRoot, true);
        }
      } catch (error) {
        console.error("Hiyerarşi silinirken hata oluştu:", error);
        this.notifyError(this.getErrorMessage(error));
      } finally {
        this.loadingEnd();
      }
    },
  },
};
</script>

<style scoped>
.stok-hiyerarsi-page {
  height: 95vh;
  max-height: 95vh;
  overflow: hidden;
  display: flex;
  flex-direction: column;
  background: linear-gradient(180deg, #f8fafc 0%, #fff 100%);
}

.page-row {
  flex: 1;
  min-height: 0;
  height: 100%;
  max-height: 100%;
  overflow: hidden;
  margin: 0;
}

.left-panel,
.right-panel {
  height: 100%;
  max-height: 100%;
  overflow: hidden;
  min-height: 0;
}

.left-panel .panel-card {
  display: flex;
  flex-direction: column;
}

.right-tabs-card {
  display: flex;
  flex-direction: column;
  min-height: 0;
}

.right-panel-tabs,
.right-panel-tabs /deep/ .con-vs-tabs {
  height: 100%;
  display: flex;
  flex-direction: column;
  min-height: 0;
}

.right-panel-tabs {
  flex: 1;
}

.right-panel-tabs /deep/ .vs-tabs--content,
.right-panel-tabs /deep/ .con-slot-tabs,
.right-panel-tabs /deep/ .con-tab {
  flex: 1;
  height: 100%;
  min-height: 0;
  padding: 0;
  overflow: hidden;
  display: flex;
  flex-direction: column;
}

.right-panel-tabs /deep/ .vs-tabs--ul {
  box-shadow: none;
  border-bottom: 1px solid rgba(145, 145, 145, 0.18);
}

.right-tab-pane {
  height: 100%;
  display: flex;
  flex-direction: column;
  min-height: 0;
}

.right-tab-header {
  min-height: 64px;
  padding: 12px 16px;
  border-bottom: 1px solid rgba(145, 145, 145, 0.18);
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  flex-shrink: 0;
}

.right-tab-body {
  flex: 1;
  min-height: 0;
  overflow: hidden;
}

.tree-list-body,
.diagram-body {
  height: 100%;
  display: flex;
  flex-direction: column;
  min-height: 0;
}

.tree-list-body {
  padding: 0.5rem;
}

.tree-list-grid-wrap {
  flex: 1;
  min-height: 0;
  height: 100%;
  overflow: hidden;
}

.panel-card {
  height: 100%;
  overflow: hidden;
  min-height: 0;
}
.modern-card {
  border-radius: 16px;
  background-color: var(--diji-white);
}
.modern-card-header {
  min-height: 64px;
  padding: 12px 16px;
  border-bottom: 1px solid rgba(145, 145, 145, 0.18);
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
}
.left-header {
  min-height: 56px;
  padding: 9px 10px;
}
.header-icon {
  width: 36px;
  height: 36px;
  border-radius: 12px;
  background-color: rgba(0, 123, 255, 0.1);
  color: var(--diji-blue);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex: 0 0 auto;
}
.left-header-icon {
  width: 30px;
  height: 30px;
  border-radius: 10px;
}
.tree-icon {
  background-color: rgba(0, 128, 128, 0.1);
  color: var(--diji-dark-turquoise);
}
.very-small {
  font-size: 11px;
  line-height: 15px;
}
.min-w-0 {
  min-width: 0;
}
.left-body {
  flex: 1;
  overflow: hidden;
  min-height: 0;
  padding: 8px !important;
  display: flex;
  flex-direction: column;
}
.left-panel .fw-bold {
  font-size: 13px;
  line-height: 16px;
}
.left-panel .very-small {
  font-size: 10px;
  line-height: 13px;
}
.search-box {
  position: relative;
  margin-bottom: 8px !important;
  width: 100%;
}
.search-icon-wrap {
  position: absolute;
  left: 10px;
  top: 0;
  bottom: 0;
  color: var(--diji-gray);
  z-index: 3;
  pointer-events: none;
  width: 16px;
  height: 32px;
  display: flex !important;
  align-items: center !important;
  justify-content: center !important;
  line-height: 32px;
}
.search-icon-wrap /deep/ svg {
  width: 13px !important;
  height: 13px !important;
  display: block !important;
}
.search-input {
  width: 100%;
  height: 32px;
  border-radius: 9px;
  padding-left: 32px !important;
  border-color: rgba(145, 145, 145, 0.25);
  background-color: #f8fafc;
  font-size: 11.5px;
}
.search-input:focus {
  background-color: #fff;
  border-color: var(--diji-blue);
  box-shadow: 0 0 0 0.12rem rgba(0, 123, 255, 0.12);
}
.ana-grup-list {
  flex: 1;
  overflow-y: auto;
  overflow-x: hidden;
  min-height: 0;
  padding-right: 4px;
}
.ana-grup-card {
  position: relative;
  border: 1px solid rgba(145, 145, 145, 0.18);
  border-radius: 12px;
  padding: 8px 9px;
  margin-bottom: 7px;
  background-color: var(--diji-white);
  cursor: pointer;
  transition: all 0.16s ease;
  box-shadow: 0 2px 7px rgba(0, 0, 0, 0.03);
}
.ana-grup-card:hover {
  border-color: rgba(0, 123, 255, 0.45);
  transform: translateY(-1px);
  box-shadow: 0 6px 14px rgba(0, 0, 0, 0.07);
}
.ana-grup-card.active {
  border-color: var(--diji-blue);
  background: linear-gradient(180deg, rgba(0, 123, 255, 0.07) 0%, #fff 100%);
  box-shadow: 0 0 0 1px rgba(0, 123, 255, 0.2) inset,
    0 6px 14px rgba(0, 0, 0, 0.07);
}
.ana-grup-card-main,
.ana-inline-field {
  width: 100%;
  min-width: 0;
}
.ana-grup-row {
  display: grid;
  grid-template-columns: 58px minmax(0, 1fr) auto;
  align-items: center;
  gap: 8px;
  min-width: 0;
}
.ana-grup-card .code-field,
.ana-grup-card .name-field {
  min-width: 0;
}
.field-label {
  display: block;
  color: var(--diji-gray);
  font-size: 8.5px;
  font-weight: 700;
  letter-spacing: 0.04em;
  text-transform: uppercase;
  line-height: 10px;
  margin-bottom: 1px;
}
.field-value {
  display: block;
  color: var(--diji-dark-gray);
  font-size: 12px;
  font-weight: 800;
  line-height: 15px;
  max-width: 100%;
}
.field-value-sub {
  display: block;
  width: 100%;
  max-width: 100%;
  color: #3f4a56;
  font-size: 11.5px;
  font-weight: 600;
  line-height: 15px;
}
.status-pill {
  display: inline-flex;
  align-items: center;
  height: 22px;
  padding: 0 8px;
  border-radius: 999px;
  font-size: 11px;
  font-weight: 800;
  white-space: nowrap;
}
.compact-status {
  height: 19px;
  padding: 0 6px;
  font-size: 9.5px;
  flex: 0 0 auto;
}
.status-open {
  background-color: rgba(40, 167, 69, 0.12);
  color: var(--diji-green);
}
.status-finished {
  background-color: rgba(220, 53, 69, 0.12);
  color: var(--diji-red);
}
.empty-list-box {
  border: 1px dashed rgba(145, 145, 145, 0.35);
  border-radius: 12px;
  padding: 18px 8px;
  text-align: center;
  color: var(--diji-gray);
  background-color: #f8fafc;
}
.empty-list-icon {
  width: 28px;
  height: 28px;
  margin: 0 auto 6px;
  border-radius: 50%;
  background-color: rgba(145, 145, 145, 0.12);
  color: var(--diji-gray);
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 800;
}
.diagram-body {
  flex: 1 1 auto;
  overflow: hidden;
  min-height: 0;
  background: radial-gradient(
      circle at 1px 1px,
      rgba(145, 145, 145, 0.18) 1px,
      transparent 0
    ),
    #f8fafc;
  background-size: 22px 22px;
}
.empty-tree-area {
  flex: 1;
  min-height: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  text-align: center;
  padding: 20px;
}
.empty-tree-card {
  max-width: 430px;
  border: 1px dashed rgba(145, 145, 145, 0.35);
  border-radius: 18px;
  background-color: var(--diji-white);
  padding: 28px;
  box-shadow: 0 12px 28px rgba(0, 0, 0, 0.07);
}
.empty-tree-icon {
  width: 54px;
  height: 54px;
  border-radius: 18px;
  margin: 0 auto 14px;
  background-color: rgba(0, 128, 128, 0.1);
  color: var(--diji-dark-turquoise);
  display: flex;
  align-items: center;
  justify-content: center;
}
.empty-tree-title {
  font-weight: 800;
  color: var(--diji-dark-gray);
  font-size: 17px;
  margin-bottom: 7px;
}
.empty-tree-text {
  color: var(--diji-gray);
  font-size: 13px;
  line-height: 21px;
}
.diagram-scroll {
  flex: 1 1 auto;
  width: 100%;
  min-height: 0;
  overflow: auto;
}
.diagram-canvas {
  position: relative;
  min-width: 100%;
  min-height: 100%;
}
.diagram-svg {
  position: absolute;
  inset: 0;
  z-index: 1;
  overflow: visible;
  pointer-events: none;
}
.diagram-line {
  fill: none;
  stroke: rgba(145, 145, 145, 0.55);
  stroke-width: 3;
  stroke-linecap: round;
  stroke-linejoin: round;
}
.diagram-node {
  position: absolute;
  z-index: 2;
  width: 220px;
  min-height: 116px;
  padding: 12px;
  border: 1px solid rgba(145, 145, 145, 0.22);
  border-radius: 16px;
  background-color: var(--diji-white);
  box-shadow: 0 10px 22px rgba(0, 0, 0, 0.1);
  transition: all 0.16s ease;
}
.diagram-node:hover {
  border-color: rgba(0, 123, 255, 0.55);
  transform: translateY(-1px);
  box-shadow: 0 14px 28px rgba(0, 0, 0, 0.14);
}
.diagram-node.root {
  border-color: var(--diji-blue);
  background: linear-gradient(180deg, rgba(0, 123, 255, 0.08) 0%, #fff 100%);
  box-shadow: 0 0 0 1px rgba(0, 123, 255, 0.2) inset,
    0 14px 28px rgba(0, 0, 0, 0.14);
}
.diagram-node.finished {
  opacity: 0.92;
}
.diagram-node.collapsible {
  cursor: pointer;
}
.diagram-node.selected {
  border-color: var(--diji-dark-turquoise);
  background: linear-gradient(180deg, rgba(0, 128, 128, 0.14) 0%, #fff 100%);
  box-shadow: 0 0 0 2px rgba(0, 128, 128, 0.28) inset,
    0 14px 28px rgba(0, 128, 128, 0.18);
}
.diagram-node.selected.root {
  border-color: var(--diji-dark-turquoise);
  background: linear-gradient(
    180deg,
    rgba(0, 128, 128, 0.16) 0%,
    rgba(0, 123, 255, 0.06) 100%
  );
}
.expand-indicator {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 20px;
  height: 20px;
  border-radius: 6px;
  background-color: rgba(0, 128, 128, 0.12);
  color: var(--diji-dark-turquoise);
  font-size: 14px;
  font-weight: 800;
  line-height: 1;
  flex: 0 0 auto;
}
.expand-indicator.expanded {
  background-color: rgba(0, 128, 128, 0.2);
}
.node-top-line {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  margin-bottom: 10px;
}
.tree-full-toggle {
  cursor: pointer;
  user-select: none;
  padding: 2px 4px;
  border-radius: 8px;
  background-color: #f8fafc;
  border: 1px solid rgba(145, 145, 145, 0.2);
}
.tree-full-toggle-text {
  font-size: 11px;
  font-weight: 600;
  color: #3f4a56;
  white-space: nowrap;
}
.tree-full-checkbox {
  margin: 0 !important;
}
.tree-full-checkbox /deep/ .vs-checkbox {
  margin: 0 !important;
}
.node-content {
  padding-right: 34px;
}
.node-field {
  min-width: 0;
}
.node-code {
  color: var(--diji-dark-gray);
  font-size: 16px;
  font-weight: 800;
  line-height: 20px;
  max-width: 150px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.node-name {
  color: #3f4a56;
  font-size: 13px;
  font-weight: 600;
  line-height: 17px;
  min-height: 34px;
  max-width: 150px;
  word-break: break-word;
}
.node-level-pill {
  display: inline-flex;
  align-items: center;
  height: 22px;
  padding: 0 8px;
  border-radius: 999px;
  background-color: #eef2f6;
  color: #55606b;
  font-size: 11px;
  font-weight: 700;
  white-space: nowrap;
}
.node-level-pill.root-level {
  background-color: rgba(0, 123, 255, 0.12);
  color: var(--diji-blue);
}
.node-actions {
  position: absolute;
  right: 8px;
  bottom: 8px;
  display: flex;
  flex-direction: row;
  align-items: center;
  gap: 6px;
}
.node-actions .node-action-btn {
  width: 30px !important;
  height: 30px !important;
  min-width: 30px !important;
  min-height: 30px !important;
  max-width: 30px !important;
  max-height: 30px !important;
  padding: 0 !important;
  display: inline-flex !important;
  align-items: center !important;
  justify-content: center !important;
  flex: 0 0 30px !important;
}
.node-actions .node-action-btn /deep/ .vs-button--text {
  width: 100% !important;
  height: 100% !important;
  padding: 0 !important;
  margin: 0 !important;
  display: flex !important;
  align-items: center !important;
  justify-content: center !important;
  line-height: 1 !important;
}
.node-actions .node-action-btn /deep/ svg {
  display: block;
  margin: 0 !important;
}
.node-actions .node-action-btn /deep/ .vs-button-backgroundx {
  border-radius: 50% !important;
}
.modern-info-box {
  border: 1px solid rgba(0, 128, 128, 0.18);
  border-radius: 14px;
  background-color: rgba(0, 128, 128, 0.06);
  padding: 12px;
}
.modern-switch-box {
  min-height: 36px;
  border: 1px solid rgba(145, 145, 145, 0.25);
  border-radius: 10px;
  padding: 6px 10px;
  display: flex;
  align-items: center;
  background-color: #fff;
}
.stok-hiyerarsi-popup .vs-popup {
  max-width: 620px;
}
.modern-vs-input /deep/ .vs-inputx {
  height: 34px;
  border-radius: 9px;
  font-size: 12px;
}
.header-list-vs-btn,
.header-refresh-vs-btn {
  min-width: 78px !important;
  height: 31px !important;
  padding: 0 10px !important;
  border-radius: 8px !important;
}
.header-refresh-vs-btn {
  min-width: 112px !important;
}
.header-list-vs-btn span,
.header-refresh-vs-btn span {
  font-size: 11px;
  line-height: 1;
  font-weight: 600;
}
.header-add-vs-btn {
  width: 31px !important;
  height: 31px !important;
  min-width: 31px !important;
  min-height: 31px !important;
  max-width: 31px !important;
  max-height: 31px !important;
  padding: 0 !important;
  border-radius: 8px !important;
  display: inline-flex !important;
  align-items: center !important;
  justify-content: center !important;
  flex: 0 0 31px !important;
}
.header-add-vs-btn /deep/ .vs-button--text,
.header-list-vs-btn /deep/ .vs-button--text,
.header-refresh-vs-btn /deep/ .vs-button--text {
  width: 100% !important;
  height: 100% !important;
  padding: 0 !important;
  display: flex !important;
  align-items: center !important;
  justify-content: center !important;
}
.header-add-vs-btn /deep/ svg,
.header-list-vs-btn /deep/ svg,
.header-refresh-vs-btn /deep/ svg {
  width: 13px !important;
  height: 13px !important;
  display: block;
}
.header-add-vs-btn /deep/ .vs-button-backgroundx {
  border-radius: 8px !important;
}
.modern-card-header .vs-button {
  min-height: 31px;
}
@media (max-width: 1199.98px) {
  .stok-hiyerarsi-page {
    height: 95vh;
    max-height: 95vh;
    overflow: hidden;
  }

  .page-row,
  .left-panel,
  .right-panel,
  .panel-card {
    height: 100%;
    min-height: 0;
    overflow: hidden;
  }

  .ana-grup-list,
  .diagram-body,
  .tree-list-grid-wrap {
    flex: 1;
    min-height: 0;
  }
}
</style>
