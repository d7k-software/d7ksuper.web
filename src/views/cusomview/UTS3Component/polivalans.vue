<template>
  <div>
    <!-- Üst Bilgi Alanı -->
    <div class="vx-row mt-2 mb-3" v-if="headerInfo">
      <div class="vx-col w-full lg:w-3/12">
        <div class="info-item">
          <span class="info-label">TEZGAH:</span>
          <span class="info-value">{{ evrak && evrak.TEZGAH ? evrak.TEZGAH : '-' }}</span>
        </div>
      </div>
      <div class="vx-col w-full lg:w-3/12">
        <div class="info-item">
          <span class="info-label">KESİM MAK. 1:</span>
          <span class="info-value">{{ headerInfo.KMAK1 || '-' }}</span>
        </div>
      </div>
      <div class="vx-col w-full lg:w-3/12">
        <div class="info-item">
          <span class="info-label">KESİM MAK. 2:</span>
          <span class="info-value">{{ headerInfo.KMAK2 || '-' }}</span>
        </div>
      </div>
      <div class="vx-col w-full lg:w-3/12">
        <div class="info-item">
          <span class="info-label">PARÇA:</span>
          <span class="info-value">{{ headerInfo.KOD || '-' }}</span>
        </div>
      </div>
    </div>
    <div class="vx-row mt-4">
      <div class="vx-col w-full">
        <DxDataGrid
          :data-source="dataSource"
          :show-borders="true"
          :remote-operations="false"
          :column-min-width="50"
          :show-row-lines="true"
          :word-wrap-enabled="true"
          :row-alternation-enabled="false"
          :allow-column-reordering="false"
          :allow-column-resizing="false"
          :column-auto-width="true"
          column-resizing-mode="widget"
          height="60vh"
        >
          <DxEditing
            :allow-updating="false"
            :allow-adding="false"
            mode="cell"
            :allow-deleting="false"
            :use-icons="true"
          />

          <DxPaging :enabled="false" />

          <DxExport :enabled="false" :allow-export-selected-data="false" />
          <DxColumnFixing :enabled="true" />
          <DxColumnChooser :enabled="false" />
          <DxGroupPanel :visible="false" />
          <DxHeaderFilter :visible="true" />
          <DxFilterRow :visible="true" />
          <DxFilterPanel :visible="true" />
          <DxGrouping :auto-expand-all="false" />
          <DxScrolling mode="virtual" />
          <DxSearchPanel :visible="false" />

          <DxColumn
            data-field="PERSKOD"
            caption="Personel Kodu"
            :allow-editing="false"
            :visible="true"
            :width="120"
          />
          <DxColumn
            data-field="PERSAD"
            caption="Personel Adı"
            :allow-editing="false"
            :visible="true"
         
          />
          <DxColumn
            data-field="Mak_Yetkinlik"
            caption="Makina Yetkinliği"
            :allow-editing="false"
            :visible="true"
            :width="150"
          />
          <DxColumn
            data-field="YT_MAK_K1"
            caption="Kesim Mak. 1 Yetkinliği"
            :allow-editing="false"
            :visible="true"
            :width="180"
          />
          <DxColumn
            data-field="YT_MAK_K2"
            caption="Kesim Mak. 2 Yetkinliği"
            :allow-editing="false"
            :visible="true"
            :width="180"
          />
          <DxColumn
            data-field="YT_PRC_TR"
            caption="Parça Termoform Yetkinliği"
            :allow-editing="false"
            :visible="true"
            :width="220"
          />
          <DxColumn
            data-field="YT_PRC_KS"
            caption="Parça Kesim Yetkinliği"
            :allow-editing="false"
            :visible="true"
            :width="180"
          />
          <DxColumn
            data-field="YT_PRC_MN"
            caption="Parça Montaj Yetkinliği"
            :allow-editing="false"
            :visible="true"
            :width="180"
          />
        </DxDataGrid>
      </div>
    </div>
  </div>
