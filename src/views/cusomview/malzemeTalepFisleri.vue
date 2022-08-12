<template>
  <div id="profile-page">
    <div class="vx-row" style="margin: 0">
      <div
        class="vx-col w-full"
        style="
          height: %100px;
          padding-left: 3px;
          padding-right: 3px;
          float: right !important;
        "
      >
        <vs-button
          color="success"
          icon="icon-print"
          icon-pack="feather"
          class="lg:w-2/12 sm:w-2/12 md:w-2/12"
          style="height: %100px; float: right !important"
          @click="fisleriGetir"
        >
          Seçilen Malzeme Fişlerini Getir</vs-button
        >
      </div>
    </div>
    <br />
    <div class="vx-row">
      <div class="vx-col w-full">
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
      dataGridRefName: "dataGrid",
      selectedRowsData: [],
      selectionChangedBySelectBox: false,
      pageSizes: [50, 100, 200, 500],
      malzemeFisleri: [],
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
  computed: {
    selectedRowKeys() {
      return this.selectedRowsData.map((malzemeFisi) => malzemeFisi.EVRAKNO);
    },
  },
  methods: {
    async fisleriGetir() {
      if (this.selectedRowKeys.length == 0) {
        this.showToast(false, "Lütfen önce seçim yapınız.");
        return;
      }
      emitter.emit("MalzemeTalepFisleriDetayGetir", this.selectedRowKeys);
      emitter.emit("SayfaDegis", 1);
    },
    async malzemeFisleriGetir() {
      try {
        this.$vs.loading();
        this.malzemeFisleri = await this.dataGetir(
          "MalzemeTalepFisleriniGetir",
          ""
        );
        this.$vs.loading.close();
      } catch (e) {
        this.showToast(false, "Bir hata oluştu lütfen tekrar deneyiniz.");
        this.$vs.loading.close();
      }
    },
    onSelectionChanged({ selectedRowsData }) {
      if (!this.selectionChangedBySelectBox) {
        this.prefix = null;
      }

      this.selectedRowsData = selectedRowsData;
      this.selectionChangedBySelectBox = false;
    },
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
    await this.malzemeFisleriGetir();
  },
};
</script>
