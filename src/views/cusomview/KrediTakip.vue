<template>
  <div>
    <div class="vx-row">
      <div class="vx-col w-full">
        <vs-button
          @click="krediEkle"
          style="float: right; width: 200px"
          color="success"
          >Kredi Ekle</vs-button
        >
      </div>
    </div>
    <br />
    <div class="vx-row">
      <div class="vx-col w-full lg:w-3/12"></div>
      <div class="vx-col w-full">
        <div class="vx-row">
          <div class="vx-col w-full">
            <DxDataGrid
              key-expr="ID"
              :data-source="dataSource"
              :root-value="-1"
              :show-row-lines="true"
              :show-borders="true"
              :column-auto-width="true"
            >
              <DxGroupPanel :visible="true" />
              <DxGrouping :auto-expand-all="true" />
              <DxColumn
                :group-index="0"
                data-field="REFTEXT01"
                caption="Kredi Adı"
              />
              <DxColumn
                data-field="BANKAAD"
                caption="Banka Bilgisi"
                width="200px"
              />
              <DxColumn
                data-field="FIRMA"
                caption="Firma Bilgisi"
                alignment="center"
              />
              <DxColumn
                data-field="PARABIRIMI"
                caption="Para Birimi"
                alignment="center"
              />
              <DxColumn
                data-field="TAKSITSAY"
                caption="Taksit Sayısı"
                alignment="right"
                type="number"
              />
              <DxColumn
                data-field="TAKSITTUTAR"
                caption="Taksit Tutarı"
                alignment="right"
                type="number"
              />
              <DxColumn
                data-field="FAIZTUTAR"
                caption="Faiz Tutarı"
                alignment="right"
                type="number"
              />
              <DxColumn
                data-field="KREDITUTAR"
                caption="Kredi Tutarı"
                alignment="right"
                type="number"
              />
              <DxColumn
                data-field="ACIKLAMA"
                caption="Açıklama"
                alignment="center"
              />
              <DxColumn data-field="DETAY" caption="Detay" alignment="center" />
            </DxDataGrid>
          </div>
        </div>
      </div>
    </div>
    <vs-popup
      class="holamundo"
      title="Kredi Tanımla"
      :active.sync="popupKrediEkle"
      style="z-index: 9 !important"
    >
      <div class="vx-row">
        <div class="vx-col w-full">
          <vs-input
            label="Kredi Adı"
            class="w-full"
            style="width: 100% !important; padding-bottom: 5px"
            v-model="krediRequest.REFTEXT01"
          />
        </div>
      </div>

      <div class="vx-row">
        <div class="vx-col w-full">
          <vs-select
            class="selectExample w-full"
            label="Banka Arama"
            autocomplete
            v-model="selectedBanka"
            @input="kodAdSourceCikis"
          >
            <vs-select-item
              :key="index"
              :value="item"
              :text="item.BANKAAD"
              v-for="(item, index) in bankalar"
            />
          </vs-select>
        </div>
      </div>
      <div class="vx-row">
        <div class="vx-col w-full">
          <vs-select
            class="selectExample w-full"
            label="Firma Seç"
            autocomplete
            v-model="krediRequest.FIRMA"
          >
            <vs-select-item
              :key="index"
              :value="item.FIRMA"
              :text="item.FIRMA"
              v-for="(item, index) in firmalar"
            />
          </vs-select>
        </div>
      </div>
      <div class="vx-row">
        <div class="vx-col w-full lg:w-6/12">
          <vs-select
            class="selectExample w-full"
            label="Para Birimi Seç"
            autocomplete
            v-model="krediRequest.PARABIRIMI"
          >
            <vs-select-item
              :key="index"
              :value="item.PARABIRIMI"
              :text="item.PARABIRIMI"
              v-for="(item, index) in parabirimleri"
            />
          </vs-select>
        </div>
        <div class="vx-col w-full lg:w-6/12">
          <vs-input
            label="Taksit Tutarı"
            class="w-full"
            type="number"
            style="width: 100% !important; padding-bottom: 5px"
            v-model="krediRequest.TAKSITSAY"
          />
        </div>
      </div>
      <div class="vx-row">
        <div class="vx-col w-full">
          <vs-button
            @click="satiraEkle"
            style="float: right; width: 200px; margin-top: 20px"
            color="success"
            >Krediyi Ekle</vs-button
          >
        </div>
      </div>
    </vs-popup>
  </div>