</template>

<script>
import {
  DxDataGrid,
  DxColumn,
  DxExport,
  DxSelection,
  DxGroupPanel,
  DxGrouping,
  DxFilterRow,
  DxLoadPanel,
  DxMasterDetail,
  DxColumnFixing,
  DxStateStoring,
  DxHeaderFilter,
  DxFilterPanel,
  DxColumnChooser,
  DxPager,
  DxEditing,
  DxPopup,
  DxLookup,
  DxForm,
  DxPaging,
  DxSearchPanel,
  DxFilterBuilderPopup,
  DxScrolling,
  DxRequiredRule,
  DxEmailRule,
  DxPatternRule,
  DxAsyncRule,
} from "devextreme-vue/data-grid";
import moment from "moment";
import notify from "devextreme/ui/notify";
import DataSource from "devextreme/data/data_source";
import ArrayStore from "devextreme/data/array_store";

export default {
  props: {
    evrak: {
      type: Object,
      required: true,
    },
    mps1: {
      type: Object,
      required: false,
    },
    mps2: {
      type: Object,
      required: false,
    },
  },
  components: {
    DxDataGrid,
    DxColumn,
    DxExport,
    DxSelection,
    DxGroupPanel,
    DxGrouping,
    DxFilterRow,
    DxLoadPanel,
    DxMasterDetail,
    DxColumnFixing,
    DxStateStoring,
    DxHeaderFilter,
    DxFilterPanel,
    DxColumnChooser,
    DxPager,
    DxEditing,
    DxPopup,
    DxLookup,
    DxForm,
    DxPaging,
    DxSearchPanel,
    DxFilterBuilderPopup,
    DxScrolling,
    DxRequiredRule,
    DxEmailRule,
    DxPatternRule,
    DxAsyncRule,
    ArrayStore,
    DataSource,
    notify,
    moment,
  },
  data() {
    return {
      dataSource: null,
      polivalansList: [],
      headerInfo: null,
    };
  },
  created() {
    this.getPolivalansList();
  },
  methods: {
    async getPolivalansList() {
      this.$vs.loading();
      this.kriterler1 = {
        metin1: this.evrak && this.evrak.TEZGAH ? this.evrak.TEZGAH : "",
        metin2: this.mps1 && this.mps1.MPSNO ? this.mps1.MPSNO : "",
        metin3: this.mps2 && this.mps2.MPSNO ? this.mps2.MPSNO : "",
        metin4: this.evrak && this.evrak.VARDIYA ? this.evrak.VARDIYA : "",
        queryKey: "Uts3PolivalansTablosu",
      };
      this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then((response) => {
          this.$vs.loading.close();
          if (response.status == 200) {
            var satirlar = JSON.parse(response.data.data.dataJson);
            this.polivalansList = satirlar || [];
            
            // İlk satırdan header bilgilerini al
            if (this.polivalansList.length > 0) {
              this.headerInfo = this.polivalansList[0];
            }
            
            // DataSource oluştur
            const store = new ArrayStore({
              data: this.polivalansList,
              key: "PERSKOD",
            });
            this.dataSource = new DataSource({
              store: store,
            });
          }
        })
        .catch((error) => {
          this.$vs.loading.close();
          this.$vs.notify({
            title: "Hata",
            text: error.response ? error.response.data : "Bir hata oluştu",
            color: "danger",
            position: "top-center",
          });
        });
    },
  },
};
</script>

<style scoped>
.info-item {
  display: flex;
  align-items: baseline;
  padding: 12px;
  background-color: #f5f5f5;
  border-radius: 4px;
  height: 100%;
  min-height: 50px;
}

.info-label {
  font-weight: 600;
  color: #333;
  margin-right: 8px;
  white-space: nowrap;
  line-height: 1.5;
}

.info-value {
  color: #f44336;
  font-weight: 600;
  font-size: 14px;
  line-height: 1.5;
  flex: 1;
}
</style>
