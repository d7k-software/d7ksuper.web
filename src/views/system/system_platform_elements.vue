<template>
  <div>
    <vs-button style="margin-left: 5px; float: right" color="success" type="filled" icon-pack="feather" icon="icon-plus"
      @click="openAddPlatformModal">Platform Ekle</vs-button>
    <vs-button style="margin-left: 5px; float: right" color="primary" type="filled" icon-pack="feather" icon="icon-plus"
      @click="openAddElementModal">Element Ekle</vs-button>
    <vx-card style="margin-top: -7px; float: right">
      <div class="vx-col mb-6 d-flex gap-4 justify-between items-center">
        <span class="text-muted">Platform Element İşlemleri̇</span>
        <div class="flex-shrink-0">
          <vs-button color="danger" @click="getList()">Tümünü Listele</vs-button>
        </div>
      </div>

      <!-- table -->
      <DxDataGrid :data-source="platformsList" :remote-operations="false" :allow-column-resizing="true"
        :allow-column-reordering="true" column-resizing-mode="widget" :row-alternation-enabled="true"
        :column-min-width="50" :column-auto-width="true" :show-borders="true">
        <DxColumn data-field="caption" :fixed="true" caption="Platform Adı" style="font-weight: bold" />
        <DxColumn data-field="customer" :fixed="true" :cell-template="getCellTemplate(null, 'customer')"
          caption="Müşteri" />

        <template v-for="(element, index) in elementsList">
          <DxColumn :key="index" :data-field="element.key"
            :cell-template="getCellTemplate(element.id, 'elements', element)" :caption="element.elementKey" />
        </template>


        <DxSearchPanel :visible="true" :highlight-case-sensitive="true" />
      </DxDataGrid>
      <!-- table -->

      <!-- add platform modal -->
      <vs-popup class="holamundo" title="Yeni Platform Ekle" :active.sync="addPlatformQueryPopup">
        <div class="mb-4">
          <vs-input label="Platform adı" v-model="platformRequestQueryAdd.caption" icon-no-border class="w-full" />
        </div>
        <div class="mb-4">
          <vs-input label="Key" placeholder="Key" v-model="platformRequestQueryAdd.platformKey" icon-no-border
            class="w-full" />
        </div>
        <div class="mb-4">
          <vs-select autocomplete class="selectExample w-full" label="Müşteri"
            v-model="platformRequestQueryAdd.CustomerId">
            <vs-select-item :value="customer.id" :text="customer.caption" v-for="(customer, index) in customers"
              :key="index" />
          </vs-select>
        </div>
        <div class="mb-8">
          <div class="d-flex gap-3">
            <div>
              <vs-switch v-model="platformRequestQueryAdd.autoLogin" style="width: 65px">
                <template #off> Kapalı </template>
                <template #on> Açık </template>
              </vs-switch>
            </div>
            <label>Auto login</label>
          </div>
        </div>
        <vs-button color="success" @click="addPlatformQuery()">Ekle</vs-button>
      </vs-popup>
      <!-- add platform modal -->

      <!-- add element modal -->
      <vs-popup class="holamundo" title="Yeni Element Ekle" :active.sync="addElementQueryPopup">
        <div class="mb-4">
          <vs-input label="Element adı" v-model="elementRequestQueryAdd.caption" icon-no-border class="w-full" />
        </div>
        <div class="mb-4">
          <vs-input label="Key" placeholder="Key" v-model="elementRequestQueryAdd.elementKey" icon-no-border
            class="w-full" />
        </div>
        <div class="mb-8">
          <div class="d-flex gap-3">
            <div>
              <vs-switch v-model="elementRequestQueryAdd.statu" style="width: 90px">
                <template #off> Pasif Status</template>
                <template #on> Aktif Status</template>
              </vs-switch>
            </div>
          </div>
          <div class="d-flex gap-3 mt-3">
            <div>
              <!-- <vs-radio v-model="elementRequestQueryAdd.params" :vs-value="true">Aktif Parametre</vs-radio>
              <vs-radio class="ml-3" v-model="elementRequestQueryAdd.params" :vs-value="false">Pasif
                Parametre</vs-radio> -->
              <vs-switch v-model="elementRequestQueryAdd.parametre" style="width: 90px">
                <template #off> Pasif Parametre</template>
                <template #on> Aktif Parametre</template>
              </vs-switch>
            </div>
          </div>
        </div>
        <vs-button color="success" @click="addElementQuery()">Ekle</vs-button>
      </vs-popup>
      <!-- add element modal -->
    </vx-card>
    <vs-prompt @cancel="val = ''" @accept="acceptAlert" @close="close" :active.sync="activePrompt" accept-text="Tamam"
      cancel-text="Vazgeç" title="Parametre Gir">
      <div class="con-exemple-prompt">
        <span>Element Parametresini Giriniz</span>
        <vs-input placeholder="Code" vs-placeholder="Code" v-model="val" class="mt-3 w-full" />
      </div>
    </vs-prompt>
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
import AceEditor from "vue2-ace-editor";
import "brace/theme/monokai";
import "brace/snippets/sql";
import "brace/mode/sql";
import "brace/mode/vbscript";