</template>
 <script>
import { DxTreeList } from "devextreme-vue/tree-list";
import DataSource from "devextreme/data/data_source";
import ArrayStore from "devextreme/data/array_store";
import {
  DxDataGrid,
  DxColumn,
  DxGrouping,
  DxGroupPanel,
  DxSearchPanel,
  DxPaging,
} from "devextreme-vue/data-grid";
export default {
  components: {
    DxTreeList,
    DxColumn,
    DataSource,
    ArrayStore,
    DxGrouping,
    DxGroupPanel,
    DxSearchPanel,
    DxDataGrid,
    DxPaging,
  },
  data() {
    return {
      dataSource: new DataSource({
        store: new ArrayStore({
          data: null,
          key: "ID",
        }),
      }),
      popupKrediEkle: false,
      caption: [],
      bankalar: [],
      firmalar: [],
      parabirimleri: [],
      selectedBanka: [],
      krediRequest: {
        BANKAAD: "",
        BANKAKOD: "",
        FIRMA: "",
        PARABIRIMI: "",
        REFTEXT01: "",
        TAKSITSAY: 0,
      },
    };
  },

  methods: {
    async satiraEkle() {
      //var satir = [];
      const req = [];

      for (let i = 0; i < this.krediRequest.TAKSITSAY; i++) {
        this.dataSource.store().insert(this.krediRequest);
      }
      this.dataSource.reload();
      //console.log(req);

      // this.dataSource
      //   .store()
      //   .insert()
      //   .then(() => this.dataSource.reload());
      console.log(this.dataSource);
    },
    async kodAdSourceCikis() {
      this.krediRequest.BANKAAD = this.selectedBanka.BANKAAD;
      this.krediRequest.BANKAKOD = this.selectedBanka.BANKAKOD;
      //console.log(this.krediRequest);
    },
    async krediEkle() {
      this.popupKrediEkle = true;
    },
    async initBankalar() {
      this.$vs.loading();
      this.kriterler1 = {
        queryKey: "KrediTakipBankaGetir",
      };
      var response = await this.$http.post(
        "v1/Dynamic/GetQueryReplaceData",
        this.kriterler1
      );
      this.bankalar = JSON.parse(response.data.data.dataJson);
      //console.log(this.bankalar);
      this.$vs.loading.close();
    },
    async initParabirimi() {
      this.$vs.loading();
      this.kriterler1 = {
        queryKey: "KrediTakipParaBirimleriGetir",
      };
      var response = await this.$http.post(
        "v1/Dynamic/GetQueryReplaceData",
        this.kriterler1
      );
      this.parabirimleri = JSON.parse(response.data.data.dataJson);
      //console.log(this.firmalar);
      this.$vs.loading.close();
    },
    async initFirmalar() {
      this.$vs.loading();
      this.kriterler1 = {
        queryKey: "KrediTakipFirmaGetir",
      };
      var response = await this.$http.post(
        "v1/Dynamic/GetQueryReplaceData",
        this.kriterler1
      );
      this.firmalar = JSON.parse(response.data.data.dataJson);
      //console.log(this.firmalar);
      this.$vs.loading.close();
    },
  },

  created() {
    this.initBankalar();
    this.initFirmalar();
    this.initParabirimi();
  },
};
</script>
<style scoped>
.options {
  padding: 20px;
  margin-top: 20px;
  background-color: rgba(191, 191, 191, 0.15);
}

.caption {
  font-size: 18px;
  font-weight: 500;
}

.option {
  margin-top: 10px;
}
</style>
