<template>
  <div id="profile-page">
    <div class="vx-row">
      <DxDataGrid
        key-expr="EVRAKNO"
        :columns="malzemeFisleriKolonlari"
        width="100%"
        :selected-row-keys="selectedRowKeys"
        :ref="dataGridRefName"
        id="grid-container"
        @selection-changed="onSelectionChanged"
        :word-wrap-enabled="false"
        :show-borders="true"
        :show-row-lines="true"
        :remote-operations="false"
        column-resizing-mode="widget"
        :column-min-width="50"
        :row-alternation-enabled="true"
        :allow-column-reordering="true"
        :allow-column-resizing="true"
        :column-auto-width="true"
        :data-source="malzemeFisleri"
      >
        <DxSelection
          select-all-mode="allPages"
          show-check-boxes-mode="always"
          mode="multiple"
        />
        <DxPager
          :show-page-size-selector="true"
          :allowed-page-sizes="pageSizes"
          :show-info="true"
        />
      </DxDataGrid>
    </div>
  </div>
</template>
<script>
import { DxDataGrid, DxSelection, DxPager } from "devextreme-vue/data-grid";
var emitter = require("tiny-emitter/instance");
export default {
  components: {
    DxSelection,
    DxDataGrid,
    DxPager,
  },
  data() {
    return {
      pageSizes: [50, 100, 200, 500],
      malzemeFisleri:[],
      malzemeFisleriKolonlari: [
        {
          dataField: "EVRAKNO",
          caption: "Evrak No",
        },
        {
          dataField: "ACIKLAMA",
          caption: "Açıklama",
        },
        {
          dataField: "TARIH",
          caption: "Tarih",
          dataType: "date",
          format: "dd/MM/yyyy",
        },
      ],
    };
  },

  methods: {
    showToast(tip, message) {
      this.$vs.notify({
        title: tip ? "Başarılı" : "Başarısız",
        text: message,
        color: tip ? "success" : "danger",
        position: "top-center",
        iconPack: "feather",
        icon: tip ? "icon-check" : "icon-alert-circle",
      });
    },
    async dataGetir(key, arg) {
      const kosullar = {
        metin1: arg,
        queryKey: key,
      };
      var sonuc = await this.$http.post(
        "v1/Dynamic/GetQueryReplaceData",
        kosullar
      );
      return JSON.parse(sonuc.data.data.dataJson);
    },
  },
  async created() {
    emitter.on("MalzemeTalepFisleriDetayGetir", function (satirdata) {
      console.log("Geldik.");
    });
  },
};
</script>