import "brace/theme/kuroir";
import "brace/theme/github";
import "brace/theme/xcode";
import "brace/theme/dracula";
import "brace/theme/dreamweaver";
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
    AceEditor,
  },
  data() {
    return {
      selectedQuery: [],
      customers: [],
      querys: [],
      platformsList: [],
      elementsList: [],
      platformsElementsMappings: [],
      tempQuerys: [],
      isShowType: false,
      isNavOpen: false,
      copyPopup: false,
      copyComp: null,
      copyQuery: "",
      neredeCaliscak: "",
      companys: [],
      newsData: [],
      wasSidebarOpen: null,
      selectedComponent: [],
      components: [],
      customers: [],
      platformRequestQueryAdd: {
        caption: "",
        platformKey: "",
        autoLogin: true,
        CustomerId: null,
      },
      elementRequestQueryAdd: {
        caption: "",
        elementKey: "",
        statu: true,
        parametre: false,
      },
      detailsQueryPopup: false,
      addElementQueryPopup: false,
      addPlatformQueryPopup: false,
      popupDeleteQueries: false,
      themeSelect: "github",
      activePrompt: false,
      activePrompt2: false,
      val: '',
      valMultipe: {
        value1: '',
      },
      paramsValue: "",
      platformId: null, elementId: null, mapId: 0, checked: null, parametre: null
    };
  },
  metaInfo() {
    return {
      title: "Platform Element İşlemleri",
    };
  },
  methods: {
    async acceptAlert() {
      if (this.checked) {
        // add mapping
        const response = await this.$http.post(
          "v2/Element/AddPlatformsElementsMappings",
          { platformId: this.platformId, platformElementId: this.elementId, param: this.val }
        );
        if (response.data) {
          notify("Kaydedildi!", "success", 2500);
          this.getList();
        } else {
          notify("Hata!", "danger", 2500);
        }
      }

    },
    close() {
      this.$vs.notify({
        color: 'danger',
        title: 'Kapatıldı',
        text: 'Element Eklenmeden kapatıldı'
      })
      this.getList();
    },
    clearValMultiple() {
      this.valMultipe.value1 = "";
    },
    async mappgingHandle() {
      if (this.parametre && this.checked) {
        const response = await this.$http.post(
          "v2/Element/AddPlatformsElementsMappings",
          { platformId: this.platformId, platformElementId: this.elementId, param: this.val }
        );
        if (response.data) {
          notify("Kaydedildi!", "success", 2500);
        } else {
          notify("Hata!", "danger", 2500);
        }
      } else {
        this.$vs.loading();
        if (this.checked) {
          // add mapping
          const response = await this.$http.post(
            "v2/Element/AddPlatformsElementsMappings",
            { platformId: this.platformId, platformElementId: this.elementId }
          );
          if (response.data) {
            notify("Kaydedildi!", "success", 2500);
            this.getList();
          } else {
            notify("Hata!", "danger", 2500);
          }
        } else {
          // delete mapping
          if (this.mapId != 0) {
            const response = await this.$http.get(
              `v2/Element/PEMapRemove?mapId=${this.mapId}`
            );
            if (response.data.data) {
              notify("Kaydedildi!", "success", 2500);
              this.getList();

            } else {
              notify("Hata!", "danger", 2500);
            }
          }
        }
        this.$vs.loading.close();
      }
    },
    getCellTemplate(listElementId, type, element, mapId = 0) {
      switch (type) {
        case "elements":
          return (cellElement, cellInfo) => {
            const currentPlatformRowData = cellInfo.data;
            if (currentPlatformRowData.id !== 0) {
              const div = document.createElement("div");
              div.classList.add("text-center");

              const plaformtElementMap = this.platformsElementsMappingsCheck(
                currentPlatformRowData.id,
                listElementId
              );

              const checkbox = document.createElement("input");
              checkbox.type = "checkbox";
              checkbox.checked = !!plaformtElementMap;
              checkbox.addEventListener("click", (e) => {
                this.platformId = currentPlatformRowData.id;
                this.elementId = listElementId;
                this.mapId = plaformtElementMap ? plaformtElementMap.id : 0;
                this.checked = e.target.checked;
                this.parametre = element.parametre
                if (!element.parametre || this.checked == false) {
                  this.mappgingHandle();
                } else {
                  this.val = '';
                  this.activePrompt = true;
                }
              });

              div.appendChild(checkbox);

              cellElement.innerHTML = "";
              cellElement.appendChild(div);
            }
            else {
              cellElement.innerHTML = element.caption;
            }
          };

        case "customer":
          return (cellElement, cellInfo) => {
            const customer = cellInfo.data.customer;
            cellElement.innerHTML = customer ? customer.caption : "";
          };

        default:
          break;
      }
    },
    platformsElementsMappingsCheck(platformID, elementID) {
      return this.platformsElementsMappings.find(
        (item) =>
          item.platformId == platformID && item.platformElementId == elementID
      );
    },
    async openAddPlatformModal() {
      this.addPlatformQueryPopup = true;
      await this.getCustomers();
    },
    async openAddElementModal() {
      this.addElementQueryPopup = true;
    },
    async getList() {
      this.$vs.loading();

      const { data: data1 } = await this.$http.get(
        "v2/Element/GetPlatformsElementsMappings"
      );
      this.platformsElementsMappings = data1;

      const { data: data2 } = await this.$http.get("v2/Element/GetElements");
      this.elementsList = data2;

      const { data: data3 } = await this.$http.get("v2/Element/GetPlatforms");

      this.platformsList = data3;
      this.platformsList.unshift({
        autoLogin: false,
        caption: "",
        customer: null,
        customerId: null,
        id: 0,
        platformKey: "panel.d7ksuper.com"
      });

      this.$vs.loading.close();
    },
    async addPlatformQuery() {
      await this.$http
        .post("v2/Element/AddPlatform", this.platformRequestQueryAdd)
        .then(async (response) => {
          if (response == null) {
            this.$vs.notify({
              title: "Hata",
              text: "Bir Hata Oluştu.",
              color: "red",
              position: "top-center",
            });
            return;
          } else {
            this.addPlatformQueryPopup = false;
            await this.getList();
            this.$vs.notify({
              title: "Başarılı",
              text: "İşlem Başarılı.",
              color: "success",
              position: "top-center",
            });

            this.platformRequestQueryAdd.caption = "";
            this.platformRequestQueryAdd.platformKey = "";
            this.platformRequestQueryAdd.autoLogin = false;
            this.platformRequestQueryAdd.CustomerId = null;
          }
        })
        .catch((error) => {
          this.$vs.loading.close();
          this.$vs.notify({
            title: "Hata",
            text: error.response.data.Message,
            color: "red",
            position: "top-center",
          });
        });
    },
    async addElementQuery() {
      await this.$http
        .post("v2/Element/AddElement", this.elementRequestQueryAdd)
        .then(async (response) => {
          if (response == null) {
            this.$vs.notify({
              title: "Hata",
              text: "Bir Hata Oluştu.",
              color: "red",
              position: "top-center",
            });
            return;
          } else {
            this.addElementQueryPopup = false;
            await this.getList();
            this.$vs.notify({
              title: "Başarılı",
              text: "İşlem Başarılı.",
              color: "success",
              position: "top-center",
            });

            this.elementRequestQueryAdd.caption = "";
            this.elementRequestQueryAdd.elementKey = "";
            this.elementRequestQueryAdd.statu = true;
          }
        })
        .catch((error) => {
          this.$vs.loading.close();
          this.$vs.notify({
            title: "Hata",
            text: error.response.data.Message,
            color: "red",
            position: "top-center",
          });
        });
    },
    async getCustomers() {
      this.customers = await services.get("Customer/GetCustomers", this);
    },
  },
  mounted() {
    this.getList();
  },
};
</script>

<style lang="scss">
.dx-datagrid-table tr td:first-child {
  font-weight: bold;
}
</style>
