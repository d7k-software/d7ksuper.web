<template>
  <div class>
    <div class="vx-row">
      <div class="vx-col w-full lg:w-10/12"></div>
      <div class="vx-col w-full lg:w-2/12" style="float: right !important">
        <vs-button
          style="margin-top: 20px"
          color="success"
          class="w-full"
          icon-pack="feather"
          icon="icon-refresh-ccw"
          @click="listele()"
          >Listele</vs-button
        >
      </div>
    </div>

    <div
      class="vx-row w-full"
      style="width: 100%; margin: 0px; margin-top: 15px !important"
    >
      <div class="vx-col w-full" style="width: 100%; padding-left: 5px">
        <DxDataGrid
          :data-source="dataSource"
          :show-row-lines="true"
          :show-borders="true"
          :column-auto-width="true"
          :word-wrap-enabled="false"
          :row-alternation-enabled="true"
          :allow-column-reordering="true"
          :allow-column-resizing="true"
          :remote-operations="false"
        >
          <DxPager
            :show-page-size-selector="true"
            :allowed-page-sizes="pageSizes"
            :show-info="true"
          />
          <DxExport :enabled="true" :allow-export-selected-data="true" />
          <DxPaging :enabled="true" />
          <DxColumnFixing :enabled="true" />
          <DxColumnChooser :enabled="true" />
          <DxHeaderFilter :visible="true" />
          <DxFilterRow :visible="true" />
          <DxFilterPanel :visible="true" />
          <DxEditing
            :allow-updating="true"
            :allow-adding="true"
            mode="cell"
            :allow-deleting="false"
            :use-icons="true"
          />
          <DxGroupPanel :visible="true" />
          <DxGrouping :auto-expand-all="false" />
          <DxColumn data-field="ID" caption="ID" :visible="false" />
          <DxColumn
            data-field="EVRAKNO"
            caption="Evrak No"
            alignment="left"
            :allow-editing="false"
          />
          <DxColumn
            data-field="MAMULCODE"
            caption="Ürün Kodu"
            alignment="left"
            :allow-editing="false"
          />
          <DxColumn
            data-field="SAD"
            caption="Ürün Adı"
            alignment="left"
            :allow-editing="false"
          />
          <DxColumn
            data-field="ACIKLAMA"
            caption="Açıklama"
            alignment="left"
            :allow-editing="false"
          />
          <DxColumn
            data-field="MAMULMIKTAR"
            caption="Mamul Miktar"
            alignment="left"
            :allow-editing="false"
          />
          <DxColumn
            data-field="AKTIF_PASIF"
            caption="Aktif/Pasif"
            alignment="left"
            :allow-editing="false"
          />
          <DxColumn
            data-field="BOMREC_INPUTTYPE"
            caption="Hammadde/Operasyon"
            alignment="left"
            :allow-editing="false"
          />
          <DxColumn
            data-field="BOMREC_KAYNAKCODE"
            caption="Hammadde/Tezgah Kodu"
            alignment="left"
            :allow-editing="false"
          />
          <DxColumn
            data-field="AD"
            caption="Kaynak Adı"
            alignment="left"
            :allow-editing="false"
          />
          <DxColumn
            width="110px"
            data-field="BOMREC_OPERASYON"
            caption="Operasyon Kodu"
            alignment="left"
            :allow-editing="false"
          />
          <DxColumn
            data-field="IMLAD"
            caption="Operasyon Adı"
            alignment="left"
            :allow-editing="false"
          />

          <DxColumn
            width="130px"
            data-field="BOMREC_KAYNAK0"
            caption="Hammadde Miktarı/Zaman"
            :allow-editing="false"
          />
          <DxColumn
            data-field="IUNIT"
            caption="Birim"
            alignment="right"
            data-type="number"
            :allow-editing="false"
          />
          <DxColumn
            width="120px"
            caption="işlemler"
            :allow-editing="false"
            cell-template="islem"
            fixedPosition="right"
          />

          <template #islem="{ data }">
            <div class="vx-row" style="margin: auto; width: 120px; float: left">
              <vx-tooltip
                text="Ürün Bilgileri"
                style="margin-left: 5px; margin-right: 5px"
              >
                <vs-button
                  radius
                  size="small"
                  color="warning"
                  @click="evrakiAc(data)"
                  type="filled"
                  icon-pack="feather"
                  icon="icon-arrow-up"
                ></vs-button>
              </vx-tooltip>
            </div>
          </template>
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
  DxGroupPanel,
  DxGrouping,
  DxFilterRow,
  DxColumnFixing,
  DxHeaderFilter,
  DxFilterPanel,
  DxColumnChooser,
  DxPager,
  DxPaging,
  DxEditing,
} from "devextreme-vue/data-grid";
import "vue-form-wizard/dist/vue-form-wizard.min.css";
import "flatpickr/dist/flatpickr.css";
import "vue2-datepicker/index.css";
import DataSource from "devextreme/data/data_source";
import ArrayStore from "devextreme/data/array_store";
var emitter = require("tiny-emitter/instance");
export default {
  props: ["url", "comp"],
  components: {
    DxDataGrid,
    DxColumn,
    DxExport,
    DxGroupPanel,
    DxGrouping,
    DxFilterRow,
    DxColumnFixing,
    DxHeaderFilter,
    DxFilterPanel,
    DxColumnChooser,
    DxPager,
    DxPaging,
    DxEditing,
  },
  data() {
    return {
      pageSizes: [50, 100, 200, 500],

      dataSource: new DataSource({
        store: new ArrayStore({
          data: null,
          key: "ID",
        }),
      }),

      BOMU01ET: {
        EVRAKNO: "",
        MAMULCODE: "" /* ÜRÜN KODU OLARAK ANLIYORUM */,
        SAD: "",
        ACIKLAMA: "",
        MAMULMIKTAR: "",
        AKTIF_PASIF: "",
        /* */
        BOMREC_INPUTTYPE: "",
        BOMREC_KAYNAKCODE: "",
        AD: "",
        BOMREC_OPERASYON: "",
        IMLAD: "",
        BOMREC_KAYNAK0: "",
        IUNIT: "",
      },
      kriterler1: {},
      oncekievrakno: "",
    };
  },

  methods: {
    async listele() {
      this.dataSource = new DataSource({
        store: new ArrayStore({
          data: null,
          key: "ID",
        }),
      });
      this.$vs.loading();
      this.kriterler1 = {
        queryKey:
          "Bomu01ETSatirlariGetir" /* ÜRÜN AĞACI LİSTELE EVRAK SATIR TOPLU GETİRME */,
      };
      await this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then(async (response) => {
          if (response.status == 200) {
            this.$vs.notify({
              color: "success",
              title: "Başarılı",
              text: "İşlem Başarılı",
            });

            var satirlar = JSON.parse(response.data.data.dataJson);
            satirlar.forEach((or) => {
              this.dataSource
                .store()
                .insert(or)
                .then(() => this.dataSource.reload());
            });

            this.$vs.loading.close();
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

    /* emitter kullanımı için */
    async evrakiAc(data) {
      var evrakno = data.data.EVRAKNO;
      emitter.emit("EvragiYukleBomu01", evrakno);
      emitter.emit("SayfaDegis", 0);
    },
  },
  created() {},
};
</script>
