<template>
  <div>test</div>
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
  DxTotalItem,
  DxSummary
} from "devextreme-vue/data-grid";
import moment from "moment";
import notify from "devextreme/ui/notify";
import DataSource from "devextreme/data/data_source";
import ArrayStore from "devextreme/data/array_store";
import vSelect from "vue-select";
export default {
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
    DxTotalItem,
    DxSummary,
    moment,
    notify,
    DataSource,
    ArrayStore,
    vSelect
  },
  data() {
    return {
      dataSource: new DataSource({
        store: new ArrayStore({
          data: null,
          key: "ID"
        })
      }),
      pageSizes: [50, 100, 200, 500],
      kisiler: null,
      kriterler: {
        barkod: "",
        kodAdSource: {}
      },
      options: [],
      evraklar: null,
      revizyonDatalar: null,
      revizyonPopup: false,
      revizyonGor: false,
      oturumSahibi: "",
      revizyonNo: ""
    };
  },

  created() {
    this.listele();
  },

  methods: {
    async listele() {
      this.dataSource = new DataSource({
        store: new ArrayStore({
          data: null,
          key: "ID"
        })
      });

      this.kriterler1 = {
        queryKey: "LogoTumUrunAgaclari"
      };
      await this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then(response => {
          this.$vs.loading.close();
          if (response.status == 200) {
            this.$vs.notify({
              title: "Başarılı",
              text: "İşlem Başarılı.",
              color: "success",
              position: "top-center"
            });
            var satirlar = JSON.parse(response.data.data.dataJson);

            // satirlar = satirlar.reverse();
            console.log(satirlar);

            let previousSeviye = satirlar[0].SEVIYE;
            let groupIndex = 0;
            let groupArray = [];

            groupArray.push({
              group: groupIndex,
              ...satirlar[0]
            });

            for (let i = 1; i < satirlar.length; i++) {
              const currentSeviye = satirlar[i].SEVIYE;
              if (
                currentSeviye < previousSeviye ||
                (currentSeviye == 0 && previousSeviye == 0)
              ) {
                groupIndex++;
              }

              groupArray.push({
                group: groupIndex,
                ...satirlar[i]
              });

              previousSeviye = currentSeviye;
            }

            console.log(groupArray);

            var enBuyukSeviye = Math.max(...satirlar.map(item => item.SEVIYE));
            console.log(enBuyukSeviye);
            var model = {
              ALTKOD: "",
              ANAKOD: "",
              BIRIM: "",
              SEVIYE: "",
              MIKTAR: "",
              BIRLESIM: ""
            };

            for (var i = 0; satirlar.length > i; i++) {
              satirlar[i].SEVIYE;
            }

            // Verileri SEVIYE'ye göre gruplamak için bir nesne oluştur
            // const groupedData = {};

            // satirlar.forEach(item => {
            //   const seviye = item.SEVIYE;
            //   if (!groupedData[seviye]) {
            //     groupedData[seviye] = [];
            //   }
            //   groupedData[seviye].push(item);
            // });

            // // SEVIYE 3 ve SEVIYE 2'yi birleştirmek için bir döngü
            // if (groupedData[3] && groupedData[2]) {
            //   groupedData[2] = groupedData[2].concat(groupedData[3]);
            //   delete groupedData[3];
            // }

            // // Sonuçları görüntüle veya başka bir amaç için kullan
            // for (const seviye in groupedData) {
            //   console.log(`Seviye ${seviye} Grubu:`);
            //   groupedData[seviye].forEach(item => {
            //     console.log(`  - ${item.ALTKOD}: ${item.MIKTAR} ${item.BIRIM}`);
            //   });
            //}
          }
        })
        .catch(error => {
          this.$vs.loading.close();
          this.$vs.notify({
            title: "Hata",
            text: error.response.data.Message,
            color: "red",
            position: "top-center"
          });
        });
    }
  }
};
</script>

<style>
</style>